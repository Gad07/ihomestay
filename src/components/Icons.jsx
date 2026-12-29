export function BrandMark() {
  return (
    <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
      <defs>
        <linearGradient id="ihGradNext" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4D0A96" />
          <stop offset="100%" stopColor="#6200CC" />
        </linearGradient>
      </defs>
      <path
        d="M16 28 L16 48 Q16 54 22 54 L26 54 Q30 54 32 50 Q34 54 38 54 L42 54 Q48 54 48 48 L48 28 L38 19"
        fill="none"
        stroke="url(#ihGradNext)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26 19 L16 28" fill="none" stroke="url(#ihGradNext)" strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M25 36 L32 29 L39 36 M32 29 L32 45"
        fill="none"
        stroke="#4D0A96"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="14" r="5.5" fill="#ED2193" />
    </svg>
  );
}

export function BrandLogo({ dark = false }) {
  return (
    <a href="#" className="brand-logo" style={dark ? { color: '#FFFFFF' } : undefined}>
      <BrandMark />
      <span className="brand-wordmark">
        <span className="top">iHOMESTAY</span>
        <span className="bot" style={dark ? { color: '#F5DD90' } : undefined}>CANADA</span>
      </span>
    </a>
  );
}

export function Icon({ name, size = 24 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'home':
      return <svg {...props}><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>;
    case 'host-home':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M3 10.5L12 3l9 7.5V19.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5z" />
          <path d="M12 17s-3.2-2-3.2-4.1a1.85 1.85 0 0 1 3.2-1.25 1.85 1.85 0 0 1 3.2 1.25C15.2 15 12 17 12 17z" />
        </svg>
      );
    case 'graduation':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M22 10L12 5 2 10l10 5 10-5z" />
          <path d="M6 12v4.8c0 1.6 2.7 3.2 6 3.2s6-1.6 6-3.2V12" />
          <path d="M22 10v6" />
        </svg>
      );
    case 'agency':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9h.01M9 13h.01M9 17h.01M15 15h.01M15 18h.01" />
        </svg>
      );
    case 'school':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M2 10l10-6 10 6" />
          <path d="M4 10v10M20 10v10M2 20h20" />
          <path d="M9.5 20v-5.5a2.5 2.5 0 0 1 5 0V20" />
          <circle cx="12" cy="8.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'coliving':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M3 21h18" />
          <path d="M4 21V9a2 2 0 0 1 2-2h5v14" />
          <path d="M11 7V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16" />
          <path d="M7.5 11h.01M7.5 15h.01M15 7.5h.01M15 11.5h.01M15 15.5h.01" />
        </svg>
      );
    case 'key':
      return (
        <svg {...props} strokeWidth={1.85}>
          <circle cx="8" cy="15" r="4.5" />
          <path d="M11.3 11.7L20 3" />
          <path d="M17.5 5.5l2.5 2.5" />
          <path d="M14.5 8.5l2 2" />
        </svg>
      );
    case 'residence':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
          <path d="M2 21h20" />
          <path d="M10 7h4M10 11h4M10 15h4M12 21v-3" />
        </svg>
      );
    case 'camp':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M3 20h18" />
          <path d="M4 20L12 5l8 15" />
          <path d="M9.5 20L12 14.5 14.5 20" />
          <path d="M12 5l1.6-2.2" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...props} strokeWidth={1.85}>
          <path d="M11 3l1.7 4.7L17.5 9.5l-4.8 1.8L11 16l-1.7-4.7-4.8-1.8 4.8-1.8L11 3z" />
          <path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
        </svg>
      );
    case 'plane':
      return <svg {...props} strokeWidth={1.8}><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" /></svg>;
    case 'users':
      return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'shield':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>;
    case 'clock':
      return <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'heart':
      return <svg {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
    case 'globe':
      return <svg {...props} strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z" /></svg>;
    case 'laptop':
      return <svg {...props}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M2 20h20" /></svg>;
    case 'check':
      return <svg {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>;
    case 'phone':
      return <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
    case 'mail':
      return <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg>;
    case 'wa':
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M16.002 3.2C8.944 3.2 3.2 8.942 3.2 16c0 2.256.592 4.458 1.716 6.394L3.08 29.12l6.89-1.806A12.75 12.75 0 0 0 16.002 28.8C23.058 28.8 28.8 23.056 28.8 16S23.058 3.2 16.002 3.2zm0 23.438c-1.91 0-3.782-.514-5.414-1.484l-.388-.23-4.088 1.072 1.092-3.986-.252-.402A10.585 10.585 0 0 1 5.362 16c0-5.866 4.774-10.638 10.64-10.638 2.842 0 5.512 1.108 7.522 3.118a10.57 10.57 0 0 1 3.116 7.52c0 5.868-4.774 10.638-10.638 10.638z" />
          <path d="M21.844 18.678c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.574-1.588-.952-.85-1.594-1.898-1.78-2.218-.188-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.72-1.736-.988-2.376-.26-.624-.524-.54-.72-.55-.186-.01-.4-.012-.614-.012-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.148 3.096 1.308 3.31c.16.214 2.258 3.448 5.47 4.834.764.33 1.36.526 1.826.674.768.244 1.466.21 2.018.128.616-.092 1.894-.774 2.16-1.522.268-.746.268-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
        </svg>
      );
    default:
      return null;
  }
}
