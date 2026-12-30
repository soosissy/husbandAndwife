---
name: Imported app workflows
description: Imported apps may use a registered artifact service for their user-facing preview.
---

When an imported root app is also exposed by a registered web artifact, that artifact may own the user-facing preview even when the root "Start application" workflow is running.

**Why:** In this project, the root workflow listens on port 5000 while the registered game artifact routes `/` through its managed service on an injected port. Restarting only the root workflow left the public preview returning 502.

**How to apply:** Inspect the artifact manifest, routed paths, and development command before treating a registered service as unrelated. Restart the exact managed artifact workflow when it owns the preview, and preserve the root workflow if it serves a separate editing preview.

The scaffold API must not claim the imported app's `/api` prefix. Give it a more specific non-conflicting prefix so the root app's game API remains reachable through the public proxy.