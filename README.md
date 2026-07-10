# MergeShip

A gamified open source contribution platform. Contributors get issues matched to their skill level and earn XP for real work. Maintainers get a triage dashboard that tells them which issues and contributors deserve attention first.

**Live demo:** https://merge-ship.vercel.app

Built during a hackathon with Next.js, React, Appwrite and the GitHub API.

## Why

Open source has a matching problem on both sides.

- New contributors do not know where to start. They pick issues that are too hard, open PRs that get ignored, and give up.
- Maintainers are buried in low-quality PRs and spend their time on triage instead of building.

MergeShip sits on top of GitHub and adds a reputation layer. Contributors prove themselves on easy issues before harder ones unlock, so by the time a PR reaches a maintainer there is a track record behind it.

## Features

### For contributors

- **Skill-based levels.** Your GitHub history is analysed at sign-up and you are placed at a level from L0 to L3. Each level unlocks a harder tier of issues.
- **Issue explorer.** Pulls live issues from repositories in your own GitHub network and sorts them into Easy, Medium and Hard using an LLM, with a label-based fallback.
- **XP, streaks and badges.** Progress is calculated from real GitHub activity, plus a contribution heatmap.
- **Leaderboard.** Ranks real MergeShip users by XP, for this month or all time.
- **Portfolio.** A shareable summary of your stats and skills.
- **Mentorship and messaging.** Higher-level contributors review PRs from lower levels before a maintainer sees them.

### For maintainers

- **Command center.** One view of urgent issues, stale issues and open PRs across your repositories.
- **Triage queue.** Issues grouped and prioritised, with one-click categorisation.
- **Analytics.** Charts for PR velocity, repository health and team load.
- **Onboarding wizard.** A five-step setup flow for choosing an organisation and repositories.

### Level system

| Level | Name | Unlocks |
| --- | --- | --- |
| L0 | Newcomer | Foundational course only |
| L1 | Beginner | Easy issues |
| L2 | Intermediate | Easy and Medium issues |
| L3 | Expert | All issues, plus mentoring |

The rules live in [`lib/levels.js`](lib/levels.js).

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18 |
| Styling | Tailwind CSS, shadcn/ui, Framer Motion, Lucide icons |
| Auth and database | Appwrite (GitHub OAuth, user stats collection) |
| Data | GitHub REST API |
| AI | Groq (`llama-3.1-8b-instant`) for issue difficulty classification |
| Charts | Recharts |
| Hosting | Vercel |

Data fetching runs through Next.js Server Actions, so API keys stay on the server.

## Getting started

### Prerequisites

- Node.js 20 or newer
- An [Appwrite Cloud](https://cloud.appwrite.io) project
- A [Groq](https://console.groq.com) API key
- A GitHub OAuth app, connected to Appwrite

### Install

```bash
git clone https://github.com/nextgendev2029/MergeShip.git
cd MergeShip
yarn install
```

### Configure

```bash
cp .env.example .env
```

Then fill in `.env`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_APPWRITE_ENDPOINT` | Yes | Appwrite API endpoint |
| `NEXT_PUBLIC_APPWRITE_PROJECT_ID` | Yes | Appwrite project ID |
| `APPWRITE_API_KEY` | Yes | Server-side Appwrite key |
| `GROQ_API_KEY` | Yes | Issue classification |
| `NEXT_PUBLIC_BASE_URL` | Yes | App URL, for example `http://localhost:3000` |
| `MONGO_URL`, `DB_NAME` | No | Only used by the sample `/api` route |

### Set up Appwrite

1. Create a database and a `user_stats` collection with these attributes:

   | Attribute | Type |
   | --- | --- |
   | `githubHandle` | string, required, indexed |
   | `statsJson` | string, size 16000 |
   | `heatmapJson` | string, size 16000 |
   | `lastSync` | integer |

2. In the Appwrite console, open Auth, then Settings, and enable the GitHub OAuth provider with your OAuth app credentials.
3. Set the success URL to `<your-url>/onboarding` and the failure URL to `<your-url>/?auth=failed`.

### Run

```bash
yarn dev
```

Open http://localhost:3000.

### Try it without signing in

Demo mode loads any public GitHub profile and skips OAuth:

```
/onboarding?demo=gaearon&role=contributor
/onboarding?demo=gaearon&role=maintainer
/dashboard?demo=gaearon
```

To check your Appwrite connection:

```bash
node scripts/test-appwrite.js
```

## Project structure

```
app/
  page.js                  Landing page
  layout.js                Root layout and fonts
  globals.css              Theme tokens and shared classes
  onboarding/              Role selection, profile analysis, maintainer wizard
  (contributor)/           Dashboard, issues, achievements, leaderboard,
                           mentorship, portfolio, community, messages, settings
  (maintainer)/maintainer/ Command center, triage, analytics
  api/                     Sample API route
components/
  layout/                  Sidebar and top bar
  dashboard/               Contributor and maintainer widgets
  auth/                    Sign-in status
  ui/                      shadcn/ui primitives
lib/
  appwrite.js              Browser Appwrite client
  appwrite-server.js       Server Appwrite client
  levels.js                Level rules and XP thresholds
data/
  achievements.js          Badge definitions
scripts/
  test-appwrite.js         Appwrite connection check
```

Each route keeps its server actions in an `actions.js` file next to the page.

## Design

Dark theme with warm neutral surfaces and a single accent colour.

| Token | Value | Used for |
| --- | --- | --- |
| Background | `#0E0E0D` | Page |
| Surface | `#191917` | Cards |
| Text | `#EDEBE4` | Primary text |
| Accent | `#F0883E` | Contributor mode, primary actions |
| Teal | `#5FB3A1` | Maintainer mode |
| Green, yellow, red | `#56D364`, `#E3B341`, `#F85149` | Easy, Medium, Hard |

Headings use Outfit and body text uses Inter. Tokens are defined at the top of [`app/globals.css`](app/globals.css).

## Known limitations

This started as a hackathon project, so some parts are further along than others.

- GitHub requests are unauthenticated, which limits the app to 60 requests per hour per IP. Results are cached for five minutes to soften this.
- The community, mentorship and messaging pages use sample data in places.
- The landing page statistics are placeholders.
- There are no automated tests yet.

## Contributing

Issues and pull requests are welcome. Fork the repository, create a branch, and open a PR describing what you changed and why.
