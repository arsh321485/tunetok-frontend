---
notes_for: school|GJ|Class-12|Science-PCB
board: GSEB
level: Class 12 (Senior Secondary / Board) — Science Group B (PCB)
subject: Physics
textbook: Physics Part 1 and Part 2, GSSTB (NCERT-derived), Standard 12
session: 2026-27
units_covered: 9
mnemonic_count: 16
last_written: 2026-10-16
---

# GSEB Class 12 — Physics: Complete Study Notes

*Based on the syllabus in `../GJ_Class-12_Science-PCB.md` §3.2 · Textbook: **Physics Part 1 & 2**, GSSTB (NCERT-derived)*

## How to use these notes

`##` = unit, `###` = chapter, `####` = every sub-topic in the syllabus table, in order. Each chapter ends with a worked example and common errors. Mnemonics are marked 🧠 and collected in the Master List at the end. Constants used: k = 9 × 10⁹ N m² C⁻², ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻², e = 1.6 × 10⁻¹⁹ C, μ₀ = 4π × 10⁻⁷ T m A⁻¹, c = 3 × 10⁸ m s⁻¹, h = 6.63 × 10⁻³⁴ J s.

---

## Unit I — Electrostatics

### 1.1 Electric Charges and Fields

#### Charge, conservation and quantisation
**Definition.** **Electric charge** is the property of matter due to which it experiences a force in an electric field. Two kinds: positive and negative; like charges repel, unlike attract.
**Key facts**
1. **Conservation**: the total charge of an isolated system is constant.
2. **Quantisation**: q = ne, n an integer, e = 1.6 × 10⁻¹⁹ C.
3. **Additivity**: total charge is the algebraic sum. SI unit coulomb (C).
4. Conductors have free electrons; insulators do not. Charging by friction, conduction, induction.

#### Coulomb's law
**Rule.** F = k q₁q₂ / r², k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻². Force acts along the line joining the charges. In a medium: F = q₁q₂ / (4πε₀ε_r r²). Obeys Newton's third law. Inverse-square.

#### Superposition
Net force on a charge due to many charges = **vector sum** of forces from each charge, each unaffected by the others. F = F₁ + F₂ + … .

#### Electric field and field lines
**Definition.** **Electric field** E = F/q₀ (limit q₀ → 0) in N C⁻¹ or V m⁻¹. For a point charge, E = kq/r², directed away from +q.
**Field-line properties:** start on + and end on −; never cross; tangent gives direction of E; closer lines = stronger field; no closed loops; lines are normal to a conductor's surface; contract longitudinally, expand laterally.

#### Electric dipole
1. **Dipole**: two equal and opposite charges ±q separated by 2a. **Dipole moment** p = q(2a), vector from − to +; unit C m.
2. **Axial point**: E = 2kp / r³ (for r ≫ a), along p. **Equatorial point**: E = −kp / r³ (opposite p).
3. Field of dipole falls as 1/r³ (point charge as 1/r²).

#### Torque on a dipole
In a uniform field, net force = 0, **torque τ = p × E**, magnitude pE sin θ. Potential energy U = −pE cos θ. Stable equilibrium θ = 0; unstable θ = 180°.

#### Electric flux
**Definition.** **Flux** Φ = E·A = EA cos θ (N m² C⁻¹ or V m); a scalar. For a closed surface, outward flux is positive.

#### Gauss's theorem and applications
**Statement.** Total flux through a closed surface = q_enclosed/ε₀.
**Applications**
1. **Infinite line charge** (λ per length): E = λ / (2πε₀ r).
2. **Infinite plane sheet** (σ): E = σ / (2ε₀), independent of distance.
3. **Thin spherical shell** (R, charge q): outside E = kq/r²; on surface E = σ/ε₀; inside E = 0.
4. **Charged conducting plates / near conductor surface**: E = σ/ε₀.

> **🧠 Mnemonic — Gauss's law results**
> **"Line 2π, Sheet 2, Shell 1/r²-then-zero"**
> Line: E = λ/2πε₀r (∝ 1/r)
> Sheet: E = σ/2ε₀ (constant)
> Shell: kq/r² outside, 0 inside
> *Why it sticks:* the factors 2π, 2 and 0 are the three shapes' signatures.

**Worked example.** Two charges 3 μC and −3 μC are 10 cm apart. Force? F = 9×10⁹ × (3×10⁻⁶)² / (0.1)² = 9×10⁹ × 9×10⁻¹² / 10⁻² = **8.1 N**, attractive.
**Common errors.** Using r in cm; forgetting vector addition; using E = kq/r² for a dipole; putting E = σ/ε₀ for a non-conducting sheet (use σ/2ε₀); treating flux as vector.

### 1.2 Electrostatic Potential and Capacitance

#### Electric potential
**Definition.** **Potential** V at a point = work done per unit positive test charge in bringing it from infinity to that point. V = W/q; unit volt = J C⁻¹. Potential difference V_AB = W_AB/q. **E = −dV/dr.**

#### Potential due to a point charge, dipole and system of charges
1. Point charge: V = kq / r (scalar, sign of q).
2. Dipole axial: V = kp / r²; equatorial: V = 0.
3. System: V = Σ kqᵢ/rᵢ (algebraic sum).

#### Equipotential surfaces
Surface with constant V; **no work** to move along it; E is always **perpendicular** to it; for a point charge they are concentric spheres; for a uniform field, parallel planes; the surface of a conductor is equipotential.

#### Potential energy
Potential energy of two charges U = kq₁q₂/r; for a system of charges, sum over pairs. In an external field, U = qV.

#### Conductors, dielectrics and polarisation
1. **Conductor in electrostatics**: E = 0 inside; net charge only on the surface; E at the surface normal; potential constant; **electrostatic shielding**.
2. **Dielectric**: insulating; **polarisation** is the induced dipole moment per volume; polar (H₂O) and non-polar (CO₂, N₂) molecules. An external field induces a reduced net field E = E₀ − E_p, **E = E₀/K**; **K = dielectric constant**.

#### Capacitance
**Definition.** **C = Q/V**; unit **farad** (F = C V⁻¹). Depends on geometry and the medium.

#### Parallel-plate capacitor
C₀ = ε₀A/d (air); with a dielectric C = Kε₀A/d; with a metal slab of thickness t: C = ε₀A / (d − t); with a dielectric slab of thickness t: C = ε₀A / (d − t + t/K).

#### Series and parallel
**Series**: 1/C = 1/C₁ + 1/C₂ + … (same Q). **Parallel**: C = C₁ + C₂ + … (same V). (Opposite to resistors.)

#### Energy stored
U = ½CV² = ½QV = Q²/2C; **energy density** u = ½ε₀E².

> **🧠 Mnemonic — capacitors vs resistors**
> **"Capacitors Cross-over"**
> Capacitors in parallel add (like resistors in series)
> Capacitors in series reciprocate (like resistors in parallel)
> *Why it sticks:* capacitors are the "mirror image" of resistors.

**Worked example.** Two capacitors 2 μF and 4 μF in series across 12 V. C_eq = (2×4)/(2+4) = 4/3 μF; Q = C_eq V = 16 μC; V₁ = Q/C₁ = 8 V; V₂ = 4 V; U = ½ × (4/3×10⁻⁶) × 144 = **96 μJ**.
**Common errors.** Adding series capacitors directly; using V = kq/r² ; saying E zero implies V zero (a conductor's inside has E = 0 but V ≠ 0); forgetting K changes C only when the dielectric is inserted.

---

## Unit II — Current Electricity

### 2.1 Current Electricity

#### Drift velocity, mobility
1. **Current** I = dq/dt (A). **Drift velocity** v_d = average velocity of electrons in an E field: v_d = eEτ/m (τ relaxation time). **I = n e A v_d**.
2. **Mobility** μ = v_d/E (m² V⁻¹ s⁻¹) = eτ/m.

#### Ohm's law
**V = IR** for ohmic conductors at constant temperature; R = ρl/A. Microscopic form: **J = σE**.

#### Resistivity and conductivity
**ρ = m / (n e² τ)**, σ = 1/ρ; units Ω m and S m⁻¹. ρ depends on material and temperature, not geometry.

#### Temperature dependence
1. Metals: ρ increases with T, ρ_T = ρ₀[1 + α(T − T₀)]; α positive.
2. Semiconductors: ρ decreases with T (α negative); insulators very high.
3. Alloys (nichrome, manganin, constantan): high ρ and small α — used for standard resistors/heating.

#### Energy and power
**Heat H = I²Rt = V²t/R** (Joule). **P = VI = I²R = V²/R.** Commercial unit: kWh = 3.6 × 10⁶ J.

#### Combinations
**Series**: R = R₁ + R₂ + … (same I). **Parallel**: 1/R = 1/R₁ + 1/R₂ + … (same V).

#### EMF and internal resistance
Cell EMF ε = V + Ir; terminal voltage **V = ε − Ir** (discharging), V = ε + Ir (charging). **r = (ε/V − 1)R**. Cells in series: ε_eq = Σε, r_eq = Σr; in parallel (identical): ε same, r/n.

#### Kirchhoff's rules
1. **Junction rule (KCL)**: ΣI at a junction = 0 (conservation of charge).
2. **Loop rule (KVL)**: Σ(ΔV) around a closed loop = 0 (conservation of energy).

> **🧠 Mnemonic — Kirchhoff's rules**
> **"J-Charge, L-Energy"**
> Junction rule — conservation of charge
> Loop rule — conservation of energy
> *Why it sticks:* J for Junction pairs with charge; L for Loop pairs with energy.

#### Wheatstone bridge
Balanced when **P/Q = R/S** (no galvanometer current).

#### Metre bridge
Application of Wheatstone: **X = R (100 − l)/l**; l = balancing length measured from the end where R is connected; specific resistance ρ = X πr²/L.

#### Potentiometer
Wire of uniform cross-section with a steady current; **potential gradient k = V/L**. Compares EMFs: **ε₁/ε₂ = l₁/l₂**; internal resistance **r = R(l₁ − l₂)/l₂**. Advantage: draws no current at null point, measures EMF accurately.

> **🧠 Mnemonic — colour code for resistors**
> **"B B ROY of Great Britain had a Very Good Wife"** (standard) — Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.
> *Why it sticks:* the first letters of the sentence are the colours in value order. (Tolerance bands: gold 5%, silver 10%.)

**Worked example.** A 12 V battery with internal resistance 1 Ω drives a 5 Ω resistor. I = 12/(5+1) = 2 A; terminal V = 12 − 2×1 = 10 V; power in load = I²R = 20 W.
**Common errors.** Taking v_d as the speed of the signal; using V = ε in the presence of r; forgetting sign conventions for KVL; wrong end in the metre-bridge formula.

---

## Unit III — Magnetic Effects

### 3.1 Moving Charges and Magnetism

#### Biot–Savart law
**dB = (μ₀/4π) · I dl sin θ / r²**; vector form dB = (μ₀/4π) I dl × r̂ / r². Fields: **circular loop centre** B = μ₀I/2R (N turns: μ₀NI/2R); **on axis** B = μ₀IR² / [2(R² + x²)^{3/2}]; **straight infinite wire** B = μ₀I/2πr.

#### Ampere's circuital law
∮ B·dl = μ₀ I_enclosed. Applications: **solenoid** B = μ₀nI inside (n turns per unit length); **toroid** B = μ₀NI/2πr.

#### Force on a moving charge
**Lorentz force**: **F = q(E + v × B)**; magnetic part F = qvB sin θ, perpendicular to v, does no work. Circular path radius r = mv/qB; period T = 2πm/qB; frequency independent of speed.

#### Cyclotron
Accelerates charged particles by an oscillating electric field across the dees and magnetic field curving paths. **Cyclotron frequency** ν = qB/2πm; K.E. = q²B²r²/2m. Fails at relativistic speeds; not for neutrons or electrons.

#### Force on a conductor
**F = I l × B**; magnitude BIl sin θ.

#### Force between parallel currents
**F/l = μ₀ I₁I₂ / 2πd**; parallel currents attract, antiparallel repel. **Definition of the ampere**: 1 A is the current in two infinite parallel wires 1 m apart giving 2 × 10⁻⁷ N m⁻¹.

#### Torque on a loop
**τ = NIAB sin θ** = m × B, m = NIA (magnetic moment).

#### Moving coil galvanometer and its conversion
1. **Principle**: torque on a current loop in a radial magnetic field; **NIAB = kφ**; I = (k/NAB)φ; **current sensitivity** φ/I = NAB/k; **voltage sensitivity** = NAB/(kR).
2. **Ammeter**: shunt **S = I_g G /(I − I_g)** in parallel.
3. **Voltmeter**: series resistance **R = V/I_g − G**.

> **🧠 Mnemonic — direction of force (Fleming's left-hand rule)**
> **"FBI" — Force, B-field, Current**
> Thumb — Force (Motion); First finger — B (Field); Second finger — I (Current)
> *Why it sticks:* "FBI" lists thumb, first, second finger — for motors use the left hand.

**Worked example.** A galvanometer G = 50 Ω with I_g = 5 mA is converted to a 0–5 A ammeter. S = (0.005 × 50)/(5 − 0.005) = 0.25/4.995 ≈ **0.05 Ω** in parallel.
**Common errors.** Saying magnetic force changes kinetic energy; wrong direction for negative charges; mixing shunt (parallel) with series resistance for voltmeter.

### 3.2 Magnetism and Matter

#### Magnetic dipole moment
**m = NIA** for a current loop; for a bar magnet m = pole strength × length. Torque τ = m × B; potential energy U = −m·B. **Gauss's law of magnetism**: net flux through any closed surface = 0 (no monopoles).

#### Bar magnet as an equivalent solenoid
Magnetic field at an **axial** point: B = (μ₀/4π) 2m/r³; at **equatorial** point: B = (μ₀/4π) m/r³ (opposite m). A current-carrying solenoid's field resembles a bar magnet's; field lines are continuous closed loops.

#### Earth's magnetism
Elements: **declination (θ_D)**, **dip/inclination (δ)**, **horizontal component H = B_E cos δ**; tan δ = V/H; B_E = √(H² + V²). At the magnetic equator δ = 0, at poles δ = 90°.

#### Para-, dia- and ferromagnetism
| Type | χ | μ_r | Behaviour | Examples |
|---|---|---|---|---|
| **Diamagnetic** | small, negative | slightly <1 | repelled; moves to weaker field | Bi, Cu, Pb, water, NaCl |
| **Paramagnetic** | small, positive (∝ 1/T, **Curie's law**) | slightly >1 | weakly attracted | Al, Na, Ca, O₂ |
| **Ferromagnetic** | large, positive | ≫1 | strongly attracted; domains; **Curie temperature** | Fe, Co, Ni |

#### Magnetisation, susceptibility, permeability
**Magnetisation** M = m_net/V; **B = μ₀(H + M)**; **χ = M/H**; **μ_r = 1 + χ**; **μ = μ₀μ_r**.

#### Hysteresis
B–H loop of a ferromagnet: **retentivity** (remanence), **coercivity**. **Soft iron**: small coercivity, small loop area → electromagnets, transformer cores. **Steel**: large coercivity and retentivity → permanent magnets. Loop area = energy loss per cycle.

> **🧠 Mnemonic — para/dia/ferro**
> **"Dia Departs, Para Pulls, Ferro Fixes"**
> Diamagnetic — repelled (χ negative)
> Paramagnetic — weakly pulled
> Ferromagnetic — strongly pulled and retained
> *Why it sticks:* the verbs match the behaviour.

**Worked example.** A bar magnet of m = 2 A m² — field at axial distance 0.2 m: B = 10⁻⁷ × 2 × 2 / (0.2)³ = 4×10⁻⁷/8×10⁻³ = **5 × 10⁻⁵ T**.
**Common errors.** Saying monopoles can be isolated; mixing dip with declination; assigning ferro-behaviour above the Curie temperature.

---

## Unit IV — EMI and AC

### 4.1 Electromagnetic Induction

#### Faraday's laws
**Magnetic flux** Φ = B·A = BA cos θ (weber). **Faraday's law**: induced emf **ε = −N dΦ/dt**.

#### Lenz's law
The induced current's direction opposes the change in flux that produced it (the minus sign) — a consequence of **conservation of energy**.

#### Eddy currents
Circulating currents induced in bulk conductors by changing flux. **Uses**: electromagnetic damping, induction furnace, magnetic braking. **Reduced** by laminating the core.

#### Self and mutual inductance
1. **Self-inductance** Φ = LI; ε = −L dI/dt; solenoid **L = μ₀n²Al**; energy U = ½LI²; unit henry.
2. **Mutual inductance** Φ₂ = MI₁; ε₂ = −M dI₁/dt; for coaxial solenoids M = μ₀n₁n₂πr₁²l.

#### Motional EMF
Rod of length l moving with v perpendicular to B: **ε = Blv**; current I = Blv/R; force F = B²l²v/R.

> **🧠 Mnemonic — Fleming's right-hand rule**
> **"Generator = Right, Motor = Left"** — right-hand rule gives direction of induced current (thumb motion, forefinger field, middle finger current)
> *Why it sticks:* Generators are "right" (correct output), motors are "left".

**Worked example.** A 0.5 m rod moves at 4 m/s in B = 0.2 T perpendicular: ε = 0.2 × 0.5 × 4 = **0.4 V**.
**Common errors.** Ignoring the sign in Lenz's law; using ε = Blv when v is parallel to B; forgetting N in coils.

### 4.2 Alternating Current

#### Peak and RMS values
**V = V₀ sin ωt**; I_rms = I₀/√2 ≈ 0.707 I₀; V_rms = V₀/√2; mean over a full cycle is zero. India's mains: 230 V (rms), 50 Hz.

#### Reactance and impedance
**X_L = ωL**, **X_C = 1/ωC**; resistor in phase, inductor: current **lags** V by 90°, capacitor: current **leads** by 90°. **Z = √[R² + (X_L − X_C)²]**; tan φ = (X_L − X_C)/R.

#### LC oscillations
Energy oscillates between capacitor (electric) and inductor (magnetic); **ω₀ = 1/√(LC)**; total energy constant (ideal, no resistance).

#### LCR series circuit, phasor diagram, resonance
**Resonance**: X_L = X_C, **ω₀ = 1/√(LC)**, Z = R (minimum), current maximum, φ = 0. **Quality factor Q = ω₀L/R = 1/(ω₀CR)**; sharpness of resonance.

#### Power and wattless current
**P = V_rms I_rms cos φ**; **power factor** cos φ = R/Z. For a pure L or C, cos φ = 0 → **wattless current**.

#### AC generator and transformer
1. **AC generator**: coil rotating in a magnetic field, **ε = NBAω sin ωt**.
2. **Transformer** (mutual induction): **V_s/V_p = N_s/N_p = I_p/I_s** (ideal). Step-up N_s > N_p. Losses: copper, iron (eddy and hysteresis), flux leakage, humming. Efficiency = P_out/P_in.

> **🧠 Mnemonic — phase in AC circuits**
> **"CIVIL"**
> C — in a capacitor, I leads V
> V — voltage
> I — current
> L — in an inductor, V leads I
> *Why it sticks:* "CIVIL" reads C-I-V (current leads in C) and V-I-L (voltage leads in L).

**Worked example.** L = 0.1 H, C = 10 μF, R = 10 Ω: ω₀ = 1/√(0.1 × 10⁻⁵) = 1/√(10⁻⁶) = 1000 rad/s; f₀ ≈ 159 Hz; Q = ω₀L/R = 1000×0.1/10 = **10**.
**Common errors.** Using peak value in power; forgetting cos φ; saying capacitor passes DC; thinking a transformer works with DC.

---

## Unit V — EM Waves

### 5.1 Electromagnetic Waves

#### Displacement current
**I_d = ε₀ dΦ_E/dt**, Maxwell's addition, so that Ampere's law becomes ∮B·dl = μ₀(I_c + I_d), ensuring continuity of current in a charging capacitor.

#### Characteristics of EM waves
Produced by accelerating charges; **c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹**; E/B = c; need no medium; carry energy and momentum; **Hertz** (1887) produced them; **Maxwell** predicted them. In a medium v = c/n.

#### Transverse nature
E and B oscillate **perpendicular to each other and to the direction of propagation** (E × B along propagation); in phase.

#### Electromagnetic spectrum and uses
| Wave | Approx. wavelength | Source / use |
|---|---|---|
| **Radio** | > 0.1 m | radio, TV, mobile (oscillating circuits) |
| **Microwave** | 1 mm – 0.1 m | radar, **microwave ovens** (klystron/magnetron) |
| **Infrared** | 700 nm – 1 mm | heat waves, remote controls, physiotherapy |
| **Visible** | 400–700 nm | vision |
| **Ultraviolet** | 1 nm – 400 nm | sterilisation, LASIK (ozone layer absorbs) |
| **X-rays** | 10⁻³ nm – 1 nm | medical imaging (Roentgen) |
| **Gamma rays** | < 10⁻³ nm | nuclear decay, cancer therapy |

> **🧠 Mnemonic — EM spectrum, low to high frequency**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma
> *Why it sticks:* a rhyming mini-story of the seven bands in frequency order.

**Worked example.** λ of a 3 GHz wave = c/f = 3×10⁸/3×10⁹ = **0.1 m** (microwave).
**Common errors.** Saying EM waves need a medium; mixing wavelength and frequency order; saying E and B are 90° out of phase.

---

## Unit VI — Optics

### 6.1 Ray Optics and Optical Instruments

#### Spherical mirrors
**Mirror formula**: **1/v + 1/u = 1/f**, f = R/2; **magnification m = −v/u**; new Cartesian sign convention (distances from pole; incident-direction positive). Concave f < 0.

#### Refraction
**Snell's law**: **n₁ sin i = n₂ sin r**; n = c/v; **apparent depth** = real depth/n; **refraction at spherical surface**: n₂/v − n₁/u = (n₂ − n₁)/R.

#### Total internal reflection, optical fibres
**TIR** when light goes from denser to rarer medium and angle of incidence exceeds **critical angle** sin i_c = n₂/n₁ (= 1/n). Applications: **optical fibres** (core and cladding, communication, endoscopy), prisms, diamond brilliance, mirage.

#### Lenses, lens maker's formula
**Thin-lens formula**: **1/v − 1/u = 1/f**; **lens maker's formula**: **1/f = (n − 1)(1/R₁ − 1/R₂)** (n = relative refractive index); **magnification m = v/u**.

#### Power and combinations
**P = 1/f** (f in metres; unit dioptre). Thin lenses in contact: **P = P₁ + P₂**, 1/f = 1/f₁ + 1/f₂.

#### Prism
**Angle of deviation** δ = i + e − A; at minimum deviation **n = sin[(A + δ_m)/2] / sin(A/2)**; for a thin prism δ = (n − 1)A. Dispersion: violet deviates most.

#### Microscope and telescope
1. **Compound microscope**: m = (L/f_o)(D/f_e) with final image at near point m = (L/f_o)(1 + D/f_e); D = 25 cm.
2. **Astronomical telescope** (normal adjustment): **m = f_o/f_e**, length f_o + f_e. Reflecting telescopes avoid chromatic aberration.

> **🧠 Mnemonic — sign convention**
> **"Right and Up are positive, Left and Down are negative"** — origin at the pole/optical centre; light travels left to right.
> *Why it sticks:* the coordinate-geometry rule everyone already knows.

**Worked example.** A convex lens of f = 10 cm, object at 15 cm (u = −15): 1/v = 1/f + 1/u = 1/10 − 1/15 = 1/30, v = **+30 cm**; m = v/u = −2 (real, inverted, twice).
**Common errors.** Not applying the sign convention; using R₂ positive for biconvex; confusing mirror m = −v/u with lens m = v/u; treating P in cm.

### 6.2 Wave Optics

#### Huygens' principle
Every point on a wavefront is a source of **secondary wavelets**; new wavefront is the tangential envelope. It explains reflection and refraction (**refractive index n = v₁/v₂ = sin i / sin r**; frequency unchanged, λ and v change).

#### Young's double-slit experiment and fringe width
**Coherent** sources; **path difference** Δ = d sin θ ≈ yd/D. Bright fringes Δ = nλ, dark Δ = (n + ½)λ. **Fringe width β = λD/d** (equal for bright and dark); intensity I = 4I₀cos²(φ/2); I_max/I_min = (√I₁ + √I₂)²/(√I₁ − √I₂)². Coherence is essential.

#### Diffraction at a single slit
Central maximum (width 2λD/a, twice others); minima at **a sin θ = nλ**; secondary maxima weaker. Fresnel distance z_F = a²/λ. Diffraction limits resolving power.

#### Polarisation, Brewster's law, Polaroids
1. Light is **transverse**: polarised when vibrations restricted to one plane (polarisation proves transverse nature). **Malus's law**: I = I₀cos²θ; unpolarised → polariser: I = I₀/2.
2. **Brewster's law**: **tan i_B = n**; reflected ray is completely polarised, and reflected and refracted rays are at 90°.
3. **Polaroid**: sheet allowing only one direction (used in sunglasses, 3D glasses).

> **🧠 Mnemonic — interference formulas**
> **"Bright: nλ, Dark: (n + ½)λ, Width: λD over d"**
> Constructive — path difference = whole number of wavelengths
> Destructive — odd multiples of half-wavelength
> β = λD/d
> *Why it sticks:* the three items one after the other form a chant.

**Worked example.** Slits 0.5 mm apart, screen at 1 m, λ = 600 nm: β = 600×10⁻⁹ × 1/0.5×10⁻³ = **1.2 mm**.
**Common errors.** Saying dark fringe is narrower; ignoring the factor 2 in single-slit central width; using Brewster angle with the wrong n; saying interference between two bulbs is seen (no coherence).

---

## Unit VII — Dual Nature

### 7.1 Dual Nature of Radiation and Matter

#### Photoelectric effect
**Definition.** Emission of electrons from a metal surface when light of sufficient frequency falls on it. **Work function φ₀**: minimum energy to free an electron (eV). **Threshold frequency ν₀**. **Stopping potential V₀**: K_max = eV₀.
**Observations**: emission instantaneous (~10⁻⁹ s); photocurrent ∝ intensity (above ν₀); K_max depends on frequency only, not intensity; **no emission below ν₀** (wave theory fails).

#### Hertz and Lenard
**Hertz (1887)** observed that UV light on a spark gap aids discharge; **Hallwachs** and **Lenard** studied the effect further, and Lenard showed the emitted particles were electrons (from e/m); **Millikan** later verified Einstein's equation experimentally.

#### Einstein's photoelectric equation
**hν = φ₀ + K_max**; K_max = eV₀ = h(ν − ν₀); slope of V₀ vs ν graph = **h/e**. A photon carries E = hν = hc/λ; momentum p = h/λ. **1 eV = 1.6 × 10⁻¹⁹ J.**

#### Matter waves and the de Broglie relation
**λ = h/p = h/mv**; for a particle accelerated through V: **λ = h/√(2meV)**; electron: **λ = 12.27/√V Å** (V in volts). **Davisson–Germer** experiment (Ni crystal, 54 V, 65°) confirmed electron diffraction.

> **🧠 Mnemonic — photoelectric facts**
> **"Frequency Fires, Intensity Counts"**
> Frequency decides whether and how fast electrons leave (K_max)
> Intensity decides how many leave (photocurrent)
> *Why it sticks:* matches the two graphs students must draw.

**Worked example.** Light of λ = 300 nm on a metal with φ₀ = 2.0 eV. E = 1240/300 = 4.13 eV; K_max = 4.13 − 2.0 = **2.13 eV** (V₀ = 2.13 V).
**Common errors.** Saying intensity increases K_max; using eV and J inconsistently; reading threshold wavelength as maximum (λ₀ is the longest wavelength causing emission); forgetting hc ≈ 1240 eV nm.

---

## Unit VIII — Atoms and Nuclei

### 8.1 Atoms

#### Alpha-particle scattering
**Geiger–Marsden** experiment: α-particles on gold foil; most pass straight, few deflect through large angles, about 1 in 8000 rebounds (>90°). Distance of closest approach r₀ = 2Ze²/(4πε₀K). Impact parameter b ↔ scattering angle.

#### Rutherford's model
Nuclear model: **atom mostly empty; positive charge and mass concentrated in a tiny nucleus (~10⁻¹⁵ m)** with electrons orbiting. **Limitations**: cannot explain atom stability (accelerating charges should radiate and spiral in) nor the line spectrum.

#### Bohr model
**Postulates**: (i) electrons revolve in certain **stationary orbits** without radiating; (ii) **angular momentum quantised**: **mvr = nh/2π**; (iii) emission/absorption on transition: **hν = E_i − E_f**.
For hydrogen: **r_n = 0.529 n²/Z Å** (a₀ = 0.529 Å); **v_n = (2.2 × 10⁶/n) Z m/s**; **E_n = −13.6 Z²/n² eV**.

#### Energy levels
Ground state n = 1 (−13.6 eV), n = 2 (−3.4 eV), n = 3 (−1.51 eV), n = 4 (−0.85 eV); ionisation energy 13.6 eV; excitation energy of n = 2 is 10.2 eV.

#### Hydrogen spectrum
**1/λ = R(1/n₁² − 1/n₂²)**, R = 1.097 × 10⁷ m⁻¹. Series: **Lyman** (n₁ = 1, UV), **Balmer** (n₁ = 2, visible), **Paschen** (n₁ = 3, IR), **Brackett** (4), **Pfund** (5). Number of lines for transitions from n: n(n − 1)/2. Limit: Bohr's model fails for multi-electron atoms.

> **🧠 Mnemonic — hydrogen series, n₁ = 1 to 5**
> **"Lazy Bees Play Beautiful Pianos" — "Little Brown Parrots Bite Peanuts"**
> Lyman (1) UV, Balmer (2) visible, Paschen (3) IR, Brackett (4) IR, Pfund (5) IR
> *Why it sticks:* the initials give the order; only Balmer is visible.

**Worked example.** Longest wavelength of Balmer: n₂ = 3 to n₁ = 2: 1/λ = 1.097×10⁷ (1/4 − 1/9) = 1.097×10⁷ × 5/36 = 1.524×10⁶; λ = **656 nm**.
**Common errors.** Writing E_n positive; saying Lyman is visible; using mvr = nh instead of nh/2π; confusing r ∝ n² with E ∝ 1/n².

### 8.2 Nuclei

#### Nuclear composition and size
Nucleus: **protons and neutrons** (nucleons); **Z** atomic number, **A** mass number; **isotopes** (same Z), **isobars** (same A), **isotones** (same N). 1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c². **Radius R = R₀A^{1/3}**, R₀ = 1.2 fm; density is **constant** (~2.3 × 10¹⁷ kg m⁻³), independent of A.

#### Mass defect and binding energy
**Mass defect** Δm = [Zm_p + (A − Z)m_n] − M; **binding energy** BE = Δm c² (Δm in u × 931.5 MeV). **BE per nucleon** peaks (~8.75 MeV) near **Fe-56 (A ≈ 56)**, ~7.6 MeV for heavy nuclei; He-4 is highly stable. Strong force: short-range, charge-independent.

#### Fission and fusion
1. **Fission**: heavy nucleus splits into lighter ones, ~200 MeV: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + Q. **Chain reaction**, controlled in reactors (moderator, control rods), uncontrolled in the bomb.
2. **Fusion**: light nuclei combine (4¹H → ⁴He + 2e⁺ + 2ν + 26 MeV, **sun's energy**); needs ~10⁷–10⁸ K (thermonuclear).
3. **Radioactivity** (supporting): N = N₀e^(−λt); **T½ = 0.693/λ**; mean life τ = 1/λ; α (He nucleus), β (electron), γ.

> **🧠 Mnemonic — fission vs fusion**
> **"Fission Fragments heavy; Fusion Fuses light"**
> Fission — heavy → medium (A > 200 → ~100)
> Fusion — light → heavier (A < 20)
> *Why it sticks:* both move toward the iron peak of the BE curve.

**Worked example.** BE of ⁴He: mass of 2p + 2n = 2(1.00728) + 2(1.00867) = 4.03190 u; M(nucleus) = 4.00151 u; Δm = 0.03039 u; BE = 0.03039 × 931.5 = **28.3 MeV**, i.e. 7.07 MeV per nucleon.
**Common errors.** Using atomic and nuclear masses interchangeably without handling electrons; saying nuclear density depends on A; swapping BE and mass defect.

---

## Unit IX — Electronic Devices

### 9.1 Semiconductor Electronics

#### Energy bands
Solid atoms' levels broaden into **valence band** and **conduction band** separated by **energy gap E_g**. **Conductors**: overlap or partial filling (E_g ≈ 0). **Semiconductors**: E_g < 3 eV (Ge 0.67, Si 1.1 eV). **Insulators**: E_g > 3 eV.

#### Intrinsic and extrinsic semiconductors
1. **Intrinsic**: pure Si/Ge; n_e = n_h = n_i; conductivity rises with temperature.
2. **Extrinsic (doped)**: **n-type** (pentavalent As, P, Sb; donor level just below conduction band; majority carriers = electrons); **p-type** (trivalent B, Al, In; acceptor level just above valence band; majority = holes). **n_e n_h = n_i²**; overall neutral.

#### p-n junction and I–V characteristics
**Depletion region**, barrier potential (~0.7 V Si; ~0.3 V Ge). **Forward bias** (p to +): small resistance, current rises after the knee voltage; **reverse bias**: tiny leakage (μA), breakdown at high voltage.

#### Rectifier
**Half-wave**: one diode, output pulsating with ripple frequency = input frequency. **Full-wave**: two diodes (centre-tapped) or bridge of four; ripple frequency 2 × input. Filter capacitor smooths.

#### LED, photodiode, solar cell, Zener diode
1. **LED**: forward-biased p-n junction emitting light by recombination (hν ≈ E_g); GaAsP, GaAs; low power, long life.
2. **Photodiode**: **reverse biased**, detects light (current increases with intensity).
3. **Solar cell**: no bias, converts light to EMF (Si/GaAs; large-area depletion region).
4. **Zener diode**: heavily doped, operated in **reverse breakdown** for **voltage regulation**.
5. **Logic gates** (supplementary): AND, OR, NOT, NAND/NOR (universal gates).

> **🧠 Mnemonic — diode biasing of devices**
> **"LED Lights Forward, Photodiode Peeks Reverse, Zener Zones Reverse, Solar Sits Neutral"**
> LED — forward bias
> Photodiode — reverse bias
> Zener — reverse breakdown
> Solar cell — no external bias
> *Why it sticks:* each device is paired with the verb of its role.

> **🧠 Mnemonic — doping**
> **"N for Negative-carriers via Five (pentavalent), P for Positive-holes via Three"**
> n-type — group 15 donors (5 valence electrons)
> p-type — group 13 acceptors (3 valence electrons)

**Worked example.** Si sample with n_i = 1.5 × 10¹⁶ m⁻³ doped to n_e = 5 × 10²² m⁻³. n_h = n_i²/n_e = (2.25×10³²)/(5×10²²) = **4.5 × 10⁹ m⁻³**.
**Common errors.** Saying the n-type crystal is negatively charged (neutral); wrong bias for Zener and photodiode; saying resistance of semiconductor rises with temperature.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Gauss's law results | "Line 2π, Sheet 2, Shell 1/r²-then-zero" | Line: E = λ/2πε₀r (∝ 1/r) ; Sheet: E = σ/2ε₀ (constant) ; Shell: kq/r² outside, 0 inside |
| 2 | capacitors vs resistors | "Capacitors Cross-over" | Capacitors in parallel add (like resistors in series) ; Capacitors in series reciprocate (like resistors in parallel) |
| 3 | Kirchhoff's rules | "J-Charge, L-Energy" | Junction rule — conservation of charge ; Loop rule — conservation of energy |
| 4 | colour code for resistors | "B B ROY of Great Britain had a Very Good Wife"** (standard) — Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9. | Why it sticks:* the first letters of the sentence are the colours in value order. (Tolerance bands: gold 5%, silver 10%.) |
| 5 | direction of force (Fleming's left-hand rule) | "FBI" — Force, B-field, Current | Thumb — Force (Motion); First finger — B (Field); Second finger — I (Current) |
| 6 | para/dia/ferro | "Dia Departs, Para Pulls, Ferro Fixes" | Diamagnetic — repelled (χ negative) ; Paramagnetic — weakly pulled ; Ferromagnetic — strongly pulled and retained |
| 7 | Fleming's right-hand rule | "Generator = Right, Motor = Left"** — right-hand rule gives direction of induced current (thumb motion, forefinger field, middle finger current) | Why it sticks:* Generators are "right" (correct output), motors are "left". |
| 8 | phase in AC circuits | "CIVIL" | C — in a capacitor, I leads V ; V — voltage ; I — current ; L — in an inductor, V leads I |
| 9 | EM spectrum, low to high frequency | "Raging Martians Invaded Venus Using X-ray Guns" | Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma |
| 10 | sign convention | "Right and Up are positive, Left and Down are negative"** — origin at the pole/optical centre; light travels left to right. | Why it sticks:* the coordinate-geometry rule everyone already knows. |
| 11 | interference formulas | "Bright: nλ, Dark: (n + ½)λ, Width: λD over d" | Constructive — path difference = whole number of wavelengths ; Destructive — odd multiples of half-wavelength ; β = λD/d |
| 12 | photoelectric facts | "Frequency Fires, Intensity Counts" | Frequency decides whether and how fast electrons leave (K_max) ; Intensity decides how many leave (photocurrent) |
| 13 | hydrogen series, n₁ = 1 to 5 | "Lazy Bees Play Beautiful Pianos" — "Little Brown Parrots Bite Peanuts" | Lyman (1) UV, Balmer (2) visible, Paschen (3) IR, Brackett (4) IR, Pfund (5) IR |
| 14 | fission vs fusion | "Fission Fragments heavy; Fusion Fuses light" | Fission — heavy → medium (A > 200 → ~100) ; Fusion — light → heavier (A < 20) |
| 15 | diode biasing of devices | "LED Lights Forward, Photodiode Peeks Reverse, Zener Zones Reverse, Solar Sits Neutral" | LED — forward bias ; Photodiode — reverse bias ; Zener — reverse breakdown ; Solar cell — no external bias |
| 16 | doping | "N for Negative-carriers via Five (pentavalent), P for Positive-holes via Three" | n-type — group 15 donors (5 valence electrons) ; p-type — group 13 acceptors (3 valence electrons) |

---

## Sources

- *Physics Part 1 and Part 2*, GSSTB (NCERT-derived), Standard 12; NCERT Physics Class XII; NEET-UG syllabus (NTA).
- Parent syllabus: `../GJ_Class-12_Science-PCB.md`
- NCERT textbooks (source set for GSSTB Standard 12 Science volumes): https://ncert.nic.in/textbook.php
- GSEB: https://www.gseb.org · GSSTB: https://gujarat-education.gov.in/textbook/
