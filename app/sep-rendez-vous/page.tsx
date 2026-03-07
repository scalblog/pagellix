import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Prendre rendez-vous",
  description: "Planifiez un rendez-vous avec Pagellix Studio.",
  robots: { index: false, follow: false },
}

export default function SepRendezVous() {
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

        <h1 className="mb-4 text-3xl font-bold tracking-tight">
          Prendre rendez-vous
        </h1>

        <p className="text-muted-foreground">
          Cette page est en cours de construction. Revenez bientôt pour planifier
          votre rendez-vous avec Pagellix Studio.
        </p>
      </div>
    </main>
  )
}
