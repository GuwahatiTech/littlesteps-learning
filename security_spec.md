# LittleSteps Learning — Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Every collection not explicitly matched is denied for both reads and writes.
2. **Verified Identity**: All reads and writes require an authenticated user (`request.auth != null`) with a verified email (`request.auth.token.email_verified == true`).
3. **Strict PII Isolation**: `/users/{userId}` contains `email` and `displayName`. Only the owner (`request.auth.uid == userId`) can `get`, `create`, `update`, or `delete` their own document. Listing `/users` is strictly denied (`allow list: if false`).
4. **Master Gate Relational Sync**: `/users/{userId}/gameProgress/{gameId}` requires that the parent `/users/{userId}` document exists and has `uid == request.auth.uid`.
5. **No Shadow Fields**: Every create checks `keys().hasAll(...) && keys().hasOnly(...)`; every update is split into named actions with `incoming().diff(existing()).affectedKeys().hasOnly(...)`.
6. **Immutability**: `uid`, `email`, and `createdAt` on `UserAccount`, and `ownerId`, `gameId`, and `createdAt` on `GameProgress` can never change after creation.
7. **Temporal Integrity**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
8. **Path & Size Hardening**: Document IDs match `^[a-zA-Z0-9_\-]+$` (<= 128 chars), every string has an explicit `.size()` bound, and integers have strict min/max ranges.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Read**: Read `/users/alice` with `auth == null`.
2. **Unverified Email Write**: Create `/users/alice` when `auth.token.email_verified == false`.
3. **Cross-User PII Read**: Signed-in user `bob` attempts `get` on `/users/alice`.
4. **Users Collection Enumeration**: Signed-in user `alice` attempts `list` on `/users`.
5. **Identity Spoofing on Create**: User `alice` creates `/users/alice` with `uid: "bob"` or `email: "bob@example.com"`.
6. **Shadow Field / Privilege Escalation**: User `alice` creates or updates `/users/alice` adding `role: "admin"` or `isAdmin: true`.
7. **ID Poisoning**: User `alice` creates `/users/alice/gameProgress/bad$id..123` or a 1.5KB gameId.
8. **Resource Exhaustion (Oversized String)**: User `alice` updates `/users/alice` with a 500-character `displayName` (exceeds `maxLength: 80`).
9. **Client Timestamp Forgery**: User `alice` creates `/users/alice` with a backdated `createdAt` instead of `request.time`.
10. **Immutable Field Tampering**: User `alice` updates `/users/alice/gameProgress/counting` trying to change `ownerId`, `gameId`, or `createdAt`.
11. **Orphaned Subcollection Write**: User `alice` writes `/users/alice/gameProgress/counting` before `/users/alice` parent document exists.
12. **Value Poisoning on Allowed Key**: User `alice` updates `preferredLanguage` to `"fr"` (not in `['en', 'hi', 'as']`) or `best` to `"999"` (string instead of int) or `best > total`.
