export function add(a, b) {
  return a + b;
}

export function sumPrices(items) {
  return items.reduce((total, item) => total + item.price * item.qty, 0);
}
