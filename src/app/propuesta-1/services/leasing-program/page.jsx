import Link from 'next/link';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { LEASING_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Leasing Program — iHomestay Canada (Propuesta 1)',
  description:
    'High-quality housing options for executives, new residents, and students. Hassle-free leasing with clear contracts and ongoing support.',
};

const BASE = '/propuesta-1';

const LEASING_ORBS = [
  { src: '/images/ihomestay/brand/brand-checkin-door.jpg', alt: 'Leasing move-in' },
  { src: '/images/ihomestay/brand/brand-arrival-living.jpg', alt: 'Modern Canadian apartment' },
  { src: '/images/ihomestay/leasing-01.jpg', alt: 'Furnished living room' },
  { src: '/images/ihomestay/leasing-02.jpg', alt: 'Executive suite' },
  { src: '/images/ihomestay/real/vancouver-6.jpg', alt: 'Vancouver residential buildings' },
  { src: '/images/ihomestay/real/toronto-4.jpg', alt: 'Toronto skyline' },
];

export default function ProposalOneLeasingPage() {
  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Leasing Program"
        line2="in Canada."
        description={LEASING_DATA.subtitle}
        orbs={LEASING_ORBS}
        primaryCta={{ label: 'Request Leasing Options', href: `${BASE}/apply?program=leasing` }}
        secondaryCta={{ label: 'Contact Toronto Office →', href: `${BASE}/contact` }}
      />

      {/* 3 Pillars Editorial Photo Columns */}
      <section className="ts-section ts-bg-white">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">Three pillars of stress-free leasing</h2>
          <p className="ts-dest-sub-clean">
            Transparent Canadian contracts, vetted properties near transit, and full support from onboarding to move-out.
          </p>
        </div>

        <div className="ts-ed-cities">
          {LEASING_DATA.pillars.map((p, idx) => (
            <Link key={p.title} href={`${BASE}/apply?program=leasing`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={LEASING_DATA.gallery[idx]?.src || '/images/ihomestay/leasing-01.jpg'} alt={p.title} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">{p.num}</span>
                <span className="ts-ed-city-transit">Leasing · Canada</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 20 }}>{p.title}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
              <p className="ts-ed-city-sub">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Landlords vs Tenants on Soft Lavender */}
      <section className="ts-dark ts-pricing-band">
        <div className="ts-pricing-wrap">
          <div className="ts-pricing-head-center">
            <h2>Built for Landlords &amp; Tenants</h2>
          </div>

          <div className="ts-pricing-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            <article className="ts-plan-card">
              <div className="ts-plan-top">
                <div>
                  <h3>For Landlords</h3>
                  <span className="ts-plan-sub">Guaranteed monthly income &amp; property care</span>
                </div>
              </div>
              <ul className="ts-plan-perks">
                {LEASING_DATA.forLandlords.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href={`${BASE}/contact`} className="ts-plan-btn">
                List Your Property →
              </Link>
            </article>

            <article className="ts-plan-card is-featured">
              <div className="ts-plan-top">
                <div>
                  <h3>For Tenants</h3>
                  <span className="ts-plan-sub">Executives, new residents &amp; students</span>
                </div>
                <span className="ts-plan-badge">Move-in Ready</span>
              </div>
              <ul className="ts-plan-perks">
                {LEASING_DATA.forTenants.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href={`${BASE}/apply?program=leasing`} className="ts-plan-btn is-primary">
                Apply for Leasing →
              </Link>
            </article>
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
