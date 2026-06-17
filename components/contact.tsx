"use client";

import { useState } from "react";
import { Mail, Code2, Link2, ArrowRight } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="border-b border-line bg-surface-2">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-14">
          <div>
            <span className="font-mono text-xs text-accent tracking-wider">CNT — CONTACTO</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              ¿Construimos algo
              <br />
              con buenos fundamentales?
            </h2>
            <p className="mt-6 max-w-md text-ink-soft leading-relaxed">
              Si tu equipo necesita a alguien que entienda tanto el sistema
              como el negocio detrás de él, escríbeme. Respondo en menos de
              48 horas.
            </p>

            <div className="mt-9 flex flex-col gap-3">
              <a
                href="mailto:fabio.lechuga@example.com"
                className="inline-flex items-center gap-3 text-sm text-ink hover:text-accent transition-colors"
              >
                <Mail size={16} />
                fabio.lechuga@example.com
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm text-ink hover:text-accent transition-colors"
              >
                <Code2 size={16} />
                github.com/fabiolechuga
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm text-ink hover:text-accent transition-colors"
              >
                <Link2 size={16} />
                linkedin.com/in/fabiolechuga
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <span className="font-mono text-xs text-accent tracking-wider mb-3">
                  ENVIADO
                </span>
                <p className="font-display text-xl text-ink">
                  Gracias por escribir.
                </p>
                <p className="mt-2 text-sm text-muted max-w-xs">
                  Tu mensaje quedó registrado. Te responderé directamente a tu
                  correo en los próximos dos días hábiles.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-muted mb-2">
                    NOMBRE
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Tu nombre"
                    className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-muted mb-2">
                    CORREO
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="tu@correo.com"
                    className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-muted mb-2">
                    MENSAJE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Cuéntame sobre tu proyecto..."
                    className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink text-bg px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
                >
                  Enviar mensaje
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
