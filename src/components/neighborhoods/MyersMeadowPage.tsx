import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';
import { curatedReviews } from '@/data/curated-reviews';

const southlakeReview = curatedReviews.find((review) => review.location === 'Southlake');
const kellerReview = curatedReviews.find((review) => review.location === 'Keller');
const colleyvilleReview = curatedReviews.find((review) => review.location === 'Colleyville');

const curatedReviewItems = [southlakeReview, kellerReview, colleyvilleReview]
  .filter((review): review is NonNullable<typeof review> => Boolean(review))
  .map((review) => ({
    reviewer: review.name,
    location: `${review.location}, TX`,
    date: review.time,
    quote: review.content,
    stars: review.stars
  }));

export default function MyersMeadowPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Southlake"
      citySlug="southlake"
      neighborhoodName="Myers Meadow"
      canonicalUrl="https://sprinkleranddrains.com/southlake/myers-meadow"
      pageTitle="Myers Meadow Sprinkler Repair & Drainage in Southlake, TX"
      metaDescription="Sprinkler repair, drip, and drainage for Myers Meadow Addition homes in Southlake, TX 76092, on Water Lily Drive, Mesquite Road, Lovegrass Lane, and nearby courts. Licensed irrigator LI22462. Call (817) 304-7896."
      heroTitle="Myers Meadow Sprinkler Repair & Drainage"
      heroDescription="Myers Meadow Addition is a Southlake subdivision in ZIP 76092, with dedicatory instruments recorded from 1994 through 1997. Rader sandy loam and Crosstell clay sit on the same streets, so one runtime does not fit every zone. Controllers have to follow the City of Southlake twice-weekly schedule."
      introHeading="Mid-1990s plats, Rader loam and Crosstell clay, and a catch-and-release pond"
      intro={
        <>
          <p>
            Myers Meadow is an addition to the City of Southlake in Tarrant County. The property owners&apos; association
            management certificate recorded May 14, 2024, as Tarrant County document D224083850, names Myers Meadow
            Homeowners Association, Inc. and lists plats under file numbers D193088922, D195183695, D195043878, and
            D197059011. The same certificate lists the declaration recorded February 24, 1994 (D194045843), a first
            amendment on October 5, 1994, a second amendment on March 13, 1995, a supplemental declaration for Phase II
            on March 17, 1995, and a supplemental declaration for Phase III on March 7, 1997. The certificate is posted
            by the{' '}
            <a
              href="https://hoa.texas.gov/sites/default/files/certificates/183148/1454-20686/mc/Myers%20Meadow%20-%20Recorded%20%281%29.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Texas Real Estate Commission
            </a>
            . It names FirstService Residential Texas, Inc. as managing agent, with the association site{' '}
            <a
              href="https://myersmeadow.connectresident.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              myersmeadow.connectresident.com
            </a>
            . Confirm the current manager before you rely on that contact.
          </p>
          <p>
            Sampled single-family accounts on the{' '}
            <a
              href="https://www.tad.org/search-results?query=MYERS%20MEADOW%20ADDITION&searchType=SubdivisionName"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Tarrant Appraisal District
            </a>{' '}
            roll use neighborhood code 3S040P, the City of Southlake, and ZIP 76092. Streets on that sample include Water
            Lily Drive, Mesquite Road, Mesquite Court, Lovegrass Lane, and Redwing Drive. A city staff report for case
            ZA20-0063 (December 31, 2020) describes 1909 Water Lily Drive as Lot 27, Block 7, Myers Meadow Addition, zoned
            R-PUD in SPIN Neighborhood #6, and the notice table also lists 100 Bob O Link Court and 102 Clear Brook
            Court. That table lists 0.30 acre at 1909 Water Lily Drive, 0.50 acre at 100 Bob O Link Court, and 0.39 acre
            at 102 Clear Brook Court. Those are the lots in that notice, not a survey of every lot. TAD lists 1812
            Redwing Court as common private open space owned by the association, neighborhood code 220-Common Area. The
            same notice lists association parcels of 1.06 acres at 1800 Water Lily Drive and 4.22 acres at 1970 W.
            Southlake Blvd.
          </p>
          <p>
            A{' '}
            <a
              href="https://communityimpact.com/grapevine-colleyville-southlake/news/myers-meadow-southlake/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Community Impact feature from February 17, 2015
            </a>{' '}
            placed the development at the northwest corner of West Southlake Boulevard and North Peytonville Avenue,
            opposite Carroll Senior High School, about 3 miles from Southlake Town Square. It reported a 1999 build-out,
            an estimated 274 homes, and an average of 4,314 square feet. Those figures are what the paper published
            then, from a Realtor&apos;s neighborhood sheet. A{' '}
            <a
              href="https://www.fsresidential.com/texas/news-events/press-releases/firstservice-residential-to-manage-myers-meadow-co/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              FirstService Residential release from January 29, 2020
            </a>{' '}
            said the community broke ground in the mid-1990s, described nearly 270 homes, and listed walking trails,
            tennis courts, a large catch-and-release pond, and two playgrounds. Treat that amenity list as the
            manager&apos;s 2020 description, not a current inventory. Confirm common-area rules with the association
            before you plan work next to a trail or the pond.
          </p>
          <p>
            Texas Best Sprinklers, Drainage and Lighting services Myers Meadow as part of our Southlake work. We are a
            licensed irrigator (LI22462). Southlake publishes a year-round, twice-weekly schedule on its{' '}
            <a
              href="https://www.cityofsouthlake.com/3870/View-Watering-Restrictions"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              watering restrictions page
            </a>
            : even-numbered addresses water Wednesday and Saturday, odd-numbered addresses water Thursday and Sunday,
            and automatic irrigation is allowed only from 6 p.m. to 10 a.m. on those days. A hand-held hose is permitted
            outside those hours. We do not claim a count of jobs on a specific Myers Meadow street. We walk each zone
            and quote through{' '}
            <a href="/contact" className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4">
              /contact
            </a>
            .
          </p>
        </>
      }
      highlights={[
        'Myers Meadow is an addition to the City of Southlake in Tarrant County. The May 14, 2024 management certificate (document D224083850) lists four plats and dedicatory instruments recorded from February 24, 1994 through the Phase III supplement on March 7, 1997.',
        'Sampled TAD single-family accounts are neighborhood code 3S040P, City of Southlake, ZIP 76092, on Water Lily Drive, Mesquite Road, Mesquite Court, Lovegrass Lane, and Redwing Drive. Bob O Link Court and Clear Brook Court appear on the city notice for case ZA20-0063.',
        'SSURGO map units at geocoded address points are not one soil. Water Lily Drive, Lovegrass Lane, Mesquite Road, Mesquite Court, and Bob O Link Court points fall on Rader fine sandy loam, 0 to 3 percent slopes. Clear Brook Court falls on Crosstell, 3 to 8 percent slopes. The Redwing Court open-space point falls on Crosstell, 1 to 3 percent slopes.',
        'Community Impact in 2015 reported an estimated 274 homes and a 1999 build-out. FirstService in 2020 said nearly 270 homes and described a catch-and-release pond, trails, tennis courts, and two playgrounds. Those are published reports, not a current count.',
        'Carroll Senior High School publishes its address as 1501 W. Southlake Boulevard, Southlake, TX 76092. The 2015 feature placed Myers Meadow at the northwest corner of West Southlake Boulevard and North Peytonville Avenue. Confirm a school assignment with Carroll ISD.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, leaking valves, sunken nozzles, and dry bands on mid-1990s laterals.',
        'Separate runtimes for Rader sandy loam and Crosstell clay, including arc and nozzle changes so spray stays off walks, drives, and the pond edge.',
        'Drip conversion at foundation beds, tree rings, and planting beds, including lots where a pool deck is part of the yard.',
        'Controller programming, rain and freeze sensors, and cycle-and-soak windows matched to the City of Southlake watering days.',
        'Drainage planning for side-yard lows, downspouts, and water that runs off Crosstell clay toward a street, a neighboring lot, or the catch-and-release pond.'
      ]}
      localTips={[
        'Do not copy a neighbor\'s runtime across the court. A Water Lily Drive or Lovegrass Lane point maps as Rader fine sandy loam. A Clear Brook Court point maps as Crosstell fine sandy loam on 3 to 8 percent slopes. They need different cycles.',
        'On Crosstell, the sandy surface is thin and the clay underneath is very slowly permeable. A long single cycle sheds water. Split the runtime and let it soak.',
        'Rader is also very slowly permeable. The sandy surface is deeper than on Crosstell, and the series describes a perched water table above the clay after prolonged rain from December through May. Short cycles still matter.',
        'Use the last digit of the street address. Even addresses water Wednesday and Saturday. Odd addresses water Thursday and Sunday. Automatic systems may run only from 6 p.m. to 10 a.m.',
        'Keep spray off the pond bank, sidewalks, and association trails. The 2020 manager description lists those as community amenities, not extra coverage for a home zone.',
        'New irrigation in Southlake needs a permit before installation. Replacing a head or a minor section of pipe does not, under the city\'s February 2026 irrigation guidelines. Ordinance 895-A requires rain and freeze sensors.'
      ]}
      trustCards={[
        {
          title: 'Two soils, two schedules',
          description:
            'Rader has a deeper sandy surface over a clay layer. Crosstell sheds water off a thin sandy cap. We zone and program them separately instead of using one neighborhood runtime.'
        },
        {
          title: 'One city schedule for the address',
          description:
            'Myers Meadow is in Southlake. Automatic watering is allowed from 6 p.m. to 10 a.m. on the assigned days. We program the controller to the even or odd schedule for the house number and test that it holds.'
        },
        {
          title: 'Spray stays off the pond',
          description:
            'The association\'s 2020 description includes a catch-and-release pond and walking trails. Heads on lots that fall that way need short throw so water stays on the lawn.'
        },
        {
          title: 'Permits and rain sensors',
          description:
            'The city\'s February 2026 irrigation guidelines require a permit before a new system. Ordinary head and minor pipe repairs do not. Rain and freeze sensors are required under Ordinance 895-A.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head and nozzle repair on a North Texas residential lawn',
          caption: 'Head and nozzle repair, nearby DFW project photo, not a named Myers Meadow address'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage installation from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Myers Meadow address'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Landscape lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting, nearby DFW project photo'
        }
      ]}
      caseStudy={{
        heading: 'Featured work for homes like these in Myers Meadow',
        title: 'A Rader zone stays soft while a Crosstell corner sheds water',
        image: '/assets/images/optimized/Irrigation-Repair.png',
        imageAlt: 'Irrigation diagnostic and repair work on a North Texas residential system',
        locationNote:
          'Composite of typical Southlake and nearby DFW service. Not a named Myers Meadow address, and not work on the pond, trails, or association common area.',
        body: 'A common call on a mid-1990s Myers Meadow lot looks like this: the controller still runs one long cycle, the days may not match the current Southlake schedule, a Clear Brook or boulevard-side zone sheets toward the walk, and a Water Lily or Lovegrass zone stays dark under trees. The wet side is often Crosstell, which has a thin sandy cap over tight clay. The other side is often Rader fine sandy loam, where the sandy surface is deeper and a perched water table can sit above the clay after a long wet spell. A lot with a pool deck can also be soaking the coping. We map zones, check pressure and head height, match nozzles to the frontage, move foundation beds to drip, and split runtimes into cycle-and-soak on the assigned days. If the wet spot is a downspout or grade falling toward the pond, we talk through drainage instead of adding spray. The right scope comes from walking the lot.'
      }}
      considerations={[
        {
          title: 'Rader sandy loam',
          description:
            'The USDA official series describes Rader as very deep, moderately well drained, and very slowly permeable, with a fine sandy loam surface over a clayey subsoil. Depth to the argillic horizon is about 30 to 54 inches. Runoff is low on slopes under 1 percent and medium on 1 to 3 percent. A perched water table can sit above the clay after prolonged rain from December through May. Geocoded points for 1909 Water Lily Drive, 305 Lovegrass Lane, 1719 Mesquite Road, 1803 Mesquite Court, and 100 Bob O Link Court fall on Rader fine sandy loam, 0 to 3 percent slopes (map unit RaA). The dominant SSURGO component is hydrologic group C. Shade under oaks needs less time than full sun, and a long cycle still does not soak in evenly.'
        },
        {
          title: 'Crosstell clay',
          description:
            'Crosstell is moderately well drained and very slowly permeable. The series has a thin fine sandy loam surface, often under 6 inches, over smectitic clay. Runoff is very high on 1 to 12 percent slopes. The geocoded point for 102 Clear Brook Court maps as Crosstell fine sandy loam, 3 to 8 percent slopes (CrD). The point for 1812 Redwing Court, the association open-space account, maps as Crosstell, 1 to 3 percent slopes (CrB). The dominant component on both map units is hydrologic group D. Short cycles matter here. A long cycle leaves the sidewalk or the pond bank wet and the root zone dry.'
        },
        {
          title: 'Short slopes and the pond edge',
          description:
            'USGS 3DEP elevations at these geocoded points sit around 656 feet at 100 Bob O Link Court, 665 feet at 102 Clear Brook Court, 670 feet at 1909 Water Lily Drive, and 675 feet at 1719 Mesquite Road. This is not a steep hillside. The soil map still shows 0 to 8 percent slopes, and the catch-and-release pond described in 2020 is a low spot those slopes can feed. Spray and gutter water both have to be aimed on purpose. We do not irrigate the pond or the trails as if they were part of a home lot.'
        },
        {
          title: 'Mixed 1990s systems and recorded covenants',
          description:
            'Phases were brought under the declaration from 1994 through 1997, and the 2015 feature reported build-out in 1999. Valves, wiring, and laterals from that era fail as soil moisture changes, and later repairs are often mixed into the original layout. Lots are subject to the recorded covenants. The 2020 manager release said most homes include backyard pools. Where a lot has a pool, keep spray off the deck and the equipment pad. That is a lot-by-lot check, not a claim about every house.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Myers Meadow site assessment and issue mapping',
        'Flow, pressure, and runtime diagnosis',
        'Repair and upgrade recommendations that fit Southlake watering days, the February 2026 irrigation guidelines, and the recorded covenants',
        'Implementation, cleanup, and zone testing',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which watering days apply to my Myers Meadow address?',
          answer:
            'Myers Meadow addresses are in the City of Southlake. Even-numbered addresses water Wednesday and Saturday. Odd-numbered addresses water Thursday and Sunday. Automatic systems may run only from 6 p.m. to 10 a.m. A hand-held hose is allowed outside those hours. The city says that schedule follows regional conservation from the Tarrant Regional Water District and its wholesale supplier, the City of Fort Worth. Confirm the latest notice on the city watering restrictions page before you change a controller. We do not guess the stage from a neighboring city.'
        },
        {
          question: 'Why does one side of the yard stay wet and the other stay dry?',
          answer:
            'The soil survey does not show one uniform clay across this neighborhood. Rader fine sandy loam takes water through a deeper sandy surface, then slows at a clay layer, and it can perch water above that clay after a long wet winter or spring. Crosstell fine sandy loam has only a thin sandy cap over tight clay, so a long cycle runs off. Shade, a tilted head, and grade toward the pond change the result again. We test the zones that are actually in the ground. Cycle-and-soak, matched nozzles, and drip at beds usually fix the pattern. If the water is coming from a downspout or a low side yard, drainage is the next conversation.'
        },
        {
          question: 'Do I need a permit or association approval for sprinkler work in Myers Meadow?',
          answer:
            'The City of Southlake February 2026 landscape irrigation guidelines say a permit is required before installation of a new irrigation system. Ordinary repairs, such as replacing a head or a minor section of piping, do not require a permit. Residential permits do not require plan review to be issued. Commercial irrigation does. As-built plans sealed by the licensed irrigator are uploaded when the work is done, and Ordinance 895-A requires rain and freeze sensors. The 2026 municipal fee schedule lists a residential irrigation permit at $100 and a commercial permit at $200. Confirm the current fee before you apply. Lots are also subject to the Myers Meadow covenants. The May 14, 2024 certificate named FirstService Residential as managing agent. Ordinary repairs that stay inside the existing layout are a different scope from a new system or a visible drainage change. We are licensed irrigator LI22462. We do not file a homeowners association application unless that is arranged separately.'
        },
        {
          question: 'Is the pond or the trail part of my irrigation system?',
          answer:
            'No. FirstService\'s January 29, 2020 release described walking trails, tennis courts, a large catch-and-release pond, and two playgrounds as community amenities. TAD lists 1812 Redwing Court as common private open space owned by the association. Those areas are not a home zone. Keep heads aimed at the lawn. Confirm current rules with the association before any work next to a path or the water.'
        },
        {
          question: 'What do repairs vs drip vs drainage typically cost here?',
          answer:
            'Neighborhood pages on this site use these typical planning ranges: irrigation repair $180–$500, drip conversion or expansion $400–$1,400, and drainage planning and install $1,900–$7,500. Access, pipe condition, pool decks, and grade change the price. An on-site quote is required. These figures are planning ranges, not a bid, and they are not a count of work we have done in Myers Meadow.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Stone Lakes',
          description: 'Sprinkler repair, drip, and drainage for 1990s homes south of FM 1709 on the Southlake schedule.',
          link: '/southlake/stone-lakes'
        },
        {
          name: 'Timarron',
          description: 'Irrigation repair, drip, and drainage for Timarron homes on the City of Southlake watering days.',
          link: '/southlake/timarron'
        },
        {
          name: 'Timber Lake',
          description: 'Sprinkler repair and drainage planning for 1990s lots between Southlake Boulevard and Continental.',
          link: '/southlake/timber-lake'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head replacement, valve leaks, dry spots, and controller fixes on Myers Meadow Addition lots.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation, tree-ring, and pool-edge drip so spray stops soaking brick, walks, and decks.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Planning for side-yard lows, downspouts, and runoff off Crosstell clay toward streets or the pond.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Myers Meadow association certificate',
          url: 'https://hoa.texas.gov/sites/default/files/certificates/183148/1454-20686/mc/Myers%20Meadow%20-%20Recorded%20%281%29.pdf',
          description:
            'The May 14, 2024 management certificate (Tarrant County document D224083850) names the subdivision, the recorded plats, the covenants, and the managing agent listed at that time.'
        },
        {
          name: 'Myers Meadow Addition on TAD',
          url: 'https://www.tad.org/search-results?query=MYERS%20MEADOW%20ADDITION&searchType=SubdivisionName',
          description:
            'Tarrant Appraisal District search for Myers Meadow Addition in Southlake. Sampled single-family accounts use neighborhood code 3S040P and ZIP 76092.'
        },
        {
          name: 'Southlake watering restrictions',
          url: 'https://www.cityofsouthlake.com/3870/View-Watering-Restrictions',
          description:
            'The city\'s year-round twice-weekly schedule: even addresses Wednesday and Saturday, odd addresses Thursday and Sunday, automatic watering from 6 p.m. to 10 a.m.'
        },
        {
          name: 'Southlake irrigation guidelines (February 2026)',
          url: 'https://www.cityofsouthlake.com/DocumentCenter/View/45655/Irrigation-Guidelines',
          description:
            'Permit, licensing, rain-and-freeze sensor, and inspection rules for irrigation work in Southlake. Ordinary head and minor pipe repairs are distinguished from a new system.'
        },
        {
          name: 'Carroll Senior High School',
          url: 'https://csh.southlakecarroll.edu/campus-information',
          description:
            'Carroll ISD lists the 11th and 12th grade campus at 1501 W. Southlake Boulevard, Southlake, TX 76092. Confirm the current attendance zone for a specific address with the district.'
        },
        {
          name: 'Rader and Crosstell soil series',
          url: 'https://soilseries.sc.egov.usda.gov/OSD_Docs/R/RADER.html',
          description:
            'USDA official series descriptions. Rader is the sandy loam on the flatter address points. Crosstell, the clay-subsoil soil on Clear Brook Court and the Redwing Court open space, is documented on the Crosstell series page.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Myers Meadow is in the{' '}
            <a
              href="https://www.cityofsouthlake.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              City of Southlake
            </a>{' '}
            and, on the sampled Tarrant Appraisal District accounts, in ZIP 76092. The 2020 management announcement
            placed the neighborhood in Carroll ISD. The 2015 Community Impact feature listed Carroll Elementary,
            Florence Elementary, and Durham Intermediate as schools in the area, and it placed the subdivision opposite{' '}
            <a
              href="https://csh.southlakecarroll.edu/campus-information"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Carroll Senior High School
            </a>
            , which the district lists at 1501 W. Southlake Boulevard. Attendance zones change, so confirm a campus for
            a specific address with{' '}
            <a
              href="https://www.southlakecarroll.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Carroll ISD
            </a>
            . The same 2015 feature said the neighborhood is about 3 miles from Southlake Town Square. FirstService
            described Bicentennial Park and Historic Downtown Grapevine as nearby.
          </p>
          <p>
            Outdoor watering follows the City of Southlake{' '}
            <a
              href="https://www.cityofsouthlake.com/2776/Water-Smart-Outside"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Water Smart, Outside
            </a>{' '}
            schedule. The city says residents, businesses, and homeowners associations use the same twice-weekly days,
            and it points people to weekly advice from the Tarrant Regional Water District through{' '}
            <a
              href="https://waterisawesome.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Water is Awesome
            </a>
            . New work follows the city&apos;s{' '}
            <a
              href="https://www.cityofsouthlake.com/DocumentCenter/View/45655/Irrigation-Guidelines"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              February 2026 irrigation guidelines
            </a>
            . Soil context for the two map units here is the USDA{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/R/RADER.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Rader
            </a>{' '}
            and{' '}
            <a
              href="https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CROSSTELL.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Crosstell
            </a>{' '}
            series. The pond, trails, and courts described in the 2020 release are association amenities, not a
            substitute for watering and drainage on the lot.
          </p>
        </>
      }
      ctaTitle="Ready to Improve Irrigation in Myers Meadow?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
