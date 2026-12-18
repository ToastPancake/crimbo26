import { bufferToFile, print, printHtml } from "kolmafia";

import { Labyrinth } from "../gamedata/labyrinth";
import { NO_POI, POI_TYPES } from "../gamedata/room";

const DUMP_FILE = "crimbo26_poi_dump.tsv";

export function printZones(labyrinth: Labyrinth, search: string) {
  const rooms = labyrinth.findZones(search);

  if (rooms.length === 0) {
    printHtml(`<font color="red">Couldn't find any zones for ${search}</font>`);

    return;
  }

  for (const room of rooms) {
    let line = `<font color="blue">${room.zoneName}</font> at <font color="green">${room.pos}</font>`;

    if (labyrinth.isLocked(room)) {
      line += ` <font color="red">(locked)</font>`;
    }

    printHtml(line);
  }
}

export function dumpRooms(labyrinth: Labyrinth) {
  const lines = [
    "# gateTower: id of the guard tower blocking this room",
    "# locked: a guard tower is still blocking it",
    "# used: you already did this POI",
    "id\tx\ty\telement\texits\tzone\tpoiType\tpoiName\tgateTower\tlocked\tused\timage",
  ];

  for (const room of labyrinth.sortedRooms()) {
    const fields = [
      room.id,
      room.x,
      room.y,
      room.element,
      room.exits,
      room.zoneName.replace(/^The /, ""),
      room.poiType === NO_POI ? "" : POI_TYPES[room.poiType] || room.poiType,
      labyrinth.poiName(room),
      room.gateTower,
      labyrinth.isLocked(room),
      labyrinth.isUsed(room),
      room.image,
    ];

    lines.push(fields.join("\t"));
  }

  bufferToFile(`${lines.join("\n")}\n`, DUMP_FILE);
  print(`Dumped ${labyrinth.rooms.size} rooms to ${DUMP_FILE}`, "blue");
}
