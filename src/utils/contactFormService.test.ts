import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFormspreePayload,
  CONTACT_SUBJECT,
  FORMSPREE_ENDPOINT,
  SENDER_CATEGORY_LABELS,
  submitContactEnquiry,
  validateContactFormFields,
} from './contactFormService';

test('Formspree constants match official endpoint and enquiry subject', () => {
  assert.equal(FORMSPREE_ENDPOINT, 'https://formspree.io/f/xqpbegjp');
  assert.equal(CONTACT_SUBJECT, 'LittleSteps Learning Website Enquiry');
  assert.equal(SENDER_CATEGORY_LABELS.parent, 'Parent / Guardian');
  assert.equal(SENDER_CATEGORY_LABELS.teacher, 'Teacher / Educator');
  assert.equal(SENDER_CATEGORY_LABELS.other, 'Family Member / Other');
});

test('validateContactFormFields catches missing and invalid fields accurately', () => {
  const emptyRes = validateContactFormFields({ email: '   ', role: '', message: '' });
  assert.equal(emptyRes.valid, false);
  assert.deepEqual(emptyRes.errors, {
    email: 'required',
    role: 'required',
    message: 'required',
  });

  const invalidEmailRes = validateContactFormFields({
    email: 'not-an-email',
    role: 'parent',
    message: 'Hello team!',
  });
  assert.equal(invalidEmailRes.valid, false);
  assert.deepEqual(invalidEmailRes.errors, { email: 'invalid' });

  const invalidRoleRes = validateContactFormFields({
    email: 'guardian@example.com',
    role: 'student',
    message: 'Question about worksheets',
  });
  assert.equal(invalidRoleRes.valid, false);
  assert.deepEqual(invalidRoleRes.errors, { role: 'required' });

  const validRes = validateContactFormFields({
    email: '  guardian@example.com  ',
    role: 'teacher',
    message: '  Could you add Assamese number worksheets?  ',
  });
  assert.equal(validRes.valid, true);
  assert.deepEqual(validRes.errors, {});
});

test('buildFormspreePayload trims values and sets subject and sender category', () => {
  const payload = buildFormspreePayload({
    email: '  parent@example.com ',
    role: 'parent',
    message: '  Thank you for the printable worksheets.  ',
  });

  assert.deepEqual(payload, {
    email: 'parent@example.com',
    senderCategory: 'Parent / Guardian',
    message: 'Thank you for the printable worksheets.',
    _subject: 'LittleSteps Learning Website Enquiry',
    subject: 'LittleSteps Learning Website Enquiry',
  });
});

test('submitContactEnquiry sends JSON POST with required headers and handles HTTP 200', async () => {
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const mockFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    capturedUrl = String(url);
    capturedInit = init;
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  const res = await submitContactEnquiry(
    {
      email: 'teacher@example.com',
      role: 'teacher',
      message: 'We use LittleSteps Learning in our classroom.',
    },
    mockFetch
  );

  assert.equal(res.ok, true);
  assert.equal(res.status, 200);
  assert.equal(capturedUrl, 'https://formspree.io/f/xqpbegjp');
  assert.equal(capturedInit?.method, 'POST');
  assert.deepEqual(capturedInit?.headers, {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  });
  assert.deepEqual(JSON.parse(String(capturedInit?.body)), {
    email: 'teacher@example.com',
    senderCategory: 'Teacher / Educator',
    message: 'We use LittleSteps Learning in our classroom.',
    _subject: 'LittleSteps Learning Website Enquiry',
    subject: 'LittleSteps Learning Website Enquiry',
  });
});

test('submitContactEnquiry handles HTTP 422 Formspree error and network failure cleanly', async () => {
  const mock422 = (async () =>
    new Response(
      JSON.stringify({ errors: [{ message: 'Email address looks invalid.' }] }),
      { status: 422, headers: { 'Content-Type': 'application/json' } }
    )) as typeof fetch;

  const res422 = await submitContactEnquiry(
    { email: 'bad@example.com', role: 'other', message: 'Test enquiry' },
    mock422
  );
  assert.equal(res422.ok, false);
  assert.equal(res422.status, 422);
  assert.equal(res422.errorDetail, 'Email address looks invalid.');

  const mockNetworkError = (async () => {
    throw new TypeError('Failed to fetch');
  }) as typeof fetch;

  const resNet = await submitContactEnquiry(
    { email: 'parent@example.com', role: 'parent', message: 'Offline test' },
    mockNetworkError
  );
  assert.equal(resNet.ok, false);
  assert.equal(resNet.status, undefined);
});
