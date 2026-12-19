import {
  buy,
  canEquip,
  cliExecute,
  descToItem,
  equip,
  equippedItem,
  handlingChoice,
  historicalAge,
  historicalPrice,
  Item,
  itemAmount,
  mallPrices,
  myAdventures,
  numericModifier,
  print,
  printHtml,
  runChoice,
  sessionStorage,
  visitUrl,
} from "kolmafia";
import { $items, $slot, have } from "libram";

import { args } from "../args";
import { ELEMENT_COLORS } from "../gamedata/data";
import { Labyrinth } from "../gamedata/labyrinth";
import {
  GEM_VEIN,
  GUARD_TOWER,
  PILE_OF_GEMS,
  Room,
  SOBER_DEMON,
} from "../gamedata/room";
import { reachedTurnLimit, turnsLeft } from "../turns";
import { resistance, ResistancePlanner } from "./resistance";

const GEM_PICKS = $items`7-Foot Dwarven mattock, Merkin digpick, Dwarvish War Mattock`;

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

  if (rooms.some((room) => room.poiType === GEM_VEIN) && !equipGemVeinTool()) {
    return;
  }

  const planner = new ResistancePlanner();

  if (rooms.some((room) => room.poiType === PILE_OF_GEMS)) {
    planner.wearAllRes();
  }

  const hasDemons = rooms.some((room) => room.poiType === SOBER_DEMON);

  // Only load if there's demons about and we're going for them
  if (hasDemons) {
    labyrinth.loadDemonDrinks();
  }

  const remainingDemons: Room[] = [];
  const skippedPiles: string[] = [];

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

      if (room.poiType === SOBER_DEMON) {
        const drink = labyrinth.demonDrinks.get(room.pos);

        // If we know the drink and we will not booze this demon
        if (drink !== undefined && !shouldFeedItem(descToItem(drink))) {
          remainingDemons.push(room);
        } else if (!visitPoi(labyrinth, room)) {
          // If we failed to booze the demon
          remainingDemons.push(room);
        }

        continue;
      }

      if (room.poiType === GEM_VEIN && !equipGemVeinTool()) {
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
        skippedPiles.push(
          `<font color="gray">Skipping <font color="${ELEMENT_COLORS[room.element]}">${labyrinth.poiName(room)}</font> at ${room.pos}, needs at least <font color="${ELEMENT_COLORS[room.element]}">${needed} ${room.element} resistance</font>, you have ${resistance(room.element)}</font>`,
        );

        continue;
      }

      visitPoi(labyrinth, room);
    }

    // At this step, we're now visiting sober demons that we didn't have a drink for
    if (args.buy) {
      // Buy drinks, return the rooms we can now do
      for (const room of buyDrinks(labyrinth, remainingDemons)) {
        if (myAdventures() <= 0) {
          print(`Not continuing, you're out of adventures.`, "red");
          return;
        }

        if (reachedTurnLimit()) {
          print(`Reached turn limit of ${args.turns}`, "blue");
          return;
        }

        if (visitPoi(labyrinth, room)) {
          remainingDemons.splice(remainingDemons.indexOf(room), 1);
        }
      }
    }
  } finally {
    if (skippedPiles.length > 10) {
      // Keeps the first 5 and last 5
      skippedPiles.splice(
        5,
        skippedPiles.length - 10,
        `<font color="gray">(${skippedPiles.length - 10} piles skipped...)</font>`,
      );
    }

    for (const line of skippedPiles) {
      printHtml(line);
    }

    printWantedDrinks(labyrinth, remainingDemons);

    // Only save if not fetching
    if (args.nofetch) {
      labyrinth.savePileResist();

      if (hasDemons) {
        labyrinth.saveDemonDrinks();
      }
    }
  }
}

function equipGemVeinTool(): boolean {
  if (args.nopick || GEM_PICKS.includes(equippedItem($slot`weapon`))) {
    return true;
  }

  const tool = GEM_PICKS.find((tool) => have(tool) && canEquip(tool));

  if (tool !== undefined && equip($slot`weapon`, tool)) {
    return true;
  }

  print(
    `For optimal reasons, a 'Gem Vein' needs one of ${GEM_PICKS.join(", ")} in your weapon slot, but we couldn't equip one. Use 'nopick' to go ahead anyways.`,
    "red",
  );

  return false;
}

function printWantedDrinks(labyrinth: Labyrinth, demons: Room[]) {
  const wanted = new Map<string, number>();

  for (const room of demons) {
    const descid = labyrinth.demonDrinks.get(room.pos);

    if (descid !== undefined) {
      wanted.set(descid, (wanted.get(descid) ?? 0) + 1);
    }
  }

  const drinks = [...wanted]
    .map(([descid, count]) => ({ item: descToItem(descid), count }))
    .sort((a, b) => historicalPrice(a.item) - historicalPrice(b.item))
    .slice(0, 10);

  if (drinks.length === 0) {
    return;
  }

  print(`Cheapest drinks the remaining demons want:`, "blue");

  for (const { item, count } of drinks) {
    print(`${count}x ${item} (${historicalPrice(item)} meat each)`, "gray");
  }
}

// Cheapest first, as many drinks as we have turns
function buyDrinks(labyrinth: Labyrinth, demons: Room[]): Room[] {
  // Uses historicalPrice from 'mallcheck', if you don't have mallcheck, well, uh, fun.
  const demonPrice = (room: Room) =>
    historicalPrice(descToItem(labyrinth.demonDrinks.get(room.pos)!));

  const planned = demons
    .filter(
      (room) =>
        labyrinth.demonDrinks.has(room.pos) &&
        demonPrice(room) <= args.demonprice,
    )
    .sort((a, b) => demonPrice(a) - demonPrice(b))
    .slice(0, Math.max(0, turnsLeft()));
  const drinks = planned.map((room) => labyrinth.demonDrinks.get(room.pos)!);

  for (const descid of new Set(drinks)) {
    const item = descToItem(descid);
    const missing =
      drinks.filter((drink) => drink === descid).length - itemAmount(item);

    if (missing > 0) {
      buy(item, missing, args.demonprice);
    }
  }

  return planned;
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

// True if the choice was taken
function visitPoi(labyrinth: Labyrinth, room: Room, retried = false): boolean {
  const page = visitUrl(`crimbo26.php?action=poi&pos=${room.pos}`, false);
  let used = false;

  if (handlingChoice()) {
    if (
      labyrinth.poiName(room) !== "A Sober Demon" ||
      shouldFeedDemon(labyrinth, page, room)
    ) {
      if (!handlingChoice()) {
        visitUrl(`crimbo26.php?action=poi&pos=${room.pos}`, false);
      }

      runChoice(1);
      used = true;
    }
  } else {
    const requires = page.match(/\((requires (\d+) [a-zA-Z ]+)\)/);

    if (requires) {
      const firstFailure = !labyrinth.pileResist.has(room.pos);
      labyrinth.pileResist.set(room.pos, parseInt(requires[2]));

      if (firstFailure) {
        visitUrl("crimbo26.php?action=leave", false);
        return false;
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

  return used;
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

function shouldFeedDemon(
  labyrinth: Labyrinth,
  page: string,
  room: Room,
): boolean {
  const match = page.match(/descitem\((\d+)\)/);

  if (!match) {
    print(`Couldn't figure out what the demon at ${room.pos} wants`, "red");

    return false;
  }

  labyrinth.demonDrinks.set(room.pos, match[1]);

  return shouldFeedItem(descToItem(match[1]));
}

function shouldFeedItem(item: Item): boolean {
  if (sessionStorage.getItem("checkedMall") !== "true") {
    sessionStorage.setItem("checkedMall", "true");
    cliExecute("mallcheck");

    // Grabs 50 items
    const totalAge = () =>
      Item.all()
        .filter((i) => i.tradeable)
        .slice(0, 50)
        .map((i) => Math.min(2, historicalAge(i)))
        .reduce((l, r) => l + r, 0);

    // Looks like the total age is over half a day old, they don't have the mallcheck script probably, so lets just do it ourselves
    if (totalAge() > 25) {
      mallPrices("allitems");
    }
  }

  if (historicalPrice(item) > args.demonprice) {
    print(
      `Demon wants ${item} but that's ${historicalPrice(item)} meat, skipping`,
      "gray",
    );

    return false;
  }

  if (itemAmount(item) === 0) {
    if (!args.buy) {
      print(`Demon wants ${item} but you don't have any, skipping...`, "gray");
    }

    return false;
  }

  return true;
}
