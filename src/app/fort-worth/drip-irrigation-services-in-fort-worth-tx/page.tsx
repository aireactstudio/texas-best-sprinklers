import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import ServicePageLayout from '@/components/templates/ServicePageLayout';
import { Droplet, Wrench, Sprout, ClipboardList, Repeat2 } from 'lucide-react';
import CityServicesList from '@/components/CityServicesList';
import ServiceAreaLocator from '@/components/ServiceAreaLocator';
import CTA from '@/components/CTA';

export const metadata: Metadata = pageMetadata({
  title: 'Fort Worth Drip Irrigation: Foundation Beds, Trees & City Drip Rules | Texas Best Sprinklers',
  description:
    'Drip irrigation in Fort Worth for foundation beds, trees, and landscape beds. Covers the city rule that lets drip run on any day, permits, backflow, and how clay and shallow limestone soils affect drip layout.',
  path: '/fort-worth/drip-irrigation-services-in-fort-worth-tx',
  image: 'sprinkler',
});

const linkClass = 'text-irrigation-blue hover:underline font-semibold';

export default function DripIrrigationFortWorthPage() {
  return (
    <ServicePageLayout
      title="Drip Irrigation in Fort Worth, TX"
      description="Drip lines and emitters for foundation beds, trees, shrubs, and gardens on Fort Worth properties."
      icon={<Droplet className="h-10 w-10 text-irrigation-darkBlue" />}
      image="/assets/images/optimized/hero-background.webp"
      features={[
        'Drip zones for foundation beds, trees, and shrubs',
        'Converting spray zones in narrow beds to drip',
        'Filters, pressure regulators, and flush points',
        'Separate drip zones added to existing systems',
      ]}
      serviceType="DRIP_IRRIGATION"
    >
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-irrigation-blue mb-4">
          Drip Irrigation for Fort Worth Beds, Trees, and Foundations
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          Drip irrigation delivers water slowly through tubing and emitters placed at the soil, right where roots are,
          instead of spraying it through the air. In Fort Worth it is most useful in places where spray heads struggle:
          narrow foundation beds, shrub borders along fences, tree rings, and beds next to sidewalks or driveways where
          overspray lands on pavement.
        </p>
        <p className="text-gray-800 mb-4 text-lg">
          Because the water goes onto the soil rather than onto leaves, walls, and windows, drip keeps siding and brick
          from being soaked on every watering cycle. It also avoids the mist that wind carries off target on exposed lots.
          Turf is still watered with spray or rotor heads; drip is for beds, trees, and gardens.
        </p>
        <p className="text-gray-800 text-lg">
          For a general overview of how drip systems work, see our{' '}
          <Link href="/services/drip-irrigation" className={linkClass}>
            drip irrigation
          </Link>{' '}
          page. If spray is reaching the house or pavement because heads are in the wrong place, see{' '}
          <Link href="/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx" className={linkClass}>
            sprinkler system reroutes in Fort Worth
          </Link>
          .
        </p>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">
          Fort Worth watering rules and drip irrigation
        </h3>
        <p className="text-gray-800 mb-4">
          Fort Worth has year-round outdoor watering rules. Sprinkler systems may run only on two assigned days a week, and
          not between 10 a.m. and 6 p.m. Residential addresses ending in an even number water on Wednesday and Saturday,
          addresses ending in an odd number water on Thursday and Sunday, non-residential sites water on Tuesday and
          Friday, and Monday is a no-watering day for sprinklers.
        </p>
        <p className="text-gray-800 mb-4">
          Drip is treated differently. Section 35-151 of the Fort Worth city code says lawns and landscaping may be watered
          on any day, at any time, by handheld hose, drip irrigation, a soaker hose, or a tree bubbler, and states that the
          intent of the measure is to allow for the protection of structural foundations, trees, and other high-value
          landscape materials. The city&apos;s own watering page repeats that intent. In practice, that means a drip zone
          serving foundation beds or trees is not limited to the two assigned sprinkler days, while the spray and rotor
          zones on the same property still are.
        </p>
        <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
          <li>
            <strong>Keep drip on its own zone.</strong> If drip tubing is tied into a spray zone, the zone runs on the spray
            schedule and the drip loses its scheduling advantage. A separate valve lets the drip zone be programmed on its
            own.
          </li>
          <li>
            <strong>No watering during precipitation.</strong> The city does not allow watering during precipitation. A
            working rain or freeze sensor, required on systems installed on or after June 1, 2007, helps keep any zone from
            running in the rain.
          </li>
          <li>
            <strong>Runoff is still water waste.</strong> The city prohibits water waste through runoff. Even drip can run
            off if it is left on too long on tight clay or on a slope, so run times should match how fast the soil takes
            water in.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">
          Fort Worth soils and drip layout
        </h3>
        <p className="text-gray-800 mb-4">
          How far water spreads sideways from an emitter depends on the soil. USDA soil survey maps show several different
          soils across Fort Worth, and each one changes how drip should be laid out and scheduled.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Clay soils</h4>
            <p className="text-gray-800">
              Sanger clay is mapped along parts of Sycamore School Road and Beach Street, and Slidell clay in north Fort
              Worth near Summerfields. USDA classifies both as Vertisols, clays that shrink and crack as they dry and swell
              when wet. Water moves into dry clay slowly, and cracks can carry water down before it spreads, so shorter,
              repeated drip cycles help water soak in rather than run off.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Shallow limestone</h4>
            <p className="text-gray-800">
              Aledo soils along Camp Bowie Boulevard and in Arlington Heights and Wedgwood are mapped with lithic bedrock
              roughly 30 to 43 cm (about 12 to 17 inches) down. Shallow soil holds less water, so beds over rock dry out
              faster and usually do better with more frequent, shorter watering than with long runs.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">East side sandy loam</h4>
            <p className="text-gray-800">
              Points near Meadowbrook and Stop Six show Silawa fine sandy loam and Gasil fine sandy loam. Water moves down
              through sandy soil faster and spreads less to the sides, so emitters or dripline rows generally need to be
              closer together to wet the root zone evenly.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-irrigation-darkBlue mb-2">Low areas and floodplain soils</h4>
            <p className="text-gray-800">
              Frio soils near Tanglewood, Linwood, and the Northside are mapped as occasionally flooded. In low spots, drip
              valve boxes and flush points can collect silt, so they should be placed where they can be found and cleaned.
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Soil source: USDA NRCS Soil Data Access, point lookups at named Fort Worth streets and neighborhoods. Soils vary
          from lot to lot.
        </p>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">
          Permits, irrigation plans, and backflow in Fort Worth
        </h3>
        <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
          <li>
            <strong>Permits.</strong> The City of Fort Worth requires a permit for anyone installing an irrigation system,
            or altering one by 20 percent or more, in the city or its extraterritorial jurisdiction. A new drip system, or a
            large conversion of spray zones to drip, can fall under that rule.
          </li>
          <li>
            <strong>Irrigation plan.</strong> The city&apos;s minimum standards call for an irrigation plan before
            installation or alteration. The plan lists each water emission device, including drip, along with valves,
            pressure regulation components, the backflow assembly, and sensors.
          </li>
          <li>
            <strong>Licensed work.</strong> Irrigation work connected to the city water supply must be performed by a
            licensed irrigator or master plumber registered with the city, except that state law allows a homeowner to do
            the work at their own homestead, with a city permit still required.
          </li>
          <li>
            <strong>Backflow.</strong> A backflow prevention device is required where the irrigation system connects to the
            water supply, and it must be independently tested by a licensed backflow tester. A drip zone added to an
            existing system sits downstream of that device.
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
          </a>
          {', '}
          <a
            href="https://codelibrary.amlegal.com/codes/ftworth/latest/ftworth_tx/0-0-0-32404"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Fort Worth city code Sec. 35-151
          </a>
          {', and '}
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

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">How we plan and install a drip zone</h3>
        <ol className="list-decimal pl-6 text-gray-800 space-y-2">
          <li>
            <strong>Look at the beds and the existing system.</strong> We check which beds, trees, and foundation areas are
            being watered by spray, where overspray hits walls or pavement, and how the current zones are laid out.
          </li>
          <li>
            <strong>Check pressure and flow.</strong> Drip runs at lower pressure than spray heads, so we measure what the
            system delivers before choosing regulators and tubing.
          </li>
          <li>
            <strong>Lay out tubing for the soil and plants.</strong> Dripline spacing and emitter placement are matched to
            the soil and to where the roots are, including tree rings that should sit out from the trunk.
          </li>
          <li>
            <strong>Add filtration, pressure regulation, and a flush point.</strong> A filter keeps grit out of emitters, a
            regulator keeps pressure in the drip range, and a flush point lets debris be cleared from the end of the line.
          </li>
          <li>
            <strong>Put drip on its own valve.</strong> A separate zone lets the drip run on its own schedule, apart from
            the turf zones.
          </li>
          <li>
            <strong>Test and set the controller.</strong> We run the zone, look for leaks and dry spots, and set the drip
            schedule separately from the Fort Worth watering days used for the sprinkler zones.
          </li>
        </ol>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Where drip helps most in Fort Worth yards</h3>
        <ul className="list-disc pl-6 text-gray-800 space-y-2">
          <li>Foundation beds where spray heads wet brick, siding, or windows.</li>
          <li>Narrow side-yard beds where spray cannot cover without hitting the fence or walkway.</li>
          <li>Tree rings and shrub beds that need water at the root zone rather than on the lawn around them.</li>
          <li>Vegetable and landscape gardens.</li>
          <li>Beds along driveways and sidewalks where overspray runs into the street.</li>
        </ul>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Keeping a drip system working</h3>
        <ul className="list-disc pl-6 text-gray-800 space-y-2">
          <li>Flush drip zones periodically and clean the filter so emitters do not clog.</li>
          <li>Check for cuts from edging, aerating, or planting, which show up as wet spots or low flow farther down the line.</li>
          <li>Move or add emitters as shrubs and trees grow and their root zones spread.</li>
          <li>Look at drip tubing after mulch is refreshed or beds are replanted, since lines can be buried too deep or pulled loose.</li>
          <li>
            Have the whole system checked during a{' '}
            <Link href="/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx" className={linkClass}>
              sprinkler system check-up in Fort Worth
            </Link>
            , including drip zones.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-irrigation-darkBlue mb-3 mt-8">Drip Irrigation FAQs for Fort Worth</h3>
        <div className="space-y-4 text-gray-800">
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Can I run drip irrigation on days my sprinklers cannot run?</h4>
            <p>
              Fort Worth city code Section 35-151 allows lawns and landscaping to be watered on any day, at any time, by
              drip irrigation, a soaker hose, a tree bubbler, or a handheld hose. The city says the intent is to protect
              structural foundations, trees, and other high-value landscape materials. Sprinkler zones on the same property
              still follow the two assigned watering days.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Can drip and sprinklers share a zone?</h4>
            <p>
              We recommend separate zones. Drip and spray operate at different pressures and need different run times, and a
              shared zone ties the drip to the sprinkler watering schedule.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Will drip clog?</h4>
            <p>
              Filtration, pressure regulation, and flush points reduce clogging. Periodic flushing and filter cleaning keep
              emitters flowing.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Is drip good for lawns?</h4>
            <p>
              Drip is best for beds, trees, and gardens. Lawns are watered with spray or rotor heads.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-irrigation-darkBlue">Does adding drip to my system need a permit?</h4>
            <p>
              Fort Worth requires a permit for installing an irrigation system or altering one by 20 percent or more. Whether
              a particular drip addition reaches that threshold depends on the scope of the change, so we review it before
              work starts.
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
          { title: 'System Check-Up in Fort Worth', href: '/fort-worth/sprinkler-system-check-up-services-in-fort-worth-tx', icon: <ClipboardList className="h-6 w-6" /> },
          { title: 'System Reroutes in Fort Worth', href: '/fort-worth/sprinkler-system-reroutes-services-in-fort-worth-tx', icon: <Repeat2 className="h-6 w-6" /> },
          { title: 'Drip Irrigation in Fort Worth', href: '/fort-worth/drip-irrigation-services-in-fort-worth-tx', icon: <Droplet className="h-6 w-6" /> },
        ]}
      />

      <section className="py-16 bg-irrigation-gray mt-16">
        <div className="container-custom">
          <ServiceAreaLocator
            title="Our Service Areas"
            subtitle="Texas Best Sprinklers provides expert drip irrigation services throughout Fort Worth"
          />
        </div>
      </section>

      <CTA
        title="Professional Drip Irrigation Services"
        subtitle="Contact us today to schedule your service or get a free quote."
        buttonText="Request Service"
        buttonLink="/contact"
      />
    </ServicePageLayout>
  );
}
