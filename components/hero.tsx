import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const METRICS = [
  { label: "Años de experiencia", value: "7", suffix: "y", trend: "up" as const },
  { label: "Proyectos en producción", value: "32", suffix: "", trend: "up" as const },
  { label: "Latencia p99 promedio", value: "84", suffix: "ms", trend: "down" as const },
  { label: "Uptime acumulado", value: "99.97", suffix: "%", trend: "up" as const },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line candle-grid"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-10 items-start">
          {/* Columna izquierda: headline */}
          <div className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 mb-7">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[11px] text-muted tracking-wide">
                DISPONIBLE PARA NUEVOS PROYECTOS · Q3 2026
              </span>
            </div>

            <h1 className="font-display text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4rem] font-medium tracking-tight text-ink">
              Construyo software donde
              <span className="italic text-accent"> el código </span>
              encuentra al
              <span className="italic"> capital.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg text-ink-soft leading-relaxed">
              Soy F. Lechuga, ingeniero de software con base en finanzas
              cuantitativas. Diseño y construyo sistemas que procesan datos de
              mercado en tiempo real, motores de pricing y productos fintech
              que necesitan ser correctos, no solo rápidos.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center rounded-full bg-ink text-bg px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
              >
                Ver proyectos
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                Agendar una llamada
              </a>
            </div>
          </div>

          {/* Columna derecha: panel de métricas tipo cotización */}
          <div className="reveal [animation-delay:120ms] rounded-2xl border border-line bg-surface/80 backdrop-blur-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <span className="font-mono text-[11px] text-muted tracking-wider">
                PERFIL — RESUMEN
              </span>
              <span className="font-mono text-[11px] text-accent">LIVE</span>
            </div>
            <dl>
              {METRICS.map((m, i) => (
                <div
                  key={m.label}
                  className={`flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 gap-3 ${
                    i !== METRICS.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="text-sm text-muted">{m.label}</dt>
                  <dd className="flex items-center gap-1.5 font-mono tabular text-ink font-medium shrink-0">
                    {m.value}
                    <span className="text-muted text-sm">{m.suffix}</span>
                    {m.trend === "up" ? (
                      <ArrowUpRight size={14} className="text-accent" />
                    ) : (
                      <ArrowDownRight size={14} className="text-accent" />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
