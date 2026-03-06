import type { Metadata } from "next"
import profile from "@/data/profile.json"
import services from "@/data/services.json"

export const siteMetadata: Metadata = {
  title: {
    default: "Pagellix Studio — Sites web augmentés & Extensions navigateur",
    template: "%s | Pagellix Studio",
  },
  description: profile.description,
  metadataBase: new URL(profile.url),
  openGraph: {
    title: "Pagellix Studio — Sites web augmentés & Extensions navigateur",
    description: profile.description,
    url: profile.url,
    siteName: profile.name,
    images: [
      {
        url: profile.ogImage,
        width: 1200,
        height: 630,
        alt: profile.name,
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pagellix Studio",
    description: profile.description,
    images: [profile.ogImage],
  },
}

export function generateJsonLd() {
  const serviceTypes = services.map((s) => s.title)

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: profile.name,
    description: `${profile.name} conçoit des sites web augmentés et des extensions navigateur pour l'automatisation, au service de la performance et de l'innovation de ses clients.`,
    url: profile.url,
    serviceType: serviceTypes,
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: profile.email,
      contactType: "customer service",
      availableLanguage: "French",
    },
    sameAs: profile.socialLinks?.map((link) => link.url) ?? [],
  }
}
