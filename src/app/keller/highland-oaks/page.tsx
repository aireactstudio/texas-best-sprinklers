import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import HighlandOaksPage from '@/components/neighborhoods/HighlandOaksPage';

export const metadata: Metadata = pageMetadata({
  title: 'Highland Oaks Sprinkler Repair & Drainage | Keller, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Highland Oaks Addition homes in Keller, TX 76248, on Highland Oaks Drive, Holly Ridge Court, Magnolia Court, and Heather Lane. Licensed irrigator LI22462. Call (817) 304-7896.',
  path: '/keller/highland-oaks',
  image: 'sprinkler',
});

export default function HighlandOaksKellerPage() {
  return <HighlandOaksPage />;
}
