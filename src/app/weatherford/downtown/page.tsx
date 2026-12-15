import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import DowntownWeatherfordPage from '@/components/neighborhoods/DowntownWeatherfordPage';

export const metadata: Metadata = pageMetadata({
  title: 'Historic Downtown Weatherford Sprinkler Repair, Drip & Drainage | Weatherford, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage around the Parker County courthouse square in Weatherford, TX, from Palo Pinto Street to West Lee Avenue. Sandy loam over clay. Call (817) 304-7896.',
  path: '/weatherford/downtown',
  image: 'sprinkler',
});

export default function DowntownWeatherfordCityPage() {
  return <DowntownWeatherfordPage />;
}
