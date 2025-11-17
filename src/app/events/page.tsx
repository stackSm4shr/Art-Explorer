"use client";
import { useState, useEffect } from "react";
import { getEvents } from "@/events";
import { Event } from "@/events";
import { Events } from "@/events";
import { useRouter } from "next/navigation";

export default function EventContainer() {
  const [events, setEvents] = useState<Events | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchPosts() {
      try {
        const artworkData = await getEvents();
        setEvents(artworkData);
      } catch (error) {
        if (error instanceof Error) {
          setError(error);
        }
        console.log("Something went wrong");
      }
    }
    fetchPosts();
  }, []);

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center py-5">
      {events?.data.map((event: Event) => (
        <div
          className="card bg-base-100 w-96 shadow-sm border border-gray-600"
          key={event.id}
        >
          <figure>
            <img src={event.image_url} alt="Image" className="pt-5 px-5" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{event.title}</h2>
            <p>Location: {event.location}</p>
          </div>
          <button
            className="btn btn-primary max-w-24 self-center mb-6"
            type="button"
            onClick={() => router.push(`/events/${event.id}`)}
          >
            Event
          </button>
        </div>
      ))}
    </div>
  );
}
