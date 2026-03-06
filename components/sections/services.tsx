import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Service } from "@/lib/types"
import * as LucideIcons from "lucide-react"

interface ServicesProps {
  services: Service[]
}

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Nos services
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Des solutions sur mesure pour renforcer votre présence numérique et
          automatiser vos processus.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service) => {
            const Icon =
              LucideIcons[service.icon as keyof typeof LucideIcons] as
                | React.ComponentType<{ className?: string }>
                | undefined
            return (
              <Card key={service.id}>
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    {Icon ? (
                      <Icon className="h-5 w-5 text-primary" />
                    ) : null}
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
