# TwinBid Design System

This file is the source of truth for the redesigned TwinBid marketing experience.

## Direction

**Concept:** Signal infrastructure — `Traffic → Intelligence → Optimization → Performance`.

TwinBid should feel like a serious advertising operating layer: dark, precise, fast, and legible. The signature visual is a set of traffic signals converging into a controlled intelligence core and leaving as a measurable campaign path. Avoid crypto aesthetics, generic purple AI gradients, glass-card mosaics, and fake social proof.

## Brand palette

| Role | Token | Value |
| --- | --- | --- |
| Primary | `--mint-400` | `#38D6BA` |
| Primary hover | `--mint-300` | `#72F5D9` |
| Primary deep | `--mint-700` | `#0B7567` |
| Canvas | `--surface-base` | `#071011` |
| Raised surface | `--surface-raised` | `#0B1516` |
| Elevated surface | `--surface-elevated` | `#101C1D` |
| Primary text | `--text-primary` | `#F4F8F7` |
| Secondary text | `--text-secondary` | `#A7B7B4` |
| Tertiary text | `--text-tertiary` | `#758684` |
| Border | `--border-default` | `rgba(216,232,228,.16)` |
| Focus | `--focus` | `#72F5D9` |

Use glow only to communicate signal activity, never as general decoration.

## Typography

- Primary family: **Geologica Variable**, self-hosted by the framework at build time.
- Utility/data: system monospace stack.
- Display: fluid `clamp()` sizing, weight 540–590, tight optical tracking.
- Body: 16px minimum on mobile, 1.6 line-height, controlled 60–75 character measure.
- Metrics and technical labels use tabular monospace figures.

## Shape and spacing

- Spacing follows a 4/8px rhythm from `--space-1` through `--space-24`.
- Controls: `--radius-md` (12px).
- Standard cards: `--radius-card` (24px).
- Editorial/product compositions: `--radius-feature` (32px).
- Pills are reserved for status and compact metadata, not every control.

## Motion

- Fast feedback: 140ms.
- Standard state transition: 260ms.
- Deliberate reveal: 560ms.
- Primary easing: `cubic-bezier(.16,1,.3,1)`.
- Continuous motion is limited to the hero signal system and pauses effectively under `prefers-reduced-motion`.
- Animate transform/opacity only. Scroll-linked reveals use native CSS view timelines as progressive enhancement.

## Composition

1. Hero thesis with live signal system.
2. Compact workflow rail: Traffic → Quality → Intelligence → Performance.
3. Product-first campaign cockpit.
4. Ordered operating model.
5. Editorial bento with distinct visual roles.
6. Creative preparation studio.
7. Focused final conversion moment.

## Accessibility and responsive rules

- WCAG 2.2 AA contrast for normal text; 3:1 for meaningful non-text UI.
- Visible 2px focus indicators and a keyboard skip link.
- Native anchors, buttons, headings, lists, details/summary navigation, and landmarks.
- Touch targets are at least 44px.
- Safe-area insets apply to sticky navigation and lower mobile surfaces.
- Mobile uses simplified motion and a purpose-built vertical product composition.
- Validate at 320, 360, 375, 390, 430, 768, 1024, 1440, and 1920px.

## Content integrity

Only verified TwinBid claims may appear: CPC/CPM traffic, 1M+ websites, hundreds of ad networks, built-in creative/AI tools, traffic filtering, campaign analytics, and the current +25% first-deposit offer. Product interface compositions must be labelled illustrative and must not show invented performance results.
