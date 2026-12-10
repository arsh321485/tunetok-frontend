---
notes_for: school|MH|Class-12|Science-PCB
board: MSBSHSE (Maharashtra State Board)
level: Class 12 (SYJC, HSC)
subject: Physics
textbook: Physics, Standard Twelve (Balbharati, Pune, 2020)
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-17
---

# Maharashtra HSC Class 12 — Physics: Complete Study Notes
*Based on the syllabus in `../MH_Class-12_Science-PCB.md` §3.2 and the chapter breakdown in `../MH_Class-12_Science-PCM.md` §3.1 · Textbook: Physics, Standard Twelve (Balbharati, 2020)*

## How to use these notes
Sixteen units follow Balbharati chapters 1-16. Every sub-topic named in the syllabus has its own `###` heading with Definition, Key facts, Formulae, a Worked example, Common errors and (where there is a list or sequence) a mnemonic. All mnemonics are in the Master List at the end. Constants used: g = 9.8 m s⁻², G = 6.67×10⁻¹¹ N m² kg⁻², k = 9×10⁹ N m² C⁻², ε₀ = 8.85×10⁻¹² C² N⁻¹ m⁻², μ₀ = 4π×10⁻⁷ T m A⁻¹, e = 1.6×10⁻¹⁹ C, h = 6.63×10⁻³⁴ J s, c = 3×10⁸ m s⁻¹, R = 8.31 J mol⁻¹ K⁻¹, σ = 5.67×10⁻⁸ W m⁻² K⁻⁴.

> ⚠️ Unverified — the Balbharati text could not be consulted directly; content follows the standard Class 12 treatment of each syllabus sub-topic. Follow your textbook where notation or numerical values differ slightly.

---

## Unit 1 — Rotational Dynamics

### 1.1 Circular motion — angular displacement, velocity and acceleration

**Definition.** In **uniform circular motion** a particle moves on a circle with constant speed; **angular displacement** θ is the angle swept (rad), **angular velocity** ω = dθ/dt, **angular acceleration** α = dω/dt.

**Key facts**
1. v = rω; a_t = rα; centripetal acceleration a_c = v²/r = ω²r directed to the centre.
2. ω = 2π/T = 2πf.
3. Equations: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.

**Worked example.** A wheel starts from rest and gets α = 2 rad s⁻² for 5 s. ω = 10 rad s⁻¹; θ = ½ × 2 × 25 = 25 rad = 3.98 rev.

**Common errors.** Using degrees; forgetting that a_c exists even at constant speed.

### 1.2 Centripetal and centrifugal force; the conical pendulum

**Definition.** **Centripetal force** F = mv²/r = mω²r is the net inward force that keeps a body in circular motion. **Centrifugal force** is a pseudo (fictitious) outward force seen in the rotating frame.

**Key facts**
1. A conical pendulum of string length L and half-angle θ: T cos θ = mg, T sin θ = mv²/r, so tan θ = v²/(rg); r = L sin θ.
2. Period T = 2π√(L cos θ / g).

**Worked example.** L = 1 m, θ = 60°: T = 2π√(1 × 0.5/9.8) = 2π × 0.226 = 1.42 s.

**Common errors.** Drawing centripetal force as an additional force on the free-body diagram.

### 1.3 Vertical circular motion; conditions at highest and lowest points

**Definition.** Motion of a body in a vertical circle under gravity and tension (or normal reaction).

**Key facts**
1. At the top: T_top + mg = mv_top²/r. At the bottom: T_bottom − mg = mv_bottom²/r.
2. Minimum speed at the top for a string: v_top = √(rg). Then v_bottom (minimum) = √(5rg) (energy conservation).
3. T_bottom − T_top = 6mg.
4. Minimum speed at the bottom to complete the circle with a string: √(5gr); for a rod, v_top may be zero so v_bottom = √(4gr).

**Worked example.** r = 0.5 m: v_bottom,min = √(5 × 9.8 × 0.5) = 4.95 m s⁻¹.

**Common errors.** Using √(rg) at the bottom.

> **🧠 Mnemonic — Vertical circle speeds**
> **"1-3-5" — top √(gr), horizontal √(3gr), bottom √(5gr)**
> top: √(gr)
> level with centre: √(3gr)
> bottom: √(5gr)
> *Why it sticks:* the odd numbers 1, 3, 5 climb as the body goes down.

### 1.4 Banking of roads and maximum safe speed

**Definition.** **Banking** raises the outer edge of a curved road so the horizontal component of the normal reaction supplies centripetal force.

**Key facts**
1. No friction: tan θ = v²/(rg).
2. With friction μ: v_max = √[rg (μ + tan θ)/(1 − μ tan θ)]. On a flat road v_max = √(μrg).
3. Banking angle independent of the mass of the vehicle.

**Worked example.** r = 50 m, θ = 14° (tan = 0.25): v = √(50 × 9.8 × 0.25) = 11.07 m s⁻¹ (≈40 km/h).

**Common errors.** Saying the mass appears in the safe speed.

### 1.5 Moment of inertia, radius of gyration

**Definition.** **Moment of inertia** I = Σmr² is the rotational analogue of mass. **Radius of gyration** K: I = MK², the distance at which total mass could be concentrated to give the same I.

**Key facts**
1. Unit kg m²; dimension ML². Depends on mass distribution and axis, not on angular velocity.
2. Rotational KE = ½Iω²; torque τ = Iα.

**Common errors.** Taking I as a vector or as independent of the axis.

### 1.6 Theorems of parallel and perpendicular axes

**Definition.** **Parallel axes:** I = I_cm + Md² (d = distance between parallel axes). **Perpendicular axes:** for a planar lamina I_z = I_x + I_y (x, y in the plane, z perpendicular).

**Key facts**
1. Parallel-axis applies to any body; perpendicular-axis only to plane laminae.
2. I_cm is the minimum among parallel axes.

**Worked example.** Rod: I_cm = ML²/12; about an end, I = ML²/12 + M(L/2)² = ML²/3.

**Common errors.** Using perpendicular-axis theorem for a 3-D body (sphere, cylinder).

### 1.7 Moment of inertia of ring, disc, rod, cylinder, sphere

**Definition.** Standard values of I about common axes.

**Key facts**
1. Ring (axis through centre perpendicular to plane): MR². Disc (same axis): ½MR²; about a diameter: ¼MR².
2. Rod (centre, perpendicular): ML²/12; (end): ML²/3.
3. Solid cylinder (axis): ½MR². Hollow cylinder: MR².
4. Solid sphere (diameter): (2/5)MR²; hollow sphere (diameter): (2/3)MR².

**Worked example.** Disc M = 2 kg, R = 0.2 m about a tangent in its plane: I = ¼MR² + MR² = 5/4 × 2 × 0.04 = 0.1 kg m².

**Common errors.** Swapping solid and hollow values.

> **🧠 Mnemonic — Moments of inertia (solid)**
> **"Ring 1, Disc ½, Sphere 2/5, Rod 1/12" (× MR² or ML²)**
> Ring — MR²
> Disc/solid cylinder — ½MR²
> Solid sphere — 2/5 MR²
> Rod about centre — ML²/12
> *Why it sticks:* fractions fall as mass sits nearer the axis: 1, ½, 2/5.

### 1.8 Angular momentum, torque, conservation of angular momentum

**Definition.** **Angular momentum** L = r × p = Iω; **torque** τ = r × F = dL/dt.

**Key facts**
1. If τ_ext = 0, L is conserved: I₁ω₁ = I₂ω₂ (ice-skater, diver, planetary motion — Kepler's second law).
2. Analogy: F ↔ τ, m ↔ I, v ↔ ω, p ↔ L.

**Worked example.** A skater with I = 4 kg m², ω = 2 rad/s pulls arms in: I = 2 kg m². New ω = 4 rad/s.

**Common errors.** Saying KE is also conserved when the skater pulls in her arms (it increases).

### 1.9 Rolling motion — KE of a rolling body, rolling down an incline

**Definition.** **Rolling without slipping** combines translation of the centre (v) and rotation (ω) with v = Rω.

**Key facts**
1. KE = ½mv² + ½Iω² = ½mv²(1 + K²/R²).
2. Acceleration down an incline: a = g sin θ/(1 + K²/R²). Velocity at the bottom: v = √[2gh/(1 + K²/R²)].
3. Order of speed: sphere > disc > ring (smaller K²/R² is faster); K²/R² = 2/5 (solid sphere), 1/2 (disc), 1 (ring).

**Worked example.** Solid sphere down a slope, h = 1 m: v = √(2 × 9.8 × 1/(1.4)) = 3.74 m s⁻¹.

**Common errors.** Believing the heavier body rolls faster (mass cancels).

> **🧠 Mnemonic — Race down the incline**
> **"SDR" — Sphere, Disc, Ring (fast to slow)**
> S — solid Sphere (K²/R² = 2/5)
> D — Disc (1/2)
> R — Ring (1)
> *Why it sticks:* "SDR" reads alphabetically backward: Sphere wins, Ring loses.

---

## Unit 2 — Mechanical Properties of Fluids

### 2.1 Fluids at rest — pressure, Pascal's law, hydraulic lift, atmospheric and gauge pressure, hydrostatic paradox

**Definition.** **Pressure** P = F/A (Pa). In a liquid column P = P₀ + ρgh. **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished to every part.

**Key facts**
1. Hydraulic lift: F₂ = F₁ (A₂/A₁). Gauge pressure = P − P_atm. 1 atm = 1.013×10⁵ Pa = 76 cm Hg.
2. Hydrostatic paradox: pressure at the base depends only on depth h, density ρ — not on the shape or quantity of liquid.

**Worked example.** A₁ = 10 cm², A₂ = 500 cm², F₁ = 100 N: F₂ = 100 × 50 = 5000 N.

**Common errors.** Believing a wider vessel gives larger pressure.

### 2.2 Surface tension — molecular theory, surface energy, angle of contact, capillarity, excess pressure

**Definition.** **Surface tension** T = F/L (N m⁻¹) is the force per unit length on a line in the surface; equivalently energy per unit area (J m⁻²).

**Key facts**
1. Molecular theory: molecules in the surface layer feel a net inward cohesive pull.
2. Surface energy of a drop = T × ΔA; for a soap bubble (two surfaces) = 2T × 4πR².
3. Angle of contact θ: <90° water-glass (wets), >90° mercury-glass.
4. Capillary rise: h = 2T cos θ/(rρg).
5. Excess pressure: drop 2T/R; bubble in liquid 2T/R; soap bubble (two surfaces) 4T/R.
6. Impurities (soap) and heating decrease T.

**Worked example.** Water (T = 0.072 N/m, θ = 0) in a 0.5 mm radius tube: h = 2 × 0.072/(0.5×10⁻³ × 1000 × 9.8) = 2.94 cm.

**Common errors.** Using 2T/R for a soap bubble.

### 2.3 Fluids in motion — continuity, critical velocity, Reynolds number

**Definition.** **Equation of continuity:** A₁v₁ = A₂v₂ (incompressible, steady flow). **Reynolds number** Re = ρvD/η (dimensionless).

**Key facts**
1. Streamline flow: Re < 1000; turbulent: Re > 2000 (pipes); in between unstable.
2. Critical velocity v_c = Re·η/(ρD).

**Worked example.** Water at 2 m/s in a pipe of 4 cm² narrows to 1 cm²: v₂ = 8 m/s.

**Common errors.** Applying continuity to compressible gases without density.

### 2.4 Bernoulli's principle and applications

**Definition.** For steady, non-viscous, incompressible flow: P + ½ρv² + ρgh = constant.

**Key facts**
1. Speed of efflux (Torricelli): v = √(2gh).
2. Venturimeter: v₁ = A₂√[2ΔP/ρ(A₁² − A₂²)]; atomiser; aerofoil lift (higher speed above, lower pressure); blowing off of roofs in storms.
3. It is energy conservation per unit volume.

**Worked example.** Water hole 5 m below the surface: v = √(2 × 9.8 × 5) = 9.9 m/s.

**Common errors.** Applying Bernoulli across a viscous or turbulent flow.

### 2.5 Viscosity, Newton's law of viscosity, Stokes' law, terminal velocity

**Definition.** **Viscosity** is the internal friction of a fluid. Newton: F = ηA(dv/dx); η is the coefficient (Pa s, poise).

**Key facts**
1. **Stokes' law:** F = 6πηrv for a sphere.
2. **Terminal velocity:** v_t = 2r²(ρ − σ)g/(9η) (ρ sphere, σ fluid).
3. η of liquids falls with temperature; of gases rises.

**Worked example.** Steel ball (r = 1 mm, ρ = 7800) in glycerine (σ = 1260, η = 0.83): v_t = 2 × 10⁻⁶ × 6540 × 9.8/(9 × 0.83) = 1.7×10⁻² m/s.

**Common errors.** Using Stokes' law for large turbulent flow.

> **🧠 Mnemonic — Fluid laws**
> **"Pascal pushes, Bernoulli blows, Stokes slows"**
> Pascal — pressure transmitted
> Bernoulli — P + ½ρv² + ρgh
> Stokes — drag 6πηrv
> *Why it sticks:* three alliterative verbs for three names.

---

## Unit 3 — Kinetic Theory of Gases and Radiation

### 3.1 Ideal gas, equation of state, postulates of kinetic theory

**Definition.** An **ideal gas** obeys PV = nRT = NkT at all pressures and temperatures. k = 1.38×10⁻²³ J/K.

**Key facts**
1. Postulates: tiny identical molecules in random motion; negligible volume; no intermolecular force except in collisions; elastic collisions; negligible time of collision.
2. P V = (1/3) N m v²_rms.

**Common errors.** Using Celsius in PV = nRT.

### 3.2 Pressure, rms speed, interpretation of temperature, mean free path

**Definition.** v_rms = √(3RT/M) = √(3kT/m); mean KE per molecule = (3/2)kT.

**Key facts**
1. P = (1/3)ρ v²_rms. Temperature is the measure of mean KE.
2. v_rms : v_avg : v_mp = √3 : √(8/π) : √2 = 1.73 : 1.60 : 1.41.
3. Mean free path λ = 1/(√2 π d² n).

**Worked example.** O₂ at 300 K: v_rms = √(3 × 8.31 × 300/0.032) = 483 m/s.

**Common errors.** Using M in g/mol rather than kg/mol.

### 3.3 Degrees of freedom, equipartition and specific heats

**Definition.** The **law of equipartition**: each degree of freedom contributes ½kT per molecule (½RT per mole).

**Key facts**
1. Monatomic f = 3; diatomic f = 5 (rigid) (7 with vibration); polyatomic non-linear f = 6.
2. C_v = (f/2)R; C_p = C_v + R; γ = 1 + 2/f: 5/3 (mono), 7/5 (di), 4/3 (poly).

**Worked example.** Diatomic: C_v = 5R/2 = 20.8 J/mol K; C_p = 29.1; γ = 1.4.

**Common errors.** Adding vibration modes at room temperature.

> **🧠 Mnemonic — γ values**
> **"5/3, 7/5, 4/3" = Mono, Di, Poly**
> mono — 5/3
> di — 7/5
> poly — 4/3
> *Why it sticks:* "Mono, Di, Poly" decrease in step with the fractions.

### 3.4 Thermal radiation — absorption, reflection, transmission; blackbody; emissive power

**Definition.** a + r + t = 1 for absorptive, reflective and transmissive coefficients. A **perfect blackbody** absorbs all radiation (a = 1).

**Key facts**
1. Ferry's blackbody: a hollow, blackened sphere with a small hole and a conical projection.
2. Emissive power E = energy per unit area per unit time; emissivity e = E/E_blackbody.
3. Good absorbers are good emitters.

**Common errors.** Believing a black body is always black in colour (a hot one glows).

### 3.5 Kirchhoff's law, Stefan-Boltzmann, Wien, Newton's law of cooling

**Definition.** **Kirchhoff:** at a given temperature, E/a is the same for all bodies and equals E of a blackbody. **Stefan-Boltzmann:** E = σT⁴ (blackbody); for a body P = eσAT⁴; net loss e σA(T⁴ − T₀⁴). **Wien:** λ_m T = b = 2.9×10⁻³ m K. **Newton's law of cooling:** rate of cooling ∝ (T − T₀).

**Key facts**
1. Solar constant ≈ 1.4 kW/m²; Sun's T ≈ 5800 K (from Wien and Stefan's law).
2. Greenhouse effect: atmosphere transmits solar short wavelength but absorbs the long-wavelength terrestrial radiation.

**Worked example.** Doubling absolute temperature increases emitted power 2⁴ = 16 times. A star with λ_m = 500 nm has T = 2.9×10⁻³/5×10⁻⁷ = 5800 K.

**Common errors.** Using Celsius in σT⁴.

> **🧠 Mnemonic — Radiation laws**
> **"Stefan Fourth, Wien Wavelength"** — E ∝ T⁴; λ_m ∝ 1/T
> Stefan — fourth power
> Wien — shifts to shorter λ as T rises
> *Why it sticks:* each name is tied to one power-law word.

---

## Unit 4 — Thermodynamics

### 4.1 Thermal equilibrium and the zeroth law

**Definition.** **Zeroth law:** if A and B are each in thermal equilibrium with C, then A and B are in equilibrium with each other; this defines temperature.

**Key facts**
1. Thermal equilibrium = no net heat flow = same temperature.
2. Basis of thermometry.

**Common errors.** Equating equal temperature with equal heat content.

### 4.2 Heat, internal energy and work; state variables; P-V diagrams

**Definition.** **Internal energy** U is the sum of the molecular KE and PE; a state function. Heat Q and work W are path-dependent.

**Key facts**
1. State variables: P, V, T, n; equation of state PV = nRT.
2. Work by gas W = ∫P dV = area under the P-V curve; sign: W > 0 for expansion.
3. Ideal gas: U depends only on T: ΔU = nC_v ΔT.

**Common errors.** Treating Q and W as state functions.

### 4.3 First law of thermodynamics

**Definition.** **ΔU = Q − W** (Q heat absorbed by the system, W work done by the system): energy conservation.

**Key facts**
1. Cyclic process: ΔU = 0, so Q = W.
2. For an isolated system, Q = W = 0 and U is constant.

**Worked example.** 500 J heat absorbed and 200 J work done by the gas: ΔU = 300 J.

**Common errors.** Sign convention for W (work done on the gas is negative in this convention).

### 4.4 Thermodynamic processes — isothermal, adiabatic, isochoric, isobaric, cyclic, free expansion

**Definition.** Processes constrained by a fixed variable.

**Key facts**
1. Isothermal (T constant): PV = const; W = nRT ln(V₂/V₁); ΔU = 0; Q = W.
2. Adiabatic (Q = 0): PV^γ = const; W = (P₁V₁ − P₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1); ΔU = −W.
3. Isochoric: W = 0, Q = ΔU = nC_vΔT. Isobaric: W = PΔV, Q = nC_pΔT.
4. Free expansion: Q = W = 0, ΔU = 0 (irreversible).
5. Adiabatic curve is steeper than the isotherm on the P-V diagram.

**Worked example.** 1 mol ideal gas at 300 K expands isothermally to 2V: W = 8.31 × 300 × ln2 = 1728 J.

**Common errors.** Saying adiabatic means constant temperature.

> **🧠 Mnemonic — Process and constant**
> **"Iso-T-herm: T; Iso-baric: P; Iso-choric: V; Adia: Q (no heat)"**
> isothermal — T constant
> isobaric — P constant
> isochoric — V constant
> adiabatic — Q = 0
> *Why it sticks:* "bar" is pressure, "chore" ~ volume ("choros" = space), "therm" is temperature.

### 4.5 Reversible and irreversible processes

**Definition.** A **reversible** process can be retraced exactly; it needs quasi-static change with no dissipation. Real processes (friction, free expansion, heat flow across a finite ΔT) are **irreversible**.

**Key facts**
1. Reversible: infinitely slow, no friction.
2. Carnot cycle is ideally reversible.

**Common errors.** Calling slow processes automatically reversible.

### 4.6 Second law (Kelvin-Planck and Clausius statements)

**Definition.** **Kelvin-Planck:** no cycle can convert all heat from a single reservoir into work. **Clausius:** heat cannot flow from a colder to a hotter body without external work.

**Key facts**
1. The two statements are equivalent.
2. Implies no engine of 100% efficiency; entropy of an isolated system never decreases.

**Common errors.** Saying the second law forbids refrigerators.

### 4.7 Heat engines, Carnot cycle and efficiency

**Definition.** **Heat engine:** converts heat to work; η = W/Q_H = 1 − Q_C/Q_H. **Carnot engine** (reversible): η = 1 − T_C/T_H.

**Key facts**
1. Carnot cycle: isothermal expansion (at T_H), adiabatic expansion, isothermal compression (at T_C), adiabatic compression.
2. No engine between two temperatures is more efficient than a Carnot engine; T in kelvin.

**Worked example.** T_H = 500 K, T_C = 300 K: η = 40%; to get W = 800 J, Q_H = 2000 J.

**Common errors.** Using Celsius temperatures.

> **🧠 Mnemonic — Carnot cycle steps**
> **"I-A-I-A" — Isothermal, Adiabatic, Isothermal, Adiabatic**
> 1 — isothermal expansion
> 2 — adiabatic expansion
> 3 — isothermal compression
> 4 — adiabatic compression
> *Why it sticks:* the pattern alternates, I A I A, like a rhythm.

### 4.8 Refrigerators, heat pumps, coefficient of performance

**Definition.** A **refrigerator** takes Q_C from a cold reservoir and rejects Q_H with work W; **COP** = Q_C/W = T_C/(T_H − T_C) for an ideal one.

**Key facts**
1. Q_H = Q_C + W. A heat pump COP = Q_H/W = T_H/(T_H − T_C).
2. COP can exceed 1.

**Worked example.** T_C = 270 K, T_H = 300 K: COP = 270/30 = 9.

**Common errors.** Calling COP an efficiency capped at 1.

---

## Unit 5 — Oscillations

### 5.1 Periodic and oscillatory motion; SHM — differential equation, displacement, velocity, acceleration

**Definition.** **SHM** is oscillation with restoring force F = −kx, i.e. d²x/dt² = −ω²x.

**Key facts**
1. x = A sin(ωt + φ); v = Aω cos(ωt + φ) = ω√(A² − x²); a = −ω²x.
2. v_max = Aω (at mean), a_max = Aω² (at extremes); T = 2π/ω.
3. Amplitude A, frequency f = 1/T, phase (ωt + φ), initial phase φ.

**Worked example.** A = 5 cm, T = 2 s: ω = π; v_max = 15.7 cm/s; a_max = 49.3 cm/s².

**Common errors.** Saying velocity is maximum at the extreme.

### 5.2 SHM as projection of uniform circular motion

**Definition.** The projection of a particle in uniform circular motion (radius A, angular speed ω) on a diameter executes SHM of amplitude A and angular frequency ω.

**Key facts**
1. x = A cos θ, θ = ωt.
2. Reference circle helps find phase.

### 5.3 Energy in SHM

**Definition.** KE = ½mω²(A² − x²); PE = ½mω²x²; total E = ½mω²A² = ½kA².

**Key facts**
1. KE and PE oscillate at twice the frequency of x, with period T/2; E is constant.
2. At x = A/√2, KE = PE.

**Worked example.** m = 0.1 kg, ω = 10, A = 0.05 m: E = 0.5 × 0.1 × 100 × 0.0025 = 0.0125 J.

**Common errors.** Taking PE max at the mean position.

### 5.4 Simple pendulum, laws, seconds pendulum

**Definition.** T = 2π√(L/g) for small angles (< 15°).

**Key facts**
1. Laws: T ∝ √L; T independent of mass and amplitude (small); T ∝ 1/√g.
2. Seconds pendulum: T = 2 s; L ≈ 0.994 m at g = 9.8.
3. In a lift accelerating up: g_eff = g + a; in free fall T → ∞.

**Worked example.** L = 1 m, g = 9.8: T = 2.007 s. Moon g = 1.63: T = 4.9 s.

**Common errors.** Using the formula for large amplitude.

### 5.5 Angular / torsional oscillation

**Definition.** For a torsion pendulum, τ = −Cθ and T = 2π√(I/C), C the torsion constant.

**Key facts**
1. Angular SHM: α = −(C/I)θ.
2. Used in torsion balance and clocks.

### 5.6 Spring-mass system; springs in series and parallel

**Definition.** T = 2π√(m/k).

**Key facts**
1. Parallel: k = k₁ + k₂. Series: 1/k = 1/k₁ + 1/k₂.
2. Cutting a spring to a fraction raises k.
3. A vertical spring: T = 2π√(m/k) as well (g does not enter).

**Worked example.** k = 100 N/m, m = 1 kg: T = 0.628 s.

**Common errors.** Adding the series stiffnesses.

### 5.7 Damped SHM; free, forced and resonant oscillation

**Definition.** In **damped** oscillation the amplitude decays (A e^{−bt/2m}). **Free** oscillation occurs at the natural frequency; **forced** at the driving frequency; **resonance** when driving frequency = natural frequency, giving maximum amplitude.

**Key facts**
1. Examples of resonance: radio tuning, bridges, swing pushing.
2. Less damping gives a sharper resonance.

**Common errors.** Saying damping changes the frequency to zero in light damping (it changes slightly).

> **🧠 Mnemonic — SHM functions**
> **"x at ends, v in the middle, a at ends"**
> x = A at extremes where v = 0, a = max
> at mean: x = 0, a = 0, v = max
> *Why it sticks:* v and a are never maximum together.

---

## Unit 6 — Superposition of Waves

### 6.1 Progressive waves — wave equation, amplitude, wavelength, phase, speed

**Definition.** y = A sin(kx − ωt) for a wave moving along +x; k = 2π/λ, v = fλ = ω/k.

**Key facts**
1. Speed on a string v = √(T/μ); in a gas v = √(γP/ρ); in a solid v = √(Y/ρ).
2. Phase difference Δφ = (2π/λ) × path difference.

**Worked example.** f = 500 Hz, λ = 0.68 m: v = 340 m/s.

**Common errors.** Mixing k with the spring constant.

### 6.2 Reflection of waves from a denser and a rarer medium

**Definition.** A wave reflecting from a denser medium (fixed end) suffers a phase change of π; from a rarer medium (free end) no phase change.

**Key facts**
1. Pulse inverts at a fixed end; stays upright at a free end.
2. Both reflected and transmitted waves occur at an interface.

### 6.3 Principle of superposition; interference

**Definition.** The resultant displacement is the algebraic sum of the individual displacements. Two waves of amplitudes A₁, A₂ with phase difference δ: A = √(A₁² + A₂² + 2A₁A₂ cos δ).

**Key facts**
1. Constructive: δ = 2nπ (path Δ = nλ); A = A₁ + A₂. Destructive: δ = (2n + 1)π (Δ = (n + ½)λ); A = |A₁ − A₂|.
2. Intensity ∝ A².

**Worked example.** A₁ = 3, A₂ = 4, δ = 90°: A = 5.

**Common errors.** Adding intensities instead of amplitudes.

### 6.4 Beats

**Definition.** **Beats** are periodic variations in intensity from two waves of slightly different frequencies; beat frequency = |f₁ − f₂|.

**Key facts**
1. Used to tune instruments; resultant amplitude 2A cos(π Δf t).
2. Must be less than about 10 Hz to be heard.

**Worked example.** 256 Hz and 260 Hz: 4 beats/s.

**Common errors.** Taking the sum rather than the difference.

### 6.5 Stationary waves — nodes, antinodes, comparison with progressive waves

**Definition.** Superposition of two identical waves travelling in opposite directions: y = 2A sin kx cos ωt.

**Key facts**
1. Nodes: zero amplitude, spaced λ/2; antinodes: maximum amplitude 2A, midway.
2. No net energy transfer; all particles between two nodes in phase; amplitude varies with position (in progressive waves amplitude is the same for all).

**Common errors.** Saying nodes move.

### 6.6 Harmonics in strings; laws of vibrating string; sonometer

**Definition.** Fundamental of a string fixed at both ends: f₁ = (1/2L)√(T/μ); harmonics f_n = n f₁ (n = 1, 2, 3, …).

**Key facts**
1. Laws: f ∝ 1/L, f ∝ √T, f ∝ 1/√μ. Sonometer verifies them.
2. All harmonics present; overtones: first overtone = second harmonic.

**Worked example.** L = 0.5 m, T = 100 N, μ = 0.01 kg/m: f₁ = (1/1)×100 = 100 Hz.

**Common errors.** Confusing "overtone number" with harmonic number.

### 6.7 Air columns — closed and open pipes; end correction

**Definition.** Open pipe: f_n = nv/2L (all harmonics). Closed pipe: f = (2n − 1)v/4L (odd harmonics only).

**Key facts**
1. End correction e = 0.3 d (d diameter); effective length L + e (open: L + 2e).
2. Resonance tube: L₁ + e = λ/4; L₂ + e = 3λ/4; λ = 2(L₂ − L₁); v = fλ.

**Worked example.** f = 512 Hz, L₁ = 16 cm, L₂ = 50 cm: λ = 68 cm, v = 348 m/s.

**Common errors.** Forgetting that closed pipes have a node at the closed end and an antinode at the open end.

> **🧠 Mnemonic — Closed vs open pipes**
> **"Closed = Odd; Open = Every"**
> Closed pipe — odd harmonics (1, 3, 5)
> Open pipe — every harmonic (1, 2, 3)
> *Why it sticks:* C-O (closed-odd) and O-E (open-every).

### 6.8 Doppler effect — source and observer moving; applications

**Definition.** Apparent change in frequency due to relative motion: f' = f (v ± v_o)/(v ∓ v_s). Signs: observer toward source +v_o; source toward observer −v_s.

**Key facts**
1. Applications: RADAR, SONAR, speed guns, red-shift in astronomy, medical flow measurement.
2. Approaching: frequency rises; receding: falls. Doppler effect for light depends only on relative speed (v ≪ c): Δf/f ≈ v/c.

**Worked example.** Ambulance 20 m/s approaching at 700 Hz (v = 340): f' = 700 × 340/(340 − 20) = 744 Hz.

**Common errors.** Wrong sign choice.

> **🧠 Mnemonic — Doppler signs**
> **"Towards = Tighter"**
> Source or observer approaching: frequency higher, denominator smaller for source, numerator bigger for observer
> *Why it sticks:* approach compresses wavefronts.

---

## Unit 7 — Wave Optics

### 7.1 Nature of light; Huygens' principle; wavefronts; reflection and refraction on the wave picture

**Definition.** **Huygens' principle:** every point on a wavefront is a source of secondary wavelets; the new wavefront is their forward envelope.

**Key facts**
1. Wavefront shapes: spherical (point source), cylindrical (line), plane (distant source).
2. Reflection (i = r) and Snell's law (n = c/v = sin i/sin r) follow; in a denser medium v and λ fall, f unchanged.
3. Corpuscular (Newton) vs wave (Huygens); wave theory prevailed after Young's experiment; Newton's theory predicted faster light in water (wrong).

**Common errors.** Saying frequency changes on refraction.

### 7.2 Superposition, coherent sources, Young's double-slit experiment

**Definition.** **Coherent sources** have a constant phase difference. **YDSE:** two slits separated by d, screen at distance D.

**Key facts**
1. Path difference Δ = d sin θ ≈ yd/D. Bright: Δ = nλ; dark: Δ = (n + ½)λ.
2. Fringe width β = λD/d; y_n(bright) = nλD/d.
3. Immersing in a medium of index μ: β' = β/μ. Doubling d halves β.
4. Intensity: I = 4I₀cos²(δ/2); I_max = 4I₀.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 0.6 mm.

**Common errors.** Using bright-fringe formula for dark fringe positions.

> **🧠 Mnemonic — YDSE fringe width**
> **"β = λD/d" — "Lambda Dee over Dee" — wide screen D, small slit d widens fringes**
> *Why it sticks:* fringes spread when slits are close and the screen is far.

### 7.3 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of light around edges. Single slit of width a: minima at a sin θ = nλ (n = ±1, ±2, …).

**Key facts**
1. Central maximum width = 2λD/a, twice that of other maxima; intensity falls off rapidly.
2. Diffraction is more pronounced when a ≈ λ.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 1 m: central width = 2 × 5×10⁻⁷ × 1/2×10⁻⁴ = 5 mm.

**Common errors.** Using maxima formula in place of minima.

### 7.4 Resolving power; Rayleigh criterion

**Definition.** The **Rayleigh criterion:** two sources are just resolved when the central maximum of one falls on the first minimum of the other; angular limit Δθ = 1.22λ/D.

**Key facts**
1. Telescope: R.P. = D/(1.22λ). Microscope: R.P. = 2n sin θ/λ (minimum separation d_min = 1.22λ/(2n sin θ)).
2. Larger aperture or shorter λ gives better resolution; electron microscope uses short λ.

**Common errors.** Mixing up magnification and resolving power.

### 7.5 Polarisation — Malus's law, Brewster's law, scattering; Doppler effect in light

**Definition.** **Plane-polarised light** vibrates in one plane only (transverse waves). **Malus's law:** I = I₀ cos²θ.

**Key facts**
1. Unpolarised light through a polariser: I = I₀/2.
2. **Brewster's law:** tan i_p = n; reflected and refracted rays are at 90°.
3. Polarisation by scattering (blue sky); Polaroids; sunglasses; polarisation proves transverse nature.
4. Doppler effect in light: f' = f(1 ± v/c) (red-shift for receding).

**Worked example.** n = √3: i_p = 60°.

**Common errors.** Saying sound can be polarised (it is longitudinal).

---

## Unit 8 — Electrostatics

### 8.1 Electric flux and Gauss's law — line, plane sheet, spherical shell

**Definition.** **Flux** Φ = ∮E·dA. **Gauss's law:** Φ = q_enclosed/ε₀.

**Key facts**
1. Infinite line of charge (λ per length): E = λ/(2πε₀r).
2. Infinite plane sheet (σ): E = σ/(2ε₀), independent of distance. Conducting surface: σ/ε₀.
3. Uniformly charged spherical shell: outside E = kq/r²; inside E = 0; at the surface kq/R².

**Worked example.** λ = 2×10⁻⁶ C/m at r = 0.1 m: E = 2×10⁻⁶/(2π × 8.85×10⁻¹² × 0.1) = 3.6×10⁵ N/C.

**Common errors.** Using Gauss's law without symmetry.

### 8.2 Electric dipole — field on axial and equatorial line

**Definition.** A dipole has charges ±q separated by 2a; moment p = 2aq (from − to +).

**Key facts**
1. Axial (r ≫ a): E = 2kp/r³ (along p). Equatorial: E = kp/r³ (opposite to p).
2. Axial field is twice the equatorial field at the same distance.

**Common errors.** Pointing the equatorial field along p.

### 8.3 Electric potential — point charge, dipole, system of charges; equipotential surfaces

**Definition.** **Potential** V = W/q (volt); point charge V = kq/r (scalar).

**Key facts**
1. Dipole: axial V = kp/r²; equatorial V = 0.
2. System: V = ΣV_i (algebraic). E = −dV/dr.
3. Equipotential surfaces are perpendicular to field lines; no work moving along one.

**Worked example.** Charges +2 μC and −2 μC 0.1 m from the point on both: V = 0.

**Common errors.** Adding potentials vectorially.

### 8.4 Potential energy of a system of charges and of a dipole

**Definition.** For two charges U = kq₁q₂/r. Dipole in a field: U = −p·E = −pE cos θ; torque τ = pE sin θ.

**Key facts**
1. Stable equilibrium θ = 0 (U = −pE); unstable θ = π (U = +pE).
2. Work to rotate from θ₁ to θ₂: pE(cos θ₁ − cos θ₂).

**Common errors.** Forgetting the sign of U.

### 8.5 Conductors and insulators; electrostatics of conductors; shielding

**Definition.** In electrostatic equilibrium a conductor has E = 0 inside, charge only on the surface, and E perpendicular to the surface.

**Key facts**
1. Free charges (conductors) vs bound charges (dielectrics).
2. Potential is the same throughout. Cavity inside a conductor is shielded from external fields (Faraday cage).
3. Charge density is higher on sharp points (lightning rods, corona discharge).

**Common errors.** Saying a conductor's inner cavity is field-free only when charged.

### 8.6 Dielectrics and polarisation; dielectric constant and strength

**Definition.** A **dielectric** is an insulator that polarises in a field. Dielectric constant K = ε/ε₀ = C/C₀.

**Key facts**
1. Polar dielectrics (H₂O; permanent dipoles) and non-polar (N₂, benzene; induced dipoles).
2. E inside = E₀/K. Dielectric strength = max field before breakdown (air about 3×10⁶ V/m).
3. Conductor: K = ∞.

**Common errors.** Saying a dielectric has no charge.

### 8.7 Capacitors — parallel plate, dielectric slab, series/parallel, energy, van de Graaff

**Definition.** **Capacitance** C = Q/V. Parallel plate: C = ε₀A/d; with a dielectric filling: C = Kε₀A/d; slab of thickness t: C = ε₀A/[d − t + t/K].

**Key facts**
1. Series: 1/C = Σ1/C_i (same Q); parallel: C = ΣC_i (same V).
2. Energy U = ½CV² = Q²/2C = ½QV; energy density u = ½ε₀E².
3. Battery connected: V constant, with dielectric C ↑, Q ↑, U ↑. Battery removed: Q constant, V ↓, U ↓.
4. Van de Graaff generator: belt carries charge to a hollow sphere; up to millions of volts (particle acceleration).

**Worked example.** 3 μF and 6 μF in series: C = 18/9 = 2 μF; in parallel: 9 μF.

**Common errors.** Mixing series and parallel formulas.

> **🧠 Mnemonic — Capacitor combinations**
> **"Capacitors are opposite of resistors"**
> Capacitors in parallel add (C = C₁ + C₂); in series use reciprocals.
> Resistors: series add; parallel use reciprocals.
> *Why it sticks:* flip rule between the two components.

---

## Unit 9 — Current Electricity

### 9.1 Kirchhoff's laws

**Definition.** **KCL (junction rule):** ΣI_in = ΣI_out (charge conservation). **KVL (loop rule):** Σ(emf) = Σ(IR) around a closed loop (energy conservation).

**Key facts**
1. Sign: going through a resistor along the current: −IR; against: +IR. Through a battery from − to +: +ε.
2. Valid for steady (DC) networks.

**Worked example.** Single loop, 12 V with 2 Ω and 4 Ω: I = 2 A.

**Common errors.** Sign mistakes on cells.

### 9.2 Wheatstone bridge

**Definition.** Balance condition: P/Q = R/S (galvanometer reads zero).

**Key facts**
1. Four resistors P, Q, R, S; galvanometer across the diagonal.
2. Most sensitive when all four arms are of the same order.

**Worked example.** P = 10 Ω, Q = 20 Ω, R = 15 Ω: S = 30 Ω.

**Common errors.** Cross-multiplying incorrectly.

### 9.3 Metre bridge and specific resistance

**Definition.** A metre bridge is a Wheatstone bridge with a 1 m uniform wire: R/S = l/(100 − l).

**Key facts**
1. Unknown R = S × l/(100 − l). Specific resistance ρ = R A/L.
2. Best accuracy when null point is near 50 cm. End errors are removed by interchanging R and S.

**Worked example.** S = 10 Ω, l = 40 cm: R = 10 × 40/60 = 6.67 Ω.

**Common errors.** Using 100 − l for the wrong arm.

### 9.4 Potentiometer — principle, comparison of emf, internal resistance

**Definition.** The potential drop across a wire length is proportional to the length: V ∝ l (uniform wire, constant current).

**Key facts**
1. Comparing emf: ε₁/ε₂ = l₁/l₂.
2. Internal resistance: r = R(l₁ − l₂)/l₂ (l₁ open circuit, l₂ with R).
3. Advantages over a voltmeter: draws no current at balance, so measures true emf; more sensitive.

**Worked example.** l₁ = 60 cm, l₂ = 50 cm, R = 10 Ω: r = 10 × 10/50 = 2 Ω.

**Common errors.** Mixing the roles of l₁ and l₂.

### 9.5 Galvanometer — sensitivity; conversion into ammeter and voltmeter

**Definition.** A **moving-coil galvanometer** detects current through torque on a coil in a radial field; NBIA = Cθ.

**Key facts**
1. Current sensitivity θ/I = NBA/C; voltage sensitivity θ/V = NBA/(CR).
2. Ammeter: shunt S = I_g G/(I − I_g) in parallel. Voltmeter: series R = V/I_g − G.
3. Ideal ammeter has zero resistance; ideal voltmeter has infinite.

**Worked example.** G = 100 Ω, I_g = 1 mA; for 1 A: S = 0.1/0.999 = 0.1001 Ω.

**Common errors.** Placing the shunt in series.

> **🧠 Mnemonic — Meter conversions**
> **"Ammeter: shunt in Parallel (small); Voltmeter: series resistor (large)"**
> A-P-S, V-S-L
> *Why it sticks:* ammeter = Parallel shunt = small; voltmeter = Series = Large.

---

## Unit 10 — Magnetic Fields due to Electric Current

### 10.1 Lorentz force

**Definition.** F = q(E + v × B); magnetic part F = qvB sin θ.

**Key facts**
1. Force is perpendicular to v and B; does no work; speed constant.
2. Circular path: r = mv/(qB); T = 2πm/(qB) (independent of v); helical path if v has a component along B.

**Worked example.** Proton at 10⁶ m/s in 0.1 T: r = 1.67×10⁻²⁷ × 10⁶/(1.6×10⁻¹⁹ × 0.1) = 0.104 m.

**Common errors.** Saying B changes the speed of a charge.

### 10.2 Cyclotron

**Definition.** A **cyclotron** accelerates charged particles using a perpendicular B and an alternating electric field in the gap between two dees.

**Key facts**
1. Resonance: f_osc = qB/(2πm). KE_max = q²B²R²/(2m).
2. Limitation: relativistic mass increase; unsuitable for electrons.

**Worked example.** B = 1 T, deuteron: f = 1.6×10⁻¹⁹/(2π × 3.34×10⁻²⁷) = 7.6 MHz.

**Common errors.** Saying the magnetic field accelerates the particle.

### 10.3 Force on a current-carrying conductor; parallel conductors; definition of ampere

**Definition.** F = BIL sin θ. Force per unit length between parallel wires: F/L = μ₀I₁I₂/(2πd).

**Key facts**
1. Parallel currents attract; antiparallel repel.
2. **1 ampere:** the current which in two infinitely long parallel wires 1 m apart gives 2×10⁻⁷ N per metre.

**Worked example.** Two wires 10 cm apart carrying 5 A each: F/L = 2×10⁻⁷ × 25/0.1 = 5×10⁻⁵ N/m.

**Common errors.** Reversing attraction and repulsion.

### 10.4 Magnetic dipole moment and torque on a current loop

**Definition.** m = NIA (A m²); torque τ = m × B = NIAB sin θ.

**Key facts**
1. Direction of m by right-hand rule. U = −m·B.
2. Basis of galvanometer and motor.

**Common errors.** Forgetting N turns.

### 10.5 Biot-Savart law and its applications

**Definition.** dB = (μ₀/4π)(I dl × r̂)/r².

**Key facts**
1. Infinite straight wire: B = μ₀I/(2πr). Finite wire: B = (μ₀I/4πr)(sin α + sin β).
2. Circular loop centre: B = μ₀NI/(2R). On the axis: B = μ₀NIR²/[2(R² + x²)^{3/2}].
3. Arc of angle θ: B = μ₀Iθ/(4πR).

**Worked example.** N = 10, I = 2 A, R = 0.1 m: B = 4π×10⁻⁷ × 10 × 2/0.2 = 1.26×10⁻⁴ T.

**Common errors.** Leaving out N.

### 10.6 Ampère's circuital law — straight wire, solenoid, toroid

**Definition.** ∮B·dl = μ₀I_enclosed.

**Key facts**
1. Straight wire: B = μ₀I/(2πr). Solenoid (long): B = μ₀nI inside, ≈0 outside (n turns per unit length). Toroid: B = μ₀NI/(2πr) (N total turns), zero outside and in the hole.
2. Solenoid end: B = μ₀nI/2.

**Worked example.** n = 1000 turns/m, I = 2 A: B = 4π×10⁻⁷ × 1000 × 2 = 2.5×10⁻³ T.

**Common errors.** Using total turns N for a solenoid instead of n.

> **🧠 Mnemonic — Right-hand rules**
> **"Thumb = current, fingers = field"**
> Straight wire: thumb along I, fingers curl along B.
> Loop/solenoid: fingers along I, thumb along B (north pole).
> *Why it sticks:* the roles swap with the geometry.

---

## Unit 11 — Magnetic Materials

### 11.1 Torque on a magnetic dipole in a uniform field

**Definition.** τ = m × B, magnitude mB sin θ; U = −mB cos θ.

**Key facts**
1. Net force is zero in a uniform field.
2. Bar magnet: m = pole strength × length.

**Common errors.** Saying a uniform field gives net force.

### 11.2 Origin of magnetism — magnetic moment of the revolving electron, Bohr magneton, gyromagnetic ratio

**Definition.** An orbiting electron has μ_l = −(e/2m)L; **gyromagnetic ratio** = μ/L = e/2m. **Bohr magneton** μ_B = eħ/(2m) = 9.27×10⁻²⁴ A m².

**Key facts**
1. L is quantised in units of h/2π, so the smallest orbital moment is μ_B.
2. Electron spin adds to the moment.

### 11.3 Magnetisation, intensity, permeability, susceptibility

**Definition.** Magnetisation M = m_net/V; magnetic intensity H = B₀/μ₀; B = μ₀(H + M); susceptibility χ = M/H; permeability μ = μ₀(1 + χ); relative μ_r = 1 + χ.

**Key facts**
1. Units: M and H in A/m; χ dimensionless.
2. Superconductors: χ = −1.

**Worked example.** χ = 599: μ_r = 600, so B = 600 μ₀H.

**Common errors.** Mixing H and B.

### 11.4 Diamagnetic, paramagnetic and ferromagnetic materials; Curie's law

**Definition.** Classification by response to an external field.

**Key facts**
1. **Dia:** χ small, negative; repelled (Bi, Cu, Au, water, N₂); μ_r < 1; independent of T.
2. **Para:** χ small, positive; weakly attracted (Al, Na, O₂, Cr); Curie's law χ = C/T.
3. **Ferro:** χ large, positive (Fe, Co, Ni); domains; above Curie temperature T_C becomes paramagnetic (Curie-Weiss χ = C/(T − T_C)). Fe T_C = 1043 K.

**Common errors.** Saying diamagnetism disappears at T_C.

> **🧠 Mnemonic — Magnetic materials**
> **"Dia Drops, Para Pulls a little, Ferro Fastens"**
> Dia — repelled, χ < 0
> Para — weakly attracted, χ small +
> Ferro — strongly attracted, χ large +
> *Why it sticks:* D-D, P-P, F-F alliteration.

### 11.5 Magnetic domains and hysteresis; soft and hard magnetic materials; applications

**Definition.** **Domains** are regions with aligned atomic moments. **Hysteresis loop** is the B-H (or M-H) lag.

**Key facts**
1. **Retentivity:** B at H = 0. **Coercivity:** reverse H to bring B to 0. Loop area = energy lost per cycle per unit volume.
2. **Soft** (soft iron, Mumetal): low retentivity and coercivity, thin loop; for electromagnets, transformer cores, chokes. **Hard** (steel, alnico, Nd magnets): high retentivity and coercivity, fat loop; for permanent magnets, magnetic recording.
3. Applications: magnetic storage, loudspeakers, motors.

**Common errors.** Choosing hard iron for a transformer.

---

## Unit 12 — Electromagnetic Induction

### 12.1 Magnetic flux; Faraday's laws; Lenz's law; flux linkage

**Definition.** Flux Φ = B A cos θ (Wb). **Faraday:** ε = −N dΦ/dt. **Lenz:** the induced current opposes the change that produces it.

**Key facts**
1. Lenz's law is conservation of energy; the minus sign.
2. Flux linkage = NΦ.

**Worked example.** N = 100, ΔΦ = 0.05 Wb in 0.1 s: |ε| = 50 V.

**Common errors.** Saying induced current opposes the field (it opposes the change in flux).

### 12.2 Motional emf

**Definition.** For a rod of length l moving with velocity v perpendicular to B: ε = Blv.

**Key facts**
1. Force F = B²l²v/R; power = B²l²v²/R.
2. Rotating rod about an end: ε = ½Bωl².

**Worked example.** B = 0.5 T, l = 0.4 m, v = 5 m/s: ε = 1 V.

**Common errors.** Taking v along B (zero emf).

### 12.3 Eddy currents

**Definition.** **Eddy currents** are circulating induced currents in bulk conductors in a changing flux.

**Key facts**
1. Disadvantage: heating, energy loss in transformer cores (reduced by lamination).
2. Uses: induction furnace, electromagnetic braking, dead-beat galvanometer, speedometer, induction cooktops.

**Common errors.** Calling eddy currents DC.

> **🧠 Mnemonic — Uses of eddy currents**
> **"FBDS" — Furnace, Brakes, Dead-beat galvanometer, Speedometer**
> F — Induction furnace
> B — Electromagnetic brakes
> D — Dead-beat galvanometer
> S — Speedometer
> *Why it sticks:* "FBDS" like "F-Bds" — four uses to list in an answer.

### 12.4 Self-inductance and solenoid; mutual inductance

**Definition.** **Self-inductance** L: ε = −L dI/dt; Φ = LI. Solenoid: L = μ₀n²Al. **Mutual inductance** M: ε₂ = −M dI₁/dt; for coaxial solenoids M = μ₀n₁n₂Al.

**Key facts**
1. Unit henry (H).
2. Coupled coils: M ≤ √(L₁L₂); M = k√(L₁L₂).

**Worked example.** n = 1000 turns/m, A = 10⁻³ m², l = 0.5 m: L = 4π×10⁻⁷ × 10⁶ × 10⁻³ × 0.5 = 6.28×10⁻⁴ H.

**Common errors.** Using total turns N in n.

### 12.5 Energy stored in a magnetic field

**Definition.** U = ½LI²; energy density u = B²/(2μ₀).

**Worked example.** L = 2 H, I = 3 A: U = 9 J.

**Common errors.** Using LI² without ½.

### 12.6 AC generator

**Definition.** A coil rotating in a uniform field produces ε = NBAω sin ωt.

**Key facts**
1. Parts: armature, magnet, slip rings, brushes. ε₀ = NBAω.
2. Frequency of India's mains: 50 Hz.

**Worked example.** N = 100, B = 0.5 T, A = 0.04 m², ω = 100π: ε₀ = 628 V.

**Common errors.** Using f instead of ω.

---

## Unit 13 — AC Circuits

### 13.1 Alternating current and voltage — peak, average, rms, form factor

**Definition.** i = I₀ sin ωt. **rms** I_rms = I₀/√2 = 0.707 I₀; **average** over half-cycle = 2I₀/π = 0.637 I₀ (zero over a full cycle).

**Key facts**
1. Form factor = rms/average = 1.11.
2. Mains 220 V rms has V₀ = 311 V.

**Worked example.** V_rms = 230 V gives V₀ = 325 V.

**Common errors.** Reading a 220 V mains as peak.

### 13.2 Phasor representation

**Definition.** A **phasor** is a rotating vector of length I₀ at angular speed ω whose projection gives i.

**Key facts**
1. Phase relations are angles between phasors.
2. Phasors add as vectors.

### 13.3 AC through R, L and C — reactance and phase

**Definition.** Resistor: V in phase with I. Inductor: X_L = ωL, V leads I by 90°. Capacitor: X_C = 1/(ωC), I leads V by 90°.

**Key facts**
1. DC: X_L = 0, X_C = ∞.
2. Mean power in pure L or C is zero.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 31.4 Ω.

**Common errors.** Reversing who leads.

> **🧠 Mnemonic — Phase in L and C**
> **"CIVIL"** — in a Capacitor, I leads V; in an inductor L, V leads I
> C — I (current) leads V in capacitor
> V — voltage
> I — current
> L — V leads I in inductor L
> *Why it sticks:* CIVIL is a word with C-I-V and V-L-I read in order.

### 13.4 Series LCR circuit — impedance, phase angle

**Definition.** Z = √[R² + (X_L − X_C)²]; tan φ = (X_L − X_C)/R; I = V/Z.

**Key facts**
1. X_L > X_C: inductive (V leads); X_C > X_L: capacitive.
2. Individual voltages can exceed the supply voltage.

**Worked example.** R = 30, X_L = 80, X_C = 40: Z = 50 Ω.

**Common errors.** Adding R, X_L, X_C arithmetically.

### 13.5 Resonance in series LCR — frequency, sharpness, quality factor

**Definition.** Resonance when X_L = X_C: f₀ = 1/(2π√LC), Z = R (minimum), I maximum, φ = 0.

**Key facts**
1. **Q-factor** Q = ω₀L/R = (1/R)√(L/C) = f₀/bandwidth.
2. Higher Q gives sharper resonance. Used in radio tuning.

**Worked example.** L = 1 mH, C = 10 μF, R = 10 Ω: f₀ = 1/(2π√10⁻⁸) = 1592 Hz; Q = (1/10)√(100) = 1.

**Common errors.** Saying impedance is maximum at resonance.

### 13.6 Power in AC and power factor; wattless current; choke coil

**Definition.** Average power P = V_rms I_rms cos φ; **power factor** cos φ = R/Z.

**Key facts**
1. Wattless current: component I sin φ (zero power). Pure L or C: cos φ = 0.
2. **Choke coil:** high inductance, low resistance, limits AC with negligible power loss (a resistor would waste power).

**Worked example.** V = 200 V, I = 2 A, φ = 60°: P = 200 W.

**Common errors.** Using peak values in the power formula.

### 13.7 Transformer

**Definition.** A **transformer** changes AC voltage using mutual induction: V_s/V_p = N_s/N_p = I_p/I_s (ideal).

**Key facts**
1. Step-up (N_s > N_p), step-down (N_s < N_p). Efficiency = P_out/P_in.
2. Losses: copper (I²R), iron/eddy current (laminations), hysteresis (soft iron core), flux leakage, humming.
3. Works only with AC.

**Worked example.** 220 V to 11 V with 1000 primary turns: N_s = 50; for 2 A secondary, I_p = 0.1 A.

**Common errors.** Saying a transformer increases power.

> **🧠 Mnemonic — Transformer losses**
> **"CHEF" — Copper, Hysteresis, Eddy, Flux leakage**
> C — Copper loss
> H — Hysteresis loss
> E — Eddy-current loss
> F — Flux leakage
> *Why it sticks:* a chef "cooks" energy into heat.

---

## Unit 14 — Dual Nature of Radiation and Matter

### 14.1 Photoelectric effect — observations and Lenard's experiment

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficient frequency falls on it (Hertz, Hallwachs, Lenard).

**Key facts**
1. Photocurrent ∝ intensity (for ν > ν₀). KE_max independent of intensity, depends on frequency.
2. **Threshold frequency** ν₀: no emission below it, however intense. Emission is instantaneous (< 10⁻⁹ s).
3. **Stopping potential** V₀: eV₀ = KE_max; independent of intensity, varies linearly with ν.
4. Collector potential beyond saturation does not raise current further.

**Common errors.** Saying intensity increases the energy of each electron.

### 14.2 Failure of classical wave theory; Einstein's photoelectric equation; photon picture

**Definition.** **Einstein:** hν = φ₀ + KE_max, i.e. eV₀ = h(ν − ν₀). Photon energy E = hν = hc/λ; momentum p = h/λ.

**Key facts**
1. Wave theory fails: predicts KE depends on intensity, no threshold, a time lag.
2. Work function φ₀ = hν₀. Slope of V₀ vs ν graph = h/e.
3. Photon energy in eV: E = 1240/λ(nm).

**Worked example.** λ = 300 nm, φ₀ = 2.3 eV: E = 4.13 eV; KE_max = 1.83 eV; V₀ = 1.83 V.

**Common errors.** Using eV without converting to joules in the equation.

> **🧠 Mnemonic — Photoelectric facts**
> **"Intensity = Number, Frequency = Energy"**
> Intensity governs the number of photoelectrons (current)
> Frequency governs the KE_max (stopping potential)
> *Why it sticks:* two words map to two quantities.

### 14.3 Photoelectric cell and applications

**Definition.** A **photocell** converts light to current using a photoemissive cathode and anode in an evacuated tube.

**Key facts**
1. Uses: burglar alarms, automatic doors, light meters, sound-on-film reproduction, counting devices.
2. Cathode materials: Cs, K, Na (low work function).

### 14.4 Wave nature of matter — de Broglie hypothesis, electron wavelength

**Definition.** **de Broglie:** a particle of momentum p has wavelength λ = h/p = h/mv.

**Key facts**
1. For an electron accelerated by V: λ = 12.27/√V Å = 1.227/√V nm.
2. For a particle with KE K: λ = h/√(2mK). Charged particle: λ = h/√(2mqV).
3. Macroscopic objects have negligible λ.

**Worked example.** V = 150 V: λ = 12.27/√150 = 1.0 Å.

**Common errors.** Using the photon formula λ = hc/E for a massive particle.

### 14.5 Davisson-Germer experiment; wave-particle duality

**Definition.** Electrons scattered from a nickel crystal showed a peak at 54 V at 50° (Davisson-Germer, 1927), giving λ = 1.65 Å, confirming de Broglie.

**Key facts**
1. Bragg condition 2d sin θ = nλ gives agreement.
2. Duality: light shows both wave and particle character; matter also.

### 14.6 Electron microscope vs optical microscope

**Definition.** Electron microscopes use electron beams with short de Broglie wavelength for resolution.

**Key facts**
1. Resolution: optical about 200 nm; electron about 0.1 nm. Magnetic lenses; high vacuum.
2. Types: TEM, SEM.

**Common errors.** Saying an electron microscope uses light.

---

## Unit 15 — Structure of Atoms and Nuclei

### 15.1 Thomson and Rutherford models; alpha scattering; closest approach; impact parameter

**Definition.** **Thomson:** plum-pudding model. **Rutherford** (Geiger-Marsden, α on gold foil): atom has a tiny, dense, positive nucleus with electrons around it.

**Key facts**
1. Observations: most α pass straight, few deflect at large angles, very few (1 in 8000) back.
2. Distance of closest approach r₀ = 2kZe²/K (K = KE of α).
3. Impact parameter b = (kZe² cot(θ/2))/K; b = 0 gives head-on scattering (θ = 180°).
4. Nuclear size about 10⁻¹⁵ m; atomic size about 10⁻¹⁰ m.

**Worked example.** α of 5 MeV on gold (Z = 79): r₀ = 2 × 9×10⁹ × 79 × 1.6×10⁻¹⁹ × 1.6×10⁻¹⁹ /(5 × 1.6×10⁻¹³ ) ≈ 4.5×10⁻¹⁴ m.

**Common errors.** Saying the nucleus is the size of the atom.

### 15.2 Failure of the Rutherford model

**Definition.** A classically orbiting electron radiates and would spiral into the nucleus; also cannot explain line spectra.

**Key facts**
1. Predicts a continuous spectrum and unstable atoms.
2. Resolved by Bohr's quantum postulates.

### 15.3 Bohr's model — postulates, radius, energy, energy-level diagram

**Definition.** **Postulates:** (1) electrons move in stationary orbits without radiating; (2) angular momentum quantised: mvr = nh/2π; (3) radiation is emitted/absorbed as hν = E_i − E_f.

**Key facts**
1. r_n = 0.529 n²/Z Å; v_n = 2.19×10⁶ Z/n m/s; E_n = −13.6 Z²/n² eV (hydrogen n = 1: −13.6 eV).
2. Orbit radii ∝ n²; energies ∝ −1/n².
3. Ionisation energy of hydrogen: 13.6 eV. Energies: n = 2: −3.4, n = 3: −1.51, n = 4: −0.85 eV.

**Worked example.** n = 3 → n = 2: E = 13.6(1/4 − 1/9) = 1.89 eV (656 nm).

**Common errors.** Applying the formula for multi-electron atoms.

### 15.4 Hydrogen spectrum — Lyman, Balmer, Paschen, Brackett, Pfund; de Broglie explanation

**Definition.** 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹.

**Key facts**
1. **Lyman** n_f = 1 (UV); **Balmer** 2 (visible); **Paschen** 3 (IR); **Brackett** 4 (IR); **Pfund** 5 (IR).
2. Longest wavelength of Balmer 656 nm (Hα); series limit of Lyman 91 nm.
3. de Broglie: an orbit holds a whole number of wavelengths, 2πr = nλ, giving mvr = nh/2π.
4. Number of lines from level n: n(n − 1)/2.

**Common errors.** Mixing Balmer with Lyman as visible series.

> **🧠 Mnemonic — Hydrogen series**
> **"Little Boys Play Basketball Perfectly" → Lyman, Balmer, Paschen, Brackett, Pfund (n_f = 1, 2, 3, 4, 5)**
> L — Lyman (UV)
> B — Balmer (visible)
> P — Paschen (IR)
> B — Brackett (IR)
> P — Pfund (IR)
> *Why it sticks:* initials in order of n_f.

### 15.5 Atomic nucleus — size, composition, isotopes, isobars, isotones, density

**Definition.** The nucleus contains protons (Z) and neutrons (N); mass number A = Z + N.

**Key facts**
1. Radius R = R₀A^{1/3}, R₀ = 1.2 fm.
2. Density ≈ 2.3×10¹⁷ kg/m³, same for all nuclei.
3. **Isotopes** same Z; **isobars** same A; **isotones** same N.
4. 1 u = 931.5 MeV/c² = 1.66×10⁻²⁷ kg.

**Worked example.** A = 64: R = 1.2 × 4 = 4.8 fm.

**Common errors.** Saying density depends on A.

> **🧠 Mnemonic — Isotope, isobar, isotone**
> **"P-A-N" — Protons same, A same, Neutrons same**
> Isotopes — same Z (protons)
> Isobars — same A (mass number)
> Isotones — same N (neutrons)
> *Why it sticks:* "Pan" is a kitchen pan: P for Protons (Z), A for A (mass number), N for Neutrons.

### 15.6 Mass defect, binding energy, BE-per-nucleon curve

**Definition.** **Mass defect** Δm = [Zm_p + (A − Z)m_n] − M; **binding energy** BE = Δm c² (931.5 MeV per u).

**Key facts**
1. BE/A rises to about 8.8 MeV at A ≈ 56 (Fe) then slowly falls to 7.6 MeV at U; light nuclei (He-4: 7.07 MeV) are less bound.
2. Fusion of light nuclei and fission of heavy nuclei both release energy.

**Worked example.** He-4: Δm = 0.0304 u, BE = 28.3 MeV, BE/A = 7.07 MeV.

**Common errors.** Calling BE the energy "stored" rather than the energy to separate.

### 15.7 Nuclear forces

**Definition.** Strong, short-range (≈ 1-2 fm) attractive forces binding nucleons.

**Key facts**
1. Charge independent; saturated; spin dependent; exchange of π mesons; much stronger than electrostatic at short range.
2. Beyond about 1 fm it becomes weaker than Coulomb repulsion.

### 15.8 Radioactivity — α, β, γ; decay law; half-life; mean life; activity

**Definition.** **Radioactivity** is spontaneous emission of α, β or γ. **Decay law:** N = N₀e^{−λt}; activity A = λN (becquerel; 1 Ci = 3.7×10¹⁰ Bq).

**Key facts**
1. Half-life T½ = 0.693/λ; mean life τ = 1/λ = 1.44 T½.
2. After n half-lives N = N₀/2ⁿ.
3. α: ₂He⁴ (A −4, Z −2); β⁻: electron plus antineutrino (Z +1); β⁺: positron (Z −1); γ: photon (no change).

**Worked example.** T½ = 10 days; fraction left after 30 days = (1/2)³ = 1/8.

**Common errors.** Saying half of the sample decays in each half-life from the original (it is half of what remains).

> **🧠 Mnemonic — Decay changes**
> **"α: down 4,2; β: up 1 in Z; γ: nothing"**
> α — A − 4, Z − 2
> β⁻ — Z + 1
> γ — no change
> *Why it sticks:* three short rules, one per ray.

### 15.9 Nuclear fission, fusion, reactor, stellar energy

**Definition.** **Fission:** heavy nucleus splits (U-235 + n → Ba + Kr + 3n + ≈200 MeV). **Fusion:** light nuclei combine (4 ¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV) at about 10⁷ K.

**Key facts**
1. Chain reaction needs multiplication factor k ≥ 1; k = 1 is critical (reactor).
2. Reactor parts: fuel (U-235 enriched), **moderator** (heavy water, graphite) slows neutrons, **control rods** (cadmium, boron) absorb neutrons, **coolant**, shielding.
3. Stellar energy: proton-proton cycle in the Sun and carbon-nitrogen cycle in hotter stars.

**Common errors.** Saying control rods slow neutrons (moderators do).

> **🧠 Mnemonic — Reactor parts**
> **"FMCCS" — Fuel, Moderator, Control rods, Coolant, Shield**
> F — Fuel
> M — Moderator (slows)
> C — Control rods (absorb)
> C — Coolant
> S — Shielding
> *Why it sticks:* the parts in the order of the neutron's path.

---

## Unit 16 — Semiconductor Devices

### 16.1 p-n junction diode as a rectifier — half-wave, full-wave, ripple factor, filters

**Definition.** A **rectifier** converts AC to DC using the one-way conduction of a diode.

**Key facts**
1. Half-wave: one diode; ripple factor 1.21; rectification efficiency 40.6%; output frequency = input.
2. Full-wave: two diodes (centre-tap) or four (bridge); ripple 0.48; efficiency 81.2%; output frequency = 2 × input.
3. Filters (capacitor, inductor, π-filter) smooth the output.
4. Forward bias: p to +; Si threshold 0.7 V, Ge 0.3 V.

**Worked example.** Input 50 Hz full-wave: ripple frequency 100 Hz.

**Common errors.** Quoting 50 Hz output for a full-wave rectifier.

### 16.2 Special-purpose diodes — Zener, photodiode, LED, solar cell

**Definition.** Diodes designed for specific functions.

**Key facts**
1. **Zener diode:** heavily doped, used in reverse breakdown as voltage regulator; I_z = (V_in − V_z)/R_s.
2. **Photodiode:** reverse biased; photocurrent ∝ light intensity; light detectors.
3. **LED:** forward-biased; recombination emits light; colour depends on band gap; efficient.
4. **Solar cell:** no bias; converts light into emf (about 0.5-0.6 V per Si cell); photovoltaic effect.

**Common errors.** Operating an LED/photodiode in the wrong bias.

> **🧠 Mnemonic — Bias of special diodes**
> **"Zener & Photo Reverse; LED Forward; Solar None"**
> Zener — reverse breakdown
> Photodiode — reverse
> LED — forward
> Solar cell — no external bias
> *Why it sticks:* the first words give bias for each device.

### 16.3 Bipolar junction transistor — construction, types, action, configurations, CE characteristics, gains

**Definition.** A **BJT** has three doped regions, emitter, base, collector (npn or pnp). Emitter heavily doped, base thin and lightly doped, collector wider.

**Key facts**
1. Active region: emitter-base forward, collector-base reverse. I_E = I_B + I_C.
2. α = I_C/I_E (< 1, 0.95-0.99); β = I_C/I_B (20-200); β = α/(1 − α).
3. Configurations: CB, CE, CC. CE is the most used; CE input characteristics (I_B vs V_BE), output (I_C vs V_CE).

**Worked example.** I_B = 20 μA, β = 100: I_C = 2 mA; I_E = 2.02 mA; α = 0.99.

**Common errors.** Saying the emitter and collector are interchangeable.

### 16.4 Transistor as a switch and as an amplifier (CE)

**Definition.** Transistor as **switch:** cut-off (OFF) and saturation (ON) states. As **amplifier** it works in the active region.

**Key facts**
1. CE amplifier voltage gain A_v = −β R_L/R_in; phase inversion of 180° between input and output.
2. Power gain = β² (R_L/R_in).
3. Switch: V_i low → cut-off, output high; V_i high → saturation, output low (inverter).

**Worked example.** β = 100, R_L = 4 kΩ, R_in = 1 kΩ: A_v = −400.

**Common errors.** Forgetting the 180° phase reversal in CE.

### 16.5 Logic gates — OR, AND, NOT, NAND, NOR, XOR; universal gates

**Definition.** Gates implement Boolean functions.

**Key facts**
1. OR: Y = A + B; AND: Y = A·B; NOT: Y = Ā; NAND: Y = (A·B)‾; NOR: Y = (A + B)‾; XOR: Y = A⊕B = AB̄ + ĀB.
2. Truth tables for inputs 00, 01, 10, 11: OR 0111; AND 0001; NAND 1110; NOR 1000; XOR 0110. NOT: 0 → 1; 1 → 0.
3. NAND and NOR are **universal gates** (any gate can be built with either).
4. De Morgan: (A + B)‾ = Ā·B̄; (A·B)‾ = Ā + B̄.

**Worked example.** NOT from NAND: tie both inputs together: Y = (A·A)‾ = Ā.

**Common errors.** Confusing NOR and XOR outputs.

> **🧠 Mnemonic — Truth tables (outputs for 00, 01, 10, 11)**
> **"OR 0111, AND 0001, XOR 0110, NAND 1110, NOR 1000"**
> OR — 0111 (any 1 gives 1)
> AND — 0001 (all 1)
> XOR — 0110 (inputs differ)
> NAND — 1110 (invert AND)
> NOR — 1000 (invert OR)
> *Why it sticks:* NAND and NOR are just the AND and OR strings flipped.

### 16.6 Integrated circuits (introductory)

**Definition.** An **IC** is a miniature circuit of many components on a single silicon chip.

**Key facts**
1. SSI (< 10 gates), MSI, LSI, VLSI; invented by Jack Kilby (1958) and Robert Noyce.
2. Advantages: small, cheap, reliable, low power.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Vertical circle speeds | "1-3-5" — top √(gr), horizontal √(3gr), bottom √(5gr) | top: √(gr); level with centre: √(3gr); bottom: √(5gr) |
| 2 | Moments of inertia (solid) | "Ring 1, Disc ½, Sphere 2/5, Rod 1/12" (× MR² or ML²) | Ring — MR²; Disc/solid cylinder — ½MR²; Solid sphere — 2/5 MR²; Rod about centre — ML²/12 |
| 3 | Race down the incline | "SDR" — Sphere, Disc, Ring (fast to slow) | S — solid Sphere (K²/R² = 2/5); D — Disc (1/2); R — Ring (1) |
| 4 | Fluid laws | "Pascal pushes, Bernoulli blows, Stokes slows" | Pascal — pressure transmitted; Bernoulli — P + ½ρv² + ρgh; Stokes — drag 6πηrv |
| 5 | γ values | "5/3, 7/5, 4/3" = Mono, Di, Poly | mono — 5/3; di — 7/5; poly — 4/3 |
| 6 | Radiation laws | "Stefan Fourth, Wien Wavelength"** — E ∝ T⁴; λ_m ∝ 1/T | Stefan — fourth power; Wien — shifts to shorter λ as T rises |
| 7 | Process and constant | "Iso-T-herm: T; Iso-baric: P; Iso-choric: V; Adia: Q (no heat)" | isothermal — T constant; isobaric — P constant; isochoric — V constant; adiabatic — Q = 0 |
| 8 | Carnot cycle steps | "I-A-I-A" — Isothermal, Adiabatic, Isothermal, Adiabatic | 1 — isothermal expansion; 2 — adiabatic expansion; 3 — isothermal compression; 4 — adiabatic compression |
| 9 | SHM functions | "x at ends, v in the middle, a at ends" | x = A at extremes where v = 0, a = max; at mean: x = 0, a = 0, v = max |
| 10 | Closed vs open pipes | "Closed = Odd; Open = Every" | Closed pipe — odd harmonics (1, 3, 5); Open pipe — every harmonic (1, 2, 3) |
| 11 | Doppler signs | "Towards = Tighter" | Source or observer approaching: frequency higher, denominator smaller for source, numerator bigger for observer |
| 12 | YDSE fringe width | "β = λD/d" — "Lambda Dee over Dee" — wide screen D, small slit d widens fringes |  |
| 13 | Capacitor combinations | "Capacitors are opposite of resistors" | Capacitors in parallel add (C = C₁ + C₂); in series use reciprocals.; Resistors: series add; parallel use reciprocals. |
| 14 | Meter conversions | "Ammeter: shunt in Parallel (small); Voltmeter: series resistor (large)" | A-P-S, V-S-L |
| 15 | Right-hand rules | "Thumb = current, fingers = field" | Straight wire: thumb along I, fingers curl along B.; Loop/solenoid: fingers along I, thumb along B (north pole). |
| 16 | Magnetic materials | "Dia Drops, Para Pulls a little, Ferro Fastens" | Dia — repelled, χ < 0; Para — weakly attracted, χ small +; Ferro — strongly attracted, χ large + |
| 17 | Uses of eddy currents | "FBDS" — Furnace, Brakes, Dead-beat galvanometer, Speedometer | F — Induction furnace; B — Electromagnetic brakes; D — Dead-beat galvanometer; S — Speedometer |
| 18 | Phase in L and C | "CIVIL"** — in a Capacitor, I leads V; in an inductor L, V leads I | C — I (current) leads V in capacitor; V — voltage; I — current; L — V leads I in inductor L |
| 19 | Transformer losses | "CHEF" — Copper, Hysteresis, Eddy, Flux leakage | C — Copper loss; H — Hysteresis loss; E — Eddy-current loss; F — Flux leakage |
| 20 | Photoelectric facts | "Intensity = Number, Frequency = Energy" | Intensity governs the number of photoelectrons (current); Frequency governs the KE_max (stopping potential) |
| 21 | Hydrogen series | "Little Boys Play Basketball Perfectly" → Lyman, Balmer, Paschen, Brackett, Pfund (n_f = 1, 2, 3, 4, 5) | L — Lyman (UV); B — Balmer (visible); P — Paschen (IR); B — Brackett (IR); P — Pfund (IR) |
| 22 | Isotope, isobar, isotone | "P-A-N" | Isotope — same Z (protons); Isobar — same A (mass number); Isotone — same N (neutrons) |
| 23 | Decay changes | "α: down 4,2; β: up 1 in Z; γ: nothing" | α — A − 4, Z − 2; β⁻ — Z + 1; γ — no change |
| 24 | Reactor parts | "FMCCS" — Fuel, Moderator, Control rods, Coolant, Shield | F — Fuel; M — Moderator (slows); C — Control rods (absorb); C — Coolant; S — Shielding |
| 25 | Bias of special diodes | "Zener & Photo Reverse; LED Forward; Solar None" | Zener — reverse breakdown; Photodiode — reverse; LED — forward; Solar cell — no external bias |
| 26 | Truth tables (outputs for 00, 01, 10, 11) | "OR 0111, AND 0001, XOR 0110, NAND 1110, NOR 1000" | OR — 0111 (any 1 gives 1); AND — 0001 (all 1); XOR — 0110 (inputs differ); NAND — 1110 (invert AND); NOR — 1000 (invert OR) |

---

## Sources
- Physics, Standard Twelve, Balbharati (Maharashtra State Bureau of Textbook Production and Curriculum Research, Pune, 2020)
- NCERT Physics Class XII (cross-reference for standard values)
- Parent syllabus: `../MH_Class-12_Science-PCB.md` §3.2; chapter detail `../MH_Class-12_Science-PCM.md` §3.1
