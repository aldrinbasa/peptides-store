# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.
It defines both the project architecture and the standards Claude must enforce on every task.

---

## Commands

```bash
npm run dev        # Start dev server (Vite HMR)
npm run build      # Type-check + production build (tsc -b && vite build)
npm run lint       # Run ESLint
npm run preview    # Preview production build
```

> No test runner is configured. Do not add test files until a testing strategy is decided.

---

## Architecture

### Entry Point & App Shell

`src/main.tsx` mounts `<App />`. `src/app/App.tsx` wraps everything in `<Providers>`
(from `src/app/providers.tsx`) which sets up:

1. `<CartProvider>` — cart state with localStorage persistence
2. `<RouterProvider>` — React Router v7 browser router (defined in `src/router.tsx`)
3. `<CartDrawer />` — rendered outside the router so it overlays all pages

All pages are wrapped in `<SiteLayout>` (Header + max-width container + Footer)
directly in the route definitions inside `src/router.tsx`.

### State Management

Cart state is managed via React Context (`src/context/`):

- `CartContext.tsx` — defines the context type
- `CartProvider.tsx` — implements state with `useState`, persists to `localStorage`
- `useCart.tsx` — consumer hook, throws if used outside provider

> Zustand is listed as a dependency but is **not used**. See Known Tech Debt.

### Data Layer

All product data is static — defined in `src/data/products.ts` as a typed array of `Product`.
There is no backend or API integration; the checkout flow (`CheckoutModal`) simulates a
submission with `setTimeout`. COA data lives in `src/data/coa.ts`.

### Models

Plain TypeScript types in `src/models/`:

- `Product` — id, name, description, price, image, category, inStock
- `CartItem` — `{ product: Product; quantity: number }`
- `Order` — id, items, total, createdAt

### Styling

Tailwind CSS v3 with CSS custom properties for theming. Design tokens are set in
`src/index.css` under `:root` and mapped to Tailwind colors in `tailwind.config.js`.

| Token             | Tailwind Class    | Usage                |
| ----------------- | ----------------- | -------------------- |
| `--color-bg`      | `bg-background`   | Page background      |
| `--color-surface` | `bg-surface`      | Cards, modals        |
| `--color-fg`      | `text-foreground` | Primary text         |
| `--color-primary` | `bg-primary`      | Brand blue (#2b4fd1) |
| `--color-muted`   | `text-muted`      | Secondary text       |
| `--color-accent`  | `bg-accent`       | Highlight (#0ea5e9)  |

Modal/drawer animations are defined as CSS `@keyframes` in `src/index.css` and applied
via class names (`animate-overlay`, `animate-slide-in`, `animate-modal-scale`).
The `@radix-ui/react-dialog` `data-state` attribute triggers enter/exit animations.

### Path Alias

`@/` maps to `src/` (configured via Vite). Always use `@/` for imports — no relative
`../../` climbing beyond one level.

### Key Components

- `CartDrawer` — slides in from right, uses Radix Dialog, contains `CheckoutModal`
- `ProductDetailsModal` — product detail overlay, uses Radix Dialog
- `CheckoutModal` — multi-step form (customer info → address → shipping/promo) with
  Philippine address fields (Barangay, Region, City)
- `ProductGrid` + `ProductCard` — display filtered products; clicking a card calls
  `onProductClick` to open `ProductDetailsModal`
- `SidebarFilters` + `CategoryChips` — client-side filtering on Products page

### Pages

| Route         | Page                                 |
| ------------- | ------------------------------------ |
| `/`           | Home (featured carousel, link cards) |
| `/products`   | Product listing with filters         |
| `/coa`        | Certificates of Analysis             |
| `/faq`        | FAQ accordion                        |
| `/calculator` | Dosage calculator                    |
| `/guides`     | Usage guides                         |
| `/articles`   | Articles                             |
| `/contact`    | Contact form                         |
| `/track`      | Order tracking                       |

---

## Folder Structure

```
src/
  app/             # App shell, Providers, root wrappers
  assets/          # Images, fonts, icons
  components/
    ui/            # Generic reusable UI (Button, Badge, Modal wrappers, etc.)
  context/         # React Context definitions and providers
  data/            # Static data (products, COA)
  features/        # Feature-scoped components (co-located with their logic)
  hooks/           # Shared custom hooks (prefix: use)
  models/          # TypeScript types/interfaces
  pages/           # Route-level page components
  router.tsx       # Route definitions
  constants/       # App-wide magic strings and values
  utils/           # Pure helper functions
  index.css        # Global styles, design tokens, animations
  main.tsx         # App entry point
```

---

## Code Standards

These apply to **all new and refactored code**. Do not deviate without flagging it.

### Components

- Functional components only — no class components
- Named exports for all components
- Default export only for page-level route components (files in `src/pages/`)
- Destructure props at the function signature level:

  ```tsx
  // ✅ correct
  const ProductCard = ({ name, price, inStock }: ProductCardProps) => {};

  // ❌ wrong
  const ProductCard = (props: ProductCardProps) => {
    const { name } = props;
  };
  ```

- Keep components under ~150 lines — extract logic into hooks or split into sub-components
- No business logic inside JSX — extract to handler functions above the `return`
- No inline styles — Tailwind utility classes only

### TypeScript

- Always type component props with a named interface (`ComponentNameProps`)
- No use of `any` — use `unknown` and narrow, or define a proper type
- Prefer `type` for unions/primitives, `interface` for object shapes

### Tailwind

- Always use design tokens, not raw Tailwind colors:

  ```tsx
  // ✅ correct
  <div className="bg-surface text-foreground border-primary" />

  // ❌ wrong
  <div className="bg-white text-gray-900 border-blue-600" />
  ```

- Group Tailwind classes: layout → spacing → sizing → color → typography → state

### Hooks

- All custom hooks live in `src/hooks/`
- Always prefix with `use` (e.g. `useCart`, `useProductFilter`)
- A hook should do one thing — split if it grows complex

### Constants

- Magic strings and numbers go in `src/constants/`
- Use SCREAMING_SNAKE_CASE:
  ```ts
  export const COURIERS = ["J&T", "JRS", "LBC", "2GO"] as const;
  export const FREE_SHIPPING_THRESHOLD = 1500;
  ```

### Naming Conventions

| Type             | Convention               | Example                        |
| ---------------- | ------------------------ | ------------------------------ |
| Components       | PascalCase               | `ProductCard.tsx`              |
| Hooks            | camelCase + `use` prefix | `useCart.ts`                   |
| Utils/helpers    | camelCase                | `formatPrice.ts`               |
| Constants        | SCREAMING_SNAKE_CASE     | `MAX_QUANTITY`                 |
| Types/Interfaces | PascalCase               | `CartItem`, `ProductCardProps` |
| CSS Modules      | ComponentName.module.css | `ProductCard.module.css`       |

### General

- No `console.log` in committed code — use proper error handling
- No unused imports or variables
- Prefer `const` over `let`; never use `var`
- Async functions must handle errors with try/catch or `.catch()`

---

## Radix UI Patterns

All modals and dialogs use `@radix-ui/react-dialog`. Do not introduce other modal
libraries. Follow existing `CartDrawer` and `ProductDetailsModal` as the reference
implementation for:

- Trigger / Content / Overlay structure
- `data-state` animation hooks
- Accessible close button placement

---

## Domain Context

This is a Philippine e-commerce storefront. Keep this in mind when modifying
checkout, shipping, or address logic:

- Address fields: Barangay, City/Municipality, Province, Region
- Supported couriers: J&T, JRS, LBC, 2GO
- Currency: PHP (₱)
- Any pricing/threshold logic assumes Philippine Peso

---

## Known Tech Debt

These are existing issues Claude should be aware of and should **not replicate**:

| Issue                                             | Status | Guidance                                                                     |
| ------------------------------------------------- | ------ | ---------------------------------------------------------------------------- |
| `zustand` is a listed dependency but unused       | Open   | Do not add Zustand usage; use CartContext pattern until migration is planned |
| Checkout uses `setTimeout` to simulate submission | Open   | Not production-ready; flag if touching this code                             |
| No test runner configured                         | Open   | Do not add test files yet                                                    |
| Static product data in `src/data/`                | Open   | Future API integration will replace this; don't hardcode new products        |

---

## How to Work With Claude

### When building a new feature

1. Check if a similar pattern already exists — follow it before inventing a new one
2. Reuse existing components from `src/components/ui/` before creating new ones
3. Flag any necessary deviation from these standards and explain why

### When refactoring

- Do not change behavior — only structure and style
- Update all import paths after any file moves
- Note if a change resolves a Known Tech Debt item

### Preferred prompt patterns

- _"Following CLAUDE.md standards, build a [feature]. Reuse existing patterns where possible."_
- _"Refactor [file] to comply with CLAUDE.md. Flag any tech debt you encounter."_
- _"Review [file] against our code standards. List violations before fixing them."_
