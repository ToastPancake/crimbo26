import { Args } from "./GrimArgs";

export const args = Args.create(
  "crimbo_26",
  "Preview or collect elemental gem piles and Hell diamonds. Add visit to spend turns.",
  {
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
      help: "Try affordable neutral Sober Demons first, then ordinary neutral Gem Veins with a mining tool.",
      setting: "",
    }),
    element: Args.string({
      help: "Comma-separated pile elements, e.g. element=cold,sleaze. Defaults to all five.",
      setting: "",
    }),
    autores: Args.flag({
      help: "Allow outfit and familiar changes and resistance skill casts during pile visits.",
      setting: "",
    }),
    fetch: Args.flag({
      help: "Fill missing pile requirements or neutral demon drink requests from crimbo26.lib.co.nz for this run only.",
      setting: "",
    }),
    nofetch: Args.flag({
      help: "Stay local even if fetch is also supplied.",
      setting: "",
    }),
    scan: Args.flag({
      help: "Inspect unlocked, unused gem piles without collecting. Lower resistance manually first.",
      setting: "",
    }),
    list: Args.flag({
      help: "List all matching piles ignoring resistance, or show individual skips during pile visits.",
      setting: "",
    }),
    currentres: Args.flag({
      help: "Limit the pile list to known requirements your current resistances satisfy.",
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
      help: "Spend turns collecting piles or diamonds. Without visit, gem collection only prints an estimate.",
      setting: "",
    }),
    minres: Args.number({
      help: "Collect only gem piles with a known requirement at or above this level.",
      setting: "",
    }),
    dump: Args.flag({
      help: "Dumps all known POI into crimbo26_poi_dump.tsv",
    }),
  },
);

const elements = ["hot", "cold", "spooky", "stench", "sleaze"];

export function selectedElements(): Set<string> {
  if (args.element === undefined) return new Set(elements);
  const names = args.element.split(",").map(name => name.trim().toLowerCase());
  if (names.some(name => !elements.includes(name))) {
    throw new Error("Choose one or more elements from " + elements.join(", ") + ".");
  }
  return new Set(names);
}
