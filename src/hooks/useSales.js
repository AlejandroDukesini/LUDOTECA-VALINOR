import { useEffect, useState } from "react";
import { getSales, updateStatus } from "../services/salesService";

export function useSales({ userId, status } = {}) {
  const [sales, setSales]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      try {
        const data = await getSales({ userId, status });
        if (active) setSales(data);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => { active = false; };
  }, [userId, status]);

  // Cambia el estado de una orden: PENDING → PAID → SHIPPED
  const changeStatus = async (saleId, newStatus) => {
    await updateStatus(saleId, newStatus);
    setSales((prev) =>
      prev.map((s) => (s.id === saleId ? { ...s, status: newStatus } : s))
    );
  };

  return { sales, loading, error, changeStatus };
}
