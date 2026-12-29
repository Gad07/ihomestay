import Link from 'next/link';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { ABOUT_DATA, SITE_CONTACT } from '@/data/ihomestayData';

export const metadata = {
  title: 'About — iHomestay Canada (Propuesta 1)',
  description:
    'With over 25 years of experience and 2,700+ placements, iHomestay Canada connects international students with welcoming Canadian host families.',
};

const BASE = '/propuesta-1';

const ABOUT_ORBS = [
  { src: '/images/ihomestay/brand/brand-toronto-sign.jpg', alt: 'iHomestay students in Toronto' },
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Canadian host family evening' },
  { src: '/images/ihomestay/brand/brand-welcome-group.jpg', alt: 'Arriving student cohort' },
  { src: '/images/ihomestay/brand/brand-host-family.jpg', alt: 'Warm Canadian host family' },
  { src: '/images/ihomestay/brand/brand-student-hoodie.jpg', alt: 'International student' },
  { src: '/images/ihomestay/brand/brand-campus-group.jpg', alt: 'University campus group' },
];

export default function ProposalOneAboutPage() {
  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Canadian Homestay:"
        line2="Comfort, Culture & Connection."
        description={ABOUT_DATA.subtitle}
        orbs={ABOUT_ORBS}
        primaryCta={{ label: 'Register as a Student', href: `${BASE}/apply` }}
        secondaryCta={{ label: 'Become a Host Family →', href: `${BASE}/become-a-host` }}
      />

      {/* Arch + Capsule Diptych + Mission & Vision */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img src="/images/ihomestay/brand/brand-firepit.jpg" alt="Canadian host family and international students" className="active" />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img src="/images/ihomestay/brand/brand-toronto-sign.jpg" alt="iHomestay students in Toronto" className="active" />
            </div>
          </div>

          <div className="ts-ed-split-copy">
            <h2 className="ts-logi-heading">Our purpose &amp; core values</h2>
            <p className="ts-logi-lead">
              Over {SITE_CONTACT.yearsExperience} years of experience and {SITE_CONTACT.studentsServed} international student placements across Canada.
            </p>
            <div className="ts-ed-hairline-list">
              <div className="ts-ed-hairline-item">
                <span className="ts-ed-city-num tabular">01</span>
                <div>
                  <strong>Our Mission</strong>
                  <p>{ABOUT_DATA.mission}</p>
                </div>
              </div>
              <div className="ts-ed-hairline-item">
                <span className="ts-ed-city-num tabular">02</span>
                <div>
                  <strong>Our Vision</strong>
                  <p>{ABOUT_DATA.vision}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us? 3 Borderless Editorial Photo Columns */}
      <section className="ts-section ts-bg-white">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">Let iHomestay be your home away from home</h2>
          <p className="ts-dest-sub-clean">
            Trusted expertise, handpicked Canadian host families, and a student-centered approach in everything we do.
          </p>
        </div>

        <div className="ts-ed-cities">
          {ABOUT_DATA.whyUs.map((item) => (
            <Link key={item.title} href={`${BASE}/apply`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">{item.num}</span>
                <span className="ts-ed-city-transit">iHomestay · Canada</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 21 }}>{item.title}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
              <p className="ts-ed-city-sub">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Programs Summary Band */}
      <section className="ts-dark">
        <div className="ts-dark-inner">
          <div>
            <h2>Live, learn, and engage with welcoming families</h2>
            <p>
              Whether you are an international student, an educational agency, or a Canadian household ready to host, our team in Toronto is ready to support you.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link href={`${BASE}/apply`} className="sp-btn-dark">
              Apply Now →
            </Link>
            <Link href={`${BASE}/contact`} className="ts-map-secondary">
              Contact Toronto Office →
            </Link>
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
