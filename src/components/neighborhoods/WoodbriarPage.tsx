import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';
import { curatedReviews } from '@/data/curated-reviews';

const colleyvilleReview = curatedReviews.find((review) => review.location === 'Colleyville');
const southlakeReview = curatedReviews.find((review) => review.location === 'Southlake');
const kellerReview = curatedReviews.find((review) => review.location === 'Keller');

const curatedReviewItems = [colleyvilleReview, southlakeReview, kellerReview]
  .filter((review): review is NonNullable<typeof review> => Boolean(review))
  .map((review) => ({
    reviewer: review.name,
    location: `${review.location}, TX`,
    date: review.time,
    quote: review.content,
    stars: review.stars
  }));

export default function WoodbriarPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Colleyville"
      citySlug="colleyville"
      neighborhoodName="Woodbriar"
      canonicalUrl="https://sprinkleranddrains.com/colleyville/woodbriar"
      pageTitle="Woodbriar Sprinkler Repair & Drainage in Colleyville, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Woodbriar Estates homes in Colleyville, TX 76034, on Greenbriar Lane, Oakbriar Lane, Sweetbriar Lane, Briarhaven Lane, and Woodbriar Lane. Licensed irrigator LI22462. Call (817) 304-7896."
      heroTitle="Woodbriar Sprinkler Repair & Drainage"
      heroDescription="Woodbriar Estates Addition is a single-family neighborhood in Colleyville, ZIP 76034, with 1970s homes in Hurst-Euless-Bedford ISD. Rader, Crosstell, and Gasil map units sit on the same plat, so one runtime does not fit every zone. Woodbriar Park, at 301 W. Greenbriar Drive, has a trail and a playground that spray has to miss."
      introHeading="1970s lots on Rader, Crosstell, and Gasil, with a city park on Greenbriar Drive"
      intro={
        <>
          <p>
            Woodbriar Estates Addition is the subdivision name on the{' '}
            <a
              href="https://www.tad.org/search-results?query=WOODBRIAR%20ESTATES%20ADDITION&searchType=SubdivisionName"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Tarrant Appraisal District
            </a>{' '}
            roll for this part of Colleyville (neighborhood code 3X010K). Sampled single-family accounts are in the City of
            Colleyville and Hurst-Euless-Bedford ISD, ZIP 76034. That school district is the jurisdiction printed on the
            accounts. It is not Grapevine-Colleyville ISD. Streets in the sample are Greenbriar Lane, Oakbriar Lane,
            Sweetbriar Lane, Briarhaven Lane, and Woodbriar Lane. The same subdivision search also returns Rosebriar Lane.
            This page does not claim that list is every street in the plat.
          </p>
          <p>
            Those accounts are not one house size. Year-built dates on the sample include 1973 at 3700 Oakbriar Lane, 1975
            at 3709 Briarhaven Lane, 1976 at 3704 Sweetbriar Lane, 1977 at 521 Woodbriar Lane, 1978 at 3700 Sweetbriar Lane
            and 100 Greenbriar Lane, and 1979 at 304 and 400 Greenbriar Lane. Living area on that sample runs from about
            2,404 square feet to about 3,799 square feet. Land area runs from about 0.31 acre to about 0.79 acre. The
            district marks a pool on some of those accounts, including 3700 Oakbriar Lane and 400 Greenbriar Lane, and not
            on others. Legal descriptions in the sample run from Block 1 to Block 7. The layouts in the ground are not one
            production plan from a single year.
          </p>
          <p>
            <a
              href="https://www.colleyville.com/Facilities/Facility/Details/Woodbriar-Park-19"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Woodbriar Park
            </a>{' '}
            is the city neighborhood park at 301 W. Greenbriar Drive, Colleyville, TX 76034. The city describes open play
            space, a playground, and a trail, and says the park does not have restrooms. Listed hours are 6 a.m. to 10 p.m.
            every day. The park address is Greenbriar Drive. The sampled homes are on Greenbriar Lane and the other
            streets above. A lot that actually touches the trail is a site check, not something this page assumes for
            every address. Heads that do face the trail, a sidewalk, or a drive have to stay on the lawn. Texas Best
            Sprinklers, Drainage and Lighting services Woodbriar as part of our Colleyville work. We are a licensed
            irrigator (LI22462). We do not claim a count of jobs here. We walk each zone and quote through{' '}
            <a href="/contact" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              /contact
            </a>
            .
          </p>
        </>
      }
      highlights={[
        'Woodbriar Estates Addition is a single-family subdivision in Colleyville, ZIP 76034, per Tarrant Appraisal District records (neighborhood code 3X010K). Sampled homes are in Hurst-Euless-Bedford ISD, on Greenbriar Lane, Oakbriar Lane, Sweetbriar Lane, Briarhaven Lane, and Woodbriar Lane.',
        'Sampled year-built dates run from 1973 to 1979. Lot area on those accounts is about 0.31 to 0.79 acre. A pool is marked on some accounts and not on others. Rosebriar Lane also appears on the subdivision search.',
        'Woodbriar Park, at 301 W. Greenbriar Drive, is a city neighborhood park with open play space, a playground, and a trail, and no restrooms. Hours are 6 a.m. to 10 p.m. Park-edge spray has to stay on the lawn.',
        'Soil map units at sampled points are Rader-Urban land complex on 0 to 3 percent slopes, Crosstell-Urban land complex on 1 to 5 percent slopes, and Gasil-Urban land complex on 1 to 8 percent slopes. Those three soils do not take water the same way. Confirm the current Colleyville watering notice before changing a controller.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, leaking valves, sunken nozzles, and dry bands on 1970s laterals.',
        'Separate runtimes for Rader, Crosstell, and Gasil map units, including arc and nozzle changes so spray stays off walks, drives, and the Woodbriar Park edge.',
        'Drip conversion at foundation beds, tree rings, and planting beds that face a sidewalk, a pool deck, or the park trail.',
        'Controller programming, rain and freeze sensors, and cycle-and-soak windows matched to the current city watering notice.',
        'Drainage planning for side-yard lows, downspouts, and water that perches on Rader or Crosstell clay and runs toward a neighboring lot or the park trail.'
      ]}
      localTips={[
        'Do not copy a neighbor\'s runtime across the street. A Woodbriar Lane point maps as Gasil-Urban land. Sweetbriar Lane and the west end of Greenbriar Lane map as Crosstell-Urban land. Oakbriar Lane, Briarhaven Lane, and 400 Greenbriar Lane map as Rader-Urban land. They need different cycles.',
        'On Rader, the sandy surface takes water and then a very slowly permeable clay layer perches it. A long single cycle puddles. Split the runtime and let it soak.',
        'Keep spray off between the hours the current notice bans. Colleyville\'s utility billing page tells residents to water about one or two times a week and to avoid 10 a.m. to 6 p.m. Stage 1 even/odd days apply only while that stage is actually posted.',
        'After mowing, check heads closest to the sidewalk and any frontage on the Woodbriar Park trail. Those are the first to tilt.',
        'New irrigation in Colleyville needs a licensed irrigator, a city permit, and sealed plans. A controller replacement on an automatic system needs a rain shutoff. Strips under 48 inches in width or length that touch hardscape on two sides are not a place for spray.'
      ]}
      trustCards={[
        {
          title: 'Three soils, three schedules',
          description:
            'Gasil takes water through a sandy surface. Rader perches it on a deep clay layer. Crosstell sheds it off tight clay. We zone and program them separately instead of using one neighborhood runtime.'
        },
        {
          title: 'Spray stays off the park',
          description:
            'Woodbriar Park is at 301 W. Greenbriar Drive and has a trail and a playground. Heads on a lot that faces that edge need short throw so water stays on the lawn.'
        },
        {
          title: 'Drip where beds meet the house',
          description:
            'Foundation beds and tree rings do better on drip than on spray that soaks the foundation, mulch, and pool decks.'
        },
        {
          title: 'Permits and rain sensors',
          description:
            'New systems follow Colleyville\'s 2025 irrigation guidelines: a licensed irrigator, a permit, sealed plans, and a rain shutoff. Controller replacements need that sensor too.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head and nozzle repair on a North Texas residential lawn',
          caption: 'Head and nozzle repair, nearby DFW project photo, not a named Woodbriar address'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage installation from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Woodbriar address'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Landscape lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting, nearby DFW project photo'
        }
      ]}
      caseStudy={{
        heading: 'Featured work for homes like these in Woodbriar',
        title: 'A park-edge zone runs into the walk while a shaded corner stays dry',
        image: '/assets/images/optimized/Irrigation-Repair.png',
        imageAlt: 'Irrigation diagnostic and repair work on a North Texas residential system',
        locationNote:
          'Composite of typical Colleyville and nearby DFW service. Not a named Woodbriar address, and not work inside Woodbriar Park.',
        body: 'A common call on a 1970s Woodbriar lot looks like this: heads along a Greenbriar or Oakbriar frontage throw onto the walk, the drive stays wet after every cycle, and a back corner under trees turns brown. The wet side is often Rader or Crosstell, where a sandy cap sits over clay that does not take a long cycle. The dry side is often Gasil in the shade, where the surface dries while the root zone still has moisture. A lot that lists a pool may also be soaking the deck. The controller may still run one long cycle in the middle of the day. We map zones, check pressure and head height, match nozzles to the frontage, move foundation beds to drip, and split runtimes into cycle-and-soak on the days the current notice allows. If the wet spot is a downspout or grade falling toward the park trail, we talk through drainage instead of adding spray. The right scope comes from walking the lot.'
      }}
      considerations={[
        {
          title: 'Rader sandy loam over clay',
          description:
            'The USDA official series describes Rader as very deep, moderately well drained, and very slowly permeable, with a fine sandy loam surface and an abrupt change to a clayey subsoil. A perched water table can sit above that clay after prolonged rain from December through May. Runoff is low on slopes under 1 percent and medium on 1 to 3 percent. The appraisal coordinates for 400 Greenbriar Lane, 3700 Oakbriar Lane, and 3709 Briarhaven Lane fall on Rader-Urban land complex, 0 to 3 percent slopes. About 30 percent of that map unit is urban land, which is disturbed ground and does not match the series. Those zones can take a short cycle, then the clay stops it.'
        },
        {
          title: 'Crosstell clay',
          description:
            'The SSURGO map unit at 3700 Sweetbriar Lane and at 100 Greenbriar Lane is Crosstell-Urban land complex, 1 to 5 percent slopes. Crosstell is the majority component: moderately well drained, hydrologic group D, in a fine smectitic family. Urban land is about 30 percent of the unit. A hydrologic group D soil sheds a long cycle. Short cycles matter here. The official series page has the full profile.'
        },
        {
          title: 'Gasil sandy loam',
          description:
            'The appraisal coordinate for 521 Woodbriar Lane falls on Gasil-Urban land complex, 1 to 8 percent slopes. Gasil is the majority component: well drained, hydrologic group B. Urban land is about 30 percent of the unit. Shade needs less time than full sun. Do not copy that runtime onto a Crosstell or Rader zone across the plat. The official series page has the full profile.'
        },
        {
          title: 'Gentle relief and mixed 1970s systems',
          description:
            'USGS 3DEP elevations at the Greenbriar, Oakbriar, Sweetbriar, and Woodbriar Lane appraisal coordinates sit around 622 to 644 feet. This is not a steep hillside. The soil map still shows 0 to 8 percent slopes, and a park trail is a hard edge those slopes can feed. Sampled homes were built from 1973 through 1979. Valves, wiring, and laterals from that era fail as soil moisture changes, and later repairs are often mixed into the original layout. Where the appraisal account lists a pool, keep spray off the deck and the equipment pad. That is a lot-by-lot check.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Woodbriar site assessment and issue mapping',
        'Flow, pressure, and runtime diagnosis',
        'Repair and upgrade recommendations that fit Colleyville watering notices and permit rules',
        'Implementation, cleanup, and zone testing',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which watering days apply to my Woodbriar address?',
          answer:
            'Colleyville\'s utility billing page advises watering about one or two times a week and avoiding 10 a.m. to 6 p.m. That is conservation guidance, and the posted drought stage can be stricter. Tarrant Regional Water District Stage 1, when a customer city has it in effect, limits automatic sprinklers and hose-end sprinklers to two days a week: even addresses Wednesday and Saturday, odd addresses Thursday and Sunday, no outdoor watering on Monday, and no sprinklers from 10 a.m. to 6 p.m. Handheld hoses, soaker hoses, and drip are exceptions on that regional plan. Confirm the current Colleyville notice before you change a controller. We do not guess the stage from a neighboring city.'
        },
        {
          question: 'Is Woodbriar Estates the same as Woodbriar Park?',
          answer:
            'No. This page is Woodbriar Estates Addition, neighborhood code 3X010K, with sampled homes on Greenbriar Lane, Oakbriar Lane, Sweetbriar Lane, Briarhaven Lane, and Woodbriar Lane. Woodbriar Park is a city facility at 301 W. Greenbriar Drive with open play space, a playground, and a trail. The park is not a house in the addition. Confirm a specific lot on the appraisal roll before you assume it touches the park.'
        },
        {
          question: 'Why does one side of the yard stay wet and the other stay dry?',
          answer:
            'The soil survey does not show one uniform clay across this neighborhood. Gasil takes water through a sandy surface. Rader takes a short drink and then perches water on a deep, very slowly permeable clay. Crosstell has a thin sandy cap over tight clay, so a long cycle runs off. Each of those map units is also part urban land, so fill and old trenches can break the pattern again. Shade, a tilted head, and grade toward a walk or the park trail change the result. We test the zones that are actually in the ground. Cycle-and-soak, matched nozzles, and drip at beds usually fix the pattern. If the water is coming from a downspout or a low side yard, drainage is the next conversation.'
        },
        {
          question: 'Do I need a permit for sprinkler work in Colleyville?',
          answer:
            'Colleyville\'s 2025 irrigation guidelines say the installer must hold a license under Texas Occupations Code section 1903.251, register with the city when required, and obtain a permit before installing an irrigation system. Plans are sealed by a licensed irrigator. New automatic systems, and alterations that replace the controller, include a rain sensing shutoff. New spray is not used in landscape areas less than 48 inches in width or length that have hardscape on two or more sides, and heads stay at least 4 inches off hardscape and are aimed off pavement. Repairs that stay inside the existing layout are a different scope from a new system. We are licensed irrigator LI22462. We do not file a homeowners association application unless that is arranged separately. Confirm any deed restrictions on your own lot with the association.'
        },
        {
          question: 'What do repairs vs drip vs drainage typically cost here?',
          answer:
            'Neighborhood pages on this site use these typical planning ranges: irrigation repair $180–$500, drip conversion or expansion $400–$1,400, and drainage planning and install $1,900–$7,500. Access, pipe condition, pool decks, and grade change the price. An on-site quote is required. These figures are planning ranges, not a bid, and they are not a count of work we have done in Woodbriar.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Ross Downs',
          description: 'Early-1990s lots beside Kimzey Park in northeast Colleyville.',
          link: '/colleyville/ross-downs'
        },
        {
          name: 'Montclair Parc',
          description: 'Court lots and common open space on the east side of Colleyville.',
          link: '/colleyville/montclair-parc'
        },
        {
          name: 'Bellaire Park North',
          description: 'Park-edge irrigation and drainage for Bellaire Park North in nearby Hurst.',
          link: '/hurst/bellaire-park-north'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head replacement, valve leaks, dry spots, and controller fixes on Woodbriar Estates lots.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation, tree-ring, and park-edge drip so spray stops soaking walls, walks, and decks.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Planning for side-yard lows, downspouts, and runoff off Rader and Crosstell clay.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Woodbriar Park',
          url: 'https://www.colleyville.com/Facilities/Facility/Details/Woodbriar-Park-19',
          description:
            'City park at 301 W. Greenbriar Drive, Colleyville, TX 76034. Open play space, a playground, and a trail. No restrooms. Hours are 6 a.m. to 10 p.m.'
        },
        {
          name: 'Woodbriar Estates Addition on TAD',
          url: 'https://www.tad.org/search-results?query=WOODBRIAR%20ESTATES%20ADDITION&searchType=SubdivisionName',
          description:
            'Tarrant Appraisal District search for Woodbriar Estates Addition in Colleyville, neighborhood code 3X010K.'
        },
        {
          name: 'Colleyville irrigation guidelines (2025)',
          url: 'https://www.colleyville.com/DocumentCenter/View/239/Irrigation-Guidelines-2025-PDF',
          description:
            'Permit, licensing, rain-shutoff, head setback, and zone-design rules for irrigation work in Colleyville.'
        },
        {
          name: 'Colleyville utility billing water advice',
          url: 'https://www.colleyville.com/380/Utility-Billing',
          description:
            'City conservation notes: about one or two watering days a week, avoid 10 a.m. to 6 p.m., and use drip on beds.'
        },
        {
          name: 'Rader, Crosstell, and Gasil soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/R/RADER.html',
          description:
            'USDA official series descriptions. Rader is the terrace soil with a perched clay. Crosstell and Gasil are documented on their own series pages.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Woodbriar Estates Addition is in the{' '}
            <a
              href="https://www.colleyville.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              City of Colleyville
            </a>{' '}
            and is taxed by{' '}
            <a
              href="https://www.hebisd.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Hurst-Euless-Bedford ISD
            </a>
            , which Tarrant Appraisal District lists on these accounts. Homes on the sampled streets are in ZIP 76034.
            Families use{' '}
            <a
              href="https://www.colleyville.com/Facilities/Facility/Details/Woodbriar-Park-19"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Woodbriar Park
            </a>{' '}
            at 301 W. Greenbriar Drive. Confirm a school campus for a specific address with the district. Many other
            Colleyville neighborhoods are in Grapevine-Colleyville ISD. This plat is not.
          </p>
          <p>
            Outdoor watering should follow Colleyville&apos;s current notice. The city&apos;s{' '}
            <a
              href="https://www.colleyville.com/380/Utility-Billing"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              utility billing page
            </a>{' '}
            describes one or two watering days a week and a 10 a.m. to 6 p.m. window to avoid. Regional drought stages are
            summarized by{' '}
            <a
              href="https://savetarrantwater.com/drought/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Save Tarrant Water
            </a>
            . Weekly runtime advice from{' '}
            <a
              href="https://waterisawesome.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Water is Awesome
            </a>{' '}
            helps adjust with the weather. New work follows the city&apos;s{' '}
            <a
              href="https://www.colleyville.com/DocumentCenter/View/239/Irrigation-Guidelines-2025-PDF"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              2025 irrigation guidelines
            </a>
            . Soil context for the three map units here is the USDA{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/R/RADER.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Rader
            </a>
            ,{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CROSSTELL.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Crosstell
            </a>
            , and{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/G/GASIL.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Gasil
            </a>{' '}
            series.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Woodbriar?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
