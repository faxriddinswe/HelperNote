-- HelperNote: admins + Row Level Security

create table public.admins (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

-- True when the signed-in user's (verified) email is in public.admins.
-- SECURITY DEFINER so policies can read admins without exposing the table.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.admins enable row level security;
alter table public.sections enable row level security;
alter table public.articles enable row level security;
alter table public.subjects enable row level security;
alter table public.subject_resources enable row level security;
alter table public.tracks enable row level security;
alter table public.roadmap_nodes enable row level security;
alter table public.node_resources enable row level security;
alter table public.deadlines enable row level security;
alter table public.settings enable row level security;

-- admins: only admins can see / manage the list (nobody can via anon).
create policy "admins: admin all" on public.admins
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Public read ---------------------------------------------------------------

create policy "sections: public read" on public.sections
  for select to anon, authenticated using (true);

create policy "articles: public read published" on public.articles
  for select to anon, authenticated using (is_published);

create policy "subjects: public read published" on public.subjects
  for select to anon, authenticated using (is_published);

create policy "subject_resources: public read" on public.subject_resources
  for select to anon, authenticated using (
    exists (select 1 from public.subjects s where s.id = subject_id and s.is_published)
  );

create policy "tracks: public read published" on public.tracks
  for select to anon, authenticated using (is_published);

create policy "roadmap_nodes: public read" on public.roadmap_nodes
  for select to anon, authenticated using (
    exists (select 1 from public.tracks t where t.id = track_id and t.is_published)
  );

create policy "node_resources: public read" on public.node_resources
  for select to anon, authenticated using (
    exists (
      select 1
      from public.roadmap_nodes n
      join public.tracks t on t.id = n.track_id
      where n.id = node_id and t.is_published
    )
  );

create policy "deadlines: public read" on public.deadlines
  for select to anon, authenticated using (true);

create policy "settings: public read" on public.settings
  for select to anon, authenticated using (true);

-- Admin: full access (also lets admins read drafts) -------------------------

do $$
declare
  t text;
begin
  foreach t in array array[
    'sections', 'articles', 'subjects', 'subject_resources', 'tracks',
    'roadmap_nodes', 'node_resources', 'deadlines', 'settings'
  ]
  loop
    execute format(
      'create policy %I on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())',
      t || ': admin all', t
    );
  end loop;
end;
$$;

-- Table privileges: RLS does the filtering; anon never gets write grants.
grant usage on schema public to anon, authenticated;
grant select on all tables in schema public to anon, authenticated;
revoke select on public.admins from anon;
grant insert, update, delete on all tables in schema public to authenticated;

-- Server-only service role (bypasses RLS) still needs table privileges.
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
