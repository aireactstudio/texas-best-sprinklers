import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';

const bodyLink =
  'font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4';
const darkLink =
  'font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4';

export default function GlenwyckFarmsPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Westlake"
      citySlug="westlake"
      neighborhoodName="Glenwyck Farms"
      canonicalUrl="https://sprinkleranddrains.com/westlake/glenwyck-farms"
      pageTitle="Glenwyck Farms Irrigation, Creek Drainage & Drip in Westlake, TX"
      metaDescription="Sprinkler repair, drip upgrades, and Kirkwood Branch drainage for Glenwyck Farms estate lots along Broken Bend Drive, Fair Oaks Drive, River Oaks Drive, and Creekwood Court in Westlake, TX. USDA soil-tuned schedules and SCTracking backflow support. Call (817) 304-7896."
      heroTitle="Glenwyck Farms Irrigation, Creek Drainage & Drip"
      heroDescription="Large wooded estate lots along Broken Bend Drive, Fair Oaks Drive, Creekwood Court, and River Oaks Drive sit across three distinct USDA soil units flanking Kirkwood Branch. We balance high-zone-count sprinkler systems, protect mature oaks with filtered drip, and resolve creek-corridor runoff."
      introHeading="How Kirkwood Branch and three distinct soils shape Glenwyck Farms yards"
      intro={
        <>
          <p>
            Glenwyck Farms is one of Westlake’s signature low-density residential enclaves, tucked inside the corridor
            framed by Dove Road on the west, Solana Boulevard and Sam School Road to the north and east, and Randol Mill
            Avenue to the south. Cul-de-sacs and winding estate streets—including Broken Bend Drive, Shady Grove Court,
            Millstream Court, River Oaks Drive, Copper Field Court, Fair Oaks Drive, Creekwood Court, Sleepy Hollow
            Court, and Hidden Springs Court—wrap around Glenwyck Farms Park, Glenwyck Trail, and the wooded meanders of
            Kirkwood Branch. Unlike flat master-planned subdivisions with uniform builder turf, Glenwyck Farms parcels
            combine expansive open lawn expanses, deep post-oak and pecan canopy, formal entry beds, long circular
            drives, and natural drainageways feeding Kirkwood Branch and nearby Higgins Branch.
          </p>
          <p>
            Generic Westlake irrigation guides often describe the entire town as uniform heavy black clay, yet USDA Soil
            Survey (SSURGO) point checks across Glenwyck Farms show three meaningfully different fine sandy loam
            profiles within a few hundred yards of each other. Through the central residential core around Broken Bend
            Drive, Shady Grove Court, and Millstream Court, USDA maps Crosstell fine sandy loam, 1 to 3 percent slopes
            (map unit CrB, Hydrologic Group D)—a sandy loam surface sitting over a dense, smectitic claypan subsoil
            (Udertic Paleustalfs) that blocks rapid vertical percolation. Around Glenwyck Farms Park, Fair Oaks Drive,
            Creekwood Court, Glenwyck Trail, and eastward toward River Oaks Drive and Terra Bella, the soil shifts to
            Rader fine sandy loam, 0 to 3 percent slopes (map unit RaA, Hydrologic Group C, Aquic Paleustalfs), a
            moderately well-drained terrace soil along the creek corridor that develops seasonal perched moisture after
            heavy Tarrant County rainstorms. Along the higher northern lots toward Copper Field Court and the Solana
            edge, USDA maps Gasil fine sandy loam, 1 to 3 percent slopes (map unit GfB, 85 percent Gasil and 10 percent
            Callisburg, Hydrologic Group B)—a deep, well-drained fine sandy loam that absorbs water cleanly and dries
            out noticeably faster during July and August heat waves.
          </p>
          <p>
            That three-way soil split is why a single estate controller setting rarely works across an entire Glenwyck
            Farms lot, much less across neighboring cul-de-sacs. A long continuous rotor run on a Crosstell lawn off
            Broken Bend Drive saturates the upper sandy loam in minutes, hits the smectitic claypan, and sheets
            downslope toward patios, pool decking, or street curbs. Along Rader soils beside Glenwyck Farms Park and
            Creekwood Court, over-irrigating shaded turf on top of a seasonally perched water table invites fungal
            disease and soft, rutted lawn edges whenever mowers roll through. Meanwhile, full-sun turf or ornamental
            beds on Gasil sandy loam near the northern ridge can show drought stress on the exact same schedule.
          </p>
          <p>
            Texas Best Sprinklers, Drainage and Lighting serves Glenwyck Farms estate homeowners under Texas licensed
            irrigator LI22462. We calibrate multi-zone controllers for the Town of Westlake’s Fort Worth wholesale
            watering standards—no overhead sprinkler operation between 10 a.m. and 6 p.m., twice-weekly assigned
            watering days, and no irrigation during rain—while supporting backflow compliance registered through{' '}
            <a href="https://www.westlake-tx.org/812" target="_blank" rel="noopener noreferrer" className={bodyLink}>
              Town of Westlake Backflow Inspections (SCTracking Solutions)
            </a>
            . Every diagnostic visit is scoped on site before work begins; reach our team through our{' '}
            <a href="/contact" className={bodyLink}>
              contact page
            </a>{' '}
            to schedule a full-property walk-through.
          </p>
        </>
      }
      highlights={[
        'Soil-specific zone programming across Glenwyck Farms’ Crosstell (CrB), Rader (RaA), and Gasil (GfB) fine sandy loam units instead of one-size-fits-all clay runtimes.',
        'High-zone-count estate diagnostics for multi-manifold irrigation systems, master valves, flow sensors, pressure regulators, and two-wire or conventional controller layouts.',
        'Kirkwood Branch corridor drainage planning—French drains, catch basins, solid-pipe downspout routing, and swale regrading that move storm runoff off patios without eroding wooded banks.',
        'Filtered, pressure-regulated drip conversions for formal entry beds, mature oak and pecan root zones, stone retaining walls, and pool-perimeter plantings.',
        'Backflow assembly testing coordination and repair for AVB, PVB, and RP devices tracked under Westlake’s SCTracking Solutions program (IPC Section 608.17.5).',
        'Architectural low-voltage outdoor lighting upgrades for circular drives, limestone entry monuments, specimen oaks, and backyard terraces along Glenwyck Trail.'
      ]}
      serviceFocus={[
        'Comprehensive sprinkler repair for estate-scale lots: locating buried valve boxes, replacing weeping diaphragms, fixing root-pinched mainlines, and upgrading mismatched rotors and sprays.',
        'Controller and smart-sensor modernization with weather-based evapotranspiration adjustments, rain/freeze shutoffs, and cycle-and-soak programs tuned to Westlake watering windows.',
        'Targeted yard drainage engineering for Rader perched-water-table low spots, Crosstell claypan seepage behind retaining walls, and circular-drive apron sheet flow.',
        'Dedicated drip irrigation retrofits that separate foundation beds, seasonal color, and shaded woodland understory from high-output turf rotors.',
        'Outdoor lighting repair and expansion using brass fixtures, marine-grade waterproof splices, and balanced multi-tap transformers built for large Westlake lots.'
      ]}
      localTips={[
        'Split rotor and spray runtimes into two or three short cycle-and-soak passes on Crosstell (CrB) lots along Broken Bend Drive and Millstream Court so water enters the sandy surface without sheeting over the claypan.',
        'Audit shaded zones bordering Kirkwood Branch and Glenwyck Farms Park each spring—Rader (RaA) soils hold seasonal moisture longer after heavy rains, and excess irrigation encourages brown patch and shallow turf roots.',
        'Run separate schedules for sun-exposed Gasil (GfB) lawns on the northern edge versus shaded creek-bottom zones; pairing both on one program either drowns the creek side or parches the ridge.',
        'Follow Westlake’s wholesale Fort Worth watering framework: keep overhead sprinklers off between 10 a.m. and 6 p.m., skip Mondays, and observe assigned twice-weekly days (even addresses Wednesday/Saturday, odd addresses Thursday/Sunday) while using drip for foundations and trees.',
        'Verify that your irrigation backflow preventer (AVB, PVB, or RP) is free of winter freeze cracks before spring start-up and stays current with Town of Westlake SCTracking Solutions notices.',
        'Check valve boxes, catch-basin grates, and downspout discharge points along Creekwood Court and Fair Oaks Drive after leaf drop so pecan and oak debris never backs stormwater toward foundations.'
      ]}
      trustCards={[
        {
          title: 'Three USDA soils mapped on site',
          description:
            'We match nozzle precipitation rates and soak intervals to Crosstell claypan, Rader creek-terrace, and Gasil well-drained sandy loam zones rather than guessing from generic DFW clay charts.'
        },
        {
          title: 'Estate-scale system literacy',
          description:
            'Large Westlake properties frequently combine 16 to 30+ zones, booster or master valves, separate turf and bed manifolds, and long lateral runs that demand methodical pressure and electrical troubleshooting.'
        },
        {
          title: 'Kirkwood Branch runoff control',
          description:
            'Drainage designs respect Glenwyck Farms’ natural wooded slopes and creek setbacks—capturing roof and patio runoff cleanly before it pools behind walls or undermines oak root plates.'
        },
        {
          title: 'Westlake code and backflow ready',
          description:
            'Work is performed under Texas licensed irrigator LI22462 with Westlake watering schedules, IPC Section 608.17.5 backflow standards, and clean finished restoration across established turf and beds.'
        }
      ]}
      includeReviewSchema={false}
      reviews={[]}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Estate sprinkler zone diagnostics and matched-precipitation nozzle tuning in North Texas',
          caption: 'Zone pressure testing and matched-nozzle calibration — nearby DFW project photo'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Subsurface French drain and catch-basin installation for yard runoff control',
          caption: 'Subsurface French drain and storm runoff routing — nearby DFW project photo'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Low-voltage architectural tree and walkway lighting on a wooded residential property',
          caption: 'Low-voltage oak canopy and walkway lighting — nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Crosstell fine sandy loam (CrB) claypan behavior along Broken Bend Drive and Shady Grove Court',
          description:
            'USDA point data in central Glenwyck Farms returns Crosstell fine sandy loam, 1 to 3 percent slopes (85% Crosstell, Hydrologic Group D). Its fine sandy loam topsoil accepts water rapidly at the start of a cycle, then meets an abrupt, dense smectitic clay subsoil. On large turf zones with high-output rotors, running 30 to 40 minutes straight floods the shallow topsoil and pushes water sideways into bed borders, walks, and neighboring swales. Breaking runtimes into shorter cycle-and-soak windows with pressure-regulated heads keeps moisture in the root zone.'
        },
        {
          title: 'Rader fine sandy loam (RaA) perched moisture near Glenwyck Farms Park and Kirkwood Branch',
          description:
            'Across Glenwyck Farms Park, Fair Oaks Drive, Creekwood Court, Glenwyck Trail, and east toward River Oaks Drive, USDA maps Rader fine sandy loam, 0 to 3 percent slopes (100% Rader, Hydrologic Group C, Aquic Paleustalfs). Because Rader soils sit along low stream terraces with slowly permeable lower horizons, spring downpours leave the lower profile saturated long after the surface looks dry. Installing rain/freeze sensors, dialing back shaded creek-side zones, and routing roof downspouts through solid SDR-35 pipe prevents chronic soggy turf and standing water along lower lawn edges.'
        },
        {
          title: 'Gasil fine sandy loam (GfB) faster drainage on northern Glenwyck Farms lots',
          description:
            'North toward Copper Field Court and the Solana corridor, USDA maps Gasil fine sandy loam, 1 to 3 percent slopes (85% Gasil, 10% Callisburg, well drained, Hydrologic Group B). Unlike Crosstell or Rader, Gasil drains freely through a deeper sandy clay loam profile. Full-sun Bermuda or Zoysia lawns on these lots lose moisture quickly in triple-digit Westlake summers, especially along south-facing stone drives. Matching nozzle output and checking dynamic pressure at the farthest rotor prevents dry crescent arcs without overwatering adjacent shaded beds.'
        },
        {
          title: 'Mature oak and pecan root shifts across older estate irrigation lines',
          description:
            'Glenwyck Farms is prized for its established tree canopy, yet expanding post-oak, live-oak, and pecan roots steadily heave PVC laterals, tilt pop-up bodies off vertical, and pinch thin-wall pipe buried decades ago. A single tilted head spraying straight into a tree trunk wastes hundreds of gallons per week while starving the turf ten feet past it. Using flexible swing-joint assemblies, rerouting pinched laterals around major root flares, and converting under-canopy beds to surface drip protects both the tree and the irrigation piping.'
        },
        {
          title: 'Large roof footprints, circular drives, and pool-deck stormwater concentration',
          description:
            'Estate homes on one-acre-plus lots generate substantial roof and hardscape runoff during North Texas cloudbursts. When multiple downspouts empty into mulched beds beside stone terraces or pool coping, water cuts channels through Crosstell and Rader topsoil and pools against low grade lines. Combining buried downspout extensions, strategically placed catch basins, and gravel-wrapped French drains moves concentrated stormwater toward approved daylight exits or natural swales draining to Kirkwood Branch.'
        },
        {
          title: 'Town of Westlake backflow registration and wholesale watering compliance',
          description:
            'Westlake purchases wholesale water through Fort Worth and enforces year-round conservation rules—twice-weekly assigned sprinkler days, no overhead watering from 10 a.m. to 6 p.m., and zero watering during precipitation—while tracking backflow prevention assemblies (AVB, PVB, or RP per IPC Section 608.17.5) via SCTracking Solutions. Keeping backflow assemblies insulated for freezes, verifying master-valve shutoff, and upgrading old controllers to smart weather-responsive units keeps estate landscapes lush while avoiding municipal violation notices.'
        }
      ]}
      pricing={[
        {
          label: 'Estate sprinkler diagnostics & zone repair',
          range: 'Quoted on site after dynamic pressure test, valve audit, and head-by-head inspection'
        },
        {
          label: 'Smart controller, rain sensor & seasonal calibration',
          range: 'Quoted on site based on zone count, wiring layout, and Wi-Fi/sensor needs'
        },
        {
          label: 'Bed & mature-tree drip irrigation conversion',
          range: 'Quoted on site after measuring bed square footage, filtration, and pressure-regulation needs'
        },
        {
          label: 'French drains, catch basins & downspout routing',
          range: 'Quoted on site following laser elevation check, soil profile review, and discharge routing'
        },
        {
          label: 'Low-voltage outdoor lighting repair & expansion',
          range: 'Quoted on site after transformer load check, cable routing review, and fixture selection'
        }
      ]}
      processSteps={[
        'Walk the full Glenwyck Farms property with you to map wet spots, dry turf arcs, creek-corridor grade changes, and any recent Town of Westlake water or backflow notices.',
        'Test static and dynamic water pressure, verify backflow assembly operation, and run every irrigation zone while flagging buried valves, tilted rotors, root-pinched lines, and nozzle mismatches.',
        'Deliver a clear written scope—separating urgent leak or drainage fixes from optional drip conversions or smart-controller upgrades—before any excavation or repair starts.',
        'Complete repairs cleanly with commercial-grade valves, pressure-regulated heads, flexible swing joints, and neatly restored sod and mulch around mature trees.',
        'Program seasonal cycle-and-soak schedules tailored to your lot’s Crosstell, Rader, or Gasil soil zones and walk you through controller adjustments before we leave.'
      ]}
      faqs={[
        {
          question: 'Why does my Glenwyck Farms yard stay soggy near the back fence while the front lawn dries out?',
          answer:
            'Many Glenwyck Farms lots span a transition between well-drained Gasil or upper Crosstell sandy loam near the front drive and Rader fine sandy loam (Aquic Paleustalfs) along lower terrain draining toward Kirkwood Branch. When both areas run on similar schedules—or when roof downspouts discharge into the lower swale—the creek-side half stays waterlogged while full-sun upper turf stresses. Separating zone runtimes, adding in-stem check valves on lower heads so lines do not drain out after shutoff, and routing downspouts cleanly solves the split.'
        },
        {
          question: 'What watering schedule and backflow rules apply to Glenwyck Farms in Westlake?',
          answer:
            'Westlake follows Fort Worth wholesale outdoor watering rules: overhead irrigation is prohibited daily between 10 a.m. and 6 p.m., no watering is allowed on Mondays or during rainfall, and residential addresses follow twice-weekly assigned days (even addresses Wednesday and Saturday; odd addresses Thursday and Sunday). Drip irrigation and hand watering remain allowed for foundations, trees, and high-value plantings. For backflow, Town of Westlake requires AVB, PVB, or RP irrigation devices (IPC Section 608.17.5) and catalogs inspections through SCTracking Solutions.'
        },
        {
          question: 'Can you convert formal beds and oak-canopy plantings to drip without disturbing mature roots?',
          answer:
            'Yes. On established Glenwyck Farms lots we cap or convert existing spray risers using pressure-regulated, filtered drip conversion assemblies and lay surface pressure-compensating emitter tubing beneath fresh mulch—avoiding deep trenching across post-oak and pecan feeder roots while eliminating overspray onto stone entries and driveways.'
        },
        {
          question: 'How do you handle drainage on lots bordering Kirkwood Branch or Glenwyck Trail?',
          answer:
            'We shoot elevations across the patio, side yards, and rear slope to see where roof downspouts and Crosstell/Rader perched runoff collect. Depending on grade and discharge elevation, we combine solid-pipe downspout extensions, catch basins at low hardscape points, and fabric-wrapped French drains daylighted cleanly toward natural drainage swales without destabilizing wooded creek banks.'
        },
        {
          question: 'Do you repair high-zone-count estate controllers and locate lost valve boxes?',
          answer:
            'Yes. Older Glenwyck Farms properties frequently have 15 to 30+ zones with valve boxes hidden under decades of Asian jasmine, mulch, or St. Augustine turf. We use electronic wire-tracing equipment to locate buried manifolds without exploratory digging, repair failing solenoids or diaphragms, and upgrade outdated timers to weather-smart controllers.'
        },
        {
          question: 'When should Glenwyck Farms homeowners schedule seasonal sprinkler check-ups?',
          answer:
            'A spring start-up inspection in March or April catches winter freeze damage to backflow assemblies, root-tilted heads, and clogged drip filters before summer heat arrives. A fall adjustment in October or November reduces runtimes as evapotranspiration drops and prepares backflow devices and exposed piping for North Texas hard freezes.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Terra Bella',
          description: 'Sprinkler repair, drip upgrades, and drainage for gated wooded lots directly east along Glenwyck Trail.',
          link: '/westlake/terra-bella'
        },
        {
          name: 'Vaquero',
          description: 'Estate irrigation diagnostics, controller tuning, and landscape lighting for Westlake’s guard-gated golf community.',
          link: '/westlake/vaquero'
        },
        {
          name: 'Granada',
          description: 'Zone calibration, drip conversions, and yard drainage for luxury properties near Dove Road and Solana.',
          link: '/westlake/granada'
        },
        {
          name: 'Entrada',
          description: 'Precision irrigation, filtered drip, and courtyard drainage for Entrada villas and canal-adjacent residences.',
          link: '/westlake/entrada'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Valve locating, mainline and lateral repairs, pressure-regulated heads, and estate zone balancing across Glenwyck Farms.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drainage Solutions',
          description: 'French drains, catch basins, and solid-pipe downspout routing for Kirkwood Branch slopes and Rader/Crosstell low spots.',
          link: '/services/drainage-solutions'
        },
        {
          title: 'Drip Irrigation',
          description: 'Filtered, pressure-regulated drip retrofits for formal entry beds, stone walls, and mature oak root zones.',
          link: '/services/drip-irrigation'
        }
      ]}
      attractions={[
        {
          name: 'Glenwyck Farms Park & Glenwyck Trail',
          url: 'https://www.westlake-tx.org/',
          description:
            'Neighborhood greenbelt park and trail corridor linking Glenwyck Farms streets and adjacent Terra Bella along the wooded Kirkwood Branch drainageway.'
        },
        {
          name: 'Westlake Academy',
          url: 'https://www.westlakeacademy.org/',
          description:
            'Town-owned K–12 International Baccalaureate charter school located minutes away on Ottinger Road serving Westlake families.'
        },
        {
          name: 'Solana Business Park & Terraces',
          url: 'https://www.westlake-tx.org/',
          description:
            'Landmark architectural campus and Westlake Town Hall (1500 Solana Blvd) bordering the northeastern edge of Glenwyck Farms along Solana Boulevard.'
        },
        {
          name: 'Town of Westlake Backflow Inspections',
          url: 'https://www.westlake-tx.org/812',
          description:
            'Official Town of Westlake resource explaining SCTracking Solutions registration and IPC Section 608.17.5 backflow device requirements for residential irrigation.'
        },
        {
          name: 'Tarrant Regional Water District – Weekly Watering Advice',
          url: 'https://waterisawesome.com/',
          description:
            'Local evapotranspiration-based watering guidance helping Westlake homeowners adjust weekly runtimes to actual North Texas rainfall and heat.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Living in Glenwyck Farms means balancing the quiet, rural-feeling canopy of{' '}
            <a href="/westlake" className={darkLink}>
              Westlake
            </a>{' '}
            with the practical realities of managing an acre-plus landscape along Kirkwood Branch. From morning walks
            along Glenwyck Trail and Glenwyck Farms Park to evening gatherings under uplighted oaks off Broken Bend
            Drive, Fair Oaks Drive, or River Oaks Drive, a well-tuned irrigation and drainage system keeps every section
            of the property healthy without wasting water or washing mulch into storm swales.
          </p>
          <p>
            Whether your estate needs a full{' '}
            <a href="/services/sprinkler-system-check-up" className={darkLink}>
              sprinkler system check-up
            </a>
            , targeted{' '}
            <a href="/services/sprinkler-repair" className={darkLink}>
              sprinkler repair
            </a>
            , subsurface{' '}
            <a href="/services/french-drains" className={darkLink}>
              French drains
            </a>{' '}
            for a perched Rader or Crosstell low spot, or{' '}
            <a href="/services/outdoor-lighting" className={darkLink}>
              low-voltage outdoor lighting
            </a>{' '}
            along circular drives and specimen trees, our licensed crew brings soil-specific diagnostics to every
            Glenwyck Farms visit. Explore our full{' '}
            <a href="/westlake" className={darkLink}>
              Westlake irrigation and drainage hub
            </a>{' '}
            or request an on-site walk-through anytime through our{' '}
            <a href="/contact" className={darkLink}>
              contact page
            </a>
            .
          </p>
        </>
      }
    />
  );
}
