const services = [
  {
    title: 'Sprint de Automatización Comercial',
    subtitle: 'Para convertir más leads con menos fricción',
    includes: ['Captura lead → CRM', 'Secuencias de seguimiento', 'Pipeline con alertas de bloqueo'],
    duration: '2-4 semanas',
    result: 'Más oportunidades cualificadas y seguimiento consistente'
  },
  {
    title: 'Sprint de Operación y Reporting',
    subtitle: 'Para ganar tiempo y control operativo',
    includes: ['Facturación y recordatorios', 'Automatización de incidencias', 'Cuadro semanal de KPIs'],
    duration: '2-4 semanas',
    result: 'Menos carga manual y visibilidad real del negocio'
  },
  {
    title: 'Consultoría IT de Decisión',
    subtitle: 'Para elegir bien qué construir y cuándo',
    includes: ['Arquitectura y stack recomendado', 'Roadmap técnico 90 días', 'Riesgos + mitigaciones concretas'],
    duration: '1-2 semanas',
    result: 'Decisiones técnicas alineadas a negocio y presupuesto'
  }
];

export default function ServiciosPage() {
  return (
    <main className="container-app py-16">
      <span className="badge">Servicios productizados</span>
      <h1 className="mt-4 section-title">Servicios diseñados para impacto real, no para vender horas.</h1>
      <p className="mt-3 max-w-3xl muted">
        Cada servicio tiene alcance claro, duración estimada y resultado esperado. Sin ambigüedad, sin overengineering.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {services.map((s) => (
          <article key={s.title} className="glass-card flex h-full flex-col p-6">
            <h2 className="text-xl font-semibold">{s.title}</h2>
            <p className="mt-1 text-sm text-cyan-200">{s.subtitle}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {s.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="mt-5 border-t border-white/10 pt-4 text-sm">
              <p className="text-slate-400">Duración estimada</p>
              <p className="font-semibold">{s.duration}</p>
              <p className="mt-2 text-slate-400">Resultado esperado</p>
              <p className="font-medium text-slate-200">{s.result}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
