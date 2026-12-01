"use client";

import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const VIDEOS = [
  { id: 1, src: "/vidoes/1 (1).mp4", title: "Morning Chai Ritual", offset: false },
  { id: 2, src: "/vidoes/1 (2).mp4", title: "Rich Golden Pour", offset: true },
  { id: 3, src: "/vidoes/1 (3).mp4", title: "Crafted Since 1983", offset: false },
  { id: 4, src: "/vidoes/1 (4).mp4", title: "Cardamom & Leaf", offset: true },
  { id: 5, src: "/vidoes/1 (5).mp4", title: "Standard Tea Moments", offset: false },
];

export default function VideoStories() {
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEOS)[number] | null>(
    null
  );

  return (
    <section
      id="videos"
      aria-label="Standard Tea Stories"
      className="bg-[#FBF7E9] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-7 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1A1A1A]">
            Crafted in Every Pour
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#1A1A1A]/70">
            Stories, brewing rituals, and moments shared across Pakistan
          </p>
        </div>

        {/* Staggered Horizontal / Responsive Grid matching reference */}
        <div className="no-scrollbar flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {VIDEOS.map((video) => (
            <div
              key={video.id}
              onClick={() => setActiveVideo(video)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveVideo(video);
                }
              }}
              aria-label={`Play ${video.title}`}
              className={`group relative h-[360px] w-[250px] shrink-0 lg:w-auto lg:h-[380px] cursor-pointer overflow-hidden rounded-3xl bg-[#1A1A1A] shadow-md transition-transform duration-500 hover:-translate-y-1.5 ${
                video.offset ? "lg:mt-10" : ""
              }`}
            >
              <video
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle bottom gradient for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

              {/* Top-Right Circular Arrow Button */}
              <span
                aria-hidden="true"
                className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1A1A]/90 text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0F5132]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[#0F5132]"
            >
              <X className="h-5 w-5" />
            </button>
            <video
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
              className="max-h-[82vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
