import Link from 'next/link';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import { Icon } from '@/components/Icons';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { ABOUT_DATA, SITE_CONTACT } from '@/data/ihomestayData';

const ABOUT_PILLAR_META = [
  { icon: 'shield', href: '/services/homestay', cta: 'Explore Homestay →' },
  { icon: 'host-home', href: '/join-us/host', cta: 'Meet Host Program →' },
  { icon: 'heart', href: '/experiences', cta: 'Explore Experiences →' },
];

const ABOUT_COLLAGE = [
  { src: '/images/groups/ihomestay-airport-sign.jpg', alt: 'International students arriving in Canada with iHomestay', span: 'ts-exp-span-hero' },
  { src: '/images/homestay/homestay-dining-students.jpg', alt: 'Warm moments at home with a Canadian host family', span: 'ts-exp-span-wide' },
  { src: '/images/groups/toronto-nathan-phillips-group.jpg', alt: 'iHomestay students in downtown Toronto', span: 'ts-exp-span-sq' },
  { src: '/images/students/student-arrival-square.jpg', alt: 'Smiling student arriving in Canada', span: 'ts-exp-span-sq' },
  { src: '/images/homestay/host-couple-porch.jpg', alt: 'Canadian host family welcoming a student on the porch', span: 'ts-exp-span-five' },
  { src: '/images/groups/group-cohort-arrival.jpg', alt: 'International student cohort arriving in Canada', span: 'ts-exp-span-seven' },
];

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
        primaryCta={{ label: 'Register as a Student', href: '/join-us/student' }}
        secondaryCta={{ label: 'Become a Host Family', href: '/join-us/host' }}
      />

      {/* Arch + Vertical Capsule Diptych + Mission & Vision (Exact Home Signature) */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img
                src="/images/about/about-arch-toronto.jpg"
                alt="International students exploring Toronto with iHomestay Canada"
                className="active"
                style={{ objectPosition: 'center 72%' }}
              />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img
                src="/images/about/about-circle-homestay.jpg"
                alt="International students welcomed at their Canadian homestay door"
                className="active"
                style={{ objectPosition: 'center center' }}
              />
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

      {/* Why Us? — Solid Light Purple + 3 Elevated Photo & Watermark-Icon Pillar Cards */}
      <section className="ts-section ts-process-lilac">
        <div className="ts-vet-wrap">
          <div className="ts-vet-head">
            <div>
              <h2 className="ts-logi-heading">Let iHomestay be your home away from home</h2>
              <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                Trusted expertise, handpicked Canadian host families, and a student-centered approach in everything we do.
              </p>
            </div>
            <Link href="/join-us/student" className="ts-process-head-cta">
              Start Your Journey →
            </Link>
          </div>

          <div className="ts-about-pillars-grid">
            {ABOUT_DATA.whyUs.map((item, idx) => {
              const meta = ABOUT_PILLAR_META[idx] || ABOUT_PILLAR_META[0];
              return (
                <Link key={item.title} href={meta.href} className="ts-about-pillar-card">
                  <div className="ts-about-pillar-media">
                    <img src={item.img} alt={item.title} loading="lazy" />
                  </div>
                  <div className="ts-about-pillar-body">
                    <div className="ts-step-card-bg-ico" aria-hidden="true">
                      <Icon name={meta.icon} size={110} />
                    </div>
                    <span className="ts-step-card-num tabular">{item.num}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className="ts-about-pillar-link">{meta.cta}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rich Community & Canadian Cities Collage (Brief Section 9) */}
      <section className="ts-section ts-bg-white-blur">
        <div className="ts-vet-wrap">
          <div className="ts-vet-head" style={{ marginBottom: 28 }}>
            <div>
              <h2 className="ts-logi-heading">Our Canadian community in moments</h2>
              <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                Over 25 years connecting international students, schools, and welcoming host families across Toronto, Montreal, and Vancouver.
              </p>
            </div>
            <Link href="/experiences" className="ts-cad-cta">
              View All Experiences →
            </Link>
          </div>

          <div className="ts-exp-bento">
            {ABOUT_COLLAGE.map((photo) => (
              <div key={photo.src} className={`ts-exp-photo ${photo.span}`}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
            ))}
          </div>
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
            <RollLink label="Apply Now" href="/join-us/student" />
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
