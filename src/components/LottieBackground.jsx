'use client';

import { useEffect, useRef } from 'react';

export default function LottieBackground({
  src,
  opacity = 0.35,
  speed = 1,
  blendMode = 'normal',
  className = '',
  fit = 'slice',
  onStatus,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !src) return undefined;

    let cancelled = false;
    let anim = null;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    async function mountLottie() {
      onStatus?.('loading');
      try {
        const res = await fetch(src);
        if (!res.ok || cancelled) {
          if (!cancelled) onStatus?.('error');
          return;
        }
        const animationData = await res.json();
        if (cancelled || !el) return;

        const lottieMod = await import('lottie-web');
        const lottie = lottieMod.default || lottieMod;
        if (cancelled || !el) return;

        el.innerHTML = '';
        anim = lottie.loadAnimation({
          container: el,
          renderer: 'svg',
          loop: !reduced,
          autoplay: !reduced,
          animationData,
          rendererSettings: {
            preserveAspectRatio: fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice',
            progressiveLoad: true,
          },
        });
        anim.setSpeed(Number(speed) || 1);
        onStatus?.('loaded');
      } catch {
        if (!cancelled) onStatus?.('error');
      }
    }

    mountLottie();

    return () => {
      cancelled = true;
      if (anim) {
        anim.destroy();
      }
      if (el) {
        el.innerHTML = '';
      }
    };
  }, [src, speed, fit, onStatus]);

  if (!src) return null;

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{
        opacity,
        mixBlendMode: blendMode,
      }}
    />
  );
}
