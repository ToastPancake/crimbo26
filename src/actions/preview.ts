import { ELEMENT_COLORS } from "../gamedata/data";
import { numericModifier, print } from "kolmafia";
import { args } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { Room } from "../gamedata/room";
import { turnBudget } from "../turns";
import { isPile, pileKey, requirement, Requirements } from "./piles";

export function printStop(map: Labyrinth, room: Room, cache: Requirements, label: string) {
  let line = label + " (" + room.pos + ") " + map.poiName(room) + " [" + room.element + "]";
  const pile = isPile(map, room);
  if (pile) {
    const level = requirement(cache, pileKey(map, room));
    line += level < 0 ? " | requirement unknown" :
      " | requires " + level + " | ~" + (2 * level) + " gems";
  }
  if (pile) print(line, ELEMENT_COLORS[room.element]);
  else print(line);
}

export function orderedTargets(map: Labyrinth, piles: Room[], cache: Requirements) {
  // Compute expensive names and cache keys once per candidate, never inside the sort.
  const ranked = piles.map(room => ({
    room, rank: requirement(cache, pileKey(map, room)), distance: room.x ** 2 + room.y ** 2,
  }));
  ranked.sort((a, b) => b.rank - a.rank || a.room.element.localeCompare(b.room.element) ||
    b.distance - a.distance);
  if (!args.visit) {
    estimatePiles(map, ranked.map(entry => entry.room), cache);
    return [];
  }
  if (args.minres !== undefined) {
    const minimum = args.minres;
    const selected = ranked.filter(entry => entry.rank >= minimum).map(entry => entry.room);
    print("Matching gem piles: " + selected.length + " of " + piles.length);
    return selected;
  }
  return ranked.map(entry => entry.room);
}

function estimatePiles(map: Labyrinth, piles: Room[], cache: Requirements) {
  const unlimited = args.maxres || (args.list && !args.currentres);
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
      if (args.list && !args.currentres && args.minres === undefined) printStop(map, room, cache, "Unestimated");
      return;
    }
    if (args.minres !== undefined && level < args.minres) {
      below++;
      return;
    }
    row.highest = Math.max(row.highest, level);
    if (!unlimited && row.resistance < level) {
      blocked++;
    } else if (turns >= budget) {
      over++;
      if (args.list && unlimited) printStop(map, room, cache, "Beyond budget");
    } else {
      if (args.list) printStop(map, room, cache, "Planned #" + (turns + 1));
      row.gems += 2 * level;
      row.turns++;
      turns++;
      gems += 2 * level;
    }
  });

  print("Estimate only: 2 gems per required resistance, 1 turn per pile. " +
    (unlimited ? "Assuming unlimited resistance." : "Current gear and buffs."), "blue");
  const turnText = (n: number) => n + (n === 1 ? " turn" : " turns");
  totals.forEach((row) => {
    const peak = args.list || unlimited
      ? ", highest known " + (row.highest < 0 ? "n/a" : row.highest)
      : "";
    print(row.element + " (res " + row.resistance + peak + "): " + row.gems + " gems, " + turnText(row.turns),
      ELEMENT_COLORS[row.element.toLowerCase()]);
  });
  print("Estimated total: " + gems + " gems, " + turnText(turns) + ". No turns spent.", "blue");
  print("Excluded: " + below + " below minres, " + blocked + " need more resistance, " +
    over + " beyond turn budget, " + unknown + " unknown.");
  if (unknown) {
    print("Run crimbohell scan to fill missing requirements. Use minres=0 to skip unknowns when visiting.", "red");
  }
  print("Use visit to collect with actual resistance.");
}
