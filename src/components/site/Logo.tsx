import Image from "next/image";

type LogoProps = {
  variant?: "header" | "hero" | "footer" | "sectors";
  className?: string;
};

export function Logo({ variant = "header", className = "" }: LogoProps) {
  const isLight = variant === "hero" || variant === "footer";
  const useImage = variant === "header" || variant === "footer";

  const wordSize =
    variant === "hero"
      ? "text-5xl font-extrabold sm:text-6xl md:text-7xl lg:text-8xl"
      : "text-2xl font-bold sm:text-3xl";

  const stackSize =
    variant === "hero"
      ? "max-w-[11rem] text-[0.65rem] font-semibold leading-snug sm:max-w-[13rem] sm:text-xs md:text-sm"
      : "max-w-[9.5rem] text-[0.55rem] font-semibold leading-tight sm:text-[0.65rem]";

  if (useImage) {
    const size =
      variant === "footer"
        ? { w: 170, h: 54, className: "" }
        : { w: 150, h: 48, className: "" };

    const src = variant === "footer" ? "/logo2.png" : "/logo.png";

    return (
      <div
        className={`flex items-center gap-3 select-none ${className}`}
        aria-label="future Human Resource Consulting llc"
      >
        <Image
          src={src}
          alt="future"
          width={size.w}
          height={size.h}
          priority={variant === "header"}
          className={`h-auto w-auto max-w-[170px] ${size.className}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex gap-2 sm:gap-3 select-none ${variant === "hero" ? "items-end" : "items-center"} ${className}`}
      aria-label="future Human Resource Consulting llc"
    >
      <span
        className={`lowercase tracking-tight ${wordSize} ${isLight ? "text-white drop-shadow-sm" : "text-brand-blue"}`}
      >
        future
      </span>
      <div
        className={`flex flex-col ${stackSize} ${
          isLight ? "text-white/90" : "text-brand-blue"
        }`}
      >
        <span>Human Resource</span>
        <span>Consulting llc.</span>
      </div>
    </div>
  );
}
