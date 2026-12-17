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

export default function PantegoPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Arlington"
      citySlug="arlington"
      neighborhoodName="Pantego"
      canonicalUrl="https://sprinkleranddrains.com/arlington/pantego"
      pageTitle="Town of Pantego Sprinkler Repair, Irrigation & Drainage | Pantego, TX | Texas Best Sprinklers"
      metaDescription="Sprinkler repair, drip, and drainage in the Town of Pantego, TX, on Cresthaven Drive, Kidd Drive, and Winewood Drive. Sandy loam soils and Pantego's own watering rules. Call (817) 304-7896."
      heroTitle="Town of Pantego Sprinkler Repair, Irrigation & Drainage"
      heroDescription="Pantego is its own incorporated town, surrounded by Arlington and bordered by Dalworthington Gardens to the south. It runs its own water utility and sets its own irrigation rules, and USDA soil maps show sandy loam and loamy fine sand under much of the town rather than the heavy clay people expect."
      introHeading="A separate town with its own water utility, and sandier soil than most of Arlington"
      intro={
        <>
          <p>
            Pantego was incorporated in 1952 as a village and became a Type A general law city in 1967, according to the
            town&rsquo;s 2012 comprehensive plan. It is landlocked, with Arlington on the north, east, and west and
            Dalworthington Gardens to the south, and the plan describes its strongest growth as running from the 1960s into
            the early 1980s. The same plan says nearly half of Pantego&rsquo;s housing, retail, office, and industrial
            buildings were built before 1980. For irrigation, that usually means systems that have been repaired and
            re-zoned over several decades rather than new installs.
          </p>
          <p>
            The residential streets we use as reference points are Cresthaven Drive, Dickerson Drive, Stolper Drive, Kidd
            Drive, Lillian Drive, Winewood Drive, Robin Road, Oakridge Drive, Sarah Drive, Hilltop Lane, Conley Drive,
            Forest Drive, Oakhurst Drive, Silver Leaf Drive, Miller Lane, Mistletoe Lane, Peachtree Lane, Parkdale Court,
            and Melbourne Court. West Park Row Drive crosses the north side of town and Smith Barry Road runs along the
            southwest. Each of these returned in OpenStreetMap through Nominatim with Pantego as the town.
          </p>
          <p>
            Soil is where the old version of this page went wrong. USDA Web Soil Survey point checks at the street
            locations above returned four map units, and three of them are sandy at the surface. Cresthaven Drive,
            Dickerson Drive, Stolper Drive, Hilltop Lane, Conley Drive, Parkdale Court, and Robin Road returned
            Silstid-Urban land complex, where Silstid is loamy fine sand to about 27 inches over sandy clay loam. Kidd
            Drive, Lillian Drive, Sarah Drive, Forest Drive, Oakhurst Drive, Silver Leaf Drive, Miller Lane, Mistletoe
            Lane, Peachtree Lane, Melbourne Court, and West Park Row Drive returned Gasil-Urban land complex, a fine sandy
            loam about 10 inches deep over sandy clay loam. Winewood Drive and Oakridge Drive returned Crosstell-Urban land
            complex, fine sandy loam over clay, and Smith Barry Road returned Wilson-Urban land complex, clay loam over
            clay. These are single map points, not a soil test for any one yard.
          </p>
        </>
      }
      highlights={[
        'Pantego is a separate incorporated town with its own Public Works water utility at 1614 S Bowen Road, so its irrigation rules come from the Town of Pantego, not the City of Arlington.',
        'USDA point checks on Cresthaven Drive, Dickerson Drive, and Stolper Drive returned Silstid loamy fine sand about 27 inches deep, which takes water faster than clay and dries out sooner.',
        'Kidd Drive, Lillian Drive, and Forest Drive returned Gasil fine sandy loam about 10 inches deep over sandy clay loam, a well-drained profile in hydrologic group B.',
        'The Town of Pantego bans sprinkler watering from 10:00 a.m. to 6:00 p.m. every day, bans all outdoor watering during precipitation, and requires a backflow prevention assembly on every irrigation system.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, cracked risers, leaking valves, and dry arcs on systems that have been in the ground since Pantego grew in the 1960s through the early 1980s.',
        'Zone tuning for sandy soils, where loamy fine sand and fine sandy loam drain faster than clay and sunny turf can dry before shaded beds do.',
        'Controller programming that keeps sprinkler run times outside the town’s 10 a.m. to 6 p.m. window and uses rain and freeze sensors to skip cycles during precipitation.',
        'Drainage work along the Pantego Branch of Rush Creek corridor and for low side yards, downspout discharge, and runoff toward the street.',
        'Outdoor lighting repair and additions for entries, walks, and mature trees on established Pantego lots.'
      ]}
      localTips={[
        'Check the soil before you assume clay. On the Silstid and Gasil streets, the top layer is sand or sandy loam, so shorter, more frequent cycles can beat one long run.',
        'Keep every sprinkler cycle outside 10:00 a.m. to 6:00 p.m. The town allows hand watering with hoses, soaker hoses, or dispensers at other times, but not while rain is falling.',
        'Look at the backflow prevention assembly. Pantego requires one on each irrigation system to protect the town water supply.',
        'On clay streets such as Smith Barry Road, and on Crosstell lots on Winewood Drive and Oakridge Drive, the town’s cycle-and-soak advice applies: about five minutes per zone, then about thirty minutes to soak.',
        'About an hour after watering, the town suggests pushing a long screwdriver into the soil. If it slides easily to 6 to 8 inches, the area has had enough water.',
        'If the town activates a drought stage, watering days change. Check the current stage with Pantego Public Works before you reprogram.'
      ]}
      trustCards={[
        {
          title: 'Its own town, its own rules',
          description:
            'Pantego sets irrigation rules through its Water Resource Management Plan. We program controllers to the town’s rules for a Pantego address, not to a neighboring city’s.'
        },
        {
          title: 'Sandy soils on many streets',
          description:
            'USDA point checks found loamy fine sand and fine sandy loam under much of the town. We match run times and nozzles to how fast that soil takes and loses water.'
        },
        {
          title: 'Mature, established homes',
          description:
            'The town’s comprehensive plan says nearly half of its buildings predate 1980. We look for aging valves, heads, and wiring before recommending replacement.'
        },
        {
          title: 'Backflow and sensors',
          description:
            'Pantego requires a backflow prevention assembly on irrigation systems, and new systems need rain and freeze sensors. We check both at a visit.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a Pantego street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage at a low grade, nearby DFW project photo, not a Pantego street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Entry and tree lighting from a Texas Best Sprinklers North Texas project',
          caption: 'Entry and tree lighting, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Silstid loamy fine sand on Cresthaven Drive, Dickerson Drive, and Stolper Drive',
          description:
            'The USDA point checks on Cresthaven Drive, Dickerson Drive, Stolper Drive, Hilltop Lane, Conley Drive, Parkdale Court, and Robin Road returned Silstid-Urban land complex, 1 to 5 percent slopes. Silstid is mapped as loamy fine sand to about 25 inches, loamy fine sand again to about 69 inches, then sandy clay loam. It is well drained and in hydrologic group B, and about 40 percent of the unit is Urban land. Sandy topsoil lets water soak in quickly but does not hold it long, so turf here can dry out between waterings even when the schedule looks generous.'
        },
        {
          title: 'Gasil fine sandy loam on Kidd Drive, Lillian Drive, and Forest Drive',
          description:
            'Kidd Drive, Lillian Drive, Sarah Drive, Forest Drive, Oakhurst Drive, Silver Leaf Drive, Miller Lane, Mistletoe Lane, Peachtree Lane, Melbourne Court, and West Park Row Drive returned Gasil-Urban land complex, 1 to 8 percent slopes. Gasil is fine sandy loam to about 10 inches over sandy clay loam, well drained, hydrologic group B. The slopes in this unit run a little steeper than the Silstid unit, so runoff toward the curb or a lower neighbor is worth checking on the downhill side of a lot.'
        },
        {
          title: 'Crosstell and Wilson clay on Winewood Drive, Oakridge Drive, and Smith Barry Road',
          description:
            'Not every Pantego street is sandy. Winewood Drive and Oakridge Drive returned Crosstell-Urban land complex, fine sandy loam about 5 inches deep over clay, moderately well drained and hydrologic group D. Smith Barry Road returned Wilson-Urban land complex, clay loam over clay, also group D. On these streets water applied too fast will run off, which is exactly the case the town’s cycle-and-soak guidance is written for.'
        },
        {
          title: 'Town of Pantego irrigation rules, year round',
          description:
            'The town’s Landscaping and Irrigation page says the year-round rules in its Water Resource Management Plan, adopted by Ordinance 11-652, apply to all locations regardless of zoning and are enforced by warnings and fines. Sprinklers, whether underground systems or faucet-run, are never allowed between 10:00 a.m. and 6:00 p.m. All outdoor watering is prohibited during any form of precipitation. Each irrigation system must have a backflow prevention assembly, new systems must include rain and freeze sensors, and using a poorly maintained system that leaks or sprays onto driveways, sidewalks, streets, or fences is prohibited.'
        },
        {
          title: 'Drought stages and watering days',
          description:
            'The town’s plan does not set assigned watering days for normal conditions. Under its drought contingency plan, Stage 1 limits sprinkler watering to twice per week: even-numbered residential addresses on Tuesdays and Saturdays, odd-numbered addresses on Thursdays and Sundays, and non-residential locations on Wednesdays and Fridays. Stage 2 limits sprinkler watering to once every seven days. Because stages can change, confirm the current status with Pantego Public Works.'
        },
        {
          title: 'Creeks and stormwater',
          description:
            'The comprehensive plan notes that two creeks cross the town: the Pantego Branch of Rush Creek, which meanders northwest through southern Pantego, and an unnamed creek in the east that crosses Park Row Drive. It also says mature tree canopy exists mainly near these creeks. Lots close to a creek corridor can see higher groundwater or slower drainage after storms, so we look at grade and discharge points before adding irrigation. Pantego Public Works enforces the town’s stormwater ordinances.'
        },
        {
          title: 'Older systems in a built-out town',
          description:
            'The comprehensive plan describes Pantego as a mature suburban community with less than about 4 percent of its land still vacant, and says nearly half its buildings were built before 1980. Systems of that age often have mixed heads from past repairs, older controllers, and valves that weep. We test each zone, separate what has failed from what is only dated, and quote before any work. Any price is given in a written quote after the visit.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Pantego site assessment: confirm the address is inside the town, check soil texture, shade, slope, and the backflow assembly',
        'Pressure, flow, and zone-by-zone coverage tests, with the controller checked against the town’s 10 a.m. to 6 p.m. ban and any active drought stage',
        'Repair and upgrade options separated into failed parts and aging parts, with drip proposed for beds and foundations where spray overshoots',
        'Repairs, cleanup, and zone testing so spray stays off driveways, sidewalks, streets, and fences',
        'Walkthrough, seasonal schedule for sandy or clay soil, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Is Pantego part of Arlington?',
          answer:
            'No. Pantego is a separate incorporated town surrounded by Arlington, with Dalworthington Gardens to the south. It was incorporated in 1952 and runs its own water utility through Pantego Public Works. That is why this page uses the Town of Pantego’s irrigation rules rather than City of Arlington rules.'
        },
        {
          question: 'What are the watering rules in the Town of Pantego?',
          answer:
            'Year round, sprinklers cannot run between 10:00 a.m. and 6:00 p.m., and all outdoor watering is prohibited during precipitation. Hand watering with hoses, soaker hoses, or dispensers is allowed at other times unless rain is falling. Every irrigation system must have a backflow prevention assembly, and new systems must have rain and freeze sensors. Spraying onto driveways, sidewalks, streets, or fences, or running a leaking system, is prohibited. The town enforces these rules with warnings and fines.'
        },
        {
          question: 'Does Pantego have assigned watering days?',
          answer:
            'Not under normal conditions, based on the town’s Landscaping and Irrigation page, which lists the year-round rules without assigned days. Assigned days apply when the town activates a drought stage. In Stage 1, sprinkler watering is limited to twice a week: even addresses on Tuesday and Saturday, odd addresses on Thursday and Sunday, and non-residential locations on Wednesday and Friday. Check with the town for the current stage.'
        },
        {
          question: 'Is Pantego clay soil?',
          answer:
            'Only in places. USDA point checks on Cresthaven Drive, Dickerson Drive, and Stolper Drive returned Silstid loamy fine sand, and Kidd Drive, Lillian Drive, and Forest Drive returned Gasil fine sandy loam over sandy clay loam. Winewood Drive and Oakridge Drive returned Crosstell, which has clay below a thin sandy loam top, and Smith Barry Road returned Wilson clay loam over clay. A soil probe at your own yard is the best check.'
        },
        {
          question: 'Why does my Pantego lawn dry out faster than my neighbor’s?',
          answer:
            'On the sandy Silstid and Gasil soils, water moves down quickly and the top layer holds less of it, so sunny turf can dry sooner. Sun, slope, and head spacing matter too. We check soil texture, pressure, and coverage before changing run times.'
        },
        {
          question: 'Do I need a permit to add sprinkler heads in Pantego?',
          answer:
            'Permit rules for irrigation work are set by the Town of Pantego, not Arlington. Ask Pantego’s Building Department before a new system or a backflow change. Repairs that replace a head or valve in the same spot usually stay within the existing system, and we describe the scope before work starts.'
        },
        {
          question: 'What do repairs, drip, and drainage usually cost?',
          answer:
            'Our planning ranges are $180 to $500 for irrigation repair, $400 to $1,400 for drip conversion or expansion, and $1,900 to $7,500 for drainage planning and installation. These are planning ranges, not a bid. Access, pipe condition, and drainage layout change the price, so an on-site quote is required.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Arlington',
          description: 'The Arlington hub for sprinkler repair, drainage, and the nearby communities we cover.',
          link: '/arlington'
        },
        {
          name: 'Dalworthington Gardens',
          description: 'The neighboring town directly south of Pantego.',
          link: '/arlington/dalworthington-gardens'
        },
        {
          name: 'Interlochen',
          description: 'A northwest Arlington neighborhood built around a private lake and canals.',
          link: '/arlington/interlochen'
        },
        {
          name: 'Viridian',
          description: 'A newer Arlington community with its own lot layouts.',
          link: '/arlington/viridian'
        },
        {
          name: 'Tierney Road',
          description: 'An Arlington neighborhood page for homes along and near Tierney Road.',
          link: '/arlington/tierney-road'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head, valve, riser, and wiring repairs on established Pantego systems.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Bed, tree, and foundation drip that keeps spray off pavement.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Yard Drainage Systems',
          description: 'Drainage for low side yards, downspouts, and lots near the creek corridors.',
          link: '/services/yard-drainage-systems'
        }
      ]}
      attractions={[
        {
          name: 'Bicentennial Park',
          url: 'https://www.townofpantego.com/park',
          description:
            'The town’s main park, which Pantego describes as the center of its community for decades, with town events held there through the year.'
        },
        {
          name: 'Pantego Landscaping and Irrigation',
          url: 'https://www.townofpantego.com/departments/publicworks/lawn',
          description:
            'The town’s page for year-round irrigation rules, backflow, sensors, and cycle-and-soak advice for clay-based soils.'
        },
        {
          name: 'Pantego Public Works',
          url: 'https://www.townofpantego.com/departments/publicworks',
          description:
            'The department that operates the town’s water system, streets, and drainage, at 1614 S Bowen Road.'
        },
        {
          name: 'Pantego Stormwater',
          url: 'https://www.townofpantego.com/departments/publicworks/stormwater',
          description:
            'The town’s stormwater pollution control page, which asks residents to keep yard debris and chemicals out of storm drains.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Living in Pantego means living in a small town that happens to be wrapped by a much larger city. Town Hall and
            Public Works sit at 1614 S Bowen Road, and the town’s water comes from its own utility rather than from
            Arlington. The town’s{' '}
            <Ext href="https://www.townofpantego.com/departments/publicworks/lawn">Landscaping and Irrigation page</Ext>{' '}
            is the place to confirm current rules. It notes that the town’s highest summer water use is usually around
            4:00 a.m., and it recommends early-morning watering to limit evaporation.
          </p>
          <p>
            The housing is mostly established single-family streets, with apartments and some smaller multi-unit housing
            mixed in. Because much of the building stock dates to the growth years before 1980, irrigation work here is
            often about bringing an older system back into balance: matching nozzles, replacing worn valves, and adding
            rain and freeze sensors to a controller that never had them. On sandy streets,{' '}
            <Int href="/services/sprinkler-system-check-up">a sprinkler system check-up</Int> is a practical way to see
            whether dry spots come from coverage, pressure, or the soil itself.
          </p>
          <p>
            Drainage questions often come up near the creek corridors and on the clay streets in the southwest. If water
            sits in a side yard or runs toward the foundation after storms, our{' '}
            <Int href="/services/french-drains">French drain</Int> and{' '}
            <Int href="/services/drainage-solutions">drainage solutions</Int> pages explain the options. For beds and
            foundation plantings, <Int href="/services/drip-irrigation">drip irrigation</Int> keeps water at the roots
            instead of on sidewalks, which the town prohibits.
          </p>
          <p>
            If you are comparing nearby areas, the{' '}
            <Int href="/arlington" dark>
              Arlington hub
            </Int>{' '}
            lists every community we cover around Pantego, including{' '}
            <Int href="/arlington/dalworthington-gardens" dark>
              Dalworthington Gardens
            </Int>{' '}
            to the south and{' '}
            <Int href="/arlington/interlochen" dark>
              Interlochen
            </Int>{' '}
            in northwest Arlington. Our{' '}
            <Int href="/services/sprinkler-repair" dark>
              sprinkler repair
            </Int>{' '}
            and <Int href="/services/outdoor-lighting" dark>
              outdoor lighting
            </Int>{' '}
            pages explain what a visit covers, and quotes go through{' '}
            <Int href="/contact" dark>
              our contact page
            </Int>
            .
          </p>
        </>
      }
      ctaTitle="Need Sprinkler or Drainage Help in the Town of Pantego?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
