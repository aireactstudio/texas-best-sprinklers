import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';

export default function StoneLakesPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Southlake"
      citySlug="southlake"
      neighborhoodName="Stone Lakes"
      canonicalUrl="https://sprinkleranddrains.com/southlake/stone-lakes"
      pageTitle="Stone Lakes Sprinkler Repair, Pond-Edge Drainage & Drip in Southlake, TX"
      metaDescription="Sprinkler repair, drip, and drainage for 1990s Stone Lakes homes on Stone Lakes Drive, Stratford Drive, Normandy Drive, and Lakeway Drive in Southlake, TX 76092. USDA Gasil, Crosstell, and Rader soils with the City twice-weekly schedule. Call (817) 304-7896."
      heroTitle="Stone Lakes Sprinkler Repair, Drip & Pond-Edge Drainage"
      heroDescription="A 1990s Southlake subdivision south of FM 1709 built around Stone Lakes Pond, with homes on Stone Lakes Drive, Stratford Drive, Normandy Drive, Lakeway Drive, and Waterford Drive. Sandy-loam topsoil over clay subsoil, pond-side grades, and aging irrigation all shape how these yards are watered and drained."
      introHeading="Irrigation and drainage for Stone Lakes lots around the neighborhood pond"
      intro={
        <>
          <p>
            Stone Lakes Subdivision is an addition to the City of Southlake in Tarrant County, ZIP 76092, directly south
            of West Southlake Boulevard (FM 1709). The association&apos;s{' '}
            <a
              href="https://www.hoa.texas.gov/sites/default/files/certificates/123431/243-525/mc/Official%20Management%20Certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              property owners&apos; association management certificate
            </a>
            , recorded in Tarrant County in August 2021, lists the final plat of Phase One on December 12, 1991, Phase
            Two on June 17, 1993, Phase Three on April 20, 1994, and Phase Four on October 3, 1995, plus Phase One plat
            revisions in 1993 and a Phase Four plat revision in September 2012. That puts most of the original irrigation
            systems in the range of two to three decades old, an age where valve diaphragms, rotor seals, and controller
            wiring commonly need attention.
          </p>
          <p>
            OpenStreetMap outlines Stone Lakes between FM 1709 on the north and neighboring subdivisions on the other
            sides: Timber Lake to the east, Monticello Estates and Southlake Hills to the south, and Park Place to the
            west. Inside the neighborhood, mapped streets include Stone Lakes Drive, Stratford Drive, Normandy Drive,
            Normandy Court, Lakeway Drive, Waterford Drive, Waterford Court, Sheffield Drive, Sheffield Court, Dover
            Place, Manor Place, Mayfair Place, Oxford Court, Cambridge Crossing, Dartmouth Drive, Brighton Court,
            Bristol Court, Canterbury Court, Chelsea Circle, Hampton Court, Melrose Court, Essex Court, Regent Court,
            Richmond Court, Wedgewood Court, Dowling Court, and Nottingham Circle. OpenStreetMap names the water body on
            the east side of the neighborhood Stone Lakes Pond, with Stone Lakes Dam mapped at its south end, and
            Stratford Drive runs along the pond&apos;s east side.
          </p>
          <p>
            USDA Soil Data Access point checks on these streets show sandy-loam surfaces, not the heavy clay surface
            often assumed for Southlake. Much of the west and southwest, including Brighton Court, Bristol Court,
            Dartmouth Drive, Cambridge Crossing, Canterbury Court, Dowling Court, Nottingham Circle, Mayfair Place,
            Wedgewood Court, Richmond Court, Waterford Drive, Melrose Court, Hampton Court, Chelsea Circle, and Normandy
            Court, maps as Gasil fine sandy loam, 1 to 3 percent slopes (map unit GfB): well drained, Hydrologic Group
            B, about 66 percent sand and 8 percent clay to 33 cm, then about 25 percent clay. The east side near the
            pond is different. Stratford Drive, Lakeway Drive, Normandy Drive, Oxford Court, and Waterford Court fall on
            Crosstell fine sandy loam, 3 to 8 percent slopes (CrD, Group D), where roughly 10 percent clay at the
            surface gives way to 48 to 51 percent clay below, above densic bedrock near 130 cm. Sheffield Drive maps as
            the gentler Crosstell unit (CrB, 1 to 3 percent slopes).
          </p>
          <p>
            Stone Lakes Drive, Dover Place, Regent Court, Sheffield Court, and Manor Place sit on Rader fine sandy loam,
            0 to 3 percent slopes (RaA, Group C). Rader keeps about 69 percent sand through the top 46 cm, moves to
            about 24 percent clay, and reaches about 42 percent clay with very slow permeability from about 69 cm down.
            The south end of Stratford Drive, near the dam side of the pond, maps as Pulexas fine sandy loam, frequently
            flooded (Ps, Group A), a deep sandy loam of about 70 percent sand. Watering follows the City of Southlake{' '}
            <a
              href="https://www.cityofsouthlake.com/3870/View-Watering-Restrictions"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              year-round watering schedule
            </a>
            : even-numbered addresses on Wednesday and Saturday, odd-numbered addresses on Thursday and Sunday, with
            automatic irrigation allowed only between 6:00 p.m. and 10:00 a.m. on the designated day. Texas Best
            Sprinklers, Drainage and Lighting serves Stone Lakes under Texas irrigator license LI22462; request a visit
            through our{' '}
            <a
              href="/contact"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              contact page
            </a>
            .
          </p>
        </>
      }
      highlights={[
        'Platted in phases from December 1991 through October 1995, with a Phase Four plat revision in 2012, so original valves, rotors, and controllers in Stone Lakes are now roughly 30 years old.',
        'USDA point checks show Gasil fine sandy loam (Group B) across much of the west and southwest, Crosstell fine sandy loam (Group D) with 48 to 51 percent clay subsoil on the east side near Stone Lakes Pond, and Rader fine sandy loam (Group C) along Stone Lakes Drive.',
        'Southlake allows automatic irrigation twice a week: even addresses Wednesday and Saturday, odd addresses Thursday and Sunday, only between 6:00 p.m. and 10:00 a.m.',
        'Lots sloping toward Stone Lakes Pond and the mapped dam need heads, arcs, and drainage planned so irrigation runoff and stormwater do not collect at the bottom of the grade or wash toward the shoreline.',
        'Southlake requires a permit for a new irrigation system, rain and freeze sensors under Ordinance 895-A, and a backflow test report before final inspection; ordinary repairs such as replacing a head do not need a permit.'
      ]}
      serviceFocus={[
        'Repair and replacement of aging 1990s rotors, spray heads, valves, and controllers, including zones that no longer reach head-to-head coverage.',
        'Controller programming for the Southlake even or odd days and the 6:00 p.m. to 10:00 a.m. window, with cycle-and-soak runtimes for clay subsoils.',
        'Drip conversion for foundation beds, shaded beds under mature trees, and narrow side yards.',
        'Pond-side and slope drainage: downspout routing, surface inlets, and drains that carry water away from foundations without discharging onto neighboring lots.',
        'Pressure checks and nozzle matching where mature tree roots, settled heads, or old mixed nozzles leave dry patches.',
        'Landscape lighting for front walks, mature trees, and back patios.'
      ]}
      localTips={[
        'Set the controller by address: even-numbered homes water Wednesday and Saturday, odd-numbered homes Thursday and Sunday, and only run automatic irrigation between 6:00 p.m. and 10:00 a.m.',
        'On Crosstell streets near the pond, such as Stratford Drive, Lakeway Drive, and Normandy Drive, clay begins just below a thin sandy top layer, so split turf runtimes into short cycles with soak breaks.',
        'On Gasil streets in the west and southwest, sandy topsoil drains well but dries faster; check moisture below the surface before increasing runtime.',
        'Rader soil along Stone Lakes Drive takes water readily at the top but slows sharply in the deeper clay, so watch for runoff late in a long cycle.',
        'Keep sprinkler spray and fertilizer runoff from washing directly toward Stone Lakes Pond, and aim heads so water stays on the lawn.',
        'Test rain and freeze sensors before winter. Southlake requires them on permitted irrigation systems, and a failed sensor can let zones run during freezing weather.'
      ]}
      trustCards={[
        {
          title: 'Experience with 1990s systems',
          description:
            'Stone Lakes was platted from 1991 to 1995. We diagnose older valves, rotors, wiring, and controllers and recommend repair or replacement based on what we find on site.'
        },
        {
          title: 'Soil-specific scheduling',
          description:
            'Gasil, Crosstell, Rader, and Pulexas soils each take water differently. We match precipitation rates and soak intervals to the soil mapped on your street.'
        },
        {
          title: 'Programmed to Southlake rules',
          description:
            'Controllers are set to the City twice-weekly even or odd schedule and the 6:00 p.m. to 10:00 a.m. automatic watering window.'
        },
        {
          title: 'Drainage around the pond and slopes',
          description:
            'We trace where roof and yard runoff goes, especially on lots that fall toward Stone Lakes Pond, and plan drainage that respects property lines and easements.'
        }
      ]}
      includeReviewSchema={false}
      reviews={[]}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a named Stone Lakes street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Stone Lakes street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Outdoor lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting at trees and walkways, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Gasil fine sandy loam across the west and southwest streets',
          description:
            'USDA maps Gasil fine sandy loam, 1 to 3 percent slopes (GfB), at Brighton Court, Bristol Court, Dartmouth Drive, Cambridge Crossing, Canterbury Court, Dowling Court, Nottingham Circle, Mayfair Place, Wedgewood Court, Richmond Court, Waterford Drive, Melrose Court, Hampton Court, Chelsea Circle, Essex Court, and Normandy Court. Gasil is well drained and in Hydrologic Group B. Its top 33 cm is about 66 percent sand and 8 percent clay, and the subsoil is about 25 percent clay. Water enters easily, but the sandy surface loses moisture faster between watering days. Even coverage and a deep, moderate soak usually work better here than simply lengthening runtime.'
        },
        {
          title: 'Crosstell fine sandy loam on the east side near Stone Lakes Pond',
          description:
            'Stratford Drive, Lakeway Drive, Normandy Drive, Oxford Court, and Waterford Court map as Crosstell fine sandy loam, 3 to 8 percent slopes (CrD), and Sheffield Drive as the 1 to 3 percent unit (CrB). Crosstell is moderately well drained and in Hydrologic Group D. The surface layer is about 68 percent sand and 10 percent clay, but the clay horizons below reach 48 to 51 percent clay, with densic bedrock mapped around 122 to 130 cm. On 3 to 8 percent slopes, water that cannot enter the clay subsoil runs downhill. Short cycles with soak breaks, check valves at low heads, and careful arc settings help keep runoff off sidewalks and lower yards.'
        },
        {
          title: 'Rader fine sandy loam along Stone Lakes Drive, Dover Place, and Manor Place',
          description:
            'Stone Lakes Drive, Dover Place, Regent Court, Sheffield Court, and Manor Place sit on Rader fine sandy loam, 0 to 3 percent slopes (RaA), which is moderately well drained and in Hydrologic Group C. The upper 46 cm is about 69 percent sand and 9.5 percent clay. From about 46 to 69 cm the clay content rises to about 24 percent, and from about 69 to 160 cm it reaches about 42 percent clay with very slow permeability. Early in a cycle the surface absorbs water well; later, the deep clay limits downward movement. Cycle-and-soak programming keeps the later part of each watering from becoming runoff.'
        },
        {
          title: 'Pulexas fine sandy loam near the south end of Stratford Drive',
          description:
            'A point near the south end of Stratford Drive, by the dam side of Stone Lakes Pond, returns Pulexas fine sandy loam, frequently flooded (Ps), in Hydrologic Group A. Pulexas is about 70 percent sand through the top 25 cm and stays near 70 percent sand and 13 percent clay down to about 173 cm, so it drains freely. The USDA "frequently flooded" label is a reminder that low ground near the pond and dam can see high water in heavy storms. Irrigation there should avoid adding water to already wet soil, and buried valves or wiring in low spots deserve a check after flooding.'
        },
        {
          title: 'Aging 1990s irrigation components',
          description:
            'With plats recorded from 1991 through 1995, many original systems have been through decades of clay movement, root growth, and repairs by different contractors. Common findings on systems of this age include rotors that no longer rotate or retract, mismatched nozzles added over the years, valves that weep after shutoff, and controllers with outdated schedules. Mature trees also shade parts of the lawn and compete with turf for water. We test each zone, compare precipitation across heads, and separate simple repairs from sections that need rerouting or new valves.'
        },
        {
          title: 'Drainage responsibilities and pond-side runoff',
          description:
            'The City of Southlake explains that the City maintains storm drains, public pipes, and drainage structures in streets, while property owners maintain drainage features on private property, including drainage easements and natural drainage paths. The City also notes that if an HOA owns a pond, channel, or other private drainage facility, the HOA is generally responsible for maintaining it. For a Stone Lakes homeowner, that means lot-level drainage such as downspouts, yard inlets, and grading is usually the owner\'s responsibility, while questions about the pond itself belong with the association. We plan yard drainage to move water to an appropriate outfall without sending it onto a neighbor\'s lot.'
        }
      ]}
      pricing={[
        {
          label: 'Sprinkler diagnostics and repair',
          range: 'Quoted on site after zone-by-zone pressure, valve, wiring, and coverage checks'
        },
        {
          label: 'Foundation and bed drip conversion',
          range: 'Quoted on site based on bed layout, valve access, filtration, and pressure regulation'
        },
        {
          label: 'Rotor, nozzle, controller, and sensor upgrades',
          range: 'Quoted on site after reviewing existing heads, pressure, and controller wiring'
        },
        {
          label: 'Yard drainage and downspout routing',
          range: 'Quoted on site based on slope, soil depth, easements, access, and outfall location'
        }
      ]}
      processSteps={[
        'Walk the Stone Lakes lot to note slope, pond-side grade, mature trees, beds, downspouts, and visible drainage easements',
        'Run every zone to check pressure, find worn rotors, mismatched nozzles, weeping valves, and wiring faults',
        'Compare the yard with the USDA soil mapped on the street and provide a written on-site estimate separating repairs from upgrades',
        'Complete repairs with matched nozzles, check valves on slopes, and tidy restoration of turf and beds',
        'Program the controller for the Southlake even or odd days within 6:00 p.m. to 10:00 a.m., test rain and freeze sensors, and review seasonal changes'
      ]}
      faqs={[
        {
          question: 'What are the watering days for Stone Lakes homes in Southlake?',
          answer:
            'Southlake follows a year-round, twice-per-week watering schedule. Even-numbered addresses can water on Wednesdays and Saturdays, and odd-numbered addresses can water on Thursdays and Sundays. Automatic irrigation is allowed only between 6:00 p.m. and 10:00 a.m. on the designated days, while watering with a hand-held hose is permitted outside those hours. The City says residents, businesses, and homeowners associations are required to follow the schedule.'
        },
        {
          question: 'What kind of soil is in Stone Lakes?',
          answer:
            'USDA Soil Data Access point checks on streets inside Stone Lakes return sandy-loam surfaces. Gasil fine sandy loam covers much of the west and southwest. Crosstell fine sandy loam, with 48 to 51 percent clay below the surface, is mapped on the east side near the pond, including Stratford Drive, Lakeway Drive, and Normandy Drive. Rader fine sandy loam is mapped along Stone Lakes Drive, Dover Place, and Manor Place, and Pulexas fine sandy loam appears near the south end of Stratford Drive. We adjust cycle length and soak time to the soil on each street.'
        },
        {
          question: 'Does Southlake require a permit for irrigation work?',
          answer:
            'The City of Southlake requires a permit before installation of a new irrigation system. The City\'s irrigation guidelines say ordinary repairs, such as replacing a head or a minor section of piping, must follow code but do not require a permit. Ordinance 895-A requires rain and freeze sensors, and before final inspection the permit holder submits a backflow test report, a signed walk-through checklist, and sealed as-built plans. Properties with a well or other alternative water source need added cross-connection protection such as an RPZ or air gap.'
        },
        {
          question: 'Who is responsible for drainage near Stone Lakes Pond?',
          answer:
            'Southlake states that property owners maintain drainage features on private property, including drainage easements, and that an HOA that owns a pond is generally responsible for maintaining it. For drainage on your own lot, such as downspouts, low spots, or grading, we can inspect the yard and propose a drainage route. Questions about the pond, dam, or common areas should go to the Stone Lakes association.'
        },
        {
          question: 'Why do older Stone Lakes sprinkler systems develop dry spots?',
          answer:
            'Dry spots often come from worn rotors that stop turning, nozzles replaced over the years with different flow rates, heads that have settled below grade or are blocked by grown-in turf and shrubs, and pressure loss from leaking valves. Shade and root competition from mature trees can also change how much water a section needs. A zone-by-zone test shows which cause applies before parts are replaced.'
        },
        {
          question: 'Can you help with runoff on lots that slope toward the pond?',
          answer:
            'Yes. On Crosstell slopes of 3 to 8 percent near the pond, we check whether runoff comes from irrigation, such as long cycles on clay subsoil or low heads draining after shutoff, or from stormwater and downspouts. Irrigation causes are handled with cycle-and-soak settings, check valves, and nozzle changes. Stormwater causes may need downspout extensions, yard inlets, or a drain routed to a suitable outfall.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Timber Lake',
          description: 'Sprinkler repair and drainage for Timber Lake, just east of Stone Lakes.',
          link: '/southlake/timber-lake'
        },
        {
          name: 'Myers Meadow',
          description: 'Sprinkler repair, drip, and drainage for Myers Meadow homes in Southlake.',
          link: '/southlake/myers-meadow'
        },
        {
          name: 'Timarron',
          description: 'Irrigation, drip, and drainage for Timarron homes on the Southlake schedule.',
          link: '/southlake/timarron'
        },
        {
          name: 'Carillon',
          description: 'Irrigation, drip, and drainage for gated Southlake lots around community lakes and mature trees.',
          link: '/southlake/carillon'
        },
        {
          name: 'Southlake Meadows',
          description: 'Sprinkler repair, drip conversion, and drainage planning for Southlake Meadows lots.',
          link: '/southlake/southlake-meadows'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Rotor, nozzle, valve, wiring, and controller repairs on older Southlake systems.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation, shaded-bed, and side-yard drip conversions.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Downspout routing, yard inlets, and drains for pond-side and sloped lots.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Southlake Watering Restrictions',
          url: 'https://www.cityofsouthlake.com/3870/View-Watering-Restrictions',
          description:
            'City of Southlake page with the year-round twice-weekly watering days and the 6:00 p.m. to 10:00 a.m. automatic irrigation window.'
        },
        {
          name: 'Southlake Irrigation Guidelines',
          url: 'https://www.cityofsouthlake.com/DocumentCenter/View/45655/Irrigation-Guidelines',
          description:
            'City Building Inspections guidelines for irrigation permits, rain and freeze sensors, backflow test reports, and final inspection.'
        },
        {
          name: 'Stone Lakes Association Certificate',
          url: 'https://www.hoa.texas.gov/sites/default/files/certificates/123431/243-525/mc/Official%20Management%20Certificate.pdf',
          description:
            'The 2021 management certificate for Stone Lakes Subdivision Homeowner\'s Association, listing the recorded plats and declarations.'
        },
        {
          name: 'Southlake Your Property and Drainage',
          url: 'https://www.cityofsouthlake.com/4369/Your-Property-and-Drainage',
          description:
            'City guidance on which drainage features the City maintains and which belong to property owners or HOAs.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Stone Lakes is in the{' '}
            <a
              href="/southlake"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              City of Southlake
            </a>
            , south of FM 1709, with{' '}
            <a
              href="/southlake/timber-lake"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Timber Lake
            </a>{' '}
            to the east. The neighborhood pond, Stone Lakes Pond, sits on the east side of the subdivision. Nearby
            Southlake neighborhoods with their own service pages include{' '}
            <a
              href="/southlake/myers-meadow"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Myers Meadow
            </a>
            ,{' '}
            <a
              href="/southlake/timarron"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Timarron
            </a>
            , and{' '}
            <a
              href="/southlake/carillon"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Carillon
            </a>
            . Lots are subject to the recorded covenants of the Stone Lakes Subdivision Homeowner&apos;s Association,
            Inc., so check association rules before changing visible landscape features.
          </p>
          <p>
            Outdoor watering follows the City{' '}
            <a
              href="https://www.cityofsouthlake.com/2776/Water-Smart-Outside"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Water Smart, Outside
            </a>{' '}
            schedule, and weekly advice from{' '}
            <a
              href="https://waterisawesome.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Water is Awesome
            </a>{' '}
            can help adjust runtimes after rain. For drainage questions, see the City&apos;s{' '}
            <a
              href="https://www.cityofsouthlake.com/4369/Your-Property-and-Drainage"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Your Property and Drainage
            </a>{' '}
            page. If your home needs{' '}
            <a
              href="/services/sprinkler-repair"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              sprinkler repair
            </a>
            ,{' '}
            <a
              href="/services/drip-irrigation"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              drip irrigation
            </a>
            , or{' '}
            <a
              href="/services/drainage-solutions"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              drainage work
            </a>
            , request a walk-through through our{' '}
            <a
              href="/contact"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              contact page
            </a>
            .
          </p>
        </>
      }
      ctaTitle="Schedule a Stone Lakes Irrigation or Drainage Walk-Through"
      ctaSubtitle="On-site checks for older sprinkler systems, drip conversions, and pond-side drainage in Southlake. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
