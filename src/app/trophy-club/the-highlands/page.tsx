import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import TheHighlandsPage from '@/components/neighborhoods/TheHighlandsPage';

export const metadata: Metadata = pageMetadata({
  title: 'The Highlands Sprinkler Repair, Drip & Drainage | Trophy Club, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for The Highlands in Trophy Club, TX 76262: Parkview Drive clay, Alisa Lane loam, Abbey Moor and Turnberry lots. Call (817) 304-7896.',
  path: '/trophy-club/the-highlands',
  image: 'sprinkler',
});

export default function TheHighlandsTrophyClubPage() {
  return <TheHighlandsPage />;
}
