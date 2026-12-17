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

- `crimbohell diamonds list turns=10` previews ten ordinary Gem Veins in neutral (physical) rooms. Each costs one adventure. Only unlocked, unused veins are considered. This mode has its own targets and ignores `targetpoi`.
- `crimbohell diamonds visit list turns=1` tries one vein and reports the actual change in Hell diamonds and turns. Start here to verify the choice. Remove `list` for less output or use `turns=-50` to leave 50 adventures. Without a limit the route can use all adventures.
- The script equips the 7-Foot Dwarven mattock from inventory, then attempts to restore both hands. It never buys one. It expects choice 1 and stops if missing or labeled as a pickaxe or exit option, or if the turn cost differs from one. `noburn` disables the usual MP burning.
- Giant veins, elemental piles and Sober Demons are excluded. Neutral Sober Demons are counted separately because they are shared and require booze. Availability can change after the map refresh.

## Mana burning

During `visit`, the script checks KoLmafia's mana burning settings before the first POI and once per new turn before the next attempt. It also checks before farm fights, keeping at least 101 MP for combat. Start with your desired buffs active. KoLmafia can extend them and use its normal summon and non-mood settings. A negative `manaBurningThreshold` disables burning. The reserve follows the higher of that threshold and `mpAutoRecovery`.

Use `crimbohell visit noburn` to skip burning for one run. Previews and scans never burn MP. During the burn command only, the script temporarily disables HP auto-recovery, recovery scripts, malignant effect removal and custom `lastChanceBurn` commands, restoring the previous settings afterward.

## Listing stops

- `crimbohell list` prints planned stops with coordinates, pile names, required resistance and estimated gems. It also labels unestimated targets separately.
- `crimbohell list maxres` assumes unlimited resistance and lists all matching unlocked, unused piles, including those beyond your turn budget. Only planned stops count toward totals. The summary shows actual resistance and the highest known requirement per element before the turn limit. Unknowns do not contribute to peaks.
- `crimbohell visit list` logs each actual attempt immediately before visiting. Use `turns`, `minres` and `targetpoi` as usual. Remove `maxres` before visiting. It is preview-only and never changes equipment.

Run `crimbohell help` for the options.

- `targetpoi` - comma separated POI types to visit, requires whole names and only one match. Can't do just "gem"
- `demonprice` - for 'A Sober Demon', max worth of a drink to consider giving to that demon. Doesn't buy from mall. Defaults to 100
- `zone` - Find zones by their initials (abc) or from the full (or partial) name. Can do "ab" and it'll assume the last letter is * for wildcard
- `visit farm=abc` - Not recommended, super basic farming script. Not intended for public use but I'm too lazy to strip it out
- `dump` - writes a dump of raw data to `crimbo26_poi_dump.tsv`
