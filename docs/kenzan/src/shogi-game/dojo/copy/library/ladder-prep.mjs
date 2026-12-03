// Library copy · Prepare for an opponent, ranked ladder (§7).
// Authored by the designer. For each route: `bridges` join its phases in order (opening → middle
// game → finish), and `goals` name what each phase is for. A game that leaves the route shows the
// goal of the phase it had reached. Statements keep the §7 evidence labels. Names and ranks match
// data/shogi/routes.json (a test checks them).

export default {
  'ranked-00': {
    name: 'Nukesaku',
    rank: '10th Kyu',
    statements: [
      { label: 'seen', text: 'Trading the rook pawn on 2d while Nukesaku’s bishop guards it loses the rook.' },
      { label: 'seen', text: 'The recorded Boat castle win declines that trade and attacks on file 3 instead.' },
      { label: 'seen', text: 'When Nukesaku moves first, a recorded win swings your rook to file 7, and on your 15th move you take back the rook he dropped on 4a.' },
    ],
    routes: {
      main: {
        bridges: [
          'With your king safe on 7h, your rook moves over to file 3, where it backs up a pawn you drop.',
          'The gold you win goes into your hand, and your promoted rook now covers the squares beside his king.',
        ],
        goals: {
          opening: 'Build the Boat castle: king on 7h, gold on 5h, rook still on 2h.',
          midgame: 'Drop a pawn that your rook backs up, and promote it to break into his camp.',
          endgame: 'Drop a gold beside his king where another of your pieces guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook on 7d can now swing along the rank, and your bishop on 8h can take back on 4d.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 and bring your rook in behind it.',
          midgame: 'Trade into two bishops, then use one to lure a defender onto a square the other can take.',
        },
      },
    },
  },

  'ranked-01': {
    name: 'Kantaro',
    rank: '10th Kyu',
    statements: [
      { label: 'seen', text: 'With Kantaro moving first, a recorded win takes four of your moves and ends with a pawn drop on 2c.' },
      { label: 'tends', text: 'Kantaro leans toward defense.' },
      { label: 'seen', text: 'When you move first, the recorded win trades bishops early and finishes with a knight drop.' },
    ],
    routes: {
      main: {
        bridges: [
          'The early bishop trade gives you a bishop to drop. It promotes on 3e and later moves to 5d to join the attack.',
          'Your knight takes his knight on 3c, so you have a knight in hand for the finish.',
        ],
        goals: {
          opening: 'Build the Boat castle: king on 7h, gold on 5h, rook still on 2h.',
          midgame: 'Drop pieces that pull his defenders off their squares, and collect what they leave behind.',
          endgame: 'Find a knight drop that checks the king where no piece can block it.',
        },
      },
      'cpu-first': {
        bridges: [
          'The trade opens file 2 for your rook and gives you a pawn to drop.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2 and take back with your rook.',
          midgame: 'Drop the pawn on 2c with your rook behind it to threaten his bishop.',
        },
      },
    },
  },

  'ranked-02': {
    name: 'Ofu',
    rank: '9th Kyu',
    statements: [
      { label: 'seen', text: 'Ofu moves his rook to the center file, 5b, in both recorded wins.' },
      { label: 'seen', text: 'When Ofu moves first, he trades bishops on his second move.' },
    ],
    routes: {
      main: {
        bridges: [
          'With your king tucked into the Mino castle, the rook on 6h waits behind the pawn on file 6 to open the file.',
          'The gold you win goes into your hand, and your checks drive the king into the corner, where a silver on 9a guards the drop.',
        ],
        goals: {
          opening: 'Move your rook to 6h and build the Mino castle with your king on 2h.',
          midgame: 'Use checks to pull his king away from the gold it guards, then take the gold.',
          endgame: 'Drop a gold beside the king where your silver protects it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your horse has cleared the pawns in front of file 4, so your rook on 4h can push a pawn up the file.',
          'The tokin wins a gold, and your rook on 4h guards the square where you drop it.',
        ],
        goals: {
          opening: 'Take back the bishop with your silver, then drop your bishop to raid his pawns.',
          midgame: 'Push the pawn on file 4 with your rook and horse behind it, and promote it.',
          endgame: 'Drop a gold in front of the king, on the file your rook controls.',
        },
      },
    },
  },

  'ranked-03': {
    name: 'Torachiyo',
    rank: '9th Kyu',
    statements: [
      { label: 'seen', text: 'Torachiyo’s bishop reaches 3c early and punishes a quick pawn trade on file 2.' },
      { label: 'seen', text: 'Both recorded wins play Third-File Rook, and Torachiyo resigns before mate.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your rook behind the pawn lets you promote on 7c, and the pawn you win can come straight back to file 7.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 and bring your rook in behind it.',
          midgame: 'Drop the pawn you won on 7d and promote it again with your rook guarding it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook guards file 7 from behind, so the pawn you win can be dropped and promoted again.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 and bring your rook in behind it.',
          midgame: 'Drop the pawn you won on 7d and promote it again with your rook guarding it.',
        },
      },
    },
  },

  'ranked-04': {
    name: 'Tarosuke',
    rank: '8th Kyu',
    statements: [
      { label: 'seen', text: 'Tarosuke trades bishops on his second move in both recorded wins.' },
      { label: 'seen', text: 'When he moves first, the trade comes before your gold can move, so your silver takes back at once.' },
    ],
    routes: {
      main: {
        bridges: [
          'The bishop you get back drops on 4e, takes a pawn and settles on 5f, from where it later reaches 8c.',
          'You win his rook, and your lance on 1f guards the square where you drop it.',
        ],
        goals: {
          opening: 'Move your gold to 7h, then take back the bishop with your silver.',
          midgame: 'Offer a piece where his rook can take it and your horse takes the rook back.',
          endgame: 'Drop the rook you won where your lance guards it, then promote it beside his king.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your horse settles on 6f, and its long diagonal guards 3c, where your pawn will promote.',
          'The tokin heads for 2b, still on the diagonal your horse guards.',
        ],
        goals: {
          opening: 'Take back the bishop with your silver, then drop your bishop deep in his camp.',
          midgame: 'Push the pawn on file 3 and promote it on the square your horse guards.',
          endgame: 'Take the silver beside his king with your tokin, guarded by your horse.',
        },
      },
    },
  },

  'ranked-05': {
    name: 'Iwahiko',
    rank: '8th Kyu',
    statements: [
      { label: 'seen', text: 'Iwahiko pushes his rook pawn early against Fourth-File Rook.' },
      { label: 'seen', text: 'When he moves first, his king walks toward your rook, and a pawn check on 2d draws it out.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your rook opens file 6 and later comes home as a dragon, ready to back up an attack on file 5.',
          'You win a gold and his king comes to 4b, where a gold drop on 3c checks it.',
        ],
        goals: {
          opening: 'Move your rook to 6h and build the Mino castle with your king on 2h.',
          midgame: 'Check with a bishop drop to pull his gold away, then take the gold.',
          endgame: 'Drop the gold beside the king where your dragon guards it, and follow the king.',
        },
      },
      'cpu-first': {
        bridges: [
          'You have a spare pawn for a check, and your rook on 3f and your bishop both aim at the gold on 3c.',
          'Your dragon is on 3c and you have a bishop in hand to chase the king down file 1.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2, take back with your rook, and take the pawn beside it.',
          midgame: 'Draw the king to 2d with a pawn check, then take the gold on 3c with your bishop while your rook backs it up.',
          endgame: 'Keep checking the king along file 1 until it runs out of squares.',
        },
      },
    },
  },

  'ranked-06': {
    name: 'Ennosuke',
    rank: '7th Kyu',
    statements: [
      { label: 'seen', text: 'Ennosuke moves his rook to file 7 to meet Third-File Rook.' },
      { label: 'seen', text: 'An early pawn trade on file 2 fails against Ennosuke: his bishop takes the pawn on 2d, then his pawn takes your rook after it recaptures.' },
    ],
    routes: {
      main: {
        bridges: [
          'You win a pawn on 7c, and his knight now stands on 7c with your rook still aimed up the file.',
          'You keep the gold you won, and the rook in hand gives you a check on 6b that your tokin backs up.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 with your rook behind it, and promote on 7c.',
          midgame: 'Drop the pawn you won on 7d and promote again to win his rook and a gold.',
          endgame: 'Check with the rook in hand, win pieces back, and drop your gold beside the king.',
        },
      },
      'cpu-first': {
        bridges: [
          'You have a bishop in hand, and his own bishop has gone deep into your camp.',
        ],
        goals: {
          opening: 'Set up your silver and gold, then trade bishops and take back with your knight.',
          midgame: 'Drop your bishop where it reaches his far corner, then use what it captures to check.',
        },
      },
    },
  },

  'ranked-07': {
    name: 'Heikichi',
    rank: '7th Kyu',
    statements: [
      { label: 'seen', text: 'Heikichi leaves the pawn trade on file 2 open while his bishop stays on 2b.' },
      { label: 'seen', text: 'When he moves first, he trades bishops on 7g once your center pawn reaches 5d.' },
    ],
    routes: {
      main: {
        bridges: [
          'After the safe pawn trade on file 2, your king is safe around 7h, and your rook goes through file 8 to promote on 8b.',
          'You hold his silver and his gold, and your dragon guards the squares beside his king.',
        ],
        goals: {
          opening: 'Build the Boat castle with your king on 7h and your gold on 5h.',
          midgame: 'Offer your rook where his gold can take it, then take the gold with your dragon.',
          endgame: 'Use one drop to pull his silver away, then drop a silver your dragon guards.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your center pawn keeps going up file 5, and the bishop trade gives you a bishop to drop later.',
          'Your tokin on 6c covers 5c, the square where your rook will mate.',
        ],
        goals: {
          opening: 'Put the rook on 5h behind your center pawn and push the pawn to 5e.',
          midgame: 'Promote the center pawn with your rook behind it, then take on 6c.',
          endgame: 'Promote on file 5 again, and take back with your rook for mate.',
        },
      },
    },
  },

  'ranked-08': {
    name: 'Shinemon',
    rank: '6th Kyu',
    statements: [
      { label: 'seen', text: 'Shinemon brings his bishop out to 5e early against Fourth-File Rook.' },
      { label: 'seen', text: 'When he moves first, he moves his rook to file 7 to meet Third-File Rook.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your bishop on 5f guards 1b. After your lance takes on 1g, it also backs up the pawn you drop on 1b.',
          'Your tokin heads along his back rank toward the gold, and a lance on file 3 is ready to take it.',
        ],
        goals: {
          opening: 'Move your rook to 6h and build the Mino castle with your king on 2h.',
          midgame: 'Drop a pawn on 1b with your bishop guarding it, and promote it in the corner.',
          endgame: 'Win his gold and drop it beside the king where your pawn guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook backs up both the pawn break and your bishop’s capture on 7c, and you keep a pawn and a silver to drop.',
          'His gold has taken your promoted silver on 7a. Move your tokin off file 7 to clear your rook’s path to the gold.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 and bring your rook behind it.',
          midgame: 'Bring your bishop to 5e, promote a pawn on 7c, then drop a silver that forks his rook and his lance.',
          endgame: 'Take his gold with your rook, then drop a gold your tokin guards.',
        },
      },
    },
  },

  'ranked-09': {
    name: 'Tatsugoro',
    rank: '6th Kyu',
    statements: [
      { label: 'seen', text: 'Tatsugoro pushes his rook pawn down file 8 early.' },
      { label: 'seen', text: 'When he moves first, his rook comes down to 8f, and your bishop on 7g wins it.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your rook lifts from 6h and swings over to 2e, where it takes a pawn and backs an attack on the edge.',
          'The lance you win can be dropped back on 1i to back up a new pawn all the way to the king.',
        ],
        goals: {
          opening: 'Guard file 8 with your bishop and silver, then build the Mino castle.',
          midgame: 'Open the edge file, take back on 1f with your lance, then take on 1e where your rook guards it.',
          endgame: 'Push a pawn up file 1 with your lance behind it, and promote it beside the king.',
        },
      },
      'cpu-first': {
        bridges: [
          'Keep the rook you won in hand. With his rook gone from file 8, your own rook can use that file.',
          'Without his bishop, nothing guards 7a, where your dragon will land.',
        ],
        goals: {
          opening: 'Open your bishop’s diagonal and use the bishop to win his rook on file 8.',
          midgame: 'Promote your rook on 8a, and win the bishop he drops in front of it.',
          endgame: 'Offer the rook from your hand beside his king, then take on 7a.',
        },
      },
    },
  },

  'ranked-10': {
    name: 'Keizo',
    rank: '5th Kyu',
    statements: [
      { label: 'seen', text: 'Keizo pushes his rook pawn down file 8 early.' },
      { label: 'seen', text: 'When he moves first, both sides push their rook pawns, and your pawn promotes on 2c first.' },
    ],
    routes: {
      main: {
        bridges: [
          'The trade gives you a pawn to drop, and your dragon on 2h still looks up the open file.',
        ],
        goals: {
          opening: 'Guard 8f with your bishop, then trade the pawn on file 2 and take back with your rook.',
          midgame: 'Drop the pawn on 2d with your dragon behind it, and promote it to chase his bishop.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook is back on file 2, and you have a bishop in hand to drop.',
        ],
        goals: {
          opening: 'Push your rook pawn all the way and promote it on 2c before his pawn gets through.',
          midgame: 'Drop your bishop to pull his gold away, then send your rook in to take the silver it guarded.',
        },
      },
    },
  },

  'ranked-11': {
    name: 'Kyuhei',
    rank: '5th Kyu',
    statements: [
      { label: 'seen', text: 'Kyuhei shifts his rook from file 4 to file 7 to meet Third-File Rook.' },
      { label: 'seen', text: 'When he moves first, his king walks to 8b behind Fourth-File Rook.' },
    ],
    routes: {
      main: {
        bridges: [
          'You win a pawn on 7c, and your rook still backs up file 7 for the next one.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 with your rook behind it, and promote on 7c.',
          midgame: 'Drop the pawn you won on 7d and promote again with your rook guarding it.',
        },
      },
      'cpu-first': {
        bridges: [
          'His king has gone to 9b, your bishop sees his lance on 9a, and your edge pawn is ready.',
          'Your tokin checks and sends the king to 8a, then steps to 8c to guard a lance drop on 9c.',
        ],
        goals: {
          opening: 'Open your bishop’s diagonal and bring your knight to 6e, then check along the diagonal.',
          midgame: 'Trade the edge pawn, take back with your lance, and promote a pawn on 9c.',
          endgame: 'Follow the king along the edge with checks until your tokin guards the last one.',
        },
      },
    },
  },

  'ranked-12': {
    name: 'Gonzaemon',
    rank: '4th Kyu',
    statements: [
      { label: 'seen', text: 'Gonzaemon moves his bishop to 3c early, where it guards 2d.' },
      { label: 'seen', text: 'When he moves first, he plays Fourth-File Rook.' },
    ],
    routes: {
      main: {
        bridges: [
          'Both sides have a bishop in hand. Yours drops on 8f and later settles on 6f, ready to join the attack.',
          'Your tokin chases the king off file 2, and your rook promotes on the open file.',
        ],
        goals: {
          opening: 'Move your golds to 6h and 5h, then take back the bishop with your silver.',
          midgame: 'Once 2d is unguarded, push and drop pawns on file 2 with your rook behind them.',
          endgame: 'Chase the king with checks until a gold your bishop guards can stop it.',
        },
      },
      'cpu-first': {
        bridges: [
          'With 7c empty, your bishop goes through to his corner and takes a lance, a knight and a silver you can drop.',
          'You win a gold, and your horse on 5c guards 6b, where the gold can land.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 with your rook behind it, and trade it off to empty 7c.',
          midgame: 'Drop pieces next to his king to pull his gold away, and take it with your horse.',
          endgame: 'Check with a knight, then drop the gold beside the king where your horse guards it.',
        },
      },
    },
  },

  'ranked-13': {
    name: 'Kyubei',
    rank: '4th Kyu',
    statements: [
      { label: 'seen', text: 'Kyubei moves his rook to file 3 and walks his king to 8b.' },
      { label: 'seen', text: 'When you move first, Kyubei moves his rook to 3b and later back to 3a.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your rook is on the open file 7, and after the bishop trade you have a bishop to drop on 4c.',
          'The silver fork wins his rook, and you drop it on the back rank to check his king.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 with your rook behind it, and take back on 7d with the rook.',
          midgame: 'Trade bishops, then win a silver and drop it to fork his rook and knight.',
          endgame: 'Drop the rook to check along the back rank. If Kyubei blocks with his rook on 5a, take it and keep checking.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your center pawn and rook hold the middle while your bishop on 6f aims at his edge.',
          'Your knight’s capture gave you a pawn, and your horse on 9c is ready to step to 9b.',
        ],
        goals: {
          opening: 'Play Central Rook, bring your bishop to 6f, and walk your king to 3i.',
          midgame: 'Push the edge pawn, use your knight to draw his knight away, then promote on 9c.',
          endgame: 'Drop a pawn next to the king, then finish with your horse’s straight step.',
        },
      },
    },
  },

  'ranked-14': {
    name: 'Keikichi',
    rank: '3rd Kyu',
    statements: [
      { label: 'seen', text: 'Keikichi pushes his rook pawn early and breaks in on file 8.' },
      { label: 'seen', text: 'Both recorded wins are Double Wing Attack, where both sides push their rook pawns.' },
    ],
    routes: {
      main: {
        bridges: [
          'You have the pawn from file 8 in hand, and when his rook chases your bishop you can counterattack on file 7.',
          'The counterattack wins a gold, and the trade of rooks gives you a rook to drop.',
        ],
        goals: {
          opening: 'Push your rook pawn, take back on file 8, and keep pressing on file 2.',
          midgame: 'Answer his threats with bigger ones: drop a pawn that wins his silver and his gold.',
          endgame: 'Drop the rook to guard 6b along the rank, then drop the gold there.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your tokin is close to his bishop on 2b, and your rook holds file 2.',
          'You win a rook and a gold, and his king takes your tokin on 4a, right in front of the mating square.',
        ],
        goals: {
          opening: 'Push your rook pawn all the way and promote on 2c, taking the pawns he drops in front of your rook.',
          midgame: 'Let your tokin collect his bishop, silver and gold while he chases your other pieces.',
          endgame: 'Drop the rook to guard 4b along the rank, then drop the gold there.',
        },
      },
    },
  },

  'ranked-15': {
    name: 'Daian',
    rank: '3rd Kyu',
    statements: [
      { label: 'seen', text: 'Daian moves his bishop to 3c, where it guards 2d.' },
      { label: 'seen', text: 'When he moves first, he trades bishops on his second move.' },
      { label: 'tends', text: 'Daian likes to maneuver his rook.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your dragon can move sideways to the other wing, and it reaches 8d before you drop the pawn it will protect.',
          'His silver takes your tokin on 6c, and your dragon can go after it. Your knight on 5f guards 6d.',
        ],
        goals: {
          opening: 'Trade bishops first, then trade the pawn on file 2 and promote your rook.',
          midgame: 'Drop a pawn your dragon backs up, and promote it beside his king.',
          endgame: 'Win his silver and drop it next to the king where your knight guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Drop your bishop and take the pawn on 3d. It eyes 5b beside his king, while his bishop has moved to 5d.',
          'Your tokin on 5c guards 5b, where your bishop can land next to the king.',
        ],
        goals: {
          opening: 'Take back the bishop with your silver, keeping your rook at home.',
          midgame: 'Push your center pawn to win his bishop, even if it costs you a silver.',
          endgame: 'Drop a silver next to the king, then bring your bishop to 5b with your tokin guarding it.',
        },
      },
    },
  },

  'ranked-16': {
    name: 'Kameshiro',
    rank: '2nd Kyu',
    statements: [
      { label: 'seen', text: 'Kameshiro moves his rook to file 4 in both recorded wins.' },
      { label: 'seen', text: 'Both recorded wins end with Kameshiro resigning outside check, with many legal replies left.' },
    ],
    routes: {
      main: {
        bridges: [
          'His knight leaves its home square to take your tokin, you have a spare pawn, and your rook still looks up file 7.',
        ],
        goals: {
          opening: 'Bring your knight to 7g and your rook to 7h, then push the pawn on file 7 and promote on 7c.',
          midgame: 'Drop the pawn you won on 7d and promote again with your rook behind it.',
        },
      },
      'cpu-first': {
        bridges: [
          'His rook has moved to 2b, and you have a bishop to drop near it.',
        ],
        goals: {
          opening: 'Move your rook to 4h opposite his, then take his bishop when the diagonal opens.',
          midgame: 'Drop your bishop and then a knight next to his rook to win it.',
        },
      },
    },
  },

  'ranked-17': {
    name: 'Eizaemon',
    rank: '2nd Kyu',
    statements: [
      { label: 'seen', text: 'Eizaemon trades bishops early when your rook leaves its file.' },
      { label: 'seen', text: 'When he moves first, he swings his rook to file 2 to face yours.' },
    ],
    routes: {
      main: {
        bridges: [
          'You get a bishop to drop on 4c, where it forks his knight and gold, and the knight it wins drops back on 4c.',
          'The bishop drop on 3a wins the gold you need and removes the guard of 2c, so your rook can promote there.',
        ],
        goals: {
          opening: 'Open your bishop’s diagonal, move your rook to 6h, and take back the bishop trade with your silver.',
          midgame: 'Offer a bishop with check to pull his gold off 3b.',
          endgame: 'Drop the gold in front of the king where your dragon guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your bishop heads for 3a, and you keep the rook you won for later.',
          'You have a rook in hand again, and your horse on 3a is one step from 4a, the mating square.',
        ],
        goals: {
          opening: 'Trade pawns and rooks on file 2, then take on 4d with your bishop.',
          midgame: 'Block his dragon’s check with a rook drop, then take the dragon back.',
          endgame: 'Drop the rook to guard 4a first, then step your horse there.',
        },
      },
    },
  },

  'ranked-18': {
    name: 'Ihei',
    rank: '1st Kyu',
    statements: [
      { label: 'seen', text: 'Ihei pushes his rook pawn early and promotes it on 8g.' },
      { label: 'seen', text: 'Both recorded wins follow almost the same moves, whoever moves first.' },
    ],
    routes: {
      main: {
        bridges: [
          'You have a pawn in hand and a tokin beside his bishop. His rook on 8b and silver on 3a guard the bishop; draw the rook away first.',
          'You win his gold, and the check brings his king to 4a. Your bishop is ready to guard the square in front of it.',
        ],
        goals: {
          opening: 'Push your rook pawn through to 2c while you move your bishop off 8h and take back on 7i.',
          midgame: 'Drop a pawn to pull his rook off 8b, then let your tokin collect his bishop, silver and gold.',
          endgame: 'Promote your bishop on 5c to guard 4b, then drop the gold there.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your tokin stands next to his bishop on 2b. His rook on 8b and silver on 3a guard it; draw the rook away first.',
          'You keep the gold your tokin won, and your horse on 5c guards 4b.',
        ],
        goals: {
          opening: 'Push your rook pawn through to 2c while you move your bishop off 8h and take back on 7i.',
          midgame: 'Drop a pawn to pull his rook off 8b, then let your tokin collect his bishop, silver and gold.',
          endgame: 'Drop the gold on 4b, where your horse on 5c guards it.',
        },
      },
    },
  },

  'ranked-19': {
    name: 'Jinbei',
    rank: '1st Kyu',
    statements: [
      { label: 'seen', text: 'Jinbei pushes his edge or center pawn early and leaves the trade on 2d open.' },
      { label: 'seen', text: 'Both recorded wins trade on file 2 and promote your rook.' },
    ],
    routes: {
      main: {
        bridges: [
          'You have a spare pawn and a dragon, and the dragon can guard that pawn along the diagonal as well as the file.',
          'You hold his gold, and your tokin on 3a stands beside the square where that gold mates.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2 while his bishop is on 2b, and promote your rook on 2c.',
          midgame: 'Drop a pawn on 2d, guard 2c with your dragon, and promote to win his gold.',
          endgame: 'Drop the gold beside the king where your tokin guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'You have a pawn in hand and a dragon that can guard both 2d and 2c from 1d.',
          'Once your tokin leaves 3c to take the gold on 4b, your dragon on 3d will guard the gold drop on 3b.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2 while his bishop is on 2b, then promote your rook.',
          midgame: 'Drop a pawn on 2d, guard it with your dragon from 1d, and promote it.',
          endgame: 'Block his check, win his gold with your tokin, and drop it where your dragon guards it.',
        },
      },
    },
  },

  'ranked-20': {
    name: 'Kennosuke',
    rank: '1st Dan',
    statements: [
      { label: 'seen', text: 'Kennosuke walks his king all the way into the corner at 1a.' },
      { label: 'seen', text: 'When he moves first, he opens the bishops’ diagonal by pushing his pawn to 4e.' },
    ],
    routes: {
      main: {
        bridges: [
          'He puts a gold on 6b beside his rook on 8b, and both become targets from 7a once you have a bishop in hand.',
          'Your rook on file 6 joins the attack, and a gold drop on 4c backs up its invasion.',
        ],
        goals: {
          opening: 'Move your rook to 6h and build the Mino castle with your king on 2h.',
          midgame: 'Trade bishops, then drop yours on 7a to fork his rook and gold.',
          endgame: 'Chase the king into the corner with checks, and finish with a bishop your dragon guards.',
        },
      },
      'cpu-first': {
        bridges: [
          'When he pushes to 4e, your bishop can cross the open diagonal to 3c with check.',
          'You have his knight to drop, and your tokin on 3c guards 2b, where your rook will finish.',
        ],
        goals: {
          opening: 'Build a silver-and-gold screen, then push and take on file 2.',
          midgame: 'Take his bishop with check, then promote your pawn and win the knight that took back.',
          endgame: 'Chase the king with a knight and a silver, then take on 2b with your rook.',
        },
      },
    },
  },

  'ranked-21': {
    name: 'Yujiro',
    rank: '2nd Dan',
    statements: [
      { label: 'seen', text: 'Yujiro moves his gold to 3b early and leaves the pawn trade on file 2 open.' },
      { label: 'tends', text: 'Yujiro likes to maneuver his rook.' },
      { label: 'seen', text: 'When he moves first, his rook takes back on 2b after the bishop trade, which takes it off file 8.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your rook has an open file and you have a pawn in hand. The rook steps back to 2f to back up the pawn’s return to 2d.',
          'The gold you win comes back on 2c, and later it takes his silver, which you keep for the finish.',
        ],
        goals: {
          opening: 'Move your gold to 5h, then trade the pawn on file 2 and take back with your rook.',
          midgame: 'Drop a pawn on 2d with your rook behind it, and promote it to win his gold.',
          endgame: 'Keep the silver in hand while your checks drive the king, then drop it where your promoted knight guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'You have a bishop in hand and his rook has left file 8. Drop the bishop to win his rook, then put that rook on file 8.',
          'His silver has come onto your dragon’s file, and the silver and knight you win finish the game.',
        ],
        goals: {
          opening: 'Prepare with your silver, then trade bishops when the diagonal opens.',
          midgame: 'Drop a lance to pull his silver onto your dragon’s file, and promote your knight on 7c.',
          endgame: 'Drop the silver your promoted knight guards, then finish with a knight check.',
        },
      },
    },
  },

  'ranked-22': {
    name: 'Fujihiko',
    rank: '3rd Dan',
    statements: [
      { label: 'seen', text: 'Fujihiko moves his rook to 4b and walks his king toward file 7.' },
      { label: 'seen', text: 'His bishop on 3c guards 2d, so the recorded win lifts the rook to 2f instead of trading.' },
    ],
    routes: {
      main: {
        bridges: [
          'After the knight and pawn trade on file 7, your rook on 2f can swing across to 7f with check.',
          'Your dragon trades itself for his rook on 8a, and that rook is the piece that mates.',
        ],
        goals: {
          opening: 'Build the Boat castle and lift your rook to 2f without trading on file 2.',
          midgame: 'Drop a pawn on 7c with your rook behind it, and promote it to clear file 7.',
          endgame: 'Trade your dragon for his rook, then drop the rook beside the king where a silver guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook guards file 7 from behind, so a pawn that promotes on 7c checks the king on 6b.',
          'His pawn takes your second tokin and leaves a target on 7c. Keep the knight you won for a check later.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 and bring your rook in behind it.',
          midgame: 'Promote on 7c twice with your rook behind the pawn.',
          endgame: 'Follow the king along the back rank with checks from your rook, a knight and your bishop.',
        },
      },
    },
  },

  'ranked-23': {
    name: 'Danji',
    rank: '4th Dan',
    statements: [
      { label: 'tends', text: 'Danji specializes in Anaguma, the corner castle.' },
      { label: 'seen', text: 'Danji’s king reaches 1a when you move first and 1b when he moves first.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your king and rook work on different sides. When his rook comes to 6a, your rook on 6h can back up a pawn up file 6.',
          'The rook you win drops on 7a, and later it becomes the dragon that checks on 2a and draws the king out.',
        ],
        goals: {
          opening: 'Move your rook to 6h and build the Mino castle with your king on 2h.',
          midgame: 'Drop a pawn on 6c, clear your rook’s file, and promote the pawn to win his rook.',
          endgame: 'Draw the king out of the corner, then drop a gold on 3b to guard the mating gold drop on 2a.',
        },
      },
      'cpu-first': {
        bridges: [
          'File 2 is open up to your knight. Your bishop checks from 4d, and the knight leaves file 2 with a capture on 1c.',
          'Your dragon follows the king up the edge and takes the lance on 1a. Your bishop on 4d guards 2f for the last drop.',
        ],
        goals: {
          opening: 'Bring out both silvers and your edge knight, then trade on 2e and take back with the knight.',
          midgame: 'Check with your bishop, then offer the knight with check to open file 2 for your rook.',
          endgame: 'Follow the king along the edge with checks until a lance drop your bishop guards mates it.',
        },
      },
    },
  },

  'ranked-24': {
    name: 'Oyuki',
    rank: '5th Dan',
    statements: [
      { label: 'tends', text: 'Oyuki plays Left Mino when the position suits it.' },
      { label: 'seen', text: 'Both recorded wins end with Oyuki resigning before mate.' },
    ],
    routes: {
      main: {
        bridges: [
          'The trade gives you a pawn to drop, and your rook backs it up on the open file.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2 while the bishop can’t take back on 2d.',
          midgame: 'Drop a pawn your rook backs up, promote it, and use the silver it wins.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your king heads for 7i and takes back on 8h after the bishop trade, which gives you a bishop to drop.',
        ],
        goals: {
          opening: 'Build a shelter with your gold on 6h and silver on 7h, and push the pawns on files 2 and 4.',
          midgame: 'Use your pawns on files 2 and 4 to break in, then drop your bishop where a pawn guards it.',
        },
      },
    },
  },

  'ranked-25': {
    name: 'Zenzaburo',
    rank: '6th Dan',
    statements: [
      { label: 'seen', text: 'Zenzaburo pushes his rook pawn to 8d and 8e within his first moves.' },
      { label: 'tends', text: 'Zenzaburo plays Static Rook.' },
    ],
    routes: {
      main: {
        bridges: [
          'After he blocks file 2 again, your rook swings across to 5f and aims at the pawn on 5c.',
          'Your new dragon and the gold it won finish the game together.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2 and take back with your rook.',
          midgame: 'Offer a promoted bishop on 5c so his gold steps onto your rook’s file.',
          endgame: 'Follow the king with your dragon, and drop a gold it guards.',
        },
      },
      'cpu-first': {
        bridges: [
          'You have a pawn in hand and an open file 8. Your rook breaks in there, and your bishop later promotes on 9c.',
          'Your tokin on 6c guards 7b, and your horse can take the gold on 7a with check.',
        ],
        goals: {
          opening: 'Push your rook pawn, take back on file 8, and bring your rook across to that file.',
          midgame: 'Drop a pawn on 7d and promote it, trading your dragon to draw out his gold.',
          endgame: 'Take his gold with your horse, then drop it on 7b where your tokin guards it.',
        },
      },
    },
  },

  'ranked-26': {
    name: 'Kotetsu',
    rank: '7th Dan',
    statements: [
      { label: 'seen', text: 'Kotetsu moves his rook to 4b against Third-File Rook.' },
      { label: 'seen', text: 'When you move first, a recorded win trades bishops early and mates with a tokin your bishop guards.' },
    ],
    routes: {
      main: {
        bridges: [
          'Both sides have a bishop to drop. Yours goes to 4c, wins a pawn and promotes on 3d.',
          'Your bishop on 3d guards 4c, where your pawn promotes, and you have a rook in hand for the next check.',
        ],
        goals: {
          opening: 'Move your rook to 6h, push the pawn on file 4, and trade bishops when the diagonal opens.',
          midgame: 'Drop a pawn your horse guards, and promote it on 4c with your bishop behind it.',
          endgame: 'Check with a rook drop, then take the gold that captures it with your tokin.',
        },
      },
      'cpu-first': {
        bridges: [
          'After his knight takes your promoted pawn on 7c, your rook can take back up the file.',
          'You own the knight that will mate, and your dragon reaches 8c, where it covers the king’s third rank.',
        ],
        goals: {
          opening: 'Push the pawn on file 7 and bring your rook in behind it.',
          midgame: 'Let his knight take your promoted pawn on 7c, then take the knight and the silver with your rook.',
          endgame: 'Drop the knight where its jump checks the king and can’t be blocked.',
        },
      },
    },
  },

  'ranked-27': {
    name: 'Mankichi',
    rank: '8th Dan',
    statements: [
      { label: 'seen', text: 'In a recorded game Mankichi’s rook goes to file 3 on his third move.' },
      { label: 'tends', text: 'Mankichi favors Third-File Rook in the openings where it fits.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your pawn on file 7 draws his knight forward, and your rook behind it lets you drop a pawn there again at once.',
          'Keep the tokin: it walks from 7c to 5c, where it guards the square for the mating knight.',
        ],
        goals: {
          opening: 'Push your edge pawn and the pawn on file 7, bring your knight up, and put your rook on 7h.',
          midgame: 'Drop the pawn you won on 7d and promote again with your rook behind it.',
          endgame: 'Win a knight, even for your rook, and drop it where your tokin guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'His king is pushed to 8b, you have a knight in hand, and his gold on 5b is a target.',
          'The gold you win drops on 7c with check and guards 7b for the bishop drop.',
        ],
        goals: {
          opening: 'Push your edge pawn and the pawn on file 7, and win on 7c with your knight before your rook arrives.',
          midgame: 'Drop a knight to take his gold, so his other gold leaves 6a, where it guarded 7b.',
          endgame: 'Drop a bishop to win his silver, then drop that silver where your gold guards it.',
        },
      },
    },
  },

  'ranked-28': {
    name: 'Eisuke',
    rank: '9th Dan',
    statements: [
      { label: 'seen', text: 'Eisuke opens with his rook pawn.' },
      { label: 'tends', text: 'Eisuke favors attack.' },
    ],
    routes: {
      main: {
        bridges: [
          'Your rook stays on file 2 through several pawn drops, ready to back up your next pawn.',
          'Your tokin backs up the rook’s entry on 2a with check, then wins the silver you mate with.',
        ],
        goals: {
          opening: 'Bring out your bishop and silvers, then trade on file 2 and take back with your rook.',
          midgame: 'Drop a pawn on 2d with your rook behind it, and promote it to win his gold.',
          endgame: 'Draw his gold off 6a with a check, then drop a silver your dragon guards.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook breaks in on file 8, taking a knight and a lance, and your bishop promotes on 9c.',
          'Your tokin on 6c covers 7b, and your horse can take the gold on 7a.',
        ],
        goals: {
          opening: 'Push your rook pawn, let his rook leave file 8, then bring your rook across to that file.',
          midgame: 'Drop a pawn on 7d and promote it, trading your dragon for a silver.',
          endgame: 'Take his gold with your horse, then drop it on 7b where your tokin guards it.',
        },
      },
    },
  },

  'ranked-29': {
    name: 'Houo',
    rank: '10th Dan',
    statements: [
      { label: 'tends', text: 'Houo plays Left Mino when the position suits it.' },
      { label: 'seen', text: 'In a recorded game Houo moves a gold to 3b early, and the bishops are traded later.' },
    ],
    routes: {
      main: {
        bridges: [
          'The pawn you won can attack his silver from 2d, with your rook behind it.',
          'Your tokin’s check pulls his gold off 3a, your rook promotes on 2a, and your horse on 3c guards the mating square.',
        ],
        goals: {
          opening: 'Trade the pawn on file 2, trade bishops, and pull your rook back to 2h.',
          midgame: 'Drop a pawn on 2d with your rook behind it, and bring your bishop in on 3c.',
          endgame: 'Take the gold with your dragon and drop it in front of the king where your horse guards it.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook backs up drops and promotions on file 3, and your bishop on 8h also watches 3c.',
        ],
        goals: {
          opening: 'Trade the pawn on file 3 and keep your rook on that file.',
          midgame: 'Drop pawns on 3d and promote on 3c with your rook behind them.',
        },
      },
    },
  },

  'ranked-30': {
    name: 'Seio',
    rank: 'Shogi King',
    statements: [
      { label: 'setting', text: 'Seio searches up to six moves deep, with its variety setting at zero.' },
      { label: 'seen', text: 'In a recorded game Seio puts its rook on 4b after your early rook swing.' },
    ],
    routes: {
      main: {
        bridges: [
          'When file 4 is blocked, your rook swings across to 7h to back up a pawn on file 7.',
          'Your tokin on 6c guards 7b, which makes the checking bishop drop on 7b safe.',
        ],
        goals: {
          opening: 'Move your rook to 4h, bring your silver to 5g, and walk your king to 7i.',
          midgame: 'Push the pawn on file 7 with your rook behind it, and promote on 7c.',
          endgame: 'Clear his defenders with checks, then drop a bishop on 7b to guard the mating gold drop on 8a.',
        },
      },
      'cpu-first': {
        bridges: [
          'Your rook backs up the pawn on file 7, and your silver on 5g can take back on 6f.',
        ],
        goals: {
          opening: 'Move your rook to 4h opposite his, bring your silver to 5g, and walk your king to 7i.',
          midgame: 'With your rook on 7h, push and promote the pawn on file 7, then drop a knight to win his gold.',
        },
      },
    },
  },
};
