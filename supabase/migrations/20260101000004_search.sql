-- HelperNote: single search RPC over articles, subjects and roadmap nodes.
-- SECURITY INVOKER (default): RLS applies, so anon only finds published content.

create or replace function public.search_content(q text, max_results integer default 20)
returns table (
  kind text,
  id uuid,
  title text,
  snippet text,
  href text,
  rank real
)
language plpgsql
stable
set search_path = public, extensions
set pg_trgm.word_similarity_threshold = '0.4'
as $$
declare
  nq text := public.norm_uz(trim(q));
  tsq tsquery;
begin
  if length(nq) < 2 then
    return;
  end if;

  -- Prefix matching on every word ("imtih grant" -> 'imtih':* & 'grant':*).
  select to_tsquery('simple', string_agg(w || ':*', ' & '))
    into tsq
    from (
      select regexp_replace(w, '[^[:alnum:]]', '', 'g') as w
      from regexp_split_to_table(nq, '\s+') as w
    ) words
   where w <> '';

  return query
  with hits as (
    select 'article'::text as kind, a.id, a.title,
           a.excerpt as snippet,
           '/maqola/' || a.slug as href,
           (coalesce(ts_rank(a.search_vector, tsq), 0)
             + word_similarity(nq, public.norm_uz(a.title)))::real as rank
      from public.articles a
     where a.search_vector @@ tsq
        or nq operator(extensions.<%) public.norm_uz(a.title)
    union all
    select 'subject', s.id, s.name,
           left(public.strip_html(s.description), 160),
           '/fanlar/' || s.slug,
           (coalesce(ts_rank(s.search_vector, tsq), 0)
             + word_similarity(nq, public.norm_uz(s.name)))::real
      from public.subjects s
     where s.search_vector @@ tsq
        or nq operator(extensions.<%) public.norm_uz(s.name)
    union all
    select 'node', n.id, n.title,
           left(public.strip_html(n.description), 160),
           case when t.parent_id is null
                then '/roadmap/' || t.slug || '?node=' || n.id
                else '/roadmap/' || p.slug || '/' || t.slug || '?node=' || n.id
           end,
           (coalesce(ts_rank(n.search_vector, tsq), 0)
             + word_similarity(nq, public.norm_uz(n.title)))::real
      from public.roadmap_nodes n
      join public.tracks t on t.id = n.track_id
      left join public.tracks p on p.id = t.parent_id
     where n.search_vector @@ tsq
        or nq operator(extensions.<%) public.norm_uz(n.title)
  )
  select h.kind, h.id, h.title, h.snippet, h.href, h.rank
    from hits h
   order by h.rank desc, h.title
   limit least(greatest(max_results, 1), 50);
end;
$$;

grant execute on function public.search_content(text, integer) to anon, authenticated;
