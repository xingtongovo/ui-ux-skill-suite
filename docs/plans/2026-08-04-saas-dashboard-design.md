# Northstar SaaS dashboard design note

Date: 2026-08-04

## Route

Reading this as: a SaaS operations dashboard for internal B2B teams, with a technical / precise language, leaning toward a data-dense dashboard with a calm light workspace and a dark navigation rail.

## Skill combination

- Primary: `mindstudio-interface-designer-skill` (product UI / dashboard route)
- Supporting: `ui-ux-pro-max`, `impeccable-uxui`
- Excluded: `page-forge`, `taste-skill` (marketing-page and portfolio-specific routes)
- Local demo stack: vanilla HTML/CSS/JS, because this test must run without a React or MindStudio build environment.

## Evidence-backed choices

- Dashboard style: data-dense + real-time monitoring.
- Palette evidence: SaaS row in `colors.csv` — trust blue, accent contrast, light background, ink text, visible border.
- Typography evidence: dashboard query selected Fira Code for numeric/display values and Fira Sans for body copy.
- Interaction evidence: subtle hover, 200–250ms transitions, limited animation, visible focus styles, mobile collapse.

## UX scope

The demo intentionally includes a dashboard shell, KPI cards, chart, account health, live activity, account table, focus list, filter popover, theme toggle, and mobile navigation. It does not include real backend data or MindStudio bridge variables because this is a visual product-interface test rather than an agent input form.
