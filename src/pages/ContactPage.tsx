import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Mail, MapPin, Phone } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';
import { submitEnquiry, type SubmissionResult } from '@/lib/enquiryAdapter';

export function ContactPage() {
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [suburb, setSuburb] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [consent, setConsent] = React.useState(false);
  const [error, setError] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<SubmissionResult | null>(null);
  const [idempotencyKey] = React.useState(() =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!name.trim() || phone.replace(/\D/g, '').length < 9 || message.trim().length < 10) {
      setError('Please enter your name, a valid telephone number, and a brief enquiry message.');
      return;
    }
    if (!consent) {
      setError('Please confirm permission for Stardell Electrical to respond.');
      return;
    }
    setError('');
    setSubmitting(true);
    const res = await submitEnquiry({
      serviceId: 'unsure',
      propertyType: 'Not specified (Quick Contact)',
      suburb: suburb.trim() || 'Not specified',
      scopeSelection: [],
      description: message.trim(),
      attachments: [],
      fullName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      preferredContact: 'phone',
      privacyConsent: consent,
      idempotencyKey,
    });
    setSubmitting(false);
    setResult(res);
  };

  return (
    <SiteLayout
      title="Contact Stardell Electrical"
      description="Contact Stardell Electrical directly on 031 464 5099 or info@stardell.co.za, or start a guided quotation enquiry."
    >
      <section className="bg-limestone pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                Direct Contact
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-medium leading-[1.08] text-ink">
                Speak with Stardell Electrical.
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                Call our office directly for electrical faults or straightforward enquiries, or use
                our guided quotation experience for detailed installation scoping.
              </p>

              <div className="mt-7 divide-y divide-hairline border-t border-b border-hairline">
                <div className="py-4 flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">Telephone</p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="mt-1 block font-mono text-xl font-medium text-ink hover:text-action"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-ink-muted">{SITE_INFO.hoursPendingNote}</p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">Email</p>
                    <a
                      href={SITE_INFO.emailHref}
                      className="mt-1 block text-lg font-medium text-ink hover:text-action"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">Base Area</p>
                    <p className="mt-1 text-base font-medium text-ink">{SITE_INFO.baseLocality}</p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Exact street unit &amp; map coordinates are withheld pending address verification.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/quote"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-action px-7 text-sm font-medium text-limestone hover:bg-action-hover"
                >
                  <span>Open Guided Quotation Flow</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2.25rem] border border-hairline bg-white p-7 sm:p-11 shadow-elevated">
                {result ? (
                  <div role="status" aria-live="polite" className="space-y-4">
                    <div className="flex items-start gap-3">
                      {result.status === 'delivered' ? (
                        <CheckCircle2 className="mt-0.5 h-6 w-6 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Info className="mt-0.5 h-6 w-6 text-action" aria-hidden="true" />
                      )}
                      <div>
                        <p className="font-mono text-xs text-ink-muted">
                          Reference {result.referenceCode}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-medium text-ink">
                          {result.status === 'delivered'
                            ? 'Message sent'
                            : result.status === 'prototype_unconfigured'
                              ? 'Validated — endpoint not yet connected'
                              : 'Unable to send message'}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {result.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} noValidate className="space-y-5">
                    <h2 className="font-display text-2xl font-medium text-ink">
                      Send a concise enquiry
                    </h2>
                    <p className="text-sm text-ink-muted">
                      For detailed job scoping or attaching DB board photos, use the{' '}
                      <Link to="/quote" className="font-medium text-action underline underline-offset-4">
                        guided quotation flow
                      </Link>
                      .
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="mt-1.5 h-12 w-full rounded-2xl border border-hairline bg-limestone/60 px-4 text-sm text-ink focus:border-action focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">
                          Telephone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="mt-1.5 h-12 w-full rounded-2xl border border-hairline bg-limestone/60 px-4 text-sm text-ink focus:border-action focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                          Email (optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-1.5 h-12 w-full rounded-2xl border border-hairline bg-limestone/60 px-4 text-sm text-ink focus:border-action focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-suburb" className="block text-sm font-medium text-ink">
                          Suburb
                        </label>
                        <input
                          id="contact-suburb"
                          type="text"
                          value={suburb}
                          onChange={(e) => setSuburb(e.target.value)}
                          className="mt-1.5 h-12 w-full rounded-2xl border border-hairline bg-limestone/60 px-4 text-sm text-ink focus:border-action focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                        How can we help?
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-hairline bg-limestone/60 p-4 text-sm text-ink focus:border-action focus:bg-white focus:outline-none"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 text-xs sm:text-sm text-ink-muted">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-hairline text-action"
                      />
                      <span>
                        I consent to Stardell Electrical using these details to respond to my
                        enquiry.
                      </span>
                    </label>

                    {error && (
                      <p className="text-xs text-red-700" role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-action px-7 text-sm font-medium text-limestone hover:bg-action-hover disabled:opacity-60 transition-colors"
                    >
                      <span>{submitting ? 'Sending…' : 'Send Enquiry'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
