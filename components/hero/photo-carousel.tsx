"use client"

import { useState } from "react"

const photos = [
  {
    src: "/stadium-selfie-wide.jpg",
    alt: "Fans selfie in stadium",
    type: "wide",
  },
  {
    src: "/fans-portrait-1.jpg",
    alt: "Two fans portrait",
    type: "tall",
  },
  {
    src: "/fans-portrait-2.jpg",
    alt: "Fans portrait 2",
    type: "tall",
  },
]

export function PhotoCarousel() {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((i) => (i + 1) % photos.length)
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length)

  return (
    <div className="relative w-full rounded-[12px] p-4 pb-2 bg-[#3554d1]/70">
      <div className="pointer-events-none absolute inset-0 rounded-[12px]">
        <div className="absolute inset-0 rounded-[12px] bg-white/10" />
        <div className="absolute inset-0 rounded-[12px] bg-black/15" />
      </div>
      <div className="grid grid-cols-3 gap-3 items-stretch">
        {[0, 1, 2].map((offset) => (
          <div key={offset} className="rounded-[8px] overflow-hidden ring-1 ring-white/15">
            <img
              src={photos[(index + offset) % photos.length].src || "/placeholder.svg"}
              alt={photos[(index + offset) % photos.length].alt}
              className="h-full w-full min-h-[150px] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dots + nav */}
      <div className="mt-2 flex items-center justify-between">
        {/* Dots */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 4 }).map((_, i) => {
            if (i === index) {
              return <span key={i} className="h-[6px] w-[32px] rounded-[8px] bg-white/85" aria-hidden="true" />
            }
            return <span key={i} className="h-[6px] w-[6px] rounded-[2px] bg-white/25" aria-hidden="true" />
          })}
        </div>

        {/* Nav buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-white bg-transparent"
            aria-label="Previous photo"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14.5 6.75 8.25 12l6.25 5.25" />
            </svg>
          </button>
          <button
            onClick={next}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-white bg-transparent"
            aria-label="Next photo"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9.5 6.75 15.75 12 9.5 17.25" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
