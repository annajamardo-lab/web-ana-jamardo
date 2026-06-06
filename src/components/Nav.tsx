import { Button } from './Button';

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#formacion', label: 'Formación' },
  { href: '#contacto', label: 'Contacto' },
];

export function Nav() {
  return (
    <header className="section-pad pb-0 pt-8">
      <div className="page-container flex flex-wrap items-center justify-between gap-6">
        <a href="#" className="text-[22px] font-bold tracking-[-0.02em] text-ink">
          Ana Jamardo
        </a>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium text-ink transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button href="mailto:annajamardo@gmail.com" variant="ghost" className="hidden sm:inline-flex">
            Contactar
          </Button>
          <Button href="/assets/cv-ana-jamardo.pdf" download>
            Descargar CV
          </Button>
        </div>
      </div>
    </header>
  );
}
