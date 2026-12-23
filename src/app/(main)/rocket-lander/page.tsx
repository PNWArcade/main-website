import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { PageContainer } from "@/components/layout/PageContainer"
import RocketLander from "@/components/game/RocketLander"

export const metadata: Metadata = { title: "Rocket Lander | ARCADE PNW", description: "Land PIXEL-1 safely in ARCADE’s rocket landing game." }

export default function RocketLanderPage() {
  return <><PageHero eyebrow="ARCADE Interactive · PIXEL-1" title="Rocket Lander" description="Steer and use thrust to guide PIXEL-1 onto the landing platform. Save fuel, earn points and advance through the levels." /><PageContainer className="max-w-3xl pb-20"><Link href="/mini-games" className="mb-5 inline-flex items-center gap-2 font-medium text-purdue-aged hover:underline"><ArrowLeft className="h-4 w-4" />All mini games</Link><RocketLander /></PageContainer></>
}
