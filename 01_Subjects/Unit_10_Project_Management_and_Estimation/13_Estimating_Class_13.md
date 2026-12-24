# Estimating, Costing & Valuation – Class 13 (Valuation – Part 3: Annuity, Methods of Valuation, Depreciation)

_Last Updated: 2026-12-24_ · [Unit 10](README.md) · [🏠 Home](../../README.md)

**Class:** 2026-12-22 · Er. S. Sathish, VGO IAS Academy · [Class link](https://youtube.com/live/dQNbueD_tyg?feature=share)
**Source:** class PDF "ESTIMATION CLASS 13" (30 pages, read in full on 2026-12-22; the PDF itself is private and not committed)
**Class PDF:** [Part 1 (pages 1–7)](https://drive.google.com/file/d/1Z1W_DjfQm_WJIgZ9_D9_mPPJH3ZrSWLs/view) · [Part 2 (pages 8–30)](https://drive.google.com/file/d/1_irMmLrBdqbrrDc99Wt9sQHMopVuLVH3/view) (my private Google Drive, opens only with my account)
**Syllabus topics:** 10.15 Building valuation (sinking fund instalment, annuity and its types, methods of valuation, rental and cost method steps, solved problems, depreciation and its methods)
**Status:** Currently Learning (attendance ≠ understanding; active recall pending)
**Previous:** [Class 12 – value terms](12_Estimating_Class_12.md) · **Next:** [Class 14 – depreciation problems, mortgage, lease, easement, question papers](14_Estimating_Class_14.md)
**Related:** [Formulas F10.41–F10.49](../../02_Formula_Book/Subject_Wise/Unit_10_Project_Management_and_Estimation.md#1015-valuation-classes-13-and-14) · [Important values](../../03_Important_Values/Unit_10_Estimation_Values.md) · [PYQs](../../11_PYQ_Collection/Unit_10_Estimation.md#classes-13-and-14-valuation-methods-depreciation-question-paper-discussion)

---

## 0. Big picture

Building-ku vayasu aaga aaga value kuraiyum = **depreciation**. Life mudinja piragu pudhusu kattanum, adhukku munnadiye konjam konjama savings = **sinking fund**. Andha yearly savings amount = **annual instalment / annuity**. Building ippo evvalavu worth nu kandupidikkara vazhi = **methods of valuation**.

```
Original cost C ──(life n years)──► Salvage value S  (≈ 10% of C)
        │
        └─ loss = C − S = total depreciation = sinking fund needed
                         │
                         └─ save every year:  I = (C − S)·i / [(1+i)ⁿ − 1]
```

## 1. Sinking fund recap

- Fund **gradually accumulated** by periodic (annual) deposits for **replacement or reconstruction** at the end of useful life.
- **Sinking fund = Original cost − Salvage value**; salvage = 10% of original cost if not given.

**Board example ✔:** O.C ₹1,00,000, n = 20 years → S.V = 10% = ₹10,000 → depreciation = ₹90,000. In the 21st year, replacement needs ₹90,000 (+ ₹10,000 salvage in hand) → **sinking fund = ₹90,000**.

## 2. Annuity ⭐

- Series of **regular annual periodic payments** for **repayment of the capital amount** invested by a party.
- Simple words: fixed sum paid or received at **equal intervals** for a certain number of years. Examples: pension, house rent, loan instalment.
- Paid at the **end** or at the **beginning** of the year.
- Teacher heading: **Annuity = Annual instalment = Annual sinking fund** (same formula used for the numericals).

> Story: ₹10,00,000 kadan, 10 years la every year ₹1,00,000 thiruppi kattareenga (interest illama paatha). Andha yearly ₹1,00,000 thaan annuity.

### Types of annuity

| Type | When paid | Key word |
|---|---|---|
| **Annuity certain** (slide also says *annuity immediate*) | For a **definite** number of years, generally at the **end** of each period | definite number, end (✱TNPSC, SSC, RRB) |
| **Annuity due** | At the **beginning** of each period, definite number of periods | beginning |
| **Deferred annuity** | Begins at **some future date**, after a number of years | later |
| **Perpetual annuity** | Continues for **indefinite** periods | forever |

> **Memory:** **D**ue = **D**ay one (beginning). **D**eferred = **D**elayed. **P**erpetual = **P**ermanent. Certain = certain number of years.

## 3. Annual instalment formula ⭐⭐ (✱TNPSC)

**I = S·i / [(1 + i)ⁿ − 1]** · **Sinking fund coefficient I_c = i / [(1 + i)ⁿ − 1]** → I = S × I_c

S = sinking fund (C − salvage), ₹ · i = compound rate of interest in **decimal** · n = life in years.

### Derivation

Deposit I at the end of every year; each deposit earns compound interest until year n:

1. Last deposit earns nothing: I. The one before: I(1+i). First deposit: I(1+i)ⁿ⁻¹.
2. Total S = I [1 + (1+i) + (1+i)² + … + (1+i)ⁿ⁻¹]. Idhu geometric series, common ratio (1+i).
3. Sum = [(1+i)ⁿ − 1] / [(1+i) − 1] = [(1+i)ⁿ − 1] / i.
4. S = I [(1+i)ⁿ − 1] / i → **I = S·i / [(1+i)ⁿ − 1]** ✔

### Board problem ✔

Machine original cost ₹50,000, life 10 years, compound interest 8%, assume other data. Annual instalment?

1. Salvage (assumed 10%) = ₹5,000
2. S = 50,000 − 5,000 = **₹45,000**
3. (1.08)¹⁰ = 2.1589 → denominator = 1.1589
4. I = 45,000 × 0.08 / 1.1589 = 3,600 / 1.1589 = **₹3,106.33 per year** ✔

**Sense check:** interest illana 45,000 / 10 = ₹4,500 per year venum. Interest help pannudhu, so instalment kammi. Answer 4,500-ku mela vandha thappu.

## 4. Methods of valuation of buildings ⭐ (slide 30)

| # | Method | Idea | Use when |
|---|---|---|---|
| 1 | **Rental method** | Net rent × Y.P. | Rent is known |
| 2 | **Land and building (cost) method** | Land value + **depreciated** building value | No rent evidence |
| 3 | **Profit based method** | Net **profit** × Y.P. | Hotels, cinemas, theatres |
| 4 | **Development method** | Sale value − cost − profit | Undeveloped plot / land to be developed |
| 5 | **Direct comparison** | Recent sales of similar properties | Good sales data nearby |

The typed notes page adds the **depreciation method of valuation** (section 5). [Class 11](11_Estimating_Class_11.md) explains rental, development and profit methods in detail.

> ⚠️ **Trap:** *straight line, constant percentage, sinking fund, quantity survey* are methods of **depreciation**, not methods of **valuation**. Class 14 paper question asks exactly this.

### Steps (slide 31)

**Rental:** gross annual rent → deduct outgoings = net income → choose i, Y.P. = 100/i → capital value = N.I × Y.P.

**Cost:** land at market rate → building at **present** rates less depreciation → add both.

**Typical interest rates (slide, textbook values):** residential **4–6%**, commercial **6–8%**, industrial **8–10%**. Lower risk → lower rate → higher Y.P. → **higher value**.

## 5. Depreciation method of valuation

1. Divide the building into **four parts: walls, roofs, floors, doors and windows**.
2. Work out the cost of each part at **present day rates** by detailed measurement.
3. Reduce each part for depreciation (each part ages differently).
4. **Add** the present value of land, water supply, electric and sanitary fittings → total valuation.

> **Memory:** "**W-R-F-D**": Wall, Roof, Floor, Door/window.

## 6. Definitions repeated in this class

- **Market value:** amount obtainable at **any particular time** from the open market; changes with demand and supply, industry, fashion, transport, cost of materials and labour.
- **Book value:** original cost − depreciation; reduces year by year; **at the end of the utility period, book value = scrap value** (this line is a paper question in Class 14).
- **Capital cost:** total cost of construction **including land**; original cost, does **not** change.

## 7. Depreciation ⭐

- **Gradual exhaustion / decrease of the usefulness of a property.** Loss in value due to structural deterioration, wear and tear, decay and obsolescence.
- **Land does not depreciate, only the building does** (✱TNPSC, boxed by teacher).

| Cause | Examples |
|---|---|
| **Physical** | wear, weather, termite, poor maintenance |
| **Functional** | obsolescence, change of fashion, law |
| **Economic** | fall in rent, change in locality, over-supply |

**Why calculate?** Present value of building · fund for replacement · correct rent and valuation.

## 8. Methods of calculating depreciation ⭐⭐

| Method | Idea | Formula |
|---|---|---|
| **1. Straight line** ✱TNPSC | **Equal** loss every year | D = (C − S)/n |
| **2. Constant percentage** (declining balance) ✱SSC, RRB, TNPSC | Fixed **%** of the **balance** (book value at start of year) | p = 1 − (S/C)^(1/n) |
| **3. Sinking fund** | Fund grows with compound interest to replace the asset | I = (C − S)·i / [(1+i)ⁿ − 1] |
| **4. Quantity survey** | Each part valued at its own condition | item-wise assessment |
| **5. Sum of years' digits** | Higher loss in early years | rate = remaining life / sum of digits |

### 8a. Straight line (board)

- Depreciation value = O.C − S.V
- Annual depreciation = (O.C − S.V) / n
- Depreciation after t years = annual depreciation × t
- **Depreciated value (present value) after t years = O.C − depreciation after t years**

**Board problem (dates written by teacher: Aug-10-2019, May-20-2018; not verified) ✔:** machine ₹50,000, life 10 years, salvage ₹10,000. Depreciated cost after 5 years by straight line?

(50,000 − 10,000)/10 = ₹4,000/yr → × 5 = ₹20,000 → 50,000 − 20,000 = **₹30,000** (option c).

> ⚠️ **Read the word:** **depreciation** after 5 years = ₹20,000 (value lost). **Depreciated** value after 5 years = ₹30,000 (value left). Option (a) 20,000 is the trap.

### 8b. Constant percentage (board)

**D = [1 − (S/C)^(1/n)] × 100 %**

**Derivation:** every year value × (1 − p). After n years C(1 − p)ⁿ = S → 1 − p = (S/C)^(1/n) → **p = 1 − (S/C)^(1/n)**. After t years: **book value = C(1 − p)ᵗ**.

> ⚠️ **Correction to the board:** the board writes "D = total depreciation value". The formula actually gives the **annual rate of depreciation (%)**, not a rupee total. The typed slide 22 uses p for the same formula, and standard notes also call it the annual depreciation rate.

> ⚠️ **This method cannot work with S = 0** (rate becomes 100%). So a scrap value is always needed.

### 8c. Same machine, four methods (my worked comparison, not from the class)

C = ₹50,000, S = ₹5,000, n = 10 years, i = 8%. Value left after **5 years**:

| Method | Working | Value after 5 yrs |
|---|---|---|
| Sinking fund | Fund after 5 yrs = 3,106.33 × [(1.08)⁵ − 1]/0.08 = 18,224 | **₹31,776** |
| Straight line | 4,500 × 5 = 22,500 | **₹27,500** |
| Sum of digits | 45,000 × (10+9+8+7+6)/55 = 32,727 | **₹17,273** |
| Constant % | p = 1 − (0.1)^(0.1) = 20.57% → 50,000 × (0.7943)⁵ | **₹15,811** |

```
Value left:   slow loss early ───────────────► fast loss early
              Sinking fund > Straight line > Sum of digits > Constant %
All four start at ₹50,000 and end at ₹5,000. Only the path is different.
```

**Practical use:** new car showroom vittu veliya vandha udane value vegama kuraiyum → constant % suits. Building slow-a, steady-a → straight line enough.

## 9. Solved problems on the slides ✔ (all re-checked)

**P1. Net income and capital value.** Rent ₹5,000/month; tax 9,000, repairs 5,000, insurance 1,000, management 3,000 per year; i = 6%.
G.I = 60,000 → outgoings 18,000 → N.I = 42,000 → C.V = 42,000 × 100/6 = **₹7,00,000**. (Use 100/6 directly; 16.67 gives 7,00,140.)

**P2.** N.I ₹24,000, i = 5% → 24,000 × 20 = **₹4,80,000**.

**P3.** Rent ₹12,000/month, outgoings 25% of gross rent, i = 8%.
1,44,000 − 36,000 = 1,08,000 → × 12.5 = **₹13,50,000**.

**P14. Fixing the rent (reverse).** Building with land ₹25,00,000, **net** return 6%, outgoings 20% of **gross** rent.
N.I = 1,50,000 → N.I = G.I(1 − 0.20) → G.I = 1,50,000/0.80 = 1,87,500 → ÷ 12 = **₹15,625/month**.

> **Common mistake in P14:** adding 20% to 1,50,000 (= 1,80,000). Outgoings are 20% of **gross**, so **divide by 0.80**.

## 10. Exam points (TNPSC one-liners)

- Annuity paid for definite periods → **annuity certain**; at beginning → **annuity due**; forever → **perpetual**; starts later → **deferred**.
- I = S·i/[(1+i)ⁿ − 1]; coefficient = i/[(1+i)ⁿ − 1].
- Straight line = equal every year; constant % = on **reducing** book value.
- Y.P. = 100/i for **freehold**; the slide says **dual rate** Y.P. for **leasehold** (formula not taught in this class).
- Outgoings exclude income tax and loan interest.
- Teacher struck out "after dismantling" in the slide's salvage definition → salvage = **without** dismantling, as in [Class 12](12_Estimating_Class_12.md).

## 11. Common mistakes

- Using original cost instead of (C − S) as S in the instalment formula.
- i = 8 instead of **0.08**.
- Depreciation vs depreciated value.
- Taking constant % on original cost every year (that is straight line).
- Calling straight line a valuation method.

## 12. Needs more preparation

- Compound interest power calculation without calculator: (1.05)ⁿ, (1.08)ⁿ, (1.1)ⁿ.
- The slide deck numbering jumps (Problem 3 → Problem 14), so Problems 4–13 are not in this PDF; four of them (5, 8, 9 and the straight-line set) come in [Class 14](14_Estimating_Class_14.md). Dual rate Y.P., and worked problems on constant % and sinking fund, are not in either PDF.

## 13. Active recall (answer without notes, in your own words)

1. Four types of annuity: one key word each.
2. Derive I = S·i/[(1+i)ⁿ − 1] from the geometric series.
3. Machine ₹2,00,000, salvage 10%, life 20 years: annual depreciation and depreciated value after 8 years (straight line)?
4. Constant % method: % of what? Why does the yearly loss keep falling?
5. Five methods of valuation vs methods of depreciation: list both without mixing.

## Change record

- 2026-12-22: created from the full Class 13 PDF (30 pages). Flags: board calls D in the constant % formula "total depreciation value", it is the annual rate; the four-method comparison (section 8c) is my own worked example; exam dates on the board problem are the teacher's notes, not verified; slide problems 4–13 are not in this PDF.
