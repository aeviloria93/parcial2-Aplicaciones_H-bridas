export default function About() {
  return (
    <section className="container mx-auto max-w-6xl px-4 py-12 space-y-16">


      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-50">
          Sobre <span className="text-cyan-400">Protec-Viotic</span>
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed font-light">
          Innovación, seguridad y tecnología avanzada para proteger tu mundo digital.
          Protec-Viotic nace como un proyecto académico, pero con la visión y el nivel
          de una plataforma profesional de ciberseguridad.
        </p>
      </div>


      <div className="grid gap-10 items-center md:grid-cols-2">

        <div className="flex justify-center">
          <img
            src="/img/about.png"
            alt="Protección digital"
            className="rounded-3xl shadow-xl border border-slate-700 max-h-[340px] w-full object-cover"
          />
        </div>


        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-50">
            Una plataforma diseñada para proteger
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            En un mundo donde los intentos de vulnerar la seguridad digital crecen minuto a minuto, nace la necesidad de ofrecer soluciones claras, confiables y al alcance de todos. En Protec-Viotic entendemos que millones de usuarios están expuestos a ataques constantes —malware, robo de datos, fraudes, espionaje, ingeniería social— y que la protección real debe ser accesible, moderna y eficaz.
            Por eso trabajamos hora a hora, siguiendo de cerca las nuevas amenazas y adaptando nuestras herramientas para mantener siempre un paso adelante. La misión de esta plataforma es brindar orientación, transparencia y tecnología de punta para que cada persona pueda sentirse segura en su vida digital cotidiana.
          </p>
        </div>
      </div>


      <div>
        <h2 className="text-xl font-semibold text-slate-50 mb-6 text-center">
          Nuestros Valores
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          
          <TechCard title="Vanguardia tecnológica">
            Adoptamos herramientas modernas, investigación constante y prácticas actualizadas para anticiparnos a las amenazas emergentes.
          </TechCard>

          <TechCard title="Seguridad primero">
            Cada función, cada diseño y cada proceso está pensado para proteger al usuario en todo momento.
          </TechCard>

          <TechCard title="Confianza y transparencia">
           Comunicamos de forma clara y directa, ofreciendo información honesta para que cada persona pueda elegir con tranquilidad
          </TechCard>

          <TechCard title="Servicio personalizado">
            Sabemos que cada usuario es único, por eso aseguramos experiencias adaptadas y soporte constante.
          </TechCard>

          <TechCard title="Diseño centrado en el usuario">
            Desarrollamos interfaces simples, intuitivas y modernas para que la seguridad sea accesible para todos.
          </TechCard>

          <TechCard title="Diseño centrado en el usuario">
            Desarrollamos interfaces simples, intuitivas y modernas para que la seguridad sea accesible para todos.
          </TechCard>


        </div>
      </div>

     
      <div className="text-center space-y-4">
        <h2 className="text-xl font-semibold text-slate-50">
          ¿A donde apuntamos?
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed font-light">
          En un mundo cada vez más interconectado, donde lo digital atraviesa nuestra vida personal, laboral y social, la seguridad ya no es un lujo: es una necesidad fundamental. En Protec-Viotic apuntamos a construir un ecosistema donde cada usuario pueda desenvolverse con libertad y confianza, protegido por soluciones inteligentes que evolucionan al ritmo del mundo moderno. Nuestra visión es acompañar esta transformación global ofreciendo herramientas accesibles, confiables y preparadas para los desafíos del futuro digital.
        </p>
      </div>

    </section>
  );
}


function TechCard({ title, children }) {
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-5 shadow flex flex-col">
      <h3 className="text-lg font-semibold text-slate-50 mb-2">{title}</h3>
      <p className="text-sm text-slate-300 leading-relaxed font-light flex-1">
        {children}
      </p>
    </div>
  );
}
