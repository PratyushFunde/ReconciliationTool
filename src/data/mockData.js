// Platform Transactions (25)
export const platformTransactions = [
    { id: "txn_001", amount: 100.0, type: "payment", createdAt: "2026-01-10" },
    { id: "txn_002", amount: 250.5, type: "payment", createdAt: "2026-01-11" },
    { id: "txn_003", amount: 75.25, type: "payment", createdAt: "2026-01-12" },
    { id: "txn_004", amount: 500.0, type: "payment", createdAt: "2026-01-13" },
    { id: "txn_005", amount: 120.99, type: "payment", createdAt: "2026-01-14" },
  
    { id: "txn_006", amount: 300.0, type: "payment", createdAt: "2026-01-15" },
    { id: "txn_007", amount: 450.0, type: "payment", createdAt: "2026-01-16" },
    { id: "txn_008", amount: 60.0, type: "payment", createdAt: "2026-01-17" },
  
    // Rounding edge cases
    { id: "txn_009", amount: 100.005, type: "payment", createdAt: "2026-01-18" },
    { id: "txn_010", amount: 200.005, type: "payment", createdAt: "2026-01-18" },
  
    // Intentional rounding-off mismatches (diff > 0.01 => AMOUNT_MISMATCH)
    { id: "txn_026", amount: 150.02, type: "payment", createdAt: "2026-01-18" },
    { id: "txn_027", amount: 250.55, type: "payment", createdAt: "2026-01-18" },
    { id: "txn_028", amount: 75.30, type: "payment", createdAt: "2026-01-18" },
    { id: "txn_029", amount: 999.90, type: "payment", createdAt: "2026-01-18" },

    { id: "txn_011", amount: 999.99, type: "payment", createdAt: "2026-01-19" },
    { id: "txn_012", amount: 50.0, type: "payment", createdAt: "2026-01-20" },
  
    // Next-month settlement
    { id: "txn_013", amount: 700.0, type: "payment", createdAt: "2026-01-31" },
  
    { id: "txn_014", amount: 80.0, type: "payment", createdAt: "2026-01-21" },
    { id: "txn_015", amount: 150.0, type: "payment", createdAt: "2026-01-22" },
  
    // Duplicate case
    { id: "txn_016", amount: 500.0, type: "payment", createdAt: "2026-01-23" },
  
    { id: "txn_017", amount: 20.0, type: "payment", createdAt: "2026-01-24" },
    { id: "txn_018", amount: 60.0, type: "payment", createdAt: "2026-01-25" },
  
    // Missing in bank
    { id: "txn_019", amount: 110.0, type: "payment", createdAt: "2026-01-26" },
  
    { id: "txn_020", amount: 90.0, type: "payment", createdAt: "2026-01-27" },
  
    // Refund with original
    { id: "txn_021", amount: 200.0, type: "payment", createdAt: "2026-01-28" },
    {
      id: "txn_022",
      amount: -200.0,
      type: "refund",
      createdAt: "2026-01-29",
      originalTxnId: "txn_021"
    },
  
    // Refund without original
    {
      id: "txn_023",
      amount: -150.0,
      type: "refund",
      createdAt: "2026-01-29"
    },
  
    { id: "txn_024", amount: 75.0, type: "payment", createdAt: "2026-01-30" },
    { id: "txn_025", amount: 180.0, type: "payment", createdAt: "2026-01-30" }
  ];
  
  // Bank Settlements
  export const bankSettlements = [
    { referenceId: "txn_001", amount: 100.0, settlementDate: "2026-01-11" },
    { referenceId: "txn_002", amount: 250.5, settlementDate: "2026-01-12" },
    { referenceId: "txn_003", amount: 75.25, settlementDate: "2026-01-13" },
    { referenceId: "txn_004", amount: 500.0, settlementDate: "2026-01-14" },
    { referenceId: "txn_005", amount: 120.99, settlementDate: "2026-01-15" },
  
    { referenceId: "txn_006", amount: 300.0, settlementDate: "2026-01-16" },
    { referenceId: "txn_007", amount: 450.0, settlementDate: "2026-01-17" },
    { referenceId: "txn_008", amount: 60.0, settlementDate: "2026-01-18" },
  
    // Rounding differences
    { referenceId: "txn_009", amount: 100.0, settlementDate: "2026-01-19" },
    { referenceId: "txn_010", amount: 200.0, settlementDate: "2026-01-19" },
  
    // Intentional rounding-off mismatches (diff > 0.01 => AMOUNT_MISMATCH)
    { referenceId: "txn_026", amount: 150.0, settlementDate: "2026-01-19" },
    { referenceId: "txn_027", amount: 250.5, settlementDate: "2026-01-19" },
    { referenceId: "txn_028", amount: 75.25, settlementDate: "2026-01-19" },
    { referenceId: "txn_029", amount: 999.99, settlementDate: "2026-01-19" },

    { referenceId: "txn_011", amount: 999.99, settlementDate: "2026-01-20" },
    { referenceId: "txn_012", amount: 50.0, settlementDate: "2026-01-21" },
  
    // Next month settlement
    { referenceId: "txn_013", amount: 700.0, settlementDate: "2026-02-01" },
  
    { referenceId: "txn_014", amount: 80.0, settlementDate: "2026-01-22" },
    { referenceId: "txn_015", amount: 150.0, settlementDate: "2026-01-23" },
  
    // Duplicate
    { referenceId: "txn_016", amount: 500.0, settlementDate: "2026-01-24" },
    { referenceId: "txn_016", amount: 500.0, settlementDate: "2026-01-24" },
  
    { referenceId: "txn_017", amount: 20.0, settlementDate: "2026-01-25" },
    { referenceId: "txn_018", amount: 60.0, settlementDate: "2026-01-26" },
  
    // txn_019 missing
  
    { referenceId: "txn_020", amount: 90.0, settlementDate: "2026-01-28" },
  
    // Refund pair
    { referenceId: "txn_021", amount: 200.0, settlementDate: "2026-01-29" },
    { referenceId: "txn_022", amount: -200.0, settlementDate: "2026-01-30" },
  
    // Extra bank entry
    { referenceId: "txn_999", amount: 300.0, settlementDate: "2026-01-30" },
  
    { referenceId: "txn_024", amount: 75.0, settlementDate: "2026-01-31" },
    { referenceId: "txn_025", amount: 180.0, settlementDate: "2026-01-31" }
  ];