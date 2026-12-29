import { ELEMENT_COLORS } from "../gamedata/data";
import {
  cliExecute, currentRound, handlingChoice, myAdventures, myFamiliar, myTurncount,
  Item, itemAmount, print, runChoice, useFamiliar, visitUrl,
} from "kolmafia";
import { args } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { Room } from "../gamedata/room";
import { reachedTurnLimit } from "../turns";
import { burnExcessMp } from "./mana";
import {
  isPile, parseRequirement, pileKey, readRequirements, remember, requirement, Requirements, withShared,
} from "./piles";
import { orderedTargets, printStop } from "./preview";
import { resistance, ResistancePlanner } from "./resistance";

export function visitPiles(map: Labyrinth, elements: Set<string>) {
  const candidates = map.matchingRooms((room) =>
    room.poiType === 7 && elements.has(room.element) && isPile(map, room) &&
    !map.isUsed(room) && !map.isLocked(room)
  );
  const local = readRequirements();
  const cache = withShared(map, local, candidates);
  const rooms = orderedTargets(map, candidates, cache);
  if (!args.visit) return;
  const start = myTurncount();
  const gems = ["Hell ruby", "Hell sapphire", "Hell emerald", "Hell hematite", "Hell amethyst"]
    .map(name => Item.get(name));
  let amounts = gems.map(item => itemAmount(item));
  const initial = amounts;
  let examined = 0;
  let collected = 0;
  let skipped = 0;
  function summary() {
    print("Piles collected: " + collected + " | Unreachable: " + skipped +
      " | Unavailable or unconfirmed: " + (examined - collected - skipped) +
      " | Remaining (untried): " + (rooms.length - examined));
    let total = 0;
    gems.forEach((item, index) => {
      const gained = itemAmount(item) - initial[index];
      if (gained) print(item + ": " + gained);
      total += gained;
    });
    print("Total gems: " + total + ". Turns spent: " + (myTurncount() - start) + ".", "blue");
  }
  if (!rooms.length || reachedTurnLimit()) return summary();
  ensureFree();
  const planner = args.autores ? new ResistancePlanner() : undefined;
  const original = myFamiliar();
  if (planner && !cliExecute("checkpoint")) throw new Error("Could not save outfit.");
  try {
    // Avoid replacing a working outfit when every known requirement is met.
    if (planner && rooms.some(room => requirement(cache, pileKey(map, room)) > resistance(room.element))) {
      planner.wearAllRes();
    }
    let lastBurnCheck = -1;
    for (const room of rooms) {
      if (reachedTurnLimit()) break;
      if (lastBurnCheck !== myTurncount()) {
        lastBurnCheck = myTurncount();
        burnExcessMp();
      }
      examined++;
      if (visitRoom(map, room, local, cache, planner) === false) {
        skipped++;
      } else {
        const next = gems.map(item => itemAmount(item));
        if (next.some((n, index) => n > amounts[index])) collected++;
        amounts = next;
      }
      ensureFree();
    }
  } finally {
    if (planner) {
      try {
        if (myFamiliar() !== original && !useFamiliar(original)) print("Could not restore familiar.", "red");
      } finally {
        if (!cliExecute("outfit checkpoint")) print("Could not restore outfit.", "red");
      }
    }
    summary();
  }
}

function ensureFree() {
  if (handlingChoice() || currentRound() > 0) throw new Error("Finish the current choice or fight before visiting.");
}

function visitRoom(map: Labyrinth, room: Room, local: Requirements, cache: Requirements, planner?: ResistancePlanner) {
  const name = map.poiName(room);

  const key = pileKey(map, room);
  for (let attempt = 0; attempt < 2; attempt++) {
    const level = requirement(cache, key);
    if (level >= 0 && !(planner
      ? planner.reach(room.element, level)
      : resistance(room.element) >= level)) {
      if (args.list) print("Skipping " + key + ", cannot reach " + level + " resistance.", ELEMENT_COLORS[room.element]);
      return false;
    }
    ensureFree();
    if (reachedTurnLimit()) return;
    const turns = myTurncount();
    const adv = myAdventures();
    printStop(map, room, cache, attempt ? "Retrying" : "Visiting");
    try {
      const page = visitUrl("crimbo26.php?action=poi&pos=" + room.pos, false);
      if (handlingChoice()) {
        if (!reachedTurnLimit()) runChoice(1);
        return;
      }
      const needed = parseRequirement(page, name);
      if (needed >= 0) {
        remember(local, key, needed);
        cache[key] = needed;
        print(key + " requires " + needed + " resistance.", ELEMENT_COLORS[room.element]);
        if (!planner || needed === level || needed < (args.minres ?? 0) || attempt) return false;
      } else if (attempt) {
        print("No choice available at " + key, ELEMENT_COLORS[room.element]);
      }
    } finally {
      visitUrl("crimbo26.php?action=leave", false);
    }
    // Retry only a missing choice, never a submitted choice or a spent turn.
    if (turns !== myTurncount() || adv !== myAdventures()) return;
  }
}
