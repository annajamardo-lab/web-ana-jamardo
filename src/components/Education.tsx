const degrees = [
  {
    title: 'Grado en Náutica y Transporte Marítimo — Gestión y Administración Marítima',
    detail: 'Escuela Técnica Superior de Náutica y Máquinas (ETSNM) · A Coruña',
    note: null,
  },
  {
    title: 'Máster en Náutica y Transporte Marítimo',
    detail: 'Titulada',
    note: null,
  },
  {
    title: 'Piloto de 2.ª de la Marina Mercante',
    detail: 'Titulada',
    note: null,
  },
  {
    title: 'Formador de formadores',
    detail: 'Titulada',
    note: null,
  },
  {
    title:
      'Máster Universitario en Formación del Profesorado de ESO, Bachillerato, FP y Enseñanza de Idiomas',
    detail: 'Especialidad Tecnología e Informática · Universidad Internacional de Valencia (VIU)',
    note: 'Habilitación para ESO, Bachillerato y FP',
  },
];

export function Education() {
  return (
    <section id="formacion" className="section-pad bg-paper">
      <div className="page-container">
        <p className="type-eyebrow mb-4">Formación académica</p>
        <h2 className="type-heading mb-10">Titulaciones y habilitaciones</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {degrees.map((degree) => (
            <article
              key={degree.title}
              className="rounded-card border border-mist bg-fog p-8"
            >
              <h3 className="mb-2 text-lg font-bold text-ink">{degree.title}</h3>
              <p className="text-base text-deep-teal">{degree.detail}</p>
              {degree.note && (
                <p className="mt-3 text-sm text-graphite">{degree.note}</p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-card bg-lavender/40 p-8 md:p-10">
          <p className="type-eyebrow mb-4">Trabajo Fin de Máster</p>
          <h3 className="type-heading-sm mb-4">
            Aprender haciendo: Tecnología y Digitalización para un entorno rural
          </h3>
          <p className="type-body-lg">
            Programación didáctica completa para Tecnología y Digitalización en 1.º de ESO,
            alineada con la LOMLOE y el Decreto 156/2022 de Galicia. Incluye 8 unidades
            didácticas, rúbricas, medidas DUA y recursos de aula-taller para un centro
            concertado rural.
          </p>
        </div>
      </div>
    </section>
  );
}
