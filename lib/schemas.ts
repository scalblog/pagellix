import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères.").max(100),
  email: z.string().email("Veuillez entrer une adresse e-mail valide."),
  subject: z.string().max(200).optional(),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères.")
    .max(5000),
})

export const articleSchema = z.object({
  title: z.string(),
  pubDate: z.string(),
  excerpt: z.string(),
  link: z.string().url(),
  thumbnail: z.string().url().nullable(),
})
