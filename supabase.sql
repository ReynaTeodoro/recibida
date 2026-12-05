-- Pegá todo esto en Supabase > SQL Editor > New query > Run

create extension if not exists pgcrypto with schema extensions;

-- Lista pública de invitados (lo que todos ven)
create table if not exists public.invitados (
  id uuid primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 1 and 60),
  eventos text[] not null default '{}' check (eventos <@ array['tesis','huevos','malbec']::text[]),
  mensaje text check (char_length(mensaje) <= 500),
  foto_url text check (foto_url is null or foto_url like 'https://%'),
  gif_url text
);
-- Por si ya habías corrido una versión anterior de este archivo:
alter table public.invitados add column if not exists gif_url text;
-- Los gifs vienen de KLIPY: cualquier dirección https (antes solo se aceptaba GIPHY)
alter table public.invitados drop constraint if exists invitados_gif_url_check;
alter table public.invitados add constraint invitados_gif_url_check
  check (gif_url is null or (gif_url like 'https://%' and char_length(gif_url) <= 1000));
drop function if exists public.anotarse(uuid, text, text, text[], text, text);

-- Clave de cada invitado para poder editar/borrar su respuesta (nadie la puede leer)
create table if not exists public.invitados_claves (
  invitado_id uuid primary key references public.invitados(id) on delete cascade,
  clave_hash text not null
);

alter table public.invitados enable row level security;
alter table public.invitados_claves enable row level security;

drop policy if exists "todos ven la lista" on public.invitados;
create policy "todos ven la lista" on public.invitados for select to anon, authenticated using (true);
-- Sin políticas de insert/update/delete: solo se escribe con las funciones de abajo.

create or replace function public.anotarse(
  p_id uuid, p_clave text, p_nombre text, p_eventos text[], p_mensaje text, p_foto_url text, p_gif_url text default null
) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  if p_clave is null or char_length(p_clave) < 16 then raise exception 'clave invalida'; end if;
  select clave_hash into v_hash from invitados_claves where invitado_id = p_id;
  if v_hash is null then
    insert into invitados (id, nombre, eventos, mensaje, foto_url, gif_url)
    values (p_id, trim(p_nombre), coalesce(p_eventos, '{}'), nullif(trim(p_mensaje), ''), p_foto_url, p_gif_url);
    insert into invitados_claves values (p_id, crypt(p_clave, gen_salt('bf')));
  elsif v_hash = crypt(p_clave, v_hash) then
    update invitados set nombre = trim(p_nombre), eventos = coalesce(p_eventos, '{}'),
      mensaje = nullif(trim(p_mensaje), ''), foto_url = p_foto_url, gif_url = p_gif_url, updated_at = now()
    where id = p_id;
  else
    raise exception 'no autorizado';
  end if;
end $$;

create or replace function public.borrarme(p_id uuid, p_clave text) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text;
begin
  select clave_hash into v_hash from invitados_claves where invitado_id = p_id;
  if v_hash is null or v_hash <> crypt(p_clave, v_hash) then raise exception 'no autorizado'; end if;
  delete from invitados where id = p_id;
end $$;

grant execute on function public.anotarse(uuid, text, text, text[], text, text, text) to anon, authenticated;
grant execute on function public.borrarme(uuid, text) to anon, authenticated;

-- Bucket público para las fotos (máx 5 MB, solo imágenes)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "subir fotos" on storage.objects;
create policy "subir fotos" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'fotos');

-- Que el muro se actualice solo cuando alguien se anota
do $$ begin
  alter publication supabase_realtime add table public.invitados;
exception when duplicate_object then null; end $$;
