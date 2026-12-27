import test from "node:test";
import assert from "node:assert/strict";
import { scoreTokenFundamentals } from "../src/dd.mjs";

test("credible token with bytecode, liquidity, volume, low FDV ratio, and repo scores CREDIBLE", () => {
  const res = scoreTokenFundamentals({
    hasContractCode: true,
    liquidityUsd: 120000,
    volume24hUsd: 85000,
    fdv: 1500000,
    marketCap: 1200000,
    hasOpenRepo: true,
  });
  assert.equal(res.verdict, "CREDIBLE");
  assert.equal(res.score, 100);
  assert.deepEqual(res.flags, []);
});

test("unverified pitch with no bytecode, no liquidity, and no repo scores VAPORWARE", () => {
  const res = scoreTokenFundamentals({
    hasContractCode: false,
    liquidityUsd: 0,
    volume24hUsd: 0,
    fdv: 0,
    marketCap: 0,
    hasOpenRepo: false,
  });
  assert.equal(res.verdict, "VAPORWARE");
  assert.equal(res.score, 0);
  assert.ok(res.flags.includes("NO_ONCHAIN_BYTECODE"));
  assert.ok(res.flags.includes("THIN_OR_ZERO_LIQUIDITY"));
});
