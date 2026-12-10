---
notes_for: school|GA|Class-12|Science-PCB
board: GBSHSE
level: Class 12 (Senior Secondary / HSSC)
subject: Physics
textbook: Physics — Textbook for Class XII, Parts I and II (NCERT, 2020 edition, reprint 2024, published by GBSHSE)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-16
---

# Goa Board (GBSHSE) Class 12 — Physics (code 4702): Complete Study Notes
*Based on the syllabus in `../GA_Class-12_Science-PCB.md` · Textbook: Physics, Class XII, Parts I and II (NCERT, 2020, reprint 2024)*

## How to use these notes
Each of the 14 board chapters is a `##` unit; the `###` headings are the NCERT sub-topics of that chapter that remain after the Board's deletion list. The syllabus file gives chapter titles and deletions but not sub-topic lists, so sub-topics are taken from the NCERT chapter structure. Mnemonics are marked 🧠 and decoded beneath; all are collected in the Master List.

> ⚠️ Unverified — the syllabus lists chapters and deletions only. Topics on the deletion list (e.g. cyclotron, eddy currents, meter bridge, potentiometer, Davisson–Germer, spectral series, radioactive decay law, nuclear reactor, special diodes) are not given full sections; they are flagged in brief. They remain in NEET (UG).

Constants used: e = 1.6×10⁻¹⁹ C; ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻²; 1/(4πε₀) = 9×10⁹ N m² C⁻²; μ₀ = 4π×10⁻⁷ T m A⁻¹; c = 3×10⁸ m/s; h = 6.63×10⁻³⁴ J s; mₑ = 9.1×10⁻³¹ kg; 1 u = 931.5 MeV/c².

---

## Unit 1 — Electric Charges and Fields (6 marks)

### 1.1 Electric charge and its properties

**Definition.** **Electric charge** is the property of matter that causes it to experience a force in an electric field. SI unit: coulomb (C).

**Key facts**
1. Two kinds: positive and negative; like charges repel, unlike attract.
2. **Additivity**: total charge is the algebraic sum.
3. **Conservation**: the net charge of an isolated system is constant.
4. **Quantisation**: q = ne, n an integer, e = 1.6×10⁻¹⁹ C.
5. Charging by friction and conduction (charging by induction is deleted for the current cycle).
6. Conductors have free electrons; insulators do not.

**Worked example.** Charge of 5×10¹² electrons = 5×10¹² × 1.6×10⁻¹⁹ = 8×10⁻⁷ C.

**Common errors.** Saying that charge is created on rubbing (it is transferred); mass of charged body unaffected significantly.

### 1.2 Coulomb's law and forces between multiple charges

**Definition.** **Coulomb's law**: the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance.

**Rules / formulas**
1. F = k q₁q₂ / r², k = 1/(4πε₀) = 9×10⁹ N m² C⁻² (in vacuum); in a medium F = F_vac / ε_r.
2. Vector form: F₁₂ = k q₁q₂ r̂₂₁ / r².
3. **Superposition**: F on a charge = vector sum of forces due to each other charge.
4. Compared with gravity: electrostatic force is far stronger (about 10³⁶ times for proton–proton).

**Worked example.** Two 2 μC charges 0.3 m apart: F = 9×10⁹ × (2×10⁻⁶)² / (0.3)² = 9×10⁹ × 4×10⁻¹² / 0.09 = 0.4 N (repulsive).

**Common errors.** Adding forces as scalars; using cm instead of m.

### 1.3 Electric field, field lines and field of a point charge

**Definition.** **Electric field** E at a point is the force per unit positive test charge: E = F/q₀ (N/C or V/m).

**Key facts**
1. Point charge: E = kq/r², radial (outward for +q).
2. **Field lines**: start at positive and end at negative charges; never cross; tangent gives field direction; density gives magnitude; do not form closed loops in electrostatics; perpendicular to a conductor surface.
3. Superposition: E = ΣEᵢ.

**Worked example.** E at 0.5 m from 10 nC: 9×10⁹ × 10⁻⁸ / 0.25 = 360 N/C.

**Common errors.** Saying field lines are physical paths of particles; claiming lines can intersect.

### 1.4 Electric dipole, field due to a dipole and torque

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by 2a; **dipole moment** p = q × 2a (direction −q to +q); unit C m.

**Rules / formulas**
1. Axial point (distance r): E = 2kp/r³ (for r ≫ a), along p.
2. Equatorial point: E = kp/r³, opposite to p.
3. Torque in a uniform field: τ = p × E, magnitude pE sinθ; the net force is zero.
4. Potential energy: U = −pE cosθ.

**Worked example.** p = 4×10⁻⁹ C m, E = 5×10⁴ N/C, θ = 30°: τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = 10⁻⁴ N m.

**Common errors.** Mixing axial (2×) and equatorial (1×, opposite) fields; direction of p (from − to +).

> **🧠 Mnemonic — Dipole field**
> **"Axis Twice, Equator Once and Opposite"**
> Axial: E = 2kp/r³ along p
> Equatorial: E = kp/r³ against p
> *Why it sticks:* "axis" is the long way, and gets double.

### 1.5 Continuous charge distribution and Gauss's law

**Definition.** **Gauss's law**: electric flux through a closed surface = q_enclosed/ε₀. Flux Φ = ∮E·dA (N m² C⁻¹).

**Key facts**
1. Linear density λ (C/m), surface density σ (C/m²), volume density ρ (C/m³).
2. Infinite long line charge: E = λ/(2πε₀r).
3. Infinite plane sheet: E = σ/(2ε₀) (uniform, independent of distance); two parallel sheets: E = σ/ε₀ between, 0 outside.
4. Spherical shell: E = q/(4πε₀r²) outside (as if the charge is at the centre); E = 0 inside.
5. Gauss's law is valid for any closed surface; E is the total field due to all charges.

**Worked example.** Flux through a cube enclosing 8.85 nC = 8.85×10⁻⁹ / 8.85×10⁻¹² = 1000 N m² C⁻¹.

**Common errors.** Believing flux depends on the shape or on charges outside the surface; forgetting the field inside a hollow shell is zero.

---

## Unit 2 — Electrostatic Potential and Capacitance (6 marks)

### 2.1 Electrostatic potential and potential difference

**Definition.** **Potential** at a point = work done per unit positive charge to bring it from infinity to that point; V = W/q (volt = J/C). Potential difference V_B − V_A = work per unit charge from A to B.

**Rules / formulas**
1. Point charge: V = kq/r.
2. E = −dV/dr.
3. Dipole: V = kp cosθ/r² (axial: kp/r²; equatorial: 0).
4. System of charges: V = Σ kqᵢ/rᵢ (scalar sum). (Derivations for dipole and system potentials are deleted; results are retained.)

**Worked example.** 3 μC at 0.9 m: V = 9×10⁹ × 3×10⁻⁶ / 0.9 = 3×10⁴ V.

**Common errors.** Adding potentials as vectors; sign errors for negative charges.

### 2.2 Equipotential surfaces and potential energy

**Key facts**
1. An **equipotential surface** has constant V; E is perpendicular to it; no work is done in moving a charge along it.
2. Point charge: concentric spheres. Uniform field: planes perpendicular to field.
3. Potential energy of two charges: U = kq₁q₂/r. Of a charge in an external field: U = qV.
4. Electron-volt: 1 eV = 1.6×10⁻¹⁹ J.

**Worked example.** Work to move 2 μC through 10 V: W = qΔV = 2×10⁻⁶ × 10 = 2×10⁻⁵ J.

**Common errors.** Saying that field lines run along equipotentials; the potential is not zero where the field is zero (in general).

### 2.3 Conductors, dielectrics and polarisation

**Key facts**
1. Conductor in electrostatics: E = 0 inside; E at the surface is normal; net charge resides on the surface; V constant throughout.
2. **Electrostatic shielding**: a cavity inside a conductor is shielded from external fields.
3. **Dielectrics** are insulators with no free charge carriers; polarisation (alignment of dipoles) sets up an induced field opposing the applied field, lowering the net field: E = E₀/K.
4. Dielectric constant K = ε/ε₀ (>1); for a conductor K → ∞.
5. Polar molecules (permanent dipole, e.g. H₂O) vs non-polar (CO₂, induced).

**Common errors.** Saying that the dielectric increases the field.

### 2.4 Capacitors and capacitance

**Definition.** **Capacitance** C = Q/V (farad, F = C/V). A capacitor stores charge and energy.

**Rules / formulas**
1. Parallel plate: C = ε₀A/d (vacuum); with a dielectric slab filling the gap, C = Kε₀A/d.
2. With a conducting slab of thickness t: C = ε₀A/(d − t).
3. Series: 1/C = 1/C₁ + 1/C₂ + …; same charge on each.
4. Parallel: C = C₁ + C₂ + …; same potential.
5. Energy stored: U = ½CV² = Q²/(2C) = ½QV. (Derivation deleted; result retained.) Energy density = ½ε₀E².
6. Isolated plates, battery removed, dielectric inserted: Q constant, V falls by K, C rises by K. Battery connected: V constant, Q rises K times.

**Worked example.** Two capacitors 3 μF and 6 μF in series: C = (3×6)/(3+6) = 2 μF; in parallel: 9 μF. At 12 V, series energy: ½ × 2×10⁻⁶ × 144 = 1.44×10⁻⁴ J.

**Common errors.** Interchanging series and parallel formulas (opposite to resistors); forgetting units.

> **🧠 Mnemonic — Capacitors are the opposite of resistors**
> **"Capacitors: Parallel Plus, Series Reciprocal"**
> Parallel capacitors → add (C = C₁ + C₂)
> Series capacitors → add reciprocals
> *Why it sticks:* resistors do the reverse, so "C flips R".

---

## Unit 3 — Current Electricity (7 marks)

### 3.1 Electric current and drift velocity

**Definition.** **Current** I = dq/dt (ampere). **Drift velocity** v_d is the average velocity of free electrons in a conductor under an applied field.

**Rules / formulas**
1. I = n e A v_d (n electrons per unit volume, A cross-section).
2. v_d = eEτ/m (τ = relaxation time). (Derivation deleted; result retained.)
3. Mobility μ = v_d/E (m² V⁻¹ s⁻¹).
4. Typical v_d ~ 10⁻⁴ m/s although the signal travels at nearly c.

**Worked example.** Copper wire, A = 1 mm², I = 3 A, n = 8.5×10²⁸ m⁻³: v_d = 3 / (8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 2.2×10⁻⁴ m/s.

**Common errors.** Confusing drift speed with the speed of electrical signal; direction of conventional current opposite to electron flow.

### 3.2 Ohm's law, resistivity and conductivity

**Definition.** **Ohm's law**: V = IR at constant temperature. **Resistivity** ρ: R = ρl/A.

**Rules / formulas**
1. ρ = m/(ne²τ); σ = 1/ρ; J = σE (vector Ohm's law).
2. R = V/I (ohm); unit of ρ: Ω m.
3. Non-ohmic: diodes, thermistors, vacuum tubes.
4. **Colour code** (carbon resistors) is deleted for this cycle.

**Worked example.** Wire stretched to double its length (volume constant): A halves, so R becomes 4 times.

**Common errors.** Saying resistivity depends on length or area (it depends only on material and temperature).

### 3.3 Temperature dependence of resistance

**Key facts**
1. Metals: ρ increases with T; ρ_T = ρ₀[1 + α(T − T₀)]; α positive and small.
2. Semiconductors: ρ decreases with T (more carriers); α negative.
3. Insulators: very high ρ, also decreasing with T.
4. Alloys (nichrome, manganin, constantan): high ρ, very small α: used for heating elements, standard resistors.

**Worked example.** R₀ = 100 Ω at 20 °C, α = 4×10⁻³: at 70 °C R = 100[1 + 0.004 × 50] = 120 Ω.

**Common errors.** Applying the metal trend to semiconductors.

### 3.4 Electrical energy and power

**Rules / formulas**
1. P = VI = I²R = V²/R (watt); energy W = Pt (joule; 1 kWh = 3.6×10⁶ J).
2. Joule heating H = I²Rt.
3. Transmission at high voltage reduces I²R loss.

**Worked example.** A 1000 W heater for 5 h: 5 kWh; at ₹6 per unit = ₹30.

**Common errors.** Using P = V²/R for a changing voltage; mixing watt-hour and joule.

### 3.5 Cells, EMF, internal resistance, combinations of cells

**Definition.** **EMF** ε is the potential difference between the terminals of a cell when no current flows; **terminal voltage** V = ε − Ir.

**Rules / formulas**
1. I = ε/(R + r); V = ε − Ir.
2. Series (n cells): ε_eq = nε, r_eq = nr. Parallel: ε_eq = ε, r_eq = r/n.
3. Maximum power transfer when R = r.

**Worked example.** ε = 12 V, r = 1 Ω, R = 5 Ω: I = 12/6 = 2 A; V = 12 − 2 = 10 V.

**Common errors.** Calling terminal voltage "emf" (equal only on open circuit).

### 3.6 Kirchhoff's rules

**Definition.** **KCL (junction rule)**: ΣI_in = ΣI_out (conservation of charge). **KVL (loop rule)**: Σ(emf) = Σ(IR) around a closed loop (conservation of energy).

**Key facts**
1. Sign convention: going through a resistor along the current gives −IR; against the current +IR; through a cell from − to + terminal gives +ε.
2. Used for networks that cannot be reduced by series/parallel.

**Worked example.** Junction with 3 A and 2 A entering, one leaving: I = 5 A.

**Common errors.** Inconsistent sign conventions.

### 3.7 Wheatstone bridge

**Definition.** A **Wheatstone bridge** has four resistances P, Q, R, S; balanced (galvanometer reads zero) when P/Q = R/S.

**Key facts**
1. The meter bridge (slide wire) application and the **potentiometer** are *deleted* for this cycle (still in NEET-level courses).
2. For P/Q = R/S, no current flows through the galvanometer; unknown S = R·Q/P.

**Worked example.** P = 10 Ω, Q = 20 Ω, R = 15 Ω: S = 15 × 20 / 10 = 30 Ω.

**Common errors.** Using P/Q = S/R.

---
## Unit 4 — Moving Charges and Magnetism (6 marks)

### 4.1 Magnetic force and the Lorentz force

**Definition.** A charge q moving with velocity v in magnetic field B and electric field E feels the **Lorentz force** F = q(E + v × B). The magnetic part F = qvB sinθ (direction by right-hand/Fleming's left-hand rule); SI unit of B: tesla (T = N A⁻¹ m⁻¹); 1 gauss = 10⁻⁴ T.

**Key facts**
1. The magnetic force does no work (perpendicular to v); it changes direction, not speed.
2. Charged particle ⟂ B moves in a circle: r = mv/(qB); period T = 2πm/(qB); frequency ν = qB/(2πm), independent of v and r.
3. Velocity not perpendicular: helical path; pitch = v∥ T.
4. The velocity selector (E = vB) and **cyclotron** are deleted for this cycle.

**Worked example.** Proton (m = 1.67×10⁻²⁷ kg) at 10⁶ m/s in 0.5 T: r = 1.67×10⁻²⁷ × 10⁶ / (1.6×10⁻¹⁹ × 0.5) = 2.09×10⁻² m.

**Common errors.** Saying magnetic field does work or speeds the particle; applying right-hand rule for negative charge without reversing.

### 4.2 Magnetic field due to a current element: Biot–Savart law

**Definition.** **Biot–Savart law**: dB = (μ₀/4π) I dl sinθ / r². μ₀ = 4π×10⁻⁷ T m A⁻¹.

**Key facts**
1. Direction by the right-hand thumb rule.
2. Circular loop (radius R, N turns), at the centre: B = μ₀NI/(2R); on the axis at distance x: B = μ₀IR²/[2(R²+x²)^{3/2}].
3. Straight long wire: B = μ₀I/(2πr).

**Worked example.** Coil of 100 turns, radius 0.1 m, I = 2 A: B = 4π×10⁻⁷ × 100 × 2 / (2×0.1) = 1.26×10⁻³ T.

**Common errors.** Using the straight-wire formula for a loop.

### 4.3 Ampère's circuital law and its applications

**Definition.** ∮B·dl = μ₀ I_enclosed.

**Key facts**
1. Long straight wire: B = μ₀I/(2πr).
2. **Solenoid** (n turns per unit length): B = μ₀nI inside (uniform), ≈ 0 outside.
3. The toroid is deleted for this cycle (B = μ₀NI/2πr).

**Worked example.** n = 1000 turns/m, I = 2 A: B = 4π×10⁻⁷ × 1000 × 2 = 2.5×10⁻³ T.

**Common errors.** Saying that the field outside an ideal solenoid is as large as inside.

### 4.4 Force on a current-carrying conductor and between parallel currents

**Rules / formulas**
1. F = I (l × B) = BIl sinθ.
2. Force per unit length between two long parallel wires: F/l = μ₀I₁I₂/(2πd); attractive if currents are parallel, repulsive if antiparallel.
3. **Definition of ampere**: the constant current which, in two straight parallel infinitely long conductors 1 m apart in vacuum, produces a force of 2×10⁻⁷ N per metre length.

**Worked example.** I₁ = I₂ = 10 A, d = 0.1 m: F/l = 2×10⁻⁷ × 100 / 0.1 = 2×10⁻⁴ N/m.

**Common errors.** Reversing attraction and repulsion (opposite to charges).

### 4.5 Torque on a current loop, magnetic dipole and moving-coil galvanometer

**Rules / formulas**
1. Torque on a loop: τ = NIAB sinθ = m × B, where magnetic moment m = NIA.
2. Orbiting electron: m = (e/2m_e)L; Bohr magneton μ_B = eħ/(2m_e) = 9.27×10⁻²⁴ A m².
3. **Moving-coil galvanometer**: NIAB = kφ, so φ = (NAB/k) I. Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/(kR).
4. Conversion: ammeter by a **shunt** S in parallel, S = I_g G/(I − I_g); voltmeter by a high **series resistance** R = V/I_g − G.

**Worked example.** G = 100 Ω, I_g = 5 mA, range 0–1 A: S = 0.005 × 100 / (1 − 0.005) = 0.5025 Ω.

**Common errors.** Placing the shunt in series; an ideal ammeter has zero resistance, an ideal voltmeter infinite.

> **🧠 Mnemonic — Ammeter vs voltmeter conversion**
> **"Shunt in Parallel, Series for Voltage"**
> Ammeter — low resistance (shunt) in parallel
> Voltmeter — high resistance in series
> *Why it sticks:* an ammeter must let current pass (low R), a voltmeter must not draw it (high R).

---

## Unit 5 — Magnetism and Matter (3 marks)

### 5.1 Bar magnet, magnetic field lines and Gauss's law for magnetism

**Key facts**
1. A bar magnet behaves like a solenoid: field on axis B = μ₀ 2m/(4π r³) and on equator μ₀ m/(4π r³) opposite to m (same pattern as electric dipole).
2. Field lines are continuous closed loops (out of north, into south outside; south to north inside).
3. **Gauss's law for magnetism**: ∮B·dA = 0 (no isolated magnetic monopoles).
4. Torque: τ = m × B; U = −m·B.
5. Cutting a magnet gives smaller magnets with both poles.

**Worked example.** m = 0.5 A m², B = 0.2 T, θ = 90°: τ = 0.1 N m.

**Common errors.** Saying that field lines start at the north pole and end at the south pole everywhere.

### 5.2 Earth's magnetism

**Key facts**
1. The earth's field is approximately that of a dipole; horizontal component B_H and vertical B_V; B_H = B cosδ.
2. Elements: declination, dip (inclination), horizontal component.
3. Detailed treatment (declination, dip) is deleted for this cycle.

> ⚠️ Unverified — retained only as a flagged heading; the Board's deletion list removes "Earth's magnetism, declination and dip entirely".

### 5.3 Magnetisation, magnetic intensity and susceptibility

**Definition.** **Magnetisation** M = m_net/V (A/m); **magnetic intensity** H = B/μ₀ − M; **susceptibility** χ = M/H; **relative permeability** μ_r = 1 + χ; μ = μ₀μ_r.

**Key facts**
1. B = μ₀(H + M) = μ₀μ_r H.

**Worked example.** χ = 0.0004 for aluminium: μ_r = 1.0004.

### 5.4 Magnetic properties of materials: dia-, para- and ferromagnetism

**Key facts**
1. **Diamagnetic**: χ small negative, μ_r < 1; weakly repelled (Bi, Cu, Au, water); no permanent dipoles; superconductors are perfect diamagnets (Meissner effect).
2. **Paramagnetic**: χ small positive, μ_r > 1; weakly attracted (Al, Na, Ca); χ ∝ 1/T (Curie's law — deleted).
3. **Ferromagnetic**: χ large positive; strongly attracted (Fe, Co, Ni); domains; above Curie temperature become paramagnetic (details deleted).
4. Hysteresis, permanent magnets and electromagnets are deleted for this cycle.

**Worked example.** *Classify:* a substance with μ_r = 0.99998 is diamagnetic.

**Common errors.** Calling ferromagnetic materials "very strongly paramagnetic" without domains.

> **🧠 Mnemonic — Magnetic materials**
> **"Dia Down, Para Pulled, Ferro Fixed"**
> Diamagnetic — χ negative, repelled
> Paramagnetic — χ small positive, weakly attracted
> Ferromagnetic — χ large positive, strongly attracted
> *Why it sticks:* D/P/F map to sign and strength in increasing order.

---

## Unit 6 — Electromagnetic Induction (4 marks)

### 6.1 Magnetic flux and Faraday's experiments

**Definition.** **Magnetic flux** Φ_B = B·A = BA cosθ (weber, Wb = T m²). Faraday and Henry showed that a changing flux induces an emf.

**Key facts**
1. Induced emf appears when a magnet moves relative to a coil, or when the current in a nearby coil changes, or when the coil's area/orientation changes.

**Common errors.** Believing that a steady flux induces an emf.

### 6.2 Faraday's law and Lenz's law

**Definition.** **Faraday's law**: ε = −N dΦ/dt. **Lenz's law**: the induced current opposes the change in flux that produces it (conservation of energy).

**Key facts**
1. The minus sign encodes Lenz's law.
2. Induced charge q = ΔΦ/R (independent of time).
3. Energy considerations are deleted for this cycle.

**Worked example.** Flux through a 50-turn coil changes from 0.02 Wb to 0.01 Wb in 0.1 s: |ε| = 50 × 0.01/0.1 = 5 V.

**Common errors.** Saying that induced current always reduces the flux (it opposes the change — it can increase flux when flux is falling).

### 6.3 Motional emf

**Rules / formulas**
1. Rod of length l moving at v ⟂ B: ε = Blv.
2. Rotating rod/disc about one end: ε = ½ Bωl².
3. Force needed F = B²l²v/R; power P = B²l²v²/R.

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T: ε = 0.4 V.

### 6.4 Inductance: self and mutual

**Definition.** **Self-inductance** L: Φ = LI, ε = −L dI/dt (henry). **Mutual inductance** M: Φ₂ = M I₁, ε₂ = −M dI₁/dt.

**Rules / formulas**
1. Solenoid: L = μ₀n²Al (n turns per unit length, volume Al).
2. Energy stored: U = ½LI².
3. Two coaxial solenoids: M = μ₀n₁n₂πr₁²l.

**Worked example.** L = 2 H, current falls from 5 A to 0 in 0.1 s: ε = 2 × 5/0.1 = 100 V.

**Common errors.** Taking L to depend on I (it depends on geometry and the medium).

*Eddy currents are deleted for this cycle.*

> **🧠 Mnemonic — Lenz's law**
> **"Nature opposes change"**
> The induced current acts to oppose the change in flux
> Minus sign in ε = −dΦ/dt
> *Why it sticks:* Nature is "lazy" — it resists any change.

---

## Unit 7 — Alternating Current (5 marks)

### 7.1 AC voltage applied to a resistor

**Definition.** An **AC voltage** v = v_m sin ωt; ω = 2πf.

**Rules / formulas**
1. Resistor: i = (v_m/R) sin ωt, in phase with voltage; P = I²R.
2. **RMS**: I_rms = I_m/√2 = 0.707 I_m; V_rms = V_m/√2. Average power P = V_rms I_rms.
3. Mains 220 V (rms): peak 311 V.

**Worked example.** V_rms = 220 V: V_m = 220 × 1.414 = 311 V.

**Common errors.** Using peak values in P = VI.

### 7.2 Representation by phasors

**Key facts**
1. A sinusoid is represented by a rotating vector (phasor) of length equal to the amplitude, with angular speed ω.
2. Phase difference = angle between phasors.

### 7.3 AC applied to an inductor and capacitor

**Rules / formulas**
1. Inductor: X_L = ωL; current **lags** voltage by π/2.
2. Capacitor: X_C = 1/(ωC); current **leads** by π/2.
3. Average power over a cycle in a pure L or C is zero.

**Worked example.** L = 0.1 H, f = 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω. C = 100 μF: X_C = 1/(314 × 10⁻⁴) = 31.8 Ω.

**Common errors.** Reversing lag/lead.

> **🧠 Mnemonic — Phase in L and C**
> **"CIVIL"**
> C — in a capacitor, I leads V
> I — current
> V — voltage
> I — current
> L — in an inductor, V leads I (current lags)
> *Why it sticks:* CIVIL: C: I before V; L: V before I.

### 7.4 Series LCR circuit and resonance

**Rules / formulas**
1. Impedance Z = √[R² + (X_L − X_C)²]; I_m = V_m/Z; tan φ = (X_L − X_C)/R.
2. **Resonance** at ω₀ = 1/√(LC) (f₀ = 1/(2π√LC)): X_L = X_C, Z = R (minimum), current is maximum and in phase.
3. **Quality factor** Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C). (Sharpness of resonance is deleted.)

**Worked example.** L = 1 H, C = 25 μF: f₀ = 1/(2π√(25×10⁻⁶)) = 1/(2π × 5×10⁻³) = 31.8 Hz.

**Common errors.** Saying that Z is maximum at resonance.

### 7.5 Power in an AC circuit and power factor

**Rules / formulas**
1. P = V_rms I_rms cos φ; cos φ = R/Z is the **power factor**.
2. **Wattless current** when φ = 90° (pure L or C).

**Worked example.** R = 30 Ω, X = 40 Ω, V = 100 V: Z = 50 Ω, I = 2 A, cos φ = 0.6, P = 100 × 2 × 0.6 = 120 W.

### 7.6 LC oscillations and transformers

**Key facts**
1. *LC oscillations are deleted for this cycle.*
2. **Transformer**: works on mutual induction; V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up (N_s > N_p) raises V and lowers I. Losses: copper loss, iron (eddy) loss, flux leakage, hysteresis, humming.

**Worked example.** 100 V to 1000 V, primary 50 turns: N_s = 500; if I_s = 0.5 A, I_p = 5 A.

**Common errors.** A transformer cannot be used with DC.

---

## Unit 8 — Electromagnetic Waves (3 marks)

### 8.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt, which flows between capacitor plates; Maxwell added it to Ampère's law: ∮B·dl = μ₀(I_c + I_d).

**Key facts**
1. Continuity of current in a charging capacitor.
2. A changing electric field produces a magnetic field.

### 8.2 Electromagnetic waves, their sources and properties

**Key facts**
1. Maxwell's equations predicted EM waves; **Hertz** produced them (1887). Speed c = 1/√(μ₀ε₀) = 3×10⁸ m/s.
2. E and B are perpendicular to each other and to the direction of propagation (transverse); E₀/B₀ = c; in oscillation, in phase.
3. Energy shared equally between E and B fields; carry momentum p = U/c.
4. In a medium, v = 1/√(με).
5. Sources: accelerated charges.

**Worked example.** E₀ = 60 V/m: B₀ = 60/(3×10⁸) = 2×10⁻⁷ T.

**Common errors.** Saying EM waves need a medium or are longitudinal.

### 8.3 Electromagnetic spectrum

**Key facts**
1. Increasing frequency: radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.
2. Uses: radio (communication), microwave (radar, ovens, 2.45 GHz), infrared (heat, remote controls), visible (vision), UV (sterilisation; absorbed by ozone), X-rays (medical imaging), γ-rays (cancer therapy).
3. Visible range ≈ 400–700 nm.

**Common errors.** Mixing up the order of the spectrum.

> **🧠 Mnemonic — EM spectrum (low to high frequency)**
> **"Radio Mirchi Is Very Useful eXtra Good"**
> R — Radio waves
> M — Microwaves
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* the Indian radio brand Mirchi starts the sentence; initials give the order.

---

## Unit 9 — Ray Optics and Optical Instruments (8 marks)

### 9.1 Reflection of light by spherical mirrors

**Rules / formulas**
1. Mirror equation: 1/v + 1/u = 1/f; f = R/2; magnification m = −v/u = h′/h.
2. Sign convention (Cartesian): distances measured from the pole; the incident-light direction positive.
3. Concave mirror f negative; convex mirror f positive.

**Worked example.** Concave mirror f = −15 cm, object at u = −30 cm: 1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30, v = −30 cm, m = −1 (real, inverted, same size).

**Common errors.** Wrong signs; using the lens formula for a mirror.

### 9.2 Refraction and total internal reflection

**Rules / formulas**
1. **Snell's law**: n₁ sin i = n₂ sin r; n = c/v.
2. Critical angle: sin i_c = 1/n (n relative to the rarer medium). TIR needs light going from denser to rarer, with i > i_c.
3. Applications: **optical fibres**, prisms (right-angled prism deviates 90° or 180°), diamond's brilliance, mirage (deleted).
4. Apparent depth = real depth/n.

**Worked example.** Glass n = 1.5: i_c = sin⁻¹(1/1.5) = 41.8°.

**Common errors.** Using TIR when light goes from rarer to denser.

### 9.3 Refraction at spherical surfaces and lenses

**Rules / formulas**
1. Single surface: n₂/v − n₁/u = (n₂ − n₁)/R.
2. Thin lens: 1/v − 1/u = 1/f; **lens maker's formula**: 1/f = (n − 1)(1/R₁ − 1/R₂).
3. Magnification m = v/u; power P = 1/f (dioptre, f in m).
4. Combination in contact: 1/f = 1/f₁ + 1/f₂, P = P₁ + P₂.

**Worked example.** Biconvex lens R₁ = +20 cm, R₂ = −20 cm, n = 1.5: 1/f = 0.5 × (1/20 + 1/20) = 1/20, f = 20 cm, P = +5 D.

**Common errors.** Neglecting signs of R₁ and R₂; converting cm to m for power.

### 9.4 Dispersion and refraction through a prism

**Rules / formulas**
1. Prism: n = sin[(A + δ_m)/2]/sin(A/2); δ = i + e − A.
2. **Dispersion** is splitting of white light into colours since n varies with wavelength (violet deviates most).
3. For small angle, δ = (n − 1)A. (Scattering, rainbow deleted.)

**Worked example.** A = 60°, δ_m = 30°: n = sin 45°/sin 30° = 1.414.

> **🧠 Mnemonic — Colours of the spectrum (red to violet)**
> **"VIBGYOR"**
> V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red
> *Why it sticks:* the standard acronym (violet is bent the most; red the least).

### 9.5 Optical instruments: human eye, microscope and telescope

**Key facts**
1. Eye defects: myopia (concave lens), hypermetropia (convex lens), presbyopia (bifocal), astigmatism (cylindrical). Near point 25 cm.
2. **Simple microscope**: m = 1 + D/f (image at D); at infinity, m = D/f.
3. **Compound microscope**: m ≈ (L/f_o)(D/f_e), for tube length L.
4. **Astronomical telescope** (normal adjustment): m = f_o/f_e; length = f_o + f_e. Reflecting telescopes use a mirror objective (no chromatic aberration).
5. Derivations are deleted; final expressions are retained.

**Worked example.** f_o = 100 cm, f_e = 5 cm: m = 20, L = 105 cm.

**Common errors.** Mixing up the lenses for myopia and hypermetropia.

> **🧠 Mnemonic — Eye defects**
> **"Myopia = Minus (concave), Hypermetropia = Plus (convex)"**
> M — Myopia, short sight, Minus lens
> H — Hypermetropia, long sight, convex (plus) lens
> *Why it sticks:* "M for Minus" is easy; the other is its opposite.

---
## Unit 10 — Wave Optics (5 marks)

### 10.1 Huygens principle, reflection and refraction of waves

**Definition.** **Huygens' principle**: every point on a wavefront is a source of secondary wavelets; the new wavefront is the forward envelope of these wavelets.

**Key facts**
1. Wavefront shapes: point source — spherical; distant source — plane; line source — cylindrical.
2. Laws of reflection and Snell's law follow from Huygens' construction.
3. On refraction, frequency is unchanged, speed and wavelength change: v = c/n, λ = λ₀/n.
4. Doppler effect for light is deleted.

**Worked example.** λ in vacuum = 600 nm; in glass n = 1.5: λ = 400 nm.

**Common errors.** Saying frequency changes on refraction.

### 10.2 Coherent sources and interference of light

**Definition.** **Interference** is the redistribution of energy by superposition of coherent waves. **Coherent** sources have a constant phase difference.

**Rules / formulas**
1. I = I₁ + I₂ + 2√(I₁I₂) cos φ.
2. Constructive: path difference = nλ; destructive: (n + ½)λ. I_max/I_min = (a₁ + a₂)²/(a₁ − a₂)².

**Worked example.** Intensity ratio 9:1 → amplitude ratio 3:1 → I_max/I_min = 16/4 = 4.

**Common errors.** Adding intensities directly; using two independent sources (not coherent).

### 10.3 Young's double-slit experiment

**Rules / formulas**
1. Fringe width β = λD/d (D screen distance, d slit separation). Bright at y = nλD/d; dark at (n + ½)λD/d. (Derivation deleted; final expressions retained.)
2. Fringes are equally spaced, alternate bright and dark.
3. White light: central white fringe with coloured fringes.
4. Immersed in liquid: β decreases by n.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 600×10⁻⁹ × 1 / 10⁻³ = 0.6 mm.

**Common errors.** Taking the fringe width as proportional to d.

### 10.4 Diffraction

**Key facts**
1. **Single slit**: central maximum width 2λD/a; minima at a sinθ = nλ; first-order secondary maxima much weaker.
2. Diffraction is bending of waves around obstacles of size comparable to λ.
3. Interference has equal-width fringes with similar intensity; diffraction has a wide central maximum with decreasing intensity.
4. Resolving power is deleted.

**Worked example.** Slit a = 0.2 mm, λ = 500 nm, D = 1 m: width = 2 × 500×10⁻⁹ × 1 / (2×10⁻⁴) = 5 mm.

**Common errors.** Mixing the "a" and "d" of the two experiments.

### 10.5 Polarisation

**Key facts**
1. Light is a transverse wave; **polarised** light vibrates in one plane. Polaroids transmit one vibration direction.
2. **Malus' law**: I = I₀ cos²θ. Unpolarised light through a polaroid: I = I₀/2.
3. **Brewster's law**: tan i_B = n; at this angle the reflected light is completely plane polarised and reflected and refracted rays are at 90°. (Polarisation by scattering and reflection derivations deleted.)

**Worked example.** Two crossed polaroids (90°): I = 0; with an intermediate one at 45°: I = I₀/2 × cos²45° × cos²45° = I₀/8.

**Common errors.** Saying sound waves can be polarised.

> **🧠 Mnemonic — Interference conditions**
> **"Constructive = whole, Destructive = half"**
> Path difference nλ → bright
> (n + ½)λ → dark
> *Why it sticks:* "whole waves add, half waves cancel".

---

## Unit 11 — Dual Nature of Matter and Radiation (4 marks)

### 11.1 Electron emission and the photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it.

**Key facts**
1. Work function φ₀ (eV): minimum energy to eject an electron. **Threshold frequency** ν₀ = φ₀/h.
2. Hertz, Hallwachs and Lenard's experiments: photocurrent proportional to intensity; **stopping potential** V₀ independent of intensity but depends on frequency; instantaneous emission (<10⁻⁹ s); no emission below ν₀.
3. Wave theory fails to explain the threshold, independence of K.E. from intensity and instantaneous emission.

**Worked example.** φ₀ = 2.0 eV: ν₀ = 2.0 × 1.6×10⁻¹⁹ / 6.63×10⁻³⁴ = 4.8×10¹⁴ Hz.

**Common errors.** Saying that more intense light gives faster electrons.

### 11.2 Einstein's photoelectric equation

**Rules / formulas**
1. Photon energy E = hν = hc/λ.
2. **hν = φ₀ + K_max**; K_max = eV₀. So V₀ = (h/e)ν − φ₀/e: a straight line of slope h/e.
3. Intensity relates to the number of photons per second.

**Worked example.** λ = 300 nm on φ₀ = 2.0 eV: E = 1240/300 = 4.13 eV; K_max = 2.13 eV; V₀ = 2.13 V.

**Common errors.** Not converting units; thinking K.E. depends on intensity. (Remember hc ≈ 1240 eV nm.)

> **🧠 Mnemonic — Photoelectric equation**
> **"Photon energy = Pay (φ₀) + Pocket (K.E.)"**
> hν = φ₀ + K_max
> *Why it sticks:* the photon pays the metal's "entry fee" and the leftover is the electron's kinetic energy.

### 11.3 Particle nature of light: photon

**Key facts**
1. Photon energy hν, momentum p = h/λ = hν/c, zero rest mass, travels at c.
2. Energy independent of intensity; intensity ∝ number of photons.

**Worked example.** λ = 500 nm: p = 6.63×10⁻³⁴ / 500×10⁻⁹ = 1.33×10⁻²⁷ kg m/s.

### 11.4 Wave nature of matter: de Broglie

**Rules / formulas**
1. λ = h/p = h/(mv).
2. Electron accelerated through V: λ = 1.227/√V nm (≈ 12.27/√V Å).
3. Davisson–Germer experiment and Heisenberg's uncertainty principle are deleted for this cycle (the electron diffraction evidence confirms de Broglie).

**Worked example.** V = 100 V: λ = 1.227/10 = 0.1227 nm.

**Common errors.** Saying that macroscopic objects show observable wave nature (λ is vanishingly small).

---

## Unit 12 — Atoms (3 marks)

### 12.1 Alpha-particle scattering and Rutherford's nuclear model

**Key facts**
1. Geiger–Marsden experiment (gold foil): most α particles pass undeflected, a few deflect through large angles, about 1 in 8000 backwards.
2. Conclusion: atom is mostly empty with a tiny, dense, positive **nucleus** (~10⁻¹⁵ m) vs atom ~10⁻¹⁰ m.
3. Impact parameter: small b → large deflection; head-on → distance of closest approach r₀ = 2Ze²/(4πε₀K).
4. Limitations: cannot explain stability or line spectra.

**Worked example.** α K.E. 5.5 MeV on gold (Z = 79): r₀ = 2 × 79 × 1.44 MeV fm / 5.5 MeV ≈ 41 fm.

**Common errors.** Calling Rutherford's model "plum pudding" (that was Thomson's).

### 12.2 Bohr model of the hydrogen atom

**Rules / formulas**
1. Postulates: electrons revolve in certain stable orbits without radiating; angular momentum L = nh/(2π); frequency of emitted radiation hν = E_i − E_f.
2. r_n = n² a₀ (a₀ = 0.53 Å); v_n = (2.2×10⁶/n) m/s; E_n = −13.6/n² eV.
3. Ground state E₁ = −13.6 eV; ionisation energy = 13.6 eV; first excited −3.4 eV.
4. K.E. = −E, P.E. = 2E.

**Worked example.** Energy released for n = 3 → 2: 13.6(1/4 − 1/9) = 1.89 eV (λ = 656 nm, H-α).

**Common errors.** Taking E_n positive; using wrong n² dependence.

### 12.3 Energy levels and line spectra

**Rules / formulas**
1. Rydberg formula: 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹.
2. Series: Lyman (n_f = 1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4), Pfund (5). (Detailed spectral series are deleted for this cycle, but these facts are standard.)
3. **de Broglie explanation**: stationary orbits fit whole wavelengths 2πr = nλ.

**Worked example.** Longest Lyman wavelength (2 → 1): 1/λ = 1.097×10⁷ × (1 − 1/4) → λ = 121.5 nm.

**Common errors.** Mixing the visible Balmer series with Lyman.

> **🧠 Mnemonic — Hydrogen series (n_f = 1, 2, 3, 4, 5)**
> **"Lazy Boys Play Basketball Perfectly"**
> L — Lyman (UV)
> B — Balmer (visible)
> P — Paschen (IR)
> B — Brackett
> P — Pfund
> *Why it sticks:* initials follow n = 1 to 5.

---

## Unit 13 — Nuclei (3 marks)

### 13.1 Composition and size of the nucleus

**Key facts**
1. Atomic number Z, mass number A = Z + N. **Isotopes** same Z, **isobars** same A, **isotones** same N.
2. Atomic mass unit: 1 u = 1/12 mass of ¹²C = 1.66×10⁻²⁷ kg = 931.5 MeV/c².
3. Radius R = R₀A^{1/3}, R₀ = 1.2 fm. Density ≈ 2.3×10¹⁷ kg/m³ (independent of A).

**Worked example.** ⁶⁴Cu: R = 1.2 × 4 = 4.8 fm.

**Common errors.** Saying that nuclear density depends on mass number.

### 13.2 Mass–energy relation, mass defect, binding energy

**Rules / formulas**
1. E = mc².
2. Mass defect Δm = [Zm_p + (A − Z)m_n] − M_nucleus; **binding energy** E_b = Δm × 931.5 MeV.
3. Binding energy per nucleon is ~8 MeV for most nuclei, peaking at ⁵⁶Fe (~8.75 MeV).

**Worked example.** Δm = 0.03 u: E_b = 0.03 × 931.5 = 27.9 MeV.

**Common errors.** Not adding electron masses consistently.

### 13.3 Nuclear force

**Key facts**
1. Strongest of the fundamental forces, short range (~1–2 fm), charge independent, attractive between p–p, n–n and n–p, becomes repulsive at <0.8 fm, non-central, saturated.

### 13.4 Radioactivity, nuclear fission and fusion

**Key facts**
1. **Radioactive decay law, α, β, γ decay** are deleted for this cycle (still tested in NEET).
2. **Fission**: heavy nucleus splits (²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV); chain reaction. Reactors (deleted) use moderators and control rods.
3. **Fusion**: light nuclei combine (4¹H → ⁴He + 2e⁺ + 2ν + 26 MeV) — the energy source of stars; needs ~10⁷ K.

**Worked example.** *Energy in kWh from fission of 1 g ²³⁵U* ≈ 8×10¹⁰ J ≈ 2.2×10⁴ kWh.

> ⚠️ Unverified — the energy values quoted are rounded textbook figures.

**Common errors.** Reversing fission and fusion; thinking binding energy per nucleon rises beyond Fe.

> **🧠 Mnemonic — Fission vs fusion**
> **"Fission = Fragment, Fusion = Fuse"**
> Fission — heavy nucleus splits
> Fusion — light nuclei join
> *Why it sticks:* the word itself tells the process.

---

## Unit 14 — Semiconductor Electronics (7 marks)

### 14.1 Classification of solids: energy bands

**Key facts**
1. Metals: valence and conduction bands overlap or partially filled; band gap E_g = 0.
2. Insulators: E_g > 3 eV. Semiconductors: E_g < 3 eV (Si 1.1 eV, Ge 0.7 eV).
3. Conductivity: metal > semiconductor > insulator.

**Common errors.** Saying that conduction in a semiconductor is at 0 K (it is an insulator at 0 K).

### 14.2 Intrinsic and extrinsic semiconductors

**Key facts**
1. **Intrinsic**: pure; n_e = n_h = n_i.
2. **n-type**: doped with pentavalent donors (P, As, Sb); electrons majority. **p-type**: doped with trivalent acceptors (B, Al, In); holes majority. n_e n_h = n_i² (mass-action).
3. Overall extrinsic semiconductors remain electrically neutral.
4. Doping ~1 in 10⁷.

**Worked example.** n_i = 10¹⁶, n_e = 10²²: n_h = 10³² / 10²² = 10¹⁰ m⁻³.

**Common errors.** Saying n-type is negatively charged.

> **🧠 Mnemonic — Dopant valency**
> **"n = five (Pentavalent), p = three (Positive hole)"**
> n-type: 5 valence electrons (P, As, Sb)
> p-type: 3 valence electrons (B, Al, Ga, In)
> *Why it sticks:* "5 gives extra electron(n)", "3 leaves a positive hole(p)".

### 14.3 p-n junction and its formation

**Key facts**
1. Diffusion of carriers creates a **depletion region** with a barrier potential (0.7 V Si; 0.3 V Ge).

### 14.4 Forward and reverse bias; V–I characteristics

**Key facts**
1. Forward bias: external field opposes barrier; current rises sharply beyond the **knee (threshold) voltage**.
2. Reverse bias: small leakage current (μA), nearly constant until breakdown.
3. Dynamic resistance r = ΔV/ΔI.
4. Special-purpose diodes (Zener, LED, photodiode, solar cell) are deleted for this cycle.

**Worked example.** Forward: ΔV = 0.1 V, ΔI = 20 mA → r = 5 Ω.

**Common errors.** Connecting p to negative for forward bias.

### 14.5 Rectifiers

**Key facts**
1. **Half-wave**: one diode; output pulsating at the input frequency f; Output frequency = f.
2. **Full-wave**: two diodes (centre-tap) or bridge of four; output frequency = 2f.
3. A capacitor filter smooths the output.

**Worked example.** Input 50 Hz: half-wave ripple 50 Hz, full-wave 100 Hz.

**Common errors.** Saying the full-wave output has the same frequency as the input.

### 14.6 Digital electronics and logic gates

**Key facts**
1. Truth tables: **OR**: A + B; **AND**: A·B; **NOT**: Ā; **NAND** = NOT(AND); **NOR** = NOT(OR). NAND and NOR are **universal gates**.

| A | B | AND | OR | NAND | NOR |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

**Worked example.** A = 1, B = 0 through NAND: output 1.

**Common errors.** Mistaking NOR for NAND.

> **🧠 Mnemonic — Gate outputs**
> **"AND needs all, OR needs any; N flips the result"**
> AND — output 1 only if both inputs 1
> OR — output 1 if any input 1
> NAND/NOR — complement of AND/OR
> *Why it sticks:* the "N" is a switch for flipping.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Dipole field | "Axis Twice, Equator Once and Opposite" | Axial: E = 2kp/r³ along p; Equatorial: E = kp/r³ against p |
| 2 | Capacitors are the opposite of resistors | "Capacitors: Parallel Plus, Series Reciprocal" | Parallel capacitors → add (C = C₁ + C₂); Series capacitors → add reciprocals |
| 3 | Ammeter vs voltmeter conversion | "Shunt in Parallel, Series for Voltage" | Ammeter — low resistance (shunt) in parallel; Voltmeter — high resistance in series |
| 4 | Magnetic materials | "Dia Down, Para Pulled, Ferro Fixed" | Diamagnetic — χ negative, repelled; Paramagnetic — χ small positive, weakly attracted; Ferromagnetic — χ large positive, strongly attracted |
| 5 | Lenz's law | "Nature opposes change" | The induced current acts to oppose the change in flux; Minus sign in ε = −dΦ/dt |
| 6 | Phase in L and C | "CIVIL" | C — in a capacitor, I leads V; I — current; V — voltage; I — current; L — in an inductor, V leads I (current lags) |
| 7 | EM spectrum (low to high frequency) | "Radio Mirchi Is Very Useful eXtra Good" | R — Radio waves; M — Microwaves; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma rays |
| 8 | Colours of the spectrum (red to violet) | "VIBGYOR" | V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red |
| 9 | Eye defects | "Myopia = Minus (concave), Hypermetropia = Plus (convex)" | M — Myopia, short sight, Minus lens; H — Hypermetropia, long sight, convex (plus) lens |
| 10 | Interference conditions | "Constructive = whole, Destructive = half" | Path difference nλ → bright; (n + ½)λ → dark |
| 11 | Photoelectric equation | "Photon energy = Pay (φ₀) + Pocket (K.E.)" | hν = φ₀ + K_max |
| 12 | Hydrogen series (n_f = 1, 2, 3, 4, 5) | "Lazy Boys Play Basketball Perfectly" | L — Lyman (UV); B — Balmer (visible); P — Paschen (IR); B — Brackett; P — Pfund |
| 13 | Fission vs fusion | "Fission = Fragment, Fusion = Fuse" | Fission — heavy nucleus splits; Fusion — light nuclei join |
| 14 | Dopant valency | "n = five (Pentavalent), p = three (Positive hole)" | n-type: 5 valence electrons (P, As, Sb); p-type: 3 valence electrons (B, Al, Ga, In) |
| 15 | Gate outputs | "AND needs all, OR needs any; N flips the result" | AND — output 1 only if both inputs 1; OR — output 1 if any input 1; NAND/NOR — complement of AND/OR |

---

## Sources
- Physics — Textbook for Class XII, Part I and Part II, NCERT (print edition 2020, reprint 2024), published by GBSHSE.
- GBSHSE Class XII Physics — Syllabus and Assessment Scheme 2025-26 (Subject Code 4702).
- Parent syllabus file: `../GA_Class-12_Science-PCB.md` (Section 3.2).
- Sub-topic headings come from the NCERT chapter structure; the syllabus gives chapter titles and deletions only.
