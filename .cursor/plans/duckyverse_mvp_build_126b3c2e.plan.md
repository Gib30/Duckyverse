---
name: Duckyverse MVP Build
overview: "Build a Next.js 14 App Router web app called Duckyverse from scratch: a fullscreen generative canvas that reacts to user input, with a center UI card, deterministic duck personas, and playful duck-themed visuals."
todos:
  - id: setup
    content: Initialize Next.js 14 project with App Router, TypeScript, Tailwind
    status: completed
  - id: hash
    content: Implement hash.ts with djb2 hash and visual param derivation
    status: completed
  - id: personas
    content: Create duckPersonas.ts with 5 personas and personality lines
    status: completed
  - id: card
    content: Build DuckPersonalityCard component with input and personality display
    status: completed
  - id: canvas
    content: Build DuckCanvas with particle field and animated duck
    status: completed
  - id: page
    content: Wire up page.tsx with state and layout
    status: completed
  - id: polish
    content: Add responsive styling, animations, README
    status: completed
  - id: verify
    content: Test npm run dev and verify Vercel-ready
    status: completed
isProject: false
---

# Duckyverse MVP Build Plan

## Architecture Overview

```mermaid
flowchart TB
    subgraph ui [UI Layer]
        Page[app/page.tsx]
        Card[DuckPersonalityCard]
    end
    
    subgraph canvas [Visual Layer]
        DuckCanvas[DuckCanvas]
        Particles[ParticleField]
        DuckSprite[Duck Animation]
    end
    
    subgraph logic [Logic Layer]
        Hash[hashInput]
        Personas[duckPersonas]
        VisualParams[deriveVisualParams]
    end
    
    Page --> Card
    Page --> DuckCanvas
    Card -->|input text| Hash
    Hash --> Personas
    Hash --> VisualParams
    Personas --> Card
    VisualParams --> DuckCanvas
    DuckCanvas --> Particles
    DuckCanvas --> DuckSprite
```



---

## 1. Project Setup

- Run `npx create-next-app@14` with App Router, TypeScript, Tailwind CSS, and `src/` directory
- Ensure `next.config.js` has no special config needed for static export (optional; Vercel handles Next.js by default)
- Project structure:

```
Duckyverse/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── DuckCanvas.tsx
│   │   └── DuckPersonalityCard.tsx
│   └── lib/
│       ├── hash.ts
│       └── duckPersonas.ts
├── package.json
└── README.md
```

---

## 2. Deterministic Hashing (`src/lib/hash.ts`)

- Implement a simple djb2-style string hash for deterministic output
- Same input string always yields same numeric hash
- Use hash to derive:
  - **Persona index**: `hash % 5` maps to one of 5 duck personas
  - **Personality line index**: `(hash >> 8) % N` picks a line within that persona
  - **Visual params**: extract hue, saturation, speed, distortion, particle density from hash bits

---

## 3. Duck Personas (`src/lib/duckPersonas.ts`)

Define 5 personas with arrays of personality lines:


| Persona    | Vibe                  | Example Lines                        |
| ---------- | --------------------- | ------------------------------------ |
| Mama Duck  | Wise, nurturing       | "Every duckling finds its pond."     |
| Carl / DDD | Chaotic, funny, degen | "WAGMI, quack."                      |
| Sage Duck  | Philosophical         | "To float is to accept the current." |
| Rage Duck  | Intense but poetic    | "The pond burns. So do we."          |
| Zen Duck   | Calm, grounded        | "Still water. Still mind."           |


Each persona gets 5-8 lines. Hash selects persona and line index deterministically.

---

## 4. Visual Parameters (derived from hash)

From the hash, derive:

- **Hue** (0-360): primary color for particles and mood
- **Speed**: particle motion, duck wobble frequency
- **Distortion**: wave/ripple intensity
- **Particle density**: number of background particles
- **Breathing rate**: duck scale pulse speed

Map hash bits to ranges so different words produce noticeably different visuals.

---

## 5. DuckPersonalityCard Component

- Centered card with semi-transparent background (glassmorphism)
- Title: "DUCKYVERSE"
- Input: placeholder "Type a word, mood, or thought..."
- Personality line displayed below input, updates on change (debounced ~300ms)
- Props: `input`, `onInputChange`, `personalityLine`, `personaName`
- Mobile responsive: full width on small screens, max-width ~400px centered

---

## 6. DuckCanvas Component

- Fullscreen canvas (100vw x 100vh), fixed position, behind the card
- **Client component** (`"use client"`) for canvas and hooks
- Receives `input` (or hashed params) as prop; re-renders when input changes
- **Particle field**: 50-150 particles (density from hash), floating, color from hue
- **Duck sprite**: Simple SVG or canvas-drawn duck (ellipse body, small head, beak)
  - Floating: gentle sine-wave Y offset
  - Wobbling: rotation oscillates
  - Pulsing/breathing: scale oscillates
  - All driven by `requestAnimationFrame` and time + hash-derived params
- **Mood overlay**: optional gradient or tint based on hue
- Clean up animation frame on unmount

---

## 7. Main Page (`src/app/page.tsx`)

- Client component (or wrapper) to hold shared state: `input` string
- Lifts state so both `DuckPersonalityCard` and `DuckCanvas` receive it
- Layout: fullscreen container, canvas absolute/fixed behind, card centered with flex
- Pass `input` to both components; they use `hash(input)` internally or receive pre-computed params

---

## 8. Styling and Polish

- **globals.css**: Reset, full-height body, overflow hidden
- **Tailwind**: Card styling, input styling, responsive padding
- **Animations**: CSS transitions for personality line fade, smooth input focus
- **Mobile**: Touch-friendly input, card doesn’t overflow viewport

---

## 9. README

- `npm install` then `npm run dev`
- Open `http://localhost:3000`
- Deploy to Vercel: connect repo, auto-detect Next.js, deploy

---

## Key Technical Decisions


| Decision           | Choice                 | Rationale                                                    |
| ------------------ | ---------------------- | ------------------------------------------------------------ |
| Canvas vs Three.js | Canvas API             | Lighter, no extra deps, sufficient for 2D particles and duck |
| Duck rendering     | Canvas-drawn shapes    | No image assets; simple ellipse + arc for duck               |
| State              | React useState in page | Single source of truth for input                             |
| Hash               | djb2-style             | Fast, deterministic, good distribution                       |


---

## File-by-File Summary


| File                                     | Purpose                                      |
| ---------------------------------------- | -------------------------------------------- |
| `src/app/layout.tsx`                     | Root layout, metadata, font                  |
| `src/app/page.tsx`                       | Main page, state, composes Card + Canvas     |
| `src/app/globals.css`                    | Base styles                                  |
| `src/components/DuckPersonalityCard.tsx` | Center card, input, personality line         |
| `src/components/DuckCanvas.tsx`          | Fullscreen canvas, particles, duck animation |
| `src/lib/hash.ts`                        | Deterministic hash + param derivation        |
| `src/lib/duckPersonas.ts`                | Persona definitions and personality lines    |


