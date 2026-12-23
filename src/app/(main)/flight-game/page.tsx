import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { PageContainer } from "@/components/layout/PageContainer"
import CanyonFlight from "@/components/game/CanyonFlight"

export const metadata: Metadata = { title: "Canyon Flight | ARCADE PNW", description: "Pilot a rocket through an endless canyon in ARCADE’s original flight game." }

export default function FlightGamePage() {
  return <><PageHero eyebrow="ARCADE Interactive · PIXEL-1" title="Canyon Flight" description="Pilot PIXEL-1 through the canyon, collect fuel and fly as far as possible." /><PageContainer className="max-w-4xl pb-20"><Link href="/mini-games" className="mb-5 inline-flex items-center gap-2 font-medium text-purdue-aged hover:underline"><ArrowLeft className="h-4 w-4" />All mini games</Link><CanyonFlight /></PageContainer></>
}
