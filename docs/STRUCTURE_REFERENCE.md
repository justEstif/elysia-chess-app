# Quick Structure Reference

## Visual Directory Tree

```
elysia-chess-app/
│
├── 📁 src/ ─────────────────────────────── BACKEND
│   ├── 🖥️  index.ts                        Main Elysia server
│   ├── 📁 routes/                         API endpoints
│   │   ├── auth.ts                       Register, login
│   │   ├── games.ts                      Create, list, get games
│   │   ├── moves.ts                      POST moves
│   │   └── users.ts                      Get profile, leaderboard
│   ├── 📁 services/                      Business logic
│   │   ├── chess-engine.ts               Move validation
│   │   ├── game-manager.ts               Game lifecycle
│   │   └── elo-calculator.ts             Rating math
│   ├── 📁 websocket/                     Real-time updates
│   │   ├── index.ts                      Setup
│   │   └── handlers.ts                   Event handlers
│   └── 📁 db/                            Database
│       ├── schema.ts                     Table definitions
│       ├── client.ts                     Queries
│       └── migrations/                   Auto-generated
│
├── 📁 public/ ───────────────────────────── FRONTEND
│   ├── 📄 index.html + index.tsx         DASHBOARD (/)
│   ├── 📄 game/index.html + index.tsx    GAME PAGE (/game)
│   ├── 📄 history/index.html + ...       HISTORY (/history)
│   ├── 📄 profile/index.html + ...       PROFILE (/profile)
│   │
│   ├── 📁 layouts/                       Shared containers
│   │   └── index.tsx                     Base layout + providers
│   │
│   ├── 📁 components/                    Reusable parts
│   │   ├── chess/                        Board, square, piece
│   │   ├── game/                         Timer, controls, status
│   │   └── ui/                           Lists, cards, tables
│   │
│   ├── 📁 hooks/                         Custom React hooks
│   │   ├── useWebSocket.ts               Real-time connection
│   │   ├── useGameState.ts               Game state
│   │   └── useTimer.ts                   Chess clock
│   │
│   ├── 📁 libs/                          Utilities
│   │   ├── api.ts                        API client
│   │   ├── websocket.ts                  WS helpers
│   │   ├── chess-utils.ts                Board helpers
│   │   └── types.ts                      Shared types
│   │
│   ├── 📁 styles/                        CSS files
│   │   └── global.css                    Tailwind + custom
│   │
│   └── 📁 images/                        Static assets
│
├── 📁 docs/
│   ├── PROJECT_STRUCTURE.md              Detailed guide (this)
│   ├── features.md                       Requirements
│   └── tech-stack.md                     Decisions
│
├── 🔧 Configuration Files
│   ├── drizzle.config.ts                 ORM config
│   ├── bunfig.toml                       Bun bundler
│   ├── tsconfig.json                     TypeScript + aliases
│   └── package.json                      Dependencies
│
└── 🔐 Runtime Files (git-ignored)
    └── .env                              Secrets, DB path
```

## Page Structure Pattern

**Every page follows this pattern:**

```
public/{page}/
├── index.html          ← Entry point (HTML)
└── index.tsx           ← Component (React)
```

| Route | Files | Purpose |
|-------|-------|---------|
| `/` | `public/index.html` + `index.tsx` | Dashboard/Lobby |
| `/game` | `public/game/index.html` + `index.tsx` | Live chess game |
| `/history` | `public/history/index.html` + `index.tsx` | Past games |
| `/profile` | `public/profile/index.html` + `index.tsx` | User stats |

## Component Organization

### `public/components/chess/`
- `ChessBoard.tsx` - 8x8 grid, drag-drop moves
- `Square.tsx` - Individual board square
- `Piece.tsx` - Chess piece SVG/Unicode
- `MoveHistory.tsx` - List of moves

### `public/components/game/`
- `GameControls.tsx` - Resign, draw, takeback buttons
- `PlayerCard.tsx` - Player name, rating, captured pieces
- `Timer.tsx` - Countdown clock for each side
- `GameStatus.tsx` - Check/mate/draw/stalemate messages

### `public/components/ui/`
- `Leaderboard.tsx` - Top 10 players table
- `GameList.tsx` - Active/past games list
- `UserCard.tsx` - Player profile card

## Backend API Structure

### Routes (`src/routes/`)

```typescript
// auth.ts
POST /auth/register  { username, password }
POST /auth/login     { username, password }

// games.ts
GET  /games
POST /games          { opponentId, timeControl }
GET  /games/:id

// moves.ts
POST /games/:id/moves  { from, to, promotion? }

// users.ts
GET  /users/:id
GET  /leaderboard
```

### Services (`src/services/`)

- **chess-engine.ts** - Validate moves, check/mate detection
- **game-manager.ts** - Create games, manage state, determine results
- **elo-calculator.ts** - Calculate rating changes

### Database (`src/db/`)

**Schema Tables:**
- `users` - Player accounts + ratings
- `games` - Game records + metadata
- `moves` - Move history (PGN)
- `leaderboard` - Cached ratings

## Type Safety Flow

```
src/index.ts (Elysia routes)
        ↓ exports 'app' type
Backend types defined
        ↓
tsconfig.json path alias (@server)
        ↓
public/libs/api.ts (Eden Treaty)
        ↓
import type { app } from '@server'
        ↓
Frontend has 100% type safety!
```

## Development Checklist

- [ ] Backend routes defined (`src/routes/*`)
- [ ] Database schema created (`src/db/schema.ts`)
- [ ] API client initialized (`public/libs/api.ts`)
- [ ] Base layout created (`public/layouts/index.tsx`)
- [ ] Dashboard page (`public/index.tsx`)
- [ ] Game page (`public/game/index.tsx`)
- [ ] ChessBoard component (`public/components/chess/ChessBoard.tsx`)
- [ ] WebSocket setup (`src/websocket/index.ts`)
- [ ] Custom hooks (`public/hooks/*.ts`)

## Key Files to Edit First

1. **`src/db/schema.ts`** - Define database tables
2. **`src/index.ts`** - Add routes, WebSocket, database setup
3. **`public/layouts/index.tsx`** - Add QueryClient provider
4. **`public/index.tsx`** - Build dashboard
5. **`public/game/index.tsx`** - Build game page
6. **`public/components/chess/ChessBoard.tsx`** - Build board component

## Path Aliases

In `tsconfig.json`:
- `@public/*` → `public/*` (frontend imports)
- `@server` → Server types from `src/index.ts`

**Example imports:**
```typescript
// Frontend
import { api } from '@public/libs/api'
import ChessBoard from '@public/components/chess/ChessBoard'

// Server types
import type { app } from '@server'
```

## File Size Goals

| Part | Target | Note |
|------|--------|------|
| Dashboard JS | < 50KB | React + Query |
| Game Page JS | < 100KB | Board + WebSocket |
| API bundle | Shared | Across all pages |
| Initial load | < 200KB | All JS bundles |

Bun's bundler handles code splitting automatically!

---

**Last Updated**: 2025-10-29
**Structure Type**: Fullstack Bun + Elysia + React
