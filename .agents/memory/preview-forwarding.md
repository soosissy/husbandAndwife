---
name: Replit preview forwarding failures
description: Diagnose a healthy local app whose Replit preview proxy still returns 502.
---

A root Express app may start successfully on `0.0.0.0:5000` and answer `200` locally while both `localhost:80` and the Replit development domain return `502`, even when `.replit` already maps local port 5000 to external port 80.

**Why:** On 2026-11-18 this project had a healthy root workflow, the correct listener and mapping, but the preview proxy still returned 502. Restarting did not resolve it.

**How to apply:** Check the workflow log, local HTTP response, bind host, and `.replit` mapping once. If they are all correct and the proxy still returns 502, report that forwarding remains unavailable and avoid repeated restarts or unrelated code changes.
