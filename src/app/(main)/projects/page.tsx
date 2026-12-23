import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { clubProjects, clubGallery } from "@/config/club-content"
import { createClient } from "@/lib/supabase/server"
import ProjectCard from "@/components/ui/cards/ProjectCard"
import DetailedProjectCard from "@/components/ui/cards/DetailedProjectCard"
import { PageHero } from "@/components/layout/PageHero"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/buttons/Button"
import { FALLBACK_IMAGE } from "@/config/routes"
import { Reveal } from "@/components/motion/Reveal"

export default async function ProjectsPage() {
  const supabase = await createClient()

  const [{ data: projects }, { data: featuredProjects }] = await Promise.all([
    supabase
      .from("projects")
      .select("*, category:project_categories(*)")
      .eq("status", "published")
      .order("order_index", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("projects")
      .select("*, category:project_categories(*)")
      .eq("status", "published")
      .eq("featured", true)
      .order("order_index", { ascending: true, nullsFirst: false }),
  ])

  return (
    <div className="min-h-screen bg-background pb-20">
      <PageHero
        eyebrow="STUDENT INNOVATIONS"
        title="Built by students. Tested in the field."
        description="Explore ARCADE’s flight campaigns, rocket development and hands-on engineering at Purdue Northwest."
        image="/club-rocketry.webp"
        imageAlt="ARCADE projects"
      >
        <Button asChild className="rounded-full">
          <Link href="#featured">Explore Projects</Link>
        </Button>
      </PageHero>

      <PageContainer className="py-12">
        <h2 className="mb-8 text-3xl font-semibold text-foreground">Featured Projects</h2>
        {!featuredProjects?.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {clubProjects.slice(0, 2).map((project) => <Link key={project.slug} href={`#${project.slug}`} className="group overflow-hidden rounded-2xl border border-black/10"><div className="relative aspect-video"><Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><div className="p-6"><p className="text-sm font-medium text-purdue-aged">{project.category}</p><h3 className="mt-2 text-2xl font-semibold group-hover:text-purdue-aged">{project.title}</h3><p className="mt-2 text-muted-foreground">{project.description}</p></div></Link>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                image={project.hero_image_url || FALLBACK_IMAGE}
                link={`/projects/${project.slug}`}
              />
            ))}
          </div>
        )}
      </PageContainer>

      <PageContainer id="featured" className="py-16">
        <h2 className="mb-8 text-3xl font-semibold text-foreground">All Projects</h2>
        {!projects?.length ? (
          <div className="space-y-12">
            {clubProjects.map((project) => <article id={project.slug} key={project.slug} className="grid scroll-mt-28 items-center gap-8 border-b border-black/10 pb-12 md:grid-cols-2"><div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><div><p className="font-mono text-xs uppercase tracking-widest text-purdue-aged">{project.category}</p><h3 className="mt-3 text-3xl font-semibold">{project.title}</h3><p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.description}</p><a href={project.source} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-medium text-purdue-aged hover:underline">Learn more <ArrowUpRight className="h-4 w-4" /></a></div></article>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04}>
                <DetailedProjectCard
                  id={project.id}
                  title={project.title}
                  category={project.category?.name?.toUpperCase() ?? "PROJECT"}
                  description={project.description ?? ""}
                  image={project.hero_image_url || FALLBACK_IMAGE}
                  link={`/projects/${project.slug}`}
                />
              </Reveal>
            ))}
          </div>
        )}
      </PageContainer>
      <PageContainer className="py-12">
        <h2 className="text-3xl font-semibold">From the field</h2>
        <p className="mt-3 text-muted-foreground">Moments from the workshop, launch site and competition.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clubGallery.map((photo) => <a key={photo.src} href={photo.src} target="_blank" rel="noopener noreferrer" className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform group-hover:scale-105" /></a>)}
        </div>
      </PageContainer>
    </div>
  )
}
