# Zentuerly Website - AI Agent Instructions

## Architecture Overview

This is a React single-page application (SPA) built with Vite, featuring a company website for Zentuerly. The app uses React Router for client-side routing, with all pages nested under a shared layout (`App.jsx`) that includes a persistent `Navbar` and `Footer`.

- **Key Structure**:

  - `src/pages/`: Page components (e.g., `Home.jsx`, `About.jsx`) composed of reusable components from `src/components/`.
  - `src/components/`: Reusable UI components (e.g., `HeroSection.jsx`, `PartnerLogos.jsx`).
  - `src/hooks/`: Custom hooks like `useScrollReveal.js` for intersection observer-based animations.
  - `src/styles/`: Global CSS with Tailwind utilities and custom hero element styles.
  - `src/assets/`: Static assets organized by type (bg, logos).

- **Data Flow**: Static content only; no API integrations or state management libraries. Components receive props or use local state/hooks for interactivity.

- **Why This Structure**: Modular component-based design allows easy reuse across pages. Shared layout reduces duplication. Tailwind enables rapid styling without separate CSS files for most components.

## Developer Workflows

- **Development**: Run `npm run dev` to start Vite dev server with HMR.
- **Build**: Use `npm run build` for production build (outputs to `dist/`).
- **Linting**: Execute `npm run lint` to check with ESLint (includes React hooks and refresh plugins).
- **Preview**: After build, `npm run preview` serves the production build locally.
- **No Tests**: Project lacks test setup; validate changes manually via dev server.

## Project-Specific Conventions

- **Styling**: Heavy use of Tailwind CSS with custom theme extensions (e.g., `cyanAccent: '#00c4d6'` in `tailwind.config.js`). Prefer utility classes over custom CSS; use `global.css` for decorative elements like `.hero-stars`.
- **Components**: Functional components with hooks. Use `useScrollReveal` hook for fade-up animations on scroll (e.g., in `HeroSection.jsx`).
- **Navigation**: `NavLink` from React Router for active link styling (e.g., in `Navbar.jsx`). Dropdowns use mouse enter/leave for desktop.
- **Colors**: Consistent dark theme (`bg-[#031520]`) with accent cyan (`#00c4d6`). Use CSS custom properties like `--accent` sparingly.
- **Animations**: Framer Motion for complex animations (imported but minimally used); Intersection Observer for simple reveals.
- **File Naming**: PascalCase for components (e.g., `HeroSection.jsx`), camelCase for hooks (e.g., `useScrollReveal.js`).
- **Imports**: Relative imports within `src/`; external deps from `node_modules`.

## Integration Points

- **External Dependencies**: React Router for routing, Framer Motion for animations, Lucide React for icons, Three.js (potentially for 3D elements, not yet implemented).
- **Assets**: Public assets in `public/` (e.g., `/logo-temp.svg`), src assets in `src/assets/` with subfolders.
- **No Backend**: Static site; deploy via Vite build output.

Reference: [App.jsx](src/App.jsx) for layout, [router.jsx](src/router.jsx) for routes, [tailwind.config.js](tailwind.config.js) for styling config.</content>
<parameter name="filePath">d:\zentuerly-website\.github\copilot-instructions.md
