-- Clients / leads for the construction CRM.
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text,
  phone text,
  email text,
  project_type text not null default 'בנייה למגורים'
    check (project_type in ('בנייה למגורים', 'בנייה מסחרית', 'שיפוצים', 'תשתיות ועבודות עפר', 'פרויקט ציבורי')),
  estimated_value numeric(14,2),
  status text not null default 'הצעת מחיר'
    check (status in ('הצעת מחיר', 'בתכנון', 'ממתין לאישור', 'בביצוע', 'בטיפול חוזר', 'הושלם')),
  notes text,
  created_by uuid references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.clients enable row level security;

create policy "authenticated users can read clients"
  on public.clients for select
  to authenticated
  using (true);

create policy "authenticated users can insert clients"
  on public.clients for insert
  to authenticated
  with check (true);

create policy "authenticated users can update clients"
  on public.clients for update
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users can delete clients"
  on public.clients for delete
  to authenticated
  using (true);

-- Construction projects, linked to a client.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients (id) on delete set null,
  name text not null,
  location text,
  progress_pct smallint not null default 0 check (progress_pct between 0 and 100),
  status text not null default 'בתכנון'
    check (status in ('בתכנון', 'בביצוע', 'לקראת מסירה', 'הושלם', 'מוקפא')),
  created_by uuid references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "authenticated users can read projects"
  on public.projects for select
  to authenticated
  using (true);

create policy "authenticated users can insert projects"
  on public.projects for insert
  to authenticated
  with check (true);

create policy "authenticated users can update projects"
  on public.projects for update
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users can delete projects"
  on public.projects for delete
  to authenticated
  using (true);

-- Day-to-day tasks, optionally linked to a client or project.
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  due_at timestamptz,
  done boolean not null default false,
  client_id uuid references public.clients (id) on delete set null,
  project_id uuid references public.projects (id) on delete set null,
  created_by uuid references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.tasks enable row level security;

create policy "authenticated users can read tasks"
  on public.tasks for select
  to authenticated
  using (true);

create policy "authenticated users can insert tasks"
  on public.tasks for insert
  to authenticated
  with check (true);

create policy "authenticated users can update tasks"
  on public.tasks for update
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users can delete tasks"
  on public.tasks for delete
  to authenticated
  using (true);
