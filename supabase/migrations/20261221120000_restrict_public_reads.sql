-- Uploads: only signed-in admins may list them. Public pages read image URLs from the
-- collections, never from this table.
DROP POLICY IF EXISTS "Public can read all uploads" ON "public"."uploads";

DROP POLICY IF EXISTS "Authenticated users can read all uploads" ON "public"."uploads";

CREATE POLICY "Authenticated users can read all uploads" ON "public"."uploads" FOR
SELECT
    TO authenticated USING (true);

-- Images of unpublished collections were readable through the REST API.
DROP POLICY IF EXISTS "Public can read collection images" ON "public"."collection_image";

DROP POLICY IF EXISTS "Public can read images from published collections" ON "public"."collection_image";

CREATE POLICY "Public can read images from published collections" ON "public"."collection_image" FOR
SELECT
    USING (
        EXISTS (
            SELECT
                1
            FROM
                "public"."collections"
            WHERE
                "collections"."id" = "collection_image"."collection_id"
                AND "collections"."is_published" = true
        )
    );
