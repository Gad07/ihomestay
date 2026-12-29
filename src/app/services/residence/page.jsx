import EditorialServiceView from '@/components/EditorialServiceView';
import { RESIDENCE_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Student Residences — iHomestay Canada',
  description: RESIDENCE_DATA.subtitle,
};

export default function ResidencePage() {
  return <EditorialServiceView data={RESIDENCE_DATA} />;
}
