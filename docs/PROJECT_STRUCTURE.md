# Chess App Project Structure

Generated based on Bun's fullstack dev server patterns and Elysia best practices.

## Overview

This project uses Bun's fullstack development server with:

- **Backend**: Elysia framework with WebSocket support
- **Frontend**: React with TanStack Query for state management
- **Database**: SQLite with Drizzle ORM
- **Bundling**: Bun's built-in bundler (no separate bundler needed)

## Directory Structure

```
elysia-chess-app/
│
├── src/                                 # Backend server code
│   ├── index.ts                        # Main Elysia server entry point
│   │
│   ├── routes/                         # API route handlers (modularized)
│   │   ├── auth.ts                    # Authentication endpoints
│   │   │   ├── POST /auth/register
│   │   │   └── POST /auth/login
│   │   ├── games.ts                   # Game management endpoints
│   │   │   ├── GET /games
│   │   │   ├── POST /games
│   │   │   └── GET /games/:id
│   │   ├── moves.ts                   # Move handling endpoints
│   │   │   └── POST /games/:id/moves
│   │   └── users.ts                   # User profile endpoints
│   │       ├── GET /users/:id
│   │       └── GET /leaderboard
│   │
│   ├── services/                       # Business logic layer
│   │   ├── chess-engine.ts            # Chess validation (chess.js wrapper)
│   │   ├── game-manager.ts            # Game state & lifecycle
│   │   └── elo-calculator.ts          # ELO rating calculations
│   │
│   ├── websocket/                      # Real-time game updates
│   │   ├── index.ts                   # WebSocket server setup
│   │   └── handlers.ts                # Event handlers (move broadcast, etc)
│   │
│   └── db/                             # Database layer
│       ├── schema.ts                  # Drizzle schema definitions
│       ├── client.ts                  # SQLite connection & queries
│       └── migrations/                # Auto-generated migrations
│
├── public/                             # Frontend code (served as static + HTML entrypoints)
│   │
│   ├── index.html                     # Dashboard entry point
│   ├── index.tsx                      # Dashboard: lobby, active games list
│   │
│   ├── game/                          # Game page route
│   │   ├── index.html                 # Game page entry point
│   │   └── index.tsx                  # Live chess board
│   │
│   ├── history/                       # Game history page route
│   │   ├── index.html                 # History entry point
│   │   └── index.tsx                  # Past games viewer
│   │
│   ├── profile/                       # User profile page route
│   │   ├── index.html                 # Profile entry point
│   │   └── index.tsx                  # User stats, rating graph
│   │
│   ├── layouts/                       # Shared layout components
│   │   ├── index.tsx                  # Base layout (QueryClient provider)
│   │   └── GameLayout.tsx             # Optional: game-specific layout
│   │
│   ├── components/                    # Reusable React components
│   │   ├── chess/                     # Chess-specific components
│   │   │   ├── ChessBoard.tsx         # 8x8 interactive board
│   │   │   ├── Square.tsx             # Individual square
│   │   │   ├── Piece.tsx              # Chess piece
│   │   │   └── MoveHistory.tsx        # Move list display
│   │   │
│   │   ├── game/                      # Game UI components
│   │   │   ├── GameControls.tsx       # Resign, draw, takeback buttons
│   │   │   ├── PlayerCard.tsx         # Player info + rating
│   │   │   ├── Timer.tsx              # Chess clock
│   │   │   └── GameStatus.tsx         # Check, mate, draw messages
│   │   │
│   │   └── ui/                        # General UI components
│   │       ├── Leaderboard.tsx        # Rankings table
│   │       ├── GameList.tsx           # Games list
│   │       └── UserCard.tsx           # User profile card
│   │
│   ├── hooks/                         # Custom React hooks
│   │   ├── useWebSocket.ts            # WebSocket connection management
│   │   ├── useGameState.ts            # Game state management
│   │   └── useTimer.ts                # Chess clock logic
│   │
│   ├── libs/                          # Utility libraries & clients
│   │   ├── api.ts                     # Eden Treaty API client (existing)
│   │   ├── websocket.ts               # WebSocket connection manager
│   │   ├── chess-utils.ts             # Board helpers (FEN, PGN, etc)
│   │   └── types.ts                   # Shared frontend types
│   │
│   ├── images/                        # Static assets
│   │   └── pieces/                    # Chess piece images (optional)
│   │
│   ├── styles/                        # CSS files
│   │   └── global.css                 # Tailwind imports + custom styles
│   │
│   └── other/                         # (Existing example directory)
│
├── docs/                              # Documentation
│   ├── features.md                    # Feature requirements
│   ├── tech-stack.md                  # Technology decisions
│   └── PROJECT_STRUCTURE.md           # This file
│
├── drizzle.config.ts                  # Drizzle ORM configuration
├── bunfig.toml                        # Bun configuration (Tailwind plugin)
├── tsconfig.json                      # TypeScript config (path aliases)
├── package.json                       # Dependencies
└── .env                               # Environment variables (not in git)
```

## How Pages Work in Bun/Elysia

### HTML as Entrypoints

Each page has two files:

- `index.html` - Static HTML with script reference
- `index.tsx` - React component (imported by HTML)

**Example: Dashboard page**

`public/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
	<head>
		<meta charset="UTF-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<title>Chess - Dashboard</title>
		<link rel="stylesheet" href="../styles/global.css" />
	</head>
	<body>
		<div id="root"></div>
		<script type="module" src="./index.tsx"></script>
	</body>
</html>
```

`public/index.tsx`:

```typescript
import { createRoot } from 'react-dom/client'
import BaseLayout from './layouts'
import Dashboard from './Dashboard'

const root = createRoot(document.getElementById('root')!)
root.render(
  <BaseLayout>
    <Dashboard />
  </BaseLayout>
)
```

### Routing

When Elysia serves `/`, it looks for `public/index.html`
When Elysia serves `/game`, it looks for `public/game/index.html`

The static plugin handles this automatically:

```typescript
// src/index.ts
import { Elysia } from 'elysia'
import { staticPlugin } from '@elysiajs/static'

new Elysia().use(staticPlugin({ prefix: '/' })).listen(3000)
```

## Data Flow

### 1. Page Load

```
User visits /game
  ↓
Bun serves public/game/index.html
  ↓
Browser loads <script type="module" src="./index.tsx">
  ↓
React mounts, initializes TanStack Query
  ↓
useQuery fetches game data via Eden Treaty
  ↓
ChessBoard renders with fetched game state
```

### 2. User Makes Move

```
Click square → ChessBoard.tsx
  ↓
Validate move with chess.js locally
  ↓
POST /games/:id/moves via Eden Treaty
  ↓
Server validates with chess-engine.ts
  ↓
Server broadcasts via WebSocket
  ↓
useWebSocket hook receives update
  ↓
Query cache invalidated → UI re-renders
```

### 3. Real-Time Updates

```
Opponent makes move
  ↓
Server broadcasts via WebSocket
  ↓
useWebSocket hook receives message
  ↓
Trigger query refetch or optimistic update
  ↓
UI updates automatically
```

## Type Safety

### Eden Treaty (API Client)

Backend types automatically available on frontend:

```typescript
// src/index.ts (backend)
export const app = new Elysia().post('/games/:id/moves', ({ params, body }) => {
	return { success: true, move: body }
})

// public/libs/api.ts (frontend)
import type { app } from '@server'
const client = edenTreaty<typeof app>('http://localhost:3000')

// client.games[id].moves.post() - fully typed!
```

### Drizzle ORM

Database queries are type-safe:

```typescript
// src/db/schema.ts
export const games = sqliteTable('games', {
	id: text('id').primaryKey(),
	whiteId: text('white_id').notNull(),
	blackId: text('black_id').notNull(),
	status: text('status', { enum: ['pending', 'active', 'completed'] })
	// ...
})

// src/db/client.ts
export const db = new Database()
export const queries = {
	async getGame(id: string) {
		return db.select().from(games).where(eq(games.id, id))
		// Return type is fully inferred!
	}
}
```

## Development Workflow

### Start Dev Server

```bash
bun run dev
```

- Watches `src/index.ts` for changes
- Restarts server on backend changes
- Hot Module Reloading for frontend changes

### Frontend Changes

1. Edit `.tsx` file in `public/`
2. Save → Bun re-bundles
3. Browser auto-refreshes (HMR)

### Backend Changes

1. Edit `.ts` file in `src/`
2. Save → Dev server restarts
3. Client reconnects automatically

### Database Changes

1. Edit `src/db/schema.ts`
2. Run migration: `bun drizzle-kit generate:sqlite`
3. Push changes: `bun drizzle-kit push:sqlite`

## Adding New Pages

1. Create directory: `public/mypage/`
2. Create `index.html` with script reference
3. Create `index.tsx` with React component
4. Access at `/mypage`

**No need to update server configuration** - static plugin handles it automatically!

## File Size & Performance

With Bun's fullstack bundler:

- HTML entrypoints are lightweight
- Each page bundles only its dependencies
- Shared libraries (`react`, `react-query`) are shared across pages
- Assets get content-addressable hashes: `/ChessBoard-abc123.js`
- Development: Full source maps, no minification
- Production: Minified, optimized, single binary

## Next Steps

1. Implement database schema (`src/db/schema.ts`)
2. Create game routes (`src/routes/games.ts`)
3. Build ChessBoard component (`public/components/chess/ChessBoard.tsx`)
4. Set up WebSocket handlers for real-time updates
5. Create dashboard and other pages
