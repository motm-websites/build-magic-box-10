<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting published git history.
<!-- LOVABLE:END -->

- Keep all IMN data access behind async modules in `src/lib/api` and TanStack Query hooks so screens remain backend-agnostic.
- Use the TanStack Router index route as a mobile application shell with URL search state for the current mocked screen.
- Use manifest-only PWA support because installability was requested without offline behavior.
- Use a short reduced-motion-aware IMN launch overlay and keyed AnimatePresence transitions for consistent screen changes.
