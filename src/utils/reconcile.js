export const reconcile = (platform, bank) => {
  const bankMap = new Map();
  const usedBankRefs = new Set();

  // Build bank map
  bank.forEach((b) => {
    if (!bankMap.has(b.referenceId)) {
      bankMap.set(b.referenceId, []);
    }
    bankMap.get(b.referenceId).push(b);
  });

  const results = [];

  // 🔹 Platform → Bank matching
  platform.forEach((p) => {
    const matches = bankMap.get(p.id);

    // ❌ Missing in bank
    if (!matches) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: null,
        difference: null,
        status: "MISSING_IN_BANK",
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

    // mark as used
    usedBankRefs.add(p.id);

    // 🔁 Duplicate in bank
    if (matches.length > 1) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: matches[0].amount,
        difference: null,
        status: "DUPLICATE",
        duplicateCount: matches.length,
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

    const b = matches[0];

    // keep precision for rounding detection
    const rawDiff = p.amount - b.amount;
    const diff = Number(rawDiff.toFixed(3));
    const absDiff = Math.abs(diff);

    // 🟡 Rounding difference (<= 0.01)
    if (absDiff > 0 && absDiff <= 0.01) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: b.amount,
        difference: diff,
        status: "ROUNDING_DIFFERENCE",
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

    // 🔴 Actual mismatch (> 0.01)
    if (absDiff > 0.01) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: b.amount,
        difference: diff,
        status: "AMOUNT_MISMATCH",
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

    // ✅ Perfect match
    results.push({
      id: p.id,
      platformAmount: p.amount,
      bankAmount: b.amount,
      difference: 0,
      status: "MATCHED",
      type: p.type,
      createdAt: p.createdAt
    });
  });

  // 🔹 Extra in bank (not in platform)
  bank.forEach((b) => {
    if (!usedBankRefs.has(b.referenceId)) {
      results.push({
        id: b.referenceId,
        platformAmount: null,
        bankAmount: b.amount,
        difference: null,
        status: "EXTRA_IN_BANK",
        type: "bank_only",
        createdAt: b.settlementDate
      });
    }
  });

  return results;
};