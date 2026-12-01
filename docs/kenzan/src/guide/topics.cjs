// The rail order is also the document and Previous/Next order.
const sections = (...entries) => entries.map(([id, title]) => ({ id, title }));
const numbered = (prefix, titles) => titles.map((title, index) => ({ id: prefix + (index + 1), title }));
const topic = (id, title, options = {}) => ({ id, title, ...options });
const checklist = (options = {}) => ({ completion: true, filter: 'checklist', ...options });
const chapter = (id, title) => topic(id, title, { filter: 'chapter', completionSection: 'substories' });
const minigame = (id, title, options) => topic(id, title, { minigame: true, filter: 'checklist', ...options });
const weaponSections = [
  { id: 'weapon-swords', title: 'Swords', before: 'weapon-group-1' },
  { id: 'weapon-kodachi', title: 'Kodachi', before: 'weapon-group-8' },
  { id: 'weapon-odachi', title: 'Odachi', before: 'weapon-group-11' },
  { id: 'weapon-special', title: 'Special weapons', before: 'weapon-group-14' },
  { id: 'weapon-materials', title: 'Forging materials' },
];

const tools = [
  topic('quest-map', 'Interactive map', { art: 'map', sub: 'Gion, Rakugai and beyond', view: 'map' }),
  topic('completion-tracker', 'Completion tracker', { art: 'tracker', parts: ['completion-theme-settings', 'completion-tracker'] }),
  topic('turtle-race-planner', 'Race planner', { art: 'race', sub: 'Turtle race simulator',
    parts: ['turtle-race-planner', 'turtle-planner-explained'] }),
  topic('shogi-game', 'Shogi', { art: 'shogi', sub: 'Play, learn and practice', parts: ['shogi-board'], screen: true,
    lazyAnchors: ['shogi-dojo-library-browse'],
    legacyAnchors: ['learn', 'shogi-learn', 'shogi-intro-title', 'shogi-intro-goal'] }),
  topic('weapon-tools', 'Weapon tools', { art: 'weapons', sub: 'Trees, compare, dual swords',
    parts: ['weapon-tools', 'weapon-share-dialog', 'weapon-tree-expanded'] }),
];

const groups = [
  { id: 'start', title: 'Start here', topics: [
    topic('overview', 'Guide overview', { parts: ['guide-overview-banner', 'substories', 'overview'] }),
    topic('missable-quests-and-rewards', 'Missable quests and rewards'),
  ] },
  { id: 'story', title: 'Substories', topics: [
    ...Array.from({ length: 7 }, (_, index) => chapter('chapter-' + (index + 5), 'Chapter ' + (index + 5))),
    chapter('finale', 'Finale'),
    topic('kakemawari-jobs-and-debt-collection', 'Kakemawari jobs and debt collection'),
  ] },
  { id: 'town', title: 'Around town', topics: [
    topic('collectibles', 'Collectibles', checklist({ sections: sections(
      ['collectibles-turtle-rescue', 'Turtle rescues'], ['collectibles-field-pickup', 'Fixed pickups'],
      ['collectibles-stage-weapon', 'Story-stage weapons'], ['collectibles-stage-supply', 'Story-stage supplies'],
      ['collectibles-quest-find', 'Quest finds'], ['collectibles-collection-reward', 'Collection rewards']) })),
    topic('locker-keys', 'Storage lockers', checklist({ sections: sections(
      ['locker-keys', 'Lockers'], ['locker-key-pickups', 'Locker key pickups']) })),
    topic('restaurant-completion', 'Food & drink', checklist({ parts: ['restaurant-completion', 'food-quizzes'], sections: sections(
      ['restaurant-completion', 'Overview'], ['restaurant-menu-10', 'Sushi Ginya'], ['restaurant-menu-12', 'Sake Ikkonya'],
      ['restaurant-menu-18', 'Sake Nakanokura'], ['restaurant-menu-23', 'Shirohebi Udon'],
      ['restaurant-menu-26', 'Countryside Teahouse'], ['restaurant-menu-29', 'Riverside Teahouse'],
      ['restaurant-menu-34', 'Hatsukaze Kitchen'], ['restaurant-menu-36', 'Koroyo Ryotei'], ['food-quizzes', 'Food quizzes']) })),
    topic('sideshow-performances', 'Sideshow performances', { filter: 'checklist',
      sections: sections(['sideshow-checklist', 'All seven shows']) }),
    topic('yujo', 'Yūjo', checklist({ completionSection: 'yujo-completion', sections: sections(
      ['yujo', 'Overview'], ['yujo-completion', 'Completion list'], ['yujo-kinuyo', 'Kinuyo'], ['yujo-suzukaze', 'Suzukaze'],
      ['yujo-momochika', 'Momochika'], ['yujo-hinagiku', 'Hinagiku'], ['yujo-hanamaru', 'Hanamaru'],
      ['yujo-shirayuki', 'Shirayuki'], ['yujo-asagiri', 'Asagiri']) })),
    topic('city-exploration', 'City exploration'),
    topic('random-encounters', 'Random encounters'),
  ] },
  { id: 'games', title: 'Minigames', topics: [
    minigame('minigame-completion', 'Minigames overview', checklist({ parts: ['minigame-completion', 'minigames'],
      sections: sections(['minigame-completion', 'Overview'], ['minigame-save-records', 'In-game records']) })),
    minigame('minigame-turtle-racing', 'Turtle racing', { sections: sections(
      ['turtle-race-start', 'Getting started'], ['turtle-gathering-title', 'Where to gather turtles'],
      ['collectibles-wild-turtle', 'Wild turtle spawns'], ['my-turtles-title', 'My turtles'],
      ['turtle-card-stats', 'Reading your turtle cards'], ['turtle-care', 'Feeding, rest and trust'], ['turtle-foods', 'Turtle food'],
      ['turtle-deaths', 'Lifespan and replacements'], ['turtle-betting', 'Race board and betting'], ['turtle-win', 'How to win'],
      ['turtle-planner-link', 'How the planner works'], ['turtle-race-route', 'Race-by-race route']) }),
    minigame('minigame-shogi', 'Shogi', { sections: sections(['minigame-shogi-challenges', 'Challenges'],
      ['minigame-shogi-ranked', 'Ranked matches'], ['minigame-shogi-rules', 'Rules and starting positions']) }),
    minigame('minigame-mahjong', 'Mahjong', { parts: ['minigame-mahjong-and-kabuki'] }),
    minigame('minigame-koi-koi', 'Koi-koi', { parts: ['minigame-gambling'] }),
    minigame('minigame-cho-han', 'Cho-han'),
    minigame('minigame-cee-lo', 'Cee-lo'),
    minigame('parlor-tokkuri', 'Tokkuri Toppling'),
    minigame('parlor-konpira', 'Konpira Fune Fune', { parts: ['minigame-yujo'] }),
    minigame('parlor-karuta', 'Iroha Karuta'),
    minigame('parlor-tosenkyo', 'Tosenkyo'),
    minigame('minigame-kabuki', 'Kabuki acting'),
  ] },
  { id: 'combat', title: 'Combat & training', topics: [
    topic('heat-action-completion', 'Heat actions', checklist({ sections: [
      ...sections(['heat-action-completion', 'Overview']),
      ...numbered('heat-action-group-', ['Brawling', 'Weapon', 'Finisher', 'Hidden Blade', 'Certain Death',
        'Heavy Sword', 'Fang and Blade', 'Ultimate Sword Secret', 'Gion Martial Arts']),
    ] })),
    topic('ability-completion', 'Abilities', checklist({ sections: [
      ...sections(['ability-completion', 'Overview']),
      ...numbered('ability-group-', ['Fighting Spirit', 'All-Purpose', 'Unarmed', 'Martial Arts Secret', 'Single Sword',
        'Hidden Blade', 'Dual Sword', 'Certain Death', 'Odachi', 'Heavy Sword', 'Kodachi', 'Fang and Blade', 'Ultimate Sword Secret']),
    ] })),
    topic('training-and-upgrades', 'Training & upgrades', { filter: 'checklist', sections: sections(
      ['training-and-upgrades', 'Overview'], ['training-komaki', 'Gion Martial Arts Dojo'],
      ['training-zanki', 'Zanki Dojo'], ['training-tengu', 'Tengu mask battles']) }),
    minigame('minigame-training-mastery', 'Training minigames', checklist({ completionSection: 'minigame-training-mastery',
      sections: sections(['training-yabusame', 'Yabusame'], ['training-melon', 'Iaigiri Spirit Tempering'],
        ['training-waterfall', 'Waterfall Meditation'], ['training-scarecrow', 'Scarecrow Formations'], ['training-jiraiya', 'Jiraiya Chambers']) })),
    topic('revelations', 'Revelations', { filter: 'checklist', sections: sections(
      ['revelations', 'Overview'], ['revelation-pictures', 'Picture revelations'],
      ['revelation-training', 'Training revelations'], ['revelation-finale', 'Finale dojo follow-up']) }),
    topic('arena-and-completion', 'Coliseum', checklist({
      sections: sections(['coliseum-fighters', 'Fighters'], ['coliseum-tournaments', 'Tournament clears']) })),
  ] },
  { id: 'gear', title: 'Gear & items', topics: [
    topic('weapon-completion', 'Weapons', checklist({ sections: weaponSections })),
    topic('armor-reference', 'Armor'), topic('accessories-reference', 'Accessories'),
    topic('items-valuables', 'Items & valuables'),
    topic('training-inventions', 'Inventions', checklist()),
  ] },
  { id: 'ref', title: 'Reference', topics: [
    topic('postgame-modes', 'Postgame modes'),
    topic('ultimate-match', 'Ultimate Match', { filter: 'checklist', sections: sections(
      ['ultimate-melee', 'Melee'], ['ultimate-duel', 'Duel'], ['ultimate-challenge', 'Challenge'],
      ['ultimate-rebirth', 'Rebirth'], ['ultimate-ultimate', 'Ultimate']) }),
    topic('reference-guides', 'Reference guides'),
  ] },
];

module.exports = { tools, groups };
