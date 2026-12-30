import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import ServicePageLayout from '@/components/templates/ServicePageLayout';
import { Repeat, Wrench, Droplet, Sprout, ClipboardList, Repeat2 } from 'lucide-react';
import CityServicesList from '@/components/CityServicesList';
import ServiceAreaLocator from '@/components/ServiceAreaLocator';
import CTA from '@/components/CTA';

export const metadata: Metadata = pageMetadata({
  title: 'Sprinkler Line Reroutes for Fort Worth Pools, Patios & Additions | Texas Best',
  description:
    'Rerouting sprinkler lines in Fort Worth before a pool, patio, or addition? See how local clay and shallow limestone soils, the 20% alteration permit rule, and twice-a-week watering days shape the work.',
  path: '/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx',
  image: 'sprinkler',
});

const linkClass = 'text-irrigation-blue hover:underline font-semibold';

export default function SprinklerReroutesFortWorthPage() {
  return (
    <ServicePageLayout
      title="Sprinkler System Reroutes in Fort Worth, TX"
      description="Moving lines and heads before a pool, patio, addition, or new beds, then resetting zones for Fort Worth's watering schedule."
      icon={<Repeat className="h-10 w-10 text-irrigation-darkBlue" />}
      image="/assets/images/optimized/hero-background.webp"
      features={[
        'Locate lines and valves before excavation',
        'Reroute laterals and mainline around new construction',
        'Split or combine zones for the new layout',
        'Reset heads, nozzles, and controller programs',
      ]}
      serviceType="SPRINKLER_SYSTEM_REROUTES"
    >
      <div>
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
            Why Fort Worth Reroutes Need Planning Before the First Dig
          </h2>
          <p className="text-gray-800 mb-4 text-lg">
            A sprinkler reroute moves existing pipe, valves, or heads so an irrigation system can keep working after the yard
            changes. In Fort Worth that usually happens because a pool, patio, outdoor kitchen, room addition, or new planting
            beds take space that used to be lawn. The lines that fed that lawn are still buried there, and cutting them during
            construction leaves zones that no longer reach the turf that remains.
          </p>
          <p className="text-gray-800 mb-4 text-lg">
            Fort Worth is not one soil type, and that changes how a reroute is dug and how the new zones should be scheduled.
            USDA soil survey points we checked across the city show Sanger clay along parts of Hulen Street, Sycamore School
            Road, and Las Vegas Trail, and Slidell clay near Summerfields. Both are high-clay soils. Other points show shallow
            limestone soils: Aledo gravelly clay loam on Bryant Irvin Road and Aledo soils around Wedgwood and Western Hills,
            where the survey maps bedrock at roughly 12 to 17 inches. On the east side, points near Handley and Meadowbrook
            show sandier soils such as Gasil and Silawa fine sandy loam. A trench that is easy in sandy loam can hit rock on a
            southwest Fort Worth lot, and clay that shrinks and swells puts stress on fittings and swing joints.
          </p>
          <p className="text-gray-800 text-lg">
            For the general scope of this service, see our{' '}
            <Link href="/services/sprinkler-system-reroutes" className={linkClass}>
              sprinkler system reroutes
            </Link>{' '}
            page. This page focuses on what is specific to Fort Worth yards and Fort Worth rules.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
            Fort Worth Permits, Plans, and Backflow When a System Is Altered
          </h2>
          <p className="text-gray-800 mb-4 text-lg">
            The City of Fort Worth says a permit is required for anyone installing or altering an irrigation system by 20
            percent or more, in the city or its extraterritorial jurisdiction. A small reroute that moves a few heads may fall
            under that threshold, while a pool or addition that relocates several zones often will not. We look at how much of
            the system is changing before work starts and tell you whether the project is likely to need a permit through
            Development Services.
          </p>
          <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
            <li>
              <strong>Irrigation plan.</strong> Fort Worth&apos;s irrigation requirements call for an irrigation plan before
              installation or alteration, drawn to scale and showing valves, heads, mainline, lateral piping, the backflow
              assembly, and zone flow for each zone. Changes made during the work are marked on that plan.
            </li>
            <li>
              <strong>Licensed work.</strong> The city says irrigation work connected to the city water supply must be done by a
              TCEQ-licensed irrigator or master plumber registered with the city, except that state law allows a homeowner to do
              the work at their own homestead. A city permit is still required in that case.
            </li>
            <li>
              <strong>Backflow protection.</strong> A backflow prevention device is required where the irrigation system connects
              to the water supply, and it must be tested by a licensed backflow tester. If a reroute moves the point of
              connection or the backflow assembly, that assembly has to be retested.
            </li>
            <li>
              <strong>Rain and freeze sensors.</strong> Rain and freeze sensors are required on systems installed on or after
              June 1, 2007. If the controller or sensor wiring is disturbed during construction, the sensor should be checked
              before the system goes back into regular use.
            </li>
            <li>
              <strong>Final walk-through.</strong> The city says contractors are required to do a final walk-through with the
              homeowner or owner&apos;s representative when an installation or alteration is complete.
            </li>
          </ul>
          <p className="text-gray-800 text-sm">
            Sources:{' '}
            <a
              href="https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/system-requirements"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              City of Fort Worth irrigation system requirements
            </a>{' '}
            and{' '}
            <a
              href="https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/twice-per-week"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              Fort Worth year-round outdoor watering requirements
            </a>
            .
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
            Common Fort Worth Reroute Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Pools and pool decks</h3>
              <p className="text-gray-800">
                Pool excavation cuts through lateral lines and sometimes the mainline. Lines that cross the pool footprint are
                rerouted around it, and heads along the deck edge are moved so spray does not land in the pool or on the deck.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Patios, outdoor kitchens, and pergolas</h3>
              <p className="text-gray-800">
                Hardscape covers heads and pipe. Before the base is compacted, we move heads to the new lawn edge and reroute
                any lateral that would be trapped under concrete or pavers.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Room additions, garages, and sheds</h3>
              <p className="text-gray-800">
                An addition can cut a zone in two. The fix is often to reroute the lateral around the new foundation and decide
                whether the remaining turf stays on the same zone or joins a neighboring one.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">New beds, trees, and foundation plantings</h3>
              <p className="text-gray-800">
                When lawn becomes beds, spray heads that used to water turf can be capped or moved, and the beds can be served
                by drip. Fort Worth notes that drip irrigation is meant to protect foundations, trees, and other high-value
                landscape plants. See{' '}
                <Link href="/fort-worth/drip-irrigation-services-in-fort-worth-tx" className={linkClass}>
                  drip irrigation in Fort Worth
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">How We Handle a Reroute</h2>
          <ol className="list-decimal pl-6 text-gray-800 space-y-3">
            <li>
              <strong>Walk the site with the plans.</strong> We compare the builder&apos;s or landscaper&apos;s layout with the
              existing zones and note which lines, valves, and heads are in the work area.
            </li>
            <li>
              <strong>Locate and mark.</strong> We run each zone, mark heads and valve boxes, and trace lines that cross the
              excavation so the contractor does not cut them blindly.
            </li>
            <li>
              <strong>Protect or cap before digging.</strong> Lines that will be reused are protected. Lines that will be
              abandoned are capped so they do not leak under new concrete or fill.
            </li>
            <li>
              <strong>Reroute and rebuild zones.</strong> Pipe is routed around the new structure, heads are set at the new
              edges, and zones are split or combined so each valve serves plants with similar water needs.
            </li>
            <li>
              <strong>Check coverage and pressure.</strong> After the landscape is finished, we run every zone, look for dry
              spots and overspray onto the new hardscape, and adjust nozzles and arcs.
            </li>
            <li>
              <strong>Reprogram for Fort Worth watering days.</strong> The controller is set to the address&apos;s assigned days
              and outside the 10 a.m. to 6 p.m. window described below.
            </li>
          </ol>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
            Resetting the Controller for Fort Worth&apos;s Watering Schedule
          </h2>
          <p className="text-gray-800 mb-4 text-lg">
            Fort Worth has year-round outdoor watering rules. Irrigation systems and sprinklers may not run between 10 a.m. and
            6 p.m., and each address is limited to two assigned days a week:
          </p>
          <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
            <li>Monday: no watering allowed.</li>
            <li>Tuesday and Friday: non-residential sites such as apartments, businesses, parks, and common areas.</li>
            <li>Wednesday and Saturday: residential addresses ending in an even number (0, 2, 4, 6, 8).</li>
            <li>Thursday and Sunday: residential addresses ending in an odd number (1, 3, 5, 7, 9).</li>
          </ul>
          <p className="text-gray-800 mb-4 text-lg">
            The city also prohibits watering during precipitation and water waste from runoff or from missing, misaligned, or
            broken heads. After a reroute, heads near the new patio or pool deck are the ones most likely to spray onto
            hardscape, so we check those arcs closely. Maintenance, repair, or testing of an irrigation system is listed as an
            exemption, which covers running zones briefly to test the reroute.
          </p>
          <p className="text-gray-800 text-lg">
            Clay soils take water slowly. On Sanger or Slidell clay, shorter cycles separated by a soak time usually put water
            into the soil instead of sending it down the driveway. Sandy loam on the east side drains faster, so the same
            minutes per zone can behave differently from one part of Fort Worth to another. If new sod is going in after
            construction, the city allows watering for up to 30 consecutive days to establish newly planted sod, seed, or
            hydromulch with an approved variance.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
            Soil and Site Conditions That Affect a Reroute
          </h2>
          <div className="space-y-4 text-gray-800 text-lg">
            <p>
              <strong>Expansive clay.</strong> Sanger clay in the Tarrant County soil survey has about 45 to 48 percent clay in
              its upper layers, and Slidell clay about 50 percent. These soils shrink as they dry and swell when wet. Pipe
              should be bedded evenly, and heads near foundations should be placed so they do not spray the slab.
            </p>
            <p>
              <strong>Shallow limestone.</strong> Aledo soils are mapped with bedrock around 12 to 17 inches deep, and Purves
              clay, another common Tarrant County soil, around 14 inches. Where rock is shallow, trench depth and head placement
              have to work around it, and lateral routes may need to change from the original plan.
            </p>
            <p>
              <strong>Sandy loam.</strong> Gasil and Silawa fine sandy loams on the east side drain more readily. Zones there
              can often use shorter, more frequent cycles within the two allowed days.
            </p>
            <p>
              <strong>Older neighborhoods.</strong> In established areas such as Fairmount, Ridglea Hills, and Wedgwood, older
              systems may have undocumented line routes, mixed head types, or valves that were added over time. Locating those
              before construction avoids surprises once excavation starts.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">Sprinkler Reroute FAQs for Fort Worth</h2>
          <div className="space-y-4 text-gray-800">
            <div>
              <h3 className="text-lg font-semibold text-irrigation-darkBlue">When should I call about a reroute?</h3>
              <p>
                Before excavation begins. Once a pool or foundation is dug, cut lines are harder to trace and the contractor may
                have already damaged valves or wiring.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-irrigation-darkBlue">Does a reroute need a city permit?</h3>
              <p>
                Fort Worth requires a permit when an irrigation system is altered by 20 percent or more. We review the scope and
                let you know if your project is likely to cross that line.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-irrigation-darkBlue">Can you work alongside my pool builder or contractor?</h3>
              <p>
                Yes. We coordinate timing so lines are marked and moved before and after the heavy excavation, and so heads are
                reset once final grades are set.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-irrigation-darkBlue">What if the reroute uncovers leaks or broken heads?</h3>
              <p>
                Construction often exposes older damage. Those repairs are handled separately from the reroute itself; see{' '}
                <Link href="/fort-worth/irrigation-repair-services-in-fort-worth-tx" className={linkClass}>
                  irrigation repair in Fort Worth
                </Link>{' '}
                and{' '}
                <Link href="/fort-worth/sprinkler-repair-services-in-fort-worth-tx" className={linkClass}>
                  sprinkler repair in Fort Worth
                </Link>
                .
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-irrigation-darkBlue">Will the system still follow my watering days?</h3>
              <p>
                Yes. After the reroute we set the controller to your assigned Fort Worth watering days and keep run times outside
                10 a.m. to 6 p.m.
              </p>
            </div>
          </div>
        </div>
      </div>

      <CityServicesList
        cityName="Fort Worth"
        items={[
          { title: 'Irrigation Repair in Fort Worth', href: '/fort-worth/irrigation-repair-services-in-fort-worth-tx', icon: <Wrench className="h-6 w-6" /> },
          { title: 'Sprinkler Installation in Fort Worth', href: '/fort-worth/sprinkler-installation-services-in-fort-worth-tx', icon: <Sprout className="h-6 w-6" /> },
          { title: 'Sprinkler Repair in Fort Worth', href: '/fort-worth/sprinkler-repair-services-in-fort-worth-tx', icon: <Wrench className="h-6 w-6" /> },
          { title: 'System Check-Up in Fort Worth', href: '/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx', icon: <ClipboardList className="h-6 w-6" /> },
          { title: 'System Reroutes in Fort Worth', href: '/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx', icon: <Repeat2 className="h-6 w-6" /> },
          { title: 'Drip Irrigation in Fort Worth', href: '/fort-worth/drip-irrigation-services-in-fort-worth-tx', icon: <Droplet className="h-6 w-6" /> },
        ]}
      />

      <section className="py-16 bg-irrigation-gray mt-16">
        <div className="container-custom">
          <ServiceAreaLocator
            title="Our Service Areas"
            subtitle="We provide professional rerouting services throughout Fort Worth and nearby communities"
          />
        </div>
      </section>

      <CTA
        title="Planning a Renovation?"
        subtitle="Protect your irrigation and restore coverage the right way. Request a reroute consultation."
        buttonText="Request Reroute"
        buttonLink="/contact"
      />
    </ServicePageLayout>
  );
}
