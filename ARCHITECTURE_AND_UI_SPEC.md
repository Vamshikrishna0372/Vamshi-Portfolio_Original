# Architecture & UI Specification

## 1. Visual Tokens (`src/index.css`, `index.html`)

- **Base Surface:** `#060913` obsidian-slate canvas with subtle radial ambient mesh gradients (`rgba(56, 189, 248, 0.09)` and `rgba(99, 102, 241, 0.08)`).
- **Glass Surfaces:**
  - `.glass-panel`: `rgba(11, 17, 32, 0.68)`, `backdrop-filter: blur(18px)`, `1px solid rgba(255, 255, 255, 0.08)`.
  - `.glass-panel-elevated`: `rgba(15, 23, 42, 0.82)`, `backdrop-filter: blur(24px)`, `1px solid rgba(255, 255, 255, 0.14)`, `0 20px 50px -15px rgba(0, 0, 0, 0.7)`.
- **Accents:** Cyan `#38BDF8` (`--primary`) and Indigo `#6366F1` (`--secondary`).
- **Typography:** `Inter` (`400;500;600;700`) for UI & headings with `clamp()` fluid sizing; `JetBrains Mono` (`400;500;600`) for technical metadata, role subtitles, and stack badges.
- **Overflow & Motion Hygiene:** `overflow-x: hidden` on `html, body`, `overflow-x-clip` on sections/root wrapper (preserving `position: sticky`), and `<MotionConfig reducedMotion="user">` in `src/App.tsx` paired with component-level `useReducedMotion()` guards.

## 2. 3D Spatial & Motion Primitives

- **`TiltCard` (`src/components/ui/TiltCard.tsx`):**
  - Uses `useMotionValue`, `useSpring` (`stiffness: 260, damping: 24, mass: 0.6`), `useTransform`, and `useMotionTemplate` inside `perspective: 1200px` and `transformStyle: preserve-3d`.
  - Clamps pointer rotation to `±6deg` (`rotateX`, `rotateY`) with a cursor-tracked radial specular spotlight (`radial-gradient(360px circle, rgba(56, 189, 248, 0.14), transparent 80%)`).
  - Detects touch/non-hover environments via `window.matchMedia('(hover: none)')` and disables pointer-tilt math in favor of `whileTap={{ scale: 0.985 }}`.
- **`SpatialReveal` (`src/components/ui/SpatialMotion.tsx`):**
  - Viewport-triggered entrance (`opacity: 0 -> 1`, `y: 24 -> 0`, `scale: 0.98 -> 1`, `duration: 0.55s`, cubic-bezier `[0.22, 1, 0.36, 1]`).
- **`FloatingLayer3D` (`src/components/ui/SpatialMotion.tsx`):**
  - Outer static Z-offset wrapper (`translateZ(${zOffset}px)`) paired with an inner `motion.div` continuous float (`y: [-5, 5, -5]`, `duration: 6s`) with configurable `delay`.

## 3. Navigation Architecture (`src/components/Navbar.tsx`)

- **Scroll-Spy:** Tracks active section IDs (`hero`, `skills`, `experience`, `projects`, `achievements`, `resume`, `contact`) using `IntersectionObserver` + `requestAnimationFrame`-throttled scroll checks.
- **Mobile (`< 768px`):**
  - Compact sticky top header (`h-14 px-4`) with `/vk-brand.png` + `Vamshi.dev` and a `>= 44px` `Resume` pill (`#resume`).
  - Fixed floating bottom glassmorphic dock (`rounded-2xl`, safe-area padding) with 5 core items (`Home`, `Projects`, `Experience`, `Skills`, `Contact`), `>= 48px × 44px` tap targets, and Framer Motion `layoutId="mobile-nav-pill"`.
  - Root layout includes `pb-24 md:pb-0` and `BackToTop` elevates to `bottom-24 right-4 md:bottom-8 md:right-8` so nothing collides with the dock.
- **Desktop (`>= 768px`):**
  - Sticky `h-16` translucent header with brand mark, horizontal links (`layoutId="desktop-nav-underline"`), GitHub, LinkedIn, and primary `Hire / Contact` CTA.

## 4. Section Architecture (`src/pages/Index.tsx`)

- `#hero`: 3D spatial portrait stage (`Vamshi.png`) with 3 `FloatingLayer3D` chips + narrative & CTAs.
- `#about` & `#stats`: Executive summary + 4 KPI `TiltCard` modules + verified output metrics.
- `#skills` & Engineering Foundations (`#foundations`, `#tech-map`, `#build-process`, `#sdlc-workflow`): Domain-filtered matrix (`layoutId="skills-domain-pill"`) and harmonized engineering workflow sections.
- `#experience` & `#education`: Glowing cyan/indigo vertical timeline rails (`border-l border-cyan-400/30`).
- `#projects`: 2-Tier Flagship Bento (`lg:grid-cols-2`) + Engineering/AI grid (`lg:grid-cols-3`), horizontal snap-scroll filter bar (`layoutId="projects-filter-pill"`), and accessible Radix `Dialog` Architecture Inspector.
- `#achievements` & `#certifications`: Podium honors + 9 verified credential cards with external proof links.
- `#resume` (Modal) & `#contact` + `Footer`: Interactive Resume viewer (`Resume.pdf` + `html2pdf.js`) and Express/Nodemailer contact form.
