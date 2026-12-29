import { ELEMENT_COLORS } from "../gamedata/data";
import { bufferToFile, currentRound, fileToBuffer, handlingChoice, myAdventures, myTurncount, print, visitUrl } from "kolmafia";
import { args } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { Room } from "../gamedata/room";

const resistanceFile = "crimbo26_resistance.json";
export type Requirements = Record<string, number>;

export function pileKey(map: Labyrinth, room: Room) {
  return room.pos + " " + map.poiName(room);
}

export function isPile(map: Labyrinth, room: Room) {
  // Only the elemental pile prototype is safe for the pile choice.
  return room.poiType === 7 && /\bpile of (hot|cold|spooky|stench|sleaze) gems\b/i.test(map.poiName(room));
}

export function readRequirements(): Requirements {
  const raw = fileToBuffer(resistanceFile);
  if (!raw) return {};
  const cache = JSON.parse(raw);
  if (!cache || typeof cache !== "object" || Array.isArray(cache)) {
    throw new Error("Invalid " + resistanceFile);
  }
  return cache;
}

export function requirement(cache: Requirements, key: string) {
  const value = cache[key];
  return Number.isInteger(value) && value >= 0 ? value : -1;
}

export function parseRequirement(page: string, name: string) {
  const plain = page.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ");
  const match = plain.match(/\brequires?\s+(\d+)\s+(hot|cold|spooky|stench|sleaze)\s+resistance\b/i);
  if (!match || !name.toLowerCase().includes(match[2].toLowerCase())) return -1;
  return Number(match[1]);
}

export function scanPiles(map: Labyrinth, elements: Set<string>) {
  if (handlingChoice() || currentRound() > 0) {
    throw new Error("Finish your current choice or fight before scanning.");
  }
  const local = readRequirements();
  const turns = myTurncount();
  const adventures = myAdventures();
  let found = 0;
  let cached = 0;
  let unknown = 0;
  const piles = map.matchingRooms(room => room.poiType === 7 && elements.has(room.element) && isPile(map, room));
  const unused = piles.filter((room) => !map.isUsed(room));
  const available = map.sortedRooms(unused.filter((room) => !map.isLocked(room)));
  const cache = withShared(map, local, available);
  print("Map: " + map.rooms.size + " rooms, " + piles.length + " gem piles, " +
    (piles.length - unused.length) + " used, " + (unused.length - available.length) +
    " locked, " + available.length + " to check.");
  if (!piles.length) {
    const examples = map.matchingRooms((room) => /gem|pile/i.test(map.poiName(room)))
      .slice(0, 5).map((room) => room.poiType + " " + map.poiName(room));
    print("No gem piles recognized. Gem-related POIs: " + (examples.join(", ") || "none"), "red");
    return;
  }
  for (const room of available) {
    const key = pileKey(map, room);
    let level = requirement(cache, key);
    if (level >= 0) {
      cached++;
      print(key + " requires " + level + (key in local ? " (cached)" : " (shared)"), ELEMENT_COLORS[room.element]);
      continue;
    }

    // The inspection path never submits a choice, even when we pass the test.
    try {
      const page = visitUrl("crimbo26.php?action=poi&pos=" + room.pos, false);
      level = parseRequirement(page, map.poiName(room));
    } finally {
      visitUrl("crimbo26.php?action=leave", false);
    }
    if (myTurncount() !== turns || myAdventures() !== adventures) {
      throw new Error("Turn or adventure count changed at " + key + ". Stopping scan.");
    }
    if (handlingChoice() || currentRound() > 0) {
      throw new Error("Still in a choice or fight at " + key + ". Stopping scan.");
    }
    if (level < 0) {
      unknown++;
      print(key + " requirement unknown. Retry with lower resistance.", ELEMENT_COLORS[room.element]);
      continue;
    }
    remember(local, key, level);
    found++;
    print(key + " requires " + level, ELEMENT_COLORS[room.element]);
  }
  print("Gem piles: " + found + " new, " + cached + " cached, " + unknown + " unknown.");
}


export function remember(local: Requirements, key: string, level: number) {
  local[key] = level;
  if (!bufferToFile(JSON.stringify(local), resistanceFile)) {
    throw new Error("Could not save " + resistanceFile);
  }
}

export function withShared(map: Labyrinth, local: Requirements, rooms: Room[]): Requirements {
  if (!args.fetch || args.nofetch) return local;
  const missing = new Map<string, string>();
  for (const room of rooms) {
    const key = pileKey(map, room);
    if (isPile(map, room) && requirement(local, key) < 0) missing.set(room.pos, key);
  }
  if (missing.size <= 2) return local;
  const cache = { ...local };
  try {
    const { piles } = JSON.parse(visitUrl("https://crimbo26.lib.co.nz/piles.json", false));
    if (!Array.isArray(piles)) throw new Error("Malformed pile data");
    let count = 0;
    for (const pile of piles) {
      if (!pile || ![pile.x, pile.y, pile.resist].every(Number.isSafeInteger) || pile.resist < 0) continue;
      const key = missing.get(pile.x + "," + pile.y);
      if (key && requirement(cache, key) < 0) {
        cache[key] = pile.resist;
        count++;
      }
    }
    print("Using " + count + " shared pile requirements for this run.");
    return cache;
  } catch {
    print("Shared pile data unavailable. Using local requirements.", "red");
    return local;
  }
}
