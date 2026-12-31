import fs from 'node:fs/promises';
import path from 'node:path';
import { DEFAULT_SITE_CONFIG } from '@/data/defaultSiteConfig';
import { sanitizeColor, sanitizeUrl } from './adminAuth';

const CONFIG_FILE = path.join(process.cwd(), 'src', 'data', 'siteConfig.json');
const ALLOWED_FIELD_TYPES = new Set(['text', 'email', 'tel', 'date', 'select', 'textarea', 'number']);
const ALLOWED_BLEND_MODES = new Set(['normal', 'multiply', 'screen', 'overlay', 'soft-light']);
const ALLOWED_THEMES = new Set(['auto', 'dark', 'light']);
const ALLOWED_FREQUENCIES = new Set(['once_session', 'once_day', 'always']);
const ALLOWED_PAGES = new Set(['all', 'home', 'services', 'join-us']);

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function cleanStr(val, max = 300) {
  return String(val ?? '').trim().slice(0, max);
}

function sanitizeField(f, idx) {
  const type = ALLOWED_FIELD_TYPES.has(f?.type) ? f.type : 'text';
  const rawName = cleanStr(f?.name, 48).replaceAll(/[^a-zA-Z0-9_-]/g, '');
  const name = rawName || `field_${idx + 1}`;
  const out = {
    name,
    label: cleanStr(f?.label, 120) || name,
    type,
    required: Boolean(f?.required),
    placeholder: cleanStr(f?.placeholder, 160),
    full: Boolean(f?.full),
  };
  if (type === 'select') {
    const opts = Array.isArray(f?.options)
      ? f.options.map((o) => cleanStr(o, 120)).filter(Boolean).slice(0, 30)
      : [];
    out.options = opts.length > 0 ? opts : ['Option 1'];
  }
  return out;
}

function sanitizeNavbarState(src, def) {
  const navIn = src && typeof src === 'object' ? src : {};
  return {
    enabled: Boolean(navIn.enabled),
    lottieUrl: sanitizeUrl(navIn.lottieUrl),
    bgColor: sanitizeColor(navIn.bgColor),
    bgOpacity: clampNum(navIn.bgOpacity, 0, 1, def.bgOpacity ?? 1),
    textTheme: ALLOWED_THEMES.has(navIn.textTheme) ? navIn.textTheme : 'auto',
    opacity: clampNum(navIn.opacity, 0.05, 1, def.opacity),
    speed: clampNum(navIn.speed, 0.1, 3, def.speed),
    blendMode: ALLOWED_BLEND_MODES.has(navIn.blendMode) ? navIn.blendMode : 'normal',
  };
}

function sanitizeSiteConfig(raw) {
  const input = raw && typeof raw === 'object' ? raw : {};

  const navIn = input.navbar || {};
  const navbar = {
    ...sanitizeNavbarState(navIn, DEFAULT_SITE_CONFIG.navbar),
    scrolled: sanitizeNavbarState(navIn.scrolled, DEFAULT_SITE_CONFIG.navbar.scrolled),
  };

  const popIn = input.popup || {};
  const popup = {
    enabled: Boolean(popIn.enabled),
    badge: cleanStr(popIn.badge, 80),
    title: cleanStr(popIn.title, 160) || DEFAULT_SITE_CONFIG.popup.title,
    description: cleanStr(popIn.description, 500),
    imageUrl: sanitizeUrl(popIn.imageUrl),
    lottieUrl: sanitizeUrl(popIn.lottieUrl),
    ctaLabel: cleanStr(popIn.ctaLabel, 60),
    ctaHref: sanitizeUrl(popIn.ctaHref) || '/join-us/student',
    secondaryLabel: cleanStr(popIn.secondaryLabel, 60),
    secondaryHref: sanitizeUrl(popIn.secondaryHref),
    delaySeconds: clampNum(popIn.delaySeconds, 0, 30, 2),
    frequency: ALLOWED_FREQUENCIES.has(popIn.frequency) ? popIn.frequency : 'once_session',
    pages: ALLOWED_PAGES.has(popIn.pages) ? popIn.pages : 'all',
  };

  const partIn = input.partners || {};
  const rawItems = Array.isArray(partIn.items) ? partIn.items : DEFAULT_SITE_CONFIG.partners.items;
  const items = rawItems
    .slice(0, 40)
    .map((item, idx) => ({
      id: cleanStr(item?.id, 48) || `partner-${idx + 1}`,
      name: cleanStr(item?.name, 100) || `Partner ${idx + 1}`,
      src: sanitizeUrl(item?.src),
      url: sanitizeUrl(item?.url, { allowRelative: false }),
      active: item?.active !== false,
    }))
    .filter((item) => Boolean(item.src));

  const partners = {
    enabled: partIn.enabled !== false,
    title: cleanStr(partIn.title, 80) || 'Trusted Partners',
    speedSeconds: clampNum(partIn.speedSeconds, 10, 90, 32),
    items: items.length > 0 ? items : DEFAULT_SITE_CONFIG.partners.items,
  };

  const formsIn = input.forms && typeof input.forms === 'object' ? input.forms : {};
  const forms = {};
  for (const key of Object.keys(DEFAULT_SITE_CONFIG.forms)) {
    const defForm = DEFAULT_SITE_CONFIG.forms[key];
    const inForm = formsIn[key] || {};
    const rawFields = Array.isArray(inForm.fields) && inForm.fields.length > 0 ? inForm.fields : defForm.fields;
    const mode = inForm.mode === 'embed' || inForm.mode === 'native' ? inForm.mode : (defForm.mode || 'native');
    forms[key] = {
      id: key,
      label: cleanStr(inForm.label, 80) || defForm.label,
      pagePath: defForm.pagePath || '',
      mode,
      embedUrl: sanitizeUrl(inForm.embedUrl ?? defForm.embedUrl, { allowRelative: false }),
      embedHeight: clampNum(inForm.embedHeight, 320, 1800, defForm.embedHeight || 680),
      fallbackLabel: cleanStr(inForm.fallbackLabel, 120) || defForm.fallbackLabel || 'Open form in a new tab ↗',
      cta: cleanStr(inForm.cta, 80) || defForm.cta,
      nextHint: cleanStr(inForm.nextHint, 240) || defForm.nextHint,
      showPaymentNext: Boolean(inForm.showPaymentNext ?? defForm.showPaymentNext),
      fields: rawFields.slice(0, 25).map(sanitizeField),
    };
  }

  return { navbar, popup, partners, forms };
}

export async function readSiteConfig() {
  try {
    const raw = await fs.readFile(CONFIG_FILE, 'utf8');
    return sanitizeSiteConfig(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_SITE_CONFIG);
  }
}

export async function writeSiteConfig(config) {
  const clean = sanitizeSiteConfig(config);
  await fs.writeFile(CONFIG_FILE, JSON.stringify(clean, null, 2), 'utf8');
  return clean;
}
