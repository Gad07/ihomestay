export function buildNavbarSurfaceStyle(navCfg) {
  if (!navCfg?.enabled) return undefined;
  const rawColor = (navCfg.bgColor || '').trim();
  const bgOpacity = typeof navCfg.bgOpacity === 'number' ? Math.min(1, Math.max(0, navCfg.bgOpacity)) : 1;

  if (rawColor.toLowerCase() === 'transparent' || bgOpacity === 0) {
    return {
      backgroundColor: 'transparent',
      backdropFilter: 'none',
      WebkitBackdropFilter: 'none',
    };
  }

  const hex = rawColor || '#FFFFFF';
  let backgroundColor = hex;

  if (hex.startsWith('#')) {
    const clean = hex.slice(1);
    let r = 255;
    let g = 255;
    let b = 255;
    if (clean.length === 3) {
      r = Number.parseInt(clean[0] + clean[0], 16);
      g = Number.parseInt(clean[1] + clean[1], 16);
      b = Number.parseInt(clean[2] + clean[2], 16);
    } else if (clean.length >= 6) {
      r = Number.parseInt(clean.slice(0, 2), 16);
      g = Number.parseInt(clean.slice(2, 4), 16);
      b = Number.parseInt(clean.slice(4, 6), 16);
    }
    backgroundColor = `rgba(${r}, ${g}, ${b}, ${bgOpacity})`;
  }

  if (bgOpacity < 1) {
    return {
      backgroundColor,
      backdropFilter: 'blur(18px) saturate(160%)',
      WebkitBackdropFilter: 'blur(18px) saturate(160%)',
    };
  }

  return { backgroundColor };
}
