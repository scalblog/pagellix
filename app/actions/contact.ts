"use server"

import { Resend } from "resend"
import { contactSchema } from "@/lib/schemas"
import type { ContactFormData, ContactResponse } from "@/lib/types"

export async function sendContactEmail(
  data: ContactFormData
): Promise<ContactResponse> {
  const parsed = contactSchema.safeParse(data)
  if (!parsed.success) {
    return {
      success: false,
      error: "Veuillez vérifier les champs du formulaire.",
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const contactEmail = process.env.CONTACT_EMAIL

  if (!apiKey || !contactEmail) {
    return {
      success: false,
      error: "Une erreur de configuration est survenue. Veuillez réessayer plus tard.",
    }
  }

  const resend = new Resend(apiKey)

  try {
    await resend.emails.send({
      from: "Pagellix Studio <onboarding@resend.dev>",
      to: contactEmail,
      subject: parsed.data.subject
        ? `[Contact] ${parsed.data.subject}`
        : `[Contact] Message de ${parsed.data.name}`,
      text: [
        `Nom : ${parsed.data.name}`,
        `E-mail : ${parsed.data.email}`,
        parsed.data.subject ? `Sujet : ${parsed.data.subject}` : "",
        "",
        "Message :",
        parsed.data.message,
      ]
        .filter(Boolean)
        .join("\n"),
    })

    return { success: true }
  } catch {
    return {
      success: false,
      error: "Une erreur est survenue. Veuillez réessayer.",
    }
  }
}
