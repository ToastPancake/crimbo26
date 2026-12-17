Script for the Crimbo 26 Hell Labyrinth. By default it goes round the map and picks up every gem pile you haven't done yet. This is a res test, you need to maximize for res first.

```
git checkout ToastPancake/crimbo26 release
```

## Gem piles

1. Lower your elemental resistances manually and run `crimbo26 scan`. This inspects every unlocked, unused elemental pile regardless of target settings, leaves without choosing a reward and never changes equipment. It stops if it detects a turn or adventure count change or cannot leave.
2. Restore your resistance gear and buffs. Run `crimbo26 minres=20 turns=10` to spend up to ten turns on piles requiring at least 20 resistance. You can combine this with `targetpoi="Cold Gems"`.
3. Repeat the scan on later days to pick up newly discovered or unlocked piles. Each exact result is saved immediately by coordinates and pile name in KoLmafia's data/crimbo26_resistance.json. Delete that file to rebuild it if requirements change. Hidden or unreadable thresholds stay unknown and are retried on the next scan.

Ordinary collection visits known requirements from highest to lowest, then unknowns. Ties use the previous x+y order. With `minres`, unknown piles and non-pile POIs are excluded. Without a turn limit, collection may use all your adventures.

Run `crimbo26 help` for the options.

- `targetpoi` - comma separated POI types to visit, requires whole names and only one match. Can't do just "gem"
- `demonprice` - for 'A Sober Demon', max worth of a drink to consider giving to that demon. Doesn't buy from mall. Defaults to 100
- `zone` - Find zones by their initials (abc) or from the full (or partial) name. Can do "ab" and it'll assume the last letter is * for wildcard
- `farm` - Not recommended, super basic farming script. Not intended for public use but I'm too lazy to strip it out
- `dump` - writes a dump of raw data to `crimbo26_poi_dump.tsv`
