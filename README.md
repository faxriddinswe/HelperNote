# HelperNote

Universitetning 1-kurs (Foundation) talabalari uchun ochiq qoʻllanma va roadmap sayti. Talabalar roʻyxatdan oʻtmaydi; kontentni bitta admin `/admin` orqali boshqaradi.

**Sayt:** https://helpernote.vercel.app

## Imkoniyatlar

- **Boʻlimlar va maqolalar:** mundarija, oʻqish vaqti, yangilangan sana, oldingi/keyingi maqola.
- **Fanlar:** semestr boʻyicha, imtihon formati, asosiy mavzular, maslahatlar va resurslar.
- **Roadmap:** avtomatik joylashuvli (dagre) vertikal diagramma, yon panelda tavsif va resurslar, mobil qurilmada accordion roʻyxat.
- **Taqvim:** imtihon va topshiriq muddatlari, qolgan vaqt hisoblagichi (Toshkent vaqti).
- **Qidiruv:** `Ctrl/Cmd + K` palitrasi va `/qidiruv` sahifasi; matn + xato yozuvga chidamli (pg_trgm).
- **Admin panel:** boʻlimlar, maqolalar (Tiptap muharriri, rasm yuklash), fanlar, roadmap daraxti (drag & drop), deadlinelar, sozlamalar.
- Yorugʻ/qorongʻi mavzu, 360px dan boshlab moslashuvchan dizayn, klaviatura va ekran oʻqish vositalari uchun moslashtirilgan.

## Texnologiyalar

Next.js (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui (Radix) · Supabase (Postgres, Auth, Storage) · Tiptap · @xyflow/react + dagre · dnd-kit · cmdk · Motion · zod + react-hook-form.

## Mahalliy ishga tushirish

```bash
npm install
cp .env.example .env.local   # qiymatlarni toʻldiring
npm run dev                  # http://localhost:3000
```

### Muhit oʻzgaruvchilari

| Nomi                            | Izoh                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase loyihasi manzili                                                     |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable (anon) kalit; brauzerga chiqadi, RLS bilan himoyalangan           |
| `SUPABASE_SERVICE_ROLE_KEY`     | **Maxfiy** kalit, faqat serverda. Hech qachon `NEXT_PUBLIC_` bilan boshlamang |
| `ADMIN_EMAILS`                  | Vergul bilan ajratilgan admin email(lar)i                                     |
| `NEXT_PUBLIC_SITE_URL`          | Sayt manzili (sitemap, OG, canonical uchun)                                   |

## Supabase sozlash

1. https://supabase.com da loyiha yarating.
2. SQL Editor da `supabase/migrations/` ichidagi fayllarni **tartib bilan** ishga tushiring (`…0001_schema`, `…0002_rls`, `…0003_storage`, `…0004_search`).
3. Boshlangʻich (namuna) kontent uchun `supabase/seed.sql` ni ishga tushiring. Barcha namuna matnlar `[TO'LDIRING]` belgisi bilan, ularni admin paneldan haqiqiylariga almashtiring.
4. **Authentication → Providers → Email** da _Allow new users to sign up_ ni **oʻchiring** (admin foydalanuvchini qoʻlda yarating).
5. Admin foydalanuvchi: Authentication → Users → _Add user_ (email + parol, "Auto confirm" yoqilgan). Keyin parolni boshqa joydan oʻzgartirish uchun:
   ```bash
   ADMIN_PASSWORD='yangi-kuchli-parol' npm run admin:password -- admin@example.com
   ```
6. Tiplarni qayta yaratish (sxema oʻzgarsa): `npm run db:types`.

## Admin panel

`/admin` ga email + parol bilan kiriladi. Kirish uchun email `admins` jadvalida boʻlishi kerak (`ADMIN_EMAILS` dagi emaillar avtomatik qoʻshiladi). Har bir server action alohida admin tekshiruvidan oʻtadi, jadvallar esa RLS bilan himoyalangan.

- Telegram guruh havolasi: **Sozlamalar** sahifasida.
- Roadmap: **Roadmap → yoʻnalish** ichida mavzularni sudrab tartiblang; quyi mavzuni boshqa mavzu ustiga tashlab koʻchirish mumkin. Koordinatalar kiritilmaydi, joylashuv avtomatik.

## Vercel ga deploy

1. Reponi Vercel ga import qiling (Framework: Next.js, qoʻshimcha sozlama shart emas).
2. Environment Variables ga yuqoridagi 5 ta oʻzgaruvchini kiriting (`NEXT_PUBLIC_SITE_URL` = haqiqiy manzil).
3. Deploy qiling, soʻng Supabase → Authentication → URL Configuration da _Site URL_ ga production manzilni yozing.

### Deploydan oldingi tekshiruv ro'yxati

- [ ] `npm run typecheck && npm run lint && npm run build` xatosiz oʻtadi
- [ ] Admin paroli kuchli (kamida 12 belgi) va Supabase secret kaliti yangilangan
- [ ] Supabase da ochiq roʻyxatdan oʻtish oʻchirilgan
- [ ] `ADMIN_EMAILS` toʻgʻri
- [ ] Namuna matnlardagi `[TO'LDIRING]` lar almashtirilgan
- [ ] Sozlamalarda Telegram havolasi kiritilgan
- [ ] Production manzil Supabase _Site URL_ ida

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
app/admin/      admin panel (proxy.ts bilan himoyalangan)
components/     UI, kontent, roadmap, qidiruv, admin komponentlari
lib/            ma'lumot qatlami, validatsiya, yordamchilar
supabase/       migratsiyalar va seed
```
