import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createSale } from "../services/salesService";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();
  const { isAuth, userId } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!isAuth) return navigate("/login");

    try {
      await createSale({
        userId,
        items: items.map((i) => ({
          productId: i.id,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
        })),
        total,
      });
      clearCart();
      alert("¡Compra realizada!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      alert("Error al procesar la compra");
    }
  };

  if (items.length === 0)
    return <p className="text-center py-20">Tu carrito está vacío.</p>;

  return (
    <div className="max-w-xl mx-auto py-16 px-6">
      <h1 className="text-2xl font-bold mb-8">Carrito</h1>

      {items.map((item) => (
        <div key={item.id} className="flex items-center justify-between border-b py-4">
          <div>
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-gray-400">${item.price} c/u</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            <button onClick={() => removeItem(item.id)} className="text-red-400 ml-2">✕</button>
          </div>
        </div>
      ))}

      <div className="mt-8 flex justify-between items-center">
        <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
        <button
          onClick={handleCheckout}
          className="bg-black text-white rounded px-6 py-2"
        >
          Comprar
        </button>
      </div>
    </div>
  );
}