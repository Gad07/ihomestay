import Link from 'next/link';
import { Icon } from './Icons';

export default function ServiceActionsBand({ serviceName }) {
  return (
    <section className="ts-section ts-bg-white" style={{ paddingTop: 48, paddingBottom: 56 }}>
      <div style={{ maxWidth: 1288, margin: '0 auto' }}>
        <div className="ts-svc-actions-head">
          <div>
            <h2 className="ts-dest-heading" style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.1rem)' }}>
              Next steps for {serviceName}
            </h2>
            <p className="ts-dest-sub-clean" style={{ marginTop: 6 }}>
              Apply to host international students in Canada or complete your accommodation payment securely in CAD.
            </p>
          </div>
        </div>

        <div className="ts-svc-portals ts-svc-portals-2">
          <Link href="/join-us/host" className="ts-svc-portal-strip">
            <span className="ts-svc-portal-icon ts-svc-portal-icon-pink">
              <Icon name="heart" size={17} />
            </span>
            <div>
              <strong>Become a Host</strong>
              <span>Open your home to international students &amp; earn monthly in CAD</span>
            </div>
            <span className="ts-svc-portal-arrow">→</span>
          </Link>

          <Link href="/payment" className="ts-svc-portal-strip">
            <span className="ts-svc-portal-icon">
              <Icon name="shield" size={17} />
            </span>
            <div>
              <strong>Make a Payment</strong>
              <span>Secure online CAD checkout for registration, stays &amp; airport transfers</span>
            </div>
            <span className="ts-svc-portal-arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
