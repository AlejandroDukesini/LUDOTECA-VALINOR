import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api/productApi";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  imageUrl: "",
};

export default function AdminPanel() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role !== "ADMIN") {
      navigate("/");
    }
  }, [user, navigate]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await getProducts({ page: 0, size: 100, name: search || undefined });
      setProducts(data.content ?? data);
    } catch {
      setError("Error al cargar productos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
      };
      if (editingId) {
        await updateProduct(editingId, payload);
        setSuccess("Producto actualizado correctamente.");
      } else {
        await createProduct(payload);
        setSuccess("Producto creado correctamente.");
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      fetchProducts();
    } catch {
      setError("Error al guardar el producto.");
    } finally {
      setSaving(false);
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      stock: product.stock || "",
      category: product.category || "",
      imageUrl: product.imageUrl || "",
    });
    setEditingId(product.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      setSuccess("Producto eliminado.");
      setDeleteConfirm(null);
      fetchProducts();
    } catch {
      setError("Error al eliminar el producto.");
    } finally {
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] px-4 py-10 md:px-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-amber-500 tracking-wide">Panel Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Gestión de productos · Valinor Ludoteca</p>
        </div>
        {!showForm && (
          <button
            onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyForm); }}
            className="bg-amber-700 hover:bg-amber-600 text-white px-5 py-2 rounded font-semibold transition text-sm"
          >
            + Nuevo producto
          </button>
        )}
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

      {/* Formulario */}
      {showForm && (
        <div className="border border-amber-900/60 rounded-lg p-6 mb-10 bg-[#111]">
          <h2 className="text-amber-400 font-semibold text-lg mb-5">
            {editingId ? "Editar producto" : "Crear nuevo producto"}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-gray-400 text-xs uppercase tracking-wider">Nombre *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Ej: Black Lotus"
                className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-400 text-xs uppercase tracking-wider">Categoría</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Ej: Magic: The Gathering"
                className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-400 text-xs uppercase tracking-wider">Precio (USD) *</label>
              <input
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={handleChange}
                required
                placeholder="0.00"
                className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-400 text-xs uppercase tracking-wider">Stock *</label>
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={handleChange}
                required
                placeholder="0"
                className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-gray-400 text-xs uppercase tracking-wider">URL de imagen</label>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://..."
                className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-gray-400 text-xs uppercase tracking-wider">Descripción</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe el producto..."
                className="bg-transparent border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-sm resize-none"
              />
            </div>

            <div className="md:col-span-2 flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={handleCancel}
                className="border border-gray-600 text-gray-400 hover:text-white px-5 py-2 rounded text-sm transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-amber-700 hover:bg-amber-600 text-white px-6 py-2 rounded font-semibold text-sm transition"
              >
                {saving ? "Guardando..." : editingId ? "Actualizar" : "Crear producto"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Buscador */}
      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar producto por nombre..."
          className="w-full md:w-96 bg-transparent border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-sm"
        />
      </div>

      {/* Tabla */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-t-amber-600 border-gray-800 rounded-full animate-spin"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          No hay productos. ¡Crea el primero!
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-800">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#1a1a1a] text-gray-400 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Imagen</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Categoría</th>
                <th className="px-4 py-3">Precio</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[#141414] transition">
                  <td className="px-4 py-3 text-gray-500">{p.id}</td>
                  <td className="px-4 py-3">
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="w-10 h-10 object-cover rounded border border-gray-700"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gray-800 rounded border border-gray-700 flex items-center justify-center text-gray-600 text-xs">
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-amber-600/80">{p.category || "—"}</td>
                  <td className="px-4 py-3 text-green-400">${p.price?.toFixed(2)}</td>
                  <td className="px-4 py-3 text-gray-300">{p.stock}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="border border-amber-700/60 text-amber-500 hover:bg-amber-700/20 px-3 py-1 rounded text-xs transition"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(p.id)}
                        className="border border-red-800/60 text-red-400 hover:bg-red-800/20 px-3 py-1 rounded text-xs transition"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal confirmar eliminar */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-[#111] border border-red-900/60 rounded-lg p-6 w-full max-w-sm">
            <h3 className="text-white font-semibold text-lg mb-2">¿Eliminar producto?</h3>
            <p className="text-gray-400 text-sm mb-6">Esta acción no se puede deshacer.</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="border border-gray-600 text-gray-400 hover:text-white px-4 py-2 rounded text-sm transition"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="bg-red-800 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-semibold transition"
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}