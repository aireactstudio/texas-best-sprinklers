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

export default function InterlochenPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Arlington"
      citySlug="arlington"
      neighborhoodName="Interlochen"
      canonicalUrl="https://sprinkleranddrains.com/arlington/interlochen"
      pageTitle="Lake Interlochen Sprinkler Repair, Lakefront Drainage & Irrigation | Arlington, TX | Texas Best Sprinklers"
      metaDescription="Sprinkler repair, drip, and drainage for Lake Interlochen in northwest Arlington, TX, on Westwood Drive, Findlay Drive, and Crowley Road. Canal-fill soils, slopes, and City of Arlington watering hours. Call (817) 304-7896."
      heroTitle="Lake Interlochen Sprinkler Repair, Lakefront Drainage & Irrigation"
      heroDescription="Interlochen is a northwest Arlington neighborhood built around a private 12-acre lake with five canals. The developer dug the canals and used the fill to raise the home sites, and USDA soil maps show human-moved soils along the water and sandy loam over clay on the higher streets."
      introHeading="A lake neighborhood carved from a creek floodplain, with fill soils along the water"
      intro={
        <>
          <p>
            The Lake Interlochen homeowners association history says developer Robert Findlay began studying more than 100
            acres in the floodplain where Rush Creek and Village Creek merged in 1970. His approach was to dig a network
            of canals and use the fill dirt to elevate the home sites, and he said the fill was compacted to highway
            standards. The first house was built in 1972. The association describes a private 12-acre lake with five
            channels, nearly three miles of shoreline, and 140 waterfront homes plus 126 homes off the water across the
            107-acre neighborhood. It also notes that the lake is part of the rainwater drainage system serving northwest
            Arlington.
          </p>
          <p>
            The City of Arlington&rsquo;s Interlochen holiday lights map and police guidance show the streets inside the
            neighborhood: Westwood Drive, where visitors enter from Randol Mill Road, plus Waltham Court, Postbridge Court,
            Porto Bello Court, Crowley Road, Crownhill Drive, Millbrook Drive, Findlay Drive, Loch Lomond Drive, Portofino
            Drive, Pin Oak Lane, Oak Cliff Lane, Black Oak Lane, and North Bowen Road, which the map marks as an alternate
            exit. Riverview Drive and Millbrook Drive run on the east side toward West Randol Mill Road. Each of these
            names returned in OpenStreetMap through Nominatim as a street in Arlington, ZIP 76012.
          </p>
          <p>
            USDA Web Soil Survey point checks line up with that history. Westwood Drive, Waltham Court, Postbridge Court,
            Porto Bello Court, Millbrook Drive, Millbrook Court, and Loch Lomond Drive returned &ldquo;Arents, frequently
            flooded.&rdquo; Arents are soils made by human transport of material, which fits a neighborhood built on
            dredged fill, and the texture is listed as variable. Crowley Road, Crownhill Drive, Loch Lomond Court,
            Portofino Drive, Portofino Court, Pin Oak Lane, Oak Cliff Lane, Black Oak Lane, Riverview Drive, and North
            Bowen Road returned Birome-Aubrey-Urban land complex, 5 to 15 percent slopes, with fine sandy loam over clay.
            Findlay Drive returned Frio-Urban land complex, silty clay, occasionally flooded. Each figure comes from one mapped point, so treat it as a guide to the
            street and not as a soil test or flood determination for a specific lot.
          </p>
        </>
      }
      highlights={[
        'Interlochen was built from 1972 on land raised with canal fill, and USDA point checks along Westwood Drive, Waltham Court, and Porto Bello Court returned Arents, the map unit for human-moved soils.',
        'Higher streets such as Crowley Road, Pin Oak Lane, and Oak Cliff Lane returned Birome-Aubrey soils on 5 to 15 percent slopes: fine sandy loam over clay, so water can soak the top layer and then slow down.',
        'Findlay Drive returned Frio silty clay, a heavier floodplain soil that holds water longer than the sandy loam on the slopes.',
        'The City of Arlington does not restrict watering by day of the week, but city code prohibits lawn and landscape irrigation from 10 a.m. to 6 p.m. every day, year round.'
      ]}
      serviceFocus={[
        'Fixing heads that have sunk or tilted in canal-fill yards, plus cracked risers, stuck valves, and dry arcs on systems dating from the 1970s build-out.',
        'Slope-aware zone tuning on the Birome-Aubrey streets, where 5 to 15 percent grades let water run to the bottom of the lawn before it soaks in.',
        'Lakefront and canal-side drainage checks, including downspout discharge, the shoreline edge, and low spots behind waterfront homes.',
        'Timer setup that keeps every cycle before 10 a.m. or after 6 p.m., with a rain and freeze sensor added where an older controller lacks one.',
        'Low-voltage lighting for paths, trees, and waterfront edges, plus repair of holiday-season lighting circuits and fixtures.'
      ]}
      localTips={[
        'On the sloping Birome-Aubrey streets, split long runs into cycles so water can soak the sandy loam before it moves downhill toward the street or the lake.',
        'Probe fill-soil lawns after watering. Arents texture is mapped as variable, so two yards on the same canal street can take water differently.',
        'Keep heads along the lake edge aimed inland. Spray that lands in the water is wasted, and runoff can carry fertilizer toward the lake.',
        'After the December lights season, walk zones near displays and look for heads or valve boxes that were stepped on, buried, or tilted.',
        'Schedule sprinkler cycles before 10 a.m. or after 6 p.m. Arlington allows hand watering and soaker hoses during the daytime window.',
        'Watch Frio silty clay areas on Findlay Drive after storms. Heavy floodplain soils drain slowly, so check for soggy spots before adding run time.'
      ]}
      trustCards={[
        {
          title: 'Built on canal fill',
          description:
            'The canals were dug and the spoil used to raise the home sites. USDA maps the waterfront streets as Arents, human-moved soils with variable texture.'
        },
        {
          title: 'Slopes on the higher streets',
          description:
            'The Birome-Aubrey unit is mapped at 5 to 15 percent slopes. We set cycle-and-soak timing so water stays on the lawn instead of running off.'
        },
        {
          title: 'A lake that drains northwest Arlington',
          description:
            'The homeowners association says the lake is part of the area’s rainwater drainage system. We plan drainage so yard runoff is controlled, not pushed to the shore.'
        },
        {
          title: 'City of Arlington hours',
          description:
            'Arlington has no assigned watering days, but irrigation is barred from 10 a.m. to 6 p.m. We program controllers to that window.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not an Interlochen street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage at a low grade, nearby DFW project photo, not an Interlochen street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Entry and tree lighting from a Texas Best Sprinklers North Texas project',
          caption: 'Entry and tree lighting, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Arents fill soils along Westwood Drive, Waltham Court, and the canals',
          description:
            'Westwood Drive, Waltham Court, Postbridge Court, Porto Bello Court, Millbrook Drive, Millbrook Court, and Loch Lomond Drive returned Arents, frequently flooded. Arents are well drained and in hydrologic group A, which means water moves through them readily, but the USDA lists their texture as variable because the material was moved by people. The “frequently flooded” label describes the mapped floodplain setting; the developer raised the home sites with compacted fill, so it is not a statement about any individual house. For irrigation, variable fill means we test infiltration on site rather than assume one soil type.'
        },
        {
          title: 'Birome-Aubrey sandy loam over clay on Crowley Road, Pin Oak Lane, and Oak Cliff Lane',
          description:
            'Crowley Road, Crownhill Drive, Crownhill Court, Loch Lomond Court, Portofino Drive, Portofino Court, Pin Oak Lane, Oak Cliff Lane, Black Oak Lane, Riverview Drive, Shoreham Court, Verona Court, and North Bowen Road returned Birome-Aubrey-Urban land complex, 5 to 15 percent slopes. Aubrey is fine sandy loam to about 13 inches over clay, and Birome is fine sandy loam to about 20 inches over clay. Both are well drained, and about 30 percent of the unit is Urban land. Water soaks into the sandy top quickly, then slows at the clay, and on a slope it can run downhill before it gets there.'
        },
        {
          title: 'Frio silty clay on Findlay Drive',
          description:
            'Findlay Drive returned Frio-Urban land complex, 0 to 1 percent slopes, occasionally flooded. Frio is silty clay through the profile, well drained by classification but much heavier than the sandy loam on the slopes. Nearly flat, heavy soil holds surface water longer after rain, so we look for low spots and slow drainage there before increasing irrigation.'
        },
        {
          title: 'City of Arlington watering rules',
          description:
            'The City of Arlington’s water conservation page says city code prohibits irrigation of lawns and landscape between 10 a.m. and 6 p.m. daily, with exceptions for hand watering and soaker hoses, and that systems installed after January 1, 2007 must have a rain and freeze sensor. The city also requires irrigation permits for new installations and for additions of sprinkler heads or zone valves, while replacing a head in the same location does not need a permit. A 2024 Arlington Water Utilities article says watering in Arlington is not restricted by days of the week.'
        },
        {
          title: 'Lakefront lots and the drainage role of the lake',
          description:
            'The homeowners association says the lake is part of the rainwater drainage system serving northwest Arlington, with a pump and overflow system that keeps the lake level steady. Waterfront yards slope toward the water, so sprinkler overspray and downspout discharge can carry soil and lawn chemicals to the shoreline. We aim heads away from the water, check that downspouts do not dump onto bare slopes, and keep drainage outlets from eroding the bank.'
        },
        {
          title: 'Holiday lights traffic and landscape wear',
          description:
            'The Lights at Interlochen dates back decades, and the city’s 2025 announcement marked its 50th year, with nearly 200 homes decorating and large visitor traffic from December 13 through 25. Heavy foot and vehicle traffic along the route can compact turf strips and damage heads near curbs. A zone check in January is a sensible time to find broken heads and reset tilted ones.'
        },
        {
          title: 'Systems from the 1970s build-out',
          description:
            'With the first house built in 1972, many Interlochen irrigation systems have been repaired in pieces over the years. Mixed nozzle types, older valves, and controllers without sensors are common on systems of that age. We test each zone, separate failed parts from dated parts, and quote before work begins. Pricing is quoted on site after we see the lot.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Walk the lot from the street to the shoreline or back fence, noting slope, fill or native soil, and where rainwater leaves the property',
        'Run every zone by hand, record static and running pressure, and compare the timer program with Arlington’s daytime irrigation ban',
        'Sort findings into parts that have failed, parts that are simply old, and layout problems caused by slope or the lake edge',
        'Make the repairs, flush lines, and re-test each zone so heads cover turf and beds without throwing water into the lake or street',
        'Leave a written seasonal program for the soil on that lot, plus the 3-year new-install warranty if a new system goes in'
      ]}
      faqs={[
        {
          question: 'Where is Interlochen in Arlington?',
          answer:
            'Interlochen is in northwest Arlington, ZIP 76012. The City of Arlington directs holiday lights visitors to enter from Westwood Drive at Randol Mill Road, and the neighborhood lies south of West Randol Mill Road and west of North Bowen Road. Its streets include Westwood Drive, Crowley Road, Findlay Drive, Portofino Drive, and Pin Oak Lane.'
        },
        {
          question: 'What watering rules apply in Interlochen?',
          answer:
            'Interlochen is in the City of Arlington. City code prohibits lawn and landscape irrigation between 10 a.m. and 6 p.m. daily, year round, with exceptions for hand watering and soaker hoses. Arlington Water Utilities said in 2024 that watering in Arlington is not restricted by days of the week. Systems installed after January 1, 2007 must have a rain and freeze sensor. Drought rules can change, so check the city’s water conservation page.'
        },
        {
          question: 'What kind of soil is in Interlochen?',
          answer:
            'It depends on the street. USDA point checks on Westwood Drive, Waltham Court, Porto Bello Court, and Millbrook Drive returned Arents, human-moved soils with variable texture, which fits the canal fill used to raise the lots. Crowley Road, Pin Oak Lane, and Oak Cliff Lane returned Birome-Aubrey fine sandy loam over clay on 5 to 15 percent slopes. Findlay Drive returned Frio silty clay. A probe in your own yard is the best check.'
        },
        {
          question: 'Why does water run off my sloped Interlochen lawn?',
          answer:
            'On the Birome-Aubrey streets, a sandy loam top sits over clay, and slopes of 5 to 15 percent let water move downhill once the top layer is wet. Shorter cycles with soak time between them, pressure-regulated heads, and drip on steep beds usually help more than longer run times.'
        },
        {
          question: 'Do I need a permit to add sprinkler heads in Arlington?',
          answer:
            'The City of Arlington requires irrigation permits for new installations and for additions of sprinkler heads or zone valves to existing systems. Replacing a sprinkler head with a new one in the same location does not require a permit. The city’s landscape irrigation program is managed through Planning and Development.'
        },
        {
          question: 'Can sprinkler overspray affect the lake?',
          answer:
            'Spray that lands in the lake is wasted water, and runoff from lawns can carry fertilizer and soil toward the shoreline. We adjust arcs and nozzles so water stays on turf and beds, and we can convert narrow lakefront strips to drip.'
        },
        {
          question: 'How is a quote for an Interlochen property put together?',
          answer:
            'We price after seeing the lot, because a flat off-water yard and a sloped waterfront yard can need very different work. As a rough planning guide, irrigation repair often falls around $180 to $500, drip conversion or expansion around $400 to $1,400, and drainage around $1,900 to $7,500. Shoreline access, slope, and pipe condition move the final number, and the written quote is what counts.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Arlington',
          description: 'Citywide sprinkler, drainage, and lighting pages, plus links to each Arlington-area community.',
          link: '/arlington'
        },
        {
          name: 'Pantego',
          description: 'A separate incorporated town surrounded by Arlington, with its own water utility and rules.',
          link: '/arlington/pantego'
        },
        {
          name: 'Dalworthington Gardens',
          description: 'A neighboring town south of Pantego with established residential streets.',
          link: '/arlington/dalworthington-gardens'
        },
        {
          name: 'Viridian',
          description: 'Master-planned Arlington neighborhood with newer construction.',
          link: '/arlington/viridian'
        },
        {
          name: 'Tierney Road',
          description: 'Homes along the Tierney Road corridor in Arlington.',
          link: '/arlington/tierney-road'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head, valve, and coverage repairs on established Interlochen systems.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Drip for sloped beds and narrow lakefront strips where spray overshoots.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Yard Drainage Systems',
          description: 'Drainage for slopes, low spots, and waterfront yards.',
          link: '/services/yard-drainage-systems'
        }
      ]}
      attractions={[
        {
          name: 'Lake Interlochen',
          url: 'https://lakeinterlochen.com/',
          description:
            'The homeowners association site describes the private 12-acre lake with five channels, nearly three miles of shoreline, and the neighborhood’s yearly events.'
        },
        {
          name: 'Robert Findlay and the Lake Interlochen History',
          url: 'https://lakeinterlochen.com/robert-findlay-lived-his-dream/',
          description:
            'The association’s history of the developer who planned the canals in 1970 and built the first house in 1972.'
        },
        {
          name: 'Lights at Interlochen',
          url: 'https://www.arlingtontx.gov/News-Articles/2024/December/Know-Before-You-Go-Lights-at-Interlochen-2024',
          description:
            'The City of Arlington’s holiday lights guide, with the entry at Westwood Drive and Randol Mill Road and the streets along the route.'
        },
        {
          name: 'Arlington Water Conservation',
          url: 'https://www.arlingtontx.gov/City-Services/Water-Utilities/Water-Conservation',
          description:
            'The city’s page for irrigation hours, rain and freeze sensor rules, permits, and leak tests.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            Interlochen grew up around water. The Lake Interlochen homeowners association describes tree-lined streets,
            wooded parks, and a private lake shared by 140 waterfront homes and 126 homes off the water. The history of{' '}
            <Ext href="https://lakeinterlochen.com/robert-findlay-lived-his-dream/">Robert Findlay</Ext> explains how the
            canals were dug from the creek floodplain and the fill used to raise the lots. That history matters for
            irrigation because the soil on a canal street can be very different from the soil a few blocks up the slope.
          </p>
          <p>
            Each December the neighborhood hosts the Lights at Interlochen. The{' '}
            <Ext href="https://www.arlingtontx.gov/News-Articles/2024/December/Know-Before-You-Go-Lights-at-Interlochen-2024">
              City of Arlington’s visitor guide
            </Ext>{' '}
            routes traffic in from Westwood Drive at Randol Mill Road and along a two-mile trail through the
            neighborhood. Displays add outdoor lighting circuits and extension cords across lawns, so it is worth checking
            valve boxes and heads near the curb once the season ends. For landscape lighting repair outside the holidays,
            see our <Int href="/services/landscape-lighting-repair">landscape lighting repair</Int> page.
          </p>
          <p>
            For watering, Interlochen follows City of Arlington rules, which you can confirm on the city’s{' '}
            <Ext href="https://www.arlingtontx.gov/City-Services/Water-Utilities/Water-Conservation">
              water conservation page
            </Ext>
            . Weekly watering advice for North Texas is posted by{' '}
            <Ext href="https://waterisawesome.com/weekly-watering-advice">Water is Awesome</Ext>. On sloped lots,{' '}
            <Int href="/services/drip-irrigation">drip irrigation</Int> can keep water in beds without runoff, and{' '}
            <Int href="/services/sod-and-land-leveling">sod and land leveling</Int> can help where settling has left low
            spots.
          </p>
          <p>
            Homeowners weighing work elsewhere in the city can start from the{' '}
            <Int href="/arlington" dark>
              Arlington hub
            </Int>
            , which links to{' '}
            <Int href="/arlington/pantego" dark>
              the Town of Pantego
            </Int>{' '}
            and{' '}
            <Int href="/arlington/viridian" dark>
              Viridian
            </Int>
            . Our{' '}
            <Int href="/services/sprinkler-repair" dark>
              sprinkler repair
            </Int>
            ,{' '}
            <Int href="/services/irrigation-repair" dark>
              irrigation repair
            </Int>
            , and{' '}
            <Int href="/services/yard-drainage-systems" dark>
              yard drainage
            </Int>{' '}
            pages describe the scope of each service, and estimates are arranged through{' '}
            <Int href="/contact" dark>
              our contact page
            </Int>
            .
          </p>
        </>
      }
      ctaTitle="Need Sprinkler or Drainage Help in Interlochen?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
