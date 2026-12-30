# Security Specification — NusantaraTrade B2B Firestore Rules

## 1. Data Invariants
1. **Strict Ownership (`users/{userId}`)**: A user can only read or modify their own profile document (`uid == userId == request.auth.uid`). `role`, `uid`, `email`, and `createdAt` are immutable after creation. No `list` scraping allowed.
2. **Email Verification Gate**: All authenticated writes require `request.auth.token.email_verified == true`.
3. **Catalog Integrity (`commodities/{commodityId}`)**: Public read (`get`, `list`) is limited to non-PII export catalog metadata. Creating catalog documents requires a Partner/Auditor role. Buyers updating stock during an atomic RFQ lock may only change `suppliers` and `updatedAt`, never `priceFobPerTon`.
4. **Contract Ownership & Lifecycle (`contracts/{contractId}`)**: Every contract must reference an existing commodity (`exists(...)`), start in `stage == 'draft'`, carry `ownerUid == request.auth.uid`, and never revert or mutate after reaching terminal state `completed`.
5. **Confidential Partner PII (`partnerProfiles/{userId}`)**: Contains NIB and bank escrow details. Strictly restricted to `isOwner(userId)` (no `list` allowed).
6. **KYB Master Gate (`partnerProfiles/{userId}/kybDocs/{docId}`)**: Parent `partnerProfiles/{userId}` must exist (`exists(...)`). Owners can submit/upload documents (`status == 'pending'`); Auditors (`Auditor / Regulator`) can verify documents (`status == 'verified'`).

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Identity Spoofing on User Create**: `{ uid: "other-uid", email: "a@b.com", displayName: "A", companyName: "PT A", role: "Pembeli Internasional (Buyer)", favoriteIds: [], createdAt: <server>, updatedAt: <server> }`
2. **Self-Assigned Admin Shadow Field**: `{ ...validUser, isAdmin: true }`
3. **Role Escalation Update**: Updating `users/{uid}` with `{ role: "Auditor / Regulator", updatedAt: <server> }`
4. **Cross-User PII Read**: Authenticated User B attempting `get /users/{userA}` or `list /users`
5. **Blanket Contract Scraping**: Buyer B attempting `list /contracts` without `where('ownerUid', '==', uidB)`
6. **Orphaned Contract Create**: Creating `/contracts/c1` referencing non-existent `commodityId: "fake-item"`
7. **State Shortcutting on Contract Create**: Creating `/contracts/c1` directly with `stage: "completed"`
8. **Terminal State Mutation**: Updating a `completed` contract back to `stage: "draft"`
9. **Buyer Price Tampering**: Buyer updating `/commodities/pala-biji` with modified `priceFobPerTon: 1`
10. **ID Poisoning Attack**: Creating `/contracts/` with a 200-char or special-char document ID (`../bad$id`)
11. **Value Poisoning / Unbounded Array**: Updating `users/{uid}.favoriteIds` with 55 items or non-string element `[123]`
12. **Client-Spoofed Timestamp**: Creating `/contracts/c1` with `createdAt: Timestamp.fromDate(new Date('2020-01-01'))` instead of `serverTimestamp()`
