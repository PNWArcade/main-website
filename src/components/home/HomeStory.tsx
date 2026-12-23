"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Trophy, Users, Rocket } from "lucide-react"
import { Button } from "@/components/ui/buttons/Button"
import { JOIN_URL } from "@/config/routes"
import { PageContainer } from "@/components/layout/PageContainer"
import { SectionHeading } from "@/components/layout/SectionHeading"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal"
import { MissionPin, type MissionPillar } from "@/components/home/MissionPin"
import { WorkBeat } from "@/components/home/WorkBeat"
import { SponsorTierGrid, type SponsorRecord } from "@/components/home/SponsorTierGrid"
import { EventCard } from "@/components/ui/cards/EventCard"
import { clubProjects, ROOKIE_AWARD_URL } from "@/config/club-content"
import { LaunchCountdown } from "@/components/home/LaunchCountdown"
import type { PnwEvent } from "@/lib/pnw-events"

export type HomeProject = {
  id: string
  title: string
  created_at: string | null
  slug: string
}

export function HomeStory({
  pillars,
  projects,
  events,
  sponsors,
}: {
  pillars: readonly MissionPillar[]
  projects: HomeProject[]
  events: PnwEvent[]
  sponsors: {
    platinum: SponsorRecord[]
    gold: SponsorRecord[]
    silver: SponsorRecord[]
    bronze: SponsorRecord[]
  }
}) {
  return (
    <>
      <PageContainer className="py-12 sm:py-16">
        <div className="grid items-center gap-8 rounded-3xl bg-lab-canvas p-7 text-white md:grid-cols-[1.2fr_1fr] md:p-10">
          <div><Trophy className="mb-4 h-9 w-9 text-purdue-gold" /><p className="font-mono text-xs uppercase tracking-widest text-purdue-gold">2026 USLI Rookie Award</p><h2 className="mt-3 text-3xl font-semibold sm:text-4xl">National recognition for Purdue Northwest.</h2><p className="mt-4 leading-relaxed text-white/75">ARCADE earned the Rookie Award at NASA Student Launch 2026, a milestone in the club’s first competition campaign.</p><a href={ROOKIE_AWARD_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-medium text-purdue-gold hover:underline">NASA award results <ArrowRight className="h-4 w-4" /></a></div>
          <Image src="/rookie-award-2026.webp" alt="2026 Rookie Award recognition for Purdue University Northwest" width={1500} height={900} className="h-auto w-full rounded-xl" sizes="(max-width: 768px) 100vw, 45vw" />
        </div>
      </PageContainer>
      <MissionPin pillars={pillars} />

      <PageContainer className="space-y-32 py-20 sm:space-y-40 sm:py-28">
        <WorkBeat
          id="work-nasa"
          title="NASA Student Launch Initiative"
          body="A prestigious annual competition where student teams design, build, and launch high-powered rockets. We develop innovative propulsion systems, aerodynamic designs, and advanced payload technologies to compete at the national level."
          image="/club-nasa.webp"
          imageAlt="NASA Student Launch Initiative"
          fitWholeImage
        />
        <WorkBeat
          id="work-rocketry"
          title="Advanced Rocketry & Propulsion"
          body="Hands-on experience in rocket design, propulsion systems, and structural analysis. Members develop skills in CAD modeling, materials science, flight dynamics, and engineering best practices essential in aerospace."
          image="/club-rocketry.webp"
          imageAlt="Rocketry Excellence"
          fitWholeImage
          landscape
          photoAspect={1800 / 1355}
          reverse
        />
        <WorkBeat
          id="work-leadership"
          title="Student-Driven Innovation & Leadership"
          body="Student engineers lead every aspect of the project—from technical teams to budgets and industry partnerships. This real-world experience in project management and aerospace engineering prepares members for careers in space exploration and aviation."
          image="/arcade-team-assembly-2026.webp"
          imageAlt="Student Innovation"
          fitWholeImage
          photoAspect={6144 / 8160}
        />
      </PageContainer>

      <PageContainer className="pb-20">
        <Reveal>
          <SectionHeading eyebrow="Proof" title="Recent work" className="mb-8" />
        </Reveal>
        {projects.length > 0 ? (
          <Stagger className="divide-y divide-black/10 border-y border-black/10" stagger={0.06}>
            {projects.map((project) => (
              <StaggerItem key={project.id}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex items-center justify-between py-4 transition-colors duration-200 hover:text-purdue-gold"
                >
                  <span className="text-lg font-medium">{project.title}</span>
                  <span className="font-mono text-sm text-muted-foreground">
                    {project.created_at ? new Date(project.created_at).getFullYear() : ""}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {clubProjects.map((project) => <Link key={project.slug} href={`/projects#${project.slug}`} className="group overflow-hidden rounded-2xl border border-black/10"><div className="relative aspect-video overflow-hidden"><Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform group-hover:scale-105" /></div><div className="p-5"><p className="text-xs text-purdue-aged uppercase tracking-wide">{project.category}</p><h3 className="mt-2 text-xl font-semibold">{project.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p></div></Link>)}
          </div>
        )}
        <div className="mt-7"><Button asChild variant="outline" className="rounded-full"><Link href="/projects">Explore our projects <ArrowRight className="h-4 w-4" /></Link></Button></div>
      </PageContainer>

      <PageContainer className="pb-20">
        <SectionHeading eyebrow="Club updates" title="Follow our progress" className="mb-8" />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-black/10 p-6"><p className="font-mono text-xs text-purdue-aged">2026 · Competition results</p><h3 className="mt-3 text-xl font-semibold">ARCADE receives the USLI Rookie Award</h3><p className="mt-3 text-muted-foreground">Purdue Northwest earned the 2026 rookie recognition at NASA Student Launch.</p><a href={ROOKIE_AWARD_URL} className="mt-4 inline-flex items-center gap-2 font-medium text-purdue-aged hover:underline" target="_blank" rel="noopener noreferrer">Official results <ArrowRight className="h-4 w-4" /></a></article>
          <article className="rounded-2xl border border-black/10 p-6"><p className="font-mono text-xs text-purdue-aged">2027 · Club activities</p><h3 className="mt-3 text-xl font-semibold">Stay connected with ARCADE</h3><p className="mt-3 text-muted-foreground">Follow the club for photos, launch updates and opportunities to get involved.</p><a href="https://instagram.com/arcade__pnw" className="mt-4 inline-flex items-center gap-2 font-medium text-purdue-aged hover:underline" target="_blank" rel="noopener noreferrer">Follow us on Instagram <ArrowRight className="h-4 w-4" /></a></article>
        </div>
      </PageContainer>

      <section className="bg-muted/70 py-20">
        <PageContainer>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Calendar"
              title="Upcoming Events"
              className="mb-10"
            />
          </Reveal>
          {!events.length ? (
            <p className="mb-6 text-center text-muted-foreground">See myPNWLife for club meetings and campus activities.</p>
          ) : (
            <Stagger
              className={`grid gap-6 ${
                events.length === 1
                  ? "mx-auto max-w-md grid-cols-1"
                  : events.length === 2
                    ? "mx-auto max-w-3xl grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              }`}
              stagger={0.08}
            >
              {events.map((event) => (
                <StaggerItem key={event.eventId}>
                  <EventCard event={event} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
          <div className="mx-auto mt-8 max-w-2xl"><LaunchCountdown /></div>
          <Reveal delay={0.12}>
            <div className="mt-10 flex justify-center">
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/events">View All Events</Link>
              </Button>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      <PageContainer className="py-16">
        <div className="grid items-center gap-7 rounded-3xl bg-muted p-7 md:grid-cols-[1fr_auto] md:p-10">
          <div><p className="font-mono text-xs uppercase tracking-widest text-purdue-aged">Interactive</p><h2 className="mt-3 text-3xl font-semibold">Take the controls.</h2><p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">Pilot PIXEL-1 in Canyon Flight and Rocket Lander, two games inspired by thrust, gravity and flight control.</p></div>
          <Button asChild size="lg" className="rounded-full"><Link href="/mini-games">Explore mini games <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </PageContainer>

      <PageContainer className="py-24">
        <Reveal>
          <SectionHeading
            align="center"
            title="Find your place in ARCADE"
            description="Becoming a member of ARCADE PNW opens doors to numerous opportunities. Participate in exciting projects, attend workshops, and connect with like-minded peers and professionals in the field. We welcome students from all years and backgrounds to join our community."
          />
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="text-center">
              <Users className="mx-auto h-10 w-10 text-purdue-aged" />
              <p className="mt-2 text-xl font-semibold">Open to all majors</p>
              <p className="mt-2 text-sm text-muted-foreground">Engineering, software, business, design and outreach.</p>
            </div>
            <div className="text-center">
              <Rocket className="mx-auto h-10 w-10 text-purdue-aged" />
              <p className="mt-2 text-xl font-semibold">Learn through real projects</p>
              <p className="mt-2 text-sm text-muted-foreground">Build, test, collaborate and develop your skills.</p>
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" className="rounded-full">
              <Link href={JOIN_URL} target="_blank" rel="noopener noreferrer">
                Join ARCADE PNW Today
              </Link>
            </Button>
          </div>
        </Reveal>
      </PageContainer>

      <section className="border-t border-black/8 py-24">
        <PageContainer>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Alliance"
              title="Our industry partners"
              className="mb-12"
            />
            <SponsorTierGrid sponsors={sponsors} />
            <div className="mt-10 text-center"><Button asChild size="lg" className="rounded-full"><Link href="/sponsors">Become a sponsor <ArrowRight className="h-4 w-4" /></Link></Button></div>
          </Reveal>
        </PageContainer>
      </section>
    </>
  )
}
