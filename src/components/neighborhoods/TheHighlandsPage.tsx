import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';
import { curatedReviews } from '@/data/curated-reviews';

const fortWorthReview = curatedReviews.find((review) => review.location === 'Fort Worth');
const kellerReview = curatedReviews.find((review) => review.location === 'Keller');
const colleyvilleReview = curatedReviews.find((review) => review.location === 'Colleyville');

const curatedReviewItems = [fortWorthReview, kellerReview, colleyvilleReview]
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

export default function TheHighlandsPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Trophy Club"
      citySlug="trophy-club"
      neighborhoodName="The Highlands"
      canonicalUrl="https://sprinkleranddrains.com/trophy-club/the-highlands"
      pageTitle="The Highlands Sprinkler Repair, Drip & Drainage in Trophy Club, TX"
      metaDescription="Sprinkler repair, drip, and drainage for The Highlands in Trophy Club, TX 76262: Parkview Drive clay, Alisa Lane loam, Abbey Moor and Turnberry lots. Call (817) 304-7896."
      heroTitle="The Highlands Sprinkler Repair, Drip & Drainage"
      heroDescription="The Highlands is the 2010s-built part of Trophy Club, built inside the town’s Public Improvement District and split among three homeowner associations. Soil changes from block to block, from Branyon clay beside Parkview Drive to Ponder loam on Alisa Lane and Glasgow Drive, so a runtime that works on one street can drown or starve the next."
      introHeading="One planned district, three associations, and six different soils"
      intro={
        <>
          <p>
            The Highlands sits in the northern part of Trophy Club, Denton County, ZIP 76262. In 2007 the Town of Trophy Club
            created Public Improvement District No. 1 here, which the town describes as the first municipally bonded PID in
            Texas, and the town’s own PID page says the Highlands development is the Trophy Club PID. Lots in the district carry
            a fixed assessment that pays for the infrastructure built to open the land, and the town’s assessment page sorts
            those lots into five lot types. Since October 1, 2015, PID homes have also paid a monthly surcharge on the utility
            bill toward the operating and capital budget of the water district. We mention the PID because it explains the
            age of the housing. Homes were built after the district was formed, and the ones we looked at date from the early
            2010s. Public listing records for a house on Alisa Lane show a 2011 build year, and one on Exeter Drive shows 2013.
            A local real estate guide describes most of the Highlands as built between about 2010 and 2015. That puts a typical
            Highlands irrigation system at somewhere around eleven to sixteen years old, which is the age when valve diaphragms
            harden, rotor gears wear, and spray nozzles that were never swapped for matched-precipitation heads start to show
            dry arcs.
          </p>
          <p>
            Governance here is more layered than in a single-HOA subdivision. The town’s HOA directory lists The Highlands in
            three pieces. Neighborhoods 1, 2, 5, 6, 7, and 9 belong to The Highlands at Trophy Club association. Abbey Moor,
            Neighborhood 8, has its own association and its own management company. Turnberry, which covers Neighborhoods 3 and
            4, has a third. Each runs its own architectural review, so a change that is visible from the street, such as moving
            a head out of a front bed, adding landscape lighting, or regrading a side yard, should be cleared with the
            association that covers your lot before work starts. The Abbey Moor association states on its own site that the
            town may also require a permit for outbuildings and similar projects.
          </p>
          <p>
            The streets on this page are Trophy Club Drive, Parkview Drive, Village Trail, Highlands Drive, Alisa Lane,
            Glasgow Drive, Carrick Drive, Earl Drive, Nottingham Drive, Sherwood Drive, and Exeter Drive. We looked each one up
            in OpenStreetMap through Nominatim and all of them return as streets in Trophy Club with ZIP 76262. Texas Best
            Sprinklers, Drainage and Lighting works in the Highlands as part of our{' '}
            <Int href="/trophy-club">Trophy Club sprinkler and drainage service area</Int>. We are a licensed irrigator
            (LI22462). We do not publish a job count for any Highlands street. We walk each zone, test pressure and coverage,
            and quote through <Int href="/contact">our contact page</Int>.
          </p>
        </>
      }
      highlights={[
        'The Highlands is the Trophy Club Public Improvement District created by the town in 2007. Homes are mostly 2010s construction, so many irrigation systems are in their second decade.',
        'Three associations cover the district: The Highlands at Trophy Club (Neighborhoods 1, 2, 5, 6, 7, and 9), Abbey Moor (Neighborhood 8), and Turnberry (Neighborhoods 3 and 4).',
        'Soil point checks from the USDA Web Soil Survey found six soil series across nine streets, including Branyon clay at Parkview Drive, Navo clay loam at Trophy Club Drive, Ponder loam at Alisa Lane and Glasgow Drive, and Altoga silty clay at Nottingham Drive.',
        'Trophy Club MUD allows two assigned watering days. Even addresses water Wednesday and Saturday, odd addresses Thursday and Sunday, never on Monday and never between 10 a.m. and 6 p.m.'
      ]}
      serviceFocus={[
        'Sprinkler repair for failed valves, cracked risers, worn rotors, and nozzles that no longer match, which are the usual faults on systems installed in the early 2010s.',
        'Separate runtimes for clay lots near Parkview Drive and Highlands Drive and for loam lots near Alisa Lane and Glasgow Drive, so one program is not forced onto soils that behave differently.',
        'Drip conversion at foundations and planting beds, which TCMUD allows on any day except Monday, to keep slab-edge clay at a steadier moisture level.',
        'Controller programming that matches the TCMUD even and odd assignment for the house number, with rain and freeze sensors added where the hardware allows.',
        'Drainage planning for patio lows, downspout discharge, and side-yard runoff on lots with very slowly permeable clay beneath the lawn.'
      ]}
      localTips={[
        'Find the last digit of your street number. Even digits water Wednesday and Saturday, odd digits Thursday and Sunday. Monday is off for everyone, and sprinklers stay off from 10 a.m. to 6 p.m. on any day.',
        'Soaker hoses and drip lines may run any day except Monday, and a hand-held hose may be used any time. Put foundation beds and trees on drip so your two spray days go to turf.',
        'Check which soil you are on before you copy a neighbor’s runtime. A clay lot near Parkview Drive needs short repeat cycles. A loam lot near Alisa Lane takes water faster and tolerates a longer first pass.',
        'Ask your association before changing anything visible from the street. Abbey Moor, Turnberry, and the main Highlands association each keep their own architectural request process.',
        'New sod or seed can water daily for the first 30 days only with a variance from the district, and Monday and the 10 a.m. to 6 p.m. window still apply.',
        'Update the controller when the seasons change. Water is Awesome publishes weekly advice for North Texas lawns, and a summer program left running through October wastes water.'
      ]}
      trustCards={[
        {
          title: 'Eleven to sixteen years of wear',
          description:
            'Most Highlands homes date from about 2010 to 2015. Valve diaphragms, rotor gears, and pop-up seals are in the age range where we see leaks, stuck zones, and tilted heads. We replace what has failed and leave the rest alone.'
        },
        {
          title: 'Three associations, one set of water rules',
          description:
            'Architectural review depends on which of the three associations covers your lot, but watering days are set by the water district. We confirm both before we propose a change.'
        },
        {
          title: 'Soil-specific runtimes',
          description:
            'A USDA Web Soil Survey point check at each street returned different map units, from very slowly permeable clay to loam. We set cycle length and soak time for the soil you actually have.'
        },
        {
          title: 'Drip at the slab',
          description:
            'Branyon, Navo, Wilson, and the other clay soils here swell and crack with moisture swings. A drip line at the foundation keeps the swings smaller than a spray head can.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a named Highlands street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Highlands street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Outdoor lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting at trees and walkways, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Branyon clay at Parkview Drive and Highlands Drive',
          description:
            'Point checks at Parkview Drive and Highlands Drive returned Branyon clay, at 0 to 1 percent slope and 1 to 3 percent slope. The USDA series description calls Branyon moderately well drained and very slowly permeable, with high runoff on slopes under 1 percent and very high runoff from 1 to 3 percent. Water enters rapidly when the clay is dry and cracked and very slowly when it is moist. In the survey data, Branyon has the highest shrink-swell figure of any soil on this page, about 10 percent linear extensibility in the top 31 centimeters. On this soil, run short cycles with a soak gap, and expect the first minutes of a dry-season cycle to disappear into cracks.'
        },
        {
          title: 'Navo clay loam on Trophy Club Drive',
          description:
            'The point check on Trophy Club Drive, close to Glasgow Drive, returned Navo clay loam, 1 to 3 percent slopes. Navo is moderately well drained with medium runoff and very slow permeability, and the survey lists a clay-loam surface layer about 13 centimeters deep over a heavier subsoil. That thin surface layer fills quickly. Once it is wet, additional minutes of spray mostly leave the yard as runoff toward the street.'
        },
        {
          title: 'Ponder loam on Alisa Lane and Glasgow Drive',
          description:
            'Alisa Lane and Glasgow Drive both returned Ponder loam, 0 to 1 percent slopes. Ponder is moderately well drained with medium runoff and slow permeability. Its top 15 centimeters has a higher saturated conductivity figure in the survey than the Branyon or Sanger surface layers, so these lots accept a first pass more readily. The subsoil below is still clay-rich, so water can perch there after long cycles. A moderate cycle length with one soak gap usually fits better than the very short cycles clay lots need.'
        },
        {
          title: 'Wilson clay loam on Carrick Drive and Earl Drive',
          description:
            'Carrick Drive and Earl Drive both returned Wilson clay loam, 0 to 1 percent slopes. The USDA description says Wilson is moderately well drained and very slowly permeable, with high runoff on level ground and very slow internal drainage. It adds that the surface layer and upper subsoil are saturated for 10 to 30 days at a time in winter and spring. Lots on Wilson can stay soft after wet weeks, which is a reason to switch off a controller or rely on a rain sensor in cool months.'
        },
        {
          title: 'Altoga silty clay on Nottingham Drive, Sanger clay on Village Trail',
          description:
            'Nottingham Drive returned Altoga silty clay, 2 to 5 percent slopes, a well-drained soil with moderate permeability and low runoff on gentle slopes. That is a faster-draining profile than Earl Drive, which is less than a quarter mile away and returned Wilson. Village Trail returned Sanger clay, 1 to 3 percent slopes, which the USDA describes as well drained but very slowly permeable and cracking when dry. Soil maps are drawn at a scale that cannot resolve a single lot, so treat each result as the likely soil near that street and not a guarantee for your yard.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Highlands site assessment: which association covers the lot, what the water bill says about the district, and which soil the yard sits on',
        'Pressure, flow, and zone-by-zone coverage tests, with the controller checked against the even or odd assignment for the house number',
        'Repair and upgrade options sorted by what has failed and what is only aging, with drip proposed for foundations and beds',
        'Implementation, cleanup, and zone testing so spray stays on turf and off walks, drives, and the street',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which part of The Highlands does this page cover?',
          answer:
            'It covers the Highlands PID area of Trophy Club in ZIP 76262, which the town splits into three associations: The Highlands at Trophy Club for Neighborhoods 1, 2, 5, 6, 7, and 9, Abbey Moor for Neighborhood 8, and Turnberry for Neighborhoods 3 and 4. The streets we checked are Trophy Club Drive, Parkview Drive, Village Trail, Highlands Drive, Alisa Lane, Glasgow Drive, Carrick Drive, Earl Drive, Nottingham Drive, Sherwood Drive, and Exeter Drive. For Hogan’s Glen, The Lakes, and Old Town, see their own pages from the Trophy Club hub.'
        },
        {
          question: 'Which days can I water in The Highlands?',
          answer:
            'Trophy Club MUD publishes a year-round schedule. Addresses ending in an even digit water Wednesday and Saturday, and odd digits water Thursday and Sunday. Commercial accounts water Tuesday and Friday. No one waters on Monday, and sprinkler watering is not allowed between 10 a.m. and 6 p.m. Soaker hoses and drip irrigation may run any day except Monday, and a hand-held hose or bucket may be used at any time. The town also adopted its own conservation and drought plan for residents inside the PID in April 2014, so confirm the current notice from the water district or the town if your bill or a mailer says otherwise.'
        },
        {
          question: 'Do I need a permit for sprinkler work in The Highlands?',
          answer:
            'The Town of Trophy Club lists irrigation among the permit applications it takes, and a new or expanded system should be checked with the permit desk at Town Hall, 1 Trophy Wood Drive, before work starts. Replacing a head, a valve, or a section of pipe inside an existing layout does not usually change the permitted scope. Visible changes can also need approval from your association. Call 811 before any digging so public utility lines are marked. We do not file permit or association paperwork unless that is agreed in writing.'
        },
        {
          question: 'Why does one side of my lawn stay wet while the other dries out?',
          answer:
            'In The Highlands that pattern usually comes from soil and slope. A lot on Branyon or Wilson clay accepts water slowly once it is damp and sheds the rest toward the street, while a lot on Ponder loam or Altoga silty clay takes water faster. Zones that mix sun and shade, or turf and bed, make it worse. We check each zone for matched nozzles, head spacing, and runtime before recommending more water.'
        },
        {
          question: 'How old is my Highlands sprinkler system, and what usually fails first?',
          answer:
            'Most Highlands homes were built from about 2010 to 2015, so systems are typically eleven to sixteen years old. The faults we expect at that age are valve diaphragms that no longer seal, rotor gears that stick, nozzles that no longer match their neighbors, and risers cracked by mowers. A first visit usually settles which of those you have, and we replace only what has failed.'
        },
        {
          question: 'Does the PID change how my irrigation is billed or permitted?',
          answer:
            'The PID adds an assessment and a monthly utility surcharge, which are billing items from the town and the water district. They do not change how a sprinkler repair is done. What the PID does change is the conservation plan, because the town adopted its own plan for residents inside the district in 2014. If you are unsure which notice applies to your address, ask the water district or the town before you reprogram a controller.'
        },
        {
          question: 'What do repairs, drip, and drainage usually cost?',
          answer:
            'Our planning ranges are $180 to $500 for irrigation repair, $400 to $1,400 for drip conversion or expansion, and $1,900 to $7,500 for drainage planning and installation. These are planning ranges and not a bid. Lot size, access, pipe condition, grade, and association rules change the price, and we quote only after walking the property.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Trophy Club',
          description: 'The town hub for sprinkler repair, drip, drainage, and the Trophy Club neighborhoods we publish.',
          link: '/trophy-club'
        },
        {
          name: "Hogan's Glen",
          description: 'A Trophy Club community with its own association and street layout, covered on its own page.',
          link: '/trophy-club/hogans-glen'
        },
        {
          name: 'The Lakes of Trophy Club',
          description: 'A Trophy Club community with its own association and street layout, covered on its own page.',
          link: '/trophy-club/the-lakes'
        },
        {
          name: 'Old Town',
          description: 'The older part of Trophy Club near the country club and Trophy Club Park, covered on its own page.',
          link: '/trophy-club/old-town'
        },
        {
          name: 'Glenwyck Farms',
          description: 'A Westlake neighborhood near Trophy Club, covered on its own page.',
          link: '/westlake/glenwyck-farms'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Valves, rotors, risers, and nozzles on Highlands systems from the early 2010s.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation and bed drip for the clay soils around Parkview Drive and Trophy Club Drive.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Patio lows, downspouts, and runoff on very slowly permeable Branyon, Navo, and Wilson clay.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Trophy Club MUD watering schedule',
          url: 'https://www.tcmud.org/watering-schedule',
          description:
            'The district’s assigned days, the 10 a.m. to 6 p.m. restriction, the Monday rule, and the 30-day new-grass variance.'
        },
        {
          name: 'Town of Trophy Club PID page',
          url: 'https://www.trophyclub.org/361/Public-Improvement-District-PID',
          description: 'The town’s explanation of Public Improvement District No. 1, which is The Highlands development.'
        },
        {
          name: 'Trophy Club HOA directory',
          url: 'https://www.trophyclub.org/BusinessDirectoryII.aspx?lngBusinessCategoryID=26',
          description:
            'The town’s list that shows which association and management company covers Highlands Neighborhoods 1 through 9.'
        },
        {
          name: 'Independence Park',
          url: 'https://www.trophyclub.org/474/Independence-Park',
          description:
            'A 23-acre town park on both sides of Parkview Drive, with ball fields, courts, and a pathway system. The town community pool is at 500 Parkview Drive.'
        },
        {
          name: 'USDA Web Soil Survey',
          url: 'https://websoilsurvey.nrcs.usda.gov/',
          description:
            'The official soil maps and data we used for the street-by-street soil checks on this page. Enter your own address to see your map unit.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            The Highlands is close to its own civic anchors. The town runs{' '}
            <Ext href="https://www.trophyclub.org/474/Independence-Park" dark>
              Independence Park
            </Ext>{' '}
            on both sides of Parkview Drive, and the town community pool is at 500 Parkview Drive. Northwest ISD campuses in
            the district include{' '}
            <Ext href="https://beck.nisdtx.org/" dark>
              Samuel Beck Elementary
            </Ext>{' '}
            at 401 Parkview Drive,{' '}
            <Ext href="https://lakeview.nisdtx.org/" dark>
              Lakeview Elementary
            </Ext>{' '}
            at 100 Village Trail, and{' '}
            <Ext href="https://medlin.nisdtx.org/" dark>
              Medlin Middle School
            </Ext>{' '}
            at 601 Parkview Drive. Water service and watering rules come from{' '}
            <Ext href="https://www.tcmud.org/" dark>
              Trophy Club Municipal Utility District No. 1
            </Ext>{' '}
            at 100 Municipal Drive. The district buys wholesale water from the City of Fort Worth and keeps Monday off the
            schedule so its tanks can refill.
          </p>
          <p>
            Permits and PID questions go to Town Hall at 1 Trophy Wood Drive through the{' '}
            <Ext href="https://www.trophyclub.org/187/Permitting" dark>
              town permitting page
            </Ext>
            , and the town’s{' '}
            <Ext href="https://www.trophyclub.org/384/Water-Conservation-Restrictions" dark>
              water conservation page
            </Ext>{' '}
            explains the plan it adopted for residents inside the PID. If you are choosing between neighborhoods in town, the{' '}
            <Int href="/trophy-club" dark>
              Trophy Club hub
            </Int>{' '}
            lists every area we cover. For equipment and repair questions, our{' '}
            <Int href="/services/irrigation-repair" dark>
              irrigation repair
            </Int>{' '}
            and{' '}
            <Int href="/services/sprinkler-system-check-up" dark>
              sprinkler system check-up
            </Int>{' '}
            pages explain what a visit covers.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in The Highlands?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
