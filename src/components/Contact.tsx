import { Button } from './Button';
import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section id="contacto" className="section-pad relative overflow-hidden bg-fog">
      <div className="page-container relative z-10">
        <div className="mb-12 text-center">
          <p className="type-eyebrow mb-4">Contacto</p>
          <h2 className="type-heading mb-6">¿Necesitas una formadora?</h2>
          <p className="type-body-lg mx-auto max-w-xl">
            Estoy disponible para formación marítima, cursos de competencias digitales y docencia
            en Tecnología e Informática. Escríbeme o descarga mi CV.
          </p>
        </div>

        <ContactForm />

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Button href="mailto:annajamardo@gmail.com" variant="outline" outlineColor="lavender">
            annajamardo@gmail.com
          </Button>
          <Button href="/assets/cv-ana-jamardo.pdf" variant="outline" outlineColor="sky" download>
            Descargar CV
          </Button>
        </div>

        <div className="mx-auto mt-10 flex max-w-lg flex-wrap items-center justify-center gap-6 text-sm text-deep-teal">
          <span>Pontevedra, Galicia</span>
          <span aria-hidden>·</span>
          <span>Español · Gallego · Inglés</span>
          <span aria-hidden>·</span>
          <span>Disponible para desplazamientos</span>
        </div>
      </div>
    </section>
  );
}
