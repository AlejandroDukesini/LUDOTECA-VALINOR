import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(form);
      navigate("/Productos");
    } catch {
      setError("Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-amber-900 rounded-lg p-8">
        <h1 className="text-2xl font-bold text-amber-500 mb-6 text-center">
          Iniciar Sesión
        </h1>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}

        <p className="text-gray-500 text-xs text-center mb-4 leading-relaxed">
          Demo sin servidor · admin@valinor.com / admin123
          <br />
          cliente@valinor.com / cliente123
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={form.email}
            onChange={handleChange}
            required
            className="bg-transparent border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            required
            className="bg-transparent border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-amber-700 hover:bg-amber-600 text-white rounded px-6 py-2 font-semibold transition"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-amber-500 hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}