'use client';

import { useState } from 'react';
import { PromoPopupCard } from '@/components/ConfigurablePopup';

export default function AdminPopupTab({ popup, onChange, onUpload }) {
  const [uploading, setUploading] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  const update = (patch) => onChange({ ...popup, ...patch });

  const handleUpload = async (e, folder, key) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(key);
    setUploadError('');
    try {
      const url = await onUpload(file, folder);
      update({ [key]: url, enabled: true });
    } catch (err) {
      setUploadError(err.message || 'Upload failed.');
    } finally {
      setUploading('');
      e.target.value = '';
    }
  };

  return (
    <div className="ts-adm-section">
      <div className="ts-adm-card-head">
        <div>
          <h2>Configurable Site Pop-Up</h2>
          <p>Show announcements, seasonal promos, or registration calls-to-action with image or LottieFiles animation.</p>
        </div>
        <div className="ts-adm-head-actions">
          <button type="button" className="ts-adm-btn-sec" onClick={() => setPreviewOpen(true)}>
            Full-Screen Preview
          </button>
          <label className="ts-adm-switch-wrap">
            <span className="ts-adm-switch">
              <input
                type="checkbox"
                checked={Boolean(popup.enabled)}
                onChange={(e) => update({ enabled: e.target.checked })}
              />
              <span className="ts-adm-switch-track" />
            </span>
            <span className="ts-adm-switch-label">{popup.enabled ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>
      </div>

      {/* Inline Live Preview */}
      <div className="ts-adm-browser-frame">
        <div className="ts-adm-browser-bar">
          <span className="ts-adm-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="ts-adm-browser-url">ihomestay.ca · Live Pop-Up Preview</span>
          <span className={`ts-adm-status-chip ${popup.enabled ? 'is-on' : ''}`}>
            {popup.enabled ? 'Active' : 'Hidden'}
          </span>
        </div>
        <div className="ts-adm-popup-stage">
          <PromoPopupCard popup={popup} onClose={() => {}} />
        </div>
      </div>

      {/* Card 1: Content & Copy */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Content &amp; Copy</span>
        <div className="ts-adm-grid-2">
          <div className="ts-adm-field">
            <label htmlFor="adm-pop-badge">Top Badge / Kicker</label>
            <input
              id="adm-pop-badge"
              type="text"
              value={popup.badge || ''}
              onChange={(e) => update({ badge: e.target.value })}
              placeholder="e.g. 2027 Applications Open"
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-title">Headline</label>
            <input
              id="adm-pop-title"
              type="text"
              value={popup.title || ''}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="Pop-up headline"
            />
          </div>

          <div className="ts-adm-field ts-adm-full">
            <label htmlFor="adm-pop-desc">Description</label>
            <textarea
              id="adm-pop-desc"
              rows={3}
              value={popup.description || ''}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Short message for visitors…"
            />
          </div>
        </div>
      </div>

      {/* Card 2: Media (Image or LottieFiles) */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Media (Image or LottieFiles)</span>
        <div className="ts-adm-grid-2">
          <div className="ts-adm-field">
            <label htmlFor="adm-pop-img">Image URL</label>
            <input
              id="adm-pop-img"
              type="text"
              value={popup.imageUrl || ''}
              onChange={(e) => update({ imageUrl: e.target.value })}
              placeholder="/images/heroes/students-canada-pennant.jpeg"
            />
            <label className="ts-adm-dropzone" htmlFor="adm-pop-img-file" style={{ marginTop: 6 }}>
              <input
                id="adm-pop-img-file"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                disabled={Boolean(uploading)}
                onChange={(e) => handleUpload(e, 'uploads', 'imageUrl')}
              />
              <span className="ts-adm-dropzone-ico" aria-hidden="true">↑</span>
              <span>
                <strong>{uploading === 'imageUrl' ? 'Uploading image…' : 'Upload banner image'}</strong>
                <small>PNG, JPG, WEBP or GIF · Max 5 MB</small>
              </span>
            </label>
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-lottie">Optional LottieFiles JSON URL (overrides image)</label>
            <input
              id="adm-pop-lottie"
              type="text"
              value={popup.lottieUrl || ''}
              onChange={(e) => update({ lottieUrl: e.target.value })}
              placeholder="https://assets2.lottiefiles.com/packages/..."
            />
            <label className="ts-adm-dropzone" htmlFor="adm-pop-lottie-file" style={{ marginTop: 6 }}>
              <input
                id="adm-pop-lottie-file"
                type="file"
                accept=".json,application/json"
                disabled={Boolean(uploading)}
                onChange={(e) => handleUpload(e, 'lottie', 'lottieUrl')}
              />
              <span className="ts-adm-dropzone-ico" aria-hidden="true">↑</span>
              <span>
                <strong>{uploading === 'lottieUrl' ? 'Uploading Lottie…' : 'Upload Lottie (.json)'}</strong>
                <small>Replaces static image with vector animation</small>
              </span>
            </label>
          </div>
        </div>
        {uploadError && <p className="ts-adm-err" style={{ marginTop: 10 }}>{uploadError}</p>}
      </div>

      {/* Card 3: Buttons & Display Rules */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Buttons &amp; Display Rules</span>
        <div className="ts-adm-grid-2">
          <div className="ts-adm-field">
            <label htmlFor="adm-pop-cta-label">Primary Button Label</label>
            <input
              id="adm-pop-cta-label"
              type="text"
              value={popup.ctaLabel || ''}
              onChange={(e) => update({ ctaLabel: e.target.value })}
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-cta-href">Primary Button Link</label>
            <input
              id="adm-pop-cta-href"
              type="text"
              value={popup.ctaHref || ''}
              onChange={(e) => update({ ctaHref: e.target.value })}
              placeholder="/join-us/student"
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-sec-label">Secondary Link Label (optional)</label>
            <input
              id="adm-pop-sec-label"
              type="text"
              value={popup.secondaryLabel || ''}
              onChange={(e) => update({ secondaryLabel: e.target.value })}
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-sec-href">Secondary Link URL</label>
            <input
              id="adm-pop-sec-href"
              type="text"
              value={popup.secondaryHref || ''}
              onChange={(e) => update({ secondaryHref: e.target.value })}
              placeholder="/services/homestay"
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-pages">Show On Pages</label>
            <select
              id="adm-pop-pages"
              value={popup.pages || 'all'}
              onChange={(e) => update({ pages: e.target.value })}
            >
              <option value="all">All public pages</option>
              <option value="home">Home page only</option>
              <option value="services">Services pages only</option>
              <option value="join-us">Join Us pages only</option>
            </select>
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-pop-freq">Display Frequency</label>
            <select
              id="adm-pop-freq"
              value={popup.frequency || 'once_session'}
              onChange={(e) => update({ frequency: e.target.value })}
            >
              <option value="once_session">Once per browser session</option>
              <option value="once_day">Once every 24 hours</option>
              <option value="always">Every page visit (testing)</option>
            </select>
          </div>

          <div className="ts-adm-field ts-adm-full">
            <div className="ts-adm-range-head">
              <label htmlFor="adm-pop-delay">Delay Before Opening</label>
              <span className="ts-adm-range-val tabular">{popup.delaySeconds ?? 2}s</span>
            </div>
            <input
              id="adm-pop-delay"
              type="range"
              className="ts-adm-range"
              min="0"
              max="15"
              step="1"
              value={popup.delaySeconds ?? 2}
              onChange={(e) => update({ delaySeconds: Number(e.target.value) })}
            />
          </div>
        </div>
      </div>

      {previewOpen && (
        <dialog open className="ts-promo-overlay" aria-label="Pop-up preview">
          <button
            type="button"
            className="ts-promo-backdrop"
            aria-label="Close preview"
            onClick={() => setPreviewOpen(false)}
          />
          <PromoPopupCard popup={popup} onClose={() => setPreviewOpen(false)} />
        </dialog>
      )}
    </div>
  );
}
