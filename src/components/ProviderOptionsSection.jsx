'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icons';

const PROVIDER_OPTIONS = [
  {
    key: 'host-family',
    label: 'Host Family',
    icon: 'host-home',
    summary: 'Welcome an international student into a private bedroom in your Canadian home with optional meal plans and reliable CAD payouts every 4 weeks.',
    payout: 'Paid every 4 weeks in CAD · Extra pay for special diets, under-16 & extra nights',
    requirements: ['Private furnished bedroom with desk & Wi-Fi', 'Home inspection with photos', 'Police check for every adult in the home'],
  },
  {
    key: 'residence-provider',
    label: 'Residence Provider',
    icon: 'residence',
    summary: 'Partner with iHomestay to fill student residence suites and shared dorm blocks near Toronto, Montreal, and Vancouver campuses.',
    payout: 'Consolidated CAD occupancy payouts · Year-round & summer intake demand',
    requirements: ['Licensed student residence or multi-unit building', 'Furnished rooms & Wi-Fi included', 'Dedicated check-in & maintenance protocol'],
  },
  {
    key: 'full-basement',
    label: 'Full Basement Rental',
    icon: 'home',
    summary: 'Rent your legal, self-contained furnished basement suite to vetted international students, couples, or young professionals.',
    payout: 'Predictable monthly CAD rental income · Screened international tenants',
    requirements: ['Legal separate entrance & egress window', 'Private kitchen, bathroom & laundry access', 'Furnished & move-in ready'],
  },
  {
    key: 'apartment-rental',
    label: 'Apartment Rental',
    icon: 'key',
    summary: 'List your furnished condo or apartment through our Leasing Program with clear Canadian lease agreements and tenant coordination.',
    payout: 'Fixed monthly CAD lease payments · End-to-end tenant management',
    requirements: ['Furnished studio, 1BR, or 2BR unit near transit', 'Utilities & high-speed internet ready', 'Standard Ontario/QC/BC lease compliance'],
  },
  {
    key: 'accommodation-agency',
    label: 'Accommodation Agency',
    icon: 'agency',
    summary: 'Collaborate as a Canadian accommodation operator to co-manage seasonal overflow, regional cities, or specialized student cohorts.',
    payout: 'Co-brokered CAD agreements · Shared iHomeHub visibility',
    requirements: ['Active Canadian housing network', 'Aligned host vetting & safety standards', 'Dedicated local coordinator'],
  },
  {
    key: 'relocation-company',
    label: 'Relocation Company',
    icon: 'plane',
    summary: 'Offer temporary or mid-term Canadian housing and arrival support for relocating executives, families, and graduate students.',
    payout: 'B2B corporate CAD invoicing · Priority placement access',
    requirements: ['Registered relocation or mobility service', 'Clear service-level timelines', 'Direct operations contact'],
  },
  {
    key: 'newcomer-services',
    label: 'Newcomer Services',
    icon: 'globe',
    summary: 'Connect newly arrived students and families with settlement support, banking, SIM cards, transit orientation, and airport reception.',
    payout: 'Partner referral & bundled service agreements in CAD',
    requirements: ['Verified Canadian newcomer/settlement provider', 'Multilingual client support', 'Transparent service pricing'],
  },
];

const HOST_EXTRA_DETAILS = [
  {
    num: '01',
    icon: 'school',
    title: 'Who You Will Host',
    desc: 'Students attending ILAC, ILSC, Tamwood, EC, University of Toronto, York, Seneca, McGill, UBC, and Canadian high schools — from Mexico, Brazil, Colombia, Japan, South Korea, France, Spain, Germany, and Italy.',
  },
  {
    num: '02',
    icon: 'check',
    title: 'How & When We Pay',
    desc: 'Guaranteed CAD payouts every 4 weeks via Direct Deposit or Interac e-Transfer — plus automatic extra pay for special diets (+$45/wk), students 15 or under (+$35/wk), and prorated extra nights.',
  },
  {
    num: '03',
    icon: 'heart',
    title: 'Host Referral Bonus',
    desc: 'Know a welcoming family in Toronto, Montreal, or Vancouver? Refer them to iHomestay Canada and receive a CAD referral bonus once their first student completes their initial stay.',
  },
  {
    num: '04',
    icon: 'laptop',
    title: 'Keep Your iHomeHub Profile Updated',
    desc: 'Keeping your bedroom photos, availability dates, and police background checks up to date in iHomeHub places your home first in line for fast year-round student matches.',
  },
];

export default function ProviderOptionsSection() {
  const [selectedKey, setSelectedKey] = useState('host-family');
  const active = PROVIDER_OPTIONS.find((p) => p.key === selectedKey) || PROVIDER_OPTIONS[0];

  return (
    <section id="provider-options" className="ts-section ts-bg-white">
      <div className="ts-vet-wrap">
        <div className="ts-vet-head">
          <div>
            <h2 className="ts-logi-heading">Become a Provider — 7 ways to partner with iHomestay</h2>
            <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
              Choose the option that matches your home, property, or Canadian service to see how it works and what is required.
            </p>
          </div>
          <Link href="#join-form" className="ts-process-head-cta">
            Apply as {active.label} →
          </Link>
        </div>

        {/* 7 Interactive Provider Option Pills */}
        <div className="ts-prov-tabs" role="tablist" aria-label="Provider categories">
          {PROVIDER_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              role="tab"
              aria-selected={selectedKey === opt.key}
              className={`ts-prov-tab ${selectedKey === opt.key ? 'is-active' : ''}`}
              onClick={() => setSelectedKey(opt.key)}
            >
              <Icon name={opt.icon} size={16} />
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Selected Provider Details Card */}
        <div className="ts-prov-panel" key={active.key}>
          <div className="ts-prov-panel-main">
            <span className="ts-step-card-num">Selected Provider Path</span>
            <h3>{active.label}</h3>
            <p>{active.summary}</p>
            <div className="ts-prov-payout">
              <strong>Payouts &amp; Terms:</strong> {active.payout}
            </div>
          </div>

          <div className="ts-prov-panel-reqs">
            <h4>Key Requirements</h4>
            <ul>
              {active.requirements.map((req) => (
                <li key={req}>
                  <span className="ts-inc-mark is-yes" aria-hidden="true">✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
            <Link href="#join-form" className="ts-cad-cta" style={{ marginTop: 14 }}>
              Continue to {active.label} Form →
            </Link>
          </div>
        </div>

        {/* Full Host Family Transparency Grid (Brief Section 3) */}
        <div className="ts-step-cards-grid" style={{ marginTop: 28 }}>
          {HOST_EXTRA_DETAILS.map((card) => (
            <article key={card.num} className="ts-step-card">
              <div className="ts-step-card-bg-ico" aria-hidden="true">
                <Icon name={card.icon} size={104} />
              </div>
              <div className="ts-step-card-top">
                <span className="ts-step-card-num tabular">{card.num}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
