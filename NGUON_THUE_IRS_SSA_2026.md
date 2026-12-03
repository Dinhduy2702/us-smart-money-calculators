# Nguồn chính thức số liệu thuế năm 2026 cho SP03_US_FINANCE_TOOLS (kiểm chứng HTTP 200 ngày 27/11/2026)

## 1. IRS — Tax Year 2026 Standard Deduction & 7 Marginal Federal Tax Brackets
- **URL chính thức (HTTP 200):** `https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill`
- **Văn bản pháp lý kèm theo:** IRS News Release `IR-2025-103` & `Revenue Procedure 2025-32` (`https://www.irs.gov/pub/irs-drop/rp-25-32.pdf`)
- **Trích nguyên câu từ `irs.gov`:**
  - *"For tax year 2026, the standard deduction increases to $32,200 for married couples filing jointly."*
  - *"For single taxpayers and married individuals filing separately, the standard deduction rises to $16,100 for tax year 2026, and for heads of households, the standard deduction will be $24,150."*
  - *"For tax year 2026, the top tax rate remains 37% for individual single taxpayers with incomes greater than $640,600 ($768,700 for married couples filing jointly)."*
  - *"35% for incomes over $256,225 ($512,450 for married couples filing jointly); 32% for incomes over $201,775 ($403,550 for married couples filing jointly); 24% for incomes over $105,700 ($211,400 for married couples filing jointly); 22% for incomes over $50,400 ($100,800 for married couples filing jointly); 12% for incomes over $12,400 ($24,800 for married couples filing jointly)."*
  - *"Revenue Procedure 2025-32 PDF provides details about these annual adjustments."*

## 2. SSA — 2026 Social Security Contribution and Benefit Base (OASDI Wage Cap)
- **URL chính thức (HTTP 200):** `https://www.ssa.gov/oact/cola/cbb.html`
- **Giá trị năm 2026:** `$184,500` (thuế Social Security nhân viên `6.2%` tối đa `$11,439.00/năm`; Medicare `1.45%` không giới hạn trần + `0.9%` Additional Medicare trên `$200,000` Single / `$250,000` MFJ).

## 3. Đối chiếu công thức tay (ví dụ chuẩn $100,000 Single, 0% State Tax — Texas/Florida/Washington, 0% 401k/HSA)
- Taxable income 2026: `$100,000 - $16,100 = $83,900`
- Federal tax 2026:
  - 10% × `$12,400` = `$1,240.00`
  - 12% × `($50,400 - $12,400 = $38,000)` = `$4,560.00`
  - 22% × `($83,900 - $50,400 = $33,500)` = `$7,370.00`
  - **Tổng Federal:** `$13,170`
- FICA 2026: `7.65% × $100,000 = $7,650` (`$6,200` Social Security + `$1,450` Medicare)
- **Net Take-Home Pay 2026:** `$100,000 - $13,170 - $7,650 = $79,180/year` (`$3,045` biweekly across 26 paychecks).
