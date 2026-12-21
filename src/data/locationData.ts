// List of all locations we serve (based on user-provided list)
export const LOCATIONS = [
  'fort-worth',     // Main Office
  'keller',
  'roanoke',
  'saginaw',
  'watauga',
  'westlake',
  'grapevine',
  'northlake',
  'azle',
  'haltom-city',
  'weatherford',
  'argyle',
  'flower-mound',
  'southlake',
  'blue-mound',
  'haslet',
  'north-richland-hills',
  'trophy-club',
  'arlington',
  'bedford',
  'euless',
  'hurst',
  'colleyville'
];

/**
 * Function to check if a location is valid
 * @param location - Location slug to check
 * @returns boolean indicating if the location is valid
 */
export function isValidLocation(location: string): boolean {
  return LOCATIONS.includes(location);
}

// Simplified location data with Fort Worth as the only office location
export const locationData = {
  'fort-worth': {
    name: 'Fort Worth',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 0,
    landmarks: ['Fort Worth Water Gardens', 'Sundance Square', 'Fort Worth Stockyards'],
    neighborhoods: [
      {
        name: 'Fairmount',
        description:
          'Irrigation repair, drip conversion, and drainage planning for historic Fairmount bungalows on compact clay lots near Magnolia Avenue. Click to learn more →',
        link: '/fort-worth/fairmount'
      },
      {
        name: 'Downtown Fort Worth',
        description:
          'Irrigation repair, drip conversion, and drainage planning for Downtown courtyards, street-tree wells, and amenity lawns in ZIP 76102. Click to learn more →',
        link: '/fort-worth/downtown'
      },
      {
        name: 'Cultural District',
        description:
          'Irrigation repair, drip conversion, and drainage planning for Cultural District courtyards, street-tree wells, and museum-campus beds in ZIP 76107. Click to learn more →',
        link: '/fort-worth/cultural-district'
      },
      {
        name: 'Arlington Heights',
        description:
          'Irrigation repair, drip conversion, and drainage planning for Arlington Heights bungalow lots between Camp Bowie, Montgomery, and I-30. Click to learn more →',
        link: '/fort-worth/arlington-heights'
      },
      {
        name: 'Wedgwood',
        description:
          'Sprinkler repair, drip at brick-ranch foundations, and drainage for midcentury 76133 lots on clay with few sidewalks. Click to learn more →',
        link: '/fort-worth/wedgwood'
      },
      {
        name: 'Ridglea',
        description:
          'Irrigation repair, drip conversion, and hillside drainage for Ridglea lots on rolling clay between Camp Bowie and West Vickery. Click to learn more →',
        link: '/fort-worth/ridglea'
      },
      {
        name: 'Berkeley Place',
        description:
          'Irrigation repair, drip conversion, and drainage for Berkeley Place and Cheltenham lots between Park Place and Ward Parkway, next to Forest Park, on Fort Worth even/odd watering days. Click to learn more →',
        link: '/fort-worth/berkeley-place'
      },
      {
        name: 'Tanglewood',
        description:
          'Irrigation repair, drip conversion, and drainage for Tanglewood Addition homes on Bellaire Drive South, Shady Creek Drive, and Overton Park Drive East in ZIP 76109, on Fort Worth even Wednesday/Saturday or odd Thursday/Sunday days. Click to learn more →',
        link: '/fort-worth/tanglewood'
      }
    ],
    coordinates: {
      latitude: 32.7555,
      longitude: -97.3308
    },
    isOfficeLocation: true,
    serviceRadius: 30
  },
  'weatherford': {
    name: 'Weatherford',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 0,
    landmarks: ['Parker County Courthouse', 'Chandor Gardens', 'Heritage Park'],
    neighborhoods: [
      {
        name: 'Downtown Weatherford',
        description:
          'Sprinkler repair, drip, and drainage around the Parker County courthouse square: sandy loam over clay on York Avenue and Church Street, runoff from pavement, and City of Weatherford watering days. Click to learn more →',
        link: '/weatherford/downtown'
      },
      {
        name: 'Hudson Oaks',
        description:
          'Sprinkler repair, drip conversion, and drainage for I-20 clay lots in Red Eagle, Diamond Oaks, Parker Oaks, and nearby Hudson Oaks plats. Click to learn more →',
        link: '/weatherford/hudson-oaks'
      },
      {
        name: 'Brock',
        description:
          'Sprinkler repair, drip conversion, and drainage for Town of Brock acreage and newer plats on Parker County SUD water along FM 1189, Eagle Spirit Lane, and Olive Branch Road. Click to learn more →',
        link: '/weatherford/brock'
      },
      {
        name: 'Willow Park',
        description:
          'Sprinkler repair, drip conversion, and drainage for I-20 clay lots in El Chico Ranch Estates, Stage Coach Estates, and Willow Park North. Click to learn more →',
        link: '/weatherford/willow-park'
      },
      {
        name: 'Aledo',
        description:
          'Irrigation repair, drip conversion, and drainage for Aledo Original Town lots on Front Street and Parks of Aledo clay off Bailey Ranch Road. Click to learn more →',
        link: '/weatherford/aledo'
      },
      {
        name: 'Annetta',
        description:
          'Sprinkler repair, drip conversion, and drainage for Town of Annetta groundwater lots in Deer Creek, Lakes of Aledo, and Learners Lane clay — not Annetta North or Annetta South. Click to learn more →',
        link: '/weatherford/annetta'
      },
      'Peaster',
      'Millsap',
      'Cool',
      'Springtown'
    ],
    coordinates: {
      latitude: 32.7593,
      longitude: -97.7972
    },
    isOfficeLocation: true,
    serviceRadius: 30
  },

  'keller': {
    name: 'Keller',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 25,
    landmarks: ['Keller Town Center', 'The Keller Pointe', 'Bear Creek Park'],
    neighborhoods: [
      {
        name: 'Hidden Lakes',
        description: 'Full-service sprinkler, irrigation, and drainage support for larger lots with mature landscaping and varied watering zones.',
        link: '/keller/hidden-lakes'
      },
      {
        name: 'Marshall Ridge',
        description: 'Efficient system tune-ups, leak repairs, and smart-controller optimization for HOA-driven landscape standards.',
        link: '/keller/marshall-ridge'
      },
      {
        name: 'Oakmont Hills',
        description:
          'Sprinkler repair, drip irrigation, and drainage for Oakmont Hills Addition homes in Keller ZIP 76262, on Bantry Drive, Barrington Drive, and Kinsale Drive, with controllers set to the City of Keller watering days. Click to learn more →',
        link: '/keller/oakmont'
      },
      {
        name: 'Ridgewood Estates',
        description:
          'Sprinkler repair, irrigation diagnostics, and drainage for Ridgewood Estates homes in Keller ZIP 76248, on Overlook Ridge Drive, Fall Creek Trail, and Eagle Pass, checked against the City of Keller watering schedule. Click to learn more →',
        link: '/keller/ridgewood'
      },
      {
        name: 'Highland Oaks',
        description:
          'Sprinkler repair, drip, and drainage for Highland Oaks Addition homes in Keller ZIP 76248, built 1991 to 1998 on Highland Oaks Drive, Holly Ridge Court, Magnolia Court, and Heather Lane, on Crosstell sandy loam over clay. Click to learn more →',
        link: '/keller/highland-oaks'
      },
      {
        name: 'Villas of Stone Glen',
        description:
          'Sprinkler repair, drip conversion, and drainage planning for Villas of Stone Glen condominium homes at 301 Tulip Way, platted in 2013 and 2014, with controllers checked against the City of Keller watering schedule. Click to learn more →',
        link: '/keller/stone-glen'
      }
    ],
    serviceAreas: ['Southlake', 'Colleyville', 'Watauga', 'North Richland Hills'],
    coordinates: {
      latitude: 32.9343,
      longitude: -97.2297
    },
    serviceRadius: 10
  },
  'southlake': {
    name: 'Southlake',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 28,
    landmarks: ['Southlake Town Square', 'Bob Jones Park', 'The Marq Southlake'],
    neighborhoods: [
      {
        name: 'Carillon',
        description:
          'Irrigation repair, drip conversion, and drainage planning for gated Carillon homes around community lakes and mature trees. Click to learn more →',
        link: '/southlake/carillon'
      },
      {
        name: 'Coventry Manor',
        description:
          'Sprinkler repair, drip conversion, and drainage for late-1990s custom lots on Turnberry Lane and Lands End Court. Click to learn more →',
        link: '/southlake/coventry-manor'
      },
      {
        name: 'Timber Lake',
        description:
          'Sprinkler repair, drip conversion, and drainage planning for 1990s Timber Lake lots between Southlake Boulevard and Continental, including pond-edge clay and mature shade. Click to learn more →',
        link: '/southlake/timber-lake'
      },
      {
        name: 'Southlake Meadows',
        description:
          'Sprinkler repair, drip conversion, and drainage planning for newer Toll Brothers lots on Charleston Drive and Jamestown Lane. Click to learn more →',
        link: '/southlake/southlake-meadows'
      },
      {
        name: 'Kirkwood Hollow',
        description:
          'Irrigation repair, drip conversion, and drainage planning for wooded custom lots and Drees-era lawns west of E. Dove Road. Click to learn more →',
        link: '/southlake/kirkwood-hollow'
      },
      {
        name: 'Timarron',
        description:
          'Irrigation repair, drip conversion, and drainage planning for Timarron homes built from 1992 through 2004, with controllers set for the City of Southlake twice-weekly schedule. Click to learn more →',
        link: '/southlake/timarron'
      },
      {
        name: 'Stone Lakes',
        description:
          'Sprinkler repair, drip conversion, and drainage planning for Stone Lakes homes south of FM 1709, platted from 1991 through 1995 and built out by 1997, with controllers set for the City of Southlake twice-weekly schedule. Click to learn more →',
        link: '/southlake/stone-lakes'
      },
      {
        name: 'Myers Meadow',
        description:
          'Sprinkler repair, drip conversion, and drainage planning for Myers Meadow Addition homes on Water Lily Drive, Mesquite Road, and Lovegrass Lane, with controllers set for the City of Southlake twice-weekly schedule. Click to learn more →',
        link: '/southlake/myers-meadow'
      }
    ],
    coordinates: {
      latitude: 32.9414,
      longitude: -97.1342
    },
    serviceRadius: 12
  },

  'grapevine': {
    name: 'Grapevine',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 32,
    landmarks: ['Grapevine Lake', 'Historic Downtown Grapevine', 'Gaylord Texan Resort'],
    neighborhoods: [
      {
        name: 'Historic Township',
        description:
          'Irrigation repair, drip conversion, and drainage for Grapevine’s 1854 original plat — South Main storefronts and compact Original Town lots on Church, Hudgins, and Jenkins. Click to learn more →',
        link: '/grapevine/historic-township'
      },
      'Meadowmere Park',
      {
        name: 'Silver Lake',
        description:
          'Irrigation repair, drip conversion, and drainage for Weekley-built Silver Lake villa and estate lots off Dove Loop. Click to learn more →',
        link: '/grapevine/silver-lake'
      },
      {
        name: 'Stone Bridge Oaks',
        description:
          'Sprinkler repair, drip conversion, and drainage for Grenadier patio homes and townhomes off Glade Road, including HOA-watered fronts and private courtyard systems. Click to learn more →',
        link: '/grapevine/stone-bridge-oaks'
      },
      {
        name: 'Dove Crossing',
        description:
          'Sprinkler repair, drip conversion, and drainage for 1980s Dove Crossing lots on Thistlewood Lane, Ryan Ridge, and Mockingbird Drive near Dove Park. Click to learn more →',
        link: '/grapevine/dove-crossing'
      },
      {
        name: 'Glade Landing',
        description:
          'Sprinkler repair, drip conversion, and drainage for Glade Landing Addition homes on Brettenmeadow Drive, Haydenbend Circle, Fairmount Drive, Ashcroft Drive, and Altacrest Court beside Glade Landing Park. Click to learn more →',
        link: '/grapevine/glade-landing'
      }
    ],
    coordinates: {
      latitude: 32.9343,
      longitude: -97.0780
    },
    serviceRadius: 12
  },
  'north-richland-hills': {
    name: 'North Richland Hills',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 27,
    landmarks: ['NRH2O Family Water Park', 'Iron Horse Golf Course', 'NYTEX Sports Centre'],
    neighborhoods: [
      {
        name: 'Smithfield',
        description:
          'Irrigation repair, drip conversion, and drainage for historic Smithfield lots north of Loop 820 between Davis Boulevard and Smithfield Road in ZIP 76182. Click to learn more →',
        link: '/north-richland-hills/smithfield'
      },
      'Chapman Heights',
      {
        name: 'Meadow Ridge',
        description:
          'Irrigation repair, drip conversion, and drainage for Meadow Ridge Estates court lots off Rufe Snow Drive in ZIP 76180, on NRH even Wednesday/Saturday or odd Thursday/Sunday days. Click to learn more →',
        link: '/north-richland-hills/meadow-ridge'
      },
      'Vista Ridge',
      {
        name: 'Home Town',
        description:
          'Irrigation repair, drip conversion, and drainage for Home Town new-urbanist lots, Canal District townhomes, and lake-edge clay between Mid-Cities Boulevard and Boulevard 26. Click to learn more →',
        link: '/north-richland-hills/home-town'
      },
      {
        name: 'Iron Horse',
        description:
          'Sprinkler repair, drip conversion, and drainage for Iron Horse Addition Phase II homes on Valhalla Drive, Pinehurst Drive, and Sawgrass Court in ZIP 76180, on NRH even Wednesday/Saturday or odd Thursday/Sunday days. Click to learn more →',
        link: '/north-richland-hills/iron-horse'
      }
    ],
    coordinates: {
      latitude: 32.8342,
      longitude: -97.2289
    },
    serviceRadius: 8
  },

  'haltom-city': {
    name: 'Haltom City',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 25,
    landmarks: ['Haltom City Library', 'Haltom Road Park', 'Buffalo Ridge Park'],
    neighborhoods: ['Garden Acres', 'East View', 'Western Hills', 'Buffalo Ridge', 'Fossil Springs'],
    coordinates: {
      latitude: 32.7995,
      longitude: -97.2690
    },
    serviceRadius: 7
  },
  'watauga': {
    name: 'Watauga',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 26,
    landmarks: ['Capp Smith Park', 'Watauga Public Library', 'Foster Village Park'],
    neighborhoods: ['Highland Meadow', 'Parkview', 'Whitener', 'Valley View', 'Park Vista'],
    coordinates: {
      latitude: 32.8627,
      longitude: -97.2547
    },
    serviceRadius: 7
  },

  'flower-mound': {
    name: 'Flower Mound',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 38,
    landmarks: ['Grapevine Lake', 'Heritage Park', 'Flower Mound Community Activity Center'],
    neighborhoods: [
      {
        name: 'Bridlewood',
        description:
          'Irrigation repair, drip conversion, and drainage for Bridlewood golf-community lots on Fairway Drive, Remington Park Drive, and Par Drive — Town of Flower Mound even Tuesday/Friday days, not an HOA Monday/Thursday commons clock. Click to learn more →',
        link: '/flower-mound/bridlewood'
      },
      {
        name: 'Wellington',
        description:
          'Irrigation repair, drip conversion, and drainage for Wellington of Flower Mound lots on Furlong Drive, Sterling Parkway, and Mandalay Drive — 1995-era clay with house even/odd days versus HOA Monday/Thursday commons. Click to learn more →',
        link: '/flower-mound/wellington'
      },
      {
        name: 'Chimney Rock',
        description:
          'Irrigation repair, drip, and drainage for Chimney Rock conservation-subdivision lots in western Flower Mound, with long zones, open-space edges, and Town even Tuesday/Friday or odd Wednesday/Saturday days. Click to learn more →',
        link: '/flower-mound/chimney-rock'
      },
      {
        name: 'Lakeside',
        description:
          'Irrigation repair, drip conversion, and drainage for Lakeside DFW lots on Lakeside Parkway, Sunset Boulevard, and West Village Parkway — mixed-use clay with house even/odd days versus commercial Monday/Thursday commons. Click to learn more →',
        link: '/flower-mound/lakeside'
      },
      {
        name: 'The Estates at Tour 18',
        description:
          'Irrigation repair, drip conversion, and drainage for gated Estates at Tour 18 lots on Tour 18 Drive, Baltusrol Drive, and Amen Corner — house even Tuesday/Friday or odd Wednesday/Saturday days, not the HOA Monday/Thursday commons clock. Click to learn more →',
        link: '/flower-mound/estates-at-tour-18'
      },
      'Highland Village',
      'Canyon Falls'
    ],
    coordinates: {
      latitude: 33.0145,
      longitude: -97.0969
    },
    serviceRadius: 10
  },

  'trophy-club': {
    name: 'Trophy Club',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 32,
    landmarks: ['Trophy Club Country Club', 'Trophy Club Park', 'Independence Park'],
    neighborhoods: [
      {
        name: 'The Highlands',
        description:
          'Sprinkler repair, drip, and drainage for The Highlands in Trophy Club, the 2010s PID district from Parkview Drive and Trophy Club Drive to Alisa Lane, Abbey Moor, and Turnberry, with six different soils. Click to learn more →',
        link: '/trophy-club/the-highlands'
      },
      {
        name: 'The Lakes of Trophy Club',
        description:
          'Irrigation repair, drip conversion, and drainage for gated Lakes of Trophy Club lots near Parkway Court and Ridgewood Drive — 1998–2002 systems on Trophy Club MUD even/odd days, not a commercial Tuesday/Friday clock. Click to learn more →',
        link: '/trophy-club/the-lakes'
      },
      {
        name: 'Old Town',
        description:
          'Sprinkler repair, irrigation tuning, and drainage planning for Old Town homes in Trophy Club near Trophy Club Park and the country club, on Trophy Club MUD even/odd days. Click to learn more →',
        link: '/trophy-club/old-town'
      },
      'The Vineyards',
      'Trophy Wood',
      {
        name: "Hogan's Glen",
        description:
          'Irrigation repair, drip conversion, and drainage for gated Hogan’s Glen lots on Indian Creek, Cypress Court, and Hale Court — golf-edge clay and pond-side runoff on Trophy Club MUD water. Click to learn more →',
        link: '/trophy-club/hogans-glen'
      }
    ],
    coordinates: {
      latitude: 33.0011,
      longitude: -97.1900
    },
    serviceRadius: 8
  },
  'arlington': {
    name: 'Arlington',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 15,
    landmarks: ['AT&T Stadium', 'Globe Life Field', 'River Legacy Parks', 'UT Arlington'],
    neighborhoods: [
      {
        name: 'Viridian',
        description: 'Sprinkler repair, irrigation tuning, drainage planning, and lighting support for Viridian homeowners in Arlington, TX.',
        link: '/arlington/viridian'
      },
      {
        name: 'Pantego',
        description: 'Sprinkler repair, drip, and drainage for the Town of Pantego, a separate town surrounded by Arlington with its own water utility: sandy loam on Cresthaven Drive and Kidd Drive, clay on Smith Barry Road, and the town’s 10 a.m. to 6 p.m. sprinkler ban. Click to learn more →',
        link: '/arlington/pantego'
      },
      {
        name: 'Dalworthington Gardens',
        description: 'Sprinkler repair, irrigation tuning, drainage planning, and lighting support for Dalworthington Gardens homeowners in Arlington, TX.',
        link: '/arlington/dalworthington-gardens'
      },
      {
        name: 'Interlochen',
        description: 'Sprinkler repair, drip, and lakefront drainage for Lake Interlochen in northwest Arlington: canal-fill soils on Westwood Drive, sandy loam over clay on sloping Crowley Road and Pin Oak Lane, and City of Arlington watering hours. Click to learn more →',
        link: '/arlington/interlochen'
      },
      {
        name: 'Tierney Road',
        description:
          'Sprinkler repair, foundation drip, and hillside drainage along Tierney Road, Meadowbrook Drive, Jenson Road, and Watson Street on the East Fort Worth (76112)–West Arlington border across Crosstell claypan and Aledo-Bolar limestone slopes. Click to learn more →',
        link: '/arlington/tierney-road'
      }
    ],
    coordinates: {
      latitude: 32.7357,
      longitude: -97.1081
    },
    serviceRadius: 20
  },
  'roanoke': {
    name: 'Roanoke',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 33,
    landmarks: ['Historic Downtown Roanoke', 'Roanoke Recreation Center', 'Oak Street'],
    neighborhoods: [
      {
        name: 'Marshall Creek',
        description:
          'Sprinkler repair, drip, and drainage for Marshall Creek homes on Sycamore, Elm, Hackberry, and Ivy Lane and Lakeview Road, where 1970s cottages sit beside new infill on Branyon, Sanger, and gravelly Somervell soils. Click to learn more →',
        link: '/roanoke/marshall-creek'
      },
      {
        name: 'Fairway Ranch',
        description:
          'Sprinkler repair, drip, and drainage for Fairway Ranch in Roanoke, the former Byron Nelson ranch: gravelly soil about a foot deep on Highpoint Way and Fairway Ranch Parkway, clay slopes on Broadmoor Way. Click to learn more →',
        link: '/roanoke/fairway-ranch'
      },
      'The Highlands',
      'Woodcreek',
      {
        name: 'Briarwyck',
        description:
          'Irrigation repair, drip conversion, and drainage for Briarwyck 114 lots on Hackworth, Manchester, and Lancelot — school-corridor clay and HOA-visible fronts on City of Roanoke water. Click to learn more →',
        link: '/roanoke/briarwyck'
      }
    ],
    coordinates: {
      latitude: 33.0040,
      longitude: -97.2253
    },
    serviceRadius: 8
  },
  'westlake': {
    name: 'Westlake',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 31,
    landmarks: ['Solana Business Park', 'Westlake Academy', 'Vaquero Golf Club'],
    neighborhoods: [
      {
        name: 'Vaquero',
        description: 'Estate-lot irrigation, drainage, and lighting support for Westlake’s guard-gated golf community.',
        link: '/westlake/vaquero'
      },
      {
        name: 'Granada',
        description: 'Sprinkler repair, seasonal controller tuning, and drainage planning for luxury homes near Dove Road and Solana.',
        link: '/westlake/granada'
      },
      {
        name: 'Terra Bella',
        description: 'Irrigation and drainage service for gated one-acre wooded lots beside Westlake’s nature preserve.',
        link: '/westlake/terra-bella'
      },
      {
        name: 'Glenwyck Farms',
        description:
          'Estate sprinkler repair, filtered drip, and Kirkwood Branch drainage along Broken Bend Drive, Fair Oaks Drive, River Oaks Drive, and Creekwood Court across Crosstell, Rader, and Gasil soils, tuned for Westlake watering and SCTracking backflow rules. Click to learn more →',
        link: '/westlake/glenwyck-farms'
      },
      {
        name: 'Entrada',
        description: 'Precise irrigation, drip conversion, and courtyard drainage for Entrada villas, townhomes, and canal-adjacent homes.',
        link: '/westlake/entrada'
      }
    ],
    coordinates: {
      latitude: 32.9918,
      longitude: -97.1967
    },
    serviceRadius: 8
  },
  'azle': {
    name: 'Azle',
    nearestOffice: 'Weatherford',
    distanceFromOffice: 14,
    landmarks: ['Eagle Mountain Lake', 'Azle Memorial Library', 'Central Park'],
    neighborhoods: ['Lakeridge Estates', 'Eagle Mountain', 'Cross Timbers', 'Ashwood Estates', 'Stribling Square'],
    coordinates: {
      latitude: 32.8954,
      longitude: -97.5453
    },
    serviceRadius: 15
  },
  'saginaw': {
    name: 'Saginaw',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 12,
    landmarks: ['Saginaw Community Center', 'Saginaw Park', 'Trinity River'],
    neighborhoods: ['Bluebonnet Hills', 'Saginaw Meadows', 'Trinity Oaks', 'Rancho North', 'Willow Vista Estates'],
    coordinates: {
      latitude: 32.8735,
      longitude: -97.3631
    },
    serviceRadius: 8
  },
  'northlake': {
    name: 'Northlake',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 32,
    landmarks: ['Northlake Town Hall', 'Robson Ranch Golf Club', 'Eagle Mountain Lake'],
    neighborhoods: [
      'Robson Ranch',
      'Eagle Mountain Estates',
      'Northlake Meadows',
      {
        name: 'Pecan Square',
        description:
          'Irrigation repair, drip conversion, and drainage for Pecan Square lots on North Pecan Parkway, Cleveland Gibbs Road, and Market Square — Town of Northlake even Wednesday/Saturday or odd Thursday/Sunday days. Click to learn more →',
        link: '/northlake/pecan-square'
      },
      'Harvest'
    ],
    coordinates: {
      latitude: 33.1151,
      longitude: -97.2497
    },
    serviceRadius: 12
  },
  'argyle': {
    name: 'Argyle',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 35,
    landmarks: ['Argyle Town Square', 'Liberty Christian School', 'Cross Oaks Ranch'],
    neighborhoods: [
      {
        name: 'Canyon Falls',
        description:
          'Sprinkler repair, drip, and drainage for Canyon Falls, a 1,199-acre community across Northlake, Flower Mound, and Argyle ETJ, with gravelly loam on Westborough Drive, Branyon clay on Twistleaf Road, and different town watering days. Click to learn more →',
        link: '/argyle/canyon-falls'
      },
      {
        name: 'Harvest',
        description:
          'Irrigation repair, drip upgrades, and drainage for Hillwood’s Harvest agrihood on Argyle and Northlake clay lots. Click to learn more →',
        link: '/argyle/harvest'
      },
      {
        name: 'Argyle Meadows',
        description:
          'Soil-matched sprinkler repair, AWSC-exempt drip conversions, and drainage for Argyle Meadows and East FM 407, Frenchtown Road, and Country Club Road lots. Click to learn more →',
        link: '/argyle/argyle-meadows'
      },
      'Cross Oaks',
      {
        name: '5T Ranch',
        description:
          'Irrigation repair, drip conversion, and drainage planning for custom quarter- to half-acre 5T Ranch lots off Country Club Road. Click to learn more →',
        link: '/argyle/5t-ranch'
      }
    ],
    coordinates: {
      latitude: 33.1215,
      longitude: -97.1836
    },
    serviceRadius: 15
  },
  'blue-mound': {
    name: 'Blue Mound',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 10,
    landmarks: ['Blue Mound City Hall', 'Saginaw Park', 'Trinity River Trail'],
    neighborhoods: ['Blue Mound Estates', 'Trinity Meadows', 'River Oaks', 'Blue Mound West', 'Shady Oaks'],
    coordinates: {
      latitude: 32.8618,
      longitude: -97.3364
    },
    serviceRadius: 6
  },
  'haslet': {
    name: 'Haslet',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 22,
    landmarks: ['Haslet City Hall', 'Alliance Airport', 'Texas Motor Speedway'],
    neighborhoods: ['Alliance', 'Avondale-Haslet', 'Heritage Trace', 'Sendera Ranch', 'Willow Springs'],
    coordinates: {
      latitude: 32.9715,
      longitude: -97.3364
    },
    serviceRadius: 10
  },
  'bedford': {
    name: 'Bedford',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 18,
    landmarks: ['Boys Ranch Park', 'Bedford Public Library', 'Old Bedford School'],
    neighborhoods: [
      {
        name: 'Bedford Heights',
        description: 'Sprinkler repair, irrigation tuning, drainage planning, and lighting support for Bedford Heights homeowners in Bedford, TX.',
        link: '/bedford/bedford-heights'
      },
      {
        name: 'Bell Manor',
        description:
          'Sprinkler repair, foundation drip, and yard drainage for Bell Manor lots along Winchester Way, Chattanooga Drive, Memphis Drive, and Central Drive across Cross Timbers sandy-loam and clay-pan soils. Click to learn more →',
        link: '/bedford/bell-manor'
      },
      {
        name: 'Mayfair Hills',
        description:
          'Irrigation repair, drip conversion, and drainage planning for established Mayfair Hills homes on clay lots with mature oaks and 1960s–70s irrigation. Click to learn more →',
        link: '/bedford/mayfair-hills'
      },
      {
        name: 'Bedford Meadows',
        description:
          'Irrigation repair, drip conversion, and drainage planning for 1970s–90s Bedford Meadows homes and townhomes on Meadow Park Drive and Meadow Creek Drive. Click to learn more →',
        link: '/bedford/bedford-meadows'
      },
      {
        name: 'Stonegate',
        description:
          'Irrigation repair, drip conversion, and drainage planning for late-1960s Stonegate Addition lots on Stonegate Drive North, Stratford Drive, and Regents Park. Click to learn more →',
        link: '/bedford/stonegate'
      }
    ],
    coordinates: {
      latitude: 32.8440,
      longitude: -97.1431
    },
    serviceRadius: 8
  },
  'euless': {
    name: 'Euless',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 20,
    landmarks: ['Bob Eden Park', 'Euless Family Life Center', 'Heritage Park'],
    neighborhoods: [
      {
        name: 'Morningside',
        description:
          'Irrigation repair, drip conversion, and drainage planning for Twin Creek Estates lots on Morningside Drive and Creekside Drive. Click to learn more →',
        link: '/euless/morningside'
      },
      {
        name: 'Oakwood Terrace',
        description:
          'Irrigation repair, drip conversion, and drainage planning for south Euless Oakwood Terrace lots on Oakwood Drive and Vine Street — 1950s–60s homes mixed with infill rebuilds on clay. Click to learn more →',
        link: '/euless/oakwood-terrace'
      },
      {
        name: 'Bear Creek',
        description:
          'Irrigation repair, drip conversion, and drainage planning for 1970s–80s Bear Creek lots on Bear Creek Drive and Bear Creek Parkway. Click to learn more →',
        link: '/euless/bear-creek'
      },
      {
        name: 'Timber Ridge',
        description:
          'Sprinkler repair, irrigation tuning, drainage planning, and outdoor lighting support for Timber Ridge homes in Euless, TX. Click to learn more →',
        link: '/euless/timber-ridge'
      },
      {
        name: 'Wilshire Village',
        description: 'Sprinkler repair, irrigation tuning, drainage planning, and lighting support for Wilshire Village homes in Euless.',
        link: '/euless/wilshire-village'
      }
    ],
    coordinates: {
      latitude: 32.8371,
      longitude: -97.0819
    },
    serviceRadius: 8
  },
  'colleyville': {
    name: 'Colleyville',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 22,
    landmarks: ['City Park', 'Colleyville Nature Center', 'Village at Colleyville'],
    neighborhoods: [
      {
        name: 'Caldwell Creek',
        description:
          "Irrigation repair, drip conversion, and drainage for Caldwell's Creek Addition court lots in northwest Colleyville ZIP 76034, on Bellefonte Lane, Shepherds Glen, Whippoorwill Court, Lismore Court, and Caldwell Creek Drive. Click to learn more →",
        link: '/colleyville/caldwell-creek'
      },
      'Colleyville Downs',
      'Creekwood',
      {
        name: 'Montclair Parc',
        description:
          'Irrigation repair, drip conversion, and drainage for Montclair Parc Addition lots in Colleyville ZIP 76034, on Miramar Lane, Normandy Drive, Morlaix Court, Reims Court, and Clermont Court. Click to learn more →',
        link: '/colleyville/montclair-parc'
      },
      'Oakleigh',
      'Kingswood Estates',
      {
        name: 'Ross Downs',
        description:
          'Irrigation repair, drip conversion, and drainage for Ross Downs Estates lots in northeast Colleyville ZIP 76034, on Twelve Oaks Lane, Melanie Drive, Reynolds Drive, Atlanta Drive, and McMakin Court. Click to learn more →',
        link: '/colleyville/ross-downs'
      },
      {
        name: 'Woodbriar',
        description:
          'Irrigation repair, drip conversion, and drainage for Woodbriar Estates Addition lots in Colleyville ZIP 76034, on Greenbriar Lane, Oakbriar Lane, Sweetbriar Lane, Briarhaven Lane, and Woodbriar Lane. Click to learn more →',
        link: '/colleyville/woodbriar'
      }
    ],
    serviceAreas: ['Southlake', 'Grapevine', 'Keller', 'Hurst', 'Bedford', 'North Richland Hills'],
    coordinates: {
      latitude: 32.8810,
      longitude: -97.1550
    },
    serviceRadius: 8
  },
  'hurst': {
    name: 'Hurst',
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 19,
    landmarks: ['Chisholm Park', 'Northeast Mall', 'Hurst Public Library'],
    neighborhoods: [
      {
        name: 'Mayfair North',
        description:
          '1980s Mayfair North Addition lots on Norwood, Farrington, and Parkridge need clay-smart sprinkler repair, drip at foundations, and drainage toward Chisholm Park. Click to learn more →',
        link: '/hurst/mayfair-north'
      },
      {
        name: 'Hurst Hills',
        description:
          'Irrigation repair, drip conversion, and drainage planning for established Hurst Hills lots around Billie Ruth Lane, West Redbud Drive, and Hurst Hills Elementary. Click to learn more →',
        link: '/hurst/hurst-hills'
      },
      {
        name: 'Shady Oaks',
        description:
          'Irrigation repair, drip conversion, and drainage planning for Shady Oaks Addition lots on Circleview Drive and Shade Tree Circle — 1960s ranches and 1990s infill on clay at the Valley View Branch headwaters. Click to learn more →',
        link: '/hurst/shady-oaks'
      },
      {
        name: 'Bellaire Park North',
        description:
          'Park-edge irrigation, courtyard repair, and drainage for Bellaire Park North in southeast Hurst. Click to learn more →',
        link: '/hurst/bellaire-park-north'
      },
      {
        name: 'Wintergreen Acres',
        description:
          'Sprinkler repair, drip conversion, and drainage planning for 1970s Wintergreen Acres lots on Toni Drive, Autumn Drive, and Hurstview. Click to learn more →',
        link: '/hurst/wintergreen-acres'
      }
    ],
    coordinates: {
      latitude: 32.8235,
      longitude: -97.1706
    },
    serviceRadius: 8
  }
};

/**
 * Helper function to get location data
 * @param location - Location slug to lookup
 * @returns Location data object with at least a name property
 */
export const getLocationData = (location: string) => {
  if (!location) {
    return {
      name: 'Texas',
      nearestOffice: 'Fort Worth',
      distanceFromOffice: 0,
      landmarks: ['Texas Best Sprinklers Office']
    };
  }

  const locationKey = location.toLowerCase();

  if (locationData[locationKey]) {
    return locationData[locationKey];
  }

  const formattedName = location
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return {
    name: formattedName,
    nearestOffice: 'Fort Worth',
    distanceFromOffice: 30,
    landmarks: ['Local Parks', 'Community Center']
  };
};

const locationModule = {
  LOCATIONS,
  isValidLocation,
  locationData,
  getLocationData
};

export default locationModule;