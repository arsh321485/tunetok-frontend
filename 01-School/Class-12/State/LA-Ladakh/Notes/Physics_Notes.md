---
notes_for: school|LA|Class-12|Science-PCM
board: Ladakh (UT) - CBSE Physics (042)
level: Class 12 - Science (PCM; also valid for PCB)
subject: Physics
textbook: Physics Part I & II, NCERT (rationalised edition)
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-17
---

# Ladakh (UT) Class 12 Science — Physics (042): Complete Study Notes
*Based on the syllabus in `../LA_Class-12_Science-PCM.md` §3.1 · Textbook: Physics Part I & II, NCERT (rationalised edition)*

> Scope note: theory 70 marks (3 h) + practical 30 marks (external). Unit marks: I–II 16, III–IV 17, V–VI 18, VII–VIII 12, IX 7. The same CBSE syllabus serves the PCB stream. Section 8.10 (radioactivity) and the closing Practicals section go slightly beyond the listed sub-topics, for completeness.

> ⚠️ Unverified — the 2026-27 CBSE reduction/deletion status of individual topics was not checked against a live circular; the notes follow the rationalised NCERT editions. Constants: e = 1.6×10⁻¹⁹ C, ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻², 1/(4πε₀) = 9×10⁹ N m² C⁻², h = 6.63×10⁻³⁴ J s, c = 3×10⁸ m/s, μ₀ = 4π×10⁻⁷ T m A⁻¹.

## How to use these notes
Nine `##` units follow the syllabus; every sub-topic named in the syllabus table has its own `###` heading with Definition, Key facts, Rules/formulas, a worked example, Common errors and (where there is a list or sequence) a mnemonic box with its expansion written directly below. All mnemonics are collected in the Master List at the end. Numerical arithmetic is shown step by step.

---

## Unit I — Electrostatics (Electric Charges and Fields; Electrostatic Potential and Capacitance)

### 1.1 Electric charge, conservation and quantisation

**Definition.** **Electric charge** is the intrinsic property of matter that makes it experience a force in an electric/magnetic field. It is of two kinds, positive and negative (SI unit coulomb, C). **Conservation:** the total charge of an isolated system never changes. **Quantisation:** the charge on any body is an integral multiple of the elementary charge, q = ne.

**Key facts**
1. Like charges repel, unlike attract. Charge is a scalar, additive, and invariant (does not depend on speed).
2. e = 1.6×10⁻¹⁹ C; electron −e, proton +e. Quarks carry ±e/3, ±2e/3 but are never free, so e remains the practical unit.
3. Charging by friction, conduction and induction; a body that gains electrons becomes negative.
4. 1 C = charge of 6.25×10¹⁸ electrons.
5. Conductors allow free charge flow; insulators do not.

**Rules.** q = ne (n an integer); Σq(before) = Σq(after).

**Worked example.** How many electrons make −2 µC? n = q/e = 2×10⁻⁶ / 1.6×10⁻¹⁹ = 1.25×10¹³ electrons.

**Common errors**
- Saying charge is "created" by rubbing; it is only transferred.
- Using fractional multiples of e for ordinary bodies.

> **🧠 Mnemonic — Methods of charging**
> **FCI — Friction, Conduction, Induction**
> F — Friction (both bodies get opposite charge)
> C — Conduction (contact; same sign)
> I — Induction (no contact; opposite sign)
> *Why it sticks:* "FCI" is just the order of increasing subtlety: rub, touch, bring near.

### 1.2 Coulomb's law

**Definition.** **Coulomb's law:** the force between two stationary point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, acting along the line joining them.

**Key facts**
1. Vector form: F₁₂ = (1/4πε₀)(q₁q₂/r²) r̂₁₂. Obeys Newton's third law.
2. In a medium of relative permittivity (dielectric constant) K: F_medium = F_vacuum / K.
3. Electrostatic force is much stronger than gravity: ratio for two electrons ≈ 4×10⁴² .
4. Coulomb force is central and conservative.

**Rules.** F = k q₁q₂/r², k = 9×10⁹ N m² C⁻² (SI, vacuum). Valid for point charges at rest.

**Worked example.** Two 2 µC charges are 30 cm apart in air. F = 9×10⁹ × (2×10⁻⁶)² / (0.3)² = 9×10⁹ × 4×10⁻¹² / 0.09 = 0.036/0.09 = 0.4 N (repulsive).

**Common errors**
- Forgetting to convert cm to m or µC to C.
- Substituting the sign of the charges and then calling a negative F "magnitude".

> **🧠 Mnemonic — Coulomb's law shape**
> **"Product over distance-squared"**
> q₁q₂ — product of charges on top
> r² — separation squared below
> *Why it sticks:* identical in shape to Newton's gravitation; only masses become charges and G becomes k.

### 1.3 Superposition principle

**Definition.** The **principle of superposition:** the force on a charge due to several other charges is the vector sum of the forces due to each charge taken separately; the presence of other charges does not change the pairwise force.

**Key facts**
1. F_total = F₁ + F₂ + … (vector sum).
2. Holds for fields too: E = ΣEᵢ.
3. Equal charges at corners of a square/triangle: use symmetry to resolve components.

**Rules.** F on q₁ = Σ_(j≠1) (1/4πε₀)(q₁qⱼ/r₁ⱼ²) r̂₁ⱼ.

**Worked example.** Charges +q at A and B, a distance 2a apart; a charge Q lies midway. Force from A and from B are equal and opposite, so net F = 0. For Q on the perpendicular bisector at distance x from the midpoint: each force is kqQ/(a²+x²); components along AB cancel and those along the bisector add, so F = 2kqQ·x/(a²+x²)^{3/2}.

**Common errors**
- Adding magnitudes without resolving directions.
- Including the force of a charge on itself.

### 1.4 Electric field; field due to a point charge and a system of charges

**Definition.** The **electric field** at a point is the force per unit positive test charge placed there (test charge → 0): E = F/q₀. SI unit N/C = V/m.

**Key facts**
1. Point charge: E = kq/r², radially outward for +q, inward for −q.
2. System of charges: E = ΣEᵢ (vector).
3. Force on charge q in field: F = qE.
4. Charge distributions: linear λ (C/m), surface σ (C/m²), volume ρ (C/m³).
5. Field of a ring on its axis: E = kQx/(R²+x²)^{3/2}; zero at the centre.

**Rules.** E = kq/r²; dE = k dq/r² integrated vectorially.

**Worked example.** Field 20 cm from a 5 nC charge: E = 9×10⁹ × 5×10⁻⁹ / (0.2)² = 45/0.04 = 1125 N/C.

**Common errors**
- Treating E as dependent on the test charge.
- Using r from the wrong point (e.g. from the end of a distribution).

### 1.5 Electric field lines

**Definition.** **Electric field lines** are imaginary curves such that the tangent at any point gives the direction of E, and the line density gives its magnitude.

**Key facts**
1. Start on positive charge, end on negative (or go to infinity).
2. Never intersect (E has one direction at a point).
3. Never form closed loops in electrostatics (field is conservative).
4. Closer lines mean stronger field.
5. They are perpendicular to a conductor's surface and the equipotentials.
6. Lines have a tendency to contract longitudinally and repel laterally.

**Worked example.** At a point where two lines of an isolated field would cross, E would have two directions — impossible; hence "no crossing".

**Common errors**
- Drawing lines that cross or form closed loops.
- Thinking lines are physical paths of charges (a charge may not follow a curved line).

> **🧠 Mnemonic — Properties of field lines**
> **SENN — Start, End, No-cross, No-loop**
> S — Start on +ve
> E — End on −ve
> N — No crossing
> N — No closed loops
> *Why it sticks:* lines "travel" from + to − without looping back or colliding.

### 1.6 Electric dipole and dipole field

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q(2a), a vector from −q to +q; unit C m.

**Key facts**
1. Axial point (distance r ≫ a): E = 2kp/r³ along p.
2. Equatorial point: E = kp/r³, opposite to p.
3. Exact axial: E = k·2pr/(r²−a²)²; exact equatorial: E = kp/(r²+a²)^{3/2}.
4. Dipole field falls as 1/r³ (faster than point charge 1/r²).
5. Net charge of a dipole is zero.
6. Axial field is twice the equatorial field at the same distance.

**Rules.** p = q·2a; E_axial = (1/4πε₀)(2p/r³); E_eq = (1/4πε₀)(p/r³).

**Worked example.** p = 4×10⁻⁹ C m, r = 0.3 m axial: E = 9×10⁹ × 2 × 4×10⁻⁹ / 0.027 = 72/0.027 ≈ 2.67×10³ N/C.

**Common errors**
- Reversing the direction: equatorial field points opposite to p.
- Using the dipole formula when r is not ≫ a.

> **🧠 Mnemonic — Axial vs equatorial**
> **"Axial Twice, Equatorial Opposite"**
> Axial — 2kp/r³, same direction as p
> Equatorial — kp/r³, opposite to p
> *Why it sticks:* "axis = along = double"; "equator = against = single".

### 1.7 Torque on a dipole in a uniform field

**Definition.** In a uniform field E, a dipole experiences zero net force but a **torque** τ = p × E tending to align p with E.

**Key facts**
1. Magnitude τ = pE sin θ (θ = angle between p and E).
2. Maximum at θ = 90°, zero at θ = 0° (stable) and 180° (unstable).
3. In a non-uniform field there is also a net force.

**Rules.** τ = p × E; |τ| = pE sin θ.

**Worked example.** p = 3×10⁻⁸ C m in E = 10⁴ N/C at 30°: τ = 3×10⁻⁸ × 10⁴ × 0.5 = 1.5×10⁻⁴ N m.

**Common errors**
- Claiming a uniform field exerts a net force on a dipole.
- Taking θ from the wrong vector pair.

### 1.8 Electric flux

**Definition.** **Electric flux** through a surface is the surface integral of the field: Φ = ∮E·dS = E S cos θ for a uniform field; unit N m² C⁻¹.

**Key facts**
1. Area vector dS points along the outward normal.
2. Flux is a scalar; positive when field leaves, negative when entering.
3. Flux through a closed surface with no charge inside is zero.
4. Maximum when the surface is perpendicular to E (θ = 0).

**Rules.** Φ = E·S = ES cos θ.

**Worked example.** Square plate of side 10 cm in E = 200 N/C, normal at 60°: Φ = 200 × 0.01 × cos 60° = 1 N m²/C.

**Common errors**
- Using the angle between E and the surface instead of the normal.
- Forgetting outward normal sign convention for closed surfaces.

### 1.9 Gauss's theorem and applications — infinitely long straight wire, infinite plane sheet, thin spherical shell

**Definition.** **Gauss's theorem:** the total electric flux through any closed surface equals the net charge enclosed divided by ε₀: ∮E·dS = q_enc/ε₀.

**Key facts**
1. Useful for symmetric distributions (cylindrical, planar, spherical) using a Gaussian surface.
2. Infinite wire (linear density λ): E = λ/(2πε₀r), radial; falls as 1/r.
3. Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance, directed away (for +σ).
4. Thin spherical shell (radius R, charge q): outside E = kq/r² (as if at centre); on surface E = kq/R²; inside E = 0.
5. Conductor surface: E = σ/ε₀ just outside (Coulomb's theorem).
6. Two oppositely charged parallel plates: E = σ/ε₀ between, 0 outside.

**Rules.** E(2πrl) = λl/ε₀ ⇒ E = λ/2πε₀r; E(2A) = σA/ε₀ ⇒ E = σ/2ε₀; for shell, E(4πr²) = q/ε₀.

**Worked example.** Infinite sheet with σ = 8.85×10⁻⁸ C/m²: E = σ/2ε₀ = 8.85×10⁻⁸ / (2×8.85×10⁻¹²) = 5×10³ N/C.

**Common errors**
- Using the sheet result for a finite plate near its edge.
- Claiming field inside a hollow shell is non-zero (it is zero).
- Using the whole sheet's field σ/ε₀ instead of σ/2ε₀.

> **🧠 Mnemonic — Gauss results**
> **"Wire 1/r, Sheet constant, Shell 1/r², Inside zero"**
> Wire — λ/2πε₀r (1/r)
> Sheet — σ/2ε₀ (const)
> Shell outside — kq/r² (1/r²)
> Shell inside — 0
> *Why it sticks:* dimensions of the symmetry (line → 1/r, plane → flat, point-like → 1/r²) fix the dependence.

### 1.10 Electrostatic potential and potential difference

**Definition.** The **electrostatic potential** at a point is the work done per unit positive charge in bringing it from infinity to that point (without acceleration). **Potential difference** V_B − V_A = work per unit charge to move a test charge from A to B. Unit volt = J/C.

**Key facts**
1. V = W/q; scalar; V(∞) = 0 by convention.
2. E = −dV/dr: field points toward decreasing potential.
3. Work done W = q(V_B − V_A), path-independent.
4. 1 eV = 1.6×10⁻¹⁹ J.

**Rules.** V = −∫E·dr; W_AB = q(V_B − V_A).

**Worked example.** Work to take 2 µC from a point at 10 V to one at 60 V: W = 2×10⁻⁶ × 50 = 1×10⁻⁴ J.

**Common errors**
- Treating potential as a vector.
- Assuming E = 0 wherever V = 0 (not necessarily).

### 1.11 Potential due to a point charge, a dipole and a system of charges

**Definition.** Potential at a point is the algebraic sum of contributions of the individual charges (superposition for scalars).

**Key facts**
1. Point charge: V = kq/r.
2. Dipole (r ≫ a): V = kp cos θ / r²; on the axis V = kp/r²; on the equatorial line V = 0.
3. System: V = k Σ qᵢ/rᵢ (with signs).
4. Shell: outside V = kq/r; inside and on surface V = kq/R (constant).
5. Dipole potential falls as 1/r².

**Rules.** V = (1/4πε₀)Σ qᵢ/rᵢ.

**Worked example.** Charges +4 µC and −2 µC at distances 0.2 m and 0.1 m from a point: V = 9×10⁹ (4×10⁻⁶/0.2 − 2×10⁻⁶/0.1) = 9×10⁹ (2×10⁻⁵ − 2×10⁻⁵) = 0.

**Common errors**
- Adding potentials as vectors.
- Dropping signs of charges in the sum.

### 1.12 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which the potential is the same at every point.

**Key facts**
1. No work is done in moving a charge along it.
2. E is perpendicular to it at every point.
3. Point charge: concentric spheres; uniform field: parallel planes.
4. Spacing is closer where the field is stronger.
5. Two equipotential surfaces never intersect.
6. The surface of a conductor in electrostatics is equipotential.

**Worked example.** Field lines from a uniform E are parallel; planes perpendicular to them (e.g. x = const) are equipotentials, V = −Ex + const.

**Common errors**
- Drawing equipotentials parallel to field lines.

### 1.13 Electrical potential energy of a system of charges and of a dipole in an electrostatic field

**Definition.** The **potential energy of a system of charges** is the work done in assembling the charges from infinity to their positions.

**Key facts**
1. Two charges: U = kq₁q₂/r.
2. Three charges: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₃q₁/r₃₁).
3. Single charge in external potential: U = qV.
4. Dipole in uniform field: U = −p·E = −pE cos θ; minimum (−pE) at θ = 0, maximum (+pE) at θ = 180°.
5. Work to rotate a dipole θ₁ → θ₂: W = pE(cos θ₁ − cos θ₂).

**Rules.** U = Σ_{pairs} kqᵢqⱼ/rᵢⱼ; U = −pE cos θ.

**Worked example.** Dipole p = 2×10⁻⁸ C m in E = 5×10⁴ N/C rotated from 0° to 60°: W = pE(cos 0 − cos 60°) = 2×10⁻⁸ × 5×10⁴ × 0.5 = 5×10⁻⁴ J.

**Common errors**
- Counting a pair twice, or missing a pair.
- Sign errors with U = −pE cos θ.

### 1.14 Conductors and insulators; free and bound charges inside a conductor

**Definition.** **Conductors** contain free charges (free electrons) which move under a field; **insulators** have almost no free charges.

**Key facts**
1. In electrostatics, E = 0 inside a conductor.
2. Net charge resides only on the surface.
3. E at the surface is normal to it; magnitude σ/ε₀.
4. The potential is constant throughout the conductor and surface.
5. Electrostatic shielding: a cavity inside a conductor is shielded from external fields.
6. Free charges are free to move; bound charges (in dielectrics) are tied to atoms/molecules.
7. Surface charge density is greater at sharp points (corona/lightning conductor action).

**Worked example.** Placing a conductor in uniform E: free electrons shift until an induced field cancels E inside; then E_inside = 0 and the net field is only outside.

**Common errors**
- Saying a conductor has no charge when E = 0 inside (charge is on the surface).

> **🧠 Mnemonic — Conductor in electrostatics**
> **"Zero inside, Surface charge, Same V, Perpendicular out"**
> Zero — E = 0 inside
> Surface — charge only on surface
> Same V — equipotential body
> Perpendicular — E normal to surface
> *Why it sticks:* four short phrases = four properties.

### 1.15 Dielectrics and electric polarisation

**Definition.** **Dielectrics** are insulating substances that become polarised in an external field. **Polarisation** P is the dipole moment per unit volume.

**Key facts**
1. Polar molecules (H₂O, HCl): permanent dipoles; field aligns them.
2. Non-polar molecules (N₂, O₂, CH₄): dipole induced by field.
3. Polarisation produces bound surface charges that create an opposing field: E = E₀ − E_p = E₀/K.
4. Dielectric constant K = ε/ε₀ = E₀/E > 1.
5. For a conductor, K = ∞ (effectively).
6. Applied field reduced, not cancelled (unlike a conductor).

**Rules.** E = E₀/K; P = χ ε₀ E (linear dielectric).

**Worked example.** E₀ = 6×10⁴ V/m, K = 3: E = 2×10⁴ V/m.

**Common errors**
- Saying a dielectric completely cancels the field.

### 1.16 Capacitor and capacitance

**Definition.** A **capacitor** is a system of two conductors separated by an insulator that stores charge and energy. **Capacitance** C = Q/V; unit farad (F) = C/V.

**Key facts**
1. C depends on geometry and dielectric, not on Q or V.
2. Isolated sphere of radius R: C = 4πε₀R.
3. 1 F is very large; usually µF, nF, pF.
4. Charge on a capacitor: +Q on one plate, −Q on the other.

**Rules.** C = Q/V.

**Worked example.** 5 µF at 20 V: Q = CV = 5×10⁻⁶ × 20 = 1×10⁻⁴ C.

**Common errors**
- Thinking C changes with the applied voltage.

### 1.17 Parallel plate capacitor with and without dielectric

**Definition.** A **parallel plate capacitor** has two plates of area A separated by a distance d; C₀ = ε₀A/d (vacuum).

**Key facts**
1. With a dielectric of constant K filling the gap: C = Kε₀A/d = KC₀.
2. With a conducting slab of thickness t: C = ε₀A/(d − t).
3. With a dielectric slab of thickness t: C = ε₀A/[d − t + t/K].
4. Battery connected (V fixed): inserting dielectric → Q ×K, E same, U ×K.
5. Battery disconnected (Q fixed): V → V/K, E → E/K, U → U/K.
6. Field between plates: E = σ/ε₀ = V/d.

**Rules.** C = ε₀A/d; C_dielectric = Kε₀A/d.

**Worked example.** A = 100 cm² = 10⁻² m², d = 1 mm: C₀ = 8.85×10⁻¹² × 10⁻² / 10⁻³ = 8.85×10⁻¹¹ F = 88.5 pF. With K = 5: C = 442.5 pF.

**Common errors**
- Keeping C constant after insertion of a dielectric.
- Mixing "battery on" with "battery off" results.

> **🧠 Mnemonic — Dielectric insertion: V or Q constant**
> **"Battery ON: V stays; OFF: Q stays"**
> ON — V constant; Q, U increase K times
> OFF — Q constant; V, E, U decrease by K
> *Why it sticks:* whatever the battery holds (voltage) stays; if it is removed, the trapped charge stays.

### 1.18 Capacitors in series and parallel

**Definition.** Capacitors in **series** share the same charge; in **parallel** share the same voltage.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + … (C smaller than the smallest).
2. Parallel: C = C₁ + C₂ + … (C greater than the largest).
3. Series: V divides inversely as C. Parallel: Q divides in proportion to C.
4. Opposite to resistors.

**Rules.** Series 1/C_eq = Σ1/Cᵢ; parallel C_eq = ΣCᵢ.

**Worked example.** 2 µF and 3 µF in series: C = 6/5 = 1.2 µF; in parallel: 5 µF.

**Common errors**
- Applying resistor rules to capacitors unreversed.

> **🧠 Mnemonic — Capacitors vs resistors**
> **"Capacitors are the opposite of resistors"**
> Series — reciprocal sum for C (add directly for R)
> Parallel — direct sum for C (reciprocal for R)
> *Why it sticks:* flip the rule you know for resistors.

### 1.19 Energy stored in a capacitor

**Definition.** The **energy stored** in a charged capacitor is the work done in charging it.

**Key facts**
1. U = ½CV² = Q²/2C = ½QV.
2. Energy density u = ½ε₀E² (J/m³).
3. When two capacitors at different potentials are joined, energy is lost as heat: ΔU = C₁C₂(V₁−V₂)²/[2(C₁+C₂)]; common potential V = (C₁V₁+C₂V₂)/(C₁+C₂).
4. Force between plates: F = Q²/(2ε₀A).

**Rules.** U = ½CV²; u = ½ε₀E².

**Worked example.** C = 10 µF at V = 100 V: U = ½ × 10⁻⁵ × 10⁴ = 0.05 J.

**Common errors**
- Using U = CV² (missing ½).
- Forgetting that charge sharing loses energy.

---

## Unit II — Current Electricity

### 2.1 Electric current

**Definition.** **Electric current** is the rate of flow of charge through a cross-section: I = dQ/dt. SI unit ampere (A) = 1 C/s.

**Key facts**
1. Conventional current flows from + to −, opposite to electron flow.
2. Current is a scalar (it obeys no vector addition).
3. Current density J = I/A (A/m²) is a vector; I = ∫J·dA.
4. In metals current is carried by electrons; in electrolytes by ions; in gases by both.

**Rules.** I = Q/t (steady); I = nAev_d for a conductor.

**Worked example.** 3×10²⁰ electrons pass a point in 20 s: Q = 3×10²⁰ × 1.6×10⁻¹⁹ = 48 C; I = 48/20 = 2.4 A.

**Common errors**
- Calling current a vector because it has a direction.
- Mixing the direction of electron flow and conventional current.

### 2.2 Drift velocity, mobility and their relation with electric current

**Definition.** **Drift velocity** v_d is the average velocity with which free electrons drift opposite to the applied field: v_d = −eEτ/m (τ = relaxation time). **Mobility** μ = v_d/E (m² V⁻¹ s⁻¹).

**Key facts**
1. I = n e A v_d (n = free-electron density).
2. v_d is very small (~10⁻⁴ m/s), though the thermal speed is ~10⁵ m/s and the signal travels at ≈ c.
3. μ = eτ/m.
4. Current density J = nev_d = σE.
5. For a given wire, I ∝ v_d; if the area increases at constant I, v_d decreases.

**Rules.** v_d = eEτ/m; I = neAv_d; μ = v_d/E.

**Worked example.** Copper wire 1 mm² carries 3 A, n = 8.5×10²⁸ m⁻³: v_d = I/(neA) = 3 / (8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 3/(1.36×10⁴) = 2.2×10⁻⁴ m/s.

**Common errors**
- Thinking electrons travel through the wire at light speed.
- Forgetting that v_d is opposite to E for electrons.

### 2.3 Ohm's law and its V–I characteristics (linear and non-linear)

**Definition.** **Ohm's law:** at constant temperature, the current through a conductor is proportional to the potential difference across it: V = IR.

**Key facts**
1. Microscopic form: J = σE.
2. **Ohmic** conductors: linear V–I graph (metals at constant T), slope = R.
3. **Non-ohmic**: V–I non-linear — diode, thermistor, vacuum tube, LED, electrolytes.
4. Ohm's law is not a universal law; it is an empirical relation for certain materials.
5. Unit of R: ohm (Ω) = V/A.

**Rules.** V = IR; R = V/I (static resistance); dynamic resistance r = dV/dI.

**Worked example.** 12 V across 4 Ω: I = 12/4 = 3 A.

**Common errors**
- Applying Ohm's law to a diode or filament without noting that R varies.

### 2.4 Electrical resistance and resistivity

**Definition.** **Resistance** R = ρl/A opposes current. **Resistivity** ρ (Ω m) is a material property independent of dimensions; conductivity σ = 1/ρ.

**Key facts**
1. ρ = m/(ne²τ).
2. Stretching a wire to n times its length (volume constant): R → n²R.
3. R in series adds; in parallel: 1/R = Σ1/Rᵢ.
4. Resistivity: metals ~10⁻⁸, semiconductors ~10⁻⁵–10⁶, insulators > 10⁸ Ω m.
5. Alloys (manganin, constantan, nichrome) have high ρ and low temperature coefficient.

**Rules.** R = ρl/A; series R = ΣR; parallel 1/R = Σ1/R.

**Worked example.** Wire R = 10 Ω is stretched to double its length: R′ = 4R = 40 Ω.

**Common errors**
- Treating resistivity as dependent on length or area.
- Forgetting that the area shrinks when a wire is stretched.

### 2.5 Electrical energy and power

**Definition.** **Electrical power** P = VI is the energy transformed per unit time. Energy W = VIt.

**Key facts**
1. P = VI = I²R = V²/R.
2. Joule's law: H = I²Rt.
3. Unit: watt; 1 kWh = 3.6×10⁶ J (the "unit" of electricity).
4. Resistors in series: bigger R dissipates more power; in parallel: smaller R dissipates more.
5. Max power transferred to a load when R_load = r (internal resistance): P_max = E²/4r.

**Rules.** P = VI = I²R = V²/R; H = I²Rt.

**Worked example.** A 100 W, 220 V bulb: R = V²/P = 48400/100 = 484 Ω; I = 100/220 = 0.45 A. On 110 V power = 110²/484 = 25 W.

**Common errors**
- Using P = V²/R with a changed R after temperature rise.
- Using 1 kWh = 3600 J.

### 2.6 Carbon resistors and colour code

**Definition.** **Carbon resistors** are small resistors whose value is coded by coloured bands: the first two bands give significant digits, the third the multiplier (power of 10), the fourth the tolerance.

**Key facts**
1. Colour values: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.
2. Tolerance: Gold ±5 %, Silver ±10 %, no band ±20 %.
3. Reading: R = (10a + b) × 10^c Ω ± tolerance.

**Rules.** R = (digit₁ digit₂) × 10^multiplier.

**Worked example.** Bands: Brown, Black, Orange, Gold: 10 × 10³ = 10 kΩ ± 5 %.

**Common errors**
- Reading the code from the tolerance end.
- Using 10^c as an addition of zeros incorrectly for gold/silver multipliers (0.1, 0.01).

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
> *Why it sticks:* a well-known sentence whose initials, read with Great = Green and Britain = Blue, give the ten colours in order.

### 2.7 Temperature dependence of resistance

**Definition.** Resistance of a conductor varies with temperature as R_T = R₀[1 + α(T − T₀)], where α is the temperature coefficient of resistance.

**Key facts**
1. Metals: α positive (resistance rises with T) — more collisions, τ falls.
2. Semiconductors and insulators: α negative — more charge carriers.
3. Alloys (nichrome, manganin, constantan): small α, almost constant ρ.
4. ρ(T) = ρ₀[1 + α(T − T₀)].
5. Thermistors have large |α|.

**Rules.** R₂ = R₁[1 + α(T₂ − T₁)].

**Worked example.** R = 50 Ω at 20 °C, α = 0.004 °C⁻¹; at 70 °C: R = 50[1 + 0.004 × 50] = 50 × 1.2 = 60 Ω.

**Common errors**
- Using a positive α for semiconductors.
- Using Kelvin differences incorrectly (use ΔT, the same in °C or K).

### 2.8 Internal resistance of a cell, potential difference and emf

**Definition.** **emf (E)** of a cell is the potential difference between its terminals in open circuit (the work done per unit charge by the source). **Internal resistance (r)** is the resistance offered by the electrolyte and electrodes.

**Key facts**
1. Terminal voltage V = E − Ir (discharging); V = E + Ir (charging).
2. Current I = E/(R + r).
3. r = R(E/V − 1) = (E − V)R/V.
4. Short circuit: I = E/r, V = 0.
5. emf is independent of external R; terminal pd depends on it.

**Rules.** V = E − Ir; I = E/(R+r).

**Worked example.** E = 1.5 V, R = 2.8 Ω, r = 0.2 Ω: I = 1.5/3.0 = 0.5 A; V = 1.5 − 0.5×0.2 = 1.4 V.

**Common errors**
- Equating emf and terminal voltage in a closed circuit.
- Wrong sign of Ir while charging.

### 2.9 Combination of cells in series and parallel

**Definition.** Cells are combined in series (to raise emf) or parallel (to lower effective internal resistance).

**Key facts**
1. Series (n cells, same polarity): E_eq = nE, r_eq = nr; opposing cells subtract.
2. Parallel (n identical cells): E_eq = E, r_eq = r/n.
3. Two cells in parallel with different emf: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), r_eq = r₁r₂/(r₁+r₂).
4. Mixed grouping (m rows of n cells): I = mnE/(mR + nr); max current when mR = nr.

**Rules.** Series E = ΣE, r = Σr; parallel 1/r = Σ1/r.

**Worked example.** 4 cells each 1.5 V, 0.5 Ω in series across 4 Ω: I = 6/(4 + 2) = 1 A.

**Common errors**
- Connecting cells in parallel with different emf without considering circulating current.

### 2.10 Kirchhoff's rules

**Definition.** **Junction rule (KCL):** at any junction the algebraic sum of currents is zero (charge conservation). **Loop rule (KVL):** around any closed loop the algebraic sum of potential changes is zero (energy conservation).

**Key facts**
1. Currents entering = currents leaving.
2. Loop: going through a resistor along the current gives −IR; against gives +IR; through a cell from − to + gives +E.
3. Number of independent equations: junction (j−1) and loop for each independent mesh.
4. Basis for the Wheatstone bridge, potentiometer analysis.

**Rules.** ΣI = 0 at a node; ΣE = ΣIR round a loop.

**Worked example.** Loop with a 10 V cell, 2 Ω and 3 Ω in series: 10 − 2I − 3I = 0 ⇒ I = 2 A.

**Common errors**
- Wrong sign conventions around a cell.
- Writing dependent equations.

> **🧠 Mnemonic — Kirchhoff's two laws**
> **"Junction = Charge, Loop = Energy"**
> Junction — conservation of charge (ΣI = 0)
> Loop — conservation of energy (ΣV = 0)
> *Why it sticks:* J-C and L-E pair the rule with the conserved quantity.

### 2.11 Wheatstone bridge

**Definition.** A **Wheatstone bridge** has four resistors P, Q, R, S in a quadrilateral with a galvanometer across one diagonal and a cell across the other. It is **balanced** when no current flows in the galvanometer.

**Key facts**
1. Balance condition: P/Q = R/S.
2. The **metre bridge** is a practical form: with the known R in the left gap and the unknown X in the right gap, X = R(100 − l)/l, where l (cm) is the balance length from the left end.
3. The balance point is independent of the cell's emf; best sensitivity when all four arms are of the same order.
4. The potentiometer compares emfs: E₁/E₂ = l₁/l₂; internal resistance r = R(l₁ − l₂)/l₂.
5. Potentiometer is better than a voltmeter because it draws no current at balance.

**Rules.** P/Q = R/S; X = R(100 − l)/l (known R left, unknown X right).

**Worked example.** In a metre bridge, R = 10 Ω in the left gap, balance at l = 40 cm: X = R(100 − l)/l = 10 × 60/40 = 15 Ω.

**Common errors**
- Applying the balance condition to the wrong arms.
- Forgetting end-corrections in the practical bridge.

---

## Unit III — Magnetic Effects of Current and Magnetism (Moving Charges and Magnetism; Magnetism and Matter)

### 3.1 Concept of magnetic field, Oersted's experiment

**Definition.** A **magnetic field** B is the region around a moving charge or magnet where a force acts on a moving charge or magnetic pole. **Oersted's experiment (1820):** a current-carrying wire deflects a nearby compass needle, showing that electric currents produce magnetic fields.

**Key facts**
1. Unit of B: tesla (T) = N A⁻¹ m⁻¹; 1 gauss = 10⁻⁴ T.
2. Field direction by right-hand thumb rule: thumb along current, curled fingers give field circulation.
3. Reversing the current reverses the deflection.
4. Magnetic field lines of a wire are concentric circles.
5. Earth's field ≈ 3×10⁻⁵ T; bar magnet ≈ 10⁻² T.

**Worked example.** A wire carries current vertically upward; viewed from above the field circulates anticlockwise (thumb up, fingers curl anticlockwise from above).

**Common errors**
- Confusing the field direction with the force direction.
- Using the left hand for field direction.

### 3.2 Biot–Savart law and application to a current-carrying circular loop

**Definition.** **Biot–Savart law:** the field dB due to a current element I dl at a point with position vector r is dB = (μ₀/4π) I dl × r̂ / r².

**Key facts**
1. μ₀ = 4π×10⁻⁷ T m A⁻¹.
2. Circular loop, on axis: B = μ₀IR²/[2(R²+x²)^{3/2}].
3. At the centre of a loop: B = μ₀I/2R; for N turns B = μ₀NI/2R.
4. Arc subtending θ at the centre: B = μ₀Iθ/(4πR).
5. Far on the axis: B = μ₀IA/(2πx³) (like a dipole).
6. Straight wire (finite): B = (μ₀I/4πd)(sin φ₁ + sin φ₂).

**Rules.** dB = (μ₀/4π)(I dl sin θ)/r²; B_centre = μ₀NI/2R.

**Worked example.** 50-turn coil radius 10 cm carrying 2 A: B = μ₀NI/2R = 4π×10⁻⁷ × 50 × 2 / 0.2 = 6.28×10⁻⁴ T.

**Common errors**
- Applying the loop formula at an off-axis point.
- Forgetting N turns.

### 3.3 Ampere's law and applications to an infinitely long straight wire, straight and toroidal solenoid

**Definition.** **Ampere's circuital law:** the line integral of B around any closed path equals μ₀ times the net current threading the path: ∮B·dl = μ₀ I_enc.

**Key facts**
1. Infinite straight wire: B = μ₀I/(2πr).
2. Long solenoid (n turns per unit length): B = μ₀nI inside (uniform), ≈ 0 outside.
3. Toroid (N turns, mean radius r): B = μ₀NI/(2πr) inside the turns; zero in the hollow and outside.
4. Solenoid end: B = μ₀nI/2.
5. Inside a solenoid with soft iron core: B = μ_r μ₀nI.

**Rules.** ∮B·dl = μ₀I; B = μ₀nI (solenoid); B = μ₀NI/2πr (toroid).

**Worked example.** Solenoid, 500 turns, length 25 cm, I = 2 A: n = 2000 m⁻¹; B = 4π×10⁻⁷ × 2000 × 2 = 5.03×10⁻³ T.

**Common errors**
- Using total turns N rather than n = N/l.
- Saying B is zero inside a toroid's core (it is zero only outside and in the hollow).

> **🧠 Mnemonic — Ampere's results**
> **"Wire 2πr, Solenoid n, Toroid N over 2πr"**
> Wire — μ₀I/2πr
> Solenoid — μ₀nI
> Toroid — μ₀NI/2πr
> *Why it sticks:* the "2πr" belongs to the circular symmetric ones (wire, toroid); the straight solenoid has none.

### 3.4 Force on a moving charge in uniform magnetic and electric fields

**Definition.** The **Lorentz force** on a charge q moving with velocity v in electric field E and magnetic field B is F = q(E + v × B).

**Key facts**
1. Magnetic force F = qvB sin θ; perpendicular to v, so does no work and speed is constant.
2. v ⟂ B: circular path of radius r = mv/(qB), period T = 2πm/(qB), frequency ν = qB/(2πm), independent of v.
3. v at angle θ: helical path; pitch = (2πm/qB) v cos θ.
4. Velocity selector: undeflected when qE = qvB, v = E/B.
5. Cyclotron: ν = qB/2πm; K.E. max = q²B²R²/2m.
6. Direction by Fleming's left-hand rule (positive charge).

**Rules.** F = qvB sin θ; r = mv/qB = √(2mK)/qB.

**Worked example.** Proton (m = 1.67×10⁻²⁷ kg) at v = 10⁶ m/s in B = 0.1 T, perpendicular: r = mv/qB = 1.67×10⁻²⁷ × 10⁶ / (1.6×10⁻¹⁹ × 0.1) = 1.67×10⁻²¹ / 1.6×10⁻²⁰ = 0.104 m.

**Common errors**
- Saying the magnetic force changes the speed.
- Reversing direction for negative charges.

### 3.5 Force on a current-carrying conductor

**Definition.** A conductor of length l carrying current I in a magnetic field B experiences F = I(l × B).

**Key facts**
1. Magnitude F = BIl sin θ; maximum when conductor ⟂ B; zero when parallel.
2. Direction by Fleming's left-hand rule (forefinger: field, middle finger: current, thumb: force).
3. Follows from F = qv×B summed over the carriers.
4. Basis of motors and galvanometers.

**Rules.** F = I l × B.

**Worked example.** 20 cm wire with 5 A at 30° to B = 0.4 T: F = 0.4 × 5 × 0.2 × 0.5 = 0.2 N.

**Common errors**
- Using the angle with the wrong vector (θ is between l and B).

> **🧠 Mnemonic — Fleming's left-hand rule**
> **FBI — Force, B-field, I-current**
> F — Thumb: Force (motion)
> B — Forefinger: magnetic field
> I — Middle finger: current
> *Why it sticks:* "FBI" lists the thumb, fore and middle finger in order.

### 3.6 Force between two parallel current-carrying conductors and the definition of the ampere

**Definition.** Parallel conductors with currents in the same direction attract; opposite directions repel. Force per unit length f = μ₀I₁I₂/(2πd).

**Key facts**
1. **Definition of the ampere:** that constant current which, flowing in two infinitely long straight parallel conductors of negligible cross-section placed 1 m apart in vacuum, produces a force of 2×10⁻⁷ N per metre of length between them.
2. Hence μ₀ = 4π×10⁻⁷ N A⁻².
3. Opposite of electrostatics: like currents attract.
4. (Since 2019 the ampere is defined by fixing e, but the textbook definition above is still the one examined.)

**Rules.** F/l = μ₀I₁I₂/2πd.

**Worked example.** I₁ = I₂ = 10 A, d = 5 cm: f = 2×10⁻⁷ × 100 / 0.05 = 4×10⁻⁴ N/m (attractive if same direction).

**Common errors**
- Reversing attract/repel.
- Forgetting the 2 in 2×10⁻⁷ definition.

### 3.7 Torque on a current loop in a magnetic field

**Definition.** A planar loop of N turns, area A, current I in field B experiences torque τ = NIAB sin θ, i.e. τ = m × B, with magnetic moment m = NIA.

**Key facts**
1. No net force in a uniform field; only torque.
2. θ is the angle between the normal to the loop and B.
3. Maximum when the plane is parallel to B (θ = 90°); zero when the plane is perpendicular.
4. Potential energy U = −m·B.
5. Radial field (in a galvanometer) keeps torque constant: τ = NIAB.

**Rules.** τ = NIAB sin θ.

**Worked example.** N = 100, A = 0.02 m², I = 0.5 A, B = 0.2 T, plane parallel to B (θ = 90°): τ = 100 × 0.5 × 0.02 × 0.2 = 0.2 N m.

**Common errors**
- Using the angle between plane and field instead of normal and field.

### 3.8 Moving coil galvanometer — current sensitivity and conversion to ammeter and voltmeter

**Definition.** A **moving coil galvanometer (MCG)** detects small current; the coil in a radial field rotates until NIAB = kφ.

**Key facts**
1. Deflection φ = (NAB/k) I.
2. Current sensitivity I_s = φ/I = NAB/k; voltage sensitivity V_s = φ/V = NAB/(kR_G).
3. Increasing N raises I_s but also resistance, so V_s may not rise.
4. **Ammeter:** low resistance shunt S in parallel: S = I_gG/(I − I_g). Effective resistance ≈ GS/(G+S) (very small).
5. **Voltmeter:** high series resistance R = V/I_g − G.
6. Soft-iron core gives a radial field and increases the field strength.

**Rules.** S = I_gG/(I − I_g); R = V/I_g − G.

**Worked example.** G = 100 Ω, I_g = 2 mA; convert to a 0–2 A ammeter: S = 0.002 × 100 / (2 − 0.002) = 0.2/1.998 = 0.1 Ω. To a 0–10 V voltmeter: R = 10/0.002 − 100 = 4900 Ω.

**Common errors**
- Putting the shunt in series.
- Forgetting to subtract G for the series resistance.

> **🧠 Mnemonic — Ammeter vs voltmeter conversion**
> **"Ammeter = Shunt in Parallel; Voltmeter = Series high R"**
> Ammeter — low shunt in parallel
> Voltmeter — high resistor in series
> *Why it sticks:* an ammeter must let current pass (low R); a voltmeter must hold voltage (high R).

### 3.9 Current loop as a magnetic dipole and its magnetic dipole moment

**Definition.** A current loop behaves as a **magnetic dipole** with moment m = IA (N turns: NIA), directed along the normal by the right-hand rule. Unit A m².

**Key facts**
1. Axial field at large distance: B = μ₀m/(2πx³); equatorial: B = μ₀m/(4πr³).
2. Torque τ = m × B; energy U = −m·B.
3. Orbiting electron: m = −(e/2m_e)L; Bohr magneton μ_B = eħ/(4πm_e) = 9.27×10⁻²⁴ A m².
4. Gyromagnetic ratio e/2m_e = 8.8×10¹⁰ C/kg.

**Rules.** m = NIA; m = (e/2m)L.

**Worked example.** Electron in the Bohr orbit of radius 0.53 Å, frequency 6.6×10¹⁵ Hz: I = e f = 1.6×10⁻¹⁹ × 6.6×10¹⁵ = 1.05×10⁻³ A; A = π(0.53×10⁻¹⁰)² = 8.8×10⁻²¹ m²; m = 9.3×10⁻²⁴ A m².

**Common errors**
- Forgetting N turns in m.
- Giving the direction opposite to the right-hand rule.

### 3.10 Bar magnet as an equivalent solenoid

**Definition.** A bar magnet's field resembles that of a finite solenoid: the north pole corresponds to the face from which field lines emerge.

**Key facts**
1. Magnetic moment m = pole strength × length = m_p(2l).
2. Axial field B = (μ₀/4π)(2m/r³); equatorial field B = (μ₀/4π)(m/r³).
3. Torque in uniform field τ = mB sin θ; U = −mB cos θ.
4. Time period of oscillation: T = 2π√(I/mB).
5. Cutting a bar magnet gives two magnets; poles cannot be isolated (monopoles do not exist) — Gauss's law for magnetism: ∮B·dA = 0.
6. Field lines of B are continuous closed loops.

**Rules.** B_axial = μ₀2m/4πr³; B_eq = μ₀m/4πr³.

**Worked example.** m = 0.5 A m², r = 0.2 m axial: B = 10⁻⁷ × 2 × 0.5 / 0.008 = 1.25×10⁻⁵ T.

**Common errors**
- Believing a broken magnet gives isolated N and S poles.
- Swapping axial and equatorial factors.

### 3.11 Magnetic field lines

**Definition.** **Magnetic field lines** are continuous closed curves whose tangent gives the direction of B at that point.

**Key facts**
1. Emerge from the N pole, enter the S pole outside the magnet; continue S to N inside.
2. Never intersect.
3. Denser lines mean stronger field.
4. Net magnetic flux through a closed surface is zero.
5. Field lines tend to concentrate in a ferromagnetic material (high permeability) and are expelled by a diamagnetic/superconducting body (Meissner effect).
6. Neutral point: where the net horizontal field vanishes.

**Worked example.** Compass needle aligns along the field line; two close lines near the poles imply the strongest field there.

**Common errors**
- Treating them as starting and stopping at poles (they are closed loops).

### 3.12 Magnetic field of the earth — elements

**Definition.** The earth behaves as a magnetic dipole; its field at a place is described by three **magnetic elements**: declination, dip (inclination) and the horizontal component.

**Key facts**
1. **Declination (D):** angle between the geographic and magnetic meridians.
2. **Dip (δ):** angle the total field B_E makes with the horizontal; 0° at the magnetic equator and 90° at the poles.
3. **Horizontal component H = B_E cos δ**, vertical Z = B_E sin δ; tan δ = Z/H; B_E = √(H² + Z²).
4. H ≈ 0.3–0.4 gauss in India.
5. Earth's magnetic south pole lies in the geographic north (the north-seeking pole of a needle points there).
6. Field is not constant; reverses over geological time.

**Rules.** H = B_E cos δ; Z = B_E sin δ; tan δ = Z/H.

**Worked example.** H = 0.3 G, δ = 60°: Z = H tan δ = 0.3 × 1.732 = 0.52 G; B_E = H/cos δ = 0.6 G.

**Common errors**
- Confusing dip with declination.
- Believing the magnetic poles coincide with the geographic poles.

> **🧠 Mnemonic — Earth's magnetic elements**
> **"D-D-H: Declination, Dip, Horizontal"**
> D — Declination (angle with geographic meridian)
> D — Dip (angle with horizontal)
> H — Horizontal component
> *Why it sticks:* a three-letter chain gives the three elements in order.

### 3.13 Diamagnetic, paramagnetic and ferromagnetic substances with examples

**Definition.** Materials are classed by their response to an external field: **diamagnetic** (weakly repelled), **paramagnetic** (weakly attracted), **ferromagnetic** (strongly attracted).

**Key facts**
1. Diamagnetic: χ small negative (−10⁻⁵), μ_r < 1; no permanent dipoles; examples: Bi, Cu, Au, Si, water, N₂, NaCl. Superconductors are perfect diamagnets (χ = −1).
2. Paramagnetic: χ small positive; permanent dipoles randomly oriented; examples: Al, Na, Ca, O₂, Pt, Mn, CuCl₂. Curie's law χ = C/T.
3. Ferromagnetic: χ large positive (10²–10⁵); domains; examples: Fe, Co, Ni, Gd, alnico, permalloy. Above the Curie temperature, becomes paramagnetic.
4. Hysteresis: soft iron — low retentivity, low coercivity (electromagnets, transformer cores); steel — high retentivity and coercivity (permanent magnets).
5. Relations: B = μ₀(H + M); χ = M/H; μ_r = 1 + χ.

**Rules.** μ_r = 1 + χ; M = χH; Curie's law χ = C/T.

**Worked example.** χ = 599: μ_r = 600, μ = 600 μ₀.

**Common errors**
- Saying diamagnetic substances have no response (they do, weakly repelled).
- Thinking paramagnetism is independent of temperature.

> **🧠 Mnemonic — Dia/Para/Ferro**
> **"Dia Dodges, Para Politely, Ferro Fiercely"**
> Dia — repelled weakly, χ < 0
> Para — attracted weakly, χ > 0 small
> Ferro — attracted strongly, χ ≫ 1
> *Why it sticks:* the adverbs scale the strength of response.

---

## Unit IV — Electromagnetic Induction and Alternating Currents

### 4.1 Electromagnetic induction; Faraday's laws; induced emf and current

**Definition.** **Electromagnetic induction** is the production of emf in a circuit when the magnetic flux linked with it changes. Magnetic flux Φ_B = ∫B·dA = BA cos θ; unit weber (Wb) = T m².

**Key facts**
1. **Faraday's first law:** whenever the flux through a circuit changes, an emf is induced.
2. **Second law:** the magnitude of the induced emf equals the rate of change of flux: ε = −N dΦ/dt.
3. Induced current I = ε/R; induced charge q = ΔΦ/R (independent of time taken).
4. Motional emf: ε = Blv for a rod moving ⟂ B; rotating rod of length l: ε = ½Bωl².
5. Flux can change by changing B, A or θ.

**Rules.** ε = −N dΦ/dt; ε = Blv; ε = ½Bl²ω.

**Worked example.** Rod 0.5 m long moves at 4 m/s perpendicular to B = 0.2 T: ε = 0.2 × 0.5 × 4 = 0.4 V.

**Common errors**
- Omitting N for a coil.
- Believing the induced charge depends on how quickly the flux changes.

### 4.2 Lenz's law

**Definition.** **Lenz's law:** the direction of the induced emf/current is such that it opposes the change in flux that produced it. The negative sign in Faraday's law expresses this.

**Key facts**
1. It is a consequence of conservation of energy; if induced effect aided the change, energy would be created from nothing.
2. Magnet's N pole approaching a loop: face near it becomes N (repulsion). Receding: face becomes S (attraction).
3. Flux increasing → induced field opposes (antiparallel); flux decreasing → induced field supports (parallel).
4. Mechanical work done against the opposing force becomes electrical energy.

**Worked example.** Bar magnet N pole moves toward a coil: the coil face nearest it acts as N, so the induced current is anticlockwise as seen from the magnet's side.

**Common errors**
- Saying the induced field opposes the original field itself (it opposes the *change* in flux).

> **🧠 Mnemonic — Lenz's law logic**
> **"Nature opposes Change"**
> Nature — induced field
> opposes — acts against
> Change — the change in flux, not the flux
> *Why it sticks:* inertia of flux — the system resists any change.

### 4.3 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in a bulk conductor when the flux through it changes.

**Key facts**
1. They oppose the change that causes them (Lenz's law) and produce heat.
2. Reduced by laminating the core (thin insulated sheets) in transformers and motors.
3. Uses: induction furnace, magnetic braking in trains, electromagnetic damping in galvanometers, induction (energy) meters, speedometers.
4. Harmful: heat loss in transformer cores.

**Worked example.** A copper plate swung between magnet poles stops quickly, since eddy currents oppose its motion; a slotted plate swings more freely as eddy loops are cut.

**Common errors**
- Thinking eddy currents appear only in loops of wire.

### 4.4 Self and mutual inductance

**Definition.** **Self-inductance (L):** flux linkage per unit current in the same coil, NΦ = LI; emf ε = −L dI/dt. **Mutual inductance (M):** flux linked with coil 2 per unit current in coil 1, Φ₂ = MI₁; ε₂ = −M dI₁/dt. Unit henry (H) = Wb/A = V s/A.

**Key facts**
1. Long solenoid: L = μ₀n²Al (with a core: μ_r μ₀n²Al).
2. Energy stored in an inductor: U = ½LI²; energy density B²/2μ₀.
3. Two coaxial solenoids: M = μ₀n₁n₂πr₁²l.
4. Coupling: M = k√(L₁L₂), 0 ≤ k ≤ 1.
5. Series: L = L₁ + L₂ ± 2M.
6. Inductor opposes change of current (electrical inertia).

**Rules.** ε = −L dI/dt; L = μ₀n²Al; U = ½LI².

**Worked example.** Current in a coil falls from 5 A to 1 A in 0.2 s, L = 0.5 H: |ε| = L ΔI/Δt = 0.5 × 4 / 0.2 = 10 V.

**Common errors**
- Writing L ∝ N instead of N².
- Forgetting the ½ in the energy formula.

### 4.5 Peak and rms value of alternating current and voltage

**Definition.** An **alternating current** varies sinusoidally: i = I₀ sin ωt. The **rms (virtual) value** is the steady current producing the same heat in a resistor: I_rms = I₀/√2 ≈ 0.707 I₀.

**Key facts**
1. V_rms = V₀/√2; mean over a full cycle = 0; mean over a half cycle = 2I₀/π = 0.637 I₀.
2. Household 220 V (rms) has peak 311 V.
3. AC meters read rms values.
4. Frequency f = ω/2π; in India f = 50 Hz.
5. Form factor = I_rms/I_avg(half cycle) = 1.11.

**Rules.** I_rms = I₀/√2; V_rms = V₀/√2.

**Worked example.** V_rms = 220 V ⇒ V₀ = 220√2 = 311 V.

**Common errors**
- Saying the average of AC over a cycle is I₀/√2 (it is zero).

### 4.6 Reactance and impedance

**Definition.** **Reactance** is the opposition of a pure inductor or capacitor to AC. **Impedance Z** is the total opposition of an AC circuit: V_rms = I_rms Z.

**Key facts**
1. Inductive reactance X_L = ωL = 2πfL (rises with f; zero for DC).
2. Capacitive reactance X_C = 1/ωC = 1/(2πfC) (falls with f; infinite for DC).
3. Pure R: V and I in phase. Pure L: current lags V by π/2. Pure C: current leads V by π/2.
4. Units: ohm.
5. Inductor passes DC and blocks high-frequency AC; capacitor blocks DC, passes high-frequency.

**Rules.** X_L = ωL; X_C = 1/ωC.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω. For C = 100 µF: X_C = 1/(2π × 50 × 10⁻⁴) = 31.8 Ω.

**Common errors**
- Writing X_C ∝ f.
- Adding R, X_L and X_C arithmetically.

> **🧠 Mnemonic — Phase in L and C**
> **CIVIL**
> C — in a Capacitor
> I — current (I) leads
> V — voltage (V)
> I — in an
> L — inductor (L)
> V — voltage leads
> L — current (I) lags
> *Why it sticks:* read as C-I-V (current leads voltage in C) and V-I-L (voltage leads current in L).

### 4.7 LCR series circuit (phasors only)

**Definition.** In a series LCR circuit driven by v = V₀ sin ωt, the same current flows through all elements and the voltages add as phasors.

**Key facts**
1. Z = √[R² + (X_L − X_C)²].
2. Phase angle φ: tan φ = (X_L − X_C)/R; current lags if X_L > X_C, leads if X_C > X_L.
3. V = √[V_R² + (V_L − V_C)²].
4. Peak current I₀ = V₀/Z.
5. Phasor diagram: V_R along I; V_L 90° ahead; V_C 90° behind.

**Rules.** Z = √[R² + (ωL − 1/ωC)²].

**Worked example.** R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω: Z = √(9 + 16) = 5 Ω; at 100 V, I = 20 A; tan φ = 4/3 so φ = 53°, current lags.

**Common errors**
- Using Z = R + X_L + X_C.
- Mixing up which of L or C leads.

### 4.8 Resonance

**Definition.** A series LCR circuit is in **resonance** when X_L = X_C; impedance is minimum (Z = R) and current is maximum.

**Key facts**
1. Resonant angular frequency ω₀ = 1/√(LC); f₀ = 1/(2π√(LC)).
2. At resonance, current is in phase with voltage; power factor = 1.
3. Quality factor Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C); bandwidth Δω = R/L = ω₀/Q.
4. High Q means sharp resonance (better selectivity); radio tuning uses variable C.
5. V_L and V_C can exceed the source voltage but cancel each other.

**Rules.** ω₀ = 1/√(LC); Q = ω₀L/R.

**Worked example.** L = 2 mH, C = 8 µF: ω₀ = 1/√(2×10⁻³ × 8×10⁻⁶) = 1/√(1.6×10⁻⁸) = 1/(1.265×10⁻⁴) = 7.9×10³ rad/s; f₀ = 1257 Hz. With R = 10 Ω: Q = 7.9×10³ × 2×10⁻³ / 10 ≈ 1.58.

**Common errors**
- Saying current is minimum at resonance in a series circuit.
- Forgetting 2π when computing f₀.

### 4.9 Power in AC circuits and wattless current

**Definition.** The average power over a cycle is P = V_rms I_rms cos φ; cos φ is the **power factor**.

**Key facts**
1. cos φ = R/Z.
2. Pure R: cos φ = 1. Pure L or C: cos φ = 0 so P = 0.
3. **Wattless (idle) current:** the component I_rms sin φ, which does no work.
4. At resonance cos φ = 1.
5. A low power factor requires more current for a given power, hence heavier line loss.

**Rules.** P = V_rms I_rms cos φ = I_rms² R.

**Worked example.** V = 200 V, I = 5 A, φ = 60°: P = 200 × 5 × 0.5 = 500 W.

**Common errors**
- Writing P = VI for all circuits.

### 4.10 AC generator

**Definition.** An **AC generator (dynamo)** converts mechanical energy into electrical energy by rotating a coil in a magnetic field, using electromagnetic induction.

**Key facts**
1. Emf: ε = NBAω sin ωt, peak ε₀ = NBAω.
2. Parts: armature coil, field magnet, slip rings, brushes, external rotation (water/steam/wind).
3. Frequency of emf equals the rotation frequency.
4. Emf is maximum when the coil plane is parallel to B (flux zero) and zero when perpendicular (flux max).
5. A DC generator uses a split-ring commutator.

**Rules.** ε = NBAω sin ωt.

**Worked example.** N = 100, A = 0.05 m², B = 0.1 T, f = 50 Hz: ε₀ = 100 × 0.1 × 0.05 × 2π × 50 = 157 V.

**Common errors**
- Believing emf is maximum when flux is maximum.

### 4.11 Transformer

**Definition.** A **transformer** raises or lowers AC voltage using mutual induction between a primary and a secondary winding on a common iron core.

**Key facts**
1. V_s/V_p = N_s/N_p = I_p/I_s (ideal).
2. Step-up: N_s > N_p (V up, I down); step-down: N_s < N_p.
3. Efficiency η = output power / input power (typically > 90 %).
4. Losses: copper loss (I²R), iron loss (eddy currents, hysteresis), flux leakage, humming.
5. Remedies: thick copper wire, laminated soft-iron core, good core design.
6. A transformer does not work on DC.
7. Long-distance transmission at high voltage reduces I²R loss.

**Rules.** V_s/V_p = N_s/N_p; V_pI_p = V_sI_s.

**Worked example.** 220 V to 11 V with N_p = 1000: N_s = 1000 × 11/220 = 50 turns. If the secondary current is 10 A, primary current = 10 × 11/220 = 0.5 A.

**Common errors**
- Applying the transformer to DC.
- Claiming a step-up transformer increases power.

---

## Unit V — Electromagnetic Waves

### 5.1 Basic idea of displacement current

**Definition.** The **displacement current** is I_d = ε₀ dΦ_E/dt, the current-like term due to a time-varying electric field, introduced by Maxwell so that Ampere's law holds for a charging capacitor.

**Key facts**
1. Modified Ampere–Maxwell law: ∮B·dl = μ₀(I_c + I_d).
2. Between the plates of a charging capacitor I_c = 0, I_d = I (equal to conduction current in the wire).
3. A changing E field produces a B field; a changing B produces an E field.
4. This symmetry predicts electromagnetic waves.
5. Maxwell's four equations: Gauss (E), Gauss (B), Faraday, Ampere–Maxwell.

**Rules.** I_d = ε₀ dΦ_E/dt.

**Worked example.** Charging a capacitor with I = 2 A in the wire: between the plates conduction current is zero, but displacement current is 2 A, ensuring continuity.

**Common errors**
- Treating displacement current as a flow of real charge.

### 5.2 Electromagnetic waves — characteristics and transverse nature (qualitative)

**Definition.** **Electromagnetic waves** are coupled oscillating electric and magnetic fields propagating through space, produced by accelerated charges.

**Key facts**
1. E ⟂ B ⟂ direction of propagation: transverse; E × B gives the direction.
2. Speed in vacuum c = 1/√(μ₀ε₀) = 3×10⁸ m/s; in a medium v = 1/√(με).
3. E₀/B₀ = c; they are in phase.
4. No medium needed. Not deflected by electric/magnetic fields (uncharged).
5. Carry energy and momentum (p = U/c); intensity I = ½ε₀E₀²c; energy shared equally between E and B: u_E = u_B.
6. Radiation pressure = I/c (absorbing), 2I/c (reflecting).
7. Hertz confirmed their existence (1887).

**Rules.** c = 1/√(μ₀ε₀); E = cB.

**Worked example.** E₀ = 60 V/m: B₀ = 60/(3×10⁸) = 2×10⁻⁷ T.

**Common errors**
- Calling the waves longitudinal.
- Thinking they need a medium.

### 5.3 Electromagnetic spectrum — radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays

**Definition.** The **electromagnetic spectrum** arranges EM waves by wavelength/frequency; all travel at c in vacuum and differ in source and properties.

**Key facts** (increasing frequency, decreasing wavelength)
1. **Radio waves** (> 0.1 m): produced by oscillating circuits; radio/TV, communication.
2. **Microwaves** (1 mm–0.1 m): klystron/magnetron; radar, microwave ovens, satellite links.
3. **Infrared** (700 nm–1 mm): hot bodies, molecular vibrations; heat waves, remote controls, night vision, physiotherapy.
4. **Visible** (400–700 nm): atomic transitions; vision.
5. **Ultraviolet** (1–400 nm): Sun, arcs; LASIK, sterilisation, detection of forged notes, vitamin D; absorbed by ozone.
6. **X-rays** (10⁻³–10 nm): fast electrons striking metal targets; medical imaging, crystal structure, airport security.
7. **Gamma rays** (< 10⁻³ nm): radioactive nuclei; cancer therapy, sterilisation, nuclear studies.

**Rules.** c = νλ; E = hν.

**Worked example.** 100 MHz FM radio: λ = c/ν = 3×10⁸ / 10⁸ = 3 m (radio region).

**Common errors**
- Putting UV between IR and visible.
- Thinking X-rays and gamma rays differ in speed.

> **🧠 Mnemonic — EM spectrum order (low to high frequency)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio waves
> M — Microwaves
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* a silly story, same order as the spectrum from long to short wavelength.

---

## Unit VI — Optics (Ray Optics and Optical Instruments; Wave Optics)

### 6.1 Reflection at spherical mirrors, mirror formula

**Definition.** A **spherical mirror** reflects light from a part of a sphere; focal length f = R/2 for paraxial rays. The **mirror formula** relates object distance u, image distance v and f.

**Key facts**
1. Cartesian sign convention: distances measured from the pole; the direction of incident light is positive; heights above the axis are positive.
2. Concave mirror: f negative; convex mirror: f positive.
3. Linear magnification m = h′/h = −v/u.
4. Concave mirror forms real/inverted images for u beyond f, a virtual/erect/magnified image for u < f. Convex always gives virtual, erect, diminished image.
5. Spherical aberration reduced by using parabolic mirrors.

**Rules.** 1/v + 1/u = 1/f; f = R/2; m = −v/u.

**Worked example.** Concave mirror f = −15 cm, object at u = −20 cm: 1/v = 1/f − 1/u = −1/15 + 1/20 = (−4 + 3)/60 = −1/60, v = −60 cm (real, in front); m = −v/u = −(−60)/(−20) = −3 (inverted, three times magnified).

**Common errors**
- Dropping signs (u is negative for real objects).
- Using f positive for concave mirrors.

### 6.2 Refraction of light, total internal reflection and its applications, optical fibres

**Definition.** **Refraction** is the bending of light at the interface of two media. **Snell's law:** n₁ sin i = n₂ sin r. **Refractive index** n = c/v.

**Key facts**
1. Light entering a denser medium bends toward the normal; v and λ decrease, frequency unchanged.
2. **Total internal reflection (TIR)** occurs when light passes from denser to rarer medium at an angle of incidence above the critical angle: sin i_c = n₂/n₁ = 1/n (rarer = air).
3. Conditions: denser → rarer; i > i_c.
4. Applications: diamond brilliance (n = 2.42, i_c = 24.4°), totally reflecting prisms (i_c of glass ≈ 42°), mirage, looming, optical fibres.
5. **Optical fibre:** a thin glass core (high n) with cladding (lower n); signals travel by repeated TIR with negligible loss; used in communication and endoscopy.
6. Real depth/apparent depth = n.

**Rules.** n = sin i/sin r; sin i_c = 1/n.

**Worked example.** Glass n = 1.5: sin i_c = 1/1.5 = 0.667, i_c ≈ 41.8°.

**Common errors**
- Thinking TIR can occur from rarer to denser.
- Stating that frequency changes in refraction.

> **🧠 Mnemonic — Conditions of TIR**
> **"Dense to Rare, Angle Above Critical"**
> Dense to Rare — travel from denser to rarer medium
> Angle Above — incidence angle larger than critical
> *Why it sticks:* two conditions, both must hold, otherwise light just refracts out.

### 6.3 Refraction at spherical surfaces

**Definition.** For a spherical surface of radius R separating media n₁ and n₂, with a point object at u, the image forms at v where n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. Derived for paraxial rays with the Cartesian sign convention.
2. Magnification m = (n₁ v)/(n₂ u).
3. For a plane surface (R → ∞): n₂/v = n₁/u, so apparent depth = real depth / n.
4. Basis of the lens-maker's formula (applied twice).

**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Worked example.** Air to glass (n = 1.5), R = +20 cm, object at u = −100 cm: 1.5/v = (1.5 − 1)/20 + 1/(−100) = 0.025 − 0.01 = 0.015, v = 100 cm (real image on the far side).

**Common errors**
- Wrong sign of R (R is positive when the centre of curvature lies on the side of the refracted light).
- Swapping n₁ and n₂.

### 6.4 Lenses, thin lens formula, lensmaker's formula

**Definition.** A **thin lens** has thickness negligible compared to its radii. **Thin lens formula:** 1/v − 1/u = 1/f. **Lensmaker's formula** gives f from geometry and material.

**Key facts**
1. Convex lens: f positive; concave: f negative.
2. Lensmaker: 1/f = (n − 1)(1/R₁ − 1/R₂) with sign convention; n is the relative index n_lens/n_medium.
3. In a denser medium, f increases (a glass lens in water has f about 4 times larger).
4. Magnification m = v/u.
5. Convex lens: real inverted image for u beyond f; virtual erect magnified for u < f; at u = 2f image is the same size.
6. Concave lens always gives virtual, erect, diminished images.

**Rules.** 1/v − 1/u = 1/f; 1/f = (n − 1)(1/R₁ − 1/R₂).

**Worked example.** Biconvex lens n = 1.5, R₁ = +20 cm, R₂ = −20 cm: 1/f = 0.5 × (1/20 + 1/20) = 0.05; f = 20 cm. Object at u = −30 cm: 1/v = 1/20 − 1/30 = 1/60; v = 60 cm, m = v/u = −2.

**Common errors**
- Using the mirror formula sign (1/v + 1/u) for lenses.
- Forgetting R₂ is negative for a biconvex lens.

### 6.5 Magnification, power of a lens, combination of thin lenses in contact

**Definition.** The **power** of a lens P = 1/f (f in metres); unit dioptre (D). Convex positive, concave negative.

**Key facts**
1. Lenses in contact: P = P₁ + P₂ + …; 1/f = 1/f₁ + 1/f₂.
2. Equivalent magnification m = m₁ × m₂.
3. Combination of convex and concave of equal f has zero power (no focusing).
4. Two thin lenses separated by d: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).
5. Magnification of lens m = h′/h = v/u.

**Rules.** P = 1/f; P_total = ΣPᵢ.

**Worked example.** f₁ = +20 cm and f₂ = −50 cm in contact: P = 5 − 2 = +3 D; f = 33.3 cm.

**Common errors**
- Using f in cm to compute dioptres.

### 6.6 Refraction through a prism

**Definition.** A **prism** deviates light through the angle of deviation δ, which depends on the angle of incidence.

**Key facts**
1. δ = (i + e) − A; r₁ + r₂ = A.
2. **Minimum deviation:** i = e, r₁ = r₂ = A/2; the ray passes parallel to the base inside.
3. n = sin[(A + δ_m)/2] / sin(A/2).
4. For a thin prism (small A): δ = (n − 1)A.
5. Dispersion: violet deviates most, red least; angular dispersion = (n_v − n_r)A.
6. i–δ graph is U-shaped with a minimum.

**Rules.** n = sin[(A + δ_m)/2]/sin(A/2); δ = (n − 1)A.

**Worked example.** A = 60°, δ_m = 30°: n = sin 45° / sin 30° = 0.707/0.5 = 1.414.

**Common errors**
- Using the thin-prism formula for A = 60°.
- Stating that red is deviated more than violet.

### 6.7 Microscopes and astronomical telescopes (reflecting and refracting) and their magnifying powers

**Definition.** Optical instruments increase the visual angle subtended by an object. **Magnifying power (angular magnification)** m = β/α.

**Key facts**
1. Simple microscope (near point D = 25 cm): m = 1 + D/f (image at D); m = D/f (image at infinity).
2. Compound microscope: m = m_o m_e; with final image at D: m = (v_o/|u_o|)(1 + D/f_e); at infinity (normal adjustment): m ≈ (L/f_o)(D/f_e), L = tube length.
3. Refracting astronomical telescope: normal adjustment m = f_o/f_e; tube length = f_o + f_e. With final image at D: m = (f_o/f_e)(1 + f_e/D).
4. Reflecting telescope (Newtonian/Cassegrain): large concave mirror as the objective; no chromatic aberration, lighter mounts, brighter images, free of spherical aberration if parabolic.
5. Resolving power of telescope ∝ aperture D_a / 1.22λ.
6. Objective of a microscope has small f and aperture; telescope's objective has large f and aperture.

**Rules.** m_telescope = f_o/f_e; m_microscope ≈ (L/f_o)(D/f_e).

**Worked example.** Telescope f_o = 100 cm, f_e = 5 cm: m = 20, tube length = 105 cm.

**Common errors**
- Interchanging f_o and f_e.
- Using the compound microscope formula for a telescope.

### 6.8 Huygens' principle, reflection and refraction of plane waves at a plane surface using wavefronts

**Definition.** A **wavefront** is the locus of points oscillating in the same phase. **Huygens' principle:** every point on a wavefront acts as a source of secondary wavelets spreading with the wave speed; the new wavefront is the forward envelope of these wavelets.

**Key facts**
1. Rays are perpendicular to wavefronts.
2. Shapes: point source → spherical; distant source → plane; line source → cylindrical.
3. Wave speed in a medium v = c/n; frequency unchanged; λ = λ₀/n.
4. In refraction, the wavefront bends because the part entering the denser medium slows first.
5. Limitation: the simple construction does not explain why there is no backward-travelling wave (this needs the obliquity factor).

**Worked example.** A plane wavefront striking glass (n = 1.5): the speed drops from 3×10⁸ to 2×10⁸ m/s; λ falls to 2/3 of its vacuum value.

**Common errors**
- Thinking the frequency changes with the medium.

### 6.9 Proof of the laws of reflection and refraction using Huygens' principle

**Definition.** The laws follow by constructing the secondary wavelets from a plane wavefront striking a plane surface.

**Key facts**
1. **Reflection:** Plane wavefront AB meets the surface at A; during the time τ that B travels to C (BC = vτ), the wavelet from A grows to a radius AE = vτ. Triangles ABC and AEC are congruent (right-angled, common hypotenuse AC, BC = AE), hence i = r. Incident ray, reflected ray and normal lie in one plane.
2. **Refraction:** BC = v₁τ in medium 1 while the wavelet from A travels AE = v₂τ in medium 2. sin i = BC/AC = v₁τ/AC; sin r = AE/AC = v₂τ/AC. Therefore sin i/sin r = v₁/v₂ = n₂/n₁ (Snell's law).
3. If v₂ < v₁ (denser medium), r < i: the ray bends toward the normal.
4. Also shows that in a lens, the central part of a plane wave is delayed more, giving convergence.

**Rules.** i = r; sin i/sin r = v₁/v₂ = n₂/n₁.

**Worked example.** Light travels from air (c) into water (3c/4): sin i/sin r = c/(3c/4) = 4/3 = n.

**Common errors**
- Incorrectly stating sin i/sin r = v₂/v₁.

### 6.10 Young's double slit experiment and expression for fringe width; coherent sources and sustained interference of light

**Definition.** **Interference** is the redistribution of intensity when two coherent waves superpose. **Young's double slit experiment (YDSE)**: light from a single source illuminates two close slits S₁, S₂ (separation d); a screen at distance D shows alternate bright and dark fringes.

**Key facts**
1. Path difference at point P (distance y from the centre): Δx = yd/D.
2. Bright fringes: Δx = nλ ⇒ y_n = nλD/d. Dark: Δx = (n + ½)λ ⇒ y = (n + ½)λD/d.
3. **Fringe width** β = λD/d (same for bright and dark; equally spaced).
4. Intensity I = 4I₀cos²(φ/2); for unequal intensities I_max/I_min = (√I₁ + √I₂)²/(√I₁ − √I₂)².
5. **Coherent sources:** constant phase difference; **sustained interference** requires coherent, nearly monochromatic sources, equal amplitudes for good contrast, and small separation d.
6. Two independent sources (e.g. two bulbs) are incoherent since atoms emit with random phases.
7. In water: λ → λ/n so β → β/n. White light gives a white central fringe with coloured edges.
8. A thin transparent sheet (thickness t, index n) placed over one slit shifts the whole pattern towards that slit by (n − 1)tD/d.

**Rules.** β = λD/d; y_n = nλD/d; I = 4I₀cos²(φ/2).

**Worked example.** λ = 600 nm, d = 1 mm, D = 1.5 m: β = 600×10⁻⁹ × 1.5 / 10⁻³ = 9×10⁻⁴ m = 0.9 mm. Distance of the 3rd bright fringe = 3β = 2.7 mm.

**Common errors**
- Saying fringe width depends on the order n.
- Using two separate lamps as coherent sources.

> **🧠 Mnemonic — YDSE fringe width**
> **"β = λD/d: Lambda Dee over dee"**
> λ — wavelength (more λ, wider fringes)
> D — screen distance (more D, wider)
> d — slit gap (more d, narrower)
> *Why it sticks:* fringes spread when you go farther or use longer waves, and squeeze when slits move apart.

### 6.11 Diffraction due to a single slit, width of central maximum

**Definition.** **Diffraction** is the bending of light around obstacles/apertures of size comparable to the wavelength. For a single slit of width a, a central bright maximum is flanked by weaker maxima and minima.

**Key facts**
1. Minima at a sin θ = nλ (n = ±1, ±2, …).
2. Secondary maxima at a sin θ ≈ (n + ½)λ; their intensity falls rapidly.
3. Angular half-width of the central maximum θ = λ/a; **linear width** = 2λD/a (screen at distance D).
4. Central maximum is twice as wide as the secondary maxima and much brighter.
5. A narrower slit gives a wider central maximum; reducing a to λ makes it fill the screen.
6. Fresnel distance: z_F = a²/λ; ray optics holds for distances less than this.
7. Differences from interference: diffraction fringes have unequal width and intensity.
8. Resolving power of a telescope: θ_min = 1.22λ/D_a.

**Rules.** a sin θ = nλ (minima); width = 2λD/a.

**Worked example.** λ = 500 nm, a = 0.2 mm, D = 2 m: width = 2 × 500×10⁻⁹ × 2 / 2×10⁻⁴ = 1×10⁻² m = 1 cm.

**Common errors**
- Using the maxima condition for the minima.
- Believing a wider slit gives a wider central maximum.

---

## Unit VII — Dual Nature of Radiation and Matter

### 7.1 Dual nature of radiation

**Definition.** Radiation shows **wave nature** (interference, diffraction, polarisation) and **particle nature** (photoelectric effect, Compton effect); this wave–particle duality is the dual nature.

**Key facts**
1. Light's energy is carried in quanta (photons), E = hν = hc/λ, p = h/λ.
2. Photon: rest mass zero, speed c, uncharged, not deflected by fields.
3. Electron emission methods: thermionic, field (cold) emission, photoelectric emission.
4. Work function φ₀: minimum energy to remove an electron from the metal surface (eV); typical values: Cs 2.14 eV, Na 2.75 eV, Cu 4.65 eV, Pt 5.65 eV.
5. 1 eV = 1.6×10⁻¹⁹ J; hc = 1240 eV nm.

**Rules.** E = hν = 1240/λ(nm) eV; p = h/λ.

**Worked example.** Photon energy for λ = 620 nm: E = 1240/620 = 2.0 eV.

**Common errors**
- Treating wave and particle nature as visible in the same experiment.

### 7.2 Photoelectric effect — Hertz and Lenard's observations

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of suitable frequency falls on it. Hertz (1887) noticed it; Hallwachs and Lenard studied it quantitatively.

**Key facts** (experimental laws)
1. Below a **threshold frequency** ν₀ no emission occurs, however intense the light.
2. Above ν₀, emission is instantaneous (< 10⁻⁹ s).
3. Photocurrent (saturation) is proportional to the intensity of light (for ν > ν₀).
4. Maximum kinetic energy of photoelectrons depends on frequency, not on intensity; K_max rises linearly with ν.
5. **Stopping potential V₀**: the retarding voltage that just stops the fastest electron: eV₀ = K_max. V₀ independent of intensity.
6. Wave theory fails: it predicts dependence on intensity, no threshold and a time delay.

**Rules.** eV₀ = K_max; saturation current ∝ intensity.

**Worked example.** Stopping potential 1.5 V: K_max = 1.5 eV = 2.4×10⁻¹⁹ J.

**Common errors**
- Saying more intensity means higher electron energy (it means more electrons).
- Saying a very intense red light will always eject electrons from a metal with a threshold in the violet.

> **🧠 Mnemonic — Photoelectric facts**
> **"Frequency picks the Energy, Intensity picks the Count"**
> Frequency — decides K_max and V₀ (threshold)
> Intensity — decides number of electrons (current)
> *Why it sticks:* the colour sets how hard each hit is; brightness sets how many hits.

### 7.3 Einstein's photoelectric equation

**Definition.** **Einstein's photoelectric equation:** hν = φ₀ + K_max, i.e. the photon energy is used partly to free the electron (work function) and the rest becomes its kinetic energy.

**Key facts**
1. K_max = hν − φ₀ = h(ν − ν₀); threshold ν₀ = φ₀/h.
2. eV₀ = hν − φ₀: graph of V₀ versus ν is a straight line with slope h/e and intercept on the ν-axis ν₀ (Millikan's experiment determined h).
3. Graph of K_max versus ν: slope h, same for all metals; intercept on the energy axis = −φ₀.
4. Threshold wavelength λ₀ = hc/φ₀.
5. Explains all observed facts: threshold, instantaneous emission, K_max independent of intensity.

**Rules.** hν = φ₀ + ½mv²_max; eV₀ = hν − φ₀.

**Worked example.** Light of 4.14 eV photon energy falls on a metal of φ₀ = 2.14 eV: K_max = 2.00 eV, V₀ = 2.0 V. Threshold λ₀ = 1240/2.14 = 579 nm.

**Common errors**
- Forgetting that K_max, not the average K.E., is given.
- Using the slope of V₀–ν as h instead of h/e.

### 7.4 Particle nature of light

**Definition.** Light behaves as a stream of particle-like quanta, **photons**, each with energy E = hν and momentum p = h/λ = hν/c.

**Key facts**
1. Energy of a photon is independent of the intensity; intensity ∝ number of photons per second per area.
2. Photon collisions with electrons conserve energy and momentum (Compton scattering confirms this).
3. Photons are electrically neutral, with E² = p²c² (rest mass zero).
4. Rate of photons N = P/hν.
5. Photon pressure on a perfectly absorbing surface = I/c.

**Rules.** E = hν; p = h/λ = E/c.

**Worked example.** A 100 W source emits λ = 600 nm light: E = 1240/600 = 2.07 eV = 3.3×10⁻¹⁹ J; N = 100/3.3×10⁻¹⁹ ≈ 3×10²⁰ photons/s (assuming all power is light).

**Common errors**
- Saying a photon of greater intensity has more energy.

### 7.5 Matter waves — wave nature of particles, de Broglie relation

**Definition.** **de Broglie hypothesis (1924):** a moving particle has an associated wave of wavelength λ = h/p = h/mv.

**Key facts**
1. For a particle of kinetic energy K: λ = h/√(2mK).
2. Charged particle accelerated through V: λ = h/√(2mqV). Electron: λ = 12.27/√V Å (V in volts) ≈ 1.227/√V nm.
3. Proton/α-particle shorter λ than electron at the same V (heavier).
4. Wavelength of macroscopic objects is negligible (cricket ball ≈ 10⁻³⁴ m) — wave nature unobservable.
5. **Davisson–Germer experiment (1927):** diffraction of electrons by a Ni crystal confirmed matter waves (peak at 54 V and 50°).
6. Matter waves are not electromagnetic; they depend on particle mass and velocity.
7. Basis of the electron microscope.

**Rules.** λ = h/p = h/√(2mK) ; λ_e = 12.27/√V Å.

**Worked example.** Electron accelerated through 150 V: λ = 12.27/√150 = 12.27/12.25 ≈ 1.0 Å. A 0.1 kg ball at 10 m/s: λ = 6.63×10⁻³⁴ / 1 = 6.6×10⁻³⁴ m (undetectable).

**Common errors**
- Applying the photon formula p = E/c to an electron.
- Using K.E. in eV without converting to joules.

---

## Unit VIII — Atoms and Nuclei

### 8.1 Alpha-particle scattering experiment

**Definition.** The **Geiger–Marsden experiment (1909, under Rutherford)** fired α-particles at a thin gold foil (~10⁻⁷ m) and observed their scattering.

**Key facts**
1. Most α-particles passed undeviated: most of the atom is empty.
2. A small fraction (~1 in 8000) was deflected through large angles; some (≈ 1 in 10⁴) were reflected back at > 90°: a concentrated, massive, positive centre.
3. Impact parameter b relates to deflection: small b → large deflection.
4. Distance of closest approach r₀ = (1/4πε₀)(2Ze²)/K.
5. Nuclear size ~10⁻¹⁵ m; atomic size ~10⁻¹⁰ m.
6. Thomson's plum-pudding model could not explain large-angle scattering.

**Rules.** r₀ = 2kZe²/K_α.

**Worked example.** 5.5 MeV α on gold (Z = 79): r₀ = 9×10⁹ × 2 × 79 × (1.6×10⁻¹⁹)² / (5.5 × 1.6×10⁻¹³) = 9×10⁹ × 158 × 2.56×10⁻³⁸ / 8.8×10⁻¹³ ≈ 4.1×10⁻¹⁴ m.

**Common errors**
- Saying most α-particles were reflected back.

### 8.2 Rutherford's model of the atom

**Definition.** **Rutherford's nuclear model:** the atom has a tiny, dense, positively charged **nucleus** containing nearly all the mass, with electrons revolving around it in orbits under Coulomb attraction.

**Key facts**
1. Nuclear radius ~10⁻¹⁵ m; atom ~10⁻¹⁰ m.
2. Centripetal force provided by electrostatic force: mv²/r = kZe²/r².
3. Limitations: (i) an accelerating electron should radiate and spiral into the nucleus (atom unstable); (ii) it predicts a continuous spectrum, whereas atoms give line spectra.
4. Led to Bohr's postulates.
5. Energy of the electron: K = kZe²/2r, U = −kZe²/r, E = −kZe²/2r.

**Worked example.** Total energy E = −K: for hydrogen (r = 0.53 Å) E = −13.6 eV, K = +13.6 eV, U = −27.2 eV.

**Common errors**
- Writing E = +K.

### 8.3 Bohr model and energy levels

**Definition.** **Bohr model (1913) postulates:** (i) electrons move in certain stable circular orbits without radiating; (ii) the allowed orbits have angular momentum L = nh/2π; (iii) radiation is emitted/absorbed when an electron jumps between orbits: hν = E_i − E_f.

**Key facts**
1. Radius: rₙ = n²a₀/Z, a₀ = 0.529 Å.
2. Speed: vₙ = Z e²/(2ε₀ n h) = (Z/n) × 2.19×10⁶ m/s.
3. Energy: Eₙ = −13.6 Z²/n² eV (hydrogen: −13.6, −3.4, −1.51, −0.85 eV for n = 1, 2, 3, 4).
4. Ground state n = 1; ionisation energy of hydrogen = 13.6 eV; first excitation energy = 10.2 eV.
5. Time period Tₙ ∝ n³; frequency ∝ 1/n³.
6. Angular momentum quantised in units of h/2π.
7. Valid for hydrogen-like (one-electron) species H, He⁺, Li²⁺.
8. Limitations: fails for multi-electron atoms, no fine structure, no intensities.
9. de Broglie explanation: 2πr = nλ (standing wave).

**Rules.** mvr = nh/2π; Eₙ = −13.6Z²/n² eV; rₙ = 0.529 n²/Z Å.

**Worked example.** For He⁺ (Z = 2), n = 2: E = −13.6 × 4/4 = −13.6 eV; r = 0.529 × 4/2 = 1.058 Å.

**Common errors**
- Using the formula for atoms with more than one electron.
- Forgetting Z² in energy and Z in radius.

> **🧠 Mnemonic — Bohr scaling with n**
> **"r grows n², E shrinks 1/n², v shrinks 1/n"**
> r — ∝ n²
> E — ∝ −1/n² (less negative with n)
> v — ∝ 1/n
> *Why it sticks:* outer orbits are huge, slow and loosely bound.

### 8.4 Hydrogen spectrum

**Definition.** The **hydrogen spectrum** consists of line series produced when the electron falls from a higher level n_i to a lower level n_f: 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹ (Rydberg constant).

**Key facts**
1. **Lyman** (n_f = 1): ultraviolet.
2. **Balmer** (n_f = 2): visible (Hα = 656 nm, from n = 3 → 2).
3. **Paschen** (n_f = 3): infrared.
4. **Brackett** (n_f = 4): infrared. **Pfund** (n_f = 5): infrared.
5. Series limit: n_i = ∞; longest-wavelength line: n_i = n_f + 1.
6. Number of lines from level n to ground: n(n − 1)/2.
7. Emission lines are bright; absorption lines are dark at the same wavelengths.

**Rules.** 1/λ = R(1/n_f² − 1/n_i²); hν = E_i − E_f.

**Worked example.** Longest Lyman line (2 → 1): 1/λ = R(1 − 1/4) = 0.75 × 1.097×10⁷ ⇒ λ = 121.5 nm. Shortest Balmer line (limit): 1/λ = R/4 ⇒ λ = 364.6 nm.

**Common errors**
- Putting Balmer in the infrared.
- Taking the number of lines from n as n − 1 (it is n(n − 1)/2 if all transitions are allowed).

> **🧠 Mnemonic — Hydrogen series in order**
> **"Little Boys Prefer Bright Pink"**
> L — Lyman (n_f = 1, UV)
> B — Balmer (n_f = 2, visible)
> P — Paschen (n_f = 3, IR)
> B — Brackett (n_f = 4, IR)
> P — Pfund (n_f = 5, IR)
> *Why it sticks:* five words, five series in order of final level 1 to 5.

### 8.5 Composition and size of the nucleus

**Definition.** The nucleus contains **protons and neutrons** (nucleons). **Atomic number Z** = number of protons; **mass number A** = protons + neutrons; neutron number N = A − Z.

**Key facts**
1. Atomic mass unit: 1 u = 1/12 of the mass of ¹²C = 1.66×10⁻²⁷ kg = 931.5 MeV/c².
2. Isotopes: same Z, different A (¹H, ²H, ³H); isobars: same A; isotones: same N.
3. Nuclear radius R = R₀A^{1/3}, R₀ ≈ 1.2×10⁻¹⁵ m (1.2 fm).
4. Nuclear volume ∝ A; hence density ρ ≈ 2.3×10¹⁷ kg/m³, independent of A.
5. Neutron discovered by Chadwick (1932); proton mass 1.00728 u, neutron 1.00867 u.
6. Mass of an electron 9.1×10⁻³¹ kg ≈ 1/1836 of a proton.

**Rules.** R = R₀A^{1/3}; ρ = 3m/(4πR₀³) (constant).

**Worked example.** Radius of ²⁷Al: R = 1.2 × 27^{1/3} = 1.2 × 3 = 3.6 fm. Ratio of radii of A = 8 and A = 64 nuclei = 8^{1/3} : 64^{1/3} = 2 : 4 = 1 : 2.

**Common errors**
- Thinking nuclear density depends on mass number.
- Counting electrons in the mass number.

### 8.6 Nuclear force

**Definition.** The **nuclear force** is the strong attractive force that binds nucleons inside the nucleus, overcoming Coulomb repulsion between protons.

**Key facts**
1. Strongest known interaction at ~1 fm (about 100× the electromagnetic force).
2. Short range (~2–3 fm); negligible beyond; attractive at 0.8–2 fm; strongly repulsive below ~0.8 fm.
3. Charge independent: n–n, p–p and n–p forces are nearly equal.
4. Saturated: a nucleon interacts only with its neighbours — hence binding energy ∝ A.
5. Spin-dependent, non-central, not given by an inverse-square law.
6. Mediated by exchange of π-mesons (pions).
7. Potential-energy curve: minimum at ≈ 0.8 fm.

**Worked example.** Within 1 fm, nuclear force between two protons ≈ 100 times the Coulomb repulsion; beyond about 10 fm it is practically zero while Coulomb force persists.

**Common errors**
- Calling the nuclear force a long-range force.
- Saying it depends on charge.

### 8.7 Mass–energy relation, mass defect

**Definition.** **Einstein's mass–energy relation:** E = mc². **Mass defect** Δm = (Zm_p + (A − Z)m_n) − M_nucleus; the **binding energy** is E_b = Δm c².

**Key facts**
1. 1 u ↔ 931.5 MeV.
2. Binding energy is the energy needed to break the nucleus into free nucleons.
3. The nuclear mass is always less than the sum of nucleon masses.
4. Atomic masses (including electrons) can be used, with H atom mass replacing proton mass.
5. The Q-value of a reaction = (m_reactants − m_products)c²; positive for exothermic.

**Rules.** Δm = Zm_p + (A − Z)m_n − M; E_b = Δm × 931.5 MeV.

**Worked example.** Deuteron: m_p = 1.00728 u, m_n = 1.00867 u, m_d = 2.01355 u. Δm = 2.01595 − 2.01355 = 0.00240 u; E_b = 0.00240 × 931.5 = 2.24 MeV.

**Common errors**
- Using atomic masses for one side and nuclear masses for the other without correcting for electrons.
- Forgetting to multiply by 931.5.

### 8.8 Nuclear fission and fusion

**Definition.** **Fission** is the splitting of a heavy nucleus (e.g. ²³⁵U) into two lighter nuclei with release of energy and neutrons. **Fusion** is the combination of two light nuclei into a heavier one with release of energy.

**Key facts**
1. Fission: ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV (per fission); the neutrons sustain a chain reaction (multiplication factor k = 1 for a steady reactor, > 1 for a bomb).
2. Reactor: fuel, moderator (heavy water/graphite to slow neutrons to thermal speed), control rods (Cd/B absorb neutrons), coolant, shielding.
3. Fusion: ²H + ²H → ³He + n + 3.27 MeV; ²H + ³H → ⁴He + n + 17.6 MeV; the stellar proton–proton cycle: 4¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV.
4. Fusion needs very high temperature (~10⁷–10⁸ K) to overcome Coulomb repulsion: thermonuclear reaction.
5. Energy per unit mass is larger for fusion than for fission.
6. Fission occurs because heavy nuclei have lower BE/nucleon than medium ones; fusion because light nuclei do.
7. Fission products are radioactive (waste); fusion is cleaner.

**Rules.** Q = (Δm)c².

**Worked example.** Energy from 1 kg ²³⁵U at 200 MeV per atom: atoms = (1000/235) × 6.02×10²³ = 2.56×10²⁴; E = 2.56×10²⁴ × 200 × 1.6×10⁻¹³ = 8.2×10¹³ J.

**Common errors**
- Thinking fusion occurs at room temperature.
- Interchanging the roles of moderator and control rods.

> **🧠 Mnemonic — Reactor parts**
> **"Fuel Makes Chain; Control Cuts; Coolant Carries"**
> Fuel — U-235 / Pu-239
> Moderator — slows neutrons
> Control rods — absorb neutrons
> Coolant — removes heat
> *Why it sticks:* each part has a verb starting with its first letter.

### 8.9 Binding energy per nucleon and its variation with mass number

**Definition.** **Binding energy per nucleon** = E_b/A, a measure of the stability of the nucleus.

**Key facts**
1. Graph: rises rapidly for light nuclei, with peaks at ⁴He (7.1 MeV), ¹²C, ¹⁶O; reaches a broad maximum ≈ 8.7–8.8 MeV near A = 56 (⁵⁶Fe); then slowly falls to ≈ 7.6 MeV at A = 238.
2. Roughly constant (≈ 8 MeV) between A = 30 and 170 — evidence for saturation of nuclear forces.
3. Fusion of light nuclei (A < 56) and fission of heavy nuclei (A > 56) both move toward higher BE/nucleon, releasing energy.
4. Light nuclei have low values because of surface effects; heavy ones because of Coulomb repulsion.
5. ²H: 1.1 MeV/nucleon; ³H: 2.8; ⁴He: 7.07.

**Worked example.** Fission of A = 240 (7.6 MeV/nucleon) into two A = 120 (8.5 MeV/nucleon): energy ≈ 240 × (8.5 − 7.6) = 216 MeV.

**Common errors**
- Putting the peak at uranium or hydrogen.
- Equating high binding energy with high BE per nucleon.

### 8.10 Radioactivity (supplementary; not listed in the syllabus table)

**Definition.** **Radioactivity** is the spontaneous disintegration of unstable nuclei with emission of α, β or γ radiation.

**Key facts**
1. Decay law: N = N₀e^{−λt}; activity R = λN; half-life T½ = 0.693/λ; mean life τ = 1/λ = 1.44 T½.
2. α decay: Z falls by 2, A by 4 (stopping power high, range low). β⁻: neutron → proton + e⁻ + ν̄ (Z + 1). β⁺: proton → neutron + e⁺ + ν. γ: A and Z unchanged.
3. Penetration: α < β < γ; ionising power reverse.
4. Units: becquerel (1 decay/s); curie = 3.7×10¹⁰ Bq.
5. N = N₀(½)^{t/T½}.

> ⚠️ Unverified — radioactivity (decay law, α–β–γ) was removed from the rationalised Class 12 Nuclei chapter; it is included here because it remains in NEET/JEE scope and in earlier editions. Confirm whether the board examines it.

**Worked example.** T½ = 10 min; fraction left after 30 min = (½)³ = 1/8.

**Common errors**
- Using T½ and τ interchangeably.

---

## Unit IX — Electronic Devices (Semiconductor Electronics: Materials, Devices and Simple Circuits)

### 9.1 Energy bands in conductors, semiconductors and insulators (qualitative)

**Definition.** In a solid the energy levels of electrons merge into **bands**: a filled **valence band (VB)** and an empty or partly filled **conduction band (CB)**, separated by the **forbidden gap** E_g.

**Key facts**
1. **Conductors:** VB and CB overlap or CB partly filled; E_g = 0.
2. **Semiconductors:** small gap — Si 1.1 eV, Ge 0.7 eV; at 0 K they behave as insulators.
3. **Insulators:** large gap E_g > 3 eV (diamond ≈ 5.4 eV).
4. Resistivity: conductors 10⁻² –10⁻⁸ Ω m; semiconductors 10⁻⁵–10⁶; insulators 10¹¹–10¹⁹.
5. Resistivity of semiconductors decreases with temperature (negative α).
6. Electrons and holes both carry current in semiconductors.

**Worked example.** Light of wavelength λ ≤ 1240/E_g nm can excite electrons across the gap: for Si, λ ≤ 1127 nm.

**Common errors**
- Saying Ge has a larger gap than Si.

### 9.2 Intrinsic and extrinsic semiconductors — p-type and n-type

**Definition.** An **intrinsic semiconductor** is pure (Si, Ge) with n_e = n_h = n_i. An **extrinsic semiconductor** is doped with impurity to increase conductivity.

**Key facts**
1. **n-type:** doped with pentavalent atoms (P, As, Sb) — donors; majority carriers: electrons; minority: holes.
2. **p-type:** doped with trivalent atoms (B, Al, In, Ga) — acceptors; majority carriers: holes.
3. Both remain electrically neutral.
4. Mass-action: n_e n_h = n_i².
5. Doping ratio ~1 part in 10⁶–10⁸.
6. Donor level lies just below the CB; acceptor level lies just above the VB.
7. Current I = I_e + I_h; conductivity σ = e(n_eμ_e + n_hμ_h).

**Worked example.** n_i = 1.5×10¹⁶ m⁻³ and donor-doped n_e = 5×10²² m⁻³: n_h = n_i²/n_e = 2.25×10³² / 5×10²² = 4.5×10⁹ m⁻³.

**Common errors**
- Saying p-type is positively charged (it is neutral).
- Mixing donor with trivalent atoms.

> **🧠 Mnemonic — Doping**
> **"Penta-N, Tri-P"**
> Penta — pentavalent (5 valence) → n-type (electron majority)
> Tri — trivalent (3 valence) → p-type (hole majority)
> *Why it sticks:* Penta has the extra electron (Negative carriers, n-type); Tri is one short, so the missing electron is a Positive hole (p-type).

### 9.3 p-n junction

**Definition.** A **p-n junction** is formed when a p-type and an n-type semiconductor are joined in one crystal.

**Key facts**
1. Diffusion of electrons (n→p) and holes (p→n) leaves behind immobile ions forming the **depletion region**.
2. Drift current opposes the diffusion current; at equilibrium they balance.
3. **Barrier potential** (~0.7 V Si, ~0.3 V Ge) with the n side positive.
4. Depletion width ~µm; electric field ~10⁶ V/m.
5. Forward bias (p to +, n to −): depletion width and barrier shrink; reverse bias: both widen.

**Worked example.** Doping a Si junction at 300 K gives V_B ≈ 0.7 V across a depletion width of ~1 µm: E ≈ 0.7/10⁻⁶ = 7×10⁵ V/m.

**Common errors**
- Saying the depletion region contains free carriers.

### 9.4 Semiconductor diode — I–V characteristics in forward and reverse bias

**Definition.** A **semiconductor diode** is a p-n junction with two terminals.

**Key facts**
1. Forward bias: current is negligible until the **knee (threshold) voltage** (~0.7 V for Si, 0.3 V for Ge), then rises sharply; mA range.
2. Reverse bias: very small leakage current (µA, nA) due to minority carriers, nearly constant until **breakdown**.
3. Dynamic resistance r = ΔV/ΔI: small in forward, large (~10⁶ Ω) in reverse.
4. Diode symbol: arrow points from p to n (conventional current direction).
5. Diode is non-ohmic.

**Worked example.** A Si diode changes current from 10 mA to 20 mA when the voltage changes by 0.2 V: r = 0.2/0.01 = 20 Ω.

**Common errors**
- Saying a diode conducts in reverse bias.

### 9.5 Application of a junction diode as a rectifier

**Definition.** A **rectifier** converts AC to DC using the one-way conduction of a diode.

**Key facts**
1. **Half-wave:** one diode conducts during positive half cycles; output frequency = input frequency; ripple high.
2. **Full-wave:** two diodes with a centre-tapped transformer (or four in a bridge); output frequency = 2 × input frequency (100 Hz for 50 Hz mains).
3. A filter (capacitor/inductor) smoothens the pulsating DC.
4. Average (DC) value: half-wave I_dc = I₀/π, full-wave 2I₀/π.
5. Efficiency: half-wave 40.6 %, full-wave 81.2 % (ideal).

**Worked example.** A 50 Hz supply to a full-wave rectifier gives ripple of 100 Hz; half-wave gives 50 Hz.

**Common errors**
- Stating output frequency for the full-wave rectifier is 50 Hz.

### 9.6 Special purpose p-n junction diodes — LED, photodiode, solar cell and Zener diode, and their characteristics

**Definition.** Special diodes are p-n junctions designed for light emission/detection, power generation or voltage regulation.

**Key facts**
1. **LED:** heavily doped, forward-biased; electron–hole recombination emits photons, hν ≈ E_g; made from GaAs, GaAsP, GaP (not Si/Ge, which are indirect-gap); colour depends on E_g; threshold voltage 1.5–3 V; low power, fast, long life.
2. **Photodiode:** reverse-biased; photons with hν ≥ E_g create electron–hole pairs; reverse current increases with intensity; used as a light detector.
3. **Solar cell:** no external bias; photovoltaic action; photon generation of pairs, emf ≈ 0.5–0.8 V; large-area p-n junction; I–V in the fourth quadrant; materials Si, GaAs, CdTe.
4. **Zener diode:** heavily doped, sharp reverse-breakdown at Zener voltage V_z (tunnelling for V_z < 5 V, avalanche above); used in reverse bias for regulation.
5. LED and solar cell: forward and photovoltaic; photodiode and Zener: reverse.

**Worked example.** An LED that emits λ = 620 nm needs E_g ≈ 1240/620 = 2.0 eV (red).

**Common errors**
- Biasing an LED in reverse or a photodiode in forward.

> **🧠 Mnemonic — Biasing of special diodes**
> **"LED Forward, Photo Reverse, Solar None, Zener Reverse"**
> LED — forward bias
> Photodiode — reverse bias
> Solar cell — no bias (generates emf)
> Zener — reverse bias (breakdown)
> *Why it sticks:* LED lights when forward; the other detector and regulator are held back.

### 9.7 Zener diode as a voltage regulator

**Definition.** A **Zener voltage regulator** keeps the load voltage nearly constant despite variation of input voltage or load current, using the constant voltage drop V_z in breakdown.

**Key facts**
1. Connection: series resistor R_s from the unregulated supply; the Zener (reverse-biased, cathode to +) in parallel with the load R_L.
2. Operation: if input rises, Zener current rises and the extra drop appears across R_s; V_z, hence the load voltage, stays constant.
3. I_s = I_z + I_L; R_s = (V_in − V_z)/(I_z + I_L).
4. Regulation works while Zener current stays between I_min and I_max (Zener power P_z = V_zI_z ≤ rated).

**Rules.** V_out = V_z; I_s = I_z + I_L.

**Worked example.** V_in = 15 V, V_z = 9 V, I_L = 20 mA, I_z = 10 mA: R_s = (15 − 9)/(0.030) = 200 Ω.

**Common errors**
- Connecting the Zener in series with the load or in forward bias.
- Forgetting the load current when computing R_s.

---

## Practicals (30 marks, external) — brief revision

### P.1 Experiments and activities

**Definition.** The board practical comprises two experiments (7 + 7), record (5), project (3) and viva (8).

**Key facts**
1. Section A: resistivity by metre bridge; Ohm's law/unknown resistance; potentiometer (emf comparison or internal resistance); galvanometer resistance by half-deflection and conversion to ammeter/voltmeter; identification of diode, LED, resistor, capacitor via a multimeter.
2. Section B: focal length of concave mirror and convex lens (u–v method); focal length of concave lens; refractive index of a glass slab and a prism (i–δ curve); characteristics of a p-n diode (forward/reverse) and a Zener diode.
3. Precautions: tight connections, zero error, parallax avoidance.

**Common errors**
- Not noting the zero error of the instrument.
- Plotting forward and reverse characteristics on the same current scale (mA and µA).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Methods of charging | FCI — Friction, Conduction, Induction | F — Friction (both bodies get opposite charge); C — Conduction (contact; same sign); I — Induction (no contact; opposite sign) |
| 2 | Coulomb's law shape | "Product over distance-squared" | q₁q₂ — product of charges on top; r² — separation squared below |
| 3 | Properties of field lines | SENN — Start, End, No-cross, No-loop | S — Start on +ve; E — End on −ve; N — No crossing; N — No closed loops |
| 4 | Axial vs equatorial | "Axial Twice, Equatorial Opposite" | Axial — 2kp/r³, same direction as p; Equatorial — kp/r³, opposite to p |
| 5 | Gauss results | "Wire 1/r, Sheet constant, Shell 1/r², Inside zero" | Wire — λ/2πε₀r (1/r); Sheet — σ/2ε₀ (const); Shell outside — kq/r² (1/r²); Shell inside — 0 |
| 6 | Conductor in electrostatics | "Zero inside, Surface charge, Same V, Perpendicular out" | Zero — E = 0 inside; Surface — charge only on surface; Same V — equipotential body; Perpendicular — E normal to surface |
| 7 | Dielectric insertion: V or Q constant | "Battery ON: V stays; OFF: Q stays" | ON — V constant; Q, U increase K times; OFF — Q constant; V, E, U decrease by K |
| 8 | Capacitors vs resistors | "Capacitors are the opposite of resistors" | Series — reciprocal sum for C (add directly for R); Parallel — direct sum for C (reciprocal for R) |
| 9 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 10 | Kirchhoff's two laws | "Junction = Charge, Loop = Energy" | Junction — conservation of charge (ΣI = 0); Loop — conservation of energy (ΣV = 0) |
| 11 | Ampere's results | "Wire 2πr, Solenoid n, Toroid N over 2πr" | Wire — μ₀I/2πr; Solenoid — μ₀nI; Toroid — μ₀NI/2πr |
| 12 | Fleming's left-hand rule | FBI — Force, B-field, I-current | F — Thumb: Force (motion); B — Forefinger: magnetic field; I — Middle finger: current |
| 13 | Ammeter vs voltmeter conversion | "Ammeter = Shunt in Parallel; Voltmeter = Series high R" | Ammeter — low shunt in parallel; Voltmeter — high resistor in series |
| 14 | Earth's magnetic elements | "D-D-H: Declination, Dip, Horizontal" | D — Declination (angle with geographic meridian); D — Dip (angle with horizontal); H — Horizontal component |
| 15 | Dia/Para/Ferro | "Dia Dodges, Para Politely, Ferro Fiercely" | Dia — repelled weakly, χ < 0; Para — attracted weakly, χ > 0 small; Ferro — attracted strongly, χ ≫ 1 |
| 16 | Lenz's law logic | "Nature opposes Change" | Nature — induced field; opposes — acts against; Change — the change in flux, not the flux |
| 17 | Phase in L and C | CIVIL | C — in a Capacitor; I — current (I) leads; V — voltage (V); I — in an; L — inductor (L); V — voltage leads; L — current (I) lags |
| 18 | EM spectrum order (low to high frequency) | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio waves; M — Microwaves; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma rays |
| 19 | Conditions of TIR | "Dense to Rare, Angle Above Critical" | Dense to Rare — travel from denser to rarer medium; Angle Above — incidence angle larger than critical |
| 20 | YDSE fringe width | "β = λD/d: Lambda Dee over dee" | λ — wavelength (more λ, wider fringes); D — screen distance (more D, wider); d — slit gap (more d, narrower) |
| 21 | Photoelectric facts | "Frequency picks the Energy, Intensity picks the Count" | Frequency — decides K_max and V₀ (threshold); Intensity — decides number of electrons (current) |
| 22 | Bohr scaling with n | "r grows n², E shrinks 1/n², v shrinks 1/n" | r — ∝ n²; E — ∝ −1/n² (less negative with n); v — ∝ 1/n |
| 23 | Hydrogen series in order | "Little Boys Prefer Bright Pink" | L — Lyman (n_f = 1, UV); B — Balmer (n_f = 2, visible); P — Paschen (n_f = 3, IR); B — Brackett (n_f = 4, IR); P — Pfund (n_f = 5, IR) |
| 24 | Reactor parts | "Fuel Makes Chain; Control Cuts; Coolant Carries" | Fuel — U-235 / Pu-239; Moderator — slows neutrons; Control rods — absorb neutrons; Coolant — removes heat |
| 25 | Doping | "Penta-N, Tri-P" | Penta — pentavalent (5 valence) → n-type (electron majority); Tri — trivalent (3 valence) → p-type (hole majority) |
| 26 | Biasing of special diodes | "LED Forward, Photo Reverse, Solar None, Zener Reverse" | LED — forward bias; Photodiode — reverse bias; Solar cell — no bias (generates emf); Zener — reverse bias (breakdown) |

---

## Sources
- NCERT, *Physics* Part I and Part II, Class XII (rationalised edition) — https://ncert.nic.in/textbook.php
- CBSE Senior Secondary Curriculum (Class XII Physics 042) — https://cbseacademic.nic.in/
- Parent syllabus: `../LA_Class-12_Science-PCM.md` §3.1
