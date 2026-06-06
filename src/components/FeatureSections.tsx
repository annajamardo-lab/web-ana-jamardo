import { Blob } from './BlobShapes';
import { Button } from './Button';

const features = [
  {
    id: 'maritima',
    eyebrow: 'Formación marítima',
    title: 'Experiencia real del sector, explicada con claridad',
    body: 'He trabajado embarcada, en Salvamento Marítimo y en consignación. Conozco la normativa y la literatura del ámbito marítimo, y puedo impartir formación teórica y práctica en un amplio abanico de módulos.',
    items: [
      'Protección marítima, buques de pasaje, lucha contraincendios, formación básica…',
      'Teoría y práctica según las necesidades de cada centro',
      'Otros módulos del sector marítimo',
    ],
    color: 'bg-sky',
    image: '/assets/foto-ana.jpg',
    imageAlt: 'Ana Jamardo en la cubierta de un buque',
    reverse: false,
    cta: { label: 'Solicitar formación marítima', mailSubject: 'Formación marítima' },
  },
  {
    id: 'digital',
    eyebrow: 'Competencias digitales',
    title: 'Tecnología al ritmo de cada persona',
    body: 'He impartido cursos de nuevas tecnologías para personas mayores de 65 años. Trabajo con paciencia, ejemplos cotidianos y un enfoque práctico que reduce la distancia con la tecnología.',
    items: [
      'Uso del móvil y del ordenador',
      'WhatsApp, correo y navegación básica',
      'Seguridad digital y resolución de problemas',
    ],
    color: 'bg-terracotta',
    image: '/assets/digital-mayores.jpg',
    imageAlt: 'Personas mayores aprendiendo a usar un ordenador',
    reverse: true,
    cta: { label: 'Consultar cursos digitales', mailSubject: 'Competencias digitales' },
  },
  {
    id: 'docencia',
    eyebrow: 'Docencia',
    title: 'Tecnología y Digitalización con método y sentido',
    body: 'He realizado las prácticas del Máster de Profesorado en un colegio concertado con alumnado de 1.º a 4.º de ESO. Mi propuesta didáctica apuesta por el aprendizaje activo, el DUA y la contextualización del entorno rural.',
    items: [
      'Tecnología y Digitalización en ESO',
      'Matemáticas y otras asignaturas en Bachillerato',
      'Docencia en Formación Profesional',
    ],
    color: 'bg-lavender',
    image: '/assets/docencia-aula.jpg',
    imageAlt: 'Ana Jamardo en un aula impartiendo docencia',
    reverse: false,
    cta: { label: 'Contactar para docencia', mailSubject: 'Docencia' },
  },
];

export function FeatureSections() {
  return (
    <div id="servicios">
      {features.map((feature) => (
        <section
          key={feature.id}
          className={`section-pad ${feature.reverse ? 'bg-paper' : 'bg-fog'} relative overflow-hidden`}
        >
          <Blob
            color={feature.color === 'bg-sky' ? 'sky' : feature.color === 'bg-terracotta' ? 'terracotta' : 'lavender'}
            className={`${feature.reverse ? 'right-0 top-10' : 'left-0 top-16'} h-32 w-32 opacity-50 md:h-48 md:w-48`}
          />

          <div
            className={`page-container relative z-10 grid items-center gap-12 lg:grid-cols-2 ${
              feature.reverse ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <div
              className={`${feature.color} relative min-h-[320px] overflow-hidden rounded-feature p-8 md:min-h-[400px]`}
            >
              <img
                src={feature.image}
                alt={feature.imageAlt}
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-ink/10" />
              <div className="absolute bottom-8 left-8 h-20 w-32 rounded-3xl bg-paper/25" />
              <Blob color="cream" className="right-6 top-6 h-20 w-20 opacity-70" />
            </div>

            <div>
              <p className="type-eyebrow mb-4">{feature.eyebrow}</p>
              <h2 className="type-heading mb-6">{feature.title}</h2>
              <p className="type-body-lg mb-6">{feature.body}</p>
              <ul className="mb-8 space-y-3">
                {feature.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-deep-teal">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ink" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                href={`mailto:annajamardo@gmail.com?subject=${encodeURIComponent(feature.cta.mailSubject)}`}
                variant="primary"
              >
                {feature.cta.label} →
              </Button>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
