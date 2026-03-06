# Contract: Contact Form Server Action

**Location**: `app/actions/contact.ts`

## Function Signature

```typescript
"use server"

async function sendContactEmail(formData: ContactFormData): Promise<ContactResponse>
```

## Input: ContactFormData

```typescript
interface ContactFormData {
  name: string       // min 2, max 100
  email: string      // valid email
  subject?: string   // max 200
  message: string    // min 10, max 5000
}
```

## Output: ContactResponse

```typescript
interface ContactResponse {
  success: boolean
  error?: string     // French error message if success === false
}
```

## Validation (Zod)

```typescript
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().max(200).optional(),
  message: z.string().min(10).max(5000),
})
```

## Behavior

1. Validate input with `contactSchema`
2. If invalid → return `{ success: false, error: "Veuillez vérifier les champs du formulaire." }`
3. Send email via Resend API to studio's configured recipient email
4. If Resend succeeds → return `{ success: true }`
5. If Resend fails → return `{ success: false, error: "Une erreur est survenue. Veuillez réessayer." }`

## Environment Variables

- `RESEND_API_KEY`: Resend API key (required)
- `CONTACT_EMAIL`: Recipient email address (required)
