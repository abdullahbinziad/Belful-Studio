"use client";

import { useState } from "react";
import { youtubeThumb } from "@/content/work";
import { Play } from "./icons";

/**
 * Shows the YouTube thumbnail and loads the player only when clicked,
 * so pages with many videos stay fast.
 */
export function LiteYouTube({
  id,
  title,
  className = "",
  aspect = "aspect-video",
}: {
  id: string;
  title: string;
  className?: string;
  aspect?: string;
}) {
  const [play, setPlay] = useState(false);
  return (
    <div className={`group relative ${aspect} overflow-hidden bg-black ${className}`}>
      {play ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 size-full cursor-pointer" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={youtubeThumb(id)}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
          <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:scale-110 md:size-20">
            <Play className="size-6 translate-x-0.5 md:size-7" />
          </span>
        </button>
      )}
    </div>
  );
}
