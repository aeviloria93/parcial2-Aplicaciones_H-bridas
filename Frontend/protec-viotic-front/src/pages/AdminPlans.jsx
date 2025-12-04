import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getPlans, createPlan, updatePlan, deletePlan } from "../api/plansApi";

export default function AdminPlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    vendorName: "",
    description: "",
    price: "",
  });

  const [editingId, setEditingId] = useState(null);

  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  async function loadPlans() {
    try {
      setLoading(true);
      const result = await getPlans();
      setPlans(result.data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los planes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPlans();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const payload = { ...form, price: Number(form.price) };

      if (editingId) {
        await updatePlan(editingId, payload);
      } else {
        await createPlan(payload);
      }

      setForm({
        name: "",
        vendorName: "",
        description: "",
        price: "",
      });

      setEditingId(null);
      await loadPlans();
    } catch (err) {
      console.error(err);
      alert("Error al guardar el plan");
    }
  }

  function handleEdit(plan) {
    setEditingId(plan._id);
    setForm({
      name: plan.name,
      vendorName: plan.vendorName,
      description: plan.description,
      price: plan.price?.toString(),
    });
  }

  async function handleDelete(id) {
    if (!confirm("¿Seguro que querés borrar este plan?")) return;

    try {
      await deletePlan(id);
      await loadPlans();
    } catch (err) {
      console.error(err);
      alert("Error al borrar el plan");
    }
  }

  
  if (!user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  if (loading) return <p className="text-gray-300">Cargando planes...</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 text-gray-200">
      <h1 className="text-3xl font-bold mb-8">Panel de administración</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       
        <div className="bg-gray-900/40 backdrop-blur border border-gray-700 rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? "Editar plan" : "Crear nuevo plan"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="text-gray-300 text-sm">Nombre</label>
              <input
                className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            
            <div>
              <label className="text-gray-300 text-sm">Vendor</label>
              <input
                className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                name="vendorName"
                value={form.vendorName}
                onChange={handleChange}
              />
            </div>

          
            <div>
              <label className="text-gray-300 text-sm">Descripción</label>
              <textarea
                className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

           
            <div>
              <label className="text-gray-300 text-sm">Precio (ARS)</label>
              <input
                type="number"
                className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                name="price"
                value={form.price}
                onChange={handleChange}
              />
            </div>

         
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 transition rounded-lg text-white font-medium"
              >
                {editingId ? "Guardar" : "Crear"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({
                      name: "",
                      vendorName: "",
                      description: "",
                      price: "",
                    });
                  }}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 transition rounded-lg text-gray-200"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

       
        <div className="lg:col-span-2 bg-gray-900/40 backdrop-blur border border-gray-700 rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Listado de planes</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-gray-400 border-b border-gray-700">
                <tr>
                  <th className="py-2 text-left">Nombre</th>
                  <th className="py-2 text-left">Vendor</th>
                  <th className="py-2 text-left">Precio</th>
                  <th className="py-2 text-left">Acciones</th>
                </tr>
              </thead>

              <tbody className="text-gray-200">
                {plans.map((plan) => (
                  <tr
                    key={plan._id}
                    className="border-b border-gray-800 hover:bg-gray-800/40 transition"
                  >
                    <td className="py-2">{plan.name}</td>
                    <td className="py-2">{plan.vendorName}</td>
                    <td className="py-2 font-semibold text-green-300">
                      $ {plan.price}
                    </td>
                    <td className="py-2 flex gap-3">
                      <button
                        onClick={() => handleEdit(plan)}
                        className="text-indigo-400 hover:text-indigo-300"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(plan._id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))}

                {plans.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-4 text-gray-500"
                    >
                      No hay planes cargados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
