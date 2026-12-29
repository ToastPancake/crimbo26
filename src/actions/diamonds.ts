import { availableChoiceOptions, currentRound, handlingChoice, Item, itemAmount, myAdventures, myTurncount, print, runChoice, visitUrl } from "kolmafia";
import { args } from "../args";
import { Labyrinth } from "../gamedata/labyrinth";
import { reachedTurnLimit, turnBudget } from "../turns";
import { chooseGear, describe, estimate, readVeins, recordVein, reportVeins, verifyGear, withGear } from "../veins";
import { burnExcessMp } from "./mana";
import { printStop } from "./preview";

export function diamondVeins(map: Labyrinth) {
  if (args.turns !== undefined && !Number.isSafeInteger(args.turns)) throw new Error("Use whole-number turns.");
  const veins = map.matchingRooms(room => map.isDiamondVein(room));
  const log = readVeins();
  const plan = chooseGear(!!args.stack, log);
  const rate = plan ? estimate(log, plan) : 4.5;
  const budget = turnBudget();
  const planned = plan ? Math.min(veins.length, budget) : 0;
  print(veins.length + " available neutral Gem Veins. Giant veins excluded.", "blue");
  if (planned && (args.visit || args.list)) map.sortedRooms(veins);
  print(plan ? "Vein gear: " + describe(plan) + " (~" + rate.toFixed(2) + " diamonds/turn)" :
    "No eligible mining gear. Veins excluded from estimate.");
  if (!args.visit) {
    print("Veins alone: ~" + planned * rate + " diamonds in " + planned + " turns.");
    if (args.list) {
      veins.slice(0, planned).forEach((room, i) => printStop(map, room, {}, "Vein #" + (i + 1)));
    }
    print("Preview only. Add visit to collect.");
    return;
  }
  if (handlingChoice() || currentRound() > 0) throw new Error("Finish your current encounter first.");

  const diamond = Item.get("Hell diamond");
  const start = myTurncount();
  const initial = itemAmount(diamond);
  let lastBurn = -1;
  let completed = 0;
  let examined = 0;
  let skippedVeins = 0;
  try {
    if (!budget || !veins.length) return;
    if (!plan) throw new Error("No eligible tool. Equip a mattock or Mer-kin digpick.");
    withGear(plan, () => {
      let consecutiveEmpty = 0;
      for (const room of veins) {
        if (reachedTurnLimit() || myAdventures() <= 0) break;
        if (lastBurn !== myTurncount()) {
          lastBurn = myTurncount();
          burnExcessMp();
        }
        const pos = room.pos;
        const validate = () => {
          const current = map.rooms.get(room.id);
          if (!current || !map.isDiamondVein(current) || map.poiName(current) !== map.poiName(room)) {
            throw new Error("Ineligible diamond vein at " + pos);
          }
          verifyGear(plan);
        };
        const turn = myTurncount();
        const adventures = myAdventures();
        examined++;
        // A missing choice may be temporary. Never retry a submitted choice.
        let submitted = false;
        for (let attempt = 0; attempt < 2; attempt++) {
          validate();
          if (args.list) printStop(map, room, {}, attempt ? "Retrying" : "Visiting");
          try {
            const page = visitUrl("crimbo26.php?action=poi&pos=" + pos, false);
            const options = handlingChoice() ? availableChoiceOptions() : {};
            if (myTurncount() !== turn || myAdventures() !== adventures) {
              throw new Error("Unexpected vein opening cost at " + pos);
            }
            const choices = Object.entries(options).filter(([, label]) =>
              /\b(mine|dig|gather|collect|pick up)\b/i.test(String(label)) &&
              !/pick[ -]?axe|crimbonium|leave|walk away|giant|\((?!1(?: adventure)?\))\d/i.test(String(label))
            );
            if ((Object.keys(options).length > 0 && choices.length !== 1) || /hell (ruby|rubies|sapphire|hematite|amethyst|emerald)|giant vein/i.test(page)) {
              print("No clear ordinary collection option at " + pos + ". Stopping. Options: " +
                JSON.stringify(options), "red");
              return;
            }
            if (!choices.length) continue;
            validate();
            recordVein(log, room.x, room.y, () => {
              submitted = true;
              return runChoice(Number(choices[0][0]));
            });
            break;
          } finally {
            visitUrl("crimbo26.php?action=leave", false);
            if (!submitted && (myTurncount() !== turn || myAdventures() !== adventures)) {
              throw new Error("Unexpected vein opening or exit cost at " + pos);
            }
            if (handlingChoice() || currentRound() > 0) throw new Error("Unexpected encounter at " + pos);
          }
        }
        if (submitted) {
          completed++;
          consecutiveEmpty = 0;
        } else {
          skippedVeins++;
          if (args.list || skippedVeins <= 3) print("Skipping " + pos + " after two empty choice lists.", "gray");
          if (++consecutiveEmpty >= 10) {
            print("10 consecutive unavailable veins. Stopping to avoid repeated requests.", "red");
            break;
          }
        }
      }
    });
  } finally {
    reportVeins(log);
    print("Veins mined: " + completed + " | Unavailable: " + skippedVeins +
      " | Unconfirmed: " + (examined - completed - skippedVeins) + " | Remaining (untried): " + (veins.length - examined));
    print("Hell diamonds gained: " + (itemAmount(diamond) - initial) +
      ". Turns spent: " + (myTurncount() - start) + ".", "blue");
  }
}

