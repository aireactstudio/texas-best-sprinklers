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

export default function OakmontPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Keller"
      citySlug="keller"
      neighborhoodName="Oakmont Hills"
      canonicalUrl="https://sprinkleranddrains.com/keller/oakmont"
      pageTitle="Oakmont Hills Sprinkler Repair & Drainage in Keller, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Oakmont Hills Addition homes in Keller, TX 76262, on Bantry Drive, Barrington Drive, Kinsale Drive, and Coventry Court. Licensed irrigator LI22462. Call (817) 304-7896."
      heroTitle="Oakmont Hills Sprinkler Repair & Drainage"
      heroDescription="Oakmont Hills Addition is a City of Keller subdivision in ZIP 76262, with early-2000s homes on Bantry Drive and Barrington Drive. Crosstell clay and Gasil sandy loam sit on the same plat, and the association describes ponds and a walking trail that spray has to miss. Controllers follow Keller watering days, not a Westlake or Roanoke clock."
      introHeading="Early-2000s lots on Crosstell and Gasil, with association ponds and a drainage-easement common area"
      intro={
        <>
          <p>
            Oakmont in Keller is the subdivision named Oakmont Hills Addition on the{' '}
            <a
              href="https://www.tad.org/search-results?query=OAKMONT%20HILLS%20ADDITION&searchType=SubdivisionName"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Tarrant Appraisal District
            </a>{' '}
            roll. Sampled single-family accounts use neighborhood code 3W020H, the City of Keller, and Keller ISD.
            Streets that appear on that search and on the accounts below include Bantry Drive, Barrington Drive,
            Kinsale Drive, Coventry Court, Coventry Place, and Oakmont Hills Boulevard. This page does not claim that
            list is every street in the plat. It is also not Oakmont Court. The account at 1109 Oakmont Court is Glen
            Forest Addition, neighborhood code 3K360N, year built 1999. That is a different subdivision.
          </p>
          <p>
            The sampled Oakmont Hills houses are not one plan. Year-built dates include 2001 at 2036 Bantry Drive and
            1821 Barrington Drive, 2002 at 2044 Bantry Drive, 2003 at 2021 Bantry Drive, and 2005 at 1837 Barrington
            Drive and 2037 Bantry Drive. Living area on that sample runs from about 3,109 square feet to about 5,477
            square feet. Land area on the accounts that are not marked as an undivided interest runs from about 0.46
            acre to about 0.48 acre. The legal description for 2036 Bantry Drive says 50 percent undivided interest, so
            the acreage on that account is not used here as a lot size. The district marks a pool on each of those
            sampled houses. A deed history for 1837 Barrington Drive lists Freeland Custom Homes Inc as a previous
            owner in 2004, and several sampled deeds list Oakmont Hills MLC LTD as a previous owner. The layouts in the
            ground are custom houses from more than one year, not one production plan.
          </p>
          <p>
            The association site at{' '}
            <a
              href="https://www.oakmonthillstx.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              oakmonthillstx.com
            </a>{' '}
            describes Oakmont Hills as 88 custom residences on 58 acres along the Keller and Westlake border, with
            wooded half-acre lots, mature post oak and blackjack oak, three stocked ponds, waterfalls, and a walking
            trail. Those figures are the association&apos;s published description, not a survey by Texas Best
            Sprinklers. TAD still places the sampled accounts in the City of Keller. Some owner mail for the same
            streets uses Roanoke with ZIP 76262, because that ZIP is shared. The property city on the account is
            Keller. The appraisal roll also shows common-area lots in neighborhood code 220-Common Area, owned by
            Oakmont Hills MLC LTD, including 2000 Oakmont Hills Boulevard and 2052 Coventry Court. The legal
            description for 1837 Kinsale Drive, Block C Lot 26, is labeled common area and a drainage easement. That
            lot is association ground. It does not mean every side yard is a drainage project.
          </p>
          <p>
            Soil map units at geocoded appraisal points are not one clay. Bantry Drive points at 2036 and 2021 Bantry
            Drive fall on Crosstell fine sandy loam, 3 to 8 percent slopes. The point at 1821 Barrington Drive falls on
            Gasil fine sandy loam, 3 to 8 percent slopes. Those two East Cross Timbers soils do not take a long cycle
            the same way, and heads that face a pond, the walking trail, or a pool deck have to stay on the lawn.
            Keller publishes a year-round twice-weekly schedule on its{' '}
            <a
              href="https://www.cityofkeller.com/services/public-works/environmental-services/water-restrictions"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              water restrictions page
            </a>
            . Even-numbered residential addresses water Wednesday and Saturday. Odd-numbered residential addresses
            water Thursday and Sunday. There is no watering on Monday, and automatic irrigation is not allowed from
            10 a.m. to 6 p.m. Do not copy a Westlake or Roanoke controller onto a Keller account because the ZIP or a
            mailing city looks neighboring. Texas Best Sprinklers, Drainage and Lighting services Oakmont Hills as part
            of our{' '}
            <a href="/keller" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              Keller sprinkler and drainage work
            </a>
            . We are a licensed irrigator (LI22462). We do not claim a count of jobs on Bantry Drive or Barrington
            Drive. We walk each zone and quote through{' '}
            <a href="/contact" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              /contact
            </a>
            . South Keller&apos;s{' '}
            <a href="/keller/ridgewood" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              Ridgewood Estates sprinkler repair
            </a>{' '}
            page covers a different plat, in ZIP 76248, and is not this addition.
          </p>
        </>
      }
      highlights={[
        'Oakmont Hills Addition is a single-family subdivision in the City of Keller, ZIP 76262, per Tarrant Appraisal District records (neighborhood code 3W020H). Sampled homes are on Bantry Drive and Barrington Drive. Kinsale Drive, Coventry Court, Coventry Place, and Oakmont Hills Boulevard also appear on the subdivision search. Oakmont Court in Glen Forest Addition is a different plat.',
        'Sampled year-built dates run from 2001 to 2005. Living area on those accounts is about 3,109 to 5,477 square feet. Land area on accounts that are not an undivided interest is about 0.46 to 0.48 acre. A pool is marked on each sampled house. The association site describes 88 homes, 58 acres, and half-acre lots. That is the association’s description, not a lot-by-lot survey.',
        'The association site describes three stocked ponds, waterfalls, a walking trail, and mature post oak and blackjack oak. TAD labels 1837 Kinsale Drive as common area and a drainage easement. Pond-edge and trail-edge spray has to stay on the lawn.',
        'SSURGO map units at sampled points are Crosstell fine sandy loam, 3 to 8 percent slopes, on Bantry Drive, and Gasil fine sandy loam, 3 to 8 percent slopes, on Barrington Drive. Confirm the current City of Keller watering notice before changing a controller. A shared ZIP with Roanoke does not change the city schedule.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, leaking valves, sunken nozzles, and dry bands on early-2000s laterals along Bantry Drive and Barrington Drive.',
        'Separate runtimes for Crosstell clay and Gasil sandy loam, including arc and nozzle changes so spray stays off walks, drives, pool decks, the association trail, and pond banks.',
        'Drip conversion at foundation beds, oak rings, and planting beds, using Keller’s rule that drip may run on days when spray is not allowed.',
        'Controller programming, rain and freeze sensors, and cycle-and-soak windows matched to the even or odd Keller watering days for that house number.',
        'Drainage planning for side-yard lows, downspouts, and water that sheds off Crosstell clay toward a pond, a neighboring lot, or the common-area drainage easement on Kinsale Drive.'
      ]}
      localTips={[
        'Do not copy a neighbor’s runtime across the plat. Bantry Drive points map as Crosstell. The Barrington Drive point maps as Gasil. Shade under post oak needs less time than full sun on the same soil.',
        'On Crosstell, the sandy surface is thin and the clay underneath is very slowly permeable. A long single cycle wets the sidewalk or the pond bank and leaves the root zone dry. Split the runtime and let it soak.',
        'Use the last digit of the street address. Even addresses water Wednesday and Saturday. Odd addresses water Thursday and Sunday. No Monday watering. Automatic systems stay off from 10 a.m. to 6 p.m.',
        'Keller prohibits a broken or misting head, spray onto a street, and water running down the street. A head aimed at Oakmont Hills Boulevard or a court curb is a repair, not a longer cycle.',
        'Handheld watering, drip, a soaker hose, and a tree bubbler may be used any day under the city ordinance. That is the practical way to water a foundation or an oak without running spray on the wrong day.',
        'After mowing, check heads closest to a pool deck, the walking trail, and any frontage on a pond. Those are the first to tilt. Confirm visible work beside common area with the association. The board contact published on the association site is board@oakmonthillstx.com.'
      ]}
      trustCards={[
        {
          title: 'Two soils, two schedules',
          description:
            'Gasil takes water through a sandy surface. Crosstell sheds it off clay. We zone and program them separately instead of using one Oakmont Hills runtime.'
        },
        {
          title: 'Keller days, not a ZIP guess',
          description:
            'These accounts are in the City of Keller. Even houses water Wednesday and Saturday. Odd houses water Thursday and Sunday. A Roanoke mailing line in 76262 does not change that.'
        },
        {
          title: 'Spray stays off the ponds',
          description:
            'The association describes ponds, waterfalls, and a walking trail. Heads on a lot that faces that edge need short throw so water stays on the lawn.'
        },
        {
          title: 'Drip at oaks and brick',
          description:
            'Foundation beds and oak rings do better on drip than on spray that soaks 2000s brick, mulch, and pool decks.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head and nozzle repair on a North Texas residential lawn',
          caption: 'Head and nozzle repair, nearby DFW project photo, not a named Oakmont Hills address'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage installation from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not the Kinsale Drive common area'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Landscape lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting, nearby DFW project photo'
        }
      ]}
      caseStudy={{
        heading: 'Featured work for homes like these in Oakmont Hills',
        title: 'A Crosstell zone sheets toward a pond while a shaded Gasil corner stays dry',
        image: '/assets/images/optimized/Irrigation-Repair.png',
        imageAlt: 'Irrigation diagnostic and repair work on a North Texas residential system',
        locationNote:
          'Composite of typical Keller and nearby DFW service. Not a named Oakmont Hills address, and not work on the association ponds, trail, or the Kinsale Drive common area.',
        body: 'A common call on an early-2000s Oakmont Hills lot looks like this: the controller still runs one long midday cycle, the days may not match the Keller even or odd schedule, a Bantry frontage throws onto the walk or toward a pond bank, and a shaded Barrington corner under post oaks turns brown while the pool deck stays wet. The wet side is often Crosstell, which has a thin sandy cap over tight clay. The dry side is often Gasil in the shade, where the sandy surface dries while the root zone still has moisture. A lot that lists a pool can also be soaking the coping. We map zones, check pressure and head height, match nozzles to the frontage, move foundation beds and oak rings to drip, and split runtimes into cycle-and-soak on the assigned days. If the wet spot is a downspout or grade falling toward the drainage easement or a pond, we talk through drainage instead of adding spray. Visible changes next to common area get described so they can be confirmed with the association. The right scope comes from walking the lot.'
      }}
      considerations={[
        {
          title: 'Crosstell clay on Bantry Drive',
          description:
            'The USDA official series describes Crosstell as moderately well drained and very slowly permeable, with a thin fine sandy loam surface, often under 6 inches, over smectitic clay. Runoff is very high on 1 to 12 percent slopes. The dominant component is hydrologic group D. Geocoded points for 2036 Bantry Drive and 2021 Bantry Drive fall on Crosstell fine sandy loam, 3 to 8 percent slopes (map unit CrD). A long cycle leaves the curb or a pond bank wet and the root zone dry. Short cycles matter here.'
        },
        {
          title: 'Gasil sandy loam on Barrington Drive',
          description:
            'The USDA official series describes Gasil as very deep, well drained, and moderately permeable, with a fine sandy loam surface over sandy clay loam. Depth to that clay increase is about 8 to 20 inches. Native vegetation is post oak and blackjack oak, which matches the trees the association describes. The geocoded point for 1821 Barrington Drive falls on Gasil fine sandy loam, 3 to 8 percent slopes (map unit GfC). The dominant component is hydrologic group B. Those zones can take water, then the subsoil slows it. Shade under mature oaks needs less time than full sun. Do not copy that runtime onto a Crosstell zone on Bantry Drive.'
        },
        {
          title: 'Ponds, the trail, and the Kinsale easement',
          description:
            'USGS 3DEP elevations at the sampled Bantry and Barrington coordinates sit around 707 to 719 feet. This is not a steep hillside. The soil map still shows 3 to 8 percent slopes, and the association describes ponds and a walking trail those slopes can feed. The appraisal legal description for 1837 Kinsale Drive labels that common-area lot as a drainage easement. Spray and gutter water both have to be aimed on purpose. We do not irrigate the ponds, the waterfalls, or the trail as if they were part of a home lot.'
        },
        {
          title: 'Early-2000s systems and pools',
          description:
            'Sampled homes were built from 2001 through 2005, and at least one Barrington deed lists Freeland Custom Homes. Valves, wiring, and laterals from that era fail as soil moisture changes, and later repairs are often mixed into the original layout. Where the appraisal account lists a pool, keep spray off the deck and the equipment pad. That is a lot-by-lot check. The association maintains common areas. Ordinary head repairs that stay inside the existing layout are a different scope from a new head location beside a pond.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Oakmont Hills site assessment, including which zones face a pond, the trail, a pool, or the Kinsale common area',
        'Flow, pressure, and runtime diagnosis, and a check that the controller matches the Keller even or odd day for the house number',
        'Repair and upgrade recommendations that fit the city watering ordinance and the association’s common-area rules',
        'Implementation, cleanup, and zone testing so spray stays off pavement and the pond bank',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Is this page Oakmont Hills, or Oakmont Court in Glen Forest?',
          answer:
            'This page is Oakmont Hills Addition, neighborhood code 3W020H, with sampled homes on Bantry Drive and Barrington Drive in the City of Keller, ZIP 76262. Kinsale Drive, Coventry Court, Coventry Place, and Oakmont Hills Boulevard appear on the same subdivision search, including common-area accounts. Oakmont Court is a different place: 1109 Oakmont Court is Glen Forest Addition, neighborhood code 3K360N. Confirm a specific lot on the appraisal roll before you assume it is this plat. The association site is oakmonthillstx.com.'
        },
        {
          question: 'Which Keller watering days apply on Bantry Drive or Barrington Drive?',
          answer:
            'Oakmont Hills addresses in this sample are residential accounts in the City of Keller. Even-numbered addresses water Wednesday and Saturday. Odd-numbered addresses water Thursday and Sunday. There is no watering on Monday, and automatic irrigation is not allowed between 10 a.m. and 6 p.m. City ordinance section 19-1605 also allows a handheld hose, drip irrigation, a soaker hose, or a tree bubbler any day. Broken heads, misting from high pressure, spray onto a street, and water running down the street are prohibited. A Roanoke mailing address in ZIP 76262 does not switch the house to another city’s days, because the property city on these accounts is Keller. Drought stages from the Tarrant Regional Water District can add tighter rules. Confirm the current notice on the city’s water restrictions page before you change a controller.'
        },
        {
          question: 'Why does one side of an Oakmont Hills yard stay wet and the other stay dry?',
          answer:
            'The soil survey does not show one uniform clay across this addition. Crosstell fine sandy loam on the sampled Bantry Drive points has a thin sandy cap over tight clay, so a long cycle runs off. Gasil fine sandy loam on the sampled Barrington Drive point takes water through a sandy surface, then slows at a sandy clay loam layer. Shade under the post oaks the association describes, a tilted head, and grade toward a pond change the result again. We test the zones that are actually in the ground. Cycle-and-soak, matched nozzles, and drip at beds and oak rings usually fix the pattern. If the water is coming from a downspout, a low side yard, or grade toward the Kinsale Drive drainage easement, drainage is the next conversation.'
        },
        {
          question: 'Do the ponds or the homeowners association change the repair?',
          answer:
            'The association site describes three stocked ponds, waterfalls, and a walking trail, and it says the association maintains the common areas. TAD shows common-area lots owned by Oakmont Hills MLC LTD, and it labels 1837 Kinsale Drive as common area and a drainage easement. Heads on a private lot still get repaired for the owner. Spray has to miss the pond bank, the trail, and the street. Work that changes grade or places a new line on common area should be confirmed with the association first. The site publishes board@oakmonthillstx.com. We do not file an association application unless that is arranged separately. We are licensed irrigator LI22462.'
        },
        {
          question: 'What do repairs, drip, and drainage typically cost here?',
          answer:
            'Neighborhood pages on this site use these typical planning ranges: irrigation repair $180–$500, drip conversion or expansion $400–$1,400, and drainage planning and install $1,900–$7,500. Access, pipe condition, pool decks, oak roots, and grade toward a pond change the price. An on-site quote is required. These figures are planning ranges, not a bid, and they are not a count of work we have done in Oakmont Hills. Call (817) 304-7896 or use the contact page.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Ridgewood Estates',
          description:
            'Late-1990s lots in south Keller, ZIP 76248, on Overlook Ridge Drive, Fall Creek Trail, and Eagle Pass, with a different mix of Crosstell, Leson, and Ponder soils.',
          link: '/keller/ridgewood'
        },
        {
          name: 'Highland Oaks',
          description: 'Irrigation repair and drainage for established treed lots near Rufe Snow Drive and North Tarrant Parkway.',
          link: '/keller/highland-oaks'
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
          title: 'Drip Irrigation in Keller',
          description: 'Foundation, oak-ring, and pond-edge drip so spray is not soaking walls, walks, and decks.',
          link: '/keller/drip-irrigation-services-in-keller-tx'
        },
        {
          title: 'Yard Drainage Systems',
          description: 'Planning for side-yard lows, downspouts, and runoff off Crosstell clay toward a pond or easement.',
          link: '/services/yard-drainage-systems'
        }
      ]}
      attractions={[
        {
          name: 'Oakmont Hills Association',
          url: 'https://www.oakmonthillstx.com/',
          description:
            'The association site describing the Keller and Westlake border setting, common grounds, ponds, waterfalls, and walking trail. Confirm current contacts on that site.'
        },
        {
          name: 'Oakmont Hills Addition on TAD',
          url: 'https://www.tad.org/search-results?query=OAKMONT%20HILLS%20ADDITION&searchType=SubdivisionName',
          description:
            'Tarrant Appraisal District search for Oakmont Hills Addition. Glen Forest’s Oakmont Court is a separate subdivision and will not appear as this plat.'
        },
        {
          name: 'Keller water restrictions',
          url: 'https://www.cityofkeller.com/services/public-works/environmental-services/water-restrictions',
          description:
            'The city’s year-round twice-weekly schedule, the 10 a.m. to 6 p.m. shutoff, and the rules against broken heads and water running into the street.'
        },
        {
          name: 'Keller water conservation ordinance',
          url: 'https://library.municode.com/tx/keller/codes/code_of_ordinances?nodeId=PTIICO_CH19WASE_ARTXIVWACODRCO',
          description:
            'Code of Ordinances Article XIV, including section 19-1605 on irrigation days, drip exceptions, and waste rules.'
        },
        {
          name: 'Gasil and Crosstell soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/G/GASIL.html',
          description:
            'USDA official series descriptions. Gasil is the sandy loam on the sampled Barrington point. Crosstell is the clay-subsoil soil on the sampled Bantry points.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Oakmont Hills Addition is in the{' '}
            <a
              href="https://www.cityofkeller.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              City of Keller
            </a>{' '}
            and is taxed by{' '}
            <a
              href="https://www.kellerisd.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Keller ISD
            </a>
            , which Tarrant Appraisal District lists on these accounts. Sampled homes are in ZIP 76262. The association
            site describes a Keller and Westlake border setting, ponds, and a walking trail. Those common grounds are
            not a city park, and they are not extra coverage for a home zone. Families who want a city park should use
            the{' '}
            <a
              href="https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/keller-parks-and-open-space"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Keller parks directory
            </a>{' '}
            rather than assume a neighborhood park inside the addition. Confirm a school campus for a specific address
            with the district lookup.
          </p>
          <p>
            Outdoor watering follows Keller&apos;s current notice, including the ban on broken heads and on water
            running into the street. Our{' '}
            <a href="/keller/sprinkler-repair-services-in-keller-tx" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              Keller sprinkler repair
            </a>{' '}
            and{' '}
            <a href="/keller/drip-irrigation-services-in-keller-tx" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              Keller drip irrigation
            </a>{' '}
            pages cover the citywide version of this work, and{' '}
            <a href="/services/yard-drainage-systems" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              yard drainage systems
            </a>{' '}
            cover downspouts and low side yards. South Keller readers looking for a different plat can use{' '}
            <a href="/keller/ridgewood" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              Ridgewood Estates sprinkler and drainage service
            </a>
            . Soil context for the two map units here is the USDA{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CROSSTELL.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Crosstell
            </a>{' '}
            and{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/G/GASIL.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Gasil
            </a>{' '}
            series. New or altered systems should be designed by a licensed irrigator. Call (817) 304-7896.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Oakmont Hills?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
