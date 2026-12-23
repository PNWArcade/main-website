"use client"

import { useEffect, useRef, useState } from "react"
import { drawPixelRocket } from "@/components/game/drawPixelRocket"
import { drawPurdueCoin, touchesRocket } from "@/components/game/gameArt"
import GameLeaderboard from "@/components/game/GameLeaderboard"

const WIDTH = 560
const HEIGHT = 420
const GROUND = 376
const LANDING_Y = GROUND - 27
type Mode = "ready" | "playing" | "paused" | "landed" | "crashed"
type Control = "left" | "right" | "thrust"

function newAttempt(level: number) {
  const padWidth = Math.max(100, 180 - level * 5)
  const pad = level === 1 ? WIDTH / 2 : padWidth / 2 + 35 + Math.random() * (WIDTH - padWidth - 70)
  return {
    x: WIDTH / 2, y: 65, vx: 0, vy: 0, angle: 0, fuel: 100, coins: 0,
    padWidth, pad,
    pickups: [ { x: WIDTH / 2, y: 150 }, { x: (WIDTH / 2 + pad) / 2, y: 220 }, { x: pad, y: 285 } ],
  }
}

export default function RocketLander() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const rocket = useRef(newAttempt(1))
  const controls = useRef({ left: false, right: false, thrust: false })
  const state = useRef<Mode>("ready")
  const currentLevel = useRef(1)
  const totalScore = useRef(0)
  const record = useRef(0)
  const [mode, setMode] = useState<Mode>("ready")
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [hud, setHud] = useState({ fuel: 100, vertical: 0, horizontal: 0, coins: 0 })
  const [result, setResult] = useState("")

  function changeMode(next: Mode) {
    state.current = next
    controls.current = { left: false, right: false, thrust: false }
    setMode(next)
  }

  function start() {
    if (state.current === "paused") { changeMode("playing"); return }
    if (state.current === "landed") { currentLevel.current++; setLevel(currentLevel.current) }
    rocket.current = newAttempt(currentLevel.current)
    setHud({ fuel: 100, vertical: 0, horizontal: 0, coins: 0 })
    setResult("")
    changeMode("playing")
  }

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d")
    if (!ctx) return
    try { record.current = Number(localStorage.getItem("arcade-lander-best") || 0); setBest(record.current) } catch { /* optional storage */ }
    const map: Record<string, Control> = { a: "left", arrowleft: "left", d: "right", arrowright: "right", w: "thrust", arrowup: "thrust", " ": "thrust" }
    function key(event: KeyboardEvent, pressed: boolean) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      const control = map[event.key.toLowerCase()]
      if (state.current === "playing" && control) { event.preventDefault(); controls.current[control] = pressed }
      if (pressed && !event.repeat && event.key.toLowerCase() === "p" && (state.current === "playing" || state.current === "paused")) changeMode(state.current === "playing" ? "paused" : "playing")
    }
    const down = (event: KeyboardEvent) => key(event, true)
    const up = (event: KeyboardEvent) => key(event, false)
    const pause = () => { if (state.current === "playing") changeMode("paused") }
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    window.addEventListener("blur", pause)

    let frameId = 0, last = 0, accumulator = 0, lastReport = 0
    function update() {
      const r = rocket.current
      const input = controls.current
      const turn = Number(input.right) - Number(input.left)
      r.angle += turn * .025
      r.angle = Math.atan2(Math.sin(r.angle), Math.cos(r.angle))
      r.vy += .025
      if (input.thrust && r.fuel > 0) {
        r.vy -= Math.cos(r.angle) * .065
        r.vx += Math.sin(r.angle) * .065
        r.fuel = Math.max(0, r.fuel - .075)
      }
      r.vx *= .995
      r.vy = Math.max(-1.7, Math.min(2.5, r.vy))
      r.x += r.vx
      r.y += r.vy
      if (r.x < 20 || r.x > WIDTH - 20) { r.x = Math.max(20, Math.min(WIDTH - 20, r.x)); r.vx = 0 }
      if (r.y < 40) { r.y = 40; r.vy = 0 }
      r.pickups = r.pickups.filter(coin => {
        if (!touchesRocket(r.x, r.y, r.angle, coin.x, coin.y, 13)) return true
        r.coins++
        return false
      })

      if (r.y >= LANDING_Y) {
        r.y = LANDING_Y
        const onPad = Math.abs(r.x - r.pad) < r.padWidth / 2 - 13
        const safeSpeed = Math.abs(r.vy) <= .7 && Math.abs(r.vx) <= .5 && Math.abs(r.angle) < .4
        if (onPad && safeSpeed) {
          totalScore.current += 1000 + Math.round(r.fuel * 10) + r.coins * 100
          setScore(totalScore.current)
          record.current = Math.max(record.current, totalScore.current)
          setBest(record.current)
          try { localStorage.setItem("arcade-lander-best", String(record.current)) } catch { /* optional storage */ }
          setResult(`Successful landing! ${r.coins} Purdue coins collected. Ready for the next level?`)
          changeMode("landed")
        } else {
          setResult(!onPad ? "You missed the landing platform." : Math.abs(r.angle) >= .4 ? "Keep PIXEL-1 upright for touchdown." : "Too fast. Apply thrust earlier to slow down.")
          changeMode("crashed")
        }
        setHud({ fuel: Math.round(r.fuel), vertical: Math.abs(r.vy) * 10, horizontal: Math.abs(r.vx) * 10, coins: r.coins })
      }
    }

    function frame(time: number) {
      if (!ctx) return
      accumulator += Math.min(time - (last || time), 60)
      last = time
      while (accumulator >= 1000 / 60) { if (state.current === "playing") update(); accumulator -= 1000 / 60 }
      const r = rocket.current
      if (time - lastReport > 100 && state.current === "playing") { lastReport = time; setHud({ fuel: Math.round(r.fuel), vertical: Math.abs(r.vy) * 10, horizontal: Math.abs(r.vx) * 10, coins: r.coins }) }
      const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT)
      sky.addColorStop(0, "#081326"); sky.addColorStop(1, "#294564")
      ctx.fillStyle = sky; ctx.fillRect(0, 0, WIDTH, HEIGHT)
      ctx.fillStyle = "#c4d5e7"
      for (let i = 0; i < 75; i++) { ctx.fillRect((i * 137) % WIDTH, 12 + (i * 83) % 342, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1) }
      ctx.fillStyle = "#303f50"; ctx.fillRect(0, GROUND, WIDTH, HEIGHT - GROUND)
      ctx.fillStyle = "#6ee7b7"; ctx.fillRect(r.pad - r.padWidth / 2, GROUND - 4, r.padWidth, 4)
      ctx.fillStyle = "#758492"; ctx.fillRect(r.pad - r.padWidth / 2, GROUND, r.padWidth, 9)
      ctx.setLineDash([4, 7]); ctx.strokeStyle = "#6ee7b755"; ctx.beginPath(); ctx.moveTo(r.pad, 110); ctx.lineTo(r.pad, GROUND - 4); ctx.stroke(); ctx.setLineDash([])
      r.pickups.forEach(coin => drawPurdueCoin(ctx, coin.x, coin.y))
      drawPixelRocket(ctx, r.x, r.y, r.angle, state.current === "playing" && controls.current.thrust && r.fuel > 0)
      frameId = requestAnimationFrame(frame)
    }
    frameId = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(frameId); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", pause) }
  }, [])

  const title = { ready: "Ready to land?", playing: "", paused: "Paused", landed: "Mission accomplished", crashed: "Landing failed" }[mode]
  const action = { ready: "Start game", playing: "", paused: "Resume", landed: "Next level", crashed: "Try again" }[mode]
  return <><div className="overflow-hidden rounded-3xl border border-white/10 bg-lab-canvas p-4 text-white sm:p-6">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs sm:text-sm"><span>Level {level}</span><span>Fuel {hud.fuel}%</span><span className={hud.vertical > 7 ? "text-red-300" : "text-emerald-300"}>Vertical {hud.vertical.toFixed(1)} m/s</span><span>Horizontal {hud.horizontal.toFixed(1)} m/s</span><span className="text-purdue-gold">P coins {hud.coins}</span><span>Score {score}</span><span className="text-purdue-gold">Best {best}</span></div>
    <div className="relative overflow-hidden rounded-xl"><canvas ref={canvas} width={WIDTH} height={HEIGHT} className="block h-auto w-full" aria-label="Rocket Lander game" />{mode !== "playing" && <div className="absolute inset-0 grid place-items-center bg-black/65 p-4 text-center"><div><h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2><p className="mt-2 max-w-md text-sm text-white/75 sm:text-base">{result || "Guide PIXEL-1 onto the green landing platform."}</p><button onClick={start} type="button" className="mt-5 rounded-full bg-purdue-gold px-6 py-3 font-semibold text-black">{action}</button></div></div>}</div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2">{([["left", "←"], ["thrust", "Thrust"], ["right", "→"]] as const).map(([control, label]) => <button key={control} type="button" disabled={mode !== "playing"} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); controls.current[control] = true }} onPointerUp={() => { controls.current[control] = false }} onPointerCancel={() => { controls.current[control] = false }} onLostPointerCapture={() => { controls.current[control] = false }} className="touch-none rounded-lg border border-white/25 px-4 py-3 font-semibold disabled:opacity-40 active:bg-purdue-gold active:text-black">{label}</button>)}</div><button type="button" disabled={mode !== "playing"} onClick={() => changeMode("paused")} className="text-sm underline disabled:opacity-40">Pause</button></div>
    <p className="mt-4 text-sm leading-relaxed text-white/65">A / D or arrow keys to rotate, Space or ↑ for thrust, P to pause. Manually align the rocket upright and land below 7 m/s vertically and 5 m/s horizontally. Each Purdue P collected earns 100 bonus points after a safe landing.</p>
  </div><GameLeaderboard game="rocket-lander" score={mode === "landed" || mode === "crashed" ? score : null} unit="pts" /></>
}
