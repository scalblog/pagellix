import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import profile from "@/data/profile.json"

const title = "Affichez plus et chargez moins"
const description =
  "Découvrez les techniques essentielles pour améliorer les performances de votre site web : lazy loading, code splitting, optimisation des images et mise en cache intelligente."
const slug = "affichez-plus-et-chargez-moins"
const publishedDate = "2026-03-07"
const modifiedDate = "2026-03-07"

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${profile.url}/articles/${slug}`,
  },
  openGraph: {
    title,
    description,
    url: `${profile.url}/articles/${slug}`,
    siteName: profile.name,
    locale: "fr_FR",
    type: "article",
    publishedTime: publishedDate,
    modifiedTime: modifiedDate,
    authors: [profile.name],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

function generateArticleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedDate,
    dateModified: modifiedDate,
    author: {
      "@type": "Organization",
      name: profile.name,
      url: profile.url,
    },
    publisher: {
      "@type": "Organization",
      name: profile.name,
      url: profile.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${profile.url}/articles/${slug}`,
    },
  }
}

export default function AffichezPlusEtChargezMoinsPage() {
  const jsonLd = generateArticleJsonLd()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/#articles"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux articles
          </Link>

          <header className="mb-12">
            <time
              dateTime={publishedDate}
              className="text-sm text-muted-foreground"
            >
              {new Date(publishedDate).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{description}</p>
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <h2>Pourquoi la performance compte</h2>
            <p>
              Un site lent fait fuir les visiteurs. Selon Google, 53 % des
              utilisateurs mobiles abandonnent une page qui met plus de trois
              secondes à se charger. La performance n&apos;est pas un luxe :
              c&apos;est un levier direct de conversion et de référencement.
            </p>

            <h2>Le lazy loading : charger à la demande</h2>
            <p>
              Le lazy loading consiste à différer le chargement des ressources
              qui ne sont pas immédiatement visibles. Images, vidéos, composants
              lourds : tout ce qui se trouve sous la ligne de flottaison peut
              attendre que l&apos;utilisateur scrolle.
            </p>
            <p>
              En HTML natif, l&apos;attribut <code>loading=&quot;lazy&quot;</code>{" "}
              sur les balises <code>&lt;img&gt;</code> et{" "}
              <code>&lt;iframe&gt;</code> suffit souvent. Côté React et Next.js,
              le composant <code>next/image</code> gère automatiquement le lazy
              loading avec un placeholder flou pour une meilleure expérience.
            </p>

            <h2>Le code splitting : découper pour mieux servir</h2>
            <p>
              Envoyer un bundle JavaScript monolithique pénalise le temps de
              chargement initial. Le code splitting permet de découper
              l&apos;application en morceaux chargés à la demande. Next.js le
              fait automatiquement par route, mais vous pouvez aller plus loin
              avec <code>next/dynamic</code> pour les composants lourds.
            </p>

            <h2>Optimiser les images</h2>
            <p>
              Les images représentent souvent plus de la moitié du poids
              d&apos;une page. Utilisez des formats modernes comme WebP ou AVIF,
              servez des tailles adaptées au viewport, et compressez sans
              compromis visible. Le composant <code>next/image</code> automatise
              ces optimisations.
            </p>

            <h2>La mise en cache intelligente</h2>
            <p>
              Une stratégie de cache bien pensée réduit drastiquement les temps
              de réponse. ISR (Incremental Static Regeneration) de Next.js
              permet de servir des pages statiques tout en les régénérant en
              arrière-plan. Résultat : la fraîcheur du contenu dynamique avec la
              vitesse du statique.
            </p>

            <h2>En résumé</h2>
            <p>
              Affichez plus de contenu pertinent tout en chargeant moins de
              ressources inutiles. Lazy loading, code splitting, optimisation
              d&apos;images et mise en cache : ces quatre piliers transforment
              l&apos;expérience utilisateur et améliorent votre positionnement
              dans les moteurs de recherche.
            </p>
          </div>
        </div>
      </article>
    </>
  )
}
