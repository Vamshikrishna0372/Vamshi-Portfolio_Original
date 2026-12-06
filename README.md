# Nagula Vamshikrishna — Portfolio v2.0

Production developer portfolio for **Nagula Vamshikrishna** (Full-Stack Software Engineer), live at [https://nagulavamshikrishna.vercel.app](https://nagulavamshikrishna.vercel.app).

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion
- **Typography & Aesthetic:** Inter + JetBrains Mono on an obsidian-slate glass palette (`#060913` / `#0B1120`) with cyan (`#38BDF8`) and indigo (`#6366F1`) accents
- **Contact Backend:** Node.js, Express, Nodemailer / SendGrid (`server.js`)
- **PDF Resume Export:** Static `Resume.pdf` download + client-side `html2pdf.js` export

## Key Features

- **3D Spatial Design System:** Spring-damped `TiltCard` (`±6deg` clamp, radial specular spotlight, automatic `(hover: none)` touch fallback), `SpatialReveal`, and `FloatingLayer3D` depth primitives.
- **Mobile-First Navigation:** `375px` baseline with a compact sticky mobile top bar, `>= 44px × 44px` floating bottom glassmorphic dock (`layoutId` indicator), and a sticky desktop scroll-spy header.
- **2-Tier Flagship Projects Bento:** Filterable showcase (`All`, `Flagship`, `Full-Stack`, `AI & CV`) with 4 Tier 1 Flagship platforms, 7 Tier 2 systems, and an interactive **System Architecture** inspection modal.
- **Verified Credentials & Interactive Resume:** Domain-filtered skills matrix, dual-track Experience & Education timelines, verified Achievement & Certification proof links, and an interactive Resume viewer (`#resume`).

## Local Setup

```bash
npm install
npm run dev
```

To run both the Vite frontend and the Express contact server locally:

```bash
npm run dev:all
```

### Build & Type Check

```bash
npm run build
npx tsc --noEmit
```

## Documentation

- [ARCHITECTURE_AND_UI_SPEC.md](./ARCHITECTURE_AND_UI_SPEC.md) — Spatial design tokens, 3D motion physics, responsive navigation, and section architecture.
- [PORTFOLIO_DATA.md](./PORTFOLIO_DATA.md) — Single source of truth for verified links, academics, experience, achievements, certifications, and projects.
