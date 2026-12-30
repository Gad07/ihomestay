'use client';

import JoinUsPageView from '@/components/JoinUsPageView';

const SCHOOL_CONFIG = {
  roleKey: 'school',
  heroLine1: 'Homestay & group housing',
  heroLine2: 'for your school.',
  heroDesc:
    'Dedicated accommodation management for high schools, language schools, colleges, and summer camps across Toronto, Montreal, and Vancouver.',
  heroImg: '/images/ihomestay/banco/group-cohort-arrival.jpg',
  heroAlt: 'iHomestay Canada — Become a Partner School',
  watermark: 'SCHOOLS',
  primaryCta: { label: 'Register Your School', href: '#join-form' },
  secondaryCta: { label: 'iHomeHub Login', href: 'https://app.ihomehub.ca', external: true },
  diptychMain: {
    src: '/images/ihomestay/banco/student-airport-curb.jpg',
    alt: 'School cohorts and student groups across Canada',
  },
  diptychSub: {
    src: '/images/ihomestay/banco/student-glasses-pennant.jpg',
    alt: 'Airport reception for arriving school cohorts',
  },
  highlightsTitle: 'Built for schools, colleges & summer camps',
  highlightsLead:
    'Operate a complete, reliable homestay department without overhead — from vetted host matching near campus to airport reception and 24/7 student supervision.',
  highlights: [
    {
      num: '01',
      title: 'Campus-Proximate Host Families',
      desc: 'Every student is placed with an interviewed, background-checked Canadian host family with clear transit commutes to your campus.',
    },
    {
      num: '02',
      title: 'Cohorts & Summer Camps (10–500+)',
      desc: 'End-to-end accommodation, meal plans, and group scheduling for seasonal camps, high school terms, and university cohorts.',
    },
    {
      num: '03',
      title: 'Airport Reception & Excursions',
      desc: 'Coordinated YYZ, YUL, and YVR arrival pickups, daily school commutes, and curated cultural excursions managed locally.',
    },
    {
      num: '04',
      title: '24/7 Safety & iHomeHub Visibility',
      desc: 'Real-time student placement status, emergency escalation support, and transparent reporting for your admissions team.',
    },
  ],
  processHeading: 'How school & camp partnerships work — step by step',
  processSubheading: 'From cohort planning to campus-proximate placements, transfers, and consolidated CAD billing.',
  steps: [
    {
      num: '01',
      icon: 'school',
      tone: 'ts-ico-purple',
      title: 'Submit Your School Inquiry',
      desc: 'Share your intake dates, estimated student numbers, age group, and preferred Canadian cities.',
      meta: 'Online via API · Reply < 24h',
    },
    {
      num: '02',
      icon: 'sparkles',
      tone: 'ts-ico-pink',
      title: 'Tailored CAD Proposal',
      desc: 'Receive institutional net CAD pricing, high-school/camp meal options, and airport transfer schedules.',
      meta: 'Custom volume & group tiers',
    },
    {
      num: '03',
      icon: 'laptop',
      tone: 'ts-ico-navy',
      title: 'Host Allocation & iHomeHub',
      desc: 'We assign inspected host families clustered near your campus and activate your school portal.',
      meta: 'Live status & student rosters',
    },
    {
      num: '04',
      icon: 'plane',
      tone: 'ts-ico-sky',
      title: 'Arrival & 24/7 Campus Support',
      desc: 'Airport meet-and-greet, custodianship coordination, and dedicated bilingual escalation support.',
      meta: 'Same-day safety-net guarantee',
    },
  ],
  paymentNote: {
    title: 'Institutional Invoicing & Group Payments in CAD',
    desc: 'Schools and camp operators receive consolidated CAD invoices payable by wire transfer, Interac e-Transfer, or institutional card—with flexible deposit schedules for large cohorts.',
    href: '#join-form',
    linkLabel: 'Request School Proposal →',
  },
  faqs: [
    {
      q: 'Can you handle groups of 10 to 500+ students arriving on the same day?',
      a: 'Yes. We coordinate private coaches, airport reception staff at YYZ, YUL, and YVR, and pre-assigned host family pickup points for large summer camps and high school cohorts.',
    },
    {
      q: 'How are host families vetted for under-18 students?',
      a: 'Every adult in the household completes a criminal record check, in-home room inspection with photos, and personal interview before hosting minors.',
    },
    {
      q: 'Do you offer custodianship letters for high school students?',
      a: 'Yes. Notarized Canadian custodianship documentation and under-16 supervision supplements are available on request.',
    },
  ],
  ctaLabel: 'Register Your School',
  formTitle: 'Become a Partner School',
  formLead: 'Share your upcoming intake dates, student volume, or summer camp cohort and our Toronto team will send a tailored proposal.',
  formType: 'school',
  fallbackUrl: 'https://ihomestay.ca/partners-form/',
  fallbackLabel: 'Open direct partner portal in a new tab ↗',
  supportStatLabel: 'Group Capacity',
  supportStatValue: '10 to 500+ students',
};

export default function JoinUsSchoolPage() {
  return <JoinUsPageView config={SCHOOL_CONFIG} />;
}
