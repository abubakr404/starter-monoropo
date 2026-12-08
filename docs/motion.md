# Motion for React

Figma: [Motion note `318:383`](https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=318-383) (Design System Catalog · below Embla)  
Repo: `starter-monoropo` · Package: `@starter-monoropo/ui`  
Docs: [motion.dev](https://motion.dev/docs/react)

## Package

| Item | Value |
|------|--------|
| npm | `motion` (preferred; not legacy `framer-motion`) |
| Import (team) | `@starter-monoropo/ui/lib/motion` |
| Direct | `motion/react` |

## Team usage

Prefer the thin re-export so the monorepo pins one version:

```tsx
import { motion, AnimatePresence, useReducedMotion } from "@starter-monoropo/ui/lib/motion";

<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
```

Honor `prefers-reduced-motion` via `useReducedMotion()` (see `MotionPatternsSlot`).

## Demo

- Organism: `organisms/motion-patterns` → `MotionPatternsSlot`
- Gallery: `/components` → **Motion** tab

## Scope

Dependency + re-export + small catalog pattern for future animation. Not a full motion system yet.
