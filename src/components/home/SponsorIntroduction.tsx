"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Pause, Play } from "lucide-react"
import { useReducedMotion } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/buttons/Button"
import { JOIN_URL } from "@/config/routes"

export default function SponsorIntroduction() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reducedMotion !== false) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => undefined)
      else video.pause()
    }, { threshold: 0.25 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <section id="sponsor-introduction" className="relative isolate overflow-hidden bg-lab-canvas text-white">
      <Image src="/club-rocketry.webp" alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-linear-to-r from-lab-canvas via-lab-canvas/90 to-lab-canvas/40" />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20 lg:py-24">
        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-purdue-gold">Purdue Northwest · Student rocketry</p>
          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Building the future of <span className="text-purdue-gold">aerospace.</span></h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">We design, build and fly rockets at Purdue Northwest. Discover hands-on engineering, join our team or help make our next flight possible.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full"><Link href={JOIN_URL} target="_blank" rel="noopener noreferrer">Join the team <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link href="/projects">Explore projects</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-purdue-gold bg-transparent text-purdue-gold hover:bg-purdue-gold hover:text-purdue-black"><Link href="/sponsors">Become a sponsor</Link></Button>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl border border-white/20 bg-black shadow-2xl lg:mx-0 lg:justify-self-end">
          <video ref={videoRef} src="/arcade-launch.mp4" poster="/launch-pad.webp" muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="aspect-[9/12] w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-linear-to-t from-black/90 to-transparent p-5 pt-12">
            <span className="text-sm font-medium text-white">From the launch field</span>
            <button type="button" aria-label={playing ? "Pause launch video" : "Play launch video"} onClick={() => { if (playing) videoRef.current?.pause(); else videoRef.current?.play().catch(() => undefined) }} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white hover:bg-white/20">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
