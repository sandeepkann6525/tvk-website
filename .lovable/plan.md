## Goal

Right now the admin dashboard only shows mock data (name, mobile, email, district, constituency, type, date). The actual registration forms collect much more — PAN, Aadhaar, address, professional/volunteer details, uploaded documents — but none of it reaches admin. We'll fix that so admin can see every field for both Advocate and Social members.

## Approach

Two paths — pick one:

**A. LocalStorage (no backend, fastest)** — Save every submitted form into the browser's localStorage. Admin reads from the same store. Works instantly, but data lives only on the device that submitted it (good for demos / single-machine testing).

**B. Lovable Cloud (real backend)** — Provision a database, save submissions to two tables (`advocate_members`, `social_members`), upload documents to storage, admin reads from DB. Persists across devices and users. Needs Cloud enabled.

This plan assumes **Path A** unless you say otherwise.

## What changes

### 1. Shared submission store
- New helper `src/lib/memberStore.ts` with `saveMember(record)` and `getMembers()` reading/writing `localStorage["tvk_members"]`.
- Record shape covers every field from both forms plus auto-generated `id`, `type`, `submittedAt`, and uploaded file metadata (name + size; binary not stored).

### 2. Registration forms persist on submit
- `useSubmit` in `src/components/form/Field.tsx` extended to collect the entire `FormData` (including file names), append `type` and `id`, and call `saveMember()`.
- Validation behaviour unchanged.

### 3. Admin dashboard reads real data
- `src/routes/admin.dashboard.tsx`:
  - Load members from `memberStore` on mount (merged with existing seed so the table isn't empty in fresh sessions; seed toggleable).
  - Table columns stay the same for at-a-glance scanning.
  - Stats counters update from the live data.

### 4. "View details" drawer (the main new UI)
- Eye icon on each row opens a slide-over panel showing **all fields** grouped by section:
  - Identity: Membership #, Name, Father's Name (advocate only), DOB, Gender, submission date
  - Contact: Mobile, Email
  - Address: Address, District, Constituency, State, Pincode
  - Advocate-only: Bar Council #, Enrollment Date, Experience, Specialization
  - Social-only: Interests, Skills, Availability, Preferred Activities
  - Identity Docs: PAN #, Name as per PAN, Aadhaar #
  - Uploads: list of uploaded file names (Aadhaar, PAN, Bar Cert, Advocate ID, Profile Photo as applicable)
- "Copy ID" button and "Export this record (JSON)" inside the drawer.

### 5. CSV export expanded
- `Export CSV` now includes every collected field (not just 8 columns) so admin can pull a complete dump.

## Technical notes

- No schema/migration work (Path A is client-only).
- Files in `<input type="file">` are not transferred anywhere — only file *names* are stored. Real upload requires Path B (Cloud + storage bucket).
- PAN/Aadhaar are sensitive. With Path A they live in plaintext in the admin's browser localStorage — acceptable for a demo, not for production. Path B would let us mask them and put them behind RLS + role checks.
- Admin gate today is `sessionStorage["tvk_admin"]` — unchanged in this plan. If you want a real admin login, that's a separate task.

## If you'd prefer Path B (Cloud-backed)

Say the word and I'll replan with: enable Lovable Cloud, create the two tables with RLS (only admins read, anyone can insert their own row), a storage bucket for documents, a `user_roles` table for admin checks, and swap the dashboard to query Supabase instead of localStorage.
