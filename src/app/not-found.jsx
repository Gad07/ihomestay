import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export const metadata = {
  title: 'Page Not Found — iHomestay Canada',
};

export default function NotFoundPage() {
  return (
    <SiteShell>
      <section className="ts-section ts-bg-white" style={{ paddingTop: 150, paddingBottom: 110 }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <span className="ts-step-card-num tabular" style={{ marginBottom: 16, display: 'inline-block' }}>
            404
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#191954', marginBottom: 14 }}>
            Page not found
          </h1>
          <p style={{ fontSize: 16, color: '#565169', lineHeight: 1.6, marginBottom: 28 }}>
            The page you requested may have moved or no longer exists. Explore our Canadian homestay services or start your registration below.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="ts-process-head-cta">
              Go to Home →
            </Link>
            <Link href="/services/homestay" className="ts-cad-cta">
              Explore Services
            </Link>
            <Link href="/join-us/student" className="ts-cad-cta">
              Join Us
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
