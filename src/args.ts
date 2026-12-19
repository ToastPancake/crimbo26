import { Args } from "./GrimArgs";

export const args = Args.create(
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
    buy: Args.flag({
      help: "Buy drinks for 'Sober Demon'. Prioritizes demons you already have a drink for, will batch buy the remaining drinks as needed for the turns left. Will prioritize drinks on hand in buy limit.",
    }),
    turns: Args.number({
      help: "Turns to spend, eg 'turns=100'. Use a negative number to stop at that many adventures left instead, eg 'turns=-100'. Unlimited if not set",
    }),
    nofetch: Args.flag({
      help: "If using this flag, doesn't fetch cached pile resists from https://crimbo26.lib.co.nz/piles.json or demon drinks from https://crimbo26.lib.co.nz/sober.json",
    }),
    nopick: Args.flag({
      help: "Don't require a Dwarvern mattock, Merkin digpick or Dwarvish War Mattock in the weapon slot when visiting a Gem Vein",
    }),
    dump: Args.flag({
      help: "Dumps all known POI into crimbo26_poi_dump.tsv",
    }),
    farm: Args.string({
      help: "NOT RECOMMENDED: Basic farming of a zone (provide zone initials or name) or guard tower (full name) by spamming saucegeyser, restoring hp, and going into the same zone over and over until one of [defeat, less than 100 mp, no adventures]",
    }),
  },
);
