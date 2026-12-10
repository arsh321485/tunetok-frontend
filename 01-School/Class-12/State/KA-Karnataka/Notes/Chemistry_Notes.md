---
notes_for: school|KA|Class-12|Science-PCB
board: Karnataka DPUE (II PUC)
level: Class 12 (II PUC)
subject: Chemistry
textbook: Chemistry Part I and Part II, Class XII (NCERT content base; Karnataka DPUE (II PUC) title as per DPUE/KTBS)
session: 2026-27
mnemonic_count: 61
last_written: 2026-10-17
---

# Karnataka II PUC (Class 12) Science (PCB) — Chemistry: Complete Study Notes
*Based on the syllabus in `../KA_Class-12_Science-PCB.md` §3.3 · Content base: NCERT Chemistry Part I and Part II, Class XII*

> Adaptation note: content base is NCERT Class XII (shared with the sister J&K/Jharkhand notes) and checked against the Karnataka II PUC PCB table in `../KA_Class-12_Science-PCB.md` §3.3; Karnataka-specific chapter deletions/retentions in that table govern. Practical (30 marks) is not covered here.

## How to use these notes
Ten units follow the syllabus table; each listed sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and mnemonics. Unit X (Biomolecules) should be read together with Biology's Molecular Basis of Inheritance. Where one heading names two syllabus items, both are covered in that section. All mnemonics are collected in the Master List at the end.
> ⚠️ Unverified — the unit divisions follow the NCERT Class 12 structure used in the parent syllabus; DPUE's own unit numbering, chapter selection and any state-specific additions were not retrieved. Where Karnataka DPUE (II PUC)'s document differs, it governs.


---

## Unit I — Solutions

### 1.1 Concentration expressions

**Definition.** **Concentration** expresses the amount of solute in a given amount of solution or solvent.

**Key facts**
1. **Mass percent** = (mass of solute / mass of solution) × 100. **ppm** = (parts of solute / total parts) × 10⁶.
2. **Mole fraction** x₁ = n₁/(n₁ + n₂); Σx = 1; temperature independent.
3. **Molarity** M = moles of solute / litres of solution (changes with temperature).
4. **Molality** m = moles of solute / kg of solvent (temperature independent).
5. Normality is not used in the current NCERT text.

**Rules.** `M₁V₁ = M₂V₂` on dilution; `m = (M × 1000)/(1000 d − M × M_solute)` where d is density in g mL⁻¹.

**Worked example.** 4 g NaOH (M = 40) is dissolved in 250 mL of solution. Moles = 0.1; M = 0.1 / 0.25 = 0.4 mol L⁻¹.

**Common errors**
- Dividing by solvent volume for molarity; molarity uses solution volume.

> **🧠 Mnemonic — Which unit uses what**
> **"Molarity = Litre of solution; molaLity = Kilogram of solvent"**
> M — Molarity: per litre of Mixture (solution)
> m — molality: per kg of solvent (small m, small amount)
> *Why it sticks:* capital M for the bigger denominator (whole solution), small m for solvent alone.

### 1.2 Solubility of gases (Henry's law)

**Definition.** **Henry's law**: the partial pressure of a gas in the vapour phase is proportional to the mole fraction of the gas in the solution.

**Key facts**
1. `p = K_H · x`, where K_H is Henry's constant (depends on gas and temperature).
2. Higher K_H means lower solubility at a given pressure.
3. K_H rises with temperature, so gas solubility falls on warming.
4. Applications: soda bottles sealed under pressure, scuba divers (bends from N₂ coming out of blood at low pressure; He–O₂ mixtures used), anoxia at high altitude.

**Worked example.** If K_H for a gas is 40 kbar and its partial pressure is 2 bar: x = p/K_H = 2/40,000 = 5 × 10⁻⁵.

**Common errors**
- Thinking higher K_H means higher solubility.

> **🧠 Mnemonic — Henry's law uses**
> **"Soda, Scuba, Summit"**
> S — Soda (CO₂ under pressure)
> S — Scuba (bends)
> S — Summit (anoxia at altitude)
> *Why it sticks:* three S-words, three real-world gas-solubility cases.

### 1.3 Raoult's law

**Definition.** **Raoult's law**: for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction.

**Key facts**
1. `p₁ = x₁ p₁°`, `p₂ = x₂ p₂°`; `p_total = x₁p₁° + x₂p₂°`.
2. For a non-volatile solute: `p = x₁ p₁°`, so `(p₁° − p)/p₁° = x₂`.
3. Henry's law is a special form of Raoult's law with K_H in place of p°.

**Rules.** Vapour phase mole fraction `y₁ = p₁/p_total` (Dalton).

**Worked example.** Liquid A (p° = 80 torr) and B (p° = 60 torr), x_A = 0.4. p_total = 0.4 × 80 + 0.6 × 60 = 32 + 36 = 68 torr. y_A = 32/68 = 0.47.

**Common errors**
- Using the liquid mole fraction as the vapour mole fraction.

> **🧠 Mnemonic — Raoult relative lowering**
> **"Lowering = Little x"**
> R — Relative lowering of vapour pressure = x of solute
> *Why it sticks:* the solute's mole fraction is the whole answer.

### 1.4 Colligative properties

**Definition.** **Colligative properties** depend only on the number of solute particles, not their nature: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure.

**Key facts**
1. `ΔTb = Kb · m`; `ΔTf = Kf · m`; for water Kb = 0.52 K kg mol⁻¹, Kf = 1.86 K kg mol⁻¹.
2. `π = CRT` (osmotic pressure, C = molarity).
3. `Δp/p° = x₂ = n₂/(n₁ + n₂)`.
4. Molar mass: `M₂ = (Kb × 1000 × w₂)/(ΔTb × w₁)` with w₂, w₁ in g (solute, solvent); likewise for Kf; `M₂ = w₂RT/(πV)`.
5. Reverse osmosis (pressure above π) is used for desalination. Isotonic, hypertonic and hypotonic solutions determine cell shrinking or bursting.

**Worked example.** 18 g glucose (M = 180) in 1 kg water: m = 0.1. ΔTb = 0.52 × 0.1 = 0.052 K, so b.p. = 373.15 + 0.052 = 373.202 K. ΔTf = 1.86 × 0.1 = 0.186 K; f.p. = 273.15 − 0.186 = 272.96 K.

**Common errors**
- Using molarity in ΔT formulae; they use molality.

> **🧠 Mnemonic — Four colligative properties**
> **"RED-O: Relative lowering, Elevation, Depression, Osmotic pressure"**
> R — Relative lowering of vapour pressure
> E — Elevation of boiling point
> D — Depression of freezing point
> O — Osmotic pressure
> *Why it sticks:* a red "O" sign for the four things that depend on counting particles.

### 1.5 Abnormal molar mass and the van't Hoff factor

**Definition.** **Abnormal molar mass** is a molar mass calculated from colligative properties that differs from the theoretical value because of association or dissociation of solute.

**Key facts**
1. **Association** (e.g. ethanoic acid dimerising in benzene): fewer particles, observed molar mass higher, i < 1.
2. **Dissociation** (e.g. KCl in water): more particles, observed molar mass lower, i > 1.
3. `Observed M = Normal M / i`.

**Worked example.** Ethanoic acid (M = 60) dimerises fully in benzene: particles halve, i = 0.5, observed M = 60/0.5 = 120.

**Common errors**
- Expecting association to lower the molar mass; it raises it.

> **🧠 Mnemonic — Direction of abnormality**
> **"Associate = Add up mass; Dissociate = Drop mass"**
> A — Association: i < 1, mass up
> D — Dissociation: i > 1, mass down
> *Why it sticks:* clumping makes the molecule "heavier".

**Definition.** The **van't Hoff factor** i is the ratio of the normal (calculated) molar mass to the observed molar mass, or the ratio of the observed colligative property to the calculated value assuming no dissociation or association.

**Key facts**
1. `i = (observed colligative property)/(calculated value)` = (moles of particles after)/(moles before).
2. Modified: `ΔTb = i Kb m`, `ΔTf = i Kf m`, `π = i CRT`, `Δp/p° = i x₂`.
3. Degree of dissociation α for AₓB_y giving n ions: `i = 1 + (n − 1)α`. For association of n molecules: `i = 1 − (1 − 1/n)α`.
4. Ideal limit: NaCl i = 2, K₂SO₄ i = 3, Al₂(SO₄)₃ i = 5 at infinite dilution.

**Worked example.** 0.1 m MgCl₂ is 80% dissociated (α = 0.8, n = 3). i = 1 + 2 × 0.8 = 2.6. ΔTf = 2.6 × 1.86 × 0.1 = 0.484 K.

**Common errors**
- Using i for non-electrolytes; for glucose, i = 1.

> **🧠 Mnemonic — i for common solutes**
> **"1 – 2 – 3 – 5: Glucose, NaCl, K₂SO₄, Al₂(SO₄)₃"**
> 1 — glucose / urea
> 2 — NaCl, KCl
> 3 — K₂SO₄, CaCl₂
> 5 — Al₂(SO₄)₃ (2 Al³⁺ + 3 SO₄²⁻)
> *Why it sticks:* count the ions in the formula.


## Unit II — Electrochemistry

### 2.1 EMF of a cell

**Definition.** The **electromotive force (EMF)** of a cell is the potential difference between the two electrodes when no current is drawn: `E°cell = E°cathode − E°anode` (both as reduction potentials).

**Key facts**
1. Galvanic cell: spontaneous redox reaction produces electrical energy; two half-cells joined by a salt bridge (KCl or KNO₃ in agar, which maintains neutrality and removes liquid junction potential).
2. Cell notation: `Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)`; anode (oxidation) on the left, cathode (reduction) on the right.
3. Electrons flow external circuit from anode to cathode; current flows opposite.
4. Cell EMF is an intensive property (does not depend on the amounts).

**Worked example.** Daniell cell: Zn → Zn²⁺ + 2e⁻ (anode); Cu²⁺ + 2e⁻ → Cu (cathode). E°cell = 0.34 − (−0.76) = +1.10 V.

**Common errors**
- Reversing the sign of E° of a half-cell when multiplying by a coefficient; E° is not multiplied.

> **🧠 Mnemonic — Cell notation order**
> **"Oxidation on the Left, Reduction on the Right: OLRR"**
> OL — anode (oxidation) at the Left
> RR — cathode (reduction) at the Right
> *Why it sticks:* read the cell like a sentence: reactant side then product side.

### 2.2 Standard electrode potential

**Definition.** The **standard electrode potential** E° is the potential of a half-cell (reduction) at 298 K with 1 M ions, 1 bar gas pressure, relative to the standard hydrogen electrode (SHE, E° = 0.00 V).

**Key facts**
1. SHE: Pt coated with platinum black in 1 M H⁺, H₂ at 1 bar.
2. Higher (more positive) E° means stronger oxidising agent; lower (more negative) E° means stronger reducing agent.
3. Representative values (V): Li⁺/Li −3.05; K⁺/K −2.93; Zn²⁺/Zn −0.76; Fe²⁺/Fe −0.44; H⁺/H₂ 0.00; Cu²⁺/Cu +0.34; Ag⁺/Ag +0.80; Cl₂/Cl⁻ +1.36; F₂/F⁻ +2.87.
4. Electrochemical series: arranged by E°; a metal displaces from solution any metal below it (higher E°).

**Worked example.** Will Cu displace Zn from ZnSO₄? E°cell = E°(Zn²⁺/Zn) − E°(Cu²⁺/Cu) as reaction Cu + Zn²⁺ → Cu²⁺ + Zn = −0.76 − 0.34 = −1.10 V < 0: not spontaneous.

**Common errors**
- Treating E° as an extensive property.

> **🧠 Mnemonic — Reactivity series order (top of ECS)**
> **"Li K Ba Ca Na Mg Al Zn Fe H Cu Ag"**
> Li — Lithium most negative
> K, Ba, Ca, Na, Mg, Al, Zn, Fe — decreasing reducing power
> H — reference zero
> Cu, Ag — below hydrogen, positive E°
> *Why it sticks:* read as "Lucky Kids Buy Candy, Naughty Mice Always Zap Fat Hamsters; Cute Animals".

### 2.3 Nernst equation

**Definition.** The **Nernst equation** gives electrode or cell potential at non-standard concentrations.

**Rules.** For `aA + bB → cC + dD` with n electrons: `E = E° − (RT/nF) ln Q`; at 298 K, `E = E° − (0.0591/n) log Q`, Q = [C]^c[D]^d/([A]^a[B]^b) (solids and pure liquids omitted). For an electrode `Mⁿ⁺ + ne⁻ → M`: `E = E° − (0.0591/n) log (1/[Mⁿ⁺])`. At equilibrium E = 0: `log Kc = nE°/0.0591`.

**Key facts**
1. Cell EMF falls as products accumulate and becomes zero at equilibrium (dead battery).
2. For concentration cells E° = 0 and E depends only on the concentration ratio.

**Worked example.** Daniell cell with [Zn²⁺] = 0.1 M and [Cu²⁺] = 0.01 M: Q = 0.1/0.01 = 10. E = 1.10 − (0.0591/2) log 10 = 1.10 − 0.0296 = 1.07 V.

**Common errors**
- Inverting Q (it is products over reactants for the overall cell reaction).

> **🧠 Mnemonic — Nernst at 298 K**
> **"0.059 over n, log Q, minus"**
> E = E° − (0.059/n) log Q
> *Why it sticks:* more products (bigger Q) always pushes E down.

### 2.4 Gibbs energy and EMF

**Definition.** The Gibbs energy change of a cell reaction is related to its EMF as `ΔG = −nFE`; under standard conditions `ΔG° = −nFE° = −RT ln K`.

**Key facts**
1. E > 0 means ΔG < 0: spontaneous.
2. `ΔG° = −2.303 RT log K`.
3. Maximum work from a cell = −ΔG (electrical work).

**Worked example.** Daniell cell, n = 2, E° = 1.10 V: ΔG° = −2 × 96,500 × 1.10 = −212,300 J = −212.3 kJ mol⁻¹. log K = (2 × 1.10)/0.0591 = 37.2; K ≈ 2 × 10³⁷.

**Common errors**
- Writing ΔG = nFE (sign lost).

> **🧠 Mnemonic — ΔG and E**
> **"Negative nFE: Gain energy"**
> ΔG° = − n F E°
> *Why it sticks:* a positive voltage must give a negative (releasing) ΔG.

### 2.5 Conductance and molar conductivity

**Definition.** **Conductance** G = 1/R (siemens, S). **Conductivity** κ is the conductance of a cell of unit length and unit cross-section: `κ = G × (l/a)`, where l/a is the cell constant. **Molar conductivity** Λm is the conducting power of all ions produced by one mole of electrolyte in solution.

**Key facts**
1. Units: κ in S cm⁻¹ (or S m⁻¹); Λm in S cm² mol⁻¹ (or S m² mol⁻¹).
2. `Λm = κ × 1000 / C` (C in mol L⁻¹), i.e. `Λm = κ/C` with consistent SI units.
3. Conductivity κ decreases on dilution (fewer ions per unit volume); Λm increases on dilution (more ionisation, less interionic attraction).
4. Strong electrolytes: `Λm = Λ°m − A√C` (Debye–Hückel–Onsager); Λ°m is found by extrapolating to C = 0. Weak electrolytes rise steeply at low C and cannot be extrapolated.
5. Electrolytic conduction depends on ion size, solvation, viscosity and temperature (rises with T); metallic conduction falls with T.

**Worked example.** 0.1 M KCl has κ = 0.0129 S cm⁻¹. Λm = 0.0129 × 1000 / 0.1 = 129 S cm² mol⁻¹.

**Common errors**
- Forgetting the factor 1000 when C is in mol L⁻¹ and κ in S cm⁻¹.

> **🧠 Mnemonic — Effect of dilution**
> **"κ Kills, Λ Lifts"**
> κ — conductivity falls on dilution
> Λ — molar conductivity rises on dilution
> *Why it sticks:* fewer ions per cm³, but each mole gets more room to act.

### 2.6 Kohlrausch's law

**Definition.** **Kohlrausch's law of independent migration of ions**: the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cations and anions, each multiplied by its stoichiometric number.

**Key facts**
1. `Λ°m = ν₊λ°₊ + ν₋λ°₋`; e.g. for Al₂(SO₄)₃: `Λ°m = 2λ°(Al³⁺) + 3λ°(SO₄²⁻)`.
2. Used to find Λ°m of weak electrolytes, and degree of dissociation `α = Λm/Λ°m`, and `K_a = Cα²/(1 − α)`.
3. Also used for solubility of sparingly soluble salts: κ of saturated solution, `Λm ≈ Λ°m`.

**Worked example.** Λ°m: CH₃COONa 91.0, HCl 425.9, NaCl 126.4 S cm² mol⁻¹. Λ°m(CH₃COOH) = 91.0 + 425.9 − 126.4 = 390.5 S cm² mol⁻¹. If Λm of 0.01 M acid is 7.8, α = 7.8/390.5 = 0.02.

**Common errors**
- Applying Λm = Λ°m at finite concentration for weak electrolytes.

> **🧠 Mnemonic — Kohlrausch for weak acid**
> **"Salt + Acid − Salt"**
> Λ°(HAc) = Λ°(NaAc) + Λ°(HCl) − Λ°(NaCl)
> *Why it sticks:* the common ions cancel like terms in algebra, leaving H⁺ and Ac⁻.

### 2.7 Electrolysis and Faraday's laws

**Definition.** **Electrolysis** is the chemical decomposition of an electrolyte by passing electric current. **Faraday's first law**: mass deposited is proportional to the charge passed (`w = Z·I·t`). **Second law**: masses deposited by the same charge are proportional to equivalent masses.

**Key facts**
1. One faraday F = 96,500 C mol⁻¹, the charge of one mole of electrons.
2. `Q = I × t`; moles of electrons = Q/F; `w = (M/nF) × Q`, where n is the charge on the ion.
3. Products at electrodes depend on discharge potentials: aq. NaCl gives H₂ at cathode, Cl₂ at anode (overpotential effect); aq. CuSO₄ with Cu electrodes dissolves anode and deposits Cu at cathode; with Pt electrodes O₂ forms at anode.
4. Cathode (reduction) and anode (oxidation) in an electrolytic cell; anode is positive.

**Worked example.** A current of 2 A flows for 30 min through CuSO₄. Q = 2 × 1800 = 3600 C; n(e⁻) = 3600/96,500 = 0.0373 mol; Cu²⁺ + 2e⁻ → Cu so n(Cu) = 0.01865 mol; mass = 0.01865 × 63.5 = 1.18 g.

**Common errors**
- Using minutes instead of seconds for t.

> **🧠 Mnemonic — Electrode names**
> **"AN OX, RED CAT"**
> AN OX — ANode: OXidation
> RED CAT — REDuction at CAThode
> *Why it sticks:* a standard memory phrase that holds for every type of cell; in a galvanic cell the anode is negative, in electrolytic it is positive.

### 2.8 Dry cell, lead-acid battery and fuel cells

**Definition.** A **battery** is a galvanic cell (or cells in series) used as a source of electrical energy. A **fuel cell** converts the energy of combustion of a fuel directly into electricity, with reactants supplied continuously.

**Key facts**
1. **Primary** cells (not rechargeable): dry (Leclanché) cell — anode Zn container, cathode graphite rod with MnO₂ and carbon, electrolyte NH₄Cl + ZnCl₂ paste; ~1.5 V. Mercury cell: Zn(Hg) anode, HgO + C cathode, KOH–ZnO electrolyte; constant ~1.35 V.
2. **Secondary** cells: lead storage battery — anode Pb, cathode PbO₂, 38% H₂SO₄. Discharge: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O; about 2 V per cell, 6 cells give 12 V. Ni–Cd cell ~1.4 V.
3. **H₂–O₂ fuel cell** (alkaline): anode 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻; overall 2H₂ + O₂ → 2H₂O. Efficiency about 70%, non-polluting, used in Apollo missions.

**Worked example.** Why does the density of the lead battery electrolyte fall on discharge? H₂SO₄ is consumed and water formed, so density falls from ~1.3 g mL⁻¹ and recharging restores it.

**Common errors**
- Writing PbSO₄ formed only at one electrode; both Pb and PbO₂ convert to PbSO₄.

> **🧠 Mnemonic — Lead accumulator discharge**
> **"Pb + PbO₂ + 2 H₂SO₄ → 2 PbSO₄ + 2 H₂O"**
> Pb — anode
> PbO₂ — cathode
> 2 PbSO₄ — sulphate at both plates
> *Why it sticks:* "Two sulphuric acids give two lead sulphates".

### 2.9 Corrosion

**Definition.** **Corrosion** is the slow eating away of metals by the environment through electrochemical oxidation, e.g. rusting of iron.

**Key facts**
1. Anode: `Fe(s) → Fe²⁺ + 2e⁻` (E° = −0.44 V). Cathode: `O₂ + 4H⁺ + 4e⁻ → 2H₂O` (E° = 1.23 V). Then `4Fe²⁺ + O₂ + 4H₂O → 2Fe₂O₃ + 8H⁺`, and rust is `Fe₂O₃·xH₂O`.
2. Needs both O₂ and moisture; acids and salts speed it up.
3. Prevention: paint, galvanisation (Zn coat acts as sacrificial anode), tin-plating, cathodic protection with Mg/Zn blocks, alloying (stainless steel), electroplating.

**Worked example.** Why does a scratched galvanised iron sheet not rust while a scratched tin-plated sheet does? Zn (E° = −0.76) is more reactive than Fe, so Zn corrodes preferentially; Sn (E° = −0.14) is less reactive than Fe, so Fe becomes the anode.

**Common errors**
- Saying rust is only Fe₂O₃; it is hydrated.

> **🧠 Mnemonic — Rusting needs**
> **"WOW: Water, Oxygen, (Weak acid)"**
> W — Water
> O — Oxygen
> W — Weak acid (dissolved CO₂) as the electrolyte
> *Why it sticks:* removing any one stops rusting.


## Unit III — Chemical Kinetics

### 3.1 Rate of reaction and factors affecting rate

**Definition.** The **rate of reaction** is the change in concentration of a reactant or product per unit time. **Average rate** = Δ[concentration]/Δt; **instantaneous rate** is the slope of the tangent at time t (limit Δt → 0).

**Key facts**
1. For `aA + bB → cC + dD`: `rate = −(1/a) d[A]/dt = −(1/b) d[B]/dt = (1/c) d[C]/dt = (1/d) d[D]/dt`.
2. Units: mol L⁻¹ s⁻¹.
3. Factors: concentration, temperature (rate of most reactions about doubles for each 10 K rise), catalyst, surface area, light.

**Worked example.** For N₂ + 3H₂ → 2NH₃, if d[NH₃]/dt = 0.6 mol L⁻¹ s⁻¹ then rate = ½ × 0.6 = 0.3 and −d[H₂]/dt = 3 × 0.3 = 0.9 mol L⁻¹ s⁻¹.

**Common errors**
- Not dividing by the stoichiometric coefficient when equating different species' rates.

> **🧠 Mnemonic — Rate expression signs**
> **"Reactants Reduce (−), Products Pile (+)"**
> − — reactants decrease
> + — products increase
> *Why it sticks:* rate stays positive by attaching a minus to disappearing reactants.

### 3.2 Order and molecularity; rate law

**Definition.** The **order** of a reaction is the sum of the powers of concentration terms in the experimentally determined rate law. **Molecularity** is the number of reacting species colliding simultaneously in an elementary step.

**Key facts**
1. Rate law `rate = k[A]^x[B]^y`; order = x + y; k is the rate constant (units: (mol L⁻¹)^(1−n) s⁻¹).
2. Order can be zero, fractional, or integer and is found by experiment; molecularity is always a whole number (1, 2, rarely 3) and applies only to elementary steps.
3. **Pseudo first order**: e.g. hydrolysis of ethyl acetate in excess water, and inversion of cane sugar.
4. Complex reactions occur in steps; the slowest is the **rate-determining step**. E.g. `H₂O₂ + I⁻ → H₂O + IO⁻` (slow), rate = k[H₂O₂][I⁻].
5. k units: zero order mol L⁻¹ s⁻¹; first order s⁻¹; second order L mol⁻¹ s⁻¹.

**Worked example.** For rate = k[A]²[B], order = 3. Doubling [A] and halving [B] gives rate × 4 × ½ = 2 × original.

**Common errors**
- Reading order from the balanced equation's coefficients (valid only for elementary steps).

> **🧠 Mnemonic — Units of k**
> **"n = 0: mol; n = 1: s⁻¹; n = 2: L mol⁻¹ s⁻¹"**
> Zero — mol L⁻¹ s⁻¹
> One — s⁻¹
> Two — L mol⁻¹ s⁻¹
> *Why it sticks:* each higher order multiplies the unit by L mol⁻¹.

### 3.3 Integrated rate equations and half-life (zero and first order)

**Definition.** **Half-life t½** is the time taken for the concentration of a reactant to fall to half its initial value.

**Rules**
1. Zero order: `[R] = [R]₀ − kt`; `t½ = [R]₀/2k`.
2. First order: `ln([R]₀/[R]) = kt`, i.e. `k = (2.303/t) log([R]₀/[R])`; `t½ = 0.693/k` (independent of [R]₀).
3. Graphs: zero order [R] vs t is a straight line with slope −k; first order ln[R] vs t gives slope −k (log[R] vs t slope −k/2.303).

**Key facts.** Examples: zero order — decomposition of NH₃ on hot Pt, photochemical H₂ + Cl₂; first order — N₂O₅ decomposition, radioactive decay.

**Worked example.** A first-order reaction has k = 0.0231 min⁻¹. t½ = 0.693/0.0231 = 30 min. Time for 87.5% completion = 3 half-lives = 90 min. Check: t = (2.303/0.0231) log(100/12.5) = 99.7 × 0.903 = 90 min.

**Common errors**
- Using the first-order t½ formula for zero-order reactions; zero-order t½ depends on [R]₀.

> **🧠 Mnemonic — Half-life dependence**
> **"First is Fixed, Zero is Zoomed by [R]₀"**
> First order — t½ constant, 0.693/k
> Zero order — t½ = [R]₀/2k proportional to initial concentration
> *Why it sticks:* the first-order clock never changes, whatever the start.

### 3.4 Collision theory

**Definition.** **Collision theory**: a reaction occurs when reactant molecules collide with energy at least equal to the threshold energy and with proper orientation.

**Key facts**
1. `Rate = P · Z_AB · e^(−Ea/RT)`; Z_AB is the collision frequency, P the steric (probability) factor, e^(−Ea/RT) the fraction of molecules with energy ≥ Ea.
2. Only effective collisions lead to products. Threshold energy = activation energy of reactants + average energy of reactants.
3. Raising temperature increases the fraction of molecules above Ea (Maxwell–Boltzmann curve shifts and flattens).

**Worked example.** CH₃Br + OH⁻ → CH₃OH + Br⁻: collision with OH⁻ approaching the carbon side from opposite Br is effective; approaching the Br side is ineffective.

**Common errors**
- Equating collision frequency with reaction rate; only effective collisions count.

> **🧠 Mnemonic — Two conditions for reaction**
> **"EO: Energy and Orientation"**
> E — collision energy ≥ threshold
> O — correct orientation
> *Why it sticks:* a handshake needs both a firm grip and the right hand.

**Definition.** **Activation energy (Ea)** is the minimum extra energy that reactant molecules must acquire (over the average) to form the activated complex and react.

**Key facts**
1. Ea = threshold energy − average energy of reactants.
2. A catalyst lowers Ea by providing an alternative path; it does not change ΔH, K or the equilibrium position, only the rate.
3. Higher Ea means a slower reaction and greater temperature sensitivity.
4. ΔH = Ea(forward) − Ea(backward).

**Worked example.** Forward Ea = 80 kJ, backward Ea = 50 kJ: ΔH = 80 − 50 = +30 kJ (endothermic).

**Common errors**
- Saying a catalyst lowers ΔH.

> **🧠 Mnemonic — Catalyst effects**
> **"Cat lowers the Hill, not the Valley"**
> Hill — activation energy (barrier lowered)
> Valley — ΔH / products' energy (unchanged)
> *Why it sticks:* a tunnel through the hill does not change the heights at either end.

### 3.5 Arrhenius equation

**Definition.** The **Arrhenius equation** gives the dependence of the rate constant on temperature: `k = A e^(−Ea/RT)`.

**Rules**
1. `ln k = ln A − Ea/RT`; `log k = log A − Ea/(2.303 RT)`; plot of log k vs 1/T is a line of slope −Ea/(2.303R).
2. Two temperatures: `log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂) = Ea(T₂ − T₁)/(2.303 R T₁T₂)`.
3. A is the pre-exponential (frequency) factor.

**Worked example.** The rate doubles from 298 K to 308 K. Ea = 2.303 × 8.314 × log 2 × (298 × 308)/10 = 19.15 × 0.3010 × 9178 = 52,900 J = 52.9 kJ mol⁻¹.

**Common errors**
- Using °C directly in the equation (T must be in kelvin).

> **🧠 Mnemonic — Arrhenius symbols**
> **"A–Ea–RT: A, Energy, Room Temperature"**
> A — frequency factor
> Ea — activation energy
> R, T — gas constant, temperature
> *Why it sticks:* k = A e^(−Ea/RT): bigger T lifts k; bigger Ea lowers k.


## Unit IV — d- and f-Block Elements

### 4.1 Electronic configuration

**Definition.** A **transition element** has an incomplete d subshell in the atom or in any of its common ions. Zn, Cd and Hg (d¹⁰) are d-block but not strictly transition elements.

**Key facts**
1. General configuration (n−1)d¹⁻¹⁰ ns¹⁻². First series (3d): Sc 3d¹4s², Ti 3d²4s², V 3d³4s², Cr **3d⁵4s¹**, Mn 3d⁵4s², Fe 3d⁶4s², Co 3d⁷4s², Ni 3d⁸4s², Cu **3d¹⁰4s¹**, Zn 3d¹⁰4s².
2. Cr and Cu are exceptions due to extra stability of half-filled and fully filled d subshells.
3. On ionisation, 4s electrons leave before 3d: Fe³⁺ = 3d⁵.
4. Atomic radii fall then flatten across the series; densities and melting points are high (strong metallic bonding from ns + (n−1)d electrons), highest at the middle (Cr, W); Zn, Cd, Hg are low melting.

**Worked example.** Configuration of Mn²⁺: Mn is [Ar] 3d⁵4s²; remove two 4s electrons: [Ar] 3d⁵ (five unpaired electrons).

**Common errors**
- Writing Cr as 3d⁴4s²; the correct form is 3d⁵4s¹.

> **🧠 Mnemonic — 3d series**
> **"Scientists Tie Vaulting Crazy Mountain Fish, Cook Nice Cupcakes, Zip"**
> Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn
> *Why it sticks:* the initials in order; Cr and Cu ("Crazy", "Cupcakes") are the odd ones.

### 4.2 Trends in the first transition series

**Definition.** Transition elements show **variable oxidation states** because the ns and (n−1)d electrons have nearly equal energies and differ by units of one (unlike p-block, which differ by two).

**Key facts**
1. Maximum oxidation state in the 3d series equals the number of 4s + 3d electrons up to Mn (+7 in KMnO₄); Mn shows +2 to +7. Fe: +2, +3; Cr: +2, +3, +6; Cu: +1, +2.
2. +2 is most common across the series (from 4s²); the stability of +2 rises toward the right, of +3 falls (Mn³⁺ < Fe³⁺ stable only by d⁵).
3. Highest states are found in oxides and fluorides (MnO₄⁻, CrO₄²⁻, OsO₄) because O and F stabilise high states.
4. Down the group (4d, 5d) higher oxidation states become more stable (Mo(VI), W(VI) vs Cr(VI) strong oxidant).
5. Low oxidation states appear in carbonyls with π-bonding ligands.

**Worked example.** Oxidation state of Mn in KMnO₄: +1 + x + 4(−2) = 0, so x = +7.

**Common errors**
- Thinking Sc shows +2 stably; Sc is only +3 (Sc³⁺ = d⁰).

> **🧠 Mnemonic — Mn oxidation states**
> **"Mn: 2 to 7, all of them"**
> +2 Mn²⁺ (pink), +3, +4 MnO₂, +6 MnO₄²⁻, +7 MnO₄⁻
> *Why it sticks:* Mn is the champion; counts 2 through 7.

**Definition.** Colour arises from **d–d transitions**: an electron in a lower d orbital absorbs visible light and moves to a higher d orbital (split by the ligand field); the transmitted complementary colour is seen.

**Key facts**
1. Colourless: d⁰ ions (Sc³⁺, Ti⁴⁺) and d¹⁰ ions (Zn²⁺, Cu⁺). Coloured: Ti³⁺ (purple), V³⁺ (green), Cr³⁺ (violet), Mn²⁺ (pink), Fe²⁺ (green), Fe³⁺ (yellow), Co²⁺ (pink), Ni²⁺ (green), Cu²⁺ (blue).
2. Colour depends on ligand: [Cu(H₂O)₄]²⁺ pale blue, [Cu(NH₃)₄]²⁺ deep blue.
3. Charge-transfer colours (no d–d): MnO₄⁻ (purple) and CrO₄²⁻ (yellow).

**Worked example.** Ti⁴⁺ (d⁰) has no d electron to excite, so TiCl₄ is colourless; Ti³⁺ (d¹) is purple.

**Common errors**
- Saying Zn²⁺ is coloured; it is d¹⁰ with a full subshell.

> **🧠 Mnemonic — Colourless ions**
> **"d⁰ and d¹⁰ are empty or full: no colour"**
> Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺
> *Why it sticks:* nothing can jump in an empty or a full house.

**Definition.** Species with unpaired electrons are paramagnetic; the **spin-only moment** is `μ = √[n(n+2)]` Bohr magneton (BM), n = number of unpaired electrons.

**Key facts**
1. n = 1: 1.73 BM; 2: 2.84; 3: 3.87; 4: 4.90; 5: 5.92.
2. Diamagnetic when all electrons are paired (Zn²⁺, Sc³⁺).
3. Ferromagnetism in Fe, Co, Ni.

**Worked example.** Fe³⁺ (3d⁵), n = 5: μ = √(5 × 7) = √35 = 5.92 BM. Cu²⁺ (3d⁹), n = 1: μ = √3 = 1.73 BM.

**Common errors**
- Counting 4s electrons in ions; the ion has none.

> **🧠 Mnemonic — Spin-only values**
> **"1.73, 2.83, 3.87, 4.90, 5.92 (√3, √8, √15, √24, √35)"**
> n = 1 to 5 unpaired electrons
> *Why it sticks:* √[n(n+2)] gives 3, 8, 15, 24, 35.

**Definition.** Transition metals and their compounds are good **catalysts** due to variable oxidation states (forming unstable intermediates) and the large surface for adsorption (free valencies).

**Key facts**
1. V₂O₅ in the Contact process (SO₂ → SO₃); Fe in Haber's process; Ni in hydrogenation of oil; Pt/Rh in Ostwald; MnO₂ in decomposition of KClO₃; TiCl₄ + Al(C₂H₅)₃ in Ziegler–Natta polymerisation; Pd/PdCl₂ in the Wacker process; Fe³⁺ in I⁻ + S₂O₈²⁻ reaction.
2. The metal provides a surface where reactants are adsorbed and bonds are weakened.

**Worked example.** Fe³⁺ catalyses 2I⁻ + S₂O₈²⁻ → I₂ + 2SO₄²⁻: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, then 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻.

**Common errors**
- Saying catalysts are used up; Fe³⁺ is regenerated.

> **🧠 Mnemonic — Transition catalysts**
> **"V for Vitriol, Fe for Fertiliser, Ni for Nut oil"**
> V₂O₅ — sulphuric acid
> Fe — ammonia
> Ni — hydrogenation
> *Why it sticks:* the end products rhyme with the initials.

**Definition.** **Interstitial compounds** are formed when small atoms (H, C, N, B) occupy the voids in the metal lattice.

**Key facts**
1. Examples: TiC, Fe₃H, Mn₄N, steel (Fe–C), Fe₃C; non-stoichiometric (TiH₁.₇).
2. Properties: very hard, high melting points (higher than the pure metal), retain metallic conductivity, chemically inert, and lose the ductility of the metal.
3. Also **alloys**: similar radii (within 15%) lets metals replace one another (brass, bronze, steel, stainless steel); **mischmetall** (Ce 50%, La, Nd, Fe) is used in flints.

**Worked example.** Why is steel harder than pure iron? Carbon atoms in the Fe lattice voids block the sliding of metal layers.

**Common errors**
- Calling them true compounds with fixed formulae; they are non-stoichiometric.

> **🧠 Mnemonic — Small atoms that enter voids**
> **"HCNB: How Can Nickel Bend"**
> H, C, N, B
> *Why it sticks:* the four small atoms that fit in the gaps.

### 4.3 K₂Cr₂O₇

**Definition.** **Potassium dichromate** is an orange crystalline oxidising agent, prepared from chromite ore.

**Key facts**
1. Preparation: `4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂`; acidify `2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O`; `Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl`.
2. Chromate–dichromate equilibrium: `2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O`; acid favours orange, base favours yellow.
3. Oxidant in acid: `Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O`. With Fe²⁺: `Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O`; with I⁻: `Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O`; with H₂S gives S; with Sn²⁺ gives Sn⁴⁺.
4. Structure: two CrO₄ tetrahedra sharing one corner (Cr–O–Cr ≈ 126°).
5. Uses: leather tanning, primary standard in volumetric analysis, dyeing, chromyl chloride test.

**Worked example.** 0.1 mol K₂Cr₂O₇ oxidises 0.6 mol Fe²⁺ (6 e⁻ per dichromate).

**Common errors**
- Writing the product as Cr⁶⁺; it is Cr³⁺ (green).

> **🧠 Mnemonic — Chromate–dichromate pH**
> **"Acid Orange, Base Bright-yellow (OH → yellow)"**
> Acid — dichromate, orange
> Base — chromate, yellow
> *Why it sticks:* "Orange juice is acidic".

### 4.4 KMnO₄

**Definition.** **Potassium permanganate** is a dark purple crystalline compound and a strong oxidising agent.

**Key facts**
1. Preparation: fuse MnO₂ with KOH in air: `2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O`; then oxidise the green manganate: electrolytic `MnO₄²⁻ → MnO₄⁻ + e⁻`, or in acid `3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O`.
2. Heat (513 K): `2KMnO₄ → K₂MnO₄ + MnO₂ + O₂`.
3. Oxidant by medium: acid `MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O`; neutral/weakly alkaline `MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻`; strongly alkaline `MnO₄⁻ + e⁻ → MnO₄²⁻`.
4. Acidic examples: `MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O`; `2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O`; `2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O`; `2MnO₄⁻ + 5H₂S + 6H⁺ → 2Mn²⁺ + 5S + 8H₂O`.
5. Tetrahedral MnO₄⁻; the colour is charge transfer (O → Mn).

**Worked example.** Equivalents: 1 mol KMnO₄ (5 e⁻ in acid) oxidises 5 mol Fe²⁺, so 20 mL of 0.02 M KMnO₄ = 0.0004 mol, oxidises 0.002 mol Fe²⁺.

**Common errors**
- Using HCl for acidifying (HCl is oxidised by KMnO₄); use dilute H₂SO₄.

> **🧠 Mnemonic — Electrons accepted by MnO₄⁻**
> **"Acid 5, Neutral 3, Base 1"**
> 5 → Mn²⁺; 3 → MnO₂; 1 → MnO₄²⁻
> *Why it sticks:* electron count falls as pH rises: 5-3-1.

### 4.5 Lanthanoid contraction

**Definition.** **Lanthanoids** are the 14 elements Ce (58) to Lu (71) following La, in which the 4f subshell is filled.

**Key facts**
1. Configuration [Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s².
2. Common oxidation state +3; also +2 (Eu, Yb) and +4 (Ce, Tb) for stable f⁰, f⁷, f¹⁴. Ce⁴⁺ is a strong oxidant, Eu²⁺ is a reductant.
3. Silvery, reactive metals; react with water to liberate H₂; ions are coloured by f–f transitions.
4. Uses: mischmetall (flints, ~95% lanthanoids + 3% Fe), glass polishing, TV phosphors, magnets, catalysts in petroleum cracking.

**Worked example.** Why is Ce⁴⁺ stable? Ce (4f¹5d¹6s²) loses four electrons to attain noble-gas [Xe] configuration.

**Common errors**
- Saying lanthanoids are d-block; they are the 4f inner-transition series.

> **🧠 Mnemonic — Anomalous oxidation states**
> **"Ce +4, Eu +2, Yb +2, Tb +4"**
> Ce⁴⁺ (f⁰), Eu²⁺ (f⁷), Yb²⁺ (f¹⁴), Tb⁴⁺ (f⁷)
> *Why it sticks:* these hold empty, half-filled or full 4f.

**Definition.** **Lanthanoid contraction** is the steady decrease in atomic and ionic radii from La to Lu (ionic radius of M³⁺: ~106 pm → 85 pm) caused by poor shielding by 4f electrons while nuclear charge increases.

**Key facts**
1. Consequences: (i) Zr and Hf have almost identical radii (160 and 159 pm) and similar properties, so they occur together and are hard to separate; (ii) second and third transition series elements are similar in size; (iii) basic strength of Ln(OH)₃ decreases from La to Lu; (iv) complexing ability and hydration enthalpy increase along the series.
2. Total contraction is gradual, so ionic radii show a regular trend (unlike the irregular drop in 3d).

**Worked example.** Why are Nb and Ta similar? The contraction cancels the usual increase in size from 4d to 5d.

**Common errors**
- Saying 4f shielding is effective; it is poor (diffuse shape).

> **🧠 Mnemonic — Contraction cause and effects**
> **"Poor f shield → small ions → Zr = Hf"**
> Poor 4f shielding → radii shrink → Zr and Hf twins
> *Why it sticks:* a three-step chain from cause to its best-known result.

### 4.6 Actinoids

**Definition.** **Actinoids** are the 14 elements Th (90) to Lr (103) following Ac, in which the 5f subshell is filled; all are radioactive.

**Key facts**
1. Configuration [Rn] 5f¹⁻¹⁴ 6d⁰⁻² 7s².
2. Oxidation states: +3 is common, but +4, +5, +6, +7 appear more widely (5f, 6d, 7s similar energy), e.g. U (+3 to +6), Np (+3 to +7).
3. Comparison with lanthanoids: 5f orbitals extend further and are shielded less, so actinoids show greater range of states, greater tendency to form complexes, and a larger actinoid contraction; they are more reactive; many are man-made (Z > 92 transuranic).
4. Actinoid hydroxides are basic; magnetic data are complex.

**Worked example.** U in UO₂²⁺ (uranyl): x + 2(−2) = +2, so x = +6.

**Common errors**
- Treating all actinoids as +3 only.

> **🧠 Mnemonic — Lanthanoids vs actinoids**
> **"Lan = Lazy (+3 mostly); Act = Active (many states)"**
> Lanthanoids — mostly +3, non-radioactive (except Pm)
> Actinoids — +3 to +7, radioactive
> *Why it sticks:* "Act" implies more action.


## Unit V — Coordination Compounds

### 5.1 Ligands and coordination number

**Definition.** **Werner's theory** (1898) explains coordination compounds with two types of linkages: **primary valence** (ionisable, equal to oxidation state, satisfied by anions) and **secondary valence** (non-ionisable, equal to coordination number, satisfied by ligands, directional in space).

**Key facts**
1. Cobalt(III) chloride–ammonia series on adding excess AgNO₃: CoCl₃·6NH₃ → 3 AgCl [Co(NH₃)₆]Cl₃ (yellow); CoCl₃·5NH₃ → 2 AgCl [Co(NH₃)₅Cl]Cl₂ (purple); CoCl₃·4NH₃ → 1 AgCl [Co(NH₃)₄Cl₂]Cl (green/violet); CoCl₃·3NH₃ → 0 [Co(NH₃)₃Cl₃].
2. Secondary valence fixes geometry: 6 → octahedral; 4 → tetrahedral or square planar.
3. Terms: central atom/ion, ligands, coordination sphere in square brackets, counter ions outside, coordination number, oxidation number; **double salt** (KAl(SO₄)₂·12H₂O) breaks into ions in water, a complex does not.

**Worked example.** 1 mol of [Co(NH₃)₅Cl]Cl₂ with excess AgNO₃ yields 2 mol AgCl (only outside Cl⁻).

**Common errors**
- Thinking all chlorides precipitate; coordinated Cl⁻ does not.

> **🧠 Mnemonic — Chlorides precipitated in CoCl₃·nNH₃**
> **"6-5-4-3 NH₃ gives 3-2-1-0 AgCl"**
> Fewer NH₃, more Cl⁻ pulled into the sphere
> *Why it sticks:* the two numbers add to 9.

**Definition.** A **ligand** is an ion or molecule bound to the central atom through donation of an electron pair (Lewis base).

**Key facts**
1. **Unidentate**: one donor (NH₃, H₂O, Cl⁻, CN⁻). **Didentate**: two (ethane-1,2-diamine `en`, oxalate `ox`). **Polydentate**: EDTA⁴⁻ (hexadentate, 4 O⁻ and 2 N).
2. **Ambidentate**: two possible donors, NO₂⁻ (N or O), SCN⁻ (S or N), CN⁻ (C or N).
3. **Chelate**: ring formed by polydentate ligand; more stable (chelate effect).
4. Homoleptic [Co(NH₃)₆]³⁺; heteroleptic [Co(NH₃)₄Cl₂]⁺.
5. Coordination number is the number of ligand donor atoms attached (en counts 2).

**Worked example.** [Cr(en)₃]³⁺: three didentate ligands give CN = 6.

**Common errors**
- Counting en as one donor atom.

> **🧠 Mnemonic — Denticity**
> **"Uni 1, Di 2, Hexa 6 (EDTA)"**
> NH₃ — 1; en, ox — 2; EDTA⁴⁻ — 6
> *Why it sticks:* prefix = number of teeth.

### 5.2 IUPAC nomenclature

**Definition.** Rules for naming mononuclear coordination compounds.

**Key facts**
1. Cation named before anion. Ligands in alphabetical order (ignoring numerical prefixes), then the metal, with oxidation state in Roman numerals in brackets.
2. Anionic ligands end with -o (chlorido, cyanido, hydroxido, oxalato, sulphato, nitrito-N); neutral ligands keep names, with exceptions: aqua (H₂O), ammine (NH₃), carbonyl (CO), nitrosyl (NO).
3. Prefixes di, tri, tetra...; bis, tris for ligands with prefixes already (e.g. tris(ethane-1,2-diamine)).
4. Anionic complex: metal name ends -ate (ferrate, cuprate, argentate, aurate, stannate, plumbate, cobaltate, nickelate).
5. Cationic or neutral complexes keep the plain metal name.

**Worked example.** `[Co(NH₃)₅Cl]Cl₂` = pentaamminechloridocobalt(III) chloride; `K₃[Fe(CN)₆]` = potassium hexacyanidoferrate(III); `[Pt(NH₃)₂Cl₂]` = diamminedichloridoplatinum(II); `[Cr(en)₃]Cl₃` = tris(ethane-1,2-diamine)chromium(III) chloride; `K₄[Fe(CN)₆]` = potassium hexacyanidoferrate(II). Oxidation state of Fe in K₃[Fe(CN)₆]: 3(+1) + x + 6(−1) = 0, so x = +3.

**Common errors**
- Ordering ligands by number of ligands rather than alphabetically (ammine before chlorido).

> **🧠 Mnemonic — Order of naming**
> **"Ligands (A–Z), Metal, (Roman), then Anion"**
> Ligand names alphabetical; metal; oxidation state; counter-ion
> *Why it sticks:* "ALMOS" — Alphabetical Ligands, Metal, Oxidation State.

### 5.3 Werner's theory, VBT and CFT

**Definition.** **VBT**: the central ion offers empty hybrid orbitals which overlap with filled ligand orbitals, forming coordinate bonds; the hybridisation fixes the shape and magnetism.

**Key facts**
1. CN 4: sp³ tetrahedral; dsp² square planar. CN 6: d²sp³ (inner orbital, low spin, uses (n−1)d) or sp³d² (outer orbital, high spin, uses nd).
2. [Fe(CN)₆]⁴⁻: Fe²⁺ d⁶, strong CN⁻ pairs electrons; d²sp³; diamagnetic. [FeF₆]³⁻: Fe³⁺ d⁵; sp³d²; 5 unpaired, paramagnetic. [Co(NH₃)₆]³⁺: d²sp³; diamagnetic.
3. [Ni(CN)₄]²⁻: Ni²⁺ d⁸, dsp², square planar, diamagnetic. [NiCl₄]²⁻: sp³, tetrahedral, 2 unpaired. Ni(CO)₄: sp³, diamagnetic.
4. Limitations: no quantitative energy data, no explanation of colour, cannot account for spectra.

**Worked example.** [Fe(H₂O)₆]²⁺ high spin d⁶ sp³d²: 4 unpaired; μ = √24 = 4.9 BM.

**Common errors**
- Writing d²sp³ for high-spin complexes.

> **🧠 Mnemonic — Hybridisation and shape**
> **"sp³ = Tetra, dsp² = Square, d²sp³ / sp³d² = Octa"**
> sp³ — tetrahedral
> dsp² — square planar
> d²sp³ (inner, low spin), sp³d² (outer, high spin)
> *Why it sticks:* the "d" before "sp" means inner d used: inner = low spin.

**Definition.** **CFT** treats ligands as point charges that split the degenerate d orbitals of the metal ion.

**Key facts**
1. Octahedral: d orbitals split into t₂g (dxy, dyz, dxz; lower, −0.4Δo each) and e_g (dx²−y², dz²; higher, +0.6Δo). Tetrahedral splitting is reversed (e lower, t₂ higher) with Δt = (4/9)Δo.
2. Strong field (Δo > pairing energy P): low spin, electrons pair in t₂g (d⁴–d⁷). Weak field (Δo < P): high spin.
3. **Spectrochemical series** (weak to strong): I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < edta⁴⁻ < NH₃ < en < CN⁻ < CO.
4. Colour: d–d transition absorbs light of energy Δo; colour seen is complementary. Large Δ means absorbed light shifts to shorter wavelength.
5. CFSE (octahedral) = (−0.4 n_t2g + 0.6 n_eg)Δo + pairing terms.

**Worked example.** [CoF₆]³⁻ (Co³⁺ d⁶, weak F⁻): t₂g⁴ e_g²: 4 unpaired, μ = 4.9 BM (high spin). [Co(NH₃)₆]³⁺: t₂g⁶ e_g⁰: diamagnetic, CFSE = −2.4Δo.

**Common errors**
- Applying high/low spin to d¹–d³ and d⁸–d¹⁰ octahedral; only d⁴–d⁷ have a choice.

> **🧠 Mnemonic — Spectrochemical series start and end**
> **"I Brought SCN, Cl, and F; OH, Oxalate, Water; NH₃, en, CN, CO"**
> I⁻, Br⁻, SCN⁻, Cl⁻, F⁻, OH⁻, ox, H₂O, NH₃, en, CN⁻, CO
> *Why it sticks:* a sentence of ligand symbols; weak to strong.

### 5.4 Isomerism

**Definition.** **Isomers** have the same formula but different structure or spatial arrangement.

**Key facts**
1. **Structural**: ionisation (`[Co(NH₃)₅SO₄]Br` and `[Co(NH₃)₅Br]SO₄`); linkage (`[Co(NH₃)₅NO₂]²⁺` and `[Co(NH₃)₅ONO]²⁺`); coordination (`[Co(NH₃)₆][Cr(CN)₆]` and `[Cr(NH₃)₆][Co(CN)₆]`); hydrate/solvate (`[Cr(H₂O)₆]Cl₃` violet and `[Cr(H₂O)₅Cl]Cl₂·H₂O` grey-green).
2. **Geometrical (cis–trans)**: square planar MA₂B₂ (cis- and trans-[Pt(NH₃)₂Cl₂], cisplatin is cis), octahedral MA₄B₂, and fac–mer for MA₃B₃. Tetrahedral shows none.
3. **Optical**: non-superimposable mirror images; octahedral with chelates, e.g. [Co(en)₃]³⁺ (d and l) and cis-[CoCl₂(en)₂]⁺; trans form is achiral.

**Worked example.** [Co(NH₃)₄Cl₂]⁺ has 2 geometrical isomers (cis and trans); both have planes of symmetry, so neither is optically active (unlike cis-[CoCl₂(en)₂]⁺).

**Common errors**
- Expecting geometrical isomers in tetrahedral complexes.

> **🧠 Mnemonic — Types of isomerism**
> **"Structural: ILCH; Stereo: GO"**
> I — Ionisation, L — Linkage, C — Coordination, H — Hydrate
> G — Geometrical, O — Optical
> *Why it sticks:* a short code, "I'll Call Home; Go".

### 5.5 Importance in biological systems

**Definition.** Many biologically vital molecules are coordination compounds.

**Key facts**
1. **Chlorophyll**: Mg²⁺ in a porphyrin ring (photosynthesis).
2. **Haemoglobin**: Fe²⁺ in a haem group (oxygen carrier); CO forms a stronger complex (carboxyhaemoglobin) than O₂, causing poisoning.
3. **Vitamin B₁₂** (cyanocobalamin): Co³⁺.
4. Medicine: cis-platin [Pt(NH₃)₂Cl₂] for cancer; EDTA for lead and mercury poisoning (chelation); D-penicillamine for Cu.
5. Enzymes such as carboxypeptidase (Zn) and carbonic anhydrase (Zn).

**Worked example.** Why is CO poisonous? CO binds Fe²⁺ of haemoglobin ~200 times more strongly than O₂, blocking oxygen transport.

**Common errors**
- Saying chlorophyll contains iron; it contains magnesium.

> **🧠 Mnemonic — Metals in biomolecules**
> **"Mg-Chlorophyll, Fe-Haem, Co-B₁₂, Zn-Enzymes"**
> Mg — chlorophyll; Fe — haemoglobin; Co — vitamin B₁₂; Zn — carbonic anhydrase
> *Why it sticks:* "Mighty Fe Cobbles Zebra".

---

# PART C — ORGANIC CHEMISTRY


## Unit VI — Haloalkanes and Haloarenes

### 6.1 The C–X bond and properties

**Definition.** **Haloalkanes** are alkanes in which H is replaced by halogen (R–X, sp³ carbon); **haloarenes** have halogen on an aromatic ring (Ar–X, sp² carbon).

**Key facts**
1. The C–X bond is polar: carbon is δ⁺, halogen δ⁻. Electronegativity F > Cl > Br > I but bond polarity and dipole moment (CH₃Cl 1.86 D) depend also on bond length.
2. Down the group C–X bond length increases (CH₃–F 139, –Cl 178, –Br 193, –I 214 pm) and bond enthalpy falls (452, 351, 293, 234 kJ mol⁻¹); so reactivity RI > RBr > RCl > RF.
3. Boiling points rise with molar mass and fall with branching (RI > RBr > RCl > RF); haloalkanes are insoluble in water (no H-bonding with water) but dissolve in organic solvents; densities of bromo- and iodo- derivatives exceed 1 g cm⁻³.
4. Preparation: `R–OH + SOCl₂ → R–Cl + SO₂ + HCl` (best); `R–OH + HX/ZnCl₂`; Finkelstein `R–Cl + NaI →(acetone) R–I + NaCl`; Swarts `R–Br + AgF → R–F + AgBr`; alkene + HX (Markovnikov); free-radical halogenation (mixture); Sandmeyer for aryl halides.
5. Reactions: nucleophilic substitution (`R–X + OH⁻ → R–OH`; `KCN → R–CN`; `AgCN → R–NC`; `KNO₂ → R–ONO`; `AgNO₂ → R–NO₂`; `NH₃ → R–NH₂`); elimination (alc. KOH, Saytzeff product); Grignard `R–X + Mg →(dry ether) RMgX`; Wurtz `2RX + 2Na → R–R`.
6. Haloarenes: C–X has partial double-bond character (resonance, sp² C), so shorter, stronger and unreactive to nucleophiles unless –NO₂ is present ortho/para (2,4-dinitrochlorobenzene reacts with OH⁻ at 298 K). Electrophilic substitution: halogen is deactivating but **ortho–para directing** (–I outweighs +R for rate; +R decides position). Fittig and Wurtz–Fittig reactions.

**Worked example.** Chlorobenzene nitration with HNO₃/H₂SO₄ gives mainly p-chloronitrobenzene (major) with o-isomer (minor), both because the halogen directs o/p.

**Common errors**
- Treating aryl halides like alkyl halides in SN reactions; they do not react under ordinary conditions.

> **🧠 Mnemonic — Reactivity of R–X**
> **"I is Interesting (weakest bond): RI > RBr > RCl > RF"**
> I — weakest bond (234 kJ), most reactive
> F — strongest bond (452 kJ), least reactive
> *Why it sticks:* the biggest halogen is the easiest to detach.

### 6.2 Substitution mechanisms

**Definition.** **SN2** is a one-step bimolecular nucleophilic substitution with backside attack; **SN1** is a two-step unimolecular substitution through a carbocation.

**Key facts**
1. **SN2**: `rate = k[R–X][Nu⁻]`; transition state with five-coordinate carbon; **inversion of configuration** (Walden); reactivity CH₃X > 1° > 2° > 3° (steric hindrance); polar aprotic solvents (acetone, DMSO).
2. **SN1**: step 1 slow, `R–X → R⁺ + X⁻`; step 2 fast, attack of Nu on planar carbocation; `rate = k[R–X]`; **racemisation** (partial, as ion-pair shields a face); 3° > 2° > 1° (carbocation stability); polar protic solvents (water, alcohol); allylic and benzylic react by both.
3. Leaving group ability I⁻ > Br⁻ > Cl⁻ > F⁻.
4. Competing E2/E1 elimination favoured by heat, strong bulky base (alc. KOH).
5. Retention can occur when the stereocentre is not attacked (e.g. R–OH + SOCl₂ in some conditions).

**Worked example.** (R)-2-bromobutane + OH⁻ (SN2) → (S)-butan-2-ol (inversion). Tert-butyl bromide + water gives tert-butyl alcohol via SN1; doubling [OH⁻] does not change the rate.

**Common errors**
- Saying SN1 occurs for primary halides; the primary carbocation is too unstable (except benzyl/allyl).

> **🧠 Mnemonic — SN1 vs SN2**
> **"SN1: 1 step slow, 3° racemises; SN2: 2 together, 1° inverts"**
> SN1 — carbocation, 3°, racemic, polar protic
> SN2 — backside, 1°, inversion, polar aprotic
> *Why it sticks:* the number in the name is molecularity of the rate-determining step.

### 6.3 Optical rotation

**Definition.** **Optical activity** is the ability of a substance to rotate the plane of plane-polarised light. A carbon with four different groups is a **chiral (asymmetric) centre**; a molecule that is non-superimposable on its mirror image is **chiral**.

**Key facts**
1. Mirror-image isomers are **enantiomers**: equal rotation in opposite directions; **dextrorotatory (d or +)** rotates clockwise, **laevorotatory (l or −)** anticlockwise.
2. An equimolar mixture of the two is a **racemic mixture (±)**, optically inactive by external compensation. A **meso** compound is inactive by internal compensation.
3. Specific rotation `[α] = α_obs / (l × c)`, l in dm, c in g mL⁻¹.
4. Configuration descriptors R/S (CIP priority); the sign of rotation (d/l) is unrelated to R/S. Chiral examples: 2-chlorobutane, CHBrClI, lactic acid.
5. Retention (bond to chiral C not broken), inversion (SN2), racemisation (SN1).

**Worked example.** A solution of 0.5 g mL⁻¹ in a 1 dm tube rotates light by +3.0°. `[α] = 3.0 / (1 × 0.5) = +6.0°`. Mixing equal amounts of the d- and l-forms gives zero rotation.

**Common errors**
- Equating d/l with D/L or R/S.

> **🧠 Mnemonic — Chirality test**
> **"4 Different = Chiral"**
> Four different groups on one carbon
> *Why it sticks:* "four different fingers" cannot overlap with their mirror hand.

### 6.4 Environmental effects of freons and DDT

**Definition.** Several polyhalogen compounds are useful but harm health or the environment.

**Key facts**
1. **Dichloromethane (CH₂Cl₂)**: solvent, paint remover, aerosol propellant; harms the central nervous system, retinal damage, skin burns.
2. **Chloroform (CHCl₃)**: formerly an anaesthetic; oxidised by air and light to poisonous **phosgene (COCl₂)**: `2CHCl₃ + O₂ → 2COCl₂ + 2HCl`; stored in dark brown, completely filled bottles with 1% ethanol (converts phosgene to harmless ethyl carbonate).
3. **Carbon tetrachloride (CCl₄)**: fire extinguishers (Pyrene), solvent; damages the liver, depletes the ozone layer, greenhouse effect.
4. **Iodoform (CHI₃)**: antiseptic (due to liberated iodine).
5. **Freons (CFCs, e.g. CCl₂F₂)**: refrigerants, aerosol; the radical `Cl·` catalytically destroys stratospheric ozone: `Cl· + O₃ → ClO· + O₂`; `ClO· + O → Cl· + O₂`.
6. **DDT (p,p′-dichlorodiphenyltrichloroethane)**: insecticide against malaria mosquito; non-biodegradable, accumulates in fatty tissues, toxic to fish and birds, banned in many countries.

**Worked example.** Why must chloroform be stored in dark bottles? Light accelerates oxidation to toxic phosgene.

**Common errors**
- Confusing iodoform (CHI₃, yellow solid) with chloroform (liquid).

> **🧠 Mnemonic — Halogen compounds, one harm each**
> **"DCM-Eyes, Chloroform-Phosgene, CCl₄-Liver, Freon-Ozone, DDT-Fat"**
> CH₂Cl₂ — eye and nerve damage; CHCl₃ — phosgene; CCl₄ — liver; CFC — ozone hole; DDT — accumulates in fat
> *Why it sticks:* one organ or event paired with each name.


## Unit VII — Alcohols, Phenols and Ethers

### 7.1 Preparation and properties of alcohols; identification of 1°/2°/3° alcohols

**Definition.** **Alcohols** have –OH on an sp³ carbon; classed as primary (1°), secondary (2°), tertiary (3°).

**Key facts**
1. Preparation: hydration of alkenes (acid, Markovnikov); **hydroboration–oxidation** (anti-Markovnikov, `(BH₃)₂ then H₂O₂/OH⁻`); reduction of aldehydes/ketones with NaBH₄ or LiAlH₄ or H₂/Ni; of acids/esters with LiAlH₄; **Grignard**: HCHO → 1° alcohol, other RCHO → 2°, ketones → 3°; hydrolysis of R–X. Fermentation: `C₁₂H₂₂O₁₁ + H₂O →(invertase) C₆H₁₂O₆ + C₆H₁₂O₆`; `C₆H₁₂O₆ →(zymase) 2C₂H₅OH + 2CO₂`.
2. Boiling points high (intermolecular H-bond); solubility in water falls with chain length; b.p. order 1° > 2° > 3° for isomers.
3. Reactions: with Na `2ROH + 2Na → 2RONa + H₂` (acidity 1° > 2° > 3°); esterification `ROH + R′COOH ⇌ R′COOR + H₂O`; with HX (Lucas reagent, ZnCl₂/conc. HCl: 3° immediate turbidity, 2° in 5 min, 1° none at room temperature); `ROH + SOCl₂ → RCl`; with PCl₃ or PCl₅.
4. Oxidation: 1° → aldehyde (PCC) → acid (KMnO₄, K₂Cr₂O₇); 2° → ketone; 3° resist (cleaved under drastic conditions). Cu at 573 K: 1° → aldehyde, 2° → ketone, 3° → alkene (dehydration).
5. Methanol is poisonous (blindness); ethanol is denatured with CuSO₄/pyridine/methanol.

**Worked example.** Butan-2-ol is prepared from ethanal + CH₃CH₂MgBr, then hydrolysis; from ethanal + CH₃MgBr you would obtain propan-2-ol. Check: RCHO (ethanal, not HCHO) gives 2°.

**Common errors**
- Saying 3° alcohols react slowest with Lucas reagent; they react fastest (most stable carbocation).

> **🧠 Mnemonic — Grignard products**
> **"Formal = 1°, Alde = 2°, Ketone = 3°"**
> HCHO → 1° alcohol; RCHO → 2°; R₂C=O → 3°
> *Why it sticks:* the more alkyl groups on the carbonyl carbon, the higher the alcohol class.

### 7.2 Preparation and properties of phenols

**Definition.** **Phenols** have –OH directly on a benzene ring.

**Key facts**
1. Preparation: from benzenesulphonic acid (NaOH fusion); from diazonium salt (warm water); from chlorobenzene (NaOH, 623 K, 300 atm, then H⁺); **cumene process**: cumene + O₂ → cumene hydroperoxide, with dilute H₂SO₄ → phenol + acetone.
2. Properties: high b.p. (H-bonding); slightly soluble in water; turn pink on air oxidation.
3. Reactions: forms phenoxide with NaOH `C₆H₅OH + NaOH → C₆H₅ONa + H₂O` (not with NaHCO₃); Zn dust → benzene.
4. Electrophilic substitution (–OH activating, o/p-directing): dil. HNO₃ at low T → o- and p-nitrophenol (separated by steam distillation, o is volatile due to intramolecular H-bond); conc. HNO₃ → 2,4,6-trinitrophenol (picric acid); bromine water → 2,4,6-tribromophenol (white ppt); Br₂/CS₂ low T → p-bromophenol (major).
5. **Kolbe's reaction**: phenoxide + CO₂ (400 K, 4–7 atm) → salicylic acid (precursor of aspirin). **Reimer–Tiemann**: phenol + CHCl₃ + aq. NaOH (340 K) → salicylaldehyde.
6. Neutral FeCl₃ gives violet colour (test). Oxidation with Na₂Cr₂O₇ → p-benzoquinone.

**Worked example.** Phenol (94 g, 1 mol) with excess bromine water gives 2,4,6-tribromophenol (M = 331): up to 331 g.

**Common errors**
- Expecting phenol to react with NaHCO₃; it is weaker than carbonic acid.

> **🧠 Mnemonic — Phenol named reactions**
> **"KRC: Kolbe (CO₂), Reimer (CHCl₃), Cumene (route)"**
> Kolbe — salicylic acid
> Reimer–Tiemann — salicylaldehyde
> Cumene — phenol + acetone
> *Why it sticks:* the reagent hint is in each name.

### 7.3 Dehydration mechanism

**Definition.** **Dehydration** of alcohols with conc. H₂SO₄ or H₃PO₄ gives alkenes (intramolecular, ≈ 443 K) or ethers (intermolecular, ≈ 413 K).

**Key facts**
1. Ease of dehydration (carbocation stability): 3° > 2° > 1° (353 K for 3°, 358 K for 2°, 443 K for 1°).
2. Mechanism for ethene from ethanol: (i) protonation of –OH: `CH₃CH₂OH + H⁺ → CH₃CH₂O⁺H₂`; (ii) loss of H₂O gives `CH₃CH₂⁺` (slow, rate-determining); (iii) loss of H⁺ gives `CH₂=CH₂`, regenerating the acid catalyst.
3. Ether formation: ethyl–OH₂⁺ attacked by another ethanol molecule (SN2) → protonated ether → ether + H⁺. At 413 K, excess alcohol favours ether; at 443 K, excess acid favours alkene.
4. Saytzeff rule: more substituted alkene is the major product.

**Worked example.** Butan-2-ol with conc. H₂SO₄ gives but-2-ene (major) and but-1-ene (minor).

**Common errors**
- Omitting the carbocation rearrangements for 1°/2° alcohols.

> **🧠 Mnemonic — Dehydration steps**
> **"P-L-L: Protonate, Leave, Lose H⁺"**
> P — protonation of OH
> L — loss of water (carbocation)
> L — loss of proton gives alkene
> *Why it sticks:* three actions in order.

### 7.4 Acidity of phenol

**Definition.** Phenols are more acidic than alcohols and water but weaker than carboxylic acids.

**Key facts**
1. Ionisation `C₆H₅OH ⇌ C₆H₅O⁻ + H⁺`: phenoxide is stabilised by resonance (charge delocalised over ring), unlike the alkoxide where the +I effect of R destabilises the anion.
2. pKa ≈ 10 for phenol, ≈ 16 for ethanol, ≈ 4.8 for acetic acid.
3. Electron-withdrawing groups (–NO₂, –Cl) at o/p positions increase acidity: o-nitrophenol ≈ 7.2, p-nitrophenol ≈ 7.1, m-nitrophenol ≈ 8.3, 2,4,6-trinitrophenol ≈ 0.4. Electron-releasing groups (–CH₃, –OCH₃) decrease acidity (p-cresol ≈ 10.2).
4. Order of acidity: carboxylic acids > carbonic acid > phenols > water > alcohols.

**Worked example.** Compare phenol and cyclohexanol: phenoxide's negative charge spreads over ortho and para carbons; cyclohexoxide has no delocalisation; phenol is therefore about a million times more acidic.

**Common errors**
- Writing that –CH₃ on the ring increases acidity.

> **🧠 Mnemonic — Acidity ladder**
> **"Acid > H₂CO₃ > Phenol > H₂O > Alcohol"**
> RCOOH > H₂CO₃ > C₆H₅OH > H₂O > ROH
> *Why it sticks:* tells whether NaHCO₃ reacts: only above phenol.

### 7.5 Ethers

**Definition.** **Ethers** have the R–O–R′ linkage (C–O–C angle about 111.7°).

**Key facts**
1. Preparation: dehydration of 1° alcohol with conc. H₂SO₄ at 413 K (`2C₂H₅OH → C₂H₅OC₂H₅ + H₂O`; 443 K gives ethene); **Williamson synthesis** `R–ONa + R′–X → R–O–R′ + NaX` (SN2; use a 1° alkyl halide; 3° halides give alkenes).
2. B.p. much lower than isomeric alcohols (no H-bond) and similar to alkanes; soluble in water (H-bond acceptor).
3. Reactions: cleavage by HX: `R–O–R′ + HI → R–I + R′–OH` (with excess HI both become iodides); the alkyl iodide forms from the smaller alkyl group (SN2), but with a 3° alkyl group (SN1) the 3° halide forms. Anisole: `C₆H₅OCH₃ + HI → C₆H₅OH + CH₃I`.
4. Electrophilic substitution of anisole (o/p-directing, activating): bromination, Friedel–Crafts alkylation/acylation, nitration.

**Worked example.** To make tert-butyl methyl ether: use `(CH₃)₃CONa + CH₃Br`; the reverse (CH₃ONa + tert-butyl bromide) gives 2-methylpropene.

**Common errors**
- Choosing a 3° halide in Williamson synthesis.

> **🧠 Mnemonic — Williamson choice**
> **"Big alkoxide, Small halide"**
> Bulky group goes on the alkoxide; methyl or 1° goes on the halide
> *Why it sticks:* SN2 needs an easily approached carbon.


## Unit VIII — Aldehydes, Ketones and Carboxylic Acids

### 8.1 Carbonyl group

**Definition.** Aldehydes (R–CHO) and ketones (R–CO–R′) contain the **carbonyl group** C=O.

**Key facts**
1. Preparation of aldehydes/ketones: oxidation or dehydrogenation of 1°/2° alcohols; ozonolysis of alkenes; hydration of ethyne (Hg²⁺/H₂SO₄) → ethanal and of propyne → propanone; **Rosenmund** `RCOCl + H₂ →(Pd/BaSO₄) RCHO`; **Stephen** `RCN + SnCl₂ + HCl → RCH=NH → (H₃O⁺) RCHO`; DIBAL-H reduction of nitriles/esters; **Etard** `toluene + CrO₂Cl₂ → benzaldehyde`; **Gattermann–Koch** `C₆H₆ + CO + HCl →(AlCl₃/CuCl) C₆H₅CHO`; Friedel–Crafts acylation for aromatic ketones; `2RCOCl + R′₂Cd → 2RCOR′`.
2. Physical: b.p. higher than alkanes but lower than alcohols (no H-bonding between molecules); lower members dissolve in water.
3. Oxidation: **Tollens'** (`[Ag(NH₃)₂]⁺`, silver mirror) and **Fehling's** (red-brown Cu₂O) oxidise aldehydes; ketones do not; benzaldehyde gives Tollens' but not Fehling's.
4. Reduction: to alcohols (NaBH₄, LiAlH₄, H₂/Ni); to alkanes: **Clemmensen** (Zn–Hg/conc. HCl) and **Wolff–Kishner** (NH₂NH₂, then KOH in ethylene glycol).
5. **Cannizzaro**: aldehydes without α-H with conc. KOH: `2HCHO + KOH → CH₃OH + HCOOK`.
6. Benzaldehyde: electrophilic substitution at meta position.

**Worked example.** Distinguish ethanal from propanone: Tollens' reagent gives a silver mirror only with ethanal.

**Common errors**
- Using Fehling's to detect aromatic aldehydes; benzaldehyde does not respond.

> **🧠 Mnemonic — Name reactions for making carbonyls**
> **"Rosenmund Reduces acid chloride; Stephen Stops at nitrile; Etard uses CrO₂Cl₂; Gattermann–Koch uses CO/HCl"**
> Rosenmund — RCOCl + H₂/Pd–BaSO₄
> Stephen — RCN + SnCl₂/HCl
> Etard — toluene + CrO₂Cl₂
> Gattermann–Koch — benzene + CO + HCl
> *Why it sticks:* each name is joined to its distinctive reagent.

### 8.2 Nucleophilic addition mechanism

**Definition.** **Nucleophilic addition** is the characteristic reaction of the polar C=O group: the nucleophile attacks the electrophilic carbon (δ⁺), converting sp² (planar) to sp³.

**Key facts**
1. Mechanism: (i) Nu⁻ attacks C from either face (slow), the π electrons shift to O, forming a tetrahedral alkoxide intermediate; (ii) protonation gives the alcohol-type product.
2. Reactivity: HCHO > RCHO > RCOR′, because alkyl groups hinder attack (steric) and donate electrons (+I); aromatic aldehydes are less reactive than aliphatic (resonance).
3. Reactions: `HCN → cyanohydrin` (trace base); `NaHSO₃ → bisulphite adduct` (crystalline, purification); alcohols (dry HCl) → hemiacetal then acetal, which protects the carbonyl; `NH₂OH → oxime`; `NH₂NH₂ → hydrazone`; `2,4-DNP → yellow/orange 2,4-dinitrophenylhydrazone` (test for C=O); semicarbazide → semicarbazone; Grignard → alcohols.

**Worked example.** `CH₃CHO + HCN → CH₃CH(OH)CN` (lactonitrile), hydrolysed to 2-hydroxypropanoic (lactic) acid.

**Common errors**
- Saying ketones are more reactive than aldehydes toward Nu; they are less reactive.

> **🧠 Mnemonic — Reactivity order**
> **"HCHO > RCHO > RCOR; Aromatic lags"**
> Formaldehyde fastest, ketones slowest
> *Why it sticks:* more crowding and more electron donation slow the attack.

### 8.3 Alpha-hydrogen reactivity

**Definition.** The **α-hydrogens** (on carbon next to C=O) are acidic (pKa ~ 20) because the carbanion (**enolate**) is stabilised by resonance with the carbonyl.

**Key facts**
1. **Aldol condensation**: aldehyde/ketone with α-H and dilute alkali: `2CH₃CHO →(dil. NaOH) CH₃CH(OH)CH₂CHO` (3-hydroxybutanal); heating gives `CH₃CH=CHCHO` (but-2-enal). Ketones: propanone → diacetone alcohol → mesityl oxide. **Cross-aldol** gives mixtures unless one partner lacks α-H.
2. **Halogenation/haloform reaction**: compounds with CH₃CO– or CH₃CH(OH)– give CHI₃ (yellow ppt) on NaOH/I₂: `CH₃COCH₃ + 3NaOI → CHI₃ + CH₃COONa + 2NaOH`. Ethanal, ethanol, propanone, acetophenone respond; methanol and methanal do not.
3. **Hell–Volhard–Zelinsky (HVZ)** reaction for acids: `RCH₂COOH →(X₂/red P) RCHXCOOH`.
4. Aldehydes lacking α-H (HCHO, benzaldehyde) undergo Cannizzaro.

**Worked example.** Does pentan-3-one give iodoform? It lacks a CH₃CO– group (it has CH₃CH₂CO–), so no. Pentan-2-one does.

**Common errors**
- Expecting the iodoform test from ethanal with Cl₂ (the test uses I₂/NaOH).

> **🧠 Mnemonic — Iodoform test**
> **"CH₃CO or CH₃CH(OH): Yellow ppt"**
> Positive: ethanal, ethanol, propanone, propan-2-ol, acetophenone
> *Why it sticks:* a methyl group next to C=O or CHOH is the key.

### 8.4 Acidity of carboxylic acids

**Definition.** **Carboxylic acids** (R–COOH) are weak acids that ionise to the **carboxylate** ion RCOO⁻, which is stabilised by resonance (two equivalent structures; both C–O bonds equal, 127 pm).

**Key facts**
1. Preparation: oxidation of 1° alcohols/aldehydes; alkylbenzene + KMnO₄/KOH (all alkyl groups become –COOH); hydrolysis of nitriles/amides/esters; Grignard + CO₂; `RCOOH` from acid halides.
2. B.p. high (stable H-bonded dimers); lower members soluble in water.
3. pKa: HCOOH 3.75; CH₃COOH 4.76; C₆H₅COOH 4.19; ClCH₂COOH 2.86; Cl₂CHCOOH 1.26; Cl₃CCOOH 0.65. EWG (–Cl, –NO₂, –F) increase acidity; EDG (–CH₃) decrease; effect rises with number of EWG and nearness to –COOH.
4. React with NaHCO₃ (CO₂ effervescence, test that separates them from phenols) and with metals.
5. Reactions: esterification (conc. H₂SO₄, reversible); `RCOOH + SOCl₂ → RCOCl`; anhydride with P₂O₅; amide with NH₃ then heat; reduction with LiAlH₄ to RCH₂OH; decarboxylation with soda lime `RCOONa + NaOH → R–H + Na₂CO₃`; benzoic acid: –COOH is meta-directing and deactivating (no Friedel–Crafts).

**Worked example.** Rank: CH₃COOH, ClCH₂COOH, Cl₂CHCOOH, Cl₃CCOOH by strength: Cl₃CCOOH (pKa 0.65) > Cl₂CHCOOH > ClCH₂COOH > CH₃COOH (4.76).

**Common errors**
- Claiming alkyl groups increase acidity; they decrease it by +I effect.

> **🧠 Mnemonic — Acid strength with substituents**
> **"EWG Elevates, EDG Eases down"**
> Electron-withdrawing group: stronger acid
> Electron-donating group: weaker acid
> *Why it sticks:* a group that pulls electrons helps the carboxylate carry the negative charge.


## Unit IX — Amines

### 9.1 Classification of amines

**Definition.** **Amines** are alkyl or aryl derivatives of NH₃. Replacing one, two or three H gives 1°, 2° and 3° amines; quaternary ammonium salts have four R groups on N.

**Key facts**
1. Aliphatic (CH₃NH₂), aromatic (C₆H₅NH₂, aniline); simple (same groups) or mixed (CH₃NHC₂H₅).
2. Naming (IUPAC): alkanamine, e.g. CH₃CH₂NH₂ ethanamine, (CH₃)₂NH N-methylmethanamine, C₆H₅NH₂ benzenamine (aniline).
3. Structure: N is sp³, pyramidal (C–N–C ~108° in trimethylamine), one lone pair.
4. Physical: 1° and 2° form intermolecular H-bonds (b.p. order 1° > 2° > 3°, but all lower than alcohols); 3° do not; lower amines are soluble in water and have fishy smell.

**Worked example.** Classify (CH₃)₂CHNH₂ (propan-2-amine): the N is attached to one carbon, so 1°, even though the carbon is 2°.

**Common errors**
- Classifying amines by the carbon type rather than the number of groups on N.

> **🧠 Mnemonic — Amine class**
> **"Count the C's on N: 1-2-3"**
> One alkyl group on N — 1°; two — 2°; three — 3°
> *Why it sticks:* the number of bonds from N to C is the class.

### 9.2 Preparation of amines

**Definition.** Methods of making amines from nitro compounds, halides, nitriles and amides.

**Key facts**
1. Reduction of nitro compounds: `C₆H₅NO₂ + 6[H] →(Sn/HCl or Fe/HCl) C₆H₅NH₂ + 2H₂O` (Fe/HCl preferred, since FeCl₂ is regenerated).
2. Ammonolysis of alkyl halides: `RX + NH₃ → RNH₂ → R₂NH → R₃N → R₄N⁺X⁻` (mixture; 1° favoured with excess NH₃).
3. Reduction of nitriles (LiAlH₄ or H₂/Ni) and amides (LiAlH₄): `RCN → RCH₂NH₂`.
4. **Gabriel phthalimide synthesis**: phthalimide + KOH → potassium phthalimide, + R–X, then NaOH(aq) → 1° aliphatic amine only (not aromatic, since aryl halides do not undergo SN).
5. **Hofmann bromamide degradation**: `RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O`; amine has **one carbon less** than the amide.

**Worked example.** Ethanamide → methanamine (CH₃CONH₂ → CH₃NH₂); contrast with reduction of ethanamide by LiAlH₄ → ethanamine (same number of carbons).

**Common errors**
- Expecting Gabriel's synthesis to make aniline.

> **🧠 Mnemonic — Carbon count in amine syntheses**
> **"Hofmann Hurts a carbon (n−1); Reduction Retains (n)"**
> Hofmann — loses one C
> Nitrile/amide reduction — keeps C (nitrile gives +1 C relative to RX)
> *Why it sticks:* "Hofmann Hurts".

### 9.3 Properties of amines (basicity)

**Definition.** Amines are Lewis bases: the lone pair on N accepts a proton, `R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻`. Strength is measured by pKb (smaller is stronger).

**Key facts**
1. Alkyl groups (+I) increase electron density on N, making amines stronger bases than NH₃ (pKb 4.75).
2. In aqueous solution, solvation of the ammonium ion by H-bonding also matters (3° has fewest N–H for hydration): methylamines: (CH₃)₂NH (3.27) > CH₃NH₂ (3.38) > (CH₃)₃N (4.22) > NH₃ (4.75); ethylamines: (C₂H₅)₂NH (3.00) > (C₂H₅)₃N (3.25) > C₂H₅NH₂ (3.29) > NH₃.
3. Aromatic amines are weaker bases than NH₃: the lone pair of aniline is delocalised into the ring (pKb 9.38); electron-releasing substituents (–CH₃, –OCH₃) raise basicity; electron-withdrawing (–NO₂, –CN) lower it.
4. In the gas phase the order is 3° > 2° > 1° > NH₃.

**Worked example.** Compare aniline and ethylamine: ethylamine (pKb ≈ 3.3) is a much stronger base than aniline (pKb 9.4), because aniline's lone pair is delocalised into the ring.

**Common errors**
- Ranking 3° amines highest in water; solvation reduces their basicity.

> **🧠 Mnemonic — Methylamine basicity in water**
> **"2 > 1 > 3 > NH₃ > Aniline" (for methyl)**
> (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ > C₆H₅NH₂
> *Why it sticks:* the 2° wins, the 3° falls to third (solvation).

### 9.4 Identification of 1°/2°/3° amines

**Definition.** Chemical tests that differentiate 1°, 2° and 3° amines.

**Key facts**
1. **Hinsberg's test** (benzenesulphonyl chloride): 1° gives a sulphonamide soluble in aqueous alkali (acidic N–H); 2° gives an insoluble sulphonamide; 3° does not react.
2. **Carbylamine test**: aliphatic or aromatic 1° amine + CHCl₃ + alc. KOH, heat → foul-smelling isocyanide: `RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O`.
3. **Nitrous acid** (NaNO₂ + HCl, 273–278 K): aliphatic 1° → N₂ gas + alcohol; aromatic 1° → diazonium salt (stable at 273–278 K); 2° → yellow oily N-nitrosoamine; 3° → soluble nitrite salt.
4. **Azo-dye test**: diazonium salt + alkaline β-naphthol → orange-red dye (aromatic 1° amines).
5. **Aniline** + bromine water → white 2,4,6-tribromoaniline immediately. Acylation (ethanoyl chloride) is used to protect –NH₂.

**Worked example.** An amine gives an alkali-insoluble solid with benzenesulphonyl chloride: 2° amine.

**Common errors**
- Applying the carbylamine test to a 2° amine (no reaction).

> **🧠 Mnemonic — Hinsberg result**
> **"1 Dissolves, 2 Doesn't, 3 Disappears"**
> 1° — soluble in alkali; 2° — insoluble; 3° — no reaction
> *Why it sticks:* three D-words.

### 9.5 Diazonium salts

**Definition.** **Diazonium salts** have the formula `ArN₂⁺X⁻`; aromatic ones are stable at 273–278 K because the diazonium group is stabilised by resonance with the ring (aliphatic ones decompose).

**Key facts**
1. **Diazotisation**: `C₆H₅NH₂ + NaNO₂ + 2HCl →(273–278 K) C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O`.
2. Replacement of N₂: **Sandmeyer** (Cu₂Cl₂/HCl → ArCl; Cu₂Br₂/HBr → ArBr; CuCN/KCN → ArCN); **Gattermann** (Cu powder/HX); `KI → ArI`; **Balz–Schiemann** (HBF₄ then heat → ArF); `H₃PO₂ + H₂O → ArH`; `H₂O, warm → ArOH`.
3. Coupling (N₂ retained): with phenol (pH 9–10) gives p-hydroxyazobenzene (orange); with aniline (pH 4–5) gives p-aminoazobenzene (yellow). Azo dyes.
4. Uses: aryl fluorides, iodides, cyanides that cannot be made directly; dyes.

**Worked example.** Bromobenzene from benzene: benzene → nitrobenzene (HNO₃/H₂SO₄) → aniline (Sn/HCl) → benzenediazonium chloride (NaNO₂/HCl, 273 K) → bromobenzene (Cu₂Br₂/HBr).

**Common errors**
- Running diazotisation at room temperature, causing phenol formation.

> **🧠 Mnemonic — Diazonium replacement**
> **"CuCl, CuBr, CuCN: Sandmeyer; Cu powder: Gattermann; HBF₄: Balz; KI: no Cu; H₃PO₂: H"**
> Replacement of N₂⁺ by Cl, Br, CN, F, I, H, OH
> *Why it sticks:* "SaGa-BaH": Sandmeyer, Gattermann, Balz–Schiemann, H₃PO₂.


## Unit X — Biomolecules

### 10.1 Carbohydrates

**Definition.** **Carbohydrates** are optically active polyhydroxy aldehydes or ketones, or compounds that give them on hydrolysis; general formula Cₓ(H₂O)ᵧ for many.

**Key facts**
1. Classes: **monosaccharides** (glucose, fructose, galactose, ribose; not hydrolysable), **oligosaccharides** (2–10 units; disaccharides), **polysaccharides**. Aldoses (glucose) and ketoses (fructose). **Reducing sugars** give Tollens'/Fehling's tests (free hemiacetal OH).
2. **Glucose** (C₆H₁₂O₆) evidence: HI → n-hexane (straight six-carbon chain); NH₂OH → oxime and HCN → cyanohydrin (carbonyl); Br₂ water → gluconic acid (–CHO); HNO₃ → saccharic acid (also a –CH₂OH); acetic anhydride → pentaacetate (five –OH). It does not give Schiff's test or NaHSO₃ adduct, and the pentaacetate does not react with NH₂OH, so a cyclic hemiacetal exists.
3. Cyclic form: pyranose ring; **anomers** α-D-(+)-glucose (m.p. 419 K, [α] +111°) and β-D-(+)-glucose (m.p. 423 K, [α] +19.2°), differing at C-1 (anomeric carbon). **Mutarotation** to the equilibrium value +52.5°. Fructose forms a furanose ring.
4. **Disaccharides**: sucrose (α-D-glucose C1–β-D-fructose C2, non-reducing; hydrolysis gives **invert sugar**: sucrose [α] +66.5° → glucose +52.5° + fructose −92.4° → net −20°); maltose (two α-D-glucose, C1–C4, reducing); lactose (β-D-galactose + β-D-glucose C1–C4, reducing).
5. **Polysaccharides**: starch (amylose 15–20%, unbranched α-1,4; amylopectin 80–85%, branched α-1,4 and α-1,6), cellulose (β-1,4, unbranched), glycogen (animal starch, highly branched). Importance: energy source, structure, storage.

**Worked example.** Invert sugar: for 1 mol sucrose, the specific rotation moves from +66.5° to the average of +52.5° and −92.4°, i.e. (52.5 − 92.4)/2 = −19.95°, about −20°.

**Common errors**
- Calling sucrose a reducing sugar; its glycosidic bond uses both anomeric carbons.

> **🧠 Mnemonic — Glucose evidence**
> **"HI-HCN-Br-HNO₃-Ac: five clues"**
> HI → n-hexane (six C chain); HCN → cyanohydrin (C=O); Br₂ water → gluconic acid (CHO); HNO₃ → saccharic acid (–CH₂OH); Ac₂O → pentaacetate (five OH)
> *Why it sticks:* five reagents, five structural facts.

### 10.2 Proteins — peptide bond, structure levels, denaturation

**Definition.** **Proteins** are polymers of α-amino acids joined by **peptide bonds** (–CO–NH–).

**Key facts**
1. α-Amino acid `H₂N–CHR–COOH`; 20 standard amino acids; essential amino acids (not synthesised by the body, 10 in humans: valine, leucine, isoleucine, phenylalanine, tryptophan, methionine, threonine, lysine, arginine*, histidine*; * partly).
2. In water they exist as **zwitterions** (`H₃N⁺–CHR–COO⁻`), amphoteric; at the **isoelectric point** the net charge is zero and solubility is minimum.
3. Classification: **fibrous** (keratin, myosin; insoluble, structural) and **globular** (insulin, albumin, enzymes; soluble).
4. Structure: **primary** (sequence), **secondary** (α-helix, β-pleated sheet; H-bonds), **tertiary** (3D folding; disulphide bridges, H-bonds, ionic and hydrophobic forces), **quaternary** (arrangement of subunits, e.g. haemoglobin).
5. **Denaturation**: loss of secondary and tertiary structure (heat, pH change, heavy metals, alcohol); primary structure is retained; e.g. boiling an egg, curdling of milk.
6. Tests: biuret (violet/purple), ninhydrin (blue-violet for α-amino acids), xanthoproteic (yellow).

**Worked example.** A tripeptide Gly–Ala–Val has 2 peptide bonds; writing from the N-terminal (Gly) to the C-terminal (Val).

**Common errors**
- Saying denaturation breaks peptide bonds; it breaks only non-covalent folding.

> **🧠 Mnemonic — Levels of protein structure**
> **"1 Sequence, 2 Shape, 3 Total fold, 4 Quartet"**
> Primary — order of amino acids
> Secondary — helix or sheet
> Tertiary — whole 3D fold
> Quaternary — several chains together
> *Why it sticks:* a number matches each level of complexity.

### 10.3 Enzymes

**Definition.** **Enzymes** are biological catalysts, almost all globular proteins, which are highly specific and work under mild conditions.

**Key facts**
1. Names end in -ase: invertase (sucrose → glucose + fructose), zymase (glucose → ethanol), maltase, amylase (starch), urease (urea → NH₃ + CO₂), pepsin (protein), lipase.
2. **Lock-and-key** (induced fit) model: substrate fits the **active site**, forming an enzyme–substrate complex, then products.
3. Features: high efficiency, specificity, optimum temperature (around 298–310 K) and optimum pH (pepsin ≈ 2, amylase ≈ 7), inhibited by competitive/non-competitive inhibitors; act on lowering activation energy.
4. Coenzymes (usually vitamin derived) help; **cofactors** may be metal ions.
5. Drugs often work as enzyme inhibitors.

**Worked example.** `C₁₂H₂₂O₁₁ + H₂O →(invertase) C₆H₁₂O₆ + C₆H₁₂O₆`, which lowers the optical rotation from + to −.

**Common errors**
- Saying enzymes work at any temperature; they denature above ≈ 320 K.

> **🧠 Mnemonic — Enzyme–substrate pairs**
> **"Invert-Sucrose, Urease-Urea, Amylase-Starch, Pepsin-Protein"**
> Four standard pairs
> *Why it sticks:* the enzyme name usually echoes its substrate.

### 10.4 Nucleic acids — DNA and RNA

**Definition.** **Nucleic acids** (DNA and RNA) are polymers of **nucleotides**, each composed of a pentose sugar, a nitrogenous base and a phosphate group. A **nucleoside** is base + sugar only.

**Key facts**
1. DNA: 2-deoxy-D-ribose; bases A, G (purines), C, T (pyrimidines). RNA: D-ribose; bases A, G, C, U (uracil replaces thymine).
2. Linked by 3′–5′ **phosphodiester** bonds.
3. **Double helix** (Watson and Crick): two antiparallel strands held by hydrogen bonds; A pairs with T (2 H-bonds), G with C (3 H-bonds); Chargaff: [A] = [T], [G] = [C].
4. RNA types: m-RNA, r-RNA, t-RNA; single stranded.
5. Functions: DNA stores genetic information and replicates; RNA carries out protein synthesis. Mutation is a change in the base sequence. Applications: DNA fingerprinting.

**Worked example.** If a DNA sample has 30% adenine, then thymine 30%, G + C = 40%, so G = C = 20%.

**Common errors**
- Pairing A with U in DNA, or A with G.

> **🧠 Mnemonic — Base pairing**
> **"A–T (2 bonds), G–C (3 bonds)"**
> Adenine–Thymine 2 H-bonds; Guanine–Cytosine 3 H-bonds
> *Why it sticks:* "AT" is the short pair, "GC" the strong one.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Which unit uses what | "Molarity = Litre of solution; molaLity = Kilogram of solvent" | M — Molarity: per litre of Mixture (solution); m — molality: per kg of solvent (small m, small amount) |
| 2 | Henry's law uses | "Soda, Scuba, Summit" | S — Soda (CO₂ under pressure); S — Scuba (bends); S — Summit (anoxia at altitude) |
| 3 | Raoult relative lowering | "Lowering = Little x" | R — Relative lowering of vapour pressure = x of solute |
| 4 | Four colligative properties | "RED-O: Relative lowering, Elevation, Depression, Osmotic pressure" | R — Relative lowering of vapour pressure; E — Elevation of boiling point; D — Depression of freezing point; O — Osmotic pressure |
| 5 | Direction of abnormality | "Associate = Add up mass; Dissociate = Drop mass" | A — Association: i < 1, mass up; D — Dissociation: i > 1, mass down |
| 6 | i for common solutes | "1 – 2 – 3 – 5: Glucose, NaCl, K₂SO₄, Al₂(SO₄)₃" | 1 — glucose / urea; 2 — NaCl, KCl; 3 — K₂SO₄, CaCl₂; 5 — Al₂(SO₄)₃ (2 Al³⁺ + 3 SO₄²⁻) |
| 7 | Cell notation order | "Oxidation on the Left, Reduction on the Right: OLRR" | OL — anode (oxidation) at the Left; RR — cathode (reduction) at the Right |
| 8 | Reactivity series order (top of ECS) | "Li K Ba Ca Na Mg Al Zn Fe H Cu Ag" | Li — Lithium most negative; K, Ba, Ca, Na, Mg, Al, Zn, Fe — decreasing reducing power; H — reference zero; Cu, Ag — below hydrogen, positive E° |
| 9 | Nernst at 298 K | "0.059 over n, log Q, minus" | E = E° − (0.059/n) log Q |
| 10 | ΔG and E | "Negative nFE: Gain energy" | ΔG° = − n F E° |
| 11 | Effect of dilution | "κ Kills, Λ Lifts" | κ — conductivity falls on dilution; Λ — molar conductivity rises on dilution |
| 12 | Kohlrausch for weak acid | "Salt + Acid − Salt" | Λ°(HAc) = Λ°(NaAc) + Λ°(HCl) − Λ°(NaCl) |
| 13 | Electrode names | "AN OX, RED CAT" | AN OX — ANode: OXidation; RED CAT — REDuction at CAThode |
| 14 | Lead accumulator discharge | "Pb + PbO₂ + 2 H₂SO₄ → 2 PbSO₄ + 2 H₂O" | Pb — anode; PbO₂ — cathode; 2 PbSO₄ — sulphate at both plates |
| 15 | Rusting needs | "WOW: Water, Oxygen, (Weak acid)" | W — Water; O — Oxygen; W — Weak acid (dissolved CO₂) as the electrolyte |
| 16 | Rate expression signs | "Reactants Reduce (−), Products Pile (+)" | − — reactants decrease; + — products increase |
| 17 | Units of k | "n = 0: mol; n = 1: s⁻¹; n = 2: L mol⁻¹ s⁻¹" | Zero — mol L⁻¹ s⁻¹; One — s⁻¹; Two — L mol⁻¹ s⁻¹ |
| 18 | Half-life dependence | "First is Fixed, Zero is Zoomed by [R]₀" | First order — t½ constant, 0.693/k; Zero order — t½ = [R]₀/2k proportional to initial concentration |
| 19 | Two conditions for reaction | "EO: Energy and Orientation" | E — collision energy ≥ threshold; O — correct orientation |
| 20 | Catalyst effects | "Cat lowers the Hill, not the Valley" | Hill — activation energy (barrier lowered); Valley — ΔH / products' energy (unchanged) |
| 21 | Arrhenius symbols | "A–Ea–RT: A, Energy, Room Temperature" | A — frequency factor; Ea — activation energy; R, T — gas constant, temperature |
| 22 | 3d series | "Scientists Tie Vaulting Crazy Mountain Fish, Cook Nice Cupcakes, Zip" | Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn |
| 23 | Mn oxidation states | "Mn: 2 to 7, all of them" | +2 Mn²⁺ (pink), +3, +4 MnO₂, +6 MnO₄²⁻, +7 MnO₄⁻ |
| 24 | Colourless ions | "d⁰ and d¹⁰ are empty or full: no colour" | Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺ |
| 25 | Spin-only values | "1.73, 2.83, 3.87, 4.90, 5.92 (√3, √8, √15, √24, √35)" | n = 1 to 5 unpaired electrons |
| 26 | Transition catalysts | "V for Vitriol, Fe for Fertiliser, Ni for Nut oil" | V₂O₅ — sulphuric acid; Fe — ammonia; Ni — hydrogenation |
| 27 | Small atoms that enter voids | "HCNB: How Can Nickel Bend" | H, C, N, B |
| 28 | Chromate–dichromate pH | "Acid Orange, Base Bright-yellow (OH → yellow)" | Acid — dichromate, orange; Base — chromate, yellow |
| 29 | Electrons accepted by MnO₄⁻ | "Acid 5, Neutral 3, Base 1" | 5 → Mn²⁺; 3 → MnO₂; 1 → MnO₄²⁻ |
| 30 | Anomalous oxidation states | "Ce +4, Eu +2, Yb +2, Tb +4" | Ce⁴⁺ (f⁰), Eu²⁺ (f⁷), Yb²⁺ (f¹⁴), Tb⁴⁺ (f⁷) |
| 31 | Contraction cause and effects | "Poor f shield → small ions → Zr = Hf" | Poor 4f shielding → radii shrink → Zr and Hf twins |
| 32 | Lanthanoids vs actinoids | "Lan = Lazy (+3 mostly); Act = Active (many states)" | Lanthanoids — mostly +3, non-radioactive (except Pm); Actinoids — +3 to +7, radioactive |
| 33 | Chlorides precipitated in CoCl₃·nNH₃ | "6-5-4-3 NH₃ gives 3-2-1-0 AgCl" | Fewer NH₃, more Cl⁻ pulled into the sphere |
| 34 | Denticity | "Uni 1, Di 2, Hexa 6 (EDTA)" | NH₃ — 1; en, ox — 2; EDTA⁴⁻ — 6 |
| 35 | Order of naming | "Ligands (A–Z), Metal, (Roman), then Anion" | Ligand names alphabetical; metal; oxidation state; counter-ion |
| 36 | Hybridisation and shape | "sp³ = Tetra, dsp² = Square, d²sp³ / sp³d² = Octa" | sp³ — tetrahedral; dsp² — square planar; d²sp³ (inner, low spin), sp³d² (outer, high spin) |
| 37 | Spectrochemical series start and end | "I Brought SCN, Cl, and F; OH, Oxalate, Water; NH₃, en, CN, CO" | I⁻, Br⁻, SCN⁻, Cl⁻, F⁻, OH⁻, ox, H₂O, NH₃, en, CN⁻, CO |
| 38 | Types of isomerism | "Structural: ILCH; Stereo: GO" | I — Ionisation, L — Linkage, C — Coordination, H — Hydrate; G — Geometrical, O — Optical |
| 39 | Metals in biomolecules | "Mg-Chlorophyll, Fe-Haem, Co-B₁₂, Zn-Enzymes" | Mg — chlorophyll; Fe — haemoglobin; Co — vitamin B₁₂; Zn — carbonic anhydrase |
| 40 | Reactivity of R–X | "I is Interesting (weakest bond): RI > RBr > RCl > RF" | I — weakest bond (234 kJ), most reactive; F — strongest bond (452 kJ), least reactive |
| 41 | SN1 vs SN2 | "SN1: 1 step slow, 3° racemises; SN2: 2 together, 1° inverts" | SN1 — carbocation, 3°, racemic, polar protic; SN2 — backside, 1°, inversion, polar aprotic |
| 42 | Chirality test | "4 Different = Chiral" | Four different groups on one carbon |
| 43 | Halogen compounds, one harm each | "DCM-Eyes, Chloroform-Phosgene, CCl₄-Liver, Freon-Ozone, DDT-Fat" | CH₂Cl₂ — eye and nerve damage; CHCl₃ — phosgene; CCl₄ — liver; CFC — ozone hole; DDT — accumulates in fat |
| 44 | Grignard products | "Formal = 1°, Alde = 2°, Ketone = 3°" | HCHO → 1° alcohol; RCHO → 2°; R₂C=O → 3° |
| 45 | Phenol named reactions | "KRC: Kolbe (CO₂), Reimer (CHCl₃), Cumene (route)" | Kolbe — salicylic acid; Reimer–Tiemann — salicylaldehyde; Cumene — phenol + acetone |
| 46 | Dehydration steps | "P-L-L: Protonate, Leave, Lose H⁺" | P — protonation of OH; L — loss of water (carbocation); L — loss of proton gives alkene |
| 47 | Acidity ladder | "Acid > H₂CO₃ > Phenol > H₂O > Alcohol" | RCOOH > H₂CO₃ > C₆H₅OH > H₂O > ROH |
| 48 | Williamson choice | "Big alkoxide, Small halide" | Bulky group goes on the alkoxide; methyl or 1° goes on the halide |
| 49 | Name reactions for making carbonyls | "Rosenmund Reduces acid chloride; Stephen Stops at nitrile; Etard uses CrO₂Cl₂; Gattermann–Koch uses CO/HCl" | Rosenmund — RCOCl + H₂/Pd–BaSO₄; Stephen — RCN + SnCl₂/HCl; Etard — toluene + CrO₂Cl₂; Gattermann–Koch — benzene + CO + HCl |
| 50 | Reactivity order | "HCHO > RCHO > RCOR; Aromatic lags" | Formaldehyde fastest, ketones slowest |
| 51 | Iodoform test | "CH₃CO or CH₃CH(OH): Yellow ppt" | Positive: ethanal, ethanol, propanone, propan-2-ol, acetophenone |
| 52 | Acid strength with substituents | "EWG Elevates, EDG Eases down" | Electron-withdrawing group: stronger acid; Electron-donating group: weaker acid |
| 53 | Amine class | "Count the C's on N: 1-2-3" | One alkyl group on N — 1°; two — 2°; three — 3° |
| 54 | Carbon count in amine syntheses | "Hofmann Hurts a carbon (n−1); Reduction Retains (n)" | Hofmann — loses one C; Nitrile/amide reduction — keeps C (nitrile gives +1 C relative to RX) |
| 55 | Methylamine basicity in water | "2 > 1 > 3 > NH₃ > Aniline" (for methyl) | (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ > C₆H₅NH₂ |
| 56 | Hinsberg result | "1 Dissolves, 2 Doesn't, 3 Disappears" | 1° — soluble in alkali; 2° — insoluble; 3° — no reaction |
| 57 | Diazonium replacement | "CuCl, CuBr, CuCN: Sandmeyer; Cu powder: Gattermann; HBF₄: Balz; KI: no Cu; H₃PO₂: H" | Replacement of N₂⁺ by Cl, Br, CN, F, I, H, OH |
| 58 | Glucose evidence | "HI-HCN-Br-HNO₃-Ac: five clues" | HI → n-hexane (six C chain); HCN → cyanohydrin (C=O); Br₂ water → gluconic acid (CHO); HNO₃ → saccharic acid (–CH₂OH); Ac₂O → pentaacetate (five OH) |
| 59 | Levels of protein structure | "1 Sequence, 2 Shape, 3 Total fold, 4 Quartet" | Primary — order of amino acids; Secondary — helix or sheet; Tertiary — whole 3D fold; Quaternary — several chains together |
| 60 | Enzyme–substrate pairs | "Invert-Sucrose, Urease-Urea, Amylase-Starch, Pepsin-Protein" | Four standard pairs |
| 61 | Base pairing | "A–T (2 bonds), G–C (3 bonds)" | Adenine–Thymine 2 H-bonds; Guanine–Cytosine 3 H-bonds |

---

## Sources
- NCERT, *Chemistry — Textbook for Class XII, Part I and II*.
- Parent syllabus: `../KA_Class-12_Science-PCB.md`, §3.3 (Chemistry), Karnataka DPUE (II PUC) session 2026-27.
- Style: `NOTES_STYLE_GUIDE.md`.
