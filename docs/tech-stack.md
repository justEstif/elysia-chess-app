**Tech Stack for Chess App**

**Backend**

- Bun runtime
- Hono
- chess.js for move validation and game logic
- SQLite + Drizzle
- WebSocket support via Hono (native)

**Frontend**

- JSX/HTML templates rendered by Hono (server-side templates)
- HTMX for non-real-time interactions (game creation, matchmaking, past games)
- HTMX WebSocket extension for real-time board updates
- TailwindCSS + DaisyUI for styling
- Vanilla JavaScript for client-side board rendering (or a lightweight library if needed)

**Real-time Communication**

- WebSockets via Hono
- JSON message protocol for moves: `{type: "move", from: "e2", to: "e4", gameId: "..."}`

**Deployment**

- Deploy Hono app to a simple server (Railway, Render, Fly.io, or self-hosted)
- SQLite can be embedded or use managed Postgres

**Development**

- Bun for package management and running the server
- Hot reload during development

Pretty lean stack. No complex frameworks, no frontend build tooling unless you want it. Everything talks over HTTP/WebSocket, chess.js handles all the rules, database stores history.

Sound good, or want to swap anything out?
