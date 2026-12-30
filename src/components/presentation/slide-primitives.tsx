import type { ReactNode } from "react";

export const PHOTO_WIDTH = 1792;
export const PHOTO_HEIGHT = 1008;

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function Photo({ src, alt, className = "", priority = false }: PhotoProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={PHOTO_WIDTH}
      height={PHOTO_HEIGHT}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}

type SlideLayoutProps = {
  index: number;
  section: string;
  tone?: "dark" | "light";
  children: ReactNode;
  className?: string;
};

export function SlideLayout({
  index,
  section,
  tone = "dark",
  children,
  className = "",
}: SlideLayoutProps) {
  return (
    <section
      className={`slide-content ${tone === "dark" ? "slide-surface-dark" : "slide-surface-light"} ${className}`}
      aria-label={`Slide ${index + 1}: ${section}`}
    >
      {children}
      <footer className="slide-footer absolute inset-x-[72px] bottom-[34px] z-30 flex items-center justify-between opacity-70">
        <span>MG DIAS • TRANSPORTES RODOVIÁRIOS</span>
        <span className="slide-page">{String(index + 1).padStart(2, "0")} / 13</span>
      </footer>
    </section>
  );
}

export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`slide-kicker flex items-center gap-4 font-bold text-slide-green ${className}`}>
      <span className="h-[3px] w-12 bg-slide-green" />
      <span>{children}</span>
    </div>
  );
}
