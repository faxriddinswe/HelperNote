# HelperNote

Universitetning 1-kurs (Foundation) talabalari uchun ochiq qoʻllanma va roadmap sayti. Talabalar roʻyxatdan oʻtmaydi; kontent Supabase jadvallarida saqlanadi va Supabase **Table Editor** orqali tahrirlanadi.

**Sayt:** https://helpernote.vercel.app

## Imkoniyatlar

- **Boʻlimlar va maqolalar:** mundarija, oʻqish vaqti, yangilangan sana, oldingi/keyingi maqola.
- **Fanlar:** semestr boʻyicha, imtihon formati, asosiy mavzular, maslahatlar va resurslar.
- **Roadmap:** avtomatik joylashuvli (dagre) vertikal diagramma, yon panelda tavsif va resurslar, mobil qurilmada accordion roʻyxat.
- **Taqvim:** imtihon va topshiriq muddatlari, qolgan vaqt hisoblagichi (Toshkent vaqti).
- **Qidiruv:** `Ctrl/Cmd + K` palitrasi va `/qidiruv` sahifasi; matn + xato yozuvga chidamli (pg_trgm).
- Yorugʻ/qorongʻi mavzu, 360px dan boshlab moslashuvchan dizayn, klaviatura va ekran oʻqish vositalari uchun moslashtirilgan.

## Texnologiyalar

Next.js (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui (Radix) · Supabase (Postgres, Storage) · @xyflow/react + dagre · cmdk · Motion.

## Mahalliy ishga tushirish

```bash
npm install
cp .env.example .env.local   # qiymatlarni toʻldiring
npm run dev                  # http://localhost:3000
```

### Muhit oʻzgaruvchilari

| Nomi                            | Izoh                                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase loyihasi manzili                                                                              |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable (anon) kalit; brauzerga chiqadi, RLS faqat eʼlon qilingan kontentni oʻqishga ruxsat beradi |
| `NEXT_PUBLIC_SITE_URL`          | Sayt manzili (sitemap, OG, canonical uchun)                                                            |

## Supabase sozlash

1. https://supabase.com da loyiha yarating.
2. SQL Editor da `supabase/migrations/` ichidagi fayllarni **tartib bilan** ishga tushiring (`…0001_schema`, `…0002_rls`, `…0003_storage`, `…0004_search`).
3. Boshlangʻich (namuna) kontent uchun `supabase/seed.sql` ni ishga tushiring. Barcha namuna matnlar `[TO'LDIRING]` belgisi bilan, ularni Table Editor orqali haqiqiylariga almashtiring.
4. Saytda ochiq maʼlumotlar RLS bilan himoyalangan: anonim foydalanuvchi faqat `is_published = true` kontentni **oʻqiy** oladi, yoza olmaydi.
5. Tiplarni qayta yaratish (sxema oʻzgarsa): `npm run db:types`.

## Kontentni tahrirlash

Admin panel yoʻq. Kontent Supabase → **Table Editor** orqali tahrirlanadi:

| Jadval                                      | Nima                                                                               |
| ------------------------------------------- | ---------------------------------------------------------------------------------- |
| `sections`, `articles`                      | Boʻlimlar va maqolalar (`content_html` ga HTML yoziladi; `is_published` ni yoqing) |
| `subjects`, `subject_resources`             | Fanlar va resurslar                                                                |
| `tracks`, `roadmap_nodes`, `node_resources` | Roadmap: `parent_id` va `sort_order` bilan daraxt (joylashuv avtomatik)            |
| `deadlines`                                 | Muddatlar (vaqt UTC da; Toshkent = UTC+5)                                          |
| `settings`                                  | `telegram_group_url`, `site_description`                                           |

Rasmlar uchun `images` bucket (Storage) ga yuklab, ochiq havolani maqola HTML iga qoʻying. Oʻzgarishlar saytda ~1 daqiqada koʻrinadi.

## Vercel ga deploy

1. Reponi Vercel ga import qiling (Framework: Next.js, qoʻshimcha sozlama shart emas).
2. Environment Variables ga yuqoridagi 3 ta oʻzgaruvchini kiriting (`NEXT_PUBLIC_SITE_URL` = haqiqiy manzil).
3. Deploy qiling.

### Deploydan oldingi tekshiruv ro'yxati

- [ ] `npm run typecheck && npm run lint && npm run build` xatosiz oʻtadi
- [ ] Namuna matnlardagi `[TO'LDIRING]` lar almashtirilgan
- [ ] `settings` jadvalida `telegram_group_url` kiritilgan

## Foydali buyruqlar

```bash
npm run dev           # ishlab chiqish serveri
npm run build         # production build
npm run typecheck     # TypeScript tekshiruvi
npm run lint          # ESLint
npm run format        # Prettier
```

## Loyiha tuzilishi

```
app/(site)/     ommaviy sahifalar
components/     UI, kontent, roadmap, qidiruv komponentlari
lib/            ma'lumot qatlami, validatsiya, yordamchilar
supabase/       migratsiyalar va seed
```
