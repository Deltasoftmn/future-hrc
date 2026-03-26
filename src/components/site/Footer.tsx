import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.7-1.6h1.6V4.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.6V11H7v3h2.8v8h3.7z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="7" y="7" width="10" height="10" rx="3" />
      <path d="M16.5 7.5h.01" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M7 7h10a4 4 0 014 4v6a4 4 0 01-4 4H7a4 4 0 01-4-4v-6a4 4 0 014-4z" />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.6 7.2a3 3 0 00-2.1-2.1C17.8 4.6 12 4.6 12 4.6s-5.8 0-7.5.5A3 3 0 002.4 7.2 31.1 31.1 0 002.1 12c0 1.7.1 3.4.3 4.8a3 3 0 002.1 2.1c1.7.5 7.5.5 7.5.5s5.8 0 7.5-.5a3 3 0 002.1-2.1c.2-1.4.3-3.1.3-4.8s-.1-3.4-.3-4.8z" />
      <path d="M10 15.5v-7l6 3.5-6 3.5z" fill="#fff" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5C3.88 3.5 3 4.4 3 5.5s.88 2 1.98 2h.02C6.1 7.5 7 6.6 7 5.5S6.1 3.5 5 3.5h-.02zM3.5 21h3V9h-3v12zM9 9h2.9v1.6h.04c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.7V21h-3v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9V9z" />
    </svg>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 hover:shadow-md"
    >
      {children}
    </a>
  );
}

function Column({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide text-white">{title}</h3>
      <div className="mt-5 flex flex-col gap-2.5 text-sm text-white/85">{children}</div>
    </div>
  );
}

function IconPhone() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-footer-gradient text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <Logo variant="footer" />
            <div className="mt-8 flex flex-wrap gap-3">
              <SocialIcon
                href="https://www.facebook.com/profile.php?id=61556232340175"
                label="Facebook"
              >
                <IconFacebook />
              </SocialIcon>
              <SocialIcon
                href="https://www.instagram.com/batzaya_hr_consultant"
                label="Instagram"
              >
                <IconInstagram />
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <IconYouTube />
              </SocialIcon>
              <SocialIcon
                href="https://www.linkedin.com/in/batzaya-byambasuren-14b722227"
                label="LinkedIn"
              >
                <IconLinkedIn />
              </SocialIcon>
            </div>
          </div>

          <Column title="Холбоос">
            <Link href="/" className="rounded transition hover:text-white hover:underline">
              Нүүр хуудас
            </Link>
            <Link href="#about" className="rounded transition hover:text-white hover:underline">
              Бидний тухай
            </Link>
            <Link href="#news" className="rounded transition hover:text-white hover:underline">
              Мэдээ, мэдээлэл
            </Link>
            <Link href="#contact" className="rounded transition hover:text-white hover:underline">
              Холбоо барих
            </Link>
          </Column>

          <Column title="Үйлчилгээ">
            <Link href="#services" className="rounded transition hover:text-white hover:underline">
              Хүний нөөцийн зөвлөх үйлчилгээ
            </Link>
            <Link href="#services" className="rounded transition hover:text-white hover:underline">
              Ажлын байранд зуучлах үйлчилгээ
            </Link>
            <Link href="#services" className="rounded transition hover:text-white hover:underline">
              Сургалт
            </Link>
            <Link href="#services" className="rounded transition hover:text-white hover:underline">
              Судалгаа, шинжилгээ
            </Link>
          </Column>

          <div id="contact">
            <h3 className="text-sm font-bold tracking-wide text-white">Холбоо барих</h3>
            <div className="mt-5 space-y-4 text-sm text-white/88">
              <p className="leading-relaxed">
                #60, 25-р байр, СБД — 1 хороо,
                <br />
                Улаанбаатар 14251
              </p>
              <a
                href="tel:+97677779909"
                className="group flex items-center gap-3 rounded-lg transition hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20 transition group-hover:bg-white/25">
                  <IconPhone />
                </span>
                +976 7777-9909, 99094266
              </a>
              <a
                href="mailto:Info@future-hrc.mn"
                className="group flex items-center gap-3 rounded-lg transition hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20 transition group-hover:bg-white/25">
                  <IconMail />
                </span>
                Info@future-hrc.mn
              </a>
            </div>
          </div>
        </div>
        <p className="pt-8 text-center text-xs text-white/60">
          © {new Date().getFullYear()} future Human Resource Consulting llc.
        </p>
      </div>
    </footer>
  );
}
