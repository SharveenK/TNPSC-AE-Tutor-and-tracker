# Estimating, Costing & Valuation – Class 7

_Last Updated: 2026-12-24_ · [Unit 10](README.md) · [🏠 Home](../../README.md)

**Class:** 2026-12-15 · Er. S. Sathish, VGO IAS Academy · [Class link](https://youtube.com/live/fMp9xqSB0Xg)
**Source:** class PDF "ESTIMATION CLASS 7" (36 slides, read in full on 2026-12-15; the PDF itself is private and not committed)
**Class PDF:** [Part 1 (pages 1–12)](https://drive.google.com/file/d/1ofbhwF73XCIWnT2gGTByghp1BVuOvrwJ/view) · [Part 2 (pages 13–36)](https://drive.google.com/file/d/1TNTt0tuljwHy1ccI-d7gtGUMVELfvdli/view) (my private Google Drive, opens only with my account)
**Syllabus topics:** 10.11 Types of estimates (material quantity: mortar for brickwork, dry volume of concrete, plaster and flooring table, thumb rule for mortar, lime and surki mortar); 10.13 (one PYQ: earnest money deposit)
**Status:** Currently Learning (attendance ≠ understanding; active recall pending)
**Previous:** [Class 6](06_Estimating_Class_06.md) · **Next:** [Class 8](08_Estimating_Class_08.md)
**Related:** [Formulas F10.16–F10.20](../../02_Formula_Book/Subject_Wise/Unit_10_Project_Management_and_Estimation.md#1011-mortar-and-concrete-materials-classes-6-and-7) · [Important values](../../03_Important_Values/Unit_10_Estimation_Values.md) · [PYQs](../../11_PYQ_Collection/Unit_10_Estimation.md#classes-6-and-7-pyq-revision-mortar-and-concrete-materials)

---

## 0. One method for every problem in this class

Every material numerical = same 4 steps:

1. **Wet quantity of work** (m³ of brickwork / concrete, or m² × thickness for plaster/floor)
2. **Dry volume** = wet × factor (or straight from the table in §4)
3. **Split by ratio:** each material = dry volume × (its parts ÷ total parts)
4. **Cement to kg/bags:** m³ × 1440 = kg; kg ÷ 50 = bags

> Idhu oru recipe maadhiri. 4 steps nyaabagam irundha, enna question vandhaalum podalaam.

## 1. Homework solved: brickwork mortar

### (a) 10 m³ brickwork, CM 1:4 (Class 6 homework)

- Dry mortar = 0.3 m³ per m³ (Class 6) → 0.3 × 10 = **3 m³**
- Total parts = 1 + 4 = 5
- Cement = 0.3 × 1/5 × 10 = **0.6 m³** = 0.6 × 1440 = **864 kg** = 864 ÷ 50 = **17.28 ≈ 18 bags** (bags round **up** at site)
- Sand = 0.3 × 4/5 × 10 = **2.4 m³**

### (b) 10 m³ brickwork, CM 1:6: cement?

- Dry = 3 m³, parts = 7 → cement = **3/7 m³** (option a in class) = 0.429 m³ (= 617 kg ≈ 12.3 bags; my extra step)
- Sand = 18/7 = 2.57 m³ (my extra step)

### (c) 5,000 bricks in CM 1:2: sand?

- 500 bricks = 1 m³ → 5,000 bricks = **10 m³** brickwork
- Sand = 0.3 × 10 × 2/3 = **2 m³**

## 2. Dry volume of concrete

Concrete wet volume 1 m³ ku dry materials (cement + sand + aggregate) **~52–57% adhigam** venum: aggregate voids la sand pogum, sand voids la cement pogum, sand bulking, wastage.

| Concrete | Aggregate size (class) | Dry volume for 1 m³ |
|---|---|---|
| **PCC** (plain cement concrete) | 40 mm | **1.52 m³** |
| **RCC** (reinforced cement concrete) | 20 mm | **1.57 m³** |
| **General** CC (type not given) | – | **1.54 m³** |

> **Memory hook:** "**P-52, R-57, General-54**" – PCC small number, RCC big number, general in the middle. RCC smaller aggregate (20 mm) → more fine material for the same volume → bigger factor.
> ⚠️ These are **classroom/textbook conventions**, not IS-code values. Books use 1.52, 1.54 or 1.57 (some even 1.55/1.65). In MCQs, compute with the factor the question gives; if none, try 1.54 and pick the **nearest** option.

### Class problems

**(1) 100 m³ PCC 1:4:8:** dry = 1.52 × 100 = 152 m³, parts = 1 + 4 + 8 = 13
- Cement = 152 × 1/13 = **11.69 ≈ 11.7 m³**
- Sand = 152 × 4/13 = **46.77 m³**
- Aggregate = 152 × 8/13 = **93.54 m³**

**(2) 20 m³ RCC 1:2:4: sand?** Class answer **8.8 m³** (option c).
- ⚠️ **My check:** with RCC factor 1.57 → 1.57 × 20 × 2/7 = **8.97 m³**. 8.8 comes from **1.54** (1.54 × 20 × 2/7 = 8.80). The slide wrote 1.57 but the answer matches 1.54. Exam la 8.8 dhaan options la irukku (2.87 / 4.4 / 8.8 / 5.7), so nearest-option rule-la 8.8 correct.

**(3) 100 m³ PCC 1:2:4: cement?** 1.52 × 100 × 1/7 = **21.7 m³** → nearest option **21 m³**.

**(4) JDO Q186: 1 m³ CC 1:5:10 with 40 mm aggregate: cement?** 40 mm → PCC → 1.52 × 1/16 = **0.095 m³**.

## 3. Cement and sand per 1 m³ by ratio: worked examples

| Mix | Formula | Cement |
|---|---|---|
| CC 1:4:8 (40 mm) | 1.52 × 1/13 | 0.117 m³ (Q10 key 0.116) = 168 kg (JDO Q178 key 167 kg) |
| CC 1:2:4 (general) | 1.54 × 1/7 | 0.22 m³ = 316.8 kg = **6.34 bags**; sand 0.44, aggregate 0.88 m³ (Q17) |
| CC 1:2:4 (RCC) | 1.57 × 1/7 | 0.224 m³ = 323 kg (Q75 key **324 kg**) |

**Sand for CC 1:1.5:3** (total parts 5.5):
- RCC 20 mm (JDO 2025 Q154): 1.57 × 1.5/5.5 = **0.428 m³** ✔
- Q156 key **0.45 m³**: teacher wrote 1.54 × 1.5/5.5 = 0.45, but ⚠️ **1.54 × 1.5 ÷ 5.5 = 0.42**, not 0.45. 0.45 comes exactly from factor **1.65**. Options were 0.50 / 0.45 / 0.75 / 1.00, so 0.45 is still the nearest option. Method correct, arithmetic on slide slightly off.

## 4. Material quantity table (dry volume) – TNPSC favourite

| # | Work | Dry volume | How it comes (my check) |
|---|---|---|---|
| 1 | Cement mortar for **1 m³ brickwork** | **0.30 m³** | wet 0.23 × 1.3 (Class 6) |
| 2 | Concrete for **1 m³ PCC** (40 mm) | **1.52 m³** | factor 1.52 |
| 3 | Concrete for **1 m³ RCC** (20 mm) | **1.57 m³** | factor 1.57 |
| 4 | Mortar for **100 m² inner plaster, 12 mm** | **1.95 m³** | wet 100 × 0.012 = 1.2; × 1.3 (joints, uneven brick surface) × 1.25 (dry) = 1.95 |
| 5 | Mortar for **100 m² outer plaster, 20 mm** | **3.0 m³** | wet 2.0 × 1.5 = 3.0 |
| 6 | Mortar for **100 m² ceiling plaster, 12 mm** | **1.875 m³** | wet 1.2 × 1.5625 = 1.875 (= 1.2 × 1.25 × 1.25) |
| 7 | Mortar for **100 m² ceiling plaster, 6 mm** | **0.975 m³** | wet 0.6 × 1.625 = 0.975 (= 0.6 × 1.3 × 1.25) |
| 8 | Concrete for **flooring 25 mm** | **4.125 m³** | wet 100 × 0.025 = 2.5 × 1.65 = 4.125 |
| 9 | Concrete for **flooring 40 mm** | **6.6 m³** | wet 4.0 × 1.65 = 6.6 |

> ⚠️ **Slide label error (rows 8–9):** the slide says "for **1 Cu.m** of flooring concrete", but 4.125 and 6.6 only work out **per 100 m² of floor** (as my check column shows, and as the class problem below uses). Remember: **flooring rows = per 100 m²**.
> These numbers are classroom/textbook values (B.N. Dutta-type tables), not IS-code values. Understand the pattern: plaster/flooring = **area × thickness × factor**; thinner layers get a bigger factor (more relative wastage and joint filling).

**Memory hook (plaster per 100 m²):** "**Inner 1.95, Outer 3, Ceiling 1.875 (12) / 0.975 (6)**". Flooring: "**25 → 4.125, 40 → 6.6**".

### Class problems using the table

**(1) SSC-JE (per class): 12 mm cement plaster 1:6 on 100 m² new brickwork: cement?**
Dry = 1.95 m³, parts = 7 → cement = 1.95/7 = **0.279 m³** (= 401 kg ≈ 8 bags; sand 1.67 m³, my extra step)

**(2) 100 m² CC floor 1:2:4, 4 cm (40 mm) thick: cement?**
Dry = 6.6 m³, parts = 7 → cement = 6.6/7 = **0.943 m³** (= 1,358 kg ≈ 27.2 bags, my extra step)

## 5. Thumb rule for cement mortar (1 m³ of mortar)

**Rule:** for CM 1 : n, **sand = 1 m³** and **cement = 1/n m³** (× 1440 for kg).

**Why it works:** cement fine powder, sand voids la poi utkaarum. So mortar oda final volume ≈ sand volume. 1 m³ mortar ku ≈ 1 m³ sand; cement = sand ÷ n.

| Mix | Cement (m³) | Cement (kg) | Bags | Sand |
|---|---|---|---|---|
| **1:2** | 0.5 | **720** | 14.4 | 1 m³ |
| **1:3** | 0.33 | **480** | 9.6 | 1 m³ |
| **1:4** | 0.25 | **360** | 7.2 | 1 m³ |
| **1:5** | 0.20 | **288** | 5.76 | 1 m³ |
| **1:6** | 0.166 | **240** | 4.8 | 1 m³ |

(Bags column = kg ÷ 50, my extra step.)

**Memory hook:** "**1440 ÷ n**": 720-480-360-288-240. Sand always 1.

> **Trap:** Thumb rule = per **1 m³ of mortar**. §1 problems = per **1 m³ of brickwork** (only 0.3 m³ mortar). Question la "thumb rule" or "1 m³ cement mortar" irundha idhu; "brickwork" irundha 0.3 method.

## 6. Lime mortar and surki mortar

Same thumb-rule idea: **fine aggregate side total = 1 m³**.

| Mortar | Parts | Working | Answer per 1 m³ |
|---|---|---|---|
| Lime mortar **1 : 1½** | lime 1, sand 1.5 | lime = 1/1.5, sand = 1.5/1.5 | **Lime 0.667 m³, sand 1 m³** |
| Lime mortar **1 : 2** | lime 1, sand 2 | lime = 1/2, sand = 2/2 | **Lime 0.5 m³, sand 1 m³** |
| Surki mortar **1 : ½ : 1** (lime : surki : sand) | surki + sand = 1.5 | ÷ 1.5 each | **Lime 0.667, surki 0.333, sand 0.667 m³** |

- **Surki** = powdered burnt clay / broken bricks. Used in **weathering course** on roofs (teacher's note).
- ⚠️ **Conflict (JDO 2023 Q26):** "Lime mortar 1:1½: lime and sand?" compilation key (and teacher's tick) = **lime 0.5, sand 1**. But the class's own slide for 1:1½ gives **lime 0.667, sand 1**; 0.5 : 1 is the **1:2** answer. No option has 0.667. In the exam pick 0.5 / 1 (only option with sand = 1 and the key), but understand the method gives 0.667. Check the official TNPSC key.

## 7. Bricks for 1 m³ in CM 1:5 (JDO 2023 Q24)

Mortar ratio doesn't change brick count: **500 Nos** (nominal 20 × 10 × 10 cm).

## 8. One tender PYQ: Earnest Money Deposit (Q194)

**EMD = depositing 2% of contract value** (class key; textbook value). EMD = tender kooda kattra deposit, contractor seriousness ku guarantee; tender accept aagalaina return pannuvaanga. **Security deposit** vera (agreement sign pannum bodhu, work complete aagura varai).
> ⚠️ Textbook value. Actual Tamil Nadu tenders follow the TN Transparency in Tenders Act 1998 / Rules 2000, where EMD % depends on the rules and tender type. Will verify when tender documents (10.13) are taught. ✏️ **Checked with Class 15:** TN Rules 2000, Rule 14: EMD ordinarily not more than 1%, security deposit not more than 5%. For a plain textbook question keep 2% and 10%. See [Class 15 §5](15_Estimating_Class_15.md).

## 9. Common mistakes

- **Brickwork vs mortar:** 1 m³ brickwork → 0.3 m³ dry mortar; 1 m³ mortar (thumb rule) → 1 m³ sand.
- **PCC 1.52 / RCC 1.57 / general 1.54** swap. 40 mm agg → PCC; 20 mm → RCC.
- **Total parts** wrong: 1:2:4 = 7, 1:4:8 = 13, 1:1.5:3 = 5.5, 1:5:10 = 16.
- Flooring table values are per **100 m²**, not per 1 m³.
- Bags: 864 ÷ 50 = 17.28 → order **18** at site, but MCQ may print 17.28.
- Decimal slips (my repeated mistake area!): 1.95/7 = 0.279, not 2.79.

## 10. Active recall (answer without notes, then tell me)

1. PCC, RCC, general concrete ku dry volume factor sollunga. RCC ku yen adhigam?
2. 50 m³ RCC 1:1.5:3: cement (bags), sand, aggregate evvalavu? Step by step.
3. Thumb rule: CM 1:5, 1 m³ ku cement kg evvalavu? Yen sand = 1 m³ nu eduthukrom?
4. 200 m² outer plaster 20 mm, CM 1:4: cement and sand?
5. Brickwork mortar (0.3) vs thumb rule (1/n) – rendu question-um eppadi differentiate pannuveenga?

## Change record

- 2026-12-15: created from the full Class 7 PDF (36 slides). Flags: RCC 1:2:4 20 m³ sand class answer 8.8 matches factor 1.54 not 1.57 (8.97); Q156 1.54 × 1.5/5.5 = 0.42 not 0.45 (0.45 = factor 1.65); flooring table label "1 Cu.m" should be "100 Sq.m"; JDO Q26 key lime 0.5 conflicts with class method 0.667 for 1:1½; EMD 2% is a textbook value; dry-volume factors are classroom conventions.
- 2026-12-16: added "Next: Class 8" link only (content unchanged).
