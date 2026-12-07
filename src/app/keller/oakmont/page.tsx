import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import OakmontPage from '@/components/neighborhoods/OakmontPage';

export const metadata: Metadata = pageMetadata({
  title: 'Oakmont Hills Sprinkler Repair & Drainage | Keller, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Oakmont Hills Addition homes in Keller, TX 76262, on Bantry Drive, Barrington Drive, Kinsale Drive, and Coventry Court. Licensed irrigator LI22462. Call (817) 304-7896.',
  path: '/keller/oakmont',
  image: 'sprinkler',
});

export default function OakmontKellerPage() {
  return <OakmontPage />;
}
