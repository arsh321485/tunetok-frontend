---
notes_for: school|GA|Class-12|Science-PCM
board: GBSHSE (Goa Board)
level: Class 12 (Senior Secondary / Board)
subject: Chemistry
textbook: Chemistry Textbook for Class XII, Parts I and II (NCERT)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-16
---

# GBSHSE Class 12 (PCM) — Chemistry (code H-4703): Complete Study Notes
*Based on the syllabus in `../GA_Class-12_Science-PCM.md` §3.2 · Textbook: NCERT Chemistry XII Parts I and II*

## How to use these notes
The Board's rationalised course has **ten units**; each is a `##` section and every sub-topic named in the syllabus is its own `###`. Items the syllabus marks as excluded (van't Hoff numericals, CFT diagrams, polysaccharide and nucleic-acid structures) are noted but not developed. Mnemonics are marked 🧠 and gathered at the end. Useful constants: R = 8.314 J K⁻¹ mol⁻¹, F = 96500 C mol⁻¹.

---

## Unit 1 — Solutions (Board: 7±1)

### 1.1 Types of solutions

**Definition.** A **solution** is a homogeneous mixture of two or more substances. The component in larger amount is the **solvent**.

**Key facts.** Nine types by physical state of solute and solvent: gas in gas (air), gas in liquid (soda), gas in solid (H₂ in Pd), liquid in liquid (alcohol in water), solid in liquid (sugar in water), liquid in solid (amalgam), solid in solid (alloys), and so on.

### 1.2 Expression of concentration of solids in liquids

**Rules.**
- Mass % = (mass of solute/mass of solution) × 100.
- Mole fraction x_A = n_A/(n_A + n_B); Σx = 1.
- Molarity M = moles of solute/volume of solution (L); varies with temperature.
- Molality m = moles of solute/mass of solvent (kg); independent of temperature.
- ppm = (parts of component/total parts) × 10⁶.

**Worked example.** 4 g NaOH in 100 g water. Moles = 4/40 = 0.1; molality = 0.1/0.1 kg = 1 m. Mole fraction of NaOH = 0.1/(0.1 + 5.55) = 0.0177.

**Common errors.** Using the volume of solvent for molarity or the mass of solution for molality.

> **🧠 Mnemonic — which concentration depends on temperature**
> **"Molarity is Moody, Molality is Mass"**
> Molarity — uses volume, changes with temperature
> Molality — uses mass of solvent, stays fixed
> *Why it sticks:* mood changes, mass doesn't.

### 1.3 Solubility of gases in liquids

**Definition.** **Henry's law:** the partial pressure of a gas in the vapour phase is proportional to its mole fraction in solution: p = K_H·x. Solubility rises with pressure and falls with temperature (dissolution is exothermic).

**Applications.** Bottled soft drinks, scuba divers' bends, anoxia at high altitude.

### 1.4 Vapour pressure of liquid solutions and Raoult's law

**Definition.** **Raoult's law:** for a solution of volatile liquids, p_A = x_A p_A°, p_B = x_B p_B°, total p = p_A° + (p_B° − p_A°)x_B. For a non-volatile solute: Δp/p° = x_solute (relative lowering).

**Worked example.** p° of water at 100°C = 760 mm; mole fraction of urea 0.02: Δp = 15.2 mm, p = 744.8 mm.

### 1.5 Ideal and non-ideal solutions

**Key facts.** **Ideal:** obey Raoult's law; ΔH_mix = 0, ΔV_mix = 0 (e.g. benzene–toluene). **Non-ideal, positive deviation:** weaker A–B forces, ΔH > 0, ΔV > 0 (ethanol–water); **negative deviation:** stronger A–B forces, ΔH < 0, ΔV < 0 (acetone–chloroform, HNO₃–water). **Azeotropes:** constant-boiling mixtures (minimum-boiling with positive, maximum-boiling with negative deviation) cannot be separated by distillation.

> **🧠 Mnemonic — deviation types**
> **"Positive Pushes apart, Negative Nestles"**
> Positive deviation — weaker attraction, A and B push apart, minimum-boiling azeotrope
> Negative deviation — stronger attraction, A and B nestle together, maximum-boiling azeotrope
> *Why it sticks:* P pushes, N nestles.

### 1.6 Colligative properties

**Definition.** **Colligative properties** depend only on the number of solute particles, not their nature.

**Rules.**
- Relative lowering: (p° − p)/p° = n₂/(n₁ + n₂) ≈ w₂M₁/(M₂w₁).
- Elevation of boiling point ΔT_b = K_b·m; K_b water = 0.52 K kg mol⁻¹.
- Depression of freezing point ΔT_f = K_f·m; K_f water = 1.86 K kg mol⁻¹.
- Osmotic pressure π = CRT = (n/V)RT.

**Worked example.** 18 g glucose (M = 180) in 1 kg water: m = 0.1; ΔT_f = 1.86 × 0.1 = 0.186 K; freezing point = −0.186 °C.

**Common errors.** Using molarity in ΔT formulae; they use molality.

### 1.7 Osmosis and reverse osmosis

**Definitions.** **Osmosis** is the net flow of solvent through a semipermeable membrane from lower to higher concentration of solute. **Reverse osmosis** occurs when pressure greater than π is applied on the solution side so solvent flows out of it; used for desalination. Isotonic solutions have equal π.

### 1.8 Determination of molecular masses; abnormal molecular mass and van't Hoff factor

**Rules.** M₂ = K_b w₂ × 1000/(ΔT_b w₁) (w₁ in g of solvent). The **van't Hoff factor** i = (observed colligative property)/(calculated) = normal M/observed M. Dissociation (i > 1: NaCl ≈ 2), association (i < 1: ethanoic acid in benzene ≈ 0.5). Modified: ΔT = i K m. 
> Numericals using i are **excluded** by the Board; only the concept is examined.

---

## Unit 2 — Electrochemistry (Board: 9±1)

### 2.1 Electrochemical and galvanic cells; measurement of electrode potential

**Definitions.** A **galvanic cell** converts chemical energy of a spontaneous redox reaction into electrical energy (Daniell cell: Zn | Zn²⁺ ‖ Cu²⁺ | Cu). Electrode potential is measured against the **standard hydrogen electrode** (SHE, defined 0 V). Anode = oxidation (−), cathode = reduction (+). E°_cell = E°_cathode − E°_anode.

**Worked example.** E°(Cu²⁺/Cu) = +0.34, E°(Zn²⁺/Zn) = −0.76: E°_cell = 0.34 + 0.76 = 1.10 V.

> **🧠 Mnemonic — oxidation and reduction**
> **"AN OX, RED CAT"**
> AN OX — Anode is Oxidation
> RED CAT — Reduction at the Cathode
> *Why it sticks:* an ox and a red cat.

### 2.2 Nernst equation and its application to chemical cells

**Rule.** For aA + bB → cC + dD, E_cell = E°_cell − (RT/nF) ln Q = E° − (0.059/n) log Q at 298 K.

**Worked example.** Daniell cell with [Zn²⁺] = 0.1 M, [Cu²⁺] = 0.01 M: Q = 10; E = 1.10 − (0.059/2)(1) = 1.07 V.

### 2.3 Equilibrium constant and Gibbs energy from cell EMF

**Rules.** ΔG° = −nFE°_cell; ΔG° = −RT ln K, so log K = nE°/0.059 at 298 K. At equilibrium E_cell = 0.

**Worked example.** n = 2, E° = 1.10 V: ΔG° = −2×96500×1.10 = −212.3 kJ mol⁻¹.

### 2.4 Conductance of electrolytic solutions: specific and molar conductivity

**Definitions.** Conductance G = 1/R (siemens). **Conductivity** κ = G × (l/A) (S m⁻¹); cell constant = l/A. **Molar conductivity** Λ_m = κ/c (S m² mol⁻¹, or κ×1000/M in S cm² mol⁻¹).

### 2.5 Variation of conductivity with concentration; Kohlrausch's law

**Key facts.** κ falls on dilution; Λ_m rises. Strong electrolytes: Λ_m = Λ°_m − A√c. Weak electrolytes rise steeply at low concentration.
**Kohlrausch's law:** Λ°_m = ν₊λ°₊ + ν₋λ°₋ (independent migration of ions). Use: Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl); degree of dissociation α = Λ_m/Λ°_m.

**Worked example.** λ°(H⁺) = 349.6, λ°(CH₃COO⁻) = 40.9: Λ° = 390.5 S cm² mol⁻¹. If Λ_m = 7.8, α = 0.02.

### 2.6 Electrolysis and laws of electrolysis (elementary)

**Laws.** Faraday's first: m = ZIt (mass deposited ∝ charge). Second: m ∝ equivalent mass; m = (M/nF)·Q. 1 F = 96500 C.

**Worked example.** Copper deposited by 2 A for 965 s: Q = 1930 C; m = 63.5×1930/(2×96500) = 0.635 g.

### 2.7 Batteries: dry cell, lead accumulator, fuel cell

**Key facts.** Dry (Leclanché) cell: Zn anode, graphite rod with MnO₂ and NH₄Cl, ~1.5 V, primary. **Lead accumulator:** Pb anode, PbO₂ cathode, 38% H₂SO₄, ~2 V per cell, secondary; discharge: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O. **H₂–O₂ fuel cell:** efficiency ~70%, water product.

### 2.8 Corrosion

**Definition.** **Corrosion** is electrochemical oxidation of a metal (rusting of iron: Fe → Fe²⁺ at anode, O₂ reduced at cathode, finally Fe₂O₃·xH₂O). Prevention: paint, galvanising (zinc), cathodic protection with sacrificial anodes.

> **🧠 Mnemonic — Nernst at 298 K**
> **"Point-oh-five-nine over n"**
> 0.059 — the constant (2.303RT/F)
> n — electrons transferred
> log Q — reaction quotient
> *Why it sticks:* repeat 0.059/n whenever Nernst is asked.

---

## Unit 3 — Chemical Kinetics (Board: 7±1)

### 3.1 Rate of reaction: average and instantaneous

**Definition.** Rate = change in concentration per unit time. For R → P: average = −Δ[R]/Δt = +Δ[P]/Δt; instantaneous = −d[R]/dt = slope of tangent. For aA + bB → products: rate = −(1/a)d[A]/dt = −(1/b)d[B]/dt.

### 3.2 Factors affecting rate: concentration, temperature, catalyst

**Key facts.** Rate rises with concentration, temperature (about doubling per 10 K) and a catalyst. Surface area and light matter too.

### 3.3 Elementary and complex reactions; order and molecularity

**Definitions.** **Elementary:** a single step; **complex:** a sequence. **Order** is the sum of exponents in the rate law (experimental, can be 0, fractional); **molecularity** is the number of species colliding in an elementary step (theoretical, whole numbers 1–3).

### 3.4 Rate law and specific rate constant

**Rule.** Rate = k[A]^x[B]^y. Units of k: (mol L⁻¹)^{1−n} s⁻¹ — zero order: mol L⁻¹ s⁻¹; first order: s⁻¹; second: L mol⁻¹ s⁻¹.

**Worked example.** Doubling [A] triples the rate? Order = log 3/log 2 = 1.58 (fractional) — shows order need not match stoichiometry.

### 3.5 Integrated rate equations and half-life (zero and first order only)

**Rules.**
- Zero: [R] = [R]₀ − kt; t½ = [R]₀/2k.
- First: k = (2.303/t) log([R]₀/[R]); t½ = 0.693/k (independent of [R]₀).

**Worked example.** First order, k = 0.0693 min⁻¹: t½ = 10 min; after 30 min fraction left = (½)³ = 1/8.

**Common errors.** Using the half-life formula of zero order for first order.

### 3.6 Collision theory (elementary)

**Key facts.** Rate depends on collision frequency Z and the fraction of effective collisions (those with energy ≥ E_a and proper orientation). No mathematical treatment.

### 3.7 Effect of temperature; Arrhenius equation and activation energy

**Rules.** k = A e^(−E_a/RT); log k = log A − E_a/(2.303RT); log(k₂/k₁) = (E_a/2.303R)(1/T₁ − 1/T₂). Plot of log k vs 1/T: slope = −E_a/2.303R.

**Worked example.** Rate doubles from 300 K to 310 K: E_a = 2.303×8.314×log2×(300×310/10) = 53.6 kJ mol⁻¹.

### 3.8 Effect of catalyst

**Key facts.** A catalyst gives an alternate path with lower E_a; does not change ΔH or the equilibrium position.

> **🧠 Mnemonic — units of k by order**
> **"Zero is Mol-per-L-sec; First is per-sec"**
> Order 0 — mol L⁻¹ s⁻¹
> Order 1 — s⁻¹
> Order 2 — L mol⁻¹ s⁻¹
> *Why it sticks:* each added order multiplies the unit by L mol⁻¹.

---

## Unit 4 — The d- and f-Block Elements (Board: 7±1)

### 4.1 General introduction and electronic configuration

**Definition.** **d-block** elements fill the (n−1)d orbitals (groups 3–12); **transition elements** have incomplete d-subshell in atom or ions (Zn, Cd, Hg excluded). General configuration (n−1)d¹⁻¹⁰ns¹⁻². Exceptions: Cr 3d⁵4s¹, Cu 3d¹⁰4s¹.

### 4.2 Occurrence and characteristics of transition metals

**Key facts.** Hard, high melting points (strong metallic bonding by unpaired d electrons), good conductors, high enthalpies of atomisation, form alloys.

### 4.3 Trends in the first transition series

**Key facts.** 1. Atomic radii decrease then flatten (shielding by d electrons). 2. Oxidation states: widest in the middle (Mn +2 to +7). 3. Colour from d–d transitions (Zn²⁺ colourless, d¹⁰). 4. Magnetic moment μ = √[n(n+2)] BM (n unpaired). 5. Catalytic activity (Fe, V₂O₅, Ni) through variable oxidation states. 6. Interstitial compounds (non-stoichiometric hydrides, carbides). 7. Complex formation (small ions, high charge, empty d orbitals). 8. Alloy formation (brass, bronze). 9. Higher ionisation enthalpies that rise irregularly.

**Worked example.** Mn²⁺ (3d⁵): n = 5, μ = √35 = 5.92 BM.

> **🧠 Mnemonic — first transition series (Sc to Zn)**
> **"Scientists Tie Vans, Crash Many Fast Cars, Not Cutting Zones"**
> Sc — Scientists
> Ti — Tie
> V — Vans
> Cr — Crash
> Mn — Many
> Fe — Fast
> Co — Cars
> Ni — Not
> Cu — Cutting
> Zn — Zones
> *Why it sticks:* a silly sentence whose word initials follow the symbols.

### 4.4 Potassium dichromate and potassium permanganate

**Preparation.** K₂Cr₂O₇: chromite ore (FeCr₂O₄) fused with Na₂CO₃ in air → Na₂CrO₄ (yellow); acidify → Na₂Cr₂O₇ (orange); add KCl → K₂Cr₂O₇. KMnO₄: MnO₂ fused with KOH + oxidant → K₂MnO₄ (green); oxidised electrolytically or by Cl₂/O₃ to KMnO₄ (purple).

**Properties.** Both are strong oxidants. Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (orange → green). MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (acid); neutral: → MnO₂. Interconversion: CrO₄²⁻ ⇌ Cr₂O₇²⁻ with pH (yellow in base, orange in acid).

### 4.5 Structures of chromate, dichromate, manganate and permanganate ions

**Key facts.** CrO₄²⁻: tetrahedral. Cr₂O₇²⁻: two tetrahedra sharing one oxygen corner (Cr–O–Cr bridge). MnO₄²⁻ (green) and MnO₄⁻ (purple): tetrahedral, with dπ–pπ bonding.

### 4.6 The lanthanoids

**Key facts.** Configuration 4f¹⁻¹⁴5d⁰⁻¹6s²; main oxidation state +3 (Ce +4, Eu +2). **Lanthanoid contraction:** steady decrease in atomic and ionic size across the series due to poor shielding by 4f electrons. Consequences: Zr/Hf almost identical radii and chemistry; basic character of hydroxides falls from La(OH)₃ to Lu(OH)₃.

### 4.7 The actinoids

**Key facts.** 5f series (Th to Lr); more oxidation states (+3 to +7) than lanthanoids as 5f, 6d, 7s have similar energy; all radioactive; larger contraction (poor 5f shielding). Comparison: lanthanoids show mainly +3 (limited variable states), actinoids show a wide range of states, are all radioactive, and have a greater tendency to form complexes.

---

## Unit 5 — Coordination Compounds (Board: 7±1)

### 5.1 Introduction and definitions

**Definitions.** In [Co(NH₃)₆]Cl₃, [Co(NH₃)₆]³⁺ is the **coordination entity**; Co³⁺ the central metal ion; NH₃ the **ligands**; the number of ligand donor atoms bonded is the **coordination number** (6); Cl⁻ the counter-ion. Ligands: unidentate (Cl⁻), bidentate (en, ox²⁻), polydentate (EDTA, hexadentate), ambidentate (NO₂⁻/ONO⁻, SCN⁻/NCS⁻). Chelates are more stable.

### 5.2 IUPAC nomenclature of mononuclear complexes

**Rules.** (1) Cation first, then anion. (2) Ligands named first, alphabetically (ignoring prefixes di-, tri-), then metal. (3) Anionic ligands end in -o (chlorido, cyanido); neutral as named except aqua, ammine, carbonyl, nitrosyl. (4) Oxidation state in Roman numerals in brackets. (5) Anionic complexes end in -ate (cuprate, ferrate).

**Worked example.** [Co(NH₃)₅Cl]Cl₂ = pentaamminechloridocobalt(III) chloride; K₄[Fe(CN)₆] = potassium hexacyanidoferrate(II).

> **🧠 Mnemonic — naming order**
> **"Ligands Alphabetically, then Metal with Number"**
> Ligands first (alphabetical order)
> Metal next (with -ate if anionic)
> Number — oxidation state in Roman numerals
> *Why it sticks:* L-M-N reading order of the name.

### 5.3 Bonding: Werner's theory

**Key facts.** Metals show **primary valence** (oxidation state, ionisable) and **secondary valence** (coordination number, non-ionisable, directional). Evidence: conductivity and AgCl precipitation (CoCl₃·6NH₃ gives 3 Cl⁻; CoCl₃·5NH₃ gives 2 Cl⁻).

### 5.4 Valence bond theory and its limitations

**Key facts.** Ligands donate lone pairs into empty hybrid orbitals: octahedral d²sp³ (inner, low spin) or sp³d² (outer, high spin); tetrahedral sp³; square planar dsp². Magnetism from unpaired electrons: [Fe(CN)₆]³⁻ d²sp³ one unpaired; [FeF₆]³⁻ sp³d² five unpaired. **Limitations:** no quantitative energy data, cannot explain colour, no explanation of why some tetrahedral/square planar form, no spectra.

### 5.5 Crystal field theory (basic) and colour

**Key facts.** Ligands as point charges split the d orbitals: octahedral t₂g and e_g with gap Δ₀. Strong ligands (Δ₀ > pairing energy) give low spin; weak ligands high spin. Colour arises from d–d absorption. Spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO. (Splitting diagrams are excluded.)

> **🧠 Mnemonic — spectrochemical series (weak to strong)**
> **"I Better Call For Our Help, Nobody Easily Calls Cops"**
> I⁻ Br⁻ Cl⁻ F⁻ OH⁻ H₂O NH₃ en CN⁻ CO
> *Why it sticks:* the first letters follow the ligand order; stops at CN⁻/CO as strong-field.

> ⚠️ Unverified — the acrostic is composed for these notes; confirm the ligand order against NCERT.

### 5.6 Magnetic properties and limitations of CFT

**Rule.** μ = √[n(n+2)] BM. High-spin octahedral d⁶: n = 4, μ = 4.9 BM; low-spin d⁶: 0. CFT limitation: treats ligands as point charges, ignores covalency.

### 5.7 Isomerism

**Key facts.** **Structural:** linkage (NO₂/ONO), coordination (exchange of ligands between cation and anion), ionisation ([Co(NH₃)₅SO₄]Br vs [Co(NH₃)₅Br]SO₄), hydrate (solvate). **Stereoisomerism:** geometrical (cis/trans in MA₂B₂ square planar and MA₄B₂ octahedral; fac/mer in MA₃B₃) and optical (octahedral chelates such as [Co(en)₃]³⁺).

### 5.8 Importance and applications

**Key facts.** Qualitative analysis (Ni²⁺ with dimethylglyoxime red ppt), extraction of Au/Ag (cyanide complexes), hardness estimation (EDTA), biological systems (chlorophyll Mg, haemoglobin Fe, vitamin B₁₂ Co), cisplatin in cancer therapy.

---

## Unit 6 — Haloalkanes and Haloarenes (Board: 6±1)

### 6.1 Haloalkanes: nomenclature and classification

**Definition.** Haloalkanes have X (F, Cl, Br, I) bonded to sp³ carbon. Classification: mono-, di-, poly-halo; primary, secondary, tertiary alkyl halides. IUPAC: halo prefix on alkane (2-bromo-2-methylpropane). Allylic, benzylic, vinylic and aryl halides distinguished by the carbon type.

### 6.2 Preparation of haloalkanes

**Methods.** From alcohols: R–OH + HX/ZnCl₂ (Lucas), PCl₅, SOCl₂ (best, gaseous by-products); alkenes + HX (Markovnikov); free-radical halogenation (mixture); halogen exchange: Finkelstein (RCl + NaI/acetone → RI), Swarts (AgF, Hg₂F₂).

### 6.3 Nature of the C–X bond and physical properties

**Key facts.** Polar; bond length rises and bond enthalpy falls F → I. Boiling points: RI > RBr > RCl > RF and rise with chain length; branching lowers b.p. Insoluble in water.

### 6.4 Chemical properties of haloalkanes

**Reactions.** Nucleophilic substitution (with OH⁻, CN⁻, NH₃, KNO₂, AgNO₂ giving nitroalkane), elimination (alc. KOH, Saytzeff product), reaction with Mg (Grignard reagent RMgX), Wurtz coupling.

### 6.5 Optical rotation and stereochemical aspects of substitution

**Definitions.** A **chiral** carbon has four different groups; enantiomers rotate plane-polarised light equally and oppositely; a racemic mixture shows no rotation. SN2 gives **inversion** (Walden); SN1 gives racemisation.

### 6.6 Mechanism of substitution (SN1 and SN2)

**Key facts.** SN2: one step, rate = k[RX][Nu], 1°>2°>3°. SN1: two steps via carbocation, rate = k[RX], 3°>2°>1°; polar protic solvents favour SN1.

> **🧠 Mnemonic — SN1 vs SN2**
> **"One step is Two, Two steps is One"**
> SN2 — single step, bimolecular, inversion, methyl/primary
> SN1 — two steps, unimolecular, racemisation, tertiary
> *Why it sticks:* the numbers are the opposite of the step count.

### 6.7 Haloarenes: nomenclature, C–X bond and preparation

**Key facts.** Prepared by electrophilic halogenation (Fe/FeCl₃) or Sandmeyer/Gattermann reactions from diazonium salts; X attached to sp² carbon, so C–X is shorter and stronger, with partial double-bond character by resonance; poor towards nucleophilic substitution.

### 6.8 Reactions of haloarenes

**Key facts.** Nucleophilic substitution needs very high T or electron-withdrawing groups at o/p positions (2,4-dinitrochlorobenzene reacts easily). Halogen is ortho/para-directing yet deactivating in electrophilic substitution (nitration, halogenation, Friedel–Crafts). Reaction with metals: Wurtz–Fittig and Fittig. (Directive influence only for monosubstituted compounds.)

### 6.9 Polyhalogen compounds

**Key facts.** CH₂Cl₂ (solvent, paint remover, harms CNS); CHCl₃ (anaesthetic; oxidised by air to poisonous phosgene, stored in dark bottles with ethanol); CCl₄ (cleaning, fire extinguisher, harms ozone layer, liver); CHI₃ (antiseptic); freons (CCl₂F₂, refrigerants that deplete ozone); DDT (insecticide, non-biodegradable, bioaccumulates).

---

## Unit 7 — Alcohols, Phenols and Ethers (Board: 6±1)

### 7.1 Alcohols: classification and nomenclature

**Key facts.** Primary, secondary, tertiary by the carbon bearing OH. IUPAC suffix -ol (propan-2-ol). Phenols: OH on benzene (phenol, cresols, catechol, resorcinol, quinol). Ethers: alkoxyalkane (ethoxyethane).

### 7.2 Preparation and properties of alcohols

**Preparation.** From alkenes (acid hydration; hydroboration–oxidation anti-Markovnikov), from carbonyls (reduction with LiAlH₄/NaBH₄; Grignard addition: HCHO → 1°, other aldehydes → 2°, ketones → 3°), fermentation. 
**Properties.** Hydrogen bonding explains high b.p. and solubility. Acidity: 1° > 2° > 3°. Reactions: with Na (H₂), esterification, dehydration, oxidation.

### 7.3 Identification of 1°, 2°, 3° alcohols

**Methods.** **Oxidation:** 1° → aldehyde → acid; 2° → ketone; 3° resists (breaks C–C under drastic conditions). **Dehydrogenation** over Cu at 573 K: 1° → aldehyde, 2° → ketone, 3° → alkene. **Lucas test** (conc. HCl + ZnCl₂): 3° turbid immediately; 2° in about 5 min; 1° no turbidity at room temperature.

> **🧠 Mnemonic — Lucas test speed**
> **"Three is Instant, Two is a Wait, One is Never"**
> 3° — turbidity immediately
> 2° — turbidity in about 5 minutes
> 1° — no turbidity at room temperature
> *Why it sticks:* the more substituted, the faster the carbocation.

### 7.4 Mechanism of dehydration

**Steps.** (1) Protonation of OH; (2) loss of water to a carbocation (slow); (3) loss of H⁺ to alkene. Ease: 3° > 2° > 1°. At 443 K ethanol gives ethene; at 413 K diethyl ether (SN2).

### 7.5 Phenols: nomenclature, preparation and properties

**Preparation.** From cumene (cumene hydroperoxide → phenol + acetone), from chlorobenzene (NaOH, 623 K, 300 atm), benzenesulfonic acid fusion, diazonium hydrolysis.

### 7.6 Acidic nature and reactions of phenol

**Key facts.** Phenol is more acidic than alcohols because the phenoxide ion is resonance stabilised; electron-withdrawing groups (–NO₂ at o/p) increase acidity, donor groups decrease it. Reactions: with NaOH; electrophilic substitution (more reactive than benzene; o/p directing): bromine water → 2,4,6-tribromophenol; nitration; Kolbe's (salicylic acid); Reimer–Tiemann (salicylaldehyde); with Zn → benzene; oxidation to benzoquinone.

### 7.7 Ethers: nomenclature, preparation and properties

**Key facts.** Williamson synthesis: RONa + R′X → ROR′ (SN2; use primary halide). Dehydration of alcohols with excess alcohol at 413 K. Ethers are less polar, have lower b.p. than alcohols; cleaved by HI: R–O–R′ + HI → RI + R′OH; electrophilic substitution on anisole at o/p.

**Worked example.** Make methyl tert-butyl ether: use sodium tert-butoxide + CH₃I (not methoxide + tert-butyl bromide, which eliminates).

---

## Unit 8 — Aldehydes, Ketones and Carboxylic Acids (Board: 8±1)

### 8.1 Nomenclature and the nature of the carbonyl group

**Key facts.** Aldehydes -al; ketones -one; acids -oic acid. The carbonyl carbon is sp² and the C=O is polarised (δ⁺C, δ⁻O), so carbonyl carbon is attacked by nucleophiles.

### 8.2 Preparation of aldehydes and ketones

**Methods.** Oxidation of 1°/2° alcohols; dehydrogenation; ozonolysis; hydration of alkynes (ethyne → ethanal); acyl chloride + H₂/Pd–BaSO₄ (Rosenmund); nitrile + SnCl₂/HCl then H₂O (Stephen); DIBAL-H on nitriles/esters; Etard (toluene + CrO₂Cl₂ → benzaldehyde); Friedel–Crafts acylation; Gattermann–Koch.

### 8.3 Physical properties

**Key facts.** No intermolecular H-bonding in themselves; b.p. higher than hydrocarbons but lower than alcohols; lower members dissolve in water.

### 8.4 Chemical properties and mechanism of nucleophilic addition

**Mechanism.** Nu⁻ attacks δ⁺ carbon (slow) → tetrahedral alkoxide → protonation. Aldehydes are more reactive than ketones (less steric hindrance, more δ⁺). 
**Reactions.** Addition of HCN (cyanohydrin), NaHSO₃, alcohols (hemiacetal/acetal), ammonia derivatives (=N–Z; 2,4-DNP orange ppt); reduction (NaBH₄ → alcohol; Wolff–Kishner and Clemmensen → alkane); oxidation (Tollens' silver mirror, Fehling's red ppt — aldehydes only); haloform on methyl ketones; Cannizzaro (no α-H: 2HCHO → CH₃OH + HCOO⁻); aldol condensation (with α-H).

**Worked example.** Distinguish ethanal from propanone: ethanal gives Tollens' silver mirror; both give iodoform.

> **🧠 Mnemonic — carbonyl tests**
> **"Tollens Takes Aldehydes, Iodoform Insists on Methyl-ketones"**
> Tollens/Fehling — aldehydes only
> Iodoform — CH₃CO– or CH₃CH(OH)– groups
> *Why it sticks:* T for Tollens, A for Aldehyde; I for Iodoform, I for Insists.

### 8.5 Reactivity of α-hydrogen and uses

**Key facts.** α-H is acidic (enolate resonance), enabling aldol condensation and halogenation. Uses: formaldehyde (formalin, bakelite), acetone (solvent), benzaldehyde (perfumes), acetaldehyde.

### 8.6 Carboxylic acids: nomenclature, acidic nature and preparation

**Key facts.** Prepared by oxidation of alcohols/aldehydes, hydrolysis of nitriles/esters, Grignard + CO₂, side-chain oxidation of alkylbenzenes (KMnO₄). Acidity: pKa ~4–5, more acidic than phenols; the carboxylate ion is resonance stabilised; –I groups (Cl, NO₂) strengthen, +I groups weaken (HCOOH > CH₃COOH).

### 8.7 Properties and uses of carboxylic acids

**Reactions.** Esterification; with PCl₅/SOCl₂ → acyl chloride; anhydride; amide; reduction with LiAlH₄/B₂H₆; Hell–Volhard–Zelinsky (α-halogenation); decarboxylation with soda lime; ring substitution (–COOH is meta-directing). Dimerise via H-bond so b.p. is high. Uses: vinegar, nylon-6,6, aspirin.

**Common errors.** Calling Cannizzaro a reaction of all aldehydes; only those with no α-H.

---

## Unit 9 — Amines (Board: 6±1)

### 9.1 Nomenclature, classification and structure

**Key facts.** Primary (RNH₂), secondary (R₂NH), tertiary (R₃N) by number of alkyl groups on N. Pyramidal N, sp³, lone pair. IUPAC: alkanamine (propan-2-amine); aniline = benzenamine.

### 9.2 Preparation

**Methods.** Reduction of nitro compounds (Sn/HCl, H₂/Pd); ammonolysis of alkyl halides (mixture of 1°, 2°, 3° and quaternary); reduction of nitriles; reduction of amides; **Gabriel phthalimide synthesis** (pure 1° aliphatic amines only); **Hoffmann bromamide degradation** (amide + Br₂ + NaOH → amine with one carbon less).

### 9.3 Physical and chemical properties

**Key facts.** H-bonded (1° > 2° > 3° boiling points). **Basic strength (aqueous, alkyl):** 2° > 3° > 1° > NH₃ for methyl (CH₃), and 2° > 1° > 3° for ethyl, due to +I, H-bonding of cation and steric hindrance. Aromatic amines are weaker bases than NH₃ (lone pair delocalised). Reactions: acylation, carbylamine (CHCl₃ + KOH — only 1° amines, foul isocyanide), reaction with HNO₂, Hinsberg's reagent (benzenesulfonyl chloride), electrophilic substitution of aniline (bromine water → 2,4,6-tribromoaniline; protect via acetylation; nitration gives meta product through anilinium).

> **🧠 Mnemonic — basic strength in aqueous solution (methyl series)**
> **"Dimethyl Tops, Then Trimethyl, Then Monomethyl, Then Ammonia"**
> (CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃
> *Why it sticks:* D-T-M-A in order.

### 9.4 Uses and identification of 1°, 2°, 3° amines

**Tests.** Hinsberg: 1° gives a sulfonamide soluble in alkali; 2° gives insoluble sulfonamide; 3° does not react. Carbylamine for 1°. HNO₂: aliphatic 1° gives alcohol + N₂; aromatic 1° gives diazonium salt (273–278 K). Uses: dyes, drugs, nylon intermediates.

### 9.5 Diazonium salts: preparation and chemical reactions

**Preparation.** ArNH₂ + NaNO₂ + HCl at 273–278 K → ArN₂⁺Cl⁻.
**Reactions.** Replacement of N₂: Sandmeyer (CuCl/CuBr/CuCN), Gattermann (Cu powder), KI → ArI, HBF₄ → ArF (Balz–Schiemann), H₃PO₂ → ArH, H₂O/warm → phenol. Retention of N₂: coupling with phenol (p-hydroxyazobenzene, orange) and aniline (yellow azo dyes).

**Worked example.** Toluene → p-toluidine route → 4-chlorotoluene via Sandmeyer: nitrate, reduce, diazotise, CuCl.

---

## Unit 10 — Biomolecules (Board: 7±1)

### 10.1 Carbohydrates: classification, monosaccharides and the D–L configuration

**Definition.** **Carbohydrates** are polyhydroxy aldehydes or ketones or substances yielding them on hydrolysis. Aldoses (glucose) and ketoses (fructose). Glucose: C₆H₁₂O₆, open-chain with CHO and five –OH; D-configuration refers to OH on the last asymmetric carbon on the right, like D-glyceraldehyde; "D/L" is not related to optical rotation. Glucose is dextrorotatory, fructose laevorotatory. Cyclic pyranose with **anomers** (α, β), mutarotation.

### 10.2 Oligosaccharides: sucrose, lactose, maltose

**Key facts.** Sucrose: glucose + fructose (α-1,2 link), non-reducing; hydrolysis gives **invert sugar**. Maltose: two glucoses (α-1,4), reducing. Lactose: galactose + glucose (β-1,4), reducing.

### 10.3 Polysaccharides: starch, cellulose, glycogen

**Key facts.** Starch (amylose, unbranched α-glucose; amylopectin, branched); cellulose (β-glucose, unbranched, structural in plants); glycogen (branched like amylopectin, animal starch). (Structures excluded.)

> **🧠 Mnemonic — carbohydrates**
> **"Sucrose Splits to Glucose and Fructose; Lactose Lines Galactose with Glucose; Maltose Marries Two Glucose"**
> Sucrose — glucose + fructose
> Lactose — galactose + glucose
> Maltose — glucose + glucose
> *Why it sticks:* S-S, L-L, M-M alliteration.

### 10.4 Proteins: amino acids, classification, peptide bond

**Key facts.** α-amino acids (H₂N–CHR–COOH) exist as **zwitterions**; 20 standard; essential vs non-essential. Only the structures of glycine and alanine are required. Peptide bond –CO–NH– links amino acids. Classification: fibrous (keratin, myosin) vs globular (insulin, albumin).

### 10.5 Structure of proteins and denaturation

**Key facts.** Primary (sequence), secondary (α-helix, β-sheet by H-bonds), tertiary (folding), quaternary (subunit arrangement). **Denaturation** breaks secondary/tertiary structure without breaking the peptide bonds (egg boiling).

### 10.6 Enzymes

**Key facts.** Biocatalysts, mostly proteins, specific, work at mild conditions (lock and key); named with -ase (maltase, invertase).

### 10.7 Hormones (elementary) and vitamins

**Key facts.** Hormones are chemical messengers (insulin, thyroxine, adrenaline, steroid hormones). **Vitamins** fat-soluble A, D, E, K; water-soluble B-complex and C. Deficiencies: A – night blindness, B₁ – beri-beri, C – scurvy, D – rickets, K – blood clotting delay, B₁₂ – pernicious anaemia.

> **🧠 Mnemonic — fat-soluble vitamins**
> **"KADE"**
> K — Vitamin K
> A — Vitamin A
> D — Vitamin D
> E — Vitamin E
> *Why it sticks:* a short word that remembers the four fat-soluble vitamins.

### 10.8 Nucleic acids

**Key facts.** DNA and RNA are polymers of nucleotides (base + pentose sugar + phosphate). DNA: deoxyribose; A, G, C, T; double helix; stores genetic information. RNA: ribose; A, G, C, U; single strand (mRNA, rRNA, tRNA). Base pairing A=T (two H-bonds), G≡C (three). (Structures excluded.)

> **🧠 Mnemonic — base pairs**
> **"Apple in Tree, Car in Garage"**
> A–T — Apple in Tree
> C–G — Car in Garage
> *Why it sticks:* a picture for each pair.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | which concentration depends on temperature | "Molarity is Moody, Molality is Mass" | Molarity — uses volume, changes with temperature; Molality — uses mass of solvent, stays fixed |
| 2 | deviation types | "Positive Pushes apart, Negative Nestles" | Positive deviation — weaker attraction, A and B push apart, minimum-boiling azeotrope; Negative deviation — stronger attraction, A and B nestle together, maximum-boiling azeotrope |
| 3 | oxidation and reduction | "AN OX, RED CAT" | AN OX — Anode is Oxidation; RED CAT — Reduction at the Cathode |
| 4 | Nernst at 298 K | "Point-oh-five-nine over n" | 0.059 — the constant (2.303RT/F); n — electrons transferred; log Q — reaction quotient |
| 5 | units of k by order | "Zero is Mol-per-L-sec; First is per-sec" | Order 0 — mol L⁻¹ s⁻¹; Order 1 — s⁻¹; Order 2 — L mol⁻¹ s⁻¹ |
| 6 | first transition series (Sc to Zn) | "Scientists Tie Vans, Crash Many Fast Cars, Not Cutting Zones" | Sc — Scientists; Ti — Tie; V — Vans; Cr — Crash; Mn — Many; Fe — Fast; Co — Cars; Ni — Not; Cu — Cutting; Zn — Zones |
| 7 | naming order | "Ligands Alphabetically, then Metal with Number" | Ligands first (alphabetical order); Metal next (with -ate if anionic); Number — oxidation state in Roman numerals |
| 8 | spectrochemical series (weak to strong) | "I Better Call For Our Help, Nobody Easily Calls Cops" | I⁻ Br⁻ Cl⁻ F⁻ OH⁻ H₂O NH₃ en CN⁻ CO |
| 9 | SN1 vs SN2 | "One step is Two, Two steps is One" | SN2 — single step, bimolecular, inversion, methyl/primary; SN1 — two steps, unimolecular, racemisation, tertiary |
| 10 | Lucas test speed | "Three is Instant, Two is a Wait, One is Never" | 3° — turbidity immediately; 2° — turbidity in about 5 minutes; 1° — no turbidity at room temperature |
| 11 | carbonyl tests | "Tollens Takes Aldehydes, Iodoform Insists on Methyl-ketones" | Tollens/Fehling — aldehydes only; Iodoform — CH₃CO– or CH₃CH(OH)– groups |
| 12 | basic strength in aqueous solution (methyl series) | "Dimethyl Tops, Then Trimethyl, Then Monomethyl, Then Ammonia" | (CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃ |
| 13 | carbohydrates | "Sucrose Splits to Glucose and Fructose; Lactose Lines Galactose with Glucose; Maltose Marries Two Glucose" | Sucrose — glucose + fructose; Lactose — galactose + glucose; Maltose — glucose + glucose |
| 14 | fat-soluble vitamins | "KADE" | K — Vitamin K; A — Vitamin A; D — Vitamin D; E — Vitamin E |
| 15 | base pairs | "Apple in Tree, Car in Garage" | A–T — Apple in Tree; C–G — Car in Garage |

---

## Sources

- Parent syllabus: `../GA_Class-12_Science-PCM.md` (§3.2 Chemistry, code H-4703)
- *Chemistry — Textbook for Class XII, Parts I and II*, NCERT: https://ncert.nic.in/textbook.php
- GBSHSE Class XII Chemistry Revised Syllabus 2024-25 (Board document, as cited in the parent syllabus): https://www.gbshse.in

> Standard devices (AN OX / RED CAT) are widely used; the rest were composed for these notes.
