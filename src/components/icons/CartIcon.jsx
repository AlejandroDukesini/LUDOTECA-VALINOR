import { useCart } from "../../context/CartContext";

// Sólo el ícono: quien lo usa decide si va dentro de un enlace.
export default function CartIcon() {
  const { count } = useCart();

  return (
    <span className="relative inline-flex items-center">
      {/* Ícono SVG de carrito — sin dependencias externas */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="26"
        height="26"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25
             a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3
             2.1-4.684 2.83-7.08a60.914 60.914 0 00-16.536-1.84
             M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5
             0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5
             0 .75.75 0 011.5 0z"
        />
      </svg>

      {/* Badge — solo aparece si hay items */}
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white
                         text-xs font-bold rounded-full w-5 h-5
                         flex items-center justify-center leading-none">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </span>
  );
}