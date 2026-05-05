-- ============ ROLES ============
create type public.app_role as enum ('admin', 'editor');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "Admins manage user_roles"
on public.user_roles for all
to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

-- ============ TIMESTAMP TRIGGER ============
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============ SETTINGS ============
create table public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.settings enable row level security;

create policy "Settings public read" on public.settings for select using (true);
create policy "Admins write settings" on public.settings for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger settings_updated before update on public.settings
  for each row execute function public.set_updated_at();

-- ============ PAGES ============
create table public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  hero_eyebrow text,
  hero_subtitle text,
  hero_image_url text,
  body jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.pages enable row level security;

create policy "Pages public read" on public.pages for select using (true);
create policy "Admins write pages" on public.pages for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger pages_updated before update on public.pages
  for each row execute function public.set_updated_at();

-- ============ DEPARTMENTS ============
create table public.departments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text,
  content jsonb not null default '{}'::jsonb,
  cover_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.departments enable row level security;

create policy "Departments public read" on public.departments for select using (true);
create policy "Admins write departments" on public.departments for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger departments_updated before update on public.departments
  for each row execute function public.set_updated_at();

-- ============ FACULTY ============
create table public.faculty (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  designation text,
  department_id uuid references public.departments(id) on delete set null,
  bio text,
  photo_url text,
  email text,
  phone text,
  publications jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.faculty enable row level security;

create policy "Faculty public read" on public.faculty for select using (true);
create policy "Admins write faculty" on public.faculty for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger faculty_updated before update on public.faculty
  for each row execute function public.set_updated_at();

-- ============ NEWS / EVENTS ============
create table public.news_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  vol_label text,
  issue_date date,
  summary text,
  cover_url text,
  pdf_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.news_events enable row level security;

create policy "News public read" on public.news_events for select using (published = true or public.has_role(auth.uid(),'admin'));
create policy "Admins write news" on public.news_events for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger news_updated before update on public.news_events
  for each row execute function public.set_updated_at();

-- ============ CAMPUS GALLERY ============
create table public.campus_gallery (
  id uuid primary key default gen_random_uuid(),
  title text,
  image_url text not null,
  category text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.campus_gallery enable row level security;

create policy "Gallery public read" on public.campus_gallery for select using (true);
create policy "Admins write gallery" on public.campus_gallery for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger gallery_updated before update on public.campus_gallery
  for each row execute function public.set_updated_at();

-- ============ TENDERS ============
create table public.tenders (
  id uuid primary key default gen_random_uuid(),
  ref_no text,
  title text not null,
  deadline date,
  status text not null default 'open' check (status in ('open','closed')),
  file_url text,
  posted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.tenders enable row level security;

create policy "Tenders public read" on public.tenders for select using (true);
create policy "Admins write tenders" on public.tenders for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create trigger tenders_updated before update on public.tenders
  for each row execute function public.set_updated_at();

-- ============ CONTACT MESSAGES ============
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;

create policy "Anyone submits contact" on public.contact_messages for insert with check (true);
create policy "Admins read contact" on public.contact_messages for select to authenticated
  using (public.has_role(auth.uid(),'admin'));
create policy "Admins delete contact" on public.contact_messages for delete to authenticated
  using (public.has_role(auth.uid(),'admin'));

-- ============ STORAGE BUCKETS ============
insert into storage.buckets (id, name, public) values ('public-media','public-media', true)
  on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('tender-files','tender-files', true)
  on conflict (id) do nothing;

create policy "public-media read" on storage.objects for select using (bucket_id = 'public-media');
create policy "public-media admin write" on storage.objects for insert to authenticated
  with check (bucket_id = 'public-media' and public.has_role(auth.uid(),'admin'));
create policy "public-media admin update" on storage.objects for update to authenticated
  using (bucket_id = 'public-media' and public.has_role(auth.uid(),'admin'));
create policy "public-media admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'public-media' and public.has_role(auth.uid(),'admin'));

create policy "tender-files read" on storage.objects for select using (bucket_id = 'tender-files');
create policy "tender-files admin write" on storage.objects for insert to authenticated
  with check (bucket_id = 'tender-files' and public.has_role(auth.uid(),'admin'));
create policy "tender-files admin update" on storage.objects for update to authenticated
  using (bucket_id = 'tender-files' and public.has_role(auth.uid(),'admin'));
create policy "tender-files admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'tender-files' and public.has_role(auth.uid(),'admin'));