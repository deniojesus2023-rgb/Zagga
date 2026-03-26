-- ============================================================
-- ZAGGA - Schema do Banco de Dados Supabase
-- Execute este SQL no SQL Editor do seu projeto Supabase
-- ============================================================

-- ── Extensões ────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── Profiles (extensão da tabela auth.users) ─────────────────
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique,
  avatar_url  text,
  points      int not null default 0,
  is_admin    boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Perfis visíveis para todos autenticados"
  on public.profiles for select using (auth.role() = 'authenticated');

create policy "Usuário edita próprio perfil"
  on public.profiles for update using (auth.uid() = id);

-- Trigger: cria perfil automaticamente ao criar usuário
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles(id, username)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Bolões ────────────────────────────────────────────────────
create table public.boloes (
  id               uuid primary key default uuid_generate_v4(),
  name             text not null,
  description      text,
  prize            text not null,
  prize_amount     numeric(12,2) not null default 0,
  type             text not null default 'public' check (type in ('public','private')),
  status           text not null default 'draft' check (status in ('draft','active','finished')),
  starts_at        timestamptz not null,
  ends_at          timestamptz not null,
  max_participants int,
  created_by       uuid references public.profiles(id),
  created_at       timestamptz not null default now()
);

alter table public.boloes enable row level security;

create policy "Bolões públicos visíveis para todos"
  on public.boloes for select using (type = 'public' or auth.uid() = created_by);

create policy "Admins gerenciam bolões"
  on public.boloes for all
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ── Jogos ─────────────────────────────────────────────────────
create table public.jogos (
  id           uuid primary key default uuid_generate_v4(),
  bolao_id     uuid not null references public.boloes(id) on delete cascade,
  home_team    text not null,
  away_team    text not null,
  match_date   timestamptz not null,
  result_home  int,
  result_away  int,
  status       text not null default 'scheduled' check (status in ('scheduled','live','finished')),
  created_at   timestamptz not null default now()
);

alter table public.jogos enable row level security;

create policy "Jogos visíveis para autenticados"
  on public.jogos for select using (auth.role() = 'authenticated');

create policy "Admins gerenciam jogos"
  on public.jogos for all
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ── Participantes dos Bolões ──────────────────────────────────
create table public.bolao_participants (
  id         uuid primary key default uuid_generate_v4(),
  bolao_id   uuid not null references public.boloes(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  rank       int,
  joined_at  timestamptz not null default now(),
  unique(bolao_id, user_id)
);

alter table public.bolao_participants enable row level security;

create policy "Participante vê seus próprios registros"
  on public.bolao_participants for select using (auth.uid() = user_id);

create policy "Usuário entra em bolão"
  on public.bolao_participants for insert with check (auth.uid() = user_id);

-- ── Palpites ──────────────────────────────────────────────────
create table public.palpites (
  id             uuid primary key default uuid_generate_v4(),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  jogo_id        uuid not null references public.jogos(id) on delete cascade,
  bolao_id       uuid not null references public.boloes(id) on delete cascade,
  prediction     text not null check (prediction in ('home','draw','away')),
  is_correct     boolean,
  points_earned  int not null default 0,
  created_at     timestamptz not null default now(),
  unique(user_id, jogo_id, bolao_id)
);

alter table public.palpites enable row level security;

create policy "Usuário vê e cria seus palpites"
  on public.palpites for select using (auth.uid() = user_id);

create policy "Usuário insere palpite"
  on public.palpites for insert with check (auth.uid() = user_id);

create policy "Admins atualizam palpites (resultado)"
  on public.palpites for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ── Ofertas / FTD ─────────────────────────────────────────────
create table public.ofertas (
  id           uuid primary key default uuid_generate_v4(),
  title        text not null,
  description  text not null,
  prize_text   text not null,
  badge_text   text not null,
  cta_text     text not null default 'Depositar Agora',
  url          text not null,
  is_main      boolean not null default false,
  is_active    boolean not null default true,
  order_index  int not null default 0,
  created_at   timestamptz not null default now()
);

alter table public.ofertas enable row level security;

create policy "Ofertas ativas visíveis para autenticados"
  on public.ofertas for select using (is_active = true and auth.role() = 'authenticated');

create policy "Admins gerenciam ofertas"
  on public.ofertas for all
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ── Rankings (View) ───────────────────────────────────────────
create or replace view public.ranking_global as
  select
    p.id,
    p.username,
    p.avatar_url,
    p.points,
    rank() over (order by p.points desc) as position
  from public.profiles p
  order by p.points desc;

-- ── Função: processar resultado de um jogo ────────────────────
create or replace function public.processar_resultado(
  p_jogo_id uuid,
  p_result_home int,
  p_result_away int
) returns void language plpgsql security definer as $$
declare
  v_outcome text;
begin
  -- Define o resultado
  if p_result_home > p_result_away then v_outcome := 'home';
  elsif p_result_away > p_result_home then v_outcome := 'away';
  else v_outcome := 'draw';
  end if;

  -- Atualiza o jogo
  update public.jogos
  set result_home = p_result_home, result_away = p_result_away, status = 'finished'
  where id = p_jogo_id;

  -- Marca palpites e distribui pontos
  update public.palpites
  set
    is_correct = (prediction = v_outcome),
    points_earned = case when prediction = v_outcome then 10 else 0 end
  where jogo_id = p_jogo_id;

  -- Soma pontos nos perfis
  update public.profiles p
  set points = points + (
    select coalesce(sum(points_earned), 0)
    from public.palpites
    where jogo_id = p_jogo_id and user_id = p.id
  )
  where id in (select user_id from public.palpites where jogo_id = p_jogo_id);
end;
$$;

-- ── Dados iniciais (Oferta exemplo) ───────────────────────────
insert into public.ofertas (title, description, prize_text, badge_text, cta_text, url, is_main, order_index)
values
  ('Bolão VIP', 'Faça seu primeiro depósito e entre automaticamente no Bolão VIP com prêmios exclusivos!',
   'R$ 50.000', '⭐ OFERTA ESPECIAL', 'Depositar Agora', 'https://parceiro.com/ftd', true, 0),
  ('Bônus de Recarga', '50% de bônus no próximo depósito', '+50%', 'BÔNUS', 'Recarregar', 'https://parceiro.com/recarga', false, 1),
  ('Free Bet', 'R$ 20 grátis para apostar hoje', 'Grátis', 'FREE BET', 'Pegar Bônus', 'https://parceiro.com/freebet', false, 2);
