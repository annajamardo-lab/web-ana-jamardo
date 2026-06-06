type BlobColor = 'terracotta' | 'lavender' | 'sky' | 'cream';

const fills: Record<BlobColor, string> = {
  terracotta: '#e39a4d',
  lavender: '#cbb0eb',
  sky: '#a5c8d8',
  cream: '#f6ddc4',
};

interface BlobProps {
  color: BlobColor;
  className?: string;
  opacity?: number;
}

export function Blob({ color, className = '', opacity = 0.75 }: BlobProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      className={`pointer-events-none absolute ${className}`}
      style={{ opacity }}
    >
      <path
        d="M45,18 C88,4 142,22 168,62 C194,102 176,158 128,178 C80,198 28,172 14,122 C0,72 12,32 45,18 Z"
        fill={fills[color]}
      />
    </svg>
  );
}

export function BlobField() {
  return (
    <>
      <Blob color="terracotta" className="-left-10 top-8 h-28 w-28 md:h-40 md:w-40" opacity={0.7} />
      <Blob color="lavender" className="-right-6 top-24 h-24 w-24 md:h-36 md:w-36" opacity={0.65} />
      <Blob color="sky" className="bottom-16 left-1/4 h-20 w-20 md:h-32 md:w-32" opacity={0.6} />
      <Blob color="cream" className="bottom-8 right-10 h-16 w-16 md:h-28 md:w-28" opacity={0.8} />
    </>
  );
}
