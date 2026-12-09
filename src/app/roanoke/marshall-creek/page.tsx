import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import MarshallCreekPage from '@/components/neighborhoods/MarshallCreekPage';

export const metadata: Metadata = pageMetadata({
  title: 'Marshall Creek Sprinkler Repair, Drip & Drainage | Roanoke, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Marshall Creek homes in Roanoke, TX 76262, on Sycamore Lane, Elm Lane, Hackberry Lane, Ivy Lane, and Lakeview Road. 1970s cottages beside new infill. Call (817) 304-7896.',
  path: '/roanoke/marshall-creek',
  image: 'sprinkler',
});

export default function MarshallCreekRoanokePage() {
  return <MarshallCreekPage />;
}
