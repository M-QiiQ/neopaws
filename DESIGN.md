# Design Brief: NeoPaws

## Direction
NeoPaws — a vibrant early-2000s retro pet dashboard with playful maximalist aesthetics, chunky rounded corners, and bright saturated colors inspired by Neopets.

## Tone
Maximalist retro-playful with bubbly personality; thick borders, oversized radii, and bold saturated colors evoke the nostalgic charm of early-2000s online gaming.

## Differentiation
Chunky stacked shadows and bubble-button interactions with micro-animations create a tactile, interactive feel that rewards user engagement and exploration.

## Color Palette

| Token           | OKLCH           | Role                          |
| --------------- | --------------- | ----------------------------- |
| background      | 0.975 0 0       | Warm off-white dashboard base |
| foreground      | 0.12 0 0        | Dark navy body text           |
| card            | 0.99 0.01 0     | Bubble card container         |
| primary         | 0.5 0.27 240    | Electric blue CTAs            |
| secondary       | 0.55 0.33 334   | Hot pink accents              |
| accent          | 0.65 0.24 131   | Lime green highlights         |
| destructive     | 0.55 0.26 28    | Red warnings                  |
| muted           | 0.92 0.02 0     | Soft greys for secondary UI   |

## Typography

- Display: Space Grotesk — bold, geometric, retro-gaming headings
- Body: General Sans — friendly, readable paragraph and label text
- Scale: hero `text-6xl font-bold tracking-tight`, h2 `text-4xl font-bold`, labels `text-xs font-semibold uppercase tracking-widest`, body `text-base`

## Elevation & Depth

Double-layered stacked shadows (black 20% opacity) create tactile depth; bubble-cards use `rounded-3xl` with `border-2` for chunky outlines; hover states lift with increased shadow and subtle scale animation.

## Structural Zones

| Zone    | Background          | Border          | Notes                                              |
| ------- | ------------------- | --------------- | -------------------------------------------------- |
| Header  | `bg-card border-b-2` | Electric blue   | Sticky, dark navy text, logo + profile dropdown   |
| Sidebar | `bg-muted/30`       | `border-border` | Pet selection and nav links with hover states     |
| Content | `bg-background`     | —               | Pet showcase, inventory, games in bubble cards    |
| Footer  | `bg-muted/20`       | `border-t-2`    | Copyright, links in small text                    |

## Spacing & Rhythm

Section gaps at `md:gap-6`, card padding `p-6`, inventory grid `grid-cols-2 sm:grid-cols-3 md:grid-cols-4`, button padding `px-6 py-3` with `rounded-full`.

## Component Patterns

- Buttons: `bubble-button` — electric blue bg, chunky border, scale-up on hover, shadow-lift
- Cards: `bubble-card` — rounded-3xl, border-2, shadow-xl, bg-card with subtle gradient overlay
- Badges: `inline-block px-4 py-1 rounded-full text-xs font-bold bg-accent text-accent-foreground`
- Inventory items: square tiles with rounded-2xl, icon/image centered, label below

## Motion

- Entrance: fade-in + slide-up (0.3s ease-out)
- Hover: scale-105 shadow-lift for buttons, color shift for card backgrounds
- Decorative: pet sprite animates with gentle bounce; item collection triggers pulse animation

## Constraints

- OKLCH-only colors; no hex or rgb literals in components
- Minimum 32px border-radius on primary interactive elements
- All shadows use stacked black 20% opacity
- No gradients beyond card accent overlays
- Typography strictly Space Grotesk (display) + General Sans (body)

## Signature Detail

Bubble buttons with chunky borders and playful scale animations on interaction create a tactile, game-like UI that invites clicking and exploration.
