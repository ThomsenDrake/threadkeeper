# Threadkeeper

**Identity specification · Revision 02**

Open [the full preview](brand-preview.html) locally, without a server or network. Review the [title and console](screenshots/hero.png), [desktop](screenshots/desktop.png), [mobile](screenshots/mobile.png), or [mark drawings](screenshots/marks.png).

## 01 / Company and product

**Threadkeeper** builds tools that give agents full context about the problem at hand. Full context is the aim, not a guarantee about any particular source set. Show what is known, where it came from, and what is missing.

**Cestus** is a Threadkeeper product: an append-only evidence ledger and investigation engine built first for public-records accountability. Reviewers can trace a claim to its source. A model can propose; a person sends every request. On first mention, use **Cestus by Threadkeeper** where the company relationship matters.

**Naming transition:** The existing memory tool remains **Threadkeeper** until it is renamed. Say **the Threadkeeper memory tool** to distinguish it from the company. It is not Cestus.

| Audience | Lead with |
| --- | --- |
| Developers | Inspectable sources, agent state, and constraints |
| Teams buying for staff agents | Traceable evidence and explicit review boundaries |
| Individual AI power users | Relevant history and visible gaps |

## 02 / Color and type

| Token | Hex | RGB | Use |
| --- | --- | --- | --- |
| Black | `#000000` | 0, 0, 0 | Console and title field |
| White | `#F6F3E7` | 246, 243, 231 | Title, reading, drafting-stock reversal |
| Orange | `#FF6A00` | 255, 106, 0 | Frame lines, section coordinates, source geometry |
| Amber | `#FFC54D` | 255, 197, 77 | Queued or pending verification |
| Green | `#39FF14` | 57, 255, 20 | Confirmed readings only; use sparingly |
| Red | `#FF3040` | 255, 48, 64 | A blocked action or failed source |
| Gray | `#ABA99F` | 171, 169, 159 | Secondary text and neutral annotations |

Use black lettering on solid red or orange. On black, reserved state colors always accompany explicit text. Aim for WCAG AA contrast (4.5:1) for reading text and never place it over scanlines.

- **Title and wordmark:** Shippori Mincho B1 ExtraBold (800; fallbacks: Noto Serif CJK JP, Georgia, serif). Use white on black, uppercase for short Latin titles, about 74–188 px on title cards, approximately .75 horizontal scale and .8 line height. Break the title deliberately, not into a regular ladder of headings. Use the one-line name for the lockup.
- **Readout:** IBM Plex Mono Regular (400; fallbacks: Consolas, monospace), 11–14 px. Align numbers and labels on a common axis. Uppercase only short codes and states.
- **Prose:** Platform sans-serif at 16 px or larger, sentence case. Real Japanese labels translate the adjacent instrument labels: 文脈 (context), 出典 (source), 照合 (verification), 保留 (hold). No decorative or invented Japanese.

Both fonts are available through Google Fonts under SIL OFL 1.1. The preview embeds Latin faces plus the Japanese glyphs it uses, with notices in the HTML source.

## 03 / Grid and instruments

- **Coordinate system:** 12 columns desktop, 8 tablet, 4 mobile; start with 8 px spacing and 24 px gutters on desktop (16 px on mobile). Thin rules and ticks subdivide a surface; avoid surrounding ordinary copy in panels. Set one dominant readout next to a narrower reference rail; break the grid for meaningful alarms. On mobile keep title, figure, then state.
- **Instrument geometry:** Use six-sided cells for discrete states and hairline rulers for scale. A trace describes sampled data; label drawings or values simulated when they are. Keep scanlines low-contrast inside instrument fields, off copy and controls. No flashing. Keep links and controls keyboard-visible with generous hit areas.
- **State vocabulary:** `A-01 / Source linked` (green), `B-04 / Review pending` (amber), `E-12 / Source missing` (red). Include a source coordinate where useful. State labels carry the meaning without color; IDs point to the same entries in diagrams and readout tables. A missing source is not proof that no evidence exists.
- **Emergency band:** One red hard-edged field with diagonal cuts or striping. Reserve it for a blocked action. State what failed and what to do next. Do not promote routine prompts to warnings.

## 04 / Marks

| Concept | Artwork | Construction |
| --- | --- | --- |
| **A / Continuity** · recommended | [SVG](logos/continuity.svg) | One continuous solid ribbon turns through a hexagonal perimeter, doubles back toward a source, and leaves the interior open. It represents a claim retaining a path to its evidence. Built from 12-unit horizontal steps and 7-unit vertical rises, with 14-unit thickness on the slanted course, measured vertically. |
| **B / Register** · alternate | [SVG](logos/register.svg) | Three offset traces share a diagonal around 30° but remain individually readable. A record can be located without flattening it into the adjacent entries. |

These are alternate company marks, not separate product logos. Allow at least **12 drawing units** of clear space beyond the mark’s visible edges. In a horizontal lockup align the symbol and the one-line Shippori Mincho **THREADKEEPER** by optical center; use one clear-space unit or more between them. Set the standalone symbol at 24 px wide minimum (8 mm for print); use black on White or White on black. No glow, rotation, gradients, or stroke-only copies. Add an accessible name when no adjacent wordmark supplies one.

## 05 / Voice

Lead with the observed state. Distinguish a source from a conclusion; distinguish a proposed action from one already taken. End with the next action when one exists.

| Do | Don’t |
| --- | --- |
| “Four source records found. Two need review.” | “Complete intelligence acquired.” |
| “Source missing. Page 12 could not be read.” | “No evidence exists.” |
| “Draft ready. Review before sending.” | “Request sent.” when only a draft exists |
| “Open file 07, page 12.” | “Engage the evidence subsystem.” |

Use compact labels in diagnostics. Use plain sentences in explanations. Never speak as if the model sent something it only drafted.

## 06 / Reference boundary

The typographic reference is the compressed, high-contrast Mincho of *Neon Genesis Evangelion* title cards. The interface reference is the visual grammar of its NERV consoles: clipped diagnostic geometry, fine rules, mixed scripts, dense state readouts, and abrupt shifts to emergency red. Translate those principles into new geometry, wording and layouts. Do not use franchise logos, NERV’s fig leaf, screenshots, exact layouts, alerts, overlays, character art, taglines, or marks; do not imply endorsement.

Background reading: [Monotype / Fontworks on Matisse EB](https://fontworks.co.jp/column/394/) and [Peiran Tan on the show’s title cards and interfaces](https://fontsinuse.com/uses/28760/neon-genesis-evangelion).

Clear the chosen company mark before adoption. This is a clean break from the existing gold, engraved type, lock-and-key and projector/dial identity.

## Variation B

[Open the offline preview](brand-preview-b.html), the [full desktop page](screenshots/b/desktop.png), or the [mobile page](screenshots/b/mobile.png). Detail views: [title plate](screenshots/b/hero.png), [Cestus ledger](screenshots/b/ledger.png), [escalation](screenshots/b/interface.png), and [Continuity press sheet](screenshots/b/marks.png).

- **Title plate:** Black Mincho lettering steps across a full-width red field, with an orange verification band and a vertical bilingual context rail. This is a presentation treatment, not a change to product alert semantics.
- **Application plates:** The Cestus ledger shows a simulated fee estimate, a passage linked to a claim, and a review queue. Color appears in unequal fields; type appears as a title card and a monospaced readout. A red takeover demonstrates a blocked action. The CLI is illustrative, not a shipped command.
- **Unchanged:** The original Continuity geometry appears in the construction drawing, app icon, favicon trials, and badge. The 16 px favicon is a legibility trial, not a change to the 24 px standard minimum. The existing state vocabulary and voice examples stay the same.
