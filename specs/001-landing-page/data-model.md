# Data Model: Landing Page

**Date**: 2026-03-06
**Branch**: `001-landing-page`

## Entities

### Profile

Represents the studio/developer identity used across hero, JSON-LD,
and metadata.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Studio name ("Pagellix Studio") |
| title | string | yes | Professional title/tagline |
| description | string | yes | Short bio/description (French) |
| email | string | yes | Contact email |
| url | string | yes | Site URL |
| ogImage | string | yes | Path to OG image |
| socialLinks | SocialLink[] | no | Social media links |

### SocialLink

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| platform | string | yes | Platform name (e.g., "GitHub", "LinkedIn") |
| url | string | yes | Profile URL |
| icon | string | yes | Lucide icon identifier |

### Service

Represents a service offering displayed in the services section.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier (kebab-case) |
| title | string | yes | Service name (French) |
| description | string | yes | Service description (French) |
| icon | string | yes | Lucide icon identifier |
| category | "web" \| "extension" | yes | Core offering category |

### Project

Represents a portfolio item displayed in the portfolio section.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier (kebab-case) |
| title | string | yes | Project name |
| description | string | yes | Short description (French) |
| image | string | yes | Thumbnail path (relative to public/) |
| technologies | string[] | yes | Tech stack used |
| url | string | yes | Live project URL |

### Article (parsed from Medium RSS)

Represents a blog post preview fetched from Medium at build time.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | yes | Article title |
| pubDate | string | yes | Publication date (ISO 8601) |
| excerpt | string | yes | First ~150 chars of content |
| link | string | yes | Full article URL on Medium |
| thumbnail | string \| null | no | Article thumbnail URL |

### ContactFormData

Represents the contact form submission payload.

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| name | string | yes | min 2 chars, max 100 chars |
| email | string | yes | Valid email format |
| subject | string | no | max 200 chars |
| message | string | yes | min 10 chars, max 5000 chars |

## Relationships

```text
Profile ──1:N──▶ SocialLink
Profile ──used by──▶ Hero, JSON-LD, Metadata
Service ──displayed in──▶ Services Section
Project ──displayed in──▶ Portfolio Section
Article ──fetched from──▶ Medium RSS Feed
ContactFormData ──sent via──▶ Resend Server Action
```

## Data Sources

| Entity | Source | Location | Fetch Strategy |
|--------|--------|----------|----------------|
| Profile | Static JSON | `data/profile.json` | Import at build time |
| Service | Static JSON | `data/services.json` | Import at build time |
| Project | Static JSON | `data/projects.json` | Import at build time |
| Article | Medium RSS | `medium.com/feed/@scalblog` | Fetch at build time (ISR 24h) |
| ContactFormData | User input | Contact form | Server action → Resend |
