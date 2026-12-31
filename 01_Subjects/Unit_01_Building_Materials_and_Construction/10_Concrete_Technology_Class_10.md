# Concrete Technology – Class 10 (Tests on Hardened Concrete, Admixtures)

_Last Updated: 2026-12-31_ · [Unit 1](README.md) · [🏠 Home](../../README.md)

**Class:** 2026-12-31 (date reported) · Er. S. Sathish, VGO IAS Academy · [Class link](https://youtube.com/live/RFtnZuxkIwM?feature=share)
**Source:** class PDF "CONCRETE TECHNOLOGY CLASS 10" (78 pages, read in full; the PDF itself is private and not committed) and my own split tensile explanation images
**Class PDF:** [Part 1 (pages 1–7)](https://drive.google.com/file/d/1U5HFj5KnuJ1ZIuH6X4G-nfZ7bHfcAXvx/view) · [Part 2 (pages 8–14)](https://drive.google.com/file/d/19lwgFe9GCReVtyeBeiHeF0-5SQ_wDf9f/view) · [Part 3 (pages 15–37)](https://drive.google.com/file/d/1-Bd-9edoTOBFIL4VQyfrB8VkC-IZC6Rb/view) · [Part 4 (pages 38–58)](https://drive.google.com/file/d/1l04DpUXE49UYHD7Q9mviMxxvDEivdx1j/view) · [Part 5 (pages 59–78)](https://drive.google.com/file/d/1o17_t8ilesJJuOvfhzzsjwUmm-Ksz92c/view) (my private Google Drive, opens only with my account)
**Syllabus topics:** 1.10 Concrete: properties and testing · 1.12 Admixtures
**Status:** Currently Learning (attendance ≠ understanding; active recall pending)
**Previous:** [Class 9 – workability tests and production](09_Concrete_Technology_Class_09.md)
**Related:** [Tests mind map](../../02_Formula_Book/Subject_Wise/Unit_01_Building_Materials_and_Construction.md#110-hardened-concrete-mind-map-and-table) · [Admixtures mind map](../../02_Formula_Book/Subject_Wise/Unit_01_Building_Materials_and_Construction.md#112-admixtures-mind-map-and-table) · [Formulas F1.30–F1.34](../../02_Formula_Book/Subject_Wise/Unit_01_Building_Materials_and_Construction.md) · [Important values](../../03_Important_Values/Unit_01_Building_Materials_Values.md) · [Questions](../../11_PYQ_Collection/Unit_01_Concrete_Technology.md#class-10-hardened-concrete)

---

## 1. Two groups of tests ⭐

| Destructive | Partly destructive | Non-destructive (NDT) |
|---|---|---|
| Compressive, split tensile, flexural | Core, pull-out | **Rebound hammer, UPV** |

Pudhu concrete-ku cube vaarthu test pannalaam. Already kattuna building-a odaikka mudiyaadhu, so NDT venum.

## 2. Compressive strength (cube) test ⭐⭐

- Cube **150 mm** (IS 516). 100 mm cube allowed if aggregate ≤ 20 mm.
- 3 layers, **35 strokes** per layer (150 mm cube). 100 mm cube: 25 (code).
- Demould after **24 h**; cure in water at **27 ± 2 °C**.
- Load on the **side faces as cast** (not the rough top face).
- Rate **140 kg/cm²/min ≈ 14 N/mm²/min**, gradual.

**σ = P ÷ A**, average of **3** cubes. Each must be within **±15%** of the average (IS 456 cl. 15.4).

**Example (AI practice):** P = 562.5 kN → 562500 ÷ (150 × 150) = **25 N/mm²**.

6 cubes: 3 at 7 days (about **70%**), 3 at 28 days (about **99%**).

| Compare | Which gives higher strength? | Reason |
|---|---|---|
| Cube, cylinder | **Cube** (cylinder ≈ **0.8** cube) | Platen friction holds a short cube tightly; a cylinder with h/d = 2 is free in the middle |
| 100 mm, 150 mm cube | **100 mm** | A small cube has less chance of a weak spot |

## 3. Split tensile test ⭐⭐⭐ (how 2P/πLD comes)

Concrete is strong in compression, weak in tension: tensile ≈ **10%** (10–15%) of compressive. Direct-aa izhukka grip kedaikaadhu. So **compress panni, tension-la odaikkirom**. Adhaan **indirect tension / Brazilian test**.

- IS **5816**. Cylinder **150 mm dia × 300 mm long** (L/D = 2), laid **horizontally**.
- Strips above and below spread the load (slide: plywood; IS 5816:1999: hardboard, 4 mm thick).
- Rate **1.2 to 2.4 N/mm² per minute**.

**f_ct = 2P ÷ (π L D)**

### Step 1: how does it break?

Load vertical. Tension **horizontal**. So crack is **vertical**, along the **full 300 mm length**. Beam maadhiri kurukka odaiyaadhu.

![End view with a vertical crack under load P, and the two half cylinders after splitting with a flat L by D face](images/split_tensile_correct_split.svg)

### Step 2: broken area

Cylinder-a diameter vazhiyaa length-ku cut pannaa flat face = **rectangle**, circle illa.

**A = L × D** = 300 × 150 = **45,000 mm²**

### Step 3: where does 2/π come from?

Force ÷ area mattum na P ÷ (L D). Aana P **pull** pannala; adhu mela irundhu **press** pannudhu. Press-la oru part mattum side-ku tension-aa maarudhu. Elasticity theory gives that part as **2/π = 0.637**.

**f_ct = (2/π) × P ÷ (L × D) = 2P ÷ (π L D)**

My explanation image:

![Failure plane is a rectangle L by D, and the formula 2P by pi L D](images/split_tensile_rectangle_and_formula.jpg)

<details><summary>Full proof of 2/π (for understanding, not needed in MCQs)</summary>
<p>Take p = P/L, the load per mm length.</p>
<p><b>1.</b> Flamant's solution for one line load: stress acts only along the line from the load, σ<sub>r</sub> = 2p cosθ ÷ (πr), compression.</p>
<p><b>2.</b> Take any point C on the circle. Its distance from the top load is r = D cosθ. So σ<sub>r</sub> = 2p cosθ ÷ (π D cosθ) = <b>2p ÷ (πD)</b>, the same everywhere on the circle.</p>
<p><b>3.</b> The bottom load gives the same value at C. The angle in a semicircle is 90°, so the two are at right angles. Equal compression in two perpendicular directions means 2p ÷ (πD) from every side.</p>
<p><b>4.</b> But the real curved surface is free, with no pressure on it. To cancel that pressure, add a uniform <b>tension 2p ÷ (πD)</b> in all directions.</p>
<p><b>5.</b> On the vertical diameter, both line loads push only vertically and give no horizontal stress. So the only horizontal stress left is the added tension: <b>2p ÷ (πD) = 2P ÷ (πLD)</b>.</p>
<p>At the centre, the vertical stress is 8p ÷ (πD) compression less 2p ÷ (πD) = <b>6P ÷ (πLD) compression</b>, 3 times the tension. Concrete can take that easily, so it fails in tension first.</p>
</details>

**Example (AI practice):** P = 180 kN → 2 × 180000 ÷ (π × 300 × 150) = **2.55 N/mm²**.
**Shortcut (150 × 300 cylinder):** f_ct = P in kN ÷ **70.7**.

### Wrong and right breaking

![Wrong: cylinder snapping across its length. Right: splitting along its length](images/split_tensile_wrong_and_right_failure.jpg)

> ⚠️ **Correction to this image.** The text is right: the crack runs lengthwise on the central **vertical** plane. The big right-side picture draws the split **horizontally** (top half and bottom half) and also adds a crack across the length. Follow its small picture at the bottom right, or my line diagram in Step 1: **left half and right half**.
>
> One class slide photo also shows the cylinder cracking across its length. That is the "wrong" picture.

## 4. Flexural strength (bending) test ⭐⭐

Beam bend aagum bodhu bottom-la tension. Adha measure panradhu dhaan. Also called **modulus of rupture**.

| | 150 mm beam | 100 mm beam (aggregate ≤ 20 mm) |
|---|---|---|
| Size | **150 × 150 × 700 mm** | 100 × 100 × 500 mm |
| Span | **600 mm** | 400 mm |
| Rate | **400 kg/min** | 180 kg/min |

**Two-point loading at the third points.** a = distance of the crack from the **nearer** support.

| Crack position (150 mm beam) | Formula |
|---|---|
| a > 200 mm (middle third) | **f = PL ÷ bd²** |
| 170 to 200 mm | **f = 3Pa ÷ bd²** |
| a < 170 mm | **Discard** |

**Derivation:** ovvoru support reaction = P/2, ovvoru load L/3 thoorathula.

1. Middle third-la moment M = (P/2) × (L/3) = **PL/6**
2. Section modulus Z = **bd²/6**
3. f = M/Z = (PL/6) ÷ (bd²/6) = **PL/bd²** ✓
4. Crack middle third-ku veliya, distance a: M = (P/2) × a → f = **3Pa/bd²** ✓

**Example (AI practice):** P = 22.5 kN → 22500 × 600 ÷ (150 × 150²) = **4.0 N/mm²**.

**IS 456 estimate:** **f_cr = 0.7 √f_ck** → M25: 0.7 × 5 = **3.5 N/mm²**.

Order for the same concrete: **compressive > flexural > split tensile**.

## 5. Core test and pull-out ⭐

These two slides are not in the PDF; only the questions are. From IS 456 cl. 17.4: at least **3** cores; average ≥ **85%** of the specified cube strength; **no core below 75%**.

Example: M25 → average at least 21.25, each at least 18.75 N/mm².

Pull-out: concrete-la podhacha steel insert-a izhuthu, force-la irundhu strength estimate pannuradhu.

## 6. Rebound hammer test ⭐⭐

Developed by **Ernst Schmidt**. IS 13311 (**Part 2**). Measures **surface hardness**.

Rubber ball: hard floor-la uyarama bounce aagum, mannula aagaadhu. Same idea.

Smooth surface, hammer at **90°**, at least **6 readings**, average, calibration graph. Accuracy about **±25%**.

| Rebound number | Quality (class) |
|---|---|
| > 40 | Very good |
| 30–40 | Good |
| 20–30 | Fair |
| < 20 | Poor |

## 7. Ultrasonic pulse velocity (UPV) test ⭐⭐

IS 13311 (**Part 1**). Sound pulse concrete vazhiyaa anuppi **time** alakkanum.

**V = L ÷ t**

- Couplant (grease) on both faces.
- **Direct** (opposite faces, best), semi-direct, indirect (same face).
- Crack or void irundhaa pulse suthi poganum → time adhigam → velocity kammi. Finds cracks, voids, honeycombing.

| Velocity, km/s | Quality |
|---|---|
| > 4.5 | Excellent |
| 3.5–4.5 | Good |
| 3.0–3.5 | Medium |
| < 3.0 | Doubtful |

**Example (AI practice):** L = 300 mm, t = 75 μs → 0.3 ÷ 0.000075 = 4000 m/s = **4 km/s**, good.

> **Newer codes:** IS 516, IS 13311 and IS 1199 have been reissued in parts since 2018 (UPV is now in IS 516 Part 5). The class and its questions use the older numbers. Learn the older numbers first.

## 8. Admixtures ⭐⭐

Cement, water, aggregate **thavira**, mixing-ku munnaadi or mixing-appo serkkura material. Fresh or hardened property-a maathum.

| | Chemical | Mineral |
|---|---|---|
| Form | Liquid or powder | Fine powder |
| Quantity | **Small** | **Large**, replaces cement |
| Code | **IS 9103** | IS 3812 (fly ash), IS 15388 (silica fume) |
| Examples | Plasticizer, superplasticizer, accelerator, retarder | Fly ash, GGBS, silica fume, rice husk ash |

### Plasticizer and superplasticizer

Cement grains clump aagi ulla water-a **trap** pannum. Admixture grains-a pirikkum → trapped water release → **water add pannaamale** flow.

| | Plasticizer | Superplasticizer |
|---|---|---|
| Other name | Water reducer | **High range** water reducer |
| Water cut | **5–15%** | Up to **30%** (PCE more) |
| Dose, % of cement | 0.1–0.4 | 0.5–2 |
| Main example | **Lignosulphonate** (paper industry by-product) | **SMF, SNF, PCE**, modified lignosulphonate |
| Use | General work, RMC | Pumped, high strength, **SCC (mostly PCE)** |

Slump gain 30–60 minutes-la poidalaam, so site-la late-aa add pannuvaanga.

### Accelerator and retarder

| | Accelerator | Retarder |
|---|---|---|
| Job | Fast setting, early strength | Slow setting |
| Weather | **Cold** | **Hot** |
| Use | Emergency repair, early formwork removal | Long distance RMC, large pours (no cold joint) |
| Main example | **Calcium chloride**, max about **2%** | **Gypsum** (in cement), **sugar** |
| Others | Calcium formate, calcium nitrate, triethanolamine, sodium silicate | Starch, sodium gluconate, tartaric and citric acid, borax, zinc oxide |
| Danger | Chloride **corrodes steel**; **not in prestressed** concrete | Overdose delays setting too much |

> ⚠️ **Sugar dose.** The board says 0.5% sugar delays setting by 4 hours. [A college lecture note](https://www.paaet.edu.kw/media/ecydajjn/retarding-admixture.pdf) gives **0.05%** for about 4 hours, and says 0.2–1% **prevents** setting. The decimal probably slipped. Ask the teacher; for now learn 0.05%.

## 9. Mineral admixtures ⭐⭐

**Pozzolana:** silica or alumina material; thaniyaa cement maadhiri velai seiyaadhu.

**Pozzolana + Ca(OH)₂ + water → C-S-H gel**

Weak, soluble Ca(OH)₂ → strong gel aagudhu. So low heat, less permeability, better sulphate resistance, aana **early strength slow**.

- Natural: volcanic ash, diatomaceous earth, pumicite. Artificial: fly ash, silica fume, rice husk ash, metakaolin, surkhi.

| Material | Source | Key values |
|---|---|---|
| **GGBS** | **Iron** blast furnace | Slag cement (IS 455) 25–70%; marine, mass concrete |
| **Fly ash** | **Thermal power plant** (coal) | PPC (IS 1489) **15–35%**; round grains improve workability |
| **Silica fume** (micro silica) | Silicon, ferrosilicon industry | > 85% SiO₂, 0.1–0.15 μ, **100 times finer** than cement, dose 5–10% |
| **Rice husk ash** | Burnt at 500–700 °C | 85–95% silica, replaces 10–20% |

- Fly ash **Class F**: low lime (anthracite, bituminous coal). **Class C**: high lime (lignite), itself cementitious.
- Silica fume and RHA **increase** water demand → use a superplasticizer. Fly ash **reduces** it.

## 10. Extra facts from the exam questions

- **No-fines concrete** = lightweight concrete (no sand).
- **Self-compacting concrete:** filling ability and passing ability.
- Before the setting time test, find **consistency**.
- Cold weather **delays both setting and hardening**.
- Bleeding → **pores inside** and **lower strength**.

All 17 are in the [question page](../../11_PYQ_Collection/Unit_01_Concrete_Technology.md#class-10-exam-paper-questions).

## 11. TNPSC focus

- 2P/πLD, f_cr = 0.7√f_ck, V = L/t.
- Codes: cube 516, split 5816, UPV 13311-1, hammer 13311-2, admixtures 9103.
- 0.8 cube, ±15%, 85% and 75%, 10%.
- Source of each mineral admixture; use of each chemical admixture.

## 12. Common mistakes

- Split tensile area-ku πD²/4 podradhu. Broken face **rectangle**: L × D.
- Formula-la **2** or **π** vidradhu. Check: standard cylinder, 70.7 kN gives 1 N/mm².
- Part 1 and Part 2 swap. **U**PV = Part **1**, hammer = Part **2**.
- Accelerator hot weather-ku nu mark pannuradhu. Hot = **retarder**.

## 13. Topics that need more preparation

Split tensile and flexure numericals with unit change (kN → N), and which admixture suits which job.

## 14. Active recall (answer without notes, in your own words)

1. Vertical-aa press pannaa, cylinder yen horizontal tension-la odaiyudhu? Area yen L × D?
2. P = 212 kN, standard cylinder. Split tensile strength?
3. 150 mm beam, span 600, P = 27 kN, crack a = 180 mm. Strength?
4. Path 400 mm, time 125 μs. Velocity, quality?
5. Hot day-la 2 hours thoorathula RMC varudhu. Edhu admixture? Yen?

<details><summary>Check questions 2, 3 and 4</summary><p>2: 212 ÷ 70.7 = <b>3.0 N/mm²</b>.<br>3: a is between 170 and 200, so 3Pa/bd² = 3 × 27000 × 180 ÷ 3375000 = <b>4.32 N/mm²</b>.<br>4: 0.4 ÷ 0.000125 = <b>3.2 km/s</b>, medium.</p></details>

## Change record

- 2026-12-31: created from the full Class 10 PDF (78 pages) and my split tensile images. Checked with IS 516:1959, IS 5816:1999, IS 13311 (Part 1):1992 and copies of IS 456:2000. Additions: proof of 2/π, flexure derivation, line diagram, reasons for cube and cylinder. Flags: horizontal split drawn in the image, sugar 0.5% or 0.05%, plywood or hardboard strip. Core, pull-out slides and class questions 12, 14, 16, 18 are not in the PDF.
