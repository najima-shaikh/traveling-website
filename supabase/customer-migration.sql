alter table public.inquiries
  add column if not exists user_id uuid references auth.users(id) on delete set null;

create index if not exists idx_inquiries_user_id on public.inquiries(user_id);

drop policy if exists "Customers can view own inquiries" on public.inquiries;
create policy "Customers can view own inquiries"
  on public.inquiries for select
  using (
    user_id = auth.uid()
    or email = coalesce(auth.jwt()->>'email', '')
  );
