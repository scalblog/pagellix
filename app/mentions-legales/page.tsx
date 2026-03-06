import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Pagellix Studio.",
}

export default function MentionsLegales() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Link>

        <h1 className="mb-8 text-3xl font-bold tracking-tight">
          Mentions légales
        </h1>

        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Éditeur du site
            </h2>
            <p>
              Pagellix Studio
              <br />
              E-mail : contact@pagellix.com
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Hébergement
            </h2>
            <p>
              Ce site est hébergé par Vercel Inc.
              <br />
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
              <br />
              Site web : https://vercel.com
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, graphismes,
              logo, icônes, code source) est la propriété exclusive de Pagellix
              Studio, sauf mention contraire. Toute reproduction, distribution,
              modification ou utilisation de ce contenu sans autorisation
              préalable est strictement interdite.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Données personnelles
            </h2>
            <p>
              Les informations recueillies via le formulaire de contact sont
              destinées exclusivement à Pagellix Studio pour le traitement de
              votre demande. Elles ne sont ni cédées ni vendues à des tiers.
              Conformément au Règlement Général sur la Protection des Données
              (RGPD), vous disposez d&apos;un droit d&apos;accès, de
              rectification et de suppression de vos données. Pour exercer ce
              droit, veuillez nous contacter à contact@pagellix.com.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Cookies
            </h2>
            <p>
              Ce site utilise uniquement des cookies techniques nécessaires à son
              bon fonctionnement (préférence de thème). Aucun cookie de suivi ou
              publicitaire n&apos;est utilisé.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
