# Remver Business Partner Directory

A business services discovery and collaboration platform for the Remver ecosystem.

The Remver Business Partner Directory connects business owners and aspiring entrepreneurs with professionals, service providers, companies, and potential collaborators. It is designed as a two-sided directory: owners can find support for their businesses, while providers can apply to be discovered by potential clients and partners.

> **Project status:** Planning / initial repository setup. This repository was empty when the project README was created. The technology choices below are proposed architecture, not a description of an already implemented stack.

## Product goals

- Help entrepreneurs discover relevant professional support at every stage of the business lifecycle.
- Give qualified professionals and companies a structured way to apply for and manage a public listing.
- Support both commercial service relationships and non-service partnerships or collaborations.
- Establish a transparent, documented provider review process.
- Keep ordinary directory search and provider enquiries free for business owners at launch.
- Prepare for future provider monetisation without making billing a launch dependency.

## The four pillars

The directory is organised around Remver's four business pillars:

| Pillar | Purpose | Example service areas |
| --- | --- | --- |
| **START** | Help turn an idea into a properly structured business. | Business planning, business models, entity formation, legal setup, startup advisory |
| **RUN** | Help businesses operate effectively. | Accounting, bookkeeping, tax, payroll, HR, operations, technology |
| **GROW** | Help businesses build visibility, revenue, and new opportunities. | Marketing, branding, digital presence, financing, business development |
| **PROTECT** | Help businesses manage risk and safeguard their operations. | Legal and compliance support, insurance, risk management, business continuity, recovery |
| **OTHER** | Accommodate services that do not fit the four pillars. | Admin-managed, extensible categories and services |

Administrators should be able to create, edit, reorder, deactivate, and organise categories and service tags without a code change.

## Account types and role model

A user account may hold more than one role. In particular, a person may be both a business owner and a provider. Roles should be additive and must not require duplicate accounts.

| Role | Capabilities |
| --- | --- |
| Business owner / entrepreneur | Browse and search, view public profiles, bookmark providers, send enquiries, report listings, manage account and privacy settings |
| Professional / company provider | Submit a provider application, manage an approved listing, update public information, respond to enquiries where that feature is enabled |
| Both | Use owner features and apply for provider access from the same account |
| Administrator | Review applications, manage listings and accounts, moderate reports, configure categories, manage trust criteria and platform settings |

Selecting the provider role during registration does **not** publish a listing or bypass administrator approval. Provider application status is separate from the user's account role.

Use least-privilege access, with optional separate administrator permission levels (for example, reviewer, moderator, and platform administrator) as the team and operational needs mature.

## First-release scope

### Public experience

- Remver-branded responsive landing page.
- Four-pillar discovery navigation and an extensible Other category.
- Public directory search by keyword, service, category, and location/service area.
- Filters for relationship intent: **hire a provider**, **explore a partnership**, and **find a collaborator**.
- Provider listing cards and public provider profiles.
- Public profile contact or enquiry options based on the provider's explicit display preferences.
- Clear report-listing and directory-disclaimer links.
- Search and ordinary contact/enquiry access remain free for business owners.

### Authentication and owner dashboard

- Registration, email verification, sign-in, sign-out, password reset, and account recovery.
- Multiple account roles on one user account.
- Saved/bookmarked provider profiles.
- Account profile and privacy settings.
- Account deletion request and relevant policy/terms access.
- Enquiry history where the chosen enquiry workflow supports signed-in tracking.

### Provider application and profile management

Provider application fields should include:

- Individual or company name.
- Business email and phone.
- Website and service area.
- Pillar/category selection and specific services offered.
- Short summary and longer profile description.
- Relationship intent: offers services, seeks partnerships/collaboration, or both.
- Relevant credentials, licences, certifications, and specialisations.
- Optional profile image or company logo.
- Agreement to directory terms and explicit permission to display selected submitted business information.

Applications remain unpublished until approved. Providers can edit their own approved listing. Significant edits may be configured to require administrator review before publication.

Supported application/listing states:

- **Pending**
- **Approved**
- **Needs changes**
- **Rejected**
- **Suspended**

Private account details and private uploaded documents must never be exposed through public profiles or public APIs. Providers choose which business contact details are public.

### Administration

- Review queue with application details and supporting documents.
- Approve, request changes, reject, or suspend a listing.
- Record reviewer, timestamps, decision rationale, and review history.
- Edit and manage categories, service tags, and directory settings.
- Manage accounts and role assignments using restricted administrator permissions.
- Review and resolve inaccurate-listing, suspicious-profile, and abuse reports.
- View audit events for sensitive administrative actions.
- Configure whether significant profile edits require reapproval.
- Manage future plan definitions, billing enablement, and sponsored-placement settings.

## Trust, review, and background screening

The directory must not claim that Remver guarantees a provider's quality, conduct, or results. A background check or document review can reduce risk, but no process can guarantee that a person or business will never engage in fraud or misconduct.

### Proposed layered review process

Remver should define and document its review criteria before issuing any public trust label. Depending on the provider type and jurisdiction, the review may include:

1. Identity checks for individual providers.
2. Company registration and business identity checks where relevant.
3. Professional licences, certifications, and regulatory standing where relevant.
4. Professional references, business references, or work-history checks.
5. Sanctions and appropriate adverse-media screening where lawful and relevant.
6. Criminal-record checks through authorised screening providers, where lawful, proportionate, and supported by appropriate consent.
7. Periodic rechecks where justified by the risk and the screening provider's terms.
8. Complaint investigation and a documented suspension/removal process.

The platform should integrate with a background-screening provider only after Remver selects a provider, confirms supported jurisdictions, obtains legal/privacy advice, and approves the workflow and cost. Screening results and identity documents are sensitive; they must be stored privately with narrow access, retention limits, and audit logging. Prefer storing the screening provider's reference, status, date, and reviewer outcome rather than retaining unnecessary raw reports.

A **Remver-reviewed listing** label may be shown only when the provider has completed the exact review process Remver has documented. The label should link to an explanation of what was checked, when the process was completed, and its limitations. Do not use "verified", "vetted", "guaranteed", or equivalent claims unless Remver has formally defined, evidenced, and approved those terms.

Suggested directory disclaimer:

> Remver provides this directory to help business owners discover and connect with independent service providers and potential partners. A Remver-reviewed listing indicates that the provider completed the review steps described in our review policy at the stated time. It is not a guarantee, warranty, endorsement, or assurance of future conduct, quality, suitability, or results. Users are responsible for conducting their own due diligence, checking credentials and references, agreeing terms, and making their own hiring, payment, and partnership decisions. Report concerns to Remver.

The final wording should be reviewed by Remver's legal adviser before launch.

## Security and privacy

Security is a core product requirement, not a later enhancement.

### Authentication and account protection

- Require email verification before activating an account or allowing privileged actions.
- Use a reputable authentication provider; do not implement custom password storage.
- Apply secure password policy, reset and recovery flows, session expiry, and secure sign-out.
- Use rate limiting and progressive protections against repeated failed logins and automated signups.
- Use CAPTCHA or equivalent risk-based bot protection where appropriate, without challenging every legitimate user.
- Require multi-factor authentication for administrator accounts.
- Apply least-privilege role and permission checks in server-side logic and at the database layer.

### Data and application protection

- Enforce HTTPS/TLS for all site traffic.
- Use database row-level security (RLS) and server-side authorisation for all private records.
- Separate public provider profile fields from private account and application fields.
- Keep private application documents in non-public storage buckets; use short-lived signed links for authorised reviewers.
- Validate file types, file sizes, and uploads; consider malware scanning for submitted documents.
- Store API credentials in deployment environment secrets, never in client bundles or Git.
- Minimise collection of personal information and define retention/deletion rules.
- Provide privacy policy, terms, contact/reporting channels, and an account deletion request flow.
- Maintain audit logs for role changes, provider decisions, sensitive record access, and administrator actions.
- Use backups and periodically test restoration.
- Configure monitoring and alerting for errors, suspicious activity, and service availability.

### Administrator access

Administrator access must be narrowly granted, protected with MFA, and logged. Reviewers should see only the application and screening information they need. High-impact actions such as granting administrator access, changing review criteria, or changing billing configuration should be restricted to designated administrators.

### Ongoing maintenance

After launch, maintain dependencies and runtime versions, apply security patches, review access logs and reports, test backups and restores, rotate credentials when needed, monitor provider integrations, and periodically review privacy and retention practices. Keep an incident response and vulnerability reporting procedure.

No security design can guarantee zero risk. The aim is layered, proportionate controls, good operational practice, and prompt response to issues.

## Proposed technical architecture

The repository was empty at the time of initial documentation. The following stack is a recommendation pending review of Remver's current website, hosting, authentication, and deployment setup.

| Layer | Proposed option | Purpose |
| --- | --- | --- |
| Web application | Next.js, React, TypeScript | Public directory, profiles, account dashboards, admin experience |
| UI and styling | Tailwind CSS | Responsive Remver-branded interface |
| Authentication | Supabase Auth | Email verification, sessions, password recovery |
| Database | Supabase PostgreSQL | Users, roles, applications, profiles, categories, enquiries, moderation, subscriptions |
| Authorisation | PostgreSQL Row Level Security plus server-side checks | Enforce access boundaries |
| File storage | Supabase Storage | Profile images and private application documents |
| Hosting | Vercel, subject to Remver's existing setup | Application deployment and preview environments |
| Email | Existing Remver mail service or Resend | Verification, notifications, application updates |
| Bot protection | CAPTCHA or equivalent | Reduce automated registration and spam |
| Payments (later) | Stripe | Provider subscriptions and sponsored features |
| Monitoring | Hosting/platform monitoring and error tracking | Reliability and issue detection |

### Remver website integration

Preferred initial approach: deploy the directory on a dedicated subdomain such as `partners.remver.com`, subject to DNS and hosting access. This isolates deployment and release cycles while keeping Remver branding and navigation consistent.

An integrated path such as `remver.com/business-partners` may be preferable if the existing Remver site architecture and hosting support it cleanly. The final choice should follow inspection of the current website repository, domain/DNS, hosting plan, authentication needs, and deployment practices. Do not assume or replace the existing website stack before that review.

### Suggested core data domains

- **Users and roles:** account identity, role memberships, account status.
- **Provider applications:** submitted details, private supporting documents, application status, reviewer actions.
- **Provider profiles:** approved public fields and publication status.
- **Categories and services:** pillars, Other category, service tags, location/service area.
- **Relationship intents:** provider services, partnership interest, collaborator interest.
- **Bookmarks:** owner-to-provider saved profile relationships.
- **Enquiries:** sender, provider, message, status, consent and abuse controls.
- **Reports and moderation:** report reason, evidence, status, resolution, audit trail.
- **Review records:** criteria version, checks completed, reviewer, dates, outcomes; sensitive results remain private.
- **Plans and subscriptions:** future commercial configuration and provider entitlement state.
- **Audit events:** security- and administration-sensitive activity.

## Future revenue and Stripe readiness

At launch:

- Directory searching and ordinary provider enquiries are free for business owners.
- Approved providers may receive a free basic listing.
- Billing is disabled unless Remver explicitly approves activation.
- No card details are stored by the directory.

The architecture should be prepared for future options:

- Free basic provider listing.
- Paid enhanced profile.
- Clearly labelled sponsored placement.
- Additional profile, analytics, or visibility features.

When activated, Stripe should handle payment details and subscription billing. The application should store Stripe customer/subscription identifiers, plan, entitlement, billing status, relevant dates, and invoice references—not card numbers or CVCs.

Future payment workflows include subscription creation, upgrades/downgrades, cancellation, failed-payment handling, receipts/invoice access, signed webhook verification, idempotent event processing, and administrator controls. Sponsored placement must be visibly labelled and must not imply Remver endorsement or guarantee. Keep billing activation behind a feature flag and explicit administrative configuration.

## Design system and brand

Follow Remver's supplied brand direction:

| Token | Value |
| --- | --- |
| Deep Blue | `#0E1723` |
| Remver Red | `#D8192B` |
| Slate Navy | `#1F2638` |
| Cool Gray | `#CFD2D4` |
| White | `#FFFFFF` |
| Typography | DM Sans |

Use the original REMVER™ logo asset supplied by Remver without altering, retyping, recolouring, stretching, or distorting it. The concept image is a layout and purpose reference only: example names, portraits, and locations must not become real directory listings.

The interface should be welcoming to people new to business, professional, accessible, and mobile-first. Do not populate production with fictional providers or credentials. Any development fixtures must be unmistakably marked as test data and removed before launch.

## Operating costs

The following are **planning ranges only**, not vendor quotations or confirmed account prices. Existing Remver subscriptions, current plan limits, location, traffic, and usage can materially change costs.

| Service | Initial planning allowance |
| --- | ---: |
| Vercel hosting | $0–$20+ per month |
| Supabase | $0–$25+ per month |
| Email provider | $0–$20+ per month |
| Domain | Existing Remver domain; incremental cost may be $0 |
| CAPTCHA | Often has a free allowance; check selected provider |
| Monitoring | $0–$20+ per month |
| Background screening | Variable; typically per check or contract |
| Stripe | No basic fixed monthly platform fee assumed; transaction fees apply when billing is enabled |

A provisional low-traffic infrastructure allowance is **approximately $0–$65 per month**, excluding background checks, taxes, overages, and any existing subscription upgrades. Verify current vendor pricing before committing to a budget. Stripe fees depend on the account country and payment method.

## Delivery plan and commercial scope

The proposal discussed with Claudia is **$500 for the Business Partner Directory**, plus a separate **$500 for Remver ContinuityIQ (cIQ)**. The cIQ work is a separate deliverable and is not included in the directory scope.

Indicative directory timeline: **3–4 weeks**, subject to access, decisions, review turnaround, integrations, and deployment approvals.

| Phase | Indicative work |
| --- | --- |
| Week 1 | Repository/application foundation, design system, database and authentication |
| Week 2 | Public directory, categories, search, provider applications |
| Week 3 | Provider dashboard, administrator review, moderation and trust workflow |
| Week 4 | Security and responsive testing, fixes, deployment and handover |

Third-party screening fees, ongoing subscriptions, and any additional integrations should be treated separately from the one-time directory build fee unless agreed otherwise.

## Decisions and materials needed

Before implementation is locked, confirm:

1. Access to the existing Remver website repository and a description of its current stack.
2. Preferred deployment: dedicated subdomain or integrated route; DNS and hosting access as applicable.
3. Existing Supabase project (if any), or approval to create a dedicated project and environment.
4. Original REMVER™ logo asset, brand guidelines, and the reference concept image.
5. Approved privacy policy, terms, provider agreement, directory disclaimer, and consent language.
6. Remver's provider review criteria and the precise meaning of a Remver-reviewed listing.
7. Intended launch countries and locations, which affect licensing, privacy, screening, and background-check availability.
8. Preferred background-screening provider, checks required, consent process, and budget—or approval to launch with manual documented review first.
9. Enquiry handling expectations: direct public contact details, an on-platform enquiry form, or both.
10. Initial administrator accounts and the person authorised to approve providers.
11. Confirmation that launch billing is disabled and providers may list for free.
12. Any existing Remver email, monitoring, CAPTCHA, or other vendor accounts to reuse.

## Launch acceptance checklist

- [ ] Public directory works on mobile and desktop.
- [ ] Visitors can search without creating an account or paying.
- [ ] Search supports keyword, category, service, location, and relationship intent.
- [ ] Users can register, verify email, sign in/out, recover passwords, and request account deletion.
- [ ] A single account can hold both owner and provider roles.
- [ ] Providers can submit applications but cannot self-publish.
- [ ] Administrators can review, request changes, approve, reject, and suspend listings.
- [ ] Public profiles expose only provider-approved public fields.
- [ ] Users can save profiles and report concerns.
- [ ] Review labels are tied to documented criteria and do not imply guaranteed outcomes.
- [ ] Private documents and account data are access-controlled.
- [ ] Administrator access is restricted and audited.
- [ ] Stripe and paid placement remain disabled at launch.
- [ ] No fictional or sample provider entries remain in production.
- [ ] Privacy, terms, disclaimer, support, and moderation processes are in place.
- [ ] Backup, restore, monitoring, and maintenance procedures are documented.

---

This README captures the product requirements and recommended implementation direction. It should be updated as the actual stack, approved review policy, integrations, and implementation decisions are confirmed.
