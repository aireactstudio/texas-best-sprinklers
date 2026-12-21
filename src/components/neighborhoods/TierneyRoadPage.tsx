import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';

const bodyLink =
  'font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4';
const darkLink =
  'font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4';

export default function TierneyRoadPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Arlington"
      citySlug="arlington"
      neighborhoodName="Tierney Road"
      canonicalUrl="https://sprinkleranddrains.com/arlington/tierney-road"
      pageTitle="Tierney Road Sprinkler Repair, Drip & Drainage | East Fort Worth & West Arlington, TX"
      metaDescription="Sprinkler repair, foundation drip, and hillside drainage along Tierney Road, Meadowbrook Drive, Jenson Road, and Watson Street on the East Fort Worth (76112) and West Arlington border. USDA Crosstell and Aledo-Bolar soil tuning, twice-weekly watering compliance. Call (817) 304-7896."
      heroTitle="Tierney Road Sprinkler Repair, Drip & Yard Drainage"
      heroDescription="Established residential lots along Tierney Road, South Tierney Road, Meadowbrook Drive, Jenson Road, and Watson Street sit on the East Fort Worth (76112)–West Arlington border where Crosstell claypan lots meet steep Aledo-Bolar limestone slopes. We fix aging systems, add foundation drip, and redirect hillside runoff."
      introHeading="Why Tierney Road lots face a sharp claypan-to-limestone soil transition"
      intro={
        <>
          <p>
            The Tierney Road corridor sits right on the East Fort Worth (76112) and West Arlington border, anchored by
            Tierney Road and South Tierney Road where they intersect the Meadowbrook Drive corridor just west of Loop
            820 and the Handley–West Arlington line. Residential blocks along Tierney Road, Tierney Court North, Tierney
            Court South, Jenson Road, Jenson Circle, Jenson Court, Malinda Lane North and South, Meadow Court, Watson
            Street, Watson Court, Queen Street, Queen Court, Spear Street, Junius Street, Barnett Street, Morris Avenue,
            Lambeth Lane, and Greenhill Circle feature mature mid-century homes, deep shade trees, and rolling terrain
            that climbs steeply toward the east. Because this corridor bridges East Fort Worth and West Arlington,
            homeowners frequently look for an irrigator who understands both the local topography and the exact city
            water utility governing their street address.
          </p>
          <p>
            USDA Soil Survey (SSURGO) point checks along Tierney Road explain why irrigation and yard drainage behave so
            differently here than on flat suburban subdivisions. From Tierney Court North down through central Tierney
            Road and South Tierney Road, USDA maps the Crosstell-Urban land complex, 1 to 5 percent slopes (map unit
            CuC, Hydrologic Group D)—roughly 55 percent Crosstell fine sandy loam over a dense, smectitic claypan
            subsoil paired with 30 percent impervious urban cover from roofs, driveways, and streets. Move just a few
            blocks east toward Meadowbrook Drive, Greenhill Circle, Lambeth Lane, and the ridge leading toward Loop 820
            and West Arlington, and the soil shifts abruptly to the Aledo-Bolar-Urban land complex, 3 to 20 percent
            slopes (map unit AuE)—40 percent urban land, 35 percent shallow, gravelly Aledo soil over limestone bedrock
            (Hydrologic Group D), and 20 percent Bolar calcareous loam (Hydrologic Group C).
          </p>
          <p>
            That side-by-side geology creates a double challenge for Tierney Road homeowners. On the elevated
            Aledo-Bolar slopes to the east, shallow rocky soil holds very little water, so sprinklers run off into the
            street within minutes if heads are not matched and cycled—while heavy rain sheets downhill rapidly toward
            lower streets. Down on the Crosstell-Urban land lots along Tierney Road, Jenson Road, and Watson Street,
            that downhill runoff hits five inches of sandy loam over dense claypan and stalls beside older pier-and-beam
            or slab foundations, narrow side yards, and settled walkways.
          </p>
          <p>
            Texas Best Sprinklers, Drainage and Lighting serves homeowners along Tierney Road and the surrounding West
            Arlington / East Fort Worth corridor under Texas licensed irrigator LI22462. We program controllers around
            each address’s actual municipal utility—whether{' '}
            <a
              href="https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/twice-per-week"
              target="_blank"
              rel="noopener noreferrer"
              className={bodyLink}
            >
              Fort Worth Water’s year-round twice-weekly SmartWatering rules
            </a>{' '}
            for 76112 Tierney Road addresses or{' '}
            <a
              href="https://www.arlingtontx.gov/City-Services/Water-Utilities/Water-Utilities/Water-Conservation"
              target="_blank"
              rel="noopener noreferrer"
              className={bodyLink}
            >
              Arlington Water Utilities conservation standards
            </a>{' '}
            just across the city line—and inspect every zone in person before quoting through our{' '}
            <a href="/contact" className={bodyLink}>
              contact page
            </a>
            .
          </p>
        </>
      }
      highlights={[
        'USDA soil-matched irrigation tuning for Tierney Road’s Crosstell-Urban land claypan (CuC) and the adjacent Aledo-Bolar limestone hillside (AuE) toward Meadowbrook Drive.',
        'Municipal utility accuracy for the East Fort Worth (76112)–West Arlington border: Fort Worth Water twice-weekly schedules (no 10 a.m.–6 p.m. watering, no Mondays) and Arlington conservation compliance.',
        'Older-system sprinkler diagnostics: tracing buried valve boxes, replacing leaking diaphragms and cracked thin-wall PVC, and leveling heads shifted by mature oak and hackberry roots.',
        'Hillside and side-yard drainage solutions—French drains, catch basins, channel drains, and solid-pipe downspout extensions that intercept downhill storm flow before it pools against foundations.',
        'Pressure-regulated, filtered drip irrigation retrofits for foundation shrub beds, narrow side yards, and shade-tree root zones where overhead spray wastes water onto concrete.',
        'Low-voltage walkway, driveway, and mature-tree lighting repairs and upgrades built to withstand North Texas soil movement and summer heat.'
      ]}
      serviceFocus={[
        'Targeted sprinkler repair for broken heads, low-pressure zones, weeping valves, damaged controller wiring, and mismatched spray/rotor nozzles along Tierney Road and nearby Meadowbrook streets.',
        'Cycle-and-soak controller programming and smart rain/freeze sensor installation so thin topsoil on Aledo-Bolar slopes and Crosstell claypan absorbs water instead of sheeting into gutters.',
        'Foundation-conscious yard drainage combining buried downspout routing, surface catch basins, and gravel-enveloped French drains for sloped and settled lots.',
        'Drip conversion upgrades that protect older brick and pier-and-beam perimeters with steady moisture while complying with Fort Worth and Arlington drip exemptions.',
        'Seasonal spring start-ups and pre-freeze winterization checks for exposed backflow preventers, vacuum breakers, and valve manifolds.'
      ]}
      localTips={[
        'Never run a single 20-to-30-minute spray cycle on Crosstell-Urban land (CuC) lots along Tierney Road or Jenson Road—break each zone into two or three short cycle-and-soak starts spaced 30 to 45 minutes apart so water penetrates without running down the curb.',
        'On sloped Aledo-Bolar (AuE) lots east toward Meadowbrook Drive and Greenhill Circle, install in-stem check valves on the lowest sprinkler heads so lateral pipes stop draining onto sidewalks after every cycle.',
        'Observe Fort Worth Water’s year-round schedule for 76112 Tierney Road addresses: no overhead watering between 10 a.m. and 6 p.m., no watering on Mondays or during rain, even addresses Wednesday & Saturday, and odd addresses Thursday & Sunday (nearby Arlington addresses follow the same 10 a.m.–6 p.m. restriction and twice-weekly guidance).',
        'Check foundation downspouts and side-yard swales after spring thunderstorms—30% to 40% urban impervious cover means neighboring roofs and drives send high-velocity sheet flow downhill quickly.',
        'Replace rigid risers along driveways and curbs on Watson Street, Queen Street, and Tierney Road with flexible swing joints so mowers and tires stop snapping underground fittings.',
        'Sign up for Tarrant Regional Water District’s Weekly Watering Advice (Water is Awesome) to scale back runtimes in spring and fall instead of leaving summer schedules locked in year-round.'
      ]}
      trustCards={[
        {
          title: 'Border-corridor utility accuracy',
          description:
            'We verify whether your parcel falls under Fort Worth Water (76112) or Arlington Water Utilities and program your controller to match your exact assigned watering days and hours.'
        },
        {
          title: 'Crosstell & Aledo-Bolar soil expertise',
          description:
            'We diagnose why rocky hillside yards dry out while claypan lots downslope stay muddy—matching nozzles, check valves, and soak windows to the actual soil under your lawn.'
        },
        {
          title: 'Root-safe repairs for established lots',
          description:
            'Mid-century trees along Tierney Road and Meadowbrook Drive shift older PVC and wiring. We trace faults electronically and repair cleanly without tearing up established turf.'
        },
        {
          title: 'Drainage built for sloped runoff',
          description:
            'Every French drain, catch basin, and downspout line is graded by elevation check so uphill stormwater exits cleanly instead of sitting beside your foundation.'
        }
      ]}
      includeReviewSchema={false}
      reviews={[]}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head replacement and coverage calibration on a Tarrant County lawn',
          caption: 'Sprinkler repair and matched-nozzle calibration — nearby DFW project photo'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Residential French drain and catch-basin installation along a sloped yard',
          caption: 'Subsurface French drain for sloped yard runoff — nearby DFW project photo'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Low-voltage walkway and tree uplighting on an established North Texas home',
          caption: 'Low-voltage pathway and tree lighting — nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Crosstell-Urban land complex (CuC) along Tierney Road, Jenson Road, and Watson Street',
          description:
            'USDA point checks along Tierney Road from Tierney Court North to South Tierney Road map Crosstell-Urban land complex, 1 to 5 percent slopes (55% Crosstell, 30% Urban land, Hydrologic Group D). The thin fine sandy loam topsoil sits directly over a dense smectitic claypan that restricts downward percolation. Combined with 30% impervious roofs and concrete, heavy rain or long sprinkler cycles quickly saturate the upper few inches and move laterally toward foundations, retaining walls, and low driveways. Short cycle-and-soak intervals and pressure-regulated spray bodies prevent runoff while keeping roots evenly hydrated.'
        },
        {
          title: 'Aledo-Bolar-Urban land complex (AuE) on slopes east toward Meadowbrook Drive',
          description:
            'Just east of Tierney Road toward Meadowbrook Drive, Greenhill Circle, Lambeth Lane, and the ridge toward West Arlington, USDA maps Aledo-Bolar-Urban land complex, 3 to 20 percent slopes (40% Urban land, 35% Aledo, 20% Bolar). Aledo is a shallow, gravelly calcareous soil over limestone bedrock (Hydrologic Group D) with very limited water-holding capacity. Slopes up to 20% shed both irrigation spray and storm rain fast. High-efficiency rotary nozzles paired with low-head check valves and multi-start watering cycles let sloped lawns absorb moisture instead of sending it down the street.'
        },
        {
          title: 'Downhill storm runoff hitting older foundations and settled side yards',
          description:
            'Because grades drop from the Aledo-Bolar ridge toward Crosstell lots along Tierney Road, Malinda Lane, and Morris Avenue, spring thunderstorms frequently push sheet flow across rear fences and into narrow side yards. Decades of soil settling around older slabs and pier-and-beam footings turn those side yards into shallow basins. Intercepting uphill water with swale catch basins, tying roof downspouts into solid SDR-35 pipe, and installing fabric-wrapped French drains keeps standing water away from the structure.'
        },
        {
          title: 'Aging irrigation valves, mixed head brands, and root-pinched PVC laterals',
          description:
            'Many homes in this established East Fort Worth–West Arlington pocket have irrigation systems pieced together over decades—mixing fixed brass sprays, modern rotors, and mismatched nozzles on the same valve. Tree roots from mature oaks, elms, and hackberries gradually crush thin-wall laterals and heave heads below turf grade. Auditing dynamic water pressure, replacing leaking diaphragms, and standardizing matched-precipitation nozzles restores even green coverage while cutting unnecessary water use.'
        },
        {
          title: 'Fort Worth Water vs. Arlington Water Utilities rules along the corridor',
          description:
            'Tierney Road itself lies in East Fort Worth (76112) under Fort Worth Water’s year-round twice-weekly SmartWatering ordinance: no sprinkler watering from 10 a.m. to 6 p.m., no watering on Mondays or during rain, even addresses Wednesday/Saturday, and odd addresses Thursday/Sunday, with drip irrigation allowed to protect foundations and trees. Homeowners just across the municipal boundary in West Arlington follow Arlington Water Utilities’ 10 a.m.–6 p.m. restriction and twice-weekly guidance. Confirming which utility serves your meter ensures your controller schedule stays compliant year-round.'
        },
        {
          title: 'Shade-to-sun turf splits and foundation drip conversions',
          description:
            'Mature street trees along Tierney Road, Spear Street, and Junius Street create heavy shade across front lawns while curb strips and west-facing beds bake in afternoon sun. Running one high-output spray zone across both zones either breeds fungal turf problems under the canopy or leaves the curb scorched. Separating bed zones onto filtered, pressure-regulated drip tubing and balancing turf nozzles by sun exposure keeps the entire lot consistent.'
        }
      ]}
      pricing={[
        {
          label: 'Sprinkler diagnostics, valve & line repair',
          range: 'Quoted on site after pressure check, wire/valve testing, and full zone walk-through'
        },
        {
          label: 'Smart controller, rain sensor & check-valve upgrades',
          range: 'Quoted on site based on zone count, slope elevation, and controller location'
        },
        {
          label: 'Foundation & shrub-bed drip conversion',
          range: 'Quoted on site after measuring bed layout, pressure regulation, and filtration needs'
        },
        {
          label: 'French drains, catch basins & downspout routing',
          range: 'Quoted on site following elevation survey, soil check, and daylight exit planning'
        },
        {
          label: 'Outdoor lighting repair & low-voltage installation',
          range: 'Quoted on site after transformer check, wiring inspection, and fixture count'
        }
      ]}
      processSteps={[
        'Inspect your Tierney Road or West Arlington property in person, confirming municipal utility rules, slope direction, and visible wet spots or dry turf arcs.',
        'Run every zone under load to measure dynamic pressure, uncover leaking valves or root-damaged pipes, and flag mismatched nozzles or missing check valves.',
        'Present a clear, itemized written quote—separating essential repairs or drainage fixes from optional drip or smart-controller upgrades—before work begins.',
        'Complete repairs with durable commercial-grade valves, pressure-regulated spray bodies, swing joints, and clean sod restoration.',
        'Set up soil-matched cycle-and-soak watering schedules for Crosstell or Aledo-Bolar zones and review seasonal adjustments with you before departure.'
      ]}
      faqs={[
        {
          question: 'Is Tierney Road under Fort Worth Water or Arlington Water Utilities watering rules?',
          answer:
            'Tierney Road in zip code 76112 is inside East Fort Worth and served by Fort Worth Water, which enforces year-round twice-weekly SmartWatering: no sprinkler use from 10 a.m. to 6 p.m., no watering on Mondays or during rain, even addresses Wednesday and Saturday, and odd addresses Thursday and Sunday. Nearby West Arlington addresses just east of the boundary follow Arlington Water Utilities’ 10 a.m.–6 p.m. restriction and twice-weekly guidance. Both allow drip irrigation for foundations and trees, and we verify your exact address during setup.'
        },
        {
          question: 'Why does water run down my driveway or sidewalk within five minutes of turning on the sprinklers?',
          answer:
            'Along Tierney Road and the hillside toward Meadowbrook Drive, two soil conditions cause fast runoff: Crosstell-Urban land has a dense claypan just inches below the surface, while the Aledo-Bolar slopes to the east have shallow rocky soil over limestone. Switching to lower-precipitation rotary nozzles, setting cycle-and-soak start times, and adding check valves on low heads lets water soak in instead of sheeting off.'
        },
        {
          question: 'Can you fix standing water in my side yard after heavy rain?',
          answer:
            'Yes. Side-yard puddling along Tierney Road, Jenson Road, and Watson Street usually stems from roof downspouts emptying into settled grade plus uphill runoff hitting the Crosstell claypan. We shoot elevations and combine solid-pipe downspout extensions, surface catch basins, and French drains routed to a clean daylight exit.'
        },
        {
          question: 'Is drip irrigation worth installing around older foundations along Tierney Road?',
          answer:
            'Yes. Converting foundation beds from high-pressure sprays to filtered, pressure-regulated drip delivers slow, even moisture directly to the soil around brick walls and pier-and-beam or slab footings without washing out mulch, staining siding, or wasting water to wind drift—and drip remains permitted for foundation protection under local watering rules.'
        },
        {
          question: 'Can you repair an older sprinkler system if I do not know where the valves are buried?',
          answer:
            'Yes. Many mid-century homes in East Fort Worth and West Arlington have valve boxes hidden beneath decades of turf or landscaping. We use electronic wire locators to pinpoint buried manifolds cleanly, repair or replace failing valves, and label zones clearly inside your controller.'
        },
        {
          question: 'Do you also serve nearby West Arlington neighborhoods like Interlochen and Pantego?',
          answer:
            'Yes. Our trucks regularly work across the entire East Fort Worth and West Arlington corridor—including Tierney Road, Meadowbrook, Interlochen, Pantego, Dalworthington Gardens, and Viridian—under Texas licensed irrigator LI22462.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Interlochen',
          description: 'Sprinkler repair, canal-fill drip tuning, and lakefront drainage just east in northwest Arlington.',
          link: '/arlington/interlochen'
        },
        {
          name: 'Pantego',
          description: 'Irrigation repair, Town of Pantego water-rule tuning, and drainage across sandy-loam and clay lots.',
          link: '/arlington/pantego'
        },
        {
          name: 'Dalworthington Gardens',
          description: 'Large-lot sprinkler diagnostics, drip conversions, and yard drainage in Dalworthington Gardens.',
          link: '/arlington/dalworthington-gardens'
        },
        {
          name: 'Viridian',
          description: 'Smart controller calibration, drip maintenance, and drainage support for Viridian homes in Arlington.',
          link: '/arlington/viridian'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Buried valve locating, root-damaged pipe repairs, check valves, and matched-nozzle tune-ups along Tierney Road.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drainage Solutions',
          description: 'French drains, catch basins, and downspout routing for Crosstell claypan side yards and Aledo-Bolar hillside runoff.',
          link: '/services/drainage-solutions'
        },
        {
          title: 'Drip Irrigation',
          description: 'Pressure-regulated, filtered drip conversions for foundation beds, narrow strips, and mature shade trees.',
          link: '/services/drip-irrigation'
        }
      ]}
      attractions={[
        {
          name: 'Fort Worth Water – Twice-a-Week SmartWatering',
          url: 'https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/twice-per-week',
          description:
            'Official year-round watering schedule and drip guidance governing East Fort Worth (76112) addresses along Tierney Road and Meadowbrook Drive.'
        },
        {
          name: 'City of Arlington Water Conservation',
          url: 'https://www.arlingtontx.gov/City-Services/Water-Utilities/Water-Utilities/Water-Conservation',
          description:
            'Municipal conservation programs, watering guidance, and TRWD free sprinkler evaluation details for nearby West Arlington residences.'
        },
        {
          name: 'Tarrant Regional Water District – Water is Awesome',
          url: 'https://waterisawesome.com/',
          description:
            'Weekly North Texas watering recommendations tuned to local weather, rainfall, and seasonal evapotranspiration.'
        },
        {
          name: 'Lake Arlington',
          url: 'https://www.arlingtontx.gov/City-Services/Water-Utilities',
          description:
            'Major regional reservoir and recreation area just south of the East Fort Worth–West Arlington border corridor.'
        },
        {
          name: 'Meadowbrook Corridor',
          url: 'https://www.fortworthtexas.gov/',
          description:
            'Established East Fort Worth residential corridor connecting Tierney Road east toward Handley, Loop 820, and West Arlington.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Homeowners along Tierney Road, Meadowbrook Drive, Jenson Road, and Watson Street enjoy the mature trees,
            rolling hills, and quick access linking East{' '}
            <a href="/fort-worth" className={darkLink}>
              Fort Worth
            </a>{' '}
            and West{' '}
            <a href="/arlington" className={darkLink}>
              Arlington
            </a>
            . Keeping those older yards green and dry requires irrigation and drainage work grounded in real local
            conditions—not a generic template—from Crosstell claypan cycle-and-soak settings to Aledo-Bolar slope check
            valves and solid-pipe downspout drainage.
          </p>
          <p>
            Whether you need prompt{' '}
            <a href="/services/sprinkler-repair" className={darkLink}>
              sprinkler repair
            </a>
            , a seasonal{' '}
            <a href="/services/sprinkler-system-check-up" className={darkLink}>
              sprinkler system check-up
            </a>
            , foundation{' '}
            <a href="/services/drip-irrigation" className={darkLink}>
              drip irrigation
            </a>
            , or subsurface{' '}
            <a href="/services/french-drains" className={darkLink}>
              French drains
            </a>{' '}
            to stop hillside storm runoff, our licensed crew serves the full{' '}
            <a href="/arlington" className={darkLink}>
              Arlington
            </a>{' '}
            and{' '}
            <a href="/fort-worth" className={darkLink}>
              Fort Worth
            </a>{' '}
            corridor. Reach out through our{' '}
            <a href="/contact" className={darkLink}>
              contact page
            </a>{' '}
            to schedule an on-site diagnostic walk-through.
          </p>
        </>
      }
    />
  );
}
