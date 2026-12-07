import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import RidgewoodPage from '@/components/neighborhoods/RidgewoodPage';

export const metadata: Metadata = pageMetadata({
  title: 'Ridgewood Estates Sprinkler Repair & Drainage | Keller, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Ridgewood Estates homes in Keller, TX 76248, on Overlook Ridge Drive, Fall Creek Trail, Eagle Pass, and Winding Creek Drive. Licensed irrigator LI22462. Call (817) 304-7896.',
  path: '/keller/ridgewood',
  image: 'sprinkler',
});

export default function RidgewoodKellerPage() {
  return <RidgewoodPage />;
}