'use client';

import { useState } from 'react';

const WEEKLY_HOST_RATES = {
  low: { roomOnly: 245, halfBoard: 285, fullBoard: 310 },
  high: { roomOnly: 265, halfBoard: 310, fullBoard: 335 },
};

const MEAL_LABELS = {
  roomOnly: 'Room Only (No Meals)',
  halfBoard: 'Half Board (2 Meals/Day)',
  fullBoard: 'Full Board (3 Meals/Day)',
};

export default function HostIncomeSimulator() {
  const [students, setStudents] = useState(1);
  const [mealPlan, setMealPlan] = useState('halfBoard');
  const [season, setSeason] = useState('low');
  const [months, setMonths] = useState(6);

  const weeklyPerStudent = WEEKLY_HOST_RATES[season][mealPlan];
  const monthlyEstimate = Math.round(weeklyPerStudent * 4.33 * students);
  const totalEstimate = monthlyEstimate * months;

  return (
    <section id="income-simulator" className="ts-dark ts-pricing-band">
      <div className="ts-pricing-wrap">
        <div className="ts-pricing-head-center">
          <h2>Host Family Income Simulator (CAD)</h2>
          <p style={{ maxWidth: '52ch', margin: '8px auto 0', color: '#565169', fontSize: 14.5 }}>
            Estimate your monthly and seasonal income in Canadian Dollars based on your available rooms and meal plan.
          </p>
        </div>

        <div className="ts-sim-card">
          <div className="ts-sim-controls">
            <div className="ts-sim-group">
              <span className="ts-sim-label">Available Student Rooms</span>
              <div className="ts-sim-pills">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={students === n ? 'is-active' : ''}
                    onClick={() => setStudents(n)}
                  >
                    {n} {n === 1 ? 'Student' : 'Students'}
                  </button>
                ))}
              </div>
            </div>

            <div className="ts-sim-group">
              <span className="ts-sim-label">Meal Plan</span>
              <div className="ts-sim-pills">
                {Object.entries(MEAL_LABELS).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={mealPlan === key ? 'is-active' : ''}
                    onClick={() => setMealPlan(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ts-sim-group">
              <span className="ts-sim-label">Season</span>
              <div className="ts-sim-pills">
                <button
                  type="button"
                  className={season === 'low' ? 'is-active' : ''}
                  onClick={() => setSeason('low')}
                >
                  Low Season · Sep – Apr
                </button>
                <button
                  type="button"
                  className={season === 'high' ? 'is-active' : ''}
                  onClick={() => setSeason('high')}
                >
                  High Season · May – Aug
                </button>
              </div>
            </div>

            <div className="ts-sim-group">
              <div className="ts-sim-range-head">
                <label htmlFor="host-months-range">Hosting Duration</label>
                <strong className="tabular">{months} {months === 1 ? 'month' : 'months'}</strong>
              </div>
              <input
                id="host-months-range"
                type="range"
                min={1}
                max={12}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="ts-sim-range"
              />
              <div className="ts-sim-range-scale tabular">
                <span>1 mo</span>
                <span>6 mos</span>
                <span>12 mos</span>
              </div>
            </div>
          </div>

          <div className="ts-sim-output">
            <span className="ts-sim-tag">Estimated Host Compensation</span>
            <div className="ts-sim-big tabular">
              <strong>${monthlyEstimate.toLocaleString('en-CA')}</strong>
              <span>CAD / month</span>
            </div>

            <div className="ts-sim-breakdown">
              <div>
                <span>Per student / week</span>
                <strong className="tabular">${weeklyPerStudent} CAD</strong>
              </div>
              <div>
                <span>{months}-month total</span>
                <strong className="tabular">${totalEstimate.toLocaleString('en-CA')} CAD</strong>
              </div>
              <div>
                <span>Payout method</span>
                <strong>Direct CAD Deposit / Interac</strong>
              </div>
            </div>

            <a href="#register-host" className="ts-plan-btn is-primary" style={{ marginTop: 8 }}>
              Apply as a Host Family →
            </a>
            <p className="ts-sim-disclaimer">
              Estimates are indicative in CAD for Toronto, Montreal &amp; Vancouver. Final compensation is confirmed during your home visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
