# IMN Mobile App Frontend

## Goal
Build the complete mobile-first Industrial Maintenance Network frontend with the supplied Midnight Glass visual system, realistic Pune industrial data, and role-specific factory and technician journeys. Keep all data mocked behind async API modules so a backend can replace it later.

## Experience
- Create the Welcome → Phone → OTP → Role → Profile setup flow.
- Build factory screens for home, machines, reporting an issue, technician matching, job tracking, ratings, jobs, history, and profile.
- Build technician screens for home, job offers, active work, completion, jobs, earnings, and profile.
- Add working navigation, forms, role switching, status controls, checklist interaction, swipe confirmations, loading, empty, and error states.
- Match the supplied mobile references with the dark navy glass surfaces, teal action language, industrial SVG scenes, restrained glow, and safe-area-aware floating navigation.

## Foundation
- Define typed domain models, English text dictionary, async mock API services, and TanStack Query hooks.
- Build reusable controls and status components, with minimum 44px touch targets and accessible labels/focus states.
- Use route-based screen files and lightweight transform/opacity animation, respecting reduced motion.
- Add manifest-only installability, app icons, theme metadata, and route-specific social metadata without adding offline caching.

## Validation
- Verify the complete phone flow and both roles in the browser at mobile and desktop viewport widths.
- Check interactive states, navigation, console/runtime errors, metadata, and production preview health.

## Technical details
- Keep TanStack Start and TanStack Router because they are the project’s supported routing stack; use TanStack Query for every mock data read.
- Store only the selected mock role/session in browser storage; no backend or real authentication is added.
- Use inline SVG React illustrations rather than stock imagery or the uploaded reference screenshots.
