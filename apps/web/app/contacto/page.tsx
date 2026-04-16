export default function ContactoPage() {
  return (
    <main className="container-app py-16">
      <div className="grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
        <section className="glass-card p-8">
          <span className="badge">Contacto</span>
          <h1 className="mt-4 section-title">Cuéntame qué quieres mejorar y te propongo un plan ejecutable.</h1>
          <p className="mt-4 muted">
            Primera conversación: entendemos contexto, detectamos quick wins y definimos un siguiente paso técnico realista.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-300">
            <li>• Respuesta habitual en menos de 24h</li>
            <li>• Enfoque en automatización + consultoría IT</li>
            <li>• Sin compromiso en la llamada inicial</li>
          </ul>
        </section>

        <section className="glass-card p-8">
          <form method="post" action="/api/contact" className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-slate-300">Nombre</label>
              <input className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2" name="name" placeholder="Tu nombre" required />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-300">Email</label>
              <input className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2" name="email" type="email" placeholder="tu@email.com" required />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-300">Mensaje</label>
              <textarea
                className="min-h-36 w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2"
                name="message"
                placeholder="¿Qué proceso quieres mejorar? ¿Qué problema te está frenando ahora?"
                required
              />
            </div>
            <input name="company" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            <button className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950" type="submit">
              Enviar solicitud
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
