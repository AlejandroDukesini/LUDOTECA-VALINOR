import { readStore, writeStore, clearStore } from "./storage";

const USERS_KEY = "valinor.users";
const SESSION_KEY = "valinor.session";

// Cuentas de demostración para poder entrar sin backend.
const seedUsers = [
  {
    id: 1,
    username: "admin",
    email: "admin@valinor.com",
    password: "admin123",
    role: "ADMIN",
    address: "Cartago, Valle del Cauca",
  },
  {
    id: 2,
    username: "cliente",
    email: "cliente@valinor.com",
    password: "cliente123",
    role: "CUSTOMER",
    address: "",
  },
];

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const loadUsers = () => readStore(USERS_KEY, seedUsers);
const saveUsers = (users) => writeStore(USERS_KEY, users);

// La contraseña nunca sale del servicio.
const publicUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role,
  address: user.address,
});

export async function authenticate({ email, password }) {
  await delay();
  const user = loadUsers().find(
    (u) => u.email === email && u.password === password
  );
  if (!user) throw new Error("Credenciales inválidas");
  return publicUser(user);
}

export async function registerUser({ username, email, password, role }) {
  await delay();
  const users = loadUsers();
  if (users.some((u) => u.email === email || u.username === username)) {
    throw new Error("El correo o usuario ya existe");
  }
  const user = {
    id: users.reduce((max, u) => Math.max(max, u.id), 0) + 1,
    username,
    email,
    password,
    role: role || "CUSTOMER",
    address: "",
  };
  saveUsers([...users, user]);
  return publicUser(user);
}

export async function getUser(id) {
  await delay();
  const user = loadUsers().find((u) => u.id === Number(id));
  if (!user) throw new Error(`No existe el usuario ${id}`);
  return publicUser(user);
}

export async function patchUser(id, fields) {
  await delay();
  const users = loadUsers();
  const index = users.findIndex((u) => u.id === Number(id));
  if (index === -1) throw new Error(`No existe el usuario ${id}`);

  users[index] = { ...users[index], ...fields, id: Number(id) };
  saveUsers(users);

  const updated = publicUser(users[index]);
  // La sesión guarda una copia del usuario: hay que refrescarla.
  if (readSession()?.id === updated.id) saveSession(updated);
  return updated;
}

export const readSession = () => readStore(SESSION_KEY, null);
export const saveSession = (user) => writeStore(SESSION_KEY, user);
export const clearSession = () => clearStore(SESSION_KEY);
