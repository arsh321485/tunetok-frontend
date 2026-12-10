---
notes_for: school|LD|Class-12|Science-PCB
board: Kerala DHSE (Plus Two) as followed in Lakshadweep (UT); CBSE-track schools use NCERT
level: Class 12 (Plus Two) - Science (PCB)
subject: Physics
textbook: Physics - Part I and Part II, Class XII (SCERT Kerala, KBPS Kochi); NCERT Physics Part I and II, Class XII as reference
session: 2026-27
mnemonic_count: 25
last_written: 2026-10-17
---

# Lakshadweep Plus Two (Class 12) Science (PCB) — Physics: Complete Study Notes
*Based on the syllabus in `../LD_Class-12_Science-PCB.md` §3.1 · Textbook: Physics Part I and II, Class XII (SCERT Kerala, KBPS Kochi)*

## How to use these notes
Nine units follow the Kerala syllabus table in order, plus a tenth short unit on Communication Systems. Every sub-topic in the syllabus Sub-topics column has its own `###` heading. Each gives Definition, Key facts, Formulae, a Worked example, Common errors and, where there is a list, a mnemonic. All mnemonics are collected in the Master List at the end. Exam pattern: TE 60 + PE 20 + CE 20. Constants used: k = 1/(4πε0) = 9×10^9 N m² C⁻², ε0 = 8.85×10^-12 C² N⁻¹ m⁻², e = 1.6×10^-19 C, h = 6.63×10^-34 J s, c = 3×10^8 m s⁻¹, μ0 = 4π×10^-7 T m A⁻¹ (standard textbook values).

> ⚠️ Unverified — the SCERT Kerala texts and the 2026-27 blueprint could not be retrieved directly. Content follows the standard Class XII treatment of each listed sub-topic. Whether junction-transistor circuits, logic gates and Communication Systems remain examinable in 2026-27 is unconfirmed (see Unit X).

---

## Unit I — Electrostatics

### 1.1 Charge, conservation and quantisation

**Definition.** **Electric charge** is the property of matter that gives rise to electrostatic force. Charges are of two kinds: positive and negative. Like charges repel; unlike charges attract.

**Key facts**
1. Charge is **conserved**: the total charge of an isolated system does not change.
2. Charge is **quantised**: q = ne, n an integer, e = 1.6×10^-19 C.
3. Charge is additive (scalar) and invariant with speed.
4. Charging: friction, conduction, induction. SI unit: coulomb (C).

**Formula.** q = ±ne.

**Worked example.** How many electrons make 1 C? n = q/e = 1/(1.6×10^-19) = 6.25×10^18.

**Common errors.** Saying a body "gains charge" by friction; it transfers electrons, total charge is unchanged. Quarks have charge e/3 but are never free, so quantisation in units of e still holds for observable charges.

> **🧠 Mnemonic — Properties of charge**
> **"CAQ" — Conserved, Additive, Quantised**
> C — Conserved
> A — Additive
> Q — Quantised
> *Why it sticks:* three words in a "CAQ" tag you attach to every charge.

### 1.2 Coulomb's law

**Definition.** The force between two stationary point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, along the line joining them.

**Key facts**
1. Vector form: F12 = k q1 q2 r̂21 / r².
2. In a medium of relative permittivity εr: F = k q1 q2 /(εr r²).
3. Obeys Newton's third law; central force; much stronger than gravity.

**Formula.** F = (1/4πε0) q1q2/r², k = 9×10^9 N m² C⁻².

**Worked example.** Two charges 2 μC and 3 μC are 30 cm apart in air. F = 9×10^9 × 2×10^-6 × 3×10^-6 /(0.3)² = 0.054/0.09 = 0.6 N.

**Common errors.** Forgetting to convert μC to C and cm to m; using r instead of r² in the denominator.

### 1.3 Superposition

**Definition.** The **principle of superposition**: the net force on a charge due to several charges is the vector sum of the forces due to each charge taken alone, unaffected by other charges.

**Key facts**
1. Force between two charges is unchanged by the presence of a third.
2. Applies to fields and potentials too (field: vector sum; potential: algebraic sum).

**Formula.** F = F1 + F2 + … (vector sum).

**Worked example.** Charges +q at (0,0), +q at (a,0); force on a charge +q at (0,a): each force magnitude kq²/a² (from the first, along +y) and kq²/(2a²) (from the second, along 135°). Resolve and add components.

**Common errors.** Adding magnitudes without regard to direction.

### 1.4 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge placed there: E = F/q0 (as q0 → 0). Unit N C⁻¹ or V m⁻¹.

**Key facts**
1. Point charge: E = kq/r², radial.
2. **Field lines**: start on positive, end on negative; never cross; tangent gives direction; density gives magnitude; they do not form closed loops; they are normal to a conductor surface.

**Formula.** E = F/q0; E = q/(4πε0 r²).

**Worked example.** A 5 nC charge: field at 0.3 m = 9×10^9 × 5×10^-9/0.09 = 500 N C⁻¹.

**Common errors.** Saying field lines are paths of a moving charge (they are only so for straight lines starting at rest); drawing crossing lines.

> **🧠 Mnemonic — Properties of field lines**
> **"SNNO" — say "No" to crossing lines**
> S — Start on +, end on −
> N — Never intersect
> N — Normal to a conductor surface
> O — Open curves, no closed loops
> *Why it sticks:* "SNNO" sounds like "say no" to crossing lines.

### 1.5 Electric dipole and its field

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q × 2a, directed from −q to +q. Unit C m.

**Key facts**
1. Axial point (distance r from centre, r >> a): E = 2kp/r³, along p.
2. Equatorial point: E = kp/r³, opposite to p.
3. Axial field is twice the equatorial field.
4. Dipole field falls as 1/r³ (faster than a point charge, 1/r²).

**Formula.** E_axial = 2p/(4πε0 r³); E_eq = p/(4πε0 r³).

**Worked example.** p = 4×10^-9 C m: E_axial at 0.5 m = 2 × 9×10^9 × 4×10^-9 / 0.125 = 576 N C⁻¹.

**Common errors.** Taking p from + to −; using the formula for r comparable to a.

### 1.6 Torque on a dipole

**Definition.** A dipole in a uniform field E experiences zero net force but a **torque** τ = p × E.

**Key facts**
1. Magnitude τ = pE sin θ, θ angle between p and E.
2. Maximum at θ = 90°, zero at 0° (stable) and 180° (unstable equilibrium).
3. In a non-uniform field there is also a net force.

**Formula.** τ = pE sin θ.

**Worked example.** p = 2×10^-8 C m in E = 10^4 N C⁻¹ at 30°: τ = 2×10^-8 × 10^4 × 0.5 = 10^-4 N m.

**Common errors.** Using cos θ; forgetting that net force is zero in a uniform field.

### 1.7 Electric flux

**Definition.** **Electric flux** through a surface is the number of field lines crossing it: Φ = ∮ E · dS. Unit N m² C⁻¹.

**Key facts**
1. Scalar quantity. For a plane area in uniform field, Φ = EA cos θ, θ between E and the area normal.
2. Outward normal is taken for a closed surface; flux out is positive.

**Formula.** Φ = E A cos θ.

**Worked example.** E = 200 N C⁻¹ at 60° to the normal of a 0.5 m² plate: Φ = 200 × 0.5 × 0.5 = 50 N m² C⁻¹.

**Common errors.** Taking θ as the angle with the surface rather than with the normal.

### 1.8 Gauss's theorem and applications to an infinite line, plane sheet and charged shell

**Definition.** **Gauss's theorem**: the total flux through a closed surface equals 1/ε0 times the net charge enclosed. Φ = q_enc/ε0.

**Key facts**
1. Infinite line charge (λ per unit length): E = λ/(2πε0 r).
2. Infinite plane sheet (σ): E = σ/(2ε0), independent of distance; near a conductor surface E = σ/ε0.
3. Thin spherical shell (radius R, charge q): outside E = kq/r²; on the surface E = kq/R²; inside E = 0.
4. Pick a Gaussian surface exploiting symmetry (cylinder, pillbox, sphere).

**Formula.** ∮E·dS = q/ε0.

**Worked example.** σ = 4×10^-6 C m⁻² sheet: E = σ/2ε0 = 4×10^-6/(2×8.85×10^-12) = 2.26×10^5 N C⁻¹.

**Common errors.** Using the sheet formula σ/2ε0 for a conductor (use σ/ε0); including charges outside the surface in q_enc (they contribute zero net flux but do affect E itself).

> **🧠 Mnemonic — Gauss results**
> **"L-P-S: Line over 2π, Plane over 2, Shell inside nothing"**
> L — Line: E = λ/(2πε0 r)
> P — Plane: E = σ/(2ε0)
> S — Shell: E = 0 inside, kq/r² outside
> *Why it sticks:* "LPS" follows the order of the syllabus.

### 1.9 Electric potential and potential difference

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q. **Potential difference** V_AB is the work done per unit charge in moving it from A to B. Unit volt (J C⁻¹).

**Key facts**
1. E = −dV/dr: the field points towards decreasing potential.
2. Scalar; 1 V = 1 J C⁻¹.
3. Work W = q(V_B − V_A), independent of path (conservative field).

**Formula.** V = W/q; E = −dV/dx.

**Worked example.** Work to move 2 μC between points of potential difference 50 V: W = 2×10^-6 × 50 = 10^-4 J.

**Common errors.** Treating potential as a vector; sign errors in W = q ΔV.

### 1.10 Potential due to a point charge, dipole and system of charges

**Definition.** Potential of a point charge: V = q/(4πε0 r).

**Key facts**
1. Dipole: V = p cos θ /(4πε0 r²) (r >> a); on the equatorial line V = 0; on the axis V = p/(4πε0 r²).
2. System of charges: V = Σ q_i/(4πε0 r_i) (algebraic sum).

**Formula.** V = kq/r; V_dipole = kp cos θ/r².

**Worked example.** +3 nC and −3 nC at the ends of a 0.2 m line; potential at the midpoint = k(3e-9)/0.1 − k(3e-9)/0.1 = 0.

**Common errors.** Including sign incorrectly; forgetting that V = 0 at the dipole equator but E ≠ 0 there.

### 1.11 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which the potential is the same at every point.

**Key facts**
1. No work is done in moving a charge over it.
2. Field is always perpendicular to the equipotential surface and points towards lower potential.
3. Point charge: concentric spheres; uniform field: parallel planes. Two equipotentials never intersect.
4. A conductor's surface is equipotential.

**Formula.** ΔV = 0 along the surface; E = −dV/dn.

**Worked example.** Moving a charge from one point on the 100 V sphere to another point on it: W = q × 0 = 0.

**Common errors.** Saying E is zero on an equipotential surface; it is perpendicular to it, not zero.

### 1.12 Potential energy of a charge system and of a dipole in a field

**Definition.** The **potential energy** of a system of charges is the work done in assembling the system from infinity.

**Key facts**
1. Two charges: U = kq1q2/r.
2. Three charges: U = k(q1q2/r12 + q2q3/r23 + q1q3/r13).
3. Dipole in uniform field: U = −pE cos θ = −p·E; minimum (−pE) at θ = 0, maximum (+pE) at 180°.
4. Work to rotate the dipole from θ1 to θ2: W = pE(cos θ1 − cos θ2).

**Formula.** U = kq1q2/r; U_dipole = −pE cos θ.

**Worked example.** 2 μC and 3 μC at 0.5 m: U = 9×10^9 × 6×10^-12/0.5 = 0.108 J.

**Common errors.** Dropping the sign of charges in U; counting each pair twice.

### 1.13 Conductors and insulators

**Definition.** **Conductors** have free charge carriers; **insulators** have almost none.

**Key facts**
1. Inside a conductor in electrostatics: E = 0; potential constant throughout.
2. Net charge resides on the surface; field just outside is σ/ε0 normal to the surface.
3. Electrostatic shielding: a cavity inside a conductor is free of field.
4. Charge concentrates at sharp points (basis of lightning conductors).

**Formula.** E_surface = σ/ε0.

**Worked example.** σ = 8.85×10^-6 C m⁻²: E = 8.85×10^-6/8.85×10^-12 = 10^6 N C⁻¹.

**Common errors.** Saying potential is zero inside a conductor (it is constant, not zero).

### 1.14 Free charges and bound charges

**Definition.** **Free charges** can move through the material (conduction electrons). **Bound charges** are tied to atoms or molecules and can only shift slightly.

**Key facts**
1. Conductor: free charges respond to a field and rearrange until the internal field is zero.
2. Dielectric: bound charges are displaced slightly, giving induced surface charge.
3. Induced bound charge reduces the net field inside the dielectric.

**Formula.** E_net = E0 − E_induced (inside a dielectric).

**Worked example.** Dielectric of K = 4 in field E0 = 8×10^4 V m⁻¹: E = E0/K = 2×10^4 V m⁻¹.

**Common errors.** Believing a dielectric completely cancels the field as a conductor does.

### 1.15 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator that polarises in an electric field. **Polarisation** P is dipole moment per unit volume.

**Key facts**
1. **Polar** molecules (permanent dipoles, e.g. H2O) align; **non-polar** molecules (e.g. N2, O2) acquire induced dipoles.
2. Dielectric constant K = ε/ε0 = C/C0.
3. Field in dielectric E = E0/K; induced surface charge reduces the field.

**Formula.** K = E0/E.

**Worked example.** K = 5, E0 = 10^5: E = 2×10^4 V m⁻¹.

**Common errors.** Mixing up polar and non-polar; saying a dielectric has K < 1.

> **🧠 Mnemonic — Polar vs non-polar**
> **"Polar = Permanent, Non-polar = Needs a field"**
> P — Polar: Permanent dipole (H2O, HCl)
> N — Non-polar: Needs a field to make a dipole (N2, CO2)
> *Why it sticks:* P-P and N-N.

### 1.16 Capacitors and capacitance

**Definition.** A **capacitor** is a pair of conductors separated by an insulator that stores charge. **Capacitance** C = Q/V. Unit farad (C V⁻¹).

**Key facts**
1. C depends only on geometry and the medium, not on Q or V.
2. Isolated sphere: C = 4πε0 R.
3. 1 F is large; μF, nF, pF used.

**Formula.** C = Q/V.

**Worked example.** 10 μC at 5 V: C = 2 μF.

**Common errors.** Claiming C changes with the charge given.

### 1.17 Parallel-plate capacitor with and without dielectric

**Definition.** Parallel-plate capacitor of plate area A and separation d.

**Key facts**
1. With air/vacuum: C0 = ε0 A/d.
2. Full dielectric of constant K: C = K ε0 A/d.
3. Slab of thickness t (conducting, t = d): C = ε0A/(d − t); dielectric slab: C = ε0A/(d − t + t/K).
4. Battery connected: V constant, Q becomes KQ0. Battery disconnected: Q constant, V becomes V0/K.

**Formula.** C = ε0 A/d; C = Kε0 A/d.

**Worked example.** A = 0.01 m², d = 1 mm: C0 = 8.85×10^-12 × 0.01/10^-3 = 8.85×10^-11 F; with K = 6, C = 5.3×10^-10 F.

**Common errors.** Using d in cm; forgetting which quantity stays constant after the battery is removed.

### 1.18 Capacitors in series and parallel

**Definition.** Combinations of capacitors.

**Key facts**
1. Series: same charge, 1/C = 1/C1 + 1/C2 + …, voltage divides.
2. Parallel: same voltage, C = C1 + C2 + …, charge divides.
3. Series total C is smaller than the smallest; parallel total is larger.

**Formula.** Series: 1/Cs = Σ 1/Ci; parallel: Cp = ΣCi.

**Worked example.** 2 μF and 3 μF: series = 6/5 = 1.2 μF; parallel = 5 μF.

**Common errors.** Using the resistor rules (the formulas are reversed for capacitors).

> **🧠 Mnemonic — Capacitors versus resistors**
> **"Capacitors are Contrary"**
> C — Capacitors in series: add reciprocals (opposite of resistors)
> C — Capacitors in parallel: add directly (opposite of resistors)
> *Why it sticks:* contrary means the reverse of the resistor rule.

### 1.19 Energy stored in a capacitor

**Definition.** Work done in charging a capacitor is stored in its electric field.

**Key facts**
1. U = ½ CV² = ½ QV = Q²/2C.
2. Energy density u = ½ ε0 E².
3. Connecting two capacitors by wires loses energy as heat/radiation: common V = (C1V1 + C2V2)/(C1 + C2); loss = C1C2(V1 − V2)²/[2(C1 + C2)].

**Formula.** U = ½ CV².

**Worked example.** 4 μF at 100 V: U = 0.5 × 4×10^-6 × 10^4 = 0.02 J.

**Common errors.** Forgetting the ½; assuming energy is conserved when two capacitors are joined.

---

## Unit II — Current Electricity

### 2.1 Electric current

**Definition.** **Electric current** is the rate of flow of charge through a cross-section: I = dq/dt. Unit ampere (C s⁻¹). Conventional current is in the direction of positive charge flow, opposite to electron flow.

**Key facts**
1. Scalar quantity though it has a direction.
2. **Current density** J = I/A (A m⁻²), a vector.
3. Steady current: charge crossing every section per second is equal.

**Formula.** I = q/t.

**Worked example.** 1200 C through a wire in 2 minutes: I = 1200/120 = 10 A.

**Common errors.** Calling current a vector; reversing direction for electrons.

### 2.2 Drift velocity, mobility and relation to current

**Definition.** **Drift velocity** v_d is the average velocity of free electrons under an applied field. **Mobility** μ = v_d/E.

**Key facts**
1. v_d = −eEτ/m (τ = relaxation time).
2. I = n e A v_d (n = free electron density, A = cross-section).
3. Drift speed is of the order of 10^-4 m s⁻¹, yet current starts instantly because the field travels at nearly the speed of light.
4. μ unit m² V⁻¹ s⁻¹.

**Formula.** I = neAv_d; μ = eτ/m.

**Worked example.** I = 2 A, A = 1 mm² = 10^-6 m², n = 8.5×10^28 m⁻³: v_d = 2/(8.5×10^28 × 1.6×10^-19 × 10^-6) = 1.47×10^-4 m s⁻¹.

**Common errors.** Mixing up drift speed with signal speed.

### 2.3 Ohm's law

**Definition.** At constant temperature, the current through a conductor is directly proportional to the potential difference across it: V = IR.

**Key facts**
1. R = V/I, unit ohm (Ω).
2. Microscopic form: J = σE.
3. Valid only for **ohmic** conductors under constant physical conditions.

**Formula.** V = IR; R = ρl/A.

**Worked example.** 12 V gives 3 A: R = 4 Ω.

**Common errors.** Treating V = IR as a universal law; it is a property of certain materials.

### 2.4 V–I characteristics, ohmic and non-ohmic conductors

**Definition.** **Ohmic** conductors give a straight-line V–I graph through the origin; **non-ohmic** ones do not.

**Key facts**
1. Ohmic: metals at constant temperature.
2. Non-ohmic: diode, thermistor, bulb filament, electrolytes, vacuum tube.
3. Slope of V–I graph gives R (for ohmic).

**Formula.** R = ΔV/ΔI (ohmic); R = V/I (non-ohmic at a point).

**Worked example.** Graph through (0,0) and (4 V, 2 A) is a straight line: R = 2 Ω.

**Common errors.** Reading R from the slope of an I–V graph without inverting.

### 2.5 Resistivity and conductivity

**Definition.** **Resistivity** ρ is the resistance of a unit cube of material: R = ρl/A. **Conductivity** σ = 1/ρ.

**Key facts**
1. ρ = m/(ne²τ); depends on material and temperature, not on dimensions.
2. Unit of ρ: Ω m; of σ: S m⁻¹ (Ω⁻¹ m⁻¹).
3. Stretching a wire to n times its length makes R become n² R (volume constant).

**Formula.** ρ = RA/l.

**Worked example.** Wire of resistance 4 Ω stretched to double length: R' = 4 × 4 = 16 Ω.

**Common errors.** Using doubled length alone (forgetting the area decrease).

### 2.6 Temperature dependence of resistance

**Definition.** For metals R increases with temperature: R_T = R_0 [1 + α(T − T0)], α = temperature coefficient of resistance.

**Key facts**
1. Metals: positive α; semiconductors: negative α; alloys (manganin, constantan): very small α.
2. Reason in metals: more collisions, relaxation time τ reduces.
3. Semiconductors: more carriers on heating, resistance falls.
4. Nichrome has high resistivity and is used in heating elements.

**Formula.** R_t = R_0(1 + αΔt).

**Worked example.** R_0 = 100 Ω at 0°C, α = 0.004 °C⁻¹: at 50°C R = 100 (1 + 0.2) = 120 Ω.

**Common errors.** Saying semiconductors behave like metals; using Celsius vs kelvin mix-ups (differences are equal).

### 2.7 Electrical energy and power

**Definition.** **Electrical power** P = VI is energy transferred per unit time. Heat produced H = I²Rt (Joule's law).

**Key facts**
1. P = VI = I²R = V²/R.
2. Energy in kilowatt-hour: 1 kWh = 3.6×10^6 J.
3. Power transmitted at high voltage reduces I²R loss.

**Formula.** H = I²Rt = V²t/R.

**Worked example.** 1 kW heater on for 3 h: energy = 3 kWh = 10.8×10^6 J.

**Common errors.** Using P = V²/R with V that is not the voltage across the element.

### 2.8 Series and parallel combination of resistors

**Definition.** Rules for combining resistors.

**Key facts**
1. Series: R = R1 + R2 + …; same current.
2. Parallel: 1/R = 1/R1 + 1/R2 + …; same voltage.
3. Two in parallel: R = R1R2/(R1 + R2).

**Formula.** Rs = ΣR; 1/Rp = Σ1/R.

**Worked example.** 6 Ω and 3 Ω in parallel: R = 18/9 = 2 Ω.

**Common errors.** Forgetting to invert 1/Rp.

> **🧠 Mnemonic — Series vs parallel**
> **"Series = Same current; Parallel = Potential same"**
> S — Series: same current, resistances add
> P — Parallel: same potential (voltage), reciprocals add
> *Why it sticks:* S–S and P–P.

### 2.9 Internal resistance and EMF of a cell

**Definition.** **EMF** ε is the potential difference across a cell in open circuit (work done per unit charge by the cell). **Internal resistance** r is the resistance of the electrolyte.

**Key facts**
1. Terminal voltage V = ε − Ir (discharging); V = ε + Ir (charging).
2. I = ε/(R + r).
3. r = R(ε/V − 1) = R (ε − V)/V.

**Formula.** V = ε − Ir.

**Worked example.** ε = 1.5 V, R = 4 Ω, I = 0.3 A: V = IR = 1.2 V; r = (1.5 − 1.2)/0.3 = 1 Ω.

**Common errors.** Saying EMF is a force; EMF equals terminal voltage only in open circuit.

### 2.10 Cells in series and parallel

**Definition.** Combining n identical cells (EMF ε, internal resistance r).

**Key facts**
1. Series: ε_eq = nε, r_eq = nr; I = nε/(R + nr).
2. Parallel: ε_eq = ε, r_eq = r/n; I = ε/(R + r/n).
3. Series is good when R >> r; parallel is good when R << r.
4. Mixed grouping (m rows of n cells): maximum current when nr/m = R.

**Formula.** I = nε/(R + nr) (series).

**Worked example.** 4 cells of 1.5 V, 0.5 Ω in series to 10 Ω: I = 6/(10 + 2) = 0.5 A.

**Common errors.** Using parallel EMF = sum.

### 2.11 Kirchhoff's rules

**Definition.** **Junction rule** (KCL): algebraic sum of currents at a junction is zero (charge conservation). **Loop rule** (KVL): algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: crossing a resistor along the current: −IR; against: +IR; crossing a cell from − to +: +ε.
2. Choose independent loops; number of equations = unknowns.

**Formula.** ΣI = 0; ΣIR + Σε = 0 (with signs).

**Worked example.** Loop with 10 V cell, 2 Ω and 3 Ω in series: 10 − 2I − 3I = 0, so I = 2 A.

**Common errors.** Sign mistakes; counting the same loop equation twice.

> **🧠 Mnemonic — Kirchhoff's rules**
> **"Junction = Charge, Loop = Energy"**
> J — Junction rule conserves charge (current in = current out)
> L — Loop rule conserves energy (ΣV = 0)
> *Why it sticks:* J-C, L-E; "Jack Calls, Liz Emails".

### 2.12 Wheatstone bridge

**Definition.** Four resistances P, Q, R, S in a diamond with a galvanometer across the middle.

**Key facts**
1. Balance (null) condition: P/Q = R/S, galvanometer current zero.
2. At balance the arms can be interchanged with the battery and galvanometer; the condition is unchanged.
3. Used to find an unknown resistance.

**Formula.** P/Q = R/S.

**Worked example.** P = 10 Ω, Q = 20 Ω, R = 15 Ω: S = RQ/P = 30 Ω.

**Common errors.** Cross-multiplying incorrectly, e.g. PQ = RS.

### 2.13 Metre bridge

**Definition.** A practical Wheatstone bridge made of a 1 m wire; the unknown resistance S is compared with a known R.

**Key facts**
1. Balance at length l from the left: R/S = l/(100 − l).
2. Principle: resistance of wire is proportional to its length (uniform).
3. Best accuracy when null point is near 50 cm.
4. Copper strips have negligible resistance; end corrections are applied.

**Formula.** S = R (100 − l)/l.

**Worked example.** R = 5 Ω, l = 40 cm: S = 5 × 60/40 = 7.5 Ω.

**Common errors.** Reversing the lengths.

### 2.14 Potentiometer — comparison of EMF and measurement of internal resistance

**Definition.** A **potentiometer** is a long uniform wire carrying a steady current, used for measuring potential difference without drawing current at balance.

**Key facts**
1. Potential gradient k = V/L is constant along the wire.
2. Comparison of EMFs: ε1/ε2 = l1/l2.
3. Internal resistance: r = R (l1 − l2)/l2, with l1 the balance length with cell on open circuit and l2 with resistance R across the cell.
4. More sensitive than a voltmeter and acts as an ideal voltmeter at balance.

**Formula.** ε1/ε2 = l1/l2; r = R(l1 − l2)/l2.

**Worked example.** l1 = 60 cm, l2 = 50 cm, R = 10 Ω: r = 10 × 10/50 = 2 Ω.

**Common errors.** Forgetting the driver cell must have EMF greater than the cells being compared.

---

## Unit III — Magnetic Effects of Current and Magnetism

### 3.1 Concept of the magnetic field

**Definition.** The **magnetic field** B is the region around a moving charge or magnet in which another moving charge or magnet experiences a force. Unit tesla (T = N A⁻¹ m⁻¹); 1 gauss = 10^-4 T.

**Key facts**
1. Magnetic field lines form closed loops; there are no isolated poles.
2. Field is a vector; direction given by the right-hand rule.
3. Lorentz force on a moving charge: F = qv × B.

**Formula.** F = qvB sin θ.

**Worked example.** Electron at 10^6 m s⁻¹ perpendicular to 0.1 T: F = 1.6×10^-19 × 10^6 × 0.1 = 1.6×10^-14 N.

**Common errors.** Believing a static charge feels a magnetic force.

### 3.2 Oersted's experiment

**Definition.** Oersted (1820) observed that a compass needle deflects near a current-carrying wire, showing that **a current produces a magnetic field**.

**Key facts**
1. Deflection reverses when the current reverses.
2. Field lines are concentric circles around a straight wire.
3. Direction by **right-hand thumb rule**: thumb along the current, curled fingers give the field direction.

**Formula.** B = μ0 I/(2πr) for a long straight wire.

**Worked example.** I = 5 A, r = 10 cm: B = 2×10^-7 × 5/0.1 = 10^-5 T.

**Common errors.** Using the left hand; thinking the needle deflects only when current is large.

### 3.3 Biot–Savart law and application to a current-carrying circular loop

**Definition.** **Biot–Savart law**: the field due to a current element I dl at a point at displacement r is dB = (μ0/4π) I dl × r̂ / r².

**Key facts**
1. On the axis of a circular loop (radius R, N turns, distance x): B = μ0 N I R²/[2(R² + x²)^{3/2}].
2. At the centre: B = μ0 N I/(2R).
3. The direction is along the axis, given by the right-hand rule.

**Formula.** dB = (μ0/4π) I dl sin θ/r².

**Worked example.** 10 turns, R = 5 cm, I = 2 A: B = 4π×10^-7 × 10 × 2 /(2×0.05) = 2.5×10^-4 T.

**Common errors.** Applying centre formula at off-centre axial points.

### 3.4 Ampère's law and applications to a straight wire and solenoid

**Definition.** **Ampère's circuital law**: ∮B·dl = μ0 I_enc.

**Key facts**
1. Straight wire: B = μ0 I/(2πr).
2. Solenoid (n turns per unit length): B = μ0 n I inside, near zero outside.
3. Toroid: B = μ0 N I/(2πr).

**Formula.** B = μ0 n I.

**Worked example.** 500 turns/m, 2 A: B = 4π×10^-7 × 500 × 2 = 1.26×10^-3 T.

**Common errors.** Using total turns N in place of n (turns per metre).

### 3.5 Force on a moving charge in magnetic and electric fields

**Definition.** The combined **Lorentz force** is F = q(E + v × B).

**Key facts**
1. Magnetic force does no work (always ⟂ v); only changes direction.
2. Charge entering ⟂ to B moves in a circle: r = mv/(qB), period T = 2πm/(qB) (independent of v).
3. Velocity selector: undeflected when qE = qvB, so v = E/B.
4. At angle θ: helical path, pitch = v cos θ × T.

**Formula.** r = mv/qB; T = 2πm/qB.

**Worked example.** Proton (m = 1.67×10^-27 kg) at 10^6 m s⁻¹ in 0.5 T: r = 1.67×10^-27×10^6/(1.6×10^-19×0.5) = 2.09×10^-2 m.

**Common errors.** Claiming the magnetic force increases kinetic energy.

### 3.6 Cyclotron

**Definition.** A **cyclotron** accelerates charged particles using an oscillating electric field between two D-shaped hollow electrodes (dees) placed in a perpendicular magnetic field.

**Key facts**
1. Frequency f = qB/(2πm), independent of speed and radius, so a fixed-frequency oscillator works.
2. Maximum KE = q²B²R²/(2m).
3. Limitation: relativistic mass increase; unsuitable for electrons.

**Formula.** f = qB/2πm; K_max = q²B²R²/2m.

**Worked example.** Proton, B = 1.0 T: f = 1.6×10^-19×1/(2π×1.67×10^-27) = 1.52×10^7 Hz.

**Common errors.** Thinking the magnetic field accelerates the particle; the electric field does.

### 3.7 Force on a current-carrying conductor

**Definition.** A conductor of length l carrying I in field B experiences F = I l × B.

**Key facts**
1. Magnitude F = BIl sin θ; maximum at 90°, zero if parallel.
2. Direction by Fleming's left-hand rule: First finger — Field; seCond finger — Current; Thumb — Thrust (motion).

**Formula.** F = BIl sin θ.

**Worked example.** B = 0.2 T, I = 5 A, l = 0.3 m at 90°: F = 0.3 N.

**Common errors.** Using the right-hand rule (used for generators) rather than the left.

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **"FCT" — First Field, seCond Current, Thumb Thrust**
> F — First finger: Field (B)
> C — seCond finger: Current (I)
> T — Thumb: Thrust (force/motion)
> *Why it sticks:* left hand for the motor: think "LEFT = Lift/Launch".

### 3.8 Force between two parallel current-carrying conductors and definition of the ampere

**Definition.** Parallel conductors carrying currents I1 and I2 at separation d exert force per unit length f = μ0 I1 I2/(2πd).

**Key facts**
1. Same direction: attract; opposite directions: repel.
2. **Ampere**: that steady current which, in two long parallel wires 1 m apart in vacuum, produces a force of 2×10^-7 N per metre length.

**Formula.** F/l = μ0 I1I2/(2πd).

**Worked example.** I1 = I2 = 10 A, d = 0.1 m: F/l = 2×10^-7×100/0.1 = 2×10^-4 N m⁻¹.

**Common errors.** Reversing "like currents attract" (opposite to charges).

### 3.9 Torque on a current loop in a magnetic field

**Definition.** A loop of N turns and area A carrying I in uniform B: net force zero, torque τ = NIAB sin θ (θ between B and the area normal), i.e. τ = m × B.

**Key facts**
1. Maximum when the plane is parallel to B.
2. Principle of the moving-coil galvanometer and the motor.
3. Radial field gives constant torque NIAB.

**Formula.** τ = NIAB sin θ.

**Worked example.** N = 100, A = 2×10^-3 m², I = 0.5 A, B = 0.2 T at 90°: τ = 100 × 0.5 × 2×10^-3 × 0.2 = 0.02 N m.

**Common errors.** Taking θ from the plane instead of the normal.

### 3.10 Moving-coil galvanometer, its current sensitivity and conversion to ammeter and voltmeter

**Definition.** A **moving-coil galvanometer** detects small currents using the torque on a coil in a radial field; at equilibrium NIAB = kθ.

**Key facts**
1. Current sensitivity = θ/I = NAB/k; voltage sensitivity = θ/V = NAB/(kR).
2. **Ammeter**: low resistance **shunt** S in parallel: S = I_g G/(I − I_g).
3. **Voltmeter**: high resistance R in series: R = V/I_g − G.
4. Ideal ammeter resistance → 0; ideal voltmeter → ∞.
5. Increasing N lowers voltage sensitivity unless resistance is controlled.

**Formula.** θ/I = NAB/k.

**Worked example.** G = 50 Ω, I_g = 5 mA, convert to 0–1 A: S = 0.005×50/(1 − 0.005) = 0.251 Ω.

**Common errors.** Putting the shunt in series.

> **🧠 Mnemonic — Ammeter vs voltmeter conversion**
> **"APSV" — Ammeter Parallel Shunt, Voltmeter Series**
> A — Ammeter: Parallel low-resistance shunt
> V — Voltmeter: Series high resistance
> *Why it sticks:* A with P (parallel), V with S (series).

### 3.11 Current loop as a magnetic dipole and its magnetic dipole moment

**Definition.** A current loop behaves as a **magnetic dipole** with moment m = NIA, directed along the normal by the right-hand rule. Unit A m².

**Key facts**
1. Orbiting electron: m = (e/2m_e) L (Bohr magneton μ_B = 9.27×10^-24 A m²).
2. Torque τ = m × B; energy U = −m·B.
3. On the axis (far): B = μ0 2m/(4π x³).

**Formula.** m = NIA.

**Worked example.** 20 turns, radius 0.05 m, 2 A: m = 20 × 2 × π × 0.0025 = 0.314 A m².

**Common errors.** Direction of m reversed.

### 3.12 Bar magnet as an equivalent solenoid

**Definition.** A bar magnet is equivalent to a finite solenoid of the same moment: m = NIA (pole strength × length).

**Key facts**
1. Axial field: B = (μ0/4π) 2m/r³.
2. Equatorial field: B = (μ0/4π) m/r³, opposite to m.
3. Cutting a magnet gives two smaller magnets; poles never isolated.
4. Torque on a bar magnet in a uniform field: τ = mB sin θ.

**Formula.** B_axial = 2 B_equatorial.

**Worked example.** m = 5 A m² at r = 0.5 m axially: B = 10^-7 × 2 × 5/0.125 = 8×10^-6 T.

**Common errors.** Applying the formula at distances not much larger than the magnet length.

### 3.13 Magnetic field lines

**Definition.** Magnetic field lines are continuous closed curves giving the direction of B at a point (tangent) and its strength (density).

**Key facts**
1. Outside a magnet they go N to S; inside, S to N.
2. Never intersect; closed loops.
3. Tangent at a point gives the direction of the field.
4. Net flux through a closed surface is zero (Gauss's law for magnetism).

**Formula.** ∮B·dS = 0.

**Worked example.** A sphere around a bar magnet: flux in equals flux out, net zero.

**Common errors.** Saying the lines begin at the north pole and end at the south pole.

### 3.14 Magnetic field of the earth and magnetic elements

**Definition.** The earth behaves as a magnetic dipole (south magnetic pole near geographic north). The **magnetic elements** specify the field at a place.

**Key facts**
1. **Declination (D)**: angle between geographic and magnetic meridians.
2. **Dip / inclination (δ)**: angle the total field makes with the horizontal.
3. **Horizontal component (B_H)**: B_H = B cos δ; B_V = B sin δ; tan δ = B_V/B_H; B = √(B_H² + B_V²).
4. At the magnetic equator δ = 0; at the poles δ = 90°.

**Formula.** tan δ = B_V/B_H.

**Worked example.** B_H = 0.3 G, δ = 60°: B_V = 0.3 tan 60 = 0.52 G.

**Common errors.** Confusing declination with dip.

> **🧠 Mnemonic — Elements of earth's magnetism**
> **"DHD" — Declination, Horizontal component, Dip**
> D — Declination
> H — Horizontal component of earth's field
> D — Dip (inclination)
> *Why it sticks:* three D-H-D letters for the three elements.

### 3.15 Para-, dia- and ferromagnetic substances

**Definition.** Classification by magnetic susceptibility χ and permeability μr = 1 + χ.

**Key facts**
1. **Diamagnetic**: χ small, negative (−10^-5), repelled by a field, e.g. Bi, Cu, water. Perfect diamagnet: superconductor, χ = −1.
2. **Paramagnetic**: χ small, positive, weakly attracted, e.g. Al, Na, O2; χ = C/T (Curie's law).
3. **Ferromagnetic**: χ large, strongly attracted, e.g. Fe, Co, Ni; domains; lose ferromagnetism above the **Curie temperature**; show hysteresis.
4. Hysteresis: soft iron — low retentivity and coercivity (electromagnets); steel — high retentivity and coercivity (permanent magnets).

**Formula.** χ = M/H; μr = 1 + χ.

**Worked example.** χ = 599: μr = 600.

**Common errors.** Saying paramagnetic materials are strongly attracted.

> **🧠 Mnemonic — Dia, Para, Ferro**
> **"DiaDown, ParaPlus, FerroFat"**
> D — Dia: χ negative, repelled
> P — Para: χ small positive, weakly attracted
> F — Ferro: χ large positive, strongly attracted
> *Why it sticks:* Down/Plus/Fat describe sign and size of χ.

### 3.16 Electromagnets and permanent magnets

**Definition.** An **electromagnet** is a soft-iron core in a solenoid; magnetic only while current flows. A **permanent magnet** retains magnetism.

**Key facts**
1. Electromagnet core: soft iron — high permeability, low retentivity, low coercivity, low hysteresis loss.
2. Permanent magnet: steel/alnico — high retentivity and high coercivity.
3. Uses: electromagnets in cranes, relays, bells; permanent magnets in compasses, loudspeakers.

**Formula.** B = μ0 μr n I (core in solenoid).

**Worked example.** Core with μr = 500, n = 1000 m⁻¹, I = 1 A: B = 4π×10^-7 × 500 × 1000 = 0.63 T.

**Common errors.** Choosing steel for electromagnet cores.

---

## Unit IV — Electromagnetic Induction and Alternating Currents

### 4.1 Faraday's laws

**Definition.** **Magnetic flux** Φ = B·A = BA cos θ (unit weber, Wb = T m²). **Faraday's laws**: (1) an EMF is induced whenever the magnetic flux linked with a circuit changes; (2) the magnitude of the induced EMF equals the rate of change of flux.

**Key facts**
1. For N turns: ε = −N dΦ/dt.
2. Flux can change by changing B, A or the angle θ.
3. Motional EMF: ε = Blv for a rod of length l moving at v ⟂ B.

**Formula.** ε = −N dΦ/dt; ε = Blv.

**Worked example.** Flux through a 100-turn coil changes from 0.05 to 0.01 Wb in 0.2 s: ε = 100 × 0.04/0.2 = 20 V.

**Common errors.** Saying EMF depends on flux itself rather than its rate of change.

### 4.2 Induced EMF and current

**Definition.** The EMF produced by a changing flux is the **induced EMF**; the current it drives in a closed circuit is the **induced current**, I = ε/R.

**Key facts**
1. Induced charge q = ΔΦ/R (independent of time taken).
2. Open circuit: EMF is induced but no current.
3. Motional EMF in a rod rotating about one end: ε = ½Bωl².

**Formula.** I = ε/R; q = ΔΦ/R.

**Worked example.** ΔΦ = 0.04 Wb, R = 2 Ω: q = 0.02 C.

**Common errors.** Believing a larger time gives more charge.

### 4.3 Lenz's law

**Definition.** The direction of induced EMF/current is such that it **opposes the change in flux** which produced it.

**Key facts**
1. Consequence of conservation of energy; the negative sign in Faraday's law.
2. Magnet approaching a coil: the near face becomes the same pole (repulsion).
3. Magnet receding: opposite pole (attraction).

**Formula.** ε = −dΦ/dt.

**Worked example.** North pole moving toward a loop: the loop's nearer face becomes north; current is anticlockwise as seen from the magnet.

**Common errors.** Thinking the induced field opposes the original field itself rather than the change in it.

### 4.4 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in bulk conductors by changing flux.

**Key facts**
1. Useful: induction furnace, electromagnetic damping (galvanometer, speedometer), magnetic braking of trains.
2. Harmful: heating loss in transformer/motor cores; reduced by laminating the core.
3. They obey Lenz's law, opposing motion.

**Formula.** Qualitative; power loss ∝ B²ω²t² per unit volume (not required).

**Worked example.** A metal plate swinging between magnet poles is damped; a slotted plate is damped less because eddy paths are broken.

**Common errors.** Saying laminations increase resistance of the core to current in the winding; they cut the eddy loops.

### 4.5 Self and mutual induction

**Definition.** **Self-inductance** L: Φ = LI; induced EMF ε = −L dI/dt. **Mutual inductance** M: Φ2 = MI1; ε2 = −M dI1/dt. Unit henry (H).

**Key facts**
1. Long solenoid: L = μ0 n² A l.
2. Energy in an inductor: U = ½LI².
3. Two coaxial solenoids: M = μ0 N1N2A/l.
4. L is the electrical inertia that opposes a change in current.

**Formula.** ε = −L dI/dt; L = μ0 n²Al.

**Worked example.** L = 5 H, current falls 3 A to 1 A in 0.1 s: ε = 5 × 2/0.1 = 100 V.

**Common errors.** Saying L depends on current; it depends on geometry and core.

### 4.6 Alternating current, peak and RMS value

**Definition.** An **alternating current** varies as I = I0 sin ωt. **RMS value** is the steady current producing the same heat in a resistor.

**Key facts**
1. I_rms = I0/√2 = 0.707 I0; V_rms = V0/√2.
2. Mean over a full cycle is zero; mean over half cycle = 2I0/π = 0.637 I0.
3. Household 230 V is RMS; peak = 325 V.
4. AC meters read RMS.

**Formula.** I_rms = I0/√2.

**Worked example.** Peak voltage 311 V: V_rms = 311/1.414 = 220 V.

**Common errors.** Quoting average over a full cycle as non-zero.

### 4.7 Reactance and impedance

**Definition.** **Reactance** is the opposition of an inductor or capacitor to AC. **Impedance** Z is the combined opposition of R, L and C.

**Key facts**
1. X_L = ωL = 2πfL (current lags voltage by 90°).
2. X_C = 1/ωC (current leads voltage by 90°).
3. Impedance in series LCR: Z = √[R² + (X_L − X_C)²]; tan φ = (X_L − X_C)/R.
4. Inductor passes DC, blocks high f; capacitor blocks DC, passes high f.

**Formula.** X_L = ωL; X_C = 1/(ωC); Z = √(R² + (X_L − X_C)²).

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π×50×0.1 = 31.4 Ω.

**Common errors.** Adding R and X arithmetically; mixing which one leads.

> **🧠 Mnemonic — Phase in AC circuits**
> **"CIVIL"**
> C-I-V — in a Capacitor, current (I) leads voltage (V)
> V-I-L — voltage (V) leads current (I) in an inductor (L)
> *Why it sticks:* the word reads C-I-V, then V-I-L, giving both cases.

### 4.8 LC oscillations (qualitative)

**Definition.** An ideal L–C circuit exchanges energy between the capacitor's electric field and the inductor's magnetic field, producing **LC oscillations**.

**Key facts**
1. Natural angular frequency ω0 = 1/√(LC); f = 1/(2π√LC).
2. Total energy ½CV0² = ½LI0² stays constant (ideal).
3. Analogy to a mass–spring: L ↔ mass, 1/C ↔ spring constant, charge ↔ displacement.
4. Real circuits have resistance so oscillations are damped.

**Formula.** ω0 = 1/√(LC).

**Worked example.** L = 1 mH, C = 10 μF: ω0 = 1/√(10^-8) = 10^4 rad s⁻¹.

**Common errors.** Forgetting 2π when converting ω to f.

### 4.9 LCR series circuit, resonance and Q-factor

**Definition.** In a series LCR circuit at **resonance** X_L = X_C, so Z = R is minimum and current is maximum. **Q-factor** measures sharpness of resonance.

**Key facts**
1. Resonant frequency ω0 = 1/√(LC).
2. Q = ω0L/R = 1/(ω0CR) = (1/R)√(L/C).
3. Bandwidth Δω = R/L = ω0/Q; larger Q gives a sharper (narrower) resonance.
4. At resonance V and I are in phase; power factor 1.

**Formula.** Q = ω0 L/R.

**Worked example.** L = 2 H, C = 8 μF, R = 100 Ω: ω0 = 1/√(16×10^-6) = 250 rad s⁻¹; Q = 250 × 2/100 = 5.

**Common errors.** Believing impedance is maximum at resonance (it is minimum in series).

### 4.10 Power in an AC circuit and wattless current

**Definition.** Average power P = V_rms I_rms cos φ, where cos φ is the **power factor**. **Wattless current** is the component I sin φ that does no net work.

**Key facts**
1. Pure R: cos φ = 1; pure L or C: cos φ = 0, P = 0.
2. cos φ = R/Z.
3. Wattless current is the current through a pure L or pure C.

**Formula.** P = V_rms I_rms cos φ.

**Worked example.** V = 200 V, I = 2 A, φ = 60°: P = 200 × 2 × 0.5 = 200 W.

**Common errors.** Using peak values in P without a factor ½.

### 4.11 AC generator

**Definition.** An **AC generator** (dynamo) converts mechanical energy into electrical energy by rotating a coil in a magnetic field.

**Key facts**
1. Emf e = NBAω sin ωt; peak ε0 = NBAω.
2. Parts: armature, field magnet, slip rings, brushes.
3. Based on electromagnetic induction; direction by Fleming's right-hand rule.

**Formula.** e = NBAω sin ωt.

**Worked example.** N = 100, B = 0.5 T, A = 0.01 m², f = 50 Hz: ε0 = 100×0.5×0.01×314 = 157 V.

**Common errors.** Confusing it with the motor; using left hand instead of the right.

### 4.12 Transformer

**Definition.** A **transformer** changes an alternating voltage by mutual induction between primary and secondary coils on a common core.

**Key facts**
1. Vs/Vp = Ns/Np = Ip/Is (ideal).
2. Step-up: Ns > Np; step-down: Ns < Np.
3. Losses: copper loss, eddy-current loss (laminated core), hysteresis loss (soft iron), flux leakage.
4. Efficiency η = output power/input power.
5. Works only on AC.

**Formula.** Vs/Vp = Ns/Np.

**Worked example.** 220 V to 11 V with Np = 1000: Ns = 50; if 2 A flows in the secondary, Ip = 0.1 A.

**Common errors.** Saying a step-up transformer increases power.

> **🧠 Mnemonic — Transformer losses**
> **"CEHF" — Copper, Eddy, Hysteresis, Flux**
> C — Copper (winding resistance) loss
> E — Eddy-current loss
> H — Hysteresis loss
> F — Flux leakage
> *Why it sticks:* four letters, each with its remedy: thick wire, laminations, soft iron, closely wound coils.

---

## Unit V — Electromagnetic Waves

### 5.1 Displacement current

**Definition.** **Displacement current** I_d = ε0 dΦ_E/dt is the current term due to a changing electric flux, added by Maxwell to Ampère's law.

**Key facts**
1. Ampère–Maxwell law: ∮B·dl = μ0(I_c + I_d).
2. Exists in the gap of a charging capacitor; equals the conduction current in the wires.
3. It makes the equations consistent and predicts EM waves.

**Formula.** I_d = ε0 dΦ_E/dt.

**Worked example.** A charging capacitor with I_c = 2 A: displacement current in the gap = 2 A.

**Common errors.** Believing displacement current involves moving charge.

### 5.2 Nature and transverse character of electromagnetic waves

**Definition.** **Electromagnetic waves** are coupled oscillating electric and magnetic fields propagating through space, perpendicular to each other and to the direction of propagation.

**Key facts**
1. Transverse waves; E ⟂ B ⟂ direction of propagation.
2. Speed in vacuum c = 1/√(μ0ε0) = 3×10^8 m s⁻¹; E0/B0 = c.
3. Need no medium; carry energy and momentum.
4. Energy shared equally between E and B fields.
5. Produced by accelerated charges.

**Formula.** c = 1/√(μ0ε0); E0 = cB0.

**Worked example.** B0 = 2×10^-8 T: E0 = 3×10^8 × 2×10^-8 = 6 V m⁻¹.

**Common errors.** Saying EM waves are longitudinal or need a medium.

### 5.3 Electromagnetic spectrum — radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays — and their uses

**Definition.** The **electromagnetic spectrum** is the entire range of EM waves, arranged by wavelength or frequency.

**Key facts**
1. Increasing frequency: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.
2. Radio: communication, broadcasting. Microwave: radar, microwave ovens. Infrared: heat lamps, remote controls, night-vision. Visible: vision. Ultraviolet: sterilising, LASIK. X-rays: medical imaging, crystallography. Gamma rays: radiotherapy, sterilisation.
3. All travel at c in vacuum.
4. Source of infrared: vibrating atoms/molecules; of gamma: nuclei.

**Formula.** c = fλ; E = hf.

**Worked example.** λ = 3 cm microwave: f = 3×10^8/0.03 = 10^10 Hz.

**Common errors.** Believing X-rays and gamma have different speeds.

> **🧠 Mnemonic — EM spectrum order (low to high frequency)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio waves
> M — Microwaves
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* a silly story with the standard initials in order.

---

## Unit VI — Optics

### 6.1 Reflection at spherical mirrors

**Definition.** Reflection from a curved surface obeys the laws of reflection (angle i = angle r; incident ray, reflected ray and normal coplanar). **Focal length** f = R/2 for a spherical mirror of small aperture.

**Key facts**
1. Sign convention (Cartesian): distances measured from the pole; along the incident light is positive.
2. Concave mirror: f negative, converging; convex: f positive, always virtual, erect and diminished image.
3. Principal focus, centre of curvature C, pole P, aperture.
4. Parallel rays converge (concave) or appear to diverge (convex) from F.

**Formula.** f = R/2.

**Worked example.** Radius of curvature 40 cm: f = 20 cm.

**Common errors.** Ignoring the sign convention.

### 6.2 Mirror formula

**Definition.** The **mirror formula** relates object distance u, image distance v and focal length f.

**Key facts**
1. 1/v + 1/u = 1/f.
2. Linear magnification m = −v/u = h'/h.
3. Concave mirror: object beyond C gives real, inverted, diminished image; between P and F gives virtual, erect, enlarged image.

**Formula.** 1/v + 1/u = 1/f; m = −v/u.

**Worked example.** Concave mirror f = −15 cm, u = −30 cm: 1/v = −1/15 + 1/30 = −1/30, v = −30 cm; m = −1 (real, inverted, same size).

**Common errors.** Dropping negative signs of u and f for concave mirrors.

### 6.3 Refraction

**Definition.** **Refraction** is the change in direction of light on passing from one medium to another. **Snell's law**: n1 sin i = n2 sin r. Refractive index n = c/v.

**Key facts**
1. Frequency is unchanged; speed and wavelength change (λ_medium = λ/n).
2. Real depth/apparent depth = n.
3. Lateral shift in a slab: s = t sin(i − r)/cos r.
4. Rays bend towards the normal in a denser medium.

**Formula.** n = sin i / sin r = c/v.

**Worked example.** Glass n = 1.5: v = 3×10^8/1.5 = 2×10^8 m s⁻¹. Pool 3 m deep (n = 4/3) appears 2.25 m deep.

**Common errors.** Saying frequency changes on refraction.

### 6.4 Total internal reflection and optical fibres

**Definition.** **Total internal reflection (TIR)** occurs when light travelling from denser to rarer medium is incident at an angle greater than the **critical angle** C.

**Key facts**
1. Conditions: denser to rarer; i > C. sin C = 1/n (relative to air).
2. Applications: diamond brilliance, prisms in periscopes/binoculars, mirage, optical fibre.
3. **Optical fibre**: core of high n with cladding of lower n; light is guided by repeated TIR; used in communication and endoscopy.
4. Acceptance condition: ray strikes the core–cladding boundary at angle > C.

**Formula.** sin C = n2/n1 (n1 > n2).

**Worked example.** Glass n = 1.5: sin C = 0.667, C = 41.8°.

**Common errors.** Saying TIR can occur going from rarer to denser medium.

### 6.5 Refraction at spherical surfaces

**Definition.** For a spherical refracting surface of radius R separating media of indices n1 and n2.

**Key facts**
1. n2/v − n1/u = (n2 − n1)/R.
2. Signs by the Cartesian convention; R positive if centre is on the transmission side.
3. Magnification m = (n1 v)/(n2 u).

**Formula.** n2/v − n1/u = (n2 − n1)/R.

**Worked example.** Air to glass (n = 1.5), R = +10 cm, object at infinity: 1.5/v = 0.5/10, so v = 30 cm.

**Common errors.** Mixing n1 and n2 or using wrong signs for R.

### 6.6 Lens maker's formula

**Definition.** The focal length of a thin lens of refractive index n (in air) from radii R1, R2.

**Key facts**
1. 1/f = (n − 1)(1/R1 − 1/R2).
2. In a medium: 1/f = (n_lens/n_medium − 1)(1/R1 − 1/R2); a lens of n less than the medium behaves oppositely.
3. Biconvex: R1 positive, R2 negative.

**Formula.** 1/f = (n − 1)(1/R1 − 1/R2).

**Worked example.** n = 1.5, R1 = 20 cm, R2 = −20 cm: 1/f = 0.5 × 0.1 = 0.05, f = 20 cm.

**Common errors.** Ignoring the sign of R2.

### 6.7 Thin lens formula

**Definition.** The relation between u, v and f for a thin lens.

**Key facts**
1. 1/v − 1/u = 1/f (note the minus).
2. Convex lens: f positive; concave: f negative.
3. Convex lens, object beyond 2F: real, inverted, diminished; between F and optical centre: virtual, erect, magnified.
4. Concave lens: always virtual, erect, diminished.

**Formula.** 1/v − 1/u = 1/f.

**Worked example.** f = +10 cm, u = −30 cm: 1/v = 1/10 − 1/30 = 1/15, v = +15 cm.

**Common errors.** Using the mirror form 1/v + 1/u.

### 6.8 Magnification

**Definition.** **Lateral magnification** m = image height/object height.

**Key facts**
1. Lens: m = v/u. Mirror: m = −v/u.
2. m negative: inverted real image; m positive: erect virtual image.
3. For a lens m = f/(f + u).

**Formula.** m = v/u (lens).

**Worked example.** Convex lens, u = −30 cm, v = +15 cm: m = 15/(−30) = −0.5 (inverted, half size).

**Common errors.** Mixing the mirror and lens magnification signs.

### 6.9 Power of a lens

**Definition.** **Power** P = 1/f (f in metres); unit dioptre (D).

**Key facts**
1. Convex lens: positive power; concave: negative.
2. Higher power = shorter focal length.
3. A lens of f = 25 cm has P = +4 D.

**Formula.** P = 1/f(m).

**Worked example.** f = −50 cm: P = −2 D.

**Common errors.** Using f in cm.

### 6.10 Combination of thin lenses in contact

**Definition.** Lenses in contact behave as a single lens.

**Key facts**
1. 1/f = 1/f1 + 1/f2; P = P1 + P2.
2. Combined magnification m = m1 × m2.
3. A convex and concave lens of equal f can cancel (P = 0).

**Formula.** P = P1 + P2.

**Worked example.** +10 D and −4 D lenses: P = +6 D, f = 16.7 cm.

**Common errors.** Adding focal lengths directly.

### 6.11 Refraction and dispersion through a prism

**Definition.** A **prism** deviates light through angle of deviation D; **dispersion** is the splitting of white light into its colours because n depends on wavelength.

**Key facts**
1. n = sin[(A + D_m)/2] / sin(A/2) at minimum deviation; for a small prism D = (n − 1)A.
2. Red deviates least, violet most (n_violet > n_red).
3. Dispersive power ω = (n_v − n_r)/(n_y − 1), where n_y is the mean index.
4. Rainbow: refraction, dispersion and internal reflection in raindrops.

**Formula.** n = sin[(A + D_m)/2]/sin(A/2).

**Worked example.** A = 60°, D_m = 30°: n = sin 45°/sin 30° = 1.414.

**Common errors.** Saying violet travels faster than red in glass (red is faster).

> **🧠 Mnemonic — Colours of the spectrum**
> **"VIBGYOR"**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* the standard acronym; read it in reverse from the red end for the order of increasing wavelength.

### 6.12 Scattering of light — blue sky and reddening at sunrise/sunset

**Definition.** **Scattering** is the redirection of light by particles. **Rayleigh scattering** by particles much smaller than the wavelength has intensity ∝ 1/λ⁴.

**Key facts**
1. Shorter wavelengths (blue) scatter more, so the sky looks blue.
2. At sunrise and sunset the light travels through a longer atmospheric path; blue is scattered away and the sun looks red.
3. Clouds look white as droplets are larger than the wavelength (all colours scatter equally).
4. Red is used for danger signals as it is scattered least.

**Formula.** I ∝ 1/λ⁴.

**Worked example.** Blue (450 nm) versus red (700 nm): ratio of scattering = (700/450)⁴ ≈ 5.9.

**Common errors.** Saying violet sky is seen (the eye is less sensitive to violet and some is absorbed).

### 6.13 Optical instruments — microscope and astronomical telescope (reflecting and refracting) and their magnifying powers

**Definition.** Instruments to enlarge the visual angle. **Magnifying power** m = angle subtended by image/angle subtended by object.

**Key facts**
1. Simple microscope: m = 1 + D/f (image at near point, D = 25 cm), m = D/f (image at infinity).
2. Compound microscope: m = m_o × m_e; with image at near point m = (v_o/u_o)(1 + D/f_e); with final image at infinity m ≈ (L/f_o)(D/f_e), L tube length; short f_o and f_e.
3. Refracting telescope (normal adjustment): m = f_o/f_e; tube length f_o + f_e; large aperture objective.
4. Reflecting telescope uses a parabolic mirror as objective: no chromatic aberration, lighter and easier to support, brighter images (e.g. Cassegrain design).

**Formula.** m = f_o/f_e (telescope); m ≈ (L/f_o)(D/f_e) (microscope).

**Worked example.** f_o = 100 cm, f_e = 5 cm: m = 20; length = 105 cm.

**Common errors.** Using the microscope's f_o and f_e swapped; forgetting that the telescope has long f_o.

> **🧠 Mnemonic — Microscope vs telescope**
> **"Micro = Many tiny focal lengths; Tele = Telescope has big objective"**
> M — Microscope: both lenses short focal length, object close to the objective
> T — Telescope: objective long focal length and large aperture, eyepiece short
> *Why it sticks:* Micro is small and close; Tele is far and large.

### 6.14 Wavefront and Huygens' principle

**Definition.** A **wavefront** is the locus of points oscillating in the same phase. **Huygens' principle**: every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the forward envelope of the wavelets.

**Key facts**
1. Point source: spherical wavefront; distant source: plane wavefront; linear source: cylindrical wavefront.
2. Rays are perpendicular to wavefronts.
3. Speed of the wave ν = fλ; wavelets spread with the wave speed.

**Formula.** v = fλ.

**Worked example.** Light of 5×10^14 Hz in vacuum: λ = 3×10^8/5×10^14 = 600 nm.

**Common errors.** Drawing rays parallel to wavefronts.

### 6.15 Reflection and refraction of plane waves

**Definition.** Using Huygens' construction, plane waves obey the laws of reflection and refraction.

**Key facts**
1. Reflection: angle of incidence = angle of reflection.
2. Refraction: sin i/sin r = v1/v2 = n2/n1; frequency unchanged.
3. Wavelength shortens in a denser medium (λ2 = λ1 v2/v1).
4. On refraction into a denser medium the wavefront bends toward the normal.

**Formula.** sin i / sin r = v1/v2.

**Worked example.** Light entering glass (v2 = 2×10^8) from air at i = 30°: sin r = 0.5 × 2/3 = 0.333, r = 19.5°.

**Common errors.** Saying speed increases on entering a denser medium.

### 6.16 Interference and Young's double-slit experiment

**Definition.** **Interference** is the redistribution of energy when two coherent waves superpose. **Young's double-slit experiment** shows it with light from two slits a distance d apart on a screen at D.

**Key facts**
1. Constructive: path difference = nλ; destructive: (n + ½)λ.
2. Fringe width β = λD/d (equally spaced, bright and dark).
3. Intensity I = 4I0 cos²(φ/2); I_max = (√I1 + √I2)², I_min = (√I1 − √I2)².
4. Sources must be coherent; in a medium of index n, β reduces to β/n.
5. White light: coloured central white fringe with coloured edges.

**Formula.** β = λD/d.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10^-7×1/10^-3 = 0.6 mm.

**Common errors.** Using separate sources of light (not coherent); confusing d and D.

> **🧠 Mnemonic — Interference conditions**
> **"Whole is bright, Half is dark"**
> C — Constructive: path difference = nλ (whole)
> D — Destructive: path difference = (n + ½)λ (half)
> *Why it sticks:* Whole = Wow bright; Half = Hush dark.

### 6.17 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of waves around obstacles or apertures comparable in size to the wavelength.

**Key facts**
1. Minima: a sin θ = nλ (n = 1, 2, …); secondary maxima: a sin θ = (n + ½)λ.
2. Central maximum is the brightest and twice as wide as the others: width 2λD/a.
3. Intensity falls rapidly for higher orders.
4. Narrower slit gives a wider pattern.

**Formula.** a sin θ = nλ (minima).

**Worked example.** a = 0.1 mm, λ = 500 nm, D = 1 m: width = 2×5×10^-7×1/10^-4 = 1 cm.

**Common errors.** Applying the interference fringe-width formula to diffraction.

### 6.18 Resolving power

**Definition.** **Resolving power** is the ability of an instrument to distinguish two close objects as separate.

**Key facts**
1. Telescope: limit of resolution Δθ = 1.22λ/D; resolving power = D/(1.22λ).
2. Microscope: minimum separation d_min = 1.22λ/(2 n sin β); resolving power = 2n sin β/(1.22λ).
3. Larger aperture or shorter wavelength improves resolution.
4. Rayleigh criterion for the limit.

**Formula.** Δθ = 1.22λ/D.

**Worked example.** D = 5 m, λ = 500 nm: Δθ = 1.22×5×10^-7/5 = 1.22×10^-7 rad.

**Common errors.** Believing magnification alone gives resolution.

### 6.19 Polarisation, plane-polarised light, Brewster's law, uses of Polaroids

**Definition.** **Polarisation** restricts the vibrations of light (transverse) to a single plane, producing **plane-polarised light**.

**Key facts**
1. Proves light is transverse.
2. **Malus' law**: I = I0 cos²θ.
3. **Brewster's law**: at the polarising angle i_B, tan i_B = n; reflected and refracted rays are perpendicular, and the reflected light is fully polarised.
4. Methods: reflection, scattering, selective absorption (Polaroid), double refraction.
5. Uses: sunglasses to cut glare, 3D cinema, photography filters, LCD displays, stress analysis.

**Formula.** tan i_B = n; I = I0 cos²θ.

**Worked example.** Glass n = 1.5: i_B = tan⁻¹ 1.5 = 56.3°. Unpolarised light through one Polaroid emerges at I0/2; a second Polaroid at 60° reduces to (I0/2)(0.25) = I0/8.

**Common errors.** Saying sound waves can be polarised; saying unpolarised light loses half its intensity on a second Polaroid.

---

## Unit VII — Dual Nature of Radiation and Matter

### 7.1 Photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it. **Work function** φ0 is the minimum energy needed to free an electron; **threshold frequency** ν0 = φ0/h.

**Key facts**
1. Photocurrent is proportional to the intensity of incident light (for ν > ν0).
2. Maximum kinetic energy depends on frequency, not on intensity.
3. **Stopping potential** V0: eV0 = K_max; it is independent of intensity.
4. Emission is instantaneous (about 10^-9 s), even for very weak light.
5. Below ν0 no emission, however intense.
6. Unit of energy: electron-volt, 1 eV = 1.6×10^-19 J.

**Formula.** K_max = eV0; ν0 = φ0/h.

**Worked example.** φ0 = 2.3 eV; threshold λ = hc/φ0 = 12400 eV Å / 2.3 eV = 5391 Å.

**Common errors.** Believing brighter light increases electron energy (it increases the number).

### 7.2 Hertz and Lenard observations

**Definition.** Hertz (1887) noticed that sparking between electrodes was easier when UV fell on them; Hallwachs and Lenard studied the effect systematically.

**Key facts**
1. Lenard showed the emitted particles were electrons (from e/m measurement).
2. Experimental findings: a cut-off frequency for each metal; photocurrent proportional to intensity; stopping potential depends on frequency.
3. Wave theory fails: it predicts energy depends on intensity, time delay, and no threshold.

**Formula.** (No new formula; results lead to Einstein's equation.)

**Worked example.** Wave theory predicts a time delay of minutes for a weak beam; the observed emission delay is below 10^-9 s.

**Common errors.** Attributing the explanation to Hertz; Einstein explained it in 1905.

### 7.3 Einstein's photoelectric equation

**Definition.** **Einstein's photoelectric equation**: hν = φ0 + K_max, i.e. K_max = hν − φ0 (energy conservation for one photon–electron interaction).

**Key facts**
1. Photon energy E = hν = hc/λ.
2. K_max = eV0 = h(ν − ν0).
3. Graph of V0 versus ν is a straight line with slope h/e and intercept on the ν axis at ν0.
4. Predicts all experimental observations.

**Formula.** eV0 = hν − φ0.

**Worked example.** λ = 3000 Å on φ0 = 2.0 eV: E = 12400/3000 = 4.13 eV; K_max = 2.13 eV; V0 = 2.13 V.

**Common errors.** Using hν = K_max; forgetting the work function.

### 7.4 Particle nature of light

**Definition.** Light consists of quanta called **photons**, each with energy hν and momentum p = h/λ.

**Key facts**
1. Photon rest mass is zero; speed c.
2. E = pc = hc/λ; effective mass m = hν/c².
3. Intensity is proportional to the number of photons per unit area per second.
4. Photon–electron interactions conserve energy and momentum (Compton effect).

**Formula.** E = hν; p = h/λ.

**Worked example.** Photon of λ = 600 nm: p = 6.63×10^-34/6×10^-7 = 1.1×10^-27 kg m s⁻¹; E = 2.07 eV.

**Common errors.** Saying photons have mass at rest.

### 7.5 Matter waves and the de Broglie relation

**Definition.** **de Broglie hypothesis**: every moving particle has an associated wave of wavelength λ = h/p = h/mv.

**Key facts**
1. K = p²/2m so λ = h/√(2mK).
2. Charged particle accelerated through V: λ = h/√(2mqV); for electron λ = 12.27/√V Å.
3. Wave nature is observable only for microscopic particles (λ of a cricket ball is negligible).
4. For a thermal neutron, λ = h/√(3mkT).

**Formula.** λ = h/p.

**Worked example.** Electron accelerated through 100 V: λ = 12.27/10 = 1.227 Å.

**Common errors.** Applying λ = h/mv with relativistic speeds without correction; confusing matter waves with EM waves.

### 7.6 Davisson–Germer experiment

**Definition.** The **Davisson–Germer experiment** (1927) confirmed the wave nature of electrons by diffraction from a nickel crystal.

**Key facts**
1. Electrons accelerated through 54 V and incident on a Ni crystal gave a strong peak at scattering angle 50°.
2. Observed λ = 1.65 Å matched de Broglie's λ = 12.27/√54 = 1.67 Å.
3. G. P. Thomson independently observed electron diffraction by thin foils.
4. Bragg condition used: 2d sin θ = nλ.

**Formula.** d sin φ = λ (surface grating form).

**Worked example.** At 54 V: λ = 12.27/7.35 = 1.67 Å.

**Common errors.** Saying the experiment proves the particle nature of electrons.

---

## Unit VIII — Atoms and Nuclei

### 8.1 Alpha-particle scattering and Rutherford's nuclear model

**Definition.** **Geiger–Marsden experiment** (Rutherford): alpha particles from a radioactive source were scattered by thin gold foil. This led to the **nuclear model**.

**Key facts**
1. Most alphas passed undeflected; a few deflected at large angles; very few (1 in 8000) rebounded.
2. Conclusion: atom is mostly empty; positive charge and mass concentrated in a tiny **nucleus** (size about 10^-15 m).
3. Electrons orbit the nucleus. Impact parameter b and scattering angle: smaller b gives larger deflection.
4. Distance of closest approach r0 = 2kZe²/K for head-on collision with kinetic energy K.
5. Limitations: cannot explain stability of atom or line spectra.

**Formula.** r0 = 2kZe²/K = (Ze²/(πε0K)).

**Worked example.** 5.5 MeV alpha on gold (Z = 79): r0 = 2×9×10^9×79×(1.6×10^-19)²/(5.5×1.6×10^-13) = 4.1×10^-14 m.

**Common errors.** Calling the entire atom the target of repulsion; saying the foil was thick.

### 8.2 Bohr model, energy levels, hydrogen spectrum

**Definition.** **Bohr's postulates** for hydrogen-like atoms: (1) electrons move in stationary circular orbits without radiating; (2) angular momentum L = nh/2π; (3) radiation on a jump hν = E_i − E_f.

**Key facts**
1. r_n = 0.529 n²/Z Å; v_n = 2.19×10^6 Z/n m s⁻¹.
2. E_n = −13.6 Z²/n² eV; ground state −13.6 eV; ionisation energy 13.6 eV.
3. 1/λ = R Z²(1/n_f² − 1/n_i²), R = 1.097×10^7 m⁻¹.
4. Series: Lyman (n_f = 1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4, IR), Pfund (5, IR).
5. Limitations: only for single-electron atoms.

**Formula.** E_n = −13.6/n² eV.

**Worked example.** Transition n = 3 to n = 2: E = 13.6(1/4 − 1/9) = 1.89 eV, λ = 12400/1.89 = 6561 Å (H-alpha, red).

**Common errors.** Sign of E_n (it is negative); mixing which series is visible.

> **🧠 Mnemonic — Hydrogen spectral series**
> **"Lazy Brown Parrots Bring Peanuts" (1 to 5)**
> L — Lyman (n = 1, ultraviolet)
> B — Balmer (n = 2, visible)
> P — Paschen (n = 3, infrared)
> B — Brackett (n = 4, infrared)
> P — Pfund (n = 5, infrared)
> *Why it sticks:* initials match in order; only Balmer is visible.

### 8.3 Composition and size of the nucleus

**Definition.** The nucleus contains **protons** (Z) and **neutrons** (N); mass number A = Z + N. **Isotopes** same Z; **isobars** same A; **isotones** same N.

**Key facts**
1. Radius R = R0 A^{1/3}, R0 = 1.2 fm (1 fm = 10^-15 m).
2. Nuclear density about 2.3×10^17 kg m⁻³, independent of A.
3. Atomic mass unit 1 u = 1.66×10^-27 kg = 931.5 MeV/c².
4. Strong nuclear force: short-range, attractive, charge-independent, much stronger than electromagnetic.

**Formula.** R = R0 A^{1/3}.

**Worked example.** A = 27: R = 1.2 × 3 = 3.6 fm; for A = 125: 6 fm.

**Common errors.** Saying nuclear radius is proportional to A.

> **🧠 Mnemonic — Isotope, isobar, isotone**
> **"Isotope = same Protons (Z); Isobar = same Bulk (A); Isotone = same Neutrons"**
> Iso-top-e: Protons same (Z)
> Iso-bar: A (mass number/bulk) same
> Iso-tone: N (neutrons) same
> *Why it sticks:* "tope" ~ Z, "bar" ~ weight (bar of weight), "tone" ~ N.

### 8.4 Mass–energy relation and mass defect

**Definition.** **Mass defect** Δm = [Z m_p + (A − Z) m_n] − M_nucleus. Einstein: E = mc².

**Key facts**
1. Binding energy B.E. = Δm c².
2. 1 u = 931.5 MeV.
3. Mass defect is the mass converted to energy when the nucleus forms.

**Formula.** B.E. = Δm × 931.5 MeV.

**Worked example.** Helium-4: m_p = 1.00728 u, m_n = 1.00867 u, M = 4.00151 u; Δm = 2(1.00728) + 2(1.00867) − 4.00151 = 0.03039 u; B.E. = 28.3 MeV, i.e. 7.1 MeV per nucleon.

**Common errors.** Using atomic mass and nuclear mass without accounting for electrons consistently.

### 8.5 Binding energy per nucleon and its variation with mass number

**Definition.** **Binding energy per nucleon** = B.E./A; measure of nuclear stability.

**Key facts**
1. Curve rises steeply for light nuclei, peak about 8.75 MeV near A = 56 (iron), then slowly falls to about 7.6 MeV for A = 238.
2. The mean value for most nuclei is about 8 MeV, nearly constant between A = 30 and 170 (saturation of nuclear forces).
3. Fusion of light nuclei and fission of heavy nuclei both release energy because products are more tightly bound.
4. Helium-4 is unusually stable.

**Formula.** B.E./A = Δmc²/A.

**Worked example.** He-4 has 7.1 MeV per nucleon, lower than the iron peak: fusing He nuclei onward releases energy.

**Common errors.** Saying binding energy per nucleon is maximum for uranium.

### 8.6 Nuclear fission and fusion

**Definition.** **Fission**: heavy nucleus splits into two lighter nuclei. **Fusion**: light nuclei combine into a heavier nucleus.

**Key facts**
1. Fission: U-235 + n → Ba-141 + Kr-92 + 3n + about 200 MeV; chain reaction with moderator (heavy water, graphite), control rods (cadmium, boron), and coolant.
2. Critical mass is needed for a self-sustained chain reaction.
3. Fusion needs temperatures of about 10^7 to 10^8 K to overcome coulomb repulsion; powers the sun (proton–proton cycle: 4 ¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV).
4. Energy per unit mass is greater in fusion than fission.

**Formula.** Q = (Σm_reactants − Σm_products) × 931.5 MeV.

**Worked example.** 1 g of U-235 fission yields about 200 MeV × 2.56×10^21 atoms = 5.1×10^23 MeV ≈ 8.2×10^10 J.

**Common errors.** Calling a nuclear reactor an atom bomb; confusing moderator and control rod roles.

### 8.7 Radioactivity (alpha, beta, gamma) and decay law

**Definition.** **Radioactivity** is spontaneous emission of radiation from unstable nuclei. **Decay law**: rate of decay is proportional to the number of undecayed nuclei: N = N0 e^{−λt}.

**Key facts**
1. Alpha: helium nucleus (⁴₂He), charge +2e, A decreases by 4, Z by 2; least penetrating, most ionising.
2. Beta: electron (β⁻) or positron (β⁺); Z changes by ±1; A unchanged; antineutrino/neutrino accompany.
3. Gamma: EM radiation from nuclear de-excitation; no change in A or Z; most penetrating, least ionising.
4. Half-life T½ = 0.693/λ; mean life τ = 1/λ = 1.44 T½.
5. Activity A = λN = A0 e^{−λt}; unit becquerel (1 decay s⁻¹); curie 3.7×10^10 Bq.
6. After n half-lives N = N0/2ⁿ.

**Formula.** N = N0 e^{−λt}; T½ = 0.693/λ.

**Worked example.** T½ = 10 days; after 30 days (three half-lives) the fraction left = (½)³ = 1/8 = 12.5%.

**Common errors.** Saying half-life depends on the amount present; treating gamma emission as changing the element.

> **🧠 Mnemonic — Penetrating power of radiations**
> **"A-B-G: Alpha Barely, Beta Better, Gamma Greatest"**
> A — Alpha: stopped by paper (least penetrating)
> B — Beta: stopped by thin aluminium
> G — Gamma: needs thick lead (most penetrating)
> *Why it sticks:* alphabetical order matches increasing penetration; ionisation is in reverse.

---

## Unit IX — Electronic Devices

### 9.1 Energy bands in conductors, semiconductors and insulators

**Definition.** In a solid, atomic levels broaden into the **valence band** (VB) and **conduction band** (CB), separated by the **energy gap** E_g.

**Key facts**
1. Conductor: bands overlap (E_g = 0) or CB partly filled.
2. Semiconductor: small gap, E_g < 3 eV (Si 1.1 eV, Ge 0.67 eV).
3. Insulator: large gap, E_g > 3 eV (diamond about 5.4 eV).
4. Resistivity: conductors 10^-2 to 10^-8 Ω m; semiconductors 10^-5 to 10^6 Ω m; insulators 10^11 to 10^19 Ω m.
5. Semiconductors have negative temperature coefficient of resistance.

**Formula.** E_g = E_C − E_V.

**Worked example.** Si gap 1.1 eV: maximum wavelength absorbed = 12400/1.1 = 11270 Å.

**Common errors.** Saying semiconductors conduct more at lower temperature.

### 9.2 Intrinsic and extrinsic semiconductors

**Definition.** **Intrinsic** semiconductor is pure (Si, Ge) with n_e = n_h = n_i. **Extrinsic** semiconductors are doped with impurities.

**Key facts**
1. **n-type**: doped with pentavalent atoms (P, As, Sb) — donors; electrons are majority carriers, holes minority.
2. **p-type**: doped with trivalent atoms (B, Al, In, Ga) — acceptors; holes are majority carriers.
3. Mass-action law: n_e n_h = n_i²; doped crystals are electrically neutral.
4. Doping is typically 1 part in 10^6 to 10^8.
5. Current I = I_e + I_h.

**Formula.** n_e n_h = n_i².

**Worked example.** n_i = 1.5×10^16 m⁻³ and n_e = 4.5×10^22 m⁻³ gives n_h = (1.5×10^16)²/4.5×10^22 = 5×10^9 m⁻³.

**Common errors.** Saying n-type material is negatively charged (it is neutral).

> **🧠 Mnemonic — Dopants and carriers**
> **"Five = Negative, Three = Positive"**
> N — n-type: Five valence electrons (pentavalent donor), electrons majority
> P — p-type: Three valence electrons (trivalent acceptor), holes majority
> *Why it sticks:* five has an extra electron (negative); three has a missing one (positive hole).

### 9.3 p–n junction

**Definition.** A **p–n junction** is formed when p-type and n-type regions are joined; diffusion of carriers creates a **depletion layer** and a **barrier potential**.

**Key facts**
1. Diffusion current from majority carriers; drift current from minority carriers; at equilibrium they cancel.
2. Depletion layer width ~ 1 μm; barrier potential ~0.7 V (Si), 0.3 V (Ge).
3. Forward bias (p to +): barrier decreases, width decreases, large current.
4. Reverse bias: barrier increases, tiny reverse (minority) current.

**Formula.** I_net = I_diffusion − I_drift = 0 (equilibrium).

**Worked example.** Si diode forward-biased with 5 V through 430 Ω: I ≈ (5 − 0.7)/430 = 10 mA.

**Common errors.** Saying depletion layer contains mobile carriers.

### 9.4 Semiconductor diode I–V characteristics in forward and reverse bias

**Definition.** The **I–V characteristic** is the graph of current versus applied voltage for the diode.

**Key facts**
1. Forward: current negligible up to the **knee (threshold) voltage** (about 0.7 V Si, 0.3 V Ge), then rises rapidly.
2. Reverse: very small current (μA) almost constant (reverse saturation), until breakdown.
3. Dynamic resistance r = ΔV/ΔI; forward r is small, reverse r is very large.
4. Diode is non-ohmic.

**Formula.** r_d = ΔV/ΔI.

**Worked example.** Forward voltage 0.7 V → 0.8 V changes current by 10 mA: r = 0.1/0.01 = 10 Ω.

**Common errors.** Saying forward current flows from 0 V.

### 9.5 Diode as rectifier — half-wave and full-wave

**Definition.** A **rectifier** converts AC to pulsating DC using the unidirectional conduction of diodes.

**Key facts**
1. Half-wave: one diode, conducts for one half cycle; output frequency = input frequency.
2. Full-wave: two diodes (centre-tapped transformer) or four (bridge); output frequency = 2 × input.
3. A capacitor filter smooths the ripple.
4. Peak output ≈ V_peak − 0.7 V per diode.

**Formula.** f_out = f_in (half-wave); 2f_in (full-wave).

**Worked example.** Mains 50 Hz full-wave: ripple at 100 Hz.

**Common errors.** Saying a half-wave rectifier doubles the frequency.

### 9.6 LED, photodiode, solar cell

**Definition.** Optoelectronic junction devices.

**Key facts**
1. **LED**: forward-biased p–n junction; electron–hole recombination emits photons, colour set by E_g (GaAs infrared; GaAsP red; GaP green).
2. **Photodiode**: operated in reverse bias; light creates electron–hole pairs and increases reverse current; used as light detector.
3. **Solar cell**: no external bias; photons generate EMF at the junction; operates in the fourth quadrant; large area; typical EMF 0.5 to 0.6 V.
4. LED advantages: low power, fast, long life.

**Formula.** λ = 1240/E_g (nm, E_g in eV) for emitted light.

**Worked example.** Gap 1.9 eV: λ = 1240/1.9 ≈ 650 nm (red).

**Common errors.** Reverse-biasing an LED to emit light.

> **🧠 Mnemonic — Biasing of optoelectronic devices**
> **"LEDs Light up Forward; Photodiodes Peek Reverse; Solar Stays Zero"**
> L — LED: forward bias (emits light)
> P — Photodiode: reverse bias (detects light)
> S — Solar cell: zero bias (generates voltage)
> *Why it sticks:* each device's job matches its bias: emit forward, detect reverse, generate with none.

### 9.7 Zener diode as a voltage regulator

**Definition.** A **Zener diode** is a heavily doped junction designed to operate in reverse breakdown at a sharp, stable voltage V_z.

**Key facts**
1. Breakdown by Zener effect (high doping, thin depletion layer) or avalanche effect.
2. In a regulator, the Zener is in reverse bias in parallel with the load, with a series resistance R_s.
3. When input or load changes, Zener current adjusts, keeping V_out ≈ V_z.
4. R_s = (V_in − V_z)/(I_z + I_L).

**Formula.** V_out = V_z; I_s = I_z + I_L.

**Worked example.** V_in = 12 V, V_z = 6 V, I_L = 20 mA, I_z = 10 mA: R_s = 6/0.03 = 200 Ω.

**Common errors.** Connecting the Zener in forward bias or in series with the load.

### 9.8 Junction transistor, transistor action and characteristics

**Definition.** A **junction transistor** is a three-terminal device with two p–n junctions: **npn** or **pnp**, with emitter, base and collector.

**Key facts**
1. Emitter: heavily doped; base: thin and lightly doped; collector: moderately doped and largest.
2. Active region: emitter–base forward-biased, collector–base reverse-biased.
3. I_E = I_B + I_C; I_C ≈ I_E.
4. Current gain α = I_C/I_E (< 1); β = I_C/I_B (about 50-200); β = α/(1 − α).
5. Characteristics: input (I_B vs V_BE) like forward diode; output (I_C vs V_CE) shows saturation, active and cut-off regions.

**Formula.** β = I_C/I_B; I_E = I_B + I_C.

**Worked example.** I_B = 20 μA, I_C = 2 mA: β = 100; I_E = 2.02 mA; α = 0.99.

**Common errors.** Taking α greater than 1; both junctions forward in the active region.

> **🧠 Mnemonic — Transistor regions**
> **"Cut-off = Closed, Saturation = Switch ON, Active = Amplifier"**
> C — Cut-off: both junctions reverse, switch OFF
> S — Saturation: both junctions forward, switch ON
> A — Active: E–B forward, C–B reverse, amplifier
> *Why it sticks:* three regions, three jobs.

### 9.9 Transistor as amplifier and as switch

**Definition.** In **common-emitter (CE) amplifier** a small base signal controls a large collector current; as a **switch** the transistor toggles between cut-off and saturation.

**Key facts**
1. CE amplifier: current gain β; voltage gain A_v = β R_L/R_in; power gain β A_v.
2. Output is 180° out of phase with input.
3. Switch: V_in low (below about 0.6 V): transistor OFF, V_out high; V_in high: ON (saturation), V_out low.
4. Basis of digital circuits.

**Formula.** A_v = βR_L/R_in = ΔV_out/ΔV_in.

**Worked example.** β = 100, R_L = 4 kΩ, R_in = 1 kΩ: A_v = 400; with ΔV_in = 5 mV, ΔV_out = 2 V.

**Common errors.** Forgetting the 180° phase reversal.

### 9.10 Logic gates (OR, AND, NOT, NAND, NOR)

**Definition.** **Logic gates** are circuits that operate on binary inputs by Boolean rules.

**Key facts**
1. OR: Y = A + B (output 1 if any input is 1). AND: Y = A·B (output 1 only if all are 1). NOT: Y = Ā.
2. NAND: Y = overline(A·B); NOR: Y = overline(A + B).
3. NAND and NOR are **universal gates**: any gate can be built from them.
4. Truth tables (A, B): OR — 00→0, 01→1, 10→1, 11→1; AND — 0, 0, 0, 1; NAND — 1, 1, 1, 0; NOR — 1, 0, 0, 0.
5. NOT from NAND: tie both inputs together.

**Formula.** De Morgan: overline(A + B) = Ā·B̄; overline(A·B) = Ā + B̄.

**Worked example.** Inputs A = 1, B = 0: OR = 1, AND = 0, NAND = 1, NOR = 0.

**Common errors.** Mixing NAND and NOR outputs; writing the truth table of AND for OR.

> **🧠 Mnemonic — Logic gates**
> **"AND = ALL needed; OR = ANY one; N = Negate the output"**
> A — AND: all inputs must be 1
> O — OR: any one input 1 gives 1
> N — NAND/NOR/NOT: output inverted
> *Why it sticks:* ALL vs ANY, and N always flips the answer.

---

## Unit X — Communication Systems

> ⚠️ Unverified — the parent syllabus states that Kerala's SCERT text has historically included a "Communication Systems" chapter (production and detection of amplitude-modulated waves, modulation and its necessity, bandwidth, propagation of EM waves in the atmosphere) and that its status for 2026-27 could not be confirmed. The notes below are the standard treatment of those named items and are offered as possible additional content, not as confirmed syllabus. No sub-topic table is given in the parent file; the headings follow the items listed in the parent's note.

### 10.1 Elements of a communication system

**Definition.** A **communication system** transfers information from a source to a destination via a **transmitter**, **channel** and **receiver**.

**Key facts**
1. Signals: analogue (continuous) and digital (discrete).
2. Noise is unwanted disturbance; attenuation weakens the signal; repeaters and amplifiers restore it.
3. Baseband signals: voice 300 Hz to 3100 Hz; video about 4.2 MHz; TV about 6 MHz.

**Formula.** (No formula.)

**Worked example.** Information flow: microphone (transducer), transmitter (modulator, antenna), channel (air or wire), receiver (demodulator), loudspeaker.

**Common errors.** Mixing noise (external) with attenuation (loss).

### 10.2 Modulation and its necessity

**Definition.** **Modulation** is the process of superposing the low-frequency message signal on a high-frequency **carrier wave**.

**Key facts**
1. Necessity: practical antenna length (about λ/4); effective power radiation (∝ 1/λ²); avoids mixing of signals from different transmitters.
2. Types: amplitude (AM), frequency (FM), phase (PM).
3. Carrier: c(t) = A_c sin ω_c t; message m(t) = A_m sin ω_m t.

**Formula.** Antenna length l = λ/4 = c/(4f).

**Worked example.** 10 kHz audio directly: λ = 30 km, antenna ~7.5 km; at 1 MHz carrier, λ/4 = 75 m.

**Common errors.** Saying modulation amplifies the signal.

### 10.3 Production of amplitude-modulated waves

**Definition.** In **AM** the amplitude of the carrier varies with the instantaneous message amplitude.

**Key facts**
1. c_m(t) = A_c[1 + μ sin ω_m t] sin ω_c t, **modulation index** μ = A_m/A_c (keep μ ≤ 1 to avoid distortion).
2. Frequency components: ω_c, ω_c + ω_m (USB), ω_c − ω_m (LSB).
3. Production: apply message and carrier to a square-law device (diode or transistor) followed by a tuned band-pass filter.
4. Power: P_total = P_c(1 + μ²/2).

**Formula.** μ = A_m/A_c; bandwidth = 2 f_m.

**Worked example.** A_c = 10 V, A_m = 6 V: μ = 0.6; f_c = 1 MHz and f_m = 5 kHz: sidebands at 1.005 MHz and 0.995 MHz.

**Common errors.** Taking μ > 1 (over-modulation).

### 10.4 Bandwidth

**Definition.** **Bandwidth** is the range of frequencies occupied by a signal or required to carry it.

**Key facts**
1. AM: bandwidth = 2 f_m (USB − LSB). Audio of 5 kHz needs 10 kHz.
2. Bandwidth of a channel limits the information carried.
3. Broadcast spacing for AM stations is about 10 kHz.

**Formula.** BW = f_USB − f_LSB = 2 f_m.

**Worked example.** f_m = 4.5 kHz: BW = 9 kHz.

**Common errors.** Taking bandwidth as f_m instead of 2 f_m.

### 10.5 Detection of amplitude-modulated waves

**Definition.** **Detection (demodulation)** recovers the message from the modulated wave.

**Key facts**
1. Steps: rectifier (diode) then **envelope detector** (RC low-pass filter) to remove the carrier.
2. RC time constant: 1/f_c << RC << 1/f_m.
3. A final amplifier and DC-blocking capacitor remove the DC level.

**Formula.** 1/f_c << RC << 1/f_m.

**Worked example.** f_c = 1 MHz and f_m = 5 kHz: RC between 1 μs and 200 μs, e.g. 20 μs.

**Common errors.** Choosing RC too large (diagonal clipping).

### 10.6 Propagation of electromagnetic waves in the atmosphere

**Definition.** Radio waves reach receivers by **ground wave**, **sky wave** or **space wave** propagation.

**Key facts**
1. Ground wave: up to about 2 MHz, follows the earth's surface (AM broadcast).
2. Sky wave: 3 to 30 MHz, reflected by the ionosphere (short-wave radio).
3. Space wave (line-of-sight): above 30 MHz (VHF, UHF, TV, satellite).
4. Range of a line-of-sight antenna of height h: d = √(2Rh); between two antennas d = √(2Rh_T) + √(2Rh_R) (R = 6.4×10^6 m).

**Formula.** d = √(2Rh).

**Worked example.** TV tower 100 m: d = √(2×6.4×10^6×100) = 35.8 km.

**Common errors.** Using sky wave for frequencies above about 30 MHz (they pass through the ionosphere).

> **🧠 Mnemonic — Modes of propagation**
> **"Ground Low, Sky Mid, Space High"**
> G — Ground wave: low frequency, below about 2 MHz
> S — Sky wave: medium, 3 to 30 MHz (ionospheric reflection)
> S — Space wave: high, above 30 MHz (line of sight)
> *Why it sticks:* the frequency rises as you move from ground to sky to space.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Properties of charge | "CAQ" — Conserved, Additive, Quantised | C — Conserved; A — Additive; Q — Quantised |
| 2 | Properties of field lines | "SNNO" — say "No" to crossing lines | S — Start on +, end on −; N — Never intersect; N — Normal to a conductor surface; O — Open curves, no closed loops |
| 3 | Gauss results | "L-P-S: Line over 2π, Plane over 2, Shell inside nothing" | L — Line: E = λ/(2πε0 r); P — Plane: E = σ/(2ε0); S — Shell: E = 0 inside, kq/r² outside |
| 4 | Polar vs non-polar | "Polar = Permanent, Non-polar = Needs a field" | P — Polar: Permanent dipole (H2O, HCl); N — Non-polar: Needs a field to make a dipole (N2, CO2) |
| 5 | Capacitors versus resistors | "Capacitors are Contrary" | C — Capacitors in series: add reciprocals (opposite of resistors); C — Capacitors in parallel: add directly (opposite of resistors) |
| 6 | Series vs parallel | "Series = Same current; Parallel = Potential same" | S — Series: same current, resistances add; P — Parallel: same potential (voltage), reciprocals add |
| 7 | Kirchhoff's rules | "Junction = Charge, Loop = Energy" | J — Junction rule conserves charge (current in = current out); L — Loop rule conserves energy (ΣV = 0) |
| 8 | Fleming's left-hand rule (motor) | "FCT" — First Field, seCond Current, Thumb Thrust | F — First finger: Field (B); C — seCond finger: Current (I); T — Thumb: Thrust (force/motion) |
| 9 | Ammeter vs voltmeter conversion | "APSV" — Ammeter Parallel Shunt, Voltmeter Series | A — Ammeter: Parallel low-resistance shunt; V — Voltmeter: Series high resistance |
| 10 | Elements of earth's magnetism | "DHD" — Declination, Horizontal component, Dip | D — Declination; H — Horizontal component of earth's field; D — Dip (inclination) |
| 11 | Dia, Para, Ferro | "DiaDown, ParaPlus, FerroFat" | D — Dia: χ negative, repelled; P — Para: χ small positive, weakly attracted; F — Ferro: χ large positive, strongly attracted |
| 12 | Phase in AC circuits | "CIVIL" | C-I-V — in a Capacitor, current (I) leads voltage (V); V-I-L — voltage (V) leads current (I) in an inductor (L) |
| 13 | Transformer losses | "CEHF" — Copper, Eddy, Hysteresis, Flux | C — Copper (winding resistance) loss; E — Eddy-current loss; H — Hysteresis loss; F — Flux leakage |
| 14 | EM spectrum order (low to high frequency) | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio waves; M — Microwaves; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma rays |
| 15 | Colours of the spectrum | "VIBGYOR" | V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red |
| 16 | Microscope vs telescope | "Micro = Many tiny focal lengths; Tele = Telescope has big objective" | M — Microscope: both lenses short focal length, object close to the objective; T — Telescope: objective long focal length and large aperture, eyepiece short |
| 17 | Interference conditions | "Whole is bright, Half is dark" | C — Constructive: path difference = nλ (whole); D — Destructive: path difference = (n + ½)λ (half) |
| 18 | Hydrogen spectral series | "Lazy Brown Parrots Bring Peanuts" (1 to 5) | L — Lyman (n = 1, ultraviolet); B — Balmer (n = 2, visible); P — Paschen (n = 3, infrared); B — Brackett (n = 4, infrared); P — Pfund (n = 5, infrared) |
| 19 | Isotope, isobar, isotone | "Isotope = same Protons (Z); Isobar = same Bulk (A); Isotone = same Neutrons" | Iso-top-e: Protons same (Z); Iso-bar: A (mass number/bulk) same; Iso-tone: N (neutrons) same |
| 20 | Penetrating power of radiations | "A-B-G: Alpha Barely, Beta Better, Gamma Greatest" | A — Alpha: stopped by paper (least penetrating); B — Beta: stopped by thin aluminium; G — Gamma: needs thick lead (most penetrating) |
| 21 | Dopants and carriers | "Five = Negative, Three = Positive" | N — n-type: Five valence electrons (pentavalent donor), electrons majority; P — p-type: Three valence electrons (trivalent acceptor), holes majority |
| 22 | Biasing of optoelectronic devices | "LEDs Light up Forward; Photodiodes Peek Reverse; Solar Stays Zero" | L — LED: forward bias (emits light); P — Photodiode: reverse bias (detects light); S — Solar cell: zero bias (generates voltage) |
| 23 | Transistor regions | "Cut-off = Closed, Saturation = Switch ON, Active = Amplifier" | C — Cut-off: both junctions reverse, switch OFF; S — Saturation: both junctions forward, switch ON; A — Active: E–B forward, C–B reverse, amplifier |
| 24 | Logic gates | "AND = ALL needed; OR = ANY one; N = Negate the output" | A — AND: all inputs must be 1; O — OR: any one input 1 gives 1; N — NAND/NOR/NOT: output inverted |
| 25 | Modes of propagation | "Ground Low, Sky Mid, Space High" | G — Ground wave: low frequency, below about 2 MHz; S — Sky wave: medium, 3 to 30 MHz (ionospheric reflection); S — Space wave: high, above 30 MHz (line of sight) |

---

## Sources
SCERT Kerala *Physics — Part I* and *Part II*, Class XII (KBPS, Kochi); NCERT Physics Part I and Part II, Class XII (standard treatment, constants and formulae). Parent syllabus: `../LD_Class-12_Science-PCB.md` §3.1 Physics. Unit X (Communication Systems) follows the parent file's note on possibly examinable content and is unverified.
