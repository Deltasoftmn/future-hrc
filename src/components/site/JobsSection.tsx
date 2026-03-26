"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { JOBS } from "@/lib/jobs";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  );
}

export function JobsSection() {
  const perView = 3;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  const loop = useMemo(() => [...JOBS, ...JOBS], []);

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
    const loopWidth = step * JOBS.length;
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

  const startCount = useMemo(() => Math.max(1, JOBS.length - perView + 1), []);

  useEffect(() => {
    if (paused) return;
    if (JOBS.length <= perView) return;
    const id = window.setInterval(() => scrollByOne(1, true), 2600);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      clampLoop();
      const step = getStep();
      if (!step) return;
      const raw = Math.round(el.scrollLeft / step) % JOBS.length;
      setActiveDot(Math.min(startCount - 1, raw));
    };

    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [startCount]);

  return (
    <section id="jobs" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading-accent text-center font-serif text-2xl font-bold text-brand-blue sm:text-3xl md:text-[2rem]">
          Нээлттэй ажлын байр
        </h2>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            aria-label="Өмнөх"
            className="absolute left-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-card transition hover:border-brand-blue/30 hover:text-brand-blue md:inline-flex"
            onClick={() => scrollByOne(-1, true)}
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Дараах"
            className="absolute right-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-card transition hover:border-brand-blue/30 hover:text-brand-blue md:inline-flex"
            onClick={() => scrollByOne(1, true)}
          >
            <Arrow dir="right" />
          </button>

          {/* Mobile: simple list. Desktop: smooth infinite track. */}
          <div className="grid gap-5 md:hidden">
            {JOBS.map((job) => (
              <article
                key={job.slug}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 text-center shadow-card transition duration-300"
              >
                <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-brand-blue/80" aria-hidden />
                <h3 className="font-serif text-sm font-bold uppercase leading-snug tracking-wide text-slate-900 sm:text-[0.95rem]">
                  {job.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-slate-500">{job.date}</p>
                <Link
                  href={`/jobs/${job.slug}`}
                  className="mt-6 inline-flex justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-muted px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-blue/25 transition hover:brightness-105"
                >
                  … Дэлгэрэнгүй үзэх
                </Link>
              </article>
            ))}
          </div>

          <div className="hidden md:block">
            <div
              ref={scrollerRef}
              className="mx-auto flex max-w-4xl gap-5 overflow-hidden px-10"
              aria-label="Нээлттэй ажлын байр"
            >
              {loop.map((job, i) => (
                <article
                  key={`${job.slug}-${i}`}
                  data-slide
                  className="flex w-[calc((100%-2.5rem)/3)] shrink-0 flex-col rounded-2xl border border-slate-200/90 bg-white p-6 text-center shadow-card transition duration-300"
                >
                  <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-brand-blue/80" aria-hidden />
                  <h3 className="font-serif text-sm font-bold uppercase leading-snug tracking-wide text-slate-900 sm:text-[0.95rem]">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-500">{job.date}</p>
                  <Link
                    href={`/jobs/${job.slug}`}
                    className="mt-6 inline-flex justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-muted px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-blue/25 transition hover:brightness-105"
                  >
                    … Дэлгэрэнгүй үзэх
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {Array.from({ length: startCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Хуудас ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === activeDot ? "w-8 bg-brand-blue" : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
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
    </section>
  );
}
