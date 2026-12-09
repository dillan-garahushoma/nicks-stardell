import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock3, Info, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';
import { submitEnquiry, type SubmissionResult } from '@/lib/enquiryAdapter';

const LOCALITY_MAP_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=30.87%2C-29.91%2C30.97%2C-29.82&layer=mapnik';
const LOCALITY_MAP_URL = 'https://www.openstreetmap.org/#map=12/-29.864/30.915';
const WHATSAPP_URL = 'https://wa.me/27314645099';
const BUSINESS_ADDRESS = 'Factory 2, 59 Carrick Road, Queensburgh, Malvern, 4092 (above Toms Hardware)';
const BUSINESS_HOURS = 'Monday–Friday, 07:30–17:00';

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
      heroTone="dark"
    >
      <section className="surface-dark bg-navy text-paper">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-dark"><span className="h-px w-7 bg-amber" />Contact Stardell</p>
            <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-bold leading-[1.03] tracking-[-0.03em]">Talk through the work you need.</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-on-dark">Call for a straightforward enquiry, or send a short message below. For detailed project scoping, use the guided quotation.</p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            <a href={SITE_INFO.phoneHref} className="group min-h-28 rounded-2xl border border-white/15 p-5 transition-colors hover:border-amber/70 hover:bg-navy-raised">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-muted-on-dark"><Phone className="h-4 w-4 text-amber" aria-hidden="true" />Telephone</span>
              <span className="mt-4 block font-display text-xl font-semibold text-paper group-hover:text-amber sm:text-2xl">{SITE_INFO.phoneDisplay}</span>
            </a>
            <a href={SITE_INFO.emailHref} className="group min-h-28 rounded-2xl border border-white/15 p-5 transition-colors hover:border-amber/70 hover:bg-navy-raised">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-muted-on-dark"><Mail className="h-4 w-4 text-amber" aria-hidden="true" />Email</span>
              <span className="mt-4 block break-all font-display text-lg font-semibold text-paper group-hover:text-amber sm:text-xl">{SITE_INFO.email}</span>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-white/15 p-5 transition-colors hover:border-amber/70 hover:bg-navy-raised sm:col-span-2">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-muted-on-dark"><MessageCircle className="h-4 w-4 text-amber" aria-hidden="true" />WhatsApp direct</span>
              <span className="flex items-center gap-3 font-display text-lg font-semibold text-paper group-hover:text-amber sm:text-xl">Start a chat <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
            </a>
          </div>
        </div>
      </section>

      <section className="surface-light bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-last lg:order-first lg:col-span-5">
              <div className="rounded-[1.5rem] border border-[#ccc] bg-white/75 p-6 shadow-[0_20px_55px_rgba(242,163,58,0.12)] backdrop-blur-md sm:p-8">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-on-light">Operating base</p>
                    <p className="mt-1 text-base font-semibold text-navy">{SITE_INFO.baseLocality}</p>
                  </div>
                </div>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-start gap-4 border-t border-[#ccc] pt-5 text-navy hover:text-amber">
                  <MessageCircle className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span><span className="block text-xs uppercase tracking-wider text-muted-on-light">WhatsApp direct</span><span className="mt-1 block text-sm font-semibold">Start a WhatsApp chat</span></span>
                </a>
                <div className="mt-5 flex items-start gap-4 border-t border-[#ccc] pt-5 text-navy">
                  <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span><span className="block text-xs uppercase tracking-wider text-muted-on-light">Street address</span><span className="mt-1 block text-sm font-semibold leading-relaxed">{BUSINESS_ADDRESS}</span></span>
                </div>
                <div className="mt-5 flex items-start gap-4 border-t border-[#ccc] pt-5 text-navy">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span><span className="block text-xs uppercase tracking-wider text-muted-on-light">Operating hours</span><span className="mt-1 block text-sm font-semibold">{BUSINESS_HOURS}</span></span>
                </div>
                <Link to="/quote" className="btn-tactile group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-control-border-light bg-white/80 px-6 text-sm font-semibold text-navy hover:bg-stone">
                  <span>Detailed project? Start a quotation</span><ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="order-first lg:order-last lg:col-span-7">
              <div className="rounded-[1.5rem] border border-[#ccc] bg-white/80 p-7 shadow-[0_24px_65px_rgba(242,163,58,0.15)] backdrop-blur-md sm:p-10 lg:p-11">
                {result ? (
                  <div role="status" aria-live="polite" className="space-y-4">
                    <div className="flex items-start gap-3">
                      {result.status === 'delivered' ? (
                        <CheckCircle2 className="mt-0.5 h-6 w-6 text-success" aria-hidden="true" />
                      ) : (
                        <Info className="mt-0.5 h-6 w-6 text-navy" aria-hidden="true" />
                      )}
                      <div>
                        <p className="font-sans tabular-nums text-xs text-muted-on-light">
                          Reference {result.referenceCode}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-semibold text-navy">
                          {result.status === 'delivered'
                            ? 'Message sent'
                            : result.status === 'prototype_unconfigured'
                              ? 'Validated — endpoint not yet connected'
                              : 'Unable to send message'}
                        </h2>
                        <p className="mt-2 text-base leading-[1.55] text-muted-on-light">
                          {result.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} noValidate className="space-y-6">
                    <div className="border-b border-surface-divider pb-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">Quick enquiry</p>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-navy sm:text-3xl">Send a quick enquiry</h2>
                    </div>
                    <p className="text-base text-muted-on-light">
                      Share a short description for a quick response. For detailed scoping or photos, use the{' '}
                      <Link to="/quote" className="font-semibold text-navy underline underline-offset-4">
                        guided quotation flow
                      </Link>
                      .
                    </p>

                    <div className="grid grid-cols-1 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
                          Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="mt-2 h-12 w-full rounded-xl border border-[#ccc] bg-white/70 px-4 text-base text-navy placeholder:text-muted-on-light focus:border-amber focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/35"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy">
                          Telephone <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="031 464 5099"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="mt-2 h-12 w-full rounded-xl border border-[#ccc] bg-white/70 px-4 text-base text-navy placeholder:text-muted-on-light focus:border-amber focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/35"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5">
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
                          Email (optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.co.za"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-2 h-12 w-full rounded-xl border border-[#ccc] bg-white/70 px-4 text-base text-navy placeholder:text-muted-on-light focus:border-amber focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/35"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-suburb" className="block text-sm font-semibold text-navy">
                          Property suburb (optional)
                        </label>
                        <input
                          id="contact-suburb"
                          type="text"
                          autoComplete="address-level2"
                          placeholder="Queensburgh or nearby area"
                          value={suburb}
                          onChange={(e) => setSuburb(e.target.value)}
                          className="mt-2 h-12 w-full rounded-xl border border-[#ccc] bg-white/70 px-4 text-base text-navy placeholder:text-muted-on-light focus:border-amber focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/35"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
                        What do you need help with? <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        minLength={10}
                        placeholder="Briefly describe the electrical work or issue."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#ccc] bg-white/70 p-4 text-base text-navy placeholder:text-muted-on-light focus:border-amber focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/35"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-on-light">
                      <input
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-control-border-light text-navy"
                      />
                      <span>
                        I consent to Stardell Electrical using these details to respond to my
                        enquiry.
                      </span>
                    </label>

                    {error && (
                      <p className="text-sm font-semibold text-error" role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-tactile inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-amber px-7 text-sm font-semibold uppercase tracking-[0.08em] text-navy hover:bg-amber-hover disabled:bg-control-border-light disabled:text-white transition-colors"
                    >
                      <span>{submitting ? 'Sending…' : 'Send Enquiry'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <section aria-labelledby="contact-map-heading" className="mt-16 sm:mt-20">
            <div className="mx-auto mb-6 flex w-full flex-col justify-between gap-3 sm:w-[80%] sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">Visit our area</p>
                <h2 id="contact-map-heading" className="mt-2 font-display text-2xl font-semibold text-navy sm:text-3xl">Find Stardell’s base area</h2>
              </div>
              <a href={LOCALITY_MAP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-amber">
                <span>Open map</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <figure className="mx-auto w-full overflow-hidden rounded-[1.25rem] bg-stone shadow-[0_22px_65px_rgba(242,163,58,0.2)] sm:w-[80%]">
              <iframe
                src={LOCALITY_MAP_EMBED_URL}
                title="OpenStreetMap centered on Stardell Electrical's Queensburgh and Malvern base area"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block h-[18rem] w-full sm:h-[25rem]"
              />
              <figcaption className="bg-white/80 px-5 py-4 text-sm text-muted-on-light">{SITE_INFO.baseLocality}</figcaption>
            </figure>
          </section>
        </div>
      </section>
    </SiteLayout>
  );
}
