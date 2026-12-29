'use client';

import Link from 'next/link';
import { useState } from 'react';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { HOMESTAY_DATA } from '@/data/ihomestayData';

const BASE = '/propuesta-1';

const HOMESTAY_ORBS = [
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Host family and students' },
  { src: '/images/ihomestay/brand/brand-living-room.jpg', alt: 'Canadian host family living room' },
  { src: '/images/ihomestay/brand/brand-porch-family.jpg', alt: 'Welcoming host mom' },
  { src: '/images/ihomestay/brand/brand-student-hoodie.jpg', alt: 'International student in Canada' },
  { src: '/images/ihomestay/real/toronto-5.jpg', alt: 'Toronto residential neighborhood' },
  { src: '/images/ihomestay/social/linkedin-01.jpg', alt: 'Family dinner table' },
];

export default function ProposalOneHomestayPage() {
  const [season, setSeason] = useState('lowSeason');
  const [activeBenefit, setActiveBenefit] = useState(0);
  const currentRates = HOMESTAY_DATA.rates[season];

  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Accommodation"
        line2="in Canada."
        description={HOMESTAY_DATA.subtitle}
        orbs={HOMESTAY_ORBS}
        primaryCta={{ label: 'Apply for Homestay', href: `${BASE}/apply?program=homestay` }}
        secondaryCta={{ label: 'View 2026–2027 Rates →', href: '#rates' }}
      />

      {/* Interactive 6-Benefit Split */}
      <section className="ts-section ts-bg-white ts-logi-section">
        <div className="ts-logi-grid">
          <div className="ts-logi-left">
            <h2 className="ts-logi-heading">What is included in your homestay</h2>
            <p className="ts-logi-lead">
              Every placement pairs a vetted Canadian household with continuous local support from our Toronto team.
            </p>

            <div className="ts-logi-tabs" role="tablist" aria-label="Homestay benefits">
              {HOMESTAY_DATA.benefits.map((b, idx) => {
                const isActive = activeBenefit === idx;
                return (
                  <button
                    key={b.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-logi-tab ts-logi-tab-compact ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveBenefit(idx)}
                    onClick={() => setActiveBenefit(idx)}
                  >
                    <span className="ts-logi-tab-num tabular">{b.num}</span>
                    <div className="ts-logi-tab-text">
                      <strong>{b.title}</strong>
                      <p>{b.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ts-logi-right">
            <div className="ts-logi-frame">
              {HOMESTAY_DATA.gallery.map((g, idx) => (
                <img
                  key={g.src}
                  src={g.src}
                  alt={g.caption}
                  className={activeBenefit % HOMESTAY_DATA.gallery.length === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-logi-caption">
              <p>{HOMESTAY_DATA.benefits[activeBenefit]?.desc}</p>
              <Link href={`${BASE}/apply?program=homestay`} className="ts-logi-cta">
                Apply now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Official 2026–2027 CAD Rate Card */}
      <section id="rates" className="ts-dark">
        <div className="ts-dark-stack">
          <div className="ts-rate-head">
            <div>
              <h2>Homestay Prices — Toronto &amp; Montreal</h2>
              <p style={{ marginBottom: 0 }}>{HOMESTAY_DATA.rateCardNote}</p>
            </div>
            <div className="ts-rate-tabs" role="tablist" aria-label="Select season">
              <button
                type="button"
                role="tab"
                aria-selected={season === 'lowSeason'}
                className={`ts-rate-tab ${season === 'lowSeason' ? 'is-active' : ''}`}
                onClick={() => setSeason('lowSeason')}
              >
                Low Season · Sep – Apr
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={season === 'highSeason'}
                className={`ts-rate-tab ${season === 'highSeason' ? 'is-active' : ''}`}
                onClick={() => setSeason('highSeason')}
              >
                High Season · May – Aug
              </button>
            </div>
          </div>

          <div className="ts-rate-table-wrap">
            <table className="ts-rate-table">
              <thead>
                <tr>
                  <th>Room Type</th>
                  <th>Meal Plan</th>
                  <th>Weekly</th>
                  <th>4 Weeks</th>
                  <th>Extra Day</th>
                </tr>
              </thead>
              <tbody>
                {currentRates.rows.map((row) => (
                  <tr key={`${row.room}-${row.meals}`}>
                    <td><strong>{row.room}</strong></td>
                    <td>{row.meals}</td>
                    <td className="tabular">{row.weekly} CAD</td>
                    <td className="tabular"><strong>{row.fourWeeks} CAD</strong></td>
                    <td className="tabular">{row.extraDay} CAD</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ts-pricing-foot">
            <span>Ready to reserve your Canadian host family?</span>
            <div className="ts-pricing-foot-links">
              <Link href={`${BASE}/apply?program=homestay`}>Apply Now →</Link>
              <Link href={`${BASE}/payment`}>Make a Payment →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Gallery */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">Inside Canadian homestay life</h2>
          <p className="ts-dest-sub-clean">Real moments shared by our international students and vetted host families.</p>
        </div>

        <div className="ts-ed-cities">
          {HOMESTAY_DATA.gallery.slice(0, 3).map((g, idx) => (
            <Link key={g.src} href={`${BASE}/apply?program=homestay`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={g.src} alt={g.caption} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">Homestay · Canada</span>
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
