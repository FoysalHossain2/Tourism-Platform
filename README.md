# Turie (Torisom) — Travel & Tour Discovery Platform

A full-stack travel discovery, tour booking, and interactive map exploration platform built with **Next.js 15 (App Router)**, **Material UI**, **Express**, **TypeScript**, and **MongoDB**.

## Project Structure

```text
project-T/
├── Frontend/               # Next.js 15 App Router frontend (port 3000)
│   ├── src/
│   │   ├── app/            # Pages, intercepting auth modals (@modal), dashboards
│   │   ├── components/     # Hero, sections, layout, auth, interactive map
│   │   ├── context/        # AuthContext (cookie-based session + role routing)
│   │   ├── sanity/         # Sanity CMS client & schemas
│   │   └── theme/          # MUI theme configuration
│   └── package.json
└── backend/                # Express + TypeScript + Mongoose API (port 5000)
    ├── src/
    │   ├── config/         # Environment validation (Zod)
    │   ├── controllers/    # Route handlers (auth, destinations, bookings, etc.)
    │   ├── middlewares/    # JWT auth, CSRF guard, rate limiting, error handling
    │   ├── models/         # Mongoose schemas with 2dsphere geo indexes
    │   ├── routes/         # /api/v1 REST endpoints
    │   ├── scripts/        # Admin & destination seed scripts, index sync
    │   └── services/       # Business logic & geospatial queries
    └── package.json
```

## Key Features

- **Role-Based Authentication & Intercepting Route Modals**:
  - Supports `tourist`, `agency`, `guide`, and `admin` roles with `httpOnly` JWT access/refresh cookies.
  - Intercepting modals (`/login`, `/register` via `@modal`) on desktop/navigation with standalone fallback pages and role-based dashboard routing (`/dashboard/agency`, `/dashboard/guide`, `/admin/dashboard`).
- **Interactive Destinations Map (`/destinations`)**:
  - Google Maps integration (`@react-google-maps/api`) synced with MongoDB `$geoWithin` bounds queries (`north`, `south`, `east`, `west`).
  - Debounced `onIdle` map updates with `AbortController` request cancellation.
  - `Country → Region` quick navigation tree (`GET /api/v1/destinations/regions`) that pans/zooms the map.
  - Bidirectional hover sync between sidebar destination cards and map rating pins with hover/click preview cards.
- **Home & CMS Sections**:
  - Video hero banner, sticky scroll navbar, About, Features, Why Choose Us, Fresh Picks, Testimonials, Blog, Moments Marquee, and Footer, with Sanity CMS support.
- **Backend API (`/api/v1`)**:
  - Endpoints for Auth, Users, Agencies, Destinations, Packages, Departures, Bookings, Payments, Guides, Reviews, Wishlists, Notifications, and Admin.
  - Security middleware with Helmet, CORS (`credentials: true`), CSRF origin check, and `express-rate-limit`.

---

## Getting Started

### Prerequisites
- **Node.js** >= 20
- **MongoDB** instance (Atlas or local)
- **Google Cloud Maps JavaScript API Key** (for the interactive map on `/destinations`)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` with your configuration (port `5000`, `MONGO_URI`, `CLIENT_URL=http://localhost:3000`, `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, `PAYMENT_WEBHOOK_SECRET`, etc.).

Seed sample destinations (and optionally an admin user):

```bash
npm run seed:destinations
npm run seed:admin
```

Start the backend dev server:

```bash
npm run dev
```

The API runs at `http://localhost:5000` (`/health/live`, `/health/ready`, `/api/v1/...`).

### 2. Frontend Setup

```bash
cd Frontend
npm install
```

Create `Frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_google_maps_javascript_api_key
```

> **Note:** In Google Cloud Console, ensure **Maps JavaScript API** is enabled and `http://localhost:3000/*` is allowed under your key's HTTP referrer restrictions.

Start the frontend dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Useful Scripts

### Backend (`backend/`)
- `npm run dev` — Start Express server with `tsx watch`
- `npm run build` — Compile TypeScript to `dist/`
- `npm run start` — Run compiled production server
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run seed:destinations` — Seed sample destinations with `[lng, lat]` coordinates
- `npm run seed:admin` — Seed admin user from env vars
- `npm run db:indexes` — Sync MongoDB indexes

### Frontend (`Frontend/`)
- `npm run dev` — Start Next.js dev server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run studio` — Launch Sanity Studio
