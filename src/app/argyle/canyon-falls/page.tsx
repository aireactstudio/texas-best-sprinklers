import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import CanyonFallsPage from '@/components/neighborhoods/CanyonFallsPage';

export const metadata: Metadata = pageMetadata({
  title: 'Canyon Falls Sprinkler Repair, Drip & Drainage | Northlake, Flower Mound & Argyle | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Canyon Falls on Canyon Falls Drive, Westbridge Drive, and Hickory Falls Drive. Mixed soils and three towns’ watering rules. Call (817) 304-7896.',
  path: '/argyle/canyon-falls',
  image: 'sprinkler',
});

export default function CanyonFallsArgylePage() {
  return <CanyonFallsPage />;
}
