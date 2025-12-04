import { Link } from "react-router-dom";

export default function Navbar({ isLogged, onLogout }) {
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  return (
    <nav className="w-full bg-gray-900/60 backdrop-blur border-b border-gray-800 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">


        <div className="flex items-center gap-6">

          
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="/img/logo2.png"
              alt="Protec-Viotic Logo"
              className="w-10 h-10 object-contain drop-shadow-lg group-hover:scale-105 transition"
            />

            <span className="font-bold text-xl tracking-wide group-hover:text-cyan-300 transition">
              Protec-Viotic
            </span>
          </Link>

          <Link
            to="/"
            className="hover:text-cyan-300 transition font-medium"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-cyan-300 transition font-medium"
          >
            Sobre nosotros
          </Link>

          <Link
            to="/planes"
            className="hover:text-cyan-300 transition font-medium"
          >
            Planes
          </Link>

          {isLogged && user?.role === "admin" && (
            <Link
              to="/admin/planes"
              className="hover:text-cyan-300 transition font-medium"
            >
              🛠 Panel Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">

          {!isLogged && (
            <Link
              to="/register"
              className="hover:text-cyan-300 transition font-medium"
            >
              Registrarse
            </Link>
          )}

          {!isLogged ? (
            <Link
              to="/login"
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-gray-900 font-semibold rounded-lg shadow-md transition"
            >
              Iniciar sesión
            </Link>
          ) : (
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg shadow-md transition"
            >
              Cerrar sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
