'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import AdminFormsTab from '@/components/admin/AdminFormsTab';
import AdminNavbarTab from '@/components/admin/AdminNavbarTab';
import AdminPartnersTab from '@/components/admin/AdminPartnersTab';
import AdminPopupTab from '@/components/admin/AdminPopupTab';
import { BrandLogo, Icon } from '@/components/Icons';
import { useSiteConfig } from '@/components/SiteConfigProvider';

const TABS = [
  { id: 'navbar', label: 'Navbar & LottieFiles', desc: 'Animated header & theme', icon: 'sparkles' },
  { id: 'popup', label: 'Pop-Up Modal', desc: 'Global announcement', icon: 'home' },
  { id: 'partners', label: 'Partners Carousel', desc: 'School & agency logos', icon: 'agency' },
  { id: 'forms', label: 'Embedded Forms', desc: 'JotForm & iHomeHub embeds', icon: 'laptop' },
];

export default function AdminPage() {
  const { config, refreshConfig, setConfigLocal } = useSiteConfig();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [draft, setDraft] = useState(null);
  const [activeTab, setActiveTab] = useState('navbar');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' });

  const currentDraft = draft ?? config;
  const dirty = draft !== null;

  useEffect(() => {
    let active = true;
    async function checkAuth() {
      try {
        const res = await fetch('/api/admin/auth', { cache: 'no-store' });
        const data = await res.json();
        if (active) setAuthenticated(Boolean(data?.authenticated));
      } catch {
        if (active) setAuthenticated(false);
      } finally {
        if (active) setAuthChecked(true);
      }
    }
    checkAuth();
    return () => {
      active = false;
    };
  }, []);

  const showToast = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast({ type: '', text: '' }), 4000);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAuthError(data.error || 'Incorrect password.');
      } else {
        setAuthenticated(true);
        setPassword('');
        await refreshConfig();
      }
    } catch {
      setAuthError('Network error. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  const handleUpload = useCallback(async (file, folder = 'uploads') => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Upload failed.');
    }
    return data.url;
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config: currentDraft }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast('error', data.error || 'Could not save changes.');
      } else {
        setConfigLocal(data.config);
        setDraft(null);
        showToast('success', 'Changes saved and published live!');
      }
    } catch {
      showToast('error', 'Connection error while saving.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset Navbar, Pop-Up, Partners, and all Forms back to defaults?')) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setConfigLocal(data.config);
        setDraft(null);
        showToast('success', 'Configuration restored to defaults.');
      }
    } catch {
      showToast('error', 'Could not reset configuration.');
    } finally {
      setSaving(false);
    }
  };

  const updateDraftSection = (section, value) => {
    setDraft((prev) => ({ ...(prev ?? config), [section]: value }));
  };

  const getTabStatus = (id) => {
    if (id === 'navbar') {
      return currentDraft.navbar?.enabled || currentDraft.navbar?.scrolled?.enabled ? 'ON' : 'OFF';
    }
    if (id === 'popup') return currentDraft.popup?.enabled ? 'ON' : 'OFF';
    if (id === 'partners') return `${(currentDraft.partners?.items || []).filter((p) => p.active !== false).length}`;
    if (id === 'forms') return '6';
    return '';
  };

  if (!authChecked) {
    return (
      <div className="ts-adm-auth-shell">
        <div className="ts-adm-auth-card">
          <BrandLogo className="ts-adm-auth-logo" />
          <p>Checking admin session…</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="ts-adm-auth-shell">
        <div className="ts-adm-auth-card">
          <BrandLogo className="ts-adm-auth-logo" />
          <h1>iHomestay Studio</h1>
          <p>Sign in to manage Navbar LottieFiles, Pop-Ups, Partners Carousel, and Site Forms.</p>

          <form onSubmit={handleLogin} className="ts-adm-auth-form">
            <div className="ts-adm-field">
              <label htmlFor="adm-pwd">Admin Password</label>
              <input
                id="adm-pwd"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {authError && <p className="ts-adm-err">{authError}</p>}
            <button type="submit" className="ts-adm-btn-primary" disabled={loggingIn} style={{ width: '100%', padding: '12px 20px' }}>
              {loggingIn ? 'Signing in…' : 'Sign In to Admin →'}
            </button>
          </form>

          <p className="ts-adm-auth-hint">
            Default local password: <code>ihomestay2027</code> (override via <code>ADMIN_PASSWORD</code>).
          </p>
          <Link href="/" className="ts-adm-back-link">
            ← Return to ihomestay.ca
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ts-adm-shell">
      <header className="ts-adm-topbar">
        <div className="ts-adm-topbar-left">
          <Link href="/" aria-label="iHomestay Home">
            <BrandLogo className="ts-adm-topbar-logo" />
          </Link>
          <span className="ts-adm-badge">Studio CMS</span>
          {dirty ? (
            <span className="ts-adm-dirty">● Unsaved changes</span>
          ) : (
            <span className="ts-adm-synced">● All changes live</span>
          )}
        </div>
        <div className="ts-adm-topbar-right">
          <Link href="/" target="_blank" className="ts-adm-btn-sec">
            View Site ↗
          </Link>
          <button type="button" className="ts-adm-btn-sec" onClick={handleReset} disabled={saving}>
            Reset
          </button>
          <button type="button" className="ts-adm-btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Publishing…' : 'Save & Publish'}
          </button>
          <button type="button" className="ts-adm-btn-ghost" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </header>

      {toast.text && (
        <div className={`ts-adm-toast ${toast.type === 'error' ? 'is-error' : 'is-success'}`} role="status">
          {toast.text}
        </div>
      )}

      <div className="ts-adm-workspace">
        <aside className="ts-adm-sidebar" aria-label="Admin sections">
          <span className="ts-adm-sidebar-kicker">Site Modules</span>
          <nav className="ts-adm-sidebar-nav">
            {TABS.map((t) => {
              const status = getTabStatus(t.id);
              const isOn = status === 'ON';
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`ts-adm-nav-item ${activeTab === t.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  <span className="ts-adm-nav-ico" aria-hidden="true">
                    <Icon name={t.icon} size={18} />
                  </span>
                  <span className="ts-adm-nav-copy">
                    <strong>{t.label}</strong>
                    <small>{t.desc}</small>
                  </span>
                  <span className={`ts-adm-nav-pill ${isOn ? 'is-on' : ''}`}>{status}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="ts-adm-main">
          {activeTab === 'navbar' && (
            <AdminNavbarTab
              navbar={currentDraft.navbar}
              onChange={(v) => updateDraftSection('navbar', v)}
              onUpload={handleUpload}
            />
          )}
          {activeTab === 'popup' && (
            <AdminPopupTab
              popup={currentDraft.popup}
              onChange={(v) => updateDraftSection('popup', v)}
              onUpload={handleUpload}
            />
          )}
          {activeTab === 'partners' && (
            <AdminPartnersTab
              partners={currentDraft.partners}
              onChange={(v) => updateDraftSection('partners', v)}
              onUpload={handleUpload}
            />
          )}
          {activeTab === 'forms' && (
            <AdminFormsTab
              forms={currentDraft.forms}
              onChange={(v) => updateDraftSection('forms', v)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
