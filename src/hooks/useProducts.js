import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";

export function useProducts(params = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  useEffect(() => {
    setLoading(true);
    getProducts(params)
      .then(({ data }) => setProducts(data.content ?? data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [params.name, params.page, params.size]);

  return { products, loading, error };
}