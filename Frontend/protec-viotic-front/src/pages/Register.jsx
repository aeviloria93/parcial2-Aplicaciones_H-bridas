import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post("http://localhost:3000/api/users/register", form);

      alert("Registro exitoso. Ahora inicia sesión.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Error al registrarse");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-8 shadow-xl">


        <div className="flex justify-center mb-6 ">
          <img
            src="/img/logo.jpg" 
            alt="Protec-Viotic Logo"
            className="w-28 h-28 object-contain drop-shadow-xl radius-1 "
          />
        </div>

        <h1 className="text-3xl font-bold text-slate-50 mb-2 text-center">
          Crear cuenta
        </h1>

        <p className="text-slate-400 text-sm mb-6 text-center">
          Registrate para acceder al catálogo de planes.
        </p>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/60 bg-red-900/30 px-3 py-2 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">

          <div>
            <label className="block text-xs font-medium text-slate-200 mb-1">
              Nombre
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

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
            {loading ? "Registrando..." : "Registrarme"}
          </button>
        </form>
      </div>
    </section>
  );
}
