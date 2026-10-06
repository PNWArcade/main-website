# ARCADE PNW

Public site for Purdue Northwest ARCADE, the rocketry chapter. Live at [arcadepnw.com](https://arcadepnw.com).

![NASA Student Launch section](docs/media/nasa.jpg)

The public pages are home, projects, team, events, contact, and join. The home page is built around three lines of work: NASA Student Launch, rocket design (propulsion, CAD, structures, flight dynamics), and student-led teams. Officers use a dashboard for projects, sponsors, members, teams, inquiries, and invites.

When the screenshot above was taken, the projects list and the upcoming-events list were empty. The NASA section and the Hanson sponsor block were not.

## Architecture

```mermaid
flowchart LR
  visitor[Public pages]
  officer[Officer dashboard]
  next[Next.js App Router]
  supa[(Supabase)]
  events[pnw-events]
  notify["/api/pnw-events/notify"]
  pnw[PNW events API]
  discord[Discord]
  visitor --> next
  officer --> next
  next --> supa
  next --> events
  events --> pnw
  notify --> pnw
  notify --> discord
```

Same shape as the ASME site, because the two sites share a stack. Next.js 16 App Router and React 19. Supabase holds sponsors and published projects. TanStack Query caches client reads. The home loader asks Supabase for sponsors and published projects, and asks `fetchPnwEvents` for three upcoming university events. A failure there becomes an empty list instead of taking down the page.

`/api/pnw-events/notify` can post a new event to Discord. The webhook is `DISCORD_WEBHOOK_URL`. `supabaseCron.txt` is the same sample schedule as ASME: a weekly job and a job every six hours, both with placeholder URLs.

The hero cycles two lines: `IGNITE. ASCEND. TRANSCEND.` and `PROPEL. PIONEER. PREVAIL.`

## Setup

Copy `envExample.txt` to `.env.local` and fill in the Supabase URL and keys, the reCAPTCHA keys, `PNW_BASE_URL`, and `DISCORD_WEBHOOK_URL`.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## License

Club project. There is no open-source license file. All rights reserved.
