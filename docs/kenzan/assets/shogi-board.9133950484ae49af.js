(() => {
  // <define:SHOGI_PIECE_ART>
  var define_SHOGI_PIECE_ART_default = { pawn: "assets/shogi/pawn.0fefc75f013e99e7.webp", "promoted-pawn": "assets/shogi/promoted-pawn.20f0e1134b727f6c.webp", lance: "assets/shogi/lance.6ebe71185b8aab09.webp", "promoted-lance": "assets/shogi/promoted-lance.b386b33393b97391.webp", knight: "assets/shogi/knight.3389f2d2e437246f.webp", "promoted-knight": "assets/shogi/promoted-knight.5610321ce63cac7e.webp", silver: "assets/shogi/silver.27f2edeebcdb8ef9.webp", "promoted-silver": "assets/shogi/promoted-silver.722621cd5797d5d7.webp", gold: "assets/shogi/gold.b87b9deada5cfea4.webp", bishop: "assets/shogi/bishop.6e607fafd7981c84.webp", "promoted-bishop": "assets/shogi/promoted-bishop.e5ed32fae5f9bbc3.webp", rook: "assets/shogi/rook.e188eba9c35e9ebd.webp", "promoted-rook": "assets/shogi/promoted-rook.fec61b8810c35b49.webp", king: "assets/shogi/king.1b1cd01500c8f2ab.webp", "king-opponent": "assets/shogi/king-opponent.5ab5e474a39737d6.webp" };

  // data/shogi/routes.json
  var routes_default = { version: 1, standardSfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", challenges: [{ id: "challenge-01", name: "Challenge 1", capturesToHand: true, startingSides: ["w"], starts: [{ sfen: "4k4/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "8i7g", "1c1d", "7g8e", "1d1e", "8e7c+", "6c6d", "7c6c", "6d6e", "7f7e", "2c2d", "7e7d", "2d2e", "2h7h", "5c5d", "7d7c+", "8c8d", "7c8c", "8d8e", "7h7b", "4b4a", "7b5b+"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b1a", "2c2b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b2a", "2c2b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "9c9d", "2h2b+", "3a4a", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "8d8e", "2h2b+", "3a4a", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "7d7e", "2h2b+", "3a4a", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "4d4e", "2h2b+", "3a4a", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "6e6f", "2h2b+", "3a4a", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "5e5f", "2h2b+", "3a4a", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "9c9d", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "8d8e", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "7d7e", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4d4e", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "6e6f", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "5e5f", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "5a4a", "2b1a"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "9c9d", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "8d8e", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "7d7e", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "4d4e", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "6e6f", "2b4b"], end: "checkmate", evidence: "legal-replay" }, { moves: ["3c3d", "7g7f", "5a4b", "8h2b+", "3d3e", "2b2c", "4c4d", "2c1c", "4b3b", "1c3e", "3b3c", "6i7h", "5c5d", "4i3h", "5d5e", "4g4f", "6c6d", "5i5h", "6d6e", "2g2f", "7c7d", "2f2e", "8c8d", "2e2d", "3c2b", "2d2c+", "2b3a", "2c3c", "3a4a", "2h2b+", "4a5a", "3e3d", "5e5f", "2b4b"], end: "checkmate", evidence: "legal-replay" }] }] }, { id: "challenge-02", name: "Challenge 2", capturesToHand: true, startingSides: ["b"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/9/9/4K4 b RB2G2S2N2L9P 1", lines: [{ moves: ["N*5e", "6a5b", "L*6i", "7a7b", "S*7a", "8b9b", "P*4d", "5a6a", "G*8b", "4c4d", "G*6b", "5b6b", "7a6b+", "6a6b", "B*7a", "6b5b", "G*6b", "5b4b", "S*4c"], end: "checkmate", evidence: "native-search" }, { moves: ["N*5e", "6a5b", "R*6h", "7a6b", "B*6e", "5a4b", "L*4f", "3a3b", "N*3e", "4c4d", "3e2c+", "3b2c", "4f4d", "4b3a", "4d4a+", "3a4a", "6e2a+", "L*6d", "6h4h", "4a5a", "S*4a", "5b4b", "S*5b", "4b5b", "4a5b", "5a5b", "2a4c", "5b5a", "G*5b"], end: "checkmate", evidence: "native-search" }, { moves: ["N*5e", "6a5b", "R*6h", "7a6b", "B*6e", "5a4b", "L*4f", "3a3b", "N*3e", "4c4d", "3e2c+", "3b2c", "4f4d", "4b3a", "4d4a+", "3a4a", "6e2a+", "N*4g", "5i6i", "5c5d", "L*4e", "4a5a", "G*4b", "5b4b", "4e4b+", "5a4b", "G*4c", "4b4a", "S*5b"], end: "checkmate", evidence: "native-search" }, { moves: ["N*5e", "6a5b", "R*6h", "7a6b", "B*6e", "5a4b", "L*4f", "3a3b", "N*3e", "4c4d", "3e2c+", "3b2c", "4f4d", "4b3a", "4d4a+", "3a4a", "6e2a+", "N*4g", "5i6i", "L*6d", "P*6f", "5c5d", "L*4f", "4a5a", "G*4b", "5b4b", "4f4b+", "5a4b", "2a4c", "4b3a", "S*4b"], end: "checkmate", evidence: "native-search" }] }] }, { id: "challenge-03", name: "Challenge 3", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "4k4/9/ppppppppp/9/9/9/PPPPPPPPP/9/4K4 w - 1", lines: [{ moves: ["3c3d", "5i4h", "5a6a", "4g4f", "6a7a", "4h4g", "3d3e", "4f4e", "7a8b", "4g4f", "3e3f", "4f3e", "3f3g+", "4e4d", "3g2g", "4d4c+", "8b7b", "4c5b", "P*3g", "3e4d", "5c5d", "4d5c", "3g3h+", "5b6b", "7b8b", "5c6c", "2g1g", "6b7b", "8b9b", "6c7c", "9c9d", "7b8b", "9b9c", "8b8c"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "5i4h", "5a6a", "4g4f", "6a7a", "4h4g", "3d3e", "4f4e", "7a8b", "4g4f", "3e3f", "4f3e", "3f3g+", "3e3d", "3g2g", "3d4c", "2g1g", "4c5c", "P*4f", "4e4d", "4f4g+", "4d4c+", "4g5g", "4c5b", "5g6g", "5b6b", "6g7g", "5c6c", "7g8g", "6b7b", "8b9b", "6c7c", "9c9d", "7b8b", "9b9c", "8b8c"], end: "checkmate", evidence: "recorded-replay" }] }, { sfen: "4k4/9/ppppppppp/9/9/9/PPPPPPPPP/9/4K4 b - 1", lines: [{ moves: ["5i5h", "3c3d", "5h4h", "5a6a", "4g4f", "6a7a", "4h4g", "3d3e", "4f4e", "7a8b", "4g4f", "3e3f", "4f3e", "3f3g+", "4e4d", "3g2g", "4d4c+", "8b7b", "4c5b", "P*3g", "3e4d", "5c5d", "4d5c", "3g3h+", "5b6b", "7b8b", "5c6c", "2g1g", "6b7b", "8b9b", "6c7c", "9c9d", "7b8b", "9b9c", "8b8c"], end: "checkmate", evidence: "native-search" }, { moves: ["5i5h", "3c3d", "5h4h", "5a6a", "4g4f", "6a7a", "4h4g", "3d3e", "4f4e", "7a8b", "4g4f", "3e3f", "4f3e", "3f3g+", "3e3d", "3g2g", "3d4c", "2g1g", "4c5c", "P*4f", "4e4d", "4f4g+", "4d4c+", "4g5g", "4c5b", "5g6g", "5b6b", "6g7g", "5c6c", "7g8g", "6b7b", "8b9b", "6c7c", "9c9d", "7b8b", "9b9c", "8b8c"], end: "checkmate", evidence: "native-search" }, { moves: ["5i4i", "3c3d", "4i4h", "5a6a", "4g4f", "6a7a", "4h4g", "3d3e", "4f4e", "7a8b", "4g4f", "3e3f", "4f3e", "3f3g+", "3e3d", "3g2g", "3d4c", "2g1g", "4c5c", "P*4f", "4e4d", "4f4g+", "4d4c+", "4g5g", "4c5b", "5g6g", "5b6b", "6g7g", "5c6c", "7g8g", "6b7b", "8b9b", "6c7c", "9c9d", "7b8b", "9b9c", "8b8c"], end: "checkmate", evidence: "native-search" }, { moves: ["5i4i", "3c3d", "4i3h", "5a6a", "7g7f", "6a7a", "3h2i", "7a8b", "9g9f", "7c7d", "2i2h", "9c9d", "4g4f", "4c4d", "6g6f", "6c6d", "3g3f", "1c1d", "2h2i", "1d1e", "2i2h", "2c2d", "2h1i", "5c5d", "1i2h", "5d5e", "8g8f", "8c8d", "2h3i", "8b9a", "3i2i", "9a8b", "2i1h", "8b9a", "1h1i", "9a8b", "1i2h", "8b9a", "2h3i", "9a8b", "3i2i", "8b9a", "2g2f", "9a8b", "2i2h", "8b9a", "2h3i", "9a8b", "3i2i", "8b9a", "2i2h", "9a8b", "2h3i", "8b9a", "3i3h", "9a8b", "3h2g", "8b9a", "2g1h", "9a8b", "1g1f", "1e1f", "1h2g", "1f1g+", "2g1g", "8b9a", "2f2e", "2d2e", "P*2d", "9a8b", "2d2c+", "8b7a", "2c2d", "7a6a", "2d2e", "6a5b", "2e3d", "5b4b", "3d4d", "P*4g", "P*2d", "4b3b", "4d3d", "P*2b", "4f4e", "4g4h+", "4e4d", "4h4g", "4d4c+", "3b2a", "2d2c+", "2b2c", "3d2c", "P*1f", "1g1f", "4g5g", "4c3b", "2a1a", "2c2b"], end: "checkmate", evidence: "native-search" }, { moves: ["5i4h", "3c3d", "4g4f", "5a6a", "4h4g", "4c4d", "4g3f", "6a5b", "3f2e", "5b4c", "1g1f", "4c3c", "2e2f", "5c5d", "2f1g", "5d5e", "1f1e", "3c2d", "1g2f", "1c1d", "1e1d", "2d1d", "2f1g", "1d1c", "1g2h", "2c2d", "2h2i", "6c6d", "2i2h", "6d6e", "7g7f", "7c7d", "2g2f", "8c8d", "2h2i", "8d8e", "2i2h", "9c9d", "2h2g", "9d9e", "2g1h", "1c2b", "1h2h", "2b2a", "3g3f", "2a1a", "4f4e", "4d4e", "P*4d", "4e4f", "2h3g", "4f4g+", "3g4g", "P*1f", "4d4c+", "1f1g+", "4c3c", "1g2g", "3c3d", "P*3g", "3d2d", "3g3h+", "2d2c", "3h3g", "4g5h", "2g3h", "P*1c", "1a2a", "3f3e", "3h4h", "5h6h", "3g4g", "3e3d", "4h5h", "6h7g", "2a3a", "3d3c+", "3a4a", "P*4d", "4a5b", "4d4c+", "5b6a", "8g8f", "8e8f", "7g8f", "5h6h", "8f9e", "6h6g", "4c5c", "4g5g", "P*6d", "6g6f", "6d6c+", "6a7a", "6c7c", "6f7f", "7c7d", "P*8f", "7d7c", "8f8g+", "5c6b", "7a8a", "6b7b", "8a9b", "7b8b", "9b9c", "7c8c"], end: "checkmate", evidence: "native-search" }] }] }, { id: "challenge-04", name: "Challenge 4", capturesToHand: false, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/9/ppppppppp/9/9/9/PPPPPPPPP/9/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "8i7g", "5a6b", "7g8e", "8c8d", "8e7c+", "6b7c", "4i5h", "7c6d", "5g5f", "6d6e", "6g6f", "6e7f", "5h5g", "7f8g", "7i7h", "8g8h", "5i6h", "8h9i", "6i7i", "9i9h", "6h7g", "9h9g", "7h8g", "8a7c", "7i8h"], end: "checkmate", evidence: "native-search" }, { moves: ["8g8f", "3c3d", "7i7h", "5a6b", "7h8g", "3a3b", "8f8e", "9c9d", "9g9f", "2a3c", "8g8f", "4a5b", "9f9e", "9d9e", "9i9e", "9a9e", "8f9e", "7a7b", "8e8d", "8c8d", "9e8d", "6b7a", "7g7f", "4c4d", "8i7g", "3b4c", "7g8e", "7a8b", "4i5h", "7b8c", "8d8c+", "8b8c", "6i7h", "8c7d", "7h7g", "7d8e", "7g6f", "8e8f", "6f7e", "8f7g", "5h6h", "7g8h", "3i4h", "4c5d", "6g6f", "5b4c", "5i6i", "6a7b", "6h7h", "8h9i", "6i7i", "8a9c", "7h8h", "3c4e", "8h8i"], end: "checkmate", evidence: "recorded-replay" }] }, { sfen: "lnsgkgsnl/9/ppppppppp/9/9/9/PPPPPPPPP/9/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "5a6b", "8i7g", "3a3b", "7g8e", "8c8d", "8e7c+", "6b7c", "4i5h", "7c6d", "5g5f", "6d6e", "6g6f", "6e7f", "5h5g", "7f8g", "7i7h", "8g8h", "5i6h", "8h9i", "6i7i", "9i9h", "6h7g", "9h9g", "7h8g", "8a7c", "7i8h"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "5a6b", "8i7g", "3a3b", "7g8e", "8c8d", "8e7c+", "6b7c", "4i5h", "7c6d", "5g5f", "6d6e", "6g6f", "6e7f", "7i6h", "7f8g", "5h6g", "8g8h", "6g7g", "8h9i", "7g8g", "9i9h", "6i7h", "8a7c", "8g8h", "9h9i", "7h7i", "7c8e", "7i8i"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "8g8f", "5a6b", "7i7h", "3a3b", "7h8g", "4a5b", "8f8e", "9c9d", "9g9f", "2a3c", "8g8f", "7a7b", "9f9e", "9d9e", "9i9e", "9a9e", "8f9e", "6b7a", "8e8d", "8c8d", "9e8d", "4c4d", "7g7f", "3b4c", "8i7g", "7a8b", "7g8e", "7b8c", "8d8c+", "8b8c", "6i7h", "8c7d", "4i5h", "7d8e", "7h7g", "4c5d", "7g6f", "8e8f", "3i4h", "8f7g", "6f7e", "6a7b", "5h6h", "7g8h", "6g6f", "7c7d", "5i6i", "7d7e", "6h7h", "8h9i", "6i7i", "7e7f", "7h8h", "8a9c", "8h8i"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "9g9f", "5a6b", "7i8h", "3a3b", "3i4h", "4a5b", "9f9e", "7a7b", "3g3f", "6b7a", "6i6h", "7a8b", "7g7f", "4c4d", "7f7e", "3b4c", "8h7g", "4d4e", "7g8f", "8c8d", "4h3g", "7b8c", "8f7g", "2a3c", "7g6f", "7c7d", "7e7d", "8c7d", "6f7g", "7d8c", "7g7f", "6a7b", "7f7e", "5b6b", "5g5f", "4c5b", "6h7g", "5b6a", "7g7f", "7b7c", "7f6e", "6a5b", "5f5e", "5b6a", "6g6f", "6b7b", "5e5d", "5c5d", "6e5d", "7b6b", "5d4d", "3c2e", "3g2f", "2c2d", "4d3d", "6a7b", "3d2d", "2e1g", "2i1g", "4e4f", "4g4f", "8d8e", "3f3e", "8e8f", "7e8f", "8b7a", "1g2e", "7b6a", "2e3c+", "6c6d", "3e3d", "6d6e", "6f6e", "6b5b", "3c2b", "7c7b", "3d3c+", "7a6b", "2b1a", "6b5c", "1i1c+", "8c7d", "2d3d", "6a6b", "4f4e", "5c5d", "4e4d", "5b6c", "4d4c+", "5d6e", "4i5h", "6e7f", "8f7g", "7f8g", "5h6h", "8a7c", "5i6i", "9a9b", "6h7h"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7i8h", "5a6b", "3i4h", "3a3b", "8h7i", "4a5b", "6i5h", "7a7b", "5i6i", "6b7a", "5h6h", "7a8b", "6i7h", "4c4d", "4i5h", "3b4c", "5h5i", "4d4e", "7h8h", "8c8d", "7i7h", "7b8c", "7h6i", "6a7b", "6i7h", "5b6b", "7h6i", "2a3c", "6i7h", "4c5b", "7h6i", "5b6a", "5i4i", "7c7d", "6i7h", "7b7c", "4i5h", "6a7b", "2g2f", "7d7e", "1g1f", "8d8e", "7h6i", "9c9d", "6i7h", "9d9e", "7h6i", "5c5d", "6i7h", "5d5e", "7h6i", "8c9b", "9g9f", "9e9f", "9i9f", "9b8c", "9f9a+", "8b9a", "6i7h", "6b6a", "8h7i", "6a7a", "7h6i", "8c9b", "6i7h", "7c8c", "6g6f", "8c8b", "6h6g", "2c2d", "5g5f", "5e5f", "6g5f", "1c1d", "5f5e", "2d2e", "2f2e", "3c2e", "5e4e", "6c6d", "4e3d", "7a6a", "3d3e", "2e3g", "2i3g", "6a5b", "3e4d", "7e7f", "7g7f", "7b7c", "3g4e", "7c6b", "4e3c+", "5b6c", "3c2b", "6b7a", "2b1a", "6c6b", "1f1e", "8b7b", "1e1d", "7b8b", "1d1c+", "6d6e", "1c2b", "6e6f", "1i1c+", "7a7b", "4h5g", "6f6g+", "7h6g", "6b5b", "4g4f", "5b6b", "4f4e", "6b5b", "8i7g", "5b6b", "7g6e", "6b6a", "6e5c+", "6a7a", "4d5d", "9b8c", "4e4d", "8c9b", "7i7h", "8b7c", "4d4c+", "7a8b", "1a2a", "9b8c", "6g6f", "8b9b", "7f7e", "9b8b", "6f6e", "7c8d", "5g6f", "8d9d", "5h5g", "9d9c", "2b2c", "8b7c", "1c1d", "8c9b", "2a2b", "9c8c", "5c6b", "8c8b", "4c5c", "7b8c", "2c2d", "7c8d", "2d3d", "8d9e", "7h7g", "9e9f", "1d1e", "8e8f", "8g8f", "8c9d", "7e7d", "9d9e", "6f7e", "9f9g", "8f8e", "9e9f", "8e8d", "9f8g+", "7g7f", "9g9f", "7f8e", "8g9g", "6e6d", "8a9c", "8e9d", "9g8g", "7d7c+"], end: "resignation", evidence: "native-search" }] }] }, { id: "challenge-05", name: "Challenge 5", capturesToHand: true, startingSides: ["b"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PP1PPPP1P/1B5R1/LNSGKGSNL b 2P 1", lines: [{ moves: ["P*2d", "3c3d", "2d2c+", "2b4d", "P*2b", "2a3c", "8h4d", "4c4d", "2c3c", "B*5e", "N*4c", "5a5b", "4c3a+", "4a3a", "2b2a+", "5e9i+", "2a3a", "9i8i", "2h2b+", "5b5a", "G*4a"], end: "checkmate", evidence: "recorded-replay" }, { moves: ["2h2c+", "8c8d", "3i4h", "8d8e", "6i7h", "8e8f", "8g8f", "8b8f", "2c2e", "P*8g", "8h7g", "8f7f", "P*2c", "8g8h+", "7g8h", "4a3b", "2c2b", "3a2b", "B*8g", "7f7d", "8g4c+", "7d7h+", "7i7h", "3b4c", "2e2b", "B*8f", "8i7g", "G*1b", "2b2a", "5a5b", "R*4f", "8f7g+", "8h7g", "P*4b", "4f4c", "4b4c", "2a3b", "R*4b", "B*4a", "5b5a", "3b4b", "5a4b", "R*3b", "4b5a", "G*5b", "6a5b", "4a5b+"], end: "checkmate", evidence: "native-search" }] }] }, { id: "challenge-06", name: "Challenge 6", capturesToHand: true, startingSides: ["b"], starts: [{ sfen: "kslrbnn2/gg7/slppppppp/pp7/9/9/9/9/4K4 b RB2G2S2N2L9P 1", lines: [{ moves: ["S*5b", "8a7b", "R*1a", "5a4b", "5b6a+", "7b6a", "R*1b", "4b5a", "1a3a+", "4c4d", "3a4a", "S*4b", "P*4c", "6a7b", "4c4b+", "5a4b", "1b4b+", "8b8a", "P*6b", "3c3d", "6b6a+", "9a8b", "N*7d", "7c7d", "B*7c", "8b7c", "4b6b", "7c8b", "B*7c"], end: "checkmate", evidence: "native-search" }, { moves: ["S*5b", "8a7b", "R*1a", "5a4b", "5b6a+", "7b6a", "R*1b", "4b5a", "1a3a+", "4c4d", "3a4a", "S*4b", "P*4c", "6a7b", "4c4b+", "5a4b", "1b4b+", "8b8a", "P*6b", "3c3d", "6b6a+", "9a8b", "6a7a", "8a7a", "4a7a", "8b7a", "G*6b", "7a8b", "6b7b", "8b9a", "4b5a", "R*6a", "5a6a"], end: "checkmate", evidence: "recorded-replay" }] }] }, { id: "challenge-07", name: "Challenge 7", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "4k4/9/9/9/9/9/9/9/4K4 w RB9Prb9p 1", lines: [{ moves: ["R*1i", "5i6h", "1i1g+", "B*3c", "5a4a", "R*4b", "4a3a", "4b2b+", "3a4a", "3c4b+"], end: "checkmate", evidence: "recorded-replay" }, { moves: ["R*1i", "5i6h", "1i1g+", "B*3c", "5a6a"], end: "unverified", evidence: "observed-reply" }] }, { sfen: "4k4/9/9/9/9/9/9/9/4K4 b RB9Prb9p 1", lines: [{ moves: ["B*3c", "5a6a", "3c4d+", "R*2i", "5i6h", "2i4i", "R*4a", "6a5b", "4a4c+"], end: "resignation", evidence: "native-search" }, { moves: ["R*5d", "P*5b", "P*5c", "B*4c", "5c5b+", "4c5b", "5d5c+", "P*1g", "B*7c"], end: "resignation", evidence: "native-search" }] }] }, { id: "challenge-08", name: "Challenge 8", capturesToHand: true, startingSides: ["w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/p1pppp1pp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w 2p 1", lines: [{ moves: ["8b8g+", "7g7f", "8g6g", "2h6h", "6g5g", "6i5h", "5g5d", "8h2b+", "3a2b", "B*3f", "5d8d", "3f6c+", "8d8i", "6c4a", "5a4a", "6h6a+", "4a3b", "G*3d", "8i7i", "5i4h", "B*8b", "6a5b", "S*4b", "3d4c", "3b3a", "G*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["8b8g+", "7g7f", "8g6g", "2h6h", "6g5g", "6i5h", "5g5d", "8h2b+", "3a2b", "B*3f", "5d8d", "3f6c+", "8d8i", "6c4a", "5a4a", "6h6a+", "4a3b", "G*3d", "8i7i", "5i4h", "S*8b", "6a5b", "B*4b", "3d4c", "3b3a", "G*3b"], end: "checkmate", evidence: "recorded-replay" }] }] }, { id: "challenge-09", name: "Challenge 9", capturesToHand: true, startingSides: ["b"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/4K4 b - 1", lines: [{ moves: ["2g2f", "3c3d", "5i6h", "2b5e", "2h3h", "5e4d", "1g1f", "5a4b", "6h7i", "4d2f", "7g7f", "4c4d", "3h2h", "2f3e", "2h2c+", "3e5g+", "7i7h", "P*2b", "2c2i", "4b4c", "2i5i", "5g3e", "4g4f", "3e4f", "5i4i", "4d4e", "4i4f", "4e4f", "P*4d", "4c3c", "B*4c", "R*5h", "7h8i", "5h5i+", "8i9h", "3c2c", "4c2a+", "1c1d", "4d4c+", "5i5h", "N*3f", "1a1b", "2a3a", "5h8h", "9h8h", "B*5e", "6g6f", "2c1c", "S*2d"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "5i6h", "2b5e", "2h3h", "5e4d", "1g1f", "5a4b", "6h7i", "4d2f", "7g7f", "4c4d", "3h2h", "2f3e", "2h2c+", "3e5g+", "7i7h", "P*2b", "2c2i", "4b4c", "2i5i", "5g3e", "4g4f", "3e4f", "5i4i", "4d4e", "4i4f", "4e4f", "P*4d", "4c3c", "B*4c", "R*5h", "7h8i", "5h5i+", "8i9h", "3c2c", "4c2a+", "1c1d", "4d4c+", "5i5h", "2a1a", "4f4g+", "L*2i", "2c1c", "4c3c", "4g3g", "2i2c+", "2b2c", "3c3d", "5h6g", "N*2e"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "5g5f", "3a4b", "2f2e", "2b4d", "2h2g", "4b3c", "4g4f", "4a3b", "3g3f", "5c5d", "5i6h", "4d5c", "7g7f", "5c6d", "2g4g", "1c1d", "6g6f", "6d4b", "6f6e", "3b3a", "4f4e", "6c6d", "5f5e", "6d6e", "3f3e", "3d3e", "5e5d", "3e3f", "P*3d", "3c2b", "4e4d", "4c4d", "8h4d", "7a6b", "P*6c", "4b9g+", "6c6b+", "6a6b", "S*7a", "8b7b", "7a6b+", "7b6b", "5d5c+", "S*7i", "6h6i", "P*4f", "5c6b", "5a4b", "R*5b", "4b4c", "4g4f"], end: "resignation", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "5g5f", "3a4b", "2f2e", "2b4d", "2h2g", "4b3c", "4g4f", "4a3b", "3g3f", "5c5d", "5i6h", "4d5c", "7g7f", "5c6d", "2g4g", "1c1d", "6g6f", "6d4b", "6f6e", "3b3a", "4f4e", "6c6d", "5f5e", "6d6e", "3f3e", "3d3e", "5e5d", "3e3f", "P*3d", "3c2b", "4e4d", "4c4d", "8h4d", "7a6b", "P*6c", "4b9g+", "6c6b+", "6a6b", "S*7a", "8b7b", "7a6b+", "7b6b", "5d5c+", "S*7i", "6h5h", "6b7b", "G*6b", "7b6b", "5c6b", "5a4b", "R*5b", "4b4a", "6b5a"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "5g5f", "3a4b", "2f2e", "2b4d", "2h2g", "4b3c", "4g4f", "4a3b", "3g3f", "5c5d", "5i6h", "4d5c", "7g7f", "5c6d", "2g4g", "1c1d", "6g6f", "6d4b", "6f6e", "3b3a", "4f4e", "6c6d", "5f5e", "6d6e", "3f3e", "3d3e", "5e5d", "3e3f", "P*3d", "3c2b", "4e4d", "4c4d", "8h4d", "7a6b", "P*6c", "4b9g+", "6c6b+", "6a6b", "S*7a", "8b7b", "7a6b+", "7b6b", "5d5c+", "S*7i", "6h5h", "6b7b", "G*6b", "7b6b", "5c6b", "5a4b", "4d3c+", "4b5c", "R*6c", "5c5d", "6c4c+", "5d6d", "4c4d", "P*5d", "4d5d", "6d5d", "4g4c+", "5d6d", "4c6c"], end: "checkmate", evidence: "recorded-replay" }] }] }, { id: "challenge-10", name: "Challenge 10", capturesToHand: true, startingSides: ["b"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/9/4K4 b 2N 1", lines: [{ moves: ["5i6h", "3c3d", "6h7h", "2b4d", "2g2f", "4d2f", "N*2i", "2a3c", "4g4f", "3c2e", "N*3h", "2f4d", "7h8h", "2e1g+", "4f4e", "1g2h", "4e4d", "2h3h", "4d4c+", "P*4b", "4c4d", "3h2i", "B*3c", "N*2b", "4d5c", "P*5b", "5c6c", "N*4e", "3c6f+", "2i1i", "6f5f", "4e3g", "5f5e", "3g2i+", "6c7c", "8b9b", "5e1i", "2i1i", "N*6c"], end: "checkmate", evidence: "native-search" }, { moves: ["5i6h", "3c3d", "6h7h", "2b4d", "2g2f", "4d2f", "N*2i", "2a3c", "4g4f", "3c2e", "7h8h", "2e3g", "N*3h", "2f1e", "1g1f", "3g4i+", "1f1e", "4i3i", "1e1d", "3i3h", "B*3c", "5a6b", "3c1a+", "3h2i", "1d1c+", "P*1h", "1c2b", "3a4b", "2b2c", "N*7e", "1a6f", "7c7d", "P*3c", "6c6d", "3c3b+", "6d6e", "6f6e", "8a7c", "6e2i", "1h1i+", "2i7d", "7e8g+", "8h8g", "4a5a", "L*6d", "6b7b", "7d6c"], end: "checkmate", evidence: "native-search" }, { moves: ["5i6h", "3c3d", "6h7h", "2b4d", "2g2f", "4d2f", "N*2i", "2a3c", "4g4f", "3c2e", "N*3h", "2f4d", "7h8h", "2e1g+", "4f4e", "1g2h", "4e4d", "2h3h", "4d4c+", "P*4b", "B*3c", "3h2i", "4c5c", "1a1b", "3c4d+", "P*5h", "4d3d", "3a3b", "P*2d", "N*3a", "2d2c", "3b2c", "3d5f", "2i3i", "P*2b", "3i4i", "2b2a+", "N*6d", "5f4e", "P*3d", "2a2b", "2c2d", "4e6c", "6d7f", "7g7f", "7a7b", "6c4a", "5a4a", "G*3b", "4a5a", "3b4b"], end: "checkmate", evidence: "native-search" }, { moves: ["5i6h", "3c3d", "6h7h", "2b4d", "2g2f", "4d2f", "N*2i", "2a3c", "4g4f", "3c2e", "7h8h", "2e3g", "N*3h", "2f1e", "1g1f", "3g4i+", "1f1e", "4i3i", "3h2f", "3i2i", "B*3c", "5a5b", "3c1a+", "4a3b", "L*3c", "3a2b", "1a2a", "3b3c", "2f1d", "1c1d", "2a2b", "5b4b", "S*3a", "4b4a", "2b3c", "4a3a", "3c4c", "8b5b", "P*3c", "3a4a", "3c3b+", "4a5a", "G*4a", "5a6b", "3b4b", "L*5d", "4b5b", "6a5b", "4c5b", "6b5b", "R*4b", "5b6a", "G*5a"], end: "checkmate", evidence: "native-search" }, { moves: ["5i6h", "3c3d", "6h7h", "2b4d", "2g2f", "4d2f", "N*2i", "2a3c", "4g4f", "3c2e", "7h8h", "2e3g", "N*3h", "2f1e", "1g1f", "3g4i+", "1f1e", "4i3i", "3h2f", "3i2i", "B*3c", "5a5b", "3c1a+", "4a3b", "L*3c", "3a2b", "1a2a", "3b3c", "2a2b", "3c2d", "2b3c", "6a5a", "2f3d", "P*3b", "3c5e", "L*5d", "5e4e", "3b3c", "3d2b+", "5b6a", "P*3b", "5d5g+", "4e6c", "P*6h", "S*7h", "5g5h", "6c3f", "5h5i", "P*2e", "2d3d", "2b2c", "6h6i+", "7h6i", "5i6i", "3f6i", "5a4a", "L*6f", "6a5b", "2c2b", "P*2a", "3b3a+", "N*5g", "6i3f", "7a7b", "3f7b", "8b7b", "S*6a", "5b5a", "3a4a", "5a4a", "G*3a", "4a5a", "P*5b", "7b5b", "6a5b", "5a5b", "R*7b", "5b5a", "7b6b+"], end: "checkmate", evidence: "native-search" }, { moves: ["5i6h", "3c3d", "6h7h", "2b4d", "N*2i", "4d3e", "N*6i", "3a3b", "6g6f", "6c6d", "7h6g", "8b6b", "6g7f", "8c8d", "1g1f", "1c1d", "8g8f", "1d1e", "1f1e", "1a1e", "3g3f", "3e4d", "5g5f", "1e1h+", "2i3g", "4d1g+", "6i5g", "4c4d", "P*1c", "2a1c", "7f8g", "3d3e", "3f3e", "P*1d", "P*1e", "1d1e", "4g4f", "1g3e", "5g4e", "6b5b", "8f8e", "P*3f", "4e5c+", "5b5c", "P*1d", "5c5f", "1d1c+", "N*7e", "8g7f", "3e1c", "N*6c", "5a6b", "6c7a+", "6b7a", "7f7e", "5f5e", "7e7f", "3f3g+", "N*8c", "7a8b", "8e8d", "6a7b", "8c9a+", "8b9a", "P*5f", "5e5f", "S*8c", "7b8b", "8c8b+", "9a8b", "L*8c", "8b7a", "8c8a+", "7a8a", "8d8c+", "S*6e", "7f8f", "5f6f", "N*7f", "N*7d", "8f9e", "9c9d", "9e8d", "N*7b", "8d7c", "N*6a", "7c6c", "6e5d", "6c6b", "4a5a", "6b5a", "1c2d", "5a6b", "2d5a", "6b5a", "P*8b", "G*9b", "8a7a", "9b8b"], end: "checkmate", evidence: "recorded-replay" }, { moves: ["5i6h", "3c3d", "6h7h", "2b4d", "N*2i", "4d3e", "N*6i", "3a3b", "6g6f", "6c6d", "7h6g", "8b6b", "6g7f", "8c8d", "1g1f", "1c1d", "8g8f", "1d1e", "1f1e", "1a1e", "3g3f", "3e4d", "5g5f", "1e1h+", "2i3g", "4d1g+", "6i5g", "4c4d", "P*1c", "2a1c", "7f8g", "1g2g"], end: "unverified", evidence: "observed-reply" }] }] }, { id: "challenge-11", name: "Final Challenge", capturesToHand: true, startingSides: ["b"], starts: [{ sfen: "4k4/9/9/9/9/9/9/9/4K4 b 9Prb2g2s2n2l9p 1", lines: [{ moves: ["5i6h", "5a6b", "6h5g", "R*1g", "5g6f", "P*1h", "6f5e", "1h1i+", "P*8d", "1g5g", "P*5f", "5g4g+", "8d8c+", "4g8g", "P*8d", "P*1g", "P*4d", "8g6g", "4d4c+", "6g4g", "P*4d", "P*4e", "P*9d", "P*3f", "9d9c+", "3f3g+", "P*3d", "P*7f", "3d3c+", "7f7g+", "P*7b", "1g1h+", "7b7a+", "4g4f", "5e6e", "6b6c", "P*6d", "6c6b", "8c7b", "6b5a", "3c4b"], end: "checkmate", evidence: "native-search" }, { moves: ["5i6h", "5a6b", "6h5g", "R*1g", "5g6f", "P*1h", "6f5e", "1h1i+", "P*8d", "1g5g", "P*5f", "5g4g+", "8d8c+", "4g8g", "P*8d", "P*1g", "P*4d", "8g6g", "4d4c+", "6g4g", "P*4d", "P*4e", "P*9d", "P*3f", "9d9c+", "3f3g+", "P*3d", "P*7f", "3d3c+", "7f7g+", "P*7d", "P*7b", "8c7b", "6b7b", "8d8c+", "7b6a", "P*6b", "6a6b", "7d7c+", "6b5a", "3c4b", "5a6a", "7c7b"], end: "checkmate", evidence: "recorded-replay" }] }] }], opponents: [{ id: "ranked-00", name: "Nukesaku", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2g2f", "4c4d", "2f2e", "3c3d", "2e2d", "2c2d", "2h2d", "3d3e", "2d2c", "4a5b", "2c2f+", "5a4b", "P*2d", "4b3b", "2d2c+"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "4c4d", "B*4c", "4a3b", "4c3d+", "8b4b", "4i3h", "3a2b", "3d5f", "7a7b", "8h7g", "2b3c", "5i4i", "6a5b", "3g3f", "4d4e", "2i3g", "3c3d", "7g6f", "1c1d", "4i5i", "1d1e", "2g2f", "5a4a", "4g4f", "2a3c", "6h4h", "3d4c", "4f4e", "4a3a", "6f5e", "3a2b", "4e4d", "4c5d", "5e5d", "5c5d", "3g4e", "3c4e", "5f4e", "5b5c", "N*3d", "2b2a", "3d4b+", "3b4b", "4d4c+", "5c4c", "4e2c", "7b6a", "S*2b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "4c4d", "B*4c", "4a3b", "4c3d+", "8b4b", "4i3h", "3a2b", "3d5f", "7a7b", "8h7g", "2b3c", "5i4i", "6a5b", "3g3f", "4d4e", "2i3g", "3c3d", "7g6f", "1c1d", "4i5i", "1d1e", "2g2f", "9c9d", "4g4f", "2a3c", "8i7g", "9d9e", "6h4h", "3d4c", "4f4e", "5a4a", "4e4d", "4c4d", "P*4e", "4d4e", "3g4e", "4b4e", "5f4e", "3c4e", "4h4e", "4a3a", "R*4a", "3a2b", "N*3d", "2b1b", "4e1e", "P*1c", "S*2a"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "4c4d", "B*4c", "8b3b", "4i3h", "3a2b", "8h7g", "3b3a", "4c6e+", "7a7b", "6i7i", "4a3b", "7g6f", "2b3c", "4g4f", "6a5b", "8i7g", "5a4b", "7i6i", "3d3e", "2g2f", "5b4c", "1g1f", "1c1d", "2i1g", "5c5d", "5g5f", "8c8d", "5f5e", "5d5e", "1g2e", "3c2b", "6h5h", "5e5f", "6f5e", "5f5g+", "5h5g", "7b6a", "6e6f", "4d4e", "5e5d", "4c5d", "5g5d", "4e4f", "G*5c", "4b4a", "P*4b", "4a5a", "6f2b", "3b2b", "S*5b", "6a5b", "5c5b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "4c4d", "B*4c", "4a3b", "4c3d+", "8b4b", "4i3h", "3a2b", "3d5f", "7a7b", "8h7g", "2b3c", "5i4i", "6a5b", "3g3f", "4d4e", "2i3g", "3c3d", "7g6f", "1c1d", "4i5i", "1d1e", "2g2f", "5a4a", "4g4f", "2a3c", "6h4h", "B*5d", "4f4e", "5d7f", "6i7h", "3d4c", "7h7g", "7f5d", "6f5e", "7b6a", "5e5d", "5c5d", "B*8f", "5b5a", "8f4b+", "4a4b", "4e4d", "4c5b", "5f3d", "5a4a", "R*8b", "S*7b", "5i6i", "5d5e", "3g2e", "3c2e", "3d2e", "4b3c", "N*5c", "5b5c", "4d4c+", "3b4c", "4h4c+"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["4c4d", "7g7f", "3c3d", "7f7e", "4a3b", "2h7h", "6a5b", "7e7d", "7c7d", "7h7d", "7a7b", "7d4d", "2b4d", "8h4d", "3a2b", "B*5e", "8b9b", "4d2b+", "3b2b", "5e2b+", "R*4a", "2b1a", "5a4b", "L*4f", "P*4c", "1a2b", "2c2d", "S*3b", "2a3c", "3b4a+"], end: "resignation", evidence: "native-search" }, { moves: ["4c4d", "7g7f", "3c3d", "7i6h", "4a3b", "4i5h", "6a5b", "3i4h", "5a4b", "5i4i", "3d3e", "2h3h", "4d4e", "8h7g", "2b7g+", "6h7g", "3a2b", "3g3f", "3e3f", "3h3f", "2b3c", "P*3d", "3c2b", "2i3g", "7a6b", "3g4e", "5b4c", "B*6a", "1c1d", "6a4c+", "3b4c", "G*3c", "2b3c", "4e3c+", "2a3c", "3d3c+", "4c3c", "P*3d", "3c3b", "3d3c+", "3b3c", "S*2b", "3c3b", "2b1a", "1d1e", "N*4d", "3b3a", "3f3a+", "4b3a", "G*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["4c4d", "7g7f", "3c3d", "7i6h", "4a3b", "4i5h", "6a5b", "3i4h", "5a4b", "5i4i", "3d3e", "2h3h", "4d4e", "8h7g", "2b7g+", "6h7g", "3a2b", "3g3f", "3e3f", "3h3f", "2b3c", "P*3d", "3c2b", "2i3g", "B*5d", "5g5f", "7a6b", "5f5e", "5d6e", "3g4e", "1c1d", "6g6f", "6e4c", "B*4d", "1d1e", "4h5g", "5c5d", "1g1f", "1e1f", "4d2b", "3b2b", "S*3c", "2a3c", "3d3c+", "2b3c", "4e3c+", "4b4a", "3c4c", "5b4c", "B*3b", "4a4b", "3b2c+", "1f1g+", "3f3b+", "4b5c", "N*6e", "5c4d", "G*4e"], end: "checkmate", evidence: "native-search" }] }], rank: "10th Kyu", profile: { id: 6, depth: 1, variant: 0, resignation: 1, randomThreshold: 15 } }, { id: "ranked-01", name: "Kantaro", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "7a6b", "4i3h", "5a4b", "3i4h", "4c4d", "6i5h", "7c7d", "3g3f", "6c6d", "6g6f", "4d4e", "6f6e", "6d6e", "8h2b+", "3a2b", "B*5e"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "8c8d", "6i6h", "3d3e", "4i5h", "7c7d", "4g4f", "9c9d", "2h4h", "2c2d", "4f4e", "9d9e", "8h2b+", "3a2b", "B*6e", "6a5b", "4e4d", "2d2e", "4d4c+", "5b6b", "4c3b"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "8c8d", "2h6h", "7a6b", "4i5h", "5a4b", "3g3f", "4c4d", "1g1f", "6c6d", "6g6f", "5c5d", "6f6e", "6d6e", "6h6e", "7c7d", "7f7e", "8b7b", "6e6d", "7d7e", "6d5d", "6b5c", "5d8d", "6a7a", "8d8c+", "7e7f", "7i6h", "1c1d", "P*7d", "9c9d", "6h6g", "7f7g", "8i7g", "9d9e", "7g6e", "5c6b", "P*6c", "6b5a", "8h5e", "7b9b", "6e5c+", "4b5c", "6c6b+", "5c6b", "7d7c+", "6b5c", "7c8b"], end: "resignation", evidence: "native-search" }] }], rank: "10th Kyu", profile: { id: 8, depth: 1, variant: 2, resignation: 1, randomThreshold: 15 } }, { id: "ranked-02", name: "Ofu", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "8b5b", "8h7g", "7a7b", "B*8b", "9a9b", "8b9a+", "5a6b", "4i3h", "3a4b", "9a9b", "3d3e", "7g6f", "4a3b", "L*8f", "8c8d", "8i7g", "B*9e", "5i4i", "6b7a", "9g9f", "9e8f", "8g8f", "4b5a", "B*9a", "5a6b", "9a8b+"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "8b5b", "8h7g", "7a7b", "B*8b", "9a9b", "8b9a+", "5a6b", "4i3h", "3a4b", "9a9b", "3d3e", "7g6f", "4a3b", "L*8f", "8c8d", "8i7g", "B*9e", "9g9f", "9e8f", "8g8f", "6b7a", "8f8e", "8d8e", "7g8e", "9c9d", "B*4a", "4b5a", "P*8c", "5a6b", "8c8b+"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "8b5b", "B*6e", "7a7b", "6e4c+", "4a3b", "4c3d", "5b4b", "4i5h", "5a6b", "3d3e", "1c1d", "8h7g", "1d1e", "6i7h", "6c6d", "5i6i", "6d6e", "6g6f", "6e6f", "6h6f", "6b5b", "P*6c", "7b6c", "P*6d", "6c7b", "3e3d", "5b6b", "6d6c+", "7b6c", "3d6a", "6b6a", "6f6c+", "4b6b", "G*5b", "6a7a", "6c6b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "8b5b", "B*6e", "7a7b", "6e4c+", "4a3b", "4c3d", "5b4b", "2h4h", "5a6b", "4i5h", "1c1d", "6i6h", "1d1e", "8h7g", "5c5d", "3d3e", "6b5a", "4g4f", "5d5e", "5i6i", "9c9d", "4f4e", "9d9e", "6i7h", "6c6d", "7g6f", "4b5b", "4e4d", "5e5f", "4d4c+", "5b5d", "4c3b", "3a3b", "G*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "8b5b", "B*6e", "7a7b", "6e4c+", "4a3b", "4c3d", "5b4b", "2h4h", "5a6b", "4i5h", "1c1d", "6i6h", "1d1e", "8h7g", "5c5d", "3d3e", "6b5a", "4g4f", "5d5e", "4f4e", "9c9d", "3e5c", "4b4a", "5c5d", "5a6b", "7f7e", "4a5a", "5d4d", "6b5b", "4d1a", "3a2b", "L*5d", "5b6b", "5d5a+", "2b1a", "5a6a", "6b6a", "R*4a", "6a6b", "4a2a+"], end: "resignation", evidence: "native-search" }] }], rank: "9th Kyu", profile: { id: 4, depth: 1, variant: 1, resignation: 2, randomThreshold: 10 } }, { id: "ranked-03", name: "Torachiyo", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "7f7e", "4c4d", "2h7h", "8b4b", "7e7d", "5a6b", "7d7c+", "8a7c", "P*7d", "7c6e", "7d7c+", "6b5a", "7c6c", "6e5g+", "6i5h", "5g5f", "P*5g"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "8b4b", "6h4h", "5a6b", "7i7h", "6b7b", "5i6h", "7b8b", "6h7i", "9a9b", "8i7g", "8b9a", "7i8i", "7a8b", "6g6f", "3d3e", "7h6g", "4a5a", "9g9f", "6a7a", "1g1f", "5a6a", "8h9g", "4b5b", "4f4e", "4d4e", "4h4e", "3a4b", "3i4h", "4b5a", "4e4a+", "2a3c", "4a4d", "5a6b", "P*4b", "6a7b", "4b4a+", "1c1d", "4a4b"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7f7e", "8b4b", "2h7h", "5a6b", "7e7d", "6b7b", "7d7c+", "8a7c", "P*7d", "7c6e", "7d7c+", "7b8a", "7i6h", "3d3e", "7c6c", "5c5d", "7h7e", "P*6d", "6c6d"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "6b7b", "6h7g", "7b8b", "4g4f", "9a9b", "5i6i", "8b9a", "9g9f", "7a8b", "4i5i", "3d3e", "6i7i", "4a5a", "8h9g", "5a6b", "4h4g", "6a7a", "9g7e", "2c2d", "1g1f", "2d2e", "9f9e", "1c1d", "7e6f", "6b7b", "5g5f", "5c5d", "6f7e", "4b4a", "7e5c+", "4a5a", "5c4c", "2a1c", "4f4e", "4d4e", "4g4e", "5d5e", "5f5e", "5a5e", "4e5e", "2b5e", "R*5a", "5e4f", "7i8h", "4f6d", "P*5c", "3a2b", "5a2a+", "6d5e", "7g6f", "5e3c", "5c5b+", "R*8e", "8i7g", "8e8d", "4c3b", "8d2d", "5b5c", "6c6d", "5c4c"], end: "resignation", evidence: "native-search" }] }], rank: "9th Kyu", profile: { id: 11, depth: 1, variant: 2, resignation: 1, randomThreshold: 13 } }, { id: "ranked-04", name: "Tarosuke", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "7a6b", "B*5f", "5a4b", "8h7g", "4b3c", "1g1f", "6a5b", "1f1e", "3d3e", "2i1g", "3c3b", "6h4h", "3b2b", "1g2e", "3a4b", "2e1c+", "1a1c", "1e1d", "1c1d", "1i1d", "4b3c", "1d1a+", "2b1a", "5f2c+", "5b4b", "L*1b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "7a6b", "B*5f", "5a4b", "8h7g", "4b3c", "1g1f", "6a5b", "1f1e", "3d3e", "2i1g", "3c3b", "6h4h", "3b2b", "1g2e", "3a4b", "2e1c+", "1a1c", "1e1d", "1c1d", "1i1d", "4b3c", "4h1h", "P*1c", "1d1c+", "2a1c", "P*1d", "1c2e", "1d1c+", "2b1a", "1c1b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "7a6b", "B*5f", "5a4b", "8h7g", "4b3c", "1g1f", "6a5b", "3g3f", "1c1d", "3f3e", "3d3e", "6h3h", "3c2d", "3h3e", "2d3e", "5f2c", "3a3b", "2c3b+", "4a3b", "S*4a", "3b4b", "4a5b", "4b5b", "3i4h", "2a3c", "4h3g", "1a1c", "3g3f", "3e3f", "1f1e", "3f4g", "1e1d", "1c1d", "P*3d", "1d1i+", "3d3c+", "1i2i", "5i6h", "R*4f", "P*4h", "4g3g", "G*4g", "4f4g+", "4h4g", "3g4g", "6h7i", "4g5g", "4i3h", "5g6g", "R*6f", "6g5g", "6i6h"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "4c4d", "B*4c", "2a3c", "4c3d+", "3a2b", "3d4d", "6a5b", "8h7g", "7a7b", "3g3f", "5a4b", "4d6f", "4b3b", "3f3e", "3b2a", "3e3d", "3c2e", "2g2f", "2e1g+", "3d3c+", "1g2h", "3c2b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "4c4d", "B*4c", "2a3c", "6i7h", "3d3e", "5i6i", "3a3b", "4c3d+", "6a5b", "3i4h", "7a7b", "3d4d", "B*2d", "2g2f", "5a4b", "2f2e", "2d1e", "1g1f", "1e3g+", "2i3g", "3e3f", "P*3d", "3f3g+", "4h3g", "3c2e", "B*3c", "3b3c", "4d3c", "4b3a", "S*2b"], end: "checkmate", evidence: "native-search" }] }], rank: "8th Kyu", profile: { id: 1, depth: 1, variant: 1, resignation: 0, randomThreshold: 12 } }, { id: "ranked-05", name: "Iwahiko", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3a3b", "4g4f", "1c1d", "6i5h", "1d1e", "5i6i", "2c2d", "2g2f", "4a5b", "7i6h", "5a4b", "2f2e", "2d2e", "2h2e", "2b3a", "P*2c", "2a1c", "2e2f", "P*2e", "2f3f", "4b4a", "3f3c+", "3b3c", "8h3c+", "R*2a", "S*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3a3b", "4g4f", "1c1d", "6i5h", "1d1e", "5i6i", "2c2d", "2g2f", "4a5b", "7i6h", "5a4b", "2f2e", "2d2e", "2h2e", "2b3a", "P*2c", "2a1c", "2e2d", "3b2a", "1g1f", "1e1f", "1i1f", "7a6b", "P*1d", "2a3b", "2c2b+", "8c8d", "1d1c+", "1a1c", "1f1c+"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3a3b", "4g4f", "1c1d", "6i5h", "1d1e", "5i6i", "2c2d", "2g2f", "4a5b", "2f2e", "2d2e", "2h2e", "2b3a", "P*2b", "2a1c", "2e2h", "P*2e", "2b2a+", "3b2a", "8h3c", "5a4a", "3c1a+", "4a3b", "L*3f", "3b4b", "1a2a", "P*3c", "3f3c+", "4b4a", "2a3a", "4a3a", "S*3b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "2g2f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "6a5b", "2d3d", "3b3c", "3d3f", "4b3b", "7g7f", "3b2c", "P*2d", "2c2d", "8h3c+", "2b3c", "G*3d", "2d1d", "3d3c", "2a3c", "3f3c+", "3a4b", "B*2c", "1d1e", "3c3e", "P*2e", "1g1f"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "2g2f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "6a5b", "4i5h", "1c1d", "2d3d", "3b3c", "3d3f", "4b3b", "7g7f", "3b2c", "8h3c+", "2b3c", "P*2d", "2c2d", "G*3d", "2d1c", "3d3c", "2a3c", "3f3c+", "1c1b", "N*2d", "1b2a", "B*3b", "3a3b", "3c3b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "3a3b", "5g5f", "2c2d", "2g2f", "3b3c", "2f2e", "2d2e", "2h2e", "4a3b", "P*2d", "5a4b", "2d2c+", "2b3a", "2c3c", "2a3c", "2e2a+", "4b4a", "8h4d", "3b4c", "4d5e", "5c5d", "5e3c+", "4c3c", "N*5c", "4a5b", "2a3a", "5b5c", "3a3c", "5c5b", "S*5c", "5b4a", "G*4b", "8b4b", "5c4b+"], end: "checkmate", evidence: "native-search" }] }], rank: "8th Kyu", profile: { id: 10, depth: 2, variant: 2, resignation: 2, randomThreshold: 11 } }, { id: "ranked-06", name: "Ennosuke", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "7f7e", "4c4d", "2h7h", "8b3b", "7e7d", "3b7b", "7d7c+", "8a7c", "P*7d", "7c6e", "7d7c+", "P*7g", "8i7g", "6e7g+", "7c7b", "7g7h", "7b6a", "5a5b", "7i7h", "4d4e", "8h2b+"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "8b3b", "6h4h", "5a6b", "4f4e", "4d4e", "8h2b+", "3a2b", "4h4e", "3b4b", "4e4b", "4a4b", "R*4e", "B*3c", "6i5h", "P*4h", "4i4h", "R*4c", "4e4c+", "4b4c", "R*4a", "3c9i+", "4a4c+", "6a5b", "4c3b", "R*3a", "3b3a", "2b3a", "G*8h", "3a4b", "B*2b", "L*4f", "P*4g", "R*1b", "2b7g+", "4f4g+", "4h4g", "4b4c", "L*2b", "4c3b", "2b2a+", "P*4f", "2a1a", "9i8h", "7g8h"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b3b", "6i5h", "4d4e", "8h7g", "2b7g+", "8i7g", "B*8h", "B*4d", "3b4b", "4d1a+", "3a2b", "1a2a", "4a3a", "N*4c"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b3b", "6i7h", "5a6b", "5i6i", "3a4b", "3i4h", "4a5b", "5g5f", "7a7b", "6i7i", "4b4c", "4i5i", "3d3e", "2h3h", "4d4e", "8h2b", "3b2b", "B*8b", "B*3c", "6h7g", "9a9b", "8b9a+", "3c7g", "8i7g", "6b7a", "9a9b", "1c1d", "L*8b", "5b6b", "4h5g", "1d1e", "B*6f", "2b1b", "7g8e", "S*6e", "8b8a+", "7b8a", "6f9c+", "L*8b", "9b8c"], end: "resignation", evidence: "native-search" }] }], rank: "7th Kyu", profile: { id: 2, depth: 2, variant: 1, resignation: 1, randomThreshold: 6 } }, { id: "ranked-07", name: "Heikichi", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3a3b", "4g4f", "1c1d", "6i5h", "1d1e", "5i6i", "2c2d", "2g2f", "4a5b", "7i6h", "5a4b", "2f2e", "2d2e", "2h2e", "2b3a", "P*2c", "2a1c", "2e2f", "P*2e", "2f3f", "4b4a", "3f3c+", "3b3c", "8h3c+", "R*2a", "S*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3a3b", "4g4f", "1c1d", "6i5h", "1d1e", "5i6i", "2c2d", "2g2f", "4a5b", "7i6h", "5a4b", "2f2e", "2d2e", "2h2e", "2b3a", "P*2c", "2a1c", "2e2d", "3b2a", "1g1f", "1e1f", "1i1f", "7a6b", "P*1d", "2a3b", "2c2b+", "8c8d", "1d1c+", "1a1c", "1f1c+"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3a3b", "4g4f", "1c1d", "6i5h", "1d1e", "5i6i", "2c2d", "2g2f", "4a5b", "2f2e", "2d2e", "2h2e", "2b3a", "P*2b", "2a1c", "2e2h", "P*2e", "2b2a+", "3b2a", "8h3c", "5a4a", "3c1a+", "4a3b", "L*3f", "3b4b", "1a2a", "P*3c", "3f3c+", "4b4a", "2a3a", "4a3a", "S*3b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "2g2f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "6a5b", "2d3d", "3b3c", "3d3f", "4b3b", "7g7f", "3b2c", "P*2d", "2c2d", "8h3c+", "2b3c", "G*3d", "2d1d", "3d3c", "2a3c", "3f3c+", "3a4b", "B*2c", "1d1e", "3c3e", "P*2e", "1g1f"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "2g2f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "6a5b", "4i5h", "1c1d", "2d3d", "3b3c", "3d3f", "4b3b", "7g7f", "3b2c", "8h3c+", "2b3c", "P*2d", "2c2d", "G*3d", "2d1c", "3d3c", "2a3c", "3f3c+", "1c1b", "N*2d", "1b2a", "B*3b", "3a3b", "3c3b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "3a3b", "5g5f", "2c2d", "2g2f", "3b3c", "2f2e", "2d2e", "2h2e", "4a3b", "P*2d", "5a4b", "2d2c+", "2b3a", "2c3c", "2a3c", "2e2a+", "4b4a", "8h4d", "3b4c", "4d5e", "5c5d", "5e3c+", "4c3c", "N*5c", "4a5b", "2a3a", "5b5c", "3a3c", "5c5b", "S*5c", "5b4a", "G*4b", "8b4b", "5c4b+"], end: "checkmate", evidence: "native-search" }] }], rank: "7th Kyu", profile: { id: 10, depth: 2, variant: 2, resignation: 2, randomThreshold: 6 } }, { id: "ranked-08", name: "Shinemon", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3a4b", "4i5h", "6a5b", "5i4i", "7a7b", "3i4h", "1c1d", "7i6h", "1d1e", "2g2f", "4a3b", "2f2e", "5a4a", "2e2d", "2c2d", "2h2d", "4a3a", "4i5i", "8c8d", "P*2c", "2b1c", "2d2h", "P*2d", "1g1f", "1e1f", "1i1f", "3b2c", "1f1c+", "1a1c", "B*1b", "L*2e", "1b2c+", "2e2h+", "G*2b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3a4b", "4i5h", "6a5b", "5i4i", "7a7b", "3i4h", "1c1d", "7i6h", "1d1e", "2g2f", "4a3b", "2f2e", "5a4a", "2e2d", "2c2d", "2h2d", "4a3a", "P*2c", "2b1c", "2d2h", "P*2d", "1g1f", "1e1f", "1i1f", "3b2c", "1f1c+", "1a1c", "B*4e", "2c3d", "4e3d", "3c3d", "2h2d", "1c1h+", "2d2a", "3a2a", "G*2b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3a4b", "4i5h", "6a5b", "5i4i", "7a7b", "3i4h", "1c1d", "7i6h", "1d1e", "2g2f", "4a3b", "2f2e", "5a4a", "2e2d", "2c2d", "2h2d", "4a3a", "P*2c", "2b1c", "2d2h", "P*2d", "1g1f", "1e1f", "1i1f", "3b2c", "1f1c", "1a1c", "B*4e", "3a2b", "4e2c+", "2b2c", "4i3i", "1c1i+", "P*2e", "1i2i", "2h2i", "B*1g", "3i4i", "1g3e+", "2e2d", "2c2b", "2d2c+", "2b3a", "G*3b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7f7e", "8b4b", "2h7h", "6a5b", "7e7d", "7c7d", "8h5e", "9a9b", "5e9a+", "4d4e", "9a8a", "2b9i+", "8a7a", "9i8i", "7h7d", "8i6g", "S*5h", "6g6f", "7d7b+", "N*6g", "5h6g", "5b6b", "N*4c", "4b4c", "7b6b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "3a3b", "1g1f", "4a5b", "4g4f", "7a7b", "5i6i", "3b4c", "3i3h", "3d3e", "4f4e", "6b7a", "4e4d", "4c4d", "6i7h", "7a8b", "P*4e", "4d5e", "5g5f", "P*4g", "3h4g", "5e6d", "8h2b", "4b2b", "B*7g", "2b1b", "6g6f", "B*5d", "6h6g", "5d4e", "4g3h", "2a3c", "6f6e", "P*4g", "5h4g", "6d6e", "7g3c+", "4e5d", "3c7g", "5b6b", "4g5g", "6a5a", "5f5e", "5d3b", "7h8h", "6e7d", "7g8f", "5c5d", "N*6f", "7d6e", "5e5d", "5a5b", "4h4e", "P*5f", "5g4g", "6e6f", "6g6f", "N*7d", "8f7g", "7d6f", "4g5f", "S*3d", "4e5e", "3d4c", "5e8e", "8c8d", "8e8d", "7b8c", "S*7a", "8b7a", "8d8c", "6b7b", "8c8e+", "S*7d", "8e3e", "7d8c", "7g6f", "4c5d", "N*4d", "P*3d", "3e3d", "3b4c", "3d3a", "7a8b", "4d5b+", "1b5b", "G*4b", "5b4b", "3a4b", "4c3d", "R*3a", "G*4c", "S*7a", "8b9b", "4b7b", "8c7b", "G*8b"], end: "checkmate", evidence: "native-search" }] }], rank: "6th Kyu", profile: { id: 1, depth: 2, variant: 0, resignation: 0, randomThreshold: 10 } }, { id: "ranked-09", name: "Tatsugoro", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "8c8d", "7f7e", "8d8e", "2h7h", "8e8f", "7e7d", "8f8g+", "7d7c+", "8g7h", "7c8b", "7h8h", "8b7a", "8h7i", "7a6a", "5a5b", "R*6b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "3a4b", "4i5h", "6a5b", "3i4h", "7a7b", "5i4i", "7b8c", "2g2f", "4a3b", "2f2e", "1c1d", "2e2d", "2c2d", "2h2d", "1d1e", "P*2c", "2b3a", "2d2e", "P*2b", "2c2b", "2a1c", "2e2h", "3a2b", "1g1f", "1e1f", "1i1f", "8c7b", "P*1d", "P*1e", "1d1c+", "1a1c", "N*3d", "2b3a", "2h2a+", "3c3d", "2a3b", "P*2h", "G*4a", "5a6a", "4a3a", "2h2i+", "3a4a", "4b5a", "4a5a", "5b5a", "7g3c", "N*4a", "3c5a+", "6a5a", "S*6b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["8c8d", "7g7f", "8d8e", "7i7h", "8e8f", "8g8f", "8b8f", "6i7i", "P*8g", "8h7g", "8g8h+", "7g8f", "8h7i", "8f5c+", "G*8h", "7h7g", "8h9i", "2h8h", "4a5b", "5c5b", "6a5b", "8h8a+", "B*8b", "P*8c", "3a4b", "8c8b+", "9i8i", "R*6a", "5a6a", "8a7a"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "5g5f", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "6i7h", "P*8g", "8h7g", "8f7f", "7h8g", "7f5f", "2h5h", "5f5h+", "4i5h", "5a6b", "R*8c", "R*8b", "8c8b+", "7a8b", "P*8c", "R*8d", "8c8b+", "8d8g+", "R*8f", "G*7f", "8f8g", "7f8g", "7g6f", "R*7f", "P*7g", "7f6f", "6g6f", "P*8h", "R*8c", "8h8i+", "8c8g", "P*8h", "8b7b", "6a7b", "8g8a+", "7b7a", "R*7b", "7a7b", "G*6a", "6b5b", "8a7b", "N*6b", "7b6b"], end: "checkmate", evidence: "native-search" }] }], rank: "6th Kyu", profile: { id: 3, depth: 2, variant: 1, resignation: 0, randomThreshold: 10 } }, { id: "ranked-10", name: "Keizo", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["1g1f", "8c8d", "7g7f", "8d8e", "8h7g", "3c3d", "7i6h", "9c9d", "4i5h", "6c6d", "3i4h", "1c1d", "5i4i", "2c2d", "2g2f", "6d6e", "2f2e", "2d2e", "2h2e", "8b6b", "2e2c+", "3d3e", "2c2f", "6b3b", "P*2d", "5a6b", "2d2c+", "2b7g+", "2c3b", "7g9i", "3b4a", "3a2b", "R*4b", "6a5b", "4b2b+"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "2c2d", "6i7h", "2d2e", "2g2f", "2e2f", "2h2f", "3c3d", "2f2c+", "1c1d", "7g2b", "8b2b", "2c2b", "3a2b", "R*4e", "R*2g", "4e4c+", "2g2i+", "B*1h", "2i1i", "1h6c+", "4a5b", "4c3b", "5b6c", "3b2b", "B*6e", "8i7g", "6e7f", "S*6e", "7f6e", "7g6e", "B*4c", "B*4b", "5a4a", "4b3a+", "4a5a", "2b4b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "2e2d", "8f8g+", "2d2c", "8g8h", "7i8h", "P*2g", "2h6h", "2g2h+", "6h2h", "1c1d", "P*8c", "8b7b", "2c2b+", "3a2b", "B*5f", "4c4d", "P*2d", "P*8g", "8h8g", "6c6d", "2d2c+", "2b3a", "P*2b", "2a1c", "2b2a+", "3c3d", "2a3a"], end: "resignation", evidence: "native-search" }, { moves: ["8c8d", "5g5f", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "6i7h", "7c7d", "3i4h", "9c9d", "P*8g", "8f7f", "4h5g", "7a7b", "5g6f", "4c4d", "7h7g", "7d7e", "7g7f", "7e7f", "2h7h", "5c5d", "R*5c", "4a5b", "5c5d+", "G*5c", "5d7d", "6c6d", "6f5e", "P*5d", "5e4d", "7f7g+", "8h7g", "7b7c", "7d8e", "P*8d", "8e4e", "5c6c", "4d4c", "5b5c", "9g9f", "7c6b", "7g6f", "6b7c", "P*7d", "6c7d", "4c5d", "P*7g", "5d5c"], end: "resignation", evidence: "native-search" }] }], rank: "5th Kyu", profile: { id: 7, depth: 3, variant: 1, resignation: 1, randomThreshold: 14 } }, { id: "ranked-11", name: "Kyuhei", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "7f7e", "4c4d", "2h7h", "8b4b", "7e7d", "5a6b", "7d7c+", "8a7c", "P*7d", "7c6e", "7d7c+", "6b5b", "4i4h", "P*7b", "7c7d", "5b6b", "7h7e", "6e5g+", "4h5g", "7a8b", "8h5e", "6a7a", "7e6e", "4a5b", "7d6c"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "8b4b", "6h4h", "5a6b", "7i7h", "6b7b", "5i6h", "7b8b", "6h7i", "9a9b", "8i7g", "8b9a", "7i8i", "7a8b", "6g6f", "3d3e", "7h6g", "4a5a", "9g9f", "6a7a", "1g1f", "5a6a", "8h9g", "4b4c", "7g6e", "3a4b", "9g8f", "5c5d", "9f9e", "6a7b", "3i2h", "5d5e", "2h1g", "1c1d", "1g2f", "2b1c", "1f1e", "7c7d", "1e1d", "1c2d", "2f2e", "4b5a", "2e2d", "2c2d", "B*3b", "5a5b", "3b2a+", "1a1b", "2a1b", "5b6a", "6e5c+", "4c3c", "1b2b", "3c3d", "N*2f"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "9g9f", "8b4b", "9f9e", "5a6b", "7f7e", "6b7b", "8i7g", "7b8b", "7g6e", "4a5b", "7e7d", "7c7d", "8h5e", "8b9b", "9e9d", "9c9d", "9i9d", "P*9c", "9d9c", "8a9c", "P*9d", "9c8e", "9d9c+", "9b8a", "9c8c", "5b6b", "5e9a+", "8a9a", "L*9c", "9a8a", "9c9b+"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "6b7b", "6h7g", "7b8b", "4g4f", "9a9b", "5i6i", "8b9a", "9g9f", "7a8b", "4i5i", "3d3e", "6i7i", "4a5a", "8h9g", "5a6b", "4h4g", "4b5b", "9g7e", "7c7d", "7e6f", "5b4b", "5i6h", "6a7a", "4g4i", "6c6d", "4f4e", "4d4e", "7i8h", "2b6f", "6g6f", "3a3b", "B*2b", "6b7b", "2b1a+", "5c5d", "L*3d", "3b4c", "1a2a", "4c3d", "2a5d", "4b6b", "5d4d", "6b3b", "N*2f", "2c2d", "2f3d", "2d2e", "4d4c", "3b1b", "P*4b", "1c1d", "4b4a+", "4e4f", "3d4b+", "4f4g+", "4i4g", "1b2b", "4c3c", "2b1b", "3c2c", "1b4b", "4g4b+"], end: "resignation", evidence: "native-search" }] }], rank: "5th Kyu", profile: { id: 11, depth: 3, variant: 2, resignation: 2, randomThreshold: 13 } }, { id: "ranked-12", name: "Gonzaemon", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "7a6b", "3i3h", "5a4b", "6h4h", "6a5b", "3h4g", "3a3b", "4f4e", "3b3c", "4e4d", "3c4d", "4g3f", "4b4c", "3f4e", "4d3c", "8h3c+", "4c3c", "4e3d", "3c3b", "S*4c", "3b3a", "P*4b", "5b4b", "4c4b+", "4a4b", "4h4b+", "3a4b", "G*4c", "4b3a", "G*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "7a6b", "3i3h", "5a4b", "6h4h", "6a5b", "3h4g", "3a3b", "4f4e", "3b3c", "4e4d", "3c4d", "4g3f", "4b4c", "3f4e", "4d3c", "4e3d", "4c3b", "3d2c+", "3b3a", "2c2b", "3c2b", "8h2b+", "3a2b", "4h4a+", "6b5a", "B*4d", "2a3c", "G*3b", "2b2c", "4d3c+", "2c1d", "S*1e", "1d2e", "3c2d"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "7a6b", "4f4e", "4d4e", "8h2b+", "3a2b", "B*4c", "2a3c", "4c2a+", "4a3a", "2a4c", "4e4f", "3i3h", "3c4e", "4i4h", "4f4g+", "4h4g", "B*2h", "4c3d", "4e5g+", "4g5g", "2h1i+", "N*4c", "5a4b", "4c3a+", "2b3a", "6h4h", "P*4g", "4h4g", "P*4f", "4g4f", "4b3b", "3d4c", "3b4a", "G*4b", "3a4b", "4c4b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7f7e", "8b4b", "2h7h", "6a5b", "7e7d", "7c7d", "8h5e", "4d4e", "5e9a+", "2b9i+", "9a8a", "9i8i", "8a7a", "L*7e", "S*6b", "5b6b", "L*5e", "6b5b", "5e5c+", "5b5c", "7a5c", "7e7h+", "N*4c", "4b4c", "G*6b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "4d4e", "8h2b", "3a2b", "5i6i", "4a5b", "6g6f", "B*8h", "B*7g", "8h7g+", "6h7g", "6b7b", "B*6e", "5b4c", "4g4f", "4c5d", "6e5d", "5c5d", "4f4e", "2b3c", "G*5c", "4b4a", "4e4d", "B*7d", "4d4c+", "7d2i+", "4c3c", "4a4h+", "3i4h", "7a6b", "S*5b", "6b5c", "5b6a", "7b6a", "3c4c", "5c6b", "G*5b", "6a7b", "5b6b", "7b6b", "R*4b", "6b7a", "S*8b", "7a6a", "4b5b+"], end: "checkmate", evidence: "native-search" }] }], rank: "4th Kyu", profile: { id: 1, depth: 3, variant: 0, resignation: 0, randomThreshold: 10 } }, { id: "ranked-13", name: "Kyubei", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "7f7e", "4c4d", "2h7h", "8b3b", "7e7d", "7a7b", "6i5h", "7c7d", "7h7d", "4d4e", "8h2b+", "3a2b", "B*4c", "2b3c", "5i6i", "3b3a", "4c7f+", "4a5b", "7d7b", "6a7b", "S*3b", "5a4b", "3b3a", "4b3a", "R*6a", "R*5a", "6a5a"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "8b3b", "6h4h", "3b4b", "6i5h", "5a6b", "5i6i", "3a3b", "3i3h", "4a5b", "3h4g", "7a7b", "4f4e", "3b3c", "4e4d", "3c4d", "P*4e", "4d4e", "8h2b", "4b2b", "4g5f", "4e5d", "B*6f", "2b3b", "6f1a+", "2a3c", "4h4a+", "5d4c", "L*4g", "3b4b", "4a6a", "6b6a", "1a3c", "6a7a", "3c4b", "5b4b", "N*5e", "P*4d", "R*3a", "R*6a", "G*5a", "6a6b", "5a5b", "7b6a", "5b6b", "7a6b", "5e6c+"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "5g5f", "8b3b", "5f5e", "5a6b", "7i6h", "3a4b", "9g9f", "4a5b", "9f9e", "7a7b", "8h6f", "6b7a", "8i7g", "7a8b", "7g8e", "4b4c", "8e9c+", "8a9c", "9e9d", "9c8e", "9d9c+", "9a9c", "6f9c+", "8b8a", "P*9b", "5b6b", "9b9a+", "8a9a", "9c9b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "5g5f", "8b3b", "5f5e", "5a6b", "7i6h", "3a4b", "2h5h", "4a5b", "8h6f", "7a7b", "3i3h", "6b7a", "5i4h", "4b4c", "4h3i", "7a8b", "6h5g", "6c6d", "8i7g", "5b6c", "3i2h", "3d3e", "5g5f", "4c5b", "9g9f", "2a3c", "9f9e", "6a6b", "7g8e", "5b6a", "8e9c", "8a9c", "9e9d", "9c8e", "9d9c+", "9a9c", "6f9c+", "8b8a", "P*9b", "8e7g+", "9b9a+", "8a9a", "9c9b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b3b", "6i7h", "5a6b", "5i6i", "3a4b", "3i4h", "4a5b", "5g5f", "7a7b", "6i7i", "6b7a", "4g4f", "7a8b", "4h5g", "4b4c", "4f4e", "4d4e", "8h2b", "3b2b", "B*7g", "2b1b", "4i5h", "5b6b", "2h4h", "1c1d", "4h4e", "6a5b", "P*4d", "4c5d", "4e4h", "6c6d", "5f5e", "5d6c", "4d4c+", "5b5a", "5e5d", "5c5d", "4c3c", "P*4g", "5h4g", "2a3c", "7g3c+", "5a6a", "P*4d", "3d3e", "7h7g", "6a7a", "4d4c+", "B*4e", "3g3f", "1d1e", "3c4d", "4e3f", "4g3f", "3e3f", "B*4e", "3f3g+", "2i3g", "1b1d", "4d3e", "P*3d", "3e4d", "6b6a", "4c5c", "6c7d", "5c5d", "6d6e", "5d6d", "3d3e", "P*3d", "3e3f", "4e3f", "1d1b", "6d7d", "7c7d", "P*4b", "7a6b", "4d5e", "6b7c", "3d3c+", "1b1c", "S*6c", "6e6f", "6c7b+", "6a7b", "3f7b+", "8b7b", "4h4c", "6f6g", "5e7c", "8a7c", "N*6d", "7b8b", "G*7b", "8b9b", "S*8a"], end: "checkmate", evidence: "native-search" }] }], rank: "4th Kyu", profile: { id: 2, depth: 3, variant: 2, resignation: 2, randomThreshold: 10 } }, { id: "ranked-14", name: "Keikichi", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "8h7g", "8f7f", "P*7b", "7f7g", "7b7a+", "7g6g+", "7a6a", "5a6a", "2d2c+", "P*2g", "2h6h", "6g5g", "S*5h", "5g6h", "7i6h", "2g2h+", "R*8b", "2h3i", "G*6b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "8h7g", "8f7f", "P*7b", "7f7g", "7b7a+", "7g6g+", "7a6a", "5a6a", "2d2c+", "P*2g", "2h6h", "6g5g", "S*5h", "5g6h", "7i6h", "2g2h+", "3i2h", "P*2g", "R*8b", "2g2h+", "G*6b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "8h5e", "8f8e", "5e7g", "3c3d", "2d2c+", "2b4d", "P*2b", "2a3c", "7g4d", "4c4d", "2c3c", "B*9e", "B*7g", "9e7g+", "8i7g", "8e5e", "B*6f", "5e4e", "2b2a+", "4e4g+", "2a3a", "4a3a", "N*4c", "5a4a", "4c3a+", "4a5a", "3a4a", "5a5b", "2h2b+", "5b4a", "2b4b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "8h7g", "8f7f", "2d2c", "8g8h+", "7i8h", "P*2g", "2h2g", "7f7g+", "8h7g", "4a3b", "2c2b", "3a2b", "R*2h", "P*2c", "2h8h", "B*5d", "2g2f", "6c6d", "P*8b", "7a7b", "B*9f", "3b4b", "8b8a+", "7b8a", "N*6c", "5a6b", "8h8a+", "5d6c", "9f6c+", "6b6c", "8a6a", "6c5d", "B*6c", "5d5e", "2f5f", "5e4d", "G*4e"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "8c8d", "2f2e", "8d8e", "6i7h", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "2d2c+", "8g8h+", "7i8h", "8f8b", "P*8c", "8b7b", "2c2b", "3a2b", "P*2c", "2b3a", "2c2b+", "3a2b", "B*9h", "7b4b", "3i4h", "6a7b", "9h4c+", "4b4c", "2h2b+", "B*3b", "2b1a", "P*2h", "P*2b", "2h2i+", "2b2a+", "2i1i", "2a3a", "4a3a", "1a3a", "3b4a", "S*3b", "4c4d", "N*4c", "4d4c", "3b4c+", "7b6b", "3a4a", "5a4a", "G*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "3a4b", "4i5h", "6a5b", "3i4h", "7a7b", "5i4i", "7b8c", "2g2f", "4a3b", "2f2e", "1c1d", "2e2d", "2c2d", "2h2d", "1d1e", "P*2c", "2b3a", "2d2e", "8c7b", "5g5f", "7b6a", "4h5g", "5a4a", "5g4f", "6a6b", "6h5g", "6b5a", "5h6h", "9c9d", "6i5h", "9d9e", "7f7e", "5c5d", "4i3i", "6c6d", "2e2d", "4b5c", "9i9h", "3a1c", "2d2h", "P*2d", "1g1f", "3b2c", "1f1e", "5c4b", "1e1d", "1c2b", "4f3e", "P*1e", "3e2d", "2c1d", "2d2c", "P*2g", "2h2g", "2b3a", "2c1d+", "1a1d", "2g2a+", "S*3b", "2a1a", "3b2c", "G*2b", "2c3b", "2b3b", "4a3b", "1a1b", "G*2b", "N*2d", "3b4a", "S*3b", "2b3b", "1b3b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "7g7f", "8f8g+", "2e2d", "8g6g", "2d2c+", "P*2g", "2h2g", "P*2f", "2g2f", "6g5g", "P*5h", "P*2e", "2f2e", "5g4g", "2c2b", "P*8g", "8h5e", "5c5d", "2b3a", "4a3a", "B*8f", "5a4a", "2e2a+", "3a2a", "S*4b", "4a3b", "5e3c+"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "7g7f", "8f8g+", "2e2d", "8g6g", "2d2c+", "P*2g", "2h2g", "P*2f", "2g2f", "6g5g", "P*5h", "P*2e", "2f2e", "5g4g", "2c2b", "P*8g", "8h7g", "8g8h+", "7i8h", "4g7g", "8h7g", "B*3d", "2b3a", "3d2e", "3a4a", "5a4a", "R*2b", "2e4g+", "G*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "5g5f", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "6i7h", "8f7f", "2h5h", "3a4b", "8h7g", "6a5b", "7h8g", "7f7e", "7i7h", "1c1d", "7g6f", "7e4e", "3i4h", "5a6a", "5f5e", "4a5a", "8g7f", "4e2e", "4i3h", "6a7b", "7h7g", "2b1c", "4h5g", "5a6b", "5g4f", "2e2d", "5h8h", "2d6d", "3g3f", "9c9d", "5i6i", "1c2b", "7f7e", "6d4d", "4f3e", "P*8g", "8h8g", "P*8f", "8g8f", "4d4e", "4g4f", "4e3e", "3f3e", "7a8b", "R*8h", "S*9c", "7e7f", "4b5a", "6f9c+", "8a9c", "8f8b+", "7b6a", "8b8a", "B*7a", "8h8b+", "5b4b", "8b7a", "6a5b", "7a5a"], end: "checkmate", evidence: "native-search" }] }], rank: "3rd Kyu", profile: { id: 3, depth: 3, variant: 0, resignation: 0, randomThreshold: 7 } }, { id: "ranked-15", name: "Daian", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "8b5b", "B*6e", "3a4b", "6e8c", "3d3e", "8c5f+", "7a7b", "4i3h", "4a3b", "6g6f", "4b3c", "9g9f", "B*3d", "5f3d", "3c3d", "B*8b", "B*4e", "8i7g", "3e3f", "3g3f", "3d2e", "2i3g", "4e8i+", "3g2e", "2c2d", "8b9a+", "3b2b", "L*8e", "6a7a", "S*8b", "7a6a", "8b8a"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "B*6e", "4i5h", "6e7f", "B*4e", "7a7b", "4e3d", "4a3b", "6g6f", "6c6d", "5h6g", "7f5d", "5g5f", "4c4d", "5f5e", "P*3h", "5e5d", "3h3i+", "5d5c+", "S*3h", "2h3h", "3i3h", "S*5b", "6a5b", "3d5b+"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "8b5b", "B*6e", "3a4b", "6e8c+", "3d3e", "8c5f", "4b3c", "2h6h", "4a3b", "4i3h", "3c4d", "3i4h", "5c5d", "5f6f", "4d5e", "6f7g", "7a7b", "5i4i", "5a6b", "5g5f", "5e4d", "4i3i", "5d5e", "5f5e", "4d5e", "P*5f", "5e4d", "7g6f", "5b5c", "4g4f", "P*5e", "3h4g", "5e5f", "4g5f", "5c5d", "6h5h", "4d3c", "3i2h", "5d2d", "5h5i", "2d2e", "4h4g", "3b4b", "8i7g", "7b8c", "3g3f", "8c7b", "5f4e", "3c4d", "4e4d", "P*5h", "S*5c", "4b5c", "4d5c", "6b5c", "6i5h", "B*4d", "7g6e", "5c6b", "6f4d", "4c4d", "B*5c", "6b5a", "G*4b"], end: "checkmate", evidence: "native-search" }] }], rank: "3rd Kyu", profile: { id: 4, depth: 4, variant: 1, resignation: 1, randomThreshold: 8 } }, { id: "ranked-16", name: "Kameshiro", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "8i7g", "4c4d", "9g9f", "8b4b", "9f9e", "5a6b", "7f7e", "3a3b", "2h7h", "3b3c", "7g6e", "6c6d", "7e7d", "6d6e", "7d7c+", "8a7c", "P*7d", "7c8e", "7d7c+", "6b5a", "7h7e", "8c8d", "8g8f", "P*7b", "7c6c", "8e9g+", "9i9g", "5c5d", "6c5c"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "7f7e", "4c4d", "2h7h", "8b4b", "7e7d", "7a7b", "3i3h", "7c7d", "7h7d", "7b7c", "7d7h", "6a5b", "5i4h", "3a3b", "4h3i", "3b3c", "P*7b", "5a6a", "8i7g", "7c7d", "7g6e", "P*7e", "8h5e", "6a7b", "5e9a+", "7d6e", "7h7e", "N*7c", "P*7d", "5b6b", "7d7c+", "8a7c", "N*8e"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "8b4b", "6h4h", "5a6b", "7i7h", "3a3b", "5i6h", "4a5b", "6h7i", "7a7b", "3i3h", "2a3c", "8h6f", "6c6d", "8i7g", "6b7a", "7i8i", "3b4c", "9g9f", "7a8b", "3h4g", "5b6c", "4g5f", "3d3e", "9f9e", "6a6b", "2g2f", "7c7d", "7g8e", "4c5b", "8e9c+", "8a9c", "9e9d", "9c8e", "9d9c+", "8b7a", "P*9b", "9a9b", "9c9b", "6c5d", "9b8b", "7a8b", "6f9c+", "8b8a", "8i8h", "4d4e", "8g8f", "3c2e", "6g6f", "8c8d", "8f8e", "2b6f", "7h7g", "6f5g+", "L*8c", "7b8c", "9c8c", "6b7b", "S*5a", "7b8c", "5a4b+", "5g5f", "4b5b", "L*6g", "S*9b", "8a7b", "R*6b", "7b7c", "9b8c+", "7c8c", "G*9d", "8c7c", "9d8d"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "4d4e", "8h2b", "4b2b", "B*4c", "3d3e", "4c2a+", "2b2a", "N*3c", "3a3b", "3c2a+", "3b2a", "8i7g", "B*5d", "1g1f", "5d7f", "R*8f", "7f9d", "9g9f"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "4d4e", "8h2b", "4b2b", "B*4c", "3d3e", "4c2a", "3a3b", "N*3c", "B*4d", "3c4a+", "2b2a", "4a4b", "3b4a", "4b4a", "2a4a", "S*7g", "4a3a", "4g4f", "3e3f", "4f4e", "3f3g+", "2i3g", "4d7g+", "8i7g", "3a3g+", "B*5e", "3g4h", "3i4h", "R*8i", "G*7i", "8i9i+", "7g6e", "9i9g", "5e4d", "B*6d", "R*3b", "6a5b", "6e5c+", "6d5c", "4d5c+", "6b5c", "B*4d", "5c4c", "4d3c+", "4c5c", "3c4d", "5c6d", "3b5b+"], end: "resignation", evidence: "native-search" }] }], rank: "2nd Kyu", profile: { id: 5, depth: 4, variant: 2, resignation: 1, randomThreshold: 9 } }, { id: "ranked-17", name: "Eizaemon", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "2b8h+", "7i8h", "4c4d", "B*4c", "3a2b", "4c2a+", "B*4e", "N*4c", "5a4b", "2a2b", "4e2g+", "2b4d", "2g4i", "5i4i", "1a1b", "6h2h", "4a3b", "B*3a", "3b3a", "4c3a+", "4b3a", "2h2c+", "8b5b", "4d5c", "5b5c", "G*3b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "2g2f", "4c4d", "2f2e", "2b3c", "8g8f", "8b2b", "7g7f", "4a3b", "2e2d", "3c2d", "2h2d", "2c2d", "8h4d", "P*4h", "4i4h", "R*8g", "7i7h", "8g8f+", "4d5c+", "8f8e", "5c6c", "8e8h", "B*4d", "7a7b", "4d2b+", "3a2b", "R*4a"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "2g2f", "4c4d", "2f2e", "2b3c", "8g8f", "8b2b", "7g7f", "4a3b", "4g4f", "2c2d", "2e2d", "2b2d", "2h2d", "3c2d", "8h4d", "P*2h", "3i2h", "R*2e", "P*2f", "2e6e", "6g6f", "3b3c", "4d5c", "6e5e", "5c3a+", "5e5g+", "R*5h", "5g5h", "6i5h", "2d4f", "R*4b", "4f7i+", "3a4a"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "2b8h+", "7i8h", "4c4d", "B*4c", "3a3b", "4c3d+", "2a3c", "6i6h", "4d4e", "3d3e", "8b4b", "3e5c", "4b7b", "8h7g", "4a5b", "5c5d", "5b4c", "5d6c", "7b8b", "4i4h", "6a5b", "6c9f", "9c9d", "9f8f", "3b4a", "8f3a", "5b5c", "3a2a", "1a1b", "2g2f", "8b4b", "2a3a", "4b6b", "6g6f", "8a9c", "8g8f", "8c8d", "2f2e", "8d8e", "2e2d", "8e8f", "2d2c+", "P*6g", "2c3c", "6g6h+", "7g6h", "4c5d", "3a4a", "5a4a", "2h2a+", "G*3a", "S*3b", "4a5b", "2a3a", "B*8h", "3a7a", "8h9i+", "N*7e", "L*2g", "3b4a"], end: "checkmate", evidence: "native-search" }] }], rank: "2nd Kyu", profile: { id: 6, depth: 4, variant: 1, resignation: 2, randomThreshold: 1 } }, { id: "ranked-18", name: "Ihei", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2g2f", "8c8d", "2f2e", "8d8e", "8g8f", "8e8f", "7g7f", "8f8g+", "8h6f", "P*8h", "2e2d", "8h8i+", "2d2c+", "8i7i", "6i7i", "S*7g", "6f7e", "8g8h", "P*8c", "8b8c", "2c2b", "P*2g", "2b3a", "2g2h", "3a4a", "5a4a", "7e5c+", "2h2i+", "G*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "3c3d", "4i5h", "3d3e", "5i4i", "2c2d", "3i4h", "6c6d", "5g5f", "5c5d", "7g2b+", "3a2b", "B*5c", "B*8h", "8i7g", "8b3b", "5c6d+", "7a7b", "7g6e", "8h9i+", "6e5c+", "9i8h", "5c4c", "3b6b", "6d5d", "8h8g", "6i5i", "7b6c", "5d4d", "6c6d", "4d6b", "5a6b", "R*8d", "6b6c", "8d8a", "6a5a", "8a9a+", "6c5d", "4c3b", "P*5g", "5h5g"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["8c8d", "2g2f", "8d8e", "2f2e", "1c1d", "8g8f", "8e8f", "7g7f", "8f8g+", "8h6f", "P*8h", "2e2d", "8h8i+", "2d2c+", "8i7i", "6i7i", "S*7g", "6f7e", "8g8h", "P*8c", "8b8c", "2c2b", "P*2g", "2b3a", "2g2h", "B*6e", "8c8e", "7e5c+", "8e6e", "3a4a", "5a4a", "G*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "2g2f", "8d8e", "2f2e", "1c1d", "8g8f", "8e8f", "7g7f", "8f8g+", "8h6f", "P*8h", "2e2d", "8h8i+", "2d2c+", "8i7i", "6i7i", "S*7g", "6f7e", "8g8h", "P*8c", "8b8c", "2c2b", "P*2g", "2b3a", "2g2h", "3a4a", "5a6b", "P*8d", "8c8b", "B*4b", "R*5e", "G*5a", "6a7b", "5a6a", "6b6a", "4b5a+"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "5g5f", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "6i7h", "7c7d", "3i4h", "9c9d", "P*8g", "8f7f", "4h5g", "3c3d", "8h2b", "3a2b", "7h7g", "7f7e", "B*6f", "B*3c", "6f7e", "7d7e", "9g9f", "7e7f", "7g6f", "5a6b", "R*8c", "7a7b", "8c8b+", "9a9c", "8b8e", "3c2d", "4g4f", "B*4g", "4i5h", "4g1d+", "8e7f", "3d3e", "2g2f", "2d3c", "2f2e", "2c2d", "2e2d", "P*2e", "P*7c", "7b7c", "9f9e", "9d9e", "P*7d", "7c8d", "8g8f", "6c6d", "8f8e", "P*7e", "7f7h", "6d6e", "8e8d", "6e6f", "8d8c+", "6f6g+", "7d7c+", "6b5a", "7h6g", "8a7c", "2d2c+", "3c9i+", "8c7c", "P*6f", "S*6b", "6a6b", "7c6b", "5a6b", "6g8g", "S*3i", "8g8b", "L*7b", "G*7c", "6b5b", "8b7b", "5b5a", "7b6b"], end: "checkmate", evidence: "native-search" }] }], rank: "1st Kyu", profile: { id: 7, depth: 4, variant: 1, resignation: 1, randomThreshold: 8 } }, { id: "ranked-19", name: "Jinbei", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2g2f", "5c5d", "2f2e", "9c9d", "7g7f", "9d9e", "2e2d", "2c2d", "2h2d", "1c1d", "2d2c+", "6c6d", "2c2e", "4a3b", "P*2d", "2a1c", "2e1d", "3c3d", "2d2c+", "2b8h+", "7i8h", "B*4d", "2c3b", "4d8h+", "3b3a", "8h9i", "S*6c", "9i8i", "G*4a"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "5c5d", "3i4h", "3c3d", "8h2b", "3a2b", "B*7g", "2b3c", "6i6h", "3d3e", "4g4f", "1c1d", "7i7h", "8c8d", "5g5f", "1d1e", "4h4g", "8d8e", "6h5g", "7c7d", "3g3f", "3e3f", "4g3f", "2c2d", "P*3d", "3c2b", "3f4e", "8b3b", "5i6h", "5a6b", "4e5d", "4a5b", "3d3c", "2b3c", "P*3d", "3c2b", "2h3h", "8a7c", "7g2b+", "3b2b", "3d3c+", "B*9e", "8i7g", "2b1b", "3c2c", "1b1d", "3h3b+", "P*5c", "5d5c", "6b5c", "3b2a", "7a7b", "2c2d", "1d1b", "2d2c", "1b1d", "2c2d", "1d1b", "2d2c", "1b1d", "2c2d", "1d1b", "S*1c", "1b4b", "2d3c", "1a1c", "3c4b", "5b4b", "N*3d", "4b3c", "2a3a", "5c4d", "4f4e", "4d3d", "P*3e", "3d2d", "R*3d", "2d2c", "3d3c+", "2c1b", "3c2b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["6c6d", "2g2f", "2c2d", "2f2e", "2d2e", "8g8f", "3c3d", "7g7f", "2a3c", "4i5h", "5c5d", "1g1f", "9c9d", "2i1g", "3c4e", "8h2b+", "3a2b", "2h2e", "4e3g+", "B*1e", "5a5b", "2e2b+", "4a4b", "2b4b"], end: "resignation", evidence: "native-search" }, { moves: ["1c1d", "7g7f", "1d1e", "7i6h", "5c5d", "4i5h", "3c3d", "8h7g", "5d5e", "5i4i", "7c7d", "3i4h", "3d3e", "4g4f", "8c8d", "4f4e", "3a4b", "5g5f", "8b5b", "6h5g", "5a6b", "5g4f", "6a7b", "4i3i", "4a3b", "5f5e", "4c4d", "4e4d", "2b4d", "P*4e", "4d5c", "5e5d", "5c6d", "7g1a+", "6d4f", "1a2a", "3b3a", "2a3a", "4b3a", "G*5c", "5b5c", "5d5c+", "6b5c", "5h4g", "4f6d", "R*6a", "5c5b", "6a3a+", "6d3a", "S*3b", "3a2b", "L*4d", "S*3d", "P*5d", "P*4c", "3b2a+", "2b3c", "2a3a", "5b4b", "N*4f", "3d4e", "3a4a", "4b4a", "4d4c+", "3c9i+", "5d5c+", "4a3a", "5c4b", "3a2a", "4b3b", "2a1b", "4c3c", "9i8i", "3b2b", "1b1c", "2b2c", "1c1d", "4g5g", "P*5f", "1g1f", "1e1f", "P*1e", "1d2e", "3c3d", "5f5g", "2c2d", "2e1e", "1i1f", "1e1f", "2h1h", "1f2g", "1h2h", "2g1f", "P*1g", "1f1e", "2h2e"], end: "checkmate", evidence: "native-search" }] }], rank: "1st Kyu", profile: { id: 8, depth: 4, variant: 2, resignation: 2, randomThreshold: 7 } }, { id: "ranked-20", name: "Kennosuke", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "4i5h", "4c4d", "3i4h", "2b3c", "5i6h", "5a4b", "3g3f", "4b3b", "3f3e", "3d3e", "2h3h", "3b2b", "3h3e", "2b1b", "3e3c+", "2a3c", "P*3d", "R*4i", "3d3c+", "4i2i+", "B*3d", "4a5b", "3c2c", "1b2a", "N*3c"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "3i4h", "2b3c", "5i6h", "5a4b", "3g3f", "4b3b", "3f3e", "3d3e", "2h3h", "3b2b", "3h3e", "2b1b", "3e3c+", "2a3c", "8h4d", "R*4i", "B*3d", "6a6b", "4d3c+", "3a2b", "N*2d", "1b2a", "3d4c", "2a3a", "4c3b+", "4a3b", "2d3b+"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "3i4h", "2b3c", "5i6h", "5a4b", "3g3f", "4b3b", "3f3e", "3d3e", "2h3h", "3b2b", "3h3e", "2b1b", "3e3c+", "2a3c", "P*3d", "R*4i", "3d3c+", "4i2i+", "8h4d", "P*4c", "B*3d", "2i6i", "6h6i", "G*2d", "3d4c+", "6a5b", "R*2b", "3a2b", "3c2b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "3i4h", "2b3c", "5i6h", "5a4b", "3g3f", "4b3b", "3f3e", "3d3e", "2h3h", "3b2b", "3h3e", "2b1b", "3e3c", "2a3c", "P*3d", "R*4i", "3d3c+", "4i2i+", "8h4d", "P*4c", "3c2c", "1b2c", "4d1a+", "2i1i", "B*4e", "2c2d", "4e6c+", "6a5b", "6c4e", "1i1g", "N*3f", "2d1d", "1a3c", "1g2g", "L*1f", "2g1f", "3c2d"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i6h", "2b3c", "6i5h", "5a4b", "3i4h", "4b3b", "1g1f", "3b2b", "2i1g", "2c2d", "2g2f", "1a1b", "2f2e", "2b1a", "2e2d", "4d4e", "8h3c", "2a3c", "2d2c+", "B*7h", "2c3c", "7h8g+", "N*2c", "1a2a", "2c3a+", "2a3a", "S*2b", "8b2b", "2h2b+"], end: "checkmate", evidence: "native-search" }] }], rank: "1st Dan", profile: { id: 9, depth: 5, variant: 0, resignation: 0, randomThreshold: 7 } }, { id: "ranked-21", name: "Yujiro", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "5a4b", "4g4f", "4b3b", "4f4e", "2a3c", "6h4h", "2c2d", "4e4d", "6a5b", "4i3h", "4c4d", "4h4d", "5b4c", "4d4c+", "3b4c", "G*2c", "R*7d", "P*4d", "4c5d", "2c2b", "3a2b", "B*2a", "4a3b", "2a3b", "8b3b", "G*5e"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "5a4b", "4g4f", "4b3b", "4f4e", "2a3c", "6h4h", "2c2d", "4e4d", "6a5b", "4i3h", "4c4d", "4h4d", "5b4c", "4d4c+", "3b4c", "G*2c", "R*7d", "P*4d", "4c5d", "2c2b", "3a2b", "B*4c", "5d6d", "9g9f", "4a5b", "4c5b+", "8b5b", "G*5e"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "7g7f", "4a3b", "4i5h", "4c4d", "2f2e", "3a4b", "2e2d", "2c2d", "2h2d", "4b3c", "2d2f", "5a4b", "P*2d", "P*2e", "2f2e", "2b3a", "2d2c+", "7a7b", "2c3b", "4b3b", "G*2c", "3b4b", "P*2b", "P*2d", "2b2a+", "2d2e", "2a3a", "R*2f", "2c3c", "4b3c", "N*4e", "3c4c", "B*3b", "4c5b", "8h4d", "G*5d", "3b5d+", "5c5d", "4e5c+", "5b5a", "S*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "7g7f", "4a3b", "8h7g", "2b7g+", "8i7g", "3a2b", "B*4e", "6a5b", "4e3d", "B*5d", "7i7h", "2b3c", "3d5f", "5d7f", "6i5h", "5a4b", "6g6f", "7f5h+", "4i5h", "G*8h", "P*7d", "7c7d", "B*4f", "8b9b", "3g3f", "8h9i", "3f3e", "L*7b", "2f2e", "9i9h", "3e3d", "3c2b", "2e2d", "9h9g", "2d2c+", "3b2c", "3d3c+", "4b3c", "4f5e", "4c4d", "P*2d", "2c3d", "2d2c+", "2b2c", "5e4d", "3c4d", "2h2c+", "B*4c", "5f3d", "4c3d", "S*5e", "4d5e", "2c3d", "B*1e", "5i4i", "P*4h", "3i4h", "1e4h+", "4i4h", "S*5d", "B*4f", "5e6f", "7h6g", "6f7g", "G*7h"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i6h", "4d4e", "8h2b", "8b2b", "B*4d", "5a6b", "4d2b", "3a2b", "R*8e", "B*8h", "8e8c+", "7a7b", "8c8e", "8h9i+", "6i7i", "6b7a", "5g5f", "L*8h", "8i7g", "2a3c", "7g6e", "4a5b", "7i8h", "9i8h", "L*8d", "B*7d", "8d8a+", "7b8a", "6e7c+", "7d5f", "8e8a", "7a8a", "S*8b", "8a9b", "N*8d"], end: "checkmate", evidence: "native-search" }] }], rank: "2nd Dan", profile: { id: 10, depth: 5, variant: 1, resignation: 0, randomThreshold: 6 } }, { id: "ranked-22", name: "Fujihiko", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "7f7e", "4c4d", "2h7h", "8b4b", "7e7d", "7c7d", "7h7d", "7a8b", "7i6h", "5a6b", "8h5e", "6a7a", "7d7f", "5c5d", "5e8b", "7a8b", "S*7a", "6b6a", "7a8b", "4b8b", "G*7c", "8b3b", "7c6c", "B*6e", "7f7e", "S*7d", "7e6e", "7d6e", "B*4c", "6a7a", "4c3b+"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "5g5f", "8b4b", "7i6h", "5a6b", "3i4h", "6b7b", "6i7h", "7b8b", "5i6i", "9a9b", "6i7i", "8b9a", "9g9f", "7a8b", "4h5g", "3d3e", "5f5e", "6a7a", "2h3h", "4b3b", "3h3i", "4a5a", "7f7e", "5a6a", "6h7g", "3a4b", "7g7f", "3b3d", "3i3h", "4b5a", "4g4f", "5a6b", "1g1f", "3d2d", "3h2h", "6c6d", "5h4g", "6b6c", "7h7g", "6c7b", "1f1e", "8c8d", "4g5f", "7b8c", "6g6f", "1c1d", "1e1d", "6a7b", "6f6e", "6d6e", "5f6e", "2b3a", "7g6f", "9c9d", "8h7g", "2a3c", "2g2f", "4d4e", "P*6d", "4e4f", "5g4f", "2d4d", "6f5f", "8b9c", "5e5d", "4d3d", "3g3f", "1a1d", "3f3e", "3d2d", "P*1e", "P*4d", "1e1d", "P*3b", "1d1c+", "4d4e", "1c1d", "2d5d", "4f5e", "5d5e", "7g5e", "5c5d", "6e5d", "P*5c", "5d6c", "5c5d", "5e7g", "5d5e", "5f5e", "7b6c", "6d6c+", "S*3i", "2h6h", "G*5g", "6h6e"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7f7e", "8b4b", "2h7h", "5a6b", "7e7d", "6c6d", "7d7c+", "8a7c", "P*7d", "P*7b", "7d7c+", "7b7c", "8h5e", "6b6c", "7h7f", "5c5d", "5e6f", "6c7b", "6f7e", "4d4e", "7e6d", "2b9i+", "7f7c+", "7b8a", "7c8c", "7a8b", "N*7c", "8a7a", "6d4b", "8b8c", "R*8a", "7a7b", "8a6a+", "7b7c", "4b6d+"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7f7e", "8b4b", "2h7h", "5a6b", "7e7d", "6c6d", "7d7c+", "8a7c", "P*7d", "P*7b", "7d7c+", "7b7c", "8h5e", "6b6c", "6i6h", "5c5d", "5e6f", "4a5a", "N*4f", "4b3b", "5g5f", "6d6e", "6f8h", "7a6b", "8i7g", "4d4e", "4f5d", "6c5d", "7g6e", "5d6e", "8h2b+", "3b2b", "B*5e", "6e5f", "5e2b+", "3a2b", "7h7e", "N*6e", "R*5g", "6e5g+", "6h5g", "5f5g", "4i5h", "5g5f", "N*6h"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "4i5h", "4c4d", "7g7f", "8b4b", "6i6h", "5a6b", "2g2f", "6b7b", "7i7h", "7b8b", "2f2e", "9a9b", "2e2d", "2c2d", "2h2d", "4a3b", "3i4h", "1a1b", "9g9f", "3b3c", "2d2f", "8b9a", "P*2c", "2b1a", "7f7e", "4b4c", "7e7d", "3c2c", "7d7c+", "8a7c", "P*7d", "6a7b", "8h5e", "5c5d", "5e7c+", "7b7c", "7d7c+", "4d4e", "2f7f", "1a9i+", "7c8c", "P*7e", "7f7e", "9i4d", "7e7b+", "B*8a", "G*8b", "7a8b", "7b8b"], end: "checkmate", evidence: "native-search" }] }], rank: "3rd Dan", profile: { id: 11, depth: 5, variant: 2, resignation: 2, randomThreshold: 6 } }, { id: "ranked-23", name: "Danji", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "1g1f", "4c4d", "7i6h", "2b3c", "6i5h", "5a4b", "3i4h", "4b3b", "2i1g", "2c2d", "2g2f", "3a2b", "2f2e", "2b2c", "2e2d", "2c2d", "P*2b", "3b2b", "1g2e", "3c4b", "8h4d", "2b1b", "2e3c+", "2d3c", "4d3c+", "2a3c", "S*2a"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "3i4h", "2b3c", "5i6h", "5a4b", "3g3f", "4b4c", "2h3h", "8b3b", "7i7h", "4c4b", "3f3e", "3d3e", "3h3e", "2c2d", "9g9f", "6a5a", "P*3d", "3c2b", "6h7i", "7a7b", "2g2f", "4b4c", "2f2e", "3b3d", "3e3d", "4c3d", "2e2d", "R*2g", "R*3g", "2g3g+", "2i3g", "R*2i", "6i5i", "2i1i+", "R*2e", "4a3b", "P*3e", "3d4c", "2d2c+", "3b2c", "2e2c+", "P*3c", "2c2d", "1c1d", "G*2c", "2b1c", "2c1c", "2a1c", "8h4d", "3a3b", "3g4e", "5a4b", "B*6e", "G*5d", "6e5d", "4c5d", "4d5c+", "5d4e", "5c5d"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i6h", "2b3c", "6i5h", "5a4b", "3i4h", "4b3b", "1g1f", "3b2b", "2i1g", "2c2d", "2g2f", "3a3b", "2f2e", "2d2e", "1g2e", "3c4b", "8h4d", "2b1b", "2e1c+", "1b1c", "2h2b+", "1c1d", "2b1a", "1d2d", "P*2e", "2d2e", "L*2f"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "2b3c", "6i5h", "5a4b", "3i4h", "4b3b", "1g1f", "3b2b", "2i1g", "2c2d", "2g2f", "3a3b", "2f2e", "2d2e", "1g2e", "3c4b", "8h4d", "2b1b", "2e1c+", "1b1c", "2h2b+", "1c1d", "1f1e", "4b1e", "1i1e", "1d1e", "P*1f", "1e1d", "B*2e"], end: "checkmate", evidence: "native-search" }] }], rank: "4th Dan", profile: { id: 9, depth: 5, variant: 2, resignation: 0, randomThreshold: 5 } }, { id: "ranked-24", name: "Oyuki", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "6i6h", "4c4d", "5i6i", "5a4b", "4g4f", "4b3b", "2h4h", "8b4b", "3g3f", "3b4c", "4f4e", "4c5d", "4e4d", "3a3b", "4d4c", "3b4c", "8h2b+", "4b2b", "B*6e", "5d6e", "4h4c+", "B*5b", "8i7g", "6e7d", "S*7e"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "6i6h", "5a4b", "5i6i", "4b3b", "4g4f", "2c2d", "2g2f", "3b2c", "7i7h", "4a3b", "2f2e", "2b3c", "2e2d", "2c2b", "4f4e", "4d4e", "P*4d", "8b4b", "6i7i", "2b1b", "4d4c", "3c8h", "7i8h", "4b4a", "B*2c", "1b2b", "2c3d+"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "6i6h", "5a4b", "5i6i", "4b3b", "4g4f", "2c2d", "2g2f", "3b2c", "7i7h", "4a3b", "2f2e", "2b3c", "2e2d", "2c2b", "4f4e", "4d4e", "2d2c+", "3b2c", "P*2d", "3a3b", "2d2c", "3b2c", "8h3c+", "2a3c", "B*4c", "B*5b", "4c2a+", "2b2a", "2h2c+", "2a3a", "G*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "5a4b", "6i5h", "4b3b", "3i4h", "2c2d", "1g1f", "3b2c", "2i1g", "3a3b", "2g2f", "3b3c", "2f2e", "4a3b", "8h5e", "1c1d", "5e4f", "2b1c", "2e2d", "1c2d", "1g2e", "3c2b", "4f2d", "2c2d", "1f1e", "1d1e", "P*1b", "1a1b", "2e1c+", "2d1c", "B*2d"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "5a4b", "3g3f", "4b3b", "3f3e", "3b3c", "3e3d", "3c3d", "4g4f", "2c2d", "2g2f", "3d3e", "2f2e", "2d2e", "P*2c", "2b3c", "2i3g", "2e2f", "3i3h", "P*3f", "2h2f", "3e2f", "P*3d", "3f3g+", "3h3g", "2f3g", "3d3c+", "R*2i", "6i5h", "2a3c", "5h4h", "3g4f", "8h4d", "2i2c+", "B*5e", "4f4e", "4d3c+", "2c3c", "5e3c+", "3a3b", "R*5e", "4e4f", "N*3h", "4f3f", "P*3g", "3f2g", "5e2e", "P*2f", "2e2f"], end: "checkmate", evidence: "native-search" }] }], rank: "5th Dan", profile: { id: 10, depth: 5, variant: 2, resignation: 1, randomThreshold: 4 } }, { id: "ranked-25", name: "Zenzaburo", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "3c3d", "8h2b+", "3a2b", "B*7g", "8f8i+", "7g2b+", "N*8g", "7i7h", "8i9i", "2b9i", "8g9i+", "2d2c+", "B*8f", "5i4h", "8f9g+", "2c3b", "P*2g", "3b4a", "5a4a", "R*2b", "2g2h+", "G*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "3c3d", "8h2b+", "3a2b", "B*7g", "8f8i+", "7g2b+", "N*8g", "7i7h", "8i9i", "2d2c+", "B*9e", "5i4h", "P*2g", "2h2g", "9i6i", "7h6i", "8g7i+", "6i5h", "5a4b", "2c3b", "4a3b", "2b3b", "4b3b", "R*2b", "3b3c", "2g2c", "3c4d", "S*4e", "4d4e", "2c4c+", "G*4d", "G*4f"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "8c8d", "2f2e", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "2e2d", "3c3d", "8h2b+", "3a2b", "B*7g", "8f8i+", "7g2b+", "N*8g", "7i7h", "8i9i", "2d2c+", "B*9e", "5i4h", "P*2g", "2h2g", "9i6i", "7h6i", "8g7i+", "2c3b", "4a3b", "2b3b", "7i6i", "2g2a", "5a6b", "3b4c", "G*5b", "4c5b", "6b5b", "N*4d", "5b6b", "R*4b", "L*5b", "2a6a+", "6b6a", "4b5b+"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "3a4b", "4i5h", "6a5b", "3i4h", "7a7b", "5i4i", "7b8c", "2g2f", "4a3b", "2f2e", "4b3a", "5g5f", "5a4b", "2e2d", "2c2d", "2h2d", "1c1d", "P*2c", "2b1c", "2d2e", "8c7b", "4g4f", "1c4f", "6h5g", "4f1c", "1g1f", "P*2d", "2e4e", "3b2c", "1f1e", "2c3d", "4e4g", "2d2e", "1e1d", "1c2d", "3g3f", "P*1e", "5g4f", "2e2f", "4f3e", "3d3e", "3f3e", "S*3f", "4g4f", "3f2e", "P*4d", "2f2g+", "4d4c+", "5b4c", "P*4d", "P*4e", "4f4e", "3a3b", "4d4c", "3b4c", "G*4a", "4b4a", "4e4c+", "P*4b", "G*5b", "4a3a", "4c4b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "7g7f", "8f7f", "2e2d", "P*8g", "8h5e", "8g8h+", "2h8h", "P*8g", "8h8g", "7f7e", "5e6f", "7e2e", "8g8a+", "2e2i", "8a9a", "3c3d", "6f9c+", "5a6b", "P*7d", "2b9i+", "9a7a", "6a7a", "7d7c+", "6b6a", "7c6c", "N*5e", "9c7a", "6a7a", "G*7b"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "5g5f", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "6i7h", "8f7f", "2h5h", "3a4b", "8h6f", "7f8f", "7i8h", "6a5b", "7h7g", "8f8e", "5f5e", "P*8g", "8h8g", "6c6d", "P*8d", "5a6a", "8g8f", "8e6e", "8d8c+", "P*8e", "P*8b", "8e8f", "8b8a+", "7a6b", "8a9a", "8f8g+", "8c7b", "6a7b", "6f9c+", "8g7g", "8i7g", "6e9e", "9a9b", "G*8c", "9c8c", "7b8c", "L*8g", "P*8d", "G*8b", "8c7d", "P*7f", "3c3d", "9g9f", "2b5e", "N*6f", "5e6f", "6g6f", "9e2e", "B*8c", "7d6c", "8c7b+", "6c7d", "8b8c", "8d8e", "8g8e", "2e8e", "7g8e", "7d8e", "5h5g", "8e7f", "R*7g", "7f8f", "P*8g", "8f8e", "7b6b", "S*8d", "S*7d", "8e9d", "8c8d", "9d8d", "S*9e"], end: "checkmate", evidence: "native-search" }] }], rank: "6th Dan", profile: { id: 3, depth: 5, variant: 1, resignation: 0, randomThreshold: 4 } }, { id: "ranked-26", name: "Kotetsu", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "7a6b", "4f4e", "4d4e", "8h2b+", "3a2b", "B*4c", "2a3c", "4c3d+", "B*9e", "P*4d", "P*3h", "3i3h", "9e6h+", "6i6h", "R*1d", "B*1f", "1d3d", "1f3d", "B*5e", "4d4c+", "5e9i+", "P*4b", "4a3a", "R*5b", "6a5b", "4c5b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h6h", "4c4d", "4g4f", "7a6b", "4f4e", "4d4e", "8h2b+", "3a2b", "B*4c", "2a3c", "4c2a+", "4a3a", "2a4c", "4e4f", "3i3h", "3d3e", "6h4h", "B*2h", "4c3d", "2h1i+", "5i6h", "L*4g", "3h4g", "4f4g+", "4h4g", "1i2i", "4g4c", "S*3h", "4c4d", "3h2g+", "4d4c+", "3a2a", "L*5b", "6a5b", "4c5b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7f7e", "8b4b", "2h7h", "6a5b", "7e7d", "7a7b", "8h5e", "5c5d", "7d7c+", "8a7c", "7h7c", "5d5e", "7c7b+", "B*9e", "7i6h", "4b3b", "7b7a", "5a4b", "7a9a", "9e5a", "9a8b", "6c6d", "8b8c", "P*8h", "N*5d"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "6i5h", "4a5b", "3i2h", "7a7b", "5i6i", "3d3e", "6g6f", "3a3b", "3g3f", "3e3f", "4h3h", "4d4e", "3h3f", "2b3c", "6h6g", "3b4c", "2i3g", "4c4d", "P*3b", "4b4a", "3g2e", "3c2b", "3b3a+", "4a3a", "3f3a+", "2b3a", "R*3d", "3a2b", "3d3b+", "R*1b", "6f6e", "2c2d", "3b2a", "5b4c", "2a4a", "6a5b", "8h4d"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "3a4b", "3i4h", "4b3c", "5g5f", "6a5b", "6i7h", "7a7b", "5i6i", "5a4b", "3g3f", "4b3b", "2h3h", "2b3a", "4h5g", "5c5d", "6i7i", "3a6d", "2i3g", "3b2b", "3g2e", "6d1i+", "2e3c+", "2b3c", "4g4f", "1i2i", "4f4e", "5b5c", "3h4h", "L*4g", "S*6b", "4g4h+", "6b5c+", "4h4i", "8h4d", "3c2d", "4d1a+", "2a3c", "5c4c", "G*3b", "4c3c", "2d2e", "G*2f", "2e1d", "L*1f", "1d2d", "2f1e"], end: "checkmate", evidence: "native-search" }] }], rank: "7th Dan", profile: { id: 1, depth: 5, variant: 1, resignation: 2, randomThreshold: 3 } }, { id: "ranked-27", name: "Mankichi", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["7g7f", "3c3d", "9g9f", "4c4d", "9f9e", "8b3b", "7f7e", "5a6b", "8i7g", "3a4b", "7g6e", "5c5d", "2h7h", "6c6d", "7e7d", "6d6e", "7d7c+", "8a7c", "P*7d", "7c8e", "7d7c+", "6b5a", "7h7e", "8c8d", "7c6c", "6e6f", "8h6f", "4b3c", "7e8e", "8d8e", "6c5c", "R*8c", "N*4c"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "5g5f", "8b3b", "6i7h", "5a6b", "3i4h", "3a4b", "4h5g", "4a5b", "5i6i", "7a7b", "7i6h", "4b4c", "6i7i", "3d3e", "2h3h", "3b3d", "5f5e", "4d4e", "5g5f", "3d7d", "5h5g", "7d7f", "5f6e", "7f7e", "5g6f", "7e8e", "6f5f", "4c4d", "3g3f", "3e3f", "3h3f", "2b3c", "8h6f", "P*3e", "3f2f", "2c2d", "P*3d", "3c4b", "8i7g", "8e9e", "5e5d", "5b4c", "9g9f", "9e9d", "9f9e", "9d8d", "6f8d", "8c8d", "R*2b", "B*1b", "5d5c+", "4d5c", "5f4e", "6a5b", "P*5d", "5c4d", "4e4d", "4c4d", "S*5c", "4b5c", "5d5c+", "6b5c", "B*7a", "G*6b", "P*5d", "4d5d", "6e5d", "5c5d", "2b5b+"], end: "resignation", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "9g9f", "8b3b", "9f9e", "5a6b", "7f7e", "4d4e", "8i7g", "2b5e", "7g6e", "5e8h+", "7i8h", "4a5b", "7e7d", "3a2b", "6e7c", "8a7c", "7d7c+", "6b7c", "2h7h", "7c8b", "N*4d", "3b4b", "4d5b+", "6a5b", "G*7c", "8b8a", "B*7b", "7a7b", "7c7b", "8a9b", "S*8a"], end: "checkmate", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b3b", "6i7h", "5a6b", "5i6i", "4a5b", "6i7i", "7a7b", "6g6f", "3a4b", "6f6e", "4b4c", "8h6f", "4d4e", "6f2b+", "3b2b", "B*8b", "B*5e", "8i7g", "4e4f", "5g5f", "5e6f", "4g4f", "9a9b", "7h6g", "6f4d", "8b9a+", "4d3e", "9a9b", "3e4f", "2h4h", "4f3e", "4i5i", "9c9d", "3g3f", "3e2d", "P*4d", "4c3b", "7g8e", "2d1e", "4h4e", "1e2d", "8e9c+", "2a3c", "4e4h", "8a9c", "9b9c", "9d9e", "L*2f", "N*8a", "9c6f", "2d6h", "6g6h", "2c2d", "4d4c+", "5b4c", "B*3a", "2b2c", "3a4b+", "P*4g", "4h4g", "4c4b", "4g4b+", "6a5b", "N*5d", "5c5d", "6f4d", "N*5c", "4d5c", "6b6a", "4b5b"], end: "checkmate", evidence: "native-search" }] }], rank: "8th Dan", profile: { id: 2, depth: 5, variant: 0, resignation: 2, randomThreshold: 2 } }, { id: "ranked-28", name: "Eisuke", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["6i7h", "8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "2d2c+", "8g8h", "7i8h", "8f8b", "P*8c", "8b4b", "P*2d", "B*1d", "4i3h", "6a7b", "1g1f", "7b8c", "1f1e", "3c3d", "1e1d", "2b5e", "1d1c+", "5a6a", "P*1b", "P*2g", "2h2g", "1a1b", "1c1b", "P*8g", "8h8g", "2a3c", "L*8f", "4b8b", "2c3c", "5e3c", "B*6e", "6a7b", "8f8c"], end: "resignation", evidence: "native-search" }, { moves: ["6i7h", "8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "2e2d", "P*8g", "2d2c+", "8g8h", "7i8h", "8f8b", "P*8c", "8b4b", "P*2d", "B*1d", "3i3h", "6a7b", "1g1f", "7b8c", "1f1e", "3c3d", "2c2b", "P*2g", "2h2g", "3a2b", "1e1d", "4a3b", "B*1g", "5a6b", "B*5f", "7c7d", "5f3d", "P*8g", "8h8g", "4c4d", "2d2c+", "2b2c", "3d2c+", "3b2c", "2g2c+", "B*1b", "2c2d", "P*2c", "2d3e"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "1c1d", "4i5h", "9c9d", "3i4h", "1d1e", "5i4i", "2c2d", "2g2f", "9d9e", "2f2e", "2d2e", "2h2e", "4a3b", "1g1f", "P*2h", "P*2c", "2b1c", "2e2h", "6c6d", "1f1e", "5c5d", "3g3f", "3a4b", "5h5i", "7c7d", "4i5h", "6d6e", "2c2b+", "1c2b", "P*2d", "P*2g", "2h2g", "3c3d", "2d2c+", "2b7g+", "2c3b", "7g9i", "2g2a+", "5a6b", "3b4b", "9i8i", "G*6d", "7a7b", "4b5b", "6a5b", "S*7a"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "1c1d", "4i5h", "9c9d", "3i4h", "1d1e", "5i4i", "2c2d", "2g2f", "9d9e", "2f2e", "2d2e", "2h2e", "4a3b", "1g1f", "P*2h", "2e2h", "7c7d", "P*2c", "2b1c", "1f1e", "6c6d", "2h2e", "3a4b", "1e1d", "1c3a", "7g5e", "8e8f", "5e6d", "8f8g+", "6d8b+", "7a8b", "R*2b", "3b2b", "2c2b+", "8g7h", "2b3a", "7h6i", "2e2a+", "6i6h", "G*6c", "R*6i", "B*5i", "6h5i", "5h5i", "6i5i+", "4h5i", "G*3h", "4i3h"], end: "resignation", evidence: "native-search" }, { moves: ["7g7f", "8c8d", "7i6h", "8d8e", "8h7g", "1c1d", "4i5h", "9c9d", "3i4h", "1d1e", "5i4i", "2c2d", "2g2f", "9d9e", "2f2e", "2d2e", "2h2e", "4a3b", "1g1f", "P*2h", "2e2h", "7c7d", "P*2c", "2b1c", "1f1e", "6c6d", "2h2e", "3a4b", "1e1d", "1c3a", "7g5e", "8e8f", "5e6d", "8f8g+", "6d8b+", "7a8b", "R*2b", "3b2b", "2c2b+", "8g7h", "2b3a", "7h6i", "2e2a+", "6i6h", "5h6h", "R*7i", "G*6i", "7i8i", "3a4a", "5a6b", "4a4b", "P*2h", "4i5h", "2h2i+", "S*6c", "6b6c", "2a6a", "6c5d", "B*7b", "N*6c", "7b6c+", "5d5e", "5g5f", "5e4d", "G*4e"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "7g7f", "8f7f", "2e2d", "P*8g", "8h5e", "8g8h+", "2h8h", "P*8g", "8h8g", "7f7e", "5e6f", "7e2e", "8g8a+", "2e2i", "8a9a", "3c3d", "6f9c+", "5a6b", "P*7d", "2b9i+", "9a7a", "6a7a", "7d7c+", "6b6a", "7c6c", "9i8i", "9c7a", "6a7a", "G*7b"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "2g2f", "8d8e", "2f2e", "8e8f", "8g8f", "8b8f", "7g7f", "8f7f", "2e2d", "P*8g", "8h6f", "7f6f", "6g6f", "3c3d", "R*6e", "6c6d", "2d2c+", "P*2g", "2h2g", "6d6e", "2c2b", "8g8h", "2b2a", "8h8i+", "2a3a", "4a3a", "7i6h", "5a4b", "S*2b", "N*3e", "2b3a", "4b3a", "B*2b", "3a3b", "G*3c", "3b4a", "2b3a+", "4a5a", "3a5c", "3e4g", "5i4h", "6a5b", "2g2a", "R*4a", "2a4a", "5a4a", "R*3a"], end: "checkmate", evidence: "native-search" }, { moves: ["8c8d", "5g5f", "8d8e", "7g7f", "8e8f", "8g8f", "8b8f", "6i7h", "8f7f", "2h5h", "3c3d", "8h2b", "3a2b", "B*6e", "B*9e", "5i6i", "7f8f", "P*8g", "8f8b", "6e4c+", "2a3c", "4c5c", "7a6b", "5c4d", "9c9d", "5f5e", "6a5b", "3i4h", "7c7d", "5e5d", "5a4b", "9g9f", "9e8d", "5h5f", "5b4c", "4d6b", "8d6b", "S*5c", "4c5c", "5d5c+", "4b3b", "5c6b", "8b6b", "B*5d", "3b3a", "G*2a", "3a4b", "2a2b", "P*8h", "5d3b+", "4a3b", "S*5c", "4b4a", "5c6b+"], end: "resignation", evidence: "native-search" }] }], rank: "9th Dan", profile: { id: 7, depth: 5, variant: 1, resignation: 2, randomThreshold: 2 } }, { id: "ranked-29", name: "Houo", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2g2f", "3c3d", "7g7f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "2b8h+", "7i8h", "3a2b", "2d2h", "2b2c", "P*2d", "2c1d", "3i3h", "7a7b", "1g1f", "2a3c", "1f1e", "B*5e", "1e1d", "5e8h+", "2d2c+", "8h8i", "2c3b", "4b3b", "B*2a", "3b4a", "2a4c+", "3c2e", "S*4b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "7g7f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "2b8h+", "7i8h", "3a2b", "2d2h", "2b2c", "P*2d", "2c1d", "1g1f", "B*9e", "5i5h", "2a3c", "1f1e", "1d2e", "2i1g", "P*2f", "3i4h", "2f2g+", "2h2g", "2e1f", "2g2i", "9e8d", "6i7i", "7a6b", "2d2c+", "3b3a", "B*2d", "4b4a", "2d3c+", "7c7d", "2c3b", "3a3b", "2i2a+", "3b3a", "2a3a", "4a3a", "G*3b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h7h", "2b8h+", "7i8h", "B*4e", "B*3f", "4e6g+", "4i5h", "6g7h", "6i7h", "7a6b", "B*5e", "R*1b", "3f4e", "3a3b", "3g3f", "3b3c", "5e3c+", "2a3c", "4e3d", "B*3b", "3f3e", "6c6d", "3d5f", "5c5d", "3e3d", "5d5e", "5f6g", "5a4b", "3d3c+", "4b3c", "P*3d", "3c4d", "N*3f", "4d3e", "3d3c+", "3e3f", "3c3b", "4a3b", "S*2f", "N*4e", "3i3h", "2c2d", "3h3g", "4e3g", "B*4e"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "7g7f", "4a3b", "2f2e", "5a4b", "2e2d", "2c2d", "2h2d", "2b8h+", "7i8h", "3a2b", "2d2h", "2b2c", "P*2d", "2c1d", "1g1f", "B*9e", "5i5h", "2a3c", "1f1e", "1d2e", "2i1g", "P*2f", "3i4h", "2f2g+", "2h2g", "2e1f", "2g2i", "9e8d", "2d2c+", "3b3a", "2c3c", "4b3c", "N*4e", "3c4d", "2i2c+", "1f1g", "1i1g", "3a2b", "B*2f", "4d4e", "2c4c", "4e5e", "S*5f", "5e6d", "2f5c+", "6d7d", "5c6c"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "2h7h", "2b8h+", "7i8h", "B*4e", "B*3f", "4e6g+", "4i5h", "6g7h", "6i7h", "7a6b", "B*5e", "R*1b", "3f4e", "3a3b", "3g3f", "3b3c", "5e3c+", "2a3c", "4e3d", "B*3b", "3d6g", "5a4b", "8h7g", "4a5b", "3f3e", "3b4a", "3i4h", "P*3f", "3e3d", "3c2e", "2g2f", "2e3g", "4h3g", "3f3g+", "2i3g", "S*2h", "3g2e", "4b3a", "3d3c+", "2h1i+", "N*3d", "L*2a", "2e1c+", "1i2i", "S*2b", "1b2b", "1c2b", "2a2b", "3c2b"], end: "checkmate", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "2f2e", "4a3b", "2e2d", "2c2d", "2h2d", "3b3c", "2d2h", "1c1d", "6i6h", "5a4b", "P*2c", "2b1c", "7g7f", "4b3b", "1g1f", "1c3e", "3g3f", "3e4d", "8h4d", "4c4d", "B*2b", "1a1c", "2b3a", "3b3a", "S*2b", "3a3b", "2b3c+", "3b3c", "2c2b+", "8b2b", "G*4c", "3c4c", "2h2b+", "S*3b", "R*3a", "G*4a", "3a4a+", "3b4a", "2b2a", "B*3b", "N*5e", "4c5d", "2a2d", "5d5e", "2d1c", "5e6d", "G*7e", "6d5d", "L*5f", "5d4e", "1c2d"], end: "resignation", evidence: "native-search" }, { moves: ["2g2f", "3c3d", "7g7f", "4a3b", "8h7g", "2b7g+", "8i7g", "3a2b", "B*4e", "B*5d", "4e5d", "5c5d", "B*6e", "5d5e", "4g4f", "2b3c", "3i4h", "6c6d", "6e5d", "6a5b", "4i5h", "5a4b", "5i4i", "7a6b", "5d3f", "6b5c", "7i8h", "4b3a", "3f2g", "3a2b", "2f2e", "5c4b", "4h4g", "4b3a", "4f4e", "5b5c", "4g4f", "5c5d", "4i3i", "2c2d", "2e2d", "1c1d", "4e4d", "5d4d", "2g6c+", "B*5d", "6c5d", "4d5d", "B*6c", "5d5c", "6c4a+", "1a1b", "2d2c+", "2b1a", "2c3c", "P*2g", "2h2g", "B*5d", "4a3b", "8b3b", "2g2a+", "1a2a", "3c3b", "2a3b", "R*2e", "3a2b", "S*4a", "3b4a", "2e2b+", "S*3a", "N*3c", "4a5a", "S*6b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i7h", "5a4b", "3g3f", "4b3b", "3f3e", "3d3e", "2h3h", "2c2d", "3h3e", "3b2c", "3e3h", "1c1d", "3i4h", "9c9d", "6i5h", "1d1e", "5i6i", "3a3b", "4g4f", "7a6b", "4f4e", "4d4e", "8h2b+", "2c2b", "B*8h", "P*3c", "P*3d", "2b2c", "3d3c+", "3b3c", "8h3c+", "2a3c", "P*3d", "B*8h", "3d3c+", "2c1b", "S*2c"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i7h", "5a4b", "3g3f", "4b3b", "3f3e", "3d3e", "2h3h", "2c2d", "3h3e", "3b2c", "3e3h", "1c1d", "3i4h", "9c9d", "6i5h", "1d1e", "5i6i", "3a3b", "4g4f", "7a6b", "4f4e", "4d4e", "8h2b+", "2c2b", "B*8h", "P*3c", "P*3d", "2b2c", "3d3c+", "3b3c", "8h3c+", "2a3c", "P*3d", "B*8h", "3d3c+", "2c1b", "7h7g", "8h9i+", "S*2c", "1b1c", "3h3e", "L*1d", "2c1d", "1c1d", "N*2f", "1d1c", "L*1d"], end: "checkmate", evidence: "native-search" }] }], rank: "10th Dan", profile: { id: 10, depth: 6, variant: 2, resignation: 2, randomThreshold: 0 } }, { id: "ranked-30", name: "Seio", capturesToHand: true, startingSides: ["b", "w"], starts: [{ sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1", lines: [{ moves: ["2h4h", "3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "5g5f", "5a6b", "6h5g", "2a3c", "5i6h", "3a3b", "6h7i", "7c7d", "8h5e", "8a7c", "4h7h", "5c5d", "5e6f", "6a5b", "7f7e", "7c6e", "7e7d", "6e5g", "7d7c+", "6b5a", "6f5g", "3c4e", "7c6c", "4e5g", "7h7a+", "B*6a", "N*5c", "5g6i+", "7i6i", "G*6b", "5c6a+", "6b6a", "7a6a", "5a6a", "B*7b", "6a7a", "G*8a"], end: "checkmate", evidence: "native-search" }, { moves: ["2h4h", "3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "5g5f", "5a6b", "6h5g", "2a3c", "5i6h", "3a3b", "6h7i", "7c7d", "8h5e", "8a7c", "4h7h", "5c5d", "5e6f", "6a5b", "7f7e", "7c6e", "7e7d", "6e5g", "7d7c+", "6b5a", "6f5g", "3c4e", "5g4f", "5b4c", "7c6c", "S*8b", "6c7c", "9a9b", "7c8b", "7a8b", "N*6c", "5a6b", "4f8b+", "6b6c", "7h7c+", "6c5b", "S*6c", "5b5a", "S*6b", "4b6b", "7c6b"], end: "checkmate", evidence: "native-search" }, { moves: ["7g7f", "3c3d", "4i5h", "4c4d", "5g5f", "8b4b", "7i6h", "5a6b", "3i4h", "4a5b", "5i4i", "7a7b", "6h5g", "4d4e", "8h7g", "2b7g+", "8i7g", "6b7a", "6i7h", "7a8b", "4i3i", "3d3e", "B*6f", "3a2b", "9g9f", "2b3c", "7g8e", "4b1b", "9f9e", "3c4b", "8e9c+", "9a9c", "9e9d", "9c9d", "9i9d", "P*9b", "L*9h", "9b9c", "9d9c+", "8b7a", "9c9b", "4b5a", "9h9c+", "7a6b", "9c8b", "5a4b", "9b8a", "7b8a", "8b8a", "6b7b", "6f9c+", "7b8a", "S*8b", "8a7b", "N*6e", "5b6b", "7h8h", "L*8a", "8b8a", "7b8a", "L*8f", "L*8b", "8f8c+", "8b8c", "9c8c", "6a7b", "8c9c", "6c6d", "L*8e", "8a9a", "8e8c+", "7b8c", "9c8c", "S*8a", "P*9b", "8a9b", "G*8b"], end: "checkmate", evidence: "native-search" }] }, { sfen: "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1", lines: [{ moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "5g5f", "4a5b", "6h5g", "3a3b", "5i6h", "2a3c", "6h7i", "7c7d", "8h5e", "8a7c", "4h7h", "5c5d", "5e6f", "6c6d", "7f7e", "6d6e", "7e7d", "6e6f", "7d7c+", "6b5a", "5g6f", "B*2d", "7i8h", "3c2e", "N*6c", "5b6c", "7c6c", "N*5g", "G*5c", "5g4i+", "7h7a"], end: "resignation", evidence: "native-search" }, { moves: ["3c3d", "7g7f", "4c4d", "7i6h", "8b4b", "2h4h", "5a6b", "5g5f", "4a5b", "6h5g", "3a3b", "5i6h", "2a3c", "6h7i", "7c7d", "8h5e", "8a7c", "7f7e", "7d7e", "4h7h", "5c5d", "5e6f", "7a7b", "6f7e", "5b5c", "P*7d", "7c6e", "5g6f", "6c6d", "6f6e", "6d6e", "7d7c+", "7b7c", "7e5c", "6b5c", "7h7c+", "5c5b", "G*5c", "5b4a", "5c4b", "4a4b", "R*8a", "S*7b", "S*5c", "4b4c", "8a6a+", "B*2d", "7i8h"], end: "resignation", evidence: "native-search" }] }], rank: "Shogi King", profile: { id: 1, depth: 6, variant: 0, resignation: 2, randomThreshold: 0 } }] };

  // src/shogi-game/rules.mjs
  var START_SFEN = "lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1";
  var HAND_TYPES = Object.freeze(["R", "B", "G", "S", "N", "L", "P"]);
  var FILES = "987654321";
  var RANKS = "abcdefghi";
  var PIECES = "PLNSGBRK";
  var PROMOTABLE = "PLNSBR";
  var SQUARES = [...RANKS].flatMap((rank) => [...FILES].map((file) => file + rank));
  var ORTHOGONAL = [[0, -1], [-1, 0], [1, 0], [0, 1]];
  var DIAGONAL = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  var DIRECTIONS = [...ORTHOGONAL, ...DIAGONAL];
  var STEPS = {
    P: [[0, -1]],
    N: [[-1, -2], [1, -2]],
    S: [[-1, -1], [0, -1], [1, -1], [-1, 1], [1, 1]],
    G: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [0, 1]],
    K: DIRECTIONS,
    "+B": ORTHOGONAL,
    "+R": DIAGONAL
  };
  var RAYS = { L: [[0, -1]], B: DIAGONAL, R: ORTHOGONAL, "+B": DIAGONAL, "+R": ORTHOGONAL };
  var SHAPES = ["P", "L", "N", "S", "G", "B", "R", "K", "+B", "+R"];
  var OTHER_SIDE = { b: "w", w: "b" };
  var key = (type, promoted) => promoted ? "PLNS".includes(type) ? "G" : `+${type}` : type;
  var inside = (col, row) => col >= 0 && col < 9 && row >= 0 && row < 9;
  var square = (col, row) => row * 9 + col;
  var rowAt = (index) => Math.floor(index / 9);
  function makeRays(col, row, directions, forward) {
    return directions.map(([dx, dy]) => {
      const ray = [];
      for (let x = col + dx, y = row + dy * forward; inside(x, y); x += dx, y += dy * forward) {
        ray.push(square(x, y));
      }
      return ray;
    });
  }
  function buildGeometry(shape, side) {
    const forward = side === "b" ? 1 : -1;
    return SQUARES.map((_, index) => {
      const col = index % 9;
      const row = rowAt(index);
      const steps = (STEPS[shape] ?? []).map(([dx, dy]) => [col + dx, row + dy * forward]);
      return {
        steps: steps.filter(([x, y]) => inside(x, y)).map(([x, y]) => square(x, y)),
        rays: makeRays(col, row, RAYS[shape] ?? [], forward)
      };
    });
  }
  var GEOMETRY = Object.fromEntries(["b", "w"].map((side) => [
    side,
    Object.fromEntries(SHAPES.map((shape) => [shape, buildGeometry(shape, side)]))
  ]));
  var KING_RAYS = SQUARES.map((_, index) => makeRays(index % 9, rowAt(index), DIRECTIONS, 1));
  var PIECE = Object.fromEntries(["b", "w"].map((side) => [
    side,
    Object.fromEntries([...PIECES].flatMap((type) => [false, true].map((promoted) => [
      `${type}${promoted ? "+" : ""}`,
      Object.freeze({ type, side, promoted })
    ])))
  ]));
  function squareAt(index) {
    return SQUARES[index];
  }
  function squareIndex(coordinate) {
    return typeof coordinate === "string" && /^[1-9][a-i]$/.test(coordinate) ? square(FILES.indexOf(coordinate[0]), RANKS.indexOf(coordinate[1])) : -1;
  }
  function pieceAt(position, coordinate) {
    return position.board[squareIndex(coordinate)] ?? null;
  }
  function emptyHand() {
    return Object.fromEntries(HAND_TYPES.map((type) => [type, 0]));
  }
  function decodeRank(rank) {
    const tokens = rank.match(/(?:\+?[plnsgbrk]|[1-9])/gi) ?? [];
    if (tokens.join("") !== rank) throw new Error(`Invalid Shogi rank ${rank}`);
    const result = tokens.flatMap((token) => {
      if (token.length === 1 && token >= "1" && token <= "9") return Array(Number(token)).fill(null);
      const promoted = token[0] === "+";
      const letter = token.at(-1);
      const type = letter.toUpperCase();
      if (promoted && !PROMOTABLE.includes(type)) throw new Error(`Invalid promotion ${token}`);
      return PIECE[letter === type ? "b" : "w"][`${type}${promoted ? "+" : ""}`];
    });
    if (result.length !== 9) throw new Error(`Invalid Shogi rank ${rank}`);
    return result;
  }
  function decodeHands(contents) {
    const hands = { b: emptyHand(), w: emptyHand() };
    if (contents === "-") return hands;
    const tokens = contents.match(/(?:[1-9]\d*)?[plnsgbr]/gi) ?? [];
    if (tokens.join("") !== contents) throw new Error("Invalid Shogi hand");
    for (const token of tokens) {
      const letter = token.at(-1);
      const type = letter.toUpperCase();
      const hand2 = hands[letter === type ? "b" : "w"];
      const count = Number(token.slice(0, -1) || 1);
      if (count > 40 || hand2[type]) throw new Error("Invalid Shogi hand count");
      hand2[type] = count;
    }
    return hands;
  }
  function parseSfen(sfen, options2 = {}) {
    const [ranks, turn, holdings, ply, extra] = sfen.trim().split(/\s+/);
    const moveNumber = Number(ply);
    if (ranks?.split("/").length !== 9 || turn !== "b" && turn !== "w" || !holdings || extra || !/^[1-9]\d*$/.test(ply) || !Number.isSafeInteger(moveNumber)) {
      throw new Error("Expected Shogi board, turn, hands, and move number");
    }
    const board = ranks.split("/").flatMap(decodeRank);
    const kings = { b: -1, w: -1 };
    board.forEach((piece, index) => {
      if (piece?.type !== "K") return;
      if (kings[piece.side] >= 0) throw new Error("Duplicate Shogi king");
      kings[piece.side] = index;
    });
    if (kings.b < 0 || kings.w < 0) throw new Error("Shogi requires both kings");
    return {
      board,
      hands: decodeHands(holdings),
      kings,
      turn,
      moveNumber,
      capturesToHand: options2.capturesToHand ?? options2.captureToHand ?? true
    };
  }
  function encodeRank(rank) {
    let output = "";
    let blanks = 0;
    for (const piece of rank) {
      if (!piece) {
        blanks++;
        continue;
      }
      if (blanks) output += String(blanks);
      const letter = piece.side === "b" ? piece.type : piece.type.toLowerCase();
      output += piece.promoted ? `+${letter}` : letter;
      blanks = 0;
    }
    return output + (blanks ? String(blanks) : "");
  }
  function encodeHands(hands) {
    let output = "";
    for (const side of ["b", "w"]) {
      for (const type of HAND_TYPES) {
        const count = hands[side][type];
        if (count > 1) output += String(count);
        if (count) output += side === "b" ? type : type.toLowerCase();
      }
    }
    return output || "-";
  }
  function positionKey(position) {
    const ranks = [...RANKS].map((_, i) => encodeRank(position.board.slice(i * 9, i * 9 + 9)));
    return `${ranks.join("/")} ${position.turn} ${encodeHands(position.hands)}`;
  }
  function toSfen(position) {
    return `${positionKey(position)} ${position.moveNumber}`;
  }
  function parseUsi(usi) {
    const match = /^(?:([1-9][a-i])|([PLNSGBR])\*)([1-9][a-i])(\+)?$/.exec(usi);
    if (!match || match[2] && match[4]) throw new Error(`Invalid Shogi move ${usi}`);
    return { from: match[1] ?? null, to: match[3], drop: match[2] ?? null, promote: Boolean(match[4]) };
  }
  function attacked(board, target, side) {
    const rays = KING_RAYS[target];
    const geometry = GEOMETRY[side];
    for (let direction = 0; direction < rays.length; direction++) {
      for (const from of rays[direction]) {
        const piece = board[from];
        if (!piece) continue;
        if (piece.side !== side) break;
        const shape = key(piece.type, piece.promoted);
        const motion = geometry[shape][from];
        if (motion.steps.includes(target)) return true;
        if (motion.rays.some((ray) => ray.includes(target))) return true;
        break;
      }
    }
    const row = rowAt(target) + (side === "b" ? 2 : -2);
    if (row < 0 || row >= 9) return false;
    const col = target % 9;
    for (const fromCol of [col - 1, col + 1]) {
      if (fromCol < 0 || fromCol >= 9) continue;
      const piece = board[square(fromCol, row)];
      if (piece?.side === side && piece.type === "N" && !piece.promoted) return true;
    }
    return false;
  }
  function isInCheck(position, side = position.turn) {
    return attacked(position.board, position.kings[side], OTHER_SIDE[side]);
  }
  function inPromotionZone(index, side) {
    return side === "b" ? index < 27 : index >= 54;
  }
  function forcedPromotion(type, index, side) {
    const remaining = side === "b" ? rowAt(index) : 8 - rowAt(index);
    return type === "N" && remaining < 2 || (type === "P" || type === "L") && remaining === 0;
  }
  function moveFrom(from, to, promote) {
    return { from, to, promote, drop: null, usi: `${SQUARES[from]}${SQUARES[to]}${promote ? "+" : ""}` };
  }
  function* destinations(board, geometry, side) {
    for (const to of geometry.steps) {
      if (board[to]?.side !== side && board[to]?.type !== "K") yield to;
    }
    for (const ray of geometry.rays) {
      for (const to of ray) {
        const target = board[to];
        if (target?.side !== side && target?.type !== "K") yield to;
        if (target) break;
      }
    }
  }
  function* boardMoves(position, board, side) {
    const enemy = OTHER_SIDE[side];
    const geometry = GEOMETRY[side];
    const king = position.kings[side];
    for (let from = 0; from < board.length; from++) {
      const piece = board[from];
      if (piece?.side !== side) continue;
      const shape = key(piece.type, piece.promoted);
      for (const to of destinations(board, geometry[shape][from], side)) {
        const before = board[to];
        board[from] = null;
        board[to] = piece;
        const safe = !attacked(board, piece.type === "K" ? to : king, enemy);
        board[from] = piece;
        board[to] = before;
        if (!safe) continue;
        if (!piece.promoted && PROMOTABLE.includes(piece.type) && (inPromotionZone(from, side) || inPromotionZone(to, side))) {
          yield moveFrom(from, to, true);
        }
        if (piece.promoted || !forcedPromotion(piece.type, to, side)) yield moveFrom(from, to, false);
      }
    }
  }
  function* drops(position, board, side) {
    const enemy = OTHER_SIDE[side];
    const pawnFiles = /* @__PURE__ */ new Set();
    if (position.hands[side].P) {
      board.forEach((piece, index) => {
        if (piece?.side === side && piece.type === "P" && !piece.promoted) pawnFiles.add(index % 9);
      });
    }
    for (const type of HAND_TYPES) {
      if (!position.hands[side][type]) continue;
      for (let to = 0; to < board.length; to++) {
        if (board[to] || forcedPromotion(type, to, side) || type === "P" && pawnFiles.has(to % 9)) continue;
        board[to] = PIECE[side][type];
        const safe = !attacked(board, position.kings[side], enemy);
        const pawnChecks = type === "P" && GEOMETRY[side].P[to].steps[0] === position.kings[enemy];
        const pawnMate = safe && pawnChecks && boardMoves(position, board, enemy).next().done;
        board[to] = null;
        if (safe && !pawnMate) yield { from: -1, to, promote: false, drop: type, usi: `${type}*${SQUARES[to]}` };
      }
    }
  }
  function* legalCandidates(position) {
    const board = position.board.slice();
    yield* boardMoves(position, board, position.turn);
    if (position.capturesToHand) yield* drops(position, board, position.turn);
  }
  function legalMoves(position) {
    return Array.from(legalCandidates(position), (move) => move.usi);
  }
  function advanceLegalMove(position, move) {
    const side = position.turn;
    const board = position.board.slice();
    const hands = { ...position.hands };
    let kings = position.kings;
    if (move.drop) {
      board[move.to] = PIECE[side][move.drop];
      hands[side] = { ...hands[side], [move.drop]: hands[side][move.drop] - 1 };
    } else {
      const piece = board[move.from];
      const capture = board[move.to];
      if (capture && position.capturesToHand) {
        hands[side] = { ...hands[side], [capture.type]: hands[side][capture.type] + 1 };
      }
      if (piece.type === "K") kings = { ...kings, [side]: move.to };
      board[move.to] = move.promote ? PIECE[side][`${piece.type}+`] : piece;
      board[move.from] = null;
    }
    return { board, hands, kings, turn: OTHER_SIDE[side], moveNumber: position.moveNumber + 1, capturesToHand: position.capturesToHand };
  }
  function applyMove(position, usi) {
    for (const move of legalCandidates(position)) {
      if (move.usi === usi) return advanceLegalMove(position, move);
    }
    throw new Error(`Illegal Shogi move ${usi}`);
  }
  function repeatedOutcome(position, history) {
    if (history.length < 4) return null;
    const target = positionKey(position);
    let repetitions = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      if (positionKey(history[i]) !== target) continue;
      repetitions++;
      if (repetitions !== 4) continue;
      const span = history.slice(i + 1);
      for (const side of ["b", "w"]) {
        const replies = span.filter((previous) => previous.turn === OTHER_SIDE[side]);
        if (replies.length && replies.every((previous) => isInCheck(previous))) {
          return { reason: "perpetual-check", winner: OTHER_SIDE[side] };
        }
      }
      return { reason: "repetition", winner: null };
    }
    return null;
  }
  function getOutcome(position, history = [position]) {
    if (legalCandidates(position).next().done) {
      const reason = isInCheck(position) ? "checkmate" : "no-legal-move";
      return { reason, winner: OTHER_SIDE[position.turn] };
    }
    return repeatedOutcome(position, history);
  }

  // src/shogi-game/board-view.mjs
  var FILES2 = "987654321";
  var RANKS2 = "abcdefghi";
  var SVG = "http://www.w3.org/2000/svg";
  var NAMES = {
    P: "Pawn",
    L: "Lance",
    N: "Knight",
    S: "Silver",
    G: "Gold",
    B: "Bishop",
    R: "Rook",
    K: "King"
  };
  var HAND_ORDER = ["R", "B", "G", "S", "N", "L", "P"];
  function moveLabel(position, move) {
    const { from, to, drop, promote } = parseUsi(move);
    if (drop) return `Drop ${NAMES[drop].toLowerCase()} on ${to}`;
    const piece = pieceAt(position, from);
    const name = piece.promoted ? `Promoted ${NAMES[piece.type].toLowerCase()}` : NAMES[piece.type];
    return `${name} ${from} ${pieceAt(position, to) ? "\xD7" : "\u2192"} ${to}${promote ? ", promote" : ""}`;
  }
  function pieceImage(piece) {
    const image = document.createElement("img");
    const stem = piece.type === "K" && piece.side === "w" ? "king-opponent" : NAMES[piece.type].toLowerCase();
    image.src = define_SHOGI_PIECE_ART_default[`${piece.promoted ? "promoted-" : ""}${stem}`];
    image.alt = "";
    image.draggable = false;
    image.className = "shogi-piece";
    image.dataset.side = piece.side;
    return image;
  }
  function center(square2) {
    return { x: 10 + 20 * FILES2.indexOf(square2[0]), y: 10 + 20 * RANKS2.indexOf(square2[1]) };
  }
  function arrowPath(move, handOrigin) {
    if (!move) return "";
    const { from, to } = parseUsi(move);
    const end = center(to);
    const start = from ? center(from) : handOrigin;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    const dx = Math.cos(angle), dy = Math.sin(angle);
    const x = end.x - dx * 3, y = end.y - dy * 3;
    return `M ${start.x + dx * 3} ${start.y + dy * 3} L ${x} ${y} M ${x - dx * 6 + dy * 4} ${y - dy * 6 - dx * 4} L ${x} ${y} L ${x - dx * 6 - dy * 4} ${y - dy * 6 + dx * 4}`;
  }
  function hand(parent, side, onHand, signal) {
    const buttons = /* @__PURE__ */ new Map();
    for (const type of HAND_ORDER) {
      const button = document.createElement("button");
      const count = document.createElement("span");
      button.type = "button";
      button.className = "shogi-hand-piece";
      button.append(pieceImage({ type, side }), count);
      button.addEventListener("click", () => onHand(type, side), { signal });
      buttons.set(type, { button, count });
      parent.append(button);
    }
    const empty = document.createElement("span");
    empty.className = "shogi-hand-empty";
    empty.textContent = "No pieces";
    parent.append(empty);
    return { buttons, empty };
  }
  function createBoardView({ board, ownHand, cpuHand, onSquare, onHand, signal }) {
    const hands = { b: hand(ownHand, "b", onHand, signal), w: hand(cpuHand, "w", onHand, signal) };
    const squares = [];
    let focusIndex = squareIndex("5e");
    let animation;
    let arrows;
    const guides = document.createElementNS(SVG, "svg");
    guides.setAttribute("viewBox", "0 0 180 180");
    guides.setAttribute("preserveAspectRatio", "none");
    guides.setAttribute("aria-hidden", "true");
    guides.classList.add("shogi-guides");
    const last = document.createElementNS(SVG, "path");
    const next = document.createElementNS(SVG, "path");
    next.classList.add("shogi-next-arrow");
    guides.append(last, next);
    function focus(index) {
      squares[focusIndex].tabIndex = -1;
      focusIndex = index;
      squares[focusIndex].tabIndex = 0;
    }
    for (let rank = 0; rank < 9; rank++) {
      const row = document.createElement("div");
      row.className = "shogi-rank";
      row.setAttribute("role", "row");
      for (let file = 0; file < 9; file++) {
        const index = rank * 9 + file;
        const button = document.createElement("button");
        const cell = document.createElement("div");
        cell.setAttribute("role", "gridcell");
        button.type = "button";
        button.dataset.square = squareAt(index);
        button.className = "shogi-square";
        button.tabIndex = index === focusIndex ? 0 : -1;
        button.addEventListener("focus", () => focus(index), { signal });
        button.addEventListener("click", () => onSquare(button.dataset.square), { signal });
        cell.append(button);
        row.append(cell);
        squares.push(button);
      }
      board.append(row);
    }
    board.append(guides);
    board.addEventListener("keydown", (event) => {
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -9, ArrowDown: 9 }[event.key];
      if (!delta || !event.target.matches(".shogi-square")) return;
      event.preventDefault();
      if (delta === -1 && focusIndex % 9 === 0 || delta === 1 && focusIndex % 9 === 8) return;
      const target = squares[focusIndex + delta];
      target?.focus();
    }, { signal });
    function render(position, { preview, lastMove, options: options2 = [], selected = "", captureSide } = {}) {
      const destinations2 = new Set(options2.map((move) => parseUsi(move).to));
      const example = preview && parseUsi(preview);
      for (let index = 0; index < squares.length; index++) {
        const button = squares[index];
        const square2 = button.dataset.square;
        const piece = position.board[index];
        const name = piece ? `${piece.side === "b" ? "Your" : "CPU"} ${piece.promoted ? "promoted " : ""}${NAMES[piece.type].toLowerCase()}` : "empty";
        const destination = destinations2.has(square2);
        const previewSquare = square2 === example?.from || square2 === example?.to;
        button.setAttribute("aria-label", `${square2}, ${name}${destination ? ", move destination" : ""}${previewSquare ? ", suggested move" : ""}`);
        button.classList.toggle("shogi-destination", destination);
        button.classList.toggle("shogi-preview-square", previewSquare);
        button.classList.toggle("shogi-selected-square", selected === square2);
        const key2 = piece && `${piece.side}${piece.type}${Number(piece.promoted)}`;
        if (key2 !== button.pieceKey) {
          button.pieceKey = key2;
          button.replaceChildren(...piece ? [pieceImage(piece)] : []);
        }
      }
      for (const [side, { buttons, empty }] of Object.entries(hands)) {
        let any = false;
        for (const [type, { button, count }] of buttons) {
          const n = position.hands[side][type] || 0;
          button.hidden = !n;
          if (!n) continue;
          any = true;
          count.textContent = n;
          button.disabled = captureSide !== side;
          button.setAttribute("aria-pressed", String(selected === `${type}*` && captureSide === side));
          button.setAttribute("aria-label", `${n} ${NAMES[type].toLowerCase()}${n > 1 ? "s" : ""} in ${side === "b" ? "your" : "the CPU\u2019s"} hand`);
        }
        empty.hidden = any;
      }
      arrows = { preview, lastMove, side: position.turn };
      drawArrows();
    }
    function drawArrows() {
      if (!arrows) return;
      const { preview, lastMove, side } = arrows;
      last.setAttribute("d", preview === lastMove ? "" : pathFrom(lastMove, side === "b" ? "w" : "b"));
      next.setAttribute("d", pathFrom(preview, side));
    }
    function pathFrom(move, side) {
      if (!move) return "";
      const { drop, to } = parseUsi(move);
      if (!drop) return arrowPath(move);
      const rect = board.getBoundingClientRect();
      const origin = before(move, side);
      const point = origin?.width && rect.width ? {
        x: (origin.left + origin.width / 2 - rect.left) * 180 / rect.width,
        y: (origin.top + origin.height / 2 - rect.top) * 180 / rect.height
      } : { x: center(to).x, y: side === "b" ? 184 : -4 };
      return arrowPath(move, point);
    }
    function before(move, side) {
      const { from, drop } = parseUsi(move);
      const cell = from ? squares[squareIndex(from)] : hands[side].buttons.get(drop)?.button;
      return cell?.querySelector("img")?.getBoundingClientRect();
    }
    function animate(move, origin, motion = true) {
      animation?.cancel();
      if (!motion || !origin?.width || matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
      const image = squares[squareIndex(parseUsi(move).to)].firstElementChild;
      if (!image?.animate) return Promise.resolve();
      const end = image.getBoundingClientRect();
      const dx = origin.left + (origin.width - end.width) / 2 - end.left;
      const dy = origin.top + (origin.height - end.height) / 2 - end.top;
      if (!end.width) return Promise.resolve();
      animation = image.animate([
        { translate: `${dx}px ${dy}px`, scale: String(origin.width / end.width) },
        { translate: "0px 0px", scale: "1" }
      ], { duration: 200, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
      return animation.finished.catch(() => {
      });
    }
    const stopAnimation = () => animation?.cancel();
    const sizes = new ResizeObserver(drawArrows);
    for (const element of [board, ownHand, cpuHand]) sizes.observe(element);
    signal.addEventListener("abort", () => {
      stopAnimation();
      sizes.disconnect();
    }, { once: true });
    return { render, before, animate, stopAnimation, focus: () => squares[focusIndex].focus({ preventScroll: true }) };
  }

  // src/shogi-game/board-layout.mjs
  function mountShogiBoardLayout(game, signal) {
    const button = game.querySelector("[data-shogi-expand]");
    button.addEventListener("click", () => {
      const fullWidth = game.toggleAttribute("data-shogi-expanded");
      button.setAttribute("aria-pressed", String(fullWidth));
    }, { signal });
  }

  // src/shogi-game/match.mjs
  var ShogiMatch = class {
    constructor(sfen, { capturesToHand = true, lines = [] } = {}) {
      this.start = sfen;
      this.lines = lines;
      this.positions = [parseSfen(sfen, { capturesToHand })];
      this.moves = [];
    }
    get position() {
      return this.positions.at(-1);
    }
    get lastMove() {
      return this.moves.at(-1);
    }
    get continuations() {
      return this.lines.filter((line) => this.moves.every((move, index) => line.moves[index] === move));
    }
    get routeMoves() {
      return [...new Set(this.continuations.map((line) => line.moves[this.moves.length]).filter(Boolean))];
    }
    get outcome() {
      return this.resigned ? { winner: "b", reason: "resignation" } : getOutcome(this.position, this.positions);
    }
    get recordedResignation() {
      return this.continuations.some((line) => line.moves.length === this.moves.length && line.end === "resignation");
    }
    get legal() {
      if (this.#cachedPosition !== this.position) {
        this.#cachedPosition = this.position;
        this.#cachedMoves = legalMoves(this.position);
      }
      return this.#cachedMoves;
    }
    #cachedPosition;
    #cachedMoves;
    play(move) {
      this.positions.push(applyMove(this.position, move));
      this.moves.push(move);
    }
    resignCpu() {
      this.resigned = true;
    }
    back() {
      if (!this.moves.length) return;
      this.resigned = false;
      this.moves.pop();
      this.positions.pop();
    }
    undoTurn() {
      if (!this.positions.slice(0, -1).some((position) => position.turn === "b")) return;
      do
        this.back();
      while (this.moves.length && this.position.turn !== "b");
    }
    get canUndoTurn() {
      return this.positions.slice(0, -1).some((position) => position.turn === "b");
    }
  };

  // src/shogi-game/practice-search.mjs
  var MATERIAL = { P: 100, L: 290, N: 320, S: 430, G: 520, B: 830, R: 1e3, K: 0 };
  var PROMOTED = { P: 500, L: 510, N: 510, S: 550, B: 1130, R: 1350 };
  var MATE = 1e5;
  var INTERRUPTED = /* @__PURE__ */ Symbol("search limit");
  var MIN_DIFFICULTY = 1;
  var MAX_DIFFICULTY = 10;
  function value(piece) {
    if (!piece) return 0;
    return piece.promoted ? PROMOTED[piece.type] : MATERIAL[piece.type];
  }
  function settingsFor(level, maxMs) {
    const rating = Number.isFinite(level) ? Math.min(MAX_DIFFICULTY, Math.max(MIN_DIFFICULTY, Math.round(level))) : 5;
    const budget = Number.isFinite(maxMs) ? Math.max(0, maxMs) : 30 + 7 * rating * rating;
    return {
      budget,
      depth: Math.ceil(rating / 3),
      width: 3 + rating,
      nodeBudget: 80 + 70 * rating * rating,
      variability: (MAX_DIFFICULTY - rating) ** 2 * 2
    };
  }
  function randomWithSeed(seed) {
    if (seed === void 0) return Math.random;
    let state = Number(seed) >>> 0;
    return () => {
      state = Math.imul(state, 1664525) + 1013904223 >>> 0;
      return state / 4294967296;
    };
  }
  function evaluate(position) {
    let score = 0;
    const bKing = position.kings.b;
    const wKing = position.kings.w;
    for (let index = 0; index < position.board.length; index++) {
      const piece = position.board[index];
      if (!piece) continue;
      const side = piece.side;
      const col = index % 9;
      const row = Math.floor(index / 9);
      const progress = side === "b" ? 8 - row : row;
      const ownKing = side === "b" ? bKing : wKing;
      const enemyKing = side === "b" ? wKing : bKing;
      const ownDistance = Math.max(Math.abs(col - ownKing % 9), Math.abs(row - Math.floor(ownKing / 9)));
      const distance = Math.max(Math.abs(col - enemyKing % 9), Math.abs(row - Math.floor(enemyKing / 9)));
      const center2 = 4 - Math.abs(col - 4);
      let points = value(piece);
      if (piece.type === "K") points += 28 * (progress < 3) - progress * 4;
      else if (piece.type === "P" && !piece.promoted) points += 7 * progress + 3 * center2;
      else {
        points += (8 - distance) * (piece.promoted || piece.type === "R" ? 8 : 3);
        if ((piece.type === "G" || piece.type === "S") && ownDistance <= 1) points += 24;
        points += center2 * 3;
      }
      score += side === "b" ? points : -points;
    }
    for (const [side, hand2] of Object.entries(position.hands)) {
      for (const [piece, count] of Object.entries(hand2)) {
        const bonus = count * MATERIAL[piece] * 1.07;
        score += side === "b" ? bonus : -bonus;
      }
    }
    return position.turn === "b" ? score : -score;
  }
  function order(position, move) {
    const target = position.board[move.to];
    const piece = position.board[move.from];
    const col = move.to % 9;
    const row = Math.floor(move.to / 9);
    const enemyKing = position.kings[position.turn === "b" ? "w" : "b"];
    const distance = Math.max(Math.abs(col - enemyKing % 9), Math.abs(row - Math.floor(enemyKing / 9)));
    let points = 8 - distance;
    if (target) points += (value(target) + (position.capturesToHand ? MATERIAL[target.type] : 0)) * 2 - value(piece) / 20;
    if (move.promote) points += PROMOTED[piece.type] - MATERIAL[piece.type];
    if (!move.drop && piece.type !== "K") points += 4 - Math.abs(4 - col);
    return points;
  }
  function orderedMoves(position) {
    const moves = Array.from(legalCandidates(position), (move) => ({ move, score: order(position, move) }));
    return moves.sort((a, b) => b.score - a.score).map((entry) => entry.move);
  }
  function historicalKeys(history) {
    const counts = /* @__PURE__ */ new Map();
    for (const position of history) {
      const key2 = positionKey(position);
      counts.set(key2, (counts.get(key2) ?? 0) + 1);
    }
    return counts;
  }
  function checkBudget(context) {
    context.nodes++;
    if (context.nodes > context.nodeBudget || performance.now() >= context.deadline) throw INTERRUPTED;
    return context.nodes % 12 === 0;
  }
  function* negamax(position, depth, alpha, beta, ply, context) {
    if (checkBudget(context)) yield;
    if (depth === 0) {
      if (isInCheck(position)) {
        if (legalCandidates(position).next().done) return -MATE + ply;
        return evaluate(position) - 65;
      }
      return evaluate(position);
    }
    const moves = orderedMoves(position);
    if (!moves.length) return -MATE + ply;
    const width = isInCheck(position) ? moves.length : Math.min(moves.length, context.width);
    let best = -Infinity;
    for (let i = 0; i < width; i++) {
      const next = advanceLegalMove(position, moves[i]);
      const score = -(yield* negamax(next, depth - 1, -beta, -alpha, ply + 1, context));
      best = Math.max(best, score);
      alpha = Math.max(alpha, score);
      if (alpha >= beta) break;
    }
    return best;
  }
  function rootHeuristic(next, repetition) {
    const inCheck = isInCheck(next);
    if (inCheck && legalCandidates(next).next().done) return MATE;
    return -evaluate(next) + (inCheck ? 65 : 0) - repetition * 18;
  }
  function* search(position, options2) {
    const { level, maxMs, seed, history = [] } = options2;
    const tuning = settingsFor(level, maxMs);
    const context = { ...tuning, nodes: 0, deadline: performance.now() + tuning.budget };
    const rootMoves = orderedMoves(position);
    if (!rootMoves.length) return null;
    const previous = historicalKeys(history);
    const rng = randomWithSeed(seed);
    const scored = [];
    for (const move of rootMoves) {
      const next = advanceLegalMove(position, move);
      const repetitions = previous.get(positionKey(next)) ?? 0;
      const end = repetitions >= 3 ? getOutcome(next, [...history, next]) : null;
      const terminal = end ? end.winner === position.turn ? MATE : end.winner ? -MATE : 0 : null;
      const base = terminal ?? rootHeuristic(next, repetitions);
      if (base === MATE) return move.usi;
      scored.push({ move, next, score: base, terminal, noise: (rng() - 0.5) * tuning.variability });
      if (scored.length % 12 === 0) yield;
    }
    const byScore = (a, b) => b.score + b.noise - a.score - a.noise;
    scored.sort(byScore);
    let best = scored[0];
    for (let depth = 2; depth <= tuning.depth; depth++) {
      const iteration = [];
      const width = Math.min(scored.length, context.width * 3);
      try {
        for (const entry of scored.slice(0, width)) {
          const score = entry.terminal ?? -(yield* negamax(entry.next, depth - 1, -Infinity, Infinity, 1, context));
          iteration.push({ ...entry, score });
        }
        iteration.sort(byScore);
        best = iteration[0];
        scored.splice(0, width, ...iteration);
      } catch (error) {
        if (error !== INTERRUPTED) throw error;
        break;
      }
    }
    return best.move.usi;
  }
  async function choosePracticeMoveAsync(position, options2 = {}) {
    if (options2.signal?.aborted) return null;
    const iterator = search(position, options2);
    let deadline = performance.now() + 7;
    let state = iterator.next();
    while (!state.done) {
      if (options2.signal?.aborted) return null;
      if (performance.now() >= deadline) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        deadline = performance.now() + 7;
      }
      if (options2.signal?.aborted) return null;
      state = iterator.next();
    }
    return state.value;
  }

  // src/shogi-game/lishogi-engine.mjs
  var GLUE_URL = "assets/shogi-lishogi/yaneuraou.k-p.js";
  var SEARCH_MS = 3e3;
  var STARTUP_LIMIT_MS = 2e4;
  var factoryLoad;
  var LishogiStartupError = class extends Error {
  };
  function supportsLishogi() {
    return globalThis.crossOriginIsolated === true && typeof SharedArrayBuffer === "function" && typeof globalThis.WebAssembly?.Memory === "function" && typeof Worker === "function";
  }
  function loadFactory() {
    factoryLoad ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = new URL(GLUE_URL, document.baseURI);
      const timer = setTimeout(() => {
        script.remove();
        reject(new Error("The Lishogi engine script did not load in time."));
      }, STARTUP_LIMIT_MS);
      script.onload = () => {
        clearTimeout(timer);
        script.remove();
        const factory = globalThis.YaneuraOu_K_P;
        if (typeof factory === "function") resolve(factory);
        else reject(new Error("The Lishogi engine factory did not load."));
      };
      script.onerror = () => {
        clearTimeout(timer);
        script.remove();
        reject(new Error("The Lishogi engine files did not load."));
      };
      document.head.append(script);
    }).catch((error) => {
      factoryLoad = void 0;
      throw error;
    });
    return factoryLoad;
  }
  function awaitStep(signal, timeout, start) {
    let cleanup;
    let timer;
    let abort;
    return new Promise((resolve, reject) => {
      signal.throwIfAborted();
      abort = () => reject(signal.reason);
      signal.addEventListener("abort", abort, { once: true });
      timer = setTimeout(() => reject(new Error("The Lishogi engine did not respond.")), timeout);
      cleanup = start(resolve, reject);
    }).finally(() => {
      clearTimeout(timer);
      if (abort) signal.removeEventListener("abort", abort);
      cleanup?.();
    });
  }
  function searchThreads() {
    const coarsePointer = globalThis.matchMedia?.("(pointer: coarse)").matches;
    return coarsePointer || navigator.hardwareConcurrency < 4 ? 1 : 2;
  }
  function createLishogiEngine() {
    const lifetime = new AbortController();
    let module;
    let active = false;
    function dispose(reason) {
      if (lifetime.signal.aborted) return;
      lifetime.abort(reason);
      module?.terminate();
      module = void 0;
    }
    function until(command, matches, timeout = STARTUP_LIMIT_MS) {
      return awaitStep(lifetime.signal, timeout, (resolve) => {
        const engine = module;
        const onLine = (line) => {
          if (matches(line)) resolve(line);
        };
        engine.addMessageListener(onLine);
        try {
          engine.postMessage(command);
        } catch (error) {
          engine.removeMessageListener(onLine);
          throw error;
        }
        return () => engine.removeMessageListener(onLine);
      });
    }
    async function startEngine() {
      await awaitStep(lifetime.signal, STARTUP_LIMIT_MS, (resolve, reject) => {
        void loadFactory().then(async (factory) => {
          lifetime.signal.throwIfAborted();
          const options2 = {};
          try {
            return await factory(options2);
          } catch (error) {
            options2.terminate?.();
            throw error;
          }
        }).then((engine) => {
          if (lifetime.signal.aborted) engine.terminate();
          else {
            module = engine;
            resolve();
          }
        }, reject);
      });
      await until("usi", (line) => line === "usiok");
      for (const [name, value2] of [
        ["Threads", searchThreads()],
        ["USI_Hash", 16],
        ["USI_Ponder", false],
        ["USI_OwnBook", false],
        ["BookFile", "no_book"],
        ["NetworkDelay", 0],
        ["NetworkDelay2", 0],
        ["EnteringKingRule", "NoEnteringKing"]
      ]) module.postMessage(`setoption name ${name} value ${value2}`);
      await until("isready", (line) => line === "readyok");
      module.postMessage("usinewgame");
    }
    async function chooseMove({ start, moves, skill, signal }) {
      signal?.throwIfAborted();
      lifetime.signal.throwIfAborted();
      if (active) throw new Error("The Lishogi engine is already calculating a move.");
      active = true;
      const abort = () => dispose(signal.reason);
      signal?.addEventListener("abort", abort, { once: true });
      try {
        if (!module) {
          try {
            await startEngine();
          } catch (error) {
            lifetime.signal.throwIfAborted();
            throw new LishogiStartupError("The Lishogi engine could not start.", { cause: error });
          }
        }
        lifetime.signal.throwIfAborted();
        module.postMessage(`setoption name SkillLevel value ${skill}`);
        module.postMessage(`position sfen ${start}${moves.length ? ` moves ${moves.join(" ")}` : ""}`);
        const reply = await until(`go movetime ${SEARCH_MS}`, (line) => line.startsWith("bestmove "), SEARCH_MS + 5e3);
        const move = reply.split(/\s+/)[1];
        return move === "resign" ? null : move;
      } catch (error) {
        dispose(error);
        throw error;
      } finally {
        active = false;
        signal?.removeEventListener("abort", abort);
      }
    }
    return { chooseMove, dispose };
  }

  // src/shogi-game/practice-client.mjs
  function runWorker(position, options2) {
    const { signal, history = [], ...search2 } = options2;
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(new Blob(['(() => {\n  // src/shogi-game/rules.mjs\n  var HAND_TYPES = Object.freeze(["R", "B", "G", "S", "N", "L", "P"]);\n  var FILES = "987654321";\n  var RANKS = "abcdefghi";\n  var PIECES = "PLNSGBRK";\n  var PROMOTABLE = "PLNSBR";\n  var SQUARES = [...RANKS].flatMap((rank) => [...FILES].map((file) => file + rank));\n  var ORTHOGONAL = [[0, -1], [-1, 0], [1, 0], [0, 1]];\n  var DIAGONAL = [[-1, -1], [1, -1], [-1, 1], [1, 1]];\n  var DIRECTIONS = [...ORTHOGONAL, ...DIAGONAL];\n  var STEPS = {\n    P: [[0, -1]],\n    N: [[-1, -2], [1, -2]],\n    S: [[-1, -1], [0, -1], [1, -1], [-1, 1], [1, 1]],\n    G: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [0, 1]],\n    K: DIRECTIONS,\n    "+B": ORTHOGONAL,\n    "+R": DIAGONAL\n  };\n  var RAYS = { L: [[0, -1]], B: DIAGONAL, R: ORTHOGONAL, "+B": DIAGONAL, "+R": ORTHOGONAL };\n  var SHAPES = ["P", "L", "N", "S", "G", "B", "R", "K", "+B", "+R"];\n  var OTHER_SIDE = { b: "w", w: "b" };\n  var key = (type, promoted) => promoted ? "PLNS".includes(type) ? "G" : `+${type}` : type;\n  var inside = (col, row) => col >= 0 && col < 9 && row >= 0 && row < 9;\n  var square = (col, row) => row * 9 + col;\n  var rowAt = (index) => Math.floor(index / 9);\n  function makeRays(col, row, directions, forward) {\n    return directions.map(([dx, dy]) => {\n      const ray = [];\n      for (let x = col + dx, y = row + dy * forward; inside(x, y); x += dx, y += dy * forward) {\n        ray.push(square(x, y));\n      }\n      return ray;\n    });\n  }\n  function buildGeometry(shape, side) {\n    const forward = side === "b" ? 1 : -1;\n    return SQUARES.map((_, index) => {\n      const col = index % 9;\n      const row = rowAt(index);\n      const steps = (STEPS[shape] ?? []).map(([dx, dy]) => [col + dx, row + dy * forward]);\n      return {\n        steps: steps.filter(([x, y]) => inside(x, y)).map(([x, y]) => square(x, y)),\n        rays: makeRays(col, row, RAYS[shape] ?? [], forward)\n      };\n    });\n  }\n  var GEOMETRY = Object.fromEntries(["b", "w"].map((side) => [\n    side,\n    Object.fromEntries(SHAPES.map((shape) => [shape, buildGeometry(shape, side)]))\n  ]));\n  var KING_RAYS = SQUARES.map((_, index) => makeRays(index % 9, rowAt(index), DIRECTIONS, 1));\n  var PIECE = Object.fromEntries(["b", "w"].map((side) => [\n    side,\n    Object.fromEntries([...PIECES].flatMap((type) => [false, true].map((promoted) => [\n      `${type}${promoted ? "+" : ""}`,\n      Object.freeze({ type, side, promoted })\n    ])))\n  ]));\n  function emptyHand() {\n    return Object.fromEntries(HAND_TYPES.map((type) => [type, 0]));\n  }\n  function decodeRank(rank) {\n    const tokens = rank.match(/(?:\\+?[plnsgbrk]|[1-9])/gi) ?? [];\n    if (tokens.join("") !== rank) throw new Error(`Invalid Shogi rank ${rank}`);\n    const result = tokens.flatMap((token) => {\n      if (token.length === 1 && token >= "1" && token <= "9") return Array(Number(token)).fill(null);\n      const promoted = token[0] === "+";\n      const letter = token.at(-1);\n      const type = letter.toUpperCase();\n      if (promoted && !PROMOTABLE.includes(type)) throw new Error(`Invalid promotion ${token}`);\n      return PIECE[letter === type ? "b" : "w"][`${type}${promoted ? "+" : ""}`];\n    });\n    if (result.length !== 9) throw new Error(`Invalid Shogi rank ${rank}`);\n    return result;\n  }\n  function decodeHands(contents) {\n    const hands = { b: emptyHand(), w: emptyHand() };\n    if (contents === "-") return hands;\n    const tokens = contents.match(/(?:[1-9]\\d*)?[plnsgbr]/gi) ?? [];\n    if (tokens.join("") !== contents) throw new Error("Invalid Shogi hand");\n    for (const token of tokens) {\n      const letter = token.at(-1);\n      const type = letter.toUpperCase();\n      const hand = hands[letter === type ? "b" : "w"];\n      const count = Number(token.slice(0, -1) || 1);\n      if (count > 40 || hand[type]) throw new Error("Invalid Shogi hand count");\n      hand[type] = count;\n    }\n    return hands;\n  }\n  function parseSfen(sfen, options = {}) {\n    const [ranks, turn, holdings, ply, extra] = sfen.trim().split(/\\s+/);\n    const moveNumber = Number(ply);\n    if (ranks?.split("/").length !== 9 || turn !== "b" && turn !== "w" || !holdings || extra || !/^[1-9]\\d*$/.test(ply) || !Number.isSafeInteger(moveNumber)) {\n      throw new Error("Expected Shogi board, turn, hands, and move number");\n    }\n    const board = ranks.split("/").flatMap(decodeRank);\n    const kings = { b: -1, w: -1 };\n    board.forEach((piece, index) => {\n      if (piece?.type !== "K") return;\n      if (kings[piece.side] >= 0) throw new Error("Duplicate Shogi king");\n      kings[piece.side] = index;\n    });\n    if (kings.b < 0 || kings.w < 0) throw new Error("Shogi requires both kings");\n    return {\n      board,\n      hands: decodeHands(holdings),\n      kings,\n      turn,\n      moveNumber,\n      capturesToHand: options.capturesToHand ?? options.captureToHand ?? true\n    };\n  }\n  function encodeRank(rank) {\n    let output = "";\n    let blanks = 0;\n    for (const piece of rank) {\n      if (!piece) {\n        blanks++;\n        continue;\n      }\n      if (blanks) output += String(blanks);\n      const letter = piece.side === "b" ? piece.type : piece.type.toLowerCase();\n      output += piece.promoted ? `+${letter}` : letter;\n      blanks = 0;\n    }\n    return output + (blanks ? String(blanks) : "");\n  }\n  function encodeHands(hands) {\n    let output = "";\n    for (const side of ["b", "w"]) {\n      for (const type of HAND_TYPES) {\n        const count = hands[side][type];\n        if (count > 1) output += String(count);\n        if (count) output += side === "b" ? type : type.toLowerCase();\n      }\n    }\n    return output || "-";\n  }\n  function positionKey(position) {\n    const ranks = [...RANKS].map((_, i) => encodeRank(position.board.slice(i * 9, i * 9 + 9)));\n    return `${ranks.join("/")} ${position.turn} ${encodeHands(position.hands)}`;\n  }\n  function attacked(board, target, side) {\n    const rays = KING_RAYS[target];\n    const geometry = GEOMETRY[side];\n    for (let direction = 0; direction < rays.length; direction++) {\n      for (const from of rays[direction]) {\n        const piece = board[from];\n        if (!piece) continue;\n        if (piece.side !== side) break;\n        const shape = key(piece.type, piece.promoted);\n        const motion = geometry[shape][from];\n        if (motion.steps.includes(target)) return true;\n        if (motion.rays.some((ray) => ray.includes(target))) return true;\n        break;\n      }\n    }\n    const row = rowAt(target) + (side === "b" ? 2 : -2);\n    if (row < 0 || row >= 9) return false;\n    const col = target % 9;\n    for (const fromCol of [col - 1, col + 1]) {\n      if (fromCol < 0 || fromCol >= 9) continue;\n      const piece = board[square(fromCol, row)];\n      if (piece?.side === side && piece.type === "N" && !piece.promoted) return true;\n    }\n    return false;\n  }\n  function isInCheck(position, side = position.turn) {\n    return attacked(position.board, position.kings[side], OTHER_SIDE[side]);\n  }\n  function inPromotionZone(index, side) {\n    return side === "b" ? index < 27 : index >= 54;\n  }\n  function forcedPromotion(type, index, side) {\n    const remaining = side === "b" ? rowAt(index) : 8 - rowAt(index);\n    return type === "N" && remaining < 2 || (type === "P" || type === "L") && remaining === 0;\n  }\n  function moveFrom(from, to, promote) {\n    return { from, to, promote, drop: null, usi: `${SQUARES[from]}${SQUARES[to]}${promote ? "+" : ""}` };\n  }\n  function* destinations(board, geometry, side) {\n    for (const to of geometry.steps) {\n      if (board[to]?.side !== side && board[to]?.type !== "K") yield to;\n    }\n    for (const ray of geometry.rays) {\n      for (const to of ray) {\n        const target = board[to];\n        if (target?.side !== side && target?.type !== "K") yield to;\n        if (target) break;\n      }\n    }\n  }\n  function* boardMoves(position, board, side) {\n    const enemy = OTHER_SIDE[side];\n    const geometry = GEOMETRY[side];\n    const king = position.kings[side];\n    for (let from = 0; from < board.length; from++) {\n      const piece = board[from];\n      if (piece?.side !== side) continue;\n      const shape = key(piece.type, piece.promoted);\n      for (const to of destinations(board, geometry[shape][from], side)) {\n        const before = board[to];\n        board[from] = null;\n        board[to] = piece;\n        const safe = !attacked(board, piece.type === "K" ? to : king, enemy);\n        board[from] = piece;\n        board[to] = before;\n        if (!safe) continue;\n        if (!piece.promoted && PROMOTABLE.includes(piece.type) && (inPromotionZone(from, side) || inPromotionZone(to, side))) {\n          yield moveFrom(from, to, true);\n        }\n        if (piece.promoted || !forcedPromotion(piece.type, to, side)) yield moveFrom(from, to, false);\n      }\n    }\n  }\n  function* drops(position, board, side) {\n    const enemy = OTHER_SIDE[side];\n    const pawnFiles = /* @__PURE__ */ new Set();\n    if (position.hands[side].P) {\n      board.forEach((piece, index) => {\n        if (piece?.side === side && piece.type === "P" && !piece.promoted) pawnFiles.add(index % 9);\n      });\n    }\n    for (const type of HAND_TYPES) {\n      if (!position.hands[side][type]) continue;\n      for (let to = 0; to < board.length; to++) {\n        if (board[to] || forcedPromotion(type, to, side) || type === "P" && pawnFiles.has(to % 9)) continue;\n        board[to] = PIECE[side][type];\n        const safe = !attacked(board, position.kings[side], enemy);\n        const pawnChecks = type === "P" && GEOMETRY[side].P[to].steps[0] === position.kings[enemy];\n        const pawnMate = safe && pawnChecks && boardMoves(position, board, enemy).next().done;\n        board[to] = null;\n        if (safe && !pawnMate) yield { from: -1, to, promote: false, drop: type, usi: `${type}*${SQUARES[to]}` };\n      }\n    }\n  }\n  function* legalCandidates(position) {\n    const board = position.board.slice();\n    yield* boardMoves(position, board, position.turn);\n    if (position.capturesToHand) yield* drops(position, board, position.turn);\n  }\n  function advanceLegalMove(position, move) {\n    const side = position.turn;\n    const board = position.board.slice();\n    const hands = { ...position.hands };\n    let kings = position.kings;\n    if (move.drop) {\n      board[move.to] = PIECE[side][move.drop];\n      hands[side] = { ...hands[side], [move.drop]: hands[side][move.drop] - 1 };\n    } else {\n      const piece = board[move.from];\n      const capture = board[move.to];\n      if (capture && position.capturesToHand) {\n        hands[side] = { ...hands[side], [capture.type]: hands[side][capture.type] + 1 };\n      }\n      if (piece.type === "K") kings = { ...kings, [side]: move.to };\n      board[move.to] = move.promote ? PIECE[side][`${piece.type}+`] : piece;\n      board[move.from] = null;\n    }\n    return { board, hands, kings, turn: OTHER_SIDE[side], moveNumber: position.moveNumber + 1, capturesToHand: position.capturesToHand };\n  }\n  function repeatedOutcome(position, history) {\n    if (history.length < 4) return null;\n    const target = positionKey(position);\n    let repetitions = 0;\n    for (let i = history.length - 1; i >= 0; i--) {\n      if (positionKey(history[i]) !== target) continue;\n      repetitions++;\n      if (repetitions !== 4) continue;\n      const span = history.slice(i + 1);\n      for (const side of ["b", "w"]) {\n        const replies = span.filter((previous) => previous.turn === OTHER_SIDE[side]);\n        if (replies.length && replies.every((previous) => isInCheck(previous))) {\n          return { reason: "perpetual-check", winner: OTHER_SIDE[side] };\n        }\n      }\n      return { reason: "repetition", winner: null };\n    }\n    return null;\n  }\n  function getOutcome(position, history = [position]) {\n    if (legalCandidates(position).next().done) {\n      const reason = isInCheck(position) ? "checkmate" : "no-legal-move";\n      return { reason, winner: OTHER_SIDE[position.turn] };\n    }\n    return repeatedOutcome(position, history);\n  }\n\n  // src/shogi-game/practice-search.mjs\n  var MATERIAL = { P: 100, L: 290, N: 320, S: 430, G: 520, B: 830, R: 1e3, K: 0 };\n  var PROMOTED = { P: 500, L: 510, N: 510, S: 550, B: 1130, R: 1350 };\n  var MATE = 1e5;\n  var INTERRUPTED = /* @__PURE__ */ Symbol("search limit");\n  var MIN_DIFFICULTY = 1;\n  var MAX_DIFFICULTY = 10;\n  function value(piece) {\n    if (!piece) return 0;\n    return piece.promoted ? PROMOTED[piece.type] : MATERIAL[piece.type];\n  }\n  function settingsFor(level, maxMs) {\n    const rating = Number.isFinite(level) ? Math.min(MAX_DIFFICULTY, Math.max(MIN_DIFFICULTY, Math.round(level))) : 5;\n    const budget = Number.isFinite(maxMs) ? Math.max(0, maxMs) : 30 + 7 * rating * rating;\n    return {\n      budget,\n      depth: Math.ceil(rating / 3),\n      width: 3 + rating,\n      nodeBudget: 80 + 70 * rating * rating,\n      variability: (MAX_DIFFICULTY - rating) ** 2 * 2\n    };\n  }\n  function randomWithSeed(seed) {\n    if (seed === void 0) return Math.random;\n    let state = Number(seed) >>> 0;\n    return () => {\n      state = Math.imul(state, 1664525) + 1013904223 >>> 0;\n      return state / 4294967296;\n    };\n  }\n  function evaluate(position) {\n    let score = 0;\n    const bKing = position.kings.b;\n    const wKing = position.kings.w;\n    for (let index = 0; index < position.board.length; index++) {\n      const piece = position.board[index];\n      if (!piece) continue;\n      const side = piece.side;\n      const col = index % 9;\n      const row = Math.floor(index / 9);\n      const progress = side === "b" ? 8 - row : row;\n      const ownKing = side === "b" ? bKing : wKing;\n      const enemyKing = side === "b" ? wKing : bKing;\n      const ownDistance = Math.max(Math.abs(col - ownKing % 9), Math.abs(row - Math.floor(ownKing / 9)));\n      const distance = Math.max(Math.abs(col - enemyKing % 9), Math.abs(row - Math.floor(enemyKing / 9)));\n      const center = 4 - Math.abs(col - 4);\n      let points = value(piece);\n      if (piece.type === "K") points += 28 * (progress < 3) - progress * 4;\n      else if (piece.type === "P" && !piece.promoted) points += 7 * progress + 3 * center;\n      else {\n        points += (8 - distance) * (piece.promoted || piece.type === "R" ? 8 : 3);\n        if ((piece.type === "G" || piece.type === "S") && ownDistance <= 1) points += 24;\n        points += center * 3;\n      }\n      score += side === "b" ? points : -points;\n    }\n    for (const [side, hand] of Object.entries(position.hands)) {\n      for (const [piece, count] of Object.entries(hand)) {\n        const bonus = count * MATERIAL[piece] * 1.07;\n        score += side === "b" ? bonus : -bonus;\n      }\n    }\n    return position.turn === "b" ? score : -score;\n  }\n  function order(position, move) {\n    const target = position.board[move.to];\n    const piece = position.board[move.from];\n    const col = move.to % 9;\n    const row = Math.floor(move.to / 9);\n    const enemyKing = position.kings[position.turn === "b" ? "w" : "b"];\n    const distance = Math.max(Math.abs(col - enemyKing % 9), Math.abs(row - Math.floor(enemyKing / 9)));\n    let points = 8 - distance;\n    if (target) points += (value(target) + (position.capturesToHand ? MATERIAL[target.type] : 0)) * 2 - value(piece) / 20;\n    if (move.promote) points += PROMOTED[piece.type] - MATERIAL[piece.type];\n    if (!move.drop && piece.type !== "K") points += 4 - Math.abs(4 - col);\n    return points;\n  }\n  function orderedMoves(position) {\n    const moves = Array.from(legalCandidates(position), (move) => ({ move, score: order(position, move) }));\n    return moves.sort((a, b) => b.score - a.score).map((entry) => entry.move);\n  }\n  function historicalKeys(history) {\n    const counts = /* @__PURE__ */ new Map();\n    for (const position of history) {\n      const key2 = positionKey(position);\n      counts.set(key2, (counts.get(key2) ?? 0) + 1);\n    }\n    return counts;\n  }\n  function checkBudget(context) {\n    context.nodes++;\n    if (context.nodes > context.nodeBudget || performance.now() >= context.deadline) throw INTERRUPTED;\n    return context.nodes % 12 === 0;\n  }\n  function* negamax(position, depth, alpha, beta, ply, context) {\n    if (checkBudget(context)) yield;\n    if (depth === 0) {\n      if (isInCheck(position)) {\n        if (legalCandidates(position).next().done) return -MATE + ply;\n        return evaluate(position) - 65;\n      }\n      return evaluate(position);\n    }\n    const moves = orderedMoves(position);\n    if (!moves.length) return -MATE + ply;\n    const width = isInCheck(position) ? moves.length : Math.min(moves.length, context.width);\n    let best = -Infinity;\n    for (let i = 0; i < width; i++) {\n      const next = advanceLegalMove(position, moves[i]);\n      const score = -(yield* negamax(next, depth - 1, -beta, -alpha, ply + 1, context));\n      best = Math.max(best, score);\n      alpha = Math.max(alpha, score);\n      if (alpha >= beta) break;\n    }\n    return best;\n  }\n  function rootHeuristic(next, repetition) {\n    const inCheck = isInCheck(next);\n    if (inCheck && legalCandidates(next).next().done) return MATE;\n    return -evaluate(next) + (inCheck ? 65 : 0) - repetition * 18;\n  }\n  function* search(position, options) {\n    const { level, maxMs, seed, history = [] } = options;\n    const tuning = settingsFor(level, maxMs);\n    const context = { ...tuning, nodes: 0, deadline: performance.now() + tuning.budget };\n    const rootMoves = orderedMoves(position);\n    if (!rootMoves.length) return null;\n    const previous = historicalKeys(history);\n    const rng = randomWithSeed(seed);\n    const scored = [];\n    for (const move of rootMoves) {\n      const next = advanceLegalMove(position, move);\n      const repetitions = previous.get(positionKey(next)) ?? 0;\n      const end = repetitions >= 3 ? getOutcome(next, [...history, next]) : null;\n      const terminal = end ? end.winner === position.turn ? MATE : end.winner ? -MATE : 0 : null;\n      const base = terminal ?? rootHeuristic(next, repetitions);\n      if (base === MATE) return move.usi;\n      scored.push({ move, next, score: base, terminal, noise: (rng() - 0.5) * tuning.variability });\n      if (scored.length % 12 === 0) yield;\n    }\n    const byScore = (a, b) => b.score + b.noise - a.score - a.noise;\n    scored.sort(byScore);\n    let best = scored[0];\n    for (let depth = 2; depth <= tuning.depth; depth++) {\n      const iteration = [];\n      const width = Math.min(scored.length, context.width * 3);\n      try {\n        for (const entry of scored.slice(0, width)) {\n          const score = entry.terminal ?? -(yield* negamax(entry.next, depth - 1, -Infinity, Infinity, 1, context));\n          iteration.push({ ...entry, score });\n        }\n        iteration.sort(byScore);\n        best = iteration[0];\n        scored.splice(0, width, ...iteration);\n      } catch (error) {\n        if (error !== INTERRUPTED) throw error;\n        break;\n      }\n    }\n    return best.move.usi;\n  }\n  function choosePracticeMove(position, options = {}) {\n    const iterator = search(position, options);\n    let state = iterator.next();\n    while (!state.done) state = iterator.next();\n    return state.value;\n  }\n\n  // src/shogi-game/practice-worker.mjs\n  globalThis.addEventListener("message", ({ data }) => {\n    const { id, sfen, capturesToHand, level, seed, maxMs, history = [] } = data;\n    try {\n      const options = { capturesToHand };\n      const position = parseSfen(sfen, options);\n      const move = choosePracticeMove(position, {\n        level,\n        seed,\n        maxMs,\n        history: history.map((entry) => parseSfen(entry, options))\n      });\n      globalThis.postMessage({ id, move });\n    } catch (error) {\n      globalThis.postMessage({ id, move: null, error: error.message });\n    }\n  });\n})();\n'], { type: "text/javascript" }));
      let worker;
      let timer;
      function finish(error, move) {
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        worker?.terminate();
        URL.revokeObjectURL(url);
        if (error) reject(error);
        else resolve(move);
      }
      const abort = () => finish(signal.reason);
      try {
        worker = new Worker(url);
        worker.addEventListener("message", ({ data }) => {
          if (data.id === 1) finish(data.error ? new Error(data.error) : null, data.move);
        });
        worker.addEventListener("error", (event) => {
          event.preventDefault();
          finish(new Error("The Shogi practice worker could not start."));
        });
        worker.addEventListener("messageerror", () => finish(new Error("Could not read the practice move.")));
        signal?.addEventListener("abort", abort, { once: true });
        timer = setTimeout(() => finish(new Error("The practice CPU took too long.")), 12e3);
        worker.postMessage({
          id: 1,
          sfen: toSfen(position),
          capturesToHand: position.capturesToHand,
          history: history.map(toSfen),
          ...search2
        });
      } catch (error) {
        finish(error);
      }
    });
  }
  async function chooseFallbackMove(position, options2) {
    options2.signal?.throwIfAborted();
    try {
      return await runWorker(position, options2);
    } catch {
      options2.signal?.throwIfAborted();
      return choosePracticeMoveAsync(position, options2);
    }
  }
  function createPracticeEngine() {
    let lishogi;
    let unavailable = false;
    async function chooseMove({ position, start, moves, history, level, suggest, seed, signal }) {
      if (!unavailable && position.capturesToHand && supportsLishogi()) {
        const engine = lishogi ??= createLishogiEngine();
        const skill = suggest ? 20 : Math.round((level - 1) * 20 / 9);
        try {
          const move = await engine.chooseMove({ start, moves, skill, signal });
          if (move !== null || !suggest) return move;
        } catch (error) {
          if (lishogi === engine) lishogi = void 0;
          signal?.throwIfAborted();
          if (!(error instanceof LishogiStartupError)) throw error;
          unavailable = true;
        }
      }
      return chooseFallbackMove(position, { history, level: suggest ? 10 : level, seed, signal });
    }
    function dispose() {
      lishogi?.dispose();
      lishogi = void 0;
      unavailable = false;
    }
    return { chooseMove, dispose };
  }

  // src/shogi-game/ranked-client.mjs
  var RANKED_CLIENT_URL = "assets/shogi-native-client.e455a1663bab2971.js";
  var factoryLoad2;
  function loadRankedEngine() {
    factoryLoad2 ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = RANKED_CLIENT_URL;
      script.onload = () => {
        script.remove();
        if (typeof script.createNativeShogiEngine === "function") resolve(script.createNativeShogiEngine);
        else reject(new Error("Could not initialize the original Kenzan CPU."));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Could not load the original Kenzan CPU."));
      };
      document.head.append(script);
    }).catch((error) => {
      factoryLoad2 = void 0;
      throw error;
    });
    return factoryLoad2;
  }

  // src/shogi-game/game.mjs
  var FREE = { id: "free", name: "General CPU", startingSides: ["b", "w"] };
  var MODES = { challenge: routes_default.challenges, ranked: routes_default.opponents, practice: [FREE, ...routes_default.opponents] };
  function options(items) {
    const fragment = document.createDocumentFragment();
    for (const { id, name, rank } of items) fragment.append(new Option(rank ? `${name} \xB7 ${rank}` : name, id));
    return fragment;
  }
  function startPosition(entry, side) {
    const start = entry.starts?.find((position) => position.sfen.split(" ")[1] === side);
    if (start) return start;
    const [board, , hand2, number] = (entry.starts?.[0].sfen ?? START_SFEN).split(" ");
    return { sfen: `${board} ${side} ${hand2} ${number}`, lines: [] };
  }
  function summary(outcome) {
    if (outcome.reason === "resignation") return "CPU resigns. You win.";
    if (outcome.reason === "repetition") return "Draw by repetition.";
    if (outcome.reason === "perpetual-check") return outcome.winner === "b" ? "You win by perpetual check." : "CPU wins by perpetual check.";
    if (outcome.reason === "no-legal-move") return outcome.winner === "b" ? "CPU has no legal move. You win." : "You have no legal move. CPU wins.";
    return outcome.winner === "b" ? "Checkmate. You win." : "Checkmate. CPU wins.";
  }
  function mountShogiBoard(root, { signal, state }) {
    const get = (name) => root.querySelector(`[data-shogi-${name}]`);
    const modes = [...root.querySelectorAll("[data-shogi-mode]")];
    const matchSelect = get("match"), startSelect = get("start"), level = get("level");
    const action = get("advance"), alternate = get("alternate"), back = get("back"), restart = get("restart");
    const choices = get("choices");
    state.mode ??= "challenge";
    state.level ??= 5;
    state.matches ??= {};
    state.starts ??= {};
    level.value = state.level;
    let entry;
    let match;
    let seed;
    let mirror = false;
    let paused = false;
    let selected = "";
    let specific = [];
    let hint;
    let busy = "";
    let failure = "";
    let open = true;
    let work;
    let timer;
    let generation = 0;
    let native;
    const practiceEngine = createPracticeEngine();
    const board = createBoardView({
      board: get("grid"),
      ownHand: get("your-hand"),
      cpuHand: get("cpu-hand"),
      onSquare,
      onHand,
      signal
    });
    mountShogiBoardLayout(root, signal);
    const practice = () => state.mode === "practice";
    const guidance = () => practice() || mirror ? [] : match.routeMoves;
    const expectsResignation = () => !practice() && !mirror && match.recordedResignation;
    const turnLabel = () => match.position.turn === "b" ? "Your turn" : "CPU\u2019s turn";
    const originMoves = () => selected ? match.legal.filter((move) => move.startsWith(selected)) : [];
    function clearSelection() {
      selected = "";
      specific = [];
      hint = void 0;
    }
    function cancel() {
      generation++;
      clearTimeout(timer);
      work?.abort();
      work = void 0;
      busy = "";
      failure = "";
      board.stopAnimation();
    }
    function setControls() {
      for (const button of modes) button.setAttribute("aria-pressed", String(state.mode === button.dataset.shogiMode));
      get("match-label").textContent = state.mode === "challenge" ? "Challenge" : "Opponent";
      matchSelect.replaceChildren(options(MODES[state.mode]));
      matchSelect.value = state.matches[state.mode] ?? MODES[state.mode][0].id;
      if (!matchSelect.value) matchSelect.selectedIndex = 0;
      setStarts();
    }
    function setStarts() {
      entry = MODES[state.mode].find((item) => item.id === matchSelect.value);
      const sides = entry.startingSides ?? ["b", "w"];
      startSelect.replaceChildren(...sides.map((side) => {
        const known = practice() || entry.starts?.some((start) => start.sfen.split(" ")[1] === side);
        const name = side === "b" ? "Kiryu" : "CPU";
        return new Option(known ? name : `${name} \xB7 no route`, side);
      }));
      startSelect.value = sides.includes(state.starts[entry.id]) ? state.starts[entry.id] : sides[0];
      get("start-label").hidden = sides.length < 2;
      get("level-label").hidden = !practice() || entry !== FREE;
      get("level-value").textContent = `${state.level} / 10`;
      level.setAttribute("aria-valuetext", `${state.level} out of 10`);
    }
    function newMatch({ resume = false } = {}) {
      cancel();
      practiceEngine.dispose();
      if (native && (!practice() || entry === FREE)) {
        native.dispose();
        native = void 0;
      }
      clearSelection();
      paused = false;
      const start = startPosition(entry, startSelect.value);
      const key2 = `${state.mode}/${entry.id}/${startSelect.value}`;
      const cached = resume && state.active?.key === key2 ? state.active : null;
      match = cached?.match ?? new ShogiMatch(start.sfen, {
        capturesToHand: entry.capturesToHand,
        lines: practice() ? [] : start.lines
      });
      mirror = cached?.mirror ?? (!practice() && !start.lines.length);
      seed = cached?.seed ?? Math.floor(Math.random() * 2147483648);
      state.active = { key: key2, match, seed, mirror };
      refresh();
      schedule();
    }
    function showChoices(moves, promotion = false) {
      choices.hidden = !moves.length;
      const key2 = `${promotion}/${match.position.moveNumber}/${moves.map((move) => moveLabel(match.position, move)).join(",")}`;
      if (choices.dataset.moves === key2) return;
      choices.dataset.moves = key2;
      choices.replaceChildren(...moves.map((move) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.move = move;
        button.textContent = promotion ? parseUsi(move).promote ? "Promote" : "Keep unpromoted" : moveLabel(match.position, move);
        return button;
      }));
    }
    function refresh() {
      const { position } = match;
      const outcome = match.outcome;
      const route = guidance();
      let title = "";
      let help = "";
      let primary = "";
      let preview;
      let targets = [];
      let choiceMoves = [];
      let promotion = false;
      let handSide;
      const canCorrect = !practice() && !mirror && (position.turn === "w" || match.positions.at(-2)?.turn === "w");
      if (outcome) {
        title = summary(outcome);
        if (!practice() && !mirror) help = "Route complete.";
      } else if (busy) {
        title = busy;
        if (busy === "Kenzan\u2019s CPU is thinking\u2026") help = "Higher ranks can take longer. You can restart or undo while it thinks.";
      } else if (failure) {
        title = failure;
        primary = "Retry CPU move";
        help = "Undo or restart to return to the board.";
      } else if (expectsResignation()) {
        title = "Did the CPU resign?";
        help = route.length ? "Confirm the resignation or select the CPU\u2019s destination." : "The recorded match found a win here by resignation. If your opponent played on, enter its move.";
        primary = "Confirm resignation";
        targets = route;
        choiceMoves = specific;
      } else if (route.length) {
        if (position.turn === "b") {
          title = moveLabel(position, route[0]);
          primary = "Play move";
          preview = route[0];
          targets = route;
          if (route.length > 1) choiceMoves = route.slice(1);
          help = "Play this move in Kenzan, then advance the board.";
        } else if (route.length > 1) {
          title = "Which CPU move did you see?";
          help = specific.length ? "Choose the move you saw." : "Select its destination on the board.";
          targets = route;
          choiceMoves = specific;
        } else {
          title = moveLabel(position, route[0]);
          preview = route[0];
          if (paused) primary = "Show CPU reply";
          else help = "Recorded CPU reply.";
        }
      } else if (!practice() && !mirror) {
        title = "The recorded route ends here.";
        help = "Enter the moves you see to continue from this position.";
        primary = "Mirror game";
      } else if (!practice() || position.turn === "b") {
        const inCheck = isInCheck(position);
        title = mirror ? `Enter ${position.turn === "b" ? "your move" : "the CPU\u2019s move"}` : inCheck ? "You\u2019re in check" : "Make your move";
        handSide = position.turn;
        targets = originMoves();
        if (specific.length) {
          title = "Promote this piece?";
          choiceMoves = specific;
          promotion = true;
        } else if (hint) {
          title = moveLabel(position, hint);
          preview = hint;
          primary = "Play suggested move";
        } else if (mirror && position.turn === "b") {
          primary = "Suggest a move";
        }
        help = mirror ? match.lines.length ? "Mirror your board in Kenzan." : "No verified route begins with this toss. Mirror your board to continue." : "Select a piece, then a highlighted square.";
      } else {
        title = "CPU\u2019s turn";
      }
      get("status").textContent = outcome ? "Match over" : `Turn ${Math.ceil(position.moveNumber / 2)} \xB7 ${turnLabel()}`;
      get("message").textContent = title;
      get("help").textContent = help;
      get("help").hidden = !help;
      action.hidden = !primary;
      action.textContent = primary;
      alternate.hidden = !canCorrect || !!outcome || busy === "Moving piece\u2026";
      back.textContent = practice() ? "Undo move" : "Back";
      back.disabled = practice() ? !match.canUndoTurn : !match.lastMove;
      const last = get("last");
      last.hidden = !match.lastMove;
      if (match.lastMove) {
        const prior = match.positions.at(-2);
        last.textContent = `${prior.turn === "b" ? "You" : "CPU"} played ${moveLabel(prior, match.lastMove)}.`;
      }
      board.render(position, { preview, lastMove: match.lastMove, options: targets, selected, captureSide: handSide });
      showChoices(choiceMoves, promotion);
    }
    function enterMirror() {
      cancel();
      clearSelection();
      mirror = true;
      state.active.mirror = true;
      refresh();
    }
    function onSquare(square2) {
      if (busy || failure || match.outcome) return;
      const route = guidance();
      if (route.length) {
        if (match.position.turn === "w" && route.length === 1 && !expectsResignation()) return;
        const matches2 = route.filter((move) => parseUsi(move).to === square2);
        if (matches2.length === 1) commit(matches2[0]);
        else if (matches2.length > 1) {
          specific = matches2;
          refresh();
        }
        return;
      }
      if (practice() ? match.position.turn !== "b" : !mirror) return;
      const matches = originMoves().filter((move) => parseUsi(move).to === square2);
      if (matches.length === 1) commit(matches[0]);
      else if (matches.length > 1) {
        specific = matches;
        refresh();
      } else {
        specific = [];
        selected = selected !== square2 && pieceAt(match.position, square2)?.side === match.position.turn ? square2 : "";
        refresh();
      }
    }
    function onHand(type, side) {
      if (busy || side !== match.position.turn || match.outcome || !practice() && !mirror) return;
      const origin = `${type}*`;
      selected = selected === origin ? "" : origin;
      specific = [];
      refresh();
    }
    async function commit(move) {
      if (signal.aborted || !open || !match.legal.includes(move) || busy) return;
      clearTimeout(timer);
      clearSelection();
      paused = false;
      const id = ++generation;
      const origin = board.before(move, match.position.turn);
      match.play(move);
      busy = "Moving piece\u2026";
      refresh();
      await board.animate(move, origin);
      if (signal.aborted || id !== generation) return;
      busy = "";
      refresh();
      schedule();
    }
    async function requestMove({ suggest = false } = {}) {
      if (!open || busy || match.outcome || signal.aborted) return;
      clearSelection();
      failure = "";
      const id = ++generation;
      const current = new AbortController();
      work = current;
      const active = () => !signal.aborted && !current.signal.aborted && id === generation;
      const useNative = practice() && entry !== FREE;
      busy = useNative ? "Starting Kenzan\u2019s CPU\u2026" : suggest ? "Looking for a move\u2026" : "CPU is thinking\u2026";
      refresh();
      try {
        let move;
        if (useNative) {
          if (!native) {
            const create = await loadRankedEngine();
            if (!active()) return;
            const client = await create();
            if (!active()) {
              client.dispose?.();
              return;
            }
            native = client;
          }
          if (!active()) return;
          busy = "Kenzan\u2019s CPU is thinking\u2026";
          refresh();
          move = await native.chooseMove({
            opponentId: entry.id,
            profile: entry.profile,
            sfen: toSfen(match.position),
            history: [...match.moves],
            starts: startSelect.value,
            seed,
            signal: current.signal
          });
        } else {
          move = await practiceEngine.chooseMove({
            position: match.position,
            start: match.start,
            moves: [...match.moves],
            history: match.positions,
            level: state.level,
            suggest,
            seed,
            signal: current.signal
          });
        }
        if (!active()) return;
        busy = "";
        if (!suggest && move === null) {
          match.resignCpu();
          refresh();
          return;
        }
        if (!move || !match.legal.includes(move)) throw new Error("Could not read a legal move from the CPU.");
        if (suggest) {
          hint = move;
          refresh();
        } else await commit(move);
      } catch {
        if (!active()) return;
        busy = "";
        failure = useNative ? "Kenzan\u2019s CPU could not finish this move." : "Could not calculate a move.";
        refresh();
      } finally {
        if (work === current) work = void 0;
      }
    }
    function schedule() {
      if (!open || match.outcome || match.position.turn !== "w" || signal.aborted) return;
      if (practice()) requestMove();
      else if (!mirror && !paused && !expectsResignation() && guidance().length === 1) {
        timer = setTimeout(() => commit(guidance()[0]), 500);
      }
    }
    for (const button of modes) button.addEventListener("click", () => {
      if (state.mode === button.dataset.shogiMode) return;
      state.mode = button.dataset.shogiMode;
      setControls();
      newMatch();
    }, { signal });
    matchSelect.addEventListener("change", () => {
      state.matches[state.mode] = matchSelect.value;
      setStarts();
      newMatch();
    }, { signal });
    startSelect.addEventListener("change", () => {
      state.starts[entry.id] = startSelect.value;
      newMatch();
    }, { signal });
    level.addEventListener("input", () => {
      state.level = Number(level.value);
      get("level-value").textContent = `${state.level} / 10`;
      level.setAttribute("aria-valuetext", `${state.level} out of 10`);
    }, { signal });
    choices.addEventListener("click", (event) => {
      const move = event.target.closest("[data-move]")?.dataset.move;
      if (move) {
        board.focus();
        commit(move);
      }
    }, { signal });
    action.addEventListener("click", () => {
      board.focus();
      if (failure) {
        requestMove({ suggest: mirror && match.position.turn === "b" });
        return;
      }
      if (expectsResignation()) {
        match.resignCpu();
        refresh();
        return;
      }
      if (hint) {
        commit(hint);
        return;
      }
      if (guidance().length) {
        commit(guidance()[0]);
        return;
      }
      if (mirror) requestMove({ suggest: true });
      else enterMirror();
    }, { signal });
    alternate.addEventListener("click", () => {
      if (match.position.turn === "b" && match.positions.at(-2)?.turn === "w") match.back();
      board.focus();
      enterMirror();
    }, { signal });
    back.addEventListener("click", () => {
      cancel();
      clearSelection();
      if (practice()) match.undoTurn();
      else {
        match.back();
        paused = true;
      }
      refresh();
    }, { signal });
    restart.addEventListener("click", () => newMatch(), { signal });
    root.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !selected && !specific.length) return;
      clearSelection();
      refresh();
    }, { signal });
    function setOpen(value2) {
      if (open === value2) return;
      open = value2;
      if (open) {
        refresh();
        schedule();
      } else {
        cancel();
        practiceEngine.dispose();
        native?.dispose?.();
        native = void 0;
      }
    }
    signal.addEventListener("abort", () => setOpen(false), { once: true });
    setControls();
    newMatch({ resume: true });
    return setOpen;
  }
  if (typeof document !== "undefined" && document.currentScript) document.currentScript.mountShogiBoard = mountShogiBoard;
})();

