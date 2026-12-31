---
name: CJ Lab
description: A developer's lab on a neon island. Flat colour fields, thick black lines, rounded type.
colors:
  night: "#07070f"
  violet: "#2a0f5c"
  pink: "#ff2e88"
  cyan: "#00e5ff"
  deep: "#00b4e6"
  yellow: "#f7f32e"
  purple: "#b14cff"
  white: "#ffffff"
typography:
  display:
    fontFamily: "M PLUS Rounded 1c, Arial Rounded MT Bold, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 82px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  section:
    fontSize: "clamp(38px, 5vw, 64px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  heading:
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.15
  sub:
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.25
  lead:
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  shot: "28px"
  tube: "56px"
  pill: "999px"
components:
  button:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-hover:
    textColor: "{colors.night}"
  button-neon:
    backgroundColor: "{colors.night}"
    textColor: "{colors.yellow}"
    rounded: "{rounded.pill}"
  pill:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "3px 14px"
---

# Design System: CJ Lab

## Overview

**Creative North Star: "The Island in the Flask"**

The lab flask holds a tropical night, and it floats on the sea in front of the page. The home page is one trip: pink sky, into the sea, ashore on the pink island, through the night, and out into a yellow morning.

Everything is flat. Colour owns whole regions, black does the drawing, and rounded type keeps it friendly. The one glowing thing is the neon CJ Lab sign.

**Key Characteristics:**
- Full-width colour fields joined by waves, or by the island
- Thick black outlines and rules, 5 to 7px
- One rounded typeface in two weights
- Palms, sea and flask drawn as flat SVG

## Colors

Saturated tropical neon, held together by near-black.

### Primary
- **Sky Pink** (#ff2e88): the hero, case-study headers, the experience island.
- **Sea Cyan** (#00e5ff): projects, case-study facts, the "Me" tube.
- **Sun Yellow** (#f7f32e): contact, the sun, headings on night, the neon sign.

### Secondary
- **Deep Water** (#00b4e6): services, the back wave.
- **Flask Night** (#2a0f5c): certificates, the inside of the flask, code blocks.
- **Palm Purple** (#b14cff): palm fronds, gallery frames, the 404 sea. Drawing only, never text.

### Neutral
- **Night** (#07070f): all text on bright fields, all outlines, the night sections, the footer.
- **White** (#ffffff): text on night and violet.

### Named Rules
**The Two Inks Rule.** Text is night on bright fields. On night and violet it is white, with yellow for headings and links. No greys and no tinted text.

## Typography

**Font:** M PLUS Rounded 1c, self-hosted Latin files in `app/fonts/`, weights 500 and 800.

### Hierarchy
- **Display** (800, clamp(38px, 5.4vw, 82px), 1.05): hero, 404, next project.
- **Section** (800, clamp(38px, 5vw, 64px), 1.05): one per colour field.
- **Heading** (800, 30px) and **Sub** (800, 24px): projects, services, roles, certificates.
- **Lead** (500, 19px) and **Body** (500, 18px, up to 38em): everything else. Nothing is smaller than 17px.

## Layout

Content sits in a 1240px container with a clamp(20px, 5vw, 64px) gutter. Fields use clamp(56px, 6vw, 88px) of vertical padding. Breakpoints: 640, 768 and 1024px; the full navigation appears at 1024px. Services, experience and case-study text put the label on the left and the content on the right.

## Elevation & Depth

No shadows. Depth comes from overlap: waves pass in front of the flask, and fields meet at a wave. The neon sign's glow is stacked translucent strokes, used on the logo only.

## Shapes

Buttons and status labels are pills. Screenshots have 28px corners and a 7px night border. Rows are separated by 7px night rules. Waves repeat every 200px.

## Components

### Buttons
Solid and tactile: 52px high, 5px border, weight 800. Hover swaps fill and outline; pressing scales to 0.96. `btn-outline` is the secondary action.

### Text links
Weight 800 with a 3px underline that thickens and drops on hover.

### Navigation
At the top of a page, the logo sits in a black pill and the links sit on the field. After scrolling, the bar turns night with a yellow current section. Below 1024px, a Menu button opens a full-screen list.

### Project piece
Bordered screenshot, title, status pill and year, description, links. The whole piece opens the case study.

### The two tubes
AI's part of each step is an empty yellow glass tube; Cirilo's part is a full cyan one. Stacks into boxes below 1024px.

### Signature: the flask
It bobs in the hero with its liquid staying level. Clicking it dives into the liquid, which becomes the cyan field of the projects section. The neon sign draws itself as an intro once per session; any key, tap, scroll or the Skip button ends it. Neither runs with reduced motion. "Pause motion" beside the sea stops every loop on the site and is remembered; any new loop must stop with it.

## Do's and Don'ts

### Do:
- **Do** give each new section one colour field, and join the sea and the purple certificates field with `WaveEdge`.
- **Do** draw new art from the shapes in `components/lab/art.tsx`.
- **Do** use a 4px focus outline that contrasts with the field.

### Don't:
- **Don't** add shadows, gradients or glass.
- **Don't** set text in purple, or yellow text on a bright field.
- **Don't** bring back terminal labels, monospace headings or blueprint grids.
- **Don't** let a layout animation run when reduced motion is on.
