import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import ServiceActionsBand from '@/components/ServiceActionsBand';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { DESTINATIONS_DATA, HOMESTAY_DATA } from '@/data/ihomestayData';

export function generateStaticParams() {
  return DESTINATIONS_DATA.map((d) => ({ city: d.id }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const dest = DESTINATIONS_DATA.find((d) => d.id === city);
  if (!dest) return { title: 'Destination — iHomestay Canada' };
  return {
    title: `Homestay in ${dest.name}, ${dest.province} — iHomestay Canada`,
    description: `${dest.summary} Starting from ${dest.startingRate} with ${dest.transit}.`,
  };
}

export default async function CityDestinationPage({ params }) {
  const { city } = await params;
  const dest = DESTINATIONS_DATA.find((d) => d.id === city);
  if (!dest) notFound();

  const otherCities = DESTINATIONS_DATA.filter((d) => d.id !== dest.id);

  return (
    <SiteShell>
      <ArchitecturalHero
        line1={`Homestay in ${dest.name},`}
        line2={`${dest.province}.`}
        description={dest.summary}
        image={dest.img}
        imageAlt={`Homestay in ${dest.name}, Canada — iHomestay`}
        watermark={dest.name.toUpperCase()}
        primaryCta={{ label: `Apply in ${dest.name}`, href: `/apply?city=${dest.id}` }}
        secondaryCta={{ label: 'View 2026–2027 Rates', href: '/services/homestay#rates' }}
      />

      {/* Quick City Snapshot Strip (Official Purple Brand Bar) */}
      <section className="ts-audience-band" aria-label={`${dest.name} key details`}>
        <div className="ts-audience-grid">
          <div className="ts-audience-cell">
            <span className="ts-audience-num tabular">01</span>
            <div>
              <span className="ts-audience-kicker">Starting From</span>
              <strong>{dest.startingRate}</strong>
              <small>Private room · 24/7 support</small>
            </div>
          </div>
          <div className="ts-audience-cell">
            <span className="ts-audience-num tabular">02</span>
            <div>
              <span className="ts-audience-kicker">Average Commute</span>
              <strong>{dest.commuteAvg}</strong>
              <small>{dest.transit}</small>
            </div>
          </div>
          <div className="ts-audience-cell">
            <span className="ts-audience-num tabular">03</span>
            <div>
              <span className="ts-audience-kicker">Airport Reception</span>
              <strong>{dest.airport}</strong>
              <small>Door-to-door pickup &amp; drop-off</small>
            </div>
          </div>
          <Link href={`/apply?city=${dest.id}`} className="ts-audience-cell">
            <span className="ts-audience-num tabular">04</span>
            <div>
              <span className="ts-audience-kicker">Availability</span>
              <strong>Open · 2026–2027</strong>
              <small>Apply with {dest.name} pre-selected</small>
            </div>
            <span className="ts-audience-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* Neighborhoods & Nearby Schools — Editorial Split */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-dark-inner" style={{ alignItems: 'start' }}>
          <div className="ts-est">
            <div className="ts-est-head">
              <span>Host Family Areas</span>
              <span>{dest.name} Neighborhoods</span>
            </div>
            <div className="ts-list">
              {dest.neighborhoods.map((area, idx) => (
                <div key={area} className="ts-list-row">
                  <span className="tabular" style={{ color: '#ED2193', fontWeight: 700 }}>0{idx + 1}</span>
                  <strong>{area}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="ts-est">
            <div className="ts-est-head">
              <span>Transit Connectivity</span>
              <span>Nearby Schools &amp; Campuses</span>
            </div>
            <div className="ts-list">
              {dest.nearbySchools.map((school, idx) => (
                <div key={school} className="ts-list-row">
                  <span className="tabular" style={{ color: '#4D0A96', fontWeight: 700 }}>0{idx + 1}</span>
                  <span style={{ textAlign: 'right', fontWeight: 500 }}>{school}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* City Photo Gallery */}
      <section className="ts-section ts-bg-lilac">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">Life with iHomestay in {dest.name}</h2>
          <RollLink label={`Apply for ${dest.name}`} href={`/apply?city=${dest.id}`} dark />
        </div>

        <div className="ts-ed-cities">
          {dest.gallery.map((g, idx) => (
            <Link key={g.src} href={`/apply?city=${dest.id}`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={g.src} alt={g.caption} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">{dest.name} · {dest.province}</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 19 }}>{g.caption}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Weekly Rates Preview (Soft Lavender Band) */}
      <section className="ts-dark">
        <div className="ts-dark-stack">
          <div className="ts-rate-head">
            <div>
              <h2>{dest.name} Homestay Rates (CAD)</h2>
              <p style={{ marginBottom: 0 }}>Low Season (Sep – Apr) · Private Room, Wi-Fi, laundry &amp; 24/7 support included.</p>
            </div>
            <RollLink label="Full 2026–2027 Rate Card" href="/services/homestay#rates" />
          </div>

          <div className="ts-rate-table-wrap">
            <table className="ts-rate-table">
              <thead>
                <tr>
                  <th>Room Type</th>
                  <th>Meal Plan</th>
                  <th>Weekly</th>
                  <th>4 Weeks</th>
                  <th>Extra Day</th>
                </tr>
              </thead>
              <tbody>
                {HOMESTAY_DATA.rates.lowSeason.rows.slice(0, 3).map((r) => (
                  <tr key={`${r.room}-${r.meals}`}>
                    <td><strong>{r.room}</strong></td>
                    <td>{r.meals}</td>
                    <td className="tabular">{r.weekly} CAD</td>
                    <td className="tabular"><strong>{r.fourWeeks} CAD</strong></td>
                    <td className="tabular">{r.extraDay} CAD</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Explore Other Canadian Cities */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">Explore our other Canadian cities</h2>
          <Link href="/apply" className="ts-logi-cta">Start Student Register →</Link>
        </div>
        <div className="ts-ed-cities" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {otherCities.map((c, idx) => (
            <Link key={c.id} href={`/destinations/${c.id}`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={c.img} alt={`${c.name}, ${c.province}`} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">{c.transit}</span>
              </div>
              <div className="ts-ed-city-row">
                <h3>{c.name}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
              <p className="ts-ed-city-sub">{c.tagline}</p>
            </Link>
          ))}
        </div>
      </section>

      <ServiceActionsBand serviceName={`${dest.name} Homestay`} />
    </SiteShell>
  );
}
