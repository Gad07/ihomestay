'use client';

import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export default function GlobalError({ reset }) {
  return (
    <SiteShell>
      <section className="ts-section ts-bg-white" style={{ paddingTop: 150, paddingBottom: 110 }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#191954', marginBottom: 14 }}>
            Something went wrong
          </h1>
          <p style={{ fontSize: 16, color: '#565169', lineHeight: 1.6, marginBottom: 28 }}>
            An unexpected error interrupted this page. You can retry right away or return to the iHomestay Canada home page.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => reset()} className="ts-process-head-cta">
              Try Again →
            </button>
            <Link href="/" className="ts-cad-cta">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
