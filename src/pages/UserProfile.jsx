import { useEffect, useState } from "react";
import { getUser, patchUser } from "../api/usersApi";
import { getSales } from "../api/salesApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const { user: authUser, userId, isAuth } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile]     = useState(null);
  const [sales, setSales]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [editing, setEditing]     = useState(false);
  const [form, setForm]           = useState({ username: "", address: "" });
  const [saving, setSaving]       = useState(false);
  const [success, setSuccess]     = useState(null);
  const [error, setError]         = useState(null);

  useEffect(() => {
    if (!isAuth) { navigate("/login"); return; }
    if (!userId) return;

    setLoading(true);
    Promise.all([
      getUser(userId),
      getSales({ userId }),
    ])
      .then(([{ data: userData }, { data: salesData }]) => {
        setProfile(userData);
        setForm({ username: userData.username || "", address: userData.address || "" });
        setSales(salesData.content ?? salesData);
      })
      .catch(() => setError("Error al cargar el perfil."))
      .finally(() => setLoading(false));
  }, [userId, isAuth]);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const { data } = await patchUser(userId, form);
      setProfile(data);
      setEditing(false);
      setSuccess("Perfil actualizado.");
      setTimeout(() => setSuccess(null), 3000);
    } catch {
      setError("Error al guardar los cambios.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-t-amber-600 border-gray-800 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b0b0b] px-4 py-12 md:px-10">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-500">Mi Perfil</h1>
            <p className="text-gray-500 text-sm mt-1">Valinor Ludoteca</p>
          </div>
          <span className="text-xs border border-amber-800 text-amber-600 px-3 py-1 rounded-full uppercase tracking-wider">
            {authUser?.role === "ADMIN" ? "Administrador" : "Cliente"}
          </span>
        </div>

        {/* Notificaciones */}
        {success && (
          <div className="mb-4 px-4 py-3 bg-green-900/50 border border-green-700 text-green-300 rounded text-sm">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-900/50 border border-red-700 text-red-300 rounded text-sm">
            {error}
          </div>
        )}

        {/* Datos del perfil */}
        <div className="border border-gray-800 rounded-lg p-6 mb-8 bg-[#111]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-amber-400 font-semibold">Información personal</h2>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="text-xs border border-gray-700 text-gray-400 hover:text-white px-3 py-1 rounded transition"
              >
                Editar
              </button>
            )}
          </div>

          {editing ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-gray-400 text-xs uppercase tracking-wider">Nombre de usuario</label>
                <input
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-400 text-xs uppercase tracking-wider">Dirección</label>
                <input
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setEditing(false)}
                  className="border border-gray-600 text-gray-400 hover:text-white px-4 py-2 rounded text-sm transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-amber-700 hover:bg-amber-600 text-white px-5 py-2 rounded text-sm font-semibold transition"
                >
                  {saving ? "Guardando..." : "Guardar"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between border-b border-gray-800 pb-3">
                <span className="text-gray-500">Usuario</span>
                <span className="text-white">{profile?.username || "—"}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-3">
                <span className="text-gray-500">Email</span>
                <span className="text-white">{profile?.email || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Dirección</span>
                <span className="text-white">{profile?.address || "Sin dirección"}</span>
              </div>
            </div>
          )}
        </div>

        {/* Historial de compras */}
        <div className="border border-gray-800 rounded-lg p-6 bg-[#111]">
          <h2 className="text-amber-400 font-semibold mb-5">Mis compras</h2>
          {sales.length === 0 ? (
            <p className="text-gray-500 text-sm">No tienes compras registradas aún.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {sales.map((sale) => (
                <div key={sale.id} className="border border-gray-800 rounded p-4 hover:border-amber-900/40 transition">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white font-medium text-sm">Orden #{sale.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      sale.status === "COMPLETED" ? "border-green-800 text-green-400" :
                      sale.status === "SHIPPED"   ? "border-blue-800 text-blue-400" :
                      "border-yellow-800 text-yellow-400"
                    }`}>
                      {sale.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">Total: <span className="text-green-400">${sale.total?.toFixed(2)}</span></p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}