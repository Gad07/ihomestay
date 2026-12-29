import Link from 'next/link';
import { DESTINATIONS_DATA } from '@/data/ihomestayData';

export default function DestinationsGrid({ altSuffix = 'student homestay' }) {
  return (
    <div className="ts-ed-cities">
      {DESTINATIONS_DATA.map((d, idx) => (
        <Link key={d.id} href={`/destinations/${d.id}`} className="ts-ed-city">
          <div className="ts-ed-city-media">
            <img src={d.img} alt={`${d.name} ${altSuffix}`} loading="lazy" />
          </div>
          <div className="ts-ed-city-meta">
            <span className="ts-ed-city-num tabular">0{idx + 1}</span>
            <span className="ts-ed-city-transit">{d.transit}</span>
          </div>
          <div className="ts-ed-city-row">
            <h3>{d.name}</h3>
            <span className="ts-ed-city-arrow">→</span>
          </div>
          <p className="ts-ed-city-sub">{d.tagline}</p>
        </Link>
      ))}
    </div>
  );
}
