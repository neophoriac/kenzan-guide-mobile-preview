# The engines behind the board

*About Shogi · Engines*

An **engine** is a program that chooses shogi moves. The guide can use six of them. In Shogi settings, **General CPU** picks the engine you play against in Free play, and **Move suggestions** picks the one that suggests your moves. Challenges and named ranked opponents in Free play use the original Kenzan CPU with their own presets. The label above the board names the engine in use, and the guide checks every move an engine returns against the rules before it reaches the board.

| Engine | What it is | Needs |
| --- | --- | --- |
| YaneuraOu 7.63 + Suisho Petite (Lishogi) | A modern shogi engine, the strongest here | The guide opened over HTTPS |
| YaneuraOu 9.96git + Suisho Petite | The same evaluator on a newer engine, one thread | The guide opened from a web address |
| Fairy-Stockfish 061126 LB | A chess-variant engine that also plays shogi | Nothing extra, even from a file on disk |
| Kenzan CPU (2008 PS3) | The game’s own CPU | Nothing extra |
| Lesserpyon v3 (Kenzan CPU relative) | A public engine by the author behind Kenzan’s CPU | The guide opened from a web address |
| Built-in search | The guide’s own small search | Nothing extra |

## Automatic

**Automatic** picks the strongest compatible engine your browser can run. It tries YaneuraOu from Lishogi first, then the single-threaded YaneuraOu, then Fairy-Stockfish, and finally Built-in search. Automatic suggestions for Challenge 4 start with Fairy-Stockfish because captured pieces leave play. You can also choose the Kenzan CPU for those suggestions. Dojo uses the original Kenzan CPU in games that specify a Kenzan opponent and uses Automatic for fallback and other live replies.

When you choose an engine yourself, the guide tries it first. If it can’t run or doesn’t answer, the guide moves down Automatic’s list and the label shows the engine that stood in. Move suggestions search at full strength, apart from the Kenzan CPU, which follows its own Difficulty level or Fine tune settings.

## YaneuraOu with Suisho Petite

[YaneuraOu](https://github.com/yaneurao/YaneuraOu) is an open-source shogi engine by yaneurao and contributors. Its search descends from the chess engine Stockfish. To judge a position it uses **Suisho Petite**, a small neural network that Tayayan released in November 2021. Both are free software under the GPLv3.

The guide has two builds. The **Lishogi** build is the one the free shogi site [Lishogi](https://lishogi.org) uses, and it searches with several threads at once. That needs a browser feature that only works when the guide is served over HTTPS or from the same computer. The **9.96git** build runs the same evaluator on a newer YaneuraOu with a single thread, so it also works on a plain home-network address or a phone.

## Fairy-Stockfish

[Fairy-Stockfish](https://github.com/fairy-stockfish/Fairy-Stockfish) is a version of Stockfish adapted to play many chess variants, shogi among them. The guide’s build judges positions with hand-written rules rather than a neural network, so Automatic ranks it below YaneuraOu. Because it can play variants, it handles Challenge 4, where captured pieces leave the game instead of going to hand. It also works when you open the guide straight from a file on disk. It is free software under the GPLv3.

## Kenzan CPU

This is the program that runs every opponent in Kenzan’s shogi minigame. The guide doesn’t imitate it. It runs the game’s original code, translated from the PS3’s processor into WebAssembly, so it makes the moves the game would make. It is slower than the other engines, and a deep search can take a while. When it drives General CPU or suggestions, the guide waits up to 62 seconds before handing the move to another engine. The Kenzan CPU tab explains how it chooses a move and what each setting does.

## Lesserpyon v3

Lesserpyon is a shogi engine by Yasuhiro Ike, the programmer Kenzan’s staff roll credits for program cooperation. He released version 3 in 2007 as a simpler engine for people learning to program shogi, and it is the closest public relative of Kenzan’s CPU. It uses the same board layout and move tables, but it has its own piece values and search and no playing profiles, so it doesn’t play like Kenzan’s opponents. The guide compiles the [public source](https://usapyon.game.coocan.jp/lesserpyon/) to WebAssembly. General CPU difficulty sets how far it searches, from one to five half-moves ahead, and suggestions use five. It plays only games where captured pieces go to hand. The public archive doesn’t include its opening book, so it thinks from the first move. Ike’s terms allow free noncommercial distribution.

## Built-in search

The guide’s own engine is a small search written in JavaScript that counts material and rewards good piece placement. It is the weakest engine here, but it runs in every browser, so it’s the last fallback. When it stands in for another engine, the label adds “(fallback)”.
