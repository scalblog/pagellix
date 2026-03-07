import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © Pagellix Studio 2025 - {new Date().getFullYear()}
        </p>
        <Link
          href="/mentions-legales"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Mentions légales
        </Link>
      </div>
    </footer>
  )
}
