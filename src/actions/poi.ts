import {
  buy,
  cliExecute,
  descToItem,
  handlingChoice,
  historicalPrice,
  itemAmount,
  myAdventures,
  numericModifier,
  print,
  printHtml,
  runChoice,
  sessionStorage,
  visitUrl,
} from "kolmafia";

import { args } from "../args";
import { ELEMENT_COLORS } from "../gamedata/data";
import { Labyrinth } from "../gamedata/labyrinth";
import { GUARD_TOWER, PILE_OF_GEMS, Room } from "../gamedata/room";
import { reachedTurnLimit } from "../turns";
import { resistance, ResistancePlanner } from "./resistance";

export function visitPois(labyrinth: Labyrinth, targets: string[]) {
  labyrinth.loadPileResist();

  const wanted = resolveTargets(labyrinth, targets);

  if (!wanted) {
    return;
  }

  const rooms = labyrinth
    .sortedRooms()
    .filter(
      (room) =>
        wanted.includes(labyrinth.poiName(room)) &&
        !labyrinth.isUsed(room) &&
        !labyrinth.isLocked(room) &&
        matchesElementArg(room),
    );
  const planner = new ResistancePlanner();

  if (rooms.some((room) => room.poiType === PILE_OF_GEMS)) {
    planner.wearAllRes();
  }

  try {
    for (const room of rooms) {
      if (myAdventures() <= 0) {
        print(`Not continuing, you're out of adventures.`, "red");
        return;
      }

      if (reachedTurnLimit()) {
        print(`Reached turn limit of ${args.turns}`, "blue");
        return;
      }

      const needsVisit = () =>
        room.poiType !== PILE_OF_GEMS || !labyrinth.pileResist.has(room.pos);

      // Failed visit records the pile resist
      if (needsVisit()) {
        visitPoi(labyrinth, room);

        if (needsVisit()) {
          continue;
        }
      }

      const needed = labyrinth.minResist(room);

      if (
        resistance(room.element) < needed &&
        planner.mightReach(room.element, needed)
      ) {
        printHtml(
          `<font color="gray"><font color="${ELEMENT_COLORS[room.element]}">${labyrinth.poiName(room)}</font> at ${room.pos} needs at least <font color="${ELEMENT_COLORS[room.element]}">${needed} ${room.element} resistance</font>, you have ${resistance(room.element)}, switching outfits...</font>`,
        );
      }

      if (!planner.reach(room.element, needed)) {
        printHtml(
          `<font color="gray">Skipping <font color="${ELEMENT_COLORS[room.element]}">${labyrinth.poiName(room)}</font> at ${room.pos}, needs at least <font color="${ELEMENT_COLORS[room.element]}">${needed} ${room.element} resistance</font>, you have ${resistance(room.element)}</font>`,
        );

        continue;
      }

      visitPoi(labyrinth, room);
    }
  } finally {
    labyrinth.savePileResist();
  }
}

function resolveTargets(
  labyrinth: Labyrinth,
  targets: string[],
): string[] | undefined {
  const poiNames = [
    ...new Set(
      [...labyrinth.rooms.values()]
        .filter((room) => room.poiType !== GUARD_TOWER)
        .map((room) => labyrinth.poiName(room)),
    ),
  ].filter((poi) => poi !== "");
  const wanted: string[] = [];

  for (const target of targets) {
    const search = ` ${target.toLowerCase().trim()} `;
    // Whole word match
    const matches = poiNames.filter((poi) =>
      ` ${poi.toLowerCase()} `.includes(search),
    );

    // "gem" alone matches every gem POI
    if (matches.length === 1) {
      wanted.push(matches[0]);

      continue;
    }

    if (matches.length === 0) {
      print(`Don't know the POI: ${target}`, "red");
    } else {
      print(`'${target}' matches too many POIs: ${matches.join(", ")}`, "red");
    }
  }

  if (wanted.length === targets.length) {
    return wanted;
  }

  printHtml(
    `<font color="purple">Valid POIs are: ${poiNames
      .sort()
      .map(
        (s, ind) =>
          `<font color="${ind % 2 === 0 ? "darkgreen" : "lightgreen"}">${s}</font>`,
      )
      .join(", ")}</font>`,
  );

  return undefined;
}

function matchesElementArg(room: Room): boolean {
  return (
    args.element === undefined ||
    room.element === (args.element === "none" ? "" : args.element)
  );
}

function visitPoi(labyrinth: Labyrinth, room: Room, retried = false): void {
  const page = visitUrl(`crimbo26.php?action=poi&pos=${room.pos}`, false);

  if (handlingChoice()) {
    if (
      labyrinth.poiName(room) !== "A Sober Demon" ||
      shouldFeedDemon(page, room)
    ) {
      if (!handlingChoice()) {
        visitUrl(`crimbo26.php?action=poi&pos=${room.pos}`, false);
      }

      runChoice(1);
    }
  } else {
    const requires = page.match(/\((requires (\d+) [a-zA-Z ]+)\)/);

    if (requires) {
      const firstFailure = !labyrinth.pileResist.has(room.pos);
      labyrinth.pileResist.set(room.pos, parseInt(requires[2]));

      if (firstFailure) {
        visitUrl("crimbo26.php?action=leave", false);
        return;
      }
    } else if (myAdventures() > 0 && !retried) {
      // Player was likely already in the labyrinth
      return visitPoi(labyrinth, room, true);
    }

    printHtml(
      highlightResistances(describeNoChoice(labyrinth, room, requires)),
    );
  }

  visitUrl("crimbo26.php?action=leave", false);
}

function describeNoChoice(
  labyrinth: Labyrinth,
  room: Room,
  requires: RegExpMatchArray | null,
): string {
  const name = labyrinth.poiName(room).replace(/^(A|An|The) /, "");

  if (requires) {
    return `The <font color="${ELEMENT_COLORS[room.element]}">${name}</font> at ${room.pos} ${requires[1]}`;
  }

  if (myAdventures() <= 0) {
    return `${name} has no choice at ${room.pos}, <font color="red">NOTE: You're out of adventures.</font>`;
  }

  return `No choice at ${room.pos}? You likely failed a ${room.element} resistance test.`;
}

function highlightResistances(text: string): string {
  for (const [element, color] of Object.entries(ELEMENT_COLORS)) {
    text = text.replace(
      new RegExp(`(\\d+ )?${element} resistance`, "g"),
      (match) =>
        `<font color="${color}">${match}</font> (You have ${numericModifier(`${element} Resistance`)})`,
    );
  }

  return text;
}

function shouldFeedDemon(page: string, room: Room): boolean {
  const match = page.match(/descitem\((\d+)\)/);

  if (sessionStorage.getItem("checkedMall") !== "true") {
    sessionStorage.setItem("checkedMall", "true");
    cliExecute("mallcheck");
  }

  if (!match) {
    print(`Couldn't figure out what the demon at ${room.pos} wants`, "red");

    return false;
  }

  const item = descToItem(match[1]);

  if (historicalPrice(item) > args.demonprice) {
    print(
      `Demon wants ${item} but that's ${historicalPrice(item)} meat, skipping`,
      "gray",
    );

    return false;
  }

  if (itemAmount(item) === 0) {
    if (args.demonbuy && buy(item, 1)) {
      print(`Demon wanted ${item} which you now have...`, "gray");
      return true;
    }

    print(`Demon wants ${item} but you don't have any, skipping`, "gray");

    return false;
  }

  return true;
}
