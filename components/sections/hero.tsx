import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Profile } from "@/lib/types"
import * as LucideIcons from "lucide-react"

interface HeroProps {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="hero"
      className="flex min-h-[90vh] flex-col items-center justify-center px-6 py-20 text-center"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>
        <p className="text-xl text-muted-foreground sm:text-2xl">
          {profile.title}
        </p>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          {profile.description}
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href="#portfolio">Voir nos réalisations</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">Nous contacter</Link>
          </Button>
        </div>
        {profile.socialLinks && profile.socialLinks.length > 0 && (
          <div className="flex items-center justify-center gap-4 pt-4">
            {profile.socialLinks.map((link) => {
              const Icon =
                LucideIcons[link.icon as keyof typeof LucideIcons] as
                  | React.ComponentType<{ className?: string }>
                  | undefined
              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {Icon ? <Icon className="h-5 w-5" /> : link.platform}
                </a>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
