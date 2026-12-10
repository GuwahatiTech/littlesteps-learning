import { validateEmail } from './gameLogic';

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqpbegjp';
export const CONTACT_SUBJECT = 'LittleSteps Learning Website Enquiry';

export type SenderRole = 'parent' | 'teacher' | 'other';

export const SENDER_CATEGORY_LABELS: Record<SenderRole, string> = {
  parent: 'Parent / Guardian',
  teacher: 'Teacher / Educator',
  other: 'Family Member / Other',
};

export interface ContactFormInput {
  email: string;
  role: string;
  message: string;
}

export interface ContactFormFieldErrors {
  email?: 'required' | 'invalid';
  role?: 'required';
  message?: 'required';
}

export interface ContactFormValidationResult {
  valid: boolean;
  errors: ContactFormFieldErrors;
}

export function isValidSenderRole(value: string): value is SenderRole {
  return value === 'parent' || value === 'teacher' || value === 'other';
}

export function validateContactFormFields(input: ContactFormInput): ContactFormValidationResult {
  const errors: ContactFormFieldErrors = {};
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (!trimmedEmail) {
    errors.email = 'required';
  } else if (!validateEmail(trimmedEmail)) {
    errors.email = 'invalid';
  }

  if (!isValidSenderRole(input.role)) {
    errors.role = 'required';
  }

  if (!trimmedMessage) {
    errors.message = 'required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface FormspreeContactPayload {
  email: string;
  senderCategory: string;
  message: string;
  _subject: string;
  subject: string;
}

export function buildFormspreePayload(input: {
  email: string;
  role: SenderRole;
  message: string;
}): FormspreeContactPayload {
  return {
    email: input.email.trim(),
    senderCategory: SENDER_CATEGORY_LABELS[input.role],
    message: input.message.trim(),
    _subject: CONTACT_SUBJECT,
    subject: CONTACT_SUBJECT,
  };
}

export interface ContactSubmitResult {
  ok: boolean;
  status?: number;
  errorDetail?: string;
}

export async function submitContactEnquiry(
  input: { email: string; role: SenderRole; message: string },
  fetchImpl: typeof fetch = fetch
): Promise<ContactSubmitResult> {
  const payload = buildFormspreePayload(input);

  try {
    const response = await fetchImpl(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { ok: true, status: response.status };
    }

    let errorDetail: string | undefined;
    try {
      const data = (await response.json()) as {
        error?: string;
        errors?: Array<{ message?: string }>;
      };
      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        const joined = data.errors
          .map((item) => item?.message?.trim())
          .filter(Boolean)
          .join(' ');
        if (joined) errorDetail = joined;
      } else if (typeof data?.error === 'string' && data.error.trim()) {
        errorDetail = data.error.trim();
      }
    } catch {
      // Response body was not JSON; fall back to generic error message in UI.
    }

    return { ok: false, status: response.status, errorDetail };
  } catch {
    return { ok: false };
  }
}
