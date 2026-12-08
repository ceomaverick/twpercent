import Link from "next/link";
import { Metadata } from "next";
import SharedReveal from "@/components/shared/SharedReveal";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for could not be found on TwentyPercent Designs.",
};

export default function NotFound() {
  return (
    <main className="pt-[56px] md:pt-[77px] overflow-hidden">
      <section className="relative bg-white min-h-[70vh] py-[100px] md:py-[140px] flex items-center justify-center text-center">
        {/* Faint 404 background watermark */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-[0.03] z-0"
        >
          <span className="text-[200px] sm:text-[320px] md:text-[460px] font-black tracking-tighter text-black leading-none">
            404
          </span>
        </div>

        <div className="container relative z-10 max-w-[780px]">
          <SharedReveal direction="down" delay={0.1}>
            <span className="eyebrow block mb-[12px]">404 — Page Not Found</span>
            <h1 className="text-[26px] md:text-[44px] text-[#111] font-[100] uppercase leading-[1.2] tracking-normal mb-[24px]">
              You&apos;ve landed in the 80% <br className="hidden md:block" />
              that doesn&apos;t exist.
            </h1>

            <div className="mb-[28px]">
              <svg width="40" height="4" className="mx-auto" aria-hidden="true">
                <rect width="40" height="4" style={{ fill: "#5d5d5d" }} />
              </svg>
            </div>
          </SharedReveal>

          <SharedReveal direction="up" delay={0.25}>
            <p className="text-[#444] max-w-[560px] mx-auto mb-[40px]">
              The page you&apos;re looking for may have been moved, renamed, or
              stripped away as creative clutter. Let&apos;s get you back to the
              20% that matters.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-block px-[24px] py-[10px] bg-[#222] text-white border border-[#222] rounded-full text-[14px] font-normal tracking-[2px] hover:bg-transparent hover:text-[#222] transition-all duration-300 uppercase"
              >
                Back to Home
              </Link>
              <Link
                href="/work"
                className="inline-block px-[24px] py-[10px] bg-transparent text-[#222] border border-[#222] rounded-full text-[14px] font-normal tracking-[2px] hover:bg-[#222] hover:text-white transition-all duration-300 uppercase"
              >
                Explore Our Work
              </Link>
            </div>
          </SharedReveal>
        </div>
      </section>
    </main>
  );
}
