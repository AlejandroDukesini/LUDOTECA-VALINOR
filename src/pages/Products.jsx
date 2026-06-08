import { useState } from "react";
import FilterBar from "../components/FilterBar";
import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import { useProducts } from "../hooks/useProducts";
import SEO from "../components/SEO";

import "../style/Filter.css";
import "../style/Products.css";

const initialFilters = {
  nombre: "",
  tipo: "",
  rareza: "",
  selectedColors: [],
};

export default function Products() {
  const [filters, setFilters] = useState(initialFilters);

  const { products, loading } = useProducts({
    name:     filters.nombre || undefined,
    category: filters.tipo === "" || filters.tipo === "Seleccionar tipo"
                ? undefined
                : filters.tipo,
    page: 0,
    size: 50,
  });

  return (
    <>
      <SEO
        title="Mesa de Juegos | Valinor"
        description="Catálogo de productos de Valinor Ludoteca en Cartago."
      />
      <main className="products-page p-2 md:p-10 bg-[#0b0b0b] min-h-screen">
        <div className="products-page__container">

          <FilterBar filters={filters} setFilters={setFilters} />

          {loading ? (
            <div className="flex flex-col items-center justify-center p-20">
              <div className="w-12 h-12 border-4 border-t-amber-600 border-gray-800 rounded-full animate-spin mb-4"></div>
              <p className="text-white text-xl zodiak-italic">Invocando tesoros...</p>
            </div>
          ) : (
            <>
              <div className="text-gray-400 mb-6 italic text-sm px-4">
                {products.length === 0
                  ? "No se han encontrado tesoros con esos filtros."
                  : `Mostrando ${products.length} productos`}
              </div>

              {products.length === 0 ? (
                <EmptyState />
              ) : (
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </section>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}