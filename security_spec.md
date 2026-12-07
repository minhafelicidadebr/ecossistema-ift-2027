# Security Specification — Unified 3-App Firestore Architecture

## Phase 0: Data Invariants (Zero-Trust & LGPD)

1. **Default-Deny Safety Net**: Any path not explicitly matched under `/databases/{database}/documents` is unconditionally denied (`allow read, write: if false`).
2. **Verified Identity Mandate**: All standard authenticated writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **No Self-Assigned Privileges**: A user creating `/users/{userId}` can ONLY create `role == "student"`. Updating `role` is forbidden for non-admins. Client writes to `/admins/{adminUid}` are unconditionally denied.
4. **Master Gate Relational Sync**:
   - All `/users/{userId}/*` subcollection creates require the parent `/users/{userId}` document to exist and `request.auth.uid == userId`.
   - All `/organizations/{orgId}/members/{memberUid}` operations verify the parent `/organizations/{orgId}` document via `get()`.
5. **PII Split-Collection Isolation**:
   - Email and LGPD consent metadata live under `/users/{userId}/private/{docId}` with strict `isOwner(userId) || isAdmin()` access.
   - `/permaLeads/{leadId}` and `/saasQuotes/{quoteId}` restrict `get`/`list` strictly to `resource.data.ownerUid == request.auth.uid || isAdmin()`.
6. **NR-1 k-Anonymity Guarantee**: `/nr1SurveyResponses/{responseId}` forbids PII keys via `hasOnly(['cycleId', 'unitLabel', 'avgScore', 'scores', 'submittedAt'])` and restricts reads strictly to `isAdmin()`.
7. **Temporal Integrity & Immutability**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update; `createdAt`, `uid`, and `ownerUid` are immutable after creation.
8. **Terminal State Locking**:
   - `/users/{userId}/nr1Workspaces/{workspaceId}` cannot be modified by non-admins once `status == 'archived'`.
   - `/permaLeads/{leadId}` cannot be modified by non-admins once `status == 'concluido'`.
   - `/organizations/{orgId}` cannot be modified by non-admins once `status == 'archived'`.
9. **Path Variable & Payload Hardening**: Every single-doc operation validates `isValidId()` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string/array enforces explicit `.size()` bounds.

## The "Dirty Dozen" Adversarial Payloads (All MUST fail with PERMISSION_DENIED)

1. **Self-Privilege Escalation on Signup**: `POST /users/{uid}` with `{ role: "admin", ... }` -> DENIED (`role == 'student'` required).
2. **Shadow Field Injection ("Ghost Field")**: `POST /users/{uid}` with `{ ..., isVerified: true }` -> DENIED (`hasOnly(...)` rejects unknown keys).
3. **Role Mutation on Profile Update**: `PATCH /users/{uid}` changing `role: "hr_manager"` -> DENIED (`affectedKeys().hasOnly(...)` forbids `role`).
4. **Cross-User PII Read**: Non-owner `GET /users/{victimUid}/private/profile` -> DENIED (`isOwner` / `isAdmin` required).
5. **Email Spoofing Without Verification**: Auth token with `email == 'auditoriadeprompt@gmail.com'` and `email_verified: false` -> DENIED (`isVerified()` gate).
6. **Client Timestamp Tampering**: `POST /users/{uid}/permaAssessments/{id}` with forged `createdAt` != `request.time` -> DENIED.
7. **Terminal State Bypass (NR-1 Workspace)**: Updating an `archived` NR-1 workspace as non-admin -> DENIED.
8. **Terminal State Bypass (PERMA Lead)**: Updating a `concluido` lead back to `iniciado` as non-admin -> DENIED.
9. **Resource Poisoning via Oversized ID**: `PUT /users/{uid}/habitJournal/{'a'.repeat(200)}` -> DENIED (`isValidId` <= 128).
10. **Denial-of-Wallet String Overflow**: `POST /users/{uid}/habitJournal/{id}` with `content.length > 1200` -> DENIED.
11. **NR-1 PII Contamination**: `POST /nr1SurveyResponses/{id}` adding `email: "employee@corp.com"` -> DENIED (`hasOnly` rejects PII).
12. **Blanket List Scraping**: `LIST /permaLeads` without filtering `ownerUid == request.auth.uid` as non-admin -> DENIED (`resource.data.ownerUid == request.auth.uid`).
