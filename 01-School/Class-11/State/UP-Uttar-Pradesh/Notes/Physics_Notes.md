---
notes_for: school|UP|Class-11|Science-PCM
board: UPMSP
level: Class 11 (Senior Secondary)
subject: Physics
textbook: NCERT Physics Part I and Part II, Class 11
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-14
---

# UPMSP Class 11 — Physics: Complete Study Notes
*Based on the syllabus in `../UP_Class-11_Science-PCM.md` · Textbook: NCERT Physics Part I & II, Class 11 · 70 theory + 30 practical, 3 hours*

## How to use these notes
The syllabus lists 10 units (unit level only). Each unit is a `##` section; the `###` headings under it are the standard NCERT sections/chapters that make up the unit. Mnemonics are marked with the brain symbol and collected at the end.

> ⚠️ Unverified — UPMSP publishes unit titles and marks only; the sub-topic split under each unit follows the NCERT sequence and is not a quoted board list. The practical syllabus (experiments, viva split) was not retrieved. Marks are the 2025-26 scheme.

---

## Unit 1 — Physical World and Measurement (1 mark)

### 1.1 Physical World and scope of physics

**Definition.** **Physics** is the study of the basic laws of nature and their manifestation in different phenomena.

**Key facts**
1. Four fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear.
2. Relative strength (approx.): strong 1, electromagnetic 10^-2, weak 10^-13, gravitational 10^-38.
3. Gravitational force is the weakest but long-range and always attractive; it governs planets and galaxies.
4. Conservation laws: energy, linear momentum, angular momentum, charge.

**Worked example.** Why does a nucleus not fly apart despite proton repulsion? The strong nuclear force (short range, ~10^-15 m) is much stronger than electrostatic repulsion at that range.

**Common errors.** Saying gravity is the strongest because it holds planets; it is the weakest, but acts between all masses and has no screening.

> **🧠 Mnemonic — Four fundamental forces, strongest to weakest**
> **"Some Elephants Walk Gracefully"**
> S — Strong nuclear
> E — Electromagnetic
> W — Weak nuclear
> G — Gravitational
> *Why it sticks:* a graceful (gentle) walk = the weakest force comes last.

### 1.2 Units and measurement; SI system

**Definition.** A **unit** is an accepted standard of measurement of a physical quantity. **SI** has 7 base units.

**Key facts**
1. Base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. Supplementary: plane angle (radian), solid angle (steradian).
3. Prefixes: kilo 10^3, mega 10^6, giga 10^9, milli 10^-3, micro 10^-6, nano 10^-9, pico 10^-12.
4. 1 light year = 9.46 × 10^15 m; 1 parsec = 3.08 × 10^16 m; 1 Å = 10^-10 m; 1 fermi = 10^-15 m.

**Worked example.** Convert 72 km/h to m/s: 72 × 1000 / 3600 = 20 m/s.

**Common errors.** Treating kilogram as "gram with prefix" when stating base units; the kg is the base unit, not the gram.

> **🧠 Mnemonic — Seven SI base quantities**
> **"Lazy Monkeys Think Clever, Try Many Challenges"**
> L — Length
> M — Mass
> T — Time
> C — Current
> T — Temperature
> M — Mole (amount of substance)
> C — Candela (luminous intensity)
> *Why it sticks:* the order matches the common metre-kilogram-second listing.

### 1.3 Significant figures, errors and dimensions

**Definition.** **Significant figures** are the reliable digits plus the first uncertain digit. **Dimensions** express a quantity in powers of base quantities [M^a L^b T^c].

**Key facts**
1. Rules: all non-zero digits count; zeros between non-zeros count; leading zeros do not; trailing zeros after a decimal point count.
2. Addition/subtraction: result keeps the fewest decimal places. Multiplication/division: fewest significant figures.
3. Absolute error = |a_mean − a_i|; relative error = Δa_mean / a_mean; percentage error = relative × 100.
4. Error in sum or difference: ΔZ = ΔA + ΔB. Product/quotient: ΔZ/Z = ΔA/A + ΔB/B. Power: Z = A^n → ΔZ/Z = n ΔA/A.
5. Dimensions: force [MLT^-2], work/energy [ML^2T^-2], power [ML^2T^-3], pressure [ML^-1T^-2], momentum [MLT^-1], G [M^-1L^3T^-2], h [ML^2T^-1].
6. Uses of dimensional analysis: check homogeneity, convert units, derive relations. It cannot give dimensionless constants and fails for sums/trig functions.

**Worked example.** Check T = 2π√(l/g): [l/g] = L / LT^-2 = T^2, so √ gives T. Dimensionally correct.

**Common errors.** Counting 0.00520 as 6 s.f. (it is 3). Adding errors in a difference as ΔA − ΔB; errors always add.

> **🧠 Mnemonic — Rules for significant figures**
> **"NZ-BZ-LZ-TZ"**
> NZ — Non-zero digits: always significant
> BZ — Between-zeros (zeros sandwiched) : significant
> LZ — Leading zeros: never significant
> TZ — Trailing zeros: significant only if a decimal point is present
> *Why it sticks:* only the Leading zeros are the "Lost" ones.

---

## Unit 2 — Motion in a Straight Line (Kinematics) (6 marks)

### 2.1 Position, path length, displacement, speed, velocity

**Definition.** **Displacement** is the shortest vector from initial to final position. **Velocity** = rate of change of displacement; **speed** = rate of change of path length.

**Key facts**
1. Average velocity = Δx/Δt; instantaneous velocity v = dx/dt.
2. Average speed = total distance / total time ≥ |average velocity|.
3. x–t slope = velocity; v–t slope = acceleration; v–t area = displacement.

**Worked example.** A man walks 3 m east then 4 m north in 5 s. Distance = 7 m, displacement = 5 m, average speed 1.4 m/s, average velocity 1 m/s.

**Common errors.** Equating distance and displacement; average speed is not the mean of two speeds unless time intervals are equal.

### 2.2 Acceleration and equations of uniformly accelerated motion

**Definition.** **Acceleration** a = dv/dt, the rate of change of velocity.

**Rules (constant a)**
1. v = u + at
2. s = ut + ½at²
3. v² = u² + 2as
4. Distance in nth second: s_n = u + a(2n − 1)/2

**Worked example.** A car moving at 20 m/s brakes at 5 m/s². Stopping distance: 0 = 400 − 2·5·s → s = 40 m.

**Common errors.** Using these equations when acceleration is not constant; ignoring sign of a for retardation.

### 2.3 Motion under gravity and relative velocity

**Definition.** Free fall is motion under gravity alone with a = g = 9.8 m/s² downward. **Relative velocity** v_AB = v_A − v_B.

**Key facts**
1. Upward throw with speed u: max height u²/2g, time of flight 2u/g.
2. Fall from rest through h: t = √(2h/g), v = √(2gh).
3. Same-direction relative speed subtracts; opposite-direction adds.

**Worked example.** Ball thrown up at 19.6 m/s: H = 19.6²/(2×9.8) = 19.6 m; T = 4 s.

**Common errors.** Taking velocity zero at top to mean acceleration zero; a is still g.

> **🧠 Mnemonic — Three equations of motion**
> **"VUAT, SUAT-half, V-square"**
> v = u + at (no s)
> s = ut + ½at² (no v)
> v² = u² + 2as (no t)
> *Why it sticks:* each equation drops one variable, so pick the one missing the unknown that is not given.

---

## Unit 3 — Laws of Motion (7 marks)

### 3.1 Newton's three laws and inertia

**Definition.** **First law:** a body stays at rest or in uniform motion unless acted on by a net external force. **Second law:** F = dp/dt = ma. **Third law:** to every action there is an equal and opposite reaction (acting on different bodies).

**Key facts**
1. Momentum p = mv, SI unit kg m/s. Force unit newton: 1 N = 1 kg m/s².
2. Impulse J = F Δt = Δp.
3. Inertia is of three kinds: rest, motion, direction.
4. Law of conservation of momentum: if net external force is zero, total momentum is constant.

**Worked example.** A 0.15 kg ball at 12 m/s is stopped in 0.1 s: F = 0.15×12/0.1 = 18 N.

**Common errors.** Thinking action-reaction pairs cancel; they act on different bodies.

### 3.2 Friction

**Definition.** **Friction** is the force opposing relative motion between surfaces in contact.

**Key facts**
1. Static friction f_s ≤ μ_s N; kinetic f_k = μ_k N; μ_k < μ_s.
2. Angle of friction λ: tan λ = μ. Angle of repose θ: tan θ = μ.
3. On incline: a = g(sin θ − μ cos θ) when sliding down.
4. Rolling friction ≪ sliding friction.

**Worked example.** Block on incline of 30° slips when μ = tan30° = 0.577.

**Common errors.** Using μN for static friction when the body is not at the point of slipping.

### 3.3 Circular motion and banking

**Definition.** For uniform circular motion, centripetal force F = mv²/r = mω²r directed to the centre.

**Key facts**
1. Maximum safe speed on flat road: v = √(μ r g).
2. Banked road without friction: tan θ = v²/(r g).
3. Centripetal force is not a new force; it is supplied by tension, friction, gravity etc.

**Worked example.** r = 50 m, μ = 0.5: v = √(0.5×50×10) ≈ 15.8 m/s.

**Common errors.** Drawing a "centrifugal" force in an inertial-frame free-body diagram.

> **🧠 Mnemonic — Newton's laws in one line each**
> **"I-F-A"**
> I — Inertia (First law)
> F — F = ma (Second law)
> A — Action-reaction (Third law)
> *Why it sticks:* "IFA" runs in the same order as the laws are numbered.

---

## Unit 4 — Work, Energy and Power (7 marks)

### 4.1 Work

**Definition.** **Work** W = F·d = F d cos θ (scalar); unit joule.

**Key facts**
1. Work by variable force = ∫F dx = area under F–x graph.
2. Work is zero if θ = 90° or displacement zero.
3. Work-energy theorem: W_net = ΔK.

**Worked example.** 10 N at 60° over 5 m: W = 10×5×cos60° = 25 J.

**Common errors.** Calling holding a weight stationary "work done" in the physics sense.

### 4.2 Kinetic energy, potential energy, conservation

**Definition.** K = ½mv²; gravitational PE U = mgh; spring PE U = ½kx².

**Key facts**
1. Conservative forces: gravity, spring, electrostatic; work independent of path, zero over closed path.
2. Mechanical energy K + U is conserved under conservative forces.
3. K = p²/2m.

**Worked example.** Body dropped from 20 m: v = √(2×10×20) = 20 m/s at ground.

**Common errors.** Applying energy conservation when friction acts without including heat loss.

### 4.3 Power and collisions

**Definition.** **Power** P = W/t = F·v; unit watt. 1 hp = 746 W.

**Key facts**
1. Elastic collision: momentum and K both conserved; e = 1.
2. Inelastic: only momentum conserved; perfectly inelastic e = 0 (bodies stick).
3. 1D elastic, equal masses: velocities exchange. Coefficient of restitution e = (v2 − v1)/(u1 − u2).
4. 1 kWh = 3.6 × 10^6 J.

**Worked example.** 1 kg moving 4 m/s hits stationary 1 kg elastically: first stops, second moves at 4 m/s.

**Common errors.** Assuming kinetic energy is conserved in all collisions.

> **🧠 Mnemonic — Elastic vs inelastic**
> **"Momentum Always, Energy Elastic-only"**
> Momentum — conserved in all collisions (no external force)
> Energy (kinetic) — conserved only in elastic collisions
> *Why it sticks:* the E in Energy pairs with Elastic.

---

## Unit 5 — Motion of System of Particles and Rigid Body (7 marks)

### 5.1 Centre of mass

**Definition.** The **centre of mass** is the point where the whole mass may be taken to be concentrated: R = Σ m_i r_i / Σ m_i.

**Key facts**
1. Newton's second law for a system: F_ext = M a_cm.
2. If F_ext = 0, centre of mass velocity is constant.
3. CM of uniform rod: midpoint; of semicircular ring from diameter: 2R/π.

**Worked example.** Masses 2 kg at x = 0 and 3 kg at x = 5 m: x_cm = (0 + 15)/5 = 3 m.

**Common errors.** Assuming CM must lie inside the body (ring, L-shape).

### 5.2 Torque, angular momentum, conservation

**Definition.** **Torque** τ = r × F; **angular momentum** L = r × p = Iω.

**Key facts**
1. τ = dL/dt = Iα.
2. If τ_ext = 0, L is conserved (ice skater spins faster pulling arms in).
3. Equilibrium: ΣF = 0 and Στ = 0.
4. Rotational analogues: m→I, v→ω, F→τ, p→L, K = ½Iω².

**Worked example.** A force 10 N at 0.5 m perpendicular gives τ = 5 N m.

**Common errors.** Using r instead of perpendicular distance; mixing up cross and dot products.

### 5.3 Moment of inertia and rolling

**Definition.** **Moment of inertia** I = Σ m r².

**Key facts**
1. Parallel axes: I = I_cm + Md². Perpendicular axes (planar bodies): I_z = I_x + I_y.
2. Ring about axis: MR²; disc: ½MR²; solid sphere: (2/5)MR²; hollow sphere: (2/3)MR²; rod about centre: ML²/12; rod about end: ML²/3.
3. Radius of gyration k: I = Mk².
4. Rolling without slipping: v = Rω; K_total = ½mv²(1 + k²/R²).

**Worked example.** Disc, M = 2 kg, R = 0.5 m: I = ½×2×0.25 = 0.25 kg m².

**Common errors.** Applying the perpendicular axis theorem to 3D bodies.

> **🧠 Mnemonic — Moment of inertia of standard bodies (axis through centre)**
> **"Ring Runs Fully, Disc Half, Sphere 2 by 5"**
> Ring — MR²
> Disc — ½MR²
> Solid sphere — 2/5 MR²
> Hollow sphere — 2/3 MR²
> *Why it sticks:* the more mass at the rim, the larger the number.

---

## Unit 6 — Gravitation (7 marks)

### 6.1 Newton's law of gravitation and G

**Definition.** Every particle attracts every other with force F = G m1 m2 / r².

**Key facts**
1. G = 6.67 × 10^-11 N m² kg^-2; dimensions [M^-1 L^3 T^-2].
2. Kepler's laws: orbits are ellipses with Sun at a focus; equal areas in equal times; T² ∝ a³.
3. Second law reflects conservation of angular momentum.

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67 × 10^-11 N.

**Common errors.** Confusing G with g.

> **🧠 Mnemonic — Kepler's laws**
> **"Orbit, Area, Period"**
> O — Orbit: ellipse with Sun at a focus
> A — Area: equal areas in equal time
> P — Period: T² ∝ a³
> *Why it sticks:* "OAP" gives the three laws in order.

### 6.2 Acceleration due to gravity

**Definition.** g = GM/R² at the surface (9.8 m/s²).

**Key facts**
1. Height h: g_h = g (1 − 2h/R) for h ≪ R. Depth d: g_d = g (1 − d/R). g = 0 at the centre.
2. Latitude λ: g' = g − Rω² cos²λ; zero effect at poles, maximum at equator.
3. Weight is the same as mg; apparent weight zero in free fall.

**Worked example.** At depth R/2, g' = g/2.

**Common errors.** Using 1 − 2h/R for large h; use g R²/(R+h)².

### 6.3 Gravitational potential energy, escape and orbital velocity, satellites

**Definition.** U = −GMm/r. **Escape velocity** is the minimum speed to leave the gravitational field.

**Key facts**
1. v_e = √(2gR) = √(2GM/R) = 11.2 km/s for Earth; v_o = √(gR) ≈ 7.9 km/s; v_e = √2 v_o.
2. Satellite near Earth: T = 2π√(R/g) ≈ 84 min; total energy E = −GMm/2r.
3. Geostationary satellite: period 24 h, height ≈ 36,000 km, equatorial orbit, west to east.
4. Binding energy = +GMm/2r.

**Worked example.** v_e on a planet with the same density but radius half that of Earth: v_e ∝ R, so 5.6 km/s.

**Common errors.** Saying escape velocity depends on the mass of the escaping body.

> **🧠 Mnemonic — Escape and orbital velocity**
> **"Root-two Escapes"**
> v_o = √(gR) ≈ 7.9 km/s
> v_e = √2 × v_o ≈ 11.2 km/s
> *Why it sticks:* escaping needs root-two times the effort of orbiting.

---

## Unit 7 — Properties of Bulk Matter (10 marks)

### 7.1 Mechanical properties of solids

**Definition.** **Stress** = restoring force / area; **strain** = change/original dimension. **Hooke's law:** stress ∝ strain within elastic limit.

**Key facts**
1. Young's modulus Y = (F/A)/(ΔL/L); bulk modulus B = −pV/ΔV; shear (rigidity) modulus η = (F/A)/θ.
2. Compressibility = 1/B. Poisson's ratio σ = lateral strain / longitudinal strain (−1 to 0.5).
3. Elastic PE per volume = ½ × stress × strain. Work in stretching wire = ½ F ΔL.
4. Steel is more elastic than rubber (higher Y).
5. Stress–strain curve: proportional limit, elastic limit, yield point, ultimate strength, fracture.

**Worked example.** Wire L = 2 m, A = 10^-6 m², F = 100 N, Y = 2×10^11: ΔL = FL/AY = 200/(2×10^5) = 10^-3 m.

**Common errors.** Saying that a more stretchable material is more elastic.

### 7.2 Mechanical properties of fluids

**Definition.** Pressure P = F/A. **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished.

**Key facts**
1. P = P0 + ρgh; 1 atm = 1.013 × 10^5 Pa.
2. Archimedes: buoyant force = weight of fluid displaced.
3. Equation of continuity: A1v1 = A2v2. Bernoulli: P + ½ρv² + ρgh = constant (non-viscous, incompressible, steady flow).
4. Viscosity: F = −ηA dv/dx. Stokes: F = 6πηrv. Terminal velocity v_t = 2r²(ρ−σ)g/9η.
5. Surface tension S = F/l = energy/area; excess pressure: bubble in liquid 2S/R, soap bubble 4S/R.
6. Capillary rise h = 2S cosθ / rρg. Reynolds number Re < 1000 laminar, > 2000 turbulent.

**Worked example.** Water rise in a capillary r = 0.5 mm, S = 0.073 N/m, θ = 0: h = 2×0.073/(0.5×10^-3×1000×9.8) ≈ 2.98 cm.

**Common errors.** Using 2S/R for a soap bubble (two surfaces: 4S/R).

> **🧠 Mnemonic — Three elastic moduli**
> **"Young Bends Straight"**
> Y — Young: longitudinal stress/strain
> B — Bulk: volume change
> S — Shear: shape change
> *Why it sticks:* length, volume, shape = the three kinds of deformation.

### 7.3 Thermal properties of matter

**Definition.** **Heat** is energy transferred due to temperature difference; **specific heat** s = Q/mΔT.

**Key facts**
1. Scales: C/5 = (F − 32)/9 = (K − 273)/5.
2. Linear expansion: ΔL = αLΔT; α : β : γ = 1 : 2 : 3.
3. Calorimetry: heat lost = heat gained. Latent heat of ice 3.36 × 10^5 J/kg; steam 22.6 × 10^5 J/kg.
4. Conduction: Q/t = KA(T1−T2)/L. Newton's law of cooling: dT/dt ∝ (T − T_s). Stefan: E = σT⁴; Wien: λ_m T = b = 2.9 × 10^-3 m K.
5. Water has anomalous expansion, maximum density at 4 °C.
6. Cp − Cv = R for ideal gas.

**Worked example.** 100 g ice at 0 °C to water at 0 °C: Q = 0.1×3.36×10^5 = 33,600 J.

**Common errors.** Using Celsius in Stefan's law; always use kelvin.

> **🧠 Mnemonic — Modes of heat transfer**
> **"CCR"**
> C — Conduction (solids, contact)
> C — Convection (fluids, bulk movement)
> R — Radiation (no medium)
> *Why it sticks:* three letters, three modes.

---

## Unit 8 — Thermodynamics (9 marks)

### 8.1 Thermal equilibrium and zeroth law

**Definition.** **Zeroth law:** if A and B are each in thermal equilibrium with C, they are in thermal equilibrium with each other.

**Key facts**
1. It defines temperature.
2. State variables (P, V, T, U) depend only on the state; heat and work are path functions.

**Worked example.** Two bodies in contact stop exchanging heat when temperatures are equal.

**Common errors.** Confusing the zeroth law with the first.

### 8.2 First law, work and processes

**Definition.** **First law:** ΔQ = ΔU + ΔW (energy conservation).

**Key facts**
1. Isothermal: ΔU = 0, W = nRT ln(V2/V1). Adiabatic: Q = 0, PV^γ = constant. Isobaric: W = PΔV. Isochoric: W = 0.
2. Adiabatic work W = (P1V1 − P2V2)/(γ−1). γ = Cp/Cv; monatomic 5/3, diatomic 7/5.
3. U of ideal gas depends only on T: ΔU = nCvΔT.

**Worked example.** 500 J heat, 200 J work done by gas: ΔU = 300 J.

**Common errors.** Sign convention: W positive when done by the gas.

### 8.3 Second law, heat engines, Carnot

**Definition.** **Kelvin–Planck:** no cyclic engine converts heat entirely into work. **Clausius:** heat cannot flow from cold to hot by itself.

**Key facts**
1. Efficiency η = W/Q1 = 1 − Q2/Q1. Carnot: η = 1 − T2/T1 (kelvin).
2. Refrigerator coefficient of performance = Q2/W = T2/(T1 − T2).
3. Reversible processes are quasi-static and without dissipation; Carnot is the most efficient between two temperatures.

**Worked example.** Source 500 K, sink 300 K: η = 1 − 0.6 = 40%.

**Common errors.** Using Celsius temperatures; claiming 100% efficiency.

> **🧠 Mnemonic — Four thermodynamic processes (what stays constant)**
> **"I-C-I-A"**
> I — Isothermal: T constant
> C — iso-Choric: V constant
> I — Isobaric: P constant
> A — Adiabatic: Q constant (zero)
> *Why it sticks:* the constant quantity is the variable named in the process.

---

## Unit 9 — Behaviour of Ideal Gases and Kinetic Theory (6 marks)

### 9.1 Gas laws and ideal gas equation

**Definition.** An **ideal gas** obeys PV = nRT at all P and T.

**Key facts**
1. Boyle: PV = constant (T fixed). Charles: V/T = constant (P fixed). Gay-Lussac: P/T = constant (V fixed).
2. R = 8.314 J mol^-1 K^-1; k_B = 1.38 × 10^-23 J/K; N_A = 6.022 × 10^23.
3. Real gas deviations: van der Waals (P + a/V²)(V − b) = RT.

**Worked example.** 1 mole at 273 K and 1 atm: V = 22.4 L.

**Common errors.** Using °C in gas laws.

### 9.2 Kinetic theory of gases

**Definition.** Pressure arises from molecular collisions with walls: P = ⅓ ρ v²_rms.

**Key facts**
1. Mean KE per molecule = (3/2) k_B T; depends only on temperature.
2. v_rms = √(3RT/M); v_avg = √(8RT/πM); v_mp = √(2RT/M); v_rms > v_avg > v_mp.
3. Degrees of freedom f: monatomic 3, diatomic 5 (rigid); energy per mole = (f/2) RT; γ = 1 + 2/f.
4. Law of equipartition: ½ k_B T per degree of freedom.
5. Mean free path λ = 1/(√2 π d² n).

**Worked example.** Ratio of v_rms of H2 to O2 at same T = √(32/2) = 4.

**Common errors.** Stating that average KE depends on the gas type.

> **🧠 Mnemonic — Order of molecular speeds**
> **"Most Average Rooms"**
> Most probable < Average < Root-mean-square
> v_mp : v_avg : v_rms = 1.414 : 1.60 : 1.73
> *Why it sticks:* initials M, A, R rise in alphabetical order, as the speeds rise.

---

## Unit 10 — Oscillations and Waves (10 marks)

### 10.1 Periodic and simple harmonic motion

**Definition.** **SHM:** acceleration proportional to displacement and directed toward the mean position: a = −ω²x.

**Key facts**
1. x = A sin(ωt + φ); v = ω√(A² − x²); a_max = ω²A; v_max = Aω.
2. Time period T = 2π/ω.
3. Total energy E = ½mω²A²; K = ½mω²(A² − x²); U = ½mω²x². Average K = average U = E/2.
4. Spring: T = 2π√(m/k). Series k_eq = k1k2/(k1+k2); parallel k1 + k2.
5. Simple pendulum: T = 2π√(l/g); seconds pendulum T = 2 s, l ≈ 1 m.

**Worked example.** m = 0.5 kg, k = 200 N/m: T = 2π√(0.0025) = 0.314 s.

**Common errors.** Applying T = 2π√(l/g) for large amplitudes; confusing angular frequency with frequency.

### 10.2 Damped, forced oscillations and resonance

**Definition.** **Resonance** occurs when driving frequency equals natural frequency, giving maximum amplitude.

**Key facts**
1. Damping reduces amplitude exponentially.
2. Free, damped, forced types.

**Worked example.** Soldiers break step on a bridge to avoid resonance.

**Common errors.** Saying damping changes the natural frequency a lot; it only slightly decreases it.

### 10.3 Wave motion, types and speed

**Definition.** A **wave** transfers energy without transferring matter. Transverse: particles move perpendicular to propagation; longitudinal: parallel.

**Key facts**
1. v = fλ; y = A sin(kx − ωt), k = 2π/λ.
2. String: v = √(T/μ). Sound in a gas: v = √(γP/ρ) (Laplace; Newton's isothermal value was wrong). Speed in air ≈ 332 m/s at 0 °C, rises ~0.61 m/s per °C.
3. Solid: v = √(Y/ρ).

**Worked example.** f = 500 Hz, λ = 0.68 m: v = 340 m/s.

**Common errors.** Using Newton's formula v = √(P/ρ).

### 10.4 Superposition, beats and standing waves

**Definition.** **Beats** are periodic variation of intensity from two close frequencies; beat frequency = |f1 − f2|.

**Key facts**
1. Standing waves: nodes (zero amplitude) and antinodes; node spacing λ/2.
2. String fixed at both ends: f_n = n v/2L (all harmonics).
3. Closed pipe: f = (2n−1) v/4L (odd harmonics only). Open pipe: f = n v/2L.
4. Doppler effect: f' = f (v ± v_o)/(v ∓ v_s); approach raises pitch.

**Worked example.** Open organ pipe 0.5 m, v = 340: f1 = 340 Hz.

**Common errors.** Using closed-pipe formula for open pipe; wrong signs in Doppler.

> **🧠 Mnemonic — Closed vs open pipe harmonics**
> **"Closed = Odd, Open = Every"**
> Closed pipe — odd harmonics (1, 3, 5...)
> Open pipe — every harmonic (1, 2, 3...)
> *Why it sticks:* a Closed end allows only Odd modes, both starting with O/C vowels-consonants.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Four fundamental forces, strongest to weakest | "Some Elephants Walk Gracefully" | S — Strong nuclear; E — Electromagnetic; W — Weak nuclear; G — Gravitational |
| 2 | Seven SI base quantities | "Lazy Monkeys Think Clever, Try Many Challenges" | L — Length; M — Mass; T — Time; C — Current; T — Temperature; M — Mole (amount of substance); C — Candela (luminous intensity) |
| 3 | Rules for significant figures | "NZ-BZ-LZ-TZ" | NZ — Non-zero digits: always significant; BZ — Between-zeros (zeros sandwiched) : significant; LZ — Leading zeros: never significant; TZ — Trailing zeros: significant only if a decimal point is present |
| 4 | Three equations of motion | "VUAT, SUAT-half, V-square" | v = u + at (no s); s = ut + ½at² (no v); v² = u² + 2as (no t) |
| 5 | Newton's laws in one line each | "I-F-A" | I — Inertia (First law); F — F = ma (Second law); A — Action-reaction (Third law) |
| 6 | Elastic vs inelastic | "Momentum Always, Energy Elastic-only" | Momentum — conserved in all collisions (no external force); Energy (kinetic) — conserved only in elastic collisions |
| 7 | Moment of inertia of standard bodies (axis through centre) | "Ring Runs Fully, Disc Half, Sphere 2 by 5" | Ring — MR²; Disc — ½MR²; Solid sphere — 2/5 MR²; Hollow sphere — 2/3 MR² |
| 8 | Kepler's laws | "Orbit, Area, Period" | O — Orbit: ellipse with Sun at a focus; A — Area: equal areas in equal time; P — Period: T² ∝ a³ |
| 9 | Escape and orbital velocity | "Root-two Escapes" | v_o = √(gR) ≈ 7.9 km/s; v_e = √2 × v_o ≈ 11.2 km/s |
| 10 | Three elastic moduli | "Young Bends Straight" | Y — Young: longitudinal stress/strain; B — Bulk: volume change; S — Shear: shape change |
| 11 | Modes of heat transfer | "CCR" | C — Conduction (solids, contact); C — Convection (fluids, bulk movement); R — Radiation (no medium) |
| 12 | Four thermodynamic processes (what stays constant) | "I-C-I-A" | I — Isothermal: T constant; C — iso-Choric: V constant; I — Isobaric: P constant; A — Adiabatic: Q constant (zero) |
| 13 | Order of molecular speeds | "Most Average Rooms" | Most probable < Average < Root-mean-square; v_mp : v_avg : v_rms = 1.414 : 1.60 : 1.73 |
| 14 | Closed vs open pipe harmonics | "Closed = Odd, Open = Every" | Closed pipe — odd harmonics (1, 3, 5...); Open pipe — every harmonic (1, 2, 3...) |

---

## Sources
- NCERT Physics Part I and Part II, Class 11 (NCERT).
- UPMSP Class 11 Physics unit-wise weightage, session 2025-26 (via Careers360) as recorded in `../UP_Class-11_Science-PCM.md`.
