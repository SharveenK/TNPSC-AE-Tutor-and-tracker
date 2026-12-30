# Formula Book – Unit 10: Project Management and Estimation

_Last Updated: 2026-12-30_ · [Master index](../Master_Formula_Index.md) · [🏠 Home](../../README.md)

## 10.11 Estimating basics

### F10.1 Approximate cost (area basis)

**Cost = Area × Rate per unit area**

| Symbol | Meaning | Unit |
|---|---|---|
| Area | Built-up / plinth area | m² (or sq.ft) |
| Rate | Cost per unit area | ₹/m² (or ₹/sq.ft) |

- **Conditions:** rough / preliminary estimate only; rate taken from similar recent buildings.
- **Example (class):** 1000 sq.ft × ₹1500/sq.ft = ₹15,00,000.
- **Application:** project eduthu pannalaama nu quick decision.
- **Shortcut:** units match aaganum: sq.ft × ₹/sq.ft or m² × ₹/m². (1 m² = 10.764 sq.ft)
- **Watch out:** this is only a rough cost. A detailed estimate is the accurate one.

### F10.2 Quantities for taking off

| Quantity | Formula | Unit | Example items |
|---|---|---|---|
| Volume | L × B × D | m³ | Earthwork excavation, concrete |
| Area | L × B | m² | Painting, flooring |
| Running length | L | m (running metre) | Pipe laying |
| Count | – | Nos | Wash basins, closets |

- **Solved example (AI practice):** footing trench 10 m long, 0.9 m wide, 1.2 m deep → excavation = 10 × 0.9 × 1.2 = **10.8 m³**.
- **Detailed estimate item cost** = Quantity × Unit rate; total = sum of all item costs.
- **Symbols:** L = length, B = breadth, D = depth or thickness (all in m).
- **Use:** finding the unit and quantity of any item from the drawing. 3 dimensions → m³, 2 → m², 1 → m, count → Nos.
- **Watch out:** decimal slips. Do a rough check: 10 × 0.9 × 1.2 must be a little more than 10.

Source: [Estimating Class 1 notes](../../01_Subjects/Unit_10_Project_Management_and_Estimation/01_Estimating_Class_01.md)

## 10.11 Analysis of rates and lead statement (Class 2)

### F10.3 Rate analysis (rate per unit of an item)

**Rate per unit = [Σ (material qty × rate) + Σ (labour nos × wage) + contractor's profit] ÷ quantity of the item**

| Symbol | Meaning | Unit |
|---|---|---|
| Material qty × rate | Each material from standard data book × SOR rate | ₹ |
| Labour nos × wage | Mazdoor / mason etc. × daily wage | ₹ |
| Contractor's profit | **10%** (class value) | ₹ |

- **Conditions:** quantities from TN PWD Standard Data Book (or observed data for new items); rates from current SOR.
- **Example (class, TN PWD data 3.1.16, dispersion trench, 1 No):** 14.4 m³ × ₹149 + 14.4 m³ × ₹645 + 1.8 m³ × ₹480 + 17 × ₹145 + 2 × ₹341 = ₹15,444.60; + profit (slide ₹614.34) = **₹16,058.94 per No**. (Slide's profit figure is not 10% of the subtotal; learn the method, not this total.)
- **Abstract estimate item cost** = quantity (detailed estimate) × rate (SOR). Total cost = Σ item costs. Class: 30 m³ × ₹1000 = ₹30,000.
- **Shortcut:** labour ≈ 25% of total cost; contractor's profit 10% (class values).
- **Use:** finding the rate for one unit of an item from materials and labour.
- **Watch out:** divide by the quantity at the end if the data is for more than one unit.

### F10.4 Lead statement: cost per unit

**Total cost per unit at site = Cost at source + Lead × Conveyance rate**

| Symbol | Meaning | Unit |
|---|---|---|
| Cost at source | First cost of material at quarry/depot | ₹/unit |
| Lead | Distance from source to site | km |
| Conveyance rate | Cost per km per unit | ₹/km/unit |

- **Condition:** lead statement needed when material comes from **more than 8 km (5 miles)**. Loading, unloading, stacking charges are also included where applicable.
- **Example (class):** rough stone 250 + 25 × 5 = **₹375/m³**; sand 12 + 20 × 4 = **₹92/m³**.
- **Watch out:** do not mix this lead with the earthwork standard lead of 30 m. Mann 30 metre, material 8 kilometre.

## 10.11 Methods of estimation and quantities (Class 3)

### F10.5 Centre line method

**Total centre line length L = Σ centre line lengths − n_T × (t/2)**

For one rectangular room (internal L_i × B_i): **L = 2 [(L_i + t) + (B_i + t)]**

**Quantity = L × b × h** (masonry, m³) or **L × B_f × d** (foundation excavation/concrete, m³)

| Symbol | Meaning | Unit |
|---|---|---|
| t | Wall thickness | m |
| n_T | Number of T-junctions (cross walls) | – |
| b, h | Wall breadth, height | m |
| B_f, d | Foundation breadth, depth | m |

- **Conditions:** best for symmetric/regular buildings; deduct t/2 at **each T-junction**, nothing at L-corners.
- **Example (class):** room 5 × 4 m, t = 0.3 m, h = 4 m → L = 19.2 m; BW = 19.2 × 0.3 × 4 = 23.04 m³; deduct door 2.5 × 0.3 × 2.1 = 1.575 and 2 windows 1.5 × 0.3 × 1.5 × 2 = 1.35 → **net 20.115 m³**.
- **Example (class):** earthwork, room 4.2 × 3.6 m, t = 0.3, B_f = 0.9, d = 1 → L = 16.8 m → **15.12 m³**.
- **Use:** one total wall length for a whole building; mainly regular shapes.
- **Watch out:** deduct t/2 only at T-junctions. At L-corners deduct nothing.

### F10.6 Long wall – short wall method

**Long wall (out-to-out) = c/c length + t/2 + t/2 = c/c + t**
**Short wall (in-to-in) = c/c length − t/2 − t/2 = c/c − t**

- **Conditions:** any shape (regular or irregular); used by TN PWD.
- **Example (class):** room 3 × 5 m internal, t = 0.3, h = 3.5 → long 5.6 m × 2, short 3 m × 2 → 17.2 m → BW = 17.2 × 0.3 × 3.5 = **18.06 m³** (same length as centre line method).
- **Shortcut:** Long = Larger (+t), Short = Smaller (−t).
- **Symbols:** c/c = centre to centre length of that wall (m), t = wall thickness (m).
- **Use:** finding wall lengths when long and short walls are measured separately.
- **Watch out:** do not add t to both walls. Only the long wall gets + t.

### F10.7 Net quantity with deductions

**Net quantity = Gross quantity − Σ (No × l × b × h of openings to be deducted)**

- Masonry: openings **≤ 0.1 m²** not deducted; ends of beams/posts/rafters ≤ **500 cm²** section not deducted.
- Plastering: **≤ 0.5 m²** no deduction; **0.5–3 m²** deduct one face; **> 3 m²** deduct both faces and add jambs, soffits, sills (IS 1200 Part 12).
- **Symbols:** No = number of openings, l × b × h = length, breadth and height of each opening (m). Quantity in m³ (masonry) or m² (plaster).
- **Use:** any wall with doors and windows.
- **Example (AI practice):** gross 23.04 m³, door 2.5 × 0.3 × 2.1 = 1.575 m³ → net = **21.465 m³**.
- **Watch out:** masonry limit is 0.1 m², plaster limit is 0.5 m². They are different rules.

### F10.8 Plastering / painting area

**Area = l × h × (number of faces)**, unit m² (thickness given in specification, not in the quantity)

- **Example (class):** 6 m × 5 m wall, both sides = 6 × 5 × 2 = **60 m²**. PYQ: 4 m × 3 m, two faces = **24 m²**.
- **Symbols:** l = length of wall (m), h = height of wall (m).
- **Use:** plastering, painting, pointing and white washing.
- **Watch out:** the unit is m², not m³. Read whether one face or both faces are asked.

### F10.9 RCC slab with projection

**V = (L_ext + 2p) × (B_ext + 2p) × t_s**

| Symbol | Meaning | Unit |
|---|---|---|
| L_ext, B_ext | External dimensions of room (incl. walls) | m |
| p | Projection all around | m |
| t_s | Slab thickness | m |

- **Example (class homework, solved in Class 4):** (4 + 0.4) × (5 + 0.4) × 0.175 = 4.4 × 5.4 × 0.175 = **4.158 m³**.
- **Use:** RCC roof slab that projects beyond the outer wall.
- **Watch out:** add the projection on both sides (2p), and use external dimensions.

## 10.11 Task work and units (Class 4)

### F10.10 Labour required from out-turn

**No. of labourers = Quantity of work ÷ (out-turn per person per day × no. of days)**

- **Example (class PYQ):** disposal of 28.3 m³ surplus earth, out-turn 2.83 m³/person/day, 1 day → 28.3 ÷ 2.83 = **10 mazdoors**.
- **Values:** excavation rock 1, hard soil 2, ordinary soil 3 m³; BW superstructure (CM/LM) 1 m³; BW arches 0.55 m³ (classroom values; full table in [Class 4 notes](../../01_Subjects/Unit_10_Project_Management_and_Estimation/04_Estimating_Class_04.md#6-task-work--out-turn-of-labour)).
- **Standard lead = 30 m, standard lift = 1.5 m** (earthwork).
- **Symbols:** quantity of work in m³ or m²; out-turn = work done by one person in an 8-hour day.
- **Use:** finding how many masons or labourers are needed.
- **Watch out:** arches use 0.55 m³, not the superstructure value 1 m³. If the answer is not a whole number, round up.

### F10.11 Degree of accuracy and unit conversions

| Measure | Nearest |
|---|---|
| L, B, D | 0.01 m |
| Area | 0.01 m² |
| Volume | 0.01 m³ |
| RCC slab thickness | 0.005 m |
| Steel weight | 1 kg |

- 1 m² = **10.764 sq.ft** (JDO 2025 key: 10.76) · 1 quintal = 100 kg · 1 tonne = 1000 kg.
- **Use:** writing measurements and checking rounding questions.
- **Watch out:** RCC slab thickness is 0.005 m, not 0.01 m.

## 10.11 Material quantity calculation (Class 5)

### F10.12 Weight of steel bar

**W = D² L / 162** (kg) · per metre **W = 0.00617 D²** kg/m · L in feet: **W = D² L / 533**

| Symbol | Meaning | Unit |
|---|---|---|
| D | Bar diameter | mm |
| L | Bar length | m (or ft for /533) |
| W | Weight | kg |

- **Derivation:** W = ρ × V = 7850 × (π/4)(D × 10⁻³)² × L = 0.006165 D² L ≈ D² L / 162 (slide with π = 3.14: D² L / 162.28).
- **Conditions:** steel density 7850 kg/m³; D must be in mm.
- **Example (class):** 10 mm → 100/162.28 = **0.616 kg/m**; 12 mm → 144/162.28 = **0.887 kg/m**.
- **Application:** bar bending schedule weights, steel quantity in estimate.
- **Shortcut:** double the dia → 4 × weight (16 mm = 4 × 8 mm).
- **Watch out:** D is in mm but L is in m. If L is in feet, divide by 533.

### F10.13 Steel by thumb rule (no detailed design)

**Steel weight = (p/100) × V_concrete × 7850** (kg)

- p = slab/lintel 0.6–1%, beam 1–2%, column 1–5%, footing/raft 0.5–0.8% (classroom values).
- **Example (mine):** 10 m³ slab at 1% → 0.1 m³ × 7850 = **785 kg**.
- **Symbols:** p = steel percentage of concrete volume, V_concrete = volume of concrete (m³), 7850 = density of steel (kg/m³).
- **Use:** approximate estimate when no structural design is available.
- **Watch out:** these are estimate thumb rules, not IS 456 design limits.

### F10.14 Volume of one cement bag

**V = W / ρ = 50 / 1440 = 0.0347 m³ ≈ 0.035 m³ = 35 litres** · **bags in 1 m³ = 1440 / 50 = 28.8**

| Symbol | Meaning | Unit |
|---|---|---|
| W | Weight of bag | 50 kg |
| ρ | Density of cement | 1440 kg/m³ |

- 1 m³ = 1000 litres.
- **Application:** converting dry cement volume (from mix ratio) into bags.
- **Example (AI practice):** 0.25 m³ of cement = 0.25 × 1440 = 360 kg = 360 ÷ 50 = **7.2 bags**.
- **Watch out:** 0.035 m³, not 0.35 m³.
- **Exam focus:** one-bag volume marked TNPSC in class.

### F10.55 Bar length with U-hooks

**L = l + 9d for each hook; two hooks: L = l + 18d**

- **Symbols:** L = cutting length (m), l = straight length between the hook ends (m), d = bar diameter (m).
- **Use:** mild steel bars with standard U-hooks in a bar bending schedule.
- **Where 9d comes from (class):** 8d + 1d at each end.
- **Example (AI practice):** l = 4 m, 10 mm bar, two hooks → 4 + 18 × 0.010 = **4.18 m**.
- **Watch out:** 9d is for one hook, 18d for two. Change d to metres first.
- **Exam focus:** class test question, 2026-12-30.

### F10.56 Extra length of a 45° bent-up bar

**Extra length = h/sin 45° − h/tan 45° = 1.414h − h = 0.42h (for each bend)**

- **Symbols:** h = vertical distance between the bar's top and bottom levels (m).
- **Use:** bent-up (cranked) bars in slabs and beams.
- **Example (AI practice):** h = 300 mm, bent up at both ends → 2 × 0.42 × 300 = **252 mm**.
- **Watch out:** 1.414h is the full sloping length, not the extra.
- **Exam focus:** class test question, 2026-12-30.

### F10.15 Number of bricks

**N = V_masonry ÷ (nominal volume of one brick)**

- Modular brick nominal 0.2 × 0.1 × 0.1 = 0.002 m³ → **500 bricks/m³**.
- **Example (class PYQ):** 100 m³ → 500 × 100 = **50,000 Nos**.
- **Trap:** use nominal size (with 10 mm mortar), not actual 19 × 9 × 9 cm.
- **Symbols:** N = number of bricks (Nos), V_masonry = volume of brickwork (m³).
- **Use:** brick quantity for modular bricks, nominal 20 × 10 × 10 cm.
- **Exam focus:** class-slide question, year not verified.

## 10.11 Mortar and concrete materials (Classes 6 and 7)

### F10.16 Dry volume of mortar for brickwork

**Wet mortar = 1 − N × V_actual brick** · **Dry mortar = wet × 1.3**

| Symbol | Meaning | Value / unit |
|---|---|---|
| N | Bricks per m³ (nominal size) | 500 |
| V_actual | Actual brick volume 0.19 × 0.09 × 0.09 | 0.001539 m³ |
| 1.3 | Add 30% for bulking, voids, wastage (class rule) | – |

- **Derivation:** 1 − 500 × 0.001539 = 0.2305 ≈ 0.23 m³ wet → 0.23 × 1.3 = 0.299 ≈ **0.3 m³ dry per m³ of brickwork**.
- **Example (class):** 10 m³ brickwork, CM 1:4 → dry 3 m³ → cement 3 × 1/5 = 0.6 m³ = 864 kg = 17.28 ≈ 18 bags; sand 2.4 m³.
- **Trap:** count bricks by nominal size, but brick volume by actual size.
- **Use:** the question gives a volume of **brickwork** and asks cement or sand.
- **Exam focus:** marked TNPSC in class.

### F10.17 Material from mix ratio

**Material = Dry volume × (its parts ÷ total parts)** · cement kg = m³ × 1440 · bags = kg ÷ 50

- Total parts: 1:2 = 3, 1:4 = 5, 1:6 = 7, 1:2:4 = 7, 1:1.5:3 = 5.5, 1:4:8 = 13, 1:5:10 = 16.
- **Example (class):** 100 m³ PCC 1:4:8 → 152 m³ dry → cement 11.69, sand 46.77, aggregate 93.54 m³.
- **Symbols:** parts = parts of that material in the mix; total parts = sum of the ratio.
- **Use:** splitting any dry volume into cement, sand and aggregate.
- **Watch out:** read which material is asked. For CM 1:4, cement is 1/5 and sand is 4/5.

### F10.18 Dry volume of concrete

**Dry volume = wet volume × k** · k = **1.52** (PCC, 40 mm) · **1.57** (RCC, 20 mm) · **1.54** (general)

- Classroom/textbook factors, not IS-code values. If the question gives none, use 1.54 and pick the nearest option.
- **Example (Q17):** 1 m³ CC 1:2:4 at 1.54 → cement 0.22 m³ = 316.8 kg = 6.34 bags; sand 0.44 m³; aggregate 0.88 m³.
- **Symbols:** wet volume = finished concrete (m³); k = dry volume factor (no unit).
- **Use:** cement, sand or aggregate for concrete.
- **Watch out:** for 1 : 1.5 : 3, total parts = 5.5.

### F10.19 Plaster and flooring (dry volume per 100 m²)

**Dry = 100 × t × factor**

| Work (per 100 m²) | t | Dry volume |
|---|---|---|
| Inner plaster | 12 mm | 1.95 m³ |
| Outer plaster | 20 mm | 3.0 m³ |
| Ceiling plaster | 12 mm | 1.875 m³ |
| Ceiling plaster | 6 mm | 0.975 m³ |
| Flooring concrete | 25 mm | 4.125 m³ |
| Flooring concrete | 40 mm | 6.6 m³ |

- Class slide labels flooring rows "per 1 Cu.m"; the numbers only work per 100 m² (2.5 × 1.65 = 4.125; 4.0 × 1.65 = 6.6).
- **Examples (class):** 12 mm plaster 1:6 on 100 m² → cement 1.95/7 = 0.279 m³; 40 mm floor 1:2:4 on 100 m² → cement 6.6/7 = 0.943 m³.
- **Symbols:** t = thickness (m); factor covers joints, uneven surface and dry volume.
- **Use:** cement and sand for plaster, and materials for concrete floors.
- **Watch out:** the table is for 100 m². Scale it for any other area.

### F10.20 Thumb rule for 1 m³ of mortar

**CM 1 : n → sand = 1 m³, cement = 1/n m³ = 1440/n kg**

- 1:2 → 720 kg · 1:3 → 480 · 1:4 → 360 · 1:5 → 288 · 1:6 → 240 kg.
- Lime mortar 1 : x → lime = 1/x, sand = 1 m³ (1:1½ → 0.667 : 1; 1:2 → 0.5 : 1). Surki 1 : ½ : 1 → 0.667 : 0.333 : 0.667.
- **Why:** cement (and lime) fill the voids of sand, so mortar volume ≈ sand volume.
- **Trap:** thumb rule is per 1 m³ of **mortar**; F10.16 is per 1 m³ of **brickwork**.
- **Symbols:** n = sand parts in the mix; 1440 = density of cement (kg/m³).
- **Use:** the question gives a volume of **mortar** and asks by thumb rule.
- **Example (AI practice):** 2 m³ of CM 1:3 → 1440 ÷ 3 × 2 = **960 kg** of cement.
- **Exam focus:** JDO question per the teacher, not verified.

### Compare: two mortar formulas

| | F10.16 Mortar for brickwork | F10.20 Thumb rule |
|---|---|---|
| Question gives | Volume of **brickwork** | Volume of **mortar** |
| Cement share | 1 ÷ (1 + n) | 1 ÷ n |
| Cement for 1 m³, mix 1:4 | 0.3 ÷ 5 = 0.06 m³ = 86.4 kg | 1440 ÷ 4 = 360 kg |

## 10.11 Approximate estimate: plinth area and carpet area (Class 8)

### F10.21 Plinth area cost

**Approximate cost = Plinth area × Plinth area rate** · **Plinth area rate = Cost ÷ Plinth area**

| Symbol | Meaning | Unit |
|---|---|---|
| Plinth area | Built-up covered area at floor level, outer face to outer face of walls (each storey separately) | m² |
| Plinth area rate | Cost per m² from similar recent buildings in the same locality | ₹/m² |

- **Conditions:** approximate/preliminary estimate only; rate depends on specification, storeys, location.
- **Example (class):** 120 m² × ₹22,000 = ₹26,40,000.
- **Not included:** courtyard, open terrace, uncovered balcony, sunshade, cantilever projection, open outside stair, shaft > 2 m². Internal staircase is included.
- **Use:** approximate cost when plinth area is known.

### F10.22 Plinth, floor and wall area

**Plinth area = Floor area + Wall area** · from centre-line dimensions: **outer side = centre-line + t** (t/2 each side), **inner side = centre-line − t**

- **Example (class Q2):** centre line 14.7 m square, t = 0.3 m → plinth = 15.0² = **225 m²**; floor = 14.4² = **207.36 m²**; wall = 17.64 m² (= 4 × 14.7 × 0.3 ✔).
- **Shortcut:** wall area = centre-line length × t.
- **Trap:** 14.7² = 216 is the centre-line area, not plinth area.
- **Symbols:** t = wall thickness (m); areas in m².
- **Use:** finding plinth area when the drawing gives centre-line dimensions.

### F10.23 Carpet area cost

**Carpet area = Plinth area − (Circulation area + Non-usable area)** (walls, circulation, service areas) · **Cost = Carpet area × Carpet area rate**

- Carpet area ≈ **50–65%** of plinth area (residential, target 65%); **60–75%** (office/commercial, target 75%). Classroom/textbook values.
- Excluded (textbook): walls, verandah, corridor, staircase, kitchen, store, bath, WC. RERA carpet area includes kitchen and toilets.
- **Example (class):** 75 m² × ₹35,000 = ₹26,25,000.
- **Symbols:** areas in m²; carpet area rate in ₹/m².
- **Use:** usable floor area, and cost when the carpet rate is given.
- **Watch out:** do not multiply carpet area by the plinth area rate. Convert the area first.

### F10.24 Circulation area

**Horizontal circulation ≈ 10–15% of plinth area** (verandahs, passages, corridors, balconies, porches) · **Vertical circulation ≈ 4–5%** (staircases, lifts)

- **Example (AI practice):** plinth 200 m², walls 30 m², circulation 12% + 5% = 34 m² → carpet = 136 m² (68%).
- **Symbols:** percentages are of plinth area (m²).
- **Use:** finding circulation area while working out carpet area.
- **Watch out:** both percentages are taken on plinth area, not on carpet area.

Source: [Class 8](../../01_Subjects/Unit_10_Project_Management_and_Estimation/08_Estimating_Class_08.md) · [Class 9](../../01_Subjects/Unit_10_Project_Management_and_Estimation/09_Estimating_Class_09.md) · [Class 10](../../01_Subjects/Unit_10_Project_Management_and_Estimation/10_Estimating_Class_10.md) · [Class 11](../../01_Subjects/Unit_10_Project_Management_and_Estimation/11_Estimating_Class_11.md) · [Class 12](../../01_Subjects/Unit_10_Project_Management_and_Estimation/12_Estimating_Class_12.md)

## 10.11 Approximate methods part 2 and provisions (Classes 9 and 10)

### F10.25 Service unit (unit rate) method

**Cost = Number of units × Cost per unit** · Cost per unit = Old cost ÷ Old units

| Symbol | Meaning | Unit |
|---|---|---|
| Unit | Student, bed, classroom, seat, tenement, litre (tank), km (road) | Nos / L / km |
| Cost per unit | From a similar completed work | ₹/unit |

- **Example (class):** hostel 200 students ₹10,20,000 → ₹5,100/student → 120 students = **₹6,12,000**. Tank 100 m³ (1,00,000 L) ₹5,75,000 → ₹5.75/L → 2,50,000 L = **₹14,37,500**.
- **Use:** quick approximate estimate for administrative sanction.
- **Watch out:** convert units first. 1 m³ = 1000 litres.

### F10.26 Cubical content (cube rate) method

**Cubical content = Plinth area × H** (m³) · **Cost = Cubical content × Cube rate** (₹/m³)
**Flat roof: H = H1 + H2 + H3** (floor level → top of roof, each storey) · **Pitched roof: H = H1 + H2/2**

- L and B = external dimensions at floor level. Foundation, plinth and **parapet are not counted**.
- **Why H2/2:** roof triangle has half the volume of the rectangle around it.
- **Example (class Q11):** 200 m² × (2 × 3.2 m) = 1,280 m³ × ₹5,500 = **₹70,40,000**. Reverse (Q12): 42,00,000 ÷ (15 × 10 × 4) = **₹7,000/m³**.
- **Class tag:** most accurate of the approximate methods.
- **Symbols:** H1, H2, H3 = height of each storey (m); for a pitched roof H1 = floor to eaves, H2 = eaves to ridge.
- **Use:** approximate cost from volume.
- **Watch out:** do not count parapet, plinth or foundation.

### F10.27 Typical bay method

**Cost = Number of bays × Cost of one bay** · No. of bays = Length ÷ bay length

- For industrial sheds, cycle sheds, steel truss buildings (repeating frames).
- **Example (class):** 6 bays ₹8,18,400 → ₹1,36,400/bay × 8 = **₹10,91,200**. Q14: 48 m ÷ 4 m = 12 bays × ₹1,75,000 = **₹21,00,000**.
- **Symbols:** bay length = spacing between two trusses (m).
- **Use:** industrial sheds, cycle sheds and truss buildings.
- **Watch out:** number of bays = length ÷ spacing. Do not count the trusses.

### F10.28 Cost index and rate adjustment

**Present cost = Old cost × (1 + rise%/100)** · Material/labour split: **New rate = M% × R × (1 ± m) + L% × R × (1 ± l)**

- **Example (cost index):** ₹50,00,000 × 1.08 = **₹54,00,000**.
- **Example (Class 9):** ₹3,750/m², 60% material +10%, 40% labour −15% → 2,475 + 1,275 = ₹3,750/m² × 110 m² = **₹4,12,500**.
- **Mistake:** applying both % changes to the full rate.
- **Symbols:** R = old rate (₹/m²), M% and L% = material and labour shares, m and l = change in each as a decimal.
- **Use:** updating an old cost when prices change.
- **Exam focus:** missed on 19 Dec and again on 20 Dec. Revise this first.

### F10.29 Percentage provisions on building cost

**Total = Building cost × (1 + Σ provisions%)** (each % on the same base, not compounded)

| Provision | % of estimated cost (textbook/class) |
|---|---|
| Water supply & sanitary works | 8% |
| Electrification | 8% |
| Fans / electrical fittings | 4% |
| Contingencies | 3–5% |
| Work-charged establishment | 1.5–2% |
| Tools & plants | 1–1.5% |
| Centage (departmental) charges | 10–15% |

- **Example (Class 9):** 2000 m² × ₹3,800 = ₹76,00,000 × 1.22 (15% electrical + 7% other) = **₹92,72,000**. Class 10 Q20: ₹20,00,000 × 1.07 (5% contingencies + 2% WCE) = **₹21,40,000**.
- **Symbols:** Σ provisions% = sum of all the added percentages.
- **Use:** adding services, contingencies and supervision charges to the building cost.
- **Watch out:** add the percentages and apply once. Do not compound them.

### F10.30 Floor space index (FSI / FAR)

**FSI = Total floor area of all floors ÷ Plot area**

- **Example (class):** 500 m² ÷ 250 m² = **2**. Max floor area = FSI × plot area.
- Set by bye-laws / NBC (technical specification side).
- **Symbols:** both areas in m²; FSI has no unit.
- **Use:** finding the maximum floor area allowed on a plot.
- **Watch out:** add the area of every floor, not only the ground floor.

Sources: [Class 9](../../01_Subjects/Unit_10_Project_Management_and_Estimation/09_Estimating_Class_09.md) · [Class 10](../../01_Subjects/Unit_10_Project_Management_and_Estimation/10_Estimating_Class_10.md)

## 10.15 Valuation (Class 11)

### F10.31 Net income

**Net income = Gross income − Outgoings** · Gross income = Net income + Outgoings

- Outgoings: taxes, repairs (1–1.5% of total cost), management & collection charges, sinking fund.
- **Example (board):** G.I ₹5,00,000 − outgoings ₹1,00,000 = **₹4,00,000**.
- **Symbols:** all values in ₹ per year.
- **Use:** the first step in every capitalized value question.
- **Watch out:** owner's income tax and mortgage interest are not outgoings.

### F10.32 Year's purchase (no sinking fund)

**Y.P. = 100 / i** (i = rate of interest, %)

- **Derivation:** capital P giving ₹1 a year: 1 = P × 1 × i / 100 → P = 100/i.
- **Examples (class):** 5% → 20; 10% → 10; 20% → 5.
- **Condition:** perpetual income, sinking fund ignored (sinking-fund form comes later).
- **Symbols:** Y.P. = year's purchase (years), i = rate of interest (% per year).
- **Use:** converting yearly income into capital value.
- **Watch out:** put i as 5, not 0.05, when you use 100/i.
- **Exam focus:** noted by the teacher for TNPSC and SSC-JE papers, not verified.

### F10.33 Capitalized value

**Capitalized value = Net income × Y.P. = N.I × 100 / i**

- **Example (class):** N.I ₹1,000, i = 5% → 1,000 × 20 = **₹20,000**.
- Same formula for the profit method (net profit × Y.P.) and rental method (net rent × Y.P.).
- **Mistake:** using gross income.
- **Symbols:** N.I = net income (₹/year), Y.P. = year's purchase (years), i = rate of interest (%).
- **Use:** value of a rented property.
- **Exam focus:** noted by the teacher for TNPSC and SSC-JE papers, not verified.

### F10.34 Capital cost

**Capital cost = Cost of land + Cost of construction**

- **Example (board):** ₹10 L + ₹40 L = **₹50 L**. Not the same as capitalized value.
- **Symbols:** all values in ₹.
- **Use:** total money spent to own the property.
- **Watch out:** capital cost is money spent. Capitalized value comes from income.

Source: [Class 11](../../01_Subjects/Unit_10_Project_Management_and_Estimation/11_Estimating_Class_11.md)

## 10.15 Valuation (Class 12)

### F10.35 Gross income

**Gross annual income = Monthly rent × 12 (+ other incomes: garage, shops, hoardings)** · also **G.I = N.I + Outgoings**

- **Symbols:** G.I = gross income (₹/year), before any outgoings. Allow vacancy loss of 1–2 months if asked.
- **Example (slide):** ₹8,000/month × 12 = **₹96,000/yr**. Board: 10 families × ₹10,000 = ₹1,00,000/month → **₹12,00,000/yr**.
- **Typical split:** outgoings 25–40% of G.I → **net income ≈ 60–75% of G.I**.
- **Use:** yearly income before deducting any expense.
- **Watch out:** multiply monthly rent by 12 first.

### F10.36 Rent from capital cost (rentable value)

**Annual rent = (% return × capital cost) + outgoings** · **Monthly rent = annual rent ÷ 12**

- **Return:** usually **6–10%** of cost of land + building; **+2% for owner's risk** (class, TNPSC marked).
- **Example (board):** land 10 L + construction 40 L + misc 10 L = ₹60 L; 6% → ₹3,60,000/yr → **₹30,000/month** (no outgoings given).
- **Mistake:** forgetting ÷ 12, or adding land twice.
- **Symbols:** capital cost = land + building (₹); % return is per year.
- **Use:** fixing a fair rent for a building.

### F10.37 Book value

**Book value = Original cost − Total depreciation up to date**

- **Example (slide):** ₹10,00,000 − ₹3,00,000 = **₹7,00,000**. Board: ₹1,00,000 − (₹5,000 × 5 yrs) = **₹75,000**.
- Accounting value (accountant); land rise not reflected; **land is not depreciated**.
- **Symbols:** all values in ₹.
- **Use:** value shown in the owner's account books.
- **Watch out:** book value ignores a rise in land price. Market value includes it.

### F10.38 Salvage / scrap value (class average)

**Salvage value ≈ Scrap value ≈ 10% of original cost**

- Salvage = end of useful life **without dismantling**; scrap = **with dismantling** (materials).
- **Example (board):** machine ₹1,00,000 → S.V = **₹10,000**.
- If a numerical gives sale of recovered materials and dismantling cost: value = sale value − dismantling cost (slide: 3,50,000 − 40,000 = ₹3,10,000). TNPSC (2026 JDO, per teacher) calls this **scrap value**; the slide (SSC-JE/RRB style) calls it salvage.
- **Symbols:** both values in ₹.
- **Use:** when the question does not give salvage or scrap value.
- **Watch out:** without dismantling → salvage. After dismantling → scrap.

### F10.39 Depreciation (total and annual, straight-line idea)

**Total depreciation D = Original cost − Salvage value** · **Annual depreciation = (C − S) / n**

- **Symbols:** C = original cost, S = salvage (scrap) value, n = useful life (years).
- **Example (board):** (1,00,000 − 10,000) / 10 = **₹9,000/year**.
- Full depreciation methods: F10.42–F10.45 (Class 13).
- **Use:** yearly loss in value of a building or machine.
- **Watch out:** use only the building or machine cost. Land is not depreciated.

### F10.40 Sinking fund (amount to accumulate)

**Sinking fund = Original cost − Salvage value**

- **Example (board):** 1,00,000 − 10,000 = ₹90,000; at end of life 90,000 + salvage 10,000 = ₹1,00,000 → new machine.
- Annual instalment I = S·i / [(1+i)ⁿ − 1] → F10.41 (taught in Class 13; JDO 2025 Q149).
- **Symbols:** all values in ₹.
- **Use:** total money needed to replace an asset at the end of its life.
- **Watch out:** this is the total amount, not the yearly instalment (F10.41).

Source: [Class 12](../../01_Subjects/Unit_10_Project_Management_and_Estimation/12_Estimating_Class_12.md)

## 10.15 Valuation (Classes 13 and 14)

### F10.41 Annual instalment (annuity / annual sinking fund) ⭐

**I = S·i / [(1 + i)ⁿ − 1]** · **Sinking fund coefficient I_c = i / [(1 + i)ⁿ − 1]**

- **Symbols:** I = yearly deposit (₹/yr); S = sinking fund = C − salvage (₹); i = compound interest rate (decimal); n = life (years).
- **Condition:** equal deposits at the **end** of each year. Salvage not given → 10% of cost (class assumption).
- **Derivation:** S = I[1 + (1+i) + … + (1+i)ⁿ⁻¹] = I[(1+i)ⁿ − 1]/i.
- **Example (board):** C ₹50,000, n = 10, i = 8%: S = 45,000; I = 3,600/1.1589 = **₹3,106.33/yr**.
- **Use:** yearly saving to replace a machine or building. **Shortcut:** I must be less than S/n.
- **Watch out:** here S is the sinking fund. In straight line depreciation, S is the salvage value.
- **Exam focus:** JDO 2025 Q149, from the coaching compilation.

### F10.42 Straight line: value after t years ⭐

**Annual depreciation D = (C − S)/n** · **Depreciation in t years = D·t** · **Depreciated (present) value = C − D·t**

- **Symbols:** C = original cost, S = scrap/salvage value (₹), n = life, t = age (years).
- **Condition:** equal loss every year; land excluded.
- **Example (paper question):** ₹60,000, n = 50, scrap 10%, t = 30: D = 1,080; value = 60,000 − 32,400 = **₹27,600**.
- **Mistake:** giving D·t (lost) when the stem asks depreciated value (left).
- **Use:** the question says straight line, or equal loss every year.
- **Exam focus:** asked in the question papers discussed in Class 14.

### Compare: letter S in two formulas

| Formula | S means |
|---|---|
| F10.41 Annual instalment | Sinking fund = cost − salvage value |
| F10.42 Straight line | Salvage or scrap value left at the end |

### F10.43 Constant percentage (declining balance) ⭐

**p = 1 − (S/C)^(1/n)** (× 100 for %) · **Book value after t years = C(1 − p)ᵗ**

- **Symbols:** p = annual rate of depreciation on the **book value at the start of the year**. (The board writes D and calls it total depreciation; it is the yearly rate.)
- **Condition:** S must be more than 0.
- **Derivation:** C(1 − p)ⁿ = S.
- **Example (class MCQ):** ₹1,00,000 at 10%, 2 years: 1,00,000 × 0.9² = **₹81,000**.
- **Use:** vehicles, machinery that lose value fast at first.
- **Watch out:** the percentage acts on the reduced value each year, not on the original cost.

### F10.44 Sinking fund method of depreciation

**Depreciation up to t years = I·[(1 + i)ᵗ − 1]/i** · **Book value = C − that amount**

- **Symbols:** I from F10.41. Depreciation in a year = annual sinking fund + that year's interest on the fund.
- **Example (my working):** C ₹50,000, S ₹5,000, n = 10, i = 8%, t = 5: fund = 3,106.33 × 5.8666 = 18,224 → book value **₹31,776**.
- Only the instalment formula is on the class slide; this t-year form is the standard extension.
- **Use:** depreciation when a sinking fund earns compound interest.
- **Watch out:** it gives a higher book value than straight line in the early years.

### F10.45 Sum of years' digits

**Rate for a year = remaining life at start of that year / (1 + 2 + … + n)** · **Sum = n(n + 1)/2** · Depreciation = rate × (C − S)

- **Example (my working):** n = 10 → sum = 55; first year of (C − S) = 45,000: 10/55 × 45,000 = **₹8,182**; last year 1/55 → ₹818.
- Higher loss in early years.
- **Symbols:** n = useful life (years), C = original cost, S = salvage value (₹).
- **Use:** assets that lose more value in the early years.
- **Watch out:** use remaining life at the start of the year, not the age.

### F10.46 Present value of a perpetual annuity

**P = A × 100/i** (A = yearly payment, i in %)

- **Example (class MCQ):** ₹10,000/yr at 5% → 10,000 × 20 = **₹2,00,000**. Same as C.V = N.I × Y.P.
- **Symbols:** P = present value (₹), A = yearly payment (₹/year), i = interest rate (%).
- **Use:** income that continues for ever.
- **Watch out:** this is only for perpetual payments, not for a fixed number of years.

### F10.47 Land and building (cost) method

**Property value = Land value (market rate) + Building cost at present rates − Depreciation of building**

- **Example (AI practice):** land ₹20 L; building at present rates ₹30 L, depreciation ₹10 L → **₹40 L**. Never depreciate the land.
- **Symbols:** all values in ₹.
- **Use:** property with no rent record.
- **Watch out:** depreciate the building only.

### F10.48 Mortgage loan

**Loan = 50–70% of valuation** · **= ½ to ⅔ of capitalized value** (textbook/class values)

- **Example (AI practice):** C.V ₹12 L → loan ₹6 L to ₹8 L.
- **Symbols:** loan and valuation in ₹.
- **Use:** bank loan against a property.
- **Watch out:** the percentage is of valuation; ½ to ⅔ is of capitalized value.

### F10.49 Gross rent when outgoings are a % of gross rent

**Gross rent = Net income / (1 − outgoing fraction)** · **Monthly rent = Gross rent ÷ 12**

- **Example (slide):** ₹25 L at 6% net = 1,50,000; outgoings 20% of gross → 1,50,000/0.80 = 1,87,500 → **₹15,625/month**.
- **Mistake:** multiplying by 1.20.
- **Symbols:** net income and rent in ₹ per year; outgoing fraction = 0.20 for 20%.
- **Use:** outgoings are given as a percentage of **gross** rent.

Source: [Class 13](../../01_Subjects/Unit_10_Project_Management_and_Estimation/13_Estimating_Class_13.md) · [Class 14](../../01_Subjects/Unit_10_Project_Management_and_Estimation/14_Estimating_Class_14.md)

## 10.13, 10.16 Tender and contract (Class 15)

### F10.50 EMD and security deposit ⭐

**EMD = 2% × estimated cost** · **Security deposit = 10% × tendered amount**

- **Units:** ₹. **Condition:** class/textbook percentages. TN Transparency in Tenders Rules 2000 (Rule 14): EMD ordinarily ≤ 1%, security deposit ≤ 5% of the value of orders.
- **Example (AI practice):** estimate ₹50,00,000, L1 5% below: EMD = **₹1,00,000**; SD = 10% × 47,50,000 = **₹4,75,000**.
- **Use:** fixing amounts in the tender notice and Letter of Acceptance.
- **Shortcut:** EMD → Estimate; SD → Selected (tendered) amount. **Mistake:** 10% of the estimate.
- **Exam focus:** EMD 2% appears in a class-slide question, year not verified.

### F10.51 Percentage-rate tender amount

**Tendered amount = Estimated cost × (1 ± p/100)** (+ above, − below, p = 0 at par)

- **Symbols:** p = quoted percentage. **Condition:** same % applies to all items.
- **Example (AI practice):** ₹80,00,000 at 10% below → 80,00,000 × 0.90 = **₹72,00,000**.
- **Use:** comparing bidders quickly: the largest "% below" is the lowest bid.
- **Watch out:** “below” means minus, “above” means plus, “at par” means no change.

### F10.52 Item-rate payment

**Payment = Σ (measured quantity × quoted rate)**

- **Units:** quantity in m³, m², m, Nos; rate in ₹ per the same unit.
- **Example (AI practice):** 110 m³ brickwork at ₹6,000/m³ → **₹6,60,000**.
- **Mistake:** using the BOQ quantity instead of the **measured** quantity.
- **Use:** quantities may change during the work.

### F10.53 Cost-plus payment

**Cost + percentage: Payment = C(1 + p/100)** · **Cost + fixed fee: Payment = C + F**

- **Symbols:** C = actual cost (₹), p = agreed profit %, F = fixed fee (₹).
- **Example (AI practice):** C = ₹5,80,000, 10% → **₹6,38,000**; with fixed fee ₹50,000 → **₹6,30,000**.
- **Exam point:** in cost + %, profit rises when cost rises; in fixed fee it does not.
- **Use:** urgent work, or work whose scope is not clear.
- **Watch out:** calculate on actual cost, not on the estimate.

### F10.54 Cost build-up

**Cost = Direct cost + Indirect cost + Profit**

- **Direct:** material, labour, equipment. **Indirect:** overheads, supervision.
- **Example (AI practice):** direct ₹8,00,000, overheads ₹50,000, profit ₹85,000 → **₹9,35,000**.
- **Use:** rate analysis before quoting a tender.
- **Symbols:** all values in ₹.
- **Watch out:** machinery hire is a direct cost.

Source: [Class 15](../../01_Subjects/Unit_10_Project_Management_and_Estimation/15_Estimating_Class_15.md)

Sources: [Class 2](../../01_Subjects/Unit_10_Project_Management_and_Estimation/02_Estimating_Class_02.md) · [Class 3](../../01_Subjects/Unit_10_Project_Management_and_Estimation/03_Estimating_Class_03.md) · [Class 4](../../01_Subjects/Unit_10_Project_Management_and_Estimation/04_Estimating_Class_04.md) · [Class 5](../../01_Subjects/Unit_10_Project_Management_and_Estimation/05_Estimating_Class_05.md) · [Class 6](../../01_Subjects/Unit_10_Project_Management_and_Estimation/06_Estimating_Class_06.md) · [Class 7](../../01_Subjects/Unit_10_Project_Management_and_Estimation/07_Estimating_Class_07.md) · [Class 8](../../01_Subjects/Unit_10_Project_Management_and_Estimation/08_Estimating_Class_08.md) · [Class 9](../../01_Subjects/Unit_10_Project_Management_and_Estimation/09_Estimating_Class_09.md) · [Class 10](../../01_Subjects/Unit_10_Project_Management_and_Estimation/10_Estimating_Class_10.md) · [Class 11](../../01_Subjects/Unit_10_Project_Management_and_Estimation/11_Estimating_Class_11.md) · [Class 12](../../01_Subjects/Unit_10_Project_Management_and_Estimation/12_Estimating_Class_12.md) · [Class 13](../../01_Subjects/Unit_10_Project_Management_and_Estimation/13_Estimating_Class_13.md) · [Class 14](../../01_Subjects/Unit_10_Project_Management_and_Estimation/14_Estimating_Class_14.md)
