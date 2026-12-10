---
notes_for: school|WB|Class-12|Science-PCB
board: WBCHSE
level: Class 12 (Higher Secondary, Semesters III-IV)
subject: Physics
textbook: Higher Secondary Physics (Council-approved trade titles); NCERT Physics Part I and II, Class XII
session: 2026-27
mnemonic_count: 20
last_written: 2026-10-21
---

# WBCHSE Class 12 — Physics (PCB): Complete Study Notes

*Based on the syllabus in `../WB_Class-12_Science-PCB.md` §3.2 (sub-topic detail from `../WB_Class-12_Science-PCM.md` §3.1) · Companion text: NCERT Physics Part I and II, Class XII*

## How to use these notes

Each of the ten syllabus units is a `##` section; each indicative sub-topic is its own `###` heading numbered unit.sub-topic. Every sub-topic has a definition, key facts, rules/formulas with symbols named, a worked example, common errors and, where there is a list or sequence, a 🧠 mnemonic. All mnemonics are collected in the Master List at the end. Units 1-5 are Semester III (MCQ/OMR), Units 6-10 Semester IV (descriptive). The Physics paper is identical for PCM and PCB.

> ⚠️ Unverified — the sub-topics are the standard content of the named units, not transcribed from the Council's document; the semester assignment is inferred. Values: g = 10 m/s² or 9.8 m/s² as the question states; k = 9 × 10⁹ N m² C⁻²; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².

---

## Unit 1 — Electrostatics (8 marks)

### 1.1 Electric charge and Coulomb's law

**Definition.** **Electric charge** is a basic property of matter; like charges repel, unlike attract. **Coulomb's law**: the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them.

**Key facts**
1. Charge is **quantised** (q = ne, e = 1.6 × 10⁻¹⁹ C), **conserved** and additive.
2. SI unit coulomb (C). Charging by friction, conduction, induction.
3. Force acts along the line joining the charges (central, conservative).
4. In a medium: F = F_vacuum / K, with K the dielectric constant (relative permittivity).

**Rules.** F = (1/4πε₀) q₁q₂ / r². Vector form: F₁₂ = k q₁q₂ r̂₁₂ / r². Superposition holds for many charges.

**Worked example.** Two charges 2 μC and 3 μC are 10 cm apart in air. F = 9×10⁹ × (2×10⁻⁶)(3×10⁻⁶) / (0.1)² = 9×10⁹ × 6×10⁻¹² / 0.01 = 5.4 N (repulsive).

**Common errors.** Using r in cm; forgetting the force is a vector; thinking charge can be any real number.

### 1.2 Electric field and field lines

**Definition.** The **electric field** E at a point is the force per unit positive test charge: E = F/q₀ (N C⁻¹ = V m⁻¹).

**Key facts**
1. Point charge: E = kq/r², radial.
2. Field lines start on positive, end on negative charge; never intersect; never form closed loops in electrostatics; tangent gives direction; density gives magnitude.
3. Lines are normal to a conductor's surface.
4. Field due to infinite line charge λ: E = λ/2πε₀r; infinite plane sheet σ: E = σ/2ε₀; conducting surface: σ/ε₀.

**Worked example.** Field at 30 cm from a 4 nC charge: E = 9×10⁹ × 4×10⁻⁹ / 0.09 = 400 N/C.

**Common errors.** Drawing crossing lines; using the field of a sheet (constant) as 1/r².

### 1.3 Electric dipole

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by distance 2a; **dipole moment** p = q × 2a (direction −q to +q), unit C m.

**Key facts**
1. Axial point: E = 2kp/r³ (along p); equatorial point: E = kp/r³ (opposite to p) for r ≫ a.
2. In a uniform field: net force zero; **torque** τ = p × E, magnitude pE sin θ.
3. Potential energy U = −pE cos θ; stable equilibrium θ = 0, unstable θ = 180°.
4. Potential on axis V = kp/r²; on equatorial plane V = 0.

**Worked example.** p = 4×10⁻⁹ C m in E = 5×10⁴ N/C at 30°: τ = 4×10⁻⁹ × 5×10⁴ × 0.5 = 10⁻⁴ N m.

**Common errors.** Swapping axial/equatorial factors (axial is double); saying net force is non-zero in a uniform field.

> **🧠 Mnemonic — Dipole field factors**
> **"Axis Twice, Equator Once"**
> Axial: E = 2kp/r³
> Equatorial: E = kp/r³
> *Why it sticks:* axis gets the 2.

### 1.4 Electric flux and Gauss's theorem with applications

**Definition.** **Electric flux** Φ = ∮E·dA. **Gauss's theorem**: the total flux through a closed surface equals q_enclosed/ε₀.

**Key facts**
1. Φ = q/ε₀ (vacuum); independent of the surface shape and the charge position inside.
2. Applications: infinite line charge E = λ/(2πε₀r); infinite plane sheet E = σ/2ε₀; thin spherical shell: E = kQ/r² outside, 0 inside; solid sphere uniform charge: inside E = kQr/R³.
3. Unit of flux N m² C⁻¹.

**Worked example.** A cube encloses a 8.85 nC charge: Φ = 8.85×10⁻⁹/8.85×10⁻¹² = 1000 N m²/C.

**Common errors.** Counting outside charges in q; applying Gauss's law to find E without symmetry.

### 1.5 Electric potential and equipotential surfaces

**Definition.** **Potential** at a point is work done per unit positive charge in bringing it from infinity: V = W/q (volt = J C⁻¹).

**Key facts**
1. Point charge V = kq/r; potential difference V_A − V_B = work per unit charge.
2. E = −dV/dr; E points to decreasing potential.
3. **Equipotential surface**: constant V; E ⟂ surface; no work in moving a charge on it; surfaces never intersect. For a point charge: concentric spheres; uniform field: parallel planes.
4. Potential energy of two charges U = kq₁q₂/r.

**Worked example.** Work in moving 2 μC between points at 100 V and 40 V: W = qΔV = 2×10⁻⁶ × 60 = 1.2×10⁻⁴ J.

**Common errors.** Treating V as a vector; assuming E = 0 where V = 0.

### 1.6 Conductors and dielectrics

**Definition.** **Conductors** have free charges; **dielectrics** (insulators) have bound charges and become polarised in a field.

**Key facts**
1. Conductor in electrostatics: E = 0 inside; charge only on the surface; potential constant throughout; E at surface = σ/ε₀ normal to surface.
2. **Electrostatic shielding**: cavity inside a conductor is field-free.
3. **Dielectric constant** K = C/C₀ = ε/ε₀; K = ∞ for conductors.
4. Dielectric strength: maximum field before breakdown.

**Worked example.** Why does lightning conductor work? Sharp points have high charge density (σ), ionise air, and discharge.

**Common errors.** Saying charge resides inside a conductor.

### 1.7 Polarisation

**Definition.** **Polarisation** P is the dipole moment per unit volume of a dielectric.

**Key facts**
1. **Polar** molecules (H₂O, HCl) have permanent dipole moments, random orientation, align in the field; **non-polar** (O₂, CH₄) acquire induced dipole moments.
2. Induced surface charges reduce the net field: E = E₀/K.
3. Dielectric increases capacitance: C = KC₀.
4. P = χ_e ε₀ E.

**Worked example.** A dielectric of K = 5 in a field E₀ = 10⁵ V/m: E = 2×10⁴ V/m.

**Common errors.** Saying a dielectric cancels the field fully (only reduces it).

### 1.8 Capacitors in series and parallel

**Definition.** A **capacitor** stores charge: C = Q/V (farad, F). Parallel plate: C = ε₀A/d (with dielectric, Kε₀A/d).

**Rules.** Series: 1/C = 1/C₁ + 1/C₂ + …; same charge, voltages add. Parallel: C = C₁ + C₂ + …; same voltage, charges add.

**Key facts**
1. Inserting a dielectric slab of thickness t: C = ε₀A / [d − t + t/K].
2. Capacitance depends on geometry and medium, not charge or voltage.
3. Spherical conductor: C = 4πε₀R.

**Worked example.** 4 μF and 12 μF in series: C = (4×12)/(16) = 3 μF; in parallel: 16 μF.

**Common errors.** Applying the resistor rule (series adds) to capacitors.

> **🧠 Mnemonic — Series vs parallel (opposite of resistors)**
> **"Capacitors: Parallel Adds"**
> Capacitor parallel — C adds
> Capacitor series — reciprocals add
> *Why it sticks:* for resistors, series adds; capacitors do the reverse.

### 1.9 Energy stored in a capacitor

**Definition.** Energy stored in a charged capacitor: U = ½CV² = ½QV = Q²/2C.

**Key facts**
1. **Energy density** u = ½ε₀E² (J m⁻³).
2. Battery connected: V constant when dielectric inserted; isolated: Q constant.
3. Redistribution of charge between two capacitors loses energy as heat: ΔU = C₁C₂(V₁−V₂)² / 2(C₁+C₂).

**Worked example.** 10 μF charged to 200 V: U = ½ × 10×10⁻⁶ × 4×10⁴ = 0.2 J.

**Common errors.** Forgetting ½; assuming energy is conserved in charge sharing.

---

## Unit 2 — Current Electricity (8 marks)

### 2.1 Electric current and drift velocity

**Definition.** **Current** I = dq/dt (ampere). **Drift velocity** v_d is the average velocity of free electrons in a conductor under a field.

**Key facts**
1. I = n e A v_d; n = electron density.
2. v_d = (eE/m)τ, τ = relaxation time; **mobility** μ = v_d/E.
3. v_d ~ 10⁻⁴ m/s (tiny); signal moves at nearly light speed because field is set up instantly.
4. Current density J = I/A = σE.

**Worked example.** Cu wire, A = 1 mm², I = 3 A, n = 8.5×10²⁸ m⁻³: v_d = 3 / (8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 2.2×10⁻⁴ m/s.

**Common errors.** Confusing drift velocity with speed of signal; direction of conventional current opposite to electron flow.

### 2.2 Ohm's law

**Definition.** At constant temperature, the current through a conductor is proportional to the potential difference: V = IR.

**Key facts**
1. R = V/I (ohm). Ohmic (metals) vs non-ohmic (diode, thermistor).
2. Microscopic form: J = σE.
3. Power P = VI = I²R = V²/R; energy H = I²Rt (Joule's law). 1 kWh = 3.6×10⁶ J.

**Worked example.** 100 W, 220 V bulb: R = V²/P = 484 Ω; I = 0.45 A.

**Common errors.** Applying Ohm's law to non-ohmic devices as a general law.

### 2.3 Resistivity and its temperature dependence

**Definition.** **Resistivity** ρ is the resistance of unit-length, unit-area material: R = ρl/A (Ω m).

**Key facts**
1. ρ = m/(ne²τ); depends on the material and temperature, not geometry.
2. Metals: ρ increases with T: ρ_T = ρ₀[1 + α(T − T₀)]; α positive.
3. Semiconductors and insulators: ρ decreases with T (α negative).
4. Alloys (constantan, manganin, nichrome): high ρ, small α; used for standard resistors and heating elements.
5. Colour code: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.

**Worked example.** Wire stretched to double length: A halves, R becomes 4R.

**Common errors.** Saying resistivity depends on length.

> **🧠 Mnemonic — Resistor colour code**
> **"BB ROY of Great Britain had a Very Good Wife"**
> B — Black 0, B — Brown 1
> R — Red 2, O — Orange 3, Y — Yellow 4
> G — Green 5, B — Blue 6, V — Violet 7, G — Grey 8, W — White 9
> *Why it sticks:* a standard classroom sentence.

### 2.4 Series and parallel combinations

**Rules.** Series: R = R₁ + R₂ + …; same current. Parallel: 1/R = 1/R₁ + 1/R₂ + …; same voltage; R < smallest.

**Key facts**
1. Two in parallel: R = R₁R₂/(R₁+R₂).
2. n identical resistors R: series nR; parallel R/n.
3. Cells in series: emf adds; in parallel: emf same, internal resistance reduced.

**Worked example.** 6 Ω and 3 Ω in parallel: 6×3/9 = 2 Ω.

**Common errors.** Adding reciprocals in series.

### 2.5 Internal resistance and EMF

**Definition.** **EMF** ε is work done per unit charge by the source in a complete circuit; **terminal voltage** V = ε − Ir; r = internal resistance.

**Key facts**
1. I = ε/(R + r); on open circuit V = ε; on short circuit I = ε/r.
2. Maximum power transfer when R = r.
3. Terminal voltage > ε while charging (V = ε + Ir).

**Worked example.** ε = 2 V, r = 0.5 Ω, R = 4.5 Ω: I = 2/5 = 0.4 A; V = 2 − 0.2 = 1.8 V.

**Common errors.** Equating emf and terminal voltage in a closed circuit.

### 2.6 Kirchhoff's rules

**Definition.** **KCL (junction rule)**: ΣI in = ΣI out (charge conservation). **KVL (loop rule)**: Σ(emf) = Σ(IR) in a closed loop (energy conservation).

**Key facts**
1. Sign convention: potential drop when moving along current through R (−IR); gain when crossing a cell from − to + (+ε).
2. Choose independent loops; solve simultaneous equations.

**Worked example.** At a junction, 3 A and 2 A enter and I leaves: I = 5 A.

**Common errors.** Sign errors on cells and drops.

> **🧠 Mnemonic — Kirchhoff's two laws**
> **"Junction = Charge, Loop = Energy"**
> KCL (junction) — conservation of charge
> KVL (loop) — conservation of energy
> *Why it sticks:* J-C, L-E pairs.

### 2.7 Wheatstone bridge

**Definition.** A bridge of four resistances P, Q, R, S with a galvanometer; **balanced** when no current flows through the galvanometer.

**Rules.** Balance: P/Q = R/S. The bridge is most sensitive when all four resistances are of the same order.

**Worked example.** P = 10 Ω, Q = 20 Ω, R = 15 Ω; S = RQ/P = 30 Ω.

**Common errors.** Mixing ratio arms.

### 2.8 Metre bridge

**Definition.** A practical Wheatstone bridge with a 1 m wire used to find unknown resistance.

**Rules.** R/S = l/(100 − l), where l is the balance length from the left end. X = R(100 − l)/l.

**Key facts**
1. Wire of uniform cross-section; end resistances are minimised by using copper strips; best accuracy near l = 50 cm.
2. Interchange R and X to remove end errors.

**Worked example.** R = 10 Ω, l = 40 cm: X = 10 × 60/40 = 15 Ω.

**Common errors.** Measuring l from the wrong end.

### 2.9 Potentiometer

**Definition.** A **potentiometer** is a long uniform wire carrying steady current used to compare emfs or measure internal resistance without drawing current at balance.

**Rules.** Potential gradient k = V/L. Compare emfs: ε₁/ε₂ = l₁/l₂. Internal resistance r = R(l₁ − l₂)/l₂.

**Key facts**
1. Superior to voltmeter: draws no current at balance, so measures true emf.
2. Sensitivity increases with longer wire (smaller gradient).

**Worked example.** l₁ = 60 cm and l₂ = 40 cm with R = 10 Ω: r = 10×20/40 = 5 Ω.

**Common errors.** Taking r from l₂ − l₁ with wrong ratio.

---

## Unit 3 — Magnetic Effect of Current and Magnetism (8 marks)

### 3.1 Biot–Savart law

**Definition.** The magnetic field at a point due to a current element Idl is dB = (μ₀/4π) I dl sin θ / r².

**Key facts**
1. μ₀ = 4π × 10⁻⁷ T m A⁻¹. Direction by right-hand rule (dl × r̂).
2. Valid for steady current elements; field ⟂ both dl and r.
3. Tesla (T) = N A⁻¹ m⁻¹; 1 T = 10⁴ gauss.

**Worked example.** B at the centre of a circular loop of radius 5 cm, I = 2 A: B = μ₀I/2R = 4π×10⁻⁷×2/(0.1) = 2.5×10⁻⁵ T.

**Common errors.** Using θ between dl and B rather than dl and r.

### 3.2 Ampère's circuital law

**Definition.** ∮B·dl = μ₀ I_enclosed.

**Key facts**
1. Useful for symmetric current distributions.
2. Infinite straight wire: B = μ₀I/2πr; inside a long cylindrical wire B = μ₀Ir/2πR²; toroid B = μ₀nI.

**Worked example.** B at 10 cm from a 5 A wire: 4π×10⁻⁷ × 5 / (2π × 0.1) = 10⁻⁵ T.

**Common errors.** Using currents outside the loop.

### 3.3 Field due to a straight conductor, circular loop and solenoid

**Rules**
1. Straight wire: B = μ₀I/2πr. Finite wire: B = (μ₀I/4πr)(sin φ₁ + sin φ₂).
2. Circular loop at centre: B = μ₀NI/2R; on axis: B = μ₀NIR²/[2(R² + x²)^{3/2}].
3. Long solenoid: B = μ₀nI (inside, uniform), 0 outside; n = turns per unit length. With iron core B = μ₀μ_r nI.

**Worked example.** Solenoid 500 turns/m, I = 2 A: B = 4π×10⁻⁷ × 500 × 2 = 1.26×10⁻³ T.

**Common errors.** Using the total number of turns for n; saying the field outside is large.

### 3.4 Force on a moving charge and on a current-carrying conductor

**Definition.** Lorentz force F = q(E + v × B); magnetic part F = qvB sin θ.

**Key facts**
1. Force ⟂ v: no work, speed constant. Path: circle radius r = mv/qB; period T = 2πm/qB; frequency independent of speed (cyclotron).
2. Current-carrying conductor: F = BIl sin θ (Fleming's left-hand rule).
3. Force between parallel currents: F/l = μ₀I₁I₂/2πd; attractive if same direction. Defines the **ampere**.
4. Velocity selector: v = E/B.

**Worked example.** Proton (1.6×10⁻¹⁹ C, 1.67×10⁻²⁷ kg) at 10⁶ m/s in B = 0.1 T: r = mv/qB = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹×0.1) = 0.104 m.

**Common errors.** Saying magnetic force does work; reversing direction for negative charges.

> **🧠 Mnemonic — Fleming's left-hand rule (motors)**
> **"FBI: Force, B-field, I-current"**
> Thumb — Force (motion)
> First finger — Field (B)
> Second finger — Current (I)
> *Why it sticks:* FBI = F, B, I.

### 3.5 Torque on a current loop

**Definition.** A planar loop in a uniform B experiences torque τ = NIAB sin θ, i.e. τ = m × B with magnetic moment m = NIA.

**Key facts**
1. Net force zero.
2. Magnetic moment direction by right-hand thumb rule.
3. Atom: m = IA with orbital motion; Bohr magneton μ_B = eħ/2m_e = 9.27×10⁻²⁴ A m².
4. Potential energy U = −m·B.

**Worked example.** N = 100, I = 2 A, A = 0.01 m², B = 0.5 T, θ = 90°: τ = 100×2×0.01×0.5 = 1 N m.

**Common errors.** θ taken between normal and field vs plane and field.

### 3.6 Moving-coil galvanometer

**Definition.** An instrument detecting/measuring small current using torque on a coil in a radial field.

**Rules.** Deflection φ: NIAB = kφ, so I = (k/NAB)φ. Current sensitivity = φ/I = NAB/k; voltage sensitivity = NAB/(kR).

**Key facts**
1. Radial field (concave poles with soft iron core) keeps torque constant and the scale linear.
2. **Ammeter**: shunt S = I_gG/(I − I_g) in parallel. **Voltmeter**: series R = V/I_g − G.
3. Increasing turns raises current sensitivity but also resistance, so voltage sensitivity may not rise.

**Worked example.** G = 50 Ω, I_g = 2 mA; to read 1 A: S = 0.002×50/0.998 = 0.1 Ω.

**Common errors.** Putting the shunt in series.

### 3.7 Bar magnet and magnetic dipole

**Definition.** A **bar magnet** behaves as a magnetic dipole with moment m (A m²).

**Key facts**
1. Axial field B = (μ₀/4π) 2m/r³; equatorial B = (μ₀/4π) m/r³ (opposite to m).
2. Torque τ = mB sin θ; U = −mB cos θ.
3. Magnetic field lines are closed loops; no isolated monopoles (Gauss's law for magnetism: net flux = 0).
4. A solenoid is equivalent to a bar magnet.

**Worked example.** Axial field ratio to equatorial at the same distance = 2:1.

**Common errors.** Saying magnetic lines start at N and end at S (they continue inside).

### 3.8 Earth's magnetism

**Definition.** Earth behaves like a magnetic dipole with its south pole near geographic north.

**Key facts**
1. **Elements**: declination (D), dip or inclination (δ), horizontal component B_H.
2. B_H = B_E cos δ; V = B_E sin δ; tan δ = V/B_H.
3. Dip 0° at magnetic equator, 90° at poles.
4. Magnetic meridian; neutral points.

**Worked example.** B_H = 0.3 G, δ = 60°: B_E = 0.3/cos 60° = 0.6 G.

**Common errors.** Placing the magnetic north pole of the earth at geographic north.

> **🧠 Mnemonic — Earth's magnetic elements**
> **"D-D-H: Declination, Dip, Horizontal"**
> D — Declination
> D — Dip (inclination)
> H — Horizontal component
> *Why it sticks:* three letters = the three elements.

### 3.9 Dia-, para- and ferromagnetism

**Definition.** Classification by response to an external field.

**Key facts**

| Type | χ | μ_r | Example | Behaviour |
|---|---|---|---|---|
| Diamagnetic | small negative | slightly < 1 | Bi, Cu, water, Au | weakly repelled; no dipoles |
| Paramagnetic | small positive | slightly > 1 | Al, Na, O₂ | weakly attracted; χ ∝ 1/T (Curie law) |
| Ferromagnetic | large positive | ≫ 1 | Fe, Co, Ni | strongly attracted; domains; hysteresis |

1. **Curie temperature**: ferromagnetic → paramagnetic above T_c.
2. Hysteresis: soft iron (low retentivity, coercivity) for electromagnets, transformers; steel (high) for permanent magnets.
3. Relation: μ_r = 1 + χ; B = μ₀(H + M).

**Worked example.** Material has μ_r = 0.99998: diamagnetic.

**Common errors.** Saying paramagnetism is independent of temperature.

> **🧠 Mnemonic — Magnetic materials**
> **"Dia Drives away, Para Pulls a little, Ferro Fastens"**
> Diamagnetic — repelled
> Paramagnetic — weakly attracted
> Ferromagnetic — strongly attracted
> *Why it sticks:* D-D, P-P, F-F alliteration.

---
## Unit 4 — Electromagnetic Induction and Alternating Current (8 marks)

### 4.1 Faraday's laws

**Definition.** **Faraday's laws**: (1) an emf is induced whenever the magnetic flux linked with a circuit changes; (2) the magnitude of induced emf equals the rate of change of flux: ε = −N dΦ/dt.

**Key facts**
1. Φ = B A cos θ (weber, Wb = T m²).
2. Flux can change by changing B, A or θ.
3. Induced charge q = ΔΦ/R (independent of time taken).
4. Experiments: magnet-coil, coil-coil (Faraday, Henry).

**Worked example.** Coil of 100 turns, flux changes from 0.02 Wb to 0.01 Wb in 0.1 s: |ε| = 100 × 0.01/0.1 = 10 V.

**Common errors.** Saying emf depends on flux itself, not its rate of change.

### 4.2 Lenz's law

**Definition.** The direction of induced emf/current is such that it opposes the change in flux that produces it.

**Key facts**
1. The negative sign in Faraday's law expresses Lenz's law; it is a consequence of conservation of energy.
2. Approaching N pole: face of coil becomes N (repels).
3. Opposition → work must be done, converted into electrical energy.

**Worked example.** A magnet's N pole moves into a coil: the near end becomes N-polarity, current anticlockwise as seen from the magnet.

**Common errors.** Saying induced current opposes the flux itself (it opposes the *change*).

### 4.3 Motional EMF

**Definition.** The emf induced in a conductor moving in a magnetic field: ε = B l v (for l, v, B mutually perpendicular).

**Key facts**
1. Rod of length l rotating with ω about one end: ε = ½ B ω l².
2. Force on rod F = B²l²v/R; power dissipated P = B²l²v²/R.
3. Fleming's right-hand rule gives current direction.

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T: ε = 0.2 × 0.5 × 4 = 0.4 V.

**Common errors.** Using ½ for a translating rod.

### 4.4 Self and mutual inductance

**Definition.** **Self-inductance** L: Φ = LI, ε = −L dI/dt (henry). **Mutual inductance** M: Φ₂ = MI₁, ε₂ = −M dI₁/dt.

**Key facts**
1. Solenoid: L = μ₀n²Al; energy stored U = ½LI².
2. Coaxial solenoids: M = μ₀n₁n₂πr₁²l.
3. Coupled coils: M = k√(L₁L₂), k ≤ 1.
4. Series coils: L = L₁ + L₂ ± 2M.
5. L is the electrical "inertia" – opposes change in current.

**Worked example.** L = 5 H, current changes by 2 A in 0.5 s: ε = 5 × 2/0.5 = 20 V.

**Common errors.** Saying inductance depends on the current.

### 4.5 Eddy currents

**Definition.** **Eddy currents** are circulating currents induced in a bulk conductor by a changing flux.

**Key facts**
1. Uses: induction furnace, electromagnetic damping (galvanometer, balance), electric brakes in trains, induction cooker, speedometer.
2. Reduced by **laminating** the core (transformer, dynamo).
3. Cause of heating losses.

**Worked example.** Why is a transformer core laminated? To raise resistance paths and cut eddy-current heating.

**Common errors.** Calling eddy currents useful only; they are mostly a loss in machines.

### 4.6 AC through resistor, inductor and capacitor

**Definition.** AC: i = i₀ sin ωt; **rms value** I_rms = I₀/√2 = 0.707 I₀; mean over a cycle = 0.

**Key facts**
1. Resistor: V and I in phase; R.
2. Inductor: current lags voltage by π/2; reactance X_L = ωL = 2πfL.
3. Capacitor: current leads voltage by π/2; X_C = 1/ωC.
4. Reactances measured in ohms; DC: X_L = 0, X_C = ∞.
5. Power in pure L or C = 0 (average).

**Worked example.** 220 V rms mains: peak = 220√2 = 311 V.

**Common errors.** Using peak values for heating calculations.

> **🧠 Mnemonic — Phase relations in AC**
> **"ELI the ICE man"**
> ELI — in an inductor (L), E (voltage) leads I (current)
> ICE — in a capacitor (C), I (current) leads E (voltage)
> *Why it sticks:* a person's name hides both rules.

### 4.7 LCR series circuit and resonance

**Definition.** For series LCR: impedance Z = √[R² + (X_L − X_C)²]; tan φ = (X_L − X_C)/R.

**Key facts**
1. Resonance when X_L = X_C: ω₀ = 1/√(LC), f₀ = 1/2π√(LC). At resonance Z = R (minimum), current maximum, φ = 0.
2. **Quality factor** Q = ω₀L/R = (1/R)√(L/C); larger Q → sharper resonance. Bandwidth = ω₀/Q.
3. Applications: tuning of radio.
4. Below f₀ circuit is capacitive; above it, inductive.

**Worked example.** L = 1 H, C = 100 μF: f₀ = 1/(2π√(10⁻⁴)) = 1/(2π × 10⁻²) = 15.9 Hz.

**Common errors.** Saying impedance is maximum at resonance.

### 4.8 Power factor and wattless current

**Definition.** Average power P = V_rms I_rms cos φ; **power factor** cos φ = R/Z.

**Key facts**
1. For pure L or C, φ = 90°, P = 0; current with zero average power is **wattless (idle) current**.
2. Low power factor means wasted current in lines; improved by adding capacitors.

**Worked example.** V = 200 V, I = 5 A, φ = 60°: P = 200 × 5 × 0.5 = 500 W.

**Common errors.** Using apparent power VI as true power.

### 4.9 Transformer

**Definition.** A device changing AC voltage by mutual induction.

**Rules.** V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up N_s > N_p; step-down N_s < N_p.

**Key facts**
1. Losses: copper (resistance), iron (eddy currents/hysteresis), flux leakage, hum (magnetostriction). Efficiency = P_out/P_in.
2. Core: soft iron, laminated.
3. Used in power transmission at high voltage to reduce I²R loss.

**Worked example.** 220 V to 11 V with 2000 primary turns: N_s = 100.

**Common errors.** Using a transformer with DC.

### 4.10 AC generator

**Definition.** A machine converting mechanical energy to electrical energy by rotating a coil in B.

**Rules.** ε = NBAω sin ωt; peak ε₀ = NBAω.

**Key facts**
1. Slip rings and brushes give AC; commutator in DC generator.
2. India's mains: 50 Hz.
3. Large generators: stationary armature.

**Worked example.** N = 100, A = 0.1 m², B = 0.5 T, ω = 100 rad/s: ε₀ = 100×0.5×0.1×100 = 500 V.

**Common errors.** Mixing f and ω (ω = 2πf).

---

## Unit 5 — Electromagnetic Waves (3 marks)

### 5.1 Displacement current

**Definition.** **Displacement current** I_d = ε₀ dΦ_E/dt, current due to a changing electric field (Maxwell).

**Key facts**
1. Modified Ampère's law: ∮B·dl = μ₀(I_c + I_d).
2. Present between capacitor plates while charging; ensures continuity of current.

**Worked example.** In a charging capacitor, I_d between the plates equals the conduction current I_c in the wires.

**Common errors.** Believing I_d is flow of charge.

### 5.2 Maxwell's equations (qualitative)

**Key facts**
1. Gauss's law (E): ∮E·dA = q/ε₀.
2. Gauss's law (B): ∮B·dA = 0 (no monopole).
3. Faraday's law: ∮E·dl = −dΦ_B/dt.
4. Ampère–Maxwell law: ∮B·dl = μ₀I + μ₀ε₀ dΦ_E/dt.
5. Together with the Lorentz force they describe all electromagnetism and predict EM waves with c = 1/√(μ₀ε₀).

**Worked example.** c = 1/√(4π×10⁻⁷ × 8.85×10⁻¹²) ≈ 3×10⁸ m/s.

**Common errors.** Forgetting the displacement-current term.

> **🧠 Mnemonic — Maxwell's four**
> **"GG-FA"**
> G — Gauss (electric)
> G — Gauss (magnetic)
> F — Faraday
> A — Ampère–Maxwell
> *Why it sticks:* four initials in the usual order.

### 5.3 Nature and characteristics of electromagnetic waves

**Definition.** Transverse waves of coupled oscillating E and B fields.

**Key facts**
1. E ⟂ B ⟂ direction of propagation; in phase; E₀/B₀ = c.
2. Speed in vacuum c = 3×10⁸ m/s; in medium v = 1/√(με).
3. No medium needed; carry energy and momentum; energy density equally shared between E and B.
4. Hertz produced them (1887); Marconi, J. C. Bose studied microwaves.

**Worked example.** E₀ = 30 V/m: B₀ = 30/3×10⁸ = 10⁻⁷ T.

**Common errors.** Saying they are longitudinal or need a medium.

### 5.4 The electromagnetic spectrum and the uses of each band

**Key facts** (decreasing wavelength)
1. Radio waves (>0.1 m) — communication, broadcasting.
2. Microwaves (1 mm–0.1 m) — radar, microwave oven, satellite.
3. Infrared (700 nm–1 mm) — heating, remote controls, night vision, "heat waves".
4. Visible (400–700 nm) — vision.
5. Ultraviolet (1 nm–400 nm) — sterilisation, LASIK, absorbed by ozone.
6. X-rays (0.01–10 nm) — medical imaging, crystallography.
7. Gamma rays (<0.01 nm) — cancer treatment, nuclear.

**Worked example.** λ for f = 5×10¹⁴ Hz: 3×10⁸/5×10¹⁴ = 600 nm (orange-yellow).

**Common errors.** Mixing order of microwave and infrared.

> **🧠 Mnemonic — EM spectrum (long to short wavelength)**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-ray
> G — Gamma
> *Why it sticks:* a silly invasion story; it also runs lowest to highest frequency.

---

## Unit 6 — Optics (14 marks)

### 6.1 Reflection at spherical mirrors

**Definition.** Mirror formula 1/v + 1/u = 1/f, with f = R/2 (Cartesian sign convention: distances from pole; incident direction positive).

**Key facts**
1. Magnification m = −v/u = h′/h.
2. Concave mirror: real inverted image except when object within f (virtual, erect, enlarged); convex: always virtual, erect, diminished.
3. Rules for rays: parallel → through focus; through centre → returns.

**Worked example.** Object 20 cm from concave mirror, f = −10 cm: 1/v = 1/f − 1/u = −1/10 + 1/20 = −1/20 → v = −20 cm, m = −1 (real, inverted, same size).

**Common errors.** Omitting signs; using R = f.

### 6.2 Refraction and total internal reflection

**Definition.** **Snell's law**: n₁ sin i = n₂ sin r; n = c/v.

**Key facts**
1. Apparent depth = real depth/n.
2. **TIR**: light going from denser to rarer, angle > critical angle θc: sin θc = 1/n.
3. Uses: optical fibres, prisms, diamond brilliance, mirage.
4. Lateral shift in a slab; refractive index depends on wavelength.

**Worked example.** n(glass) = 1.5: θc = sin⁻¹(1/1.5) = 41.8°.

**Common errors.** TIR from rarer to denser.

### 6.3 Refraction at spherical surfaces

**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. Sign convention as mirrors; R positive when centre lies on the refracted side.
2. Apparent position of an object below water follows from R → ∞.

**Worked example.** Air to glass (n = 1.5) convex surface R = +20 cm; object at u = −100 cm: 1.5/v = 0.5/20 − 1/100 → 1.5/v = 0.015 → v = 100 cm.

**Common errors.** Swapping n₁ and n₂.

### 6.4 Lens-maker's formula

**Rules.** 1/f = (n − 1)(1/R₁ − 1/R₂); lens formula 1/v − 1/u = 1/f; m = v/u; power P = 1/f (dioptre, f in metres).

**Key facts**
1. n is relative to the surrounding medium: (n_l/n_m − 1).
2. Convex lens f positive; concave lens negative.
3. Power of combined thin lenses in contact: P = P₁ + P₂.

**Worked example.** Biconvex n = 1.5, R₁ = +20 cm, R₂ = −20 cm: 1/f = 0.5 × (1/20 + 1/20) = 0.05 → f = 20 cm.

**Common errors.** Using the wrong sign for R₂.

### 6.5 Thin lenses in combination

**Rules.** In contact: 1/f = 1/f₁ + 1/f₂; m = m₁ m₂. Separated by d: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).

**Key facts**
1. Achromatic doublet: ω₁/f₁ + ω₂/f₂ = 0.
2. Image from first lens is object for second.

**Worked example.** +10 cm and −20 cm in contact: 1/f = 0.1 − 0.05 = 0.05 → f = 20 cm.

**Common errors.** Adding f instead of power.

### 6.6 Prism and dispersion

**Rules.** Prism: n = sin[(A + δ_m)/2] / sin(A/2); δ = i + e − A. For small A: δ = (n − 1)A.

**Key facts**
1. At minimum deviation i = e and r₁ = r₂ = A/2.
2. **Dispersion**: splitting of white light, as n varies with wavelength (n_violet > n_red). Cauchy: n = a + b/λ².
3. Dispersive power ω = (n_v − n_r)/(n_y − 1).
4. Rainbow: refraction + TIR + dispersion in raindrops.

**Worked example.** A = 60°, δ_m = 30°: n = sin 45°/sin 30° = 1.414.

**Common errors.** Saying red bends more.

> **🧠 Mnemonic — Colours of the spectrum**
> **"VIBGYOR"**
> V — Violet, I — Indigo, B — Blue, G — Green, Y — Yellow, O — Orange, R — Red
> *Why it sticks:* the standard acronym; violet bends most.

### 6.7 Scattering

**Definition.** **Scattering** is redirection of light by particles; Rayleigh scattering ∝ 1/λ⁴.

**Key facts**
1. Blue sky, red sunrise/sunset (blue scattered away over a long path); danger signals red (least scattered).
2. Clouds white: large droplets scatter all colours (Mie).
3. Tyndall effect in colloids.

**Worked example.** Why is the sky blue? Shorter wavelengths are scattered more.

**Common errors.** Saying violet is seen because the eye is more sensitive (partly: absorption and eye sensitivity).

### 6.8 Microscope and telescope

**Key facts**
1. **Simple microscope**: m = 1 + D/f (image at D = 25 cm); m = D/f at infinity.
2. **Compound microscope**: m = (v₀/u₀)(1 + D/f_e) ≈ (L/f₀)(D/f_e) (final image at infinity: m = L D/(f₀ f_e)); L = tube length.
3. **Astronomical telescope**: m = −f₀/f_e (normal adjustment); length L = f₀ + f_e; near point: m = −(f₀/f_e)(1 + f_e/D).
4. Reflecting telescope: avoids chromatic aberration, larger aperture and brighter.
5. Resolving power of telescope ∝ D/λ; of microscope ∝ 2n sin θ/1.22λ.

**Worked example.** f₀ = 100 cm, f_e = 5 cm: m = 20; length = 105 cm.

**Common errors.** Using f_e as the larger focal length for a microscope objective.

### 6.9 Huygens' principle

**Definition.** Every point on a wavefront is a source of secondary wavelets; the new wavefront is the forward envelope of these.

**Key facts**
1. Wavefronts: spherical (point source), plane (distant source), cylindrical (line source).
2. Reflection and refraction derived; λ and v change on entering a medium, f remains constant: n = c/v = λ₀/λ.
3. Light is a wave: wave nature established by Young.

**Worked example.** Light of λ = 600 nm enters glass n = 1.5: λ = 400 nm.

**Common errors.** Saying frequency changes on refraction.

### 6.10 Interference and Young's double-slit experiment

**Definition.** **Interference** is superposition of coherent waves giving alternate maxima and minima.

**Rules.** Path difference Δ = d sin θ = yd/D. Bright: Δ = nλ; dark: Δ = (n + ½)λ. Fringe width β = λD/d. Intensity I = I₁ + I₂ + 2√(I₁I₂)cos φ; I_max/I_min = (a₁+a₂)²/(a₁−a₂)².

**Key facts**
1. Sources must be coherent (constant phase difference).
2. Central fringe bright; all fringes equal width.
3. White light: central white with coloured fringes.
4. In water β becomes β/n.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10⁻⁷ × 1 / 10⁻³ = 0.6 mm.

**Common errors.** Using coherent for two independent bulbs.

### 6.11 Diffraction at a single slit

**Definition.** **Diffraction** is bending of light around obstacles/apertures of size ~λ.

**Rules.** Minima: a sin θ = nλ (n = ±1, ±2...). Central maximum width = 2λD/a; angular width 2λ/a.

**Key facts**
1. Central maximum brightest and twice as wide as the others; secondary maxima weaker.
2. Narrower slit → wider pattern.
3. Resolving power of eye: 1.22λ/a (Rayleigh).

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: width = 2 × 5×10⁻⁷ × 1/2×10⁻⁴ = 5 mm.

**Common errors.** Confusing interference (fringes of equal width) with diffraction (unequal).

> **🧠 Mnemonic — Young's vs single-slit**
> **"Young = equal, Single = Central-big"**
> Young's double slit — equal fringe widths
> Single slit — central maximum twice as wide
> *Why it sticks:* one-line contrast.

### 6.12 Polarisation and Brewster's law

**Definition.** **Polarisation** restricts the vibrations of light to one plane (proves transverse nature).

**Rules.** **Malus' law**: I = I₀ cos²θ. **Brewster's law**: n = tan θ_p; reflected and refracted rays are perpendicular at θ_p.

**Key facts**
1. Unpolarised through a polaroid: intensity halves.
2. Methods: reflection, scattering, double refraction, polaroids.
3. Uses: sunglasses, 3D films, stress analysis, LCDs.

**Worked example.** n = √3: θ_p = tan⁻¹√3 = 60°.

**Common errors.** Saying sound waves can be polarised.

---
## Unit 7 — Dual Nature of Radiation and Matter (4 marks)

### 7.1 Photoelectric effect and Einstein's photoelectric equation

**Definition.** The **photoelectric effect** is emission of electrons from a metal surface when light of sufficient frequency falls on it.

**Rules.** Einstein: hν = φ₀ + K_max, i.e. K_max = hν − hν₀ = eV₀. h = 6.63×10⁻³⁴ J s.

**Key facts**
1. Threshold frequency ν₀: no emission below it, however intense.
2. K_max depends on ν (linear), not on intensity; photocurrent ∝ intensity.
3. Emission is instantaneous (~10⁻⁹ s).
4. Stopping potential V₀: eV₀ = K_max; graph V₀ vs ν is a straight line, slope h/e.
5. Wave theory fails on threshold, instantaneity, and K_max independence of intensity.
6. Photon energy E = hν = hc/λ = 1240/λ(nm) eV.

**Worked example.** λ = 400 nm on a metal φ₀ = 2.0 eV: E = 3.1 eV; K_max = 1.1 eV; V₀ = 1.1 V.

**Common errors.** Saying intensity affects K_max; using eV and J together.

### 7.2 Work function

**Definition.** The **work function** φ₀ is the minimum energy needed to remove an electron from a metal surface: φ₀ = hν₀.

**Key facts**
1. Typical: Cs 2.14 eV (lowest), Na 2.75 eV, Pt 5.65 eV.
2. 1 eV = 1.6×10⁻¹⁹ J.
3. Threshold wavelength λ₀ = hc/φ₀.

**Worked example.** φ₀ = 2.5 eV: ν₀ = 2.5 × 1.6×10⁻¹⁹/6.63×10⁻³⁴ = 6.0×10¹⁴ Hz.

**Common errors.** Taking φ₀ as the kinetic energy of emitted electrons.

### 7.3 Particle nature of light

**Key facts**
1. Light consists of photons: energy hν, momentum p = h/λ = hν/c, zero rest mass, speed c.
2. Photon number is not conserved; energy and momentum are.
3. Intensity ∝ number of photons per unit time per area.
4. Compton effect supports photon momentum.

**Worked example.** Photon of 500 nm: p = 6.63×10⁻³⁴/5×10⁻⁷ = 1.33×10⁻²⁷ kg m/s.

**Common errors.** Assigning rest mass to a photon.

### 7.4 de Broglie hypothesis

**Definition.** Matter has wave nature: λ = h/p = h/mv.

**Key facts**
1. For an electron accelerated through V: λ = 12.27/√V Å.
2. Particle of KE K: λ = h/√(2mK).
3. Macroscopic objects have negligible λ.
4. Waves are matter waves; supports Bohr's quantisation (2πr = nλ).

**Worked example.** Electron through 100 V: λ = 12.27/10 = 1.227 Å.

**Common errors.** Saying matter waves are electromagnetic.

### 7.5 Davisson–Germer experiment

**Definition.** Experiment (1927) in which electrons scattered from a nickel crystal showed diffraction, confirming de Broglie waves.

**Key facts**
1. Electron beam of 54 V scattered; peak intensity at θ = 50° (sample at 65° to the beam).
2. Bragg: 2d sin θ = nλ; the measured wavelength (0.165 nm) agreed with the de Broglie value (0.167 nm).
3. G. P. Thomson also observed diffraction through thin films.

**Worked example.** 54 V: λ = 12.27/√54 = 1.67 Å.

**Common errors.** Mixing with the Rutherford scattering experiment.

> **🧠 Mnemonic — Dual-nature milestones**
> **"Hertz Hits, Einstein Explains, de Broglie Dares, Davisson Delivers"**
> Hertz — discovered photoelectric emission
> Einstein — photon explanation
> de Broglie — matter waves
> Davisson (and Germer) — electron diffraction proof
> *Why it sticks:* four people, four verbs in time order.

---

## Unit 8 — Atoms and Nuclei (6 marks)

### 8.1 Rutherford's model

**Definition.** Rutherford (α-scattering, Geiger–Marsden) proposed a nuclear atom: dense, positive nucleus with electrons orbiting.

**Key facts**
1. Most α-particles pass straight; few deflect; about 1 in 8000 reflect back at >90°.
2. Nuclear size ~10⁻¹⁵ m vs atom ~10⁻¹⁰ m.
3. Distance of closest approach (head-on, α of kinetic energy K on nucleus of charge Ze): r₀ = (1/4πε₀)(2Ze²/K). Impact parameter b = (1/4πε₀)(Ze² cot(θ/2)/K) — smaller b gives larger deflection.
4. Failures: orbital electrons radiate and spiral in; cannot explain line spectra.

**Worked example.** Closest approach for head-on: all KE becomes potential energy.

**Common errors.** Saying the atom is mostly solid.

> ⚠️ Unverified — impact-parameter expression quoted from memory; check against the prescribed text.

### 8.2 Bohr model and hydrogen spectrum

**Definition.** Bohr's postulates: (1) electrons move in stationary orbits without radiating; (2) angular momentum quantised L = nh/2π; (3) radiation hν = E_i − E_f on transition.

**Rules**
1. r_n = 0.529 n² Å /Z; v_n = (2.19×10⁶ Z/n) m/s.
2. E_n = −13.6 Z²/n² eV.
3. Spectral lines: 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹.
4. Series: Lyman (n_f = 1, UV), Balmer (2, visible), Paschen (3, IR), Brackett (4, IR), Pfund (5, IR).

**Key facts**
1. Ground state −13.6 eV; ionisation energy 13.6 eV; first excited −3.4 eV.
2. Number of lines from level n: n(n−1)/2.
3. Limitation: only hydrogen-like; no explanation of fine structure.

**Worked example.** Longest-λ Balmer line (n = 3 → 2): 1/λ = 1.097×10⁷(1/4 − 1/9) = 1.52×10⁶ → λ = 656 nm.

**Common errors.** Calling Lyman visible; forgetting E is negative.

> **🧠 Mnemonic — Hydrogen series (n_f = 1 to 5)**
> **"Let's Be Polite, Brother Peter"**
> Lyman — n = 1 (UV)
> Balmer — n = 2 (visible)
> Paschen — n = 3 (IR)
> Brackett — n = 4 (IR)
> Pfund — n = 5 (IR)
> *Why it sticks:* initials L-B-P-B-P.

### 8.3 Composition and size of the nucleus

**Key facts**
1. Nucleus: protons (Z) and neutrons (N); mass number A = Z + N. Isotopes same Z; isobars same A; isotones same N.
2. Radius R = R₀A^(1/3), R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m); density ≈ 2.3×10¹⁷ kg/m³, independent of A.
3. Atomic mass unit 1 u = 931.5 MeV/c² = 1.66×10⁻²⁷ kg.
4. Neutron discovered by Chadwick (1932).

**Worked example.** R of A = 64 nucleus = 1.2 × 4 = 4.8 fm.

**Common errors.** Mixing isotopes and isobars.

> **🧠 Mnemonic — Isotope family**
> **"Isotope = same pro-ton (Z), Isobar = same Bar of mass (A), Isotone = same neutron (N)"**
> Isotopes — same Z
> Isobars — same A
> Isotones — same N
> *Why it sticks:* the stem letters t/b/n signal which number is shared.

### 8.4 Mass defect and binding energy

**Definition.** **Mass defect** Δm = [Zm_p + (A−Z)m_n] − M_nucleus; **binding energy** BE = Δm c² = Δm × 931.5 MeV.

**Key facts**
1. BE per nucleon peaks near A ≈ 56 (Fe, ~8.8 MeV); light nuclei fuse and heavy nuclei fission to increase stability.
2. Higher BE/nucleon means more stable.
3. Deuteron BE ≈ 2.2 MeV; He-4 ≈ 28.3 MeV.

**Worked example.** Δm = 0.03 u: BE = 0.03 × 931.5 = 27.9 MeV.

**Common errors.** Taking total BE for stability instead of BE per nucleon.

### 8.5 Radioactivity — α, β, γ decay and the decay law

**Definition.** **Radioactivity** is spontaneous emission of α, β or γ radiation from unstable nuclei (Becquerel, 1896).

**Rules.** N = N₀e^(−λt); activity R = λN (becquerel; 1 Ci = 3.7×10¹⁰ Bq); half-life T½ = 0.693/λ; mean life τ = 1/λ = 1.44 T½; N = N₀(½)^(t/T½).

**Key facts**
1. α: ₂He⁴, A−4, Z−2; β⁻: electron + antineutrino (n → p), Z+1; β⁺: positron + neutrino, Z−1; γ: photon, no change in A or Z.
2. Penetration: α < β < γ; ionising power: α > β > γ.
3. Decay is random, independent of T and pressure.

**Worked example.** T½ = 10 days; 80 g left after 30 days from N₀: (½)³ = 1/8; 640 g → 80 g.

**Common errors.** Saying half-life halves the activity for all time (it halves every T½); α changes A by 2.

> **🧠 Mnemonic — Radiation changes**
> **"Alpha: A–4, Z–2; Beta-minus: Z+1; Gamma: nothing"**
> α — mass −4, charge −2
> β⁻ — atomic number +1
> γ — no change
> *Why it sticks:* three one-liners.

### 8.6 Nuclear fission and fusion

**Definition.** **Fission**: heavy nucleus splits into two lighter (e.g. U-235 + n → Ba + Kr + 3n + ~200 MeV). **Fusion**: light nuclei combine (e.g. ¹H² + ¹H² → ₂He³ + n + 3.27 MeV).

**Key facts**
1. Chain reaction: controlled in reactors (moderator: heavy water/graphite; control rods: cadmium/boron), uncontrolled in bomb. Critical mass.
2. Fusion needs ~10⁷–10⁸ K (thermonuclear); powers the Sun (p–p cycle, 4 ¹H → ₂He⁴ + 2e⁺ + 26 MeV).
3. Energy per unit mass: fusion > fission.

**Worked example.** 1 u mass → 931.5 MeV; if Δm in fission is 0.2 u, E ≈ 186 MeV.

**Common errors.** Calling fission the energy source of stars.

---

## Unit 9 — Electronic Devices (8 marks)

### 9.1 Energy bands in conductors, semiconductors and insulators

**Key facts**
1. Bands: valence band (VB), conduction band (CB), forbidden gap E_g.
2. Conductors: overlap or partially filled; Insulators: E_g > ~3 eV (diamond 5.4 eV); Semiconductors: E_g < 3 eV (Si 1.1 eV, Ge 0.67 eV).
3. Resistivity: conductors 10⁻² –10⁻⁸ Ω m; semiconductors 10⁻⁵–10⁶; insulators 10¹¹–10¹⁹.
4. Semiconductor conductivity increases with T.

**Worked example.** Why is Si a poor conductor at 0 K? VB full and CB empty.

**Common errors.** Saying the forbidden gap of conductor is large.

### 9.2 Intrinsic and extrinsic semiconductors

**Definition.** **Intrinsic**: pure (Si, Ge); n_e = n_h = n_i. **Extrinsic**: doped.

**Key facts**
1. **n-type**: pentavalent donors (P, As, Sb); n_e ≫ n_h; majority electrons. **p-type**: trivalent acceptors (B, Al, In, Ga); holes majority.
2. Overall neutral. Mass-action: n_e n_h = n_i².
3. Doping ~1 in 10⁸.

**Worked example.** n_i = 10¹⁶, n_e = 10²² → n_h = 10³² /10²² = 10¹⁰ m⁻³.

**Common errors.** Saying n-type is negatively charged.

> **🧠 Mnemonic — Dopant type**
> **"Pentavalent → n, Trivalent → p"**
> 5 valence electrons (P, As, Sb) — donor, n-type
> 3 valence electrons (B, Al, In) — acceptor, p-type
> *Why it sticks:* "Penta" gives extra negative; "Tri" leaves a hole.

### 9.3 p-n junction and its characteristics

**Key facts**
1. Diffusion and drift form a **depletion region** with barrier potential (Si ~0.7 V, Ge ~0.3 V).
2. **Forward bias**: p to +, n to −; barrier lowered; current mA after knee voltage. **Reverse bias**: barrier increased; very small leakage (μA); breakdown at high V.
3. Dynamic resistance r = ΔV/ΔI.

**Worked example.** Si diode forward voltage 0.7 V; with a 5 V source and 430 Ω: I = 4.3/430 = 10 mA.

**Common errors.** Saying forward bias widens the depletion layer.

### 9.4 Junction diode as a rectifier

**Key facts**
1. **Half-wave**: one diode; output frequency = input f; ripple factor high.
2. **Full-wave**: two diodes (centre-tapped) or four (bridge); output frequency = 2f.
3. Filter (capacitor/LC) smooths the output.
4. Efficiency: half-wave max 40.6%, full-wave 81.2%.

**Worked example.** Input 50 Hz, full-wave: output ripple at 100 Hz.

**Common errors.** Giving 50 Hz for full-wave ripple.

### 9.5 Special-purpose diodes (Zener, LED, photodiode, solar cell)

**Key facts**
1. **Zener**: heavily doped, reverse breakdown; voltage regulator.
2. **LED**: forward-biased, emits light by recombination; made of GaAs, GaAsP; low power.
3. **Photodiode**: reverse-biased; current rises with light intensity; detector.
4. **Solar cell**: no bias; converts light to electrical energy (Si, GaAs); I–V in fourth quadrant.

**Worked example.** Zener 5.6 V in parallel with load keeps output constant.

**Common errors.** Operating a photodiode in forward bias.

> **🧠 Mnemonic — Bias of special diodes**
> **"Zener Reverse, LED Forward, Photodiode Reverse, Solar None"**
> Zener — reverse bias
> LED — forward bias
> Photodiode — reverse bias
> Solar cell — no bias
> *Why it sticks:* a one-line table.

### 9.6 Transistor characteristics and the transistor as amplifier and switch

**Key facts**
1. BJT: npn or pnp; emitter (heavily doped), base (thin, lightly doped), collector (larger). Active: E–B forward, C–B reverse.
2. I_E = I_B + I_C. α = I_C/I_E (0.95–0.99); β = I_C/I_B (50–200); β = α/(1−α).
3. CE configuration: voltage gain A_v = −β R_L/R_in; phase reversal 180°.
4. **Switch**: cut-off (OFF) and saturation (ON). **Amplifier**: active region.
5. Characteristics: input I_B–V_BE; output I_C–V_CE.

**Worked example.** α = 0.98: β = 0.98/0.02 = 49.

**Common errors.** Using forward bias on both junctions for amplification.

### 9.7 Logic gates

**Key facts**
1. OR: Y = A + B; AND: Y = A·B; NOT: Y = Ā; NAND: Y = (A·B)‾; NOR: Y = (A+B)‾; XOR.
2. NAND and NOR are **universal gates**.
3. Truth tables: AND output 1 only if both inputs 1; OR output 0 only if both 0.

**Worked example.** NOT of an AND = NAND: inputs 1,1 → 0.

**Common errors.** Mixing NOR and NAND truth values.

> **🧠 Mnemonic — Gate outputs**
> **"AND all ones; OR any one; NOT flips"**
> AND — 1 only if all inputs are 1
> OR — 1 if any input is 1
> NOT — inverts
> *Why it sticks:* plain-language definition each time.

---

## Unit 10 — Communication System (3 marks)

### 10.1 Elements of a communication system

**Key facts**
1. Block diagram: information source → transmitter → channel → receiver → destination.
2. Terms: transducer, signal (analogue/digital), noise, attenuation, amplification, range, bandwidth, modulation, demodulation, repeater.
3. Modes: point-to-point (telephone), broadcast (radio, TV).

**Worked example.** Name the function of a repeater: picks up, amplifies and retransmits the signal.

**Common errors.** Confusing a transducer with a transmitter.

### 10.2 Bandwidth of signals and transmission medium

**Key facts**
1. Speech 300–3100 Hz (bandwidth ≈ 2.8 kHz); music ~20 kHz; video ~4.2 MHz; TV ~6 MHz.
2. Transmission media: wire pair (bandwidth up to ~100 kHz), coaxial cable (~750 MHz), optical fibre (1 THz–1000 THz).
3. Bandwidth = difference between upper and lower frequency.

**Worked example.** Speech 300–3100 Hz: bandwidth 2800 Hz.

**Common errors.** Using the highest frequency as the bandwidth.

### 10.3 Propagation of electromagnetic waves — ground, sky and space wave

**Key facts**
1. **Ground wave**: up to ~1500 kHz (MF), follows earth surface.
2. **Sky wave**: 3–30 MHz (HF), reflects from the ionosphere; critical frequency f_c = 9√N_max.
3. **Space wave**: above 30 MHz (VHF, UHF); line of sight; range d = √(2Rh) (one antenna), total d_T = √(2Rh_T) + √(2Rh_R); satellite communication.

**Worked example.** TV tower 100 m: d = √(2 × 6.4×10⁶ × 100) = 35.8 km.

**Common errors.** Saying sky waves are used for TV.

> **🧠 Mnemonic — Wave propagation by frequency**
> **"Ground Gets Low, Sky Gets Middle, Space Gets High"**
> Ground wave — low frequency (<1.5 MHz)
> Sky wave — 3–30 MHz
> Space wave — >30 MHz
> *Why it sticks:* order from earth upward matches frequency.

### 10.4 Need for modulation

**Key facts**
1. Practical antenna size ~λ/4 → very large at audio frequencies (15 kHz needs ~5 km).
2. Effective power radiated ∝ (l/λ)², so low frequencies radiate weakly.
3. Mixing of signals from different transmitters is avoided by different carrier frequencies.

**Worked example.** Audio at 3 kHz: λ = 100 km; antenna 25 km; so modulation onto a high-frequency carrier.

**Common errors.** Saying modulation amplifies the signal.

### 10.5 Amplitude modulation

**Definition.** In AM the amplitude of the carrier varies with the message signal: c(t) = A_c sin ω_c t, m(t) = A_m sin ω_m t.

**Rules.** Modulation index μ = A_m/A_c (≤ 1 to avoid distortion). Sidebands: ω_c ± ω_m; bandwidth = 2f_m. Power P_t = P_c(1 + μ²/2).

**Key facts**
1. AM broadcast: 540–1600 kHz; carrier frequency ≫ message.
2. Demodulation by a rectifier + envelope detector (diode, RC).
3. Over-modulation (μ > 1) distorts.

**Worked example.** A_c = 10 V, A_m = 6 V: μ = 0.6 = 60%.

**Common errors.** Saying AM carrier frequency changes (that is FM).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Dipole field factors | "Axis Twice, Equator Once" | Axial: E = 2kp/r³; Equatorial: E = kp/r³ |
| 2 | Series vs parallel (opposite of resistors) | "Capacitors: Parallel Adds" | Capacitor parallel — C adds; Capacitor series — reciprocals add |
| 3 | Resistor colour code | "BB ROY of Great Britain had a Very Good Wife" | B — Black 0, B — Brown 1; R — Red 2, O — Orange 3, Y — Yellow 4; G — Green 5, B — Blue 6, V — Violet 7, G — Grey 8, W — White 9 |
| 4 | Kirchhoff's two laws | "Junction = Charge, Loop = Energy" | KCL (junction) — conservation of charge; KVL (loop) — conservation of energy |
| 5 | Fleming's left-hand rule (motors) | "FBI: Force, B-field, I-current" | Thumb — Force (motion); First finger — Field (B); Second finger — Current (I) |
| 6 | Earth's magnetic elements | "D-D-H: Declination, Dip, Horizontal" | D — Declination; D — Dip (inclination); H — Horizontal component |
| 7 | Magnetic materials | "Dia Drives away, Para Pulls a little, Ferro Fastens" | Diamagnetic — repelled; Paramagnetic — weakly attracted; Ferromagnetic — strongly attracted |
| 8 | Phase relations in AC | "ELI the ICE man" | ELI — in an inductor (L), E (voltage) leads I (current); ICE — in a capacitor (C), I (current) leads E (voltage) |
| 9 | Maxwell's four | "GG-FA" | G — Gauss (electric); G — Gauss (magnetic); F — Faraday; A — Ampère–Maxwell |
| 10 | EM spectrum (long to short wavelength) | "Raging Martians Invaded Venus Using X-ray Guns" | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-ray; G — Gamma |
| 11 | Colours of the spectrum | "VIBGYOR" | V — Violet, I — Indigo, B — Blue, G — Green, Y — Yellow, O — Orange, R — Red |
| 12 | Young's vs single-slit | "Young = equal, Single = Central-big" | Young's double slit — equal fringe widths; Single slit — central maximum twice as wide |
| 13 | Dual-nature milestones | "Hertz Hits, Einstein Explains, de Broglie Dares, Davisson Delivers" | Hertz — discovered photoelectric emission; Einstein — photon explanation; de Broglie — matter waves; Davisson (and Germer) — electron diffraction proof |
| 14 | Hydrogen series (n_f = 1 to 5) | "Let's Be Polite, Brother Peter" | Lyman — n = 1 (UV); Balmer — n = 2 (visible); Paschen — n = 3 (IR); Brackett — n = 4 (IR); Pfund — n = 5 (IR) |
| 15 | Isotope family | "Isotope = same pro-ton (Z), Isobar = same Bar of mass (A), Isotone = same neutron (N)" | Isotopes — same Z; Isobars — same A; Isotones — same N |
| 16 | Radiation changes | "Alpha: A–4, Z–2; Beta-minus: Z+1; Gamma: nothing" | α — mass −4, charge −2; β⁻ — atomic number +1; γ — no change |
| 17 | Dopant type | "Pentavalent → n, Trivalent → p" | 5 valence electrons (P, As, Sb) — donor, n-type; 3 valence electrons (B, Al, In) — acceptor, p-type |
| 18 | Bias of special diodes | "Zener Reverse, LED Forward, Photodiode Reverse, Solar None" | Zener — reverse bias; LED — forward bias; Photodiode — reverse bias; Solar cell — no bias |
| 19 | Gate outputs | "AND all ones; OR any one; NOT flips" | AND — 1 only if all inputs are 1; OR — 1 if any input is 1; NOT — inverts |
| 20 | Wave propagation by frequency | "Ground Gets Low, Sky Gets Middle, Space Gets High" | Ground wave — low frequency (<1.5 MHz); Sky wave — 3–30 MHz; Space wave — >30 MHz |

---

## Sources

- Parent syllabus: `01-School/Class-12/State/WB-West-Bengal/WB_Class-12_Science-PCB.md` (§3)
- Higher Secondary Physics (Council-approved trade titles); NCERT Physics Part I and II, Class XII
- WBCHSE, Curriculum & Syllabus SET-I (Science): https://wbchse.wb.gov.in/curriculum-syllabus-set-i/
- NCERT Class XII textbooks as companion (unit structure near-identical to the WBCHSE units)
- Notes written from standard textbook knowledge; items flagged with the warning marker are unverified.
