alter table public.faculty
add column if not exists experience text,
add column if not exists profile_details jsonb default '{}'::jsonb;
