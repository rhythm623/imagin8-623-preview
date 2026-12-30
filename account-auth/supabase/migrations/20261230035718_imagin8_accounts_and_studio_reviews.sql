begin;

create schema imagin8_private;
revoke all on schema imagin8_private from public, anon, authenticated;
-- Only reviewed owner-selected auth user IDs can review proofs.
create table imagin8_private.reviewers (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table public.imagin8_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  account_role text not null check (account_role in ('dancer','teacher','studio')),
  display_name text not null check (char_length(display_name) between 1 and 120),
  studio_name text,
  check (
    (account_role = 'studio' and studio_name is not null and char_length(studio_name) between 1 and 160)
    or (account_role <> 'studio' and studio_name is null)
  )
);

create table public.imagin8_studio_applications (
  user_id uuid primary key references public.imagin8_profiles(user_id) on delete cascade,
  proof_path text not null check (proof_path = user_id::text || '/proof'),
  state text not null default 'pending' check (state in ('pending','approved','rejected')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);

alter table imagin8_private.reviewers enable row level security;
alter table public.imagin8_profiles enable row level security;
alter table public.imagin8_studio_applications enable row level security;
revoke all on public.imagin8_profiles, public.imagin8_studio_applications from public, anon, authenticated;
grant select on public.imagin8_profiles, public.imagin8_studio_applications to authenticated;
grant insert (user_id,proof_path), update (state) on public.imagin8_studio_applications to authenticated;

create function imagin8_private.can_review() returns boolean
language sql stable security definer set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1 from imagin8_private.reviewers where user_id = auth.uid()
  );
$$;
revoke all on function imagin8_private.can_review() from public, anon, authenticated;
grant usage on schema imagin8_private to authenticated;
grant execute on function imagin8_private.can_review() to authenticated;
 
create function public.imagin8_is_reviewer() returns boolean
  language sql stable security invoker set search_path = ''
  as $$ select imagin8_private.can_review() $$;
revoke all on function public.imagin8_is_reviewer() from public, anon;
grant execute on function public.imagin8_is_reviewer() to authenticated;

create function imagin8_private.create_profile() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  role_name text := new.raw_user_meta_data->>'imagin8_role';
begin
  if role_name is null or role_name not in ('dancer','teacher','studio') then
    raise exception 'An IMAGIN8 account type is required.';
  end if;
  insert into public.imagin8_profiles(user_id,account_role,display_name,studio_name)
  values (
    new.id, role_name, trim(new.raw_user_meta_data->>'display_name'),
    case when role_name = 'studio' then trim(new.raw_user_meta_data->>'studio_name') else null end
  );
  return new;
end;
$$;
revoke all on function imagin8_private.create_profile() from public, anon, authenticated;
create trigger imagin8_create_profile after insert on auth.users
  for each row execute function imagin8_private.create_profile();

create policy "Read own profile or submitted studio profile" on public.imagin8_profiles
for select to authenticated
using (
  user_id = (select auth.uid()) or
  ((select imagin8_private.can_review()) and account_role = 'studio' and exists (
    select 1 from public.imagin8_studio_applications a where a.user_id = imagin8_profiles.user_id
  ))
);

create policy "Read own application or review queue" on public.imagin8_studio_applications
for select to authenticated
using (user_id = (select auth.uid()) or (select imagin8_private.can_review()));

-- Check the caller's fixed object path without recursively entering Storage RLS.
create function imagin8_private.has_own_studio_proof() returns boolean
language sql stable security definer set search_path = ''
as $$
  select auth.uid() is not null
    and exists (select 1 from public.imagin8_profiles p where p.user_id = auth.uid() and p.account_role = 'studio')
    and exists (select 1 from storage.objects o where o.bucket_id = 'imagin8-studio-proofs' and o.name = auth.uid()::text || '/proof');
$$;
revoke all on function imagin8_private.has_own_studio_proof() from public, anon, authenticated;
grant execute on function imagin8_private.has_own_studio_proof() to authenticated;

create policy "Submit own studio proof" on public.imagin8_studio_applications
for insert to authenticated
with check (
  user_id = (select auth.uid()) and state = 'pending'
  and (select imagin8_private.has_own_studio_proof())
);

create policy "Review another user's pending studio application" on public.imagin8_studio_applications
for update to authenticated
using ((select imagin8_private.can_review()) and user_id <> (select auth.uid()) and state = 'pending')
with check ((select imagin8_private.can_review()) and user_id <> (select auth.uid()) and state in ('approved','rejected'));

create function imagin8_private.record_review() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.reviewed_at := now();
  new.reviewed_by := auth.uid();
  return new;
end;
$$;
revoke all on function imagin8_private.record_review() from public, anon, authenticated;
create trigger imagin8_record_studio_review before update of state on public.imagin8_studio_applications
  for each row execute function imagin8_private.record_review();

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('imagin8-studio-proofs','imagin8-studio-proofs',false,5242880,array['application/pdf','image/jpeg','image/png']);

create policy "Read own proof or submitted proof for review" on storage.objects
for select to authenticated
using (
  bucket_id = 'imagin8-studio-proofs' and (
    name = (select auth.uid())::text || '/proof' or
    ((select imagin8_private.can_review()) and exists (
      select 1 from public.imagin8_studio_applications a where a.proof_path = objects.name
    ))
  )
);

create policy "Upload first proof to own studio path" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'imagin8-studio-proofs' and name = (select auth.uid())::text || '/proof'
  and exists (select 1 from public.imagin8_profiles p where p.user_id = (select auth.uid()) and p.account_role = 'studio')
  and not exists (select 1 from public.imagin8_studio_applications a where a.user_id = (select auth.uid()))
);

commit;
