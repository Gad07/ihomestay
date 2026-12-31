'use client';

import { useState } from 'react';

export default function AdminPartnersTab({ partners, onChange, onUpload }) {
  const [newName, setNewName] = useState('');
  const [newSrc, setNewSrc] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const items = partners.items || [];
  const update = (patch) => onChange({ ...partners, ...patch });

  const updateItem = (idx, patch) => {
    const next = items.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    update({ items: next });
  };

  const moveItem = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    update({ items: next });
  };

  const removeItem = (idx) => {
    update({ items: items.filter((_, i) => i !== idx) });
  };

  const handleUploadNew = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const url = await onUpload(file, 'partners');
      setNewSrc(url);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newSrc.trim()) {
      setError('Please enter a partner name and upload or paste a logo URL.');
      return;
    }
    setError('');
    update({
      items: [
        ...items,
        {
          id: `partner-${Date.now().toString(36)}`,
          name: newName.trim(),
          src: newSrc.trim(),
          url: newUrl.trim(),
          active: true,
        },
      ],
    });
    setNewName('');
    setNewSrc('');
    setNewUrl('');
  };

  return (
    <div className="ts-adm-section">
      <div className="ts-adm-card-head">
        <div>
          <h2>Partners Carousel (Aliados)</h2>
          <p>Add, reorder, hide, or replace school and agency logos displayed on the Home marquee.</p>
        </div>
        <label className="ts-adm-switch-wrap">
          <span className="ts-adm-switch">
            <input
              type="checkbox"
              checked={partners.enabled !== false}
              onChange={(e) => update({ enabled: e.target.checked })}
            />
            <span className="ts-adm-switch-track" />
          </span>
          <span className="ts-adm-switch-label">{partners.enabled !== false ? 'Visible on Home' : 'Hidden'}</span>
        </label>
      </div>

      <div className="ts-adm-grid-2" style={{ marginBottom: 20 }}>
        <div className="ts-adm-field">
          <label htmlFor="adm-part-title">Section Kicker Title</label>
          <input
            id="adm-part-title"
            type="text"
            value={partners.title || 'Trusted Partners'}
            onChange={(e) => update({ title: e.target.value })}
          />
        </div>
        <div className="ts-adm-field">
          <div className="ts-adm-range-head">
            <label htmlFor="adm-part-speed">Marquee Speed</label>
            <span className="ts-adm-range-val tabular">{partners.speedSeconds ?? 32}s</span>
          </div>
          <input
            id="adm-part-speed"
            type="range"
            className="ts-adm-range"
            min="12"
            max="80"
            step="2"
            value={partners.speedSeconds ?? 32}
            onChange={(e) => update({ speedSeconds: Number(e.target.value) })}
          />
        </div>
      </div>

      {/* Add Partner Form */}
      <form className="ts-adm-add-box" onSubmit={handleAdd}>
        <h3>Add New Partner</h3>
        <div className="ts-adm-grid-3">
          <div className="ts-adm-field">
            <label htmlFor="adm-new-p-name">Partner Name *</label>
            <input
              id="adm-new-p-name"
              type="text"
              placeholder="e.g. Link Education (LET)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </div>
          <div className="ts-adm-field">
            <label htmlFor="adm-new-p-src">Logo Path or Upload *</label>
            <input
              id="adm-new-p-src"
              type="text"
              placeholder="/images/partners/..."
              value={newSrc}
              onChange={(e) => setNewSrc(e.target.value)}
            />
            <label className="ts-adm-dropzone" htmlFor="adm-new-p-file" style={{ marginTop: 6 }}>
              <input
                id="adm-new-p-file"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                disabled={uploading}
                onChange={handleUploadNew}
              />
              <span className="ts-adm-dropzone-ico" aria-hidden="true">↑</span>
              <span>
                <strong>{uploading ? 'Uploading logo…' : 'Upload partner logo'}</strong>
                <small>PNG, JPG or WEBP · Max 5 MB</small>
              </span>
            </label>
          </div>
          <div className="ts-adm-field">
            <label htmlFor="adm-new-p-url">Website Link (optional)</label>
            <input
              id="adm-new-p-url"
              type="url"
              placeholder="https://partner-site.com"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
            />
          </div>
        </div>
        {error && <p className="ts-adm-err">{error}</p>}
        <button type="submit" className="ts-adm-btn-primary" disabled={uploading}>
          + Add Partner to Carousel
        </button>
      </form>

      {/* Partner List */}
      <div className="ts-adm-list">
        {items.map((item, idx) => (
          <div key={item.id || idx} className={`ts-adm-partner-row ${item.active === false ? 'is-muted' : ''}`}>
            <div className="ts-adm-partner-thumb">
              <img src={item.src} alt={item.name} />
            </div>
            <div className="ts-adm-partner-inputs">
              <input
                type="text"
                aria-label={`Partner ${idx + 1} name`}
                value={item.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                placeholder="Partner name"
              />
              <input
                type="text"
                aria-label={`Partner ${idx + 1} logo URL`}
                value={item.src}
                onChange={(e) => updateItem(idx, { src: e.target.value })}
                placeholder="Logo image URL"
              />
              <input
                type="url"
                aria-label={`Partner ${idx + 1} website URL`}
                value={item.url || ''}
                onChange={(e) => updateItem(idx, { url: e.target.value })}
                placeholder="Optional link https://..."
              />
            </div>
            <div className="ts-adm-row-actions">
              <label className="ts-adm-mini-check">
                <input
                  type="checkbox"
                  checked={item.active !== false}
                  onChange={(e) => updateItem(idx, { active: e.target.checked })}
                />
                <span>Show</span>
              </label>
              <button type="button" className="ts-adm-ico-btn" aria-label="Move up" onClick={() => moveItem(idx, -1)} disabled={idx === 0}>
                ↑
              </button>
              <button type="button" className="ts-adm-ico-btn" aria-label="Move down" onClick={() => moveItem(idx, 1)} disabled={idx === items.length - 1}>
                ↓
              </button>
              <button type="button" className="ts-adm-ico-btn is-danger" aria-label="Remove partner" onClick={() => removeItem(idx)}>
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
