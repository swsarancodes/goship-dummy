import { test } from "node:test";
import assert from "node:assert/strict";
import { add, sumPrices } from "../src/calc.js";

test("add", () => assert.equal(add(2, 3), 5));

test("sumPrices", () =>
  assert.equal(sumPrices([{ price: 10, qty: 2 }, { price: 5, qty: 1 }]), 25));
