import { buy, descToItem, itemAmount, mallPrice, print } from "kolmafia";
import { args } from "../args";
import { Room } from "../gamedata/room";

export function shouldFeedDemon(page: string, room: Room, cap = args.demonprice): boolean {
  if (cap <= 0) return false;
  const match = page.match(/descitem\((\d+)\)/);

  if (!match) {
    print(
      `Couldn't figure out what the demon at ${room.pos} wants`,
      "red",
    );

    return false;
  }

  const item = descToItem(match[1]);

  if (!(item.inebriety > 0)) {
    print("Unrecognized booze request at " + room.pos + ". Skipping.", "gray");
    return false;
  }
  const price = mallPrice(item);
  if (!(price > 0 && price <= cap)) {
    if (args.list) print(
      `Demon wants ${item} (price ${price}, cap ${cap}). Skipping`,
      "gray",
    );

    return false;
  }

  if (itemAmount(item) === 0) {
    if (args.demonbuy) {
      const result = buy(item, 1, cap);

      if (result && itemAmount(item) > 0) {
        print(`Demon wanted ${item} which you now have...`, "gray");
        return true;
      }
    }

    if (args.list) print(`Demon wants ${item} but you don't have any, skipping`, "gray");

    return false;
  }

  return true;
}

