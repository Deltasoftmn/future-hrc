import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type ServiceItem = {
  title: string;
  description?: string;
  list?: string[];
  icon: ReactNode;
};

/** Small light-blue tile + blue line icon (matches reference layout). */
function IconTile({ children }: { children: ReactNode }) {
  return (
    <div
      className="mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-brand-blue/10"
      aria-hidden
    >
      <span className="text-brand-blue">{children}</span>
    </div>
  );
}

function IconSunRays() {
  return (
    <IconTile>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    </IconTile>
  );
}

function IconMonitor() {
  return (
    <IconTile>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 16v4" strokeLinecap="round" />
      </svg>
    </IconTile>
  );
}

function IconHousePlus() {
  return (
    <IconTile>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1v-9.5z" />
        <path d="M12 11v6M9 14h6" strokeLinecap="round" />
      </svg>
    </IconTile>
  );
}

function IconClock() {
  return (
    <IconTile>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 8v4.5l3 1.5" />
      </svg>
    </IconTile>
  );
}

function IconDocumentList() {
  return (
    <IconTile>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M8 3h6l4 4v12a1.5 1.5 0 01-1.5 1.5H8A1.5 1.5 0 016.5 19V4.5A1.5 1.5 0 018 3z" />
        <path d="M9 10h6M9 13.5h6M9 17h4" strokeLinecap="round" />
      </svg>
    </IconTile>
  );
}

const SERVICES: ServiceItem[] = [
  {
    title: "Хүний нөөцийн зөвлөх үйлчилгээ",
    description:
      "Байгууллагын хүний нөөцийн төлөвлөлт, бодлого, журам, үнэлгээ зэргийг шинжлэн, зөвлөн хөтөлж өгнө.",
    icon: <IconSunRays />,
  },
  {
    title: "Ажлын байранд зуучлах үйлчилгээ",
    description:
      "Ажил олгогч, ажил эрхлэгчийг тааруулж, сонгон шалгаруулалтыг зохион байгуулна.",
    icon: <IconMonitor />,
  },
  {
    title: "Сургалт",
    description:
      "Менежмент, борлуулалт, үйлчилгээ, харилцааны ур чадвар зэрэг чиглэлээр практикт суурилсан сургалт явуулна.",
    icon: <IconHousePlus />,
  },
  {
    title: "Судалгаа, шинжилгээ",
    description:
      "Цалин ханш, орчин нөхцөл, сэтгэл ханамж, үйл ажиллагааны үр ашгийн судалгааг гүйцэтгэнэ.",
    icon: <IconClock />,
  },
  {
    title: "Архив хөтлөлт, зөвлөгөө, сургалт",
    list: [
      "Төлөвлөгөө боловсруулах",
      "Мэдээллийн сан",
      "Баримтын ангилал",
      "Хадгаламж, хугацаа",
      "Хадгалалт, устгал",
      "Нууцлал",
    ],
    icon: <IconDocumentList />,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-brand-blue sm:text-[1.75rem]">
            Манай үйлчилгээ
          </h2>
          <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-brand-blue/25" aria-hidden />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-[0.95rem]">
            Байгууллагын хүний нөөцийн бүх шатны асуудлыг нэг дорх шийдлээр дэмжинэ.
          </p>
        </Reveal>

        {/* Mobile: stack. Tablet: 2-col grid. Desktop: flex row — equal width + equal height (tallest card). */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:grid sm:grid-cols-2 sm:gap-6 lg:flex lg:gap-4">
          {SERVICES.map((s, idx) => (
            <Reveal
              key={s.title}
              className="h-full min-w-0 sm:h-full lg:flex-1 lg:basis-0"
              delayMs={idx * 90}
            >
              <article className="group flex h-full min-h-0 flex-col justify-center rounded-xl border border-slate-100 bg-white px-5 py-6 text-center shadow-[0_4px_24px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-slate-200 hover:shadow-[0_8px_32px_rgba(59,91,219,0.10)]">
              <div className="shrink-0 transition duration-200 group-hover:scale-[1.03]">{s.icon}</div>

              {/* Fixed title band: short + long titles share the same band so body text starts aligned (like reference cards). */}
              <div className="mt-3 flex min-h-[4.25rem] items-center justify-center sm:min-h-[4.5rem] lg:min-h-[4.75rem]">
                <h3 className="text-pretty text-sm font-bold leading-snug text-neutral-900 sm:text-[0.9375rem]">
                  {s.title}
                </h3>
              </div>

              {/* Body: vertically centered within a consistent height band. */}
              <div className="mt-2 flex min-h-0 flex-1 flex-col justify-center lg:min-h-[9.5rem]">
                {s.description && (
                  <p className="text-pretty text-center text-xs leading-relaxed text-slate-500 sm:text-[0.8125rem] sm:leading-relaxed">
                    {s.description}
                  </p>
                )}

                {s.list && (
                  <ol className="flex flex-1 flex-col gap-2.5 text-pretty text-center text-[0.8125rem] leading-snug text-slate-500 sm:text-xs">
                    {s.list.map((line, i) => (
                      <li key={line} className="text-balance">
                        <span className="font-semibold text-brand-blue">{i + 1}. </span>
                        {line}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
