'use client';

import { useState, type FormEvent } from 'react';

type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const [state, setState] = useState<SubmissionState>('idle');
  const [feedback, setFeedback] = useState('');
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessKey) {
      setState('error');
      setFeedback('The enquiry form is not configured yet. Please email balatech1472@gmail.com directly.');
      return;
    }

    setState('sending');
    setFeedback('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', accessKey);
    formData.append('subject', 'New website enquiry — BalaTech IT Solutions');
    formData.append('from_name', 'BalaTech IT Solutions website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await response.json() as { success?: boolean };

      if (!response.ok || !result.success) {
        throw new Error('Submission failed');
      }

      form.reset();
      setState('success');
      setFeedback('Thank you for contacting BalaTech IT Solutions. Your enquiry has been submitted successfully.');
    } catch {
      setState('error');
      setFeedback('We could not send your enquiry right now. Please try again or email balatech1472@gmail.com.');
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Project enquiry form">
      <div className="form-row">
        <div>
          <label htmlFor="contact-name">Your name *</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="contact-email">Email address *</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com" />
        </div>
      </div>
      <div className="form-row">
        <div>
          <label htmlFor="contact-company">Business / organisation</label>
          <input id="contact-company" name="company" type="text" autoComplete="organization" maxLength={120} placeholder="Your business name" />
        </div>
        <div>
          <label htmlFor="contact-service">What do you need? *</label>
          <select id="contact-service" name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            <option value="Website design and development">Website design & development</option>
            <option value="Web application">Web application</option>
            <option value="Mobile application">Mobile application (Android / iOS)</option>
            <option value="E-commerce website or app">E-commerce website / app</option>
            <option value="Custom software or business dashboard">Custom software / business dashboard</option>
            <option value="API and integrations">API development & integrations</option>
            <option value="UI/UX design">UI/UX design</option>
            <option value="Website or app maintenance">Maintenance & support</option>
            <option value="Other digital solution">Other / something else</option>
            <option value="Not sure yet">Not sure yet — help me choose</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="contact-budget">Estimated budget (optional)</label>
        <select id="contact-budget" name="budget" defaultValue="">
          <option value="">Prefer to discuss</option>
          <option>Under ₹10,000</option>
          <option>₹10,000–₹25,000</option>
          <option>₹25,000–₹50,000</option>
          <option>₹50,000+</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-message">Tell us about your project *</label>
        <textarea id="contact-message" name="message" minLength={10} maxLength={4000} required placeholder="What would you like to build, and what should it help your business achieve?" />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="status">Please do not include passwords, payment details, or sensitive personal information.</p>
      <button className="btn primary form-submit" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending enquiry…' : state === 'success' ? 'Send another enquiry ↗' : 'Send project enquiry ↗'}
      </button>
      {feedback && <p className={`form-status ${state}`} role="status" aria-live="polite">{feedback}</p>}
    </form>
  );
}
