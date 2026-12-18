import { numericModifier, print } from "kolmafia";
import { args } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { Room } from "../gamedata/room";
import { turnBudget } from "../turns";
import { isPile, pileKey, requirement, Requirements } from "./piles";

export function printStop(map: Labyrinth, room: Room, cache: Requirements, label: string) {
  let line = label + " (" + room.pos + ") " + map.poiName(room) + " [" + room.element + "]";
  if (isPile(map, room)) {
    const level = requirement(cache, pileKey(map, room));
    line += level < 0 ? " | requirement unknown" :
      " | requires " + level + " | ~" + (2 * level) + " gems";
  }
  print(line);
}

export function orderedTargets(map: Labyrinth, rooms: Room[], cache: Requirements) {
  const rank = (room: Room) => requirement(cache, pileKey(map, room));
  const piles = rooms.filter((room) => isPile(map, room));
  // Group equal requirements by element, preserving distance within groups, and non-pile positions in mixed runs.
  piles.sort((a, b) => rank(b) - rank(a) || a.element.localeCompare(b.element));
  if (!args.visit) {
    estimatePiles(map, piles, cache, rooms.length - piles.length);
    if (args.list && args.minres === undefined) {
      rooms.filter((room) => !isPile(map, room)).forEach((room) =>
        printStop(map, room, cache, "Non-gem target")
      );
    }
    return [];
  }
  if (args.minres !== undefined) {
    const minimum = args.minres;
    const selected = piles.filter((room) => rank(room) >= minimum);
    print("Matching gem piles: " + selected.length + " of " + piles.length);
    return selected;
  }
  let next = 0;
  return rooms.map((room) => isPile(map, room) ? piles[next++] : room);
}

function estimatePiles(map: Labyrinth, piles: Room[], cache: Requirements, others: number) {
  const elements = ["Hot", "Cold", "Spooky", "Stench", "Sleaze"];
  const totals = elements.map((element) => ({
    element, resistance: numericModifier(element + " Resistance"), gems: 0, turns: 0, highest: -1,
  }));
  const budget = turnBudget();
  let turns = 0;
  let gems = 0;
  let unknown = 0;
  let blocked = 0;
  let below = 0;
  let over = 0;

  // Track peaks across matching piles even when today's turn budget is exhausted.
  piles.forEach((room) => {
    const level = requirement(cache, pileKey(map, room));
    const name = map.poiName(room).toLowerCase();
    const row = totals.find((entry) => name.includes(entry.element.toLowerCase() + " gems"));
    if (level < 0 || !row) {
      unknown++;
      if (args.list && args.minres === undefined) printStop(map, room, cache, "Unestimated");
      return;
    }
    if (args.minres !== undefined && level < args.minres) {
      below++;
      return;
    }
    row.highest = Math.max(row.highest, level);
    if (!args.maxres && row.resistance < level) {
      blocked++;
    } else if (turns >= budget) {
      over++;
      if (args.list && args.maxres) printStop(map, room, cache, "Beyond budget");
    } else {
      if (args.list) printStop(map, room, cache, "Planned #" + (turns + 1));
      row.gems += 2 * level;
      row.turns++;
      turns++;
      gems += 2 * level;
    }
  });

  print("Estimate only: 2 gems per required resistance, 1 turn per pile. " +
    (args.maxres ? "Assuming unlimited resistance." : "Current gear and buffs."), "blue");
  const turnText = (n: number) => n + (n === 1 ? " turn" : " turns");
  totals.forEach((row) => {
    const peak = args.list || args.maxres
      ? ", highest known " + (row.highest < 0 ? "n/a" : row.highest)
      : "";
    print(row.element + " (res " + row.resistance + peak + "): " + row.gems + " gems, " + turnText(row.turns));
  });
  print("Estimated total: " + gems + " gems, " + turnText(turns) + ". No turns spent.", "blue");
  print("Excluded: " + below + " below minres, " + blocked + " need more resistance, " +
    over + " beyond turn budget, " + unknown + " unknown.");
  if (unknown) {
    print("Run crimbohell scan to fill missing requirements. Use minres=0 to skip unknowns when visiting.", "red");
  }
  if (others && args.minres === undefined) {
    print(others + " non-gem POIs excluded from estimates. They may cost turns with visit.", "red");
  }
  print(args.maxres ? "Remove maxres and add visit to collect with actual resistance." : "Add visit to spend turns.");
}

