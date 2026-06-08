import { useEffect, useState } from "react";
import { getUser, patchUser } from "../api/usersApi";

export function useUser(id) {
  const [user, setUser]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getUser(id)
      .then(({ data }) => setUser(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  // Actualizar dirección u otros campos parcialmente
  const update = async (fields) => {
    const { data } = await patchUser(id, fields);
    setUser(data);
  };

  return { user, loading, error, update };
}