import {
  appendBufferToFile, canEquip, equip, equippedItem, extractItems, Familiar,
  familiarEquippedEquipment, fileToBuffer, haveFamiliar, haveSkill, Item, itemAmount,
  myFamiliar, myTurncount, print, Skill, Slot, useFamiliar, weaponHands,
} from "kolmafia";

const FILE = "crimbo26_vein_results.tsv";
const HEADER = "x\ty\tdistance\telement\tweapon\toffhand\tfamiliar\tfamItem\that\tpants\tchiselsBefore\tchiselsAfter\tdiamonds\tturns\totherDrops\tstatus";
const MIN_SAMPLES = 30;
const BASELINE = 4.5;

type Gear = { main: Item; off: Item; fam: Familiar; held: Item };
type Sample = { count: number; total: number; low: number; high: number };
type History = Map<string, Sample>;

function add(group: History, key: string, n: number) {
  const row = group.get(key) ?? { count: 0, total: 0, low: n, high: n };
  row.count++;
  row.total += n;
  row.low = Math.min(row.low, n);
  row.high = Math.max(row.high, n);
  group.set(key, row);
}

function summary(row: Sample) {
  return row.count + " veins, " + row.total + " diamonds, " +
    (row.total / row.count).toFixed(2) + " per turn (range " + row.low + "-" + row.high + ")";
}

function key(fields: string[]) {
  // Keep different outfits and chisel availability separate.
  return fields.slice(4, 10).join(" / ") + (Number(fields[10]) > 0 ? " / chisel" : " / no chisel");
}

export function readVeins(show = false) {
  const history: History = new Map();
  const distances: History = new Map();
  const raw = fileToBuffer(FILE);
  if (raw && raw.split("\n", 1)[0].trim() !== HEADER) throw new Error("Unexpected columns in " + FILE);
  for (const line of raw.split("\n").slice(1)) {
    const fields = line.trim().split("\t");
    const n = Number(fields[12]);
    if (fields.length !== 16 || fields[15] !== "ok" || fields[3] !== "physical" ||
        fields[13] !== "1" || !Number.isSafeInteger(n) || n <= 0) continue;
    add(history, key(fields), n);
    if (show) {
      const start = Math.floor(Number(fields[2]) / 100) * 100;
      add(distances, start + " to <" + (start + 100), n);
    }
  }
  if (show) {
    if (!history.size) print("No verified diamond vein results yet.");
    history.forEach((row, name) => print(name + ": " + summary(row)));
    distances.forEach((row, band) => print("Distance " + band + " (all gear): " + summary(row)));
  }
  return { history, headerNeeded: !raw, session: new Map<string, Sample>() };
}
type Log = ReturnType<typeof readVeins>;

function gear(): Gear {
  return { main: equippedItem(Slot.get("weapon")), off: equippedItem(Slot.get("off-hand")),
    fam: myFamiliar(), held: equippedItem(Slot.get("familiar")) };
}

function fields(plan: Gear) {
  return [plan.main, plan.off, plan.fam, plan.held, equippedItem(Slot.get("hat")),
    equippedItem(Slot.get("pants")), itemAmount(Item.get("infernal chisel"))].map(String);
}

export function describe(plan: Gear) {
  return fields(plan).slice(0, 4).join(" / ");
}

export function estimate(log: Log, plan: Gear) {
  const row = log.history.get(key(["", "", "", "", ...fields(plan)]));
  return row && row.count >= MIN_SAMPLES ? row.total / row.count : BASELINE;
}

// Count inventory and equipped copies exactly once. Do not retrieve or buy gear.
export function chooseGear(stack: boolean, log: Log): Gear | null {
  const old = gear();
  const none = Item.get("none");
  const base = Item.get("7-Foot Dwarven mattock");
  const tools = [base, Item.get("Mer-kin digpick"), Item.get("dwarvish war mattock")];
  const plans: Gear[] = [];
  if (!stack) {
    const main = tools.find(tool => old.main === tool ||
      ((itemAmount(tool) > 0 || old.off === tool) && canEquip(tool)));
    return main ? { ...old, main, off: none } : null;
  }

  const hand = Familiar.get("Disembodied Hand");
  const useHand = haveFamiliar(hand);
  const handItem = useHand ? familiarEquippedEquipment(hand) : none;
  const dual = haveSkill(Skill.get("Double-Fisted Skull Smashing"));
  const copies = (tool: Item) => itemAmount(tool) +
    [old.main, old.off, handItem].filter((i) => i === tool).length;
  const oneHanded = tools.filter((item) => copies(item) > 0 && weaponHands(item) === 1);
  for (const main of tools) {
    if (!copies(main) || !canEquip(main)) continue;
    const offhands = dual && weaponHands(main) === 1 ? oneHanded.filter((i) => canEquip(i)) : [];
    const handTools = useHand ? oneHanded.filter((i) => canEquip(hand, i)) : [];
    for (const off of [none, ...offhands]) {
      for (const extra of [none, ...handTools]) {
        const fam = extra === none ? old.fam : hand;
        const held = extra === none ? old.held : extra;
        // Never borrow a weapon from an inactive Hand for the player.
        const required = [main, off, useHand && fam === hand ? held : handItem];
        if (tools.some((i) => required.filter((j) => i === j).length > copies(i))) continue;
        plans.push({ main, off, fam, held });
      }
    }
  }
  // Try the most tools first. Once sampled, prefer a higher measured yield.
  const score = (p: Gear) => [p.main, p.off, p.fam === hand ? p.held : none]
    .filter((item) => tools.includes(item)).length;
  plans.sort((a, b) => estimate(log, b) - estimate(log, a) || score(b) - score(a));
  return plans[0] ?? null;
}

function put(slot: Slot, item: Item) {
  if (equippedItem(slot) === item) return;
  if (item !== Item.get("none") && !itemAmount(item)) throw new Error("Missing " + item + " in inventory.");
  if (!equip(slot, item) || equippedItem(slot) !== item) throw new Error("Could not equip " + item + " in " + slot);
}

export function verifyGear(plan: Gear) {
  const now = gear();
  if (now.main !== plan.main || now.off !== plan.off || now.fam !== plan.fam || now.held !== plan.held) {
    throw new Error("Vein equipment changed. Stopping before spending another turn.");
  }
}

export function withGear(plan: Gear, run: () => void) {
  const old = gear();
  const main = Slot.get("weapon"), off = Slot.get("off-hand"), familiar = Slot.get("familiar");
  const none = Item.get("none");
  const previous = old.fam === plan.fam ? old.held : familiarEquippedEquipment(plan.fam);
  const restore = (fn: () => void) => {
    try { fn(); } catch (error) { print("Equipment restoration failed: " + error, "red"); }
  };
  try {
    if (old.off !== plan.off) put(off, none);
    put(main, plan.main);
    put(off, plan.off);
    if (myFamiliar() !== plan.fam && !useFamiliar(plan.fam)) throw new Error("Cannot use " + plan.fam);
    put(familiar, plan.held);
    verifyGear(plan);
    run();
  } finally {
    if (myFamiliar() === plan.fam) restore(() => put(familiar, previous));
    if (myFamiliar() !== old.fam) restore(() => {
      if (!useFamiliar(old.fam)) throw new Error("Cannot restore " + old.fam);
    });
    if (myFamiliar() === old.fam) restore(() => put(familiar, old.held));
    if (equippedItem(off) !== old.off) restore(() => put(off, none));
    restore(() => put(main, old.main));
    restore(() => put(off, old.off));
    restore(() => verifyGear(old));
  }
}

export function recordVein(log: Log, x: number, y: number, collect: () => string) {
  const items = ["Hell diamond", "Hell ruby", "Hell sapphire", "Hell emerald", "Hell hematite", "Hell amethyst"]
    .map((name) => Item.get(name));
  const before = items.map((item) => itemAmount(item));
  const row = [String(x), String(y), String(Math.hypot(x, y)), "physical", ...fields(gear())];
  const turn = myTurncount();
  const result = collect();
  const spent = myTurncount() - turn;
  const delta = items.map((item, i) => itemAmount(item) - before[i]);
  const status = delta.slice(1).some((n) => n > 0) ? "elemental" :
    spent !== 1 ? "turn-cost" : delta[0] <= 0 ? "no-diamonds" : "ok";
  const drops = Object.entries(extractItems(result)).filter(([name]) => name !== "Hell diamond");
  const line = [...row, itemAmount(Item.get("infernal chisel")), delta[0], spent, JSON.stringify(drops), status].join("\t");
  if (!appendBufferToFile((log.headerNeeded ? HEADER + "\n" : "") + line + "\n", FILE)) {
    throw new Error("Cannot append to " + FILE);
  }
  log.headerNeeded = false;
  if (status !== "ok") throw new Error("Unexpected vein at " + x + "," + y + ": " + status + ". Check " + FILE);
  add(log.session, "all", delta[0]);
}

export function reportVeins(log: Log) {
  const row = log.session.get("all");
  if (row) print("Verified this run: " + summary(row), "blue");
}
