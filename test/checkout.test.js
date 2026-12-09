import { test } from "node:test";
import assert from "node:assert/strict";
import { applyDiscount } from "../src/checkout.js";

test("SAVE10 takes ten off", () => assert.equal(applyDiscount("SAVE10", 100), 90));
