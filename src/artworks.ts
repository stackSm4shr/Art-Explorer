import { z } from "zod/v4";
const url = "https://api.artic.edu/api/v1/artworks";

const ArtworkSchema = z.object({
  id: z.int(),
  title: z.string(),
  description: z.string().nullable(),
  short_description: z.string().nullable(),
  date_display: z.string(),
  image_id: z.string(),
});

const ArtworksSchema = z.object({
  pagination: z.object({
    total: z.number(),
    total_pages: z.number(),
    current_page: z.number(),
  }),
  data: z.array(ArtworkSchema),
  config: z.object({ iiif_url: z.string() }),
});

export type Artworks = z.infer<typeof ArtworksSchema>;
export type Artwork = z.infer<typeof ArtworkSchema>;

export async function getArtworks() {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Fetch failed");

  const artworks = await res.json();
  //validate before return
  const { data, error, success } = ArtworksSchema.safeParse(artworks);
  if (!success) {
    throw new Error(z.prettifyError(error));
  }

  return data;
}
