'use client';

import { useState } from 'react';
import { SITE_CONTACT } from '@/data/ihomestayData';
import { Icon } from './Icons';

const QUICK_TOPICS = [
  { label: 'Homestay & 2026–2027 Rates', text: 'Hi iHomestay Canada! I would like information about Homestay availability and 2026–2027 CAD rates.' },
  { label: 'Co-Living / Leasing', text: 'Hi iHomestay Canada! I am interested in Co-Living or Leasing options in Canada.' },
  { label: 'Agency / Host Family', text: 'Hi iHomestay Canada! I would like to connect regarding Strategic Partnerships or becoming a Host Family.' },
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const openWhatsApp = (text) => {
    const trimmed = (text || '').trim();
    const url = trimmed
      ? `${SITE_CONTACT.whatsappHref}?text=${encodeURIComponent(trimmed)}`
      : SITE_CONTACT.whatsappHref;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    openWhatsApp(message || 'Hi iHomestay Canada! I have a question about accommodation in Canada.');
  };

  return (
    <div className={`ts-wa-widget ${open ? 'is-open' : ''}`}>
      {open && (
        <div className="ts-wa-panel" role="dialog" aria-label="WhatsApp Concierge">
          <div className="ts-wa-panel-head">
            <div className="ts-wa-panel-avatar">
              <Icon name="wa" size={20} />
              <span className="ts-wa-online-dot" aria-hidden="true" />
            </div>
            <div className="ts-wa-panel-meta">
              <strong>iHomestay Canada</strong>
              <span>Online · Typically replies in minutes</span>
            </div>
            <button
              type="button"
              className="ts-wa-panel-close"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="ts-wa-panel-body">
            <div className="ts-wa-bubble">
              Hi! Looking for a vetted Canadian host family, Co-Living, or partner support? Choose a topic or write to us directly.
            </div>

            <div className="ts-wa-chips">
              {QUICK_TOPICS.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  className="ts-wa-chip"
                  onClick={() => openWhatsApp(t.text)}
                >
                  <span>{t.label}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </div>

          <form className="ts-wa-panel-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a message…"
              aria-label="Write your WhatsApp message"
            />
            <button type="submit" aria-label="Send on WhatsApp">
              Send →
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="ts-wa-trigger"
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat' : 'Open WhatsApp chat with iHomestay Canada'}
        onClick={() => setOpen((v) => !v)}
      >
        {!open && <span className="ts-wa-tooltip" aria-hidden="true">Chat on WhatsApp</span>}
        <span className="ts-wa-orb">
          {open ? (
            <span className="ts-wa-x" aria-hidden="true">×</span>
          ) : (
            <Icon name="wa" size={27} />
          )}
        </span>
      </button>
    </div>
  );
}
