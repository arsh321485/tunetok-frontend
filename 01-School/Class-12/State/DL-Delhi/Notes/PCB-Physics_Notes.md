---
notes_for: school|DL|Class-12|Science-PCB
board: CBSE (Delhi schools)
level: Class 12 (Senior Secondary)
subject: Physics
textbook: Physics Part I and Part II, NCERT Class XII
session: 2026-27
units_covered: 9
mnemonic_count: 12
last_written: 2026-07-30
---

# Delhi Class 12 PCB — Physics: Complete Study Notes

*Based on the syllabus in `../DL_Class-12_Science-PCB.md` · Textbook: Physics Part I and Part II, NCERT Class XII*

## How to use these notes

Every unit and sub-topic of the parent syllabus has its own heading, in syllabus order. Each gives definition, key facts, rules, a worked example where applicable, common errors and a memory trigger. Mnemonics are marked 🧠 and collected in the Mnemonics Master List at the end.

---

## Unit I — Electrostatics

### 1.1 Charge, Coulomb's law, superposition

**Definition.** **Electric charge** is a basic property of matter; like charges repel, unlike attract. Charge is quantised (q = ne, e = 1.6 × 10^-19 C), additive and conserved.

**Rules / formulas**
- Coulomb's law: F = k q1 q2 / r², k = 1/(4π ε0) = 9 × 10^9 N m² C^-2; ε0 = 8.85 × 10^-12 C² N^-1 m^-2.
- In a medium: F = q1 q2 / (4π ε0 K r²), K = dielectric constant.
- Superposition: net force on a charge = vector sum of forces due to the others.

**Worked example.** Two charges 2 μC and 3 μC are 30 cm apart. F = 9×10^9 × 2×10^-6 × 3×10^-6 / (0.3)² = 9×10^9 × 6×10^-12 / 0.09 = 0.054/0.09 = 0.6 N.

**Common errors.** Using r in cm; forgetting the force is a vector (adding magnitudes).

> **🧠 Mnemonic — charging methods**
> **F-C-I**
> F — Friction
> C — Conduction (contact)
> I — Induction
> *Why it sticks:* "Fast Cars Interest".

### 1.2 Electric field and field lines

**Definition.** The **electric field** at a point is force per unit positive test charge: E = F/q0 (N/C or V/m).

**Rules / formulas**
- Point charge: E = kq/r², radial.
- Field lines start on +, end on −, never intersect, never form closed loops; density gives strength.
- Linear charge density λ, surface σ, volume ρ: dq = λ dl etc.

**Worked example.** E at 0.5 m from a 5 μC charge: 9×10^9 × 5×10^-6 / 0.25 = 1.8 × 10^5 N/C.

**Common errors.** Saying field lines can cross at a point of zero field.

### 1.3 Dipole and torque

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by 2a; dipole moment p = q × 2a (direction − to +).

**Rules / formulas**
- Axial point: E = 2kp / r³ (r >> a); equatorial: E = kp / r³ (opposite to p).
- Torque in uniform field: τ = p × E, magnitude pE sinθ. Potential energy U = −pE cosθ.
- Net force in uniform field = 0; in non-uniform field there is also a force.

**Worked example.** p = 4 × 10^-9 C m in E = 5 × 10^4 N/C at 30°: τ = 4×10^-9 × 5×10^4 × 0.5 = 1 × 10^-4 N m.

**Common errors.** Mixing up axial (2kp/r³) and equatorial (kp/r³) fields.

### 1.4 Gauss's theorem and applications

**Definition.** Total electric flux through a closed surface = q_enclosed / ε0.

**Rules / formulas**
- Φ = ∮E·dA = q/ε0.
- Infinite line charge: E = λ/(2π ε0 r).
- Infinite plane sheet: E = σ/(2 ε0). Two parallel sheets (opposite): E = σ/ε0 between, 0 outside.
- Spherical shell: outside E = kq/r²; inside E = 0. Conducting surface: E = σ/ε0 just outside.
- Uniformly charged solid sphere: inside E = kqr/R³.

**Worked example.** Flux through a cube enclosing 8.85 μC: Φ = 8.85×10^-6 / 8.85×10^-12 = 10^6 N m²/C.

**Common errors.** Applying Gauss's law to a non-symmetric surface to find E; flux depends only on enclosed charge, field on all charges.

> **🧠 Mnemonic — field from symmetric charge distributions**
> **L-P-S: 1/r, constant, 1/r²**
> L — Line: λ/(2πε0 r)
> P — Plane: σ/(2ε0) (independent of distance)
> S — Sphere: kq/r²
> *Why it sticks:* dimension count: line falls as 1/r, plane none, point as 1/r².

### 1.5 Potential and equipotential surfaces

**Definition.** **Electric potential** at a point = work done per unit charge in bringing a positive test charge from infinity: V = W/q (volt).

**Rules / formulas**
- Point charge: V = kq/r (scalar). Dipole axial: V = kp/r²; equatorial: V = 0.
- E = −dV/dr. Equipotential surfaces: no work on a charge moving along them; E perpendicular to them; for a point charge they are concentric spheres.
- Work W = q (VB − VA).

**Worked example.** Potential at 0.3 m from 6 μC: 9×10^9 × 6×10^-6/0.3 = 1.8 × 10^5 V.

**Common errors.** Adding potentials as vectors, forgetting signs.

### 1.6 Potential energy of a system of charges

**Definition.** Work done in assembling the charges from infinity to their positions.

**Rules / formulas**
- Two charges: U = k q1 q2 / r. Three: U = k (q1q2/r12 + q2q3/r23 + q3q1/r31).
- External field: U = qV.

**Worked example.** Charges +1 μC, +1 μC, −1 μC at corners of a 10 cm equilateral triangle: U = 9×10^9 × 10^-12 /0.1 × (1 − 1 − 1) = 0.09 × (−1) = −0.09 J.

### 1.7 Conductors and dielectrics

**Definition.** **Conductors** have free electrons; **dielectrics** (insulators) have none and polarise in a field.

**Key facts**
1. In electrostatics inside a conductor E = 0, charge resides on the surface, potential constant, E at surface is normal.
2. Electrostatic shielding: cavity in a conductor is shielded from external fields.
3. Dielectric constant K = E0/E = C/C0; for conductor K → ∞.

### 1.8 Polarisation

**Definition.** Induced dipole moment per unit volume in a dielectric placed in a field.

**Key facts**
1. Non-polar molecules acquire induced dipole moments; polar molecules (H2O, HCl) align.
2. Induced field opposes the applied field: E = E0 / K (reduced, not zero).
3. Bound charges appear on the faces: σ_b = σ (1 − 1/K).

**Common errors.** Saying a dielectric cancels the field fully.

### 1.9 Capacitors in series and parallel

**Definition.** A **capacitor** stores charge; C = Q/V (farad, F).

**Rules / formulas**
- Series: 1/C = 1/C1 + 1/C2 + ...; same charge, V divides.
- Parallel: C = C1 + C2 + ...; same V, charge divides.

**Worked example.** 3 μF and 6 μF in series: C = 3×6/(3+6) = 2 μF; in parallel: 9 μF. Across 90 V in series: Q = 2×10^-6 × 90 = 1.8×10^-4 C each; V across 3 μF = 60 V.

**Common errors.** Capacitor formulae are the reverse of resistors.

> **🧠 Mnemonic — capacitors vs resistors**
> **C is the opposite of R**
> Series C: reciprocal rule (like parallel resistors)
> Parallel C: simple sum (like series resistors)
> *Why it sticks:* capacitors flip the resistor rules.

### 1.10 Parallel-plate capacitor with dielectric

**Definition.** Two parallel plates of area A, separation d.

**Rules / formulas**
- Vacuum: C0 = ε0 A / d. With dielectric filling: C = K ε0 A / d.
- Slab of thickness t: C = ε0 A / (d − t + t/K). Conducting slab: C = ε0 A / (d − t).
- Battery connected: V constant; battery disconnected: Q constant (V falls to V/K).

**Worked example.** A = 100 cm², d = 1 mm: C0 = 8.85×10^-12 × 10^-2 /10^-3 = 8.85×10^-11 F ≈ 88.5 pF. With K = 5: 442 pF.

### 1.11 Energy stored

**Definition.** Work done in charging the capacitor, stored in the electric field.

**Rules / formulas**
- U = ½ CV² = ½ QV = Q²/(2C). Energy density u = ½ ε0 E².
- Two capacitors joined: common potential V = (C1V1 + C2V2)/(C1 + C2); loss of energy = C1C2 (V1−V2)² / [2(C1+C2)].

**Worked example.** 10 μF at 200 V: U = ½ × 10^-5 × 4×10^4 = 0.2 J.

---

## Unit II — Current Electricity

### 2.1 Current, drift velocity, mobility

**Definition.** **Current** I = dq/dt (ampere). **Drift velocity** vd is the average velocity of electrons under a field. **Mobility** μ = vd/E.

**Rules / formulas**
- I = n e A vd (n = free electrons per m³).
- vd = −eEτ/m (τ = relaxation time). Current density J = I/A = σE.
- μ unit: m² V^-1 s^-1.

**Worked example.** Cu wire A = 1 mm², I = 3 A, n = 8.5×10^28: vd = 3/(8.5×10^28 × 1.6×10^-19 × 10^-6) = 2.2 × 10^-4 m/s.

**Common errors.** Believing electrons travel at speed of light; the field propagates fast, drift is mm/s.

### 2.2 Ohm's law, resistivity, V–I characteristics, temperature dependence

**Definition.** **Ohm's law:** V = IR at constant temperature. **Resistivity** ρ is resistance of unit-length, unit-area conductor.

**Rules / formulas**
- R = ρ l/A; ρ = m/(n e² τ).
- Temperature: R_T = R0 [1 + α (T − T0)]. Metals: α positive; semiconductors: negative; nichrome, manganin, constantan: small α.
- Colour code: see the mnemonic below (tolerance gold 5%, silver 10%, none 20%).
- Non-ohmic: diode, thermistor, vacuum tube (V–I nonlinear).
- Stretching wire to n times length: R becomes n² R.

**Worked example.** Wire R = 4 Ω stretched to double length: R' = 4 × 4 = 16 Ω.

**Common errors.** Applying the n² rule without constant volume.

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
> *Why it sticks:* a well-known sentence; tolerance gold 5%, silver 10%, none 20%.

### 2.3 Internal resistance and EMF

**Definition.** **EMF** ε is the potential difference across a cell in open circuit; **internal resistance** r is the cell's own opposition.

**Rules / formulas**
- Terminal voltage V = ε − I r (discharging); V = ε + I r (charging).
- I = ε/(R + r). r = R(ε/V − 1) = R (ε − V)/V.
- Maximum power to the load when R = r: P_max = ε²/(4r).

**Worked example.** ε = 2 V, open-circuit; with R = 4 Ω, V = 1.6 V: r = 4 × (2 − 1.6)/1.6 = 1 Ω.

### 2.4 Series and parallel combination of cells

**Definition.** Cells connected to raise voltage or current capacity.

**Rules / formulas**
- Series (n identical): ε_eq = nε, r_eq = nr; I = nε/(R + nr).
- Parallel (n identical): ε_eq = ε, r_eq = r/n; I = ε/(R + r/n).
- Mixed (m rows of n cells): I = mnε/(mR + nr); max current when R = nr/m.

**Worked example.** Four cells, ε = 1.5 V, r = 0.5 Ω in series, R = 4 Ω: I = 6/(4 + 2) = 1 A.

### 2.5 Kirchhoff's rules

**Definition.** **Junction rule:** Σ I_in = Σ I_out (charge conservation). **Loop rule:** Σ ΔV = 0 around a closed loop (energy conservation).

**Key facts**
1. Going through a resistor along current: −IR; against: +IR. Through a cell from − to +: +ε.
2. Choose loops and directions consistently, solve simultaneous equations.

**Worked example.** Two cells ε1 = 6 V, ε2 = 3 V (opposing), 3 Ω total in the loop: I = (6 − 3)/3 = 1 A.

### 2.6 Wheatstone bridge

**Definition.** Four resistances P, Q, R, S in a diamond; balanced when galvanometer reads zero.

**Rules / formulas**
- Balance: P/Q = R/S.
- Metre bridge: X = R (100 − l)/l with l measured from the end where R sits.
- Potentiometer: ε1/ε2 = l1/l2; potential gradient k = V/L.

**Worked example.** R = 10 Ω, balance at l = 40 cm: X = 10 × 60/40 = 15 Ω.

**Common errors.** Interchanging l and (100 − l).

---

## Unit III — Magnetic Effects of Current and Magnetism

### 3.1 Biot–Savart law

**Definition.** Magnetic field due to a current element: dB = (μ0/4π) I dl sinθ / r².

**Rules / formulas**
- μ0 = 4π × 10^-7 T m A^-1.
- Circular loop centre: B = μ0 I / (2R); N turns: μ0 N I/(2R). On axis: B = μ0 I R² / [2 (R² + x²)^(3/2)].
- Finite straight wire: B = (μ0 I/4π d)(sinφ1 + sinφ2); infinite: μ0 I/(2π d).
- Direction: right-hand thumb rule.

**Worked example.** Circle R = 10 cm, I = 5 A, 1 turn: B = 4π×10^-7 × 5 / 0.2 = 3.14 × 10^-5 T.

### 3.2 Ampère's law and applications

**Definition.** ∮B·dl = μ0 I_enclosed.

**Rules / formulas**
- Solenoid: B = μ0 n I (inside, n = turns per metre); at an end μ0 n I/2.
- Toroid: B = μ0 N I/(2π r).
- Long straight wire: B = μ0 I/(2π r).

**Worked example.** Solenoid 500 turns per metre, I = 2 A: B = 4π×10^-7 × 500 × 2 = 1.26 × 10^-3 T.

### 3.3 Force on a moving charge and on a current-carrying conductor

**Definition.** Lorentz force F = q (v × B) (+ qE in the electric field).

**Rules / formulas**
- Magnitude qvB sinθ; no work done by B; moving in circle r = mv/(qB); period T = 2πm/(qB), independent of v.
- Conductor: F = I (l × B) = BIl sinθ. Direction by Fleming's left-hand rule.
- Velocity selector: v = E/B.
- Helical path: pitch = v∥ T.

**Worked example.** Proton (1.67×10^-27 kg) at 2×10^6 m/s in B = 0.5 T: r = 1.67×10^-27 × 2×10^6 / (1.6×10^-19 × 0.5) = 4.2 × 10^-2 m.

**Common errors.** Using right hand instead of left, and forgetting the negative charge reverses the direction.

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **FBI**
> F — Thumb = Force (motion)
> B — Forefinger = magnetic field B
> I — Middle finger = current I
> *Why it sticks:* thumb, forefinger, middle finger in that order; left hand for motors.

### 3.4 Cyclotron

**Definition.** A particle accelerator using a perpendicular B field and an alternating electric field between two dees.

**Rules / formulas**
- Cyclotron frequency ν = qB/(2π m), independent of speed and radius.
- Maximum K.E. = q²B²R²/(2m); r max R.
- Not suitable for electrons (relativistic mass increase) or neutrons.

**Worked example.** Deuteron frequency in B = 1.5 T: ν = (1.6×10^-19 × 1.5)/(2π × 3.34×10^-27) = 1.14 × 10^7 Hz.

### 3.5 Force between parallel conductors

**Definition.** Parallel currents attract; opposite repel.

**Rules / formulas**
- F per unit length = μ0 I1 I2 / (2π d).
- **Definition of ampere:** the constant current which, in two infinitely long parallel wires 1 m apart in vacuum, produces 2 × 10^-7 N/m.

**Worked example.** 10 A, 20 A, 5 cm apart: F/l = 2×10^-7 × 10 × 20 / 0.05 = 8 × 10^-4 N/m.

### 3.6 Torque on a current loop

**Definition.** A loop in a uniform field experiences torque but no net force.

**Rules / formulas**
- τ = N I A B sinθ (θ = angle between B and normal to loop); vector form τ = m × B, with m = N I A.
- U = −m·B.

**Worked example.** 50 turns, A = 0.02 m², I = 2 A, B = 0.4 T, plane parallel to B (θ = 90°): τ = 50 × 2 × 0.02 × 0.4 = 0.8 N m.

### 3.7 Moving-coil galvanometer

**Definition.** Instrument to detect/measure small currents using torque on a coil in a radial field.

**Rules / formulas**
- Equilibrium: N I A B = k φ, so φ = (NAB/k) I.
- Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/(kR).
- Ammeter: shunt S = Ig G/(I − Ig) in parallel. Voltmeter: series R = V/Ig − G.
- Radial field gives a uniform scale.

**Worked example.** G = 50 Ω, Ig = 2 mA, converting to 0-5 A: S = 0.002 × 50/(5 − 0.002) ≈ 0.02 Ω.

**Common errors.** Shunt in series; series resistance in parallel.

### 3.8 Current loop as a magnetic dipole

**Definition.** A current loop has magnetic dipole moment m = I A (direction by right-hand rule).

**Key facts**
1. On axis (far): B = μ0 m/(2π x³) (axial, like bar magnet).
2. Orbital electron: m = −(e/2me) L; Bohr magneton = eħ/(2me) = 9.27 × 10^-24 A m².
3. Angular momentum quantised L = nh/2π.

### 3.9 Bar magnet

**Definition.** A magnet with two poles N and S; magnetic moment m = pole strength × length.

**Key facts**
1. Axial field: B = μ0 2m/(4π r³); equatorial: B = μ0 m/(4π r³) (opposite to m).
2. Torque in field τ = m B sinθ; U = −mB cosθ.
3. Field lines are closed loops; the magnet cut into pieces gives smaller magnets (no monopoles); Gauss's law for magnetism: net flux through any closed surface = 0.
4. Earth's magnetism: declination, dip angle δ, horizontal component BH; tan δ = BV/BH; B = √(BH² + BV²).

**Common errors.** Placing a monopole at the end of a magnet.

### 3.10 Magnetisation, magnetic intensity and susceptibility

**Definition.** Magnetisation M = m_net/V; magnetic intensity H = B0/μ0 = nI; susceptibility χ = M/H.

**Rules / formulas**
- B = μ0 (H + M); μ = μ0 (1 + χ); relative permeability μr = 1 + χ.

**Worked example.** χ = 599 (soft iron), H = 1000 A/m: M = 5.99 × 10^5 A/m.

### 3.11 Para-, dia- and ferromagnetic substances

**Definition.** Classification by response to an external field.

**Key facts**
1. Diamagnetic: χ small negative (−1 ≤ χ < 0), μr < 1; repelled by magnet; Bi, Cu, water, Au; superconductors perfect diamagnets (Meissner effect). Independent of temperature.
2. Paramagnetic: χ small positive; weakly attracted; Al, Na, O2, Ca; Curie's law χ = C/T.
3. Ferromagnetic: χ large positive; strongly attracted; Fe, Co, Ni, Gd; domains; Curie temperature (Fe 1043 K) above which becomes paramagnetic; hysteresis: soft iron (low retentivity, coercivity: electromagnets, transformers), steel (high: permanent magnets).

> **🧠 Mnemonic — magnetic materials**
> **D-P-F: − small, + small, + large**
> D — Dia: negative, repelled
> P — Para: small positive
> F — Ferro: large positive
> *Why it sticks:* "Diamagnets Disagree" (move away).

---

## Unit IV — Electromagnetic Induction and Alternating Currents

### 4.1 Faraday's laws, Lenz's law, induced EMF and current

**Definition.** **Faraday:** induced emf = − dΦ/dt (Φ = B A cosθ, weber). **Lenz:** induced current opposes the change causing it (conservation of energy).

**Rules / formulas**
- ε = −N dΦ/dt; I = ε/R; charge q = ΔΦ/R.
- Motional emf: ε = B l v (rod moving perpendicular); rotating rod: ε = ½ B ω l².
- Eddy currents: used in induction furnace, braking, damping; reduced by laminating.

**Worked example.** Rod 0.5 m at 4 m/s in B = 0.2 T: ε = 0.2 × 0.5 × 4 = 0.4 V.

**Common errors.** Ignoring the minus sign direction; it indicates opposition.

### 4.2 Self and mutual inductance

**Definition.** **Self-inductance L:** Φ = L I, ε = −L dI/dt (henry). **Mutual inductance M:** Φ2 = M I1.

**Rules / formulas**
- Solenoid: L = μ0 N² A / l (μr for core). Energy U = ½ L I².
- Coupled coils: M = μ0 N1 N2 A / l; M ≤ √(L1 L2).
- Series L: L = L1 + L2 (no coupling).

**Worked example.** L = 5 H, current falls 2 A to 0 in 0.1 s: ε = 5 × 2/0.1 = 100 V.

### 4.3 AC and peak/RMS values

**Definition.** **AC:** I = I0 sin ωt; **RMS** value is the DC value producing the same heat.

**Rules / formulas**
- I_rms = I0/√2 = 0.707 I0; mean over half cycle = 2I0/π = 0.637 I0; mean over full cycle = 0.
- Mains: 220 V rms, peak 311 V, 50 Hz in India.

**Worked example.** 230 V rms → peak 230 × 1.414 = 325 V.

### 4.4 Reactance and impedance

**Definition.** **Reactance:** opposition by L or C; **impedance** Z of a circuit.

**Rules / formulas**
- XL = ωL = 2π f L (current lags V by 90°). XC = 1/(ωC) (current leads V by 90°). R: in phase.
- Series LCR: Z = √[R² + (XL − XC)²]; tan φ = (XL − XC)/R.

**Worked example.** R = 30 Ω, XL = 80 Ω, XC = 40 Ω: Z = √(900 + 1600) = 50 Ω.

> **🧠 Mnemonic — phase relation**
> **CIVIL**
> C I V — in a Capacitor, I leads V
> V I L — in an inductor (L), V leads I
> *Why it sticks:* a standard word; "CIVIL" encodes both.

### 4.5 LCR series circuit and resonance

**Definition.** **Resonance** occurs when XL = XC.

**Rules / formulas**
- ω0 = 1/√(LC); f0 = 1/(2π√LC). At resonance Z = R (minimum), I maximum, φ = 0.
- Quality factor Q = ω0 L / R = 1/(ω0 C R) = (1/R) √(L/C). Bandwidth = R/L.

**Worked example.** L = 2 mH, C = 8 μF: f0 = 1/(2π √(1.6×10^-8)) = 1/(2π × 1.265×10^-4) ≈ 1258 Hz.

### 4.6 Power in AC and power factor

**Definition.** Average power P = Vrms Irms cosφ; cosφ = R/Z = power factor.

**Key facts**
1. For pure R, cosφ = 1; for pure L or C, cosφ = 0.
2. Real power P; apparent power VI; low power factor wastes energy in transmission.

**Worked example.** V = 220 V, I = 5 A, φ = 60°: P = 220 × 5 × 0.5 = 550 W.

### 4.7 Wattless current

**Definition.** Current component (I sinφ) which is 90° out of phase and consumes no average power.

**Key facts**
1. In pure L or C circuit average power is zero over a cycle.
2. Energy stored and returned.

### 4.8 AC generator

**Definition.** A device converting mechanical energy into AC, using EMI in a rotating coil.

**Rules / formulas**
- ε = N B A ω sin ωt; ε0 = N B A ω.
- Slip rings supply the output; frequency = rotation frequency.

**Worked example.** N = 100, A = 0.05 m², B = 0.2 T, 50 rev/s: ω = 314; ε0 = 100 × 0.05 × 0.2 × 314 = 314 V.

### 4.9 Transformer

**Definition.** Device that changes AC voltage using mutual induction.

**Rules / formulas**
- Vs/Vp = Ns/Np = Ip/Is (ideal). Efficiency η = Pout/Pin.
- Step-up: Ns > Np; step-down: Ns < Np.
- Losses: copper (resistance), iron/eddy (laminated core), hysteresis (soft iron), flux leakage, humming.

**Worked example.** 220 V to 11 V with 2000 primary turns: Ns = 100. If load current is 10 A, Ip = 0.5 A.

**Common errors.** Believing it works on DC.

---

## Unit V — Electromagnetic Waves

### 5.1 Displacement current

**Definition.** Current arising from changing electric flux: Id = ε0 dΦE/dt (Maxwell).

**Rules / formulas**
- Modified Ampère's law: ∮B·dl = μ0 (Ic + Id).
- In a charging capacitor Id = Ic between the plates.

**Common errors.** Saying displacement current involves flow of charge.

### 5.2 Nature and transverse character of EM waves

**Definition.** Oscillating perpendicular E and B fields propagating in space, E ⟂ B ⟂ direction of travel.

**Key facts**
1. c = 1/√(μ0 ε0) = 3 × 10^8 m/s; E0/B0 = c; in a medium v = c/n.
2. Energy shared equally between E and B; energy density u = ε0E². Momentum p = U/c. Intensity I = ½ ε0 E0² c.
3. Predicted by Maxwell; produced experimentally by Hertz (1887); need no medium.

**Worked example.** E0 = 300 V/m: B0 = 300/(3×10^8) = 10^-6 T.

### 5.3 The electromagnetic spectrum and uses of each band

**Definition.** Ordered range of EM waves by wavelength/frequency.

**Key facts** (long λ to short λ)
1. Radio waves (>0.1 m): communication, broadcasting.
2. Microwaves (0.1 m–1 mm): radar, ovens, satellite.
3. Infrared (1 mm–700 nm): heat, remote controls, physiotherapy, night vision.
4. Visible (700–400 nm).
5. Ultraviolet (400–1 nm): sterilisation, LASIK, detecting forged notes.
6. X-rays (1 nm–10^-3 nm): medical imaging, crystallography.
7. Gamma rays (<10^-3 nm): cancer treatment, nuclear emission.

> **🧠 Mnemonic — EM spectrum (low to high frequency)**
> **Raja Meets Isha, Visits Ultimate X-rays Gym**
> R — Radio
> M — Micro
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma
> *Why it sticks:* reverse the order for wavelength; all travel at c in vacuum.

---

## Unit VI — Optics

### 6.1 Reflection at spherical surfaces, mirror formula

**Definition.** Reflection from curved mirrors; focal length f = R/2.

**Rules / formulas**
- 1/v + 1/u = 1/f (Cartesian sign convention: distances measured from pole; incident direction +). Magnification m = −v/u = h'/h.
- Concave mirror f negative, convex positive.

**Worked example.** Object 30 cm from a concave mirror, f = −10 cm: 1/v = 1/f − 1/u = −1/10 + 1/30 = −2/30 → v = −15 cm (real). m = −(−15)/(−30) = −0.5 (inverted, diminished).

**Common errors.** Sign convention errors.

### 6.2 Refraction, total internal reflection and optical fibres

**Definition.** Bending of light across media; Snell's law n1 sin i = n2 sin r.

**Rules / formulas**
- n = c/v. Critical angle: sin ic = 1/n (denser to rarer, i > ic gives TIR).
- Apparent depth = real depth/n. Diamond ic = 24.4°, large brilliance.
- Optical fibres: core (high n) with cladding (low n), signal by repeated TIR; used in communication, endoscopes.
- Mirage, sparkling diamonds, prism reflectors use TIR.

**Worked example.** n = 1.5: ic = sin^-1 (1/1.5) = 41.8°.

### 6.3 Refraction at spherical surfaces and lenses, lens-maker's formula

**Definition.** Refraction at spherical surface: n2/v − n1/u = (n2 − n1)/R. Thin lens: 1/v − 1/u = 1/f.

**Rules / formulas**
- Lens-maker's: 1/f = (n − 1)(1/R1 − 1/R2) (n relative to the surrounding).
- Convex lens f positive; concave negative; m = v/u.
- Lens in liquid: 1/f = (n_lens/n_liquid − 1)(1/R1 − 1/R2).

**Worked example.** Biconvex lens n = 1.5, R1 = 20 cm, R2 = −20 cm: 1/f = 0.5 × (1/20 + 1/20) = 0.05 → f = 20 cm.

### 6.4 Power, combination of lenses

**Definition.** Power P = 1/f (metres), unit dioptre.

**Rules / formulas**
- Lenses in contact: P = P1 + P2, 1/f = 1/f1 + 1/f2.
- Separated by d: 1/f = 1/f1 + 1/f2 − d/(f1 f2). Magnification m = m1 × m2.

**Worked example.** +10 D and −4 D in contact: P = 6 D, f = 16.7 cm.

### 6.5 Refraction through a prism

**Definition.** Deviation of light through a prism.

**Rules / formulas**
- A = r1 + r2; δ = i + e − A; at minimum deviation i = e, r1 = r2 = A/2.
- n = sin[(A + δm)/2] / sin(A/2). Small angle: δ = (n − 1)A.
- Dispersion: violet deviates most.

**Worked example.** A = 60°, δm = 30°: n = sin 45°/sin 30° = 0.707/0.5 = 1.414.

### 6.6 Microscope and astronomical telescope

**Definition.** Optical instruments for magnifying small / distant objects.

**Rules / formulas**
- Simple microscope: m = 1 + D/f (image at near point, D = 25 cm), D/f (infinity).
- Compound microscope: m = (v0/u0)(1 + D/fe) final at D; at infinity m = (L/f0)(D/fe), L = tube length.
- Astronomical telescope (normal adjustment): m = −f0/fe; tube length f0 + fe. Reflecting telescopes avoid chromatic aberration, give brighter images.

**Worked example.** f0 = 100 cm, fe = 5 cm: m = −20, length 105 cm.

### 6.7 Wavefront and Huygens' principle

**Definition.** A **wavefront** is the locus of points oscillating in phase. Each point on a wavefront acts as a source of secondary wavelets; the envelope gives the new wavefront.

**Key facts**
1. Point source: spherical; far source: plane.
2. Laws of reflection and refraction derived from Huygens' principle; speed in denser medium is smaller (supports wave theory), n = c/v.
3. Frequency unchanged on refraction; wavelength changes λ = λ0/n.

### 6.8 Interference and Young's double-slit

**Definition.** Superposition of two coherent waves giving alternating maxima and minima.

**Rules / formulas**
- Constructive: path difference = nλ; destructive: (n + ½)λ.
- Fringe width β = λ D/d. Position of nth bright: yn = nλD/d.
- Intensity: I = 4 I0 cos²(φ/2); Imax/Imin = (√I1 + √I2)²/(√I1 − √I2)². Intensity ratio = (a1 + a2)²/(a1 − a2)².
- Entire pattern shift with a thin film: shift = (n − 1) t D/d.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10^-7 × 1/10^-3 = 0.6 mm.

**Common errors.** Using sources that are not coherent.

### 6.9 Diffraction at a single slit

**Definition.** Bending of light around obstacles/through slit comparable to λ.

**Rules / formulas**
- Minima: a sinθ = nλ; central maximum width 2λD/a. Secondary maxima much weaker; central maximum is widest and brightest.
- Angular width of central max = 2λ/a.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: width = 2 × 5×10^-7 × 1/2×10^-4 = 5 mm.

### 6.10 Resolving power

**Definition.** Ability of an instrument to distinguish two close objects.

**Rules / formulas**
- Telescope: limit of resolution Δθ = 1.22 λ/D; resolving power = D/(1.22 λ).
- Microscope: minimum separation d = 1.22 λ/(2 n sinβ); RP = 2 n sinβ/(1.22 λ).
- Larger aperture and shorter λ improve resolution.

### 6.11 Polarisation and Brewster's law

**Definition.** Restriction of light vibrations to a single plane; shows transverse nature.

**Rules / formulas**
- Malus' law: I = I0 cos²θ. Unpolarised through polaroid: I = I0/2.
- Brewster's law: tan ip = n; reflected and refracted rays are perpendicular (ip + r = 90°); reflected light fully polarised.
- Polaroid uses: sunglasses, 3D films, LCD.

**Worked example.** Glass n = 1.73: ip = tan^-1 1.73 = 60°.

**Common errors.** Saying sound can be polarised; longitudinal waves cannot.

---

## Unit VII — Dual Nature of Radiation and Matter

### 7.1 Photoelectric effect, Hertz and Lenard observations

**Definition.** Emission of electrons from a metal surface when light of suitable frequency falls on it (Hertz 1887; Hallwachs, Lenard studied).

**Key facts**
1. Emission is instantaneous (<10^-9 s).
2. Threshold frequency ν0: no emission below it, however intense.
3. Photocurrent ∝ intensity (above ν0); stopping potential V0 depends on frequency, not intensity; max K.E. ∝ frequency.
4. Wave theory fails to explain these.

**Common errors.** Thinking increased intensity raises K.E. of electrons.

### 7.2 Einstein's photoelectric equation

**Definition.** hν = φ0 + K_max: photon energy = work function + max kinetic energy.

**Rules / formulas**
- K_max = hν − φ0 = e V0; φ0 = hν0; h = 6.63 × 10^-34 J s; 1 eV = 1.6 × 10^-19 J.
- V0 vs ν is a straight line; slope h/e; intercept on ν axis = ν0.
- Energy of photon E = hc/λ = 12400/λ(Å) eV.

**Worked example.** λ = 4000 Å on metal φ0 = 2.1 eV: E = 12400/4000 = 3.1 eV; K_max = 1.0 eV; V0 = 1.0 V.

### 7.3 Particle nature of light

**Definition.** Light consists of photons, each of energy hν and momentum p = h/λ = hν/c.

**Key facts**
1. Photon rest mass zero; speed c; energy E = hν = mc² (equivalent mass).
2. Intensity ∝ number of photons per second. Photon-electron collisions are one-to-one.
3. Compton effect also supports particle nature.

### 7.4 Matter waves and the de Broglie relation

**Definition.** Particles have wave nature: λ = h/p = h/(mv).

**Rules / formulas**
- Charged particle accelerated through V: λ = h/√(2 m q V); electron: λ = 12.27/√V Å.
- Davisson–Germer experiment (Ni crystal) confirmed electron diffraction.
- Thermal neutrons: λ = h/√(3 m k T).

**Worked example.** Electron at 150 V: λ = 12.27/√150 = 1.0 Å.

**Common errors.** Believing macroscopic bodies show visible wave behaviour; λ is too small.

---

## Unit VIII — Atoms and Nuclei

### 8.1 Alpha-particle scattering and Rutherford's model

**Definition.** Geiger–Marsden experiment: α-particles on gold foil.

**Key facts**
1. Most pass undeflected (atom largely empty); few deflect at large angles; ~1 in 8000 returns (>90°).
2. Conclusion: atom has a tiny, dense, positively charged nucleus (~10^-15 m) with electrons orbiting.
3. Impact parameter b = (k Z e² cot(θ/2))/(K); distance of closest approach r0 = 2kZe²/K.
4. Limitations: could not explain stability, line spectra.

**Worked example.** 5.5 MeV α on gold (Z = 79): r0 = 9×10^9 × 2 × 79 × (1.6×10^-19)² / (5.5 × 1.6×10^-13) ≈ 4.1 × 10^-14 m.

### 8.2 Bohr model and energy levels

**Definition.** Postulates: stationary orbits, quantised angular momentum L = nh/2π, radiation on transitions hν = Ei − Ef.

**Rules / formulas**
- rn = n² × 0.529 Å / Z; vn = (2.18×10^6 / n) Z m/s; En = −13.6 Z²/n² eV.
- Ground state −13.6 eV (ionisation energy), first excited −3.4 eV.
- Ratio r ∝ n², v ∝ 1/n, E ∝ 1/n², T ∝ n³.

**Worked example.** Energy to excite H from n = 1 to n = 3: 13.6 (1 − 1/9) = 12.1 eV.

### 8.3 Hydrogen spectrum

**Definition.** Line spectrum from transitions: 1/λ = R (1/nf² − 1/ni²), R = 1.097 × 10^7 m^-1.

**Key facts**
1. Lyman (nf = 1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4, IR), Pfund (5, IR).
2. Series limit: ni = ∞. Number of lines from n to ground = n(n−1)/2.
3. Balmer first line (Hα) λ = 6563 Å; longest λ of Balmer: 36/(5R).

**Worked example.** Longest Lyman line (2→1): 1/λ = R (1 − 1/4) = 3R/4 → λ = 4/(3 × 1.097×10^7) = 1215 Å.

> **🧠 Mnemonic — hydrogen series**
> **Lyman-Balmer-Paschen-Brackett-Pfund**
> L — Lyman, UV, to n = 1
> B — Balmer, visible, to n = 2
> P — Paschen, IR, to n = 3
> B — Brackett, IR, n = 4
> P — Pfund, IR, n = 5
> *Why it sticks:* "Larger Boys Prefer Big Pies" (alphabetic order of n = 1…5; only Balmer is visible).

### 8.4 Composition and size of the nucleus

**Definition.** Nucleus contains protons (Z) and neutrons (N); A = Z + N.

**Key facts**
1. Isotopes: same Z; isobars: same A; isotones: same N.
2. Atomic mass unit: 1 u = 1/12 mass of C-12 = 1.66 × 10^-27 kg = 931.5 MeV/c².
3. Radius R = R0 A^(1/3), R0 = 1.2 fm; density about 2.3 × 10^17 kg/m³, independent of A.
4. Nuclear force: strong, short-range (~fm), charge independent, saturated.

**Worked example.** R for A = 64: 1.2 × 4 = 4.8 fm.

> **🧠 Mnemonic — isotope, isobar, isotone**
> **Isotope = same Z; Isobar = same A; Isotone = same N**
> P — isoTOPE: same protons (Topmost number Z)
> A — isoBAR: same Atomic mass number
> N — isoTONe: same Neutron number
> *Why it sticks:* the vowels/letters hint: "p" in isotoPe, "a" in isobAr, "n" in isotoNe.

### 8.5 Mass–energy relation, mass defect and binding energy per nucleon

**Definition.** E = mc². **Mass defect** Δm = [Z mp + (A − Z) mn] − M_nucleus. **Binding energy** BE = Δm × 931.5 MeV.

**Key facts**
1. BE per nucleon peaks about 8.75 MeV near A ≈ 56 (Fe); ~7.6 MeV for U-238; low for light nuclei (He-4 7.07 MeV).
2. Higher BE/nucleon = more stable.

**Worked example.** Deuteron: mp 1.007825 + mn 1.008665 − 2.014102 = 0.002388 u → BE = 2.22 MeV, 1.11 MeV/nucleon.

**Common errors.** Using atomic mass vs nuclear mass inconsistently (electron masses cancel with hydrogen atom masses).

### 8.6 Nuclear fission and fusion

**Definition.** **Fission:** heavy nucleus splits (U-235 + n → Ba + Kr + 3n + ~200 MeV). **Fusion:** light nuclei combine (4 1H → He + 2e+ + 2ν + 26 MeV; the energy source of stars).

**Key facts**
1. Chain reaction: multiplication factor k; k = 1 controlled (reactor, moderator: heavy water/graphite; control rods: cadmium/boron), k > 1 bomb.
2. Fusion needs ~10^7–10^8 K (overcome Coulomb barrier); controlled fusion not yet achieved on large scale.
3. Radioactivity: N = N0 e^(−λt); T½ = 0.693/λ; mean life τ = 1/λ; activity A = λN.

**Worked example.** T½ = 10 days; after 30 days fraction left = (1/2)³ = 1/8.

---

## Unit IX — Electronic Devices

### 9.1 Energy bands in conductors, semiconductors and insulators

**Definition.** Energy levels of a solid merge into valence band (VB) and conduction band (CB), separated by the forbidden gap Eg.

**Key facts**
1. Conductors: bands overlap or partly filled (Eg ≈ 0).
2. Semiconductors: Eg < 3 eV (Ge 0.67 eV, Si 1.1 eV).
3. Insulators: Eg > 3 eV (diamond ~5.4 eV).

### 9.2 Intrinsic and extrinsic semiconductors

**Definition.** **Intrinsic:** pure; ne = nh = ni. **Extrinsic:** doped.

**Key facts**
1. n-type: pentavalent donors (P, As, Sb); majority electrons; donor level just below CB.
2. p-type: trivalent acceptors (B, Al, In); majority holes; acceptor level just above VB.
3. Mass action: ne nh = ni². Conductivity: σ = e (ne μe + nh μh). Resistance of semiconductor falls with temperature.
4. Both n- and p-type are electrically neutral.

> **🧠 Mnemonic — dopants**
> **Penta → n, Tri → p**
> N — Pentavalent gives n-type (extra electron)
> P — Trivalent gives p-type (holes)
> *Why it sticks:* "Pen-ta N, Tri-P" — more electrons, negative.

### 9.3 p–n junction, diode under bias, I–V characteristics

**Definition.** Junction of p and n regions; diffusion creates a depletion layer and barrier potential (Si 0.7 V, Ge 0.3 V).

**Key facts**
1. Forward bias (p to +): barrier reduced, current rises exponentially after knee voltage (mA).
2. Reverse bias: barrier increased, small leakage current (μA) from minority carriers; breakdown at high voltage.
3. Dynamic resistance rd = ΔV/ΔI.

**Common errors.** Saying no current flows in reverse bias.

### 9.4 Diode as a rectifier

**Definition.** Converts AC to DC by conducting in one direction.

**Key facts**
1. Half-wave: one diode; output frequency = input f; ripple frequency f.
2. Full-wave: two diodes (centre-tap) or bridge of four; output ripple frequency 2f.
3. Filter capacitor smooths the output.
4. Efficiency: half-wave 40.6%, full-wave 81.2% (ideal).

**Worked example.** Input 50 Hz full-wave: output ripple 100 Hz.

### 9.5 Special-purpose diodes — LED, photodiode, solar cell, Zener diode and its use as a voltage regulator

**Definition.** Diodes designed for specific functions.

**Key facts**
1. LED: forward-biased heavily doped p–n junction emitting light by recombination; Eg determines colour (GaAs IR; GaP red/green). Low power, fast, long life.
2. Photodiode: operated in reverse bias; reverse current rises with light intensity; used as detector.
3. Solar cell: unbiased; no external bias; generates emf (~0.5 V) by photovoltaic effect; materials Si, GaAs.
4. Zener: heavily doped, reverse breakdown sharp at Zener voltage Vz; Zener diode as regulator: in reverse bias with series resistance Rs; output fixed at Vz despite input/load changes.
5. Regulator: I_total = (Vin − Vz)/Rs; Iz = I_total − I_load.

**Worked example.** Vin = 15 V, Vz = 9 V, Rs = 600 Ω, RL = 1.5 kΩ: I = 6/600 = 10 mA; IL = 9/1500 = 6 mA; Iz = 4 mA.

> **🧠 Mnemonic — bias of special diodes**
> **L-F, P-R, S-N, Z-R**
> L — LED: forward
> P — Photodiode: reverse
> S — Solar cell: no bias
> Z — Zener: reverse (breakdown)
> *Why it sticks:* "Light Forward, Photo Reverse, Solar None, Zener Reverse".

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | charging methods | F-C-I | F — Friction; C — Conduction (contact); I — Induction |
| 2 | field from symmetric charge distributions | L-P-S: 1/r, constant, 1/r² | L — Line: λ/(2πε0 r); P — Plane: σ/(2ε0) (independent of distance); S — Sphere: kq/r² |
| 3 | capacitors vs resistors | C is the opposite of R | Series C: reciprocal rule (like parallel resistors); Parallel C: simple sum (like series resistors) |
| 4 | resistor colour code | B B ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 5 | Fleming's left-hand rule (motor) | FBI | F — Thumb = Force (motion); B — Forefinger = magnetic field B; I — Middle finger = current I |
| 6 | magnetic materials | D-P-F: − small, + small, + large | D — Dia: negative, repelled; P — Para: small positive; F — Ferro: large positive |
| 7 | phase relation | CIVIL | C I V — in a Capacitor, I leads V; V I L — in an inductor (L), V leads I |
| 8 | EM spectrum (low to high frequency) | Raja Meets Isha, Visits Ultimate X-rays Gym | R — Radio; M — Micro; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma |
| 9 | hydrogen series | Lyman-Balmer-Paschen-Brackett-Pfund | L — Lyman, UV, to n = 1; B — Balmer, visible, to n = 2; P — Paschen, IR, to n = 3; B — Brackett, IR, n = 4; P — Pfund, IR, n = 5 |
| 10 | isotope, isobar, isotone | Isotope = same Z; Isobar = same A; Isotone = same N | P — isoTOPE: same protons (Topmost number Z); A — isoBAR: same Atomic mass number; N — isoTONe: same Neutron number |
| 11 | dopants | Penta → n, Tri → p | N — Pentavalent gives n-type (extra electron); P — Trivalent gives p-type (holes) |
| 12 | bias of special diodes | L-F, P-R, S-N, Z-R | L — LED: forward; P — Photodiode: reverse; S — Solar cell: no bias; Z — Zener: reverse (breakdown) |

---

## Sources

Parent syllabus: `../DL_Class-12_Science-PCB.md`. NCERT Class XII textbook(s) as listed above; CBSE Senior Secondary Curriculum 2026-27.
