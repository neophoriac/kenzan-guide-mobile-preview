[![Like a Dragon: Kenzan! Side Content Guide](assets/kenzan-readme-hero.png)](https://neophoriac.github.io/kenzan-guide/)

**Version {{VERSION}}.** A fan guide for the English translation of Like a Dragon: Kenzan!, covering all 140 substories and the game's side content.

This project was built with AI assistance while playing the English translation.

- [Open the live Side Content Guide](https://neophoriac.github.io/kenzan-guide/)
- [Open the interactive map](https://neophoriac.github.io/kenzan-guide/#quest-map)
- [Open the standalone map](https://neophoriac.github.io/kenzan-guide/map.html)

## Features

- Substory walkthroughs, story objective filters, quest milestones and guide-wide search.
- An interactive Atlas map with quest steps, location photos, filters and links to individual places.
- Completion checklists for training, inventions, collectibles, yūjo routes, Revelations and the Hozoin Coliseum.
- All 227 completion weapons, with upgrade trees, comparisons, owned weapons and recipe requirement checks.
- References for items, valuables, armour, accessories, forging materials and turtle food, with uses, sources and in-game artwork.
- My turtles, saved minigame records and an experimental turtle race planner. Planner results are estimates, so real races can differ.
- Play Shogi with interactive lessons, guided winning routes, and Free Play against the original Kenzan ranked opponents and all 11 challenges.
- Light and dark themes, mobile controls and a completion tracker with two styles.

## Import your progress

Import a Kenzan `USERDATA` file from RPCS3, or connect its `savedata` folder for read-only auto-sync in desktop Chrome or Edge.

For a save copied from a PS3, choose the save folder or its ZIP containing both `USERDATA` and `PARAM.PFD`. The guide decrypts it locally and shows a progress preview. PS3 decryption requires HTTPS or localhost.

The guide never uploads or edits your save files. Progress and story objective preferences are stored in your browser. **Apply checkmarks** adds recognised completion marks while keeping your existing checks.

## Read the source

The [guide source](src/), [turtle race simulator](simulation/turtle-racing/) and their reference tables are available for reading. [SOURCE.md](SOURCE.md) explains the layout, the reference checker and the separate authoring dependencies.

The [PS3 import notes](docs/research/save-import-ps3.md) walk through validation, key unwrapping and decryption, including the separate PFD-header checks used by a full PFD verifier.

The [ranked Shogi tactics](docs/research/shogi-ranked-learn.md) show how to apply the Learn lessons against all 31 ranked opponents, with a beginner-friendly plan and a short verified win for each.

## Credits

Thanks to the guide authors and translation team who made this project possible.

- Patrick Coffman (ThePatrick) for his walkthroughs. [GameFAQs](https://gamefaqs.gamespot.com/ps3/943326-ryu-ga-gotoku-kenzan/faqs/52464) · [Scribd](https://www.scribd.com/document/480711319/Ry%C5%AB-ga-Gotoku-Kenzan-sub-story-guide)
- KHHSubs for substory routes, maps, and references. [KHHSubs’ Kenzan guide](https://www.khhsubs.com/kenzan/)
- Aeris for the Japanese side content guides. [Aeris’ commission guide](https://coool.noor.jp/aeris/ryu3/kake01.html)
- The English translation team for bringing Kenzan to English-speaking players. [English translation patch](https://www.moddb.com/mods/ry-ga-gotoku-kenzan-english-translation-patch)

The in-game map artwork comes from Like a Dragon: Kenzan! by SEGA.
