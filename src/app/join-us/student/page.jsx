'use client';

import JoinUsPageView from '@/components/JoinUsPageView';
import StudentCostCalculator from '@/components/StudentCostCalculator';
import { SITE_CONTACT } from '@/data/ihomestayData';

const STUDENT_CONFIG = {
  roleKey: 'student',
  heroLine1: 'Register as a Student',
  heroLine2: 'in Canada.',
  heroDesc:
    'Apply for Homestay, Co-Living, Residence, or Leasing across Toronto, Montreal, and Vancouver with 24/7 local support.',
  heroImg: '/images/ihomestay/banco/modern-home-student.jpg',
  heroAlt: 'International student applying to iHomestay Canada',
  watermark: 'STUDENT',
  primaryCta: { label: 'Start Application', href: '#join-form' },
  secondaryCta: { label: 'View 2026–2027 Rates', href: '/services/homestay#rates' },
  diptychMain: {
    src: '/images/ihomestay/banco/student-terminal-gate.jpg',
    alt: 'International students arriving in Canada',
  },
  diptychSub: {
    src: '/images/ihomestay/banco/student-arrival-happy.jpg',
    alt: 'Student settling into a Canadian homestay',
  },
  highlightsTitle: 'Why students choose iHomestay Canada',
  highlightsLead:
    'Safe, vetted homes near transit and campuses, home-cooked meal plans, and 24/7 bilingual support from arrival to graduation.',
  highlights: [
    {
      num: '01',
      title: 'Inspected Canadian Host Families',
      desc: 'Every home passes an in-person visit, bedroom inspection, and adult criminal background check before approval.',
    },
    {
      num: '02',
      title: 'Flexible Meal Plans & Room Types',
      desc: 'Choose private or shared rooms with Room Only, Half Board (2 meals/day), or Full Board (3 meals/day), plus dietary options.',
    },
    {
      num: '03',
      title: 'Door-to-Door Airport Pickup',
      desc: 'Optional meet-and-greet transfers from YYZ (Toronto), YUL (Montreal), and YVR (Vancouver) straight to your host family.',
    },
    {
      num: '04',
      title: '24/7 Safety-Net Guarantee',
      desc: 'Immediate mediation and same-day relocation to another vetted home if your stay ever falls short of agreed standards.',
    },
  ],
  processHeading: 'How student registration works — step by step',
  processSubheading: 'From submitting your preferences to landing in Canada and meeting your host family.',
  steps: [
    {
      num: '01',
      icon: 'graduation',
      tone: 'ts-ico-purple',
      title: 'Submit Your Application',
      desc: 'Share your Canadian city, school, arrival dates, meal plan, and personal preferences in 3 minutes.',
      meta: 'Online via API · Saved in iHomeHub',
    },
    {
      num: '02',
      icon: 'host-home',
      tone: 'ts-ico-pink',
      title: 'Host Family Matching',
      desc: 'Our Toronto placement coordinators match you with a vetted, inspected host family close to transit.',
      meta: 'Profile + photos sent for review',
    },
    {
      num: '03',
      icon: 'shield',
      tone: 'ts-ico-navy',
      title: 'Secure Payment in CAD',
      desc: 'Confirm your reservation with card (Stripe PCI), Interac e-Transfer, wire invoice, or through your agency.',
      meta: 'Receipt & confirmation issued',
    },
    {
      num: '04',
      icon: 'plane',
      tone: 'ts-ico-sky',
      title: 'Arrival & 24/7 Support',
      desc: 'Optional airport pickup at YYZ, YUL, or YVR directly to your host family’s door with continuous local support.',
      meta: 'Same-day safety-net included',
    },
  ],
  paymentNote: {
    title: 'Transparent CAD Payments & Receipts',
    desc: 'Pay securely in Canadian Dollars via Credit/Debit Card (Stripe PCI), Interac e-Transfer, International Wire PDF, or directly through your partner agency.',
    href: '/payment',
    linkLabel: 'Go to Payment Portal →',
  },
  faqs: [
    {
      q: 'When do I pay for my homestay or residence?',
      a: 'You can submit your application first at no upfront cost. Once we confirm availability and begin host matching, you pay the CAD registration/placement fee and accommodation balance via card, Interac e-Transfer, or wire transfer.',
    },
    {
      q: 'How far in advance should I apply?',
      a: 'We recommend applying 4 to 8 weeks before arrival, especially for High Season (May–August). Urgent placements with under 14 days notice are also available.',
    },
    {
      q: 'Can I request dietary preferences or a private bathroom?',
      a: 'Yes. Indicate vegetarian, vegan, halal, gluten-free, allergy needs, or private-bathroom requests directly in your application notes.',
    },
    {
      q: 'What happens if I am not comfortable in my assigned homestay?',
      a: 'Our 24/7 Student Safety-Net Guarantee covers immediate mediation and same-day relocation to another vetted host family at no extra placement fee.',
    },
  ],
  ctaLabel: 'Fill out student form',
  formTitle: 'Student Registration Form',
  formLead: 'Submitted securely via API directly to our Toronto placement team and iHomeHub workflow.',
  formType: 'student',
  fallbackUrl: 'https://app.ihomestay.ca/student-registration?provider=6',
  fallbackLabel: 'Open direct app.ihomestay.ca student form ↗',
  supportStatLabel: 'Toronto Head Office',
  supportStatValue: SITE_CONTACT.address,
};

export default function JoinUsStudentPage() {
  return <JoinUsPageView config={STUDENT_CONFIG} extraSection={<StudentCostCalculator />} />;
}
