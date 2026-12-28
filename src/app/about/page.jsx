import Link from 'next/link';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { ABOUT_DATA, SITE_CONTACT } from '@/data/ihomestayData';

export const metadata = {
  title: 'About — iHomestay Canada',
  description:
    'With over 25 years of experience and 2,700+ placements, iHomestay Canada connects international students with welcoming Canadian host families.',
};

export default function AboutPage() {
  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Canadian Homestay:"
        line2="Comfort, Culture & Connection."
        description={ABOUT_DATA.subtitle}
        image={ABOUT_DATA.heroImg}
        imageAlt="iHomestay Canada Team"
        watermark="ABOUT US"
        primaryCta={{ label: 'Register as a Student', href: '/apply' }}
        secondaryCta={{ label: 'Become a Host Family', href: '/become-a-host' }}
      />

      {/* Arch + Vertical Capsule Diptych + Mission & Vision (Exact Home Signature) */}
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

      {/* Why Us? — 3 Borderless Editorial Photo Columns (Same Pattern as Home Destinations) */}
      <section className="ts-section ts-bg-white">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">Let iHomestay be your home away from home</h2>
          <p className="ts-dest-sub-clean">
            Trusted expertise, handpicked Canadian host families, and a student-centered approach in everything we do.
          </p>
        </div>

        <div className="ts-ed-cities">
          {ABOUT_DATA.whyUs.map((item) => (
            <Link key={item.title} href="/apply" className="ts-ed-city">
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

      {/* Programs Summary Band (Soft Lavender) */}
      <section className="ts-dark">
        <div className="ts-dark-inner">
          <div>
            <h2>Live, learn, and engage with welcoming families</h2>
            <p>
              Whether you choose Homestay, Co-Living, or our Leasing Program, our Toronto headquarters supports you from arrival to graduation.
            </p>
            <RollLink label="Apply Now" href="/apply" />
          </div>
          <div className="ts-list">
            <div className="ts-list-row">
              <span>Homestay</span>
              <Link href="/services/homestay" style={{ color: '#4D0A96', fontWeight: 600 }}>Explore →</Link>
            </div>
            <div className="ts-list-row">
              <span>Co-Living</span>
              <Link href="/services/co-living" style={{ color: '#4D0A96', fontWeight: 600 }}>Explore →</Link>
            </div>
            <div className="ts-list-row">
              <span>Leasing Program</span>
              <Link href="/services/leasing-program" style={{ color: '#4D0A96', fontWeight: 600 }}>Explore →</Link>
            </div>
            <div className="ts-list-row">
              <span>Headquarters</span>
              <span>{SITE_CONTACT.address}</span>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
