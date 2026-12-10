---
notes_for: school|DNHDD|Class-12|Science-PCB
board: UT Directorate / CBSE (GSEB minority)
level: Class 12 (Senior Secondary / Board)
subject: Physics
textbook: Physics Part I & II, NCERT, Class XII
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-16
---

# DNH & DD Class 12 Science (PCB) — Physics: Complete Study Notes
*Based on the syllabus in `../DNHDD_Class-12_Science-PCB.md` §3.2 and the chapter table in `../DNHDD_Class-12_Science-PCM.md` §3.1 · Textbook: Physics Part I & II, NCERT, Class XII*

## How to use these notes
Each of the 14 chapters is a `##` section; each listed sub-topic is a `###`. Blocks: Definition, Key facts, Rules, Worked example, Common errors, and a 🧠 mnemonic where there is a list or sequence. Mnemonics are gathered at the end. Constants: ε₀ = 8.85×10⁻¹² C²N⁻¹m⁻², 1/(4πε₀) = 9×10⁹ N m² C⁻², e = 1.6×10⁻¹⁹ C, h = 6.63×10⁻³⁴ J s, c = 3×10⁸ m s⁻¹, μ₀ = 4π×10⁻⁷ T m A⁻¹.

---

## Chapter 1 — Electric Charges and Fields

### 1.1 Conservation and quantisation of charge
**Definition.** Charge is a conserved scalar; the net charge of an isolated system stays constant. **Quantisation:** q = ne, with n an integer and e = 1.6×10⁻¹⁹ C.
**Key facts.** Like charges repel; unlike attract. Charge is additive and invariant. Quarks carry ⅓e fractions but are never free.
**Rules.** q = ±ne.
**Worked example.** Charge of 10¹⁰ electrons = 10¹⁰ × 1.6×10⁻¹⁹ = 1.6×10⁻⁹ C (negative).
**Common errors.** Saying charge is created by rubbing (it is transferred).

### 1.2 Coulomb's law
**Definition.** The force between two point charges is proportional to the product of charges and inversely to the square of their separation, along the line joining them.
**Rules.** F = (1/4πε₀) q₁q₂/r². In a medium, F = F_vac/ε_r.
**Worked example.** Two 1 μC charges 10 cm apart: F = 9×10⁹ × 10⁻¹²/10⁻² = 0.9 N.
**Common errors.** Using cm instead of m; forgetting the sign decides attraction or repulsion.

### 1.3 Superposition
**Definition.** The net force on a charge is the vector sum of forces due to each other charge.
**Rules.** F = ΣFᵢ (vector).
**Worked example.** Three charges at a triangle's corners: resolve components, add, then take the magnitude √(Fx² + Fy²).
**Common errors.** Adding magnitudes directly.

### 1.4 Electric field and field lines
**Definition.** **Electric field** E = F/q₀ (N/C), force per unit positive test charge.
**Key facts.** Point charge: E = q/(4πε₀r²). Lines start at + and end at −, never cross, are perpendicular to conductor surfaces, and their density gives field strength.
**Worked example.** E at 3 m from 2 nC: 9×10⁹ × 2×10⁻⁹/9 = 2 N/C.
**Common errors.** Drawing field lines crossing or closed loops for electrostatic fields.

### 1.5 Electric dipole and dipole field
**Definition.** A **dipole** is two equal and opposite charges ±q separated by 2a; dipole moment p = q × 2a, directed from − to +.
**Rules.** Axial: E = 2kp/r³ (r ≫ a); equatorial: E = kp/r³ (opposite to p), k = 1/4πε₀.
**Worked example.** p = 4×10⁻⁹ C m, r = 0.3 m axial: E = 2 × 9×10⁹ × 4×10⁻⁹/0.027 = 2667 N/C.
**Common errors.** Interchanging factor 2 for axial and equatorial.

### 1.6 Torque on a dipole
**Definition.** In a uniform field a dipole feels no net force but a torque.
**Rules.** τ = p × E, τ = pE sinθ. Potential energy U = −pE cosθ.
**Worked example.** p = 2×10⁻⁸ C m, E = 10⁴ N/C, θ = 30°: τ = 2×10⁻⁸ × 10⁴ × 0.5 = 10⁻⁴ N m.
**Common errors.** Stating net force is nonzero in uniform field.

### 1.7 Gauss's theorem and applications to infinite line, plane sheet and shell
**Definition.** The net electric flux through a closed surface = q_enclosed/ε₀.
**Rules.** Φ = ∮E·dA = q/ε₀. Infinite line: E = λ/(2πε₀r). Infinite plane sheet: E = σ/(2ε₀). Conducting plate: σ/ε₀. Spherical shell: outside E = kq/r², inside E = 0.
**Worked example.** Sheet with σ = 10⁻⁶ C/m²: E = 10⁻⁶/(2 × 8.85×10⁻¹²) = 5.6×10⁴ N/C.
**Common errors.** Applying Gauss's law without symmetry; including outside charge in q.

> **🧠 Mnemonic — fields from symmetry**
> **"Line 2, Sheet 2, Shell 0"**
> Line: λ/(2πε₀r); Sheet: σ/2ε₀; Shell: inside zero
> *Why it sticks:* the "2" in line/sheet and zero inside shell.

---

## Chapter 2 — Electrostatic Potential and Capacitance

### 2.1 Potential and potential difference
**Definition.** Potential V is work done per unit charge in bringing it from infinity; potential difference is work done per unit charge between two points. Unit: volt.
**Rules.** V = kq/r; E = −dV/dr; W = qΔV.
**Worked example.** Work to take 2 μC through 100 V: W = 2×10⁻⁶ × 100 = 2×10⁻⁴ J.
**Common errors.** Treating potential as a vector.

### 2.2 Equipotential surfaces
**Definition.** A surface on which potential is constant everywhere.
**Key facts.** No work to move a charge along it; E ⟂ surface; spherical for point charge; plane for uniform field.
**Common errors.** Saying E is zero on equipotential surface (it is perpendicular, not zero).

### 2.3 Potential energy of a system of charges and of a dipole in a field
**Rules.** Two charges: U = kq₁q₂/r. System: sum over pairs. Dipole: U = −p·E.
**Worked example.** Three equal charges q at an equilateral triangle side a: U = 3kq²/a.
**Common errors.** Counting each pair twice.

### 2.4 Conductors and insulators
**Key facts.** Inside a conductor E = 0, charge resides on surface, potential constant, E at surface normal. Insulators have no free charges.
**Common errors.** Believing field is zero near conductor surface (it is σ/ε₀).

### 2.5 Dielectrics and polarisation
**Definition.** A **dielectric** is an insulator that is polarised in an electric field, reducing the effective field.
**Key facts.** Polar molecules align; non-polar become induced dipoles. K = ε/ε₀ = C/C₀ (dielectric constant).
**Rules.** Net E = E₀/K.
**Common errors.** Saying a dielectric increases the field.

### 2.6 Capacitors in series and parallel
**Definition.** A capacitor stores charge, C = Q/V (farad).
**Rules.** Series: 1/C = 1/C₁ + 1/C₂ + … (same charge). Parallel: C = ΣCᵢ (same voltage).
**Worked example.** 2 μF and 3 μF in series: C = 6/5 = 1.2 μF; parallel: 5 μF.
**Common errors.** Using resistor rules (they are reversed).

### 2.7 Parallel-plate capacitor with and without dielectric
**Rules.** C₀ = ε₀A/d; with dielectric C = Kε₀A/d; with conducting slab thickness t: C = ε₀A/(d − t).
**Worked example.** A = 0.01 m², d = 1 mm: C = 8.85×10⁻¹² × 0.01/10⁻³ = 88.5 pF.
**Common errors.** Mixing mm with m.

### 2.8 Energy stored
**Rules.** U = ½CV² = Q²/2C = ½QV. Energy density u = ½ε₀E².
**Worked example.** C = 10 μF at 100 V: U = 0.5 × 10⁻⁵ × 10⁴ = 0.05 J.
**Common errors.** Forgetting ½ in U; energy lost when two capacitors share charge is converted to heat.

---

## Chapter 3 — Current Electricity

### 3.1 Electric current, drift velocity, mobility
**Definition.** Current I = Q/t (ampere). **Drift velocity** v_d is the average velocity of electrons under a field; mobility μ = v_d/E.
**Rules.** I = n e A v_d; v_d = eEτ/m.
**Worked example.** n = 8.5×10²⁸ m⁻³, A = 10⁻⁶ m², I = 1 A: v_d = 1/(8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 7.4×10⁻⁵ m/s.
**Common errors.** Believing drift velocity is high (it is of the order of mm/s).

### 3.2 Ohm's law
**Definition.** At constant temperature, V ∝ I; V = IR.
**Key facts.** Not obeyed by diodes, thermistors. R = ρl/A.
**Worked example.** 12 V across 4 Ω gives I = 3 A.

### 3.3 Resistivity and its temperature dependence
**Definition.** ρ = m/(ne²τ), a material property (Ω m).
**Rules.** Metals: ρ_T = ρ₀[1 + α(T − T₀)] (rises). Semiconductors: ρ falls with T. Alloys (manganin, constantan) have very low α.
**Worked example.** Doubling length at constant volume multiplies R by 4.
**Common errors.** Saying resistivity depends on length.

### 3.4 V–I characteristics
**Key facts.** Ohmic: straight line; non-ohmic: curved (diode, thermistor, filament).
**Common errors.** Calling a bulb ohmic.

### 3.5 Internal resistance and EMF
**Definition.** EMF ε is the potential difference across a cell on open circuit; terminal voltage V = ε − Ir.
**Rules.** I = ε/(R + r). Short circuit I = ε/r.
**Worked example.** ε = 2 V, r = 0.5 Ω, R = 3.5 Ω: I = 0.5 A, V = 1.75 V.
**Common errors.** Equating terminal voltage and EMF while current flows.

### 3.6 Cells in series and parallel
**Rules.** Series (n cells): ε_eq = nε, r_eq = nr. Parallel: ε_eq = ε, r_eq = r/n. Mixed grouping: I = nmε/(mr + nR)-type, maximum when R = internal resistance.
**Worked example.** Three 1.5 V, 0.2 Ω cells in series: ε = 4.5 V, r = 0.6 Ω.
**Common errors.** Applying parallel cells to add voltage.

### 3.7 Kirchhoff's rules
**Definition.** Junction rule: ΣI_in = ΣI_out (charge conservation). Loop rule: ΣΔV = 0 around a loop (energy conservation).
**Worked example.** Loop with 10 V cell and resistors 2 Ω, 3 Ω: 10 − 5I = 0 gives I = 2 A.
**Common errors.** Wrong sign for emf or direction of traversal.

### 3.8 Wheatstone bridge
**Rules.** Balanced when P/Q = R/S (no galvanometer current). Metre bridge: R/S = l/(100 − l).
**Worked example.** l = 40 cm, known S = 6 Ω → R = 6 × 40/60 = 4 Ω.
**Common errors.** Measuring lengths from the wrong end.

---

## Chapter 4 — Moving Charges and Magnetism

### 4.1 Oersted's experiment
**Definition.** Current-carrying wire deflects a magnetic needle (1820), showing electricity produces magnetism.
**Key facts.** Field lines are concentric circles; direction by right-hand thumb rule.

### 4.2 Biot–Savart law and applications
**Rules.** dB = (μ₀/4π) I dl sinθ / r². Circular loop centre: B = μ₀I/2R; on axis: B = μ₀IR²/2(R²+x²)^{3/2}. Straight infinite wire: B = μ₀I/2πr.
**Worked example.** I = 5 A, R = 10 cm: B = 4π×10⁻⁷ × 5/0.2 = 3.14×10⁻⁵ T.
**Common errors.** Using sinθ for dl parallel to r (gives zero).

### 4.3 Ampère's circuital law
**Rules.** ∮B·dl = μ₀I_enclosed. Solenoid: B = μ₀nI; toroid: B = μ₀NI/2πr.
**Worked example.** 1000 turns/m, I = 2 A: B = 4π×10⁻⁷ × 1000 × 2 = 2.5×10⁻³ T.
**Common errors.** Using n as total turns instead of turns per unit length.

### 4.4 Force on a moving charge and on a current-carrying conductor
**Rules.** F = q(v × B), F = qvB sinθ; F = I(l × B). Path: r = mv/qB, T = 2πm/qB. Lorentz force: F = q(E + v × B). Force between parallel wires: F/l = μ₀I₁I₂/2πd (attract if same direction).
**Worked example.** Proton at 10⁶ m/s in 0.1 T: r = 1.67×10⁻²⁷ × 10⁶/(1.6×10⁻¹⁹ × 0.1) = 0.104 m.
**Common errors.** Believing the magnetic force changes speed (it does no work).

> **🧠 Mnemonic — direction of force**
> **"Fleming's Left-Hand Rule: FBI"**
> F — Force (thumb); B — field (forefinger); I — current (middle finger)
> *Why it sticks:* "FBI" names the digits in order.

### 4.5 Cyclotron
**Definition.** A device accelerating charged particles using an oscillating electric field and perpendicular magnetic field.
**Rules.** Frequency ν = qB/2πm (independent of speed); K.E.max = q²B²R²/2m.
**Worked example.** Deuteron/proton at 1 T: ν = 1.6×10⁻¹⁹/(2π × 1.67×10⁻²⁷) ≈ 15 MHz.
**Common errors.** Saying frequency depends on radius.

### 4.6 Torque on a current loop
**Rules.** τ = NIAB sinθ = m × B, with m = NIA.
**Worked example.** N = 100, I = 2 A, A = 0.01 m², B = 0.5 T, θ = 90°: τ = 1 N m.
**Common errors.** Taking θ as angle between plane and field instead of normal and field.

### 4.7 Moving-coil galvanometer and its conversion to ammeter and voltmeter
**Rules.** Deflection φ = NBA I/k; sensitivity (current) = φ/I = NBA/k. Ammeter: shunt S = I_gG/(I − I_g) in parallel. Voltmeter: series R = V/I_g − G.
**Worked example.** G = 50 Ω, I_g = 5 mA, convert to 0–1 A: S = 0.005 × 50/0.995 = 0.251 Ω.
**Common errors.** Placing shunt in series.

---

## Chapter 5 — Magnetism and Matter

### 5.1 Bar magnet as an equivalent solenoid
**Key facts.** A bar magnet's field resembles a solenoid's; m = NIA. Axial B = μ₀2m/4πr³; equatorial B = μ₀m/4πr³.
**Common errors.** Believing magnetic monopoles exist; poles always occur in pairs.

### 5.2 Magnetic field lines
**Key facts.** Closed loops; leave N and enter S outside the magnet; never cross; density measures strength. ∮B·dA = 0 (Gauss's law for magnetism).
**Common errors.** Saying they start at N and end at S (inside they go S to N).

### 5.3 Magnetic dipole moment
**Rules.** τ = m × B; U = −m·B. Time period of oscillation T = 2π√(I/mB).
**Worked example.** m = 2 A m², B = 0.1 T, θ = 90°: τ = 0.2 N m.

### 5.4 Magnetisation and magnetic intensity
**Definition.** Magnetisation M = m_net/V; magnetic intensity H = B₀/μ₀.
**Rules.** B = μ₀(H + M); M = χH; μ_r = 1 + χ; μ = μ₀μ_r.
**Worked example.** χ = 2000, H = 1000 A/m → M = 2×10⁶ A/m.
**Common errors.** Confusing H (applied) with B (total).

### 5.5 Para-, dia- and ferromagnetic substances
**Key facts.**
1. Dia: χ small negative, repelled, no permanent dipoles (Cu, Bi, water).
2. Para: χ small positive (Al, Na); χ ∝ 1/T (Curie's law).
3. Ferro: χ large positive (Fe, Co, Ni), domains, hysteresis, Curie temperature (Fe ≈ 1043 K).
4. Soft iron: low retentivity, used in electromagnets/transformers; steel: high retentivity, used in permanent magnets.

> **🧠 Mnemonic — dia/para/ferro**
> **"Dia Dodges, Para Pulls a bit, Ferro Fastens"**
> Diamagnet — weakly repelled; Paramagnet — weakly attracted; Ferromagnet — strongly attracted
> *Why it sticks:* verbs start with the same letter.

---

## Chapter 6 — Electromagnetic Induction

### 6.1 Faraday's laws
**Definition.** Induced EMF equals the rate of change of magnetic flux.
**Rules.** ε = −N dΦ/dt; Φ = BA cosθ (weber). Motional emf ε = Blv.
**Worked example.** B = 0.5 T, l = 0.2 m, v = 5 m/s: ε = 0.5 V.
**Common errors.** Believing a steady flux induces emf.

### 6.2 Induced EMF and current
**Rules.** I = ε/R; charge Q = ΔΦ/R (independent of time).
**Worked example.** Flux change 0.02 Wb in 0.1 s, R = 5 Ω: ε = 0.2 V, I = 0.04 A.

### 6.3 Lenz's law
**Definition.** The polarity of induced emf is such that it opposes the change producing it (energy conservation).
**Common errors.** Saying induced flux always opposes the flux; it opposes the change.

> **🧠 Mnemonic — Lenz**
> **"Nature hates change"**
> The minus sign in Faraday's law: induced effect opposes the cause.
> *Why it sticks:* the induced current is an act of resistance.

### 6.4 Eddy currents
**Definition.** Circulating currents induced in bulk metals by changing flux.
**Key facts.** Uses: induction furnace, magnetic braking, speedometers; minimised by laminated cores.
**Common errors.** Saying eddy currents always help.

### 6.5 Self and mutual inductance
**Rules.** Self: ε = −L dI/dt; solenoid L = μ₀n²Al; energy U = ½LI². Mutual: ε₂ = −M dI₁/dt; M = μ₀N₁N₂A/l. Unit: henry.
**Worked example.** L = 2 H, current change 5 A in 0.1 s: ε = 100 V.
**Common errors.** Using n as total turns.

---

## Chapter 7 — Alternating Current

### 7.1 Peak and RMS values
**Rules.** I = I₀ sinωt; I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2.
**Worked example.** 220 V rms → V₀ = 311 V.
**Common errors.** Reading mains 220 V as peak.

### 7.2 Reactance and impedance
**Rules.** X_L = ωL; X_C = 1/ωC; Z = √(R² + (X_L − X_C)²); tanφ = (X_L − X_C)/R.
**Key facts.** In L, voltage leads current by 90°; in C, current leads by 90°.
**Worked example.** L = 0.1 H, f = 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω.

> **🧠 Mnemonic — phase in L and C**
> **"CIVIL"**
> C — Capacitor: I (current) leads V
> I, V — the letters between show I before V
> V, I — then V before I
> L — Inductor: V leads I
> *Why it sticks:* read CIVIL as C-I-V (I leads V) and V-I-L (V leads I).

### 7.3 LCR series circuit and resonance
**Rules.** Resonant frequency ω₀ = 1/√(LC); at resonance Z = R, I maximum. Quality factor Q = ω₀L/R = 1/(ω₀CR).
**Worked example.** L = 1 mH, C = 10 μF: f₀ = 1/(2π√10⁻⁸) = 1592 Hz.
**Common errors.** Saying impedance is maximum at resonance.

### 7.4 Power in AC circuits and power factor
**Rules.** P = V_rms I_rms cosφ; cosφ = R/Z.
**Worked example.** V = 200 V, I = 2 A, cosφ = 0.5: P = 200 W.
**Common errors.** P = VI without cosφ.

### 7.5 Wattless current
**Definition.** The component of current (I sinφ) causing no power loss, when φ = 90° (pure L or C).
**Common errors.** Calling it zero current.

### 7.6 AC generator and transformer
**Rules.** Generator: ε = NBAω sinωt. Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up: N_s > N_p.
**Key facts.** Losses: copper, iron (eddy, hysteresis), flux leakage, humming. Works only on AC.
**Worked example.** 220 V to 11 V with 2000 primary turns: N_s = 100.
**Common errors.** Believing a transformer raises power.

---

## Chapter 8 — Electromagnetic Waves

### 8.1 Displacement current
**Definition.** Maxwell's term I_d = ε₀ dΦ_E/dt, current from changing electric flux, e.g. in a charging capacitor.
**Rules.** Ampère–Maxwell law: ∮B·dl = μ₀(I_c + I_d).
**Common errors.** Saying displacement current is moving charge.

### 8.2 Transverse nature of EM waves
**Key facts.** E ⟂ B ⟂ propagation direction; c = 1/√(μ₀ε₀) = 3×10⁸ m/s; E₀/B₀ = c; energy shared equally by E and B; do not need a medium.
**Worked example.** E₀ = 60 V/m gives B₀ = 2×10⁻⁷ T.

### 8.3 Electromagnetic spectrum and uses of each band
**Key facts (long → short λ).** Radio (communication); microwaves (radar, ovens); infrared (heating, remote controls); visible (0.4–0.7 μm); ultraviolet (sterilisation, LASIK); X-rays (imaging); γ-rays (cancer therapy).
**Common errors.** Mixing infrared and UV order.

> **🧠 Mnemonic — spectrum, long to short wavelength**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma
> *Why it sticks:* standard mnemonic in decreasing wavelength order.

---

## Chapter 9 — Ray Optics and Optical Instruments

### 9.1 Reflection at spherical mirrors
**Rules.** Mirror formula 1/v + 1/u = 1/f; f = R/2; m = −v/u. New Cartesian sign convention.
**Worked example.** Concave mirror f = −10 cm, u = −15 cm: v = −30 cm, m = −2 (real, inverted).
**Common errors.** Dropping signs.

### 9.2 Refraction
**Rules.** Snell: n₁ sinθ₁ = n₂ sinθ₂; n = c/v; apparent depth = real/n.
**Worked example.** Glass n = 1.5, i = 30°: sin r = 0.5/1.5 → r = 19.5°.

### 9.3 Total internal reflection and optical fibres
**Rules.** sinθc = 1/n for denser to rarer, i > θc.
**Key facts.** Diamond θc = 24.4°. Uses: optical fibres, prisms, mirages.
**Worked example.** n = 1.5 → θc = sin⁻¹(0.667) = 41.8°.

### 9.4 Refraction at spherical surfaces
**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.
**Worked example.** Air to glass (1.5) with R = 20 cm, u = −60 cm: 1.5/v = (0.5/20) − 1/60 → v = +180 cm.

### 9.5 Lenses and the lens-maker's formula
**Rules.** 1/v − 1/u = 1/f; 1/f = (n − 1)(1/R₁ − 1/R₂); m = v/u.
**Worked example.** Convex lens, f = 20 cm, u = −30: v = 60 cm, m = −2.

### 9.6 Power of a lens
**Rules.** P = 1/f (metres), unit dioptre.
**Worked example.** f = −50 cm gives −2 D (concave).

### 9.7 Combination of thin lenses
**Rules.** 1/f = 1/f₁ + 1/f₂; P = P₁ + P₂; m = m₁m₂.
**Worked example.** +4 D and −2 D in contact: +2 D, f = 50 cm.

### 9.8 Prism and dispersion
**Rules.** δ = i + e − A; minimum deviation n = sin[(A + δm)/2]/sin(A/2); thin prism δ = (n − 1)A.
**Key facts.** Violet deviates most, red least. Dispersion because n varies with wavelength.
**Worked example.** A = 60°, δm = 30°: n = sin45°/sin30° = 1.414.

### 9.9 Microscope and astronomical telescope with magnifying power
**Rules.** Compound microscope: m = (L/f_o)(D/f_e) (image at infinity: m = (L/f_o)(D/f_e)). Telescope (normal adjustment): m = f_o/f_e; length = f_o + f_e.
**Worked example.** f_o = 100 cm, f_e = 5 cm: m = 20.
**Common errors.** Using microscope formula for telescope.

---

## Chapter 10 — Wave Optics

### 10.1 Huygens' principle
**Definition.** Every point of a wavefront acts as a source of secondary wavelets; the new wavefront is their envelope.

### 10.2 Reflection and refraction of plane waves
**Key facts.** Huygens derives i = r and Snell's law; speed and wavelength reduce in a denser medium, frequency unchanged.
**Worked example.** n = 1.5, λ_air = 600 nm → λ_glass = 400 nm.

### 10.3 Interference and Young's double-slit experiment
**Rules.** Path difference Δ = d sinθ; bright when Δ = nλ; dark when Δ = (n + ½)λ. I = 4I₀ cos²(φ/2); I_max : I_min = (a₁+a₂)²/(a₁−a₂)².
**Worked example.** Ratio of intensities 9:1 → amplitude ratio 3:1 → I_max/I_min = 16/4 = 4.

### 10.4 Fringe width
**Rules.** β = λD/d.
**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 0.6 mm.
**Common errors.** Mixing units.

### 10.5 Coherent sources
**Definition.** Sources of constant phase difference and same frequency.
**Key facts.** Independent sources are incoherent; obtained by division of a single wavefront or amplitude.

### 10.6 Diffraction at a single slit
**Rules.** Minima at a sinθ = nλ; central maximum width 2λD/a.
**Worked example.** a = 0.2 mm, λ = 500 nm, D = 2 m: width = 2 × 500×10⁻⁹ × 2/0.2×10⁻³ = 1 cm.
**Common errors.** Applying the interference formula to diffraction minima.

### 10.7 Resolving power
**Rules.** Telescope: limit θ = 1.22λ/D; microscope: d_min = 1.22λ/(2 n sinβ).
**Common errors.** Saying larger aperture lowers resolving power.

### 10.8 Polarisation and Brewster's law
**Rules.** Malus: I = I₀cos²θ. Brewster: tanθ_B = n; reflected and refracted rays are at 90°.
**Key facts.** Polarisation shows light is transverse. Unpolarised through a polaroid: I₀/2.
**Worked example.** n = √3 → θ_B = 60°.

---

## Chapter 11 — Dual Nature of Radiation and Matter

### 11.1 Photoelectric effect
**Definition.** Emission of electrons from a metal surface when light of sufficient frequency falls on it.
**Key facts.** Instantaneous; K.E. independent of intensity; photocurrent ∝ intensity; threshold frequency ν₀.

### 11.2 Hertz and Lenard observations
**Key facts.** Hertz (1887) noticed sparks enhanced by UV; Lenard studied electron emission; stopping potential V₀ independent of intensity but depends on frequency. Wave theory cannot explain threshold, no time lag.

### 11.3 Einstein's photoelectric equation
**Rules.** hν = φ₀ + K_max; K_max = eV₀; φ₀ = hν₀. Slope of V₀–ν graph = h/e.
**Worked example.** φ₀ = 2 eV, λ = 400 nm (E = 3.1 eV): K_max = 1.1 eV; V₀ = 1.1 V.
**Common errors.** Mixing eV and J.

### 11.4 Particle nature of light
**Key facts.** Photon energy E = hν = hc/λ; momentum p = h/λ; zero rest mass; intensity = photon number rate × energy.

### 11.5 Matter waves and the de Broglie relation
**Rules.** λ = h/p = h/mv; for electron accelerated through V: λ = 12.27/√V Å.
**Worked example.** V = 100 V: λ = 1.227 Å.
**Common errors.** Applying to macroscopic objects (λ unobservably small).

> **🧠 Mnemonic — photoelectric facts**
> **"Frequency Frees, Intensity Increases count"**
> Energy of electrons depends on frequency; number depends on intensity
> *Why it sticks:* F/F and I/I.

---

## Chapter 12 — Atoms

### 12.1 Alpha-particle scattering and Rutherford's nuclear model
**Key facts.** Geiger–Marsden: most α pass undeviated, few deflected, ~1 in 8000 reflect back; atom is mostly empty, with a tiny positive nucleus (~10⁻¹⁵ m). Distance of closest approach r₀ = 2kZe²/K.
**Common errors.** Calling Thomson's model correct; Rutherford could not explain stability.

### 12.2 Bohr model
**Rules.** L = nh/2π; r_n = n²a₀ (a₀ = 0.53 Å); v_n = (c/137)(Z/n); E_n = −13.6 Z²/n² eV.
**Key facts.** Stationary orbits, radiation when jumping: hν = E_i − E_f.

### 12.3 Energy levels
**Key facts.** Ground state E₁ = −13.6 eV; ionisation energy 13.6 eV; first excited E₂ = −3.4 eV.
**Worked example.** n=3→n=2: ΔE = 13.6(1/4 − 1/9) = 1.89 eV.

### 12.4 Hydrogen spectrum
**Rules.** 1/λ = R(1/n₁² − 1/n₂²), R = 1.097×10⁷ m⁻¹.
**Key facts.** Lyman (n₁=1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4), Pfund (5).
**Worked example.** Lyman limit: λ = 1/R = 91 nm.

> **🧠 Mnemonic — hydrogen series**
> **"Lazy Boys Prefer Bed, Playing"**
> Lyman, Balmer, Paschen, Brackett, Pfund
> *Why it sticks:* L-B-P-B-P in order of n₁ = 1…5.

---

## Chapter 13 — Nuclei

### 13.1 Composition and size of the nucleus
**Key facts.** Protons Z, neutrons N = A − Z; R = R₀A^{1/3}, R₀ = 1.2 fm; density about 2.3×10¹⁷ kg/m³ independent of A. Isotopes same Z; isobars same A; isotones same N. 1 u = 931.5 MeV/c².
**Worked example.** R for A = 64: 1.2 × 4 = 4.8 fm.

### 13.2 Mass–energy relation
**Rules.** E = mc².
**Worked example.** 1 u → 931.5 MeV.

### 13.3 Mass defect
**Rules.** Δm = [Zm_p + (A − Z)m_n] − M.
**Worked example.** Helium-4: Δm = 0.0304 u → 28.3 MeV.

### 13.4 Binding energy per nucleon and its variation with mass number
**Key facts.** BE = Δm c²; BE/A peaks ≈ 8.75 MeV near A = 56 (Fe), ≈ 7.6 MeV for heavy nuclei, low for light.
**Common errors.** Saying the peak is at uranium.

### 13.5 Nuclear fission and fusion
**Key facts.** Fission: heavy nucleus splits (n + U-235 → Ba + Kr + 3n + ~200 MeV), chain reaction, moderator, control rods. Fusion: light nuclei combine (4¹H → ⁴He, ~26 MeV), needs ~10⁷ K, powers stars.
**Rules.** Q = (Σm_reactants − Σm_products)c².
**Common errors.** Fusion needs high temperature to overcome Coulomb barrier.

> **🧠 Mnemonic — fission vs fusion**
> **"Fission = Fragments, Fusion = Fuses"**
> *Why it sticks:* one splits heavy nuclei, the other joins light ones.

---

## Chapter 14 — Semiconductor Electronics

### 14.1 Energy bands in conductors, semiconductors and insulators
**Key facts.** Conductor: bands overlap; semiconductor: Eg < 3 eV (Si 1.1, Ge 0.7); insulator: Eg > 3 eV.

### 14.2 Intrinsic and extrinsic semiconductors
**Key facts.** Intrinsic nₑ = n_h. n-type: pentavalent donors (P, As); p-type: trivalent acceptors (B, Al). nₑn_h = n_i².
**Common errors.** Saying n-type is negatively charged (it is neutral).

### 14.3 p-n junction
**Key facts.** Diffusion + drift form depletion region and a barrier potential (0.7 V Si, 0.3 V Ge).

### 14.4 Diode I–V characteristics in forward and reverse bias
**Key facts.** Forward: conducts beyond knee voltage; reverse: tiny leakage until breakdown.

### 14.5 Diode as half-wave and full-wave rectifier
**Key facts.** Half-wave: one diode, output frequency f. Full-wave: two diodes (centre-tap) or bridge, output frequency 2f.
**Worked example.** 50 Hz input → 100 Hz full-wave ripple.

### 14.6 LED, photodiode, solar cell, Zener diode and its use as a voltage regulator
**Key facts.** LED: forward bias, emits light. Photodiode: reverse bias, current ∝ intensity. Solar cell: no bias, converts light to emf. Zener: reverse breakdown at constant voltage, regulator with series resistor.

> **🧠 Mnemonic — biasing of optoelectronic devices**
> **"LED Lights Forward, Photodiode Pulls Reverse, Solar needs none"**
> *Why it sticks:* L/F, P/P-R.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | fields from symmetry | "Line 2, Sheet 2, Shell 0" | Line: λ/(2πε₀r); Sheet: σ/2ε₀; Shell: inside zero |
| 2 | direction of force | "Fleming's Left-Hand Rule: FBI" | F — Force (thumb); B — field (forefinger); I — current (middle finger) |
| 3 | dia/para/ferro | "Dia Dodges, Para Pulls a bit, Ferro Fastens" | Diamagnet — weakly repelled; Paramagnet — weakly attracted; Ferromagnet — strongly attracted |
| 4 | Lenz | "Nature hates change" | The minus sign in Faraday's law: induced effect opposes the cause. |
| 5 | phase in L and C | "CIVIL" | C-I-V: in a Capacitor I leads V; V-I-L: in an Inductor V leads I |
| 6 | spectrum, long to short wavelength | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma |
| 7 | photoelectric facts | "Frequency Frees, Intensity Increases count" | Energy of electrons depends on frequency; number depends on intensity |
| 8 | hydrogen series | "Lazy Boys Prefer Bed, Playing" | Lyman, Balmer, Paschen, Brackett, Pfund |
| 9 | fission vs fusion | "Fission = Fragments, Fusion = Fuses" | (see text) |
| 10 | biasing of optoelectronic devices | "LED Lights Forward, Photodiode Pulls Reverse, Solar needs none" | (see text) |

---

## Sources
- NCERT, Physics Part I and Part II, Class XII.
- Parent syllabus: `../DNHDD_Class-12_Science-PCB.md` §3.2; chapter sub-topic table: `../DNHDD_Class-12_Science-PCM.md` §3.1.
