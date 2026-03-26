import Link from "next/link";
import { JOBS } from "@/lib/jobs";

export function JobsSection() {
  return (
    <section id="jobs" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading-accent text-center font-serif text-2xl font-bold text-brand-blue sm:text-3xl md:text-[2rem]">
          Нээлттэй ажлын байр
        </h2>

        <div className="mx-auto mt-12 max-w-4xl space-y-3">
          {JOBS.map((job) => (
            <article
              key={job.slug}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition hover:shadow-card-hover sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"
            >
              <div className="min-w-0">
                <h3 className="font-serif text-base font-bold leading-snug text-slate-900 sm:text-lg">
                  {job.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{job.date}</p>
              </div>
              <div className="flex shrink-0 items-center justify-start sm:justify-end">
                <Link
                  href={`/jobs/${job.slug}`}
                  className="inline-flex justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-muted px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-blue/25 transition hover:brightness-105"
                >
                  … Дэлгэрэнгүй үзэх
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
