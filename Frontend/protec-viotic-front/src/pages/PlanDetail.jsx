import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPlanById } from "../api/plansApi";

const OS_LABELS = {
  windows: "Windows",
  mac: "macOS",
  linux: "Linux",
};

const FEATURE_LABELS = {
  vpn: "VPN",
  password_manager: "Gestor de contraseñas",
  cloud_backup: "Backup en la nube",
  antivirus: "Antivirus",
  firewall: "Firewall",
};

function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function PlanDetail() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlan() {
      try {
        setLoading(true);
        setError("");

        const data = await getPlanById(id);
        setPlan(data);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el detalle del plan.");
      } finally {
        setLoading(false);
      }
    }

    loadPlan();
  }, [id]);

  if (loading) return <p>Cargando detalle...</p>;
  if (error) return <p style={{ color: "salmon" }}>{error}</p>;
  if (!plan) return <p>No se encontró el plan.</p>;

  return (
    <section style={{ maxWidth: "800px", margin: "0 auto", padding: "1.5rem 0" }}>
      <Link
        to="/planes"
        style={{
          display: "inline-block",
          marginBottom: "1rem",
          fontSize: "0.9rem",
          textDecoration: "none",
          color: "#22d3ee",
        }}
      >
        ← Volver al catálogo
      </Link>

      <article
        style={{
          borderRadius: "16px",
          padding: "1.5rem",
          background: "#020617",
          border: "1px solid #1f2937",
          boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: "0.25rem", color: "#e5e7eb" }}>
          {plan.name}
        </h1>
        <p style={{ margin: 0, marginBottom: "0.75rem", color: "#9ca3af" }}>
          {plan.vendorName}
        </p>

        <p style={{ marginBottom: "1rem", color: "#e5e7eb" }}>
          {plan.description}
        </p>

        <p style={{ margin: 0, marginBottom: "0.5rem" }}>
          <strong>Precio: </strong>
          {formatPrice(plan.price)}
        </p>

        <p style={{ margin: 0, marginBottom: "0.5rem" }}>
          <strong>Rating: </strong>
          {plan.rating} ⭐
        </p>

        <div style={{ marginTop: "1rem" }}>
          <strong>Sistemas operativos:</strong>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.3rem",
              marginTop: "0.25rem",
              fontSize: "0.85rem",
            }}
          >
            {plan.os?.map((os) => (
              <span
                key={os}
                style={{
                  padding: "0.15rem 0.6rem",
                  borderRadius: "999px",
                  background: "#111827",
                }}
              >
                {OS_LABELS[os] || os}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <strong>Características:</strong>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.3rem",
              marginTop: "0.25rem",
              fontSize: "0.85rem",
            }}
          >
            {plan.features?.map((f) => (
              <span
                key={f}
                style={{
                  padding: "0.15rem 0.6rem",
                  borderRadius: "999px",
                  background: "#0f766e",
                }}
              >
                {FEATURE_LABELS[f] || f}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
