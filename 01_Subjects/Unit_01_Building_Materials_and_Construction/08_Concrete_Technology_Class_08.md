# Concrete Technology – Class 8 (Fineness Modulus, W/C Ratio, Grades, Workability)

_Last Updated: 2026-12-31_ · [Unit 1](README.md) · [🏠 Home](../../README.md)

**Class:** 2026-12-31 (date reported) · Er. S. Sathish, VGO IAS Academy · [Class link](https://youtube.com/live/RnPxXBrkObo?feature=share)
**Source:** class PDF "CONCRETE TECHNOLOGY CLASS 8" (49 pages, read in full; the PDF itself is private and not committed)
**Class PDF:** [Part 1 (pages 1–27)](https://drive.google.com/file/d/1RNBnHX0aUmNNTrlN0qpirxY4IEi9gRki/view) · [Part 2 (pages 28–49)](https://drive.google.com/file/d/1k7lmm1KBXjE6rTM8GFT31ES5DNjmrVP-/view) (my private Google Drive, opens only with my account)
**Syllabus topics:** 1.05 Aggregates (fineness modulus) · 1.10 Concrete: properties and testing (1.11 Mix design: target mean strength only)
**Status:** Currently Learning (attendance ≠ understanding; active recall pending)
**Previous:** [Class 7 – bulking of sand](07_Concrete_Technology_Class_07.md) · **Next:** [Class 9 – workability tests](09_Concrete_Technology_Class_09.md)
**Related:** [Mind map](../../02_Formula_Book/Subject_Wise/Unit_01_Building_Materials_and_Construction.md#110-fresh-concrete-mind-map-and-table) · [Formulas F1.23–F1.27](../../02_Formula_Book/Subject_Wise/Unit_01_Building_Materials_and_Construction.md) · [Important values](../../03_Important_Values/Unit_01_Building_Materials_Values.md) · [Questions](../../11_PYQ_Collection/Unit_01_Concrete_Technology.md#ai-model-questions-classes-8-to-10)

---

## 1. Fineness modulus (FM) ⭐⭐

**FM** = aggregate-oda **average size**-a kaatura oru **index number**. Unit illa.

Story: rendu sand kuviyal. "Idhu konjam nice, adhu konjam rough" nu sonnaa engineer-ku podhaadhu. Oru number venum. Adhu dhaan FM.

- **FM adhigam → coarse** (periya particles)
- **FM kammi → fine** (chinna particles)

**Uses:** average size, rendu grading compare, mix-ku aggregate select, workability control, uniform grading.

### Sieves

| For | IS sieves |
|---|---|
| Fine aggregate (6 sieves) | 4.75, 2.36, 1.18 mm, 600, 300, 150 μ |
| Coarse aggregate: also add | 80, 40, 20, 10 mm |

Test: IS 2386 (Part 1). Class example 1 kg sample.

### Formula and steps

**FM = Σ (cumulative % retained) ÷ 100**

1. Ovvoru sieve-la nikkura weight → % retained.
2. Mela irundhu add pannitte vaanga → **cumulative** % retained.
3. Cumulative column-a mattum add panni 100-aala divide.

**Class example:**

| Sieve | % retained | Cumulative % |
|---|---|---|
| 4.75 mm | 5 | 5 |
| 2.36 mm | 10 | 15 |
| 1.18 mm | 20 | 35 |
| 600 μ | 25 | 60 |
| 300 μ | 25 | 85 |
| 150 μ | 10 | 95 |
| **Sum** | | **295** |

FM = 295 ÷ 100 = **2.95**

**What does 2.95 mean?** Smallest sieve (150 μ) la irundhu count: 1st = 150 μ, 2nd = 300 μ, 3rd = 600 μ. FM ≈ 3 → average size roughly **600 μ**. (Textbook meaning, slide-la illa.)

> ⚠️ **Trap for coarse aggregate.** Coarse aggregate test-la 10 mm, 4.75 mm-laye ellaam ninnudum. Appo 2.36 mm to 150 μ varai **ovvonnum 100%**, adhaavadhu **+500** serkkanum. Idha marandhaa FM 7-ku badhila 2 nu varum.

### Typical values ⭐⭐

| Aggregate | FM |
|---|---|
| Fine sand | 2.0–2.6 |
| Medium sand | 2.6–2.9 |
| Coarse sand | 2.9–3.2 |
| Coarse aggregate | **6–8** (teacher: remember **7**) |

Teacher's TNPSC range for sand: **2.5–3**.

**Zones of sand:** 4 zones (IS 383). **Zone I coarse**, **II and III generally used**, **Zone IV fine**.

### FM, workability and strength (class rule)

| FM | Workability | Strength |
|---|---|---|
| Down (finer) | Up | Down |
| Up (coarser) | Down | Up |

> Exam-la class rule-a mark pannunga. Aana limit theriyanum: enough fines irundhaa mix cohesive, easy to place. **Romba fine** sand-ku surface area jaasthi, so same slump-ku **more water** venum.

## 2. Mixing fine and coarse aggregate to a required FM ⭐⭐

**x = (F₂ − F) ÷ (F − F₁) × 100**

- F₁ = FM of fine, F₂ = FM of coarse, F = required FM of the mix
- **x = fine aggregate as a % of coarse aggregate** (by weight)

> The board first writes the left side as "F.M". Adhu FM illa. Adhu **FA ÷ CA × 100**. Next to it the teacher writes it correctly as **x**.

**Derivation:** coarse 1 part, fine r parts edunga. Mix FM = weighted average.

1. F = (r × F₁ + 1 × F₂) ÷ (r + 1)
2. F·r + F = r·F₁ + F₂
3. r (F − F₁) = F₂ − F
4. **r = (F₂ − F) ÷ (F − F₁)**

**Example (AI practice):** F₁ = 2.8, F₂ = 7, F = 5.4.
x = (7 − 5.4) ÷ (5.4 − 2.8) = 1.6 ÷ 2.6 = **61.5%** of coarse.
Total aggregate-la fine share = 61.5 ÷ 161.5 = **38%**. Check: 0.38 × 2.8 + 0.62 × 7 = 5.4 ✓

Teacher says FA/CA is always less than 1. Normal mixes-la correct. Maths-la adhu F, F₁ and F₂ values-a poruthadhu.

## 3. Water–cement ratio ⭐⭐

**w/c = weight of water ÷ weight of cement**

Class example: 20 kg ÷ 40 kg = **0.5**.

It controls strength, durability, workability, permeability, shrinkage and cracking.

### Abrams' law (Duff A. Abrams)

**w/c kammi → strength adhigam**, but only with **full compaction and proper curing**.

Reason: hydration-ku vendiya water-a vida extra water → adhu evaporate aagum → **capillary pores** → strength down.

| w/c | Strength | Workability |
|---|---|---|
| Up | Down | Up |
| Down | Up | Down (harsh, hard to compact) |

| w/c | 0.35 | 0.40 | 0.50 | 0.60 | 0.70 |
|---|---|---|---|---|---|
| Strength | Very high | High | Medium | Low | Very low |

### Typical w/c (class values)

| Concrete | w/c | Grade | Typical w/c |
|---|---|---|---|
| High strength | 0.30–0.40 | M10 | 0.60 |
| Pavement | 0.40–0.45 | M15 | 0.55 |
| Reinforced | 0.40–0.50 | M20 | 0.50 |
| Mass | 0.50–0.60 | M25 | 0.45 |
| | | M30 | 0.40 |

> These are typical values, not a code table. IS 10262 = **mix design** code. IS 456 gives **maximum** w/c by exposure, not by grade alone.

| Too high w/c | Too low w/c |
|---|---|
| Low strength, segregation, bleeding, high shrinkage | Poor workability, hard compaction, honeycombing |

## 4. Grade of concrete ⭐⭐

**M25:** M = **Mix**, 25 = **characteristic compressive strength** of a 150 mm cube at **28 days**, N/mm² (= MPa).

**Characteristic strength (f_ck):** the strength below which **not more than 5%** of test results are expected to fall.

### Target mean strength ⭐⭐

**f_m = f_ck + 1.65 σ** (σ = standard deviation)

**Why 1.65?** Cube results oru bell curve-la varum. Average-a f_ck-la vachaa **50%** cubes fail aagidum. 5% mattum fail aaganum-na average-a 1.65 σ mela thookanum. Normal curve-la "5% below" point = mean − 1.65 σ.

**Example (AI practice):** M25, σ = 4 → 25 + 1.65 × 4 = **31.6 N/mm²**.

### Nominal mixes

| Grade | Proportion | Note |
|---|---|---|
| M5 | 1:5:10 | Lean |
| M7.5 | 1:4:8 | Lean |
| M10 | 1:3:6 | PCC |
| M15 | 1:2:4 | PCC |
| M20 | 1:1.5:3 | Minimum for RCC |
| M25 | 1:1:2 | See flag below |
| M30 and above | Design mix | |

> ⚠️ IS 456 cl. 9.3 permits nominal mix only for **M20 or lower**. So M25 = 1:1:2 is a memory value for MCQs. On a real site M25 needs a **design mix**.

### Number of grades and groups ⭐⭐

| IS 456:1978 (7 grades) | IS 456:2000 (15 grades) |
|---|---|
| Ordinary: M10, M15, M20, M25 | Ordinary: **M10–M20** |
| Controlled: M30, M35, M40 | Standard: **M25–M55** |
| | High strength: **M60–M80** |

> ⚠️ Another slide puts M30–M50 under "High strength" and M20–M25 under "Standard". The teacher's hand chart above is the IS 456:2000 grouping. Mark that one. IS 456:2000 is still the code in force; a fifth revision is a draft.

| Ordinary / nominal mix | Controlled / design mix |
|---|---|
| Fixed proportion | Proportion found by calculation and trials |
| **No** preliminary tests | **Preliminary tests needed** |

**Typical use:** PCC M10–M15 · slab M20 · beam, footing M20–M25 · column M25–M30 · pavement M30–M40 · bridges M40–M50.

## 5. Workability ⭐⭐

**Workability** = segregation or bleeding illaama, evlo **easy-aa** mix, transport, place, compact, finish panna mudiyum.

Hotel sambar maadhiri: romba thick-na ladle-la vizhaadhu; romba thanni-na dhal keela, thanni mela. Correct flow venum.

Poor workability → voids, honeycombing, weak structure.

### Ten factors

| Factor | Workability goes up when | Reason |
|---|---|---|
| Water content ⭐ | More water | Lubrication. **Most important factor** |
| w/c ratio | Higher | Better flow |
| Aggregate size | **Larger** (20 mm > 10 mm) | Less surface area, less water needed |
| Shape | **Rounded** | Least voids and friction |
| Surface texture | Smooth | Less friction |
| Grading | Well graded | Fewer voids |
| Cement content | More (lower A/C ratio) | More paste, more lubrication |
| Admixtures | Plasticizer, superplasticizer, air entrainer | No extra water needed |
| Temperature | **Lower** | Less evaporation |
| Time after mixing | **Less** time | Later: evaporation + hydration = **loss of slump** |

**Teacher's shortcut:** **Time ↑, A/C ratio ↑, Temperature ↑ → workability ↓**. Matha ellaam ↑ aana workability ↑.

| Add | Workability | Strength |
|---|---|---|
| Water | Up | **Down** |
| Admixture | Up | **Up** (because water can be reduced) |

## 6. Slump test (started) ⭐⭐

Most common **field** test. Suits **medium** workability. Full tests on workability are in [Class 9](09_Concrete_Technology_Class_09.md).

- Cone: **top 100, bottom 200, height 300 mm**
- Fill in layers, **25 strokes** each, lift vertically, measure the fall in mm.

```
  True          Shear         Collapse       Zero
  ____          ___            
 /    \        /   \_                       ______
|      |      |      \__      __/\__       |      |
|______|      |_________|    /______\      |______|
 even fall    one side        falls flat    no fall
 good         slides          too wet       very dry
```

| Slump | Meaning |
|---|---|
| True | Even fall. Accept |
| Shear | One side slides. **Lack of cohesion** |
| Collapse | Falls fully. Too wet |
| Zero | No fall. Very dry |

| Work | Slump, mm (class) |
|---|---|
| Road | 25–50 |
| Mass concrete | 25–75 |
| Beams and slabs | 50–100 |
| Columns | 75–150 |

## 7. TNPSC focus

- FM calculation from a table; FM of sand 2.5–3, coarse aggregate 7.
- x = (F₂ − F)/(F − F₁) numerical.
- f_ck definition (5%), f_m = f_ck + 1.65 σ.
- Number of grades: 7 (1978) and 15 (2000).
- Abrams' law, and what raises or lowers workability.

## 8. Common mistakes

- FM-ku **% retained** column-a add pannuradhu. **Cumulative** column dhaan.
- x-a total aggregate-la % nu ninaikradhu. Adhu **coarse**-oda %.
- f_m formula-la minus poduradhu. Target eppavum f_ck-a vida **adhigam**.
- "Bigger aggregate, lower workability" nu ninaikradhu. Surface area kammi, so workability **adhigam**.

## 9. Topics that need more preparation

FM table numericals and the F₁, F₂, F mix problem. Past test-la unanswered questions ellaam numericals, so rendu example-um paper-la podunga.

## 10. Active recall (answer without notes, in your own words)

1. FM 2.4 and 3.1: edhu coarse? Same slump-ku edhuku water adhigam venum, yen?
2. Cumulative % retained: 2, 12, 30, 55, 80, 96. FM?
3. F₁ = 2.6, F₂ = 7.1, F = 5.6. Fine as % of coarse?
4. M30, σ = 5. Target mean strength? 1.65 enga irundhu vandhuchu?
5. Veyil kaalathula mix seekiram stiff aagudhu. Water add pannaama enna pannuveenga?

<details><summary>Check questions 2, 3 and 4</summary><p>2: 275 ÷ 100 = <b>2.75</b>.<br>3: 1.5 ÷ 3.0 = <b>50%</b>.<br>4: 30 + 8.25 = <b>38.25 N/mm²</b>.</p></details>

## Change record

- 2026-12-31: created from the full Class 8 PDF (49 pages). Checked with a copy of IS 456:2000 (cl. 9.3, 10, 13). Flags: "F.M" label on the mix formula, M25 as nominal mix, M30–M50 as high strength, w/c table is typical only. The +500 rule, meaning of FM 2.95, mix derivation and the 1.65 reason are additions.
