import {
  bufferToFile, descToItem, fileToBuffer, Item, itemAmount, mallPrice, print, visitUrl,
} from "kolmafia";
import { args } from "../args";
import { Room } from "../gamedata/room";

const FILE = "crimbo26_demon_drinks.json";
const URL = "https://crimbo26.lib.co.nz/sober.json";
type Drinks = Record<string, string>;
type Offer = { room: Room; drink?: Item; price: number };

function readLocal(): Drinks {
  const raw = fileToBuffer(FILE);
  if (!raw) return {};
  const data = JSON.parse(raw);
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid " + FILE);
  return data;
}

function booze(id: string | undefined) {
  if (!id || !/^\d+$/.test(id)) return;
  const item = descToItem(String(id));
  return item && item.inebriety > 0 ? item : undefined;
}

// Downloaded hints are never written to the local observations file.
function shared(rooms: Room[], local: Drinks): Drinks {
  if (!args.fetch || args.nofetch || !rooms.some(room => !local[room.pos])) return {};
  const positions = new Set(rooms.map(room => room.pos));
  const hints: Drinks = {};
  try {
    const rows = JSON.parse(visitUrl(URL, false)).demons;
    if (!Array.isArray(rows)) throw new Error("Invalid demon list");
    for (const row of rows) {
      if (!row || !Number.isInteger(row.x) || !Number.isInteger(row.y)) continue;
      const pos = row.x + "," + row.y;
      if (positions.has(pos) && !local[pos] && /^\d+$/.test(String(row.descid))) {
        hints[pos] = String(row.descid);
      }
    }
  } catch {
    print("Shared demon data unavailable. Using local observations.", "gray");
  }
  return hints;
}

export function planDrinks(rooms: Room[], cap: number, budget: number) {
  const local = rooms.length ? readLocal() : {};
  const hints = shared(rooms, local);
  const prices = new Map<Item, number>();
  const offers: Offer[] = [];
  const unknown: Offer[] = [];
  const missing = new Map<Item, number>();
  let excluded = 0;
  for (const room of rooms) {
    const drink = booze(local[room.pos] ?? hints[room.pos]);
    if (!drink) {
      unknown.push({ room, price: 0 });
      continue;
    }
    if (!prices.has(drink)) prices.set(drink, mallPrice(drink));
    const price = prices.get(drink)!;
    if (!(price > 0 && price <= cap)) {
      excluded++;
      continue;
    }
    if (!args.demonbuy && !itemAmount(drink)) {
      missing.set(drink, (missing.get(drink) ?? 0) + 1);
      continue;
    }
    offers.push({ room, drink, price });
  }
  offers.sort((a, b) => a.price - b.price ||
    Number(itemAmount(b.drink!) > 0) - Number(itemAmount(a.drink!) > 0));

  // Reserve each inventory copy only once in previews. Keep spare locations
  // in the live route in case another player claimed an earlier demon.
  const reserved = new Map<Item, number>();
  const planned: Offer[] = [];
  let cost = 0;
  let value = 0;
  for (const offer of offers) {
    if (planned.length >= budget) break;
    const drink = offer.drink!;
    const used = reserved.get(drink) ?? 0;
    if (used >= itemAmount(drink)) {
      if (!args.demonbuy) continue;
      cost += offer.price;
    }
    reserved.set(drink, used + 1);
    value += offer.price;
    planned.push(offer);
  }
  if (rooms.length) {
    print("Known trades within budget: " + planned.length + " (~" + value +
      " Meat of booze, ~" + cost + " Meat to buy). Unknown requests: " + unknown.length +
      ". Over cap or unpriced: " + excluded + ".");
    if (missing.size) {
      print("Missing drinks (up to 10 cheapest within cap): " + [...missing]
        .sort(([a], [b]) => prices.get(a)! - prices.get(b)!).slice(0, 10)
        .map(([drink, n]) => n + "x " + drink + " (" + prices.get(drink) + " Meat)").join(", "));
    }
  }
  function observe(room: Room, page: string) {
    const id = page.match(/descitem\((\d+)\)/)?.[1];
    if (!id || local[room.pos] === id || !booze(id)) return;
    local[room.pos] = id;
    if (!bufferToFile(JSON.stringify(local), FILE)) throw new Error("Cannot save " + FILE);
  }
  return { route: offers.concat(unknown), planned, unknown, observe };
}
