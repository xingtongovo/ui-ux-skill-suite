# Inkline demo

A no-build, pure HTML/CSS/JavaScript marketing page used to verify the local UI/UX routing workflow.

## Run

From the repository root:

```powershell
python -m http.server 4173 --directory demo
```

Then open `http://localhost:4173/`.

The page includes:

- Scroll-triggered chapter reveals with `IntersectionObserver`
- A fixed progress rail on desktop
- Interactive Notice / Shape / Signal method tabs
- An interactive writing workspace preview
- Responsive mobile navigation
- Accessible email validation with loading, error, and success states
- `prefers-reduced-motion` fallback

No GSAP dependency is required; the animation route intentionally uses a native fallback because no local `gsap-*` Skill is available in this workspace.
## 语言

本 Demo 默认使用简体中文（`zh-CN`）界面文案；品牌名 Inkline 保留原样。
