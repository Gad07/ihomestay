import Link from 'next/link';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell from '@/components/SiteShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

export const metadata = {
  title: 'Privacy & Legal — iHomestay Canada',
  description:
    'Privacy Policy (PIPEDA), Terms of Service, Cancellation & Refund Policy, Student Code of Conduct, and Cookie Policy for iHomestay Canada.',
};

const LEGAL_SECTIONS = [
  {
    num: '01',
    id: 'privacy',
    title: 'Privacy Policy (PIPEDA & CASL)',
    body: 'iHomestay Inc. collects and processes personal information strictly to coordinate homestay, co-living, leasing, and transport placements in Canada in compliance with Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and anti-spam legislation (CASL). Payment card data is processed directly by PCI-DSS compliant processors (Stripe) and is never stored on iHomestay servers.',
  },
  {
    num: '02',
    id: 'terms',
    title: 'Terms & Conditions',
    body: 'Accommodation placements are confirmed upon receipt of the registration fee and agreed accommodation fees in Canadian Dollars (CAD). Full host family profiles, house rules, and arrival instructions are issued prior to travel.',
  },
  {
    num: '03',
    id: 'cancellation',
    title: 'Cancellation & Refund Policy',
    body: 'Cancellation requests must be submitted in writing to info@ihomestay.ca. Registration and placement fees are non-refundable once host family matching has commenced. Accommodation fee refunds follow the notice window specified in your booking confirmation or partner agreement.',
  },
  {
    num: '04',
    id: 'conduct',
    title: 'Student Code of Conduct',
    body: 'Students are expected to respect their host family’s household rules, maintain clean private and shared spaces, communicate schedule changes promptly, and uphold mutual cultural respect throughout their stay in Canada.',
  },
  {
    num: '05',
    id: 'cookies',
    title: 'Cookie Policy',
    body: 'We use essential cookies to keep navigation, forms, and language preferences working smoothly, alongside privacy-respecting analytics to improve site speed and student experience.',
  },
];

export default function LegalPage() {
  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Privacy, terms &"
        line2="student code of conduct."
        description="Transparent policies governing privacy (PIPEDA), bookings, cancellations, and respectful homestay living across Canada."
        image="/images/ihomestay/banco/suburban-home-arrival.jpg"
        imageAlt="iHomestay Canada — Legal & Privacy"
        watermark="LEGAL"
        primaryCta={{ label: 'Read Policies', href: '#policies' }}
        secondaryCta={{ label: 'Contact Us', href: '/contact' }}
      />

      <section id="policies" className="ts-section ts-bg-white">
        <div className="ts-ed-hairline-list" style={{ maxWidth: 920, margin: '0 auto' }}>
          {LEGAL_SECTIONS.map((s) => (
            <article key={s.id} id={s.id} className="ts-ed-hairline-item" style={{ padding: '26px 0' }}>
              <span className="ts-ed-city-num tabular">{s.num}</span>
              <div>
                <strong style={{ fontSize: 19, marginBottom: 8 }}>{s.title}</strong>
                <p style={{ fontSize: 14.5, lineHeight: 1.7 }}>{s.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div style={{ maxWidth: 920, margin: '32px auto 0', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontSize: 13, color: '#6B6359' }}>
          <span>iHomestay Inc. · {SITE_CONTACT.address}</span>
          <Link href="/contact" className="ts-logi-cta">Questions? Contact our team →</Link>
        </div>
      </section>
    </SiteShell>
  );
}
