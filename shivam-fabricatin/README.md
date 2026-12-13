# SHIVAM FABRICATIN

Production-ready business website for **SHIVAM FABRICATIN**, an industrial welding, iron work, steel fabrication, and custom metal fabrication company in Gujarat, India.

## Project Architecture

```text
shivam-fabricatin/
├── frontend/                  # Next.js (App Router, JavaScript), Tailwind CSS, Framer Motion, Lucide React
│   ├── public/
│   │   └── images/
│   │       ├── logo/
│   │       ├── products/
│   │       ├── services/
│   │       └── gallery/
│   ├── src/
│   │   ├── app/               # Home, About, Services (+ [slug]), Products (+ [slug]), Gallery, Contact, 404, sitemap, robots
│   │   ├── components/        # Reusable layout, sections, and UI components
│   │   ├── context/           # English / Gujarati language state
│   │   ├── data/              # Bilingual services, products, gallery, and translation modules
│   │   ├── hooks/             # Custom hooks (useLanguage)
│   │   └── lib/               # Business constants, WhatsApp/Call helpers, API client
│   ├── .env.example
│   └── package.json
├── backend/                   # Node.js, Express.js (JavaScript), Nodemailer, security & validation middleware
│   ├── src/
│   │   ├── config/            # Environment, MongoDB Atlas (Mongoose), and Nodemailer configuration
│   │   ├── controllers/       # Enquiry controller (persists in MongoDB + dispatches email)
│   │   ├── middleware/        # DB readiness guard, rate limiter, validation, 404 & error handlers
│   │   ├── models/            # Mongoose Enquiry schema
│   │   ├── routes/            # /health, /api/health, /api/contact, /api/enquiries
│   │   ├── services/          # Nodemailer email delivery service
│   │   ├── validators/        # express-validator request rules
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Local Development

### 1. Backend (`shivam-fabricatin/backend`)

```bash
cd shivam-fabricatin/backend
cp .env.example .env
npm install
npm run dev
```

Default URL: `http://localhost:5000`
- `GET /health` or `GET /api/health` — Server status & email readiness
- `POST /api/contact` — Contact enquiry endpoint (Nodemailer)
- `POST /api/enquiries` — Customer enquiry endpoint (Nodemailer)

### 2. Frontend (`shivam-fabricatin/frontend`)

```bash
cd shivam-fabricatin/frontend
cp .env.example .env.local
npm install
npm run dev
```

Default URL: `http://localhost:3000`

## Environment Variables

### Backend (`backend/.env.example`)
- `MONGO_URI` — MongoDB Atlas connection string (`mongodb+srv://...`) used to persist customer enquiries permanently
- `PORT` — Server port (default `5000`)
- `NODE_ENV` — `development` or `production`
- `FRONTEND_URL` — Allowed frontend origin(s) for CORS (comma-separated, e.g. `https://your-site.vercel.app`)
- `EMAIL_HOST` — SMTP server hostname (e.g. `smtp.gmail.com`)
- `EMAIL_PORT` — SMTP port (`587` for STARTTLS or `465` for SSL)
- `EMAIL_SECURE` — `false` for port `587`, `true` for port `465`
- `EMAIL_USER` — Full SMTP email username (e.g. your Gmail address)
- `EMAIL_PASS` — SMTP password or 16-character Gmail App Password
- `EMAIL_TO` — Destination email receiving customer enquiries
- `EMAIL_FROM_NAME` — Sender display name (optional, defaults to `SHIVAM FABRICATIN Website`)

> **Important**:
> - `MONGO_URI` is required for persistent database storage. Until MongoDB is connected, `GET /health` reports `"databaseConnected": false` and `POST /api/contact` / `POST /api/enquiries` reject requests with HTTP `503`.
> - All 6 core SMTP variables (`EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`) are required for email alerts. If any are missing or invalid, `GET /health` reports `"emailConfigured": false` and email delivery returns HTTP `503` without falsely confirming delivery.

## Gmail App Password Setup (for Nodemailer & Render)

Google accounts require an **App Password** instead of your regular Gmail login password when sending mail over SMTP:

1. **Enable 2-Step Verification**:
   - Open your Google Account (`myaccount.google.com`) -> **Security**.
   - Turn on **2-Step Verification** if not already enabled.
2. **Generate an App Password**:
   - In Google Account -> **Security**, search for **App passwords** (or open `myaccount.google.com/apppasswords`).
   - Enter an app name such as `SHIVAM FABRICATIN Backend` and click **Create**.
   - Copy the generated **16-character password** (remove spaces when pasting into `.env` / Render).
3. **Configure Backend Variables (Local `.env` or Render Dashboard)**:
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_SECURE=false
   EMAIL_USER=your-gmail-address@gmail.com
   EMAIL_PASS=your-16-char-app-password
   EMAIL_TO=destination-business-email@gmail.com
   EMAIL_FROM_NAME=SHIVAM FABRICATIN Website
   ```
   *(Alternatively, use `EMAIL_PORT=465` with `EMAIL_SECURE=true`.)*
4. **Verify Configuration**:
   - Visit `GET /health` on your backend URL and confirm `"emailConfigured": true`.

### Frontend (`frontend/.env.example`)
- `NEXT_PUBLIC_API_URL` — Deployed backend base URL (e.g. `https://your-backend.onrender.com`)
- `NEXT_PUBLIC_SITE_URL` — Deployed frontend canonical URL (used for SEO metadata, `sitemap.xml`, and `robots.txt`)
- `NEXT_PUBLIC_PHONE_NUMBER` — `7388830745`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — `917388830745`
- `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` — Exact Google Maps `<iframe>` `src` URL when ready

## Deployment Guide

### GitHub
1. Push the `shivam-fabricatin/` repository to GitHub (never commit `.env` or `.env.local`).

### Backend on Render
1. Create a new **Web Service** on Render connected to your GitHub repository.
2. Set **Root Directory** to `shivam-fabricatin/backend` (or `backend` if `shivam-fabricatin` is your repo root).
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. Add environment variables in Render Dashboard: `MONGO_URI`, `PORT=10000`, `NODE_ENV=production`, `FRONTEND_URL=https://your-vercel-domain.vercel.app`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`.

### Frontend on Vercel
1. Import the GitHub repository in Vercel.
2. Set **Root Directory** to `shivam-fabricatin/frontend` (or `frontend` if `shivam-fabricatin` is your repo root).
3. Framework Preset: **Next.js** (Build Command: `npm run build`).
4. Add environment variables: `NEXT_PUBLIC_API_URL` (your Render URL), `NEXT_PUBLIC_SITE_URL` (your Vercel URL), `NEXT_PUBLIC_PHONE_NUMBER=7388830745`, `NEXT_PUBLIC_WHATSAPP_NUMBER=917388830745`, and `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`.
5. Deploy.
