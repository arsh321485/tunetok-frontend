---
notes_for: school|WB|Class-11|Science-PCM
board: WBCHSE
level: Class 11 (Senior Secondary)
subject: Physics
textbook: WBCHSE Class 11 Physics (Semesters I and II); standard Class 11 physics content
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-14
---

# WBCHSE Class 11 — Physics (PCM): Complete Study Notes
*Based on the syllabus in `../WB_Class-11_Science-PCM.md` §3.1 · Semester I = Units 1-5, Semester II = Units 6-10*

## How to use these notes
Every unit and every indicative sub-topic from the syllabus appears as its own heading, in syllabus order. Each has Definition, Key facts, Rules, Worked example, Common errors and (where there is a list to remember) a mnemonic marked 🧠. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — the syllabus's sub-topic column is itself "indicative" (standard Class 11 content), not the Council's own enumeration. These notes follow that column and standard textbook content; check inclusions/exclusions against the WBCHSE PDF. Numerical values use g = 9.8 m/s² unless stated.

---

## Unit 1 — Physical World and Measurement

### 1.1 Scope and excitement of physics

**Definition.** **Physics** is the study of the basic laws of nature and their manifestation in different phenomena.

**Key facts**
1. Two broad approaches: **unification** (explaining diverse phenomena by few laws) and **reductionism** (deriving a system's properties from its constituents).
2. Four fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear.
3. Scope runs from the sub-nuclear (~10⁻¹⁵ m) to the cosmic (~10²⁶ m).

**Rules.** Conservation laws (energy, momentum, angular momentum, charge) hold in all fundamental interactions.

**Worked example.** Newton's law of gravitation explains both a falling apple and planetary orbits — an example of unification.

**Common errors.** Ordering the forces by name rather than strength. Relative strength: strong > electromagnetic > weak > gravitational.

> **🧠 Mnemonic — fundamental forces, strongest to weakest**
> **"Strong Elephants Walk Gently"**
> S — Strong nuclear
> E — Electromagnetic
> W — Weak nuclear
> G — Gravitational
> *Why it sticks:* a strong elephant that still walks gently — gravity is the gentlest.

### 1.2 Units and dimensions

**Definition.** A **unit** is a standard used to measure a physical quantity. The **dimensions** of a quantity are the powers to which the base quantities must be raised to represent it.

**Key facts**
1. SI base quantities (7): length (m), mass (kg), time (s), electric current (A), temperature (K), amount of substance (mol), luminous intensity (cd).
2. Supplementary units: radian (plane angle), steradian (solid angle).
3. Dimensions: [M], [L], [T]; e.g. velocity [LT⁻¹], force [MLT⁻²], energy [ML²T⁻²], pressure [ML⁻¹T⁻²].

**Rules.** Fundamental quantities are independent; derived quantities are combinations. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².

**Worked example.** Dimensions of work = force × distance = [MLT⁻²][L] = [ML²T⁻²].

**Common errors.** Calling the kilogram "the gram" as base unit; treating angle as having dimension (it is dimensionless).

> **🧠 Mnemonic — the seven SI base quantities**
> **"Lazy Men Take Coffee To Make Lunch"**
> L — Length
> M — Mass
> T — Time
> C — electric Current
> T — Temperature
> M — amount (Mole)
> L — Luminous intensity
> *Why it sticks:* the sentence's initials follow the usual listing order (metre, kilogram, second, ampere, kelvin, mole, candela).

### 1.3 Dimensional analysis

**Definition.** **Dimensional analysis** uses dimensions to check equations, convert units and derive relations.

**Key facts**
1. Principle of homogeneity: every term in a valid equation has the same dimensions.
2. Uses: (a) check correctness, (b) convert units, (c) derive relations.
3. Limits: cannot find dimensionless constants (like ½, 2π); fails if a quantity depends on more than three variables without extra info; cannot handle trigonometric/exponential dependence.

**Rules.** To derive, assume T ∝ aᵖbᵠcʳ, equate powers of M, L, T.

**Worked example.** Time period of a pendulum T depends on l, m, g. T = k mᵃ lᵇ gᶜ → [T] = [M]ᵃ[L]ᵇ[LT⁻²]ᶜ. M: a = 0; T: −2c = 1 → c = −½; L: b + c = 0 → b = ½. So T = k√(l/g) (k = 2π from experiment).

**Common errors.** Claiming a dimensionally correct equation is physically correct. It only *may* be correct.

### 1.4 Errors in measurement

**Definition.** **Error** = measured value − true value. Absolute error |Δa| = |a_mean − aᵢ|; **relative error** = Δa_mean / a_mean; **percentage error** = relative × 100.

**Key facts**
1. Systematic errors (instrumental, personal, imperfection in technique) have a definite direction; random errors vary unpredictably.
2. Least count error = the least count of the instrument.
3. Mean of readings is the best estimate of the true value.

**Rules (combination of errors)**
- Sum or difference: Δx = Δa + Δb.
- Product or quotient: Δx/x = Δa/a + Δb/b.
- Power: x = aⁿ → Δx/x = n(Δa/a).

**Worked example.** R = V/I with V = 10 ± 0.2 V, I = 2 ± 0.1 A. R = 5 Ω. ΔR/R = 0.2/10 + 0.1/2 = 0.02 + 0.05 = 0.07 → ΔR = 0.35 Ω. R = 5.0 ± 0.35 Ω.

**Common errors.** Subtracting errors in a difference (errors always add). Forgetting that the exponent multiplies the relative error.

### 1.5 Significant figures

**Definition.** **Significant figures** are all reliably known digits plus the first uncertain digit.

**Key facts**
1. All non-zero digits are significant.
2. Zeros between non-zero digits are significant; leading zeros are not; trailing zeros after a decimal point are significant.
3. 0.00250 has 3 sig. figs; 2.30 × 10³ has 3.

**Rules.** Addition/subtraction: round to the fewest *decimal places*. Multiplication/division: round to the fewest *significant figures*. Round: drop digit < 5, raise if > 5; if exactly 5 follow the preceding-digit-even convention.

**Worked example.** 12.11 + 18.0 + 1.012 = 31.122 → 31.1 (one decimal place). 2.5 × 3.42 = 8.55 → 8.6 (2 s.f.).

**Common errors.** Counting leading zeros; assuming 100 has 3 s.f. (ambiguous; write 1.00 × 10²).

---

## Unit 2 — Kinematics

### 2.1 Motion in a straight line

**Definition.** **Displacement** is the shortest directed distance between initial and final positions; **velocity** v = dx/dt; **acceleration** a = dv/dt.

**Key facts**
1. Distance is a scalar ≥ |displacement|.
2. Average velocity = total displacement / total time; average speed = total distance / total time.
3. Slope of x–t graph = velocity; slope of v–t graph = acceleration; area under v–t graph = displacement.

**Rules (constant acceleration)**
- v = u + at
- s = ut + ½at²
- v² = u² + 2as
- s_nth = u + (a/2)(2n − 1)

(u initial velocity, v final, a acceleration, s displacement, t time.)

**Worked example.** A car goes from rest with a = 2 m/s² for 5 s. v = 10 m/s; s = ½·2·25 = 25 m.

**Common errors.** Using the equations when acceleration is not constant; taking sign of a wrongly for retardation.

### 2.2 Uniform and non-uniform motion

**Definition.** Motion is **uniform** if equal displacements occur in equal intervals of time (constant velocity, a = 0); otherwise **non-uniform**.

**Key facts**
1. Uniform motion: x–t graph is a straight line; v–t graph is horizontal.
2. Non-uniform: velocity changes — instantaneous velocity = lim Δt→0 Δx/Δt.
3. Free fall: a = g downward ≈ 9.8 m/s² (the same for all bodies in vacuum).

**Rules.** For free fall from rest: v = gt, h = ½gt², v² = 2gh.

**Worked example.** A stone dropped from 20 m: t = √(2h/g) = √(40/9.8) ≈ 2.02 s; v = 9.8 × 2.02 ≈ 19.8 m/s.

**Common errors.** Believing heavier bodies fall faster in vacuum; mixing average speed with the mean of two speeds when distances (not times) are equal.

### 2.3 Relative velocity

**Definition.** The **relative velocity** of A with respect to B is v_AB = v_A − v_B (vector difference).

**Key facts**
1. Same direction: v_AB = v_A − v_B in magnitude; opposite: sum of magnitudes.
2. v_BA = −v_AB.
3. River-boat: downstream speed = v_b + v_r; upstream = v_b − v_r; shortest time when the boat heads perpendicular to the bank.

**Rules.** For a boat with velocity v_b relative to water and river v_r: to cross by the shortest *path*, sin θ = v_r / v_b upstream of the perpendicular.

**Worked example.** Two trains at 60 km/h and 40 km/h in opposite directions: relative speed = 100 km/h.

**Common errors.** Adding speeds for same-direction motion; ignoring vector nature in two dimensions.

### 2.4 Scalars and vectors

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction and obeys the vector laws of addition.

**Key facts**
1. Scalars: distance, speed, mass, time, energy, work. Vectors: displacement, velocity, force, torque, momentum.
2. Triangle / parallelogram law: R = √(A² + B² + 2AB cos θ), tan α = B sin θ / (A + B cos θ).
3. Dot product A·B = AB cos θ (scalar); cross product |A × B| = AB sin θ (vector, right-hand rule).
4. Resolution: A_x = A cos θ, A_y = A sin θ. Unit vectors î, ĵ, k̂.

**Rules.** Dot product is commutative; cross product is anti-commutative (A × B = −B × A).

**Worked example.** A = 3 N, B = 4 N at 90°: R = √(9 + 16) = 5 N.

**Common errors.** Adding vector magnitudes arithmetically; thinking current and pressure are vectors (they are scalars).

> **🧠 Mnemonic — dot vs cross**
> **"Dot is Cos-Scalar, Cross is Sin-Vector"**
> Dot product — cos θ — scalar result
> Cross product — sin θ — vector result
> *Why it sticks:* "Dot-Cos", "Cross-Sin" pair up by the number of letters and the shapes.

### 2.5 Projectile motion

**Definition.** A **projectile** is a body thrown into the air and moving under gravity alone; its path is a parabola.

**Key facts** (launch speed u, angle θ with horizontal)
1. Horizontal velocity constant: u cos θ. Vertical: u sin θ − gt.
2. Time of flight T = 2u sin θ / g.
3. Maximum height H = u² sin²θ / (2g).
4. Range R = u² sin 2θ / g; maximum at θ = 45°, R_max = u²/g.
5. Equation of trajectory: y = x tan θ − g x² / (2u² cos²θ).
6. Complementary angles (θ and 90° − θ) give the same range.

**Worked example.** u = 20 m/s, θ = 30°: T = 2·20·0.5/9.8 ≈ 2.04 s; H = 400·0.25/19.6 ≈ 5.1 m; R = 400·sin60°/9.8 ≈ 35.3 m.

**Common errors.** Applying g to the horizontal motion; forgetting R formulas assume same launch and landing level.

> **🧠 Mnemonic — projectile formulas**
> **"T-H-R : Two, Half, Range"**
> T — 2u sinθ / g
> H — u² sin²θ / 2g
> R — u² sin2θ / g
> *Why it sticks:* the numbers 2 (for T), the "half" 2g in H, and the "double angle" in R.

### 2.6 Uniform circular motion

**Definition.** **Uniform circular motion** is motion in a circle at constant speed; the velocity direction changes continuously, so there is acceleration.

**Key facts**
1. Angular velocity ω = Δθ/Δt = 2π/T = 2πf; v = rω.
2. Centripetal acceleration a_c = v²/r = ω²r, directed toward the centre.
3. Centripetal force F = mv²/r = mω²r.
4. Period T in seconds, frequency f in hertz.

**Worked example.** r = 0.5 m, 120 rpm: ω = 2π(2) = 12.57 rad/s; a_c = ω²r = 158 × 0.5 ≈ 79 m/s².

**Common errors.** Calling centripetal force a separate force (it is the net inward force); using rpm directly instead of rad/s.

---

## Unit 3 — Laws of Motion

### 3.1 Newton's three laws

**Definition.** **First law:** a body stays at rest or in uniform motion in a straight line unless acted upon by a net external force. **Second law:** the rate of change of momentum is proportional to the net force, F = dp/dt = ma (constant mass). **Third law:** to every action there is an equal and opposite reaction.

**Key facts**
1. First law defines inertia and an inertial frame.
2. Second law: SI unit of force newton: 1 N = 1 kg·m/s².
3. Action and reaction act on *different* bodies, so they do not cancel.

**Rules.** F_net = ma. Free-body diagram: resolve forces along axes. Apparent weight in lift: N = m(g ± a).

**Worked example.** 5 kg body, F = 20 N, friction ignored: a = 4 m/s². In a lift accelerating up at 2 m/s², 60 kg man reads N = 60(9.8 + 2) = 708 N.

**Common errors.** Cancelling action–reaction pairs on one body; applying F = ma ignoring net force.

### 3.2 Inertia

**Definition.** **Inertia** is the property of a body by which it resists any change in its state of rest or of uniform motion.

**Key facts**
1. Mass is the measure of inertia (inertial mass).
2. Types: inertia of rest, of motion, of direction.
3. Passengers lurch forward when a bus brakes — inertia of motion.

**Worked example.** A coin on a card over a glass falls into the glass when the card is flicked — the coin's inertia of rest.

**Common errors.** Confusing mass (inertia) with weight (force of gravity).

### 3.3 Momentum and impulse

**Definition.** **Linear momentum** p = mv. **Impulse** J = F Δt = Δp.

**Key facts**
1. Unit of momentum: kg·m/s; impulse: N·s (same dimensions).
2. Law of conservation of momentum: total momentum of an isolated system is constant.
3. Recoil of a gun: m_b v_b + M v_g = 0.

**Rules.** F = Δp/Δt; impulse equals area under F–t graph.

**Worked example.** 0.15 kg ball hits a bat at 20 m/s and returns at 20 m/s: Δp = 0.15 × 40 = 6 N·s. If contact time 0.01 s, F = 600 N.

**Common errors.** Ignoring the direction (sign) of the reversed velocity.

### 3.4 Friction

**Definition.** **Friction** is the force that opposes the relative motion (or tendency of motion) between two surfaces in contact.

**Key facts**
1. Static friction f_s ≤ μ_s N; kinetic friction f_k = μ_k N; μ_s > μ_k.
2. Rolling friction < sliding friction.
3. Angle of friction λ: tan λ = μ. Angle of repose α = λ.
4. On an incline, body slides when tan θ > μ_s; a = g(sin θ − μ cos θ).

**Worked example.** 10 kg block, μ_s = 0.5: limiting friction = 0.5 × 10 × 9.8 = 49 N.

**Common errors.** Believing friction always depends on contact area (it does not for ordinary surfaces); using f = μN when the body is not at the verge of motion.

### 3.5 Dynamics of circular motion

**Definition.** **Dynamics of circular motion** studies the forces that supply the centripetal force F = mv²/r.

**Key facts**
1. Vehicle on a level road: friction supplies the force; v_max = √(μ r g).
2. Banked road (no friction): tan θ = v²/(rg).
3. Vertical circle (string): at top v_min = √(gr); at bottom v_min = √(5gr); tension at bottom − tension at top = 6mg.
4. Conical pendulum: T = 2π√(l cosθ / g).

**Worked example.** Car on a flat curve r = 50 m, μ = 0.4: v_max = √(0.4 × 50 × 9.8) = √196 = 14 m/s.

**Common errors.** Treating "centrifugal force" as real in an inertial frame; forgetting the weight component at the top of a vertical circle.

---

## Unit 4 — Work, Energy and Power

### 4.1 Work done by constant and variable force

**Definition.** **Work** done by a constant force F over displacement s is W = F·s = Fs cos θ (a scalar). For a variable force, W = ∫F·dx.

**Key facts**
1. SI unit joule (J) = N·m; dimensions [ML²T⁻²].
2. W is positive for 0° ≤ θ < 90°, zero for θ = 90°, negative for θ > 90°.
3. Work by a variable force = area under the F–x graph.
4. Spring: W = ½kx² (stored), force F = −kx.

**Worked example.** 10 N force at 60° to the horizontal moves a block 5 m: W = 10 × 5 × cos60° = 25 J.

**Common errors.** Forgetting cos θ; saying centripetal force does work (θ = 90°, so W = 0).

### 4.2 Kinetic and potential energy

**Definition.** **Kinetic energy** K = ½mv² (energy due to motion). **Gravitational potential energy** U = mgh (near the Earth's surface); **elastic PE** = ½kx².

**Key facts**
1. K = p²/(2m).
2. Potential energy is defined only for conservative forces.
3. Conservative: gravity, spring, electrostatic; non-conservative: friction.

**Worked example.** 2 kg at 3 m/s: K = ½ × 2 × 9 = 9 J. Raising 5 kg through 4 m: U = 5 × 9.8 × 4 = 196 J.

**Common errors.** Assuming K can be negative; using mgh far from the Earth where g varies.

### 4.3 Work–energy theorem

**Definition.** The **work–energy theorem** states that the net work done on a body equals the change in its kinetic energy: W_net = K_f − K_i.

**Key facts**
1. Holds for constant and variable forces.
2. Derivation (constant a): v² − u² = 2as → ½m(v² − u²) = mas = Fs.

**Worked example.** A 1000 kg car slows from 20 m/s to 10 m/s: W = ½·1000(100 − 400) = −1.5 × 10⁵ J.

**Common errors.** Counting only one force instead of the net work.

### 4.4 Conservation of mechanical energy

**Definition.** For a system under conservative forces only, total mechanical energy K + U remains constant.

**Key facts**
1. Free fall: mgh₀ = ½mv² + mgh at every height.
2. Speed at the bottom of a frictionless slope from height h: v = √(2gh).
3. Power P = W/t = F·v; unit watt (W); 1 hp = 746 W.

**Worked example.** Ball dropped from 10 m: v at ground = √(2 × 9.8 × 10) = 14 m/s.

**Common errors.** Applying the principle when friction acts; mixing the reference level for U.

### 4.5 Elastic and inelastic collisions

**Definition.** In an **elastic** collision, momentum and kinetic energy are both conserved; in an **inelastic** collision only momentum is conserved. **Perfectly inelastic:** bodies stick together.

**Key facts**
1. 1-D elastic: v₁ = ((m₁−m₂)u₁ + 2m₂u₂)/(m₁+m₂), v₂ = ((m₂−m₁)u₂ + 2m₁u₁)/(m₁+m₂).
2. Equal masses elastic: velocities exchange.
3. Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁+m₂).
4. Coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂); e = 1 elastic, 0 perfectly inelastic.

**Worked example.** 2 kg at 3 m/s hits 1 kg at rest and sticks: v = 6/3 = 2 m/s. KE loss = 9 − 6 = 3 J.

**Common errors.** Believing momentum is lost in inelastic collisions (it is KE that is lost).

> **🧠 Mnemonic — collisions**
> **"Momentum Always, Energy Sometimes"**
> Momentum — conserved in every collision
> Energy (kinetic) — conserved only if elastic
> *Why it sticks:* "Always" vs "Sometimes" separates the two conservation laws.

---

## Unit 5 — Motion of a System of Particles and a Rigid Body

### 5.1 Centre of mass

**Definition.** The **centre of mass** is the point where the whole mass of a system can be taken as concentrated for translational motion: R = Σmᵢrᵢ / Σmᵢ.

**Key facts**
1. For two particles on a line: x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).
2. Uniform rod: at the middle; ring/disc/sphere: at the geometric centre.
3. Without external force, the CM moves with constant velocity.
4. Total momentum P = M v_cm.

**Worked example.** 1 kg at x = 0 and 3 kg at x = 4 m: x_cm = (0 + 12)/4 = 3 m.

**Common errors.** Assuming the CM must lie inside the body (a ring's CM is empty space).

### 5.2 Torque and angular momentum

**Definition.** **Torque** τ = r × F (|τ| = rF sin θ); **angular momentum** L = r × p.

**Key facts**
1. Unit of τ: N·m; of L: kg·m²/s.
2. τ = dL/dt = Iα.
3. Conservation: if net external torque is zero, L is constant (ice-skater spinning faster by pulling arms in).
4. L = Iω for a rigid body.

**Worked example.** 20 N force at 0.5 m perpendicular to the lever arm: τ = 10 N·m.

**Common errors.** Using r instead of the perpendicular distance; confusing torque units with energy units.

### 5.3 Moment of inertia

**Definition.** **Moment of inertia** I = Σmᵢrᵢ²: the rotational analogue of mass.

**Key facts**
1. Ring about the axis: MR²; disc about the axis: ½MR²; solid sphere about a diameter: (2/5)MR²; rod about the centre (perpendicular): ML²/12.
2. Parallel axis theorem: I = I_cm + Md².
3. Perpendicular axis theorem (planar bodies): I_z = I_x + I_y.
4. Rotational KE = ½Iω².

**Worked example.** Disc M = 2 kg, R = 0.5 m: I = ½ × 2 × 0.25 = 0.25 kg·m². About a tangent in its plane: I = ¼MR² + MR² = (5/4)MR².

**Common errors.** Using the perpendicular axis theorem for solid 3-D bodies; forgetting the axis must be specified.

> **🧠 Mnemonic — moments of inertia (factor of MR²)**
> **"Ring 1, Disc Half, Sphere Two-Fifths"**
> Ring — 1·MR²
> Disc — ½·MR²
> Solid sphere — (2/5)MR²
> *Why it sticks:* the factor shrinks as mass sits closer to the axis.

### 5.4 Radius of gyration

**Definition.** The **radius of gyration** k is the distance from the axis at which the whole mass could be concentrated to give the same moment of inertia: I = Mk².

**Key facts**
1. k = √(I/M).
2. For a ring k = R; for a disc k = R/√2.
3. k depends on the axis.

**Worked example.** I = 0.25 kg·m², M = 2 kg → k = √0.125 ≈ 0.35 m.

**Common errors.** Treating k as the body's radius.

### 5.5 Equilibrium of rigid bodies

**Definition.** A rigid body is in **equilibrium** when net force and net torque are both zero.

**Key facts**
1. Translational: ΣF = 0; rotational: Στ = 0.
2. Principle of moments: clockwise moments = anticlockwise moments.
3. Types of equilibrium: stable, unstable, neutral (centre of gravity lowest, highest, unchanged).
4. A couple has zero net force but non-zero torque.

**Worked example.** Seesaw: 30 kg child 2 m from pivot balances a child of mass m at 1.5 m: m = 30 × 2/1.5 = 40 kg.

**Common errors.** Taking moments about different points inconsistently; assuming zero net force alone ensures equilibrium.

### 5.6 Rolling motion

**Definition.** **Rolling** is a combination of translation of the centre of mass and rotation about it, without slipping when v_cm = Rω.

**Key facts**
1. Total KE = ½mv² + ½Iω² = ½mv²(1 + k²/R²).
2. Acceleration down an incline: a = g sinθ / (1 + k²/R²).
3. Order down an incline (fastest first): sphere > disc > ring (smaller k²/R² wins).
4. Point of contact is instantaneously at rest.

**Worked example.** Solid sphere k²/R² = 2/5: a = g sinθ / 1.4 = 0.714 g sinθ.

**Common errors.** Assuming mass or radius affects the race down the incline (only k/R matters).

> **🧠 Mnemonic — rolling race down an incline**
> **"Smart Dogs Run"**
> S — Solid sphere (first)
> D — Disc
> R — Ring (last)
> *Why it sticks:* "Smart" finishes first; ring is slowest.

---

## Unit 6 — Gravitation

### 6.1 Universal law of gravitation

**Definition.** Every particle attracts every other with a force F = G m₁m₂ / r², along the line joining them.

**Key facts**
1. G = 6.67 × 10⁻¹¹ N·m²/kg²; dimensions [M⁻¹L³T⁻²].
2. Force is attractive, central, conservative and obeys Newton's third law.
3. Gravitational force is the weakest of the fundamental forces.

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67 × 10⁻¹¹ N.

**Common errors.** Mixing G with g; using the distance between surfaces instead of centres.

### 6.2 Acceleration due to gravity and its variation

**Definition.** **g** is the acceleration of a freely falling body: g = GM/R² ≈ 9.8 m/s².

**Key facts**
1. Altitude h: g′ = g(1 − 2h/R) (small h), exactly g R²/(R+h)².
2. Depth d: g′ = g(1 − d/R); zero at the centre.
3. Latitude λ: g′ = g − Rω² cos²λ; g is least at the equator, greatest at the poles.
4. g also varies due to Earth's shape (greater at poles).

**Worked example.** At h = 3.2 km (R = 6400 km): g′ = g(1 − 6.4/6400)… = g(1 − 0.001) = 0.999 g.

**Common errors.** Using the same formula for depth and height; claiming g is zero at the centre because of "no gravity" (it is the net pull that is zero).

> **🧠 Mnemonic — where g is largest/smallest**
> **"Poles Pull, Equator Eases"**
> Poles — g maximum
> Equator — g minimum
> Centre of Earth — g = 0
> *Why it sticks:* rotation "eases" the pull most at the equator.

### 6.3 Gravitational potential energy

**Definition.** **Gravitational potential energy** of a mass m at distance r from M is U = −GMm/r (zero at infinity).

**Key facts**
1. Gravitational potential V = −GM/r.
2. Near the surface ΔU = mgh.
3. Total energy of an orbiting satellite E = −GMm/2r (negative → bound).

**Worked example.** U on Earth's surface for 1 kg: −GMm/R = −g R m = −9.8 × 6.4×10⁶ ≈ −6.3 × 10⁷ J.

**Common errors.** Dropping the negative sign; assuming U = mgh everywhere.

### 6.4 Escape velocity

**Definition.** **Escape velocity** is the minimum speed needed to project a body to infinity: v_e = √(2GM/R) = √(2gR).

**Key facts**
1. For Earth v_e ≈ 11.2 km/s; for the Moon ≈ 2.4 km/s.
2. Independent of the mass of the projected body and the direction.
3. v_e = √2 × v_o (orbital speed at the surface).

**Worked example.** v_e = √(2 × 9.8 × 6.4×10⁶) ≈ 1.12 × 10⁴ m/s.

**Common errors.** Saying escape velocity depends on mass of the projectile.

### 6.5 Orbital velocity

**Definition.** **Orbital velocity** is the speed of a satellite in circular orbit: v_o = √(GM/(R+h)).

**Key facts**
1. Near Earth's surface v_o = √(gR) ≈ 7.9 km/s.
2. Independent of satellite mass; decreases with orbit height.
3. KE = GMm/2r, PE = −GMm/r.

**Worked example.** v_o = √(9.8 × 6.4×10⁶) ≈ 7.9 km/s.

**Common errors.** Taking r = h instead of R + h.

### 6.6 Satellites

**Definition.** A **satellite** is a body orbiting a larger body under gravity. A **geostationary satellite** appears fixed over one point of the Earth.

**Key facts**
1. Time period T = 2π√(r³/GM); near the surface ≈ 84.6 min.
2. Geostationary: T = 24 h, orbit in the equatorial plane, height ≈ 36,000 km, west-to-east.
3. Weightlessness in orbit: apparent weight is zero because the satellite and occupants are in free fall.

**Worked example.** T² ∝ r³: an orbit with r four times larger has T eight times larger.

**Common errors.** Saying there is no gravity in orbit.

### 6.7 Kepler's laws

**Definition.** Kepler's three laws describe planetary motion.

**Key facts**
1. **Law of orbits:** planets move in ellipses with the Sun at one focus.
2. **Law of areas:** the line from the Sun to a planet sweeps equal areas in equal times (areal velocity constant → conservation of angular momentum).
3. **Law of periods:** T² ∝ a³ (a = semi-major axis).
4. Planet moves faster at perihelion, slower at aphelion.

**Worked example.** Planet with a = 4 AU: T² = 4³ = 64 → T = 8 years.

**Common errors.** Placing the Sun at the centre of the ellipse.

> **🧠 Mnemonic — Kepler's laws**
> **"Orbit, Area, Period : O-A-P"**
> 1 — Orbits are ellipses
> 2 — equal Areas in equal times
> 3 — Period² ∝ distance³
> *Why it sticks:* the law number matches the order O-A-P.

---

## Unit 7 — Properties of Bulk Matter

### 7.1 Elasticity, stress–strain and elastic moduli

**Definition.** **Elasticity** is the property of regaining original shape after the deforming force is removed. **Stress** = restoring force / area (N/m²); **strain** = change in dimension / original dimension (no unit).

**Key facts**
1. Hooke's law: stress ∝ strain within the elastic limit.
2. Young's modulus Y = (F/A)/(ΔL/L); bulk modulus B = −ΔP/(ΔV/V); shear modulus η = shear stress/shear strain.
3. Compressibility = 1/B.
4. Energy stored per unit volume = ½ × stress × strain.
5. Poisson's ratio = lateral strain / longitudinal strain.

**Worked example.** Wire L = 2 m, A = 10⁻⁶ m², F = 100 N, Y = 2×10¹¹ N/m²: ΔL = FL/(AY) = 200/(2×10⁵) = 10⁻³ m.

**Common errors.** Calling steel less elastic than rubber (higher Y means more elastic).

### 7.2 Pressure in fluids

**Definition.** **Pressure** = normal force per unit area; in a fluid P = P₀ + ρgh.

**Key facts**
1. Unit pascal (Pa); 1 atm = 1.013 × 10⁵ Pa.
2. Pressure at a point acts equally in all directions.
3. Gauge pressure = absolute − atmospheric.

**Worked example.** Pressure at 10 m depth in water: ρgh = 1000 × 9.8 × 10 = 9.8 × 10⁴ Pa above atmospheric.

**Common errors.** Believing pressure depends on the shape or width of the container.

### 7.3 Pascal's and Archimedes' principles

**Definition.** **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished everywhere. **Archimedes' principle:** an immersed body experiences an upthrust equal to the weight of the fluid displaced.

**Key facts**
1. Hydraulic press: F₂/F₁ = A₂/A₁.
2. Upthrust = Vρ_f g.
3. Floats if ρ_body < ρ_fluid; fraction submerged = ρ_body/ρ_fluid.

**Worked example.** Ice (ρ = 920) in water: 92 % is submerged.

**Common errors.** Using body's volume when it floats partly submerged.

### 7.4 Viscosity and Stokes' law

**Definition.** **Viscosity** is the fluid's internal friction: F = ηA(dv/dx).

**Key facts**
1. Stokes' law: F = 6πηrv.
2. Terminal velocity v_t = 2r²(ρ − σ)g / (9η).
3. Viscosity of liquids decreases with temperature; of gases increases.
4. SI unit: Pa·s (poiseuille).

**Worked example.** Doubling the radius of a falling sphere multiplies terminal velocity by 4.

**Common errors.** Assuming gas viscosity falls with temperature.

### 7.5 Surface tension

**Definition.** **Surface tension** T = F/l (force per unit length on a line in the surface) or energy per unit area.

**Key facts**
1. Capillary rise h = 2T cosθ / (ρ r g).
2. Excess pressure: drop 2T/R; bubble in air 4T/R.
3. Surface tension decreases with temperature and with detergent.

**Worked example.** Soap bubble r = 1 cm, T = 0.03 N/m: ΔP = 4 × 0.03/0.01 = 12 Pa.

**Common errors.** Using 2T/R for a soap bubble (two surfaces).

### 7.6 Heat transfer

**Definition.** **Heat transfer** occurs by conduction, convection and radiation.

**Key facts**
1. Conduction: Q/t = kA(T₁ − T₂)/d.
2. Stefan–Boltzmann law: E = σT⁴ (for a black body); Newton's cooling: rate ∝ (T − T₀).
3. Wien's law: λ_m T = constant.
4. Specific heat: Q = mcΔT; latent heat Q = mL.

**Worked example.** Rod A = 10⁻⁴ m², d = 1 m, k = 400, ΔT = 100: Q/t = 400 × 10⁻⁴ × 100 = 4 W.

**Common errors.** Mixing °C and K in radiation law.

> **🧠 Mnemonic — modes of heat transfer**
> **"CCR"**
> C — Conduction (solids, contact)
> C — Convection (fluids, bulk motion)
> R — Radiation (no medium)
> *Why it sticks:* short and in order of the medium required.

---

## Unit 8 — Thermodynamics

### 8.1 Thermal equilibrium and zeroth law

**Definition.** Two bodies are in **thermal equilibrium** when no net heat flows between them (same temperature). **Zeroth law:** if A and B are each in equilibrium with C, then A and B are in equilibrium with each other.

**Key facts**
1. The law justifies the concept of temperature and the thermometer.
2. Scales: °C = K − 273.15; °F = (9/5)°C + 32.
3. State variables: P, V, T, U; path functions: Q, W.

**Worked example.** 300 K = 26.85 °C = 80.3 °F.

**Common errors.** Treating heat and temperature as the same quantity.

### 8.2 Internal energy and first law

**Definition.** **Internal energy** U is the total molecular kinetic and potential energy of a system. **First law:** ΔQ = ΔU + ΔW.

**Key facts**
1. ΔW = PΔV (expansion work), area under the P–V curve.
2. For an ideal gas U depends only on T: ΔU = nC_vΔT.
3. C_p − C_v = R; γ = C_p/C_v (1.67 monatomic, 1.4 diatomic).
4. Sign convention: Q positive when heat is absorbed, W positive when done by the system.

**Worked example.** 500 J of heat is given and the gas does 200 J of work: ΔU = 500 − 200 = 300 J.

**Common errors.** Mixing the sign of W when work is done on the gas.

### 8.3 Isothermal and adiabatic processes

**Definition.** **Isothermal:** T constant (PV = constant). **Adiabatic:** no heat exchange (PV^γ = constant).

**Key facts**
1. Isothermal work = nRT ln(V₂/V₁); ΔU = 0.
2. Adiabatic work = (P₁V₁ − P₂V₂)/(γ − 1); Q = 0.
3. TV^(γ−1) = constant for adiabatic.
4. Adiabatic curve is steeper than isothermal on a P–V diagram.
5. Isobaric: P constant, W = PΔV. Isochoric: V constant, W = 0.

**Worked example.** Adiabatic expansion of air from 300 K by factor 2 volume: T₂ = 300 × (1/2)^0.4 ≈ 227 K.

**Common errors.** Applying PV = constant to a rapid (adiabatic) process.

> **🧠 Mnemonic — thermodynamic processes**
> **"I-so Tea, Bar, Core"**
> Iso-thermal — T constant
> Iso-baric — P constant (Bar = pressure)
> Iso-choric — V constant (Core ~ chor/volume)
> Adiabatic — Q = 0
> *Why it sticks:* each prefix names the quantity held fixed: thermal (T), bar (P), choric (V).

### 8.4 Second law

**Definition.** **Kelvin–Planck:** no cyclic engine can convert all absorbed heat into work. **Clausius:** heat cannot by itself flow from a colder to a hotter body.

**Key facts**
1. Both statements are equivalent.
2. Natural processes are irreversible; entropy of an isolated system never decreases.
3. Reversible processes are idealised (quasi-static, no dissipation).

**Worked example.** A refrigerator needs work input to move heat from the cold space to the warmer kitchen (Clausius).

**Common errors.** Believing the first law forbids 100 % conversion (the second law does).

### 8.5 Heat engines and refrigerators

**Definition.** A **heat engine** converts heat into work in a cycle; efficiency η = W/Q₁ = 1 − Q₂/Q₁. A **refrigerator** removes heat from a cold body using work; COP = Q₂/W.

**Key facts**
1. Carnot engine: η = 1 − T₂/T₁ (Kelvin temperatures); maximum possible.
2. Carnot cycle: two isothermal + two adiabatic steps.
3. COP of a Carnot refrigerator = T₂/(T₁ − T₂).

**Worked example.** Source 500 K, sink 300 K: η = 1 − 0.6 = 40 %.

**Common errors.** Using °C in Carnot's formula.

---

## Unit 9 — Kinetic Theory of Gases

### 9.1 Assumptions of kinetic theory

**Definition.** The **kinetic theory** explains gas properties by the motion of molecules.

**Key facts**
1. Gas consists of a very large number of identical point-like molecules in random motion.
2. Collisions are perfectly elastic; no intermolecular forces except during collisions.
3. Volume of molecules negligible relative to the container.
4. Ideal gas equation PV = nRT = NkT; k = 1.38 × 10⁻²³ J/K, R = 8.31 J/mol·K.

**Worked example.** 1 mol at 273 K, 1 atm: V = RT/P = 22.4 L.

**Common errors.** Treating real gases as ideal at high pressure/low temperature.

### 9.2 Pressure of an ideal gas

**Definition.** P = ⅓ρ v²_rms = ⅓(mN/V)v²_rms.

**Key facts**
1. P = ⅔ × (KE per unit volume).
2. v_rms = √(3RT/M) = √(3kT/m); v_avg = √(8RT/πM); v_mp = √(2RT/M).
3. Order: v_rms > v_avg > v_mp (ratio 1.73 : 1.60 : 1.41).

**Worked example.** v_rms of oxygen (M = 0.032 kg/mol) at 300 K: √(3×8.31×300/0.032) ≈ 483 m/s.

**Common errors.** Using M in g/mol rather than kg/mol.

### 9.3 Kinetic interpretation of temperature

**Definition.** The average translational kinetic energy per molecule is ½mv²_rms = (3/2)kT.

**Key facts**
1. Temperature is a measure of the mean KE of molecules.
2. Internal energy of n moles of monatomic gas = (3/2)nRT.
3. At the same T, lighter molecules move faster.

**Worked example.** At 300 K the mean KE = 1.5 × 1.38×10⁻²³ × 300 ≈ 6.2 × 10⁻²¹ J.

**Common errors.** Believing KE depends on the gas type at equal T (it does not).

### 9.4 Degrees of freedom

**Definition.** **Degrees of freedom** f are the independent ways a molecule can store energy.

**Key facts**
1. Monatomic: 3 (translational). Diatomic (rigid): 5 (3 trans + 2 rot). At high T add 2 vibrational.
2. C_v = (f/2)R; C_p = (f/2 + 1)R; γ = 1 + 2/f.
3. Monatomic γ = 5/3, diatomic γ = 7/5.

**Worked example.** Diatomic gas: C_v = 5R/2, C_p = 7R/2, γ = 1.4.

**Common errors.** Counting 6 for linear diatomic at room temperature.

### 9.5 Equipartition of energy

**Definition.** **Law of equipartition:** each degree of freedom contributes ½kT of energy per molecule (at thermal equilibrium).

**Key facts**
1. Energy per molecule = (f/2)kT.
2. Vibrational mode counts double (KE + PE): kT.
3. Fails at low temperatures (quantum effects).

**Worked example.** One mole of diatomic gas (f = 5) at 300 K: U = (5/2)RT ≈ 6.2 kJ.

**Common errors.** Ignoring the extra kT from vibration at high temperature.

> **🧠 Mnemonic — degrees of freedom**
> **"Mono 3, Di 5, Poly 6"**
> Monatomic — 3
> Diatomic — 5
> Non-linear polyatomic — 6
> *Why it sticks:* 3, 5, 6 rise in order with atom complexity.

### 9.6 Mean free path

**Definition.** **Mean free path** λ is the average distance a molecule travels between successive collisions.

**Key facts**
1. λ = 1/(√2 π d² n), where d is the molecular diameter, n number density.
2. λ = kT/(√2 π d² P).
3. Increases with temperature at fixed pressure; decreases with pressure.

**Worked example.** Doubling the pressure at constant T halves λ.

**Common errors.** Forgetting the √2 (relative motion of molecules).

---

## Unit 10 — Oscillation and Waves

### 10.1 Simple harmonic motion

**Definition.** **SHM** is periodic motion in which the restoring acceleration is proportional to displacement and directed toward the mean position: a = −ω²x.

**Key facts**
1. x = A sin(ωt + φ); ω = 2π/T.
2. v = ω√(A² − x²); max v = Aω at mean position; max a = Aω² at extremes.
3. Total energy E = ½mω²A²; K = ½mω²(A² − x²); U = ½mω²x².
4. Phase difference of 90° between x and v.

**Worked example.** A = 0.1 m, T = 2 s: ω = π rad/s; v_max = 0.314 m/s; a_max = 0.99 m/s².

**Common errors.** Taking velocity maximum at the extreme position.

### 10.2 Simple pendulum and spring systems

**Definition.** **Simple pendulum:** a point mass on a light inextensible string; **spring-mass system:** mass attached to a spring.

**Key facts**
1. Pendulum T = 2π√(l/g) (small angles, independent of mass and amplitude).
2. Spring T = 2π√(m/k); series: k_eff = k₁k₂/(k₁ + k₂); parallel: k₁ + k₂.
3. Seconds pendulum: T = 2 s, l ≈ 0.994 m.
4. On the Moon T increases (g smaller); in a freely falling lift T → ∞.

**Worked example.** k = 200 N/m, m = 2 kg: T = 2π√0.01 = 0.628 s.

**Common errors.** Using the pendulum formula for large amplitudes.

### 10.3 Free, forced and damped oscillations

**Definition.** **Free:** oscillates at natural frequency. **Damped:** amplitude decreases due to resistive force. **Forced:** driven by an external periodic force.

**Key facts**
1. Damped amplitude A = A₀e^(−bt/2m).
2. Forced oscillation occurs at the driving frequency in the steady state.
3. Amplitude of forced oscillation is maximum when driving frequency ≈ natural frequency.

**Worked example.** A swing pushed periodically builds a large amplitude when pushes match its natural frequency.

**Common errors.** Saying damped oscillations are not periodic in any sense (they are approximately periodic with slowly decaying amplitude).

### 10.4 Resonance

**Definition.** **Resonance** is the large-amplitude response when the driving frequency equals the natural frequency.

**Key facts**
1. Examples: pushing a swing, tuning a radio, Tacoma Narrows-type failures, soldiers breaking step on a bridge.
2. Sharpness of resonance increases as damping decreases.

**Worked example.** An air column closed at one end resonates at f = v/4L, 3v/4L, …

**Common errors.** Confusing resonance with any large oscillation.

### 10.5 Wave motion

**Definition.** A **wave** transfers energy and momentum without bulk transport of matter. **Transverse** waves have particle motion perpendicular to propagation; **longitudinal** waves parallel.

**Key facts**
1. v = fλ; y = A sin(kx − ωt) with k = 2π/λ, ω = 2πf.
2. Speed on a string v = √(T/μ); in a gas v = √(γP/ρ); in a solid rod √(Y/ρ).
3. Newton's formula v = √(P/ρ) gives 280 m/s for air; Laplace's correction (γ = 1.4) gives ≈ 332 m/s at 0 °C.
4. Sound speed increases ≈ 0.61 m/s per °C.

**Worked example.** f = 500 Hz, λ = 0.68 m: v = 340 m/s.

**Common errors.** Saying particles travel with the wave.

### 10.6 Superposition

**Definition.** **Principle of superposition:** the net displacement of the medium is the vector sum of the displacements due to individual waves.

**Key facts**
1. Constructive interference: path difference nλ; destructive: (n + ½)λ.
2. Resultant amplitude for amplitudes a₁, a₂ with phase difference φ: √(a₁² + a₂² + 2a₁a₂ cosφ).
3. Intensity ∝ amplitude².

**Worked example.** Two waves of equal amplitude A in phase give 2A (intensity 4 I₀).

**Common errors.** Adding intensities instead of amplitudes.

### 10.7 Standing waves

**Definition.** **Standing waves** are formed by superposition of two identical waves travelling in opposite directions: nodes (zero amplitude) and antinodes (maximum amplitude).

**Key facts**
1. Distance between consecutive nodes = λ/2.
2. String fixed at both ends: f_n = n v/2L (n = 1, 2, 3…), all harmonics.
3. Open pipe: f_n = n v/2L (all harmonics). Closed pipe: f_n = (2n − 1)v/4L (odd harmonics only).
4. Fundamental = first harmonic.

**Worked example.** String L = 1 m, v = 100 m/s: f₁ = 50 Hz, f₂ = 100 Hz, f₃ = 150 Hz.

**Common errors.** Saying a closed pipe has all harmonics.

> **🧠 Mnemonic — pipes**
> **"Open = Odd and Even, Closed = Only Odd"**
> Open pipe — all harmonics (1, 2, 3 …)
> Closed pipe — odd harmonics only (1, 3, 5 …)
> *Why it sticks:* "Closed = Only odd" sound alike.

### 10.8 Beats

**Definition.** **Beats** are the periodic variation in intensity when two waves of slightly different frequencies superpose.

**Key facts**
1. Beat frequency = |f₁ − f₂|.
2. Waxing and waning of sound; used for tuning instruments.
3. Resultant: y = 2A cos(π(f₁ − f₂)t) sin(π(f₁ + f₂)t).

**Worked example.** Tuning forks 256 Hz and 260 Hz give 4 beats per second.

**Common errors.** Using the sum of frequencies as the beat frequency.

### 10.9 Doppler effect

**Definition.** The **Doppler effect** is the apparent change in the frequency of a wave due to relative motion of source and observer.

**Key facts**
1. f′ = f (v ± v_o)/(v ∓ v_s) (v sound speed, v_o observer, v_s source).
2. Upper sign: motion toward each other (frequency rises).
3. Source/observer moving away: frequency falls.
4. Applies to light too (red shift/blue shift), with a different formula.

**Rules.** Take the direction from observer to source as positive; v_o is positive if the observer moves toward the source; v_s positive if the source moves away from the observer.

**Worked example.** Source at 500 Hz moves toward a stationary observer at 30 m/s (v = 330): f′ = 500 × 330/300 = 550 Hz.

**Common errors.** Applying the sign in the wrong direction.

> **🧠 Mnemonic — Doppler direction**
> **"Closer, Higher; Farther, Lower"**
> Source and observer approach — frequency (pitch) higher
> Separate — pitch lower
> *Why it sticks:* the ambulance siren rises as it comes toward you.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | fundamental forces, strongest to weakest | Strong Elephants Walk Gently | S — Strong nuclear; E — Electromagnetic; W — Weak nuclear; G — Gravitational |
| 2 | the seven SI base quantities | Lazy Men Take Coffee To Make Lunch | L — Length; M — Mass; T — Time; C — electric Current; T — Temperature; M — amount (Mole); L — Luminous intensity |
| 3 | dot vs cross | Dot is Cos-Scalar, Cross is Sin-Vector | Dot product — cos θ — scalar result; Cross product — sin θ — vector result |
| 4 | projectile formulas | T-H-R : Two, Half, Range | T — 2u sinθ / g; H — u² sin²θ / 2g; R — u² sin2θ / g |
| 5 | collisions | Momentum Always, Energy Sometimes | Momentum — conserved in every collision; Energy (kinetic) — conserved only if elastic |
| 6 | moments of inertia (factor of MR²) | Ring 1, Disc Half, Sphere Two-Fifths | Ring — 1·MR²; Disc — ½·MR²; Solid sphere — (2/5)MR² |
| 7 | rolling race down an incline | Smart Dogs Run | S — Solid sphere (first); D — Disc; R — Ring (last) |
| 8 | where g is largest/smallest | Poles Pull, Equator Eases | Poles — g maximum; Equator — g minimum; Centre of Earth — g = 0 |
| 9 | Kepler's laws | Orbit, Area, Period : O-A-P | 1 — Orbits are ellipses; 2 — equal Areas in equal times; 3 — Period² ∝ distance³ |
| 10 | modes of heat transfer | CCR | C — Conduction (solids, contact); C — Convection (fluids, bulk motion); R — Radiation (no medium) |
| 11 | thermodynamic processes | I-so Tea, Bar, Core | Iso-thermal — T constant; Iso-baric — P constant (Bar = pressure); Iso-choric — V constant (Core ~ chor/volume); Adiabatic — Q = 0 |
| 12 | degrees of freedom | Mono 3, Di 5, Poly 6 | Monatomic — 3; Diatomic — 5; Non-linear polyatomic — 6 |
| 13 | pipes | Open = Odd and Even, Closed = Only Odd | Open pipe — all harmonics (1, 2, 3 …); Closed pipe — odd harmonics only (1, 3, 5 …) |
| 14 | Doppler direction | Closer, Higher; Farther, Lower | Source and observer approach — frequency (pitch) higher; Separate — pitch lower |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/WB-West-Bengal/WB_Class-11_Science-PCM.md` (§3.1 Physics).
- WBCHSE Class 11 Physics semester-wise syllabus (wbchse.wb.gov.in) — not opened; content follows the standard Class 11 physics textbook scope (NCERT/WBCHSE-aligned).
- NCERT Physics Part 1 and Part 2, Class 11 — reference for formulas and constants.
