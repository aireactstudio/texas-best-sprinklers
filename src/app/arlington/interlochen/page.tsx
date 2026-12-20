import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import InterlochenPage from '@/components/neighborhoods/InterlochenPage';

export const metadata: Metadata = pageMetadata({
  title: 'Lake Interlochen Sprinkler Repair, Lakefront Drainage & Irrigation | Arlington, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Lake Interlochen in northwest Arlington, TX, on Westwood Drive, Findlay Drive, and Crowley Road. Canal-fill soils, slopes, and City of Arlington watering hours. Call (817) 304-7896.',
  path: '/arlington/interlochen',
  image: 'sprinkler',
});

export default function InterlochenArlingtonPage() {
  return <InterlochenPage />;
}
