import { mockProducts } from "../data/mockProducts";

// Catálogo en memoria: las altas y bajas del panel admin duran lo que dure la
// pestaña abierta y se reinician al recargar.
let products = mockProducts.map((product) => ({ ...product }));
let nextId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts({ name, category } = {}) {
  await delay();
  return products
    .filter((product) => {
      const matchName =
        !name || product.name.toLowerCase().includes(name.toLowerCase());
      const matchCategory = !category || product.category === category;
      return matchName && matchCategory;
    })
    .map((product) => ({ ...product }));
}

export async function getProduct(id) {
  await delay();
  const product = products.find((p) => p.id === Number(id));
  if (!product) throw new Error(`No existe el producto ${id}`);
  return { ...product };
}

export async function createProduct(data) {
  await delay();
  const product = { ...data, id: nextId++ };
  products.push(product);
  return { ...product };
}

export async function updateProduct(id, data) {
  await delay();
  const index = products.findIndex((p) => p.id === Number(id));
  if (index === -1) throw new Error(`No existe el producto ${id}`);
  products[index] = { ...products[index], ...data, id: Number(id) };
  return { ...products[index] };
}

export async function deleteProduct(id) {
  await delay();
  products = products.filter((p) => p.id !== Number(id));
}
