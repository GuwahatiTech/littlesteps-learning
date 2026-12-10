import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_LABELS, OFFICIAL_CONTACT } from '../data/contactInfo';

test('OFFICIAL_CONTACT exposes exact official email and mobile number', () => {
  assert.equal(OFFICIAL_CONTACT.email, 'littlestepslearning10@gmail.com');
  assert.equal(OFFICIAL_CONTACT.emailHref, 'mailto:littlestepslearning10@gmail.com');
  assert.equal(OFFICIAL_CONTACT.phoneDisplay, '+91 98641 74857');
  assert.equal(OFFICIAL_CONTACT.phoneHref, 'tel:+919864174857');
  assert.equal(OFFICIAL_CONTACT.phoneSchema, '+91-98641-74857');
});

test('OFFICIAL_CONTACT links use valid RFC mailto: and whitespace-free tel: schemes', () => {
  assert.ok(OFFICIAL_CONTACT.emailHref.startsWith('mailto:'));
  assert.ok(!/\s/.test(OFFICIAL_CONTACT.emailHref));
  assert.ok(OFFICIAL_CONTACT.phoneHref.startsWith('tel:+'));
  assert.ok(!/\s/.test(OFFICIAL_CONTACT.phoneHref));
});

test('CONTACT_LABELS provides all 4 supported languages (en, hi, as, bn)', () => {
  const langs = ['en', 'hi', 'as', 'bn'] as const;
  for (const [key, localized] of Object.entries(CONTACT_LABELS)) {
    for (const lang of langs) {
      assert.ok(
        typeof localized[lang] === 'string' && localized[lang].trim().length > 0,
        `Missing ${lang} translation for CONTACT_LABELS.${key}`
      );
    }
  }
});
