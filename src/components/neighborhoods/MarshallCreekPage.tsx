import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';
import { curatedReviews } from '@/data/curated-reviews';

const fortWorthReview = curatedReviews.find((review) => review.location === 'Fort Worth');
const kellerReview = curatedReviews.find((review) => review.location === 'Keller');
const southlakeReview = curatedReviews.find((review) => review.location === 'Southlake');

const curatedReviewItems = [fortWorthReview, kellerReview, southlakeReview]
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

export default function MarshallCreekPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Roanoke"
      citySlug="roanoke"
      neighborhoodName="Marshall Creek"
      canonicalUrl="https://sprinkleranddrains.com/roanoke/marshall-creek"
      pageTitle="Marshall Creek Sprinkler Repair, Drip & Drainage in Roanoke, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Marshall Creek homes in Roanoke, TX 76262, on Sycamore Lane, Elm Lane, Hackberry Lane, Ivy Lane, and Lakeview Road. 1970s cottages beside new infill. Call (817) 304-7896."
      heroTitle="Marshall Creek Sprinkler Repair, Drip & Drainage"
      heroDescription="Marshall Creek is a mixed-age Roanoke neighborhood in ZIP 76262. Small 1970s and 1980s houses on roughly quarter-acre lots sit beside new homes built since 2015 on lots about half that size, along Sycamore Lane, Elm Lane, Hackberry Lane, Ivy Lane, and Lakeview Road. Soil changes from Branyon and Sanger clay to gravelly Somervell loam within a few blocks."
      introHeading="Quarter-acre cottage lots next to half-size infill lots, on three different soils"
      intro={
        <>
          <p>
            Marshall Creek is a small residential neighborhood in the City of Roanoke, Denton County, ZIP 76262. The taxing
            units on its homes, according to a public-records roll-up of the Denton Central Appraisal District, are Denton
            County, Northwest ISD, and the City of Roanoke. Public-records sites draw its boundary differently, so the home
            count they publish ranges from about 110 to about 143. OpenStreetMap, searched through Nominatim, finds Sycamore
            Lane, Elm Lane, Hackberry Lane, Ivy Lane, Lakeview Road, Marshall Creek Road, and Schooling Road in Roanoke
            ZIP 76262. This page is about the houses on the first five of those streets. Some map results label parts of
            Marshall Creek Road and Lakeview Road with Trophy Club because the town boundaries sit close together, so confirm
            from your water bill which utility serves your address before you use any city schedule.
          </p>
          <p>
            What sets Marshall Creek apart from most neighborhoods we cover is the range of ages on a single street. We read
            the county property-record summaries for Sycamore Lane, Elm Lane, Hackberry Lane, Ivy Lane, and Lakeview Road
            on December 9, 2026. Across the 102 rows that listed a year built, 23 homes date from the 1970s, 25 from the
            1980s, 21 from the 1990s, 6 from the 2000s, 17 from the 2010s, and 10 from the 2020s. The summaries give a median
            year built of 1984 for Sycamore Lane, 2017 for Elm Lane, 1985 for Hackberry Lane, 1999 for Ivy Lane, and 1989 for
            Lakeview Road. Those summaries are third-party roll-ups, and a few rows are missing a year or an acreage, so treat
            the tallies as a sample and not as a census. They are enough to show the pattern.
          </p>
          <p>
            The lot sizes show the same split. Of the rows that list an acreage, 45 are about 0.229 acre, or roughly 10,000
            square feet, and 35 are about 0.11 acre, or roughly 5,000 square feet. That is consistent with a lot about 100
            feet wide being cut into two lots about 50 feet wide, and it matches what the addresses show. On Elm Lane, 16 of
            the 22 records are on lots of about 0.11 acre, and 13 of the 21 with a year built date from 2015 through 2023. On
            Sycamore Lane, 101 Sycamore Lane is a 2019 house of about 2,318 square feet on 0.229 acre, while 104 Sycamore
            Lane is a 1975 house of about 720 square feet on the same size lot. On Hackberry Lane, 100 and 102 Hackberry Lane
            are 2022 houses of about 2,188 and 2,127 square feet on 0.114 acre, a few doors from 1980 and 1981 houses of
            under 1,400 square feet on 0.229 acre. A sprinkler system on one of those lots has almost nothing in common
            with its neighbor&apos;s system, even if the two share a fence.
          </p>
          <p>
            Texas Best Sprinklers, Drainage and Lighting services Marshall Creek as part of our{' '}
            <Int href="/roanoke">Roanoke sprinkler and drainage work</Int>. We are a licensed irrigator (LI22462). We do not
            claim a count of jobs on Sycamore Lane or any other street here. We walk each zone, test pressure and coverage,
            and quote through <Int href="/contact">our contact page</Int>. If you are comparing neighborhoods, the other
            Roanoke pages on this site are <Int href="/roanoke/fairway-ranch">Fairway Ranch</Int> and{' '}
            <Int href="/roanoke/briarwyck">Briarwyck</Int>, which are newer planned communities with their own lot patterns.
          </p>
        </>
      }
      highlights={[
        'Marshall Creek is a City of Roanoke neighborhood in Denton County, ZIP 76262, served by Northwest ISD per the appraisal roll-up. Streets confirmed in OpenStreetMap: Sycamore Lane, Elm Lane, Hackberry Lane, Ivy Lane, Lakeview Road, Marshall Creek Road, and Schooling Road.',
        'Property-record summaries for five streets show homes from the 1970s through the 2020s on the same blocks. Of 102 rows with a year built, 48 are from the 1970s and 1980s and 27 are from 2010 or later. Lots are about 0.229 acre or about 0.11 acre.',
        'Soil point checks found Branyon clay, 0 to 1 percent slopes, at Sycamore Lane. Sanger clay, 1 to 3 percent slopes, was found at Elm Lane, Hackberry Lane, and Lakeview Road. Somervell gravelly loam, 1 to 5 percent slopes, was found at Ivy Lane.',
        'Roanoke is a wholesale water customer of Fort Worth and limits outdoor watering to two assigned days a week. Addresses ending in an odd number water Sunday and Thursday. Even addresses water Saturday and Wednesday. No Monday watering, and no sprinklers from 10 a.m. to 6 p.m.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, leaking valves, buried nozzles, and dry bands on lots from every decade between the 1970s and the 2020s.',
        'First-visit diagnosis of systems that were added, extended, or abandoned when a cottage was replaced or an infill house was built next door.',
        'Nozzle matching and arc changes on half-size lots so spray stays off the neighbor, the fence, the driveway, and the street.',
        'Drip conversion at foundations and planting beds, which Roanoke allows on any day and at any time, so slab-edge clay does not swing between soaked and cracked.',
        'Drainage planning for patio lows on Branyon clay, runoff off Sanger clay slopes, and fast-draining gravelly loam where the soil dries out between cycles.'
      ]}
      localTips={[
        'Use the last digit of your street number. Odd numbers water Sunday and Thursday. Even numbers water Saturday and Wednesday. Monday is off, and sprinklers stay off from 10 a.m. to 6 p.m. on every day.',
        'Handheld hose, drip, soaker hose, and tree bubbler may be used on any day and at any hour under the city rule. Use that for foundations, trees, and shrub beds, and keep spray on turf during your assigned days.',
        'Set different runtimes on different soils. On Branyon and Sanger clay, split watering into short cycles so water can soak in instead of sheeting off. On Ivy Lane gravelly loam, water drains quickly and needs shorter gaps between cycles.',
        'On a 50-foot-wide lot, check every head along the side fences after mowing. A head tilted a few degrees puts water on the neighbor\'s wall or on the street instead of on your turf.',
        'If you own an older cottage on a 0.229-acre lot, find out what is actually buried before you add zones. Do not assume the system matches the house age. Some lots may have an add-on system and some may have none.',
        'New turf is discouraged under the city rule, and sod, seed, or hydromulch needs a variance from the city. Ask the city before you replace a large lawn.'
      ]}
      trustCards={[
        {
          title: 'Cottages and infill on one street',
          description:
            'Sycamore, Elm, and Hackberry include 1970s houses under 1,000 square feet beside 2019 to 2023 houses over 2,000 square feet. We diagnose each yard as its own system.'
        },
        {
          title: 'Roanoke days, not a Trophy Club guess',
          description:
            'Addresses on City of Roanoke water follow the city schedule. Odd numbers water Sunday and Thursday, even numbers Saturday and Wednesday, with Monday off. Confirm your utility before you program a clock.'
        },
        {
          title: 'Three soils within a few blocks',
          description:
            'Branyon clay on Sycamore, Sanger clay on Elm, Hackberry, and Lakeview, and Somervell gravelly loam on Ivy. They take water at very different rates, so one runtime across the neighborhood is wrong somewhere.'
        },
        {
          title: 'Drip at the slab',
          description:
            'Branyon and Sanger are clay soils that crack when dry and take water slowly once wet. A drip line or soaker at the foundation keeps moisture steadier without spraying brick.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a named Marshall Creek street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Marshall Creek street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Outdoor lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting at trees and walkways, nearby DFW project photo'
        }
      ]}
      caseStudy={{
        heading: 'Featured work for homes like these in Marshall Creek',
        title: 'A 1970s cottage lot has one old zone while the new house next door waters twice as often',
        image: '/assets/images/optimized/Irrigation-Repair.png',
        imageAlt: 'Irrigation diagnostic and repair work on a North Texas residential system',
        locationNote:
          'Composite of typical Roanoke and nearby DFW service. Not a named Marshall Creek address.',
        body: 'A common Marshall Creek call comes from a cottage-era lot, roughly a quarter acre with a small house, where the system was added piecemeal. One zone covers the front, one the back, and a drip line was run to a bed years ago and never checked. A controller is programmed for every day, because the owner remembers an older rule, while Roanoke now limits sprinkler use to two assigned days with Monday off. On clay, the first pass sheets toward the street. On a gravelly loam block, the lawn dries between visits. We start by finding out what is actually buried: valve count, zone coverage, pressure at the head, and where water is landing. Then we match nozzles, split the runtime into short cycles that fit the city days, move foundation beds to drip, and describe any drainage scope after we have walked the grade. Final scope comes from the walk, not from this example.'
      }}
      considerations={[
        {
          title: 'Branyon clay on Sycamore Lane',
          description:
            'A soil point check at Sycamore Lane returned Branyon clay, 0 to 1 percent slopes. The USDA official series description calls Branyon very deep, moderately well drained, and very slowly permeable, on nearly level to very gently sloping stream terraces, with high runoff on slopes under 1 percent. Water enters rapidly when the soil is dry and cracked and very slowly once it is moist. A lot with a flat patio can hold water against the slab after rain, and a long first cycle runs off the surface. Short cycles with soak time between them work better, and a point check near a unit boundary can differ lot by lot.'
        },
        {
          title: 'Sanger clay on Elm, Hackberry, and Lakeview',
          description:
            'Point checks at Elm Lane, Hackberry Lane, and Lakeview Road returned Sanger clay, 1 to 3 percent slopes. The USDA official series description calls Sanger very deep, well drained, and very slowly permeable, with slow to medium runoff, and it notes that water enters rapidly when the soil is dry and cracked and very slowly when it is moist. The slope is gentle, but enough to move water from a high front lawn toward the street or a neighbor. Cycle-and-soak programming and matched nozzles reduce runoff on those lots.'
        },
        {
          title: 'Somervell gravelly loam on Ivy Lane',
          description:
            'The point check at Ivy Lane returned Somervell gravelly loam, 1 to 5 percent slopes. The USDA official series description calls Somervell moderately deep, well drained, and moderately permeable, with rapid runoff, formed in very gravelly loamy sediments. It behaves differently from the clay a few blocks away. Water moves through it faster, so a lawn there can dry out between assigned days even though the same controller schedule looks right on Sycamore Lane. Runtimes are set by zone and soil, not by neighborhood.'
        },
        {
          title: 'Small lots, big consequences for overspray',
          description:
            'On lots of about 0.11 acre, which is roughly 5,000 square feet, a single mis-set head can reach a neighbor\'s fence, the street, or a driveway. Roanoke is a wholesale water customer of Fort Worth and limits outdoor watering to two assigned days a week, so each cycle counts. We match nozzles to the actual throw and set arcs so spray stays on turf.'
        },
        {
          title: 'Mixed ages mean mixed systems',
          description:
            'Houses here range from 1971 to 2024 on the same streets. A 1970s cottage may have no original system or a partial add-on, and a 2022 house may have a system installed by the builder that was never tuned to the actual yard. Backflow devices, valve boxes, and pipe routes should be inspected on the walk, because we cannot infer them from the year built.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Marshall Creek site assessment, including what is buried, which zones face a fence, the street, or a neighbor, and which soil you are on',
        'Pressure, flow, and runtime diagnosis, plus a check that the controller matches the Roanoke odd or even assignment for the house number',
        'Repair and upgrade recommendations that fit the city watering rules, with drip at foundations and beds',
        'Implementation, cleanup, and zone testing so spray stays off the neighbor, the drive, and the street',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which streets and years does this Marshall Creek page cover?',
          answer:
            'It covers the Marshall Creek neighborhood in the City of Roanoke, ZIP 76262, with a focus on Sycamore Lane, Elm Lane, Hackberry Lane, Ivy Lane, and Lakeview Road. Property-record summaries for those streets list homes built from 1971 through the 2020s, with the largest groups from the 1970s and 1980s and a second group built since 2015. Marshall Creek Road and Schooling Road are also in Roanoke on OpenStreetMap, but we have not sampled their houses for this page.'
        },
        {
          question: 'Which watering days apply in Marshall Creek?',
          answer:
            'If your address is on City of Roanoke water, the city limits sprinkler use to two assigned days a week. Residential addresses ending in 1, 3, 5, 7, or 9 water Sunday and Thursday. Addresses ending in 2, 4, 6, 8, or 0 water Saturday and Wednesday. Non-residential customers water Tuesday and Friday. No watering is allowed on Monday, and sprinklers are off from 10 a.m. to 6 p.m. Handheld hose, drip, soaker hose, and tree bubbler may run any day. Call 817-491-6099 with questions, and confirm the current notice on the city page before you change a clock.'
        },
        {
          question: 'Why does my lawn run off in one spot and dry out in another?',
          answer:
            'The soil changes across Marshall Creek. Sycamore Lane maps to Branyon clay, which is very slowly permeable and sits on nearly level ground. Elm Lane, Hackberry Lane, and Lakeview Road map to Sanger clay on a gentle slope. Ivy Lane maps to a gravelly loam that drains much faster. A runtime that works on one soil overwaters or underwaters the next. We set runtimes by zone after we see where water goes.'
        },
        {
          question: 'My house is from the 1970s. Does it already have a sprinkler system?',
          answer:
            'We cannot tell from the year built. Some cottage lots in older parts of town have no system, some have a partial add-on, and some have a full system installed by a later owner. We locate the valves and test zones before we recommend anything, and we describe what we found so you can choose between repair, a partial upgrade, or a new design from a licensed irrigator.'
        },
        {
          question: 'Do I need city approval for sprinkler or drainage work?',
          answer:
            'New or expanded irrigation connected to city water may require a city permit or inspection, and rules change. Ask the City of Roanoke before you start, and ask us what documentation we need from you. Ordinary head and valve repairs that stay inside the existing layout usually do not change the system, but we still describe the scope before work starts. Call 811 before any digging.'
        },
        {
          question: 'What do repairs, drip, and drainage typically cost here?',
          answer:
            'Neighborhood pages on this site use these typical planning ranges: irrigation repair $180–$500, drip conversion or expansion $400–$1,400, and drainage planning and install $1,900–$7,500. Lot size, pipe condition, soil, access, and grade change the price. An on-site quote is required. These figures are planning ranges, not a bid, and they are not a count of work in Marshall Creek.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Fairway Ranch',
          description:
            'A newer planned Roanoke community with its own streets, lot pattern, and clay profile, covered on its own page.',
          link: '/roanoke/fairway-ranch'
        },
        {
          name: 'Briarwyck',
          description:
            'A planned Roanoke community of 114 lots on Hackworth, Manchester, and Lancelot, covered on its own page.',
          link: '/roanoke/briarwyck'
        },
        {
          name: 'Roanoke',
          description: 'City hub for sprinkler repair, drip, drainage, and the Roanoke neighborhoods we publish.',
          link: '/roanoke'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head replacement, valve leaks, dry spots, and pressure issues on older and newer Marshall Creek lots.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation and bed drip so brick and fences stop getting soaked by leftover spray on half-size lots.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Planning for patio lows on Branyon clay and runoff that moves down a Sanger clay slope after storms.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'City of Roanoke watering restrictions',
          url: 'https://roanoketexas.gov/448/Watering-Restrictions',
          description:
            'The official assignment by last digit of the address, the 10 a.m. to 6 p.m. restriction, the any-day exceptions, and the variance rule for new turf.'
        },
        {
          name: 'Water is Awesome',
          url: 'https://waterisawesome.com/',
          description:
            'Regional weekly watering advice that helps keep a controller from staying on a peak-summer runtime into fall.'
        },
        {
          name: 'Branyon and Sanger soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/B/Branyon.html',
          description:
            'USDA official series descriptions for the clay soils mapped on Sycamore Lane and on Elm Lane, Hackberry Lane, and Lakeview Road. Sanger has its own description on the same site.'
        },
        {
          name: 'Somervell soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/S/SOMERVELL.html',
          description:
            'USDA official series description for the gravelly loam mapped at the Ivy Lane point check.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Marshall Creek is inside the{' '}
            <Ext dark href="https://roanoketexas.gov/">
              City of Roanoke
            </Ext>
            , and public-records roll-ups list Northwest ISD as its school district. Confirm the campus for a specific
            address with the district. Roanoke&apos;s water comes wholesale from Fort Worth, and the city publishes its
            twice-weekly schedule on its{' '}
            <Ext dark href="https://roanoketexas.gov/448/Watering-Restrictions">
              Lawn &amp; Landscape Irrigation Restrictions
            </Ext>{' '}
            page. The regional{' '}
            <Ext dark href="https://waterisawesome.com/">
              Water is Awesome
            </Ext>{' '}
            site offers weekly advice that is useful for adjusting a controller through the season.
          </p>
          <p>
            Our <Int dark href="/services/sprinkler-repair">sprinkler repair</Int>,{' '}
            <Int dark href="/services/drip-irrigation">drip irrigation</Int>, and{' '}
            <Int dark href="/services/drainage-solutions">drainage solutions</Int> pages cover the service in general, and the{' '}
            <Int dark href="/roanoke">Roanoke hub</Int> lists the neighborhoods we publish. For a newer planned community, see{' '}
            <Int dark href="/roanoke/fairway-ranch">Fairway Ranch</Int> or <Int dark href="/roanoke/briarwyck">Briarwyck</Int>.
            Soil context for Marshall Creek is the USDA{' '}
            <Ext dark href="https://soilseries.sc.egov.usda.gov/OSD_Docs/B/Branyon.html">
              Branyon
            </Ext>
            ,{' '}
            <Ext dark href="https://soilseries.sc.egov.usda.gov/OSD_Docs/S/SANGER.html">
              Sanger
            </Ext>
            , and{' '}
            <Ext dark href="https://soilseries.sc.egov.usda.gov/OSD_Docs/S/SOMERVELL.html">
              Somervell
            </Ext>{' '}
            series. New or altered systems should be designed by a licensed irrigator. Call (817) 304-7896.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Marshall Creek?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
