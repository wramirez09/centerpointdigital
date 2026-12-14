'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import SERVICES from '@/app/services/services';
import { Arrow, Chevron } from '@/components/Icons/Icons';
import { SITE } from '@/components/site';

// Same EmailJS account and template as before. The template reads name, email and message.
const EMAILJS = { publicKey: '1Y7wGEfTmPGt-GE90', serviceId: 'default_service', templateId: 'template_teh6b2b' };

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), 'White-label work for my agency', 'Not sure yet'];
const TIMELINES = ['ASAP', 'Within 1 month', '1–3 months', 'Flexible'];

/**
 * The "book a free call" form. `extended` adds the optional company and phone fields (contact page).
 * `idPrefix` keeps field ids unique on the page.
 */
export default function ContactForm({ idPrefix, extended = false }: { idPrefix: string; extended?: boolean }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (sent) doneRef.current?.focus(); }, [sent]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const lines = [
      `Service: ${get('service') || 'Not specified'}`,
      `Timeline: ${get('timeline') || 'Not specified'}`,
    ];
    if (get('company')) lines.push(`Company: ${get('company')}`);
    if (get('phone')) lines.push(`Phone: ${get('phone')}`);
    lines.push('', get('message'));
    setSending(true);
    setError('');
    try {
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
        name: get('name'),
        email: get('email'),
        message: lines.join('\n'),
      }, { publicKey: EMAILJS.publicKey });
      setSent(true);
    } catch (err) {
      console.error('Consultation form failed to send:', err);
      setError(`Something went wrong sending your message. Please try again, or call us at ${SITE.phone}.`);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="cp-form-done">
        <p className="cp-h3-xl">We’ll be in touch.</p>
        <p className="cp-p">Expect a reply within one business day. If it’s urgent, call {SITE.phone}.</p>
      </div>
    );
  }

  const id = (k: string) => `${idPrefix}-${k}`;
  return (
    <form className="cp-form" aria-label="Book a free consultation" onSubmit={onSubmit}>
      <div className="cp-form-row">
        <div className="cp-field">
          <label htmlFor={id('name')} className="cp-label">Name</label>
          <input id={id('name')} name="name" type="text" autoComplete="name" required placeholder="Jane Smith" className="cp-input" />
        </div>
        <div className="cp-field">
          <label htmlFor={id('email')} className="cp-label">Email</label>
          <input id={id('email')} name="email" type="email" autoComplete="email" required placeholder="jane@company.com" className="cp-input" />
        </div>
      </div>
      {extended && (
        <div className="cp-form-row">
          <div className="cp-field">
            <label htmlFor={id('company')} className="cp-label">Company <span className="cp-optional">(optional)</span></label>
            <input id={id('company')} name="company" type="text" autoComplete="organization" placeholder="Your business" className="cp-input" />
          </div>
          <div className="cp-field">
            <label htmlFor={id('phone')} className="cp-label">Phone <span className="cp-optional">(optional)</span></label>
            <input id={id('phone')} name="phone" type="tel" autoComplete="tel" placeholder="(555) 555-0123" className="cp-input" />
          </div>
        </div>
      )}
      <div className="cp-form-row">
        <div className="cp-field">
          <label htmlFor={id('service')} className="cp-label">What do you need help with?</label>
          <div className="cp-select">
            <select id={id('service')} name="service" defaultValue="" className="cp-input">
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
            <Chevron />
          </div>
        </div>
        <div className="cp-field">
          <label htmlFor={id('timeline')} className="cp-label">Timeline</label>
          <div className="cp-select">
            <select id={id('timeline')} name="timeline" defaultValue="" className="cp-input">
              <option value="">When do you need it?</option>
              {TIMELINES.map((o) => <option key={o}>{o}</option>)}
            </select>
            <Chevron />
          </div>
        </div>
      </div>
      <div className="cp-field">
        <label htmlFor={id('message')} className="cp-label">Anything we should know? <span className="cp-optional">(optional)</span></label>
        <textarea id={id('message')} name="message" rows={extended ? 4 : 3} placeholder="What are you building? What’s the goal?" className="cp-input" />
      </div>
      <button type="submit" className="cp-btn cp-btn-block cp-lift cp-arrow" disabled={sending}>
        {sending ? 'Sending…' : <>Book my free call <Arrow /></>}
      </button>
      {error
        ? <p role="alert" className="cp-form-error">{error}</p>
        : <p className="cp-form-note">No credit card needed. 30-minute call, zero commitment.</p>}
    </form>
  );
}
