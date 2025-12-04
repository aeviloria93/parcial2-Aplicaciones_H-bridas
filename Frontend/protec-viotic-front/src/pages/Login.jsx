import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Credenciales inválidas");
      }

      const data = await res.json(); 

      login(data.user, data.token);

      if (data.user.role === "admin") {
        navigate("/admin/planes", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container mx-auto max-w-4xl px-4 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">


        <div className="flex justify-center">
          <img
            src="/img/logo2.png"   
            alt="Protec-Viotic Logo"
            className="w-56 h-56 object-contain drop-shadow-xl"
          />
        </div>

        <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-8 shadow-xl">

          <h1 className="text-3xl font-bold text-slate-50 mb-2">
            Iniciar sesión
          </h1>

          <p className="text-slate-400 text-sm mb-6">
            Accedé a tu cuenta para continuar.
          </p>

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/60 bg-red-900/30 px-3 py-2 text-xs text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-xs font-medium text-slate-200 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-200 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-cyan-400 py-2 text-sm font-semibold text-slate-900 hover:bg-cyan-300 transition disabled:opacity-50"
            >
              {loading ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
