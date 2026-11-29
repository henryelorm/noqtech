'use client';

import { useState, type FormEvent } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';
import { COMPANY, PRODUCTS, SERVICES } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const INTERESTS = [...SERVICES.map((s) => s.name), ...PRODUCTS.map((p) => p.name), 'Something else'];

const field =
  'w-full rounded-xl border border-line-strong bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-muted transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

/** Project enquiry form. Sends to NoqTech's inbox through Web3Forms (works on a static site). */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: COMPANY.web3formsKey,
          subject: `New project enquiry from ${data.name || 'the website'}`,
          from_name: 'NoqTech website',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || 'Request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-3xl bg-paper p-8 sm:p-12">
        <CircleCheck className="h-10 w-10 text-live-text" aria-hidden="true" />
        <h2 className="mt-6 text-title">Thanks — we’ve got your message.</h2>
        <p className="mt-4 text-lg">We’ll reply {COMPANY.responseTime}. Keep an eye on your inbox.</p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-paper p-6 sm:p-10" aria-describedby="form-note">
      {/* Spam trap: hidden from people, bots fill it in and Web3Forms discards the message */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="organisation" className="mb-2 block text-sm font-semibold text-ink">
            Organisation <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="organisation" name="organisation" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="interest" className="mb-2 block text-sm font-semibold text-ink">
            What do you need?
          </label>
          <select id="interest" name="interest" required defaultValue="" className={field}>
            <option value="" disabled>
              Choose one
            </option>
            {INTERESTS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">
            Tell us about your project
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="What would you like to build, and what are you using today?"
            className={`${field} resize-y`}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-muted">
          We reply {COMPANY.responseTime}. No phone calls needed.
        </p>
        <Button type="submit" size="lg" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send message <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>

      <div aria-live="polite">
        {status === 'error' && (
          <p className="mt-6 flex items-start gap-2 rounded-xl bg-white p-4 text-sm text-ink">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#b42318]" aria-hidden="true" />
            <span>
              Sorry, your message didn’t send. Please try again, or email us at{' '}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-brand underline">
                {COMPANY.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
