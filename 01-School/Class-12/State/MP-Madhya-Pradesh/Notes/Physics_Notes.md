---
notes_for: school|MP|Class-12|Science-PCB
notes_for_also: school|MP|Class-12|Science-PCM  # identical NCERT content shared with the PCM syllabus
board: MPBSE (Madhya Pradesh Board of Secondary Education, Bhopal; NCERT-based)
level: Class 12 (Senior Secondary / HSSC Board)
subject: Physics (भौतिक शास्त्र)
textbook: Physics Part I and Part II — Textbook for Class XII (NCERT; MP Text Book Corporation edition)
session: 2026-27
mnemonic_count: 29
last_written: 2026-10-18
---

# MPBSE Class 12 Science (PCB) — Physics: Complete Study Notes

*Based on the syllabus in `../MP_Class-12_Science-PCB.md`, section 4.2 · Textbook: Physics Part I and Part II — Textbook for Class XII (NCERT; MP Text Book Corporation edition)*

> ⚠️ Unverified — MPBSE publishes the weightage at unit/block level only; sub-topic headings below follow the semicolon-separated sub-topic list in the parent syllabus, expanded chapter-wise per the NCERT rationalised textbook. Confirm any MP-specific deletions (e.g. reduced portions announced mid-session) against the current MPBSE circular.

## How to use these notes

Each of the 14 chapters is a `##` section; each sub-topic in the parent syllabus sub-topic coverage has its own `###` heading in syllabus order, with Definition, Key facts, Rules, Worked example, Common errors and (where there is a list or sequence) a 🧠 mnemonic. All mnemonics are collected in the Master List at the end. Constants used: e = 1.6×10⁻¹⁹ C, k = 1/(4πε₀) = 9×10⁹ N m² C⁻², ε₀ = 8.85×10⁻¹² C² N⁻¹ m⁻², μ₀ = 4π×10⁻⁷ T m A⁻¹, c = 3×10⁸ m s⁻¹, h = 6.63×10⁻³⁴ J s, mₑ = 9.1×10⁻³¹ kg, 1 u = 931.5 MeV/c².

---

## Chapter 1 — Electric Charges and Fields

### 1.1 Conservation and quantisation of charge

**Definition.** **Conservation of charge:** the total (algebraic) charge of an isolated system is constant. **Quantisation:** the charge on any body is an integral multiple of the elementary charge, q = ne.

**Key facts**
1. e = 1.6×10⁻¹⁹ C; n is an integer (positive or negative).
2. Charge is additive (scalar) and invariant with speed.
3. Like charges repel, unlike attract. Charging by friction, conduction, induction.
4. Quarks carry ±e/3, ±2e/3 but are never isolated, so e remains the practical unit.
5. At the macroscopic scale (1 µC = 10⁻⁶ C) quantisation is not noticeable.

**Rules.** q = ±ne. Charge is conserved in all processes, including pair production and annihilation.

**Worked example.** A body has 5×10¹² excess electrons. q = −ne = −5×10¹² × 1.6×10⁻¹⁹ = −8×10⁻⁷ C.

**Common errors**
- Saying charge is created by rubbing; it is only transferred.
- Mass change on charging is negligible but non-zero (electrons have mass).

### 1.2 Coulomb's law

**Definition.** **Coulomb's law:** the electrostatic force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance, acting along the line joining them.

**Key facts**
1. F = k q₁q₂ / r², k = 1/(4πε₀) = 9×10⁹ N m² C⁻² in vacuum.
2. In a medium of relative permittivity ε_r (dielectric constant K): F = F_vac / K.
3. Obeys Newton's third law; central force; conservative.
4. Electrostatic force is ~10³⁶ times stronger than gravitation between two protons.
5. 1 coulomb is the charge that exerts 9×10⁹ N on an equal charge 1 m away.

**Rules.** Vector form: F₁₂ = k q₁q₂ r̂₂₁ / r². Valid for point charges at rest.

**Worked example.** Two 2 µC charges are 30 cm apart. F = 9×10⁹ × (2×10⁻⁶)² / (0.3)² = 9×10⁹ × 4×10⁻¹² / 0.09 = 0.4 N (repulsive).

**Common errors**
- Using distance in cm without converting to m.
- Forgetting that the sign of the product gives only attraction/repulsion; magnitude uses |q|.

### 1.3 Superposition

**Definition.** The **principle of superposition:** the net force on a charge due to several charges is the vector sum of the forces due to each charge separately, unaffected by the presence of others.

**Key facts**
1. F_net = F₁ + F₂ + … (vector sum).
2. Holds for fields as well: E = ΣEᵢ.
3. For continuous distributions, sum becomes an integral over dq.

**Rules.** Resolve forces into components, add components, then find magnitude √(Fx²+Fy²).

**Worked example.** Three equal charges q at the corners of an equilateral triangle of side a: force on one is √3·kq²/a² along the bisector, since two forces kq²/a² at 60° give 2·(kq²/a²)cos30°.

**Common errors**
- Adding magnitudes instead of vectors.
- Wrong direction for the force from a negative charge.

### 1.4 Electric field and field lines

**Definition.** **Electric field** at a point is the force per unit positive test charge placed there: E = F/q₀ (as q₀→0). **Field lines** are curves whose tangent gives the direction of E.

**Key facts**
1. Unit: N C⁻¹ = V m⁻¹. Point charge: E = kq/r².
2. Lines start from positive, end on negative charges (or infinity).
3. Lines never intersect, never form closed loops in electrostatics.
4. Density of lines is proportional to field strength; lines are perpendicular to a conductor's surface.
5. Lines have a tendency to contract along their length and repel laterally.

**Rules.** F = qE. For a system, E = Σ kqᵢ r̂ᵢ / rᵢ².

**Worked example.** E at 0.5 m from a 5 µC charge: 9×10⁹ × 5×10⁻⁶ / 0.25 = 1.8×10⁵ N C⁻¹.

**Common errors**
- Thinking field lines are paths of charges (only true for straight lines starting from rest).
- Drawing intersecting lines.

> **🧠 Mnemonic — Properties of field lines**
> **"SPIN-C"**
> S — Start on positive, end on negative
> P — Perpendicular to conductor surface
> I — Never Intersect
> N — No closed loops
> C — Closer lines mean stronger field
> *Why it sticks:* a field line "spins" out of a charge but never crosses itself.

### 1.5 Electric dipole and its field

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q × 2a, directed from −q to +q.

**Key facts**
1. Unit: C m. Net charge zero.
2. Axial point (r ≫ a): E = 2kp / r³, along p.
3. Equatorial point: E = kp / r³, opposite to p.
4. Dipole field falls as 1/r³ (faster than point charge 1/r²).
5. Axial field is twice the equatorial field at the same distance.

**Rules.** E_axial = (1/4πε₀) 2p/r³; E_equatorial = −(1/4πε₀) p/r³.

**Worked example.** p = 4×10⁻⁹ C m; E on the axis at r = 0.3 m: 2 × 9×10⁹ × 4×10⁻⁹ / 0.027 = 72/0.027 ≈ 2.7×10³ N C⁻¹.

**Common errors**
- Using 1/r² for a dipole field.
- Wrong direction of p (it points from negative to positive).

### 1.6 Torque on a dipole in a uniform field

**Definition.** In a uniform field a dipole experiences zero net force but a **torque** τ = p × E.

**Key facts**
1. τ = pE sinθ, θ = angle between p and E.
2. Maximum (pE) at θ = 90°; zero at θ = 0° (stable) and 180° (unstable).
3. In a non-uniform field there is also a net force.
4. Potential energy U = −pE cosθ.

**Rules.** τ = p × E (vector); work to rotate from θ₁ to θ₂ = pE(cosθ₁ − cosθ₂).

**Worked example.** p = 2×10⁻⁸ C m in E = 5×10⁴ N/C at 30°: τ = 2×10⁻⁸ × 5×10⁴ × 0.5 = 5×10⁻⁴ N m.

**Common errors**
- Claiming a net force exists in a uniform field.
- Mixing up stable (θ = 0) and unstable (θ = 180°) equilibrium.

### 1.7 Electric flux

**Definition.** **Electric flux** through a surface is the surface integral of the field: Φ = ∫E·dS = EA cosθ for a uniform field.

**Key facts**
1. Scalar; unit N m² C⁻¹ (V m).
2. Area vector is along the outward normal; flux out of a closed surface is positive.
3. Flux is maximum when E is normal to the surface, zero when parallel.
4. Net flux through a closed surface in a uniform field is zero.

**Rules.** Φ = E·A = EA cosθ.

**Worked example.** E = 200 N/C, area 0.5 m², normal at 60° to the field: Φ = 200 × 0.5 × 0.5 = 50 N m²/C.

**Common errors**
- Taking θ as the angle between E and the surface instead of the normal.

### 1.8 Gauss's theorem and applications to an infinite line, infinite plane sheet and thin spherical shell

**Definition.** **Gauss's theorem:** the net flux through any closed surface equals 1/ε₀ times the net charge enclosed: ∮E·dS = q_enc/ε₀.

**Key facts**
1. Flux depends only on enclosed charge, not on the shape of the surface or charge position inside.
2. Useful for symmetric charge distributions (choose a Gaussian surface).
3. **Infinite line (λ per length):** E = λ/(2πε₀r), cylindrical surface.
4. **Infinite plane sheet (σ):** E = σ/(2ε₀), independent of distance; near a conductor surface E = σ/ε₀.
5. **Thin spherical shell (radius R, charge q):** outside E = kq/r² (as if at centre); on the surface E = kq/R²; inside E = 0.
6. Two oppositely charged parallel plates: E = σ/ε₀ between, zero outside.

**Rules.** Choose a surface where E is constant or perpendicular/parallel to dS.

**Worked example.** Infinite line with λ = 2×10⁻⁶ C/m, r = 0.4 m: E = 2kλ/r = 2 × 9×10⁹ × 2×10⁻⁶ / 0.4 = 9×10⁴ N C⁻¹.

**Common errors**
- Including charges outside the surface in q_enc (they contribute to E but not to net flux).
- Thinking E inside a hollow charged shell is non-zero.

> **🧠 Mnemonic — Gauss results**
> **"LPS: Line 2, Plane half, Shell zero"**
> L — Line: E = λ/(2πε₀r)
> P — Plane: E = σ/2ε₀
> S — Shell: zero inside, kq/r² outside
> *Why it sticks:* line has the "2" in the denominator with r, plane splits half, shell keeps its inside empty.

---

## Chapter 2 — Electrostatic Potential and Capacitance

### 2.1 Potential difference

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point. **Potential difference** V_B − V_A = W_AB/q is the work done per unit charge in moving it from A to B.

**Key facts**
1. Unit: volt = J C⁻¹. Scalar.
2. E = −dV/dr; E points in the direction of decreasing potential.
3. 1 eV = 1.6×10⁻¹⁹ J.
4. Electrostatic force is conservative: work is path independent.

**Rules.** W = q(V_B − V_A). For a uniform field V = Ed.

**Worked example.** Work to move 2 µC across 100 V: W = 2×10⁻⁶ × 100 = 2×10⁻⁴ J.

**Common errors**
- Treating potential as a vector.
- Believing E = 0 means V = 0 (e.g. inside a shell V is constant but non-zero).

### 2.2 Potential due to a point charge, dipole and system of charges

**Definition.** Potential due to a point charge: V = kq/r. Due to a dipole: V = kp cosθ/r² (r ≫ a). For a system, V = Σ kqᵢ/rᵢ.

**Key facts**
1. Potential of a point charge falls as 1/r; dipole as 1/r².
2. On the equatorial line of a dipole, V = 0 (θ = 90°).
3. On the axis: V = ±kp/r².
4. Potential of a shell: kq/r outside; kq/R inside and on the surface (constant).

**Rules.** Add algebraically with signs.

**Worked example.** Charges +4 µC and −2 µC at 1 m and 2 m from P: V = 9×10⁹(4×10⁻⁶/1 − 2×10⁻⁶/2) = 9×10⁹ × 3×10⁻⁶ = 2.7×10⁴ V.

**Common errors**
- Adding potentials as vectors or ignoring signs.

### 2.3 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface over which the potential is the same at every point.

**Key facts**
1. No work is done in moving a charge along it.
2. Electric field is perpendicular to it everywhere.
3. Two equipotential surfaces never intersect.
4. Point charge: concentric spheres; uniform field: parallel planes.
5. Closer surfaces mean stronger field. Conductor surface is equipotential.

**Rules.** E = −dV/dn, directed from higher to lower potential.

**Worked example.** Moving a charge between two points on the same equipotential: W = q × 0 = 0.

**Common errors**
- Drawing equipotentials parallel to field lines.

### 2.4 Potential energy of a system of charges and of a dipole in an electrostatic field

**Definition.** The **potential energy of a system of charges** is the work done in assembling them from infinity: U = Σ kqᵢqⱼ/rᵢⱼ over pairs.

**Key facts**
1. Two charges: U = kq₁q₂/r. Three: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₃q₁/r₃₁).
2. Dipole in uniform E: U = −p·E = −pE cosθ.
3. U is lowest at θ = 0 (stable), highest at θ = 180°.
4. Charge q in external potential V: U = qV.

**Rules.** Count each pair once.

**Worked example.** Charges +1 µC, +1 µC, −1 µC at the corners of a 1 m side triangle: U = 9×10⁹×10⁻¹²(1 −1 −1) = −9×10⁻³ J.

**Common errors**
- Counting pairs twice; omitting signs of charges.

### 2.5 Conductors and insulators

**Definition.** **Conductors** have free charges (electrons) which move under a field; **insulators** have almost no free charges.

**Key facts (electrostatics of conductors)**
1. Inside a conductor E = 0 (static).
2. Surface E is normal to the surface, E = σ/ε₀.
3. Net charge resides on the surface.
4. Potential is constant throughout and on the surface.
5. **Electrostatic shielding:** a cavity inside a conductor is free of field.
6. Charge density is greater at sharp points (corona discharge, lightning arrester).

**Rules.** Excess charge → surface only; the field in a cavity with no charge is zero.

**Worked example.** A hollow metal sphere has 6 µC on it; field at the centre = 0 and potential everywhere inside = kq/R.

**Common errors**
- Believing potential inside a conductor is zero.

> **🧠 Mnemonic — Conductor in electrostatics**
> **"E-ZIP"**
> E — field Everywhere inside is Zero
> Z — Zero field in a cavity (shielding)
> I — charge Is on the surface
> P — Potential constant, Points sharper → more charge density
> *Why it sticks:* a conductor "zips" its inside shut to the field.

### 2.6 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulating material that develops induced dipole moment in an external field. **Polarisation** P is the dipole moment per unit volume.

**Key facts**
1. **Polar** molecules (H₂O, HCl) have permanent dipoles which align; **non-polar** (O₂, N₂) get induced dipoles.
2. Induced surface charges produce a field opposite to the applied field: E = E₀/K.
3. Dielectric constant K = ε/ε₀ = C/C₀ > 1 (metal: K → ∞).
4. Dielectric strength: maximum field before breakdown.

**Rules.** E_in = E₀ − E_induced = E₀/K.

**Worked example.** E₀ = 6×10⁴ V/m, K = 6: E inside = 10⁴ V/m.

**Common errors**
- Thinking a dielectric allows current; it only polarises.

### 2.7 Capacitors and capacitance

**Definition.** A **capacitor** is two conductors separated by an insulator that stores charge/energy. **Capacitance** C = Q/V.

**Key facts**
1. Unit: farad (F) = C V⁻¹; µF = 10⁻⁶ F, pF = 10⁻¹² F.
2. Depends only on geometry and medium, not on Q or V.
3. Isolated sphere: C = 4πε₀R.

**Rules.** C = Q/V; Q on either plate (magnitude).

**Worked example.** 5 µF at 12 V: Q = 5×10⁻⁶ × 12 = 6×10⁻⁵ C.

**Common errors**
- Saying C depends on charge given.

### 2.8 Parallel-plate capacitor with and without dielectric

**Definition.** Two parallel plates, each of area A, separated by d.

**Key facts**
1. Vacuum: C₀ = ε₀A/d.
2. Full dielectric: C = Kε₀A/d = KC₀.
3. Conducting slab of thickness t (d → d − t): C = ε₀A/(d − t).
4. Dielectric slab thickness t: C = ε₀A / [d − t + t/K].
5. Battery connected: V constant, Q → KQ₀. Battery removed: Q constant, V → V₀/K, U → U₀/K.

**Rules.** E between plates = σ/ε₀ (vacuum), σ/(Kε₀) in dielectric.

**Worked example.** A = 0.01 m², d = 1 mm: C₀ = 8.85×10⁻¹² × 0.01/10⁻³ = 8.85×10⁻¹¹ F; with K = 5, C = 4.4×10⁻¹⁰ F.

**Common errors**
- Not distinguishing "battery connected" from "disconnected" before inserting a dielectric.

### 2.9 Combination of capacitors

**Definition.** Capacitors may be connected in **series** (same charge) or **parallel** (same voltage).

**Key facts**
1. Parallel: C_eq = C₁ + C₂ + …; V same, Q divides.
2. Series: 1/C_eq = 1/C₁ + 1/C₂ + …; Q same, V divides.
3. Two in series: C = C₁C₂/(C₁ + C₂).
4. Series reduces C; parallel increases it (opposite to resistors).

**Rules.** Opposite to resistors: capacitors in parallel add.

**Worked example.** 3 µF and 6 µF in series: 3×6/9 = 2 µF; in parallel: 9 µF.

**Common errors**
- Using resistor formulas directly.

### 2.10 Energy stored

**Definition.** The energy stored in a charged capacitor is the work done in charging it.

**Key facts**
1. U = ½QV = ½CV² = Q²/(2C).
2. Energy density u = ½ε₀E² (vacuum) per unit volume.
3. When two capacitors share charge, energy lost as heat: ΔU = C₁C₂(V₁−V₂)²/[2(C₁+C₂)].
4. With a battery, energy supplied is QV; half stored, half dissipated.

**Rules.** U = ½CV².

**Worked example.** 10 µF at 200 V: U = ½ × 10⁻⁵ × 4×10⁴ = 0.2 J.

**Common errors**
- Using U = QV (this is battery work, not stored energy).

> **🧠 Mnemonic — Capacitor energy forms**
> **"Half Cee Vee Squared"**
> ½QV = ½CV² = Q²/2C
> *Why it sticks:* the half always appears; only one of Q, C, V is squared.

---

### 2.11 Free and bound charges

**Definition.** **Free charges** are charges that can move through the material under an applied field (conduction electrons in a metal); **bound charges** are charges held within atoms or molecules that can only be displaced slightly (electrons and nuclei of a dielectric).

**Key facts**
1. Conductors have abundant free charges; insulators (dielectrics) have almost none.
2. In an external field a conductor's free charges redistribute until the net internal field is zero.
3. In a dielectric the bound charges do not leave; they form dipoles (polarisation), and a net bound surface charge appears on the faces.
4. The induced bound charges set up a field opposite to the applied field, so the net field inside is reduced to E = E₀/K.

**Rules.** Net field in dielectric E = E₀ − E_induced = E₀/K, where K is the dielectric constant; for a conductor K → ∞ (E = 0 inside).

**Worked example.** A slab with K = 4 is placed in a field E₀ = 2000 V/m. Net field inside = 2000/4 = 500 V/m; induced field = 2000 − 500 = 1500 V/m.

**Common errors**
- Saying a dielectric has zero field inside (that is true only for a conductor).
- Thinking bound charges can be drawn out as current.

> **🧠 Mnemonic — Free vs bound charges**
> **FREE-MOVE, BOUND-BOUND**
> FREE — conductors: charges move
> BOUND — dielectrics: charges only shift (form dipoles)
> *Why it sticks:* bound charges are 'tied' to the atom like a dog on a leash; they stretch but cannot leave.

## Chapter 3 — Current Electricity

### 3.1 Electric current, drift velocity, mobility

**Definition.** **Current** I = dq/dt is the rate of flow of charge. **Drift velocity** v_d is the average velocity acquired by free electrons under an electric field. **Mobility** µ = v_d/E.

**Key facts**
1. Unit ampere (C s⁻¹); scalar.
2. I = nAev_d (n = free electron density, A = area).
3. v_d ~ 10⁻⁴ m/s although electrons' thermal speed is ~10⁵ m/s.
4. v_d = eEτ/m, τ = relaxation time; µ = eτ/m, unit m² V⁻¹ s⁻¹.
5. Conventional current is opposite to electron flow.

**Rules.** v_d = −eEτ/m; I = neAv_d.

**Worked example.** Copper wire, A = 1 mm², I = 3 A, n = 8.5×10²⁸ m⁻³: v_d = 3/(8.5×10²⁸ × 10⁻⁶ × 1.6×10⁻¹⁹) = 2.2×10⁻⁴ m/s.

**Common errors**
- Thinking the bulb lights only after electrons travel the whole wire; the field propagates at ~c.

### 3.2 Ohm's law

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is proportional to the potential difference across it: V = IR.

**Key facts**
1. R = ρl/A, unit ohm (Ω).
2. Microscopic form: J = σE.
3. Valid for metals at constant T; not for diodes, thermistors, electrolytes.
4. R = m/(ne²τ) × l/A.

**Rules.** V = IR; series R = ΣRᵢ; parallel 1/R = Σ1/Rᵢ.

**Worked example.** Wire of 5 Ω carries 2 A: V = 10 V.

**Common errors**
- Calling V = IR a universal definition of resistance (it defines R, but constancy is Ohm's law).

### 3.3 V-I characteristics (linear and non-linear)

**Definition.** The **V-I characteristic** is the graph of V against I. **Ohmic** conductors give a straight line; **non-ohmic** do not.

**Key facts**
1. Metals (constant T): linear, slope = R.
2. Non-linear: diode, thermistor, filament lamp, electrolytes, vacuum tubes.
3. Filament bulb: curve bends because R rises with T.
4. Negative-temperature-coefficient (NTC) thermistor: R falls with T.

**Rules.** Static R = V/I; dynamic R = dV/dI.

**Worked example.** If I doubles when V rises from 4 V to 8 V, the conductor is ohmic (R = 4 V / I constant).

**Common errors**
- Assuming any plot through the origin is ohmic.

### 3.4 Electrical energy and power

**Definition.** **Electric power** P is the rate of energy dissipation: P = VI. Energy = Pt.

**Key facts**
1. P = VI = I²R = V²/R; unit watt.
2. 1 kWh = 3.6×10⁶ J (one "unit").
3. Joule heating H = I²Rt.
4. Rated 220 V, 100 W bulb has R = V²/P = 484 Ω.
5. Maximum power transfer when load R = internal r.

**Rules.** Use I²R for series, V²/R for parallel.

**Worked example.** A 2 kW heater for 3 h at Rs 7/unit: energy 6 kWh; cost Rs 42.

**Common errors**
- Comparing bulbs: in series the lower-wattage one glows brighter (higher R); in parallel the higher-wattage one.

### 3.5 Resistivity and conductivity

**Definition.** **Resistivity** ρ = RA/l, a property of the material (Ω m); **conductivity** σ = 1/ρ (S m⁻¹).

**Key facts**
1. ρ = m/(ne²τ).
2. Metals ρ ~ 10⁻⁸ Ω m; semiconductors intermediate; insulators 10⁸–10¹⁶ Ω m.
3. If a wire is stretched to n times length, R becomes n²R (volume constant).
4. Colour code for carbon resistors.

**Rules.** R = ρl/A; for a drawn wire R ∝ l².

**Worked example.** A wire of 4 Ω is stretched to 3 times its length: R′ = 9 × 4 = 36 Ω.

**Common errors**
- Using R ∝ l after stretching, forgetting that area decreases.

> **🧠 Mnemonic — Resistor colour code**
> **"B B ROY of Great Britain had a Very Good Wife"**
> Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9
> *Why it sticks:* the standard sentence runs through the colours in digit order; tolerance: gold 5%, silver 10%, none 20%.

### 3.6 Temperature dependence

**Definition.** Resistivity changes with temperature: ρ_T = ρ₀[1 + α(T − T₀)], with α the temperature coefficient of resistivity.

**Key facts**
1. Metals: α positive (R rises with T as τ decreases).
2. Semiconductors and insulators: α negative (n increases rapidly).
3. Nichrome, manganin, constantan: small α, high ρ; used in wire-wound resistors and standard resistances.
4. Alloys have higher ρ than pure metals.

**Rules.** R_T = R₀[1 + α(T − T₀)].

**Worked example.** R = 100 Ω at 20 °C, α = 4×10⁻³ °C⁻¹; at 70 °C: R = 100[1 + 4×10⁻³ × 50] = 120 Ω.

**Common errors**
- Assuming all materials have positive α.

### 3.7 Internal resistance, emf and terminal potential difference

**Definition.** **emf** ε is the potential difference across a cell in open circuit. **Terminal p.d.** V is the p.d. across the cell when current flows. **Internal resistance** r is the resistance of the electrolyte.

**Key facts**
1. V = ε − Ir (discharging); V = ε + Ir (charging).
2. I = ε/(R + r).
3. r = R(ε/V − 1) = (ε − V)R/V.
4. Open circuit: V = ε. Short circuit: I = ε/r, V = 0.

**Rules.** V = ε − Ir.

**Worked example.** Cell ε = 1.5 V, r = 0.5 Ω, R = 2.5 Ω: I = 1.5/3 = 0.5 A; V = 1.5 − 0.25 = 1.25 V.

**Common errors**
- Confusing emf (energy per charge supplied by source) with force.

### 3.8 Cells in series and parallel

**Definition.** Cells can be combined to increase emf (series) or current capacity (parallel).

**Key facts**
1. Series (n cells, emf ε, r each): ε_eq = nε, r_eq = nr; I = nε/(R + nr).
2. Parallel: ε_eq = ε, r_eq = r/n; I = ε/(R + r/n).
3. Series suits R ≫ r; parallel suits R ≪ r.
4. Opposed cells: ε_eq = ε₁ − ε₂.
5. Mixed grouping (m rows of n cells): max current when nr = mR.

**Rules.** I = nε/(R + nr) series.

**Worked example.** 4 cells (1.5 V, 0.5 Ω) in series across 10 Ω: I = 6/(10 + 2) = 0.5 A.

**Common errors**
- Adding internal resistances in parallel.

### 3.9 Kirchhoff's rules

**Definition.** **Junction rule (KCL):** the algebraic sum of currents at a junction is zero (charge conservation). **Loop rule (KVL):** the algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Key facts**
1. ΣI_in = ΣI_out.
2. ΣΔV = 0 around a loop.
3. Sign convention: crossing a resistor along the current, ΔV = −IR; against, +IR. Crossing a cell from − to +, ΔV = +ε.
4. Number of independent equations = number of unknowns.

**Rules.** Assume current directions; a negative answer means opposite.

**Worked example.** Two batteries 6 V and 4 V in series opposition with 2 Ω total: I = (6−4)/2 = 1 A.

**Common errors**
- Sign errors across batteries; forgetting internal resistance.

### 3.10 Wheatstone bridge

**Definition.** A **Wheatstone bridge** has four resistances P, Q, R, S in a diamond with a galvanometer across the diagonal; balanced when no current flows through it.

**Key facts**
1. Balance condition: P/Q = R/S.
2. Most sensitive when all four resistances are of the same order.
3. **Metre bridge:** X = R(100 − l)/l, where l is the balancing length from the left end.
4. Applications: unknown resistance, resistance thermometer.

**Rules.** P/Q = R/S ⇒ PS = QR.

**Worked example.** In a metre bridge with R = 10 Ω, balance at 40 cm: X = 10 × 60/40 = 15 Ω.

**Common errors**
- Swapping the lengths in the metre bridge formula.

### 3.11 Potentiometer (practical component of the chapter)

**Definition.** A **potentiometer** is a long uniform wire carrying a steady current used to compare emfs or find internal resistance without drawing current from the cell.

**Key facts**
1. Potential gradient k = V/L (V m⁻¹).
2. ε₁/ε₂ = l₁/l₂.
3. r = R(l₁ − l₂)/l₂.
4. More accurate than a voltmeter since it draws no current at balance.

**Rules.** ε ∝ l at balance.

**Worked example.** l₁ = 60 cm (open), l₂ = 50 cm with R = 10 Ω: r = 10 × 10/50 = 2 Ω.

**Common errors**
- Driver cell emf must exceed the emf measured.

---

## Chapter 4 — Moving Charges and Magnetism

### 4.1 Concept of magnetic field, Oersted's experiment

**Definition.** A **magnetic field** B is the region around a moving charge or magnet in which a force acts on moving charges. **Oersted (1820)** showed a current-carrying wire deflects a nearby compass needle.

**Key facts**
1. SI unit tesla (T) = N A⁻¹ m⁻¹; 1 gauss = 10⁻⁴ T. Earth's field ~ 3×10⁻⁵ T.
2. Direction of field around a straight wire: right-hand thumb rule (thumb along current, fingers curl along B).
3. Field lines are closed loops.
4. Moving charges, not static ones, produce magnetic fields.

**Rules.** Right-hand thumb rule; Maxwell's corkscrew rule.

**Worked example.** Current upward in a vertical wire: thumb up, fingers curl anticlockwise as seen from above, so at a point east of the wire the field points north.

**Common errors**
- Thinking static charges deflect a compass.

### 4.2 Biot-Savart law and application to a current-carrying circular loop

**Definition.** **Biot-Savart law:** the field due to a current element Idl at a point with position vector r is dB = (µ₀/4π) I dl × r̂ / r².

**Key facts**
1. µ₀/4π = 10⁻⁷ T m A⁻¹.
2. Circular loop (N turns, radius R): at centre B = µ₀NI/(2R).
3. On axis at distance x: B = µ₀NIR² / [2(R² + x²)^(3/2)].
4. Arc subtending θ at centre: B = µ₀Iθ/(4πR).
5. Straight wire (finite) B = (µ₀I/4πa)(sinφ₁ + sinφ₂); infinite wire B = µ₀I/(2πa).

**Rules.** Direction by right-hand rule; B ⟂ plane of the loop at its centre.

**Worked example.** 100 turns, R = 10 cm, I = 2 A: B = 4π×10⁻⁷ × 100 × 2/(2×0.1) = 1.26×10⁻³ T.

**Common errors**
- Using the loop formula for a semicircle without halving (arc gives µ₀I/4R).

### 4.3 Ampere's law and applications to an infinitely long straight wire and a solenoid

**Definition.** **Ampere's circuital law:** ∮B·dl = µ₀ I_enc.

**Key facts**
1. Infinite straight wire: B = µ₀I/(2πr).
2. Long solenoid: B = µ₀nI inside (n = turns per unit length), ≈ 0 outside.
3. Toroid: B = µ₀NI/(2πr) inside the core, zero outside and in the hole.
4. Field inside a solenoid is uniform and axial.
5. Closed-end ideal solenoid: end field = µ₀nI/2.

**Rules.** Pick an Amperian loop with symmetry.

**Worked example.** Solenoid 500 turns, length 0.5 m, I = 2 A: n = 1000 m⁻¹; B = 4π×10⁻⁷ × 1000 × 2 = 2.5×10⁻³ T.

**Common errors**
- Using total turns N instead of n = N/l.

### 4.4 Force on a moving charge in uniform magnetic and electric fields

**Definition.** The **Lorentz force** on charge q moving with v in E and B is F = q(E + v × B).

**Key facts**
1. Magnetic force F = qvB sinθ, perpendicular to v and B; does no work.
2. If v ⟂ B: circular path, r = mv/(qB) = p/(qB), T = 2πm/(qB), f = qB/(2πm) (independent of v).
3. If v at angle θ: helical path; pitch = v cosθ × T.
4. If v ∥ B: no force, straight line.
5. **Velocity selector:** qE = qvB ⇒ v = E/B.
6. **Cyclotron:** f = qB/2πm; max KE = q²B²R²/2m.

**Rules.** Direction by Fleming's left-hand rule (for positive charge).

**Worked example.** Proton (1.67×10⁻²⁷ kg) at 10⁶ m/s in B = 0.1 T: r = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹ × 0.1) = 0.104 m.

**Common errors**
- Saying a magnetic field increases the speed of a charge.
- Reversing direction for negative charges.

> **🧠 Mnemonic — Fleming's left-hand rule**
> **"FBI" — thumb, first finger, second finger**
> F — thuMb gives Force (Motion)
> B — First finger gives field (B)
> I — seCond finger gives current (I)
> *Why it sticks:* motor rule = left hand; generator rule (EMI) = right hand.

### 4.5 Force on a current-carrying conductor

**Definition.** A straight conductor of length l carrying current I in field B experiences F = I l × B.

**Key facts**
1. F = BIl sinθ; maximum when wire ⟂ field.
2. Direction by Fleming's left-hand rule.
3. Derived from F = qvB with I = nAev_d.
4. Zero force when wire is parallel to B.

**Rules.** F = I(l × B).

**Worked example.** 0.5 m wire, 4 A, perpendicular to 0.2 T: F = 0.2×4×0.5 = 0.4 N.

**Common errors**
- Using total length of a bent wire; use the effective vector length between ends.

### 4.6 Force between two parallel conductors and definition of the ampere

**Definition.** One **ampere** is that steady current which, flowing in two infinitely long parallel straight conductors of negligible cross-section placed 1 m apart in vacuum, produces a force of 2×10⁻⁷ N per metre of length.

**Key facts**
1. F/l = µ₀I₁I₂/(2πd).
2. Parallel currents attract; antiparallel repel.
3. (Note: since 2019 the SI defines the ampere via fixed e; the textbook definition above remains the one examined.)

**Rules.** F/l = 2×10⁻⁷ I₁I₂/d (SI).

**Worked example.** I₁ = I₂ = 10 A, d = 0.1 m: F/l = 2×10⁻⁷×100/0.1 = 2×10⁻⁴ N/m.

**Common errors**
- Reversing attraction/repulsion (opposite to charges).

### 4.7 Torque on a current loop

**Definition.** A planar loop of N turns, area A, current I has **magnetic moment** m = NIA (direction by right-hand rule). In field B, τ = m × B.

**Key facts**
1. τ = NIAB sinθ (θ between m and B); net force zero.
2. Radial field: τ = NIAB at every angle.
3. Revolving electron: m = evr/2 = (e/2m)L.
4. Bohr magneton µ_B = eħ/(4πm) ≈ 9.27×10⁻²⁴ A m².

**Rules.** U = −m·B.

**Worked example.** 50 turns, 0.1 m² loop, 2 A, B = 0.5 T, plane parallel to B (θ = 90°): τ = 50×2×0.1×0.5 = 5 N m.

**Common errors**
- Using θ as the angle between the plane and B, not the normal.

### 4.8 Moving coil galvanometer, its current sensitivity and conversion to ammeter and voltmeter

**Definition.** A **moving coil galvanometer** detects small currents by the torque on a coil in a radial magnetic field, balanced by a spring: NIAB = kφ.

**Key facts**
1. Current sensitivity: φ/I = NAB/k. Voltage sensitivity: φ/V = NAB/(kR_G).
2. Increasing N raises current sensitivity but also R_G, so voltage sensitivity may not rise.
3. **Ammeter:** shunt S in parallel: S = I_gG/(I − I_g); R_A is small.
4. **Voltmeter:** series resistance R = V/I_g − G; R_V is large.
5. Ideal ammeter R = 0; ideal voltmeter R = ∞.

**Rules.** S = I_gG/(I − I_g); R = V/I_g − G.

**Worked example.** G = 50 Ω, I_g = 1 mA, convert to 0–1 A: S = 10⁻³×50/(1 − 10⁻³) ≈ 0.05 Ω. To 0–10 V: R = 10/10⁻³ − 50 = 9950 Ω.

**Common errors**
- Putting the shunt in series.

---

### 4.9 Cyclotron

**Definition.** A **cyclotron** is a device that accelerates charged particles (protons, deuterons, α-particles) to high energies using a **uniform magnetic field** to bend them in circles and an **alternating electric field** across the gap between two D-shaped hollow electrodes (dees) to speed them up each half-turn.

**Key facts**
1. Magnetic force qvB provides the centripetal force: mv²/r = qvB, so r = mv/qB.
2. Time for a half-circle T/2 = πm/qB, **independent of speed and radius**, so a fixed-frequency AC source stays in resonance.
3. Cyclotron frequency f = qB/2πm.
4. Maximum kinetic energy K_max = q²B²R²/2m, where R is the dee radius.
5. Electric field accelerates the particle only in the gap; inside the dees only the magnetic field acts (no change in speed).
6. Limitation: at relativistic speeds mass increases, so resonance is lost; cannot accelerate electrons usefully.

**Rules.** f = qB/(2πm); K_max = q²B²R²/(2m).

**Worked example.** Protons (m = 1.67×10⁻²⁷ kg, q = 1.6×10⁻¹⁹ C) in B = 1 T: f = 1.6×10⁻¹⁹×1/(2π×1.67×10⁻²⁷) = 1.52×10⁷ Hz ≈ 15.2 MHz.

**Common errors**
- Believing the magnetic field speeds the particle up (it only turns it).
- Thinking frequency depends on dee radius or particle speed.

> **🧠 Mnemonic — Cyclotron facts**
> **E-for-Energy, B-for-Bend**
> E — electric field in the gap gives Energy
> B — magnetic field Bends the path; f = qB/2πm
> *Why it sticks:* two jobs, two fields: one pushes, one steers.

### 4.10 Ampère's law applied to a toroid

**Definition.** A **toroid** is a solenoid bent into a closed ring (doughnut) of N turns; applying Ampère's circuital law ∮B·dl = μ₀I_enclosed to a circular loop of radius r inside the core gives its field.

**Key facts**
1. Inside the toroid: B = μ₀NI/(2πr) where r is the loop radius (N total turns).
2. If n = N/(2πr) is the turns per unit length, B = μ₀nI, same form as a solenoid.
3. Outside the toroid (and in the empty hole), B = 0 because net enclosed current is zero.
4. The field is not exactly uniform: it varies as 1/r across the cross-section; for r ≫ coil thickness it is nearly uniform.
5. Field lines are closed circles within the core, so there are no end effects.

**Rules.** ∮B·dl = μ₀I_enc ⇒ B(2πr) = μ₀NI ⇒ B = μ₀NI/2πr (inside); B = 0 outside.

**Worked example.** A toroid of 500 turns, mean radius 10 cm, carries 2 A. B = 4π×10⁻⁷×500×2/(2π×0.1) = 2×10⁻³ T.

**Common errors**
- Using N as turns per metre instead of total turns.
- Claiming the field outside is μ₀nI.

> **🧠 Mnemonic — Toroid vs solenoid**
> **TOROID: In, Out zero**
> In the core: B = μ₀NI/2πr
> Out (hole and outside): zero
> *Why it sticks:* like a ring-shaped magnet that traps all its field inside the ring.

## Chapter 5 — Magnetism and Matter

### 5.1 Bar magnet as an equivalent solenoid (qualitative)

**Definition.** A bar magnet behaves like a finite solenoid; its field lines resemble those of a current-carrying solenoid, with magnetic moment m = NIA directed from S to N pole.

**Key facts**
1. Poles always occur in pairs; no isolated monopole (Gauss's law for magnetism: ∮B·dA = 0).
2. Field lines form closed loops, emerging from N, entering S outside the magnet.
3. A freely suspended magnet aligns N–S.
4. Cutting a magnet gives two smaller magnets.
5. m = pole strength × length.

**Rules.** Unit of m: A m² (J T⁻¹).

**Worked example.** Solenoid of 100 turns, A = 2 cm² = 2×10⁻⁴ m², I = 5 A has m = 100×5×2×10⁻⁴ = 0.1 A m².

**Common errors**
- Treating magnetic poles as separable charges.

### 5.2 Magnetic field intensity due to a magnetic dipole along its axis and perpendicular axis (qualitative)

**Definition.** The field of a short magnetic dipole (moment m) at distance r is the analogue of an electric dipole.

**Key facts**
1. Axial: B = (µ₀/4π) 2m/r³ (along m).
2. Equatorial: B = (µ₀/4π) m/r³ (opposite to m).
3. Axial = 2 × equatorial at same r.
4. Neutral points arise when the magnet's field cancels Earth's horizontal component.

**Rules.** Replace p/ε₀ factor: 1/4πε₀ → µ₀/4π, p → m.

**Worked example.** m = 1.5 A m² at r = 0.2 m on the axis: B = 10⁻⁷×2×1.5/0.008 = 3.75×10⁻⁵ T.

**Common errors**
- Using 1/r² instead of 1/r³.

### 5.3 Torque on a magnetic dipole in a uniform field

**Definition.** A magnetic dipole in uniform B experiences torque τ = m × B and has potential energy U = −m·B.

**Key facts**
1. τ = mB sinθ; zero net force.
2. θ = 0: stable equilibrium (U = −mB); θ = 180°: unstable (U = +mB).
3. Small oscillations: T = 2π√(I/mB).
4. Time period depends on horizontal component of Earth's field for a compass.

**Rules.** W = mB(cosθ₁ − cosθ₂).

**Worked example.** m = 0.4 J/T, B = 0.25 T, θ = 30°: τ = 0.4×0.25×0.5 = 0.05 N m.

**Common errors**
- Confusing moment of inertia I with current in T.

### 5.4 Magnetic properties of materials — para-, dia- and ferromagnetic substances with examples

**Definition.** **Magnetisation** M = m/V; **magnetic intensity** H = B/µ₀ − M; **susceptibility** χ = M/H; **relative permeability** µ_r = 1 + χ.

**Key facts**
1. **Diamagnetic:** χ small negative (−10⁻⁵), µ_r < 1, repelled by fields, no permanent dipoles; examples bismuth, copper, water, gold, NaCl. Superconductors are perfectly diamagnetic (χ = −1).
2. **Paramagnetic:** χ small positive, µ_r slightly > 1, weakly attracted; examples aluminium, sodium, calcium, oxygen. Curie law χ = C/T.
3. **Ferromagnetic:** χ large positive (10³–10⁵), strongly attracted, domains; examples iron, cobalt, nickel, Alnico. Above **Curie temperature** become paramagnetic (iron 1043 K).
4. Hysteresis loop: retentivity, coercivity. Soft iron: low coercivity, small loop (electromagnets, transformer cores). Steel: high coercivity (permanent magnets).
5. B = µ₀(H + M) = µ₀µ_r H.

**Rules.** χ = µ_r − 1.

**Worked example.** µ_r = 1000, H = 100 A/m: B = 4π×10⁻⁷×1000×100 = 0.126 T.

**Common errors**
- Thinking paramagnets are strongly attracted; mixing hysteresis areas for soft/hard materials.

> **🧠 Mnemonic — Magnetic materials**
> **"Dia Repels, Para Pets, Ferro Fastens"**
> Dia — χ negative, repelled (Bi, Cu, Au)
> Para — χ small positive, weakly attracted (Al, Na, O₂)
> Ferro — χ large, strongly attracted (Fe, Co, Ni)
> *Why it sticks:* the verb tells the strength of the force.

### 5.5 Earth's magnetic field and magnetic elements

**Definition.** The **earth's magnetic field** is the field of the earth behaving approximately like a magnetic dipole; its **magnetic elements** are the three quantities that fix it at a place: **declination (θ)**, **dip or inclination (δ)** and the **horizontal component (B_H)**.

**Key facts**
1. **Magnetic declination:** angle between the magnetic meridian and the geographic meridian at a place.
2. **Angle of dip (inclination) δ:** angle the total field B_E makes with the horizontal in the magnetic meridian. δ = 0 at the magnetic equator and 90° at the magnetic poles.
3. **Horizontal component B_H** = B_E cos δ; vertical component B_V = B_E sin δ.
4. tan δ = B_V / B_H and B_E = √(B_H² + B_V²).
5. The earth's magnetic south pole lies near geographic north (the north-seeking end of a compass needle points toward it). The field at the surface is of the order of 10⁻⁵ T (about 0.3–0.6 G).
6. Origin is attributed to currents in the molten outer core (dynamo effect) — the exact mechanism is still an area of research.

**Rules.** B_H = B_E cos δ; B_V = B_E sin δ; tan δ = B_V/B_H.

**Worked example.** At a place B_H = 0.30 G and δ = 60°. B_V = B_H tan δ = 0.30 × 1.732 = 0.52 G; B_E = B_H / cos 60° = 0.30 / 0.5 = 0.60 G.

**Common errors**
- Treating declination and dip as the same; dip is measured in the vertical plane, declination in the horizontal plane.
- Forgetting that a dip circle needle is vertical (δ = 90°) at the poles and horizontal at the equator.

> **🧠 Mnemonic — Magnetic elements of the earth**
> **"D-D-H"**
> D — Declination (geographic vs magnetic meridian, horizontal plane)
> D — Dip (field vs horizontal, vertical plane)
> H — Horizontal component (B_H = B_E cos δ)
> *Why it sticks:* three letters, three quantities you must quote to describe the field at a place.

---

---

### 5.6 Magnetisation and magnetic intensity

**Definition.** **Magnetisation M** is the net magnetic dipole moment per unit volume of a material; **magnetic intensity H** is the field due to external (free) currents alone, B₀/μ₀, which drives the magnetisation.

**Key facts**
1. Net field in the material B = μ₀(H + M).
2. For linear materials M = χH, where χ is the **magnetic susceptibility** (dimensionless).
3. B = μ₀(1 + χ)H = μ₀μ_r H = μH, with μ_r = 1 + χ the relative permeability.
4. Units: M and H both in A/m; B in tesla.
5. χ is small and negative for diamagnetic (μ_r < 1), small and positive for paramagnetic, large positive for ferromagnetic.

**Rules.** B = μ₀(H + M); M = χH; μ_r = 1 + χ.

**Worked example.** A material has χ = 2×10⁻⁵ in H = 1000 A/m. M = χH = 0.02 A/m; B = μ₀(H + M) ≈ 4π×10⁻⁷×1000.02 ≈ 1.257×10⁻³ T.

**Common errors**
- Confusing H (due to free currents) with B (total field).
- Treating χ as having units.

> **🧠 Mnemonic — B, H, M relation**
> **B = μ₀(H + M): Both Helped by Magnetisation**
> B — total field
> H — free-current field
> M — magnetisation of the material
> *Why it sticks:* material adds its own M on top of H.

### 5.7 Hysteresis, permanent magnets and electromagnets

**Definition.** **Hysteresis** is the lagging of magnetisation behind the magnetising field when a ferromagnetic material is taken through a cycle of magnetisation; the B–H graph forms a closed loop.

**Key facts**
1. **Retentivity** (remanence): value of B left when H returns to zero.
2. **Coercivity**: reverse H needed to bring B to zero.
3. Area of the loop = energy lost as heat per unit volume per cycle.
4. **Permanent magnets** need high retentivity and high coercivity (steel, alnico, ticonal); wide loop.
5. **Electromagnets and transformer cores** need high permeability, low retentivity and low coercivity (soft iron); narrow loop with small area, so low heat loss.
6. Electromagnet: soft iron core inside a current-carrying solenoid; used in electric bells, cranes, motors, relays.

**Rules.** Energy loss per cycle per unit volume = area of the B–H loop.

**Worked example.** Soft iron (narrow loop, low coercivity) is chosen for a transformer core instead of steel (wide loop) because heat loss per cycle is much smaller.

**Common errors**
- Choosing steel for transformer cores.
- Mixing up retentivity (B at H = 0) with coercivity (H at B = 0).

> **🧠 Mnemonic — Hysteresis terms**
> **RC: Remember Coercivity**
> R — Retentivity: B left at H = 0
> C — Coercivity: H needed to make B = 0
> *Why it sticks:* remnant first, then the reverse push to cancel it.

## Chapter 6 — Electromagnetic Induction

### 6.1 Faraday's laws

**Definition.** **Magnetic flux** Φ_B = ∫B·dA = BA cosθ (weber, Wb = T m²). **Faraday's laws:** (1) emf is induced whenever the flux linked with a circuit changes; (2) the magnitude of the induced emf equals the rate of change of flux.

**Key facts**
1. ε = −N dΦ/dt.
2. Ways to change flux: B, A, or θ.
3. Charge flown: q = ΔΦ/R (independent of time).
4. Motional emf: ε = Blv; with rotation of a rod of length l: ε = ½Bωl².

**Rules.** ε = −dΦ/dt.

**Worked example.** Rod 0.5 m moving at 4 m/s perpendicular to 0.2 T: ε = 0.2×0.5×4 = 0.4 V.

**Common errors**
- Thinking emf depends on flux itself and not the rate of change.

### 6.2 Induced emf and current

**Definition.** The emf produced by a changing flux is the **induced emf**; the current it drives is the induced current I = ε/R.

**Key facts**
1. Induced emf can be due to motion (motional) or time-varying B (transformer emf).
2. Direction found from Lenz's law or Fleming's right-hand rule.
3. Induced electric field is non-conservative.

**Rules.** I = ε/R = −(N/R)dΦ/dt.

**Worked example.** Flux changes from 0.02 Wb to 0.08 Wb in 0.3 s in a 100-turn coil of 20 Ω: ε = 100×0.06/0.3 = 20 V; I = 1 A.

**Common errors**
- Forgetting N turns.

### 6.3 Lenz's law

**Definition.** **Lenz's law:** the direction of induced emf/current is such that it opposes the change in flux that produces it.

**Key facts**
1. Consequence of conservation of energy.
2. Magnet approaching a coil: near face acquires same polarity (repulsion); receding: opposite polarity (attraction).
3. The minus sign in Faraday's law represents Lenz's law.

**Rules.** Increasing flux → induced field opposite; decreasing flux → induced field same direction as original.

**Worked example.** North pole moved toward a loop: induced current gives the near face N polarity, i.e. anticlockwise as seen from the magnet.

**Common errors**
- Saying induced field opposes the field itself (it opposes the change).

### 6.4 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in a bulk conductor by a changing magnetic flux.

**Key facts**
1. They oppose the motion causing them (Lenz).
2. Uses: electromagnetic braking in trains, induction furnace, magnetic damping in galvanometer, electric power meters.
3. Undesirable heating in transformer cores, reduced by laminating the core.

**Rules.** Reduce by laminations (insulated thin sheets).

**Worked example.** A copper plate falling between pole pieces is slowed because eddy currents produce an opposing force.

**Common errors**
- Thinking eddy currents occur only in magnetic materials.

### 6.5 Self and mutual inductance

**Definition.** **Self inductance L:** Φ = LI; ε = −L dI/dt. **Mutual inductance M:** Φ₂ = MI₁; ε₂ = −M dI₁/dt.

**Key facts**
1. Unit henry (H) = Wb A⁻¹ = V s A⁻¹.
2. Solenoid: L = µ₀n²Al = µ₀N²A/l; with core µ_r.
3. Two coaxial solenoids: M = µ₀n₁n₂πr₁²l.
4. Energy stored U = ½LI²; energy density B²/2µ₀.
5. Coupling: M = k√(L₁L₂), k ≤ 1.
6. Inductors in series (no coupling): L = L₁ + L₂.

**Rules.** ε = −L dI/dt.

**Worked example.** Current in a 2 H coil falls from 5 A to 1 A in 0.2 s: ε = 2×4/0.2 = 40 V.

**Common errors**
- Confusing L (self) and M (mutual).

---

### 6.6 Motional emf

**Definition.** **Motional emf** is the emf induced in a conductor moving through a magnetic field, due to the magnetic force on its free charges.

**Key facts**
1. Rod of length l moving with velocity v perpendicular to B: ε = Blv.
2. Direction of induced current from Lenz's law (or Fleming's right-hand rule).
3. If the rod is part of a closed circuit of resistance R, I = Blv/R and the magnetic force F = BIl = B²l²v/R opposes motion.
4. Mechanical power supplied P = Fv = B²l²v²/R equals electrical power I²R, so energy is conserved.
5. If velocity is at angle θ to B, ε = Blv sinθ (effective perpendicular components only).

**Rules.** ε = Blv; I = Blv/R; F = B²l²v/R.

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T, R = 2 Ω: ε = 0.2×0.5×4 = 0.4 V; I = 0.2 A; F = BIl = 0.2×0.2×0.5 = 0.02 N.

**Common errors**
- Using Blv when v is parallel to B (emf is then zero).
- Forgetting the opposing force required to keep the rod at constant speed.

> **🧠 Mnemonic — Motional emf**
> **ε = B-L-V**
> B — field
> L — length of conductor
> V — velocity (all mutually perpendicular)
> *Why it sticks:* 'BLV' reads like a licence plate for the formula.

## Chapter 7 — Alternating Current

### 7.1 Alternating currents

**Definition.** **Alternating current** varies sinusoidally with time: I = I₀ sin ωt, V = V₀ sin ωt, ω = 2πf.

**Key facts**
1. India: 220–240 V rms, 50 Hz.
2. Phase: voltage across R in phase with I; across L leads by 90°; across C lags by 90°.
3. Average value over a full cycle is zero; over half cycle = 2I₀/π = 0.637 I₀.

**Rules.** T = 1/f.

**Worked example.** V = 311 sin 100πt: V₀ = 311 V, f = 50 Hz.

**Common errors**
- Assuming AC meters read peak values.

### 7.2 Peak and RMS values

**Definition.** The **RMS value** of an AC is the steady DC that produces the same heating in a resistor: I_rms = I₀/√2 = 0.707 I₀.

**Key facts**
1. V_rms = V₀/√2.
2. Mean power in R: ½I₀²R = I_rms²R.
3. 220 V mains has V₀ = 311 V.

**Rules.** I_rms = √⟨I²⟩.

**Worked example.** V_rms = 220 V ⇒ V₀ = 220×1.414 = 311 V.

**Common errors**
- Using the average value (0.637 I₀) as RMS.

### 7.3 Reactance and impedance

**Definition.** **Reactance** is the opposition of L or C to AC: X_L = ωL, X_C = 1/(ωC). **Impedance** Z is the total opposition of a circuit.

**Key facts**
1. X_L ∝ f (zero for DC); X_C ∝ 1/f (infinite for DC).
2. Unit ohm.
3. Series LCR: Z = √(R² + (X_L − X_C)²), tanφ = (X_L − X_C)/R.
4. Inductor passes DC and blocks high f; capacitor blocks DC.

**Rules.** I_rms = V_rms/Z.

**Worked example.** L = 0.5 H at 50 Hz: X_L = 2π×50×0.5 = 157 Ω. C = 20 µF: X_C = 1/(314×20×10⁻⁶) = 159 Ω.

**Common errors**
- Adding R, X_L and X_C arithmetically instead of in quadrature.

### 7.4 LC oscillations (qualitative)

**Definition.** A charged capacitor connected to an inductor exchanges energy between electric (½q²/C) and magnetic (½LI²) forms, giving oscillations of angular frequency ω₀ = 1/√(LC).

**Key facts**
1. Analogy with spring-mass: L ↔ m, 1/C ↔ k, q ↔ x, I ↔ v.
2. Total energy constant (ideal): ½q₀²/C.
3. Real circuits are damped by R.

**Rules.** f₀ = 1/(2π√(LC)).

**Worked example.** L = 1 mH, C = 10 µF: ω₀ = 1/√(10⁻³×10⁻⁵) = 10⁴ rad/s; f₀ ≈ 1.6 kHz.

**Common errors**
- Forgetting that energy oscillates at twice the frequency.

### 7.5 LCR series circuit and phasors

**Definition.** A **phasor** is a rotating vector whose projection on the axis represents the instantaneous sinusoidal quantity.

**Key facts**
1. V_R in phase with I; V_L leads by 90°; V_C lags by 90°.
2. V = √(V_R² + (V_L − V_C)²).
3. If X_L > X_C: current lags voltage (inductive); if X_C > X_L: current leads (capacitive).
4. Phase angle tanφ = (X_L − X_C)/R.

**Rules.** I = V/Z; each element has its own V_rms = I_rms × (R, X_L, X_C).

**Worked example.** R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω, V = 10 V: Z = √(9 + 16) = 5 Ω; I = 2 A; φ = tan⁻¹(4/3) = 53°.

**Common errors**
- Wrong sign of phase (ELI the ICE man).

> **🧠 Mnemonic — Phase in AC**
> **"ELI the ICE man"**
> E L I — in an inductor, emf (E) leads current (I)
> I C E — in a capacitor, current leads emf
> *Why it sticks:* the standard rhyme; ELI and ICE are the two orders.

### 7.6 Resonance

**Definition.** **Resonance** occurs in a series LCR circuit when X_L = X_C, so Z = R (minimum) and current is maximum.

**Key facts**
1. ω₀ = 1/√(LC), f₀ = 1/(2π√LC).
2. At resonance φ = 0; power factor = 1.
3. **Quality factor** Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).
4. Bandwidth = ω₀/Q (2Δω); higher Q means sharper resonance.
5. Used in tuning radio/TV.

**Rules.** At resonance I_max = V/R.

**Worked example.** R = 10 Ω, L = 0.1 H, C = 10 µF: ω₀ = 1/√(10⁻⁶) = 1000 rad/s; Q = 1000×0.1/10 = 10.

**Common errors**
- Claiming Z is zero at resonance (it is R).

### 7.7 Power in AC circuits and wattless current

**Definition.** Average power P = V_rms I_rms cosφ, where cosφ is the **power factor**.

**Key facts**
1. cosφ = R/Z.
2. Pure R: cosφ = 1; pure L or C: cosφ = 0 (**wattless current**, no net power).
3. Average power over a cycle in L or C is zero.
4. Low power factor wastes power in transmission.

**Rules.** P = I²_rms R = V_rms I_rms cosφ.

**Worked example.** Using the previous R = 3, Z = 5, I = 2 A, V = 10 V: P = 10×2×0.6 = 12 W (= I²R = 4×3).

**Common errors**
- Assuming power is VI without cosφ.

### 7.8 AC generator and transformer

**Definition.** An **AC generator** converts mechanical to electrical energy: ε = NBAω sin ωt. A **transformer** changes AC voltage via mutual induction.

**Key facts**
1. Generator: peak emf ε₀ = NBAω.
2. Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal).
3. Step-up: N_s > N_p; step-down: N_s < N_p.
4. Energy losses: copper loss (I²R), iron loss (eddy currents, hysteresis), flux leakage, humming.
5. Efficiency = P_out/P_in; reduced by laminated soft iron core.
6. Works only with AC; used at high voltage for long-distance transmission to cut I²R loss.

**Rules.** V_pI_p = V_sI_s (ideal).

**Worked example.** 100 turns primary, 1000 turns secondary, V_p = 220 V: V_s = 2200 V; if I_s = 0.5 A then I_p = 5 A.

**Common errors**
- Thinking step-up transformers increase power.

---

## Chapter 8 — Electromagnetic Waves

### 8.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt, the current produced by a time-varying electric flux, introduced by Maxwell.

**Key facts**
1. Inside a charging capacitor, conduction current is zero but I_d = I_c.
2. Ampere-Maxwell law: ∮B·dl = µ₀(I_c + I_d).
3. Essential for predicting EM waves.

**Rules.** I_d = ε₀ dΦ_E/dt.

**Worked example.** Charging a capacitor with I_c = 2 A: I_d between the plates = 2 A.

**Common errors**
- Thinking it involves actual flow of charge.

### 8.2 Electromagnetic waves and their characteristics (qualitative)

**Definition.** **Electromagnetic waves** are oscillating, coupled E and B fields propagating through space with speed c = 1/√(µ₀ε₀) = 3×10⁸ m s⁻¹ in vacuum.

**Key facts**
1. E and B are mutually perpendicular and perpendicular to the direction of propagation, in phase.
2. E₀/B₀ = c; in a medium v = 1/√(µε) = c/n.
3. Require no medium; carry energy and momentum (p = U/c); energy equally shared between E and B.
4. Energy density u = ε₀E²; intensity I = ½ε₀E₀²c.
5. Produced by accelerated charges; (Hertz verified, 1887).

**Rules.** c = fλ; E = E₀ sin(kx − ωt), B = B₀ sin(kx − ωt).

**Worked example.** B₀ = 2×10⁻⁷ T ⇒ E₀ = cB₀ = 3×10⁸×2×10⁻⁷ = 60 V/m.

**Common errors**
- Saying B is in phase quadrature with E.

### 8.3 Transverse nature

**Definition.** EM waves are **transverse**: the field vectors oscillate perpendicular to the propagation direction (along E × B).

**Key facts**
1. Direction of propagation is that of E × B.
2. Can be polarised, which proves their transverse nature.
3. Sound is longitudinal, light is not.

**Rules.** If E along +y and B along +z, wave travels along +x.

**Worked example.** E along +x, B along +y ⇒ E×B along +z, so the wave moves along +z.

**Common errors**
- Treating E and B as along the direction of motion.

### 8.4 Electromagnetic spectrum — radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays — including elementary facts about their uses

**Definition.** The **electromagnetic spectrum** is the classification of EM waves by wavelength/frequency; all travel at c in vacuum.

**Key facts (long to short wavelength)**
1. **Radio waves** (> 0.1 m): radio/TV, communication; produced by oscillating circuits.
2. **Microwaves** (1 mm–0.1 m): radar, microwave oven (water resonance ~2.45 GHz), satellite links.
3. **Infrared** (700 nm–1 mm): heat/"thermal" waves; remote controls, night vision, physiotherapy, greenhouse effect.
4. **Visible** (400–700 nm): vision.
5. **Ultraviolet** (1 nm–400 nm): sterilisation, LASIK, detecting forgery; absorbed by ozone.
6. **X-rays** (about 0.01–10 nm): medical imaging, security, crystallography.
7. **Gamma rays** (below about 0.01 nm): cancer treatment, nuclear emission.

**Rules.** E = hf = hc/λ; frequency increases and wavelength decreases from radio to gamma.

**Worked example.** λ = 600 nm: f = 3×10⁸/6×10⁻⁷ = 5×10¹⁴ Hz.

**Common errors**
- Thinking IR = heat radiation only from hot bodies; all bodies emit.

> **🧠 Mnemonic — EM spectrum order (low to high frequency)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio, M — Microwave, I — Infrared, V — Visible, U — Ultraviolet, X — X-rays, G — Gamma
> *Why it sticks:* a comic invasion; reverse for increasing wavelength.

> ⚠️ Unverified — the exact wavelength boundaries between X-rays and gamma rays overlap; textbook gives approximate ranges.

---

### 8.5 Energy and momentum of electromagnetic waves

**Definition.** EM waves carry **energy** stored equally in their electric and magnetic fields, and **momentum** along the direction of propagation.

**Key facts**
1. Energy density u = ½ε₀E² + B²/2μ₀ = ε₀E² (electric and magnetic parts equal).
2. Intensity I = ½ε₀E₀²c (average over a cycle) = u_avg·c.
3. Relation E₀ = cB₀ and c = 1/√(μ₀ε₀).
4. A wave that delivers energy U to a surface carries momentum p = U/c (for full absorption).
5. Radiation pressure = I/c for total absorption and 2I/c for total reflection.
6. Evidence: light pressure on surfaces, comet tails.

**Rules.** I = ½ε₀E₀²c; p = U/c; E₀/B₀ = c.

**Worked example.** E₀ = 100 V/m: I = ½×8.85×10⁻¹²×10⁴×3×10⁸ = 13.3 W/m².

**Common errors**
- Believing EM waves carry energy but not momentum.
- Forgetting that electric and magnetic energy densities are equal.

## Chapter 9 — Ray Optics and Optical Instruments

### 9.1 Reflection at spherical mirrors

**Definition.** Reflection obeys: angle of incidence = angle of reflection, with the incident ray, reflected ray and normal coplanar. Spherical mirrors: concave (converging) and convex (diverging).

**Key facts**
1. Focal length f = R/2.
2. Cartesian sign convention: distances measured from the pole; along incident light positive.
3. Concave mirror: f negative; convex: f positive.
4. Concave gives real inverted images (object beyond f), virtual erect magnified (object within f). Convex always virtual, erect, diminished.
5. Uses: concave in shaving mirrors, headlights, telescopes; convex in rear-view mirrors.

**Rules.** Rays through C retrace; parallel ray → through F; through F → parallel.

**Worked example.** Object at 30 cm from a concave mirror of f = 20 cm gives image at 60 cm (see 9.2).

**Common errors**
- Not applying signs consistently.

### 9.2 Mirror formula

**Definition.** The **mirror formula**: 1/v + 1/u = 1/f.

**Key facts**
1. Magnification m = −v/u = h′/h.
2. m negative: real, inverted; positive: virtual, erect.
3. Valid for paraxial rays.

**Rules.** Apply signs: u negative, f negative (concave).

**Worked example.** u = −30 cm, f = −20 cm: 1/v = 1/f − 1/u = −1/20 + 1/30 = −1/60 ⇒ v = −60 cm (real); m = −(−60)/(−30) = −2 (inverted, twice size).

**Common errors**
- Dropping the negative sign on u.

### 9.3 Refraction

**Definition.** **Refraction** is the bending of light when passing from one medium to another. **Snell's law:** n₁ sinθ₁ = n₂ sinθ₂.

**Key facts**
1. n = c/v; n = λ_vac/λ_medium. Frequency is unchanged.
2. Going to a denser medium: bends toward the normal.
3. Apparent depth = real depth / n. Lateral shift in a slab t sin(i − r)/cos r.
4. Critical angle and TIR follow next.
5. Refractive index depends on wavelength (Cauchy), n_violet > n_red.

**Rules.** ₁n₂ = n₂/n₁ = v₁/v₂ = λ₁/λ₂.

**Worked example.** Light in air at 30° enters glass n = 1.5: sin r = 0.5/1.5 = 0.333; r = 19.5°.

**Common errors**
- Saying frequency changes in a medium.

### 9.4 Total internal reflection and applications

**Definition.** **Total internal reflection (TIR)** occurs when light travelling from a denser to a rarer medium is incident at an angle greater than the critical angle.

**Key facts**
1. Conditions: denser → rarer; i > i_c.
2. sin i_c = 1/n (relative to air). Glass n = 1.5 ⇒ i_c ≈ 42°; water n = 1.33 ⇒ 49°; diamond n = 2.42 ⇒ 24°.
3. Applications: sparkle of diamond, prisms (right-angle prism for reflection), mirages, optical fibres.

**Rules.** i_c = sin⁻¹(n₂/n₁).

**Worked example.** n = 1.33: i_c = sin⁻¹(1/1.33) = sin⁻¹(0.752) ≈ 48.8°.

**Common errors**
- Applying TIR from rarer to denser.

### 9.5 Optical fibres

**Definition.** An **optical fibre** is a thin glass/plastic thread with a high-index core and low-index cladding, guiding light by repeated TIR.

**Key facts**
1. Core n₁ > cladding n₂; light must enter within the acceptance angle.
2. Used in endoscopy, telecommunications, internet cables.
3. Low loss; immune to electromagnetic interference.
4. Core diameter micrometres.

**Rules.** TIR at the core-cladding boundary: sin i > n₂/n₁.

**Worked example.** n₁ = 1.5, n₂ = 1.4: i_c = sin⁻¹(1.4/1.5) ≈ 69°.

**Common errors**
- Thinking the cladding is just protection; it is essential for TIR.

### 9.6 Refraction at spherical surfaces

**Definition.** For a single spherical surface of radius R between media n₁ and n₂: n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. Real object at u negative (left).
2. R positive if centre of curvature is on the side of the outgoing light.
3. Magnification m = (n₁v)/(n₂u).

**Rules.** Applies for paraxial rays.

**Worked example.** Air to glass (1.5), R = +20 cm, u = −100 cm: 1.5/v = 0.5/20 + 1/(−100) = 0.025 − 0.01 = 0.015 ⇒ v = 100 cm.

**Common errors**
- Using n₁ and n₂ in the wrong order.

### 9.7 Lenses

**Definition.** A **lens** is a transparent medium bounded by two spherical surfaces. **Convex** converges; **concave** diverges (in a rarer medium).

**Key facts**
1. Convex f positive; concave f negative.
2. Images by convex lens: object beyond 2F → real, inverted, diminished between F and 2F; at 2F → same size at 2F; between F and 2F → real, magnified, beyond 2F; at F → at infinity; within F → virtual, erect, magnified.
3. Concave lens always gives virtual, erect, diminished image.
4. Optical centre, principal axis, focus.

**Rules.** Rays through the optical centre go undeviated.

**Worked example.** Object 15 cm from a convex lens f = 10 cm: v = 30 cm, real, m = −2.

**Common errors**
- Confusing lens position of images with mirror ones.

### 9.8 Thin lens formula

**Definition.** The **thin lens formula**: 1/v − 1/u = 1/f.

**Key facts**
1. m = v/u.
2. Note the sign difference from the mirror formula (minus).
3. Displacement method: f = (D² − d²)/(4D).

**Rules.** Cartesian signs; u is negative for a real object.

**Worked example.** u = −15, f = +10: 1/v = 1/10 − 1/15 = 1/30 ⇒ v = 30 cm; m = 30/−15 = −2.

**Common errors**
- Using the mirror formula's plus sign for a lens.

### 9.9 Lens-maker's formula

**Definition.** 1/f = (n − 1)(1/R₁ − 1/R₂), n = n_lens/n_medium relative index.

**Key facts**
1. Biconvex: R₁ positive, R₂ negative; f positive.
2. In a denser medium a convex lens may behave as concave (n_rel < 1).
3. Equiconvex lens with n = 1.5: f = R.
4. f varies with colour (chromatic aberration).

**Rules.** 1/f = (n_g/n_m − 1)(1/R₁ − 1/R₂).

**Worked example.** R₁ = +20 cm, R₂ = −20 cm, n = 1.5: 1/f = 0.5×(1/20 + 1/20) = 1/20 ⇒ f = 20 cm.

**Common errors**
- Missing the sign of R₂.

### 9.10 Magnification

**Definition.** **Linear magnification** m = h′/h = v/u (lens) = −v/u (mirror).

**Key facts**
1. |m| > 1 magnified; < 1 diminished.
2. Sign tells erect (+) or inverted (−).
3. Area magnification m².

**Rules.** m = f/(f + u) for lenses (u negative sign included).

**Worked example.** From the previous example m = −2: image is 2× bigger and inverted.

**Common errors**
- Using unsigned lengths and losing information on erect/inverted.

### 9.11 Power of a lens

**Definition.** **Power** P = 1/f (f in metres), unit **dioptre** (D).

**Key facts**
1. Convex positive, concave negative.
2. A lens of f = 25 cm has P = +4 D.
3. Higher power means stronger bending, shorter f.

**Rules.** P = 1/f(m).

**Worked example.** Concave lens f = −50 cm: P = −2 D.

**Common errors**
- Using f in centimetres.

### 9.12 Combination of thin lenses in contact

**Definition.** Lenses in contact behave as one lens with 1/f = 1/f₁ + 1/f₂, i.e. P = P₁ + P₂.

**Key facts**
1. m = m₁ × m₂.
2. Used to reduce aberrations (achromatic doublet).
3. Separated lenses: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).

**Rules.** P = ΣPᵢ.

**Worked example.** +10 D and −4 D in contact: P = +6 D, f = 16.7 cm.

**Common errors**
- Adding focal lengths directly.

### 9.13 Refraction through a prism

**Definition.** A prism deviates light by angle δ = i + e − A.

**Key facts**
1. r₁ + r₂ = A.
2. At minimum deviation i = e, r₁ = r₂ = A/2.
3. n = sin[(A + δ_m)/2] / sin(A/2).
4. Small-angle prism: δ = (n − 1)A.
5. Dispersion: violet deviated more than red. Rainbow results from dispersion + TIR in raindrops.

**Rules.** δ_m = 2i − A at minimum deviation.

**Worked example.** A = 60°, δ_m = 30°: n = sin 45°/sin 30° = 0.707/0.5 = 1.414.

**Common errors**
- Using any δ in the n formula; it applies only at minimum deviation.

### 9.13a Dispersion of light by a prism

**Definition.** **Dispersion** is the splitting of white light into its constituent colours on passing through a prism, because refractive index depends on wavelength.

**Key facts**
1. n_violet > n_red, so violet deviates most and red least (Cauchy: n = A + B/λ²).
2. **Angular dispersion** = δ_v − δ_r = (n_v − n_r)A for a small-angle prism.
3. **Dispersive power** ω = (n_v − n_r)/(n_y − 1), where n_y is the index for the mean (yellow) ray; it is a pure number depending only on the material.
4. Mean deviation δ_y = (n_y − 1)A. Hence ω = (δ_v − δ_r)/δ_y.
5. A second inverted prism of different material can recombine the colours (no deviation: achromatic combination) or give deviation without dispersion.
6. Rainbows arise from dispersion plus total internal reflection inside raindrops; the primary bow has red outermost.

**Rules.** Achromatic combination of thin prisms: ω₁A₁ + ω₂A₂ = 0 (dispersion cancels).

**Worked example.** n_v = 1.532, n_r = 1.514, n_y = 1.522, A = 10°: angular dispersion = 0.018 × 10° = 0.18°; ω = 0.018/0.522 = 0.0345.

**Common errors.** Saying red deviates more; confusing angular dispersion (degrees) with dispersive power (dimensionless).

> **🧠 Mnemonic — Order of colours (spectrum)**
> **VIBGYOR**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* Standard rainbow word; violet bends most, red least, so the order from the base of the prism is V to R.

### 9.14 Microscopes and astronomical telescopes (reflecting and refracting) with magnifying power

**Definition.** A **microscope** views tiny nearby objects; a **telescope** views distant objects.

**Key facts**
1. **Simple microscope** (magnifier): m = 1 + D/f (image at D = 25 cm); m = D/f at infinity.
2. **Compound microscope:** m = m_o m_e = (v_o/|u_o|)(1 + D/f_e); for final image at infinity m ≈ (L/f_o)(D/f_e), L = tube length.
3. **Refracting telescope** (normal adjustment): m = f_o/f_e; tube length f_o + f_e. Near point adjustment: m = (f_o/f_e)(1 + f_e/D).
4. **Reflecting telescope:** objective is a concave (parabolic) mirror; no chromatic aberration, brighter image, easier to support; Cassegrain design with secondary mirror.
5. Resolving power of telescope increases with aperture.

**Rules.** m = −f_o/f_e (inverted image).

**Worked example.** Telescope f_o = 100 cm, f_e = 5 cm: m = 20; tube length 105 cm.

**Common errors**
- Confusing tube length formulas for microscope and telescope.

> **🧠 Mnemonic — Lens/mirror image distance signs**
> **"New Cartesian: Left is Less"**
> Distances measured from the pole/optical centre; left of it (against incident light) negative; right and upward positive.
> *Why it sticks:* object on the left means u is negative.

---

### 9.15 The human eye

**Definition.** The **human eye** is a natural optical instrument in which the cornea and lens form a real, inverted image on the light-sensitive **retina**.

**Key facts**
1. Parts: cornea (most refraction), aqueous humour, iris and pupil (control light), crystalline lens (fine focussing), vitreous humour, retina (rods and cones), optic nerve.
2. **Accommodation**: ciliary muscles change the lens focal length to focus near and far objects.
3. Far point of the normal eye is at infinity; **near point** is 25 cm.
4. **Myopia** (short-sightedness): far point nearer than infinity; corrected with a **concave** lens.
5. **Hypermetropia** (long-sightedness): near point farther than 25 cm; corrected with a **convex** lens.
6. **Presbyopia**: loss of accommodation with age; bifocal lenses.
7. **Astigmatism**: unequal curvature in different planes; cylindrical lens.

**Rules.** Correcting lens for myopia: f = −(far point distance); for hypermetropia: 1/f = 1/25 − 1/d_near (cm, with sign convention).

**Worked example.** A myopic eye has far point 80 cm: it needs a concave lens of f = −80 cm, so power P = −1/0.8 = −1.25 D.

**Common errors**
- Interchanging concave and convex corrections.
- Saying the image on the retina is erect (it is inverted; the brain interprets it).

> **🧠 Mnemonic — Eye defects and lenses**
> **MC-HC: Myopia Concave, Hypermetropia Convex**
> M — Myopia ➜ Concave lens
> H — Hypermetropia ➜ Convex lens
> *Why it sticks:* matching letters (My-Con, Hy-Con(vex))

## Chapter 10 — Wave Optics

### 10.1 Wave front and Huygens' principle

**Definition.** A **wavefront** is the locus of points oscillating in the same phase. **Huygens' principle:** every point on a wavefront is a source of secondary wavelets; the new wavefront is the forward envelope of these wavelets.

**Key facts**
1. Point source: spherical wavefront; distant source: plane wavefront; line source: cylindrical.
2. Rays are perpendicular to the wavefront.
3. Wavelets travel with the wave speed; backward wave is neglected.

**Rules.** New wavefront after time t: tangent to spheres of radius vt.

**Worked example.** After 2×10⁻⁹ s a wavelet in air has radius 3×10⁸×2×10⁻⁹ = 0.6 m.

**Common errors**
- Treating wavefront and ray as the same thing.

### 10.2 Reflection and refraction of plane waves at a plane surface using wave fronts

**Definition.** Huygens' construction applied to a plane wavefront striking a plane boundary.

**Key facts**
1. Reflection: wavefront AB meets the surface; wavelets from A and C give the reflected wavefront.
2. Refraction: speed changes v₁ → v₂ while frequency is constant.
3. Slower medium: the wavefront bends toward the normal; wavelength shortens.
4. Light slows in a denser medium, supporting the wave theory over Newton's corpuscular theory (which predicted faster).

**Rules.** λ₂/λ₁ = v₂/v₁ = n₁/n₂.

**Worked example.** n = 1.5: v = 2×10⁸ m/s; λ(600 nm in air) = 400 nm in glass.

**Common errors**
- Saying frequency changes on refraction.

### 10.3 Proof of laws of reflection and refraction

**Definition.** Using Huygens' construction one proves (i) i = r and (ii) sin i / sin r = v₁/v₂ = n.

**Key facts**
1. Reflection: triangles ABC and AEC are congruent (AE = BC = vτ; AC common) ⇒ ∠i = ∠r.
2. Refraction: BC = v₁τ, AE = v₂τ. In ΔABC sin i = BC/AC = v₁τ/AC; in ΔAEC sin r = AE/AC = v₂τ/AC. So sin i/sin r = v₁/v₂ = n₂/n₁.
3. Reflection also needs the incident, reflected rays and normal to be coplanar.

**Rules.** Snell's law: n₁ sin i = n₂ sin r.

**Worked example.** Light travels at 3×10⁸ m/s in air and 2×10⁸ in glass: sin i / sin r = 1.5.

**Common errors**
- Writing v₂/v₁ instead of v₁/v₂.

### 10.4 Interference — Young's double-slit experiment and expression for fringe width, coherent sources, sustained interference of light

**Definition.** **Interference** is the redistribution of energy when two coherent waves superpose. **Coherent sources** have a constant phase difference and the same frequency.

**Key facts**
1. Sustained interference needs coherent sources of nearly equal amplitudes (obtained by dividing a single wavefront).
2. Path difference Δ = nλ ⇒ bright; Δ = (n + ½)λ ⇒ dark. Phase difference φ = 2πΔ/λ.
3. YDSE: slits separated by d, screen at D. Path difference at y: Δ = yd/D.
4. Bright fringes y_n = nλD/d; dark y_n = (n + ½)λD/d.
5. **Fringe width β = λD/d**, same for bright and dark.
6. Intensity I = I₁ + I₂ + 2√(I₁I₂) cosφ; I_max/I_min = (a₁ + a₂)²/(a₁ − a₂)².
7. In water, β falls to β/n. With white light: central white, coloured fringes on either side.
8. Two independent sources (bulbs) cannot give sustained interference.

**Rules.** β = λD/d. Inserting a thin film of thickness t and index n over one slit shifts the pattern by (n − 1)tD/d.

**Worked example.** d = 0.5 mm, D = 1 m, λ = 600 nm: β = 6×10⁻⁷×1/5×10⁻⁴ = 1.2 mm.

**Common errors**
- Using the angular fringe width for linear; forgetting units (nm to m).

> **🧠 Mnemonic — YDSE fringe width**
> **"Lambda D over d"**
> β = λ D / d (wavelength × screen distance, divided by slit separation)
> *Why it sticks:* more wavelength or distance widens, wider slit gap narrows.

### 10.5 Diffraction due to a single slit, width of central maximum

**Definition.** **Diffraction** is the bending of waves around obstacles/slit edges of size comparable to λ.

**Key facts**
1. Single slit width a: minima at a sinθ = nλ (n = ±1, ±2...).
2. Secondary maxima at a sinθ ≈ (n + ½)λ, much weaker.
3. Angular half-width of central maximum θ = λ/a; linear width of central maximum = 2λD/a.
4. Central maximum is twice as wide as the others and brightest.
5. Decreasing a widens the pattern; increasing λ widens it too.
6. Interference vs. diffraction: interference has equally spaced, similar-intensity fringes; diffraction fringes have rapidly falling intensity and unequal width.

**Rules.** a sinθ = nλ for minima.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: width = 2×5×10⁻⁷×1/2×10⁻⁴ = 5 mm.

**Common errors**
- Applying a sinθ = nλ for bright fringes (it is for dark).

---

### 10.6 Polarisation and plane-polarised light

**Definition.** **Polarisation** is the restriction of the vibrations of the electric vector of a light wave to one plane perpendicular to the direction of propagation; such light is **plane-polarised**.

**Key facts**
1. Only transverse waves can be polarised, so polarisation proves light is transverse; sound (longitudinal) cannot be polarised.
2. Ordinary (unpolarised) light has electric vectors vibrating in all directions in the transverse plane.
3. Methods: dichroism (Polaroids), reflection (Brewster angle), scattering, double refraction.
4. Plane of vibration contains E and direction of propagation; plane of polarisation is perpendicular to the plane of vibration.
5. Intensity of unpolarised light after one ideal polariser falls to I₀/2.

**Rules.** Malus's law: I = I₀cos²θ for polarised light passing through an analyser at angle θ to the polariser.

**Worked example.** I₀ = 8 W/m² polarised light, θ = 60°: I = 8×cos²60° = 8×0.25 = 2 W/m².

**Common errors**
- Thinking sound waves can be polarised.
- Using I₀ for unpolarised light in Malus's law without halving first.

### 10.7 Brewster's law

**Definition.** **Brewster's law:** when unpolarised light is incident on a transparent surface at the **polarising (Brewster) angle i_B**, the reflected light is completely plane-polarised and the reflected and refracted rays are at 90° to each other.

**Key facts**
1. tan i_B = μ, where μ is the refractive index of the medium.
2. At i_B, i_B + r = 90°.
3. Reflected light is polarised perpendicular to the plane of incidence; refracted light is partially polarised.
4. For glass (μ = 1.5), i_B ≈ 56.3°; for water (μ = 1.33), i_B ≈ 53°.

**Rules.** tan i_B = μ.

**Worked example.** For a glass of refractive index √3, i_B = tan⁻¹(1.732) = 60°.

**Common errors**
- Saying the refracted ray is completely polarised (it is only partially).
- Mixing up i_B (tan i_B = μ) with the critical angle (sin C = 1/μ).

> **🧠 Mnemonic — Brewster angle**
> **Tan = μ, B for Brewster**
> tan i_B = μ
> i_B + r = 90°
> *Why it sticks:* 'B' in tan-B ties Brewster to tangent.

### 10.7a Malus's law

**Definition.** **Malus's law:** when completely plane-polarised light of intensity I₀ falls on an analyser whose axis makes angle θ with the polarisation direction, the transmitted intensity is I = I₀cos²θ.

**Key facts**
1. Unpolarised light through one polaroid: intensity falls to I₀/2 and becomes plane-polarised.
2. θ = 0°: I = I₀ (maximum); θ = 90° (crossed polaroids): I = 0.
3. Amplitude transmitted = E₀cosθ.
4. Rotating the analyser through 360° gives two maxima and two minima.

**Rules.** I = I₀cos²θ (θ between the transmission axes); for unpolarised input to two polaroids at angle θ: I = (I₀/2)cos²θ.

**Worked example.** Unpolarised light I₀ passes through two polaroids at 60°: I = (I₀/2)(cos60°)² = (I₀/2)(1/4) = I₀/8.

**Common errors.** Applying cos²θ to the first polaroid for unpolarised light (it simply halves the intensity); using cosθ for intensity (it is for amplitude).

> **🧠 Mnemonic — Malus's law**
> **Cos-Square**
> I — Intensity after analyser = I₀ cos²θ
> θ — angle between the axes; 0° bright, 90° dark
> *Why it sticks:* "Malus is Cos-Square": the same two words every time.

### 10.8 Polaroids

**Definition.** A **Polaroid** is a sheet containing long-chain molecules aligned in one direction (pass axis) that transmits only light vibrating along that axis and absorbs the perpendicular component.

**Key facts**
1. Two Polaroids with axes parallel pass maximum light; crossed (90°) pass none.
2. Unpolarised light through a Polaroid: intensity I₀/2, plane-polarised.
3. Uses: sunglasses and windscreens (cut glare), 3-D glasses, LCD displays, photographic filters, stress analysis.

**Rules.** Malus's law: I = I₀cos²θ.

**Worked example.** Unpolarised light of intensity I passes through a polariser then an analyser at 45°: I₁ = I/2; I₂ = (I/2)cos²45° = I/4.

**Common errors**
- Forgetting that the first polariser halves unpolarised light.
- Assuming crossed Polaroids always give zero (a third Polaroid between them restores light).

## Chapter 11 — Dual Nature of Radiation and Matter

### 11.1 Photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficient frequency falls on it.

**Key facts**
1. **Work function** φ₀: minimum energy to free an electron (eV). **Threshold frequency** ν₀ = φ₀/h.
2. **Stopping potential** V₀: retarding voltage that stops the fastest photoelectrons: eV₀ = K_max.
3. Alkali metals have low φ₀ (Cs ~ 2.1 eV).
4. Photocurrent is proportional to intensity (above ν₀) and saturates.
5. Typical electron-volt: 1 eV = 1.6×10⁻¹⁹ J; E(eV) = 1240/λ(nm).

**Rules.** K_max = hν − φ₀.

**Worked example.** λ = 400 nm: E = 1240/400 = 3.1 eV; if φ₀ = 2.1 eV, K_max = 1.0 eV and V₀ = 1.0 V.

**Common errors**
- Thinking brightness can compensate for a below-threshold frequency.

### 11.2 Hertz and Lenard's observations

**Definition.** Hertz (1887) found that sparks occur more readily when UV falls on the electrodes; Lenard and Hallwachs studied the effect on metal plates in vacuum tubes.

**Key facts (experimental)**
1. Emission is instantaneous (≤ 10⁻⁹ s) even at low intensity.
2. For a given metal there is a threshold frequency ν₀; below it no emission however intense.
3. Above ν₀, photocurrent ∝ intensity.
4. K_max independent of intensity; depends linearly on ν.
5. Wave theory failed on points 1, 2 and 4: it predicted a time lag, intensity-dependent K, and no threshold.

**Rules.** V₀ vs ν graph is a straight line, slope h/e, intercept ν₀.

**Worked example.** Slope of V₀–ν graph = 4.1×10⁻¹⁵ V s ⇒ h = 4.1×10⁻¹⁵×1.6×10⁻¹⁹ = 6.6×10⁻³⁴ J s.

**Common errors**
- Plotting K_max against intensity expecting a rise.

> **🧠 Mnemonic — Photoelectric facts**
> **"TIPS"**
> T — Threshold frequency exists
> I — Instantaneous emission
> P — Photocurrent ∝ intensity
> S — Stopping potential depends on frequency, not intensity
> *Why it sticks:* the four "tips" that wave theory could not explain.

### 11.3 Einstein's photoelectric equation and the particle nature of light

**Definition.** Light consists of photons, each of energy E = hν = hc/λ and momentum p = h/λ. **Einstein's equation:** hν = φ₀ + K_max.

**Key facts**
1. h = 6.63×10⁻³⁴ J s.
2. One photon ejects one electron (all-or-none).
3. eV₀ = hν − φ₀ ⇒ V₀ = (h/e)ν − φ₀/e.
4. Photon rest mass is zero; travels at c; energy and momentum conserved.
5. Intensity = number of photons per unit area per unit time × hν.

**Rules.** K_max = hν − hν₀ = h(ν − ν₀).

**Worked example.** Threshold wavelength 5000 Å, light of 4000 Å: φ₀ = 1240/500 = 2.48 eV; E = 3.1 eV; K_max = 0.62 eV.

**Common errors**
- Applying K = hν (forgetting work function).

### 11.4 Matter waves and the de Broglie relation

**Definition.** **de Broglie hypothesis:** moving particles have an associated wave of wavelength λ = h/p = h/mv.

**Key facts**
1. For electron accelerated through V volts: λ = 12.27/√V Å = 1.227/√V nm.
2. In terms of kinetic energy K: λ = h/√(2mK).
3. Verified by Davisson-Germer (electron diffraction from nickel) and G.P. Thomson.
4. Macroscopic bodies have negligible λ (e.g. 1 kg at 1 m/s: 6.6×10⁻³⁴ m).
5. Uncharged and charged particles both have matter waves; the wave is not electromagnetic.

**Rules.** λ = h/√(2meV) for charged particle; for α-particle λ = 0.101/√V Å; for proton λ = 0.286/√V Å.

**Worked example.** Electron at 100 V: λ = 12.27/10 = 1.227 Å.

**Common errors**
- Using non-SI units for mass; mixing λ = h/mv for photons (use h/p = hc/E).

---

## Chapter 12 — Atoms

### 12.1 Alpha-particle scattering experiment

**Definition.** The **Geiger-Marsden experiment** (1909, under Rutherford) fired α-particles at a thin gold foil and observed scattering angles.

**Key facts**
1. Most α passed straight through; a small fraction deflected by small angles; about 1 in 8000 deflected by more than 90°; a few back-scattered.
2. Large-angle scattering showed a tiny, dense, positively charged nucleus.
3. Impact parameter b: head-on (b = 0) gives 180° scattering; b = Ze² cot(θ/2)/(4πε₀K).
4. Distance of closest approach r₀ = 2kZe²/K = Ze²/(2πε₀K).
5. Nuclear size ~10⁻¹⁵ m versus atomic size ~10⁻¹⁰ m.

**Rules.** r₀ = (1/4πε₀)(2Ze²)/K_α.

**Worked example.** α of 5.5 MeV on gold (Z = 79): r₀ = 9×10⁹×2×79×(1.6×10⁻¹⁹)²/(5.5×1.6×10⁻¹³) = 4.1×10⁻¹⁴ m.

**Common errors**
- Saying electrons deflected α-particles; they are too light.

### 12.2 Rutherford's model of the atom

**Definition.** **Rutherford's model:** an atom has a central, tiny, positively charged nucleus containing almost all the mass, with electrons revolving around it under Coulomb attraction.

**Key facts**
1. Centripetal force from Coulomb force: mv²/r = kZe²/r².
2. Total energy E = −kZe²/(2r) (negative, bound).
3. Shortcomings: an accelerating electron would radiate and spiral into the nucleus (atoms unstable); predicts continuous spectrum, whereas atoms show line spectra.

**Rules.** KE = −E = kZe²/2r; PE = −kZe²/r.

**Worked example.** For hydrogen-like orbit KE = 13.6 eV at n=1; E = −13.6 eV.

**Common errors**
- Forgetting that KE equals −E, PE = 2E.

### 12.3 Bohr model

**Definition.** **Bohr's postulates (1913):** (1) electrons move in certain stationary circular orbits without radiating; (2) allowed orbits have angular momentum L = nh/2π; (3) radiation is emitted/absorbed in a jump between orbits: hν = E_i − E_f.

**Key facts**
1. Radius r_n = n²a₀/Z; a₀ = 0.529 Å.
2. Speed v_n = (Z/n)(c/137) = 2.19×10⁶ Z/n m/s.
3. Energy E_n = −13.6 Z²/n² eV.
4. Time period T ∝ n³; frequency ∝ 1/n³.
5. Works for hydrogen-like ions (He⁺, Li²⁺); fails for multi-electron atoms.
6. de Broglie explanation: 2πr = nλ (standing wave).

**Rules.** L = mvr = nh/2π.

**Worked example.** n = 3 orbit radius in H: 9×0.529 = 4.76 Å; speed = 2.19×10⁶/3 = 7.3×10⁵ m/s.

**Common errors**
- Applying Bohr's theory to helium atom (two electrons).

### 12.4 Energy levels

**Definition.** The allowed energies of the atom: E_n = −13.6/n² eV (hydrogen).

**Key facts**
1. n = 1: ground state, −13.6 eV; n = 2: −3.4 eV; n = 3: −1.51 eV; n = 4: −0.85 eV; n = ∞: 0.
2. Ionisation energy of H = 13.6 eV; excitation energy of first excited state = 10.2 eV.
3. Energy levels get closer as n increases.
4. Binding energy of the electron in level n = 13.6/n² eV.
5. Number of spectral lines from level n: n(n − 1)/2.

**Rules.** ΔE = 13.6(1/n_f² − 1/n_i²) eV.

**Worked example.** Transition n = 3 → 2: ΔE = 13.6(1/4 − 1/9) = 1.89 eV; λ = 1240/1.89 = 656 nm.

**Common errors**
- Treating ionisation energy as negative.

### 12.5 Hydrogen spectrum

**Definition.** Hydrogen emits discrete lines given by 1/λ = R(1/n_f² − 1/n_i²), Rydberg constant R = 1.097×10⁷ m⁻¹.

**Key facts**
1. **Lyman** (n_f = 1): ultraviolet.
2. **Balmer** (n_f = 2): visible (Hα 656 nm, Hβ 486 nm, Hγ 434 nm).
3. **Paschen** (n_f = 3), **Brackett** (4), **Pfund** (5): infrared.
4. Series limit: n_i = ∞; shortest-λ line of a series.
5. Balmer first line: 1/λ = R(1/4 − 1/9) = 5R/36 ⇒ λ = 656 nm.
6. Emission lines vs absorption lines (dark Fraunhofer lines).

**Rules.** 1/λ = R Z²(1/n_f² − 1/n_i²) for hydrogen-like ions.

**Worked example.** Lyman series limit: 1/λ = R ⇒ λ = 1/1.097×10⁷ = 91.2 nm.

**Common errors**
- Mixing up which series lies in the visible region.

> **🧠 Mnemonic — Hydrogen spectral series (n_f = 1 to 5)**
> **"Let's Be Pretty Because Parties are Fun"** (Lyman, Balmer, Paschen, Brackett, Pfund)
> L — Lyman (n=1, UV)
> B — Balmer (n=2, visible)
> P — Paschen (n=3, IR)
> B — Brackett (n=4, IR)
> P — Pfund (n=5, IR)
> *Why it sticks:* alphabetical-initial sentence; only Balmer is visible, Lyman is the "ultra" one.

---

## Chapter 13 — Nuclei

### 13.1 Composition and size of the nucleus

**Definition.** The nucleus contains **protons** (Z) and **neutrons** (N); A = Z + N is the **mass number**. Nuclei with same Z but different A are **isotopes**; same A, different Z **isobars**; same N **isotones**.

**Key facts**
1. Radius R = R₀A^(1/3), R₀ = 1.2 fm (1.2×10⁻¹⁵ m).
2. Volume ∝ A ⇒ density is constant ≈ 2.3×10¹⁷ kg m⁻³, independent of A.
3. Atomic mass unit 1 u = 1.66×10⁻²⁷ kg = 931.5 MeV/c².
4. Neutron discovered by Chadwick (1932). m_p = 1.00727 u, m_n = 1.00866 u.
5. Notation ᴬ_Z X.

**Rules.** R ∝ A^(1/3); R₂/R₁ = (A₂/A₁)^(1/3).

**Worked example.** Radius of ²⁷Al: 1.2×27^(1/3) = 1.2×3 = 3.6 fm.

**Common errors**
- Writing density as depending on A.

### 13.2 Nuclear force

**Definition.** The **nuclear force** is the strong attractive force between nucleons holding the nucleus together.

**Key facts**
1. Much stronger than Coulomb force at ≈ 1 fm; short range (~2–3 fm), negligible beyond.
2. Charge independent (p-p, n-n, p-n same).
3. Attractive between 0.8–2 fm, repulsive below 0.8 fm.
4. Saturated, spin dependent, non-central.
5. Not an inverse-square force.

**Rules.** Potential energy curve minimum at r ≈ 0.8 fm.

**Worked example.** Nuclear force on a nucleon is practically independent of how many other nucleons are present because of saturation.

**Common errors**
- Calling it gravitational or electrostatic.

### 13.3 Mass-energy relation and mass defect

**Definition.** **Einstein's relation:** E = mc². **Mass defect** Δm = [Zm_p + (A − Z)m_n] − M_nucleus.

**Key facts**
1. Binding energy B.E. = Δm c²; with Δm in u, B.E. = Δm × 931.5 MeV.
2. Mass of the nucleus is less than the sum of its nucleons.
3. 1 u ↔ 931.5 MeV; 1 MeV = 1.6×10⁻¹³ J.

**Rules.** B.E. = [Zm_p + (A − Z)m_n − M] c².

**Worked example.** ⁴He: M = 4.0015 u (nuclear). Δm = 2(1.00727) + 2(1.00866) − 4.0015 = 4.03186 − 4.0015 = 0.03036 u; B.E. = 28.3 MeV.

**Common errors**
- Using atomic mass with nuclear masses without adjusting electrons.

### 13.4 Binding energy per nucleon and its variation with mass number

**Definition.** **Binding energy per nucleon** = B.E./A.

**Key facts**
1. Rises steeply to ~8 MeV for light nuclei, peaks ≈ 8.75 MeV near ⁵⁶Fe (A ≈ 56–62), then declines slowly to ~7.6 MeV at A ≈ 238.
2. ⁴He has a high value (7.07 MeV) — particularly stable; ²H is ~1.1 MeV.
3. Most stable nuclei lie near the peak.
4. Heavy nuclei split (fission) and light nuclei merge (fusion) to move up the curve and release energy.

**Rules.** Energy released = (B.E. per nucleon of product − of reactant) × A.

**Worked example.** Splitting 1 heavy nucleus of A = 240 (7.6 MeV/nucleon) into two A = 120 (8.5 MeV): Q = 240×0.9 = 216 MeV.

**Common errors**
- Describing the curve as monotonic.

### 13.4a Radioactivity

**Definition.** **Radioactivity** is the spontaneous emission of α, β or γ radiation from unstable nuclei (Becquerel, 1896).

**Key facts**
1. **Law of decay:** the rate of decay is proportional to the number of undecayed nuclei: dN/dt = −λN, so N = N₀e^(−λt).
2. **Half-life** T_½ = 0.693/λ; **mean life** τ = 1/λ = 1.44 T_½. Activity R = λN = R₀e^(−λt); SI unit becquerel (Bq) = 1 decay/s; 1 curie = 3.7×10¹⁰ Bq.
3. **α-decay:** ZXᴬ -> Z−2Yᴬ⁻⁴ + ₂He⁴ (A decreases by 4, Z by 2). **β⁻ decay:** n -> p + e⁻ + antineutrino (Z increases by 1, A unchanged). **β⁺ decay:** p -> n + e⁺ + neutrino. **γ-decay:** de-excitation, no change in Z or A.
4. γ-rays are the most penetrating, α the least ionising-range but most ionising.
5. After n half-lives: N = N₀/2ⁿ.

**Rules.** N = N₀(½)^(t/T_½); both Z and A are conserved in every decay.

**Worked example.** T_½ = 5 yr; fraction left after 15 yr = (½)³ = 1/8 = 12.5%.

**Common errors.** Taking half-life as "half the life" (the sample never reaches zero in a finite number of half-lives); forgetting the antineutrino in β decay; writing the α-particle as ₂He⁴ but changing A by 2.

> **🧠 Mnemonic — Penetrating power of radiations**
> **α < β < γ**
> α — Alpha stopped by paper
> β — Beta stopped by aluminium sheet
> γ — Gamma needs thick lead/concrete
> *Why it sticks:* Alphabetical order equals increasing penetration (Alpha, Beta, Gamma).

### 13.5 Nuclear fission and fusion

**Definition.** **Fission:** splitting of a heavy nucleus into two medium nuclei, e.g. n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV. **Fusion:** joining of light nuclei, e.g. ²H + ²H → ³He + n + 3.27 MeV.

**Key facts**
1. Fission: chain reaction, moderators (heavy water, graphite), control rods (cadmium, boron), critical mass; used in reactors and atomic bombs.
2. Fusion: needs ~10⁷–10⁸ K (thermonuclear), powers the Sun (p–p cycle: 4¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV).
3. Energy per unit mass is greater for fusion than fission.
4. Radioactive decay: N = N₀e^(−λt), T_½ = 0.693/λ, mean life τ = 1/λ; activity R = λN.
5. Fusion yields little radioactive waste; fission yields a lot.

**Rules.** Q = (Σm_reactants − Σm_products) × 931.5 MeV.

**Worked example.** Half-life 10 days, 80 g sample: after 30 days (3 half-lives) 80/8 = 10 g remain.

**Common errors**
- Assuming fusion occurs at room temperature.

> **🧠 Mnemonic — Fission versus fusion**
> **"Fission Splits big, Fusion Fuses small"**
> Fission — heavy nucleus (U-235) splits, chain reaction, reactors
> Fusion — light nuclei (H) merge, needs extreme heat, Sun
> *Why it sticks:* the first letters match the action.

---

## Chapter 14 — Semiconductor Electronics: Materials, Devices and Simple Circuits

### 14.1 Energy bands in conductors, semiconductors and insulators (qualitative)

**Definition.** In solids the atomic levels broaden into **bands**: the filled **valence band (VB)** and empty **conduction band (CB)**, separated by the **energy gap E_g**.

**Key facts**
1. **Conductors:** VB and CB overlap (E_g = 0).
2. **Semiconductors:** small E_g (Si 1.1 eV, Ge 0.67 eV).
3. **Insulators:** large E_g (> 3 eV, diamond ~5.4 eV).
4. Resistivity: conductors 10⁻² to 10⁻⁸ Ω m; semiconductors 10⁻⁵ to 10⁶; insulators > 10⁸.
5. Semiconductors have negative temperature coefficient of resistance.

**Rules.** Conductivity increases as E_g decreases / T rises.

**Worked example.** A photon needs hν ≥ E_g to excite an electron in Si: λ ≤ 1240/1.1 ≈ 1130 nm.

**Common errors**
- Saying a semiconductor at 0 K conducts.

### 14.2 Intrinsic and extrinsic semiconductors — p-type and n-type

**Definition.** An **intrinsic** semiconductor is pure (n_e = n_h = n_i). An **extrinsic** semiconductor is doped with impurity.

**Key facts**
1. **n-type:** pentavalent dopant (P, As, Sb) — donor; majority carriers electrons, minority holes.
2. **p-type:** trivalent dopant (B, Al, In, Ga) — acceptor; majority holes.
3. Overall neutral.
4. Mass action: n_e n_h = n_i².
5. Doping ~1 in 10⁸; conductivity σ = e(n_eµ_e + n_hµ_h).
6. Donor level just below CB; acceptor level just above VB.

**Rules.** I = I_e + I_h.

**Worked example.** n_i = 1.5×10¹⁶ m⁻³; doped so n_e = 4.5×10²² ⇒ n_h = (1.5×10¹⁶)²/4.5×10²² = 5×10⁹ m⁻³.

**Common errors**
- Thinking n-type is negatively charged.

> **🧠 Mnemonic — Dopant type**
> **"Five makes n, Three makes p"**
> Group V (P, As, Sb) → n-type (extra electron); Group III (B, Al, Ga, In) → p-type (hole)
> *Why it sticks:* "N" has an extra negative, five bonds one too many.

### 14.3 p-n junction

**Definition.** A **p-n junction** is formed when p-type and n-type regions are joined on the same crystal.

**Key facts**
1. Diffusion of carriers creates the **depletion region** with immobile ions and a **barrier potential** (Si ≈ 0.7 V, Ge ≈ 0.3 V).
2. Drift current opposes diffusion current; equilibrium at no net current.
3. Depletion width: few µm to 0.1 µm.
4. Field direction: from n to p side.

**Rules.** Forward bias: p to +, n to −; reverse bias the opposite.

**Worked example.** Depletion layer thickness 10⁻⁶ m with barrier 0.6 V gives field 6×10⁵ V/m.

**Common errors**
- Thinking free charges remain in the depletion layer.

### 14.4 Semiconductor diode — I-V characteristics in forward and reverse bias

**Definition.** A **diode** is a p-n junction with two terminals that conducts mainly in one direction.

**Key facts**
1. Forward: applied voltage reduces the barrier; current negligible until **knee/threshold voltage** (≈ 0.7 V Si, 0.3 V Ge), then rises exponentially (mA).
2. Reverse: barrier increases; tiny leakage current (µA) due to minority carriers; nearly constant until breakdown.
3. Dynamic resistance r = ΔV/ΔI.
4. Forward resistance small (tens of Ω); reverse very large (≥ 10⁶ Ω).

**Rules.** Series resistor limits forward current.

**Worked example.** 5 V supply, Si diode, 430 Ω: I = (5 − 0.7)/430 = 10 mA.

**Common errors**
- Treating a forward-biased diode as ideal short with zero drop.

### 14.5 Application as a rectifier

**Definition.** A **rectifier** converts AC to DC using the one-way conduction of a diode.

**Key facts**
1. **Half-wave:** one diode; output only in positive half cycle; output frequency = input frequency (50 Hz).
2. **Full-wave:** two diodes with centre-tapped transformer (or four-diode bridge); output frequency = 2× input (100 Hz).
3. Ripple is smoothed with a capacitor filter (or LC / π filter).
4. DC component: half-wave I₀/π; full-wave 2I₀/π.
5. Rectification efficiency: half-wave 40.6%, full-wave 81.2% (ideal).

**Rules.** Output frequency: half = f, full = 2f.

**Worked example.** A 50 Hz input to a full-wave rectifier gives 100 Hz pulses.

**Common errors**
- Saying the output of a rectifier is pure DC without a filter.

### 14.6 Special-purpose p-n junction diodes — LED, photodiode, solar cell

**Definition.** Diodes designed for optoelectronic function: **LED** (emits light under forward bias), **photodiode** (detects light under reverse bias), **solar cell** (generates emf from light, no bias).

**Key facts**
1. **LED:** heavily doped, forward-biased; radiative recombination; made of GaAs, GaP, GaAsP (not Si/Ge); colour set by E_g; low power, long life, fast.
2. **Photodiode:** reverse bias; photons with hν > E_g create electron–hole pairs, increasing reverse current; used in optical detectors, remote sensing; intensity-dependent.
3. **Solar cell:** p-n junction with unbiased, large area; emf ~0.5–0.6 V from photon-generated pairs; E_g ~1.5 eV is ideal; used in satellites, calculators; materials Si, GaAs, CdTe, CuInSe₂.
4. **Zener diode** (practical): heavily doped, reverse breakdown at fixed V_z, used as a voltage regulator.

**Rules.** Light of hν ≥ E_g needed to excite photodiode / solar cell.

**Worked example.** LED with E_g = 1.9 eV: λ = 1240/1.9 ≈ 650 nm (red).

**Common errors**
- Biasing a photodiode forward.

> **🧠 Mnemonic — Biasing of optoelectronic devices**
> **"LED Lights Forward, Photodiode Prefers Reverse, Solar Self-sufficient"**
> LED — forward bias, emits light
> Photodiode — reverse bias, detects light
> Solar cell — no bias, generates power
> *Why it sticks:* the initial letters tie each device to its bias.

### 14.7 Zener diode and its use as a voltage regulator

**Definition.** A **Zener diode** is a heavily doped p-n junction designed to operate in reverse **breakdown** at a sharp, fixed voltage called the **Zener voltage V_z**; used as a **voltage regulator**.

**Key facts**
1. Heavy doping makes the depletion region very thin, so breakdown occurs by Zener effect (field emission) and avalanche multiplication; once reached, the voltage across the diode stays nearly constant while current varies widely.
2. It is connected in **reverse bias** in parallel with the load, with a series resistor R_s to limit current.
3. Regulation: if the input voltage rises, extra current flows through the Zener and the drop across R_s increases, keeping the load voltage ≈ V_z. If the load current changes, the Zener current adjusts oppositely.
4. In forward bias it behaves like an ordinary diode.
5. Its reverse I-V characteristic (measured in the practical) is nearly vertical at V_z.

**Rules.** I_s = (V_in − V_z)/R_s; I_s = I_z + I_L (load current I_L = V_z/R_L).

**Worked example.** V_in = 12 V, V_z = 6 V, R_s = 200 Ω, R_L = 1 kΩ. I_s = (12 − 6)/200 = 30 mA; I_L = 6/1000 = 6 mA; I_z = 30 − 6 = 24 mA. Load voltage is 6 V.

**Common errors**
- Connecting the Zener in forward bias for regulation.
- Omitting the series resistor, which lets the current destroy the diode.

> **🧠 Mnemonic — Zener regulator circuit**
> **"Zener Stays Reverse, Resistor Rescues"**
> Zener — reverse biased, in parallel with load
> Stays — voltage stays at V_z
> Resistor — series R_s drops the excess voltage and limits current
> *Why it sticks:* reverse + resistor are the two things people forget.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Properties of electric field lines | SPIN-C | Start +/end −; Perpendicular to conductor; no Intersect; No closed loops; Closer = stronger |
| 2 | Gauss results | LPS | Line λ/2πε₀r; Plane σ/2ε₀; Shell zero inside |
| 3 | Conductor in electrostatics | E-ZIP | E zero inside; Zero in cavity; charge Is on surface; Potential constant |
| 4 | Capacitor energy | Half Cee Vee Squared | ½QV = ½CV² = Q²/2C |
| 5 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9 |
| 6 | Fleming's left-hand rule | FBI | thuMb Force, First finger B, seCond finger I |
| 7 | Magnetic materials | Dia Repels, Para Pets, Ferro Fastens | Dia: χ<0; Para: weak +; Ferro: strong + |
| 8 | AC phase relations | ELI the ICE man | L: E leads I; C: I leads E |
| 9 | EM spectrum order | Raging Martians Invaded Venus Using X-ray Guns | Radio, Micro, IR, Visible, UV, X-ray, Gamma |
| 10 | Sign convention | New Cartesian: Left is Less | Distances against incident light negative |
| 11 | Fringe width | Lambda D over d | β = λD/d |
| 12 | Photoelectric facts | TIPS | Threshold, Instantaneous, Photocurrent ∝ intensity, Stopping potential ∝ frequency |
| 13 | Hydrogen series | Let's Be Pretty Because Parties are Fun | Lyman, Balmer, Paschen, Brackett, Pfund |
| 14 | Fission vs fusion | Fission Splits big, Fusion Fuses small | heavy splits; light merges |
| 15 | Dopants | Five makes n, Three makes p | Group V → n; Group III → p |
| 16 | Optoelectronic biasing | LED Lights Forward, Photodiode Prefers Reverse, Solar Self-sufficient | LED forward; photodiode reverse; solar none |
| 17 | Earth's magnetic elements | D-D-H | Declination, Dip, Horizontal component |
| 18 | Zener regulator | Zener Stays Reverse, Resistor Rescues | reverse biased, parallel to load, series R_s |
| 19 | Free vs bound charges | FREE-MOVE, BOUND-BOUND | FREE — conductors: charges move; BOUND — dielectrics: charges only shift (form dipoles) |
| 20 | Cyclotron facts | E-for-Energy, B-for-Bend | E — electric field in the gap gives Energy; B — magnetic field Bends the path; f = qB/2πm |
| 21 | Toroid vs solenoid | TOROID: In, Out zero | In the core: B = μ₀NI/2πr; Out (hole and outside): zero |
| 22 | B, H, M relation | B = μ₀(H + M): Both Helped by Magnetisation | B — total field; H — free-current field; M — magnetisation of the material |
| 23 | Hysteresis terms | RC: Remember Coercivity | R — Retentivity: B left at H = 0; C — Coercivity: H needed to make B = 0 |
| 24 | Motional emf | ε = B-L-V | B — field; L — length of conductor; V — velocity (all mutually perpendicular) |
| 25 | Eye defects and lenses | MC-HC: Myopia Concave, Hypermetropia Convex | M — Myopia ➜ Concave lens; H — Hypermetropia ➜ Convex lens |
| 26 | Brewster angle | Tan = μ, B for Brewster | tan i_B = μ; i_B + r = 90° |
| 27 | Order of colours in the dispersed spectrum | VIBGYOR | Violet, Indigo, Blue, Green, Yellow, Orange, Red (violet deviates most) |
| 28 | Penetrating power of radiations | α < β < γ | Alpha (paper) < Beta (aluminium) < Gamma (lead); ionising power is the reverse |

---
| 29 | Malus's law | Cos-Square | I = I₀cos²θ; 0° bright, 90° dark |

---

## Sources

- NCERT, Physics Part I and Part II — Textbook for Class XII (NCERT; MP Text Book Corporation edition).
- Parent syllabus: `../MP_Class-12_Science-PCB.md`, section 4.2 (Physics).
- MPBSE: https://mpbse.nic.in/ (weightage as reproduced in the parent syllabus; official blueprint PDFs not directly retrieved).
- Style: `NOTES_STYLE_GUIDE.md`.
