'use client';

import JoinUsPageView from '@/components/JoinUsPageView';

const AGENCY_CONFIG = {
  roleKey: 'agency',
  heroLine1: 'Your reliable Canadian',
  heroLine2: 'agency partner.',
  heroDesc:
    'Net CAD partner rates, fast student placements, and real-time tracking through iHomeHub for international education and travel agencies.',
  heroImg: '/images/ihomestay/banco/airport-reception-team.jpg',
  heroAlt: 'iHomestay Canada — Become a Partner Agency',
  watermark: 'AGENCIES',
  primaryCta: { label: 'Register Your Agency', href: '#join-form' },
  secondaryCta: { label: 'iHomeHub Login', href: 'https://app.ihomehub.ca', external: true },
  diptychMain: {
    src: '/images/ihomestay/banco/student-luggage-terminal.jpg',
    alt: 'Student check-in coordinated for partner agencies',
  },
  diptychSub: {
    src: '/images/ihomestay/banco/student-mirror-flag.jpg',
    alt: 'Co-living and homestay options for agency students',
  },
  highlightsTitle: 'Built for travel & educational agencies',
  highlightsLead:
    'Give your students a safe, welcoming Canadian home while your counselors enjoy transparent net CAD pricing, fast turnarounds, and centralized invoicing.',
  highlights: [
    {
      num: '01',
      title: 'iHomeHub Partner Portal',
      desc: 'Track every student application, host family profile, and consolidated CAD invoice in real time from app.ihomehub.ca.',
    },
    {
      num: '02',
      title: 'Homestay, Co-Living & Leasing',
      desc: 'One trusted Canadian provider for vetted host families, modern Co-Living residences, and executive or student leasing.',
    },
    {
      num: '03',
      title: 'Arrival Transfers & Excursions',
      desc: 'Reliable YYZ, YUL, and YVR airport pickups plus curated cultural activities that give parents confidence from day one.',
    },
    {
      num: '04',
      title: 'Multilingual Counselor Support',
      desc: 'Direct communication with our Toronto operations team in English, Spanish, French, and Portuguese via 24/7 WhatsApp.',
    },
  ],
  processHeading: 'How agency onboarding works — step by step',
  processSubheading: 'Fast approval, net CAD rates, and centralized student tracking inside iHomeHub.',
  steps: [
    {
      num: '01',
      icon: 'agency',
      tone: 'ts-ico-purple',
      title: 'Register Your Agency',
      desc: 'Submit your agency profile, target Canadian cities, and annual student volume via our API form.',
      meta: 'Reviewed within 24–48 hours',
    },
    {
      num: '02',
      icon: 'shield',
      tone: 'ts-ico-pink',
      title: 'Agreement & Net CAD Rates',
      desc: 'Once approved, receive your confidential net CAD rate card and official agency partner agreement.',
      meta: 'Homestay · Co-Living · Residence',
    },
    {
      num: '03',
      icon: 'laptop',
      tone: 'ts-ico-navy',
      title: 'iHomeHub Portal Access',
      desc: 'Log in at app.ihomehub.ca to register students, download host profiles, and monitor arrivals.',
      meta: 'Real-time counselor dashboard',
    },
    {
      num: '04',
      icon: 'check',
      tone: 'ts-ico-sky',
      title: 'Consolidated CAD Billing',
      desc: 'Pay via agency consolidated invoice, international wire PDF, or have students pay directly in CAD.',
      meta: 'Transparent receipts & tracking',
    },
  ],
  paymentNote: {
    title: 'Flexible Agency Billing & Net CAD Rates',
    desc: 'Choose between agency-paid consolidated invoices (wire/Interac in CAD) or direct student checkout via Stripe PCI—automatically linked to your agency account in iHomeHub.',
    href: '#join-form',
    linkLabel: 'Request Net CAD Rates →',
  },
  faqs: [
    {
      q: 'How do agencies receive net CAD rates?',
      a: 'Partner rates are sent directly upon approval of your agency registration along with your iHomeHub portal credentials.',
    },
    {
      q: 'Can our students pay iHomestay directly while staying linked to our agency?',
      a: 'Yes. Every student application and payment form includes an agency/advisor field so bookings remain tied to your agency profile.',
    },
    {
      q: 'In which languages does your partner team offer support?',
      a: 'Our Toronto operations and counselor support team works in English, Spanish, French, and Portuguese via email and 24/7 WhatsApp.',
    },
  ],
  ctaLabel: 'Register Your Agency',
  formTitle: 'Become a Partner Agency',
  formLead: 'Complete the partner registration below to receive net CAD rate cards, agency agreement, and access to iHomeHub.',
  formType: 'agency',
  fallbackUrl: 'https://ihomestay.ca/partners-form/',
  fallbackLabel: 'Open direct partner portal in a new tab ↗',
  supportStatLabel: 'Partner Portal',
  supportStatValue: 'Net CAD Rates · iHomeHub',
};

export default function JoinUsAgencyPage() {
  return <JoinUsPageView config={AGENCY_CONFIG} />;
}
