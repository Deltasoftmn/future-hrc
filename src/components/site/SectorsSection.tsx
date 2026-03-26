import { Logo } from "./Logo";
import { Reveal } from "@/components/ui/Reveal";

const LEFT = [
  "Борлуулалт, Бөөний Худалдаа үйлчилгээ, супермаркет",
  "Уул уурхай",
  "Шүдний эмнэлэг",
  "Ресторан лоунж",
  "Барилга угсралт",
  "Алт мөнгөний гоёл үйлдвэрлэл",
];

const RIGHT = [
  "Гоо сайхны салон",
  "Сувилал",
  "Үл хөдлөх хөрөнгийн бирж",
  "Модлог ургамал, цэцэг бэлэг дурсгал",
  "Уул уурхайн тоног төхөөрөмж ханган нийлүүлэгч",
  "Хүнсний үйлдвэрлэл",
  "Цэвэрлэгээ үйлчилгээний компани",
];

export function SectorsSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-surface py-16 sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,91,219,0.07),_transparent_55%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="section-heading-accent text-center font-serif text-2xl font-bold text-brand-blue sm:text-3xl md:text-[2rem] md:leading-snug">
            Зөвлөх үйлчилгээ үзүүлсэн салбарууд
          </h2>
        </Reveal>
        <div className="mt-14 flex flex-col items-stretch gap-8 lg:flex-row lg:items-stretch lg:justify-between lg:gap-8">
          <Reveal className="flex-1" delayMs={80}>
            <ul className="space-y-3 rounded-2xl border border-slate-200/80 bg-white/80 p-6 text-sm text-slate-700 shadow-card backdrop-blur-sm sm:text-[0.95rem]">
            {LEFT.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" aria-hidden />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
            </ul>
          </Reveal>
          <Reveal className="flex shrink-0 items-center justify-center lg:px-2" delayMs={140}>
            <div className="rounded-3xl border border-slate-200/80 bg-white/90 px-8 py-10 shadow-card backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover">
              <Logo variant="sectors" />
            </div>
          </Reveal>
          <Reveal className="flex-1" delayMs={200}>
            <ul className="space-y-3 rounded-2xl border border-slate-200/80 bg-white/80 p-6 text-sm text-slate-700 shadow-card backdrop-blur-sm sm:text-[0.95rem]">
            {RIGHT.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" aria-hidden />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
