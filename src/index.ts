import { farmZone } from "./actions/farm";
import { visitPois } from "./actions/poi";
import { dumpRooms, printZones } from "./actions/zones";
import { args } from "./args";
import { Labyrinth } from "./gamedata/labyrinth";
import { Args } from "./GrimArgs";
import { setTurnLimit } from "./turns";

export function main(argString: string = "") {
  Args.fill(args, argString);

  if (args.help) {
    Args.showHelp(args);

    return;
  }

  const labyrinth = new Labyrinth();

  labyrinth.load();
  setTurnLimit(args.turns);

  if (args.dump) {
    dumpRooms(labyrinth);
  } else if (args.zone) {
    printZones(labyrinth, args.zone);
  } else if (args.farm) {
    farmZone(labyrinth, args.farm);
  } else {
    visitPois(labyrinth, args.targetpoi);
  }
}
