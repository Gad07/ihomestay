'use client';

import Link from 'next/link';
import { useState } from 'react';

const FORM_KEYS = ['payment', 'student', 'host', 'agency', 'school', 'contact'];
const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'tel', label: 'Phone / WhatsApp' },
  { value: 'date', label: 'Date' },
  { value: 'number', label: 'Number' },
  { value: 'select', label: 'Dropdown (Select)' },
  { value: 'textarea', label: 'Long Text (Textarea)' },
];

function extractIframeUrl(raw) {
  const val = String(raw || '').trim();
  const match = /src=["']([^"']+)["']/i.exec(val);
  return match ? match[1].trim() : val;
}

export default function AdminFormsTab({ forms, onChange }) {
  const [activeKey, setActiveKey] = useState('payment');
  const [showPreview, setShowPreview] = useState(false);
  const current = forms[activeKey];

  if (!current) return null;

  const isPayment = activeKey === 'payment';

  const updateForm = (patch) => {
    onChange({
      ...forms,
      [activeKey]: { ...current, ...patch },
    });
  };

  const updateField = (idx, patch) => {
    const nextFields = (current.fields || []).map((f, i) => (i === idx ? { ...f, ...patch } : f));
    updateForm({ fields: nextFields });
  };

  const moveField = (idx, dir) => {
    const list = current.fields || [];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    [next[idx], next[target]] = [next[target], next[idx]];
    updateForm({ fields: next });
  };

  const removeField = (idx) => {
    updateForm({ fields: (current.fields || []).filter((_, i) => i !== idx) });
  };

  const addField = () => {
    const list = current.fields || [];
    const count = list.length + 1;
    updateForm({
      fields: [
        ...list,
        {
          name: `customField${count}`,
          label: `New Field ${count}`,
          type: 'text',
          required: false,
          placeholder: '',
          full: false,
        },
      ],
    });
  };

  return (
    <div className="ts-adm-section">
      <div className="ts-adm-card-head">
        <div>
          <h2>Embedded Forms Manager</h2>
          <p>Change the embedded iframe URLs (JotForm, iHomeHub, Homebor, Typeform) or switch any form between Embedded and Native mode.</p>
        </div>
        {current.pagePath && (
          <Link href={current.pagePath} target="_blank" className="ts-adm-btn-sec">
            Open {current.pagePath} ↗
          </Link>
        )}
      </div>

      {/* Form selector pills */}
      <div className="ts-adm-subtabs" role="tablist" aria-label="Select form to edit">
        {FORM_KEYS.map((key) => {
          const item = forms[key];
          if (!item) return null;
          const isEmbed = item.mode === 'embed';
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeKey === key}
              className={`ts-adm-subtab ${activeKey === key ? 'is-active' : ''}`}
              onClick={() => {
                setActiveKey(key);
                setShowPreview(false);
              }}
            >
              <span>{item.label}</span>
              <span className={`ts-adm-nav-pill ${isEmbed ? 'is-on' : ''}`} style={{ marginLeft: 8 }}>
                {isEmbed ? 'EMBED' : 'NATIVE'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Embed Configuration Card */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Embedded Form (JotForm / iHomeHub / Homebor)</span>

        {!isPayment && (
          <div className="ts-adm-mode-bar" style={{ marginBottom: 18 }}>
            <div className="ts-adm-mode-pills" role="radiogroup" aria-label="Form display mode">
              <button
                type="button"
                className={`ts-adm-mode-pill ${current.mode === 'embed' ? 'is-active' : ''}`}
                onClick={() => updateForm({ mode: 'embed' })}
              >
                Embedded Form (iframe)
              </button>
              <button
                type="button"
                className={`ts-adm-mode-pill ${current.mode !== 'embed' ? 'is-active' : ''}`}
                onClick={() => updateForm({ mode: 'native' })}
              >
                Native Site Form
              </button>
            </div>
          </div>
        )}

        <div className="ts-adm-grid-2">
          <div className="ts-adm-field ts-adm-full">
            <label htmlFor="adm-embed-url">Embedded Form URL (or paste full &lt;iframe&gt; snippet)</label>
            <input
              id="adm-embed-url"
              type="text"
              placeholder="https://form.jotform.com/... or https://app.ihomestay.ca/..."
              value={current.embedUrl || ''}
              onChange={(e) => updateForm({ embedUrl: extractIframeUrl(e.target.value) })}
            />
            <small>
              Supports JotForm, iHomeHub (`app.ihomestay.ca` / `app.ihomehub.ca`), Google Forms, and Typeform. Pasting an &lt;iframe&gt; tag automatically extracts its URL.
            </small>
          </div>

          <div className="ts-adm-field">
            <div className="ts-adm-range-head">
              <label htmlFor="adm-embed-height">Embed Height</label>
              <span className="ts-adm-range-val tabular">{current.embedHeight || 680}px</span>
            </div>
            <input
              id="adm-embed-height"
              type="range"
              className="ts-adm-range"
              min="360"
              max="1600"
              step="20"
              value={current.embedHeight || 680}
              onChange={(e) => updateForm({ embedHeight: Number(e.target.value) })}
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-embed-fallback">Fallback Link Label</label>
            <input
              id="adm-embed-fallback"
              type="text"
              value={current.fallbackLabel || ''}
              onChange={(e) => updateForm({ fallbackLabel: e.target.value })}
              placeholder="Open form in a new tab ↗"
            />
          </div>
        </div>

        {current.embedUrl && (
          <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="ts-adm-btn-sec" onClick={() => setShowPreview((v) => !v)}>
              {showPreview ? 'Hide Live Iframe Preview' : 'Test / Preview Embedded Iframe'}
            </button>
            <a href={current.embedUrl} target="_blank" rel="noopener noreferrer" className="ts-adm-btn-ghost">
              Open URL directly ↗
            </a>
          </div>
        )}

        {showPreview && current.embedUrl && (
          <div className="ts-adm-browser-frame" style={{ marginTop: 16 }}>
            <div className="ts-adm-browser-bar">
              <span className="ts-adm-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="ts-adm-browser-url">{current.embedUrl}</span>
              <span className="ts-adm-status-chip is-on">{current.embedHeight || 680}px</span>
            </div>
            <iframe
              key={current.embedUrl}
              title={`Preview ${current.label}`}
              src={current.embedUrl}
              style={{ width: '100%', height: `${Math.min(current.embedHeight || 560, 620)}px`, border: 'none', display: 'block', background: '#FFFFFF' }}
            />
          </div>
        )}
      </div>

      {/* Native Form Fields Editor (shown only when Native mode is selected) */}
      {!isPayment && current.mode !== 'embed' && (
        <div className="ts-adm-subcard">
          <div className="ts-adm-fields-head">
            <span className="ts-adm-label" style={{ marginBottom: 0 }}>
              Native Form Fields ({(current.fields || []).length})
            </span>
            <button type="button" className="ts-adm-btn-primary" onClick={addField}>
              + Add Field
            </button>
          </div>

          <div className="ts-adm-grid-2" style={{ marginBottom: 16 }}>
            <div className="ts-adm-field">
              <label htmlFor="adm-form-cta">Submit Button Text</label>
              <input
                id="adm-form-cta"
                type="text"
                value={current.cta || ''}
                onChange={(e) => updateForm({ cta: e.target.value })}
              />
            </div>
            <div className="ts-adm-field">
              <label htmlFor="adm-form-hint">Footer Helper Note</label>
              <input
                id="adm-form-hint"
                type="text"
                value={current.nextHint || ''}
                onChange={(e) => updateForm({ nextHint: e.target.value })}
              />
            </div>
          </div>

          <div className="ts-adm-list">
            {(current.fields || []).map((field, idx) => (
              <div key={`${activeKey}-${idx}`} className="ts-adm-field-card">
                <div className="ts-adm-field-card-top">
                  <span className="ts-adm-field-idx tabular">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="ts-adm-grid-3" style={{ flex: 1 }}>
                    <div className="ts-adm-field">
                      <label htmlFor={`f-lbl-${idx}`}>Field Label</label>
                      <input
                        id={`f-lbl-${idx}`}
                        type="text"
                        value={field.label}
                        onChange={(e) => updateField(idx, { label: e.target.value })}
                      />
                    </div>
                    <div className="ts-adm-field">
                      <label htmlFor={`f-name-${idx}`}>Field Key (API)</label>
                      <input
                        id={`f-name-${idx}`}
                        type="text"
                        value={field.name}
                        onChange={(e) => updateField(idx, { name: e.target.value.replaceAll(/[^a-zA-Z0-9_-]/g, '') })}
                      />
                    </div>
                    <div className="ts-adm-field">
                      <label htmlFor={`f-type-${idx}`}>Input Type</label>
                      <select
                        id={`f-type-${idx}`}
                        value={field.type}
                        onChange={(e) => {
                          const nextType = e.target.value;
                          updateField(idx, {
                            type: nextType,
                            options: nextType === 'select' && !field.options?.length ? ['Option 1', 'Option 2'] : field.options,
                          });
                        }}
                      >
                        {FIELD_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="ts-adm-row-actions">
                    <button type="button" className="ts-adm-ico-btn" aria-label="Move field up" onClick={() => moveField(idx, -1)} disabled={idx === 0}>
                      ↑
                    </button>
                    <button type="button" className="ts-adm-ico-btn" aria-label="Move field down" onClick={() => moveField(idx, 1)} disabled={idx === (current.fields || []).length - 1}>
                      ↓
                    </button>
                    <button type="button" className="ts-adm-ico-btn is-danger" aria-label="Delete field" onClick={() => removeField(idx)}>
                      ✕
                    </button>
                  </div>
                </div>

                <div className="ts-adm-field-card-bottom">
                  {field.type === 'select' ? (
                    <div className="ts-adm-field" style={{ flex: 1 }}>
                      <label htmlFor={`f-opts-${idx}`}>Dropdown Options (comma separated)</label>
                      <input
                        id={`f-opts-${idx}`}
                        type="text"
                        value={(field.options || []).join(', ')}
                        onChange={(e) =>
                          updateField(idx, {
                            options: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </div>
                  ) : (
                    <div className="ts-adm-field" style={{ flex: 1 }}>
                      <label htmlFor={`f-ph-${idx}`}>Placeholder</label>
                      <input
                        id={`f-ph-${idx}`}
                        type="text"
                        value={field.placeholder || ''}
                        onChange={(e) => updateField(idx, { placeholder: e.target.value })}
                      />
                    </div>
                  )}

                  <div className="ts-adm-checks-inline">
                    <label className="ts-adm-mini-check">
                      <input
                        type="checkbox"
                        checked={Boolean(field.required)}
                        onChange={(e) => updateField(idx, { required: e.target.checked })}
                      />
                      <span>Required</span>
                    </label>
                    <label className="ts-adm-mini-check">
                      <input
                        type="checkbox"
                        checked={Boolean(field.full)}
                        onChange={(e) => updateField(idx, { full: e.target.checked })}
                      />
                      <span>Full width</span>
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
