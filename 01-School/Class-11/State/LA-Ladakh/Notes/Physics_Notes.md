---
notes_for: school|LA|Class-11|Science-PCM
board: CBSE (Ladakh UT)
level: Class 11 (Senior Secondary — Science PCM)
subject: Physics (042)
textbook: Physics Part I and Part II (NCERT, rationalised edition)
session: 2026-27
mnemonic_count: 27
last_written: 2026-10-11
---

# Ladakh Class 11 (Science PCM) — Physics (042) — Complete Study Notes
*Based on the syllabus in `../LA_Class-11_Science-PCM.md` §3.1 · Textbook: Physics Part I and Part II (NCERT, rationalised edition) · Ladakh follows the CBSE/NCERT curriculum. Theory 70 marks (3 h) + Practical 30 marks.*

## How to use these notes
Units I–X follow the syllabus order. Each sub-topic has a Definition, Key facts, Formulas (symbols and SI units), a Worked example, Common errors, and a 🧠 mnemonic wherever there is a list or sequence. A Ladakh local note and the Practical component have their own sections. All mnemonics are collected in the Master List at the end. Unless stated, g = 9.8 m s⁻² (use 10 m s⁻² only if the question says so).

> ⚠️ Unverified — the exact internal mark split within Units VI–IX (20 marks combined) is not published in the Ladakh syllabus file; the combined figures are used (Units I–III = 23, IV–V = 17, VI–IX = 20, X = 10).

---

## Unit I — Physical World and Measurement

### 1.1 SI units

**Definition.** The **SI (Système International)** is the internationally agreed system of units with seven base units from which all other units are derived.

**Key facts**
1. Base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. Two supplementary (dimensionless) units: radian (rad) for plane angle, steradian (sr) for solid angle.
3. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².
4. Since 2019 the SI is defined by fixing exact values of constants (e.g. c = 299 792 458 m s⁻¹, h = 6.62607015 × 10⁻³⁴ J s).

**Worked example.** Convert 72 km h⁻¹ to m s⁻¹: 72 × 1000 m / 3600 s = 20 m s⁻¹.

**Common errors.** Writing gram as the SI base unit of mass (it is kilogram); writing "Kg" or "KM" (symbols are kg, km).

> **🧠 Mnemonic — Seven SI base quantities**
> **"Large Muscles Take A Kick More Clearly"**
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> A — Ampere (electric current)
> K — Kelvin (temperature)
> M — Mole (amount of substance)
> C — Candela (luminous intensity)
> *Why it sticks:* a sporty image whose initials follow the standard listing order.

### 1.2 Fundamental and derived units

**Definition.** **Fundamental (base) units** are independent units of the base quantities; **derived units** are combinations of base units obtained from a defining relation.

**Key facts**
1. Derived examples: velocity m s⁻¹; force newton N = kg m s⁻²; energy joule J = kg m² s⁻²; power watt W = J s⁻¹; pressure pascal Pa = N m⁻².
2. Systems: CGS (cm, g, s), FPS, MKS; SI is the modern extension of MKS.
3. Conversion: 1 N = 10⁵ dyne; 1 J = 10⁷ erg.

**Worked example.** Express 1 J in CGS: 1 kg m² s⁻² = 10³ g × 10⁴ cm² s⁻² = 10⁷ g cm² s⁻² = 10⁷ erg.

**Common errors.** Treating newton as a base unit; mixing CGS and SI values in one equation.

### 1.3 Least count, accuracy and precision

**Definition.** **Least count** is the smallest value that an instrument can measure. **Accuracy** is closeness of a measurement to the true value; **precision** is closeness of repeated measurements to each other (resolution of the instrument).

**Key facts**
1. Metre scale least count = 1 mm. Vernier callipers: LC = 1 MSD − 1 VSD = (value of 1 MSD)/(number of VSD). Screw gauge: LC = pitch / number of circular-scale divisions.
2. A measurement can be precise yet inaccurate (systematic error present).
3. Reducing least count increases precision.

**Worked example.** Screw gauge with pitch 1 mm and 100 circular divisions: LC = 1 mm / 100 = 0.01 mm. Vernier with 1 MSD = 1 mm and 10 VSD = 9 MSD: LC = 1 mm / 10 = 0.1 mm.

**Common errors.** Using accuracy and precision as synonyms; ignoring zero error when reading.

### 1.4 Errors and error propagation

**Definition.** **Error** is the difference between measured and true value. **Absolute error** Δa = |a_mean − a_i|; **relative error** = Δa_mean / a_mean; **percentage error** = (Δa_mean / a_mean) × 100 %.

**Key facts**
1. Systematic errors (instrumental, personal, procedural, zero error) have a definite direction; random errors vary unpredictably.
2. Mean absolute error Δa_mean = (Σ|Δa_i|)/n.
3. Sum or difference Z = A ± B: ΔZ = ΔA + ΔB.
4. Product or quotient Z = A × B or A/B: ΔZ/Z = ΔA/A + ΔB/B.
5. Power Z = Aᵖ Bᵠ / Cʳ: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C).

**Worked example.** Density ρ = m/V with m = 5.0 ± 0.1 g and V = 2.0 ± 0.1 cm³. Relative error = 0.1/5.0 + 0.1/2.0 = 0.02 + 0.05 = 0.07, i.e. 7 %. ρ = 2.5 g cm⁻³ ± 7 % = 2.5 ± 0.18 g cm⁻³.

**Common errors.** Subtracting errors for a difference (errors always add); forgetting that a power multiplies the relative error.

> **🧠 Mnemonic — Error propagation rules**
> **"Add the absolutes, add the relatives with powers"**
> Sum/difference — add absolute errors
> Product/quotient — add relative (fractional) errors
> Power — multiply relative error by the index
> *Why it sticks:* errors never cancel; they only pile up.

### 1.5 Significant figures

**Definition.** **Significant figures** are all reliably known digits plus the first uncertain digit in a measured value.

**Key facts**
1. All non-zero digits are significant. Zeros between non-zero digits are significant. Leading zeros are not (0.0042 has 2). Trailing zeros after a decimal point are significant (4.200 has 4).
2. Trailing zeros in a number without a decimal point are ambiguous; use scientific notation (4.2 × 10³ has 2).
3. Multiplication/division: result has as many significant figures as the factor with the fewest.
4. Addition/subtraction: result has as many decimal places as the term with the fewest decimal places.
5. Rounding: drop digit < 5; raise if > 5; if exactly 5 make the preceding digit even.

**Worked example.** 12.5 × 1.2 = 15 (2 s.f.). 12.35 + 1.2 = 13.55 → 13.6? Fewest decimals is 1, so 13.6 (digit 5 after 5 → preceding digit 5 is odd, so rounds up to 13.6).

**Common errors.** Counting leading zeros; rounding intermediate steps too early.

> **🧠 Mnemonic — Significant-figure rules**
> **NCLT**
> N — Non-zero digits always count
> C — Captive zeros (between digits) count
> L — Leading zeros do not count
> T — Trailing zeros count only after a decimal point
> *Why it sticks:* "No Counting Leading Trash" removes the zeros that do not count.

### 1.6 Dimensional analysis and its applications

**Definition.** The **dimensions** of a physical quantity are the powers to which base quantities must be raised to represent it, written [M^a L^b T^c].

**Key facts**
1. Dimensions: velocity [LT⁻¹]; acceleration [LT⁻²]; force [MLT⁻²]; work/energy [ML²T⁻²]; power [ML²T⁻³]; pressure [ML⁻¹T⁻²]; momentum [MLT⁻¹]; impulse [MLT⁻¹]; density [ML⁻³]; gravitational constant G [M⁻¹L³T⁻²]; surface tension [MT⁻²]; coefficient of viscosity [ML⁻¹T⁻¹]; Planck's constant [ML²T⁻¹]; angle, strain, refractive index dimensionless.
2. **Principle of homogeneity:** every term in a correct equation has the same dimensions.
3. Applications: (a) check correctness of an equation; (b) convert units from one system to another; (c) derive a relation between quantities.
4. Limitations: cannot fix dimensionless constants (½, 2π); fails for sums such as trigonometric/exponential arguments; cannot handle a quantity depending on more than three others uniquely.

**Worked example.** Derive the period T of a simple pendulum assuming T ∝ lᵃ mᵇ gᶜ. [T] = [L]ᵃ[M]ᵇ[LT⁻²]ᶜ → M: b = 0; L: a + c = 0; T: −2c = 1 → c = −½, a = ½. So T = k √(l/g), with k = 2π found by experiment.

**Common errors.** Saying dimensional analysis proves an equation is correct (it only shows it can be correct); forgetting that constants like π are dimensionless.

> **🧠 Mnemonic — Dimensions of common quantities**
> **"F = MLT⁻², E = ML²T⁻², P = ML⁻¹T⁻² "**
> F — Force [MLT⁻²]
> W/E — Work/Energy [ML²T⁻²]
> P — Pressure [ML⁻¹T⁻²] (force per area: lose one L)
> *Why it sticks:* pressure is force ÷ L², energy is force × L — move the L power up or down.

---

## Unit II — Kinematics

### 2.1 Frame of reference

**Definition.** A **frame of reference** is a coordinate system (with a clock) relative to which the position of a body is specified.

**Key facts**
1. Rest and motion are relative; they depend on the chosen frame.
2. Inertial frame: a frame in which Newton's first law holds (non-accelerating). Non-inertial: accelerating frame (pseudo forces appear).
3. For one-dimensional motion choose an origin and a positive direction; displacement is a signed quantity.

**Worked example.** A passenger in a train moving at 20 m s⁻¹ is at rest relative to the train but moves at 20 m s⁻¹ relative to the platform.

**Common errors.** Treating the Earth as perfectly inertial for all problems (it is nearly so for short, small-scale motion).

### 2.2 Position–time graph

**Definition.** A **position–time (x–t) graph** plots position on the vertical axis against time on the horizontal axis.

**Key facts**
1. Slope of x–t graph = velocity (instantaneous velocity = slope of tangent).
2. Straight line: constant velocity; horizontal line: body at rest; curved line: acceleration.
3. Upward-curving parabola: positive acceleration; downward-curving: negative acceleration.
4. Slope of the v–t graph = acceleration; area under v–t graph = displacement; area under a–t graph = change in velocity.

**Worked example.** x changes from 4 m at t = 2 s to 16 m at t = 6 s along a straight line: v = (16 − 4)/(6 − 2) = 3 m s⁻¹.

**Common errors.** Reading a position–time graph as the path of the body; confusing slope (velocity) with the value of x.

### 2.3 Speed and velocity

**Definition.** **Speed** = total path length / time (scalar). **Velocity** = displacement / time (vector).

**Key facts**
1. Average speed = total distance / total time; average velocity v̄ = Δx/Δt.
2. Speed ≥ |velocity|; they are equal for straight-line motion without reversal.
3. SI unit m s⁻¹; dimensions [LT⁻¹].

**Worked example.** A runner goes round a 400 m circular track in 80 s. Average speed = 400/80 = 5 m s⁻¹; average velocity = 0 (displacement zero).

**Common errors.** Saying average speed equals the mean of the two speeds for unequal distances/times.

### 2.4 Uniform and non-uniform motion

**Definition.** Motion is **uniform** if equal displacements occur in equal intervals of time (constant velocity); otherwise **non-uniform**.

**Key facts**
1. Uniform motion: zero acceleration; x–t graph is a straight line.
2. Non-uniform: velocity changes in magnitude and/or direction.
3. Uniform circular motion has constant speed but non-uniform velocity (direction changes).

**Worked example.** A car covers 30 m, 30 m, 30 m in successive 3 s intervals: uniform motion with v = 10 m s⁻¹.

**Common errors.** Calling constant speed on a curve "uniform motion" in the vector sense.

### 2.5 Average speed and instantaneous velocity

**Definition.** **Instantaneous velocity** v = lim(Δt→0) Δx/Δt = dx/dt. **Instantaneous acceleration** a = dv/dt.

**Key facts**
1. Average speed over a trip = total distance / total time.
2. If a body covers equal distances at speeds v₁ and v₂: v_avg = 2v₁v₂/(v₁ + v₂) (harmonic mean). If equal times: v_avg = (v₁ + v₂)/2.

**Worked example.** A car goes 60 km at 30 km h⁻¹ and returns at 60 km h⁻¹. Time = 2 h + 1 h = 3 h; average speed = 120/3 = 40 km h⁻¹ (= 2·30·60/90).

**Common errors.** Taking the arithmetic mean (45 km h⁻¹) for equal distances.

### 2.6 Uniformly accelerated motion and its equations

**Definition.** Motion with **constant acceleration** a along a straight line.

**Key facts / formulas** (u = initial velocity, v = final velocity, a = acceleration in m s⁻², t = time in s, s = displacement in m)
1. v = u + at
2. s = ut + ½at²
3. v² = u² + 2as
4. s_nth = u + a(2n − 1)/2 (displacement in the n-th second)
5. s = ½(u + v)t
6. Free fall: a = g = 9.8 m s⁻² downward; sign convention must be fixed first.
7. Valid only when a is constant.

**Worked example.** A ball is thrown upward at 19.6 m s⁻¹. Max height: v² = u² − 2gh → 0 = 19.6² − 2(9.8)h → h = 384.16/19.6 = 19.6 m. Time to top: t = u/g = 2 s; total flight 4 s.

**Common errors.** Mixing signs (g negative when up is positive); using the equations when acceleration varies.

> **🧠 Mnemonic — Equations of motion (SUVAT)**
> **SUVAT**
> S — Displacement (s)
> U — Initial velocity (u)
> V — Final velocity (v)
> A — Acceleration (a)
> T — Time (t)
> *Why it sticks:* each equation omits exactly one SUVAT variable — pick the one you are not given or asked for.

### 2.7 Relative velocity

**Definition.** The **relative velocity** of A with respect to B is v_AB = v_A − v_B (vectors, same frame).

**Key facts**
1. v_BA = −v_AB.
2. Same direction: speeds subtract; opposite directions: speeds add (1-D).
3. River crossing: boat speed relative to water v_b, river speed v_r. Shortest path: head upstream at sin θ = v_r/v_b to the normal. Shortest time: head perpendicular to flow, t = d/v_b, drift = v_r t.
4. Rain-man problem: v_rm = v_r − v_m.

**Worked example.** A boat with v_b = 5 m s⁻¹ crosses a 200 m wide river flowing at 3 m s⁻¹, heading perpendicular. t = 200/5 = 40 s; drift = 3 × 40 = 120 m.

**Common errors.** Subtracting velocities in the wrong order; ignoring directions when adding.

### 2.8 Scalars and vectors

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction and obeys the vector addition laws.

**Key facts**
1. Scalars: distance, speed, mass, time, energy, work, temperature, power. Vectors: displacement, velocity, acceleration, force, momentum, torque, angular momentum.
2. Equal vectors have the same magnitude and direction. Negative vector: same magnitude, opposite direction.
3. Multiplying a vector by a scalar changes its magnitude (and reverses the direction if negative).
4. Current and pressure have direction in a loose sense but are scalars (they do not add by the vector law).

**Worked example.** A man walks 3 m east then 4 m north: distance 7 m (scalar), displacement 5 m at tan⁻¹(4/3) ≈ 53° north of east.

**Common errors.** Calling electric current a vector because it has a direction.

### 2.9 Vector addition

**Definition.** Vectors add by the **triangle law** (head-to-tail) or **parallelogram law**.

**Key facts**
1. Resultant magnitude R = √(A² + B² + 2AB cos θ), θ = angle between A and B (tails together).
2. Direction: tan α = B sin θ / (A + B cos θ), α measured from A.
3. Maximum R = A + B (θ = 0°); minimum R = |A − B| (θ = 180°).
4. Subtraction: A − B = A + (−B); |A − B| = √(A² + B² − 2AB cos θ).
5. Commutative and associative.

**Worked example.** Forces 3 N and 4 N at 90°: R = √(9 + 16 + 0) = 5 N; tan α = 4/3, α = 53° from the 3 N force.

**Common errors.** Using −2AB cos θ for addition; using the angle between head-to-tail arrows instead of tail-to-tail.

### 2.10 Resolution of vectors

**Definition.** **Resolution** splits a vector into components along chosen axes.

**Key facts**
1. For A at angle θ to x-axis: Aₓ = A cos θ, A_y = A sin θ; A = √(Aₓ² + A_y²); tan θ = A_y/Aₓ.
2. Components add independently: Rₓ = ΣAₓ, R_y = ΣA_y.
3. On an incline of angle θ, weight mg resolves into mg sin θ (along) and mg cos θ (perpendicular).

**Worked example.** A 10 N force at 30° to the horizontal: Fₓ = 10 cos 30° = 8.66 N; F_y = 10 sin 30° = 5 N.

**Common errors.** Interchanging sin and cos when the angle is measured from the vertical.

### 2.11 Unit vectors

**Definition.** A **unit vector** has magnitude one and gives direction only: Â = A/|A|.

**Key facts**
1. i, j, k are unit vectors along x, y, z. A = Aₓi + A_y j + A_z k; |A| = √(Aₓ² + A_y² + A_z²).
2. Sum: (A + B) = (Aₓ + Bₓ)i + (A_y + B_y)j + (A_z + B_z)k.
3. Unit vectors are dimensionless.

**Worked example.** A = 3i + 4j: |A| = 5; Â = (3i + 4j)/5 = 0.6i + 0.8j.

**Common errors.** Forgetting to divide by magnitude; writing a unit with units attached.

### 2.12 Scalar (dot) product

**Definition.** **A·B = AB cos θ**, a scalar.

**Key facts**
1. A·B = AₓBₓ + A_yB_y + A_zB_z; commutative.
2. i·i = j·j = k·k = 1; i·j = j·k = k·i = 0.
3. Perpendicular vectors: A·B = 0. Work W = F·d; power P = F·v.
4. A·A = A².

**Worked example.** F = (2i + 3j) N and d = (4i + j) m: W = 8 + 3 = 11 J.

**Common errors.** Applying the dot product when direction of the result is needed.

### 2.13 Vector (cross) product

**Definition.** **A × B = AB sin θ n̂**, a vector perpendicular to both A and B (right-hand rule).

**Key facts**
1. A × B = −(B × A) (not commutative). A × A = 0.
2. i × j = k, j × k = i, k × i = j; reversed order gives a minus sign.
3. |A × B| = area of the parallelogram formed by A and B.
4. Uses: torque τ = r × F; angular momentum L = r × p; v = ω × r.

**Worked example.** A = 2i, B = 3j: A × B = 6(i × j) = 6k; magnitude 6.

**Common errors.** Ordering errors that flip the sign; using cos instead of sin.

> **🧠 Mnemonic — Dot vs cross product**
> **"DoT = Cos-Together; CroSS = Sin-Side"**
> Dot — scalar, cos θ, parallel parts multiply (work, power)
> Cross — vector, sin θ, perpendicular direction (torque, angular momentum)
> *Why it sticks:* "Cross is Sin-Side-ways" (sideways vector, perpendicular).

### 2.14 Projectile motion

**Definition.** A **projectile** moves under gravity alone after being launched with velocity u at angle θ above the horizontal.

**Key facts / formulas**
1. Horizontal: uₓ = u cos θ constant; vertical: u_y = u sin θ, a_y = −g.
2. Time of flight T = 2u sin θ / g.
3. Maximum height H = u² sin²θ / 2g.
4. Range R = u² sin 2θ / g; maximum at θ = 45°, R_max = u²/g. Complementary angles (θ, 90° − θ) give equal range.
5. Path: y = x tan θ − g x² / (2u² cos²θ) (parabola).
6. Horizontal projection from height h: T = √(2h/g), range = u√(2h/g).
7. H = R tan θ / 4; at the top velocity = u cos θ (horizontal).

**Worked example.** u = 20 m s⁻¹ at 30°, g = 10: T = 2(20)(0.5)/10 = 2 s; H = 400(0.25)/20 = 5 m; R = 400 sin 60°/10 = 34.6 m.

**Common errors.** Assuming the horizontal velocity changes; using R_max formula for any angle; taking velocity at the top as zero.

> **🧠 Mnemonic — Projectile formulas (T, H, R)**
> **"Two-Sin, Half-Sin², Sin-Two"**
> T = 2u sin θ / g — "two sin"
> H = u² sin²θ / 2g — "half sin-squared"
> R = u² sin 2θ / g — "sin two-theta"
> *Why it sticks:* the order of the words matches the order T, H, R.

### 2.15 Uniform circular motion

**Definition.** Motion of a body in a circle of radius r at constant speed v.

**Key facts / formulas**
1. Angular velocity ω = Δθ/Δt = 2π/T = 2πf (rad s⁻¹); v = ωr.
2. Centripetal acceleration a_c = v²/r = ω²r = 4π²r/T², directed towards the centre.
3. Velocity is tangential, direction continuously changes; speed constant.
4. Period T (s), frequency f = 1/T (Hz).

**Worked example.** A stone on a 0.5 m string makes 120 rpm: f = 2 Hz, ω = 4π = 12.57 rad s⁻¹, v = 6.28 m s⁻¹, a_c = ω²r = 158 × 0.5 = 79 m s⁻².

**Common errors.** Saying acceleration is zero because speed is constant; using rpm directly in ω = 2πf without converting to Hz.

---

## Unit III — Laws of Motion

### 3.1 Force and inertia

**Definition.** **Force** is a push or pull that changes (or tends to change) the state of rest or motion of a body. **Inertia** is the property of a body to resist any change in its state of rest or uniform motion.

**Key facts**
1. Mass is the measure of inertia; heavier bodies have greater inertia.
2. Types of inertia: of rest, of motion, of direction.
3. Net external force of zero implies no change in velocity.
4. Unit of force: newton (N) = kg m s⁻²; 1 kgf = 9.8 N.

**Worked example.** Passengers jerk forward when a bus brakes suddenly: the body's inertia of motion keeps it moving while the bus slows.

**Common errors.** Believing a force is needed to keep a body moving at constant velocity.

### 3.2 Newton's three laws of motion

**Definition.** **First:** a body continues in rest or uniform motion in a straight line unless acted on by a net external force. **Second:** the rate of change of momentum is proportional to the applied net force and takes place in its direction; F = dp/dt = ma (constant mass). **Third:** to every action there is an equal and opposite reaction; they act on different bodies.

**Key facts**
1. First law defines inertia and inertial frames; second law gives the measure of force; third law pairs forces.
2. In component form: Fₓ = maₓ, F_y = ma_y.
3. Action–reaction pairs act on different bodies and never cancel.
4. Apparent weight in a lift of acceleration a: upward N = m(g + a); downward N = m(g − a); free fall N = 0.

**Worked example.** A 50 kg person in a lift accelerating upward at 2 m s⁻²: N = 50(9.8 + 2) = 590 N; accelerating down at 2: N = 50(7.8) = 390 N.

**Common errors.** Cancelling action and reaction in a free-body diagram of a single body.

> **🧠 Mnemonic — Newton's laws**
> **"I-F-A"**
> I — Inertia (first law)
> F — F = ma (second law)
> A — Action–reaction (third law)
> *Why it sticks:* "IFA" read in order of the laws.

### 3.3 Momentum and impulse

**Definition.** **Linear momentum** p = mv (kg m s⁻¹). **Impulse** J = F Δt = Δp (N s), the area under the F–t graph.

**Key facts**
1. Momentum is a vector in the direction of velocity; [MLT⁻¹].
2. Impulse equals change in momentum; for variable force J = ∫F dt.
3. Kinetic energy and momentum: K = p²/2m.
4. Longer contact time reduces average force (cricket catching, airbags).

**Worked example.** A 0.15 kg ball approaches at 12 m s⁻¹ and returns at 8 m s⁻¹ in 0.02 s. Δp = 0.15(8 − (−12)) = 3.0 N s; F = 3.0/0.02 = 150 N.

**Common errors.** Not reversing the sign of the initial velocity on rebound.

### 3.4 Law of conservation of momentum

**Definition.** If the net external force on a system is zero, its total linear momentum remains constant.

**Key facts**
1. m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ for isolated collisions.
2. Applies to explosions and recoil: gun velocity v_g = −(m_b/M) v_b.
3. Follows from the second and third laws.
4. Rocket propulsion applies the same principle.

**Worked example.** A 2 kg gun fires a 20 g bullet at 300 m s⁻¹: 0 = 0.02(300) + 2v → v = −3 m s⁻¹ (recoil 3 m s⁻¹).

**Common errors.** Applying conservation while an external force (e.g. friction, gravity) is significant.

### 3.5 Equilibrium of concurrent forces

**Definition.** A body is in **equilibrium** under concurrent forces if the vector sum of the forces is zero: ΣF = 0.

**Key facts**
1. Components: ΣFₓ = 0 and ΣF_y = 0.
2. Three forces in equilibrium form a closed triangle; Lami's theorem: F₁/sin α = F₂/sin β = F₃/sin γ (α, β, γ opposite angles between forces).
3. Hanging mass on two strings: tension from resolving into components.

**Worked example.** A 10 kg mass hangs from two equal strings each at 30° to the horizontal: 2T sin 30° = mg → T = 98 N.

**Common errors.** Using the angle to the vertical in the sin–cos resolution without adjusting.

### 3.6 Static and kinetic friction

**Definition.** **Static friction** f_s opposes the tendency of relative motion between surfaces at rest; **kinetic friction** f_k opposes actual sliding.

**Key facts**
1. f_s ≤ μ_s N (limiting friction f_max = μ_s N); f_k = μ_k N; μ_k < μ_s.
2. N is the normal reaction; friction is independent of apparent contact area.
3. Angle of friction λ: tan λ = μ_s. Angle of repose α: tan α = μ_s (same value).
4. Block on incline begins to slide when tan θ = μ_s.

**Worked example.** A 10 kg block on a floor with μ_s = 0.5: f_max = 0.5 × 10 × 9.8 = 49 N. A 40 N push does not move it; static friction equals 40 N.

**Common errors.** Using f = μN for static friction below the limit; thinking friction always opposes motion (it can assist, e.g. walking).

### 3.7 Laws of friction

**Definition.** Statements describing sliding friction between dry surfaces.

**Key facts**
1. Friction acts tangent to the surfaces, opposing relative motion/tendency.
2. Limiting friction is proportional to normal reaction: f = μN.
3. Limiting friction is independent of the area of contact (for given N).
4. Kinetic friction is nearly independent of speed and less than static friction.
5. Depends on the nature of the surfaces (value of μ).

**Worked example.** A block of weight 20 N is pulled by 6 N at constant speed on a rough table: f_k = 6 N, μ_k = 6/20 = 0.3.

**Common errors.** Stating friction increases with area.

> **🧠 Mnemonic — Laws of friction**
> **"TANPS" (Tangent, Area, Normal, Parallel, Surfaces)**
> Tangential to surfaces
> A — independent of Area
> N — proportional to Normal reaction
> P — kinetic less than static (Peak at start)
> S — depends on Surface nature
> *Why it sticks:* a quick checklist to recite the five laws.

### 3.8 Rolling friction

**Definition.** **Rolling friction** is the resistance to the rolling of a body over a surface; it arises from small deformation of the surfaces.

**Key facts**
1. Rolling friction is much smaller than sliding friction (μ_r ≪ μ_k), hence wheels and ball bearings.
2. In pure rolling, the contact point is instantaneously at rest; static friction does not dissipate energy.
3. Rolling friction f_r = μ_r N/r in some treatments; NCERT only qualitatively says μ_r is small.

**Worked example.** Pulling a loaded cart on wheels needs far less force than dragging it on its base because μ_r ≪ μ_k.

**Common errors.** Confusing the friction needed for pure rolling (static) with sliding friction.

### 3.9 Dynamics of uniform circular motion — centripetal force

**Definition.** **Centripetal force** is the net inward force that keeps a body in circular motion: F_c = mv²/r = mω²r.

**Key facts**
1. Provided by tension, gravity, friction, normal reaction — not a new force.
2. Directed toward the centre; does no work (perpendicular to velocity).
3. Vertical circle: at the top T + mg = mv²/r (minimum v_top = √(gr)); at the bottom T − mg = mv²/r (minimum v_bottom = √(5gr)).

**Worked example.** A 0.5 kg stone on a 1 m string at 4 m s⁻¹ (horizontal): T = 0.5 × 16/1 = 8 N.

**Common errors.** Drawing centripetal force as an extra force on a free-body diagram; calling "centrifugal" a real force.

### 3.10 Vehicle on a level road

**Definition.** On a **level road** friction between tyres and road provides the centripetal force.

**Key facts**
1. Condition for no skidding: mv²/r ≤ μ_s mg → v_max = √(μ_s r g).
2. Independent of the mass of the vehicle.
3. On wet roads μ_s is less, so v_max falls.

**Worked example.** r = 50 m, μ_s = 0.6, g = 10: v_max = √(0.6 × 50 × 10) = √300 = 17.3 m s⁻¹ (62 km h⁻¹).

**Common errors.** Including the mass in v_max.

### 3.11 Vehicle on a banked road

**Definition.** A **banked road** is inclined inwards by angle θ so that a component of the normal reaction supplies part of the centripetal force.

**Key facts**
1. Without friction: tan θ = v²/(rg) at the design speed v₀ = √(rg tan θ).
2. With friction: v_max = √[rg (μ_s + tan θ)/(1 − μ_s tan θ)]; v_min = √[rg (tan θ − μ_s)/(1 + μ_s tan θ)] (when tan θ > μ_s).
3. Banking reduces tyre wear and reliance on friction.

**Worked example.** r = 100 m, v = 20 m s⁻¹, g = 10: tan θ = 400/1000 = 0.4, θ ≈ 21.8°.

**Common errors.** Using sin θ instead of tan θ in the design-speed relation.

> **🧠 Mnemonic — Where does centripetal force come from?**
> **"T-G-F-N"**
> T — Tension (stone on string)
> G — Gravity (satellites)
> F — Friction (level road)
> N — Normal-reaction component (banked road)
> *Why it sticks:* "Tell Great Friends Now" — which real force provides the inward pull.

---

## Unit IV — Work, Energy and Power

### 4.1 Work by a constant and variable force

**Definition.** **Work** done by a constant force F over displacement d is W = F·d = Fd cos θ (joule, J). For a variable force, W = ∫F·dx = area under the F–x graph.

**Key facts**
1. Work is a scalar: positive for 0° ≤ θ < 90°, zero at 90°, negative for θ > 90°.
2. Work done by friction is negative; by gravity is mgh (down) or −mgh (up).
3. Spring: W = ½kx² to stretch by x (k in N m⁻¹).
4. Dimensions [ML²T⁻²]; 1 J = 1 N m; 1 kWh = 3.6 × 10⁶ J.

**Worked example.** A 10 N force at 60° moves a body 5 m: W = 10 × 5 × cos 60° = 25 J. A variable force F = 3x N moves a body from x = 0 to 4 m: W = ∫3x dx = 1.5 × 16 = 24 J.

**Common errors.** Taking cos θ as the angle between force and horizontal when the displacement is along a slope; saying a carried suitcase moved horizontally has work done by the carrier (zero by the vertical lifting force).

### 4.2 Kinetic energy

**Definition.** **Kinetic energy** K = ½mv² (J), the energy possessed due to motion.

**Key facts**
1. K = p²/(2m); K ≥ 0 always.
2. Scalar; depends on frame of reference.
3. Doubling speed quadruples K; doubling mass doubles K.

**Worked example.** A 1000 kg car at 72 km h⁻¹ (20 m s⁻¹): K = ½ × 1000 × 400 = 2 × 10⁵ J.

**Common errors.** Forgetting to square v; using km h⁻¹ without converting.

### 4.3 Work–energy theorem

**Definition.** The **work done by the net force** on a body equals its change in kinetic energy: W_net = K_f − K_i = ½mv² − ½mu².

**Key facts**
1. Valid for constant and variable forces.
2. Includes all forces (friction, gravity, applied).
3. Stopping distance under constant braking force F: d = K/F = mv²/2F.

**Worked example.** A 1000 kg car at 20 m s⁻¹ stops with friction 5000 N: d = ½ × 1000 × 400 / 5000 = 40 m.

**Common errors.** Counting only the applied force and leaving out friction.

### 4.4 Power

**Definition.** **Power** is the rate of doing work: P = W/t; instantaneous P = F·v (watt, W = J s⁻¹).

**Key facts**
1. 1 horsepower = 746 W.
2. Average power = total work / total time; [ML²T⁻³].
3. Units of energy bill: kWh.

**Worked example.** A pump lifts 600 kg of water through 10 m in 1 minute: P = 600 × 9.8 × 10/60 = 980 W.

**Common errors.** Confusing kilowatt-hour (energy) with kilowatt (power).

### 4.5 Potential energy

**Definition.** **Potential energy** is the energy stored in a body due to its position or configuration. Gravitational: U = mgh near Earth; elastic: U = ½kx².

**Key facts**
1. Reference level of zero is arbitrary; changes in U matter.
2. Force from potential energy: F = −dU/dx.
3. Defined only for conservative forces.

**Worked example.** A 2 kg book raised 1.5 m: U = 2 × 9.8 × 1.5 = 29.4 J.

**Common errors.** Using h from the wrong reference level; applying PE to friction.

### 4.6 Conservative forces

**Definition.** A force is **conservative** if the work done by it in moving a body between two points is independent of path, or equivalently, zero over a closed path.

**Key facts**
1. Conservative: gravity, spring force, electrostatic force. Non-conservative: friction, air drag, viscous force.
2. For a conservative force W = −ΔU.
3. A potential energy can be defined for conservative forces only.

**Worked example.** Lifting a 5 kg mass 2 m directly or via a slope gives the same gravitational work, 98 J, against gravity.

**Common errors.** Calling friction conservative because it is constant.

> **🧠 Mnemonic — Conservative forces**
> **"GES conserve; FAV do not"**
> G — Gravity, E — Electrostatic, S — Spring (conservative)
> F — Friction, A — Air drag, V — Viscous (non-conservative)
> *Why it sticks:* path-independent forces are the "GES"; losses are "FAV".

### 4.7 Conservation of mechanical energy

**Definition.** When only conservative forces do work, the total mechanical energy K + U remains constant.

**Key facts**
1. ½mv² + mgh = constant (free fall); ½mv² + ½kx² = constant (spring).
2. Speed after falling h from rest: v = √(2gh).
3. With friction, mechanical energy decreases; total energy is still conserved.
4. Vertical-circle minimum speed at the bottom √(5gr) follows from this.

**Worked example.** A pendulum bob released from 0.2 m above its lowest point: v = √(2 × 9.8 × 0.2) = 1.98 m s⁻¹.

**Common errors.** Using conservation of mechanical energy when friction acts.

### 4.8 Elastic and inelastic collisions in one dimension

**Definition.** In an **elastic collision**, both momentum and kinetic energy are conserved; in an **inelastic collision**, momentum is conserved but kinetic energy is not. A **perfectly inelastic** collision has the bodies stick together.

**Key facts**
1. Elastic 1-D: v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂); v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁ + m₂).
2. Equal masses exchange velocities; relative speed of separation = relative speed of approach.
3. Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁ + m₂).
4. Coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂); e = 1 elastic, 0 perfectly inelastic. Ball dropped from h bouncing to h′: e = √(h′/h).

**Worked example.** A 2 kg block at 6 m s⁻¹ hits a stationary 4 kg block and they stick: v = 12/6 = 2 m s⁻¹; K lost = ½ × 2 × 36 − ½ × 6 × 4 = 36 − 12 = 24 J.

**Common errors.** Conserving KE in an inelastic collision; forgetting that momentum is always conserved.

> **🧠 Mnemonic — Types of collision**
> **EIP**
> E — Elastic: momentum and KE conserved
> I — Inelastic: momentum conserved, KE lost
> P — Perfectly inelastic: bodies stick (maximum KE loss)
> *Why it sticks:* "E-I-P" runs from e = 1 down to e = 0.

### 4.9 Elastic and inelastic collisions in two dimensions

**Definition.** In a **two-dimensional collision** the bodies move off at angles; momentum is conserved separately along x and y.

**Key facts**
1. m₁u₁ = m₁v₁ cos θ₁ + m₂v₂ cos θ₂ (x); 0 = m₁v₁ sin θ₁ − m₂v₂ sin θ₂ (y).
2. For an elastic collision also ½m₁u₁² = ½m₁v₁² + ½m₂v₂².
3. Equal masses (elastic, target at rest): the two bodies move off at 90° to each other.

**Worked example.** Equal masses, target at rest, elastic: if the first ball deflects 30°, the second goes at 60° on the other side (angles sum to 90°).

**Common errors.** Adding momenta as scalars; assuming the 90° rule for unequal masses.

---

## Unit V — Motion of System of Particles and Rigid Body

### 5.1 Centre of mass

**Definition.** The **centre of mass** (CM) is the point at which the entire mass of a system can be taken to be concentrated for describing translation: R = Σmᵢrᵢ / Σmᵢ.

**Key facts**
1. Two particles on a line: x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).
2. Uniform bodies: CM at the geometric centre (rod, ring, disc, sphere).
3. CM may lie outside the body (ring, hollow shell).
4. Semicircular ring: 2R/π from centre; semicircular disc: 4R/3π; solid hemisphere: 3R/8 (from the flat face centre).

**Worked example.** Masses 2 kg at x = 0 and 3 kg at x = 5 m: x_cm = (0 + 15)/5 = 3 m.

**Common errors.** Using geometric centre for a non-uniform body.

### 5.2 Momentum conservation and centre-of-mass motion

**Definition.** The CM moves as if all mass were concentrated there and the total external force acted on it: M a_cm = F_ext.

**Key facts**
1. Total momentum P = M v_cm; if F_ext = 0, v_cm is constant.
2. Internal forces (explosion, collision) do not alter CM motion.
3. A shell exploding in flight: CM continues the original parabola.

**Worked example.** Two 1 kg masses start at rest at 0 and 4 m and attract: they meet at the CM, 2 m.

**Common errors.** Believing internal forces can shift the CM.

### 5.3 Moment of a force and torque

**Definition.** **Torque** τ = r × F, magnitude rF sin θ = F × perpendicular distance (N m).

**Key facts**
1. Direction by the right-hand rule; τ = dL/dt.
2. Zero when the force passes through the axis or is parallel to r.
3. Couple: two equal opposite forces; torque = F × d.
4. Dimensions [ML²T⁻²] same as energy but torque is a vector.

**Worked example.** A 20 N force at 30° to a 0.5 m spanner: τ = 0.5 × 20 × sin 30° = 5 N m.

**Common errors.** Using the lever arm along the force rather than perpendicular.

### 5.4 Angular momentum and its conservation

**Definition.** **Angular momentum** L = r × p, magnitude mvr sin θ; for rigid rotation L = Iω (kg m² s⁻¹).

**Key facts**
1. τ_ext = dL/dt; if τ_ext = 0, L is conserved.
2. Skater pulls arms in: I decreases, ω increases (I₁ω₁ = I₂ω₂).
3. Kepler's second law is conservation of L.

**Worked example.** A skater: I = 4 kg m², ω = 2 rad s⁻¹; arms in I = 2 → ω = 4 rad s⁻¹.

**Common errors.** Assuming kinetic energy stays constant when L is conserved (it rises).

### 5.5 Equilibrium of rigid bodies

**Definition.** A rigid body is in **equilibrium** if ΣF = 0 (translation) and Στ = 0 (rotation).

**Key facts**
1. Principle of moments: clockwise moments = anticlockwise moments about any point.
2. Centre of gravity coincides with CM in uniform gravity.
3. Stable equilibrium if CM lowest/raised on displacement returns.

**Worked example.** A 2 m uniform plank, 10 kg, supported at 0.5 m and 1.5 m: each support carries 49 N.

**Common errors.** Taking moments about different points inconsistently.

### 5.6 Moment of inertia and radius of gyration

**Definition.** **Moment of inertia** I = Σmᵢrᵢ² (kg m²), the rotational analogue of mass. **Radius of gyration** k: I = Mk².

**Key facts**
1. Ring (axis through centre perpendicular): MR²; disc: ½MR²; solid sphere: (2/5)MR²; hollow sphere: (2/3)MR²; rod about centre: ML²/12; rod about end: ML²/3.
2. Depends on axis, mass distribution.
3. k = √(I/M).

**Worked example.** A disc M = 2 kg, R = 0.5 m: I = ½ × 2 × 0.25 = 0.25 kg m²; k = R/√2 = 0.354 m.

**Common errors.** Using I about the wrong axis.

> **🧠 Mnemonic — Moment of inertia coefficients**
> **"Ring 1, Disc ½, Solid sphere 2/5, Hollow 2/3, Rod 1/12"**
> R — Ring MR²
> D — Disc ½MR²
> S — Solid sphere 2/5 MR²
> H — Hollow sphere 2/3 MR²
> R — Rod ML²/12
> *Why it sticks:* "Real Dogs Sleep Happily, Resting" — the coefficients fall as mass moves closer to the axis.

### 5.7 Parallel and perpendicular axis theorems

**Definition.** **Parallel axis:** I = I_cm + Md², d = distance between parallel axes. **Perpendicular axis:** for a planar body, I_z = I_x + I_y.

**Key facts**
1. Parallel axis works for any body; I_cm is the smallest.
2. Perpendicular axis: planar (flat) laminae only; the axes meet at a point in the plane.
3. Disc about diameter: ¼MR² (from I_z = ½MR² = 2I_d).

**Worked example.** A rod M, L about its end: I = ML²/12 + M(L/2)² = ML²/3.

**Common errors.** Applying the perpendicular axis theorem to a solid 3-D body.

### 5.8 Equations of rotational motion and comparison with linear motion

**Definition.** For constant angular acceleration α: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.

**Key facts**
1. Linear ↔ rotational: x ↔ θ; v ↔ ω; a ↔ α; m ↔ I; F ↔ τ; p ↔ L; F = ma ↔ τ = Iα; K = ½mv² ↔ K = ½Iω²; P = Fv ↔ P = τω.
2. v = rω; a_t = rα.
3. Rolling without slipping: K = ½Mv² + ½Iω²; v_cm = Rω. Acceleration on an incline a = g sin θ / (1 + I/MR²).

**Worked example.** A wheel from rest with α = 2 rad s⁻² for 5 s: ω = 10 rad s⁻¹, θ = ½ × 2 × 25 = 25 rad.

**Common errors.** Using degrees instead of radians.

> **🧠 Mnemonic — Linear to rotational mapping**
> **"x-v-a-m-F-p → θ-ω-α-I-τ-L"**
> x→θ, v→ω, a→α, m→I, F→τ, p→L
> *Why it sticks:* "Every Linear letter has a Greek twin" in the same order.

---

## Unit VI — Gravitation

### 6.1 Kepler's laws

**Definition.** **Law of orbits:** planets move in ellipses with the Sun at one focus. **Law of areas:** the line joining planet and Sun sweeps equal areas in equal times (areal velocity constant). **Law of periods:** T² ∝ a³ (a = semi-major axis).

**Key facts**
1. Law of areas = conservation of angular momentum; planet is fastest at perihelion.
2. T² = (4π²/GM)a³.
3. For two planets: (T₁/T₂)² = (a₁/a₂)³.

**Worked example.** A planet orbits at 4 times Earth's distance: T = 4^1.5 = 8 years.

**Common errors.** Saying the Sun is at the centre of the ellipse (it is at a focus).

> **🧠 Mnemonic — Kepler's three laws**
> **"O-A-P"**
> O — Orbits (ellipse, Sun at focus)
> A — Areas (equal areas in equal times)
> P — Periods (T² ∝ a³)
> *Why it sticks:* "Orbit, Area, Period" — read in the order of laws 1, 2, 3.

### 6.2 Universal law of gravitation

**Definition.** Every particle attracts every other with a force F = G m₁m₂/r², where G = 6.67 × 10⁻¹¹ N m² kg⁻².

**Key facts**
1. Attractive, central, conservative; acts along the line joining the masses.
2. Obeys Newton's third law; independent of the medium.
3. G is universal; dimensions [M⁻¹L³T⁻²].
4. Force is much larger for planetary masses than lab masses (G is small).

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67 × 10⁻¹¹ N.

**Common errors.** Using the surface-to-surface distance instead of centre-to-centre.

### 6.3 Acceleration due to gravity

**Definition.** **g** is the acceleration of a freely falling body near Earth: g = GM/R² (≈ 9.8 m s⁻²).

**Key facts**
1. M_E = 5.98 × 10²⁴ kg, R_E = 6.37 × 10⁶ m.
2. g is independent of the falling mass; g varies with height, depth, latitude, rotation.
3. At the equator g is a little less than at the poles because of Earth's rotation and bulge.
4. g_lat = g − ω²R cos²λ.

**Worked example.** g = (6.67 × 10⁻¹¹)(5.98 × 10²⁴)/(6.37 × 10⁶)² = 9.83 m s⁻².

**Common errors.** Confusing G (universal constant) with g (local acceleration).

### 6.4 Variation of g with altitude

**Definition.** At height h above the surface, g_h = GM/(R + h)² = g (R/(R + h))².

**Key facts**
1. For h ≪ R: g_h ≈ g(1 − 2h/R).
2. g decreases with height (inverse square).

**Worked example.** At h = 3200 km (R = 6400 km): g_h = g (6400/9600)² = (4/9)g ≈ 4.36 m s⁻².

**Common errors.** Using 1 − h/R (that is for depth).

### 6.5 Variation of g with depth

**Definition.** At depth d, g_d = g (1 − d/R).

**Key facts**
1. Zero at the centre of Earth; maximum at the surface (for uniform density).
2. Linear variation inside; inverse-square outside.

**Worked example.** At d = R/2: g_d = g/2 = 4.9 m s⁻².

**Common errors.** Applying 1 − 2d/R.

### 6.6 Gravitational potential energy and potential

**Definition.** **Gravitational potential** V = −GM/r (J kg⁻¹): work done per unit mass in bringing a mass from infinity. **Potential energy** U = −GMm/r (J).

**Key facts**
1. Negative (bound system); zero at infinity.
2. Near surface, ΔU = mgh. Total energy of a satellite E = −GMm/2r.
3. g = −dV/dr.

**Worked example.** U on Earth's surface for 1 kg: −GM/R = −6.25 × 10⁷ J.

**Common errors.** Treating the U = mgh formula as valid at large heights.

### 6.7 Escape velocity

**Definition.** The minimum speed to escape a planet's gravity: v_e = √(2GM/R) = √(2gR).

**Key facts**
1. Earth: 11.2 km s⁻¹; independent of the mass of the escaping body and of direction (ignoring air).
2. Moon: 2.4 km s⁻¹ (hence no atmosphere); v_e = √2 v_o.
3. Total energy at escape = 0.

**Worked example.** √(2 × 9.8 × 6.4 × 10⁶) = 1.12 × 10⁴ m s⁻¹.

**Common errors.** Believing heavier bodies need greater escape speed.

### 6.8 Orbital velocity

**Definition.** Speed of a satellite in a circular orbit radius r: v_o = √(GM/r); near the surface v_o = √(gR) ≈ 7.9 km s⁻¹.

**Key facts**
1. T = 2π√(r³/GM); ≈ 84 min near the surface.
2. Higher orbit → smaller speed, longer period.
3. K = GMm/2r; U = −GMm/r; E = −K.

**Worked example.** For r = 4R: v_o = 7.9/2 = 3.95 km s⁻¹.

**Common errors.** Saying satellites at greater height move faster.

### 6.9 Geostationary satellites

**Definition.** A satellite with period 24 h, orbiting from west to east in the equatorial plane, so it appears fixed over a point on Earth.

**Key facts**
1. Height ≈ 35 800 km above the surface (orbit radius ≈ 42 000 km); speed ≈ 3.1 km s⁻¹.
2. Uses: communication, weather, broadcasting.
3. Polar satellites orbit at ≈ 800 km for remote sensing.
4. Conditions: period 24 h, equatorial, west-to-east, same angular speed as Earth.

**Worked example.** T = 2π√(r³/GM); r = 4.2 × 10⁷ m gives T ≈ 86 000 s ≈ 24 h.

**Common errors.** Putting a geostationary satellite over a non-equatorial latitude.

> **🧠 Mnemonic — Geostationary conditions**
> **"E-W-24"**
> E — Equatorial plane
> W — West to east
> 24 — Period 24 h
> *Why it sticks:* the three conditions in a short tag.

---

## Unit VII — Properties of Bulk Matter

### 7.1 Elastic behaviour

**Definition.** **Elasticity** is the property by which a body regains its original shape and size after the deforming force is removed.

**Key facts**
1. Elastic limit: maximum stress for complete recovery.
2. Perfectly elastic (quartz) vs plastic (putty).
3. Steel is more elastic than rubber (greater restoring stress for given strain).

**Worked example.** A steel wire stretched slightly returns; stretched beyond the elastic limit it remains permanently extended.

**Common errors.** Equating "more stretch" with "more elastic".

### 7.2 Stress–strain relationship

**Definition.** **Stress** = restoring force / area (N m⁻² = Pa); **strain** = change in dimension / original dimension (dimensionless).

**Key facts**
1. Types: longitudinal (tensile/compressive), volumetric, shearing.
2. Stress–strain curve: proportional limit → elastic limit → yield point → plastic region → ultimate strength → fracture.
3. Strain energy per unit volume u = ½ × stress × strain.
4. Ductile (copper) vs brittle (glass) materials.

**Worked example.** 100 N force on a wire of area 1 mm²: stress = 100/10⁻⁶ = 10⁸ Pa.

**Common errors.** Giving units to strain.

> **🧠 Mnemonic — Stress–strain curve regions**
> **"People Eat Yams, Pluck Ugly Fruit"**
> P — Proportional limit
> E — Elastic limit
> Y — Yield point
> P — Plastic region
> U — Ultimate tensile strength
> F — Fracture
> *Why it sticks:* matches the order along the curve.

### 7.3 Hooke's law

**Definition.** Within the elastic (proportional) limit, stress ∝ strain; stress/strain = modulus of elasticity.

**Key facts**
1. For a spring F = −kx.
2. Modulus depends on material, not dimensions.
3. Spring constant k of wire: YA/L.

**Worked example.** A wire stretches 1 mm for 10 N; for 20 N (within limit) 2 mm.

**Common errors.** Using Hooke's law beyond the proportional limit.

### 7.4 Young's modulus, bulk modulus and shear modulus

**Definition.** **Young's modulus** Y = (F/A)/(ΔL/L). **Bulk modulus** B = −p/(ΔV/V) (compressibility = 1/B). **Shear modulus** η = (F/A)/θ.

**Key facts**
1. Units Pa. Gases and liquids have bulk modulus only; no shear modulus.
2. Y for steel ≈ 2 × 10¹¹ Pa; extension ΔL = FL/AY.
3. Poisson's ratio = lateral strain / longitudinal strain.

**Worked example.** Steel wire L = 2 m, A = 1 mm², F = 100 N, Y = 2 × 10¹¹: ΔL = 100 × 2/(10⁻⁶ × 2 × 10¹¹) = 1 × 10⁻³ m = 1 mm.

**Common errors.** Using diameter instead of area; mixing mm² and m².

> **🧠 Mnemonic — Three elastic moduli**
> **Y-B-S**
> Y — Young's: change in length (longitudinal)
> B — Bulk: change in volume (hydrostatic)
> S — Shear: change in shape (tangential)
> *Why it sticks:* "Yes, Be Sure" — length, volume, shape.

### 7.5 Pressure due to a fluid column

**Definition.** Pressure at depth h: P = P₀ + ρgh (Pa); gauge pressure = ρgh.

**Key facts**
1. Depends on depth, density, g – not on shape or area (hydrostatic paradox).
2. At same level in a fluid, pressure is the same.
3. Atmospheric pressure: 1.013 × 10⁵ Pa = 76 cm Hg; barometer.

**Worked example.** At 10 m depth in water: P = 1.013 × 10⁵ + 1000 × 9.8 × 10 = 1.99 × 10⁵ Pa.

**Common errors.** Forgetting atmospheric pressure in absolute pressure.

### 7.6 Pascal's law and applications

**Definition.** Pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the walls.

**Key facts**
1. Hydraulic lift: F₂ = F₁(A₂/A₁); work in = work out.
2. Applications: hydraulic jack, brakes, press.

**Worked example.** F₁ = 100 N on A₁ = 5 cm²; A₂ = 500 cm²: F₂ = 10 000 N.

**Common errors.** Believing the machine gives energy gain.

### 7.7 Viscosity

**Definition.** **Viscosity** is internal friction in a fluid: F = ηA(dv/dx), η = coefficient of viscosity (Pa s; poise = 0.1 Pa s).

**Key facts**
1. Liquids: η falls with temperature; gases: η rises.
2. Dimensions [ML⁻¹T⁻¹].
3. Honey has higher η than water.

**Worked example.** Plate of area 0.1 m² moving at 0.5 m s⁻¹ over a 1 mm film with η = 0.1 Pa s: F = 0.1 × 0.1 × 0.5/10⁻³ = 5 N.

**Common errors.** Saying viscosity of liquids rises on heating.

### 7.8 Stokes' law

**Definition.** Viscous drag on a small sphere of radius r moving at speed v: F = 6πηrv.

**Key facts**
1. Valid for small spheres at low speed (laminar).
2. Drag ∝ radius, speed, η.

**Worked example.** r = 1 mm, v = 0.1 m s⁻¹, η = 1 Pa s: F = 6π(1)(10⁻³)(0.1) = 1.9 × 10⁻³ N.

**Common errors.** Using r² or v² dependence.

### 7.9 Terminal velocity

**Definition.** The constant speed attained when weight = buoyancy + viscous drag: v_t = 2r²(ρ − σ)g / 9η.

**Key facts**
1. v_t ∝ r²; rain drops reach a steady speed.
2. ρ = sphere density; σ = fluid density. If ρ < σ the body rises.

**Worked example.** Steel ball r = 1 mm in oil (η = 0.2 Pa s, σ = 900): v_t = 2(10⁻⁶)(7800 − 900)(9.8)/(9 × 0.2) = 0.075 m s⁻¹.

**Common errors.** Omitting buoyancy.

### 7.10 Streamline and turbulent flow

**Definition.** **Streamline flow:** each fluid particle follows the path of those before it; **turbulent flow:** irregular, with eddies. **Reynolds number** Re = ρvd/η.

**Key facts**
1. Re < ~1000 laminar; Re > ~2000 turbulent (NCERT approximate values).
2. Equation of continuity: A₁v₁ = A₂v₂ for incompressible flow.

**Worked example.** Pipe 4 cm² narrowing to 1 cm²; v₁ = 2 m s⁻¹ gives v₂ = 8 m s⁻¹.

**Common errors.** Applying continuity to a compressible gas.

### 7.11 Bernoulli's theorem

**Definition.** For ideal flow: P + ½ρv² + ρgh = constant.

**Key facts**
1. Applications: aerofoil lift, atomiser, venturimeter, speed of efflux v = √(2gh).
2. Assumptions: incompressible, non-viscous, steady, streamline.

**Worked example.** Efflux from a hole 5 m below the water surface: v = √(2 × 9.8 × 5) = 9.9 m s⁻¹.

**Common errors.** Using Bernoulli for viscous flow.

> **🧠 Mnemonic — Bernoulli's three terms**
> **"P-K-U"**
> P — Pressure energy per volume (P)
> K — Kinetic energy per volume (½ρv²)
> U — Potential energy per volume (ρgh)
> *Why it sticks:* sum of three energy densities stays constant.

### 7.12 Surface tension

**Definition.** Force per unit length on a line in the liquid surface: S = F/l (N m⁻¹).

**Key facts**
1. Due to cohesive forces; decreases with temperature and impurities (soap).
2. Excess pressure inside a drop: 2S/r; inside a bubble (air): 4S/r (two surfaces).
3. Water S ≈ 0.072 N m⁻¹ at 20 °C.

**Worked example.** Soap bubble r = 1 cm, S = 0.03 N m⁻¹: ΔP = 4(0.03)/0.01 = 12 Pa.

**Common errors.** Using 2S/r for a soap bubble.

### 7.13 Surface energy

**Definition.** Extra potential energy per unit area of a liquid surface: surface energy = S × ΔA.

**Key facts**
1. Work to increase area ΔA = SΔA; for a bubble with two surfaces ΔA = 2 × 4π(r₂² − r₁²).
2. Merging n drops of radius r into one: R = n^(1/3) r; energy released.

**Worked example.** Blowing a soap bubble to r = 2 cm, S = 0.03: W = 0.03 × 2 × 4π(4 × 10⁻⁴) = 3.0 × 10⁻⁴ J.

**Common errors.** Forgetting two surfaces on a bubble.

### 7.14 Angle of contact

**Definition.** The angle between the tangent to the liquid surface and the solid surface at the contact point, measured inside the liquid.

**Key facts**
1. θ < 90°: wets (water on glass, concave meniscus). θ > 90°: does not wet (mercury on glass, convex).
2. Water–glass θ ≈ 0°; mercury–glass ≈ 140°.

**Worked example.** Mercury has θ = 140° so it depresses in a capillary.

**Common errors.** Measuring the angle in the air side.

### 7.15 Capillary rise

**Definition.** Rise (or fall) of liquid in a narrow tube: h = 2S cos θ / (rρg).

**Key facts**
1. h ∝ 1/r; for water θ ≈ 0° so h = 2S/rρg.
2. Mercury shows depression.
3. Angle of contact and S change the result; h is also inversely proportional to the density of the liquid.

**Worked example.** r = 0.5 mm, S = 0.072, ρ = 1000, θ = 0: h = 2(0.072)/(5 × 10⁻⁴ × 1000 × 9.8) = 2.9 × 10⁻² m = 2.9 cm.

**Common errors.** Using diameter in place of radius.

### 7.16 Heat and temperature

**Definition.** **Heat** is energy transferred due to temperature difference (J); **temperature** is the degree of hotness.

**Key facts**
1. Scales: C/100 = (F − 32)/180 = (K − 273.15)/100.
2. K = °C + 273.15. Absolute zero = −273.15 °C.
3. Heat is energy in transit, not a property.

**Worked example.** 59 °F: C = (59 − 32) × 5/9 = 15 °C = 288.15 K.

**Common errors.** Adding 273 to °F.

### 7.17 Thermal expansion

**Definition.** Increase in dimensions with temperature: ΔL = αLΔT (linear); ΔA = βAΔT; ΔV = γVΔT.

**Key facts**
1. β = 2α, γ = 3α (isotropic solids).
2. Liquids have apparent and real expansion; γ_real = γ_app + γ_vessel.
3. Water has maximum density at 4 °C.

**Worked example.** Steel rail 30 m, α = 1.2 × 10⁻⁵ K⁻¹, ΔT = 40 K: ΔL = 1.2 × 10⁻⁵ × 30 × 40 = 1.44 × 10⁻² m.

**Common errors.** Using γ = 2α.

> **🧠 Mnemonic — Expansion coefficients ratio**
> **α : β : γ = 1 : 2 : 3**
> α — linear (1D), β — area (2D), γ — volume (3D)
> *Why it sticks:* the Greek letters a-b-g match dimensions 1-2-3.

### 7.18 Specific heat capacity

**Definition.** Heat needed to raise 1 kg of substance by 1 K: c = Q/(mΔT) (J kg⁻¹ K⁻¹).

**Key facts**
1. Water c = 4186 J kg⁻¹ K⁻¹ (high).
2. Heat capacity C = mc; molar heat capacity = Q/(nΔT).
3. Coastal climates moderate because of water's high c.

**Worked example.** Heat for 2 kg water 20 → 70 °C: Q = 2 × 4186 × 50 = 4.19 × 10⁵ J.

**Common errors.** Mixing heat capacity and specific heat.

### 7.19 Calorimetry

**Definition.** Measurement of heat using the principle: heat lost = heat gained (no loss).

**Key facts**
1. 1 cal = 4.186 J.
2. Water equivalent W = mc (of the calorimeter).

**Worked example.** 100 g at 80 °C of metal in 200 g water at 20 °C (c_w = 1), final 25 °C: 100 c (55) = 200(1)(5) → c = 0.18 cal g⁻¹ °C⁻¹.

**Common errors.** Forgetting the calorimeter's water equivalent.

### 7.20 Change of state

**Definition.** Transition between solid, liquid, gas at constant temperature.

**Key facts**
1. Melting, boiling, sublimation, condensation, freezing.
2. Boiling point depends on pressure; melting point of ice falls under pressure.
3. Triple point of water 273.16 K.

**Worked example.** At 1 atm water boils at 100 °C.

**Common errors.** Saying temperature rises during phase change.

### 7.21 Latent heat

**Definition.** Heat per unit mass absorbed/released in a change of state at constant temperature: Q = mL.

**Key facts**
1. L_f (ice) = 3.34 × 10⁵ J kg⁻¹; L_v (water) = 2.256 × 10⁶ J kg⁻¹.
2. Steam burns are worse than boiling water.

**Worked example.** Melting 0.5 kg ice: Q = 0.5 × 3.34 × 10⁵ = 1.67 × 10⁵ J.

**Common errors.** Using specific heat during melting.

### 7.22 Heat transfer by conduction

**Definition.** Q/t = KA(T₁ − T₂)/L, K = thermal conductivity (W m⁻¹ K⁻¹).

**Key facts**
1. Metals are good conductors; air and wood poor.
2. Series resistance R = L/KA.

**Worked example.** Copper rod K = 400, A = 10⁻⁴ m², L = 0.5 m, ΔT = 100 K: Q/t = 400 × 10⁻⁴ × 100/0.5 = 8 W.

**Common errors.** Using length in cm without converting.

### 7.23 Heat transfer by convection

**Definition.** Heat transfer by actual movement of the fluid.

**Key facts**
1. Natural (sea breeze, boiling water) and forced (fans).
2. Needs a fluid medium.

**Worked example.** Hot air rises above a heater creating a convection current.

**Common errors.** Saying convection occurs in vacuum.

### 7.24 Heat transfer by radiation

**Definition.** Transfer via electromagnetic waves without a medium. Stefan: P = eσAT⁴, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.

**Key facts**
1. Wien: λ_m T = 2.9 × 10⁻³ m K.
2. Good absorbers are good emitters; black bodies.
3. Net power = eσA(T⁴ − T₀⁴).

**Worked example.** Black body 1 m², 300 K: P = 5.67 × 10⁻⁸ × 8.1 × 10⁹ = 459 W.

**Common errors.** Using °C in T⁴.

> **🧠 Mnemonic — Modes of heat transfer**
> **CCR**
> C — Conduction (through matter, no bulk motion)
> C — Convection (bulk motion of fluid)
> R — Radiation (EM waves, no medium)
> *Why it sticks:* "Cool Cool Rays" — only R works in vacuum.

### 7.25 Newton's law of cooling

**Definition.** Rate of cooling ∝ temperature excess over surroundings: dT/dt = −k(T − T₀).

**Key facts**
1. Approximation: (T₁ − T₂)/t = K[(T₁ + T₂)/2 − T₀].
2. Valid for small differences.

**Worked example.** Cools 80 → 70 °C in 5 min in a 30 °C room: K = 10/5/(75 − 30) = 0.044 min⁻¹.

**Common errors.** Using ΔT with the room temperature absent.

---

## Unit VIII — Thermodynamics

### 8.1 Thermal equilibrium and zeroth law

**Definition.** Two systems are in **thermal equilibrium** when no net heat flows between them (same temperature). **Zeroth law:** if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.

**Key facts**
1. The zeroth law justifies the concept of temperature and thermometers.
2. State variables: P, V, T, n; equation of state links them.
3. Thermodynamic equilibrium requires thermal, mechanical, chemical equilibrium.

**Worked example.** A thermometer touching a cup reads 40 °C only after reaching thermal equilibrium with the cup.

**Common errors.** Saying equilibrium means equal heat content (it means equal temperature).

### 8.2 Heat, work and internal energy

**Definition.** **Internal energy** U is the sum of the kinetic and potential energies of the molecules; for an ideal gas it depends only on T. **Work** by gas W = ∫P dV.

**Key facts**
1. U is a state function; Q and W are path functions.
2. Ideal gas: U = (f/2)nRT; ΔU = nC_vΔT.
3. W = PΔV at constant pressure; area under P–V curve.
4. C_p − C_v = R (Mayer's relation, molar quantities); γ = C_p/C_v.

**Worked example.** 1 mol at 300 K heated at constant volume to 400 K (C_v = 3R/2 = 12.5 J mol⁻¹K⁻¹): ΔU = 12.5 × 100 = 1250 J.

**Common errors.** Treating heat as a stored form of energy.

### 8.3 First law of thermodynamics

**Definition.** ΔQ = ΔU + ΔW: heat supplied = increase in internal energy + work done by the system.

**Key facts**
1. Sign convention: Q > 0 absorbed; W > 0 by the gas.
2. Isochoric: W = 0, Q = ΔU. Isobaric: Q = nC_pΔT. Cyclic: ΔU = 0, Q = W.
3. It is conservation of energy.

**Worked example.** 500 J heat is supplied and the gas does 200 J of work: ΔU = 500 − 200 = 300 J.

**Common errors.** Using the wrong sign for work done on the gas.

### 8.4 Isothermal and adiabatic processes

**Definition.** **Isothermal:** T constant, PV = constant. **Adiabatic:** no heat exchange (Q = 0), PV^γ = constant.

**Key facts**
1. Isothermal work W = nRT ln(V₂/V₁) = nRT ln(P₁/P₂), ΔU = 0.
2. Adiabatic work W = (P₁V₁ − P₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1); TV^(γ−1) = constant.
3. Adiabatic curve is steeper than isotherm. γ = 5/3 (monatomic), 7/5 (diatomic).

**Worked example.** Air (γ = 1.4) adiabatically compressed to ¼ volume from 300 K: T₂ = 300 × 4^0.4 = 300 × 1.741 = 522 K.

**Common errors.** Using PV = constant for an adiabatic process.

> **🧠 Mnemonic — Thermodynamic processes**
> **"Iso-T, Iso-V, Iso-P, Adia-Q"**
> Isothermal — T const (ΔU = 0)
> Isochoric — V const (W = 0)
> Isobaric — P const
> Adiabatic — Q = 0
> *Why it sticks:* the letter after "Iso/Adia" names what is held fixed or zero.

### 8.5 Second law — reversible and irreversible processes

**Definition.** **Kelvin–Planck:** no cyclic engine can convert all heat from a single reservoir into work. **Clausius:** heat cannot flow from a cold to a hot body by itself. A **reversible process** can be reversed leaving no change in surroundings; others are **irreversible**.

**Key facts**
1. Reversible processes are quasi-static and dissipation-free (ideal).
2. Carnot engine efficiency η = 1 − T₂/T₁ (kelvin); maximal between two reservoirs.
3. Refrigerator coefficient of performance α = T₂/(T₁ − T₂).
4. Real processes (friction, free expansion) are irreversible.

**Worked example.** Carnot engine 500 K and 300 K: η = 1 − 300/500 = 0.4 (40 %).

**Common errors.** Using °C temperatures in the Carnot efficiency.

---

## Unit IX — Behaviour of Perfect Gases and Kinetic Theory

### 9.1 Equation of state of a perfect gas

**Definition.** PV = nRT, with R = 8.31 J mol⁻¹ K⁻¹; also PV = Nk_BT, k_B = 1.38 × 10⁻²³ J K⁻¹.

**Key facts**
1. Boyle: PV = const (T fixed). Charles: V ∝ T (P fixed). Gay-Lussac: P ∝ T (V fixed).
2. Avogadro: equal volumes contain equal numbers of molecules; 1 mol at STP = 22.4 L.
3. Real gases follow ideal-gas behaviour at low P and high T.

**Worked example.** 1 mol at 300 K and 1 atm (1.013 × 10⁵ Pa): V = 8.31 × 300/1.013 × 10⁵ = 2.46 × 10⁻² m³ = 24.6 L.

**Common errors.** Using °C for T.

### 9.2 Work done in compressing a gas

**Definition.** W = −∫P dV; isothermal compression requires W = nRT ln(V_i/V_f) done on the gas.

**Key facts**
1. At constant P: W = PΔV.
2. Adiabatic compression raises temperature; isothermal keeps T constant (heat leaves).
3. Work on gas is positive, by gas is negative of that.

**Worked example.** 1 mol at 300 K compressed isothermally to half volume: W = 8.31 × 300 × ln 2 = 1728 J done on gas.

**Common errors.** Mixing log₁₀ and ln.

### 9.3 Assumptions of kinetic theory

**Definition.** A gas consists of a large number of identical point-like molecules in random motion.

**Key facts**
1. No intermolecular forces except during collisions.
2. Collisions are elastic and of negligible duration.
3. Molecular volume negligible compared with container volume.
4. Gravity ignored; motion random, all directions equally likely.

**Worked example.** At STP, the molecular volume fraction is ~10⁻³, supporting the point-molecule assumption.

**Common errors.** Saying molecules have no motion at 0 °C.

> **🧠 Mnemonic — Kinetic theory assumptions**
> **"PRE-VEG"**
> P — Point-sized molecules
> R — Random motion
> E — Elastic collisions
> V — Volume negligible
> E — (no) Energy of attraction between molecules
> G — Gravity neglected
> *Why it sticks:* "Pre-vegetarian ideal gas".

### 9.4 Concept of pressure

**Definition.** P = ⅓ρ⟨v²⟩ = ⅓(N/V)m⟨v²⟩ = ⅔(N/V)(½m⟨v²⟩).

**Key facts**
1. Arises from momentum transfer in collisions with walls.
2. PV = ⅓Nm⟨v²⟩ = ⅔ (total translational KE).

**Worked example.** ρ = 1.29 kg m⁻³, v_rms = 500 m s⁻¹: P = ⅓ × 1.29 × 2.5 × 10⁵ = 1.08 × 10⁵ Pa.

**Common errors.** Dropping the ⅓.

### 9.5 Kinetic interpretation of temperature

**Definition.** Average translational KE per molecule = (3/2)k_BT.

**Key facts**
1. Temperature measures mean translational kinetic energy.
2. Absolute zero: translational motion ceases (classically).
3. Per mole: (3/2)RT.

**Worked example.** At 300 K: KE = 1.5 × 1.38 × 10⁻²³ × 300 = 6.2 × 10⁻²¹ J.

**Common errors.** Saying a molecule has a temperature.

### 9.6 rms speed

**Definition.** v_rms = √⟨v²⟩ = √(3k_BT/m) = √(3RT/M).

**Key facts**
1. v_rms : v_avg : v_mp = √3 : √(8/π) : √2 ≈ 1.73 : 1.60 : 1.41.
2. v_rms ∝ √T and ∝ 1/√M.
3. Lighter gases move faster (H₂ escapes).

**Worked example.** O₂ (M = 0.032 kg mol⁻¹) at 300 K: v_rms = √(3 × 8.31 × 300/0.032) = 483 m s⁻¹.

**Common errors.** Using molar mass in grams.

> **🧠 Mnemonic — Order of molecular speeds**
> **RAM**
> R — rms speed (largest, √3)
> A — Average speed (√(8/π))
> M — Most probable speed (smallest, √2)
> *Why it sticks:* "RAM" lists them from fastest to slowest.

### 9.7 Degrees of freedom

**Definition.** The number of independent ways a molecule can store energy (independent coordinates).

**Key facts**
1. Monatomic f = 3; diatomic f = 5 (3 translation + 2 rotation) at moderate T; 7 with vibration.
2. γ = 1 + 2/f: 5/3 (mono), 7/5 (di).
3. C_v = (f/2)R.

**Worked example.** Diatomic: C_v = 5R/2, C_p = 7R/2, γ = 7/5.

**Common errors.** Counting vibrational modes at room temperature.

### 9.8 Law of equipartition of energy

**Definition.** In thermal equilibrium, each degree of freedom contributes ½k_BT per molecule.

**Key facts**
1. U = (f/2)nRT for an ideal gas.
2. Each vibration mode counts twice (kinetic + potential): 2 × ½k_BT.
3. Fails at low temperature (quantum effects).

**Worked example.** 1 mol of diatomic gas at 300 K: U = 5/2 × 8.31 × 300 = 6232 J.

**Common errors.** Forgetting that rotation about the axis of a monatomic molecule is neglected.

### 9.9 Mean free path and Avogadro's number

**Definition.** **Mean free path** λ = 1/(√2 n π d²) — average distance between successive collisions (n = number density, d = molecular diameter). **Avogadro's number** N_A = 6.022 × 10²³ mol⁻¹.

**Key facts**
1. λ ∝ 1/n ∝ T/P for a gas; for air at STP λ ≈ 10⁻⁷ m.
2. N_A is the number of entities in one mole; k_B = R/N_A.

**Worked example.** n = 2.7 × 10²⁵ m⁻³, d = 2 × 10⁻¹⁰ m: λ = 1/(1.414 × 2.7 × 10²⁵ × 3.14 × 4 × 10⁻²⁰) = 2.1 × 10⁻⁷ m.

**Common errors.** Confusing mean free path with molecular diameter.

---

## Unit X — Oscillations and Waves

### 10.1 Periodic motion, time period and frequency

**Definition.** **Periodic motion** repeats at equal intervals; **time period** T is the interval for one repetition; **frequency** f = 1/T (Hz); angular frequency ω = 2π f.

**Key facts**
1. Oscillation: periodic motion about a mean position.
2. Not all periodic motion is oscillatory (uniform circular motion).
3. ω = 2π/T rad s⁻¹.

**Worked example.** A pendulum completes 30 oscillations in 60 s: T = 2 s, f = 0.5 Hz, ω = π rad s⁻¹.

**Common errors.** Mixing f and ω.

### 10.2 Displacement as a function of time

**Definition.** For SHM: x(t) = A cos(ωt + φ) where A = amplitude, φ = initial phase.

**Key facts**
1. v = −Aω sin(ωt + φ); a = −ω²x.
2. v_max = Aω; a_max = Aω²; v = ω√(A² − x²).
3. Projection of uniform circular motion on a diameter is SHM.

**Worked example.** A = 0.1 m, ω = 10 rad s⁻¹: v_max = 1 m s⁻¹; a_max = 10 m s⁻².

**Common errors.** Calculator in degree mode.

### 10.3 Simple harmonic motion and its equation

**Definition.** SHM: motion in which restoring force ∝ displacement and acts toward equilibrium: F = −kx; d²x/dt² + ω²x = 0.

**Key facts**
1. ω = √(k/m); T = 2π√(m/k).
2. a is zero at the mean position and maximum at extremes; v is maximum at the mean position.
3. Graphs of x, v, a are sinusoidal with phase differences π/2 and π.

**Worked example.** m = 0.5 kg, k = 50 N m⁻¹: ω = 10 rad s⁻¹; T = 0.628 s.

**Common errors.** Saying acceleration is maximum at the mean position.

### 10.4 Phase

**Definition.** The argument (ωt + φ) is the **phase**; it fixes the state of motion.

**Key facts**
1. Velocity leads displacement by π/2; acceleration leads velocity by π/2 (opposite to x).
2. Phase difference of 2π means same state.

**Worked example.** At t = 0 with φ = π/2, x = A cos(π/2) = 0 and moving in the negative direction.

**Common errors.** Confusing phase constant with phase.

### 10.5 Oscillations of a spring

**Definition.** A mass m on a spring of constant k: T = 2π√(m/k).

**Key facts**
1. Series: 1/k = 1/k₁ + 1/k₂; parallel: k = k₁ + k₂.
2. Period independent of g (vertical spring).
3. Cutting a spring to half doubles k.

**Worked example.** k = 200 N m⁻¹, m = 2 kg: T = 2π√(0.01) = 0.628 s.

**Common errors.** Adding springs in series like parallel.

### 10.6 Restoring force and force constant

**Definition.** Restoring force F = −kx; **force constant** k = F/x (N m⁻¹).

**Key facts**
1. A larger k means a stiffer spring.
2. k = mω².

**Worked example.** 2 N stretches a spring 4 cm: k = 2/0.04 = 50 N m⁻¹.

**Common errors.** Using cm.

### 10.7 Energy in SHM

**Definition.** KE = ½mω²(A² − x²); PE = ½mω²x²; total E = ½mω²A² = ½kA².

**Key facts**
1. KE and PE oscillate at frequency 2f; averages are E/2 each.
2. KE = PE at x = A/√2.
3. Total energy constant.

**Worked example.** m = 0.2 kg, ω = 5, A = 0.1: E = ½ × 0.2 × 25 × 0.01 = 0.025 J.

**Common errors.** Saying E depends on x.

### 10.8 Simple pendulum and its time period

**Definition.** T = 2π√(L/g) for small angles (< ~10°).

**Key facts**
1. Independent of mass and amplitude (small).
2. Seconds pendulum has T = 2 s (L ≈ 0.994 m). In a lift accelerating up, g_eff = g + a.
3. T ∝ √L; lengthen by 4× doubles the period. Lower g at altitude (e.g. Leh) slightly raises T.

**Worked example.** L = 1 m, g = 9.8: T = 2π√(1/9.8) = 2.007 s.

**Common errors.** Using L as the string length without the bob radius.

### 10.9 Wave motion

**Definition.** A **wave** is a disturbance carrying energy and momentum without net transport of matter.

**Key facts**
1. Mechanical waves need a medium; EM waves do not.
2. Relation v = fλ.
3. Wave number k = 2π/λ.

**Worked example.** f = 500 Hz, λ = 0.68 m gives v = 340 m s⁻¹.

**Common errors.** Saying particles travel with the wave.

### 10.10 Transverse and longitudinal waves

**Definition.** Transverse: particle motion perpendicular to propagation (crests and troughs); longitudinal: parallel (compressions and rarefactions).

**Key facts**
1. Transverse waves in solids (and on strings); longitudinal in solids, liquids, gases (sound).
2. Fluids cannot sustain transverse waves (no shear modulus).

**Worked example.** A slinky pushed along its length gives a longitudinal wave.

**Common errors.** Calling sound in air transverse.

> **🧠 Mnemonic — Transverse vs longitudinal waves**
> **CT-RC**
> Transverse — Crests and Troughs, motion perpendicular
> Longitudinal — Rarefactions and Compressions, motion parallel
> *Why it sticks:* Names of the wave features tell the wave type.

### 10.11 Speed of a travelling wave

**Definition.** String: v = √(T/μ) (tension T in N, linear density μ in kg m⁻¹). Solid rod: v = √(Y/ρ). Liquid: √(B/ρ). Gas: v = √(γP/ρ) (Laplace).

**Key facts**
1. Newton's isothermal value √(P/ρ) is wrong (≈ 280 m s⁻¹); Laplace adiabatic corrects it (≈ 331 m s⁻¹ at 0 °C).
2. Sound speed in air increases ≈ 0.6 m s⁻¹ per °C; ∝ √T.
3. Speed of sound is independent of pressure at constant T.

**Worked example.** T = 100 N, μ = 0.01 kg m⁻¹: v = √(10⁴) = 100 m s⁻¹.

**Common errors.** Using mass instead of mass per length.

### 10.12 Displacement relation for a progressive wave

**Definition.** y(x, t) = A sin(kx − ωt + φ) travels in +x.

**Key facts**
1. Wave speed v = ω/k; the form kx − ωt travels in the +x direction (kx + ωt in −x).
2. Particle velocity ∂y/∂t = −Aω cos(kx − ωt).
3. Phase difference Δφ = (2π/λ)Δx.

**Worked example.** y = 0.02 sin(10x − 100t): v = 100/10 = 10 m s⁻¹, λ = 0.628 m.

**Common errors.** Mixing signs and direction.

### 10.13 Principle of superposition of waves

**Definition.** When waves overlap, the resultant displacement is the algebraic sum of individual displacements.

**Key facts**
1. Constructive: phase difference 0, 2π; destructive: π, 3π.
2. Resultant amplitude R = √(A₁² + A₂² + 2A₁A₂ cos φ).
3. Intensity ∝ A².

**Worked example.** Equal amplitudes A, phase difference π: R = 0.

**Common errors.** Adding intensities instead of amplitudes.

### 10.14 Reflection of waves

**Definition.** A wave returns when it meets a boundary.

**Key facts**
1. Fixed end (denser medium): phase change π (reflected pulse inverted).
2. Free end (rarer medium): no phase change.
3. Law: angle of incidence = angle of reflection (for sound as well); echoes need > 0.1 s delay (≈ 17 m minimum).

**Worked example.** Echo heard after 2 s from a cliff: distance = 340 × 2/2 = 340 m.

**Common errors.** Saying free-end reflection inverts the pulse.

### 10.15 Standing waves in strings

**Definition.** Formed by superposition of two identical waves travelling in opposite directions: y = 2A sin kx cos ωt.

**Key facts**
1. Nodes: no motion (x = nλ/2); antinodes: max amplitude.
2. String fixed at both ends: f_n = n v/2L, n = 1, 2, 3…
3. Nodes adjacent are λ/2 apart.

**Worked example.** L = 0.5 m, v = 200 m s⁻¹: f₁ = 200/1 = 200 Hz; f₂ = 400 Hz.

**Common errors.** Calling a node a place of maximum amplitude.

### 10.16 Standing waves in organ pipes

**Definition.** **Closed pipe** (one end closed): node at closed end, antinode at open end. **Open pipe:** antinodes at both ends.

**Key facts**
1. Open: f_n = n v/2L (all harmonics). Closed: f = (2n − 1)v/4L (odd harmonics only).
2. End correction e ≈ 0.6 r.
3. Fundamental of closed pipe is half that of open pipe of equal length.

**Worked example.** Closed pipe L = 0.85 m, v = 340: f₁ = 340/3.4 = 100 Hz; next 300 Hz.

**Common errors.** Forgetting that closed pipes lack even harmonics.

### 10.17 Fundamental mode and harmonics

**Definition.** The lowest frequency is the **fundamental** (first harmonic); integer multiples are **harmonics**; with fundamental f₁, the second harmonic is the first overtone (for strings and open pipes).

**Key facts**
1. String/open pipe: f₁, 2f₁, 3f₁…
2. Closed pipe: f₁, 3f₁, 5f₁ (third harmonic is the first overtone).
3. Quality (timbre) depends on harmonics present.

**Worked example.** String with f₁ = 220 Hz: second harmonic 440 Hz, third 660 Hz.

**Common errors.** Mixing overtone number with harmonic number.

> **🧠 Mnemonic — Harmonics of pipes and strings**
> **"Open = All, Closed = Odd"**
> Open pipe and string — all harmonics (1, 2, 3 …)
> Closed pipe — odd harmonics only (1, 3, 5 …)
> *Why it sticks:* "Closed = Odd" rhymes; "OC–AO".

### 10.18 Beats

**Definition.** Periodic waxing and waning of loudness when two sounds of nearly equal frequencies f₁ and f₂ superpose.

**Key facts**
1. Beat frequency f_b = |f₁ − f₂|.
2. Beat period = 1/f_b; useful for tuning instruments.
3. Resultant frequency (f₁ + f₂)/2.

**Worked example.** Tuning forks 256 Hz and 260 Hz give 4 beats per second.

**Common errors.** Taking the sum of frequencies as the beat frequency.

---

## Ladakh Local Note — Physics at Altitude

Leh lies at roughly 3,500 m altitude, where atmospheric pressure is about 65 % of the sea-level value, so **water boils at about 88 °C in Leh** (instead of 100 °C). This links Unit VII (change of state, boiling point depends on pressure, pressure due to a fluid column), Unit VIII–IX (gas laws, lower number density, longer mean free path) and Unit X (speed of sound ∝ √T, which is lower in cold, thin air).

**Worked example.** At P ≈ 0.65 atm the boiling point is ≈ 88 °C, so a pot of water in Leh is already 12 °C short of sea-level boiling; food cooks slowly, and a pressure cooker (raising P above 1 atm) restores a higher boiling temperature. Mercury barometer height ≈ 0.65 × 76 cm ≈ 49 cm.

> ⚠️ Unverified — the exact boiling point (88 °C is the figure given in the Ladakh syllabus file) varies with weather and the precise altitude; the pressure percentage is an approximate value.

**Key connections for local classrooms:** (1) boiling-point demonstration with a thermometer in the lab; (2) low-pressure effects on the barometer reading (Hg column ≈ 49–50 cm instead of 76 cm); (3) lower g at 3,500 m is only ~0.1 % smaller (g_h ≈ g(1 − 2h/R)), a small, measurable effect.

---

## Practical Component (30 marks)

**Scheme.** Two experiments (one from each section) 7 + 7 = 14; practical record 5; investigatory project 3; viva 8 — total 30 (as in the Ladakh syllabus file).

**Prescribed experiments and key points**
1. **Vernier callipers** — measure length, diameter of a cylinder/sphere, and dimensions of a beaker; LC = 1 MSD − 1 VSD; correct zero error.
2. **Screw gauge** — thickness of a wire/sheet; LC = pitch/divisions; zero correction; take mean of several readings.
3. **Simple pendulum** — T² vs L graph; g = 4π²L/T² = 4π² (slope⁻¹); small angle (< 10°), measure time for 20–30 oscillations.
4. **Young's modulus** — of a wire by Searle's method or stretching: Y = (FL)/(πr²ΔL).
5. **Surface tension** — by capillary rise: S = rhρg/2 (θ = 0°).
6. **Coefficient of viscosity** — by Stokes' method (terminal velocity of a ball in glycerine): η = 2r²(ρ − σ)g / 9v.
7. **Speed of sound by resonance tube** — v = 2f(L₂ − L₁) (eliminates end correction).
8. **Specific heat capacity** — of a solid by the method of mixtures.
9. **Associated activities** — plotting graphs, measuring time with a stopwatch, finding least counts, comparing the P–V behaviour qualitatively, etc. (the exact activity list is as set by the school/CBSE).

**Worked example (screw gauge).** Pitch 0.5 mm, 50 divisions: LC = 0.01 mm. Main scale reading 2.5 mm, circular reading 28, zero error +0.02 mm: reading = 2.5 + 28 × 0.01 − 0.02 = 2.76 mm.

**Common errors.** Not applying zero correction; reading the wrong scale; unequal axes scale in graphs; recording more digits than the least count.

> ⚠️ Unverified — the exact prescribed experiment list for Ladakh in 2026-27 follows the CBSE senior-secondary practical list; the syllabus file lists the main experiments only.

> **🧠 Mnemonic — Practical viva skeleton**
> **LAPSE**
> L — Least count
> A — Aim and apparatus
> P — Procedure and precautions
> S — Sources of error
> E — Equation / formula
> *Why it sticks:* a viva "lapse" is avoided by knowing LAPSE.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Seven SI base quantities | "Large Muscles Take A Kick More Clearly" | L — Length (metre); M — Mass (kilogram); T — Time (second); A — Ampere (electric current); K — Kelvin (temperature); M — Mole (amount of substance); C — Candela (luminous intensity) |
| 2 | Error propagation rules | "Add the absolutes, add the relatives with powers" | Sum/difference — add absolute errors; Product/quotient — add relative (fractional) errors; Power — multiply relative error by the index |
| 3 | Significant-figure rules | NCLT | N — Non-zero digits always count; C — Captive zeros (between digits) count; L — Leading zeros do not count; T — Trailing zeros count only after a decimal point |
| 4 | Dimensions of common quantities | "F = MLT⁻², E = ML²T⁻², P = ML⁻¹T⁻² " | F — Force [MLT⁻²]; W/E — Work/Energy [ML²T⁻²]; P — Pressure [ML⁻¹T⁻²] (force per area: lose one L) |
| 5 | Equations of motion (SUVAT) | SUVAT | S — Displacement (s); U — Initial velocity (u); V — Final velocity (v); A — Acceleration (a); T — Time (t) |
| 6 | Dot vs cross product | "DoT = Cos-Together; CroSS = Sin-Side" | Dot — scalar, cos θ, parallel parts multiply (work, power); Cross — vector, sin θ, perpendicular direction (torque, angular momentum) |
| 7 | Projectile formulas (T, H, R) | "Two-Sin, Half-Sin², Sin-Two" | T = 2u sin θ / g — "two sin"; H = u² sin²θ / 2g — "half sin-squared"; R = u² sin 2θ / g — "sin two-theta" |
| 8 | Newton's laws | "I-F-A" | I — Inertia (first law); F — F = ma (second law); A — Action–reaction (third law) |
| 9 | Laws of friction | "TANPS" (Tangent, Area, Normal, Parallel, Surfaces) | Tangential to surfaces; A — independent of Area; N — proportional to Normal reaction; P — kinetic less than static (Peak at start); S — depends on Surface nature |
| 10 | Where does centripetal force come from? | "T-G-F-N" | T — Tension (stone on string); G — Gravity (satellites); F — Friction (level road); N — Normal-reaction component (banked road) |
| 11 | Conservative forces | "GES conserve; FAV do not" | G — Gravity, E — Electrostatic, S — Spring (conservative); F — Friction, A — Air drag, V — Viscous (non-conservative) |
| 12 | Types of collision | EIP | E — Elastic: momentum and KE conserved; I — Inelastic: momentum conserved, KE lost; P — Perfectly inelastic: bodies stick (maximum KE loss) |
| 13 | Moment of inertia coefficients | "Ring 1, Disc ½, Solid sphere 2/5, Hollow 2/3, Rod 1/12" | R — Ring MR²; D — Disc ½MR²; S — Solid sphere 2/5 MR²; H — Hollow sphere 2/3 MR²; R — Rod ML²/12 |
| 14 | Linear to rotational mapping | "x-v-a-m-F-p → θ-ω-α-I-τ-L" | x→θ, v→ω, a→α, m→I, F→τ, p→L |
| 15 | Kepler's three laws | "O-A-P" | O — Orbits (ellipse, Sun at focus); A — Areas (equal areas in equal times); P — Periods (T² ∝ a³) |
| 16 | Geostationary conditions | "E-W-24" | E — Equatorial plane; W — West to east; 24 — Period 24 h |
| 17 | Stress–strain curve regions | "People Eat Yams, Pluck Ugly Fruit" | P — Proportional limit; E — Elastic limit; Y — Yield point; P — Plastic region; U — Ultimate tensile strength; F — Fracture |
| 18 | Three elastic moduli | Y-B-S | Y — Young's: change in length (longitudinal); B — Bulk: change in volume (hydrostatic); S — Shear: change in shape (tangential) |
| 19 | Bernoulli's three terms | "P-K-U" | P — Pressure energy per volume (P); K — Kinetic energy per volume (½ρv²); U — Potential energy per volume (ρgh) |
| 20 | Expansion coefficients ratio | α : β : γ = 1 : 2 : 3 | α — linear (1D), β — area (2D), γ — volume (3D) |
| 21 | Modes of heat transfer | CCR | C — Conduction (through matter, no bulk motion); C — Convection (bulk motion of fluid); R — Radiation (EM waves, no medium) |
| 22 | Thermodynamic processes | "Iso-T, Iso-V, Iso-P, Adia-Q" | Isothermal — T const (ΔU = 0); Isochoric — V const (W = 0); Isobaric — P const; Adiabatic — Q = 0 |
| 23 | Kinetic theory assumptions | "PRE-VEG" | P — Point-sized molecules; R — Random motion; E — Elastic collisions; V — Volume negligible; E — (no) Energy of attraction between molecules; G — Gravity neglected |
| 24 | Order of molecular speeds | RAM | R — rms speed (largest, √3); A — Average speed (√(8/π)); M — Most probable speed (smallest, √2) |
| 25 | Transverse vs longitudinal waves | CT-RC | Transverse — Crests and Troughs, motion perpendicular; Longitudinal — Rarefactions and Compressions, motion parallel |
| 26 | Harmonics of pipes and strings | "Open = All, Closed = Odd" | Open pipe and string — all harmonics (1, 2, 3 …); Closed pipe — odd harmonics only (1, 3, 5 …) |
| 27 | Practical viva skeleton | LAPSE | L — Least count; A — Aim and apparatus; P — Procedure and precautions; S — Sources of error; E — Equation / formula |

---

## Sources
- NCERT Physics Part I and Part II, Class XI (rationalised edition), Chapters 1–14.
- CBSE Senior School Curriculum, Physics (042), 2026-27.
- Parent syllabus file: `../LA_Class-11_Science-PCM.md` §3.1 (Ladakh UT, last verified 2026-08-01).
- Standard constants: SI redefinition 2019 values (c, h, k_B, N_A), NCERT values of G, R, σ.
