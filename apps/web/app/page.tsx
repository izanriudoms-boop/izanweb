import { CtaButton } from '@/components/ui/cta-button';

const kpis = [
  { value: '42%', label: 'menos tareas manuales en operación' },
  { value: '28%', label: 'más reuniones cualificadas' },
  { value: '7-14 días', label: 'para ver primeras mejoras' }
];

const capabilities = [
  {
    title: 'Automatización comercial',
    text: 'Del lead al seguimiento con un pipeline visible, reglas claras y recordatorios automáticos para no perder oportunidades.'
  },
  {
    title: 'Automatización operativa',
    text: 'Facturación, incidencias y reporting conectados para reducir errores, ahorrar tiempo y recuperar control del día a día.'
  },
  {
    title: 'Consultoría IT ejecutiva',
    text: 'Decisiones técnicas aterrizadas en negocio: qué construir, con qué stack, en qué orden y con qué riesgo real.'
  }
];

const cases = [
  {
    title: 'Asesoría fiscal · Pipeline y seguimiento',
    outcome: '42% menos tareas manuales y +28% de reuniones cualificadas en 6 semanas.',
    stack: 'Hub CRM + automatizaciones + dashboard semanal'
  },
  {
    title: 'Agencia B2B · Operación y reporting',
    outcome: '-9h/semana en consolidación de datos para dirección.',
    stack: 'Integración de herramientas + reporting automático'
  },
  {
    title: 'Ecommerce · Postventa e incidencias',
    outcome: 'Tiempo de respuesta de 18h a 3h con SLA técnico.',
    stack: 'Flujos de tickets + priorización + alertas'
  }
];

const workflowSteps = [
  {
    name: 'Discovery técnico',
    text: 'Mapeamos el flujo actual, cuellos de botella, riesgos y quick wins con impacto económico.'
  },
  {
    name: 'Arquitectura y plan',
    text: 'Definimos stack, entregables semanales y alcance MVP para evitar sobreingeniería.'
  },
  {
    name: 'Implementación',
    text: 'Construimos y medimos: cada automatización se entrega con criterio de éxito claro.'
  },
  {
    name: 'Optimización continua',
    text: 'Ajustes sobre métricas reales para mantener rendimiento, fiabilidad y coste bajo control.'
  }
];

export default function HomePage() {
  const cta = process.env.NEXT_PUBLIC_PRIMARY_CTA_URL || 'https://cal.com/';

  return (
    <main>
      <section className="container-app pt-14 md:pt-20">
        <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/60 p-7 md:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Izan · Sistemas y automatización</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Automatiza procesos críticos sin perder claridad técnica ni control del negocio.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-slate-300 md:text-lg">
            Diseño e implemento sistemas para pymes que quieren crecer: menos trabajo manual, más trazabilidad y decisiones con datos.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CtaButton href={cta}>Agendar llamada estratégica</CtaButton>
            <a href="/casos" className="rounded-xl border border-white/20 px-5 py-2.5 text-sm text-slate-200 hover:bg-white/10">
              Ver casos y resultados
            </a>
          </div>
        </div>
      </section>

      <section className="container-app py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {kpis.map((k) => (
            <article key={k.label} className="glass-card p-6">
              <p className="text-3xl font-semibold text-cyan-200">{k.value}</p>
              <p className="mt-2 text-sm text-slate-300">{k.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-app py-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="section-title">Qué resuelvo</h2>
          <a href="/servicios" className="text-sm text-cyan-200 hover:underline">
            Ver detalle de servicios
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {capabilities.map((c) => (
            <article key={c.title} className="glass-card p-6">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-app py-12">
        <h2 className="section-title">Casos de impacto</h2>
        <p className="mt-2 max-w-2xl text-slate-300">Proyectos representativos del tipo de mejora que buscamos en negocio y operación.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cases.map((c) => (
            <article key={c.title} className="glass-card p-6">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm text-slate-200">{c.outcome}</p>
              <p className="mt-3 text-xs uppercase tracking-wider text-slate-400">{c.stack}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-app py-10">
        <div className="glass-card p-7 md:p-10">
          <h2 className="section-title">Cómo trabajamos</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {workflowSteps.map((step, i) => (
              <article key={step.name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-cyan-200">Paso 0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{step.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-app py-12">
        <div className="rounded-3xl border border-cyan-300/30 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 p-8 text-center md:p-10">
          <h2 className="text-3xl font-semibold md:text-4xl">¿Quieres que prioricemos tu roadmap técnico en 30 minutos?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-200">
            Primera llamada orientada a decisiones: qué automatizar primero, qué no tocar todavía y cómo ejecutar sin desperdicio.
          </p>
          <div className="mt-6 flex justify-center">
            <CtaButton href={cta}>Reservar sesión</CtaButton>
          </div>
        </div>
      </section>
    </main>
  );
}
