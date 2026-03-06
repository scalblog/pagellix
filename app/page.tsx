import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Portfolio } from "@/components/sections/portfolio"
import { Articles } from "@/components/sections/articles"
import { ContactForm } from "@/components/sections/contact-form"
import { fetchMediumArticles } from "@/lib/medium"
import profile from "@/data/profile.json"
import services from "@/data/services.json"
import projects from "@/data/projects.json"
import type { Profile, Service, Project } from "@/lib/types"

export const revalidate = 86400

export default async function Home() {
  const articles = await fetchMediumArticles("scalblog", 3)

  return (
    <main>
      <Hero profile={profile as Profile} />
      <Services services={services as Service[]} />
      <Portfolio projects={projects as Project[]} />
      <Articles articles={articles} />
      <ContactForm />
    </main>
  )
}
