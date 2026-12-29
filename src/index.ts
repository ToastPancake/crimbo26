import { Args } from "./GrimArgs";
import { args, selectedElements } from "./args";
import { Labyrinth } from "./gamedata/labyrinth";
import { setTurnLimit } from "./turns";
import { readVeins } from "./veins";
import { visitPiles } from "./actions/poi";
import { scanPiles } from "./actions/piles";
import { diamondVeins } from "./actions/diamonds";
import { dumpRooms } from "./actions/zones";

export function main(argString: string = "") {
  Args.fill(args, argString);

  if (args.help) {
    Args.showHelp(args);

    return;
  }

  const elements = selectedElements();
  if (args.diamonds && args.element !== undefined) throw new Error("Diamonds only use neutral rooms. Remove element.");
  if (args.currentres && (!args.list || args.maxres || args.visit || args.diamonds || args.scan || args.dump)) {
    throw new Error("Use currentres with a pile list preview only, without maxres.");
  }
  if (args.stats) {
    if (!args.diamonds || args.visit) throw new Error("Use crimbohell diamonds stats without visit.");
    readVeins(true);
    return;
  }
  if (!args.diamonds && args.stack) throw new Error("stack requires diamonds.");
  if (args.autores && (!args.visit || args.diamonds || args.scan || args.dump)) {
    throw new Error("Use autores only with visit for gem piles.");
  }
  const labyrinth = new Labyrinth();
  labyrinth.load();
  setTurnLimit(args.turns);

  if (args.maxres && args.visit) {
    throw new Error("maxres is preview-only. Remove visit to plan or remove maxres to collect.");
  }
  if (args.diamonds) {
    if (args.scan || args.dump || args.minres !== undefined || args.maxres ||
        (args.turns !== undefined && !Number.isInteger(args.turns))) {
      throw new Error("Use diamonds with list, visit, noburn, stack or whole-number turns.");
    }
    diamondVeins(labyrinth);
  } else if (args.scan) {
    scanPiles(labyrinth, elements);
  } else if (args.minres !== undefined && (!Number.isInteger(args.minres) || args.minres < 0)) {
    throw new Error("Use minres with a nonnegative integer for gem collection only.");
  } else if (args.dump) {
    dumpRooms(labyrinth);
  } else {
    visitPiles(labyrinth, elements);
  }
}
