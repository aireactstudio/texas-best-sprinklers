import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import ArgyleMeadowsPage from '@/components/neighborhoods/ArgyleMeadowsPage';

export const metadata: Metadata = pageMetadata({
  title: 'Argyle Meadows Irrigation, Drip & Drainage | Argyle, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip upgrades, and yard drainage for Argyle Meadows and nearby East FM 407, Frenchtown Road, Gibbons Road, and Country Club Road lots in Argyle, TX. USDA soil-matched schedules for Argyle WSC rules. Call (817) 304-7896.',
  path: '/argyle/argyle-meadows',
  image: 'sprinkler',
});

export default function ArgyleMeadowsArgylePage() {
  return <ArgyleMeadowsPage />;
}
