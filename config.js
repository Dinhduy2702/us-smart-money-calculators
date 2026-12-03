/**
 * SmartMoney US - 2026 Tax & Wealth Calculators
 * SINGLE CONFIGURATION FILE FOR AFFILIATE OFFERS & ECOSYSTEM LINKS
 *
 * Huong dan cho Duy:
 * - Dan link Affiliate tai chinh My (HYSA, Brokerage, Tax Software, Mortgage) hoac link Kenh YT Finance (AGY 3) / Gumroad (AGY 5) vao ben trong dau "".
 * - Muc de trong "" se tu dong hien trang thai "Setup pending" (khong bao gio co nut chet).
 */
window.SMARTMONEY_CONFIG = {
  brand: {
    name: "SmartMoney US",
    subtitle: "2026 Tax & Wealth Calculators",
    taxYear: "2026",
    lastUpdated: "Nov 2026"
  },
  ecosystem: {
    debtFreePlanner: {
      label: "DebtFree US Payoff Planner",
      url: "https://dinhduy2702.github.io/us-debt-free-planner/"
    },
    soloTaxPlanner: {
      label: "SoloTax US (LLC vs. S-Corp)",
      url: "https://dinhduy2702.github.io/us-solotax-planner/"
    },
    propYieldAnalyzer: {
      label: "PropYield US (Rent vs. Buy & BRRRR)",
      url: "https://dinhduy2702.github.io/us-propyield-analyzer/"
    },
    retireSmartPlanner: {
      label: "RetireSmart US (FIRE & Roth Ladder)",
      url: "https://dinhduy2702.github.io/us-retiresmart-planner/"
    },
    youtubeFinance: {
      label: "Watch The Ledger on YouTube",
      url: "https://www.youtube.com/@TheLedgerCapital"
    },
    gumroadSheets: {
      label: "Get Wealth OS ($0 Lite / $19 Full)",
      url: "https://897833387907.gumroad.com/l/us-personal-finance-wealth-os-2026"
    },
    gumroadYtOs: {
      label: "US Money & 1099 Bundle ($29 · Save $14)",
      url: "https://897833387907.gumroad.com/l/us-money-1099-tax-bundle-2026"
    }
  },
  affiliates: [
    {
      id: "hysa",
      context: ["paycheck", "compound", "freelance"],
      badge: "Cash Reserve",
      title: "High-Yield Savings Accounts (FDIC Insured)",
      summary: "Keep your emergency fund and quarterly tax reserves earning competitive APY instead of sitting in a 0.01% checking account.",
      ctaLabel: "Compare Top HYSA Rates",
      checklistTitle: "2026 HYSA Selection Checklist",
      checklist: [
        "Target 4.25% to 5.00% APY with no teaser-rate expiration.",
        "Confirm FDIC or NCUA insurance up to $250,000 per depositor.",
        "Require $0 monthly maintenance fees and $0 minimum balance.",
        "Check for fast 1 to 2 business day ACH transfers to checking."
      ],
      url: "" // Dan link Affiliate HYSA (SoFi / Ally / Marcus / Wealthfront)
    },
    {
      id: "brokerage",
      context: ["compound", "paycheck"],
      badge: "Index Investing",
      title: "Commission-Free S&P 500 & IRA Brokerages",
      summary: "Automate monthly contributions into low-cost index ETFs and tax-advantaged Roth IRA accounts.",
      ctaLabel: "Compare Investing Platforms",
      checklistTitle: "Low-Cost Index ETF Checklist",
      checklist: [
        "Pick broad index ETFs with expense ratios under 0.05% (e.g., VOO, VTI, SPLG).",
        "Enable automated recurring buys every payday (dollar-cost averaging).",
        "Prioritize tax-free Roth IRA ($7,000/yr cap) before taxable brokerage.",
        "Verify $0 stock/ETF commissions and fractional share support."
      ],
      url: "" // Dan link Affiliate Brokerage (M1 / Webull / Fidelity / Robinhood)
    },
    {
      id: "tax-software",
      context: ["paycheck", "freelance"],
      badge: "Tax Filing",
      title: "2026 Federal & 50-State Online Tax Filing",
      summary: "File W-2 and 1099 freelance returns accurately with built-in deduction checks and quarterly estimate reminders.",
      ctaLabel: "Compare Tax Filing Tools",
      checklistTitle: "Avoid IRS 1040-ES Penalties Checklist",
      checklist: [
        "Use IRS Safe Harbor: pay 100% of prior year tax (110% if AGI > $150k).",
        "Pay quarterly estimates free via IRS Direct Pay (no card fees).",
        "Log home office, software, and 2026 IRS business mileage ($0.725/mi H1 Jan–Jun · $0.76/mi H2 Jul–Dec) monthly.",
        "Auto-move 25% to 30% of every 1099 invoice into a dedicated HYSA."
      ],
      url: "" // Dan link Affiliate Tax Software (TurboTax / FreeTaxUSA / H&R Block)
    },
    {
      id: "mortgage-lenders",
      context: ["mortgage", "auto"],
      badge: "Loan Rates",
      title: "Compare Today's 30-Year Mortgage & Auto APRs",
      summary: "Even a 0.50% lower interest rate on a $400,000 mortgage can save over $40,000 in lifetime interest.",
      ctaLabel: "Check Current Lender Rates",
      checklistTitle: "Rate-Shopping Playbook (2026)",
      checklist: [
        "Collect 3+ official Loan Estimates within 14 days (counts as 1 credit pull).",
        "Compare APR (includes origination fees), not just the headline interest rate.",
        "Confirm $0 prepayment penalty so extra principal payments stay free.",
        "Check local credit unions for auto loans (often 1% to 2% below dealer APR)."
      ],
      url: "" // Dan link Affiliate LendingTree / Bankrate / Credible
    }
  ]
};
