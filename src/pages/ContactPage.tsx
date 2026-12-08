import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';
import { submitEnquiry, type SubmissionResult } from '@/lib/enquiryAdapter';

const inputClass = 'mt-2 h-12 w-full rounded-xl border border-[#DCD8CF] bg-[#F8F7F3] px-4 text-sm text-ink transition-colors placeholder:text-ink-muted/60 focus:border-[#F2A33A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F2A33A]/20';
const labelClass = 'block text-sm font-medium text-ink';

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
    try {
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
      setResult(res);
    } catch {
      setError('We could not send your enquiry just now. Please call or email Stardell directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout
      title="Contact Stardell Electrical"
      description="Contact Stardell Electrical on 031 464 5099 or info@stardell.co.za, or send a short enquiry online."
    >
      <section className="relative overflow-hidden bg-navy text-limestone">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-44 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" />
        <div className="relative mx-auto max-w-[1380px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#F2A33A]">
              <span className="h-px w-7 bg-[#F2A33A]" /> Contact / Start a conversation
            </p>
            <h1 className="mt-5 max-w-[13ch] font-display text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.045em]">
              Tell us what needs attention.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-limestone/70 sm:text-lg">
              Call for a direct conversation or send a short enquiry below. For a detailed installation scope or supporting photographs, use the guided quotation process.
            </p>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-[#F2A33A] via-[#F2A33A]/40 to-transparent" />
      </section>

      <section className="bg-limestone py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <aside className="space-y-5 lg:col-span-4">
            <div className="border-b border-[#D9D5CC] pb-5">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-action">Direct channels</p>
              <h2 className="mt-2 font-display text-2xl font-medium text-ink">Reach the team.</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">Choose the channel that suits the urgency and detail of your enquiry.</p>
            </div>

            <a href={SITE_INFO.phoneHref} className="group flex items-start gap-4 py-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2A33A]/15 text-action transition-colors group-hover:bg-[#F2A33A]/30"><Phone className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-ink-muted">Telephone</span>
                <span className="mt-1 block font-mono text-xl font-semibold text-ink group-hover:text-action">{SITE_INFO.phoneDisplay}</span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-muted">{SITE_INFO.hoursPendingNote}</span>
              </span>
              <ArrowRight className="ml-auto mt-2 h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-action" />
            </a>

            <a href={SITE_INFO.emailHref} className="group flex items-start gap-4 border-t border-[#D9D5CC] py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2A33A]/15 text-action"><Mail className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-ink-muted">Email</span>
                <span className="mt-1 block break-all text-base font-semibold text-ink group-hover:text-action">{SITE_INFO.email}</span>
              </span>
              <ArrowRight className="ml-auto mt-2 h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-action" />
            </a>

            <div className="flex items-start gap-4 border-t border-[#D9D5CC] py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2A33A]/15 text-action"><MapPin className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-ink-muted">Operating base</span>
                <span className="mt-1 block text-base font-semibold text-ink">{SITE_INFO.baseLocality}</span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-muted">Exact street address and public office hours are pending confirmation.</span>
              </span>
            </div>

            <div className="rounded-2xl bg-navy p-6 text-limestone">
              <div className="flex items-center gap-2 text-[#F2A33A]"><MessageSquare className="h-4 w-4" /><span className="font-mono text-[0.65rem] uppercase tracking-[0.15em]">Detailed project?</span></div>
              <h3 className="mt-3 font-display text-xl font-medium">Use the guided quotation flow.</h3>
              <p className="mt-2 text-sm leading-relaxed text-limestone/65">Provide the property type, work required and supporting photographs in one structured request.</p>
              <Link to="/quote" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F2A33A] hover:text-white">
                Start a quotation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="bg-white p-6 shadow-[0_20px_65px_rgba(7,18,30,0.07)] sm:p-10 lg:p-12">
              {result ? (
                <div role="status" aria-live="polite" className="flex min-h-[360px] items-center">
                  <div className="max-w-xl">
                    {result.status === 'delivered' ? <CheckCircle2 className="h-8 w-8 text-emerald-700" /> : <Info className="h-8 w-8 text-action" />}
                    <p className="mt-5 font-mono text-xs text-ink-muted">Reference {result.referenceCode}</p>
                    <h2 className="mt-2 font-display text-3xl font-medium text-ink">
                      {result.status === 'delivered' ? 'Message sent' : result.status === 'prototype_unconfigured' ? 'Enquiry validated' : 'Unable to send message'}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{result.message}</p>
                    <button type="button" onClick={() => setResult(null)} className="mt-7 text-sm font-semibold text-action underline underline-offset-4">Send another enquiry</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} noValidate className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E7E3DB] pb-5">
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-action">Online enquiry</p>
                      <h2 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">How can we help?</h2>
                      <p className="mt-2 text-sm text-ink-muted">Fields marked optional can be left blank.</p>
                    </div>
                    <span className="rounded-full bg-stone px-3 py-1.5 text-xs text-ink-muted">Usually takes 2 minutes</span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div><label htmlFor="contact-name" className={labelClass}>Your name *</label><input id="contact-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Full name" /></div>
                    <div><label htmlFor="contact-phone" className={labelClass}>Telephone *</label><input id="contact-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} placeholder="e.g. 082 000 0000" /></div>
                    <div><label htmlFor="contact-email" className={labelClass}>Email address <span className="font-normal text-ink-muted">(optional)</span></label><input id="contact-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@example.com" /></div>
                    <div><label htmlFor="contact-suburb" className={labelClass}>Property suburb <span className="font-normal text-ink-muted">(optional)</span></label><input id="contact-suburb" autoComplete="address-level2" value={suburb} onChange={(e) => setSuburb(e.target.value)} className={inputClass} placeholder="Where is the work required?" /></div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>Tell us briefly what you need *</label>
                    <textarea id="contact-message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-2 w-full rounded-xl border border-[#DCD8CF] bg-[#F8F7F3] p-4 text-sm leading-relaxed text-ink transition-colors placeholder:text-ink-muted/60 focus:border-[#F2A33A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F2A33A]/20" placeholder="Describe the electrical work, fault or inspection you need help with..." />
                    <p className="mt-2 text-xs text-ink-muted">At least 10 characters. For active electrical hazards, do not touch exposed wiring or open a distribution board; call directly.</p>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#F2A33A]" />
                    <span>I consent to Stardell Electrical using these details to respond to my enquiry.</span>
                  </label>

                  {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E3DB] pt-5">
                    <p className="max-w-xs text-xs leading-relaxed text-ink-muted">Your details are used to respond to this enquiry.</p>
                    <button type="submit" disabled={submitting} className="btn-tactile group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F2A33A] px-7 text-sm font-semibold text-navy hover:bg-[#ffb84f] disabled:cursor-not-allowed disabled:opacity-60">
                      {submitting ? 'Sending enquiry…' : 'Send enquiry'} <ArrowRight className="btn-arrow h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
