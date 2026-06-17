import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    ticker: "RISK",
    name: "Motor de riesgo en tiempo real",
    description:
      "Sistema de cálculo de VaR y exposición de cartera para un desk de trading, procesando más de 40,000 posiciones con recálculo bajo 200ms ante cada tick de mercado.",
    stack: ["Rust", "Kafka", "Redis", "gRPC"],
    impact: { label: "Reducción de latencia", value: "−92%" },
    href: "#",
  },
  {
    ticker: "PYLN",
    name: "Pipeline de conciliación de pagos",
    description:
      "Reescritura del sistema de conciliación bancaria para una fintech B2B: de procesos batch nocturnos a un pipeline de eventos casi en tiempo real con auditoría completa.",
    stack: ["TypeScript", "PostgreSQL", "AWS SQS"],
    impact: { label: "Tiempo de cierre diario", value: "−78%" },
    href: "#",
  },
  {
    ticker: "QDSH",
    name: "Dashboard de modelos cuantitativos",
    description:
      "Plataforma interna para que analistas cuantitativos publiquen, versionen y monitoreen modelos de pricing en producción, con detección automática de drift.",
    stack: ["Python", "FastAPI", "React"],
    impact: { label: "Modelos en producción", value: "+140" },
    href: "#",
  },
];

export function Projects() {
  return (
    <section id="work" className="border-b border-line bg-surface-2">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <span className="font-mono text-xs text-accent tracking-wider">WRK — PROYECTOS</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Casos de estudio seleccionados
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Cada proyecto resolvió un problema con un número detrás: latencia,
            costo o riesgo. Estos son los más representativos.
          </p>
        </div>

        <div className="grid gap-5">
          {PROJECTS.map((p) => (
            <a
              key={p.ticker}
              href={p.href}
              className="group grid lg:grid-cols-[auto_1fr_auto_auto] items-center gap-6 rounded-2xl border border-line bg-surface p-6 lg:p-7 transition-colors hover:border-accent"
            >
              <div className="font-mono text-2xl font-semibold text-accent w-20 shrink-0">
                {p.ticker}
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-xl font-medium text-ink flex items-center gap-2">
                  {p.name}
                  <ArrowUpRight
                    size={16}
                    className="text-muted opacity-0 -translate-y-0.5 translate-x-0.5 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"
                  />
                </h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed max-w-2xl">
                  {p.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-mono text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hidden lg:block w-px h-12 bg-line" />

              <div className="text-right shrink-0">
                <p className="text-[11px] text-muted">{p.impact.label}</p>
                <p className="font-mono text-xl font-semibold text-accent tabular">
                  {p.impact.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
