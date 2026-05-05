-- Restrict has_role execute
revoke execute on function public.has_role(uuid, app_role) from anon, public;
grant execute on function public.has_role(uuid, app_role) to authenticated;

-- Replace broad bucket listing with object-level public access via URL only is automatic for public buckets;
-- drop the listing-permitting select policies; public URL access still works without storage.objects select.
drop policy if exists "public-media read" on storage.objects;
drop policy if exists "tender-files read" on storage.objects;

-- Tighten contact insert
drop policy if exists "Anyone submits contact" on public.contact_messages;
create policy "Anyone submits contact"
on public.contact_messages for insert
with check (
  length(trim(name)) between 1 and 120
  and length(trim(email)) between 3 and 200
  and length(trim(message)) between 1 and 5000
);