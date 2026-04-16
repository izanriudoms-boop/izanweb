const principles = [
  'Negocio primero: priorizar lo que impacta ingresos, margen o tiempo',
  'Arquitectura pragmática: suficiente hoy, escalable mañana',
  'Ejecución con trazabilidad: decisiones documentadas y medibles',
  'Cero humo: entregables semanales y riesgo técnico explícito'
];

export default function SobreMiPage() {
  return (
    <main className="container-app py-16">
      <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
        <section className="glass-card p-8">
          <span className="badge">Sobre Izan</span>
          <h1 className="mt-4 section-title">Arquitectura y automatización orientadas a ejecución.</h1>
          <p className="mt-4 max-w-2xl muted">
            Trabajo con pymes que necesitan avanzar rápido sin improvisar su base técnica. Mi foco es convertir ideas y procesos
            manuales en sistemas mantenibles, medibles y listos para crecer.
          </p>
        </section>

        <section className="glass-card p-8">
          <p className="text-sm uppercase tracking-[0.16em] text-cyan-200">Principios de trabajo</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {principles.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
