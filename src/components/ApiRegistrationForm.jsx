'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SITE_CONTACT } from '@/data/ihomestayData';

const FORM_SCHEMAS = {
  student: {
    cta: 'Submit Student Application',
    nextHint: 'After submitting, you can proceed directly to CAD payment or wait for your placement advisor.',
    showPaymentNext: true,
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', required: true, placeholder: 'First name' },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true, placeholder: 'Last name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'student@email.com' },
      { name: 'whatsapp', label: 'WhatsApp / Phone', type: 'tel', required: true, placeholder: '+1 (416) 000-0000' },
      {
        name: 'city',
        label: 'Canadian City',
        type: 'select',
        required: true,
        options: ['Toronto', 'Montreal', 'Vancouver', 'Calgary (2027)', 'Ottawa (2027)'],
      },
      {
        name: 'program',
        label: 'Accommodation Program',
        type: 'select',
        required: true,
        options: ['Homestay', 'Co-Living', 'Residence', 'Leasing Program', 'Camps', 'Personalized'],
      },
      {
        name: 'mealPlan',
        label: 'Meal Plan',
        type: 'select',
        required: true,
        options: ['Half Board (2 meals/day)', 'Full Board (3 meals/day)', 'No Meals (Room Only)'],
      },
      { name: 'arrivalDate', label: 'Estimated Check-in Date', type: 'date', required: true },
      { name: 'school', label: 'School / College / University', type: 'text', required: false, placeholder: 'e.g. UofT, ILAC, McGill' },
      {
        name: 'airportPickup',
        label: 'Airport Pickup Needed?',
        type: 'select',
        required: false,
        options: ['Yes — One-Way Pickup', 'Yes — Round Trip', 'No Airport Transfer Needed'],
      },
      {
        name: 'notes',
        label: 'Preferences, Diet, Allergies or Notes',
        type: 'textarea',
        required: false,
        full: true,
        placeholder: 'Dietary restrictions, pets, smoking preferences, agency name, or special requests…',
      },
    ],
  },
  host: {
    cta: 'Submit Host Family Application',
    nextHint: 'Our Toronto coordinator will contact you within 24–48h to schedule your in-home visit.',
    showPaymentNext: false,
    fields: [
      { name: 'fullName', label: 'Primary Host Full Name', type: 'text', required: true, placeholder: 'Full name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'family@email.com' },
      { name: 'whatsapp', label: 'Phone / WhatsApp', type: 'tel', required: true, placeholder: '+1 (416) 000-0000' },
      {
        name: 'city',
        label: 'City',
        type: 'select',
        required: true,
        options: ['Toronto / GTA', 'Montreal', 'Vancouver / Lower Mainland', 'Calgary', 'Ottawa'],
      },
      { name: 'address', label: 'Street Address & Postal Code', type: 'text', required: true, placeholder: 'e.g. Eglinton Ave W, M5N 1A4' },
      {
        name: 'bedrooms',
        label: 'Available Student Bedrooms',
        type: 'select',
        required: true,
        options: ['1 Bedroom', '2 Bedrooms', '3+ Bedrooms'],
      },
      {
        name: 'transit',
        label: 'Nearest Subway / Transit Line',
        type: 'text',
        required: true,
        placeholder: 'e.g. 5 min walk to TTC Eglinton Station',
      },
      {
        name: 'mealOption',
        label: 'Meals You Can Provide',
        type: 'select',
        required: true,
        options: ['Half Board (2 meals/day)', 'Full Board (3 meals/day)', 'Room Only', 'Flexible'],
      },
      {
        name: 'notes',
        label: 'Tell Us About Your Household',
        type: 'textarea',
        required: false,
        full: true,
        placeholder: 'Household members, pets, languages spoken, student age preferences…',
      },
    ],
  },
  agency: {
    cta: 'Register Agency Partner',
    nextHint: 'Once reviewed, iHomeHub sends your net CAD rate card, partner agreement, and portal login.',
    showPaymentNext: false,
    fields: [
      { name: 'organization', label: 'Agency Name', type: 'text', required: true, placeholder: 'Your educational agency' },
      { name: 'contactName', label: 'Contact Full Name', type: 'text', required: true, placeholder: 'Full name & role' },
      { name: 'email', label: 'Work Email', type: 'email', required: true, placeholder: 'partner@agency.com' },
      { name: 'whatsapp', label: 'WhatsApp / Phone', type: 'tel', required: true, placeholder: '+52 / +55 / +1 …' },
      { name: 'country', label: 'Country / Market', type: 'text', required: true, placeholder: 'e.g. Mexico, Brazil, Colombia, Japan' },
      {
        name: 'volume',
        label: 'Estimated Students / Year',
        type: 'select',
        required: true,
        options: ['1 – 20 students/year', '21 – 75 students/year', '76 – 200 students/year', '200+ students/year'],
      },
      { name: 'website', label: 'Agency Website', type: 'text', required: false, placeholder: 'https://…' },
      {
        name: 'cities',
        label: 'Target Canadian Cities',
        type: 'select',
        required: true,
        options: ['Toronto, Montreal & Vancouver', 'Toronto only', 'Montreal only', 'Vancouver only'],
      },
      {
        name: 'notes',
        label: 'Programs & Partnership Notes',
        type: 'textarea',
        required: false,
        full: true,
        placeholder: 'Homestay, Co-Living, summer camps, net CAD rates request…',
      },
    ],
  },
  school: {
    cta: 'Request School Proposal',
    nextHint: 'Our institutional partnerships director will prepare a tailored CAD proposal and cohort plan.',
    showPaymentNext: false,
    fields: [
      { name: 'organization', label: 'School / College / Camp Name', type: 'text', required: true, placeholder: 'Institution name' },
      { name: 'contactName', label: 'Director / Coordinator Name', type: 'text', required: true, placeholder: 'Full name & title' },
      { name: 'email', label: 'Institutional Email', type: 'email', required: true, placeholder: 'housing@school.edu' },
      { name: 'whatsapp', label: 'Phone / WhatsApp', type: 'tel', required: true, placeholder: '+1 (416) 000-0000' },
      {
        name: 'schoolType',
        label: 'Institution Type',
        type: 'select',
        required: true,
        options: ['Language School', 'High School / Secondary', 'College / University', 'Summer / Youth Camp'],
      },
      {
        name: 'groupSize',
        label: 'Cohort / Annual Student Volume',
        type: 'select',
        required: true,
        options: ['10 – 30 students', '31 – 100 students', '101 – 300 students', '300 – 500+ students'],
      },
      { name: 'campusCity', label: 'Campus City & Area', type: 'text', required: true, placeholder: 'e.g. Downtown Toronto / Yonge & Bloor' },
      { name: 'intakeDate', label: 'Next Intake / Camp Date', type: 'date', required: false },
      {
        name: 'notes',
        label: 'Program Scope & Logistics Needed',
        type: 'textarea',
        required: false,
        full: true,
        placeholder: 'Homestay matching, airport transfers, custodianship, weekend excursions…',
      },
    ],
  },
};

export default function ApiRegistrationForm({
  formType = 'student',
  fallbackUrl,
  fallbackLabel = 'Open legacy portal form ↗',
}) {
  const schema = FORM_SCHEMAS[formType] || FORM_SCHEMAS.student;
  const initial = {};
  for (const f of schema.fields) {
    initial[f.name] = f.type === 'select' ? f.options[0] : '';
  }

  const [values, setValues] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType, fields: values }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Please check your details and try again.');
      } else {
        setResult(data);
      }
    } catch (_) {
      setError('Connection error. Please try again or contact us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="ts-api-success" role="status" aria-live="polite">
        <span className="ts-api-ref tabular">Reference #{result.referenceId}</span>
        <h3>Application received</h3>
        <p>{result.message}</p>
        <div className="ts-api-success-actions">
          {schema.showPaymentNext && (
            <Link href="/payment" className="ts-plan-btn is-primary" style={{ width: 'auto', padding: '12px 24px' }}>
              Continue to CAD Payment →
            </Link>
          )}
          <button
            type="button"
            className="ts-api-reset-btn"
            onClick={() => {
              setResult(null);
              setValues(initial);
            }}
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="ts-api-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="_hp"
        value={values._hp || ''}
        onChange={(e) => handleChange('_hp', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="ts-hp-field"
      />
      <div className="ts-api-grid">
        {schema.fields.map((f) => (
          <div key={f.name} className={`ts-est-field ${f.full ? 'ts-api-full' : ''}`}>
            <label htmlFor={`api-${formType}-${f.name}`}>
              {f.label}
              {f.required ? ' *' : ''}
            </label>
            {f.type === 'select' ? (
              <select
                id={`api-${formType}-${f.name}`}
                required={f.required}
                value={values[f.name]}
                onChange={(e) => handleChange(f.name, e.target.value)}
              >
                {f.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea
                id={`api-${formType}-${f.name}`}
                rows={3}
                className="ts-textarea"
                required={f.required}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={(e) => handleChange(f.name, e.target.value)}
              />
            ) : (
              <input
                id={`api-${formType}-${f.name}`}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={(e) => handleChange(f.name, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>

      {error && <div className="ts-api-error">{error}</div>}

      <div className="ts-api-footer">
        <p className="ts-api-hint">{schema.nextHint}</p>
        <button type="submit" disabled={submitting} className="ts-plan-btn is-primary ts-api-submit">
          {submitting ? 'Sending…' : `${schema.cta} →`}
        </button>
      </div>

      {fallbackUrl && (
        <div className="ts-jotform-fallback" style={{ marginTop: 18, borderRadius: 10 }}>
          <span>Need the direct iHomeHub / JotForm portal?</span>
          <a href={fallbackUrl} target="_blank" rel="noopener noreferrer">
            {fallbackLabel}
          </a>
        </div>
      )}
    </form>
  );
}
