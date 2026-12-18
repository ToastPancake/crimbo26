Script for the Crimbo 26 Hell Labyrinth. By default it goes round the map and picks up every gem pile you haven't done yet. This is a res test.

Script will attempt to maximize and cast a few basic buffs if needed for the res tests.

This script was formerly saved as `crimbo26.js` but is now renamed to `crimbohell.js` to prevent a relay script conflict.

```
git checkout libraryaddict/crimbo26 release
```

Then run `crimbohell`, or `crimbohell help` for the options.

- `targetpoi` - comma separated POI types to visit, requires whole names and only one match. Can't do just "gem". You can change this to target any POI, such as meat, sober demons, etc.
- `element` - only visit POIs in zones of this element: hot, cold, stench, spooky, sleaze, physical or none
- `demonprice` - for 'A Sober Demon', max worth of a drink to consider giving to that demon. Doesn't buy from mall. Defaults to 100
- `zone` - Find zones by their initials (abc) or from the full (or partial) name. Can do "ab" and it'll assume the last letter is * for wildcard
- `farm` - Not recommended, super basic farming script. Not intended for public use but I'm too lazy to strip it out
- `dump` - writes a dump of raw data to `crimbo26_poi_dump.tsv`
