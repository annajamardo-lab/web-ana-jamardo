import { useState } from 'react';
import type { FormEvent } from 'react';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const FORM_NAME = 'contacto';

const subjectOptions = [
  { value: 'formacion-maritima', label: 'Formación marítima' },
  { value: 'competencias-digitales', label: 'Competencias digitales' },
  { value: 'docencia', label: 'Docencia' },
  { value: 'otro', label: 'Otro' },
];

const inputClass =
  'w-full rounded-lg border border-mist bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-sky';

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      body.append(key, value.toString());
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (!response.ok) throw new Error('submit failed');

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="mx-auto max-w-xl rounded-card border border-mist bg-paper p-8 text-center">
        <p className="type-eyebrow mb-3">Mensaje enviado</p>
        <p className="type-body-lg">
          Gracias por escribirme. Revisaré tu mensaje y te responderé lo antes posible.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-base font-medium text-ink underline-offset-4 hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl text-left"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />

      <p className="hidden" aria-hidden>
        <label>
          No rellenar: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="mb-4">
        <label htmlFor="nombre" className="mb-2 block text-sm font-medium text-ink">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          autoComplete="name"
          className={inputClass}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="asunto" className="mb-2 block text-sm font-medium text-ink">
          Asunto
        </label>
        <select id="asunto" name="asunto" required className={inputClass}>
          <option value="">Selecciona un asunto</option>
          {subjectOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6">
        <label htmlFor="mensaje" className="mb-2 block text-sm font-medium text-ink">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          className={`${inputClass} resize-y`}
        />
      </div>

      {status === 'error' && (
        <p className="mb-4 text-sm text-graphite" role="alert">
          No se pudo enviar el mensaje. Puedes escribirme directamente a{' '}
          <a href="mailto:annajamardo@gmail.com" className="font-medium text-ink underline">
            annajamardo@gmail.com
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-lg bg-ink px-6 py-4 text-base font-medium text-paper transition-opacity hover:opacity-85 disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
