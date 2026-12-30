---
name: Express route precedence
description: Routing constraint for fixed Host Takeover endpoints alongside parameterized draw routes.
---

Fixed Express subpaths must be registered before parameterized routes with the same prefix. In this game, `/api/draw/host-takeover` must precede `/api/draw/:category`, otherwise Express interprets `host-takeover` as a category and returns a misleading empty-pool response.

**Why:** Express matches routes in registration order, and the generic draw route can accept any string as a category.

**How to apply:** When adding a new fixed draw endpoint, place it above the generic `/api/draw/:category` handler and add a regression check that requests the fixed path.