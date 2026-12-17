Crimbo 26 Hell Labyrinth helper. By default, `crimbohell` estimates gem rewards without visiting any piles. Add `visit` to spend adventures.

This script was formerly saved as `crimbo26.js` but is now renamed to `crimbohell.js` to prevent a relay script conflict.

```
git checkout ToastPancake/crimbo26 release
```

## Gem piles

1. Lower your elemental resistances manually and run `crimbohell scan`. This inspects every unlocked, unused elemental pile regardless of target settings, leaves without choosing a reward and never changes equipment. It stops if it detects a turn or adventure count change or cannot leave.
2. Restore your resistance gear and buffs. Run `crimbohell minres=20 turns=10` to preview up to ten turns on piles requiring at least 20 resistance. Run `crimbohell visit minres=20 turns=10` to collect. You can combine this with `targetpoi="Cold Gems"`.
3. Repeat the scan on later days to pick up newly discovered or unlocked piles. Each exact result is saved immediately by coordinates and pile name in KoLmafia's data/crimbo26_resistance.json. Delete that file to rebuild it if requirements change. Hidden or unreadable thresholds stay unknown and are retried on the next scan.

The preview assumes two gems per required resistance level and one turn per eligible pile. It shows gems and turns by element and in total, using your current resistances, available adventures, and the highest requirements first. Negative `turns` reserves that many adventures. Buff expiration and other POIs are outside the estimate. Unknown requirements are excluded from the estimate but may cost turns with `visit`. Set `minres=0` to limit collection to known gem piles.

Collection with `visit` visits known requirements from highest to lowest, then unknowns. Ties use the previous x+y order. With `minres`, unknown piles and non-pile POIs are excluded. Without a turn limit, collection may use all your adventures.

## Hell diamonds

- `crimbohell diamonds list turns=10` previews unused, unlocked neutral Sober Demons first and lists ordinary neutral Gem Veins as backups. The map cannot tell which drink is needed or guarantee a shared demon will still be there. The preview makes no trades or purchases. It estimates 5 diamonds per successful trade and an average of 4.5 per mattock vein (3–6). Both cost one turn.
- `crimbohell diamonds visit list turns=10` checks the requested booze at each demon. By default it only trades inventory drinks with a positive KoLmafia mall price of at most 100 Meat. Missing, unknown-price, expensive or unavailable offers are skipped. The remaining turn budget goes to veins. Giant veins and elemental rooms are excluded.
- `demonprice=50` changes the per-drink limit. `demonprice=0` skips demons. `demonbuy=true` allows buying one missing drink per offer at or below that limit. A shared demon could disappear after a purchase. Use `turns` to bound the run. Without a turn limit, all available adventures may be spent.
- The 7-Foot Dwarven mattock is required only when moving to veins. The script equips it from inventory and attempts to restore both hands afterward. It stops on a missing or pickaxe-labeled vein choice or an unexpected turn cost. `turns=-50` leaves 50 adventures and `noburn` disables MP burning. This mode ignores `targetpoi`.

## Mana burning

During `visit`, the script checks KoLmafia's mana burning settings before the first POI and once per new turn before the next attempt. It also checks before farm fights, keeping at least 101 MP for combat. Start with your desired buffs active. KoLmafia can extend them and use its normal summon and non-mood settings. A negative `manaBurningThreshold` disables burning. The reserve follows the higher of that threshold and `mpAutoRecovery`.

Use `crimbohell visit noburn` to skip burning for one run. Previews and scans never burn MP. During the burn command only, the script temporarily disables HP auto-recovery, recovery scripts, malignant effect removal and custom `lastChanceBurn` commands, restoring the previous settings afterward.

## Listing stops

- `crimbohell list` prints planned stops with coordinates, pile names, required resistance and estimated gems. It also labels unestimated targets separately.
- `crimbohell list maxres` assumes unlimited resistance and lists all matching unlocked, unused piles, including those beyond your turn budget. Only planned stops count toward totals. The summary shows actual resistance and the highest known requirement per element before the turn limit. Unknowns do not contribute to peaks.
- `crimbohell visit list` logs each actual attempt immediately before visiting. Use `turns`, `minres` and `targetpoi` as usual. Remove `maxres` before visiting. It is preview-only and never changes equipment.

Run `crimbohell help` for the options.

- `targetpoi` - comma separated POI types to visit, requires whole names and only one match. Can't do just "gem"
- `demonprice` - for 'A Sober Demon', max worth of a drink to consider giving to that demon. Defaults to 100. Purchases require `demonbuy=true`.
- `zone` - Find zones by their initials (abc) or from the full (or partial) name. Can do "ab" and it'll assume the last letter is * for wildcard
- `visit farm=abc` - Not recommended, super basic farming script. Not intended for public use but I'm too lazy to strip it out
- `dump` - writes a dump of raw data to `crimbo26_poi_dump.tsv`
