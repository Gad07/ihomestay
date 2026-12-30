'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { RollLink } from './SiteShell';

export function WordReveal({ text, inView }) {
  const words = text.split(' ');
  return (
    <span className={inView ? 'ts-inview' : ''}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="ts-word-mask">
          <span className="ts-word-inner" style={{ '--wi': i }}>
            {w}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function ArchitecturalHero({
  eyebrow,
  line1,
  line2,
  description,
  image,
  imageAlt,
  watermark = 'iHOMESTAY',
  primaryCta,
  secondaryCta,
}) {
  const [heroIn, setHeroIn] = useState(false);
  const [photoIn, setPhotoIn] = useState(false);
  const bgRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroIn(true), 80);
    const t2 = setTimeout(() => setPhotoIn(true), 640);

    const onScroll = () => {
      const y = window.scrollY;
      if (!bgRef.current) return;
      if (y > 2 && y < 900) {
        bgRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
      } else {
        bgRef.current.style.transform = '';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className={`ts-hero ${photoIn ? 'photo-revealed' : ''}`}>
      <img ref={bgRef} className="ts-hero-bg" src={image} alt={imageAlt} />
      <div className="ts-hero-scrim" />
      <div className="ts-watermark" aria-hidden="true">
        {watermark}
      </div>
      <div className="ts-hero-inner" style={{ zIndex: 4 }}>
        <div>
          <h1>
            <WordReveal text={line1} inView={heroIn} />
            {line2 && (
              <>
                <br />
                <WordReveal text={line2} inView={heroIn} />
              </>
            )}
          </h1>
        </div>
        <div className="ts-hero-meta">
          <p>{description}</p>
          {(primaryCta || secondaryCta) && (
            <div className="ts-hero-actions">
              {primaryCta &&
                (primaryCta.href.startsWith('#') ? (
                  <a href={primaryCta.href} className="ts-roll-btn">
                    <span className="ts-roll-text">
                      <span>{primaryCta.label}</span>
                      <span>{primaryCta.label}</span>
                    </span>
                    <span className="ts-roll-arrow">→</span>
                  </a>
                ) : (
                  <RollLink
                    label={primaryCta.label}
                    href={primaryCta.href}
                    external={primaryCta.external}
                  />
                ))}
              {secondaryCta &&
                (secondaryCta.external ? (
                  <a
                    href={secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ts-link-light"
                  >
                    {secondaryCta.label} →
                  </a>
                ) : secondaryCta.href.startsWith('#') ? (
                  <a href={secondaryCta.href} className="ts-link-light">
                    {secondaryCta.label} →
                  </a>
                ) : (
                  <Link href={secondaryCta.href} className="ts-link-light">
                    {secondaryCta.label} →
                  </Link>
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
