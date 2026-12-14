# KP Aqua System — Full-Stack Web Application

Production-ready, mobile-first full-stack web application for **KP Aqua System** (Alandur, Chennai) built with React + TypeScript + Vite on the frontend and Node.js + Express + TypeScript + MongoDB (Mongoose) on the backend.

## Architecture Overview

```text
KP Aqua/
├── frontend/                   # React 18 + TypeScript + Vite Frontend
│   ├── src/
│   │   ├── api/                # Centralized API client (timeouts, dedupe, 60s cache)
│   │   ├── assets/             # Approved homepage hero, cards & banner visuals
│   │   ├── components/         # Dynamic Product Catalogue, Services Directory & WhatsApp Appointment Composer
│   │   ├── hooks/              # useProducts, useCategories, useServices, useWebsiteContent
│   │   ├── types/              # Shared API, Product & Service TypeScript definitions
│   │   ├── utils/whatsapp.ts   # Reusable WhatsApp enquiry builder (all 9 enquiry types)
│   │   ├── App.tsx             # Approved homepage + dynamic API-backed sections
│   │   └── styles.css          # Mobile-first responsive CSS (320px → 1920px)
│   ├── public/
│   │   ├── assets/product-fallback.svg
│   │   └── images/             # Initial local product/service visuals
│   ├── index.html
│   ├── vite.config.ts
│   ├── package.json
│   └── .env.example
├── backend/                    # Node.js + Express + TypeScript + MongoDB Backend
│   ├── src/
│   │   ├── config/             # Zod-validated environment & Mongoose connection
│   │   ├── controllers/        # Product, Category, Service, Content & Health controllers
│   │   ├── middleware/         # Helmet, CORS, Rate Limiter, NoSQL Sanitizer, Zod Validator, Cache, Error Handler
│   │   ├── models/             # Product, Category, Service, SiteContent (indexed)
│   │   ├── routes/             # Read-only public REST API routes (/api/*)
│   │   ├── seed/               # Idempotent upsert seed scripts
│   │   ├── services/           # Lean indexed MongoDB queries & localized serialization
│   │   └── utils/              # apiResponse, appError, i18n, imageOptimizer, slugify
│   ├── scripts/                # Local persistent MongoDB dev helper (db:local)
│   ├── tests/                  # Vitest + Supertest automated API & WhatsApp tests
│   ├── package.json
│   └── .env.example
├── scripts/
│   └── dev-all.mjs             # One-command launcher (DB + backend + frontend)
└── package.json                # Root workspace scripts (dev:all, build, seed, test)
```

## REST API Endpoints

All endpoints return a consistent JSON envelope (`{ success, message, data, pagination?, meta? }`) and support `?lang=en|ta|hi`.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API status, MongoDB connection status, timestamp, app version |
| `GET` | `/api/products` | Published products with `search`, `category`, `featured`, `page`, `limit`, `sort`, `lang` |
| `GET` | `/api/products/featured` | Featured RO purifiers (`limit`, `lang`) |
| `GET` | `/api/products/:slug` | Single product detail by slug |
| `GET` | `/api/categories` | Active categories with published products / verified offerings |
| `GET` | `/api/services` | All 8 active KP Aqua services |
| `GET` | `/api/services/:slug` | Individual service detail |
| `GET` | `/api/content/home` | Localized homepage copy & business info |
| `GET` | `/api/content/about` | Localized company & eco-mission info |
| `GET` | `/api/content/contact` | Address, WhatsApp number, Google Maps URL, service coverage, appointment notice |
| `GET` | `/api/content/footer` | Footer & business contact details |

> **Security Note:** Public write operations (`POST`/`PUT`/`PATCH`/`DELETE`) are intentionally disabled in v1. Products, categories, services, and website content are managed via controlled seed/update scripts (`backend/src/seed/`).

---

## Local Development Setup

### Prerequisites
- Node.js 20 or newer
- MongoDB 7+ locally **or** a MongoDB Atlas cluster URI

### 1. Configure Environment Files
```powershell
# Backend environment
Copy-Item backend\.env.example backend\.env

# Frontend environment (optional — Vite proxies /api to localhost:5000 automatically)
Copy-Item frontend\.env.example frontend\.env.local
```
Update `MONGODB_URI` in `backend/.env` if using MongoDB Atlas or a custom local port. Never commit `.env` files.

### 2. Install Dependencies
```powershell
# Frontend dependencies
cd frontend
npm install

# Backend dependencies
cd ..\backend
npm install
cd ..
```

### 3. Start MongoDB (Choose Option A or Option B)

#### Option A — Local MongoDB on Windows
- **System Windows Service:** Open **PowerShell as Administrator** and run:
  ```powershell
  Start-Service MongoDB
  Get-Service MongoDB
  ```
  > **Windows 10 Note:** If you installed MongoDB 8.3.x and `mongod.exe` fails to start with exit code `-1073741511` (`0xC0000139` / `STATUS_ENTRYPOINT_NOT_FOUND`), either install **MongoDB 7.0 LTS / 8.0 LTS** for Windows 10, **or** use the built-in persistent local MongoDB 7.0 dev runner below (no Administrator prompt needed):
  ```powershell
  cd backend
  npm run db:local
  ```
  This starts a real persistent MongoDB 7.0.14 server on `127.0.0.1:27017` storing data in `%LOCALAPPDATA%\KP-Aqua-MongoDB\data7` (outside OneDrive).

#### Option B — MongoDB Atlas (Recommended for Production)
1. Create a free M0 cluster in MongoDB Atlas (Mumbai `ap-south-1`).
2. Add a database user and allow your IP address in Network Access.
3. Paste your `mongodb+srv://...` connection string into `backend/.env` under `MONGODB_URI`.

### 4. Seed MongoDB (Safe & Non-Destructive)
Ensure MongoDB is running, then run:
```powershell
npm run seed
```
*(or `cd backend; npm run seed`)*
All seed scripts use `$setOnInsert`, so re-running `npm run seed` (or `seed:categories`, `seed:products`, `seed:services`, `seed:content`) never creates duplicates and never overwrites or deletes existing production records. Initial demonstration products are marked with `isSampleData: true`.

#### Adding Verified KP Aqua System Products
1. Upload real product photos to Cloudinary (or another CDN) and copy the HTTPS URLs.
2. Add verified product documents into the `products` collection (or a custom update script) with `isSampleData: false`, omitting any specifications you haven't confirmed and never storing public prices.

### 5. Run Backend & Frontend Locally

**Recommended (single command from project root):**
```powershell
npm run dev:all
```
This automatically starts local MongoDB (if `backend/.env` points to localhost and it isn't already running), waits until it is ready, starts the Express API on `http://127.0.0.1:5000`, and then launches the Vite frontend on `http://localhost:5173`. Press `Ctrl+C` once to stop all started services cleanly.

**Or run manually in separate terminals:**

**Terminal 1 — Local MongoDB (only if not using Windows MongoDB Service or Atlas):**
```powershell
cd backend
npm run db:local
```

**Terminal 2 — Backend API (`http://127.0.0.1:5000`):**
```powershell
cd backend
npm run dev
```

**Terminal 3 — Frontend (`http://localhost:5173`):**
```powershell
cd frontend
npm run dev
```
The Vite dev server automatically proxies `/api/*` requests to `http://127.0.0.1:5000`.

---

## Testing & Verification

```powershell
# Backend automated tests (Vitest + Supertest)
cd backend
npm test
npm run typecheck
npm run build

# Frontend TypeScript check + production build
cd ..\frontend
npm run build

# Or build both from project root
cd ..
npm run build
```

---

## Product Image Management (Cloudinary)

- Do **not** store large binary images in MongoDB or rely on ephemeral server disk storage in production.
- Upload product/service images to Cloudinary (or S3/R2) and store the HTTPS image URLs in the product `images` array.
- When Cloudinary URLs (`res.cloudinary.com/.../image/upload/...`) are used, `backend/src/utils/imageOptimizer.ts` automatically generates responsive `thumbnail` (320px), `mobile` (640px), `desktop` (1200px), and `webp` (`f_webp,q_auto`) variants while preserving aspect ratio.
- Missing or broken images gracefully fall back to `/assets/product-fallback.svg`.

---

## Production Deployment Guide

### 1. Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster (select Mumbai `ap-south-1` for lowest latency to Chennai users).
2. Create a least-privilege database user (`readWrite` on `kp_aqua_system`).
3. Configure Network Access for your backend host IP/range and copy the `mongodb+srv://` URI.
4. Run `npm run seed` against the production URI once (from a secure developer machine) to populate verified initial records.

### 2. Backend API (Render / Railway / Fly.io)
- **Root directory:** `backend`
- **Build command:** `npm ci && npm run build`
- **Start command:** `npm start`
- **Required environment variables:**
  - `NODE_ENV=production`
  - `PORT=5000` (or platform-injected `PORT`)
  - `MONGODB_URI=<your-atlas-srv-uri>`
  - `CORS_ORIGINS=https://your-production-domain.com`
  - `RATE_LIMIT_WINDOW_MS=900000`
  - `RATE_LIMIT_MAX_REQUESTS=150`
  - `PUBLIC_CACHE_MAX_AGE=300`
  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (when managing media via Cloudinary)
- Verify health check at `GET https://<your-api-domain>/api/health`.

### 3. Frontend (Vercel / Netlify / Cloudflare Pages)
- **Root directory:** `frontend`
- **Build command:** `npm ci && npm run build`
- **Output directory:** `dist`
- **Environment variable:**
  - `VITE_API_BASE_URL=https://<your-api-domain>`
  - `VITE_API_TIMEOUT_MS=8000`

### 4. Mobile Performance Verification Checklist
After deploying to staging/production, verify with Lighthouse Mobile and real Android/iOS devices across `320px`, `360px`, `375px`, `390px`, `412px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`:
- Target LCP <= 2.5s, INP <= 200ms, CLS <= 0.1
- Zero horizontal scroll at `320px`
- All touch controls >= `44px × 44px`
- WhatsApp enquiry flows open `https://wa.me/918122001346?text=...` with prefilled messages and display: *"Appointment requests are subject to confirmation by KP Aqua System."*
