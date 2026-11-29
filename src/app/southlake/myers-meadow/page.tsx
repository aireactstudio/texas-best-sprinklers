import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import MyersMeadowPage from '@/components/neighborhoods/MyersMeadowPage';

export const metadata: Metadata = pageMetadata({
  title: 'Myers Meadow Sprinkler Repair & Drainage | Southlake, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Myers Meadow Addition homes in Southlake, TX 76092, on Water Lily Drive, Mesquite Road, Lovegrass Lane, and nearby courts. Licensed irrigator LI22462. Call (817) 304-7896.',
  path: '/southlake/myers-meadow',
  image: 'sprinkler',
});

export default function MyersMeadowSouthlakePage() {
  return <MyersMeadowPage />;
}
