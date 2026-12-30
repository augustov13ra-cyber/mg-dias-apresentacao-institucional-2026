type BrandProps = {
  compact?: boolean;
  className?: string;
};

export function Brand({ compact = false, className = "" }: BrandProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-label="MG DIAS Transportes">
      <svg
        viewBox="0 0 64 64"
        className={compact ? "size-9 shrink-0" : "size-14 shrink-0"}
        role="img"
        aria-label="MG"
      >
        <rect width="64" height="64" rx="12" fill="var(--slide-green)" />
        <path d="M10 49V15h8l14 20 14-20h8v34h-8V29L32 48 18 29v20z" fill="var(--slide-navy-deep)" />
        <rect x="10" y="54" width="44" height="3" rx="1.5" fill="var(--slide-navy-deep)" />
      </svg>
      <div className="min-w-0 leading-none">
        <div className={`${compact ? "text-base" : "text-2xl"} font-extrabold tracking-[-0.04em]`}>
          MG DIAS
        </div>
        <div
          className={`${compact ? "mt-1 text-[8px]" : "mt-2 text-[10px]"} font-semibold uppercase tracking-[0.22em] opacity-70`}
        >
          Transportes Rodoviários
        </div>
      </div>
    </div>
  );
}
