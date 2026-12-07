# Threadkeeper — Context Control

**Brand system / 01 · Review draft**

**Core line:** Give agents the whole picture.

Open [the HTML preview](brand-preview.html) locally in a browser; no server or network is needed. Review [desktop](screenshots/desktop.png), [logo concepts](screenshots/marks.png), [UI and voice](screenshots/interface.png), and [mobile](screenshots/mobile.png).

## 00 / Positioning

**Threadkeeper is the company.** We build tools that give agents full context about the problem in front of them. Full context is the aim, not a completeness guarantee: make what is known, where it came from, and what is missing explicit.

**Cestus is a Threadkeeper product.** An append-only evidence ledger and investigation engine built first for public-records accountability. It records evidence and decisions over time, lets reviewers trace claims back to source material, and leaves sending requests to people. Use **“Cestus by Threadkeeper”** on first mention where a company endorsement is useful; use **“Cestus”** thereafter.

**Naming transition:** The existing memory tool keeps the name **Threadkeeper** for now. Where both meanings appear, write **“the Threadkeeper memory tool”** for the legacy product and **“Threadkeeper”** for the company. Do not rename the memory tool, describe it as Cestus, or carry its existing visual identity into the new brand.

| Audience | What we make clear |
| --- | --- |
| Developers | Give agents sources, state and constraints they can inspect. |
| Teams buying for staff agents | Make evidence and review boundaries legible to staff. |
| Individual AI power users | Start with the relevant history; see what is still missing. |

## 01 / Palette

| Token | Hex | RGB | Use |
| --- | --- | --- | --- |
| Void | `#100C0C` | 16, 12, 12 | Canvas |
| Bay | `#1B1312` | 27, 19, 18 | Raised panels and cards |
| Bone | `#F9E7D5` | 249, 231, 213 | Primary text on dark surfaces; light reversal |
| Ash | `#C7A99A` | 199, 169, 154 | Secondary copy and captions |
| Frame | `#5E3E36` | 94, 62, 54 | Decorative dividers; not the sole control boundary |
| Flare | `#FF6038` | 255, 96, 56 | Brand, display type and primary actions |
| Beacon | `#FFC15A` | 255, 193, 90 | Pending review and caution |
| Trip | `#FF5067` | 255, 80, 103 | Blocked or failed states |
| Trace | `#A8E96D` | 168, 233, 109 | Verified or ready states |
| Link | `#76DFEC` | 118, 223, 236 | Source references, active links and focus |

Keep dark surfaces dominant. Flare is the identity color; Beacon, Trip and Trace communicate specific states, never decoration. Pair each with an icon or plain-language label. Use Void lettering on solid Flare, not Bone. Reserve Frame for nonessential structure; use Link for a persistent focus outline. Keep body text at WCAG AA contrast (4.5:1); never put it over active textures.

## 02 / Typography

| Role | Face / fallbacks | Specification |
| --- | --- | --- |
| Display | Barlow Condensed / Impact / Arial Narrow / system sans | 800; uppercase for short statements; tight tracking (`-.025em`) and line height around `.8–.9`; 56–160 px hero, 40–72 px section heads |
| Reading | System UI / Segoe UI / sans-serif | 400; sentence case; 16–18 px at 1.5–1.65; keep prose near 65 characters per line |
| Signal | IBM Plex Mono / Consolas / Liberation Mono / monospace | 400; 12–14 px at 1.45; uppercase and `.08em` tracking only for short IDs, labels and readings |

Barlow Condensed and IBM Plex Mono are available from Google Fonts under SIL OFL 1.1; the preview embeds Latin WOFF2 fonts and includes the notices in its source. Body UI uses the platform font.

The display face sets urgency, not volume everywhere. Put one statement on the title card; explain it in sentence case beneath. Never use condensed uppercase for paragraphs, instructions or accessibility-critical copy.

## 03 / Grid and composition

- **Structure:** 12 columns on desktop, 8 on tablet, 4 on mobile. Gutters are 24 px on desktop and 16 px on mobile. Start with an 8 px spacing unit (8 / 16 / 24 / 32 / 48 / 64); use 4 px for tight offsets and 1 px for rules.
- **Hierarchy:** One dominant field, then a meaningful sidecar or instrument strip. Align labels and rows to common edges. Mobile stacks the narrative first, followed by the figure, then the data; keep reading order intact rather than shrinking a desktop dashboard.
- **Instrument layer:** Honeycomb cells frame spatial data and scanlines frame a diagnostic figure. Keep these low intensity, outside prose and interactive states. Clipped corners, fiducials and registration ticks are framing, not required decoration on every card.
- **Density:** Keep HUD data aligned and compact without shortening touch targets; controls should have a 44 px hit area. Use breathing room around the primary message.

## 04 / Marks

| Concept | Artwork | Intent |
| --- | --- | --- |
| **01 / Context Lock** · recommended | [SVG](logos/context-lock.svg) | Opposed brackets delimit the context; a diagonal joins the two sides into a usable trace. |
| **02 / Relay Gate** · alternate | [SVG](logos/relay-gate.svg) | Inward-facing gates converge on one reference point. |
| **03 / Trace Index** · alternate | [SVG](logos/trace-index.svg) | Stepped rails and a detached index point suggest preserved history and a retrievable reference. |

These are alternatives for the **company**, not three product logos. Pair Context Lock with the Barlow Condensed **THREADKEEPER** wordmark in a single horizontal line where space allows. Leave at least one bracket stroke (15% of the visible mark width) on each side. Minimum symbol width: 24 px digital / 8 mm print. Use Flare on Void, Bone on Void, or Void on Bone; do not add glow, gradients, outlines, rotations, or imagery inside the mark. Use the standalone mark when the company name is already present or the placement has an accessible name.

## 05 / Interface motifs

| Motif | Behavior |
| --- | --- |
| Bracketed labels | Use for short namespaces such as `[ SOURCE ]`. Do not bracket every field. |
| Signal stack | Combine a state word, icon and color. Example: **Source linked** / **Review pending** / **Evidence unavailable**. Do not imply completeness from partial coverage. |
| Hazard chevrons | Reserve for a blocked boundary or handoff requiring attention; use muted framing when no action is needed. Use warning copy with the motif; never rely on striping alone. |
| Source coordinates | Prefer meaningful locators such as `[ SOURCE ] FILE 07 / P. 12` to fictional UI telemetry. Decorative diagnostics must be labeled illustrative. |
| Scan / hex field | Make it static by default. Never flash a blocker; any future animation must respect reduced-motion preferences. |

## 06 / Voice

**Direct. Evidential. Calm under pressure.** Lead with the state, separate an observation from an inference, and end with the next action when there is one.

| Do | Don’t |
| --- | --- |
| “We found 4 source records. 2 still need review.” | “We have complete intelligence.” |
| “Evidence unavailable. This page could not be read.” | “No evidence exists.” |
| “Draft ready. Review it before sending.” | “Request sent.” when only a draft exists |
| “Open the source on page 12.” | “Engage the evidence subsystem.” |

**Company copy:** “Give agents the whole picture.”

**Product copy:** “Cestus keeps an evidence trail you can check.”

## 07 / Evoke, don’t copy

The reference is the visual tension of the NERV interface in *Neon Genesis Evangelion*: hard crops, high-contrast signals, compressed title cards, and sparse diagnostic ornament. Use those principles to build a new identity. Do not reuse NERV’s name as branding, its emblem or fig leaf, taglines, exact screen compositions, screenshots, character art, show-specific alerts, or any other franchise marks. Do not imply endorsement. Keep Japanese lettering out unless it conveys real localized information. Treat the proposed marks as concepts pending normal trademark clearance.

This is a complete visual reset: no Keeper’s Clasp, locks or keys, projector/dial motif, engraved Palatino typography, or gold-led palette from the current Threadkeeper site.
