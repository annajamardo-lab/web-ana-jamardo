import { Blob } from './BlobShapes';

const highlights = [
  '1 año de experiencia embarcada',
  'Controladora en Salvamento Marítimo',
  'Capataz en consignataria',
  'Colaboraciones con distintas academias',
];

export function About() {
  return (
    <section id="sobre-mi" className="section-pad relative overflow-hidden bg-paper">
      <Blob color="lavender" className="right-8 top-12 h-36 w-36 opacity-60" />

      <div className="page-container relative z-10 grid items-center gap-12 lg:grid-cols-[340px_1fr]">
        <div className="mx-auto w-full max-w-sm lg:mx-0">
          <div className="overflow-hidden rounded-card">
            <img
              src="/assets/puente.jpg"
              alt="Ana Jamardo Chenlo en el puente de un buque"
              className="aspect-[4/5] w-full object-cover object-[20%_40%]"
            />
          </div>
        </div>

        <div>
          <p className="type-eyebrow mb-4">Sobre mí</p>
          <h2 className="type-heading mb-6">Conocimiento técnico y vocación docente</h2>
          <p className="type-body-lg mb-6">
            Soy graduada en Náutica y Transporte Marítimo, piloto de 2.ª de la Marina Mercante y
            formadora de formadores. He acabado el Máster en Profesorado en la especialidad de
            Tecnología e Informática.
          </p>
          <p className="type-body mb-8">
            Resido en Pontevedra y no me importa desplazarme para trabajar. Busco colaborar con
            academias de formación, colegios, institutos, empresas y administraciones en Galicia,
            con preferencia por Vigo y su entorno.
          </p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-badge bg-mist px-4 py-3 text-sm font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
