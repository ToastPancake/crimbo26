import {
  cliExecute, currentRound, handlingChoice, myAdventures, myFamiliar, myTurncount,
  print, printHtml, runChoice, useFamiliar, visitUrl,
} from "kolmafia";
import { args, matchesElement } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { Room } from "../gamedata/room";
import { reachedTurnLimit } from "../turns";
import { shouldFeedDemon } from "./demons";
import { diamondVeins } from "./diamonds";
import { burnExcessMp } from "./mana";
import {
  isPile, parseRequirement, pileKey, readRequirements, remember, requirement, Requirements, withShared,
} from "./piles";
import { orderedTargets, printStop } from "./preview";
import { resistance, ResistancePlanner } from "./resistance";

export function visitPois(map: Labyrinth, targets: string[]) {
  const poiNames = [
    ...new Set(
      map.sortedRooms()
        .filter((room) => room.poiType !== 10)
        .map((room) => map.poiName(room)),
    ),
  ].filter((poi) => poi !== "");
  const wanted: string[] = [];
  let failed = false;

  for (const target of targets) {
    const search = ` ${target.toLowerCase().trim()} `;
    // Require full word match, dumb but works
    const matches = poiNames.filter((poi) =>
      ` ${poi.toLowerCase()} `.includes(search),
    );

    // A partial map may not have all five default pile types yet.
    if (!matches.length && /^pile of (hot|cold|spooky|stench|sleaze) gems$/i.test(target)) continue;

    // Exactly one match, don't let "gem" get everything
    if (matches.length === 1) {
      wanted.push(matches[0]);

      continue;
    }

    failed = true;

    if (matches.length === 0) {
      print(`Don't know the POI: ${target}`, "red");
    } else {
      print(
        `'${target}' matches too many POIs: ${matches.join(", ")}`,
        "red",
      );
    }
  }

  if (failed) {
    printHtml(
      `<font color="purple">Valid POIs are: ${poiNames
        .sort()
        .map(
          (s, ind) =>
            `<font color="${ind % 2 === 0 ? "darkgreen" : "lightgreen"}">${s}</font>`,
        )
        .join(", ")}</font>`,
    );

    return;
  }

  // Generic choice 1 must never bypass the diamond checks.
  if (wanted.some((name) => /\bvein\b/i.test(name))) {
    if (args.minres !== undefined || args.maxres) throw new Error("Resistance filters apply only to gem piles.");
    if (wanted.length !== 1 || !/^(?:a )?gem vein$/i.test(wanted[0])) {
      throw new Error("Use diamonds alone for neutral ordinary veins. Giant and mixed vein targets are disabled.");
    }
    if (args.autores) throw new Error("autores requires gem piles.");
    diamondVeins(map, false);
    return;
  }

  const candidates = map.sortedRooms().filter((room) =>
    wanted.includes(map.poiName(room)) && matchesElement(room.element) &&
    !map.isUsed(room) && !map.isLocked(room)
  );
  const local = readRequirements();
  const cache = withShared(map, local, candidates);
  const rooms = orderedTargets(map, candidates, cache);
  if (!args.visit || !rooms.length || reachedTurnLimit()) return;
  ensureFree();
  const planner = args.autores ? new ResistancePlanner() : undefined;
  if (planner && rooms.some(room => !isPile(map, room))) throw new Error("autores requires gem piles.");
  const original = myFamiliar();
  if (planner && !cliExecute("checkpoint")) throw new Error("Could not save outfit.");
  try {
    // Avoid replacing a working outfit when every known requirement is met.
    if (planner && rooms.some(room => requirement(cache, pileKey(map, room)) > resistance(room.element))) {
      planner.wearAllRes();
    }
    let lastBurnCheck = -1;
    let skipped = 0;
    for (const room of rooms) {
      if (reachedTurnLimit()) break;
      if (lastBurnCheck !== myTurncount()) {
        lastBurnCheck = myTurncount();
        burnExcessMp(false);
      }
      if (visitRoom(map, room, local, cache, planner) === false) skipped++;
      ensureFree();
    }
    if (skipped) print("Unreachable piles skipped: " + skipped + ". Use list for details.");
  } finally {
    if (planner) {
      try {
        if (myFamiliar() !== original && !useFamiliar(original)) print("Could not restore familiar.", "red");
      } finally {
        if (!cliExecute("outfit checkpoint")) print("Could not restore outfit.", "red");
      }
    }
  }
}

function ensureFree() {
  if (handlingChoice() || currentRound() > 0) throw new Error("Finish the current choice or fight before visiting.");
}

function visitRoom(map: Labyrinth, room: Room, local: Requirements, cache: Requirements, planner?: ResistancePlanner) {
  const name = map.poiName(room);
  if ([3, 13].includes(Number(room.poiType)) || /\bvein\b/i.test(name)) {
    throw new Error("Veins require the dedicated diamond route.");
  }
  const key = pileKey(map, room);
  for (let attempt = 0; attempt < 2; attempt++) {
    const level = requirement(cache, key);
    if (planner && level >= 0 && !planner.reach(room.element, level)) {
      if (args.list) print("Skipping " + key + ", cannot reach " + level + " resistance.", "red");
      return false;
    }
    ensureFree();
    if (reachedTurnLimit()) return;
    const turns = myTurncount();
    const adv = myAdventures();
    if (args.list) printStop(map, room, cache, attempt ? "Retrying" : "Visiting");
    try {
      const page = visitUrl("crimbo26.php?action=poi&pos=" + room.pos, false);
      if (handlingChoice()) {
        if ((room.poiType === 5 || /sober demon/i.test(name)) && !shouldFeedDemon(page, room)) return;
        if (handlingChoice() && !reachedTurnLimit()) runChoice(1);
        return;
      }
      const needed = isPile(map, room) ? parseRequirement(page, name) : -1;
      if (needed >= 0) {
        remember(local, key, needed);
        cache[key] = needed;
        print(key + " requires " + needed + " resistance.");
        if (!planner || needed === level || needed < (args.minres ?? 0)) return;
      } else if (attempt) {
        print("No choice available at " + key, "red");
      }
    } finally {
      visitUrl("crimbo26.php?action=leave", false);
    }
    // Retry only a missing choice, never a submitted choice or a spent turn.
    if (turns !== myTurncount() || adv !== myAdventures()) return;
  }
}
