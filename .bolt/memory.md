# Project memory

## Product intent & audience

- Vite + React webapp, production-quality, multi-page marketing/product site with a chat feature (online status indicator present).
- French-speaking user; UI copy in French. General public audience.

## Brand personality & voice

- Evolving: user rejected the earlier muted/soft palette as "flou/terne" and explicitly asked for **attractive, eye-catching colors**. Personality now leans vibrant and dynamic while staying harmonious — no longer "doux mais élégant".

## Visual design & UX direction

- Current palette (replacing the muted steel blue/bronze/powder pink/sage set):
  - **Bleu océan** (deep cyan) — primary
  - **Ambre doré** — accents, key figures/stats
  - **Corail chaleureux** — energy touches on buttons and titles
  - **Vert émeraude** — maintenance sections and forms
- Gradients (text, buttons, badges, light glows) use these vivid tones.
- Avoid muted/desaturated colors — user perceives them as dull. Prefer vivid but harmonious combinations.
- Small green dot for chat "online" status retained (universal visual code).

## Decisions, constraints & rationale

- Colors are hardcoded across component files (no central theme token); palette changes require sweeping replacements across ~all components. New components should use the current vivid palette, not the old muted one.
- No extra UI/icon packages installed; lucide-react for icons per `.bolt/prompt`.
- Build verified passing after both palette refactors.

## Open questions & assumptions

- Whether the user wants this exact vivid palette confirmed or further iteration (they reacted negatively to the previous one, so seek feedback).
- Design-token centralization not requested; colors remain scattered.
- Dark vs light background usage not confirmed; current palette works in the existing theme.
- Exact final hex values not pinned in memory; match existing files when extending the palette.