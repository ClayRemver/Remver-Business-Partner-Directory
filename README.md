# Remver Business Partner Directory

Remver's business services and collaboration directory connecting entrepreneurs with professional support and potential partners.

## Frontend-first approach

**Build the complete frontend first, then integrate the backend.** The initial milestone covers user-facing pages, responsive screens, navigation, forms, search/filter interactions, and preview dashboards. The frontend currently uses clearly marked illustrative test profiles. Backend services, real authentication, database, file storage, email, review checks, and payment integrations follow after UI review and acceptance.

## Current frontend

- Remver-branded landing page and START, RUN, GROW, PROTECT pillars.
- Flexible OTHER category.
- Search and filters by keyword, pillar, location, and relationship intent.
- Relationship intent: hire a provider, explore a partnership, find a collaborator.
- Illustrative provider cards, save interaction, and empty-results state.
- Provider application entry modal (frontend preview only).
- How-it-works section, provider invitation, trust disclaimer, footer policy links.
- Responsive desktop/mobile styling and Remver palette / DM Sans typography.

> Demo listings are clearly labelled frontend preview/test data and are not real directory members. Remove all demo listings before production launch.

## Stack

- Vite + vanilla JavaScript + HTML/CSS for the first frontend prototype.
- No backend calls, real authentication, or persistent user data yet.
- Backend and hosting choices remain subject to review of Remver's current website/infrastructure.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (typically http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## Frontend roadmap

1. Review homepage visual direction, responsive behavior, and Remver assets.
2. Build full directory results, provider profile detail, pillar/category pages, and search refinements.
3. Build sign-up, sign-in, email verification, password reset, and multi-role selection UI (mock only).
4. Build owner dashboard, saved profiles, enquiry history, account/privacy settings.
5. Build provider application wizard, profile editor, preview, status tracker, and edit-review states.
6. Build admin dashboard, application review queue, listing/account management, reports, category editor, review criteria, audit history, and future billing controls.
7. Complete accessibility, responsive, form validation, empty/loading/error states, and frontend QA.
8. Obtain frontend sign-off.
9. Then integrate backend and secure real permissions/data flows.

## Product and security principles

- A single account may have owner and provider roles.
- Provider applications remain unpublished until administrator approval.
- Public profiles show only provider-approved public fields.
- Private account data and screening documents remain protected.
- Use role-based access and database policies, administrator MFA, rate limiting, bot protection, reporting/moderation, and audit trails in backend phase.
- A Remver-reviewed listing describes a documented review process; it does not guarantee quality, conduct, or results.
- Stripe and paid/sponsored listings are planned for later and must remain disabled at launch.


## Frontend preview screens added

The current frontend preview now includes:
- Sign-in, account signup with multi-role selection, and password recovery screens.
- Owner workspace concept with saved profiles, inquiry list, and business profile entry points.
- Provider workspace with a pending-review state and profile editor concept.
- Admin review console concept with application queue, sample statuses, and review action placeholders.
- Demo provider profile preview with a contact/inquiry entry point.

All portal screens use mock/demo content. Forms do not persist data, authentication is not active, emails are not sent, provider approvals are not recorded, and admin actions do not change listings. The demo admin queue is illustrative only. Backend integration and real role/permission enforcement are not implemented.


## Applicant and directory trust flows

- Application status tracker concept with review stages, reviewer feedback, and an applicant resubmission action.
- Report-a-listing form concept for inaccurate details, credential concerns, misleading claims, spam, or safety issues; report action accessible from a demo provider profile.
- Provider dashboard links to the application status tracker. Profile detail preview offers contact and report actions.

These are UI-only previews. Reporting is not delivered to moderators, status feedback is not real, and no personal data is stored. Production needs secure report intake, privacy-conscious follow-up, abuse controls, moderation triage, and auditable status notifications.

## Latest frontend workflow screens

- Multi-step provider application wizard (About you, Business details, Services & interests, Credentials/consents, final review). Includes required fields, edit-step navigation, checkbox consents, and preview completion state.
- Admin dashboard preview embedded in the landing page, with navigation concepts for overview, application queue, listings, reports, review policy, and settings; filterable mock application statuses and a review drawer with a checklist, notes, and decision selector.
- Added `src/application.js`, `src/application.css`, `src/admin.js`, and `src/admin.css`.

These are frontend-only concepts. The provider application does not transmit or store personal information. The admin panel is not authenticated, uses placeholder records, and does not update statuses or publish providers. Do not enter real applicant or confidential data into this preview. Before production, add secure server-side admin permissions, review/audit logs, a privacy notice and retention policy, and validated application submission.


## Supplied logo and demo dashboard sign-in

- The exact Remver logo image supplied in the project conversation is embedded as a WebP data asset in `src/remver-logo.js` and used in the site header/footer, so the frontend can render it without an extra image-hosting dependency.
- Sign-in preview includes quick access buttons for Business Owner, Service Provider, and Admin Reviewer sample dashboards. These bypass authentication and are strictly for UI demonstration; do not expose this preview access in a production environment.
- Standard sign-in form also remains a frontend mock. No email/password validation against users, account creation, session, or role permissions exist until backend auth is implemented.


## Expanded demo dashboards

The owner demo workspace now has navigation concepts for overview, saved profiles, inquiry history, business profile editing, and account settings. The provider workspace has dashboard navigation to profile editing, application status, and account settings. The admin demo console includes tabs for overview, applications, listings, reports, review policy, and settings, with illustrative sample content.

All dashboard actions remain client-side mock interactions. No demo user is authenticated, no sample records are real, and changes/decisions/reports are not persisted. Keep these bypasses and mock dashboards out of production or protect them behind an authenticated staging/demo mode.


## Revised demo login and multi-page site

- Sign-in screen includes role-specific demo buttons for Owner, Provider, and Admin. Clicking a button autofills a demo email and password; clicking Sign in routes to the matching role dashboard populated with illustrative mock data. This is a client-side demo bypass only, not authentication, and should be disabled/protected before production.
- Separate standalone pages added: `directory.html`, `how-it-works.html`, and `about.html`. Landing-page top navigation now links to these pages rather than jumping between sections on the homepage.
- Homepage expanded with additional directory value proposition and an About Remver section. The About page summarizes Remver's official positioning and links to https://www.remver.com/ and https://www.remver.com/about. Content was aligned to the public site: institutional strategy, AI governance, operating discipline, responsible growth, risk and resilience.
- Directory page contains illustrative sample profiles only. No actual providers, real contact functionality, or backend search is connected.
