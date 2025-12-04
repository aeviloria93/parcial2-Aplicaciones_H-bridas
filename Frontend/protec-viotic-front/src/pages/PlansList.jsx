import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPlans } from "../api/plansApi";

function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function PlansList() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await getPlans();
        setPlans(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los planes.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <section className="container mx-auto max-w-6xl px-4 py-10">
        <p className="text-slate-300 text-sm">Cargando planes...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-xl border border-red-500/40 bg-red-900/20 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto max-w-6xl px-4 py-10 space-y-6">
      <h1 className="text-3xl font-bold text-slate-50 mb-3">
        Catálogo de planes
      </h1>

      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan._id}
            className="flex flex-col rounded-2xl bg-slate-900/70 border border-slate-700 p-6 shadow-lg hover:border-cyan-400/60 hover:shadow-cyan-500/10 transition"
          >
          
            <h3 className="text-lg font-semibold text-slate-50">
              {plan.name}
            </h3>

           
            {plan.vendorName && (
              <p className="text-xs text-slate-400 mb-3">{plan.vendorName}</p>
            )}

            {plan.description && (
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {plan.description}
              </p>
            )}


            <p className="text-sm text-slate-100 font-semibold mb-6">
              Precio:{" "}
              <span className="text-cyan-300 font-bold">
                {formatPrice(plan.price)}
              </span>
            </p>

         
            <div className="mt-auto">
              <Link
                to={`/planes/${plan._id}`}
                className="inline-block w-full text-center rounded-full bg-cyan-400 py-2 text-xs font-semibold text-slate-900 hover:bg-cyan-300 transition"
              >
                Ver detalle
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
