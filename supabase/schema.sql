-- =====================================================================
-- SKEMA PANGKALAN DATA SUPABASE: PORTAL RASMI SMA AL-HASANAH (SABK)
-- Tampal dan jalankan skrip ini sekali di Supabase -> SQL Editor
-- =====================================================================

-- 1. Jadual senarai e-mel DELIMa berstatus Admin
create table if not exists public.admin_users (
  email text primary key,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- 2. Jadual kandungan CMS portal (Pengumuman, Profil, Takwim 2026, Pautan KPM, Bangunan 3D, Galeri)
create table if not exists public.site_content (
  id text primary key default 'smaah-2026',
  data jsonb not null,
  updated_by text,
  updated_at timestamptz not null default now()
);

-- 3. Aktifkan Row Level Security (RLS)
alter table public.admin_users enable row level security;
alter table public.site_content enable row level security;

-- 4. Fungsi pembantu untuk menyemak sama ada pengguna yang log masuk ialah Admin DELIMa
create or replace function public.is_smaah_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
  and lower(coalesce(auth.jwt() ->> 'email', '')) like '%@moe-dl.edu.my';
$$;

-- 5. Polisi RLS untuk site_content
-- Semua pelawat (Ibu Bapa & Guru) boleh membaca kandungan terkini
drop policy if exists "Public can read site_content" on public.site_content;
create policy "Public can read site_content"
  on public.site_content
  for select
  using (true);

-- Hanya Admin DELIMa berdaftar boleh menambah atau menyunting kandungan
drop policy if exists "Admins can insert site_content" on public.site_content;
create policy "Admins can insert site_content"
  on public.site_content
  for insert
  to authenticated
  with check (public.is_smaah_admin());

drop policy if exists "Admins can update site_content" on public.site_content;
create policy "Admins can update site_content"
  on public.site_content
  for update
  to authenticated
  using (public.is_smaah_admin())
  with check (public.is_smaah_admin());

-- 6. Polisi RLS untuk admin_users
-- Pengguna berdaftar boleh menyemak status admin diri sendiri; Admin boleh melihat semua
drop policy if exists "Authenticated can read own admin status" on public.admin_users;
create policy "Authenticated can read own admin status"
  on public.admin_users
  for select
  to authenticated
  using (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    or public.is_smaah_admin()
  );

drop policy if exists "Admins can manage admin_users" on public.admin_users;
create policy "Admins can manage admin_users"
  on public.admin_users
  for all
  to authenticated
  using (public.is_smaah_admin())
  with check (public.is_smaah_admin());

-- 7. Masukkan e-mel Admin DELIMa permulaan
-- PENTING: Tukar kepada e-mel DELIMa rasmi Pengetua / Guru Data / Penyelaras Website SMAAH
insert into public.admin_users (email, role)
values
  ('admin.smaah@moe-dl.edu.my', 'admin'),
  ('g-cft8001@moe-dl.edu.my', 'admin')
on conflict (email) do nothing;

-- 8. Aktifkan Supabase Realtime untuk jadual site_content supaya perubahan Admin
--    terpapar serta-merta kepada semua Ibu Bapa & Guru
alter publication supabase_realtime add table public.site_content;
