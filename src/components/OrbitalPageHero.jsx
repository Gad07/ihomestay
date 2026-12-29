import Link from 'next/link';

const DEFAULT_ORBS = [
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Host family and students around firepit' },
  { src: '/images/ihomestay/real/vancouver-1.jpg', alt: 'Vancouver, British Columbia' },
  { src: '/images/ihomestay/real/montreal-1.jpg', alt: 'Montreal, Quebec' },
  { src: '/images/ihomestay/brand/brand-airport-wave.jpg', alt: 'Airport pickup and arrival reception' },
  { src: '/images/ihomestay/real/toronto-1.jpg', alt: 'Toronto, Ontario' },
  { src: '/images/ihomestay/brand/brand-coliving-students.jpg', alt: 'International students in Canada' },
];

export default function OrbitalPageHero({
  line1,
  line2,
  line3,
  description,
  primaryCta,
  secondaryCta,
  orbs = DEFAULT_ORBS,
}) {
  const photos = orbs.length === 6 ? orbs : DEFAULT_ORBS;

  return (
    <section className="sp-stage sp-stage-sub">
      {/* Mobile-only full-bleed photographic backdrop (desktop keeps 6-photo orbital gallery) */}
      <div className="sp-mobile-bg" aria-hidden="true">
        <img src={photos[0].src} alt="" decoding="async" />
        <div className="sp-mobile-scrim" />
      </div>

      {photos.map((photo, idx) => (
        <div key={`${photo.src}-${idx}`} className={`sp-orb sp-o${idx + 1}`}>
          <div className="sp-orb-media">
            <img src={photo.src} alt={photo.alt} decoding="async" />
          </div>
        </div>
      ))}

      <div className="sp-center reveal">
        <h1>
          {line1}
          {line2 && (
            <>
              <br />
              {line2}
            </>
          )}
          {line3 && (
            <>
              <br />
              {line3}
            </>
          )}
        </h1>
        {description && <p>{description}</p>}
        {(primaryCta || secondaryCta) && (
          <div className="sp-center-actions">
            {primaryCta &&
              (primaryCta.external ? (
                <a
                  href={primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-btn-dark"
                >
                  {primaryCta.label}
                </a>
              ) : (
                <Link href={primaryCta.href} className="sp-btn-dark">
                  {primaryCta.label}
                </Link>
              ))}
            {secondaryCta &&
              (secondaryCta.external ? (
                <a
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-link-quiet"
                >
                  {secondaryCta.label}
                </a>
              ) : (
                <Link href={secondaryCta.href} className="sp-link-quiet">
                  {secondaryCta.label}
                </Link>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
