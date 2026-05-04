
# Dynamic College Website on Your Own Supabase

You said you'll connect your **own Supabase project**, so before I write any code I need you to do one setup step. Once that's done I'll execute the entire build in one pass.

---

## Step 1 — You connect Supabase (required first)

In Lovable, open the green **Supabase** button (top right of the editor) and connect the Supabase project you want to use. I cannot create tables, buckets, auth users, or the admin role until that connection exists, because Lovable Cloud is disabled per your choice.

When that's done, reply "connected" and I'll run everything below automatically.

---

## Step 2 — Database schema (I run these as migrations)

```text
settings           key (pk text), value (jsonb), updated_at
pages              id, slug (unique), title, hero_eyebrow, hero_subtitle,
                   hero_image_url, body (jsonb), updated_at
departments        id, slug (unique), name, summary, content (jsonb),
                   cover_url, sort_order
faculty            id, slug (unique), name, designation, department_id (fk),
                   bio, photo_url, email, phone, publications (jsonb),
                   sort_order
news_events       id, title, slug, vol_label, issue_date, summary,
                   cover_url, pdf_url, published (bool)
campus_gallery     id, title, image_url, category, sort_order
tenders            id, ref_no, title, deadline (date), status
                   ('open'|'closed'), file_url, posted_at
user_roles         id, user_id (fk auth.users), role (enum: admin, editor)
```

Plus:
- `app_role` enum + `has_role(user_id, role)` SECURITY DEFINER function (avoids RLS recursion).
- RLS on every table: **public SELECT** on content tables, **admin-only INSERT/UPDATE/DELETE** via `has_role(auth.uid(), 'admin')`.
- Two storage buckets: `public-media` (images, public read) and `tender-files` (PDFs, public read, admin write).

---

## Step 3 — Public site (designs unchanged)

I keep all current premium pages and components and swap their hardcoded content for Supabase queries via `@tanstack/react-query`:

| Page          | Source                                                        |
|---------------|---------------------------------------------------------------|
| Home          | `settings` (hero, welcome, scope, infra) + latest `news_events` |
| About         | `pages` row `slug='about'` + section blocks in `body` jsonb   |
| Academics     | `pages` row `slug='academics'`                                |
| Departments   | `departments` rows → existing `DepartmentLayout`              |
| Faculty       | `faculty` list + `/faculty/:slug` profile                     |
| Students      | `pages` row `slug='students'` + sub-pages                     |
| Newsletter    | `news_events` ordered by `issue_date desc`                    |
| Campus        | `campus_gallery` grouped by category                          |
| Tender        | `tenders` ordered by `posted_at desc`                         |
| Contact       | `pages` row `slug='contact'` + form writes to `contact_messages` |

Each page gets `<Skeleton>` loading states and a friendly "No data available" empty state. No layout changes — only data source changes.

---

## Step 4 — Auth + admin promotion

- `/auth` page: email + password sign up / sign in (Supabase). Sets up `onAuthStateChange` before `getSession`, redirects with `emailRedirectTo: window.location.origin`.
- After you sign up, I give you a one-line SQL snippet to run in Supabase SQL editor that inserts your `user_id` into `user_roles` with role `admin`. From then on, the admin panel is unlocked for you only.

---

## Step 5 — Admin panel at `/admin/*`

Separate layout with shadcn **Sidebar** (collapsible icon mode). Routes guarded by a `<RequireAdmin>` wrapper that checks `has_role` server-side via RPC.

```text
/admin                Dashboard (counts + recent activity)
/admin/pages          Pages CRUD (rich content editor for body jsonb)
/admin/departments    Departments CRUD + cover image upload
/admin/faculty        Faculty CRUD + photo upload
/admin/news           News/Newsletter CRUD + cover + PDF upload
/admin/gallery        Campus gallery CRUD + image upload, drag-sort
/admin/tenders        Tenders CRUD + PDF upload, open/closed toggle
/admin/settings       Home + global settings editor (key/value jsonb)
```

Every form uses **zod** validation, toasts for success/error, optimistic updates via react-query, and image/file uploads go through the Supabase Storage buckets above.

---

## Step 6 — Files I'll create / change

New: `src/integrations/supabase/client.ts` (auto-generated when you connect), `src/hooks/useAuth.ts`, `src/hooks/useIsAdmin.ts`, `src/components/RequireAdmin.tsx`, `src/components/admin/AdminSidebar.tsx`, `src/pages/Auth.tsx`, `src/pages/admin/*` (8 files), `src/lib/queries.ts`, plus migration SQL.

Edited: every public page in `src/pages/*` to read from Supabase, `src/App.tsx` for new routes, `src/components/Navbar.tsx` to show Login/Admin links when authenticated.

---

## What I need from you now

1. Click the **Supabase** button in Lovable and connect your project.
2. Reply **"connected"** and I'll run migrations, create buckets, build the admin panel, and rewire all pages — in one go.

If you'd rather I use **Lovable Cloud** instead (zero setup, same Supabase under the hood), just say so and I'll enable it and start immediately.
