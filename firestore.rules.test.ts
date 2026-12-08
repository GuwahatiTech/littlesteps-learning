import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesSource = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
);

const ID_REGEX = new RegExp(blueprint.entities.UserAccount.properties.uid.pattern);
const GAME_ID_REGEX = new RegExp(blueprint.entities.GameProgress.properties.gameId.pattern);
const DATE_OR_EMPTY_REGEX = new RegExp(
  blueprint.entities.UserAccount.properties.dailyCompletedDate.pattern
);
const DATE_REGEX = new RegExp(blueprint.entities.GameProgress.properties.lastPlayedDate.pattern);
const ALLOWED_LANGS = new Set<string>(blueprint.entities.UserAccount.properties.preferredLanguage.enum);

interface AuthContext {
  uid: string;
  email: string;
  email_verified: boolean;
}

const SERVER_TIME = 'SERVER_TIME_TOKEN';

function validateUserCreate(
  auth: AuthContext | null,
  userId: string,
  payload: Record<string, unknown>
): boolean {
  if (!auth || !auth.email_verified || auth.uid !== userId) return false;
  if (!ID_REGEX.test(userId) || userId.length > 128) return false;
  const required = blueprint.entities.UserAccount.required as string[];
  const keys = Object.keys(payload);
  if (keys.length !== required.length || !required.every((k) => keys.includes(k))) return false;
  if (payload.uid !== auth.uid || payload.email !== auth.email) return false;
  if (typeof payload.displayName !== 'string' || payload.displayName.length < 1 || payload.displayName.length > 80) return false;
  if (typeof payload.email !== 'string' || payload.email.length < 3 || payload.email.length > 254) return false;
  if (typeof payload.photoURL !== 'string' || payload.photoURL.length > 500) return false;
  if (typeof payload.preferredLanguage !== 'string' || !ALLOWED_LANGS.has(payload.preferredLanguage)) return false;
  if (typeof payload.dailyCompletedDate !== 'string' || !DATE_OR_EMPTY_REGEX.test(payload.dailyCompletedDate)) return false;
  if (!Number.isInteger(payload.totalStars) || (payload.totalStars as number) < 0 || (payload.totalStars as number) > 100000) return false;
  if (!Number.isInteger(payload.gamesCompletedCount) || (payload.gamesCompletedCount as number) < 0 || (payload.gamesCompletedCount as number) > 10000) return false;
  if (payload.createdAt !== SERVER_TIME || payload.updatedAt !== SERVER_TIME) return false;
  return true;
}

function validateGameProgressCreate(
  auth: AuthContext | null,
  userId: string,
  gameId: string,
  parentExists: boolean,
  payload: Record<string, unknown>
): boolean {
  if (!auth || !auth.email_verified || auth.uid !== userId) return false;
  if (!ID_REGEX.test(userId) || userId.length > 128) return false;
  if (!GAME_ID_REGEX.test(gameId) || gameId.length > 64) return false;
  if (!parentExists) return false;
  const required = blueprint.entities.GameProgress.required as string[];
  const keys = Object.keys(payload);
  if (keys.length !== required.length || !required.every((k) => keys.includes(k))) return false;
  if (payload.ownerId !== auth.uid || payload.gameId !== gameId) return false;
  if (!Number.isInteger(payload.best) || (payload.best as number) < 0 || (payload.best as number) > 1000) return false;
  if (!Number.isInteger(payload.total) || (payload.total as number) < 1 || (payload.total as number) > 1000) return false;
  if ((payload.best as number) > (payload.total as number)) return false;
  if (!Number.isInteger(payload.plays) || (payload.plays as number) < 1 || (payload.plays as number) > 100000) return false;
  if (typeof payload.lastPlayedDate !== 'string' || !DATE_REGEX.test(payload.lastPlayedDate)) return false;
  if (payload.createdAt !== SERVER_TIME || payload.updatedAt !== SERVER_TIME) return false;
  return true;
}

const alice: AuthContext = { uid: 'alice_123', email: 'alice@example.com', email_verified: true };
const unverifiedAlice: AuthContext = { uid: 'alice_123', email: 'alice@example.com', email_verified: false };
const bob: AuthContext = { uid: 'bob_456', email: 'bob@example.com', email_verified: true };

const validUserPayload = {
  uid: 'alice_123',
  displayName: 'Alice Parent',
  email: 'alice@example.com',
  photoURL: 'https://example.com/a.png',
  preferredLanguage: 'en',
  dailyCompletedDate: '',
  totalStars: 0,
  gamesCompletedCount: 0,
  createdAt: SERVER_TIME,
  updatedAt: SERVER_TIME,
};

const validProgressPayload = {
  ownerId: 'alice_123',
  gameId: 'counting',
  best: 5,
  total: 6,
  plays: 1,
  lastPlayedDate: '2026-12-06',
  createdAt: SERVER_TIME,
  updatedAt: SERVER_TIME,
};

test('firestore.rules includes default deny, verified email, PII isolation, and Master Gate', () => {
  assert.match(rulesSource, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(rulesSource, /request\.auth\.token\.email_verified == true/);
  assert.match(rulesSource, /allow list: if false;/);
  assert.match(rulesSource, /function isValidUserAccount/);
  assert.match(rulesSource, /function isValidGameProgress/);
  assert.match(rulesSource, /function ownsExistingAccount/);
  assert.match(rulesSource, /resource\.data\.ownerId == request\.auth\.uid/);
  assert.match(rulesSource, /affectedKeys\(\)\.hasOnly/);
});

test('Dirty Dozen adversarial payloads are all rejected', () => {
  assert.equal(validateUserCreate(null, 'alice_123', validUserPayload), false);
  assert.equal(validateUserCreate(unverifiedAlice, 'alice_123', validUserPayload), false);
  assert.equal(validateUserCreate(bob, 'alice_123', validUserPayload), false);
  assert.equal(validateUserCreate(alice, 'alice_123', { ...validUserPayload, uid: 'bob_456' }), false);
  assert.equal(validateUserCreate(alice, 'alice_123', { ...validUserPayload, email: 'bob@example.com' }), false);
  assert.equal(validateUserCreate(alice, 'alice_123', { ...validUserPayload, isAdmin: true }), false);
  assert.equal(validateGameProgressCreate(alice, 'alice_123', 'bad$id..1', true, { ...validProgressPayload, gameId: 'bad$id..1' }), false);
  assert.equal(validateUserCreate(alice, 'alice_123', { ...validUserPayload, displayName: 'A'.repeat(200) }), false);
  assert.equal(validateUserCreate(alice, 'alice_123', { ...validUserPayload, createdAt: '2020-01-01T00:00:00Z' }), false);
  assert.equal(validateGameProgressCreate(alice, 'alice_123', 'counting', false, validProgressPayload), false);
  assert.equal(validateUserCreate(alice, 'alice_123', { ...validUserPayload, preferredLanguage: 'fr' }), false);
  assert.equal(validateGameProgressCreate(alice, 'alice_123', 'counting', true, { ...validProgressPayload, best: '5' }), false);
  assert.equal(validateGameProgressCreate(alice, 'alice_123', 'counting', true, { ...validProgressPayload, best: 10, total: 6 }), false);
});

test('Valid UserAccount and GameProgress payloads pass', () => {
  assert.equal(validateUserCreate(alice, 'alice_123', validUserPayload), true);
  assert.equal(
    validateUserCreate(alice, 'alice_123', { ...validUserPayload, preferredLanguage: 'bn' }),
    true
  );
  assert.equal(validateGameProgressCreate(alice, 'alice_123', 'counting', true, validProgressPayload), true);
  assert.equal(
    validateGameProgressCreate(alice, 'alice_123', 'fun-build-snowman', true, {
      ...validProgressPayload,
      gameId: 'fun-build-snowman',
    }),
    true
  );
});
