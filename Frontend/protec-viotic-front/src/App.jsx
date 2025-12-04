import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import PlansList from "./pages/PlansList";
import Register from "./pages/Register";
import Home from "./pages/Home";
import About from "./pages/About";
import PlanDetail from "./pages/PlanDetail.jsx";
import AdminPlans from "./pages/AdminPlans.jsx";
import { useAuth } from "./context/AuthContext";
import RequireAdmin from "./components/RequireAdmin";
import Footer from "./components/Footer";

function App() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isLogged = !!user;

  function handleLogout() {
    logout();        // limpia token + user del contexto y localStorage
    navigate("/");   // te mando al home
  }

  return (
    <>
      <Navbar isLogged={isLogged} onLogout={handleLogout} />
      <div>
        <main className="container mx-auto px-4 py-6 max-w-6xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            <Route path="/planes" element={<PlansList />} />
            <Route path="/planes/:id" element={<PlanDetail />} />


            <Route
              path="/admin/planes"
              element={
                <RequireAdmin>
                  <AdminPlans />
                </RequireAdmin>
              }
            />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

         <Footer />

      </div>
      </>
  );
}

export default App;
