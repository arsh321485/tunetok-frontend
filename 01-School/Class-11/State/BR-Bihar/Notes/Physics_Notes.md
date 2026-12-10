---
notes_for: school|BR|Class-11|Science-PCM
also_used_by: school|BR|Class-11|Science-PCB
board: BSEB (Bihar School Examination Board)
level: Class 11 (Intermediate 1st Year, Senior Secondary)
subject: Physics
textbook: NCERT Physics Part I & II, Class XI (as adopted by BSEB)
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-10
---

# Bihar (BSEB) Class 11 — Physics: Complete Study Notes
*Based on `../BR_Class-11_Science-PCM.md` §3.1 and `../BR_Class-11_Science-PCB.md` §3.2 · Textbook: NCERT Physics Part I & II, Class XI · Theory 70 + Practical 30*

## How to use these notes
Each syllabus unit is a `##` section; each listed sub-topic is a `###`. Blocks: Definition, Key facts, Rules, Worked example, Common errors, then a 🧠 mnemonic where a list or sequence exists. All mnemonics are collected at the end. The PCM and PCB tables are near-identical; this file covers the union (extra PCB items: impulse, conservative forces, gravitational field and potential, fluid statics/Pascal, thermal expansion, refrigerators, specific heats; extra PCM items: Hooke's law, reversibility, equation of state, mean free path).

> ⚠️ Unverified — BSEB's unit-wise marks split (out of 70) is in the official PDF at ahsec.assam.gov.in and is not reproduced here.

---

## Unit 1 — Physical World & Measurement

### 1.1 Units and measurement
**Definition.** **Measurement** compares a physical quantity with a standard of the same kind; the standard is the **unit**. Result = number × unit.
**Key facts**
1. Fundamental (base) quantities are independent; derived quantities are combinations of them.
2. Accuracy = closeness to true value; precision = closeness of repeated readings.
3. Absolute error = |measured − true|; relative error = Δa/a; percentage error = (Δa/a)×100.
**Rules.** Errors add in sum/difference (Δz = Δa + Δb); relative errors add in product/quotient; for a^n the relative error is n(Δa/a).
**Worked example.** Length 5.0 ± 0.1 cm, breadth 2.0 ± 0.1 cm. Area = 10 cm²; relative error = 0.1/5 + 0.1/2 = 0.07 → area = 10 ± 0.7 cm².
**Common errors.** Subtracting errors in a difference (they always add); confusing accuracy with precision.

### 1.2 SI units
**Definition.** The **SI** (Système International) is the internationally agreed metric system with seven base units.
**Key facts**
1. Base units: metre (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount), candela (luminous intensity).
2. Supplementary (angle) units: radian (plane angle), steradian (solid angle).
3. Derived: newton (kg m s⁻²), joule (N m), watt (J s⁻¹), pascal (N m⁻²), hertz (s⁻¹).
**Worked example.** Unit of pressure = force/area = kg m s⁻² / m² = kg m⁻¹ s⁻² = pascal.
**Common errors.** Calling kilogram "gram" as the base unit; writing Kelvin with a degree sign.

> **🧠 Mnemonic — the 7 SI base quantities**
> **"Lazy Mice Teach Elephants To Make Lamps"**
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> E — Electric current (ampere)
> T — Temperature (kelvin)
> M — Mole (amount of substance)
> L — Luminous intensity (candela)
> *Why it sticks:* a silly classroom of mice teaching elephants to make lamps.

### 1.3 Significant figures
**Definition.** **Significant figures** are the reliably known digits in a measurement plus the first uncertain digit.
**Rules**
1. All non-zero digits are significant. 2. Zeros between non-zeros are significant. 3. Leading zeros are not (0.0045 has 2). 4. Trailing zeros after a decimal point are significant (2.300 has 4). 5. Trailing zeros in a whole number without a decimal point are ambiguous; use scientific notation.
6. Addition/subtraction: result has as many decimal places as the least precise term. Multiplication/division: as many sig. figs. as the least precise factor.
7. Rounding: drop if next digit < 5; raise if > 5; if exactly 5 make the preceding digit even.
**Worked example.** 12.11 + 0.3 = 12.41 → 12.4 (one decimal place). 2.5 × 1.25 = 3.125 → 3.1 (two s.f.).
**Common errors.** Counting leading zeros; keeping extra digits from a calculator.

### 1.4 Dimensional analysis and applications
**Definition.** The **dimensions** of a quantity are the powers to which base quantities [M, L, T, …] are raised in its expression.
**Key facts.** Force [MLT⁻²]; energy [ML²T⁻²]; pressure [ML⁻¹T⁻²]; G [M⁻¹L³T⁻²]; angular momentum [ML²T⁻¹]. Angle, strain, refractive index are dimensionless.
**Rules.** Principle of homogeneity: every term in a valid equation has the same dimensions. Uses: (i) check correctness, (ii) convert units, (iii) derive relations. Limits: cannot find dimensionless constants; fails for trigonometric/exponential dependence and for more than three-way dependence.
**Worked example.** Time period T of a pendulum depends on l, m, g. T = k lᵃ mᵇ gᶜ → [T] = [L]ᵃ[M]ᵇ[LT⁻²]ᶜ → b = 0, a + c = 0, −2c = 1 → c = −½, a = ½ → T = k√(l/g).
**Common errors.** Believing a dimensionally correct equation is necessarily physically correct; treating "+" terms with different dimensions as valid.

---

## Unit 2 — Kinematics

### 2.1 Motion in a straight line — velocity and acceleration
**Definition.** **Velocity** v = dx/dt (rate of change of displacement); **acceleration** a = dv/dt.
**Key facts.** Displacement is a vector, distance a scalar. Average speed = total distance/total time; average velocity = displacement/time. Instantaneous velocity is the limit of Δx/Δt as Δt → 0.
**Worked example.** A car goes 60 km east in 1 h then 40 km west in 1 h. Distance 100 km, displacement 20 km, average speed 50 km/h, average velocity 10 km/h.
**Common errors.** Equating speed with velocity; thinking negative acceleration always means slowing down.

### 2.2 Kinematic equations (uniform acceleration)
**Rules.** With initial velocity u, acceleration a, time t:
v = u + at; s = ut + ½at²; v² = u² + 2as; s(nth second) = u + a(2n−1)/2.
Valid only for constant acceleration along a line.
**Worked example.** A car starts at rest, a = 2 m/s². After 5 s: v = 10 m/s, s = ½·2·25 = 25 m.
**Common errors.** Using the equations for variable acceleration; wrong sign for a body thrown upward (take g = −9.8 m/s² consistently).

> **🧠 Mnemonic — the three equations of motion**
> **"VUAT, SUAT-half, VUAS"**
> v = u + at (no s)
> s = ut + ½at² (no v)
> v² = u² + 2as (no t)
> *Why it sticks:* each equation omits one variable; pick the one that omits the unknown you do not need.

### 2.3 Graphs of motion
**Key facts**
1. x–t graph: slope = velocity. Straight line = uniform velocity; curve = acceleration.
2. v–t graph: slope = acceleration; area under graph = displacement.
3. a–t graph: area under = change in velocity.
4. A horizontal x–t line = rest; a horizontal v–t line = constant velocity.
**Worked example.** v–t is a triangle rising 0 → 10 m/s in 4 s: a = 2.5 m/s²; displacement = ½·4·10 = 20 m.
**Common errors.** Reading the v–t graph's height as displacement; ignoring area below the axis (negative displacement).

### 2.4 Vectors
**Definition.** A **vector** has magnitude and direction and obeys the triangle/parallelogram law.
**Rules**
1. Resultant magnitude R = √(A² + B² + 2AB cosθ); direction tanα = B sinθ/(A + B cosθ).
2. Resolution: Ax = A cosθ, Ay = A sinθ.
3. Dot product A·B = AB cosθ (scalar); cross product |A×B| = AB sinθ (vector, right-hand rule).
4. Unit vectors î, ĵ, k̂: î·î = 1, î×ĵ = k̂.
**Worked example.** 3 N and 4 N at 90°: R = √(9+16) = 5 N.
**Common errors.** Adding magnitudes directly; treating A×B = B×A (it equals −B×A).

### 2.5 Motion in a plane
**Key facts.** Position r = xî + yĵ; v = dr/dt; a = dv/dt. Components along perpendicular axes are independent. Relative velocity v_AB = v_A − v_B.
**Worked example.** A boat at 4 m/s across a river flowing 3 m/s: resultant speed 5 m/s at tan⁻¹(3/4) = 37° to the aim.
**Common errors.** Mixing x and y components in one equation.

### 2.6 Projectile motion
**Definition.** A **projectile** moves under gravity alone after launch at speed u and angle θ.
**Rules.** Time of flight T = 2u sinθ/g; maximum height H = u² sin²θ/2g; range R = u² sin2θ/g (max at 45°, R_max = u²/g); trajectory is a parabola: y = x tanθ − gx²/(2u²cos²θ). Complementary angles give equal range.
**Worked example.** u = 20 m/s, θ = 30°, g = 10: T = 2·20·0.5/10 = 2 s; H = 400·0.25/20 = 5 m; R = 400·0.866/10 = 34.6 m.
**Common errors.** Applying g to the horizontal component; assuming range is maximum at 90°.

### 2.7 Uniform circular motion
**Definition.** Motion in a circle at constant speed; velocity changes direction, so there is **centripetal acceleration** a = v²/r = ω²r directed to the centre.
**Key facts.** v = ωr; ω = 2π/T = 2πf; centripetal force F = mv²/r = mω²r.
**Worked example.** r = 0.5 m, T = 2 s: ω = π rad/s; a = ω²r = π²·0.5 ≈ 4.9 m/s².
**Common errors.** Calling centripetal force a separate force (it is the net inward force); saying acceleration is zero because speed is constant.

---

## Unit 3 — Laws of Motion

### 3.1 Newton's laws
**Definition.** **I:** a body stays at rest or in uniform motion unless acted on by a net external force (inertia). **II:** F = dp/dt = ma. **III:** to every action there is an equal and opposite reaction, acting on different bodies.
**Key facts.** 1 N = force giving 1 kg an acceleration of 1 m/s². Mass measures inertia. Apparent weight in a lift: m(g ± a).
**Worked example.** Lift accelerating up at 2 m/s², m = 60 kg, g = 10: N = 60(12) = 720 N.
**Common errors.** Treating action–reaction as acting on the same body; thinking motion needs a net force.

### 3.2 Momentum and impulse
**Definition.** **Momentum** p = mv. **Impulse** J = F·Δt = Δp.
**Rules.** In an isolated system total momentum is conserved (Σm₁v₁ = Σm₂v₂). Recoil: v_gun = −(m/M)·v_bullet.
**Worked example.** 0.5 kg ball arrives at 10 m/s and rebounds at 10 m/s: Δp = 0.5(10 − (−10)) = 10 N s; contact 0.01 s → F = 1000 N.
**Common errors.** Forgetting sign in a rebound; applying conservation when external force acts.

### 3.3 Friction
**Definition.** **Friction** opposes relative motion (or its tendency) between surfaces in contact.
**Key facts.** Static fs ≤ μs N; limiting friction = μs N; kinetic fk = μk N, with μk < μs. Independent of apparent contact area. Angle of friction λ: tanλ = μs. Angle of repose θ: tanθ = μs. Rolling friction < sliding friction.
**Worked example.** 10 kg block, μs = 0.4, g = 10: limiting friction = 0.4·100 = 40 N.
**Common errors.** Using μ·N for static friction when the body is not at the verge of motion; making N = mg on an incline (N = mg cosθ).

### 3.4 Dynamics of circular motion
**Key facts.** Car on flat road: μs ≥ v²/(rg). Banked road (no friction): tanθ = v²/(rg); with friction v_max² = rg(μ + tanθ)/(1 − μ tanθ). Vertical circle: minimum speed at the top √(gr), at the bottom √(5gr).
**Worked example.** r = 50 m, v = 10 m/s, g = 10: tanθ = 100/500 → θ ≈ 11.3°.
**Common errors.** Drawing a "centrifugal force" in an inertial frame; forgetting tension at the top still has weight acting toward the centre.

---

## Unit 4 — Work, Energy & Power

### 4.1 Work and the work–energy theorem
**Definition.** **Work** W = F·s cosθ (scalar, joule). **Work–energy theorem:** net work = change in kinetic energy.
**Rules.** W_net = ½mv² − ½mu². Work by a variable force = ∫F dx = area under F–x graph. Spring: W = ½kx².
**Worked example.** 2 kg at 3 m/s accelerates to 5 m/s: W = ½·2(25 − 9) = 16 J.
**Common errors.** Counting work when force ⊥ displacement (zero); sign error when the force opposes motion.

### 4.2 Kinetic and potential energy; conservative forces
**Definition.** **KE** = ½mv² = p²/2m. **Gravitational PE** = mgh (near surface). **Spring PE** = ½kx². A force is **conservative** if its work depends only on end points (zero over a closed path), e.g. gravity, spring; friction is non-conservative.
**Key facts.** F = −dU/dx.
**Worked example.** 1 kg dropped from 20 m, g = 10: KE just before ground = 200 J.
**Common errors.** Choosing h from the wrong reference; calling friction conservative.

### 4.3 Conservation of energy
**Definition.** In a system with only conservative forces, KE + PE = constant.
**Worked example.** Pendulum bob raised h = 0.2 m: v at bottom = √(2gh) = 2 m/s.
**Common errors.** Ignoring energy dissipated by friction/air.

### 4.4 Collisions
**Definition.** **Elastic**: momentum and KE conserved. **Inelastic**: momentum conserved, KE not. **Perfectly inelastic**: bodies stick together.
**Rules.** Coefficient of restitution e = (v₂−v₁)/(u₁−u₂): e = 1 elastic, e = 0 perfectly inelastic. 1-D elastic: v₁ = ((m₁−m₂)u₁ + 2m₂u₂)/(m₁+m₂). Equal masses exchange velocities.
**Worked example.** 2 kg at 3 m/s hits stationary 1 kg and sticks: v = 6/3 = 2 m/s; KE lost = 9 − 6 = 3 J.
**Common errors.** Conserving KE in an inelastic collision.

### 4.5 Power
**Definition.** **Power** P = W/t = F·v (watt). 1 hp = 746 W; 1 kWh = 3.6×10⁶ J.
**Worked example.** Lifting 100 kg through 10 m in 20 s (g = 10): P = 10000/20 = 500 W.
**Common errors.** Confusing kWh (energy) with kW (power).

> **🧠 Mnemonic — conservative forces**
> **"GES" — Gravity, Electrostatic, Spring**
> G — gravitational force
> E — electrostatic force
> S — spring (elastic) force
> Non-conservative (dissipative): friction, air drag, viscous force.
> *Why it sticks:* "GES" sounds like "guess" — you can guess these are the energy-saving forces.

---

## Unit 5 — Motion of System of Particles & Rigid Body

### 5.1 Centre of mass
**Definition.** The **centre of mass** is the point where the whole mass of a system may be considered concentrated for translational motion: R = Σmᵢrᵢ/Σmᵢ.
**Key facts.** Two particles: x_cm = (m₁x₁ + m₂x₂)/(m₁+m₂). With no external force, v_cm is constant. For uniform bodies it is at the geometric centre.
**Worked example.** 1 kg at x = 0 and 3 kg at x = 4 m: x_cm = 12/4 = 3 m.
**Common errors.** Assuming the CM must lie inside the body (a ring's CM is empty).

### 5.2 Torque
**Definition.** **Torque** τ = r × F; magnitude rF sinθ (N m). Equilibrium: ΣF = 0 and Στ = 0.
**Rules.** τ = Iα. Couple: two equal opposite parallel forces, τ = F·d.
**Worked example.** 20 N perpendicular at 0.3 m: τ = 6 N m.
**Common errors.** Using the full distance rather than the perpendicular lever arm.

### 5.3 Angular momentum
**Definition.** **Angular momentum** L = r × p = Iω.
**Rules.** τ = dL/dt; if τ_ext = 0, L is conserved (Kepler's second law, spinning skater).
**Worked example.** Skater I₁ = 4, ω₁ = 2 → pulls arms in, I₂ = 2: ω₂ = 4 rad/s.
**Common errors.** Forgetting KE changes when L is conserved.

### 5.4 Moment of inertia
**Definition.** **Moment of inertia** I = Σmr², the rotational analogue of mass.
**Rules.** Parallel axis: I = I_cm + Md². Perpendicular axis (planar bodies): I_z = I_x + I_y. Radius of gyration k: I = Mk².
Standard values: ring (axis through centre ⊥ plane) MR²; disc ½MR²; solid sphere (diameter) ²⁄₅MR²; hollow sphere ²⁄₃MR²; rod (centre) ML²/12, (end) ML²/3.
**Worked example.** Disc M = 2 kg, R = 0.5 m about an edge parallel to the axis: ½MR² + MR² = 1.5·2·0.25 = 0.75 kg m².
**Common errors.** Applying the parallel-axis theorem to a non-centroidal axis; the perpendicular-axis theorem for 3-D bodies.

> **🧠 Mnemonic — moments of inertia**
> **"Ring is Rude (1), Disc is Half, Sphere is Two-Fifths"**
> Ring MR², Disc ½MR², Solid sphere ²⁄₅MR²
> *Why it sticks:* the more mass at the rim, the larger the number.

### 5.5 Rolling motion
**Definition.** **Rolling** without slipping combines translation and rotation: v_cm = ωR.
**Rules.** KE = ½mv²(1 + k²/R²). On an incline a = g sinθ/(1 + k²/R²); order of speed down incline: solid sphere > disc > ring.
**Worked example.** Disc: k²/R² = ½ → a = (2/3)g sinθ.
**Common errors.** Ignoring rotational KE; thinking friction does work in pure rolling.

---

## Unit 6 — Gravitation

### 6.1 Kepler's laws
**Definition.** **I (orbits):** planets move in ellipses with the Sun at one focus. **II (areas):** the radius vector sweeps equal areas in equal times (angular momentum conservation). **III (periods):** T² ∝ a³.
**Worked example.** Planet with a = 4 AU: T² = 64 → T = 8 years.
**Common errors.** Placing the Sun at the centre of the ellipse; thinking speed is uniform.

> **🧠 Mnemonic — Kepler's three laws**
> **"Orbits, Areas, Periods" — OAP**
> O — ellipse Orbits; A — equal Areas; P — T² ∝ a³ Periods
> *Why it sticks:* the order is the order of the laws.

### 6.2 Universal law of gravitation
**Definition.** Every two masses attract with force F = Gm₁m₂/r², along the line joining them.
**Key facts.** G = 6.67×10⁻¹¹ N m² kg⁻²; [G] = M⁻¹L³T⁻²; it is a central, conservative force; superposition applies.
**Worked example.** Two 1 kg masses 1 m apart: F = 6.67×10⁻¹¹ N.
**Common errors.** Confusing G with g.

### 6.3 Acceleration due to gravity (g), its variation; field and potential
**Definition.** g = GM/R² ≈ 9.8 m/s². **Gravitational field** E = F/m = GM/r²; **gravitational potential** V = −GM/r.
**Rules.** Altitude h: g' = g(1 − 2h/R) (small h). Depth d: g' = g(1 − d/R). Latitude/rotation: g' = g − Rω²cos²λ (zero effect at poles). g is zero at the centre.
**Worked example.** h = 320 km, R = 6400 km: g' ≈ g(1 − 0.1) = 0.9 g.
**Common errors.** Using the altitude formula for depth; saying g is largest at the equator (it is smallest).

### 6.4 Gravitational potential energy
**Definition.** U = −GMm/r (zero at infinity). Near the surface the change is mgh.
**Worked example.** At r = R: U = −gRm; total energy of a bound orbit is negative.
**Common errors.** Positive sign for U.

### 6.5 Escape velocity and orbital velocity
**Rules.** Escape v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s (Earth). Orbital v_o = √(GM/r) = √(gR) ≈ 7.9 km/s near surface; v_e = √2·v_o.
**Worked example.** Moon: g = 1.63, R = 1.74×10⁶ m: v_e = √(2·1.63·1.74×10⁶) ≈ 2.4 km/s.
**Common errors.** Believing v_e depends on the mass or direction of the escaping body.

### 6.6 Satellites
**Key facts.** T = 2π√(r³/GM); T² ∝ r³. Binding energy = GMm/2r; total energy = −GMm/2r (KE = +, PE = −2×KE). **Geostationary**: T = 24 h, equatorial, west-to-east, height ≈ 36,000 km. **Polar**: passes over poles, ~800 km. Weightlessness is due to free fall.
**Worked example.** Satellite orbital radius 4× that of another: T ratio = 8.
**Common errors.** Assuming satellites have no gravity acting on them; a geostationary satellite can sit over any latitude (only the equator).

---

## Unit 7 — Properties of Bulk Matter

### 7.1 Elasticity: stress and strain
**Definition.** **Elasticity** is the property to regain shape after removal of the deforming force. **Stress** = restoring force/area (N m⁻²). **Strain** = fractional change (dimensionless): longitudinal, volumetric, shear.
**Key facts.** Stress–strain curve: proportional limit → elastic limit → yield point → plastic region → breaking point. Ductile vs brittle materials.
**Worked example.** 100 N on 1 mm² wire: stress = 10⁸ N m⁻².
**Common errors.** Mixing stress units with strain.

### 7.2 Hooke's law and elastic moduli
**Definition.** **Hooke's law:** within the elastic limit stress ∝ strain.
**Rules.** Young's modulus Y = (F/A)/(ΔL/L); bulk modulus B = −p/(ΔV/V); shear modulus η = (F/A)/θ. Compressibility = 1/B. Stored energy per volume = ½ × stress × strain. Spring: F = −kx.
**Worked example.** 2 m wire, A = 1 mm², load 100 N, Y = 2×10¹¹: ΔL = FL/(AY) = 100·2/(10⁻⁶·2×10¹¹) = 1 mm.
**Common errors.** Applying Hooke's law beyond the elastic limit.

### 7.3 Fluid statics — pressure and Pascal's law
**Definition.** **Pressure** P = F/A. **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished everywhere.
**Rules.** Pressure at depth h: P = P₀ + ρgh. Hydraulic lift: F₂ = F₁(A₂/A₁). Atmospheric pressure = 1.013×10⁵ Pa.
**Worked example.** Depth 10 m water: ρgh = 1000·10·10 = 10⁵ Pa gauge.
**Common errors.** Forgetting P₀ for absolute pressure; thinking pressure depends on container shape.

### 7.4 Bernoulli's theorem (fluid dynamics)
**Definition.** For steady, non-viscous, incompressible flow: P + ½ρv² + ρgh = constant. **Equation of continuity:** A₁v₁ = A₂v₂.
**Key facts.** Applications: venturimeter, aerofoil lift, atomiser, Torricelli v = √(2gh).
**Worked example.** Pipe narrows to half area: velocity doubles, pressure falls.
**Common errors.** Applying Bernoulli to turbulent or viscous flow.

### 7.5 Viscosity
**Definition.** **Viscosity** is internal friction between fluid layers; F = ηA(dv/dx). Unit: Pa s (poise).
**Rules.** Stokes' law F = 6πηrv. Terminal velocity v_t = 2r²(ρ − σ)g/9η. Reynolds number decides streamline vs turbulent flow (Re > ~3000 turbulent). Viscosity of liquids falls with temperature, of gases rises.
**Worked example.** Larger sphere radius doubled: v_t quadruples.
**Common errors.** Believing viscosity of gases decreases with temperature.

### 7.6 Surface tension
**Definition.** **Surface tension** S = F/l (N m⁻¹), also energy per unit area.
**Rules.** Excess pressure: bubble in liquid 2S/r; soap bubble 4S/r. Capillary rise h = 2S cosθ/(rρg). Angle of contact < 90° wets (water–glass), > 90° does not (mercury).
**Worked example.** Water S = 0.072 N/m, r = 0.5 mm, θ = 0: h = 2·0.072/(5×10⁻⁴·1000·10) ≈ 2.9 cm.
**Common errors.** Using 2S/r for a soap bubble (two surfaces: 4S/r).

### 7.7 Thermal properties — thermal expansion
**Definition.** α (linear) = ΔL/(LΔT); β = 2α (area); γ = 3α (volume).
**Key facts.** Water is anomalous: maximum density at 4 °C. Gas: γ_gas = 1/273 K⁻¹ at constant pressure.
**Worked example.** Steel rod 10 m, α = 1.2×10⁻⁵, ΔT = 50 K: ΔL = 6 mm.
**Common errors.** Using Celsius vs Kelvin incorrectly (ΔT is equal in both).

### 7.8 Calorimetry
**Definition.** **Heat** Q = mcΔT; latent heat Q = mL. Principle: heat lost = heat gained.
**Key facts.** Water: c = 4186 J kg⁻¹K⁻¹ = 1 cal g⁻¹°C⁻¹; L_f (ice) = 3.35×10⁵ J/kg, L_v (steam) = 2.26×10⁶ J/kg. Mixtures; water equivalent.
**Worked example.** 100 g ice at 0 °C melts in water: heat needed = 0.1×3.35×10⁵ = 33,500 J.
**Common errors.** Ignoring phase changes in a temperature graph; calorie vs joule.

### 7.9 Heat transfer: conduction, convection, radiation
**Rules.** Conduction: Q/t = KA(T₁−T₂)/d. **Stefan–Boltzmann:** E = σT⁴ (black body); σ = 5.67×10⁻⁸ W m⁻²K⁻⁴. Wien: λ_m T = constant. Newton's law of cooling: rate ∝ (T − T_surroundings).
**Key facts.** Convection needs a fluid medium; radiation needs no medium. Good absorbers are good emitters.
**Worked example.** Temperature doubled → radiated power ×16.
**Common errors.** Using °C in Stefan's law (use Kelvin).

> **🧠 Mnemonic — three modes of heat transfer**
> **"CCR" — "Cars Carry Radios"**
> C — Conduction (solids, contact)
> C — Convection (fluids, bulk motion)
> R — Radiation (no medium)
> *Why it sticks:* radios work with no wire, like radiation.

---

## Unit 8 — Thermodynamics

### 8.1 Zeroth law
**Definition.** If A and B are each in thermal equilibrium with C, they are in thermal equilibrium with each other. This defines **temperature**.
**Common errors.** Confusing temperature with heat.

### 8.2 First law
**Definition.** ΔQ = ΔU + W: heat supplied = increase in internal energy + work done by the system.
**Key facts.** Sign convention: Q positive if absorbed, W positive if done by the gas. U is a state function; Q and W are path functions.
**Worked example.** 500 J heat supplied, gas does 200 J: ΔU = 300 J.
**Common errors.** Sign of W for compression.

### 8.3 Second law
**Definition.** **Kelvin–Planck:** no heat engine can convert heat completely into work in a cycle. **Clausius:** heat cannot flow from cold to hot by itself without work.
**Key facts.** Defines the direction of natural processes; entropy increases.
**Common errors.** Believing efficiency can be 100%.

### 8.4 Isothermal and adiabatic processes
**Rules.** Isothermal (T constant): PV = const; W = nRT ln(V₂/V₁); ΔU = 0. Adiabatic (Q = 0): PVᵞ = const; W = (P₁V₁ − P₂V₂)/(γ − 1); γ = Cp/Cv. Isochoric: W = 0. Isobaric: W = PΔV. Adiabatic curve is steeper than isotherm.
**Worked example.** 1 mol isothermal doubling at 300 K: W = 8.31·300·0.693 ≈ 1728 J.
**Common errors.** Saying ΔQ = 0 in an isothermal process.

> **🧠 Mnemonic — thermodynamic processes**
> **"IsoThermal — T same; IsoBaric — P same; IsoChoric — V same; Adia — no heat"**
> Isothermal ΔU = 0; Isochoric W = 0; Isobaric W = PΔV; Adiabatic Q = 0.
> *Why it sticks:* "Chore" ~ Choric (volume is fixed, no work).

### 8.5 Reversibility
**Definition.** A **reversible** process can be retraced exactly with the surroundings restored; it is quasi-static with no dissipation.
**Key facts.** Real processes are irreversible (friction, free expansion, heat conduction across finite ΔT).
**Common errors.** Calling any slow process reversible.

### 8.6 Heat engines and refrigerators (qualitative)
**Definition.** A **heat engine** takes Q₁ from a hot source, does work W, rejects Q₂. Efficiency η = W/Q₁ = 1 − Q₂/Q₁. A **refrigerator** reverses the cycle; COP = Q₂/W.
**Rules.** Carnot engine: η = 1 − T₂/T₁ (Kelvin), the maximum possible.
**Worked example.** T₁ = 500 K, T₂ = 300 K: η = 40%.
**Common errors.** Using °C in the Carnot formula.

---

## Unit 9 — Kinetic Theory of Gases

### 9.1 Equation of state
**Definition.** Ideal gas: PV = nRT = NkT; R = 8.314 J mol⁻¹K⁻¹, k = 1.38×10⁻²³ J K⁻¹.
**Key facts.** Boyle (T const), Charles (P const), Gay-Lussac (V const). Avogadro N_A = 6.022×10²³.
**Worked example.** 1 mol at 273 K and 1.013×10⁵ Pa: V = 22.4 L.
**Common errors.** Using °C in the gas law.

### 9.2 Kinetic interpretation of temperature
**Rules.** P = ⅓ρv²_rms; average translational KE per molecule = (3/2)kT; v_rms = √(3RT/M). Temperature measures average KE. Ordering: v_most-probable < v_average < v_rms.
**Worked example.** v_rms of O₂ (M = 0.032) at 300 K ≈ 484 m/s.
**Common errors.** Using molar mass in grams.

### 9.3 Degrees of freedom and specific heats
**Rules.** Law of equipartition: each degree of freedom has ½kT per molecule. Monatomic f = 3 (Cv = 3R/2); diatomic f = 5 (Cv = 5R/2); Cp − Cv = R; γ = 1 + 2/f (monatomic 5/3, diatomic 7/5).
**Worked example.** Diatomic: Cp = 7R/2, γ = 1.4.
**Common errors.** Including vibration at ordinary temperatures.

### 9.4 Mean free path
**Definition.** The average distance between successive collisions: λ = 1/(√2 π d² n), d = molecular diameter, n = number density.
**Key facts.** λ ∝ 1/n; at fixed temperature λ ∝ 1/P, so it grows as pressure falls (λ ≈ 7×10⁻⁸ m for air at STP).
**Common errors.** Taking λ as the intermolecular spacing.

> **🧠 Mnemonic — degrees of freedom**
> **"Mono 3, Di 5, Tri(non-linear) 6"**
> Mono → 3; Di → 5; Non-linear poly → 6.
> *Why it sticks:* 3-5-6 counts upward with atoms.

---

## Unit 10 — Oscillations & Waves

### 10.1 Simple harmonic motion — equations
**Definition.** **SHM** is periodic motion with restoring acceleration a = −ω²x.
**Rules.** x = A sin(ωt + φ); v = ω√(A² − x²); a_max = ω²A; T = 2π/ω.
**Worked example.** A = 0.1 m, ω = 10 rad/s: v_max = 1 m/s, a_max = 10 m/s².
**Common errors.** Treating a general periodic motion as SHM.

### 10.2 Energy in SHM
**Rules.** KE = ½mω²(A² − x²); PE = ½mω²x²; E = ½mω²A² (constant). KE and PE oscillate at twice the frequency.
**Worked example.** At x = A/2: KE : PE = 3 : 1.
**Common errors.** Saying KE is maximum at the extreme.

### 10.3 Pendulum and spring-mass system
**Rules.** Simple pendulum T = 2π√(l/g) (small angles); seconds pendulum T = 2 s (l ≈ 0.994 m). Spring T = 2π√(m/k). Series spring k_eff = k₁k₂/(k₁+k₂); parallel k₁ + k₂.
**Worked example.** m = 0.5 kg, k = 200 N/m: T = 2π√(0.0025) = 0.314 s.
**Common errors.** Having T depend on mass or amplitude for a pendulum.

### 10.4 Wave motion
**Definition.** A **wave** transfers energy without transport of matter. Transverse (particles ⊥ propagation) and longitudinal.
**Rules.** v = fλ; y = A sin(kx − ωt); k = 2π/λ. String: v = √(T/μ). Sound in gas: v = √(γP/ρ); Newton–Laplace.
**Worked example.** f = 50 Hz, λ = 4 m → v = 200 m/s.
**Common errors.** Confusing particle velocity with wave velocity.

### 10.5 Superposition of waves
**Definition.** Resultant displacement is the algebraic sum of displacements. Constructive (path diff nλ), destructive (path diff (n+½)λ).
**Key facts.** Reflection: fixed end → phase change π; free end → none.
**Common errors.** Adding intensities directly instead of amplitudes.

### 10.6 Standing (stationary) waves
**Rules.** String fixed at both ends: f_n = nv/2L (all harmonics). Open pipe: f_n = nv/2L (all). Closed pipe: f = (2n−1)v/4L (odd harmonics only). Nodes zero amplitude; antinodes maximum, λ/2 apart.
**Worked example.** Closed pipe 0.5 m, v = 340: f₁ = 340/2 = 170 Hz.
**Common errors.** Odd harmonics in an open pipe.

> **🧠 Mnemonic — pipes**
> **"Open = Every harmonic, Closed = Odd only"**
> Open: n = 1, 2, 3…; Closed: 1, 3, 5…
> *Why it sticks:* closed end is a node; only odd quarter-wavelengths fit.

### 10.7 Beats
**Definition.** Periodic rise and fall of intensity when two nearly equal frequencies interfere; beat frequency = |f₁ − f₂|.
**Worked example.** 256 Hz and 260 Hz → 4 beats/s.
**Common errors.** Using sum of frequencies.

### 10.8 Doppler effect
**Rules.** f' = f·(v ± v_o)/(v ∓ v_s): observer approaching (+), source approaching (−) raise the frequency.
**Worked example.** Source approaching 20 m/s, v = 340, f = 500 Hz: f' = 500·340/320 = 531 Hz.
**Common errors.** Sign errors; applying the formula when the observer and source move perpendicular.

---

## Practical (30 marks)
Experiments (per BSEB scheme): measurement with vernier callipers and screw gauge (least count = pitch/divisions; zero error correction); simple pendulum (T²–l graph, g = 4π²l/T²); spring constant; coefficient of friction on an inclined plane; Young's modulus of a wire; surface tension by capillary rise; viscosity by Stokes' method; resonance tube (v = 4f(l₁ + 0.3d) or 2f(l₂−l₁)); calorimetry (specific heat); record and viva.
> ⚠️ Unverified — the exact list of prescribed experiments and mark allocation follows the live BSEB practical scheme.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | 7 SI base quantities | Lazy Mice Teach Elephants To Make Lamps | Length, Mass, Time, Electric current, Temperature, Mole, Luminous intensity |
| 2 | Equations of motion | VUAT / SUAT / VUAS | v = u + at; s = ut + ½at²; v² = u² + 2as |
| 3 | Conservative forces | GES | Gravity, Electrostatic, Spring |
| 4 | Moments of inertia | Ring 1, Disc ½, Sphere ⅖ | MR², ½MR², ⅖MR² |
| 5 | Kepler's laws | OAP | Orbits, Areas, Periods |
| 6 | Heat transfer modes | CCR | Conduction, Convection, Radiation |
| 7 | Thermodynamic processes | Iso- prefixes | Thermal T const, Baric P const, Choric V const, Adiabatic Q = 0 |
| 8 | Degrees of freedom | Mono 3, Di 5, Tri 6 | f = 3, 5, 6 |
| 9 | Pipe harmonics | Open Every, Closed Odd | Open all harmonics; closed odd only |

---

## Sources
- NCERT Physics Part I & II, Class XI (rationalised edition) as adopted by BSEB.
- Parent syllabus files: `../BR_Class-11_Science-PCM.md` (§3.1), `../BR_Class-11_Science-PCB.md` (§3.2).
