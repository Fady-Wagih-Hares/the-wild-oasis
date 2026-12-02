# The Wild Oasis — Hotel Operations & Property Management System

![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-FF4154?logo=reactquery&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?logo=reactrouter&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled_Components-v6-DB7093?logo=styledcomponents&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres_%7C_Auth_%7C_Storage-3ECF8E?logo=supabase&logoColor=white)

**The Wild Oasis** is an internal, staff-facing hotel management Single-Page Application (SPA) engineered with **React 19**, **TanStack React Query v5**, **Styled Components v6**, and **Supabase**. It provides boutique hotel staff with a unified back-office workspace to oversee daily arrivals and departures, manage cabin inventory, process guest check-ins and check-outs, analyze revenue and occupancy metrics, administer staff accounts, and configure global property rules.

---

## Table of Contents

1. [Executive Overview](#1-executive-overview)
2. [Core Functional Modules](#2-core-functional-modules)
3. [Tech Stack](#3-tech-stack)
4. [Frontend Architecture & Design Patterns](#4-frontend-architecture--design-patterns)
5. [State Management Strategy](#5-state-management-strategy)
6. [Project Directory Structure](#6-project-directory-structure)
7. [Routing & Access Control](#7-routing--access-control)
8. [Performance Optimization, Code Splitting & Production Build](#8-performance-optimization-code-splitting--production-build)
9. [Design System, Dark Mode & Responsive Layout](#9-design-system-dark-mode--responsive-layout)
10. [Supabase Backend Specification](#10-supabase-backend-specification)
11. [Getting Started](#11-getting-started)
12. [Seeding Sample Data](#12-seeding-sample-data)
13. [Available Scripts](#13-available-scripts)
14. [Engineering Notes & Roadmap](#14-engineering-notes--roadmap)

---

## 1. Executive Overview

Designed exclusively for authenticated hotel employees, **The Wild Oasis** centralizes day-to-day property operations without requiring custom backend server maintenance:

- **Operational Clarity:** Real-time visibility into today's unconfirmed arrivals and checked-in departures directly from the main dashboard.
- **URL-Driven Workflows:** Filters, sorting rules, pagination cursors, and analytics date windows live in URL search parameters—making operational views bookmarkable, shareable across staff, and resilient across browser navigation.
- **On-Demand Route Code Splitting:** Every page route is dynamically loaded via `React.lazy()` and `<Suspense>`, isolating heavy visualization bundles (such as Recharts on `/dashboard`) from initial login and operational views.
- **Zero-Trust Route Protection:** Public access is restricted to `/login`. New employee accounts can only be provisioned from inside the authenticated `/users` view.
- **Adaptive & Theme-Aware UI:** Built on a centralized CSS Custom Properties design token layer supporting instant Light/Dark mode switching and responsive layouts across desktop monitors, laptops, tablets, and mobile phones.

---

## 2. Core Functional Modules

### Analytics Dashboard (`/dashboard`)
- **Time-Window Filtering:** Toggle metrics across the **Last 7**, **30**, or **90 days** (`?last=7|30|90`).
- **KPI Summary Cards (`Statistics`):**
  - **Bookings:** Total bookings created within the selected period.
  - **Sales:** Aggregate revenue formatted in USD.
  - **Check-ins:** Count of confirmed stays (`checked-in` or `checked-out`).
  - **Occupancy Rate:** Computed as $\frac{\sum \text{Confirmed Stay Nights}}{\text{Selected Days} \times \text{Total Cabins}}$.
- **Today's Front-Desk Activity (`TodayActivity`):** Live feed querying bookings that are either `unconfirmed` starting today (*Arriving*) or `checked-in` ending today (*Departing*), complete with guest nationality flags and one-click **Check In** / **Check Out** triggers.
- **Stay Duration Summary (`DurationChart`):** Theme-aware Recharts donut chart grouping confirmed stays into duration buckets (`1`, `2`, `3`, `4–5`, `6–7`, `8–14`, `15–21`, and `21+` nights).
- **Sales Trend Visualization (`SalesChart`):** Theme-aware Recharts area chart plotting daily **Total Sales** against **Extras (Breakfast) Sales** across the active date interval.

### Bookings Management (`/bookings` & `/bookings/:bookingId`)
- **Server-Side Filtering, Sorting & Pagination:** Queries only the required slice (`PAGE_SIZE = 10`) from Supabase using `.eq()`, `.order()`, and `.range(from, to)` with exact row counts.
- **Proactive Pagination Prefetching:** `useBookings` prefetches `page + 1` and `page - 1` into the React Query cache so page transitions feel instantaneous.
- **Contextual Row Menus:** Floating portal-rendered action menus (`See Details`, `Check In`, `Check Out`, `Delete Booking`).
- **Comprehensive Booking Detail (`BookingDataBox`):** Displays cabin assignment, stay dates with relative time distance, guest contact details, country flag, national ID, special observations, breakfast status, and a semantic payment banner (`Paid` vs. `Will pay at property`).

### Check-In & Check-Out Engine (`/check-in/:bookingId`)
- **Mandatory Payment Verification:** Check-in submission remains locked until staff explicitly confirm total payment receipt.
- **Dynamic Breakfast Upsell:** If a booking does not yet include breakfast, staff can toggle an optional add-on calculated dynamically as:
  $$\text{Optional Breakfast} = \text{breakfastPrice} \times \text{numNights} \times \text{numGuests}$$
  Toggling breakfast recalculates the total due and resets the payment confirmation checkbox to prevent accidental undercharging.
- **One-Click Check-Out:** Transitions booking status to `checked-out` from the Booking Detail page, Bookings Table menu, or Today's Activity widget.

### Cabin Inventory (`/cabins`)
- **Full CRUD + Instant Duplication:** Create, edit, duplicate (`Copy Of <Cabin Name>`, guarded against concurrent clicks while `isCreated` is pending), and delete cabins with confirmation modals.
- **Client-Side Filtering & Sorting:** Filter by discount availability (`All`, `No Discount`, `With Discount`) and sort by `name`, `regularPrice`, or `maxCapacity` in ascending or descending order.
- **Transactional Image Upload:** Uploads cabin photos to Supabase Storage (`cabin-images` bucket). If file storage fails after row insertion, `createEditCabin` automatically rolls back and deletes the newly created database record.
- **Cross-Field Validation:** Powered by `react-hook-form`, enforcing required fields, minimum capacity/pricing, and validating that `discount <= regularPrice`.

### Staff Authentication & Account Self-Service (`/login`, `/users`, `/account`)
- **Session Lifecycle:** Production-clean email/password login (`LoginForm` with empty initial state and password-manager `autoComplete` hints) via Supabase Auth, persisted sessions re-verified through `supabase.auth.getSession()` + `getUser()`, and full React Query cache purge (`queryClient.removeQueries()`) upon logout.
- **Internal Staff Onboarding (`/users`):** Protected registration form (`SignupForm`) with email regex and password confirmation checks so only logged-in staff can onboard teammates.
- **Profile & Security Updates (`/account`):** Separate forms for updating display name + uploading profile avatars (`avatars` bucket) and rotating account passwords.

### Property Settings (`/settings`)
- **Inline Blur-to-Save UX:** Updates global hotel rules (`Minimum nights/booking`, `Maximum nights/booking`, `Maximum guests/booking`, and `Breakfast price`) immediately on field `onBlur` without requiring a submit button.

---

## 3. Tech Stack

| Layer | Technology | Version | Architectural Role |
| :--- | :--- | :--- | :--- |
| **Core UI** | React | `^19.3.1` | Component model, `React.lazy` & `Suspense`, hooks, portals, strict mode |
| **Build Tool** | Vite | `^8.3.5` | Dev server, Rollup-based route chunk splitting, hashed `dist/` builds |
| **Routing** | React Router DOM | `^7.18.5` | Declarative nested layouts, URL search param state, guards |
| **Server State** | TanStack React Query | `^5.105.2` | Async caching, invalidation, mutations, pagination prefetching |
| **Styling** | Styled Components | `^6.6.0` | Scoped CSS-in-JS, global design tokens, responsive media queries |
| **Backend (BaaS)** | Supabase JS | `^2.118.0` | PostgreSQL queries, Auth sessions, public Storage buckets |
| **Forms** | React Hook Form | `^7.91.0` | Performant form registration, cross-field validation, error state |
| **Data Viz** | Recharts | `^3.11.3` | Responsive SVG area and donut charts |
| **Date Utilities** | date-fns | `^4.4.0` | ISO parsing, date intervals, relative human-readable formatting |
| **Notifications** | React Hot Toast | `^2.6.1` | Non-blocking toast feedback for mutations and auth actions |
| **Resilience** | React Error Boundary | `^6.1.6` | Graceful top-level rendering crash recovery |
| **Icons** | React Icons (`hi`, `hi2`, `bi`) | `^5.7.0` | Heroicons & BoxIcons vector iconography |

---

## 4. Frontend Architecture & Design Patterns

### Feature-Sliced Domain Architecture
Code is partitioned by **business domain** inside `src/features/` (`authentication`, `bookings`, `cabins`, `check-in-out`, `dashboard`, `settings`) while domain-agnostic primitives reside in `src/ui/`. Route components inside `src/pages/` remain intentionally thin—containing zero data-fetching logic or side effects—and simply compose feature containers.

### Layered Data Flow

```mermaid
flowchart LR
    UI["Pages & Feature Views\n(React Components)"]
    Hooks["Custom Domain Hooks\n(useBookings, useEditCabin, ...)"]
    RQ["TanStack Query Cache\n(QueryClient)"]
    API["Service Layer\n(src/services/api*.js)"]
    SB[("Supabase\nPostgres • Auth • Storage")]

    UI -->|Read state / Trigger mutate| Hooks
    Hooks <-->|Cache, Invalidate, Prefetch| RQ
    RQ -->|queryFn / mutationFn| API
    API <-->|HTTPS / JWT / RLS| SB
```

### Advanced Component Patterns

1. **Compound Component Pattern (`Modal`, `Table`, `Menus`)**
   Complex UI widgets expose cohesive sub-components coordinated via private React Contexts rather than prop-drilling configuration objects:
   - `Modal`: `<Modal>` -> `<Modal.Open opens="cabin-form">` + `<Modal.Window name="cabin-form">` (uses `cloneElement` to wire `onClick` and `onCloseModal` seamlessly).
   - `Table`: `<Table columns="...">` -> `<Table.Header>`, `<Table.Body>`, `<Table.Row>`, `<Table.Footer>` (shares CSS Grid column templates via `TableContext`).
   - `Menus`: `<Menus>` -> `<Menus.Menu>`, `<Menus.Toggle>`, `<Menus.List>`, `<Menus.Button>` (tracks the single active dropdown ID and viewport coordinates).

2. **Render Props Pattern (`Table.Body`)**
   `<Table.Body data={sortedCabins} render={(cabin) => <CabinRow key={cabin.id} cabin={cabin} />} />` delegates item instantiation to the caller while centralizing empty-dataset fallback rendering.

3. **React Portals & Capture-Phase Outside-Click Detection**
   - Both `Modal.Window` and `Menus.List` mount via `createPortal(..., document.body)` so parent containers with `overflow` rules never clip overlays.
   - `useOutSideClick(handler, listenCapturing = true)` attaches `click` listeners in the **DOM capture phase** (`true`), preventing newly opened modals from immediately closing during the same click event's bubbling phase.
   - `Menus.List` listens to capture-phase `scroll` events across `window` so floating context menus automatically dismiss if any ancestor container scrolls.

---

## 5. State Management Strategy

Rather than introducing a monolithic client store (e.g., Redux), state is segregated strictly by **ownership and lifecycle**:

| State Category | Solution | Examples in Codebase |
| :--- | :--- | :--- |
| **Remote Server State** | `@tanstack/react-query` | Cabins, bookings, stays, today's activities, authenticated user, hotel settings |
| **Shareable UI / Query State** | URL Search Params (`useSearchParams`) | `?status=checked-in`, `?sortBy=totalPrice-desc`, `?page=2`, `?discount=with-discount`, `?last=30` |
| **Global Client Theme State** | React Context + `localStorage` | `DarkModeContext` (`isDarkMode` initialized via `window.matchMedia('(prefers-color-scheme: dark)')`) |
| **Complex Form State** | `react-hook-form` | `CreateCabinForm`, `SignupForm`, `UpdatePasswordForm` |
| **Ephemeral Local UI State** | `useState` / Compound Context | Active modal window name, open row menu ID, check-in confirmation checkboxes |

---

## 6. Project Directory Structure

```text
wildOasis/
├── dist/                          # Production build output (generated via `npm run build`)
│   ├── assets/                    # Content-hashed entry, shared, and lazy-loaded route chunks
│   └── index.html                 # Minified production HTML entry
├── public/                        # Static assets (logos, default avatar, favicon)
├── src/
│   ├── context/
│   │   └── DarkModeContext.jsx    # OS-aware dark/light theme provider + hook
│   ├── data/
│   │   ├── cabins/                # Sample cabin photographs for seeding
│   │   ├── data-bookings.js       # Seed booking fixtures
│   │   ├── data-cabins.js         # Seed cabin fixtures
│   │   ├── data-guests.js         # Seed guest fixtures
│   │   └── Uploader.jsx           # Dev utility to reset & seed Supabase tables
│   ├── features/                  # Domain-driven feature modules
│   │   ├── authentication/        # Login, signup, logout, avatar, profile/password forms & hooks
│   │   ├── bookings/              # Booking table, row, detail view, data box, server-paginated hooks
│   │   ├── cabins/                # Cabin table, row, create/edit modal form, CRUD hooks
│   │   ├── check-in-out/          # Check-in workflow, check-out button, TodayActivity feed
│   │   ├── dashboard/             # Dashboard grid, KPI stats, SalesChart, DurationChart
│   │   └── settings/              # Blur-to-save hotel configuration form & hooks
│   ├── hooks/
│   │   ├── useLocalStorageState.js# Persistent state hook synced with localStorage
│   │   ├── useMoveBack.js         # History back-navigation helper
│   │   └── useOutSideClick.js     # Capture/bubble outside-click detector ref hook
│   ├── pages/                     # Route-level page components (thin wrappers)
│   │   ├── Account.jsx
│   │   ├── Booking.jsx
│   │   ├── Bookings.jsx
│   │   ├── Cabins.jsx
│   │   ├── CheckIn.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── PageNotFound.jsx
│   │   ├── Settings.jsx
│   │   └── Users.jsx
│   ├── services/                  # Supabase client & data-access API modules
│   │   ├── apiAuth.js             # Auth session, signup, login, profile & avatar storage
│   │   ├── apiBookings.js         # Filtered/paginated bookings, stays, today's activity
│   │   ├── apiCabins.js           # Cabin CRUD + cabin-images bucket upload & rollback
│   │   ├── apiSettings.js         # Singleton settings row fetch & update
│   │   └── supabase.js            # Guarded Supabase client initialization
│   ├── styles/
│   │   ├── breakpoints.js         # Centralized responsive media-query tokens
│   │   ├── GlobalStyles.js        # CSS reset, typography, light/dark CSS custom properties
│   │   └── index.css              # Reference CSS token stylesheet
│   ├── ui/                        # Reusable, domain-agnostic UI design system primitives
│   │   ├── AppLayout.jsx          # Adaptive CSS Grid shell (Header + SideBar + Main Outlet)
│   │   ├── Button.jsx             # Variant (primary/secondary/danger) & size button primitive
│   │   ├── ButtonGroup.jsx        # Responsive action button cluster
│   │   ├── ButtonIcon.jsx         # Icon-only action trigger
│   │   ├── ButtonText.jsx         # Inline text link button
│   │   ├── Checkbox.jsx           # Accessible labeled checkbox
│   │   ├── ConfirmDelete.jsx      # Destructive action confirmation dialog content
│   │   ├── DarkModeToggle.jsx     # Theme switcher button
│   │   ├── DataItem.jsx           # Icon + label + value metadata row
│   │   ├── Empty.jsx              # Empty collection notice
│   │   ├── ErrorFallback.jsx      # Global ErrorBoundary recovery screen
│   │   ├── FileInput.jsx          # Styled file upload input
│   │   ├── Filter.jsx             # URL-synced segmented filter control
│   │   ├── Flag.jsx               # Country flag badge image
│   │   ├── Form.jsx               # Regular & modal form container
│   │   ├── FormRow.jsx            # Responsive 3-column / stacked form field row
│   │   ├── FormRowVertical.jsx    # Vertical stacked form row (used in Login)
│   │   ├── Header.jsx             # Top bar with UserAvatar & HeaderMenu
│   │   ├── HeaderMenu.jsx         # Account, DarkModeToggle, and LogOut actions
│   │   ├── Heading.jsx            # Polymorphic h1–h4 typographic component
│   │   ├── Input.jsx              # Text/number/password input primitive
│   │   ├── Logo.jsx               # Theme-aware brand logo
│   │   ├── MainNav.jsx            # Primary route navigation links
│   │   ├── Menus.jsx              # Compound portal-based context menu
│   │   ├── Modal.jsx              # Compound portal-based modal dialog
│   │   ├── Pagination.jsx         # URL-synced server pagination bar
│   │   ├── ProtectedRoute.jsx     # Auth session gatekeeper with full-page spinner
│   │   ├── Row.jsx                # Horizontal & vertical flex layout container
│   │   ├── Select.jsx             # Styled native select dropdown
│   │   ├── SideBar.jsx            # Responsive sidebar / icon rail / bottom tab bar
│   │   ├── SortBy.jsx             # URL-synced sort dropdown
│   │   ├── Spinner.jsx            # Block loading indicator
│   │   ├── SpinnerMini.jsx        # Inline button loading spinner
│   │   ├── Table.jsx              # Compound horizontally-scrollable data table
│   │   ├── TableOperations.jsx    # Filter + Sort toolbar wrapper
│   │   ├── Tag.jsx                # Semantic pill badge
│   │   └── Textarea.jsx           # Multiline input primitive
│   ├── utils/
│   │   ├── constants.js           # Application constants (PAGE_SIZE = 10)
│   │   └── helpers.js             # Currency, date-diff, relative distance, ISO helpers
│   ├── App.jsx                    # Providers, lazy-loaded Router tree (Suspense), and Toaster
│   └── main.jsx                   # Root mount wrapped in ErrorBoundary & StrictMode
├── index.html                     # HTML entry loading Poppins & Sono Google Fonts
├── eslint.config.js               # Flat ESLint v10 configuration
├── package.json                   # Dependencies and scripts
└── vite.config.js                 # Vite React plugin configuration
```

*(Note: Legacy course iteration files suffixed with `-v1` / `-v2` are retained in `src/` for reference but are not imported by the active application graph.)*

---

## 7. Routing & Access Control

All operational routes are nested inside `<ProtectedRoute><AppLayout /></ProtectedRoute>`, which verifies the active Supabase session and redirects unauthenticated visitors to `/login`. Every route-level page component is dynamically imported via `React.lazy()` and wrapped in `<Suspense fallback={<Spinner />}>` inside `src/App.jsx`.

| Path | Access | Lazy Chunk | Description |
| :--- | :--- | :--- | :--- |
| `/` | Protected | Redirect -> `/dashboard` | Default index redirect |
| `/dashboard` | Protected | `Dashboard` | KPIs, Today's activity, duration & sales charts |
| `/bookings` | Protected | `Bookings` | Server-filtered, sorted & paginated bookings list |
| `/bookings/:bookingId` | Protected | `Booking` | Detailed single booking view & status actions |
| `/check-in/:bookingId` | Protected | `CheckIn` | Breakfast add-on & payment verification check-in flow |
| `/cabins` | Protected | `Cabins` | Cabin inventory table, filters, and Add/Edit modals |
| `/users` | Protected | `Users` | Staff-only new employee account creation |
| `/settings` | Protected | `Settings` | Global hotel booking & pricing rules |
| `/account` | Protected | `Account` | Current user profile, avatar & password management |
| `/login` | Public | `Login` | Staff authentication screen |
| `*` | Public | `PageNotFound` | Fallback 404 screen with history back navigation |

---

## 8. Performance Optimization, Code Splitting & Production Build

### Route-Based Lazy Loading (`React.lazy` & `Suspense`)
In `src/App.jsx`, all 10 page components are loaded on demand using native dynamic `import()` boundaries rather than eager static imports:

```jsx
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Bookings = lazy(() => import("./pages/Bookings"));
const Booking = lazy(() => import("./pages/Booking"));
const CheckIn = lazy(() => import("./pages/CheckIn"));
const Cabins = lazy(() => import("./pages/Cabins"));
const Users = lazy(() => import("./pages/Users"));
const Settings = lazy(() => import("./pages/Settings"));
const Account = lazy(() => import("./pages/Account"));
const Login = lazy(() => import("./pages/Login"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
```

`<BrowserRouter>` wraps `<Routes>` inside `<Suspense fallback={<Spinner />}>`, displaying the design-system spinner seamlessly while a route chunk is fetched over the network for the first time.

### Production Chunk Architecture (`npm run build`)
Executing `npm run build` invokes Vite's Rollup bundler to emit minified, content-hashed ESM bundles into `dist/assets/`. Because routes are lazy-loaded, Vite automatically separates heavy route-specific libraries from the critical initial payload:

| Bundle Category | Emitted Artifacts (`dist/assets/`) | Approximate Size (Uncompressed) | Optimization Benefit |
| :--- | :--- | :--- | :--- |
| **Core Entry & Runtime** | `index-*.js`, `dist-*.js` | ~310 KB + ~239 KB | React runtime, Router, React Query, Styled Components, and auth shell cached across all sessions |
| **Analytics Route Chunk** | `Dashboard-*.js` | ~460 KB | Isolates `recharts` (`AreaChart`, `PieChart`) so `/login`, `/bookings`, and `/cabins` never download charting code upfront |
| **Operational Route Chunks** | `Cabins-*.js` (~7.1 KB), `Bookings-*.js` (~6.1 KB), `CheckIn-*.js` (~2.9 KB), `Account-*.js` (~2.9 KB), `Users-*.js` (~2.1 KB), `Login-*.js` (~2.0 KB), `Booking-*.js` (~1.7 KB), `Settings-*.js` (~1.6 KB), `PageNotFound-*.js` (~1.0 KB) | ~1–7 KB each | Ultra-lightweight per-page payloads fetched only when navigated to |
| **Shared Feature & UI Chunks** | `Heading-*.js`, `index.esm-*.js` (`react-hook-form`), `apiBookings-*.js`, `helpers-*.js`, `TableOperations-*.js`, `useBooking-*.js`, etc. | ~0.1–38 KB each | Deduplicated shared modules reused across multiple lazy routes with independent cache hashes |

### Building, Previewing & Deploying `dist/`

1. **Generate Production Bundle:**
   ```bash
   npm run build
   ```
2. **Verify Production Build Locally:**
   ```bash
   npm run preview
   ```
3. **SPA Host Rewrite Rule:**
   Because routing uses HTML5 History pushState (`BrowserRouter`), configure your static host to rewrite all deep links (`/*`) to `/index.html` (`200 OK`):
   - **Netlify (`public/_redirects`):** `/* /index.html 200`
   - **Vercel (`vercel.json`):** `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
   - **Nginx:** `try_files $uri $uri/ /index.html;`

---

## 9. Design System, Dark Mode & Responsive Layout

### Typography & Scale
- **Root Sizing:** `html { font-size: 62.5%; }` establishes a predictable `1rem = 10px` scale while respecting browser zoom.
- **Font Pairing:**
  - `Poppins` (400, 500, 600, 700) for clean UI copy, headings, and controls.
  - `Sono` (400, 500, 600) monospace for tabular alignment on cabin numbers, prices, discounts, and financial figures.

### Tokenized Dark & Light Modes
`GlobalStyles.js` scopes semantic color variables (`--color-grey-0` through `--color-grey-900`, `--color-brand-*`, status palettes, shadows, and `--image-grayscale` / `--image-opacity`) to `:root.light-mode` and `:root.dark-mode`. `DarkModeContext` toggles these root classes and swaps `/logo-light.png` and `/logo-dark.png` automatically, while Recharts components read `useDarkMode()` to adapt SVG strokes, fills, and tooltips.

### Responsive Breakpoint Architecture (`src/styles/breakpoints.js`)
Media queries use browser-default `em` units (`1em = 16px`) so layout breakpoints remain independent of the `62.5%` root font size:

| Token | Media Query | Pixel Equivalent | Layout Adaptations |
| :--- | :--- | :--- | :--- |
| `laptop` | `(max-width: 87.5em)` | `<= 1400px` | Sidebar narrows (`26rem` -> `22rem`), tighter content & stat card padding |
| `tabletLg` | `(max-width: 75em)` | `<= 1200px` | Sidebar collapses into a `9.6rem` **icon rail**; Dashboard widgets stack full-width below KPI row |
| `tablet` | `(max-width: 48em)` | `<= 768px` | Sidebar transforms into a **bottom navigation tab bar**; forms stack into 1 column; tables scroll horizontally with sticky pagination footers; KPIs form a `2×2` grid |
| `mobile` | `(max-width: 36em)` | `<= 576px` | Single-column KPIs; compact 2-line `TodayItem` cards; full-width stacked filter/sort controls and action button groups |

---

## 10. Supabase Backend Specification

To run the application against your own Supabase project, provision the following PostgreSQL tables and Storage buckets:

### Database Tables

1. **`cabins`**
   - `id` (`int8`, PK, identity)
   - `created_at` (`timestamptz`, default `now()`)
   - `name` (`text`)
   - `maxCapacity` (`int2` / `int4`)
   - `regularPrice` (`numeric` / `int4`)
   - `discount` (`numeric` / `int4`)
   - `description` (`text`)
   - `image` (`text` — public URL to `cabin-images` bucket)

2. **`guests`**
   - `id` (`int8`, PK, identity)
   - `created_at` (`timestamptz`, default `now()`)
   - `fullName` (`text`)
   - `email` (`text`)
   - `nationality` (`text`)
   - `nationalID` (`text`)
   - `countryFlag` (`text` — URL to flag SVG)

3. **`bookings`**
   - `id` (`int8`, PK, identity)
   - `created_at` (`timestamptz`, default `now()`)
   - `startDate` (`timestamp` / `timestamptz`)
   - `endDate` (`timestamp` / `timestamptz`)
   - `numNights` (`int2` / `int4`)
   - `numGuests` (`int2` / `int4`)
   - `cabinPrice` (`numeric`)
   - `extrasPrice` (`numeric`)
   - `totalPrice` (`numeric`)
   - `status` (`text` — `'unconfirmed' | 'checked-in' | 'checked-out'`)
   - `hasBreakfast` (`bool`)
   - `isPaid` (`bool`)
   - `observations` (`text`)
   - `cabinId` (`int8`, FK -> `cabins.id`)
   - `guestId` (`int8`, FK -> `guests.id`)

4. **`settings`** *(Singleton row with `id = 1`)*
   - `id` (`int8`, PK)
   - `created_at` (`timestamptz`, default `now()`)
   - `minBookingLegth` (`int4`) *(Note: column spelling matches codebase queries)*
   - `maxBookingLegth` (`int4`) *(Note: column spelling matches codebase queries)*
   - `maxGuestsPerBooking` (`int4`)
   - `breakfastPrice` (`numeric`)

### Storage Buckets & Row-Level Security (RLS)
- **`cabin-images`** *(Public bucket)*: Stores cabin photos uploaded when creating or editing cabins.
- **`avatars`** *(Public bucket)*: Stores staff profile avatars uploaded from `/account`.
- **RLS Policies:** Enable Row-Level Security on all four tables and grant `SELECT`, `INSERT`, `UPDATE`, and `DELETE` permissions to the `authenticated` role (plus `SELECT` / `INSERT` storage policies on `cabin-images` and `avatars` for authenticated users).

---

## 11. Getting Started

### Prerequisites
- **Node.js** `>= 18.x` (LTS recommended)
- **npm** `>= 9.x`
- A **Supabase** project (Database + Email/Password Auth + Storage)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root (`wildOasis/.env`):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-or-anon-key
```

> **Note:** `src/services/supabase.js` supports both modern `VITE_SUPABASE_PUBLISHABLE_KEY` keys and legacy `VITE_SUPABASE_ANON_KEY` keys, and guards initialization so missing environment variables fail gracefully rather than crashing module evaluation.

### 3. Create an Initial Staff User
In your Supabase Dashboard, navigate to **Authentication -> Users -> Add User** (disable email confirmation for quick local testing if desired) so you can log in at `/login`.

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## 12. Seeding Sample Data

The repository includes rich seed fixtures (`src/data/data-cabins.js`, `data-guests.js`, `data-bookings.js`) and an interactive seeding widget (`src/data/Uploader.jsx`) that computes relative booking dates, stay statuses, and prices automatically:

1. Temporarily uncomment `<Uploader />` inside `src/ui/SideBar.jsx`.
2. Sign in to the app and click **Upload ALL** (resets and populates guests, cabins, and bookings) or **Upload bookings ONLY** (refreshes booking dates relative to today).
3. Re-comment `<Uploader />` in `SideBar.jsx` before running `npm run build` for production.

---

## 13. Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Launches the Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Compiles, tree-shakes, and code-splits production bundles (including lazy route chunks) into `dist/` |
| `npm run preview` | Serves the compiled `dist/` production build locally to verify lazy chunk loading and routing before deployment |
| `npm run lint` | Runs ESLint v10 across all JavaScript and JSX source files |

---

## 14. Engineering Notes & Roadmap

### Architectural Observations
- **Server-Side vs. Client-Side Table Operations:** `Bookings` demonstrates **server-side** filtering, sorting, and range pagination (essential for large, unbounded transactional tables), whereas `Cabins` intentionally uses **client-side** filtering and sorting because boutique cabin inventories are small and bounded.
- **Schema Compatibility Note:** In `UpdateSettingsForm.jsx`, the database fields `minBookingLegth` and `maxBookingLegth` match the exact column names defined in the upstream Supabase `settings` table; keep those column names aligned if recreating the table from scratch.

### Potential Production Enhancements
- **Staff Booking Creation Wizard:** Add a multi-step modal flow with cabin date-availability conflict detection and guest lookup/creation.
- **Realtime Front-Desk Sync:** Subscribe to Supabase Realtime Postgres changes on `bookings` to auto-invalidate `["bookings"]` and `["today-activity"]` across concurrent receptionists.
- **PDF Invoice Generation:** Allow staff to download or email itemized guest receipts upon check-out.
- **Type Safety & Automated Testing:** Migrate domain models and Supabase generated types to TypeScript, and add Vitest unit tests plus Playwright end-to-end tests for check-in/check-out critical paths.
