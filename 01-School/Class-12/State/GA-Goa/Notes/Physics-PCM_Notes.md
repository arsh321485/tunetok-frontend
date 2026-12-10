---
notes_for: school|GA|Class-12|Science-PCM
board: GBSHSE (Goa Board)
level: Class 12 (Senior Secondary / Board)
subject: Physics
textbook: Physics Textbook for Class XII, Part I and II (NCERT, print edition 2020, reprint 2024, republished by GBSHSE)
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-16
---

# GBSHSE Class 12 (PCM) — Physics (code 4702): Complete Study Notes
*Based on the syllabus in `../GA_Class-12_Science-PCM.md` §3.1 · Textbook: NCERT Physics XII Parts I and II (2020 edition, GBSHSE reprint)*

## How to use these notes
The syllabus lists fourteen chapters; each is a `##` unit here and its textbook sections are the `###` sub-topics. Topics the Board has **deleted** are not taught in detail; a short note marks them (but see the JEE caution). Mnemonics are marked 🧠 and collected at the end. Constants: e = 1.6×10⁻¹⁹ C, ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻², 1/(4πε₀) = 9×10⁹ N m² C⁻², c = 3×10⁸ m/s, h = 6.63×10⁻³⁴ J s.

---

## Unit 1 — Electric Charges and Fields (Board: 6 marks)

### 1.1 Electric charge and its properties

**Definition.** **Electric charge** is the property of matter that makes it experience a force in an electric field. Charges are of two kinds, positive and negative.

**Key facts**
1. Charge is **additive** (scalar sum), **conserved** (isolated system) and **quantised**: q = ne, n an integer.
2. Like charges repel; unlike charges attract.
3. Charge is invariant: it does not depend on the speed of the carrier.
4. Conductors have free charges; insulators do not.
> (Charging by induction and earthing are deleted by the Board.)

**Worked example.** How many electrons make 1 C? n = q/e = 1/(1.6×10⁻¹⁹) = 6.25×10¹⁸.

**Common errors.** Saying "charge is created" on rubbing; it is only transferred.

### 1.2 Coulomb's law and forces between multiple charges

**Definition.** **Coulomb's law:** the force between two point charges in vacuum is proportional to the product of the charges and inversely proportional to the square of their separation, acting along the line joining them.

**Rules / formulas**
- F = (1/4πε₀)·q₁q₂/r² (newton); in a medium, ε₀ → ε = ε₀K, so F reduces by factor K (dielectric constant).
- Vector form: F₁₂ = (1/4πε₀)·q₁q₂ r̂₂₁/r².
- Superposition: net force on a charge = vector sum of forces due to each other charge.

**Worked example.** Two 2 μC charges are 0.3 m apart. F = 9×10⁹ × (2×10⁻⁶)² / (0.3)² = 9×10⁹ × 4×10⁻¹² / 0.09 = 0.4 N (repulsive).

**Common errors.** Adding forces as scalars; forgetting to square the distance.

### 1.3 Electric field and field lines

**Definition.** The **electric field** E at a point is the force per unit positive test charge: E = F/q₀ (N/C or V/m).

**Key facts**
1. Point charge: E = (1/4πε₀)·q/r²; radially outward for +q.
2. **Field lines**: start on +, end on −; never cross; tangent gives direction of E; closer lines = stronger field; never closed loops in electrostatics; they are normal to a conductor surface.

**Worked example.** E at 0.5 m from 5 nC: 9×10⁹×5×10⁻⁹/0.25 = 180 N/C.

**Common errors.** Drawing crossing field lines.

> **🧠 Mnemonic — properties of electric field lines**
> **"SEND NO CROSS"**
> S — Start on positive
> E — End on negative
> N — Never closed loops
> D — Density shows strength
> N — Never intersect
> O — Orthogonal to conductor surface
> *Why it sticks:* a sign telling lines where to begin, end and not to cross.

### 1.4 Electric dipole

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q × 2a, directed from −q to +q (C m).

**Rules / formulas**
- Axial point (distance r ≫ a): E = (1/4πε₀)·2p/r³, along p.
- Equatorial point: E = (1/4πε₀)·p/r³, opposite to p. (Axial field is twice the equatorial.)
- In uniform E: net force = 0; torque τ = p × E, magnitude pE sinθ; potential energy U = −p·E.

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N/C at 30°: τ = pE sinθ = 4×10⁻⁹×5×10⁴×0.5 = 1×10⁻⁴ N m.

**Common errors.** Saying a dipole feels a net force in a uniform field; it feels only a torque.

### 1.5 Continuous charge distributions

**Definition.** Charge spread over a line, surface or volume is described by density: linear λ (C/m), surface σ (C/m²), volume ρ (C/m³).

**Rules.** dq = λ dl, σ dS or ρ dV; field = integral of the point-charge field of dq.

**Worked example.** A ring has total charge Q, radius R. On the axis at distance x: E = (1/4πε₀)·Qx/(x²+R²)^{3/2}; zero at the centre.

### 1.6 Gauss's law and its applications

**Definition.** **Electric flux** Φ = ∮E·dS (N m²/C). **Gauss's law:** total flux through a closed surface = q_enclosed/ε₀.

**Key facts / results**
1. Infinite line charge: E = λ/(2πε₀r).
2. Infinite plane sheet: E = σ/(2ε₀) (independent of distance); charged conducting plate: σ/ε₀ near surface.
3. Thin spherical shell: E = 0 inside; E = (1/4πε₀)Q/r² for r ≥ R.

**Worked example.** A sphere encloses 8.85 nC: Φ = 8.85×10⁻⁹/8.85×10⁻¹² = 1000 N m²/C.

**Common errors.** Using Gauss's law with a surface that is not symmetric; thinking flux depends on charges outside.

> **🧠 Mnemonic — Gauss's law symmetries**
> **"Line, Plane, Shell: Lambda-2-pi, Sigma-2, Q-over-r-square"**
> Line — E = λ/2πε₀r
> Plane — E = σ/2ε₀
> Shell — E = kQ/r² outside, 0 inside
> *Why it sticks:* three shapes, three formulas, one chant.

---

## Unit 2 — Electrostatic Potential and Capacitance (Board: 6 marks)

### 2.1 Electrostatic potential and potential difference

**Definition.** **Potential** at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q (volt = J/C). Potential difference V_B − V_A = work per unit charge from A to B.

**Rules.** Point charge V = (1/4πε₀)·q/r. Relation: E = −dV/dr. 1 eV = 1.6×10⁻¹⁹ J.

**Worked example.** Potential 0.1 m from 2 nC: 9×10⁹×2×10⁻⁹/0.1 = 180 V.

**Common errors.** Treating potential as a vector (it is scalar and signs matter).

### 2.2 Potential due to a dipole and a system of charges

**Key facts.** Dipole: V(axial) = (1/4πε₀)p/r²; V(equatorial) = 0. A system: V = algebraic sum of the individual potentials. (The Board has deleted the derivations; results are retained.)

**Worked example.** +q and −q at distance 2a: at the midpoint V = 0 although E ≠ 0.

### 2.3 Equipotential surfaces

**Definition.** An **equipotential surface** has the same potential everywhere. E is perpendicular to it and points from higher to lower potential. No work is done moving a charge along it. For a point charge they are concentric spheres; for uniform E, parallel planes.

### 2.4 Potential energy of charges and of a dipole in an external field

**Rules.** Two charges: U = (1/4πε₀)q₁q₂/r. Charge in field: U = qV. Dipole: U = −pE cosθ (stable at θ = 0, unstable at 180°).

**Worked example.** Work to turn a dipole from 0° to 90° in E: W = pE(cos0 − cos90) = pE.

### 2.5 Conductors, dielectrics and polarisation

**Key facts.**
1. In electrostatics, E = 0 inside a conductor; charge resides on the surface; the surface is equipotential; E just outside = σ/ε₀ (normal).
2. **Dielectrics** have no free charges; in a field they get **polarised**, reducing the net field: E = E₀/K.
3. Electrostatic shielding: the cavity inside a conductor is free of field.

**Common errors.** Saying E is zero everywhere near a conductor; it is zero only inside.

### 2.6 Capacitors and capacitance

**Definition.** **Capacitance** C = Q/V (farad). Parallel plate: C₀ = ε₀A/d; with dielectric slab filling the gap C = Kε₀A/d.

**Rules.** Series: 1/C = 1/C₁ + 1/C₂ + …; parallel: C = C₁ + C₂ + …. Energy stored U = ½CV² = Q²/2C = ½QV. Energy density u = ½ε₀E².

**Worked example.** 3 μF and 6 μF in series: C = (3×6)/(3+6) = 2 μF; at 90 V charge = 180 μC; U = ½×2×10⁻⁶×8100 = 8.1×10⁻³ J.

**Common errors.** Mixing up series/parallel formulas with those for resistors (they are reversed).

> **🧠 Mnemonic — capacitors vs resistors**
> **"Capacitors are Contrary"**
> Series capacitors — add reciprocals? No: reciprocal sum (like parallel resistors)
> Parallel capacitors — plain sum (like series resistors)
> *Why it sticks:* capacitors behave contrary to resistors.

---

## Unit 3 — Current Electricity (Board: 7 marks)

### 3.1 Electric current and drift velocity

**Definition.** **Current** I = dq/dt (ampere). **Drift velocity** v_d is the average velocity of free electrons under a field: v_d = eEτ/m (τ = relaxation time). I = nAev_d.

**Worked example.** Copper wire, A = 1 mm², n = 8.5×10²⁸ m⁻³, I = 1 A: v_d = 1/(8.5×10²⁸×10⁻⁶×1.6×10⁻¹⁹) = 7.4×10⁻⁵ m/s.

**Common errors.** Believing electrons travel at light speed; the signal does, the drift is tiny.

### 3.2 Ohm's law, resistance and resistivity

**Definition.** **Ohm's law:** V = IR for ohmic conductors (R constant at fixed temperature). **Resistivity** ρ = m/(ne²τ); R = ρl/A. Conductivity σ = 1/ρ.

**Key facts.** Current density J = σE. Resistivity of metals rises with temperature; of semiconductors it falls.

**Worked example.** Wire doubled in length by drawing (volume fixed): R becomes 4R.

### 3.3 Temperature dependence, series and parallel combinations

**Rules.** R_T = R₀[1 + α(T − T₀)]. Series: R = ΣR; parallel: 1/R = Σ1/R_i. (Derivations deleted; results retained.)

**Worked example.** 6 Ω ∥ 3 Ω = 18/9 = 2 Ω.

### 3.4 Cells, EMF and internal resistance

**Definition.** **EMF** ε is the potential difference across a cell in an open circuit. Terminal voltage V = ε − Ir. Series cells: ε_eq = Σε, r_eq = Σr. Parallel: 1/r_eq = Σ1/r.

**Worked example.** ε = 2 V, r = 0.5 Ω, R = 3.5 Ω: I = 2/4 = 0.5 A; V = 2 − 0.25 = 1.75 V.

### 3.5 Kirchhoff's rules and Wheatstone bridge

**Definition.** **Junction rule:** ΣI_in = ΣI_out (charge conservation). **Loop rule:** Σ(potential changes) = 0 (energy conservation). **Wheatstone bridge** balances when P/Q = R/S.

**Worked example.** At balance the galvanometer branch carries no current and may be removed.

**Common errors.** Wrong signs crossing cells/resistors against current direction.
> (Meter bridge and potentiometer theory are deleted by the Board; the metre bridge is still examined in the practical.)

### 3.6 Electrical power and heating

**Rules.** P = VI = I²R = V²/R; heat H = I²Rt (Joule). 1 kWh = 3.6×10⁶ J.

**Worked example.** 100 W bulb for 10 h = 1 kWh.

> **🧠 Mnemonic — Ohm's-law triangle and power forms**
> **"VIR on top, PIV"**
> V = IR
> P = VI = I²R = V²/R
> *Why it sticks:* the triangle with V on top of I and R.

---

## Unit 4 — Moving Charges and Magnetism (Board: 6 marks)

### 4.1 Magnetic force and the Lorentz force

**Definition.** A charge q moving with velocity v in fields E and B experiences the **Lorentz force** F = q(E + v × B). Magnetic part: F = qvB sinθ; it is perpendicular to v, so it does no work and changes direction, not speed.

**Key facts.** Direction by Fleming's left-hand rule/right-hand rule for the cross product. Unit of B: tesla (1 T = 1 N A⁻¹ m⁻¹ = 10⁴ gauss).

**Motion in a uniform B (v ⊥ B):** circle of radius r = mv/(qB), period T = 2πm/(qB) (independent of speed). If v has a component along B: helical path, pitch = v∥T.

**Worked example.** Proton (1.6×10⁻¹⁹ C, 1.67×10⁻²⁷ kg) at 10⁶ m/s in 0.1 T: r = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹×0.1) = 0.104 m.

**Common errors.** Saying the magnetic force increases kinetic energy. (Velocity selector and cyclotron are deleted by the Board.)

### 4.2 Biot–Savart law and the field of a circular loop

**Definition.** **Biot–Savart law:** dB = (μ₀/4π)·I dl sinθ/r², μ₀ = 4π×10⁻⁷ T m A⁻¹.

**Rules.** Circular loop (N turns, radius R): at centre B = μ₀NI/(2R); on axis B = μ₀NIR²/[2(R²+x²)^{3/2}].

**Worked example.** N = 100, I = 2 A, R = 0.1 m: B = 4π×10⁻⁷×100×2/0.2 = 1.26×10⁻³ T.

### 4.3 Ampere's circuital law and the solenoid

**Definition.** ∮B·dl = μ₀I_enclosed.

**Results.** Long straight wire: B = μ₀I/(2πr). Solenoid (inside, long): B = μ₀nI (n turns per metre); outside ≈ 0. (Toroid is deleted.)

**Worked example.** n = 500 turns/m, I = 4 A: B = 4π×10⁻⁷×500×4 = 2.5×10⁻³ T.

### 4.4 Force between two parallel currents; the ampere

**Rule.** Force per unit length between parallel wires: f = μ₀I₁I₂/(2πd); attractive for currents in the same direction. **1 ampere** is that steady current which, in two infinitely long parallel wires 1 m apart in vacuum, produces 2×10⁻⁷ N per metre.

**Common errors.** Reversing attraction/repulsion (parallel currents attract; parallel charges repel).

### 4.5 Torque on a current loop and the moving-coil galvanometer

**Rules.** Force on a conductor F = I l × B. Loop torque τ = NIAB sinθ = m × B, magnetic moment m = NIA. 

**Moving-coil galvanometer:** NIAB = kφ, so I = (k/NAB)φ; current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/(kR). Conversion: ammeter by a shunt S = I_gG/(I − I_g) in parallel; voltmeter by a series R = V/I_g − G.

**Worked example.** G = 50 Ω, I_g = 5 mA; to read 1 A: S = 0.005×50/0.995 = 0.251 Ω.

> **🧠 Mnemonic — Fleming's left-hand rule (motor rule)**
> **"FBI": Thumb-First, Index-B, Middle-I**
> F — Force (thumb)
> B — Field (forefinger)
> I — Current (middle finger)
> *Why it sticks:* the FBI agent points a finger at you in a motor-rule stance.

---

## Unit 5 — Magnetism and Matter (Board: 3 marks)

### 5.1 The bar magnet and magnetic field lines

**Definition.** A bar magnet is a dipole with magnetic moment m. Field lines are closed loops, emerge from north and enter south outside the magnet and run S to N inside. Gauss's law for magnetism: ∮B·dS = 0 (no monopoles).

### 5.2 Magnetic dipole in a field; field of a bar magnet

**Rules.** Torque τ = mB sinθ; U = −m·B. Axial field B = (μ₀/4π)·2m/r³; equatorial B = (μ₀/4π)·m/r³. A solenoid acts as a bar magnet with m = NIA.

**Worked example.** m = 2 A m² at 0.5 m on the axis: B = 10⁻⁷×2×2/0.125 = 3.2×10⁻⁶ T.

### 5.3 Magnetisation, susceptibility and permeability

**Definitions.** Magnetisation M = m_net/V; H = B/μ₀ − M; χ = M/H; μ_r = 1 + χ; B = μ₀(H + M) = μ₀μ_rH.

### 5.4 Para-, dia- and ferromagnetic materials

| Class | χ | μ_r | Behaviour |
|---|---|---|---|
| Diamagnetic | small, negative | slightly < 1 | repelled; χ independent of T |
| Paramagnetic | small, positive | slightly > 1 | weakly attracted |
| Ferromagnetic | large, positive | ≫ 1 | strongly attracted; domains |

(Curie's law, Curie temperature, hysteresis, permanent magnets and electromagnets, and Earth's magnetism are deleted by the Board.)

**Common errors.** Calling iron paramagnetic; it is ferromagnetic.

> **🧠 Mnemonic — magnetic classes**
> **"Dia Drives away, Para Pulls a Pinch, Ferro Fetches Fast"**
> Dia — repelled, χ < 0
> Para — weakly attracted
> Ferro — strongly attracted
> *Why it sticks:* the first letter matches the strength of the pull.

---

## Unit 6 — Electromagnetic Induction (Board: 4 marks)

### 6.1 Faraday's and Lenz's laws

**Definition.** **Magnetic flux** Φ = B·A = BA cosθ (weber). **Faraday's law:** induced emf ε = −N dΦ/dt. **Lenz's law:** the induced current opposes the change causing it (conservation of energy).

**Worked example.** Flux through a 100-turn coil falls from 0.05 Wb to 0 in 0.1 s: ε = 100×0.05/0.1 = 50 V.

**Common errors.** Ignoring the negative sign and not applying Lenz's direction.

### 6.2 Motional emf

**Rule.** A rod of length l moving at v ⊥ B: ε = Blv. Current I = Blv/R; force needed F = B²l²v/R. (Energy considerations and eddy currents are deleted.)

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T: ε = 0.4 V.

### 6.3 Self-inductance and mutual inductance

**Definitions.** Self: Φ = LI, ε = −L dI/dt (henry); solenoid L = μ₀n²Al; energy ½LI². Mutual: Φ₂ = MI₁, ε₂ = −M dI₁/dt. (Derivations deleted; the solenoid result is retained as a formula.)

**Worked example.** L = 2 H, I changes 5 A to 1 A in 0.2 s: |ε| = 2×4/0.2 = 40 V.

### 6.4 AC generator

**Rule.** Coil rotating in B: ε = NBAω sinωt, peak ε₀ = NBAω.

> **🧠 Mnemonic — Lenz's law**
> **"Nature Hates Change"**
> Nature — induced effect
> Hates — opposes
> Change — the change in flux
> *Why it sticks:* induction always resists whatever is changing.

---

## Unit 7 — Alternating Current (Board: 5 marks)

### 7.1 AC voltage applied to a resistor

**Rules.** v = v_m sinωt; i = v/R in phase. RMS values: I_rms = I_m/√2 ≈ 0.707 I_m; V_rms = V_m/√2. Mean power P = I_rms²R. Mains 220 V rms has V_m = 311 V.

### 7.2 AC applied to a capacitor and an inductor

**Rules.** Inductor: X_L = ωL, current lags voltage by π/2. Capacitor: X_C = 1/ωC, current leads by π/2. No average power consumed in either.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π×50×0.1 = 31.4 Ω.

> **🧠 Mnemonic — phase in L and C**
> **CIVIL**
> CIV — in a Capacitor, I comes before V (current leads)
> VIL — in an inductor, V comes before I (current lags)
> *Why it sticks:* the word is read as two halves, CIV and VIL.

### 7.3 Series LCR circuit and impedance

**Rules.** Z = √[R² + (X_L − X_C)²]; tan φ = (X_L − X_C)/R; I_m = V_m/Z. (Analytical solution deleted; the phasor result is used.)

**Worked example.** R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω: Z = √(9+16) = 5 Ω.

### 7.4 Resonance and quality factor

**Rules.** Resonance at ω₀ = 1/√(LC); Z = R (minimum), current maximum, φ = 0. Q = ω₀L/R = 1/(ω₀CR). (Sharpness of resonance deleted; the Q result is retained.)

### 7.5 Power in an AC circuit and power factor

**Rule.** P = V_rms I_rms cosφ; cosφ = R/Z is the **power factor**. Wattless current when φ = 90°.

**Worked example.** R = 3, Z = 5, V_rms = 100 V: I = 20 A; P = 100×20×0.6 = 1200 W.

### 7.6 Transformer

**Rules.** V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up N_s > N_p. Losses: copper, iron (eddy), flux leakage, hysteresis. Efficiency = P_out/P_in. (LC oscillations deleted.)

**Worked example.** 220 V to 11 V with 1000 primary turns: N_s = 50.

---

## Unit 8 — Electromagnetic Waves (Board: 3 marks)

### 8.1 Displacement current and Maxwell's equations

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt, which flows across a capacitor gap. Ampere–Maxwell law: ∮B·dl = μ₀(I_c + I_d). Maxwell's four equations unify electricity, magnetism and optics. (The derivation is deleted; only the statement is required.)

### 8.2 Nature and properties of electromagnetic waves

**Key facts.** Transverse waves; E ⊥ B ⊥ direction of travel; E₀/B₀ = c; c = 1/√(μ₀ε₀) = 3×10⁸ m/s in vacuum; carry energy and momentum; no medium needed.

**Worked example.** E₀ = 60 V/m: B₀ = 60/3×10⁸ = 2×10⁻⁷ T.

### 8.3 The electromagnetic spectrum

| Wave | Typical use |
|---|---|
| Radio | communication |
| Microwave | radar, ovens |
| Infrared | heat, remote controls |
| Visible | vision |
| Ultraviolet | sterilisation, LASIK |
| X-ray | medical imaging |
| Gamma | cancer therapy |

> **🧠 Mnemonic — EM spectrum, low to high frequency**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma
> *Why it sticks:* a story of angry Martians with weapons.

---

## Unit 9 — Ray Optics and Optical Instruments (Board: 8 marks)

### 9.1 Reflection of light by spherical mirrors

**Rules.** Mirror formula 1/v + 1/u = 1/f, f = R/2 (Cartesian sign convention: distances measured from the pole, positive in the direction of incident light). Magnification m = −v/u = h′/h.

**Worked example.** Concave mirror f = −10 cm, object at u = −15 cm: 1/v = 1/f − 1/u = −1/10 + 1/15 = −1/30, v = −30 cm (real, inverted), m = −2.

**Common errors.** Ignoring signs; concave mirror f is negative in this convention.

### 9.2 Refraction and total internal reflection

**Definition.** **Snell's law:** n₁ sin i = n₂ sin r; n = c/v. **Total internal reflection** occurs when light goes from denser to rarer medium with i > critical angle θ_c, sin θ_c = n_rarer/n_denser.

**Key facts.** Applications: optical fibres, prisms, diamond brilliance. Apparent depth = real depth/n.

**Worked example.** Glass n = 1.5: sin θ_c = 1/1.5, θ_c = 41.8°.

### 9.3 Refraction at a spherical surface; lenses and the lens maker's formula

**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R. Thin lens: 1/v − 1/u = 1/f; lens maker's formula 1/f = (n − 1)(1/R₁ − 1/R₂). Power P = 1/f (metres), unit dioptre. Combination in contact: P = P₁ + P₂; 1/f = 1/f₁ + 1/f₂.

**Worked example.** Biconvex n = 1.5, R₁ = 20 cm, R₂ = −20 cm: 1/f = 0.5×(2/20), f = 20 cm.

### 9.4 Refraction through a prism and dispersion

**Rules.** A = r₁ + r₂; δ = i + e − A; at minimum deviation i = e, n = sin[(A + δ_m)/2]/sin(A/2). Dispersion: separation of white light into colours because n varies with wavelength (n_violet > n_red). (Rainbow, mirage, scattering deleted.)

**Worked example.** A = 60°, δ_m = 30°: n = sin45°/sin30° = 1.414.

> **🧠 Mnemonic — dispersion colours**
> **VIBGYOR**
> V — Violet (bends most)
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red (bends least)
> *Why it sticks:* the standard rainbow word.

### 9.5 Optical instruments

**Rules.** Simple microscope m = 1 + D/f (image at D = 25 cm), D/f at infinity. Compound microscope m ≈ (L/f_o)(D/f_e) (final image at D: ×(1 + D/f_e)). Astronomical telescope (normal adjustment): m = f_o/f_e, tube length f_o + f_e. (Derivations deleted.)

**Worked example.** Telescope f_o = 100 cm, f_e = 5 cm: m = 20, L = 105 cm.

**Common errors.** Using f_o = f_e for a telescope; the objective has the larger focal length, the compound microscope's objective the smaller.

> **🧠 Mnemonic — sign convention**
> **"Left is Light, Right is Right"**
> Light travels left to right: that direction is positive
> Measure from the pole/optical centre
> Up is positive, down is negative
> *Why it sticks:* incident-light direction is always +.

---

## Unit 10 — Wave Optics (Board: 5 marks)

### 10.1 Huygens' principle and wavefront reflection/refraction

**Definition.** **Huygens' principle:** every point on a wavefront is a source of secondary wavelets; their envelope in the forward direction is the new wavefront. It yields the laws of reflection and refraction; speed v = c/n, and the frequency is unchanged on refraction.

### 10.2 Coherent sources and interference

**Key facts.** **Coherent sources** have a constant phase difference. Constructive: path difference = nλ; destructive: (n + ½)λ. I = I₁ + I₂ + 2√(I₁I₂) cosφ; I_max/I_min = (√I₁ + √I₂)²/(√I₁ − √I₂)².

### 10.3 Young's double-slit experiment

**Rule.** Fringe width β = λD/d; bright fringes at y_n = nλD/d. (Derivation deleted; the final expressions retained.)

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10⁻⁷×1/10⁻³ = 0.6 mm.

**Common errors.** Using fringe positions instead of width; mixing d and D.

### 10.4 Diffraction at a single slit

**Rule.** Central maximum width = 2λD/a; minima at a sinθ = nλ; central maximum is twice as wide as the others and brighter. (Derivation deleted.)

### 10.5 Polarisation

**Rules.** Light is transverse, so can be polarised. **Malus's law:** I = I₀cos²θ. **Brewster's law:** tan i_B = n. Polaroids are used in sunglasses.

**Worked example.** I₀ = 8 W/m², θ = 60°: I = 8×0.25 = 2 W/m². (Doppler effect, resolving power and polarisation by scattering/reflection details are deleted.)

> **🧠 Mnemonic — interference conditions**
> **"Whole is bright, Half is dark"**
> Path difference = whole number of λ (nλ) — bright
> Path difference = half-odd number ((n+½)λ) — dark
> *Why it sticks:* whole waves add, half-waves cancel.

---

## Unit 11 — Dual Nature of Matter and Radiation (Board: 4 marks)

### 11.1 Electron emission and photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficient frequency falls on it. **Work function** φ₀ is the minimum energy to eject an electron; eV₀ (stopping potential) measures maximum kinetic energy.

**Key facts.** Observations: (i) a threshold frequency ν₀ exists; (ii) K_max independent of intensity, depends on frequency; (iii) photocurrent ∝ intensity; (iv) no time lag (~10⁻⁹ s). These contradict the wave theory.

### 11.2 Einstein's photoelectric equation and photons

**Rule.** E = hν; K_max = hν − φ₀ = eV₀; φ₀ = hν₀. A graph of V₀ against ν is a straight line of slope h/e.

**Worked example.** φ₀ = 2.0 eV, λ = 4000 Å: E = 12400/4000 = 3.1 eV; K_max = 1.1 eV; V₀ = 1.1 V.

**Common errors.** Believing greater intensity increases K_max. Constant: hc = 12400 eV·Å.

### 11.3 de Broglie hypothesis and wave nature of matter

**Rule.** λ = h/p = h/mv; for an electron accelerated through V volts: λ = 12.27/√V Å. (Derivation, Heisenberg uncertainty principle and Davisson–Germer experiment are deleted by the Board.)

**Worked example.** Electron at 150 V: λ = 12.27/√150 = 1.0 Å.

> **🧠 Mnemonic — photoelectric facts**
> **"Frequency Frees, Intensity Increases"**
> Frequency decides whether electrons come out and their energy
> Intensity decides how many come out (current)
> *Why it sticks:* two I's and F's separate the two effects.

---

## Unit 12 — Atoms (Board: 3 marks)

### 12.1 Alpha-particle scattering and Rutherford's model

**Key facts.** Geiger–Marsden experiment: most α-particles pass straight, few deflect strongly, one in ~8000 backscatters. Conclusion: a tiny, dense, positive nucleus (~10⁻¹⁵ m) with electrons around it. Impact parameter b = 0 gives the closest approach r₀ = 2Ze²/(4πε₀K).

**Limitations.** Cannot explain stability of the atom (accelerating electrons should radiate) or line spectra.

### 12.2 Bohr model of the hydrogen atom

**Postulates.** (1) Electrons orbit in stable orbits without radiating. (2) Angular momentum mvr = nh/2π. (3) A photon emitted/absorbed on transition: hν = E_i − E_f.

**Results.** r_n = n²a₀, a₀ = 0.529 Å; E_n = −13.6/n² eV; v_n = c α/n ≈ 2.19×10⁶/n m/s. (Derivation of radius deleted; expression retained.)

**Worked example.** Energy to ionise from n = 2: 13.6/4 = 3.4 eV.

### 12.3 Energy levels and line spectra of hydrogen

**Rule.** 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹. Series: Lyman (to n = 1, UV), Balmer (n = 2, visible), Paschen (n = 3, IR). (Spectral-series detail deleted; line spectra taught qualitatively.)

**Worked example.** Longest Balmer line: 1/λ = R(1/4 − 1/9) = 1.097×10⁷×5/36, λ = 656 nm.

> **🧠 Mnemonic — hydrogen series**
> **"L-B-P-B-P: Lyman, Balmer, Paschen, Brackett, Pfund"**
> L — Lyman, n = 1 (UV)
> B — Balmer, n = 2 (visible)
> P — Paschen, n = 3 (IR)
> B — Brackett, n = 4
> P — Pfund, n = 5
> *Why it sticks:* the order follows the alphabet-of-names; the lowest-level number runs 1 to 5.

---

## Unit 13 — Nuclei (Board: 3 marks)

### 13.1 Composition and size of the nucleus

**Definitions.** A nucleus has Z protons and N neutrons; mass number A = Z + N. Isotopes: same Z; isobars: same A; isotones: same N. Radius R = R₀A^{1/3}, R₀ = 1.2 fm, so density is constant (~2.3×10¹⁷ kg m⁻³). Atomic mass unit 1 u = 931.5 MeV/c² = 1.66×10⁻²⁷ kg.

### 13.2 Mass–energy and nuclear binding energy

**Rules.** E = mc². Mass defect Δm = [Zm_p + (A − Z)m_n] − M. **Binding energy** B.E. = Δm × 931.5 MeV. B.E. per nucleon peaks near ~8.75 MeV at A ≈ 56 (iron).

**Worked example.** ⁴He: Δm = 0.0304 u → B.E. = 28.3 MeV, 7.07 MeV per nucleon.

### 13.3 Nuclear force

**Key facts.** Strongest force, short range (~fm), charge independent, saturates, spin dependent, and is non-central.

### 13.4 Nuclear fission and fusion

**Definitions.** **Fission:** heavy nucleus (e.g. ²³⁵U) splits into two medium ones releasing ~200 MeV and neutrons (chain reaction). **Fusion:** light nuclei combine (e.g. 4 ¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV), requiring ~10⁷ K; powers the Sun. Both increase B.E. per nucleon. (Radioactive decay law, α, β, γ decays and the nuclear reactor are deleted by the Board.)

> ⚠️ Unverified — the Board deletion removes radioactivity from the Goa course, but it remains in JEE Main; candidates should study it separately from NCERT 13.5–13.6.

> **🧠 Mnemonic — fission vs fusion**
> **"FISsion Splits, FUsion Unites"**
> FISsion — heavy nucleus splits
> FUsion — light nuclei unite
> *Why it sticks:* the middle letters spell the action.

---

## Unit 14 — Semiconductor Electronics: Materials, Devices and Simple Circuits (Board: 7 marks)

### 14.1 Energy bands: conductors, insulators and semiconductors

**Key facts.** Conductors: overlapping bands or small gap. Semiconductors: gap E_g < 3 eV (Si 1.1 eV, Ge 0.67 eV). Insulators: E_g > 3 eV. In semiconductors resistivity falls as temperature rises.

### 14.2 Intrinsic and extrinsic semiconductors

**Definitions.** Intrinsic: pure, n_e = n_h = n_i. Extrinsic by doping: n-type (pentavalent donor: P, As, Sb; majority electrons) and p-type (trivalent acceptor: B, Al, In; majority holes). n_e n_h = n_i².

**Common errors.** Saying n-type is negatively charged; it is neutral.

### 14.3 The p–n junction and its diode

**Key facts.** Diffusion creates a **depletion region** and barrier potential (~0.7 V Si, 0.3 V Ge). Forward bias reduces the barrier and the diode conducts above the knee; reverse bias widens it, with a tiny leakage current. (Special-purpose diodes are deleted.)

**Worked example.** Diode in series with 1 kΩ and 5 V cell, V_knee = 0.7 V: I = (5 − 0.7)/1000 = 4.3 mA.

### 14.4 Rectifier circuits

**Key facts.** Half-wave rectifier uses one diode (output frequency = input); full-wave uses two or four (bridge) diodes (output frequency = 2× input); a capacitor filter smoothens output.

### 14.5 Logic gates

| Gate | Boolean | Output 1 when |
|---|---|---|
| OR | Y = A + B | any input 1 |
| AND | Y = A·B | both 1 |
| NOT | Y = Ā | input 0 |
| NAND | Y = (A·B)̄ | not both 1 (universal) |
| NOR | Y = (A + B)̄ | both 0 (universal) |

**Worked example.** NAND with both inputs tied together acts as a NOT gate.

> **🧠 Mnemonic — doping**
> **"Five gives n, Three gives p" (5-n, 3-p)**
> Pentavalent (5 valence electrons) donor — n-type, extra electron
> Trivalent (3 valence electrons) acceptor — p-type, extra hole
> *Why it sticks:* "Five-N, Three-P" rhymes in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | properties of electric field lines | "SEND NO CROSS" | S — Start on positive; E — End on negative; N — Never closed loops; D — Density shows strength; N — Never intersect; O — Orthogonal to conductor surface |
| 2 | Gauss's law symmetries | "Line, Plane, Shell: Lambda-2-pi, Sigma-2, Q-over-r-square" | Line — E = λ/2πε₀r; Plane — E = σ/2ε₀; Shell — E = kQ/r² outside, 0 inside |
| 3 | capacitors vs resistors | "Capacitors are Contrary" | Series capacitors — add reciprocals? No: reciprocal sum (like parallel resistors); Parallel capacitors — plain sum (like series resistors) |
| 4 | Ohm's-law triangle and power forms | "VIR on top, PIV" | V = IR; P = VI = I²R = V²/R |
| 5 | Fleming's left-hand rule (motor rule) | "FBI": Thumb-First, Index-B, Middle-I | F — Force (thumb); B — Field (forefinger); I — Current (middle finger) |
| 6 | magnetic classes | "Dia Drives away, Para Pulls a Pinch, Ferro Fetches Fast" | Dia — repelled, χ < 0; Para — weakly attracted; Ferro — strongly attracted |
| 7 | Lenz's law | "Nature Hates Change" | Nature — induced effect; Hates — opposes; Change — the change in flux |
| 8 | phase in L and C | CIVIL | CIV — in a Capacitor, I comes before V (current leads); VIL — in an inductor, V comes before I (current lags) |
| 9 | EM spectrum, low to high frequency | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma |
| 10 | dispersion colours | VIBGYOR | V — Violet (bends most); I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red (bends least) |
| 11 | sign convention | "Left is Light, Right is Right" | Light travels left to right: that direction is positive; Measure from the pole/optical centre; Up is positive, down is negative |
| 12 | interference conditions | "Whole is bright, Half is dark" | Path difference = whole number of λ (nλ) — bright; Path difference = half-odd number ((n+½)λ) — dark |
| 13 | photoelectric facts | "Frequency Frees, Intensity Increases" | Frequency decides whether electrons come out and their energy; Intensity decides how many come out (current) |
| 14 | hydrogen series | "L-B-P-B-P: Lyman, Balmer, Paschen, Brackett, Pfund" | L — Lyman, n = 1 (UV); B — Balmer, n = 2 (visible); P — Paschen, n = 3 (IR); B — Brackett, n = 4; P — Pfund, n = 5 |
| 15 | fission vs fusion | "FISsion Splits, FUsion Unites" | FISsion — heavy nucleus splits; FUsion — light nuclei unite |
| 16 | doping | "Five gives n, Three gives p" (5-n, 3-p) | Pentavalent (5 valence electrons) donor — n-type, extra electron; Trivalent (3 valence electrons) acceptor — p-type, extra hole |

---

## Sources

- Parent syllabus: `../GA_Class-12_Science-PCM.md` (§3.1 Physics, code 4702)
- *Physics — Textbook for Class XII, Parts I and II*, NCERT (2020 edition, reprint 2024, GBSHSE): https://ncert.nic.in/textbook.php
- GBSHSE Class XII Physics Syllabus and Assessment Scheme 2025-26 (Board document): https://www.gbshse.in

> VIBGYOR and CIVIL are standard classroom mnemonics; the rest were composed for these notes. Board-specific deletions follow the GBSHSE list cited in the parent syllabus.
