'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ArchitecturalHero from './ArchitecturalHero';
import { Icon } from './Icons';
import ServiceActionsBand from './ServiceActionsBand';
import SiteShell, { RollLink } from './SiteShell';
import { SERVICES_NAV } from '@/data/navigationData';

const DEFAULT_SERVICE_STEPS = [
  {
    num: '01',
    icon: 'graduation',
    title: 'Submit Your Request',
    desc: 'Share your city, dates, school or group size, and room or meal preferences online in minutes.',
  },
  {
    num: '02',
    icon: 'host-home',
    title: 'Curated Placement & Match',
    desc: 'Our Toronto coordinators verify availability and send you inspected accommodation details to review.',
  },
  {
    num: '03',
    icon: 'shield',
    title: 'Confirm & Pay in CAD',
    desc: 'Lock in your stay securely in Canadian Dollars via card (Stripe PCI), Interac e-Transfer, or wire.',
  },
  {
    num: '04',
    icon: 'plane',
    title: 'Arrival & 24/7 Support',
    desc: 'Optional airport pickup at YYZ, YUL, or YVR and continuous local support throughout your stay.',
  },
];

const DEFAULT_INCLUDES = [
  'Inspected & verified Canadian accommodation matching your selected program',
  'Furnished private or shared room with bed, study desk, closet & linens',
  'High-speed Wi-Fi, utilities, heating/cooling & weekly laundry access',
  '24/7 bilingual student support (EN / ES / FR / PT) & safety-net relocation',
];

const DEFAULT_EXCLUDES = [
  'International flights, visa fees, and mandatory travel/medical insurance',
  'Public transit pass (TTC / STM / TransLink) and personal daily expenses',
  'Optional add-ons unless booked: airport transfers, special diets, or custodianship',
  'Security deposit or placement fee where applicable (listed transparently in CAD)',
];

export default function EditorialServiceView({
  data,
  extraSection = null,
  secondaryCta = { label: 'Make a Payment', href: '/payment' },
}) {
  const pathname = usePathname();
  const applyHref = data.applyHref?.replace(/^\/apply/, '/join-us/student') || '/join-us/student';
  const steps = data.steps || DEFAULT_SERVICE_STEPS;
  const includesList = data.includes || DEFAULT_INCLUDES;
  const excludesList = data.excludes || DEFAULT_EXCLUDES;

  return (
    <SiteShell>
      {/* 1. Full-Bleed Architectural Hero */}
      <ArchitecturalHero
        line1={data.heroLine1}
        line2={data.heroLine2}
        description={data.subtitle}
        image={data.heroImg}
        imageAlt={`${data.title} — iHomestay Canada`}
        watermark={data.watermark}
        primaryCta={{ label: `Apply for ${data.title}`, href: applyHref }}
        secondaryCta={secondaryCta}
      />

      {/* 2. Unified 7-Service Switcher Bar */}
      <section className="ts-svc-nav-bar" aria-label="All iHomestay Services">
        <div className="ts-svc-nav-track">
          {SERVICES_NAV.map((svc) => {
            const isCurrent = pathname === svc.href;
            return (
              <Link
                key={svc.href}
                href={svc.href}
                className={`ts-svc-nav-pill ${isCurrent ? 'is-current' : ''}`}
                aria-current={isCurrent ? 'page' : undefined}
              >
                <span className={`ts-join-ico ts-svc-nav-ico ${svc.tone}`}>
                  <Icon name={svc.icon} size={15} />
                </span>
                <span>{svc.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Visual Diptych + Numbered Benefits Split */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img src={data.diptychImgs[0]} alt={data.title} className="active" loading="lazy" />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img src={data.diptychImgs[1]} alt={`${data.title} in Canada`} className="active" loading="lazy" />
            </div>
          </div>

          <div className="ts-ed-split-copy">
            <h2 className="ts-logi-heading">{data.benefitsTitle}</h2>
            <p className="ts-logi-lead">{data.benefitsLead}</p>
            <div className="ts-ed-hairline-list">
              {data.benefits.map((b) => (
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

      {/* 3B. Transparent What's Included vs What's Not Included */}
      <section className="ts-section ts-bg-white">
        <div className="ts-vet-wrap">
          <div className="ts-vet-head">
            <div>
              <h2 className="ts-logi-heading">Transparent details — what’s included &amp; excluded</h2>
              <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                Clear expectations before you apply, with zero hidden fees in Canadian Dollars (CAD).
              </p>
            </div>
          </div>

          <div className="ts-inc-grid">
            <div className="ts-inc-card is-included">
              <div className="ts-inc-head">
                <span className="ts-inc-badge is-yes" aria-hidden="true">✓</span>
                <h3>Included in {data.title}</h3>
              </div>
              <ul>
                {includesList.map((item) => (
                  <li key={item}>
                    <span className="ts-inc-mark is-yes" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ts-inc-card is-excluded">
              <div className="ts-inc-head">
                <span className="ts-inc-badge is-no" aria-hidden="true">−</span>
                <h3>Not Included / Optional Extras</h3>
              </div>
              <ul>
                {excludesList.map((item) => (
                  <li key={item}>
                    <span className="ts-inc-mark is-no" aria-hidden="true">−</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Optional Service-Specific Module (Rates / Calculator / Landlord-Tenant) */}
      {extraSection}

      {/* 5. Solid Light Purple Step-by-Step Cards with Bottom-Right Watermark Icons */}
      <section className="ts-section ts-process-lilac">
        <div className="ts-vet-wrap">
          <div className="ts-vet-head">
            <div>
              <h2 className="ts-logi-heading">How {data.title} works — step by step</h2>
              <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                Clear, guided coordination from your initial inquiry to arrival and ongoing support in Canada.
              </p>
            </div>
            <Link href={applyHref} className="ts-process-head-cta">
              Apply for {data.title} →
            </Link>
          </div>

          <div className="ts-step-cards-grid">
            {steps.map((step) => (
              <article key={step.num} className="ts-step-card">
                <div className="ts-step-card-bg-ico" aria-hidden="true">
                  <Icon name={step.icon} size={108} />
                </div>
                <div className="ts-step-card-top">
                  <span className="ts-step-card-num tabular">{step.num}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="ts-cad-callout">
            <div className="ts-cad-bg-ico" aria-hidden="true">
              <Icon name="shield" size={120} />
            </div>
            <div className="ts-cad-copy">
              <strong>Pay securely in Canadian Dollars (CAD)</strong>
              <p>
                Settle registration fees, {data.title.toLowerCase()} balances, or airport transfers directly via Stripe PCI card checkout, Interac e-Transfer, or wire invoice.
              </p>
            </div>
            <Link href="/payment" className="ts-cad-cta">
              Make a Payment →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Borderless Editorial 3-Column Gallery — White with Soft Black Blur Accents */}
      <section className="ts-section ts-bg-white-blur">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">{data.galleryTitle}</h2>
          <RollLink label="Get Started" href={applyHref} dark />
        </div>

        <div className="ts-ed-cities">
          {data.gallery.slice(0, 3).map((g, idx) => (
            <Link key={g.src} href={applyHref} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={g.src} alt={g.caption} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">{data.title} · Canada</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 19 }}>{g.caption}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Become a Host & Make a Payment Inside Every Service */}
      <ServiceActionsBand serviceName={data.title} />
    </SiteShell>
  );
}
