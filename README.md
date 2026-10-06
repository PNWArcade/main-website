# ARCADE PNW

Public site for Purdue Northwest ARCADE, the rocketry chapter. Live at [arcadepnw.com](https://arcadepnw.com).

![NASA Student Launch section](docs/media/nasa.jpg)

The public pages are home, projects, team, events, contact, and join. The home page describes NASA Student Launch, rocket design work, and student-led teams. Officers use the same style of dashboard as the ASME site: projects, sponsors, members, teams, inquiries, and invites.

When this screenshot was taken, the projects list and the upcoming-events list were empty. The NASA section and the sponsor block were not.

## Architecture

Next.js (App Router) and React. Supabase stores sponsors, published projects, and the team. TanStack Query is the client cache.

`src/lib/pnw-events.ts` reads the university events list. `src/app/api/pnw-events/notify/route.ts` can post new events to Discord. The webhook is `DISCORD_WEBHOOK_URL`. `supabaseCron.txt` is a sample schedule with placeholder URLs.

## Setup

Copy `envExample.txt` to `.env.local` and fill in the Supabase URL and keys, the reCAPTCHA keys, `PNW_BASE_URL`, and `DISCORD_WEBHOOK_URL`.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## License

Club project. There is no open-source license file. All rights reserved.
