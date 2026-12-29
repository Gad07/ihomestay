import EditorialServiceView from '@/components/EditorialServiceView';
import { CAMPS_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Youth & Summer Camps — iHomestay Canada',
  description: CAMPS_DATA.subtitle,
};

export default function CampsPage() {
  return <EditorialServiceView data={CAMPS_DATA} />;
}
