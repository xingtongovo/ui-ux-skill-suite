# Inkline landing page design note

Date: 2026-08-04

## Brief inference

Reading this as: an AI writing product marketing landing page for creators and B2B content teams, with an editorial / calm-but-confident language, leaning toward exaggerated minimalism + scroll-triggered storytelling.

## Design dials

- DESIGN_VARIANCE: 8 — asymmetric chapter layouts, rotated note cards, and a narrative progress rail keep the page from becoming a centered SaaS template.
- MOTION_INTENSITY: 6 — chapter reveals and a small workspace transition add rhythm without continuous motion.
- VISUAL_DENSITY: 4 — generous whitespace with one focused product preview per chapter.

## System decisions

- Primary: `page-forge`
- Supporting: `taste-skill`, `ui-ux-pro-max`, `impeccable-uxui`
- Animation: native `IntersectionObserver` fallback; no local `gsap-*` Skill is available.
- Type: Plus Jakarta Sans.
- Refined palette: paper `#F7FBFC`, dark ink `#0C4A6E`, soft blue `#B8E5F2` / `#2A93BA`, and orange CTA `#F97316`; orange is reserved for actions and small emphasis.
- Pattern: Scroll-Triggered Storytelling with chapter CTA logic and progress indicator.

## Validation intent

The page is intentionally build-tool-free so it can be served with Python's standard HTTP server and checked independently of a framework.
