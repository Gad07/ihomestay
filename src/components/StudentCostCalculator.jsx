'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const WEEKLY_RATES = {
  low: {
    private: { room: 315, half: 360, full: 380 },
    shared: { room: 295, half: 320, full: 345 },
  },
  high: {
    private: { room: 345, half: 390, full: 410 },
    shared: { room: 325, half: 350, full: 375 },
  },
};

const CITY_MULTIPLIER = {
  toronto: { label: 'Toronto, ON', delta: 0 },
  montreal: { label: 'Montreal, QC', delta: 0 },
  vancouver: { label: 'Vancouver, BC', delta: 15 },
};

const MEAL_OPTIONS = [
  { key: 'room', label: 'Room Only' },
  { key: 'half', label: 'Half Board (2 Meals/Day)' },
  { key: 'full', label: 'Full Board (3 Meals/Day)' },
];

const AIRPORT_OPTIONS = [
  { key: 'none', label: 'No transfer', price: 0 },
  { key: 'oneway', label: 'One-way ($145)', price: 145 },
  { key: 'round', label: 'Round-trip ($260)', price: 260 },
];

const PLACEMENT_FEE = 250;
const SPECIAL_DIET_WEEKLY = 45;
const UNDER_16_WEEKLY = 35;

export default function StudentCostCalculator() {
  const [city, setCity] = useState('toronto');
  const [season, setSeason] = useState('low');
  const [roomType, setRoomType] = useState('private');
  const [mealPlan, setMealPlan] = useState('half');
  const [weeks, setWeeks] = useState(4);
  const [airport, setAirport] = useState('oneway');
  const [specialDiet, setSpecialDiet] = useState(false);
  const [under16, setUnder16] = useState(false);

  const calc = useMemo(() => {
    const baseWeekly = WEEKLY_RATES[season][roomType][mealPlan] + CITY_MULTIPLIER[city].delta;
    const extrasWeekly = (specialDiet ? SPECIAL_DIET_WEEKLY : 0) + (under16 ? UNDER_16_WEEKLY : 0);
    const accommodationTotal = (baseWeekly + extrasWeekly) * weeks;
    const airportCost = AIRPORT_OPTIONS.find((a) => a.key === airport)?.price || 0;
    const grandTotal = accommodationTotal + PLACEMENT_FEE + airportCost;
    return { baseWeekly, extrasWeekly, accommodationTotal, airportCost, grandTotal };
  }, [city, season, roomType, mealPlan, weeks, airport, specialDiet, under16]);

  return (
    <section id="cost-calculator" className="ts-dark ts-pricing-band">
      <div className="ts-pricing-wrap">
        <div className="ts-pricing-head-center">
          <h2>Student Cost Simulator (CAD)</h2>
          <p style={{ maxWidth: '54ch', margin: '8px auto 0', color: '#565169', fontSize: 14.5 }}>
            Estimate your full homestay budget in Canadian Dollars based on your city, room type, meal plan, and optional extras.
          </p>
        </div>

        <div className="ts-sim-card">
          <div className="ts-sim-controls">
            <div className="ts-sim-group">
              <span className="ts-sim-label">Canadian City</span>
              <div className="ts-sim-pills">
                {Object.entries(CITY_MULTIPLIER).map(([key, info]) => (
                  <button
                    key={key}
                    type="button"
                    className={city === key ? 'is-active' : ''}
                    onClick={() => setCity(key)}
                  >
                    {info.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ts-sim-two-col">
              <div className="ts-sim-group">
                <span className="ts-sim-label">Season</span>
                <div className="ts-sim-pills">
                  <button type="button" className={season === 'low' ? 'is-active' : ''} onClick={() => setSeason('low')}>
                    Low · Sep–Apr
                  </button>
                  <button type="button" className={season === 'high' ? 'is-active' : ''} onClick={() => setSeason('high')}>
                    High · May–Aug
                  </button>
                </div>
              </div>

              <div className="ts-sim-group">
                <span className="ts-sim-label">Room Type</span>
                <div className="ts-sim-pills">
                  <button type="button" className={roomType === 'private' ? 'is-active' : ''} onClick={() => setRoomType('private')}>
                    Private Room
                  </button>
                  <button type="button" className={roomType === 'shared' ? 'is-active' : ''} onClick={() => setRoomType('shared')}>
                    Shared Room
                  </button>
                </div>
              </div>
            </div>

            <div className="ts-sim-group">
              <span className="ts-sim-label">Meal Plan</span>
              <div className="ts-sim-pills">
                {MEAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={mealPlan === opt.key ? 'is-active' : ''}
                    onClick={() => setMealPlan(opt.key)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ts-sim-group">
              <div className="ts-sim-range-head">
                <label htmlFor="calc-weeks">Length of Stay</label>
                <strong className="tabular">{weeks} {weeks === 1 ? 'week' : 'weeks'}</strong>
              </div>
              <input
                id="calc-weeks"
                type="range"
                min={2}
                max={48}
                step={1}
                value={weeks}
                onChange={(e) => setWeeks(Number(e.target.value))}
                className="ts-sim-range"
              />
              <div className="ts-sim-range-scale tabular">
                <span>2 wks</span>
                <span>24 wks</span>
                <span>48 wks</span>
              </div>
            </div>

            <div className="ts-sim-group">
              <span className="ts-sim-label">Airport Transfer &amp; Supplements</span>
              <div className="ts-sim-pills">
                {AIRPORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={airport === opt.key ? 'is-active' : ''}
                    onClick={() => setAirport(opt.key)}
                  >
                    {opt.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={specialDiet ? 'is-active' : ''}
                  onClick={() => setSpecialDiet((v) => !v)}
                >
                  Special Diet (+$45/wk)
                </button>
                <button
                  type="button"
                  className={under16 ? 'is-active' : ''}
                  onClick={() => setUnder16((v) => !v)}
                >
                  Under 16 (+$35/wk)
                </button>
              </div>
            </div>
          </div>

          <div className="ts-sim-output">
            <span className="ts-sim-tag">Estimated Student Cost</span>
            <div className="ts-sim-big tabular">
              <strong>${calc.grandTotal.toLocaleString('en-CA')}</strong>
              <span>CAD total</span>
            </div>

            <div className="ts-sim-breakdown">
              <div>
                <span>Homestay ({weeks} wks × ${calc.baseWeekly + calc.extrasWeekly})</span>
                <strong className="tabular">${calc.accommodationTotal.toLocaleString('en-CA')} CAD</strong>
              </div>
              <div>
                <span>One-time Placement Fee</span>
                <strong className="tabular">${PLACEMENT_FEE} CAD</strong>
              </div>
              <div>
                <span>Airport Transfer</span>
                <strong className="tabular">${calc.airportCost} CAD</strong>
              </div>
            </div>

            <Link href="/join-us/student#join-form" className="ts-plan-btn is-primary" style={{ marginTop: 8 }}>
              Register with This Estimate →
            </Link>
            <Link href="/payment" className="ts-calc-sec-link">
              Already booked? Make a Payment →
            </Link>
            <p className="ts-sim-disclaimer">
              Estimates are indicative in CAD for {CITY_MULTIPLIER[city].label}. Final pricing is confirmed upon placement approval.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
