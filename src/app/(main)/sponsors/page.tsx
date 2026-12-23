import type { Metadata } from "next"
import Image from "next/image"
import { ArrowRight, GraduationCap, Handshake, Rocket, Wrench } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { PageContainer } from "@/components/layout/PageContainer"
import { SectionHeading } from "@/components/layout/SectionHeading"
import { Button } from "@/components/ui/buttons/Button"
import { SponsorTierGrid } from "@/components/home/SponsorTierGrid"
import { CONTACT_EMAIL, SPONSORSHIP_EMAIL_LINK } from "@/config/routes"

export const metadata: Metadata = {
  title: "Sponsor ARCADE | Purdue Northwest",
  description: "Partner with Purdue Northwest's student rocketry team and help develop the next generation of aerospace engineers.",
}

const support = [
  { icon: Wrench, title: "Build and test", body: "Materials, manufacturing, instrumentation, tools and flight testing." },
  { icon: Rocket, title: "Reach the launch pad", body: "Rocket hardware, test flights, travel and competition expenses." },
  { icon: GraduationCap, title: "Develop engineering talent", body: "Hands-on project experience, technical training and professional development." },
]

const partnership = [
  { title: "Corporate sponsorship", body: "Support the team financially and discuss recognition opportunities that fit your organization." },
  { title: "In-kind support", body: "Contribute materials, equipment, software, manufacturing services or access to testing facilities." },
  { title: "Industry mentorship", body: "Connect your engineers with students through technical talks, workshops and career conversations." },
]

export default async function SponsorsPage() {
  const supabase = await createClient()
  const { data } = await supabase.from("sponsors").select("*")
    .order("order_index", { ascending: true, nullsFirst: false }).order("name")
  const sponsors = {
    platinum: data?.filter((s) => s.tier === "platinum") ?? [],
    gold: data?.filter((s) => s.tier === "gold") ?? [],
    silver: data?.filter((s) => s.tier === "silver") ?? [],
    bronze: data?.filter((s) => s.tier === "bronze") ?? [],
  }

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden bg-lab-canvas pt-28 text-white sm:pt-36">
        <PageContainer className="grid items-center gap-10 pb-16 lg:grid-cols-2 lg:gap-16 lg:pb-24">
          <div>
            <p className="mb-5 font-mono text-xs tracking-[0.28em] text-purdue-gold uppercase">Industry partnerships</p>
            <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Help the next generation of engineers <span className="text-purdue-gold">take flight.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">Partner with ARCADE at Purdue Northwest and help students turn classroom engineering into hands-on aerospace experience.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full"><a href={SPONSORSHIP_EMAIL_LINK}>Become a sponsor <ArrowRight className="h-4 w-4" /></a></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/15 hover:text-white"><a href="/arcade-sponsorship-overview.pdf" download>Download overview (PDF)</a></Button>
            </div>
          </div>
          <div>
            <Image src="/club-nasa.webp" alt="ARCADE team behind the NASA letters at Student Launch" width={1800} height={1355} sizes="(max-width: 1024px) 100vw, 50vw" className="w-full rounded-3xl" priority />
            <a href="https://www.nasa.gov/wp-content/uploads/2026/10/2025-2026-student-launch-teams.pdf#page=4" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-purdue-gold hover:underline">2026 USLI Rookie Award winner <ArrowRight className="h-4 w-4" /></a>
          </div>
        </PageContainer>
      </section>

      <PageContainer className="py-20">
        <SectionHeading eyebrow="Your impact" title="Support real student engineering." description="Your contribution helps students develop technical skills, build confidence and prepare for careers in engineering." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {support.map(({ icon: Icon, title, body }) => <article key={title} className="rounded-2xl border border-black/10 p-7"><Icon className="mb-5 h-8 w-8 text-purdue-aged" /><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{body}</p></article>)}
        </div>
      </PageContainer>

      <section id="partnerships" className="scroll-mt-28 bg-muted py-20">
        <PageContainer className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Work with us" title="Find a partnership that fits." description="We welcome financial contributions, donated resources and industry expertise. Connect with the team to discuss sponsorship opportunities and recognition." />
            <Button asChild size="lg" className="mt-7 rounded-full"><a href={SPONSORSHIP_EMAIL_LINK}>Request sponsorship information</a></Button>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {partnership.map(({ title, body }) => <div key={title} className="py-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{body}</p></div>)}
          </div>
        </PageContainer>
      </section>

      <PageContainer className="py-20">
        <SectionHeading align="center" eyebrow="Our partners" title="Thank you to our sponsors." description="These organizations help make student rocketry possible at Purdue Northwest." className="mb-12" />
        <SponsorTierGrid sponsors={sponsors} />
      </PageContainer>

      <section className="bg-lab-canvas text-white">
        <PageContainer className="flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl"><Handshake className="mb-4 h-9 w-9 text-purdue-gold" /><h2 className="text-3xl font-semibold sm:text-4xl">Let’s build something together.</h2><p className="mt-3 text-white/70">Reach the ARCADE leadership team directly at <a className="text-purdue-gold underline" href={SPONSORSHIP_EMAIL_LINK}>{CONTACT_EMAIL}</a>.</p></div>
          <Button asChild className="rounded-full" size="lg"><a href={SPONSORSHIP_EMAIL_LINK}>Start a conversation <ArrowRight className="h-4 w-4" /></a></Button>
        </PageContainer>
      </section>
    </div>
  )
}
