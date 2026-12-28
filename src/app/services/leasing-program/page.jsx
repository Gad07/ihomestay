import Link from 'next/link';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { LEASING_DATA } from '@/data/ihomestayData';

export const metadata = {
  title: 'Leasing Program — iHomestay Canada',
  description:
    'Hassle-free leasing program in Canada for executives, new residents, students, and landlords with transparent contracts and ongoing support.',
};

export default function LeasingProgramPage() {
  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Hassle-free leasing"
        line2="with clear contracts."
        description={LEASING_DATA.subtitle}
        image={LEASING_DATA.heroImg}
        imageAlt="iHomestay Leasing Program Canada"
        watermark="LEASING"
        primaryCta={{ label: 'Request Leasing Info', href: '/apply?program=leasing' }}
        secondaryCta={{ label: 'About iHomestay', href: '/about' }}
      />

      {/* 3 Pillars as Borderless Editorial Photo Columns (Same Pattern as Home Destinations) */}
      <section className="ts-section ts-bg-white">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">We are here to handle everything for you</h2>
          <p className="ts-dest-sub-clean">
            We ensure a stress-free experience from start to finish, so you can focus on what matters most.
          </p>
        </div>

        <div className="ts-ed-cities">
          {LEASING_DATA.pillars.map((p, idx) => (
            <Link key={p.title} href="/apply?program=leasing" className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={LEASING_DATA.gallery[idx]?.src} alt={p.title} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">{p.num}</span>
                <span className="ts-ed-city-transit">Leasing · Canada</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 21 }}>{p.title}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
              <p className="ts-ed-city-sub">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Benefits: For Landlords vs For Tenants (Soft Lavender Band) */}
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

      {/* Arch + Pill Feature Closing on Warm Limestone */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img src={LEASING_DATA.gallery[3].src} alt="Inspected Canadian property" className="active" />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img src={LEASING_DATA.gallery[0].src} alt="Move-in ready interior" className="active" />
            </div>
          </div>
          <div className="ts-ed-split-copy">
            <h2 className="ts-logi-heading">Transparent leasing across Canada</h2>
            <p className="ts-logi-lead">
              Whether you are a landlord seeking fixed monthly income or a student or executive relocating to Toronto, our team coordinates every detail from inspection to move-in.
            </p>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
              <RollLink label="Request Leasing Info" href="/apply?program=leasing" dark />
              <Link href="/payment" className="ts-logi-cta">
                Make a Payment →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
