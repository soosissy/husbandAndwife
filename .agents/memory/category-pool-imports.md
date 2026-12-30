---
name: Category pool imports
description: Constraints to check when importing or replacing category item pools.
---

When importing category pools, normalize every item's category aliases to the labels in the active registry and update all code paths that identify special finale items when an imported pool changes IDs.

**Why:** Imported pools can contain display-category aliases or a renamed finale ID that typecheck successfully but makes items undiscoverable or prevents the win path from activating.

**How to apply:** Compare `category`, `categories`, registry labels, draw filters, finale checks, and UI success-state checks together before considering a pool import complete.