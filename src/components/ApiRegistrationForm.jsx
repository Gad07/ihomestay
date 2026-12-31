'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_FORMS_CONFIG } from '@/data/defaultSiteConfig';
import { useSiteConfig } from './SiteConfigProvider';

const JOTFORM_ORIGINS = new Set([
  'https://form.jotform.com',
  'https://pci.jotform.com',
  'https://submit.jotform.com',
]);

function buildInitialValues(fields) {
  const init = {};
  for (const f of fields) {
    init[f.name] = f.type === 'select' ? (f.options?.[0] || '') : '';
  }
  return init;
}

export default function ApiRegistrationForm({
  formType = 'student',
  fallbackUrl,
  fallbackLabel = 'Open legacy portal form ↗',
}) {
  const { config } = useSiteConfig();
  const schema = config?.forms?.[formType] || DEFAULT_FORMS_CONFIG[formType] || DEFAULT_FORMS_CONFIG.student;

  const initial = useMemo(() => buildInitialValues(schema.fields || []), [schema.fields]);
  const [values, setValues] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [dynamicHeight, setDynamicHeight] = useState(null);

  const isEmbedMode = schema.mode === 'embed' && Boolean(schema.embedUrl);

  useEffect(() => {
    if (!isEmbedMode) return undefined;
    const onMessage = (e) => {
      if (!JOTFORM_ORIGINS.has(e.origin)) return;
      if (typeof e.data !== 'string') return;
      const args = e.data.split(':');
      if (args[0] === 'setHeight' && args[1]) {
        const next = Number.parseInt(args[1], 10);
        if (!Number.isNaN(next) && next > 220) {
          setDynamicHeight(next + 32);
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isEmbedMode]);

  if (isEmbedMode) {
    const iframeHeight = dynamicHeight ?? (Number(schema.embedHeight) || 720);
    return (
      <div>
        <div className="ts-pay-frame-wrap">
          <iframe
            key={schema.embedUrl}
            title={schema.label || `iHomestay ${formType} form`}
            src={schema.embedUrl}
            width="100%"
            allow="payment *; geolocation; microphone; camera; fullscreen"
            className="ts-jotform-frame"
            style={{ width: '100%', minWidth: '100%', height: `${iframeHeight}px`, border: 'none', display: 'block' }}
          />
        </div>
        <div className="ts-jotform-fallback" style={{ marginTop: 14, borderRadius: 10 }}>
          <span>Having trouble viewing the embedded form?</span>
          <a href={schema.embedUrl} target="_blank" rel="noopener noreferrer">
            {schema.fallbackLabel || fallbackLabel}
          </a>
        </div>
      </div>
    );
  }

  const getVal = (f) => {
    if (Object.prototype.hasOwnProperty.call(values, f.name)) return values[f.name];
    return f.type === 'select' ? (f.options?.[0] || '') : '';
  };

  const handleChange = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const payloadFields = {};
      for (const f of schema.fields) {
        payloadFields[f.name] = getVal(f);
      }
      if (values._hp) payloadFields._hp = values._hp;

      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType, fields: payloadFields }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Please check your details and try again.');
      } else {
        setResult(data);
      }
    } catch {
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

  const effectiveFallback = schema.embedUrl || fallbackUrl;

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
                value={getVal(f)}
                onChange={(e) => handleChange(f.name, e.target.value)}
              >
                {(f.options || []).map((opt) => (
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
                value={getVal(f)}
                onChange={(e) => handleChange(f.name, e.target.value)}
              />
            ) : (
              <input
                id={`api-${formType}-${f.name}`}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                value={getVal(f)}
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

      {effectiveFallback && (
        <div className="ts-jotform-fallback" style={{ marginTop: 18, borderRadius: 10 }}>
          <span>Need the direct iHomeHub / JotForm portal?</span>
          <a href={effectiveFallback} target="_blank" rel="noopener noreferrer">
            {schema.fallbackLabel || fallbackLabel}
          </a>
        </div>
      )}
    </form>
  );
}
