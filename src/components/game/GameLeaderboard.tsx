"use client"

import { useCallback, useEffect, useState } from "react"
import { RefreshCw, Trophy } from "lucide-react"
import { type GameId, type LeaderboardEntry, submissionSchema } from "@/lib/leaderboard"

const NAME_KEY = "arcade-leaderboard-nickname"

export default function GameLeaderboard({ game, score, unit }: { game: GameId; score: number | null; unit: string }) {
  const [name, setName] = useState("")
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [available, setAvailable] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [submittedScore, setSubmittedScore] = useState<number | null>(null)
  const endpoint = `/api/leaderboard/${game}`

  const loadScores = useCallback(async () => {
    setLoading(true)
    try {
      const result = await fetch(endpoint, { cache: "no-store" })
      if (!result.ok) throw new Error("unavailable")
      const data = await result.json() as { entries: LeaderboardEntry[] }
      setEntries(data.entries)
      setAvailable(true)
    } catch {
      setAvailable(false)
    } finally { setLoading(false) }
  }, [endpoint])

  useEffect(() => {
    try { setName(localStorage.getItem(NAME_KEY) ?? "") } catch { /* optional storage */ }
    void loadScores()
  }, [loadScores])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (score === null || submitting) return
    const parsed = submissionSchema.safeParse({ name, score })
    if (!parsed.success) { setMessage("Enter a nickname with 2–24 valid characters."); return }
    setSubmitting(true)
    setMessage("")
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) })
      const data = await response.json() as { entries?: LeaderboardEntry[]; error?: string }
      if (!response.ok || !data.entries) throw new Error(data.error || "Could not save your score.")
      setEntries(data.entries)
      setAvailable(true)
      setSubmittedScore(score)
      setMessage("Score saved! The leaderboard keeps your highest score.")
      try { localStorage.setItem(NAME_KEY, parsed.data.name) } catch { /* optional storage */ }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save your score. Try again.") }
    finally { setSubmitting(false) }
  }

  return <section className="mt-8 rounded-3xl border border-black/10 bg-background p-5 sm:p-7" aria-label="Global leaderboard">
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3"><Trophy className="h-7 w-7 text-purdue-aged" /><h2 className="text-2xl font-semibold">Global leaderboard</h2></div>
      <button type="button" aria-label="Refresh leaderboard" disabled={loading || submitting} onClick={loadScores} className="rounded-full border p-2.5 text-muted-foreground hover:bg-muted disabled:opacity-40"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></button>
    </div>
    <p className="mt-2 text-sm text-muted-foreground">Top 20 players · Highest score per nickname</p>
    <form onSubmit={submit} className="mt-6 rounded-2xl bg-muted p-4">
      <label htmlFor={`nickname-${game}`} className="mb-2 block text-sm font-semibold">Your public nickname</label>
      <div className="flex flex-wrap items-center gap-2">
        <input id={`nickname-${game}`} type="text" value={name} onChange={event => { setName(event.target.value); setSubmittedScore(null); setMessage("") }} maxLength={24} autoComplete="nickname" placeholder="e.g. BoilerRocket" className="min-w-0 flex-1 rounded-lg border border-black/10 bg-white px-3 py-2.5 text-sm" />
        <button type="submit" disabled={!available || score === null || score <= 0 || submittedScore === score || submitting} className="rounded-full bg-purdue-gold px-5 py-2.5 text-sm font-semibold text-purdue-black disabled:opacity-40">{submitting ? "Saving…" : "Submit score"}</button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{score !== null && score > 0 ? `Eligible score: ${score.toLocaleString()} ${unit}` : "Complete a flight to submit your score."}</p>
      {message && <p role="status" className="mt-3 text-sm text-foreground">{message}</p>}
    </form>
    <div className="mt-5" aria-live="polite">
      {loading ? <p className="py-6 text-center text-sm text-muted-foreground">Loading scores…</p> : !available ? <p className="py-6 text-center text-sm text-muted-foreground">The shared leaderboard is temporarily unavailable. You can still play and save your personal best on this device.</p> : !entries.length ? <p className="py-6 text-center text-sm text-muted-foreground">Be the first player to set a record!</p> : <table className="w-full text-sm"><thead className="border-b border-black/10 text-left text-xs uppercase tracking-wide text-muted-foreground"><tr><th scope="col" className="w-16 px-2 py-3">Rank</th><th scope="col" className="px-2 py-3">Player</th><th scope="col" className="px-2 py-3 text-right">Score</th></tr></thead><tbody>{entries.map((entry, index) => <tr key={entry.player_name} className="border-b border-black/5"><td className={`px-2 py-3 font-semibold ${index < 3 ? "text-purdue-aged" : "text-muted-foreground"}`}>#{index + 1}</td><td className="break-all px-2 py-3 font-medium">{entry.player_name}</td><td className="px-2 py-3 text-right font-mono">{entry.score.toLocaleString()} {unit}</td></tr>)}</tbody></table>}
    </div>
  </section>
}
