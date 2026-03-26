import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";
import { getJobBySlug } from "@/lib/jobs";
import { JobApplyForm } from "@/components/jobs/JobApplyForm";

export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const job = getJobBySlug(params.slug);
  if (!job) notFound();

  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link href="/#jobs" className="text-sm font-semibold text-brand-blue hover:underline">
            ← Нээлттэй ажлын байр
          </Link>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {job.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-500">{job.date}</p>

          <article className="mt-10 space-y-6 text-slate-800">
            {job.content.map((b, i) => {
              if (b.type === "heading") {
                return (
                  <h2 key={i} className="pt-2 text-lg font-bold text-slate-900">
                    {b.text}
                  </h2>
                );
              }
              if (b.type === "paragraph") {
                return (
                  <p key={i} className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {b.text}
                  </p>
                );
              }
              return (
                <ul key={i} className="list-disc space-y-2 pl-6 text-sm text-slate-700 sm:text-base">
                  {b.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              );
            })}
          </article>

          <JobApplyForm jobTitle={job.title} contactPhone={job.contactPhone} />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

