---
name: Replit port mapping
description: Root web apps need an explicit .replit mapping from their internal listener to the public preview port.
---

For a root web app listening on port 5000, `.replit` must declare `localPort = 5000` and `externalPort = 80` under `[[ports]]`.

**Why:** The process and workflow can be healthy while the preview reports missing configuration if the external mapping is absent.

**How to apply:** Validate the `.replit` replacement through the platform configuration tool, restart the root workflow, and test both the internal port and the public proxy.