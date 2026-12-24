# Estimating, Costing & Valuation – Class 5

_Last Updated: 2026-12-24_ · [Unit 10](README.md) · [🏠 Home](../../README.md)

**Class:** 2026-12-14 · Er. S. Sathish, VGO IAS Academy · [Class link](https://youtube.com/live/4KregfiGTNA?feature=share)
**Source:** class PDF "ESTIMATION CLASS 5" (17 slides, read in full on 2026-12-14; the PDF itself is private and not committed)
**Class PDF:** [Part 1 (pages 1–10)](https://drive.google.com/file/d/1EMZpTVX9gdewJXzk3LmDeOgAk9bbsVgo/view) · [Part 2 (pages 11–17)](https://drive.google.com/file/d/1t_K-FNbvbs9NUWrXw3FSNcbH7NdqPGWD/view) (my private Google Drive, opens only with my account)
**Syllabus topics:** 10.11 Types of estimates (material quantity calculation: steel thumb rules, steel weight, densities, cement bag, bricks)
**Status:** Currently Learning (attendance ≠ understanding; active recall pending)
**Previous:** [Class 4](04_Estimating_Class_04.md) · **Next:** [Class 6](06_Estimating_Class_06.md)
**Related:** [Formulas F10.12–F10.15](../../02_Formula_Book/Subject_Wise/Unit_10_Project_Management_and_Estimation.md#1011-material-quantity-calculation-class-5) · [Important values](../../03_Important_Values/Unit_10_Estimation_Values.md) · [PYQs](../../11_PYQ_Collection/Unit_10_Estimation.md#material-quantity-calculation-class-5)

---

## 1. Big picture

Class 1–4 la **work quantity** (m³, m², running metre) kandupidikka kathukittom. Ippo next step: andha work ku **evvalavu material** venum? Cement evvalavu bag, sand evvalavu m³, steel evvalavu kg, bricks evvalavu Nos. Idhu dhaan **material quantity calculation**.

Teacher sonnadhu: TNPSC la indha portion la irundhu **2–3 questions** expect pannalaam (SSC la ~4, RRB la 3–4). Mostly short numericals + standard values.

Which work ku enna materials:

| Work | Materials to calculate |
|---|---|
| Brick masonry | Bricks, cement, sand |
| PCC (plain concrete) | Cement, sand, aggregate |
| RCC | Cement, sand, aggregate, **steel** |
| Plastering | Cement, sand |
| Flooring concrete | Cement, sand, aggregate |

> **Real-life story:** Neenga oru AE-aa site la irukeenga. Contractor "sir, 1 brick wall 10 m³ ku 6000 bricks venum" nu bill podraar. Neenga mind la 500 × 10 = 5000 nu calculate panni (plus wastage) check pannanum. Indha class adhukku dhaan.

## 2. Thumb rule for steel in RCC (no detailed design)

Detailed structural design illaadha bodhu (preliminary estimate), steel quantity-a **volume of concrete oda percentage** aa eduppaanga:

| RCC member | Steel (% of concrete volume) |
|---|---|
| Lintel and slab | **0.6–0.7%** or **0.7–1%** (teacher: overall 0.6–1%) |
| Beam | **1–2%** |
| Column | **1–5%** |
| Foundation and raft footing | **0.5–0.8%** |

**Why order idhu?** Column dhaan full load-um compression-la thaangudhu, so adhigam steel. Slab thin and load spread aagum, so kammi steel. Footing big volume, so percentage kammi.

**Example (mine, for practice):** 10 m³ RCC slab, 1% steel → steel volume = 0.1 m³ → weight = 0.1 × 7850 = **785 kg**.

> ⚠️ These are **classroom thumb-rule ranges**, not IS 456 limits. (Code link for later, Unit 7: IS 456 cl. 26.5.3.1 column longitudinal steel min 0.8%, max 6% of gross area (4% recommended in practice); don't mix the two in exam: if the question says "thumb rule for estimate", use the class table.)

## 3. Weight of steel bar per metre: D²/162

### Derivation (step by step)

Weight = Volume × Density

1. Bar dia = D **mm** → area = (π/4) D² mm² = (π/4) D² × 10⁻⁶ m²
2. Length L = 1 m → volume = (π/4) D² × 10⁻⁶ m³
3. Density of steel = **7850 kg/m³**
4. W = (π/4) × D² × 10⁻⁶ × 7850 = **0.006165 D²** kg/m ≈ **D²/162** kg/m

(Slide uses π = 3.14: 3.14/4 × 7850 = 6162.25 → D² L × 0.006162 = **D²L / 162.28**.)

| Form | Units |
|---|---|
| **W = D² L / 162** | D in mm, L in **m**, W in kg |
| **W = D² L / 533** | D in mm, L in **feet**, W in kg (162.28 × 3.28 ≈ 533) |
| W per metre = **0.00617 D²** | kg/m |

### Quick table (I calculated; D²/162.28)

| Dia (mm) | kg per metre |
|---|---|
| 8 | 0.394 |
| 10 | **0.617** (slide: 0.616) |
| 12 | **0.888** (slide: 0.8874) |
| 16 | 1.578 |
| 20 | 2.465 |
| 25 | 3.851 |

> **Memory hook:** "**162** – one-six-two." 10 mm ≈ 0.62 kg/m, 12 mm ≈ 0.89 kg/m. 16 mm = 4 × 8 mm weight (because D² → double dia = 4 times weight).

**Slide side example:** 8 mm bar area = π/4 × 8 × 8 = **50.27 mm²** (teacher left blank, I filled it).

## 4. Density / unit weight of materials (class table)

Density ρ = W / V → unit **kg/m³**. "1 m³ cement = 1440 kg" nu padinga.

| Material | Density (kg/m³) – class | Check |
|---|---|---|
| Cement | **1440** | Standard value (IS 875 Part 1 / textbooks) |
| Sand | 1500–1600 | OK (dry sand ~1540–1600) |
| Brick | 1800–2000 | OK (brick masonry ~1920) |
| Coarse aggregate | 2300 | ⚠️ Bulk (loose) density of coarse aggregate is usually ~1450–1750; 2300 is closer to aggregate in concrete. Use the class value only if the MCQ option matches. |
| Cement mortar | 2320 | ⚠️ Many references give ~2000–2080 for cement mortar. Classroom value. |
| PCC | **2400** | IS 456 cl. 19.2.1: PCC 24 kN/m³ |
| RCC | **2500** | IS 456 cl. 19.2.1: RCC 25 kN/m³ |
| Steel | **7850** | Standard value |

Teacher circled **1440, 2400, 2500, 7850**: these are the exam favourites.

> **Memory hook:** "**14-24-25-78**": Cement 1440 → PCC 2400 → RCC 2500 (steel add pannaa +100) → Steel 7850.

## 5. One bag of cement (very important, TNPSC ✱)

- **1 bag = 50 kg**
- Volume = Weight / Density = 50 / 1440 = **0.0347 m³ ≈ 0.035 m³**
- 1 m³ = 1000 litres → 0.035 × 1000 = **35 litres** (exact 34.7 L)

> **1 bag = 50 kg = 0.0347 m³ ≈ 0.035 m³ = 35 litres**

**Reverse use:** 1 m³ of cement = 1440 kg = 1440 / 50 = **28.8 bags** (≈ 29 bags). (1 / 0.0347 ≈ 28.8, same answer.) Mix design / material numericals la idhu romba varum.

## 6. Unit conversions (board)

| Length | Value |
|---|---|
| 1 m | 100 cm = 1000 mm |
| 1 km | 1000 m |
| 1 cm | 10 mm |
| 10 cm | 1 decimetre |
| 1 m | 3.28 feet |
| 1 foot | 12 inches |
| 1 inch | 2.54 cm |
| 1 m³ | 1000 litres |

## 7. Bricks: standard modular brick (IS 1077)

| Brick | Actual size (without mortar) | Nominal size (with mortar) |
|---|---|---|
| **Standard modular brick** | **19 × 9 × 9 cm** (190 × 90 × 90 mm) | **20 × 10 × 10 cm** (200 × 100 × 100 mm) |
| **Standard modular brick-tile** (no frog) | **19 × 9 × 4 cm** (190 × 90 × 40 mm) | **20 × 10 × 5 cm** (200 × 100 × 50 mm) |

- **Mortar joint thickness = 1 cm = 10 mm**. Adhaan actual + 1 cm = nominal (19 + 1 = 20, 9 + 1 = 10, 4 + 1 = 5).
- Inches la (picture): 7.48 × 3.54 × 3.54 in (190 mm ÷ 25.4 = 7.48; 90 ÷ 25.4 = 3.54).
- **Actual vs nominal confusion dhaan exam trap.** "Actual" = brick alone. "Nominal" = brick + mortar.

### Frog

- **Frog = depression (kuzhi) on the top surface of a brick.** Mortar adhula fill aagi next brick oda "key" maadhiri lock aagum, brick weight-um konjam kammi.
- Class value: frog l = 10 cm, b = 4 cm, depth = 1–2 cm.
- IS 1077 check (corrected 2026-12-24): for 90 or 70 mm high bricks, frog depth is **10 to 20 mm**, so the class value of 1–2 cm matches the code. **40 or 30 mm high bricks (brick-tile) may be made without a frog**.
- **Tile brick = no frog** (thickness only 4 cm, kuzhi poda idam illa).

## 8. Thickness of wall with standard modular brick

| Wall | ½ brick | 1 brick | 1½ brick | 2 brick | 2½ brick | 3 brick |
|---|---|---|---|---|---|---|
| Thickness taken (estimate/payment) | **10 cm** | **20 cm** | 30 cm | 40 cm | 50 cm | 60 cm |
| Actual thickness (1 cm joints) | 9 cm | 19 cm | 29 cm | 39 cm | 49 cm | 59 cm |

- Estimate and payment ku **multiples of 10 cm** eduppaanga (actual thickness irundhaalum).
- Above 3 brick: actual-aa measure panni pay pannuvaanga; estimate ku still multiple of 10.
- **Unit link (Class 4):** ½ brick wall = **partition wall → m²**; 1 brick and above = **main wall → m³**.

## 9. Traditional brick (site brick / chamber brick)

Modular bricks idam la, nammaloda site la innum varra **traditional 9" × 4½" × 3"** bricks. Metric la nearest 0.1 cm ku fix pannirukaanga.

| | Inches | Metric |
|---|---|---|
| **Actual** (without mortar) | 9" × 4⅜" × 2¾" | **22.9 × 11.2 × 7.0 cm** (textbook; 4⅜" works out to 11.1 cm) |
| **Nominal** (with mortar) | 9" × 4½" × 3" | **22.9 × 11.4 × 7.6 cm** |

- Traditional brick use pannaa wall thickness = **multiples of half brick = 11.4 cm**.
- Teacher marked the nominal **22.9 × 11.4 × 7.6** line as **TNPSC**.

## 10. Number of bricks per m³ (numerical)

**No. of bricks in 1 m³ = 1 ÷ (volume of one brick with mortar)**

Nominal modular brick = 0.2 × 0.1 × 0.1 = 0.002 m³ → 1 / 0.002 = **500 bricks per m³**.

**Class PYQ:** bricks of 20 × 10 × 10 cm for 100 m³ masonry → 500 × 100 = **50,000 Nos**.

> **Trap:** nominal size (20 × 10 × 10) dhaan use pannanum, because mortar space um wall volume la irukku. Actual size (19 × 9 × 9) use pannaa 1/0.001539 = 650 varum: wrong for this question.
> Real site la breakage ku 5% wastage add pannuvaanga (my note, not from class).

## 11. PYQs from this class (class slides)

| Q (short) | Answer | Note |
|---|---|---|
| Actual size of standard modular brick tile | **19 × 9 × 4 cm** | Teacher wrote "Sep-18-2021" on slide (not verified) |
| Number of bricks of size 20 × 10 × 10 cm for 100 m³ masonry | **50,000** | Exam/year not printed |
| Weight of one bag of cement | **50 kg** | Exam/year not printed; teacher added volume 0.035 m³ = 35 L |

Full labels in the [PYQ collection](../../11_PYQ_Collection/Unit_10_Estimation.md#material-quantity-calculation-class-5).

## 12. Common mistakes

- Actual vs nominal size swap: **actual = 19, nominal = 20**.
- Brick-tile height: actual **4** cm, nominal **5** cm (not 9 / 10).
- Bricks per m³: use **nominal** size → 500, not 650.
- Steel weight: D in **mm**, L in **m**, answer kg. Feet use pannaa 533.
- Cement bag volume: **0.0347 m³** (= 35 L), not 0.35 m³ (decimal slip, my repeated mistake area!).
- Density: PCC 2400 vs RCC 2500 swap pannaadheenga.
- Thumb-rule steel % (estimate) vs IS 456 min/max steel (design): different things.

## 13. Active recall (answer without notes, then tell me)

1. D²/162 formula-a density la irundhu step by step derive pannunga. 16 mm bar 12 m length weight evvalavu?
2. 1 bag cement oda volume m³ la and litres la evvalavu? Eppadi vandhudhu?
3. Modular brick and brick-tile: actual and nominal size sollunga. Mortar thickness evvalavu?
4. 1 m³ brickwork ku evvalavu bricks? 25 m³ wall ku?
5. Slab, beam, column, footing: thumb-rule steel % sollunga. Column ku yen adhigam?

## Change record

- 2026-12-14: created from the full Class 5 PDF (17 slides incl. 3 PYQ slides). Flags: coarse aggregate 2300 and cement mortar 2320 kg/m³ differ from common bulk-density references; traditional brick 4⅜" = 11.1 cm vs textbook 11.2 cm; frog depth class 1–2 cm vs IS 1077 10 mm.
- 2026-12-15: added "Next: Class 6" link only (content unchanged).
- 2026-12-24: frog depth corrected. IS 1077 cl. 5.2 gives 10 to 20 mm, so there is no conflict with the class value (the earlier note said 10 mm only).
