import type { CompoundBank } from './types'

// Place name data: buildings, towns, cities and countries.
//
// Banks are keyed by the same theme and lineage keys as the character data. A
// lineage or theme with no bank here still works: it borrows its surname
// prefixes as roots and uses the default endings, so adding a bank is optional.

export type PlaceBank = {
  // First half of the name, e.g. "Ash" in "Ashford"
  roots: string[]
  // Endings joined to a root. Start one with a space to keep it a separate word.
  town: string[]
  city: string[]
  country: string[]
  // Building types, used as "<place> <hall>"
  halls: string[]
  // Sign nouns, used as "The <adjective> <sign>"
  signs: string[]
}

export type PlaceStyle = {
  signAdjectives: string[]
  // Words placed before a town or city name on higher complexity
  qualifiers: string[]
  // Words placed after a town or city name on high complexity
  epithets: string[]
  // Country name patterns, with # standing for the place name
  realms: string[]
}

const list = (words: string) => words.split(',').map((word) => word.trim())

// Trims each word but keeps a leading "_" as a space, so separate-word endings
// can be written inline: "ton, _Keep" gives "ton" and " Keep".
const endings = (words: string) => list(words).map((word) => word.replace(/^_/, ' '))

function bank(
  roots: string,
  town: string,
  city: string,
  country: string,
  halls: string,
  signs: string,
): PlaceBank {
  return {
    roots: list(roots),
    town: endings(town),
    city: endings(city),
    country: endings(country),
    halls: list(halls),
    signs: list(signs),
  }
}

const DEFAULT_BANK = bank(
  'Ash, Stone, River, North, West, Red, Black, Oak',
  'ford, ton, wick, bridge, field, brook, dale, stead',
  'gate, haven, port, minster, mouth, bury',
  'land, mark, moor, reach, shire',
  'Hall, House, Inn, Tower, Lodge, Mill',
  'Lantern, Stag, Crown, Barrel, Raven, Anchor',
)

const DEFAULT_STYLE: PlaceStyle = {
  signAdjectives: list('Gilded, Broken, Silent, Red, Wandering, Rusty, Laughing, Crooked'),
  qualifiers: list('Old, New, Upper, Lower, Great, Little, North, South, East, West'),
  epithets: list('on the Hill, by the Water, under the Ridge, at the Crossing'),
  realms: list('Kingdom of #, The # Reach, Republic of #, The # Marches'),
}

const STYLES: Record<string, PlaceStyle> = {
  fantasy: {
    signAdjectives: list(
      'Gilded, Broken, Silent, Crimson, Wandering, Enchanted, Laughing, Crooked, Hollow, Last, Sleeping, Burning',
    ),
    qualifiers: list('Old, New, Upper, Nether, High, Great, Little, Lost, Far, Port'),
    epithets: list(
      'on the Edge, beneath the Stars, by the Mere, under the Mountain, of the Seven Gates, at World’s End',
    ),
    realms: list('Kingdom of #, The # Reach, The # Dominion, Realm of #, The # Wilds, Crown of #'),
  },
  scifi: {
    signAdjectives: list(
      'Neon, Broken, Silent, Orbital, Drifting, Quantum, Burnt-Out, Last, Zero-G, Static, Lucky, Frozen',
    ),
    qualifiers: list('New, Outer, Inner, Upper, Lower, Port, Deep, Far, Old, Neo'),
    epithets: list('Prime, Secundus, Station, Terminus, Ring, Outpost, Sector Nine, Relay'),
    realms: list(
      '# Federation, # Collective, United # Systems, # Combine, # Hegemony, The # Expanse, Free # Alliance',
    ),
  },
  medieval: {
    signAdjectives: list(
      'White, Red, Black, Golden, Green, Old, Merry, Crowned, Silver, Blind, Noble, Weary',
    ),
    qualifiers: list('Old, New, Upper, Lower, Great, Little, High, Long, Market, Saint'),
    epithets: list(
      'on the Hill, by the Sea, under the Wood, by the Marsh, at the Ford, beyond the Wall',
    ),
    realms: list('Kingdom of #, Duchy of #, County of #, Principality of #, The # Marches'),
  },
  western: {
    signAdjectives: list(
      'Lucky, Rusty, Dusty, Sleeping, Thirsty, Lonesome, Painted, Broken, Gilded, Crooked, Wandering, Hanging',
    ),
    qualifiers: list('Old, New, Upper, Lower, Dry, High, Little, Big, Boom, Ghost'),
    epithets: list('on the Mesa, by the Creek, at the Crossing, along the Trail, past the Ridge, at Sundown'),
    realms: list('Territory of #, The # Republic, State of #, The # Frontier, # Mining District'),
  },
  pirate: {
    signAdjectives: list(
      'Drowned, Black, Crooked, Rum-Soaked, Salty, Sunken, Wicked, Lucky, Gilded, Leaning, Smoking, Weathered',
    ),
    qualifiers: list('Old, New, Port, Lower, Outer, Upper, Dead, Cursed, Hidden, Black'),
    epithets: list('by the Reef, on the Shoals, beyond the Bay, at Low Tide, under the Cliffs, past Dead Man’s Cove'),
    realms: list('The Free # Republic, Kingdom of #, Sea Lords of #, The # Coast, Brotherhood of #'),
  },
}

const PLACES: Record<string, Record<string, PlaceBank>> = {
  fantasy: {
    human: bank(
      'Ash, Raven, Stone, King, Oak, Winter, Silver, Thorn, Wolf, Amber, Harrow, Fair, Red, Bram',
      'ford, ton, wick, brook, bridge, field, dale, stead, hollow',
      'gate, haven, hold, minster, port, crown, watch',
      'mark, land, moor, mere, vale, march',
      'Keep, Hall, Inn, Abbey, Manor, Watchtower, Mill, Chapel',
      'Stag, Crown, Lantern, Griffin, Tankard, Raven, Shield',
    ),
    elf: bank(
      'Sil, Ael, Lune, Star, Myr, Cael, Even, Lor, Ithil, Syl, Fae, Willow, Glimmer, Thal',
      'glade, wen, dell, brook, leaf, song, bough, mere',
      'andor, iel, spire, anor, haven, aria',
      'orien, andel, wood, alas, enor, ethil',
      'Spire, Sanctum, Grove, Library, Moonwell, Pavilion, Conservatory',
      'Moon, Willow, Harp, Swan, Star, Leaf, Nightingale',
    ),
    dwarf: bank(
      'Deep, Iron, Grim, Stone, Kar, Thrum, Mithril, Gold, Anvil, Dur, Hammer, Bal, Copper, Rune',
      'crag, delve, forge, vein, shaft, tunnel, ledge',
      'hold, heim, gate, hall, deep, barak',
      'gard, mark, spine, dun, fells, underrealm',
      'Forge, Hall, Brewhouse, Vault, Foundry, Mine, Guildhall',
      'Anvil, Hammer, Keg, Beard, Pickaxe, Ram, Ingot',
    ),
    orc: bank(
      'Gor, Skull, Blood, Krag, Tusk, Mog, Bone, Drak, Urz, Rend, Gnash, Zug, War, Mok',
      'pit, maw, camp, krak, scar, den, spike',
      'gath, grom, hold, ghar, fang, mok',
      'gar, waste, lands, gorath, steppe, moor',
      'War Hall, Fighting Pit, Smokehouse, Totem Hall, Slaughterhouse, Beast Pens',
      'Skull, Tusk, Axe, Boar, Fang, Fist, Cauldron',
    ),
    halfling: bank(
      'Apple, Butter, Thistle, Clover, Honey, Tuck, Bramble, Pip, Barley, Bumble, Green, Mallow, Plum, Puddle',
      'bottom, hill, brook, burrow, nook, down, ford, patch',
      'market, bridge, well, bury, green, borough',
      'shire, downs, meads, vale, dale, lea',
      'Bakery, Inn, Burrow, Mill, Alehouse, Orchard House, Tea Room',
      'Kettle, Pony, Pumpkin, Goose, Pipe, Pie, Badger',
    ),
    gnome: bank(
      'Cog, Tinker, Brass, Sprocket, Fizz, Whirl, Copper, Gear, Bolt, Wobble, Spring, Tock, Nimble, Gizmo',
      'ton, burrow, widget, whistle, bank, spindle, wick',
      'works, opolis, spire, haven, gate, vault',
      'mere, land, wald, dale, reach, shire',
      'Workshop, Clocktower, Laboratory, Observatory, Foundry, Academy, Emporium',
      'Cog, Teapot, Spanner, Owl, Clock, Contraption, Spark',
    ),
    tiefling: bank(
      'Cinder, Brim, Ember, Night, Obsidian, Vex, Ash, Sorrow, Mal, Scorch, Hex, Dusk, Zar, Infer',
      'hollow, veil, reach, scar, fall, brand, wick',
      'spire, gate, throne, mourn, thys, haven',
      'mar, waste, heth, oth, land, mire',
      'Cathedral, Athenaeum, Gambling House, Sanctum, Theatre, Crypt',
      'Horn, Devil, Contract, Ember, Mask, Serpent, Rose',
    ),
    dragonborn: bank(
      'Wyrm, Scale, Rhax, Ember, Vael, Talon, Drak, Pyr, Bahr, Sear, Arkh, Flame, Zar, Thar',
      'nest, roost, claw, crest, perch, rest, scar',
      'axis, throne, spire, hold, thraal, gate',
      'thas, dominion, arra, reach, akar, peaks',
      'Hatchery, Temple, Citadel, Roost, Hoard Hall, Arena, Barracks',
      'Wyrm, Talon, Hoard, Egg, Flame, Scale, Wing',
    ),
    halforc: bank(
      'Rock, Oak, Scar, Ash, Skelder, Grey, Tusk, Roark, Hard, Boar, Storm, Bram, Iron, Mud',
      'ridge, wick, ford, fall, vale, stead, cross',
      'hold, wall, gate, watch, helm, port',
      'mark, moor, march, land, fells, barrens',
      'Longhouse, Smithy, Tavern, Barracks, Stockade, Meeting Hall',
      'Boar, Axe, Tankard, Hound, Fist, Hearth, Shield',
    ),
    drow: bank(
      'Shadow, Vael, Web, Obsidian, Zhau, Void, Ny, Silk, Qual, Umbra, Venom, Xun, Gloom, Dark',
      'fall, web, hollow, chasm, thread, rift, lair',
      'arak, spire, inath, throne, gate, yll',
      'dark, abyss, orath, yrr, deep, ulin',
      'Temple, Spire, Venom House, Catacombs, Silk Market, Academy',
      'Spider, Dagger, Widow, Lotus, Fang, Veil, Chalice',
    ),
    nightelf: bank(
      'Moon, Star, Mist, Silva, Whisper, Shade, Kael, Dawn, Feral, Glimmer, Ash, Owl, Thessa, Dream',
      'leaf, glen, glade, hollow, dell, song, grove, shade',
      'spire, dorei, lune, nara, haven, aris',
      'val, wood, dris, orah, weald, shore',
      'Moonwell, Sanctuary, Grove, Treehall, Barrow, Lodge',
      'Owl, Moon, Panther, Fern, Wisp, Antler, Sentinel',
    ),
    forsaken: bank(
      'Grave, Wither, Plague, Cold, Wight, Dolour, Bone, Ashen, Rot, Mourn, Dirge, Hollow, Vile, Lich',
      'mere, fall, rest, barrow, wake, moor, wick',
      'crypt, gate, vigil, spire, hold, tomb',
      'lands, mire, shroud, weald, waste, marches',
      'Crypt, Apothecary, Mausoleum, Chapel, Asylum, Charnel House',
      'Coffin, Crow, Skull, Shroud, Candle, Worm, Bell',
    ),
    tauren: bank(
      'Thunder, Wind, Sky, Mesa, Earth, Golden, Cloud, Rain, Hoof, Sage, Elk, Red, Plains, Sun',
      'bluff, camp, creek, trail, spring, grass, watch',
      'mesa, rise, peak, totem, summit, hold',
      'steppe, plains, land, range, mulga, reach',
      'Longhouse, Spirit Lodge, Totem Hall, Tannery, Great Tent, Windmill',
      'Drum, Eagle, Hoof, Feather, Kodo, Totem, Pipe',
    ),
    troll: bank(
      'Zul, Hex, Jin, Coral, Tusk, Razor, Mojo, Gnarl, Hak, Zan, Bwon, Raptor, Shaka, Tiki',
      'lagoon, isle, hut, cove, root, jungle, fen',
      'aman, dar, jaro, zul, temple, rak',
      'andar, isles, dari, coast, jungle, kesh',
      'Temple, Hex House, Fish Market, Ritual Hut, Voodoo Lounge, Ziggurat',
      'Raptor, Mask, Coconut, Tusk, Shark, Gourd, Frog',
    ),
  },
  scifi: {
    colonist: bank(
      'Helio, Red, Nova, Driftwake, Lunar, Hope, Orbit, Astra, Dawn, Kepler, Horizon, Terra, Sol, Beacon',
      '_Landing, field, _Point, _Colony, stead, fall, _Ridge',
      'port, _City, opolis, haven, _Prime, dome',
      'ia, _Territories, space, _Colonies, mark, _Belt',
      'Habitat, Dome, Hydroponics Bay, Landing Pad, Clinic, Cantina',
      'Comet, Airlock, Beacon, Rover, Seedling, Pioneer, Star',
    ),
    android: bank(
      'Kernel, Nexus, Servo, Logic, Cipher, Sync, Axiom, Vector, Binary, Core, Null, Hex, Array, Quanta',
      '_Node, _Cluster, _Relay, _Block, -7, -12, _Hub',
      '_Prime, _Mainframe, plex, _Central, polis, _Core',
      '_Network, net, _Domain, _Matrix, _Grid, sphere',
      'Data Vault, Assembly Hall, Server Farm, Charging Hall, Archive, Repair Bay',
      'Circuit, Diode, Processor, Glitch, Turing, Battery, Signal',
    ),
    hiveborn: bank(
      'Chitin, Amber, Brood, Spore, Swarm, Krae, Vesp, Resin, Molt, Queen, Zha, Larva, Mandible, Thorax',
      'nest, comb, burrow, mound, cell, cyst, tunnel',
      'hive, spire, throne, core, warren, ax',
      'clade, mass, swarm, zaar, sprawl, expanse',
      'Hatchery, Nectar Hall, Spawning Vault, Resin Works, Royal Chamber',
      'Queen, Drone, Egg, Mandible, Wing, Larva, Stinger',
    ),
    belter: bank(
      'Cinder, Rubble, Shaft, Dust, Cutter, Slag, Ore, Rig, Tether, Nickel, Ferro, Haul, Spin, Ceres',
      '_Dock, rock, _Drift, _Rig, hole, spur, _Claim',
      '_Station, port, _Ring, _Anchorage, works, _Hub',
      '_Belt, _Union, _Cluster, _Reach, _Fields, _Swarm',
      'Refinery, Dockhouse, Bunkroom, Ore Exchange, Machine Shop, Union Hall',
      'Drill, Tether, Rock, Bolt, Airlock, Prospector, Wrench',
    ),
    martian: bank(
      'Ares, Olympus, Tharsis, Dune, Hellas, Arcadia, Red, Syrtis, Rust, Elysium, Valles, Phobos, Argyre, Cydonia',
      '_Crater, _Ridge, _Basin, _Flats, _Canyon, _Camp',
      '_Dome, _City, opolis, port, _Prime, _Heights',
      'ia, _Planitia, _Republic, _Highlands, _Mons, _Territories',
      'Greenhouse, Dome, Waterworks, Assembly, Observatory, Rail Depot',
      'Dune, Rover, Rust, Moon, Canal, Dust Devil, Helmet',
    ),
    clone: bank(
      'Vat, Gene, Helix, Mirror, Batch, Echo, Strain, Splice, Origin, Template, Twin, Codon, Replica, Seed',
      '_Annex, _Ward, _Block, _Site, _Yard, -3, -9',
      '_Complex, plex, _Prime, _Central, _City, polis',
      '_Accord, _Directorate, _Lineage, _Commons, _Union, sphere',
      'Vat Hall, Gene Bank, Clinic, Barracks, Archive, Nursery',
      'Mirror, Twin, Helix, Copy, Original, Vial, Number',
    ),
    psion: bank(
      'Echo, Aether, Lucid, Mind, Sable, Oracle, Dream, Veil, Noos, Psi, Halo, Thought, Ira, Prism',
      'bloom, fall, _Refuge, well, _Quiet, reach, dell',
      'spire, _Sanctum, haven, _Conclave, ium, halo',
      'sphere, _Veil, ara, _Continuum, _Choir, ion',
      'Conclave, Meditation Hall, Sanctum, Observatory, Dream Clinic, Archive',
      'Eye, Dream, Echo, Oracle, Whisper, Third Eye, Mind',
    ),
    augment: bank(
      'Chrome, Graft, Piston, Alloy, Servo, Steel, Volt, Hydra, Titan, Socket, Bionic, Neuro, Weld, Carbon',
      '_Yard, works, _Row, _Block, _Junction, side, _Stack',
      'plex, _City, _Foundry, port, _Core, gate',
      '_Syndicate, _Combine, land, _Zone, _Industrial, _Sprawl',
      'Chop Shop, Foundry, Clinic, Fight Club, Parts Market, Tower',
      'Piston, Socket, Fist, Wire, Rivet, Optic, Blade',
    ),
    drifter: bank(
      'Salvage, Dust, Hollow, Flint, Scrap, Wayward, Rust, Gutter, Stray, Lost, Vagrant, Tumble, Patch, Ember',
      '_Stop, _Crossing, town, _Camp, _Rest, heap, _Halt',
      '_Port, haven, _Market, _Junction, _Anchorage, _Exchange',
      '_Fringe, _Drift, _Verge, lands, _Margins, _Nowhere',
      'Cantina, Junkyard, Flophouse, Fuel Depot, Pawn Shop, Hangar',
      'Vagabond, Engine, Hubcap, Coyote, Dice, Boot, Compass',
    ),
  },
  medieval: {
    anglo: bank(
      'Ash, Wood, Stone, Thorn, Alder, Elm, Marsh, Hare, Wulf, Ox, Swan, Cyne, Brad, Mel',
      'ton, ham, wick, ford, ley, hurst, stead, combe, well',
      'bury, minster, chester, borough, mouth, bridge',
      'sex, mark, shire, land, folk, umbria',
      'Hall, Mead Hall, Abbey, Mill, Minster, Barn, Priory',
      'Hart, Boar, Plough, Swan, Oak, Wheatsheaf, Fox',
    ),
    norman: bank(
      'Beau, Mont, Clair, Belle, Haute, Roche, Grand, Aigue, Franc, Ver, Mal, Tour, Bon, Char',
      'ville, bois, mare, val, champ, court, fontaine',
      'fort, garde, mont, bourg, port, regard',
      'mandie, ois, aine, ogne, terre, vaux',
      'Castle, Abbey, Donjon, Priory, Manor, Chapel, Gatehouse',
      'Lion, Lily, Falcon, Lance, Crown, Rose, Greyhound',
    ),
    norse: bank(
      'Ulf, Thor, Hrafn, Storm, Stein, Frey, Bjorn, Sig, Haf, Eir, Is, Skog, Vind, Jarn',
      'by, thorp, vik, dal, ness, holm, toft',
      'stad, borg, havn, heim, gard, sund',
      'mark, land, heim, vegr, oy, fjell',
      'Longhouse, Mead Hall, Boathouse, Stave Church, Smithy, Skald Hall',
      'Raven, Longship, Horn, Wolf, Axe, Bear, Salmon',
    ),
    gaelic: bank(
      'Dun, Bally, Glen, Inver, Kil, Ard, Ros, Ben, Knock, Loch, Clon, Carrick, Drum, Strath',
      'more, roe, dara, beg, na, keel, brack, muir, fin',
      'garvan, keld, patrick, conal, rath, ness',
      'aigh, ster, ran, achta, iada, uladh',
      'Broch, Abbey, Roundhouse, Tower, Alehouse, Chapel, Mill',
      'Harp, Salmon, Stag, Hound, Piper, Thistle, Heron',
    ),
    welsh: bank(
      'Llan, Pen, Aber, Caer, Tre, Bryn, Cwm, Glyn, Nant, Rhos, Pont, Coed, Maes, Tal',
      'fach, wen, ddu, goch, gwyn, mawr, dewi, fair',
      'marth, narfon, dydd, went, tawe, digan',
      'edd, gannwg, wys, meirion, eth, igion',
      'Castle, Chapel, Farmhouse, Mill, Abbey, Hall, Tavern',
      'Dragon, Harp, Leek, Ram, Red Kite, Miner, Lamb',
    ),
    frankish: bank(
      'Rhein, Wald, Eber, Hoch, Stein, Saal, Adel, Lud, Falken, Schwarz, Gold, Hirsch, Karl, Neu',
      'heim, dorf, bach, feld, hausen, ingen, au',
      'burg, stadt, furt, brück, berg, haven',
      'mark, land, reich, gau, falz, franken',
      'Castle, Abbey, Brewery, Hall, Cathedral, Market House, Tollhouse',
      'Eagle, Stag, Barrel, Bear, Key, Boar, Crown',
    ),
    castilian: bank(
      'Monte, Villa, Alta, Rio, Val, Fuente, Torre, Campo, Casa, Sierra, Puerto, Bella, Agua, Roca',
      'blanca, seca, verde, nueva, luz, rubia, hermosa, flor',
      'real, mayor, franca, dorada, leon, cordia',
      'landa, gonia, dura, lucia, sierra, varra',
      'Alcazar, Hacienda, Monastery, Bodega, Cathedral, Mission',
      'Bull, Olive, Guitar, Rooster, Matador, Sun, Orange',
    ),
    lombard: bank(
      'Castel, Monte, Bella, Rocca, Borgo, Fior, Vero, Campo, Pietra, Mira, Ponte, Villa, Serra, Colle',
      'secco, vento, lago, nuovo, chiaro, fiore, vecchio',
      'grande, franco, reale, polis, ano, forte',
      'ardia, onia, aria, ezia, egna, mare',
      'Palazzo, Basilica, Villa, Bank, Tower, Cloister, Guildhall',
      'Lion, Grape, Florin, Peacock, Lute, Mask, Falcon',
    ),
    byzantine: bank(
      'Theo, Nico, Chryso, Alexandro, Philippo, Constantio, Hera, Leonto, Basilo, Sophio, Adriano, Helio, Demetrio, Argyro',
      'kastro, chora, limni, petra, komi, pyrgos',
      'polis, theon, port, nike, pyle, kastra',
      'nia, thrace, kea, lydia, mene, donia',
      'Basilica, Hippodrome, Palace, Bathhouse, Cistern, Monastery',
      'Eagle, Icon, Chariot, Peacock, Amphora, Emperor, Dolphin',
    ),
  },
  western: {
    yankee: bank(
      'Hollis, Carver, Dunn, Tate, Briggs, Mercer, Sawyer, Calloway, Marlow, Ferris, Pruitt, Lusk',
      'field, wood, ford, well, ridge, creek, gate',
      'ville, port, burg, ton, borough, bluff',
      '_Territory, _State, _Republic, _Frontier, _Valley',
      'Saloon, Livery, Assay Office, Mercantile, General Store, Hotel, Jailhouse',
      'Rifle, Star, Spur, Wagon, Lantern, Eagle, Badge',
    ),
    vaquero: bank(
      'Alvarez, Cordova, Delgado, Fuentes, Herrera, Ibarra, Lucero, Montoya, Quintero, Salazar, Valdez, Zamora',
      'vega, mesa, llano, arroyo, rancho, monte, sierra',
      'villa, ciudad, real, puerto, fortaleza, pueblo',
      '_Territorio, _Estado, _Llanos, _Sierra, _Valle',
      'Cantina, Hacienda, Mission, Corral, Livery, Chapel, Stable',
      'Spur, Horse, Lasso, Sun, Cactus, Bell, Rose',
    ),
    irish: bank(
      'Brennan, Caffrey, Donnelly, Flanagan, Gallagher, Keogh, Lanigan, McCabe, Moriarty, Quinlan, Rafferty, Tully',
      'mill, glen, brook, hill, ford, moor, dale',
      'town, borough, bridge, field, port, ville',
      '_Territory, _Shire, _Commonwealth, _Glen, _Plains',
      'Tavern, Chapel, Mill, Forge, Boarding House, Brewery, Hall',
      'Shamrock, Harp, Hound, Plough, Clover, Pipe, Bell',
    ),
    cornish: bank(
      'Trelawny, Penhallow, Pascoe, Tregear, Carne, Angove, Rowse, Bolitho, Kitto, Penrose, Trewin, Vosper',
      'tor, mine, shaft, stamp, moor, pool, carn',
      'ton, borough, hall, wheal, pit, holm',
      '_Mining District, _Territory, _Diggings, _Country, _Lode',
      'Assay Hall, Stamp Mill, Boarding House, Chapel, Smithy, Company Store, Shaft House',
      'Pick, Lamp, Ore, Candle, Hammer, Drill, Gold Pan',
    ),
  },
  pirate: {
    english: bank(
      'Blackwood, Drake, Fairweather, Greaves, Hawkins, Kidd, Morgan, Penrose, Rackham, Teach, Vane, Wyatt',
      'shore, water, gale, hook, keel, reef, tide',
      'haven, port, bay, cove, mouth, harbour',
      '_Isles, _Sea, _Coast, _Lands, _Reach',
      'Tavern, Chandlery, Ropewalk, Rum House, Sailmaker, Customs House, Grog Shop',
      'Anchor, Skull, Parrot, Compass, Rum Keg, Cutlass, Lantern',
    ),
    dutch: bank(
      'Van Dorn, De Ruyter, Van Loon, Verhoeven, Bakker, Tromp, Mulder, Hooft, Visser, Kuiper, Zeeman, Brouwer',
      'zee, water, vlied, strand, veld, molen, dijk',
      'haven, dam, brug, wijk, poort, stad',
      '_Republic, _Provinces, _Colonies, _Coast, _Lands',
      'Warehouse, Brewery, Windmill, Shipyard, Trading Post, Chandlery, Guildhall',
      'Herring, Windmill, Tulip, Lion, Anchor, Ship, Lantern',
    ),
    portuguese: bank(
      'Almeida, Barbosa, Cabral, Dias, Esteves, Fonseca, Gama, Moreira, Pereira, Queiroz, Teixeira, Coutinho',
      'mar, porto, vento, areia, ilha, costa, farol',
      'porto, cidade, vila, baía, forte, cabo',
      '_Ilhas, _Costa, _Reino, _Colónia, _Terras',
      'Taberna, Alfândega, Armazém, Capela, Estaleiro, Feitoria, Mercado',
      'Caravel, Sun, Cross, Pearl, Anchor, Lantern, Rooster',
    ),
    breton: bank(
      'Kerbrat, Le Goff, Penhoat, Guillou, Le Bihan, Tanguy, Kerviel, Riou, Guegan, Kervella, Pennec, Morvan',
      'ven, mor, lann, coat, trez, ros, vor, ker',
      'lez, ker, porz, ploe, guen, lan',
      '_Armor, _Bretagne, _Côte, _Pays, _Îles',
      'Auberge, Chapelle, Saline, Chantier, Fish Market, Chandlery, Cellar',
      'Cog, Gull, Lantern, Lighthouse, Herring, Crab, Wave',
    ),
    basque: bank(
      'Mendi, Itsas, Haran, Ibar, Larra, Arri, Zubi, Hondar, Aritz, Sagar, Izar, Urki, Lizar, Elor',
      'berri, zabal, gorri, buru, alde, ondo, garai, tegi',
      'portu, hiri, gain, kai, arte, nagusi',
      'lurra, herria, mendia, aldea, _Kosta',
      'Cider House, Whaling Station, Boathouse, Chandlery, Smithy, Lighthouse, Fish Market',
      'Whale, Harpoon, Oak, Cider Barrel, Ram, Cod, Lantern',
    ),
    maghrebi: bank(
      'Marsa, Ras, Ain, Bir, Borj, Ksar, Oued, Jebel, Dar, Bab, Tizi, Souk, Jorf, Riad',
      '_Zitoun, _Nakhla, _Rimal, _Yasmin, _Louz, _Hout, _Sghir',
      '_Kebir, _Bahri, _Jedid, _Nour, _Fanar, _Dhahab',
      'iya, ania, oura, ouane, _Sahel',
      'Fondouk, Souk, Shipyard, Coffeehouse, Bathhouse, Lighthouse, Spice Market',
      'Dolphin, Crescent, Falcon, Pomegranate, Xebec, Date Palm, Lantern',
    ),
  },
}

export function placeStyle(themeKey: string): PlaceStyle {
  return STYLES[themeKey] ?? DEFAULT_STYLE
}

export function placeBank(themeKey: string, lineageKey: string, surname: CompoundBank): PlaceBank {
  return PLACES[themeKey]?.[lineageKey] ?? { ...DEFAULT_BANK, roots: surname.prefixes }
}
