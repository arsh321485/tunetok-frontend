---
notes_for: school|HP|Class-12|Science-PCB
board: HPBOSE
level: Class 12 (+2) Science-PCB
subject: Physics
textbook: NCERT Physics Part I and Part II, Class XII (rationalised edition), as adopted by HPBOSE
session: 2026-27
mnemonic_count: 28
last_written: 2026-10-16
---

# HPBOSE Class 12 (+2) — Physics: Complete Study Notes
*Based on the syllabus in `../HP_Class-12_Science-PCB.md` §3.2 · Textbook: NCERT Physics Part I and II, Class XII (rationalised edition).*

## How to use these notes
Each unit follows the syllabus table; each sub-topic has Definition, Key facts, Formulas, a worked example, Common errors and (where a list or sequence exists) a 🧠 mnemonic that is decoded on the page. Constants: ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻², 1/(4πε₀) = 9×10⁹ N m² C⁻², e = 1.6×10⁻¹⁹ C, μ₀ = 4π×10⁻⁷ T m A⁻¹, c = 3×10⁸ m/s, h = 6.63×10⁻³⁴ J s.

> ⚠️ Unverified — the syllabus file notes that HPBOSE's unit-wise mark distribution was not retrieved for the parent syllabus; these notes follow the NCERT-based scope listed in the syllabus table, not any specific weightage.

---

## Unit 1 — Electric Charges & Fields

### 1.1 Coulomb's law

**Definition.** **Coulomb's law**: the electrostatic force between two point charges at rest is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, acting along the line joining them.

**Key facts**
1. Charge is quantised (q = ne), conserved and additive.
2. Force is attractive for unlike charges, repulsive for like charges; it obeys Newton's third law.
3. In a medium of relative permittivity (dielectric constant) K, force reduces by factor K.

**Formula.** F = (1/4πε₀) q₁q₂/r² (vacuum); F = q₁q₂/(4πε₀K r²) in a medium. Units: newton, with q in coulomb, r in metre. Valid for point charges (or spheres, with r centre-to-centre).

**Worked example.** Two charges 2 μC and 3 μC are 30 cm apart in air. F = 9×10⁹ × (2×10⁻⁶)(3×10⁻⁶)/(0.3)² = 9×10⁹ × 6×10⁻¹² / 0.09 = 0.054/0.09 = 0.6 N (repulsive).

**Common errors.** Forgetting to convert μC and cm to SI; using the formula for extended non-spherical bodies; writing the force as inversely proportional to r.

> **🧠 Mnemonic — Coulomb's law dependence**
> **"Q-Q over R-squared"**
> Q — product of charges in the numerator
> R² — square of distance in the denominator
> *Why it sticks:* same shape as gravity's inverse-square law, with charges replacing masses.

### 1.2 Superposition

**Definition.** The **principle of superposition**: the net force on a charge due to several charges is the vector sum of the forces due to each charge taken separately, unaffected by the presence of the others.

**Key facts**
1. Applies to forces and to fields.
2. Force on q₁ due to q₂,…,qₙ: F = Σ F₁ᵢ (vector sum).
3. Forces between two charges are unaltered by a third.

**Formula.** F₁ = (q₁/4πε₀) Σ qᵢ r̂₁ᵢ / r₁ᵢ².

**Worked example.** Charges +q at (0,0) and +q at (2a,0); force on a charge Q at (a, √3 a)? Each is at distance 2a; magnitudes equal F = kqQ/4a²; components along x cancel, y components add: net = 2F cos30° = √3 kqQ/4a² along +y.

**Common errors.** Adding magnitudes instead of vectors; ignoring direction (sign) of each force.

### 1.3 Electric field

**Definition.** The **electric field** E at a point is the force per unit positive test charge placed there (test charge → 0): E = F/q.

**Key facts**
1. Unit: N/C or V/m; vector quantity.
2. Point charge: E = kq/r², directed radially outward for +q.
3. Force on charge q in field: F = qE.
4. Continuous distributions: E = ∫ k dq r̂ / r².
5. Ring (axis, distance x): E = kQx/(R²+x²)^{3/2}.

**Worked example.** E at 0.5 m from 5 nC: E = 9×10⁹ × 5×10⁻⁹ / 0.25 = 180 N/C.

**Common errors.** Using the source charge as the test charge; treating E as scalar; forgetting E inside a conductor is zero.

### 1.4 Field lines

**Definition.** **Electric field lines** are imaginary curves whose tangent at any point gives the direction of E; line density represents magnitude.

**Key facts**
1. Begin on positive charges, end on negative (or go to infinity).
2. Never intersect (two directions of E at a point is impossible).
3. Do not form closed loops in electrostatics.
4. Cross equipotential surfaces and conductor surfaces at right angles.
5. Lines are closer where field is stronger.
6. They have a tendency to contract along their length and repel laterally.

**Worked example.** Near an isolated +q the lines are radially outward, spreading as 1/r²; hence density ∝ 1/r², matching E.

**Common errors.** Drawing crossing lines; drawing lines that enter a conductor's interior; arrows pointing into positive charge.

> **🧠 Mnemonic — Properties of field lines**
> **"BEN-C-NO"**
> B — Begin on + , End on −
> N — Never cross
> C — Close-loop never; Conductor surface: perpendicular (⊥)
> *Why it sticks:* a short chant with one thing each to recall before an answer.

### 1.5 Dipole

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a; its **dipole moment** p = q(2a), directed from −q to +q.

**Key facts**
1. Unit of p: C m.
2. Axial point (distance r from centre): E = 2kp/r³ (r ≫ a), along p.
3. Equatorial point: E = kp/r³, opposite to p.
4. In a uniform field: net force = 0; torque τ = p × E, magnitude pE sinθ.
5. Potential energy U = −p·E.
6. Equilibrium: stable at θ = 0°, unstable at θ = 180°.

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N/C at 30°: τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = 10⁻⁴ N m.

**Common errors.** Mixing axial and equatorial results (axial is double); assuming a dipole in uniform field experiences a net force.

> **🧠 Mnemonic — Dipole field ratio**
> **"Axis Twice, Equator Once"**
> Axial: 2kp/r³
> Equatorial: kp/r³
> *Why it sticks:* the axis is the "long way" so the field is bigger — double.

### 1.6 Gauss's theorem and applications

**Definition.** **Gauss's theorem**: the total electric flux through any closed surface equals 1/ε₀ times the net charge enclosed: ∮ E·dA = q_enc/ε₀.

**Key facts**
1. Flux Φ = E·A cosθ; unit N m² C⁻¹.
2. Useful when symmetry is high (spherical, cylindrical, planar).
3. Infinite line charge (λ per length): E = λ/(2πε₀ r).
4. Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance.
5. Thin spherical shell (R): outside E = kQ/r², inside E = 0, at surface E = σ/ε₀ for conductor.
6. Two parallel oppositely charged plates: E = σ/ε₀ between, 0 outside.

**Worked example.** Sheet σ = 2×10⁻⁶ C/m²: E = 2×10⁻⁶ / (2×8.85×10⁻¹²) ≈ 1.13×10⁵ N/C.

**Common errors.** Using q total rather than enclosed charge; forgetting that E on the surface is due to all charges, inside and outside.

> **🧠 Mnemonic — Field of symmetrical charges**
> **"Line: Lambda over 2πε₀r; Sheet: Sigma over 2ε₀; Shell: zero inside"**
> Line — λ/(2πε₀r)
> Sheet — σ/2ε₀
> Shell — 0 inside, point-charge outside
> *Why it sticks:* "Line-Sheet-Shell" go from 1/r to constant to 1/r².

### 1.7 Conservation and quantisation of charge

**Definition.** **Conservation of charge:** the total charge of an isolated system never changes. **Quantisation:** every observable free charge is an integral multiple of the elementary charge, q = ne, with e = 1.6×10⁻¹⁹ C.

**Key facts**
1. Charge can be transferred, never created or destroyed (e.g. pair production yields +e and −e; net zero).
2. Smallest free charge is e; quarks carry ±e/3, ±2e/3 but are never found free.
3. Charging by friction, conduction and induction; like charges repel, unlike attract.
4. For macroscopic bodies n is so large (≈10¹⁹ per coulomb) that charge looks continuous.

**Worked example.** Number of electrons in −2 μC: n = q/e = 2×10⁻⁶ / 1.6×10⁻¹⁹ = 1.25×10¹³.

**Common errors.** Saying charge is "produced" by rubbing (it is only transferred); quoting quark charge as free-charge exceptions.

### 1.8 Torque on an electric dipole

**Definition.** An **electric dipole** of moment p = q(2a) placed in a uniform field E experiences zero net force but a **torque** τ = p × E.

**Key facts**
1. Magnitude τ = pE sin θ, θ = angle between p and E; direction aligns p with E.
2. Stable equilibrium θ = 0 (τ = 0, U minimum = −pE); unstable θ = 180° (U = +pE).
3. In a non-uniform field there is a net force as well as a torque.

**Worked example.** p = 4×10⁻⁹ C m, E = 5×10⁴ N/C, θ = 30°: τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = 1×10⁻⁴ N m.

**Common errors.** Using cos θ in the torque; claiming a net force exists in a uniform field.


---

## Unit 2 — Electrostatic Potential & Capacitance

### 2.1 Potential and potential energy

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q. **Potential energy** of a system of charges is the work done in assembling them.

**Key facts**
1. Unit: volt (J/C); scalar.
2. Point charge: V = kq/r. Dipole (axial): V = kp/r²; equatorial V = 0.
3. E = −dV/dr.
4. Potential energy of two charges: U = kq₁q₂/r. Of three: sum over all pairs.
5. Potential difference V_AB = W_{A→B}/q.
6. Work done in field by charge q: W = q(V_A − V_B).

**Worked example.** Work to bring 2 μC from infinity to 0.1 m from 5 μC: U = 9×10⁹ × 5×10⁻⁶ × 2×10⁻⁶/0.1 = 0.9 J.

**Common errors.** Adding potentials as vectors (they are scalars, with sign); using V = kq/r² .

### 2.2 Equipotentials

**Definition.** An **equipotential surface** is a surface on which every point has the same potential.

**Key facts**
1. Field is perpendicular to it at every point.
2. No work in moving a charge along it.
3. Point charge: concentric spheres; uniform field: parallel planes.
4. Two equipotentials never intersect.
5. Field points from higher to lower potential.

**Worked example.** Moving 1 μC along a 10 V equipotential between two points: W = q ΔV = 0.

**Common errors.** Saying E is zero on equipotential (it's not; only the tangential component is zero).

### 2.3 Conductors

**Definition.** A **conductor** has free charges; in electrostatic equilibrium, E inside is zero and charge sits on the surface.

**Key facts**
1. Surface E is normal to surface, magnitude σ/ε₀.
2. The whole conductor is equipotential.
3. **Electrostatic shielding**: cavity inside a conductor is free of external field.
4. Charge density is higher at sharp points (corona discharge, lightning arrester).
5. Potential inside a charged shell = potential at surface.

**Worked example.** Sphere R = 10 cm, Q = 1 nC: V = 9×10⁹ × 10⁻⁹/0.1 = 90 V everywhere on and in it.

**Common errors.** Believing potential inside a charged conductor is zero (E is zero, V is constant, nonzero).

### 2.4 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator that gets polarised in an external field: its molecules acquire induced (or aligned permanent) dipole moments, producing a net bound surface charge.

**Key facts**
1. Polar (e.g. H₂O) vs non-polar (e.g. N₂, CO₂) molecules.
2. Polarisation P = dipole moment per unit volume.
3. Induced field opposes the applied one: E = E₀/K.
4. K = ε/ε₀ = C/C₀ (capacitance ratio).
5. For a slab of thickness t between plates separated d: C = ε₀A/(d − t + t/K).

**Worked example.** Air capacitor 100 pF, filled with K = 5 dielectric: C = 500 pF.

**Common errors.** Believing the field increases in a dielectric; confusing K for metals (K → ∞ in conductor).

### 2.5 Capacitors — series and parallel

**Definition.** A **capacitor** stores charge and energy; **capacitance** C = Q/V (farad, F). Parallel plates: C = ε₀A/d.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + … ; same charge on each, voltages divide.
2. Parallel: C = C₁ + C₂ + … ; same voltage, charges divide.
3. Capacitance of a spherical conductor: C = 4πε₀R.
4. Two capacitors C₁, C₂ in series: C = C₁C₂/(C₁+C₂).

**Worked example.** 2 μF and 4 μF in series: C = 8/6 = 1.33 μF; in parallel: 6 μF.

**Common errors.** Applying resistor rules the wrong way round (capacitors in parallel ADD).

> **🧠 Mnemonic — Series and parallel rules**
> **"Capacitors are opposite of resistors"**
> Parallel capacitors — add (resistors add in series)
> Series capacitors — reciprocal add (resistors in parallel)
> *Why it sticks:* the swap in one line.

### 2.6 Energy stored

**Definition.** Energy stored in a charged capacitor is the work done in charging it.

**Key facts**
1. U = ½CV² = ½QV = Q²/2C.
2. Energy density u = ½ε₀E² (J/m³).
3. Connecting two capacitors with a battery removed gives a common-potential loss: heat loss = C₁C₂(V₁−V₂)²/[2(C₁+C₂)].
4. With battery connected, V constant; with battery removed, Q constant.

**Worked example.** 10 μF at 100 V: U = ½ × 10⁻⁵ × 10⁴ = 0.05 J.

**Common errors.** Assuming energy is conserved when charge redistributes between capacitors; using Q constant when battery stays connected.

### 2.7 Potential energy of a system of charges and of a dipole in an external field

**Definition.** The **potential energy of a system of charges** is the work done in assembling them from infinity; for a dipole in a uniform field, U(θ) = −pE cos θ (taking U = 0 at θ = 90°).

**Key facts**
1. Two point charges: U = k q₁q₂ / r (sign included; negative means bound).
2. Three charges: sum over all pairs, U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₃q₁/r₃₁).
3. Dipole: U = −p·E; work to turn from θ₁ to θ₂ is W = pE(cos θ₁ − cos θ₂).
4. Charge q in potential V has U = qV.

**Worked example.** Charges +2 μC and −3 μC are 0.3 m apart: U = 9×10⁹ × (2×10⁻⁶)(−3×10⁻⁶)/0.3 = −0.18 J.

**Common errors.** Dropping signs of the charges; counting each pair twice.


---

## Unit 3 — Current Electricity

### 3.1 Drift velocity

**Definition.** **Drift velocity** v_d is the average velocity with which free electrons move in a conductor under an applied electric field.

**Key facts**
1. v_d = −eEτ/m, where τ is relaxation time.
2. I = n e A v_d (n = electron density, A = cross-section).
3. Typical v_d ~ 10⁻⁴ m/s, far below thermal speed (~10⁵ m/s).
4. Mobility μ = v_d/E (m² V⁻¹ s⁻¹).
5. Current is a scalar; I = dq/dt; unit ampere.

**Worked example.** Cu wire, A = 1 mm², I = 3 A, n = 8.5×10²⁸ m⁻³: v_d = 3/(8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 2.2×10⁻⁴ m/s.

**Common errors.** Thinking the bulb lights late because electrons are slow (the field propagates near the speed of light).

### 3.2 Ohm's law

**Definition.** **Ohm's law**: at constant temperature, the current through a conductor is proportional to the potential difference across it: V = IR.

**Key facts**
1. R = ρl/A; unit ohm (Ω).
2. Microscopic form: J = σE, with σ = ne²τ/m.
3. Ohmic: straight V–I line; non-ohmic: diodes, filament lamps, thermistors.
4. Conductance G = 1/R (siemens).

**Worked example.** 12 V across 4 Ω gives I = 3 A; power = VI = 36 W.

**Common errors.** Applying Ohm's law to non-ohmic devices; forgetting "constant temperature".

### 3.3 Resistivity

**Definition.** **Resistivity** ρ is the resistance of a conductor of unit length and unit cross-section; it depends on the material and temperature, not on dimensions.

**Key facts**
1. ρ = m/(ne²τ); unit Ω m.
2. Metals: ρ increases with T (ρ_T = ρ₀[1+α(T−T₀)]).
3. Semiconductors and insulators: ρ decreases with T.
4. Alloys (manganin, constantan, nichrome) have high ρ, low α — used for standard resistors and heating elements.
5. Stretching a wire to n times its length: R becomes n²R.

**Worked example.** A wire of resistance 10 Ω is stretched to double length: R′ = 4 × 10 = 40 Ω.

**Common errors.** Saying ρ depends on length; saying all materials' resistance rises with T.

### 3.4 Combination of resistors

**Definition.** Resistors may be joined in **series** (same current) or **parallel** (same potential difference).

**Key facts**
1. Series: R = R₁ + R₂ + …
2. Parallel: 1/R = 1/R₁ + 1/R₂ + …; two resistors: R = R₁R₂/(R₁+R₂).
3. Power in series: P ∝ R; in parallel: P ∝ 1/R.
4. Heating: H = I²Rt.

**Worked example.** 6 Ω and 3 Ω in parallel: R = 18/9 = 2 Ω; adding 4 Ω in series makes 6 Ω.

**Common errors.** Adding reciprocals for series; forgetting to invert the final 1/R.

> **🧠 Mnemonic — Colour code of resistors**
> **"B B ROY of Great Britain had a Very Good Wife"** (standard)
> B — Black 0, B — Brown 1, R — Red 2, O — Orange 3, Y — Yellow 4, G — Green 5, B — Blue 6, V — Violet 7, G — Grey 8, W — White 9
> *Why it sticks:* the standard sentence, one word per digit in order.
> ⚠️ Unverified — colour code is a standard but may not be directly examined under the HPBOSE syllabus list.

### 3.5 Cells — EMF and internal resistance

**Definition.** The **EMF** ε of a cell is the potential difference between its terminals in open circuit; **internal resistance** r is the resistance of the electrolyte and electrodes inside the cell.

**Key facts**
1. Terminal voltage V = ε − Ir (discharging); V = ε + Ir (charging).
2. I = ε/(R + r).
3. Series: ε_eq = Σε, r_eq = Σr. Parallel (identical n cells): ε same, r/n.
4. Maximum power transfer when R = r.
5. Short-circuit current = ε/r.

**Worked example.** ε = 1.5 V, r = 0.5 Ω, R = 2.5 Ω: I = 1.5/3 = 0.5 A; V = 1.5 − 0.25 = 1.25 V.

**Common errors.** Taking terminal voltage as EMF in a closed circuit; wrong sign when a cell is charging.

### 3.6 Kirchhoff's laws

**Definition.** **Junction rule (KCL)**: algebraic sum of currents at a junction is zero (charge conservation). **Loop rule (KVL)**: algebraic sum of potential changes around any closed loop is zero (energy conservation).

**Key facts**
1. Currents into junction = currents out.
2. Going through a resistor along the current: −IR; against: +IR.
3. Going through a cell from − to +: +ε; + to −: −ε.
4. Choose independent loops; assume directions and let signs correct themselves.

**Worked example.** At a junction, 5 A and 3 A enter and I leaves: I = 8 A.

**Common errors.** Inconsistent sign convention in a loop; using more equations than unknowns without independence.

> **🧠 Mnemonic — Kirchhoff's laws**
> **"J-C, L-V"**
> J-C — Junction → Current (charge conserved)
> L-V — Loop → Voltage (energy conserved)
> *Why it sticks:* initials pair the law with the quantity it governs.

### 3.7 Wheatstone bridge

**Definition.** A **Wheatstone bridge** is a four-resistor network (P, Q, R, S) with a galvanometer across the diagonal; it is balanced when no current flows through the galvanometer.

**Key facts**
1. Balance: P/Q = R/S.
2. The meter bridge is a practical form; unknown S = R(100−l)/l, with l the balance length in cm.
3. Most sensitive when all four resistances are of the same order.
4. Battery and galvanometer arms are interchangeable at balance.

**Worked example.** P = 10 Ω, Q = 20 Ω, R = 30 Ω: S = QR/P = 20×30/10 = 60 Ω.

**Common errors.** Cross-multiplying incorrectly (S = QR/P, not PQ/R); measuring l from the wrong end.

### 3.8 Temperature dependence of resistance

**Definition.** For a conductor, R_T = R₀[1 + α(T − T₀)], where α is the **temperature coefficient of resistance** (per °C or K⁻¹).

**Key facts**
1. Metals: α positive (collisions increase, relaxation time τ decreases), so resistance rises with T.
2. Semiconductors and insulators: α negative (more carriers freed), resistance falls with T.
3. Alloys (manganin, constantan, nichrome): very small α, used in standard resistors and heaters.
4. Resistivity ρ = m/(ne²τ); n is nearly constant in metals, but τ falls with T.

**Worked example.** R₀ = 100 Ω at 0 °C, α = 4×10⁻³ °C⁻¹; at 50 °C: R = 100[1 + 0.004×50] = 120 Ω.

**Common errors.** Applying the rise-with-T rule to semiconductors; mixing °C coefficient with kelvin differences (same size, so acceptable).

> **🧠 Mnemonic — Resistance vs temperature**
> **Metals Mount, Semis Slide**
> Metals — resistance rises with T
> Semiconductors — resistance falls with T
> *Why it sticks:* M-M goes up, S-S goes down.


---

## Unit 4 — Moving Charges & Magnetism

### 4.1 Biot–Savart law

**Definition.** **Biot–Savart law**: the magnetic field dB due to a current element I dl at a point with position vector r from the element is dB = (μ₀/4π) I dl × r̂ / r².

**Key facts**
1. Direction by right-hand rule (screw rule): dl × r.
2. Circular loop centre: B = μ₀I/2R; N turns: μ₀NI/2R.
3. On the axis of a loop: B = μ₀IR²/[2(R²+x²)^{3/2}].
4. Long straight wire: B = μ₀I/2πr.
5. Arc subtending θ at the centre: B = μ₀Iθ/4πR.

**Worked example.** Loop R = 10 cm, N = 100, I = 2 A: B = 4π×10⁻⁷ × 100 × 2 / 0.2 = 1.26×10⁻³ T.

**Common errors.** Forgetting the cross product (zero field along the line of the element); wrong factor 2 in the loop-centre formula.

### 4.2 Ampere's law

**Definition.** **Ampere's circuital law**: the line integral of B around any closed loop equals μ₀ times the net current enclosed: ∮ B·dl = μ₀ I_enc.

**Key facts**
1. Useful for symmetric current distributions.
2. Long wire: B = μ₀I/2πr; infinite sheet: B = μ₀K/2.
3. Inside a long straight wire of radius a: B = μ₀Ir/2πa².
4. Toroid: B = μ₀NI/(2πr).
5. Force per length between parallel wires: F/l = μ₀I₁I₂/2πd — attractive for parallel currents; defines the ampere.

**Worked example.** Two wires 1 m apart with 1 A each: F/l = 4π×10⁻⁷×1×1/(2π×1) = 2×10⁻⁷ N/m.

**Common errors.** Counting currents outside the loop; believing parallel currents repel (they attract).

### 4.3 Solenoid

**Definition.** A **solenoid** is a long, closely wound helical coil; the field inside is nearly uniform and outside nearly zero.

**Key facts**
1. B = μ₀nI inside (n = turns per metre); at the end B = μ₀nI/2.
2. With a ferromagnetic core of permeability μ: B = μnI.
3. Toroid: B = μ₀NI/2πr, zero outside.
4. Direction by right-hand grip rule.

**Worked example.** 1000 turns on 50 cm with I = 2 A: n = 2000 m⁻¹; B = 4π×10⁻⁷ × 2000 × 2 = 5.0×10⁻³ T.

**Common errors.** Using total turns instead of turns per metre.

### 4.4 Force on moving charge and conductor

**Definition.** The **Lorentz force** on a charge q moving with velocity v in E and B is F = q(E + v × B). The magnetic part is F = qvB sinθ.

**Key facts**
1. Magnetic force does no work (perpendicular to v); speed constant.
2. v ⊥ B: circular path, r = mv/qB, T = 2πm/qB (independent of v), ω = qB/m.
3. v ∥ B: no force. Oblique: helical path, pitch = v cosθ·T.
4. Force on conductor: F = I l × B = BIl sinθ.
5. Cyclotron: frequency f = qB/2πm; K.E. = q²B²r²/2m.
6. Direction by Fleming's left-hand rule.

**Worked example.** Proton (1.67×10⁻²⁷ kg) at 10⁶ m/s ⊥ 0.1 T: r = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹×0.1) = 0.104 m.

**Common errors.** Confusing the left-hand (motor) and right-hand (generator) rules; stating that B changes kinetic energy.

> **🧠 Mnemonic — Fleming's left-hand rule**
> **"FBI" / thumb-index-middle**
> F — Force (thumb)
> B — field (index/First finger)
> I — current (middle/seCond finger)
> *Why it sticks:* the FBI is "left" to enforce the force.

### 4.5 Torque on a current loop

**Definition.** A current loop of area A with N turns has **magnetic moment** m = NIA (direction by right-hand rule); in field B it experiences torque τ = m × B.

**Key facts**
1. τ = NIAB sinθ, θ = angle between m and B (equivalently, between loop's normal and B).
2. Net force zero in uniform field.
3. U = −m·B.
4. Orbiting electron: m = −(e/2m_e)L.
5. Bohr magneton μ_B = eħ/4πm_e = 9.27×10⁻²⁴ A m².

**Worked example.** N = 50, I = 2 A, A = 0.01 m², B = 0.2 T at θ = 90°: τ = 50×2×0.01×0.2 = 0.2 N m.

**Common errors.** Using θ between the plane and B rather than between the normal and B.

### 4.6 Moving-coil galvanometer

**Definition.** A **moving-coil galvanometer** detects small currents using the torque on a coil in a radial magnetic field.

**Key facts**
1. Deflection torque NIAB = restoring torque kφ, so I = (k/NAB)φ.
2. Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/kR.
3. Radial field (concave pole pieces, soft-iron core) makes scale linear.
4. Ammeter: low shunt S = I_gG/(I − I_g) in parallel.
5. Voltmeter: high series R = V/I_g − G.

**Worked example.** G = 50 Ω, I_g = 5 mA, to read 1 A: S = 0.005×50/0.995 = 0.251 Ω.

**Common errors.** Placing the shunt in series; stating that increasing N raises voltage sensitivity without noting resistance rises too.

> **🧠 Mnemonic — Conversion of galvanometer**
> **"Shunt Shorter, Series Stronger"**
> Ammeter — shunt (low R) in parallel
> Voltmeter — high R in series
> *Why it sticks:* an ammeter must let current pass (small R); a voltmeter must resist it.

---

## Unit 5 — Magnetism & Matter

### 5.1 Bar magnet

**Definition.** A **bar magnet** is a magnetic dipole with two equal and opposite poles; **magnetic moment** m = pole strength × length (A m²).

**Key facts**
1. Isolated poles do not exist; cutting a magnet gives two magnets.
2. Axial field: B = μ₀2m/(4πr³); equatorial: B = μ₀m/(4πr³).
3. Torque in field: τ = m × B; U = −m·B.
4. Equivalent to a solenoid: m = NIA.
5. Gauss's law for magnetism: ∮ B·dA = 0.

**Worked example.** m = 2 A m², r = 0.1 m axial: B = 10⁻⁷ × 2×2/10⁻³ = 4×10⁻⁴ T.

**Common errors.** Believing magnetic monopoles exist; mixing the equatorial and axial formulas.

### 5.2 Magnetic field lines

**Definition.** **Magnetic field lines** are curves whose tangent gives B at each point.

**Key facts**
1. Form closed loops (outside from N to S, inside S to N).
2. Never intersect.
3. Denser where the field is stronger.
4. Neutral points exist where the net field is zero.

**Worked example.** For a bar magnet, lines leave the N pole, curve round and re-enter at S, continuing inside the magnet to N.

**Common errors.** Showing lines beginning/ending on poles (unlike electric lines).

### 5.3 Earth's magnetism (rationalised scope)

**Definition.** The earth behaves as a giant magnetic dipole; its field at a place is described by **declination**, **dip** and **horizontal component**.

**Key facts**
1. Declination (D): angle between magnetic and geographic meridian.
2. Dip (I): angle between total field and horizontal; 0° at magnetic equator, 90° at poles.
3. H = B_E cos I; V = B_E sin I; tan I = V/H; B_E = √(H²+V²).
4. Earth's field is about 3×10⁻⁵ T at the equator.
5. The geographic north is near the magnetic south pole of the earth-dipole.

**Worked example.** H = 0.3 G, I = 60°: V = H tan I = 0.3×1.732 = 0.52 G.

**Common errors.** Saying dip is zero at poles; mixing up declination with dip.

> ⚠️ Unverified — this topic is outside the sub-topic list in the HP syllabus (extra depth); depth of treatment (e.g. whether geomagnetic elements are examined in numerical form) should be confirmed against the current HPBOSE model paper.

> **🧠 Mnemonic — Elements of earth's magnetism**
> **"D-D-H"** — Declination, Dip, Horizontal component
> D — Declination (angle in horizontal plane)
> D — Dip (angle in vertical plane)
> H — Horizontal component
> *Why it sticks:* three letters, three quantities a compass or dip circle can give.

### 5.4 Para-, dia- and ferromagnetism

**Definition.** Materials are classified by susceptibility χ = M/H: **diamagnetic** (χ small negative), **paramagnetic** (small positive), **ferromagnetic** (large positive).

**Key facts**
1. Diamagnetic (Cu, Bi, water, NaCl): repelled weakly; μ_r slightly < 1; no permanent dipoles; any temperature.
2. Paramagnetic (Al, Na, Ca, O₂): attracted weakly; Curie's law χ = C/T.
3. Ferromagnetic (Fe, Co, Ni): strongly attracted; domains; hysteresis; above **Curie temperature** become paramagnetic (Fe: 1043 K).
4. Soft iron: low retentivity and coercivity, good for electromagnets, transformers; steel: high retentivity and coercivity, for permanent magnets.
5. μ = μ₀(1+χ); B = μ₀(H+M).

**Worked example.** χ = 2×10⁻⁵ for aluminium: μ_r = 1.00002 (paramagnetic).

**Common errors.** Saying diamagnetism occurs only in some materials (it is present in all); mixing soft iron and steel uses.

> **🧠 Mnemonic — Magnetic materials**
> **"Dia Drives away, Para Pulls a bit, Ferro Fastens"**
> Dia — repelled, χ negative
> Para — attracted weakly
> Ferro — attracted strongly
> *Why it sticks:* initial letters link the behaviour to the type.

### 5.5 Magnetic dipole moment of a revolving electron

**Definition.** An electron orbiting the nucleus is a tiny current loop; its **orbital magnetic moment** is μ_l = −(e/2m) L, where L is orbital angular momentum.

**Key facts**
1. μ = IA = (e/T)(πr²) = evr/2.
2. Ratio μ_l/L = e/2m (gyromagnetic ratio), 8.8×10¹⁰ C/kg.
3. Bohr magneton μ_B = eh/4πm = 9.27×10⁻²⁴ A m² (smallest unit of orbital moment, L = h/2π).
4. Direction opposite to L because the electron is negative.

**Worked example.** n = 1 Bohr orbit: μ = eh/4πm = (1.6×10⁻¹⁹ × 6.63×10⁻³⁴)/(4π × 9.1×10⁻³¹) = 9.27×10⁻²⁴ A m².

**Common errors.** Taking the magnetic moment parallel to L; forgetting the factor 2 in e/2m.

### 5.6 Magnetisation and magnetic intensity

**Definition.** **Magnetisation** M = (net magnetic moment)/volume. **Magnetic intensity** H = B/μ₀ − M, the part of the field due to external (free) currents.

**Key facts**
1. B = μ₀(H + M), units of H and M: A/m.
2. **Susceptibility** χ = M/H (dimensionless); **permeability** μ = μ₀(1 + χ); relative permeability μ_r = 1 + χ.
3. Dia: χ small negative; Para: small positive; Ferro: large positive.
4. Curie law for paramagnets: χ = C/T; ferromagnets become paramagnetic above the Curie temperature.

**Worked example.** Solenoid with n = 1000 turns/m, I = 2 A, core μ_r = 500: H = nI = 2000 A/m; B = μ_r μ₀ H = 500 × 4π×10⁻⁷ × 2000 ≈ 1.26 T.

**Common errors.** Mixing H with B; assuming χ is constant for ferromagnets (it depends on field and history).


---

## Unit 6 — Electromagnetic Induction

### 6.1 Faraday's laws

**Definition.** **Faraday's laws**: (1) an EMF is induced whenever the magnetic flux through a circuit changes; (2) the magnitude of the induced EMF equals the rate of change of flux: ε = −N dΦ/dt.

**Key facts**
1. Φ = B A cosθ; unit weber (Wb = T m²).
2. Induced current I = ε/R; charge Q = ΔΦ/R (independent of time).
3. Motional EMF: ε = Blv for rod of length l moving at v ⊥ B.
4. Rotating rod (length l, angular speed ω): ε = ½Bωl².
5. Rotating coil: ε = NBAω sin ωt (AC generator).

**Worked example.** Rod 0.5 m at 4 m/s ⊥ 0.2 T: ε = 0.2×0.5×4 = 0.4 V.

**Common errors.** Believing induced EMF depends on the flux itself rather than its rate of change.

### 6.2 Lenz's law

**Definition.** **Lenz's law**: the direction of induced current is such that it opposes the change in flux that produced it.

**Key facts**
1. Consequence of conservation of energy.
2. Magnet approaching a loop: induced face is the same pole (repulsion); receding: opposite pole (attraction).
3. The negative sign in Faraday's law encodes this.
4. Fleming's right-hand rule gives direction for motional EMF.

**Worked example.** North pole pushed toward a coil: near face becomes north; current is anticlockwise as seen from the magnet.

**Common errors.** Thinking the induced field opposes the original field itself (it opposes the *change*).

### 6.3 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in bulk conductors by a changing flux.

**Key facts**
1. Cause heating and energy loss; reduced by laminating cores.
2. Useful in induction furnaces, magnetic braking (trains), electric meters, dead-beat galvanometers.
3. Opposed motion obeys Lenz's law.
4. Foucault currents is another name.

**Worked example.** A copper plate swinging through a magnet gap stops quickly because eddy currents oppose its motion.

**Common errors.** Saying lamination removes eddy currents (it reduces them).

### 6.4 Self and mutual inductance

**Definition.** **Self-inductance** L: induced EMF in a coil due to change in its own current, ε = −L dI/dt. **Mutual inductance** M: EMF in one coil due to current change in a neighbour, ε₂ = −M dI₁/dt.

**Key facts**
1. Unit: henry (H = V s A⁻¹).
2. Solenoid: L = μ₀n²Al.
3. Energy in an inductor: U = ½LI².
4. Two coaxial solenoids: M = μ₀n₁n₂πr₁²l.
5. Coupled coils: M ≤ √(L₁L₂).
6. Series: L = L₁+L₂ (no coupling).

**Worked example.** L = 5 H, current drops 2 A to 0 in 0.1 s: ε = 5×2/0.1 = 100 V.

**Common errors.** Mixing up L and M; omitting that L depends on geometry and core, not on current.

> **🧠 Mnemonic — Inductance quantities**
> **"L is Loneliness, M is Mutual"**
> L — Self: one coil, own current
> M — Mutual: two coils, neighbour's current
> *Why it sticks:* one-coil vs two-coil picture.

---

## Unit 7 — Alternating Current

### 7.1 AC peak and rms

**Definition.** An **alternating current** varies sinusoidally: i = i₀ sin ωt. The **rms value** is the steady DC value giving the same heat in a resistor.

**Key facts**
1. I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2.
2. Mean value over half cycle = 2I₀/π = 0.637 I₀; over full cycle = 0.
3. Mains in India: 230 V, 50 Hz (peak ≈ 325 V).
4. Ammeters and voltmeters read rms values.
5. Frequency f = ω/2π.

**Worked example.** V_rms = 230 V gives V₀ = 230×1.414 = 325 V.

**Common errors.** Taking the average over a full cycle as nonzero; quoting peak when asked for rms.

### 7.2 Phasors

**Definition.** A **phasor** is a rotating vector whose projection on a reference axis represents the instantaneous sinusoidal quantity.

**Key facts**
1. Length = peak amplitude; angular speed = ω.
2. Resistor: V and I in phase.
3. Inductor: V leads I by π/2; X_L = ωL.
4. Capacitor: I leads V by π/2; X_C = 1/ωC.
5. Reactance unit: ohm.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π×50×0.1 = 31.4 Ω.

**Common errors.** Confusing which leads in L and C.

> **🧠 Mnemonic — Phase in L and C**
> **"CIVIL"**
> C — in a Capacitor, I leads V
> V — Voltage
> L — in an inductor (L), V leads I
> *Why it sticks:* standard word: C-I-V, V-I-L.

### 7.3 LCR series circuit

**Definition.** In a **series LCR circuit** the same current flows through all elements and the phasor sum of voltages equals the applied voltage.

**Key facts**
1. Impedance Z = √[R² + (X_L − X_C)²].
2. Phase angle tanφ = (X_L − X_C)/R.
3. I_rms = V_rms/Z.
4. X_L > X_C: inductive (voltage leads); X_C > X_L: capacitive.
5. Inductor passes DC and blocks high f; capacitor blocks DC.

**Worked example.** R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω: Z = √(9+16) = 5 Ω; tanφ = 4/3 (φ ≈ 53°).

**Common errors.** Adding R, X_L, X_C arithmetically.

### 7.4 Resonance

**Definition.** **Resonance** occurs when X_L = X_C, so impedance is minimum (Z = R) and current is maximum.

**Key facts**
1. ω₀ = 1/√(LC); f₀ = 1/(2π√(LC)).
2. Current in phase with voltage; power factor 1.
3. Quality factor Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).
4. Bandwidth = R/L; larger Q means sharper resonance.
5. Used in radio tuning.

**Worked example.** L = 1 mH, C = 10 nF: ω₀ = 1/√(10⁻³×10⁻⁸) = 1/√10⁻¹¹ = 3.16×10⁵ rad/s; f₀ ≈ 50.3 kHz.

**Common errors.** Using f instead of ω in the Q formulas.

### 7.5 Power

**Definition.** The **average power** in an AC circuit is P = V_rms I_rms cosφ, where cosφ is the **power factor**.

**Key facts**
1. cosφ = R/Z.
2. Pure L or C: φ = 90°, so P = 0 (**wattless current**).
3. Resonance: cosφ = 1.
4. Power factor is improved by adding a capacitor for inductive loads.

**Worked example.** V = 200 V, I = 2 A, φ = 60°: P = 200×2×0.5 = 200 W.

**Common errors.** Forgetting cosφ; saying L and C consume power.

### 7.6 Transformer

**Definition.** A **transformer** changes AC voltage via mutual induction between primary and secondary coils on a common laminated iron core.

**Key facts**
1. V_s/V_p = N_s/N_p = I_p/I_s (ideal).
2. Step-up: N_s > N_p; step-down: N_s < N_p.
3. Efficiency η = P_out/P_in.
4. Losses: copper loss, eddy current, hysteresis, flux leakage.
5. Works only on AC.

**Worked example.** N_p = 100, N_s = 1000, V_p = 220 V: V_s = 2200 V; if I_p = 10 A, I_s = 1 A.

**Common errors.** Saying a step-up transformer increases power; using it with DC.

> **🧠 Mnemonic — Transformer energy losses**
> **"CHEF"**
> C — Copper loss
> H — Hysteresis loss
> E — Eddy current loss
> F — Flux leakage
> *Why it sticks:* a chef "loses" heat in the kitchen.

### 7.7 LC oscillations (qualitative)

**Definition.** A charged capacitor discharging through an inductor produces **LC oscillations**: electrical energy oscillates between the capacitor (½q²/C) and the inductor (½LI²), like a mass on a spring.

**Key facts**
1. Natural angular frequency ω₀ = 1/√(LC), f₀ = 1/(2π√(LC)).
2. Total energy is constant in an ideal circuit; real circuits damp because of resistance.
3. Analogy: q ↔ x, I ↔ v, L ↔ m, 1/C ↔ k.

**Worked example.** L = 1 mH, C = 10 μF: ω₀ = 1/√(10⁻³ × 10⁻⁵) = 1/10⁻⁴ = 10⁴ rad/s.

**Common errors.** Using ω₀ = 1/(LC) without root; ignoring that energy swaps fully between C and L every quarter cycle.

### 7.8 AC generator

**Definition.** An **AC generator** converts mechanical energy into alternating emf by rotating a coil in a uniform magnetic field (electromagnetic induction).

**Key facts**
1. e = NBAω sin ωt; peak emf e₀ = NBAω.
2. Parts: armature coil, field magnet, slip rings, carbon brushes.
3. Frequency f = ω/2π equals rotations per second (India: 50 Hz).
4. emf is maximum when the plane of the coil is parallel to B (rate of flux change largest).

**Worked example.** N = 100, A = 0.02 m², B = 0.5 T, 50 Hz: e₀ = 100 × 0.5 × 0.02 × 2π×50 = 314 V.

**Common errors.** Using sin vs cos incorrectly when the starting position differs; thinking emf is maximum when flux is maximum.


---

## Unit 8 — Electromagnetic Waves

### 8.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt is the current-like term due to a time-varying electric flux, introduced by Maxwell.

**Key facts**
1. Modified Ampere–Maxwell law: ∮B·dl = μ₀(I_c + I_d).
2. Exists between capacitor plates while charging, ensuring continuity of current.
3. I_d = I_c in a charging capacitor.
4. Maxwell's equations: Gauss (E), Gauss (B), Faraday, Ampere–Maxwell.
5. Predicts EM waves with c = 1/√(μ₀ε₀).

**Worked example.** c = 1/√(4π×10⁻⁷ × 8.85×10⁻¹²) = 3×10⁸ m/s.

**Common errors.** Thinking displacement current is a flow of charge.

### 8.2 EM spectrum and characteristics

**Definition.** The **electromagnetic spectrum** is the full range of EM waves, from radio waves to gamma rays; all are transverse and travel at c in vacuum.

**Key facts**
1. E and B are mutually perpendicular and perpendicular to propagation; in phase; E/B = c.
2. Order by increasing frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.
3. Uses: radio (communication), microwave (radar, ovens), infrared (heat, remote controls), visible (vision), UV (sterilisation), X-ray (imaging), gamma (cancer therapy).
4. Energy of photon E = hf.
5. EM waves carry energy and momentum (p = U/c); intensity I = ½ε₀E₀²c.

**Worked example.** E₀ = 60 V/m gives B₀ = 60/3×10⁸ = 2×10⁻⁷ T.

**Common errors.** Stating EM waves require a medium; assigning wrong frequency order.

> **🧠 Mnemonic — EM spectrum (low to high frequency)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* a silly story in the exact order.

---

## Unit 9 — Ray Optics & Optical Instruments

### 9.1 Reflection and refraction

**Definition.** **Reflection**: rays return to the same medium (i = r). **Refraction**: rays bend on passing into another medium; **Snell's law** n₁ sin i = n₂ sin r.

**Key facts**
1. Refractive index n = c/v.
2. Mirror formula 1/v + 1/u = 1/f, f = R/2; magnification m = −v/u.
3. Sign convention (Cartesian): distances measured from pole in direction of incident light positive.
4. Refraction at a spherical surface: n₂/v − n₁/u = (n₂ − n₁)/R.
5. Apparent depth = real depth/n.
6. Lateral shift in a slab t: d = t sin(i−r)/cos r.

**Worked example.** Concave mirror f = −15 cm, object at u = −20 cm: 1/v = 1/f − 1/u = −1/15 + 1/20 = −1/60; v = −60 cm; m = −(−60)/(−20) = −3 (real, inverted).

**Common errors.** Sign mistakes; using R instead of f in the mirror formula.

### 9.2 Total internal reflection

**Definition.** **Total internal reflection (TIR)** occurs when light travelling from a denser to a rarer medium is incident at an angle exceeding the **critical angle**.

**Key facts**
1. sin C = n₂/n₁ = 1/n (rarer medium air).
2. Conditions: denser → rarer; i > C.
3. Applications: optical fibres, prisms in binoculars, mirage, diamond sparkle.
4. For water (n=1.33): C ≈ 48.8°; glass (1.5): ≈ 41.8°.

**Worked example.** Glass n = 1.5: sin C = 0.667; C = 41.8°.

**Common errors.** Claiming TIR from rarer to denser; ignoring the incidence-angle condition.

### 9.3 Lenses and mirrors

**Definition.** A **lens** forms images by refraction through two spherical surfaces; **lens maker's formula**: 1/f = (n − 1)(1/R₁ − 1/R₂).

**Key facts**
1. Thin lens formula: 1/v − 1/u = 1/f; m = v/u.
2. Power P = 1/f (metres), unit dioptre.
3. Combination in contact: P = P₁ + P₂, 1/f = 1/f₁ + 1/f₂.
4. Convex lens converges (f +ve), concave diverges (f −ve).
5. Lens in a different medium: 1/f = (n_l/n_m − 1)(1/R₁ − 1/R₂).
6. Mirror types: concave (converging), convex (diverging, always virtual smaller image).

**Worked example.** Convex lens f = 10 cm, u = −30 cm: 1/v = 1/10 − 1/30 = 2/30; v = 15 cm; m = 15/−30 = −0.5.

**Common errors.** Using the mirror sign for v; forgetting that R₂ is negative for a biconvex lens.

> **🧠 Mnemonic — New Cartesian sign convention**
> **"Right and Up are +"**
> Light travels left to right; distances to the right (+)
> Heights upward (+)
> Everything measured from the pole/optical centre
> *Why it sticks:* same as the x–y graph.

### 9.4 Prism

**Definition.** A **prism** deviates and disperses light; angle of deviation δ = (i + e) − A.

**Key facts**
1. At minimum deviation: i = e, r = A/2; n = sin[(A+δ_m)/2]/sin(A/2).
2. Small-angle prism: δ = (n−1)A.
3. Dispersion: violet deviates most, red least.
4. Dispersive power ω = (n_v − n_r)/(n_y − 1).
5. Rainbow: refraction, TIR, refraction in raindrops.

**Worked example.** A = 60°, δ_m = 30°: n = sin45°/sin30° = 0.707/0.5 = 1.414.

**Common errors.** Taking r = A at minimum deviation; wrong colour order.

> **🧠 Mnemonic — Colours of the spectrum**
> **"VIBGYOR"** (standard)
> V — Violet, I — Indigo, B — Blue, G — Green, Y — Yellow, O — Orange, R — Red
> *Why it sticks:* standard word; violet to red is in increasing wavelength.

### 9.5 Microscope

**Definition.** A **compound microscope** uses two convex lenses (objective of short f, eyepiece) to produce a highly magnified image of a tiny near object.

**Key facts**
1. Objective forms a real, magnified image; eyepiece acts as a magnifier.
2. Final image at near point D = 25 cm: M = (v₀/|u₀|)(1 + D/f_e).
3. Image at infinity: M = (L/f₀)(D/f_e), with L tube length.
4. Resolving power increases with wavelength shorter, NA higher.

**Worked example.** f₀ = 1 cm, f_e = 5 cm, L = 15 cm, D = 25 cm: M = (15/1)(25/5) = 75.

**Common errors.** Swapping roles of objective and eyepiece; using D = 25 cm in the wrong formula.

### 9.6 Telescope

**Definition.** A **refracting astronomical telescope** forms a magnified image of distant objects using a long-focus objective and short-focus eyepiece.

**Key facts**
1. Normal adjustment (image at infinity): M = −f₀/f_e; length L = f₀ + f_e.
2. Near-point adjustment: M = −(f₀/f_e)(1 + f_e/D).
3. Reflecting telescope: concave mirror objective; no chromatic aberration; larger aperture.
4. Resolving power ∝ aperture.

**Worked example.** f₀ = 100 cm, f_e = 5 cm: M = 20, L = 105 cm.

**Common errors.** Mixing normal adjustment with near-point formulas; thinking larger f₀ reduces M.

> **🧠 Mnemonic — Microscope vs telescope**
> **"Microscope: small f for both; Telescope: big Objective"**
> Microscope — objective f small
> Telescope — objective f large, eyepiece f small
> *Why it sticks:* the telescope needs light from far away, so a big-focus objective gathers it.

---

## Unit 10 — Wave Optics

### 10.1 Huygens principle

**Definition.** **Huygens principle**: every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the forward envelope of these wavelets.

**Key facts**
1. Wavefront: locus of points in the same phase. Shapes: spherical (point source), cylindrical (line source), plane (distant source).
2. Rays are perpendicular to wavefronts.
3. Reflection and refraction can be derived: n = v₁/v₂ = sin i / sin r.
4. Frequency is unchanged on refraction; speed and wavelength change (λ₂ = λ₁/n).
5. Doppler shift for light: Δν/ν = v/c.

**Worked example.** Light of λ = 600 nm in vacuum entering glass n = 1.5 has λ = 400 nm, same frequency 5×10¹⁴ Hz.

**Common errors.** Saying frequency changes in a medium.

### 10.2 Interference — Young's double slit

**Definition.** **Interference** is the redistribution of energy when two coherent waves superpose. In **Young's double-slit experiment** two coherent slits separated by d produce bright and dark fringes on a screen at distance D.

**Key facts**
1. Constructive: path difference = nλ; destructive: (n + ½)λ.
2. Fringe width β = λD/d (equal width, central bright).
3. Position of nth bright: y = nλD/d.
4. Intensity: I = 4I₀ cos²(φ/2); I_max/I_min = (a₁+a₂)²/(a₁−a₂)².
5. Sources must be coherent (constant phase difference), of the same frequency.
6. In water (medium n) β decreases to β/n.

**Worked example.** λ = 600 nm, D = 1 m, d = 0.5 mm: β = 600×10⁻⁹×1/(5×10⁻⁴) = 1.2 mm.

**Common errors.** Using separate bulbs as coherent sources; confusing fringe width with fringe position.

> **🧠 Mnemonic — Interference conditions**
> **"Whole is Bright, Half is Dark"**
> Path difference = whole number of λ → bright
> Path difference = half-odd number of λ → dark
> *Why it sticks:* whole wave fits (bright); half wave misfit (dark).

### 10.3 Diffraction — single slit

**Definition.** **Diffraction** is the bending of waves around obstacles or apertures of size comparable to λ. In **single-slit diffraction** a slit of width a gives a bright central maximum with weaker side maxima.

**Key facts**
1. Minima at a sin θ = nλ (n = ±1, ±2,…).
2. Central maximum width: 2λD/a (angular 2λ/a).
3. Central maximum is twice as wide as secondary ones and brightest; intensity falls sharply.
4. Narrower slit gives wider pattern.
5. Differences: interference fringes are equally spaced with similar intensity; diffraction fringes are unequal in width and fall in intensity.
6. Resolving limit of lens: θ = 1.22λ/D.

**Worked example.** λ = 600 nm, a = 0.2 mm, D = 2 m: central width = 2×600×10⁻⁹×2/(2×10⁻⁴) = 12 mm.

**Common errors.** Applying maxima condition nλ to single slit minima; mixing up with double-slit.

### 10.4 Polarisation (rationalised scope)

**Definition.** **Polarisation** restricts the vibrations of the E-vector to a single plane; it proves light is a transverse wave.

**Key facts**
1. Polaroid transmits only one plane of vibration.
2. **Malus's law**: I = I₀ cos²θ; unpolarised light through a polaroid: I = I₀/2.
3. **Brewster's law**: tan i_B = n; reflected and refracted rays are perpendicular, reflected light fully polarised.
4. Polarisation by scattering (blue sky is partially polarised).
5. Uses: sunglasses, 3D glasses, LCD displays.

**Worked example.** Unpolarised light of intensity I₀ passes through two polaroids at 60°: I = (I₀/2)cos²60° = I₀/8.

**Common errors.** Applying Malus's law to unpolarised incident light directly; thinking longitudinal waves can be polarised.

> ⚠️ Unverified — polarisation is not listed in the HP Physics syllabus (extra depth); Brewster's law and Malus's law may not be examined in the rationalised NCERT text; check the HPBOSE model paper.

### 10.5 Reflection and refraction of plane waves by Huygens' principle

**Definition.** Each point on a wavefront is a source of secondary wavelets; the new wavefront is the forward envelope of these wavelets after time t.

**Key facts**
1. Reflection: angle of incidence = angle of reflection, by congruent triangles on the wavefronts.
2. Refraction: sin i / sin r = v₁/v₂ = n₂/n₁ (Snell's law derived); frequency unchanged, wavelength changes (λ ∝ v).
3. Wavefronts: point source — spherical; distant source — plane; line source — cylindrical.
4. Denser medium: speed and wavelength decrease, wavefront bends toward the normal.

**Worked example.** Light of λ = 600 nm in air enters glass (n = 1.5): λ' = 600/1.5 = 400 nm; frequency unchanged.

**Common errors.** Saying frequency changes on refraction; measuring angles from the surface instead of the normal.


---

## Unit 11 — Dual Nature of Radiation & Matter

### 11.1 Photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it.

**Key facts**
1. **Threshold frequency** ν₀: minimum frequency for emission; work function φ₀ = hν₀.
2. Emission is instantaneous (~10⁻⁹ s).
3. Photocurrent ∝ intensity (for ν > ν₀).
4. Maximum K.E. depends on ν, not intensity.
5. **Stopping potential** V₀: eV₀ = K_max; independent of intensity.
6. Wave theory cannot explain threshold, instant emission, intensity independence of K_max.
7. 1 eV = 1.6×10⁻¹⁹ J.

**Worked example.** Work function 2.0 eV, λ = 400 nm: E = 1240/400 = 3.1 eV; K_max = 1.1 eV; V₀ = 1.1 V.

**Common errors.** Believing brighter light gives more energetic electrons; mixing up current with K.E.

> **🧠 Mnemonic — Features of photoelectric effect**
> **"TIFI"**
> T — Threshold frequency exists
> I — Instantaneous emission
> F — Frequency decides K.E.
> I — Intensity decides current
> *Why it sticks:* four independent observations, four letters.

### 11.2 Einstein's equation

**Definition.** **Einstein's photoelectric equation**: hν = φ₀ + K_max, where light consists of photons each of energy E = hν.

**Key facts**
1. K_max = hν − hν₀ = ½mv²_max = eV₀.
2. V₀ vs ν graph: straight line, slope h/e, x-intercept ν₀.
3. K_max vs ν graph: slope h (Planck's constant), intercept −φ₀.
4. Photon momentum p = h/λ = E/c; rest mass zero.
5. Intensity is the number of photons per unit area per second.

**Worked example.** ν = 1.5×10¹⁵ Hz, ν₀ = 10¹⁵ Hz: K_max = 6.63×10⁻³⁴×0.5×10¹⁵ = 3.3×10⁻¹⁹ J = 2.07 eV; V₀ = 2.07 V.

**Common errors.** Using intensity in the equation; wrong sign of the intercept.

### 11.3 de Broglie waves

**Definition.** **de Broglie hypothesis**: a moving particle has an associated matter wave of wavelength λ = h/p = h/mv.

**Key facts**
1. Electron accelerated through V volts: λ = 12.27/√V Å (≈ 1.227/√V nm).
2. Particle of kinetic energy K: λ = h/√(2mK).
3. Confirmed by the Davisson–Germer experiment (electron diffraction on Ni crystal; peak at 54 V, 50°) and G. P. Thomson.
4. Macroscopic objects have negligible λ.
5. Wave–particle duality: radiation and matter show both aspects.

**Worked example.** Electron at 100 V: λ = 12.27/10 = 1.227 Å.

**Common errors.** Using mass of light; thinking matter waves are EM waves.

### 11.4 Hertz's and Lenard's observations

**Definition.** **Hertz (1887)** noticed that UV light on a spark gap made sparks easier; **Lenard (1900)** and Hallwachs showed that metal surfaces emit electrons when illuminated.

**Key facts**
1. Hallwachs: a negatively charged zinc plate loses charge in UV, a positive plate does not.
2. Lenard: the emitted particles were identified as electrons (e/m measurement).
3. Photocurrent ∝ intensity (above threshold); stopping potential depends on frequency, not intensity.
4. Emission is instantaneous (≈10⁻⁹ s) and exists only above threshold frequency ν₀.

**Worked example.** Threshold frequency of a metal is 5×10¹⁴ Hz; light of 4×10¹⁴ Hz, however intense, gives no photoelectrons, since ν < ν₀.

**Common errors.** Attributing the discovery of the photoelectric equation to Hertz or Lenard (it is Einstein's, 1905); saying brighter light raises photoelectron energy.


---

## Unit 12 — Atoms

### 12.1 Alpha-scattering

**Definition.** The **Geiger–Marsden (α-scattering) experiment** fired α-particles at thin gold foil and observed their deflections.

**Key facts**
1. Most pass undeflected; a few deflect at large angles; about 1 in 8000 rebounds (>90°).
2. Conclusion: atom has a tiny, dense, positive **nucleus** (~10⁻¹⁵ m), mostly empty space.
3. Impact parameter b: smaller b gives larger deflection; b = 0 gives head-on, 180°.
4. Closest approach: r₀ = (1/4πε₀) 2Ze²/K.
5. Scattered number N ∝ 1/sin⁴(θ/2).

**Worked example.** 5 MeV α on gold (Z = 79): r₀ = 9×10⁹×2×79×(1.6×10⁻¹⁹)²/(5×1.6×10⁻¹³) ≈ 4.5×10⁻¹⁴ m.

**Common errors.** Calling the nucleus negative; saying all particles are deflected.

### 12.2 Rutherford and Bohr models

**Definition.** The **Rutherford model** has electrons orbiting a central nucleus. **Bohr's model** adds quantised orbits: angular momentum mvr = nh/2π.

**Key facts**
1. Rutherford fails: an accelerating electron would radiate and spiral in; it cannot explain line spectra.
2. Bohr postulates: (i) stationary orbits, no radiation; (ii) L = nh/2π; (iii) emission/absorption hν = E_i − E_f.
3. Radius r_n = 0.529 n²/Z Å; speed v_n = 2.19×10⁶ Z/n m/s.
4. Energy E_n = −13.6 Z²/n² eV.
5. Total energy = −K.E.; P.E. = −2 K.E.
6. Limited to hydrogen-like (single-electron) atoms.

**Worked example.** Ground state of H: E₁ = −13.6 eV; ionisation energy 13.6 eV; second orbit: E₂ = −3.4 eV.

**Common errors.** Taking energy as positive; using radius ∝ n instead of n².

> **🧠 Mnemonic — Bohr quantities versus n**
> **"Radius n-squared, Energy one-over-n-squared, Speed one-over-n"**
> r ∝ n²
> E ∝ −1/n²
> v ∝ 1/n
> *Why it sticks:* radius grows, the other two shrink as you climb the ladder.

### 12.3 Hydrogen spectra

**Definition.** The **hydrogen spectrum** consists of discrete lines produced by transitions between energy levels: 1/λ = R(1/n_f² − 1/n_i²), with R = 1.097×10⁷ m⁻¹.

**Key facts**
1. Lyman (n_f=1): ultraviolet.
2. Balmer (n_f=2): visible (and near UV); H_α 656 nm.
3. Paschen (n_f=3): infrared.
4. Brackett (n_f=4) and Pfund (n_f=5): infrared.
5. Series limit: n_i = ∞. Number of lines from level n: n(n−1)/2.
6. Hydrogen-like ions use Z².

**Worked example.** Balmer first line (n=3→2): 1/λ = 1.097×10⁷(1/4 − 1/9) = 1.097×10⁷×5/36; λ = 656 nm.

**Common errors.** Reversing n_i and n_f; labelling Balmer as UV.

> **🧠 Mnemonic — Hydrogen series**
> **"Lyman Ultraviolet, Balmer Visible, Paschen Infrared" — "LBP: Last = Lyman, Visible = Balmer"**
> Lyman — n=1 (UV)
> Balmer — n=2 (visible)
> Paschen — n=3 (IR) (then Brackett, Pfund)
> *Why it sticks:* alphabetical order L, B, P, B, P matches 1, 2, 3, 4, 5.

---

## Unit 13 — Nuclei

### 13.1 Composition

**Definition.** A nucleus contains **protons** (Z) and **neutrons** (N); mass number A = Z + N. **Isotopes** share Z, **isobars** share A, **isotones** share N.

**Key facts**
1. Radius R = R₀A^{1/3}, R₀ = 1.2 fm; density ≈ 2.3×10¹⁷ kg/m³ (independent of A).
2. Atomic mass unit 1 u = 931.5 MeV/c² = 1.66×10⁻²⁷ kg.
3. Nuclear force: strong, short-range (~fm), charge independent, saturating.
4. Radioactivity: N = N₀e^{−λt}; t½ = 0.693/λ; mean life τ = 1/λ.
5. Activity R = λN (becquerel; 1 Ci = 3.7×10¹⁰ Bq).
6. α: (Z−2, A−4); β⁻: Z+1; γ: no change.

**Worked example.** Half-life 10 days; 80 g remains after 30 days from N₀: N = N₀/8; from 80 g leaves 10 g.

**Common errors.** Confusing isotopes with isobars; forgetting density is constant.

> **🧠 Mnemonic — Isotope, isobar, isotone**
> **"Isotope = same Protons; Isobar = same Bulk (A); Isotone = same Neutrons"**
> Iso-top → Z (P in the name "isotoPe")
> Iso-bar → A (mass, "bar" weighs)
> Iso-tone → N (the "n" in tone)
> *Why it sticks:* the letter p in isotoPe, n in isotoNe.

### 13.2 Mass-energy

**Definition.** **Mass-energy equivalence**: E = mc².

**Key facts**
1. Mass defect Δm = [Zm_p + (A−Z)m_n] − M_nucleus.
2. Energy released = Δm × 931.5 MeV.
3. Mass is not separately conserved, but total mass-energy is.
4. Rest energy of an electron ≈ 0.511 MeV.

**Worked example.** Δm = 0.0304 u (He-4): E = 0.0304×931.5 = 28.3 MeV.

**Common errors.** Using Δm in kg and forgetting c².

### 13.3 Binding energy

**Definition.** **Binding energy** is the energy needed to separate a nucleus into its nucleons: BE = Δm c².

**Key facts**
1. BE per nucleon rises steeply to about 8.75 MeV at A ≈ 56 (Fe) then drops slowly to ≈7.6 MeV for heavy nuclei.
2. Maximum stability near iron.
3. He-4, C-12, O-16 show peaks (saturation).
4. Light nuclei fuse, heavy nuclei fission: both move to higher BE/nucleon and release energy.

**Worked example.** BE of He-4: 28.3 MeV, giving 7.07 MeV per nucleon.

**Common errors.** Taking BE per nucleon to rise forever; reading the curve backwards.

### 13.4 Fission and fusion

**Definition.** **Nuclear fission** is the splitting of a heavy nucleus into two lighter ones, e.g. U-235 + n → Ba-141 + Kr-92 + 3n + ~200 MeV. **Fusion** is the combining of light nuclei into heavier ones, e.g. ²H + ²H → ³He + n + 3.27 MeV.

**Key facts**
1. Fission: chain reaction; moderator (heavy water, graphite) slows neutrons; control rods (cadmium, boron) absorb them.
2. Controlled in reactors; uncontrolled in atomic bombs.
3. Fusion needs ~10⁷–10⁸ K to overcome Coulomb repulsion (thermonuclear); source of stellar energy (p-p cycle).
4. Energy per unit mass is greater for fusion than fission.
5. Reproduction factor k: k=1 critical.

**Worked example.** 1 kg U-235 fission: ~200 MeV per atom × 2.56×10²⁴ atoms ≈ 8.2×10¹³ J.

**Common errors.** Mixing up moderator with control rod; saying fusion occurs at room temperature.

> **🧠 Mnemonic — Fission vs fusion**
> **"Fission = Fragment, Fusion = Fuse"**
> Fission — heavy splits into pieces
> Fusion — light joins together
> *Why it sticks:* the words themselves hint at the process.

### 13.5 Size of the nucleus

**Definition.** The nuclear radius follows R = R₀ A^(1/3), with R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m).

**Key facts**
1. Volume ∝ A, so nuclear density is nearly constant, ≈ 2.3×10¹⁷ kg/m³, independent of A.
2. Nucleus radius ≈ 10⁻¹⁵ to 10⁻¹⁴ m versus atom ≈ 10⁻¹⁰ m.
3. Rutherford scattering gives an upper limit; closest approach r₀ = 2kZe²/K.

**Worked example.** For ²⁷Al: R = 1.2 × 27^(1/3) = 1.2 × 3 = 3.6 fm.

**Common errors.** Taking R ∝ A instead of A^(1/3); thinking denser nuclei have heavier-element density differences.


---

## Unit 14 — Semiconductor Electronics

### 14.1 Energy bands

**Definition.** In solids atomic levels broaden into **energy bands**: the valence band (filled) and conduction band (empty or partly full), separated by an energy gap E_g.

**Key facts**
1. Conductor: bands overlap or partially filled; E_g = 0.
2. Semiconductor: E_g < 3 eV (Si 1.1 eV, Ge 0.67 eV).
3. Insulator: E_g > 3 eV.
4. Intrinsic: n_e = n_h; resistance falls with T.
5. **Extrinsic**: n-type (donor group V: P, As, Sb; electrons majority); p-type (acceptor group III: B, Al, In; holes majority).
6. Mass action: n_e n_h = n_i².

**Worked example.** Si doped with 10¹⁶ cm⁻³ donors and n_i = 1.5×10¹⁰: n_e ≈ 10¹⁶, n_h = (2.25×10²⁰)/10¹⁶ = 2.25×10⁴ cm⁻³.

**Common errors.** Calling n-type negatively charged (they are neutral); confusing donor and acceptor groups.

> **🧠 Mnemonic — Doping**
> **"N is for Negative carriers (donor V), P is for Positive holes (acceptor III)"**
> n-type — pentavalent (5) impurity
> p-type — trivalent (3) impurity
> *Why it sticks:* "Penta" and "Tri" match the group numbers; Five = extra electron.

### 14.2 p-n junction diode

**Definition.** A **p-n junction** is formed by joining p-type and n-type crystals; diffusion creates a **depletion region** and a **barrier potential** (Si ≈ 0.7 V, Ge ≈ 0.3 V).

**Key facts**
1. Forward bias: p to +ve; barrier decreases; current in mA above knee voltage.
2. Reverse bias: barrier increases; tiny leakage current (μA) from minority carriers.
3. One-way conduction makes it a rectifier.
4. Zener diode: heavily doped; reverse breakdown used for voltage regulation.
5. Other diodes: LED (forward, emits light), photodiode (reverse, detects light), solar cell.

**Worked example.** Si diode with 5 V source and 1 kΩ series resistor in forward bias: I = (5 − 0.7)/1000 = 4.3 mA.

**Common errors.** Thinking no current flows at all in reverse bias; reversed bias polarity.

### 14.3 Rectifiers

**Definition.** A **rectifier** converts AC into DC using the unidirectional conduction of a diode.

**Key facts**
1. Half-wave: one diode; output frequency = input f; ripple frequency f.
2. Full-wave: two diodes with centre-tapped transformer (or four in a bridge); output frequency = 2f.
3. A filter (capacitor) smooths the output.
4. Zener diode regulation holds the voltage constant.
5. Ripple factor: half-wave ≈ 1.21, full-wave ≈ 0.48.

**Worked example.** 50 Hz input: half-wave ripple frequency 50 Hz; full-wave 100 Hz.

**Common errors.** Assuming full-wave output has the same frequency as input.

> **🧠 Mnemonic — Rectifier frequency**
> **"Half keeps, Full doubles"**
> Half-wave — f stays f
> Full-wave — f becomes 2f
> *Why it sticks:* a full wave uses both halves, so two peaks per cycle.

### 14.4 Junction characteristics

**Definition.** The **V–I characteristic** of a junction diode is the graph of current against applied voltage.

**Key facts**
1. Forward: negligible current until the **knee (threshold) voltage**, then rapid rise; dynamic resistance r = ΔV/ΔI.
2. Reverse: small constant saturation current until breakdown.
3. Biasing connections: forward = p to +, n to −; reverse the opposite.
4. The curve is non-linear: a diode is a non-ohmic device.
5. Experiment (practical): vary V with a potentiometer and plot readings in both biases.

**Worked example.** From forward readings ΔV = 0.1 V, ΔI = 10 mA: r = 10 Ω.

**Common errors.** Drawing the forward curve through the origin as a line; confusing the knee with breakdown voltage.

> ⚠️ Unverified — logic gates and transistors are not named in the HP syllabus table, so they are not covered here.

### 14.5 Special-purpose diodes — LED, photodiode, solar cell and Zener diode

**Definition.** Optoelectronic junctions: **LED** (emits light under forward bias), **photodiode** (reverse-biased, detects light), **solar cell** (unbiased, converts light to emf); the **Zener diode** is heavily doped and works in reverse breakdown as a voltage regulator.

**Key facts**
1. LED: forward bias; recombination releases photons; hν ≈ band gap; made of GaAs, GaP; no filament.
2. Photodiode: reverse bias; photons create electron-hole pairs, reverse current rises with intensity.
3. Solar cell: no external bias; large depletion region; I–V in fourth quadrant.
4. Zener: V_Z constant in breakdown; with series resistor R_s keeps load voltage fixed despite input changes.

**Worked example.** Zener 5 V, input 9 V, R_s = 200 Ω: current through R_s = (9 − 5)/200 = 20 mA.

**Common errors.** Operating a Zener in forward bias as a regulator; forward-biasing a photodiode for detection.

> **🧠 Mnemonic — Diode bias modes**
> **LED Forward, Photo Reverse, Solar None**
> LED — forward bias, emits light
> Photodiode — reverse bias, detects light
> Solar cell — no bias, generates emf
> Zener — reverse breakdown, regulates
> *Why it sticks:* Think F-R-N: Forward, Reverse, None.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Coulomb's law | Q-Q over R-squared | product of charges over square of distance |
| 2 | Field line properties | BEN-C-NO | Begin/End, Never cross, Closed-no, Conductor perpendicular |
| 3 | Dipole field ratio | Axis Twice, Equator Once | 2kp/r³ vs kp/r³ |
| 4 | Gauss symmetric fields | Line-Sheet-Shell | λ/2πε₀r; σ/2ε₀; 0 inside shell |
| 5 | Capacitor combination | Opposite of resistors | parallel adds; series reciprocal |
| 6 | Resistor colour code | B B ROY of Great Britain… | Black Brown Red Orange Yellow Green Blue Violet Grey White |
| 7 | Kirchhoff's laws | J-C, L-V | Junction-Current, Loop-Voltage |
| 8 | Fleming's left-hand | FBI | Force, B field, I current |
| 9 | Galvanometer conversion | Shunt Shorter, Series Stronger | ammeter low shunt; voltmeter high series |
| 10 | Earth's magnetism elements | D-D-H | Declination, Dip, Horizontal |
| 11 | Magnetic materials | Dia Drives away, Para Pulls, Ferro Fastens | repelled, weakly attracted, strongly attracted |
| 12 | Inductance | L is Loneliness, M is Mutual | self vs mutual |
| 13 | Phase in L and C | CIVIL | C: I leads V; L: V leads I |
| 14 | Transformer losses | CHEF | Copper, Hysteresis, Eddy, Flux leakage |
| 15 | EM spectrum | Raging Martians Invaded Venus Using X-ray Guns | Radio, Microwave, IR, Visible, UV, X-ray, Gamma |
| 16 | Sign convention | Right and Up are + | Cartesian convention |
| 17 | Spectrum colours | VIBGYOR | Violet to Red |
| 18 | Microscope vs telescope | Telescope: big objective | f₀ large vs small |
| 19 | Interference | Whole is Bright, Half is Dark | nλ bright; (n+½)λ dark |
| 20 | Photoelectric features | TIFI | Threshold, Instant, Frequency→KE, Intensity→current |
| 21 | Bohr scaling | r n², E 1/n², v 1/n | radius, energy, speed vs n |
| 22 | Hydrogen series | Lyman UV, Balmer Visible, Paschen IR | n_f = 1, 2, 3 |
| 23 | Isotope/isobar/isotone | p in isotoPe, n in isotoNe | same Z / A / N |
| 24 | Fission vs fusion | Fission = Fragment, Fusion = Fuse | split vs join |
| 25 | Doping | Penta-N, Tri-P | group V gives n-type; group III gives p-type |
| 26 | Rectifier frequency | Half keeps, Full doubles | f vs 2f |
| 27 | Resistance vs temperature | Metals Mount, Semis Slide | metals R rises with T; semiconductors R falls |
| 28 | Diode bias modes | LED Forward, Photo Reverse, Solar None | LED forward bias; photodiode reverse; solar no bias; Zener breakdown |

---

## Sources
- NCERT *Physics Part I* and *Part II*, Class XII (rationalised edition), as adopted by HPBOSE.
- Parent syllabus: `../HP_Class-12_Science-PCB.md` §3.2 (PCB §3.2 identical).
- Standard constants as used in NCERT Physics Class XII.
