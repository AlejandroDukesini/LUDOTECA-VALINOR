import { useEffect, useState } from "react";
import { getSales, createSale, updateStatus } from "../api/salesApi";

export function useSales(params = {}) {
  const [sales, setSales]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    setLoading(true);
    getSales(params)
      .then(({ data }) => setSales(data.content ?? data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [params.userId, params.status]);

  // Cambia el estado de una orden: PENDING → PAID → SHIPPED
  const changeStatus = async (saleId, status) => {
    await updateStatus(saleId, status);
    setSales((prev) =>
      prev.map((s) => (s.id === saleId ? { ...s, status } : s))
    );
  };

  return { sales, loading, error, changeStatus };
}