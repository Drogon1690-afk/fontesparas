import Link from 'next/link';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 text-[var(--fg)] no-underline">
      <svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f43f5e" />
            <stop offset="1" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#logoGrad)" />
        <text
          x="20"
          y="28"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="white"
          fontFamily="Georgia, 'Times New Roman', serif"
        >
          𝓕
        </text>
      </svg>
      <span className={`font-extrabold tracking-tight leading-tight ${compact ? 'text-base' : 'text-lg'}`}>
        Fontes Para Instagram
      </span>
    </Link>
  );
}
