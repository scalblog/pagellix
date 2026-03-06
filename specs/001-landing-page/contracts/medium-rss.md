# Contract: Medium RSS Feed Parser

**Location**: `lib/medium.ts`

## Function Signature

```typescript
async function fetchMediumArticles(
  username: string,
  count: number
): Promise<Article[]>
```

## Input

- `username`: Medium username without `@` (e.g., `"scalblog"`)
- `count`: Number of articles to return (e.g., `3`)

## Output: Article[]

```typescript
interface Article {
  title: string
  pubDate: string      // ISO 8601 date string
  excerpt: string      // First ~150 chars, stripped of HTML
  link: string         // Full Medium article URL
  thumbnail: string | null
}
```

## Behavior

1. Fetch RSS from `https://medium.com/feed/@${username}`
2. Parse XML using `fast-xml-parser`
3. Extract items, map to `Article` interface
4. Strip HTML from description to produce excerpt (max 150 chars)
5. Extract thumbnail from `content:encoded` img tag or `media:thumbnail`
6. Validate each article against Zod schema
7. Return first `count` articles sorted by `pubDate` descending
8. If fetch or parse fails → return empty array `[]` (graceful degradation)

## Fetch Strategy

- Called at build time (SSG)
- ISR revalidation: `revalidate: 86400` (24 hours)
