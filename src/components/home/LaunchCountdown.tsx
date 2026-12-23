"use client"

import { useEffect, useState } from "react"
import { LAUNCH_DATE, STUDENT_LAUNCH_URL } from "@/config/club-content"

export function LaunchCountdown() {
  const [days, setDays] = useState<number | null>(null)
  useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date())
      const today = ["year", "month", "day"].map(type => parts.find(part => part.type === type)?.value).join("-")
      setDays(Math.max(0, Math.round((Date.parse(LAUNCH_DATE) - Date.parse(today)) / 86400000)))
    }
    update()
    const interval = window.setInterval(update, 60000)
    return () => window.clearInterval(interval)
  }, [])
  return (
    <a href={STUDENT_LAUNCH_URL} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-black/10 bg-background p-6 transition-colors hover:border-purdue-aged sm:p-8">
      <p className="font-mono text-xs tracking-widest text-purdue-aged uppercase">NASA Student Launch · Scheduled launch day</p>
      <div className="mt-3 flex flex-wrap items-baseline gap-3"><span className="text-4xl font-semibold text-foreground">{days === null || days === 0 ? "April 10, 2027" : `${days} days`}</span>{days !== null && days > 0 && <span className="text-muted-foreground">until April 10, 2027</span>}</div>
      <p className="mt-2 text-sm text-muted-foreground">Huntsville, Alabama · See official NASA schedule</p>
    </a>
  )
}
