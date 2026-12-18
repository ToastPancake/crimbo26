import {
  abort,
  appendBufferToFile,
  availableChoiceOptions,
  bufferToFile,
  buy,
  cliExecute,
  currentRound,
  descToItem,
  fileToBuffer,
  getProperty,
  handlingChoice,
  historicalPrice,
  Item,
  itemAmount,
  mallPrice,
  myAdventures,
  myHp,
  myMaxhp,
  myMaxmp,
  myMp,
  myTurncount,
  numericModifier,
  print,
  printHtml,
  runChoice,
  sessionStorage,
  setProperty,
  useSkill,
  visitUrl,
} from "kolmafia";
import { $skill, Macro } from "libram";

import { ELEMENT_COLORS, ELEMENTS, WORDS } from "./data";
import { Args } from "./GrimArgs";

import { chooseGear, describe, estimate, readVeins, recordVein, reportVeins, verifyGear, withGear } from "./veins";

const args = Args.create(
  "crimbo_26",
  "A helper script for the ol' 26 Crimbo. To use these options, you'll want to either say their name eg 'crimbohell dump' or set them to an option such as 'crimbohell targetpoi=\"Sober Demon\"'. You can also set the preferences to set those options",
  {
    zone: Args.string({
      help: "Initials of a room to find, eg 'pdl' for 'The Polar Dry-Ice Library'. Letters can be in any order, use * or leave one out for any letter. Or the full zone name",
    }),
    targetpoi: Args.strings({
      help: "Comma separated names of the POIs to visit, beware they all take adventures. Can use partial names, but only exact matches & whole words. Eg 'targetpoi=\"sober demon, meat mound\"'",
      default: [
        "Pile of Spooky Gems",
        "Pile of Sleaze Gems",
        "Pile of Cold Gems",
        "Pile of Hot Gems",
        "Pile of Stench Gems",
      ],
    }),
    demonprice: Args.number({
      help: "Maximum Meat per Sober Demon drink. Set to 0 to skip demons.",
      default: 100,
    }),
    demonbuy: Args.boolean({
      help: "Use this flag to tell the script to buy the needed item for the demon",
      default: false,
    }),
    turns: Args.number({
      help: "Turns to spend, eg 'turns=100'. Use a negative number to stop at that many adventures left instead, eg 'turns=-100'. Unlimited if not set",
    }),
    stack: Args.flag({
      help: "Try legal mining tool combinations including the Disembodied Hand. Experimental.",
      setting: "",
    }),
    stats: Args.flag({
      help: "Show logged diamond vein yields by gear and distance, without contacting the map.",
      setting: "",
    }),
    diamondvalue: Args.number({
      help: "Optional Meat per diamond for the demon vs vein comparison.",
      setting: "",
    }),
    diamonds: Args.flag({
      help: "Try affordable neutral Sober Demons first, then ordinary neutral Gem Veins with your mattock.",
      setting: "",
    }),
    scan: Args.flag({
      help: "Inspect unlocked, unused gem piles without collecting. Lower resistance manually first.",
      setting: "",
    }),
    list: Args.flag({
      help: "Print planned stops or each actual POI attempt with coordinates and cached requirements.",
      setting: "",
    }),
    maxres: Args.flag({
      help: "Preview with unlimited resistance. Combine with list to see even piles beyond the turn budget.",
      setting: "",
    }),
    noburn: Args.flag({
      help: "Skip automatic KoLmafia mana burning during this visit.",
      setting: "",
    }),
    visit: Args.flag({
      help: "Spend turns on selected POIs or farming. Without visit, gem collection only prints an estimate.",
      setting: "",
    }),
    minres: Args.number({
      help: "Collect only gem piles with a known requirement at or above this level.",
      setting: "",
    }),
    dump: Args.flag({
      help: "Dumps all known POI into crimbo26_poi_dump.tsv",
    }),
    farm: Args.string({
      help: "NOT RECOMMENDED: Basic farming of a zone (provide zone initials or name) or guard tower (full name) by spamming saucegeyser, restoring hp, and going into the same zone over and over until one of [defeat, less than 100 mp, no adventures]",
    }),
  },
);

// Names taken from the raw
// id, element + exits, code, proto id, name, gate tower, image
type MapRoom = [number, number, number, number, string, number, string];

const POI_TYPES = [
  "",
  "???",
  "Meat Mound",
  "Gem Vein",
  "Damned Elf",
  "Sober Demon",
  "Tear in the World",
  "Pile of Gems",
  "Whiteboard",
  "Cardboard Box",
  "Guard Tower",
  "???", // Not seen yet
  "Dig Reward", // Not seen yet, but exists?
  "Giant Vein of Gems",
  "Accursed Oven",
  "Tub",
  "Helletype Terminal",
];

const resistanceFile = "crimbo26_resistance.json";
type Requirements = Record<string, number>;

function pileKey(map: HellLabyrinth, room: MapRoom) {
  return map.getPos(room) + " " + map.getPoiName(room);
}

function isPile(map: HellLabyrinth, room: MapRoom) {
  // Prototype 7 is a pile. Display names can include articles or markup.
  return Number(room[3]) === 7 || /\bpile of (hot|cold|spooky|stench|sleaze) gems\b/i.test(map.getPoiName(room));
}

function readRequirements(): Requirements {
  const raw = fileToBuffer(resistanceFile);
  if (!raw) return {};
  const cache = JSON.parse(raw);
  if (!cache || typeof cache !== "object" || Array.isArray(cache)) {
    throw new Error("Invalid " + resistanceFile);
  }
  return cache;
}

function requirement(cache: Requirements, key: string) {
  const value = cache[key];
  return Number.isInteger(value) && value >= 0 ? value : -1;
}

function parseRequirement(page: string, name: string) {
  const plain = page.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ");
  const match = plain.match(/\brequires?\s+(\d+)\s+(hot|cold|spooky|stench|sleaze)\s+resistance\b/i);
  if (!match || !name.toLowerCase().includes(match[2].toLowerCase())) return -1;
  return Number(match[1]);
}

function scanPiles(map: HellLabyrinth) {
  if (handlingChoice() || currentRound() > 0) {
    throw new Error("Finish your current choice or fight before scanning.");
  }
  const cache = readRequirements();
  const turns = myTurncount();
  const adventures = myAdventures();
  let found = 0;
  let cached = 0;
  let unknown = 0;
  const rooms = map.getRooms();
  const piles = rooms.filter((room) => isPile(map, room));
  const unused = piles.filter((room) => !map.isUsed(room));
  const available = unused.filter((room) => !map.isLocked(room));
  print("Map: " + rooms.length + " rooms, " + piles.length + " gem piles, " +
    (piles.length - unused.length) + " used, " + (unused.length - available.length) +
    " locked, " + available.length + " to check.");
  if (!piles.length) {
    const examples = rooms.filter((room) => /gem|pile/i.test(map.getPoiName(room)))
      .slice(0, 5).map((room) => room[3] + " " + map.getPoiName(room));
    print("No gem piles recognized. Gem-related POIs: " + (examples.join(", ") || "none"), "red");
    return;
  }
  for (const room of available) {
    const key = pileKey(map, room);
    let level = requirement(cache, key);
    if (level >= 0) {
      cached++;
      print(key + " requires " + level + " (cached)", "gray");
      continue;
    }

    // The inspection path never submits a choice, even when we pass the test.
    try {
      const page = visitUrl("crimbo26.php?action=poi&pos=" + map.getPos(room), false);
      level = parseRequirement(page, map.getPoiName(room));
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
      print(key + " requirement unknown. Retry with lower resistance.", "red");
      continue;
    }
    cache[key] = level;
    if (!bufferToFile(JSON.stringify(cache), resistanceFile)) {
      throw new Error("Could not save " + resistanceFile);
    }
    found++;
    print(key + " requires " + level, "blue");
  }
  print("Gem piles: " + found + " new, " + cached + " cached, " + unknown + " unknown.");
}

// Direct Crimbo requests bypass the usual between-adventure mana check.
// Manual "burn extra" skips the automatic trigger, so check it here.
function burnExcessMp(combat: boolean) {
  if (!args.visit || args.noburn || handlingChoice() || currentRound() > 0) return;
  const threshold = parseFloat(getProperty("manaBurningThreshold"));
  const trigger = parseFloat(getProperty("manaBurningTrigger"));
  const recovery = parseFloat(getProperty("mpAutoRecovery"));
  const max = myMaxmp();
  if (!(threshold >= 0) || !(max > 0) || !(myMp() >= Math.floor(trigger * max))) return;

  const minimum = Math.floor(Math.max(threshold, recovery) * max) + 1;
  const reserve = combat ? Math.max(101, minimum) : minimum;
  if (!(myMp() > reserve)) return;

  // BurnMpCommand calls recoverHP first. Suppress unrelated recovery, effect
  // removal and arbitrary fallback commands, but keep native buffs and summons.
  const overrides: Record<string, string> = {
    hpAutoRecovery: "-0.05",
    recoveryScript: "",
    removeMalignantEffects: "false",
    lastChanceBurn: "",
  };
  const saved: Record<string, string> = {};
  try {
    Object.keys(overrides).forEach((key) => {
      const old = getProperty(key);
      if (old !== overrides[key]) {
        saved[key] = old;
        setProperty(key, overrides[key]);
      }
    });
    if (!cliExecute(reserve > minimum ? "burn -" + reserve : "burn extra")) {
      throw new Error("KoLmafia mana burning failed. Stopping before the next visit.");
    }
  } finally {
    Object.keys(saved).forEach((key) => setProperty(key, saved[key]));
  }
}

function printStop(map: HellLabyrinth, room: MapRoom, cache: Requirements, label: string) {
  let line = label + " (" + map.getPos(room) + ") " + map.getPoiName(room) + " [" + ELEMENTS[room[1] & 7] + "]";
  if (isPile(map, room)) {
    const level = requirement(cache, pileKey(map, room));
    line += level < 0 ? " | requirement unknown" :
      " | requires " + level + " | ~" + (2 * level) + " gems";
  }
  print(line);
}

function orderedTargets(map: HellLabyrinth, wanted: string[], cache: Requirements) {
  const rank = (room: MapRoom) => requirement(cache, pileKey(map, room));
  const rooms = map.getRooms().filter((room) =>
    wanted.includes(map.getPoiName(room)) && !map.isUsed(room) && !map.isLocked(room)
  );
  const piles = rooms.filter((room) => isPile(map, room));
  // Preserve the old distance order on ties, and non-pile positions in mixed runs.
  piles.sort((a, b) => rank(b) - rank(a));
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

function estimatePiles(map: HellLabyrinth, piles: MapRoom[], cache: Requirements, others: number) {
  const elements = ["Hot", "Cold", "Spooky", "Stench", "Sleaze"];
  const totals = elements.map((element) => ({
    element, resistance: numericModifier(element + " Resistance"), gems: 0, turns: 0, highest: -1,
  }));
  const budget = Math.max(0, Math.min(myAdventures() - map.keepAdvs, map.stopAtTurn - myTurncount()));
  let turns = 0;
  let gems = 0;
  let unknown = 0;
  let blocked = 0;
  let below = 0;
  let over = 0;

  // Track peaks across matching piles even when today's turn budget is exhausted.
  piles.forEach((room) => {
    const level = requirement(cache, pileKey(map, room));
    const name = map.getPoiName(room).toLowerCase();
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

class HellLabyrinth {
  roomsFile = "crimbo26_rooms.txt";
  stateFile = "crimbo26_state.json";
  rooms: Map<number, MapRoom> = new Map();
  // Basically meta about what rooms there are, we don't presume to know everything
  protos: { [id: string]: { n: string } } = {};
  towers: { [id: string]: [number, number] } = {};
  used: number[] = [];
  stopAtTurn = Infinity; // Really need to use this more often, -1 is messy
  keepAdvs = 0; // Presumably, they don't want to continue when they're out of advs
  // Basically index
  seq = 0;

  loadRooms() {
    // Takes roughly 41ms for me to load, not bad enough to fuss.
    // Otherwise, ideas would be to chunk it every so often
    for (const line of fileToBuffer(this.roomsFile).split("\n")) {
      if (line === "") {
        continue;
      }

      const room: MapRoom = JSON.parse(line);

      this.rooms.set(room[0], room);
    }

    const state = fileToBuffer(this.stateFile);

    if (state !== "") {
      const json = JSON.parse(state);

      // A missing room file must not resume from the previous map cursor.
      if (this.rooms.size > 0) {
        this.seq = json.seq;
        this.protos = json.protos;
      }
    }
  }

  updateRooms() {
    let more = true;

    while (more) {
      const json = JSON.parse(
        visitUrl(`crimbo26.php?action=updates&since=${this.seq}`, false),
      );
      let newLines = "";

      for (const room of json.rooms) {
        this.rooms.set(room[0], room);
        newLines += `${JSON.stringify(room)}\n`;
      }

      appendBufferToFile(newLines, this.roomsFile);

      // Updates meta
      Object.assign(this.protos, json.protos);

      this.seq = json.seq;
      this.towers = json.towers ?? this.towers;
      if (json.spent || json.towersused) {
        // Try to do some null safety
        this.used = [...(json.spent ?? []), ...(json.towersused ?? [])];
      }
      more = json.more;

      bufferToFile(
        JSON.stringify({ seq: this.seq, protos: this.protos }),
        this.stateFile,
      );
    }
  }

  getRooms(): MapRoom[] {
    const rooms = [...this.rooms.values()];

    // Furthest out first, so that we try the highest rewards first, before getting the lower
    rooms.sort((a, b) => {
      return this.distanceSquared(b) - this.distanceSquared(a);
    });

    return rooms;
  }

  distanceSquared(room: MapRoom) {
    return this.getX(room) ** 2 + this.getY(room) ** 2;
  }

  isDiamondVein(room: MapRoom) {
    return Number(room[3]) === 3 && Number.isInteger(room[1]) &&
      ELEMENTS[room[1] & 7] === "physical" && !this.isLocked(room) && !this.isUsed(room);
  }

  getX(room: MapRoom): number {
    return (room[0] % 1333) - 666;
  }

  getY(room: MapRoom): number {
    return Math.floor(room[0] / 1333) - 666;
  }

  /**
   * Cords of the room for url requests
   */
  getPos(room: MapRoom): string {
    return `${this.getX(room)},${this.getY(room)}`;
  }

  // Taken from c26code() on the map
  getCode(room: MapRoom): string {
    const n = room[2];

    return String.fromCharCode(
      97 + Math.floor(n / 676),
      97 + (Math.floor(n / 26) % 26),
      97 + (n % 26),
    );
  }

  getZoneName(room: MapRoom): string {
    const element = ELEMENTS[room[1] & 7];
    const n = room[2];
    const words = [
      WORDS[`${element}_1`][Math.floor(n / 676)],
      WORDS[`${element}_2`][Math.floor(n / 26) % 26],
      WORDS["all_3"][n % 26],
    ];
    let name = "The";

    for (const word of words) {
      name += ` ${word.charAt(0).toUpperCase()}${word.slice(1)}`;
    }

    return name;
  }

  getExits(room: MapRoom): string {
    const exits = room[1] >> 3;

    return ["n", "e", "s", "w"].filter((_, i) => exits & (1 << i)).join(",");
  }

  getPoiName(room: MapRoom): string {
    if (room[3] === 0) {
      return "";
    }

    const name = room[4] || this.protos[room[3]]?.n || "";
    if (Number(room[3]) !== 7 && !/pile/i.test(name)) return name;
    const plain = name.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
    if (Number(room[3]) === 7 && (!plain || /^(?:a |the )?pile of gems$/i.test(plain))) {
      const element = ELEMENTS[room[1] & 7];
      if (element && element !== "physical") {
        return "Pile of " + element.charAt(0).toUpperCase() + element.slice(1) + " Gems";
      }
    }
    return plain;
  }

  /**
   * Unknown if locked is a thing we see, no towers existed at this time
   */
  isLocked(room: MapRoom): boolean {
    let tower = room[5];

    while (tower && this.towers[tower]) {
      if (!this.towers[tower][1]) {
        return true;
      }

      tower = this.towers[tower][0];
    }

    return false;
  }

  isUsed(room: MapRoom): boolean {
    return this.used.includes(room[0]);
  }

  findZones(search: string): MapRoom[] {
    search = search.toLowerCase();

    const posSearch = this.getRooms().filter(
      (room) => this.getPos(room) === search,
    );

    if (posSearch.length) {
      return posSearch;
    }

    // If more than 3 chars, look for full name, not initials
    if (search.length > 3) {
      return this.getRooms().filter((room) =>
        this.getZoneName(room).toLowerCase().includes(search),
      );
    }

    return this.getRooms().filter((room) => {
      const letters = this.getCode(room).split("");

      for (const letter of search.split("")) {
        if (letter === "*") {
          continue;
        }

        const index = letters.indexOf(letter);

        if (index < 0) {
          return false;
        }

        letters.splice(index, 1);
      }

      return true;
    });
  }

  printZones(search: string) {
    const rooms = this.findZones(search);

    if (rooms.length === 0) {
      printHtml(
        `<font color="red">Couldn't find any zones for ${search}</font>`,
      );

      return;
    }

    // Rooms already sorted earlier.
    for (const room of rooms) {
      let line = `<font color="blue">${this.getZoneName(room)}</font> at <font color="green">${this.getPos(room)}</font>`;

      // Not sure if this does anything, but it exists in the page. Might be internal data we never see as anything but false
      if (this.isLocked(room)) {
        line += ` <font color="red">(locked)</font>`;
      }

      printHtml(line);
    }
  }

  farmZone(search: string) {
    const tower = this.getRooms().find(
      (room) =>
        // Tower POI
        room[3] === 10 &&
        (this.getPos(room) === search ||
          this.getPoiName(room).toLowerCase().includes(search.toLowerCase())),
    );
    const rooms = tower
      ? [tower]
      : this.findZones(search).filter((room) => !this.isLocked(room));

    if (rooms.length !== 1) {
      printHtml(
        `<font color="red">Found ${rooms.length} unlocked zones for ${search}, need exactly one to farm</font>`,
      );
      this.printZones(search);

      return;
    }

    const room = rooms[0];

    printHtml(
      `Farming <font color="blue">${tower ? this.getPoiName(room) : this.getZoneName(room)}</font> at <font color="green">${this.getPos(room)}</font>`,
    );

    setProperty("_lastCombatLost", "false");

    while (true) {
      if (getProperty("_lastCombatLost") === "true") {
        print("Lost last combat", "red");
        return;
      } else if (myAdventures() === 0) {
        print("Out of advs", "red");
        return;
      } else if (this.reachedTurnLimit()) {
        print(`Reached turn limit of ${args.turns}`, "red");
        return;
      } else if (myMp() <= 100) {
        print("Out of MP", "red");
        return;
      }

      // If I run out of MP, I have issues)
      // Always heal to full
      if (myHp() < myMaxhp()) {
        useSkill(
          $skill`Cannelloni Cocoon`,
          Math.ceil((myMaxhp() - myHp()) / 1000),
        );
      }

      burnExcessMp(true);
      // Farm farm farm
      if (tower) {
        visitUrl(`crimbo26.php?action=poi&pos=${this.getPos(room)}`, false);

        if (!handlingChoice()) {
          print(
            `The tower has stopped giving a choice, seems like you're done here.`,
            "red",
          );

          return;
        }

        runChoice(1);
        // Idk why this is needed, we can't seem to visit fight.php directly, don't recall what's going on
        visitUrl("main.php");
      } else {
        visitUrl(
          `crimbo26.php?action=adventure&pos=${this.getPos(room)}`,
          false,
        );
      }

      if (currentRound() === 0) {
        abort("Adventured but didn't get a fight!");
      }

      Macro.skill($skill`Saucegeyser`)
        .repeat()
        .submit();
    }
  }

  reachedTurnLimit(): boolean {
    return myTurncount() >= this.stopAtTurn || myAdventures() <= this.keepAdvs;
  }

  shouldFeedDemon(page: string, room: MapRoom, cap = args.demonprice): boolean {
    if (cap <= 0) return false;
    const match = page.match(/descitem\((\d+)\)/);

    if (!args.diamonds && sessionStorage.getItem("checkedMall") !== "true") {
      sessionStorage.setItem("checkedMall", "true");
      cliExecute("mallcheck");
    }

    if (!match) {
      print(
        `Couldn't figure out what the demon at ${this.getPos(room)} wants`,
        "red",
      );

      return false;
    }

    const item = descToItem(match[1]);

    if (args.diamonds && !(item.inebriety > 0)) {
      print("Unrecognized booze request at " + this.getPos(room) + ". Skipping.", "gray");
      return false;
    }
    const price = args.diamonds ? mallPrice(item) : historicalPrice(item);
    if (!(price > 0 && price <= cap)) {
      print(
        `Demon wants ${item} (price ${price}, cap ${cap}). Skipping`,
        "gray",
      );

      return false;
    }

    if (itemAmount(item) === 0) {
      if (args.demonbuy) {
        const result = buy(item, 1, cap);

        if (result && itemAmount(item) > 0) {
          print(`Demon wanted ${item} which you now have...`, "gray");
          return true;
        }
      }

      print(`Demon wants ${item} but you don't have any, skipping`, "gray");

      return false;
    }

    return true;
  }

  visitPoi(room: MapRoom) {
    if ([3, 13].includes(Number(room[3])) || /\bvein\b/i.test(this.getPoiName(room))) {
      throw new Error("Veins require the dedicated diamond route.");
    }
    const page = visitUrl(
      `crimbo26.php?action=poi&pos=${this.getPos(room)}`,
      false,
    );

    if (!handlingChoice()) {
      // Try the page text if we can see something, otherwise let us guess
      const requires = page.match(/\((requires \d+ [a-zA-Z ]+)\)/);
      const name = this.getPoiName(room).replace(/^(A|An|The) /, "");
      let reason = `No choice at ${this.getPos(room)}? You likely failed a ${ELEMENTS[room[1] & 7]} resistance test.`;

      if (requires) {
        reason = `The <font color="${ELEMENT_COLORS[ELEMENTS[room[1] & 7]]}">${name}</font> at ${this.getPos(room)} ${requires[1]}`;
      } else if (myAdventures() <= 0) {
        reason = `${name} has no choice at ${this.getPos(room)}, <font color="red">NOTE: You're out of adventures.</font>`;
      }

      for (const [element, color] of Object.entries(ELEMENT_COLORS)) {
        const modifier = `${element.charAt(0).toUpperCase()}${element.slice(1)} Resistance`;

        reason = reason.replace(
          new RegExp(`(\\d+ )?${element} resistance`, "g"),
          (text) =>
            `<font color="${color}">${text}</font> (You have ${numericModifier(modifier)})`,
        );
      }

      printHtml(reason);
    } else if (
      this.getPoiName(room) !== "A Sober Demon" ||
      this.shouldFeedDemon(page, room)
    ) {
      // Try get back into the choice?
      if (!handlingChoice()) {
        visitUrl(`crimbo26.php?action=poi&pos=${this.getPos(room)}`, false);
      }
      runChoice(1);
    }

    visitUrl("crimbo26.php?action=leave", false);
  }

  visitPois(targets: string[]) {
    const poiNames = [
      ...new Set(
        this.getRooms()
          .filter((room) => room[3] !== 10)
          .map((room) => this.getPoiName(room)),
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
      this.diamondVeins(false);
      return;
    }

    const cache = readRequirements();
    let lastBurnCheck = -1;
    for (const room of orderedTargets(this, wanted, cache)) {
      if (myAdventures() <= 0) {
        print(`Not continuing, you're out of adventures.`, "red");
        return;
      }

      if (this.reachedTurnLimit()) {
        print(`Reached turn limit of ${args.turns}`, "blue");
        return;
      }

      if (lastBurnCheck !== myTurncount()) {
        lastBurnCheck = myTurncount();
        burnExcessMp(false);
      }
      if (args.list) printStop(this, room, cache, "Visiting");
      this.visitPoi(room);
    }
  }

  diamondVeins(includeDemons = true) {
    if (args.turns !== undefined && !Number.isSafeInteger(args.turns)) throw new Error("Use whole-number turns.");
    const neutral = this.getRooms().filter((room) =>
      ELEMENTS[room[1] & 7] === "physical" && !this.isLocked(room) && !this.isUsed(room)
    );
    // Prototype 3 is an ordinary vein. Giant veins (13) have a separate daily limit.
    const veins = neutral.filter((room) => this.isDiamondVein(room));
    const log = readVeins();
    const plan = chooseGear(!!args.stack, log);
    const rate = plan ? estimate(log, plan) : 4.5;
    let cap = includeDemons ? args.demonprice : 0;
    if (plan && veins.length) {
      if (rate >= 5) cap = 0;
      else if (args.diamondvalue !== undefined) {
        cap = Math.min(cap, Math.ceil((5 - rate) * args.diamondvalue) - 1);
      }
    }
    const demons = cap > 0 ? neutral.filter((room) => Number(room[3]) === 5) : [];
    const budget = Math.max(0, Math.min(myAdventures() - this.keepAdvs, this.stopAtTurn - myTurncount()));
    const trades = Math.min(demons.length, budget);
    const fallback = Math.min(veins.length, budget);
    const best = trades * 5 + Math.min(veins.length, budget - trades) * rate;
    print(veins.length + " available neutral Gem Veins. Shared neutral Sober Demon candidates: " +
      demons.length + ". Giant veins excluded.", "blue");
    print(plan ? "Vein gear: " + describe(plan) + " (~" + rate.toFixed(2) + " diamonds/turn)" :
      "No eligible mining gear. Vein estimates assume a mattock.");
    if (includeDemons && cap === 0) print("Skipping Sober Demons for this route.");
    if (demons.length) {
      print("First try drinks up to " + cap + " Meat (" +
        (args.demonbuy ? "purchases enabled" : "inventory only") + "). Shared trades may disappear.");
    }
    if (!args.visit) {
      print("Veins alone: ~" + fallback * rate + " diamonds in " + fallback + " turns.");
      if (trades) print("With " + trades + " successful trades: ~" + best + " diamonds in " +
        Math.min(budget, veins.length + trades) + " turns.");
      if (args.list) {
        demons.slice(0, trades).forEach((room, i) => printStop(this, room, {}, "Candidate #" + (i + 1)));
        veins.slice(0, fallback).forEach((room, i) => printStop(this, room, {}, "Fallback #" + (i + 1)));
      }
      print("Preview only. Add visit to check requests and collect.");
      return;
    }
    if (!trades && !fallback) return;
    if (handlingChoice() || currentRound() > 0) throw new Error("Finish your current encounter first.");

    const diamond = Item.get("Hell diamond");
    const start = myTurncount();
    const initial = itemAmount(diamond);
    let lastBurn = -1;
    let completed = 0;
    try {
      for (const room of demons) {
        if (this.reachedTurnLimit() || myAdventures() <= 0) break;
        const before = myTurncount();
        if (lastBurn !== before) {
          burnExcessMp(false);
          lastBurn = before;
        }
        if (args.list) printStop(this, room, {}, "Checking");
        const pos = this.getPos(room);
        const url = "crimbo26.php?action=poi&pos=" + pos;
        try {
          const page = visitUrl(url, false);
          const offer = handlingChoice() ? availableChoiceOptions()[1] : "";
          if (offer && !/leave|walk away/i.test(offer) && this.shouldFeedDemon(page, room, cap)) {
            // A mall request may have left the shared encounter. Recheck the request.
            const current = handlingChoice() ? page : visitUrl(url, false);
            const option = handlingChoice() ? availableChoiceOptions()[1] : "";
            if (option && !/leave|walk away/i.test(option) &&
                current.match(/descitem\((\d+)\)/)?.[1] === page.match(/descitem\((\d+)\)/)?.[1]) {
              if (args.list) printStop(this, room, {}, "Trading");
              runChoice(1);
            }
          }
        } finally {
          visitUrl("crimbo26.php?action=leave", false);
        }
        const spent = myTurncount() - before;
        if (handlingChoice() || currentRound() > 0 || spent < 0 || spent > 1) {
          throw new Error("Unexpected Sober Demon result at " + pos + ". Stopping.");
        }
        if (spent === 1) completed++;
      }
      if (!veins.length || this.reachedTurnLimit() || myAdventures() <= 0) return;
      if (!plan) throw new Error("No eligible tool in inventory. Equip a 7-Foot Dwarven mattock or try stack.");
      withGear(plan, () => {
        let consecutiveEmpty = 0;
        for (const room of veins) {
          if (this.reachedTurnLimit() || myAdventures() <= 0) break;
          if (lastBurn !== myTurncount()) {
            lastBurn = myTurncount();
            burnExcessMp(false);
          }
          const pos = this.getPos(room);
          const validate = () => {
            const current = this.rooms.get(room[0]);
            if (!current || !this.isDiamondVein(current) || this.getPoiName(current) !== this.getPoiName(room)) {
              throw new Error("Ineligible diamond vein at " + pos);
            }
            verifyGear(plan);
          };
          const turn = myTurncount();
          const adventures = myAdventures();
          // A missing choice may be temporary. Never retry a submitted choice.
          let submitted = false;
          for (let attempt = 0; attempt < 2; attempt++) {
            validate();
            if (args.list) printStop(this, room, {}, attempt ? "Retrying" : "Visiting");
            try {
              const page = visitUrl("crimbo26.php?action=poi&pos=" + pos, false);
              const options = handlingChoice() ? availableChoiceOptions() : {};
              if (myTurncount() !== turn || myAdventures() !== adventures) {
                throw new Error("Unexpected vein opening cost at " + pos);
              }
              const choices = Object.entries(options).filter(([, label]) =>
                /\b(mine|dig|gather|collect|pick up)\b/i.test(String(label)) &&
                !/pick[ -]?axe|crimbonium|leave|walk away|giant|\((?!1(?: adventure)?\))\d/i.test(String(label))
              );
              if ((Object.keys(options).length > 0 && choices.length !== 1) || /hell (ruby|rubies|sapphire|hematite|amethyst|emerald)|giant vein/i.test(page)) {
                print("No clear ordinary collection option at " + pos + ". Stopping. Options: " +
                  JSON.stringify(options), "red");
                return;
              }
              if (!choices.length) continue;
              validate();
              recordVein(log, this.getX(room), this.getY(room), () => {
                submitted = true;
                return runChoice(Number(choices[0][0]));
              });
              break;
            } finally {
              visitUrl("crimbo26.php?action=leave", false);
              if (!submitted && (myTurncount() !== turn || myAdventures() !== adventures)) {
                throw new Error("Unexpected vein opening or exit cost at " + pos);
              }
              if (handlingChoice() || currentRound() > 0) throw new Error("Unexpected encounter at " + pos);
            }
          }
          if (submitted) {
            consecutiveEmpty = 0;
          } else {
            print("Skipping " + pos + " after two empty choice lists.", "gray");
            if (++consecutiveEmpty >= 10) {
              print("10 consecutive unavailable veins. Stopping to avoid repeated requests.", "red");
              break;
            }
          }
        }
      });
    } finally {
      reportVeins(log);
      if (demons.length) print("Neutral Sober Demon turns: " + completed);
      print("Hell diamonds gained: " + (itemAmount(diamond) - initial) +
        ". Turns spent: " + (myTurncount() - start) + ".", "blue");
    }
  }

  dumpRooms() {
    const lines = [
      "# gateTower: id of the guard tower blocking this room",
      "# locked: a guard tower is still blocking it",
      "# used: you already did this POI",
      "id\tx\ty\telement\texits\tzone\tpoiType\tpoiName\tgateTower\tlocked\tused\timage",
    ];

    for (const room of this.getRooms()) {
      const fields = [
        room[0],
        this.getX(room),
        this.getY(room),
        ELEMENTS[room[1] & 7],
        this.getExits(room),
        this.getZoneName(room).replace(/^The /, ""),
        room[3] === 0 ? "" : POI_TYPES[room[3]] || room[3],
        this.getPoiName(room),
        room[5],
        this.isLocked(room),
        this.isUsed(room),
        room[6],
      ];

      lines.push(fields.join("\t"));
    }

    bufferToFile(`${lines.join("\n")}\n`, "crimbo26_poi_dump.tsv");
    print(`Dumped ${this.rooms.size} rooms to crimbo26_poi_dump.tsv`, "blue");
  }
}

export function main(argString: string = "") {
  Args.fill(args, argString);

  if (args.help) {
    Args.showHelp(args);

    return;
  }

  if (args.stats) {
    if (!args.diamonds || args.visit) throw new Error("Use crimbohell diamonds stats without visit.");
    readVeins(true);
    return;
  }
  if (!args.diamonds && (args.stack || args.diamondvalue !== undefined)) {
    throw new Error("stack and diamondvalue require diamonds.");
  }
  if (args.diamondvalue !== undefined && !(Number.isFinite(args.diamondvalue) && args.diamondvalue > 0)) {
    throw new Error("diamondvalue must be positive.");
  }
  const labyrinth = new HellLabyrinth();

  labyrinth.loadRooms();
  labyrinth.updateRooms();

  if (args.turns !== undefined && args.turns < 0) {
    labyrinth.keepAdvs = -args.turns;
  } else if (args.turns !== undefined) {
    labyrinth.stopAtTurn = myTurncount() + args.turns;
  }

  if (args.maxres && args.visit) {
    throw new Error("maxres is preview-only. Remove visit to plan or remove maxres to collect.");
  }
  if (args.diamonds) {
    if (args.farm || args.scan || args.zone || args.dump || args.minres !== undefined || args.maxres ||
        (args.turns !== undefined && !Number.isInteger(args.turns))) {
      throw new Error("Use diamonds with list, visit, noburn, stack, demonprice, demonbuy, diamondvalue or whole-number turns.");
    }
    if (!Number.isSafeInteger(args.demonprice) || args.demonprice < 0) {
      throw new Error("Use a nonnegative whole Meat value for demonprice.");
    }
    labyrinth.diamondVeins();
  } else if (args.scan) {
    scanPiles(labyrinth);
  } else if (args.minres !== undefined && (!Number.isInteger(args.minres) || args.minres < 0 || args.farm)) {
    throw new Error("Use minres with a nonnegative integer for gem collection only.");
  } else if (args.dump) {
    labyrinth.dumpRooms();
  } else if (args.zone) {
    labyrinth.printZones(args.zone);
  } else if (args.farm) {
    if (args.visit) labyrinth.farmZone(args.farm);
    else print("Add visit to spend turns farming.", "red");
  } else {
    labyrinth.visitPois(args.targetpoi);
  }
}
