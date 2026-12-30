import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import TierneyRoadPage from '@/components/neighborhoods/TierneyRoadPage';

export const metadata: Metadata = pageMetadata({
  title: 'Tierney Road Sprinkler Repair, Drip & Drainage | East Fort Worth & West Arlington, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, foundation drip, and hillside drainage along Tierney Road, Meadowbrook Drive, Jenson Road, and Watson Street on the East Fort Worth (76112) and West Arlington border. USDA Crosstell and Aledo-Bolar soil tuning, twice-weekly watering compliance. Call (817) 304-7896.',
  path: '/arlington/tierney-road',
  image: 'sprinkler',
});

export default function TierneyRoadArlingtonPage() {
  return <TierneyRoadPage />;
}
