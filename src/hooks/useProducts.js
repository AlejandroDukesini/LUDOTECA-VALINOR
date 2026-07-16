import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

export function useProducts({ name, category } = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      try {
        const data = await getProducts({ name, category });
        if (active) setProducts(data);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => { active = false; };
  }, [name, category]);

  return { products, loading, error };
}
