---
notes_for: school|CISCE|Class-12|Science-PCM+Science-PCB
board: CISCE
level: Class 12 (ISC)
subject: Physics (861)
textbook: ISC Physics Class 12 (Nootan / Kumar & Mittal); H.C. Verma Concepts of Physics Vol. 2; NCERT Physics Part I & II (supplement)
session: 2026-27
mnemonic_count: 19
last_written: 2026-10-15
---

# CISCE ISC Class 12 — Physics (861): Complete Study Notes

*Based on the syllabus in `../CISCE_Class-12_Science-PCM.md` (section 3.1) and `../CISCE_Class-12_Science-PCB.md` (section 3.2, which points to the PCM file; the Physics syllabus is identical for both streams).*

## How to use these notes

Each of the 10 syllabus units is a `##` section; each sub-topic named in the unit's sub-topic list has its own `###` heading in syllabus order. Blocks: Definition, Key facts, Rules, Worked example, Common errors and (where there is a list or sequence) a mnemonic. All mnemonics are collected in the Master List. Constants: e = 1.6×10⁻¹⁹ C, k = 9×10⁹ N m² C⁻², ε₀ = 8.85×10⁻¹² C² N⁻¹ m⁻², μ₀ = 4π×10⁻⁷ T m A⁻¹, c = 3×10⁸ m s⁻¹, h = 6.63×10⁻³⁴ J s, mₑ = 9.1×10⁻³¹ kg, 1 u = 931.5 MeV/c², R_H = 1.097×10⁷ m⁻¹.

> ⚠️ Unverified — The per-unit marks in the syllabus file are indicative (aggregator tables), not from the Council's own document. The content below follows the standard ISC/NCERT treatment.

---

## Unit 1 — Electrostatics

### 1.1 Coulomb's law and superposition

**Definition.** **Coulomb's law:** the force between two point charges at rest is proportional to the product of the charges, inversely proportional to the square of their separation, and acts along the line joining them. **Superposition:** the net force on a charge is the vector sum of the forces due to each other charge taken alone.

**Key facts**
1. F = q₁q₂ / (4πε₀r²) = 9×10⁹ q₁q₂/r² (vacuum). In a medium F = F_vac/K (K = dielectric constant).
2. Charge is quantised (q = ne), conserved and additive.
3. Force is central, conservative and obeys Newton's third law.
4. Electric force between two protons is about 10³⁶ times the gravitational force.

**Rules.** For several charges, F = ΣFᵢ (vector sum). Three charges on a line: resolve signs carefully; in 2-D, resolve into components.

**Worked example.** Two 2 µC charges, 30 cm apart: F = 9×10⁹ × (2×10⁻⁶)² / (0.3)² = 9×10⁹ × 4×10⁻¹² / 0.09 = 0.4 N, repulsive.

**Common errors**
- Not converting cm to m or µC to C.
- Adding forces as scalars instead of vectors.

> **🧠 Mnemonic — Charge-interaction rule**
> **LR-UA**
> L R — Like Repel
> U A — Unlike Attract
> *Why it sticks:* two letter pairs, the same rule as magnets.

### 1.2 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge (test charge → 0): E = F/q₀, unit N C⁻¹ = V m⁻¹. **Field lines** are curves whose tangent gives the direction of E.

**Key facts**
1. Point charge: E = q/(4πε₀r²), radial.
2. Lines start on + and end on −; never cross; never form closed loops; density ∝ field strength; lines are normal to a conductor's surface.
3. Dipole axial field: E = 2kp/r³ (far); equatorial: E = kp/r³ (opposite to p).
4. Dipole moment p = q × 2a, from − to +.

**Rules.** Superposition: E = ΣEᵢ.

**Worked example.** E at 0.5 m from 5 µC: E = 9×10⁹ × 5×10⁻⁶ / 0.25 = 1.8×10⁵ N C⁻¹.

**Common errors**
- Thinking lines are particle paths (they are not, except for special cases).
- Forgetting that axial field of a dipole is twice the equatorial one.

### 1.3 Electric flux

**Definition.** **Electric flux** through a surface is Φ = ∮E·dS = EA cosθ, where θ is the angle between E and the area vector (normal). Unit: N m² C⁻¹.

**Key facts**
1. Scalar; sign + for outward lines, − for inward.
2. Maximum when surface is perpendicular to E; zero when parallel.
3. Total flux through a closed surface = q_enc/ε₀.

**Worked example.** Square plate of side 10 cm in a uniform field 500 N C⁻¹ at 60° to the normal: Φ = 500 × 0.01 × cos60° = 2.5 N m² C⁻¹.

**Common errors**
- Using the angle with the surface instead of the normal.

### 1.4 Gauss's law and applications (spherical, cylindrical, planar symmetry)

**Definition.** **Gauss's law:** the total electric flux through any closed surface equals 1/ε₀ times the net charge enclosed: ∮E·dS = q_enc/ε₀.

**Key facts**
1. Infinite line charge (density λ): E = λ/(2πε₀r).
2. Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance; charged conducting surface: E = σ/ε₀.
3. Two parallel opposite sheets: E = σ/ε₀ between, 0 outside.
4. Uniformly charged thin spherical shell: outside E = kq/r², on the surface kq/R², inside 0.
5. Solid non-conducting sphere: inside E = kqr/R³; outside kq/r².

**Rules.** Choose a Gaussian surface with symmetry so that E is constant over it; only enclosed charge counts, but E is due to all charges.

**Worked example.** Infinite sheet with σ = 8.85×10⁻⁸ C m⁻²: E = σ/2ε₀ = 8.85×10⁻⁸/(2 × 8.85×10⁻¹²) = 5×10³ N C⁻¹.

**Common errors**
- Using q_enc = total charge for a point inside a shell.
- Applying the plane-sheet result σ/2ε₀ to a conductor surface (σ/ε₀).

> **🧠 Mnemonic — Field of symmetric charge distributions (which power of r)**
> **PLS = 2, 1, 0**
> P — Point (and sphere outside): E ∝ 1/r²
> L — Line: E ∝ 1/r
> S — Sheet: E independent of r (power 0)
> *Why it sticks:* P-L-S counts down 2, 1, 0 as symmetry spreads the charge.

### 1.5 Electric potential and potential energy

**Definition.** **Potential** at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q₀, unit volt = J C⁻¹. **Potential energy** of two charges: U = kq₁q₂/r.

**Key facts**
1. V (point charge) = kq/r; scalar, so V = ΣVᵢ.
2. Dipole: V (axial) = kp/r²; V on the equatorial line = 0.
3. Potential energy of a system of charges = work done in assembling it.
4. Work done by field moving q from A to B = q(V_A − V_B); independent of path (conservative).
5. 1 eV = 1.6×10⁻¹⁹ J.

**Worked example.** Potential energy of 2 µC and −3 µC separated by 0.1 m: U = 9×10⁹ × (2×10⁻⁶)(−3×10⁻⁶)/0.1 = −0.54 J.

**Common errors**
- Dropping the sign of charges in U and V.
- Treating V like a vector.

### 1.6 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which every point is at the same potential.

**Key facts**
1. No work is done in moving a charge along it.
2. E is perpendicular to the surface and points toward decreasing V.
3. Point charge: concentric spheres; uniform field: parallel planes; surface of a conductor: equipotential.
4. Two equipotentials never intersect.
5. Closer spacing means stronger field.

**Common errors**
- Drawing equipotentials parallel to field lines.

### 1.7 Relation between E and V

**Definition.** The field is the negative gradient of potential: E = −dV/dr.

**Key facts**
1. In a uniform field E = V/d.
2. Unit equivalence: 1 N C⁻¹ = 1 V m⁻¹.
3. Negative sign: E points to falling potential.
4. V(r) = −∫E·dr.

**Worked example.** 100 V across plates 2 cm apart: E = 100/0.02 = 5000 V m⁻¹.

**Common errors**
- Reading E as zero where V = 0 (e.g. the dipole equatorial line, where E ≠ 0).

### 1.8 Dipole in a uniform electric field

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q a small distance 2a apart.

**Key facts**
1. Net force = 0; torque τ = p × E, magnitude pE sinθ.
2. Potential energy U = −pE cosθ; stable equilibrium at θ = 0 (U = −pE), unstable at θ = 180° (U = +pE).
3. Work done in rotating from θ₁ to θ₂: W = pE(cosθ₁ − cosθ₂).
4. In a non-uniform field there is also a net force.

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N C⁻¹ at 30°: τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = 10⁻⁴ N m.

**Common errors**
- Claiming net force acts in a uniform field.

### 1.9 Conductors and dielectrics, polarisation

**Definition.** **Conductors** have free charges; **dielectrics** (insulators) have none and become **polarised** in a field: induced dipole moment per unit volume appears, creating bound surface charges that reduce the net field. **Dielectric constant** K = ε/ε₀ = C/C₀.

**Key facts**
1. Inside a conductor in electrostatic equilibrium E = 0, potential is constant, charge lies on the outer surface, E at surface is normal, E = σ/ε₀.
2. Electrostatic shielding: the field inside a hollow conductor cavity is zero.
3. Polar dielectrics have permanent dipoles; non-polar acquire induced dipoles.
4. Field in dielectric: E = E₀/K. For a metal K → ∞.
5. Charge density is highest at sharp points (corona discharge, lightning conductors).

**Worked example.** Field in vacuum 3×10⁴ V m⁻¹; with a dielectric of K = 6, E = 3×10⁴/6 = 5×10³ V m⁻¹.

**Common errors**
- Saying a dielectric has no effect since it has no free charge.

### 1.10 Capacitance; parallel-plate capacitor with and without dielectric

**Definition.** **Capacitance** C = Q/V, unit farad (F = C V⁻¹).

**Key facts**
1. Parallel plate in vacuum: C₀ = ε₀A/d.
2. Dielectric fills the gap: C = Kε₀A/d.
3. Partial slab of thickness t: C = ε₀A / [d − t(1 − 1/K)].
4. Metal slab (K → ∞): C = ε₀A/(d − t).
5. C depends on geometry and medium, not on Q or V.
6. Battery connected: V constant, Q becomes KQ₀. Battery removed: Q constant, V becomes V₀/K.

**Worked example.** A = 0.01 m², d = 1 mm: C₀ = 8.85×10⁻¹² × 0.01 / 10⁻³ = 8.85×10⁻¹¹ F; with K = 5, C = 4.4×10⁻¹⁰ F.

**Common errors**
- Using the wrong "battery on/off" condition for the dielectric insertion problem.

### 1.11 Capacitors in series and parallel

**Definition.** **Series:** same charge on each; **parallel:** same potential difference across each.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + … (C smaller than the smallest).
2. Parallel: C = C₁ + C₂ + … 
3. Series: voltage divides inversely to C; parallel: charge divides in proportion to C.

**Worked example.** 2 µF and 3 µF in series: C = 6/5 = 1.2 µF; in parallel 5 µF.

**Common errors**
- Using the resistor formulas the wrong way round.

> **🧠 Mnemonic — Capacitors behave opposite to resistors**
> **C-opposite-R**
> Series: resistors add, capacitors use reciprocals
> Parallel: resistors use reciprocals, capacitors add
> *Why it sticks:* capacitors are the mirror image of resistors, so just flip the rule.

### 1.12 Energy stored in a capacitor

**Definition.** The work done in charging a capacitor is stored as electric field energy: U = ½CV² = ½QV = Q²/2C.

**Key facts**
1. Energy density u = ½ε₀E² (J m⁻³); in a dielectric ½Kε₀E².
2. Two capacitors joined (charge conserved): common V = (C₁V₁ + C₂V₂)/(C₁ + C₂); energy lost = C₁C₂(V₁ − V₂)²/[2(C₁ + C₂)] as heat and radiation.

**Worked example.** 10 µF at 200 V: U = ½ × 10⁻⁵ × 4×10⁴ = 0.2 J.

**Common errors**
- Expecting energy to be conserved on sharing charge.

### 1.13 Van de Graaff generator

**Definition.** A **Van de Graaff generator** is an electrostatic machine producing very high potentials (several MV) using a moving belt that carries charge to a hollow metal dome.

**Key facts**
1. Principle: charge given to a hollow conductor resides on the outside, so more can always be added; action of points (corona).
2. Parts: spray comb (sprays charge on the belt), belt, collecting comb, large hollow sphere, insulating column, ion source.
3. Limit set by leakage: the sphere is enclosed in a gas at high pressure, which raises the breakdown field.
4. Use: accelerating protons, deuterons and ions for nuclear experiments.

**Common errors**
- Saying it works by induction on the inside surface only; it relies on charge going to the outer surface.

---

## Unit 2 — Current Electricity

### 2.1 Electric current, drift velocity, mobility

**Definition.** **Current** I = dq/dt (A). **Drift velocity** v_d is the average velocity of electrons due to the applied field. **Mobility** μ = v_d/E (m² V⁻¹ s⁻¹).

**Key facts**
1. I = neAv_d (n = free-electron density).
2. v_d = (eE/m)τ, τ = relaxation time (~10⁻¹⁴ s).
3. v_d is ~10⁻⁴ m s⁻¹, yet current starts instantly because the field travels at nearly c.
4. Current density J = I/A = σE.

**Worked example.** I = 2 A, A = 10⁻⁶ m², n = 8.5×10²⁸ m⁻³: v_d = 2/(8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 1.5×10⁻⁴ m s⁻¹.

**Common errors**
- Treating drift velocity as the speed of the signal.

### 2.2 Ohm's law and its limitations; V–I characteristics

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is proportional to the potential difference: V = IR.

**Key facts**
1. Microscopic form: J = σE.
2. Ohmic: straight-line V–I (metals at constant T). Non-ohmic: diodes, thermistors, filament lamp, vacuum tubes, electrolytes.
3. Limitations: not obeyed by semiconductor devices; V–I relation may be non-linear or depend on the sign of V.

**Worked example.** 12 V across a conductor drawing 3 A gives R = 4 Ω.

**Common errors**
- Calling R = V/I "Ohm's law" for non-ohmic devices; it is only a definition of resistance there.

### 2.3 Resistance and resistivity; factors affecting resistance

**Definition.** **Resistance** R = V/I (Ω). **Resistivity** ρ = RA/l, a property of the material (Ω m); conductivity σ = 1/ρ.

**Key facts**
1. R = ρl/A = ml/(ne²τA).
2. R depends on length, area, material and temperature.
3. Stretching a wire to n times its length (volume constant): R → n²R.
4. ρ for conductors ~10⁻⁸, semiconductors ~10⁻⁵–10⁶, insulators > 10⁸ Ω m.

**Worked example.** Wire R = 4 Ω is stretched to double its length: R′ = 4 × 4 = 16 Ω.

**Common errors**
- Thinking resistivity changes when the wire is stretched (R changes, ρ does not).

### 2.4 Temperature dependence

**Definition.** The **temperature coefficient of resistance** α = (R_t − R₀)/(R₀ t).

**Key facts**
1. R_t = R₀(1 + αt), ρ_T = ρ₀[1 + α(T − T₀)].
2. Metals: α positive (collisions increase). Semiconductors: α negative (more carriers). Nichrome, manganin, constantan: α very small, used in standard resistors.
3. Superconductors: R = 0 below the critical temperature.

**Worked example.** R₀ = 10 Ω, α = 4×10⁻³ K⁻¹; at 100 °C R = 10(1 + 0.4) = 14 Ω.

**Common errors**
- Applying R = R₀(1 + αt) for semiconductors.

### 2.5 Series and parallel combination

**Definition.** **Series:** same current; **parallel:** same voltage.

**Key facts**
1. Series: R = R₁ + R₂ + … ; voltage divides in proportion to R.
2. Parallel: 1/R = Σ 1/Rᵢ; current divides inversely to R; R is less than the smallest.
3. n identical resistors: series nR, parallel R/n.

**Worked example.** 6 Ω ∥ 3 Ω = 18/9 = 2 Ω; adding 4 Ω in series gives 6 Ω.

**Common errors**
- Failing to redraw a bridge-type circuit before combining.

### 2.6 Internal resistance and terminal potential difference

**Definition.** The **EMF** ε of a cell is its potential difference on open circuit; its **internal resistance** r reduces the **terminal p.d.** under load.

**Key facts**
1. I = ε/(R + r); V = ε − Ir (discharging); V = ε + Ir (charging).
2. r = R(ε/V − 1) = R(l₁ − l₂)/l₂ in the potentiometer method.
3. Maximum power to load when R = r: P_max = ε²/4r.
4. Short circuit current ε/r.

**Worked example.** ε = 2 V, r = 0.5 Ω, R = 4.5 Ω: I = 2/5 = 0.4 A; V = 2 − 0.4×0.5 = 1.8 V.

**Common errors**
- Using EMF instead of terminal p.d. as the voltage across R.

### 2.7 Kirchhoff's laws

**Definition.** **KCL (junction rule):** the algebraic sum of currents at a junction is zero (charge conservation). **KVL (loop rule):** the algebraic sum of potential differences around a closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: crossing a resistor along the current gives −IR; against, +IR; crossing a cell from − to + gives +ε.
2. For a circuit with n unknowns write n independent equations.

**Worked example.** Two cells 6 V and 4 V, opposing, in series with 5 Ω total: I = (6 − 4)/5 = 0.4 A.

**Common errors**
- Inconsistent sign convention within a loop.

### 2.8 Wheatstone bridge and metre bridge

**Definition.** A **Wheatstone bridge** is balanced when no current flows through the galvanometer: P/Q = R/S. The **metre bridge** is a practical form using a 100 cm wire.

**Key facts**
1. Balance: P/Q = R/S, independent of the battery and galvanometer.
2. Metre bridge: X = R × (100 − l)/l (l measured from the end where R is connected).
3. Most sensitive when all four arms are of the same order. Use thick copper strips to reduce end errors; interchange R and X to cancel end errors.

**Worked example.** R = 10 Ω, null at l = 40 cm: X = 10 × 60/40 = 15 Ω.

**Common errors**
- Taking l from the wrong end, giving X = Rl/(100 − l).

### 2.9 Potentiometer: comparison of EMFs and internal resistance

**Definition.** A **potentiometer** is a long uniform wire with a steady driver cell, used to compare potential differences without drawing current at balance.

**Key facts**
1. Potential gradient k = V/L = IR_wire/L.
2. EMF comparison: ε₁/ε₂ = l₁/l₂.
3. Internal resistance: r = R(l₁ − l₂)/l₂.
4. Superior to a voltmeter since it draws no current at balance; sensitivity rises by lowering the gradient.
5. Driver emf must exceed the emf to be measured.

**Worked example.** ε₁ balances at 60 cm, ε₂ at 90 cm: ε₁/ε₂ = 2/3.

**Common errors**
- Connecting the cells with opposite polarity to the driver cell, giving no balance.

### 2.10 Electrical energy and power

**Definition.** **Power** P = VI = I²R = V²/R (W); **energy** E = Pt (J); 1 kWh = 3.6×10⁶ J.

**Key facts**
1. Joule's law: H = I²Rt.
2. Bulbs in parallel at rated voltage; with the same voltage, the lower-wattage bulb has the higher resistance, and in series the lower-wattage bulb glows brighter.
3. Transmission at high voltage reduces I²R loss.

**Worked example.** 100 W, 220 V lamp: R = 220²/100 = 484 Ω; I = 0.45 A; for 10 h energy = 1 kWh.

**Common errors**
- Confusing the series and parallel brightness rule for bulbs.

> **🧠 Mnemonic — Resistance colour code**
> **B B ROY of Great Britain had a Very Good Wife**
> B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9
> *Why it sticks:* the classic sentence follows the colours in numeric order 0 to 9.

---

## Unit 3 — Magnetic Effects of Current & Magnetism

### 3.1 Biot–Savart law and applications (straight conductor, circular loop)

**Definition.** **Biot–Savart law:** dB = (μ₀/4π) I dl sinθ / r², direction by right-hand rule.

**Key facts**
1. Straight wire (finite): B = (μ₀I/4πa)(sinφ₁ + sinφ₂); infinite wire: B = μ₀I/2πa.
2. Circular loop at centre: B = μ₀NI/2R; on axis: B = μ₀NIR²/[2(R² + x²)^{3/2}].
3. Arc subtending θ at centre: B = μ₀Iθ/4πR.

**Worked example.** N = 100 turns, R = 5 cm, I = 0.5 A: B = 4π×10⁻⁷ × 100 × 0.5 / (2 × 0.05) = 6.28×10⁻⁴ T.

**Common errors**
- Using the infinite-wire formula for a short segment.

### 3.2 Ampère's circuital law and applications (solenoid, toroid)

**Definition.** **Ampère's law:** ∮B·dl = μ₀ I_enc.

**Key facts**
1. Long solenoid: B = μ₀nI inside (n = turns per metre), ~0 outside.
2. Toroid: B = μ₀NI/2πr (inside the core); 0 in the open space inside and outside.
3. Long straight wire: B = μ₀I/2πr.

**Worked example.** 500 turns on a 25 cm solenoid, 2 A: B = 4π×10⁻⁷ × 2000 × 2 = 5.0×10⁻³ T.

**Common errors**
- Using total N instead of n = N/L for a solenoid.

### 3.3 Force on a moving charge and on a current-carrying conductor

**Definition.** **Lorentz force:** F = q(E + v × B); magnetic part F = qvB sinθ. On a wire: F = I l × B = BIl sinθ.

**Key facts**
1. Magnetic force does no work (perpendicular to v), so KE is unchanged.
2. Direction: Fleming's left-hand rule (thumb—force, fore—field, middle—current).
3. Zero if v ∥ B.

**Worked example.** Wire 0.5 m, 4 A, in 0.2 T at 90°: F = 0.2 × 4 × 0.5 = 0.4 N.

**Common errors**
- Applying the left-hand rule to the electron's motion instead of conventional current.

> **🧠 Mnemonic — Fleming's rules (which hand?)**
> **MoLe-GeRi**
> Mo-Le — Motor uses the Left hand (thumb Force, first finger Field, second finger Current)
> Ge-Ri — Generator uses the Right hand (thumb Motion, first finger Field, second finger induced Current)
> *Why it sticks:* the first two letters of motor/generator pair with Left/Right.

### 3.4 Force between parallel currents

**Definition.** Parallel wires carrying current in the same direction attract; opposite directions repel. **1 ampere** is the steady current that produces 2×10⁻⁷ N per metre between two infinite parallel wires 1 m apart.

**Key facts**
1. F/l = μ₀I₁I₂/2πd.
2. Each wire's force on the other is equal and opposite.

**Worked example.** I₁ = I₂ = 10 A, d = 5 cm: F/l = 2×10⁻⁷ × 100/0.05 = 4×10⁻⁴ N m⁻¹.

**Common errors**
- Reversing the rule (the opposite of charges!).

### 3.5 Torque on a current loop

**Definition.** The torque on a loop in a uniform field is τ = m × B, with magnetic moment m = NIA (A m²).

**Key facts**
1. τ = NIAB sinθ (θ between m and B); max when loop plane ∥ B.
2. Net force is zero.
3. U = −m·B.

**Worked example.** N = 50, I = 2 A, A = 0.01 m², B = 0.5 T, plane parallel to B: τ = 50 × 2 × 0.01 × 0.5 = 0.5 N m.

**Common errors**
- Taking θ as the angle between the plane and B (it is between the normal and B).

### 3.6 Motion of a charged particle in a magnetic field; the cyclotron

**Definition.** A charge moving ⊥ to B moves in a circle of radius r = mv/qB with period T = 2πm/qB, independent of speed. The **cyclotron** accelerates charged particles using an oscillating electric field and a magnetic field.

**Key facts**
1. r = p/qB = √(2mK)/qB.
2. Helical path if v has a component ∥ B; pitch = v∥T.
3. Cyclotron frequency ν = qB/2πm; maximum KE = q²B²R²/2m.
4. Not suitable for electrons (relativistic mass increase); the frequency must be matched.

**Worked example.** Proton (1.67×10⁻²⁷ kg) at 10⁶ m s⁻¹ in 0.1 T: r = 1.67×10⁻²⁷ × 10⁶/(1.6×10⁻¹⁹ × 0.1) = 0.104 m.

**Common errors**
- Thinking the magnetic field accelerates the particle in the cyclotron (the E-field in the gap does).

### 3.7 Moving-coil galvanometer — construction, principle, sensitivity, ammeter and voltmeter

**Definition.** A **moving-coil galvanometer** detects small currents by the torque on a coil in a radial magnetic field: NIAB = kφ.

**Key facts**
1. Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/kR.
2. Radial field (concave poles, soft iron core) gives deflection ∝ current.
3. Ammeter: shunt S = I_gG/(I − I_g) in parallel; resistance is very low.
4. Voltmeter: series R = V/I_g − G; resistance is very high.
5. Increasing turns raises current sensitivity but also R, so voltage sensitivity may not rise.

**Worked example.** G = 50 Ω, I_g = 1 mA; to read 1 A: S = 0.001 × 50/0.999 = 0.05 Ω.

**Common errors**
- Putting the shunt in series with the galvanometer.

### 3.8 Bar magnet as an equivalent solenoid; magnetic dipole moment

**Definition.** A bar magnet behaves as a solenoid: its **magnetic moment** m = pole strength × length = NIA.

**Key facts**
1. Axial field B = (μ₀/4π)(2m/r³); equatorial B = (μ₀/4π)(m/r³).
2. Torque in field: τ = mB sinθ; U = −mB cosθ.
3. Field lines are closed loops; no magnetic monopoles; Gauss's law: net magnetic flux through a closed surface = 0.
4. Cutting a magnet halves its m but keeps pole strength.

**Common errors**
- Treating poles as isolated charges (they cannot be separated).

### 3.9 Magnetisation and magnetic intensity

**Definition.** **Magnetisation** M is magnetic moment per unit volume. **Magnetic intensity** H = B/μ₀ − M, the field due to external currents.

**Key facts**
1. B = μ₀(H + M); M = χH; μ_r = 1 + χ; B = μH, μ = μ₀μ_r.
2. Units: M and H in A m⁻¹.
3. Curie law: χ = C/T for paramagnets.

**Worked example.** Aluminium, χ = 2.3×10⁻⁵, H = 1000 A m⁻¹: M = χH = 2.3×10⁻² A m⁻¹ (tiny); B ≈ μ₀H = 1.26×10⁻³ T.

**Common errors**
- Confusing H (free currents) with B (total field).

### 3.10 Dia-, para- and ferromagnetism

**Definition.** **Diamagnetic** materials are weakly repelled (χ small negative); **paramagnetic** weakly attracted (χ small positive); **ferromagnetic** strongly attracted (χ large positive).

**Key facts**
1. Diamagnetic: Bi, Cu, Au, water, NaCl, N₂; μ_r < 1; superconductors are perfect diamagnets.
2. Paramagnetic: Al, Na, Ca, O₂, CuCl₂; Curie law.
3. Ferromagnetic: Fe, Co, Ni, Gd, Alnico; domains; above the Curie temperature become paramagnetic (Fe 1043 K).
4. Hysteresis loop shows retentivity and coercivity.

> **🧠 Mnemonic — Three kinds of magnetic material**
> **D-P-F = Dislike, Prefer, Favourite**
> D — Diamagnetic: repelled, χ < 0
> P — Paramagnetic: weakly attracted, χ small +
> F — Ferromagnetic: strongly attracted, χ large +
> *Why it sticks:* a magnet "dislikes", "prefers", "favours" each class.

### 3.11 Permanent magnets and electromagnets

**Definition.** **Permanent magnets** retain magnetism (high retentivity and high coercivity: steel, Alnico). **Electromagnets** use a soft iron core in a solenoid (high permeability, low retentivity and low coercivity).

**Key facts**
1. Transformer cores and electromagnets need a narrow hysteresis loop (small energy loss).
2. Uses: cranes, electric bells, relays, loudspeakers, MRI.
3. Strength of an electromagnet rises with turns and current.

**Common errors**
- Choosing steel for a transformer core (it needs soft iron).

---

## Unit 4 — Electromagnetic Induction & Alternating Currents

### 4.1 Faraday's laws

**Definition.** **Faraday's laws:** (1) an emf is induced whenever the magnetic flux linked with a circuit changes; (2) its magnitude equals the rate of change of flux: ε = −N dΦ/dt.

**Key facts**
1. Φ = BA cosθ, unit weber (Wb = T m²).
2. Induced charge q = ΔΦ/R, independent of time taken.
3. Can change flux by changing B, A or θ.

**Worked example.** 100 turns, flux 0.01 Wb → 0.002 Wb in 0.1 s: ε = 100 × 0.008/0.1 = 8 V.

**Common errors**
- Thinking emf depends on flux itself rather than its rate of change.

### 4.2 Lenz's law and energy conservation

**Definition.** **Lenz's law:** the induced current flows in a direction such that it opposes the change in flux that produced it.

**Key facts**
1. The minus sign in Faraday's law expresses it.
2. It is a consequence of conservation of energy: if it aided the change, energy would be created.
3. Approaching magnet: near face of the coil acquires the same pole (repulsion).

**Common errors**
- Saying the induced field opposes the original field; it opposes the change.

### 4.3 Motional EMF

**Definition.** A rod of length l moving at v ⊥ B has emf ε = Blv.

**Key facts**
1. Rod on rails, resistance R: I = Blv/R; force F = B²l²v/R; power = B²l²v²/R.
2. Rotating rod: ε = ½Bωl².
3. Direction: Fleming's right-hand rule.

**Worked example.** l = 0.5 m, v = 4 m s⁻¹, B = 0.2 T: ε = 0.4 V.

**Common errors**
- Forgetting the cos factor when v is not ⊥ B.

### 4.4 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in a bulk conductor by changing flux.

**Key facts**
1. Uses: induction furnace, electromagnetic damping (galvanometers, balances), magnetic braking, speedometers, induction cookers.
2. Harmful in transformer cores; reduced by laminating them.

**Common errors**
- Calling them useless losses only; they have uses.

### 4.5 Self and mutual inductance

**Definition.** **Self-inductance** L: ε = −L dI/dt; Φ = LI (henry). **Mutual inductance** M: ε₂ = −M dI₁/dt.

**Key facts**
1. Solenoid: L = μ₀N²A/l; energy ½LI².
2. Two coaxial solenoids: M = μ₀N₁N₂A/l; M ≤ √(L₁L₂), M = k√(L₁L₂).
3. L is the electrical analogue of mass (inertia).
4. Series: L = L₁ + L₂ ± 2M.

**Worked example.** N = 1000, A = 10⁻³ m², l = 0.5 m: L = 4π×10⁻⁷ × 10⁶ × 10⁻³/0.5 = 2.5×10⁻³ H.

**Common errors**
- Using n instead of N in L = μ₀N²A/l.

### 4.6 AC generator

**Definition.** An **AC generator** (dynamo) converts mechanical to electrical energy by rotating a coil in a magnetic field.

**Key facts**
1. ε = NBAω sinωt; ε₀ = NBAω.
2. Parts: armature, field magnet, slip rings, brushes.
3. 50 Hz in India.

**Worked example.** N = 100, A = 0.05 m², B = 0.2 T, ω = 100π: ε₀ = 100 × 0.2 × 0.05 × 314 = 314 V.

**Common errors**
- Using commutator (DC dynamo) in place of slip rings.

### 4.7 Alternating voltage and current; peak and rms values

**Definition.** **RMS value** is the value of steady current that produces the same heat in a resistor: I_rms = I₀/√2 = 0.707I₀.

**Key facts**
1. V_rms = V₀/√2; mean over a full cycle is zero; half-cycle mean = 2I₀/π = 0.637I₀.
2. Mains 220 V is the rms; peak 311 V.
3. AC meters read rms.

**Worked example.** 220 V rms → V₀ = 220 × 1.414 = 311 V.

**Common errors**
- Quoting the average of AC over a full cycle as non-zero.

### 4.8 AC through R, L and C

**Definition.** Reactances: X_L = ωL (current lags V by 90°); X_C = 1/ωC (current leads by 90°); R: in phase.

**Key facts**
1. X_L rises with frequency (blocks high f); X_C falls (blocks low f; blocks DC).
2. Mean power in pure L or C is zero.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω.

> **🧠 Mnemonic — Phase of current in L and C**
> **CIVIL**
> C — in a Capacitor, I leads V
> V — Voltage …
> I — Current …
> L — in an inductor (L), V leads I
> *Why it sticks:* CIVIL: "C: I before V; V before I: L".

### 4.9 Series LCR circuit; impedance; phasor diagrams

**Definition.** **Impedance** Z = √[R² + (X_L − X_C)²]; phase angle φ = tan⁻¹[(X_L − X_C)/R].

**Key facts**
1. I₀ = V₀/Z.
2. X_L > X_C: inductive (current lags); X_L < X_C: capacitive (current leads).
3. Phasor diagram: V_R along I; V_L 90° ahead; V_C 90° behind.

**Worked example.** R = 30 Ω, X_L = 80, X_C = 40: Z = √(900 + 1600) = 50 Ω; tanφ = 40/30.

**Common errors**
- Adding R, X_L and X_C arithmetically.

### 4.10 Resonance and sharpness

**Definition.** At **resonance** X_L = X_C, so Z = R (minimum), current maximum and in phase with V.

**Key facts**
1. ω₀ = 1/√(LC); f₀ = 1/(2π√LC).
2. Q-factor = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C); bandwidth Δω = R/L.
3. Higher Q means a sharper resonance.
4. Used for radio tuning.

**Worked example.** L = 1 mH, C = 10 nF: ω₀ = 1/√(10⁻³ × 10⁻⁸) = 3.16×10⁵ rad s⁻¹.

**Common errors**
- Saying impedance is infinite at resonance in a series circuit (it is minimum).

### 4.11 Power in AC circuits; power factor; wattless current

**Definition.** **Average power** P = V_rms I_rms cosφ; **power factor** cosφ = R/Z. **Wattless current** is the component I sinφ, which does no net work.

**Key facts**
1. Pure R: cosφ = 1; pure L or C: cosφ = 0.
2. At resonance cosφ = 1.
3. Low power factor increases line loss.

**Worked example.** 220 V, 5 A, φ = 60°: P = 220 × 5 × 0.5 = 550 W.

**Common errors**
- Using VI as true power.

### 4.12 Transformer — principle, construction, efficiency, losses

**Definition.** A **transformer** changes alternating voltage using mutual induction: V_s/V_p = N_s/N_p = I_p/I_s (ideal).

**Key facts**
1. Step-up: N_s > N_p; step-down: N_s < N_p.
2. Efficiency η = P_out/P_in × 100.
3. Losses: copper (I²R, thick wire), iron (eddy currents—laminations; hysteresis—soft iron), flux leakage (good winding), humming (magnetostriction).
4. Does not work on DC.

**Worked example.** 220 V to 11 V, 100 W secondary at η = 90%: I_p = 100/(0.9 × 220) = 0.505 A.

**Common errors**
- Expecting it to raise power when it steps up voltage.

> **🧠 Mnemonic — Transformer losses**
> **FEHC — "Few Eddies Hate Copper"**
> F — Flux leakage
> E — Eddy-current loss
> H — Hysteresis loss
> C — Copper loss
> *Why it sticks:* a simple four-word sentence lists all four.

---

## Unit 5 — Electromagnetic Waves

### 5.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt is the current due to a changing electric flux (e.g. between capacitor plates).

**Key facts**
1. Ampère–Maxwell law: ∮B·dl = μ₀(I_c + I_d).
2. Continuity: I_c = I_d in a charging capacitor.
3. A changing E produces B and changing B produces E, giving self-sustaining waves.

**Common errors**
- Calling it a flow of charge; no charge crosses the gap.

### 5.2 Maxwell's equations (qualitative)

**Definition.** Four laws: Gauss (electric), Gauss (magnetic), Faraday, Ampère–Maxwell.

**Key facts**
1. ∮E·dS = q/ε₀: charges produce E.
2. ∮B·dS = 0: no monopoles.
3. ∮E·dl = −dΦ_B/dt: changing B produces E.
4. ∮B·dl = μ₀I + μ₀ε₀dΦ_E/dt: currents and changing E produce B.
5. Predicts c = 1/√(μ₀ε₀) = 3×10⁸ m s⁻¹.

> **🧠 Mnemonic — Four Maxwell equations**
> **GGFA**
> G — Gauss's law for electricity
> G — Gauss's law for magnetism
> F — Faraday's law
> A — Ampère–Maxwell law
> *Why it sticks:* "Good Guys Find Answers".

### 5.3 Nature, sources and properties; transverse nature

**Definition.** **EM waves** are coupled oscillations of E and B, ⊥ to each other and to the direction of propagation, produced by accelerated charges.

**Key facts**
1. E₀/B₀ = c; v = 1/√(με) in a medium.
2. Need no medium; carry energy and momentum (p = U/c); u_E = u_B.
3. Transverse: can be polarised.
4. Not deflected by fields (uncharged).

**Worked example.** E₀ = 30 V m⁻¹: B₀ = 30/3×10⁸ = 10⁻⁷ T.

**Common errors**
- Saying EM waves are longitudinal.

### 5.4 Electromagnetic spectrum

**Definition.** The **EM spectrum** orders waves by wavelength/frequency; all travel at c in vacuum.

**Key facts**
1. Radio (>0.1 m): communication, broadcasting.
2. Microwave (1 mm–0.1 m): radar, ovens, satellite.
3. Infrared (700 nm–1 mm): heating, remote controls, thermal imaging.
4. Visible (400–700 nm): vision.
5. Ultraviolet (1–400 nm): sterilisation, LASIK.
6. X-rays (10⁻³–10 nm): medical imaging, crystal structure.
7. Gamma (<10⁻³ nm): cancer therapy, nuclear origin.

**Worked example.** λ = 3 m: ν = 3×10⁸/3 = 10⁸ Hz (FM radio).

**Common errors**
- Thinking X-rays and gamma differ by speed; they differ in origin and energy range.

> **🧠 Mnemonic — EM spectrum, longest wavelength to shortest**
> **Raging Martians Invaded Venus Using X-ray Guns**
> R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma
> *Why it sticks:* a ridiculous Martian invasion story keeps order.

---

## Unit 6 — Optics

### 6.1 Reflection at spherical mirrors; mirror formula; magnification

**Definition.** **Mirror formula:** 1/v + 1/u = 1/f, f = R/2. **Magnification** m = −v/u = h′/h.

**Key facts**
1. Cartesian convention: distances measured from the pole; the direction of the incident light is +; concave f < 0, convex f > 0.
2. Concave: real, inverted for u beyond f; virtual, erect, magnified for u < f. Convex: always virtual, erect, diminished.

**Worked example.** Concave mirror f = −10 cm, object at u = −30 cm: 1/v = −1/10 + 1/30 = −2/30, v = −15 cm; m = −(−15)/(−30) = −0.5.

**Common errors**
- Sign slips with u (always negative for real objects).

### 6.2 Refraction at plane and spherical surfaces

**Definition.** **Snell's law:** n₁ sin i = n₂ sin r. Spherical surface: n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. n = c/v; apparent depth = real depth/n.
2. Lateral shift through slab: d = t sin(i − r)/cos r.
3. Critical angle gives n = 1/sin C.

**Worked example.** Tank depth 12 cm, n = 1.33: apparent depth = 9.0 cm.

**Common errors**
- Applying the apparent-depth formula for oblique viewing.

### 6.3 Total internal reflection and optical fibres

**Definition.** **TIR** occurs when light in a denser medium meets the boundary at an angle > critical angle C, sin C = n₂/n₁.

**Key facts**
1. Conditions: denser → rarer; i > C.
2. Optical fibre: core of high n, cladding of low n; used in endoscopy, telecommunication.
3. Diamond (C = 24.4°) sparkles due to TIR; mirage and sparkling.

**Worked example.** Water n = 1.33: C = sin⁻¹(1/1.33) = 48.8°.

**Common errors**
- Expecting TIR rarer → denser.

### 6.4 Refraction through a prism; deviation; dispersion; angular dispersion

**Definition.** **Deviation** δ = i + e − A; **dispersion** is the splitting of white light into colours.

**Key facts**
1. Minimum deviation: i = e, r = A/2; n = sin[(A + δ_m)/2]/sin(A/2).
2. Small-angle prism: δ = (n − 1)A.
3. Angular dispersion = (n_v − n_r)A; dispersive power ω = (n_v − n_r)/(n_y − 1).
4. Violet deviates most, red least; red has the highest speed in glass.

**Worked example.** A = 60°, δ_m = 30°: n = sin45°/sin30° = 1.414.

**Common errors**
- Saying red bends most.

> **🧠 Mnemonic — Colours of the spectrum**
> **VIBGYOR**
> V I B G Y O R — Violet, Indigo, Blue, Green, Yellow, Orange, Red
> *Why it sticks:* standard; violet is deviated most, red least.

### 6.5 Thin-lens formula; lens-maker's formula; power; combination of thin lenses

**Definition.** **Thin lens:** 1/v − 1/u = 1/f. **Lens-maker's formula:** 1/f = (n − 1)(1/R₁ − 1/R₂). **Power** P = 1/f (metres), dioptre.

**Key facts**
1. m = v/u. Convex lens f > 0, concave f < 0.
2. In contact: 1/F = 1/f₁ + 1/f₂, P = P₁ + P₂.
3. Separated by d: 1/F = 1/f₁ + 1/f₂ − d/(f₁f₂).
4. Immersed in liquid: 1/f = (n_g/n_l − 1)(1/R₁ − 1/R₂).

**Worked example.** f = 20 cm convex, u = −30 cm: 1/v = 1/20 − 1/30 = 1/60, v = 60 cm, m = −2.

**Common errors**
- Using the mirror formula sign (1/v + 1/u) for a lens.

### 6.6 Optical instruments — microscope and telescope; magnifying power

**Definition.** **Magnifying power** M = angle subtended at eye with the instrument / angle with the unaided eye.

**Key facts**
1. Simple microscope: M = 1 + D/f (image at D = 25 cm), D/f at infinity.
2. Compound microscope: M = (v₀/u₀)(1 + D/f_e); at infinity M ≈ (L/f₀)(D/f_e).
3. Astronomical refractor: M = f₀/f_e at normal adjustment; tube length f₀ + f_e.
4. Reflecting telescope: concave primary mirror; no chromatic aberration, brighter images.

**Worked example.** f₀ = 100 cm, f_e = 5 cm: M = 20.

**Common errors**
- Forgetting that the objective of a microscope has small f₀ and the telescope's has large f₀.

### 6.7 Wavefront and Huygens's principle

**Definition.** A **wavefront** is the locus of points in the same phase. **Huygens's principle:** each point on a wavefront is a source of secondary wavelets; the new wavefront is their forward envelope.

**Key facts**
1. Point source: spherical; distant source: plane.
2. Explains reflection and refraction; n = c/v.
3. In refraction, frequency stays the same; v and λ change.

**Common errors**
- Saying frequency changes on refraction.

### 6.8 Interference and Young's double-slit experiment; fringe width; intensity

**Definition.** **Interference** is the redistribution of energy when coherent waves superpose. Young's experiment: fringe width β = λD/d.

**Key facts**
1. Constructive: path difference nλ; destructive: (n + ½)λ.
2. I = I₁ + I₂ + 2√(I₁I₂)cosφ; I_max/I_min = (a₁ + a₂)²/(a₁ − a₂)².
3. Position of the nth bright fringe: y = nλD/d.
4. In a medium β → β/n.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10⁻⁷ × 1/10⁻³ = 0.6 mm.

**Common errors**
- Treating I_max/I_min as the ratio of intensities rather than amplitudes.

### 6.9 Coherence

**Definition.** Sources are **coherent** if they maintain a constant phase difference.

**Key facts**
1. Two independent sources are incoherent; coherent sources are obtained from the same source by wavefront or amplitude division.
2. Lasers are highly coherent.

**Common errors**
- Expecting two bulbs to show interference.

### 6.10 Diffraction at a single slit; intensity distribution; resolving power

**Definition.** **Diffraction** is bending of waves around obstacles. Single slit: minima at a sinθ = nλ.

**Key facts**
1. Central maximum width = 2λD/a, twice the others; intensity falls quickly outwards.
2. Rayleigh criterion for a telescope: Δθ = 1.22λ/D; resolving power = D/1.22λ. Microscope: R.P. = 2n sinθ/λ.
3. Fresnel distance z_F = a²/λ.

**Worked example.** λ = 500 nm, a = 0.1 mm, D = 1 m: central width = 2 × 5×10⁻⁷/10⁻⁴ = 1 cm.

**Common errors**
- Confusing minima condition with the maxima of the double slit.

### 6.11 Polarisation, Malus's law, Brewster's law, polaroids

**Definition.** **Polarisation** restricts oscillations to one plane (proves transverse nature). **Malus's law:** I = I₀cos²θ. **Brewster's law:** tan i_p = n.

**Key facts**
1. Unpolarised light through a polaroid: I = I₀/2.
2. At the Brewster angle reflected and refracted rays are ⊥; reflected light is totally polarised.
3. Polaroids: sunglasses, 3-D cinema, LCD.

**Worked example.** Two polaroids at 60°: I = I₀/2 × cos²60° = I₀/8.

**Common errors**
- Applying Malus's law to unpolarised incident light without the first factor ½.

---

## Unit 7 — Dual Nature of Radiation & Matter

### 7.1 Photoelectric effect — observations, threshold frequency, stopping potential

**Definition.** **Photoelectric effect:** emission of electrons from a metal surface when light of sufficient frequency falls on it. **Stopping potential** V₀ is the retarding potential that reduces the photocurrent to zero.

**Key facts**
1. Photocurrent ∝ intensity (above ν₀).
2. K_max independent of intensity, depends on frequency.
3. Threshold frequency ν₀ below which no emission occurs, whatever the intensity.
4. Emission is instantaneous (~10⁻⁹ s).
5. eV₀ = K_max. The wave theory fails to explain observations 2–4.

**Common errors**
- Thinking brighter light gives faster electrons.

### 7.2 Einstein's photoelectric equation

**Definition.** hν = φ₀ + K_max, φ₀ = hν₀, K_max = ½mv²_max = eV₀.

**Key facts**
1. The V₀–ν graph is a straight line of slope h/e, intercept −φ₀/e.
2. Work function in eV: φ₀ = 1240/λ₀(nm).

**Worked example.** λ = 200 nm light on a metal with φ₀ = 2.3 eV: E = 1240/200 = 6.2 eV; K_max = 3.9 eV, V₀ = 3.9 V.

**Common errors**
- Mixing eV and J.

### 7.3 Photon and wave–particle duality

**Definition.** A **photon** is a quantum of energy E = hν with momentum p = h/λ and zero rest mass.

**Key facts**
1. Photon energy independent of intensity; intensity = number of photons.
2. Radiation shows both wave (interference) and particle (photoelectric, Compton) properties.

**Common errors**
- Thinking photon is deflected by fields (it is neutral).

### 7.4 de Broglie hypothesis and matter waves

**Definition.** Every moving particle has a wavelength λ = h/p = h/mv.

**Key facts**
1. Electron accelerated through V: λ = 12.27/√V Å; general λ = h/√(2mqV).
2. Particle of KE K: λ = h/√(2mK).
3. Not seen for macroscopic bodies as h is tiny.
4. Matter waves are not EM waves.

**Worked example.** Electron through 150 V: λ = 12.27/√150 = 1.0 Å.

**Common errors**
- Using 12.27/√V for protons.

### 7.5 Davisson–Germer experiment

**Definition.** Electrons from a gun scattered from a nickel crystal show a peak at 54 V and angle 50°, confirming electron diffraction.

**Key facts**
1. Bragg: d sinθ = λ with d = 0.91 Å gives λ = 1.65 Å; de Broglie 12.27/√54 = 1.67 Å; agreement.
2. Confirmed de Broglie's hypothesis; G.P. Thomson independently.
3. Basis of the electron microscope.

**Common errors**
- Saying X-rays were used.

---

## Unit 8 — Atoms & Nuclei

### 8.1 Alpha-particle scattering and Rutherford's nuclear model

**Definition.** In **Geiger–Marsden's experiment** α-particles on thin gold foil mostly passed straight, a few were scattered through large angles (~1 in 8000 above 90°).

**Key facts**
1. Conclusions: atom mostly empty; positive charge and mass concentrated in a tiny nucleus (~10⁻¹⁵ m).
2. Impact parameter b = kZe²cot(θ/2)/K; closest approach r₀ = 2kZe²/K.
3. Failure: orbiting electrons radiate, so spiral in; cannot explain line spectra.

**Worked example.** 5 MeV α on gold (Z = 79): r₀ = 9×10⁹ × 2 × 79 × (1.6×10⁻¹⁹)²/(5 × 1.6×10⁻¹³) = 4.5×10⁻¹⁴ m.

**Common errors**
- Attributing deflection to electrons.

### 8.2 Bohr's model of hydrogen; energy levels; spectral series

**Definition.** Bohr postulates: stationary orbits with L = nh/2π; no radiation in them; emission/absorption hν = E_i − E_f.

**Key facts**
1. r_n = 0.529n²/Z Å; v_n = 2.19×10⁶ Z/n m s⁻¹; E_n = −13.6Z²/n² eV.
2. 1/λ = R_H(1/n_f² − 1/n_i²).
3. Ground state −13.6 eV; ionisation energy 13.6 eV.
4. Limitation: valid only for one-electron species.

**Worked example.** Transition n = 3 → 2: E = 13.6(1/4 − 1/9) = 1.89 eV; λ = 1240/1.89 = 656 nm (H-α).

**Common errors**
- Quoting E_n positive.

### 8.3 Line spectra

**Definition.** Excited atoms emit **line spectra**, a set of discrete wavelengths; absorption spectra show dark lines at the same wavelengths.

**Key facts**
1. Lyman (n_f = 1, UV); Balmer (2, visible); Paschen (3, IR); Brackett (4, IR); Pfund (5, IR).
2. Series limit: n_i → ∞; first line: n_i = n_f + 1.
3. Balmer series shortest λ = 4/R_H = 365 nm.

> **🧠 Mnemonic — Hydrogen spectral series (n_f = 1 to 5)**
> **Lazy Barbers Prefer Brushing Pet-hair**
> L — Lyman (1, UV); B — Balmer (2, visible); P — Paschen (3); B — Brackett (4); P — Pfund (5)
> *Why it sticks:* the initials appear in the natural order, increasing n_f.

### 8.4 Composition and size of the nucleus; isotopes, isobars, isotones

**Definition.** The nucleus contains **protons and neutrons** (nucleons). Mass number A = Z + N. **Isotopes:** same Z, different A. **Isobars:** same A. **Isotones:** same N.

**Key facts**
1. Radius R = R₀A^{1/3}, R₀ = 1.2 fm; density ≈ 2.3×10¹⁷ kg m⁻³ (independent of A).
2. 1 u = 1.66×10⁻²⁷ kg = 931.5 MeV/c².
3. Examples: ¹H, ²H, ³H (isotopes); ¹⁴C, ¹⁴N (isobars); ³H, ⁴He (isotones).

**Worked example.** R of ²⁷Al = 1.2 × 3 = 3.6 fm.

**Common errors**
- Mixing up isobars and isotones.

> **🧠 Mnemonic — Isotope, isobar, isotone**
> **P-A-N**
> isotoPe — same Protons (Z)
> isobAr — same mAss number (A)
> isotoNe — same Neutrons (N)
> *Why it sticks:* the odd letter in each word (P, A, N) names the quantity held equal.

### 8.5 Mass–energy equivalence; mass defect; binding energy per nucleon

**Definition.** **Mass defect** Δm = [Zm_p + (A − Z)m_n] − M_nucleus. **Binding energy** B.E. = Δm × 931.5 MeV.

**Key facts**
1. E = mc².
2. B.E./A rises to ~8.75 MeV at A ≈ 56 (Fe), falls to ~7.6 MeV at U.
3. Light nuclei fuse, heavy nuclei fission to move toward the peak, releasing energy.
4. Hump at ⁴He (7.07 MeV/nucleon): very stable.

**Worked example.** ⁴He: Δm = 0.0304 u; B.E. = 28.3 MeV; per nucleon 7.07 MeV.

**Common errors**
- Using atomic mass without accounting for the electrons properly.

### 8.6 Radioactivity — α, β and γ decay; decay law; half-life; mean life

**Definition.** **Radioactivity** is the spontaneous emission of α, β or γ from unstable nuclei. **Decay law:** N = N₀e^{−λt}; activity A = λN.

**Key facts**
1. T½ = 0.693/λ; τ = 1/λ = 1.44T½; N = N₀(½)^{t/T½}.
2. α: ⁴₂He (A − 4, Z − 2); β⁻: A same, Z + 1 (n → p + e⁻ + ν̄); β⁺: Z − 1; γ: no change.
3. Penetration: α < β < γ; ionisation: α > β > γ.
4. Unit: becquerel (1 Bq = 1 decay/s); curie 3.7×10¹⁰ Bq.

**Worked example.** T½ = 5 yr; the fraction left after 15 yr = (½)³ = 1/8.

**Common errors**
- Thinking half-life depends on how much sample remains or on temperature.

> **🧠 Mnemonic — Properties of α, β, γ**
> **Alpha Is Heavy, Gamma Goes Far**
> α — heavy, most ionising, least penetrating
> γ — no mass, no charge, most penetrating
> β — in between
> *Why it sticks:* heavy objects stop quickly; light rays go far.

### 8.7 Nuclear fission and fusion

**Definition.** **Fission:** a heavy nucleus splits into two lighter ones (²³⁵U + n → Ba + Kr + 3n + ~200 MeV). **Fusion:** light nuclei combine (⁴¹H → ⁴He + 2e⁺ + 2ν + 26 MeV).

**Key facts**
1. Fission is a chain reaction; the multiplication factor k = 1 (critical), >1 (supercritical, bomb).
2. Fusion needs ~10⁷ K (thermonuclear); powers the Sun (p–p cycle).
3. Energy per unit mass is greater for fusion.

**Common errors**
- Saying fusion is easier to control than fission.

### 8.8 Nuclear reactor (outline)

**Definition.** A **reactor** runs a controlled chain reaction.

**Key facts**
1. Fuel: enriched ²³⁵U (or Pu).
2. Moderator (heavy water, graphite) slows neutrons to thermal.
3. Control rods (cadmium, boron) absorb neutrons.
4. Coolant (water, liquid sodium) carries heat to a steam generator.
5. Radiation shield (concrete).

> **🧠 Mnemonic — Parts of a reactor**
> **F-M-C-C-S**
> F — Fuel; M — Moderator; C — Control rods; C — Coolant; S — Shield
> *Why it sticks:* "Fission Makes Careful Cooling Safe".

---

## Unit 9 — Electronic Devices

### 9.1 Energy bands in solids — conductors, insulators, semiconductors

**Definition.** In solids atomic levels broaden into **valence** and **conduction bands**, separated by a forbidden gap E_g.

**Key facts**
1. Conductors: bands overlap, E_g = 0.
2. Semiconductors: E_g ≈ 1 eV (Si 1.1 eV, Ge 0.7 eV).
3. Insulators: E_g > 3 eV (diamond ~5.4 eV).

**Common errors**
- Saying semiconductors have no gap.

### 9.2 Intrinsic and extrinsic semiconductors; n-type and p-type

**Definition.** **Intrinsic:** pure; n_e = n_h = n_i. **Extrinsic:** doped. **n-type:** pentavalent donors (P, As, Sb); **p-type:** trivalent acceptors (B, Al, In, Ga).

**Key facts**
1. n_e n_h = n_i² (mass-action).
2. n-type: majority electrons; p-type: majority holes; both are electrically neutral.
3. Conductivity of intrinsic rises with T.

**Common errors**
- Saying n-type is negatively charged.

> **🧠 Mnemonic — Dopants**
> **5 → n (Negative carriers), 3 → p (Positive holes)**
> Pentavalent (5) gives extra electron: n-type
> Trivalent (3) gives hole: p-type
> *Why it sticks:* five donors = extra negative; three = shortage = positive.

### 9.3 p–n junction, depletion layer and barrier potential

**Definition.** A **p–n junction** forms when p and n regions are joined; diffusion creates the **depletion layer** with a **barrier potential** (Si 0.7 V, Ge 0.3 V).

**Key facts**
1. Depletion layer is devoid of mobile carriers; width ~µm.
2. Forward bias: p to +; barrier narrows. Reverse bias: barrier widens.

**Common errors**
- Thinking drift current flows with no bias; it balances diffusion.

### 9.4 Diode I–V characteristics

**Definition.** The diode conducts in forward bias above the **knee voltage**, and passes negligible reverse saturation current until breakdown.

**Key facts**
1. Forward resistance low; reverse resistance very high.
2. Dynamic resistance r = ΔV/ΔI.
3. Reverse current (µA) is due to minority carriers.

**Worked example.** ΔV = 0.1 V gives ΔI = 20 mA: r = 5 Ω.

**Common errors**
- Calling the diode ohmic.

### 9.5 Half-wave and full-wave rectification; filters

**Definition.** **Rectification** converts AC to pulsating DC.

**Key facts**
1. Half-wave: one diode; output frequency = input f; efficiency 40.6%.
2. Full-wave: two diodes (centre-tap) or four (bridge); output frequency 2f; efficiency 81.2%.
3. Ripple factor smoothed by a capacitor or LC filter.
4. V_dc = V₀/π (half), 2V₀/π (full).

**Common errors**
- Stating full-wave output frequency as f.

### 9.6 Zener diode as a voltage regulator

**Definition.** A **Zener diode** is heavily doped and operated in reverse breakdown, where voltage stays constant.

**Key facts**
1. Mechanisms: Zener (field emission, V < 5 V) and avalanche (V > 5 V).
2. Connect in reverse bias with series resistance R_s; V_out = V_z constant despite input or load changes.
3. R_s = (V_in − V_z)/(I_z + I_L).

**Worked example.** V_in = 12 V, V_z = 6 V, I = 30 mA total: R_s = 6/0.03 = 200 Ω.

**Common errors**
- Connecting it in forward bias.

### 9.7 Special-purpose diodes — LED, photodiode, solar cell

**Definition.** **LED:** forward-biased p–n junction emitting light by recombination. **Photodiode:** reverse-biased; light raises reverse current. **Solar cell:** unbiased junction converting light to emf.

**Key facts**
1. LED uses wide-gap materials (GaAs, GaP); energy of photon ≈ E_g.
2. Photodiode is used as a light detector; photon energy must exceed E_g.
3. Solar cell: no bias; typical emf 0.5–0.8 V.

**Common errors**
- Biasing a photodiode in forward.

> **🧠 Mnemonic — Biasing of special diodes**
> **LED-F, Photo-R, Solar-N, Zener-R**
> LED — Forward; Photodiode — Reverse; Solar cell — No bias; Zener — Reverse
> *Why it sticks:* "Light Emits Forward; Photo Reverses; Solar is Naked of bias".

### 9.8 Transistors — n-p-n and p-n-p; CE characteristics; switch and amplifier

**Definition.** A **transistor** has emitter (heavily doped), base (thin, lightly doped), and collector (large area). Emitter–base forward, collector–base reverse.

**Key facts**
1. I_E = I_B + I_C; α = I_C/I_E; β = I_C/I_B; β = α/(1 − α).
2. CE: input (I_B vs V_BE) characteristic; output (I_C vs V_CE) with active, cut-off, saturation regions.
3. Switch: cut-off (OFF), saturation (ON).
4. Amplifier in active region: voltage gain A_v = −β R_L/R_i; output is 180° out of phase.

**Worked example.** I_B = 40 µA, β = 100: I_C = 4 mA; I_E = 4.04 mA.

**Common errors**
- Biasing both junctions in the same direction in the active region.

### 9.9 Logic gates — AND, OR, NOT, NAND, NOR, XOR; Boolean algebra

**Definition.** A **logic gate** produces output from binary inputs. Boolean expressions: AND Y = A·B, OR Y = A + B, NOT Y = Ā, NAND Y = (A·B)‾, NOR Y = (A + B)‾, XOR Y = A⊕B = AB̄ + ĀB.

**Key facts**
1. AND: 1 only if both 1. OR: 0 only if both 0. NAND: 0 only if both 1. NOR: 1 only if both 0. XOR: 1 if inputs differ.
2. NAND and NOR are universal gates.
3. De Morgan: (A·B)‾ = Ā + B̄; (A + B)‾ = Ā·B̄.
4. Identities: A + A = A, A·Ā = 0, A + Ā = 1.

**Worked example.** NOT from NAND: tie both inputs: Y = (A·A)‾ = Ā.

**Common errors**
- Treating XOR as OR (they differ when both are 1).

> **🧠 Mnemonic — Gate outputs**
> **A-ALL, O-ANY, N-flip, X-DIFFER**
> AND — 1 if ALL inputs 1; OR — 1 if ANY input 1; NAND/NOR — complement of AND/OR; XOR — 1 if inputs DIFFER
> *Why it sticks:* one keyword per gate.

---

## Unit 10 — Communication Systems

### 10.1 Elements of a communication system

**Definition.** A communication system has a **transmitter**, **channel** and **receiver**.

**Key facts**
1. Transducer: converts one form of energy to another (microphone, speaker).
2. Signal: information in electrical form; analogue or digital.
3. Noise: unwanted signal; attenuation: loss of strength; amplification: restoring strength.
4. Range: maximum distance for reception; repeater: receives, amplifies and retransmits.
5. Bandwidth: the range of frequencies used (speech 2800 Hz; music ~20 kHz; TV ~6 MHz).

**Common errors**
- Confusing noise with attenuation.

### 10.2 Bandwidth of signals and transmission media

**Key facts**
1. Speech 300–3100 Hz; music up to 20 kHz; video ~4.2 MHz; TV signal 6 MHz.
2. Media: twisted pair (~1 MHz), coaxial (~750 MHz), optical fibre (~10¹⁵ Hz carrier, enormous bandwidth), free space (radio, microwave).
3. A wider-bandwidth medium can carry more channels.

**Common errors**
- Equating bandwidth of a signal with the carrier frequency.

### 10.3 Propagation of EM waves; ground, sky and space waves; skip distance; line of sight

**Definition.** **Ground wave:** follows the Earth's surface (up to ~2 MHz). **Sky wave:** reflected by the ionosphere (3–30 MHz). **Space wave:** line of sight, above 30 MHz.

**Key facts**
1. Skip distance: the least distance from the transmitter at which a sky wave returns to Earth.
2. LOS range: d = √(2Rh); for two antennas d = √(2Rh_T) + √(2Rh_R).
3. Critical frequency f_c = 9√N_max.
4. Ionosphere layers D, E, F₁, F₂.

**Worked example.** Tower 80 m: d = √(2 × 6.4×10⁶ × 80) = 32 km.

**Common errors**
- Using sky wave for TV frequencies (they pass through the ionosphere).

> **🧠 Mnemonic — Wave propagation vs frequency**
> **G-S-S: Ground (low), Sky (mid), Space (high)**
> Ground wave: up to ~2 MHz; Sky wave: 3–30 MHz; Space wave: >30 MHz
> *Why it sticks:* Earth below, ionosphere above it, space beyond — frequency climbs with altitude.

### 10.4 Need for modulation

**Key facts**
1. Antenna size ~λ/4: at audio frequencies it would be kilometres long.
2. Effective power radiated ∝ (l/λ)².
3. Avoids mixing of signals from different transmitters (frequency allotment).

**Common errors**
- Saying modulation amplifies the signal.

### 10.5 Amplitude modulation — modulation index, production and detection

**Definition.** **AM:** carrier amplitude varies with the message signal; modulation index m = A_m/A_c.

**Key facts**
1. c(t) = A_c sinω_c t [1 + m sinω_m t]; sidebands ω_c ± ω_m; bandwidth = 2f_m.
2. m ≤ 1 to avoid distortion; P_total = P_c(1 + m²/2).
3. Production: a square-law device or modulator; detection: rectifier + RC envelope detector.

**Worked example.** A_c = 10 V, A_m = 6 V: m = 0.6; sidebands at f_c ± f_m.

**Common errors**
- Allowing m > 1 (over-modulation).

### 10.6 Frequency modulation (qualitative)

**Key facts**
1. Carrier frequency varies with the message amplitude; amplitude constant.
2. More noise-immune than AM; larger bandwidth (FM ~200 kHz channel); used in VHF broadcast (88–108 MHz).

**Common errors**
- Thinking FM changes carrier amplitude.

### 10.7 Internet, mobile telephony and GPS (qualitative)

**Key facts**
1. Internet: network of networks using TCP/IP; services: e-mail, WWW, e-commerce.
2. Mobile telephony: area divided into cells, each with a base station; hand-off when moving between cells; operates in the UHF band.
3. GPS: ≥ 4 satellites signal; receiver computes position (3-D) and time from signal travel times.

**Common errors**
- Saying GPS needs only two satellites for 3-D position.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Charge-interaction rule | LR-UA | L R — Like Repel; U A — Unlike Attract |
| 2 | Field of symmetric charge distributions (which power of r) | PLS = 2, 1, 0 | P — Point (and sphere outside): E ∝ 1/r²; L — Line: E ∝ 1/r; S — Sheet: E independent of r (power 0) |
| 3 | Capacitors behave opposite to resistors | C-opposite-R | Series: resistors add, capacitors use reciprocals; Parallel: resistors use reciprocals, capacitors add |
| 4 | Resistance colour code | B B ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 5 | Fleming's rules (which hand?) | MoLe-GeRi | Mo-Le — Motor uses the Left hand (thumb Force, first finger Field, second finger Current); Ge-Ri — Generator uses the Right hand (thumb Motion, first finger Field, second finger induced Current) |
| 6 | Three kinds of magnetic material | D-P-F = Dislike, Prefer, Favourite | D — Diamagnetic: repelled, χ < 0; P — Paramagnetic: weakly attracted, χ small +; F — Ferromagnetic: strongly attracted, χ large + |
| 7 | Phase of current in L and C | CIVIL | C — in a Capacitor, I leads V; V — Voltage …; I — Current …; L — in an inductor (L), V leads I |
| 8 | Transformer losses | FEHC — "Few Eddies Hate Copper" | F — Flux leakage; E — Eddy-current loss; H — Hysteresis loss; C — Copper loss |
| 9 | Four Maxwell equations | GGFA | G — Gauss's law for electricity; G — Gauss's law for magnetism; F — Faraday's law; A — Ampère–Maxwell law |
| 10 | EM spectrum, longest wavelength to shortest | Raging Martians Invaded Venus Using X-ray Guns | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma |
| 11 | Colours of the spectrum | VIBGYOR | V I B G Y O R — Violet, Indigo, Blue, Green, Yellow, Orange, Red |
| 12 | Hydrogen spectral series (n_f = 1 to 5) | Lazy Barbers Prefer Brushing Pet-hair | L — Lyman (1, UV); B — Balmer (2, visible); P — Paschen (3); B — Brackett (4); P — Pfund (5) |
| 13 | Isotope, isobar, isotone | P-A-N | isotoPe — same Protons (Z); isobAr — same mAss number (A); isotoNe — same Neutrons (N) |
| 14 | Properties of α, β, γ | Alpha Is Heavy, Gamma Goes Far | α — heavy, most ionising, least penetrating; γ — no mass, no charge, most penetrating; β — in between |
| 15 | Parts of a reactor | F-M-C-C-S | F — Fuel; M — Moderator; C — Control rods; C — Coolant; S — Shield |
| 16 | Dopants | 5 → n (Negative carriers), 3 → p (Positive holes) | Pentavalent (5) gives extra electron: n-type; Trivalent (3) gives hole: p-type |
| 17 | Biasing of special diodes | LED-F, Photo-R, Solar-N, Zener-R | LED — Forward; Photodiode — Reverse; Solar cell — No bias; Zener — Reverse |
| 18 | Gate outputs | A-ALL, O-ANY, N-flip, X-DIFFER | AND — 1 if ALL inputs 1; OR — 1 if ANY input 1; NAND/NOR — complement of AND/OR; XOR — 1 if inputs DIFFER |
| 19 | Wave propagation vs frequency | G-S-S: Ground (low), Sky (mid), Space (high) | Ground wave: up to ~2 MHz; Sky wave: 3–30 MHz; Space wave: >30 MHz |

---
## Sources
- ISC Physics Class 12 (Nootan / Kumar & Mittal, Nageen Prakashan); H.C. Verma, Concepts of Physics Vol. 2; NCERT Physics Part I & II, Class XII.
- Parent syllabus files: `../CISCE_Class-12_Science-PCM.md` (3.1) and `../CISCE_Class-12_Science-PCB.md` (3.2).
