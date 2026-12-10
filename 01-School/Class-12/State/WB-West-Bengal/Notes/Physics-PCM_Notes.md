---
notes_for: school|WB|Class-12|Science-PCM
board: WBCHSE
level: Class 12 (Higher Secondary, Semesters III-IV)
stream: Science-PCM
subject: Physics
textbook: Higher Secondary Physics (Bhattacharya & Ghosh); NCERT Physics Part I & II Class XII
session: 2026-27
mnemonic_count: 21
last_written: 2026-10-21
---

# WBCHSE Class 12 (PCM) — Physics: Complete Study Notes
*Based on the syllabus in `../WB_Class-12_Science-PCM.md` · Textbook: Higher Secondary Physics (Bhattacharya & Ghosh); NCERT Physics Part I & II Class XII*

## How to use these notes
Each unit of the syllabus table is a `##` section and each indicative sub-topic is its own `###`, in syllabus order. Every sub-topic gives definition, key facts, formulas, a worked example and common errors; mnemonics are marked 🧠 and collected in the master list at the end.

> ⚠️ Unverified — the sub-topic lists in the parent syllabus are indicative (not transcribed from the Council's PDFs), so the notes follow standard Class 12 content for each named unit; check against the WBCHSE PDF for exclusions.

---

## Unit 1 — Electrostatics

### 1.1 Electric charge and Coulomb's law

**Definition.** **Electric charge** is the property of matter that makes it experience a force in an electric field. Charge is **quantised** (q = ne, e = 1.6 × 10⁻¹⁹ C), **conserved** and **additive**. **Coulomb's law**: the force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance between them, acting along the line joining them.

**Key facts**
1. Like charges repel, unlike attract. SI unit: coulomb (C).
2. ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²; 1/(4πε₀) = 9 × 10⁹ N m² C⁻².
3. In a medium of dielectric constant K: F = F_vacuum / K.
4. Superposition: net force on a charge is the vector sum of forces due to the others.

**Formulas**
- F = (1/4πε₀) · q₁q₂ / r² (N), r in metres.
- Vector form: F₁₂ = k q₁q₂ r̂₁₂ / r², k = 9 × 10⁹.

**Worked example.** Two charges 2 µC and 3 µC are 30 cm apart in air. F = 9×10⁹ × (2×10⁻⁶)(3×10⁻⁶) / (0.3)² = 9×10⁹ × 6×10⁻¹² / 0.09 = 0.054/0.09 = **0.6 N** (repulsive).

**Common errors.** Using cm instead of m; forgetting that force is a vector in superposition problems; applying Coulomb's law to extended bodies.

### 1.2 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge placed there (test charge → 0). **Field lines** are imaginary curves whose tangent gives the direction of E.

**Key facts**
1. Field lines start on positive charge, end on negative charge; never cross; never form closed loops in electrostatics.
2. Density of lines measures field strength; lines are normal to a conductor surface.
3. Unit: N C⁻¹ = V m⁻¹.

**Formulas**
- E = F/q; point charge: E = kq/r².
- Force on charge q in field E: F = qE.

**Worked example.** Field 2 × 10⁵ N/C acts on an electron. F = eE = 1.6×10⁻¹⁹ × 2×10⁵ = **3.2 × 10⁻¹⁴ N**, opposite to E (negative charge).

**Common errors.** Drawing crossing field lines; forgetting the electron's force is opposite to E.

### 1.3 Electric dipole

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q × 2a, directed from −q to +q.

**Key facts**
1. Unit of p: C m.
2. Torque in uniform field: τ = pE sin θ (vector: τ = p × E); net force is zero.
3. Potential energy U = −pE cos θ.
4. Axial field (on axis, r ≫ a): E = 2kp/r³; equatorial field: E = kp/r³, directed opposite to p.

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N/C at 30°. τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = **1 × 10⁻⁴ N m**.

**Common errors.** Axial and equatorial fields swapped (axial is double); direction of p taken from + to −.

> **🧠 Mnemonic — dipole fields**
> **"Axial is Double"**
> A — Axial field = 2kp/r³ (twice)
> D — Equatorial = kp/r³ (half of axial), opposite to p
> *Why it sticks:* "Axial" and "Add" both start with A: the field adds up along the axis.

### 1.4 Electric flux and Gauss's theorem with applications

**Definition.** **Electric flux** Φ = ∮E·dA is the number of field lines crossing a surface. **Gauss's theorem**: the total flux through a closed surface equals 1/ε₀ times the net charge enclosed.

**Formulas**
- Φ = EA cos θ; Gauss: Φ = q_enc / ε₀.
- Infinite line charge (λ per length): E = λ/(2πε₀r).
- Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance.
- Two parallel plates (opposite): E = σ/ε₀ between them, zero outside.
- Spherical shell (charge q, radius R): E = kq/r² for r ≥ R; E = 0 for r < R.
- Solid non-conducting sphere: inside E = kqr/R³, outside kq/r².

**Worked example.** Flux through a cube enclosing 8.85 nC: Φ = 8.85×10⁻⁹ / 8.85×10⁻¹² = **1000 N m² C⁻¹**.

**Common errors.** Using charge outside the surface (it contributes zero net flux); forgetting the factor 2 difference between sheet (σ/2ε₀) and conductor surface (σ/ε₀).

> **🧠 Mnemonic — Gauss field results**
> **"Line Is One-r, Plane Has Pure Sigma, Sphere Is Squared"**
> Line — E ∝ 1/r
> Plane — E constant (σ/2ε₀)
> Sphere — E ∝ 1/r²
> *Why it sticks:* the more spread-out the charge, the weaker the distance dependence.

### 1.5 Electric potential and equipotential surfaces

**Definition.** **Electric potential** V at a point is the work done per unit positive charge in bringing it from infinity to that point. **Equipotential surface** is a surface on which every point is at the same potential.

**Key facts**
1. Unit: volt (V = J C⁻¹). Scalar quantity.
2. E = −dV/dr; E is perpendicular to equipotential surfaces and points from high to low potential.
3. No work is done moving a charge along an equipotential surface.
4. Point charge: V = kq/r; dipole axial V = kp/r², equatorial V = 0.
5. Potential energy of two charges: U = kq₁q₂/r.

**Worked example.** Potential 0.3 m from a 5 µC charge: V = 9×10⁹ × 5×10⁻⁶ / 0.3 = **1.5 × 10⁵ V**. Work to carry 2 µC from infinity: W = qV = 0.3 J.

**Common errors.** Adding potentials as vectors; sign errors with negative charges (V is negative).

### 1.6 Conductors and dielectrics

**Definition.** A **conductor** has free charges; a **dielectric** (insulator) has bound charges only.

**Key facts**
1. Inside a conductor in electrostatics: E = 0, potential constant, excess charge resides on the surface.
2. Field just outside a conductor: E = σ/ε₀, normal to surface.
3. Electrostatic shielding: cavity inside a conductor is shielded from external fields.
4. Charge density is higher at sharp points (basis of lightning conductors, corona discharge).

**Common errors.** Saying field is zero outside a charged conductor; it is zero only inside.

### 1.7 Polarisation

**Definition.** **Polarisation** of a dielectric is the induced dipole moment per unit volume when placed in an external field.

**Key facts**
1. Polar molecules (H₂O, HCl) have permanent dipoles that align; non-polar molecules (N₂, CH₄) get induced dipoles.
2. Induced surface charges produce a field opposing the applied one, so the net field inside is reduced: E = E₀/K.
3. Dielectric constant K = ε/ε₀ = E₀/E = C/C₀ (K > 1).

**Worked example.** E₀ = 6×10⁴ V/m, K = 3 → E = **2 × 10⁴ V/m**.

**Common errors.** Believing a dielectric completely cancels the field (that is a conductor, K → ∞).

### 1.8 Capacitors in series and parallel

**Definition.** A **capacitor** stores charge; **capacitance** C = Q/V (farad, F). Parallel plate: C = ε₀A/d; with dielectric slab filling the gap C = Kε₀A/d.

**Formulas**
- Series: 1/C = 1/C₁ + 1/C₂ + … (same charge, voltages add).
- Parallel: C = C₁ + C₂ + … (same voltage, charges add).

**Worked example.** 3 µF and 6 µF in series: C = 3×6/(3+6) = **2 µF**; in parallel: **9 µF**.

**Common errors.** Using resistor rules in reverse: capacitors add in parallel, not series.

> **🧠 Mnemonic — capacitors vs resistors**
> **"Capacitors are Contrary"**
> C — Capacitors in Parallel add directly
> R — Resistors in Series add directly
> *Why it sticks:* capacitors behave opposite to resistors.

### 1.9 Energy stored in a capacitor

**Formulas**
- U = ½CV² = ½QV = Q²/2C.
- Energy density u = ½ε₀E².
- Two capacitors joined (charge shared): common V = (C₁V₁ + C₂V₂)/(C₁ + C₂); energy lost as heat = (C₁C₂/2(C₁+C₂))(V₁−V₂)².

**Worked example.** 10 µF at 200 V: U = ½ × 10⁻⁵ × 4×10⁴ = **0.2 J**.

**Common errors.** Forgetting that a battery-connected capacitor keeps V constant while an isolated one keeps Q constant when a dielectric is inserted.

---

## Unit 2 — Current Electricity

### 2.1 Electric current and drift velocity

**Definition.** **Electric current** I = dQ/dt (ampere). **Drift velocity** v_d is the average velocity of free electrons under an electric field.

**Formulas**
- I = nAe v_d (n = electron density, A = cross-section).
- v_d = eEτ/m (τ = relaxation time). Mobility µ = v_d/E.
- Typical v_d ~ 10⁻⁴ m/s.

**Worked example.** Copper wire, A = 1 mm², I = 3 A, n = 8.5×10²⁸ m⁻³: v_d = 3/(8.5×10²⁸ × 10⁻⁶ × 1.6×10⁻¹⁹) = **2.2 × 10⁻⁴ m/s**.

**Common errors.** Believing drift velocity is the speed of the signal; current is a scalar though it has direction.

### 2.2 Ohm's law

**Definition.** **Ohm's law**: at constant temperature, current through a conductor is proportional to the potential difference, V = IR.

**Key facts**
1. R in ohm (Ω); conductance G = 1/R in siemens.
2. Ohmic: straight V–I line (metals). Non-ohmic: diode, thermistor, filament at high T.
3. Heating: H = I²Rt; power P = VI = I²R = V²/R.

**Worked example.** 100 W, 220 V bulb: R = V²/P = 48400/100 = **484 Ω**; I = 0.45 A.

**Common errors.** Applying Ohm's law to non-ohmic devices; confusing resistance with resistivity.

### 2.3 Resistivity and its temperature dependence

**Definition.** **Resistivity** ρ is the resistance of unit length and unit cross-section: R = ρl/A (Ω m). ρ = m/(ne²τ).

**Key facts**
1. Metals: ρ increases with T. R_T = R₀(1 + αΔT).
2. Semiconductors: ρ decreases with T (more carriers); negative α.
3. Alloys (manganin, constantan): high ρ, very low α → standard resistors.
4. Stretching a wire to n times its length: R becomes n²R (volume constant).

**Worked example.** Wire R = 4 Ω stretched to double length → R′ = 4 × 4 = **16 Ω**.

**Common errors.** Saying resistivity depends on shape; it depends on material and temperature only.

### 2.4 Series and parallel combinations

**Formulas**
- Series: R = R₁ + R₂ + …, same current.
- Parallel: 1/R = 1/R₁ + 1/R₂ + …, same voltage.
- Two in parallel: R = R₁R₂/(R₁+R₂).

**Worked example.** 6 Ω and 3 Ω in parallel: R = 18/9 = **2 Ω**; with 4 Ω in series total = **6 Ω**.

**Common errors.** Believing parallel resistance exceeds the smallest resistor; it is always less.

### 2.5 Internal resistance and EMF

**Definition.** **EMF** ε is the work done per unit charge by the source in driving charge round the complete circuit (open-circuit terminal voltage). **Internal resistance** r is the resistance of the cell material.

**Formulas**
- I = ε/(R + r); terminal voltage V = ε − Ir.
- Cells in series: ε = Σε, r = Σr. n identical cells in parallel: ε same, r/n.
- Maximum power transfer when R = r.

**Worked example.** ε = 12 V, r = 1 Ω, R = 5 Ω: I = 2 A; V = 12 − 2 = **10 V**.

**Common errors.** Calling terminal voltage "EMF" when current flows; sign of Ir in charging (V = ε + Ir).

### 2.6 Kirchhoff's rules

**Definition.** **KCL (junction rule)**: algebraic sum of currents at a junction is zero (charge conservation). **KVL (loop rule)**: algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Rules.** Going through a resistor with the current: −IR; against: +IR. Through a cell from − to +: +ε.

**Worked example.** Junction: 3 A and 2 A in, one wire out → I = 5 A. Loop with ε = 10 V, R₁ = 2 Ω, R₂ = 3 Ω: 10 − 2I − 3I = 0 → **I = 2 A**.

**Common errors.** Inconsistent sign conventions within a loop.

### 2.7 Wheatstone bridge

**Definition.** A bridge of four resistances P, Q, R, S used to find an unknown resistance.

**Rule.** Balanced (galvanometer shows no deflection) when P/Q = R/S.

**Worked example.** P = 10, Q = 20, R = 15 → S = RQ/P = **30 Ω**.

**Common errors.** Applying the balance condition when the galvanometer deflects.

### 2.8 Metre bridge

**Definition.** A practical Wheatstone bridge using a 1 m uniform wire; unknown X in one gap, known R in the other.

**Formula.** X = R(100 − l)/l, with l the balance length from the end where R is connected (conventionally the X in the left gap).

**Key facts.** Best accuracy when balance point is near 50 cm; end corrections are removed by interchanging X and R. ρ of wire: ρ = XπD²/4L.

**Worked example.** R = 10 Ω, l = 40 cm → X = 10 × 60/40 = **15 Ω**.

**Common errors.** Using l on the wrong side; keeping the key closed for long (heating).

### 2.9 Potentiometer

**Definition.** A long uniform wire carrying a steady current used to measure potential differences without drawing current from the source.

**Formulas**
- Potential gradient k = V/L (V/m).
- Compare EMFs: ε₁/ε₂ = l₁/l₂.
- Internal resistance: r = R(l₁ − l₂)/l₂.

**Key facts.** More sensitive than a voltmeter (ideal voltmeter at balance); sensitivity increases with longer wire or smaller gradient.

**Worked example.** l₁ = 60 cm, l₂ = 50 cm, R = 10 Ω → r = 10 × 10/50 = **2 Ω**.

**Common errors.** Driver-cell EMF lower than the cell being measured (no balance point).

> **🧠 Mnemonic — Kirchhoff and bridge laws**
> **"Junction Charge, Loop Energy"**
> J — Junction rule conserves Charge
> L — Loop rule conserves Energy
> *Why it sticks:* J-C, L-E: Jolly Cats, Lazy Elephants.

---

## Unit 3 — Magnetic Effect of Current and Magnetism

### 3.1 Biot–Savart law

**Definition.** The magnetic field dB at a point due to a current element Idl is proportional to I, dl and sin θ, and inversely proportional to r².

**Formula.** dB = (µ₀/4π) · I dl sin θ / r²; µ₀ = 4π × 10⁻⁷ T m A⁻¹. Direction by right-hand rule.

**Worked example.** At the centre of a circular loop of radius R: B = µ₀I/2R. For 1 turn, R = 0.1 m, I = 5 A: B = 4π×10⁻⁷ × 5/0.2 = **3.14 × 10⁻⁵ T**.

**Common errors.** Using θ as the angle between dl and B instead of dl and r.

### 3.2 Ampère's circuital law

**Definition.** The line integral of B around any closed loop equals µ₀ times the net current threading the loop: ∮B·dl = µ₀I.

**Key facts.** Useful for symmetric cases (long wire, solenoid, toroid). Maxwell's correction adds the displacement current term.

### 3.3 Field due to a straight conductor, circular loop and solenoid

**Formulas**
- Long straight wire: B = µ₀I/2πr.
- Circular loop, centre: B = µ₀NI/2R; on axis B = µ₀NIR²/2(R²+x²)^{3/2}.
- Solenoid (inside): B = µ₀nI (n = turns per metre); ends: half of this.
- Toroid: B = µ₀NI/2πr.

**Worked example.** Solenoid 1000 turns/m, I = 2 A: B = 4π×10⁻⁷ × 1000 × 2 = **2.5 × 10⁻³ T**.

**Common errors.** Using total turns N instead of turns per length n for the solenoid.

> **🧠 Mnemonic — right-hand rules**
> **"Thumb Current, Fingers Field"**
> T — Thumb along current in straight wire
> F — Fingers curl in the field direction
> *Why it sticks:* thumb = "through" the current, curling fingers = "circling" field. (For a coil, reverse: fingers with the current, thumb gives the field.)

### 3.4 Force on a moving charge and on a current-carrying conductor

**Formulas**
- Lorentz force: F = q(E + v × B); magnetic part F = qvB sin θ.
- Radius of circular path: r = mv/qB; period T = 2πm/qB (independent of speed).
- On a wire: F = BIl sin θ.
- Force between parallel wires: F/l = µ₀I₁I₂/2πd (attractive if currents are parallel). Definition of ampere: 2 × 10⁻⁷ N/m at 1 m for 1 A each.

**Key facts.** Magnetic force does no work (perpendicular to velocity); direction by Fleming's left-hand rule.

**Worked example.** Proton (v = 10⁶ m/s) in B = 0.1 T perpendicular: r = (1.67×10⁻²⁷ × 10⁶)/(1.6×10⁻¹⁹ × 0.1) = **0.104 m**.

**Common errors.** Saying magnetic force changes speed; it changes direction only.

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **"FBI" — Force, B-field, I-current**
> F — Thumb: Force (motion)
> B — First finger: field (North to South)
> I — Second finger: Current
> *Why it sticks:* three letters, three digits; use the LEFT hand for a Motor (L-M), RIGHT for a Generator.

### 3.5 Torque on a current loop

**Formulas.** τ = NIAB sin θ; magnetic moment m = NIA (A m²), τ = m × B; U = −m·B.

**Worked example.** N = 50, I = 2 A, A = 0.02 m², B = 0.5 T, θ = 90°: τ = 50×2×0.02×0.5 = **1 N m**.

**Common errors.** θ measured from the plane rather than from the normal (the formula uses angle between B and the area normal).

### 3.6 Moving-coil galvanometer

**Definition.** A device that detects/measures small currents, using torque on a coil in a radial magnetic field.

**Formulas.** Deflection φ = (NAB/k)I, so current sensitivity = φ/I = NAB/k; voltage sensitivity = NAB/kR.

**Key facts**
1. Radial field keeps torque independent of angle and scale linear.
2. Ammeter: shunt S = I_gG/(I − I_g) in parallel. Voltmeter: series R = V/I_g − G.

**Worked example.** G = 100 Ω, I_g = 1 mA, convert to 1 A ammeter: S = 0.001×100/0.999 ≈ **0.1 Ω**.

**Common errors.** Putting shunt in series; increasing N raises current sensitivity but also resistance, so voltage sensitivity may not rise.

### 3.7 Bar magnet and magnetic dipole

**Key facts**
1. Magnetic moment m = pole strength × length (A m²).
2. Axial field: B = (µ₀/4π)·2m/r³; equatorial: B = (µ₀/4π)·m/r³.
3. Field lines are closed loops; magnetic monopoles do not exist (Gauss's law for magnetism: net flux = 0).
4. Torque: τ = mB sin θ.

**Common errors.** Treating poles as isolated; cutting a magnet gives two smaller magnets.

### 3.8 Earth's magnetism

**Definition.** **Declination** is the angle between geographic and magnetic meridians; **dip (inclination)** δ is the angle the total field makes with the horizontal.

**Formulas.** B_H = B cos δ; B_V = B sin δ; tan δ = B_V/B_H; B = √(B_H² + B_V²).

**Key facts.** Dip is 0° at the magnetic equator and 90° at the poles.

**Worked example.** B_H = 0.3 G, δ = 60°: B_V = 0.3 tan 60° = **0.52 G**.

> **🧠 Mnemonic — elements of Earth's field**
> **"Dip, Declination, Horizontal"**
> D — Declination (angle in horizontal plane)
> I — Inclination/dip (vertical plane)
> H — Horizontal component
> *Why it sticks:* the three elements fix the field direction and magnitude.

### 3.9 Dia-, para- and ferromagnetism

**Key facts**

| Type | χ | µ_r | Example | Behaviour |
|---|---|---|---|---|
| Diamagnetic | small negative | < 1 | Bi, Cu, water | repelled; independent of T |
| Paramagnetic | small positive | slightly > 1 | Al, O₂ | weakly attracted; χ ∝ 1/T (Curie law) |
| Ferromagnetic | large positive | ≫ 1 | Fe, Co, Ni | strongly attracted; domains; Curie temperature |

Hysteresis: soft iron (low retentivity and coercivity) for electromagnets and transformers; steel (high both) for permanent magnets.

**Common errors.** Saying ferromagnets stay ferromagnetic above the Curie temperature (they become paramagnetic).

> **🧠 Mnemonic — three magnetic classes**
> **"Dia Drives away, Para Pulls a Pinch, Ferro Fully Fastens"**
> Dia — repelled (χ < 0)
> Para — weakly attracted
> Ferro — strongly attracted
> *Why it sticks:* the alliteration matches the strength of attraction.

---
## Unit 4 — Electromagnetic Induction and Alternating Current

### 4.1 Faraday's laws

**Definition.** **Magnetic flux** Φ = BA cos θ (weber). **Faraday's laws**: (1) an EMF is induced whenever the flux linked with a circuit changes; (2) its magnitude equals the rate of change of flux linkage.

**Formulas.** ε = −N dΦ/dt; induced charge q = ΔΦ/R (independent of time taken).

**Worked example.** Coil N = 100, flux changes 0.02 Wb → 0.01 Wb in 0.1 s: |ε| = 100 × 0.01/0.1 = **10 V**.

**Common errors.** Believing EMF depends on flux rather than its rate of change.

### 4.2 Lenz's law

**Definition.** The direction of induced EMF/current is such that it opposes the change in flux that produced it.

**Key facts.** A consequence of conservation of energy; it supplies the minus sign in Faraday's law. A magnet's N-pole approaching a coil makes the near face N (repulsion).

**Common errors.** Thinking induced flux always opposes the flux itself; it opposes the change in flux.

### 4.3 Motional EMF

**Formulas.** Rod of length l moving at v perpendicular to B: ε = Blv. Current I = Blv/R; force needed F = B²l²v/R; power P = B²l²v²/R. Rotating rod about one end: ε = ½Bωl².

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T: ε = 0.2×0.5×4 = **0.4 V**.

**Common errors.** Using total velocity rather than the component perpendicular to B.

### 4.4 Self and mutual inductance

**Definition.** **Self-inductance** L: Φ = LI, ε = −L dI/dt (henry). **Mutual inductance** M: Φ₂ = MI₁, ε₂ = −M dI₁/dt.

**Formulas.** Solenoid: L = µ₀n²Al; energy in an inductor U = ½LI²; two coils in series L = L₁ + L₂ ± 2M; M ≤ √(L₁L₂), k = M/√(L₁L₂).

**Worked example.** Solenoid n = 1000/m, A = 10⁻³ m², l = 0.5 m: L = 4π×10⁻⁷ × 10⁶ × 10⁻³ × 0.5 = **6.3 × 10⁻⁴ H**.

**Common errors.** Forgetting that L depends on geometry and core, not on current.

### 4.5 Eddy currents

**Definition.** Circulating currents induced in a bulk conductor by a changing flux.

**Key facts.** Uses: induction furnace, electromagnetic damping, magnetic braking, energy meters. Reduced in transformer cores by lamination.

### 4.6 AC through resistor, inductor and capacitor

**Formulas.** V = V₀ sin ωt; rms value = peak/√2 = 0.707 peak.

| Element | Reactance | Phase of current vs voltage |
|---|---|---|
| R | R | in phase |
| L | X_L = ωL = 2πfL | lags by 90° |
| C | X_C = 1/ωC | leads by 90° |

**Key facts.** X_L increases with f (passes DC, blocks high f); X_C decreases with f (blocks DC). Average power over a cycle in pure L or C is zero.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π×50×0.1 = **31.4 Ω**.

> **🧠 Mnemonic — phase of current**
> **"CIVIL"**
> C-I-V — in a Capacitor, I leads V
> V-I-L — in an inductor (L), V leads I
> *Why it sticks:* the word CIVIL encodes both circuits.

### 4.7 LCR series circuit and resonance

**Formulas.** Impedance Z = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R. Resonance: X_L = X_C, ω₀ = 1/√(LC), f₀ = 1/(2π√LC); then Z = R (minimum), current maximum. Quality factor Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).

**Worked example.** L = 1 H, C = 100 µF: ω₀ = 1/√(10⁻⁴) = **100 rad/s**.

**Common errors.** Using the sum X_L + X_C instead of the difference.

### 4.8 Power factor and wattless current

**Formulas.** P_avg = V_rms I_rms cos φ; cos φ = R/Z. Pure L or C: cos φ = 0, "wattless" current (I sin φ component).

**Worked example.** V = 200 V, I = 2 A, φ = 60°: P = 200×2×0.5 = **200 W**.

### 4.9 Transformer

**Definition.** Device that changes AC voltage using mutual induction.

**Formulas.** V_s/V_p = N_s/N_p = I_p/I_s (ideal); step-up N_s > N_p; efficiency η = P_out/P_in. Losses: copper, iron (eddy, hysteresis), flux leakage, humming.

**Worked example.** 220 V to 11 V with N_p = 1000 → N_s = **50**.

**Common errors.** Using a transformer on DC; step-up raises voltage but lowers current.

### 4.10 AC generator

**Formula.** ε = NBAω sin ωt; peak ε₀ = NBAω.

**Key facts.** Coil rotates in a magnetic field; slip rings and brushes deliver output. India's mains: 50 Hz.

**Worked example.** N = 100, B = 0.1 T, A = 0.05 m², f = 50 Hz: ε₀ = 100×0.1×0.05×314 = **157 V**.

> **🧠 Mnemonic — Fleming's right-hand rule (generator)**
> **"Generator needs the Right"**
> F — Thumb: motion
> B — First finger: field
> I — Middle finger: induced current
> *Why it sticks:* Motor = Left, Generator = Right ("Gen-R").

---

## Unit 5 — Electromagnetic Waves

### 5.1 Displacement current

**Definition.** The **displacement current** I_d = ε₀ dΦ_E/dt is the current-like term due to a changing electric flux, added by Maxwell to Ampère's law.

**Key facts.** Between capacitor plates while charging, I_d = I_conduction; continuity of current is restored: ∮B·dl = µ₀(I + I_d).

### 5.2 Maxwell's equations (qualitative)

| Law | Statement |
|---|---|
| Gauss (electric) | Flux through closed surface = q/ε₀ |
| Gauss (magnetic) | Net magnetic flux through closed surface = 0 |
| Faraday | Changing B produces E |
| Ampère–Maxwell | Currents and changing E produce B |

**Common errors.** Omitting the magnetic Gauss law (no monopoles).

> **🧠 Mnemonic — four Maxwell equations**
> **"Every Man Finds Apples"**
> E — Electric Gauss
> M — Magnetic Gauss
> F — Faraday
> A — Ampère–Maxwell
> *Why it sticks:* initials follow the usual listing order.

### 5.3 Nature and characteristics of electromagnetic waves

**Key facts**
1. E and B oscillate in phase, perpendicular to each other and to the direction of propagation: transverse waves.
2. Speed in vacuum c = 1/√(µ₀ε₀) = 3 × 10⁸ m/s; in a medium v = 1/√(µε).
3. E₀/B₀ = c. Energy shared equally between E and B fields.
4. Require no medium; carry energy and momentum (p = U/c).
5. Intensity I = ½ε₀E₀²c.

**Worked example.** E₀ = 30 V/m → B₀ = 30/3×10⁸ = **10⁻⁷ T**.

**Common errors.** Saying E and B are 90° out of phase (they are in phase).

### 5.4 Electromagnetic spectrum and uses

| Band (low f to high f) | Typical use |
|---|---|
| Radio waves | broadcast, communication |
| Microwaves | radar, ovens, satellite |
| Infrared | remote controls, thermal imaging, heating |
| Visible | vision |
| Ultraviolet | sterilisation, LASIK, detecting forgery |
| X-rays | medical imaging, crystallography |
| Gamma rays | cancer therapy, sterilisation |

> **🧠 Mnemonic — EM spectrum (low to high frequency)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* a story of aliens; reverse the order for wavelength.

---

## Unit 6 — Optics

### 6.1 Reflection at spherical mirrors

**Definition.** For a spherical mirror, f = R/2. Mirror formula: 1/v + 1/u = 1/f; magnification m = −v/u = h′/h (Cartesian sign convention: distances measured from the pole; incident direction positive).

**Key facts.** Concave: f negative; convex: f positive, always virtual, diminished image.

**Worked example.** Concave mirror f = −10 cm, object at u = −15 cm: 1/v = −1/10 + 1/15 = −1/30 → v = **−30 cm**, m = −2 (real, inverted, enlarged).

**Common errors.** Mixing sign conventions; forgetting u is negative.

### 6.2 Refraction and total internal reflection

**Rules.** Snell's law: n₁ sin i = n₂ sin r; n = c/v. Critical angle θ_c: sin θ_c = n₂/n₁ = 1/n (denser to rarer). TIR needs light going from denser to rarer and i > θ_c.

**Uses.** Optical fibres, brilliant cut diamond, mirage, prism reflectors. Apparent depth = real depth/n.

**Worked example.** Glass n = 1.5: sin θ_c = 1/1.5 → θ_c = **41.8°**.

**Common errors.** Claiming TIR when light moves into a denser medium.

### 6.3 Refraction at spherical surfaces

**Formula.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Worked example.** Air to glass (1.5), R = +20 cm, u = −60 cm: 1.5/v = 0.5/20 − 1/60 = 1/120 → v = **180 cm**.

**Common errors.** Not using the radius sign (+ if centre is on the transmission side).

### 6.4 Lens-maker's formula

**Formula.** 1/f = (n − 1)(1/R₁ − 1/R₂) (lens in air); n = n_lens/n_medium otherwise. Thin lens: 1/v − 1/u = 1/f; m = v/u; power P = 1/f (dioptre, f in m).

**Worked example.** Biconvex n = 1.5, R₁ = +20, R₂ = −20: 1/f = 0.5 × 0.1 → f = **20 cm**, P = +5 D.

### 6.5 Thin lenses in combination

**Formulas.** In contact: 1/f = 1/f₁ + 1/f₂, P = P₁ + P₂, m = m₁m₂. Separated by d: 1/f = 1/f₁ + 1/f₂ − d/f₁f₂.

**Worked example.** +4 D and −2 D in contact: P = **+2 D**, f = 50 cm.

### 6.6 Prism and dispersion

**Formulas.** A = r₁ + r₂; δ = i + e − A. At minimum deviation: i = e, n = sin((A + δ_m)/2)/sin(A/2). Small angle: δ = (n − 1)A.

**Key facts.** **Dispersion**: splitting of white light because n depends on wavelength (n_violet > n_red). Dispersive power ω = (n_v − n_r)/(n_y − 1). Rainbow: refraction, TIR and dispersion in raindrops.

**Worked example.** A = 60°, δ_m = 30° → n = sin45°/sin30° = **1.414**.

> **🧠 Mnemonic — colours of dispersion**
> **"VIBGYOR"**
> V — Violet (deviated most)
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red (deviated least)
> *Why it sticks:* standard; violet bends most, red least.

### 6.7 Scattering

**Key facts.** Rayleigh scattering intensity ∝ 1/λ⁴ for particles much smaller than λ. Blue sky (blue scattered most); red sunrise/sunset (blue removed over long path); clouds are white (large droplets scatter all colours).

**Common errors.** Saying the sky is blue because of reflection from the sea.

### 6.8 Microscope and telescope

| Instrument | Magnifying power |
|---|---|
| Simple microscope | M = 1 + D/f (image at D = 25 cm); D/f (at infinity) |
| Compound microscope | M = (v₀/|u₀|)(1 + D/f_e) ≈ (L/f₀)(D/f_e) |
| Astronomical telescope (normal adjustment) | M = f₀/f_e; tube length f₀ + f_e |
| Reflecting telescope | Mirror objective: no chromatic aberration, brighter, wider aperture |

**Key facts.** Objective of microscope: short focal length and aperture; telescope objective: large focal length and aperture.

**Worked example.** f₀ = 100 cm, f_e = 5 cm → M = **20**, length 105 cm.

### 6.9 Huygens' principle

**Definition.** Every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the tangential envelope of the wavelets after time t.

**Key facts.** Wavefront shapes: spherical (point source), plane (far), cylindrical (slit source). Laws of reflection and refraction can be derived; in refraction, frequency is unchanged while speed and wavelength change: n = c/v = λ₀/λ.

### 6.10 Interference and Young's double-slit experiment

**Definition.** **Interference** is the redistribution of energy when coherent waves superpose. **Coherent** sources have a constant phase difference.

**Formulas**
- Path difference Δ = d sin θ ≈ yd/D.
- Bright fringes: Δ = nλ; dark: Δ = (n + ½)λ.
- Fringe width β = λD/d (equal for bright and dark).
- Intensity ratio: I_max/I_min = ((a₁ + a₂)/(a₁ − a₂))².
- Immersed in medium: β′ = β/n.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 600×10⁻⁹ × 1/10⁻³ = **0.6 mm**.

**Common errors.** Using two separate sources (incoherent); not converting nm to m.

> **🧠 Mnemonic — fringe condition**
> **"Whole is Bright, Half is Dark"**
> n·λ — path difference gives constructive (bright)
> (n + ½)λ — destructive (dark)
> *Why it sticks:* whole wavelengths line up; half wavelengths cancel.

### 6.11 Diffraction at a single slit

**Rules.** Minima at a sin θ = nλ (n = ±1, ±2…). Central maximum width = 2λD/a (twice the secondary maxima). Angular half-width = λ/a. Intensity falls rapidly for secondary maxima.

**Key facts.** Diffraction is prominent when slit width ≈ λ. Differences from interference: unequal intensity of fringes, central maximum widest.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: width = 2×500×10⁻⁹×1/(2×10⁻⁴) = **5 mm**.

**Common errors.** Applying the minima condition to bright fringes of double-slit.

### 6.12 Polarisation and Brewster's law

**Definition.** **Polarisation** restricts vibrations of transverse waves to one plane (proof that light is transverse).

**Rules**
- Malus' law: I = I₀ cos²θ; unpolarised light through a polariser gives I₀/2.
- Brewster's law: tan i_p = n; reflected and refracted rays are then perpendicular; reflected light is fully plane-polarised.
- Polaroids: used in sunglasses, 3-D glasses.

**Worked example.** For glass n = 1.73: i_p = tan⁻¹(1.73) = **60°**.

**Common errors.** Saying sound waves can be polarised (they are longitudinal).

---

## Unit 7 — Dual Nature of Radiation and Matter

### 7.1 Photoelectric effect and Einstein's photoelectric equation

**Definition.** The **photoelectric effect** is emission of electrons from a metal surface when light of sufficient frequency falls on it.

**Key facts**
1. Threshold frequency ν₀ exists; below it no emission whatever the intensity.
2. Photocurrent ∝ intensity (for ν > ν₀); K_max independent of intensity, increases linearly with ν.
3. Emission is instantaneous (~10⁻⁹ s).
4. Stopping potential V₀: eV₀ = K_max.

**Formulas.** E = hν; Einstein: hν = φ₀ + K_max; φ₀ = hν₀; h = 6.63×10⁻³⁴ J s. K_max = e V₀ = h(ν − ν₀).

**Worked example.** λ = 300 nm, φ₀ = 2.3 eV: E = 1240/300 = 4.13 eV, K_max = 4.13 − 2.3 = **1.83 eV**, V₀ = 1.83 V.

**Common errors.** Believing brighter light gives faster electrons (it gives more electrons).

### 7.2 Work function

**Definition.** The **work function** φ₀ is the minimum energy needed to release an electron from a metal surface.

**Key facts.** Typical values: Cs ≈ 2.1 eV, Na ≈ 2.3 eV, Zn ≈ 4.3 eV. Cut-off wavelength λ₀ = hc/φ₀ = 1240 eV nm/φ₀. 1 eV = 1.6×10⁻¹⁹ J.

### 7.3 Particle nature of light

**Key facts.** Photon: energy E = hν = hc/λ, momentum p = h/λ, rest mass zero, travels at c. Intensity = number of photons per unit area per second × hν. Explains the photoelectric effect and Compton effect where wave theory fails.

### 7.4 de Broglie hypothesis

**Formula.** λ = h/p = h/mv. For an electron accelerated through V volts: λ = 12.27/√V Å (equivalently √(150/V) Å). For particle of kinetic energy K: λ = h/√(2mK).

**Worked example.** Electron at 100 V: λ = 12.27/10 = **1.227 Å**.

**Common errors.** Applying macroscopic masses (λ is immeasurably small).

### 7.5 Davisson–Germer experiment

**Key facts.** Electrons from a heated filament, accelerated through 54 V, were scattered from a nickel crystal; a peak at 50° was observed, giving λ = 1.65 Å agreeing with de Broglie (λ = 12.27/√54 = 1.67 Å). Confirms wave nature of matter via diffraction.

> **🧠 Mnemonic — photoelectric facts**
> **"Frequency decides Fast, Intensity decides Flow"**
> F — frequency sets K_max (speed)
> I — intensity sets photocurrent (number)
> *Why it sticks:* ν for speed, brightness for count.

---

## Unit 8 — Atoms and Nuclei

### 8.1 Rutherford's model

**Key facts.** Alpha-scattering by gold foil: most pass undeviated; few deflect at large angles; ~1 in 8000 reflected back. Conclusion: tiny dense positive nucleus (~10⁻¹⁵ m) containing nearly all mass, electrons orbit. Distance of closest approach r₀ = 2kZe²/K. Limitation: cannot explain stability or line spectra.

### 8.2 Bohr model and hydrogen spectrum

**Postulates.** Stationary orbits (no radiation); angular momentum L = nh/2π; radiation emitted when electron jumps: hν = E_i − E_f.

**Formulas**
- r_n = 0.529 n²/Z Å; v_n = 2.19×10⁶ Z/n m/s; E_n = −13.6 Z²/n² eV.
- 1/λ = R Z²(1/n_f² − 1/n_i²); R = 1.097×10⁷ m⁻¹.
- Ionisation energy of H: 13.6 eV.

**Series.** Lyman (n_f = 1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4, IR), Pfund (5, IR).

**Worked example.** Longest Balmer λ: 1/λ = R(1/4 − 1/9) = R×5/36 → λ = **656 nm**.

**Common errors.** Applying Bohr's model to multi-electron atoms (only H-like ions).

> **🧠 Mnemonic — hydrogen series in order**
> **"L-B-P-B-P" (Lyman, Balmer, Paschen, Brackett, Pfund)**
> L — Lyman (n=1, UV)
> B — Balmer (n=2, visible)
> P — Paschen (n=3, IR)
> B — Brackett (n=4, IR)
> P — Pfund (n=5, IR)
> *Why it sticks:* the initials L-B-P-B-P are in the same order as the final levels 1-5.

### 8.3 Composition and size of the nucleus

**Key facts.** Nucleus contains protons (Z) and neutrons (N = A − Z). Radius R = R₀A^{1/3}, R₀ = 1.2 fm. Nuclear density ≈ 2.3×10¹⁷ kg/m³, independent of A. 1 u = 931.5 MeV/c² = 1.66×10⁻²⁷ kg. Isotopes (same Z), isobars (same A), isotones (same N).

**Worked example.** R for A = 27 (Al): 1.2 × 3 = **3.6 fm**.

### 8.4 Mass defect and binding energy

**Formulas.** Δm = Zm_p + (A − Z)m_n − m_nucleus; B.E. = Δm × 931.5 MeV; binding energy per nucleon peaks near A ≈ 56 (Fe) at ≈ 8.8 MeV.

**Key facts.** Light nuclei fuse, heavy nuclei fission to move toward the peak; both release energy.

**Worked example.** He-4: Δm = 0.0304 u → B.E. = **28.3 MeV**, 7.07 MeV/nucleon.

**Common errors.** Using atomic mass without accounting for electron masses.

### 8.5 Radioactivity — α, β, γ decay and the decay law

**Rules**
- N = N₀e^{−λt}; activity A = λN; half-life T½ = 0.693/λ; mean life τ = 1/λ = 1.44T½.
- α: ᴬ_Z X → ᴬ⁻⁴_{Z−2}Y + ⁴₂He. β⁻: Z+1 (n → p + e⁻ + ν̄). β⁺: Z−1. γ: no change in A or Z.
- After n half-lives: N = N₀/2ⁿ.

**Key facts.** Ionising power α > β > γ; penetrating power γ > β > α. Unit: becquerel (1 decay/s); 1 Ci = 3.7×10¹⁰ Bq.

**Worked example.** T½ = 10 days, 80 g → after 30 days: 80/2³ = **10 g**.

**Common errors.** Saying all atoms decay after two half-lives.

> **🧠 Mnemonic — penetration and ionisation**
> **"A is a Poor Penetrator, G is a Ghost"**
> α — most ionising, least penetrating (stopped by paper)
> β — intermediate (stopped by aluminium)
> γ — least ionising, most penetrating (needs lead)
> *Why it sticks:* the two orders are exact opposites.

### 8.6 Nuclear fission and fusion

**Key facts**
1. Fission: heavy nucleus splits (U-235 + n → Ba + Kr + 3n + ~200 MeV); chain reaction; controlled in reactors with moderator (heavy water, graphite) and control rods (Cd, B).
2. Fusion: light nuclei combine (4 ¹H → ⁴He + 2e⁺ + energy ~26 MeV); needs ~10⁷ K; powers the Sun.
3. Fusion yields more energy per unit mass than fission.

**Common errors.** Mixing moderator (slows neutrons) with control rod (absorbs neutrons).

---

## Unit 9 — Electronic Devices

### 9.1 Energy bands in conductors, semiconductors and insulators

**Key facts**

| Material | Energy gap E_g | Band picture |
|---|---|---|
| Conductor | ~0 (bands overlap) | valence and conduction overlap |
| Semiconductor | < 3 eV (Si 1.1, Ge 0.7) | small gap |
| Insulator | > 3 eV | large gap |

Resistivity: conductor 10⁻⁸–10⁻⁶ Ω m; semiconductor 10⁻⁵–10⁶; insulator 10¹¹–10¹⁹.

### 9.2 Intrinsic and extrinsic semiconductors

**Key facts**
1. Intrinsic: pure; n_e = n_h = n_i. Conductivity rises with T.
2. n-type: pentavalent donor (P, As, Sb); majority carriers electrons; n_e ≫ n_h.
3. p-type: trivalent acceptor (B, Al, In, Ga); majority holes.
4. Mass action: n_e n_h = n_i².
5. Doped crystals remain electrically neutral.

**Common errors.** Saying n-type is negatively charged.

> **🧠 Mnemonic — doping**
> **"Penta Pushes electrons, Tri Takes them"**
> Penta (P, As, Sb) — n-type, donates electron
> Tri (B, Al, Ga, In) — p-type, creates holes
> *Why it sticks:* P for Penta also for Plenty of electrons.

### 9.3 p-n junction and its characteristics

**Key facts.** At the junction, diffusion creates a depletion layer and a barrier potential (Si ≈ 0.7 V, Ge ≈ 0.3 V). Forward bias: narrow depletion, current flows (mA) after the knee voltage. Reverse bias: wide depletion, tiny leakage (µA) until breakdown.

**Common errors.** Saying a p-n junction conducts both ways equally.

### 9.4 Junction diode as a rectifier

**Key facts**
1. Half-wave: one diode; output frequency = input (50 Hz); efficiency 40.6%.
2. Full-wave: two diodes (centre-tap) or four (bridge); ripple frequency = 2 × input (100 Hz); efficiency 81.2%.
3. Smoothing: capacitor or LC filter.

### 9.5 Special-purpose diodes

| Device | Bias / principle | Use |
|---|---|---|
| Zener | reverse breakdown, constant V_z | voltage regulator |
| LED | forward, recombination emits light (GaAs, GaP) | displays, lighting |
| Photodiode | reverse, light generates carriers | detectors, optical signals |
| Solar cell | no bias, photovoltaic | power generation |

> **🧠 Mnemonic — which bias**
> **"Zener, Photo Reverse; LED Forward"**
> Zener — reverse
> Photodiode — reverse
> LED — forward
> Solar cell — no bias
> *Why it sticks:* only the LED needs the forward push to emit light.

### 9.6 Transistor characteristics, amplifier and switch

**Key facts**
1. Transistor: emitter (heavily doped), base (thin, lightly doped), collector (largest area); npn and pnp. I_E = I_B + I_C.
2. Current gains: α = I_C/I_E (<1); β = I_C/I_B; β = α/(1 − α).
3. Emitter–base forward biased, collector–base reverse biased in the active region.
4. Amplifier (common emitter): voltage gain A_v = β R_L/R_i; output is 180° out of phase with input.
5. Switch: cut-off (OFF) and saturation (ON).

**Worked example.** I_B = 20 µA, β = 100 → I_C = **2 mA**, I_E = 2.02 mA.

### 9.7 Logic gates

| Gate | Boolean | Output 1 when |
|---|---|---|
| OR | Y = A + B | any input 1 |
| AND | Y = A·B | both 1 |
| NOT | Y = Ā | input 0 |
| NAND | Y = (A·B)‾ | not both 1 |
| NOR | Y = (A+B)‾ | both 0 |

NAND and NOR are **universal gates**. XOR: Y = A⊕B (inputs differ).

**Worked example.** NOR from inputs (0,1): OR = 1, NOT → **0**.

**Common errors.** Confusing NAND (not both) with NOR (neither).

> **🧠 Mnemonic — universal gates**
> **"NAND-NOR can do it all"**
> NAND — universal
> NOR — universal
> *Why it sticks:* the two "N" gates build any other gate.

---

## Unit 10 — Communication System

### 10.1 Elements of a communication system

**Key facts.** Block diagram: information source → transmitter (modulator) → channel → receiver (demodulator) → destination. Terms: signal, noise, transducer, attenuation, amplification, repeater, range.

> **🧠 Mnemonic — block order**
> **"Some Teachers Can Really Deliver"**
> S — Source
> T — Transmitter
> C — Channel
> R — Receiver
> D — Destination
> *Why it sticks:* matches the flow left to right.

### 10.2 Bandwidth of signals and transmission medium

**Key facts.** Speech ≈ 3 kHz (300–3100 Hz); music up to 20 kHz; video ≈ 4.2 MHz; TV ≈ 6 MHz. Media: twisted pair, coaxial cable (~1 GHz), optical fibre (~10¹⁴ Hz).

### 10.3 Propagation of electromagnetic waves — ground, sky and space waves

| Wave | Frequency | Mode |
|---|---|---|
| Ground (surface) | up to ~2 MHz | follows Earth's surface; AM broadcasting |
| Sky | 3–30 MHz | reflected by ionosphere; shortwave |
| Space | > 30 MHz (VHF, UHF) | line of sight; TV, FM, satellites |

**Formula.** Range of line-of-sight d = √(2Rh) (R = 6400 km); two antennas: d = √(2Rh_T) + √(2Rh_R). Critical frequency f_c = 9√N_max.

**Worked example.** Antenna height 100 m: d = √(2×6.4×10⁶×100) = **35.8 km**.

**Common errors.** Believing TV signals follow the ground (they need tall antennas or satellites).

### 10.4 Need for modulation

**Reasons.** (1) Practical antenna size l ≈ λ/4 (audio frequencies need impractically long antennas); (2) effective radiated power increases at high frequency; (3) avoids mixing of signals from different sources. Modulation: superimposing the message on a high-frequency carrier.

### 10.5 Amplitude modulation

**Formulas.** c(t) = A_c sin ω_ct; AM wave: A_c(1 + µ sin ω_mt) sin ω_ct. Modulation index µ = A_m/A_c (≤ 1 to avoid distortion). Side-band frequencies ω_c ± ω_m; bandwidth = 2f_m.

**Worked example.** Carrier 1 MHz modulated by 5 kHz: side frequencies **1.005 MHz and 0.995 MHz**; bandwidth = 10 kHz.

**Common errors.** Taking bandwidth = f_m instead of 2f_m.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | dipole fields | "Axial is Double" | A — Axial field = 2kp/r³ (twice) · D — Equatorial = kp/r³ (half of axial), opposite to p |
| 2 | Gauss field results | "Line Is One-r, Plane Has Pure Sigma, Sphere Is Squared" | Line — E ∝ 1/r · Plane — E constant (σ/2ε₀) · Sphere — E ∝ 1/r² |
| 3 | capacitors vs resistors | "Capacitors are Contrary" | C — Capacitors in Parallel add directly · R — Resistors in Series add directly |
| 4 | Kirchhoff and bridge laws | "Junction Charge, Loop Energy" | J — Junction rule conserves Charge · L — Loop rule conserves Energy |
| 5 | right-hand rules | "Thumb Current, Fingers Field" | T — Thumb along current in straight wire · F — Fingers curl in the field direction |
| 6 | Fleming's left-hand rule (motor) | "FBI" — Force, B-field, I-current | F — Thumb: Force (motion) · B — First finger: field (North to South) · I — Second finger: Current |
| 7 | elements of Earth's field | "Dip, Declination, Horizontal" | D — Declination (angle in horizontal plane) · I — Inclination/dip (vertical plane) · H — Horizontal component |
| 8 | three magnetic classes | "Dia Drives away, Para Pulls a Pinch, Ferro Fully Fastens" | Dia — repelled (χ < 0) · Para — weakly attracted · Ferro — strongly attracted |
| 9 | phase of current | "CIVIL" | C-I-V — in a Capacitor, I leads V · V-I-L — in an inductor (L), V leads I |
| 10 | Fleming's right-hand rule (generator) | "Generator needs the Right" | F — Thumb: motion · B — First finger: field · I — Middle finger: induced current |
| 11 | four Maxwell equations | "Every Man Finds Apples" | E — Electric Gauss · M — Magnetic Gauss · F — Faraday · A — Ampère–Maxwell |
| 12 | EM spectrum (low to high frequency) | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio · M — Microwave · I — Infrared · V — Visible · U — Ultraviolet · X — X-rays · G — Gamma rays |
| 13 | colours of dispersion | "VIBGYOR" | V — Violet (deviated most) · I — Indigo · B — Blue · G — Green · Y — Yellow · O — Orange · R — Red (deviated least) |
| 14 | fringe condition | "Whole is Bright, Half is Dark" | n·λ — path difference gives constructive (bright) · (n + ½)λ — destructive (dark) |
| 15 | photoelectric facts | "Frequency decides Fast, Intensity decides Flow" | F — frequency sets K_max (speed) · I — intensity sets photocurrent (number) |
| 16 | hydrogen series in order | "L-B-P-B-P" (Lyman, Balmer, Paschen, Brackett, Pfund) | L — Lyman (n=1, UV) · B — Balmer (n=2, visible) · P — Paschen (n=3, IR) · B — Brackett (n=4, IR) · P — Pfund (n=5, IR) |
| 17 | penetration and ionisation | "A is a Poor Penetrator, G is a Ghost" | α — most ionising, least penetrating (stopped by paper) · β — intermediate (stopped by aluminium) · γ — least ionising, most penetrating (needs lead) |
| 18 | doping | "Penta Pushes electrons, Tri Takes them" | Penta (P, As, Sb) — n-type, donates electron · Tri (B, Al, Ga, In) — p-type, creates holes |
| 19 | which bias | "Zener, Photo Reverse; LED Forward" | Zener — reverse · Photodiode — reverse · LED — forward · Solar cell — no bias |
| 20 | universal gates | "NAND-NOR can do it all" | NAND — universal · NOR — universal |
| 21 | block order | "Some Teachers Can Really Deliver" | S — Source · T — Transmitter · C — Channel · R — Receiver · D — Destination |

---

## Sources
- Higher Secondary Physics (Bhattacharya & Ghosh); NCERT Physics Part I & II Class XII
- NCERT Physics Class XII (companion text; near-identical unit structure)
- Parent syllabus: `01-School/Class-12/State/WB-West-Bengal/WB_Class-12_Science-PCM.md`
