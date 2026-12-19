import { Args } from "./GrimArgs";

export const args = Args.create(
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
      help: "Try affordable neutral Sober Demons first, then ordinary neutral Gem Veins with a mining tool.",
      setting: "",
    }),
    element: Args.string({
      help: "Filter POI visits and scans by room element.",
      options: [["hot"], ["cold"], ["stench"], ["spooky"], ["sleaze"], ["physical"], ["none"]],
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


export function matchesElement(element: string) {
  return args.element === undefined || element === (args.element === "none" ? "" : args.element);
}
