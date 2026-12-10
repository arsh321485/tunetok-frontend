---
notes_for: school|TN|Class-12|Science-PCM
board: TN DGE / State Board (Samacheer Kalvi)
level: Class 12 (Higher Secondary, +2)
subject: Physics
textbook: Physics, Standard Twelve, Vol. I and II (TN Textbook and Educational Services Corporation, Samacheer Kalvi)
mnemonic_count: 27
last_written: 2026-10-19
---

# Tamil Nadu Class 12 — Physics: Complete Study Notes
*Based on the syllabus in `../TN_Class-12_Science-PCM.md`, section 3.1 Physics · Textbook: Samacheer Kalvi Physics, Standard Twelve*

## How to use these notes
Eleven chapters = eleven `## Unit` sections; every sub-topic in the syllabus table has its own `###` heading. Each follows Definition, Key facts, Rules, Worked example, Common errors and (where a list or sequence exists) a Mnemonic block with the expansion written out. All mnemonics are collected in the Master List at the end. Constants used: e = 1.6 × 10⁻¹⁹ C, ε₀ = 8.85 × 10⁻¹² C²N⁻¹m⁻², 1/(4πε₀) = 9 × 10⁹ N m² C⁻², μ₀ = 4π × 10⁻⁷ T m A⁻¹, c = 3 × 10⁸ m s⁻¹, h = 6.626 × 10⁻³⁴ J s.

---

## Unit 1 — Electrostatics

### 1.1 Electric charge and its properties

**Definition.** **Electric charge** is a basic property of matter that causes it to experience a force in an electric field; SI unit coulomb (C).

**Key facts**
1. Two kinds: positive and negative; like charges repel, unlike attract.
2. Quantisation: q = ne (n an integer); smallest free charge e = 1.6 × 10⁻¹⁹ C.
3. Conservation: the net charge of an isolated system is constant.
4. Additive (scalar) and invariant with speed.
5. Charging by friction, conduction, induction.

**Rules.** q = ± ne; Σq(before) = Σq(after).

**Worked example.** Charge of 10¹² electrons: q = 10¹² × 1.6 × 10⁻¹⁹ = 1.6 × 10⁻⁷ C (negative).

**Common errors.** Saying charge is "created" in rubbing (it is transferred); treating charge as continuous at atomic scale.

> **🧠 Mnemonic — properties of charge**
> **QCAI**
> Q — Quantised
> C — Conserved
> A — Additive
> I — Invariant (does not change with speed)
> *Why it sticks:* "Q-C-A-I" read as "queue-see-eye": four things charge always obeys.

### 1.2 Coulomb's law

**Definition.** The **force** between two stationary point charges is directly proportional to the product of charges and inversely proportional to the square of the distance, acting along the line joining them.

**Key facts**
1. Vector form: F₁₂ = (1/4πε₀)(q₁q₂/r²) r̂₁₂.
2. In a medium: F = (1/4πε₀εᵣ)(q₁q₂/r²).
3. Obeys Newton's third law; much stronger than gravity between charges.

**Rules.** F = k q₁q₂/r², k = 9 × 10⁹ N m² C⁻²; valid for point charges at rest.

**Worked example.** Two charges of 2 μC and 3 μC are 10 cm apart in air. F = 9×10⁹ × (2×10⁻⁶)(3×10⁻⁶)/(0.1)² = 9×10⁹ × 6×10⁻¹² / 10⁻² = 5.4 N (repulsive).

**Common errors.** Using cm instead of m; forgetting that r is squared; giving direction wrongly for unlike charges.

### 1.3 Superposition principle

**Definition.** The **superposition principle** states that the net force on a charge due to several charges is the vector sum of the forces due to each one acting alone.

**Key facts**
1. Pairwise forces are unaffected by the presence of other charges.
2. For a continuous distribution the sum becomes an integral.

**Rules.** F = F₁ + F₂ + … + Fₙ (vector sum).

**Worked example.** Charges +q at each of two corners of a right angle, test charge at the third corner at distance a from both: forces F each, perpendicular, resultant = F√2.

**Common errors.** Adding magnitudes arithmetically instead of vectorially.

### 1.4 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge placed there; E = F/q₀ (N C⁻¹ or V m⁻¹).

**Key facts**
1. Point charge: E = (1/4πε₀)(q/r²), radial.
2. **Field lines** start on positive charge, end on negative, never cross, are normal to a conductor's surface, and their density shows field strength.
3. Field lines do not form closed loops in electrostatics.

**Rules.** F = qE; E from several charges adds vectorially.

**Worked example.** Field at 30 cm from 5 μC: E = 9×10⁹ × 5×10⁻⁶ / 0.09 = 5 × 10⁵ N C⁻¹.

**Common errors.** Believing field lines are particle paths; drawing intersecting lines.

> **🧠 Mnemonic — rules of field lines**
> **SNCN**
> S — Start on +, Stop on −
> N — Never cross
> C — Closed loops never (electrostatic)
> N — Normal to conductor surface
> *Why it sticks:* "Sinc-n": the four things lines can and cannot do.

### 1.5 Electric dipole and dipole moment

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q × 2a, directed from −q to +q (C m).

**Key facts**
1. Axial point (r ≫ a): E = (1/4πε₀)(2p/r³), along p.
2. Equatorial point: E = (1/4πε₀)(p/r³), opposite to p.
3. Axial field is twice the equatorial field at equal distance.
4. Net force on a dipole in uniform field is zero.

**Rules.** E_axial = 2p/(4πε₀r³); E_equatorial = p/(4πε₀r³).

**Worked example.** ±2 μC separated by 4 mm: p = 2×10⁻⁶ × 4×10⁻³ = 8 × 10⁻⁹ C m.

**Common errors.** Using a instead of 2a in p; wrong direction of p (it points −q to +q).

### 1.6 Torque on a dipole in a uniform field

**Definition.** A dipole in a uniform field experiences a **torque** τ = p × E that tends to align p with E.

**Key facts**
1. τ = pE sinθ; maximum at θ = 90°, zero at 0° (stable) and 180° (unstable).
2. Potential energy U = −pE cosθ.
3. Work to rotate from θ₁ to θ₂: W = pE(cosθ₁ − cosθ₂).

**Rules.** τ = pE sinθ, U = −p·E.

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N/C at 30°: τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = 1×10⁻⁴ N m.

**Common errors.** Saying there is a net force; confusing θ with the angle to the perpendicular.

### 1.7 Electric potential and potential energy

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point; V = W/q (volt, J C⁻¹).

**Key facts**
1. Point charge: V = (1/4πε₀)(q/r); scalar.
2. Potential energy of two charges: U = (1/4πε₀)(q₁q₂/r).
3. Dipole potential: axial V = p/(4πε₀r²); equatorial V = 0.
4. Work done between points: W = q(V_B − V_A).

**Rules.** V = kq/r; U = kq₁q₂/r; potentials add algebraically.

**Worked example.** V at 0.3 m from 4 μC = 9×10⁹ × 4×10⁻⁶ / 0.3 = 1.2 × 10⁵ V. Work to move 2 μC from there to infinity = qV = 0.24 J.

**Common errors.** Adding potentials as vectors; omitting the sign of charge.

### 1.8 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which every point has the same potential.

**Key facts**
1. No work is done in moving a charge along it.
2. Electric field is always perpendicular to it.
3. Point charge: concentric spheres; uniform field: parallel planes.
4. Two equipotentials never intersect.

**Rules.** W = q ΔV = 0 along the surface.

**Worked example.** Moving 5 μC between two points on the same equipotential: ΔV = 0 so W = 0.

**Common errors.** Thinking the field is zero on an equipotential (only its tangential component is).

### 1.9 Relation between field and potential

**Definition.** The electric field is the **negative gradient of the potential**: E = −dV/dr.

**Key facts**
1. E points in the direction of decreasing potential.
2. Uniform field: E = V/d.
3. Units V m⁻¹ = N C⁻¹.

**Rules.** E = −dV/dx; W = −∫E·dl = ΔV·q.

**Worked example.** Plates 2 cm apart with 100 V difference: E = 100/0.02 = 5000 V m⁻¹.

**Common errors.** Dropping the minus sign; using E = V/d for non-uniform fields.

### 1.10 Gauss's law and its applications (infinite line, plane sheet, charged spherical shell)

**Definition.** **Gauss's law:** the total electric flux through any closed surface equals q_enclosed/ε₀.

**Key facts**
1. Flux Φ = ∮E·dA (N m² C⁻¹).
2. Valid for any closed surface; useful when symmetry exists.
3. **Infinite line charge** (λ per length): E = λ/(2πε₀r).
4. **Infinite plane sheet** (σ): E = σ/(2ε₀), independent of distance.
5. **Charged spherical shell** (radius R): outside E = q/(4πε₀r²); on surface E = σ/ε₀; inside E = 0.

**Rules.** ∮E·dA = q/ε₀.

**Worked example.** A line charge of 2 μC/m: at 0.5 m, E = λ/(2πε₀r) = 2×10⁻⁶ × 2 × 9×10⁹ / 0.5 = 7.2 × 10⁴ N C⁻¹.

**Common errors.** Using Gauss's law without symmetry; counting charges outside the surface; forgetting that flux is zero if net enclosed charge is zero.

> **🧠 Mnemonic — fields from Gauss's law**
> **LPS: "Line 2, Plane 2, Shell 4"**
> Line — λ/(2πε₀r), falls as 1/r
> Plane — σ/2ε₀, constant
> Shell — q/(4πε₀r²) outside, zero inside
> *Why it sticks:* line has a "2π", plane has a "2", shell has "4π".

### 1.11 Electrostatics of conductors

**Definition.** A **conductor** has free charges; in electrostatic equilibrium the field inside is zero.

**Key facts**
1. Excess charge resides only on the outer surface.
2. E inside = 0; the whole conductor is equipotential.
3. Field just outside is normal to the surface: E = σ/ε₀.
4. Surface charge density is higher where curvature is larger (sharp points); this explains corona discharge and lightning conductors.

**Rules.** E_surface = σ/ε₀.

**Worked example.** σ = 8.85 × 10⁻⁸ C m⁻² gives E = 8.85×10⁻⁸ / 8.85×10⁻¹² = 10⁴ N C⁻¹.

**Common errors.** Saying charge spreads through the volume; saying E is zero just outside.

### 1.12 Electrostatic shielding

**Definition.** **Electrostatic shielding** is the protection of a region from external electric fields by enclosing it in a conducting shell (Faraday cage).

**Key facts**
1. Field inside a hollow conductor cavity is zero even if external field exists.
2. Used for sensitive instruments, cables (coaxial), cars/aircraft during lightning.

**Rules.** E_cavity = 0 (no charge inside the cavity).

**Worked example.** Sitting inside a car during lightning: the metal body acts as a shield; charge flows over the outer surface to the ground.

**Common errors.** Believing shielding works against magnetic static fields in the same manner; assuming the shell must be solid (a mesh also works).

### 1.13 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator that becomes polarised in an electric field. **Polarisation** is the dipole moment per unit volume.

**Key facts**
1. Polar dielectrics (e.g. H₂O, HCl) have permanent dipoles that align; non-polar (e.g. N₂, CO₂, H₂) get induced dipoles.
2. Induced charges appear on the surfaces and produce a field opposing the applied one: E = E₀ − E_induced.
3. Dielectric constant εᵣ = E₀/E = C/C₀ (> 1).

**Rules.** E = E₀/εᵣ.

**Worked example.** E₀ = 4000 V/m, εᵣ = 4: E = 1000 V/m inside.

**Common errors.** Mixing polar and non-polar; saying the dielectric cancels the field completely (it only reduces it).

### 1.14 Capacitors and capacitance

**Definition.** A **capacitor** is a device that stores charge and energy; **capacitance** C = Q/V (farad, F = C V⁻¹).

**Key facts**
1. Parallel-plate: C = ε₀A/d (air); with dielectric C = εᵣε₀A/d.
2. 1 μF = 10⁻⁶ F, 1 pF = 10⁻¹² F.
3. C depends on geometry and medium, not on Q or V.

**Rules.** C = Q/V; C = ε₀A/d.

**Worked example.** A = 100 cm² = 10⁻² m², d = 1 mm: C = 8.85×10⁻¹² × 10⁻² / 10⁻³ = 8.85 × 10⁻¹¹ F ≈ 88.5 pF.

**Common errors.** Not converting cm² to m²; claiming C changes with the charge given.

### 1.15 Capacitors in series and parallel

**Definition.** Capacitors are in **series** if they carry the same charge and in **parallel** if they share the same potential difference.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + …; the equivalent is smaller than the smallest; voltage divides.
2. Parallel: C = C₁ + C₂ + …; charge divides.

**Rules.** Series: 1/Cₛ = Σ1/Cᵢ; parallel: Cₚ = ΣCᵢ.

**Worked example.** 2 μF and 3 μF in series: C = 6/5 = 1.2 μF; in parallel: 5 μF.

**Common errors.** Applying resistor formulas the wrong way round (capacitors are the reverse).

> **🧠 Mnemonic — capacitor combinations**
> **"Capacitors are Contrary"**
> Parallel — simple add (opposite of resistors in parallel)
> Series — reciprocal add (opposite of resistors in series)
> *Why it sticks:* capacitors do the opposite of resistors.

### 1.16 Energy stored in a capacitor

**Definition.** The energy stored is the work done in charging: U = ½CV².

**Key facts**
1. U = ½CV² = ½QV = Q²/2C.
2. Energy density u = ½ε₀E² (J m⁻³).
3. When two capacitors share charge, energy is lost as heat/radiation.

**Rules.** U = ½CV².

**Worked example.** 10 μF at 200 V: U = ½ × 10×10⁻⁶ × 4×10⁴ = 0.2 J.

**Common errors.** Dropping the ½; using V² when Q is the fixed quantity.

### 1.17 Effect of a dielectric

**Definition.** Inserting a dielectric of constant εᵣ multiplies the capacitance by εᵣ: C = εᵣC₀.

**Key facts**
1. Battery connected (V constant): Q → εᵣQ₀, U → εᵣU₀, E unchanged.
2. Battery disconnected (Q constant): V → V₀/εᵣ, E → E₀/εᵣ, U → U₀/εᵣ.
3. Partial slab of thickness t: C = ε₀A / [d − t(1 − 1/εᵣ)].

**Rules.** C = εᵣε₀A/d.

**Worked example.** C₀ = 5 μF, charged to 100 V, isolated, then dielectric εᵣ = 5 inserted: C = 25 μF, V = 20 V, energy drops to one fifth.

**Common errors.** Not specifying whether the battery stays connected.

### 1.18 Van de Graaff generator

**Definition.** The **Van de Graaff generator** builds very high voltages (a few million volts) by carrying charge on a moving belt to a hollow metal sphere.

**Key facts**
1. Principle: charge given to a hollow conductor goes to the outer surface; action of sharp points (corona discharge).
2. Parts: hollow sphere on insulating column, belt, spray comb at the bottom (connected to a high-voltage source), collecting comb inside the sphere.
3. Voltage limit set by leakage into air; use of pressurised gas raises the limit.
4. Used to accelerate charged particles.

**Rules.** Charge collected moves to the outer surface of the sphere, so potential keeps rising.

**Worked example.** Model answer: the spray comb ionises air; positive charge sprayed on the belt is carried up and collected by the inner comb, which transfers it to the outer surface of the sphere.

**Common errors.** Saying the charge stays on the belt; forgetting that the collecting comb is inside the sphere.

---

## Unit 2 — Current Electricity

### 2.1 Electric current and drift velocity

**Definition.** **Current** I = dQ/dt (ampere, A). **Drift velocity** v_d is the average velocity with which free electrons drift under an applied field.

**Key facts**
1. I = nAe v_d (n = free electron density, A = area).
2. v_d ~ 10⁻⁴ m s⁻¹, yet the bulb lights instantly because the field travels at nearly c.
3. v_d = eEτ/m (τ = relaxation time).
4. Current is a scalar.

**Rules.** I = neAv_d; current density J = I/A = nev_d.

**Worked example.** Copper wire, A = 1 mm², I = 3 A, n = 8.5×10²⁸ m⁻³: v_d = 3/(8.5×10²⁸ × 10⁻⁶ × 1.6×10⁻¹⁹) = 2.2 × 10⁻⁴ m s⁻¹.

**Common errors.** Confusing drift speed with signal speed; calling current a vector.

### 2.2 Mobility

**Definition.** **Mobility** μ is the drift velocity per unit electric field: μ = v_d/E (m² V⁻¹ s⁻¹).

**Key facts**
1. μ = eτ/m.
2. σ = neμ.

**Rules.** μ = v_d/E = eτ/m.

**Worked example.** v_d = 2×10⁻⁴ m/s, E = 0.5 V/m: μ = 4 × 10⁻⁴ m² V⁻¹ s⁻¹.

**Common errors.** Wrong unit (cm² vs m²).

### 2.3 Ohm's law and its microscopic form

**Definition.** **Ohm's law:** at constant temperature, V ∝ I, so V = IR. **Microscopic form:** J = σE.

**Key facts**
1. R = V/I (ohm, Ω).
2. Ohmic conductors give a straight V–I line; filament lamps, diodes are non-ohmic.
3. R = m/(ne²τ) × (l/A).

**Rules.** V = IR; J = σE.

**Worked example.** 12 V across a conductor gives 3 A: R = 4 Ω.

**Common errors.** Applying Ohm's law to diodes or lamps as if R were constant.

### 2.4 Resistivity and conductivity

**Definition.** **Resistivity** ρ = RA/l (Ω m) is the resistance of unit-length, unit-area material; **conductivity** σ = 1/ρ (S m⁻¹).

**Key facts**
1. R = ρl/A.
2. ρ depends on the material and temperature, not on size.
3. Stretching a wire to n times its length gives R → n²R (volume constant).

**Rules.** R = ρl/A.

**Worked example.** l = 2 m, A = 1×10⁻⁶ m², ρ = 1.7×10⁻⁸: R = 1.7×10⁻⁸ × 2/10⁻⁶ = 0.034 Ω.

**Common errors.** Confusing resistance with resistivity; forgetting n² when stretching.

### 2.5 Temperature dependence of resistivity

**Definition.** **Temperature coefficient of resistance** α = (R_t − R₀)/(R₀ t) (per °C).

**Key facts**
1. Metals: ρ increases with T (α positive).
2. Semiconductors/insulators: ρ decreases with T (α negative).
3. Nichrome, manganin, constantan: very small α; used for standard resistors and heaters.
4. Superconductors: R → 0 below critical temperature.

**Rules.** R_t = R₀(1 + αt); ρ_t = ρ₀(1 + αt).

**Worked example.** R₀ = 100 Ω, α = 0.004/°C, t = 50 °C: R = 100(1 + 0.2) = 120 Ω.

**Common errors.** Applying the metal trend to semiconductors.

### 2.6 Carbon resistor colour code

**Definition.** A carbon resistor's value is read from coloured bands: first two = digits, third = multiplier (powers of 10), fourth = tolerance.

**Key facts**
1. Colours 0–9: Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White.
2. Tolerance: gold 5%, silver 10%, none 20%.

**Rules.** R = (10a + b) × 10^c Ω ± tolerance.

**Worked example.** Yellow-Violet-Red-Gold: 47 × 10² = 4700 Ω ± 5% = 4.7 kΩ.

**Common errors.** Reading from the tolerance end; confusing orange and red.

> **🧠 Mnemonic — resistor colour code**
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
> *Why it sticks:* a named person with a story whose initials march 0 to 9.

### 2.7 Resistors in series and parallel

**Definition.** Resistors are in **series** if the same current passes through each; in **parallel** if each has the same potential difference.

**Key facts**
1. Series: R = R₁ + R₂ + …; voltage divides.
2. Parallel: 1/R = 1/R₁ + 1/R₂ + …; current divides; R is less than the smallest.

**Rules.** R_s = ΣRᵢ; 1/R_p = Σ1/Rᵢ.

**Worked example.** 6 Ω and 3 Ω in parallel: R = 18/9 = 2 Ω.

**Common errors.** Adding reciprocals in series.

### 2.8 Electromotive force and internal resistance

**Definition.** **emf** ε is the work done per unit charge by the source in taking it around the complete circuit; **internal resistance** r is the resistance of the cell's own electrolyte and electrodes.

**Key facts**
1. Terminal voltage V = ε − Ir (discharging); V = ε + Ir (charging).
2. I = ε/(R + r).
3. r = R(ε/V − 1) = [(ε − V)/V]R.

**Rules.** V = ε − Ir.

**Worked example.** ε = 1.5 V, R = 2.8 Ω, r = 0.2 Ω: I = 1.5/3 = 0.5 A, V = 1.5 − 0.1 = 1.4 V.

**Common errors.** Calling emf a force; saying terminal voltage equals emf under load.

### 2.9 Cells in series and parallel

**Definition.** A **battery** is a combination of cells.

**Key facts**
1. n identical cells in series: ε_eq = nε, r_eq = nr, I = nε/(R + nr); best when R ≫ r.
2. n cells in parallel: ε_eq = ε, r_eq = r/n, I = ε/(R + r/n); best when R ≪ r.
3. Mixed grouping: maximum current when R = (internal resistance of the arrangement).

**Rules.** Series I = nε/(R + nr); parallel I = ε/(R + r/n).

**Worked example.** 4 cells of 1.5 V, r = 0.5 Ω in series across R = 4 Ω: I = 6/(4 + 2) = 1 A.

**Common errors.** Believing parallel cells increase emf.

### 2.10 Kirchhoff's rules

**Definition.** **Junction rule:** the algebraic sum of currents at a junction is zero (charge conservation). **Loop rule:** the algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: crossing a resistor along the current gives −IR; against it +IR; crossing a cell from − to + gives +ε.
2. Number of independent equations equals number of unknowns.

**Rules.** ΣI = 0; ΣIR + Σε = 0 around a loop.

**Worked example.** At a junction currents 3 A and 2 A enter and I leaves: I = 5 A.

**Common errors.** Inconsistent sign convention; leaving out internal resistances.

> **🧠 Mnemonic — Kirchhoff's two laws**
> **JC–LE**
> J C — Junction law = Charge conservation
> L E — Loop law = Energy conservation
> *Why it sticks:* the first letters of each pair pair up law and the conserved quantity.

### 2.11 Wheatstone's bridge, metre bridge and potentiometer

**Definition.** A **Wheatstone bridge** balances when P/Q = R/S (no galvanometer current). The **metre bridge** applies this with a 1 m wire. The **potentiometer** is a long uniform wire carrying a steady current used to compare potentials without drawing current from the source.

**Key facts**
1. Metre bridge: X = R(100 − l)/l (l = balance length from the left end, R in left gap).
2. Potentiometer principle: potential drop across a length of wire is proportional to the length (V = kl).
3. Comparing emfs: ε₁/ε₂ = l₁/l₂.
4. Internal resistance: r = R(l₁ − l₂)/l₂.
5. Potentiometer is more sensitive than a voltmeter, since it draws no current at balance.

**Rules.** P/Q = R/S; ε₁/ε₂ = l₁/l₂; r = R(l₁ − l₂)/l₂.

**Worked example.** Metre bridge, R = 10 Ω, l = 40 cm: X = 10 × 60/40 = 15 Ω.

**Common errors.** Swapping l and (100 − l); using the potentiometer with a driver cell of emf less than the cell being measured.

### 2.12 Heating effect of current, Joule's law

**Definition.** **Joule's law:** the heat produced in a conductor is H = I²Rt.

**Key facts**
1. H = I²Rt = VIt = (V²/R)t.
2. Basis of heaters, fuses, bulbs.
3. Fuse wire has low melting point and high resistance.

**Rules.** H = I²Rt (joule).

**Worked example.** 2 A through 10 Ω for 30 s: H = 4 × 10 × 30 = 1200 J.

**Common errors.** Using V²/R when current, not voltage, is fixed in series.

### 2.13 Electric power and energy

**Definition.** **Power** P = VI (watt); **electrical energy** E = Pt.

**Key facts**
1. P = VI = I²R = V²/R.
2. 1 kWh = 3.6 × 10⁶ J (one unit).
3. Maximum power transfer when R = r, P_max = ε²/4r.

**Rules.** P = VI; E = Pt.

**Worked example.** 1000 W heater for 5 h: 5 kWh; at ₹6 per unit cost = ₹30.

**Common errors.** Mixing watt-hour with watt.

### 2.14 Thermoelectric effects — Seebeck, Peltier and Thomson

**Definition.** **Seebeck effect:** an emf appears in a loop of two dissimilar metals when the junctions are at different temperatures (thermocouple). **Peltier effect:** heat is absorbed or evolved at a junction when current passes through. **Thomson effect:** heat is absorbed or evolved along a conductor carrying current with a temperature gradient.

**Key facts**
1. Thermo emf varies with the temperature difference, with neutral temperature T_n and inversion temperature T_i (T_n = (T_i + T_c)/2).
2. Peltier effect is reversible; Joule heating is not.
3. Uses: thermocouple thermometers, thermopile, refrigeration.

**Rules.** ε = αT + ½βT² (T in °C, α, β constants of the couple).

**Worked example.** Cold junction 0 °C, T_i = 560 °C: T_n = (560 + 0)/2 = 280 °C.

**Common errors.** Confusing Peltier (at junction) with Thomson (along a single metal).

> **🧠 Mnemonic — thermoelectric effects**
> **SPT: "Sees heat, Pumps heat, Travels heat"**
> S — Seebeck: temperature difference gives emf
> P — Peltier: current gives heat change at the junction
> T — Thomson: heat change along a single conductor
> *Why it sticks:* the three verbs map to the three locations.

---

## Unit 3 — Magnetism and Magnetic Effects of Electric Current

### 3.1 Earth's magnetic field and magnetic elements

**Definition.** The **magnetic elements** of the Earth at a place are declination (D), dip or inclination (I) and horizontal component (B_H).

**Key facts**
1. D: angle between geographic and magnetic meridians.
2. I: angle the total field makes with the horizontal; 0° at the magnetic equator, 90° at the poles.
3. B_H = B cosI; B_V = B sinI; tanI = B_V/B_H; B = √(B_H² + B_V²).
4. Neutral points occur where the Earth's field is cancelled by the magnet's field.

**Rules.** B_H = B cosI; tanI = B_V/B_H.

**Worked example.** B_H = 0.3 G, I = 60°: B_V = 0.3 × tan60° = 0.52 G.

**Common errors.** Mixing up which component uses cos and which sin.

> **🧠 Mnemonic — three magnetic elements**
> **DID**
> D — Declination
> I — Inclination (dip)
> D — Horizontal component (Direct horizontal intensity, B_H)
> *Why it sticks:* the word DID, used for the three things "that the Earth did".

### 3.2 Bar magnet, magnetic dipole moment, torque and potential energy

**Definition.** A **magnetic dipole moment** m = pole strength × magnetic length (A m²).

**Key facts**
1. Axial field: B = (μ₀/4π)(2m/r³); equatorial: B = (μ₀/4π)(m/r³).
2. Torque τ = mB sinθ; U = −mB cosθ.
3. Magnetic field lines are closed loops; monopoles do not exist.
4. Gauss's law for magnetism: ∮B·dA = 0.

**Rules.** τ = m × B; U = −m·B.

**Worked example.** m = 2 A m², B = 0.5 T, θ = 30°: τ = 2 × 0.5 × 0.5 = 0.5 N m.

**Common errors.** Saying isolated poles exist; mixing up axial vs equatorial factor 2.

### 3.3 Magnetic properties of materials — dia-, para- and ferromagnetism, hysteresis

**Definition.** **Diamagnetic** materials are weakly repelled; **paramagnetic** weakly attracted; **ferromagnetic** strongly attracted by a magnet.

**Key facts**
1. Susceptibility χ_m = M/H: diamagnetic small negative; paramagnetic small positive (∝ 1/T, Curie's law); ferromagnetic large positive.
2. μᵣ = 1 + χ_m.
3. Ferromagnets become paramagnetic above the Curie temperature.
4. **Hysteresis:** lag of B behind H; the loop gives retentivity and coercivity. Soft iron: narrow loop (transformer cores, electromagnets). Steel: wide loop (permanent magnets).
5. Energy lost per cycle per unit volume = area of the loop.

**Rules.** B = μ₀(H + M); χ = C/T (Curie's law).

**Worked example.** χ_m = 1.2 × 10⁻⁵ gives μᵣ = 1.000012 (paramagnetic).

**Common errors.** Saying a diamagnetic substance has χ positive; using a wide loop material for a transformer core.

> **🧠 Mnemonic — classes of magnetic materials**
> **"DPF: Dont Pull, Pull-a-bit, Fully pull"**
> D — Diamagnetic: repelled, χ small negative
> P — Paramagnetic: weakly attracted, χ small positive
> F — Ferromagnetic: strongly attracted, χ large positive
> *Why it sticks:* the order D, P, F runs from weakest to strongest attraction.

### 3.4 Oersted's experiment

**Definition.** **Oersted's experiment** (1820) showed that an electric current deflects a nearby magnetic needle: a current produces a magnetic field.

**Key facts**
1. Direction of the field follows the right-hand thumb rule (thumb along current, curled fingers give field).
2. Reversing the current reverses deflection.
3. Led to electromagnetism.

**Rules.** Right-hand thumb rule, Maxwell's right-hand screw rule.

**Worked example.** Model answer: a compass needle placed parallel to and just below a wire deflects when current is switched on, and deflects the opposite way when the current is reversed.

**Common errors.** Placing the needle far away or at right angles to the wire.

### 3.5 Biot–Savart law and applications (straight conductor, circular coil)

**Definition.** **Biot–Savart law:** the field dB due to a current element is dB = (μ₀/4π)(I dl sinθ/r²).

**Key facts**
1. Infinitely long straight wire: B = μ₀I/(2πa).
2. Finite wire: B = (μ₀I/4πa)(sinφ₁ + sinφ₂).
3. Centre of a circular coil of N turns: B = μ₀NI/(2R).
4. On the axis: B = μ₀NIR²/[2(R² + x²)^{3/2}].

**Rules.** dB = (μ₀/4π) I (dl × r̂)/r².

**Worked example.** N = 100, I = 2 A, R = 10 cm: B = 4π×10⁻⁷ × 100 × 2/(2 × 0.1) = 1.26 × 10⁻³ T.

**Common errors.** Using the straight-wire formula for a coil; forgetting N.

### 3.6 Ampère's circuital law and applications (solenoid, toroid)

**Definition.** **Ampère's circuital law:** ∮B·dl = μ₀I_enclosed.

**Key facts**
1. Long solenoid: B = μ₀nI inside (n turns per metre), almost zero outside.
2. Toroid: B = μ₀NI/(2πr); zero outside and in the hollow.
3. Straight wire: B = μ₀I/2πr (consistent with the Biot–Savart result).

**Rules.** ∮B·dl = μ₀I.

**Worked example.** n = 1000 turns/m, I = 2 A: B = 4π×10⁻⁷ × 1000 × 2 = 2.5 × 10⁻³ T.

**Common errors.** Mixing n (per metre) with total turns N.

### 3.7 Lorentz force

**Definition.** The **Lorentz force** on a charge q moving with velocity v in fields E and B is F = q(E + v × B).

**Key facts**
1. The magnetic part F = qvB sinθ is perpendicular to v, so does no work.
2. On a conductor: F = BIl sinθ.
3. Direction by Fleming's left-hand rule.

**Rules.** F = qvB sinθ.

**Worked example.** q = 1.6×10⁻¹⁹ C, v = 10⁶ m/s, B = 0.5 T, ⊥: F = 8 × 10⁻¹⁴ N.

**Common errors.** Saying a magnetic field changes kinetic energy; ignoring θ.

### 3.8 Motion of a charged particle in magnetic and electric fields

**Definition.** A charge moving ⊥ to B moves in a **circle** of radius r = mv/(qB).

**Key facts**
1. Time period T = 2πm/(qB), independent of speed; frequency f = qB/(2πm).
2. Velocity parallel to B component gives a helix with pitch p = v∥T.
3. Crossed E and B: velocity selector, v = E/B.
4. In E alone: parabolic path.

**Rules.** r = mv/qB; v = E/B.

**Worked example.** Proton (m = 1.67×10⁻²⁷ kg) at 10⁶ m/s in 0.1 T: r = 1.67×10⁻²⁷ × 10⁶/(1.6×10⁻¹⁹ × 0.1) ≈ 0.104 m.

**Common errors.** Believing T depends on speed.

### 3.9 Cyclotron

**Definition.** A **cyclotron** accelerates charged particles to high energies using a perpendicular magnetic field and an alternating electric field of constant frequency.

**Key facts**
1. Two D-shaped hollow dees in a vacuum chamber between magnet poles.
2. Cyclotron frequency f = qB/(2πm).
3. Maximum KE = q²B²R²/(2m).
4. Cannot accelerate electrons (too light, relativistic mass change) or neutrons (uncharged); at high speed relativistic mass increase breaks resonance.

**Rules.** f = qB/2πm; KE_max = q²B²R²/2m.

**Worked example.** B = 1 T, proton: f = 1.6×10⁻¹⁹/(2π × 1.67×10⁻²⁷) ≈ 15.2 MHz.

**Common errors.** Saying the magnetic field accelerates the particle (the electric field does).

### 3.10 Force between parallel conductors and the definition of the ampere

**Definition.** The force per unit length between two long parallel currents is F/l = μ₀I₁I₂/(2πd). **One ampere** is the current which, in two infinitely long straight parallel wires one metre apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre of length.

**Key facts**
1. Parallel currents attract; antiparallel repel.
2. Formula follows from F = BIl with B = μ₀I/2πd.
3. Note: since 2019 the SI defines the ampere via the fixed value of e; the force definition is the classical definition given in the textbook.

**Rules.** F/l = μ₀I₁I₂/2πd.

**Worked example.** I₁ = I₂ = 10 A, d = 5 cm: F/l = 2×10⁻⁷ × 100/0.05 = 4 × 10⁻⁴ N m⁻¹ (attractive).

**Common errors.** Reversing attraction/repulsion.

### 3.11 Torque on a current loop

**Definition.** A current loop in a uniform field B experiences torque τ = NIAB sinθ (θ angle between the plane's normal and B).

**Key facts**
1. Net force on the loop is zero.
2. Magnetic moment m = NIA.
3. τ = m × B; maximum when the plane is parallel to B.

**Rules.** τ = NIAB sinθ.

**Worked example.** N = 50, I = 2 A, A = 0.01 m², B = 0.2 T, θ = 90°: τ = 50 × 2 × 0.01 × 0.2 = 0.2 N m.

**Common errors.** Taking θ as the angle between the plane and the field.

### 3.12 Moving-coil galvanometer, its conversion to ammeter and voltmeter

**Definition.** A **moving-coil galvanometer** detects small currents: the deflection θ is proportional to I; NBAI = kθ.

**Key facts**
1. Current sensitivity I_s = θ/I = NBA/k; voltage sensitivity V_s = NBA/(kR_g).
2. Radial field makes the deflection linear.
3. **Ammeter:** shunt S in parallel: S = I_gG/(I − I_g); ammeter resistance is small.
4. **Voltmeter:** high resistance R in series: R = V/I_g − G; voltmeter resistance is large.

**Rules.** S = I_gG/(I − I_g); R = V/I_g − G.

**Worked example.** G = 100 Ω, I_g = 1 mA, convert to 1 A ammeter: S = 10⁻³ × 100/(1 − 10⁻³) ≈ 0.1 Ω.

**Common errors.** Placing the shunt in series; connecting an ammeter in parallel.

> **🧠 Mnemonic — meter conversion**
> **"A-S-P, V-R-S"**
> A S P — Ammeter: Shunt, in Parallel (low resistance)
> V R S — Voltmeter: high Resistance, in Series
> *Why it sticks:* "ASP" and "VRS" (like a snake and a code) pin each meter to its connection.

---

## Unit 4 — Electromagnetic Induction and Alternating Current

### 4.1 Faraday's laws and Lenz's law

**Definition.** **Faraday's laws:** (1) an emf is induced whenever the magnetic flux linked with a circuit changes; (2) its magnitude equals the rate of change of flux. **Lenz's law:** the induced current opposes the change that produces it.

**Key facts**
1. Φ = BA cosθ (weber, Wb = T m²).
2. ε = −N dΦ/dt; the minus sign expresses Lenz's law (conservation of energy).
3. Induced charge q = ΔΦ/R (independent of time taken).

**Rules.** ε = −N dΦ/dt.

**Worked example.** N = 100, flux changes from 0.05 Wb to 0.01 Wb in 0.2 s: |ε| = 100 × 0.04/0.2 = 20 V.

**Common errors.** Ignoring N; reading the minus sign as "decrease" instead of "opposes".

### 4.2 Motional emf

**Definition.** **Motional emf** is the emf induced in a conductor moving through a magnetic field: ε = Blv.

**Key facts**
1. Rod length l moving at v ⊥ B.
2. Rotating rod about one end: ε = ½Bωl².
3. Force to keep it moving: F = B²l²v/R; power = B²l²v²/R.

**Rules.** ε = Blv.

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T: ε = 0.4 V.

**Common errors.** Using ε = Blv when v is parallel to B (zero emf).

### 4.3 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in a bulk conductor by a changing flux.

**Key facts**
1. Cause heating (energy loss); reduced by laminating the core.
2. Uses: induction furnace, electromagnetic damping (galvanometer, balances), brakes in trains, induction cooktops, speedometers.

**Rules.** Opposes the change (Lenz); loss ∝ thickness² of the lamination.

**Worked example.** Model answer: lamination of a transformer core increases resistance of eddy-current paths, cutting I²R loss.

**Common errors.** Saying eddy currents are always harmful.

### 4.4 Self- and mutual inductance

**Definition.** **Self-inductance** L: Φ = LI, ε = −L dI/dt (henry). **Mutual inductance** M: Φ₂ = MI₁, ε₂ = −M dI₁/dt.

**Key facts**
1. Solenoid: L = μ₀N²A/l = μ₀n²Al.
2. 1 H: induced emf is 1 V when current changes at 1 A s⁻¹.
3. Two coaxial coils: M = μ₀N₁N₂A/l; M = k√(L₁L₂), k ≤ 1.
4. Series combination of coupled coils: L = L₁ + L₂ ± 2M.

**Rules.** ε = −L dI/dt; ε₂ = −M dI₁/dt.

**Worked example.** L = 2 H, current falling 5 A to 0 in 0.1 s: ε = 2 × 50 = 100 V.

**Common errors.** Believing L depends on I; mixing M and L.

### 4.5 Energy stored in an inductor

**Definition.** The energy stored in the magnetic field of an inductor is U = ½LI².

**Key facts**
1. Energy density u = B²/(2μ₀).
2. Analogy: ½LI² (inductor) ↔ ½mv² (inertia).

**Rules.** U = ½LI².

**Worked example.** L = 0.5 H, I = 4 A: U = 0.5 × 0.5 × 16 = 4 J.

**Common errors.** Forgetting the ½ or squaring I.

### 4.6 AC generator

**Definition.** An **AC generator (alternator)** converts mechanical energy into electrical energy by rotating a coil in a magnetic field.

**Key facts**
1. Principle: electromagnetic induction.
2. Emf e = NBAω sinωt; peak ε₀ = NBAω.
3. Parts: armature coil, field magnet, slip rings, brushes.
4. TN textbook frequency: 50 Hz in India.

**Rules.** e = ε₀ sin ωt; ω = 2πf.

**Worked example.** N = 100, B = 0.5 T, A = 0.02 m², ω = 100 rad/s: ε₀ = 100 × 0.5 × 0.02 × 100 = 100 V.

**Common errors.** Taking the DC commutator for the AC slip ring.

### 4.7 Alternating voltage and current

**Definition.** An **alternating** voltage or current varies sinusoidally with time: V = V₀ sin ωt, I = I₀ sin(ωt ± φ).

**Key facts**
1. Time period T = 2π/ω; frequency f = 1/T.
2. AC cannot be measured by a moving-coil meter; hot-wire or moving-iron meters are used.

**Rules.** ω = 2πf.

**Worked example.** V = 220√2 sin 100πt: V₀ = 311 V, f = 50 Hz.

**Common errors.** Reading the peak as the rated voltage.

### 4.8 Mean and RMS values

**Definition.** The **RMS value** of an alternating current is the steady DC that produces the same heat in a resistor in the same time.

**Key facts**
1. I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2.
2. Mean (average) over a half cycle = 2I₀/π = 0.637 I₀; over a full cycle = 0.
3. Form factor = I_rms/I_avg = 1.11.
4. Household 220 V is the RMS value; peak ≈ 311 V.

**Rules.** I_rms = I₀/√2; I_avg(half) = 2I₀/π.

**Worked example.** I₀ = 5 A: I_rms = 3.54 A; half-cycle mean = 3.18 A.

**Common errors.** Using the mean for power calculations.

### 4.9 AC circuits with R, L, C and their combinations

**Definition.** In an AC circuit, current and voltage may differ in phase depending on the element.

**Key facts**
1. Pure R: V and I in phase.
2. Pure L: current lags voltage by 90°; X_L = ωL.
3. Pure C: current leads voltage by 90°; X_C = 1/(ωC).
4. Series LCR: tanφ = (X_L − X_C)/R.

**Rules.** V_R = IR, V_L = IX_L, V_C = IX_C.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω.

**Common errors.** Swapping lag and lead; adding V_R, V_L, V_C arithmetically.

> **🧠 Mnemonic — phase in L and C circuits**
> **CIVIL**
> C — Capacitor: I leads V
> I — current (I)
> V — voltage (V)
> I — current (I)
> L — Inductor: V leads I (so I lags)
> *Why it sticks:* "C: I before V; V before I: L" — CIVIL.

### 4.10 Phasor diagrams

**Definition.** A **phasor** is a rotating vector whose projection on a reference axis represents the instantaneous AC quantity.

**Key facts**
1. Phasors rotate anticlockwise at angular speed ω.
2. In series circuits current is the reference; V_L leads by 90°, V_C lags by 90°.
3. V² = V_R² + (V_L − V_C)².

**Rules.** V = √[V_R² + (V_L − V_C)²].

**Worked example.** V_R = 30 V, V_L = 80 V, V_C = 40 V: V = √(900 + 1600) = 50 V.

**Common errors.** Adding V_L and V_C instead of subtracting.

### 4.11 Impedance and reactance

**Definition.** **Impedance** Z is the effective opposition of a circuit; **reactance** is the opposition of L or C.

**Key facts**
1. Z = √[R² + (X_L − X_C)²]; unit ohm.
2. X_L = ωL (increases with f); X_C = 1/ωC (decreases with f).
3. DC: L is a short circuit, C an open circuit.
4. I_rms = V_rms/Z.

**Rules.** Z = √[R² + (ωL − 1/ωC)²].

**Worked example.** R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω: Z = √(9 + 16) = 5 Ω.

**Common errors.** Adding R, X_L, X_C arithmetically.

### 4.12 Resonance in series LCR

**Definition.** **Resonance** occurs when X_L = X_C, so Z = R (minimum) and current is maximum.

**Key facts**
1. Resonant frequency f₀ = 1/(2π√(LC)); ω₀ = 1/√(LC).
2. Voltage and current are in phase; power factor = 1.
3. Used for tuning in radio.

**Rules.** ω₀ = 1/√(LC).

**Worked example.** L = 1 mH, C = 0.1 μF: ω₀ = 1/√(10⁻³ × 10⁻⁷) = 10⁵ rad/s.

**Common errors.** Saying impedance is maximum at resonance (it is minimum in series).

### 4.13 Quality factor

**Definition.** The **quality factor** Q measures the sharpness of resonance: Q = ω₀L/R = 1/(ω₀CR).

**Key facts**
1. Q = (1/R)√(L/C).
2. Larger Q means a narrower bandwidth, Δω = R/L = ω₀/Q.
3. Q is dimensionless.

**Rules.** Q = ω₀L/R.

**Worked example.** L = 2 H, R = 20 Ω, ω₀ = 100 rad/s: Q = 200/20 = 10.

**Common errors.** Confusing high Q with high resistance (high Q means low R).

### 4.14 Power in AC circuits and power factor

**Definition.** Average power P = V_rms I_rms cosφ; **power factor** cosφ = R/Z.

**Key facts**
1. P is maximum when φ = 0 (resistive or resonance).
2. Pure L or C: P = 0.
3. Low power factor wastes line capacity; correct by adding capacitors.

**Rules.** P = VI cosφ.

**Worked example.** V = 200 V, I = 2 A, cosφ = 0.8: P = 320 W.

**Common errors.** Using the product VI alone as true power.

### 4.15 Wattless current

**Definition.** **Wattless current** is the current component that does no net work: I_rms sinφ, when φ = 90°.

**Key facts**
1. Flows in a pure inductor or capacitor.
2. Power consumed over a full cycle is zero.

**Rules.** I_wattless = I sinφ; I_watt = I cosφ.

**Worked example.** I = 5 A with φ = 90°: P = VI cos90° = 0.

**Common errors.** Saying wattless current is zero (it is nonzero but does no work).

### 4.16 LC oscillations

**Definition.** In an ideal LC circuit, energy oscillates between the electric field of C and magnetic field of L.

**Key facts**
1. ω = 1/√(LC); f = 1/(2π√LC).
2. Total energy ½Q₀²/C = ½LI₀² constant (no resistance).
3. Analogy: spring–mass (L ↔ m, 1/C ↔ k).
4. Real circuits are damped by R.

**Rules.** q = q₀ cos ωt.

**Worked example.** L = 0.1 H, C = 10 μF: ω = 1/√(10⁻⁶) = 1000 rad/s.

**Common errors.** Saying energy is lost in an ideal LC circuit.

### 4.17 Transformer — construction, working and energy losses

**Definition.** A **transformer** changes an AC voltage using mutual induction between primary and secondary coils on a laminated iron core.

**Key facts**
1. V_s/V_p = N_s/N_p = I_p/I_s (ideal); step-up N_s > N_p, step-down N_s < N_p.
2. Efficiency η = P_out/P_in × 100%.
3. Losses: copper loss (I²R), iron loss (eddy and hysteresis), flux leakage, humming (magnetostriction).
4. Remedies: thick wire, laminated core, soft iron, shell-type core.

**Rules.** V_s/V_p = N_s/N_p.

**Worked example.** 2200 V to 220 V with N_p = 1000: N_s = 100.

**Common errors.** Claiming transformers work on DC; saying a step-up transformer increases power.

> **🧠 Mnemonic — transformer energy losses**
> **CHEF**
> C — Copper loss
> H — Hysteresis loss
> E — Eddy-current loss
> F — Flux leakage
> *Why it sticks:* a chef "cooks" (heats) the transformer.

---

## Unit 5 — Electromagnetic Waves

### 5.1 Displacement current and Maxwell's correction to Ampère's law

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt is the current due to a time-varying electric flux, e.g. between capacitor plates.

**Key facts**
1. Ampère's law was inconsistent for a charging capacitor.
2. Corrected law: ∮B·dl = μ₀(I_c + I_d).
3. I_d = I_c in a charging capacitor (continuity of current).
4. A changing electric field produces a magnetic field.

**Rules.** I_d = ε₀ dΦ_E/dt.

**Worked example.** Charging current 2 A: displacement current between the plates is also 2 A.

**Common errors.** Calling I_d a flow of charge.

### 5.2 Maxwell's equations (qualitative)

**Definition.** **Maxwell's equations** are four laws that describe all of classical electromagnetism.

**Key facts**
1. Gauss (electric): ∮E·dA = q/ε₀.
2. Gauss (magnetic): ∮B·dA = 0.
3. Faraday: ∮E·dl = −dΦ_B/dt.
4. Ampère–Maxwell: ∮B·dl = μ₀I + μ₀ε₀ dΦ_E/dt.
5. They predict EM waves with speed c = 1/√(μ₀ε₀).

**Rules.** c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s.

**Worked example.** μ₀ε₀ = 4π×10⁻⁷ × 8.85×10⁻¹² = 1.11×10⁻¹⁷, giving c = 3 × 10⁸ m/s.

**Common errors.** Forgetting that the Gauss law of magnetism says no monopoles.

> **🧠 Mnemonic — Maxwell's four equations**
> **"GGFA"**
> G — Gauss (electric)
> G — Gauss (magnetic)
> F — Faraday
> A — Ampère–Maxwell
> *Why it sticks:* "Two Gs, then F and A" in the order the equations are written.

### 5.3 Electromagnetic waves — production, properties, transverse nature

**Definition.** **Electromagnetic waves** are self-sustaining oscillating E and B fields propagating through space, produced by accelerated charges.

**Key facts**
1. E and B are mutually perpendicular and perpendicular to the direction of propagation: transverse.
2. E/B = c; E and B are in phase.
3. No medium needed; speed in vacuum c; in a medium v = c/n.
4. Do not carry charge; not deflected by fields.
5. Obey reflection, refraction, interference, diffraction, polarisation.

**Rules.** c = fλ; c = E₀/B₀.

**Worked example.** E₀ = 60 V/m gives B₀ = 60/3×10⁸ = 2 × 10⁻⁷ T.

**Common errors.** Saying EM waves need a medium; saying they are deflected by magnetic fields.

### 5.4 Energy and momentum of EM waves

**Definition.** EM waves carry energy and momentum; intensity I = ½ε₀cE₀².

**Key facts**
1. Equal energy in E and B fields: u_E = u_B = ½ε₀E².
2. Average energy density = ½ε₀E₀².
3. Momentum p = U/c; radiation pressure = I/c (absorption), 2I/c (reflection).

**Rules.** I = ½ε₀cE₀²; p = U/c.

**Worked example.** E₀ = 100 V/m: I = 0.5 × 8.85×10⁻¹² × 3×10⁸ × 10⁴ = 13.3 W m⁻².

**Common errors.** Forgetting that EM waves exert pressure.

### 5.5 The electromagnetic spectrum — radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays, with sources and uses

**Definition.** The **electromagnetic spectrum** is the full range of EM waves arranged by wavelength or frequency.

**Key facts**
1. **Radio waves** (> 0.1 m): oscillating circuits; radio, TV.
2. **Microwaves** (0.1 m to 1 mm): klystron, magnetron; radar, ovens.
3. **Infrared** (1 mm to 700 nm): hot bodies; heating, remote controls, thermal imaging.
4. **Visible** (700–400 nm): atoms, lamps; vision.
5. **Ultraviolet** (400 nm to 1 nm): Sun, mercury lamp; sterilisation, vitamin D.
6. **X-rays** (1 nm to 10⁻³ nm): X-ray tubes; imaging, crystallography.
7. **Gamma rays** (< 10⁻³ nm): radioactive nuclei; cancer therapy, sterilisation.

> ⚠️ Unverified — exact wavelength boundaries between bands vary slightly between textbooks; the ordering is the dependable part.

**Rules.** Frequency rises, wavelength falls, photon energy E = hf rises from radio to gamma.

**Worked example.** λ = 500 nm: f = 3×10⁸/5×10⁻⁷ = 6 × 10¹⁴ Hz (visible).

**Common errors.** Placing microwaves after infrared; saying X-rays have longer wavelength than UV.

> **🧠 Mnemonic — EM spectrum (long λ to short λ)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* a sentence whose initials are the spectrum in order.

---

## Unit 6 — Optics

### 6.1 Reflection at plane and spherical surfaces

**Definition.** **Laws of reflection:** the incident ray, reflected ray and normal lie in one plane, and angle of incidence = angle of reflection.

**Key facts**
1. Plane mirror: image virtual, erect, same size, laterally inverted, as far behind as the object is in front.
2. Rotating a mirror by θ rotates the reflected ray by 2θ.
3. Spherical mirror: focal length f = R/2; pole P, centre of curvature C, principal focus F.
4. Sign convention (Cartesian): distances measured from the pole; along the incident direction positive.

**Rules.** i = r; f = R/2.

**Worked example.** Concave mirror R = 40 cm: f = −20 cm (sign convention).

**Common errors.** Wrong signs; confusing focal length with radius.

### 6.2 Mirror formula

**Definition.** The **mirror formula** relates u, v and f: 1/v + 1/u = 1/f.

**Key facts**
1. Magnification m = −v/u = h′/h.
2. Concave mirror: virtual image only when the object lies between P and F.
3. Convex mirror: always virtual, erect and diminished.

**Rules.** 1/v + 1/u = 1/f; m = −v/u.

**Worked example.** Concave f = −10 cm, u = −15 cm: 1/v = −1/10 + 1/15 = −1/30, v = −30 cm (real, m = −2, inverted, magnified).

**Common errors.** Ignoring signs of u, v, f.

### 6.3 Refraction, total internal reflection, optical fibres

**Definition.** **Refraction** is bending of light at an interface; **Snell's law:** n₁ sin i = n₂ sin r. **Total internal reflection** occurs when light passes from denser to rarer medium at an angle above the critical angle.

**Key facts**
1. Refractive index n = c/v.
2. sin C = 1/n (critical angle, relative to air).
3. Conditions of TIR: denser to rarer; i > C.
4. Real depth/apparent depth = n.
5. **Optical fibre:** core (higher n) and cladding (lower n); signal carried by repeated TIR; used in endoscopes and telecommunication. Acceptance angle sin θ_a = √(n₁² − n₂²).
6. Other TIR examples: diamond's sparkle, mirage, prism reflectors.

**Rules.** n₁ sin i = n₂ sin r; sin C = 1/n.

**Worked example.** Glass n = 1.5: sin C = 1/1.5 = 0.667, C ≈ 41.8°.

**Common errors.** Applying TIR from rarer to denser; saying the critical angle exists in both directions.

> **🧠 Mnemonic — conditions for total internal reflection**
> **DRC**
> D — Dense to...
> R — ...Rare medium
> C — angle greater than Critical
> *Why it sticks:* three letters mean three conditions: Dense→Rare, beyond Critical.

### 6.4 Refraction at spherical surfaces

**Definition.** At a single spherical refracting surface: n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. Applies with sign convention; R is positive if the centre of curvature is on the transmission side.
2. Magnification m = (n₁v)/(n₂u).
3. Basis for the lens maker's formula.

**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Worked example.** Air to glass (n = 1.5), R = +20 cm, u = −∞: 1.5/v = 0.5/20, v = 60 cm.

**Common errors.** Wrong sign of R.

### 6.5 Lens maker's formula

**Definition.** For a thin lens of refractive index n in air: 1/f = (n − 1)(1/R₁ − 1/R₂).

**Key facts**
1. R₁ is the radius of the face facing the object.
2. In a medium of index n_m: 1/f = (n/n_m − 1)(1/R₁ − 1/R₂).
3. A convex lens becomes diverging in a denser medium (n_m > n).

**Rules.** 1/f = (n − 1)(1/R₁ − 1/R₂).

**Worked example.** n = 1.5, R₁ = +20, R₂ = −20 cm: 1/f = 0.5 × 0.1 = 0.05 cm⁻¹, f = 20 cm.

**Common errors.** Forgetting that R₂ is negative for a biconvex lens.

### 6.6 Thin lens formula, power, combination of lenses

**Definition.** **Thin lens formula:** 1/v − 1/u = 1/f. **Power** P = 1/f (f in metres; unit dioptre, D).

**Key facts**
1. m = v/u.
2. Lenses in contact: P = P₁ + P₂; 1/f = 1/f₁ + 1/f₂; m = m₁m₂.
3. Separated by d: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).
4. Convex lens: P positive; concave: P negative.

**Rules.** 1/v − 1/u = 1/f; P = 1/f.

**Worked example.** Convex f = 20 cm, u = −30 cm: 1/v = 1/20 − 1/30 = 1/60, v = 60 cm, m = −2.

**Common errors.** Using the mirror formula sign (1/v + 1/u) for lenses; using f in cm for power.

### 6.7 Prism — refraction, dispersion, angular and dispersive power

**Definition.** A **prism** deviates light; **dispersion** is the splitting of white light into its colours.

**Key facts**
1. Deviation δ = i + e − A; at minimum deviation i = e, r = A/2.
2. n = sin[(A + δ_m)/2]/sin(A/2); for a thin prism δ = (n − 1)A.
3. **Angular dispersion** = δ_v − δ_r = (n_v − n_r)A.
4. **Dispersive power** ω = (n_v − n_r)/(n_y − 1), where n_y = mean index.
5. Red deviates least, violet most.
6. Rainbow: refraction, dispersion and internal reflection in raindrops.

**Rules.** δ = (n − 1)A; ω = (n_v − n_r)/(n_y − 1).

**Worked example.** A = 60°, δ_m = 30°: n = sin45°/sin30° = 0.707/0.5 = 1.414.

**Common errors.** Saying violet has the highest speed in glass (it is slowest).

> **🧠 Mnemonic — colours of the visible spectrum**
> **VIBGYOR**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* the standard rainbow word; read violet-to-red = most to least deviated.

### 6.8 Scattering of light and Rayleigh's law

**Definition.** **Scattering** is the redirection of light by particles; **Rayleigh's law:** for particles much smaller than the wavelength, scattered intensity ∝ 1/λ⁴.

**Key facts**
1. Blue is scattered more than red, so the sky is blue.
2. At sunrise and sunset the light travels a longer path, so blue is removed and the Sun looks red.
3. Danger signals are red because red is scattered least.
4. Clouds (large droplets) scatter all colours: white.

**Rules.** I ∝ 1/λ⁴.

**Worked example.** λ_red = 700 nm, λ_blue = 400 nm: ratio = (700/400)⁴ ≈ 9.4, so blue is scattered about nine times more.

**Common errors.** Saying violet is seen because it is scattered most (the sky looks blue due to the solar spectrum, eye response and absorption).

### 6.9 Optical instruments — simple microscope

**Definition.** A **simple microscope** is a single convex lens of short focal length.

**Key facts**
1. Magnifying power at the near point D = 25 cm: m = 1 + D/f; at infinity: m = D/f.
2. Object placed within f.

**Rules.** m = 1 + D/f.

**Worked example.** f = 5 cm: m = 1 + 25/5 = 6.

**Common errors.** Using D/f for the near-point image.

### 6.10 Optical instruments — compound microscope

**Definition.** A **compound microscope** uses an objective (short f, small aperture) and an eyepiece to give high magnification of tiny objects.

**Key facts**
1. m = (v₀/u₀)(1 + D/f_e) for the final image at D.
2. Image at infinity: m ≈ (L/f₀)(D/f_e), L = tube length.
3. Objective forms a real, magnified image inside the focus of the eyepiece.

**Rules.** m = m₀ × m_e.

**Worked example.** m₀ = 20, f_e = 5 cm: m = 20 × 6 = 120.

**Common errors.** Swapping the roles of objective and eyepiece.

### 6.11 Optical instruments — astronomical telescope

**Definition.** An **astronomical telescope** views distant celestial objects; the objective has a large focal length and aperture.

**Key facts**
1. Normal adjustment (image at infinity): m = f₀/f_e; tube length L = f₀ + f_e.
2. Image at near point: m = (f₀/f_e)(1 + f_e/D).
3. Final image is inverted.
4. Reflecting telescopes use a concave mirror (no chromatic aberration).

**Rules.** m = f₀/f_e.

**Worked example.** f₀ = 100 cm, f_e = 5 cm: m = 20; L = 105 cm.

**Common errors.** Using L = f₀ − f_e.

### 6.12 Optical instruments — terrestrial telescope

**Definition.** A **terrestrial telescope** gives an erect image, by adding an erecting lens between objective and eyepiece.

**Key facts**
1. Magnification m = f₀/f_e (the erecting lens of equal f only inverts the image).
2. Tube length L = f₀ + f_e + 4f (f = focal length of erecting lens).
3. Galilean telescope: concave eyepiece, erect image, shorter tube L = f₀ − f_e.

**Rules.** L = f₀ + 4f + f_e.

**Worked example.** f₀ = 100, f_e = 5, f = 5 cm: L = 125 cm.

**Common errors.** Saying the extra lens changes magnification.

### 6.13 Magnifying power

**Definition.** **Magnifying power** m is the ratio of the angle subtended at the eye by the image to the angle subtended by the object at the near point (for a microscope), or at the eye unaided (for a telescope).

**Key facts**
1. Simple microscope 1 + D/f; compound (v₀/u₀)(1 + D/f_e); telescope f₀/f_e.
2. It is a ratio of angles, hence dimensionless.

**Rules.** m = β/α.

**Worked example.** Angle subtended by the image 0.05 rad, by object at the near point 0.01 rad: m = 5.

**Common errors.** Confusing linear magnification with angular.

> **🧠 Mnemonic — magnifying powers**
> **"SMT: 1+D/f, Mo×Me, f0/fe"**
> S — Simple microscope: 1 + D/f
> M — Microscope (compound): m₀ × m_e
> T — Telescope: f₀/f_e
> *Why it sticks:* three instrument initials, three formulas in the same order.

### 6.14 Wave optics — Huygens' principle

**Definition.** **Huygens' principle:** every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the envelope of the wavelets.

**Key facts**
1. Wavefront shapes: spherical (point source), cylindrical (line source), plane (distant source).
2. Used to derive reflection and refraction; speed in medium v = c/n.
3. Light rays are perpendicular to wavefronts.
4. Frequency does not change on refraction; wavelength changes: λ = λ₀/n.

**Rules.** sin i/sin r = v₁/v₂ = n₂/n₁.

**Worked example.** Light of λ₀ = 600 nm in glass n = 1.5: λ = 400 nm.

**Common errors.** Saying frequency changes in a medium.

### 6.15 Interference and Young's double-slit experiment

**Definition.** **Interference** is the redistribution of energy when coherent waves superpose. In **Young's double-slit experiment** two coherent sources produce bright and dark fringes.

**Key facts**
1. Path difference x = d sinθ ≈ dy/D.
2. Bright fringes: x = nλ; dark: x = (n + ½)λ.
3. Fringe width β = λD/d (D = slit-to-screen, d = slit separation).
4. I_max/I_min = (a₁ + a₂)²/(a₁ − a₂)².
5. Sources must be coherent; white light gives a central white fringe with coloured edges.
6. Fringe width in a medium: β′ = β/n.

**Rules.** β = λD/d.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6 × 10⁻⁷ × 1/10⁻³ = 0.6 mm.

**Common errors.** Using d for D; stating dark fringes occur at integer λ.

### 6.16 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of light around obstacles or apertures comparable to its wavelength.

**Key facts**
1. Single slit of width a: minima at a sinθ = nλ (n = 1, 2, …).
2. Central maximum is the brightest and twice as wide as the others; angular width 2λ/a.
3. Secondary maxima at a sinθ = (n + ½)λ with rapidly falling intensity.
4. Fringe width in diffraction is unequal; in interference it is equal.

**Rules.** a sinθ = nλ (minima).

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: half-width of the central maximum = λD/a = 2.5 mm.

**Common errors.** Using the minima formula for maxima.

### 6.17 Resolving power

**Definition.** **Resolving power** is the ability of an instrument to show two close objects as separate.

**Key facts**
1. Rayleigh criterion: limiting angular separation Δθ = 1.22λ/D (circular aperture).
2. Telescope: R.P. = D/(1.22λ).
3. Microscope: R.P. = 2n sinθ/λ (smaller λ gives greater power).

**Rules.** Δθ = 1.22λ/D.

**Worked example.** D = 10 cm, λ = 500 nm: Δθ = 1.22 × 5×10⁻⁷/0.1 = 6.1 × 10⁻⁶ rad.

**Common errors.** Saying a larger wavelength improves resolution.

### 6.18 Polarisation — Malus's law, Brewster's law, double refraction, polaroids

**Definition.** **Polarisation** restricts the vibrations of light to one plane, proving that light is transverse.

**Key facts**
1. **Malus's law:** I = I₀ cos²θ (polariser–analyser angle θ); unpolarised light through a polariser: I = I₀/2.
2. **Brewster's law:** tan i_p = n; reflected and refracted rays are then perpendicular; reflected light is fully plane polarised.
3. **Double refraction:** calcite splits a ray into an ordinary (o) and an extraordinary (e) ray, both plane polarised in perpendicular planes; the optic axis is the direction with no splitting.
4. **Polaroids:** sheets that transmit only one plane of vibration; uses: sunglasses, glare reduction, 3D glasses, LCDs.
5. Sound (longitudinal) cannot be polarised.

**Rules.** I = I₀cos²θ; tan i_p = n.

**Worked example.** n = √3: i_p = tan⁻¹(1.732) = 60°; refraction angle 30°.

**Common errors.** Applying Malus's law to unpolarised light directly; mixing i_p and critical angle.

---

## Unit 7 — Dual Nature of Radiation and Matter

### 7.1 Electron emission

**Definition.** **Electron emission** is the release of electrons from a metal surface when they gain energy exceeding the work function φ₀.

**Key facts**
1. Thermionic (heating), field (strong E-field), photoelectric (light), secondary (electron bombardment).
2. Work function φ₀ is the minimum energy to free an electron (eV).
3. 1 eV = 1.6 × 10⁻¹⁹ J.

**Rules.** Energy ≥ φ₀.

**Worked example.** φ₀ = 2.3 eV = 3.68 × 10⁻¹⁹ J.

**Common errors.** Forgetting to convert eV to J.

> **🧠 Mnemonic — types of electron emission**
> **"TFPS"**
> T — Thermionic
> F — Field
> P — Photoelectric
> S — Secondary
> *Why it sticks:* heat, field, photon, strike: the four ways to free an electron.

### 7.2 Photoelectric effect — Hertz, Hallwachs and Lenard's observations

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of suitable frequency falls on it.

**Key facts**
1. **Hertz (1887)** noticed UV light helped sparks across a gap.
2. **Hallwachs and Lenard:** a negatively charged zinc plate loses charge under UV; a positively charged one does not; photocurrent depends on frequency and intensity.
3. Lenard measured the charge-to-mass ratio, showing the emitted particles are electrons.

**Rules.** Emission requires f > threshold frequency f₀.

**Worked example.** Model answer: UV discharges a negatively charged zinc plate but visible light of any intensity does not, because it is below the threshold frequency.

**Common errors.** Attributing the discharge to heating by the light.

### 7.3 Laws of photoelectric emission

**Definition.** The experimental laws of photoelectric emission summarise the observations.

**Key facts**
1. Photocurrent (number of electrons) is proportional to intensity (at fixed frequency).
2. Maximum KE is independent of intensity and increases linearly with frequency.
3. Threshold frequency below which no emission occurs, whatever the intensity.
4. Emission is instantaneous (< 10⁻⁹ s).
5. Stopping potential V₀: eV₀ = KE_max.
6. Wave theory fails to explain 2, 3, 4.

**Rules.** eV₀ = ½mv²_max.

**Worked example.** V₀ = 1.5 V: KE_max = 1.5 eV = 2.4 × 10⁻¹⁹ J.

**Common errors.** Saying brighter light increases KE.

### 7.4 Einstein's photoelectric equation

**Definition.** **Einstein's equation:** hf = φ₀ + KE_max.

**Key facts**
1. hf = hf₀ + ½mv²_max; V₀ = (h/e)(f − f₀).
2. Graph of V₀ against f: a straight line of slope h/e; intercept on f-axis is f₀.
3. Number of photons per second ∝ intensity.

**Rules.** KE_max = hf − φ₀.

**Worked example.** λ = 4000 Å, φ₀ = 2.0 eV: E = 12400/4000 = 3.1 eV; KE_max = 1.1 eV.

**Common errors.** Mixing eV and J; using wavelength in nm with hc = 1240 eV nm incorrectly.

### 7.5 Particle nature of light and the photon

**Definition.** A **photon** is a quantum of electromagnetic energy E = hf, momentum p = h/λ.

**Key facts**
1. Rest mass zero; speed c; effective mass m = hf/c².
2. Intensity = number of photons per unit area per second × hf.
3. Photons are not deflected by E or B fields.
4. Energy and momentum conserved in photon–electron collisions.

**Rules.** E = hf = hc/λ; p = h/λ.

**Worked example.** λ = 500 nm: E = 1240/500 = 2.48 eV; p = 6.626×10⁻³⁴/5×10⁻⁷ = 1.33 × 10⁻²⁷ kg m/s.

**Common errors.** Saying a photon has rest mass.

### 7.6 Photocell

**Definition.** A **photocell** converts light energy into electrical energy through photoemission.

**Key facts**
1. Parts: evacuated glass bulb, curved photosensitive cathode, anode rod.
2. Current is proportional to intensity at saturation.
3. Uses: burglar alarms, automatic doors, light meters, sound film reproduction, street-light switches.

**Rules.** Photocurrent ∝ intensity (above threshold).

**Worked example.** Model answer: lamp light falls on the cathode, electrons reach the anode, and the current switches the circuit.

**Common errors.** Believing a photocell works for any wavelength.

### 7.7 Matter waves and de Broglie's hypothesis

**Definition.** **de Broglie's hypothesis:** moving particles have an associated wave of wavelength λ = h/p = h/mv.

**Key facts**
1. Electron accelerated through V volts: λ = 12.27/√V Å.
2. λ = h/√(2mqV) in general.
3. Observable only for microscopic particles.
4. Matter waves are not EM waves.

**Rules.** λ = h/mv; λ = h/√(2mK).

**Worked example.** V = 100 V: λ = 12.27/10 = 1.227 Å.

**Common errors.** Applying 12.27/√V to protons.

### 7.8 Davisson–Germer experiment

**Definition.** The **Davisson–Germer experiment** (1927) confirmed the wave nature of electrons by diffracting them from a nickel crystal.

**Key facts**
1. Strong peak at 54 V and scattering angle 50°.
2. Bragg condition: 2d sinθ = nλ; the measured λ = 1.65 Å matched the de Broglie value.
3. Establishes wave–particle duality of matter.

**Rules.** λ = 12.27/√V Å; 2d sinθ = nλ.

**Worked example.** V = 54 V: λ = 12.27/7.35 = 1.67 Å.

**Common errors.** Saying that the experiment used X-rays.

### 7.9 Electron microscope

**Definition.** An **electron microscope** uses a beam of fast electrons, with a short de Broglie wavelength, to magnify objects.

**Key facts**
1. Resolving power far better than optical (λ ~ 0.1 Å).
2. Electrostatic and magnetic lenses focus the beam.
3. Types: transmission (TEM) and scanning (SEM).
4. Used for viruses, crystal structure, nanomaterials.

**Rules.** R.P. ∝ 1/λ.

**Worked example.** Electrons of 100 V give λ = 1.23 Å vs light 5000 Å, so far finer resolution.

**Common errors.** Saying that photons are used.

### 7.10 X-ray production and properties

**Definition.** **X-rays** are produced when fast electrons strike a metal target with high atomic number (Coolidge tube).

**Key facts**
1. **Continuous X-rays** (Bremsstrahlung) have a minimum wavelength λ_min = hc/eV = 12400/V Å (V in volts).
2. **Characteristic X-rays** are line spectra specific to the target.
3. Properties: penetrate matter, ionise gases, affect photographic plates, cause fluorescence, not deflected by fields, diffract through crystals.
4. Uses: medical imaging, crystallography, security scans, industry.
5. Hazards: damages tissue.

**Rules.** λ_min = hc/eV.

**Worked example.** V = 20 kV: λ_min = 12400/20000 = 0.62 Å.

**Common errors.** Saying that λ_min depends on the target material.

---

## Unit 8 — Atomic and Nuclear Physics

### 8.1 Electric discharge through gases

**Definition.** **Electric discharge** is the flow of charge through a gas at low pressure when a high voltage is applied.

**Key facts**
1. At about 1 atm, the gas is an insulator; at low pressure, glow appears.
2. Sequence as pressure falls: spark, then Crookes dark space and glow, Faraday dark space, positive column, then at about 0.01 mm Hg cathode rays.
3. Cathode rays: stream of electrons, travel in straight lines, deflected by E and B fields, cause fluorescence.

**Rules.** Cathode rays are negatively charged particles (electrons).

**Worked example.** Model answer: at about 10⁻² mm Hg the discharge tube glass glows green opposite the cathode, due to cathode-ray impact.

**Common errors.** Saying cathode rays are positive; saying discharge occurs at atmospheric pressure at low voltage.

### 8.2 Thomson's experiment (e/m)

**Definition.** **Thomson's experiment** (1897) measured the specific charge e/m of cathode-ray particles using crossed E and B fields.

**Key facts**
1. Undeflected condition: eE = evB, v = E/B.
2. Deflection with E alone, then B added to cancel it, gives e/m.
3. Result: e/m = 1.76 × 10¹¹ C kg⁻¹.
4. Same e/m for all gases and cathode materials, so the electron is a universal constituent.

**Rules.** v = E/B; e/m = 1.76 × 10¹¹ C/kg.

**Worked example.** E = 3 × 10⁴ V/m, B = 10⁻³ T: v = 3 × 10⁷ m/s.

**Common errors.** Forgetting that the particle goes straight only when the forces balance.

### 8.3 Millikan's oil-drop experiment

**Definition.** **Millikan's experiment** (1909) measured the charge of an electron.

**Key facts**
1. Balanced drop: qE = mg, so q = mg/E.
2. Charges found were integral multiples of e = 1.6 × 10⁻¹⁹ C (quantisation).
3. Using Stokes's law, the drop radius is found from the terminal velocity.

**Rules.** q = mg/E = ne.

**Worked example.** mg = 1.6 × 10⁻¹⁴ N, E = 10⁵ V/m: q = 1.6 × 10⁻¹⁹ C (one electron).

**Common errors.** Ignoring buoyancy and air-viscosity corrections in a derivation.

### 8.4 Rutherford's alpha-scattering and the nuclear atom

**Definition.** **Rutherford's experiment** (Geiger–Marsden) scattered alpha particles from a thin gold foil, leading to the nuclear model.

**Key facts**
1. Most alphas pass straight through, so most of the atom is empty.
2. A few (about 1 in 8000) deflect by more than 90°, some almost 180°, so there is a tiny, dense, positively charged nucleus.
3. Distance of closest approach r₀ = 2Ze²/(4πε₀K) (K = KE of alpha).
4. Impact parameter b = (Ze² cot(θ/2))/(4πε₀K).
5. Nuclear radius ~ 10⁻¹⁵ m vs atomic ~ 10⁻¹⁰ m.
6. Failure: cannot explain atom stability or line spectra.

**Rules.** r₀ = 2Ze²/(4πε₀K).

**Worked example.** Alpha of 5 MeV, gold Z = 79: r₀ = 9×10⁹ × 2 × 79 × (1.6×10⁻¹⁹)²/(5 × 1.6×10⁻¹³) ≈ 4.5 × 10⁻¹⁴ m (estimate).

**Common errors.** Saying that the alphas are scattered by electrons.

### 8.5 Bohr's atom model and hydrogen spectral series

**Definition.** **Bohr's model** postulates stationary orbits with angular momentum mvr = nh/2π, and radiation emitted when an electron jumps: hf = E_i − E_f.

**Key facts**
1. rₙ = 0.529 n²/Z Å; first Bohr radius a₀ = 0.529 Å.
2. vₙ = (2.19 × 10⁶/n) Z m/s.
3. Eₙ = −13.6 Z²/n² eV (H: −13.6, −3.4, −1.51 eV for n = 1, 2, 3).
4. 1/λ = R(1/n₁² − 1/n₂²), R = 1.097 × 10⁷ m⁻¹.
5. Series: **Lyman** (n₁ = 1, UV), **Balmer** (2, visible), **Paschen** (3, IR), **Brackett** (4, IR), **Pfund** (5, IR).
6. Limitation: works for hydrogen-like atoms only.

**Rules.** Eₙ = −13.6/n² eV; 1/λ = R(1/n₁² − 1/n₂²).

**Worked example.** Longest Balmer line (3 to 2): 1/λ = 1.097×10⁷ × (1/4 − 1/9) = 1.097×10⁷ × 5/36; λ = 656 nm.

**Common errors.** Reversing n₁ and n₂; saying Balmer is in UV.

> **🧠 Mnemonic — hydrogen spectral series (n₁ = 1 to 5)**
> **"Large Bears Pick Bright Peaches" (L B P B P)**
> L — Lyman (1, UV)
> B — Balmer (2, visible)
> P — Paschen (3, IR)
> B — Brackett (4, IR)
> P — Pfund (5, IR)
> *Why it sticks:* the initials run in order of n₁ = 1 to 5.

### 8.6 The nucleus — composition, size, density

**Definition.** The **nucleus** consists of protons and neutrons (nucleons). Mass number A = Z + N.

**Key facts**
1. Isotopes: same Z; isobars: same A; isotones: same N.
2. Radius R = R₀A^(1/3), R₀ = 1.2 fm (1 fermi = 10⁻¹⁵ m).
3. Density ≈ 2.3 × 10¹⁷ kg m⁻³, independent of A.
4. Atomic mass unit 1 u = 931.5 MeV/c² = 1.66 × 10⁻²⁷ kg.

**Rules.** R = R₀A^(1/3).

**Worked example.** ⁶⁴Cu: R = 1.2 × 4 = 4.8 fm.

**Common errors.** Saying density depends on mass number.

### 8.7 Mass defect and binding energy

**Definition.** **Mass defect** Δm = [Zm_p + (A − Z)m_n] − m_nucleus. **Binding energy** BE = Δm × 931.5 MeV.

**Key facts**
1. Binding energy per nucleon peaks at about 8.7–8.8 MeV near Fe-56 and is about 7.6 MeV for U-238.
2. Fusion of light and fission of heavy nuclei both release energy, moving toward the peak.
3. Higher BE/A means greater stability.

**Rules.** BE = Δm c²; 1 u ↔ 931.5 MeV.

**Worked example.** Δm = 0.03 u: BE = 0.03 × 931.5 = 27.9 MeV.

**Common errors.** Confusing total BE with BE per nucleon.

### 8.8 Nuclear force

**Definition.** The **nuclear force** is the strong attractive force that holds nucleons together.

**Key facts**
1. Short range (about 2–3 fm), stronger than electromagnetic.
2. Charge independent (p–p, n–n, p–n similar).
3. Saturated; spin dependent, non-central.
4. Mediated by exchange of pions.

**Rules.** Attractive at 0.8–2 fm; repulsive below about 0.8 fm.

**Worked example.** Model answer: p–p repulsion by Coulomb force is outweighed by the nuclear force.

**Common errors.** Calling it a long-range force.

### 8.9 Radioactivity — alpha, beta and gamma decay

**Definition.** **Radioactivity** is the spontaneous emission of radiation from unstable nuclei (Becquerel, 1896).

**Key facts**
1. **Alpha:** ₂He⁴ nuclei; ᴬ_Z X → ᴬ⁻⁴_(Z−2) Y; strong ionisation, low penetration.
2. **Beta⁻:** n → p + e⁻ + ν̄; Z increases by 1, A unchanged.
3. **Beta⁺:** p → n + e⁺ + ν; Z decreases by 1.
4. **Gamma:** photons; no change in Z or A; weak ionisation, highest penetration.
5. Beta spectrum is continuous (neutrino/antineutrino).

**Rules.** α: ΔA = −4, ΔZ = −2; β⁻: ΔZ = +1; γ: no change.

**Worked example.** ²³⁸U (Z = 92) emits one alpha: ²³⁴Th (Z = 90).

**Common errors.** Saying electrons exist inside the nucleus; mixing penetrating power.

> **🧠 Mnemonic — penetrating power of radiations**
> **"Alpha Alone, Beta Bit, Gamma Great"**
> α — stopped by paper
> β — stopped by aluminium sheet
> γ — needs thick lead
> *Why it sticks:* the order A, B, G matches increasing penetration, decreasing ionisation.

### 8.10 Law of radioactive decay, half-life and mean life, activity units

**Definition.** **Law of decay:** the rate of decay −dN/dt = λN. **Half-life** T½ is the time for half the nuclei to decay; **mean life** τ = 1/λ. **Activity** A = λN.

**Key facts**
1. N = N₀e^(−λt).
2. T½ = 0.693/λ; τ = 1.44 T½.
3. After n half-lives: N = N₀/2ⁿ.
4. Units: becquerel (Bq) = 1 decay s⁻¹; curie (Ci) = 3.7 × 10¹⁰ Bq; rutherford (Rd) = 10⁶ Bq.

**Rules.** N = N₀e^(−λt); T½ = 0.693/λ.

**Worked example.** T½ = 10 days; 80 g decays for 30 days: 80/2³ = 10 g remains.

**Common errors.** Saying that all nuclei decay in two half-lives; mixing τ with T½.

### 8.11 Nuclear fission and chain reaction

**Definition.** **Nuclear fission** is the splitting of a heavy nucleus into two lighter nuclei with release of energy. A **chain reaction** is self-sustained fission by the released neutrons.

**Key facts**
1. Example: ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + about 200 MeV.
2. Multiplication factor k: k = 1 critical, k > 1 supercritical (bomb), k < 1 subcritical.
3. Slow (thermal) neutrons fission U-235.
4. Uncontrolled = atom bomb; controlled = reactor.

**Rules.** Energy per fission about 200 MeV.

**Worked example.** 1 g U-235 ≈ 2.56 × 10²¹ atoms × 200 MeV ≈ 8 × 10¹⁰ J (approx).

**Common errors.** Saying that fast neutrons are best for U-235 fission.

### 8.12 Nuclear reactor

**Definition.** A **nuclear reactor** produces controlled fission chain reaction for power.

**Key facts**
1. **Fuel:** U-235 (enriched U-238).
2. **Moderator:** slows neutrons — heavy water, graphite, water.
3. **Control rods:** absorb neutrons — cadmium, boron.
4. **Coolant:** removes heat — water, liquid sodium.
5. **Shielding:** concrete and lead.
6. Breeder reactors convert U-238 to Pu-239.
7. India's three-stage programme uses thorium; Kudankulam (Tamil Nadu) is a VVER type plant.

> ⚠️ Unverified — the exact capacity and unit status at Kudankulam (several units) should be checked against current sources; only the location in Tamil Nadu is asserted here.

**Rules.** k = 1 in steady operation.

**Worked example.** Pushing in control rods absorbs more neutrons and lowers k below 1.

**Common errors.** Mixing moderator (slows) and control rod (absorbs).

> **🧠 Mnemonic — parts of a reactor**
> **FMCCS**
> F — Fuel
> M — Moderator
> C — Control rods
> C — Coolant
> S — Shielding
> *Why it sticks:* "Fuel, Moderate, Control, Cool, Shield" is the order of the process.

### 8.13 Nuclear fusion and stellar energy

**Definition.** **Nuclear fusion** is the joining of light nuclei into a heavier one with release of energy.

**Key facts**
1. Requires about 10⁷–10⁸ K to overcome Coulomb repulsion (thermonuclear reactions).
2. Proton–proton cycle: 4 ¹H → ⁴He + 2e⁺ + 2ν + about 26.7 MeV.
3. Carbon–nitrogen cycle also operates in hotter stars.
4. Energy per unit mass greater than fission.
5. Sun's power comes from the p–p chain.

**Rules.** 4 ¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV.

**Worked example.** Model answer: D + T → ⁴He + n + 17.6 MeV.

**Common errors.** Saying fusion occurs at room temperature.

### 8.14 Radiation hazards and safety

**Definition.** Radiation damage depends on the **absorbed dose**; unit gray (Gy) = 1 J/kg; the older unit rad (1 Gy = 100 rad). The **equivalent dose** unit is the sievert (Sv).

**Key facts**
1. Effects: somatic (burns, cancer, cataract) and genetic.
2. Safety: shielding, distance, limiting time, dosimeters (film badge), remote handling.
3. Safe disposal of nuclear waste.

**Rules.** Equivalent dose = absorbed dose × quality factor.

**Worked example.** 0.02 Gy of alpha radiation with a quality factor of 20 gives 0.4 Sv.

**Common errors.** Mixing gray with becquerel.

### 8.15 Elementary particles

**Definition.** **Elementary particles** are the basic constituents of matter and carriers of forces.

**Key facts**
1. **Leptons:** electron, muon, tau and their neutrinos.
2. **Hadrons:** baryons (proton, neutron) and mesons (pions); made of quarks (up, down, strange, charm, bottom, top) with fractional charges +2/3 and −1/3.
3. Proton = uud; neutron = udd.
4. Every particle has an antiparticle (positron e⁺, antiproton).
5. Fundamental forces: gravitational, electromagnetic, weak, strong.
6. Force carriers: graviton (hypothetical), photon, W and Z bosons, gluons.

**Rules.** Proton charge = 2/3 + 2/3 − 1/3 = +1.

**Worked example.** Neutron udd: charge = 2/3 − 1/3 − 1/3 = 0.

**Common errors.** Saying that neutrons are elementary; ignoring the neutrino.

> **🧠 Mnemonic — four fundamental forces (strongest to weakest)**
> **"Some Elephants Walk Gracefully"**
> S — Strong
> E — Electromagnetic
> W — Weak
> G — Gravitational
> *Why it sticks:* the initials give the standard order, strongest first.

---

## Unit 9 — Semiconductor Electronics

### 9.1 Energy bands in solids

**Definition.** In a solid the atomic energy levels merge into **bands**: the valence band (filled) and conduction band (empty or partly filled), separated by a forbidden gap E_g.

**Key facts**
1. Pauli's principle spreads levels into bands.
2. Conduction depends on gap width and band filling.

**Rules.** E_g = E_c − E_v.

**Worked example.** Model answer: Si has E_g = 1.1 eV; thermal energy at 300 K (about 0.026 eV) excites very few electrons.

**Common errors.** Confusing the forbidden gap with the valence band.

### 9.2 Conductors, insulators and semiconductors

**Definition.** Materials are classified by band structure.

**Key facts**
1. **Conductors:** overlap of valence and conduction bands (E_g = 0); ρ ~ 10⁻⁸ Ω m.
2. **Insulators:** E_g > 3 eV (diamond about 5.4 eV).
3. **Semiconductors:** E_g about 0.1–3 eV (Ge 0.67 eV, Si 1.1 eV).
4. Resistivity of semiconductors falls with temperature.

**Rules.** Metals: α > 0; semiconductors: α < 0.

**Worked example.** Si at 0 K behaves as an insulator.

**Common errors.** Saying that semiconductors have zero gap.

### 9.3 Intrinsic and extrinsic semiconductors, n- and p-type

**Definition.** An **intrinsic** semiconductor is pure (n_e = n_h = n_i); an **extrinsic** one is doped. **n-type:** doped with pentavalent atoms (P, As, Sb); **p-type:** trivalent (B, Al, In, Ga).

**Key facts**
1. n-type: electrons are majority carriers; donor level just below the conduction band.
2. p-type: holes are majority carriers; acceptor level just above the valence band.
3. Both are electrically neutral.
4. Mass-action law: n_e n_h = n_i².
5. I = I_e + I_h.

**Rules.** n_e n_h = n_i².

**Worked example.** n_i = 10¹⁶ m⁻³, n_e = 10²² m⁻³: n_h = 10³² / 10²² = 10¹⁰ m⁻³.

**Common errors.** Saying that n-type is negatively charged.

> **🧠 Mnemonic — dopants**
> **"Five makes N, Three makes P"**
> N-type — Pentavalent (5 electrons)
> P-type — Trivalent (3 electrons)
> *Why it sticks:* "5 = N for negative carriers, 3 = P for positive carriers (holes)".

### 9.4 The p–n junction and its characteristics

**Definition.** A **p–n junction** is formed by joining p-type and n-type crystals; a **depletion layer** with a barrier potential forms (Si about 0.7 V, Ge about 0.3 V).

**Key facts**
1. Forward bias: p to +, n to −; barrier lowers; current rises after the knee (cut-in) voltage.
2. Reverse bias: barrier rises; only a small leakage (μA) current.
3. Reverse breakdown at high reverse voltage.
4. Dynamic resistance r = ΔV/ΔI.

**Rules.** Forward: low R; reverse: very high R.

**Worked example.** Forward ΔV = 0.1 V gives ΔI = 20 mA: r = 5 Ω.

**Common errors.** Reversing the bias terminals.

### 9.5 Rectifiers — half- and full-wave

**Definition.** A **rectifier** converts AC into pulsating DC using diodes.

**Key facts**
1. **Half-wave:** one diode; output frequency = input f; ripple factor 1.21; efficiency about 40.6%.
2. **Full-wave:** two diodes (centre-tapped) or a bridge of four; output frequency = 2f; efficiency about 81.2%; ripple factor 0.48.
3. A filter (capacitor) smooths the output.
4. DC output: half-wave I_dc = I₀/π; full-wave I_dc = 2I₀/π.

**Rules.** f_out = f_in (half), 2f_in (full).

**Worked example.** Input 50 Hz: full-wave output 100 Hz.

**Common errors.** Saying that a bridge uses two diodes.

### 9.6 Special-purpose diodes — Zener, LED, photodiode, solar cell

**Definition.** Special diodes use the p–n junction for particular tasks.

**Key facts**
1. **Zener:** heavily doped, operated in reverse breakdown; voltage regulator (series resistor).
2. **LED:** forward-biased; electron–hole recombination emits light (GaAs infrared, GaP, GaAsP red/green); low power, long life.
3. **Photodiode:** reverse-biased; light increases reverse current; used as detector.
4. **Solar cell:** unbiased; converts sunlight to electrical energy (photovoltaic).

**Rules.** LED photon energy hf ≈ E_g.

**Worked example.** An LED with E_g = 1.9 eV emits λ = 1240/1.9 ≈ 650 nm (red).

**Common errors.** Forward biasing a photodiode or reverse biasing an LED.

> **🧠 Mnemonic — bias of special diodes**
> **"Zener Reverses, LED Forwards, Photodiode Reverses, Solar None"**
> Z — Zener: reverse
> L — LED: forward
> P — Photodiode: reverse
> S — Solar cell: no bias
> *Why it sticks:* the four diodes in the order of the syllabus with bias stated.

### 9.7 Bipolar junction transistor — characteristics in CE configuration

**Definition.** A **bipolar junction transistor** has three regions — emitter, base, collector — in n–p–n or p–n–p form; emitter junction forward and collector junction reverse biased in the active region.

**Key facts**
1. I_E = I_B + I_C.
2. Current gains: α = I_C/I_E (< 1); β = I_C/I_B (large, 20–200); β = α/(1 − α).
3. CE input characteristic: I_B vs V_BE (like a forward diode); output: I_C vs V_CE.
4. Input resistance r_i = ΔV_BE/ΔI_B; output resistance r_o = ΔV_CE/ΔI_C.
5. Regions: cut-off, active, saturation.

**Rules.** I_E = I_B + I_C; β = α/(1 − α).

**Worked example.** α = 0.98: β = 0.98/0.02 = 49.

**Common errors.** Saying that the base is thick and heavily doped (it is thin and lightly doped).

### 9.8 Transistor as amplifier and switch

**Definition.** As an **amplifier** the transistor operates in the active region; as a **switch**, between cut-off and saturation.

**Key facts**
1. CE amplifier: voltage gain A_v = −β R_L/r_i; 180° phase shift between input and output.
2. Power gain = β² R_L/R_i.
3. Switch: cut-off (OFF, V_out high) when V_in is low; saturation (ON, V_out low) when V_in is high.
4. Biasing needed for stable operation.

**Rules.** A_v = −βR_L/R_i.

**Worked example.** β = 50, R_L = 4 kΩ, R_i = 1 kΩ: A_v = −200.

**Common errors.** Omitting the phase inversion in CE.

### 9.9 Feedback and oscillators

**Definition.** **Feedback** returns a part of the output to the input; **positive feedback** (in phase) with loop gain Aβ ≥ 1 sustains oscillations.

**Key facts**
1. Negative feedback reduces gain but improves stability, bandwidth, and lowers distortion.
2. Barkhausen criterion: Aβ = 1 and total phase shift 0° or 360°.
3. An oscillator generates AC without an input signal, e.g. LC (tank circuit) oscillators, with f = 1/(2π√LC).

**Rules.** Barkhausen: Aβ = 1.

**Worked example.** L = 10 mH, C = 0.1 μF: f = 1/(2π√10⁻⁹) ≈ 5 kHz.

**Common errors.** Saying that oscillators need negative feedback.

### 9.10 Digital electronics — logic gates

**Definition.** A **logic gate** is a digital circuit with one or more inputs and one output following a Boolean rule.

**Key facts**
1. OR: Y = A + B; AND: Y = A·B; NOT: Y = Ā.
2. NAND: Y = (A·B)‾; NOR: Y = (A + B)‾; XOR: Y = A⊕B.
3. NAND and NOR are **universal gates**: any gate can be built from them.
4. Truth table of AND: output 1 only if all inputs 1; OR: output 0 only if all 0.

**Rules.** Y = A·B (AND); Y = A + B (OR).

**Worked example.** NOT from a NAND: tie both inputs together, Y = (A·A)‾ = Ā.

**Common errors.** Confusing NOR with OR truth tables.

> **🧠 Mnemonic — gate outputs**
> **"AND is All, OR is Any"**
> AND — output high only if All inputs high
> OR — output high if Any input high
> NAND / NOR — the exact opposites
> *Why it sticks:* All versus Any; add a N for the opposite.

### 9.11 Boolean algebra and De Morgan's theorems

**Definition.** **Boolean algebra** deals with variables of 0 and 1. **De Morgan's theorems:** (A + B)‾ = Ā·B̄ and (A·B)‾ = Ā + B̄.

**Key facts**
1. A + 0 = A; A + 1 = 1; A·0 = 0; A·1 = A.
2. A + A = A; A·A = A; A + Ā = 1; A·Ā = 0.
3. Commutative, associative, distributive: A(B + C) = AB + AC.
4. Double negation: (Ā)‾ = A.
5. De Morgan: "break the bar, change the sign".

**Rules.** (A + B)‾ = Ā·B̄; (AB)‾ = Ā + B̄.

**Worked example.** (A + B)‾ for A = 1, B = 0: 0; Ā·B̄ = 0·1 = 0. Verified.

**Common errors.** Breaking the bar without changing the operator.

### 9.12 Combinational circuits

**Definition.** A **combinational circuit** has outputs depending only on the present inputs (no memory).

**Key facts**
1. Examples: half adder (Sum = A⊕B, Carry = A·B), full adder, multiplexer.
2. Design: truth table, Boolean expression, simplify, then draw the circuit.
3. Contrast: sequential circuits (flip-flops) have memory.

**Rules.** Half adder: S = A⊕B; C = AB.

**Worked example.** A = 1, B = 1: S = 0, C = 1 (binary 10).

**Common errors.** Calling a flip-flop a combinational circuit.

### 9.13 Integrated circuits

**Definition.** An **integrated circuit (IC)** has many components (transistors, diodes, resistors, capacitors) fabricated on one small chip of silicon.

**Key facts**
1. Types: SSI, MSI, LSI, VLSI (by number of components); analog and digital.
2. Advantages: small size, low cost, low power, high reliability, speed.
3. Monolithic ICs are made on a single chip.

**Rules.** Scale of integration increases SSI → MSI → LSI → VLSI.

**Worked example.** Model answer: an op-amp 741 is a common analog IC.

**Common errors.** Saying that ICs are made of germanium by default (silicon is dominant).

---

## Unit 10 — Communication Systems

### 10.1 Elements of a communication system

**Definition.** A **communication system** transfers information from a source to a destination.

**Key facts**
1. Blocks: information source, transmitter (transducer, modulator, amplifier), channel, receiver (demodulator, amplifier), destination.
2. Noise is added in the channel; attenuation weakens the signal; repeaters regenerate it.
3. Analog (continuous) vs digital (discrete) signals.

**Rules.** Signal-to-noise ratio is the measure of quality.

**Worked example.** Model answer: a mobile call has the microphone as transducer and the cell tower as part of the channel.

**Common errors.** Forgetting that noise enters at the channel.

> **🧠 Mnemonic — communication chain**
> **"Smart Tigers Chase Rabbits Daily"**
> S — Source
> T — Transmitter
> C — Channel
> R — Receiver
> D — Destination
> *Why it sticks:* initials give the block order.

### 10.2 Modes of propagation — ground, sky and space wave

**Definition.** Radio waves reach the receiver by ground (surface), sky (ionospheric) or space (line-of-sight) wave propagation.

**Key facts**
1. **Ground wave:** up to about 2 MHz; follows the Earth's surface; AM broadcast.
2. **Sky wave:** 3–30 MHz; reflected by the ionosphere; shortwave radio, long distance.
3. **Space wave:** above about 30 MHz; line of sight; TV, FM, microwaves, satellite.
4. Range of a transmitting antenna of height h: d = √(2Rh); for two antennas d = √(2Rh_T) + √(2Rh_R); R = 6400 km.
5. Ionosphere layers D, E, F₁, F₂ reflect waves.

**Rules.** d = √(2Rh).

**Worked example.** h = 80 m: d = √(2 × 6.4×10⁶ × 80) ≈ 32 km.

**Common errors.** Assigning TV to ground-wave.

### 10.3 Modulation — amplitude, frequency and phase

**Definition.** **Modulation** is varying a property of a high-frequency carrier (amplitude, frequency or phase) in accordance with the message signal.

**Key facts**
1. AM varies amplitude; FM varies frequency; PM varies phase.
2. Carrier: c(t) = A_c sin ω_c t; message: m(t) = A_m sin ω_m t.
3. FM is less affected by noise than AM.

**Rules.** Modulation index (AM) μ = A_m/A_c.

**Worked example.** A_m = 4 V, A_c = 5 V: μ = 0.8 (80%).

**Common errors.** Mixing carrier and message.

> **🧠 Mnemonic — three kinds of modulation**
> **"AFP: Amplitude, Frequency, Phase"**
> A — Amplitude (AM)
> F — Frequency (FM)
> P — Phase (PM)
> *Why it sticks:* "AF-P" lists the carrier property that is varied.

### 10.4 Need for modulation

**Definition.** Modulation shifts the message to a high-frequency carrier so that it can be transmitted effectively.

**Key facts**
1. **Practical antenna length:** an antenna length is about λ/4; audio signals (λ ~ km) need impractically large antennas.
2. **Effective power radiation:** radiated power ∝ (l/λ)², so high frequencies radiate well.
3. **Avoids mixing of signals:** each station gets its own carrier frequency.

**Rules.** l = λ/4.

**Worked example.** 10 kHz signal: λ = 3×10⁸/10⁴ = 30 km; λ/4 = 7.5 km (impractical).

**Common errors.** Saying modulation raises the signal's own frequency.

### 10.5 Antenna and bandwidth

**Definition.** An **antenna** converts electrical signals to EM waves and vice versa. **Bandwidth** is the range of frequencies a channel needs.

**Key facts**
1. Dipole antenna length λ/2 or λ/4 (Marconi).
2. Bandwidth of AM = 2f_m; for speech, about 5 kHz so 10 kHz per channel; FM about 2(Δf + f_m).
3. Audio about 20 Hz–20 kHz; TV about 6 MHz.

**Rules.** BW (AM) = 2 f_m.

**Worked example.** Message of 5 kHz: AM bandwidth = 10 kHz.

**Common errors.** Taking AM bandwidth = f_m.

### 10.6 Amplitude modulation and demodulation

**Definition.** **Amplitude modulation:** carrier amplitude varies with the message. **Demodulation** (detection) recovers the message.

**Key facts**
1. AM wave: (A_c + A_m sin ω_m t) sin ω_c t = A_c sin ω_c t + (μA_c/2) cos(ω_c − ω_m)t − (μA_c/2) cos(ω_c + ω_m)t.
2. Frequencies: carrier f_c, upper sideband f_c + f_m, lower sideband f_c − f_m.
3. μ ≤ 1 to avoid over-modulation and distortion.
4. Power: P_total = P_c(1 + μ²/2).
5. Detector: diode (rectify) plus RC low-pass filter.

**Rules.** P_t = P_c(1 + μ²/2).

**Worked example.** P_c = 100 W, μ = 0.5: P_t = 112.5 W.

**Common errors.** Taking μ > 1; omitting the filter in the detector.

### 10.7 Satellite communication

**Definition.** **Satellite communication** uses an artificial satellite as a relay in space.

**Key facts**
1. Geostationary satellite: orbit radius about 36000 km above the equator, period 24 h; appears fixed.
2. Uplink and downlink use different frequencies (e.g. 6 GHz up, 4 GHz down, C-band).
3. Transponder receives, amplifies, shifts frequency, and retransmits.
4. Uses: TV, telephony, weather, navigation; India's INSAT and GSAT series.

**Rules.** Three geostationary satellites can cover the globe.

**Worked example.** Signal travel up and down is about 2 × 36000 km / 3×10⁵ km/s ≈ 0.24 s.

**Common errors.** Saying that a geostationary satellite orbits the poles.

### 10.8 Internet, mobile communication and GPS

**Definition.** The **Internet** is a global network of networks using packets; **mobile communication** uses a cellular network; **GPS** gives position using satellites.

**Key facts**
1. Mobile: area divided into cells with base stations; handoff keeps calls going as the user moves.
2. GPS: a constellation of about 24 or more satellites; position from timing signals of at least four satellites (three for position plus one for clock correction).
3. India's NavIC (IRNSS) is a regional system.

> ⚠️ Unverified — the exact generation (3G/4G/5G) coverage in the textbook text is not reproduced here; the principles above are standard.

**Rules.** Distance = c × time delay.

**Worked example.** Signal delay of 0.07 s corresponds to 21000 km.

**Common errors.** Saying that GPS needs just one satellite.

### 10.9 Radar

**Definition.** **Radar** (radio detection and ranging) detects objects by sending microwave pulses and receiving reflected echoes.

**Key facts**
1. Distance d = ct/2 (t = round-trip time).
2. Uses: aircraft and ship detection, weather, speed guns (Doppler), military.
3. Doppler radar finds speeds.

**Rules.** d = ct/2.

**Worked example.** Echo after 200 μs: d = 3×10⁸ × 2×10⁻⁴/2 = 30 km.

**Common errors.** Forgetting to halve the time.

### 10.10 Optical-fibre communication

**Definition.** **Optical-fibre communication** carries data as light pulses through glass fibres by total internal reflection.

**Key facts**
1. Advantages: very large bandwidth, low loss, immunity to EM interference, secure, light weight.
2. Sources: LED or laser; detectors: photodiodes.
3. Attenuation measured in dB/km; repeaters/amplifiers regenerate the signal.
4. Types: single-mode, multi-mode.

**Rules.** TIR in core (n₁ > n₂).

**Worked example.** Loss 0.2 dB/km over 50 km = 10 dB.

**Common errors.** Saying that signals are electrical in the fibre.

### 10.11 Introduction to Fastag and RFID

**Definition.** **RFID** (radio-frequency identification) uses radio waves to identify a tagged object; **FASTag** is an RFID-based electronic toll-payment tag fixed on a vehicle's windscreen.

**Key facts**
1. RFID system: tag (chip plus antenna) and reader.
2. Passive tags take power from the reader; active tags have a battery.
3. FASTag is linked to a prepaid account and debits toll automatically; avoids stopping at toll plazas.
4. Other RFID uses: library books, supply chain, access cards.

**Rules.** Reader energises tag, tag backscatters its ID.

**Worked example.** Model answer: on approaching the toll gate, the reader reads the tag's ID and deducts the fare.

**Common errors.** Saying that FASTag uses a barcode scan.

---

## Unit 11 — Recent Developments in Physics

### 11.1 Nanoscience and nanotechnology — nanomaterials, synthesis, properties, applications and possible hazards

**Definition.** **Nanoscience** studies matter of size 1–100 nm (1 nm = 10⁻⁹ m); **nanomaterials** have at least one dimension in this range.

**Key facts**
1. Examples: fullerene, carbon nanotubes, graphene, quantum dots, nanoparticles of gold, silver.
2. **Synthesis:** top-down (ball milling, lithography) and bottom-up (chemical vapour deposition, sol–gel, self-assembly).
3. **Properties:** very high surface-area-to-volume ratio, quantum confinement changes optical and electronic properties, greater strength, different melting point, colour (gold nanoparticles are red).
4. **Applications:** medicine (drug delivery), electronics, catalysts, cosmetics, textiles, water purification, solar cells.
5. **Possible hazards:** toxicity, inhalation, accumulation in organisms, environmental impact.

**Rules.** Size range 1–100 nm.

**Worked example.** Surface-to-volume ratio of a sphere = 3/r: for r = 5 nm is 6 × 10⁸ m⁻¹, versus about 3 m⁻¹ for r = 1 m.

**Common errors.** Saying that nanomaterials are all harmless.

### 11.2 Robotics — components, types, applications

**Definition.** A **robot** is a programmable machine that senses, decides and acts.

**Key facts**
1. Components: controller (brain), sensors, actuators/motors, manipulator/arm, end-effector (gripper), power supply.
2. Types: industrial arms, mobile robots, humanoids, medical robots, drones.
3. Applications: manufacturing, surgery, space and underwater exploration, hazardous work, household cleaning.
4. Robots follow Asimov's laws (fictional guideline).

> ⚠️ Unverified — the exact classification of robot types used in the Samacheer Kalvi text is not confirmed.

**Rules.** Sense, think, act cycle.

**Worked example.** A line-following robot: infrared sensors detect the line and the controller drives the motors.

**Common errors.** Confusing sensors with actuators.

### 11.3 Introduction to nuclear and particle physics frontiers

**Definition.** Frontier work seeks the basic constituents and forces of nature.

**Key facts**
1. Standard Model: 6 quarks, 6 leptons, gauge bosons, Higgs boson.
2. Open problems: dark matter, dark energy, matter–antimatter asymmetry, neutrino mass, unification of forces.
3. Tools: accelerators and detectors.

**Rules.** Four forces, mediated by exchange particles.

**Worked example.** Model answer: dark matter is inferred from the rotation curves of galaxies.

**Common errors.** Saying that the Standard Model includes gravity.

### 11.4 The LHC and detection of the Higgs boson

**Definition.** The **Large Hadron Collider (LHC)** at CERN near Geneva is a 27 km circular proton accelerator; the **Higgs boson** was detected in 2012 by the ATLAS and CMS experiments.

**Key facts**
1. Proton beams collide at about 13 TeV (Run 2).
2. The Higgs field gives mass to particles; Higgs mass about 125 GeV/c².
3. Peter Higgs and François Englert won the 2013 Nobel Prize.
4. Higgs decays quickly, seen through products like two photons.

**Rules.** E = mc² connects collision energy to new-particle mass.

**Worked example.** 125 GeV/c² is about 133 times a proton's mass (0.938 GeV).

**Common errors.** Saying that the Higgs gives mass to photons.

### 11.5 Gravitational waves and LIGO

**Definition.** **Gravitational waves** are ripples in spacetime produced by accelerating masses, predicted by Einstein (1916); detected by **LIGO** in September 2015 (announced 2016) from a merging black-hole pair.

**Key facts**
1. Travel at c; stretch and squeeze space (strain about 10⁻²¹).
2. LIGO uses laser Michelson interferometers with 4 km arms (Hanford and Livingston).
3. Nobel Prize in Physics 2017: Weiss, Barish, Thorne.
4. LIGO-India is a planned detector in India.

> ⚠️ Unverified — the current status and site of LIGO-India are stated only generally; check current sources.

**Rules.** Strain h = ΔL/L.

**Worked example.** h = 10⁻²¹, L = 4 km: ΔL = 4×10⁻¹⁸ m.

**Common errors.** Saying gravitational waves are electromagnetic.

### 11.6 Introduction to superconductivity and its applications

**Definition.** **Superconductivity** is the state in which a material has zero electrical resistance and expels magnetic fields below a critical temperature T_c.

**Key facts**
1. Discovered by Kamerlingh Onnes in 1911 (mercury at about 4.2 K).
2. Meissner effect: perfect diamagnetism, B = 0 inside.
3. Critical field H_c: a strong field destroys superconductivity.
4. High-T_c ceramics (e.g. YBCO, T_c about 90 K) were discovered in 1986–87.
5. BCS theory: electron (Cooper) pairs.
6. Applications: MRI magnets, maglev trains, SQUIDs, power cables, LHC magnets.

**Rules.** R = 0 for T < T_c.

**Worked example.** Mercury at 3 K is superconducting; at 5 K it is a normal conductor.

**Common errors.** Saying that a superconductor is just an ideal conductor (it also shows the Meissner effect).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | properties of charge | QCAI | Q — Quantised; C — Conserved; A — Additive; I — Invariant (does not change with speed) — Why it sticks:* "Q-C-A-I" read as "queue-see-eye": four things charge always obeys. |
| 2 | rules of field lines | SNCN | S — Start on +, Stop on −; N — Never cross; C — Closed loops never (electrostatic); N — Normal to conductor surface — Why it sticks:* "Sinc-n": the four things lines can and cannot do. |
| 3 | fields from Gauss's law | LPS: "Line 2, Plane 2, Shell 4" | Line — λ/(2πε₀r), falls as 1/r; Plane — σ/2ε₀, constant; Shell — q/(4πε₀r²) outside, zero inside — Why it sticks:* line has a "2π", plane has a "2", shell has "4π". |
| 4 | capacitor combinations | "Capacitors are Contrary" | Parallel — simple add (opposite of resistors in parallel); Series — reciprocal add (opposite of resistors in series) — Why it sticks:* capacitors do the opposite of resistors. |
| 5 | resistor colour code | B B ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 — Why it sticks:* a named person with a story whose initials march 0 to 9. |
| 6 | Kirchhoff's two laws | JC–LE | J C — Junction law = Charge conservation; L E — Loop law = Energy conservation — Why it sticks:* the first letters of each pair pair up law and the conserved quantity. |
| 7 | thermoelectric effects | SPT: "Sees heat, Pumps heat, Travels heat" | S — Seebeck: temperature difference gives emf; P — Peltier: current gives heat change at the junction; T — Thomson: heat change along a single conductor — Why it sticks:* the three verbs map to the three locations. |
| 8 | three magnetic elements | DID | D — Declination; I — Inclination (dip); D — Horizontal component (Direct horizontal intensity, B_H) — Why it sticks:* the word DID, used for the three things "that the Earth did". |
| 9 | classes of magnetic materials | "DPF: Dont Pull, Pull-a-bit, Fully pull" | D — Diamagnetic: repelled, χ small negative; P — Paramagnetic: weakly attracted, χ small positive; F — Ferromagnetic: strongly attracted, χ large positive — Why it sticks:* the order D, P, F runs from weakest to strongest attraction. |
| 10 | meter conversion | "A-S-P, V-R-S" | A S P — Ammeter: Shunt, in Parallel (low resistance); V R S — Voltmeter: high Resistance, in Series — Why it sticks:* "ASP" and "VRS" (like a snake and a code) pin each meter to its connection. |
| 11 | phase in L and C circuits | CIVIL | C — Capacitor: I leads V; I — current (I); V — voltage (V); I — current (I); L — Inductor: V leads I (so I lags) — Why it sticks:* "C: I before V; V before I: L" — CIVIL. |
| 12 | transformer energy losses | CHEF | C — Copper loss; H — Hysteresis loss; E — Eddy-current loss; F — Flux leakage — Why it sticks:* a chef "cooks" (heats) the transformer. |
| 13 | Maxwell's four equations | "GGFA" | G — Gauss (electric); G — Gauss (magnetic); F — Faraday; A — Ampère–Maxwell — Why it sticks:* "Two Gs, then F and A" in the order the equations are written. |
| 14 | EM spectrum (long λ to short λ) | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma rays — Why it sticks:* a sentence whose initials are the spectrum in order. |
| 15 | conditions for total internal reflection | DRC | D — Dense to...; R — ...Rare medium; C — angle greater than Critical — Why it sticks:* three letters mean three conditions: Dense→Rare, beyond Critical. |
| 16 | colours of the visible spectrum | VIBGYOR | V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red — Why it sticks:* the standard rainbow word; read violet-to-red = most to least deviated. |
| 17 | magnifying powers | "SMT: 1+D/f, Mo×Me, f0/fe" | S — Simple microscope: 1 + D/f; M — Microscope (compound): m₀ × m_e; T — Telescope: f₀/f_e — Why it sticks:* three instrument initials, three formulas in the same order. |
| 18 | types of electron emission | "TFPS" | T — Thermionic; F — Field; P — Photoelectric; S — Secondary — Why it sticks:* heat, field, photon, strike: the four ways to free an electron. |
| 19 | hydrogen spectral series (n₁ = 1 to 5) | "Large Bears Pick Bright Peaches" (L B P B P) | L — Lyman (1, UV); B — Balmer (2, visible); P — Paschen (3, IR); B — Brackett (4, IR); P — Pfund (5, IR) — Why it sticks:* the initials run in order of n₁ = 1 to 5. |
| 20 | penetrating power of radiations | "Alpha Alone, Beta Bit, Gamma Great" | α — stopped by paper; β — stopped by aluminium sheet; γ — needs thick lead — Why it sticks:* the order A, B, G matches increasing penetration, decreasing ionisation. |
| 21 | parts of a reactor | FMCCS | F — Fuel; M — Moderator; C — Control rods; C — Coolant; S — Shielding — Why it sticks:* "Fuel, Moderate, Control, Cool, Shield" is the order of the process. |
| 22 | four fundamental forces (strongest to weakest) | "Some Elephants Walk Gracefully" | S — Strong; E — Electromagnetic; W — Weak; G — Gravitational — Why it sticks:* the initials give the standard order, strongest first. |
| 23 | dopants | "Five makes N, Three makes P" | N-type — Pentavalent (5 electrons); P-type — Trivalent (3 electrons) — Why it sticks:* "5 = N for negative carriers, 3 = P for positive carriers (holes)". |
| 24 | bias of special diodes | "Zener Reverses, LED Forwards, Photodiode Reverses, Solar None" | Z — Zener: reverse; L — LED: forward; P — Photodiode: reverse; S — Solar cell: no bias — Why it sticks:* the four diodes in the order of the syllabus with bias stated. |
| 25 | gate outputs | "AND is All, OR is Any" | AND — output high only if All inputs high; OR — output high if Any input high; NAND / NOR — the exact opposites — Why it sticks:* All versus Any; add a N for the opposite. |
| 26 | communication chain | "Smart Tigers Chase Rabbits Daily" | S — Source; T — Transmitter; C — Channel; R — Receiver; D — Destination — Why it sticks:* initials give the block order. |
| 27 | three kinds of modulation | "AFP: Amplitude, Frequency, Phase" | A — Amplitude (AM); F — Frequency (FM); P — Phase (PM) — Why it sticks:* "AF-P" lists the carrier property that is varied. |

---

## Sources
- Physics, Standard Twelve, Volume I and II — Tamil Nadu Textbook and Educational Services Corporation (Samacheer Kalvi).
- Parent syllabus: `../TN_Class-12_Science-PCM.md`, section 3.1 Physics.
- Notes style: `NOTES_STYLE_GUIDE.md` of this project.
- Standard constants as used by the Tamil Nadu State Board; values asserted are textbook-level.
