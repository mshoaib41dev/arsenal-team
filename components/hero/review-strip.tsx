export function ReviewStrip() {
  return (
    <div className="flex flex-wrap items-center gap-[13px]">
      <span className="text-[#ffffff] text-[18px] leading-[1.6667] font-medium">Excellent</span>

      {/* Star tiles */}
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="inline-flex items-center justify-center rounded-[6px] bg-[#219653] px-2 py-1"
            aria-hidden="true"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" className="h-[14px] w-[14px]" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.99976 10.479L10.0414 9.7082L11.3123 13.6249L6.99976 10.479ZM13.9998 5.41653H8.64559L6.99976 0.374866L5.35392 5.41653H-0.000244141L4.33309 8.54153L2.68725 13.5832L7.02059 10.4582L9.68725 8.54153L13.9998 5.41653Z" fill="#ffffff" />
            </svg>
          </span>
        ))}
      </div>

      <span className="text-[#ffffff] text-[18px] leading-[1.1719] font-normal">
        <strong className="font-semibold">436</strong> reviews on
      </span>
      <span className="inline-flex items-center gap-1.5">
        <svg width="14" height="14" viewBox="0 0 14 14" className="h-[14px] w-[14px] text-[#219653]" aria-hidden="true" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.99976 10.479L10.0414 9.7082L11.3123 13.6249L6.99976 10.479ZM13.9998 5.41653H8.64559L6.99976 0.374866L5.35392 5.41653H-0.000244141L4.33309 8.54153L2.68725 13.5832L7.02059 10.4582L9.68725 8.54153L13.9998 5.41653Z" />
        </svg>
        <span className="text-[#ffffff] text-[12px] leading-[2.1667] font-bold">Trustpilot</span>
      </span>
    </div>
  )
}
