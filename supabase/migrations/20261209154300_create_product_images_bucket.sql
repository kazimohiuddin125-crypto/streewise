/*
# Product image storage bucket + policies

1. Purpose
   Creates the `product-images` storage bucket that the admin panel uploads
   product photography to, and locks it down so only admins can write while
   the public can view.

2. New Objects
   - Storage bucket `product-images` (public read, 5 MB limit, images only).

3. Security changes (storage.policies)
   - Public read (`anon`, `authenticated`) on objects in the bucket —
     storefront visitors load images with plain URLs.
   - INSERT / UPDATE / DELETE restricted to admins via the same
     `public.is_admin()` check used by the database policies.

4. Important Notes
   - Bucket is created with a fixed id ('product-images') so re-running is
     safe and the frontend URL stays stable.
   - Image files live under per-product folders; the admin UI names uploads
     `products/<uuid>-<filename>`.
*/

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('product-images', 'product-images', true, 5242880, ARRAY[
  'image/jpeg', 'image/png', 'image/webp', 'image/avif'
])
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY[
      'image/jpeg', 'image/png', 'image/webp', 'image/avif'
    ];

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
CREATE POLICY "Admins can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update product images" ON storage.objects;
CREATE POLICY "Admins can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'product-images' AND public.is_admin())
WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;
CREATE POLICY "Admins can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'product-images' AND public.is_admin());
