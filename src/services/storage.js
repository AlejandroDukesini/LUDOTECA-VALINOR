// localStorage puede lanzar en modo privado o con la cuota llena; el front debe
// seguir funcionando aunque no pueda persistir.
export function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStore(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* sesión sólo en memoria */
  }
}

export function clearStore(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* nada que limpiar */
  }
}
