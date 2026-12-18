import {
  abort,
  appendBufferToFile,
  bufferToFile,
  buy,
  cliExecute,
  currentRound,
  descToItem,
  equip,
  equippedAmount,
  equippedItem,
  fileToBuffer,
  getProperty,
  handlingChoice,
  historicalPrice,
  itemAmount,
  maximize,
  mpCost,
  myAdventures,
  myHp,
  myMaxhp,
  myMp,
  myTurncount,
  numericModifier,
  print,
  printHtml,
  runChoice,
  sessionStorage,
  setProperty,
  toSkill,
  useSkill,
  visitUrl,
} from "kolmafia";
import {
  $effect,
  $effects,
  $item,
  $skill,
  $slot,
  have,
  Macro,
  maximizeCached,
} from "libram";

import { ELEMENT_COLORS, ELEMENTS, WORDS } from "./data";
import { Args } from "./GrimArgs";

const args = Args.create(
  "crimbo_26",
  "A helper script for the ol' 26 Crimbo. To use these options, you'll want to either say their name eg 'crimbohell dump' or set them to an option such as 'crimbohell targetpoi=\"Sober Demon\"'. You can also set the preferences to set those options",
  {
    targetpoi: Args.strings({
      help: "Comma separated names of the POIs to visit, beware they all take adventures. Can use partial names, but only exact matches & whole words. Eg 'targetpoi=\"sober demon, meat mound\"', you can change this to a lot of POI names, do 'targetpoi=\"abc\"' if you want to see possibilities. You can do partials 'targetpoi=\"stench gems\"' instead of typing it all out.",
      default: [
        "Pile of Spooky Gems",
        "Pile of Sleaze Gems",
        "Pile of Cold Gems",
        "Pile of Hot Gems",
        "Pile of Stench Gems",
      ],
    }),
    zone: Args.string({
      help: "Initials of a room to find, eg 'pdl' for 'The Polar Dry-Ice Library'. Letters can be in any order, use * or leave one out for any letter. Or the full zone name",
    }),
    element: Args.string({
      help: "Only visit the POI in this element",
      options: [
        ["hot"],
        ["cold"],
        ["stench"],
        ["spooky"],
        ["sleaze"],
        ["none", "May not be relevant as an option"],
        ["physical"],
      ],
    }),
    demonprice: Args.number({
      help: "Max mall price of an item for 'A Sober Demon'",
      default: 100,
    }),
    demonbuy: Args.boolean({
      help: "Use this flag to tell the script to buy the needed item for the demon",
      default: false,
    }),
    turns: Args.number({
      help: "Turns to spend, eg 'turns=100'. Use a negative number to stop at that many adventures left instead, eg 'turns=-100'. Unlimited if not set",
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

const PILE_RESIST_PREF = "crimbo26PileResist";

class HellLabyrinth {
  roomsFile = "crimbo26_rooms.txt";
  stateFile = "crimbo26_state.json";
  rooms: Map<number, MapRoom> = new Map();
  // Basically meta about what rooms there are, we don't presume to know everything
  protos: { [id: string]: { n: string } } = {};
  towers: { [id: string]: [number, number] } = {};
  used: number[] = [];
  // What the resist of a pile was, "x,y" key
  pileResist: Map<string, number> = new Map();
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

      this.seq = json.seq;
      this.protos = json.protos;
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
    rooms.sort((a, b) => this.getMinResist(b) - this.getMinResist(a));

    return rooms;
  }

  getMinResist(room: MapRoom): number {
    const known = this.pileResist.get(this.getPos(room));

    if (known !== undefined) {
      return known;
    }

    // Gem pile needs 1 resist per ~45 tiles
    return Math.round(
      (Math.abs(this.getX(room)) + Math.abs(this.getY(room))) / 45,
    );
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

    return room[4] || this.protos[room[3]]?.n || "";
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

  shouldFeedDemon(page: string, room: MapRoom): boolean {
    // TODO Maybe cache the item
    const match = page.match(/descitem\((\d+)\)/);

    if (sessionStorage.getItem("checkedMall") !== "true") {
      sessionStorage.setItem("checkedmall", "true");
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

    if (historicalPrice(item) > args.demonprice) {
      print(
        `Demon wants ${item} but that's ${historicalPrice(item)} meat, skipping`,
        "gray",
      );

      return false;
    }

    if (itemAmount(item) === 0) {
      if (args.demonbuy) {
        const result = buy(item, 1);

        if (result) {
          print(`Demon wanted ${item} which you now have...`, "gray");
          return true;
        }
      }

      print(`Demon wants ${item} but you don't have any, skipping`, "gray");

      return false;
    }

    return true;
  }

  visitPoi(room: MapRoom, attempt: number = 0): void {
    const page = visitUrl(
      `crimbo26.php?action=poi&pos=${this.getPos(room)}`,
      false,
    );

    if (!handlingChoice()) {
      // Try the page text if we can see something, otherwise let us guess
      const requires = page.match(/\((requires (\d+) [a-zA-Z ]+)\)/);
      const name = this.getPoiName(room).replace(/^(A|An|The) /, "");
      let reason = `No choice at ${this.getPos(room)}? You likely failed a ${ELEMENTS[room[1] & 7]} resistance test.`;

      if (requires) {
        this.pileResist.set(this.getPos(room), parseInt(requires[2]));
        reason = `The <font color="${ELEMENT_COLORS[ELEMENTS[room[1] & 7]]}">${name}</font> at ${this.getPos(room)} ${requires[1]}`;
      } else if (myAdventures() <= 0) {
        reason = `${name} has no choice at ${this.getPos(room)}, <font color="red">NOTE: You're out of adventures.</font>`;
      } else if (attempt === 0) {
        // No choice, visit it again, it was likely the player messing around
        // We only do this once
        return this.visitPoi(room, attempt + 1);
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

  /**
   * Attempts to conversvatively maximize and buff to cap the res test
   */
  prepareResistance(element: string, needed: number): number {
    const resist = () => numericModifier(`${element} Resistance`);

    if (resist() < needed) {
      // -tie to prevent it taking longer than it should
      const resistMaximize = `${element} Resistance, +switch left-hand man, +switch Exotic Parrot, +switch Cooler Yeti, +switch Mu, +switch Gross Prophet, -tie`;

      maximizeCached([resistMaximize]);

      if (resist() < needed) {
        // Cache isn't always correct
        maximize(resistMaximize, false);
      }
    }

    // We skip the fam weight buffs for now
    for (const effect of $effects`Elemental Saucesphere, Astral Shell, Scariersauce, Scarysauce`) {
      if (resist() >= needed) {
        break;
      }

      if (
        have(effect) ||
        !have(toSkill(effect)) ||
        numericModifier(effect, `${element} Resistance`) <= 0 ||
        mpCost(toSkill(effect)) >= myMp()
      ) {
        continue;
      }

      if (effect === $effect`Scariersauce`) {
        if (!have($item`velour viscometer`)) continue;

        if (equippedAmount($item`velour viscometer`) === 0) {
          const oldEquip = equippedItem($slot`acc1`);
          equip($slot`acc1`, $item`velour viscometer`);
          useSkill(toSkill(effect));
          equip($slot`acc1`, oldEquip);
          continue;
        }
      }

      useSkill(toSkill(effect));
    }

    return resist();
  }

  visitPois(targets: string[]) {
    // Load from pref
    for (const entry of getProperty(PILE_RESIST_PREF).split(",")) {
      const [x, y, resist] = entry.split(":");
      const room = this.rooms.get(
        (parseInt(y) + 666) * 1333 + parseInt(x) + 666,
      );

      // Don't load rooms we already used
      if (room && !this.isUsed(room)) {
        this.pileResist.set(`${x},${y}`, parseInt(resist));
      }
    }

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

    const rooms = this.getRooms().filter(
      (room) =>
        wanted.includes(this.getPoiName(room)) &&
        !this.isUsed(room) &&
        !this.isLocked(room) &&
        (args.element === undefined ||
          ELEMENTS[room[1] & 7] ===
            (args.element === "none" ? "" : args.element)),
    );
    const allResMaximize =
      "all res, +switch left-hand man, +switch Exotic Parrot, +switch Cooler Yeti, +switch Mu, +switch Gross Prophet, -tie";
    // Resist each element has in the all res outfit
    const allRes: Map<string, number> = new Map();
    // Only maximize if needed
    if (rooms.some((room) => room[3] === 7)) {
      maximizeCached([allResMaximize]);
    }
    // Populate the "all res" defaults
    ELEMENTS.filter((s) => s).forEach((s) =>
      allRes.set(s, numericModifier(`${s} Resistance`)),
    );
    // Resist each element reached with its own maximize
    const elementRes: Map<string, number> = new Map();

    try {
      for (const room of rooms) {
        if (myAdventures() <= 0) {
          print(`Not continuing, you're out of adventures.`, "red");
          return;
        }

        if (this.reachedTurnLimit()) {
          print(`Reached turn limit of ${args.turns}`, "blue");
          return;
        }

        const element = ELEMENTS[room[1] & 7];

        // We always fail the resist test in the current outfit
        if (room[3] !== 7 || !this.pileResist.has(this.getPos(room))) {
          this.visitPoi(room);

          // If it's not a res test, or we did not fail it
          if (room[3] !== 7 || !this.pileResist.has(this.getPos(room))) {
            continue;
          }
        }

        const needed = this.getMinResist(room);

        if (numericModifier(`${element} Resistance`) < needed) {
          if ((allRes.get(element) ?? 0) >= needed) {
            maximizeCached([allResMaximize]);

            if (
              numericModifier(`${element} Resistance`) <
              (allRes.get(element) ?? 0)
            ) {
              maximize(allResMaximize, false);
            }

            // Update the 'all res' maximize
            ELEMENTS.filter((s) => s).forEach((s) =>
              allRes.set(s, numericModifier(`${s} Resistance`)),
            );
          }

          // If we fail the test, but we can theoratically make it if we specialize
          if (
            numericModifier(`${element} Resistance`) < needed &&
            (elementRes.get(element) ?? Infinity) >= needed
          ) {
            const reached = this.prepareResistance(element, needed);

            // Include possible buffable buffs
            elementRes.set(
              element,
              $effects`Elemental Saucesphere, Astral Shell, Scariersauce, Scarysauce`
                .filter((effect) => !have(effect) && have(toSkill(effect)))
                .reduce(
                  (total, effect) =>
                    total +
                    Math.max(
                      0,
                      numericModifier(effect, `${element} Resistance`),
                    ),
                  reached,
                ),
            );
          }

          // If we still failing
          if (numericModifier(`${element} Resistance`) < needed) {
            printHtml(
              `<font color="gray">Skipping ${this.getPoiName(room)} at ${this.getPos(room)}, needs at least <font color="${ELEMENT_COLORS[element]}">${needed} ${element} resistance</font>, you have ${numericModifier(`${element} Resistance`)}</font>`,
            );

            continue;
          }
        }

        this.visitPoi(room);
      }
    } finally {
      setProperty(
        PILE_RESIST_PREF,
        [...this.pileResist]
          .map(([pos, resist]) => `${pos.replace(",", ":")}:${resist}`)
          .join(","),
      );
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

  const labyrinth = new HellLabyrinth();

  labyrinth.loadRooms();
  labyrinth.updateRooms();

  if (args.turns !== undefined && args.turns < 0) {
    labyrinth.keepAdvs = -args.turns;
  } else if (args.turns !== undefined) {
    labyrinth.stopAtTurn = myTurncount() + args.turns;
  }

  if (args.dump) {
    labyrinth.dumpRooms();
  } else if (args.zone) {
    labyrinth.printZones(args.zone);
  } else if (args.farm) {
    labyrinth.farmZone(args.farm);
  } else {
    labyrinth.visitPois(args.targetpoi);
  }
}
