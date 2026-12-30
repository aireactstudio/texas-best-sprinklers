import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import EstatesAtTour18Page from '@/components/neighborhoods/EstatesAtTour18Page';

export const metadata: Metadata = pageMetadata({
  title: 'Estates at Tour 18 Golf-Course Irrigation & Drainage | Flower Mound, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for gated Estates at Tour 18 lots on Tour 18 Drive, Lighthouse Drive, Baltusrol Drive, and Pine Valley Drive in Flower Mound, TX. USDA Cross Timbers soils, Town watering days, and HOA design review. Call (817) 304-7896.',
  path: '/flower-mound/estates-at-tour-18',
  image: 'sprinkler',
});

export default function EstatesAtTour18FlowerMoundPage() {
  return <EstatesAtTour18Page />;
}
