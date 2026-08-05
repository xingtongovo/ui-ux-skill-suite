---
name: gsap-core
description: Official GSAP skill for GSAP core API — gsap.to() / from() / fromTo(), easing, duration, stagger, defaults. Use when writing or reviewing GSAP animations with single tweens, eases, staggers, or explaining how GSAP tweens work.
license: MIT
---

# GSAP Core Skill

## Overview

This skill applies when writing or reviewing GSAP animations using the core engine: single tweens, eases, staggers, or explaining how GSAP tweens work.

**Risk level:** LOW — GSAP is an animation library with a minimal security surface.

## When to Use GSAP

Use GSAP when an application requires:
- Complex animation sequencing
- Timeline-based animation control
- Performant UI animation
- Scroll-driven animation
- SVG animation
- Coordinated animations across multiple elements

## Core Tween Methods

| Method | Description |
|--------|-------------|
| `gsap.to(targets, vars)` | Animate from current state to vars (most common) |
| `gsap.from(targets, vars)` | Animate from vars to current state (good for entrances) |
| `gsap.fromTo(targets, fromVars, toVars)` | Explicit start and end states |
| `gsap.set(targets, vars)` | Apply immediately (duration 0) |

**Always use camelCase for property names** (e.g., `backgroundColor`, `marginTop`).

## Common Vars Options

| Property | Description |
|----------|-------------|
| `duration` | Seconds (default 0.5) |
| `delay` | Seconds before start |
| `ease` | String or function (e.g., `"power1.out"`, `"power3.inOut"`) |
| `stagger` | Seconds between animations or object syntax |
| `overwrite` | `false`, `true`, or `"auto"` |
| `repeat` | Number or `-1` for infinite |
| `yoyo` | Boolean; alternates direction with repeat |
| `onComplete`, `onStart`, `onUpdate` | Callbacks scoped to the Animation instance |

## Transform Aliases

Prefer GSAP's transform aliases over raw `transform` strings:

| Property | Equivalent CSS |
|----------|----------------|
| `x`, `y`, `z` | translateX/Y/Z (default unit: px) |
| `xPercent`, `yPercent` | translateX/Y in % |
| `scale`, `scaleX`, `scaleY` | scale |
| `rotation` | rotate (default: deg) |
| `rotationX`, `rotationY` | 3D rotation |
| `skewX`, `skewY` | skew |
| `transformOrigin` | transform-origin |

**Use `autoAlpha` instead of `opacity`** for better visibility handling.

## Stagger Syntax

```javascript
gsap.to(".item", {
  y: -20,
  stagger: 0.1  // 0.1 seconds between each
});
```

Advanced options with object syntax:
```javascript
stagger: { amount: 0.3, from: "center" }
stagger: { each: 0.1, from: "random" }
```

## Built-in Eases

Use string eases unless a custom curve is needed:

```javascript
ease: "power1.out"     // default feel
ease: "power3.inOut"
ease: "back.out(1.7)"  // overshoot
ease: "elastic.out(1, 0.3)"
ease: "none"           // linear
```

Available ease families: `none`, `power1-4`, `back`, `bounce`, `circ`, `elastic`, `expo`, `sine` (each with `.in`, `.out`, `.inOut` variants).

## Controlling Tweens

Store the return value when controlling playback:

```javascript
const tween = gsap.to(".box", { x: 100, duration: 1 });
tween.pause();
tween.play();
tween.reverse();
tween.kill();
tween.progress(0.5);
```

## Function-based Values

Functions execute once per target when the tween renders:

```javascript
gsap.to(".item", {
  x: (i, target, targetsArray) => i * 50,
  stagger: 0.1
});
```

## Relative Values

Use `+=`, `-=`, `*=`, `/=` prefixes:

```javascript
gsap.to(".class", { x: "-=20" });  // 20px less than current
gsap.to(".class", { x: "+=20" });  // 20px more than current
```

## Defaults

Set project-wide defaults:

```javascript
gsap.defaults({ duration: 0.6, ease: "power2.out" });
```

## Accessibility: gsap.matchMedia()

Handle responsive breakpoints and `prefers-reduced-motion`:

```javascript
let mm = gsap.matchMedia();

mm.add("(min-width: 800px)", () => {
  gsap.to(".box", { rotation: 360 });
  return () => { /* cleanup */ };
});
```

Multiple conditions with object syntax:

```javascript
mm.add(
  {
    isDesktop: "(min-width: 800px)",
    isMobile: "(max-width: 799px)",
    reduceMotion: "(prefers-reduced-motion: reduce)"
  },
  (context) => {
    const { isDesktop, reduceMotion } = context.conditions;
    gsap.to(".box", {
      rotation: isDesktop ? 360 : 180,
      duration: reduceMotion ? 0 : 2
    });
  }
);
```

## Best Practices

✅ **Do:**
- Use camelCase property names
- Prefer transform aliases over raw `transform`
- Use `autoAlpha` for fade in/out
- Use documented built-in eases
- Store tween/timeline return values for playback control
- Prefer timelines over chaining with `delay`
- Use `gsap.matchMedia()` for responsive and reduced-motion accessibility

❌ **Don't:**
- Animate layout-heavy properties (`width`, `height`, `top`, `left`) when transforms can achieve the same effect
- Use both `svgOrigin` and `transformOrigin` on the same SVG element
- Rely on default `immediateRender: true` when stacking multiple `from()` or `fromTo()` tweens on the same property
- Use invalid ease names
- Forget that `gsap.from()` applies initial values immediately unless `immediateRender: false`

## Related Skills

- **gsap-timeline** — sequencing multiple steps
- **gsap-scrolltrigger** — scroll-linked animation
- **gsap-react** — React integration
- **gsap-plugins** — plugins like Flip, Draggable
- **gsap-utils** — helpers like clamp, mapRange
- **gsap-performance** — performance optimization

---

**License:** MIT
**Documentation:** https://gsap.com/resources/getting-started/