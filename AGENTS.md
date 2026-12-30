# Husband Slave Placement

## General overview

Husband Slave Placement is a browser-based adult couples roleplay game. A dominant partner configures a session, selects challenge categories, draws tasks and rules, tracks points, and decides whether tasks were completed. The Host provides the presentation layer, imagery, music, animations, progress commentary, and special events.

The app is a full-stack React/Vite and Express application:

- `client/` contains the React UI, phase screens, hooks, dialogs, audio controls, and visual assets.
- `server/` contains the Express routes, in-memory current-session state, task selection logic, database seeding, save/load support, and AI commentary/finale handlers.
- `shared/` contains the Zod schemas, Drizzle table definitions, route contracts, and shared types used by both client and server.
- `server/data/` contains the category, task, rule, and finale content.
- `artifacts/api-server/` and `artifacts/mockup-sandbox/` are generated workspace services. They are separate from the imported game app.

## How the app works

1. The browser loads the React app from the root Express/Vite server.
2. The client reads the current session from `GET /api/state`.
3. Client mutations send state updates or game actions to the Express routes under `/api`.
4. The server validates request and response data with shared Zod schemas.
5. `DatabaseStorage` owns the current in-memory game state and uses PostgreSQL-backed tables for seeded categories/items and saved games.
6. The server selects eligible tasks and rules based on selected categories, completed item IDs, prerequisites, category weights, disabled categories, and the current task/rule probability.
7. Some actions return immediately while AI commentary is generated in the background and written back into the session state.

The root game server listens internally on port `5000`. The Replit configuration maps it to external preview port `80`. The scaffold API service uses the separate `/api/scaffold` prefix so it does not intercept the game app's `/api/*` routes.

## Game stages

### Landing

The landing screen shows the Host, an animated background slideshow, and entry/about/testing controls. Starting a session opens the setup screen.

### Setup

The players enter the dominant and submissive participant names and choose the victory-point target. The target is constrained to 20–500 points and defaults to 120. A saved game can also be loaded from this screen.

Submitting setup changes the state phase to `category_selection`.

### Category selection

The app presents four randomly selected category slots. The player can refresh individual slots to replace a category, then locks in exactly four categories. Points for the chosen categories start at zero and the phase changes to `playing`.

### Playing

The main play screen displays participant names, category progress, points, active rules, task history, audio controls, save controls, and draw controls. The player can:

- Draw a task or rule from the selected categories.
- Use the random category spinner or draw from a specific category.
- Mark a task as passed or failed.
- Review or remove active rules.
- Disable a category or adjust its selection weight.
- Save the current session.

Completed items are tracked so eligible content is not repeatedly drawn. Passing and failing tasks changes category points. Reaching a category's victory target starts the finale. The playing screen can also be interrupted by the bargain event or Host takeover event when their thresholds are reached.

### Finale

The finale presents one final challenge for the winning category. Standard mode uses the predefined finale task for that category. Host control mode requests a generated finale task from the server. The player records whether the final challenge passed or failed, then confirms the result.

### Victory

The victory screen celebrates the completed session, with a different presentation for standard and Host-control outcomes. The player can reset the session and begin a new game.

## Task content direction

- Write for consenting kinky adults seeking an arousing, playful night together. Use a bold, confident Host voice and give concrete, immediately playable instructions: who does what, in what order, with specific cues or wording and a clear ending. Do not make players invent the scene or repeatedly re-negotiate each action; keep agreed boundaries and stop signals concise and usable.
- Do not erase an item's erotic premise during a safety edit. Replace only the specific unsafe detail with a category-fit alternative, and keep sexy, kinky language where it belongs; never turn a sexual task into a costume gag or clinical checklist.
- Make the session feel like an escalation: tasks and rules should build on earlier draws, remember active dynamics, and create meaningful callbacks across the selected categories where they fit.
- Keep each category's kink identity distinct while giving the Host a recognizable, teasing Dom/Bull presenter voice. Preserve each item's erotic premise and activity; make narrow, imaginative safety substitutions, such as using a purpose-made flared-base butt plug while keeping a pull-string cue attached only to the doll's clothing. Avoid clinical preambles, generic substitutes, and copy-pasted intros or endings.
- Make prerequisite chains intentional and playable: referenced IDs must exist and be available in the relevant game mode.

## Special events

- **Bargain:** A pending bargain event can appear when the configured point threshold is reached. The player chooses one of the available bargain outcomes, which can award bonus points and enable persistent reward flags.
- **Host takeover:** At a higher progression threshold, the Host can take control of the session. This changes task generation, commentary, finale content, and victory presentation.
- **AI commentary:** Task and rule actions can trigger Host commentary generation. The client polls the state briefly for the background result and displays the returned commentary and Host image.

## Important development notes

- Keep fixed Express endpoints ahead of parameterized endpoints such as `/api/draw/:category`.
- Keep the root game workflow separate from generated artifact workflows.
- When changing `.replit`, preserve the validated `[[ports]]` mapping from local port `5000` to external port `80`.
- The public game API is the root app's `/api/*` namespace. Do not assign that namespace to a scaffold artifact.
