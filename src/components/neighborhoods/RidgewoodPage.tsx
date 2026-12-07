import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';
import { curatedReviews } from '@/data/curated-reviews';

const kellerReview = curatedReviews.find((review) => review.location === 'Keller');
const colleyvilleReview = curatedReviews.find((review) => review.location === 'Colleyville');
const southlakeReview = curatedReviews.find((review) => review.location === 'Southlake');

const curatedReviewItems = [kellerReview, colleyvilleReview, southlakeReview]
  .filter((review): review is NonNullable<typeof review> => Boolean(review))
  .map((review) => ({
    reviewer: review.name,
    location: `${review.location}, TX`,
    date: review.time,
    quote: review.content,
    stars: review.stars
  }));

export default function RidgewoodPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Keller"
      citySlug="keller"
      neighborhoodName="Ridgewood Estates"
      canonicalUrl="https://sprinkleranddrains.com/keller/ridgewood"
      pageTitle="Ridgewood Estates Sprinkler Repair & Drainage in Keller, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Ridgewood Estates homes in Keller, TX 76248, on Overlook Ridge Drive, Fall Creek Trail, Eagle Pass, and Winding Creek Drive. Licensed irrigator LI22462. Call (817) 304-7896."
      heroTitle="Ridgewood Estates Sprinkler Repair & Drainage"
      heroDescription="Ridgewood Estates is a late-1990s single-family subdivision in south Keller, ZIP 76248. Crosstell, Leson clay, and Ponder clay loam show up on Overlook Ridge Drive alone, so one runtime does not fit the plat. Controllers follow the City of Keller watering days."
      introHeading="Centex-era lots on four soil map units, south of North Tarrant Parkway"
      intro={
        <>
          <p>
            Ridgewood in Keller is the subdivision named Ridgewood Estates on the{' '}
            <a
              href="https://www.tad.org/search-results?query=RIDGEWOOD%20ESTATES&searchType=SubdivisionName"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Tarrant Appraisal District
            </a>{' '}
            roll. Sampled single-family accounts use neighborhood code 3K340P, the City of Keller, Keller ISD, and ZIP
            76248. Streets that appear on that search include Overlook Ridge Drive, Fall Creek Trail, Eagle Pass,
            Winding Creek Drive, Beeding Lane, Crimson Lane, Cactus Court, Pine Ridge Court, and Silver Sage Court.
            This page does not claim that list is every street in the plat. It is also not Fall Creek Estates. The
            City of Keller lists an undeveloped Little Bear Creek park site in Fall Creek Estates. That is a different
            name from this subdivision.
          </p>
          <p>
            The sampled houses were built in the middle and late 1990s, and several deeds name a Centex company as a
            previous owner. Year-built dates include 1995 at 1937 Overlook Ridge Drive, 1996 at 1901, 1925, and 1936
            Overlook Ridge Drive, 1997 at 1928 Overlook Ridge Drive and 1925 Fall Creek Trail, and 1998 at 1927 Eagle
            Pass. Living area on that sample runs from about 2,381 square feet to about 3,258 square feet. Land area
            runs from about 0.22 acre at 1927 Eagle Pass and 1925 Fall Creek Trail to about 0.32 acre at 1925 Overlook
            Ridge Drive. The district does not mark a pool on the Eagle Pass or Fall Creek Trail accounts in this
            sample. That is not a claim about every house. Deed history lists Centex Real Estate Corp on sampled
            Overlook Ridge accounts and Centex Homes on the Fall Creek Trail and Eagle Pass accounts. Later repairs on
            those original laterals are often mixed into the 1990s layout.
          </p>
          <p>
            A public listing for 1919 Fall Creek Trail described directions from North Tarrant Parkway and Rufe Snow
            Drive by way of Bursey Road and Beeding Lane. That is a published driving note for one house, not a survey
            of the plat boundary. The city&apos;s{' '}
            <a
              href="https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/hike-bike-trail-mileage"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              hike and bike trail mileage page
            </a>{' '}
            lists Little Bear Creek at about 1.8 miles, including a segment south on Rufe Snow Drive to a trail near
            Fall Creek Estates, and a separate segment from North Tarrant Parkway east to Rufe Snow Drive. The parks
            directory lists Little Bear Creek as undeveloped, 1.6 acres, with the site location in Fall Creek Estates.
            A Ridgewood Estates lot that actually faces that trail is a site check. Heads that do face a trail, a
            sidewalk, or a drive have to stay on the lawn.{' '}
            <a
              href="https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/keller-parks-and-open-space/bear-creek-park"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Bear Creek Park
            </a>{' '}
            is a separate 44-acre city park at 400 Bear Creek Park Road, with Big Bear Creek, a pond, and a 0.6-mile
            trail. It is not a common area inside Ridgewood Estates.
          </p>
          <p>
            Soil map units at geocoded appraisal points are not one clay, even on Overlook Ridge Drive. Eagle Pass at
            1927 and Fall Creek Trail at 1925 fall on Crosstell fine sandy loam, 1 to 3 percent slopes. 1936 Overlook
            Ridge Drive falls on Crosstell, 3 to 8 percent slopes. 1901 Overlook Ridge Drive falls on Leson clay, 1 to
            3 percent slopes. 1925 Overlook Ridge Drive falls on Ponder clay loam, 1 to 3 percent slopes. Keller
            publishes a year-round twice-weekly schedule on its{' '}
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
            10 a.m. to 6 p.m. Texas Best Sprinklers, Drainage and Lighting services Ridgewood Estates as part of our{' '}
            <a href="/keller" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              Keller sprinkler and drainage work
            </a>
            . We are a licensed irrigator (LI22462). We do not claim a count of jobs on Overlook Ridge Drive or Fall
            Creek Trail. We walk each zone and quote through{' '}
            <a href="/contact" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              /contact
            </a>
            . North Keller&apos;s{' '}
            <a href="/keller/oakmont" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              Oakmont Hills sprinkler repair
            </a>{' '}
            page covers a different plat, in ZIP 76262, and is not this subdivision.
          </p>
        </>
      }
      highlights={[
        'Ridgewood Estates is a single-family subdivision in the City of Keller, ZIP 76248, per Tarrant Appraisal District records (neighborhood code 3K340P). Sampled homes are on Overlook Ridge Drive, Fall Creek Trail, and Eagle Pass. The subdivision search also returns Winding Creek Drive, Beeding Lane, Crimson Lane, Cactus Court, Pine Ridge Court, and Silver Sage Court.',
        'Sampled year-built dates run from 1995 to 1998. Lot area on those accounts is about 0.22 to 0.32 acre. Living area is about 2,381 to 3,258 square feet. Sampled deeds list Centex Homes or Centex Real Estate Corp as a previous owner. The Eagle Pass and Fall Creek Trail accounts in this sample do not list a pool.',
        'The city lists Little Bear Creek as an undeveloped 1.6-acre site in Fall Creek Estates, and its trail page describes a segment near Fall Creek Estates along Rufe Snow Drive. Bear Creek Park, at 400 Bear Creek Park Road, is a separate 44-acre park. Neither one is a lot in Ridgewood Estates.',
        'Soil map units at sampled points are Crosstell fine sandy loam on 1 to 3 percent slopes, Crosstell on 3 to 8 percent slopes, Leson clay on 1 to 3 percent slopes, and Ponder clay loam on 1 to 3 percent slopes. Those soils do not take water the same way. Confirm the current City of Keller watering notice before changing a controller.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, leaking valves, sunken nozzles, and dry bands on late-1990s Centex-era laterals.',
        'Separate runtimes for Crosstell, Leson, and Ponder map units, including arc and nozzle changes so spray stays off walks, drives, and any frontage on the Little Bear Creek trail.',
        'Drip conversion at foundation beds, tree rings, and planting beds where spray is misting mulch or soaking a fence line.',
        'Controller programming, rain and freeze sensors, and cycle-and-soak windows matched to the even or odd Keller watering days for that house number.',
        'Drainage planning for side-yard lows, downspouts, and water that sheds off Leson or Crosstell clay toward a neighboring lot or the street.'
      ]}
      localTips={[
        'Do not copy a neighbor’s runtime on Overlook Ridge Drive. One sampled point is Leson clay. Another is Ponder clay loam. A third is Crosstell on a steeper map unit. Fall Creek Trail and Eagle Pass points in this sample are the flatter Crosstell unit.',
        'Leson clay takes water quickly when it is dry and cracked, then very slowly once it is moist. A long cycle after the cracks close runs off. Split the runtime.',
        'Crosstell has a thin sandy cap over tight clay. Ponder has a clay-loam surface, often under 10 inches, over slowly permeable clay. Neither one wants the Leson schedule, and neither one wants the Gasil schedule used on other Keller plats.',
        'Use the last digit of the street address. Even addresses water Wednesday and Saturday. Odd addresses water Thursday and Sunday. No Monday watering. Automatic systems stay off from 10 a.m. to 6 p.m.',
        'Keller prohibits a broken or misting head, spray onto a street, and water running down the street. After mowing, check heads along the sidewalk on Fall Creek Trail and Overlook Ridge Drive. Those are the first to tilt.',
        'Handheld watering, drip, a soaker hose, and a tree bubbler may be used any day under the city ordinance. That is the practical way to water a foundation without running spray on the wrong day. If a lot faces the trail near Fall Creek Estates, keep that spray on the lawn.'
      ]}
      trustCards={[
        {
          title: 'Four map units, not one clock',
          description:
            'Crosstell, Leson, and Ponder can sit on the same Overlook Ridge block. We test the zones in the ground instead of using one Ridgewood runtime.'
        },
        {
          title: 'Keller even and odd days',
          description:
            'Even houses water Wednesday and Saturday. Odd houses water Thursday and Sunday. Automatic irrigation stays off from 10 a.m. to 6 p.m., including on an allowed day.'
        },
        {
          title: '1990s laterals, checked first',
          description:
            'Sampled deeds name Centex. We diagnose heads, valves, and wiring from that era before anyone talks about a new system.'
        },
        {
          title: 'Trail edge is a site check',
          description:
            'The city trail note is near Fall Creek Estates, not a claim that every Ridgewood lot fronts a path. Heads that do face it get a short throw.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head and nozzle repair on a North Texas residential lawn',
          caption: 'Head and nozzle repair, nearby DFW project photo, not a named Ridgewood Estates address'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage installation from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Ridgewood Estates address'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Landscape lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting, nearby DFW project photo'
        }
      ]}
      caseStudy={{
        heading: 'Featured work for homes like these in Ridgewood Estates',
        title: 'A Leson zone cracks and then sheds, while a Ponder corner stays soft',
        image: '/assets/images/optimized/Irrigation-Repair.png',
        imageAlt: 'Irrigation diagnostic and repair work on a North Texas residential system',
        locationNote:
          'Composite of typical Keller and nearby DFW service. Not a named Ridgewood Estates address, and not work on Bear Creek Park or the Little Bear Creek site in Fall Creek Estates.',
        body: 'A common call on a late-1990s Ridgewood Estates lot looks like this: the controller still runs one long cycle, sometimes in the middle of the day, the days do not match the Keller schedule, an Overlook Ridge zone sheets toward the walk after the first ten minutes, and a lower corner stays dark. The wet side may be Leson clay, which drinks while it is cracked and then seals, or Crosstell, which never had much sandy cover to begin with. The other side may be Ponder clay loam, where a shallow clay-loam cap sits over slowly permeable clay and holds water longer in the shade. USGS elevations on the sampled points run from about 670 feet on Overlook Ridge to about 692 feet on Eagle Pass, so a long cycle on the higher side can finish in the street. We map zones, check pressure and head height, match nozzles, move foundation beds to drip, and split runtimes into cycle-and-soak on the assigned days. If the wet spot is a downspout or grade falling toward a neighbor, we talk through drainage instead of adding spray. The right scope comes from walking the lot.'
      }}
      considerations={[
        {
          title: 'Crosstell on Eagle Pass, Fall Creek, and part of Overlook Ridge',
          description:
            'The USDA official series describes Crosstell as moderately well drained and very slowly permeable, with a thin fine sandy loam surface over smectitic clay. The dominant component is hydrologic group D. Geocoded points for 1927 Eagle Pass and 1925 Fall Creek Trail fall on Crosstell fine sandy loam, 1 to 3 percent slopes (map unit CrB). The point for 1936 Overlook Ridge Drive falls on Crosstell, 3 to 8 percent slopes (map unit CrD). A long cycle on either unit runs off. The steeper map unit reaches the sidewalk faster.'
        },
        {
          title: 'Leson clay',
          description:
            'The USDA official series describes Leson as very deep, moderately well drained, and very slowly permeable clay formed in alkaline shale. It is a vertic soil: water enters rapidly when the clay is dry and cracked, and very slowly once it is moist. Runoff is medium. The geocoded point for 1901 Overlook Ridge Drive falls on Leson clay, 1 to 3 percent slopes (map unit LeB). The dominant component is hydrologic group D. A single long cycle is the wrong tool. Short cycles after the surface has closed are the useful ones. Do not copy a Crosstell runtime onto this zone and expect the same result.'
        },
        {
          title: 'Ponder clay loam',
          description:
            'The USDA official series describes Ponder as deep, moderately well drained, and slowly permeable, with a clay-loam surface that is often under 10 inches thick over clay. Runoff is medium. The geocoded point for 1925 Overlook Ridge Drive falls on Ponder clay loam, 1 to 3 percent slopes (map unit PoB). The dominant component is hydrologic group C. It holds a short cycle better than Leson or Crosstell and still does not want one long midday run. Shade and a tilted head change it again.'
        },
        {
          title: 'Gentle relief and 1990s pipe',
          description:
            'USGS 3DEP elevations at these geocoded points sit around 670 feet at 1901 and 1925 Overlook Ridge Drive, 677 feet at 1936 Overlook Ridge Drive, 684 feet at 1925 Fall Creek Trail, and 692 feet at 1927 Eagle Pass. This is not a hillside subdivision. Twenty feet of relief across the sample is still enough for irrigation and gutter water to collect on the low side. Valves and laterals from the Centex years fail as that clay shrinks and swells. Where a lot has a pool, keep spray off the deck. The two accounts checked for a pool flag did not list one. Check the account you are standing on.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Ridgewood Estates site assessment, including sidewalk heads, foundation beds, and whether any zone faces a public trail',
        'Flow, pressure, and runtime diagnosis, and a check that the controller matches the Keller even or odd day for the house number',
        'Repair and upgrade recommendations that fit the city watering ordinance and the soil actually in that yard',
        'Implementation, cleanup, and zone testing so spray stays off pavement',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Is Ridgewood Estates the same as Fall Creek Estates or Bear Creek Park?',
          answer:
            'No. This page is Ridgewood Estates, neighborhood code 3K340P, with sampled homes on Overlook Ridge Drive, Fall Creek Trail, and Eagle Pass in Keller ZIP 76248. Fall Creek Trail is a street name inside this subdivision. Fall Creek Estates is the place name the City of Keller uses for an undeveloped 1.6-acre Little Bear Creek park site. The city’s trail mileage page describes a Little Bear Creek segment near Fall Creek Estates along Rufe Snow Drive. Bear Creek Park is a 44-acre city park at 400 Bear Creek Park Road with Big Bear Creek and a pond. Confirm a specific lot on the appraisal roll before you assume it touches a trail or the park.'
        },
        {
          question: 'Which Keller watering days apply on Overlook Ridge Drive or Fall Creek Trail?',
          answer:
            'Ridgewood Estates addresses in this sample are residential accounts in the City of Keller. Even-numbered addresses water Wednesday and Saturday. Odd-numbered addresses water Thursday and Sunday. There is no watering on Monday, and automatic irrigation is not allowed between 10 a.m. and 6 p.m. City ordinance section 19-1605 also allows a handheld hose, drip irrigation, a soaker hose, or a tree bubbler any day. Broken heads, misting from high pressure, spray onto a street, and water running down the street are prohibited. Drought stages from the Tarrant Regional Water District can add tighter rules. Confirm the current notice on the city’s water restrictions page before you change a controller. We do not guess the stage from a neighboring city.'
        },
        {
          question: 'Why can’t the whole street use one sprinkler schedule?',
          answer:
            'Overlook Ridge Drive alone hits more than one soil in this sample. Leson clay at 1901 Overlook Ridge Drive cracks when dry and then seals. Ponder clay loam at 1925 Overlook Ridge Drive has a shallow clay-loam cap over slowly permeable clay. Crosstell at 1936 Overlook Ridge Drive, and at the sampled Eagle Pass and Fall Creek Trail points, has a thin sandy cap over tight clay. Shade, head tilt, and the drop from about 692 feet on Eagle Pass to about 670 feet on the west end of Overlook Ridge change the result again. We test the zones that are actually in the ground. Cycle-and-soak and matched nozzles usually fix the pattern. If the water is coming from a downspout or a low side yard, drainage is the next conversation.'
        },
        {
          question: 'Can you repair a 1990s Centex system without replacing it?',
          answer:
            'Often yes. Sampled deeds list Centex Homes or Centex Real Estate Corp as a previous owner between 1995 and 1998. We diagnose broken heads, leaking valves, wiring faults, controller errors, and pressure problems on that original layout before recommending a replacement. A repair that stays inside the existing zones is a different scope from a new system or a moved main line. Many dry spots are a tilted head, a clogged nozzle, or a runtime that was copied from the house across the street. Call (817) 304-7896. We are licensed irrigator LI22462.'
        },
        {
          question: 'What do repairs, drip, and drainage typically cost here?',
          answer:
            'Neighborhood pages on this site use these typical planning ranges: irrigation repair $180–$500, drip conversion or expansion $400–$1,400, and drainage planning and install $1,900–$7,500. Access, pipe condition, and grade change the price. An on-site quote is required. These figures are planning ranges, not a bid, and they are not a count of work we have done in Ridgewood Estates.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Oakmont Hills',
          description:
            'Early-2000s custom lots in north Keller, ZIP 76262, on Bantry Drive and Barrington Drive, with Crosstell and Gasil soils and association ponds.',
          link: '/keller/oakmont'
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
          title: 'Irrigation Repair in Keller',
          description: 'Zone diagnostics, valve and wiring faults, and controllers that no longer match Keller watering days.',
          link: '/keller/irrigation-repair-services-in-keller-tx'
        },
        {
          title: 'Sprinkler System Check-Up in Keller',
          description: 'A zone-by-zone pass for tilted heads, misting, and runtimes that were copied across different soils.',
          link: '/keller/sprinkler-system-check-up-services-in-keller-tx'
        },
        {
          title: 'French Drains',
          description: 'Collection for side-yard lows and downspouts where Leson or Crosstell clay will not take a long cycle.',
          link: '/services/french-drains'
        }
      ]}
      attractions={[
        {
          name: 'Ridgewood Estates on TAD',
          url: 'https://www.tad.org/search-results?query=RIDGEWOOD%20ESTATES&searchType=SubdivisionName',
          description:
            'Tarrant Appraisal District search for Ridgewood Estates in Keller. Confirm the property city and neighborhood code so a different Ridgewood is not mixed in.'
        },
        {
          name: 'Keller trail mileage',
          url: 'https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/hike-bike-trail-mileage',
          description:
            'City mileage for Little Bear Creek, including the segment along Rufe Snow Drive to a trail near Fall Creek Estates and the North Tarrant Parkway connection.'
        },
        {
          name: 'Little Bear Creek park site',
          url: 'https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/keller-parks-and-open-space/little-bear-creek-undeveloped',
          description:
            'The city lists this 1.6-acre site as undeveloped and places it in Fall Creek Estates, which is not the Ridgewood Estates plat.'
        },
        {
          name: 'Bear Creek Park',
          url: 'https://www.cityofkeller.com/services/parks-recreation/parks-and-trails/keller-parks-and-open-space/bear-creek-park',
          description:
            'A 44-acre city park at 400 Bear Creek Park Road with Big Bear Creek, a pond, and a 0.6-mile trail. It is a Keller park, not a Ridgewood Estates common area.'
        },
        {
          name: 'Keller water restrictions',
          url: 'https://www.cityofkeller.com/services/public-works/environmental-services/water-restrictions',
          description:
            'The city’s year-round twice-weekly schedule, the 10 a.m. to 6 p.m. shutoff, and the rules against broken heads and water running into the street.'
        },
        {
          name: 'Leson, Ponder, and Crosstell soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/L/LESON.html',
          description:
            'USDA official series descriptions. Leson is the cracking clay. Ponder is the clay loam. Crosstell, the thin sandy cap over clay, is documented on the Crosstell series page.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Ridgewood Estates is in the{' '}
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
            , which Tarrant Appraisal District lists on these accounts. Sampled homes are in ZIP 76248. A listing
            direction for one Fall Creek Trail house uses North Tarrant Parkway, Rufe Snow Drive, Bursey Road, and
            Beeding Lane. The city trail page describes Little Bear Creek connections on that same Rufe Snow and North
            Tarrant Parkway corridor, near Fall Creek Estates. Confirm a school campus for a specific address with the
            district lookup. We do not treat a listing’s school names as a current assignment.
          </p>
          <p>
            Outdoor watering follows Keller&apos;s current notice. Our{' '}
            <a href="/keller/irrigation-repair-services-in-keller-tx" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              Keller irrigation repair
            </a>{' '}
            and{' '}
            <a href="/keller/sprinkler-system-check-up-services-in-keller-tx" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              Keller sprinkler system check-up
            </a>{' '}
            pages cover the citywide version of this work, and{' '}
            <a href="/services/french-drains" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              French drains
            </a>{' '}
            cover side yards that stay wet after the clay seals. North Keller readers looking for a different plat can
            use{' '}
            <a href="/keller/oakmont" className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4">
              Oakmont Hills sprinkler and drainage service
            </a>
            . Soil context for the map units here is the USDA{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/L/LESON.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Leson
            </a>
            ,{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/P/PONDER.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Ponder
            </a>
            , and{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CROSSTELL.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Crosstell
            </a>{' '}
            series. The city ordinance is Article XIV of the Keller{' '}
            <a
              href="https://library.municode.com/tx/keller/codes/code_of_ordinances?nodeId=PTIICO_CH19WASE_ARTXIVWACODRCO"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              code of ordinances
            </a>
            . Call (817) 304-7896.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Ridgewood Estates?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
