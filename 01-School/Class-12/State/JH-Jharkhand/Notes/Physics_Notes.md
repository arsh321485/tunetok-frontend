---
notes_for: school|JH|Class-12|Science-PCB
board: JAC
level: Class 12 (Senior Secondary / Board)
subject: Physics
textbook: Physics Part I and Part II — Textbook for Class XII (NCERT); JCERT Hindi edition
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-16
---

# Jharkhand Academic Council (JAC) Class 12 — Physics: Complete Study Notes
*Based on the syllabus in `../JH_Class-12_Science-PCB.md` §3.2 · Textbook: NCERT Physics Part I and II, Class XII (JCERT Hindi edition)*

## How to use these notes
Nine units follow the JAC table exactly; every listed sub-topic has its own `###` heading with Definition, Key facts, Rules/formulas, Worked example, Common errors and (where there is a list or ordering) a mnemonic block. Constants used: k = 9 × 10⁹ N m² C⁻², ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻², e = 1.6 × 10⁻¹⁹ C, μ₀ = 4π × 10⁻⁷ T m A⁻¹, c = 3 × 10⁸ m s⁻¹, h = 6.63 × 10⁻³⁴ J s, 1 u = 931.5 MeV/c². All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — whether JAC retains the *Communication Systems* unit and transistor content withdrawn by NCERT. Confirm against the JAC 2026-27 `Physics.pdf`. These notes cover only what the syllabus table lists.

---

## Unit I — Electrostatics
*Chapters: Electric Charges and Fields; Electrostatic Potential and Capacitance*

### 1.1 Conservation and quantisation of charge

**Definition.** **Electric charge** is the property of matter that causes it to experience a force in an electric field. **Conservation:** the net charge of an isolated system stays constant. **Quantisation:** any charge is an integral multiple of the elementary charge, q = ne.

**Key facts**
1. Two kinds of charge: positive and negative; like repel, unlike attract.
2. e = 1.6 × 10⁻¹⁹ C; SI unit coulomb (C). Charge is additive (scalar).
3. Charging by friction, conduction and induction; charge is only transferred (electrons), never created.
4. Quantisation is not noticeable at macroscopic scale (1 µC ≈ 6 × 10¹² electrons).

**Formulas.** q = ± ne (n integer). Charge is invariant with speed.

**Worked example.** How many electrons make up −2 µC? n = q/e = 2 × 10⁻⁶ / 1.6 × 10⁻¹⁹ = 1.25 × 10¹³.

**Common errors.** Saying a rubbed rod "creates" charge; thinking protons move in charging by friction (only electrons do); mass changes are negligible but non-zero.

### 1.2 Coulomb's law

**Definition.** **Coulomb's law:** the force between two stationary point charges is directly proportional to the product of charges and inversely proportional to the square of the distance between them, acting along the line joining them.

**Key facts**
1. Attractive for unlike, repulsive for like charges; obeys Newton's third law.
2. In a medium of relative permittivity ε_r the force reduces by factor ε_r.
3. Electric force is much stronger than gravitation (ratio ≈ 10³⁶ for two protons).

**Formula.** F = k q₁q₂ / r², with k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻². Vector form: F₁₂ = k q₁q₂ r̂₂₁ / r². In medium: F = q₁q₂ / (4πε₀ε_r r²).

**Worked example.** Two charges 2 µC and 3 µC are 30 cm apart in air. F = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶ / (0.3)² = 0.054 / 0.09 = 0.6 N (repulsive).

**Common errors.** Using cm instead of m; forgetting the force is a vector; using the law for extended bodies without treating them as points.

### 1.3 Superposition

**Definition.** **Principle of superposition:** the net force on a charge due to several charges is the vector sum of the forces due to each charge separately, unaffected by the others' presence.

**Key facts**
1. Applies to forces and fields alike (linearity).
2. Resolve into components along convenient axes.

**Formula.** F = F₁ + F₂ + … + Fₙ; for two forces at angle θ: F = √(F₁² + F₂² + 2F₁F₂ cosθ).

**Worked example.** Charges +q at three corners of a square of side a; force on a fourth +q at the remaining corner: two perpendicular forces kq²/a² give √2 kq²/a²; the diagonal charge gives kq²/(2a²) along the same line. Net = kq²/a² (√2 + ½).

**Common errors.** Adding magnitudes without direction; ignoring that the pairwise force is unchanged by third charges.

### 1.4 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge placed there (test charge → 0). **Field lines** are curves whose tangent gives the direction of E.

**Key facts**
1. SI unit N C⁻¹ = V m⁻¹.
2. Lines start on positive, end on negative charges; never cross; never form closed loops in electrostatics.
3. Closer lines mean stronger field; lines are normal to a conductor surface.
4. Point charge: E = kq/r² radially.

**Formulas.** E = F/q₀; E = kq/r²; F = qE; superposition E = ΣEᵢ.

**Worked example.** E at 0.5 m from 5 nC: E = 9×10⁹ × 5×10⁻⁹ / 0.25 = 180 N C⁻¹ (radially outward).

**Common errors.** Drawing crossing lines; assuming a charge's own field acts on itself; thinking the lines are paths of a released charge in a curved field.

### 1.5 Electric dipole and its field

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. Dipole moment **p** = q × 2a, directed from −q to +q.

**Key facts**
1. Unit C m. Net charge zero.
2. Field falls as 1/r³ (faster than 1/r² of a point charge).
3. On the axis the field is twice that on the equator at the same distance (r ≫ a).

**Formulas**
- Axial: E = 2kp / r³ (along p).
- Equatorial: E = kp / r³ (opposite to p).

**Worked example.** p = 4 × 10⁻⁹ C m; axial point 0.2 m away: E = 2 × 9×10⁹ × 4×10⁻⁹ / 0.008 = 72 / 0.008 = 9000 N C⁻¹.

**Common errors.** Reversing axial/equatorial formulas; using direction of p from + to −; applying approximations for r comparable to a.

### 1.6 Torque on a dipole in a uniform field

**Definition.** In a uniform field a dipole experiences zero net force but a **torque** τ = p × E tending to align p with E.

**Key facts**
1. Maximum torque at θ = 90°, zero at 0° (stable equilibrium) and 180° (unstable).
2. In a non-uniform field there is also a net force.

**Formula.** τ = pE sinθ; potential energy U = −pE cosθ.

**Worked example.** p = 3 × 10⁻²⁹ C m in E = 10⁵ N C⁻¹ at 30°: τ = 3×10⁻²⁹ × 10⁵ × 0.5 = 1.5 × 10⁻²⁴ N m.

**Common errors.** Saying net force is zero means no motion (rotation still occurs); confusing stable with unstable equilibrium.

### 1.7 Electric flux

**Definition.** **Electric flux** through a surface is the surface integral of E·dA, a measure of the number of field lines crossing it.

**Key facts**
1. Scalar; SI unit N m² C⁻¹ (V m).
2. Outward normal convention for closed surfaces; flux out is positive.
3. Maximum when E ∥ area vector, zero when E lies in the surface plane.

**Formula.** Φ = E·A = EA cosθ (uniform field, plane surface).

**Worked example.** E = 500 N C⁻¹, plane of area 0.2 m², normal at 60° to E: Φ = 500 × 0.2 × 0.5 = 50 N m² C⁻¹.

**Common errors.** Using θ between E and the surface instead of the normal; forgetting sign for inward flux.

### 1.8 Gauss's theorem and applications

**Definition.** **Gauss's theorem:** the total electric flux through any closed surface equals 1/ε₀ times the net charge enclosed.

**Key facts**
1. Φ = q_enclosed/ε₀; independent of surface shape and outside charges.
2. Useful where symmetry exists (choose a Gaussian surface with constant E).
3. Results (the JAC list: infinite line, plane sheet, spherical shell):
 - Infinite line charge (λ per length): E = λ / (2πε₀ r).
 - Infinite plane sheet (σ): E = σ / (2ε₀), independent of distance.
 - Two parallel sheets (equal and opposite): E = σ/ε₀ between, zero outside.
 - Thin spherical shell (radius R): E = 0 inside; E = kq/r² outside (r ≥ R); surface value kq/R².

**Formula.** ∮E·dA = q_in / ε₀.

**Worked example.** Line charge λ = 2 × 10⁻⁷ C m⁻¹, r = 0.4 m: E = λ/(2πε₀r) = 2kλ/r = 2 × 9×10⁹ × 2×10⁻⁷ / 0.4 = 9000 N C⁻¹.

**Common errors.** Applying Gauss's law to get E without symmetry; thinking flux depends on charges outside; claiming field inside a charged shell equals its surface value.

> **🧠 Mnemonic — Gauss results (field dependence on distance)**
> **"Line 1/r, Sheet constant, Shell 1/r², inside nothing"**
> L — Line charge: E ∝ 1/r
> S — Sheet: E constant
> S — Shell: E ∝ 1/r² outside, 0 inside
> *Why it sticks:* the more spread-out the source (point → line → plane), the slower the field dies away.

---

**Chapter 2 of Unit I — Electrostatic Potential and Capacitance**

### 1.9 Electric potential and potential difference

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point without acceleration. **Potential difference** V_B − V_A is the work per unit charge to move it from A to B.

**Key facts**
1. SI unit volt = J C⁻¹; scalar.
2. E = −dV/dr: the field points toward decreasing potential.
3. Work in electrostatic field is path-independent (conservative).
4. 1 eV = 1.6 × 10⁻¹⁹ J.

**Formula.** V = W/q; W = q(V_B − V_A).

**Worked example.** A 2 µC charge moved between points with ΔV = 50 V: W = 2×10⁻⁶ × 50 = 10⁻⁴ J.

**Common errors.** Treating potential as a vector; taking potential zero at the charge rather than infinity; mixing eV and J.

### 1.10 Potential due to a point charge and a dipole

**Definition.** The potential of a point charge q at distance r is V = kq/r. A dipole's potential (at r ≫ a) at angle θ from p is V = kp cosθ / r².

**Key facts**
1. Point charge: V ∝ 1/r, sign follows q.
2. Dipole: axial V = kp/r²; equatorial V = 0 (plane perpendicular bisector).
3. System of charges: V = Σ kqᵢ/rᵢ (algebraic sum).

**Formulas.** V = kq/r; V_dipole = kp cosθ / r².

**Worked example.** Charges +4 µC and −4 µC at 0.3 m from a point equidistant: V = 0. For a point 0.2 m from +4 µC and 0.4 m from −4 µC: V = 9×10⁹ × 4×10⁻⁶ (1/0.2 − 1/0.4) = 36000 × 2.5 = 9 × 10⁴ V.

**Common errors.** Adding potentials vectorially; assuming V = 0 implies E = 0 on the dipole equator (E ≠ 0 there).

### 1.11 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which every point has the same potential.

**Key facts**
1. E is always perpendicular to an equipotential surface.
2. No work is done moving a charge along it.
3. Point charge: concentric spheres; uniform field: parallel planes.
4. Two equipotentials never intersect; closer spacing means stronger field.

**Formula.** E = −ΔV/Δr (perpendicular to surface).

**Worked example.** Equipotentials 10 V and 20 V are 5 cm apart in a uniform field: E = 10 / 0.05 = 200 V m⁻¹ toward the 10 V surface.

**Common errors.** Thinking field is parallel to the surface; expecting different equipotentials to meet.

### 1.12 Potential energy of a system of charges (and a dipole in a field)

**Definition.** The **electrostatic potential energy** of a system is the work done in assembling the charges from infinity to their positions.

**Key facts**
1. Two charges: U = kq₁q₂/r (negative for unlike charges).
2. Three or more: sum over all pairs.
3. Dipole in field: U = −p·E.

**Formula.** U = k Σ qᵢqⱼ / rᵢⱼ (pairs); U = qV for a charge in potential V.

**Worked example.** Three charges +q at the corners of an equilateral triangle of side a: U = 3kq²/a. For q = 1 µC, a = 0.1 m: U = 3 × 9×10⁹ × 10⁻¹² / 0.1 = 0.27 J.

**Common errors.** Counting each pair twice; omitting signs of charges.

### 1.13 Conductors and insulators

**Definition.** **Conductors** have free charges that move under a field; **insulators** (dielectrics) have almost none.

**Key facts**
1. Inside a conductor in electrostatics E = 0.
2. Excess charge resides only on the outer surface.
3. Surface field is normal to the surface: E = σ/ε₀ just outside.
4. Potential is constant throughout, so the conductor is an equipotential body.
5. Electrostatic shielding: a cavity is field-free.

**Formula.** E_surface = σ / ε₀ (conductor, in vacuum).

**Worked example.** σ = 8.85 × 10⁻⁸ C m⁻² on a conductor: E = 8.85×10⁻⁸ / 8.85×10⁻¹² = 10⁴ N C⁻¹.

**Common errors.** Putting charge inside the conductor; using σ/2ε₀ for a conductor surface (that is for a thin sheet).

### 1.14 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator that develops induced dipole moment in an electric field. **Polarisation** P is the dipole moment per unit volume.

**Key facts**
1. Polar molecules (H₂O, HCl) have permanent dipoles that align; non-polar molecules (N₂, CH₄) acquire induced dipoles.
2. Induced surface charges produce an opposing field, so net field decreases: E = E₀/K.
3. K (dielectric constant) = ε/ε₀ ≥ 1.

**Formula.** E = E₀/K; P = χ_e ε₀ E.

**Worked example.** E₀ = 6 × 10⁴ N C⁻¹ in vacuum; with mica K = 6: E = 10⁴ N C⁻¹.

**Common errors.** Saying a dielectric cancels the field fully (only partially); confusing it with a conductor (K = ∞).

### 1.15 Capacitors and capacitance

**Definition.** A **capacitor** is a pair of conductors separated by an insulator that stores charge/energy. **Capacitance** C = Q/V.

**Key facts**
1. SI unit farad (F) = C V⁻¹; practical: µF, nF, pF.
2. C depends on geometry and medium, not on Q or V.
3. Isolated sphere of radius R: C = 4πε₀R.

**Formula.** C = Q / V.

**Worked example.** A capacitor stores 12 µC at 4 V: C = 3 µF. Earth (R = 6.4 × 10⁶ m): C = 6.4×10⁶ / 9×10⁹ ≈ 711 µF.

**Common errors.** Saying C doubles when Q doubles; mixing up Q on one plate vs net charge (zero).

### 1.16 Parallel-plate capacitor with and without dielectric

**Definition.** Two parallel plates of area A separated by d.

**Key facts**
1. Vacuum: C₀ = ε₀A/d.
2. Full dielectric of constant K: C = Kε₀A/d.
3. Partial slab of thickness t: C = ε₀A / [d − t + t/K].
4. Conducting slab (K → ∞): C = ε₀A/(d − t).
5. Field between plates E = σ/ε₀ (vacuum); with dielectric E = σ/(Kε₀).

**Formula.** C = ε₀A/d; with dielectric C = Kε₀A/d.

**Worked example.** A = 0.01 m², d = 1 mm: C₀ = 8.85×10⁻¹² × 0.01 / 10⁻³ = 88.5 pF. With K = 5: 442.5 pF.

**Common errors.** Using d in cm; assuming the slab must fill the gap fully; forgetting battery-connected vs isolated behaviour (battery on: V constant, Q increases; isolated: Q constant, V falls by K).

### 1.17 Combinations of capacitors

**Definition.** Capacitors in series share the same charge; in parallel share the same potential difference.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + …; equivalent is less than the smallest.
2. Parallel: C = C₁ + C₂ + …; equivalent is the sum.
3. Series voltage divides inversely with C.

**Formula.** As above.

**Worked example.** 2 µF and 3 µF: series C = 6/5 = 1.2 µF; parallel C = 5 µF. Across 10 V in series, charge = 1.2 × 10 = 12 µC, V₁ = 12/2 = 6 V, V₂ = 4 V.

**Common errors.** Using resistor formulas the wrong way round (series capacitors add reciprocally).

> **🧠 Mnemonic — series/parallel rules (capacitors vs resistors)**
> **"Capacitors are Contrary"**
> R series — add directly; C series — add reciprocals
> R parallel — add reciprocals; C parallel — add directly
> *Why it sticks:* capacitors behave opposite to resistors in both arrangements.

### 1.18 Energy stored in a capacitor

**Definition.** The work done in charging a capacitor is stored as electrostatic energy in the field between the plates.

**Key facts**
1. U = ½ CV² = ½ QV = Q²/(2C).
2. Energy density u = ½ ε₀E² (vacuum), ½ Kε₀E² in a dielectric.
3. Two capacitors joined (charge sharing): common V = (C₁V₁ + C₂V₂)/(C₁ + C₂); energy is lost as heat/radiation.

**Formula.** U = ½ CV².

**Worked example.** C = 20 µF at 100 V: U = ½ × 20×10⁻⁶ × 10⁴ = 0.1 J.

**Common errors.** Using U = QV (missing ½); expecting energy conserved on connecting charged capacitors.

---

## Unit II — Current Electricity
*Chapter: Current Electricity*

### 2.1 Current, drift velocity, mobility

**Definition.** **Electric current** is the rate of flow of charge, I = dq/dt. **Drift velocity** v_d is the average velocity acquired by free electrons under an applied field. **Mobility** µ is drift velocity per unit field.

**Key facts**
1. SI unit of current: ampere (A); scalar although it has a direction (conventional: positive charge flow).
2. Electrons drift opposite to the field; v_d is of order 10⁻⁴ m s⁻¹.
3. Relaxation time τ is the mean time between collisions.

**Formulas**
- I = n e A v_d (n = free electron density, A = cross-section).
- v_d = (eE/m) τ.
- µ = v_d/E = eτ/m (unit m² V⁻¹ s⁻¹).
- Current density J = I/A = n e v_d.

**Worked example.** Copper wire, A = 1 mm² = 10⁻⁶ m², I = 2 A, n = 8.5 × 10²⁸ m⁻³: v_d = 2 / (8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 2 / 1.36×10⁴ ≈ 1.5 × 10⁻⁴ m s⁻¹.

**Common errors.** Believing electrons travel the wire length in a fraction of a second (signal speed ≠ drift speed); wrong direction of conventional current.

### 2.2 Ohm's law

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is proportional to the potential difference across it, V = IR.

**Key facts**
1. R is resistance, unit ohm (Ω).
2. Microscopic form: J = σE.
3. Not a universal law; obeyed by metals, not by diodes, thermistors, electrolytes in some cases.

**Formulas.** V = IR; R = ρ l/A.

**Worked example.** A 12 V source drives 0.4 A through a resistor: R = 30 Ω; power = VI = 4.8 W.

**Common errors.** Applying V = IR as a definition valid for non-ohmic devices (it defines R only); ignoring temperature changes.

### 2.3 V–I characteristics (linear and non-linear)

**Definition.** The **V–I characteristic** is the graph of current versus voltage for a conductor/device.

**Key facts**
1. Ohmic: straight line through the origin; slope 1/R.
2. Non-ohmic: curved (filament lamp, diode, thermistor), or not symmetrical.
3. Incremental (dynamic) resistance = dV/dI.

**Formula.** R = V/I (static); r = dV/dI (dynamic).

**Worked example.** From a straight-line graph through (4 V, 2 A): R = 2 Ω. For a diode at 0.7 V, I changing 5 mA per 0.02 V: r = 4 Ω.

**Common errors.** Reading resistance as slope of an I–V graph (it is its reciprocal); assuming all curved graphs break the law physically in the same way.

### 2.4 Resistivity and conductivity and their temperature dependence

**Definition.** **Resistivity** ρ is the resistance of a unit cube of the material: R = ρl/A. **Conductivity** σ = 1/ρ.

**Key facts**
1. ρ unit Ω m; σ unit S m⁻¹ (Ω⁻¹ m⁻¹). ρ = m/(ne²τ).
2. Metals: ρ increases with temperature (ρ_T = ρ₀[1 + α(T − T₀)]), α positive.
3. Semiconductors and insulators: ρ decreases with temperature (α negative).
4. Alloys (manganin, constantan, nichrome): high ρ, tiny α; used in standard resistors and heating elements.
5. Stretching a wire to n times length at constant volume: R → n²R.

**Formulas.** R = ρ l/A; ρ = 1/σ; R_T = R₀[1 + α(T − T₀)].

**Worked example.** Wire of 10 Ω is stretched to double its length: R′ = 4 × 10 = 40 Ω. A 100 Ω filament with α = 4 × 10⁻³ K⁻¹ heated by 50 K: R = 100(1 + 0.2) = 120 Ω.

**Common errors.** Saying resistance depends on voltage; using ρ ∝ 1/A (it is R); forgetting volume constancy in stretching.

### 2.5 Internal resistance and emf

**Definition.** **EMF** ε is the work done per unit charge by the source in taking the charge round the complete circuit (potential difference when no current flows). **Internal resistance** r is the resistance of the cell's electrolyte/electrodes.

**Key facts**
1. Terminal voltage V = ε − Ir (discharge); V = ε + Ir (charging).
2. Open circuit: V = ε. Short circuit: I = ε/r.
3. Maximum power to the load when R = r.

**Formulas.** I = ε/(R + r); V = ε − Ir; r = R(ε/V − 1) = (ε − V)/I.

**Worked example.** ε = 1.5 V; with R = 2 Ω terminal voltage is 1.2 V. I = 0.6 A, r = (1.5 − 1.2)/0.6 = 0.5 Ω.

**Common errors.** Equating emf with terminal voltage when current flows; adding Ir with the wrong sign in charging.

### 2.6 Cells in series and parallel

**Definition.** Combination of cells to get higher emf (series) or lower effective internal resistance (parallel).

**Key facts**
1. n identical cells in series: ε_eq = nε, r_eq = nr.
2. n identical cells in parallel: ε_eq = ε, r_eq = r/n.
3. Series current I = nε/(R + nr); parallel I = ε/(R + r/n).
4. Mixed grouping gives maximum current when R = (internal resistance of group).

**Formula.** For unequal cells in parallel: ε_eq = (ε₁/r₁ + ε₂/r₂)/(1/r₁ + 1/r₂); r_eq = r₁r₂/(r₁ + r₂).

**Worked example.** Three cells (1.5 V, 0.5 Ω) in series across 4 Ω: I = 4.5/(4 + 1.5) = 0.82 A.

**Common errors.** Connecting cells in opposite polarity in series without subtracting emfs.

### 2.7 Kirchhoff's rules

**Definition.** **Junction rule (KCL):** the algebraic sum of currents at a junction is zero (charge conservation). **Loop rule (KVL):** the algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: crossing a resistor along current gives −IR; against current +IR; crossing a cell from − to + gives +ε.
2. Used for networks that cannot be reduced by series-parallel rules.

**Formulas.** ΣI_in = ΣI_out; Σε = Σ IR.

**Worked example.** Two loops with I₁ + I₂ = I₃. Loop: 10 − 2I₁ − 4I₃ = 0 and 6 − 3I₂ − 4I₃ = 0 gives (with I₃ = I₁ + I₂) 10 = 6I₁ + 4I₂ and 6 = 4I₁ + 7I₂. Solving: I₁ = 1.77 A, I₂ = −0.15 A (flows opposite to the assumed direction), I₃ = 1.62 A (approx).

**Common errors.** Inconsistent sign convention; omitting internal resistance; writing too few independent equations.

### 2.8 Wheatstone bridge

**Definition.** A **Wheatstone bridge** is a four-resistor network (P, Q, R, S) with a galvanometer across the diagonal; it is **balanced** when no current flows through the galvanometer.

**Key facts**
1. Balance condition P/Q = R/S.
2. Most sensitive when all four arms are of the same order.
3. Metre bridge applies the principle: unknown X = R(100 − l)/l.
4. Balance is independent of the cell emf.

**Formula.** P/Q = R/S.

**Worked example.** Metre bridge: R = 10 Ω in the left gap; null point at l = 40 cm. X = 10 × 60/40 = 15 Ω.

**Common errors.** Reading l from the wrong end; ignoring end corrections; swapping arms in the ratio.

> **🧠 Mnemonic — Wheatstone bridge balance**
> **"P Q R S: PQ over RS"** — read the ratio as "Pa/Qa = Ra/Sa"
> P — first arm, Q — second arm (same side)
> R, S — arms of the other branch
> *Why it sticks:* the top two arms form one fraction, the bottom two the other; equal fractions means balance.

---

## Unit III — Magnetic Effects of Current and Magnetism
*Chapters: Moving Charges and Magnetism; Magnetism and Matter*

### 3.1 Biot–Savart law

**Definition.** **Biot–Savart law:** the magnetic field dB at a point due to a current element Idl is proportional to I, dl and sinθ, and inversely proportional to the square of the distance r.

**Key facts**
1. Direction by the right-hand rule (cross product dl × r̂).
2. Field on axis of a circular loop: B = µ₀IR² / [2(R² + x²)^(3/2)]; at centre B = µ₀I/(2R) (for N turns multiply by N).
3. Long straight wire: B = µ₀I/(2πr).

**Formula.** dB = (µ₀/4π) I dl sinθ / r².

**Worked example.** Coil of 50 turns, R = 10 cm, I = 2 A: B = 50 × 4π×10⁻⁷ × 2 / (2 × 0.1) = 6.28 × 10⁻⁴ T.

**Common errors.** Using the formula at the wire itself (r = 0); forgetting N turns; wrong direction (use right-hand thumb rule).

### 3.2 Ampere's circuital law

**Definition.** **Ampere's circuital law:** the line integral of B around any closed path equals µ₀ times the total current enclosed.

**Key facts**
1. ∮B·dl = µ₀ I_enc.
2. Straight wire: B = µ₀I/(2πr). Solenoid: B = µ₀nI inside (n turns per metre), ≈ 0 outside. Toroid: B = µ₀NI/(2πr).
3. Valid for steady currents (Maxwell added displacement current).

**Formula.** ∮B·dl = µ₀I.

**Worked example.** Solenoid 500 turns, length 0.5 m, I = 3 A: n = 1000 m⁻¹, B = 4π×10⁻⁷ × 1000 × 3 = 3.77 × 10⁻³ T.

**Common errors.** Counting currents outside the loop; confusing n (per metre) with N (total).

### 3.3 Force on a moving charge and on a current-carrying conductor

**Definition.** The **Lorentz force** on a charge q moving with velocity v is F = q(E + v × B).

**Key facts**
1. Magnetic force is perpendicular to v and B, so it does no work and does not change speed.
2. Charge in perpendicular B: circular motion of radius r = mv/(qB), period T = 2πm/(qB) (independent of v).
3. Velocity at angle θ: helical path, pitch = v cosθ × T.
4. On a conductor: F = I (l × B) = BIl sinθ.
5. Direction by Fleming's left-hand rule.

**Formulas.** F = qvB sinθ; F = BIl sinθ.

**Worked example.** Proton (m = 1.67×10⁻²⁷ kg) enters B = 0.5 T perpendicular at 2 × 10⁶ m/s: r = 1.67×10⁻²⁷ × 2×10⁶ / (1.6×10⁻¹⁹ × 0.5) = 3.34×10⁻²¹/8×10⁻²⁰ = 0.042 m.

**Common errors.** Claiming a magnetic force changes kinetic energy; using right hand instead of left; ignoring negative charge reversing direction.

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **"FBI" — Force, B-field, I (current)**
> F — thumb: Force (motion)
> B — forefinger: magnetic field
> I — middle finger: current (conventional)
> *Why it sticks:* FBI starts from the thumb (F), then the fingers in order of field and current; left hand for motors.

### 3.4 Cyclotron

**Definition.** A **cyclotron** is a device that accelerates charged particles to high energies using a perpendicular magnetic field and an oscillating electric field across the gap between two D-shaped dees.

**Key facts**
1. Resonance: the oscillator frequency equals the cyclotron frequency ν = qB/(2πm), independent of speed and radius.
2. Final kinetic energy K = q²B²R²/(2m) for dee radius R.
3. Limited by relativistic mass increase; not for electrons.

**Formula.** ν = qB/(2πm).

**Worked example.** Deuteron (q = 1.6×10⁻¹⁹ C, m = 3.34×10⁻²⁷ kg) in B = 1.5 T: ν = 1.6×10⁻¹⁹ × 1.5 / (2π × 3.34×10⁻²⁷) = 2.4×10⁻¹⁹/2.1×10⁻²⁶ ≈ 1.14 × 10⁷ Hz.

**Common errors.** Believing the magnetic field accelerates the particle (electric field does); expecting frequency to rise as speed rises.

### 3.5 Force between parallel currents

**Definition.** Two long parallel wires carrying currents attract if currents are in the same direction and repel if opposite. This defines the **ampere**: 1 A is the current which, in two infinite parallel wires 1 m apart, produces 2 × 10⁻⁷ N m⁻¹ force.

**Key facts**
1. Force per unit length f = µ₀I₁I₂/(2πd).
2. Each wire's field at the other produces the force (Newton's third law holds).

**Formula.** F/l = µ₀I₁I₂/(2πd).

**Worked example.** I₁ = 10 A, I₂ = 5 A, d = 0.1 m: f = 2×10⁻⁷ × 50 / 0.1 = 10⁻⁴ N m⁻¹ (attractive if same direction).

**Common errors.** Reversing attract/repel (opposite to charge rule); forgetting the ampere definition is based on this force.

### 3.6 Torque on a current loop

**Definition.** A current loop with magnetic moment **m** = NIA (direction by right-hand rule) experiences torque in a uniform field.

**Key facts**
1. Net force zero; torque τ = m × B.
2. Maximum when plane is parallel to B (θ = 90° between m and B).
3. Potential energy U = −m·B.

**Formula.** τ = NIAB sinθ (θ = angle between m and B).

**Worked example.** N = 100, I = 2 A, A = 0.02 m², B = 0.3 T with plane parallel to B: τ = 100 × 2 × 0.02 × 0.3 = 1.2 N m.

**Common errors.** Taking θ as angle between the plane and the field in sinθ; applying to non-uniform field without force.

### 3.7 Moving-coil galvanometer and its conversion

**Definition.** A **moving-coil galvanometer** detects/measures small currents; the coil rotates in a radial magnetic field against a restoring spring torque.

**Key facts**
1. Balance: NIAB = kφ, so I = (k/NAB) φ; current sensitivity φ/I = NAB/k; voltage sensitivity = NAB/(kR).
2. Radial field (concave pole pieces, soft-iron core) makes scale linear.
3. Ammeter: low shunt S in parallel: S = I_gG/(I − I_g).
4. Voltmeter: high series resistance R_s = V/I_g − G.

**Formulas.** S = I_g G / (I − I_g); R_s = V/I_g − G.

**Worked example.** G = 50 Ω, I_g = 2 mA. For 0–5 A ammeter: S = 0.002 × 50/(5 − 0.002) = 0.02 Ω. For 0–10 V voltmeter: R_s = 10/0.002 − 50 = 4950 Ω.

**Common errors.** Placing shunt in series; saying increasing sensitivity by raising N always helps (resistance also rises).

### 3.8 Current loop as a magnetic dipole

**Definition.** A current loop behaves as a **magnetic dipole** of moment m = IA (NIA for N turns).

**Key facts**
1. Axial field at large x: B = µ₀ m / (2π x³), same form as an electric dipole's axial field.
2. Orbiting electron: m = eL/(2m_e) (L = angular momentum); Bohr magneton µ_B = eħ/(2m_e) = 9.27 × 10⁻²⁴ A m².
3. Gyromagnetic ratio e/(2m_e).

**Formula.** m = NIA; B_axial = µ₀m/(2πx³).

**Worked example.** Hydrogen atom electron, orbital radius 0.53 Å, speed 2.2 × 10⁶ m/s: I = ev/(2πr), m = IA = evr/2 = 1.6×10⁻¹⁹ × 2.2×10⁶ × 0.53×10⁻¹⁰ / 2 = 9.3 × 10⁻²⁴ A m².

**Common errors.** Direction of m opposite to the right-hand rule; omitting turn number N.

### 3.9 Bar magnet as an equivalent solenoid

**Definition.** A short bar magnet has the same field pattern as a finite solenoid carrying current; their dipole moments are equated, m = NIA.

**Key facts**
1. Axial field B = µ₀ 2m / (4π r³); equatorial B = µ₀ m / (4π r³).
2. Field lines are closed loops; no magnetic monopoles; Gauss's law for magnetism ∮B·dA = 0.
3. In a uniform field τ = m × B, U = −m·B.
4. Cutting a bar magnet in two gives two magnets, not isolated poles.

**Formula.** B_axial = (µ₀/4π)(2m/r³); B_eq = (µ₀/4π)(m/r³).

**Worked example.** m = 1.5 A m² at 0.2 m on axis: B = 10⁻⁷ × 3 / 0.008 = 3.75 × 10⁻⁵ T.

**Common errors.** Quoting axial and equatorial values the wrong way; claiming isolated N poles exist.

### 3.10 Magnetisation and magnetic intensity

**Definition.** **Magnetisation** M is the net magnetic moment per unit volume. **Magnetic intensity** H is B/µ₀ − M, the part of the field due to external (free) currents.

**Key facts**
1. B = µ₀(H + M).
2. Magnetic susceptibility χ = M/H; relative permeability µ_r = 1 + χ; µ = µ₀µ_r.
3. Units of M and H: A m⁻¹.

**Formulas.** B = µ₀(H + M); M = χH.

**Worked example.** A material with χ = 5 × 10³ in H = 0.1 A m⁻¹ (ferromagnet region): M = 500 A m⁻¹; B = µ₀(0.1 + 500) ≈ 6.28 × 10⁻⁴ T.

**Common errors.** Mixing B and H as the same; sign of χ for diamagnets (negative).

### 3.11 Para-, dia- and ferromagnetism

**Definition.** Materials classified by their response to an external field.

**Key facts**
1. **Diamagnetic** (Bi, Cu, Au, water): χ small, negative; weakly repelled; µ_r slightly < 1; independent of temperature.
2. **Paramagnetic** (Al, Na, Ca, Pt, O₂): χ small, positive; weakly attracted; χ = C/T (Curie's law).
3. **Ferromagnetic** (Fe, Co, Ni, Gd): χ large positive; strongly attracted; domains; above Curie temperature become paramagnetic; show hysteresis.
4. Soft iron: low retentivity and coercivity (electromagnets, transformer cores); steel: high retentivity and coercivity (permanent magnets).

**Formula.** Curie's law χ = C/T.

**Worked example.** A paramagnet has χ = 1.2 × 10⁻⁵ at 300 K; at 200 K: χ = 1.2×10⁻⁵ × 300/200 = 1.8 × 10⁻⁵.

**Common errors.** Saying diamagnetism occurs only in some materials (all show it, masked otherwise); giving Curie's law for ferromagnets below T_C.

> **🧠 Mnemonic — Magnetic classification**
> **"Dia Dislikes, Para Pleases, Ferro Fixates"**
> Dia — repelled, χ negative
> Para — attracted weakly, χ small positive
> Ferro — attracted strongly, domains/retention
> *Why it sticks:* the initial letters carry the behaviour in order of increasing attraction.

### 3.12 Magnetic field of the Earth

**Definition.** The Earth behaves like a magnetic dipole whose geomagnetic south pole lies near geographic north.

**Key facts**
1. Elements: declination (angle between magnetic and geographic meridians), dip or inclination (angle B makes with horizontal), horizontal component B_H.
2. B_H = B_E cos δ; V = B_E sin δ; tan δ = V/B_H.
3. At magnetic equator δ = 0; at poles δ = 90°.
4. Earth's field ≈ 3 × 10⁻⁵ T near surface at the equator.

**Formulas.** B_H = B cos δ; B_V = B sin δ; B = √(B_H² + B_V²).

**Worked example.** B_H = 0.3 G, δ = 60°: B_V = B_H tan δ = 0.3 × 1.73 = 0.52 G; B = 0.3 / 0.5 = 0.6 G.

**Common errors.** Calling the pole near geographic north the "north pole" of the Earth magnet (it is a south pole); mixing gauss and tesla (1 G = 10⁻⁴ T).

---

## Unit IV — Electromagnetic Induction and Alternating Currents
*Chapters: Electromagnetic Induction; Alternating Current*

### 4.1 Faraday's laws

**Definition.** **Faraday's laws:** (1) an emf is induced whenever the magnetic flux linked with a circuit changes; (2) the magnitude of the induced emf equals the rate of change of flux linkage.

**Key facts**
1. Magnetic flux Φ = BA cosθ; SI unit weber (Wb) = T m².
2. Flux can change through B, A or θ.
3. Motional emf in a rod of length l moving at v perpendicular to B: ε = Blv.
4. Induced charge Q = ΔΦ/R (independent of time taken).

**Formula.** ε = −N dΦ/dt.

**Worked example.** A coil of 200 turns; flux falls from 0.05 Wb to 0.01 Wb in 0.1 s: |ε| = 200 × 0.04 / 0.1 = 80 V.

**Common errors.** Forgetting N; thinking a steady flux induces emf (only change does); using Q = ΔΦ/Δt.

### 4.2 Lenz's law

**Definition.** **Lenz's law:** the direction of the induced emf/current is such that it opposes the change in flux that produced it.

**Key facts**
1. Consequence of conservation of energy (the minus sign in Faraday's law).
2. Approaching magnet face: the coil face becomes the same pole (repels); receding: opposite pole.
3. Mechanical work done against the opposition appears as electrical energy.

**Formula.** ε = −N dΦ/dt.

**Worked example.** A north pole moves toward a coil: induced current makes the near face north (anticlockwise as seen from the magnet), opposing the approach.

**Common errors.** Saying the induced field opposes the external field itself (it opposes the *change*); failing to see that energy is conserved.

### 4.3 Eddy currents

**Definition.** **Eddy currents** are circulating induced currents set up in bulk conductors when the flux through them changes.

**Key facts**
1. Heating effect: induction furnace, induction cooker.
2. Damping: electromagnetic damping in galvanometers, magnetic braking in trains.
3. Unwanted in transformer/motor cores; reduced by laminating the core.
4. Energy meters use them for braking the disc.

**Formula.** Power lost ∝ ε²/R; laminations raise R.

**Worked example.** Cutting a solid core into n insulated laminations reduces the eddy emf per section and hence heat; the loss per section falls as the square of the lamination thickness (qualitative), so thin laminations cut heating sharply.

**Common errors.** Believing eddy currents are always harmful; ignoring that lamination is *insulated*.

### 4.4 Self and mutual inductance

**Definition.** **Self-inductance** L is the ratio of flux linkage to current in the coil itself (NΦ = LI); emf ε = −L dI/dt. **Mutual inductance** M relates flux linkage in one coil to current in another (Φ₂ = MI₁).

**Key facts**
1. SI unit henry (H) = Wb A⁻¹ = V s A⁻¹.
2. Solenoid: L = µ₀n²Al (n turns/m, length l); with core µ_r multiplies.
3. Energy in an inductor U = ½ LI².
4. Two coaxial solenoids: M = µ₀n₁n₂πr₁²l.
5. Inductance is inertia against current change.

**Formulas.** ε = −L dI/dt; ε₂ = −M dI₁/dt; U = ½LI².

**Worked example.** Solenoid: 1000 turns, l = 0.5 m, A = 4 × 10⁻⁴ m². n = 2000 m⁻¹; L = 4π×10⁻⁷ × 4×10⁶ × 4×10⁻⁴ × 0.5 = 1.0 × 10⁻³ H (≈ 1 mH). Current changing 5 A/s gives ε = 5 mV.

**Common errors.** Using total turns instead of turns per metre; saying L depends on current.

### 4.5 Peak and rms values

**Definition.** An **alternating current** varies sinusoidally: I = I₀ sin ωt. The **rms value** is the steady DC value giving the same heat in a resistor.

**Key facts**
1. I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2.
2. Mean (average) over a full cycle = 0; over a half cycle = 2I₀/π = 0.637 I₀.
3. Household 220 V rms means peak ≈ 311 V; f = 50 Hz in India.
4. ω = 2πf.

**Formula.** I_rms = I₀/√2.

**Worked example.** V_rms = 220 V: V₀ = 220 × 1.414 = 311 V. Across 110 Ω: I_rms = 2 A, power = 440 W.

**Common errors.** Quoting peak values as meter readings (meters read rms); saying average of AC over a cycle is rms.

### 4.6 Reactance and impedance

**Definition.** **Reactance** is the opposition of an inductor (X_L = ωL) or capacitor (X_C = 1/ωC) to AC. **Impedance** Z is the combined opposition of R, X_L and X_C.

**Key facts**
1. Resistor: V in phase with I. Inductor: V leads I by π/2. Capacitor: I leads V by π/2.
2. X_L rises with frequency (zero for DC); X_C falls with frequency (infinite for DC).
3. Units: ohm.

**Formulas.** X_L = ωL = 2πfL; X_C = 1/(ωC); Z = √(R² + (X_L − X_C)²).

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω. C = 100 µF: X_C = 1/(314 × 10⁻⁴) = 31.8 Ω.

**Common errors.** Mixing leading/lagging; treating a capacitor as a conductor of DC.

> **🧠 Mnemonic — phase relationships in AC**
> **CIVIL**
> C — Capacitor (first letter)
> I V — in "C-I-V", I (current) comes before V (voltage): current leads
> V I — in "V-I-L", V (voltage) comes before I (current): voltage leads
> L — Inductor (last letter)
> *Why it sticks:* read CIVIL as "C: I then V" and "L: V then I"; each lag/lead is a quarter cycle (90 degrees).

### 4.7 LCR series circuit and resonance

**Definition.** In a series LCR circuit, **resonance** occurs when X_L = X_C so impedance is minimum (Z = R) and current maximum.

**Key facts**
1. Resonant angular frequency ω₀ = 1/√(LC); f₀ = 1/(2π√(LC)).
2. Phase angle: tan φ = (X_L − X_C)/R; above resonance circuit is inductive, below it capacitive.
3. Quality factor Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).
4. Bandwidth 2Δω = R/L; higher Q means sharper resonance.

**Formulas.** I₀ = V₀/Z; ω₀ = 1/√(LC); Q = ω₀L/R.

**Worked example.** R = 10 Ω, L = 0.1 H, C = 10 µF: ω₀ = 1/√(0.1 × 10⁻⁵) = 1/√(10⁻⁶) = 1000 rad s⁻¹; Q = 1000 × 0.1/10 = 10.

**Common errors.** Saying current peaks at resonance because Z is maximum; mislabelling the circuit nature below f₀.

### 4.8 Power in AC circuits and power factor

**Definition.** The average power over a cycle is P = V_rms I_rms cosφ; cosφ is the **power factor**.

**Key facts**
1. cosφ = R/Z. Pure R: 1; pure L or C: 0 (wattless current).
2. Resonance: cosφ = 1.
3. Wattless component I sinφ. Apparent power VI (VA); true power VI cosφ.
4. Low power factor wastes energy in transmission lines.

**Formula.** P = V_rms I_rms cosφ.

**Worked example.** R = 3 Ω, X_L = 4 Ω, V_rms = 100 V: Z = 5 Ω; I = 20 A; cosφ = 0.6; P = 100 × 20 × 0.6 = 1200 W (= I²R = 400 × 3).

**Common errors.** Using peak values in P; assuming P = VI for every circuit.

### 4.9 AC generator

**Definition.** An **AC generator (alternator)** converts mechanical energy into electrical energy by rotating a coil in a magnetic field (electromagnetic induction).

**Key facts**
1. Parts: armature coil, field magnet, slip rings, brushes.
2. Instantaneous emf ε = NBAω sin ωt; ε₀ = NBAω.
3. Frequency equals revolutions per second.
4. Emf is maximum when the coil plane is parallel to B (flux zero, rate of change greatest).

**Formula.** ε = NBAω sin ωt.

**Worked example.** N = 100, A = 0.05 m², B = 0.2 T, 50 rev/s: ω = 314 rad/s; ε₀ = 100 × 0.2 × 0.05 × 314 = 314 V; ε_rms = 222 V.

**Common errors.** Confusing slip rings (AC) with split-ring commutator (DC); saying emf is maximum when flux is maximum.

### 4.10 Transformer

**Definition.** A **transformer** changes the AC voltage using mutual induction between primary and secondary coils wound on a laminated soft-iron core.

**Key facts**
1. Ideal: V_s/V_p = N_s/N_p = I_p/I_s.
2. Step-up: N_s > N_p (current falls); step-down: N_s < N_p.
3. Efficiency η = P_out/P_in.
4. Losses: copper loss (I²R), iron loss (eddy, hysteresis), flux leakage, humming. Works only on AC.

**Formula.** V_s/V_p = N_s/N_p = I_p/I_s.

**Worked example.** 220 V → 11 V step-down with 1000 primary turns: N_s = 50. Output 11 V at 4 A → power 44 W; with 88% efficiency, input = 50 W, I_p = 50/220 = 0.23 A.

**Common errors.** Saying a transformer increases power; applying it to DC; confusing the current ratio.

---

## Unit V — Electromagnetic Waves
*Chapter: Electromagnetic Waves*

### 5.1 Displacement current

**Definition.** **Displacement current** is the current-like term I_d = ε₀ dΦ_E/dt produced by a changing electric flux; introduced by Maxwell to remove the inconsistency of Ampere's law in charging capacitors.

**Key facts**
1. Between capacitor plates there is no conduction current but I_d = I_c, ensuring continuity.
2. Modified Ampere–Maxwell law: ∮B·dl = µ₀(I_c + I_d).
3. A changing E produces B and a changing B produces E, so waves are possible.

**Formula.** I_d = ε₀ dΦ_E/dt.

**Worked example.** A capacitor is charged at 2 mA: displacement current between plates = 2 mA.

**Common errors.** Thinking it is a flow of real charge; assuming Ampere's law needs no modification.

### 5.2 Characteristics of electromagnetic waves (qualitative)

**Definition.** **Electromagnetic waves** are self-sustaining oscillations of electric and magnetic fields propagating through space.

**Key facts**
1. Speed in vacuum c = 1/√(µ₀ε₀) = 3 × 10⁸ m s⁻¹; in a medium v = 1/√(µε).
2. E and B oscillate in phase with E/B = c.
3. Carry energy and momentum; no medium needed.
4. Energy density shared equally between E and B fields.
5. Produced by accelerated charges.

**Formulas.** c = νλ; E₀/B₀ = c.

**Worked example.** A 100 MHz FM wave: λ = 3×10⁸/10⁸ = 3 m. E₀ = 6 V/m gives B₀ = 6/3×10⁸ = 2 × 10⁻⁸ T.

**Common errors.** Believing EM waves need a medium; saying E and B are 90° out of phase.

### 5.3 Transverse nature

**Definition.** EM waves are **transverse**: the E and B vectors are mutually perpendicular and perpendicular to the direction of propagation.

**Key facts**
1. Propagation direction along E × B.
2. Polarisation is possible only for transverse waves, and light can be polarised.
3. Sample: wave along +x has E along y and B along z.

**Formula.** Direction = E × B.

**Worked example.** If E points +y and B points +z, propagation is +y × +z = +x.

**Common errors.** Taking E and B parallel; assuming longitudinal waves could be polarised.

### 5.4 Electromagnetic spectrum and uses

**Definition.** The **electromagnetic spectrum** is the full range of EM radiation arranged by frequency/wavelength.

**Key facts** (increasing frequency)
1. Radio waves (> 0.1 m): broadcasting, communication.
2. Microwaves (0.1 m–1 mm): radar, ovens, satellite links.
3. Infrared (1 mm–700 nm): heat, remote controls, physiotherapy.
4. Visible (700–400 nm): vision.
5. Ultraviolet (400–1 nm): sterilisation, LASIK, vitamin D.
6. X-rays (1 nm–10⁻³ nm): medical imaging, crystallography.
7. Gamma rays (< 10⁻³ nm): cancer therapy, nuclear origin.

**Formula.** E = hν = hc/λ; all travel at c in vacuum.

**Worked example.** Energy of a 500 nm photon = 6.63×10⁻³⁴ × 3×10⁸ / 5×10⁻⁷ = 3.98 × 10⁻¹⁹ J ≈ 2.5 eV.

**Common errors.** Believing different regions have different speeds in vacuum; ordering microwaves and IR wrongly.

> **🧠 Mnemonic — EM spectrum order (low to high frequency)**
> **"Raj Made Itna Very Useful X-ray Gadget"** (Hindi-flavoured)
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-ray
> G — Gamma
> *Why it sticks:* a short sentence in spectrum order; reverse it for high to low.

---

## Unit VI — Optics
*Chapters: Ray Optics and Optical Instruments; Wave Optics*

### 6.1 Spherical mirrors and mirror formula

**Definition.** A **spherical mirror** is a reflecting surface that is part of a sphere: concave (reflecting inner surface) or convex (outer). The **mirror formula** relates object distance u, image distance v and focal length f.

**Key facts**
1. Focal length f = R/2 (paraxial rays); pole P, centre of curvature C, principal axis.
2. Cartesian sign convention: distances measured from the pole; the direction of incident light is positive. Concave mirror f is negative, convex f positive.
3. Magnification m = −v/u = h′/h.
4. Concave mirror image: real, inverted for u beyond f; virtual, erect, enlarged for u between P and F.

**Formula.** 1/v + 1/u = 1/f.

**Worked example.** Concave mirror R = 40 cm (f = −20 cm), object at u = −30 cm: 1/v = 1/f − 1/u = −1/20 + 1/30 = −1/60; v = −60 cm; m = −v/u = −(−60)/(−30) = −2 (real, inverted, twice the size).

**Common errors.** Ignoring signs; using f = R instead of R/2; applying mirror formula to lens problems.

### 6.2 Refraction

**Definition.** **Refraction** is the bending of a light ray as it passes from one medium to another because its speed changes. **Snell's law:** sin i / sin r = n₂₁ = v₁/v₂.

**Key facts**
1. Absolute refractive index n = c/v; n₂₁ = n₂/n₁.
2. Light bends toward the normal when entering a denser medium.
3. Frequency stays unchanged; wavelength and speed change.
4. Apparent depth = real depth / n; lateral shift through a slab: d = t sin(i − r)/cos r.

**Formula.** n₁ sin i = n₂ sin r.

**Worked example.** Light enters glass (n = 1.5) at i = 30°: sin r = sin 30°/1.5 = 0.333; r = 19.5°. A coin at 6 cm depth in water (n = 4/3) appears at 6/1.333 = 4.5 cm.

**Common errors.** Using angles with the surface instead of the normal; assuming frequency changes in a medium.

### 6.3 Total internal reflection and optical fibres

**Definition.** **Total internal reflection (TIR)** occurs when light going from a denser to a rarer medium is incident at an angle greater than the **critical angle** θ_c, with sin θ_c = 1/n (relative to vacuum).

**Key facts**
1. Conditions: ray goes from denser to rarer; angle of incidence > θ_c.
2. θ_c for water ≈ 49°, crown glass ≈ 42°, diamond ≈ 24.4° (hence its brilliance).
3. Applications: prisms in binoculars and periscopes, mirage, optical fibres, sparkling of diamond.
4. **Optical fibre:** core (higher n) surrounded by cladding (lower n); light travels by repeated TIR with negligible loss; used in communication and endoscopy.

**Formula.** sin θ_c = n_rarer / n_denser.

**Worked example.** Glass n = 1.5: sin θ_c = 1/1.5 = 0.667; θ_c = 41.8°. For a fibre core of n = 1.5 with cladding 1.4, sin θ_c = 1.4/1.5 = 0.933; θ_c = 69°.

**Common errors.** Claiming TIR occurs going rare to dense; forgetting both conditions are required.

### 6.4 Refraction at spherical surfaces

**Definition.** For a single spherical refracting surface of radius R separating media of indices n₁ and n₂:

**Formula.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. Light is incident from the n₁ side; signs by the Cartesian convention.
2. Reduces to apparent-depth for R → ∞.
3. Lens formulas are obtained by applying this twice.

**Worked example.** Glass sphere surface (n = 1.5) of R = +20 cm, object in air at u = −40 cm: 1.5/v = 1/(−40) + 0.5/20 = −0.025 + 0.025 = 0, so v = ∞ (parallel beam in glass).

**Common errors.** Placing n₁ and n₂ the wrong way round; sign of R for surfaces facing away from the incident light.

### 6.5 Lenses

**Definition.** A **lens** is a transparent medium bounded by two refracting surfaces, at least one curved. Convex lens: converging; concave lens: diverging (for lens denser than surroundings).

**Key facts**
1. Principal focus F, optical centre O, f positive for convex and negative for concave (Cartesian).
2. Convex lens with object beyond f: real inverted image; within f: virtual erect magnified.
3. Concave lens always gives virtual, erect, diminished image.
4. Magnification m = v/u.

**Formula.** m = v/u = h′/h.

**Worked example.** Convex lens f = +10 cm, object height 2 cm at u = −15 cm: v = 30 cm (from 1/v − 1/u = 1/f), m = 30/(−15) = −2, image 4 cm inverted.

**Common errors.** Using −v/u (mirror form) for lenses; forgetting sign of f for concave lens.

> **🧠 Mnemonic — Cartesian sign convention**
> **"Right is Right, Up is Up"**
> R — distances to the right of the pole/optical centre are positive
> U — heights above the principal axis are positive
> Light starts on the left (object on left, u negative)
> *Why it sticks:* it is just the x–y graph; the object on the left always gets a negative u.

### 6.6 Thin lens formula

**Definition.** For a thin lens in air with object distance u, image distance v and focal length f:

**Formula.** 1/v − 1/u = 1/f.

**Key facts**
1. Power P = 1/f; displacement method gives f = (D² − d²)/4D for two lens positions d apart and object-screen distance D.
2. Valid for paraxial rays and thin lens.
3. Minimum distance between real object and real image is 4f.

**Worked example.** Concave lens f = −20 cm with object at u = −40 cm: 1/v = 1/(−20) + 1/(−40) = −3/40; v = −13.3 cm (virtual); m = v/u = 0.33.

**Common errors.** Mixing the lens (1/v − 1/u) and mirror (1/v + 1/u) forms.

### 6.7 Lensmaker's formula

**Definition.** The **lensmaker's formula** gives focal length of a thin lens in terms of refractive index and radii of curvature.

**Key facts**
1. R₁ (first surface), R₂ (second surface) with sign convention.
2. In a medium: 1/f = (n_lens/n_medium − 1)(1/R₁ − 1/R₂); a convex glass lens in water has longer f.
3. For equiconvex lens R₁ = R, R₂ = −R: f = R/(n − 1).

**Formula.** 1/f = (n − 1)(1/R₁ − 1/R₂).

**Worked example.** Biconvex lens n = 1.5, R₁ = 20 cm, R₂ = −30 cm: 1/f = 0.5 (1/20 + 1/30) = 0.5 × 1/12 = 1/24; f = 24 cm.

**Common errors.** Not changing sign of R₂ for biconvex; omitting medium index.

### 6.8 Power and combination of lenses

**Definition.** **Power** P = 1/f (f in metres); unit dioptre (D). Convex positive, concave negative.

**Key facts**
1. Lenses in contact: P = P₁ + P₂ + …; 1/f = 1/f₁ + 1/f₂.
2. Combined magnification m = m₁ × m₂.
3. Separated by d: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).
4. Achromatic doublet: ω₁/f₁ + ω₂/f₂ = 0.

**Formula.** P = P₁ + P₂.

**Worked example.** +10 cm lens in contact with −25 cm lens: P = 10 − 4 = +6 D; f = 16.7 cm.

**Common errors.** Adding focal lengths directly; leaving f in cm when computing dioptres.

### 6.9 Prism

**Definition.** A **prism** is a transparent solid with two inclined refracting faces. Angle of deviation δ is the angle between the incident ray and the emergent ray.

**Key facts**
1. i + e = A + δ; r₁ + r₂ = A.
2. Minimum deviation: i = e, r₁ = r₂ = A/2; n = sin[(A + δ_m)/2] / sin(A/2).
3. Small-angle prism: δ = (n − 1)A.
4. Dispersion: n varies with wavelength (violet bends most, red least); angular dispersion = (n_v − n_r)A.
5. Rainbow: refraction + internal reflection + dispersion in raindrops.

**Formula.** n = sin[(A + δ_m)/2] / sin(A/2).

**Worked example.** Equilateral prism A = 60°, δ_m = 37°: n = sin 48.5°/sin 30° = 0.749/0.5 = 1.50. Thin prism A = 5°, n = 1.5: δ = 2.5°.

**Common errors.** Believing red bends most; using i = e outside minimum deviation.

> **🧠 Mnemonic — colour order (VIBGYOR) and deviation**
> **VIBGYOR**
> V — Violet (most deviated, shortest wavelength)
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red (least deviated, longest wavelength)
> *Why it sticks:* the standard acronym; reading it in reverse gives increasing wavelength from red.

### 6.10 Scattering of light

**Definition.** **Scattering** is the redirection of light by particles in the medium; for particles much smaller than the wavelength (**Rayleigh scattering**) intensity ∝ 1/λ⁴.

**Key facts**
1. Blue sky: short wavelengths are scattered more by air molecules.
2. Red Sun at sunrise/sunset: blue removed along the longer path, leaving red.
3. Clouds look white: large droplets scatter all colours (Mie scattering).
4. Danger signals are red because red is scattered least.

**Formula.** I_scattered ∝ 1/λ⁴.

**Worked example.** Ratio of scattering of violet (400 nm) to red (700 nm): (700/400)⁴ = 1.75⁴ ≈ 9.4.

**Common errors.** Calling the sky blue because of reflection of the sea; saying violet is not scattered more (it is, but sunlight has less violet and eyes are less sensitive to it).

### 6.11 Microscopes and telescopes

**Definition.** A **microscope** forms enlarged images of near tiny objects; a **telescope** gives angular magnification of distant objects.

**Key facts**
1. Simple microscope: m = 1 + D/f (image at near point D = 25 cm), D/f (at infinity).
2. Compound microscope: objective f_o (short), eyepiece f_e; m = (v_o/u_o)(1 + D/f_e) (near point); at normal adjustment m ≈ (L/f_o)(D/f_e), L = tube length.
3. Astronomical refracting telescope: normal adjustment m = f_o/f_e; tube length f_o + f_e.
4. Reflecting telescope (Cassegrain): mirror objective, free of chromatic aberration, larger aperture, brighter images.
5. Resolving power: microscope 2n sinθ/(1.22λ), telescope D/(1.22λ).

**Formulas.** m_microscope = (L/f_o)(D/f_e); m_telescope = f_o/f_e.

**Worked example.** Compound microscope: f_o = 1 cm, f_e = 5 cm, L = 20 cm: m = (20/1)(25/5) = 100. Telescope f_o = 100 cm, f_e = 5 cm: m = 20; length 105 cm.

**Common errors.** Mixing which lens has the long focal length (telescope objective long, microscope objective short); forgetting the telescope length.

### 6.12 Huygens' principle

**Definition.** **Huygens' principle:** every point on a wavefront is a source of secondary wavelets that spread with the speed of the wave; the new wavefront is the envelope (forward tangential surface) of these wavelets.

**Key facts**
1. Wavefront shapes: point source spherical, distant source plane, line source cylindrical.
2. Rays are perpendicular to wavefronts.
3. Derivation of reflection (i = r) and refraction (Snell's law; speeds v₁, v₂).
4. A wavefront is a surface of constant phase.

**Formula.** sin i / sin r = v₁/v₂.

**Worked example.** Light of speed 3 × 10⁸ m/s in air enters glass where speed is 2 × 10⁸: sin i / sin r = 1.5 (n of glass).

**Common errors.** Drawing a backward wavefront; assuming rays and wavefronts are parallel.

### 6.13 Interference and Young's double-slit experiment

**Definition.** **Interference** is the redistribution of energy when two coherent waves superpose, giving alternating maxima and minima. **Young's double-slit experiment (YDSE)** uses two coherent slits S₁, S₂ distance d apart, a screen at distance D.

**Key facts**
1. Coherent sources: constant phase difference, same frequency (obtained by splitting one source).
2. Constructive: path difference = nλ (phase 2nπ); destructive: (n + ½)λ.
3. Resultant intensity I = I₁ + I₂ + 2√(I₁I₂) cosφ; I_max = (√I₁ + √I₂)², I_min = (√I₁ − √I₂)².
4. For equal slits I = 4I₀ cos²(φ/2).
5. Path difference at position y: Δ = yd/D.
6. Interference redistributes energy; it does not violate conservation.

**Formula.** Δ = d sin θ ≈ yd/D. Bright fringes y_n = nλD/d.

**Worked example.** Intensity ratio 9 : 1 → amplitudes 3 : 1; I_max/I_min = (3 + 1)²/(3 − 1)² = 16/4 = 4.

**Common errors.** Using independent sources (e.g. two bulbs) for interference; mixing path difference conditions.

### 6.14 Fringe width

**Definition.** **Fringe width** β is the distance between two consecutive bright (or dark) fringes.

**Key facts**
1. β = λD/d; fringes are equally spaced.
2. Angular fringe width = λ/d.
3. In a medium of index n the wavelength becomes λ/n so β decreases to β/n.
4. A thin transparent sheet (thickness t, index n) over one slit shifts the pattern by (n − 1)tD/d.
5. White light gives a central white fringe with coloured edges.

**Formula.** β = λD/d.

**Worked example.** d = 0.2 mm, D = 1 m, λ = 600 nm: β = 6×10⁻⁷ × 1 / 2×10⁻⁴ = 3 × 10⁻³ m = 3 mm. In water (n = 4/3): β = 2.25 mm.

**Common errors.** Using cm/mm inconsistently; putting d in the numerator; saying fringes are unequal.

### 6.15 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of light around obstacles/apertures comparable with its wavelength. In single-slit (width a) diffraction a central bright maximum is flanked by weaker maxima and minima.

**Key facts**
1. Minima at a sinθ = nλ (n = ±1, ±2, …).
2. Central maximum extends from −λ/a to +λ/a (angular half-width λ/a); linear width 2λD/a.
3. Secondary maxima ~ a sinθ ≈ (n + ½)λ with rapidly decreasing intensity.
4. Fresnel distance a²/λ marks ray-optics validity.
5. Diffraction pattern widths differ from interference fringes: unequal width, central maximum widest and brightest.

**Formula.** a sinθ = nλ (minima).

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: width of central maximum = 2 × 5×10⁻⁷ × 1 / 2×10⁻⁴ = 5 × 10⁻³ m = 5 mm.

**Common errors.** Applying a sinθ = nλ to maxima; confusing slit width a with double-slit separation d.

### 6.16 Polarisation

**Definition.** **Polarisation** restricts the vibrations of light to one plane (plane-polarised light), demonstrating light's transverse nature.

**Key facts**
1. Ordinary light has vibrations in all directions in the plane perpendicular to propagation.
2. Methods: absorption (polaroid), reflection (Brewster), scattering, double refraction.
3. Unpolarised light through a polariser: intensity I₀/2.
4. Sound waves cannot be polarised.

**Formula.** Malus's law: I = I₀ cos²θ (θ = angle between polariser and analyser axes).

**Worked example.** Unpolarised light of I₀ passes two polaroids with axes at 60°: I = (I₀/2) cos²60° = I₀/8.

**Common errors.** Saying unpolarised light has no vibration; using I₀cos²θ on unpolarised light without halving.

### 6.17 Brewster's law

**Definition.** **Brewster's law:** when light is incident on a transparent surface at the **polarising angle** i_B, the reflected light is completely plane-polarised and the reflected and refracted rays are perpendicular.

**Key facts**
1. tan i_B = n.
2. i_B + r = 90°.
3. Reflected light is polarised perpendicular to the plane of incidence.
4. For glass (n = 1.5): i_B ≈ 56.3°; water (n = 1.33): i_B ≈ 53°.

**Formula.** n = tan i_B.

**Worked example.** n = √3: i_B = tan⁻¹(1.732) = 60°; refraction angle r = 30°.

**Common errors.** Assuming the refracted light is also fully polarised (it is only partially); taking critical angle for the polarising angle.

### 6.18 Polaroids

**Definition.** A **polaroid** is a sheet containing aligned long-chain molecules that absorb light vibrating parallel to them and transmit the perpendicular component.

**Key facts**
1. Polaroid acts as polariser and as analyser.
2. Crossed polaroids (axes at 90°) transmit no light.
3. Uses: sunglasses (reduce glare), LCD screens, 3-D cinema, photography filters, stress analysis.

**Formula.** I = I₀ cos²θ.

**Worked example.** Polarised light of 8 W m⁻² meets an analyser at 45°: I = 8 × 0.5 = 4 W m⁻².

**Common errors.** Believing polaroid sunglasses block all light; mixing the polariser's axis with the direction of absorbed vibration.

---

## Unit VII — Dual Nature of Radiation and Matter
*Chapter: Dual Nature of Radiation and Matter*

### 7.1 Photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficient frequency falls on it. Emitted electrons are **photoelectrons**.

**Key facts**
1. **Work function** φ₀ is the minimum energy needed to remove an electron from the metal (unit eV).
2. **Threshold frequency** ν₀ = φ₀/h; below it no emission, however intense.
3. **Stopping potential** V₀: the retarding potential that just stops the fastest electrons, eV₀ = K_max.
4. Photocurrent (saturation) ∝ intensity (at ν > ν₀); K_max depends on frequency, not intensity.
5. Emission is instantaneous (≈ 10⁻⁹ s).
6. Photon energy E = hν = hc/λ; E (eV) ≈ 1240 / λ (nm).

**Formula.** φ₀ = hν₀; eV₀ = K_max.

**Worked example.** Light of λ = 300 nm on a metal with φ₀ = 2.0 eV: photon energy = 1240/300 = 4.13 eV; K_max = 4.13 − 2.0 = 2.13 eV; V₀ = 2.13 V.

**Common errors.** Believing brighter light raises electron energy; confusing stopping potential with work function.

### 7.2 Hertz and Lenard observations

**Definition.** Experimental observations of Hertz (1887, sparks easier under ultraviolet) and Lenard/Hallwachs (emitted particles carry negative charge) that established the photoelectric effect.

**Key facts**
1. Hertz: ultraviolet light on the spark gap electrodes increased the sparking; Hallwachs and Lenard studied the effect in vacuum.
2. Lenard measured e/m of the emitted particles, showing they are electrons.
3. Observations contradicted wave theory: (a) a threshold frequency exists; (b) K_max independent of intensity; (c) no time lag.
4. Dependence: photocurrent ∝ intensity, V₀ ∝ frequency (linear), independent of intensity.

**Formula.** Graph of V₀ against ν: straight line, slope h/e, intercept at ν₀.

**Worked example.** A V₀–ν graph has slope 4.14 × 10⁻¹⁵ V s: h = slope × e = 4.14×10⁻¹⁵ × 1.6×10⁻¹⁹ = 6.62 × 10⁻³⁴ J s.

**Common errors.** Saying the wave theory accounts for threshold frequency; attributing the observations to Einstein alone.

### 7.3 Einstein's photoelectric equation

**Definition.** **Einstein's equation:** each photon gives all its energy hν to a single electron; part pays the work function and the rest becomes kinetic energy.

**Key facts**
1. Light consists of quanta (photons), energy hν, no rest mass, momentum p = h/λ.
2. K_max = hν − φ₀ = h(ν − ν₀).
3. Explains threshold, intensity independence, instantaneous emission.
4. Verified by Millikan; Einstein received the 1921 Nobel Prize.

**Formula.** hν = φ₀ + ½mv²_max; eV₀ = hν − φ₀.

**Worked example.** φ₀ = 4.5 eV is illuminated by λ = 200 nm (6.2 eV): K_max = 1.7 eV; v_max = √(2 × 1.7 × 1.6×10⁻¹⁹ / 9.1×10⁻³¹) = 7.7 × 10⁵ m s⁻¹.

**Common errors.** Using intensity in the equation; forgetting to convert eV to J.

### 7.4 Matter waves

**Definition.** **Matter waves** (de Broglie waves) are the wave associated with every moving particle, proposed by de Broglie (1924), supporting wave–particle duality.

**Key facts**
1. Radiation shows wave (interference, diffraction) and particle (photoelectric, Compton) behaviour; matter likewise.
2. Confirmed by Davisson–Germer electron diffraction (1927).
3. Wave nature is observable only for microscopic particles; negligible for macroscopic bodies.
4. Basis of the electron microscope.

**Formula.** λ = h/p.

**Worked example.** Wave nature of a 0.1 kg ball at 10 m/s: λ = 6.63×10⁻³⁴/1 = 6.63 × 10⁻³⁴ m, far too small to detect.

**Common errors.** Saying matter waves are electromagnetic; claiming they are detectable for cricket balls.

### 7.5 de Broglie relation

**Definition.** The **de Broglie relation** gives the wavelength of a particle of momentum p = mv: λ = h/(mv).

**Key facts**
1. For a charged particle accelerated from rest through V: λ = h/√(2mqV). For an electron λ = 1.227/√V nm (V in volts).
2. In terms of kinetic energy K: λ = h/√(2mK).
3. Photon: λ = h/p = hc/E.
4. λ is inversely proportional to momentum, so heavier or faster means smaller λ.

**Formula.** λ = h/p = h/√(2mqV).

**Worked example.** Electron at 100 V: λ = 1.227/√100 = 0.1227 nm. Check: h/√(2 × 9.1×10⁻³¹ × 1.6×10⁻¹⁹ × 100) = 6.63×10⁻³⁴/5.4×10⁻²⁴ = 1.23 × 10⁻¹⁰ m ✓.

**Common errors.** Using relativistic or wrong mass; leaving λ in metres vs nm; forgetting the square root of V.

> **🧠 Mnemonic — photoelectric effect laws**
> **"TIFF" — Threshold, Intensity, Frequency, Fast**
> T — Threshold frequency must be exceeded
> I — Intensity changes the *number* of electrons (current), not their energy
> F — Frequency sets K_max (K_max = hν − φ₀)
> F — Fast (instantaneous) emission, no time lag
> *Why it sticks:* four words give the four experimental observations that Einstein's equation explains.

---

## Unit VIII — Atoms and Nuclei
*Chapters: Atoms; Nuclei*

### 8.1 Alpha-particle scattering

**Definition.** The **Geiger–Marsden (Rutherford) alpha-scattering experiment** directed alpha particles at thin gold foil and observed their deflection.

**Key facts**
1. Most particles passed straight, a few deflected by large angles, about 1 in 8000 (≈ 1 in 10⁴) back-scattered by more than 90°.
2. Conclusion: an atom has a tiny, dense, positive **nucleus** (~10⁻¹⁵ m) holding nearly all the mass; electrons orbit in empty space (atom ~10⁻¹⁰ m).
3. Impact parameter b: small b → large deflection; head-on b = 0 reverses the particle.
4. Distance of closest approach r₀ = (1/4πε₀)(2Ze²/K).
5. Failures: Rutherford's atom would be unstable (radiating) and give continuous spectra.

**Formula.** r₀ = 2kZe²/K.

**Worked example.** 5.5 MeV alpha on gold (Z = 79): r₀ = 9×10⁹ × 2 × 79 × (1.6×10⁻¹⁹)² / (5.5×1.6×10⁻¹³) = 3.64×10⁻²⁶ / 8.8×10⁻¹³ ≈ 4.1 × 10⁻¹⁴ m.

**Common errors.** Saying most particles bounced back; treating the nucleus as having electrons inside it.

### 8.2 Bohr model

**Definition.** **Bohr's model** (1913) explains hydrogen-like atoms with three postulates.

**Key facts**
1. Electrons move in stable circular orbits without radiating, held by Coulomb force.
2. Allowed orbits satisfy angular momentum quantisation: L = mvr = nh/2π.
3. Radiation is emitted/absorbed in a transition between orbits: hν = E_i − E_f.
4. Radius r_n = n² a₀/Z with Bohr radius a₀ = 0.529 Å = 0.529 × 10⁻¹⁰ m.
5. Speed v_n = (Z/n) × 2.19 × 10⁶ m s⁻¹.
6. Limits: fails for multi-electron atoms, no fine structure, intensities not explained.

**Formulas.** mvr = nh/2π; r_n = 0.529 n²/Z Å; v_n = 2.19×10⁶ Z/n m s⁻¹.

**Worked example.** n = 3 orbit of hydrogen: r₃ = 9 × 0.529 = 4.76 Å; v₃ = 2.19×10⁶/3 = 7.3×10⁵ m s⁻¹.

**Common errors.** Saying orbital angular momentum may take any value; using Bohr's radius for multi-electron atoms.

### 8.3 Energy levels

**Definition.** The energy of the electron in the nth orbit is E_n = −13.6 Z²/n² eV for hydrogen-like atoms; the negative sign means it is bound.

**Key facts**
1. Ground state n = 1: −13.6 eV (ionisation energy 13.6 eV); excited states n > 1.
2. E₂ = −3.4 eV, E₃ = −1.51 eV, E₄ = −0.85 eV.
3. Kinetic energy = +13.6 Z²/n²; potential energy = −2 × that; total = −K.
4. Energy gaps decrease as n increases.
5. Excitation energy from n = 1 to n = 2: 10.2 eV.

**Formula.** E_n = −13.6 Z²/n² eV.

**Worked example.** He⁺ (Z = 2), ground state: E₁ = −13.6 × 4 = −54.4 eV (ionisation energy 54.4 eV). First excited state of H: −3.4 eV.

**Common errors.** Dropping the negative sign; applying Z² incorrectly for one-electron ions only.

### 8.4 Hydrogen spectrum

**Definition.** The **hydrogen spectrum** is the set of lines emitted in transitions between levels, given by 1/λ = R Z²(1/n_f² − 1/n_i²), Rydberg constant R = 1.097 × 10⁷ m⁻¹.

**Key facts**
1. Lyman series (n_f = 1): ultraviolet. Balmer (n_f = 2): visible. Paschen (n_f = 3), Brackett (4), Pfund (5): infrared.
2. Number of possible lines from level n: n(n − 1)/2.
3. Series limit: n_i = ∞.
4. Balmer H_α line (3 → 2): 656 nm.
5. Emission uses transitions downward; absorption upward.

**Formulas.** 1/λ = R(1/n_f² − 1/n_i²); hν = E_i − E_f.

**Worked example.** Longest Lyman line (2 → 1): 1/λ = 1.097×10⁷ (1 − 1/4) = 8.23×10⁶; λ = 1.215×10⁻⁷ m = 121.5 nm. Balmer limit: 1/λ = R/4; λ = 364.6 nm.

**Common errors.** Confusing which series is visible; counting lines as n rather than n(n − 1)/2.

> **🧠 Mnemonic — hydrogen series (n_f = 1 to 5)**
> **"Lazy Boys Play Basketball Poorly"** (Lyman, Balmer, Paschen, Brackett, Pfund)
> L — Lyman (UV), n = 1
> B — Balmer (visible), n = 2
> P — Paschen (IR), n = 3
> B — Brackett (IR), n = 4
> P — Pfund (IR), n = 5
> *Why it sticks:* initials follow alphabet-of-series order as n increases.

### 8.5 Nuclear composition and size

**Definition.** A nucleus contains **protons** (Z) and **neutrons** (N) called nucleons; mass number A = Z + N. A nuclide is written ᴬ_Z X.

**Key facts**
1. Isotopes: same Z, different A. Isobars: same A. Isotones: same N.
2. Nuclear radius R = R₀A^(1/3) with R₀ = 1.2 fm (1.2 × 10⁻¹⁵ m).
3. Nuclear density ≈ 2.3 × 10¹⁷ kg m⁻³, independent of A.
4. Mass of proton 1.0073 u, neutron 1.0087 u, 1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c².
5. Strong nuclear force: short range (~fm), attractive, charge-independent.

**Formula.** R = R₀A^(1/3).

**Worked example.** ²⁷Al: R = 1.2 × 27^(1/3) = 1.2 × 3 = 3.6 fm. Ratio of radii of A = 8 and A = 64: 2 : 4 = 1 : 2.

**Common errors.** Taking density as depending on A; mixing isotope/isobar/isotone.

> **🧠 Mnemonic — nuclide families**
> **"P-B-N" — Isotope, Isobar, Isotone**
> Isotopes — same Protons (Z)
> Isobars — same Bulk, i.e. mass number (A)
> Isotones — same Neutrons (N)
> *Why it sticks:* the vowel pattern o–a–o of "isotOpe, isobAr, isotOne" is not needed; just match the first letters P, B, N to the property held constant.

### 8.6 Mass–energy relation

**Definition.** Einstein's **mass–energy relation** E = mc² states that mass is a form of energy.

**Key facts**
1. 1 u ≡ 931.5 MeV.
2. Converted energy in nuclear reactions equals Δm × c².
3. Q-value of a reaction = (mass of reactants − mass of products) × 931.5 MeV.
4. Positive Q: exothermic; negative Q: endothermic.

**Formula.** E = mc²; E (MeV) = Δm (u) × 931.5.

**Worked example.** Annihilation of 1 g of matter: E = 10⁻³ × 9×10¹⁶ = 9 × 10¹³ J.

**Common errors.** Mixing units (kg vs u); omitting c².

### 8.7 Mass defect

**Definition.** **Mass defect** Δm is the difference between the sum of masses of the free nucleons and the actual mass of the nucleus.

**Key facts**
1. Δm = Z m_p + (A − Z) m_n − M.
2. The missing mass appears as binding energy.
3. Atomic masses are used; electron masses cancel.

**Formula.** Δm = Z m_p + (A − Z) m_n − M_nucleus.

**Worked example.** ⁴He: 2(1.00728) + 2(1.00866) − 4.00151 = 4.03188 − 4.00151 = 0.03037 u.

**Common errors.** Using atomic mass for H but forgetting the electrons; reversing the subtraction.

### 8.8 Binding energy per nucleon

**Definition.** **Binding energy** BE = Δm × 931.5 MeV is the energy needed to separate a nucleus into free nucleons. **Binding energy per nucleon** BE/A measures stability.

**Key facts**
1. BE/A rises steeply for light nuclei, peaks at ~8.75 MeV near A ≈ 56 (Fe-56), then declines slowly to ~7.6 MeV at A ≈ 240.
2. ⁴He has an unusually high BE/A (~7.07 MeV): peak.
3. Mid-range nuclei are most stable; this explains fusion for light and fission for heavy nuclei.
4. Average BE/A ≈ 8 MeV is roughly constant for 30 < A < 170 (saturation of nuclear force).

**Formula.** BE/A = (Δm × 931.5)/A MeV.

**Worked example.** ⁴He: BE = 0.03037 × 931.5 = 28.3 MeV; BE/A = 7.07 MeV.

**Common errors.** Calling the iron peak the heaviest nucleus; confusing BE with mass defect.

### 8.9 Nuclear fission and fusion

**Definition.** **Fission** is the splitting of a heavy nucleus into two medium nuclei with release of energy; **fusion** is the joining of two light nuclei into a heavier one with release of energy.

**Key facts**
1. Fission: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV; chain reaction, controlled in reactors (moderator, control rods, coolant), uncontrolled in a bomb.
2. Fusion: needs ~10⁷–10⁸ K to overcome Coulomb barrier; powers the Sun by the proton–proton cycle: 4¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV.
3. Energy per unit mass is greater for fusion than for fission.
4. Neutrons released: 2–3 per fission (average 2.5).
5. Moderators: heavy water, graphite; control rods: cadmium, boron.

**Formula.** Q = (Σm_reactants − Σm_products) × 931.5 MeV; fission energy ≈ 200 MeV per event.

**Worked example.** Energy from fissioning 1 kg U-235: N = 1000 × 6.02×10²³/235 = 2.56×10²⁴ nuclei; E = 2.56×10²⁴ × 200 MeV = 5.1×10²⁶ MeV = 8.2 × 10¹³ J.

**Common errors.** Saying fusion happens at room temperature; mixing moderator and control rod roles.

---

## Unit IX — Electronic Devices
*Chapter: Semiconductor Electronics*

### 9.1 Energy bands

**Definition.** In a solid, closely spaced atomic levels merge into **energy bands**: the **valence band** (filled) and the **conduction band** (empty or partially filled), separated by the **forbidden gap** E_g.

**Key facts**
1. Conductors: bands overlap or the conduction band is partly filled (E_g = 0).
2. Semiconductors: small gap (Ge 0.67 eV, Si 1.1 eV).
3. Insulators: large gap (> 3 eV, e.g. diamond ~5.4 eV).
4. In semiconductors, resistivity falls with temperature (more carriers).
5. Conduction by electrons and holes in the respective bands.

**Formula.** Resistivity: conductors 10⁻² to 10⁻⁸ Ω m; semiconductors 10⁻⁵ to 10⁶ Ω m; insulators > 10¹¹ Ω m.

**Worked example.** Photon energy needed to excite an electron in Si across 1.1 eV: λ = 1240/1.1 = 1127 nm (infrared).

**Common errors.** Saying semiconductors have zero gap; claiming resistivity rises with T for semiconductors.

### 9.2 Intrinsic and extrinsic semiconductors

**Definition.** An **intrinsic semiconductor** is pure (n_e = n_h = n_i). An **extrinsic semiconductor** is doped with impurity to raise conductivity.

**Key facts**
1. n-type: pentavalent donors (P, As, Sb) give extra electrons; electrons are majority carriers; donor level just below the conduction band.
2. p-type: trivalent acceptors (B, Al, In, Ga) create holes; holes are majority carriers; acceptor level just above the valence band.
3. Mass-action law: n_e n_h = n_i²; the crystal remains electrically neutral.
4. Conductivity σ = e(n_e µ_e + n_h µ_h); I = I_e + I_h.
5. Typical doping ~1 in 10⁸ atoms.

**Formula.** n_e n_h = n_i².

**Worked example.** n_i = 1.5 × 10¹⁶ m⁻³ in Si doped with donors to n_e = 5 × 10²² m⁻³: n_h = (1.5×10¹⁶)²/5×10²² = 4.5 × 10⁹ m⁻³.

**Common errors.** Saying n-type is negatively charged (it is neutral); mixing donor/acceptor groups.

> **🧠 Mnemonic — dopants**
> **"Penta gives n, Tri gives p"**
> Pentavalent (group 15: P, As, Sb) — n-type (extra electron)
> Trivalent (group 13: B, Al, Ga, In) — p-type (extra hole)
> *Why it sticks:* "Penta-n" shares an n; "Tri-p" has an "r" like "positive hole".

### 9.3 p–n junction and its I–V characteristics

**Definition.** A **p–n junction** is formed by joining p-type and n-type semiconductor in one crystal. Diffusion across it creates the **depletion layer** (immobile ions) and **barrier potential** (Si ≈ 0.7 V, Ge ≈ 0.3 V).

**Key facts**
1. Forward bias (p to +, n to −): barrier lowers, depletion narrows, current rises exponentially above the knee/cut-in voltage.
2. Reverse bias: depletion widens; tiny leakage current (µA, minority carriers) nearly constant until breakdown.
3. Forward resistance ~ few ohms to tens; reverse resistance ~ 10⁵–10⁶ Ω; dynamic resistance r = ΔV/ΔI.
4. Drift and diffusion currents balance at equilibrium.
5. Depletion layer thickness ~ 10⁻⁶ m, barrier field ~ 10⁶ V m⁻¹.

**Formula.** r_d = ΔV/ΔI (forward).

**Worked example.** Si diode: V rises from 0.70 V to 0.72 V while I changes from 10 mA to 20 mA: r = 0.02/0.01 = 2 Ω.

**Common errors.** Believing barrier potential is an external voltage; saying majority carriers flow in reverse bias.

### 9.4 Diode as a rectifier

**Definition.** A **rectifier** converts alternating current into direct current using the one-way conduction of a diode.

**Key facts**
1. Half-wave: one diode, conducts during positive half-cycle only; output frequency = input frequency; ripple frequency f.
2. Full-wave: two diodes with centre-tapped transformer (or four-diode bridge); output frequency = 2f.
3. A filter capacitor smooths the ripple.
4. Efficiency: half-wave 40.6 %, full-wave 81.2 % (maximum).
5. D.C. component of half-wave: I_dc = I₀/π; full-wave: 2I₀/π.

**Formula.** f_out = f (half-wave); f_out = 2f (full-wave).

**Worked example.** 50 Hz input: half-wave ripple 50 Hz; full-wave ripple 100 Hz.

**Common errors.** Thinking a rectifier gives pure DC without a filter; mixing ripple frequencies.

### 9.5 LED

**Definition.** A **light-emitting diode (LED)** is a forward-biased heavily doped p–n junction that emits light by electron–hole recombination.

**Key facts**
1. Made of direct band-gap semiconductors (GaAs, GaAsP, GaP), not Si or Ge.
2. Photon energy hν ≈ E_g; colour depends on the gap.
3. Works in forward bias, operating voltage 1.8–3 V.
4. Advantages: low power, fast switching, long life, no warm-up.
5. Uses: indicators, displays, remote controls, lighting.

**Formula.** λ = hc/E_g = 1240/E_g(eV) nm.

**Worked example.** GaAsP LED with E_g = 1.9 eV: λ = 1240/1.9 = 653 nm (red).

**Common errors.** Saying LED works in reverse bias; assuming Si is suitable.

### 9.6 Photodiode

**Definition.** A **photodiode** is a reverse-biased p–n junction that detects light: photons of energy ≥ E_g create electron–hole pairs.

**Key facts**
1. Operated in reverse bias; reverse current rises with light intensity (not with bias).
2. Fast response; used in optical communication, light meters, remote receivers.
3. Photon energy hν ≥ E_g.

**Formula.** I_photo ∝ intensity of light.

**Worked example.** Si photodiode (E_g = 1.1 eV) detects λ ≤ 1240/1.1 = 1127 nm.

**Common errors.** Confusing reverse (photodiode) and forward (LED, solar cell uses no bias) operation.

### 9.7 Solar cell

**Definition.** A **solar cell (photovoltaic cell)** converts light into electrical energy without external bias.

**Key facts**
1. Junction with a thin p-layer on top; light generates e–h pairs in the depletion region; the junction field separates them, producing emf (~0.5–0.8 V; Si).
2. Operated with no bias: I–V in fourth quadrant.
3. Uses: satellites, calculators, rural power.
4. Materials: Si, GaAs, CdTe, with band gap ~1.5 eV being ideal.

**Formula.** Efficiency = P_out/P_in; photon needs hν > E_g.

**Worked example.** A panel of area 1 m² receives 1000 W m⁻² with 15 % efficiency: P = 150 W.

**Common errors.** Saying it needs external bias; mixing its operation with LED.

### 9.8 Zener diode as a voltage regulator

**Definition.** A **Zener diode** is a heavily doped p–n junction designed to operate in the reverse breakdown region, where voltage stays nearly constant (Zener voltage V_z).

**Key facts**
1. Breakdown by Zener effect (V_z < ~5 V, strong field) or avalanche effect (V_z > 6 V).
2. Regulator: Zener in reverse with a series resistor R_s; output taken across the Zener.
3. Series resistor R_s = (V_in − V_z)/(I_z + I_L); the Zener absorbs surplus current to hold V_out steady against input or load changes.
4. Symbol: diode with bent bar.

**Formula.** R_s = (V_in − V_z)/(I_z + I_L).

**Worked example.** V_in = 12 V, V_z = 6 V, load 600 Ω (I_L = 10 mA), I_z = 10 mA: R_s = 6/0.02 = 300 Ω.

**Common errors.** Connecting the Zener in forward bias; omitting the series resistor.

> **🧠 Mnemonic — which diode, which bias**
> **"LED Lights Forward; Photo Pulls Reverse; Zener Zaps Reverse; Solar Needs None"**
> LED — forward bias
> Photodiode — reverse bias
> Zener — reverse (breakdown)
> Solar cell — no external bias
> *Why it sticks:* the first letters pair each device with its operating bias.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Gauss results: field vs distance | Line 1/r, Sheet constant, Shell 1/r² | Line charge E ∝ 1/r; sheet E constant; shell E ∝ 1/r² outside, 0 inside |
| 2 | Series/parallel rules, capacitors vs resistors | Capacitors are Contrary | R series add; C series add reciprocals; R parallel reciprocals; C parallel add |
| 3 | Wheatstone bridge balance | P Q R S | P/Q = R/S (top two arms equal bottom two) |
| 4 | Fleming's left-hand rule | FBI | Thumb Force, Forefinger B-field, middle finger I (current) |
| 5 | Magnetic classification | Dia Dislikes, Para Pleases, Ferro Fixates | Dia repelled χ<0; para weakly attracted; ferro strongly attracted, domains |
| 6 | AC phase relations | CIVIL | In C, I leads V; in L, V leads I |
| 7 | EM spectrum order | Raj Made Itna Very Useful X-ray Gadget | Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma |
| 8 | Sign convention | Right is Right, Up is Up | Right and upward are positive; object on left has negative u |
| 9 | Dispersion colour order | VIBGYOR | Violet, Indigo, Blue, Green, Yellow, Orange, Red |
| 10 | Photoelectric laws | TIFF | Threshold, Intensity, Frequency, Fast emission |
| 11 | Hydrogen series | Lazy Boys Play Basketball Poorly | Lyman, Balmer, Paschen, Brackett, Pfund (n_f = 1 to 5) |
| 12 | Nuclide families | P-B-N | Isotope same protons, isobar same A, isotone same neutrons |
| 13 | Dopants | Penta gives n, Tri gives p | Group 15 donors make n-type; group 13 acceptors make p-type |
| 14 | Diode bias | LED Lights Forward... | LED forward; photodiode reverse; Zener reverse breakdown; solar cell no bias |

---

## Sources
- NCERT *Physics, Part I and Part II, Class XII* (rationalised edition); JCERT Hindi edition *भौतिकी, भाग 1 एवं 2*.
- JAC Class 12 Intermediate Science syllabus 2026-27 as summarised in `01-School/Class-12/State/JH-Jharkhand/JH_Class-12_Science-PCB.md` §3.2.
- Constants as in NCERT Appendix tables (CODATA rounded values).
