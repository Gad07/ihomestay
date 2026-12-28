import Link from 'next/link';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { COLIVING_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Co-Living — iHomestay Canada',
  description:
    'Furnished, safe, and flexible co-living residences in Canada with all-inclusive utilities, prime locations, and housekeeping.',
};

export default function CoLivingPage() {
  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Co-Living residences"
        line2="designed for flexibility."
        description={COLIVING_DATA.subtitle}
        image={COLIVING_DATA.gallery[0].src}
        imageAlt="iHomestay Co-Living Residence"
        watermark="CO-LIVING"
        primaryCta={{ label: 'Apply for Co-Living', href: '/apply?program=coliving' }}
        secondaryCta={{ label: 'Make a Payment', href: '/payment' }}
      />

      {/* Arch + Vertical Capsule Diptych + Hairline Benefits (Same Signature Pattern as Home) */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img
                src="/images/ihomestay/brand/brand-coliving-students.jpg"
                alt="Furnished Co-Living residence"
                className="active"
              />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img
                src="/images/ihomestay/brand/brand-checkin-door.jpg"
                alt="Seamless Co-Living check-in"
                className="active"
              />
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

      {/* Borderless Editorial Residences Showcase on Soft Lilac */}
      <section className="ts-section ts-bg-lilac">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">Find the perfect place for your stay in Canada</h2>
          <RollLink label="Apply for Accommodation" href="/apply?program=coliving" dark />
        </div>

        <div className="ts-ed-cities">
          {COLIVING_DATA.gallery.map((g, idx) => (
            <Link key={g.src} href="/apply?program=coliving" className="ts-ed-city">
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
    </SiteShell>
  );
}
