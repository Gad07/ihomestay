import EditorialServiceView from '@/components/EditorialServiceView';
import { LEASING_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Leasing Program — iHomestay Canada',
  description:
    'Hassle-free leasing program in Canada for executives, new residents, students, and landlords with transparent contracts and ongoing support.',
};

const LEASING_VIEW_DATA = {
  title: 'Leasing Program',
  heroLine1: 'Hassle-free leasing',
  heroLine2: 'with clear contracts.',
  subtitle: LEASING_DATA.subtitle,
  heroImg: LEASING_DATA.heroImg,
  watermark: 'LEASING',
  applyHref: '/join-us/student?program=leasing',
  diptychImgs: [
    LEASING_DATA.gallery[3].src,
    LEASING_DATA.gallery[0].src,
  ],
  benefitsTitle: 'Transparent leasing across Canada',
  benefitsLead:
    'Whether you are a landlord seeking fixed monthly income or a student or executive relocating to Toronto, our team coordinates every detail from inspection to move-in.',
  benefits: LEASING_DATA.pillars,
  galleryTitle: 'Move-in ready properties managed end-to-end',
  gallery: LEASING_DATA.gallery,
};

export default function LeasingProgramPage() {
  const landlordTenantSection = (
    <section className="ts-dark">
      <div className="ts-dark-inner" style={{ alignItems: 'start' }}>
        <div className="ts-est">
          <div className="ts-est-head">
            <span>Benefits</span>
            <span>For Landlords</span>
          </div>
          <div className="ts-list">
            {LEASING_DATA.forLandlords.map((item, idx) => (
              <div key={item} className="ts-list-row" style={{ gap: 18 }}>
                <span className="tabular" style={{ color: '#7C7469' }}>0{idx + 1}</span>
                <span style={{ textAlign: 'right' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ts-est">
          <div className="ts-est-head">
            <span>Benefits</span>
            <span>For Tenants</span>
          </div>
          <div className="ts-list">
            {LEASING_DATA.forTenants.map((item, idx) => (
              <div key={item} className="ts-list-row" style={{ gap: 18 }}>
                <span className="tabular" style={{ color: '#7C7469' }}>0{idx + 1}</span>
                <span style={{ textAlign: 'right' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  return <EditorialServiceView data={LEASING_VIEW_DATA} extraSection={landlordTenantSection} />;
}
