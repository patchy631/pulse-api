# Pulse API

A team activity feed API for internal developer tools. Track commits, reviews, deploys, and other team activities in one place.

## Setup

```bash
cp .env.example .env
npm install
mkdir -p data
npm run dev
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Get token
- `GET /api/auth/me` - Current user

### Teams
- `GET /api/teams` - List teams
- `GET /api/teams/:id` - Get team with members
- `POST /api/teams` - Create team
- `POST /api/teams/:id/join` - Join team

### Activities
- `GET /api/activities` - Team activity feed (paginated)
- `GET /api/activities/stats` - Team activity stats
- `GET /api/activities/user/:userId` - User activity feed
- `POST /api/activities` - Log activity

## Tech Stack

- **Runtime:** Node.js 20
- **Framework:** Express.js
- **Database:** SQLite (via better-sqlite3)
- **Validation:** Zod
- **Auth:** JWT + bcryptjs
- **Security:** Helmet
- **Testing:** Jest + Supertest
