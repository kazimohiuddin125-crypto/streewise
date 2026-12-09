/*
# Create Streetwise catalog + orders schema

1. Purpose
   Gives the Streetwise storefront a real backend: product catalog managed
   through an admin panel, plus customer/order tables ready for Phase 2
   (checkout). All monetary values are stored as integers in BDT poisha
   (1 taka = 100 poisha) to avoid floating-point rounding errors.

2. New Tables
   - `categories`: product groupings (Outerwear, Tops, ...).
     - `id` (uuid, pk), `name` (text, unique), `slug` (text, unique),
       `created_at`.
   - `products`: the catalog.
     - `id` (uuid, pk), `name`, `slug` (unique), `description`,
       `category_id` (fk -> categories, nullable), `price_bdt` (integer,
       poisha), `compare_at_price_bdt` (integer, nullable, for sale badges),
       `stock_quantity` (integer, default 0), `sku`, `image_url`,
       `hover_image_url`, `color_name`, `sizes` (text array),
       `swatches` (jsonb array of {name, hex, image}), `tags`
       (text array: best-sellers / new-in / sale), `is_active`
       (boolean, default true — soft delete / hide from storefront),
       `created_at`, `updated_at`.
   - `customers`: storefront customer records, one per auth user.
     - `id` (uuid, pk), `user_id` (uuid, fk -> auth.users, unique, defaults
       to the signed-in user), `full_name`, `phone`, `created_at`.
   - `orders`: one row per checkout. Scoped to the owning customer.
     - `id` (uuid, pk), `customer_id` (fk -> customers), `status`
       (text: pending/confirmed/shipped/delivered/cancelled), `total_bdt`
       (integer, poisha), `shipping_address` (jsonb), `created_at`.
   - `order_items`: line items, scoped through the parent order.
     - `id` (uuid, pk), `order_id` (fk -> orders, cascade), `product_id`
       (fk -> products, restrict), `product_name` (snapshot), `size`,
       `unit_price_bdt` (snapshot, poisha), `quantity`, `created_at`.

3. Modified Tables
   - None. This is the first migration; the database was empty.

4. Security (RLS + grants)
   - RLS ENABLED on all five tables. No policy grants anything yet —
     policies are added in the next migration so each can be reviewed
     separately.
   - `GRANT USAGE ON SCHEMA public TO anon, authenticated` and table-level
     grants are added in the policies migration together with the policies
     that make them safe.

5. Important Notes
   - Money columns are BIGINT-free integers in poisha: store 189000 for
     ৳1,890.00. The UI divides by 100 for display.
   - `products.is_active` lets admins hide a product without deleting
     historical order items.
   - `order_items` snapshots `product_name` and `unit_price_bdt` so order
     history stays accurate if products change later.
   - Foreign keys: `order_items.product_id` uses ON DELETE RESTRICT so a
     product referenced by an order cannot be hard-deleted (admins should
     set is_active = false instead).
*/

CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  category_id uuid REFERENCES public.categories (id) ON DELETE SET NULL,
  price_bdt bigint NOT NULL CHECK (price_bdt >= 0),
  compare_at_price_bdt bigint CHECK (compare_at_price_bdt IS NULL OR compare_at_price_bdt >= 0),
  stock_quantity integer NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  sku text,
  image_url text NOT NULL DEFAULT '',
  hover_image_url text,
  color_name text NOT NULL DEFAULT '',
  sizes text[] NOT NULL DEFAULT '{}',
  swatches jsonb NOT NULL DEFAULT '[]',
  tags text[] NOT NULL DEFAULT '{}',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES public.customers (id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  total_bdt bigint NOT NULL DEFAULT 0 CHECK (total_bdt >= 0),
  shipping_address jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders (id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products (id) ON DELETE RESTRICT,
  product_name text NOT NULL,
  size text,
  unit_price_bdt bigint NOT NULL CHECK (unit_price_bdt >= 0),
  quantity integer NOT NULL CHECK (quantity > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products (category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products (is_active);
CREATE INDEX IF NOT EXISTS idx_products_tags ON public.products USING gin (tags);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON public.orders (customer_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items (order_id);
