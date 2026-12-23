import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowDownToLine, Navigation } from "lucide-react"
import { PageContainer } from "@/components/layout/PageContainer"
import { NAV_LINKS } from "@/config/routes"
import GamePreview from "@/components/game/GamePreview"

export const metadata: Metadata = { title: "Mini Games | ARCADE PNW", description: "Fly PIXEL-1 in two original rocket mini games from Purdue Northwest ARCADE." }

const games = [
  { title: "Rocket Lander", description: "Control your descent, manage fuel and land on the green platform. Advance through increasingly challenging landing sites.", href: NAV_LINKS.ROCKET_LANDER, icon: ArrowDownToLine, lander: true },
  { title: "Canyon Flight", description: "Fly through an endless canyon, dodge floating rocks, collect fuel and Purdue coins, and set a new distance record.", href: NAV_LINKS.CANYON_FLIGHT, icon: Navigation, lander: false },
]

export default function MiniGamesPage() {
  return <div className="bg-background pb-20">
    <section className="bg-lab-canvas pt-28 pb-12 text-white sm:pt-36 sm:pb-16"><PageContainer className="grid items-center gap-8 md:grid-cols-[1.25fr_0.75fr]">
      <div><p className="font-mono text-xs uppercase tracking-widest text-purdue-gold">ARCADE Interactive</p><h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">Mini Games</h1><p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">See how far you can fly or how gently you can land. Both games feature a playable illustration of our 2026 competition rocket, PIXEL-1.</p></div>
      <Image src="/club-rocketry.webp" alt="The ARCADE team with PIXEL-1 at the launch site" width={1800} height={1355} sizes="(max-width: 768px) 100vw, 35vw" className="h-auto w-full rounded-2xl" />
    </PageContainer></section>
    <PageContainer className="py-12 sm:py-16"><div className="grid gap-7 md:grid-cols-2">{games.map(({ title, description, href, icon: Icon, lander }) => <Link key={href} href={href} className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition-shadow hover:shadow-lg"><div className="relative aspect-[16/9] bg-lab-canvas"><GamePreview lander={lander} /></div><div className="p-7"><Icon className="mb-4 h-7 w-7 text-purdue-aged" /><h2 className="text-2xl font-semibold">{title}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{description}</p><span className="mt-5 inline-flex items-center gap-2 font-semibold text-purdue-aged">Play game <ArrowRight className="h-4 w-4" /></span></div></Link>)}</div></PageContainer>
  </div>
}
