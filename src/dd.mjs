import { readFileSync } from "fs";

export function scoreTokenFundamentals({
  hasContractCode = false,
  liquidityUsd = 0,
  volume24hUsd = 0,
  fdv = 0,
  marketCap = 0,
  hasOpenRepo = false,
}) {
  const flags = [];
  let score = 0;

  if (hasContractCode) {
    score += 25;
  } else {
    flags.push("NO_ONCHAIN_BYTECODE");
  }

  if (liquidityUsd >= 50000) {
    score += 25;
  } else if (liquidityUsd >= 10000) {
    score += 10;
  } else {
    flags.push("THIN_OR_ZERO_LIQUIDITY");
  }

  if (volume24hUsd >= 10000) {
    score += 20;
  } else {
    flags.push("LOW_24H_VOLUME");
  }

  if (marketCap > 0 && fdv > 0) {
    const ratio = fdv / marketCap;
    if (ratio <= 2.5) {
      score += 15;
    } else {
      flags.push(`HIGH_FDV_DILUTION_${ratio.toFixed(1)}x`);
    }
  } else {
    flags.push("MISSING_MCAP_OR_FDV");
  }

  if (hasOpenRepo) {
    score += 15;
  } else {
    flags.push("NO_VERIFIABLE_REPO");
  }

  const verdict = score >= 65 ? "CREDIBLE" : score >= 40 ? "SPECULATIVE" : "VAPORWARE";
  return { score, verdict, flags };
}
