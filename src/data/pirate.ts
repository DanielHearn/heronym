import type { Theme } from './types'

// Seafaring names: privateers, buccaneers and the crews who sailed with them.
// Origin banks borrow the sounds of the nations that sent men to sea.

export const pirate: Theme = {
  label: 'Pirate',
  lineageLabel: 'Origin',
  callingLabel: 'Role',
  lineage: {
    english: {
      label: 'English',
      masculine: { codas: ['ard', 'ham', 'ley', 'ton', 'man', 'well'], codaChance: 0.7 },
      feminine: { codas: ['ette', 'lyn', 'wen', 'ella', 'ann', 'ie'], codaChance: 0.6 },
      syll: {
        onsets: ['b', 'd', 'h', 'j', 'm', 'n', 'p', 'r', 's', 't', 'w', 'ch', 'th', 'sw', 'st', 'br', 'cl', 'gr', ''],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ay', 'ow', 'ea', 'oo'],
        codas: ['n', 'd', 't', 'ck', 'rd', 'ard', 'ham', 'ley', 'ton', 'well', 'by'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Blackwood', 'Drake', 'Fairweather', 'Greaves', 'Hawkins', 'Kidd', 'Morgan', 'Penrose', 'Rackham', 'Shanty',
          'Teach', 'Vane', 'Wyatt', 'Yardley', 'Crowe', 'Grimsby', 'Holloway', 'Lowe', 'Marlowe', 'Stannard',
        ],
        suffixes: ['beard', 'wind', 'shore', 'water', 'gale', 'hook', 'keel', 'mast', 'reef', 'tide'],
      },
    },
    dutch: {
      label: 'Dutch',
      masculine: { codas: ['zoon', 'man', 'eck', 'hof', 'boom', 'dam'], codaChance: 0.7 },
      feminine: { codas: ['ina', 'a', 'je', 'ke', 'lien', 'tje'], codaChance: 0.65 },
      syll: {
        onsets: ['b', 'd', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'w', 'ch', 'sch', 'kr', 'dr', 'br'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ij', 'ui', 'eu', 'aa'],
        codas: ['k', 'm', 'n', 'r', 's', 'ts', 'st', 'ck', 'man', 'boom', 'hof'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Van Dorn', 'De Ruyter', 'Van Loon', 'Verhoeven', 'Bakker', 'Tromp', 'Mulder', 'Van Gelder', 'Hooft', 'Visser',
          'De Vries', 'Maas', 'Van Dam', 'Kuiper', 'Stroom', 'Zeeman', 'Van Horn', 'Brouwer', 'Vos', 'Haas',
        ],
        suffixes: ['zee', 'water', 'vlied', 'strand', 'veld', 'molen', 'brug', 'wijk', 'dijk', 'haven'],
      },
    },
    portuguese: {
      label: 'Portuguese',
      masculine: { codas: ['o', 'es', 'eiro', 'ao', 'ão', 'ado'], codaChance: 0.8 },
      feminine: { codas: ['a', 'inha', 'ina', 'ela', 'ena', 'ia'], codaChance: 0.7 },
      syll: {
        onsets: ['b', 'c', 'd', 'f', 'g', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'ca', 'ma', 'sa', 'vi', 'al', 'fer'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ei', 'ou', 'ai', 'ia'],
        codas: ['s', 'r', 'l', 'ro', 'do', 'ez', 'es', 'ão', 'ado', 'eiro', 'inho'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Almeida', 'Barbosa', 'Cabral', 'Dias', 'Esteves', 'Fonseca', 'Gama', 'Moreira', 'Pereira', 'Queiroz',
          'Rebelo', 'Serrão', 'Teixeira', 'Vasconcelos', 'Coutinho', 'Machado', 'Loureiro', 'Sardinha', 'Pinto', 'Távora',
        ],
        suffixes: ['mar', 'porto', 'vento', 'areia', 'ilha', 'costa', 'baía', 'farol', 'ferro', 'sal'],
      },
    },
    breton: {
      label: 'Breton',
      masculine: { codas: ['ec', 'ik', 'ou', 'an', 'oc', 'gan'], codaChance: 0.7 },
      feminine: { codas: ['ez', 'ed', 'enn', 'ina', 'a', 'ig'], codaChance: 0.65 },
      syll: {
        onsets: ['b', 'd', 'g', 'k', 'l', 'm', 'n', 'p', 'r', 't', 'w', 'gw', 'ker', 'tre', 'pen', 'lan', 'ploe'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ou', 'ai', 'eu', 'oe'],
        codas: ['c', 'g', 'n', 'l', 'k', 'ou', 'an', 'ec', 'enn', 'gan', 'oc'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Kerbrat', 'Le Goff', 'Penhoat', 'Guillou', 'Le Bihan', 'Tanguy', 'Kerviel', 'Riou', 'Le Scouarnec', 'Guegan',
          'Corentin', 'Kervella', 'Pennec', 'Lagadec', 'Morvan', 'Le Gall', 'Jaouen', 'Quéré', 'Caradec', 'Lenn',
        ],
        suffixes: ['ven', 'mor', 'lann', 'coat', 'trez', 'ros', 'gwen', 'vor', 'ker', 'lez'],
      },
    },
    basque: {
      label: 'Basque',
      masculine: { codas: ['n', 'r', 'ko', 'kel', 'xo', 'rri'], codaChance: 0.65 },
      feminine: { codas: ['ne', 'ra', 'rne', 'len', 'ri', 'ñe'], codaChance: 0.65 },
      syll: {
        onsets: ['b', 'j', 'l', 'x', 'tx', 'and', 'el', 'it', 'lor', 'mir', 'mik', 'jon', 'gar', 'goiz', 'ber', 'ned', 'ain', 'patx', 'don', 'zur'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ai'],
        codas: ['n', 'r', 'l', 'ne', 'ko', 'rra', 'ri', 'xe'],
        min: 2,
        max: 2,
        codaChance: 0.5,
      },
      surname: {
        prefixes: [
          'Mendi', 'Etxe', 'Ibar', 'Iturri', 'Zubi', 'Haran', 'Larra', 'Basa', 'Sagar', 'Eliza',
          'Arri', 'Urki', 'Bide', 'Lizar', 'Olabe', 'Zelai', 'Oihan', 'Gaztelu', 'Itsas', 'Hargin',
        ],
        suffixes: ['berri', 'zabal', 'garai', 'buru', 'gorri', 'koetxea', 'goien', 'beltz', 'tegi', 'di', 'zarra', 'gain'],
      },
    },
    maghrebi: {
      label: 'Maghrebi',
      masculine: { codas: ['m', 'r', 'k', 'l', 'n', 'b'], codaChance: 0.75 },
      feminine: { codas: ['na', 'la', 'ma', 'ya', 'ssa', 'nia'], codaChance: 0.65 },
      syll: {
        onsets: ['b', 'm', 'r', 's', 'y', 'j', 'l', 'driss', 'as', 'iss', 'dal', 'kam', 'khal', 'nad', 'zay', 'mal', 'mour', 'cher', 'sam'],
        vowels: ['a', 'i', 'ou'],
        codas: ['m', 'r', 'l', 'n', 'ne', 'ya', 'di'],
        min: 2,
        max: 2,
        codaChance: 0.55,
      },
      surname: {
        prefixes: [
          'Nour', 'Tah', 'Zar', 'Mer', 'Kam', 'Fad', 'Jad', 'Lam', 'Raf', 'Bah',
          'Dar', 'Sah', 'Ghar', 'Tam', 'Ouaz', 'Bel', 'Nas', 'Kar', 'Sab', 'Yak',
        ],
        suffixes: ['aoui', 'ani', 'ouni', 'iri', 'oudi', 'ouchi', 'idi', 'ili', 'ati', 'oumi'],
      },
    },
  },
  calling: {
    captain: {
      label: 'Captain',
      title: {
        prefixes: ['Black', 'Red', 'Storm', 'Sea', 'Salt', 'Iron', 'Bloody', 'Gold', 'Grey', 'Crimson'],
        suffixes: ['hook', 'beard', 'jack', 'wrath', 'reaver', 'bane', 'crow', 'sail'],
      },
    },
    quartermaster: {
      label: 'Quartermaster',
      title: {
        prefixes: ['Cask', 'Biscuit', 'Hold', 'Powder', 'Rum', 'Ledger', 'Coin', 'Bilge', 'Brass', 'Chest'],
        suffixes: ['keeper', 'counter', 'warden', 'tallyman', 'steward', 'factor', 'quartermaster', 'purser'],
      },
    },
    navigator: {
      label: 'Navigator',
      title: {
        prefixes: ['Star', 'Compass', 'Chart', 'Tide', 'Wind', 'Sextant', 'Lodestar', 'Fog', 'Horizon', 'Gull'],
        suffixes: ['finder', 'reader', 'steer', 'helm', 'wayfarer', 'plotter', 'caller', 'marker'],
      },
    },
    boatswain: {
      label: 'Boatswain',
      title: {
        prefixes: ['Rope', 'Sail', 'Deck', 'Mast', 'Block', 'Tar', 'Hemp', 'Iron', 'Whip', 'Spar'],
        suffixes: ['master', 'cutter', 'knotter', 'hauler', 'whistle', 'lasher', 'rigger', 'tender'],
      },
    },
    surgeon: {
      label: 'Surgeon',
      title: {
        prefixes: ['Sawbones', 'Bone', 'Salt', 'Lime', 'Rum', 'Stitch', 'Clove', 'Tooth', 'Cutthroat', 'Gallows'],
        suffixes: ['doctor', 'leech', 'mender', 'bonesetter', 'stitcher', 'physician', 'healer', 'chirurgeon'],
      },
    },
    gunner: {
      label: 'Gunner',
      title: {
        prefixes: ['Cannon', 'Broadside', 'Thunder', 'Fuse', 'Flint', 'Smoke', 'Ember', 'Mortar', 'Spark', 'Brimstone'],
        suffixes: ['hand', 'fire', 'roar', 'lighter', 'layer', 'breaker', 'blaster', 'gunner'],
      },
    },
    cook: {
      label: 'Cook',
      title: {
        prefixes: ['Galley', 'Ladle', 'Kettle', 'Hardtack', 'Stew', 'Pepper', 'Skillet', 'Cauldron', 'Chowder', 'Gruel'],
        suffixes: ['stirrer', 'boiler', 'burner', 'taster', 'server', 'scraper', 'spoiler', 'cook'],
      },
    },
  },
}
