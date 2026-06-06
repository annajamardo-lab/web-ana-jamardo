import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'outline' | 'ghost';
  outlineColor?: 'terracotta' | 'lavender' | 'sky';
  className?: string;
  download?: boolean;
}

const outlineStyles = {
  terracotta: 'border-terracotta text-graphite',
  lavender: 'border-lavender text-plum',
  sky: 'border-sky text-deep-teal',
};

export function Button({
  children,
  href,
  variant = 'primary',
  outlineColor = 'sky',
  className = '',
  download,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-6 py-4 text-base font-medium transition-opacity hover:opacity-85';

  const variants = {
    primary: 'bg-ink text-paper',
    outline: `border-2 bg-transparent ${outlineStyles[outlineColor]}`,
    ghost: 'bg-transparent px-0 py-2 text-ink hover:opacity-70',
  };

  const isExternal = href.startsWith('http') || href.startsWith('mailto');

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(download ? { download: true } : {})}
      {...(isExternal && !download ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
