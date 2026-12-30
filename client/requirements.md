## Packages
framer-motion | Smooth animations and page transitions for game phases
canvas-confetti | Victory celebration effects
@types/canvas-confetti | Types for confetti
lucide-react | Beautiful icons

## Notes
- App uses a dark mode professional aesthetic (deep blacks, gold accents, Playfair Display font).
- The state is persisted in-memory on the backend.
- Draw API endpoint (`/api/draw/:category`) is a GET but serves random data, so we treat it as an imperative fetch/mutation on the frontend to avoid caching issues.
