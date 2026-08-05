---
name: gsap-react
description: Official GSAP skill for React — useGSAP hook, refs, gsap.context(), cleanup, SSR. Use when writing or reviewing GSAP animations in React or Next.js, or when asking about GSAP with React, useGSAP, or cleanup.
license: MIT
---

# GSAP React Skill

## When to Use This Skill

Apply when writing or reviewing GSAP animations in React/Next.js: useGSAP hook, refs, gsap.context(), cleanup, SSR, or when asking about GSAP with React.

**Related skills:** For tweens and timelines use **gsap-core** and **gsap-timeline**; for scroll-based animation use **gsap-scrolltrigger**; for other frameworks use **gsap-frameworks**.

## Key Recommendations

- **Use `useGSAP()`** from `@gsap/react` over `useEffect()` for automatic cleanup
- **Always pass a scope** (ref) to limit selectors to the component
- **Use refs** for animation targets instead of selector strings
- **Call `ctx.revert()`** if using `gsap.context()` in useEffect
- **Use `contextSafe`** for callbacks created in event handlers
- **Avoid SSR** - only run GSAP on the client

## Common Pattern

```javascript
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);

const container = useRef();
useGSAP(() => {
  gsap.to(".box", { x: 100 });
}, { scope: container });
```

## useGSAP Hook

The `useGSAP` hook from `@gsap/react` automatically handles cleanup when the component unmounts. It's the recommended way to use GSAP in React components.

```javascript
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function MyComponent() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Your animations here
    gsap.to(".box", { x: 100, duration: 0.6 });
    gsap.from(".item", { autoAlpha: 0, y: 20, stagger: 0.1 });
  }, { scope: containerRef }); // scope limits selectors to this component

  return (
    <div ref={containerRef}>
      <div className="box">Box</div>
      <div className="item">Item</div>
    </div>
  );
}
```

### useGSAP Options

| Option | Type | Description |
|--------|------|-------------|
| `scope` | Ref or Element | Limits selectors to within this container |
| `dependencies` | Array | Re-runs effect when these change |
| `dependencies` | `false` | Never re-runs (runs once on mount) |
| `cancel` | Boolean | Set to `true` to cancel on unmount |

### Cleanup

`useGSAP` automatically cleans up when the component unmounts. No manual cleanup needed.

## gsap.context()

For more control, use `gsap.context()` to create a scoped context and `ctx.revert()` to clean up.

```javascript
import { useEffect, useRef } from "react";
import gsap from "gsap";

function MyComponent() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".box", { x: 100 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return <div ref={containerRef}><div className="box">Box</div></div>;
}
```

## Refs vs Selector Strings

Prefer refs for animation targets to avoid selector issues:

```javascript
// ✅ Good: using ref
const boxRef = useRef(null);
useGSAP(() => {
  gsap.to(boxRef.current, { x: 100 });
}, { scope: containerRef });

// ⚠️ Caution: selector strings can match outside component
useGSAP(() => {
  gsap.to(".box", { x: 100 }); // could match other .box elements
}, { scope: containerRef });
```

## contextSafe

Use `contextSafe` for callbacks that might fire after the component unmounts:

```javascript
import { useGSAP } from "@gsap/react";
import { contextSafe } from "@gsap/react";

function MyComponent() {
  const handleClick = contextSafe((e) => {
    gsap.to(e.currentTarget, { scale: 1.5 });
  });

  useGSAP(() => {
    gsap.to(".box", { x: 100 });
  });

  return <button onClick={handleClick}>Click me</button>;
}
```

## SSR Considerations

GSAP animations should only run on the client. Use `useGSAP` with proper checks:

```javascript
import { useGSAP } from "@gsap/react";
import { useEffect, useState } from "react";

function MyComponent() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(() => {
    if (!mounted) return;
    gsap.to(".box", { x: 100 });
  }, { dependencies: [mounted] });

  return <div ref={containerRef}>...</div>;
}
```

## ScrollTrigger in React

Put ScrollTrigger on the timeline or top-level tween, not on nested tweens:

```javascript
useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });
  tl.to(".a", { x: 100 })
    .to(".b", { y: 50 });
}, { scope: containerRef });
```

## Best Practices

✅ Use `useGSAP()` for automatic cleanup
✅ Always pass `scope` to limit selectors
✅ Use refs for animation targets
✅ Use `contextSafe` for event handlers
✅ Register plugins at app level, not in components

## Do Not

- ❌ Use `useEffect` without cleanup when `useGSAP` would work
- ❌ Forget `scope` when using selector strings
- ❌ Run GSAP during SSR without client checks
- ❌ Put ScrollTrigger on child tweens in a timeline

## Learn More

- [@gsap/react documentation](https://gsap.com/docs/v3/GSAP/React/)
- [useGSAP hook](https://gsap.com/docs/v3/GSAP/React/useGSAP/)
- [gsap.context()](https://gsap.com/docs/v3/GSAP/React/context/)