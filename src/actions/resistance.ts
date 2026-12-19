import {
  equip,
  equippedAmount,
  equippedItem,
  maximize,
  mpCost,
  myMp,
  numericModifier,
  toSkill,
  useSkill,
} from "kolmafia";
import { $effect, $effects, $item, $slot, have, maximizeCached } from "libram";

import { ELEMENTS } from "../gamedata/data";

// -tie speeds up the maximizer
const MAXIMIZE_SWITCHES =
  "+switch left-hand man, +switch Exotic Parrot, +switch Cooler Yeti, +switch Mu, +switch Gross Prophet, -tie";
const ALL_RES_MAXIMIZE = `all res, ${MAXIMIZE_SWITCHES}`;
const RESIST_BUFFS = $effects`Elemental Saucesphere, Astral Shell, Scariersauce, Scarysauce`;

function wear(expr: string, element: string, target: number) {
  maximizeCached([expr]);

  // Cached outfit can be stale
  if (resistance(element) < target) {
    // -1 equips now, "equip" filter skips casts and potions
    maximize(expr, 0, 0, -1, "equip");
  }
}

export function resistance(element: string): number {
  return numericModifier(element.charAt(0).toUpperCase() + element.slice(1) + " Resistance");
}

export class ResistancePlanner {
  private allResOutfit: Map<string, number> = new Map();
  private bestSpecialized: Map<string, number> = new Map();

  wearAllRes() {
    maximizeCached([ALL_RES_MAXIMIZE]);
    this.readAllRes();
  }

  mightReach(element: string, needed: number): boolean {
    return (
      (this.allResOutfit.get(element) ?? 0) >= needed ||
      (this.bestSpecialized.get(element) ?? Infinity) >= needed
    );
  }

  reach(element: string, needed: number): boolean {
    if (resistance(element) >= needed) {
      return true;
    }

    const allRes = this.allResOutfit.get(element) ?? 0;

    if (allRes >= needed) {
      wear(ALL_RES_MAXIMIZE, element, allRes);
      this.readAllRes();
    }

    if (
      resistance(element) < needed &&
      (this.bestSpecialized.get(element) ?? Infinity) >= needed
    ) {
      const reached = specialize(element, needed);

      // Buffs not cast yet still count
      this.bestSpecialized.set(element, reached + castableResist(element));
    }

    return resistance(element) >= needed;
  }

  private readAllRes() {
    for (const element of ELEMENTS.filter((s) => s)) {
      this.allResOutfit.set(element, resistance(element));
    }
  }
}

function castableResist(element: string): number {
  return RESIST_BUFFS.filter(
    (effect) => !have(effect) && have(toSkill(effect)),
  ).reduce(
    (total, effect) =>
      total + Math.max(0, numericModifier(effect, `${element} Resistance`)),
    0,
  );
}

function specialize(element: string, needed: number): number {
  wear(`${element} Resistance, ${MAXIMIZE_SWITCHES}`, element, needed);

  for (const effect of RESIST_BUFFS) {
    if (resistance(element) >= needed) {
      break;
    }

    if (
      have(effect) ||
      !have(toSkill(effect)) ||
      numericModifier(effect, `${element} Resistance`) <= 0 ||
      mpCost(toSkill(effect)) >= myMp()
    ) {
      continue;
    }

    if (effect === $effect`Scariersauce`) {
      if (!have($item`velour viscometer`)) continue;

      if (equippedAmount($item`velour viscometer`) === 0) {
        const oldEquip = equippedItem($slot`acc1`);
        equip($slot`acc1`, $item`velour viscometer`);
        useSkill(toSkill(effect));
        equip($slot`acc1`, oldEquip);
        continue;
      }
    }

    useSkill(toSkill(effect));
  }

  return resistance(element);
}
