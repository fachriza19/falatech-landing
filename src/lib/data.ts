export const rp = (n: number) => "Rp " + n.toLocaleString("id-ID");
export function costs(purchase: number, extra: number, price: number) {
  const total = purchase + extra,
    profit = price - total;
  return { total, profit, margin: price ? (profit / price) * 100 : 0 };
}
export function invoice(
  price: number,
  fee: number,
  shipping: number,
  deposit: number,
  final = 0,
) {
  const total = price + fee + shipping,
    paid = Math.min(total, deposit + final);
  return { total, paid, balance: total - paid };
}
export const animals = [
  [87, "Limousin", 385, 21500000, 1500000, 27500000, 0],
  [86, "Simmental", 412, 24500000, 1100000, 28000000, 1],
  [85, "Bali", 265, 14800000, 900000, 19000000, 2],
  [84, "Brahman", 325, 18000000, 1200000, 23500000, 0],
  [83, "Madura", 240, 12500000, 800000, 15500000, 2],
].map(([n, breed, weight, buy, add, sell, state]) => ({
  id: "IQ-2026-00" + n,
  tag: "IQ-00" + n,
  breed: String(breed),
  weight: +weight,
  buy: +buy,
  add: +add,
  sell: +sell,
  state: +state,
  ...costs(+buy, +add, +sell),
}));
export const bag = invoice(1200000, 200000, 50000, 500000);
export const orders = [
  "Nadia",
  "Ayu",
  "Rina",
  "Bayu",
  "Nina",
  "Dian",
  "Dita",
  "Citra",
  "Eka",
  "Rosa",
  "Budi",
  "Vina",
  "Sari",
  "Adam",
].map((name, i) => {
  const balance =
    [950, 800, 600, 500, 400, 750, 1200, 650, 550, 700, 750, 400, 0, 0][i] *
    1000;
  const state = [1, 4, 4, 4, 0, 2, 0, 1, 2, 0, 0, 1, 3, 5][i];
  const paid = state === 0 || state === 5 ? 0 : state === 3 ? 1450000 : 500000;
  return {
    name,
    state,
    balance,
    paid,
    amount: balance + paid,
    id: "INV-" + (234 - i),
  };
});
export const due = orders.reduce((a, v) => a + v.balance, 0);
