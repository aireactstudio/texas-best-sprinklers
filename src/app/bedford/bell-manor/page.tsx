import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import BellManorPage from '@/components/neighborhoods/BellManorPage';

export const metadata: Metadata = pageMetadata({
  title: 'Bell Manor Irrigation, Drip & Yard Drainage | Bedford, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, foundation drip, and drainage around Winchester Way, Chattanooga Drive, Memphis Drive, and Central Drive in Bell Manor, Bedford. Cross Timbers sandy-loam and clay-pan soils, Bedford 10 a.m.–6 p.m. rules. Call (817) 304-7896.',
  path: '/bedford/bell-manor',
  image: 'sprinkler',
});

export default function BellManorBedfordPage() {
  return <BellManorPage />;
}
