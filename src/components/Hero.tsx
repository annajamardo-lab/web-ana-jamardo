import { BlobField } from './BlobShapes';
import { Button } from './Button';

const services = [
  {
    color: 'bg-sky',
    title: 'Formación marítima',
    body: 'Dominio de la normativa y la literatura del sector. Imparto formación básica y especializada —teoría y práctica— en un amplio abanico de módulos marítimos.',
    tilt: '-rotate-2 md:-translate-y-4',
  },
  {
    color: 'bg-terracotta',
    title: 'Competencias digitales',
    body: 'Cursos de nuevas tecnologías para personas mayores, con ritmo pausado y trato cercano.',
    tilt: 'rotate-1 md:translate-y-2',
  },
  {
    color: 'bg-lavender',
    title: 'Docencia Tecnología',
    body: 'Tecnología y Digitalización en ESO, otras asignaturas como Matemáticas en Bachillerato, docencia en FP y metodología activa.',
    tilt: '-rotate-1 md:-translate-y-2',
  },
];

export function Hero() {
  return (
    <section className="section-pad relative overflow-hidden">
      <BlobField />

      <div className="page-container relative z-10 flex flex-col items-center text-center">
        <p className="type-eyebrow mb-6">Formadora · Sector marítimo · Docencia</p>

        <h1 className="type-display mb-6 max-w-4xl">
          Formadora con experiencia real en el mar y en el aula
        </h1>

        <p className="type-body-lg mb-10 max-w-xl">
          Convierto la experiencia del sector marítimo y la formación práctica en aprendizaje
          claro, útil y cercano.
        </p>

        <div className="mb-20 flex flex-wrap items-center justify-center gap-4">
          <Button href="mailto:annajamardo@gmail.com">Contactar</Button>
          <Button href="/assets/cv-ana-jamardo.pdf" variant="outline" outlineColor="sky" download>
            Descargar CV
          </Button>
        </div>

        <div className="grid w-full gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className={`${service.color} ${service.tilt} flex min-h-[280px] flex-col justify-between rounded-feature p-9 text-left transition-transform md:min-h-[320px]`}
            >
              <div>
                <h2 className="type-heading-sm mb-4">{service.title}</h2>
                <p className="text-base leading-relaxed text-graphite">{service.body}</p>
              </div>
              <div className="mt-8 flex items-end justify-between">
                <div className="h-16 w-24 rounded-2xl bg-paper/30" />
                <div
                  className="h-0 w-0 border-b-[14px] border-l-[10px] border-r-[10px] border-b-ink border-l-transparent border-r-transparent"
                  aria-hidden
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
