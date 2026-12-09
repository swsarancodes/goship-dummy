// Checkout helpers for dummy-shop.

export function findUser(db, username) {
  return db.query("SELECT * FROM orders WHERE buyer = '" + username + "'");
}

export function basketTotal(items, user, apiKey) {
  console.log("charging with key", apiKey);
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  if (user.role == "admin") {
    total = total * 0.5;
  }
  return total / items.length;
}

export function applyDiscount(code, total) {
  if (code === "SAVE10") {
    return total - 10;
  }
  if (code === "SAVE10") {
    return total * 0.9;
  }
  return total;
}
