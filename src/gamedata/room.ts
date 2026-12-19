import { ELEMENTS, WORDS } from "./data";

// id, element + exits, code, proto id, name, gate tower, image
export type RawRoom = [number, number, number, number, string, number, string];

export const POI_TYPES = [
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
  "Dig Reward", // Not seen yet
  "Giant Vein of Gems",
  "Accursed Oven",
  "Tub",
  "Helletype Terminal",
];

export const NO_POI = 0;
export const GEM_VEIN = 3;
export const SOBER_DEMON = 5;
export const PILE_OF_GEMS = 7;
export const GUARD_TOWER = 10;

export class Room {
  constructor(readonly raw: RawRoom) {}

  static idAt(x: number, y: number): number {
    return (y + 666) * 1333 + x + 666;
  }

  get id(): number {
    return this.raw[0];
  }

  get x(): number {
    return (this.id % 1333) - 666;
  }

  get y(): number {
    return Math.floor(this.id / 1333) - 666;
  }

  get pos(): string {
    return `${this.x},${this.y}`;
  }

  get element(): string {
    return ELEMENTS[this.raw[1] & 7];
  }

  get exits(): string {
    const exits = this.raw[1] >> 3;

    return ["n", "e", "s", "w"].filter((_, i) => exits & (1 << i)).join(",");
  }

  // Same as c26code() on the map
  get code(): string {
    const n = this.raw[2];

    return String.fromCharCode(
      97 + Math.floor(n / 676),
      97 + (Math.floor(n / 26) % 26),
      97 + (n % 26),
    );
  }

  get zoneName(): string {
    const n = this.raw[2];
    const words = [
      WORDS[`${this.element}_1`][Math.floor(n / 676)],
      WORDS[`${this.element}_2`][Math.floor(n / 26) % 26],
      WORDS["all_3"][n % 26],
    ];

    return `The ${words.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`).join(" ")}`;
  }

  get poiType(): number {
    return this.raw[3];
  }

  get customPoiName(): string {
    return this.raw[4];
  }

  get gateTower(): number {
    return this.raw[5];
  }

  get image(): string {
    return this.raw[6];
  }
}
