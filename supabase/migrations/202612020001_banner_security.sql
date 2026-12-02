-- DEVUnion Banner: allowlisted customer domains and minimal usage events.
-- Public clients cannot read or write these tables. Only the Edge Function's
-- server-side secret key can access them.

create table if not exists public.banner_sites (
  id uuid primary key default gen_random_uuid(),
  domain text not null unique,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  constraint banner_sites_domain_format check (
    domain = lower(domain)
    and domain !~ '[/@: ]'
    and length(domain) between 4 and 253
  )
);

create table if not exists public.banner_events (
  id bigint generated always as identity primary key,
  site_id uuid not null references public.banner_sites(id) on delete cascade,
  event_type text not null check (event_type in ('impression')),
  created_at timestamptz not null default now()
);

create index if not exists banner_events_site_created_idx
  on public.banner_events (site_id, created_at desc);

alter table public.banner_sites enable row level security;
alter table public.banner_events enable row level security;

revoke all on table public.banner_sites from anon, authenticated;
revoke all on table public.banner_events from anon, authenticated;
grant all on table public.banner_sites to service_role;
grant all on table public.banner_events to service_role;
grant usage, select on sequence public.banner_events_id_seq to service_role;

comment on table public.banner_sites is 'DEVUnion-approved customer domains for the embeddable attribution banner.';
comment on table public.banner_events is 'Minimal aggregate banner impressions; no cookies, user IDs, or IP addresses are stored.';