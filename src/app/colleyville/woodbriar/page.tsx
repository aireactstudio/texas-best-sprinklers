import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import WoodbriarPage from '@/components/neighborhoods/WoodbriarPage';

export const metadata: Metadata = pageMetadata({
  title: 'Woodbriar Sprinkler Repair & Drainage | Colleyville, TX | Texas Best Sprinklers',
  description:
    'Sprinkler repair, drip, and drainage for Woodbriar Estates homes in Colleyville, TX 76034, on Greenbriar Lane, Oakbriar Lane, Sweetbriar Lane, Briarhaven Lane, and Woodbriar Lane. Licensed irrigator LI22462. Call (817) 304-7896.',
  path: '/colleyville/woodbriar',
  image: 'sprinkler',
});

export default function WoodbriarColleyvillePage() {
  return <WoodbriarPage />;
}
