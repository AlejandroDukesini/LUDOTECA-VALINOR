import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await register(form);
      navigate("/login");
    } catch {
      setError("Error al registrarse. El correo o usuario ya existe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-amber-900 rounded-lg p-8">
        <h1 className="text-2xl font-bold text-amber-500 mb-6 text-center">
          Crear Cuenta
        </h1>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="username"
            placeholder="Nombre de usuario"
            value={form.username}
            onChange={handleChange}
            required
            className="bg-transparent border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-500"
          />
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
            placeholder="Contraseña (mín. 8 caracteres)"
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
            {loading ? "Registrando..." : "Crear cuenta"}
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="text-amber-500 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}