"use client"

import { useEffect, useRef, useState } from "react"
import { drawPixelRocket } from "@/components/game/drawPixelRocket"
import { drawPurdueCoin, drawRock, touchesRocket } from "@/components/game/gameArt"
import GameLeaderboard from "@/components/game/GameLeaderboard"

const WIDTH = 850, HEIGHT = 460
const floor = (x: number) => HEIGHT - 64 + Math.sin(x / 140) * 24 + Math.sin(x / 64) * 12
const ceiling = (x: number) => 35 + Math.sin(x / 170 + 2) * 14 + Math.sin(x / 72) * 8
type Controls = { left: boolean; right: boolean; thrust: boolean }
type Pickup = { x: number; y: number; fuel: boolean }
type Rock = { x: number; y: number; radius: number; seed: number }
type FlightMode = "ready" | "playing" | "paused" | "ended"

function newFlight() {
  return { x: 100, y: 220, vx: 95, vy: 0, angle: 0.42, angularVelocity: 0, fuel: 100, coins: 0, nextPickup: 300, nextRock: 640, pickups: [] as Pickup[], rocks: [] as Rock[] }
}

export default function CanyonFlight() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const controls = useRef<Controls>({ left: false, right: false, thrust: false })
  const flight = useRef(newFlight())
  const mode = useRef<FlightMode>("ready")
  const [status, setStatus] = useState<FlightMode>("ready")
  const [stats, setStats] = useState({ distance: 0, fuel: 100, coins: 0 })
  const [best, setBest] = useState(0)
  const [crashReason, setCrashReason] = useState("")
  const bestRef = useRef(0)

  function changeMode(next: FlightMode) {
    mode.current = next
    setStatus(next)
    controls.current = { left: false, right: false, thrust: false }
  }

  function start() {
    if (mode.current === "paused") { changeMode("playing"); return }
    flight.current = newFlight()
    setCrashReason("")
    setStats({ distance: 0, fuel: 100, coins: 0 })
    changeMode("playing")
  }

  useEffect(() => {
    try { bestRef.current = Number(localStorage.getItem("arcade-canyon-best") || 0); setBest(bestRef.current) } catch { /* local storage may be disabled */ }
    const keyMap: Record<string, keyof Controls> = { a: "left", ArrowLeft: "left", d: "right", ArrowRight: "right", w: "thrust", ArrowUp: "thrust", " ": "thrust" }
    function keyboard(event: KeyboardEvent, down: boolean) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      if (mode.current === "playing" && keyMap[event.key]) { event.preventDefault(); controls.current[keyMap[event.key]] = down }
      if (down && !event.repeat && event.key.toLowerCase() === "p" && (mode.current === "playing" || mode.current === "paused")) changeMode(mode.current === "playing" ? "paused" : "playing")
    }
    const down = (e: KeyboardEvent) => keyboard(e, true), up = (e: KeyboardEvent) => keyboard(e, false)
    const blur = () => { if (mode.current === "playing") changeMode("paused") }
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur)
    const ctx = canvas.current?.getContext("2d")
    if (!ctx) return
    let frameId = 0, last = 0, reportTime = 0
    function frame(time: number) {
      if (!ctx) return
      const dt = Math.min((time - (last || time)) / 1000, .035); last = time
      const r = flight.current
      if (mode.current === "playing") {
        const input = controls.current
        r.angularVelocity += (Number(input.right) - Number(input.left)) * 8 * dt
        r.angularVelocity *= Math.pow(.16, dt); r.angle += r.angularVelocity * dt
        r.vy += 170 * dt
        if (input.thrust && r.fuel > 0) { r.vx += Math.sin(r.angle) * 365 * dt; r.vy -= Math.cos(r.angle) * 365 * dt; r.fuel = Math.max(0, r.fuel - 7 * dt) }
        r.vx *= Math.pow(.86, dt); r.x = Math.max(40, r.x + r.vx * dt); r.y += r.vy * dt
        while (r.nextPickup < r.x + WIDTH * 2) { const x = r.nextPickup; r.pickups.push({ x, y: ceiling(x) + 45 + Math.random() * (floor(x) - ceiling(x) - 90), fuel: Math.random() < .5 }); r.nextPickup += 170 + Math.random() * 90 }
        while (r.nextRock < r.x + WIDTH * 2) {
          const x = r.nextRock, radius = 16 + Math.random() * 15
          const margin = radius + 20
          r.rocks.push({ x, y: ceiling(x) + margin + Math.random() * (floor(x) - ceiling(x) - 2 * margin), radius, seed: Math.random() * Math.PI * 2 })
          r.nextRock += 310 + Math.random() * 120
        }
        r.rocks = r.rocks.filter(rock => rock.x > r.x - WIDTH)
        r.pickups = r.pickups.filter(item => !r.rocks.some(rock => Math.hypot(item.x - rock.x, item.y - rock.y) < rock.radius + 24))
        r.pickups = r.pickups.filter((item) => { if (Math.hypot(r.x - item.x, r.y - item.y) < 28) { if (item.fuel) r.fuel = Math.min(100, r.fuel + 32); else r.coins++; return false } return item.x > r.x - WIDTH })
        const distance = Math.max(0, Math.floor((r.x - 100) / 8))
        const hitRock = r.rocks.some(rock => touchesRocket(r.x, r.y, r.angle, rock.x, rock.y, rock.radius))
        if (hitRock || r.y + 24 > floor(r.x) || r.y - 24 < ceiling(r.x)) { setCrashReason(hitRock ? "PIXEL-1 hit a floating rock." : "PIXEL-1 hit the canyon wall."); changeMode("ended"); bestRef.current = Math.max(bestRef.current, distance); setBest(bestRef.current); try { localStorage.setItem("arcade-canyon-best", String(bestRef.current)) } catch { /* storage is optional */ } setStats({ distance, fuel: Math.round(r.fuel), coins: r.coins }) }
        if (time - reportTime > 80) { reportTime = time; setStats({ distance, fuel: Math.round(r.fuel), coins: r.coins }) }
      }
      const cam = Math.max(0, r.x - WIDTH * .27)
      const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT); sky.addColorStop(0, "#101b30"); sky.addColorStop(1, "#334e66"); ctx.fillStyle = sky; ctx.fillRect(0, 0, WIDTH, HEIGHT)
      ctx.fillStyle = "#c5d5e8"; for (let i = 0; i < 55; i++) { const x = ((i * 139 - cam * .15) % WIDTH + WIDTH) % WIDTH; ctx.fillRect(x, 40 + (i * 83) % 350, 2, 2) }
      for (const [edge, boundary] of [[0, ceiling], [HEIGHT, floor]] as const) { ctx.fillStyle = "#272e39"; ctx.beginPath(); ctx.moveTo(0, edge); for (let x = 0; x <= WIDTH; x += 5) ctx.lineTo(x, boundary(x + cam)); ctx.lineTo(WIDTH, edge); ctx.closePath(); ctx.fill() }
      r.rocks.forEach(rock => drawRock(ctx, rock.x - cam, rock.y, rock.radius, rock.seed))
      r.pickups.forEach((p) => { if (!p.fuel) { drawPurdueCoin(ctx, p.x - cam, p.y); return } ctx.fillStyle = "#75d6aa"; ctx.beginPath(); ctx.arc(p.x - cam, p.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#111827"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillText("F", p.x - cam, p.y + 5) })
      drawPixelRocket(ctx, r.x - cam, r.y, r.angle, mode.current === "playing" && controls.current.thrust && r.fuel > 0)
      frameId = requestAnimationFrame(frame)
    }
    frameId = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(frameId); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur) }
  }, [])

  return <><div className="overflow-hidden rounded-3xl border border-white/10 bg-lab-canvas p-4 text-white sm:p-6">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs sm:text-sm"><span>Distance {stats.distance} m</span><span className="text-purdue-gold">P coins {stats.coins}</span><span>Fuel {stats.fuel}%</span><span className="text-purdue-gold">Best {best} m</span></div>
    <div className="relative overflow-hidden rounded-xl"><canvas ref={canvas} width={WIDTH} height={HEIGHT} className="block h-auto w-full" aria-label="Canyon Flight game" />{status !== "playing" && <div className="absolute inset-0 grid place-items-center bg-black/65 p-4 text-center"><div><h2 className="text-xl font-semibold sm:text-3xl">{status === "ended" ? "Flight complete" : status === "paused" ? "Paused" : "Ready for liftoff?"}</h2>{status === "ended" && <p className="mt-2 text-sm text-white/75">{crashReason}</p>}<button type="button" onClick={start} className="mt-4 rounded-full bg-purdue-gold px-6 py-3 font-semibold text-black">{status === "ended" ? "Fly again" : status === "paused" ? "Resume" : "Start flight"}</button></div></div>}</div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2">{([ ["left", "←"], ["right", "→"], ["thrust", "Thrust"] ] as const).map(([key, label]) => <button key={key} type="button" disabled={status !== "playing"} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); controls.current[key] = true }} onPointerUp={() => { controls.current[key] = false }} onPointerCancel={() => { controls.current[key] = false }} onLostPointerCapture={() => { controls.current[key] = false }} className="touch-none rounded-lg border border-white/25 px-4 py-3 font-semibold disabled:opacity-40 active:bg-purdue-gold active:text-black">{label}</button>)}</div><button type="button" disabled={status !== "playing"} onClick={() => changeMode("paused")} className="text-sm underline disabled:opacity-40">Pause</button></div>
    <p className="mt-4 text-sm text-white/65">Keyboard: A / D or arrows to rotate, space or up arrow for thrust, P to pause. Avoid rocks and canyon walls. Collect F for fuel and Purdue P coins. Your best distance is saved on this device.</p>
  </div><GameLeaderboard game="canyon-flight" score={status === "ended" ? stats.distance : null} unit="m" /></>
}
