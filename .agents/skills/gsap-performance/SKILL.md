---
name: gsap-performance
description: Official GSAP skill for GSAP performance optimization — transforms over layout props, will-change, batching, ScrollTrigger tips. Use when writing or reviewing GSAP animations for smooth 60fps rendering and reducing jank.
license: MIT
---

# GSAP Performance Skill

## Overview

This skill covers performance optimization for GSAP animations, focusing on smooth 60fps rendering and reducing jank.

## Key Recommendations

**Prefer Transform and Opacity:**
- Animate `transform` and `opacity` properties for compositor-friendly animations
- Use GSAP's `x` and `y` (which use transforms by default) instead of `left`/`top`
- Avoid animating `width`, `height`, `top`, `left`, `margin`, `padding`

**will-change:**
```css
will-change: transform;
```
Apply only to elements that will animate.

**Batching:**
- GSAP handles batching internally
- Avoid interleaving DOM reads and writes with GSAP when possible

**Many Elements:**
- Use `stagger` instead of separate tweens with manual delays
- Consider virtualization for long lists
- Reuse timelines instead of creating new ones each frame

**Frequently Updated Properties:**
```javascript
let xTo = gsap.quickTo("#id", "x", { duration: 0.4, ease: "power3" }),
    yTo = gsap.quickTo("#id", "y", { duration: 0.4, ease: "power3" });
```

**ScrollTrigger Tips:**
- Pin only what's needed
- Use lower `scrub` values to reduce work
- Debounce `ScrollTrigger.refresh()` calls

## Best Practices

✅ Animate transform and opacity
✅ Use `stagger` for repeated animations
✅ Use `gsap.quickTo()` for frequent updates
✅ Clean up off-screen animations

## Avoid

❌ Animating layout properties when transforms work
❌ Setting `will-change` on every element
❌ Creating hundreds of overlapping tweens without testing
❌ Ignoring cleanup of stray tweens