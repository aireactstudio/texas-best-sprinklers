import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import PantegoPage from '@/components/neighborhoods/PantegoPage';

export const metadata: Metadata = pageMetadata({
  title: 'Town of Pantego Sprinkler Repair, Irrigation & Drainage | Pantego, TX | Texas Best Sprinklers',
  description:
    "Sprinkler repair, drip, and drainage in the Town of Pantego, TX, on Cresthaven Drive, Kidd Drive, and Winewood Drive. Sandy loam soils and Pantego's own watering rules. Call (817) 304-7896.",
  path: '/arlington/pantego',
  image: 'sprinkler',
});

export default function PantegoArlingtonPage() {
  return <PantegoPage />;
}
