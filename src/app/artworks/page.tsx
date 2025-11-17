"use client";
import { useState, useEffect } from "react";
import { getArtworks } from "@/artworks";
import { Artwork } from "@/artworks";
import { Artworks } from "@/artworks";

export default function ArtworkContainer() {
  const [artworks, setArtworks] = useState<Artworks | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const artworkData = await getArtworks();
        setArtworks(artworkData);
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
      {artworks?.data.map((artwork: Artwork) => (
        <div
          className="card bg-base-100 w-96 shadow-sm border border-gray-600"
          key={artwork.id}
        >
          <figure>
            <img
              src={
                artworks.config.iiif_url +
                "/" +
                artwork.image_id +
                "/full/843,/0/default.jpg"
              }
              alt="Image"
              className="pt-5 px-5"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{artwork.title}</h2>
            <p>Date: {artwork.date_display}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
