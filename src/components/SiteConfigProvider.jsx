'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_SITE_CONFIG } from '@/data/defaultSiteConfig';

const CHANNEL_NAME = 'ihs_site_config_sync';

const SiteConfigContext = createContext({
  config: DEFAULT_SITE_CONFIG,
  loaded: false,
  refreshConfig: async () => {},
  setConfigLocal: () => {},
});

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_SITE_CONFIG);
  const [loaded, setLoaded] = useState(false);

  const refreshConfig = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/config', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok && data?.config) {
        setConfig(data.config);
      }
    } catch {
      // Fallback silently to DEFAULT_SITE_CONFIG
    } finally {
      setLoaded(true);
    }
  }, []);

  const setConfigLocal = useCallback((nextConfig) => {
    setConfig(nextConfig);
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel(CHANNEL_NAME);
        ch.postMessage({ type: 'CONFIG_UPDATED', config: nextConfig });
        ch.close();
      }
    } catch {
      // Ignore BroadcastChannel errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const res = await fetch('/api/admin/config', { cache: 'no-store' });
        if (!res.ok || !active) return;
        const data = await res.json();
        if (active && data?.ok && data?.config) {
          setConfig(data.config);
        }
      } catch {
        // Fallback silently to DEFAULT_SITE_CONFIG
      } finally {
        if (active) setLoaded(true);
      }
    }
    loadInitial();

    let ch = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        ch = new BroadcastChannel(CHANNEL_NAME);
        ch.onmessage = (ev) => {
          if (active && ev.data?.type === 'CONFIG_UPDATED' && ev.data?.config) {
            setConfig(ev.data.config);
          }
        };
      }
    } catch {
      // Ignore BroadcastChannel errors
    }

    const onFocus = () => {
      loadInitial();
    };
    window.addEventListener('focus', onFocus);

    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
      if (ch) ch.close();
    };
  }, []);

  const value = useMemo(
    () => ({ config, loaded, refreshConfig, setConfigLocal }),
    [config, loaded, refreshConfig, setConfigLocal]
  );

  return <SiteConfigContext.Provider value={value}>{children}</SiteConfigContext.Provider>;
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
