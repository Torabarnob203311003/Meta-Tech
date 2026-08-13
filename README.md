# Meta-Tech — Company Website

Thank you again for giving me this opportunity to complete the technical assessment.

I have completed the Meta Tech LLC single-page marketing website, including the responsive UI implementation, animations, service sections, frontend-backend integration, and deployment setup.

I have included all the relevant project details, technologies, implementation approach, and other information below for your review.

Thank you for your time and consideration. I truly appreciate the opportunity and look forward to hearing your feedback.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Key Features](#-key-features)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Architecture & Data Flow](#-architecture--data-flow)
- [Styling & Theming](#-styling--theming)
- [Animations](#-animations)
- [Browser Support](#-browser-support)
- [License](#-license)

---

## 🛠 Tech Stack

| Category | Technology | Purpose |
| --- | --- | --- |
| **UI Framework** | [React 19](https://react.dev) | Component-based front-end rendering |
| **Build Tooling** | [Vite 8](https://vitejs.dev) | Development server, HMR, and production bundling |
| **Language** | JavaScript (JSX) + ES Modules | Application logic and markup |
| **Styling** | [Tailwind CSS 3.4](https://tailwindcss.com) | Utility-first responsive styling |
| **CSS Processing** | [PostCSS](https://postcss.org) + [Autoprefixer](https://github.com/postcss/autoprefixer) | Transforms and vendor-prefixing for Tailwind |
| **Animations** | [Motion](https://motion.dev) (framer-motion API) + custom CSS | Scroll reveals, marquee loops, and micro-interactions |
| **State Management** | React Context API | Shared home-page content across all sections |
| **Data Fetching** | Native `fetch` + custom hooks | Loads content from the backend REST API |
| **Linting** | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Fast JavaScript/React linting |
| **Fonts** | Google Fonts — Bricolage Grotesque, Manrope, Inter, Poppins | Typography |
| **Backend (consumer)** | REST API (`/api/home`) | Supplies all page content/data |

---

## ✨ Key Features

- **Fully responsive** layout — mobile, tablet, and desktop breakpoints tuned in `src/mobile.css`.
- **Animated entrance effects** across every section (fade + slide) via a lightweight custom scroll-reveal system.
- **Mini mega-menu** for the "Solutions" dropdown with hover-revealed card images and descriptions.
- **Video modal** — the hero play button opens a lightbox that autoplays `Hey.mp4` with sound on.
- **Marquee tech-stack carousel** using framer-motion-driven infinite scroll rows.
- **Accessible** — focus-visible outlines, ARIA labels, keyboard-friendly cards, and `prefers-reduced-motion` support.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) **≥ 18** (Vite 8 requires a modern Node version)
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd Meta-Tech

# 2. Install dependencies
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in your browser.

### Create a production build

```bash
npm run build
```

The optimized output is written to the `dist/` folder.

### Preview the production build

```bash
npm run preview
```

---

## 🌱 Environment Variables

Copy the example below into a `.env` file at the project root:

```env
# Base URL of the backend REST API that supplies home-page content.
VITE_API_URL=https://meta-tech-backend.onrender.com/
```

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `https://meta-tech-backend.onrender.com/` | Base URL of the backend API. The app fetches `${VITE_API_URL}/api/home`. |

> Variables prefixed with `VITE_` are exposed to the client and bundled at build time.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module replacement |
| `npm run build` | Create an optimized production bundle in `dist/` |
| `npm run lint` | Run Oxlint across the codebase |
| `npm run preview` | Locally preview the production build |

---

## 🗂 Project Structure

```
Meta-Tech/
├── public/                  # Static public assets
├── src/
│   ├── assets/
│   │   ├── icons/           # Tech-stack & UI icons (PNG/SVG)
│   │   ├── images/          # Photos and illustration assets
│   │   ├── logos/           # Company logos
│   │   └── vedio/           # Video assets (e.g., Hey.mp4)
│   ├── components/
│   │   ├── common/          # Reusable Button, Loader, ErrorState, PlayButton
│   │   ├── Hero/            # Hero section + video modal
│   │   ├── Navbar/          # Nav bar + mega menu
│   │   ├── TrustedCompanies/# Logo trust strip
│   │   ├── About/           # About / positioning section
│   │   ├── Services/        # Services tabs + descriptions
│   │   ├── ServiceCards/    # Scrollable/grid service cards
│   │   ├── Credibility/     # Brand credibility + laptop visual
│   │   ├── TechStack/       # Animated marquee of technologies
│   │   └── Footer/          # Site footer
│   ├── hooks/               # useApi, useHomeData
│   ├── layouts/             # MainLayout page shell
│   ├── lib/                 # Utilities (e.g., scroll-reveal helper)
│   ├── pages/               # Home page
│   ├── services/            # API client (fetch wrapper)
│   ├── store/               # React Context provider
│   ├── index.css            # Global styles + Tailwind + reveal keyframes
│   ├── mobile.css           # Mobile/tablet responsive overrides
│   ├── main.jsx             # App entry point
│   └── App.jsx              # Root component
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── .oxlintrc.json
```

---

## 🏗 Architecture & Data Flow

The page is a **single React app** that renders sections from one API response:

1. **Provider** — `HomeDataProvider` (`src/store/store.jsx`) calls `getHomeData()` from the API client on mount and exposes `{ data, status, retry }` through `HomeDataContext`.
2. **Consumption** — `Home` uses `useHomeData()` and renders each section (`Navbar`, `Hero`, `TrustedCompanies`, `About`, `Services`, `Credibility`, `TechStack`, `Footer`), passing down the relevant slice of data.
3. **States** — while loading, a `Loader` is shown; on failure, an `ErrorState` with a retry button is shown.
4. **Utilities** — `src/lib/reveal.js` initializes a global scroll-reveal observer that animates `[data-reveal]` elements as they enter the viewport.

---

## 🎨 Styling & Theming

Design tokens are defined in `tailwind.config.js` and `src/index.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `primary` | `#002B22` | Dark brand green (surfaces/nav) |
| `accent` | `#21F47A` | Bright green accent (highlights/CTAs) |
| `accent-secondary` | `#16C96B` | Secondary green |
| `surface` | `#EEF1F3` | Light section background |
| `black` | `#111111` | Primary text color |

- **Fonts:** `Bricolage Grotesque` for headings, `Manrope` for body/subtext, with `Inter`/`Poppins`/`system-ui` as fallbacks.
- **Responsiveness:** Tailwind's `sm`/`md`/`lg`/`xl` breakpoints plus targeted overrides in `src/mobile.css`.

---

## ✨ Animations

- **Scroll reveal** — every section fades/slides in subtly via `[data-reveal]` attributes (`up`, `down`, `left`, `right`, `fade`) handled by `src/lib/reveal.js`. Entrance animations respect `prefers-reduced-motion`.
- **Mega-menu cards** — on hover, background images and descriptions reveal smoothly.
- **Tech marquee** — infinite horizontal logo rows driven by **Motion** (framer-motion).
- **Micro-interactions** — buttons/links get a `0.2s` transition; hover states raise cards and shift colors.

---

## 🌐 Browser Support

Targets modern evergreen browsers (Chrome, Edge, Firefox, Safari) that support ES modules, the **IntersectionObserver** API, and modern CSS. See `package.json` / `vite.config.js` for the build target.

---

## 📄 License

Private project — all rights reserved. Content and assets belong to **Meta Tech LLC**.

