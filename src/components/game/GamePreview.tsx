"use client"

import { useEffect, useRef } from "react"
import { drawPixelRocket } from "@/components/game/drawPixelRocket"
import { drawPurdueCoin, drawRock } from "@/components/game/gameArt"

export default function GamePreview({ lander }: { lander: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d")
    if (!ctx) return
    const sky = ctx.createLinearGradient(0, 0, 0, 360)
    sky.addColorStop(0, "#081326")
    sky.addColorStop(1, "#334e66")
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, 640, 360)
    ctx.fillStyle = "#bbcee0"
    for (let i = 0; i < 70; i++) ctx.fillRect((i * 137) % 640, (i * 77) % 325, 1.5, 1.5)
    ctx.fillStyle = "#273544"
    ctx.beginPath()
    ctx.moveTo(0, 360)
    for (let x = 0; x <= 640; x += 5) ctx.lineTo(x, lander ? 308 : 310 + 17 * Math.sin(x / 60) + 14 * Math.sin(x / 112))
    ctx.lineTo(640, 360)
    ctx.fill()
    if (lander) {
      ctx.fillStyle = "#6ee7b7"
      ctx.fillRect(224, 302, 192, 6)
      ctx.strokeStyle = "#6ee7b755"
      ctx.setLineDash([5, 8]); ctx.beginPath(); ctx.moveTo(320, 100); ctx.lineTo(320, 302); ctx.stroke(); ctx.setLineDash([])
      drawPurdueCoin(ctx, 320, 250, 15)
      drawPurdueCoin(ctx, 320, 100, 15)
    } else {
      ctx.fillStyle = "#273544"
      ctx.beginPath(); ctx.moveTo(0, 0); for (let x = 0; x <= 640; x += 5) ctx.lineTo(x, 34 + 13 * Math.sin(x / 80)); ctx.lineTo(640, 0); ctx.fill()
      for (const [x, y, fuel] of [[390, 124, true], [500, 188, false], [585, 120, false]] as const) { if (!fuel) { drawPurdueCoin(ctx, x, y, 15); continue } ctx.fillStyle = "#75d6aa"; ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#111827"; ctx.font = "bold 16px monospace"; ctx.textAlign = "center"; ctx.fillText("F", x, y + 5) }
      drawRock(ctx, 430, 245, 29, 1.5)
      drawRock(ctx, 555, 80, 23, 3.1)
    }
    ctx.save()
    ctx.translate(lander ? 320 : 205, lander ? 160 : 175)
    ctx.scale(2.5, 2.5)
    drawPixelRocket(ctx, 0, 0, lander ? .06 : .65, true)
    ctx.restore()
  }, [lander])
  return <canvas ref={canvas} width={640} height={360} className="block h-full w-full object-cover" aria-hidden="true" />
}
