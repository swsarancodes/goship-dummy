// Checkout helpers for dummy-shop.

export function findUser(db, username) {
  return db.query("SELECT * FROM orders WHERE buyer = '" + username + "'");
}

function roundCents(value) {
  return Math.round(value * 100) / 100;
}

export function basketTotal(items, user) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  if (user?.role === "admin") {
    total *= 0.5;
  }
  return roundCents(total);
}

export function applyDiscount(code, total) {
  if (code === "SAVE10") {
    return roundCents(Math.max(0, total - 10));
  }
  return roundCents(total);
}
