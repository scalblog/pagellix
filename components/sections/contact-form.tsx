"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { sendContactEmail } from "@/app/actions/contact"
import { contactSchema } from "@/lib/schemas"
import { Send, CheckCircle, AlertCircle } from "lucide-react"

interface FieldErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function ContactForm() {
  const [pending, setPending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFieldErrors({})
    setServerError(null)
    setSuccess(false)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: (formData.get("subject") as string) || undefined,
      message: formData.get("message") as string,
    }

    const result = contactSchema.safeParse(data)
    if (!result.success) {
      const errors: FieldErrors = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FieldErrors
        errors[field] = issue.message
      }
      setFieldErrors(errors)
      return
    }

    setPending(true)
    const response = await sendContactEmail(result.data)
    setPending(false)

    if (response.success) {
      setSuccess(true)
      ;(e.target as HTMLFormElement).reset()
    } else {
      setServerError(response.error ?? "Une erreur est survenue.")
    }
  }

  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Nous contacter
        </h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-muted-foreground">
          Un projet en tête ? Envoyez-nous un message et nous vous répondrons
          dans les plus brefs délais.
        </p>

        {success && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <p>Votre message a été envoyé avec succès. Merci !</p>
          </div>
        )}

        {serverError && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{serverError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="space-y-2">
            <Label htmlFor="name">Nom *</Label>
            <Input
              id="name"
              name="name"
              placeholder="Votre nom"
              required
              aria-invalid={!!fieldErrors.name}
              aria-describedby={fieldErrors.name ? "name-error" : undefined}
            />
            {fieldErrors.name && (
              <p id="name-error" className="text-sm text-destructive">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="votre@email.com"
              required
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
            />
            {fieldErrors.email && (
              <p id="email-error" className="text-sm text-destructive">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Sujet</Label>
            <Input
              id="subject"
              name="subject"
              placeholder="Sujet de votre message"
              aria-invalid={!!fieldErrors.subject}
              aria-describedby={
                fieldErrors.subject ? "subject-error" : undefined
              }
            />
            {fieldErrors.subject && (
              <p id="subject-error" className="text-sm text-destructive">
                {fieldErrors.subject}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Décrivez votre projet ou votre demande..."
              rows={6}
              required
              aria-invalid={!!fieldErrors.message}
              aria-describedby={
                fieldErrors.message ? "message-error" : undefined
              }
            />
            {fieldErrors.message && (
              <p id="message-error" className="text-sm text-destructive">
                {fieldErrors.message}
              </p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={pending}>
            {pending ? (
              "Envoi en cours..."
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Envoyer le message
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}
