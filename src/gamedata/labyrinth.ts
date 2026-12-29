import {
  appendBufferToFile,
  bufferToFile,
  fileToBuffer,
  visitUrl,
} from "kolmafia";

import { RawRoom, Room } from "./room";

const ROOMS_FILE = "crimbo26_rooms.txt";
const STATE_FILE = "crimbo26_state.json";
export class Labyrinth {
  readonly rooms: Map<number, Room> = new Map();
  private protos: { [id: string]: { n: string } } = {};
  private towers: { [id: string]: [number, number] } = {};
  private used = new Set<number>();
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

    if (state !== "" && this.rooms.size > 0) {
      const json = JSON.parse(state);

      this.seq = json.seq;
      this.protos = json.protos;
    }
  }

  private fetchUpdates() {
    let more = true;

    while (more) {
      const json = JSON.parse(
        visitUrl(`crimbo26.php?action=updates&since=${this.seq}&mine=1`, false),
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
      if (json.spent) this.used = new Set<number>(json.spent);
      more = json.more;

      bufferToFile(
        JSON.stringify({ seq: this.seq, protos: this.protos }),
        STATE_FILE,
      );
    }
  }

  matchingRooms(matches: (room: Room) => boolean): Room[] {
    const rooms: Room[] = [];
    this.rooms.forEach(room => {
      if (matches(room)) rooms.push(room);
    });
    return rooms;
  }

  sortedRooms(rooms: Room[] = [...this.rooms.values()]): Room[] {
    const distance = (r: Room) => r.x * r.x + r.y * r.y;
    return rooms.sort((a, b) => distance(b) - distance(a));
  }

  isDiamondVein(room: Room) {
    return room.poiType === 3 && Number.isInteger(room.raw[1]) && room.element === "physical" &&
      !this.isLocked(room) && !this.isUsed(room);
  }

  poiName(room: Room): string {
    if (room.poiType === 0) {
      return "";
    }

    const name = room.customPoiName || this.protos[room.poiType]?.n || "";
    if (Number(room.poiType) !== 7 && !/pile/i.test(name)) return name;
    const plain = name.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
    if (Number(room.poiType) === 7 && (!plain || /^(?:a |the )?pile of gems$/i.test(plain))) {
      const element = room.element;
      if (element && element !== "physical") {
        return "Pile of " + element.charAt(0).toUpperCase() + element.slice(1) + " Gems";
      }
    }
    return plain;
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
    return this.used.has(room.id);
  }

}
