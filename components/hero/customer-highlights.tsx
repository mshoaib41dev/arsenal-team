"use client"

export function CustomerHighlights() {
  return (
    <div className="flex items-center gap-4">
      {/* Circular photo with gradient ring and play button */}
      <div
        className="relative inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-transparent"
        style={{
          background:
            "linear-gradient(90deg, #3554d1, #f8d448) border-box, linear-gradient(#0000,#0000) padding-box",
        }}
      >
        <div className="h-full w-full overflow-hidden rounded-full">
          <img
            src="/customer-avatar-1.jpg"
            alt="Fan enjoying a match at Emirates Stadium"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Play button (32px), blue circle with white triangle */}
        <button
          className="absolute -right-2 bottom-1 text-[#3554d1] inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#3554d1] bg-[#ffffff] shadow-md"
          aria-label="Play customer highlights"
        >
          <svg viewBox="0 0 26 26" className="h-[18px] w-[18px]" aria-hidden="true" fill="currentColor">
            <path d="M9 6v14l11-7L9 6z" />
          </svg>
        </button>
      </div>

      <p className="text-[#ffffff] text-[15px] leading-[1.26]">
        Watch some highlights from our <br/>customers
      </p>
    </div>
  )
}
