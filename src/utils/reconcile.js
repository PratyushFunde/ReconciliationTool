// export const reconcile = (platform, bank) => {
    
//   const bankMap = new Map();
//   const usedBankRefs = new Set();

//   // Build bank map
//   bank.forEach((b) => {
//     if (!bankMap.has(b.referenceId)) {
//       bankMap.set(b.referenceId, []);
//     }
//     bankMap.get(b.referenceId).push(b);
//   });

//   const results = [];

//   // 🔹 Platform → Bank matching
//   platform.forEach((p) => {
//     const matches = bankMap.get(p.id);

//     // ❌ Missing in bank
//     if (!matches) {
//       results.push({
//         id: p.id,
//         platformAmount: p.amount,
//         bankAmount: null,
//         difference: null,
//         status: "MISSING_IN_BANK",
//         type: p.type,
//         createdAt: p.createdAt
//       });
//       return;
//     }

//     // mark as used
//     usedBankRefs.add(p.id);

//     // 🔁 Duplicate in bank
//     if (matches.length > 1) {
//       results.push({
//         id: p.id,
//         platformAmount: p.amount,
//         bankAmount: matches[0].amount,
//         difference: null,
//         status: "DUPLICATE",
//         duplicateCount: matches.length,
//         type: p.type,
//         createdAt: p.createdAt
//       });
//       return;
//     }

//     const b = matches[0];

//     // keep precision for rounding detection
//     const rawDiff = p.amount - b.amount;
//     const diff = Number(rawDiff.toFixed(3));
//     const absDiff = Math.abs(diff);

//     // 🟡 Rounding difference (<= 0.01)
//     if (absDiff > 0 && absDiff <= 0.01) {
//       results.push({
//         id: p.id,
//         platformAmount: p.amount,
//         bankAmount: b.amount,
//         difference: diff,
//         status: "ROUNDING_DIFFERENCE",
//         type: p.type,
//         createdAt: p.createdAt
//       });
//       return;
//     }

//     // 🔴 Actual mismatch (> 0.01)
//     if (absDiff > 0.01) {
//       results.push({
//         id: p.id,
//         platformAmount: p.amount,
//         bankAmount: b.amount,
//         difference: diff,
//         status: "AMOUNT_MISMATCH",
//         type: p.type,
//         createdAt: p.createdAt
//       });
//       return;
//     }

//     // ✅ Perfect match
//     results.push({
//       id: p.id,
//       platformAmount: p.amount,
//       bankAmount: b.amount,
//       difference: 0,
//       status: "MATCHED",
//       type: p.type,
//       createdAt: p.createdAt
//     });
//   });

//   // 🔹 Extra in bank (not in platform)
//   bank.forEach((b) => {
//     if (!usedBankRefs.has(b.referenceId)) {
//       results.push({
//         id: b.referenceId,
//         platformAmount: null,
//         bankAmount: b.amount,
//         difference: null,
//         status: "EXTRA_IN_BANK",
//         type: "bank_only",
//         createdAt: b.settlementDate
//       });
//     }
//   });

//   return results;
// };

// utils/reconcile.js
export const reconcile = (platform, bank) => {
  const bankMap = new Map();
  const usedBankRefs = new Set();
  const platformMap = new Map();

  const now = new Date();

  const toCents = (val) => Math.round(val * 100);

  // Build maps
  platform.forEach((p) => {
    platformMap.set(p.id, p);
  });

  bank.forEach((b) => {
    if (!bankMap.has(b.referenceId)) {
      bankMap.set(b.referenceId, []);
    }
    bankMap.get(b.referenceId).push(b);
  });

  const results = [];

  // 🔹 Platform → Bank reconciliation
  platform.forEach((p) => {
    const matches = bankMap.get(p.id);

    // 🕒 Pending settlement (T+2 days)
    const txnDate = new Date(p.createdAt);
    const ageInDays = (now - txnDate) / (1000 * 60 * 60 * 24);

    if (!matches && ageInDays <= 2) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: null,
        difference: null,
        status: "PENDING_SETTLEMENT",
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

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

    usedBankRefs.add(p.id);

    // 🔁 Partial settlement / duplicate handling
    // if (matches.length > 1) {
    //   const totalBankAmount = matches.reduce((sum, m) => sum + m.amount, 0);
    //   const diff = toCents(p.amount) - toCents(totalBankAmount);

    //   if (Math.abs(diff) <= 1) {
    //     results.push({
    //       id: p.id,
    //       platformAmount: p.amount,
    //       bankAmount: totalBankAmount,
    //       difference: diff / 100,
    //       status: "PARTIAL_SETTLEMENT",
    //       type: p.type,
    //       createdAt: p.createdAt
    //     });
    //   } else {
    //     results.push({
    //       id: p.id,
    //       platformAmount: p.amount,
    //       bankAmount: totalBankAmount,
    //       difference: diff / 100,
    //       status: "PARTIAL_MISMATCH",
    //       type: p.type,
    //       createdAt: p.createdAt
    //     });
    //   }
    //   return;
    // }
if (matches.length > 1) {
  matches.forEach((m, idx) => {
    results.push({
      id: `${p.id}_dup_${idx}`,
      platformAmount: p.amount,
      bankAmount: m.amount,
      difference: p.amount - m.amount,
      status: "DUPLICATE",
      type: p.type,
      createdAt: p.createdAt
    });
  });
  return;
}
    const b = matches[0];

    // 🕒 Next month settlement
    const txnMonth = new Date(p.createdAt).getMonth();
    const settleMonth = new Date(b.settlementDate).getMonth();

    if (txnMonth !== settleMonth) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: b.amount,
        difference: 0,
        status: "SETTLED_NEXT_MONTH",
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

    // 💸 Refund validation
    if (p.type === "refund") {
      if (!p.originalTxnId || !platformMap.has(p.originalTxnId)) {
        results.push({
          id: p.id,
          platformAmount: p.amount,
          bankAmount: b.amount,
          difference: 0,
          status: "INVALID_REFUND",
          type: p.type,
          createdAt: p.createdAt
        });
        return;
      }
    }

    // 💰 Difference calculation (safe)
    const diffCents = toCents(p.amount) - toCents(b.amount);
    const absDiff = Math.abs(diffCents);

    // 🟡 Rounding difference
    if (absDiff > 0 && absDiff <= 1) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: b.amount,
        difference: diffCents / 100,
        status: "ROUNDING_DIFFERENCE",
        type: p.type,
        createdAt: p.createdAt
      });
      return;
    }

    // 🔴 Actual mismatch
    if (absDiff > 1) {
      results.push({
        id: p.id,
        platformAmount: p.amount,
        bankAmount: b.amount,
        difference: diffCents / 100,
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

  // 🔹 Extra in bank
  bank.forEach((b) => {
    if (!usedBankRefs.has(b.referenceId)) {
      results.push({
        id: b.referenceId,
        platformAmount: null,
        bankAmount: b.amount,
        difference: null,
        status: b.amount < 0 ? "BANK_FEE" : "EXTRA_IN_BANK",
        type: "bank_only",
        createdAt: b.settlementDate
      });
    }
  });

  return results;
};