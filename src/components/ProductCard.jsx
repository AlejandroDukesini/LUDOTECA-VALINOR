import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../style/ProductCard.css";

export default function ProductCard({ product }) {
  if (!product) return null;
  const { name, description, price, stock, category, image_url, id } = product;
  const navigate = useNavigate();
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img
          src={image_url || "https://via.placeholder.com/300x220?text=Sin+imagen"}
          alt={name}
          className="product-card__image"
        />
      </div>
      <div className="product-card__content">
        <p className="product-card__type">{category || "Producto"}</p>
        <h3 className="product-card__title">{name}</h3>
        <p className="product-card__description">
          {description || "Sin descripción disponible."}
        </p>
        <div className="product-card__meta">
          <span className="product-card__price">
            ${Number(price || 0).toLocaleString("es-CO")}
          </span>
          <span className={stock > 0 ? "in-stock" : "out-stock"}>
            {stock > 0 ? `Stock: ${stock}` : "Agotado"}
          </span>
        </div>
        <div className="product-card__footer">
          <button
            className="product-card__button"
            type="button"
            onClick={() => navigate(`/Productos/${id}`)}
          >
            Ver detalle
          </button>
          <button
            className="product-card__button"
            type="button"
            disabled={stock === 0}
            onClick={() => addItem(product)}
          >
            {stock > 0 ? "Agregar" : "Agotado"}
          </button>
        </div>
      </div>
    </article>
  );
}