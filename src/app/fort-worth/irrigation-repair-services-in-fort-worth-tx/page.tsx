import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import ServicePageLayout from '@/components/templates/ServicePageLayout';
import { Wrench, Droplet, Sprout, ClipboardList, Repeat2 } from 'lucide-react';
import CityServicesList from '@/components/CityServicesList';
import ServiceAreaLocator from '@/components/ServiceAreaLocator';
import CTA from '@/components/CTA';

export const metadata: Metadata = pageMetadata({
  title: 'Fort Worth Irrigation Repair: Leaks, Valves, Broken Heads | Texas Best Sprinklers',
  description:
    'Irrigation repair in Fort Worth for leaks, stuck valves, wiring faults, and broken or misaligned heads. Includes how clay and shallow limestone soils and city watering rules affect diagnosis.',
  path: '/fort-worth/irrigation-repair-services-in-fort-worth-tx',
  image: 'sprinkler',
});

const linkClass = 'text-irrigation-blue hover:underline font-semibold';

export default function IrrigationRepairFortWorthPage() {
  return (
    <ServicePageLayout
      title="Irrigation Repair in Fort Worth, TX"
      description="Finding and fixing leaks, valve and wiring problems, and heads that waste water on Fort Worth lawns."
      icon={<Wrench className="h-10 w-10 text-irrigation-darkBlue" />}
      image="/assets/images/optimized/hero-background.webp"
      features={[
        'Leak detection and pipe repairs',
        'Valve and zone troubleshooting',
        'Controller, wiring, and sensor checks',
        'Head replacement, leveling, and nozzle matching',
      ]}
      serviceType="IRRIGATION_REPAIR"
    >
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
          Irrigation Problems We See on Fort Worth Systems
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          Irrigation repair covers the parts of a sprinkler system that stop delivering water where it is needed: underground
          leaks, valves that stick open or closed, broken or tilted heads, damaged wiring, and controllers or sensors that no
          longer run the right program. In Fort Worth, the cause is often tied to the soil and to how the system is scheduled
          under the city&apos;s watering rules.
        </p>
        <p className="text-gray-800 mb-4 text-lg">
          Fort Worth&apos;s watering rules specifically list water waste &quot;through missing, misaligned or broken sprinkler
          heads&quot; as prohibited, along with runoff. A broken head is therefore both a lawn problem and a compliance
          problem. The same rules exempt maintenance, repair, or testing of an irrigation system, so zones can be run outside
          the normal schedule while a repair is diagnosed and checked.
        </p>
        <p className="text-gray-800 text-lg">
          For a general overview, see our{' '}
          <Link href="/services/irrigation-repair" className={linkClass}>
            irrigation repair
          </Link>{' '}
          page. If the problem is limited to heads, nozzles, or a single zone, see{' '}
          <Link href="/fort-worth/sprinkler-repair-services-in-fort-worth-tx" className={linkClass}>
            sprinkler repair in Fort Worth
          </Link>
          .
        </p>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Signs a Fort Worth system needs repair</h3>
        <ul className="list-disc pl-6 text-gray-800 space-y-2">
          <li>A zone that keeps seeping or bubbling after it shuts off, which often points to a valve that is not closing.</li>
          <li>Soggy spots, sinkholes, or water running to the curb while a zone is on.</li>
          <li>Heads that spray the street, driveway, or house instead of the lawn.</li>
          <li>Dry arcs or brown patches next to areas that stay wet.</li>
          <li>A controller that skips zones, or a zone that will not start.</li>
          <li>A water bill that rises without a change in the watering schedule.</li>
          <li>Cracks in clay soil opening beside heads, valve boxes, or the foundation after a dry spell.</li>
        </ul>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">How soil changes the repair</h3>
        <p className="text-gray-800 mb-4">
          USDA soil survey points across Fort Worth show several different soils, so the same symptom can have different causes
          in different parts of the city.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Expansive clay</h4>
            <p className="text-gray-800">
              Points along Hulen Street, Sycamore School Road, Las Vegas Trail, and Beach Street fall on Sanger clay or
              Sanger-Urban land, and a point near Summerfields falls on Slidell clay. In the Tarrant County survey, Sanger clay
              is about 45 to 48 percent clay near the surface and Slidell clay about 50 percent. These soils shrink and crack
              when dry and swell when wet, which can shift heads out of level, pull fittings apart, and open gaps along pipe.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Shallow limestone</h4>
            <p className="text-gray-800">
              Aledo soils, mapped on Bryant Irvin Road and around Wedgwood and Western Hills, have bedrock at roughly 12 to 17
              inches. Lines in shallow soil sit closer to mowers, aerators, and edging, and repairs may have to follow the rock
              rather than the original trench.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Sandy loam on the east side</h4>
            <p className="text-gray-800">
              Points near Handley and Meadowbrook show Gasil and Silawa fine sandy loam. Sandy soils drain faster, so a leak may
              not leave a lasting puddle. A soft spot, a greener patch, or an unexplained jump in water use can be the clearer
              clue.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Low areas and floodplain soils</h4>
            <p className="text-gray-800">
              Frio soils near Tanglewood and Linwood are mapped as occasionally flooded. In low spots, valve boxes can fill with
              silt and wire splices can sit in water, which leads to valves that do not respond.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">How we diagnose and repair</h3>
        <ol className="list-decimal pl-6 text-gray-800 space-y-2">
          <li>
            <strong>Run every zone.</strong> We watch each zone operate, note heads that do not pop up, tilt, clog, or overspray,
            and look for water where it should not be.
          </li>
          <li>
            <strong>Separate valve problems from pipe problems.</strong> If a zone keeps leaking after it is turned off, the
            valve is checked for debris or a torn diaphragm before any pipe is dug up.
          </li>
          <li>
            <strong>Check wiring and the controller.</strong> A zone that never starts is tested at the valve solenoid and along
            the wire run, including splices in valve boxes.
          </li>
          <li>
            <strong>Locate underground leaks.</strong> Wet areas are traced back to the lateral or mainline, and the damaged
            section is repaired with fittings suited to the pipe.
          </li>
          <li>
            <strong>Check the backflow assembly and sensors.</strong> We look at the backflow device at the water connection and
            confirm the rain or freeze sensor is connected and working.
          </li>
          <li>
            <strong>Reset heads and the schedule.</strong> Heads are set at grade and aimed off pavement, and the controller is
            set to the Fort Worth watering days for the address.
          </li>
        </ol>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Fort Worth rules that matter after a repair</h3>
        <p className="text-gray-800 mb-4">
          Fort Worth limits irrigation to two assigned days a week and does not allow sprinkler watering between 10 a.m. and
          6 p.m. Monday is a no-watering day. Non-residential sites water on Tuesday and Friday. Residential addresses ending in
          an even number water on Wednesday and Saturday, and addresses ending in an odd number water on Thursday and Sunday.
          Watering during precipitation is not allowed.
        </p>
        <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
          <li>
            <strong>Rain and freeze sensors</strong> are required on all systems installed on or after June 1, 2007, and on all
            commercial systems. A sensor that was bypassed or disconnected can let the system run during rain, which the city
            prohibits.
          </li>
          <li>
            <strong>Backflow testing.</strong> The city requires a backflow prevention device where the irrigation system connects
            to the water supply, tested by a licensed backflow tester.
          </li>
          <li>
            <strong>Permits for larger changes.</strong> A repair that replaces broken parts is different from an alteration. The
            city requires a permit when an irrigation system is altered by 20 percent or more. If a repair turns into moving
            lines or rezoning a large part of the yard, see{' '}
            <Link href="/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx" className={linkClass}>
              sprinkler system reroutes in Fort Worth
            </Link>
            .
          </li>
          <li>
            <strong>Clay scheduling.</strong> On Sanger or Slidell clay, long single run times tend to run off. Splitting a
            zone&apos;s time into shorter cycles gives the clay time to absorb water and helps avoid the runoff the city treats
            as water waste.
          </li>
        </ul>
        <p className="text-gray-800 text-sm mb-4">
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

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Irrigation Repair FAQs for Fort Worth</h3>
        <div className="space-y-4 text-gray-800">
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Can I run my system to show you the problem on a non-watering day?</h4>
            <p>
              Fort Worth lists maintenance, repair, or testing of an irrigation system as an exemption from the watering
              schedule, so test runs for diagnosis and repair are covered by that exemption.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Why do my heads keep tilting?</h4>
            <p>
              On expansive clay, the soil moves as it dries and wets. Heads can lean, sink, or rise, and mowers then catch them.
              Resetting the head and checking the swing joint usually corrects it.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Do you work on Hunter, Rain Bird, and Toro systems?</h4>
            <p>
              Yes. We repair heads, valves, and controllers from these common brands and match replacement nozzles so a zone
              keeps even coverage.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Should I schedule a check-up after repairs?</h4>
            <p>
              A seasonal{' '}
              <Link href="/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx" className={linkClass}>
                sprinkler system check-up in Fort Worth
              </Link>{' '}
              looks at coverage, pressure, and controller settings after the repair, which helps catch smaller issues before they
              waste water.
            </p>
          </div>
        </div>
      </div>

      <CityServicesList
        cityName="Fort Worth"
        items={[
          { title: 'Sprinkler Installation in Fort Worth', href: '/fort-worth/sprinkler-installation-services-in-fort-worth-tx', icon: <Sprout className="h-6 w-6" /> },
          { title: 'Sprinkler Repair in Fort Worth', href: '/fort-worth/sprinkler-repair-services-in-fort-worth-tx', icon: <Wrench className="h-6 w-6" /> },
          { title: 'System Check-Up in Fort Worth', href: '/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx', icon: <ClipboardList className="h-6 w-6" /> },
          { title: 'System Reroutes in Fort Worth', href: '/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx', icon: <Repeat2 className="h-6 w-6" /> },
          { title: 'Drip Irrigation in Fort Worth', href: '/fort-worth/drip-irrigation-services-in-fort-worth-tx', icon: <Droplet className="h-6 w-6" /> },
          { title: 'Irrigation Repair in Fort Worth', href: '/fort-worth/irrigation-repair-services-in-fort-worth-tx', icon: <Wrench className="h-6 w-6" /> },
        ]}
      />

      <section className="py-16 bg-irrigation-gray mt-16">
        <div className="container-custom">
          <ServiceAreaLocator
            title="Our Service Areas"
            subtitle="We provide professional irrigation repairs throughout Fort Worth and surrounding communities"
          />
        </div>
      </section>

      <CTA
        title="Need Irrigation Repair in Fort Worth?"
        subtitle="Call or request an estimate and we will diagnose the problem."
        buttonText="Request Repair"
        buttonLink="/contact"
      />
    </ServicePageLayout>
  );
}
