import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import Script from 'next/script';
import { Route } from 'lucide-react';
import ServicePageLayout from '@/components/templates/ServicePageLayout';
import ServiceAreaLocator from '@/components/ServiceAreaLocator';
import CTA from '@/components/CTA';
import { ServiceType } from '@/data/serviceTypes';

export const metadata: Metadata = pageMetadata({
  title: 'Keller Sprinkler Reroutes: Pools, Patios & Keller Soil and Watering Rules | Texas Best Sprinklers',
  description:
    'Sprinkler system reroutes in Keller, TX for pools, patios, and new beds. Covers the city irrigation permit, backflow testing through SC Tracking Solutions, Keller watering days, and Keller soils from clay to sandy loam.',
  path: '/keller/sprinkler-system-reroutes-services-in-keller-tx',
  image: 'sprinkler',
});

const linkClass = 'text-irrigation-blue hover:underline font-semibold';

export default function Page() {
  const faq = [
    {
      q: 'Does a sprinkler reroute in Keller need a permit?',
      a: 'The City of Keller Building Services fee schedule lists an irrigation permit for residential and commercial work, and contractors must register with the city before pulling a permit. We check with Building Services on whether your reroute needs one before work starts.',
    },
    {
      q: 'Does the backflow assembly need to be tested after a reroute?',
      a: 'Keller requires backflow prevention assemblies to be installed and tested where appropriate, and testers working in Keller must register with SC Tracking Solutions, which receives the test reports. If the reroute moves or replaces the backflow assembly, plan on having it tested and the report submitted.',
    },
    {
      q: 'Can the system be run for testing on a day I am not allowed to water?',
      a: 'Keller\'s watering ordinance lists maintenance, repair, or testing of an irrigation system as an affirmative defense, limited to a period of two days no more than once every 30 days unless a variance is granted.',
    },
    {
      q: 'Will you reset the controller after the reroute?',
      a: 'Yes. Zones are re-labeled, run times are set for the new layout and the soil, and the watering days are set for your Keller address, outside 10 a.m. to 6 p.m.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Sprinkler System Reroutes in Keller, TX',
    areaServed: { '@type': 'City', name: 'Keller', address: { '@type': 'PostalAddress', addressRegion: 'TX' } },
    provider: { '@type': 'LocalBusiness', name: 'Texas Best Sprinklers' },
    serviceType: 'Sprinkler System Reroutes',
  } as const;

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } as const;

  const serviceProps = {
    serviceType: ServiceType.IRRIGATION,
    title: 'Sprinkler System Reroutes in Keller, TX',
    description:
      'Moving lines, valves, and heads when a pool, patio, addition, or new beds change a Keller yard, then resetting zones for Keller watering days.',
    icon: <Route size={32} className="text-white" />,
    image: '/assets/images/optimized/hero-background.webp',
    features: [
      'Locate existing lines and valves before digging',
      'Reroute laterals and mainline around pools, patios, and additions',
      'Add, split, or combine zones for the new layout',
      'Reset heads, nozzles, and controller programs',
      'Pressure check and coverage test after the reroute',
    ],
  };

  return (
    <ServicePageLayout {...serviceProps}>
      <Script id="ld-service-reroutes-keller" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Script id="ld-faq-reroutes-keller" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-irrigation-blue">
          Sprinkler Reroutes for Keller Yards That Are Changing
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          A sprinkler reroute changes where pipe, valves, or heads sit so the system still covers the yard after the
          layout changes. In Keller that often follows a pool and deck, a covered patio, an outdoor living area, a room
          addition, or beds and trees planted where lawn used to be. The old lines are still in the ground under the new
          construction, and once they are cut, the zones that fed the remaining lawn stop reaching it.
        </p>
        <p className="text-gray-800 mb-4 text-lg">
          Keller yards also sit on very different soils depending on where in the city they are. USDA soil survey points
          we checked along Keller streets range from heavy clay and clay loam to fine sandy loam. That affects how a
          trench is dug, how heads should be spaced on the new layout, and how long each zone should run once the
          reroute is finished.
        </p>
        <p className="text-gray-800 text-lg">
          For the general scope of this work, see our{' '}
          <Link href="/services/sprinkler-system-reroutes" className={linkClass}>
            sprinkler system reroutes
          </Link>{' '}
          page. This page covers what is specific to Keller properties and Keller rules.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-irrigation-blue">
          Keller Soils and What They Mean for a Reroute
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          These are the soils the USDA survey maps at points we checked in Keller, using OpenStreetMap locations for the
          roads and parks named.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Clay and clay loam</h3>
            <p className="text-gray-800">
              Slidell clay is mapped along Keller Parkway, and Sanger-Urban land complex along North Main Street near
              Keller Hicks Road and along Golden Triangle Boulevard. Navo clay loam is mapped on Shady Grove Road,
              Marshall Ridge Parkway, and Keller Haslet Road, with Navo-Urban land complex at Bear Creek Park. Ponder
              clay loam is mapped on South Main Street in Old Town Keller and near Rufe Snow Drive and North Tarrant
              Parkway, and Wilson clay loam on Johnson Road. Clay soils shrink and swell with moisture, which puts stress
              on fittings, and they take water in slowly, so new zones on clay usually do better with shorter cycles.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-irrigation-darkBlue mb-3">Fine sandy loam</h3>
            <p className="text-gray-800">
              Rader fine sandy loam is mapped at Keller Town Center and Town Hall, along Keller Smithfield Road, and on
              the east side along Bear Creek Parkway and West Southlake Boulevard. Gasil fine sandy loam is mapped on
              Mount Gilead Road. Crosstell fine sandy loam is mapped on Bourland Road, Timberland Boulevard, and Bursey
              Road; the survey lists densic bedrock at about 130 centimeters (about 51 inches) under Crosstell. Sandy
              loam drains faster than clay, so trenches are usually easier to dig, but heads may need closer spacing or
              different nozzles to keep coverage even.
            </p>
          </div>
        </div>
        <p className="text-gray-800 mt-4">
          Because the soil can change from one part of Keller to another, we look at the yard itself rather than assume
          one soil type for the whole city. Where a property has both clay and sandy areas, keeping them on separate
          zones makes it easier to water each one correctly.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-irrigation-blue">
          Keller Permits, Backflow, and Sensors When Lines Are Moved
        </h2>
        <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">
          <li>
            <strong>Irrigation permit.</strong> The City of Keller Building Services fee schedule lists an irrigation
            permit, with separate fees for residential and commercial work. The city&apos;s permit page says all
            contractors must register for contractor registration before pulling a permit. Before a reroute, we check
            with Building Services whether the planned changes need a permit.
          </li>
          <li>
            <strong>Backflow protection and testing.</strong> Keller runs a Cross Connection Control Program that
            includes required installation and testing of backflow prevention assemblies where appropriate. The city
            says testers are certified by the Texas Commission on Environmental Quality and, since December 1, 2014,
            must register with SC Tracking Solutions, which is also where test reports are submitted. Public Works keeps
            the inventory of assemblies and testing records. If a reroute relocates the point of connection or the
            backflow assembly, the assembly should be tested afterward and the report submitted.
          </li>
          <li>
            <strong>Customer service inspection.</strong> Keller requires a customer service inspection before
            continuous water service in several cases, including where any correction or addition to the plumbing of a
            facility on the property has occurred. If your project also changes plumbing or water service, ask the city
            whether an inspection applies.
          </li>
          <li>
            <strong>Rain and freeze sensors.</strong> Keller says any commercial irrigation system, and any residential
            irrigation system installed within Keller city limits on or after August 1, 2007, must have rain and freeze
            sensors. If construction disturbs the controller or sensor wiring, the sensor should be reconnected and
            checked before the system goes back on its regular schedule.
          </li>
        </ul>
        <p className="text-gray-800 text-sm">
          Sources:{' '}
          <a
            href="https://www.cityofkeller.com/services/finance/fee-schedule/building-services-fee-schedule"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Keller Building Services fee schedule
          </a>
          ,{' '}
          <a
            href="https://www.cityofkeller.com/services/public-works/environmental-services/backflow-prevention"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Keller backflow prevention and testing
          </a>
          , and{' '}
          <a
            href="https://www.cityofkeller.com/services/public-works/environmental-services/water-conservation"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Keller water conservation
          </a>
          .
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-irrigation-blue">
          Setting the New Zones for Keller Watering Days
        </h2>
        <p className="text-gray-800 mb-4 text-lg">
          Keller keeps a twice-weekly lawn watering schedule year-round. Residential addresses ending in an even number
          may water on Wednesdays and Saturdays, residential addresses ending in an odd number may water on Thursdays
          and Sundays, and non-residential locations water on Tuesdays and Fridays. No watering is allowed on Mondays.
          Outdoor watering between 10 a.m. and 6 p.m. is restricted year-round, even on allowed days.
        </p>
        <p className="text-gray-800 mb-4">
          Keller also prohibits operating an irrigation system with a broken sprinkler head, including a head that is out
          of adjustment so the spray reaches a street or parking lot, or a head that mists because of high pressure. It
          prohibits irrigating so that water runs down the street or substantially falls on patios and other hard
          surfaces, and irrigating during precipitation or when temperatures are at or below 32 degrees Fahrenheit.
        </p>
        <p className="text-gray-800 mb-4">
          After a reroute, the new head positions and zones are checked against these rules. Heads along the new pool
          deck, patio edge, or driveway are aimed so spray stays on the landscape, pressure is checked so nozzles do not
          mist, and the controller is set to the watering days for the address with run times outside the midday
          restriction. Keller&apos;s ordinance lists maintenance, repair, or testing of an irrigation system as an
          affirmative defense to the day restrictions, limited to two days no more than once every 30 days unless a
          variance is granted, so test runs after the work are kept short.
        </p>
        <p className="text-gray-800 mb-4">
          During drought stages set through the Tarrant Regional Water District, Keller adds restrictions. At Stage 2,
          outdoor watering with sprinklers or irrigation systems is limited to once per week, and at Stage 3 all outdoor
          watering is prohibited, with limited exceptions for foundations and trees. We set the controller to the stage
          in effect.
        </p>
        <p className="text-gray-800 text-sm">
          Source:{' '}
          <a
            href="https://www.cityofkeller.com/services/public-works/environmental-services/water-restrictions"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            City of Keller water restrictions
          </a>
          .
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-irrigation-blue">How a Keller Reroute Is Planned</h2>
        <ol className="list-decimal pl-6 text-gray-800 space-y-2 mb-4">
          <li>
            <strong>Review the new layout.</strong> We look at the pool, patio, addition, or beds being planned and mark
            which lawn areas will remain and which zones feed them.
          </li>
          <li>
            <strong>Find the existing lines.</strong> Each zone is run so heads, valve boxes, and pipe routes can be
            located before excavation or demolition starts.
          </li>
          <li>
            <strong>Move pipe before and after construction.</strong> Lines in the construction area are capped or
            rerouted early, and new laterals are placed once final grades are set.
          </li>
          <li>
            <strong>Adjust zones.</strong> Zones are split, combined, or added so turf, beds, sunny areas, and shaded
            areas are not forced onto the same schedule.
          </li>
          <li>
            <strong>Reset heads and test.</strong> Heads are set at grade and aimed off hard surfaces, the system is
            pressure checked, and each zone is run to confirm coverage.
          </li>
          <li>
            <strong>Program the controller.</strong> Zones are labeled, run times are set for the soil and the new
            layout, and watering days are set for the Keller address.
          </li>
        </ol>
        <p className="text-gray-800">
          If the work uncovers broken heads, leaking valves, or damaged pipe, those are handled as repairs. See{' '}
          <Link href="/keller/irrigation-repair-services-in-keller-tx" className={linkClass}>
            irrigation repair in Keller
          </Link>{' '}
          and{' '}
          <Link href="/keller/sprinkler-repair-services-in-keller-tx" className={linkClass}>
            sprinkler repair in Keller
          </Link>
          . For a seasonal inspection after the yard has settled, see{' '}
          <Link href="/keller/sprinkler-system-check-up-services-in-keller-tx" className={linkClass}>
            sprinkler system check-up in Keller
          </Link>
          .
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-irrigation-blue">Keller Sprinkler Reroute FAQs</h2>
        <dl className="divide-y divide-slate-200 bg-white rounded-lg shadow p-0 ring-1 ring-black/5">
          {faq.map((f) => (
            <div key={f.q} className="p-5">
              <dt className="font-semibold text-slate-900">{f.q}</dt>
              <dd className="mt-2 text-slate-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-20">
        <ServiceAreaLocator title="Our Service Areas" subtitle="Reroute services available across Keller and surrounding areas" />
      </div>

      <div className="mt-12 mb-20">
        <CTA title="Plan Your Keller Reroute" subtitle="Moving lines before a pool, patio, or new beds in Keller? Request a reroute consultation." />
      </div>
    </ServicePageLayout>
  );
}
