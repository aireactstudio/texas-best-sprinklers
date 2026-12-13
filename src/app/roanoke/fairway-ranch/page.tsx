import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FairwayRanchPage from '@/components/neighborhoods/FairwayRanchPage';

export const metadata: Metadata = pageMetadata({
  title: 'Fairway Ranch Sprinkler Repair, Drip & Drainage | Roanoke, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Fairway Ranch in Roanoke, TX 76262, on Highpoint Way, Broadmoor Way, and Fairway Ranch Parkway. Shallow limestone soil. Call (817) 304-7896.',
  path: '/roanoke/fairway-ranch',
  image: 'sprinkler',
});

export default function FairwayRanchRoanokePage() {
  return <FairwayRanchPage />;
}
