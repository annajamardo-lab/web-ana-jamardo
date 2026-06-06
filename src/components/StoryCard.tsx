export function StoryCard() {
  return (
    <section className="section-pad bg-fog">
      <div className="page-container">
        <p className="type-eyebrow mb-10 text-center">Experiencia formativa</p>

        <article className="mx-auto max-w-md overflow-hidden rounded-card bg-paper">
          <div className="aspect-square overflow-hidden">
            <img
              src="/assets/experiencia-mayores.jpg"
              alt="Persona mayor aprendiendo a usar un smartphone"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <p className="type-eyebrow mb-3">Caso real</p>
            <h3 className="mb-4 text-lg font-bold text-ink">
              Curso de tecnologías para mayores de 65 años →
            </h3>
            <p className="text-base leading-relaxed text-deep-teal">
              Un alumno empezó el curso con un móvil de tapa, sin pantalla táctil. Al terminar ya
              tenía su propio móvil táctil y sabía usar WhatsApp, Facebook y hacer llamadas. Ese
              tipo de progreso concreto es lo que me motiva en la formación de adultos.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
