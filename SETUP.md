# Explore India — Setup & Architecture Guide

## 1. Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase credentials:
```bash
cp .env.example .env.local
```
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon/public key.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only service role key (never exposed to the client).
- `RESEND_API_KEY` (optional): For sending HTML quotation emails directly from the Admin Dashboard.

## 2. Database Setup (Supabase)
1. Open your Supabase project -> **SQL Editor**.
2. Paste and run the contents of `supabase/schema.sql`.
   This creates `profiles`, `destinations`, `tour_packages`, `inquiries`, `quotations`, and `quotation_items` with indexes, triggers, and strict Row Level Security (RLS) policies.
3. Create an admin user in **Authentication -> Users** (e.g., `admin@exploreindia.in`).
4. Promote that user to `admin` in the SQL Editor:
   ```sql
   update public.profiles
   set role = 'admin', full_name = 'Explore India Admin'
   where email = 'admin@exploreindia.in';
   ```

## 3. Running Locally
```bash
npm install
npm run dev
```
- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`
- Admin dashboard: `http://localhost:3000/admin`
