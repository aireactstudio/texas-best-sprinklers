import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import {
  Sprout,
  Tractor,
  Shovel,
  Layers,
  Droplets,
  CheckCircle2,
  Ruler,
  Mountain,
} from 'lucide-react';
import ServicePageLayout from '@/components/templates/ServicePageLayout';
import ServiceAreaLocator from '@/components/ServiceAreaLocator';
import CTA from '@/components/CTA';

const BOBCAT_FRONT = '/assets/images/optimized/bobcat/bobcat-t450-front.jpg';
const BOBCAT_SIDE = '/assets/images/optimized/bobcat/bobcat-t450-side.jpg';

const LEVELING_PHOTOS = [
  {
    src: '/assets/images/optimized/leveling/3409.webp',
    alt: 'Freshly graded gravel drive with a riprap drainage swale leading toward a lakeside lot',
    caption: 'Track-loader grading on a sloped access drive, with a rock-lined swale to carry runoff',
  },
  {
    src: '/assets/images/optimized/leveling/3410.webp',
    alt: 'Compacted gravel access path with a crushed-stone shoulder after track-loader grading',
    caption: 'Even compacted surface and a defined stone shoulder after cut-and-fill work',
  },
  {
    src: '/assets/images/optimized/leveling/3412.webp',
    alt: 'Concrete catch basin set in riprap to collect runoff at the base of a graded slope',
    caption: 'Catch basin inlet surrounded by riprap so water drops in without washing out the bank',
  },
  {
    src: '/assets/images/optimized/leveling/3411.webp',
    alt: 'Catch basin and riprap inlet at the bottom of a graded lakeside driveway',
    caption: 'Finished grade at the low point, with drainage structure and gravel drive working together',
  },
  {
    src: '/assets/images/optimized/leveling/3413.webp',
    alt: 'Riprap-lined drainage ditch feeding a catch basin beside a leveled gravel path',
    caption: 'Uphill riprap channel that collects slope runoff and feeds the basin',
  },
];

export const metadata: Metadata = pageMetadata({
  title: 'Sod Installation & Land Leveling in Fort Worth: Grading, Drainage Slope & Sod Types | Texas Best',
  description: "Sod installation and land leveling in Fort Worth and nearby DFW cities: Bobcat track loader grading, drainage slope away from the foundation, soil prep, and choosing Bermuda, St. Augustine, or Zoysia sod.",
  path: '/services/sod-and-land-leveling',
  image: 'leveling',
});

const equipmentCapabilities = [
  {
    icon: Tractor,
    title: 'Bobcat Track Loader Grading',
    body: 'Our own Bobcat track loader handles full yard regrades, dirt moves, and precision leveling — no waiting on a rental or third-party crew.',
  },
  {
    icon: Mountain,
    title: 'Major Land Leveling',
    body: 'Correct deep low spots, uneven settling, and trip-hazard slopes so the yard feels solid underfoot and water stops collecting in the wrong places.',
  },
  {
    icon: Shovel,
    title: 'Dirt Work & Site Prep',
    body: 'Cut, fill, haul, and shape soil for new lawns, drainage installs, hardscape pads, and construction finish-outs.',
  },
  {
    icon: Layers,
    title: 'Fine Grading & Sanding',
    body: 'After the heavy move, we fine-grade and sand/topdress so the finish is smooth, even, and ready for SOD or seed.',
  },
];

const projectTypes = [
  'Full-yard regrades and land leveling',
  'Fixing low spots, pooling, and soggy corners',
  'Slope correction away from the foundation',
  'Driveway and access-road grading',
  'Dirt work and site prep for new builds',
  'Grading before SOD, hardscape, or drainage',
  'Hauling and spreading fill or topsoil',
];

export default function SodAndLandLevelingPage() {
  const serviceProps = {
    serviceType: 'sod-and-land-leveling',
    title: 'SOD Installation & Land Leveling',
    description:
      'Professional land leveling with our Bobcat track loader, precision grading, dirt work, and SOD installation. We reshape problem yards so they drain correctly, feel even underfoot, and finish with a healthy North Texas lawn.',
    icon: <Sprout size={32} className="text-white" />,
    image: BOBCAT_FRONT,
    features: [
      'In-house Bobcat track loader for land leveling & dirt work',
      'Full-yard grading, cut-and-fill, and slope correction',
      'Precision fine grading and sanding/topdressing',
      'Fresh SOD installation for an instantly green lawn',
      'Drainage-friendly grading away from the home',
      'Irrigation adjustments so new turf gets even coverage',
    ],
  };

  return (
    <ServicePageLayout {...serviceProps}>
      <div>
        {/* Equipment callout */}
        <div className="mb-12 overflow-hidden rounded-2xl border border-irrigation-blue/15 bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 shadow-sm">
          <div className="border-b border-irrigation-blue/10 bg-irrigation-blue px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20">
                <Tractor className="h-7 w-7" aria-hidden />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                  Now equipped
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  Bobcat Track Loader Land Leveling
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-blue-100">
                  We own a Bobcat track loader — so bigger grading jobs, dirt moves, and full-yard regrades happen in-house,
                  on our schedule, with one crew that also understands irrigation and drainage.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-px bg-irrigation-blue/10 sm:grid-cols-2 lg:grid-cols-4">
            {equipmentCapabilities.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-white/90 p-5 sm:p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-irrigation-blue/8 text-irrigation-blue">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="text-base font-bold text-irrigation-darkBlue">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">Our Bobcat T450 track loader</h2>
          <p className="mb-6 text-lg leading-relaxed text-gray-800">
            This is the machine we use for land leveling, dirt work, and site prep — owned in-house so we can schedule
            bigger grading jobs without waiting on a rental.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <figure className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-md">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={BOBCAT_FRONT}
                  alt="Texas Best Sprinklers Bobcat T450 compact track loader with bucket"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-gray-600">
                Bobcat T450 — front view with loader bucket
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-md">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={BOBCAT_SIDE}
                  alt="Side profile of Texas Best Sprinklers Bobcat T450 track loader"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-gray-600">
                Side profile — rubber tracks built for soft North Texas clay
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Recent Land Leveling & Slope Drainage Work
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-gray-800">
            On sloped lots, land leveling is more than a smooth surface. We cut and compact the drive, set a consistent
            grade, and install the drainage that keeps rain from chewing out the edge. These photos show a gravel access
            path, a riprap-lined swale, and a concrete catch basin at the low point — the same combination we use when a
            yard or driveway needs to shed water without washing soil downhill.
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {LEVELING_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-md"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={75}
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs text-gray-600">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Land Leveling That Actually Moves Dirt
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            Hand rakes and wheelbarrows can touch up a small dip. Real land leveling — fixing a yard that settles, pools after
            every storm, or sits wrong against the foundation — needs machine power. With our Bobcat track loader we cut high
            spots, fill low ones, reshape slope, and leave a surface that is ready for fine grading, sanding, and SOD.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            Track loaders also work better on soft North Texas clay than wheeled equipment. Less tearing up the yard while we
            get the grade right. For a deeper look at why DFW clay creates low spots — and how grading pairs with sod,
            irrigation, and drainage — read our guide:{' '}
            <Link
              href="/blog/land-leveling-bobcat-track-loader-north-texas-clay"
              className="font-semibold text-irrigation-blue underline underline-offset-2 hover:text-irrigation-green"
            >
              Land Leveling With a Bobcat Track Loader: Fixing Low Spots in North Texas Clay
            </Link>
            .
          </p>
        </div>

        <div className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-irrigation-blue/8 text-irrigation-blue">
              <Ruler className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="text-2xl font-bold text-irrigation-blue md:text-3xl">What We Handle</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {projectTypes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3.5 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-irrigation-green" aria-hidden />
                <span className="text-base font-medium text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Drainage-Friendly Grading
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            North Texas clay and settling around the foundation create low spots, trip hazards, and areas where water just will
            not leave. We grade and level so water moves away from the house and high-use areas, then tie into French drains,
            surface drains, catch basins, or other drainage work when the property needs it. On steeper drives and lakeside
            slopes, that often means a compacted gravel surface, a riprap-lined swale, and an inlet at the low point so runoff
            does not ravel the bank. The goal is simple: water goes where it should, the lawn or drive looks finished, and
            irrigation and drainage both work better.
          </p>
        </div>

        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-irrigation-darkGreen">
              <Sprout className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="text-2xl font-bold text-irrigation-blue md:text-3xl">Professional SOD Installation</h2>
          </div>
          <p className="text-lg leading-relaxed text-gray-800">
            Once the grade is right, we install premium SOD matched to North Texas conditions and your specific site. We lay
            SOD in a staggered pattern, tight to seams and edges, then roll and water in the new lawn so it can start rooting
            quickly. Heads, valves, and zones get adjusted for the new turf so coverage is even from day one. Tight side yards
            and patio-adjacent turf still need a clean edge, a level base, and a place for downspout water to go — otherwise
            the new lawn stays soggy along the fence and hardscape.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <figure className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-md">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/assets/images/optimized/turf/3245.webp"
                  alt="Finished even turf lawn with a dark brick garden border, mulched planting bed, and evergreen hedges"
                  fill
                  quality={75}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-gray-600">
                Finished turf with a crisp brick bed border — even color, a flat grade, and plantings set above the lawn.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-md">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/assets/images/optimized/turf/3246.webp"
                  alt="Side-yard turf installation bordered by a wood fence, brick planter wall, and a downspout tied into a drainage pipe"
                  fill
                  quality={75}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-gray-600">
                Compact turf pad with drainage built in: downspout to corrugated pipe and a clean-out in the lawn so water does not sit on the surface.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Start With a Clean, Level Base
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            A great lawn is built, not guessed at. Before new SOD goes down we correct grading issues, remove old turf and
            debris, and shape the yard so water flows the right way. Sanding and topdressing fine-tune low areas and smooth
            out imperfections. That means fewer muddy spots, fewer standing-water issues, and a healthier lawn that works with
            your irrigation system instead of against it.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">When to Choose SOD vs. Seed</h2>
          <p className="text-lg leading-relaxed text-gray-800">
            For most Fort Worth and surrounding-area properties, SOD is the fastest and most reliable way to get a thick, even
            lawn. We typically recommend SOD when you are:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-relaxed text-gray-800">
            <li>Renovating a tired or patchy yard and want an instant lawn.</li>
            <li>Fixing grading or drainage issues that require reworking the surface anyway.</li>
            <li>Finishing new construction and need a clean, move-in-ready yard.</li>
            <li>Trying to stop ongoing mud, erosion, or tracking dirt into the home.</li>
          </ul>
        </div>

        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-irrigation-blue">
              <Droplets className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="text-2xl font-bold text-irrigation-blue md:text-3xl">
              How It Pairs With Irrigation & Drainage
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-gray-800">
            Because we specialize in irrigation, drainage, and outdoor systems, we make sure your new grade and lawn are tuned
            to the rest of the property. During land-leveling and SOD projects we can adjust heads, update zones, and recommend
            drainage fixes while the ground is already open. That saves you time and prevents having to redo work later.
          </p>
        </div>

        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Benefits of Professional Land Leveling & SOD
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Machine-Powered Precision</h3>
              <p className="text-gray-800">
                Our Bobcat track loader moves real volume — so larger regrades and dirt work get done right, not patched over.
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Better Drainage</h3>
              <p className="text-gray-800">
                Correct slopes and low areas so water moves away from the home and high-traffic areas instead of pooling.
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Instant Curb Appeal</h3>
              <p className="text-gray-800">
                Go from bare dirt or a patchy yard to an even, green lawn in a single project. Proper prep and grading help it
                stay that way.
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Fewer Future Fixes</h3>
              <p className="text-gray-800">
                Handling grading, drainage considerations, and irrigation adjustments together reduces surprise problems down
                the road.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Grading and Drainage Slope Before Sod
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            Sod only drains as well as the ground under it. Texas A&amp;M AgriLife Extension&apos;s turfgrass establishment
            guidance says to grade the seedbed so the surface drains away from the house, walks, and driveways, and notes
            that a fall of 6 inches for every 40 to 50 surface feet is adequate for drainage. It also says to make sure there
            are no pockets or low spots left in the finished surface. That is the standard we grade to: a steady fall away
            from the foundation and hardscape, with no dips where water can sit on the new lawn.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            The same AgriLife guidance covers the order of work. If significant grading is required, topsoil is stockpiled
            while the subsoil is graded, then spread back evenly. If an in-ground irrigation system is part of the project,
            it goes in before the final grading, so soil disturbed by trenching has time to settle. Heads should sit about
            1/2 to 3/4 inch above the final grade when sodding, so the sod can be laid against them without burying the top
            of the head. Steep grassed slopes are discouraged because they are hard to maintain, and soil should not be added
            over tree roots without advice from a professional horticulturist.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-gray-800">
            <li>
              <strong>Settled backfill next to the house.</strong> Soil placed against a foundation during construction often
              settles, leaving a shallow trough that holds water at the wall. We rebuild that slope so it falls away again.
            </li>
            <li>
              <strong>Low spots in the open lawn.</strong> These are filled and compacted in layers, then fine-graded, so the
              fill does not sink back into a dip after the first heavy rains.
            </li>
            <li>
              <strong>Flat yards with nowhere for water to go.</strong> Where the lot itself is nearly flat, grading alone may
              not be enough, and a{' '}
              <Link href="/services/drainage-solutions" className="font-semibold text-irrigation-blue underline underline-offset-2 hover:text-irrigation-green">
                drainage solution
              </Link>{' '}
              such as a surface drain or French drain may be needed to carry water to a safe discharge point.
            </li>
            <li>
              <strong>Downspouts.</strong> Roof water dumped onto a lawn can wash out new sod or keep one strip soggy. We look
              at where downspouts discharge before the final grade is set.
            </li>
          </ul>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            How North Texas Soils Change a Grading and Sod Job
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            The Dallas-Fort Worth area is not one soil type. USDA soil survey maps show clay, sandy loam, and shallow
            limestone soils within a short drive of each other, and each one behaves differently when it is cut, filled, and
            sodded. These are the soils mapped at the center of several cities we serve:
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Clay soils</h3>
              <p className="text-gray-800">
                Slidell clay is mapped at Haslet, and Sanger and Slidell clays are mapped in parts of Fort Worth. USDA
                classifies Sanger and Slidell as Vertisols, the shrink-swell clays that crack when dry and swell when wet.
                On these soils, water moves in slowly, so a flat spot holds water for a long time, and the soil movement can
                reopen dips after a dry summer. Grading has to leave a clear path for water, and new sod is watered in
                shorter cycles so it soaks in instead of running off.
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Sandy loam and sand</h3>
              <p className="text-gray-800">
                Gasil fine sandy loam is mapped at Southlake and Argyle, Rader fine sandy loam at Keller, Crosstell fine
                sandy loam at Colleyville, and Silstid loamy fine sand at Westlake. These soils drain faster than clay, so
                new sod can dry out sooner between waterings. Sandy fill also settles and washes more easily on a slope, so
                seams and edges need to be tight and the surface firmed before the sod goes down.
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Shallow limestone</h3>
              <p className="text-gray-800">
                Along Camp Bowie Boulevard in west Fort Worth, the USDA maps Aledo soils with lithic bedrock about 43 cm
                (around 17 inches) down. Where rock is close to the surface, there is less soil to cut into, and building up
                low areas with imported fill is often more practical than cutting high spots down. Thin soil over rock also
                dries out faster, which matters while new sod is rooting.
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-3 text-xl font-bold text-irrigation-darkBlue">Low areas and floodplain soils</h3>
              <p className="text-gray-800">
                Frio soils along low parts of Fort Worth, including near Tanglewood and the Northside, are mapped as
                occasionally flooded. In these low areas, raising the grade can push water onto a neighbor&apos;s property,
                so the drainage path off the lot matters as much as the lawn surface itself.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            Soil source: USDA NRCS Soil Data Access, point lookups at city centers and named Fort Worth locations. Soils vary
            from lot to lot, so we check the yard itself before planning the grade.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Choosing Sod for Sun, Shade, and Traffic in DFW
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            Texas A&amp;M AgriLife Extension&apos;s &quot;How to Select and Install Sod&quot; describes the warm-season
            grasses sold as sod in Texas. For most Dallas-Fort Worth lawns, the choice comes down to sun, shade, and how the
            yard is used:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-relaxed text-gray-800">
            <li>
              <strong>Bermudagrass</strong> tolerates drought and traffic but does not grow well in shade. It suits open,
              sunny lawns and play areas.
            </li>
            <li>
              <strong>St. Augustinegrass</strong> is the most shade-tolerant of the warm-season turfgrasses. It is less
              tolerant of prolonged drought than bermudagrass and zoysiagrass, and AgriLife notes it is sometimes killed by
              very cold winters in the northern third of the state.
            </li>
            <li>
              <strong>Zoysiagrass</strong> is adapted to a similar area as bermudagrass, is drought-tolerant, and has
              moderate to good shade tolerance. The finer-textured Zoysia matrella types are more shade-tolerant than the
              medium-textured Zoysia japonica types.
            </li>
          </ul>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            A yard with a sunny back lawn and a shaded strip along the north side of the house may not suit one grass
            everywhere. We look at sun and shade through the day, tree cover, and foot traffic before recommending a sod
            type, and we match the irrigation zones to those areas so shaded turf is not watered on the same schedule as
            full sun.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
            Laying and Watering New Sod
          </h2>
          <p className="text-lg leading-relaxed text-gray-800">
            AgriLife notes that sod is perishable and performs best when installed within 36 hours of harvest. Its
            installation steps match how we lay sod: start along a straight edge such as a driveway or sidewalk, stagger the
            pieces in a brickwork pattern, push them tightly together because they can shrink if they dry before rooting,
            and roll the finished lawn so the sod makes even contact with the soil. On slopes, AgriLife recommends placing
            strips across the slope, and staking sod on severe slopes until it roots.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            Right after planting, AgriLife says to water thoroughly until the soil is wet to a depth of 4 inches, then water
            every 2 to 3 days, or just often enough to keep the soil moist to 3 to 4 inches, while the sod roots. In weather
            above 80 degrees F, new sod may need watering daily until it is well rooted. Sod laid in late fall or winter may
            not root well until spring.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            That establishment watering can conflict with local watering schedules. Fort Worth, for example, limits
            sprinkler watering to two assigned days a week, but allows watering for no more than 30 consecutive days to
            establish newly planted sod, hydromulch, or seed with an approved variance requested through the city&apos;s
            irrigation schedule variance form. Other cities have their own rules, so check with your water provider before
            running a new-sod schedule outside your normal watering days. Once the sod is rooted, AgriLife recommends
            watering deeply and infrequently.
          </p>
          <p className="mt-4 text-sm text-gray-600">
            Sources:{' '}
            <a href="https://mytexas.ag.tamu.edu/publications/how-to-select-and-install-sod/" className="font-semibold text-irrigation-blue underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              Texas A&amp;M AgriLife Extension, How to Select and Install Sod
            </a>
            {', '}
            <a href="https://mytexas.ag.tamu.edu/wp-content/uploads/2026/03/turfgrass-establishment-for-texas-ecological-turf-tips.pdf" className="font-semibold text-irrigation-blue underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              Texas A&amp;M AgriLife Extension, Turfgrass Establishment for Texas: Ecological Turf Tips
            </a>
            {', and '}
            <a href="https://www.fortworthtexas.gov/departments/water/savefwwater/irrigation/twice-per-week" className="font-semibold text-irrigation-blue underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              City of Fort Worth year-round outdoor watering requirements
            </a>
            .
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="mb-4 text-2xl font-bold text-irrigation-blue md:text-3xl">
          SOD installation & land leveling in your area
        </h2>
        <p className="mb-4 leading-relaxed text-gray-800">
          We provide professional SOD installation, Bobcat land leveling, and grading in key North Texas communities. Select
          your city to see the sprinkler and drainage services we offer there.
        </p>
        <div className="rounded-lg border border-gray-100 bg-white px-6 py-5 shadow-sm">
          <ul className="divide-y divide-gray-100">
            <li className="flex items-center justify-between py-2">
              <Link
                href="/fort-worth"
                className="font-medium text-irrigation-darkBlue hover:text-irrigation-blue"
              >
                Fort Worth, TX sprinkler and drainage services
              </Link>
              <span className="text-sm text-gray-400">→</span>
            </li>
            <li className="flex items-center justify-between py-2">
              <Link
                href="/keller"
                className="font-medium text-irrigation-darkBlue hover:text-irrigation-blue"
              >
                Keller, TX sprinkler and drainage services
              </Link>
              <span className="text-sm text-gray-400">→</span>
            </li>
            <li className="flex items-center justify-between py-2">
              <Link
                href="/haslet"
                className="font-medium text-irrigation-darkBlue hover:text-irrigation-blue"
              >
                Haslet, TX sprinkler and drainage services
              </Link>
              <span className="text-sm text-gray-400">→</span>
            </li>
            <li className="flex items-center justify-between py-2">
              <Link
                href="/westlake"
                className="font-medium text-irrigation-darkBlue hover:text-irrigation-blue"
              >
                Westlake, TX sprinkler and drainage services
              </Link>
              <span className="text-sm text-gray-400">→</span>
            </li>
            <li className="flex items-center justify-between py-2">
              <Link
                href="/argyle"
                className="font-medium text-irrigation-darkBlue hover:text-irrigation-blue"
              >
                Argyle, TX sprinkler and drainage services
              </Link>
              <span className="text-sm text-gray-400">→</span>
            </li>
            <li className="flex items-center justify-between py-2">
              <Link
                href="/weatherford"
                className="font-medium text-irrigation-darkBlue hover:text-irrigation-blue"
              >
                Weatherford, TX sprinkler and drainage services
              </Link>
              <span className="text-sm text-gray-400">→</span>
            </li>
          </ul>
        </div>
      </div>

      <section className="mt-16 bg-irrigation-gray py-16">
        <div className="container-custom">
          <ServiceAreaLocator
            title="Our Service Areas"
            subtitle="SOD installation, Bobcat land leveling, and grading across Fort Worth, Arlington, Keller, Southlake, Colleyville, Grapevine, Weatherford, and nearby cities"
          />
        </div>
      </section>

      <CTA
        title="Ready for a Level Yard — and a Green Lawn?"
        subtitle="Schedule a land-leveling and SOD estimate. We’ll put together a plan for grading, dirt work, drainage, and irrigation."
        buttonText="Request Your Estimate"
        buttonLink="/contact"
      />

      <section className="py-12">
        <div className="container-custom">
          <h2 className="mb-6 text-2xl font-bold text-irrigation-blue md:text-3xl">SOD & Land Leveling FAQ</h2>
          <div className="space-y-6 text-gray-800">
            <div>
              <h3 className="mb-2 text-xl font-semibold">Do you have your own equipment for land leveling?</h3>
              <p>
                Yes. We own a Bobcat track loader for land leveling, grading, and dirt work — so we can handle larger regrades
                and site prep in-house without waiting on rentals or outside operators.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold">Can you fix low spots and standing water before installing SOD?</h3>
              <p>
                Yes. Land leveling and grading are a core part of this service. We correct low spots and reshape the yard so
                water drains away from the home and high-use areas, then fine-grade before SOD goes down.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold">How long does new SOD take to root?</h3>
              <p>
                In North Texas, most SOD begins to root within 2 to 3 weeks with proper watering. We provide basic watering
                guidance so you know what to expect for the first month.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold">Do you coordinate SOD installation with irrigation work?</h3>
              <p>
                We do. Because irrigation is one of our main services, we can adjust heads and zones during the project so your
                new lawn gets consistent coverage without overspray.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold">What areas do you serve for SOD and land leveling?</h3>
              <p>
                We serve Fort Worth, Weatherford, and surrounding cities including Arlington, Keller, Southlake, Colleyville,
                and Grapevine. If you are nearby, reach out and we will let you know if you are in our service area.
              </p>
            </div>
          </div>
        </div>
      </section>

      <script
        id="ld-service-sod-land-leveling"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'SOD Installation & Land Leveling',
            serviceType: 'SOD Installation, Land Leveling, Grading & Dirt Work',
            description:
              'Professional land leveling with Bobcat track loader, grading, dirt work, and SOD installation for North Texas properties.',
            areaServed: [
              'Fort Worth',
              'Arlington',
              'Keller',
              'Southlake',
              'Colleyville',
              'Grapevine',
              'Weatherford',
            ],
            provider: {
              '@type': 'LocalBusiness',
              name: 'Texas Best Sprinklers',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '10011 Harmon Rd suite 133',
                addressLocality: 'Fort Worth',
                addressRegion: 'TX',
                postalCode: '76177',
                addressCountry: 'US',
              },
            },
            brand: {
              '@type': 'Brand',
              name: 'Texas Best Sprinklers',
            },
            offers: {
              '@type': 'Offer',
              availability: 'https://schema.org/InStock',
            },
            category: 'HomeAndConstructionBusiness',
          }),
        }}
      />

      <script
        id="ld-faq-sod-land-leveling"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Do you have your own equipment for land leveling?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. We own a Bobcat track loader for land leveling, grading, and dirt work so larger regrades and site prep can be handled in-house.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can you fix low spots and standing water before installing SOD?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Land leveling and grading are included so we can correct low spots and shape the yard for better drainage before SOD goes down.',
                },
              },
              {
                '@type': 'Question',
                name: 'How long does new SOD take to root?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Most SOD in North Texas begins to root within 2 to 3 weeks with proper watering and care.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do you coordinate SOD installation with irrigation work?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'We specialize in irrigation and can adjust heads, zones, and coverage as part of your SOD and land-leveling project.',
                },
              },
              {
                '@type': 'Question',
                name: 'What areas do you serve for SOD and land leveling?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'We serve Fort Worth, Weatherford, and surrounding cities including Arlington, Keller, Southlake, Colleyville, and Grapevine.',
                },
              },
            ],
          }),
        }}
      />
    </ServicePageLayout>
  );
}
