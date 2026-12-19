Crimbo 26 Hell Labyrinth helper. By default, `crimbohell` estimates gem rewards without visiting any piles. Add `visit` to spend adventures.

This script was formerly saved as `crimbo26.js` but is now renamed to `crimbohell.js` to prevent a relay script conflict.

```
git checkout ToastPancake/crimbo26 release
```

## Pile and resistance options

- `crimbohell list element=cold,sleaze` selects multiple elements. The filter works with scans, previews and visits. Choose hot, cold, spooky, stench or sleaze in any case. Omit it for all five. Diamonds have their own command.
- `crimbohell visit` rechecks current resistance before each known pile and skips any shortfall. With `autores` it tries to reach the threshold first. Unknown piles are attempted last unless you specify `minres`.
- `crimbohell visit autores minres=10 turns=3` tries upstream's resistance maximizer. It may change familiars and equipment and cast resistance skills. It attempts to restore your familiar and outfit on exit. Buffs and MP costs persist. Without `autores`, prepare your resistances manually.
- `crimbohell fetch list` supplements local data from https://crimbo26.lib.co.nz/piles.json if more than two matching requirements are missing. Shared values can affect selection and estimates for this run only. Local measurements take precedence. `nofetch` overrides `fetch`. Leave out `fetch` when scanning to measure every missing requirement locally.
- Collection tries higher known requirements first, grouping ties by element and then distance. Visits save newly observed thresholds. Unknowns come last.

## Gem piles

1. Lower your elemental resistances manually and run `crimbohell scan`. This inspects every matching unlocked, unused elemental pile, leaves without choosing a reward and never changes equipment. It stops if it detects a turn or adventure count change or cannot leave.
2. Restore your resistance gear and buffs. Run `crimbohell minres=20 turns=10` to preview up to ten turns on piles requiring at least 20 resistance. Run `crimbohell visit minres=20 turns=10` to collect. You can combine this with `element=cold`.
3. Repeat the scan on later days to pick up newly discovered or unlocked piles. Each exact result is saved immediately by coordinates and pile name in KoLmafia's data/crimbo26_resistance.json. Delete that file to rebuild it if requirements change. Hidden or unreadable thresholds stay unknown and are retried on the next scan.

The preview assumes two gems per required resistance level and one turn per eligible pile. It shows gems and turns by element and in total, using your current resistances, available adventures, and the highest requirements first. Negative `turns` reserves that many adventures. Buff expiration and other POIs are outside the estimate. Unknown requirements are excluded from the estimate but may cost turns with `visit`. Set `minres=0` to limit collection to known gem piles.

Collection with `visit` visits known requirements from highest to lowest, then unknowns. Ties use Euclidean distance from the center, farthest first. With `minres`, unknown piles and non-pile POIs are excluded. Without a turn limit, collection may use all your adventures.

## Hell diamonds

`crimbohell diamonds list turns=10` previews neutral Sober Demons and ordinary vein backups. Add `visit` to spend adventures. Use `turns=-50` to keep 50 adventures. With no limit the script can spend all remaining adventures. Shared demons may disappear. The preview counts only known, affordable drinks and reports their estimated total value and additional Meat needed for purchases.

- `crimbohell diamonds fetch list turns=10` supplements local observations from https://crimbo26.lib.co.nz/sober.json. Shared data lasts one run. `nofetch` overrides `fetch`. Actual drink requests from neutral demons are saved in `data/crimbo26_demon_drinks.json`. Delete that file to refresh stale observations.
- Known drinks are checked cheapest first, with owned booze preferred on ties. Unknown requests are checked after known candidates and excluded from projected rewards. The live request and price determine each trade. Purchases happen one at a time only with `visit demonbuy=true`. Use `list` for individual skips.

- Only unlocked, unused ordinary Gem Veins in physical rooms qualify. Use `diamonds demonprice=0` for veins only. Giant veins are excluded. Veins are ordered by Euclidean distance, farthest first. Distance scaling is unconfirmed.
- `crimbohell diamonds visit list turns=1 demonprice=0` tests one vein with a 7-Foot Dwarven mattock. An empty choice list gets one retry after leaving safely without spending a turn. The script skips the vein if still empty and stops after 10 consecutive unavailable veins. An ambiguous collection choice, a pickaxe option with no ordinary alternative, an elemental payout, no diamonds or an unexpected turn cost stops the run.
- `crimbohell diamonds stack list` previews experimental equipment selection. `crimbohell diamonds stack visit turns=10 demonprice=0` tests it. The planner checks copies, equip eligibility, Double-Fisted Skull Smashing and the Disembodied Hand. It considers the 7-Foot Dwarven mattock, Mer-kin digpick and dwarvish war mattock. Only one-handed implements are placed in the offhand or Hand. No tools are bought. It attempts to restore both hands, the familiar and familiar equipment even on failure. Without `stack`, the script prefers a 7-Foot Dwarven mattock, then a Mer-kin digpick, then a dwarvish war mattock.
- `crimbohell diamonds stats` reads `data/crimbo26_vein_results.tsv` locally. Each attempted collection logs coordinates, distance, element, gear, familiar, chisel inventory before/after, diamond count, turns, other drops parsed from the result, and status. Only verified one-turn results count. Distance summaries pool all gear. To test outfit and chisel effects, vary one factor at a time over similar distances. The script neither buys chisels nor changes hats or pants. Chisels already in inventory may be consumed by the game.
- Each gear and chisel configuration starts with the single-mattock estimate of 4.5 diamonds per turn. After 30 verified results its sample mean replaces the estimate on subsequent runs. In stack mode higher estimated yield wins, then number of implements. Neither extra tools nor distance are assumed to increase yield. Rates are selected at run start, so check chisel supply before long runs.
- Demons give 5 diamonds per trade and cost 1 adventure and 1 booze. At 5 or more expected diamonds per vein, available veins take priority and demons are skipped. Otherwise `demonprice` caps booze at 100 Meat by default. Set it to zero for veins only. Optional `diamondvalue=1000` values one diamond at 1,000 Meat. A drink must then cost strictly less than the extra expected diamonds are worth, subject to the cap. Inventory only unless `demonbuy=true`. A shared trade may disappear after a purchase. `noburn` skips mana burning.

Run `npm run build` and `node test/veins.cjs` to check the compiled script against simulated KoLmafia encounters.

## Mana burning

During `visit`, the script checks KoLmafia's mana burning settings before the first POI and once per new turn before the next attempt. Start with your desired buffs active. KoLmafia can extend them and use its normal summon and non-mood settings. A negative `manaBurningThreshold` disables burning. The reserve follows the higher of that threshold and `mpAutoRecovery`.

Use `crimbohell visit noburn` to skip burning for one run. Previews and scans never burn MP. During the burn command only, the script temporarily disables HP auto-recovery, recovery scripts, malignant effect removal and custom `lastChanceBurn` commands, restoring the previous settings afterward.

## Listing stops

- `crimbohell list` assumes unlimited resistance and shows matching piles even beyond your turn budget. Totals only count planned turns. Unknown requirements appear separately. Explicit `list maxres` still works.
- `crimbohell list currentres` lists known, reachable piles within the turn budget. A plain `crimbohell` estimate also uses actual resistance.
- `crimbohell visit` logs each pile attempt and retry. Add `list` for individual skip reasons. Pile listings, visits, scans, and elemental totals use blue for cold, red for hot, gray for spooky, purple for sleaze, and green for stench. Resistance preview flags do not apply to visits.
- `crimbohell dump` writes map data to `crimbo26_poi_dump.tsv`. Generic POI targeting, zone lookup and combat farming have been removed.

Run `crimbohell help` for all options.
