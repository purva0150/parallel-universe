# Copy/paste build prompt — THE PARALLEL

Build a polished, browser-based, two-player cooperative mystery puzzle game called **THE PARALLEL**. The core mechanic is asymmetric information: both players inhabit the same city but see different realities. Player A sees a living, illuminated city; Player B sees its abandoned, damaged counterpart. Each player receives clues or objects that the other cannot see. They must communicate and coordinate actions to alter the shared world and escape.

## Non-negotiable product requirements
1. It must be playable by two people on separate devices over the public internet, not merely two tabs sharing local state.
2. Use a lightweight React + Vite frontend and a small Node.js + Express + Socket.IO backend. Use WebSockets for live room state and chat.
3. No paid APIs, no LLM calls at runtime, no subscriptions, no paid asset packs, no database for the MVP. Use CSS, SVG, and original code-generated art so runtime cost is effectively zero on free tiers.
4. Create/join room flow with short invite codes. Exactly two players per room. Assign complementary roles automatically. Show clear connection and partner status.
5. Player A can interact with three relay switches. Player B sees a clue that communicates the intended order or rule. The puzzle must require both players to talk; do not show the same clue to both.
6. Changes made by one player must update the other player's view in realtime. Validate all actions on the server. Do not trust a client-supplied role or room membership.
7. Include a live chat/transmission panel, mobile responsive layout, loading/error states, reconnect feedback, and a clear win state.
8. Provide complete source code, package scripts, `.env.example`, and a README with local setup and exact deployment steps for a static frontend plus WebSocket-capable Node backend.

## Game direction
Make it feel like a premium indie mystery, not a generic template. Use restrained midnight navy, muted steel, pale moonlight, and warm signal amber. Typography should feel editorial and cinematic. Avoid neon gradients, emoji-heavy UI, generic dashboard cards, and stock-game UI. Use environmental silhouettes, layered city shapes, windows, fog, and subtle motion built with CSS/SVG. The two realities should be visually distinct while clearly representing the same location.

## MVP chapter: The Signal
- Create room -> share code -> second player joins -> both enter.
- Sun player sees three powered-looking relay points and can activate/deactivate them.
- Ash player sees a cryptic clue and a different view of the same city.
- The intended sequence or rule is communicated only through Ash's clue. The players must collaborate in chat.
- When the correct combination is reached, both clients receive the gate-open state and a shared completion message.
- Add a reset/replay option and prevent one player from starting without the other.

## Engineering constraints
- Keep dependencies minimal and pinned to stable compatible versions.
- Separate client and server folders; root scripts should support `npm install`, `npm run dev`, and `npm run build`.
- Use environment variables for the server URL and deployment port. Do not hardcode production URLs.
- Include basic input validation, message length limits, room capacity checks, disconnect cleanup, and server-authoritative puzzle state.
- Do not invent a paid service requirement. Explain which free hosting tiers may sleep or impose usage limits, and make clear that hosting availability/pricing can change.
- Ensure the app starts cleanly from a fresh install. Test the build and fix all errors before delivering.

Deliver the full runnable project, not snippets. Summarize how to run locally and how two remote players connect after deployment.
