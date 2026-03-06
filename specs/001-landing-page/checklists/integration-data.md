# Integration & Data Requirements Quality Checklist: Landing Page

**Purpose**: Validate completeness, clarity, and consistency of requirements related to Medium RSS integration, Resend email, data model, and external dependencies
**Created**: 2026-03-06
**Feature**: [spec.md](../spec.md)
**Depth**: Standard (~25 items)
**Audience**: Reviewer (PR)

## Requirement Completeness — Medium RSS Integration

- [ ] CHK001 - Are timeout requirements specified for the Medium RSS feed fetch? [Gap]
- [ ] CHK002 - Is the maximum acceptable age of cached articles defined beyond the 24h ISR revalidation? [Clarity, Spec §Assumptions]
- [ ] CHK003 - Are requirements defined for handling malformed or partial RSS XML responses? [Gap, Exception Flow]
- [ ] CHK004 - Is the excerpt truncation length (150 chars) documented in the spec or only in contracts? [Traceability, Contract §medium-rss]
- [ ] CHK005 - Are requirements specified for articles with missing thumbnails (null case)? [Coverage, data-model §Article]
- [ ] CHK006 - Is the HTML stripping behavior for excerpts explicitly defined with expected output format? [Clarity, Contract §medium-rss]
- [ ] CHK007 - Are requirements defined for when Medium changes RSS feed structure or URL format? [Gap, Resilience]

## Requirement Completeness — Resend Email Integration

- [ ] CHK008 - Are rate limiting requirements specified for contact form submissions (per IP, per session, per time window)? [Gap]
- [ ] CHK009 - Is the email recipient configuration (`CONTACT_EMAIL`) documented in the spec's functional requirements or only in contracts? [Traceability, Contract §server-action-contact]
- [ ] CHK010 - Are requirements defined for what happens when `RESEND_API_KEY` is missing or invalid at runtime? [Gap, Exception Flow]
- [ ] CHK011 - Is the email content/template format specified (plain text, HTML, subject line format)? [Gap]
- [ ] CHK012 - Are requirements defined for duplicate/spam submission prevention? [Gap, Edge Case]
- [ ] CHK013 - Are success/error response message requirements documented in the spec or only in contracts? [Traceability, Contract §server-action-contact]

## Requirement Clarity — Data Model

- [ ] CHK014 - Is the `category` field on Service ("web" | "extension") referenced in any display or filtering requirement in the spec? [Clarity, data-model §Service vs Spec §FR-016]
- [ ] CHK015 - Are the minimum and maximum number of services explicitly specified in requirements? [Clarity, Spec §US2 says "at least 3" — is max defined?]
- [ ] CHK016 - Are the minimum and maximum number of portfolio projects explicitly specified? [Clarity, Spec §Assumptions says "4-6" — is this a hard requirement or guideline?]
- [ ] CHK017 - Is the `socialLinks` field on Profile optional in data-model but are social link display requirements defined in the spec? [Consistency, data-model §Profile vs Spec §Assumptions]
- [ ] CHK018 - Are validation rules for ContactFormData (min/max lengths) documented in the spec or only in data-model/contracts? [Traceability, Spec §FR-007/FR-008]

## Requirement Consistency

- [ ] CHK019 - Does the spec consistently reference "Lire + d'articles" with proper French formatting across all occurrences? [Consistency, Spec §US4 + §Edge Cases + §Assumptions]
- [ ] CHK020 - Are the contact form field requirements consistent between spec (§FR-007: name, email, message) and data-model (adds subject as optional)? [Consistency, Spec §FR-007 vs data-model §ContactFormData]
- [ ] CHK021 - Is the ISR revalidation period (86400s / 24h) documented in the spec or only in research/contracts? [Traceability]

## Edge Case & Exception Flow Coverage

- [ ] CHK022 - Are requirements defined for when the Medium feed returns fewer than 3 articles? [Coverage, Edge Case]
- [ ] CHK023 - Are requirements defined for handling Medium articles in non-French languages? [Gap, Spec §FR-017]
- [ ] CHK024 - Are requirements defined for contact form behavior during server action timeout or network interruption mid-submission? [Gap, Spec §Edge Cases covers network error but not timeout specifically]
- [ ] CHK025 - Are requirements defined for concurrent form submissions (double-click prevention)? [Gap, Edge Case]

## Dependencies & Assumptions

- [ ] CHK026 - Is the Medium RSS feed URL (`medium.com/feed/@scalblog`) documented as an external dependency with availability assumptions? [Dependency, Spec §Assumptions]
- [ ] CHK027 - Are Resend service availability and SLA assumptions documented? [Gap, Assumption]
- [ ] CHK028 - Is the `fast-xml-parser` dependency justified in the spec/plan or only mentioned in research? [Traceability, research §R1]

## Notes

- Check items off as completed: `[x]`
- Items marked [Gap] indicate missing requirements that should be added to the spec
- Items marked [Traceability] indicate requirements that exist in contracts/data-model but are not reflected in the spec
- Items marked [Consistency] indicate potential conflicts between documents
