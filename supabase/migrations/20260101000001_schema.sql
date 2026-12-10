-- HelperNote: core schema
create extension if not exists pg_trgm with schema extensions;

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

-- Normalizes Uzbek text for search: lowercase and strips apostrophe-like
-- characters so that "oʻ", "o'", "o‘" and "o" all match each other.
create or replace function public.norm_uz(input text)
returns text
language sql
immutable
parallel safe
as $$
  select lower(translate(coalesce(input, ''), E'ʻʼ''‘’`´', ''));
$$;

-- Strips HTML tags (used to index rich text content).
create or replace function public.strip_html(input text)
returns text
language sql
immutable
parallel safe
as $$
  select regexp_replace(coalesce(input, ''), '<[^>]+>', ' ', 'g');
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- sections / articles
-- ---------------------------------------------------------------------------

create table public.sections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  icon text not null default 'book-open',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.sections (id) on delete cascade,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content jsonb not null default '{"type":"doc","content":[]}'::jsonb,
  content_html text not null default '',
  cover_image_url text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_vector tsvector
);
create index articles_section_idx on public.articles (section_id, sort_order);
create index articles_search_idx on public.articles using gin (search_vector);
create index articles_title_trgm_idx on public.articles
  using gin (public.norm_uz(title) extensions.gin_trgm_ops);

-- ---------------------------------------------------------------------------
-- subjects
-- ---------------------------------------------------------------------------

create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  semester smallint not null check (semester in (1, 2)),
  credits numeric(3, 1),
  description text not null default '',
  exam_format text not null default '',
  key_topics text not null default '',
  tips text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_vector tsvector
);
create index subjects_semester_idx on public.subjects (semester, sort_order);
create index subjects_search_idx on public.subjects using gin (search_vector);
create index subjects_name_trgm_idx on public.subjects
  using gin (public.norm_uz(name) extensions.gin_trgm_ops);

create table public.subject_resources (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects (id) on delete cascade,
  title text not null,
  url text not null,
  type text not null default 'other'
    check (type in ('book', 'video', 'course', 'website', 'article', 'other')),
  note text not null default '',
  sort_order integer not null default 0
);
create index subject_resources_subject_idx on public.subject_resources (subject_id, sort_order);

-- ---------------------------------------------------------------------------
-- roadmaps
-- ---------------------------------------------------------------------------

create table public.tracks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  icon text not null default 'map',
  color text not null default 'blue',
  parent_id uuid references public.tracks (id) on delete cascade,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index tracks_parent_idx on public.tracks (parent_id, sort_order);

create table public.roadmap_nodes (
  id uuid primary key default gen_random_uuid(),
  track_id uuid not null references public.tracks (id) on delete cascade,
  parent_id uuid references public.roadmap_nodes (id) on delete cascade,
  title text not null,
  description text not null default '',
  node_type text not null default 'topic'
    check (node_type in ('topic', 'subtopic', 'recommended', 'optional')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_vector tsvector
);
create index roadmap_nodes_track_idx on public.roadmap_nodes (track_id, parent_id, sort_order);
create index roadmap_nodes_search_idx on public.roadmap_nodes using gin (search_vector);
create index roadmap_nodes_title_trgm_idx on public.roadmap_nodes
  using gin (public.norm_uz(title) extensions.gin_trgm_ops);

create table public.node_resources (
  id uuid primary key default gen_random_uuid(),
  node_id uuid not null references public.roadmap_nodes (id) on delete cascade,
  title text not null,
  url text not null,
  type text not null default 'other'
    check (type in ('book', 'video', 'course', 'website', 'article', 'other')),
  sort_order integer not null default 0
);
create index node_resources_node_idx on public.node_resources (node_id, sort_order);

-- ---------------------------------------------------------------------------
-- deadlines / settings
-- ---------------------------------------------------------------------------

create table public.deadlines (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  date timestamptz not null,
  type text not null default 'other'
    check (type in ('midterm', 'final', 'assignment', 'other')),
  subject_id uuid references public.subjects (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index deadlines_date_idx on public.deadlines (date);

create table public.settings (
  key text primary key,
  value jsonb not null default 'null'::jsonb
);

-- ---------------------------------------------------------------------------
-- Triggers: updated_at
-- ---------------------------------------------------------------------------

create trigger sections_updated_at before update on public.sections
  for each row execute function public.set_updated_at();
create trigger articles_updated_at before update on public.articles
  for each row execute function public.set_updated_at();
create trigger subjects_updated_at before update on public.subjects
  for each row execute function public.set_updated_at();
create trigger tracks_updated_at before update on public.tracks
  for each row execute function public.set_updated_at();
create trigger roadmap_nodes_updated_at before update on public.roadmap_nodes
  for each row execute function public.set_updated_at();
create trigger deadlines_updated_at before update on public.deadlines
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Triggers: search vectors ('simple' config: there is no Uzbek dictionary)
-- ---------------------------------------------------------------------------

create or replace function public.articles_search_vector()
returns trigger
language plpgsql
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('simple', public.norm_uz(new.title)), 'A') ||
    setweight(to_tsvector('simple', public.norm_uz(new.excerpt)), 'B') ||
    setweight(to_tsvector('simple', public.norm_uz(public.strip_html(new.content_html))), 'C');
  return new;
end;
$$;
create trigger articles_search_vector before insert or update on public.articles
  for each row execute function public.articles_search_vector();

create or replace function public.subjects_search_vector()
returns trigger
language plpgsql
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('simple', public.norm_uz(new.name)), 'A') ||
    setweight(to_tsvector('simple', public.norm_uz(public.strip_html(new.description))), 'B') ||
    setweight(to_tsvector('simple', public.norm_uz(public.strip_html(
      new.key_topics || ' ' || new.exam_format || ' ' || new.tips))), 'C');
  return new;
end;
$$;
create trigger subjects_search_vector before insert or update on public.subjects
  for each row execute function public.subjects_search_vector();

create or replace function public.roadmap_nodes_search_vector()
returns trigger
language plpgsql
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('simple', public.norm_uz(new.title)), 'A') ||
    setweight(to_tsvector('simple', public.norm_uz(public.strip_html(new.description))), 'B');
  return new;
end;
$$;
create trigger roadmap_nodes_search_vector before insert or update on public.roadmap_nodes
  for each row execute function public.roadmap_nodes_search_vector();

-- Keep published_at in sync with is_published.
create or replace function public.articles_set_published_at()
returns trigger
language plpgsql
as $$
begin
  if new.is_published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;
create trigger articles_published_at before insert or update on public.articles
  for each row execute function public.articles_set_published_at();
