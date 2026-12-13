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

export default function FairwayRanchPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Roanoke"
      citySlug="roanoke"
      neighborhoodName="Fairway Ranch"
      canonicalUrl="https://sprinkleranddrains.com/roanoke/fairway-ranch"
      pageTitle="Fairway Ranch Sprinkler Repair, Drip & Drainage in Roanoke, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Fairway Ranch in Roanoke, TX 76262, on Highpoint Way, Broadmoor Way, and Fairway Ranch Parkway. Shallow limestone soil. Call (817) 304-7896."
      heroTitle="Fairway Ranch Sprinkler Repair, Drip & Drainage"
      heroDescription="Fairway Ranch is a 2010s master-planned community in Roanoke on the former Byron Nelson ranch. Survey data puts many lots on gravelly soil only about a foot deep over limestone, with clay slopes along Broadmoor Way, so irrigation here has to cope with thin soil, fast runoff, and rock in the trench."
      introHeading="A former cattle ranch where the soil is thin, rocky, and sloped"
      intro={
        <>
          <p>
            Fairway Ranch is a master-planned community in the City of Roanoke, Denton County, ZIP 76262, reached from Litsey
            Road. Darling Homes announced pre-sales here on October 30, 2013, describing the site as the former ranch of
            golfer Byron Nelson, with 65-foot and 75-foot lots and houses from about 2,300 to more than 4,200 square feet. The
            developer, Wilbow, says the community delivered about 500 homes with curved blocks, tree-lined streets, rolled
            curbs, and ornamental light fixtures, and later reported that Highland Homes, Perry Homes, and Drees Homes were
            closing out their final phases after seven years of sales. In practical terms, most irrigation systems in Fairway
            Ranch were installed between roughly 2014 and the end of the build-out, so they are somewhere between six and
            twelve years old. That is young enough that original components are still common and old enough that clogged
            nozzles, cracked risers, and stuck valves are showing up.
          </p>
          <p>
            The site itself is what makes irrigation here different from a flat clay subdivision. Wilbow’s marketing says the
            community sits at the highest point in Denton County overlooking pecan forest and river bottoms, and the ground
            slopes accordingly. A USDA Web Soil Survey point check at Highpoint Way, at the north end of Fairway Ranch
            Parkway, at Myers Park Trail, and at Riviera Road returned Aledo gravelly clay loam, 1 to 8 percent slopes. The
            survey lists the typical Aledo profile as only about 30 centimeters, or roughly 12 inches, to limestone bedrock,
            with hydrologic group D. A check at Champions Way and at the south end of Fairway Ranch Parkway returned
            Somervell gravelly loam, 1 to 5 percent slopes, which the survey puts at about 69 centimeters, or about 27 inches,
            to bedrock. Broadmoor Way returned Medlin-Sanger clay, 5 to 15 percent slopes, and Ranch View Way returned Sanger
            clay, 3 to 5 percent slopes. We checked one point on each street, so a given lot may differ, and soil maps are not
            drawn at the scale of a single lot.
          </p>
          <p>
            The streets we describe here are Fairway Ranch Parkway, Broadmoor Way, Highpoint Way, Ranch View Way, Champions
            Way, Champions Court, Myers Park Trail, and Riviera Road, plus Litsey Road along the edge. Each one returns in
            OpenStreetMap through Nominatim as a street in Roanoke with ZIP 76262. Texas Best Sprinklers, Drainage and Lighting
            serves Fairway Ranch as part of our{' '}
            <Int href="/roanoke">Roanoke sprinkler and drainage service area</Int>. We are a licensed irrigator (LI22462).
            We do not publish a job count for any street here. We walk each zone, test pressure and coverage, and quote through{' '}
            <Int href="/contact">our contact page</Int>.
          </p>
        </>
      }
      highlights={[
        'Darling Homes opened Fairway Ranch pre-sales in 2013 on the former Byron Nelson ranch in Roanoke, and the developer reports about 500 homes in all, so most systems are six to twelve years old.',
        'USDA survey point checks put Highpoint Way, Myers Park Trail, Riviera Road, and the north end of Fairway Ranch Parkway on Aledo gravelly clay loam, with limestone bedrock at roughly 12 inches.',
        'Broadmoor Way returned Medlin-Sanger clay on 5 to 15 percent slopes, a very slowly permeable clay that sheds water quickly. Ranch View Way returned Sanger clay, and Champions Way returned Somervell gravelly loam.',
        'The City of Roanoke allows two assigned watering days. Even addresses water Saturday and Wednesday, odd addresses Sunday and Thursday, never on Monday and never between 10 a.m. and 6 p.m.'
      ]}
      serviceFocus={[
        'Sprinkler repair for stuck valves, cracked risers, clogged nozzles, and tilted heads on systems installed in the 2010s.',
        'Drip conversion at foundations and beds, which the city allows on any day and at any time, using stakes and fittings that suit shallow rocky soil.',
        'Slope-aware runtimes with short cycles and soak gaps so water has time to enter before it runs off a grade.',
        'Controller programming that follows the Roanoke odd and even assignment for the house number, with rain and freeze sensors where the hardware allows.',
        'Drainage planning for patio lows, downspout discharge, and runoff that collects where a slope meets a greenbelt or a street.'
      ]}
      localTips={[
        'Use the last digit of your street number. Even digits water Saturday and Wednesday, odd digits Sunday and Thursday. Monday is off, and sprinklers stay off from 10 a.m. to 6 p.m. on any day.',
        'Handheld hose, drip, soaker hose, and tree bubbler may be used on any day and at any hour under the city rule. Use them for foundations, new trees, and shrub beds.',
        'On a thin rocky soil such as Aledo or Somervell, the root zone holds little water. Water in several short cycles and check that a long run is not simply leaving the yard down the slope.',
        'On Medlin-Sanger or Sanger clay, split a cycle into short runs with a soak gap, because the clay takes water very slowly once it is damp and sheds the rest.',
        'When a tree or shrub is added, check how deep a drip line or a stake can go before it hits rock, and ask before digging so public utility lines are marked first.',
        'Sod, seed, or hydromulch needs a variance from the city, and the city says new turf is discouraged. Ask before you replace a lawn.'
      ]}
      trustCards={[
        {
          title: 'Soil that is about a foot deep in places',
          description:
            'The survey lists limestone bedrock at about 12 inches in the typical Aledo profile. That limits how much water a lawn can store between cycles and changes how we place stakes, risers, and drip lines.'
        },
        {
          title: 'Slope on every side',
          description:
            'Point checks found slopes from about 1 percent to 15 percent in the Fairway Ranch area. A zone on a slope needs shorter cycles than the same zone on flat ground.'
        },
        {
          title: 'City rules, not park rules',
          description:
            'Roanoke sets two days for houses and a separate Tuesday and Friday schedule for parks, businesses, and common areas. We set the house controller to the house schedule.'
        },
        {
          title: 'Parkway curb appeal',
          description:
            'Rolled curbs and ornamental lights make overspray and brown strips easy to see. We match nozzles and adjust arcs so spray stays on turf.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a named Fairway Ranch street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Fairway Ranch street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Outdoor lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting at trees and walkways, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Aledo gravelly clay loam on Highpoint Way and the north end',
          description:
            'Highpoint Way, Myers Park Trail, Riviera Road, and the north end of Fairway Ranch Parkway returned Aledo gravelly clay loam, 1 to 8 percent slopes. The USDA series description calls Aledo well drained with medium to rapid runoff and moderate permeability, and its typical profile includes limestone fragments in a gravelly clay loam. The survey data for the map unit lists lithic bedrock at about 30 centimeters. Shallow soil like this holds little water, so a long cycle does not store extra moisture. It tends to run off the slope or sit on the rock.'
        },
        {
          title: 'Somervell gravelly loam on Champions Way and the south end',
          description:
            'Champions Way and the south end of Fairway Ranch Parkway returned Somervell gravelly loam, 1 to 5 percent slopes. The USDA series description says Somervell is well drained with rapid runoff and moderate permeability, and the typical profile contains about 55 percent limestone gravel and cobbles by volume in its upper layer. Survey data lists bedrock at about 69 centimeters. This is the most free-draining soil in the neighborhood, so lawns here dry out faster between cycles and may need a shorter gap between them.'
        },
        {
          title: 'Medlin-Sanger clay on Broadmoor Way',
          description:
            'Broadmoor Way returned Medlin-Sanger clay, 5 to 15 percent slopes. The USDA describes Medlin as well drained with rapid runoff and very slow permeability, taking water quickly when dry and cracked and very slowly when moist. The combination of a steep grade and a clay that seals up when wet means a lawn can look dry beside a driveway while water runs past it toward the street. Short cycles with soak gaps, and drip at beds, work better than a single long run.'
        },
        {
          title: 'Sanger clay on Ranch View Way',
          description:
            'Ranch View Way returned Sanger clay, 3 to 5 percent slopes. Sanger is well drained with slow to medium runoff and very slow permeability, and it cracks when dry. Cracks swallow the first minutes of a cycle in summer and close in wet weather. That swing is hard on slabs, so drip at the foundation keeps moisture more even than spray does.'
        },
        {
          title: 'Rock in the trench and under the stake',
          description:
            'With bedrock at roughly 12 to 27 inches on much of the community, a trencher or a spade can hit rock sooner than on deep clay. Repairs may need hand digging, shallower laterals, or a rerouted pipe. We tell you what we find before we change the plan.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Fairway Ranch site assessment: slope, soil depth where we can see it, sun and shade, and which association covers the lot',
        'Pressure, flow, and zone-by-zone coverage tests, with the controller checked against the Roanoke odd or even assignment',
        'Repair and upgrade options sorted by what has failed and what is only aging, with drip proposed for foundations and beds',
        'Implementation, cleanup, and zone testing so spray stays on turf and off drives, walks, and curbs',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which part of Fairway Ranch does this page cover?',
          answer:
            'It covers the Fairway Ranch community in the City of Roanoke, ZIP 76262, reached from Litsey Road. The streets we checked are Fairway Ranch Parkway, Broadmoor Way, Highpoint Way, Ranch View Way, Champions Way, Champions Court, Myers Park Trail, and Riviera Road. For other Roanoke areas, see Marshall Creek and Briarwyck through the Roanoke hub.'
        },
        {
          question: 'Which days can I water in Fairway Ranch?',
          answer:
            'If your home is on City of Roanoke water, the city allows a maximum of two assigned days a week all year. Addresses ending in 1, 3, 5, 7, or 9 water Sunday and Thursday, and addresses ending in 2, 4, 6, 8, or 0 water Saturday and Wednesday. Apartments, businesses, parks, and common areas water Tuesday and Friday. No sprinkler watering is allowed on Monday or between 10 a.m. and 6 p.m. Handheld hose, drip, soaker hose, and tree bubbler may be used any day at any time. Call the city at 817-491-6099 if you are unsure which schedule applies to your meter.'
        },
        {
          question: 'Do I need a permit for sprinkler work in Fairway Ranch?',
          answer:
            'A new irrigation system tied to city water goes through the City of Roanoke permit process, and the city’s irrigation permit application, last published in 2022, lists a residential irrigation permit fee of $50. Confirm the current form and fee with the city before you file. Replacing a head, a valve, or a section of pipe inside an existing layout does not usually change the permitted scope. Visible changes may also need approval from the Fairway Ranch association, which is managed through the community portal. We do not file permit or association paperwork unless that is agreed in writing.'
        },
        {
          question: 'Why does my lawn dry out on the slope while the bed below stays wet?',
          answer:
            'On a thin, gravelly soil over limestone, water moves downhill faster than it soaks in. Slope zones dry out quickly and the low spot collects the runoff. The usual fixes are shorter cycles with soak gaps, nozzle changes so each head applies water at a rate the soil can take, and drip for the bed so it does not rely on runoff.'
        },
        {
          question: 'How old is my Fairway Ranch sprinkler system, and what usually fails first?',
          answer:
            'Pre-sales began in 2013 and the final phases closed out some years later, so most systems here were installed between about 2014 and the end of build-out. At that age we most often find clogged or sun-brittle nozzles, risers cracked by mowers, valve diaphragms that no longer seal, and controllers still running the builder program. A first visit usually settles which of those you have. We replace what has failed and tell you what is only aging.'
        },
        {
          question: 'Is drip a good fit on the slopes of Fairway Ranch?',
          answer:
            'Often yes, for beds and trees. Drip applies water slowly at the root, which suits slopes where a spray head would run off before the soil can absorb it. It also fits the city rule, which allows drip on any day and at any time. Shallow rock changes how we stake and bury the line, and we explain that before we start.'
        },
        {
          question: 'What do repairs, drip, and drainage usually cost?',
          answer:
            'Our planning ranges are $180 to $500 for irrigation repair, $400 to $1,400 for drip conversion or expansion, and $1,900 to $7,500 for drainage planning and installation. These are planning ranges and not a bid. Slope, rock, access, and pipe condition change the price, and we quote only after walking the property.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Roanoke',
          description: 'The city hub for sprinkler repair, drip, drainage, and the Roanoke neighborhoods we publish.',
          link: '/roanoke'
        },
        {
          name: 'Marshall Creek',
          description: 'A mixed-age Roanoke neighborhood of 1970s cottages and new infill, with its own soils and lot sizes.',
          link: '/roanoke/marshall-creek'
        },
        {
          name: 'Briarwyck',
          description: 'A planned Roanoke community near Marshall Creek Road, covered on its own page.',
          link: '/roanoke/briarwyck'
        },
        {
          name: 'The Highlands',
          description: 'The Trophy Club district built in the 2010s, a few miles east, with its own water district and watering schedule.',
          link: '/trophy-club/the-highlands'
        },
        {
          name: 'Trophy Club',
          description: 'The neighboring town hub, served by Trophy Club MUD and its own watering schedule.',
          link: '/trophy-club'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Valves, rotors, risers, and nozzles on Fairway Ranch systems from the 2010s.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation and bed drip suited to thin rocky soil and clay slopes.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Patio lows, downspouts, and runoff where a slope meets a greenbelt or street.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'City of Roanoke watering restrictions',
          url: 'https://roanoketexas.gov/448/Watering-Restrictions',
          description:
            'The assigned days by address digit, the 10 a.m. to 6 p.m. rule, the any-day exceptions, and the variance rule for new turf.'
        },
        {
          name: 'City of Roanoke permitting',
          url: 'https://www.roanoketexas.gov/793/Permitting-Inspections',
          description: 'The city’s permitting and inspections page, where irrigation permit questions start.'
        },
        {
          name: 'Fairway Ranch Park',
          url: 'https://www.roanoketexas.gov/185/City-Parks',
          description: 'The city park at 1025 Broadmoor Way, listed on the City of Roanoke parks page.'
        },
        {
          name: 'Wayne A. Cox Elementary',
          url: 'https://cox.nisdtx.org/',
          description: 'The Northwest ISD campus at 1100 Litsey Road, on the road that serves Fairway Ranch.'
        },
        {
          name: 'USDA Web Soil Survey',
          url: 'https://websoilsurvey.nrcs.usda.gov/',
          description:
            'The official soil maps and data we used for the street-by-street checks on this page. Enter your own address to see your map unit.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Fairway Ranch is served by the{' '}
            <Ext href="https://roanoketexas.gov/" dark>
              City of Roanoke
            </Ext>{' '}
            and by Northwest ISD, including{' '}
            <Ext href="https://cox.nisdtx.org/" dark>
              Wayne A. Cox Elementary
            </Ext>{' '}
            at 1100 Litsey Road. The city lists{' '}
            <Ext href="https://www.roanoketexas.gov/185/City-Parks" dark>
              Fairway Ranch Park
            </Ext>{' '}
            at 1025 Broadmoor Way among its parks. The community has its own amenity center, which its architect describes as
            a 4,480-square-foot building with a lap pool, a zero-entry children’s pool, a dining area, an observation tower,
            native plantings, and a bio-swale that filters runoff. The association, managed through FirstService Residential,
            runs a resident portal at{' '}
            <Ext href="https://fairwayranch.connectresident.com/" dark>
              fairwayranch.connectresident.com
            </Ext>
            .
          </p>
          <p>
            Watering rules and permit questions go through the City of Roanoke, which publishes its{' '}
            <Ext href="https://roanoketexas.gov/448/Watering-Restrictions" dark>
              irrigation restrictions
            </Ext>{' '}
            and a{' '}
            <Ext href="https://www.roanoketexas.gov/793/Permitting-Inspections" dark>
              permitting and inspections page
            </Ext>
            . If you are comparing areas, the{' '}
            <Int href="/roanoke" dark>
              Roanoke hub
            </Int>{' '}
            lists every neighborhood we cover, and our{' '}
            <Int href="/services/sprinkler-repair" dark>
              sprinkler repair
            </Int>{' '}
            and{' '}
            <Int href="/services/yard-drainage-systems" dark>
              yard drainage
            </Int>{' '}
            pages explain what a visit covers.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Fairway Ranch?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
