'use client';

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { getCalApi } from '@calcom/embed-react';

// "Book this" pop-up (PRICING_SPEC 2.5) + accessibility rules 1.2.11.

const CAL_LINK = 'drishyam/discovery-call';
const CAL_URL = 'https://cal.com/drishyam/discovery-call';
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Field limits (keep in sync with app/api/contact/route.ts)
const MAX_NAME = 80;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 3000;
const MAX_PHONE = 40;
const MAX_PACKAGE = 120;
const MAX_DATE = 40;
const MAX_LOCATION = 120;

export interface BookSelection {
  /** Package name shown and pre-filled, e.g. "2-Hour Session". */
  name: string;
  /** Price text, e.g. "$400" or "from $800". Optional. */
  price?: string;
}

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
const getTurnstile = () => (window as unknown as { turnstile?: Turnstile }).turnstile;

const BookContext = createContext<(sel: BookSelection, opener: HTMLElement | null) => void>(() => {});

export function BookPopupProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<BookSelection | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((sel: BookSelection, opener: HTMLElement | null) => {
    openerRef.current = opener;
    setSelection(sel);
  }, []);

  const close = useCallback(() => {
    setSelection(null);
    const opener = openerRef.current;
    if (opener) setTimeout(() => opener.focus(), 0);
  }, []);

  return (
    <BookContext.Provider value={open}>
      {children}
      {selection ? <BookDialog selection={selection} onClose={close} /> : null}
    </BookContext.Provider>
  );
}

/** "Book this" button with a unique accessible name ("Book this: 2-Hour Session, $400"). */
export function BookButton({
  name, price, label = 'Book this', variant = 'outline', className, style,
}: BookSelection & { label?: string; variant?: 'outline' | 'solid'; className?: string; style?: React.CSSProperties }) {
  const open = useContext(BookContext);
  return (
    <button
      type="button"
      className={className ?? (variant === 'solid' ? 'btn-solid' : 'btn-outline')}
      style={style}
      aria-haspopup="dialog"
      onClick={(e) => open({ name, price }, e.currentTarget)}
    >
      {label}<span className="sr-only">: {name}{price ? `, ${price}` : ''}</span>
    </button>
  );
}

function BookDialog({ selection, onClose }: { selection: BookSelection; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [thanksName, setThanksName] = useState('');
  const successRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (status === 'success') successRef.current?.focus(); }, [status]);
  const uid = useId();
  const headingId = `${uid}-title`;
  const f = (name: string) => `${uid}-${name}`;

  // Focus into the dialog on open; lock page scroll.
  useEffect(() => {
    const first = dialogRef.current?.querySelector<HTMLElement>('button, a[href], input, textarea');
    first?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  // Esc closes; Tab stays inside. Listens on the document so it still works
  // if focus has drifted out of the dialog (e.g. a control was removed).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const items = Array.from(
        dialog.querySelectorAll<HTMLElement>('button, a[href], input:not([type="hidden"]):not([tabindex="-1"]), textarea, iframe')
      ).filter((el) => el.offsetParent !== null || el.tagName === 'IFRAME');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !dialog.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Cloudflare Turnstile (explicit render), only when the site key is set.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || status === 'success') return;
    let cancelled = false;
    const render = () => {
      const ts = getTurnstile();
      if (cancelled || !ts || !turnstileRef.current || widgetId.current) return;
      widgetId.current = ts.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'dark',
        callback: (t: string) => setToken(t),
        'expired-callback': () => setToken(''),
      });
    };
    if (getTurnstile()) render();
    else {
      let s = document.querySelector<HTMLScriptElement>('script[data-bp-turnstile]');
      if (!s) {
        s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true;
        s.dataset.bpTurnstile = '1';
        document.head.appendChild(s);
      }
      s.addEventListener('load', render);
    }
    return () => {
      cancelled = true;
      const ts = getTurnstile();
      if (ts && widgetId.current) ts.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [status]);

  async function pickTime() {
    onClose();
    try {
      const cal = await getCalApi({ namespace: 'discovery-call' });
      cal('modal', { calLink: CAL_LINK, config: { layout: 'month_view', theme: 'dark' } });
    } catch {
      window.open(CAL_URL, '_blank', 'noopener');
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setError('');
    const form = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { if (typeof v === 'string') data[k] = v.trim(); });
    if (token) data['cf-turnstile-response'] = token;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
        const ts = getTurnstile();
        if (ts && widgetId.current) ts.reset(widgetId.current);
        setToken('');
        return;
      }
      setThanksName(data.firstName ?? '');
      setStatus('success');
    } catch {
      setError('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  }

  return (
    <div className="bp-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div
        ref={dialogRef}
        className="bp-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
      >
        <button type="button" className="bp-close" onClick={onClose} aria-label="Close">×</button>
        <h2 id={headingId}>How would you like to start?</h2>
        <p className="bp-picked">
          You picked: <strong>{selection.name}{selection.price ? ` · ${selection.price}` : ''}</strong>
        </p>

        <div className="bp-option">
          <h3>Book a free 20-min call</h3>
          <p>Talk it through with us and get a written quote.</p>
          <button type="button" className="btn-solid" onClick={pickTime}>Pick a time</button>
          <p className="bp-whatsapp" style={{ textAlign: 'left', marginTop: 12 }}>
            Calendar not opening? <a href={CAL_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#c084ff' }}>Open the booking page<span className="sr-only"> (opens in a new tab)</span></a>
          </p>
        </div>

        <div className="bp-option">
          <h3>Send your requirements</h3>
          <p>Tell us the details and we&apos;ll reply within 12 hours with a quote.</p>

          {status === 'success' ? (
            <p className="bp-success" role="status" tabIndex={-1} ref={successRef}>Thanks, {thanksName}. We&apos;ll reply within 12 hours.</p>
          ) : (
            <form className="bp-form" onSubmit={onSubmit} noValidate={false}>
              <div className="bp-field">
                <label htmlFor={f('first')}>First name</label>
                <input id={f('first')} name="firstName" type="text" autoComplete="given-name" maxLength={MAX_NAME} required />
              </div>
              <div className="bp-field">
                <label htmlFor={f('last')}>Last name</label>
                <input id={f('last')} name="lastName" type="text" autoComplete="family-name" maxLength={MAX_NAME} required />
              </div>
              <div className="bp-field">
                <label htmlFor={f('email')}>Email</label>
                <input id={f('email')} name="email" type="email" autoComplete="email" maxLength={MAX_EMAIL} required />
              </div>
              <div className="bp-field">
                <label htmlFor={f('phone')}>Phone (optional)</label>
                <input id={f('phone')} name="phone" type="tel" autoComplete="tel" maxLength={MAX_PHONE} />
              </div>
              <div className="bp-field full">
                <label htmlFor={f('package')}>Package</label>
                <input id={f('package')} name="package" type="text" maxLength={MAX_PACKAGE}
                  defaultValue={`${selection.name}${selection.price ? ` (${selection.price})` : ''}`} />
              </div>
              <div className="bp-field">
                <label htmlFor={f('date')}>Date (optional)</label>
                <input id={f('date')} name="date" type="date" maxLength={MAX_DATE} />
              </div>
              <div className="bp-field">
                <label htmlFor={f('location')}>Location in Tampa Bay (optional)</label>
                <input id={f('location')} name="location" type="text" maxLength={MAX_LOCATION} />
              </div>
              <div className="bp-field full">
                <label htmlFor={f('message')}>Anything we should know?</label>
                <textarea id={f('message')} name="message" maxLength={MAX_MESSAGE} required />
              </div>

              {/* Honeypot: hidden from people, bots fill it */}
              <input type="text" name="honeypot" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />

              {TURNSTILE_SITE_KEY ? <div className="bp-field full" ref={turnstileRef} /> : null}

              <p className="bp-error" aria-live="polite">{status === 'error' ? error : ''}</p>

              <div className="bp-field full">
                <button type="submit" className="btn-solid" aria-disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending…' : 'Send requirements'}
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="bp-whatsapp">
          Prefer WhatsApp? <a href="https://wa.me/18139657606" target="_blank" rel="noopener noreferrer">+1 813 965 7606</a>
        </p>
      </div>
    </div>
  );
}
