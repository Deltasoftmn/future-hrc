"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Org = {
  id: string;
  name: string;
  src?: string;
};

const ORGS: Org[] = [
  { id: "i1", name: "Байгууллага 1", src: "/about/i1.png" },
  { id: "i2", name: "Байгууллага 2", src: "/about/i2.png" },
  { id: "i3", name: "Байгууллага 3", src: "/about/i3.png" },
  { id: "i4", name: "Байгууллага 4", src: "/about/i4.png" },
  { id: "i5", name: "Байгууллага 5", src: "/about/i5.png" },
];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  );
}

export function MembershipCarousel() {
  const perView = 4;
  const [paused, setPaused] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const loop = useMemo(() => {
    // duplicate once; when we pass the first set, we jump back (infinite loop illusion)
    return [...ORGS, ...ORGS];
  }, []);

  const getStep = () => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const first = el.querySelector<HTMLElement>("[data-slide]");
    if (!first) return 0;
    const style = window.getComputedStyle(el);
    const gap = Number.parseFloat(style.columnGap || style.gap || "0") || 0;
    return first.offsetWidth + gap;
  };

  const clampLoop = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = getStep();
    if (!step) return;
    const loopWidth = step * ORGS.length;
    if (!loopWidth) return;
    if (el.scrollLeft >= loopWidth) el.scrollLeft -= loopWidth;
    if (el.scrollLeft < 0) el.scrollLeft += loopWidth;
  };

  const scrollByOne = (dir: -1 | 1, smooth = true) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = getStep();
    if (!step) return;
    el.scrollBy({ left: dir * step, behavior: smooth ? "smooth" : "auto" });
  };

  useEffect(() => {
    if (paused) return;
    if (ORGS.length <= perView) return;

    const id = window.setInterval(() => {
      scrollByOne(1, true);
    }, 2500);

    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      clampLoop();
      const step = getStep();
      if (!step) return;
      const idx = Math.round(el.scrollLeft / step) % ORGS.length;
      setActiveDot(idx);
    };

    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-blue sm:text-4xl">
          Гишүүнчлэлтэй байгууллагууд
        </h2>

        <div
          className="relative mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            aria-label="Өмнөх"
            className="absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-card hover:border-brand-blue/30 hover:text-brand-blue md:inline-flex"
            onClick={() => scrollByOne(-1, true)}
            disabled={ORGS.length <= perView}
          >
            <Arrow dir="left" />
          </button>

          <button
            type="button"
            aria-label="Дараах"
            className="absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-card hover:border-brand-blue/30 hover:text-brand-blue md:inline-flex"
            onClick={() => scrollByOne(1, true)}
            disabled={ORGS.length <= perView}
          >
            <Arrow dir="right" />
          </button>

          {/* Mobile: static grid. Desktop: smooth infinite scrolling track. */}
          <div className="grid gap-4 sm:grid-cols-2 md:hidden">
            {ORGS.map((org) => (
              <div
                key={org.id}
                className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-card"
              >
                {org.src ? (
                  <Image
                    src={org.src}
                    alt={org.name}
                    width={260}
                    height={180}
                    className="h-full w-full rounded-2xl object-contain p-6"
                  />
                ) : (
                  <div className="text-center text-sm font-semibold text-slate-500">{org.name}</div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block md:px-12">
            <div
              ref={scrollerRef}
              className="flex gap-4 overflow-hidden"
              aria-label="Гишүүнчлэлтэй байгууллагуудын лого"
            >
              {loop.map((org, i) => (
                <div
                  key={`${org.id}-${i}`}
                  data-slide
                  className="flex w-[calc((100%-3rem)/4)] shrink-0 aspect-[4/3] items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-card"
                >
                  {org.src ? (
                    <Image
                      src={org.src}
                      alt={org.name}
                      width={260}
                      height={180}
                      className="h-full w-full rounded-2xl object-contain p-6"
                    />
                  ) : (
                    <div className="text-center text-sm font-semibold text-slate-500">{org.name}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {ORGS.map((org, i) => (
              <button
                key={org.id}
                type="button"
                aria-label={`Лого ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === activeDot ? "w-8 bg-brand-blue" : "w-2 bg-slate-300"}`}
                onClick={() => {
                  const el = scrollerRef.current;
                  const step = getStep();
                  if (!el || !step) return;
                  el.scrollTo({ left: i * step, behavior: "smooth" });
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

