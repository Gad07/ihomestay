import EditorialServiceView from '@/components/EditorialServiceView';
import { COLIVING_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Co-Living — iHomestay Canada',
  description:
    'Furnished, safe, and flexible co-living residences in Canada with all-inclusive utilities, prime locations, and housekeeping.',
};

const COLIVING_VIEW_DATA = {
  title: 'Co-Living',
  heroLine1: 'Co-Living residences',
  heroLine2: 'designed for flexibility.',
  subtitle: COLIVING_DATA.subtitle,
  heroImg: '/images/ihomestay/banco/residence-arrival-transfer.jpg',
  watermark: 'CO-LIVING',
  applyHref: '/join-us/student?program=coliving',
  diptychImgs: [
    '/images/ihomestay/banco/students-townhouse-group.jpg',
    '/images/ihomestay/banco/students-stone-home.jpg',
  ],
  benefitsTitle: 'Why choose our Co-Living accommodation?',
  benefitsLead:
    'Designed for international students, professionals on the move, and new residents seeking independence without setup friction.',
  benefits: COLIVING_DATA.benefits,
  galleryTitle: 'Find the perfect place for your stay in Canada',
  gallery: COLIVING_DATA.gallery,
};

export default function CoLivingPage() {
  return <EditorialServiceView data={COLIVING_VIEW_DATA} />;
}
