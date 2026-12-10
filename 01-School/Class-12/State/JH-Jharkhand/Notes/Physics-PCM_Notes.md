---
notes_for: school|JH|Class-12|Science-PCM
board: JAC
level: Class 12 (Senior Secondary / Board — Intermediate Science)
subject: Physics
textbook: Physics Part I and Part II, Textbook for Class XII (NCERT); JCERT Hindi edition
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-17
---

# JAC Class 12 Science (PCM) — Physics: Complete Study Notes
*Based on the syllabus in `../JH_Class-12_Science-PCM.md` §3.1 · Textbook: NCERT Physics Part I & II, Class XII*

## How to use these notes
Every unit and sub-topic of the JAC syllabus has its own heading, in syllabus order. Blocks: Definition, Key facts, Rules/formulas, Worked example, Common errors, Mnemonic. Mnemonics are decoded beneath each trigger and gathered in the Master List at the end. Constants used: e = 1.6×10⁻¹⁹ C, ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻², 1/(4πε₀) = 9×10⁹ N m² C⁻², μ₀ = 4π×10⁻⁷ T m A⁻¹, h = 6.63×10⁻³⁴ J s, c = 3×10⁸ m/s.

> ⚠️ Unverified — JAC may drop/retain some topics (e.g. Communication Systems, transistors) relative to NCERT. These notes cover every sub-topic the JAC syllabus file lists.

---

## Unit I — Electrostatics

### 1.1 Conservation and quantisation of charge
**Definition.** **Charge** is a basic property of matter that experiences force in an electric/magnetic field. **Quantisation:** q = ±ne (n integer). **Conservation:** net charge of an isolated system is constant.
**Key facts**
1. Like charges repel; unlike attract. 2. Charge is additive (scalar). 3. Charge is invariant with speed. 4. Smallest free charge e = 1.6×10⁻¹⁹ C (quarks carry e/3, 2e/3 but are never free).
**Worked example.** Number of electrons in 1 C: n = 1/(1.6×10⁻¹⁹) = 6.25×10¹⁸.
**Common errors.** Saying charge is created by rubbing — it is transferred. Using quantisation for macroscopic charges where n is huge, so charge looks continuous.

### 1.2 Coulomb's law and superposition
**Definition.** The **force** between two point charges is proportional to the product of charges and inversely to the square of distance, along the line joining them.
**Rules.** F = (1/4πε₀) q₁q₂/r² (in vacuum); in a medium F = F_vac/ε_r. Vector form: F₁₂ = k q₁q₂ r̂₁₂/r². **Superposition:** net force on a charge = vector sum of forces from each other charge.
**Worked example.** Two 2 μC charges, 3 cm apart: F = 9×10⁹×(2×10⁻⁶)²/(0.03)² = 9×10⁹×4×10⁻¹²/9×10⁻⁴ = 40 N (repulsive).
**Common errors.** Adding forces as scalars; forgetting to convert cm→m or μC→C.

### 1.3 Electric field and field lines
**Definition.** **Electric field** E = F/q₀ (N/C), force per unit test charge (q₀ → 0).
**Key facts.** Point charge: E = kq/r². Field lines start at +, end at −, never cross, are perpendicular to conductor surface, and their density shows field strength; they do not form closed loops in electrostatics.
**Worked example.** E at 0.3 m from 10 nC: 9×10⁹×10⁻⁸/0.09 = 1000 N/C.
**Common errors.** Believing a field line is the path of a charged particle (only true for straight lines starting from rest).
> **🧠 Mnemonic — Properties of field lines**
> **SNEC**
> S — Start on +, end on −
> N — No crossing
> E — Equal-density = strength; Never closed loops
> C — Cut conductor surface at 90°
> *Why it sticks:* "SNEC" ~ "snack": a field line "snacks" from + to −.

### 1.4 Electric dipole and dipole field
**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by 2a; **dipole moment** p = q·2a, directed − to +.
**Rules.** Axial point: E = 2kp/r³ (r ≫ a), along p. Equatorial: E = kp/r³, opposite to p. Axial field is twice the equatorial.
**Worked example.** p = 4×10⁻⁹ C m; axial E at 0.5 m: 2×9×10⁹×4×10⁻⁹/0.125 = 576 N/C.
**Common errors.** Reversing directions on the equatorial line (it points antiparallel to p).

### 1.5 Torque on a dipole in a field
**Rules.** τ = p × E, magnitude pE sinθ. Potential energy U = −pE cosθ. Stable equilibrium θ = 0 (U = −pE); unstable θ = 180° (U = +pE). Uniform field: net force zero.
**Worked example.** p = 2×10⁻⁸ C m in E = 10⁴ N/C at 30°: τ = 2×10⁻⁸×10⁴×0.5 = 10⁻⁴ N m.
**Common errors.** Claiming a dipole feels no effect in a uniform field — it feels torque, just no net force.

### 1.6 Electric flux, Gauss's theorem and applications
**Definition.** **Flux** Φ = ∮E·dA (N m² C⁻¹). **Gauss's theorem:** Φ through a closed surface = q_enclosed/ε₀.
**Rules.** Infinite line charge (λ): E = λ/(2πε₀r). Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance. Thin spherical shell (R): E = 0 inside; kq/r² outside (r ≥ R), σ/ε₀ at the surface.
**Worked example.** σ = 8.85×10⁻⁸ C/m² sheet: E = 8.85×10⁻⁸/(2×8.85×10⁻¹²) = 5000 N/C.
**Common errors.** Using Gauss's law with a non-symmetric surface to "find" E; q_enclosed means only charge inside, but E is due to all charges.

### 1.7 Electric potential, potential difference; potential due to a point charge and a dipole
**Definition.** **Potential** V at a point = work done per unit positive charge in bringing it from infinity: V = W/q (volt, J/C).
**Rules.** Point charge V = kq/r. Dipole: axial V = kp/r², equatorial V = 0 (any distance). E = −dV/dr. Potential difference V_AB = W_AB/q.
**Worked example.** Potential at 0.1 m from 5 nC: 9×10⁹×5×10⁻⁹/0.1 = 450 V.
**Common errors.** Treating V as a vector; ignoring sign of q.

### 1.8 Equipotential surfaces
**Definition.** A surface on which potential is the same at every point.
**Key facts.** No work moves a charge along it; E ⟂ the surface; points to falling potential; two surfaces never intersect. Point charge → concentric spheres; uniform field → parallel planes.
**Common errors.** Drawing field lines parallel to equipotentials.

### 1.9 Potential energy of a system of charges and of a dipole in a field
**Rules.** Two charges: U = kq₁q₂/r. Three charges: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₁q₃/r₁₃). Dipole in field: U = −p·E.
**Worked example.** Three charges +q at corners of an equilateral triangle side a: U = 3kq²/a.
**Common errors.** Counting a pair twice or omitting signs.

### 1.10 Conductors and insulators; free and bound charges
**Key facts.** In electrostatics: E = 0 inside a conductor; net charge sits on the surface; surface is equipotential; E just outside = σ/ε₀ normal to surface. Conductors have free charges (electrons); insulators have bound charges. **Electrostatic shielding:** cavity inside a conductor is field-free.
**Common errors.** Saying potential inside a conductor is zero — it is constant, not zero.

### 1.11 Dielectrics and polarisation
**Definition.** **Dielectric** — insulator which develops induced dipole moment per unit volume (**polarisation**) in an external field, producing an opposing internal field.
**Key facts.** Polar dielectrics (H₂O) have permanent dipoles which align; non-polar (O₂) acquire induced dipoles. Net field E = E₀ − E_induced = E₀/K.
**Common errors.** Believing dielectric charges are free to conduct.

### 1.12 Capacitors and capacitance
**Definition.** **Capacitance** C = Q/V (farad). A capacitor stores charge and energy on two conductors.
**Rules.** Isolated sphere: C = 4πε₀R. 1 F = 1 C/V.

### 1.13 Parallel-plate capacitor with and without dielectric
**Rules.** Without: C₀ = ε₀A/d. Full dielectric (constant K): C = Kε₀A/d. Slab of thickness t: C = ε₀A/[d − t + t/K]. Conducting slab: K → ∞, C = ε₀A/(d − t).
**Worked example.** A = 100 cm², d = 1 mm: C = 8.85×10⁻¹²×10⁻²/10⁻³ = 8.85×10⁻¹¹ F; with K = 5: 4.4×10⁻¹⁰ F.
**Common errors.** Mixing battery-connected (V constant) and isolated (Q constant) cases when inserting dielectric.

### 1.14 Capacitors in series and parallel
**Rules.** Series: 1/C = 1/C₁ + 1/C₂ + … (same Q). Parallel: C = C₁ + C₂ + … (same V).
**Worked example.** 3 μF and 6 μF in series: C = 18/9 = 2 μF; parallel: 9 μF.
**Common errors.** Using the resistor series rule for capacitors (rules are swapped).
> **🧠 Mnemonic — Capacitors are the reverse of resistors**
> **"Cap-Par adds, Res-Ser adds"**
> Capacitors add in Parallel; Resistors add in Series.
> *Why it sticks:* the pair "Cap-Par, Res-Ser" are the only two that add directly.

### 1.15 Energy stored in a capacitor
**Rules.** U = ½CV² = Q²/2C = ½QV. Energy density u = ½ε₀E².
**Worked example.** 10 μF at 100 V: U = ½×10⁻⁵×10⁴ = 0.05 J.
**Common errors.** When two capacitors share charge, energy is lost (as heat/radiation) — not conserved.

---

## Unit II — Current Electricity

### 2.1 Electric current, drift velocity, mobility
**Definition.** **Current** I = dq/dt (ampere). **Drift velocity** v_d = average velocity of electrons due to field: v_d = eEτ/m. **Mobility** μ = v_d/E (m² V⁻¹ s⁻¹).
**Rules.** I = n e A v_d. Typical v_d ~ 10⁻⁴ m/s.
**Worked example.** Cu wire A = 1 mm², I = 3 A, n = 8.5×10²⁸: v_d = 3/(8.5×10²⁸×1.6×10⁻¹⁹×10⁻⁶) = 2.2×10⁻⁴ m/s.
**Common errors.** Thinking the bulb lights late because electrons are slow — the field propagates near light speed.

### 2.2 Ohm's law and V–I characteristics
**Definition.** V = IR for ohmic conductors at constant temperature.
**Key facts.** Linear V–I graph → ohmic (metals). Non-linear: diode, thermistor, filament lamp.
**Common errors.** Calling V/I "the" resistance for non-ohmic devices (it is only the chord resistance).

### 2.3 Resistivity, conductivity; temperature dependence
**Rules.** R = ρl/A; ρ = m/(ne²τ); σ = 1/ρ. Metals: ρ = ρ₀[1 + α(T − T₀)] (rises with T). Semiconductors: ρ falls with T. Alloys (manganin, constantan): tiny α. Colour code for carbon resistors.
**Worked example.** Wire stretched to double length: volume const so A halves; R becomes 4R.
**Common errors.** Forgetting that stretching changes both l and A.
> **🧠 Mnemonic — Resistor colour code**
> **"B B ROY of Great Britain had a Very Good Wife"**
> B Black 0, B Brown 1, R Red 2, O Orange 3, Y Yellow 4, G Green 5, B Blue 6, V Violet 7, G Grey 8, W White 9
> *Why it sticks:* a standard British-engineer sentence; colours in rainbow order after Brown.

### 2.4 EMF and internal resistance of a cell
**Rules.** Terminal voltage V = ε − Ir (discharging); V = ε + Ir (charging). I = ε/(R + r). r = R(ε/V − 1).
**Worked example.** ε = 2 V, R = 4 Ω, V = 1.6 V: r = 4(2/1.6 − 1) = 1 Ω.
**Common errors.** Reading emf as voltage across terminals under load.

### 2.5 Cells in series and parallel
**Rules.** n identical cells in series: ε_eq = nε, r_eq = nr. In parallel: ε_eq = ε, r_eq = r/n. Mixed (m rows of n): max current when nr = mR (external R).
**Common errors.** Connecting unlike cells in parallel — circulating current.

### 2.6 Kirchhoff's rules
**Definition.** **KCL (junction rule):** Σ I = 0 at a junction (charge conservation). **KVL (loop rule):** Σ ΔV = 0 around a closed loop (energy conservation).
**Rules.** Sign: going across a resistor along current: −IR; against: +IR; through a cell − to +: +ε.
**Worked example.** Loop with 10 V cell and 2 Ω, 3 Ω resistors: 10 − 2I − 3I = 0, I = 2 A.
**Common errors.** Sign mistakes when travelling against assumed current.

### 2.7 Wheatstone bridge
**Rules.** Balanced when P/Q = R/S; no galvanometer current. Meter bridge: X = R(100 − l)/l.
**Worked example.** R = 10 Ω, balance at l = 40 cm: X = 10×60/40 = 15 Ω.
**Common errors.** Applying formula before the bridge is balanced; measuring l from the wrong end.

---

## Unit III — Magnetic Effects of Current and Magnetism

### 3.1 Oersted's experiment
**Key facts.** A current-carrying wire deflects a nearby compass needle; current produces a magnetic field circling the wire (right-hand thumb rule).

### 3.2 Biot–Savart law and a circular loop
**Rules.** dB = (μ₀/4π) I dl sinθ / r². Loop centre: B = μ₀I/2R (N turns: μ₀NI/2R). On axis: B = μ₀IR²/[2(R² + x²)^{3/2}].
**Worked example.** N = 100, I = 2 A, R = 0.1 m: B = 4π×10⁻⁷×100×2/0.2 = 1.26×10⁻³ T.
**Common errors.** Using 2R for diameter; ignoring N.

### 3.3 Ampere's circuital law; straight wire and solenoid
**Rules.** ∮B·dl = μ₀I_enclosed. Straight wire: B = μ₀I/2πr. Long solenoid: B = μ₀nI (n turns/length) inside, ≈0 outside. Toroid: B = μ₀NI/2πr.
**Worked example.** n = 1000 /m, I = 2 A: B = 4π×10⁻⁷×1000×2 = 2.5×10⁻³ T.
**Common errors.** Using total turns N instead of turns per metre n.

### 3.4 Force on a moving charge; force on a current-carrying conductor
**Rules.** F = q(v × B) (magnitude qvB sinθ); with E: Lorentz force q(E + v × B). On conductor: F = I(L × B) = BIL sinθ. Magnetic force does no work; path is circular, r = mv/qB, T = 2πm/qB (independent of v).
**Worked example.** Proton at 10⁶ m/s, B = 0.1 T: r = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹×0.1) = 0.104 m.
**Common errors.** Applying the rule to negative charges without reversing direction.
> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **FBI**
> F — Force (thumb)
> B — B-field (forefinger)
> I — Current (middle finger)
> *Why it sticks:* "FBI" fixes which finger is which; left hand for motors.

### 3.5 Cyclotron
**Definition.** Device accelerating charged particles with crossed oscillating E and uniform B.
**Rules.** f = qB/2πm; K_max = q²B²r²/2m.
**Common errors.** Believing frequency depends on speed (it does not, non-relativistically).

### 3.6 Force between parallel currents; definition of the ampere
**Rules.** F/l = μ₀I₁I₂/2πd; parallel currents attract, antiparallel repel. **1 ampere** is that steady current which, in two infinitely long parallel wires 1 m apart in vacuum, produces 2×10⁻⁷ N per metre.
**Common errors.** Reversing attraction/repulsion (opposite to charges).

### 3.7 Torque on a current loop
**Rules.** τ = NIAB sinθ = m × B, magnetic moment m = NIA.
**Worked example.** N = 50, I = 2 A, A = 0.01 m², B = 0.5 T, θ = 90°: τ = 50×2×0.01×0.5 = 0.5 N m.

### 3.8 Moving-coil galvanometer; ammeter and voltmeter conversion
**Rules.** Deflection: NIAB = kφ, so I ∝ φ. Current sensitivity φ/I = NAB/k; voltage sensitivity = NAB/kR. Ammeter: shunt S = I_gG/(I − I_g) in parallel. Voltmeter: series R = V/I_g − G.
**Worked example.** G = 50 Ω, I_g = 1 mA, to read 5 A: S = 0.001×50/4.999 ≈ 0.01 Ω.
**Common errors.** Putting shunt in series; ideal ammeter has zero, voltmeter infinite resistance.

### 3.9 Current loop as a magnetic dipole; bar magnet as an equivalent solenoid
**Rules.** m = IA (NIA). Bar magnet: on axis B = μ₀2m/4πr³; equatorial B = μ₀m/4πr³.
**Key facts.** Loop and magnet have identical field patterns; Ampère's hypothesis: magnetism arises from circulating charges.

### 3.10 Magnetic field lines
**Key facts.** Closed loops (no monopole, ∮B·dA = 0 — Gauss's law for magnetism); emerge from N, enter S outside the magnet; denser = stronger; never cross.

### 3.11 Magnetisation and magnetic intensity
**Rules.** M = m_net/V; B = μ₀(H + M); M = χH; μ_r = 1 + χ; μ = μ₀μ_r.

### 3.12 Para-, dia- and ferromagnetic substances
**Key facts.** Dia: χ small negative (Cu, Bi, water), repelled; Para: small positive (Al, Na), weakly attracted, χ = C/T (Curie's law); Ferro: large positive (Fe, Co, Ni), strongly attracted, hysteresis, lose ferromagnetism above Curie temperature.
**Common errors.** Confusing soft (low retentivity/coercivity — transformer cores) with hard (permanent magnets).
> **🧠 Mnemonic — Magnetic classes**
> **"Dia Drives away, Para Pulls a Pinch, Ferro Fetches Fast"**
> Dia — χ negative, repelled; Para — slight attraction; Ferro — strong attraction.
> *Why it sticks:* initial letters pair the class with the behaviour.

### 3.13 Magnetic field of the Earth
**Key facts.** Elements: declination (D), dip (I), horizontal component B_H. B_H = B_E cos I; tan I = B_V/B_H. At the magnetic equator I = 0; poles I = 90°. Earth's geographic and magnetic axes differ by ~11°.
**Worked example.** B_H = 0.3 G, dip 60°: B_E = 0.3/cos60° = 0.6 G.

---

## Unit IV — Electromagnetic Induction and Alternating Currents

### 4.1 Faraday's laws; induced emf and current
**Definition.** **Faraday:** induced emf ε = −dΦ/dt (N turns: −N dΦ/dt). Φ = ∮B·dA (weber).
**Rules.** Motional emf: ε = Blv. Charge flowed q = ΔΦ/R.
**Worked example.** l = 0.5 m rod, v = 4 m/s, B = 0.2 T: ε = 0.4 V.

### 4.2 Lenz's law
**Definition.** The induced current opposes the change in flux that produces it (energy conservation; the − sign).
**Common errors.** Saying the induced field opposes the original field itself — it opposes the *change*.

### 4.3 Eddy currents
**Key facts.** Circulating induced currents in bulk conductors. Uses: induction furnace, electromagnetic braking, speedometers. Reduced by laminating cores.

### 4.4 Self and mutual inductance
**Rules.** ε = −L dI/dt; Φ = LI; solenoid L = μ₀n²Al. Mutual: ε₂ = −M dI₁/dt; M = μ₀n₁n₂Al. Energy in inductor U = ½LI². Henry (H).
**Worked example.** L = 5 H, current falls 2 A to 0 in 0.1 s: ε = 5×2/0.1 = 100 V.
**Common errors.** Believing L depends on current (it depends on geometry and core).

### 4.5 Alternating currents — peak and rms values
**Rules.** I = I₀ sinωt. I_rms = I₀/√2 = 0.707I₀; V_rms = V₀/√2. Mean over full cycle = 0. Mains 220 V rms → peak 311 V.
**Common errors.** Meters read rms, not peak.

### 4.6 Reactance and impedance
**Rules.** X_L = ωL (current lags by 90°); X_C = 1/ωC (current leads by 90°); Z = √[R² + (X_L − X_C)²]; tanφ = (X_L − X_C)/R.
**Worked example.** R = 30, X_L = 80, X_C = 40: Z = √(900 + 1600) = 50 Ω.
> **🧠 Mnemonic — Phase in AC**
> **CIVIL**
> C — in a capacitor (C), I leads V
> I — current; V — voltage; L — in inductor (L), V leads I
> *Why it sticks:* "CIVIL" = C: I-V (I leads); V-I-L (V leads I in L).

### 4.7 LC oscillations (qualitative)
**Key facts.** Energy oscillates between capacitor (electric) and inductor (magnetic); ω₀ = 1/√(LC); analogous to mass–spring (L↔m, 1/C↔k).

### 4.8 LCR series circuit and resonance
**Rules.** Resonance at X_L = X_C: ω₀ = 1/√LC; Z = R minimum; current maximum; V and I in phase. Quality factor Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).
**Worked example.** L = 1 H, C = 100 μF: ω₀ = 1/√(10⁻⁴) = 100 rad/s.
**Common errors.** Assuming voltage across L or C is ≤ source voltage — it can exceed it at resonance.

### 4.9 Power in AC circuits; power factor; wattless current
**Rules.** P = V_rms I_rms cosφ; power factor cosφ = R/Z. Pure L or C: φ = 90°, P = 0 → **wattless current**.
**Worked example.** V = 220 V, I = 5 A, cosφ = 0.8: P = 880 W.

### 4.10 AC generator and transformer
**Rules.** Generator: ε = NBAω sinωt. Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up N_s > N_p. Losses: copper, iron (eddy, hysteresis), flux leakage, humming.
**Worked example.** 220 V → 11 V with N_p = 1000: N_s = 50.
**Common errors.** Transformers do not work on DC; step-up reduces current.

---

## Unit V — Electromagnetic Waves

### 5.1 Displacement current
**Definition.** I_d = ε₀ dΦ_E/dt, the term Maxwell added to Ampère's law so it holds across a capacitor gap: ∮B·dl = μ₀(I_c + I_d).

### 5.2 Electromagnetic waves and their characteristics; transverse nature
**Key facts.** E ⟂ B ⟂ direction of propagation; c = 1/√(μ₀ε₀) = 3×10⁸ m/s; E₀/B₀ = c; no medium needed; carry energy and momentum; produced by accelerating charges.
**Common errors.** Saying EM waves are longitudinal.

### 5.3 Electromagnetic spectrum and uses
**Key facts.** Radio (communication), microwave (radar, ovens), infrared (heat, remote), visible, ultraviolet (sterilisation), X-rays (imaging), gamma (cancer therapy). Frequency rises, wavelength falls in this order.
> **🧠 Mnemonic — EM spectrum (low to high frequency)**
> **"Raj Murugan Is Visiting Us (to) eXamine Gold"**
> R Radio, M Microwave, I Infrared, V Visible, U Ultraviolet, X X-rays, G Gamma
> *Why it sticks:* a story of a visitor weighing gold; the order is fixed.

---

## Unit VI — Optics

### 6.1 Reflection at spherical mirrors; mirror formula
**Rules.** 1/v + 1/u = 1/f, f = R/2; m = −v/u. Cartesian sign convention: distances measured from pole, along incident direction +.
**Worked example.** u = −30 cm, f = −10 cm: 1/v = −1/10 + 1/30 = −1/15, v = −15 cm; m = −(−15)/(−30) = −0.5 (real, inverted).
**Common errors.** Dropping signs.

### 6.2 Refraction
**Rules.** Snell: n₁ sinθ₁ = n₂ sinθ₂; n = c/v. Apparent depth = real depth/n.

### 6.3 Total internal reflection and optical fibres
**Rules.** Needs light from denser to rarer, i > critical angle: sinθ_c = 1/n. Fibres: core–cladding TIR; used in communication and endoscopy. Also diamond's sparkle, mirage.
**Worked example.** Glass n = 1.5: θ_c = sin⁻¹(0.667) = 41.8°.

### 6.4 Refraction at spherical surfaces
**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.

### 6.5 Lenses; thin lens formula; lensmaker's formula
**Rules.** 1/v − 1/u = 1/f; 1/f = (n − 1)(1/R₁ − 1/R₂).
**Worked example.** Biconvex R₁ = +20, R₂ = −20 cm, n = 1.5: 1/f = 0.5×(1/20 + 1/20) = 0.05, f = 20 cm.

### 6.6 Magnification and power of a lens
**Rules.** m = v/u. Power P = 1/f(m) in dioptre (D). Convex +, concave −.

### 6.7 Combination of thin lenses
**Rules.** 1/F = 1/f₁ + 1/f₂; P = P₁ + P₂ (in contact). Separated by d: 1/F = 1/f₁ + 1/f₂ − d/f₁f₂.

### 6.8 Refraction through a prism; scattering of light
**Rules.** n = sin[(A + δ_m)/2]/sin(A/2); δ = i + e − A; at minimum deviation i = e. Scattering: Rayleigh ∝ 1/λ⁴ (blue sky, red sunset).
> **🧠 Mnemonic — Colours of light**
> **VIBGYOR**
> V Violet, I Indigo, B Blue, G Green, Y Yellow, O Orange, R Red
> *Why it sticks:* standard; violet deviates most, red least.

### 6.9 Microscopes and astronomical telescopes
**Rules.** Simple microscope m = 1 + D/f (image at D = 25 cm), D/f at infinity. Compound: m = (L/f_o)(1 + D/f_e) (near point), ≈ (L/f_o)(D/f_e). Refracting telescope (normal adjustment): m = f_o/f_e, length f_o + f_e. Reflecting telescope uses a parabolic mirror: no chromatic aberration, larger aperture.
**Worked example.** f_o = 100 cm, f_e = 5 cm: m = 20.

### 6.10 Wavefront and Huygens' principle; reflection and refraction of plane waves
**Key facts.** Every point on a wavefront is a source of secondary wavelets; new wavefront is their envelope. Derives laws of reflection (i = r) and refraction (Snell). Frequency unchanged in refraction; speed and wavelength change.

### 6.11 Interference — Young's double-slit; coherent sources
**Rules.** Fringe width β = λD/d. Bright: path difference nλ; dark: (n + ½)λ. Intensity I = 4I₀cos²(φ/2). Coherent sources: constant phase difference.
**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10⁻⁷×1/10⁻³ = 0.6 mm.
**Common errors.** Two separate bulbs are not coherent.

### 6.12 Diffraction at a single slit
**Rules.** Minima: a sinθ = nλ. Central maximum width = 2λD/a, twice that of other fringes.

### 6.13 Polarisation, plane-polarised light, Brewster's law, polaroids
**Rules.** Malus: I = I₀cos²θ. Brewster: tan i_p = n; reflected and refracted rays then ⟂. Polarisation proves waves are transverse.
**Worked example.** Glass n = 1.73: i_p = 60°.

---

## Unit VII — Dual Nature of Radiation and Matter

### 7.1 Photoelectric effect; Hertz's and Lenard's observations
**Key facts.** Emission of electrons when light of sufficient frequency strikes metal. Observations: threshold frequency ν₀; instantaneous; K_max independent of intensity, depends on ν; photocurrent ∝ intensity; stopping potential V₀ independent of intensity.

### 7.2 Einstein's photoelectric equation; particle nature of light
**Rules.** hν = φ₀ + K_max; K_max = eV₀ = h(ν − ν₀). Photon energy E = hν = hc/λ; momentum p = h/λ. Wave theory fails (threshold, instantaneity).
**Worked example.** λ = 300 nm, φ₀ = 2 eV: E = 1240/300 = 4.13 eV; K_max = 2.13 eV.
**Common errors.** Believing brighter light raises K_max.

### 7.3 Matter waves; de Broglie relation
**Rules.** λ = h/p = h/mv; electron accelerated through V: λ = 12.27/√V Å.
**Worked example.** V = 150 V: λ = 12.27/12.25 ≈ 1 Å.

### 7.4 Davisson–Germer experiment
**Key facts.** Electrons scattered from nickel crystal, peak at 54 V and 50° — λ matches de Broglie's 1.65 Å — confirming wave nature of electrons.

---

## Unit VIII — Atoms and Nuclei

### 8.1 Rutherford's α-particle scattering
**Key facts.** Most α pass straight; few deflected; ~1 in 8000 reverse. Conclusion: atom is mostly empty, positive charge concentrated in a tiny nucleus (~10⁻¹⁵ m). Impact parameter b relates to angle.

### 8.2 Atomic model; Bohr model
**Rules.** Postulates: stationary orbits; L = nh/2π; ΔE = hν. r_n = 0.529 n²/Z Å; v_n = 2.19×10⁶ Z/n m/s.

### 8.3 Energy levels; hydrogen spectrum
**Rules.** E_n = −13.6 Z²/n² eV. 1/λ = R(1/n₁² − 1/n₂²), R = 1.097×10⁷ m⁻¹. Series: Lyman (n₁=1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4), Pfund (5).
**Worked example.** Longest Balmer line: 1/λ = R(1/4 − 1/9) = 1.097×10⁷×5/36, λ = 656 nm.
> **🧠 Mnemonic — Hydrogen series**
> **"Large Bears Pee Behind Pine trees"** (or LBPBP)
> Lyman, Balmer, Paschen, Brackett, Pfund (n₁ = 1…5)
> *Why it sticks:* silly image; fixes order.

### 8.4 Composition and size of nucleus
**Rules.** A = Z + N; R = R₀A^{1/3}, R₀ = 1.2 fm; density ≈ 2.3×10¹⁷ kg/m³ (same for all nuclei). 1 u = 931.5 MeV/c².

### 8.5 Mass–energy relation, mass defect, binding energy
**Rules.** E = mc². Δm = Zm_p + (A − Z)m_n − M. B.E. = Δm × 931.5 MeV.
**Worked example.** Δm = 0.03 u: B.E. = 27.9 MeV.

### 8.6 Binding energy per nucleon curve
**Key facts.** Rises steeply to ~8.8 MeV near Fe (A≈56), falls slowly to ~7.6 for U; flat 8 MeV for 30<A<170. Peak = most stable.

### 8.7 Nuclear fission and fusion
**Key facts.** Fission: heavy nucleus splits, ~200 MeV per U-235 event, chain reaction (reactors; moderator, control rods). Fusion: light nuclei combine (4H→He, 26.7 MeV), needs ~10⁷ K, powers stars.
**Common errors.** Mixing which one moves toward iron from which side: both release energy by moving toward the BE peak.

---

## Unit IX — Electronic Devices (Semiconductor Electronics)

### 9.1 Energy bands in conductors, semiconductors, insulators
**Key facts.** Conductor: bands overlap; semiconductor: gap E_g < 3 eV (Si 1.1, Ge 0.67); insulator: E_g > 3 eV.

### 9.2 Intrinsic and extrinsic semiconductors
**Key facts.** Intrinsic: n_e = n_h. n-type: pentavalent dopant (P, As); electrons majority. p-type: trivalent (B, Al, In); holes majority. Doped material is electrically neutral; n_e n_h = n_i².
> **🧠 Mnemonic — Doping**
> **"N = 5, P = 3"**
> n-type needs group-15 (5 valence e⁻) dopant, p-type group-13 (3 valence)
> *Why it sticks:* "P" ↔ "Positive holes" ↔ 3 (fewer electrons).

### 9.3 p–n junction; junction diode and I–V characteristics
**Key facts.** Depletion layer and barrier potential (0.7 V Si, 0.3 V Ge). Forward bias: small voltage conducts, current rises exponentially after knee. Reverse: tiny leakage current until breakdown.

### 9.4 Diode as a rectifier
**Key facts.** Half-wave: one diode, output frequency = input; full-wave: two diodes (centre tap) or bridge, output frequency = 2× input. Filter with capacitor.

### 9.5 Special-purpose diodes
**Key facts.** LED: forward-biased, emits light by recombination. Photodiode: reverse-biased, current ∝ light. Solar cell: no bias, generates emf. Zener: reverse breakdown regulator, parallel to load with series resistor.
**Worked example.** Zener 6 V, supply 10 V, series R = 200 Ω: I = 4/200 = 20 mA.
**Common errors.** Connecting Zener in forward bias (then acts as normal diode).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Field-line properties | SNEC | Start +/end -; No crossing; Equal density = strength; Cut conductor at 90 degrees |
| 2 | Capacitor vs resistor rules | Cap-Par, Res-Ser | Capacitors add in parallel; resistors add in series |
| 3 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | Black0 Brown1 Red2 Orange3 Yellow4 Green5 Blue6 Violet7 Grey8 White9 |
| 4 | Fleming's left-hand rule | FBI | Force thumb, B forefinger, I middle finger |
| 5 | Magnetic materials | Dia Drives away, Para Pulls a Pinch, Ferro Fetches Fast | Dia repelled; para weakly attracted; ferro strongly attracted |
| 6 | AC phase | CIVIL | Capacitor: I leads V; Inductor: V leads I |
| 7 | EM spectrum | Raj Murugan Is Visiting Us to eXamine Gold | Radio, Micro, Infrared, Visible, UV, X-ray, Gamma |
| 8 | Colours of light | VIBGYOR | Violet Indigo Blue Green Yellow Orange Red |
| 9 | Hydrogen series | Large Bears Pee Behind Pine trees | Lyman Balmer Paschen Brackett Pfund |
| 10 | Doping | N = 5, P = 3 | n-type: group 15 dopant; p-type: group 13 dopant |

---

## Sources
- NCERT Physics Part I & II, Class XII (JCERT Hindi edition for JAC).
- Parent syllabus: `../JH_Class-12_Science-PCM.md` (§3.1).
