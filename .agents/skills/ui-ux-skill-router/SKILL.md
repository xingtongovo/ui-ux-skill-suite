---
name: ui-ux-skill-router
description: Route UI/UX requests to the correct local Skill and enforce evidence-based activation. Use when a request involves designing, building, reviewing, redesigning, auditing, tokenizing, or animating a frontend interface and the correct combination of page-forge, taste-skill, mindstudio-interface-designer-skill, ui-ux-pro-max, impeccable-uxui, or gsap-* is not already explicit.
---

# UI/UX Skill Router

This is the top-level routing Skill for the UI/UX Skill collection in this workspace. Classify the request, select one primary Skill, load the actual source files, add only the supporting Skills required by the scenario, and report execution evidence.

This Skill does not replace the specialist Skills. It routes to them. `page-forge` remains the specialist orchestrator for marketing pages; it is not the global router.

## Default output language

Unless the user explicitly requests another language or locale, generate all user-facing UI copy and supporting explanations in **Simplified Chinese (`zh-CN`)**. This includes headings, buttons, form states, toasts, validation, accessibility labels, seeded demo data, chart labels, and dates. Keep code identifiers, Skill names, library names, API fields, and user-requested brand names unchanged. Read `references/LOCALIZATION.md` when copy or localization is part of the task.

If the user explicitly requests English, Japanese, or another locale, override this default for that task and record the selected language in the execution record.

## Non-negotiable truthfulness rule

Local Skills are instruction bundles, not callable functions. Treat “activate a Skill” as:

1. Resolve the Skill directory from the workspace.
2. Read its actual `SKILL.md` before relying on its rules.
3. Read the relevant reference files or run the relevant scripts.
4. Record the source paths and commands in the final response.

Never claim that a Skill was called, used, or consulted when its source was not read or its required data/script was not run. If a source is missing, mark it unavailable and do not silently replace it with model memory.

## 1. Classify the request

Before design or code work, classify these fields:

```text
surface:     marketing | product | form | audit | tokens | motion
operation:   create | redesign | review | implement
stack:       html-tailwind | react | nextjs | vue | nuxtjs | svelte | other
environment: MindStudio | web | unknown
animation:   none | simple | timeline | scroll | plugin | performance
language:    zh-CN (default) | en-US | ja-JP | other
```

Use the user's wording, existing files, screenshots, URLs, and technical constraints. Ask at most one focused question if classification would otherwise be unsafe; if the brief is sufficient, proceed and state the inference.

## 2. Route to one primary Skill

| Classification | Primary Skill | Supporting Skills |
|---|---|---|
| Marketing / Landing / Portfolio, complete workflow | `page-forge` | `gsap-*` only when animation is required |
| Simple marketing page or creative portfolio | `taste-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| Dashboard / SaaS / Admin / product UI | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| Form / Onboarding / wizard / workflow input | `mindstudio-interface-designer-skill` | `impeccable-uxui`; add `ui-ux-pro-max` when Tokens are missing |
| MindStudio User Input block | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| Design Tokens / colors / typography only | `ui-ux-pro-max` | `impeccable-uxui` for contrast and state review when needed |
| Marketing-page audit or redesign | `taste-skill` | `impeccable-uxui` + `ui-ux-pro-max` when new Tokens are needed |
| Product-UI audit or redesign | `mindstudio-interface-designer-skill` | `impeccable-uxui` + `ui-ux-pro-max` when new Tokens are needed |
| Motion-only change | Keep the existing page primary Skill | Route to the matching `gsap-*` Skill |

Do not use `page-forge` as the primary Skill for dashboards, data tables, multi-step product forms, code editors, or dense admin interfaces. In this repository, “product page” means a product marketing page unless the request explicitly says in-app product UI.

## 3. Resolve and activate sources

Use the first available source directory in this order:

```text
1. .agents/skills/<skill-name>/             (project-canonical source)
2. .claude/skills/<skill-name>/             (Claude Code project source or Junction)
3. Agent-provided global skill roots         (host-specific)
```

A host may expose global skills through `$CODEX_HOME/skills/`, `~/.claude/skills/`, another configured directory, or its own Skill registry. Resolve the actual global root from the current agent environment; do not assume Codex or Claude paths when a project-local source is available.

For the selected primary Skill:

- Read the resolved `<skill-root>/<primary>/SKILL.md`.
- Read only the relevant sections needed for the task.
- If the Skill has a bundled `REFERENCE.md` or `references/` directory, inspect the relevant reference before implementation.
- When several sources are required, verify their existence and hashes before implementation:

```powershell
python <skill-root>/ui-ux-skill-router/scripts/verify_sources.py `
  --skills <primary> <supporting-skill> `
  --files <required-reference-or-data-file>
```

When the task contains user-facing copy, also read:

```text
<skill-root>/ui-ux-skill-router/references/LOCALIZATION.md
```

This helper verifies readable source evidence; it does not replace reading the source or running a data-generation script.

For supporting Skills:

- Read the supporting Skill's actual `SKILL.md`.
- Do not treat a mention of a Skill name inside another document as proof that the supporting Skill was activated.
- Do not duplicate a complete second workflow when the primary Skill already owns the process.

### Source-specific rules

#### `page-forge`

Read both:

```text
<skill-root>/page-forge/SKILL.md
<skill-root>/page-forge/REFERENCE.md
```

Use `REFERENCE.md` as a curated conflict ledger and fallback reference. It is not proof that the four upstream Skills were dynamically called; the execution record must still list the actual upstream files read.

#### `taste-skill`

Read the relevant sections of:

```text
<skill-root>/taste-skill/SKILL.md
```

For a new marketing page, use the Brief Inference and Three Dials sections. For a redesign, use the Redesign Protocol before changing code.

#### `mindstudio-interface-designer-skill`

Read:

```text
<skill-root>/mindstudio-interface-designer-skill/SKILL.md
```

For MindStudio User Input, include variable mapping and Bridge constraints. Do not claim MindStudio compatibility without checking the relevant sections.

#### `ui-ux-pro-max`

The actual source of design intelligence is the data and scripts, not only the short `SKILL.md`:

```text
<skill-root>/ui-ux-pro-max/data/
<skill-root>/ui-ux-pro-max/scripts/search.py
<skill-root>/ui-ux-pro-max/scripts/design_system.py
```

When colors, typography, patterns, or Tokens matter, run the search script or read the exact CSV rows. Record the query, source CSV, and selected rows. Never invent a color or font and label it as a Pro Max result.

Example:

```powershell
python <skill-root>/ui-ux-pro-max/scripts/search.py `
  "editorial SaaS dashboard" `
  --design-system `
  --project-name "Project Name" `
  --format markdown
```

Do not use `--persist` unless the user wants files written. Confirm the output directory first.

#### `impeccable-uxui`

Read the relevant sections of:

```text
<skill-root>/impeccable-uxui/SKILL.md
```

The seven references are currently inline in that file. Do not claim that `/audit`, `/critique`, `/polish`, or `teach-impeccable` ran; those command implementations are not present in this workspace. Apply the relevant sections manually and report which sections were used.

#### `gsap-*`

The GSAP Skill family is bundled as ordinary `SKILL.md` directories in this repository. Before claiming a GSAP Skill was used, resolve and read the actual source through the current agent's project or global Skill root. The Skill documentation does not install the GSAP runtime package; the target application must still provide the `gsap` dependency when code execution requires it. If the source or runtime is unavailable, state the fallback explicitly.

Route animation work as follows:

```text
single tween / ease / stagger → gsap-core
time sequence                  → gsap-timeline
scroll / pin / scrub           → gsap-scrolltrigger
React / Next.js                → gsap-react
Vue / Nuxt / Svelte             → gsap-frameworks
specific plugin                → gsap-plugins (check licensing first)
performance problem            → gsap-performance
mapping / random / snap        → gsap-utils
```

## 4. Handoff protocol

Before implementation, produce a compact handoff packet:

```text
Classification:
Primary Skill:
Supporting Skills:
Required source files:
Required data/script checks:
Out-of-scope constraints:
Final gate:
```

Do not start implementation until the primary Skill source and all mandatory data checks are available or explicitly marked unavailable.

## 5. Evidence record

Every routed task must end with an execution record. Use this format:

```markdown
## Skill Execution Record

- Classification: <surface / operation / stack / environment>
- Language: <zh-CN or explicit locale>
- Primary Skill: `<name>`
- Supporting Skills: `<names or none>`
- Source files read:
  - `<path>`
- Commands/scripts run:
  - `<command or none>`
- Data evidence:
  - `<CSV / query / row / generated output>`
- Unavailable dependencies:
  - `<none or explicit list>`
- Final gate:
  - `<checklist or reference sections used>`
```

The record must distinguish these states:

```text
read      = source file was opened and used
run       = script or command was executed
fallback  = a bundled snapshot or general knowledge was used
missing   = expected source was unavailable
```

A fallback or missing source must never be reported as a successful Skill activation.

## 6. Fast examples

### Example: SaaS marketing homepage

```text
surface: marketing
language: zh-CN
primary: page-forge
support: gsap-scrolltrigger only if scroll animation is requested
read: page-forge/SKILL.md + page-forge/REFERENCE.md
data: ui-ux-pro-max search.py for colors, typography, and landing pattern
final: taste Pre-Flight + impeccable AI Slop Test
```

### Example: SaaS analytics dashboard

```text
surface: product
language: zh-CN
primary: mindstudio-interface-designer-skill
support: ui-ux-pro-max + impeccable-uxui
read: all relevant primary/supporting SKILL.md sections
final: component states + accessibility + responsive + performance checklist
```

### Example: “Give this page better typography and colors”

```text
surface: tokens
primary: ui-ux-pro-max
support: impeccable-uxui color-and-contrast + typography
run: search.py or read exact CSV rows
final: contrast and state review
```

### Example: “Audit this page for AI-generated design patterns”

```text
surface: audit
primary: taste-skill for marketing pages, otherwise mindstudio
support: impeccable-uxui
final: AI Slop Test or the relevant product-interface checklist
```

## 7. Router boundaries

- Do not implement a page before classification and source activation.
- Do not invoke every Skill for every request.
- Do not silently substitute `page-forge` for product UI.
- Do not call a copied rule snapshot a live upstream Skill invocation.
- Do not use a generated Token without recording its source.
- Do not use an unavailable GSAP Skill without declaring the fallback.
