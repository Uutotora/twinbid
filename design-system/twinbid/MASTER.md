# TwinBid — Signal Editorial System

## Thesis

TwinBid turns fragmented advertising traffic into a campaign signal a media buyer can act on. The experience moves through three visual states: **paper / traffic**, **carbon / intelligence**, and **signal / performance**.

The signature motif is the **bidstream**: compact media-buying signals enter the product, pass through a controlled intelligence layer, and leave as focused delivery. Do not reintroduce concentric-orbit hero graphics, generic glass bento grids, or purple AI gradients.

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
- Hero: maximum three short lines; no forced `<br>` at responsive widths.
- Body measure: 60–72 characters; mobile body never below 16px.

## Layout

- Fluid page width: 92vw, capped at 1500px.
- Editorial asymmetry over equal cards.
- Sections alternate full-bleed states instead of repeating the same container treatment.
- Product UI is composed, enlarged, and cropped intentionally; it is always labelled illustrative.
- Radius hierarchy: 10px controls, 16px panels, 26px compositions, 40px major product frames.

## Motion

- GSAP + ScrollTrigger is the single JavaScript motion stack.
- One orchestrated hero entrance; one desktop pinned story; restrained reveal groups.
- Continuous bidstream and route pulses use transform-only CSS animation.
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

Allowed claims: CPC and CPM buying, 1M+ websites, hundreds of ad networks, AI-assisted creative tools, traffic filtering, campaign analytics, and the current +25% first-deposit offer. Do not invent customer logos, ROI, awards, integrations, certifications, or testimonials.
