'use client';

import { useState } from 'react';
import Script from 'next/script';

type Status = 'idle' | 'loading' | 'success' | 'error';

// Field limits (keep in sync with app/api/contact/route.ts)
const MAX_NAME = 80;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 3000;

// Cloudflare Turnstile: the widget shows only when the site key is set.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: (widget?: string | HTMLElement) => void };
  }
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [messageLength, setMessageLength] = useState(0);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const form = e.target as HTMLFormElement;
    const data = Object.fromEntries(
      Array.from(new FormData(form).entries()).map(([k, v]) => [
        k,
        typeof v === 'string' ? v.trim() : v,
      ])
    );

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
        window.turnstile?.reset(); // tokens are single-use
        return;
      }

      setStatus('success');
      form.reset();
      setMessageLength(0);
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
      window.turnstile?.reset();
    }
  }

  if (status === 'success') {
    return (
      <div className="contact-form-wrapper">
        <div className="form-header">
          <h3>Send us a message</h3>
          <p>Or fill out the form below and our team will get back to you within 12 hours.</p>
        </div>
        <p style={{ color: '#c084ff', fontWeight: 600, fontSize: 16 }}>
          ✓ Thank you! We&apos;ll get back to you within 12 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="contact-form-wrapper">
      <div className="form-header">
        <h3>Send us a message</h3>
        <p>Or fill out the form below and our team will get back to you within 12 hours.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input type="text" id="firstName" name="firstName" placeholder="John" maxLength={MAX_NAME} required />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" id="lastName" name="lastName" placeholder="Doe" maxLength={MAX_NAME} required />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="john@example.com" maxLength={MAX_EMAIL} required />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us about your project..."
            maxLength={MAX_MESSAGE}
            onChange={(e) => setMessageLength(e.target.value.length)}
            required
          />
          <span style={{ alignSelf: 'flex-end', fontSize: 12, opacity: 0.6 }}>
            {messageLength} / {MAX_MESSAGE}
          </span>
        </div>

        {/* Honeypot — hidden from real users, bots fill it */}
        <input
          type="text"
          name="honeypot"
          autoComplete="off"
          tabIndex={-1}
          aria-hidden="true"
          style={{ display: 'none' }}
        />

        {TURNSTILE_SITE_KEY && (
          <>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
            {/* Adds a hidden "cf-turnstile-response" input to the form */}
            <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" style={{ marginBottom: 8 }} />
          </>
        )}

        {status === 'error' && (
          <p style={{ color: '#f87171', fontSize: 14, margin: '0 0 8px' }}>
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          className="form-submit"
          disabled={status === 'loading'}
          style={{ opacity: status === 'loading' ? 0.65 : 1, cursor: status === 'loading' ? 'not-allowed' : 'pointer' }}
        >
          {status === 'loading' ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
