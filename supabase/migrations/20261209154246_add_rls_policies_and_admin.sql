/*
# RLS policies, grants, and admin membership

1. Purpose
   Locks down the five catalog/order tables with Row Level Security:
   - Anyone (even signed-out visitors) can read active categories and
     active products — the storefront is public.
   - Only admins can write catalog data. Admin membership is stored in a
     table (`admin_users`) rather than user-editable metadata, so it cannot
     be forged from the client.
   - Customers can read/update only their own customer row, and read their
     own orders + order items. Order creation (checkout) is Phase 2 and is
     deliberately NOT granted to the client yet.

2. New Tables
   - `admin_users`: rows are (user_id) values naming who is an admin.
     Seeded with no rows; the project owner inserts their own user id via
     SQL after signing up (documented in the handover).

3. New Functions
   - `public.is_admin()` — SECURITY DEFINER, STABLE. Returns true when the
     calling user has a row in `admin_users`. Used by every admin policy so
     the policies stay readable and the check is tamper-proof.

4. Security changes
   - RLS enabled on `admin_users`.
   - Policies:
     - categories: public SELECT; admin INSERT/UPDATE/DELETE.
     - products: public SELECT (active rows only for non-admins, admins see
       everything incl. hidden rows); admin INSERT/UPDATE/DELETE.
     - customers: authenticated SELECT/UPDATE/INSERT own row only.
     - orders: authenticated SELECT own rows only. No client-side INSERT
       policy yet (checkout comes in Phase 2; admin inserts via service
       role bypass RLS).
     - order_items: authenticated SELECT own rows via parent order. No
       client-side writes.
   - Grants: SELECT to anon+authenticated on catalog tables; full CRUD to
     authenticated only where ownership policies exist; sequence grants not
     needed (uuid defaults).

5. Important Notes
   - `is_admin()` is SECURITY DEFINER so the RLS check inside it does not
     recurse. Its search_path is pinned for safety.
   - Non-admins listing products see only `is_active = true` rows; the
     admin panel (signed in as an admin) sees hidden rows too.
   - To make the first admin: sign up through the app, then run
     `INSERT INTO admin_users (user_id) VALUES ('<that user id>');` in the
     Supabase SQL editor. This is deliberately manual — self-service admin
     signup would be a security hole.
*/

CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- No policies on admin_users at all: not readable/writable by any role
-- through the Data API. Only the service role / SQL editor touches it.

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- CATEGORIES: public read, admin write
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.categories TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categories TO authenticated;

DROP POLICY IF EXISTS "Categories are readable by everyone" ON public.categories;
CREATE POLICY "Categories are readable by everyone"
ON public.categories FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admins can insert categories" ON public.categories;
CREATE POLICY "Admins can insert categories"
ON public.categories FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update categories" ON public.categories;
CREATE POLICY "Admins can update categories"
ON public.categories FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete categories" ON public.categories;
CREATE POLICY "Admins can delete categories"
ON public.categories FOR DELETE
TO authenticated
USING (public.is_admin());

-- PRODUCTS: public reads active rows, admin full control
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.products TO authenticated;

DROP POLICY IF EXISTS "Active products are readable by everyone" ON public.products;
CREATE POLICY "Active products are readable by everyone"
ON public.products FOR SELECT
TO anon, authenticated
USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins can insert products" ON public.products;
CREATE POLICY "Admins can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update products" ON public.products;
CREATE POLICY "Admins can update products"
ON public.products FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete products" ON public.products;
CREATE POLICY "Admins can delete products"
ON public.products FOR DELETE
TO authenticated
USING (public.is_admin());

-- CUSTOMERS: each user owns exactly one row
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.customers TO authenticated;

DROP POLICY IF EXISTS "Users can read own customer record" ON public.customers;
CREATE POLICY "Users can read own customer record"
ON public.customers FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own customer record" ON public.customers;
CREATE POLICY "Users can insert own customer record"
ON public.customers FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own customer record" ON public.customers;
CREATE POLICY "Users can update own customer record"
ON public.customers FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- ORDERS: read-only for the client in Phase 1
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.orders TO authenticated;

DROP POLICY IF EXISTS "Users can read own orders" ON public.orders;
CREATE POLICY "Users can read own orders"
ON public.orders FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.customers
    WHERE customers.id = orders.customer_id
      AND customers.user_id = auth.uid()
  )
);

-- ORDER ITEMS: read-only for the client, scoped through the parent order
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.order_items TO authenticated;

DROP POLICY IF EXISTS "Users can read own order items" ON public.order_items;
CREATE POLICY "Users can read own order items"
ON public.order_items FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.orders
    JOIN public.customers ON customers.id = orders.customer_id
    WHERE orders.id = order_items.order_id
      AND customers.user_id = auth.uid()
  )
);
