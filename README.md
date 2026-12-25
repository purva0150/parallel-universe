# THE PARALLEL — two-player co-op puzzle prototype

A small, deployable browser game prototype. Player A sees the living city and controls three relays. Player B sees the ruined city and receives the clue that explains how the relays should be activated. Players communicate using the built-in live chat. The gate opens when all three relays are powered.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
From this folder:

```bash
npm install
npm run dev
```

Open the Vite URL (usually http://localhost:5173) in two separate browser windows. In the first, create a world. In the second, join using the room code. Start the game when both players are present.

## Deploy for two different devices
The frontend and realtime server are separate services. Deploy the `server` folder as a Node web service (Render, Railway, Fly.io, etc.) and the `client` folder as a static site (Vercel, Netlify, etc.). The server must support WebSockets and set `PORT` from the host environment.

For the frontend deployment, set the environment variable:

`VITE_SERVER_URL=https://YOUR-PUBLIC-SERVER-URL`

Then build the client with `npm run build` from the repository root. Configure the static host to publish `client/dist` (or use the host's Vite preset with the client as its root). Configure the server service to use `server` as its root directory and run `npm install && npm start`.

Both players visit the same public frontend URL from their own devices, then use the room code to connect. Keep the backend running while playing.

## Low-credit builder prompt
Use the prompt in `BUILD_PROMPT.md` if you want an AI coding tool to extend or recreate this project. It explicitly asks the builder to avoid paid APIs, paid assets, subscriptions, and unnecessary token-heavy architecture.

## Current prototype scope
- Two-player rooms with five-character invite codes
- Separate Sun and Ash roles with asymmetric information
- Realtime room state and chat over Socket.IO
- Three cooperative relay switches and gate completion state
- Responsive UI and CSS-built environments (no paid images or asset packs)

This is a prototype foundation, not a finished commercial game. Room state is held in server memory and resets if the server restarts. Add persistence, reconnection handling, rate limits, and more puzzle chapters before a public production launch.
