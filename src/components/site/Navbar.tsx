"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`opacity-60 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

const serviceLinks = [
  { href: "#services", label: "Хүний нөөцийн зөвлөх үйлчилгээ" },
  { href: "#services", label: "Ажлын байранд зуучлах үйлчилгээ" },
  { href: "#services", label: "Сургалт" },
  { href: "#services", label: "Судалгаа, шинжилгээ" },
];

const trainingLinks = [
  { href: "#services", label: "Хүний нөөцийн менежментийн сургалт" },
  { href: "#services", label: "Хүний нөөцийн мэргэжилтний гүнзгийрүүлсэн сургалт" },
  { href: "#services", label: "Байгууллагын захиалгат сургалт" },
  { href: "/arhiv-alban-zereg", label: "Архив албан хэрэг хөтлөлт, зөвлөх үйлчилгээ, сургалт" },
  { href: "/alban-hereg-hutlult", label: "Албан хэрэг хөтлөлтийн сургалтын агуулга" },
];

function Dropdown({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
          open
            ? "bg-brand-surface text-brand-blue"
            : "text-slate-900 hover:bg-brand-surface hover:text-brand-blue"
        }`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <Chevron open={open} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-[20rem] pt-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-3 shadow-card">
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-6 py-3 text-[15px] font-semibold text-slate-900 transition hover:bg-slate-50 hover:text-brand-blue"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 shadow-nav backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 rounded-lg outline-none ring-brand-blue/40 focus-visible:ring-2">
          <Logo variant="header" />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex" aria-label="Үндсэн цэс">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-brand-surface hover:text-brand-blue"
          >
            Нүүр хуудас
          </Link>
          <Link
            href="/about"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-brand-surface hover:text-brand-blue"
          >
            Бидний тухай
          </Link>
          <Dropdown label="Үйлчилгээ" items={serviceLinks} />
          <Dropdown label="Сургалт" items={trainingLinks} />
          <Link
            href="/news"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-brand-surface hover:text-brand-blue"
          >
            Мэдээ, мэдээлэл
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/ajiltnii-zahialga"
            className="hidden rounded-full bg-gradient-to-r from-brand-blue to-brand-muted px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-blue/25 transition hover:brightness-105 sm:inline-flex"
          >
            Ажилтны захиалга
          </Link>
          <button
            type="button"
            className="inline-flex rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Цэс нээх"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            <Link
              href="/"
              className="rounded-lg px-2 py-2.5"
              onClick={() => setMobileOpen(false)}
            >
              Нүүр хуудас
            </Link>
            <Link
              href="/about"
              className="rounded-lg px-2 py-2.5"
              onClick={() => setMobileOpen(false)}
            >
              Бидний тухай
            </Link>
            <span className="px-2 pt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Үйлчилгээ
            </span>
            {serviceLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg py-2 pl-4 text-slate-600"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <span className="px-2 pt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Сургалт
            </span>
            {trainingLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg py-2 pl-4 text-slate-600"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/news" className="rounded-lg px-2 py-2.5" onClick={() => setMobileOpen(false)}>
              Мэдээ, мэдээлэл
            </Link>
            <Link
              href="#jobs"
              className="mt-3 inline-flex justify-center rounded-full bg-brand-blue px-4 py-3.5 font-semibold text-white shadow-md"
              onClick={() => setMobileOpen(false)}
            >
              Ажилтны захиалга
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
