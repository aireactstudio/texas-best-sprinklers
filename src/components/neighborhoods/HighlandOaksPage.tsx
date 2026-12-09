import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';
import { curatedReviews } from '@/data/curated-reviews';

const kellerReview = curatedReviews.find((review) => review.location === 'Keller');
const southlakeReview = curatedReviews.find((review) => review.location === 'Southlake');
const colleyvilleReview = curatedReviews.find((review) => review.location === 'Colleyville');

const curatedReviewItems = [kellerReview, southlakeReview, colleyvilleReview]
  .filter((review): review is NonNullable<typeof review> => Boolean(review))
  .map((review) => ({
    reviewer: review.name,
    location: `${review.location}, TX`,
    date: review.time,
    quote: review.content,
    stars: review.stars
  }));

const bodyLink =
  'font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4';
const darkLink = 'font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4';

function Ext({ href, dark = false, children }: { href: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={dark ? darkLink : bodyLink}>
      {children}
    </a>
  );
}

function Int({ href, dark = false, children }: { href: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <a href={href} className={dark ? darkLink : bodyLink}>
      {children}
    </a>
  );
}

export default function HighlandOaksPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Keller"
      citySlug="keller"
      neighborhoodName="Highland Oaks"
      canonicalUrl="https://sprinkleranddrains.com/keller/highland-oaks"
      pageTitle="Highland Oaks Sprinkler Repair & Drainage in Keller, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Highland Oaks Addition homes in Keller, TX 76248, on Highland Oaks Drive, Holly Ridge Court, Magnolia Court, and Heather Lane. Licensed irrigator LI22462. Call (817) 304-7896."
      heroTitle="Highland Oaks Sprinkler Repair & Drainage"
      heroDescription="Highland Oaks Addition is a City of Keller subdivision in ZIP 76248, built out in the 1990s on Highland Oaks Drive, Holly Ridge Court, Magnolia Court, Heather Lane, and Willow Court. Every lot we checked sits on Crosstell fine sandy loam, a thin sandy cap over slowly permeable clay. Controllers follow Keller's Wednesday/Saturday and Thursday/Sunday watering days."
      introHeading="Quarter-acre to third-acre lots from 1991 to 1998, all on the same thin-sand-over-clay soil"
      intro={
        <>
          <p>
            Highland Oaks Addition is the subdivision name on the{' '}
            <Ext href="https://www.tad.org/search-results?query=HIGHLAND%20OAKS%20ADDITION&searchType=SubdivisionName">
              Tarrant Appraisal District
            </Ext>{' '}
            accounts for these lots. The accounts we read use neighborhood code 3K340K and list the City of Keller, Keller
            ISD, Tarrant County, Tarrant County College, and the Tarrant County Hospital District as taxing
            jurisdictions. The streets on the appraisal search results are Highland Oaks Drive, Holly Ridge Court,
            Magnolia Court, Heather Lane, and Willow Court. OpenStreetMap, searched through Nominatim, places all five in the
            Highland Oaks neighborhood of Keller, ZIP 76248, and it also places Cat Mountain Trail, Sweetgum Circle, and Snow
            Mountain Circle there. Those three show up beside Highland Oaks Drive and Holly Ridge in a public-records
            roll-up of the wider neighborhood, but they were not on the appraisal accounts we pulled, so this page treats
            them as nearby streets and not as sampled addresses. The neighborhood sits north of North Tarrant Parkway and
            east of Rufe Snow Drive, which is how local real estate guides describe it.
          </p>
          <p>
            We read fourteen appraisal accounts across Blocks 10, 16, 17, and 18 on the day we wrote this page, December 9,
            2026. The homes on those accounts were built from 1991 through 1998. Year built by address: 1524 Highland Oaks
            Drive, 1991; 1518 Highland Oaks Drive, 1992; 1500, 1502, and 1532 Highland Oaks Drive, 1994, along with
            802 Willow Court and 809 and 811 Heather Lane; 1410 and 1420 Highland Oaks Drive, 802 and 813 Holly Ridge Court,
            1995; 802 Magnolia Court, 1997; and 809 Magnolia Court, 1998. Living area on those accounts runs from about 2,013
            to about 3,368 square feet. Land area runs from about 0.27 acre to about 0.38 acre, or roughly 11,900 to 16,600
            square feet. The appraisal data marks a pool on seven of the fourteen. Those are the facts that change an
            irrigation plan here: a lot of that size usually needs more zones to cover, and a pool deck, an equipment pad, and a
            fence line each take spray away from the lawn.
          </p>
          <p>
            Deed histories on those accounts name a mix of company owners, including Zellex Inc at several lots in 1994,
            Mastermark Homes at Heather Lane, Amberwood Homes and Timeless Elegance at Highland Oaks Drive, GRB Construction at
            Holly Ridge Court, and M &amp; J Construction at Magnolia Court. We read those as evidence that the addition was
            built out lot by lot by several builders over about eight years, not as a statement about who installed any
            particular sprinkler system. That matters in the field. Zone layouts, valve brands, pipe sizes, and controller
            locations are not the same from one cul-de-sac to the next, so a neighbor&apos;s repair history is a hint and
            not a diagnosis. The wider neighborhood is older still. A public-records summary of the appraisal roll for the
            whole Highland Oaks neighborhood counts 395 homes, 206 of them from the 1980s, 164 from the 1990s, and 24 from the
            2010s, with none of the 395 mapped lots in a FEMA high-risk flood zone. If your house is not on one of the streets
            above, confirm its plat and year built before assuming the notes on this page apply.
          </p>
          <p>
            Texas Best Sprinklers, Drainage and Lighting services Highland Oaks as part of our{' '}
            <Int href="/keller">Keller sprinkler and drainage work</Int>. We are a licensed irrigator (LI22462). We do not
            claim a count of jobs on Highland Oaks Drive or in any court in the addition. We walk each zone, test pressure and
            coverage, and quote through <Int href="/contact">our contact page</Int>. The nearest Keller neighborhood pages on
            this site are{' '}
            <Int href="/keller/hidden-lakes">Hidden Lakes</Int>, <Int href="/keller/marshall-ridge">Marshall Ridge</Int>,{' '}
            <Int href="/keller/ridgewood">Ridgewood Estates</Int>, and <Int href="/keller/oakmont">Oakmont Hills</Int>.
            Those are different plats with different soils and lot sizes, and we keep their notes on their own pages.
          </p>
        </>
      }
      highlights={[
        'Highland Oaks Addition is a single-family subdivision in the City of Keller, ZIP 76248, in Keller ISD. Sampled appraisal accounts use neighborhood code 3K340K and sit on Highland Oaks Drive, Holly Ridge Court, Magnolia Court, Heather Lane, and Willow Court. The wider neighborhood also includes Cat Mountain Trail, Sweetgum Circle, and Snow Mountain Circle.',
        'Sampled homes were built from 1991 to 1998. Living area is about 2,013 to 3,368 square feet, and land area is about 0.27 to 0.38 acre. A pool is marked on seven of the fourteen accounts we read. That is a sample from the appraisal roll, not a survey of every lot.',
        'The City of Keller soil map layer returned Crosstell fine sandy loam, 1 to 3 percent slopes, at all fourteen sampled lot coordinates. The USDA official series description calls Crosstell deep, moderately well drained, and very slowly permeable, with a thin fine sandy loam surface over clay.',
        'Keller publishes a year-round twice-weekly schedule. Even-numbered residential addresses water Wednesday and Saturday. Odd-numbered residential addresses water Thursday and Sunday. There is no Monday watering, and the city keeps its 10 a.m. to 6 p.m. restriction in effect on allowed days.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, leaking valves, buried nozzles, and dry bands on 1990s laterals along Highland Oaks Drive, Holly Ridge Court, Magnolia Court, Heather Lane, and Willow Court.',
        'Zone-by-zone diagnosis on third-of-an-acre lots, including which zones were added or rerouted after the original install for a pool, a patio, or a fence line.',
        'Controller programming, rain and freeze sensors, and cycle-and-soak runtimes that match the even or odd Keller watering days for the house number.',
        'Drip conversion at foundation beds, shrub rings, and tree wells so Crosstell clay is kept evenly moist next to slabs without spray hitting brick, mulch, or a pool deck.',
        'Drainage planning for side-yard lows, downspout discharge, and fence-line pooling, with attention to the utility and drainage easements the covenants say owners must keep clear and mowed.'
      ]}
      localTips={[
        'Use the last digit of the street number, not the neighbor\'s habit. Even addresses water Wednesday and Saturday. Odd addresses water Thursday and Sunday. Monday is off, and automatic sprinklers stay off from 10 a.m. to 6 p.m.',
        'Keller bans operating a system with a broken head, including a head out of adjustment that sprays a street or a head that mists from high pressure. On Highland Oaks Drive, a head throwing at the curb is a repair, not a reason to run longer.',
        'Split long runtimes into two or three short cycles. Crosstell has a sandy surface only a few inches thick over clay that takes water very slowly, so one long pass runs off to the street or a low corner before the clay has absorbed it.',
        'Check zones near pool decks, equipment pads, and fences after every mowing season. Those heads tilt first, and spray on a deck or a fence panel shows up as staining and rot long before the lawn complains.',
        'Keep drainage easements clear. The Highland Oaks covenant supplement says owners agree to mow and maintain any easement crossing their lot, and it bars plantings or materials that change the direction of flow in drainage channels.',
        'Before you call, note which zones fail, where water stands after rain, and what the controller says. Photos of dry strips and wet corners let us bring the right valves and nozzles on the first visit.'
      ]}
      trustCards={[
        {
          title: 'One soil, many lot layouts',
          description:
            'Every sampled Highland Oaks lot maps to Crosstell fine sandy loam, 1 to 3 percent slopes. The soil is consistent. The lots are not. Pools, patios, and 1990s additions change which zones need short cycles and which need drip.'
        },
        {
          title: 'Keller days, not a ZIP guess',
          description:
            'These accounts are in the City of Keller and Keller ISD. Even houses water Wednesday and Saturday, odd houses Thursday and Sunday, and Monday is always off. We program controllers to the house number.'
        },
        {
          title: 'Covenants and curb appeal',
          description:
            'The Highland Oaks covenant supplement asks owners to keep attractive ground cover or grass on yards visible from the street and to edge the curb. Even coverage and no overspray onto the sidewalk are how a system supports that.'
        },
        {
          title: 'Drip at foundations',
          description:
            'Crosstell clay shrinks and swells with moisture. Drip or a soaker line at the foundation keeps the soil around a slab from swinging between soaked and cracked without running spray onto brick.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head and nozzle repair on a North Texas residential lawn',
          caption: 'Head and nozzle repair, nearby DFW project photo, not a named Highland Oaks address'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage installation from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a Highland Oaks easement'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Landscape lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting, nearby DFW project photo'
        }
      ]}
      caseStudy={{
        heading: 'Featured work for homes like these in Highland Oaks',
        title: 'A 1990s controller still runs one long cycle while the pool side of the lot stays wet',
        image: '/assets/images/optimized/Irrigation-Repair.png',
        imageAlt: 'Irrigation diagnostic and repair work on a North Texas residential system',
        locationNote:
          'Composite of typical Keller and nearby DFW service. Not a named Highland Oaks address, and not work in a drainage easement.',
        body: 'A common call on a Highland Oaks lot built in the mid-1990s looks like this: the controller was set years ago to a single early-morning run on a day that no longer matches the Keller even or odd schedule, a front zone throws onto the curb, and a back zone that was extended when the pool went in keeps the deck wet while a shaded strip along the fence browns. The sandy surface of Crosstell drains fast for the first few inches and then stops at clay, so a long run looks like drought in the sand and flooding at the clay line at the same time. We map which zones the owner actually controls, check pressure at the valve and at the head, rebalance nozzles so spray stays on turf, split the runtime into short cycles that fit the city days, and move foundation and shrub beds onto drip where that makes sense. If a low corner needs a drainage fix, we describe the grade and the easement first and quote the scope after the walk. Final scope comes from the walk, not from this example.'
      }}
      considerations={[
        {
          title: 'Crosstell fine sandy loam on every sampled lot',
          description:
            'The City of Keller soil map layer returned Crosstell fine sandy loam, 1 to 3 percent slopes, at all fourteen coordinates we checked. The USDA official series description calls Crosstell deep, moderately well drained, and very slowly permeable, formed in clayey residuum over claystone, with a fine sandy loam surface only about 4 to 10 inches thick over clay that is described as very hard when dry with many cracks. In practice the sand takes water quickly and the clay below it does not. Short repeat cycles let the surface drain into the clay instead of sheeting toward the street.'
        },
        {
          title: 'Third-acre lots, pools, and added zones',
          description:
            'Sampled land area is about 0.27 to 0.38 acre, and the appraisal data marks a pool on seven of fourteen accounts. A pool, a patio, or a replaced fence changes where spray can land. Zones that were extended or capped during those projects are a frequent source of low pressure, dry strips, and leaks at old splices. We trace the piping we can see and test each zone instead of assuming the original layout.'
        },
        {
          title: '1991 to 1998 systems, now decades old',
          description:
            'Sampled homes were built from 1991 through 1998, so any original irrigation system is roughly 28 to 35 years old. Valves, solenoids, wiring, and controllers wear out on a different clock than the lawn. Heads that have sunk below the turf line, risers that have cracked in the clay, and valve boxes that are buried or cracked are all common findings on systems that age. A repair-first approach is usually more useful than a full replacement.'
        },
        {
          title: 'Easements, covenants, and what the HOA asks of a lot',
          description:
            'The Highland Oaks covenant supplement we read reserves utility and drainage easements, asks owners to mow and keep easements neat, and bars plantings or materials that change the direction of flow in a drainage channel. It also asks owners to keep an attractive ground cover or grass on yards visible from the street. We do not give legal advice and we do not interpret your deed. Check the current documents and the plat for your lot, and tell us where an easement runs before we plan a drainage change.'
        },
        {
          title: 'Keller restrictions and the drought stage',
          description:
            'Keller maintains the twice-weekly schedule year-round, bans irrigating during precipitation or at or below 32 degrees Fahrenheit, and bans water running down the street or onto impervious surfaces. The city ties extra restrictions to drought stages set by the Tarrant Regional Water District. At Stage 2, sprinkler watering drops to once per week. Check the city page for the current stage before you change a controller, and expect us to program the controller to whatever stage is in effect.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Highland Oaks site assessment, including which zones face the street, a pool deck, a fence line, or an easement',
        'Pressure, flow, and runtime diagnosis, plus a check that the controller matches the Keller even or odd day for the house number',
        'Repair and upgrade recommendations that fit the city watering rules and the covenant expectations for front yards',
        'Implementation, cleanup, and zone testing so spray stays off the curb, the sidewalk, and the pool deck',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which streets and years does this Highland Oaks page cover?',
          answer:
            'It covers Highland Oaks Addition in the City of Keller, ZIP 76248. The Tarrant Appraisal District accounts we read are on Highland Oaks Drive, Holly Ridge Court, Magnolia Court, Heather Lane, and Willow Court, and the homes on them were built from 1991 through 1998. OpenStreetMap also places Cat Mountain Trail, Sweetgum Circle, and Snow Mountain Circle in the Highland Oaks neighborhood. Public-records summaries of the wider neighborhood include older 1980s homes. If your street is not on this list, send us the address and we will check the plat.'
        },
        {
          question: 'Which Keller watering days apply on Highland Oaks Drive or Holly Ridge Court?',
          answer:
            'Highland Oaks is inside the City of Keller. Residential addresses ending in an even number may water on Wednesdays and Saturdays. Residential addresses ending in an odd number may water on Thursdays and Sundays. There is no watering on Mondays, and the 10 a.m. to 6 p.m. restriction stays in effect on allowed days. Keller also prohibits running a system with a broken head, letting water run down the street, and irrigating during precipitation or at or below 32 degrees Fahrenheit. Confirm the current drought stage on the city page before you change a controller.'
        },
        {
          question: 'Why does water run off or pool even when the soil is sandy loam?',
          answer:
            'The surface of Crosstell fine sandy loam is only a few inches thick. Below it is clay that the USDA describes as very slowly permeable. The sandy layer fills quickly, and then water either runs along the surface or sits on top of the clay. That is why short, repeated cycles work better than a single long cycle, and why a low corner or a fence line can stay wet while the middle of the yard looks dry.'
        },
        {
          question: 'Can you repair an original 1990s sprinkler system, or does it need to be replaced?',
          answer:
            'Most of the time we diagnose and repair it. We test each zone for pressure and coverage, replace failed heads, solenoids, and valves, correct wiring faults, and reprogram the controller. If a main line or manifold is failing, we tell you what we found and describe the replacement scope before any work starts. A full replacement is a decision for the owner, not an automatic recommendation.'
        },
        {
          question: 'Does the Highland Oaks HOA affect sprinkler or drainage work?',
          answer:
            'The covenant supplement we read asks owners to keep an attractive ground cover or grass on yards visible from the street, reserves utility and drainage easements, and bars plantings or materials that change the direction of flow in a drainage channel. Review the current documents on the association site before you plan visible changes, and check with the board if you are unsure. Sprinkler repairs inside your own lot usually do not change the look of the yard, but drainage regrading or a new fence line is more likely to need approval.'
        },
        {
          question: 'What do repairs, drip, and drainage typically cost here?',
          answer:
            'Neighborhood pages on this site use these typical planning ranges: irrigation repair $180–$500, drip conversion or expansion $400–$1,400, and drainage planning and install $1,900–$7,500. Lot size, pipe condition, pool decks, tree roots, and grade change the price. An on-site quote is required. These figures are planning ranges, not a bid, and they are not a count of work in Highland Oaks.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Oakmont Hills',
          description:
            'Early-2000s custom lots in ZIP 76262 with Crosstell and Gasil soils, association ponds, and a walking trail.',
          link: '/keller/oakmont'
        },
        {
          name: 'Ridgewood Estates',
          description: 'Late-1990s lots in south Keller, ZIP 76248, on Overlook Ridge Drive, Fall Creek Trail, and Eagle Pass.',
          link: '/keller/ridgewood'
        },
        {
          name: 'Hidden Lakes',
          description: 'Irrigation balancing and drainage support for larger Keller lots with mature landscaping.',
          link: '/keller/hidden-lakes'
        },
        {
          name: 'Keller',
          description: 'City hub for sprinkler repair, drip, drainage, and the other Keller neighborhoods we publish.',
          link: '/keller'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair in Keller',
          description: 'Broken heads, valve leaks, dry spots, and controllers that no longer match Keller watering days.',
          link: '/keller/sprinkler-repair-services-in-keller-tx'
        },
        {
          title: 'Irrigation Repair in Keller',
          description: 'System-level diagnostics for aging valves, wiring faults, pressure problems, and zone control.',
          link: '/keller/irrigation-repair-services-in-keller-tx'
        },
        {
          title: 'Yard Drainage Systems',
          description: 'Planning for side-yard lows, downspout discharge, and runoff off clay-subsoil lots.',
          link: '/services/yard-drainage-systems'
        }
      ]}
      attractions={[
        {
          name: 'Highland Oaks HOA',
          url: 'https://highlandoakshoa.com/',
          description:
            'The association website, with the board contact form and the downloadable covenant documents. Check it for the current rules on exterior changes and easements.'
        },
        {
          name: 'Highland Oaks Addition on TAD',
          url: 'https://www.tad.org/search-results?query=HIGHLAND%20OAKS%20ADDITION&searchType=SubdivisionName',
          description:
            'Tarrant Appraisal District search for Highland Oaks Addition, with legal descriptions, year built, living area, and land area for each account.'
        },
        {
          name: 'Keller water restrictions',
          url: 'https://www.cityofkeller.com/services/public-works/environmental-services/water-restrictions',
          description:
            'The city twice-weekly schedule, the 10 a.m. to 6 p.m. restriction, the broken-head rule, and the drought stages.'
        },
        {
          name: 'Crosstell soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CROSSTELL.html',
          description:
            'USDA official series description for Crosstell, the map unit under every Highland Oaks lot we sampled.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Highland Oaks Addition is in the{' '}
            <Ext dark href="https://www.cityofkeller.com/">
              City of Keller
            </Ext>{' '}
            and is taxed by{' '}
            <Ext dark href="https://www.kellerisd.net/">
              Keller ISD
            </Ext>
            , as the Tarrant Appraisal District accounts show. Neighborhood guides list Shady Grove Elementary and Keller High
            School for the area. Attendance zones change, so confirm the campus for a specific address with the district. The
            neighborhood association publishes its board contact and covenant documents at{' '}
            <Ext dark href="https://highlandoakshoa.com/">
              highlandoakshoa.com
            </Ext>
            . For parks and trails, use the city{' '}
            <Ext dark href="https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/keller-parks-and-open-space">
              parks directory
            </Ext>
            .
          </p>
          <p>
            Outdoor watering follows Keller&apos;s current notice, including the ban on broken heads and on water running
            into the street. Our <Int dark href="/keller/sprinkler-repair-services-in-keller-tx">Keller sprinkler repair</Int>{' '}
            and <Int dark href="/keller/irrigation-repair-services-in-keller-tx">Keller irrigation repair</Int> pages cover the
            citywide version of this work, and <Int dark href="/services/yard-drainage-systems">yard drainage systems</Int>{' '}
            cover downspouts and low side yards. For a different Keller plat, see{' '}
            <Int dark href="/keller/oakmont">Oakmont Hills</Int>, <Int dark href="/keller/ridgewood">Ridgewood Estates</Int>,
            or the <Int dark href="/keller">Keller hub</Int>. Soil context for Highland Oaks is the USDA{' '}
            <Ext dark href="https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CROSSTELL.html">
              Crosstell
            </Ext>{' '}
            series. New or altered systems should be designed by a licensed irrigator. Call (817) 304-7896.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Highland Oaks?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
