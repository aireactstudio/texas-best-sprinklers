import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import StoneLakesPage from '@/components/neighborhoods/StoneLakesPage';

export const metadata: Metadata = pageMetadata({
  title: 'Stone Lakes Sprinkler Repair, Pond-Edge Drainage & Drip | Southlake, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for 1990s Stone Lakes homes on Stone Lakes Drive, Stratford Drive, Normandy Drive, and Lakeway Drive in Southlake, TX 76092. USDA Gasil, Crosstell, and Rader soils with the City twice-weekly schedule. Call (817) 304-7896.',
  path: '/southlake/stone-lakes',
  image: 'sprinkler',
});

export default function StoneLakesSouthlakePage() {
  return <StoneLakesPage />;
}
