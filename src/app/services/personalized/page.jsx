import EditorialServiceView from '@/components/EditorialServiceView';
import { PERSONALIZED_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Personalized Programs — iHomestay Canada',
  description: PERSONALIZED_DATA.subtitle,
};

export default function PersonalizedPage() {
  return <EditorialServiceView data={PERSONALIZED_DATA} />;
}
