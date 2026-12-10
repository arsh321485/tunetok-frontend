---
notes_for: school|GJ|Class-12|Science-PCB
board: GSEB
level: Class 12 (Senior Secondary / Board) — Science Group B (PCB)
subject: Chemistry
textbook: Chemistry Part 1 and Part 2, GSSTB (NCERT-derived), Standard 12
session: 2026-27
units_covered: 16
mnemonic_count: 21
last_written: 2026-10-16
---

# GSEB Class 12 — Chemistry: Complete Study Notes

*Based on the syllabus in `../GJ_Class-12_Science-PCB.md` §3.3 · Textbook: **Chemistry Part 1 & 2**, GSSTB (NCERT-derived)*

## How to use these notes

The syllabus numbers its 16 chapters as Units I–XVI, so each chapter is a `##` unit and every listed sub-topic is a `###`. Each unit has a worked example and common errors (placed under the last sub-topic). Mnemonics are marked 🧠 and collected in the Master List at the end. Constants: R = 8.314 J K⁻¹ mol⁻¹ = 0.0821 L atm K⁻¹ mol⁻¹; F = 96500 C mol⁻¹; N_A = 6.022 × 10²³.

---

## Unit I — The Solid State

### 1.1 Amorphous and crystalline solids
**Definition.** **Crystalline solids** have long-range order and a sharp melting point and are **anisotropic**; **amorphous solids** (glass, rubber, plastics) have only short-range order, melt over a range, are **isotropic**, and are "pseudo-solids"/supercooled liquids.
**Key facts.** Crystalline classes: **ionic** (NaCl; hard, brittle, conduct when molten), **metallic** (Cu; malleable, conduct), **covalent/network** (diamond, SiC, quartz; very hard), **molecular** (polar HCl, non-polar I₂, H-bonded ice; soft, low m.p.).

### 1.2 Unit cell
**Definition.** The smallest repeating portion of a crystal lattice. Seven crystal systems (cubic, tetragonal, orthorhombic, hexagonal, rhombohedral, monoclinic, triclinic); **14 Bravais lattices**. Cubic types: **primitive (simple, SC)**, **body-centred (BCC)**, **face-centred (FCC)**.

### 1.3 Density calculation
**Rule.** **d = Z M / (a³ N_A)** (Z atoms per unit cell, M molar mass in g mol⁻¹, a edge in cm).

### 1.4 Packing efficiency and voids
1. **SC**: Z = 1, packing efficiency **52.4%**, coordination number 6; r = a/2.
2. **BCC**: Z = 2, **68%**, CN 8; **√3 a = 4r**.
3. **FCC / hcp (ccp)**: Z = 4, **74%**, CN 12; **√2 a = 4r** (face diagonal).
4. **Voids**: in a close-packed lattice with N atoms, **N octahedral** and **2N tetrahedral** voids. Radius ratios: tetrahedral 0.225–0.414, octahedral 0.414–0.732.

> **🧠 Mnemonic — packing efficiency**
> **"52, 68, 74 — Simple, Body, Face"**
> SC 52%, BCC 68%, FCC 74%
> *Why it sticks:* efficiency climbs with the number of neighbours (6, 8, 12).

### 1.5 Atoms per unit cell
Corner atom = 1/8, face = 1/2, edge = 1/4, body-centre = 1. **SC = 1, BCC = 2, FCC = 4.**

### 1.6 Point defects
1. **Stoichiometric**: **Schottky** (equal cations and anions missing; density decreases; NaCl, KCl, CsCl; high CN) and **Frenkel** (ion displaced to an interstitial site; density unchanged; AgBr, ZnS; small cation); **vacancy** and **interstitial** defects.
2. **Non-stoichiometric**: metal excess (**F-centres**, colour: NaCl yellow, LiCl pink, KCl violet) and metal deficiency.
3. **Impurity defects**: SrCl₂ in NaCl; **doping**.

> **🧠 Mnemonic — Schottky vs Frenkel**
> **"Schottky Shortage (density down), Frenkel Fugitive (ion moves, density same)"**

### 1.7 Electrical and magnetic properties
**Conductors** (10⁴–10⁷ ohm⁻¹ m⁻¹), **semiconductors**, **insulators**. Magnetic: **diamagnetic** (paired e⁻), **paramagnetic** (unpaired), **ferromagnetic** (Fe, Co, Ni, CrO₂), **antiferromagnetic** (MnO), **ferrimagnetic** (Fe₃O₄).

### 1.8 Band theory
**Band theory**: conductors have overlapping/partially filled bands; **insulators** wide gap; **semiconductors** small gap (**n-type** doping with group-15, **p-type** with group-13). 

**Worked example.** Copper is FCC with a = 361 pm, M = 63.5. d = 4 × 63.5 / [(3.61×10⁻⁸)³ × 6.022×10²³] = 254 / (4.70×10⁻²⁴ × 6.022×10²³) = 254 / 28.3 ≈ **8.97 g cm⁻³**.
**Common errors.** Using nm for a in the density formula; Frenkel changes density (it does not); stating Z of BCC as 1.

---

## Unit II — Solutions

### 2.1 Concentration expressions
1. **Mass %** = (mass solute/mass solution) × 100; **ppm** = solute mass × 10⁶/solution mass.
2. **Mole fraction** χ = n_A/(n_A + n_B); Σχ = 1.
3. **Molarity** M = mol solute / L solution (T-dependent); **molality** m = mol solute / kg solvent (T-independent).
4. M₁V₁ = M₂V₂ on dilution.

### 2.2 Solubility of gases
**Henry's law**: **p = K_H χ** (mole fraction of gas in solution); higher K_H → lower solubility; K_H rises with temperature (solubility drops when warmed). Uses: soda bottle, **scuba divers (bends)**, anoxia at altitude.

### 2.3 Raoult's law
For volatile components: **p_A = p_A° χ_A**; total **p = p_A° χ_A + p_B° χ_B**. For a non-volatile solute: **(p° − p)/p° = χ_solute** (relative lowering of vapour pressure).

### 2.4 Ideal and non-ideal solutions
| Type | ΔH_mix | ΔV_mix | Vapour pressure | Example |
|---|---|---|---|---|
| **Ideal** | 0 | 0 | obeys Raoult | benzene + toluene; n-hexane + n-heptane |
| **Positive deviation** | + | + | higher; **minimum-boiling azeotrope** | ethanol + water; acetone + CS₂ |
| **Negative deviation** | − | − | lower; **maximum-boiling azeotrope** | HNO₃ + water; acetone + chloroform |

### 2.5 Colligative properties
Depend only on the **number** of solute particles: **(1) relative lowering of vapour pressure**, **(2) elevation of boiling point** ΔT_b = K_b m, **(3) depression of freezing point** ΔT_f = K_f m, **(4) osmotic pressure**. K_b = RT_b²M₁/(1000 ΔH_vap); K_f water = 1.86 K kg mol⁻¹; K_b water = 0.52.

### 2.6 Osmotic pressure
**π = CRT** (C = n/V mol L⁻¹). **Isotonic** solutions have equal π; **hypertonic** causes cell shrinkage (plasmolysis), **hypotonic** swelling; **reverse osmosis** (applied P > π) used in desalination.

### 2.7 Molecular mass determination
M₂ = K_b w₂ × 1000 / (ΔT_b w₁) (w in g); M₂ = K_f w₂ × 1000 / (ΔT_f w₁); M₂ = w₂RT/(πV). Osmotic pressure is best for polymers and proteins (measured at room temperature, no heat damage).

### 2.8 van't Hoff factor
**i = observed colligative property / calculated** = normal M / abnormal M = total moles after association-dissociation / moles before. **Dissociation** i > 1 (NaCl i ≈ 2, K₂SO₄ ≈ 3); **association** i < 1 (ethanoic acid in benzene, i ≈ 0.5). Modified: ΔT_b = i K_b m, π = iCRT.

> **🧠 Mnemonic — the four colligative properties**
> **"Very Brave Fighters Overcome"** — Vapour-pressure lowering, Boiling-point elevation, Freezing-point depression, Osmotic pressure
> *Why it sticks:* the initial letters give the four properties in textbook order.

**Worked example.** 18 g glucose (M = 180) in 1 kg water: m = 0.1 mol/kg. ΔT_f = 1.86 × 0.1 = 0.186 K; freezing point = **−0.186 °C**.
**Common errors.** Using molarity for ΔT formulas; forgetting i for electrolytes; mixing positive/negative deviation with ΔH sign; using g/mL units wrongly.

---

## Unit III — Electrochemistry

### 3.1 Redox
**Oxidation** = loss of e⁻ (anode); **reduction** = gain of e⁻ (cathode). **Galvanic cell**: spontaneous, chemical → electrical (**Daniell cell**: Zn|Zn²⁺||Cu²⁺|Cu, E° = 1.1 V). Cell notation: anode on left; salt bridge (KCl/KNO₃) completes the circuit and maintains neutrality.

> **🧠 Mnemonic — redox**
> **"OIL RIG" and "AN OX, RED CAT"**
> Oxidation Is Loss, Reduction Is Gain; ANode = OXidation, REDuction at CAThode

### 3.2 EMF and standard electrode potential
**E°_cell = E°_cathode − E°_anode** (reduction potentials). **SHE** (Pt, H₂ 1 bar, 1 M H⁺) has E° = 0.00 V. A more negative E° → stronger reducing agent. **Electrochemical series** (Li most negative, F₂ most positive).

### 3.3 Nernst equation
**E_cell = E°_cell − (0.0592/n) log Q** at 298 K (log₁₀); for M^n+ + ne⁻ → M: E = E° − (0.0592/n) log(1/[Mⁿ⁺]).

### 3.4 Gibbs energy and EMF
**ΔG° = −nFE°_cell**; **ΔG° = −RT ln K = −2.303 RT log K**; log K = nE°/0.0592. Spontaneous if E > 0 (ΔG < 0).

### 3.5 Conductance and Kohlrausch's law
1. **Conductivity κ** = G(l/A) (S m⁻¹); **molar conductivity Λ_m = κ/C** (1000 κ/M with κ in S cm⁻¹ → S cm² mol⁻¹). 
2. **Strong** electrolytes: Λ_m = Λ°_m − A√C (linear); **weak** electrolytes show a sharp rise at infinite dilution.
3. **Kohlrausch's law**: Λ°_m = ν₊λ°₊ + ν₋λ°₋ (independent migration of ions); e.g. Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl). Degree of dissociation α = Λ_m/Λ°_m.

### 3.6 Electrolysis and Faraday's laws
1. **First law**: m = Z I t = (M/nF) I t (mass deposited ∝ charge).
2. **Second law**: masses deposited by the same charge ∝ equivalent weights.
3. Products depend on E° and overpotential: aqueous NaCl → H₂ (cathode) and Cl₂ (anode); molten NaCl → Na and Cl₂; Cu electrodes in CuSO₄ → Cu dissolves at anode.

### 3.7 Cells and fuel cells
1. **Dry (Leclanché) cell** (Zn anode, MnO₂ + C cathode, NH₄Cl–ZnCl₂ paste; primary, 1.5 V).
2. **Mercury cell** (1.35 V constant; hearing aids, watches).
3. **Lead storage battery** (secondary): anode Pb, cathode PbO₂, electrolyte 38% H₂SO₄ (density 1.2 g/mL); discharge forms PbSO₄ + H₂O; 12 V from six cells.
4. **Ni–Cd cell** (1.4 V).
5. **Fuel cell**: H₂–O₂ cell: anode 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻; overall 2H₂ + O₂ → 2H₂O; efficiency ~70%; used in Apollo missions; pollution-free.

### 3.8 Corrosion
Electrochemical oxidation of metal (rusting of iron): anode Fe → Fe²⁺ + 2e⁻; cathode O₂ + 4H⁺ + 4e⁻ → 2H₂O; rust = Fe₂O₃·xH₂O. **Prevention**: painting, galvanising (Zn coating), **sacrificial anode/cathodic protection**, tin plating, alloying.

> **🧠 Mnemonic — Kohlrausch**
> **"Ions Travel Independently at Infinite dilution"** — I.T.I.
> *Why it sticks:* the law's meaning is in the sentence.

**Worked example.** Daniell cell E° = 0.34 − (−0.76) = 1.10 V; at [Zn²⁺] = 0.1 M, [Cu²⁺] = 0.01 M: E = 1.10 − (0.0592/2) log (0.1/0.01) = 1.10 − 0.0296 = **1.07 V**. ΔG° = −2 × 96500 × 1.10 = −212.3 kJ.
**Common errors.** Reversing the sign of E° of the anode twice; using ln instead of log in 0.0592; wrong n; forgetting Q excludes solids.

---

## Unit IV — Chemical Kinetics

### 4.1 Rate of reaction
**Average rate** = Δ[R]/Δt; **instantaneous rate** = slope of the tangent. For aA + bB → cC: rate = −(1/a) d[A]/dt = +(1/c) d[C]/dt. Units mol L⁻¹ s⁻¹. Depends on concentration, temperature, catalyst, surface area, light.

### 4.2 Order and molecularity
1. **Order** = sum of exponents in the rate law, experimental, can be 0, fraction, integer. **Molecularity** = number of species colliding in an elementary step, theoretical, 1, 2 or (rarely) 3, never zero or fractional.
2. **Rate-determining step** (slowest). Pseudo first-order: ester hydrolysis, sucrose inversion.

### 4.3 Rate law
**Rate = k [A]^x [B]^y**; k = rate constant; units of k = (mol L⁻¹)^(1−n) s⁻¹: zero order mol L⁻¹ s⁻¹; first order s⁻¹; second order L mol⁻¹ s⁻¹.

### 4.4 Integrated rate equations (zero and first order)
| | Zero order | First order |
|---|---|---|
| Rate | k | k[A] |
| Integrated | [A] = [A]₀ − kt | **k = (2.303/t) log([A]₀/[A])** |
| Half-life | t½ = [A]₀/2k | **t½ = 0.693/k** |
| Plot | [A] vs t straight, slope −k | ln[A] vs t straight, slope −k |

### 4.5 Half-life
Zero order: depends on initial concentration; first order: **independent** of concentration; time for 99.9% completion = 10 t½ (first order).

### 4.6 Collision theory
Rate ∝ collision frequency × fraction with **energy ≥ E_a** × proper **orientation (steric factor P)**. Rate = Z_AB P e^(−E_a/RT). Catalyst lowers E_a (not ΔH).

### 4.7 Activation energy
Minimum extra energy above average that reactants need; **threshold energy = E_a + average energy**. Rate typically doubles for a 10 K rise (T coefficient 2–3) around 298 K.

### 4.8 Arrhenius equation
**k = A e^(−E_a/RT)**; **log k = log A − E_a/(2.303RT)**; two temperatures: **log(k₂/k₁) = (E_a/2.303R)(1/T₁ − 1/T₂)**. Slope of log k vs 1/T = −E_a/2.303R.

> **🧠 Mnemonic — units of k**
> **"Zero: mol L⁻¹ s⁻¹; First: s⁻¹ (Frequency); Second: L mol⁻¹ s⁻¹"**
> *Why it sticks:* first-order k is a frequency — only "per second".

**Worked example.** First-order, k = 0.0693 min⁻¹: t½ = 0.693/0.0693 = **10 min**. After 30 min fraction left = (½)³ = **12.5%**.
**Common errors.** Equating order with stoichiometric coefficients; giving molecularity to complex reactions; confusing t½ dependence; using ln instead of log.

---

## Unit V — Surface Chemistry

### 5.1 Adsorption — physisorption and chemisorption, isotherms
**Definition.** **Adsorption** is accumulation of a substance at a surface (**absorption** goes through the bulk). Always **exothermic** (ΔH −ve, ΔS −ve).
| | Physisorption | Chemisorption |
|---|---|---|
| Force | van der Waals | chemical bond |
| ΔH | low (20–40 kJ/mol) | high (80–240) |
| Specificity | non-specific | specific |
| Layers | multilayer | unilayer |
| Temp | decreases with T | rises then falls |
| Reversible | yes | no |
**Isotherms**: **Freundlich**: x/m = k P^(1/n) (n > 1); log(x/m) = log k + (1/n) log P; **Langmuir** (monolayer). Adsorption increases with surface area and with low temperature for physisorption.

### 5.2 Catalysis
**Catalysis**: change in rate by a substance that remains chemically unchanged.
**Types**: homogeneous (e.g. lead chamber NO), heterogeneous (Fe in Haber; V₂O₅ in contact), **enzyme catalysis** (urease, invertase, zymase, pepsin; highly specific, optimum 298–310 K and pH). **Shape-selective catalysis** by zeolites (ZSM-5: alcohol to gasoline). Promoters (Mo for Fe) and poisons (As for Pt).

### 5.3 Colloids — types and properties (Tyndall effect, Brownian movement, electrophoresis, coagulation)
1. **Colloid**: particle size 1–1000 nm; dispersed phase + dispersion medium. **Lyophilic** (solvent-loving, reversible: gum, starch, gelatin) vs **lyophobic** (irreversible: metal sols). Classes: **multimolecular, macromolecular, associated (micelles)**; **CMC** and **Krafft temperature** for soaps.
2. **Properties**: **Tyndall effect** (scattering of light, visible path); **Brownian movement** (zig-zag motion, stabilises sol); **charge** and **electrophoresis** (movement in an electric field); **electro-osmosis**; **coagulation** — **Hardy–Schulze rule**: higher valence of oppositely charged ion → greater coagulating power (Al³⁺ > Ba²⁺ > Na⁺ for negative sol As₂S₃; PO₄³⁻ > SO₄²⁻ > Cl⁻ for positive Fe(OH)₃ sol). **Protective colloids**, **gold number**. Positive sol: Fe(OH)₃; negative: As₂S₃, gold, starch.
3. Preparation: **Bredig's arc** (dispersion), peptisation; purification by **dialysis**.

> **🧠 Mnemonic — Hardy–Schulze**
> **"Higher Valence, Higher Coagulating Power" — HV–HCP**
> Al³⁺ > Ba²⁺ > Na⁺ (to coagulate a negative sol)
> *Why it sticks:* the bigger the opposite charge, the quicker the sol is neutralised.

### 5.4 Emulsions
**Emulsion**: liquid dispersed in liquid; **O/W** (milk; oil in water) and **W/O** (butter, cold cream); **emulsifier** (soap, gum) stabilises. Others: aerosol, foam, gel.
**Worked example.** Alum is better than NaCl for coagulating a negative As₂S₃ sol because Al³⁺ has higher valence (Hardy–Schulze).
**Common errors.** Saying physisorption is highly specific; saying adsorbent size does not matter; confusing lyophilic with irreversible; Tyndall effect shown by true solutions.

---

## Unit VI — Isolation of Elements

### 6.1 Concentration, oxidation, reduction, electrolytic method, refining
**Steps of metallurgy.** (1) **Concentration (ore dressing)**: hydraulic washing (gravity), **magnetic separation**, **froth flotation** (sulphide ores; pine oil as collector, depressants like NaCN), **leaching** (Al: bauxite with NaOH; Ag/Au with NaCN and Zn). (2) **Calcination** (carbonates/hydrates, no air) and **roasting** (sulphides, in air). (3) **Reduction** with carbon/CO, Al (**thermite**), or **electrolysis**. (4) **Refining**: distillation (Zn, Hg), liquation (Sn), **electrolytic** (Cu, Al), **zone refining** (Si, Ge, Ga), **vapour phase** (**Mond** process for Ni, **van Arkel** for Zr, Ti), chromatography.
**Flux**: CaO/SiO₂ removes impurities as **slag**.

### 6.2 Extraction of aluminium, copper, zinc and iron
1. **Aluminium** (bauxite Al₂O₃·2H₂O): **Bayer/Hall–Heroult**; electrolysis of Al₂O₃ in molten **cryolite Na₃AlF₆** + CaF₂ (lower m.p., increases conductivity) with graphite anode/cathode: cathode Al³⁺ + 3e⁻ → Al; anode O²⁻ → O₂ (CO, CO₂ with graphite).
2. **Copper** (copper pyrites CuFeS₂): froth flotation, roasting, smelting; **Bessemer converter** gives blister copper (SO₂ bubbles); self-reduction 2Cu₂O + Cu₂S → 6Cu + SO₂; refined electrolytically.
3. **Zinc** (zinc blende ZnS): roast to ZnO, reduce by coke at 1673 K; distillation.
4. **Iron** (haematite Fe₂O₃): **blast furnace**; zones: 500–800 K (3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂), 900–1500 K (Fe₂O₃ + CO → 2FeO), lower zones C + O₂; slag CaSiO₃ (CaO + SiO₂); products: **pig iron** (4% C), cast iron, wrought iron (purest).

### 6.3 Ellingham diagram
Plot of **ΔG° vs T** for oxide formation; a metal reduces the oxide of another metal if its line lies lower (more negative ΔG°); carbon line slopes down for CO (2C + O₂ → 2CO), so carbon can reduce oxides at high T; Al reduces Cr₂O₃ (thermite). **ΔG° = ΔH° − TΔS°**; slopes mostly positive (gas consumed → ΔS −ve).

> **🧠 Mnemonic — metallurgy order**
> **"Cool Roasting Reduces Rust" — Concentration, Roasting/calcination, Reduction, Refining**
> *Why it sticks:* the four steps in sequence.

> **🧠 Mnemonic — ores**
> **"Bauxite = Al, Pyrites = Cu, Blende = Zn, Haematite = Fe"**

**Worked example.** Why is cryolite added in Al extraction? Lowers melting point of Al₂O₃ (2323 K) to ~1140 K and increases conductivity.
**Common errors.** Calling calcination "heating in air"; electrolysing pure Al₂O₃; saying CO reduces ZnO at low temp.

---

## Unit VII — The p-Block Elements

### 7.1 Group 15 — ammonia, nitric acid, oxides of nitrogen, phosphorus allotropes, phosphine, oxoacids
**Group 15**: ns²np³; N, P, As, Sb, Bi; electronegativity and non-metallic character fall down the group; **basic strength of hydrides NH₃ > PH₃ > AsH₃ > SbH₃ > BiH₃**; bond angle 107° → 91°.
1. **Ammonia**: **Haber's process** N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −46.1 kJ), **Fe catalyst, Mo promoter, ~200 atm, ~700 K**; lab: 2NH₄Cl + Ca(OH)₂ → 2NH₃ + CaCl₂ + 2H₂O. Trigonal pyramidal, basic, forms [Cu(NH₃)₄]²⁺ deep blue.
2. **Nitric acid**: **Ostwald process** — 4NH₃ + 5O₂ → 4NO + 6H₂O (Pt–Rh, 500 K, 9 bar); 2NO + O₂ → 2NO₂; 3NO₂ + H₂O → 2HNO₃ + NO. Conc. HNO₃ passivates Al, Cr.
3. **Oxides of nitrogen**: N₂O (+1), NO (+2), N₂O₃ (+3), NO₂ (+4), N₂O₄ (+4), N₂O₅ (+5).
4. **Phosphorus allotropes**: **white** (P₄ tetrahedral, reactive, glows, stored under water), **red** (polymeric, less reactive), **black**.
5. **Phosphine PH₃**: from Ca₃P₂ + 6H₂O or white P + NaOH; spontaneously flammable.
6. **Oxoacids**: H₃PO₂ (hypophosphorous, +1), H₃PO₃ (phosphorous, +3, dibasic), H₃PO₄ (orthophosphoric, +5, tribasic).

> **🧠 Mnemonic — oxidation states of N oxides**
> **"N-O-N-O-N-O" — N₂O +1, NO +2, N₂O₃ +3, NO₂ +4, N₂O₅ +5**
> *Why it sticks:* states climb by one as oxygen increases.

### 7.2 Group 16 — dioxygen, ozone, sulphur allotropes, sulphuric acid (contact process)
**Group 16** (chalcogens): O, S, Se, Te, Po; **H₂O > H₂S** differ in hydrogen bonding; acidity of H₂E increases down the group (H₂O < H₂S < H₂Se < H₂Te).
1. **Dioxygen**: from KClO₃/MnO₂ heating; paramagnetic.
2. **Ozone**: 3O₂ ⇌ 2O₃ (silent electric discharge); bent, powerful oxidiser; protects from UV; depleted by NO and CFCs.
3. **Sulphur allotropes**: **rhombic (α, stable below 369 K)**, **monoclinic (β, stable above 369 K)**, S₈ puckered rings.
4. **Sulphuric acid – contact process**: S + O₂ → SO₂; 2SO₂ + O₂ ⇌ 2SO₃ (**V₂O₅ catalyst, 2 bar, 720 K**); SO₃ + H₂SO₄ → oleum (H₂S₂O₇); oleum + H₂O → 2H₂SO₄. Dehydrating, oxidising, strong acid. **SO₂**: bleaching agent; acid rain.

### 7.3 Group 17 — halogens, interhalogens, oxoacids
**Halogens** (F, Cl, Br, I, At): electron gain enthalpy most negative for Cl (not F); oxidising power F₂ > Cl₂ > Br₂ > I₂; **HX acid strength** HF < HCl < HBr < HI; thermal stability decreases HF > HI.
1. **Chlorine**: **Deacon's process** 4HCl + O₂ → 2Cl₂ + 2H₂O (CuCl₂, 723 K); **electrolysis of brine**; bleaching action (oxidising, permanent, in presence of moisture).
2. **HCl**: NaCl + H₂SO₄ → NaHSO₄ + HCl; **aqua regia** 3 HCl : 1 HNO₃ dissolves Au and Pt.
3. **Interhalogens**: XX′ (ClF, BrF, ICl), XX′₃ (ClF₃, BrF₃), XX′₅ (IF₅, BrF₅), XX′₇ (IF₇); **more reactive than halogens** (except F₂); geometries: XX′₃ **bent T-shaped**, XX′₅ **square pyramidal**, IF₇ **pentagonal bipyramidal**.
4. **Oxoacids**: HOCl (hypochlorous), HClO₂, HClO₃, HClO₄ (acid strength increases with oxidation state).

### 7.4 Group 18 — noble gases
He, Ne, Ar, Kr, Xe, Rn; complete shells; large atomic size; **Bartlett (1962) XePtF₆**. Compounds of Xe: **XeF₂ (linear), XeF₄ (square planar), XeF₆ (distorted octahedral), XeO₃ (pyramidal), XeOF₄ (square pyramidal)**. Uses: He in balloons/diving, Ne signs, Ar inert atmosphere.

> **🧠 Mnemonic — noble gas order**
> **"Hello Nobody Ate Kale, Xenon Runs" — He, Ne, Ar, Kr, Xe, Rn**
> *Why it sticks:* the initial letters follow the group.

> **🧠 Mnemonic — halogen reactivity/acid**
> **"Fluorine Fights, Iodine Is Inert as acid-gives-HI strongest"** — oxidising F > Cl > Br > I; HX acidity HI > HBr > HCl > HF
> *Why it sticks:* the two orders run in opposite directions.

**Worked example.** Find the oxidation state of P in H₃PO₃: 3(+1) + P + 3(−2) = 0 → P = **+3**.
**Common errors.** Saying F has the highest electron gain enthalpy; confusing Ostwald and Haber conditions; drawing XeF₄ as tetrahedral.

---

## Unit VIII — The d- and f-Block Elements

### 8.1 Electronic configuration
**d-block**: (n−1)d¹⁻¹⁰ ns¹⁻²; exceptions **Cr (3d⁵4s¹)** and **Cu (3d¹⁰4s¹)** (half and full filling). Zn, Cd, Hg (d¹⁰) are not truly transition elements. **f-block**: 4f (lanthanoids) and 5f (actinoids).

### 8.2 Transition-metal properties
Metallic, high m.p. (strong metallic bonding; max at middle), **variable oxidation states** (Mn +2 to +7), **coloured ions** (d–d transition; Sc³⁺ and Zn²⁺ colourless), **paramagnetism** (μ = √[n(n+2)] BM), **catalytic activity** (Fe, V₂O₅, Ni, Pt), **complex formation**, high enthalpies of atomisation.

### 8.3 Interstitial compounds and alloys
Small atoms (H, C, N) occupy interstitial voids: hard, high m.p., chemically inert, conduct (TiC, Fe₃H). **Alloys**: brass (Cu + Zn), bronze (Cu + Sn), steel; **Misch metal** (lanthanoid + Fe).

### 8.4 K₂Cr₂O₇ and KMnO₄
1. **K₂Cr₂O₇**: from chromite FeCr₂O₄ → Na₂CrO₄ → Na₂Cr₂O₇ → K₂Cr₂O₇. Chromate (yellow, CrO₄²⁻) ⇌ dichromate (orange, Cr₂O₇²⁻): acid gives dichromate, alkali gives chromate. Oxidant in acid: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.
2. **KMnO₄**: from pyrolusite MnO₂ → K₂MnO₄ (green) → KMnO₄ (purple; electrolytic or oxidative). Acid: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (colourless); neutral/alkaline: MnO₂ (brown); strongly alkaline: MnO₄²⁻. Oxidises Fe²⁺, oxalate (warm), I⁻, H₂S, SO₂.

### 8.5 Lanthanoid contraction
Steady decrease in size from La³⁺ to Lu³⁺ due to **poor shielding by 4f** electrons. **Consequences**: similar radii of 4d and 5d elements (Zr ≈ Hf; Nb ≈ Ta) so difficult separation; decreasing basicity of Ln(OH)₃.

### 8.6 Actinoids
5f; **radioactive**; wider range of oxidation states (+3 to +7); greater actinoid contraction; **U, Np, Pu**; **lanthanoid** common +3 (Ce +4, Eu +2).

> **🧠 Mnemonic — 3d series**
> **"Scandalous Ti Vampires Craved Many Fresh Cold Nice Cups of Zinc" — Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn**
> *Why it sticks:* the initials follow the atomic numbers 21–30.

**Worked example.** Magnetic moment of Mn²⁺ (3d⁵, n = 5): μ = √(5×7) = √35 ≈ **5.92 BM**.
**Common errors.** Writing Cr as 3d⁴4s²; calling Zn²⁺ coloured; assigning MnO₂ in acid; stating lanthanoid contraction as due to 5f.

---

## Unit IX — Coordination Compounds

### 9.1 Ligands, coordination number, shapes
1. **Coordination entity** = central metal + ligands. **Ligands**: unidentate (Cl⁻, NH₃, H₂O), bidentate (**en**, **ox²⁻**), polydentate (**EDTA**, hexadentate), **ambidentate** (NO₂⁻/ONO⁻, SCN⁻/NCS⁻), **chelate** rings (stable).
2. **Coordination number** = number of donor atoms bonded to the metal. **Shapes**: CN 4 tetrahedral (sp³; [NiCl₄]²⁻) or square planar (dsp²; [Ni(CN)₄]²⁻, [Pt(NH₃)₂Cl₂]); CN 6 octahedral (d²sp³ inner, sp³d² outer).
3. **Homoleptic** vs **heteroleptic**; **counter ions** outside the bracket; **oxidation number** of the metal.

### 9.2 IUPAC nomenclature
Rules: cation first then anion; ligands **alphabetical** (prefix di, tri ignored), anionic ligands end "-o" (chlorido, cyanido), neutral by name (**aqua** H₂O, **ammine** NH₃, **carbonyl** CO); metal with oxidation state in roman numerals; if the complex is an anion, the metal ends in **-ate** (ferrate, cuprate; Latin name: ferrate, argentate, aurate, plumbate, stannate).
Example: **[Co(NH₃)₅Cl]Cl₂** = pentaamminechloridocobalt(III) chloride; **K₄[Fe(CN)₆]** = potassium hexacyanidoferrate(II).

### 9.3 Isomerism
1. **Structural**: **ionisation** ([Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br), **linkage** (NO₂/ONO), **coordination** ([Co(NH₃)₆][Cr(CN)₆] and the swapped), **hydrate/solvate** ([Cr(H₂O)₆]Cl₃ violet; [Cr(H₂O)₅Cl]Cl₂·H₂O).
2. **Stereoisomerism**: **geometrical** (cis/trans; square planar MA₂B₂; octahedral MA₄B₂; **fac/mer** for MA₃B₃) and **optical** (octahedral [Co(en)₃]³⁺, cis-[CoCl₂(en)₂]).

### 9.4 Werner's theory, VBT, CFT
1. **Werner**: **primary (ionisable) valence** = oxidation state; **secondary (non-ionisable) valence** = coordination number; AgCl precipitation tests count ionisable Cl⁻.
2. **VBT**: ligand lone pairs fill hybrid orbitals; **inner-orbital** (low spin, d²sp³; strong field CN⁻) vs **outer-orbital** (high spin sp³d²; weak field F⁻, H₂O); magnetic moment √[n(n+2)] BM.
3. **CFT**: d-orbital splitting; octahedral: **t₂g** (lower) and **e_g** (higher) with Δ₀; tetrahedral e and t₂ with Δt = (4/9)Δ₀. **Spectrochemical series**: I⁻ < Br⁻ < SCN⁻ < Cl⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA < NH₃ < en < CN⁻ < CO. Colour arises from d–d transitions.

> **🧠 Mnemonic — spectrochemical series (weak to strong)**
> **"I Brought Some Clean Food Over; Water, Ethylenediamine, CN-Chips"** (loose key)
> I⁻, Br⁻, SCN⁻, Cl⁻, F⁻, OH⁻/ox²⁻, H₂O, NH₃, en, CN⁻, CO
> *Why it sticks:* a food story reproduces the ordered series (weak field → strong field).
> *Note:* weak field I⁻ → strong field CO; strong-field ligands give low-spin complexes.

### 9.5 Importance in analysis, metallurgy and biology
**Analysis**: Ni²⁺ with **DMG** (red precipitate), Cu²⁺ with NH₃ (deep blue), hardness of water by EDTA. **Metallurgy**: Au/Ag via cyanide complexes; **Mond** [Ni(CO)₄]. **Biology**: **chlorophyll (Mg)**, **haemoglobin (Fe²⁺)**, **vitamin B₁₂ (Co)**. **Medicine**: **cis-platin** (anticancer), EDTA for lead poisoning, photography (Na₃[Ag(S₂O₃)₂]).

**Worked example.** Magnetic moment of [Fe(CN)₆]⁴⁻: Fe²⁺ d⁶, strong ligand → low spin t₂g⁶, 0 unpaired, d²sp³, **diamagnetic**. [FeF₆]³⁻: Fe³⁺ d⁵ high spin, 5 unpaired, μ = √35 = 5.92 BM.
**Common errors.** Naming ligands in the order written rather than alphabetically; counting counter-ion in the coordination number; calling NH₃ "amino" instead of "ammine"; thinking CN⁻ is a weak-field ligand.

---

## Unit X — Haloalkanes and Haloarenes

### 10.1 Nature of the C–X bond
C–X is polar (C^δ+–X^δ−); bond length C–F < C–Cl < C–Br < C–I; **bond enthalpy decreases** C–F > C–Cl > C–Br > C–I; boiling points RI > RBr > RCl > RF (higher mass); **branching lowers** b.p. Classification: primary, secondary, tertiary; allylic, benzylic, vinylic, aryl. **Preparation**: from alcohols (SOCl₂ best — gaseous by-products; PCl₅; HX with ZnCl₂, **Lucas**), **Finkelstein** (RCl + NaI/acetone → RI), **Swarts** (R–Cl + AgF → R–F), **Sandmeyer**, free-radical halogenation.

### 10.2 SN1 and SN2 mechanisms
| | **SN2** | **SN1** |
|---|---|---|
| Steps | one (concerted) | two (carbocation) |
| Rate | k[RX][Nu] (second order) | k[RX] (first order) |
| Stereochemistry | **inversion (Walden)** | **racemisation** |
| Substrate | CH₃ > 1° > 2° > 3° | 3° > 2° > 1° |
| Solvent | polar aprotic | polar protic |
**Elimination (E2, Saytzeff)**: with alcoholic KOH gives the more substituted alkene; aqueous KOH gives substitution.

### 10.3 Optical rotation
**Chirality**: carbon with four different groups (stereocentre); **enantiomers** rotate plane-polarised light in opposite directions (**dextro +**, **laevo −**); **racemic mixture** (±) is optically inactive; R/S via CIP rules.

> **🧠 Mnemonic — SN1 vs SN2**
> **"SN1: 1 step slow, 3° tertiary, racemic; SN2: 2 species, Inversion, primary"**
> SN1 — carbocation, tertiary, racemisation
> SN2 — backside attack, primary, inversion
> *Why it sticks:* the numeral matches the rate-law order.

### 10.4 Haloarenes and directive influence
Aryl halides are **less reactive in nucleophilic substitution** (resonance partial double-bond character, sp² C–X, phenyl cation unstable) but react with **NaOH at 623 K, 300 atm (Dow)** and when **ortho/para-NO₂** present. In **electrophilic substitution** the halogen is **deactivating but ortho–para directing**. **Wurtz–Fittig** and **Fittig** reactions; **Grignard** reagent (RMgX in dry ether).

### 10.5 Dichloromethane, chloroform, iodoform, freons, DDT
1. **CH₂Cl₂** solvent, paint remover — harms CNS.
2. **CHCl₃** anaesthetic (earlier); oxidised by air to toxic **phosgene** (COCl₂), stored in dark bottles.
3. **CHI₃ (iodoform)** antiseptic; yellow ppt in iodoform test.
4. **Freons** (CFCs) refrigerants — **deplete ozone**.
5. **DDT** insecticide (p,p′-dichlorodiphenyltrichloroethane), non-biodegradable, bio-accumulates.
**Worked example.** Arrange CH₃Cl, CH₃Br, CH₃I by SN2 reactivity: C–I weakest, I⁻ best leaving group → **CH₃I > CH₃Br > CH₃Cl**.
**Common errors.** Saying SN1 gives inversion; saying aryl halides do SN2 easily; Saytzeff vs Hofmann confusion.

---

## Unit XI — Alcohols, Phenols and Ethers

### 11.1 Preparation and properties of alcohols
1. **Preparation**: hydration of alkenes (Markovnikov), **hydroboration–oxidation** (anti-Markovnikov), reduction of carbonyls (LiAlH₄, NaBH₄), **Grignard** (HCHO → 1°; other aldehydes → 2°; ketones → 3°).
2. **Properties**: H-bonding gives high b.p. and solubility; acidic order **1° > 2° > 3°**; reactions with Na (H₂), HX (Lucas test: 3° immediate, 2° 5 min, 1° none), oxidation (**PCC** stops at aldehyde, KMnO₄/K₂Cr₂O₇ gives acid; 2° → ketone; 3° resists).

### 11.2 Mechanism of dehydration
Conc. H₂SO₄, **443 K** → alkene (E1: protonation, carbocation, loss of H⁺); 413 K → **ether** (SN2). Ease of dehydration: 3° > 2° > 1°.

### 11.3 Phenols — acidity and electrophilic substitution
1. **Acidity**: phenoxide is resonance-stabilised; phenol (pKa ≈ 10) stronger than alcohols, weaker than carboxylic acids; **EWG (–NO₂) increase acidity** (2,4,6-trinitrophenol = **picric acid**), EDG decrease.
2. **Electrophilic substitution** (–OH ortho/para-directing, activating): nitration (dil. HNO₃ gives o- and p-nitrophenol; conc. gives picric acid), bromination (Br₂/water gives **2,4,6-tribromophenol**), **Kolbe** (phenoxide + CO₂ → salicylic acid), **Reimer–Tiemann** (CHCl₃ + NaOH → salicylaldehyde), **FeCl₃ test** (violet).
3. Preparation: cumene process (phenol + acetone), from diazonium salt.

### 11.4 Ethers
Preparation: **Williamson** (RONa + R′X; use primary halide), dehydration of alcohols. Properties: C–O cleaved by HI (R–O–R′ + HI → R–I + R′OH; with 3° alkyl via SN1); **electrophilic substitution** of anisole gives ortho/para; diethyl ether is flammable, forms peroxides.

> **🧠 Mnemonic — Lucas test**
> **"Three Immediately, Two in Minutes, One Never"**
> 3° — turbid at once; 2° — ~5 minutes; 1° — only on heating
> *Why it sticks:* stability of the carbocation decides the order.

**Worked example.** Prepare tert-butyl methyl ether: use **CH₃ONa + (CH₃)₃CCl**? No — 3° halide gives elimination; instead use **(CH₃)₃CONa + CH₃I** (Williamson requires primary alkyl halide).
**Common errors.** Using a tertiary alkyl halide in Williamson; saying phenol is a stronger acid than carboxylic acids; 3° alcohols oxidise easily.

---

## Unit XII — Aldehydes, Ketones and Carboxylic Acids

### 12.1 Carbonyl group
C=O is planar, sp², polar (C^δ+, O^δ−); aldehydes more reactive than ketones (steric and electronic). Preparation: oxidation of 1°/2° alcohols, **Rosenmund** (acyl chloride + H₂/Pd–BaSO₄), **Stephen** (RCN + SnCl₂/HCl then H₂O), **Etard** (toluene + CrO₂Cl₂ → benzaldehyde), **Friedel–Crafts acylation**, ozonolysis.

### 12.2 Nucleophilic addition mechanism
Nu⁻ attacks C^δ+ to give tetrahedral alkoxide, then protonation. Reactivity: **HCHO > CH₃CHO > RCHO > ArCHO > RCOR′**. Reactions: **HCN** (cyanohydrin), **NaHSO₃**, ROH (acetal), **NH₂OH** (oxime), NH₂NH₂ (hydrazone), 2,4-DNP (orange ppt). **Reduction**: NaBH₄/LiAlH₄ → alcohol; **Clemmensen** (Zn–Hg/HCl) and **Wolff–Kishner** (NH₂NH₂/KOH) → alkane. **Oxidation tests**: **Tollens** (silver mirror, aldehydes), **Fehling's** (red Cu₂O; aliphatic aldehydes), **iodoform** (methyl ketones/CH₃CH(OH)–).

### 12.3 Alpha-hydrogen reactivity
α-H acidic (enolate resonance): **aldol condensation** (2CH₃CHO → 3-hydroxybutanal with dil. NaOH, then dehydration to crotonaldehyde); **Cannizzaro** (no α-H: HCHO, benzaldehyde → alcohol + acid salt with conc. NaOH); **HVZ reaction** in acids.

### 12.4 Carboxylic acids — acidity, preparation, properties
1. **Preparation**: oxidation of alcohols/aldehydes/alkylbenzenes (KMnO₄), hydrolysis of nitriles/amides, Grignard + CO₂.
2. **Acidity**: carboxylate resonance-stabilised; **EWG increase acidity** (ClCH₂COOH > CH₃COOH; FCH₂COOH > ClCH₂COOH; CF₃COOH strongest), EDG decrease; benzoic acid (pKa 4.2) > acetic (4.76); HCOOH strongest simple acid.
3. **Reactions**: esterification (conc. H₂SO₄), with PCl₅/SOCl₂ to acyl chloride, **NaHCO₃ effervescence** (test), reduction to alcohols (LiAlH₄/B₂H₆), **decarboxylation** (soda lime), HVZ (Br₂/red P gives α-bromo acid).

> **🧠 Mnemonic — named reactions of carbonyls**
> **"Ros-Ste-Eta" (preparation of aldehydes)** — Rosenmund, Stephen, Etard
> **"CWA" (reduction to alkane): Clemmensen (acid), Wolff–Kishner (base)**
> *Why it sticks:* the two reductions are acidic versus basic ("Clem" = acid medium, "Wolff" = base).

**Worked example.** Distinguish pentan-2-one from pentan-3-one: **iodoform test** — pentan-2-one (CH₃CO–) gives yellow CHI₃; pentan-3-one does not.
**Common errors.** Applying Cannizzaro to aldehydes with α-H; saying ketones give Tollens' test; ranking acidity wrongly with +I groups.

---

## Unit XIII — Amines

### 13.1 Classification, preparation, properties
1. **Classes**: 1° (RNH₂), 2° (R₂NH), 3° (R₃N); pyramidal; sp³ N with lone pair.
2. **Preparation**: reduction of nitro/nitrile/amide; **ammonolysis** of alkyl halides (mixture); **Gabriel phthalimide** (pure 1° aliphatic amines; not aryl); **Hofmann bromamide** (RCONH₂ + Br₂ + 4NaOH → RNH₂, one carbon less).
3. **Properties**: H-bonding (1° > 2° > 3° b.p.); **basic strength (aqueous)**: ethyl series (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃; methyl series (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃; aromatic amines are weaker bases (aniline pKb 9.38) as lone pair is delocalised; EDG increase and EWG decrease basicity. Reactions: alkylation, **acylation**, **carbylamine** (isocyanide smell; 1° only), **Hinsberg** (benzenesulfonyl chloride), electrophilic substitution of aniline (bromine water → 2,4,6-tribromoaniline; protect by acetylation).

### 13.2 Identification of primary, secondary and tertiary amines
1. **Hinsberg's test**: 1° gives sulphonamide **soluble in alkali**; 2° gives **insoluble**; 3° does not react.
2. **Carbylamine**: 1° only.
3. **Nitrous acid**: aliphatic 1° → N₂ + alcohol; aromatic 1° → diazonium salt (0–5 °C); 2° → yellow oily nitrosamine.

### 13.3 Diazonium salts in synthesis
ArN₂⁺Cl⁻ from aniline + NaNO₂ + HCl at 273–278 K. **Replacement**: **Sandmeyer** (CuCl/HCl, CuBr/HBr, CuCN/KCN), **Gattermann** (Cu powder), KI, HBF₄ (**Balz–Schiemann** → ArF), H₃PO₂ (Ar–H), H₂O (phenol). **Coupling**: with phenol (alkaline; p-hydroxyazobenzene, orange) and aniline (weakly acidic; p-aminoazobenzene, yellow) → **azo dyes**.

> **🧠 Mnemonic — basicity of aliphatic amines (aqueous)**
> **"Two on top, Ammonia at the bottom"**
> 2° amine is strongest in both series; NH₃ is weakest; 1° and 3° swap places (ethyl: 3° > 1°; methyl: 1° > 3°)
> *Why it sticks:* secondary amines always win; learn the 1°/3° swap separately.

**Worked example.** Convert benzamide to aniline: **Hofmann bromamide** — C₆H₅CONH₂ + Br₂ + 4NaOH → C₆H₅NH₂ + 2NaBr + Na₂CO₃ + 2H₂O.
**Common errors.** Using Gabriel synthesis for aromatic amines; forgetting that Hofmann loses a carbon; forgetting to protect –NH₂ before nitration.

---

## Unit XIV — Biomolecules

### 14.1 Carbohydrates
**Definition.** Optically active polyhydroxy aldehydes/ketones. Classes: **monosaccharides** (glucose, fructose), **oligosaccharides** (sucrose = glucose + fructose, α-1,2 glycosidic; maltose = 2 glucose α-1,4; lactose = galactose + glucose β-1,4), **polysaccharides** (**starch** = amylose + amylopectin; **cellulose** β-1,4; **glycogen**).
**Glucose**: C₆H₁₂O₆, open chain (aldohexose, evidence: acetylation of 5 –OH, oxidation to gluconic and saccharic acid, HI → n-hexane) and **cyclic pyranose** (α and β anomers; **mutarotation**; Haworth structure). **Reducing sugars** (free hemiacetal OH: glucose, maltose, lactose); sucrose non-reducing; **invert sugar** (hydrolysis gives glucose [+] and fructose [−]).

### 14.2 Proteins — amino acids, peptide bond, structure levels, denaturation
1. **α-Amino acids** (NH₂ and COOH on the same carbon); 20 standard; **zwitterion**; essential (not synthesised: valine, leucine, isoleucine, lysine, etc.).
2. **Peptide bond**: –CO–NH– linkage.
3. **Structure**: **primary** (sequence), **secondary** (**α-helix**, β-pleated sheet; H-bonds), **tertiary** (folding; fibrous vs globular), **quaternary** (subunits, e.g. haemoglobin).
4. **Denaturation**: loss of secondary/tertiary structure by heat, pH or salts (boiling egg, curdling milk); primary structure intact.

### 14.3 Enzymes
Biocatalysts (mostly proteins); specific; high turnover; active sites; **lock-and-key/induced fit**; optimum pH and temperature; **inhibitors** reduce activity (drug action). Examples: invertase (sucrose), zymase, urease, pepsin, **maltase**.

### 14.4 Vitamins
**Fat-soluble**: **A, D, E, K**; **water-soluble**: **B-complex and C** (not stored; supplied regularly).
| Vitamin | Deficiency disease |
|---|---|
| A | Xerophthalmia, night blindness |
| B₁ | Beriberi |
| B₂ | Cheilosis, digestive disorders |
| B₆ | Convulsions |
| B₁₂ | Pernicious anaemia |
| C | Scurvy |
| D | Rickets, osteomalacia |
| E | Increased fragility of RBCs |
| K | Increased blood clotting time |

> **🧠 Mnemonic — fat-soluble vitamins**
> **"ADEK"** — A, D, E, K are fat soluble; B and C are water soluble.
> *Why it sticks:* sounds like the word "a-deck".

### 14.5 Nucleic acids — DNA and RNA
Polymers of **nucleotides** (base + sugar + phosphate). **DNA**: β-D-2-deoxyribose, A, G, C, T, double helix, genetic information; **RNA**: β-D-ribose, A, G, C, **U**, single-stranded; types **mRNA, rRNA, tRNA**. A–T 2 H-bonds, G–C 3. **Replication** and **protein synthesis**, **DNA fingerprinting**.

**Worked example.** Maltose on hydrolysis gives 2 glucose (α-1,4); sucrose gives glucose + fructose; why sucrose is non-reducing: both anomeric carbons are involved in the glycosidic bond.
**Common errors.** Saying sucrose is reducing; mixing α/β linkage of starch and cellulose; saying denaturation breaks peptide bonds.

---

## Unit XV — Polymers

### 15.1 Classification
By **source** (natural, semi-synthetic [cellulose acetate], synthetic); **structure** (linear, branched, cross-linked); **mode of polymerisation** (addition, condensation); **molecular forces** (elastomers, fibres, thermoplastics, thermosetting).

### 15.2 Addition and condensation polymerisation
1. **Addition**: from unsaturated monomers by **free-radical** (peroxide), cationic or anionic chain mechanism; **polythene (LDPE** high-pressure, 350–570 K, peroxide, branched; **HDPE** Ziegler–Natta, linear, 333–343 K, 6–7 atm), **PVC**, **teflon**, **polyacrylonitrile**.
2. **Condensation**: bifunctional monomers, loss of small molecules (H₂O, HCl).

### 15.3 Copolymerisation
Different monomers in one chain: **Buna-S** (butadiene + styrene), **Buna-N** (butadiene + acrylonitrile).

### 15.4 Rubber
**Natural rubber** = cis-1,4-polyisoprene; **vulcanisation** with sulphur (373–415 K) gives cross-links (strength, elasticity). **Neoprene** (chloroprene), Buna-N, Buna-S.

### 15.5 Polythene, nylon, polyester, bakelite
| Polymer | Monomers | Type |
|---|---|---|
| **Polythene** | ethene | addition |
| **Nylon 6,6** | hexamethylenediamine + adipic acid | condensation |
| **Nylon 6** | caprolactam | ring-opening |
| **Terylene (Dacron, PET)** | ethylene glycol + terephthalic acid | condensation |
| **Bakelite** | phenol + formaldehyde | condensation (thermosetting) |
| **Melamine–formaldehyde** | melamine + HCHO | condensation |
Also **biodegradable polymers**: **PHBV** and **Nylon-2-nylon-6**.

> **🧠 Mnemonic — Buna and Nylon names**
> **"Buna = Butadiene + Na (sodium catalyst); Nylon 6,6 = 6 C amine + 6 C acid"**
> Buna-S: butadiene + styrene; Buna-N: butadiene + acrylonitrile
> Nylon 6,6: hexamethylenediamine (6 C) + adipic acid (6 C)
> *Why it sticks:* the name carries the monomer count.

**Worked example.** For a polymer with 1000 repeat units of ethene (M = 28): M = 28 000 g/mol.
**Common errors.** Calling Bakelite thermoplastic; confusing nylon 6 and 6,6 monomers; saying vulcanisation uses oxygen.

---

## Unit XVI — Chemistry in Everyday Life

### 16.1 Drugs and classification
**Drug** = low-molecular-mass chemical affecting biological function. Classified by **pharmacological effect**, **drug action**, **chemical structure**, **molecular targets**.

### 16.2 Drug–target interaction
Targets: **enzymes** (competitive inhibitors, allosteric sites) and **receptors** (agonists mimic; **antagonists** block).

### 16.3 Antacids, antihistamines, antimicrobials, antifertility drugs
1. **Antacids**: NaHCO₃, Mg(OH)₂, Al(OH)₃ (**ranitidine/cimetidine** inhibit acid release).
2. **Antihistamines**: **brompheniramine, terfenadine** (not interfere with HCl secretion).
3. **Neurologically active**: **tranquilisers** (equanil, valium), analgesics (**aspirin**, paracetamol non-narcotic; **morphine, codeine** narcotic).
4. **Antimicrobials**: antibiotics (**penicillin** bactericidal; chloramphenicol; **ofloxacin**), antiseptics (dettol, **boric acid, iodine tincture**) and disinfectants (Cl₂ at 0.2–0.4 ppm; SO₂).
5. **Antifertility**: **norethindrone** (synthetic progesterone) and ethynylestradiol (**novestrol**).

### 16.4 Food chemicals
**Preservatives** (sodium benzoate); **artificial sweeteners**: **saccharin** (550×), **aspartame** (100×; unstable at cooking temperature), **alitame**, **sucralose** (600×); **antioxidants** (**BHT, BHA**); food colours.

### 16.5 Soaps and detergents
1. **Soaps**: sodium/potassium salts of fatty acids; **saponification** of fats with NaOH; not effective in hard water (Ca²⁺, Mg²⁺ scum); **micelle** formation.
2. **Detergents**: **anionic** (sodium alkyl sulphates, sodium dodecylbenzenesulphonate), **cationic** (quaternary ammonium; cetyltrimethylammonium bromide), **non-ionic**; **biodegradable** with straight chains; branched chains cause pollution.

> **🧠 Mnemonic — analgesics and antipyretics**
> **"Narcotic = Numbing Opium (morphine, codeine); Non-narcotic = Normal pain (aspirin, paracetamol)"**
> *Why it sticks:* the alliteration separates the two classes.

**Worked example.** Why can soap not be used in hard water? Ca²⁺ and Mg²⁺ form insoluble calcium/magnesium soaps (scum); detergents' Ca/Mg salts are soluble.
**Common errors.** Saying aspirin is a narcotic; confusing antiseptic and disinfectant (antiseptics are applied to living tissue); calling soaps non-biodegradable.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | packing efficiency | "52, 68, 74 — Simple, Body, Face" | SC 52%, BCC 68%, FCC 74% |
| 2 | Schottky vs Frenkel | "Schottky Shortage (density down), Frenkel Fugitive (ion moves, density same)" |  |
| 3 | the four colligative properties | "Very Brave Fighters Overcome"** — Vapour-pressure lowering, Boiling-point elevation, Freezing-point depression, Osmotic pressure | Why it sticks:* the initial letters give the four properties in textbook order. |
| 4 | redox | "OIL RIG" and "AN OX, RED CAT" | Oxidation Is Loss, Reduction Is Gain; ANode = OXidation, REDuction at CAThode |
| 5 | Kohlrausch | "Ions Travel Independently at Infinite dilution"** — I.T.I. | Why it sticks:* the law's meaning is in the sentence. |
| 6 | units of k | "Zero: mol L⁻¹ s⁻¹; First: s⁻¹ (Frequency); Second: L mol⁻¹ s⁻¹" | Why it sticks:* first-order k is a frequency — only "per second". |
| 7 | Hardy–Schulze | "Higher Valence, Higher Coagulating Power" — HV–HCP | Al³⁺ > Ba²⁺ > Na⁺ (to coagulate a negative sol) |
| 8 | metallurgy order | "Cool Roasting Reduces Rust" — Concentration, Roasting/calcination, Reduction, Refining | Why it sticks:* the four steps in sequence. |
| 9 | ores | "Bauxite = Al, Pyrites = Cu, Blende = Zn, Haematite = Fe" |  |
| 10 | oxidation states of N oxides | "N-O-N-O-N-O" — N₂O +1, NO +2, N₂O₃ +3, NO₂ +4, N₂O₅ +5 | Why it sticks:* states climb by one as oxygen increases. |
| 11 | noble gas order | "Hello Nobody Ate Kale, Xenon Runs" — He, Ne, Ar, Kr, Xe, Rn | Why it sticks:* the initial letters follow the group. |
| 12 | halogen reactivity/acid | "Fluorine Fights, Iodine Is Inert as acid-gives-HI strongest"** — oxidising F > Cl > Br > I; HX acidity HI > HBr > HCl > HF | Why it sticks:* the two orders run in opposite directions. |
| 13 | 3d series | "Scandalous Ti Vampires Craved Many Fresh Cold Nice Cups of Zinc" — Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn | Why it sticks:* the initials follow the atomic numbers 21–30. |
| 14 | spectrochemical series (weak to strong) | "I Brought Some Clean Food Over; Water, Ethylenediamine, CN-Chips"** (loose key) | I⁻, Br⁻, SCN⁻, Cl⁻, F⁻, OH⁻/ox²⁻, H₂O, NH₃, en, CN⁻, CO ; Note:* weak field I⁻ → strong field CO; strong-field ligands give low-spin complexes. |
| 15 | SN1 vs SN2 | "SN1: 1 step slow, 3° tertiary, racemic; SN2: 2 species, Inversion, primary" | SN1 — carbocation, tertiary, racemisation ; SN2 — backside attack, primary, inversion |
| 16 | Lucas test | "Three Immediately, Two in Minutes, One Never" | 3° — turbid at once; 2° — ~5 minutes; 1° — only on heating |
| 17 | named reactions of carbonyls | "Ros-Ste-Eta" (preparation of aldehydes)** — Rosenmund, Stephen, Etard | "CWA" (reduction to alkane): Clemmensen (acid), Wolff–Kishner (base) |
| 18 | basicity of aliphatic amines (aqueous) | "Two on top, Ammonia at the bottom" | 2° amine is strongest in both series; NH₃ is weakest; 1° and 3° swap places (ethyl: 3° > 1°; methyl: 1° > 3°) |
| 19 | fat-soluble vitamins | "ADEK"** — A, D, E, K are fat soluble; B and C are water soluble. | Why it sticks:* sounds like the word "a-deck". |
| 20 | Buna and Nylon names | "Buna = Butadiene + Na (sodium catalyst); Nylon 6,6 = 6 C amine + 6 C acid" | Buna-S: butadiene + styrene; Buna-N: butadiene + acrylonitrile ; Nylon 6,6: hexamethylenediamine (6 C) + adipic acid (6 C) |
| 21 | analgesics and antipyretics | "Narcotic = Numbing Opium (morphine, codeine); Non-narcotic = Normal pain (aspirin, paracetamol)" | Why it sticks:* the alliteration separates the two classes. |

---

## Sources

- *Chemistry Part 1 and Part 2*, GSSTB (NCERT-derived), Standard 12; NCERT Chemistry Class XII; NEET-UG syllabus (NTA).
- Parent syllabus: `../GJ_Class-12_Science-PCB.md`
- NCERT textbooks (source set for GSSTB Standard 12 Science volumes): https://ncert.nic.in/textbook.php
- GSEB: https://www.gseb.org · GSSTB: https://gujarat-education.gov.in/textbook/
