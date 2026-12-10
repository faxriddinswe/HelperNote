-- HelperNote seed data. Idempotent: safe to run more than once.
-- Every university-specific fact is a [TO'LDIRING] placeholder. Do not invent facts.

-- Admin: replace with your Google account email, then run again (or insert manually).
-- insert into public.admins (email) values ('you@example.com') on conflict do nothing;

insert into public.settings (key, value) values
  ('telegram_group_url', '""'::jsonb),
  ('site_description', '"Foundation (1-kurs) talabalari uchun qoʻllanma."'::jsonb)
on conflict (key) do nothing;

insert into public.sections (slug, title, description, icon, sort_order) values
  ('orientatsiya', 'Orientatsiya', 'Universitetda birinchi qadamlar: bilishingiz kerak boʻlgan asosiy narsalar.', 'compass', 1),
  ('assignment-yozish', 'Assignment yozish', 'Topshiriqlar qanday koʻrinishda boʻladi va ularni qanday yozish kerak.', 'pen-line', 2),
  ('imtihonlar', 'Imtihonlar', 'Imtihonlar qanday oʻtadi va nimalarga eʼtibor berish kerak.', 'clipboard-check', 3),
  ('grant', 'Grant', 'Grant (davlat hisobidagi oʻrin) yutib olish boʻyicha maslahatlar.', 'award', 4),
  ('maslahatlar', 'Maslahatlar', 'Umumiy foydali maslahatlar.', 'lightbulb', 5)
on conflict (slug) do nothing;

-- One placeholder article per section (so listing pages can be tested).
insert into public.articles (section_id, slug, title, excerpt, content, content_html, is_published, sort_order)
select s.id,
       s.slug || '-namuna-maqola',
       s.title || ': namuna maqola [TO''LDIRING]',
       'Bu namuna maqola. Matnni admin panel orqali almashtiring. [TO''LDIRING]',
       jsonb_build_object('type', 'doc', 'content', jsonb_build_array(
         jsonb_build_object('type', 'paragraph', 'content', jsonb_build_array(
           jsonb_build_object('type', 'text', 'text', 'Maqola matni [TO''LDIRING].')))
       )),
       '<p>Maqola matni [TO''LDIRING].</p>',
       true,
       1
from public.sections s
on conflict (slug) do nothing;

-- Subjects: placeholders only (real subject names are not known).
insert into public.subjects (slug, name, semester, credits, description, exam_format, key_topics, tips, is_published, sort_order) values
  ('fan-1-semestr-namuna', 'Fan nomi (1-semestr) [TO''LDIRING]', 1, null,
   '<p>Fan tavsifi [TO''LDIRING].</p>', '<p>Imtihon formati [TO''LDIRING].</p>',
   '<ul><li>Asosiy mavzu [TO''LDIRING]</li></ul>', '<p>Maslahat [TO''LDIRING].</p>', true, 1),
  ('fan-2-semestr-namuna', 'Fan nomi (2-semestr) [TO''LDIRING]', 2, null,
   '<p>Fan tavsifi [TO''LDIRING].</p>', '<p>Imtihon formati [TO''LDIRING].</p>',
   '<ul><li>Asosiy mavzu [TO''LDIRING]</li></ul>', '<p>Maslahat [TO''LDIRING].</p>', true, 1)
on conflict (slug) do nothing;

insert into public.subject_resources (subject_id, title, url, type, sort_order)
select s.id, 'Resurs nomi [TO''LDIRING]', 'https://example.com', 'website', 1
from public.subjects s
where s.slug in ('fan-1-semestr-namuna', 'fan-2-semestr-namuna')
  and not exists (select 1 from public.subject_resources r where r.subject_id = s.id);

-- Tracks ---------------------------------------------------------------------

insert into public.tracks (slug, title, description, icon, color, parent_id, sort_order, is_published) values
  ('foundation', 'Foundation', '1-kurs: barcha talabalar uchun umumiy yoʻl xaritasi. [TO''LDIRING]', 'graduation-cap', 'blue', null, 1, true),
  ('software-engineering', 'Software Engineering', 'Dasturiy taʼminot muhandisligi yoʻnalishi. [TO''LDIRING]', 'code-xml', 'blue', null, 2, true),
  ('ai', 'AI', 'Sunʼiy intellekt yoʻnalishi. [TO''LDIRING]', 'brain', 'violet', null, 3, true),
  ('data-analytics', 'Data Analytics', 'Maʼlumotlar tahlili yoʻnalishi. [TO''LDIRING]', 'chart-column', 'green', null, 4, true),
  ('business-analytics', 'Business Analytics', 'Biznes tahlili yoʻnalishi. [TO''LDIRING]', 'briefcase', 'amber', null, 5, true)
on conflict (slug) do nothing;

insert into public.tracks (slug, title, description, icon, color, parent_id, sort_order, is_published)
select v.slug, v.title, v.description, v.icon, 'blue', p.id, v.sort_order, true
from public.tracks p,
     (values
       ('frontend', 'Frontend', 'Frontend yoʻl xaritasi. [TO''LDIRING]', 'layout-dashboard', 1),
       ('backend', 'Backend', 'Backend yoʻl xaritasi. [TO''LDIRING]', 'server', 2)
     ) as v(slug, title, description, icon, sort_order)
where p.slug = 'software-engineering'
on conflict (slug) do nothing;

-- Roadmap nodes: 3-4 generic placeholders per leaf roadmap ---------------------
-- Software Engineering itself has no nodes: it shows the Frontend / Backend choice.

do $$
declare
  tr record;
  n1 uuid;
  n2 uuid;
begin
  for tr in
    select id from public.tracks
    where slug in ('foundation', 'frontend', 'backend', 'ai', 'data-analytics', 'business-analytics')
  loop
    continue when exists (select 1 from public.roadmap_nodes where track_id = tr.id);

    insert into public.roadmap_nodes (track_id, title, description, node_type, sort_order)
      values (tr.id, 'Asosiy tushunchalar [TO''LDIRING]', '<p>Tavsif [TO''LDIRING].</p>', 'topic', 1)
      returning id into n1;
    insert into public.roadmap_nodes (track_id, parent_id, title, description, node_type, sort_order) values
      (tr.id, n1, 'Quyi mavzu A [TO''LDIRING]', '<p>Tavsif [TO''LDIRING].</p>', 'subtopic', 1),
      (tr.id, n1, 'Tavsiya etiladi [TO''LDIRING]', '<p>Tavsif [TO''LDIRING].</p>', 'recommended', 2);
    insert into public.node_resources (node_id, title, url, type, sort_order)
      values (n1, 'Resurs nomi [TO''LDIRING]', 'https://example.com', 'article', 1);

    insert into public.roadmap_nodes (track_id, title, description, node_type, sort_order)
      values (tr.id, 'Oʻrta bosqich [TO''LDIRING]', '<p>Tavsif [TO''LDIRING].</p>', 'topic', 2)
      returning id into n2;
    insert into public.roadmap_nodes (track_id, parent_id, title, description, node_type, sort_order)
      values (tr.id, n2, 'Ixtiyoriy mavzu [TO''LDIRING]', '<p>Tavsif [TO''LDIRING].</p>', 'optional', 1);

    insert into public.roadmap_nodes (track_id, title, description, node_type, sort_order)
      values (tr.id, 'Ilgʻor bosqich [TO''LDIRING]', '<p>Tavsif [TO''LDIRING].</p>', 'topic', 3);
  end loop;
end;
$$;

-- Deadlines: placeholder dates relative to the seed time -----------------------

insert into public.deadlines (title, description, date, type)
select v.title, 'Sana va tavsif [TO''LDIRING].', now() + v.delta, v.type
from (values
  ('Oraliq nazorat [TO''LDIRING]', interval '14 days', 'midterm'),
  ('Assignment topshirish [TO''LDIRING]', interval '21 days', 'assignment'),
  ('Yakuniy imtihon [TO''LDIRING]', interval '60 days', 'final')
) as v(title, delta, type)
where not exists (select 1 from public.deadlines);
