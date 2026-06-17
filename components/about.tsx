const CREDENTIALS = [
  { year: "2024 — hoy", title: "Senior Software Engineer", org: "Plataforma de trading algorítmico" },
  { year: "2021 — 2024", title: "Backend Engineer, Fintech", org: "Infraestructura de pagos B2B" },
  { year: "2019", title: "MSc. Finanzas Cuantitativas", org: "Especialización en derivados" },
  { year: "2017", title: "Ingeniería de Sistemas", org: "Pregrado" },
];

export function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
          <div>
            <span className="font-mono text-xs text-accent tracking-wider">ABT — SOBRE MÍ</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Dos disciplinas,
              <br />
              una sola forma de pensar.
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              Antes de escribir mi primera línea de producción, pasé años
              modelando riesgo y leyendo estados financieros. Esa formación
              cambió cómo construyo software: cada sistema que diseño parte de
              entender qué número importa, qué falla si se equivoca, y qué
              pasa cuando algo se mueve más rápido de lo esperado.
            </p>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Hoy trabajo en la intersección entre ingeniería de backend,
              datos de mercado en tiempo real y producto. Me especializo en
              sistemas donde la latencia, la precisión numérica y la
              trazabilidad no son detalles técnicos: son el producto.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Sistemas distribuidos", "Series de tiempo", "Riesgo & pricing", "APIs de alto throughput"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1.5 text-xs font-mono text-muted"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface overflow-hidden">
            <div className="px-5 py-3 border-b border-line">
              <span className="font-mono text-[11px] text-muted tracking-wider">
                TRAYECTORIA
              </span>
            </div>
            <ol>
              {CREDENTIALS.map((c, i) => (
                <li
                  key={c.title}
                  className={`flex items-start gap-4 px-5 py-5 ${
                    i !== CREDENTIALS.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <span className="font-mono text-xs text-accent tabular pt-0.5 w-24 shrink-0">
                    {c.year}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">{c.title}</p>
                    <p className="text-sm text-muted mt-0.5">{c.org}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
