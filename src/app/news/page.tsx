import Link from "next/link";
import Image from "next/image";
import { NEWS } from "@/lib/news";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";

export default function NewsIndexPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-center font-serif text-3xl font-bold text-brand-blue sm:text-4xl">
            Мэдээ, мэдээлэл
          </h1>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {NEWS.map((n) => (
              <Link
                key={n.slug}
                href={`/news/${n.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition hover:shadow-card-hover"
              >
                <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${n.thumbClass}`}>
                  {n.imageSrc ? (
                    <Image src={n.imageSrc} alt={n.title} fill className="object-cover" />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                </div>
                <div className="p-5">
                  <h2 className="font-serif text-lg font-bold leading-snug text-slate-900">
                    {n.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium text-slate-500">{n.date}</p>
                  {n.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {n.excerpt}
                    </p>
                  )}
                  <div className="mt-4 inline-flex rounded-full bg-brand-blue px-4 py-2 text-xs font-semibold text-white shadow-md shadow-brand-blue/20 transition group-hover:brightness-105">
                    Дэлгэрэнгүй
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

