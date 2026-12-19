import { burnExcessMp } from "./mana";
import {
  abort,
  currentRound,
  getProperty,
  handlingChoice,
  myAdventures,
  myHp,
  myMaxhp,
  myMp,
  print,
  printHtml,
  runChoice,
  setProperty,
  useSkill,
  visitUrl,
} from "kolmafia";
import { $skill, Macro } from "libram";

import { args } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { GUARD_TOWER } from "../gamedata/room";
import { reachedTurnLimit } from "../turns";
import { printZones } from "./zones";

export function farmZone(labyrinth: Labyrinth, search: string) {
  const tower = labyrinth
    .sortedRooms()
    .find(
      (room) =>
        room.poiType === GUARD_TOWER &&
        (room.pos === search ||
          labyrinth.poiName(room).toLowerCase().includes(search.toLowerCase())),
    );
  const rooms = tower
    ? [tower]
    : labyrinth.findZones(search).filter((room) => !labyrinth.isLocked(room));

  if (rooms.length !== 1) {
    printHtml(
      `<font color="red">Found ${rooms.length} unlocked zones for ${search}, need exactly one to farm</font>`,
    );
    printZones(labyrinth, search);

    return;
  }

  const room = rooms[0];

  printHtml(
    `Farming <font color="blue">${tower ? labyrinth.poiName(room) : room.zoneName}</font> at <font color="green">${room.pos}</font>`,
  );

  setProperty("_lastCombatLost", "false");

  while (true) {
    if (getProperty("_lastCombatLost") === "true") {
      print("Lost last combat", "red");
      return;
    } else if (myAdventures() === 0) {
      print("Out of advs", "red");
      return;
    } else if (reachedTurnLimit()) {
      print(`Reached turn limit of ${args.turns}`, "red");
      return;
    } else if (myMp() <= 100) {
      print("Out of MP", "red");
      return;
    }

    if (myHp() < myMaxhp()) {
      useSkill(
        $skill`Cannelloni Cocoon`,
        Math.ceil((myMaxhp() - myHp()) / 1000),
      );
    }

    burnExcessMp(true);
    if (tower) {
      visitUrl(`crimbo26.php?action=poi&pos=${room.pos}`, false);

      if (!handlingChoice()) {
        print(
          `The tower has stopped giving a choice, seems like you're done here.`,
          "red",
        );

        return;
      }

      runChoice(1);
      // Fight doesn't load from fight.php directly
      visitUrl("main.php");
    } else {
      visitUrl(`crimbo26.php?action=adventure&pos=${room.pos}`, false);
    }

    if (currentRound() === 0) {
      abort("Adventured but didn't get a fight!");
    }

    Macro.skill($skill`Saucegeyser`)
      .repeat()
      .submit();
  }
}
