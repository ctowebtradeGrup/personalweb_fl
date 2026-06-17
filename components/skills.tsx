const STACK_GROUPS = [
  {
    code: "LANG",
    title: "Lenguajes",
    items: [
      { name: "TypeScript / Node.js", level: 95 },
      { name: "Python", level: 90 },
      { name: "Rust", level: 70 },
      { name: "SQL", level: 92 },
    ],
  },
  {
    code: "INFR",
    title: "Infraestructura",
    items: [
      { name: "AWS (ECS, Lambda, SQS)", level: 88 },
      { name: "Kubernetes", level: 75 },
      { name: "Kafka / Event streaming", level: 82 },
      { name: "Terraform", level: 68 },
    ],
  },
  {
    code: "DATA",
    title: "Datos & Finanzas",
    items: [
      { name: "Series de tiempo / pandas", level: 93 },
      { name: "Modelos de pricing & riesgo", level: 85 },
      { name: "PostgreSQL / TimescaleDB", level: 90 },
      { name: "Análisis cuantitativo", level: 80 },
    ],
  },
];

export function Skills() {
  return (
    <section id="stack" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
        <span className="font-mono text-xs text-accent tracking-wider">STK — STACK</span>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink">
          Herramientas que domino
        </h2>
        <p className="mt-4 max-w-xl text-ink-soft leading-relaxed">
          Las barras reflejan profundidad práctica, no solo familiaridad:
          cuánto puedo asumir un problema difícil en esa herramienta sin
          supervisión.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden border border-line">
          {STACK_GROUPS.map((group) => (
            <div key={group.code} className="bg-bg p-6 lg:p-7">
              <div className="flex items-center gap-2 mb-6">
                <span className="font-mono text-[11px] text-accent tracking-wider">
                  {group.code}
                </span>
                <span className="h-px flex-1 bg-line" />
                <span className="text-sm font-medium text-ink">{group.title}</span>
              </div>

              <ul className="space-y-5">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="text-sm text-ink-soft">{item.name}</span>
                      <span className="font-mono text-xs text-muted tabular">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
