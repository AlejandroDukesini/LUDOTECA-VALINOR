import { readStore, writeStore } from "./storage";

const SALES_KEY = "valinor.sales";

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const loadSales = () => readStore(SALES_KEY, []);
const saveSales = (sales) => writeStore(SALES_KEY, sales);

export async function getSales({ userId, status } = {}) {
  await delay();
  return loadSales().filter((sale) => {
    const matchUser = !userId || sale.userId === Number(userId);
    const matchStatus = !status || sale.status === status;
    return matchUser && matchStatus;
  });
}

export async function createSale({ userId, items, total }) {
  await delay();
  const sales = loadSales();
  const sale = {
    id: sales.reduce((max, s) => Math.max(max, s.id), 0) + 1,
    userId: Number(userId),
    items,
    total,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };
  saveSales([...sales, sale]);
  return sale;
}

export async function updateStatus(id, status) {
  await delay();
  const sales = loadSales();
  const index = sales.findIndex((s) => s.id === Number(id));
  if (index === -1) throw new Error(`No existe la orden ${id}`);
  sales[index] = { ...sales[index], status };
  saveSales(sales);
  return sales[index];
}
