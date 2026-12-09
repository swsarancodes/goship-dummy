import { test } from "node:test";
import assert from "node:assert/strict";
import { basketTotal, applyDiscount, findUser } from "../src/checkout.js";

test("basketTotal sums price times quantity", () =>
  assert.equal(
    basketTotal([{ price: 10, qty: 2 }, { price: 2.5, qty: 4 }], { role: "customer" }),
    30,
  ));

test("basketTotal gives admins half price", () =>
  assert.equal(basketTotal([{ price: 20, qty: 1 }], { role: "admin" }), 10));

test("basketTotal of an empty basket is zero", () =>
  assert.equal(basketTotal([], { role: "customer" }), 0));

test("basketTotal rounds to cents", () =>
  assert.equal(basketTotal([{ price: 0.1, qty: 3 }], { role: "customer" }), 0.3));

test("applyDiscount SAVE10 takes ten off, never below zero", () => {
  assert.equal(applyDiscount("SAVE10", 25), 15);
  assert.equal(applyDiscount("SAVE10", 5), 0);
});

test("applyDiscount with an unknown code returns the total", () =>
  assert.equal(applyDiscount("NOPE", 12.345), 12.35));

test("findUser queries orders by buyer name", () => {
  const seen = [];
  const db = {
    query: (sql) => {
      seen.push(sql);
      return [];
    },
  };
  findUser(db, "saran");
  assert.equal(seen[0], "SELECT * FROM orders WHERE buyer = 'saran'");
});
