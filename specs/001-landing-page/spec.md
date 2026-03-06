# Feature Specification: Landing Page

**Feature Branch**: `001-landing-page`
**Created**: 2026-03-06
**Status**: Draft
**Input**: User description: "Landing page of a web developer with sections hero, services, portfolio, articles, contact form. Dark and Light Mode. SEO, JSON LD. Use Shadcn for components."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - First Impression via Hero Section (Priority: P1)

A visitor lands on the website and immediately sees a compelling hero section that communicates who the developer is, what they do, and how to engage further. The hero section sets the visual tone and provides clear calls to action.

**Why this priority**: The hero is the first thing visitors see; it determines whether they stay or leave. It also establishes the brand and visual identity.

**Independent Test**: Can be fully tested by navigating to the root URL and verifying that the hero displays the developer's name/title, a tagline, a primary CTA (e.g., "View My Work"), and a secondary CTA (e.g., "Contact Me").

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the homepage, **When** the page loads, **Then** they see a hero section with the developer's name, professional title, a brief tagline, and at least one call-to-action button.
2. **Given** a visitor is on the hero section, **When** they click the primary CTA, **Then** they are scrolled to the portfolio section.
3. **Given** a visitor is on the hero section, **When** they click the secondary CTA, **Then** they are scrolled to the contact form section.

---

### User Story 2 - Exploring Services Offered (Priority: P1)

A potential client scrolls past the hero and discovers the services the developer offers (e.g., web development, UI/UX design, consulting). Each service is presented with a title, brief description, and an icon or visual indicator.

**Why this priority**: Services define the developer's value proposition and are critical for converting visitors into leads.

**Independent Test**: Can be tested by scrolling to the services section and verifying that at least 3 services are displayed, each with a title, description, and visual element.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the services section, **When** the section is visible, **Then** they see a grid or list of services, each with a title, description, and icon.
2. **Given** a visitor views the services section, **When** they count the displayed services, **Then** at least 3 distinct services are shown.

---

### User Story 3 - Browsing the Portfolio (Priority: P1)

A potential client wants to see examples of the developer's past work. They browse a portfolio section that showcases projects with thumbnails, titles, brief descriptions, and links to live projects or case studies.

**Why this priority**: Portfolio is the primary proof of competence; clients need to see tangible work before making contact.

**Independent Test**: Can be tested by scrolling to the portfolio section and verifying that project cards are displayed with images, titles, descriptions, and external links.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the portfolio section, **When** the section is visible, **Then** they see project cards with a thumbnail image, project title, short description, and a link to view the project.
2. **Given** a visitor clicks a project link, **When** the link is activated, **Then** they are directed to the project's live URL or detailed case study (opens in a new tab).
3. **Given** a visitor views the portfolio on a mobile device, **When** the section renders, **Then** the project cards stack vertically and remain fully readable.

---

### User Story 4 - Reading Articles / Blog Posts (Priority: P2)

A visitor interested in the developer's expertise browses a section showcasing recent articles or blog posts. Each article displays a title, publication date, brief excerpt, and a link to the full article.

**Why this priority**: Articles demonstrate thought leadership and improve SEO through fresh content, but are secondary to the core conversion flow (services + portfolio + contact).

**Independent Test**: Can be tested by scrolling to the articles section and verifying that article cards are displayed with title, date, excerpt, and a "Read More" link.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the articles section, **When** the section is visible, **Then** they see 3 article cards (fetched from Medium) with a title, publication date, excerpt, and a link to the full article on Medium, plus a 4th placeholder card displaying "Lire + d'articles" that links to `https://medium.com/@scalblog`.
2. **Given** a visitor clicks an article card, **When** the link is activated, **Then** they are directed to the full article on Medium (opens in a new tab).
3. **Given** a visitor clicks the "Lire + d'articles" card, **When** the link is activated, **Then** they are directed to `https://medium.com/@scalblog` (opens in a new tab).

---

### User Story 5 - Submitting a Contact Request (Priority: P1)

A potential client decides to reach out and fills in a contact form with their name, email, and message. Upon submission, they receive clear feedback that their message was sent successfully.

**Why this priority**: The contact form is the primary conversion point; without it, no leads are captured.

**Independent Test**: Can be tested by filling out all required fields and submitting the form, then verifying a success message appears and the form resets.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the contact section, **When** the section is visible, **Then** they see a form with fields for name, email, subject (optional), and message.
2. **Given** a visitor fills in all required fields with valid data, **When** they click "Send Message", **Then** a success notification is displayed and the form fields are cleared.
3. **Given** a visitor submits the form with an invalid email, **When** validation runs, **Then** an inline error message appears on the email field.
4. **Given** a visitor submits the form with empty required fields, **When** validation runs, **Then** inline error messages appear on each empty required field.

---

### User Story 6 - Switching Between Dark and Light Mode (Priority: P2)

A visitor prefers a different color scheme and toggles between dark and light mode. The entire page updates consistently, and their preference is remembered on subsequent visits.

**Why this priority**: Theme switching enhances user comfort and demonstrates frontend polish, but does not affect core content or conversion.

**Independent Test**: Can be tested by clicking the theme toggle and verifying all sections update their colors consistently. Reloading the page should preserve the selected theme.

**Acceptance Scenarios**:

1. **Given** a visitor is on the page in light mode, **When** they click the theme toggle, **Then** the entire page switches to dark mode with consistent colors across all sections.
2. **Given** a visitor has selected dark mode, **When** they reload the page, **Then** dark mode is still active (preference persisted).
3. **Given** a visitor has not set a preference, **When** they first visit the site, **Then** the theme matches their operating system preference.

---

### User Story 7 - Discovering the Site via Search Engines (Priority: P2)

A potential client searches for a web developer and finds the site in search results. The search listing displays a rich result with the developer's name, profession, and page description thanks to proper SEO metadata and JSON-LD structured data.

**Why this priority**: SEO is the primary organic acquisition channel but is invisible to users once on-site; it supports discoverability rather than on-page experience.

**Independent Test**: Can be validated by inspecting page source for meta tags, Open Graph tags, and JSON-LD script blocks, and by running a structured data validation tool.

**Acceptance Scenarios**:

1. **Given** a search engine crawls the homepage, **When** it parses the HTML head, **Then** it finds unique title, description, and Open Graph (og:title, og:description, og:image) meta tags.
2. **Given** a search engine crawls the homepage, **When** it parses JSON-LD, **Then** it finds a valid `ProfessionalService` schema with studio name, description mentioning "sites web augmentés" and "extensions navigateur pour l'automatisation", URL, services offered, and contact information.
3. **Given** the site is deployed, **When** a crawler requests `/sitemap.xml`, **Then** it receives a valid XML sitemap listing all public pages.
4. **Given** the site is deployed, **When** a crawler requests `/robots.txt`, **Then** it receives a valid robots file that allows indexing of public pages.

---

### Edge Cases

- What happens when the contact form submission fails due to a network error? A user-friendly error message MUST be displayed with an option to retry.
- What happens when JavaScript is disabled? Critical content (hero, services, portfolio, articles) MUST be visible via server-rendered HTML.
- What happens when a portfolio project image fails to load? A fallback placeholder MUST be displayed.
- What happens when the Medium feed is unavailable or returns no articles? The section MUST display only the "Lire + d'articles" placeholder card linking to the Medium profile.
- What happens on extremely slow connections? The page MUST show meaningful content within 3 seconds (skeleton or static content).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The page MUST contain exactly five content sections: Hero, Services, Portfolio, Articles, and Contact Form, in that order, followed by a footer.
- **FR-002**: The page MUST include a persistent navigation bar with links that scroll to each section.
- **FR-003**: The navigation bar MUST highlight the currently visible section as the user scrolls.
- **FR-004**: The page MUST include a theme toggle (dark/light mode) accessible from the navigation bar.
- **FR-005**: The selected theme MUST persist across page reloads using local storage.
- **FR-006**: The default theme MUST respect the user's operating system color scheme preference.
- **FR-007**: The contact form MUST validate all required fields (name, email, message) before submission.
- **FR-008**: The contact form MUST display inline validation errors for invalid or missing fields.
- **FR-009**: The page MUST include JSON-LD structured data using the `ProfessionalService` schema with studio name, description, URL, services offered, and contact information.
- **FR-016**: The studio MUST be positioned as providing two core offerings: "sites web augmentés" and "extensions navigateur pour l'automatisation". No reference to AI or AI-assisted development MUST appear in any user-facing content.
- **FR-017**: All French text MUST use proper diacritics and special characters (é, è, ê, à, â, ù, û, ô, î, ï, ç, etc.). No unaccented French is acceptable.
- **FR-018**: The page MUST include a footer displaying "© Pagellix Studio" followed by the current year (dynamically rendered).
- **FR-019**: The footer MUST contain a link to a separate "Mentions légales" page (`/mentions-legales`).
- **FR-020**: A "Mentions légales" page MUST exist at `/mentions-legales` with required legal information.
- **FR-010**: The page MUST include unique meta tags (title, description, Open Graph) via the Next.js metadata API. All metadata MUST be in French.
- **FR-011**: The page MUST include a `sitemap.xml` and `robots.txt` at the application root.
- **FR-015**: The HTML document MUST use `lang="fr"`. All user-facing text, UI labels, form placeholders, validation messages, and navigation items MUST be in French.
- **FR-012**: All interactive elements MUST be keyboard-navigable and screen-reader accessible.
- **FR-013**: All portfolio project links MUST open in a new browser tab.
- **FR-014**: The page MUST be fully responsive across mobile, tablet, and desktop viewports.

### Key Entities

- **Developer Profile**: The developer's name, professional title, tagline, bio, social links, and contact email. Used across hero, about, and JSON-LD.
- **Service**: A service offering with title, description, and icon identifier. Two core service categories: "sites web augmentés" and "extensions navigateur pour l'automatisation". Displayed in the services section.
- **Project**: A portfolio item with title, description, thumbnail image, technologies used, and external URL. Displayed in the portfolio section.
- **Article**: A blog post preview with title, publication date, excerpt, and link to the full article on Medium. The 3 most recent articles are fetched from `https://medium.com/@scalblog`. A 4th placeholder card ("Lire + d'articles") links to the Medium profile.
- **Contact Submission**: A form entry containing name, email, optional subject, and message body.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The page loads and displays meaningful content within 2.5 seconds on a standard 4G connection.
- **SC-002**: All five content sections are visible and navigable within a single page scroll.
- **SC-003**: The contact form can be completed and submitted in under 60 seconds by a first-time visitor.
- **SC-004**: Theme switching applies consistently across all sections with no visual artifacts or flash of unstyled content.
- **SC-005**: The page scores 90+ on Lighthouse for Performance, Accessibility, Best Practices, and SEO categories.
- **SC-006**: Structured data passes validation with zero errors using Google's Rich Results Test.
- **SC-007**: All interactive elements are operable via keyboard alone without any trap or dead end.
- **SC-008**: The page renders correctly on viewports from 320px to 2560px width.

## Clarifications

### Session 2026-03-06

- Q: What is the site language? → A: French (`lang="fr"`) — all content, UI labels, and metadata in French.
- Q: How is content data managed? → A: Static JSON files for profile, services, and projects. Articles are fetched from Medium (https://medium.com/@scalblog) — display the 3 newest as cards, plus a 4th placeholder card with "Lire + d'articles" linking to the Medium profile.
- Q: How does the contact form deliver messages? → A: Resend email API via Next.js server action.
- Q: Which JSON-LD schema type? → A: `ProfessionalService` — representing Pagellix Studio as a business providing "sites web augmentés". No mention of AI; positioning is "augmented websites". All French text MUST use proper accents and special characters (é, è, ê, ë, à, â, ù, û, ô, î, ï, ç, etc.).
- Q: Should the page have a footer? → A: Yes — footer with copyright, current year, and a link to a separate "Mentions légales" page.
- Q: What services does the studio offer? → A: Two core offerings: (1) sites web augmentés, (2) extensions navigateur pour l'automatisation au service des clients.

## Assumptions

- The developer's profile, services, and projects data are stored as static JSON files in the repository.
- Articles are fetched from the Medium RSS feed for `@scalblog` at build time (SSG). If the feed is unavailable, the section MUST display the "Lire + d'articles" placeholder card only.
- The contact form submits data via a Next.js server action that sends an email using Resend. A Resend API key is required as an environment variable.
- The portfolio section displays a curated subset of projects (recommended: 4-6 items). Pagination or filtering is out of scope for this feature.
- Social media links (GitHub, LinkedIn, Twitter/X) are expected in the hero or footer area but are considered part of the Developer Profile entity.
