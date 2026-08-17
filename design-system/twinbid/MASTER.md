# TwinBid — Signal Editorial System

## Thesis

TwinBid turns fragmented advertising traffic into a campaign signal a media buyer can act on. The experience moves through three visual states: **paper / traffic**, **carbon / intelligence**, and **signal / performance**.

The signature motif is the **bidstream**: one uninterrupted operating tape carries verified media-buying data across the full viewport, passes through a free-standing color-block intelligence layer, and leaves as focused delivery. In the hero it is a dedicated horizontal beat between the headline and product proof, with protected clear space above and below; it must never cover the dashboard. The tape is a continuous system, never a row of disconnected badges. On mobile it may tilt slightly and dissolve through the viewport edges. Do not reintroduce concentric-orbit graphics, thin technical schematics, framed diagrams, generic glass bento grids, or purple AI gradients.

## Theme canvases

- **Light** is the canonical sales experience: calm paper, carbon UI, mint signal.
- **Carbon** is the technical/night presentation: near-black canvas and higher-luminance mint controls.
- Themes are shareable via `?theme=light` or `?theme=carbon`, persist locally, and apply before first paint.
- Themes change the canvas, not the product identity or information architecture.

## Color

| Role | Value |
| --- | --- |
| Paper | `#F2F4EF` |
| Paper elevated | `#FBFCFA` |
| Carbon | `#101412` |
| Carbon elevated | `#181F1C` |
| TwinBid mint | `#38D6BA` |
| Soft mint | `#A8F2DF` |
| Performance signal | `#D7FF70` |
| Muted ink | `#5D6863` |

Mint retains brand recognition. Signal lime is reserved for outcomes, offers, and small kinetic data objects.

## Typography

- Display: **Syne Variable**, 600–750, compressed line height, negative tracking. Use for short editorial statements only.
- Body/UI: **Manrope Variable**, 400–760. Use for navigation, descriptions, controls, and product UI.
- Data: system monospace, tabular numerals where values align.
- Hero: maximum three short lines on wide desktop and up to five optically balanced lines on narrow mobile; no clipped glyphs.
- Body measure: 60–72 characters; mobile body never below 16px.
- Header navigation uses a confident 14–15px UI scale on desktop; the brand and primary action are one step larger so the navigation never reads as fine print.

## Layout

- Fluid page width: 92vw, capped at 1500px.
- Editorial asymmetry over equal cards.
- Sections alternate full-bleed states instead of repeating the same container treatment.
- Product UI is composed, enlarged, and cropped intentionally; it is always labelled illustrative.
- Radius hierarchy: 10px controls, 16px panels, 26px compositions, 40px major product frames.

## Motion

- GSAP + ScrollTrigger is the single JavaScript motion stack.
- One orchestrated hero entrance; at most two desktop pinned stories; restrained reveal groups.
- The bidstream is a full-viewport, continuously looping media-buying tape; it pauses to a readable state for reduced motion.
- Story states crossfade without a low-opacity dead zone.
- Mobile removes pinning and parallax; content becomes a native vertical story.
- Reduced motion renders the final readable state and disables continuous movement.
- Never animate layout dimensions; avoid filter and blur animation.

## Interaction and accessibility

- 44px minimum touch targets.
- Visible 3px focus indicator.
- Native anchors for navigation and native details/summary for the mobile menu.
- Semantic heading order, landmarks, skip link, explicit image dimensions, decorative icon labels.
- Safe-area padding on fixed navigation and footer.

## Verified content only

Allowed claims: CPC and CPM buying, 1M+ websites, 2B available impressions per day, global web and in-app inventory, hundreds of ad networks, conversion tracking, spend/revenue analytics, AI-assisted creative tools, traffic filtering, optional launch/optimization help, and the current +25% first-deposit offer. Do not publish private partnership economics or invent customer logos, ROI, awards, integrations, certifications, or testimonials.

## Advertising formats

The format chapter may present only the currently verified TwinBid inventory: **Popunder, Native, Banner, and In-page Push**. Desktop uses a pinned format lab; mobile uses four native-flow cards with self-contained, non-hover-dependent previews.
