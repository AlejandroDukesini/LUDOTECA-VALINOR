import { useEffect, useState } from "react";
import { getUser, patchUser } from "../services/userService";

export function useUser(id) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    const load = async () => {
      setLoading(true);
      try {
        const data = await getUser(id);
        if (active) setUser(data);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => { active = false; };
  }, [id]);

  // Actualizar dirección u otros campos parcialmente
  const update = async (fields) => {
    setUser(await patchUser(id, fields));
  };

  return { user, loading, error, update };
}
