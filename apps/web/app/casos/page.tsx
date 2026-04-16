const cases = [
  {
    sector: 'Servicios profesionales',
    title: 'Asesoría fiscal: seguimiento comercial automatizado',
    challenge: 'Leads sin trazabilidad y seguimiento manual fragmentado entre canales.',
    solution: 'Diseño de pipeline único, secuencias automáticas y panel de control comercial.',
    impact: ['42% menos trabajo manual', '+28% reuniones cualificadas', 'Menor tiempo de respuesta inicial']
  },
  {
    sector: 'Agencia creativa',
    title: 'Operación interna con reporting automático',
    challenge: 'Dirección invirtiendo demasiadas horas consolidando información.',
    solution: 'Integración de herramientas de operación + informes semanales automáticos por cliente.',
    impact: ['-9h/semana en dirección', 'Mejor control de margen por proyecto', 'Reuniones más orientadas a decisión']
  },
  {
    sector: 'Ecommerce',
    title: 'Postventa e incidencias con SLA técnico',
    challenge: 'Escalado desordenado de incidencias y mala percepción de soporte.',
    solution: 'Flujos de tickets, priorización por severidad y alertas SLA para equipo operativo.',
    impact: ['18h → 3h en tiempo de respuesta', 'Mayor satisfacción postventa', 'Menos ruido operativo interno']
  }
];

export default function CasosPage() {
  return (
    <main className="container-app py-16">
      <span className="badge">Casos de referencia</span>
      <h1 className="mt-4 section-title">Cómo se traduce la automatización en resultados de negocio.</h1>
      <p className="mt-3 max-w-3xl muted">Ejemplos representativos para mostrar el tipo de impacto que buscamos en cada proyecto.</p>

      <div className="mt-8 space-y-5">
        {cases.map((c) => (
          <article key={c.title} className="glass-card p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">{c.sector}</p>
            <h2 className="mt-2 text-2xl font-semibold">{c.title}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Reto</p>
                <p className="mt-1 text-sm text-slate-300">{c.challenge}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Solución</p>
                <p className="mt-1 text-sm text-slate-300">{c.solution}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Impacto</p>
                <ul className="mt-1 space-y-1 text-sm text-slate-200">
                  {c.impact.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
