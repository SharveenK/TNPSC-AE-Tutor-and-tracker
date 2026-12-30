# Formula Book – Unit 1: Building Materials and Construction Practices

_Last Updated: 2026-12-30_ · [Master index](../Master_Formula_Index.md) · [Unit 10 formulas](Unit_10_Project_Management_and_Estimation.md) · [🏠 Home](../../README.md)

**Mind maps and tables:** [Types of cement](#106-types-of-cement-mind-map-and-table) · [Tests on cement](#106-tests-on-cement-mind-map-and-table) · [Aggregates](#105-aggregates-mind-map-and-table) · [Bulking of sand](#105-bulking-of-sand-mind-map-and-table)

## 1.06 Cement chemistry (Class 1)

### F1.1 Calcination of limestone

**CaCO₃ → CaO + CO₂ (100 kg → 56 kg + 44 kg)**

| Symbol | Meaning | Unit |
|---|---|---|
| CaCO₃ | Calcium carbonate (limestone) | kg |
| CaO | Calcium oxide (quick lime) | kg |
| CO₂ | Carbon dioxide, goes out | kg |

- **Use:** finding the lime from a given weight of limestone.
- **Conditions:** pure CaCO₃. For real limestone, multiply by its purity.
- **Derivation:** molar masses: Ca 40 + C 12 + O₃ 48 = 100; Ca 40 + O 16 = 56; C 12 + O₂ 32 = 44.
- **Example (AI practice):** 1000 kg limestone, 90% pure → 1000 × 0.90 × 0.56 = **504 kg CaO**.
- **Application:** cement plant and lime kiln raw material planning.
- **Shortcut:** lime = 56% of pure limestone.
- **Watch out:** CaO + H₂O → Ca(OH)₂ is slaking, not calcination.

### F1.2 Lime saturation factor (LSF)

**LSF = (CaO − 0.7 SO₃) ÷ (2.8 SiO₂ + 1.2 Al₂O₃ + 0.65 Fe₂O₃)**

| Symbol | Meaning | Unit |
|---|---|---|
| CaO, SO₃, SiO₂, Al₂O₃, Fe₂O₃ | Oxide content of the cement | % by mass |
| LSF | Lime saturation factor | no unit |

- **Use:** checking whether lime is right for the silica, alumina and iron present.
- **Conditions:** IS 269:2015 limits: OPC 33 and 43 **0.66–1.02**; OPC 43S, 53 and 53S **0.80–1.02**.
- **Example (AI practice):** CaO 63, SO₃ 2, SiO₂ 21, Al₂O₃ 6, Fe₂O₃ 3 → (63 − 1.4) ÷ (58.8 + 7.2 + 1.95) = 61.6 ÷ 67.95 = **0.91**, within limits.
- **Shortcut:** LSF above 1.02 means extra free lime, so the cement becomes unsound.
- **Watch out:** the class PDF gives only the key 0.66–1.02 (MCQ 37). The equation is from the standard, not from the slide.

## 1.06 Hydration and water (Class 3)

### F1.3 Water for hydration ⭐

**W = 0.23 C + 0.15 C = 0.38 C**

| Symbol | Meaning | Unit |
|---|---|---|
| W | Water for complete hydration | kg (= litres) |
| C | Mass of cement | kg |
| 0.23 | Bound water, for the chemical reaction | ratio |
| 0.15 | Gel water, fills gel pores | ratio |

- **Exam focus:** the class paper question on total water has key 38%.
- **Use:** any question on bound water, gel water or complete hydration.
- **Example (AI practice):** 1 bag, 50 kg → 11.5 + 7.5 = **19 litres**.
- **Application:** water above 0.38 leaves capillary pores and reduces strength.
- **Watch out:** chemical reaction only = 23%. Complete hydration = 38%.

### F1.4 Water–cement ratio and strength (Abrams' law) ⭐

**w/c = mass of water ÷ mass of cement; S = A ÷ B^(w/c)**

| Symbol | Meaning | Unit |
|---|---|---|
| w/c | Water–cement ratio | no unit |
| S | Compressive strength | N/mm² |
| A, B | Constants for the material, age and test | A in N/mm², B no unit |

- **Use:** finding water per bag, or comparing the strength of two mixes.
- **Conditions:** concrete must be **fully compacted**. Common w/c is 0.40 to 0.60.
- **Example (AI practice):** w/c 0.45, 50 kg bag → 0.45 × 50 = **22.5 litres**.
- **Shortcut:** w/c up, strength down.
- **Watch out:** w/c is by **mass**, not by volume.

### F1.5 Heat of hydration

**Q = q × m**

| Symbol | Meaning | Unit |
|---|---|---|
| Q | Total heat | cal (or J) |
| q | Heat per gram, about 120 cal/g (about 500 J/g) | cal/g (or J/g) |
| m | Mass of cement | g |

- **Use:** estimating heat in mass concrete.
- **Example (AI practice):** 50 kg bag → 120 × 50,000 = 60,00,000 cal = **6000 kcal** (about 25 MJ).
- **Conditions:** OPC, complete hydration. 1 cal = 4.186 J.
- **Application:** explains low heat cement for dams.
- **Watch out:** convert kg to g first.

## 1.06 Fineness and strength (Class 3)

### F1.6 Specific surface area (fineness) ⭐

**S.S.A. = surface area ÷ mass = 6 ÷ (ρ d)**

| Symbol | Meaning | Unit |
|---|---|---|
| S.S.A. | Specific surface area | m²/kg (or cm²/g) |
| ρ | Density of particle (cement about 3150) | kg/m³ |
| d | Particle diameter | m |

- **Exam focus:** unit of fineness (area ÷ mass) is asked in the class paper questions.
- **Use:** comparing fineness, or converting units.
- **Conditions:** 6 ÷ (ρ d) is for spheres of one size. Minimum for OPC is **225 m²/kg = 2250 cm²/g** (IS 269:2015).
- **Derivation:** πd² ÷ (ρ πd³/6) = 6 ÷ (ρ d).
- **Example (AI practice):** 300 m²/kg = 300 × 10 = **3000 cm²/g**. If particle size is halved, S.S.A. becomes **double**.
- **Shortcut:** 1 m²/kg = 10 cm²/g.
- **Watch out:** 2250 goes with cm²/g, 225 goes with m²/kg.

### F1.7 Compressive strength of cement cube ⭐

**f = P ÷ A**

| Symbol | Meaning | Unit |
|---|---|---|
| f | Compressive strength | N/mm² (= MPa) |
| P | Load at failure | N |
| A | Face area of the 70.6 mm cube, about 5000 mm² | mm² |

- **Use:** finding the strength or grade of cement from a cube test.
- **Conditions:** 1:3 mortar cube, 7.06 cm side. 28-day strength gives the grade.
- **Example (AI practice):** cube fails at 225 kN → 2,25,000 ÷ 5000 = **45 N/mm²**. It meets the 28-day minimum for OPC 43.
- **Shortcut:** strength in MPa × 5 = load in kN. For 53 MPa, load = 265 kN.
- **Watch out:** a cement cube is 70.6 mm; a **concrete** cube is 150 mm (area 22,500 mm²).

### Compare: two orders of Bogue's compounds

| Question | Order |
|---|---|
| Heat of hydration | C₃A > C₃S > C₄AF > C₂S |
| Rate of hydration | C₃A > C₄AF > C₃S > C₂S |

## 1.06 Types of cement: mind map and table

<div class="map"><p class="root"><b>OPC = clinker + gypsum</b> Change one thing and you get another cement.</p><ul><li><p><b>Change the compounds</b> The kiln mix changes.</p><ul><li><b>Rapid hardening</b> C₃S up, finer. Road repair.</li><li><b>Low heat</b> C₂S up, C₃S and C₃A down. Dams.</li><li><b>Sulphate resisting</b> C₃A 5% or less. Sewers, canal lining.</li></ul></li><li><p><b>Add something</b> Mixed or ground with clinker.</p><ul><li><b>PPC</b> Pozzolana 15–35%. Dams, marine.</li><li><b>Slag</b> GGBS 25–70%. Marine.</li><li><b>Hydrophobic</b> Oleic acid 0.1–0.5%. Humid storage.</li><li><b>Coloured</b> Pigment 5–10%. Flooring.</li></ul></li><li><p><b>Reduce something</b> One ingredient is kept low.</p><ul><li><b>Quick setting</b> Less gypsum. Underwater, grouting.</li><li><b>White</b> Iron oxide 1% or less. Tile joints.</li></ul></li><li><p><b>Change the raw material</b> Not made from this clinker.</p><ul><li><b>High alumina</b> Limestone + bauxite, fused. Furnaces.</li></ul></li></ul></div>

**What changes and where to use it**

| Cement | What changes | Use |
|---|---|---|
| OPC | Clinker + gypsum 2–3% | Buildings |
| PPC | Pozzolana 15–35% | Dams, marine |
| Rapid hardening | C₃S up (60%), finer | Road repair |
| Low heat | C₂S up; C₃S, C₃A down | Dams |
| Sulphate resisting | C₃A 5% or less | Sewers, canals |
| Slag | GGBS 25–70% | Marine works |
| High alumina | Limestone + bauxite | Furnaces |
| Quick setting | Less gypsum | Underwater |
| White | Iron oxide 1% or less | Tile joints |
| Coloured | Pigment 5–10% | Flooring |
| Hydrophobic | Oleic acid 0.1–0.5% | Humid storage |

**IS code and the number to remember**

| Cement | IS code | Number |
|---|---|---|
| OPC | 269 | 2250 cm²/g |
| PPC | 1489 | 15–35% |
| Rapid hardening | 8041 | 3250 cm²/g; 16 MPa (1 day) |
| Low heat | 12600 | 65 and 75 cal/g |
| Sulphate resisting | 12330 | C₃A 5% |
| Slag | 455 | 25–70% |
| High alumina | 6452 | 30 MPa (1 day) |
| White | 8042 | Iron oxide 1% |
| Hydrophobic | 8043 | 0.1–0.5% |

**Setting time: each bar runs from initial to final setting**

<div class="span"><p><b>Quick setting</b> <span>5 min to 30 min</span><i><i style="margin-left:0.0%;width:31.6%"></i></i></p><p><b>OPC, RHC, PPC</b> <span>30 min to 10 h</span><i><i style="margin-left:31.6%;width:52.9%"></i></i></p><p><b>Low heat</b> <span>60 min to 10 h</span><i><i style="margin-left:43.9%;width:40.7%"></i></i></p><p><b>Masonry</b> <span>90 min to 24 h</span><i><i style="margin-left:51.0%;width:49.0%"></i></i></p><p><b>High alumina</b> <span>3.5 h to 5 h</span><i><i style="margin-left:66.0%;width:6.3%"></i></i></p></div>

The time scale is squeezed, so compare start and end points, not bar lengths. High alumina **starts late but finishes fast**. Details: [Class 4](../../01_Subjects/Unit_01_Building_Materials_and_Construction/04_Concrete_Technology_Class_04.md)

## 1.06 Types of cement (Class 4)

### F1.8 Heat of hydration units

**kJ/kg = cal/g × 4.186**

| Symbol | Meaning | Unit |
|---|---|---|
| cal/g | Heat per gram, class unit | cal/g |
| kJ/kg | Heat per kilogram, code unit | kJ/kg |

- **Use:** matching the class limits of low heat cement with the code limits.
- **Conditions:** 1 cal = 4.186 J. J/g and kJ/kg are the same number.
- **Example:** 65 cal/g × 4.186 = **272 kJ/kg** (7 days); 75 × 4.186 = **314 kJ/kg** (28 days). Both are the IS 12600 limits.
- **Application:** choosing cement for dams and large rafts.
- **Shortcut:** 65 → 75 cal/g goes with 272 → 314 kJ/kg.
- **Watch out:** these are **maximum** limits, not minimum.

## 1.06 Tests on cement: mind map and table

<div class="map"><p class="root"><b>One cement sample</b> Group the lab tests by apparatus, not by name.</p><ul><li><p><b>Vicat apparatus</b> Same stand, three attachments.</p><ul><li><b>10 mm plunger</b> Consistency. Stops 5–7 mm from bottom.</li><li><b>1 mm square needle</b> Initial setting. Stops 5 mm from bottom.</li><li><b>Annular ring needle</b> Final setting. Ring leaves no mark.</li></ul></li><li><p><b>Le Chatelier</b> Same name, two tools.</p><ul><li><b>Mould</b> Soundness. 10 mm or less. Free lime only.</li><li><b>Flask</b> Specific gravity, with kerosene. 3.15.</li><li><b>Autoclave instead</b> Finds free lime and magnesia. 0.8% or less.</li></ul></li><li><p><b>1 : 3 mortar</b> Cement + Ennore sand.</p><ul><li><b>70.6 mm cube</b> Compressive strength. 3, 7, 28 days.</li><li><b>Briquette</b> Tensile strength. Breaks at the neck.</li></ul></li><li><p><b>Dry powder</b> Fineness, no water needed.</p><ul><li><b>90 micron sieve</b> Residue 10% or less for OPC.</li><li><b>Blaine air test</b> Surface area 2250 cm²/g or more for OPC.</li></ul></li></ul></div>

**Test, apparatus and limit**

| Test | Apparatus | Limit (OPC) |
|---|---|---|
| Fineness | 90 μ sieve | Residue 10% or less |
| Fineness | Blaine | 2250 cm²/g or more |
| Consistency | Vicat, 10 mm plunger | 5–7 mm from bottom |
| Initial setting | Vicat, 1 mm needle | 30 min or more |
| Final setting | Vicat, annular ring | 10 h or less |
| Soundness | Le Chatelier mould | 10 mm or less |
| Soundness | Autoclave | 0.8% or less |
| Compressive | 70.6 mm cube | Grade at 28 days |
| Tensile | Briquette mould | 2.5 MPa at 7 days |
| Specific gravity | Le Chatelier flask | About 3.15 |

**Water for each test, with P = consistency**

| Test | Water | If P = 30% |
|---|---|---|
| Consistency | P | 30% of cement |
| Setting time | 0.85 P | 25.5% of cement |
| Soundness | 0.78 P | 23.4% of cement |
| Compressive | (P/4 + 3)% | 10.5% of cement + sand |
| Tensile | (P/5 + 2.5)% | 8.5% of cement + sand |

Details: [Class 5](../../01_Subjects/Unit_01_Building_Materials_and_Construction/05_Concrete_Technology_Class_05.md)

## 1.06 Tests on cement (Class 5)

### F1.9 Sieve residue ⭐

**Residue % = W_r ÷ W × 100**

| Symbol | Meaning | Unit |
|---|---|---|
| W_r | Mass left on the 90 micron sieve | g |
| W | Mass of cement taken | g |

- **Exam focus:** the teacher marked the 10% limit as a TNPSC point.
- **Use:** checking fineness by sieving.
- **Conditions:** 90 micron sieve. Class limits: OPC 10%, rapid hardening 5%, low heat 5%.
- **Example (AI practice):** 100 g sample, 8 g residue → **8%**, passes for OPC.
- **Application:** quick check of coarse particles.
- **Shortcut:** with a 100 g sample, grams left = %.
- **Watch out:** more residue means **coarser** cement. IS 4031 (Part 1):1996 uses 10 g.

### F1.10 Blaine air permeability

**S₂ ÷ S₁ = √(t₂ ÷ t₁)**

| Symbol | Meaning | Unit |
|---|---|---|
| S₁, S₂ | Specific surface of the reference and test cement | cm²/g (or m²/kg) |
| t₁, t₂ | Time for the same volume of air to pass | s |

- **Use:** comparing the fineness of two cements.
- **Conditions:** same apparatus, bed porosity, density and temperature.
- **Example (AI practice):** reference 2500 cm²/g takes 64 s; test cement takes 100 s → 2500 × 10/8 = **3125 cm²/g**.
- **Application:** checks the OPC minimum of 2250 cm²/g.
- **Shortcut:** 4 times the time = 2 times the surface.
- **Watch out:** more time means **finer** cement.

### F1.11 Standard consistency ⭐

**P = W_w ÷ W_c × 100**

| Symbol | Meaning | Unit |
|---|---|---|
| P | Standard (normal) consistency | % |
| W_w | Water that lets the plunger stop 5–7 mm from the bottom | g |
| W_c | Mass of dry cement | g |

- **Exam focus:** plunger 10 mm dia and 5–7 mm from the bottom are marked in class.
- **Use:** base value for the water in all other cement tests.
- **Conditions:** Vicat apparatus, 27 ± 2 °C. Usual range 25–35%.
- **Example (AI practice):** 400 g cement needs 120 g water → **P = 30%**.
- **Application:** first step in a cement testing lab.
- **Shortcut:** with 400 g cement, P = grams of water ÷ 4.
- **Watch out:** 5–7 mm from the bottom = 33–35 mm from the top.

### F1.12 Water for each cement test ⭐

**0.85 P · 0.78 P · (P/4 + 3)% · (P/5 + 2.5)%**

| Symbol | Meaning | Unit |
|---|---|---|
| 0.85 P | Setting time test | % of cement |
| 0.78 P | Le Chatelier soundness test | % of cement |
| P/4 + 3 | Compressive strength test | % of cement + sand |
| P/5 + 2.5 | Tensile strength test | % of cement + sand |

- **Exam focus:** the teacher gave this as the closing summary of the class.
- **Use:** finding the water for a test after P is known.
- **Conditions:** P in %. Mortar is 1:3 for both strength tests.
- **Example (AI practice):** P = 30%. Setting, 400 g cement: 25.5% → **102 g**. Soundness, 100 g: 23.4% → **23.4 g**. Cube, 200 + 600 = 800 g: 10.5% → **84 g**. Briquette, 800 g: 8.5% → **68 g**.
- **Application:** daily lab calculation.
- **Shortcut:** compressive "4 and 3", tensile "5 and 2.5".
- **Watch out:** for strength tests, multiply by **cement + sand**, not cement alone.

### F1.13 Le Chatelier expansion ⭐

**Expansion = L₂ − L₁**

| Symbol | Meaning | Unit |
|---|---|---|
| L₁ | Pointer distance after 24 h in water | mm |
| L₂ | Pointer distance after 3 h boiling and cooling | mm |

- **Exam focus:** 10 mm limit, and free lime only.
- **Use:** checking soundness.
- **Conditions:** OPC 33, 43, 53 limit **10 mm** (IS 269:2015). Autoclave limit 0.8%.
- **Example (AI practice):** L₁ = 14 mm, L₂ = 22 mm → **8 mm**, sound.
- **Application:** prevents delayed cracks in hardened concrete.
- **Shortcut:** subtract, then compare with 10.
- **Watch out:** Le Chatelier does not detect magnesia. Autoclave detects both.

### F1.14 Tensile strength of cement (briquette)

**f_t = P ÷ A**

| Symbol | Meaning | Unit |
|---|---|---|
| f_t | Direct tensile strength | N/mm² |
| P | Load at failure | N |
| A | Area at the neck, about 645 mm² (1 sq. inch) in the standard briquette | mm² |

- **Use:** finding tensile strength of 1:3 cement mortar.
- **Conditions:** failure at the neck. Class minimum: 2 N/mm² at 3 days, 2.5 N/mm² at 7 days.
- **Example (AI practice):** 1,680 N on 645 mm² → **2.6 N/mm²**, meets the 7-day value.
- **Application:** shows why concrete needs steel in tension.
- **Shortcut:** tensile is about 10–15% of compressive strength.
- **Watch out:** 2P ÷ πDL is the split test for a **concrete cylinder**. Neck area is a textbook value, not on the slide.

### F1.15 Specific gravity of cement ⭐

**G = W ÷ [(V₂ − V₁) × ρ_w]**

| Symbol | Meaning | Unit |
|---|---|---|
| G | Specific gravity | no unit |
| W | Mass of cement added to the flask | g |
| V₁, V₂ | Kerosene level before and after | mL (cm³) |
| ρ_w | Density of water, 1 | g/cm³ |

- **Exam focus:** 3.15 is marked as a TNPSC point.
- **Use:** mix design and checking adulteration.
- **Conditions:** Le Chatelier flask with kerosene, constant temperature.
- **Example (AI practice):** 64 g raises the level from 0.5 to 20.8 mL → 64 ÷ 20.3 = **3.15**.
- **Application:** absolute volume of cement in mix design.
- **Shortcut:** 1 bag of 50 kg has a solid volume of 50 ÷ 3150 = 0.0159 m³.
- **Watch out:** bulk density is 1440 kg/m³; solid particle density is 3150 kg/m³.

## 1.05 Aggregates: mind map and table

<div class="map"><p class="root"><b>Aggregate = 70–80% of concrete</b> Inert filler. Group it in four ways.</p><ul><li><p><b>Size</b> The border is the 4.75 mm sieve.</p><ul><li><b>Fine</b> 75 micron to 4.75 mm. Sand, M-sand.</li><li><b>Coarse</b> 4.75 to 75 mm. RCC 20 mm, PCC 40 mm.</li><li><b>Cyclopean</b> Above 75 mm.</li><li><b>All-in</b> Fine and coarse together.</li></ul></li><li><p><b>Shape</b> It decides voids and grip.</p><ul><li><b>Rounded</b> Least voids, least cement, poor grip.</li><li><b>Irregular</b> In between.</li><li><b>Angular</b> Most voids, more cement, best grip.</li><li><b>Flaky</b> Thickness below 0.6 of mean size.</li><li><b>Elongated</b> Length above 1.8 of mean size.</li></ul></li><li><p><b>Density</b> It decides the use.</p><ul><li><b>Light</b> Pumice, cinder. Insulation.</li><li><b>Normal</b> Sand, gravel. RCC.</li><li><b>Heavy</b> Barytes, magnetite. Radiation shield.</li></ul></li><li><p><b>Source</b> Where it comes from.</p><ul><li><b>Natural</b> River sand, gravel.</li><li><b>Manufactured</b> Crushed stone, M-sand, slag.</li><li><b>Recycled</b> Old concrete.</li></ul></li></ul></div>

**Voids by shape (class values)**

<div class="span"><p><b>Rounded</b> <span>32–33%</span><i><i style="margin-left:0%;width:66%"></i></i></p><p><b>Irregular</b> <span>35–38%</span><i><i style="margin-left:0%;width:76%"></i></i></p><p><b>Angular</b> <span>38–40%</span><i><i style="margin-left:0%;width:80%"></i></i></p></div>

More voids need more cement paste. Each bar is drawn to the upper value, with full width = 50%.

**Four moisture conditions**

| Condition | Pores / surface | Effect on mix |
|---|---|---|
| Oven dry | Empty / dry | Absorbs most water |
| Air dry | Partly full / dry | Absorbs some water |
| **SSD** | **Full / dry** | **No change** |
| Wet | Full / wet | Adds water |

Details: [Class 6](../../01_Subjects/Unit_01_Building_Materials_and_Construction/06_Concrete_Technology_Class_06.md)

## 1.05 Aggregates: moisture and shape (Class 6)

### F1.16 Moisture content of aggregate ⭐

**Moisture % = (W₂ − W₁) ÷ W₁ × 100**

| Symbol | Meaning | Unit |
|---|---|---|
| W₁ | Oven-dry weight | g |
| W₂ | Wet weight | g |

- **Exam focus:** the teacher boxed this formula in class.
- **Use:** finding the water already present in sand or jalli.
- **Conditions:** dry in an oven at 100–110 °C to constant weight.
- **Example (AI practice):** wet 525 g, dry 500 g → 25 ÷ 500 = **5%**.
- **Application:** daily site check before batching.
- **Shortcut:** wet weight = dry weight × (1 + moisture).
- **Watch out:** divide by the **dry** weight, not the wet weight.

### F1.17 Water absorption and free surface water

**Absorption % = (W_SSD − W₁) ÷ W₁ × 100; free water % = total moisture % − absorption %**

| Symbol | Meaning | Unit |
|---|---|---|
| W_SSD | Weight in saturated surface dry condition | g |
| W₁ | Oven-dry weight | g |

- **Use:** separating the water inside pores from the water on the surface.
- **Conditions:** all percentages on oven-dry weight.
- **Example (AI practice):** OD 1000 g, SSD 1010 g, site weight 1040 g → absorption 1%, total 4%, free water **3%**.
- **Application:** only free water changes the w/c ratio.
- **Shortcut:** a negative answer means the aggregate will **absorb** water from the mix.
- **Watch out:** the slide names absorption but does not give this formula. It is the standard definition (IS 2386 Part 3).

### F1.18 Mixing water correction ⭐

**Water to add = W_d − f × A; wet aggregate to weigh = A × (1 + f)**

| Symbol | Meaning | Unit |
|---|---|---|
| W_d | Design water | kg |
| A | Aggregate weight on SSD basis | kg |
| f | Free surface water, as a decimal | no unit |

- **Use:** keeping the w/c ratio correct when aggregate is wet.
- **Conditions:** f is taken on SSD weight. For dry aggregate, f is negative, so water is added.
- **Example (AI practice):** W_d 180 kg, sand 700 kg, f = 3% → water 180 − 21 = **159 kg**, sand **721 kg**.
- **Application:** batching plant correction after rain.
- **Shortcut:** water removed = sand added, so the total weight does not change.
- **Watch out:** wet aggregate means **deduct** water. The working is an addition; the slide states only the rule.

### F1.19 Flaky and elongated limits ⭐

**Flaky: t < 0.6 d_m · Elongated: L > 1.8 d_m**

| Symbol | Meaning | Unit |
|---|---|---|
| t | Thickness (least dimension) | mm |
| L | Length (greatest dimension) | mm |
| d_m | Mean size = average of passing and retained sieve | mm |

- **Exam focus:** the teacher wrote both forms, 3/5 and 9/5.
- **Use:** deciding whether a particle is flaky or elongated.
- **Conditions:** not for sizes below 6.3 mm (IS 2386 Part 1). Index % = weight of such particles ÷ total weight × 100.
- **Example (AI practice):** passes 20, retained 16 mm → d_m = 18; flaky if t < **10.8 mm**, elongated if L > **32.4 mm**.
- **Application:** accepting jalli for concrete and roads.
- **Shortcut:** 1.8 is 3 times 0.6.
- **Watch out:** flaky uses **thickness**, elongated uses **length**.

### F1.20 Angularity number

**AN = 67 − 100 W ÷ (C × G) = voids % − 33**

| Symbol | Meaning | Unit |
|---|---|---|
| W | Mean weight of aggregate in the cylinder | g |
| C | Weight of water that fills the cylinder | g |
| G | Specific gravity of the aggregate | no unit |

- **Use:** measuring how angular an aggregate is.
- **Conditions:** standard compaction, IS 2386 (Part 1). Rounded gravel has 33% voids and 67% solids.
- **Example (AI practice):** W 4860 g, C 3000 g, G 2.7 → 67 − 60 = **7**.
- **Application:** comparing workability of crushed aggregates.
- **Shortcut:** 0 = rounded; usual range 0 to 11 (textbook).
- **Watch out:** only the name is in the class PDF. The formula is from the code.

## 1.05 Bulking of sand: mind map and table

<div class="map"><p class="root"><b>Bulking needs water and air together</b> A thin water film keeps sand grains apart.</p><ul><li><p><b>When</b> Look at the voids.</p><ul><li><b>Dry sand</b> Only air. No bulking.</li><li><b>Moist sand</b> Water and air. Bulking, maximum at 4–6% moisture.</li><li><b>Saturated sand</b> Only water. No bulking.</li></ul></li><li><p><b>Why</b> Surface tension of water.</p><ul><li><b>Fine sand</b> More surface, more film, more bulking.</li><li><b>Coarse sand</b> Less surface, less bulking.</li></ul></li><li><p><b>Test</b> Cylinder, add water, stir.</p><ul><li><b>H₁</b> Moist height, bigger.</li><li><b>H₂</b> Saturated height, same as dry volume.</li><li><b>Divide by H₂</b> Never by H₁.</li></ul></li><li><p><b>Effect</b> Only in volume batching.</p><ul><li><b>Problem</b> Less real sand, lower strength.</li><li><b>Fix</b> Add extra volume, or batch by weight.</li></ul></li></ul></div>

**Bulking by type of sand (class values)**

<div class="span"><p><b>Fine</b> <span>20–40%</span><i><i style="margin-left:50%;width:50%"></i></i></p><p><b>Medium</b> <span>15–25%</span><i><i style="margin-left:37.5%;width:25%"></i></i></p><p><b>Coarse</b> <span>10–15%</span><i><i style="margin-left:25%;width:12.5%"></i></i></p></div>

Each bar runs from the lower to the upper value, with full width = 40%.

Details: [Class 7](../../01_Subjects/Unit_01_Building_Materials_and_Construction/07_Concrete_Technology_Class_07.md)

## 1.05 Bulking of sand (Class 7)

### F1.21 Percentage bulking ⭐

**Bulking % = (H₁ − H₂) ÷ H₂ × 100**

| Symbol | Meaning | Unit |
|---|---|---|
| H₁ | Height (or volume) of moist sand | mm (or mL) |
| H₂ | Height (or volume) after full saturation | mm (or mL) |

- **Exam focus:** the teacher starred this formula and wrote it a second time as (h − h′)/h′.
- **Use:** field test of sand before volume batching.
- **Conditions:** sand must be fully saturated and stirred. Saturated volume = dry volume (IS 2386 Part 3).
- **Example (AI practice):** H₁ 200 mm, H₂ 160 mm → 40 ÷ 160 = **25%**.
- **Application:** checking a sand load on site.
- **Shortcut:** with a 200 mL start, bulking = 200/Y − 1.
- **Watch out:** dividing by H₁ gives 20%, a common wrong option.

### F1.22 Bulking factor and volume correction ⭐

**Bulking factor = V_moist ÷ V_dry = 1 + b; V_moist = V_dry × (1 + b)**

| Symbol | Meaning | Unit |
|---|---|---|
| V_moist | Volume of moist sand to measure | L or m³ |
| V_dry | Dry sand volume in the mix | L or m³ |
| b | Bulking, as a decimal | no unit |

- **Use:** finding how much moist sand to put in the box.
- **Conditions:** volume batching only.
- **Example (AI practice):** 1:2:4, 1 bag = 35 L, b = 25% → dry sand 70 L; measure 70 × 1.25 = **87.5 L**.
- **Application:** farma box size on small sites.
- **Shortcut:** need moist volume → multiply; need actual sand → divide.
- **Watch out:** without correction, 70 L moist sand has only 70 ÷ 1.25 = 56 L, so the mix becomes 1:1.6:4.

Sources: [Class 1](../../01_Subjects/Unit_01_Building_Materials_and_Construction/01_Concrete_Technology_Class_01.md) · [Class 2](../../01_Subjects/Unit_01_Building_Materials_and_Construction/02_Concrete_Technology_Class_02.md) · [Class 3](../../01_Subjects/Unit_01_Building_Materials_and_Construction/03_Concrete_Technology_Class_03.md) · [Class 4](../../01_Subjects/Unit_01_Building_Materials_and_Construction/04_Concrete_Technology_Class_04.md) · [Class 5](../../01_Subjects/Unit_01_Building_Materials_and_Construction/05_Concrete_Technology_Class_05.md) · [Class 6](../../01_Subjects/Unit_01_Building_Materials_and_Construction/06_Concrete_Technology_Class_06.md) · [Class 7](../../01_Subjects/Unit_01_Building_Materials_and_Construction/07_Concrete_Technology_Class_07.md)
