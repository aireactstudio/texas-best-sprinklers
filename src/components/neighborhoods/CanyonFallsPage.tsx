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

export default function CanyonFallsPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Argyle"
      citySlug="argyle"
      neighborhoodName="Canyon Falls"
      canonicalUrl="https://sprinkleranddrains.com/argyle/canyon-falls"
      pageTitle="Canyon Falls Sprinkler Repair, Drip & Drainage in Northlake, Flower Mound & Argyle, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Canyon Falls on Canyon Falls Drive, Westbridge Drive, and Hickory Falls Drive. Mixed soils and three towns' watering rules. Call (817) 304-7896."
      heroTitle="Canyon Falls Sprinkler Repair, Drip & Drainage"
      heroDescription="Canyon Falls is one 1,199-acre community split across Northlake, Flower Mound, and the Town of Argyle’s extraterritorial jurisdiction. A USDA point check on each street found everything from shallow gravelly loam over limestone to cracking Branyon clay, and two neighbors can sit under different town watering days."
      introHeading="One HOA, three towns’ watering rules, and soil that changes from street to street"
      intro={
        <>
          <p>
            Canyon Falls is a master-planned community by Newland, north of FM 1171 and west of US 377 in Denton County. The
            developer describes it as 1,199 acres in Northlake, Flower Mound, and Argyle, built around the 200-acre Graham
            Branch Creek Preserve, about 10 miles of paved trails, and roughly 4 miles of natural trails. Its own address for
            the Canyon Falls Club is 6950 Canyon Falls Drive. Homes run from about 2,700 to more than 5,000 square feet, the
            HOA is managed by SBB Community Management, and the community is built in phases, so one block can have a
            brand-new controller while the next has been running for years. The community is zoned to both Argyle ISD and
            Northwest ISD. We list it under Argyle because that is how many buyers search for it. The land itself is divided
            by town, and that division matters more for a sprinkler system than the mailing address does.
          </p>
          <p>
            The community’s village exhibit, dated February 4, 2021, colors each village by municipality: Town of Northlake,
            Town of Flower Mound, or Town of Argyle (ETJ). In practice the western villages around Westbridge Drive,
            Meridian Drive, Parkdale Drive, and Uplands Drive are mapped in OpenStreetMap as Northlake, while the eastern
            streets along Hickory Falls Drive, Pedernales Falls Drive, and Dolan Falls Drive are mapped as Flower Mound. Those
            two towns publish different outdoor schedules. Northlake lets even-numbered homes water Wednesday and Saturday and
            odd-numbered homes Thursday and Sunday. Flower Mound flips that pattern: even-numbered homes water Tuesday and
            Friday, and odd-numbered homes Wednesday and Saturday. A controller copied from a neighbor one village over can
            therefore be a day off the rules. Both towns bar automatic sprinklers from 10 a.m. to 6 p.m. Northlake also
            bans Monday watering. Parts of Canyon Falls fall in Argyle’s extraterritorial jurisdiction, and the Town of Argyle
            says its own water comes from Argyle Water Supply, which it notes is not part of the Town. For any lot, read the
            water bill to see who serves the meter, then check that provider’s current notice. Those rules were checked in
            December 2026 and can change with drought stage.
          </p>
          <p>
            The soil is the second thing that makes one Canyon Falls lot unlike another. We ran a USDA Web Soil Survey point
            check at one location on each street named here. Westborough Drive, Tanglewood Trail, Barberry Lane, and Misty
            Meadow Lane returned Somervell gravelly loam, 1 to 5 percent slopes, with limestone bedrock at about 69
            centimeters, or 27 inches. Parkdale Drive, Uplands Drive, and Little Elm Creek Road returned Medlin-Sanger clay,
            5 to 15 percent slopes. Meridian Drive returned Sanger clay, 3 to 5 percent slopes, and Slumber Falls Drive and
            Stonecrest Road returned Sanger clay, 1 to 3 percent slopes. Twistleaf Road and Dolan Falls Drive returned Branyon
            clay, 1 to 3 percent slopes. Westbridge Drive returned Ponder loam, Big Sky Circle returned Lewisville clay loam,
            and Canyon Falls Drive at the Flower Mound end returned Altoga silty clay on 5 to 8 percent slopes. Further east,
            Pedernales Falls Drive and Smoky Oak Trail returned Gasil fine sandy loam, Sycamore Falls Drive returned Wilson
            clay loam, and Hickory Falls Drive and Lost Falls Drive returned the Birome-Rayex-Aubrey complex, which has
            bedrock as shallow as about 38 centimeters, or 15 inches, in the Rayex part. Soil maps are not drawn lot by lot,
            so treat each result as a starting guess that we confirm in the yard.
          </p>
          <p>
            The streets above all appear on that village exhibit, and each one returned in OpenStreetMap through
            Nominatim as a street at the matching spot inside Canyon Falls. Texas Best Sprinklers, Drainage and Lighting
            serves Canyon Falls as part of our <Int href="/argyle">Argyle service area</Int>, and we also work in neighboring{' '}
            <Int href="/northlake">Northlake</Int> and <Int href="/flower-mound">Flower Mound</Int>. We are a licensed
            irrigator (LI22462). We do not publish a job count for any street. We walk each zone, check pressure and
            coverage, and quote through <Int href="/contact">our contact page</Int>.
          </p>
        </>
      }
      highlights={[
        'The community is split by town. OpenStreetMap files Westbridge Drive, Parkdale Drive, and Meridian Drive under Northlake and Hickory Falls Drive and Pedernales Falls Drive under Flower Mound, and the two towns use different even and odd watering days.',
        'A one-point-per-street USDA check found Somervell gravelly loam over limestone at about 27 inches on Westborough Drive and Tanglewood Trail, but Branyon clay on Twistleaf Road and Dolan Falls Drive. Those two soils need opposite runtimes.',
        'Sanger, Medlin, and Branyon clays have a published saturated conductivity near 0.2 to 0.9 micrometers per second, roughly 0.03 to 0.13 inch per hour, so a long cycle on a slope mostly runs off.',
        'Lots on Hickory Falls Drive and Lost Falls Drive map to the Birome-Rayex-Aubrey complex, with weathered bedrock as shallow as 15 to 31 inches, which limits stake and trench depth.'
      ]}
      serviceFocus={[
        'Controller programming that starts from the water bill: Northlake days, Flower Mound days, or the provider that serves an Argyle ETJ lot, rather than a single Canyon Falls template.',
        'Cycle-and-soak schedules matched to the soil under each zone, with short repeated runs on Sanger, Medlin, and Branyon clay and longer runs on the Gasil and Altoga areas.',
        'Sprinkler repair for clogged nozzles, tilted heads, cracked risers, and stuck valves on large front lawns that face the street.',
        'Drip conversion for foundation beds, tree rings, and preserve-edge plantings. Flower Mound allows drip at any time, and Northlake allows hand-held watering on any day.',
        'Drainage planning for slopes, downspout discharge, and low corners where water collects after a storm, including check valves on downhill heads.'
      ]}
      localTips={[
        'Look at the water bill before you pick days. Even-numbered Northlake homes water Wednesday and Saturday, while even-numbered Flower Mound homes water Tuesday and Friday.',
        'Tell the controller about the soil, not just the season. On a Branyon or Sanger clay lot, split a cycle into short runs with an hour between them so the clay can take the water.',
        'On the Somervell lots near Westborough Drive and Tanglewood Trail, remember the root zone is shallow. Short, more frequent cycles keep water from leaving the pad over the limestone.',
        'Walk the front lawn after mowing. A sunken head or a dry stripe on the street side shows up quickly on a large lot.',
        'Use drip or a hand-held hose for foundations and new trees. Flower Mound allows drip and hand-held watering at any time, and Northlake allows hand-held watering on any day.',
        'If a lot sits at the bottom of a slope near the preserve or a pond, check the lowest head first. Pressure and standing water there often explain a soggy corner.'
      ]}
      trustCards={[
        {
          title: 'Three jurisdictions on one HOA',
          description:
            'Northlake, Flower Mound, and Argyle’s ETJ all touch Canyon Falls, and the first two publish different watering days. We confirm who serves the meter before we set the clock.'
        },
        {
          title: 'Soil checked street by street',
          description:
            'USDA point checks returned gravelly loam over rock, cracking clays, loams, and a fine sandy loam within the same community. We use them to choose cycle length and drip placement, then confirm in the yard.'
        },
        {
          title: 'Front lawns that face the street',
          description:
            'Large lots with front lawns that face the street make overspray, tilted heads, and dry arcs noticeable. We match nozzles and trim arcs so spray stays on turf.'
        },
        {
          title: 'Slope and preserve edges',
          description:
            'Lots near Graham Branch Creek Preserve, the trails, and the fishing ponds often drain toward them. We check for runoff, check valves, and shade pockets that need their own zone.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a named Canyon Falls street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage at a low grade, nearby DFW project photo, not a named Canyon Falls street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Entry and tree lighting from a Texas Best Sprinklers North Texas project',
          caption: 'Entry and tree lighting, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Somervell gravelly loam on Westborough Drive, Tanglewood Trail, and Barberry Lane',
          description:
            'Each of these streets returned Somervell gravelly loam, 1 to 5 percent slopes. The USDA profile lists a lithic bedrock layer at about 69 centimeters, or 27 inches, and a saturated conductivity of about 7 to 9 micrometers per second in the soil above it. That is a shallow root zone that drains quickly and sheds water along the grade. We water in shorter, more frequent cycles and warn you when a trench or stake hits rock.'
        },
        {
          title: 'Medlin-Sanger clay on Parkdale Drive, Uplands Drive, and Little Elm Creek Road',
          description:
            'The Medlin-Sanger map unit on 5 to 15 percent slopes is a Vertisol-type clay with very high runoff and a saturated conductivity of about 0.2 micrometers per second, or roughly 0.03 inch per hour. When the clay is dry it cracks and swallows the first minutes of a cycle, and once it is wet it takes water very slowly. A single long run on a slope mostly leaves the lot, so we split cycles and leave a soak gap.'
        },
        {
          title: 'Sanger and Branyon clay on Meridian Drive, Slumber Falls Drive, Twistleaf Road, and Dolan Falls Drive',
          description:
            'Meridian Drive, Slumber Falls Drive, and Stonecrest Road returned Sanger clay, and Twistleaf Road and Dolan Falls Drive returned Branyon clay. The USDA lists Branyon with a linear extensibility near 13 percent, which is a high shrink-swell rating, so soil movement can stress risers, valve boxes, and lateral pipe as the ground wets and dries. Drip at the foundation and a controller that avoids long wet-dry swings are the usual answers.'
        },
        {
          title: 'Loams and silty clay near Westbridge Drive, Big Sky Circle, and the Flower Mound end of Canyon Falls Drive',
          description:
            'Westbridge Drive returned Ponder loam, Big Sky Circle returned Lewisville clay loam, and Canyon Falls Drive near the Flower Mound line returned Altoga silty clay on 5 to 8 percent slopes. These soils take water faster than the clays, with saturated conductivity in the range of about 1 to 9 micrometers per second in the USDA profiles. The Altoga slope still sheds a long cycle, so cycle-and-soak applies even though the soil is more open.'
        },
        {
          title: 'Gasil, Wilson, and the Birome-Rayex-Aubrey complex in the east villages',
          description:
            'Pedernales Falls Drive and Smoky Oak Trail returned Gasil fine sandy loam, which drains faster than the clay villages. Sycamore Falls Drive returned Wilson clay loam. Hickory Falls Drive and Lost Falls Drive returned the Birome-Rayex-Aubrey complex on 2 to 15 percent slopes, with weathered bedrock at about 38 to 79 centimeters depending on the component. Two lots on the same street can need different runtimes.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Canyon Falls site assessment: which town or utility serves the meter, slope, sun and shade, and what shows from the street',
        'Pressure, flow, and zone-by-zone coverage tests, with the controller checked against the right town’s even and odd schedule',
        'Repair and upgrade options sorted by what has failed and what is only aging, with drip proposed for foundations, beds, and trees',
        'Implementation, cleanup, and zone testing so spray stays on turf and off walks, drives, and trails',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which watering days apply in Canyon Falls?',
          answer:
            'It depends on who serves the water meter. Under the Town of Northlake schedule, even-numbered addresses water Wednesday and Saturday and odd-numbered addresses Thursday and Sunday, with no Monday watering. Under the Town of Flower Mound schedule, even-numbered homes water Tuesday and Friday and odd-numbered homes Wednesday and Saturday, while HOA lots, common areas, commercial properties, and multi-family properties use Monday and Thursday. Both towns prohibit automatic sprinklers from 10 a.m. to 6 p.m. Lots in the Argyle ETJ pieces should confirm their provider from the bill. The Town of Argyle says its water comes from Argyle Water Supply, which is not part of the Town. These are the rules published in December 2026 and they can change with drought stage.'
        },
        {
          question: 'Is Canyon Falls in Argyle, Northlake, or Flower Mound?',
          answer:
            'All three. The developer describes the community as 1,199 acres in Northlake, Flower Mound, and Argyle, and the 2021 village exhibit marks each village as Northlake, Flower Mound, or Argyle ETJ. The Canyon Falls Club lists a Northlake address at 6950 Canyon Falls Drive. We file the page under Argyle because many homeowners search for it that way, but we set each controller for the town and utility that actually serve the house.'
        },
        {
          question: 'What soil should I expect on my lot?',
          answer:
            'Our USDA point checks found gravelly loam over limestone near Westborough Drive and Tanglewood Trail, Medlin-Sanger and Sanger clay near Parkdale Drive and Meridian Drive, Branyon clay near Twistleaf Road and Dolan Falls Drive, loam and silty clay near Westbridge Drive and Canyon Falls Drive, and Gasil fine sandy loam near Pedernales Falls Drive. That is one point per street. Grading during construction can also change the surface, so we check a lot in person before we set cycle lengths.'
        },
        {
          question: 'Do I need HOA or town approval for sprinkler or drainage work?',
          answer:
            'Replacing heads, valves, or controller settings usually stays inside the approved layout. Drainage that changes grading, adds visible piping, or reaches the trail and pond edges, and lighting that changes the street view, may need review from the HOA, managed by SBB Community Management, and sometimes guidance from the town that governs the lot. A new system may also need a permit and a backflow device. We describe the visible scope before work starts so you can check association rules, and we do not file HOA applications unless that is arranged separately.'
        },
        {
          question: 'Why does one part of my lawn flood while the rest stays dry?',
          answer:
            'On clay slopes, water moves downhill faster than it soaks in, so the high strip dries while the low corner collects the runoff. On the gravelly loam lots, a thin root zone dries out between cycles. The usual fixes are shorter cycles with a soak gap, nozzles matched so each head applies a similar depth, check valves on the downhill heads, and separate zones for shade and full sun.'
        },
        {
          question: 'What do repairs, drip, and drainage usually cost?',
          answer:
            'Our planning ranges are $180 to $500 for irrigation repair, $400 to $1,400 for drip conversion or expansion, and $1,900 to $7,500 for drainage planning and installation. These are planning ranges and not a bid. Slope, soil, access, and pipe condition change the price, so an on-site quote is required.'
        },
        {
          question: 'How fast can a leak or dry zone be diagnosed?',
          answer:
            'Most head, valve, and controller problems can be diagnosed on the first visit, and many are fixed the same day if standard parts are on the truck. Wiring faults, main-line leaks, and drainage that needs a layout may take a follow-up visit. Active leaks get priority.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Argyle',
          description: 'The Argyle hub for sprinkler repair, drip, drainage, and every Argyle neighborhood we publish.',
          link: '/argyle'
        },
        {
          name: 'Harvest',
          description: 'A neighboring Argyle and Northlake community with its own soil and watering questions.',
          link: '/argyle/harvest'
        },
        {
          name: 'Argyle Meadows',
          description: 'Established Argyle homes where the same Denton County clay meets older irrigation systems.',
          link: '/argyle/argyle-meadows'
        },
        {
          name: '5T Ranch',
          description: 'A nearby Argyle community with its own lot sizes and irrigation needs.',
          link: '/argyle/5t-ranch'
        },
        {
          name: 'Pecan Square',
          description: 'A Northlake community that shares the Town of Northlake watering schedule.',
          link: '/northlake/pecan-square'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head replacement, valve leaks, dry arcs, and pressure problems on large front lawns.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation-bed and tree-ring drip for cracking clay and preserve-edge plantings.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Slope and downspout drainage for lots that shed water toward trails and ponds.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Canyon Falls community and Graham Branch Creek Preserve',
          url: 'https://www.canyonfallstx.com/community/',
          description:
            'The developer lists a 200-acre preserve, about 10 miles of paved trails, catch-and-release fishing ponds, a splash pad, a dog park, and a historic hay barn. These are the HOA amenities that border many lots.'
        },
        {
          name: 'Canyon Falls community association',
          url: 'https://www.canyonfallscommunity.com/',
          description:
            'The resident site run with SBB Community Management, the HOA manager listed by the developer. Check it before changing visible landscape or drainage features.'
        },
        {
          name: 'Argyle Independent School District',
          url: 'https://www.argyleisd.com/',
          description:
            'The developer says part of Canyon Falls is zoned to Argyle ISD. Confirm your address, since attendance zones can change.'
        },
        {
          name: 'Northwest Independent School District',
          url: 'https://www.nisdtx.org/',
          description:
            'The other district that serves Canyon Falls villages. Zoning is by address.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Start with the water bill, because the schedule follows the provider. The{' '}
            <Ext href="https://town.northlake.tx.us/292/Water-Stage" dark>
              Town of Northlake water conservation page
            </Ext>{' '}
            and the{' '}
            <Ext href="https://www.flowermound.gov/621/Water-Conservation" dark>
              Town of Flower Mound water conservation page
            </Ext>{' '}
            publish the current days, and the Town of Argyle’s{' '}
            <Ext href="https://www.argyletx.com/228/Utility-Providers/" dark>
              utility providers page
            </Ext>{' '}
            names Argyle Water Supply for water in the Town. The{' '}
            <Ext href="https://utrwd.com/saving-water/save-outdoors/water-less-yall/" dark>
              Upper Trinity Regional Water District
            </Ext>{' '}
            adds regional advice such as cycle-and-soak runs of 5 to 6 minutes with an hour between them, and{' '}
            <Ext href="https://waterisawesome.com/" dark>
              Water is Awesome
            </Ext>{' '}
            publishes weekly guidance on how much to apply.
          </p>
          <p>
            For the community itself, the{' '}
            <Ext href="https://www.canyonfallstx.com/community/" dark>
              Canyon Falls community page
            </Ext>{' '}
            lists the preserve, trails, and amenities, and the{' '}
            <Ext href="https://www.canyonfallstx.com/community/faq/" dark>
              developer’s FAQ
            </Ext>{' '}
            explains the school districts and the HOA manager. If you are comparing areas, the{' '}
            <Int href="/argyle" dark>
              Argyle hub
            </Int>{' '}
            lists every neighborhood we cover nearby, and our{' '}
            <Int href="/services/sprinkler-repair" dark>
              sprinkler repair
            </Int>
            ,{' '}
            <Int href="/services/drip-irrigation" dark>
              drip irrigation
            </Int>
            , and{' '}
            <Int href="/services/yard-drainage-systems" dark>
              yard drainage
            </Int>{' '}
            pages explain what a visit covers.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Canyon Falls?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
