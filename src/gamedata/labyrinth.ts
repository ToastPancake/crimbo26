import {
  appendBufferToFile,
  bufferToFile,
  fileToBuffer,
  getProperty,
  setProperty,
  visitUrl,
} from "kolmafia";

import { args } from "../args";
import { NO_POI, PILE_OF_GEMS, RawRoom, Room } from "./room";

const ROOMS_FILE = "crimbo26_rooms.txt";
const STATE_FILE = "crimbo26_state.json";
const PILE_RESIST_PREF = "crimbo26PileResist";
const DEMON_DRINKS_PREF = "crimbo26DemonDrinks";
const PILE_RESIST_URL = "https://crimbo26.lib.co.nz/piles.json";
const DEMON_DRINKS_URL = "https://crimbo26.lib.co.nz/sober.json";

export class Labyrinth {
  readonly rooms: Map<number, Room> = new Map();
  // Keyed by "x,y"
  readonly pileResist: Map<string, number> = new Map();
  // Drink descid, keyed by "x,y"
  readonly demonDrinks: Map<string, string> = new Map();
  private protos: { [id: string]: { n: string } } = {};
  private towers: { [id: string]: [number, number] } = {};
  private used: number[] = [];
  private seq = 0;

  load() {
    this.loadFiles();
    this.fetchUpdates();
  }

  private loadFiles() {
    for (const line of fileToBuffer(ROOMS_FILE).split("\n")) {
      if (line === "") {
        continue;
      }

      const raw: RawRoom = JSON.parse(line);

      this.rooms.set(raw[0], new Room(raw));
    }

    const state = fileToBuffer(STATE_FILE);

    if (state !== "") {
      const json = JSON.parse(state);

      this.seq = json.seq;
      this.protos = json.protos;
    }
  }

  private fetchUpdates() {
    let more = true;

    while (more) {
      const json = JSON.parse(
        visitUrl(`crimbo26.php?action=updates&since=${this.seq}`, false),
      );
      let newLines = "";

      for (const raw of json.rooms as RawRoom[]) {
        this.rooms.set(raw[0], new Room(raw));
        newLines += `${JSON.stringify(raw)}\n`;
      }

      appendBufferToFile(newLines, ROOMS_FILE);

      Object.assign(this.protos, json.protos);

      this.seq = json.seq;
      this.towers = json.towers ?? this.towers;
      if (json.spent || json.towersused) {
        this.used = [...(json.spent ?? []), ...(json.towersused ?? [])];
      }
      more = json.more;

      bufferToFile(
        JSON.stringify({ seq: this.seq, protos: this.protos }),
        STATE_FILE,
      );
    }
  }

  loadPileResist() {
    for (const entry of getProperty(PILE_RESIST_PREF).split(",")) {
      const [x, y, resist] = entry.split(":");
      const room = this.rooms.get(Room.idAt(parseInt(x), parseInt(y)));

      if (room && !this.isUsed(room)) {
        this.pileResist.set(room.pos, parseInt(resist));
      }
    }

    const unknownPiles = [...this.rooms.values()].filter(
      (room) =>
        this.isUnknownPile(room) && !this.isUsed(room) && !this.isLocked(room),
    );

    // Why make a request if there's <=2 piles unknown!
    if (!args.nofetch && unknownPiles.length > 2) {
      this.loadSharedPileResist();
    }
  }

  private loadSharedPileResist() {
    let piles: { x: number; y: number; resist: number }[];

    try {
      piles = JSON.parse(visitUrl(PILE_RESIST_URL, false)).piles;
    } catch {
      return;
    }

    for (const pile of piles) {
      const room = this.rooms.get(Room.idAt(pile.x, pile.y));

      if (room && !this.isUsed(room)) {
        this.pileResist.set(room.pos, pile.resist);
      }
    }
  }

  loadDemonDrinks() {
    for (const entry of getProperty(DEMON_DRINKS_PREF).split(",")) {
      const [x, y, descid] = entry.split(":");
      const room = this.rooms.get(Room.idAt(parseInt(x), parseInt(y)));

      if (room && !this.isUsed(room)) {
        this.demonDrinks.set(room.pos, descid);
      }
    }

    if (args.nofetch) {
      return;
    }

    let demons: { x: number; y: number; descid: string }[];

    try {
      demons = JSON.parse(visitUrl(DEMON_DRINKS_URL, false)).demons;
    } catch {
      return;
    }

    for (const demon of demons) {
      const room = this.rooms.get(Room.idAt(demon.x, demon.y));

      if (room && !this.isUsed(room)) {
        this.demonDrinks.set(room.pos, demon.descid);
      }
    }
  }

  saveDemonDrinks() {
    setProperty(
      DEMON_DRINKS_PREF,
      [...this.demonDrinks]
        .map(([pos, descid]) => `${pos.replace(",", ":")}:${descid}`)
        .join(","),
    );
  }

  savePileResist() {
    setProperty(
      PILE_RESIST_PREF,
      [...this.pileResist]
        .map(([pos, resist]) => `${pos.replace(",", ":")}:${resist}`)
        .join(","),
    );
  }

  // Furthest out first, for the highest rewards
  sortedRooms(): Room[] {
    return [...this.rooms.values()].sort(
      (a, b) =>
        // Unknown piles are prioritized as they're probably "larger"
        Number(this.isUnknownPile(b)) - Number(this.isUnknownPile(a)) ||
        this.minResist(b) - this.minResist(a) ||
        // Groups elements together
        a.element.localeCompare(b.element),
    );
  }

  private isUnknownPile(room: Room): boolean {
    return room.poiType === PILE_OF_GEMS && !this.pileResist.has(room.pos);
  }

  minResist(room: Room): number {
    const known = this.pileResist.get(room.pos);

    if (known !== undefined) {
      return known;
    }

    // Gem pile needs 1 resist per ~45 tiles
    return Math.round((Math.abs(room.x) + Math.abs(room.y)) / 45);
  }

  poiName(room: Room): string {
    if (room.poiType === NO_POI) {
      return "";
    }

    return room.customPoiName || this.protos[room.poiType]?.n || "";
  }

  isLocked(room: Room): boolean {
    let tower = room.gateTower;

    while (tower && this.towers[tower]) {
      if (!this.towers[tower][1]) {
        return true;
      }

      tower = this.towers[tower][0];
    }

    return false;
  }

  isUsed(room: Room): boolean {
    return this.used.includes(room.id);
  }

  findZones(search: string): Room[] {
    search = search.toLowerCase();

    const rooms = this.sortedRooms();
    const posSearch = rooms.filter((room) => room.pos === search);

    if (posSearch.length) {
      return posSearch;
    }

    // Longer than initials
    if (search.length > 3) {
      return rooms.filter((room) =>
        room.zoneName.toLowerCase().includes(search),
      );
    }

    return rooms.filter((room) => {
      const letters = room.code.split("");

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
}
