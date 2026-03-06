export interface SocialLink {
  platform: string
  url: string
  icon: string
}

export interface Profile {
  name: string
  title: string
  description: string
  email: string
  url: string
  ogImage: string
  socialLinks?: SocialLink[]
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  category: "web" | "extension"
}

export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  url: string
}

export interface Article {
  title: string
  pubDate: string
  excerpt: string
  link: string
  thumbnail: string | null
}

export interface ContactFormData {
  name: string
  email: string
  subject?: string
  message: string
}

export interface ContactResponse {
  success: boolean
  error?: string
}
