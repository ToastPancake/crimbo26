import { print } from "kolmafia";
import { Args } from "./GrimArgs";
import { args } from "./args";
import { Labyrinth } from "./gamedata/labyrinth";
import { setTurnLimit } from "./turns";
import { readVeins } from "./veins";
import { farmZone } from "./actions/farm";
import { visitPois } from "./actions/poi";
import { scanPiles } from "./actions/piles";
import { diamondVeins } from "./actions/diamonds";
import { dumpRooms, printZones } from "./actions/zones";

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
  if (args.autores && (!args.visit || args.diamonds || args.farm || args.scan || args.dump || args.zone)) {
    throw new Error("Use autores only with visit for gem piles.");
  }
  const labyrinth = new Labyrinth();
  labyrinth.load();
  setTurnLimit(args.turns);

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
    diamondVeins(labyrinth);
  } else if (args.scan) {
    scanPiles(labyrinth);
  } else if (args.minres !== undefined && (!Number.isInteger(args.minres) || args.minres < 0 || args.farm)) {
    throw new Error("Use minres with a nonnegative integer for gem collection only.");
  } else if (args.dump) {
    dumpRooms(labyrinth);
  } else if (args.zone) {
    printZones(labyrinth, args.zone);
  } else if (args.farm) {
    if (args.visit) farmZone(labyrinth, args.farm);
    else print("Add visit to spend turns farming.", "red");
  } else {
    visitPois(labyrinth, args.targetpoi);
  }
}
