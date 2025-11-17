import { z } from "zod/v4";
const url = "https://api.artic.edu/api/v1/events";

const EventSchema = z.object({
  id: z.int(),
  title: z.string(),
  description: z.string().nullable(),
  short_description: z.string().nullable(),
  date_display: z.string(),
  location: z.string(),
  image_url: z.url(),
});

const EventsSchema = z.object({
  pagination: z.object({
    total: z.number(),
    total_pages: z.number(),
    current_page: z.number(),
  }),
  data: z.array(EventSchema),
});

export type Events = z.infer<typeof EventsSchema>;
export type Event = z.infer<typeof EventSchema>;

export async function getEvents() {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Fetch failed");

  const events = await res.json();
  //validate before return
  const { data, error, success } = EventsSchema.safeParse(events);
  if (!success) {
    throw new Error(z.prettifyError(error));
  }

  return data;
}
