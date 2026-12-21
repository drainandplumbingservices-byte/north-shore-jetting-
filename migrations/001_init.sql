create table if not exists call_clicks (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  page_path text not null,
  phone_displayed text not null,
  referrer text,
  user_agent text,
  utm_source text,
  utm_medium text,
  utm_campaign text
);

create index if not exists call_clicks_created_at_idx on call_clicks (created_at desc);

create table if not exists contact_leads (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  property_type text,
  message text not null,
  page_path text
);

create index if not exists contact_leads_created_at_idx on contact_leads (created_at desc);
