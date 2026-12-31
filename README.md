# Vijay Tailors — Digital Tailoring & Order Management Platform

Bespoke tailoring and custom clothing platform for Men, Women & Kids, built with **React, TypeScript, Tailwind CSS, Framer Motion, and Supabase**.

**Atelier Address:** 3/45, North Street, Keelapoovani, Srivaikundam, Thoothukudi, 628303  
**Contact:** +91 85089 90099 / +91 97884 99601

## Features
- **Design Catalogue:** Filter bespoke outfits by category, occasion, fabric, and price, with wishlist saving.
- **Interactive Custom Clothing Studio:** Live SVG garment preview (`Shirt`, `Kurta`, `3-Piece Suit`, `Bridal Blouse`) with fabric/colour swatches, collar, sleeve, button, fitting, embroidery (`+₹150`), urgent 48h stitching (`+₹350`), custom monogram, reference photo upload, promo codes, and 40% advance or full checkout.
- **Digital Measurement Vault:** Save and reuse family measurement profiles with home measuring instructions.
- **Appointments:** Book Shop Visits or Home Visits with date and time slots.
- **Live 8-Stage Order Tracking:** Track every stage from confirmation to delivery, settle balance payments, and print/download invoices.
- **Role-Based Portals:** Customer Dashboard, Tailor Workbench (stage updates & material requests), and Admin Command Center (orders, walk-in billing, staff/tailor management, fabric stock, appointments, and catalogue).
- **Bilingual Support:** English and தமிழ் (Tamil) toggle.

## Local Setup
```powershell
npm install
npm run dev
```

## Supabase Setup
1. Run `supabase/schema.sql` and `supabase/seed.sql` in your Supabase SQL Editor.
2. Copy `.env.example` to `.env` and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Restart `npm run dev`.

## Deployment (Vercel)
Push this repository to GitHub, import it at [vercel.com](https://vercel.com), add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Environment Variables, and deploy. `vercel.json` handles SPA routing rewrites.
