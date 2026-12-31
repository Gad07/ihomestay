'use client';

import { useState } from 'react';
import { BrandLogo, Icon } from '@/components/Icons';
import LottieBackground from '@/components/LottieBackground';
import { LOTTIE_PRESETS } from '@/data/defaultSiteConfig';
import { buildNavbarSurfaceStyle } from '@/lib/navbarStyle';

const EMPTY_STATE = {
  enabled: false,
  lottieUrl: '',
  bgColor: '',
  bgOpacity: 1,
  textTheme: 'auto',
  opacity: 0.35,
  speed: 1,
  blendMode: 'normal',
};

export default function AdminNavbarTab({ navbar, onChange, onUpload }) {
  const [mode, setMode] = useState('top'); // 'top' | 'scrolled'
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [lottieStatus, setLottieStatus] = useState('');

  const topState = { ...EMPTY_STATE, ...navbar };
  const scrolledState = { ...EMPTY_STATE, ...(navbar?.scrolled || {}) };
  const active = mode === 'scrolled' ? scrolledState : topState;

  const updateActive = (patch) => {
    if (mode === 'scrolled') {
      onChange({
        ...navbar,
        scrolled: { ...scrolledState, ...patch },
      });
    } else {
      onChange({
        ...navbar,
        ...patch,
      });
    }
  };

  const copyTopToScrolled = () => {
    const { scrolled: _ignored, ...topOnly } = topState;
    void _ignored;
    onChange({
      ...navbar,
      scrolled: { ...topOnly },
    });
  };

  const handleLottieFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const url = await onUpload(file, 'lottie');
      updateActive({ enabled: true, lottieUrl: url });
    } catch (err) {
      setUploadError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const isLight = active.enabled && active.textTheme === 'light';
  const isDefaultWhite = !active.enabled && !active.lottieUrl;

  return (
    <div className="ts-adm-section">
      <div className="ts-adm-card-head">
        <div>
          <h2>Navbar Background (LottieFiles)</h2>
          <p>Configure independently how the navbar looks at the top of the page (sin scroll) and after scrolling (con scroll).</p>
        </div>
        <label className="ts-adm-switch-wrap">
          <span className="ts-adm-switch">
            <input
              type="checkbox"
              checked={Boolean(active.enabled)}
              onChange={(e) => updateActive({ enabled: e.target.checked })}
            />
            <span className="ts-adm-switch-track" />
          </span>
          <span className="ts-adm-switch-label">
            {active.enabled
              ? mode === 'scrolled' ? 'Active (Con scroll)' : 'Active (Sin scroll)'
              : mode === 'scrolled' ? 'Disabled (Con scroll)' : 'Disabled (Sin scroll)'}
          </span>
        </label>
      </div>

      {/* State Mode Switcher: Sin Scroll vs Con Scroll */}
      <div className="ts-adm-mode-bar">
        <div className="ts-adm-mode-pills" role="tablist" aria-label="Navbar scroll state">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'top'}
            className={`ts-adm-mode-pill ${mode === 'top' ? 'is-active' : ''}`}
            onClick={() => setMode('top')}
          >
            <span>Sin scroll (Top)</span>
            <span className={`ts-adm-nav-pill ${topState.enabled ? 'is-on' : ''}`}>
              {topState.enabled ? 'ON' : 'OFF'}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'scrolled'}
            className={`ts-adm-mode-pill ${mode === 'scrolled' ? 'is-active' : ''}`}
            onClick={() => setMode('scrolled')}
          >
            <span>Con scroll (Scrolled)</span>
            <span className={`ts-adm-nav-pill ${scrolledState.enabled ? 'is-on' : ''}`}>
              {scrolledState.enabled ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        {mode === 'scrolled' && (
          <button type="button" className="ts-adm-btn-sec" onClick={copyTopToScrolled}>
            Copy from Sin scroll
          </button>
        )}
      </div>

      {/* Live Browser-Frame Preview */}
      <div className="ts-adm-preview-box">
        <div className="ts-adm-browser-frame">
          <div className="ts-adm-browser-bar">
            <span className="ts-adm-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="ts-adm-browser-url">
              ihomestay.ca · {mode === 'scrolled' ? 'Scrolled Navbar Preview' : 'Top Navbar Preview (Sin scroll)'}
            </span>
            <span className={`ts-adm-status-chip ${active.enabled ? 'is-on' : ''}`}>
              {active.enabled ? 'Custom Active' : 'Default White'}
            </span>
          </div>
          <div className="ts-adm-preview-stage">
            <div
              className={`ts-adm-nav-preview ${isLight ? 'is-light' : ''} ${mode === 'scrolled' ? 'is-scrolled-sim' : ''}`}
              style={buildNavbarSurfaceStyle(active) || { backgroundColor: '#FFFFFF' }}
            >
            {active.enabled && active.lottieUrl && (
              <LottieBackground
                key={`${mode}-${active.lottieUrl}`}
                src={active.lottieUrl}
                opacity={active.opacity}
                speed={active.speed}
                blendMode={active.blendMode}
                className="ts-nav-lottie-bg"
                onStatus={setLottieStatus}
              />
            )}
            <div className="ts-adm-nav-preview-inner">
              <BrandLogo variant={isLight ? 'white' : 'color'} className="ts-nav-logo-img" />
              <div className="ts-adm-nav-preview-links">
                <span><Icon name="home" size={14} /> Services ▾</span>
                <span><Icon name="users" size={14} /> Join Us ▾</span>
                <span><Icon name="sparkles" size={14} /> Experiences</span>
                <span><Icon name="heart" size={14} /> About</span>
              </div>
              <span className="ts-adm-nav-preview-btn">Login</span>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Visual Presets */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Quick LottieFiles Presets ({mode === 'scrolled' ? 'Con scroll' : 'Sin scroll'})</span>
        <div className="ts-adm-presets">
          {LOTTIE_PRESETS.map((p) => {
            const selected = active.enabled && active.lottieUrl === p.url;
            return (
              <button
                key={p.id}
                type="button"
                className={`ts-adm-preset-btn ${selected ? 'is-selected' : ''}`}
                onClick={() =>
                  updateActive({
                    enabled: true,
                    lottieUrl: p.url,
                    bgColor: p.bgColor,
                    textTheme: p.textTheme,
                    opacity: p.opacity,
                  })
                }
              >
                <span className="ts-adm-preset-swatch" style={{ background: p.bgColor }}>
                  <Icon name="sparkles" size={14} />
                </span>
                <div>
                  <strong>{p.label}</strong>
                  <span>{p.textTheme === 'light' ? 'Dark bg · White text' : 'Light bg · Navy text'}</span>
                </div>
              </button>
            );
          })}
          <button
            type="button"
            className={`ts-adm-preset-btn ${isDefaultWhite ? 'is-selected' : ''}`}
            onClick={() => updateActive({ enabled: false, lottieUrl: '', bgColor: '', textTheme: 'auto' })}
          >
            <span className="ts-adm-preset-swatch is-white">
              <Icon name="check" size={14} />
            </span>
            <div>
              <strong>Default White</strong>
              <span>Clean brand navbar</span>
            </div>
          </button>
        </div>
      </div>

      {/* Source & Upload */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Animation Source</span>
        <div className="ts-adm-grid-2">
          <div className="ts-adm-field">
            <label htmlFor="adm-nav-lottie">LottieFiles JSON URL</label>
            <input
              id="adm-nav-lottie"
              type="url"
              placeholder="https://assets2.lottiefiles.com/packages/..."
              value={active.lottieUrl || ''}
              onChange={(e) => {
                const val = e.target.value;
                updateActive({ lottieUrl: val, ...(val.trim() ? { enabled: true } : {}) });
              }}
            />
            {active.lottieUrl && lottieStatus === 'error' ? (
              <small className="ts-adm-err">
                Could not load this Lottie JSON URL. Make sure it points directly to a public .json file.
              </small>
            ) : (
              <small>Paste any public LottieFiles .json link or upload one on the right (auto-enables).</small>
            )}
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-nav-upload">Upload Local Lottie (.json)</label>
            <label className="ts-adm-dropzone" htmlFor="adm-nav-upload">
              <input
                id="adm-nav-upload"
                type="file"
                accept=".json,application/json"
                disabled={uploading}
                onChange={handleLottieFile}
              />
              <span className="ts-adm-dropzone-ico" aria-hidden="true">↑</span>
              <span>
                <strong>{uploading ? 'Uploading JSON…' : 'Choose .json file'}</strong>
                <small>Max 5 MB · Lottie JSON format</small>
              </span>
            </label>
            {uploadError && <small className="ts-adm-err">{uploadError}</small>}
          </div>
        </div>
      </div>

      {/* Appearance & Playback */}
      <div className="ts-adm-subcard">
        <span className="ts-adm-label">Appearance &amp; Playback</span>
        <div className="ts-adm-grid-2">
          <div className="ts-adm-field">
            <label htmlFor="adm-nav-bg">Base Background Color</label>
            <div className="ts-adm-color-row">
              <input
                id="adm-nav-bg-picker"
                type="color"
                aria-label="Pick navbar background color"
                value={active.bgColor && active.bgColor.startsWith('#') ? active.bgColor : '#ffffff'}
                onChange={(e) => updateActive({ bgColor: e.target.value, enabled: true })}
              />
              <input
                id="adm-nav-bg"
                type="text"
                placeholder="#FFFFFF, #191954 or transparent"
                value={active.bgColor || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  updateActive({ bgColor: val, ...(val.trim() ? { enabled: true } : {}) });
                }}
              />
              <button
                type="button"
                className="ts-adm-btn-sec"
                onClick={() => updateActive({ bgColor: 'transparent', enabled: true })}
              >
                Transparent
              </button>
            </div>
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-nav-theme">Text &amp; Logo Contrast</label>
            <select
              id="adm-nav-theme"
              value={active.textTheme || 'auto'}
              onChange={(e) => updateActive({ textTheme: e.target.value, enabled: true })}
            >
              <option value="auto">Auto (Default Navy text)</option>
              <option value="dark">Dark text + Color logo (light bg)</option>
              <option value="light">White text + White logo (dark bg)</option>
            </select>
          </div>

          <div className="ts-adm-field">
            <div className="ts-adm-range-head">
              <label htmlFor="adm-nav-bg-opacity">Navbar Background Opacity</label>
              <span className="ts-adm-range-val tabular">{Math.round((active.bgOpacity ?? 1) * 100)}%</span>
            </div>
            <input
              id="adm-nav-bg-opacity"
              type="range"
              className="ts-adm-range"
              min="0"
              max="1"
              step="0.05"
              value={active.bgOpacity ?? 1}
              onChange={(e) => {
                const nextOp = Number(e.target.value);
                updateActive({
                  bgOpacity: nextOp,
                  enabled: true,
                  ...(active.bgColor ? {} : { bgColor: '#FFFFFF' }),
                });
              }}
            />
          </div>

          <div className="ts-adm-field">
            <div className="ts-adm-range-head">
              <label htmlFor="adm-nav-opacity">Lottie Animation Opacity</label>
              <span className="ts-adm-range-val tabular">{Math.round((active.opacity ?? 0.35) * 100)}%</span>
            </div>
            <input
              id="adm-nav-opacity"
              type="range"
              className="ts-adm-range"
              min="0.05"
              max="1"
              step="0.05"
              value={active.opacity ?? 0.35}
              onChange={(e) => updateActive({ opacity: Number(e.target.value), enabled: true })}
            />
          </div>

          <div className="ts-adm-field">
            <div className="ts-adm-range-head">
              <label htmlFor="adm-nav-speed">Animation Speed</label>
              <span className="ts-adm-range-val tabular">{Number(active.speed ?? 1).toFixed(1)}×</span>
            </div>
            <input
              id="adm-nav-speed"
              type="range"
              className="ts-adm-range"
              min="0.2"
              max="2.5"
              step="0.1"
              value={active.speed ?? 1}
              onChange={(e) => updateActive({ speed: Number(e.target.value) })}
            />
          </div>

          <div className="ts-adm-field">
            <label htmlFor="adm-nav-blend">CSS Blend Mode</label>
            <select
              id="adm-nav-blend"
              value={active.blendMode || 'normal'}
              onChange={(e) => updateActive({ blendMode: e.target.value })}
            >
              <option value="normal">Normal</option>
              <option value="screen">Screen (glow on dark)</option>
              <option value="multiply">Multiply (tint on light)</option>
              <option value="overlay">Overlay</option>
              <option value="soft-light">Soft Light</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
