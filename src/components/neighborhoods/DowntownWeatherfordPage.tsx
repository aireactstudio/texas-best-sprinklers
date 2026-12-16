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

export default function DowntownWeatherfordPage() {
  return (
    <NeighborhoodPageTemplate
      cityName="Weatherford"
      citySlug="weatherford"
      neighborhoodName="Downtown Weatherford"
      canonicalUrl="https://sprinkleranddrains.com/weatherford/downtown"
      pageTitle="Historic Downtown Weatherford Sprinkler Repair, Drip & Drainage in Weatherford, TX"
      metaDescription="Sprinkler repair, drip, and drainage around the Parker County courthouse square in Weatherford, TX, from Palo Pinto Street to West Lee Avenue. Sandy loam over clay. Call (817) 304-7896."
      heroTitle="Downtown Weatherford Sprinkler Repair, Drip & Drainage"
      heroDescription="Downtown Weatherford is the National Register historic district around the 1886 Parker County courthouse. Federal soil data shows sandy loam over a tighter clay layer under much of it, plus pavement and storefronts, so irrigation here is about fast-drying turf, hard surfaces, and a creek corridor close by."
      introHeading="Sandy topsoil, a clay layer below it, and pavement on every side"
      intro={
        <>
          <p>
            Downtown Weatherford is built around the Parker County courthouse at 1 Courthouse Square. The county says the
            1886 building was designed by architect W. C. Dodson, and the City of Weatherford’s offices sit nearby at 303
            Palo Pinto Street. The National Park Service record for the Weatherford Downtown Historic District describes it
            as roughly bounded by Waco, Water, Walnut, and Lee Streets and lists periods of significance from the 1850s into
            the 1940s. The streets we use as reference points are Palo Pinto Street, York Avenue, West Church Street, East
            Church Street, North Waco Street, South Waco Street, North Main Street, South Main Street, West Lee Avenue, East
            Lee Avenue, West Water Street, East Water Street, North Walnut Street, South Walnut Street, North Alamo Street,
            South Alamo Street, North Elm Street, South Elm Street, West Oak Street, West Columbia Street, and Austin Avenue.
            Santa Fe Drive and Jack Borden Way run along the eastern side. Each one returned in OpenStreetMap through
            Nominatim as a street in Weatherford.
          </p>
          <p>
            What sits under those streets is not the heavy clay many people assume for Parker County. A USDA Web Soil Survey
            point check on each street returned sandy soils over a firmer layer. York Avenue, West Church Street, East Church
            Street, North Waco Street, North Main Street, South Walnut Street, North Elm Street, and Austin Avenue all
            returned Windthorst-Urban land complex, 2 to 8 percent slopes. The Windthorst surface is a very fine sandy loam
            about 25 centimeters, or 10 inches, deep, and below it is sandy clay with about 38 percent clay and a saturated
            conductivity of about 2.7 micrometers per second, against about 28 at the surface. Palo Pinto Street, South Waco
            Street, East Lee Avenue, West Columbia Street, and East Water Street returned Duffau-Urban land complex, 3 to 8
            percent slopes, whose loamy fine sand surface runs about 9 inches over sandy clay loam. West Lee Avenue, West
            Oak Street, North Alamo Street, and South Elm Street returned Venus-Urban land complex, a clay loam, and South
            Main Street returned Selden-Urban land complex, with loamy fine sand about 18 inches deep over sandy clay loam.
          </p>
          <p>
            Every one of those map units includes roughly 40 percent Urban land, which is the survey’s term for ground covered
            by buildings, streets, and parking. That is the other half of the picture. The courthouse lawn, the sidewalks, and the
            storefront roofs shed rain quickly, and the survey puts the Urban land component in hydrologic group D, its highest runoff class.
            Soil under pavement was not mapped in detail, so the soil description is only a guide for the planters, side yards,
            and lawns we actually work on. On Jack Borden Way the survey shows something different, Santo and Bunyan soils on
            0 to 1 percent slopes that are mapped as frequently flooded, which fits a creek corridor. Santa Fe Drive returned Clairette loam, and Holland Lake Drive, near the park, returned Venus loam, both on 3 to 5 percent slopes.
          </p>
          <p>
            In practice that mix explains what we see downtown. A sandy surface drains fast and dries quickly, so a sunny
            strip beside brick or a courthouse-side curb can wilt first, while the layer of sandy clay underneath holds water
            and can leave a shaded side yard wet a day later. Texas Best Sprinklers, Drainage and Lighting serves downtown as
            part of our <Int href="/weatherford">Weatherford sprinkler and drainage service area</Int>. We are a licensed
            irrigator (LI22462). We do not publish a job count for any street. We walk each zone, test pressure and coverage,
            and quote through <Int href="/contact">our contact page</Int>.
          </p>
        </>
      }
      highlights={[
        'USDA point checks on York Avenue, West Church Street, and North Waco Street returned Windthorst very fine sandy loam about 10 inches deep over sandy clay, so surface water drains quickly but the layer below it takes water slowly.',
        'Each of the four main map units under downtown carries about 40 percent Urban land, meaning buildings and pavement that shed rain fast, so storefront planters and side yards often receive runoff from a roof or sidewalk as well as the sprinkler.',
        'Jack Borden Way returned Santo and Bunyan soils mapped as frequently flooded, a sign that the east side sits close to a creek corridor and its floodplain.',
        'The City of Weatherford bars sprinklers on Monday and from 10 a.m. to 6 p.m., sends residential houses to Wednesday and Saturday or Thursday and Sunday by address, and gives businesses, churches, schools, and parks Tuesday and Friday.'
      ]}
      serviceFocus={[
        'Sprinkler repair for broken heads, cracked risers, stuck valves, and dry arcs on older systems in compact lots near the square.',
        'Drip conversion for foundation beds, street trees, and storefront planters, so water goes to roots instead of brick, limestone, and sidewalks.',
        'Controller programming that matches the City of Weatherford’s assigned days for a house, a business, or a church, with rain and freeze sensors where the hardware allows.',
        'Drainage planning for patio lows, alley grades, downspout discharge, and runoff from roofs and pavement.',
        'Outdoor lighting repair and additions for entries and walks that keep the historic street character.'
      ]}
      localTips={[
        'Check the meter type before you pick days. A house follows the even or odd schedule, while a shop, church, or office on the square follows the Tuesday and Friday schedule.',
        'On the sandy surface soils, run shorter cycles and check the sunny strip first. It often dries before the shaded side yard does.',
        'Do not judge a zone by the top inch. The sandy clay layer below can hold water after the surface looks dry, so probe before adding minutes.',
        'Point downspouts and splash blocks away from planters and foundations. On a lot with a lot of roof and pavement, runoff can add more water than the sprinkler does.',
        'After a First Monday weekend, walk the zones near any gathering area and look for heads that were kicked, buried, or tilted.',
        'Ask about historic district rules before you change anything visible from the street, such as a fence, a lighting fixture, or new hardscape.'
      ]}
      trustCards={[
        {
          title: 'A historic district with its own character',
          description:
            'The downtown district is listed on the National Register and the city runs a historic preservation program. We keep repairs inside the existing layout and describe visible work before we start.'
        },
        {
          title: 'Sandy soil over a firmer layer',
          description:
            'USDA point checks found fine sandy loam and loamy fine sand over sandy clay under the square. We use that to set short cycles and to place drip where roots can reach it.'
        },
        {
          title: 'Pavement and roofs everywhere',
          description:
            'About 40 percent of each mapped unit is Urban land. We account for roof, sidewalk, and parking runoff when we plan zones and drainage.'
        },
        {
          title: 'City days for houses and businesses',
          description:
            'Weatherford sets different days for residential and non-residential meters. We set the controller to the one that matches the address.'
        }
      ]}
      includeReviewSchema={false}
      reviews={curatedReviewItems}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler zone repair and nozzle matching on a North Texas lawn',
          caption: 'Zone repair and nozzle matching, nearby DFW project photo, not a downtown Weatherford street'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage work from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage at a low grade, nearby DFW project photo, not a downtown Weatherford street'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Entry and tree lighting from a Texas Best Sprinklers North Texas project',
          caption: 'Entry and tree lighting, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Windthorst very fine sandy loam on York Avenue, the church streets, and North Waco Street',
          description:
            'This map unit covers most of the blocks closest to the square. The surface is about 10 inches of very fine sandy loam with a saturated conductivity near 28 micrometers per second, then sandy clay that is closer to 2.7. Water moves through the top quickly and slows at the clay, so we favor short cycles and a probe check before adding runtime.'
        },
        {
          title: 'Duffau loamy fine sand on Palo Pinto Street, South Waco Street, and East Lee Avenue',
          description:
            'Duffau has a loamy fine sand surface about 9 inches deep with a conductivity near 91 micrometers per second in the survey, which is very fast. Below it the soil is sandy clay loam at about 9. A shallow, fast-draining topsoil dries out quickly in July, so turf here can show stress before the neighbor’s heavier soil does.'
        },
        {
          title: 'Venus clay loam on West Lee Avenue, West Oak Street, and North Alamo Street',
          description:
            'Venus is a clay loam with carbonate layers below the surface, and it stays a clay loam through the full surveyed profile. It holds more water than the sandy units and drains more slowly, so a slope in this unit can run off before it soaks. We split cycles and look at grade where a lot falls toward a street.'
        },
        {
          title: 'Selden on South Main Street and the Santo and Bunyan floodplain by Jack Borden Way',
          description:
            'South Main Street returned Selden-Urban land complex, with loamy fine sand about 18 inches deep over sandy clay loam and an aquic classification, meaning it can be wet for part of the year. Jack Borden Way returned soils mapped as frequently flooded. Low lots near the creek need drainage planning, not more water.'
        },
        {
          title: 'Backflow assemblies and older systems near the square',
          description:
            'The City of Weatherford says backflow prevention assemblies must be tested on installation, repair, or relocation, and recommends testing them each year. Testers must be registered with the city through the Building Division. Older downtown systems may predate the current device, so we look at the assembly at every visit.'
        }
      ]}
      pricing={[
        { label: 'Irrigation repair', range: '$180–$500 typical projects' },
        { label: 'Drip conversion or expansion', range: '$400–$1,400' },
        { label: 'Drainage planning and install', range: '$1,900–$7,500' }
      ]}
      processSteps={[
        'Downtown site assessment: meter type, roof and pavement runoff, shade, and what is visible from the street',
        'Pressure, flow, and zone-by-zone coverage tests, with the controller checked against the right City of Weatherford schedule',
        'Repair and upgrade options sorted by what has failed and what is only aging, with drip proposed for foundations and planters',
        'Implementation, cleanup, and zone testing so spray stays off brick, glass, walks, and neighbors',
        'Walkthrough, seasonal schedule, and 3-year new-install warranty if a new system is installed'
      ]}
      faqs={[
        {
          question: 'Which part of Weatherford does this page cover?',
          answer:
            'It covers the courthouse-square district and the residential blocks around it, roughly from Palo Pinto Street and York Avenue out to West Lee Avenue and Santa Fe Drive. The National Park Service describes the historic district as roughly bounded by Waco, Water, Walnut, and Lee Streets. For Hudson Oaks, Willow Park, Aledo, or rural acreage, see the other Weatherford neighborhood pages.'
        },
        {
          question: 'What watering days apply in downtown Weatherford?',
          answer:
            'The City of Weatherford keeps a year-round schedule. Sprinklers and irrigation are not allowed on Monday or between 10 a.m. and 6 p.m. any day. Residential addresses ending in 0, 2, 4, 6, or 8 water Wednesday and Saturday, and those ending in 1, 3, 5, 7, or 9 water Thursday and Sunday. Non-residential locations, including businesses, churches, schools, government buildings, parks, and medians, water Tuesday and Friday. The city approved the schedule on April 9, 2024, and it can change with drought stage, so confirm it on the city’s page before you reprogram.'
        },
        {
          question: 'Is downtown Weatherford clay soil?',
          answer:
            'Not under most of the blocks we checked. The USDA point checks along York Avenue, West Church Street, and North Waco Street returned very fine sandy loam about 10 inches deep over sandy clay, and Palo Pinto Street and East Lee Avenue returned loamy fine sand. West Lee Avenue and West Oak Street returned a clay loam. Roughly 40 percent of each mapped unit is buildings and pavement, so the soil we work in is often a planter, a side yard, or a strip beside a sidewalk.'
        },
        {
          question: 'Do I need a permit or historic review for sprinkler or drainage work?',
          answer:
            'Repairs that replace heads, valves, or controller settings usually stay inside the existing layout. A new system, a new backflow assembly, grading changes, or any visible exterior change in the historic district may involve the City of Weatherford, including its Building Division and its historic preservation program in Development Services. We describe the scope before work starts so you can check the rules, and we do not file city applications unless that is arranged separately.'
        },
        {
          question: 'Why does my planter on the square dry out while the lawn behind the shop stays wet?',
          answer:
            'A planter beside a sidewalk or brick wall is mostly sandy soil with hard surfaces around it, so it drains fast and bakes. A shaded lawn on sandy clay holds water longer. Drip for the planter, shorter cycles for the lawn, and separate zones for sun and shade are the usual fixes.'
        },
        {
          question: 'What do repairs, drip, and drainage usually cost?',
          answer:
            'Our planning ranges are $180 to $500 for irrigation repair, $400 to $1,400 for drip conversion or expansion, and $1,900 to $7,500 for drainage planning and installation. These are planning ranges and not a bid. Access, pipe condition, and how much pavement surrounds the work change the price, so an on-site quote is required.'
        },
        {
          question: 'Can you work on a business or church lawn on the square?',
          answer:
            'Yes. Those meters follow the city’s non-residential days, Tuesday and Friday, so we set the controller to that schedule and keep spray off sidewalks, glass, and parked cars.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Weatherford',
          description: 'The city hub for sprinkler repair, drip, drainage, and every Weatherford neighborhood we publish.',
          link: '/weatherford'
        },
        {
          name: 'Hudson Oaks',
          description: 'Newer subdivisions east of downtown along I-20, with clay lots and HOA plats.',
          link: '/weatherford/hudson-oaks'
        },
        {
          name: 'Willow Park',
          description: 'A growing town east of Weatherford with its own neighborhoods and lot sizes.',
          link: '/weatherford/willow-park'
        },
        {
          name: 'Aledo',
          description: 'Aledo-area homes and larger lots southeast of Weatherford.',
          link: '/weatherford/aledo'
        },
        {
          name: 'Annetta',
          description: 'Homes in and around Annetta, east of Weatherford.',
          link: '/weatherford/annetta'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Head replacement, valve leaks, dry arcs, and pressure problems on older downtown systems.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Planter, tree, and foundation drip that keeps water off brick and limestone.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Roof, patio, and alley drainage for lots surrounded by pavement.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Historic Parker County Courthouse',
          url: 'https://www.parkercountytx.gov/326/Historic-Parker-County-Courthouse',
          description:
            'The 1886 courthouse at 1 Courthouse Square anchors the district. The county describes it as the crown jewel of downtown, with a clock tower and a restored interior.'
        },
        {
          name: 'Chandor Gardens',
          url: 'https://weatherfordtx.gov/170/Chandor-Gardens',
          description:
            'A 3.5-acre garden at 711 West Lee Avenue, inside the historic district. It is a city attraction and not a substitute for diagnosing a private yard.'
        },
        {
          name: 'First Monday Trade Days',
          url: 'https://weatherfordtx.gov/883/First-Monday-Trade-Days',
          description:
            'The city runs the market in the historic district, with parking on Santa Fe Drive, from Friday through Sunday before the first Monday each month.'
        },
        {
          name: 'Town Creek Hike & Bike Trail',
          url: 'https://weatherfordtx.gov/1240/Town-Creek-Hike-Bike-Trail',
          description:
            'A 4.34-mile trail along Town Creek with a trailhead at the Town Creek Bridge, 801 Santa Fe Drive.'
        },
        {
          name: 'Holland Lake Park',
          url: 'https://weatherfordtx.gov/461/Holland-Lake-Park',
          description:
            'A 40-acre city park with trails and a softball complex, and a trailhead for the Town Creek trail.'
        },
        {
          name: 'Weatherford Public Library',
          url: 'https://weatherfordtx.gov/142/Library',
          description:
            'The city library page lists hours and services for residents near the square.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            The{' '}
            <Ext href="https://www.weatherfordtx.gov/" dark>
              City of Weatherford
            </Ext>{' '}
            publishes the current schedule on its{' '}
            <Ext href="https://www.weatherfordtx.gov/1478/Water-Conservation" dark>
              water conservation page
            </Ext>
            , with the drought stages on its{' '}
            <Ext href="https://weatherfordtx.gov/1479/Conservation-Stages/" dark>
              conservation stages page
            </Ext>{' '}
            and billing and service information on the{' '}
            <Ext href="https://www.weatherfordtx.gov/3657/Residential" dark>
              residential utilities page
            </Ext>
            . Backflow testing is covered on the city’s{' '}
            <Ext href="https://weatherfordtx.gov/3116/Cross-Connection-ControlBackflow" dark>
              cross-connection control page
            </Ext>
            . For how much to apply, weekly guidance is posted by{' '}
            <Ext href="https://waterisawesome.com/" dark>
              Water is Awesome
            </Ext>
            .
          </p>
          <p>
            Downtown families use{' '}
            <Ext href="https://www.weatherfordtx.gov/3014/Heritage-Park---Friendship-Playground" dark>
              Heritage Park
            </Ext>{' '}
            and the Town Creek trail, and students zone to{' '}
            <Ext href="https://www.weatherfordisd.com/" dark>
              Weatherford ISD
            </Ext>{' '}
            campuses by address. If you are comparing areas, the{' '}
            <Int href="/weatherford" dark>
              Weatherford hub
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
      ctaTitle="Ready to Improve Irrigation in Downtown Weatherford?"
      ctaSubtitle="Free quote for sprinkler repair, drip, drainage, or lighting. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
