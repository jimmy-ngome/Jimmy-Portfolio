# Jimmy Portfolio

My personal portfolio website with a built-in CMS and admin panel. Showcases development projects and video editing work.

**[Live Site](https://jimmmy-portfolio.vercel.app)**

---

## Features

- **Project Showcase** — 5 dev projects with descriptions, stats, image carousels, and GitHub/demo links
- **Video Gallery** — Short and long format video showcase with thumbnail navigation
- **Contact Form** — With an optional video editing order form (price, format, duration, mission type)
- **Admin Panel** — Password-protected CMS to manage all content
- **File Uploads** — Drag-and-drop uploads up to 500MB via Vercel Blob
- **Database Init** — One-click PostgreSQL setup from the admin panel

## Screenshots

> Screenshots coming soon

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite 5, TypeScript, Tailwind CSS, Framer Motion |
| UI | Radix UI, Lucide React, class-variance-authority |
| Backend | Vercel Serverless Functions |
| Database | PostgreSQL (Neon) |
| Storage | Vercel Blob |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database ([Neon](https://neon.tech) recommended)
- Vercel Blob token

### Installation

```bash
git clone https://github.com/jimmy-ngome/Jimmy-Portfolio.git
cd Jimmy-Portfolio
npm install
```

### Environment Variables

Create a `.env.local` file:

```
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_xxx
VITE_API_URL=http://localhost:3000/api
```

### Run

```bash
# With Vercel CLI (recommended, enables serverless functions)
vercel dev

# Or Vite only (frontend)
npm run dev
```

## Project Structure

```
├── api/
│   ├── projects.js     # Project CRUD
│   ├── videos.js       # Video management
│   ├── settings.js     # Site settings
│   ├── upload.js       # Vercel Blob uploads
│   └── init-db.js      # Database initialization
├── database/
│   └── schema.sql      # PostgreSQL schema
├── src/
│   ├── components/
│   │   ├── MontagePage.jsx    # Video gallery
│   │   ├── ProjectPage.jsx    # Project showcase
│   │   ├── ContactPage.tsx    # Contact form
│   │   ├── AdminPage.jsx      # Admin CMS
│   │   ├── AdminLogin.jsx     # Admin auth
│   │   └── Navigation.jsx     # Site navigation
│   ├── context/
│   │   └── PortfolioContext.jsx  # Global state
│   ├── lib/
│   │   └── api.js             # API client
│   └── App.jsx
└── vercel.json
```

## Admin Access

Double-click the logo dot in the navigation bar to access the admin panel.

## License

MIT
