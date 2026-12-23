import React from 'react';
import NeighborhoodPageTemplate from '@/components/templates/NeighborhoodPageTemplate';

export default function EstatesAtTour18Page() {
  return (
    <NeighborhoodPageTemplate
      cityName="Flower Mound"
      citySlug="flower-mound"
      neighborhoodName="The Estates at Tour 18"
      canonicalUrl="https://sprinkleranddrains.com/flower-mound/estates-at-tour-18"
      pageTitle="Estates at Tour 18 Golf-Course Irrigation & Drainage in Flower Mound, TX"
      metaDescription="Sprinkler repair, drip, and drainage for gated Estates at Tour 18 lots on Tour 18 Drive, Lighthouse Drive, Baltusrol Drive, and Pine Valley Drive in Flower Mound, TX. USDA Cross Timbers soils, Town watering days, and HOA design review. Call (817) 304-7896."
      heroTitle="Estates at Tour 18 Golf-Course Lot Irrigation & Drainage"
      heroDescription="Large gated estate lots wrapped around the Tour 18 golf course in northeast Flower Mound, along Tour 18 Drive, Lighthouse Drive, Amen Corner, Baltusrol Drive, Pine Valley Drive, and Southern Hills Drive. Sandy Cross Timbers topsoil over clay or shallow rock changes how each fairway-side lawn should be watered and drained."
      introHeading="Watering and draining estate lots around the Tour 18 fairways"
      intro={
        <>
          <p>
            The Estates at Tour 18 is a gated, single-family golf community in the northeast corner of Flower Mound,
            Denton County, ZIP 75022. OpenStreetMap outlines the neighborhood as a long north-south area east of Cross
            Timbers Road (FM 1171), with Montalcino Estates along its west side. Inside that outline, the mapped streets
            carry golf-course names: Tour 18 Drive and Lighthouse Drive at the south end; Amen Corner, Doral Court East,
            and Doral Court West near the middle; and Baltusrol Drive, Pine Valley Drive, Southern Hills Drive, Southern
            Hills Court, Firestone Drive, Muirfield Court, Masters Court, Oakmont Court, Riviera Court, and Sawgrass
            Drive toward the north. OpenStreetMap also traces fairways, greens, tee boxes, sand bunkers, and a water
            hazard through the interior of the community, so many back yards sit directly beside maintained golf turf.
          </p>
          <p>
            The ground under these lots is Cross Timbers country, not the uniform black clay many people assume covers
            all of North Texas. USDA Soil Data Access point checks on the streets inside the neighborhood return five
            mapped soils, and each one behaves differently under a sprinkler. Along Southern Hills Drive, Doral Court
            West, Firestone Drive, and Oakmont Court, the survey maps Gasil fine sandy loam, 1 to 3 percent slopes (map
            unit 35): well drained, Hydrologic Group B, with about 66 percent sand and only 8 percent clay through the
            top 33 cm, then a 25 percent clay subsoil. Riviera Court and the south end of Tour 18 Drive fall on the
            steeper Gasil unit (3 to 8 percent slopes, map unit 36). Water soaks into Gasil quickly, but the sandy
            surface also dries out faster between the Town&apos;s two allowed watering days.
          </p>
          <p>
            Other streets sit on soils with a sharp texture break. At Amen Corner and Doral Court East, USDA maps
            Callisburg fine sandy loam, 1 to 3 percent slopes (map unit 23, Hydrologic Group C): roughly 70 percent sand
            in the top 13 cm, then about 40 percent clay from there down past a meter. The southern stretch of Tour 18
            Drive and Lighthouse Drive is Birome fine sandy loam, 3 to 5 percent slopes (map unit 12, Group C), with a
            sandy top 15 cm over 45 percent clay and paralithic bedrock mapped near 86 cm. Much of the north and center,
            including Pine Valley Drive, Baltusrol Drive, Sawgrass Drive, Masters Court, Muirfield Court, Lighthouse
            Drive, and Southern Hills Court, falls on the Birome-Rayex-Aubrey complex, 2 to 15 percent slopes (map unit
            13). Its three soils carry 67 to 69 percent sand at the surface over 42 to 50 percent clay, and the Rayex
            portion reaches paralithic bedrock as shallow as about 38 cm on the steepest ground.
          </p>
          <p>
            Watering rules come from the Town of Flower Mound. Under the Town&apos;s{' '}
            <a
              href="https://www.flowermound.gov/621/Water-Conservation/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              Long-Term Water Conservation Plan
            </a>
            , residential addresses ending in an even number may run automatic irrigation on Tuesday and Friday, odd
            addresses on Wednesday and Saturday, and automatic or hose-end sprinkler watering is prohibited between 10
            a.m. and 6 p.m. HOA lots and common areas, including shared entries and medians, follow a separate Monday and
            Thursday schedule. Drip irrigation and hand-held hoses are allowed at any time. Texas Best Sprinklers,
            Drainage and Lighting works on these estate lots under Texas irrigator license LI22462, and you can request
            a walk-through on our{' '}
            <a
              href="/contact"
              className="font-semibold text-irrigation-blue hover:text-irrigation-darkBlue underline decoration-2 underline-offset-4"
            >
              contact page
            </a>
            .
          </p>
        </>
      }
      highlights={[
        'USDA point checks inside the neighborhood show sandy Cross Timbers soils rather than uniform clay: Gasil fine sandy loam (Group B) on Southern Hills Drive, Doral Court West, Firestone Drive, and Oakmont Court; Callisburg (Group C) at Amen Corner and Doral Court East; Birome fine sandy loam on the south end of Tour 18 Drive; and the sloped Birome-Rayex-Aubrey complex across Pine Valley Drive, Baltusrol Drive, Sawgrass Drive, and Muirfield Court.',
        'OpenStreetMap shows fairways, greens, bunkers, and a water hazard running through the community, so rear-yard arcs on golf-frontage lots need careful adjustment to keep spray on the homeowner\'s turf.',
        'Town of Flower Mound rules: even addresses water Tuesday and Friday, odd addresses Wednesday and Saturday, with no automatic or hose-end sprinkler watering from 10 a.m. to 6 p.m. HOA common areas water Monday and Thursday.',
        'On Callisburg, Birome, and Birome-Rayex-Aubrey soils, a sandy top layer sits over 40 to 50 percent clay, so long single runtimes can soak the surface and then run off toward side yards, cart paths, or the fairway edge.',
        'The Town irrigation packet requires sealed plans, a rain/freeze sensor location, and a backflow test for new irrigation permits, plus an RP backflow device and five-foot septic separation on lots with on-site sewage systems.'
      ]}
      serviceFocus={[
        'Sprinkler diagnostics and repair on estate-sized zones: sunken or broken rotors, clogged nozzles, stuck valves, and pressure loss at the far end of long lateral runs.',
        'Arc and nozzle matching along golf frontage so rear-yard spray covers the lawn edge without throwing onto fairways, bunkers, or the private street.',
        'Controller programming for the Town even/odd days and the 10 a.m. to 6 p.m. blackout, with cycle-and-soak settings matched to sandy topsoil over clay.',
        'Drip irrigation for foundation beds, shrub borders, and tree rings, which the Town allows outside the twice-weekly spray schedule.',
        'Drainage planning for sloped Birome-Rayex-Aubrey lots, downspout discharge, and low spots where shallow rock or clay keeps stormwater near patios and foundations.',
        'Landscape lighting for long driveways, gated entries, and mature trees on large Flower Mound lots.'
      ]}
      localTips={[
        'Program house controllers by the last digit of the street address: even on Tuesday and Friday, odd on Wednesday and Saturday. Do not copy the Monday/Thursday schedule used by HOA common areas.',
        'Keep automatic and hose-end sprinklers off between 10 a.m. and 6 p.m. The Town allows drip, hand watering, and on-site well water at any time; well irrigation needs a visible sign saying so.',
        'On Gasil lots such as Firestone Drive, Oakmont Court, and Doral Court West, sandy topsoil drains fast. Check soil moisture a few inches down before adding runtime, and use mulch to slow drying around beds.',
        'On Callisburg and Birome-Rayex-Aubrey lots, split each zone into shorter cycles with a soak break, as the Town recommends, so water moves through the sandy surface into the clay below instead of sheeting off.',
        'On slopes mapped up to 15 percent in the Birome-Rayex-Aubrey complex, use heads with built-in check valves at the bottom of the grade so lines do not drain out and leave a soggy patch after shutoff.',
        'Walk the back edge of golf-frontage yards while each rear zone runs, and trim arcs that reach bunkers, fairway turf, or cart paths.'
      ]}
      trustCards={[
        {
          title: 'Soil checks street by street',
          description:
            'We look at the USDA soil mapped under your street, from well-drained Gasil sandy loam to Birome-Rayex-Aubrey slopes over shallow rock, and set precipitation rates and soak breaks to match.'
        },
        {
          title: 'Set to the Town house schedule',
          description:
            'Controllers are programmed for Flower Mound even Tuesday/Friday or odd Wednesday/Saturday days and kept out of the 10 a.m. to 6 p.m. window, separate from HOA common-area timing.'
        },
        {
          title: 'Golf-frontage coverage control',
          description:
            'Rear zones beside fairways, greens, and bunkers get matched nozzles, correct arcs, and head-height checks so water stays on the lawn that pays for it.'
        },
        {
          title: 'Permit and HOA review awareness',
          description:
            'New irrigation in Flower Mound needs a Town permit with sealed plans, a rain/freeze sensor, and a backflow test, and visible exterior changes go through HOA design review.'
        }
      ]}
      includeReviewSchema={false}
      reviews={[]}
      gallery={[
        {
          src: '/assets/images/optimized/Sprinkler-Repair.png',
          alt: 'Sprinkler head and nozzle repair on a North Texas residential lawn',
          caption: 'Head and nozzle repair, nearby DFW project photo, not a named Estates at Tour 18 address'
        },
        {
          src: '/assets/images/optimized/drainage/3249.webp',
          alt: 'Yard drainage installation from a Texas Best Sprinklers North Texas project',
          caption: 'Drainage work, nearby DFW project photo, not a named Estates at Tour 18 address'
        },
        {
          src: '/assets/images/optimized/lighting/3419.webp',
          alt: 'Landscape lighting on trees and a walkway from a Texas Best Sprinklers project',
          caption: 'Landscape lighting, nearby DFW project photo'
        }
      ]}
      considerations={[
        {
          title: 'Gasil fine sandy loam on Southern Hills Drive, Firestone Drive, Oakmont Court, and Doral Court West',
          description:
            'USDA maps Gasil fine sandy loam here, well drained and in Hydrologic Group B. The A and E horizons, from the surface to about 33 cm, are roughly 66 percent sand, 26 percent silt, and 8 percent clay, and the subsoil below is about 25 percent clay. Intake is good, so runoff during a normal cycle is less of a problem than on clay, but the sandy root zone holds less water and dries faster in July and August. On these streets we focus on even head-to-head coverage, pressure-regulated nozzles that avoid misting, and runtime split into a couple of cycles so moisture reaches roots without pushing past them.'
        },
        {
          title: 'Callisburg fine sandy loam at Amen Corner and Doral Court East',
          description:
            'At Amen Corner and Doral Court East, the mapped soil is Callisburg fine sandy loam, 1 to 3 percent slopes, Hydrologic Group C. The top 13 cm is about 70 percent sand, but the layer from 13 cm to about 142 cm is around 40 percent clay. Water enters the surface easily and then slows sharply at the clay. A single long runtime can fill the sandy cap and send the extra water sideways across the lawn toward beds, walks, or the golf edge. Two or three shorter cycles with soak time between them give the clay layer time to take in water.'
        },
        {
          title: 'Birome fine sandy loam on the south end of Tour 18 Drive and Lighthouse Drive',
          description:
            'The southern end of the community, along Tour 18 Drive near the entrance side and the lower part of Lighthouse Drive, maps as Birome fine sandy loam, 3 to 5 percent slopes, Hydrologic Group C. USDA shows about 70 percent sand and 14 percent clay in the top 15 cm, then about 45 percent clay, with paralithic bedrock around 86 cm. Slopes of 3 to 5 percent move runoff faster than flat ground, and the clay subsoil limits how much water the profile stores. Lower-precipitation rotary nozzles and cycle-and-soak programming help keep water in the root zone on these gentle grades.'
        },
        {
          title: 'Birome-Rayex-Aubrey complex on Pine Valley Drive, Baltusrol Drive, Sawgrass Drive, and Muirfield Court',
          description:
            'The Birome-Rayex-Aubrey complex covers much of the northern and central neighborhood on slopes of 2 to 15 percent. Birome (Hydrologic Group C), Rayex (Group D), and Aubrey (Group D) each start with 67 to 69 percent sand at the surface and change to 42 to 50 percent clay below. Paralithic bedrock is mapped near 79 cm for Birome, about 38 cm for Rayex, and about 66 cm for Aubrey. On the steeper parts, runoff gains speed, trench depth for new pipe or drainage can be limited by rock, and the bottom of a slope can stay wet after the top dries. We plan head placement, check valves, and drainage routes with those limits in mind.'
        },
        {
          title: 'Golf frontage, long zones, and spray drift',
          description:
            'Because the golf course runs through the interior of the community, many lots have a rear boundary on a fairway, green, or bunker. Estate lots also tend to have longer zones than a typical subdivision yard, and pressure drops along a long lateral show up as weak spray at the far heads. We measure pressure at the backflow and at the farthest head, look for leaking valves or broken fittings that steal pressure, and match nozzle arcs and radii so the last row of heads reaches the lawn edge without overshooting onto the course or the street.'
        },
        {
          title: 'Drainage on sandy-over-clay slopes and near shallow rock',
          description:
            'Stormwater on these lots moves across a sandy surface and then meets clay or weathered rock below, so water can travel laterally along that boundary and surface at the bottom of a slope or beside a patio. Downspouts that discharge next to the foundation add to the problem. Drainage fixes depend on grade: solid-pipe downspout extensions to a lower outfall, surface inlets in low spots, and gravel-wrapped drains where subsurface seepage is the cause. On Rayex ground with rock near 38 cm, trench depth has to be checked before a buried drain is promised.'
        }
      ]}
      pricing={[
        {
          label: 'Zone diagnostics and sprinkler repair',
          range: 'Quoted on site after pressure, valve, wiring, and head-by-head coverage checks'
        },
        {
          label: 'Foundation, bed, and tree-ring drip conversion',
          range: 'Quoted on site based on bed layout, valve access, filtration, and pressure regulation'
        },
        {
          label: 'Rotor, rotary nozzle, controller, and sensor upgrades',
          range: 'Quoted on site after checking head count, pressure, and controller wiring'
        },
        {
          label: 'Yard drainage and downspout routing',
          range: 'Quoted on site based on slope, soil or rock depth, access, and the available outfall'
        }
      ]}
      processSteps={[
        'Schedule access with the homeowner, since the community entrance is gated, and walk the lot to note golf frontage, slope, beds, downspouts, and drainage paths',
        'Run each zone to check pressure, find broken or sunken heads, leaking valves, and coverage gaps, and compare the soil with the USDA mapping for the street',
        'Provide a written on-site estimate that separates needed repairs from upgrades such as drip conversion, rotary nozzles, or drainage',
        'Complete the work with matched nozzles, check valves where slopes require them, and clean restoration of turf and beds',
        'Program the controller for the Town even or odd watering days outside 10 a.m. to 6 p.m., test the rain/freeze sensor, and review seasonal adjustments'
      ]}
      faqs={[
        {
          question: 'Which watering days apply to homes in The Estates at Tour 18?',
          answer:
            'The Town of Flower Mound limits automatic irrigation to two days per week. Residential addresses ending in an even number may water on Tuesday and Friday, and addresses ending in an odd number may water on Wednesday and Saturday. Automatic and hose-end sprinkler watering is prohibited between 10 a.m. and 6 p.m. HOA lots and common areas water on Monday and Thursday, so a house controller should not be set to the common-area schedule. Drip irrigation and hand-held hoses are allowed at any time.'
        },
        {
          question: 'Is the soil in The Estates at Tour 18 really clay?',
          answer:
            'Not at the surface. USDA Soil Data Access point checks on streets inside the neighborhood return Cross Timbers soils with sandy topsoil: Gasil fine sandy loam, Callisburg fine sandy loam, Birome fine sandy loam, and the Birome-Rayex-Aubrey complex. Gasil stays relatively sandy into its subsoil, while Callisburg, Birome, and Birome-Rayex-Aubrey change to 40 to 50 percent clay below the top layer. That is why we set cycle-and-soak timing by street rather than using one clay schedule for the whole community.'
        },
        {
          question: 'Do I need a permit to change my irrigation system in Flower Mound?',
          answer:
            'The Town of Flower Mound requires a permit for irrigation installations, with plans sealed by a licensed irrigator registered with the Town, the location of the rain/freeze sensor, and the name of the backflow tester. The system must have a PVB, AVB, or RP backflow device, and the backflow test report is uploaded before the backflow inspection. Lots with an on-site sewage system also need an as-built of the septic system, an RP device, and at least five feet between sprinkler lines and the absorption field or tanks. Visible exterior changes may also need HOA design-review approval.'
        },
        {
          question: 'How do you keep sprinkler spray off the golf course?',
          answer:
            'We run the rear zones while walking the golf-side edge of the yard. Overshoot usually comes from arcs set too wide, nozzles with too much radius for the space, heads tilted toward the course, or pressure high enough to mist. Adjusting arcs, swapping to matched nozzles, straightening heads, and regulating pressure keeps water on the lawn. Where a narrow strip sits between the patio and the fairway, drip or low-volume nozzles can be a better fit than spray.'
        },
        {
          question: 'Why does the bottom of my sloped yard stay wet?',
          answer:
            'On Birome-Rayex-Aubrey and Birome slopes, water can move downslope along the clay or rock layer under the sandy topsoil and collect at the bottom. Low-head drainage from sprinklers without check valves can add to it, as can downspouts that empty at the top of the grade. We first check for weeping heads and leaking valves, then look at grading and downspouts. Depending on the cause, the fix may be check valves, downspout extensions, surface inlets, or a drain routed to a lower outfall.'
        },
        {
          question: 'Can drip watering help between the two allowed spray days?',
          answer:
            'Yes. The Town of Flower Mound allows drip irrigation at any time, so foundation beds, shrub borders, and tree rings on drip can be watered separately from turf zones. The Town suggests placing soaker hose or drip 8 to 18 inches from the foundation when watering the foundation, and watering trees under the canopy rather than only at the trunk. Drip also keeps spray off walls and tree trunks.'
        }
      ]}
      relatedAreas={[
        {
          name: 'Bridlewood',
          description: 'Irrigation repair and drainage for Flower Mound golf-community lots on the Town even/odd days.',
          link: '/flower-mound/bridlewood'
        },
        {
          name: 'Wellington',
          description: 'Sprinkler repair, drip, and drainage for Wellington of Flower Mound homes.',
          link: '/flower-mound/wellington'
        },
        {
          name: 'Chimney Rock',
          description: 'Sprinkler repair and drainage for Chimney Rock, just south of The Estates at Tour 18.',
          link: '/flower-mound/chimney-rock'
        },
        {
          name: 'Lakeside',
          description: 'Irrigation, drip, and drainage for the Lakeside DFW district in Flower Mound.',
          link: '/flower-mound/lakeside'
        },
        {
          name: 'Canyon Falls',
          description: 'Sprinkler repair and drainage for Canyon Falls lots on the Argyle and Northlake edge.',
          link: '/argyle/canyon-falls'
        }
      ]}
      popularServices={[
        {
          title: 'Sprinkler Repair',
          description: 'Rotor, nozzle, valve, and wiring repairs, plus arc adjustments along golf frontage.',
          link: '/services/sprinkler-repair'
        },
        {
          title: 'Drip Irrigation',
          description: 'Foundation, bed, and tree-ring drip that the Town allows outside the spray schedule.',
          link: '/services/drip-irrigation'
        },
        {
          title: 'Drainage Solutions',
          description: 'Downspout routing, surface inlets, and drains for sloped sandy-over-clay lots.',
          link: '/services/drainage-solutions'
        }
      ]}
      attractions={[
        {
          name: 'Flower Mound Water Conservation',
          url: 'https://www.flowermound.gov/621/Water-Conservation/',
          description:
            'The Town page for current watering days, the 10 a.m. to 6 p.m. sprinkler blackout, and the separate Monday/Thursday schedule for HOA common areas.'
        },
        {
          name: 'Flower Mound Irrigation Information Packet',
          url: 'https://www.flowermound.gov/DocumentCenter/View/515/Irrigation-Information-Packet',
          description:
            'Town requirements for irrigation permits, sealed plans, rain/freeze sensors, backflow devices, and lots with on-site sewage systems.'
        },
        {
          name: 'Estates of Tour 18 HOA',
          url: 'https://estatesattour18.org/',
          description:
            'Community association site for the gated Estates at Tour 18, useful for checking design-review requirements before visible exterior work.'
        },
        {
          name: 'Upper Trinity Regional Water District',
          url: 'https://www.utrwd.com/',
          description:
            'Regional wholesale water provider for Denton County communities, with seasonal outdoor watering guidance.'
        }
      ]}
      localLivingContent={
        <>
          <p>
            The Estates at Tour 18 sits in the{' '}
            <a
              href="/flower-mound"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Town of Flower Mound
            </a>
            , in northeast Denton County east of Cross Timbers Road. The neighborhood is gated, and the golf course,
            with its fairways, greens, and bunkers, runs through the middle of the community. Nearby Flower Mound
            neighborhoods with their own service pages include{' '}
            <a
              href="/flower-mound/chimney-rock"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Chimney Rock
            </a>
            , which OpenStreetMap places just south of Tour 18, along with{' '}
            <a
              href="/flower-mound/bridlewood"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Bridlewood
            </a>
            ,{' '}
            <a
              href="/flower-mound/wellington"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Wellington
            </a>
            , and{' '}
            <a
              href="/flower-mound/lakeside"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Lakeside
            </a>
            .
          </p>
          <p>
            Outdoor watering follows the Town{' '}
            <a
              href="https://www.flowermound.gov/621/Water-Conservation/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              water conservation plan
            </a>
            , and new systems follow the Town{' '}
            <a
              href="https://www.flowermound.gov/DocumentCenter/View/515/Irrigation-Information-Packet"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              irrigation information packet
            </a>
            . The Town recommends cycle-and-soak watering, checking for broken, clogged, or misaligned heads, and adding
            mulch around trees and beds. Weekly advice from{' '}
            <a
              href="https://waterisawesome.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              Water is Awesome
            </a>{' '}
            can help decide whether a scheduled cycle is needed after rain. If your lot needs{' '}
            <a
              href="/services/sprinkler-repair"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              sprinkler repair
            </a>
            ,{' '}
            <a
              href="/services/drip-irrigation"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              drip irrigation
            </a>
            , or{' '}
            <a
              href="/services/drainage-solutions"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              drainage work
            </a>
            , request a walk-through through our{' '}
            <a
              href="/contact"
              className="font-semibold text-emerald-200 hover:text-emerald-100 underline decoration-2 underline-offset-4"
            >
              contact page
            </a>
            .
          </p>
        </>
      }
      ctaTitle="Schedule an Estates at Tour 18 Irrigation or Drainage Walk-Through"
      ctaSubtitle="On-site checks for sprinkler repair, golf-frontage coverage, drip, and drainage on Flower Mound estate lots. Call (817) 304-7896. Licensed irrigator LI22462."
    />
  );
}
