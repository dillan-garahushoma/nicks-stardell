import * as React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileUp,
  HelpCircle,
  Home,
  Info,
  Mail,
  MessageSquare,
  Paperclip,
  Phone,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Trash2,
} from 'lucide-react';
import { SERVICE_FAMILIES, type ServiceId } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import { Timeline, type TimelineItem } from '@/components/ui/timeline';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import {
  submitEnquiry,
  validateAttachmentFiles,
  validateEnquiryPayload,
  type EnquiryPayload,
  type SubmissionResult,
} from '@/lib/enquiryAdapter';
import { cn } from '@/lib/utils';

type StageKey =
  | 'service'
  | 'property'
  | 'work'
  | 'attachments'
  | 'contact'
  | 'review';

const STAGE_DEFINITIONS: { key: StageKey; title: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'service', title: 'What you need help with', icon: Sparkles },
  { key: 'property', title: 'About the property', icon: Building2 },
  { key: 'work', title: 'Describe the work', icon: ClipboardCheck },
  { key: 'attachments', title: 'Supporting information', icon: Paperclip },
  { key: 'contact', title: 'How to reach you', icon: MessageSquare },
  { key: 'review', title: 'Review and submit', icon: ShieldCheck },
];

const PROPERTY_OPTIONS = [
  'Free-standing house',
  'Townhouse / apartment',
  'Office / retail space',
  'Workshop / light industrial',
  'Other / unsure',
];

const SERVICE_SCOPE_CHIPS: Record<ServiceId | 'unsure', string[]> = {
  residential: [
    'Home wiring or rewiring',
    'Additional plug points / stove or geyser circuit',
    'Indoor, outdoor, or security lighting',
    'Residential DB board or surge upgrade',
  ],
  commercial: [
    'Office or retail power & lighting',
    'Three-phase or workshop equipment circuit',
    'DB board expansion or labelling',
    'Scheduled commercial maintenance',
  ],
  maintenance: [
    'Earth leakage or breaker keeps tripping',
    'Partial power loss',
    'Overheating plug, switch, or isolator',
    'DB board repair or upgrade',
  ],
  compliance: [
    'Pre-sale / transfer CoC inspection',
    'Landlord or insurance inspection',
    'Earthing & lightning protection',
    'Remedial work from an inspection list',
  ],
  'solar-backup': [
    'Brand-new solar PV installation',
    'Inverter & battery DB integration',
    'Generator integration & changeover switch',
    'Essential-circuit splitting & surge protection',
  ],
  unsure: [
    'General electrical inspection',
    'Mixed residential / property maintenance',
    'Advice before renovating or installing equipment',
  ],
};

const SERVICE_ICONS: Record<ServiceId | 'unsure', React.ComponentType<{ className?: string }>> = {
  residential: Home,
  commercial: Building2,
  maintenance: AlertTriangle,
  compliance: ShieldCheck,
  'solar-backup': SunMedium,
  unsure: HelpCircle,
};

export function QuotationWizard() {
  const [searchParams] = useSearchParams();
  const initialParam = searchParams.get('service') as ServiceId | 'unsure' | null;
  const validInitialService: ServiceId | 'unsure' =
    initialParam &&
    (initialParam === 'unsure' || SERVICE_FAMILIES.some((s) => s.id === initialParam))
      ? initialParam
      : 'residential';

  const [stageIndex, setStageIndex] = React.useState(0);
  const [maxVisited, setMaxVisited] = React.useState(0);

  const [serviceId, setServiceId] = React.useState<ServiceId | 'unsure'>(validInitialService);
  const [propertyType, setPropertyType] = React.useState('');
  const [suburb, setSuburb] = React.useState('');
  const [cocContext, setCocContext] = React.useState('');
  const [commercialSupply, setCommercialSupply] = React.useState('');
  const [solarNewEquipmentConfirmed, setSolarNewEquipmentConfirmed] = React.useState(false);

  const [scopeSelection, setScopeSelection] = React.useState<string[]>([]);
  const [description, setDescription] = React.useState('');

  const [files, setFiles] = React.useState<File[]>([]);
  const [fileErrors, setFileErrors] = React.useState<string[]>([]);

  const [fullName, setFullName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [preferredContact, setPreferredContact] = React.useState<'phone' | 'email'>('phone');
  const [privacyConsent, setPrivacyConsent] = React.useState(false);
  const [honeypot, setHoneypot] = React.useState('');

  const [stepErrors, setStepErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submissionResult, setSubmissionResult] = React.useState<SubmissionResult | null>(null);
  const [idempotencyKey] = React.useState(() =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  const headingRef = React.useRef<HTMLHeadingElement>(null);

  const currentStage = STAGE_DEFINITIONS[stageIndex];
  const selectedServiceObj =
    serviceId === 'unsure'
      ? null
      : SERVICE_FAMILIES.find((s) => s.id === serviceId) ?? SERVICE_FAMILIES[0];

  const jumpToStage = (targetIndex: number) => {
    setStepErrors({});
    setStageIndex(targetIndex);
    setMaxVisited((prev) => Math.max(prev, targetIndex));
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const toggleScopeChip = (chip: string) => {
    setScopeSelection((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const { validFiles, errors } = validateAttachmentFiles(e.target.files);
    setFileErrors(errors);
    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles].slice(0, 3));
    }
    e.target.value = '';
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setFileErrors([]);
  };

  const validateCurrentStage = (): boolean => {
    const errors: Record<string, string> = {};

    if (currentStage.key === 'property') {
      if (!propertyType) errors.propertyType = 'Please choose the property or premises type.';
      if (!suburb.trim() || suburb.trim().length < 2) {
        errors.suburb = 'Please enter your suburb or area.';
      }
      if (serviceId === 'solar-backup' && !solarNewEquipmentConfirmed) {
        errors.solarNewEquipmentConfirmed =
          'Please confirm you understand Stardell installs brand-new solar equipment only.';
      }
    }

    if (currentStage.key === 'work') {
      if (!description.trim() || description.trim().length < 12) {
        errors.description =
          'Please add a brief description (at least 12 characters) so we can understand the scope.';
      }
    }

    if (currentStage.key === 'contact') {
      if (!fullName.trim() || fullName.trim().length < 2) {
        errors.fullName = 'Please enter your name.';
      }
      if (phone.replace(/\D/g, '').length < 9) {
        errors.phone = 'Please enter a valid contact telephone number.';
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.email = 'Please check the email address format.';
      } else if (preferredContact === 'email' && !email.trim()) {
        errors.email = 'Please provide an email address when Email is selected.';
      }
      if (!privacyConsent) {
        errors.privacyConsent =
          'Please confirm consent for Stardell Electrical to respond to this enquiry.';
      }
    }

    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (!validateCurrentStage()) return;
    const next = Math.min(stageIndex + 1, STAGE_DEFINITIONS.length - 1);
    jumpToStage(next);
  };

  const handleBack = () => {
    const prev = Math.max(stageIndex - 1, 0);
    jumpToStage(prev);
  };

  const buildPayload = (): EnquiryPayload => ({
    serviceId,
    propertyType,
    suburb: suburb.trim(),
    scopeSelection,
    description: description.trim(),
    solarNewEquipmentConfirmed: serviceId === 'solar-backup' ? solarNewEquipmentConfirmed : undefined,
    cocContext: serviceId === 'compliance' ? cocContext : undefined,
    commercialSupply: serviceId === 'commercial' ? commercialSupply : undefined,
    attachments: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    preferredContact,
    privacyConsent,
    honeypot,
    idempotencyKey,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = buildPayload();
    const fullErrors = validateEnquiryPayload(payload);
    if (Object.keys(fullErrors).length > 0) {
      setStepErrors(fullErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await submitEnquiry(payload, files);
    setIsSubmitting(false);
    setSubmissionResult(result);
  };

  const timelineItems: TimelineItem[] = STAGE_DEFINITIONS.map((stage, idx) => {
    const Icon = stage.icon;
    const isCompleted = idx < stageIndex || Boolean(submissionResult && idx <= stageIndex);
    const isActive = idx === stageIndex && !submissionResult;
    const canJump = !submissionResult && idx <= maxVisited && idx !== stageIndex;

    return {
      id: stage.key,
      title: stage.title,
      status: isCompleted ? 'completed' : isActive ? 'active' : 'pending',
      icon: isCompleted ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Icon className="h-3.5 w-3.5" aria-hidden="true" />,
      interactive: canJump,
    };
  });

  if (submissionResult) {
    const isLiveDelivered = submissionResult.status === 'delivered';
    const isPrototype = submissionResult.status === 'prototype_unconfigured';

    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-3xl rounded-[2.25rem] border border-control-border-light bg-white p-8 sm:p-12 shadow-elevated"
      >
        <div className="flex items-start gap-4">
          <span
            className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-full',
              isLiveDelivered
                ? 'bg-success-bg text-success'
                : isPrototype
                  ? 'bg-stone text-navy'
                  : 'bg-error-bg text-error'
            )}
          >
            {isLiveDelivered ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Info className="h-6 w-6" aria-hidden="true" />
            )}
          </span>

          <div>
            <p className="font-sans tabular-nums text-xs uppercase tracking-[0.14em] text-muted-on-light">
              Reference {submissionResult.referenceCode}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-navy">
              {isLiveDelivered
                ? 'Enquiry received by Stardell Electrical'
                : isPrototype
                  ? 'Validation complete — live delivery endpoint not yet connected'
                  : 'Enquiry could not be submitted'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-on-light">
              {submissionResult.message}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-control-border-light bg-paper p-5 text-sm">
          <p className="font-display font-semibold text-navy">Summary captured</p>
          <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-muted-on-light">
            <div>
              <dt className="text-xs uppercase tracking-wider">Discipline</dt>
              <dd className="text-navy font-semibold">
                {selectedServiceObj ? selectedServiceObj.title : 'General / Unsure'}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider">Property &amp; Suburb</dt>
              <dd className="text-navy font-semibold">
                {propertyType} — {suburb}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={SITE_INFO.phoneHref}
            className="btn-tactile inline-flex h-12 items-center gap-2 rounded-full bg-amber px-7 font-sans tabular-nums text-sm font-semibold text-navy hover:bg-amber-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {SITE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={SITE_INFO.emailHref}
            className="btn-tactile inline-flex h-12 items-center gap-2 rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {SITE_INFO.email}</span>
          </a>
          {submissionResult.status === 'error' && (
            <button
              type="button"
              onClick={() => setSubmissionResult(null)}
              className="inline-flex h-12 items-center rounded-full px-5 text-sm font-semibold text-navy underline underline-offset-4"
            >
              Return to Review &amp; Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      {/* Visual Non-Numeric Progress Timeline */}
      <div className="rounded-[2rem] border border-control-border-light bg-white p-5 sm:p-7">
        <div className="hidden md:block">
          <Timeline
            items={timelineItems}
            orientation="horizontal"
            variant="compact"
            surface="light"
            onItemClick={(_, idx) => jumpToStage(idx)}
          />
        </div>
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-sm font-semibold text-navy">
              {currentStage.title}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {STAGE_DEFINITIONS.map((s, idx) => (
                <span
                  key={s.key}
                  className={cn(
                    'h-2 rounded-full transition-all',
                    idx === stageIndex
                      ? 'w-6 bg-navy'
                      : idx < stageIndex
                        ? 'w-2 bg-navy'
                        : 'w-2 bg-control-border-light'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Guided Stage + Live Visual Context */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8 rounded-[2.25rem] border border-control-border-light bg-white p-6 sm:p-10 shadow-elevated">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-2xl sm:text-3xl font-semibold text-navy focus:outline-none"
          >
            {currentStage.title}
          </h2>

          {/* STAGE: SERVICE */}
          {currentStage.key === 'service' && (
            <div className="mt-6 space-y-6">
              <p className="text-base text-muted-on-light">
                Choose the service area closest to your requirement, or choose “I am not sure yet” if
                you would like guidance.
              </p>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SERVICE_FAMILIES.map((service) => {
                  const Icon = SERVICE_ICONS[service.id];
                  const active = serviceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setServiceId(service.id);
                        setScopeSelection([]);
                      }}
                      className={cn(
                        'flex flex-col items-start gap-3 rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                        active
                          ? 'border-navy bg-stone ring-1 ring-navy'
                          : 'border-control-border-light bg-white hover:border-navy'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full border',
                          active
                            ? 'border-navy bg-navy text-paper'
                            : 'border-control-border-light bg-paper text-navy'
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-display text-lg font-semibold text-navy">
                          {service.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-on-light">
                          {service.shortTitle === 'Solar & Backup'
                            ? 'Brand-new solar equipment, inverters & generators.'
                            : service.summary}
                        </span>
                      </div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setServiceId('unsure');
                    setScopeSelection([]);
                  }}
                  className={cn(
                    'flex flex-col items-start gap-3 rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                    serviceId === 'unsure'
                      ? 'border-navy bg-stone ring-1 ring-navy'
                      : 'border-control-border-light bg-white hover:border-navy'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full border',
                      serviceId === 'unsure'
                        ? 'border-navy bg-navy text-paper'
                        : 'border-control-border-light bg-paper text-navy'
                    )}
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-display text-lg font-semibold text-navy">
                      I am not sure yet
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-on-light">
                      Describe the issue or property plan and we will help route the requirement.
                    </span>
                  </div>
                </button>
              </div>

              {serviceId === 'maintenance' && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-control-border-light bg-stone p-4 text-sm">
                  <p className="text-navy">
                    Need to speak with an electrician about an active fault? Call us directly.
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="btn-tactile inline-flex h-10 items-center gap-2 rounded-full bg-amber px-5 font-sans tabular-nums text-xs font-semibold text-navy hover:bg-amber-hover"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* STAGE: PROPERTY */}
          {currentStage.key === 'property' && (
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-sm font-semibold text-navy">Property or premises type</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {PROPERTY_OPTIONS.map((opt) => {
                    const selected = propertyType === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setPropertyType(opt);
                          setStepErrors((e) => ({ ...e, propertyType: '' }));
                        }}
                        className={cn(
                          'rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                          selected
                            ? 'border-navy bg-navy text-paper'
                            : 'border-control-border-light bg-white text-navy hover:bg-stone'
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {stepErrors.propertyType && (
                  <p className="mt-2 text-sm font-semibold text-error" role="alert">
                    {stepErrors.propertyType}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-suburb" className="block text-sm font-semibold text-navy">
                  Suburb or area
                </label>
                <input
                  id="quote-suburb"
                  type="text"
                  value={suburb}
                  onChange={(e) => {
                    setSuburb(e.target.value);
                    setStepErrors((err) => ({ ...err, suburb: '' }));
                  }}
                  placeholder="e.g. Queensburgh, Malvern, Pinetown, Westville"
                  className="mt-2 h-12 w-full rounded-2xl border border-control-border-light bg-white px-4 text-base text-navy placeholder:text-muted-on-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus"
                />
                {stepErrors.suburb && (
                  <p className="mt-2 text-sm font-semibold text-error" role="alert">
                    {stepErrors.suburb}
                  </p>
                )}
              </div>

              {serviceId === 'compliance' && (
                <div>
                  <p className="text-sm font-semibold text-navy">Reason for inspection (optional)</p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {[
                      'Property sale / transfer',
                      'Insurance check',
                      'Landlord compliance',
                      'Earthing / lightning check',
                    ].map((ctx) => (
                      <button
                        key={ctx}
                        type="button"
                        onClick={() => setCocContext(ctx)}
                        className={cn(
                          'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                          cocContext === ctx
                            ? 'border-navy bg-navy text-paper'
                            : 'border-control-border-light bg-white text-navy hover:bg-stone'
                        )}
                      >
                        {ctx}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {serviceId === 'commercial' && (
                <div>
                  <p className="text-sm font-semibold text-navy">Electrical supply if known (optional)</p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {['Single-phase', 'Three-phase', 'Not sure'].map((sup) => (
                      <button
                        key={sup}
                        type="button"
                        onClick={() => setCommercialSupply(sup)}
                        className={cn(
                          'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                          commercialSupply === sup
                            ? 'border-navy bg-navy text-paper'
                            : 'border-control-border-light bg-white text-navy hover:bg-stone'
                        )}
                      >
                        {sup}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {serviceId === 'solar-backup' && (
                <div className="rounded-2xl border border-control-border-light bg-stone p-5">
                  <p className="text-sm font-semibold text-navy">{SITE_INFO.solarPolicy}</p>
                  <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-muted-on-light">
                    <input
                      type="checkbox"
                      checked={solarNewEquipmentConfirmed}
                      onChange={(e) => {
                        setSolarNewEquipmentConfirmed(e.target.checked);
                        setStepErrors((err) => ({ ...err, solarNewEquipmentConfirmed: '' }));
                      }}
                      className="mt-1 h-4 w-4 rounded border-control-border-light text-navy"
                    />
                    <span>
                      I confirm my enquiry involves brand-new solar equipment (or inverter/generator
                      backup integration only).
                    </span>
                  </label>
                  {stepErrors.solarNewEquipmentConfirmed && (
                    <p className="mt-2 text-sm font-semibold text-error" role="alert">
                      {stepErrors.solarNewEquipmentConfirmed}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STAGE: WORK */}
          {currentStage.key === 'work' && (
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-sm font-semibold text-navy">
                  Select any items that apply (optional)
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SERVICE_SCOPE_CHIPS[serviceId].map((chip) => {
                    const active = scopeSelection.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleScopeChip(chip)}
                        className={cn(
                          'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                          active
                            ? 'border-navy bg-navy text-paper'
                            : 'border-control-border-light bg-white text-navy hover:bg-stone'
                        )}
                      >
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{chip}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="quote-desc" className="block text-sm font-semibold text-navy">
                  Describe what needs attention
                </label>
                <textarea
                  id="quote-desc"
                  rows={5}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setStepErrors((err) => ({ ...err, description: '' }));
                  }}
                  placeholder="Share helpful context such as rooms affected, tripping symptoms, lighting requirements, or backup-power goals..."
                  className="mt-2 w-full rounded-2xl border border-control-border-light bg-white p-4 text-base text-navy placeholder:text-muted-on-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus"
                />
                {stepErrors.description && (
                  <p className="mt-2 text-sm font-semibold text-error" role="alert">
                    {stepErrors.description}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STAGE: ATTACHMENTS */}
          {currentStage.key === 'attachments' && (
            <div className="mt-6 space-y-6">
              <p className="text-base leading-relaxed text-muted-on-light">
                If helpful, attach up to 3 photographs or a PDF (for example, a distribution board
                view or site sketch). Attachments are completely optional—please avoid including
                unnecessary personal or financial documents.
              </p>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-control-border-light bg-paper px-6 py-10 text-center transition-colors hover:border-navy hover:bg-stone">
                <FileUp className="h-7 w-7 text-navy" aria-hidden="true" />
                <span className="mt-3 font-display text-base font-semibold text-navy">
                  Choose photos or PDF
                </span>
                <span className="mt-1 text-sm text-muted-on-light">
                  JPG, PNG, WebP, or PDF • Max 5 MB per file • Up to 3 files
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {fileErrors.length > 0 && (
                <div className="rounded-2xl border border-error-border bg-error-bg p-4 text-sm font-semibold text-error" role="alert">
                  {fileErrors.map((err) => (
                    <p key={err}>{err}</p>
                  ))}
                </div>
              )}

              {files.length > 0 && (
                <ul className="space-y-2.5">
                  {files.map((file, idx) => (
                    <li
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-control-border-light bg-paper px-4 py-3 text-sm"
                    >
                      <span className="truncate font-semibold text-navy">
                        {file.name}{' '}
                        <span className="font-sans tabular-nums text-xs text-muted-on-light">
                          ({Math.round(file.size / 1024)} KB)
                        </span>
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => removeFile(idx)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-on-light hover:bg-white hover:text-error"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* STAGE: CONTACT */}
          {currentStage.key === 'contact' && (
            <div className="mt-6 space-y-5">
              {/* Hidden bot honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="quote-company-website">Website</label>
                <input
                  id="quote-company-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className="block text-sm font-semibold text-navy">
                    Your name
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setStepErrors((err) => ({ ...err, fullName: '' }));
                    }}
                    className="mt-2 h-12 w-full rounded-2xl border border-control-border-light bg-white px-4 text-base text-navy placeholder:text-muted-on-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus"
                  />
                  {stepErrors.fullName && (
                    <p className="mt-1.5 text-sm font-semibold text-error" role="alert">
                      {stepErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-phone" className="block text-sm font-semibold text-navy">
                    Telephone number
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setStepErrors((err) => ({ ...err, phone: '' }));
                    }}
                    placeholder="e.g. 082 000 0000"
                    className="mt-2 h-12 w-full rounded-2xl border border-control-border-light bg-white px-4 text-base text-navy placeholder:text-muted-on-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus"
                  />
                  {stepErrors.phone && (
                    <p className="mt-1.5 text-sm font-semibold text-error" role="alert">
                      {stepErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="quote-email" className="block text-sm font-semibold text-navy">
                  Email address {preferredContact === 'phone' ? '(optional)' : '(required for email reply)'}
                </label>
                <input
                  id="quote-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStepErrors((err) => ({ ...err, email: '' }));
                  }}
                  className="mt-2 h-12 w-full rounded-2xl border border-control-border-light bg-white px-4 text-base text-navy placeholder:text-muted-on-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus"
                />
                {stepErrors.email && (
                  <p className="mt-1.5 text-sm font-semibold text-error" role="alert">
                    {stepErrors.email}
                  </p>
                )}
              </div>

              <div>
                <p className="text-sm font-semibold text-navy">Preferred reply channel</p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {[
                    { id: 'phone' as const, label: 'Phone Call' },
                    { id: 'email' as const, label: 'Email' },
                  ].map((channel) => (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setPreferredContact(channel.id)}
                      className={cn(
                        'rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                        preferredContact === channel.id
                          ? 'border-navy bg-navy text-paper'
                          : 'border-control-border-light bg-white text-navy hover:bg-stone'
                      )}
                    >
                      {channel.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-control-border-light bg-paper p-4 text-sm text-muted-on-light">
                  <input
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => {
                      setPrivacyConsent(e.target.checked);
                      setStepErrors((err) => ({ ...err, privacyConsent: '' }));
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-control-border-light text-navy"
                  />
                  <span>
                    I consent to Stardell Electrical using these details solely to review and respond
                    to this quotation enquiry.
                  </span>
                </label>
                {stepErrors.privacyConsent && (
                  <p className="mt-1.5 text-sm font-semibold text-error" role="alert">
                    {stepErrors.privacyConsent}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STAGE: REVIEW */}
          {currentStage.key === 'review' && (
            <div className="mt-6 space-y-5">
              <p className="text-base text-muted-on-light">
                Review your details below before submitting. You can edit any section without losing
                what you have entered.
              </p>

              <div className="divide-y divide-surface-divider rounded-2xl border border-control-border-light bg-paper px-5">
                <div className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-on-light">Service</p>
                    <p className="mt-1 font-display text-base font-semibold text-navy">
                      {selectedServiceObj ? selectedServiceObj.title : 'Not sure yet'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStage(0)}
                    className="text-sm font-semibold text-navy underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-on-light">Property &amp; Area</p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {propertyType} — {suburb}
                    </p>
                    {cocContext && <p className="mt-1 text-xs text-muted-on-light">Context: {cocContext}</p>}
                    {commercialSupply && (
                      <p className="mt-1 text-xs text-muted-on-light">Supply: {commercialSupply}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStage(1)}
                    className="text-sm font-semibold text-navy underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-on-light">Scope Description</p>
                    {scopeSelection.length > 0 && (
                      <p className="mt-1 text-xs font-semibold text-navy">
                        {scopeSelection.join(' • ')}
                      </p>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-navy">{description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStage(2)}
                    className="text-sm font-semibold text-navy underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-on-light">Contact</p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {fullName} • {phone}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-on-light">
                      Preferred reply: {preferredContact === 'phone' ? 'Phone Call' : 'Email'}
                      {email ? ` (${email})` : ''}
                    </p>
                    {files.length > 0 && (
                      <p className="mt-1 text-xs text-muted-on-light">
                        Attachments: {files.map((f) => f.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStage(4)}
                    className="text-sm font-semibold text-navy underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-surface-divider pt-6">
            {stageIndex > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : (
              <span />
            )}

            {currentStage.key !== 'review' ? (
              <button
                key="wizard-continue"
                type="button"
                onClick={handleNext}
                className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-amber px-7 text-sm font-semibold text-navy hover:bg-amber-hover"
              >
                <span>Continue</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                key="wizard-submit"
                type="submit"
                disabled={isSubmitting}
                className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-amber px-8 text-sm font-semibold text-navy hover:bg-amber-hover disabled:bg-control-border-light disabled:text-white"
              >
                <span>{isSubmitting ? 'Sending Enquiry…' : 'Submit Enquiry'}</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Sticky Visual & Live Scope Summary Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          {selectedServiceObj && (
            <div className="overflow-hidden mask-organic-a bg-stone shadow-elevated aspect-[4/3]">
              <ResponsivePicture
                asset={selectedServiceObj.heroImage}
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="h-full w-full"
              />
            </div>
          )}

          <div className="rounded-[2rem] border border-control-border-light bg-stone p-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-on-light">
              Live Enquiry Scope
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-navy">
              {selectedServiceObj ? selectedServiceObj.title : 'General Electrical Enquiry'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-on-light">
              {selectedServiceObj
                ? selectedServiceObj.guidanceNote
                : 'Share your location and electrical requirement and we will advise the right next step.'}
            </p>

            {(propertyType || suburb) && (
              <div className="mt-4 border-t border-surface-divider pt-4 text-sm">
                <p className="text-xs text-muted-on-light">Property</p>
                <p className="font-semibold text-navy">
                  {[propertyType, suburb].filter(Boolean).join(' — ')}
                </p>
              </div>
            )}

            <div className="mt-5 border-t border-surface-divider pt-4 text-sm text-muted-on-light">
              Prefer to speak directly? Call{' '}
              <a
                href={SITE_INFO.phoneHref}
                className="font-sans tabular-nums font-semibold text-navy underline underline-offset-4"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              .
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}
