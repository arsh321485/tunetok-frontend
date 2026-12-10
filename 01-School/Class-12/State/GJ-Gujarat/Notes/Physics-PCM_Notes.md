---
notes_for: school|GJ|Class-12|Science-PCM
board: GSEB
level: Class 12 (Senior Secondary / Board)
subject: Physics
textbook: Physics Part 1 and Part 2, GSSTB (NCERT-derived)
session: 2026-27
units_covered: 9
mnemonic_count: 21
last_written: 2026-10-16
---

# GSEB Class 12 Science (PCM) — Physics: Complete Study Notes

*Based on the syllabus in `../GJ_Class-12_Science-PCM.md` §3.1 · Textbook: **Physics Part 1 and Part 2**, GSSTB (NCERT-derived)*

## How to use these notes

Each syllabus unit is a `##` heading; each sub-topic listed in the syllabus table is a `###` heading in the same order, tagged with its chapter. Blocks: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonics are marked 🧠 and collected in the Master List at the end. Constants used: e = 1.6×10⁻¹⁹ C, ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻², 1/4πε₀ = 9×10⁹ N m² C⁻², c = 3×10⁸ m/s, h = 6.63×10⁻³⁴ J s, μ₀ = 4π×10⁻⁷ T m A⁻¹.

> ⚠️ Unverified — the syllabus file notes that GSEB mark weightage figures are inconsistent; these notes follow the full NCERT-derived chapter content, not mark allocations.

---

## Unit I — Electrostatics

### 1.1 Charge and its conservation and quantisation *(Electric Charges and Fields)*

**Definition.** **Electric charge** is the intrinsic property of matter that produces and experiences electrostatic force. Two kinds: positive and negative (like repel, unlike attract).

**Key facts**
1. **Conservation:** the total charge of an isolated system is constant.
2. **Quantisation:** q = ne, n an integer, e = 1.6×10⁻¹⁹ C.
3. Charge is additive (scalar) and invariant with speed.
4. Quarks carry ±e/3, ±2e/3 but are never free.

**Rules.** Charging by friction, conduction, induction. SI unit coulomb (C).

**Worked example.** Number of electrons in 1 C: n = q/e = 1/1.6×10⁻¹⁹ = 6.25×10¹⁸.

**Common errors.** Saying charge is created when rubbing; it is only transferred. Forgetting that a body gains positive charge by losing electrons.

> **🧠 Mnemonic — properties of charge**
> **"ACQ"**
> A — Additive
> C — Conserved
> Q — Quantised
> *Why it sticks:* three letters, three properties — "ACQuire charge only in whole electrons".

### 1.2 Coulomb's law *(Electric Charges and Fields)*

**Definition.** **Coulomb's law**: the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance, along the line joining them.

**Rules.** F = (1/4πε₀) q₁q₂/r² in vacuum; in a medium F = F₀/ε_r (ε_r = K, dielectric constant). Vector form: F₁₂ = k q₁q₂ r̂₂₁ / r². Force is mutual (Newton's third law).

**Worked example.** Two 2 μC charges, 3 cm apart in air: F = 9×10⁹ × (2×10⁻⁶)² / (0.03)² = 9×10⁹ × 4×10⁻¹² / 9×10⁻⁴ = **40 N** (repulsive).

**Common errors.** Using cm instead of m; forgetting that the sign gives direction only.

### 1.3 Superposition *(Electric Charges and Fields)*

**Definition.** **Principle of superposition:** the net force on a charge is the vector sum of the forces due to each other charge, each acting as if the others were absent.

**Rules.** F_net = F₁ + F₂ + … (vector addition). For continuous distributions, replace sums by integrals with dq = λdl, σdA or ρdV.

**Worked example.** Charges +q at the corners of an equilateral triangle of side a: net force on one = 2F cos30° = √3 kq²/a², directed away from the centroid.

**Common errors.** Adding magnitudes instead of vectors.

### 1.4 Electric field and field lines *(Electric Charges and Fields)*

**Definition.** The **electric field** E at a point is the force per unit positive test charge: E = F/q₀ (N/C = V/m). **Field lines** are curves whose tangent gives the field direction.

**Key facts**
1. Point charge: E = kq/r².
2. Lines start on +ve, end on −ve charges; never cross; never form closed loops in electrostatics.
3. Density of lines ∝ field strength; lines are normal to a conductor surface.

**Worked example.** E at 0.3 m from 3 nC: E = 9×10⁹ × 3×10⁻⁹ / 0.09 = **300 N/C**.

**Common errors.** Believing a field line is the path of a charged particle (only true for straight lines and starting from rest).

> **🧠 Mnemonic — field line properties**
> **"SNC-NC"**: Start on +, eNd on −, Never Cross, Normal to conductor, Closed loops absent.
> *Why it sticks:* five rules in one clipped word.

### 1.5 Electric dipole and dipole field *(Electric Charges and Fields)*

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by 2a. **Dipole moment** p = q × 2a, directed from −q to +q (unit C m).

**Rules**
- Axial point (distance r): E = 2kp/r³ (along p) for r ≫ a.
- Equatorial point: E = kp/r³ (opposite to p).
- Axial field = 2 × equatorial field.

**Worked example.** p = 4×10⁻⁹ C m, r = 0.2 m axial: E = 2×9×10⁹×4×10⁻⁹/(0.008) = **9000 N/C**.

**Common errors.** Mixing directions: axial is along p, equatorial opposite to p.

> **🧠 Mnemonic — axial vs equatorial**
> **"Axial Along, Equatorial Easy-half"**
> Axial: along p, 2kp/r³. Equatorial: opposite p, kp/r³ (half).
> *Why it sticks:* Axial = "A" = Along = double.

### 1.6 Torque on a dipole *(Electric Charges and Fields)*

**Definition.** In a uniform field a dipole experiences zero net force but a **torque** τ = p × E.

**Rules.** τ = pE sinθ; maximum at θ = 90°; zero at θ = 0° (stable) and 180° (unstable equilibrium). In a non-uniform field there is also a net force.

**Worked example.** p = 2×10⁻⁸ C m, E = 10⁵ N/C, θ = 30°: τ = 2×10⁻⁸×10⁵×0.5 = **10⁻³ N m**.

**Common errors.** Saying stable equilibrium is at 180°.

### 1.7 Electric flux *(Electric Charges and Fields)*

**Definition.** **Electric flux** through a surface is Φ = ∮E·dA = EA cosθ, where θ is the angle between E and the area vector (unit N m² C⁻¹).

**Rules.** Flux is a scalar; zero if E is parallel to the surface; sign positive for outward lines.

**Worked example.** E = 500 N/C normal to a 0.2 m² plate: Φ = 100 N m²/C. Tilt by 60° to the normal: Φ = 100 cos60° = 50.

**Common errors.** Taking θ between E and the surface instead of its normal.

### 1.8 Gauss's theorem and applications — infinitely long straight wire, infinite plane sheet, thin spherical shell *(Electric Charges and Fields)*

**Definition.** **Gauss's theorem:** the net flux through any closed surface = q_enclosed/ε₀.

**Rules (results)**
- Infinite wire (linear density λ): E = λ/(2πε₀r), radial.
- Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance.
- Thin spherical shell (radius R): outside E = kq/r²; on surface E = σ/ε₀; inside E = 0.
- Two parallel opposite sheets: E = σ/ε₀ between, 0 outside.

**Worked example.** σ = 8.85×10⁻⁸ C/m² sheet: E = σ/2ε₀ = 8.85×10⁻⁸/(2×8.85×10⁻¹²) = **5×10³ N/C**.

**Common errors.** Using the Gaussian surface of the wrong symmetry (cylinder for wire, pillbox for sheet, sphere for shell); counting charge outside as enclosed.

> **🧠 Mnemonic — Gauss results**
> **"Wire Wants r, Sheet Stays, Shell Squares"**
> Wire: E ∝ 1/r; Sheet: E constant; Shell: E ∝ 1/r² outside, zero inside.
> *Why it sticks:* the 1, 0, 2 powers of r line up with the words.

### 1.9 Electric potential and potential difference *(Electrostatic Potential and Capacitance)*

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point; V = W/q (volt = J/C). **Potential difference** V_B − V_A = work per unit charge from A to B.

**Rules.** E = −dV/dr; the field points from high to low potential. W = q(V_B − V_A).

**Worked example.** Work to move 2 μC through 100 V: W = 2×10⁻⁶×100 = **2×10⁻⁴ J**.

**Common errors.** Confusing potential (scalar) with field (vector); zero field does not mean zero potential.

### 1.10 Potential due to a point charge, a dipole and a system of charges *(Electrostatic Potential and Capacitance)*

**Rules**
- Point charge: V = kq/r (sign included).
- Dipole: V = kp cosθ / r²; zero on the equatorial line (θ = 90°), axial V = kp/r².
- System: V = Σ kq_i/r_i (algebraic sum).

**Worked example.** +4 nC and −2 nC, each 0.1 m from point P: V = 9×10⁹(4−2)×10⁻⁹/0.1 = **180 V**.

**Common errors.** Adding potentials as vectors; dropping the sign of q.

### 1.11 Equipotential surfaces *(Electrostatic Potential and Capacitance)*

**Definition.** An **equipotential surface** has the same potential at every point.

**Key facts**
1. E is perpendicular to it at every point.
2. No work is done moving a charge along it.
3. Point charge → concentric spheres; uniform field → parallel planes.
4. Two such surfaces never intersect; surfaces are closer where the field is stronger.

**Common errors.** Thinking field is zero on an equipotential; it is not, it is merely normal to it.

### 1.12 Potential energy of a system of charges and of a dipole in a field *(Electrostatic Potential and Capacitance)*

**Rules**
- Two charges: U = kq₁q₂/r.
- Three charges: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₁q₃/r₁₃).
- Dipole in field: U = −pE cosθ; work to rotate from θ₁ to θ₂ = pE(cosθ₁ − cosθ₂).

**Worked example.** Rotate a dipole from 0° to 90°: W = pE(1 − 0) = pE.

**Common errors.** Forgetting the negative sign; counting pairs twice.

### 1.13 Conductors and insulators *(Electrostatic Potential and Capacitance)*

**Key facts**
1. Inside a conductor in electrostatics E = 0; the surface is equipotential.
2. Excess charge resides on the outer surface; E just outside = σ/ε₀, normal to surface.
3. **Electrostatic shielding:** the cavity of a conductor is free of external field.
4. Insulators have no free charges; they polarise.

**Common errors.** Saying charge sits inside a solid conductor.

### 1.14 Dielectrics and polarisation *(Electrostatic Potential and Capacitance)*

**Definition.** A **dielectric** is an insulator that develops induced dipole moment in an electric field; **polarisation** P is dipole moment per unit volume.

**Key facts**
1. Polar dielectrics (H₂O, HCl) have permanent dipoles; non-polar (N₂, CH₄) get induced dipoles.
2. The induced field opposes the applied field: E = E₀/K.
3. Dielectric constant K = ε/ε₀ = C/C₀ > 1.

**Worked example.** E₀ = 6000 N/C, K = 6 → E = **1000 N/C**.

### 1.15 Capacitors and capacitance *(Electrostatic Potential and Capacitance)*

**Definition.** **Capacitance** C = Q/V; a **capacitor** is two conductors separated by an insulator that stores charge and energy. Unit farad (F = C/V).

**Rules.** Isolated sphere: C = 4πε₀R. Depends on geometry and medium, not on Q or V.

**Worked example.** 5 μF at 20 V: Q = 5×10⁻⁶×20 = **10⁻⁴ C**.

### 1.16 Parallel-plate capacitor with and without a dielectric *(Electrostatic Potential and Capacitance)*

**Rules**
- Air: C₀ = ε₀A/d.
- Full dielectric: C = Kε₀A/d.
- Slab of thickness t: C = ε₀A / [d − t(1 − 1/K)].
- Conducting slab: K → ∞, C = ε₀A/(d − t).

**Worked example.** A = 0.01 m², d = 1 mm: C₀ = 8.85×10⁻¹²×0.01/10⁻³ = **88.5 pF**; with K = 5: 442.5 pF.

**Common errors.** Using total d in the slab formula; mixing mm and m.

### 1.17 Capacitors in series and parallel *(Electrostatic Potential and Capacitance)*

**Rules**
- Series: 1/C = 1/C₁ + 1/C₂ + …; same charge, voltages divide.
- Parallel: C = C₁ + C₂ + …; same voltage, charges divide.

**Worked example.** 2 μF and 3 μF in series: C = 6/5 = **1.2 μF**; in parallel: 5 μF.

**Common errors.** Applying resistor rules directly (series/parallel formulae are swapped).

> **🧠 Mnemonic — capacitors vs resistors**
> **"Capacitors are Contrary"**
> C adds in parallel; R adds in series.
> *Why it sticks:* the two components are opposites.

### 1.18 Energy stored in a capacitor *(Electrostatic Potential and Capacitance)*

**Rules.** U = ½CV² = ½QV = Q²/2C. Energy density u = ½ε₀E². Connecting two capacitors loses energy as heat: common V = (C₁V₁+C₂V₂)/(C₁+C₂).

**Worked example.** 10 μF at 100 V: U = ½×10⁻⁵×10⁴ = **0.05 J**.

**Common errors.** Using U = QV (missing ½).

---

## Unit II — Current Electricity

### 2.1 Electric current *(Current Electricity)*

**Definition.** **Electric current** is the rate of flow of charge: I = dq/dt (ampere = C/s). Conventional direction is that of positive charge.

**Rules.** I = nAv_d e. Current is a scalar.

**Worked example.** 3×10²⁰ electrons pass in 20 s: I = 3×10²⁰×1.6×10⁻¹⁹/20 = **2.4 A**.

### 2.2 Drift velocity and mobility *(Current Electricity)*

**Definition.** **Drift velocity** v_d is the average velocity of electrons in the direction opposite to E; **mobility** μ = v_d/E (m²V⁻¹s⁻¹).

**Rules.** v_d = −eEτ/m (τ = relaxation time); I = neAv_d. Typically v_d ~ 10⁻⁴ m/s.

**Worked example.** E = 0.1 V/m, μ = 4×10⁻³: v_d = **4×10⁻⁴ m/s**.

**Common errors.** Thinking drift velocity is the speed of signal; signal propagates near c.

### 2.3 Ohm's law *(Current Electricity)*

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is proportional to the potential difference: V = IR.

**Rules.** R = ρl/A = m l/(ne²τA). Unit ohm (Ω).

**Worked example.** 12 V across 4 Ω: I = **3 A**.

### 2.4 V–I characteristics (linear and non-linear) *(Current Electricity)*

**Key facts**
1. Ohmic: straight line through origin (metals at constant T).
2. Non-ohmic: curved — diode, thermistor, filament lamp, electrolytes.
3. Slope of V–I = R (static); dV/dI = dynamic resistance.

**Common errors.** Calling any V = IR circuit ohmic; the law concerns constant R.

### 2.5 Resistivity and conductivity *(Current Electricity)*

**Definition.** **Resistivity** ρ = RA/l (Ω m) is a material property; **conductivity** σ = 1/ρ (S/m).

**Rules.** ρ = m/(ne²τ). Wire stretched to n times length: R → n²R (volume constant).

**Worked example.** Wire of R stretched to double length: new R = **4R**.

### 2.6 Temperature dependence of resistance *(Current Electricity)*

**Rules.** R_T = R₀(1 + α ΔT). Metals: α positive; semiconductors and insulators: negative; nichrome, manganin, constantan: very small α (used in standard resistors).

**Common errors.** Saying semiconductor resistance rises with temperature.

### 2.7 Electrical energy and power *(Current Electricity)*

**Rules.** P = VI = I²R = V²/R; E = Pt; 1 kWh = 3.6×10⁶ J.

**Worked example.** 100 W bulb, 10 h: 1 kWh = 1 unit.

**Common errors.** For a bulb at fixed V use V²/R; for resistors in series use I²R.

### 2.8 Series and parallel combinations *(Current Electricity)*

**Rules.** Series R = ΣR_i (same I); parallel 1/R = Σ1/R_i (same V). Two in parallel: R = R₁R₂/(R₁+R₂).

**Worked example.** 6 Ω ∥ 3 Ω = 18/9 = **2 Ω**.

### 2.9 Internal resistance and EMF of a cell *(Current Electricity)*

**Definition.** **EMF** ε is the terminal voltage when no current is drawn; **internal resistance** r is the cell's own resistance.

**Rules.** I = ε/(R + r); V = ε − Ir; r = R(ε/V − 1).

**Worked example.** ε = 2 V, r = 0.5 Ω, R = 4.5 Ω: I = 0.4 A; V = 2 − 0.2 = **1.8 V**.

**Common errors.** Equating terminal voltage with EMF while current flows.

### 2.10 Cells in series and parallel *(Current Electricity)*

**Rules.** Series (n cells): ε_eq = nε, r_eq = nr. Parallel (n cells): ε_eq = ε, r_eq = r/n. Mixed grouping: maximum current when external R = internal r_eq.

**Common errors.** Reversing a cell in a series chain without subtracting its EMF.

### 2.11 Kirchhoff's rules *(Current Electricity)*

**Definition.** **Junction rule (KCL):** ΣI_in = ΣI_out (charge conservation). **Loop rule (KVL):** ΣΔV around a closed loop = 0 (energy conservation).

**Rules.** Sign convention: crossing a resistor along the current gives −IR; crossing a cell from − to + gives +ε.

**Worked example.** Single loop: 10 V cell, 2 Ω and 3 Ω in series: 10 − 2I − 3I = 0, I = **2 A**.

**Common errors.** Inconsistent sign conventions across loops.

> **🧠 Mnemonic — Kirchhoff's laws**
> **"J-Charge, L-Energy"**
> Junction law conserves Charge; Loop law conserves Energy.
> *Why it sticks:* J↔C, L↔E pairs.

### 2.12 Wheatstone bridge *(Current Electricity)*

**Definition.** A four-resistor bridge P, Q, R, S with a galvanometer; **balanced** when no current flows in the galvanometer.

**Rules.** Balance condition: P/Q = R/S.

**Worked example.** P = 10, Q = 20, R = 15 → S = RQ/P = **30 Ω**.

### 2.13 Metre bridge *(Current Electricity)*

**Definition.** A practical Wheatstone bridge with a 100 cm uniform wire.

**Rules.** At balance length l from the end next to R: X = R(100 − l)/l.

**Worked example.** R = 10 Ω, l = 40 cm: X = 10×60/40 = **15 Ω**.

**Common errors.** Mixing which side l is measured from; best accuracy near l = 50 cm.

### 2.14 Potentiometer — comparison of EMFs and measurement of internal resistance *(Current Electricity)*

**Definition.** A **potentiometer** is a long uniform wire carrying a steady current; potential drop ∝ length. It measures EMF without drawing current.

**Rules.** ε₁/ε₂ = l₁/l₂. Internal resistance: r = R(l₁ − l₂)/l₂ (l₁ open circuit, l₂ with shunt R).

**Worked example.** l₁ = 60 cm, l₂ = 50 cm, R = 5 Ω: r = 5×10/50 = **1 Ω**.

**Common errors.** Saying potentiometer is less sensitive than a voltmeter; it is ideal (infinite resistance at balance).

> **🧠 Mnemonic — potentiometer advantage**
> **"Null = No draw"** — at balance the cell supplies zero current, so it measures true EMF.

---

## Unit III — Magnetic Effects of Current and Magnetism

### 3.1 Concept of the magnetic field *(Moving Charges and Magnetism)*

**Definition.** A **magnetic field** B is the region where a moving charge or magnet experiences force; unit tesla (T = N A⁻¹ m⁻¹); 1 T = 10⁴ gauss.

**Rules.** Lorentz force: F = q(v × B). Force is perpendicular to both v and B; does no work.

**Common errors.** Saying magnetic force changes the speed; it changes only direction.

### 3.2 Oersted's experiment *(Moving Charges and Magnetism)*

**Key facts.** A current-carrying wire deflects a nearby compass needle: currents produce magnetic fields. Direction by the right-hand thumb rule: thumb along current, fingers curl along B. Reversing current reverses the deflection.

### 3.3 Biot–Savart law and application to a circular current loop *(Moving Charges and Magnetism)*

**Definition.** **Biot–Savart law:** dB = (μ₀/4π) I dl sinθ / r².

**Rules**
- Centre of a circular loop of N turns: B = μ₀NI/(2R).
- On the axis at distance x: B = μ₀NIR²/[2(R² + x²)^{3/2}].
- Semicircular arc at centre: B = μ₀I/(4R).

**Worked example.** N = 100, I = 2 A, R = 0.1 m: B = 4π×10⁻⁷×100×2/0.2 = **1.26×10⁻³ T**.

**Common errors.** Applying the loop formula to an arc without the angle fraction.

### 3.4 Ampere's circuital law and applications — infinite straight wire and solenoid *(Moving Charges and Magnetism)*

**Definition.** **Ampere's law:** ∮B·dl = μ₀I_enclosed.

**Rules.** Straight wire: B = μ₀I/(2πr). Long solenoid: B = μ₀nI inside (n turns per metre), ≈ 0 outside. Toroid: B = μ₀NI/(2πr).

**Worked example.** n = 1000/m, I = 2 A: B = 4π×10⁻⁷×1000×2 = **2.5×10⁻³ T**.

**Common errors.** Using total turns N for n; B at the end of a solenoid is half the central value.

### 3.5 Force on a moving charge in uniform magnetic and electric fields *(Moving Charges and Magnetism)*

**Rules.** F = qE + q(v × B). In B alone: circular path of radius r = mv/(qB) = √(2mK)/(qB); period T = 2πm/(qB) (independent of v); frequency f = qB/2πm. If v makes angle θ with B: helical path, pitch = v cosθ·T.

**Worked example.** Proton, v = 10⁶ m/s, B = 0.1 T: r = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹×0.1) = **0.104 m**.

**Common errors.** Using the right-hand rule for negative charges without reversing.

### 3.6 Cyclotron *(Moving Charges and Magnetism)*

**Definition.** A **cyclotron** accelerates charged particles using a perpendicular B and an oscillating E across the gap between two D-shaped dees.

**Rules.** Cyclotron frequency f = qB/2πm (independent of speed and radius); max KE = q²B²R²/2m. Oscillator frequency must equal f. Not suitable for electrons (relativistic mass increase).

**Worked example.** B = 1.5 T, proton f = 1.6×10⁻¹⁹×1.5/(2π×1.67×10⁻²⁷) ≈ **22.9 MHz**.

### 3.7 Force on a current-carrying conductor *(Moving Charges and Magnetism)*

**Rules.** F = I (l × B); F = BIl sinθ; zero when the wire is parallel to B. Direction by Fleming's left-hand rule.

**Worked example.** l = 0.5 m, I = 4 A, B = 0.2 T, 90°: F = **0.4 N**.

> **🧠 Mnemonic — Fleming's left-hand rule**
> **FBI-T**
> F — First finger = Field (B)
> B — (field symbol B)
> I — Current
> T — Thumb = Thrust (force)
> *Why it sticks:* the standard trio is Thumb-Thrust, First-Field, seCond-Current, left hand for motors.

### 3.8 Force between two parallel currents and the definition of the ampere *(Moving Charges and Magnetism)*

**Rules.** Force per unit length: F/l = μ₀I₁I₂/(2πd). Parallel currents attract; antiparallel repel.

**Definition.** **One ampere** is the current which, flowing in two infinitely long parallel straight conductors 1 m apart in vacuum, produces a force of 2×10⁻⁷ N per metre of length.

**Worked example.** 10 A each, 5 cm apart: F/l = 2×10⁻⁷×100/0.05 = **4×10⁻⁴ N/m**.

**Common errors.** Reversing attract/repel; it is opposite to charges.

### 3.9 Torque on a current loop *(Moving Charges and Magnetism)*

**Rules.** τ = NIAB sinθ = m × B, where magnetic moment m = NIA. θ is the angle between the area normal and B. Maximum torque when plane is parallel to B.

**Worked example.** N = 50, I = 2 A, A = 0.01 m², B = 0.2 T, plane parallel to B: τ = 50×2×0.01×0.2 = **0.2 N m**.

**Common errors.** Taking θ as angle with the plane.

### 3.10 Moving coil galvanometer — sensitivity, conversion to ammeter and voltmeter *(Moving Charges and Magnetism)*

**Definition.** A **moving coil galvanometer** detects small currents; deflection φ = NBA·I/k (radial field, k = torsion constant).

**Rules**
- Current sensitivity: φ/I = NBA/k. Voltage sensitivity: φ/V = NBA/(kR).
- **Ammeter:** shunt S = I_gG/(I − I_g) in parallel; low net resistance.
- **Voltmeter:** series R = V/I_g − G; high resistance.

**Worked example.** G = 50 Ω, I_g = 5 mA → ammeter of 1 A: S = 0.005×50/0.995 = **0.251 Ω**.

**Common errors.** Increasing N alone does not always raise voltage sensitivity (R also rises).

> **🧠 Mnemonic — shunt vs series**
> **"Ammeter Shunted, Voltmeter Series"**: A–S (parallel shunt), V–S (series resistance).
> *Why it sticks:* the ammeter is the "short" device; the voltmeter is a high-resistance barrier.

### 3.11 Current loop as a magnetic dipole; magnetic dipole moment *(Magnetism and Matter)*

**Definition.** A current loop behaves as a magnetic dipole with moment m = NIA (A m²), direction by the right-hand rule. For an electron orbit: m = −(e/2m_e)L.

**Worked example.** Bohr magneton μ_B = eħ/(2m_e) ≈ 9.27×10⁻²⁴ A m².

### 3.12 Bar magnet as an equivalent solenoid *(Magnetism and Matter)*

**Rules.** Axial field: B = μ₀·2m/(4πr³); equatorial: B = μ₀m/(4πr³) — same forms as the electric dipole with p→m, 1/4πε₀→μ₀/4π. Torque τ = mB sinθ; U = −mB cosθ.

**Common errors.** Cutting a magnet never isolates a pole; you get two smaller magnets.

### 3.13 Magnetic field lines *(Magnetism and Matter)*

**Key facts.** Lines form continuous closed loops (no monopoles); ∮B·dA = 0 (Gauss's law for magnetism); they leave N and enter S outside the magnet, go S→N inside; never cross; denser where B is strong.

### 3.14 Magnetic field of the earth and its elements *(Magnetism and Matter)*

**Definition.** The **elements** are: **declination** (angle between geographic and magnetic meridians), **dip/inclination** (angle of total field with horizontal), and **horizontal component** B_H.

**Rules.** B_H = B cos δ; B_V = B sin δ; tan δ = B_V/B_H. At the magnetic equator δ = 0; at the poles δ = 90°.

**Worked example.** B_H = 0.3 G, δ = 60°: B = 0.3/cos60° = **0.6 G**.

> **🧠 Mnemonic — earth's magnetic elements**
> **"D-D-H"**: Declination, Dip, Horizontal component.
> *Why it sticks:* "Double-D Horizontal".

### 3.15 Para-, dia- and ferromagnetic substances with examples *(Magnetism and Matter)*

| Type | χ | μ_r | Example |
|---|---|---|---|
| Diamagnetic | small, negative | <1 | Bi, Cu, water, Au |
| Paramagnetic | small, positive | >1 slightly | Al, Na, Mn, O₂ |
| Ferromagnetic | large, positive | ≫1 | Fe, Co, Ni |

**Key facts.** Dia: weakly repelled, independent of T. Para: weakly attracted, χ ∝ 1/T (Curie law). Ferro: strongly attracted; become paramagnetic above the Curie temperature.

> **🧠 Mnemonic — magnetic classes**
> **"Dia Dodges, Para Pulls a little, Ferro Fights to hold"**
> Dia repelled, para weakly attracted, ferro strongly attracted.
> *Why it sticks:* D = away, P = pulls, F = fixed to the magnet.

### 3.16 Magnetisation, magnetic intensity, susceptibility and permeability *(Magnetism and Matter)*

**Rules.** B = μ₀(H + M); M = χH; μ = μ₀(1 + χ); μ_r = 1 + χ. H in A/m; M = moment per unit volume.

**Worked example.** χ = 599: μ_r = **600**.

### 3.17 Hysteresis *(Magnetism and Matter)*

**Definition.** **Hysteresis** is the lag of B behind H in a ferromagnet; the B–H graph is a closed loop whose area is energy lost per cycle per unit volume.

**Key facts.** **Retentivity** = B at H = 0; **coercivity** = reverse H needed to bring B to 0. Soft iron: low retentivity, low coercivity, small loop (transformers). Steel: high both (permanent magnets).

### 3.18 Electromagnets and permanent magnets *(Magnetism and Matter)*

**Key facts.** Electromagnet core: soft iron (high μ, low retentivity, low coercivity). Permanent magnet: steel, alnico, ticonal (high retentivity and coercivity). Uses: cranes, relays, bells vs compass needles, loudspeakers.

---

## Unit IV — Electromagnetic Induction and Alternating Currents

### 4.1 Faraday's laws *(Electromagnetic Induction)*

**Definition.** **Magnetic flux** Φ = BA cosθ (weber). **Faraday's laws:** (1) a changing flux through a circuit induces an EMF; (2) its magnitude equals the rate of change of flux.

**Rules.** ε = −N dΦ/dt. Induced charge q = NΔΦ/R (independent of time).

**Worked example.** N = 200, flux 0.05 → 0.01 Wb in 0.1 s: ε = 200×0.04/0.1 = **80 V**.

### 4.2 Induced EMF and current *(Electromagnetic Induction)*

**Key facts.** Flux changes by varying B, A or θ. I = ε/R. Induced current is present only while flux changes. Examples: magnet near coil, rotating coil, changing current in a neighbouring coil.

### 4.3 Lenz's law *(Electromagnetic Induction)*

**Definition.** **Lenz's law:** the induced current opposes the change in flux that produced it. It expresses conservation of energy (the minus sign in Faraday's law).

**Worked example.** North pole approaching a loop: face toward the magnet becomes N (repels), so induced current is anticlockwise viewed from the magnet.

**Common errors.** Saying the induced field opposes the applied flux; it opposes the change in flux.

### 4.4 Eddy currents *(Electromagnetic Induction)*

**Definition.** **Eddy currents** are circulating induced currents in a bulk conductor in a changing flux.

**Key facts.** Uses: induction furnace, magnetic braking, electric-power meters, dead-beat galvanometers. Harmful heating in transformer cores is reduced by **laminating** cores.

### 4.5 Self and mutual inductance *(Electromagnetic Induction)*

**Definition.** **Self-inductance** L: ε = −L dI/dt (henry); **mutual inductance** M: ε₂ = −M dI₁/dt.

**Rules.** Solenoid: L = μ₀n²Al. Energy in an inductor U = ½LI². Two coaxial solenoids M = μ₀n₁n₂πr₁²l.

**Worked example.** L = 5 H, current falls 2 A→0 in 0.1 s: ε = 5×20 = **100 V**.

### 4.6 Motional EMF *(Electromagnetic Induction)*

**Rules.** ε = Blv for a rod of length l moving at v ⟂ B. Rotating rod: ε = ½Bωl². Force on rod: F = B²l²v/R.

**Worked example.** B = 0.5 T, l = 0.4 m, v = 5 m/s: ε = **1 V**.

### 4.7 Alternating currents *(Alternating Current)*

**Definition.** **AC** varies sinusoidally: i = I₀ sin ωt, ω = 2πf. India's mains: 50 Hz.

**Key facts.** Mean over a full cycle is zero; over a half cycle, 2I₀/π.

### 4.8 Peak and RMS values *(Alternating Current)*

**Definition.** The **RMS value** of AC is the DC value that produces the same heat in a resistor.

**Rules.** I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2. Mains 220 V is RMS; peak ≈ 311 V.

**Common errors.** Meters read RMS; using peak in power formulas.

### 4.9 Reactance and impedance *(Alternating Current)*

**Rules.** X_L = ωL; X_C = 1/ωC; Z = √(R² + (X_L − X_C)²). Inductor: voltage leads current by 90°; capacitor: current leads voltage by 90°. DC: X_L = 0, X_C = ∞.

**Worked example.** R = 3 Ω, X_L = 8, X_C = 4: Z = √(9 + 16) = **5 Ω**.

> **🧠 Mnemonic — phase relations**
> **"CIVIL"**
> C-I-V: in a Capacitor, I leads V.
> V-I-L: in an inductor (L), V leads I.
> *Why it sticks:* "CIVIL" — Capacitor: I before V; V before I in L.

### 4.10 LC oscillations (qualitative) *(Alternating Current)*

**Key facts.** Charge oscillates between capacitor and inductor, energy shuttling between electric and magnetic forms. ω₀ = 1/√(LC); f = 1/(2π√LC). Total energy constant in the ideal case; real circuits are damped by R.

### 4.11 LCR series circuit, phasor diagram, resonance *(Alternating Current)*

**Rules.** tanφ = (X_L − X_C)/R. **Resonance** at ω₀ = 1/√LC: X_L = X_C, Z = R (minimum), I maximum, φ = 0. **Quality factor** Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).

**Worked example.** L = 1 H, C = 100 μF: ω₀ = 1/√(10⁻⁴) = **100 rad/s**.

**Common errors.** Saying impedance is maximum at resonance (it is minimum in series).

### 4.12 Power in AC circuits and wattless current *(Alternating Current)*

**Rules.** P_avg = V_rms I_rms cosφ; power factor cosφ = R/Z. For pure L or C, cosφ = 0, P = 0; the current is **wattless**.

**Worked example.** V = 220, I = 5 A, cosφ = 0.8: P = **880 W**.

### 4.13 AC generator and transformer *(Alternating Current)*

**Rules.** Generator: ε = NBAω sin ωt. Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal); step-up N_s > N_p.

**Key facts.** Losses: copper loss, eddy-current loss (laminate), hysteresis (soft iron), flux leakage, humming.

**Worked example.** 220 V, 100 turns primary, 1000 secondary: V_s = **2200 V**.

> **🧠 Mnemonic — transformer losses**
> **"CHEF"**: Copper, Hysteresis, Eddy, Flux leakage.
> *Why it sticks:* the "chef" who wastes heat.

---

## Unit V — Electromagnetic Waves

### 5.1 Displacement current *(Electromagnetic Waves)*

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt, the term Maxwell added to Ampere's law so it holds across a capacitor gap.

**Rules.** ∮B·dl = μ₀(I_c + I_d). In a charging capacitor I_d = I_c.

### 5.2 Electromagnetic waves and their characteristics (qualitative) *(Electromagnetic Waves)*

**Key facts**
1. Produced by accelerating charges; E and B oscillate in phase.
2. Speed in vacuum c = 1/√(μ₀ε₀) = 3×10⁸ m/s; E₀/B₀ = c.
3. Carry energy and momentum; need no medium.

### 5.3 Transverse nature *(Electromagnetic Waves)*

**Key facts.** E, B, and propagation direction are mutually perpendicular (E × B along propagation); polarisation demonstrates transverse nature.

### 5.4 Electromagnetic spectrum — radio, microwave, infrared, visible, ultraviolet, X-ray, gamma *(Electromagnetic Waves)*

| Wave | Use |
|---|---|
| Radio | Communication, broadcasting |
| Microwave | Radar, ovens, satellite |
| Infrared | Remote controls, heat, night vision |
| Visible | Vision (400–700 nm) |
| Ultraviolet | Sterilisation, LASIK |
| X-ray | Medical imaging |
| Gamma | Cancer therapy |

Frequency increases and wavelength decreases from radio to gamma.

**Common errors.** Believing visible light is a different kind of wave from radio; all are the same EM wave.

> **🧠 Mnemonic — spectrum order (low to high frequency)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-ray; G — Gamma.
> *Why it sticks:* a short story in order of increasing energy.

---

## Unit VI — Optics

### 6.1 Reflection by spherical mirrors *(Ray Optics and Optical Instruments)*

**Rules.** f = R/2. Sign convention (Cartesian): distances measured from the pole; incident direction positive. Concave mirror: f negative. Convex always forms a virtual, erect, diminished image.

**Key facts.** Concave: real inverted images for u beyond f; virtual erect enlarged when object within f.

### 6.2 Mirror formula *(Ray Optics and Optical Instruments)*

**Rules.** 1/v + 1/u = 1/f; magnification m = −v/u = h′/h.

**Worked example.** Concave f = −10 cm, u = −15 cm: 1/v = −1/10 + 1/15 → v = **−30 cm**, m = −2 (real, inverted, magnified).

**Common errors.** Dropping signs.

### 6.3 Refraction *(Ray Optics and Optical Instruments)*

**Definition.** **Snell's law:** n₁ sin i = n₂ sin r; n = c/v. Real depth/apparent depth = n.

**Worked example.** i = 30° in air→glass n = 1.5: sin r = 0.5/1.5, r = **19.5°**.

### 6.4 Total internal reflection and its applications, optical fibres *(Ray Optics and Optical Instruments)*

**Definition.** **TIR** occurs when light travelling from a denser to a rarer medium is incident at an angle greater than the critical angle C: sin C = n₂/n₁ = 1/n.

**Key facts.** Applications: diamonds' sparkle, prisms in binoculars, mirage, **optical fibres** (core of higher n, cladding lower n; used in endoscopy, communication).

**Worked example.** Glass n = 1.5: C = sin⁻¹(1/1.5) = **41.8°**.

### 6.5 Refraction at spherical surfaces *(Ray Optics and Optical Instruments)*

**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Worked example.** Air→glass n = 1.5, R = +20 cm, u = −100 cm: 1.5/v = −1/100 + 0.5/20 = 0.015 → v = **100 cm**.

### 6.6 Lenses, thin lens formula and lens maker's formula *(Ray Optics and Optical Instruments)*

**Rules.** 1/v − 1/u = 1/f; 1/f = (n − 1)(1/R₁ − 1/R₂) (lens maker's formula, n relative to the surrounding medium).

**Worked example.** n = 1.5, R₁ = 20, R₂ = −20 cm: 1/f = 0.5×(1/20 + 1/20) = 1/20, f = **20 cm**.

**Common errors.** Forgetting the medium: n = n_lens/n_medium.

### 6.7 Magnification *(Ray Optics and Optical Instruments)*

**Rules.** Lens: m = v/u = h′/h. Positive = erect virtual; negative = real inverted. Mirror: m = −v/u.

### 6.8 Power of a lens *(Ray Optics and Optical Instruments)*

**Definition.** **Power** P = 1/f (f in metres), unit dioptre (D). Converging lens +, diverging −.

**Worked example.** f = −50 cm: P = **−2 D**.

### 6.9 Combination of thin lenses in contact *(Ray Optics and Optical Instruments)*

**Rules.** 1/f = 1/f₁ + 1/f₂; P = P₁ + P₂; m = m₁m₂.

**Worked example.** +5 D and −2 D: P = **+3 D**, f = 33.3 cm.

### 6.10 Refraction through a prism *(Ray Optics and Optical Instruments)*

**Rules.** A = r₁ + r₂; δ = i + e − A; at minimum deviation i = e, r₁ = r₂ = A/2; n = sin[(A + δ_m)/2]/sin(A/2). Thin prism: δ = (n − 1)A. Dispersion: violet deviates the most.

**Worked example.** A = 60°, δ_m = 30°: n = sin45°/sin30° = **1.414**.

### 6.11 Optical instruments — microscope and astronomical telescope *(Ray Optics and Optical Instruments)*

**Rules**
- Compound microscope (final image at D = 25 cm): m = (v₀/u₀)(1 + D/f_e) ≈ (L/f_o)(D/f_e).
- Telescope (normal adjustment): m = f_o/f_e, tube length f_o + f_e.
- Reflecting telescope: no chromatic aberration, larger aperture, a mirror objective.

**Worked example.** f_o = 100 cm, f_e = 5 cm: m = **20**; L = 105 cm.

**Common errors.** Confusing microscope with telescope focal-length roles (microscope: short f_o).

> **🧠 Mnemonic — sign convention steps**
> **"New Cartesian: Pole Origin, Incident Positive"**
> Origin at pole; distances along incident light positive; heights above axis positive.
> *Why it sticks:* a three-part checklist before every numerical.

### 6.12 Huygens' principle — wavefront, reflection and refraction of plane waves *(Wave Optics)*

**Definition.** **Huygens' principle:** every point on a wavefront is a source of secondary wavelets; the new wavefront is their forward envelope.

**Key facts.** Plane wavefront from a distant source; spherical from a point source. Reflection law and Snell's law (sin i/sin r = v₁/v₂) follow. In refraction, frequency is unchanged; wavelength and speed change by 1/n.

### 6.13 Young's double-slit experiment, fringe width, coherent sources *(Wave Optics)*

**Definition.** **Coherent sources** have a constant phase difference. Sustained interference needs coherent sources of similar amplitude.

**Rules.** Path difference Δ = d sinθ ≈ yd/D. Bright: Δ = nλ; dark: Δ = (n + ½)λ. Fringe width β = λD/d. I = 4I₀cos²(φ/2); I_max/I_min = (√I₁ + √I₂)²/(√I₁ − √I₂)².

**Worked example.** λ = 600 nm, D = 1 m, d = 0.5 mm: β = 6×10⁻⁷×1/5×10⁻⁴ = **1.2 mm**.

**Common errors.** Taking central maximum as dark; using angular width for linear.

### 6.14 Diffraction at a single slit, width of the central maximum *(Wave Optics)*

**Rules.** Minima: a sinθ = nλ. Angular width of central maximum = 2λ/a; linear width = 2λD/a. Central maximum is twice as wide as other maxima and the brightest.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: width = 2×5×10⁻⁷/2×10⁻⁴ = **5 mm**.

**Common errors.** Mixing conditions for minima (diffraction) and maxima (interference).

### 6.15 Polarisation, plane-polarised light, Brewster's law, Polaroids *(Wave Optics)*

**Definition.** **Polarisation** restricts vibrations to one plane; only transverse waves polarise.

**Rules.** **Malus' law:** I = I₀cos²θ. **Brewster's law:** n = tan i_B; at i_B reflected and refracted rays are ⟂ (i_B + r = 90°), reflected light fully polarised. Unpolarised through a polaroid: I₀/2.

**Worked example.** n = √3: i_B = **60°**.

**Common errors.** Claiming sound waves can be polarised. Uses of polaroids: sunglasses, 3D glasses, glare reduction, LCDs.

> **🧠 Mnemonic — interference vs diffraction conditions**
> **"Bright n, Dark half"** — interference bright: nλ; dark: (n+½)λ. Single-slit minima: nλ.
> *Why it sticks:* the slit dark spot flips the rule: a sinθ = nλ means dark.

---

## Unit VII — Dual Nature of Radiation and Matter

### 7.1 Photoelectric effect *(Dual Nature of Radiation and Matter)*

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it.

**Key facts.** **Work function** φ₀: minimum energy to emit an electron (eV). **Threshold frequency** ν₀ = φ₀/h. **Stopping potential** V₀: KE_max = eV₀. 1 eV = 1.6×10⁻¹⁹ J.

### 7.2 Hertz and Lenard's observations *(Dual Nature of Radiation and Matter)*

**Key facts**
1. Photocurrent ∝ intensity (for ν > ν₀).
2. KE_max depends on frequency, not on intensity.
3. Below ν₀ no emission regardless of intensity.
4. Emission is instantaneous (~10⁻⁹ s).
These contradict the classical wave theory.

> **🧠 Mnemonic — photoelectric laws**
> **"I-I-F-F-T-N"**: Intensity → Current; Frequency → KE; Threshold; Nodelay.
> *Why it sticks:* intensity changes how many, frequency changes how hard.

### 7.3 Einstein's photoelectric equation *(Dual Nature of Radiation and Matter)*

**Rules.** hν = φ₀ + KE_max, i.e. eV₀ = hν − φ₀. V₀ vs ν graph: slope h/e, intercept on ν axis = ν₀.

**Worked example.** λ = 300 nm, φ₀ = 2.3 eV: E = 12400/3000 = 4.13 eV; KE_max = **1.83 eV**; V₀ = 1.83 V.

**Common errors.** Believing a brighter light raises KE_max.

### 7.4 Particle nature of light *(Dual Nature of Radiation and Matter)*

**Key facts.** Photon energy E = hν = hc/λ (E in eV = 12400/λ in Å); momentum p = h/λ = E/c; rest mass zero; travels at c; independent of intensity (intensity = number of photons × energy).

### 7.5 Matter waves and the de Broglie relation *(Dual Nature of Radiation and Matter)*

**Definition.** **de Broglie relation:** a moving particle has wavelength λ = h/p = h/mv.

**Rules.** Charged particle through V: λ = h/√(2mqV); electron: λ = 12.27/√V Å. Thermal neutron: λ = h/√(3mkT).

**Worked example.** Electron at 100 V: λ = 12.27/10 = **1.227 Å**.

**Common errors.** Applying to everyday objects (λ negligible). Davisson–Germer confirmed electron diffraction.

---

## Unit VIII — Atoms and Nuclei

### 8.1 Alpha-particle scattering experiment *(Atoms)*

**Key facts.** Geiger–Marsden: α through gold foil. Most pass undeviated; few deflect through large angles; ~1 in 8000 reflect back. Conclusion: atom is mostly empty; positive charge and mass concentrated in a tiny nucleus (~10⁻¹⁵ m). Impact parameter b: smaller b → larger angle.

### 8.2 Rutherford's nuclear model *(Atoms)*

**Key facts.** Electrons orbit the nucleus like planets. Limits: orbiting electrons should radiate and spiral in (unstable atom), and the model predicts continuous not line spectra. Closest approach r₀ = 2kZe²/KE.

### 8.3 Bohr model *(Atoms)*

**Definition.** Bohr's postulates: (1) electrons move in stationary orbits without radiating; (2) angular momentum L = nh/2π; (3) emission or absorption of a photon hν = E_i − E_f on a jump.

**Rules.** r_n = 0.529n²/Z Å; v_n = 2.19×10⁶ Z/n m/s; E_n = −13.6 Z²/n² eV.

**Worked example.** Ground-state radius of H: **0.529 Å**; v = 2.19×10⁶ m/s.

### 8.4 Energy levels *(Atoms)*

**Rules.** E_n = −13.6/n² eV: −13.6, −3.4, −1.51, −0.85 … Ionisation energy 13.6 eV; first excitation 10.2 eV. KE = −E, PE = 2E, E_total = −KE.

**Common errors.** Forgetting that total energy is negative.

### 8.5 Hydrogen spectrum *(Atoms)*

**Rules.** 1/λ = R Z²(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹.

| Series | n_f | Region |
|---|---|---|
| Lyman | 1 | UV |
| Balmer | 2 | Visible |
| Paschen | 3 | IR |
| Brackett | 4 | IR |
| Pfund | 5 | IR |

**Worked example.** Longest Balmer line: 1/λ = 1.097×10⁷(1/4 − 1/9) → λ = **656 nm**.

> **🧠 Mnemonic — hydrogen series order**
> **"Lyman Balmer Paschen Brackett Pfund" = L-B-P-B-P**
> L — Lyman, n_f = 1 (UV)
> B — Balmer, n_f = 2 (visible)
> P — Paschen, n_f = 3 (IR)
> B — Brackett, n_f = 4 (IR)
> P — Pfund, n_f = 5 (IR)
> *Why it sticks:* n_f counts 1 to 5 in alphabet-free order of discovery; only Balmer is visible.

### 8.6 Composition and size of the nucleus *(Nuclei)*

**Key facts.** Nucleus has Z protons and N neutrons; A = Z + N. Isotopes (same Z), isobars (same A), isotones (same N). Radius R = R₀A^{1/3}, R₀ ≈ 1.2 fm; density ~2.3×10¹⁷ kg/m³, independent of A. 1 u = 931.5 MeV/c².

**Worked example.** R of A = 64: 1.2 × 4 = **4.8 fm**.

### 8.7 Mass–energy relation, mass defect *(Nuclei)*

**Rules.** E = mc². **Mass defect** Δm = [Zm_p + (A − Z)m_n] − m_nucleus; B.E. = Δm × 931.5 MeV.

**Worked example.** Δm = 0.03 u → B.E. = **27.9 MeV**.

### 8.8 Binding energy per nucleon and its variation with mass number *(Nuclei)*

**Key facts.** B.E./A rises steeply for light nuclei, peaks near A ≈ 56 (Fe, ~8.7 MeV), then falls slowly to ~7.6 MeV for U. He-4 is unusually stable (~7 MeV). Higher B.E./A = more stable.

### 8.9 Nuclear fission and fusion *(Nuclei)*

**Definition.** **Fission:** a heavy nucleus splits into two medium ones (e.g. ²³⁵U + n → Ba + Kr + 3n + ~200 MeV). **Fusion:** light nuclei combine (e.g. ²H + ²H → ³He + n; ~3.27 MeV; stars).

**Key facts.** Chain reaction; moderators (graphite, heavy water), control rods (Cd, B). Fusion needs ~10⁷ K temperatures.

**Common errors.** Energy released in fusion per nucleon is more than in fission.

> **🧠 Mnemonic — fission vs fusion**
> **"Fission = Fragment; Fusion = Fuse"**: Fission fragments heavy nuclei; fusion fuses light nuclei.
> *Why it sticks:* the sound-alike pair is separated by their opposite jobs.

---

## Unit IX — Electronic Devices

### 9.1 Energy bands in conductors, semiconductors and insulators (qualitative) *(Semiconductor Electronics)*

**Key facts.** Valence band and conduction band separated by a gap E_g. Conductors: overlapping bands. Semiconductors: E_g < 3 eV (Si 1.1, Ge 0.7). Insulators: E_g > 3 eV (diamond ~5.4 eV).

### 9.2 Intrinsic and extrinsic semiconductors, p-type and n-type *(Semiconductor Electronics)*

**Definition.** **Intrinsic:** pure; n_e = n_h = n_i. **Extrinsic:** doped. **n-type:** pentavalent donors (P, As, Sb); electrons majority. **p-type:** trivalent acceptors (B, Al, In); holes majority.

**Rules.** n_e n_h = n_i²; extrinsic semiconductors are electrically neutral.

**Common errors.** Saying n-type carries negative charge overall.

> **🧠 Mnemonic — doping**
> **"Five makes N, Three makes P"**: group V gives n-type; group III gives p-type.
> *Why it sticks:* "N" has extra negative electrons from five.

### 9.3 p-n junction, diode I–V characteristics in forward and reverse bias *(Semiconductor Electronics)*

**Key facts.** Depletion region and barrier potential (~0.7 V Si, 0.3 V Ge). Forward bias: p to +, barrier lowered, current rises rapidly beyond the knee. Reverse bias: tiny leakage current (μA), breakdown at high reverse voltage.

### 9.4 Diode as a rectifier — half-wave and full-wave *(Semiconductor Electronics)*

**Rules.** Half-wave: one diode, ripple frequency = f_in. Full-wave: two diodes (centre-tap) or four (bridge), ripple frequency = 2f_in. A capacitor/filter smooths the output.

**Worked example.** 50 Hz input: full-wave ripple = **100 Hz**.

### 9.5 Special-purpose diodes — LED, photodiode, solar cell, Zener diode as voltage regulator *(Semiconductor Electronics)*

**Key facts.** **LED:** forward biased, emits light (E_g ≈ hν). **Photodiode:** reverse biased, current ∝ illumination (light detector). **Solar cell:** unbiased, converts light to EMF. **Zener:** heavily doped, reverse-biased in breakdown; holds a constant voltage V_Z across the load, with series resistor R_s limiting current.

**Common errors.** Biasing a Zener in forward direction for regulation (it must be reverse biased).

> **🧠 Mnemonic — diode bias**
> **"LED Forward, Photo Reverse, Solar Zero, Zener Breakdown"**
> LED (forward), photodiode (reverse), solar cell (no bias), Zener (reverse breakdown).
> *Why it sticks:* four devices, four bias states in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Charge properties | ACQ | Additive, Conserved, Quantised |
| 2 | Field line properties | SNC-NC | Start +, eNd −, No Cross, Normal to conductor, Closed loops absent |
| 3 | Axial vs equatorial dipole field | Axial Along, Equatorial Easy-half | Axial: along p, 2kp/r³; equatorial: opposite, kp/r³ |
| 4 | Gauss results | Wire Wants r, Sheet Stays, Shell Squares | 1/r, constant, 1/r² (0 inside) |
| 5 | Capacitor vs resistor rules | Capacitors are Contrary | C adds in parallel |
| 6 | Kirchhoff's laws | J-Charge, L-Energy | Junction = charge, Loop = energy |
| 7 | Potentiometer advantage | Null = No draw | No current at balance |
| 8 | Fleming's left-hand rule | Fore-Field, seCond-Current, Thumb-Thrust | Motor rule |
| 9 | Ammeter/voltmeter conversion | Ammeter Shunted, Voltmeter Series | Parallel shunt; series resistance |
| 10 | Earth's magnetic elements | D-D-H | Declination, Dip, Horizontal component |
| 11 | Magnetic classes | Dia Dodges, Para Pulls, Ferro Fights | Repelled, weakly attracted, strongly attracted |
| 12 | AC phase relations | CIVIL | Capacitor: I leads V; Inductor: V leads I |
| 13 | Transformer losses | CHEF | Copper, Hysteresis, Eddy, Flux leakage |
| 14 | EM spectrum order | Raging Martians Invaded Venus Using X-ray Guns | Radio, Micro, Infrared, Visible, UV, X-ray, Gamma |
| 15 | Sign convention | New Cartesian: Pole Origin, Incident Positive | Distances from pole; incident direction positive |
| 16 | Interference/diffraction conditions | Bright n, Dark half | nλ bright; (n+½)λ dark; slit minima a sinθ = nλ |
| 17 | Photoelectric laws | I-I-F-F-T-N | Intensity→current; Frequency→KE; Threshold; No delay |
| 18 | H spectral series | Lyman Balmer Paschen Brackett Pfund | n_f = 1 to 5 |
| 19 | Fission vs fusion | Fission = Fragment; Fusion = Fuse | Split heavy; join light |
| 20 | Doping | Five makes N, Three makes P | Group V donor; group III acceptor |
| 21 | Diode bias | LED Forward, Photo Reverse, Solar Zero, Zener Breakdown | Operating bias of each device |

---

## Sources

- *Physics Part 1* and *Part 2*, Standard 12, GSSTB (NCERT-derived); NCERT Class 12 Physics.
- *Physics Exemplar* and *Lab Manual*, GSSTB.
- Parent syllabus: `../GJ_Class-12_Science-PCM.md` (§3.1 Physics).
