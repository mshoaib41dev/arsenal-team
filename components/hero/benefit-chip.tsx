import { cn } from "@/lib/utils"

export function BenefitChip({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 justify-center rounded-[40px] px-3 py-2 backdrop-blur-[32.8px] bg-[linear-gradient(90deg,rgba(111,91,220,0.35)_0%,rgba(53,84,209,0.35)_100%)]",
        className,
      )}
      role="status"
      aria-label={text}
    >
      <span className="inline-flex h-5 w-5 items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
          <circle cx="10" cy="10" r="8" fill="none" stroke="#ffffff" strokeWidth="2" />
          <path d="M6.5 10.5 9 13 13.5 8.5" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-[14px] leading-[1.26] text-[#ffffff]">{text}</span>
    </div>
  )
}
