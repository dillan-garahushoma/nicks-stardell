import type { ServiceId } from '@/data/services';

export interface EnquiryPayload {
  serviceId: ServiceId | 'unsure';
  propertyType: string;
  suburb: string;
  scopeSelection: string[];
  description: string;
  solarNewEquipmentConfirmed?: boolean;
  cocContext?: string;
  commercialSupply?: string;
  faultSymptom?: string;
  attachments: { name: string; size: number; type: string }[];
  fullName: string;
  phone: string;
  email: string;
  preferredContact: 'phone' | 'email';
  privacyConsent: boolean;
  honeypot?: string;
  idempotencyKey: string;
}

export interface SubmissionResult {
  status: 'delivered' | 'prototype_unconfigured' | 'error';
  referenceCode: string;
  message: string;
  timestampIso: string;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_FILES = 3;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export function validateAttachmentFiles(files: FileList | File[]): {
  validFiles: File[];
  errors: string[];
} {
  const list = Array.from(files);
  const validFiles: File[] = [];
  const errors: string[] = [];

  if (list.length > MAX_FILES) {
    errors.push(`Up to ${MAX_FILES} supporting files can be attached.`);
  }

  for (const file of list.slice(0, MAX_FILES)) {
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      errors.push(`"${file.name}" is not a supported format (use JPG, PNG, WebP, or PDF).`);
      continue;
    }
    if (file.size > MAX_FILE_BYTES) {
      errors.push(`"${file.name}" exceeds the 5 MB file limit.`);
      continue;
    }
    validFiles.push(file);
  }

  return { validFiles, errors };
}

export function validateEnquiryPayload(payload: EnquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.propertyType.trim()) {
    errors.propertyType = 'Please select the property or premises type.';
  }
  if (!payload.suburb.trim() || payload.suburb.trim().length < 2) {
    errors.suburb = 'Please enter your suburb or area so we can confirm coverage.';
  }
  if (!payload.description.trim() || payload.description.trim().length < 12) {
    errors.description = 'Please provide a brief description of the electrical work (at least 12 characters).';
  }
  if (payload.serviceId === 'solar-backup' && !payload.solarNewEquipmentConfirmed) {
    errors.solarNewEquipmentConfirmed =
      'Please acknowledge that Stardell Electrical installs brand-new solar equipment only.';
  }
  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }
  const phoneDigits = payload.phone.replace(/\D/g, '');
  if (phoneDigits.length < 9) {
    errors.phone = 'Please enter a valid contact telephone number.';
  }
  if (payload.email.trim()) {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim());
    if (!emailValid) {
      errors.email = 'Please enter a valid email address or leave blank if calling is preferred.';
    }
  } else if (payload.preferredContact === 'email') {
    errors.email = 'Email address is required when Email is selected as the preferred reply method.';
  }
  if (!payload.privacyConsent) {
    errors.privacyConsent = 'Please confirm permission for Stardell Electrical to respond to this enquiry.';
  }

  return errors;
}

const submittedKeys = new Set<string>();

function createReferenceCode(): string {
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SE-${randomPart}`;
}

/**
 * Submission boundary for the quotation wizard and contact enquiry form.
 * Reads VITE_ENQUIRY_ENDPOINT from build environment. Never exposes secrets or PII in logs,
 * and never reports live business delivery unless an actual receiving endpoint returns HTTP 2xx.
 */
export async function submitEnquiry(
  payload: EnquiryPayload,
  files: File[] = []
): Promise<SubmissionResult> {
  const timestampIso = new Date().toISOString();
  const referenceCode = createReferenceCode();

  // Bot honeypot silent guard
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      status: 'error',
      referenceCode,
      message: 'Submission could not be processed. Please call 031 464 5099 directly.',
      timestampIso,
    };
  }

  // Client-side duplicate guard
  if (submittedKeys.has(payload.idempotencyKey)) {
    return {
      status: 'error',
      referenceCode,
      message: 'This enquiry has already been processed in this session.',
      timestampIso,
    };
  }

  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

  if (!endpoint) {
    // Prototype / unconfigured endpoint boundary: NEVER pretend business delivery occurred.
    submittedKeys.add(payload.idempotencyKey);
    return {
      status: 'prototype_unconfigured',
      referenceCode,
      message:
        'Your enquiry passed validation, but no live email or CRM receiving endpoint is connected in this build yet. No message has been transmitted to Stardell Electrical — please call 031 464 5099 or email info@stardell.co.za directly.',
      timestampIso,
    };
  }

  try {
    const formData = new FormData();
    formData.append('payload', JSON.stringify(payload));
    files.forEach((file, idx) => {
      formData.append(`attachment_${idx}`, file);
    });

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'X-Idempotency-Key': payload.idempotencyKey,
      },
      body: formData,
    });

    if (!response.ok) {
      return {
        status: 'error',
        referenceCode,
        message: `The enquiry service returned an error (${response.status}). Please retry or call 031 464 5099 directly.`,
        timestampIso,
      };
    }

    submittedKeys.add(payload.idempotencyKey);
    return {
      status: 'delivered',
      referenceCode,
      message: 'Your enquiry has been received by Stardell Electrical.',
      timestampIso,
    };
  } catch {
    return {
      status: 'error',
      referenceCode,
      message:
        'Unable to reach the enquiry service right now. Please try again or call 031 464 5099.',
      timestampIso,
    };
  }
}
