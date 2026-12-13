# Swaroop

Landing page and waitlist application for Swaroop, built with Next.js, React, TypeScript, and Tailwind CSS.

## Current Status

Demo site / active web application with a `/` landing route and `/api/waitlist` endpoint.

## What's Inside

- `app/` - Next.js App Router pages, layout, global styles, and `/api/waitlist` route
- `components/` - UI components and sections
- `lib/` - Utility helpers and client setup
- `public/` - Static brand assets and images
- `next.config.mjs` - Next.js configuration
- `vercel.json` - Vercel deployment configuration

## How to Run / Visit

### To install and run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Rajbin-1/swaroop.git
   cd swaroop
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Configure any required environment variables in `.env.local` if connecting the waitlist API to Supabase.
4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in any modern web browser.
5. Build and run for production:
   ```bash
   npm run build
   npm run start
   ```

## Author

Rajbin Karki (https://rajbinkarki.vercel.app/)
