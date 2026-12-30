'use client';

import Link from 'next/link';
import { useState } from 'react';
import EditorialServiceView from '@/components/EditorialServiceView';
import HomestayRateTable from '@/components/HomestayRateTable';
import { RollLink } from '@/components/SiteShell';
import StudentCostCalculator from '@/components/StudentCostCalculator';
import { HOMESTAY_DATA } from '@/data/ihomestayData';

const HOMESTAY_VIEW_DATA = {
  title: 'Homestay',
  heroLine1: 'Homestay accommodation',
  heroLine2: 'that feels like home.',
  subtitle: HOMESTAY_DATA.subtitle,
  heroImg: HOMESTAY_DATA.heroImg,
  watermark: 'HOMESTAY',
  applyHref: '/join-us/student?program=homestay',
  diptychImgs: [
    '/images/ihomestay/banco/host-family-driveway.jpg',
    '/images/ihomestay/banco/student-home-flag.jpg',
  ],
  benefitsTitle: 'Discover the benefits of Homestay',
  benefitsLead:
    'Every Canadian host home is inspected in person and matched to your academic routine, dietary preferences, and lifestyle.',
  benefits: HOMESTAY_DATA.benefits.slice(0, 4),
  galleryTitle: 'We provide the best Canadian homestay experience',
  gallery: HOMESTAY_DATA.gallery,
};

export default function HomestayPage() {
  const [season, setSeason] = useState('lowSeason');
  const activeRates = HOMESTAY_DATA.rates[season];

  const rateCardSection = (
    <section id="rates" className="ts-dark">
      <div className="ts-dark-stack">
        <div className="ts-rate-head">
          <div>
            <h2>Homestay Prices — Toronto &amp; Montreal</h2>
            <p style={{ marginBottom: 0 }}>{HOMESTAY_DATA.rateCardNote}</p>
          </div>
          <div className="ts-rate-tabs" role="tablist" aria-label="Season">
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

        <HomestayRateTable rows={activeRates.rows} />

        <div className="ts-rate-table-wrap" style={{ marginTop: 22 }}>
          <table className="ts-rate-table">
            <thead>
              <tr>
                <th>Additional Service / Fee</th>
                <th>Applies To</th>
                <th>Rate (CAD)</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Placement / Registration Fee</strong></td>
                <td>All new bookings</td>
                <td className="tabular"><strong>$250 CAD</strong></td>
                <td>One-time non-refundable matching &amp; inspection fee</td>
              </tr>
              <tr>
                <td><strong>Urgent Placement Fee</strong></td>
                <td>Less than 14 days notice</td>
                <td className="tabular"><strong>$100 CAD</strong></td>
                <td>Priority host matching &amp; express confirmation</td>
              </tr>
              <tr>
                <td><strong>Airport Pickup / Drop-Off (One-Way)</strong></td>
                <td>YYZ · YUL · YVR</td>
                <td className="tabular"><strong>$145 CAD</strong></td>
                <td>Round-trip available ($260 CAD) · Meet &amp; greet</td>
              </tr>
              <tr>
                <td><strong>Custodianship Letter (Under 18)</strong></td>
                <td>Minors &amp; high school</td>
                <td className="tabular"><strong>On Request</strong></td>
                <td>Notarized Canadian custodianship documentation</td>
              </tr>
              <tr>
                <td><strong>Special Diet Supplement</strong></td>
                <td>Halal · Gluten-Free · Vegan</td>
                <td className="tabular"><strong>+$45 / week</strong></td>
                <td>Tailored grocery &amp; meal preparation with host</td>
              </tr>
              <tr>
                <td><strong>Under-16 Supervision Supplement</strong></td>
                <td>Junior &amp; camp students</td>
                <td className="tabular"><strong>+$35 / week</strong></td>
                <td>Enhanced check-ins &amp; daily attendance support</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="ts-rate-foot">
          <span>All rates in Canadian Dollars (CAD). Need a custom group quote?</span>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            <RollLink label="Apply for Homestay" href="/join-us/student?program=homestay" />
            <Link href="/payment" className="ts-link-light">
              Make a Payment →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <EditorialServiceView
      data={HOMESTAY_VIEW_DATA}
      secondaryCta={{ label: 'Calculate Your Cost', href: '#cost-calculator' }}
      extraSection={
        <>
          <StudentCostCalculator />
          {rateCardSection}
        </>
      }
    />
  );
}
