function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

export function TopBar() {
  return (
    <div className="border-b border-white/10 bg-brand-dark text-[13px] text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="tel:+97677779909"
          className="group inline-flex items-center gap-2.5 rounded-full py-0.5 transition hover:text-white"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/90 ring-1 ring-white/10 transition group-hover:bg-white/15">
            <IconPhone className="shrink-0 opacity-95" />
          </span>
          <span className="tracking-wide text-white/90">+976 7777 9909, 99094266</span>
        </a>
        <a
          href="mailto:info@future.hr.mn"
          className="group inline-flex items-center gap-2.5 rounded-full py-0.5 transition hover:text-white"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/90 ring-1 ring-white/10 transition group-hover:bg-white/15">
            <IconMail className="shrink-0 opacity-95" />
          </span>
          <span className="text-white/90">info@future.hr.mn</span>
        </a>
      </div>
    </div>
  );
}
