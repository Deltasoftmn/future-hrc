import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";
import { getNewsBySlug } from "@/lib/news";

export default function NewsDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const item = getNewsBySlug(params.slug);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link href="/news" className="text-sm font-semibold text-brand-blue hover:underline">
            ← Бүх мэдээ
          </Link>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-500">{item.date}</p>

          {(item.gallery?.length ?? 0) > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {item.gallery!.map((src) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50">
                  <Image src={src} alt={item.title} fill className="object-cover" />
                </div>
              ))}
            </div>
          ) : item.imageSrc ? (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50">
              <Image src={item.imageSrc} alt={item.title} fill className="object-cover" priority />
            </div>
          ) : null}

          <article className="prose prose-slate mt-10 max-w-none">
            {item.content.map((b, i) => {
              if (b.type === "paragraph") return <p key={i}>{b.text}</p>;
              return (
                <ul key={i}>
                  {b.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              );
            })}
          </article>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

