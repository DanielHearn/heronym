import type { Theme } from './types'

// This is the original RACES/CLASSES content from data.ts, restructured
// under the shared lineage/calling shape. Nothing about the generation
// logic changes for this theme — it's the same banks, same fusion rules.
// Each lineage's gendered sound layers are tailored to its naming style.

export const fantasy: Theme = {
  label: 'Fantasy',
  icon: 'wand',
  lineageLabel: 'Race',
  callingLabel: 'Class',
  lineage: {
    human: {
      label: 'Human',
      masculine: { codas: ['ric', 'ald', 'win', 'ard', 'mund', 'ton'], codaChance: 0.65 },
      feminine: { codas: ['a', 'elle', 'wen', 'ia', 'lyn', 'ette'], codaChance: 0.65 },
      syll: {
        onsets: [
          'b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'w',
          'br', 'cl', 'dr', 'fr', 'gr', 'st', 'th', 'wh', 'cr', 'fl', 'gl', 'pr', 'sw', 'tr', 'y', '',
        ],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ae', 'io', 'ia', 'ay', 'ea', 'ei', 'el', 'or', 'ie'],
        codas: ['n', 'r', 'l', 's', 'd', 't', 'nd', 'rd', 'ric', 'wen', 'ton', 'mund', 'len', 'mar', 'wyn', 'ric', 'val', 'mere'],
        min: 2,
        max: 3,
        codaChance: 0.5,
      },
      surname: {
        prefixes: [
          'Ash', 'Black', 'Thorn', 'Winter', 'Hale', 'Fair', 'Sterling', 'Marl', 'Cross', 'Wynd',
          'Dela', 'Riven', 'Storm', 'Bright', 'Old', 'Fox', 'Raven', 'Red', 'Gold', 'Green',
          'Oak', 'Brook', 'Harrow', 'Mercer', 'Fenwick', 'Hart', 'Gilt', 'Lark', 'Kestrel', 'Whitlock',
          'Ravenhill', 'Ashby', 'Caldwell', 'Dunmore', 'Erlend', 'Farrow', 'Greaves', 'Holloway', 'Ingram', 'Jessup', 'Kellan',
          'Lowell', 'Marsh', 'Netherby', 'Orme', 'Penrose', 'Quarry', 'Rowan', 'Selby', 'Tanner', 'Underhill',
        ],
        suffixes: [
          'ford', 'wood', 'thorne', 'ston', 'ridge', 'weather', 'cross', 'hall', 'den', 'croix',
          'field', 'worth', 'gate', 'moor', 'brook', 'well', 'mere', 'ley', 'bourne', 'barrow',
          'bridge', 'holm', 'dale', 'stead', 'shire', 'wick', 'crest', 'vale', 'bury', 'ham',
          'haven', 'hurst', 'by', 'croft', 'gale', 'stone', 'mont', 'lock', 'ton', 'wall',
          'pool', 'more', 'worthy', 'lynn', 'den', 'sted', 'thwaite', 'forth', 'win', 'man',
        ],
      },
    },
    elf: {
      label: 'Elf',
      syll: {
        onsets: ['th', 's', 'l', 'n', 'c', 'v', 'f', 'el', 'sil', 'cal', 'gal', 'mir', 'nim', 'fae', 'lor', 'ael', 'ith', 'lyr', 'sel', ''],
        vowels: ['a', 'ae', 'i', 'ie', 'ei', 'io', 'y', 'ia', 'e', 'ui', 'ea'],
        codas: ['l', 'n', 'r', 'th', 'rel', 'wen', 'dor', 'las', 'riel', 'lith', 'ra', 'viel'],
        min: 2,
        max: 3,
        codaChance: 0.55,
      },
      // Shared Elven onsets for every gender.
      neutral: {
        onsets: ['th', 's', 'l', 'n', 'c', 'v', 'f', 'el', 'sil', 'cal', 'gal', 'mir', 'nim', 'fae', 'lor', 'ael', 'ith', 'lyr', 'sel', ''],
      },
      // Softer, open endings.
      feminine: {
        codas: ['riel', 'wen', 'iel', 'lith', 'ra', 'viel', 'ael'],
        codaChance: 0.7,
      },
      // Firmer endings with fewer codas.
      masculine: {
        codas: ['dor', 'las', 'thal', 'ion', 'n', 'r', 'thir'],
        codaChance: 0.45,
      },
      surname: {
        prefixes: [
          'Moon', 'Star', 'Silver', 'Dusk', 'Night', 'Sun', 'Ember', 'Frost', 'Wind', 'Thorn',
          'Even', 'Mist', 'Dawn', 'Shadow', 'Willow', 'River', 'Luna', 'Silverleaf', 'Green', 'Pearl',
          'Aster', 'Lumen', 'Glimmer', 'Sapphire', 'Crystal', 'Tidal', 'Verdant', 'Azure', 'Gilded', 'Evermore',
          'Caelum', 'Elowen', 'Faelar', 'Galenor', 'Havenreach', 'Ithil', 'Lothren', 'Miriel', 'Nimrael', 'Olwen',
          'Qelindë', 'Rhiannon', 'Sylvan', 'Thalor', 'Ulmara', 'Vaelith', 'Wyrdsong', 'Yavanna', 'Zephyr', 'Amaranth',
        ],
        suffixes: [
          'whisper', 'fall', 'leaf', 'runner', 'bloom', 'ward', 'wood', 'vale', 'rider', 'weave',
          'star', 'glade', 'bough', 'brook', 'song', 'glen', 'breeze', 'dell', 'mantle', 'spire',
          'shade', 'grace', 'lark', 'petal', 'wing', 'heart', 'shimmer', 'crown',
          'arin', 'elion', 'iel', 'ion', 'ath', 'orin', 'thiel', 'wyn', 'dir', 'laurë',
          'meneth', 'nessa', 'quendi', 'rhun', 'silme', 'tarien', 'vanya', 'ysse', 'eru', 'lossë',
        ],
      },
    },
    dwarf: {
      label: 'Dwarf',
      masculine: { codas: ['grim', 'gar', 'dun', 'drum', 'bek', 'rik'], codaChance: 0.8 },
      feminine: { codas: ['dis', 'hild', 'run', 'dora', 'wen', 'a'], codaChance: 0.75 },
      syll: {
        onsets: ['b', 'd', 'g', 'k', 'gr', 'br', 'dr', 'kr', 'th', 'st', 'bal', 'thor', 'dur', 'grim', 'kor', 'or', 'bar', 'brok', 'dwal', 'far', 'thra'],
        vowels: ['a', 'o', 'u', 'or', 'ur', 'ai', 'au', 'ei'],
        codas: ['k', 'g', 'd', 'n', 'm', 'r', 'rik', 'grim', 'dun', 'gar', 'bek', 'din', 'drum', 'grim', 'mar'],
        min: 2,
        max: 3,
        codaChance: 0.75,
      },
      surname: {
        prefixes: [
          'Iron', 'Stone', 'Anvil', 'Deep', 'Battle', 'Coal', 'Ember', 'Hammer', 'Steel', 'Granite',
          'Gold', 'Grim', 'Copper', 'Cinder', 'Frost', 'Red', 'Bronze', 'Oak', 'Mithril', 'Forge',
          'Tunnel', 'Boulder', 'Flint', 'Ironhold', 'Rune', 'Oreheart', 'Slate', 'Ironbrow',
          'Balin', 'Thrain', 'Grimnir', 'Brokkr', 'Durnhal', 'Kazrak', 'Morgrim', 'Nakhul', 'Thorgrim', 'Vondrak',
          'Gorin', 'Hallvard', 'Ulfgar', 'Torvald', 'Skarn', 'Hurrin', 'Ravenmoor', 'Kettlebrand', 'Basalt', 'Adamant',
        ],
        suffixes: [
          'fist', 'beard', 'heart', 'delver', 'hammer', 'forge', 'fall', 'shanks', 'hide', 'jaw',
          'vein', 'hold', 'helm', 'mantle', 'delve', 'shield', 'stone', 'brow', 'axe', 'crag',
          'ward', 'pick', 'seam', 'mine', 'bane', 'gut', 'anvil',
          'drum', 'gard', 'rik', 'dur', 'mund', 'brand', 'kaz', 'grim', 'thur', 'holt',
          'bridge', 'ingot', 'lode', 'spike', 'strike', 'cog', 'vault', 'shaft', 'ore', 'bolt',
        ],
      },
    },
    orc: {
      label: 'Orc',
      masculine: { codas: ['gash', 'rok', 'nak', 'thok', 'zug', 'k'], codaChance: 0.9 },
      feminine: { codas: ['gra', 'shka', 'zha', 'gash', 'ruk', 'a'], codaChance: 0.85 },
      syll: {
        onsets: ['g', 'k', 'z', 'v', 'x', 'gr', 'kr', 'vr', 'zg', 'ug', 'mor', 'thok', 'drak', 'gar', 'gor', 'rak', 'snar', 'urg'],
        vowels: ['a', 'u', 'o', 'ak', 'ug', 'ash', 'û', 'â'],
        codas: ['k', 'g', 'sh', 'z', 'gh', 'nak', 'gash', 'rok', 'zog', 'th', 'rag', 'muk', 'gar'],
        min: 2,
        max: 2,
        codaChance: 0.85,
      },
      surname: {
        prefixes: [
          'Blood', 'Skull', 'Iron', 'Bone', 'Death', 'Rage', 'War', 'Grim', 'Ash', 'Black',
          'Doom', 'Gore', 'Crag', 'Ruin', 'Dire', 'Fell', 'Scar', 'Brute', 'Savage', 'Wrath',
          'Gnash', 'Marrow', 'Spite', 'Slag', 'Thrash', 'Stormrage',
          'Gorak', 'Grishnak', 'Mauk', 'Ruzrag', 'Snaga', 'Throk', 'Urzog', 'Varghul', 'Zagrak', 'Krudd',
          'Bloodfang', 'Charnel', 'Deathmaw', 'Gutrot', 'Hellhowl', 'Mudgut', 'Rotjaw', 'Shankbone', 'Skullsplitter', 'Tuskmaw',
        ],
        suffixes: [
          'fang', 'crusher', 'jaw', 'grip', 'fist', 'hide', 'tusk', 'howl', 'hold', 'bane',
          'maw', 'scar', 'breaker', 'rend', 'snarl', 'render', 'skull', 'spitter', 'stomp', 'reaver',
          'sunder', 'gore', 'tooth', 'slayer', 'crush', 'bash',
          'gash', 'grul', 'krak', 'mog', 'nak', 'rok', 'zag', 'throg', 'urk', 'vark',
          'bone', 'chopper', 'drool', 'gnasher', 'guts', 'hacker', 'splitter', 'stabber', 'wrencher', 'yank',
        ],
      },
    },
    halfling: {
      label: 'Halfling',
      masculine: { codas: ['wick', 'well', 'by', 'kin', 'ot', 'wise'], codaChance: 0.6 },
      feminine: { codas: ['berry', 'belle', 'y', 'in', 'petal', 'bloom'], codaChance: 0.65 },
      syll: {
        onsets: ['b', 'p', 't', 'd', 'w', 'br', 'fl', 'gl', 'pl', 'tob', 'pip', 'mil', 'ros', 'dai', 'bim', 'cob', 'hob', 'merry', 'posy'],
        vowels: ['i', 'o', 'a', 'e', 'ie', 'oo', 'u', 'ea', 'ai'],
        codas: ['n', 'le', 'y', 'ot', 'in', 'kle', 'by', 'wick', 'berry', 'kin', 'wise', 'well'],
        min: 2,
        max: 3,
        codaChance: 0.55,
      },
      surname: {
        prefixes: [
          'Under', 'Good', 'Bramble', 'Green', 'Tea', 'Apple', 'Meadow', 'Honey', 'Thistle', 'Fair',
          'Puddle', 'Sweet', 'Bumble', 'Clover', 'Daisy', 'Hazel', 'Merry', 'Pippin', 'Hearth', 'Marigold',
          'Cobble', 'Thimble', 'Barley', 'Dimple', 'Juniper', 'Sunny', 'Tuck',
          'Ashcombe', 'Brandybuck', 'Chubb', 'Dabble', 'Elderberry', 'Fernbottom', 'Gammon', 'Huckle', 'Lumpkin', 'Mossy',
          'Nettlefoot', 'Oatley', 'Pennywhistle', 'Quillfeather', 'Rushlight', 'Smallwood', 'Tollin', 'Wigglebottom', 'Yarrow', 'Ziggle',
        ],
        suffixes: [
          'hill', 'barrel', 'ton', 'bottle', 'leaf', 'wick', 'lark', 'pot', 'down', 'barrow',
          'foot', 'grass', 'berry', 'bloom', 'burrow', 'button', 'crumb', 'hollow', 'patch', 'field',
          'muffin', 'lane', 'spoon', 'brook', 'nook', 'kettle', 'pie', 'stile',
          'bottom', 'bramble', 'dingle', 'fellow', 'fern', 'gill', 'hob', 'knoll', 'mead', 'nibble',
          'pennywick', 'quaff', 'rill', 'sprout', 'tuft', 'vale', 'whistle', 'wobble', 'yarrow', 'zest',
        ],
      },
    },
    gnome: {
      label: 'Gnome',
      masculine: { codas: ['ix', 'bit', 'wick', 'et', 'bolt', 'ble'], codaChance: 0.75 },
      feminine: { codas: ['ette', 'izzle', 'wink', 'le', 'belle', 'ina'], codaChance: 0.75 },
      syll: {
        onsets: ['f', 'z', 't', 'w', 'sp', 'fl', 'fr', 'tw', 'cog', 'zig', 'tob', 'niff', 'wren', 'bix', 'diz', 'fizz', 'gim', 'quill'],
        vowels: ['i', 'e', 'o', 'izz', 'ib', 'a', 'u', 'ee'],
        codas: ['ble', 'le', 'kle', 'wick', 'et', 'ix', 'ot', 'in', 'zzle', 'wink', 'bit', 'wick'],
        min: 2,
        max: 3,
        codaChance: 0.7,
      },
      surname: {
        prefixes: [
          'Cog', 'Gear', 'Spark', 'Bristle', 'Bellow', 'Tinker', 'Rustle', 'Wicker', 'Flare', 'Piston',
          'Copper', 'Dooh', 'Brass', 'Glimmer', 'Wobble', 'Button', 'Fizzle', 'Sprocket', 'Widget', 'Nimble',
          'Clank', 'Quill', 'Bolt', 'Gizmo', 'Whirl', 'Lathe',
          'Ampere', 'Boltwick', 'Cogsworth', 'Dynamo', 'Fizzwhistle', 'Gadgetry', 'Humbug', 'Ironwhistle', 'Kettlecog', 'Lensgrind',
          'Mainspring', 'Nubbin', 'Oddlebob', 'Pinchwick', 'Quibble', 'Rivetson', 'Sputter', 'Tickwhistle', 'Vexmite', 'Zippwrench',
        ],
        suffixes: [
          'sprocket', 'whistle', 'wrench', 'cap', 'brass', 'top', 'bottom', 'spring', 'wick', 'whirl',
          'fizz', 'icket', 'gear', 'spark', 'bobbin', 'gadget', 'blink', 'puff', 'dinger', 'shine',
          'spinner', 'gasket', 'rivet', 'ratchet', 'zap', 'tinker',
          'bolt', 'clink', 'dial', 'fuse', 'gizmo', 'grind', 'hinge', 'knob', 'lever', 'nozzle',
          'pivot', 'pulley', 'sprung', 'thimble', 'tweak', 'valve', 'widget', 'winch', 'zipper', 'bauble',
        ],
      },
    },
    tiefling: {
      label: 'Tiefling',
      masculine: { codas: ['th', 'oth', 'vyr', 'rak', 'xus', 'zar'], codaChance: 0.75 },
      feminine: { codas: ['zael', 'ria', 'eth', 'ara', 'iel', 'vex'], codaChance: 0.7 },
      syll: {
        onsets: ['z', 'x', 'v', 'k', 'd', 'dr', 'kr', 'zh', 'vh', 'ash', 'mor', 'nyr', 'sel', 'vel', 'zar', 'mal', 'ith'],
        vowels: ['a', 'i', 'o', 'ae', 'y', 'io', 'e', 'ai', 'û'],
        codas: ['th', 'x', 'z', 'riel', 'mos', 'rak', 'oth', 'ar', 'vyr', 'zael', 'rith'],
        min: 2,
        max: 3,
        codaChance: 0.65,
      },
      surname: {
        prefixes: [
          'Dusk', 'Ash', 'Ember', 'Night', 'Cinder', 'Brim', 'Hell', 'Soul', 'Shadow', 'Sin',
          'Grim', 'Void', 'Vex', 'Doom', 'Black', 'Wicked', 'Pyre', 'Sorrow', 'Hex', 'Blight',
          'Ruin', 'Malice', 'Sable', 'Ebon', 'Thorn', 'Wraith',
          'Abyssal', 'Bloodmere', 'Cindervane', 'Damnation', 'Ghastly', 'Infernal', 'Lilith', 'Morrow', 'Nightbane', 'Obsidian',
          'Perdition', 'Quietus', 'Ravager', 'Scarlet', 'Tormentor', 'Umbral', 'Vesper', 'Wrathborn', 'Yarrowdark', 'Zephyrine',
        ],
        suffixes: [
          'mourne', 'born', 'kin', 'flame', 'wake', 'stone', 'ward', 'rend', 'mere', 'weaver',
          'horn', 'kiss', 'curse', 'veil', 'mark', 'wrath', 'brand', 'vow', 'hollow', 'gate',
          'ash', 'bane', 'spire', 'craft', 'tide', 'heart', 'thorn',
          'azra', 'dorn', 'graven', 'lash', 'maw', 'nyx', 'osh', 'pyre', 'rhaz', 'siren',
          'tarn', 'uth', 'vash', 'wyr', 'xerath', 'yzol', 'zael', 'emberglow', 'gloam', 'hollowmoon',
        ],
      },
    },
    dragonborn: {
      label: 'Dragonborn',
      masculine: { codas: ['rax', 'thar', 'goth', 'drax', 'kesh', 'vorn'], codaChance: 0.9 },
      feminine: { codas: ['zora', 'vara', 'thra', 'kesh', 'ithra', 'a'], codaChance: 0.85 },
      syll: {
        onsets: ['dr', 'kr', 'thr', 'vr', 'zr', 'bh', 'rh', 'kas', 'vor', 'nyv', 'ith', 'tor', 'drav', 'khar', 'vrax', 'zora'],
        vowels: ['a', 'o', 'ae', 'ax', 'ex', 'i', 'ei', 'au'],
        codas: ['ath', 'ax', 'or', 'oth', 'rax', 'vex', 'thar', 'goth', 'drax', 'kesh', 'var'],
        min: 2,
        max: 3,
        codaChance: 0.8,
      },
      surname: {
        prefixes: [
          'Ash', 'Iron', 'Storm', 'Ember', 'Flame', 'Night', 'Blood', 'Thunder', 'Sun', 'Frost',
          'Coal', 'Dusk', 'Sky', 'Crimson', 'Obsidian', 'Rime', 'Drake', 'Wyrm', 'Bronze', 'Gold',
          'Pyre', 'Ruby', 'Sapphire', 'Jade', 'Sear', 'Scale',
          'Aurak', 'Bahamut', 'Cindrax', 'Draxis', 'Ferrum', 'Ghaleth', 'Ixtral', 'Keshvar', 'Morvax', 'Pyraxis',
          'Rhaxul', 'Sathrak', 'Tiamaxi', 'Vaelroth', 'Xarrath', 'Yrvelle', 'Zarakhai', 'Velkarax', 'Thyrakan', 'Vorrikh',
        ],
        suffixes: [
          'scale', 'wing', 'claw', 'hide', 'born', 'crest', 'flight', 'fang', 'storm', 'tail',
          'maw', 'spire', 'heart', 'crown', 'fury', 'talon', 'ember', 'wyrm', 'sun', 'dawn',
          'glide', 'horn', 'roar', 'sear', 'gleam', 'ridge',
          'arax', 'drak', 'ghan', 'ixen', 'kazh', 'malek', 'nyx', 'ovar', 'quor', 'rhath',
          'shazar', 'tiakar', 'vrax', 'wyrth', 'xoth', 'yrax', 'zaneth', 'skythorn', 'emberwing', 'sunscale',
        ],
      },
    },
    halforc: {
      label: 'Half-Orc',
      masculine: { codas: ['nak', 'gar', 'rok', 'th', 'dak', 'brak'], codaChance: 0.85 },
      feminine: { codas: ['shka', 'vara', 'ga', 'ra', 'thra', 'zha'], codaChance: 0.8 },
      syll: {
        onsets: ['g', 'k', 'v', 'dr', 'thr', 'kr', 'ash', 'mol', 'dren', 'kar', 'gor', 'ruk', 'thar', 'brak'],
        vowels: ['a', 'u', 'o', 'e', 'i', 'au'],
        codas: ['k', 'sh', 'g', 'nak', 'hide', 'gar', 'rok', 'th', 'dak', 'var'],
        min: 2,
        max: 2,
        codaChance: 0.75,
      },
      surname: {
        prefixes: [
          'Iron', 'Battle', 'Storm', 'Rock', 'Ash', 'Wolf', 'Black', 'Grim', 'Thorn', 'War',
          'Ridge', 'Hollow', 'Cinder', 'Fang', 'Oak', 'Thunder', 'Boulder', 'Feral', 'Wild', 'Crag',
          'Scarred', 'Brawn', 'Mire', 'Cudgel', 'Marsh', 'Tusk',
          'Bramwell', 'Cawdor', 'Dunrach', 'Garrow', 'Harrowgate', 'Kestrell', 'Mordane', 'Roarke', 'Stannick', 'Vellmar',
          'Wroughton', 'Yarrick', 'Brackenridge', 'Coldmoor', 'Drummond', 'Ironwald', 'Keeghan', 'Lowmere', 'Ruthven', 'Skelder',
        ],
        suffixes: [
          'scar', 'born', 'hide', 'jaw', 'claw', 'bane', 'moor', 'hold', 'fang', 'axe',
          'brand', 'fell', 'break', 'maul', 'heart', 'brow', 'tooth', 'crush', 'spear', 'mark',
          'shield', 'stride', 'fury', 'breaker', 'mane', 'walker',
          'brook', 'cairn', 'dun', 'gard', 'hallow', 'hart', 'mere', 'ridge', 'roak', 'vale',
          'wick', 'worth', 'wraith', 'keep', 'lock', 'ward', 'hammer', 'thorne', 'tor', 'run',
        ],
      },
    },
    drow: {
      label: 'Drow',
      masculine: { codas: ['zzin', 'ssra', 'th', 'dra', 'xil', 'vrae'], codaChance: 0.7 },
      feminine: { codas: ['rae', 'vrae', 'lith', 'ssra', 'nyth', 'zha'], codaChance: 0.7 },
      syll: {
        onsets: ['v', 'z', 'q', 'x', 'dr', 'sh', 'ny', 'zh', 'bel', 'kael', 'ryl', 'sos', 'phae', 'zha', 'vel', 'xal'],
        vowels: ['a', 'i', 'ae', 'io', 'y', 'e', 'ei', 'ui'],
        codas: ['ra', 'th', 'el', 'dra', 'rae', 'nyth', 'lith', 'ssra', 'vrae', 'zzin'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Dusk', 'Shadow', 'Night', 'Void', 'Black', 'Web', 'Nether', 'Spider', 'Umbra', 'Vael',
          'Malith', 'Ny', 'Sable', 'Silk', 'Gloom', 'Onyx', 'Obsidian', 'Abyss', 'Thread', 'Venom',
          'Pale', 'Ilith', 'Ryl', 'Quiet', 'Ebon',
          'Araj', 'Baenre', 'Clacker', 'Daermon', 'Eilistraee', 'Faerzress', 'Gromph', 'Hirgoth', 'Jaezred', 'Kenafin',
          'Lolth', 'Myrkul', 'Nalfeshnee', 'Oblodra', 'Phaere', 'Quenthel', 'Sorcere', 'Tuthrak', 'Uvrann', 'Xorlarrin',
        ],
        suffixes: [
          'blade', 'veil', 'shade', 'whisper', 'mourn', 'born', 'kiss', 'leaf', 'woven', 'thorne',
          'fall', 'reign', 'fang', 'spire', 'web', 'mourne', 'lance', 'hymn', 'shroud', 'dirge',
          'thread', 'crown', 'sting', 'silk', 'song', 'bane',
          'arrow', 'cloak', 'dagger', 'fane', 'gloom', 'hex', 'imbra', 'knell', 'lash', 'niss',
          'ophid', 'pyre', 'quor', 'rune', 'siege', 'tarn', 'unholy', 'vex', 'wyrm', 'yhn',
        ],
      },
    },
    nightelf: {
      label: 'Night Elf',
      masculine: { codas: ['dor', 'th', 'aris', 'wyn', 'dil', 'n'], codaChance: 0.6 },
      feminine: { codas: ['riel', 'ien', 'ara', 'wyn', 'luna', 'a'], codaChance: 0.65 },
      syll: {
        onsets: ['sh', 't', 'm', 'v', 'k', 'el', 'fen', 'ony', 'ash', 'or', 'ny', 'dor', 'fur', 'wyn', 'lun', 'thal', ''],
        vowels: ['a', 'i', 'e', 'o', 'y', 'ie', 'ae', 'ia', 'u', 'ei'],
        codas: ['n', 's', 'th', 'ra', 'dor', 'ien', 'wyn', 'ah', 'riel', 'dil', 'aris'],
        min: 2,
        max: 3,
        codaChance: 0.5,
      },
      surname: {
        prefixes: [
          'Moon', 'Star', 'Shadow', 'Silver', 'Dream', 'Wind', 'Grove', 'Dawn', 'Ancient', 'Wild',
          'Whisper', 'Nightsong', 'Ashen', 'Starlight', 'Twilight', 'Starlit', 'Lunar', 'Mourning', 'Eternal', 'Ember',
          'Verdant', 'Glade', 'Sable', 'Sage', 'Mist',
          'Aethorn', 'Brightwood', 'Cendril', 'Duskmantle', 'Elarion', 'Felwyn', 'Glimmerfern', 'Hollowdell', 'Ilvarin', 'Kaelith',
          'Lorien', 'Moonwhisper', 'Nightbloom', 'Onyxveil', 'Pelarion', 'Quelthas', 'Riverstar', 'Silvarra', 'Thessaly', 'Umbrelle',
        ],
        suffixes: [
          'song', 'stride', 'weave', 'glen', 'leaf', 'dancer', 'sworn', 'walker', 'grove', 'wind',
          'claw', 'shade', 'bark', 'bloom', 'watcher', 'petal', 'crest', 'ward', 'rain', 'moon',
          'tide', 'spire', 'herald', 'veil', 'glow',
          'aris', 'bane', 'cair', 'dren', 'fael', 'gelion', 'hael', 'ivar', 'lune', 'mourn',
          'nyl', 'orrin', 'quel', 'rune', 'sael', 'thiel', 'vhain', 'wyl', 'xan', 'zephyr',
        ],
      },
    },
    forsaken: {
      label: 'Forsaken',
      masculine: { codas: ['oth', 'vex', 'ard', 'us', 'mor', 'th'], codaChance: 0.8 },
      feminine: { codas: ['iel', 'eth', 'aris', 'yn', 'a', 'ira'], codaChance: 0.75 },
      syll: {
        onsets: ['v', 'kr', 'gr', 'sy', 'dre', 'mor', 'bl', 'x', 'z', 'de', 'cal', 'noth', 'ves', 'thal', 'noct', 'vael'],
        vowels: ['a', 'o', 'e', 'y', 'au', 'i', 'ae', 'ui'],
        codas: ['us', 'ain', 'oth', 'ard', 'yn', 'aris', 'or', 'eth', 'vex', 'mor', 'iel'],
        min: 2,
        max: 3,
        codaChance: 0.7,
      },
      surname: {
        prefixes: [
          'Grave', 'Rot', 'Hollow', 'Wither', 'Pale', 'Grim', 'Blight', 'Dread', 'Bone', 'Mourn',
          'Shroud', 'Ash', 'Wraith', 'Pallid', 'Dust', 'Gloam', 'Ghoul', 'Plague', 'Tomb', 'Sallow',
          'Ashen', 'Withered', 'Requiem', 'Cinder', 'Husk',
          'Ashdrift', 'Blackmarrow', 'Coldwake', 'Deadmoor', 'Dolour', 'Fellgrave', 'Gravemire', 'Hollowvein', 'Lichborn', 'Mordrem',
          'Nightrot', 'Ossuary', 'Pallmore', 'Rotwood', 'Sepulcher', 'Thanatos', 'Umbrage', 'Vilebone', 'Wightmere', 'Yewgrave',
        ],
        suffixes: [
          'bane', 'hollow', 'born', 'fall', 'grasp', 'shade', 'mire', 'touched', 'soul', 'rend',
          'wither', 'crypt', 'rot', 'grave', 'mourn', 'shroud', 'decay', 'maw', 'vigil', 'ward',
          'lament', 'sworn', 'ghast', 'pall', 'veil', 'husk', 'echo',
          'bloom', 'cairn', 'dirge', 'ember', 'fen', 'gasp', 'hush', 'lich', 'marrow', 'omen',
          'pyre', 'quail', 'rime', 'sepulcher', 'taint', 'urn', 'vow', 'wake', 'yoke', 'zephyr',
        ],
      },
    },
    tauren: {
      label: 'Tauren',
      masculine: { codas: ['tah', 'ko', 'mo', 'to', 'wa', 'ho'], codaChance: 0.6 },
      feminine: { codas: ['na', 'sha', 'ka', 'ra', 'ne', 'wa'], codaChance: 0.6 },
      syll: {
        onsets: ['ka', 'ta', 'ho', 'ma', 'ru', 'cha', 'ne', 'ah', 'oa', 'yo', 'gray', 'chief', 'ba', 'ko', 'mu', 'sha', 'taur'],
        vowels: ['a', 'o', 'u', 'ai', 'ei', 'e', 'i', 'au'],
        codas: ['ka', 'po', 'ne', 'tah', 'ah', 'wa', 'nu', 'mo', 'ra', 'to', 'sha', 'na'],
        min: 2,
        max: 3,
        codaChance: 0.5,
      },
      surname: {
        prefixes: [
          'Blood', 'Rune', 'Thunder', 'Stone', 'Wind', 'Swift', 'Sky', 'Sun', 'Earth', 'Iron',
          'High', 'Moon', 'Tall', 'Golden', 'Red', 'Wild', 'Dust', 'Plains', 'Mesa', 'Ghost',
          'Spirit', 'Sage', 'Grass', 'Dawn', 'Rain', 'Sacred', 'Ember', 'Ridge',
          'Bravehoof', 'Cloudrunner', 'Elderhorn', 'Fleetmane', 'Grassfall', 'Highmesa', 'Ironhoof', 'Longwind', 'Mistplain', 'Rockdrum',
          'Skyhorn', 'Starwalker', 'Stormhide', 'Thunderbluff', 'Windgrass', 'Yellowmoon', 'Ashplain', 'Dawnhoof', 'Emberhorn', 'Frostmane',
        ],
        suffixes: [
          'hoof', 'totem', 'horn', 'hide', 'walker', 'chaser', 'runner', 'song', 'strider', 'mane',
          'tail', 'claw', 'grass', 'river', 'earth', 'sage', 'drum', 'spirit', 'mesa', 'plain',
          'rider', 'keeper', 'dancer', 'herd', 'bluff', 'sky', 'dust',
          'brand', 'call', 'cloud', 'dawn', 'fall', 'flame', 'gaze', 'hearth', 'knoll', 'lodge',
          'path', 'peak', 'pool', 'rock', 'shade', 'song', 'stone', 'thane', 'wind', 'wood',
        ],
      },
    },
    troll: {
      label: 'Troll',
      masculine: { codas: ["'gar", "'tok", "'jin", 'dun', "'zan", 'gash'], codaChance: 0.7 },
      feminine: { codas: ["'za", "'vo", "'ash", "'kai", "'jin", 'gash'], codaChance: 0.7 },
      syll: {
        onsets: ['zul', 'sen', 'vol', 'mal', 'reth', 'haz', 'ra', 'zan', 'bwon', 'de', 'gaz', 'jan', 'jin', 'kal', 'mok', 'vaz'],
        vowels: ['a', 'i', 'o', 'u', 'ii', 'e', 'ai', 'ua'],
        codas: ["'jin", "'gar", "'ash", "'tok", "'kai", 'gash', 'dun', 'rok', "'zan", "'vo", "'jin"],
        min: 2,
        max: 2,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Jungle', 'Shadow', 'Bone', 'Spirit', 'Voodoo', 'Venom', 'Sky', 'Blood', 'Storm', 'Dark',
          'Vile', 'Sea', 'Razor', 'Black', 'Jade', 'Fever', 'Hex', 'Marsh', 'Mud', 'Ritual',
          'Witch', 'Coral', 'Mossy', 'Shrunken', 'Tusk', 'Bog',
          'Amani', 'Bwonsamdi', 'Darkspear', 'Gurubashi', 'Hakkar', 'Kelani', 'Mudhollow', 'Nalorakk', 'Ozumat', 'Rastakhan',
          'Sandfang', 'Teldrassil', 'Vilebrand', 'Witchwood', 'Zalazane', 'Zulfurrah', 'Bloodhex', 'Coralspine', 'Fevermoss', 'Gnarlroot',
        ],
        suffixes: [
          'fang', 'claw', 'hex', 'spear', 'song', 'dancer', 'stalker', 'brew', 'tide', 'born',
          'skull', 'charm', 'mask', 'spirit', 'blood', 'hide', 'bones', 'rattle', 'chant', 'drum',
          'talon', 'gourd', 'moss', 'curse', 'hunter', 'ward',
          'bark', 'bog', 'crag', 'fen', 'gnash', 'hoard', 'lurk', 'mire', 'rot', 'snare',
          'swamp', 'thorn', 'warren', 'wort', 'wraith', 'yowl', 'zul', 'maw', 'grip', 'slough',
        ],
      },
    },
  },
  calling: {
    warrior: {
      label: 'Warrior',
      title: {
        prefixes: ['Iron', 'Shield', 'Battle', 'War', 'Steel', 'Blood', 'Ashen', 'Doom', 'Ridge', 'Storm', 'Grim', 'Stone'],
        suffixes: ['clad', 'breaker', 'scarred', 'bringer', 'heart', 'guard', 'wall', 'blade', 'hammer', 'born', 'ward', 'fist'],
      },
    },
    mage: {
      label: 'Mage',
      title: {
        prefixes: ['Spell', 'Rune', 'Star', 'Tempest', 'Moon', 'Ember', 'Void', 'Glass', 'Prism', 'Astral', 'Codex', 'Arc'],
        suffixes: ['bound', 'weaver', 'caller', 'touched', 'bright', 'ward', 'hand', 'keeper', 'borne', 'wrought', 'sworn', 'wise'],
      },
    },
    rogue: {
      label: 'Rogue',
      title: {
        prefixes: ['Shadow', 'Silent', 'Night', 'Whisper', 'Cinder', 'Quick', 'Dusk', 'Veil', 'Lock', 'Wraith', 'Back', 'Grim'],
        suffixes: ['step', 'blade', 'knife', 'hand', 'runner', 'walker', 'breaker', 'ling', 'born', 'fingered', 'shade', 'ghost'],
      },
    },
    cleric: {
      label: 'Cleric',
      title: {
        prefixes: ['Light', 'Dawn', 'Faith', 'Radiant', 'Ashen', 'Sanct', 'Hallow', 'Star', 'Grave', 'Sun', 'Holy', 'Sacred'],
        suffixes: ['bringer', 'ward', 'guard', 'keeper', 'bound', 'warden', 'blessed', 'shepherd', 'light', 'born', 'hand', 'soul'],
      },
    },
    ranger: {
      label: 'Ranger',
      title: {
        prefixes: ['Wild', 'Trail', 'Hawk', 'Far', 'Beast', 'Green', 'Storm', 'Moon', 'Thorn', 'Wolf', 'Sky', 'Deep'],
        suffixes: ['walker', 'warden', 'eyed', 'strider', 'friend', 'ward', 'tracker', 'hunter', 'guide', 'kin', 'scout', 'watch'],
      },
    },
    hunter: {
      label: 'Hunter',
      title: {
        prefixes: ['Beast', 'Hound', 'Falcon', 'Wolf', 'Lynx', 'Hawk', 'Talon', 'Fang', 'Stalk', 'Snare', 'Bear', 'Wildfang'],
        suffixes: ['master', 'handler', 'tamer', 'keeper', 'stalker', 'caller', 'huntmaster', 'bonded', 'trapper', 'pack-lord', 'tracker', 'kin'],
      },
    },
    paladin: {
      label: 'Paladin',
      title: {
        prefixes: ['Oath', 'Radiant', 'Vow', 'Light', 'Dawn', 'Sworn', 'Sanct', 'Iron', 'Hallow', 'Faith', 'Justice', 'Holy'],
        suffixes: ['keeper', 'shield', 'bound', 'ward', 'breaker', 'blade', 'guard', 'vow', 'bearer', 'light', 'heart', 'wing'],
      },
    },
    priest: {
      label: 'Priest',
      title: {
        prefixes: ['Faith', 'Temple', 'Holy', 'Blessed', 'Sacred', 'Dawn', 'Grace', 'Hallow', 'Divine', 'Prayer', 'Sanct'],
        suffixes: ['keeper', 'bearer', 'blessed', 'voice', 'warden', 'shepherd', 'light', 'hand', 'sworn', 'soul', 'heart'],
      },
    },
    bard: {
      label: 'Bard',
      title: {
        prefixes: ['Song', 'Silver', 'Wander', 'Lore', 'Merry', 'Heart', 'Ballad', 'Dream', 'Twilight', 'Echo', 'Fable', 'Moon'],
        suffixes: ['weaver', 'tongue', 'verse', 'keeper', 'hand', 'string', 'eer', 'singer', 'muse', 'born', 'wright', 'minstrel'],
      },
    },
    necromancer: {
      label: 'Necromancer',
      title: {
        prefixes: ['Grave', 'Bone', 'Death', 'Shroud', 'Pale', 'Soul', 'Ash', 'Tomb', 'Wraith', 'Dust', 'Night', 'Hollow'],
        suffixes: ['caller', 'weaver', 'whisper', 'born', 'hand', 'binder', 'crypt', 'ward', 'march', 'bound', 'shade', 'wake'],
      },
    },
    druid: {
      label: 'Druid',
      title: {
        prefixes: ['Wild', 'Thorn', 'Moon', 'Root', 'Storm', 'Bark', 'Season', 'Deep', 'Moss', 'Tide', 'Sun', 'Leaf'],
        suffixes: ['heart', 'bound', 'leaf', 'ward', 'caller', 'skin', 'born', 'elder', 'kin', 'weaver', 'root', 'bloom'],
      },
    },
    shaman: {
      label: 'Shaman',
      title: {
        prefixes: ['Spirit', 'Totem', 'Storm', 'Ancestor', 'Bone', 'Earth', 'Ember', 'Wild', 'Mist', 'Thunder', 'Dream', 'Root'],
        suffixes: ['caller', 'speaker', 'walker', 'seer', 'bound', 'whisper', 'drum', 'touched', 'singer', 'warden', 'weaver', 'rider'],
      },
    },
    barbarian: {
      label: 'Barbarian',
      title: {
        prefixes: ['Rage', 'Skull', 'Storm', 'Feral', 'Blood', 'Wild', 'Doom', 'Iron', 'Tempest', 'War', 'Bone', 'Frenzy'],
        suffixes: ['bound', 'cleaver', 'fist', 'roar', 'blood', 'rager', 'brute', 'born', 'cry', 'breaker', 'hide', 'fury'],
      },
    },
    monk: {
      label: 'Monk',
      title: {
        prefixes: ['Still', 'Iron', 'Wind', 'Silent', 'Harmony', 'Stone', 'Empty', 'Crane', 'Discipline', 'Serene', 'Whisper', 'Zenith'],
        suffixes: ['water', 'palm', 'walker', 'fist', 'bound', 'sage', 'hand', 'touched', 'step', 'blade', 'spirit', 'calm'],
      },
    },
    warlock: {
      label: 'Warlock',
      title: {
        prefixes: ['Pact', 'Void', 'Hex', 'Shadow', 'Dread', 'Star', 'Covenant', 'Abyss', 'Ashen', 'Night', 'Grim', 'Soul'],
        suffixes: ['bound', 'caller', 'weaver', 'pact', 'born', 'less', 'sworn', 'whisper', 'ward', 'forged', 'mark', 'wraith'],
      },
    },
  },
}