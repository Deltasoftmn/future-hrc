"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { NEWS } from "@/lib/news";

export function NewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(index);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const cx = c.offsetLeft + c.clientWidth / 2;
        const d = Math.abs(cx - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="news" className="border-t border-slate-100 bg-gradient-to-b from-white to-brand-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading-accent text-center font-serif text-2xl font-bold text-brand-blue sm:text-3xl md:text-[2rem]">
          Мэдээ, мэдээлэл
        </h2>

        <div
          ref={scrollerRef}
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 pl-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NEWS.map((item) => (
            <article
              key={item.slug}
              className="w-[min(100%,288px)] shrink-0 snap-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition hover:shadow-card-hover sm:w-[248px]"
            >
              <Link href={`/news/${item.slug}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40">
                <div
                  className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br px-3 text-center ${item.thumbClass}`}
                >
                  {item.imageSrc ? (
                    <>
                      <Image
                        src={item.imageSrc}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 288px, 248px"
                        className="object-cover"
                        priority={item.slug === "soyol-tanaas-ehelne"}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
                  )}
                  {item.thumbLabel && (
                    <span className="relative z-[1] text-balance text-xs font-bold leading-snug drop-shadow-md sm:text-sm text-white">
                      {item.thumbLabel}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2 p-5 text-left">
                  <h3 className="font-serif text-base font-bold leading-snug text-slate-900">{item.title}</h3>
                  <p className="text-xs font-medium text-slate-500">{item.date}</p>
                  {item.excerpt && (
                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">{item.excerpt}</p>
                  )}
                  <span className="mt-2 inline-flex w-fit items-center rounded-full bg-brand-blue px-4 py-2 text-xs font-semibold text-white shadow-md shadow-brand-blue/20 transition hover:brightness-105">
                    Цааш унших...
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {NEWS.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Мэдээ ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-8 bg-brand-blue" : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
