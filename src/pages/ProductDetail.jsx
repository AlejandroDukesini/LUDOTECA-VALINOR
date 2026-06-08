import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/productApi";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addItem } = useCart();

  useEffect(() => {
    getProduct(id)
      .then(({ data }) => setProduct(data))
      .catch(console.error);
  }, [id]);

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="max-w-xl mx-auto py-16 px-6">
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-500 mb-4">{product.category}</p>
      <p className="text-3xl font-semibold mb-2">${product.price}</p>
      <p className="text-sm text-gray-400 mb-6">Stock: {product.stock}</p>
      <button
        onClick={() => addItem(product)}
        className="border border-gray-400 rounded px-6 py-2"
      >
        Agregar al carrito
      </button>
    </div>
  );
}