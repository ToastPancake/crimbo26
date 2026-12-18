import { availableChoiceOptions, currentRound, handlingChoice, Item, itemAmount, myAdventures, myTurncount, print, runChoice, visitUrl } from "kolmafia";
import { args, matchesElement } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { reachedTurnLimit, turnBudget } from "../turns";
import { chooseGear, describe, estimate, readVeins, recordVein, reportVeins, verifyGear, withGear } from "../veins";
import { burnExcessMp } from "./mana";
import { shouldFeedDemon } from "./demons";
import { printStop } from "./preview";

export function diamondVeins(map: Labyrinth, includeDemons = true) {
  if (!matchesElement("physical")) throw new Error("Diamonds require element=physical.");
  if (args.turns !== undefined && !Number.isSafeInteger(args.turns)) throw new Error("Use whole-number turns.");
  const neutral = map.sortedRooms().filter((room) =>
    room.element === "physical" && !map.isLocked(room) && !map.isUsed(room)
  );
  // Prototype 3 is an ordinary vein. Giant veins (13) have a separate daily limit.
  const veins = neutral.filter((room) => map.isDiamondVein(room));
  const log = readVeins();
  const plan = chooseGear(!!args.stack, log);
  const rate = plan ? estimate(log, plan) : 4.5;
  let cap = includeDemons ? args.demonprice : 0;
  if (plan && veins.length) {
    if (rate >= 5) cap = 0;
    else if (args.diamondvalue !== undefined) {
      cap = Math.min(cap, Math.ceil((5 - rate) * args.diamondvalue) - 1);
    }
  }
  const demons = cap > 0 ? neutral.filter((room) => Number(room.poiType) === 5) : [];
  const budget = turnBudget();
  const trades = Math.min(demons.length, budget);
  const fallback = Math.min(veins.length, budget);
  const best = trades * 5 + Math.min(veins.length, budget - trades) * rate;
  print(veins.length + " available neutral Gem Veins. Shared neutral Sober Demon candidates: " +
    demons.length + ". Giant veins excluded.", "blue");
  print(plan ? "Vein gear: " + describe(plan) + " (~" + rate.toFixed(2) + " diamonds/turn)" :
    "No eligible mining gear. Vein estimates assume a mattock.");
  if (includeDemons && cap === 0) print("Skipping Sober Demons for this route.");
  if (demons.length) {
    print("First try drinks up to " + cap + " Meat (" +
      (args.demonbuy ? "purchases enabled" : "inventory only") + "). Shared trades may disappear.");
  }
  if (!args.visit) {
    print("Veins alone: ~" + fallback * rate + " diamonds in " + fallback + " turns.");
    if (trades) print("With " + trades + " successful trades: ~" + best + " diamonds in " +
      Math.min(budget, veins.length + trades) + " turns.");
    if (args.list) {
      demons.slice(0, trades).forEach((room, i) => printStop(map, room, {}, "Candidate #" + (i + 1)));
      veins.slice(0, fallback).forEach((room, i) => printStop(map, room, {}, "Fallback #" + (i + 1)));
    }
    print("Preview only. Add visit to check requests and collect.");
    return;
  }
  if (!trades && !fallback) return;
  if (handlingChoice() || currentRound() > 0) throw new Error("Finish your current encounter first.");

  const diamond = Item.get("Hell diamond");
  const start = myTurncount();
  const initial = itemAmount(diamond);
  let lastBurn = -1;
  let completed = 0;
  try {
    for (const room of demons) {
      if (reachedTurnLimit() || myAdventures() <= 0) break;
      const before = myTurncount();
      if (lastBurn !== before) {
        burnExcessMp(false);
        lastBurn = before;
      }
      if (args.list) printStop(map, room, {}, "Checking");
      const pos = room.pos;
      const url = "crimbo26.php?action=poi&pos=" + pos;
      try {
        const page = visitUrl(url, false);
        const offer = handlingChoice() ? availableChoiceOptions()[1] : "";
        if (offer && !/leave|walk away/i.test(offer) && shouldFeedDemon(page, room, cap)) {
          // A mall request may have left the shared encounter. Recheck the request.
          const current = handlingChoice() ? page : visitUrl(url, false);
          const option = handlingChoice() ? availableChoiceOptions()[1] : "";
          if (option && !/leave|walk away/i.test(option) &&
              current.match(/descitem\((\d+)\)/)?.[1] === page.match(/descitem\((\d+)\)/)?.[1]) {
            if (args.list) printStop(map, room, {}, "Trading");
            runChoice(1);
          }
        }
      } finally {
        visitUrl("crimbo26.php?action=leave", false);
      }
      const spent = myTurncount() - before;
      if (handlingChoice() || currentRound() > 0 || spent < 0 || spent > 1) {
        throw new Error("Unexpected Sober Demon result at " + pos + ". Stopping.");
      }
      if (spent === 1) completed++;
    }
    if (!veins.length || reachedTurnLimit() || myAdventures() <= 0) return;
    if (!plan) throw new Error("No eligible tool in inventory. Equip a 7-Foot Dwarven mattock or try stack.");
    withGear(plan, () => {
      for (const room of veins) {
        if (reachedTurnLimit() || myAdventures() <= 0) break;
        if (lastBurn !== myTurncount()) burnExcessMp(false);
        const pos = room.pos;
        const validate = () => {
          const current = map.rooms.get(room.id);
          if (!current || !map.isDiamondVein(current) || map.poiName(current) !== map.poiName(room)) {
            throw new Error("Ineligible diamond vein at " + pos);
          }
          verifyGear(plan);
        };
        validate();
        if (args.list) printStop(map, room, {}, "Visiting");
        try {
          const page = visitUrl("crimbo26.php?action=poi&pos=" + pos, false);
          const options = handlingChoice() ? availableChoiceOptions() : {};
          const choices = Object.entries(options).filter(([, label]) =>
            /\b(mine|dig|gather|collect|pick up)\b/i.test(String(label)) &&
            !/pick[ -]?axe|crimbonium|leave|walk away|giant|\((?!1(?: adventure)?\))\d/i.test(String(label))
          );
          if (choices.length !== 1 || /hell (ruby|rubies|sapphire|hematite|amethyst|emerald)|giant vein/i.test(page)) {
            print("No clear ordinary collection option at " + pos + ". Stopping. Options: " +
              JSON.stringify(options), "red");
            break;
          }
          validate();
          recordVein(log, room.x, room.y, () => runChoice(Number(choices[0][0])));
        } finally {
          visitUrl("crimbo26.php?action=leave", false);
        }
        if (handlingChoice() || currentRound() > 0) throw new Error("Unexpected encounter at " + pos);
      }
    });
  } finally {
    reportVeins(log);
    if (demons.length) print("Neutral Sober Demon turns: " + completed);
    print("Hell diamonds gained: " + (itemAmount(diamond) - initial) +
      ". Turns spent: " + (myTurncount() - start) + ".", "blue");
  }
}

