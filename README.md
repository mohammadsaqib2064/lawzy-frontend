# Lawzy

React frontend for Lawzy, a legal practice management web app for solo lawyers and small firms.

Live site: [https://lawzy-frontend.vercel.app](https://lawzy-frontend.vercel.app)

## Overview

Lawzy is a SaaS-style practice workspace: lawyers sign in, then manage clients, cases, documents, templates, and deadline reminders from a single dashboard. The UI talks to Firebase Authentication / Firestore directly for some account flows, and to the Lawzy backend API for CRUD, uploads, and email.

## Problem

Solo practices often track matters across email, folders, and spreadsheets. Deadlines get missed, documents scatter, and client records are hard to search.

## Solution

This frontend is the product interface. It provides public marketing pages plus an authenticated app that stores per-user practice data and triggers reminder emails through the backend.

## Features

- Email/password signup and login, Google sign-in, and Firebase password reset
- Landing, features, pricing, contact, privacy, and terms pages
- Authenticated dashboard with counts pulled from the user profile
- Client records (name, email, phone, notes, active/inactive)
- Cases (status, priority, client link, court/hearing fields, tasks)
- Documents and reusable document templates
- File upload for PDF/DOC/DOCX via the backend (Cloudinary)
- Reminders with optional case/client linkage
- Settings: profile, password change, date format, email notification toggle
- In-app feedback form (authenticated)
- CSV and PDF export for list views
- SEO extras: sitemap, robots.txt, Open Graph tags, canonical URLs

Pricing copy exists in the UI. Checkout / billing is not implemented in this repo.

## Tech stack

- React 19 + Vite 7
- React Router 7
- Tailwind CSS 3
- Firebase JS SDK (Auth + Firestore)
- Framer Motion, Lucide React
- jsPDF / jspdf-autotable
- Deployed as a static SPA on Vercel (`vercel.json`)

## Architecture / flow

1. Vite serves the SPA. `AuthProvider` listens to Firebase `onAuthStateChanged`.
2. Public routes (`/`, `/login`, `/signup`, `/forgot-password`, `/pricing`, `/features`, `/contact`, `/privacy`, `/terms`) render without the app shell.
3. Authenticated routes (`/dashboard`, `/clients`, `/cases`, `/documents`, `/reminders`, `/settings`, `/feedback`) wrap in `Layout` + `ProtectedRoute`. Unknown nested paths redirect to `/dashboard`.
4. Signup writes the initial `users/{uid}` document to Firestore from the client, then calls `POST /api/auth/welcome-email`.
5. Most list/CRUD screens call `src/utils/api.js`, which sends the Firebase ID token as `Authorization: Bearer <token>` to `VITE_API_BASE_URL`.
6. Uploads use `multipart/form-data` to `POST /api/uploads/upload-file`.
7. Contact/feedback email goes to `POST /api/auth/feedback` (no auth token).

## Project structure

```
public/                 static assets, sitemap, robots.txt, Vercel/Netlify redirects
src/
  App.jsx               route table
  firebase.js           Firebase client init from Vite env
  context/AuthContext.jsx
  components/           layout, route guards, UI, loading skeletons
  pages/                public + authenticated screens
  utils/api.js          backend API client
index.html
vercel.json             SPA rewrites and security headers
```

`src/pages/RefundPolicy.jsx` exists but is not mounted. The `/refund` route is commented out in `App.jsx`.

## Environment variables

Copy `.env.example` to `.env`. Values are Vite-exposed (`VITE_*`) and therefore visible in the browser bundle.

| Variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project id |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender id |
| `VITE_FIREBASE_APP_ID` | Firebase app id |
| `VITE_API_BASE_URL` | Backend API root, including `/api` (local default `http://localhost:5000/api`) |

Restrict the Firebase web key in the Google Cloud / Firebase console to this app’s domains. It is not a server secret, but it should not be treated as unrestricted.

## Local development

Requires Node 18+ and the backend running if you need API features.

```bash
npm install
cp .env.example .env
# fill Firebase + API values
npm run dev
```

Scripts from `package.json`:

| Script | Command |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Build

```bash
npm run build
```

Output is `dist/`. Console statements are stripped in production (`vite.config.js` + terser).

## Deployment

`vercel.json` is configured for Vercel. The canonical production frontend origin is
[https://lawzy-frontend.vercel.app](https://lawzy-frontend.vercel.app):

- SPA rewrite of all paths to `index.html`
- Security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, HSTS

Set the same `VITE_*` variables in the Vercel project. Production `VITE_API_BASE_URL` must point at the deployed backend; it is not stored in this repo. Use the canonical origin when configuring frontend domain allowlists (such as Firebase authorized domains). Add any custom domain only after it is configured and verified in Vercel.

## Backend

API repository: [https://github.com/mohammadsaqib2064/lawzy-backend](https://github.com/mohammadsaqib2064/lawzy-backend)

## Live demo

[https://lawzy-frontend.vercel.app](https://lawzy-frontend.vercel.app)
