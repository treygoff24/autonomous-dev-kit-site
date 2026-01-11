# Project Context — Autonomous Dev Kit Site

**Last Updated**: Phase 7 - Final Verification (COMPLETE)

## Build Context

**Type**: Greenfield
**Spec location**: docs/plans/2025-01-11-site-spec.md
**Plan location**: docs/plans/2025-01-11-site-implementation.md

## Project Setup

- Framework: Vanilla HTML/CSS/JS (no build step)
- Styling: CSS Custom Properties, Grid, Flexbox
- JavaScript: ES Modules (progressive enhancement)
- Database: None (static site)
- Testing: Browser-based manual verification

## Current Status: COMPLETE

All phases complete:
- [x] Phase 1: Foundation (scaffold, design system, header, footer)
- [x] Phase 2: Landing page (hero + fork section)
- [x] Phase 3: Vibe-coder path page
- [x] Phase 4: Developer path page
- [x] Phase 5: JavaScript enhancements (clipboard, smooth scroll)
- [x] Phase 6: Performance & polish (critical CSS, fonts, meta, favicon)
- [x] Phase 7: Final verification

## Deliverables

| File | Purpose |
|------|---------|
| `index.html` | Landing page with hero + path fork |
| `vibe-coder.html` | "I want AI to build for me" path |
| `dev.html` | "I want to understand & customize" path |
| `css/` | Design system and page styles |
| `js/` | Progressive enhancements |
| `favicon.svg` | Terminal-style favicon |

## Performance

- Total page weight: ~49KB (target: <50KB)
- Critical CSS inline in each HTML file
- Progressive enhancement (works without JS)
- Font-display swap for JetBrains Mono

## Accessibility

- Skip links on all pages
- ARIA labels and landmarks
- Focus states visible
- Respects prefers-reduced-motion
- Semantic HTML throughout

## Next Steps (Post-MVP)

1. Deploy to GitHub Pages
2. Add real example project screenshots
3. Add /docs section with reference documentation
4. Add analytics (optional)

## Protocol Reminder

If context feels stale, re-read AUTONOMOUS_BUILD_CLAUDE.md for the full protocol.
