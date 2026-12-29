import EditorialServiceView from '@/components/EditorialServiceView';
import { GROUP_SUPPORT_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Group Support (10–500+) — iHomestay Canada',
  description: GROUP_SUPPORT_DATA.subtitle,
};

export default function GroupSupportPage() {
  return <EditorialServiceView data={GROUP_SUPPORT_DATA} />;
}
