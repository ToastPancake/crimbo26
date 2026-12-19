import { cliExecute, currentRound, getProperty, handlingChoice, myMaxmp, myMp, setProperty } from "kolmafia";
import { args } from "../args";

// Direct Crimbo requests bypass the usual between-adventure mana check.
// Manual "burn extra" skips the automatic trigger, so check it here.
export function burnExcessMp(combat: boolean) {
  if (!args.visit || args.noburn || handlingChoice() || currentRound() > 0) return;
  const threshold = parseFloat(getProperty("manaBurningThreshold"));
  const trigger = parseFloat(getProperty("manaBurningTrigger"));
  const recovery = parseFloat(getProperty("mpAutoRecovery"));
  const max = myMaxmp();
  if (!(threshold >= 0) || !(max > 0) || !(myMp() >= Math.floor(trigger * max))) return;

  const minimum = Math.floor(Math.max(threshold, recovery) * max) + 1;
  const reserve = combat ? Math.max(101, minimum) : minimum;
  if (!(myMp() > reserve)) return;

  // BurnMpCommand calls recoverHP first. Suppress unrelated recovery, effect
  // removal and arbitrary fallback commands, but keep native buffs and summons.
  const overrides: Record<string, string> = {
    hpAutoRecovery: "-0.05",
    recoveryScript: "",
    removeMalignantEffects: "false",
    lastChanceBurn: "",
  };
  const saved: Record<string, string> = {};
  try {
    Object.keys(overrides).forEach((key) => {
      const old = getProperty(key);
      if (old !== overrides[key]) {
        saved[key] = old;
        setProperty(key, overrides[key]);
      }
    });
    if (!cliExecute(reserve > minimum ? "burn -" + reserve : "burn extra")) {
      throw new Error("KoLmafia mana burning failed. Stopping before the next visit.");
    }
  } finally {
    Object.keys(saved).forEach((key) => setProperty(key, saved[key]));
  }
}

