import { z } from "zod"

export const gameIdSchema = z.enum(["canyon-flight", "rocket-lander"])
export type GameId = z.infer<typeof gameIdSchema>

export const submissionSchema = z.object({
  name: z.string().trim().min(2).max(24).regex(/^[\p{L}\p{N} ._'-]+$/u, "Use letters, numbers, spaces, periods, hyphens or underscores."),
  score: z.number().int().min(1).max(1000000),
})

export type LeaderboardEntry = { player_name: string; score: number; achieved_at: string }
