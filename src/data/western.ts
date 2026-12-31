import type { Theme } from './types'

// Frontier names: settlers, ranchers, miners and drifters of the old West.
// Heritage banks borrow the sounds of the cultures that settled the frontier.

export const western: Theme = {
  label: 'Western',
  lineageLabel: 'Heritage',
  callingLabel: 'Trade',
  lineage: {
    yankee: {
      label: 'Yankee',
      masculine: { codas: ['son', 'ton', 'ley', 'ell', 'ock', 'ard'], codaChance: 0.7 },
      feminine: { codas: ['ina', 'ey', 'ie', 'ella', 'ann', 'lyn'], codaChance: 0.6 },
      syll: {
        onsets: ['b', 'c', 'd', 'h', 'j', 'm', 'n', 'p', 'r', 's', 't', 'w', 'ch', 'sh', 'br', 'cl', 'tr', 'st', 'th', ''],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ay', 'ow', 'ee', 'ou'],
        codas: ['n', 't', 'ck', 'll', 'rd', 'son', 'ton', 'ley', 'ford', 'ter', 'ly'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Hollis', 'Carver', 'Dunn', 'Prewitt', 'Tate', 'Halloway', 'Mercer', 'Sawyer', 'Briggs', 'Calloway',
          'Pruitt', 'Lusk', 'Marlow', 'Tolliver', 'Whitaker', 'Yancey', 'Cutler', 'Ferris', 'Hadley', 'Redding',
        ],
        suffixes: ['field', 'wood', 'ford', 'son', 'well', 'ridge', 'creek', 'gate', 'man', 'ton', 'by', 'dale'],
      },
    },
    vaquero: {
      label: 'Vaquero',
      masculine: { codas: ['o', 'ez', 'ano', 'ario', 'ito', 'ardo'], codaChance: 0.8 },
      feminine: { codas: ['a', 'ita', 'ina', 'ela', 'ana', 'ia'], codaChance: 0.7 },
      syll: {
        onsets: ['r', 'm', 'l', 's', 'c', 'j', 'v', 'g', 'f', 't', 'd', 'ram', 'mar', 'lu', 'el', 'ca', 'al'],
        vowels: ['a', 'e', 'i', 'o', 'ia', 'ie', 'ue', 'ua'],
        codas: ['no', 'do', 'ro', 'ez', 'os', 'ito', 'ita', 'za', 'illo', 'ada'],
        min: 2,
        max: 3,
        codaChance: 0.55,
      },
      surname: {
        prefixes: [
          'Alvarez', 'Benavides', 'Cordova', 'Delgado', 'Escobar', 'Fuentes', 'Guerrero', 'Herrera', 'Ibarra', 'Lucero',
          'Montoya', 'Olivares', 'Quintero', 'Salazar', 'Trujillo', 'Valdez', 'Zamora', 'Ocampo', 'Rascon', 'Madrid',
        ],
        suffixes: ['mesa', 'vega', 'llano', 'arroyo', 'sierra', 'corral', 'rancho', 'monte', 'camino', 'pasa'],
      },
    },
    irish: {
      label: 'Irish',
      masculine: { codas: ['an', 'ock', 'ach', 'ery', 'ogue', 'nane'], codaChance: 0.75 },
      feminine: { codas: ['een', 'ina', 'ly', 'ane', 'eigh', 'lin'], codaChance: 0.7 },
      syll: {
        onsets: ['b', 'c', 'd', 'f', 'g', 'k', 'm', 'n', 'r', 's', 't', 'br', 'cr', 'dr', 'fl', 'gr', 'sh', 'ch'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ai', 'ea', 'ui', 'oi'],
        codas: ['an', 'en', 'in', 'ach', 'agh', 'ain', 'og', 'ey', 'ock', 'ery'],
        min: 2,
        max: 3,
        codaChance: 0.65,
      },
      surname: {
        prefixes: [
          'Brennan', 'Caffrey', 'Donnelly', 'Flanagan', 'Gallagher', 'Keogh', 'Lanigan', 'McCabe', 'Moriarty', 'O\'Rourke',
          'Quinlan', 'Rafferty', 'Sheehan', 'Tierney', 'Vaughn', 'Whelan', 'Doyle', 'Kearney', 'Hennessy', 'Tully',
        ],
        suffixes: ['mill', 'glen', 'brook', 'hill', 'ford', 'moor', 'dale', 'cross', 'field', 'bridge'],
      },
    },
    cornish: {
      label: 'Cornish',
      masculine: { codas: ['ek', 'wen', 'ly', 'rn', 'kin', 'ow'], codaChance: 0.7 },
      feminine: { codas: ['wen', 'ly', 'ya', 'ena', 'ow', 'ey'], codaChance: 0.65 },
      syll: {
        onsets: ['b', 'c', 'd', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 't', 'tr', 'pr', 'kr', 'gw', 'pen', 'tre', 'car', 'ker'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ow', 'ey', 'oo'],
        codas: ['ck', 'rn', 'll', 'wen', 'ek', 'ley', 'mon', 'ow', 'ock', 'ay'],
        min: 2,
        max: 3,
        codaChance: 0.6,
      },
      surname: {
        prefixes: [
          'Trelawny', 'Penhallow', 'Pascoe', 'Tregear', 'Carne', 'Angove', 'Rowse', 'Bolitho', 'Kitto', 'Nancarrow',
          'Penrose', 'Trewin', 'Vosper', 'Jago', 'Hocking', 'Chegwidden', 'Polglase', 'Roskilly', 'Treloar', 'Ennor',
        ],
        suffixes: ['tor', 'mine', 'shaft', 'adit', 'stamp', 'cliff', 'hole', 'moor', 'pool', 'carn'],
      },
    },
  },
  calling: {
    marshal: {
      label: 'Marshal',
      title: {
        prefixes: ['Iron', 'Dust', 'Silver', 'Stone', 'Hard', 'Lone', 'Gallow', 'Copper', 'Red', 'Sundown'],
        suffixes: ['badge', 'star', 'warden', 'keeper', 'hand', 'law', 'ranger', 'sheriff'],
      },
    },
    gunslinger: {
      label: 'Gunslinger',
      title: {
        prefixes: ['Quick', 'Snake', 'Dead', 'Lead', 'Smoke', 'Pistol', 'Rattle', 'Cold', 'Hair', 'Noon'],
        suffixes: ['draw', 'eye', 'shot', 'bark', 'hand', 'trigger', 'slinger', 'fast'],
      },
    },
    prospector: {
      label: 'Prospector',
      title: {
        prefixes: ['Gold', 'Silver', 'Pan', 'Copper', 'Deep', 'Mother', 'Lucky', 'Dry', 'Iron', 'Quartz'],
        suffixes: ['digger', 'seeker', 'vein', 'shaft', 'hound', 'claim', 'pick', 'sluicer'],
      },
    },
    wrangler: {
      label: 'Wrangler',
      title: {
        prefixes: ['Wild', 'Dust', 'Rope', 'Hoof', 'Dusk', 'Saddle', 'Mesa', 'Canyon', 'Spur', 'Thunder'],
        suffixes: ['rider', 'breaker', 'runner', 'driver', 'herder', 'catcher', 'tamer', 'wrangler'],
      },
    },
    gambler: {
      label: 'Gambler',
      title: {
        prefixes: ['Ace', 'Lucky', 'Dice', 'Card', 'Silk', 'Velvet', 'Fast', 'High', 'Royal', 'Pocket'],
        suffixes: ['shark', 'sharp', 'dealer', 'hand', 'gambit', 'roller', 'eye', 'rake'],
      },
    },
    preacher: {
      label: 'Preacher',
      title: {
        prefixes: ['Holy', 'Dust', 'Grace', 'Saint', 'Brimstone', 'Faith', 'Hymn', 'Circuit', 'Prairie', 'Revival'],
        suffixes: ['sermon', 'pastor', 'rider', 'reckoner', 'keeper', 'prophet', 'healer', 'shepherd'],
      },
    },
  },
}
