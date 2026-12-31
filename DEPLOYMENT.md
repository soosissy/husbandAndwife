# Portable server build

This is a local, container-based distribution candidate, not a static HTML5 export.

## Run locally

Install Docker with Compose, then run `docker compose up --build` from the repository root. Open http://localhost:5000. Stop with `docker compose down`. Do not add `-v` unless intentionally deleting saved database data.

Optional service credentials should be supplied through environment variables, never committed. The local database is not exposed to the host network. The application is bound to loopback only because public multi-user isolation and authentication have not been verified.

## Hosting

A Node-compatible host and PostgreSQL database are required for the current architecture. Static hosting cannot run this build. Set DATABASE_URL and PORT on the host, install dependencies, build with pnpm build, initialize the schema with pnpm db:push, and start with pnpm start. Do not expose publicly before reviewing session isolation and platform policies.

## Validation status

The dependency lockfile appears to differ from package.json. The container uses a non-frozen install as a provisional workaround; regenerate and validate the lockfile before release. Build and gameplay tests are still required. No static ZIP is claimed.
