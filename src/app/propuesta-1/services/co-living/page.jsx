import Link from 'next/link';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { COLIVING_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Co-Living — iHomestay Canada (Propuesta 1)',
  description:
    'Furnished, safe, and flexible co-living residences in Canada with all-inclusive utilities, prime locations, and housekeeping.',
};

const BASE = '/propuesta-1';

const COLIVING_ORBS = [
  { src: '/images/ihomestay/brand/brand-coliving-students.jpg', alt: 'Furnished Co-Living residence' },
  { src: '/images/ihomestay/brand/brand-checkin-door.jpg', alt: 'Seamless check-in' },
  { src: '/images/ihomestay/brand/brand-arrival-living.jpg', alt: 'Modern living room' },
  { src: '/images/ihomestay/real/montreal-4.jpg', alt: 'Montreal residence neighborhood' },
  { src: '/images/ihomestay/real/toronto-4.jpg', alt: 'Toronto transit access' },
  { src: '/images/ihomestay/real/vancouver-7.jpg', alt: 'Vancouver student housing' },
];

export default function ProposalOneCoLivingPage() {
  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Co-Living residences"
        line2="designed for flexibility."
        description={COLIVING_DATA.subtitle}
        orbs={COLIVING_ORBS}
        primaryCta={{ label: 'Apply for Co-Living', href: `${BASE}/apply?program=coliving` }}
        secondaryCta={{ label: 'Make a Payment →', href: `${BASE}/payment` }}
      />

      {/* Arch + Capsule Diptych + Hairline Benefits */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img src="/images/ihomestay/brand/brand-coliving-students.jpg" alt="Furnished Co-Living residence" className="active" />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img src="/images/ihomestay/brand/brand-checkin-door.jpg" alt="Seamless Co-Living check-in" className="active" />
            </div>
          </div>

          <div className="ts-ed-split-copy">
            <h2 className="ts-logi-heading">Why choose our accommodation?</h2>
            <p className="ts-logi-lead">
              Designed for international students, professionals on the move, and new residents seeking independence without setup friction.
            </p>
            <div className="ts-ed-hairline-list">
              {COLIVING_DATA.benefits.map((b) => (
                <div key={b.title} className="ts-ed-hairline-item">
                  <span className="ts-ed-city-num tabular">{b.num}</span>
                  <div>
                    <strong>{b.title}</strong>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Editorial Residences Showcase */}
      <section className="ts-section ts-bg-lilac">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">Find the perfect place for your stay in Canada</h2>
          <Link href={`${BASE}/apply?program=coliving`} className="sp-btn-dark">
            Apply for Accommodation →
          </Link>
        </div>

        <div className="ts-ed-cities">
          {COLIVING_DATA.gallery.map((g, idx) => (
            <Link key={g.src} href={`${BASE}/apply?program=coliving`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={g.src} alt={g.caption} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">Co-Living · All-Inclusive</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 19 }}>{g.caption}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </ProposalOneShell>
  );
}
