import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import GlenwyckFarmsPage from '@/components/neighborhoods/GlenwyckFarmsPage';

export const metadata: Metadata = pageMetadata({
  title: 'Glenwyck Farms Irrigation, Creek Drainage & Drip | Westlake, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip upgrades, and Kirkwood Branch drainage for Glenwyck Farms estate lots along Broken Bend Drive, Fair Oaks Drive, River Oaks Drive, and Creekwood Court in Westlake, TX. USDA soil-tuned schedules and SCTracking backflow support. Call (817) 304-7896.',
  path: '/westlake/glenwyck-farms',
  image: 'sprinkler',
});

export default function GlenwyckFarmsWestlakePage() {
  return <GlenwyckFarmsPage />;
}
