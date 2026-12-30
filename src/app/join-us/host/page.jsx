'use client';

import HostIncomeSimulator from '@/components/HostIncomeSimulator';
import JoinUsPageView from '@/components/JoinUsPageView';
import ProviderOptionsSection from '@/components/ProviderOptionsSection';
import { HOST_FAMILIES_DATA } from '@/data/ihomestayData';

const HOST_CONFIG = {
  roleKey: 'host',
  heroLine1: 'Become a Host Family',
  heroLine2: 'in Canada.',
  heroDesc: HOST_FAMILIES_DATA.subtitle,
  heroImg: HOST_FAMILIES_DATA.heroImg,
  heroAlt: 'Become a Host Family in Canada — iHomestay',
  watermark: 'HOSTING',
  primaryCta: { label: 'Calculate Your Income', href: '#income-simulator' },
  secondaryCta: { label: 'Register as a Host', href: '#join-form' },
  diptychMain: {
    src: '/images/ihomestay/banco/host-couple-porch.jpg',
    alt: 'Canadian host family welcoming an international student',
  },
  diptychSub: {
    src: '/images/ihomestay/banco/host-family-indoor-hug.jpg',
    alt: 'International students feeling at home in Canada',
  },
  highlightsTitle: 'Why become a host family?',
  highlightsLead:
    'Open your doors to international students across Toronto, Montreal, and Vancouver with guaranteed CAD payouts and 24/7 operational support.',
  highlights: HOST_FAMILIES_DATA.reasons,
  processHeading: 'How hosting works — step by step',
  processSubheading: 'Four transparent stages from submitting your home details to receiving monthly CAD payouts.',
  steps: [
    {
      num: '01',
      icon: 'host-home',
      tone: 'ts-ico-purple',
      title: 'Submit Your Home Profile',
      desc: 'Tell us your city, nearby transit, available bedrooms, and meal preferences in under 3 minutes.',
      meta: 'API registration · 0 cost to join',
    },
    {
      num: '02',
      icon: 'shield',
      tone: 'ts-ico-pink',
      title: 'Home Visit & Background Check',
      desc: 'Our local coordinator visits your home, takes room photos, and completes adult police record checks.',
      meta: 'Scheduled at your convenience',
    },
    {
      num: '03',
      icon: 'users',
      tone: 'ts-ico-navy',
      title: 'Review & Welcome Your Student',
      desc: 'We match you with a compatible international student based on your household preferences and schedule.',
      meta: 'You always approve each match',
    },
    {
      num: '04',
      icon: 'check',
      tone: 'ts-ico-sky',
      title: 'Reliable Monthly CAD Payouts',
      desc: 'Receive guaranteed monthly compensation in CAD via Direct Deposit or Interac e-Transfer, plus 24/7 support.',
      meta: 'Paid on time every month',
    },
  ],
  paymentNote: {
    title: 'Guaranteed Monthly CAD Payouts',
    desc: 'iHomestay Canada handles all student billing and collections so you never chase payments. Receive predictable monthly compensation in CAD via Direct Deposit or Interac e-Transfer.',
    href: '#income-simulator',
    linkLabel: 'Try Income Simulator ↑',
  },
  faqs: [
    {
      q: 'How and when do host families get paid?',
      a: 'Host families are paid every 4 weeks in Canadian Dollars (CAD) via Direct Deposit or Interac e-Transfer. Compensation depends on meal plan (Room Only, Half Board, or Full Board), season, and number of hosted students.',
    },
    {
      q: 'Do you pay extra for special diets, minors (15 or under), or extra nights?',
      a: 'Yes. Special diets (Halal, Vegan, Gluten-Free) include a weekly supplement, hosting students 15 or under includes an additional supervision payment, and extra nights are prorated daily.',
    },
    {
      q: 'What do I need to provide in the student bedroom?',
      a: 'A clean private bedroom with a comfortable bed, desk and chair for studying, closet/dresser space, linens, high-speed Wi-Fi, and access to bathroom and laundry facilities.',
    },
    {
      q: 'Can I choose when to host and the student age or gender?',
      a: 'Yes. You control your calendar availability, number of rooms, meal plans, and preferences (e.g., adults 18+ or high school/camp students).',
    },
    {
      q: 'Is there a referral bonus for recommending another host family?',
      a: 'Yes. When you refer another welcoming Canadian household to iHomestay, you receive a CAD referral bonus once their first student completes their initial placement.',
    },
    {
      q: 'Why should I keep my iHomeHub profile and police checks updated?',
      a: 'Families with current bedroom photos, up-to-date availability, and valid background checks in iHomeHub receive priority placement offers year-round.',
    },
    {
      q: 'Can I also list a full basement, apartment, or residence instead of homestay?',
      a: 'Yes. Use the 7 Provider options above to register a Host Family, Residence, Full Basement Rental, Apartment Rental, Accommodation Agency, Relocation Company, or Newcomer Service.',
    },
    {
      q: 'What support do I receive if an issue arises?',
      a: 'Our Toronto coordinator team is available 24/7 via phone and WhatsApp to mediate communication, assist with schedules, or handle emergencies.',
    },
  ],
  ctaLabel: 'Apply as a Host',
  formTitle: 'Host Family Registration',
  formLead: 'Submit your household details via API. Our Toronto coordinator will reach out to schedule your home visit.',
  formType: 'host',
  fallbackUrl: 'https://app.ihomestay.ca/family-registration?provider=6',
  fallbackLabel: 'Open direct app.ihomestay.ca host form ↗',
  supportStatLabel: 'Active Cities',
  supportStatValue: 'Toronto · Montreal · Vancouver',
};

export default function JoinUsHostPage() {
  return (
    <JoinUsPageView
      config={HOST_CONFIG}
      extraSection={
        <>
          <ProviderOptionsSection />
          <HostIncomeSimulator />
        </>
      }
    />
  );
}
