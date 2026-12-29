import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

export const metadata = {
  title: 'Privacy & Legal — iHomestay Canada (Propuesta 1)',
  description:
    'Privacy Policy (PIPEDA & CASL), Terms & Conditions, Cancellation & Refund Policy, Student Code of Conduct, and Cookie Policy.',
};

const LEGAL_SECTIONS = [
  {
    num: '01',
    title: 'Privacy Policy (PIPEDA & CASL)',
    body: 'iHomestay Canada collects and processes personal information strictly in accordance with Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and Anti-Spam Legislation (CASL). Student, host family, and partner data is used solely to coordinate accommodation placements, safety verifications, and billing.',
  },
  {
    num: '02',
    title: 'Terms & Conditions',
    body: 'All placements, Co-Living residences, Leasing agreements, and airport transfers are confirmed upon receipt of required registration documentation and applicable CAD fees. Rates are published in Canadian Dollars (CAD) and subject to official seasonal schedules.',
  },
  {
    num: '03',
    title: 'Cancellation & Refund Policy',
    body: 'Cancellation requests must be submitted in writing to info@ihomestay.ca. Registration and placement fees are non-refundable once host family matching has commenced. Notice periods and pro-rated accommodation refunds follow the written confirmation issued at booking.',
  },
  {
    num: '04',
    title: 'Student Code of Conduct',
    body: 'Students and host families commit to mutual respect, clear communication, house safety standards, and Canadian local laws. iHomestay Canada provides 24/7 mediation and emergency support throughout every stay.',
  },
  {
    num: '05',
    title: 'Cookie Policy',
    body: 'This website uses essential cookies to support navigation, language preferences, and embedded official registration and PCI-DSS payment portals. No personal payment card data is stored on iHomestay Canada servers.',
  },
];

export default function ProposalOneLegalPage() {
  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Privacy &"
        line2="Legal Policies."
        description={`Official compliance, privacy (PIPEDA / CASL), and accommodation terms for ${SITE_CONTACT.brand}.`}
        primaryCta={{ label: 'Contact Legal Support', href: '/propuesta-1/contact' }}
      />

      <section className="ts-section ts-bg-stone">
        <div style={{ maxWidth: 920, margin: '0 auto' }}>
          <div className="ts-ed-hairline-list">
            {LEGAL_SECTIONS.map((s) => (
              <div key={s.num} className="ts-ed-hairline-item" style={{ padding: '22px 0' }}>
                <span className="ts-ed-city-num tabular">{s.num}</span>
                <div>
                  <strong style={{ fontSize: 18 }}>{s.title}</strong>
                  <p style={{ marginTop: 6, lineHeight: 1.7 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
