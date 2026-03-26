import Link from "next/link";
import { Logo } from "./Logo";

function HeroGraphic() {
  return (
    <div
      className="relative hidden min-h-[280px] flex-1 overflow-hidden lg:flex lg:max-w-[42%]"
      aria-hidden
    >
      <svg
        className="absolute left-0 top-1/2 h-[120%] w-full min-w-[320px] -translate-y-1/2 text-white/[0.07]"
        viewBox="0 0 400 320"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          fill="currentColor"
          d="M-20 280 C60 120 140 80 220 140 C300 200 340 260 420 300 L420 400 L-20 400 Z"
        />
        <path
          fill="currentColor"
          opacity="0.5"
          d="M-20 320 C80 180 160 140 260 200 C340 248 380 300 440 340 L440 400 L-20 400 Z"
        />
      </svg>
      <div className="relative z-[1] flex flex-1 items-center justify-center pl-4 pr-8">
        <div className="grid grid-cols-6 gap-x-1.5 gap-y-2 opacity-[0.85]">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="block h-11 w-5 rounded-full border-2 border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] sm:h-12 sm:w-6"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero-pattern relative overflow-hidden text-white">
      <div className="relative z-[1] mx-auto flex max-w-6xl flex-col lg:flex-row lg:min-h-[min(72vh,560px)]">
        <HeroGraphic />
        <div className="relative flex flex-1 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div
            className="pointer-events-none absolute -right-24 top-1/2 h-[min(85vw,380px)] w-[min(85vw,380px)] -translate-y-1/2 rounded-full border border-white/15 bg-white/[0.04] blur-px"
            aria-hidden
          />
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Human Resource Consulting
            </p>
            <Logo variant="hero" />
            <p className="mt-8 text-base leading-relaxed text-white/85 sm:text-lg">
              Таны байгууллагын хүний нөөцийг зохион байгуулах, хөгжүүлэх зөвлөх үйлчилгээг
              мэргэжлийн түвшинд үзүүлнэ.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-blue shadow-md transition hover:bg-white/95 hover:shadow-lg"
              >
                Үйлчилгээ үзэх
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Холбоо барих
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
