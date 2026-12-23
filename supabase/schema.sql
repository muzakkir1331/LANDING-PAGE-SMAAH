-- =====================================================================
-- SKEMA PANGKALAN DATA SUPABASE: PORTAL RASMI SMA AL-HASANAH (SABK)
-- Tampal dan jalankan skrip ini sekali di Supabase -> SQL Editor
-- Tidak memerlukan konfigurasi Google OAuth.
-- =====================================================================

-- 1. Jadual kandungan CMS portal (Pengumuman, Profil, Takwim 2026, Pautan KPM, Bangunan 3D, Galeri)
create table if not exists public.site_content (
  id text primary key default 'smaah-2026',
  data jsonb not null,
  updated_by text,
  updated_at timestamptz not null default now()
);

-- 2. Aktifkan Row Level Security (RLS)
alter table public.site_content enable row level security;

-- 3. Polisi bacaan awam (semua Ibu Bapa & Guru boleh membaca kandungan terkini)
drop policy if exists "Public can read site_content" on public.site_content;
create policy "Public can read site_content"
  on public.site_content
  for select
  using (true);

-- Buang polisi penulisan terus supaya semua suntingan melalui fungsi RPC berkatalaluan
drop policy if exists "Admins can insert site_content" on public.site_content;
drop policy if exists "Admins can update site_content" on public.site_content;

-- 4. Fungsi RPC selamat untuk menyimpan suntingan dengan pengesahan kata laluan sekolah
create or replace function public.save_smaah_content(
  p_password text,
  p_data jsonb,
  p_updated_by text default 'Guru / Admin SMAAH'
)
returns boolean
language plpgsql
security definer
as $$
begin
  if p_password is distinct from 'CFT80018088' then
    raise exception 'Kata laluan akses guru/admin tidak sah.';
  end if;

  insert into public.site_content (id, data, updated_by, updated_at)
  values ('smaah-2026', p_data, coalesce(nullif(p_updated_by, ''), 'Guru / Admin SMAAH'), now())
  on conflict (id) do update
    set data = excluded.data,
        updated_by = excluded.updated_by,
        updated_at = now();

  return true;
end;
$$;

-- Benarkan panggilan fungsi RPC daripada klien web (anon & authenticated)
grant execute on function public.save_smaah_content(text, jsonb, text) to anon, authenticated;

-- 5. Aktifkan Supabase Realtime untuk jadual site_content supaya perubahan
--    terpapar serta-merta kepada semua Ibu Bapa & Guru
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'site_content'
  ) then
    alter publication supabase_realtime add table public.site_content;
  end if;
end $$;
