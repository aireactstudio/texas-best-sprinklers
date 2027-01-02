import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import ServicePageLayout from '@/components/templates/ServicePageLayout';
import { CheckCircle, Wrench, Droplet, Sprout, ClipboardList, Repeat2 } from 'lucide-react';
import CityServicesList from '@/components/CityServicesList';
import ServiceAreaLocator from '@/components/ServiceAreaLocator';
import CTA from '@/components/CTA';

export const metadata: Metadata = pageMetadata({
  title: 'Fort Worth Sprinkler Check-Up: Zone Tests, Sensors & Watering Days | Texas Best Sprinklers',
  description:
    'A sprinkler system check-up in Fort Worth, TX: run every zone, test rain and freeze sensors, check the backflow assembly, and compare the controller with the city watering days and the 10 a.m. to 6 p.m. limit.',
  path: '/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx',
  image: 'sprinkler',
});

const linkClass = 'text-irrigation-blue hover:underline font-semibold';

export default function SprinklerCheckupFortWorthPage() {
  return (
    <ServicePageLayout
      title="Sprinkler System Check-Up in Fort Worth, TX"
      description="A zone-by-zone inspection and tune-up that checks coverage, sensors, and whether the controller matches Fort Worth watering rules."
      icon={<CheckCircle className="h-10 w-10 text-irrigation-darkBlue" />}
      image="/assets/images/optimized/hero-background.webp"
      features={[
        'Run and watch each zone operate',
        'Head height, alignment, and nozzle checks',
        'Rain and freeze sensor test',
        'Controller schedule compared with Fort Worth watering days',
      ]}
      serviceType="SPRINKLER_SYSTEM_CHECK_UP"
    >
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
          What a Sprinkler Check-Up Looks At on a Fort Worth System
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          A check-up is a scheduled inspection of a working irrigation system. Nothing has to be broken for it to be
          useful. The goal is to see how each zone actually waters the yard, find heads and settings that have drifted
          since the last season, and confirm that the controller, sensors, and backflow assembly are set up the way the
          City of Fort Worth expects.
        </p>
        <p className="text-gray-800 mb-4 text-lg">
          That last part matters in Fort Worth because the city limits sprinkler watering to assigned days, bans
          sprinkler watering in the middle of the day, and treats runoff and broken or misaligned heads as water waste. A
          system can look fine from the street and still run on the wrong day, spray the sidewalk, or skip past a
          disconnected rain sensor.
        </p>
        <p className="text-gray-800 text-lg">
          For the general scope of an inspection, see our{' '}
          <Link href="/services/sprinkler-system-check-up" className={linkClass}>
            sprinkler system check-up
          </Link>{' '}
          page. If the check-up finds a leak, a stuck valve, or broken heads, see{' '}
          <Link href="/fort-worth/irrigation-repair-services-in-fort-worth-tx" className={linkClass}>
            irrigation repair in Fort Worth
          </Link>
          .
        </p>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Zone-by-zone inspection</h3>
        <ul className="list-disc pl-6 text-gray-800 space-y-2">
          <li>
            <strong>Heads.</strong> Each head is checked for height at grade, tilt, clogged or mismatched nozzles, and
            spray that lands on the street, driveway, sidewalk, or house.
          </li>
          <li>
            <strong>Coverage.</strong> We look for dry arcs between heads, areas that stay wet while others dry out, and
            rotor and spray heads mixed on the same zone.
          </li>
          <li>
            <strong>Pressure.</strong> Misting usually means pressure is too high for the nozzle. Weak spray or rotors
            that barely turn can point to a leak, a partly closed valve, or too many heads on one zone.
          </li>
          <li>
            <strong>Valves and valve boxes.</strong> Valve boxes are opened to look for leaks at the manifold, buried or
            cracked lids, and wire splices sitting in water or dirt.
          </li>
          <li>
            <strong>Controller and wiring.</strong> We confirm every zone starts from the controller, check the start
            times and run times, and look for zones that were turned off and never turned back on.
          </li>
          <li>
            <strong>Drip zones.</strong> Drip tubing is checked for clogged emitters, split lines, and missing end caps,
            and the filter is cleaned if the zone has one.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Tune-up after the inspection</h3>
        <p className="text-gray-800 mb-4">
          After each zone has been watched, heads are raised or leveled, arcs and distances are adjusted so water stays
          on the landscape, and clogged nozzles are cleaned or replaced with matching nozzles. The controller is then
          programmed for the season and for the watering days assigned to the address, and we walk through the settings
          so you know how to change them.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
          Checking the Controller Against Fort Worth Watering Rules
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          Fort Worth has year-round outdoor watering requirements. Sprinkler and irrigation system watering is limited to
          two assigned days a week, and no sprinkler watering is allowed between 10 a.m. and 6 p.m. Watering during
          precipitation is not allowed, and the city lists water waste through runoff or through missing, misaligned, or
          broken sprinkler heads as prohibited.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full text-left text-gray-800 border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 border-b">Day</th>
                <th className="px-4 py-2 border-b">Who may water with sprinklers</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-2 border-b">Monday</td>
                <td className="px-4 py-2 border-b">No watering allowed</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b">Tuesday and Friday</td>
                <td className="px-4 py-2 border-b">Non-residential sites such as apartments, businesses, and parks</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b">Wednesday and Saturday</td>
                <td className="px-4 py-2 border-b">Residential addresses ending in an even number</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b">Thursday and Sunday</td>
                <td className="px-4 py-2 border-b">Residential addresses ending in an odd number</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-800 mb-4">
          During a check-up we read the controller program and compare it with this schedule. Common findings include a
          program left on every day from an earlier season, a start time that pushes the last zones past 10 a.m., a
          second start time in the afternoon, and a program set for the previous owner&apos;s address. Hand-held hose
          watering is allowed at any time, so the schedule check applies to the automatic system.
        </p>
        <p className="text-gray-800 mb-4">
          The city also lists exemptions. One of them covers maintenance, repair, or testing of an irrigation system, so
          zones can be run during a check-up to watch them operate even if that day is not one of the address&apos;s
          watering days. Another allows watering for no more than 30 consecutive days to establish newly planted
          hydromulch, sod, or seed with an approved variance.
        </p>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Rain and freeze sensors</h3>
        <p className="text-gray-800 mb-4">
          Fort Worth requires rain and freeze sensors on all irrigation systems installed on or after June 1, 2007, and
          on all commercial irrigation systems. For commercial systems, the city requires an annual inspection of the
          rain and freeze sensors, which can be done together with the annual backflow inspection. A sensor that has been
          bypassed, disconnected, or placed where a roof overhang keeps rain off it can let the system run during
          precipitation, which the watering rules prohibit.
        </p>
        <p className="text-gray-800 mb-4">
          We check that the sensor is connected at the controller, look at where it is mounted, and test whether the
          controller stops the program when the sensor is activated. If a sensor is missing on a system that needs one,
          adding it is a change the city says requires a permit obtained by a licensed irrigator or master plumber.
        </p>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Backflow assembly</h3>
        <p className="text-gray-800 mb-4">
          The City of Fort Worth requires a backflow prevention device where the irrigation system connects to the water
          supply, and says it must be independently tested by a licensed backflow tester. During a check-up we look at
          the assembly for leaks, drips from the test cocks, and damage, and we note whether it is accessible for
          testing. The city&apos;s irrigation system requirements page links to its list of registered backflow testers.
        </p>
        <p className="text-gray-800 text-sm">
          Sources:{' '}
          <a
            href="https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/twice-per-week"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Fort Worth year-round outdoor watering requirements
          </a>{' '}
          and{' '}
          <a
            href="https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/system-requirements"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            City of Fort Worth irrigation system requirements
          </a>
          .
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
          How Fort Worth Soils Change Check-Up Findings and Run Times
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          Two Fort Worth lawns can have the same heads and the same controller program and still water very differently,
          because the soil decides how fast water soaks in. USDA soil survey points across the city show several soil
          types, so part of a check-up is matching run times to the soil in the yard.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Clay soils</h3>
            <p className="text-gray-800">
              Survey points along Hulen Street, Sycamore School Road, Las Vegas Trail, and Beach Street fall on Sanger
              clay or Sanger-Urban land complex, and a point near Summerfields falls on Slidell clay. Clay takes water in
              slowly. When a zone runs longer than the clay can absorb, water moves across the surface, and runoff is one
              of the things the city treats as water waste. On these lawns we often suggest splitting a zone&apos;s run
              time into shorter cycles with a pause between them.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Shallow limestone soils</h3>
            <p className="text-gray-800">
              Aledo soils, mapped on Bryant Irvin Road and around Wedgwood and Western Hills, have bedrock at roughly 12
              to 17 inches in the survey. With less soil to hold water, long run times can push water past the root zone
              or off the lawn. Heads in shallow soil are also easier to knock out of line with mowers and edging, so
              alignment is worth checking each season.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Sandy loam on the east side</h3>
            <p className="text-gray-800">
              Points near Handley and Meadowbrook show Gasil and Silawa fine sandy loam. Sandy soils take water in faster
              and hold less of it, so dry spots can show up even when the schedule looks reasonable. Here the check-up
              looks at whether heads are spaced and aimed to cover evenly and whether run times are long enough without
              being wasteful.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Clay loam and floodplain soils</h3>
            <p className="text-gray-800">
              Ponder clay loam is mapped near McCart Avenue and in north Fort Worth near Alliance, and Frio soils near
              Tanglewood and Linwood are mapped as occasionally flooded. In low areas, valve boxes can collect silt and
              heads can settle below grade, so opening the boxes and checking head height is part of the visit.
            </p>
          </div>
        </div>
        <p className="text-gray-800 mt-4">
          Seasonal changes matter too. Texas A&amp;M AgriLife Extension recommends about one inch of water per watering,
          with different frequencies by season, and Fort Worth shares the Tarrant Regional Water District&apos;s Weekly
          Watering Advice. A check-up is a good time to reset run times for the current season instead of leaving a
          summer program running into fall or winter.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
          When a Check-Up Turns Into a Repair or a Reroute
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          Many findings are adjustments: a tilted head, a clogged nozzle, or a controller on the wrong days. Others need
          parts replaced or the layout changed.
        </p>
        <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
          <li>
            A zone that keeps seeping after it shuts off, a valve that will not open, or a leak underground is repair
            work. See{' '}
            <Link href="/fort-worth/sprinkler-repair-services-in-fort-worth-tx" className={linkClass}>
              sprinkler repair in Fort Worth
            </Link>
            .
          </li>
          <li>
            Heads that no longer fit the yard because a patio, pool, addition, or new beds changed the layout call for
            moving lines and heads. See{' '}
            <Link href="/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx" className={linkClass}>
              sprinkler system reroutes in Fort Worth
            </Link>
            . Fort Worth requires a permit when an irrigation system is altered by 20 percent or more.
          </li>
          <li>
            Spray that keeps landing on narrow beds or the foundation can be a reason to look at drip for those areas.
            See{' '}
            <Link href="/fort-worth/drip-irrigation-services-in-fort-worth-tx" className={linkClass}>
              drip irrigation in Fort Worth
            </Link>
            .
          </li>
        </ul>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Sprinkler Check-Up FAQs for Fort Worth</h3>
        <div className="space-y-4 text-gray-800">
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">How often should a Fort Worth system be checked?</h4>
            <p>
              Spring, when the system comes back into regular use after winter, is a common time, and fall is useful for
              resetting the schedule before cooler weather. Commercial systems also have the city&apos;s annual rain and
              freeze sensor inspection to plan around.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Can you run my zones on a day I am not allowed to water?</h4>
            <p>
              Fort Worth lists maintenance, repair, or testing of an irrigation system as an exemption from the watering
              schedule, so zones can be run while they are being inspected and adjusted.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Will you set my controller to my watering days?</h4>
            <p>
              Yes. We set the watering days for your address, keep start and run times outside 10 a.m. to 6 p.m., and show
              you where those settings are.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Do you test the rain and freeze sensor?</h4>
            <p>
              Yes. We check that the sensor is connected, look at where it is mounted, and confirm the controller
              responds when the sensor is activated.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Is a check-up the same as a backflow test?</h4>
            <p>
              No. We look over the backflow assembly for leaks and damage, but the city says the assembly must be tested
              by a licensed backflow tester.
            </p>
          </div>
        </div>
      </div>

      <CityServicesList
        cityName="Fort Worth"
        items={[
          { title: 'Irrigation Repair in Fort Worth', href: '/fort-worth/irrigation-repair-services-in-fort-worth-tx', icon: <Wrench className="h-6 w-6" /> },
          { title: 'Sprinkler Installation in Fort Worth', href: '/fort-worth/sprinkler-installation-services-in-fort-worth-tx', icon: <Sprout className="h-6 w-6" /> },
          { title: 'Sprinkler Repair in Fort Worth', href: '/fort-worth/sprinkler-repair-services-in-fort-worth-tx', icon: <Wrench className="h-6 w-6" /> },
          { title: 'System Reroutes in Fort Worth', href: '/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx', icon: <Repeat2 className="h-6 w-6" /> },
          { title: 'Drip Irrigation in Fort Worth', href: '/fort-worth/drip-irrigation-services-in-fort-worth-tx', icon: <Droplet className="h-6 w-6" /> },
          { title: 'System Check-Up in Fort Worth', href: '/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx', icon: <ClipboardList className="h-6 w-6" /> },
        ]}
      />

      <section className="py-16 bg-irrigation-gray mt-16">
        <div className="container-custom">
          <ServiceAreaLocator
            title="Our Service Areas"
            subtitle="Seasonal check-ups and tune-ups available throughout Fort Worth"
          />
        </div>
      </section>

      <CTA
        title="Schedule Your Sprinkler Check-Up"
        subtitle="Have each zone, sensor, and controller setting checked against Fort Worth watering rules."
        buttonText="Book Check-Up"
        buttonLink="/contact"
      />
    </ServicePageLayout>
  );
}
