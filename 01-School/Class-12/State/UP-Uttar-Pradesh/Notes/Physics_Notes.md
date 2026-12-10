---
notes_for: school|UP|Class-12|Science-PCB
board: UPMSP (Uttar Pradesh Madhyamik Shiksha Parishad)
level: Class 12 (Intermediate, board year)
subject: Physics (code 151)
textbook: Physics Part I and Part II (NCERT, Class XII, rationalised)
session: 2026-27
mnemonic_count: 19
last_written: 2026-10-20
---

# UPMSP Class 12 (Science / PCB) — Physics (code 151): Complete Study Notes

> **UPMSP scope note.** The UP Board (UPMSP) Intermediate Class 12 Physics paper (code 151) is built on the NCERT Class 12 textbooks. These notes teach the full NCERT course for the subject, following the parent syllabus (`../UP_Class-12_Science-PCB.md` §3.2) where it lists chapters. UPMSP has applied a reduction to its Class 12 syllabus in recent sessions and the parent file flags that unit-wise marks weightage was not fully verified; if a chapter below has been dropped in the current board PDF, skip it, and treat the board PDF as final. No UPMSP-specific marks weightage is asserted here.

*Based on `../UP_Class-12_Science-PCB.md` §3.2 · NCERT Class 12 textbooks*

## How to use these notes
Nine units follow the syllabus order; every sub-topic named in the syllabus table has its own `###` heading with Definition, Key facts, Rules/formulas, Worked example, Common errors and (where there is a list or order) a 🧠 mnemonic with its expansion written out. Formulas are in plain text with a symbol legend. Constants used (standard NCERT values): e = 1.6 × 10⁻¹⁹ C; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²; 1/(4πε₀) = 9 × 10⁹ N m² C⁻²; μ₀ = 4π × 10⁻⁷ T m A⁻¹; c = 3 × 10⁸ m s⁻¹; h = 6.63 × 10⁻³⁴ J s; m_e = 9.1 × 10⁻³¹ kg; m_p = 1.67 × 10⁻²⁷ kg; 1 u = 931.5 MeV/c² = 1.66 × 10⁻²⁷ kg; Rydberg constant R = 1.097 × 10⁷ m⁻¹; g = 9.8 m s⁻². A Mnemonics Master List closes the file.

---

## Unit I — Electrostatics
*(Chapters: Electric Charges and Fields; Electrostatic Potential and Capacitance)*

### 1.1 Charge, conservation and quantisation

**Definition.** **Electric charge** is an intrinsic property of matter that makes it experience a force in an electric field. Charge is of two kinds (positive, negative); like charges repel, unlike attract. SI unit: coulomb (C).

**Key facts**
1. **Conservation:** the total charge of an isolated system never changes; charge is neither created nor destroyed, only transferred.
2. **Quantisation:** q = ± n e, where n is an integer and e = 1.6 × 10⁻¹⁹ C. (Quarks carry ± e/3, ± 2e/3 but are never isolated.)
3. **Additivity:** charges add algebraically (as scalars).
4. Charging by friction, conduction and induction; a body gains positive charge by losing electrons.
5. 1 C corresponds to 1/(1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.

**Rules.** q = n e (q in C, n integer). Net charge Q = Σ qᵢ.

**Worked example.** A glass rod loses 5 × 10¹⁰ electrons when rubbed with silk. Charge on rod = n e = 5 × 10¹⁰ × 1.6 × 10⁻¹⁹ = 8 × 10⁻⁹ C = +8 nC. The silk gains −8 nC; total remains zero.

**Common errors.** Saying charge on a body can be 2.5 e (not an integer); thinking a body becomes positive by gaining protons (only electrons move in ordinary charging).

> **🧠 Mnemonic — three properties of charge**
> **CAQ**
> C — Conserved (isolated system total constant)
> A — Additive (scalar sum)
> Q — Quantised (q = ne)
> *Why it sticks:* "CAQ" sounds like "quack"; three quacks, three properties.

### 1.2 Coulomb's law

**Definition.** **Coulomb's law:** the electrostatic force between two point charges at rest is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, acting along the line joining them.

**Key facts**
1. Vector form: F₁₂ = (1/4πε₀) q₁q₂ r̂₂₁ / r².
2. In a medium of relative permittivity (dielectric constant) K: F_medium = F_vacuum / K.
3. Force is mutual (Newton's third law); repulsive if q₁q₂ > 0, attractive if < 0.
4. Electric force on an electron in H atom is ~10³⁹ times the gravitational force.

**Rules.** F = k q₁q₂ / r², k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻². F in N, q in C, r in m. Valid for point charges at rest.

**Worked example.** Two charges +3 μC and −3 μC are 30 cm apart. F = 9 × 10⁹ × (3 × 10⁻⁶)² / (0.3)² = 9 × 10⁹ × 9 × 10⁻¹² / 0.09 = 0.081 / 0.09 = 0.9 N (attractive).

**Common errors.** Using r in cm; forgetting to square r; using the formula for extended bodies at small separation.

### 1.3 Superposition

**Definition.** **Principle of superposition:** the net force on a charge due to several charges is the vector sum of the forces due to each one individually, as if the others were absent.

**Key facts**
1. F_total = F₁ + F₂ + … (vector sum).
2. Forces between two charges are unaffected by the presence of a third.
3. For a continuous distribution the sum becomes an integral.

**Rules.** For two forces at angle θ: F = √(F₁² + F₂² + 2F₁F₂ cos θ).

**Worked example.** Three equal charges q = 1 μC at corners of an equilateral triangle of side 0.3 m. Force from each on third: F = 9 × 10⁹ × 10⁻¹²/0.09 = 0.1 N. Angle between two forces = 60°, so F_net = √(0.1² + 0.1² + 2 × 0.1 × 0.1 × 0.5) = √(0.01 + 0.01 + 0.01) = √0.03 = 0.173 N.

**Common errors.** Adding force magnitudes without considering direction.

### 1.4 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge placed there (test charge → 0): E = F/q₀. SI unit: N C⁻¹ = V m⁻¹.

**Key facts**
1. Point charge: E = kq/r², radially outward for +q.
2. **Field lines** start on positive and end on negative charges; never intersect; tangent gives direction of E; density indicates magnitude; they do not form closed loops in electrostatics; they are normal to a conductor surface.
3. Force on charge q in field: F = qE.
4. Field of a ring (axis): E = kQx/(a² + x²)^(3/2).

**Rules.** E = F/q₀; E = (1/4πε₀)(q/r²). Superposition holds for E.

**Worked example.** Field at 0.5 m from a 5 nC charge: E = 9 × 10⁹ × 5 × 10⁻⁹ / 0.25 = 45/0.25 = 180 N C⁻¹.

**Common errors.** Believing field lines are actual paths of charges; drawing crossing lines.

> **🧠 Mnemonic — properties of field lines**
> **SNIPE**
> S — Start on +, end on − (Source/Sink)
> N — Never cross
> I — Indicate strength by density
> P — Perpendicular to conductor surface
> E — Everywhere tangent gives E-direction (no closed loops)
> *Why it sticks:* a sniper's line of sight never crosses another's and ends on a target.

### 1.5 Electric dipole and dipole field

**Definition.** An **electric dipole** is a pair of equal and opposite charges +q and −q separated by a small distance 2a. **Dipole moment** p = q × 2a, a vector directed from −q to +q. SI unit: C m.

**Key facts**
1. Axial point (distance r from centre): E = 2kp/r³ (for r ≫ a), along p.
2. Equatorial point: E = kp/r³, opposite to p.
3. Axial field is twice the equatorial field at the same distance.
4. Far field falls as 1/r³ (faster than point charge's 1/r²).
5. Net force on a dipole in a uniform field = 0.

**Rules.** p = 2aq; E_axial = 2p/(4πε₀r³); E_equatorial = p/(4πε₀r³) (r ≫ a).

**Worked example.** p = 4 × 10⁻⁹ C m; axial field at r = 0.2 m: E = 2 × 9 × 10⁹ × 4 × 10⁻⁹ / (0.2)³ = 72/0.008 = 9000 N C⁻¹.

**Common errors.** Taking the direction of p from + to −; applying far-field formulas when r is comparable to a.

### 1.6 Torque on a dipole

**Definition.** A dipole in a uniform field E experiences a torque τ = p × E, tending to align p with E.

**Key facts**
1. Magnitude τ = pE sin θ, θ = angle between p and E.
2. Maximum torque pE at θ = 90°; zero at 0° (stable) and 180° (unstable).
3. Potential energy U = −pE cos θ = −p·E.
4. Work to rotate from θ₁ to θ₂: W = pE (cos θ₁ − cos θ₂).

**Worked example.** p = 2 × 10⁻³⁰ C m in E = 10⁵ N C⁻¹ at 30°. τ = 2 × 10⁻³⁰ × 10⁵ × 0.5 = 10⁻²⁵ N m.

**Common errors.** Expecting translation of a dipole in a uniform field (only rotation).

### 1.7 Electric flux

**Definition.** **Electric flux** through a surface is the number of field lines crossing it: Φ = ∫ E · dS = E S cos θ (uniform E). SI unit: N m² C⁻¹.

**Key facts**
1. Scalar; sign depends on the chosen normal (outward normal for closed surfaces).
2. Flux through a closed surface with no enclosed charge is zero.
3. Maximum when surface is perpendicular to E (θ = 0).

**Worked example.** E = 500 N C⁻¹ makes 60° with the normal of a 0.2 m² area: Φ = 500 × 0.2 × cos 60° = 100 × 0.5 = 50 N m² C⁻¹.

**Common errors.** Taking θ as the angle with the surface rather than the normal.

### 1.8 Gauss's theorem and its applications to infinite line, plane sheet and shell

**Definition.** **Gauss's theorem:** the total flux through any closed surface equals (1/ε₀) times the net charge enclosed: Φ = q_enc/ε₀.

**Key facts**
1. Infinite line charge (linear density λ): E = λ/(2πε₀r).
2. Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance.
3. Two oppositely charged parallel plates: E = σ/ε₀ between, 0 outside.
4. Thin spherical shell (radius R, charge Q): outside E = kQ/r²; on surface E = kQ/R²; inside E = 0.
5. Uniformly charged conducting surface: just outside E = σ/ε₀.
6. Uniform solid insulating sphere: inside E = kQr/R³.

**Rules.** ∮E·dS = q/ε₀. Choose a Gaussian surface of symmetry (cylinder for line, pillbox for sheet, sphere for shell).

**Worked example.** Infinite sheet σ = 2 × 10⁻⁶ C m⁻²: E = σ/(2ε₀) = 2 × 10⁻⁶ / (2 × 8.85 × 10⁻¹²) = 1.13 × 10⁵ N C⁻¹.

**Common errors.** Using a sphere's formula for a sheet; thinking E inside a shell is non-zero because of charge on its surface.

> **🧠 Mnemonic — Gauss results by geometry**
> **LSP — Line, Sheet, Point**
> L — Line: E ∝ 1/r
> S — Sheet: E constant
> P — Point/shell/sphere: E ∝ 1/r²
> *Why it sticks:* the more spread the source (point → line → sheet), the slower the fall-off.

### 1.9 Potential and potential difference

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q. **Potential difference** V_B − V_A is the work per unit charge to move a charge from A to B. SI unit: volt (1 V = 1 J C⁻¹).

**Key facts**
1. V is scalar; reference V(∞) = 0.
2. E = −dV/dr: field points in direction of decreasing potential.
3. Work done in moving q from A to B: W = q (V_B − V_A), independent of path (conservative field).
4. 1 electron-volt = 1.6 × 10⁻¹⁹ J.

**Worked example.** Work to move 2 μC through 100 V: W = 2 × 10⁻⁶ × 100 = 2 × 10⁻⁴ J.

**Common errors.** Confusing potential (scalar) with field (vector); thinking E=0 implies V=0.

### 1.10 Potential due to a point charge, dipole and system of charges

**Definition.** The potential of a point charge q at distance r is V = q/(4πε₀r). For a system, V = Σ qᵢ/(4πε₀rᵢ) (algebraic sum).

**Key facts**
1. Dipole: axial V = kp/r²; equatorial V = 0; general V = kp cos θ/r².
2. Potential of shell (outside) kQ/r; inside, constant = kQ/R.
3. For a ring on its axis V = kQ/√(a² + x²).

**Worked example.** Charges +4 nC and −2 nC at the ends of 1 m line; potential at midpoint: V = 9 × 10⁹ × (4 × 10⁻⁹ − 2 × 10⁻⁹) / 0.5 = 9 × 2 / 0.5 = 36 V.

**Common errors.** Adding potentials vectorially; ignoring sign of charge.

### 1.11 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which every point is at the same potential.

**Key facts**
1. E is always perpendicular to an equipotential surface.
2. No work is done moving a charge along it.
3. Two equipotential surfaces never intersect.
4. Point charge: concentric spheres; uniform field: parallel planes.
5. Surface of a conductor is equipotential.

**Worked example.** Moving a 1 μC charge between two points on the same equipotential: W = qΔV = 1 × 10⁻⁶ × 0 = 0.

**Common errors.** Believing E = 0 on an equipotential surface (only its tangential component is zero).

### 1.12 Potential energy

**Definition.** The **electrostatic potential energy** of a system of charges is the work done in assembling them from infinity.

**Key facts**
1. Two charges: U = k q₁q₂ / r.
2. Three charges: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₃q₁/r₃₁).
3. Single charge in external potential: U = qV.
4. Dipole in field: U = −pE cos θ.

**Worked example.** q₁ = 2 μC, q₂ = 3 μC at 0.6 m: U = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ / 0.6 = 0.054/0.6 = 0.09 J.

**Common errors.** Forgetting sign of charges in U; double counting pairs.

### 1.13 Conductors and insulators

**Definition.** **Conductors** have free charge carriers; **insulators** (dielectrics) do not.

**Key facts**
1. Inside a conductor in electrostatic equilibrium E = 0.
2. Net charge resides only on the outer surface.
3. E at the surface is normal to it, magnitude σ/ε₀.
4. Potential is constant throughout the conductor.
5. **Electrostatic shielding:** a cavity inside a conductor is free from external fields.

**Worked example.** Surface charge density on a conductor is 3 × 10⁻⁶ C m⁻²; E just outside = σ/ε₀ = 3 × 10⁻⁶ / 8.85 × 10⁻¹² = 3.39 × 10⁵ N C⁻¹.

**Common errors.** Saying potential is zero inside a conductor (it is constant, not zero).

### 1.14 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulating material that becomes polarised in an electric field. **Polarisation** P is the dipole moment per unit volume.

**Key facts**
1. **Polar** molecules (e.g. H₂O, HCl) have permanent dipole moments; **non-polar** (e.g. N₂, CO₂, O₂) acquire induced moments.
2. Induced surface charges produce a field opposing the applied one: E = E₀/K.
3. Dielectric constant K = ε/ε₀ = E₀/E > 1; for a metal K → ∞.

**Worked example.** E₀ = 6 × 10⁴ V m⁻¹ reduced to 2 × 10⁴ in a dielectric: K = 6/2 = 3.

**Common errors.** Thinking the dielectric completely cancels the field (it only reduces it by a factor K).

### 1.15 Capacitors in series and parallel

**Definition.** A **capacitor** stores charge; capacitance C = Q/V (unit farad F = C V⁻¹).

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + … ; same charge on each; voltages add.
2. Parallel: C = C₁ + C₂ + … ; same voltage; charges add.
3. Series total is less than the smallest; parallel total larger than the largest.

**Worked example.** 2 μF and 3 μF: series C = 6/5 = 1.2 μF; parallel = 5 μF.

**Common errors.** Applying resistor rules the wrong way round (capacitors are the reverse).

> **🧠 Mnemonic — capacitors are opposite to resistors**
> **"Capacitors are Contrary"**
> Series capacitors → reciprocal sum (like resistors in parallel)
> Parallel capacitors → direct sum (like resistors in series)
> *Why it sticks:* capacitor = contrary to resistor.

### 1.16 Capacitance of a parallel plate capacitor with and without dielectric

**Definition.** For plates of area A separated by d, C₀ = ε₀A/d.

**Key facts**
1. With dielectric completely filling the gap: C = Kε₀A/d.
2. With a slab of thickness t (dielectric K): C = ε₀A / [d − t + t/K].
3. With a conducting slab (t): C = ε₀A/(d − t).
4. Battery connected: V constant; battery removed: Q constant.

**Worked example.** A = 0.01 m², d = 1 mm: C₀ = 8.85 × 10⁻¹² × 0.01 / 10⁻³ = 8.85 × 10⁻¹¹ F = 88.5 pF; with K = 5, C = 442.5 pF.

**Common errors.** Using d in mm; mixing constant-V and constant-Q cases.

### 1.17 Energy stored

**Definition.** Energy stored in a capacitor equals the work done in charging it.

**Key facts**
1. U = ½CV² = ½QV = Q²/2C.
2. Energy density u = ½ε₀E² (vacuum).
3. Two capacitors sharing charge lose energy as heat: ΔU = C₁C₂(V₁−V₂)²/[2(C₁+C₂)].

**Worked example.** C = 10 μF, V = 200 V: U = ½ × 10 × 10⁻⁶ × 4 × 10⁴ = 0.2 J.

**Common errors.** Using U = QV without the ½.

---

## Unit II — Current Electricity
*(Chapter: Current Electricity)*

### 2.1 Electric current

**Definition.** **Electric current** is the rate of flow of charge through a cross-section: I = dQ/dt. SI unit: ampere (A = C s⁻¹). Current is a scalar though it has a direction.

**Key facts**
1. Conventional current flows from + to − (opposite to electron flow).
2. I = n e A v_d for a conductor (n = free electron density, A = area, v_d = drift velocity).
3. Current density J = I/A (A m⁻²), a vector.

**Worked example.** 3 × 10²⁰ electrons pass a point in 10 s: I = ne/t = 3 × 10²⁰ × 1.6 × 10⁻¹⁹ / 10 = 48/10 = 4.8 A.

**Common errors.** Treating current as a vector in Kirchhoff's laws; reversing electron and conventional direction.

### 2.2 Drift velocity and mobility

**Definition.** **Drift velocity** v_d is the average velocity gained by free electrons in the direction opposite to E: v_d = −(eE/m) τ, where τ is the relaxation time. **Mobility** μ = v_d/E (m² V⁻¹ s⁻¹).

**Key facts**
1. v_d is of order 10⁻⁴ m s⁻¹ in copper – tiny, though the signal travels near light speed.
2. μ = eτ/m.
3. I = n e A v_d.

**Worked example.** Copper wire A = 1 mm² = 10⁻⁶ m², n = 8.5 × 10²⁸ m⁻³, I = 2 A: v_d = I/(neA) = 2/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶) = 2/(1.36 × 10⁴) = 1.47 × 10⁻⁴ m s⁻¹.

**Common errors.** Thinking the bulb lights after electrons travel the whole wire.

### 2.3 Ohm's law

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is proportional to the potential difference across it: V = IR. R is resistance (ohm, Ω).

**Key facts**
1. R = V/I = ρ l/A.
2. Microscopic form: J = σE.
3. 1 Ω = 1 V A⁻¹.
4. Series: R = R₁ + R₂ + …; parallel: 1/R = 1/R₁ + 1/R₂ + ….

**Worked example.** A 12 V source across 4 Ω and 6 Ω in parallel: R = 24/10 = 2.4 Ω; I = 12/2.4 = 5 A.

**Common errors.** Applying Ohm's law to non-ohmic elements (diodes).

### 2.4 V-I characteristics (linear and non-linear)

**Definition.** A graph of V against I. **Ohmic** conductors give a straight line through the origin (slope = R); **non-ohmic** elements (diode, thermistor, filament lamp, electrolytes) give curves.

**Key facts**
1. Metals: linear at constant temperature.
2. Filament bulb: curved (R rises with T).
3. p-n diode: exponential, one-way.
4. Slope dV/dI gives dynamic resistance.

**Worked example.** At V = 2 V, I = 0.5 A for a conductor; at V = 4 V, I = 1 A. R = 2/0.5 = 4/1 = 4 Ω in both cases → ohmic.

**Common errors.** Confusing slope of the V-I graph (R) with slope of the I-V graph (1/R).

### 2.5 Resistivity and conductivity

**Definition.** **Resistivity** ρ = R A / l (Ω m) is a material property; **conductivity** σ = 1/ρ (S m⁻¹).

**Key facts**
1. ρ = m/(n e² τ).
2. Metals ρ ~ 10⁻⁸ Ω m; semiconductors intermediate; insulators 10¹⁰–10¹⁶ Ω m.
3. If a wire is stretched to n times the length (volume constant), R becomes n² R.

**Worked example.** Wire 2 m, A = 0.5 mm², ρ = 1.7 × 10⁻⁸: R = 1.7 × 10⁻⁸ × 2 / 0.5 × 10⁻⁶ = 3.4 × 10⁻⁸/5 × 10⁻⁷ = 0.068 Ω.

**Common errors.** Thinking resistivity depends on the wire dimensions.

> **🧠 Mnemonic — Resistor colour code**
> **B B ROY of Great Britain had a Very Good Wife**
> B — Black 0
> B — Brown 1
> R — Red 2
> O — Orange 3
> Y — Yellow 4
> G — Green 5
> B — Blue 6
> V — Violet 7
> G — Grey 8
> W — White 9
> *Why it sticks:* the standard rhyme-sentence follows the colour spectrum after black and brown. Tolerance: gold 5%, silver 10%, none 20%.

### 2.6 Temperature dependence

**Definition.** Resistance of a metal rises with temperature: R_T = R₀[1 + α(T − T₀)], α = temperature coefficient of resistance (K⁻¹).

**Key facts**
1. Metals: α positive (collisions increase).
2. Semiconductors and insulators: α negative (carrier density increases).
3. Alloys (manganin, constantan, nichrome) have very small α and high ρ — used for standard resistors and heating elements.

**Worked example.** R₀ = 100 Ω at 20 °C, α = 0.004 K⁻¹; at 70 °C: R = 100[1 + 0.004 × 50] = 100 × 1.2 = 120 Ω.

**Common errors.** Applying the linear formula over large ranges.

### 2.7 Electrical energy and power

**Definition.** Power P = VI is the rate of energy dissipation. Energy W = VIt (joule).

**Key facts**
1. P = VI = I²R = V²/R.
2. Commercial unit: 1 kWh = 3.6 × 10⁶ J.
3. Heating effect (Joule): H = I²Rt.

**Worked example.** A 100 W, 220 V bulb: R = V²/P = 48400/100 = 484 Ω; I = 100/220 = 0.45 A. Energy in 10 h = 100 × 10 = 1000 Wh = 1 kWh.

**Common errors.** Using V²/R when R is not constant for the same bulb at lower voltage (approximation).

### 2.8 Internal resistance and EMF

**Definition.** **EMF** ε is the potential difference between a cell's terminals when no current is drawn (open circuit). **Internal resistance** r is the resistance of the electrolyte and electrodes.

**Key facts**
1. Terminal voltage V = ε − Ir (discharging); V = ε + Ir (charging).
2. I = ε/(R + r).
3. r = R(ε/V − 1) = (ε − V)R/V.
4. Maximum power transfer when R = r.

**Worked example.** ε = 2 V, external R = 4 Ω, V = 1.6 V: I = 1.6/4 = 0.4 A; r = (2 − 1.6)/0.4 = 1 Ω.

**Common errors.** Taking V = ε in a closed circuit.

### 2.9 Cells in series and parallel

**Definition.** Cells are combined to raise voltage (series) or to lower the effective internal resistance (parallel).

**Key facts**
1. Series (n identical cells): ε_eq = nε, r_eq = nr.
2. Parallel (m cells): ε_eq = ε, r_eq = r/m.
3. Mixed grouping: maximum current when nr = mR … i.e. R = n r/m.
4. Series with opposed polarity subtracts EMFs.

**Worked example.** 6 cells (ε = 1.5 V, r = 0.5 Ω) in series driving R = 9 Ω: I = 9/(9 + 3) = 0.75 A.

**Common errors.** Using ε_eq = ε × m in parallel.

### 2.10 Kirchhoff's rules

**Definition.** **Junction rule (KCL):** the algebraic sum of currents at a junction is zero (charge conservation). **Loop rule (KVL):** the algebraic sum of potential changes around any closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: crossing a resistor along the current: −IR; against: +IR. Crossing a cell from − to +: +ε.
2. Use consistent loop direction.

**Worked example.** Two loops: ε₁ = 6 V, ε₂ = 4 V (opposed) with R = 2 Ω in series (r negligible): I = (6 − 4)/2 = 1 A in the direction of the larger EMF.

**Common errors.** Inconsistent sign for cell polarity.

> **🧠 Mnemonic — Kirchhoff's two laws**
> **JL — Junction-Charge, Loop-Energy**
> J — Junction rule → conservation of charge
> L — Loop rule → conservation of energy
> *Why it sticks:* Junction pairs with Charge, Loop with energy.

### 2.11 Wheatstone bridge

**Definition.** Four resistances P, Q, R, S in a diamond with a galvanometer across the diagonal. Balanced (no deflection) when P/Q = R/S.

**Key facts**
1. Metre bridge: S = R (100 − l)/l, with l measured from the left end.
2. Most sensitive when all four resistances are of the same order.
3. Balance is independent of the cell's EMF.

**Worked example.** R = 10 Ω in left gap; null at l = 40 cm: S = 10 × (100 − 40)/40 = 10 × 1.5 = 15 Ω.

**Common errors.** Swapping the gaps and so inverting the ratio.

---

## Unit III — Magnetic Effects of Current and Magnetism
*(Chapters: Moving Charges and Magnetism; Magnetism and Matter)*

### 3.1 Biot-Savart law and application to a circular loop

**Definition.** **Biot-Savart law:** dB = (μ₀/4π) I dl × r̂ / r², the magnetic field at a point due to a current element I dl.

**Key facts**
1. μ₀/4π = 10⁻⁷ T m A⁻¹.
2. Circular loop, centre: B = μ₀ I/(2R); N turns: B = μ₀NI/(2R).
3. Loop, axis at distance x: B = μ₀ I R²/[2(R² + x²)^(3/2)].
4. Arc of angle θ at centre: B = μ₀Iθ/(4πR).
5. Direction by right-hand thumb rule.

**Worked example.** 50 turns, radius 10 cm, I = 2 A: B = 4π × 10⁻⁷ × 50 × 2 / (2 × 0.1) = 1.257 × 10⁻⁴/0.2 = 6.28 × 10⁻⁴ T.

**Common errors.** Using the formula for the axis at the centre; forgetting N.

### 3.2 Ampere's law and application to a straight wire and solenoid

**Definition.** **Ampere's circuital law:** ∮B·dl = μ₀ I_enc.

**Key facts**
1. Long straight wire: B = μ₀I/(2πr).
2. Solenoid (inside, long): B = μ₀nI (n = turns per metre); outside ≈ 0.
3. Toroid: B = μ₀NI/(2πr).
4. Ends of a long solenoid: B = μ₀nI/2.

**Worked example.** Solenoid 500 turns on 0.25 m, I = 3 A: n = 2000 m⁻¹; B = 4π × 10⁻⁷ × 2000 × 3 = 7.54 × 10⁻³ T.

**Common errors.** Using total turns N instead of n.

### 3.3 Force on a moving charge in magnetic and electric fields

**Definition.** Lorentz force: F = q(E + v × B). Magnetic part: F = q v B sin θ, perpendicular to both v and B.

**Key facts**
1. Magnetic force does no work (changes direction, not speed).
2. Circular path (v ⊥ B): r = mv/(qB); period T = 2πm/(qB); frequency independent of speed (cyclotron).
3. Helical path if v has a component along B; pitch = v∥ T.
4. Velocity selector: undeflected when qE = qvB, v = E/B.

**Worked example.** Proton with v = 2 × 10⁶ m s⁻¹ in B = 0.5 T: r = 1.67 × 10⁻²⁷ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 0.5) = 3.34 × 10⁻²¹/8 × 10⁻²⁰ = 0.042 m.

**Common errors.** Direction for negative charges (reverse the right-hand rule).

### 3.4 Force on a current-carrying conductor

**Definition.** F = I (l × B), magnitude I l B sin θ.

**Key facts**
1. Direction by Fleming's left-hand rule.
2. Maximum when conductor ⊥ B; zero when parallel.

**Worked example.** 0.5 m wire carrying 4 A at 30° to a 0.2 T field: F = 4 × 0.5 × 0.2 × sin 30° = 0.4 × 0.5 = 0.2 N.

**Common errors.** Using the right-hand rule for motors.

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **FCM — Field, Current, Motion**
> F — First finger = Field (B)
> C — seCond finger = Current (I)
> M — thuMb = Motion (force)
> *Why it sticks:* mutually perpendicular fingers; left hand for motor, right hand for generator.

### 3.5 Force between parallel currents and the definition of the ampere

**Definition.** Force per unit length between two long parallel wires: F/l = μ₀ I₁I₂/(2πd). Parallel currents attract; antiparallel repel.

**Key facts**
1. **One ampere** is the current which, flowing in each of two infinitely long parallel straight conductors 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre of length.
2. This is NCERT's classical definition (the SI now fixes e).

**Worked example.** 10 A and 20 A, 5 cm apart: F/l = 2 × 10⁻⁷ × 10 × 20/0.05 = 4 × 10⁻⁵/0.05 = 8 × 10⁻⁴ N m⁻¹.

**Common errors.** Reversing attract/repel.

### 3.6 Torque on a current loop

**Definition.** A loop of N turns, area A, current I in field B experiences τ = N I A B sin θ; magnetic moment m = NIA.

**Key facts**
1. τ = m × B; U = −m·B.
2. Net force on a loop in a uniform field is zero.
3. Maximum torque when plane of the loop is parallel to B.

**Worked example.** N = 100, A = 0.02 m², I = 0.5 A, B = 0.4 T, plane ∥ B: τ = 100 × 0.5 × 0.02 × 0.4 = 0.4 N m.

**Common errors.** θ is the angle between B and the normal to the loop.

### 3.7 Moving coil galvanometer and its conversion to ammeter and voltmeter

**Definition.** A **moving coil galvanometer** detects current: NIAB = kφ, so I = (k/NAB) φ. Current sensitivity = φ/I = NAB/k; voltage sensitivity = NAB/(kR).

**Key facts**
1. Radial field makes the scale linear.
2. **Ammeter:** shunt S in parallel: S = I_g G/(I − I_g).
3. **Voltmeter:** series resistance R_s = V/I_g − G.
4. Ideal ammeter has zero, voltmeter infinite, resistance.

**Worked example.** G = 50 Ω, I_g = 5 mA. To read 0.5 A: S = 0.005 × 50/(0.5 − 0.005) = 0.25/0.495 = 0.505 Ω. To read 10 V: R_s = 10/0.005 − 50 = 2000 − 50 = 1950 Ω.

**Common errors.** Putting the shunt in series.

### 3.8 Current loop as a magnetic dipole

**Definition.** A current loop behaves as a magnetic dipole with moment m = IA, directed along the normal by the right-hand rule.

**Key facts**
1. Axial field far away: B = μ₀ m/(2π x³) (like electric dipole analogue).
2. Orbiting electron: m = e v r/2 = (e/2m_e) L; Bohr magneton μ_B = eħ/2m_e = 9.27 × 10⁻²⁴ A m².

**Worked example.** Loop radius 5 cm, I = 2 A: m = 2 × π(0.05)² = 2 × 7.85 × 10⁻³ = 1.57 × 10⁻² A m².

**Common errors.** Forgetting the direction of m.

### 3.9 Bar magnet as an equivalent solenoid

**Definition.** The field of a bar magnet matches that of a finite solenoid of magnetic moment m.

**Key facts**
1. Axial field: B = μ₀ 2m/(4π r³); equatorial: B = μ₀ m/(4π r³).
2. Torque τ = m B sin θ; U = −mB cos θ.
3. Poles can't be isolated (Gauss's law for magnetism: net flux is zero).

**Worked example.** m = 1.5 A m², axial B at 0.1 m: 10⁻⁷ × 2 × 1.5/10⁻³ = 3 × 10⁻⁷/10⁻³ = 3 × 10⁻⁴ T.

**Common errors.** Assuming monopoles exist.

### 3.10 Magnetic field lines

**Definition.** Continuous closed curves whose tangent gives the field direction.

**Key facts**
1. Emerge from N, enter S outside the magnet; inside they go S to N (closed loops).
2. Never intersect; closeness shows strength.
3. Magnetic flux Φ = B·A (weber, 1 Wb = 1 T m²).

**Worked example.** B = 0.2 T through 0.05 m² at 60° to normal: Φ = 0.2 × 0.05 × 0.5 = 5 × 10⁻³ Wb.

**Common errors.** Saying lines start at N and end at S (they are closed loops).

### 3.11 Earth's magnetic field

**Definition.** Earth's field resembles a dipole. Elements: **declination** D (angle between geographic and magnetic meridians), **dip (inclination)** I, and **horizontal component** B_H.

**Key facts**
1. B_H = B_E cos I; B_V = B_E sin I; tan I = B_V/B_H; B_E = √(B_H² + B_V²).
2. At the magnetic equator I = 0; at the poles I = 90°.
3. B_E ≈ 3 × 10⁻⁵ T at the surface.

**Worked example.** B_H = 0.3 G, I = 60°: B_V = 0.3 × tan 60° = 0.52 G; B_E = 0.3/cos 60° = 0.6 G.

**Common errors.** Mixing up magnetic and geographic poles.

> **🧠 Mnemonic — three elements of Earth's magnetism**
> **DID**
> D — Declination
> I — Inclination (dip)
> D — (horizontal component, B_H) — Directive force
> *Why it sticks:* "DID" — what the compass did.

### 3.12 Para-, dia- and ferromagnetic substances

**Definition.** Classified by susceptibility χ and relative permeability μ_r = 1 + χ.

**Key facts**
1. **Diamagnetic:** χ small negative, μ_r slightly < 1, repelled; examples Bi, Cu, Au, water; superconductors are perfectly diamagnetic (χ = −1).
2. **Paramagnetic:** χ small positive, weakly attracted; Al, Na, O₂; χ ∝ 1/T (Curie law).
3. **Ferromagnetic:** χ large positive, strongly attracted; Fe, Co, Ni; domains; lose ferromagnetism above the **Curie temperature** (iron 1043 K).
4. Hysteresis: soft iron (low retentivity and coercivity; electromagnets, transformers), steel (high; permanent magnets).

**Worked example.** χ = 1.2 × 10⁻⁵ for aluminium → μ_r = 1.000012, paramagnetic.

**Common errors.** Believing diamagnetism occurs only in some materials (it is universal but weak).

> **🧠 Mnemonic — three types of magnetic material**
> **"DiaPaFe: Dia repels, Para pulls weakly, Ferro pulls strongly"**
> Dia — χ negative (repelled)
> Para — χ small positive
> Ferro — χ large positive, domains, Curie temperature
> *Why it sticks:* the order D–P–F gives increasing attraction.

---

## Unit IV — Electromagnetic Induction and Alternating Currents
*(Chapters: Electromagnetic Induction; Alternating Current)*

### 4.1 Faraday's laws

**Definition.** **Faraday's laws:** (1) an emf is induced whenever the magnetic flux linked with a circuit changes; (2) the magnitude of the induced emf equals the rate of change of flux: ε = −N dΦ/dt.

**Key facts**
1. Φ = B A cos θ; flux can change by varying B, A or θ.
2. Motional emf: ε = B l v (rod of length l moving ⊥ B with speed v).
3. Induced charge: Q = ΔΦ/R (independent of time taken).
4. Rotating coil: ε = N B A ω sin ωt.

**Worked example.** A coil of 100 turns; flux changes from 0.05 Wb to 0.01 Wb in 0.2 s: ε = 100 × (0.05 − 0.01)/0.2 = 100 × 0.2 = 20 V.

**Common errors.** Forgetting N; confusing flux with emf.

### 4.2 Induced EMF and current

**Definition.** The emf generated by changing flux, and the current ε/R it drives in a closed circuit.

**Key facts**
1. I = ε/R = (N/R) dΦ/dt.
2. Motional emf arises from the Lorentz force on free charges.
3. In a rod rotating in B about one end: ε = ½ B ω l².

**Worked example.** A rod 0.5 m moves at 4 m s⁻¹ ⊥ B = 0.3 T; circuit R = 2 Ω: ε = 0.3 × 0.5 × 4 = 0.6 V; I = 0.3 A.

**Common errors.** Ignoring that the closed circuit is required for current.

### 4.3 Lenz's law

**Definition.** **Lenz's law:** the polarity of the induced emf is such that it tends to oppose the change in flux producing it (the negative sign in Faraday's law).

**Key facts**
1. A consequence of conservation of energy.
2. Magnet approaching a loop with its N-pole: near face of the loop becomes N (repels).
3. Direction rule: increasing flux → induced field opposes; decreasing flux → induced field aids.

**Worked example.** Flux into the page increases through a loop: induced current produces field out of the page, so current is anticlockwise.

**Common errors.** Saying induced field always opposes the original field (it opposes the change).

### 4.4 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in a bulk conductor by changing flux.

**Key facts**
1. Heating effect: induction furnace, wasted in transformer cores.
2. Reduced by laminating the core.
3. Uses: magnetic braking in trains, electromagnetic damping in galvanometers, induction cooktops, energy meters.

**Worked example.** Laminating a core of thickness d into n sheets of thickness d/n cuts eddy loss roughly by a factor of n² (loss ∝ thickness²), a qualitative design rule.

**Common errors.** Thinking eddy currents are always harmful.

### 4.5 Self and mutual inductance

**Definition.** **Self-inductance** L: ε = −L dI/dt, NΦ = LI (henry, H). **Mutual inductance** M: ε₂ = −M dI₁/dt.

**Key facts**
1. Long solenoid: L = μ₀ n² A l (= μ₀N²A/l).
2. Energy in an inductor: U = ½ L I².
3. Two coaxial solenoids: M = μ₀ n₁ n₂ π r₁² l.
4. L is analogous to mass (inertia) of current.
5. Series: L = L₁ + L₂ (no coupling).

**Worked example.** Solenoid, N = 1000, A = 4 × 10⁻⁴ m², l = 0.5 m: L = 4π × 10⁻⁷ × 10⁶ × 4 × 10⁻⁴/0.5 = 5.03 × 10⁻⁴/0.5 = 1.0 × 10⁻³ H = 1 mH. If I falls 2 A → 0 in 0.01 s: ε = 10⁻³ × 2/0.01 = 0.2 V.

**Common errors.** Using n (per metre) and N (total) interchangeably.

### 4.6 Alternating currents; peak and RMS values

**Definition.** AC varies sinusoidally: I = I₀ sin ωt, V = V₀ sin ωt. **RMS value** is the DC value that produces the same heating: I_rms = I₀/√2 = 0.707 I₀.

**Key facts**
1. V_rms = V₀/√2; mean value over a full cycle = 0; over half cycle = 2I₀/π = 0.637 I₀.
2. ω = 2πf; mains 220 V rms → V₀ = 311 V, f = 50 Hz in India.
3. Meters read rms.

**Worked example.** V_rms = 220 V → V₀ = 220 × 1.414 = 311 V.

**Common errors.** Quoting 220 V as the peak.

### 4.7 Reactance and impedance

**Definition.** **Reactance** is the opposition of L or C to AC: X_L = ωL, X_C = 1/(ωC). **Impedance** Z is the total opposition of a circuit: Z = V_rms/I_rms.

**Key facts**
1. Pure R: V and I in phase. Pure L: V leads I by π/2. Pure C: I leads V by π/2.
2. X_L rises with f; X_C falls with f; the capacitor blocks DC.
3. Series LCR: Z = √[R² + (X_L − X_C)²]; tan φ = (X_L − X_C)/R.

**Worked example.** L = 0.5 H at f = 50 Hz: X_L = 2π × 50 × 0.5 = 157 Ω. C = 20 μF: X_C = 1/(314 × 20 × 10⁻⁶) = 1/6.28 × 10⁻³ = 159 Ω.

**Common errors.** Adding R, X_L, X_C arithmetically.

> **🧠 Mnemonic — phase in L and C circuits**
> **ELI the ICE man**
> ELI — in an inductor (L) the voltage E leads current I
> ICE — in a capacitor (C) the current I leads voltage E
> *Why it sticks:* a standard, rhythmic phrase.

### 4.8 LC oscillations (qualitative)

**Definition.** A charged capacitor discharged through an inductor produces oscillating charge and current at natural frequency ω₀ = 1/√(LC).

**Key facts**
1. Energy shuttles between the capacitor's electric field (½Q²/C) and the inductor's magnetic field (½LI²).
2. Total energy is constant (in the ideal case).
3. Analogue of a mass–spring oscillator (L ↔ m, 1/C ↔ k).

**Worked example.** L = 1 mH, C = 10 μF: ω₀ = 1/√(10⁻³ × 10⁻⁵) = 1/√(10⁻⁸) = 10⁴ rad s⁻¹; f = ω/2π = 1592 Hz.

**Common errors.** Believing oscillations persist indefinitely in real circuits (resistance damps them).

### 4.9 LCR series circuit, resonance

**Definition.** At **resonance** X_L = X_C, so Z = R (minimum), current is maximum, and the circuit is purely resistive.

**Key facts**
1. ω₀ = 1/√(LC), f₀ = 1/(2π√LC).
2. **Quality factor** Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C); sharpness of resonance.
3. Bandwidth Δω = R/L; Q = ω₀/Δω.
4. Uses: radio tuning.

**Worked example.** R = 10 Ω, L = 1 H, C = 100 μF: ω₀ = 1/√(1 × 10⁻⁴) = 100 rad s⁻¹; Q = (1/10)√(1/10⁻⁴) = 0.1 × 100 = 10.

**Common errors.** Saying impedance is infinite at series resonance (it is minimum).

### 4.10 Power in AC circuits and power factor

**Definition.** Average power P = V_rms I_rms cos φ; cos φ = R/Z is the **power factor**.

**Key facts**
1. Pure L or C: cos φ = 0, P = 0.
2. Apparent power = V_rms I_rms (VA).
3. At resonance cos φ = 1.

**Worked example.** V = 200 V, I = 5 A, φ = 60°: P = 200 × 5 × 0.5 = 500 W.

**Common errors.** Using peak values in P = VI cos φ.

### 4.11 Wattless current

**Definition.** The component of current I sin φ (90° out of phase with V) contributes no net power, hence **wattless (idle) current**.

**Key facts**
1. Occurs in pure L or C branches.
2. Component carrying power: I cos φ.
3. Wasted heating loss is still I²R in wires.

**Worked example.** I = 10 A, φ = 90°: wattless component = 10 A; power = 0.

**Common errors.** Saying no current flows (it does, but its mean power is zero).

### 4.12 AC generator and transformer

**Definition.** An **AC generator** converts mechanical energy to electrical by rotating a coil in B: ε = NBAω sin ωt. A **transformer** changes AC voltage using mutual induction.

**Key facts**
1. Ideal transformer: V_s/V_p = N_s/N_p = I_p/I_s.
2. Step-up: N_s > N_p; step-down: N_s < N_p.
3. Efficiency η = P_out/P_in; losses: copper loss, iron loss (eddy, hysteresis), flux leakage, humming.
4. Works only on AC.

**Worked example.** Step-down 2200 V → 220 V, secondary current 20 A: N_p/N_s = 10; I_p = 20/10 = 2 A. Power = 220 × 20 = 4400 W = 2200 × 2.

**Common errors.** Thinking a transformer raises power along with voltage.

> **🧠 Mnemonic — transformer losses**
> **FICH**
> F — Flux leakage
> I — Iron (eddy and hysteresis) loss
> C — Copper loss (I²R)
> H — Humming (magnetostriction)
> *Why it sticks:* "FICH" – think "fish out of power".

---

## Unit V — Electromagnetic Waves
*(Chapter: Electromagnetic Waves)*

### 5.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt is the term Maxwell added to Ampere's law, arising from a changing electric field, so that ∮B·dl = μ₀(I_c + I_d).

**Key facts**
1. It resolves the inconsistency of Ampere's law for a charging capacitor: between the plates conduction current is zero but I_d = I_c.
2. It is not a flow of charge.
3. Maxwell's four equations: Gauss (E), Gauss (B), Faraday, Ampere–Maxwell.

**Worked example.** A capacitor charging with I_c = 2 A in the wires has I_d = 2 A in the gap; the B-field at radius r is the same as if a conduction current flowed.

**Common errors.** Thinking displacement current is current carried by electrons.

### 5.2 Electromagnetic waves and their characteristics (qualitative)

**Definition.** **Electromagnetic waves** are coupled oscillating electric and magnetic fields propagating through space, produced by accelerated charges.

**Key facts**
1. Speed in vacuum c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.
2. E₀/B₀ = c; in a medium v = c/n.
3. No medium needed; carry energy and momentum (p = U/c).
4. E and B oscillate in phase.
5. Energy density shared equally: ½ε₀E² = B²/2μ₀.
6. Intensity I = ½ε₀E₀²c.

**Worked example.** E₀ = 60 V m⁻¹: B₀ = E₀/c = 60/(3 × 10⁸) = 2 × 10⁻⁷ T.

**Common errors.** Believing EM waves need a medium or are deflected by fields.

### 5.3 Transverse nature

**Definition.** E, B and the direction of propagation are mutually perpendicular: E × B points along propagation.

**Key facts**
1. The wave is transverse, so it can be polarised.
2. If the wave travels along +x with E along +y, B is along +z.

**Worked example.** Wave moving along +z with E along +x: direction of B from E × B ∥ z → B along +y (x̂ × ŷ = ẑ).

**Common errors.** Placing E and B parallel.

### 5.4 The electromagnetic spectrum from radio waves to gamma rays and its uses

**Definition.** The EM spectrum arranges waves by wavelength/frequency, all travelling at c.

**Key facts**
1. Order (long λ to short): radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.
2. Radio (λ > 0.1 m): broadcasting, communication. Microwave (1 mm – 0.1 m): radar, ovens, satellite. Infrared (700 nm – 1 mm): remote controls, heat, night vision, physical therapy. Visible (400–700 nm). UV (1 nm – 400 nm): sterilisation, LASIK, ozone absorbs. X-rays (10⁻³ – 10 nm): medical imaging. Gamma (< 10⁻³ nm): cancer therapy, nuclear.
3. Energy E = hf increases with frequency.

**Worked example.** Frequency of 600 nm light: f = c/λ = 3 × 10⁸ / 6 × 10⁻⁷ = 5 × 10¹⁴ Hz.

**Common errors.** Thinking radio waves travel slower than light.

> **🧠 Mnemonic — EM spectrum order (long to short wavelength)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-ray
> G — Gamma
> *Why it sticks:* a vivid sentence; reverse for increasing wavelength.

---

## Unit VI — Optics
*(Chapters: Ray Optics and Optical Instruments; Wave Optics)*

### 6.1 Reflection at spherical mirrors

**Definition.** A **spherical mirror** is a part of a reflecting sphere; **focal length** f = R/2 (R = radius of curvature).

**Key facts**
1. Mirror formula: 1/v + 1/u = 1/f.
2. Magnification m = −v/u = h′/h.
3. **Cartesian sign convention:** distances measured from the pole; along incident light is +; against is −. Concave mirror f < 0, convex f > 0.
4. Paraxial rays only; spherical aberration otherwise.

**Worked example.** Concave mirror f = −15 cm, object at u = −20 cm: 1/v = 1/f − 1/u = −1/15 + 1/20 = (−4 + 3)/60 = −1/60, v = −60 cm; m = −v/u = −(−60)/(−20) = −3 (real, inverted, 3× enlarged).

**Common errors.** Using positive u for real objects; mixing sign conventions.

### 6.2 Refraction

**Definition.** **Refraction** is the bending of light as it passes between media. **Snell's law:** n₁ sin i = n₂ sin r; n = c/v.

**Key facts**
1. Refractive index n₂₁ = n₂/n₁ = v₁/v₂.
2. Frequency stays the same; speed and wavelength change (λ_medium = λ/n).
3. Apparent depth = real depth/n; normal shift of a slab: t(1 − 1/n).
4. Lateral shift in a slab: d = t sin(i − r)/cos r.

**Worked example.** Light passes from air to glass (n = 1.5) at i = 30°: sin r = sin 30°/1.5 = 0.5/1.5 = 0.333; r = 19.5°. Coin at 6 cm depth in water (n = 4/3): apparent depth = 6/(4/3) = 4.5 cm.

**Common errors.** Believing frequency changes in a medium.

### 6.3 Total internal reflection and optical fibres

**Definition.** **Total internal reflection (TIR)** occurs when light travels from a denser to a rarer medium at an angle beyond the **critical angle** C: sin C = n₂/n₁ (=1/n against air).

**Key facts**
1. Two conditions: denser → rarer; i > C.
2. Applications: diamond brilliance, prisms in binoculars, mirage, **optical fibre** (core of high n, cladding of low n) used for communication and endoscopy.
3. Acceptance condition: signal low-loss, no EM interference.

**Worked example.** Glass n = 1.5: sin C = 1/1.5 = 0.667, C = 41.8°. Water (n = 1.33): C = 48.8°.

**Common errors.** Applying TIR from rarer to denser.

### 6.4 Refraction at spherical surfaces

**Definition.** For a spherical surface separating media n₁ and n₂: n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. R is positive when the centre is on the outgoing side.
2. Magnification m = n₁ v / (n₂ u).
3. Reduces to the flat surface (R = ∞) apparent depth formula.

**Worked example.** Glass sphere (n = 1.5, R = 10 cm) with object in air at u = −30 cm: 1.5/v − 1/(−30) = (1.5 − 1)/10 → 1.5/v = 0.05 − 0.0333 = 0.0167; v = 90 cm.

**Common errors.** Wrong sign for R.

### 6.5 Lenses

**Definition.** A **lens** is a transparent refracting medium bounded by two spherical surfaces. **Convex** lens converges; **concave** diverges (in air).

**Key facts**
1. Principal focus, optical centre, focal length f.
2. Convex f > 0, concave f < 0.
3. Ray rules: ray through optical centre undeviated; parallel ray passes through focus.
4. Convex lens image types depend on object position (beyond 2f: real, inverted, diminished; at 2f: same size; between f and 2f: enlarged real; within f: virtual, erect, enlarged).

**Worked example.** An object at 2f from a convex lens: image at 2f on the other side, real, inverted, same size.

**Common errors.** Calling every convex lens “magnifying” regardless of object distance.

### 6.6 Thin lens formula

**Definition.** 1/v − 1/u = 1/f for a thin lens.

**Key facts**
1. Linear magnification m = v/u.
2. Sign convention as for mirrors, measured from the optical centre.
3. Note the minus sign: 1/v − 1/u (mirrors have a plus).

**Worked example.** f = +10 cm, u = −15 cm: 1/v = 1/10 − 1/15 = (3 − 2)/30 = 1/30; v = 30 cm; m = v/u = 30/(−15) = −2 (real, inverted, double size).

**Common errors.** Using 1/v + 1/u for lenses.

> **🧠 Mnemonic — mirror vs lens formula signs**
> **"Mirror Plus, Lens Minus"**
> Mirror: 1/v + 1/u = 1/f
> Lens: 1/v − 1/u = 1/f
> *Why it sticks:* M-P / L-M, one sign each.

### 6.7 Lensmaker's formula

**Definition.** 1/f = (n − 1)(1/R₁ − 1/R₂) for a thin lens of refractive index n (relative to its surroundings).

**Key facts**
1. For a double-convex lens R₁ > 0, R₂ < 0.
2. Immersion in a medium: replace n by n_lens/n_medium; a glass lens in water has a longer f; if n_medium > n_lens the lens behaves oppositely.
3. Equiconvex lens R₁ = R, R₂ = −R: f = R/[2(n−1)]; for n = 1.5 f = R.

**Worked example.** n = 1.5, R₁ = +20 cm, R₂ = −20 cm: 1/f = 0.5 × (1/20 + 1/20) = 0.5 × 0.1 = 0.05; f = 20 cm.

**Common errors.** Not reversing sign of R₂.

### 6.8 Magnification

**Definition.** **Linear magnification** m = h′/h = v/u (lens), −v/u (mirror). **Angular (magnifying power)** M = β/α, ratio of angles subtended.

**Key facts**
1. Simple magnifier: M = 1 + D/f (image at near point D = 25 cm), M = D/f (image at infinity).
2. m > 0 erect (virtual); m < 0 inverted (real).
3. Area magnification = m².

**Worked example.** f = 5 cm magnifier: M = 1 + 25/5 = 6 (near point), or 25/5 = 5 (relaxed eye).

**Common errors.** Mixing linear and angular magnification.

### 6.9 Power

**Definition.** **Power** P = 1/f (f in metres); unit dioptre (D). Convex positive, concave negative.

**Key facts**
1. Contact combination: P = P₁ + P₂.
2. Two lenses separated by d: P = P₁ + P₂ − d P₁P₂.

**Worked example.** f = +50 cm = 0.5 m → P = +2 D. Myopia correction with f = −40 cm → P = −2.5 D.

**Common errors.** Using f in cm.

### 6.10 Combination of thin lenses

**Definition.** Thin lenses in contact: 1/f = 1/f₁ + 1/f₂, P = P₁ + P₂, m = m₁ × m₂.

**Key facts**
1. Achromatic doublet: convex + concave of different materials with ω₁/f₁ + ω₂/f₂ = 0.
2. Image of first lens acts as object for the second.

**Worked example.** f₁ = +20 cm, f₂ = −30 cm in contact: 1/f = 1/20 − 1/30 = (3 − 2)/60 = 1/60; f = 60 cm (convex), P = +1.67 D.

**Common errors.** Adding focal lengths directly.

### 6.11 Refraction through a prism

**Definition.** A prism deviates light: deviation δ = (i + e) − A.

**Key facts**
1. At minimum deviation i = e, r₁ = r₂ = A/2: n = sin[(A + δ_min)/2]/sin(A/2).
2. Small-angle prism: δ = (n − 1)A.
3. Dispersion: n varies with wavelength (violet deviates most, red least). Angular dispersion = (n_v − n_r)A; dispersive power ω = (n_v − n_r)/(n_y − 1).
4. Rainbow: refraction, internal reflection, refraction; primary rainbow red outermost (42°), violet inner (40°).

**Worked example.** A = 60°, δ_min = 30°: n = sin 45°/sin 30° = 0.707/0.5 = 1.414.

**Common errors.** Taking δ = i + e without subtracting A.

> **🧠 Mnemonic — colours of the spectrum**
> **VIBGYOR**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* standard acronym; violet bends most, red least.

### 6.12 Microscopes and astronomical telescopes and their magnifying powers

**Definition.** A **compound microscope** has an objective (short f₀) and eyepiece (f_e); an **astronomical telescope** has a large-aperture objective and a smaller eyepiece.

**Key facts**
1. Microscope: M = m₀ m_e = (v₀/|u₀|)(1 + D/f_e) (final image at D); at infinity M ≈ (L/f₀)(D/f_e), L = tube length.
2. Telescope (normal adjustment): M = f₀/f_e; tube length L = f₀ + f_e.
3. Near-point adjustment: M = (f₀/f_e)(1 + f_e/D).
4. Resolving power: telescope RP = D_a/1.22λ; microscope RP = 2n sin θ/1.22λ.
5. Reflecting telescopes avoid chromatic aberration.

**Worked example.** Telescope f₀ = 100 cm, f_e = 5 cm: M = 20; L = 105 cm. Microscope L = 15 cm, f₀ = 1 cm, f_e = 5 cm: M ≈ (15/1)(25/5) = 75.

**Common errors.** Forgetting the final-image-at-infinity condition.

### 6.13 Huygens' principle

**Definition.** **Huygens' principle:** each point on a wavefront is a source of secondary wavelets; the new wavefront is the forward envelope of the wavelets after time t.

**Key facts**
1. Wavefront: locus of points with the same phase.
2. Shapes: point source → spherical; distant source → plane; cylindrical source → cylindrical.
3. Rays are perpendicular to wavefronts.
4. Explains reflection, refraction, interference and diffraction.

**Worked example.** For a source 1 m away spreading over a small aperture, the wavefront is nearly planar.

**Common errors.** Saying wavelets propagate backwards.

### 6.14 Reflection and refraction of plane waves

**Definition.** Huygens' construction derives the laws: angle of incidence = angle of reflection; n₁ sin i = n₂ sin r.

**Key facts**
1. Reflection: λ, v, f unchanged.
2. Refraction: f unchanged, v and λ change; v₁/v₂ = sin i/sin r = n₂/n₁.
3. Denser medium: wave slows and bends toward the normal.

**Worked example.** Light of λ = 600 nm enters glass n = 1.5: λ′ = 600/1.5 = 400 nm; v = 3 × 10⁸/1.5 = 2 × 10⁸ m s⁻¹.

**Common errors.** Saying frequency decreases in glass.

### 6.15 Interference, Young's double slit and fringe width

**Definition.** **Interference** is the redistribution of energy when coherent waves superpose. **Young's double slit** gives bright and dark fringes.

**Key facts**
1. Constructive: path difference Δ = nλ; destructive: Δ = (n + ½)λ.
2. Intensity I = I₁ + I₂ + 2√(I₁I₂) cos φ; I_max/I_min = (a₁ + a₂)²/(a₁ − a₂)².
3. **Fringe width** β = λD/d; bright fringe position y_n = nλD/d.
4. Fringes are equally spaced; white light gives a central white fringe with coloured edges.
5. Sources must be coherent (same frequency, constant phase difference).
6. In a medium, β decreases to β/n; placing a slab t over one slit shifts the pattern by (n − 1) t D/d.

**Worked example.** λ = 600 nm, D = 1 m, d = 0.3 mm: β = 6 × 10⁻⁷ × 1/3 × 10⁻⁴ = 2 × 10⁻³ m = 2 mm. Intensity ratio 9:1 gives amplitude ratio 3:1, I_max/I_min = (3 + 1)²/(3 − 1)² = 16/4 = 4.

**Common errors.** Confusing intensity ratio with amplitude ratio; using d for D.

### 6.16 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of waves around obstacles of size comparable to λ.

**Key facts**
1. Minima at a sin θ = nλ (n = ±1, ±2, …).
2. Central maximum width = 2λD/a; it is twice as wide as other maxima.
3. Secondary maxima much less intense.
4. Fresnel distance z_F = a²/λ.
5. Contrast with interference: diffraction fringes are unequal in width and intensity.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 2 m: width = 2 × 5 × 10⁻⁷ × 2/2 × 10⁻⁴ = 2 × 10⁻² m = 2 cm.

**Common errors.** Using the double-slit formula for single slit minima.

### 6.17 Polarisation, plane polarised light, Brewster's law, Polaroids

**Definition.** **Polarisation** restricts the vibrations of the E-vector to one plane (**plane-polarised light**), proving that light is transverse.

**Key facts**
1. **Malus' law:** I = I₀ cos²θ; unpolarised light through a polariser: I = I₀/2.
2. **Brewster's law:** n = tan i_p; at the polarising angle reflected and refracted rays are perpendicular (i_p + r = 90°) and the reflected light is fully plane-polarised.
3. **Polaroids** are sheets transmitting one plane; uses in sunglasses, 3-D glasses, LCDs.
4. Polarisation by scattering also occurs (blue sky).

**Worked example.** Glass n = 1.732: i_p = tan⁻¹(1.732) = 60°. Light of intensity I₀ through polariser then analyser at 60°: I = (I₀/2) cos² 60° = I₀/2 × 1/4 = I₀/8.

**Common errors.** Polarising longitudinal waves (sound cannot be polarised).

---

## Unit VII — Dual Nature of Radiation and Matter
*(Chapter: Dual Nature of Radiation and Matter)*

### 7.1 Photoelectric effect

**Definition.** **Photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it.

**Key facts**
1. **Work function** φ₀: minimum energy to remove an electron (in eV).
2. **Threshold frequency** ν₀ = φ₀/h; no emission below ν₀ however intense.
3. **Stopping potential** V₀: retarding potential that stops the fastest electrons; eV₀ = K_max.
4. Photocurrent ∝ intensity (above threshold); K_max independent of intensity, depends on frequency; emission is instantaneous (< 10⁻⁹ s).
5. Typical work functions: Cs ≈ 2.1 eV, Na ≈ 2.3 eV, Zn ≈ 4.3 eV.

**Worked example.** φ₀ = 2.3 eV: ν₀ = 2.3 × 1.6 × 10⁻¹⁹ / 6.63 × 10⁻³⁴ = 3.68 × 10⁻¹⁹/6.63 × 10⁻³⁴ = 5.55 × 10¹⁴ Hz; λ₀ = 3 × 10⁸/5.55 × 10¹⁴ = 540 nm.

**Common errors.** Thinking brighter light of lower frequency liberates electrons.

### 7.2 Hertz and Lenard's observations

**Definition.** Hertz (1887) observed that UV light facilitates spark discharge; Lenard showed that the emitted particles were electrons (negative charge, e/m measured), and studied effects of potential and frequency.

**Key facts**
1. Photocurrent saturates at high accelerating voltage; it is zero at the stopping potential −V₀.
2. Photoelectric current ∝ intensity; V₀ ∝ frequency, independent of intensity.
3. Failure of the wave theory: no threshold, no instantaneity, K_max would depend on intensity.
4. Hallwachs and Lenard: negatively charged zinc plate loses charge under UV.

**Worked example.** If stopping potential for light of intensity I is 1.5 V, doubling the intensity leaves V₀ = 1.5 V (only the saturation current doubles).

**Common errors.** Saying that more intense light gives faster electrons.

### 7.3 Einstein's photoelectric equation

**Definition.** Einstein (1905): hν = φ₀ + K_max, i.e. K_max = hν − φ₀ = h(ν − ν₀) = eV₀.

**Key facts**
1. Each photon of energy E = hν = hc/λ interacts with a single electron.
2. V₀ vs ν is a straight line, slope h/e, intercept on the ν-axis = ν₀.
3. hc = 1240 eV nm, so E(eV) = 1240/λ(nm).
4. Verified by Millikan (1914).

**Worked example.** Light of 4000 Å on a metal with φ₀ = 2.0 eV: E = 1240/400 = 3.1 eV; K_max = 3.1 − 2.0 = 1.1 eV; V₀ = 1.1 V.

**Common errors.** Mixing J and eV in the same equation.

### 7.4 Particle nature of light

**Definition.** Light consists of quanta (**photons**), each of energy E = hν and momentum p = h/λ = E/c, rest mass zero.

**Key facts**
1. Photon intensity: number per unit area per second × energy.
2. Compton scattering also confirms this (qualitatively).
3. Photon travels at c; energy and momentum conserved in collisions.
4. Rate of photons from power P: N = P/(hν).

**Worked example.** A 100 W monochromatic source at λ = 500 nm: E = 1240/500 = 2.48 eV = 3.97 × 10⁻¹⁹ J; N = 100/3.97 × 10⁻¹⁹ = 2.5 × 10²⁰ photons s⁻¹.

**Common errors.** Giving photons a rest mass.

### 7.5 Matter waves and the de Broglie relation

**Definition.** **de Broglie relation:** a particle of momentum p has wavelength λ = h/p = h/(mv).

**Key facts**
1. For a charged particle accelerated through V: λ = h/√(2mqV); electron λ = 1.227/√V nm (V in volts), i.e. 12.27/√V Å.
2. Macroscopic objects: wavelengths negligibly small.
3. Davisson-Germer (1927) electron diffraction from nickel confirmed it.
4. Electron microscope uses this to get high resolution.

**Worked example.** Electron through 100 V: λ = 1.227/√100 = 0.1227 nm. A 0.1 kg ball at 10 m s⁻¹: λ = 6.63 × 10⁻³⁴/(0.1 × 10) = 6.63 × 10⁻³⁴ m (unobservable).

**Common errors.** Using non-relativistic λ for ultra-fast particles; forgetting p = mv.

---

## Unit VIII — Atoms and Nuclei
*(Chapters: Atoms; Nuclei)*

### 8.1 Alpha-particle scattering

**Definition.** In the **Geiger–Marsden experiment** (1909), α-particles from a radioactive source were scattered by a thin gold foil (~2.1 × 10⁻⁷ m).

**Key facts**
1. Most α-particles passed undeviated; a few (~1 in 8000) deflected by > 90°; some bounced back.
2. Impact parameter b and scattering angle θ: b = (kZe²cot(θ/2))/(½mv²) form; small b gives large deflection.
3. Distance of closest approach r₀ = (1/4πε₀)(2Ze²)/K.
4. Nuclear size ~10⁻¹⁵ m vs atom ~10⁻¹⁰ m.

**Worked example.** 5.5 MeV α-particle on gold (Z = 79): r₀ = 9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)²/(5.5 × 1.6 × 10⁻¹³) = 9 × 10⁹ × 158 × 2.56 × 10⁻³⁸/8.8 × 10⁻¹³ = 3.64 × 10⁻²⁷/8.8 × 10⁻¹³ = 4.1 × 10⁻¹⁵ m.

**Common errors.** Confusing the kinetic energy in joules with MeV.

### 8.2 Rutherford's model

**Definition.** **Rutherford's nuclear model:** the atom has a tiny, dense, positively charged nucleus containing nearly all the mass, with electrons orbiting like planets.

**Key facts**
1. Electron orbit: centripetal force = Coulomb force; K = e²/(8πε₀r), U = −e²/(4πε₀r), E = −e²/(8πε₀r).
2. Failures: an accelerated orbiting charge should radiate and spiral in; it cannot explain stable atoms or line spectra.
3. Rutherford scattering formula: N ∝ 1/sin⁴(θ/2).

**Worked example.** Hydrogen electron at r = 5.3 × 10⁻¹¹ m: K = 9 × 10⁹ × (1.6 × 10⁻¹⁹)²/(2 × 5.3 × 10⁻¹¹) = 2.3 × 10⁻²⁸/1.06 × 10⁻¹⁰ = 2.17 × 10⁻¹⁸ J = 13.6 eV; total energy −13.6 eV.

**Common errors.** Thinking the nucleus is large.

### 8.3 Bohr model and energy levels

**Definition.** **Bohr's postulates:** (1) electrons move in stationary circular orbits without radiating; (2) angular momentum is quantised: mvr = nh/2π; (3) emission/absorption on a jump: hν = E_i − E_f.

**Key facts**
1. r_n = n² a₀/Z, a₀ = 0.53 Å.
2. v_n = (Z/n) × 2.19 × 10⁶ m s⁻¹.
3. E_n = −13.6 Z²/n² eV.
4. Ground state of H: −13.6 eV; ionisation energy 13.6 eV; excitation energy of first excited state 10.2 eV.
5. Orbit radii ∝ n²; speeds ∝ 1/n; energies ∝ 1/n²; time period ∝ n³.
6. Limitations: fails for multi-electron atoms and cannot explain fine structure or intensities.

**Rules.** de Broglie explanation: 2πr = nλ.

**Worked example.** n = 3 for H: r₃ = 9 × 0.53 = 4.77 Å; E₃ = −13.6/9 = −1.51 eV; v₃ = 2.19 × 10⁶/3 = 7.3 × 10⁵ m s⁻¹.

**Common errors.** Applying −13.6/n² to multi-electron atoms.

### 8.4 Hydrogen spectrum

**Definition.** The hydrogen spectrum has discrete lines: 1/λ = R (1/n_f² − 1/n_i²), R = 1.097 × 10⁷ m⁻¹.

**Key facts**
1. **Lyman** (n_f = 1): ultraviolet. **Balmer** (n_f = 2): visible (Hα 656 nm). **Paschen** (n_f = 3), **Brackett** (4), **Pfund** (5): infrared.
2. Series limit: n_i = ∞.
3. Number of lines from n to ground: n(n − 1)/2.
4. Longest-λ line of a series: n_i = n_f + 1.

**Worked example.** Balmer first line (3 → 2): 1/λ = 1.097 × 10⁷(1/4 − 1/9) = 1.097 × 10⁷ × 5/36 = 1.524 × 10⁶; λ = 6.56 × 10⁻⁷ m = 656 nm. Lyman limit: 1/λ = R → λ = 91.2 nm.

**Common errors.** Reversing n_i and n_f giving negative values.

> **🧠 Mnemonic — hydrogen spectral series (n_f = 1 to 5)**
> **"Large Bears Perform Big Pushups"**
> L — Lyman (n_f = 1, UV)
> B — Balmer (n_f = 2, visible)
> P — Paschen (n_f = 3, IR)
> B — Brackett (n_f = 4, IR)
> P — Pfund (n_f = 5, IR)
> *Why it sticks:* the letters L-B-P-B-P are in order of n_f; Lyman is UV, Balmer visible, the rest infrared.

### 8.5 Composition and size of the nucleus

**Definition.** The nucleus contains protons (Z) and neutrons (N); mass number A = Z + N. Nuclides: ᴬ_ZX.

**Key facts**
1. **Isotopes:** same Z, different A; **isobars:** same A; **isotones:** same N.
2. Radius R = R₀ A^(1/3), R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m).
3. Nuclear density ≈ 2.3 × 10¹⁷ kg m⁻³, independent of A.
4. Mass unit: 1 u = 1.66 × 10⁻²⁷ kg.
5. Neutron discovered by Chadwick (1932).

**Worked example.** ⁶⁴Cu: R = 1.2 × 64^(1/3) = 1.2 × 4 = 4.8 fm.

**Common errors.** Thinking nuclear density varies with size.

> **🧠 Mnemonic — isotope, isobar, isotone**
> **"Isotope = same Protons; Isobar = same Bulk (A); Isotone = same Neutrons"**
> Iso-top-e → same Z
> Iso-bar → same mass number
> Iso-ton-e → same N
> *Why it sticks:* the letter "p" of isotoPe, "b" of isoBar-bulk, and "n" in isotoNe cue the quantity shared.

### 8.6 Mass-energy relation

**Definition.** Einstein: E = mc²; mass m is equivalent to energy.

**Key facts**
1. 1 u c² = 931.5 MeV.
2. Energy released in a reaction (Q-value) = (mass of reactants − mass of products) c².
3. Used for nuclear energy.

**Worked example.** Convert 0.002 u: E = 0.002 × 931.5 = 1.863 MeV.

**Common errors.** Mixing kg and u.

### 8.7 Mass defect

**Definition.** **Mass defect** Δm = [Z m_p + (A − Z) m_n] − M_nucleus.

**Key facts**
1. It is always positive for stable nuclei.
2. m_p = 1.00728 u; m_n = 1.00866 u.
3. Binding energy BE = Δm × 931.5 MeV.

**Worked example.** Deuterium: nuclear masses m_p + m_n = 1.00728 + 1.00866 = 2.01594 u; M_d = 2.01355 u; Δm = 0.00239 u; BE = 0.00239 × 931.5 = 2.23 MeV.

**Common errors.** Using atomic mass without accounting for electrons.

### 8.8 Binding energy per nucleon and its variation with mass number

**Definition.** **Binding energy per nucleon** = BE/A, a measure of nuclear stability.

**Key facts**
1. Rises rapidly for light nuclei, peaks near ⁵⁶Fe (~8.75 MeV; average 8.5 MeV over the broad plateau, A 30–170), then falls slowly to ~7.6 MeV for uranium.
2. ⁴He is unusually stable (7.07 MeV per nucleon).
3. Explains why fusion of light nuclei and fission of heavy nuclei both release energy.

**Worked example.** ⁴He: BE = 28.3 MeV, per nucleon 28.3/4 = 7.07 MeV.

**Common errors.** Saying the maximum is at uranium.

### 8.9 Nuclear fission and fusion

**Definition.** **Fission:** splitting of a heavy nucleus (e.g. ²³⁵U) into two medium ones when it absorbs a neutron: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV. **Fusion:** combining light nuclei, e.g. ²H + ²H → ³He + n + 3.27 MeV.

**Key facts**
1. Chain reaction; moderator (graphite, heavy water), control rods (cadmium, boron), coolant.
2. Fusion needs ~10⁷–10⁸ K temperature (Coulomb barrier); powers the Sun (proton–proton cycle: 4¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV).
3. Energy per nucleon: fusion releases more per unit mass than fission.
4. Radioactivity: N = N₀e^(−λt); T½ = 0.693/λ; mean life τ = 1/λ; activity R = λN.

**Worked example.** Half-life 10 days, 64 g sample after 40 days: n = 4, N = 64/2⁴ = 4 g.

**Common errors.** Saying fusion happens at room temperature.

> **🧠 Mnemonic — fission vs fusion**
> **"Fission = Fragments (heavy splits); Fusion = Fuse (light joins)"**
> Fission — heavy nucleus splits, e.g. U-235
> Fusion — light nuclei join, e.g. H → He in stars
> *Why it sticks:* the initial F of "Fragments" and "Fuse" match the two words.

---

## Unit IX — Electronic Devices
*(Chapter: Semiconductor Electronics)*

### 9.1 Energy bands in conductors, semiconductors and insulators (qualitative)

**Definition.** In solids atomic levels broaden into **bands**: the filled **valence band** (VB) and the empty/partly filled **conduction band** (CB), separated by the **energy gap** E_g.

**Key facts**
1. Conductors: CB and VB overlap (E_g = 0).
2. Semiconductors: E_g < ~3 eV (Si 1.1 eV; Ge 0.7 eV).
3. Insulators: E_g > ~3 eV (diamond ≈ 5.4 eV).
4. Semiconductor resistivity falls with temperature (negative α).

**Worked example.** The longest wavelength absorbed by Si: λ = 1240/1.1 = 1127 nm.

**Common errors.** Saying semiconductors have no gap.

### 9.2 Intrinsic and extrinsic semiconductors

**Definition.** **Intrinsic** semiconductors are pure (n_e = n_h = n_i). **Extrinsic** ones are doped.

**Key facts**
1. **n-type:** pentavalent donor (P, As, Sb); majority carriers electrons.
2. **p-type:** trivalent acceptor (B, Al, In, Ga); majority holes.
3. Mass-action: n_e n_h = n_i².
4. Both types electrically neutral overall.
5. Total current I = I_e + I_h.

**Worked example.** n_i = 1.5 × 10¹⁶ m⁻³; n-type with n_e = 5 × 10²² m⁻³: n_h = n_i²/n_e = 2.25 × 10³²/5 × 10²² = 4.5 × 10⁹ m⁻³.

**Common errors.** Believing n-type is negatively charged.

> **🧠 Mnemonic — dopant valency**
> **"Five gives N, Three gives P"** (Pentavalent → n-type; Trivalent → p-type)
> N-type — five valence electrons (P, As, Sb)
> P-type — three valence electrons (B, Al, Ga, In)
> *Why it sticks:* the number of letters: "Five-N-" rhymes with "Three-P-".

### 9.3 p-n junction

**Definition.** A **p-n junction** is formed by joining p-type and n-type semiconductors.

**Key facts**
1. Diffusion of carriers produces the **depletion region** with immobile ions and a **barrier potential** (~0.7 V Si, ~0.3 V Ge).
2. Drift current opposes diffusion current; equilibrium reached.
3. Forward bias: barrier narrows; reverse: widens.

**Worked example.** Barrier potential 0.7 V across a depletion width 1 μm gives field E = 0.7/10⁻⁶ = 7 × 10⁵ V m⁻¹.

**Common errors.** Saying that a free electron current flows in the depletion region at equilibrium.

### 9.4 Semiconductor diode and I-V characteristics in forward and reverse bias

**Definition.** A **diode** is a p-n junction; forward bias = p to + terminal.

**Key facts**
1. Forward: negligible current below knee/threshold voltage (Si 0.7 V, Ge 0.3 V), then rapid rise; dynamic resistance r = ΔV/ΔI.
2. Reverse: small reverse saturation current (μA for Si ~ nA); breakdown at high reverse voltage.
3. Diode current I = I₀(e^(eV/kT) − 1).

**Worked example.** Forward: ΔV = 0.1 V, ΔI = 20 mA: r_d = 0.1/0.02 = 5 Ω.

**Common errors.** Treating a diode as ohmic.

### 9.5 Diode as a rectifier

**Definition.** A **rectifier** converts AC to DC using the diode's one-way conduction.

**Key facts**
1. Half-wave: one diode; output frequency = input frequency; ripple high.
2. Full-wave: two diodes (centre-tapped) or bridge; output frequency = 2 × input.
3. A capacitor (or LC filter) smooths ripple.
4. Efficiency: half-wave ≈ 40.6%; full-wave ≈ 81.2% (theoretical).

**Worked example.** 50 Hz input: half-wave ripple frequency 50 Hz; full-wave 100 Hz.

**Common errors.** Saying the full-wave output is pure DC without a filter.

### 9.6 Special purpose diodes — LED, photodiode, solar cell, Zener diode and its use as a voltage regulator

**Definition.** **LED:** forward-biased p-n junction that emits light on recombination. **Photodiode:** operated in reverse bias; current rises with illumination. **Solar cell:** unbiased junction generating emf from light. **Zener diode:** heavily doped diode operated in reverse breakdown.

**Key facts**
1. LED: made of GaAs, GaP, GaAsP; photon energy hν ≈ E_g; colour set by E_g; low power, long life.
2. Photodiode: needs photon energy ≥ E_g; used as a detector or for optical switching.
3. Solar cell: no bias; generates e.m.f. (~0.5–0.8 V); large-area, often Si or GaAs.
4. Zener: breakdown voltage V_Z by tunnelling (< 5 V) or avalanche (> 5 V); in regulator, series R_s and Zener in parallel with load: V_out = V_Z constant.

**Rules.** Regulator: R_s = (V_in − V_Z)/(I_Z + I_L).

**Worked example.** V_in = 15 V, V_Z = 9 V, I_L = 20 mA, I_Z = 10 mA: R_s = (15 − 9)/(0.030) = 200 Ω.

**Common errors.** Operating a Zener in forward bias as a regulator.

> **🧠 Mnemonic — bias of special diodes**
> **"LEDs go Forward, Photodiodes and Zeners go Reverse; Solar cells need none"**
> LED — forward bias
> Photodiode — reverse bias
> Zener — reverse breakdown
> Solar cell — no external bias
> *Why it sticks:* Light emission is "forward-looking"; detectors and regulators work against the flow.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | three properties of charge | CAQ | C — Conserved (isolated system total constant); A — Additive (scalar sum); Q — Quantised (q = ne) |
| 2 | properties of field lines | SNIPE | S — Start on +, end on − (Source/Sink); N — Never cross; I — Indicate strength by density; P — Perpendicular to conductor surface; E — Everywhere tangent gives E-direction (no closed loops) |
| 3 | Gauss results by geometry | LSP — Line, Sheet, Point | L — Line: E ∝ 1/r; S — Sheet: E constant; P — Point/shell/sphere: E ∝ 1/r² |
| 4 | capacitors are opposite to resistors | "Capacitors are Contrary" | Series capacitors → reciprocal sum (like resistors in parallel); Parallel capacitors → direct sum (like resistors in series) |
| 5 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 6 | Kirchhoff's two laws | JL — Junction-Charge, Loop-Energy | J — Junction rule → conservation of charge; L — Loop rule → conservation of energy |
| 7 | Fleming's left-hand rule (motor) | FCM — Field, Current, Motion | F — First finger = Field (B); C — seCond finger = Current (I); M — thuMb = Motion (force) |
| 8 | three elements of Earth's magnetism | DID | D — Declination; I — Inclination (dip); D — (horizontal component, B_H) — Directive force |
| 9 | three types of magnetic material | "DiaPaFe: Dia repels, Para pulls weakly, Ferro pulls strongly" | Dia — χ negative (repelled); Para — χ small positive; Ferro — χ large positive, domains, Curie temperature |
| 10 | phase in L and C circuits | ELI the ICE man | ELI — in an inductor (L) the voltage E leads current I; ICE — in a capacitor (C) the current I leads voltage E |
| 11 | transformer losses | FICH | F — Flux leakage; I — Iron (eddy and hysteresis) loss; C — Copper loss (I²R); H — Humming (magnetostriction) |
| 12 | EM spectrum order (long to short wavelength) | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-ray; G — Gamma |
| 13 | mirror vs lens formula signs | "Mirror Plus, Lens Minus" | Mirror: 1/v + 1/u = 1/f; Lens: 1/v − 1/u = 1/f |
| 14 | colours of the spectrum | VIBGYOR | V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red |
| 15 | hydrogen spectral series (n_f = 1 to 5) | "Large Bears Perform Big Pushups" | L — Lyman (n_f = 1, UV); B — Balmer (n_f = 2, visible); P — Paschen (n_f = 3, IR); B — Brackett (n_f = 4, IR); P — Pfund (n_f = 5, IR) |
| 16 | isotope, isobar, isotone | "Isotope = same Protons; Isobar = same Bulk (A); Isotone = same Neutrons" | Iso-top-e → same Z; Iso-bar → same mass number; Iso-ton-e → same N |
| 17 | fission vs fusion | "Fission = Fragments (heavy splits); Fusion = Fuse (light joins)" | Fission — heavy nucleus splits, e.g. U-235; Fusion — light nuclei join, e.g. H → He in stars |
| 18 | dopant valency | "Five gives N, Three gives P"** (Pentavalent → n-type; Trivalent → p-type) | N-type — five valence electrons (P, As, Sb); P-type — three valence electrons (B, Al, Ga, In) |
| 19 | bias of special diodes | "LEDs go Forward, Photodiodes and Zeners go Reverse; Solar cells need none" | LED — forward bias; Photodiode — reverse bias; Zener — reverse breakdown; Solar cell — no external bias |

---

## Sources
- Physics Part I and Part II, Class XII, NCERT (rationalised edition), chapters 1-14 in NCERT order.
- Constants: standard NCERT-rounded CODATA values as listed in "How to use these notes".

> ⚠️ Unverified — UPMSP unit weightage, the internal split of the 30 practical marks, and whether the 2025-26-labelled Physics syllabus is unchanged for 2026-27 are not established in the parent syllabus file; none is asserted here. Chapter-to-sub-topic mapping follows NCERT order.

- Parent syllabus: `../UP_Class-12_Science-PCB.md` §3.2 (UPMSP Physics, code 151).
