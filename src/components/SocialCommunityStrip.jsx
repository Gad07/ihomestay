import { SOCIAL_LINKS } from '@/data/content';

const COMMUNITY_POSTS = [
  {
    src: '/images/ihomestay/social/arrival-flag.jpg',
    alt: 'International student arriving at Toronto Pearson Airport with Canadian flag — @ihomestay.ca',
    platform: 'Instagram',
    href: 'https://www.instagram.com/ihomestay.ca/',
  },
  {
    src: '/images/ihomestay/brand/brand-toronto-sign.jpg',
    alt: 'iHomestay students at the iconic Toronto sign — @ihomestay.ca',
    platform: 'TikTok',
    href: 'https://www.tiktok.com/@ihomestayca',
  },
  {
    src: '/images/ihomestay/brand/brand-firepit.jpg',
    alt: 'Canadian host family and international students roasting marshmallows — @ihomestay.ca',
    platform: 'Instagram',
    href: 'https://www.instagram.com/ihomestay.ca/',
  },
  {
    src: '/images/ihomestay/brand/brand-welcome-group.jpg',
    alt: 'Arriving student group holding the iHomestay welcome sign — @ihomestay.ca',
    platform: 'Facebook',
    href: 'https://www.facebook.com/ihomestaycanada/',
  },
  {
    src: '/images/ihomestay/social/linkedin-01.jpg',
    alt: 'Host family and international students sharing a meal — @ihomestay.ca',
    platform: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ihomestay',
  },
  {
    src: '/images/ihomestay/brand/brand-brick-home.jpg',
    alt: 'Host and international student outside their Canadian home — @ihomestay.ca',
    platform: 'Instagram',
    href: 'https://www.instagram.com/ihomestay.ca/',
  },
];

export default function SocialCommunityStrip() {
  return (
    <section className="ts-section ts-bg-white ts-social-section">
      <div className="ts-social-head">
        <div>
          <h2 className="ts-dest-heading">Follow our community @ihomestay.ca</h2>
          <p className="ts-dest-sub-clean" style={{ marginTop: 6 }}>
            Real arrivals, cultural excursions, and everyday moments shared by our international students and Canadian host families.
          </p>
        </div>
        <div className="ts-social-links-row">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ts-social-pill"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>

      <div className="ts-social-grid">
        {COMMUNITY_POSTS.map((post) => (
          <a
            key={post.src}
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ts-social-tile"
            aria-label={post.alt}
          >
            <img src={post.src} alt={post.alt} loading="lazy" />
            <span className="ts-social-tile-hover">
              {post.platform} ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
