---
notes_for: school|OD|Class-12|Science-PCM
board: CHSE Odisha
level: Class 12 (+2 Second Year)
subject: Physics
textbook: NCERT Physics Class XII Parts I & II; Bureau's Higher Secondary (+2) Physics (OSBTPP)
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-18
---

# CHSE Odisha Class 12 (PCM) — Physics: Complete Study Notes
*Based on the syllabus in `../OD_Class-12_Science-PCM.md` §3.1 · BFC PCMB (Rationalised) 2024*

## How to use these notes
Seven units follow the Council's unit list; each notified sub-topic has its own `###` heading. Mnemonics are in 🧠 blocks and collected in the Master List at the end. Items marked "qualitative only" or "no derivation" in the syllabus are given as statements/formulae only.

> ⚠️ Unverified — The Council's table lists Wave Optics (Ch. 10) under Unit VI, but the detailed syllabus lists Ray Optics only. Wave Optics is therefore not given a separate heading here; confirm with CHSE.

---

## Unit I — Electrostatics

### 1.1 Electric charges; conservation of charge

**Definition.** **Electric charge** is the property of matter due to which it experiences a force in an electric field. SI unit: coulomb (C).

**Key facts**
1. Two kinds: positive and negative; like charges repel, unlike attract.
2. Charge is **quantised**: q = ne, e = 1.6 × 10⁻¹⁹ C.
3. Charge is **additive** (scalar) and **conserved**: the total charge of an isolated system never changes.
4. Charging: friction, conduction, induction.

**Worked example.** How many electrons make 1 C? n = q/e = 1 / 1.6×10⁻¹⁹ = 6.25 × 10¹⁸.

**Common errors.** Saying charge is "created" by rubbing; it is only transferred. Only electrons (not protons) move in solids.

> **🧠 Mnemonic — Charging methods**
> **FCI**
> F — Friction
> C — Conduction (contact)
> I — Induction
> *Why it sticks:* "FCI" like a short ID tag listing the three ways to charge a body.

### 1.2 Coulomb's law — electrostatic force between two point charges

**Definition.** **Coulomb's law:** the force between two stationary point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance, acting along the line joining them.

**Rules / formulae**
F = k q₁q₂ / r², k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻². In a medium of relative permittivity ε_r: F = (1/4πε₀ε_r) q₁q₂/r². Vector form: F₁₂ = k q₁q₂ r̂₁₂ / r².

**Worked example.** Two 2 μC charges 3 cm apart in air: F = 9×10⁹ × (2×10⁻⁶)² / (0.03)² = 9×10⁹ × 4×10⁻¹² / 9×10⁻⁴ = 40 N (repulsive).

**Common errors.** Forgetting to convert cm→m and μC→C. Superposition for many charges is a *vector* sum.

### 1.3 Electric field — intensity, field due to a point charge, field lines

**Definition.** **Electric field intensity** E at a point is the force per unit positive test charge: E = F/q₀ (N C⁻¹ = V m⁻¹).

**Key facts**
1. Point charge: E = kq/r² (radially outward for +q).
2. Superposition: E = ΣEᵢ (vector).
3. Field lines: start on +, end on −; never cross; tangent gives direction of E; closer lines = stronger field; they do not form closed loops; they are normal to a conductor's surface.

**Worked example.** E at 0.1 m from 5 nC: E = 9×10⁹ × 5×10⁻⁹ / 0.01 = 4500 N/C.

**Common errors.** Believing field lines are actual paths of charges; they are not (only in a straight-line field starting from rest).

> **🧠 Mnemonic — Properties of field lines**
> **SNEC**
> S — Start on + , end on −
> N — Never intersect
> E — Elastic-like: tend to contract lengthwise, repel sideways
> C — Crowded lines = strong field
> *Why it sticks:* picture rubber bands pulling the charges together.

### 1.4 Electric potential and potential difference

**Definition.** **Electric potential** V at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q₀ (volt = J C⁻¹). **Potential difference** V_AB = work per unit charge moved from A to B.

**Rules.** E = −dV/dr. Potential is scalar; superposition is algebraic.

**Worked example.** Work to move 2 μC through 100 V: W = qΔV = 2×10⁻⁶ × 100 = 2×10⁻⁴ J.

**Common errors.** Adding potentials as vectors; ignoring the sign of charge.

### 1.5 Potential due to a point charge

**Rules.** V = kq/r (positive for +q, negative for −q). For several charges V = kΣqᵢ/rᵢ. Equipotential surfaces for a point charge are concentric spheres; field is perpendicular to them; no work is done moving along them.

**Worked example.** V at 0.3 m from 3 nC: V = 9×10⁹×3×10⁻⁹/0.3 = 90 V.

**Common errors.** Using r² in the potential formula (that is for field).

### 1.6 Electric potential energy — two point charges and a dipole in a field

**Definition.** **Potential energy** of a system of charges is the work done to assemble them from infinity.

**Rules**
- Two charges: U = k q₁q₂ / r.
- Dipole moment p = q × 2a (direction −q to +q).
- Dipole in uniform field E: torque τ = pE sinθ (vector p × E); potential energy U = −pE cosθ.
- Stable equilibrium θ = 0° (U = −pE); unstable θ = 180° (U = +pE).

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N/C at 30°: τ = 4×10⁻⁹×5×10⁴×0.5 = 1×10⁻⁴ N m.

**Common errors.** Taking U = qV sign-free; sign of q matters. Confusing dipole *moment* units (C m) with charge.

### 1.7 Conductors and insulators; free and bound charges inside a conductor

**Definition.** A **conductor** has free charges (electrons) that move under a field; an **insulator** has bound charges only.

**Key facts**
1. Inside a conductor in electrostatic equilibrium E = 0.
2. Net charge resides on the surface; surface field is normal to the surface.
3. Potential is the same throughout a conductor (equipotential).
4. In an insulator (dielectric), field induces polarisation: bound charges form a dipole layer and reduce the net field to E = E₀/K.

**Common errors.** Saying a conductor has no field *outside*; it has field there, only zero *inside*.

### 1.8 Capacitors and capacitance

**Definition.** A **capacitor** is a device that stores charge/energy; **capacitance** C = Q/V (farad, F = C V⁻¹).

**Rules.** Parallel plate: C = ε₀A/d (air); with dielectric of constant K: C = Kε₀A/d; with a slab of thickness t: C = ε₀A / [d − t(1 − 1/K)].

**Worked example.** A = 100 cm², d = 1 mm: C = 8.85×10⁻¹² × 10⁻² / 10⁻³ = 8.85×10⁻¹¹ F ≈ 88.5 pF.

**Common errors.** Using area in cm². Note: capacitance depends on geometry and medium only, not on Q or V.

### 1.9 Combination of capacitors — series and parallel

**Rules**
- Series: 1/C = 1/C₁ + 1/C₂ + … (same charge, voltages add).
- Parallel: C = C₁ + C₂ + … (same voltage, charges add).

**Worked example.** 2 μF and 4 μF in series: C = (2×4)/(2+4) = 1.33 μF; in parallel 6 μF.

**Common errors.** Mixing up the rules with resistors (they are reversed).

> **🧠 Mnemonic — Capacitors vs resistors**
> **"Cap is Opposite"**
> Series C → reciprocal sum (like resistors in parallel)
> Parallel C → plain sum (like resistors in series)
> *Why it sticks:* capacitors behave the opposite way to resistors.

### 1.10 Energy stored in a capacitor (formulae only)

**Rules.** U = ½ CV² = ½ QV = Q²/(2C). Energy density u = ½ ε₀E².

**Worked example.** 10 μF at 100 V: U = ½ × 10⁻⁵ × 10⁴ = 0.05 J.

**Common errors.** Writing U = QV (missing the ½); energy lost as heat when two capacitors share charge.

### 1.11 Colour code of capacitors

**Key facts.** Small capacitors are marked with coloured bands/dots using the same digit-colour scheme as resistors: first two bands = significant figures, third = multiplier (value in pF), then tolerance/voltage band.

**Worked example.** Brown–Black–Orange → 10 × 10³ pF = 10 nF.

**Common errors.** Reading the value in μF instead of pF. See the colour mnemonic in §2.14.

---

## Unit II — Current Electricity

### 2.1 Electric current

**Definition.** **Electric current** is the rate of flow of charge: I = dQ/dt (ampere, A). Conventional current runs from + to −.

**Worked example.** 120 C passes in 1 minute: I = 120/60 = 2 A.

**Common errors.** Calling current a vector (it is a scalar with direction).

### 2.2 Flow of charges in a metallic conductor

**Key facts.** Free electrons move randomly at ~10⁶ m s⁻¹ (thermal); with a field they acquire a small net drift. Collisions with ions give resistance.

### 2.3 Drift velocity

**Definition.** **Drift velocity** v_d is the average velocity gained by free electrons under an applied field.

**Rules.** v_d = −eEτ/m; I = n e A v_d (n = free electron density, A = area, τ = relaxation time). Typical v_d ≈ 10⁻⁴ m s⁻¹.

**Worked example.** n = 8.5×10²⁸ m⁻³, A = 1 mm², I = 1 A: v_d = 1/(8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) ≈ 7.4×10⁻⁵ m/s.

**Common errors.** Thinking bulb lights late because electrons are slow; the field propagates at nearly light speed.

### 2.4 Ohm's law

**Definition.** At constant temperature, the current through a conductor is directly proportional to the potential difference: V = IR.

**Rules.** R = ρl/A; unit ohm (Ω).

**Worked example.** 6 V across 3 Ω: I = 2 A.

### 2.5 V–I characteristics — linear and non-linear

**Key facts.** Ohmic conductors: straight line through origin (metals at constant T). Non-ohmic: curves (diode, filament lamp, thermistor, electrolyte). Slope of I–V line = 1/R.

**Common errors.** Applying V = IR as "Ohm's law" to non-ohmic devices; R = V/I still defines resistance, but it is not constant.

### 2.6 Electrical energy and power

**Rules.** Energy W = VIt = I²Rt = V²t/R; Power P = VI = I²R = V²/R (watt). 1 kWh = 3.6 × 10⁶ J.

**Worked example.** 1000 W heater for 3 h at ₹7/unit: 3 kWh → ₹21.

**Common errors.** Mixing J with kWh.

### 2.7 Electrical resistivity and conductivity

**Definition.** **Resistivity** ρ = RA/l (Ω m), a material property; **conductivity** σ = 1/ρ (S m⁻¹). ρ = m/(ne²τ).

**Worked example.** Wire 2 m, A = 1 mm², ρ = 1.7×10⁻⁸: R = 1.7×10⁻⁸×2/10⁻⁶ = 0.034 Ω.

**Common errors.** Stretching a wire: volume constant, so R ∝ l² (new R = n² R if length ×n).

### 2.8 Temperature dependence of resistance

**Rules.** R_T = R₀[1 + α(T − T₀)]. Metals: α positive; semiconductors: α negative (R falls on heating); alloys (manganin, constantan): α very small.

### 2.9 Internal resistance of a cell

**Definition.** The resistance offered by the electrolyte and electrodes inside the cell, r.

**Rules.** Terminal voltage V = E − Ir; I = E/(R + r); r = R(E − V)/V.

**Worked example.** E = 2 V, r = 0.5 Ω, R = 3.5 Ω: I = 0.5 A; V = 1.75 V.

**Common errors.** Taking V = E while current flows.

### 2.10 Potential difference and emf of a cell

**Definition.** **Emf** is the potential difference across the terminals in open circuit (energy supplied per unit charge by the source); **terminal p.d.** is the voltage when current is drawn (V = E − Ir; on charging V = E + Ir).

### 2.11 Combination of cells — series and parallel

**Rules.** Series (n cells): E_eq = nE, r_eq = nr. Parallel (m cells): E_eq = E, r_eq = r/m. Mixed (n in series × m rows): max current when nr = mR.

**Worked example.** Three 1.5 V, 0.2 Ω cells in series: E = 4.5 V, r = 0.6 Ω.

### 2.12 Kirchhoff's rules

**Definition.** **Junction rule (KCL):** ΣI in = ΣI out at a junction (charge conservation). **Loop rule (KVL):** algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Sign convention.** Crossing a resistor along the current: −IR; against: +IR. Crossing a cell from − to +: +E.

**Worked example.** Single loop, E₁ = 10 V, E₂ = 4 V opposing, R = 3 Ω: I = (10 − 4)/3 = 2 A.

**Common errors.** Inconsistent signs; counting each cell's internal resistance.

> **🧠 Mnemonic — Kirchhoff's two laws**
> **"J = Charge, L = Energy"**
> J — Junction law → conservation of Charge
> L — Loop law → conservation of Energy
> *Why it sticks:* Junction ≈ crossroads of charge; Loop ≈ round trip of energy.

### 2.13 Wheatstone bridge (no derivation)

**Rules.** Balanced when P/Q = R/S; then galvanometer current is zero. Metre bridge: X = R(100 − l)/l.

**Worked example.** R = 10 Ω, balance at l = 40 cm: X = 10 × 60/40 = 15 Ω.

**Common errors.** Reading l from the wrong end of the wire.

### 2.14 Colour code of resistors

**Key facts.** Bands 1–2: digits; band 3: multiplier (power of 10); band 4: tolerance (gold 5 %, silver 10 %, none 20 %). Digits: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.

**Worked example.** Red–Violet–Orange–Gold = 27 × 10³ Ω ± 5 % = 27 kΩ.

> **🧠 Mnemonic — Resistor colour code (0–9)**
> **"B B ROY of Great Britain had a Very Good Wife"**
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
> *Why it sticks:* the sentence is the standard electronics recall; the colours follow the rainbow after brown.

---

## Unit III — Magnetic Effects of Current and Magnetism

### 3.1 Concept of magnetic field; Oersted's experiment

**Definition.** The **magnetic field** B is the region around a moving charge/magnet in which another moving charge experiences a force (tesla, T = N A⁻¹ m⁻¹).

**Key facts.** Oersted (1820): a current-carrying wire deflects a compass needle — current produces a magnetic field. Field direction: right-hand thumb rule.

### 3.2 Biot–Savart law and field of a circular loop

**Rules.** dB = (μ₀/4π) I dl sinθ / r². Circular loop (radius R, N turns): at centre B = μ₀NI/(2R); on axis B = μ₀NIR² / [2(R² + x²)^(3/2)]. μ₀ = 4π × 10⁻⁷ T m A⁻¹.

**Worked example.** N = 100, I = 2 A, R = 0.1 m: B = 4π×10⁻⁷ × 100 × 2 / 0.2 = 1.26×10⁻³ T.

**Common errors.** Using diameter for R.

### 3.3 Ampere's law and field of an infinitely long straight wire

**Rules.** ∮B·dl = μ₀I_enclosed. Straight wire: B = μ₀I/(2πr).

**Worked example.** I = 10 A at r = 5 cm: B = 2×10⁻⁷ × 10 / 0.05 = 4×10⁻⁵ T.

### 3.4 Straight solenoid (qualitative only)

**Key facts.** A long solenoid has a nearly uniform axial field inside and almost zero outside; B = μ₀nI inside (n = turns per unit length); polarity by the right-hand rule.

### 3.5 Force on a moving charge in uniform magnetic and electric fields

**Rules.** F = q(E + v × B) (Lorentz force). Magnetic part F = qvB sinθ; perpendicular to v, so no work. Circular path r = mv/(qB), period T = 2πm/(qB).

**Worked example.** Proton (v = 10⁶ m/s) in B = 0.1 T: r = 1.67×10⁻²⁷×10⁶ / (1.6×10⁻¹⁹×0.1) = 0.104 m.

**Common errors.** Applying the right-hand rule for negative charges without reversing.

> **🧠 Mnemonic — Direction of magnetic force**
> **Fleming's Left-Hand Rule: "FBI"**
> F — Force (thumb)
> B — field (first finger)
> I — Current (second finger)
> *Why it sticks:* "FBI" agents are on the *left* in the motor rule; the generator rule uses the right hand.

### 3.6 Force on a current-carrying conductor in a magnetic field

**Rules.** F = I l × B; magnitude BIl sinθ. Force per unit length between two parallel wires: F/l = μ₀I₁I₂/(2πd); attractive for parallel currents.

**Worked example.** I = 5 A, l = 0.2 m, B = 0.5 T at 90°: F = 0.5 N.

### 3.7 Definition of the ampere

**Definition.** One **ampere** is that steady current which, in two infinitely long parallel straight wires 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre of length between them.

### 3.8 Moving-coil galvanometer

**Rules.** Torque NIAB = kφ, so I = (k/NAB)φ. Current sensitivity = φ/I = NAB/k; voltage sensitivity = NAB/(kR). Radial field and soft-iron core give a linear scale. Conversion: ammeter — shunt S = I_gG/(I − I_g) in parallel; voltmeter — series R = V/I_g − G.

**Worked example.** G = 50 Ω, I_g = 5 mA, to read 1 A: S = 0.005×50/0.995 = 0.251 Ω.

**Common errors.** Shunt in series (wrong) — shunt is in parallel, high resistance in series for a voltmeter.

> **🧠 Mnemonic — Meter conversion**
> **"Ammeter = Parallel shunt, Voltmeter = Series big R"**
> A — Ammeter → low-resistance shunt in Parallel
> V — Voltmeter → high resistance in Series
> *Why it sticks:* A–P, V–S: "AP" and "VS".

### 3.9 Bar magnet as an equivalent solenoid (qualitative only)

**Key facts.** The field pattern of a bar magnet matches a finite solenoid; magnetic moment m = NIA; no isolated monopoles exist; field lines are closed loops.

### 3.10 Field of a bar magnet along and perpendicular to its axis (qualitative only)

**Key facts.** Axial (end-on) field is twice the equatorial field for a short magnet: B_axial = μ₀2m/(4πr³), B_equatorial = μ₀m/(4πr³). The directions: axial along m, equatorial opposite to m.

### 3.11 Torque on a magnetic dipole in a uniform field (qualitative only)

**Key facts.** τ = m × B (magnitude mB sinθ); net force zero; U = −m·B. Stable at θ = 0.

### 3.12 Magnetic field lines

**Key facts.** Closed continuous loops; emerge from N and enter S outside the magnet (S to N inside); never intersect; denser where field is stronger.

### 3.13 Dia-, para- and ferromagnetic materials with examples

**Key facts**
1. **Diamagnetic** (χ small negative, μ_r < 1): repelled weakly — Bi, Cu, Au, water, NaCl.
2. **Paramagnetic** (χ small positive): weakly attracted — Al, Na, Pt, O₂, Mn.
3. **Ferromagnetic** (χ large positive): strongly attracted — Fe, Co, Ni, Gd; domains exist.

**Common errors.** Calling Cu paramagnetic (it is diamagnetic).

> **🧠 Mnemonic — Types of magnetic materials**
> **"Dia Pushes, Para Pulls weakly, Ferro Pulls strongly"**
> Dia — repelled, χ < 0
> Para — weak attraction, χ small > 0
> Ferro — strong attraction, χ large
> *Why it sticks:* D = Disgust (repel), P = Pleasant (weak pull), F = Fan (strong pull).

### 3.14 Magnetisation of materials

**Definition.** **Magnetisation** M = magnetic moment per unit volume. B = μ₀(H + M); M = χH; μ_r = 1 + χ. Hysteresis: soft iron (low retentivity/coercivity → electromagnets); steel (high → permanent magnets).

### 3.15 Effect of temperature on magnetic properties

**Key facts.** Curie's law for paramagnetics: χ ∝ 1/T. Above the **Curie temperature** (iron ≈ 1043 K) a ferromagnet becomes paramagnetic. Diamagnetism is nearly independent of T.

---

## Unit IV — Electromagnetic Induction and Alternating Currents

### 4.1 Electromagnetic induction

**Definition.** The production of emf in a coil when the magnetic flux linked with it changes. Magnetic flux Φ = BA cosθ (weber, Wb).

**Key facts.** Lenz's law: induced current opposes the change causing it (conservation of energy). Motional emf: ε = Blv.

### 4.2 Faraday's laws

**Definition.** **First law:** emf is induced whenever flux linked with a circuit changes. **Second law:** ε = −N dΦ/dt.

**Worked example.** Flux changes 0.05 → 0.01 Wb in 0.1 s, N = 100: ε = 100×0.04/0.1 = 40 V.

### 4.3 Induced emf and current

**Rules.** I = ε/R = −(N/R) dΦ/dt; charge Q = NΔΦ/R (independent of time). Self-inductance ε = −L dI/dt; energy ½LI².

**Common errors.** Ignoring the minus sign: it expresses Lenz's law, not a negative magnitude.

> **🧠 Mnemonic — Direction of induced current**
> **Fleming's Right-Hand Rule: "Generator = Right, Motor = Left"**
> Thumb — motion; first finger — field; second finger — induced current
> *Why it sticks:* "GRiM": Generator Right, Motor left (Lenz opposes the change).

### 4.4 Alternating currents; peak and rms values

**Definition.** AC varies sinusoidally: I = I₀ sin ωt. The **rms value** is the DC value producing the same heating: I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2.

**Key facts.** Mains 220 V rms ⇒ peak ≈ 311 V. Average over a full cycle = 0. Reactances: X_L = ωL, X_C = 1/ωC; impedance Z = √(R² + (X_L − X_C)²); resonance ω = 1/√LC.

**Worked example.** V₀ = 311 V: V_rms = 311/1.414 = 220 V.

### 4.5 AC generator

**Key facts.** Coil rotating in a uniform magnetic field; ε = NBAω sin ωt; slip rings and brushes bring out the AC.

### 4.6 Transformer

**Rules.** V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up: N_s > N_p. Efficiency = P_out/P_in. Losses: copper, iron (eddy, hysteresis), flux leakage, humming.

**Worked example.** 220 V to 11 V with 1000 primary turns: N_s = 50.

**Common errors.** Transformers work on AC only; they do not increase power.

---

## Unit V — Electromagnetic Waves

### 5.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt — the current-equivalent produced by a time-varying electric field (e.g. between capacitor plates). Ampere–Maxwell law: ∮B·dl = μ₀(I_c + I_d).

### 5.2 Electromagnetic waves and their characteristics

**Key facts.** Oscillating E and B, mutually perpendicular and perpendicular to propagation; in vacuum c = 1/√(μ₀ε₀) = 3×10⁸ m/s; E₀/B₀ = c; carry energy and momentum; need no medium.

### 5.3 Transverse nature (qualitative only)

**Key facts.** E ⟂ B ⟂ direction of travel ⇒ transverse; they show polarisation.

### 5.4 Electromagnetic spectrum (radio, microwave, IR, visible, UV, X-ray, γ-ray) and uses

**Key facts** (decreasing wavelength): radio (communication), microwave (radar, ovens), infrared (heat, remote controls), visible 400–700 nm, ultraviolet (sterilisation), X-rays (medical imaging), gamma rays (cancer therapy).

> **🧠 Mnemonic — EM spectrum, long λ → short λ**
> **"Rabbits Mate In Very Unusual eXpensive Gardens"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-ray
> G — Gamma
> *Why it sticks:* a silly story of bunnies in an expensive garden — frequency rises left to right.

---

## Unit VI — Optics (Ray Optics)

### 6.1 Reflection of light

**Key facts.** Laws: angle of incidence = angle of reflection; incident ray, reflected ray and normal are coplanar.

### 6.2 Spherical mirrors

**Rules.** f = R/2. Sign convention (Cartesian): distances measured from the pole; direction of incident light positive. Concave mirror f < 0.

### 6.3 Mirror formula

**Rules.** 1/v + 1/u = 1/f; magnification m = −v/u = h′/h.

**Worked example.** Object 30 cm from a concave mirror f = −10 cm: 1/v = −1/10 + 1/30 = −2/30, v = −15 cm (real, inverted, m = −0.5).

**Common errors.** Forgetting signs of u and f.

### 6.4 Refraction of light

**Rules.** Snell's law n₁ sin i = n₂ sin r; n = c/v. Apparent depth = real depth / n. Prism: n = sin[(A+D_m)/2] / sin(A/2).

**Worked example.** n = 1.5, real depth 6 cm: apparent depth 4 cm.

### 6.5 Total internal reflection and optical fibres

**Definition.** TIR occurs when light goes from a denser to a rarer medium at angle i > critical angle c, where sin c = n₂/n₁ = 1/n.

**Key facts.** Optical fibre: core with higher refractive index than cladding; used in communication and endoscopy. Diamond sparkles because c ≈ 24.4°.

**Common errors.** TIR is impossible when going rarer → denser.

### 6.6 Lenses

**Key facts.** Convex (converging, +f), concave (diverging, −f). Power P = 1/f (dioptre, with f in metres). Combination: P = P₁ + P₂.

### 6.7 Thin lens formula

**Rules.** 1/v − 1/u = 1/f; m = v/u.

**Worked example.** Object 20 cm from a convex lens f = 10 cm: 1/v = 1/10 − 1/20 = 1/20, v = 20 cm, m = −1 (real, inverted, same size).

**Common errors.** Using the mirror formula's sign pattern for lenses.

### 6.8 Lens-maker's formula (no derivation)

**Rules.** 1/f = (n − 1)(1/R₁ − 1/R₂) (n = refractive index of lens relative to surroundings).

**Worked example.** n = 1.5, R₁ = 20, R₂ = −20 cm: 1/f = 0.5 × 0.1 = 0.05, f = 20 cm.

### 6.9 Magnifying power of a simple microscope

**Rules.** At least distance of distinct vision D = 25 cm: m = 1 + D/f (image at D); m = D/f (image at infinity).

**Worked example.** f = 5 cm: m = 1 + 5 = 6.

> **🧠 Mnemonic — Cartesian sign convention**
> **"New Cartesian: Right and Up are Positive"**
> Distances measured from the pole/optical centre; to the right and above the axis +; to the left and below −
> *Why it sticks:* like the x–y graph in maths.

---

## Unit VII — Electronic Devices

### 7.1 Energy bands in conductors, semiconductors and insulators (qualitative only)

**Key facts.** Conductor: overlapping valence/conduction bands (E_g ≈ 0). Semiconductor: small gap (Si 1.1 eV, Ge 0.7 eV). Insulator: large gap (> 3 eV).

### 7.2 Intrinsic and extrinsic semiconductors — p- and n-type

**Key facts.** Intrinsic: pure, n_e = n_h. n-type: doped with pentavalent (P, As, Sb) ⇒ electrons majority. p-type: doped with trivalent (B, Al, In, Ga) ⇒ holes majority. n_e n_h = n_i².

> **🧠 Mnemonic — Dopants**
> **"Pentavalent = N, Trivalent = P"** (Pent-**N**, Tri-**P**: "PNG")
> Penta (5) → n-type ; Tri (3) → p-type
> *Why it sticks:* pair "5-n" and "3-p" opposites: more electrons → negative.

### 7.3 p–n junction

**Key facts.** Diffusion creates a depletion region and barrier potential (≈ 0.7 V Si, 0.3 V Ge); drift current opposes diffusion.

### 7.4 Semiconductor diode — I–V characteristics

**Key facts.** Forward bias: p to +, n to −: barrier lowers, current rises sharply after knee voltage. Reverse bias: tiny leakage current until breakdown (Zener region).

**Worked example.** Si diode in series with 5 V and 1 kΩ: I ≈ (5 − 0.7)/1000 = 4.3 mA.

### 7.5 Diode as a rectifier

**Key facts.** Half-wave: one diode, output pulses on one half-cycle only, f_out = f_in. Full-wave: two (centre-tap) or four (bridge) diodes, f_out = 2f_in. A filter (capacitor) smooths the output.

**Common errors.** Rectifier output is pulsating DC, not pure DC.

### 7.6 NPN and PNP transistors

**Key facts.** Three regions: emitter (heavily doped), base (thin, lightly doped), collector. I_E = I_B + I_C; α = I_C/I_E; β = I_C/I_B; β = α/(1 − α). Used as an amplifier (active region) and switch (cut-off/saturation).

### 7.7 Elementary idea of an oscillator (qualitative); LC oscillation

**Key facts.** An oscillator = amplifier + positive feedback; the LC tank circuit oscillates at f = 1/(2π√LC), energy exchanged between L and C.

### 7.8 Integrated circuits and their types

**Key facts.** An IC puts many components on one chip. Types: **SSI, MSI, LSI, VLSI, ULSI**; analog or digital; monolithic or hybrid.

### 7.9 Classification of ICs

**Key facts.** By complexity (number of components) and by function: linear (op-amp) vs digital (gates, microprocessors).

> **🧠 Mnemonic — IC scale of integration**
> **"Some Magicians Love Vanishing Unicorns"**
> S — SSI (small)
> M — MSI (medium)
> L — LSI (large)
> V — VLSI (very large)
> U — ULSI (ultra large)
> *Why it sticks:* picture a magician's act growing grander word by word, as the chip does.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Methods of charging | FCI | Friction, Conduction, Induction |
| 2 | Field-line properties | SNEC | Start +/end −, Never cross, Elastic, Crowded = strong |
| 3 | Capacitor combinations | Cap is Opposite | Series → reciprocal; parallel → plain sum |
| 4 | Kirchhoff's laws | J = Charge, L = Energy | Junction: charge; Loop: energy |
| 5 | Resistor colour code | B B ROY of Great Britain… | Black 0 … White 9 |
| 6 | Left-hand rule | FBI | Force, B-field, Current |
| 7 | Meter conversion | AP / VS | Ammeter-Parallel shunt; Voltmeter-Series |
| 8 | Magnetic materials | Dia Pushes, Para Pulls weakly, Ferro strongly | χ negative / small + / large + |
| 9 | Generator/motor hand | GRiM | Generator Right, Motor left |
| 10 | EM spectrum | Rabbits Mate In Very Unusual eXpensive Gardens | Radio…Gamma |
| 11 | Sign convention | Right & Up positive | Cartesian convention |
| 12 | Dopants | Pentavalent = N, Trivalent = P | Penta (5) → n-type; Tri (3) → p-type |
| 13 | IC scale of integration | Some Magicians Love Vanishing Unicorns | SSI, MSI, LSI, VLSI, ULSI |

---

## Sources
NCERT Physics Class XII Parts I & II; CHSE Odisha BFC PCMB (Rationalised) 2024; parent syllabus `../OD_Class-12_Science-PCM.md` §3.1.
