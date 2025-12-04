import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="container mx-auto max-w-6xl px-4 py-12">
      
      <div className="rounded-3xl bg-slate-950/90 border border-slate-800 p-8 md:p-10 space-y-16 shadow-2xl">
        
       
        <div className="grid gap-10 items-center md:grid-cols-2">
          
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
              PROTEC-VIOTIC · SEGURIDAD DIGITAL
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-slate-50">
              Protección avanzada
              <br />
              para tus dispositivos
            </h1>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-300 font-light">
              Protec-Viotic centraliza los planes de ciberseguridad más completos del mercado.
              Compará motores antimalware, firewalls avanzados, VPN, sandboxing, backups y capas de protección en tiempo real. Tomá decisiones informadas basadas en rendimiento, cobertura y eficiencia.
            </p>

            <div className="flex flex-wrap ">

              <Link
                to="/planes"
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-2 text-sm font-semibold text-slate-900 shadow hover:bg-cyan-300 transition"
              >
                Planes recomendados
              </Link>
            </div>
          </div>


          <div className="flex justify-center">
            <img
              src="/img/welcomeimg.jpg"
              alt="Protección digital"
              className="rounded-2xl shadow-xl border border-slate-700 max-h-[320px] w-full object-cover"
            />
          </div>
        </div>


        <div className="grid gap-6 md:grid-cols-3">
          <FeatureWithIcon
            icon="/img/plan2.png"
            title="Detección Avanzada"
            text="Analizá amenazas en tiempo real con tecnología de monitoreo inteligente."
          />
          <FeatureWithIcon
            icon="/img/plan3.png"
            title="Seguridad Multiplataforma"
            text="Protección para Windows, macOS y Linux, todo desde un mismo panel."
          />
          <FeatureWithIcon
            icon="/img/plan4.png"
            title="Firewall + Backup"
            text="Protegé tus datos con firewall integrado y copias de seguridad."
          />
        </div>

 
        <div className="grid gap-10 items-center md:grid-cols-2">

          <div className="flex justify-center">
            <img
              src="/img/aboutimg.jpg"
              alt="Tecnología avanzada"
              className="rounded-2xl shadow-xl border border-slate-700 max-h-[320px] w-full object-cover"
            />
          </div>


          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50">
              Amenazas crecientes, soluciones inteligentes
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300 font-light">
              En un entorno digital donde el ransomware, el phishing, los ataques de ingeniería social y el robo de datos crecen cada día, estar desprotegido no es una opción. Las amenazas actuales son más sigilosas, rápidas y sofisticadas que nunca, capaces de comprometer información personal y empresarial en cuestión de segundos.
              En Protec-Viotic trabajamos con tecnología de punta y sistemas de protección de última generación, diseñados para anticipar riesgos, detectar comportamientos maliciosos y mantener tus dispositivos a salvo en todo momento. Estamos a la vanguardia de la ciberseguridad para que vos puedas navegar, trabajar y conectar con confianza total.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureWithIcon({ icon, title, text }) {
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-5 shadow">
      <div className="flex items-center gap-3 mb-3">
        <img src={icon} alt={title} className="w-10 h-10 object-contain" />
        <h3 className="text-base font-semibold text-slate-50">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-slate-300 font-light">
        {text}
      </p>
    </div>
  );
}
