import Image from "next/image"
import { BenefitChip } from "@/components/hero/benefit-chip"
import { ReviewStrip } from "@/components/hero/review-strip"
import { CustomerHighlights } from "@/components/hero/customer-highlights"
import { PhotoCarousel } from "@/components/hero/photo-carousel"

export default function Page() {
  return (
    <main className="p-4 md:p-6 lg:p-8">
      <section
        aria-label="Arsenal tickets hero"
        className="relative isolate overflow-hidden rounded-[48px] md:rounded-[64px] lg:rounded-[80px] min-h-[450px] max-[899px]:min-h-[412px] max-[899px]:w-full max-[899px]:max-w-[396px] max-[899px]:mx-auto"
      >
        {/* Background image */}
        <Image src="/images/arsenal-hero-alt.png" alt="" priority fill className="object-cover" />
        {/* Overlay for readability: dark to blue tint */}
        <div className="absolute inset-0 bg-[#000000]/40" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#000000]/20 via-transparent to-[#3554d1]/20" />

        {/* Content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-10 lg:p-14">
          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-col gap-1">
              <h1 className="text-balance text-[#ffffff] font-semibold leading-[1.26] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-[64px]">
                Arsenal Tickets
              </h1>
              <p className="text-[#ffffff]/90 text-base md:text-[18px] leading-[1.5] tracking-[0.02em] max-w-[576px]">
                Buy Arsenal tickets for Premier League, Champions League, and Cup matches at Emirates Stadium. Secure your
                seats to watch the Gunners live in action.
              </p>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto max-[899px]:hidden lg:hidden" aria-label="Key benefits">
              <BenefitChip text="24/7 travel butler" />
              <BenefitChip text="Best price are guaranteed" />
              <BenefitChip text="We guarantee seats together" />
            </div>

            <div className="mt-6 md:mt-8">
              <CustomerHighlights />
            </div>

            <div className="mt-6 md:mt-8">
              <ReviewStrip />
            </div>

            <div className="mt-6 md:mt-8 max-[899px]:hidden lg:hidden">
              <PhotoCarousel />
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-5 hidden lg:flex flex-col justify-between gap-6">
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <BenefitChip text="24/7 travel butler" className="self-start lg:self-end" />
              <BenefitChip text="Best price are guaranteed" className="self-start lg:self-end" />
              <BenefitChip text="We guarantee seats together" className="self-start lg:self-end" />
            </div>

            <div className="mt-2 lg:mt-auto">
              <PhotoCarousel />
            </div>
          </div>
        </div>

        {/* Rounded vignette corners */}
        <div className="pointer-events-none absolute inset-0 rounded-[48px] md:rounded-[64px] lg:rounded-[80px] ring-1 ring-white/10" />
      </section>
    </main>
  )
}
