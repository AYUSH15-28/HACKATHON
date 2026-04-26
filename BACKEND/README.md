# SkillSetProMax – Backend API

Express 5 + TypeScript REST API for the SkillSetProMax Gamified LMS.

## Quick Start

```bash
cd BACKEND
npm install
cp .env.example .env      # tweak PORT / secrets if needed
npm run dev               # starts on http://localhost:4000
```

## Demo credentials

| Field    | Value                          |
|----------|-------------------------------|
| Email    | demo@skillsetpromax.com       |
| Password | password123                   |

## Auth flow

```
POST /api/auth/register   { name, email, password }
POST /api/auth/login      { email, password }
  → { accessToken, refreshToken, user }

Authorization: Bearer <accessToken>   # on protected routes
POST /api/auth/refresh    { refreshToken }
POST /api/auth/logout
GET  /api/auth/me
```

## API Routes

| Prefix                  | Description                        |
|-------------------------|------------------------------------|
| `GET  /api/healthz`     | Health check                       |
| `/api/auth/*`           | Register, login, refresh, me       |
| `/api/users/*`          | Profile, stats, leaderboard        |
| `/api/courses/*`        | List, enroll, progress, chapters   |
| `/api/quizzes/*`        | Get quiz, submit answers, results  |
| `/api/quests/*`         | List, accept, progress, complete   |
| `/api/jobs/*`           | Listings, apply, applications      |
| `/api/achievements/*`   | All achievements, user badges      |
| `/api/marketplace/*`    | Items, purchase, inventory         |
| `/api/analytics/*`      | Personal stats, leaderboard, trends|
| `/api/certificates/*`   | User certs, verify by code         |
| `/api/study-groups/*`   | Create, join, leave groups         |
| `/api/duels/*`          | Challenge, accept, submit score    |

## Env vars

```
PORT=4000
JWT_SECRET=...
JWT_REFRESH_SECRET=...
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

## Data persistence

Uses an **in-memory store** seeded at startup with 6 courses, 4 quizzes, 7 quests, 6 jobs, 10 achievements, and 8 marketplace items. Data resets on server restart — swap `src/store/index.ts` for Drizzle/PostgreSQL to persist.

## Scripts

```bash
npm run dev    # tsx watch (hot reload)
npm run build  # tsc → dist/
npm start      # node dist/index.js
```
