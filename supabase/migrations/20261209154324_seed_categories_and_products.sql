/*
# Seed categories and starter products (BDT)

1. Purpose
   Seeds the four storefront categories and the nine placeholder products
   currently hardcoded in the frontend, so the storefront's live database
   path renders the same catalog from day one. Prices are stored in BDT
   poisha (integer): 189000 = ৳1,890.00.

2. Data
   - categories: Dropshoulder-style Tops (Tops), Outerwear, Bottoms,
     Accessories — matching the storefront's category tabs.
   - products: the nine placeholder pieces, including sale
     compare-at prices (e.g. Uniform Cargo ৳14,800 -> ৳11,800) and image
     URLs pointing at the current Pexels placeholders. Products reference
     categories by stable slug, not by uuid, so this is replayable on a
     fresh database.

3. Security
   - None; plain seed INSERTs. Row Level Security from the previous
     migration applies to clients, not to this migration's privileged
     context.

4. Important Notes
   - All rows use explicit stable UUIDs so re-running is idempotent
     (ON CONFLICT DO NOTHING) and so environments rebuild identically.
   - stock_quantity is a visible placeholder (12-40) for the admin to tune.
   - `tags` mirror the storefront tabs: best-sellers / new-in / sale.
*/

INSERT INTO public.categories (id, name, slug) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Tops', 'tops'),
  ('11111111-1111-1111-1111-111111111102', 'Outerwear', 'outerwear'),
  ('11111111-1111-1111-1111-111111111103', 'Bottoms', 'bottoms'),
  ('11111111-1111-1111-1111-111111111104', 'Accessories', 'accessories')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.products (
  id, name, slug, description, category_id,
  price_bdt, compare_at_price_bdt, stock_quantity, sku,
  image_url, hover_image_url, color_name, sizes, swatches, tags
)
VALUES
  ('22222222-2222-2222-2222-222222222201',
   'Arc Shell Jacket', 'arc-shell-jacket',
   'A weatherproof daily shell with sealed seams, storm cuffs and a quiet matte finish. Cut to layer over knitwear without bulk.',
   '11111111-1111-1111-1111-111111111102',
   18900, NULL, 24, 'SW-ARC-001',
   'https://images.pexels.com/photos/36327163/pexels-photo-36327163.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/19761472/pexels-photo-19761472.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Black / Stone', ARRAY['S','M','L','XL'],
   '[{"name":"Black","hex":"#141414","image":"https://images.pexels.com/photos/36327163/pexels-photo-36327163.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Stone","hex":"#b8b2a7","image":"https://images.pexels.com/photos/19761472/pexels-photo-19761472.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['best-sellers','new-in']),

  ('22222222-2222-2222-2222-222222222202',
   'Studio Heavy Tee', 'studio-heavy-tee',
   '240gsm compact cotton with a structured drape and ribbed collar. Pre-shrunk, garment-dyed, made to keep its shape.',
   '11111111-1111-1111-1111-111111111101',
   6400, NULL, 40, 'SW-TEE-002',
   'https://images.pexels.com/photos/13094233/pexels-photo-13094233.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/8346029/pexels-photo-8346029.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Soft white', ARRAY['S','M','L','XL'],
   '[{"name":"Soft white","hex":"#f1efe8","image":"https://images.pexels.com/photos/13094233/pexels-photo-13094233.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Ink","hex":"#1d1f1c","image":"https://images.pexels.com/photos/8346029/pexels-photo-8346029.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['best-sellers']),

  ('22222222-2222-2222-2222-222222222203',
   'Uniform Cargo', 'uniform-cargo',
   'Relaxed cargo trousers in brushed cotton twill with a tapered leg, hidden zip pockets and a garment-washed softness.',
   '11111111-1111-1111-1111-111111111103',
   11800, 14800, 18, 'SW-CRG-003',
   'https://images.pexels.com/photos/11232181/pexels-photo-11232181.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/9539101/pexels-photo-9539101.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Dust olive', ARRAY['28','30','32','34','36'],
   '[{"name":"Dust olive","hex":"#6b6a52","image":"https://images.pexels.com/photos/11232181/pexels-photo-11232181.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Black","hex":"#141414","image":"https://images.pexels.com/photos/9539101/pexels-photo-9539101.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['sale']),

  ('22222222-2222-2222-2222-222222222204',
   'Frame Blazer', 'frame-blazer',
   'A softly tailored single-breasted blazer with natural shoulders and a half-lined body. Wool-blend suiting with a dry handle.',
   '11111111-1111-1111-1111-111111111102',
   21200, NULL, 12, 'SW-BLZ-004',
   'https://images.pexels.com/photos/5432169/pexels-photo-5432169.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/27869836/pexels-photo-27869836.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Charcoal', ARRAY['S','M','L','XL'],
   '[{"name":"Charcoal","hex":"#35363a","image":"https://images.pexels.com/photos/5432169/pexels-photo-5432169.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Espresso","hex":"#4a3c30","image":"https://images.pexels.com/photos/27869836/pexels-photo-27869836.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['best-sellers']),

  ('22222222-2222-2222-2222-222222222205',
   'Core Rib Tank', 'core-rib-tank',
   'A close-fitting rib tank with raw-edge trims and a slightly cropped body. Layer it or wear it alone.',
   '11111111-1111-1111-1111-111111111101',
   4800, NULL, 36, 'SW-TNK-005',
   'https://images.pexels.com/photos/31132019/pexels-photo-31132019.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/40280297/pexels-photo-40280297.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Natural white', ARRAY['XS','S','M','L'],
   '[{"name":"Natural","hex":"#efe9dd","image":"https://images.pexels.com/photos/31132019/pexels-photo-31132019.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Clay","hex":"#a9896f","image":"https://images.pexels.com/photos/40280297/pexels-photo-40280297.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['new-in']),

  ('22222222-2222-2222-2222-222222222206',
   'No. 04 Cap', 'no-04-cap',
   'Six-panel cap in washed cotton canvas with a brass slider and unstructured crown. One size, made to soften with wear.',
   '11111111-1111-1111-1111-111111111104',
   4200, NULL, 30, 'SW-CAP-006',
   'https://images.pexels.com/photos/20248583/pexels-photo-20248583.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/15965650/pexels-photo-15965650.png?auto=compress&cs=tinysrgb&h=900&w=720',
   'Faded black', ARRAY['One size'],
   '[{"name":"Faded black","hex":"#232323","image":"https://images.pexels.com/photos/20248583/pexels-photo-20248583.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Sand","hex":"#cfc4ae","image":"https://images.pexels.com/photos/15965650/pexels-photo-15965650.png?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['best-sellers']),

  ('22222222-2222-2222-2222-222222222207',
   'Dropshoulder Polo', 'dropshoulder-polo',
   'A dropped-shoulder polo in silky mercerised cotton with a two-button placket and boxy, cropped proportion.',
   '11111111-1111-1111-1111-111111111101',
   7600, NULL, 22, 'SW-PLS-007',
   'https://images.pexels.com/photos/4422970/pexels-photo-4422970.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/18516756/pexels-photo-18516756.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Fog grey', ARRAY['S','M','L','XL'],
   '[{"name":"Fog grey","hex":"#a3a4a0","image":"https://images.pexels.com/photos/4422970/pexels-photo-4422970.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Cream","hex":"#f1efe8","image":"https://images.pexels.com/photos/18516756/pexels-photo-18516756.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['new-in']),

  ('22222222-2222-2222-2222-222222222208',
   'Oversized Hoodie', 'oversized-hoodie',
   'Heavyweight loopback fleece with a double-layer hood, boxy fit and dropped seams. Garment-dyed for a lived-in tone.',
   '11111111-1111-1111-1111-111111111101',
   8800, 11000, 26, 'SW-HDY-008',
   'https://images.pexels.com/photos/7479818/pexels-photo-7479818.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/29817596/pexels-photo-29817596.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Warm sand', ARRAY['S','M','L','XL'],
   '[{"name":"Warm sand","hex":"#cbb99d","image":"https://images.pexels.com/photos/7479818/pexels-photo-7479818.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Night","hex":"#17181a","image":"https://images.pexels.com/photos/29817596/pexels-photo-29817596.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['best-sellers','sale']),

  ('22222222-2222-2222-2222-222222222209',
   'Tailored Trouser', 'tailored-trouser',
   'A wide-leg trouser with a pleated front, hook-and-bar closure and a fluid tencel blend that moves easily.',
   '11111111-1111-1111-1111-111111111103',
   9600, 12800, 16, 'SW-TRS-009',
   'https://images.pexels.com/photos/31400266/pexels-photo-31400266.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'https://images.pexels.com/photos/39457741/pexels-photo-39457741.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
   'Ecru', ARRAY['28','30','32','34'],
   '[{"name":"Ecru","hex":"#e4dbc9","image":"https://images.pexels.com/photos/31400266/pexels-photo-31400266.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"},{"name":"Charcoal","hex":"#35363a","image":"https://images.pexels.com/photos/39457741/pexels-photo-39457741.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"}]'::jsonb,
   ARRAY['new-in','sale'])
ON CONFLICT (id) DO NOTHING;
