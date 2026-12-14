# Project memory

## Product intent & audience

- Vite + React webapp, production-quality, multi-page marketing/product site with a chat feature (online status indicator present).
- User cares about visual comfort; audience likely general public.

## Brand personality & voice

- Elegant, professional, soothing — "doux mais élégant" over flashy/trendy.
- French-speaking user; UI copy appears to be in French.

## Visual design & UX direction

- Established palette (replacing earlier saturated cyan/orange/fuchsia/neon-green):
  - Bleu acier apaisé (soft steel blue) — primary, was electric cyan
  - Bronze sable (sandy bronze) — accent, was vivid orange
  - Rose poudré (powdered pink) — secondary accent, was fuchsia
  - Vert sauge (sage green) — tertiary, was neon green
- Gradients (text, buttons, badges, light glows) use these muted tones.
- Prefer muted/desaturated colors and gradients; avoid highly saturated Tailwind defaults (emerald, orange, red gradients were also softened).
- Exception kept deliberately: small green dot for chat "online" status — universal visual code, do not recolor.

## Decisions, constraints & rationale

- Global color replacement was applied across ~all component files (colors were hardcoded, no central theme token). If adding new components, use the muted palette above, not Tailwind default saturated colors.
- No extra UI/icon packages installed; lucide-react for icons per `.bolt/prompt`.
- Build verified passing after the palette refactor.

## Open questions & assumptions

- Whether user wants a design-token/theme centralization (colors are currently scattered in files) — not yet requested.
- Dark vs light background usage not yet confirmed; palette chosen works in the existing theme.
- Exact final hex values not pinned in memory; match existing files when extending the palette.