import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { gameIdSchema, submissionSchema } from "@/lib/leaderboard"

type Context = { params: Promise<{ game: string }> }

const noCache = { "Cache-Control": "no-store" }
const unavailable = () => NextResponse.json({ error: "Shared leaderboard is temporarily unavailable." }, { status: 503, headers: noCache })

async function getScores(game: string) {
  const { data, error } = await createAdminClient().from("game_leaderboard")
    .select("player_name, score, achieved_at")
    .eq("game", game)
    .order("score", { ascending: false })
    .order("achieved_at", { ascending: true })
    .order("player_key", { ascending: true })
    .limit(20)
  return error ? unavailable() : NextResponse.json({ entries: data }, { headers: noCache })
}

export async function GET(_request: Request, context: Context) {
  const game = gameIdSchema.safeParse((await context.params).game)
  if (!game.success) return NextResponse.json({ error: "Unknown game." }, { status: 404 })
  try { return await getScores(game.data) } catch { return unavailable() }
}

export async function POST(request: Request, context: Context) {
  const game = gameIdSchema.safeParse((await context.params).game)
  if (!game.success) return NextResponse.json({ error: "Unknown game." }, { status: 404 })
  if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ error: "Invalid request." }, { status: 400 })

  let body: unknown
  try { body = await request.json() } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }) }
  const parsed = submissionSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid nickname (2–24 characters) and a positive score." }, { status: 400 })

  const name = parsed.data.name.replace(/\s+/g, " ")
  try {
    const { error } = await createAdminClient().rpc("submit_game_score", {
      p_game: game.data, p_player_name: name, p_score: parsed.data.score,
    })
    if (error) return unavailable()
    return await getScores(game.data)
  } catch { return unavailable() }
}
