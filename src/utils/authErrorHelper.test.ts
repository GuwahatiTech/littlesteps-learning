import test from 'node:test';
import assert from 'node:assert/strict';

import { extractAuthErrorCode, formatAuthErrorDetails } from './authErrorHelper.ts';

test('extractAuthErrorCode safely extracts Firebase Auth codes', () => {
  assert.equal(extractAuthErrorCode({ code: 'auth/unauthorized-domain' }), 'auth/unauthorized-domain');
  assert.equal(extractAuthErrorCode(new Error('plain')), '');
  assert.equal(extractAuthErrorCode(null), '');
});

test('formatAuthErrorDetails returns clear guidance for unauthorized domains like GitHub Pages or localhost', () => {
  const details = formatAuthErrorDetails(
    { code: 'auth/unauthorized-domain' },
    { hostname: 'guwahatitech.github.io', isInIframe: false, projectId: 'gen-lang-client-0114630157' },
    'en'
  );
  assert.equal(details.code, 'auth/unauthorized-domain');
  assert.equal(details.unauthorizedHostname, 'guwahatitech.github.io');
  assert.ok(details.message.includes('guwahatitech.github.io'));
  assert.ok(details.hint?.includes('gen-lang-client-0114630157'));
  assert.equal(details.showOpenInNewTab, false);
});

test('formatAuthErrorDetails suggests opening in a new tab for iframe/popup/cookie errors', () => {
  const blocked = formatAuthErrorDetails(
    { code: 'auth/popup-blocked' },
    { hostname: 'ais-dev.run.app', isInIframe: true }
  );
  assert.equal(blocked.showOpenInNewTab, true);

  const internal = formatAuthErrorDetails(
    { code: 'auth/internal-error' },
    { hostname: 'ais-dev.run.app', isInIframe: true }
  );
  assert.equal(internal.showOpenInNewTab, true);
  assert.ok(internal.message.toLowerCase().includes('full browser tab'));

  const unknown = formatAuthErrorDetails(
    { code: 'auth/custom-test-error' },
    { hostname: 'ais-dev.run.app', isInIframe: false }
  );
  assert.ok(unknown.message.includes('auth/custom-test-error'));

  const bnBlocked = formatAuthErrorDetails(
    { code: 'auth/popup-blocked' },
    { hostname: 'ais-dev.run.app', isInIframe: true },
    'bn'
  );
  assert.equal(bnBlocked.showOpenInNewTab, true);
  assert.ok(bnBlocked.message.length > 0);
});
