import { buy, cliExecute, descToItem, historicalPrice, itemAmount, mallPrice, print, sessionStorage } from "kolmafia";
import { args } from "../args";
import { Room } from "../gamedata/room";

export function shouldFeedDemon(page: string, room: Room, cap = args.demonprice): boolean {
  if (cap <= 0) return false;
  const match = page.match(/descitem\((\d+)\)/);

  if (!args.diamonds && sessionStorage.getItem("checkedMall") !== "true") {
    sessionStorage.setItem("checkedMall", "true");
    cliExecute("mallcheck");
  }

  if (!match) {
    print(
      `Couldn't figure out what the demon at ${room.pos} wants`,
      "red",
    );

    return false;
  }

  const item = descToItem(match[1]);

  if (args.diamonds && !(item.inebriety > 0)) {
    print("Unrecognized booze request at " + room.pos + ". Skipping.", "gray");
    return false;
  }
  const price = args.diamonds ? mallPrice(item) : historicalPrice(item);
  if (!(price > 0 && price <= cap)) {
    if (!args.diamonds || args.list) print(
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

    if (!args.diamonds || args.list) print(`Demon wants ${item} but you don't have any, skipping`, "gray");

    return false;
  }

  return true;
}

