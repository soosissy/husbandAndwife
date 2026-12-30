---
name: Workspace dependency recovery
description: Restored pnpm workspaces may need a lockfile refresh before managed services can start.
---

When generated workspace packages reappear alongside an imported npm project, install with pnpm in non-frozen mode if the workspace lockfile and root manifest describe different projects.

**Why:** A frozen install correctly refused the mixed manifests; the managed API service had no linked workspace dependencies until the lockfile was regenerated.

**How to apply:** Confirm the intended workspace package set, run the workspace install, then restart each managed service and verify its health route.