---
notes_for: school|JH|Class-11|Science-PCM
board: JAC
level: Class 11 (Senior Secondary, Science-PCM)
subject: Physics
textbook: NCERT Physics Part I and Part II, Class XI (JCERT Hindi edition भौतिकी भाग 1 एवं 2)
session: 2026-27
mnemonic_count: 36
last_written: 2026-10-11
---

# JAC Class 11 (Science-PCM) — Physics: Complete Study Notes

*Based on the syllabus in `../JH_Class-11_Science-PCM.md` §3.1 · Textbook: NCERT Physics Part I and II, Class XI*

## How to use these notes

Units follow the syllabus table. Every comma/semicolon-separated sub-topic has its own heading. Formulas are in plain text (vectors in bold-free notation: "vector" is stated in words). Standard values: g = 9.8 m/s² (10 for quick estimates), G = 6.67 × 10⁻¹¹ N m²/kg², R_earth = 6.4 × 10⁶ m, k_B = 1.38 × 10⁻²³ J/K, R = 8.314 J/(mol K), N_A = 6.022 × 10²³ /mol. Mnemonics are marked 🧠 and collected at the end.

---

## Unit I — Physical world & measurement

### 1.1 Scope of physics

**Definition.** **Physics** is the study of the basic laws of nature and their manifestation in different natural phenomena.

**Key facts**
1. Two broad domains: *macroscopic* (mechanics, electrodynamics, optics, thermodynamics) and *microscopic* (atomic, nuclear, particle physics).
2. Four fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear.
3. Gravitational is the weakest; the strong nuclear force is the strongest, but short ranged (~10⁻¹⁵ m).
4. Conservation laws (energy, linear momentum, angular momentum, charge) underlie all physics.
5. Physics links to technology: steam engine (thermodynamics), radio (electromagnetism), nuclear reactor (fission).

**Worked example.** Which force holds protons together in a nucleus despite electrical repulsion? The strong nuclear force: attractive, much larger than Coulomb repulsion at ~1 fm, negligible beyond a few fm.

**Common errors.** Saying gravity is the strongest because it keeps planets in orbit; it is the weakest, but always attractive and long ranged, so it dominates at large scale.

> **🧠 Mnemonic — four fundamental forces, strongest to weakest**
> **"Strong Electric Weak Gravity" → "SEWG"**
> S — Strong nuclear
> E — Electromagnetic
> W — Weak nuclear
> G — Gravitational
> *Why it sticks:* picture a "sewage" pipe that gets thinner from strong to weak.

### 1.2 SI units

**Definition.** The **SI (Système International)** is the internationally agreed metric system built on seven base units; all other units (derived) are products/quotients of base units.

**Key facts**
1. Base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. Supplementary (NCERT older editions): plane angle (radian, rad), solid angle (steradian, sr).
3. Derived examples: newton N = kg m s⁻², joule J = N m, watt W = J/s, pascal Pa = N/m².
4. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².

**Worked example.** Convert 72 km/h to m/s: 72 × 1000 m / 3600 s = 20 m/s.

**Common errors.** Treating kg as a gram-based unit (the kilogram is the base unit, so prefixes are applied to gram); writing "Kg" or "sec" instead of kg, s.

> **🧠 Mnemonic — seven SI base quantities**
> **"LazyMl Tigers Can Take Many Lions"** (invented; no standard exists)
> L — Length (m)
> M — Mass (kg)
> T — Time (s)
> C — electric Current (A)
> T — Temperature (K)
> M — Mole (mol)
> L — Luminous intensity (cd)
> *Why it sticks:* a lazy tiger pack that can still take many lions.

### 1.3 Dimensional analysis

**Definition.** The **dimensions** of a physical quantity are the powers to which base quantities [M], [L], [T] (etc.) are raised to represent it. **Dimensional analysis** uses these to check equations, convert units and derive relations.

**Key facts**
1. Velocity [LT⁻¹]; acceleration [LT⁻²]; force [MLT⁻²]; work/energy [ML²T⁻²]; power [ML²T⁻³]; pressure [ML⁻¹T⁻²]; momentum [MLT⁻¹]; G [M⁻¹L³T⁻²]; angular momentum [ML²T⁻¹].
2. Principle of homogeneity: every term in a valid equation has the same dimensions.
3. Quantities that are pure numbers or angles (and exponent arguments) are dimensionless.

**Rules.** Uses: (i) check correctness, (ii) convert units: n2 = n1 [M1/M2]^a [L1/L2]^b [T1/T2]^c, (iii) derive relations (up to a dimensionless constant).
Limits: cannot give numerical constants, fails for sums like sin/exp arguments and for quantities depending on more than three independent factors.

**Worked example.** Period T of a simple pendulum depends on length l, mass m, g. Let T = k m^a l^b g^c. [T] = [M^a L^b (LT⁻²)^c] ⇒ M: a = 0; L: b + c = 0; T: −2c = 1 ⇒ c = −1/2, b = 1/2. So T = k √(l/g).

**Common errors.** Claiming dimensional analysis proves a formula is correct (it only shows it is *possibly* correct); adding quantities of different dimensions.

> **🧠 Mnemonic — dimensions of force, work, power, pressure**
> **"F = MLT⁻² → work × L, power ÷ T, pressure ÷ L²"**
> Work = F × L = ML²T⁻²; Power = Work/T = ML²T⁻³; Pressure = F/L² = ML⁻¹T⁻².
> *Why it sticks:* only force must be memorised; the rest are one step away.

### 1.4 Significant figures

**Definition.** **Significant figures** are all reliably known digits plus the first uncertain digit in a measured value.

**Key facts**
1. All non-zero digits are significant (2.345 → 4).
2. Zeros between non-zero digits are significant (1007 → 4).
3. Leading zeros are not significant (0.0032 → 2).
4. Trailing zeros after a decimal point are significant (2.50 → 3); in a number without a decimal point they are ambiguous (use scientific notation: 1.20 × 10³ → 3).
5. Choice of units does not change the number of significant figures.

**Rules.** Multiplication/division: result has as many significant figures as the factor with the fewest. Addition/subtraction: result has as many decimal places as the term with the fewest. Rounding: drop if next digit < 5; raise if > 5; if exactly 5 (NCERT), round so the preceding digit becomes even.

**Worked example.** 4.2 cm × 2.35 cm = 9.87 → 9.9 cm² (2 s.f.). 12.11 + 0.3 + 1.457 = 13.867 → 13.9 (one decimal place).

**Common errors.** Counting leading zeros; keeping all calculator digits; applying s.f. rule of multiplication to addition.

> **🧠 Mnemonic — zero rules**
> **"Sandwich yes, Leading no, Trailing-after-point yes"**
> Zeros between non-zeros count; zeros before the first non-zero digit do not; trailing zeros after a decimal point count.
> *Why it sticks:* zeros "sandwiched" are held in place.

### 1.5 Errors in measurement

**Definition.** The **error** is the difference between the measured and true value. **Systematic errors** have a consistent direction (instrument, personal, imperfection in method); **random errors** vary unpredictably.

**Key facts**
1. Least count (LC) = smallest value an instrument reads; vernier LC = 1 main scale division − 1 vernier division; screw gauge LC = pitch / number of circular divisions.
2. Absolute error Δa_i = a_mean − a_i; mean absolute error Δa_mean = (Σ|Δa_i|)/n.
3. Relative error = Δa_mean / a_mean; percentage error = relative error × 100%.

**Rules** (for maximum error)
- Sum/difference: Δz = ΔA + ΔB.
- Product/quotient: Δz/z = ΔA/A + ΔB/B.
- Power z = A^p B^q: Δz/z = p(ΔA/A) + q(ΔB/B).

**Worked example.** Radius r = 2.0 ± 0.1 cm. Volume of sphere V ∝ r³ ⇒ ΔV/V = 3 × (0.1/2.0) = 0.15 = 15%.

**Common errors.** Subtracting errors in a difference (errors always add); forgetting to multiply by the power; mixing absolute and percentage error.

> **🧠 Mnemonic — error propagation**
> **"Add for + −, Add relative for × ÷, Multiply by power"**
> *Why it sticks:* errors never cancel; they pile up.

---

## Unit II — Kinematics

### 2.1 Frame of reference

**Definition.** A **frame of reference** is a coordinate system (with a clock) relative to which the position and motion of a body are described.

**Key facts**
1. Rest and motion are relative.
2. **Inertial frame**: one in which Newton's first law holds (unaccelerated). Frames accelerating relative to it are non-inertial.
3. A **point object** approximation is valid when the object's size ≪ distance travelled.
4. Position of one-dimensional motion is given by x along a chosen origin and direction.

**Worked example.** A passenger sits in a train moving at 20 m/s. Relative to the train the passenger is at rest; relative to the ground, he moves at 20 m/s.

**Common errors.** Taking the Earth as exactly inertial (it is approximately so, ignoring rotation and orbit); forgetting to state the frame.

### 2.2 Velocity

**Definition.** **Average velocity** = displacement/time interval. **Instantaneous velocity** v = dx/dt, the limit of average velocity as Δt → 0.

**Key facts**
1. Velocity is a vector; speed is a scalar. Average speed = total path length / total time.
2. Average speed ≥ |average velocity|.
3. Velocity is the slope of the x–t graph.
4. SI unit m/s; dimension [LT⁻¹].

**Rules.** v_avg = (x2 − x1)/(t2 − t1); v = dx/dt.

**Worked example.** A man walks 3 m east then 4 m north in 5 s. Distance = 7 m, displacement = 5 m. Average speed = 7/5 = 1.4 m/s; average velocity = 5/5 = 1 m/s.

**Common errors.** Using distance for velocity; equating the magnitude of average velocity with average speed.

### 2.3 Acceleration

**Definition.** **Acceleration** is the rate of change of velocity: a = dv/dt = d²x/dt².

**Key facts**
1. Average acceleration = Δv/Δt. Slope of v–t graph.
2. Negative acceleration is retardation only if it opposes velocity.
3. Free fall near Earth: a = g ≈ 9.8 m/s² downward.
4. SI unit m/s²; dimension [LT⁻²].

**Worked example.** Speed goes from 10 m/s to 30 m/s in 5 s: a = (30 − 10)/5 = 4 m/s².

**Common errors.** Thinking zero velocity means zero acceleration (at the top of a throw v = 0 but a = g).

### 2.4 v–t and x–t graphs

**Definition.** Graphs plot position (x–t) or velocity (v–t) against time to describe motion.

**Key facts**
1. x–t slope = velocity; v–t slope = acceleration; area under v–t = displacement; area under a–t = change in velocity.
2. Straight x–t line ⇒ uniform velocity; parabolic x–t ⇒ uniform acceleration.
3. Horizontal v–t ⇒ constant velocity; sloped straight v–t ⇒ constant acceleration.
4. Area below the time axis is negative displacement.

**Worked example.** v–t is a straight line from 0 at t = 0 to 20 m/s at t = 4 s. Displacement = ½ × 4 × 20 = 40 m; a = 5 m/s².

**Common errors.** Reading the v–t graph as a path picture; treating the area as distance when the graph dips below the axis (distance uses absolute areas).

> **🧠 Mnemonic — graph slopes and areas**
> **"x–t slope is v, v–t slope is a, v–t area is x"**
> *Why it sticks:* each step differentiates (slope) or integrates (area) one level.

### 2.5 Uniformly accelerated motion

**Definition.** Motion in a straight line with constant acceleration a.

**Rules** (equations of motion; u initial, v final velocity, s displacement)
1. v = u + at
2. s = ut + ½ a t²
3. v² = u² + 2as
4. Distance in the nth second: s_n = u + a(2n − 1)/2
5. s = (u + v)t/2

Valid only for constant a, along a straight line with a sign convention.

**Worked example.** A car starts from rest, a = 2 m/s². Distance in 5 s: s = ½ × 2 × 25 = 25 m; v = 10 m/s. Check: v² = 2 × 2 × 25 = 100 ✓.

**Common errors.** Applying them for variable acceleration; forgetting sign for upward throws (use a = −g with up positive).

> **🧠 Mnemonic — three equations of motion**
> **"VUAT, SUAT½, VUAS" → "v = u + at; s = ut + ½at²; v² = u² + 2as"**
> *Why it sticks:* each missing variable picks the equation: no s → first, no v → second, no t → third.

### 2.6 Scalars and vectors

**Definition.** A **scalar** has magnitude only (mass, time, speed, energy). A **vector** has magnitude and direction and obeys the vector addition laws (displacement, velocity, force).

**Key facts**
1. Equal vectors: same magnitude and direction. Negative vector: same magnitude, opposite direction.
2. Unit vector â = A/|A|; unit vectors î, ĵ, k̂ along x, y, z.
3. Scalar (dot) product A·B = AB cosθ (a scalar); vector (cross) product |A × B| = AB sinθ, direction by right-hand rule.
4. î·î = 1, î·ĵ = 0; î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
5. A × B = −(B × A); A·B = B·A.
6. Current and pressure have direction-like sense but are scalars (do not obey vector addition).

**Worked example.** A = 3î + 4ĵ, B = î + 2ĵ. A·B = 3 + 8 = 11. |A| = 5.

**Common errors.** Assuming a cross product commutes; calling any quantity with direction a vector (e.g., current).

### 2.7 Vector addition

**Definition.** Vectors add by the **triangle law** (head-to-tail) or the **parallelogram law**.

**Rules**
- Magnitude of resultant R = √(A² + B² + 2AB cosθ), θ = angle between A and B (tails together).
- Direction: tanα = B sinθ / (A + B cosθ), α measured from A.
- Max R = A + B (θ = 0); min R = |A − B| (θ = 180°); perpendicular: R = √(A² + B²).
- Subtraction: A − B = A + (−B), magnitude √(A² + B² − 2AB cosθ).
- Properties: commutative and associative.

**Worked example.** Forces 3 N and 4 N at 90°: R = √(9 + 16) = 5 N; tanα = 4/3 from the 3 N force.

**Common errors.** Adding magnitudes directly; using the wrong sign of cosθ for subtraction; using the angle at the head instead of the angle between tails.

### 2.8 Resolution of vectors

**Definition.** **Resolution** splits a vector into components along chosen axes.

**Rules.** For A at angle θ from the x-axis: A_x = A cosθ, A_y = A sinθ; A = √(A_x² + A_y²), tanθ = A_y/A_x.

**Worked example.** 10 N at 30° above horizontal: A_x = 10 cos30° = 8.66 N; A_y = 10 sin30° = 5 N.

**Common errors.** Swapping sine and cosine when the angle is measured from the vertical; ignoring sign of components in different quadrants.

> **🧠 Mnemonic — which trig function for the adjacent component**
> **"Along the angle, Cos; Opposite, Sin"** (SOH-CAH-TOA standard)
> SOH — Sin = Opposite/Hypotenuse; CAH — Cos = Adjacent/Hypotenuse; TOA — Tan = Opposite/Adjacent
> *Why it sticks:* the component touching the angle is the cosine one.

### 2.9 Relative velocity

**Definition.** The **relative velocity** of A with respect to B is v_AB = v_A − v_B (vectors).

**Key facts**
1. Same direction: v_AB = v_A − v_B in magnitude; opposite direction: speeds add.
2. v_AB = −v_BA.
3. River-boat: for crossing in shortest time head perpendicular to the bank; time = width/boat speed in still water. For shortest path (drift zero) head upstream at angle θ with sinθ = v_river/v_boat (needs v_boat > v_river).
4. Rain-man problem: velocity of rain relative to man = v_rain − v_man.

**Worked example.** Two trains move at 60 km/h and 40 km/h in opposite directions; relative speed = 100 km/h. If same direction, 20 km/h.

**Common errors.** Adding velocities when vectors are in the same direction; forgetting that relative velocity is a vector difference.

### 2.10 Projectile motion

**Definition.** **Projectile motion** is motion of a body thrown into the air under gravity alone; the path is a parabola. Horizontal and vertical motions are independent.

**Rules** (launch speed u, angle θ above horizontal, flat ground, no air resistance)
- Time of flight T = 2u sinθ / g
- Maximum height H = u² sin²θ / (2g)
- Range R = u² sin2θ / g; maximum at θ = 45°, R_max = u²/g
- Equation of path y = x tanθ − g x² / (2u² cos²θ)
- Range is the same for θ and (90° − θ); R = 4H/tanθ.
- Horizontal projection from height h with speed u: T = √(2h/g), range = u√(2h/g).

**Worked example.** u = 20 m/s, θ = 30°, g = 10: T = 2 × 20 × 0.5/10 = 2 s; H = 400 × 0.25/20 = 5 m; R = 400 × sin60°/10 = 34.6 m.

**Common errors.** Using u instead of the vertical component u sinθ; thinking horizontal velocity changes; assuming range is max at 30° or 60°.

> **🧠 Mnemonic — projectile formulas**
> **"Time Two sin, Height sin-squared by two, Range sin-two-theta"**
> T = 2u sinθ/g; H = u² sin²θ/2g; R = u² sin2θ/g.
> *Why it sticks:* the numeral 2 appears in each formula in a different place.

### 2.11 Uniform circular motion

**Definition.** **Uniform circular motion (UCM)** is motion along a circle at constant speed; velocity changes in direction, so acceleration is non-zero and directed towards the centre.

**Rules**
- Angular velocity ω = Δθ/Δt = 2π/T = 2πf; v = ωr.
- Centripetal acceleration a_c = v²/r = ω²r = 4π² r / T², directed to the centre.
- Period T = 2πr / v.

**Worked example.** r = 0.5 m, 120 rev/min: f = 2 Hz, ω = 4π = 12.57 rad/s, v = 6.28 m/s, a_c = ω²r = 78.9 m/s².

**Common errors.** Saying acceleration is zero because speed is constant; drawing the acceleration along the velocity; mixing rpm with rad/s.

---

## Unit III — Laws of motion

### 3.1 Inertia

**Definition.** **Inertia** is the property of a body by which it resists any change in its state of rest or of uniform motion along a straight line.

**Key facts**
1. Mass is the measure of inertia (inertial mass); more mass, more inertia.
2. Types: inertia of rest, of motion, of direction.
3. Examples: passengers jerk forward when a bus brakes; dust leaves a beaten carpet.

**Worked example.** A coin on a card over a glass: flick the card, the coin drops into the glass because the coin's inertia of rest keeps it in place.

**Common errors.** Treating inertia as a force; saying inertia depends on speed (it depends only on mass).

### 3.2 Newton's three laws

**Definition.** **First law:** a body remains at rest or in uniform motion in a straight line unless acted on by a net external force. **Second law:** the rate of change of momentum is proportional to the applied force and takes place in the direction of the force. **Third law:** to every action there is an equal and opposite reaction.

**Rules**
- F = dp/dt; for constant mass F = ma (SI: 1 N = 1 kg m s⁻²).
- Third law: F_AB = −F_BA; the pair acts on *different* bodies and the forces are of the same kind.
- Apparent weight in a lift: going up with a, N = m(g + a); going down with a, N = m(g − a); free fall N = 0.
- Atwood machine: a = (m1 − m2)g/(m1 + m2); T = 2m1m2 g/(m1 + m2).

**Worked example.** A 5 kg block is pulled by 20 N on a smooth floor: a = 20/5 = 4 m/s². In a lift accelerating up at 2 m/s², a 60 kg person's apparent weight = 60 × (9.8 + 2) = 708 N.

**Common errors.** Saying action and reaction cancel (they act on different bodies); thinking a force is needed to sustain motion; using F = ma when mass varies.

> **🧠 Mnemonic — the three laws**
> **"I-F-R" — Inertia, Force, Reaction**
> I — Law 1: Inertia (no net force, no change)
> F — Law 2: F = ma
> R — Law 3: Reaction equal and opposite
> *Why it sticks:* "IFR" like flying by instruments, one law per letter.

### 3.3 Momentum

**Definition.** **Linear momentum** p = mv is the product of mass and velocity; a vector along v.

**Key facts**
1. SI unit kg m s⁻¹ (same as N s); dimension [MLT⁻¹].
2. Kinetic energy and momentum: KE = p²/2m; p = √(2m KE).
3. Newton's second law in terms of momentum: F = dp/dt.

**Worked example.** A 0.15 kg ball at 20 m/s has p = 3 kg m/s; KE = p²/2m = 9/0.3 = 30 J.

**Common errors.** Ignoring the sign (direction) of momentum in one dimension; confusing momentum and kinetic energy.

### 3.4 Impulse

**Definition.** **Impulse** J is the product of a force and the time for which it acts: J = F Δt (for a variable force, J = ∫F dt = area under F–t graph) and equals the change in momentum.

**Rules.** J = Δp = m(v − u). Unit N s = kg m s⁻¹.

**Worked example.** A 0.15 kg ball approaches at 12 m/s and is hit back at 20 m/s. Taking the final direction positive: Δp = 0.15 × (20 − (−12)) = 4.8 N s. If contact time is 0.01 s, average force = 480 N.

**Common errors.** Forgetting the reversal of direction (using 20 − 12); mixing impulse with force.

**Why it sticks.** Catching a ball with a drawn-back hand increases Δt, reducing average force for the same Δp.

### 3.5 Conservation of momentum

**Definition.** If the net external force on a system is zero, its total linear momentum remains constant.

**Rules**
- m1u1 + m2u2 = m1v1 + m2v2 (isolated system).
- Recoil of gun: v_gun = −(m_bullet/m_gun) v_bullet.
- It follows from Newton's second and third laws.

**Worked example.** A 50 g bullet at 300 m/s fired from a 5 kg gun: recoil v = 0.05 × 300/5 = 3 m/s opposite.

**Common errors.** Applying it when an external force (friction) acts; neglecting signs; treating kinetic energy as conserved too.

> **🧠 Mnemonic — conditions for conservation**
> **"No Outside Push, Total p Stays"**
> Net external force = 0 ⇒ total momentum constant.
> *Why it sticks:* with no one pushing from outside, the team's total stays the same.

### 3.6 Equilibrium of concurrent forces

**Definition.** Forces are **concurrent** if their lines of action pass through one point. The body is in **equilibrium** if the vector sum of forces is zero.

**Rules**
- ΣF = 0 ⇒ ΣFx = 0 and ΣFy = 0.
- **Lami's theorem** (three concurrent forces in equilibrium): F1/sinα = F2/sinβ = F3/sinγ, where α is the angle opposite F1 (between the other two forces), and so on.

**Worked example.** A 10 kg mass hangs from two strings at 45° each side of the vertical: 2T cos45° = mg ⇒ T = 98/(2 × 0.707) = 69.3 N.

**Common errors.** Using the angle adjacent to the force in Lami's theorem; forgetting a body in equilibrium can still move at constant velocity.

### 3.7 Static and kinetic friction

**Definition.** **Friction** is the force opposing relative motion (or its tendency) between surfaces in contact. **Static friction** acts when there is no sliding; **kinetic friction** acts during sliding.

**Rules**
- Static: f_s ≤ μ_s N (limiting friction f_max = μ_s N); kinetic: f_k = μ_k N; typically μ_k < μ_s.
- Angle of friction λ: tanλ = μ_s. Angle of repose θ: tanθ = μ_s.
- Block on incline: slides when tanθ > μ; acceleration a = g(sinθ − μ cosθ).
- Rolling friction is far less than sliding friction.

**Worked example.** 10 kg block on a rough floor, μ_s = 0.5: limiting friction = 0.5 × 10 × 9.8 = 49 N. A 40 N push does not move it and static friction is 40 N, not 49 N.

**Common errors.** Taking f = μN always (valid only at the limit or in sliding); assuming friction depends on contact area (approximately independent).

> **🧠 Mnemonic — friction ordering**
> **"Static Starts, Kinetic Keeps, Rolling Rarely"** → f_static(max) > f_kinetic > f_rolling.
> *Why it sticks:* starting a heavy box is harder than keeping it moving; wheels make it easiest.

### 3.8 Dynamics of uniform circular motion

**Definition.** A body in UCM needs a net inward **centripetal force** F = m v²/r = m ω² r, provided by tension, friction, gravity, normal force, etc. It is not an additional force.

**Rules**
- Conical pendulum: tanθ = v²/(rg).
- Vertical circle (string): at the bottom T = mg + mv²/r; at the top, minimum speed v_top = √(gr); needs v_bottom ≥ √(5gr).
- Car on a level turn: friction supplies it; v_max = √(μ r g).

**Worked example.** 0.5 kg stone on a 1 m string at 4 m/s in a horizontal circle: T = 0.5 × 16/1 = 8 N.

**Common errors.** Drawing "centrifugal force" in an inertial frame; adding centripetal force as extra to the force diagram.

### 3.9 Banking of roads

**Definition.** **Banking** is raising the outer edge of a curved road so the horizontal component of the normal force supplies the centripetal force.

**Rules**
- Without friction: tanθ = v²/(rg), design speed v = √(rg tanθ).
- With friction: v_max = √[rg (μ + tanθ)/(1 − μ tanθ)]; v_min = √[rg (tanθ − μ)/(1 + μ tanθ)].
- On an unbanked level road: v_max = √(μ r g).

**Worked example.** r = 50 m, θ = 15°, no friction, g = 10: v = √(50 × 10 × 0.268) = √134 = 11.6 m/s.

**Common errors.** Placing the centripetal force vertically; forgetting banking removes the need for friction at the design speed.

> **🧠 Mnemonic — banking angle**
> **"Tan Theta = V² over R G"** → tanθ = v²/(rg)
> *Why it sticks:* "V-squared on the Road Gradient".

---

## Unit IV — Work, energy & power

### 4.1 Work by constant and variable force

**Definition.** **Work** is the scalar product of force and displacement: W = F·s = F s cosθ. For a variable force, W = ∫F dx = area under the F–x graph.

**Key facts**
1. Unit joule (J) = N m; dimension [ML²T⁻²]; 1 kWh = 3.6 × 10⁶ J.
2. θ < 90° positive; θ = 90° zero (e.g., centripetal force, normal force); θ > 90° negative (friction).
3. Spring: W = ½ k x² to stretch by x.

**Worked example.** A 10 N force at 60° moves a block 5 m: W = 10 × 5 × cos60° = 25 J. A spring k = 200 N/m stretched 0.1 m: W = ½ × 200 × 0.01 = 1 J.

**Common errors.** Using F s with no cosθ; taking the angle between force and the vertical; saying work is done by a person holding a load stationary (no displacement, W = 0).

### 4.2 Kinetic energy

**Definition.** **Kinetic energy** is the energy due to motion: KE = ½ m v² = p²/2m.

**Key facts**
1. Scalar, always ≥ 0; unit J.
2. Doubling speed quadruples KE.
3. KE is frame dependent.

**Worked example.** A 1000 kg car at 20 m/s: KE = ½ × 1000 × 400 = 2 × 10⁵ J.

**Common errors.** Forgetting to square v; treating KE as a vector.

### 4.3 Work–energy theorem

**Definition.** The **work–energy theorem**: the net work done by all forces on a body equals its change in kinetic energy.

**Rules.** W_net = ½mv² − ½mu². Valid for constant and variable forces, in an inertial frame.

**Worked example.** A 2 kg block sliding at 6 m/s stops after 9 m; friction work = 0 − ½ × 2 × 36 = −36 J ⇒ f = 36/9 = 4 N.

**Common errors.** Counting only some forces; ignoring negative work.

### 4.4 Potential energy

**Definition.** **Potential energy** is the energy a body has due to its position or configuration within a conservative force field.

**Rules**
- Gravitational (near surface): U = mgh (relative to reference level).
- Spring: U = ½ k x².
- F = −dU/dx.

**Worked example.** A 2 kg book raised 3 m: U = 2 × 9.8 × 3 = 58.8 J.

**Common errors.** Forgetting the reference level is arbitrary (only changes in U matter); using mgh at great heights (use −GMm/r).

### 4.5 Conservative forces

**Definition.** A force is **conservative** if the work done depends only on the end points, not the path; equivalently, the work in a closed loop is zero.

**Key facts**
1. Examples: gravity, spring force, electrostatic force. Non-conservative: friction, air drag.
2. Potential energy can be defined only for conservative forces.
3. Work by conservative force = −ΔU.

**Worked example.** Lifting 1 kg through 2 m by a straight path or a winding path: gravity work is −mgh = −19.6 J either way.

**Common errors.** Calling friction conservative; assuming all central forces are exempt from test (in general central forces are conservative).

### 4.6 Conservation of mechanical energy

**Definition.** For only conservative forces acting, total mechanical energy (KE + PE) remains constant.

**Rules**
- ½mv² + U = constant.
- Free fall from h: v = √(2gh).
- Pendulum bob: speed at lowest point v = √(2gl(1 − cosθ)).

**Worked example.** A ball dropped from 20 m, g = 10: v = √(2 × 10 × 20) = 20 m/s just before ground.

**Common errors.** Applying it with friction present (use W_nc = ΔE); mis-signing U.

> **🧠 Mnemonic — work and energy identities**
> **"W-K-U": Work = ΔKinetic, Work(conservative) = −ΔPotential**
> W_net = ΔK; W_c = −ΔU; so ΔK + ΔU = 0.
> *Why it sticks:* three letters you can walk through in order.

### 4.7 Power

**Definition.** **Power** is the rate of doing work: P = W/t (average); instantaneous P = dW/dt = F·v.

**Key facts**
1. Unit watt (W) = J/s; 1 horsepower = 746 W; dimension [ML²T⁻³].
2. Electricity bill unit: 1 kWh = 3.6 × 10⁶ J.

**Worked example.** A pump lifts 100 kg of water through 10 m in 10 s: P = mgh/t = 100 × 9.8 × 10/10 = 980 W.

**Common errors.** Confusing kWh (energy) with power; using F v when force and velocity are not parallel (use F v cosθ).

### 4.8 Elastic and inelastic collisions

**Definition.** In an **elastic collision** both momentum and kinetic energy are conserved; in an **inelastic collision** momentum is conserved but KE is not (completely inelastic: bodies stick together).

**Rules** (1D, m2 initially at rest, m1 speed u)
- Elastic: v1 = (m1 − m2)u/(m1 + m2); v2 = 2m1u/(m1 + m2). Equal masses exchange velocities.
- Coefficient of restitution e = (v2 − v1)/(u1 − u2); e = 1 elastic, 0 < e < 1 inelastic, e = 0 perfectly inelastic.
- Perfectly inelastic: v = (m1u1 + m2u2)/(m1 + m2); KE lost = ½ [m1m2/(m1+m2)] (u1 − u2)².
- Ball dropped from h rebounds to h' = e²h.

**Worked example.** 2 kg at 3 m/s hits a 1 kg at rest and they stick: v = 6/3 = 2 m/s. KE before = 9 J, after = ½ × 3 × 4 = 6 J; 3 J lost.

**Common errors.** Assuming KE conserved in all collisions; forgetting momentum is always conserved.

> **🧠 Mnemonic — collisions**
> **"Momentum Always, Energy Only if Elastic"** → "MAEOE"
> *Why it sticks:* momentum is the loyal friend, energy leaves in inelastic cases.

---

## Unit V — Motion of system of particles & rigid body

### 5.1 Centre of mass

**Definition.** The **centre of mass (CM)** is the point at which the whole mass of a system may be assumed concentrated for describing the translational motion.

**Rules**
- Discrete: x_cm = Σ m_i x_i / Σ m_i (similarly y, z).
- Continuous: x_cm = (1/M) ∫ x dm.
- Velocity: v_cm = Σ m_i v_i / M; M a_cm = F_ext. Internal forces cannot move the CM.
- Two particles: CM lies on the line joining them, nearer the heavier.
- Uniform rod: centre; semicircular disc: 4R/3π from the diameter.

**Worked example.** 2 kg at x = 0 and 3 kg at x = 5 m: x_cm = (0 + 15)/5 = 3 m.

**Common errors.** Believing CM must lie inside the body (e.g., a ring); thinking internal explosion shifts CM.

### 5.2 Torque

**Definition.** **Torque** (moment of force) τ = r × F; magnitude τ = r F sinθ = F × perpendicular distance from axis.

**Key facts**
1. Unit N m (not J); dimension [ML²T⁻²]; vector along the axis (right-hand rule).
2. Rotational equilibrium: Στ = 0 (with ΣF = 0).
3. τ = Iα (rotational analogue of F = ma); τ = dL/dt.
4. A couple: two equal, opposite, non-collinear forces; torque = F × d.

**Worked example.** 20 N at 0.5 m from the hinge, perpendicular: τ = 10 N m. Seesaw: 30 kg at 2 m balances m at 3 m ⇒ m = 20 kg.

**Common errors.** Using the full distance instead of the perpendicular one; mixing up with work in units.

### 5.3 Angular momentum and its conservation

**Definition.** **Angular momentum** L = r × p; for a rigid body about a fixed axis, L = Iω. If net external torque is zero, L is conserved.

**Rules**
- L = mvr sinθ; for circular orbit L = mvr.
- τ = dL/dt; I1ω1 = I2ω2.
- Kepler's second law follows from conservation of L; unit kg m² s⁻¹.

**Worked example.** A skater with I = 4 kg m², ω = 2 rad/s pulls arms in to I = 2: ω = 4 rad/s; KE doubles (the skater does work).

**Common errors.** Assuming KE is conserved along with L; using angular momentum about different axes.

> **🧠 Mnemonic — linear-to-rotational analogies**
> **"Mass → I, Force → Torque, Momentum → L, Velocity → ω"**
> F = ma ↔ τ = Iα; p = mv ↔ L = Iω; KE = ½mv² ↔ ½Iω².
> *Why it sticks:* replace each linear letter with its rotational partner.

### 5.4 Moment of inertia

**Definition.** The **moment of inertia** about an axis I = Σ m_i r_i², where r_i is the perpendicular distance from the axis; it is the rotational analogue of mass.

**Key facts** (about the stated axis)
1. Ring, perpendicular axis through centre: MR².
2. Disc, through centre perpendicular to plane: ½MR².
3. Solid cylinder, own axis: ½MR²; solid sphere, diameter: (2/5)MR²; hollow sphere: (2/3)MR².
4. Rod length L, through centre ⟂ rod: ML²/12; about an end: ML²/3.
5. Unit kg m²; dimension [ML²]. Rotational KE = ½Iω².

**Worked example.** A disc M = 2 kg, R = 0.5 m: I = ½ × 2 × 0.25 = 0.25 kg m².

**Common errors.** Using the wrong axis; adding I of bodies about different axes.

> **🧠 Mnemonic — moments of inertia coefficients**
> **"Ring 1, Disc ½, Solid Sphere ⅖, Hollow Sphere ⅔"** (× MR²)
> *Why it sticks:* coefficients fall as mass moves inward: 1, ½, ⅖ (ball), with ⅔ for the shell.

### 5.5 Radius of gyration

**Definition.** The **radius of gyration** k is the distance from the axis at which the whole mass could be concentrated to give the same moment of inertia: I = M k².

**Key facts**
1. k = √(I/M). Unit metre.
2. Ring: k = R; disc: k = R/√2; rod about centre: k = L/√12.

**Worked example.** I = 0.25 kg m², M = 2 kg: k = √0.125 = 0.354 m.

**Common errors.** Confusing k with the radius of the body or with distance of the CM.

### 5.6 Parallel and perpendicular axes theorems

**Definition.** **Parallel axes theorem:** I = I_cm + M d², where d is the distance between the parallel axes (one through the CM). **Perpendicular axes theorem:** for a planar body, I_z = I_x + I_y (x, y axes in the plane, meeting at the point where z is perpendicular).

**Key facts**
1. Parallel axes valid for any body; perpendicular only for plane laminar bodies.
2. Ring about a diameter: I = ½MR²; disc about a diameter: ¼MR²; disc about a tangent in plane: (5/4)MR².

**Worked example.** Rod (M, L) about an end: I = ML²/12 + M(L/2)² = ML²/3 ✓.

**Common errors.** Using the parallel axis theorem when neither axis passes through the CM; applying perpendicular axes to thick bodies.

> **🧠 Mnemonic — which theorem for what**
> **"Parallel = Plus M d²; Perpendicular = Plane Plus (z = x + y)"**
> *Why it sticks:* "P-P" pairs: parallel adds mass-times-distance squared; perpendicular needs a plane.

### 5.7 Rolling motion

**Definition.** **Rolling** without slipping is combined translation and rotation, with v_cm = ωR for the contact point at instantaneous rest.

**Rules**
- KE = ½mv² + ½Iω² = ½mv²(1 + k²/R²).
- Down an incline of angle θ: a = g sinθ / (1 + k²/R²); friction needed.
- Order of speeds at the bottom (same incline): solid sphere > solid cylinder/disc > hollow sphere > ring (smaller k²/R² wins).

**Worked example.** Solid sphere (k²/R² = 2/5): a = g sinθ/(1.4) = 0.714 g sinθ. Disc: k²/R² = ½, a = ⅔ g sinθ.

**Common errors.** Ignoring rotational KE; assuming the heavier or bigger body rolls faster (only the shape matters).

> **🧠 Mnemonic — rolling race winner order**
> **"Sphere Slips Ahead of Disc, Hollow, Ring" → S-D-H-R**
> Solid sphere, Disc (solid cylinder), Hollow sphere, Ring.
> *Why it sticks:* mass closer to the axis rolls faster.

---

## Unit VI — Gravitation

### 6.1 Universal law

**Definition.** **Newton's law of gravitation:** every particle attracts every other with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them.

**Rules**
- F = G m1 m2 / r², G = 6.67 × 10⁻¹¹ N m² kg⁻²; dimension [M⁻¹L³T⁻²].
- Force is attractive, central, conservative; acts along the line joining the centres (for spheres, mass is effectively at the centre).
- Obeys the third law and superposition.

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67 × 10⁻¹¹ N. Earth–Moon pair: use masses 6 × 10²⁴ kg, 7.4 × 10²² kg, r = 3.84 × 10⁸ m ⇒ F ≈ 2 × 10²⁰ N.

**Common errors.** Mixing G with g; using r as the surface distance rather than the centre-to-centre distance.

### 6.2 Acceleration due to gravity and its variation

**Definition.** **g** is the acceleration of a freely falling body near Earth: g = GM/R² ≈ 9.8 m/s².

**Rules**
- Height h above surface: g_h = g R²/(R + h)² ≈ g(1 − 2h/R) for h ≪ R.
- Depth d below surface: g_d = g(1 − d/R); zero at the centre.
- Latitude λ (rotation of Earth): g' = g − Rω² cos²λ; no effect at poles, maximum reduction at equator.
- Poles have the highest g; equator the lowest (also because Earth is slightly flattened).

**Worked example.** At h = R: g_h = g/4 = 2.45 m/s². At depth d = R/2: g_d = g/2.

**Common errors.** Saying g increases with depth; using the approximation (1 − 2h/R) for large h.

> **🧠 Mnemonic — variation of g**
> **"Up: Square drop, Down: Linear drop, Poles: Peak"**
> Height — g ∝ 1/(R+h)²; depth — g ∝ (1 − d/R); poles have maximum g.
> *Why it sticks:* climbing gives a harsher (squared) drop than digging.

### 6.3 Gravitational potential energy

**Definition.** **Gravitational potential energy** of two masses is the work done in bringing them from infinity to separation r: U = −G m1 m2 / r.

**Key facts**
1. Negative: it means a bound system; zero at infinity.
2. Gravitational potential V = −GM/r (J/kg); near the surface, ΔU = mgh only for h ≪ R.
3. Total energy of an orbiting satellite E = −GMm/2r (negative).

**Worked example.** A 1 kg mass at Earth's surface: U = −GMm/R = −gRm = −9.8 × 6.4 × 10⁶ = −6.27 × 10⁷ J.

**Common errors.** Using mgh at large heights; positive sign for U.

### 6.4 Escape velocity

**Definition.** **Escape velocity** is the minimum speed needed to project an object from a surface so it never returns.

**Rules**
- v_e = √(2GM/R) = √(2gR).
- Earth: 11.2 km/s; Moon: 2.38 km/s. Independent of the mass and direction of the projected body.
- v_e = √2 × v_o (orbital velocity at the surface).

**Worked example.** g = 9.8, R = 6.4 × 10⁶: v_e = √(2 × 9.8 × 6.4 × 10⁶) = 1.12 × 10⁴ m/s.

**Common errors.** Writing v_e depends on the object's mass; using the wrong formula (√(gR) is orbital).

### 6.5 Orbital velocity

**Definition.** **Orbital velocity** is the speed with which a satellite revolves in a circular orbit.

**Rules**
- v_o = √(GM/(R + h)); near surface √(gR) ≈ 7.9 km/s.
- Decreases with orbit radius; period T = 2π√((R + h)³/GM).

**Worked example.** v_o at the surface = √(9.8 × 6.4 × 10⁶) = 7.92 × 10³ m/s.

**Common errors.** Believing higher satellites move faster (they move slower).

### 6.6 Satellites

**Definition.** A **satellite** is a body revolving around a planet under its gravity. A **geostationary** satellite has T = 24 h, orbits in the equatorial plane, moves west to east, and appears fixed.

**Key facts**
1. Geostationary: height ≈ 36,000 km (orbit radius ≈ 42,400 km).
2. Polar satellites: low orbit (~800 km) passing over the poles, period ~100 min.
3. Weightlessness: the body and satellite fall together; apparent weight zero.
4. KE = GMm/2r; PE = −GMm/r; E = −GMm/2r; binding energy = +GMm/2r.

**Rules.** T² ∝ r³ (Kepler 3).

**Worked example.** Find the ratio of KE to total energy for a satellite: KE = +GMm/2r, E = −GMm/2r ⇒ ratio −1.

**Common errors.** Assuming no gravity in orbit; thinking weightlessness means g = 0.

### 6.7 Kepler's laws

**Definition.** **Law of orbits:** planets move in elliptical orbits with the Sun at one focus. **Law of areas:** the line joining a planet to the Sun sweeps equal areas in equal times (areal velocity constant, from conservation of angular momentum). **Law of periods:** T² ∝ a³, where a is the semi-major axis.

**Rules.** T1²/T2² = a1³/a2³; areal velocity dA/dt = L/2m. A planet moves fastest at perihelion and slowest at aphelion.

**Worked example.** A planet's orbit radius is 4 times Earth's: T = 4^(3/2) = 8 years.

**Common errors.** Placing the Sun at the centre of the ellipse; quoting T ∝ a² or a³.

> **🧠 Mnemonic — Kepler's laws**
> **"Orbits, Areas, Periods" → "OAP"** (1st, 2nd, 3rd)
> O — Ellipse orbit; A — equal areas; P — T² ∝ a³.
> *Why it sticks:* the order is the alphabet-like OAP, same as numbering.

---

## Unit VII — Properties of bulk matter

### 7.1 Stress–strain

**Definition.** **Stress** is the restoring force per unit area: σ = F/A (unit N/m² = Pa). **Strain** is the fractional deformation: longitudinal = ΔL/L, volumetric = ΔV/V, shear = Δx/L = tanθ ≈ θ (dimensionless).

**Key facts**
1. Types of stress: tensile, compressive, shear, hydraulic.
2. Stress–strain curve: proportional limit → elastic limit → yield point → plastic region → ultimate tensile strength → fracture.
3. Elastic materials return to shape; plastic ones do not; ductile materials stretch a lot before breaking.

**Worked example.** Force 100 N on a wire of cross-section 1 mm² = 10⁻⁶ m²: stress = 10⁸ Pa.

**Common errors.** Mixing stress and force; giving strain a unit.

### 7.2 Hooke's law

**Definition.** **Hooke's law:** within the elastic limit, stress is proportional to strain.

**Rules**
- Stress = E × strain.
- Spring: F = −kx; spring constant k in N/m; elastic PE = ½kx².
- Springs: series 1/k = 1/k1 + 1/k2; parallel k = k1 + k2.
- Strain energy per unit volume = ½ × stress × strain.

**Worked example.** A spring stretches 2 cm under 4 N: k = 4/0.02 = 200 N/m; U = ½ × 200 × 4 × 10⁻⁴ = 0.04 J.

**Common errors.** Applying Hooke's law beyond the elastic limit; summing k in series.

### 7.3 Elastic moduli

**Definition.** **Modulus of elasticity** = stress/strain in the Hooke regime.

**Rules**
- Young's modulus Y = (F/A)/(ΔL/L) = FL/(AΔL).
- Bulk modulus B = −pV/ΔV (compressibility = 1/B).
- Shear (rigidity) modulus G = (F/A)/θ.
- Poisson's ratio σ = lateral strain/longitudinal strain (range −1 to 0.5); steel Y ≈ 2 × 10¹¹ Pa.
- Y for a wire: elongation ΔL = FL/(AY) = 4FL/(πd²Y).

**Worked example.** 2 m steel wire, d = 1 mm (A = 7.85 × 10⁻⁷ m²), load 100 N, Y = 2 × 10¹¹: ΔL = 100 × 2/(7.85 × 10⁻⁷ × 2 × 10¹¹) = 1.27 × 10⁻³ m.

**Common errors.** Using diameter in place of area; forgetting that a liquid has only bulk modulus.

> **🧠 Mnemonic — three moduli**
> **"YBS: Young length, Bulk volume, Shear shape"**
> Y — change in length; B — change in volume; S — change in shape.
> *Why it sticks:* "Why Be Sheared" - each modulus matches a type of strain.

### 7.4 Pressure

**Definition.** **Pressure** is the normal force per unit area: P = F/A (Pa, scalar).

**Rules**
- Pressure at depth h in a fluid: P = P₀ + ρ g h (gauge pressure ρgh).
- Atmospheric pressure = 1.013 × 10⁵ Pa = 760 mm Hg; 1 bar = 10⁵ Pa.
- Pressure is the same at all points at the same level in a connected fluid at rest.

**Worked example.** Pressure at 10 m in water: ρgh = 1000 × 9.8 × 10 = 9.8 × 10⁴ Pa; absolute = 1.98 × 10⁵ Pa.

**Common errors.** Adding the weight of liquid above to atmospheric pressure incorrectly; treating pressure as a vector.

### 7.5 Pascal's law

**Definition.** **Pascal's law:** a pressure change applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the container walls.

**Rules.** Hydraulic lift: F2/F1 = A2/A1; work in = work out (F1 d1 = F2 d2) so mechanical advantage comes at the cost of distance.

**Worked example.** Piston areas 10 cm² and 500 cm², F1 = 50 N gives F2 = 50 × 50 = 2500 N.

**Common errors.** Believing energy is gained; mixing up input and output piston.

### 7.6 Buoyancy

**Definition.** **Archimedes' principle:** a body immersed in a fluid experiences an upward buoyant force equal to the weight of the displaced fluid.

**Rules**
- F_B = ρ_fluid V_immersed g.
- Floats if ρ_body < ρ_fluid; fraction submerged = ρ_body/ρ_fluid.
- Apparent weight = weight − F_B.

**Worked example.** Ice (917 kg/m³) in water: fraction submerged = 0.917, so 91.7% of the volume is below water.

**Common errors.** Using body volume instead of displaced volume; using body density in F_B.

### 7.7 Viscosity

**Definition.** **Viscosity** is the internal friction between layers of a fluid in relative motion.

**Rules**
- Newton's law: F = η A (dv/dx); η coefficient of viscosity, SI unit Pa s (poiseuille); CGS poise (1 Pa s = 10 poise).
- Viscosity of liquids decreases with temperature; of gases increases.
- Terminal velocity: constant velocity when weight = buoyancy + viscous drag.

**Worked example.** A plate of area 0.1 m² on oil film, velocity gradient 100 s⁻¹, η = 0.2 Pa s: F = 0.2 × 0.1 × 100 = 2 N.

**Common errors.** Assuming gas viscosity falls with temperature; mixing poise and Pa s.

### 7.8 Stokes' law

**Definition.** **Stokes' law:** the viscous drag on a small sphere of radius r moving with speed v in a fluid of viscosity η is F = 6πηrv.

**Rules.** Terminal velocity of a falling sphere: v_t = 2r²(ρ − σ)g / (9η), where ρ is sphere density and σ fluid density. v_t ∝ r².

**Worked example.** Steel ball r = 1 mm, ρ = 7800, σ = 1000 (water ~ treat as given), η = 1: v_t = 2 × 10⁻⁶ × 6800 × 9.8/9 = 1.48 × 10⁻² m/s.

**Common errors.** Using diameter for r; applying it at high Reynolds number.

### 7.9 Reynolds number

**Definition.** The **Reynolds number** R_e = ρ v d / η is the dimensionless ratio of inertial to viscous forces; it predicts laminar versus turbulent flow.

**Key facts**
1. R_e < ~1000: streamline (laminar); R_e > ~2000: turbulent; between: unstable (NCERT range).
2. d is the pipe diameter; ρ density; v speed.
3. Critical velocity v_c = R_e η/(ρ d).

**Worked example.** Water (ρ = 1000, η = 10⁻³) at 0.1 m/s in a 2 cm tube: R_e = 1000 × 0.1 × 0.02/10⁻³ = 2000, on the verge of turbulence.

**Common errors.** Quoting unit for R_e; confusing radius with diameter.

> **🧠 Mnemonic — Reynolds number**
> **"Really Very Dense Velocity Divided by Viscosity"** → R = ρ v d / η
> *Why it sticks:* the initials match: ρ (dense), v, d over η.

### 7.10 Bernoulli's principle

**Definition.** **Bernoulli's principle:** for a steady, incompressible, non-viscous flow, P + ½ρv² + ρgh = constant along a streamline.

**Rules**
- Equation of continuity: A1v1 = A2v2.
- Torricelli's theorem: speed of efflux v = √(2gh).
- Applications: aerofoil lift, venturimeter, atomizer, Magnus effect.

**Worked example.** Tube narrows from 20 cm² to 5 cm²; v1 = 1 m/s ⇒ v2 = 4 m/s; pressure drops by ½ρ(v2² − v1²) = 0.5 × 1000 × 15 = 7500 Pa.

**Common errors.** Applying it to viscous or turbulent flow; thinking pressure rises where speed rises.

> **🧠 Mnemonic — Bernoulli's three terms**
> **"Pressure + Pace + Place"** → P + ½ρv² + ρgh
> *Why it sticks:* static pressure, kinetic (pace), potential (place) energy per volume.

### 7.11 Surface tension

**Definition.** **Surface tension** S is the force per unit length acting perpendicular to a line on the liquid surface (or surface energy per unit area): S = F/l = ΔE/ΔA. Unit N/m.

**Rules**
- Excess pressure: bubble in liquid 2S/r; soap bubble (two surfaces) 4S/r; liquid drop 2S/r.
- Work to blow a bubble: W = S × increase in area (2 surfaces × 4πr²).
- Surface tension decreases with temperature and with detergents; contact angle θ: acute (wets glass), obtuse (mercury).

**Worked example.** Soap bubble r = 1 cm, S = 0.03 N/m: ΔP = 4 × 0.03/0.01 = 12 Pa.

**Common errors.** Using 2S/r for a soap bubble; confusing surface tension and viscosity.

### 7.12 Capillarity

**Definition.** **Capillarity** is the rise (or fall) of liquid in a narrow tube.

**Rules**
- Height h = 2S cosθ/(r ρ g), θ the angle of contact.
- Water in glass: θ small, rises; mercury in glass: θ > 90°, falls.
- h ∝ 1/r.

**Worked example.** Water (S = 0.073 N/m) in a 0.5 mm radius tube, θ ≈ 0: h = 2 × 0.073/(5 × 10⁻⁴ × 1000 × 9.8) = 0.0298 m ≈ 3 cm.

**Common errors.** Forgetting cosθ; using diameter for r.

### 7.13 Thermal expansion

**Definition.** **Thermal expansion** is the increase in dimensions of a substance on heating.

**Rules**
- Linear: ΔL = α L ΔT; area: ΔA = β A ΔT; volume: ΔV = γ V ΔT; β = 2α; γ = 3α.
- Water anomalously contracts from 0 °C to 4 °C (maximum density at 4 °C).
- Thermal stress = Y α ΔT.
- Gases γ_vol = 1/273 per °C at constant pressure.

**Worked example.** Steel rail 30 m, α = 1.2 × 10⁻⁵ /°C, ΔT = 40 °C: ΔL = 30 × 1.2 × 10⁻⁵ × 40 = 0.0144 m.

**Common errors.** Using γ = 2α; mixing Celsius with Kelvin offsets (differences are equal).

> **🧠 Mnemonic — expansion coefficients**
> **"α : β : γ = 1 : 2 : 3"** (linear : area : volume)
> *Why it sticks:* the number is the number of dimensions.

### 7.14 Specific and latent heat

**Definition.** **Specific heat** c = Q/(m ΔT) (J kg⁻¹ K⁻¹): heat to raise 1 kg by 1 K. **Latent heat** L = Q/m: heat per kg for a change of state at constant temperature.

**Key facts**
1. Water: c = 4186 J/kg K; ice L_f = 3.33 × 10⁵ J/kg; steam L_v = 22.6 × 10⁵ J/kg.
2. Molar heat capacities of gases: C_p − C_v = R.
3. Water has a high c, which moderates climate.

**Worked example.** Heat to convert 0.1 kg ice at 0 °C to water at 20 °C: 0.1 × 3.33 × 10⁵ + 0.1 × 4186 × 20 = 33300 + 8372 = 41,672 J.

**Common errors.** Applying Q = mcΔT during a phase change; confusing specific and latent heat.

### 7.15 Calorimetry

**Definition.** **Calorimetry** is the measurement of heat exchanged, using the principle: heat lost by hot bodies = heat gained by cold bodies (isolated system).

**Rules.** m1c1(T1 − T) = m2c2(T − T2) + (water equivalent terms); 1 cal = 4.186 J.

**Worked example.** 0.2 kg metal at 100 °C into 0.4 kg water at 20 °C; final T = 25 °C: c_metal = (0.4 × 4186 × 5)/(0.2 × 75) = 558 J/kg K.

**Common errors.** Forgetting the calorimeter's water equivalent; mis-subtracting temperature differences.

### 7.16 Conduction, convection and radiation

**Definition.** **Conduction:** heat transfer through a material by molecular collisions without bulk motion. **Convection:** heat transfer by actual movement of the fluid. **Radiation:** heat transfer by electromagnetic waves, needing no medium.

**Rules**
- Conduction: Q/t = K A (T1 − T2)/l, K thermal conductivity (W m⁻¹ K⁻¹).
- Thermal resistance R = l/(KA); series add; parallel: 1/R = Σ 1/R_i.
- Radiation travels at the speed of light.

**Worked example.** Copper rod K = 400, A = 10⁻⁴ m², l = 0.5 m, ΔT = 100 K: Q/t = 400 × 10⁻⁴ × 100/0.5 = 8 W.

**Common errors.** Saying heat conduction occurs in vacuum; confusing convection and conduction.

> **🧠 Mnemonic — heat transfer modes**
> **"CCR: Contact, Currents, Rays"**
> Conduction — contact (particles pass it on); Convection — currents (fluid flows); Radiation — rays (no medium).
> *Why it sticks:* the nouns tell you the mechanism.

### 7.17 Newton's law of cooling

**Definition.** The rate of loss of heat by a body is proportional to the excess of its temperature over its surroundings (for small differences).

**Rules**
- dT/dt = −k(T − T_s); T(t) = T_s + (T0 − T_s)e^(−kt).
- Approximate: (T1 − T2)/t = K [(T1 + T2)/2 − T_s].

**Worked example.** Water cools from 80 °C to 70 °C in 5 min in a 30 °C room, with mean 75 °C: K = (10/5)/(75 − 30) = 0.0444 /min.

**Common errors.** Applying it to large temperature differences; using temperature in kelvin and Celsius inconsistently.

### 7.18 Blackbody radiation

**Definition.** A **blackbody** absorbs all radiation incident on it; it is also the best emitter at any temperature.

**Rules**
- Stefan–Boltzmann law: E = σ T⁴ (power per unit area), σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴; for a body of emissivity e: P = e σ A T⁴; net loss P = eσA(T⁴ − T_s⁴).
- Wien's displacement law: λ_m T = b, b = 2.9 × 10⁻³ m K.
- Kirchhoff's law: good absorbers are good emitters.

**Worked example.** Sun's surface T = 5800 K: λ_m = 2.9 × 10⁻³/5800 = 5 × 10⁻⁷ m = 500 nm (visible).

**Common errors.** Using T in °C; saying blackbodies appear black at all temperatures (a hot one glows).

> **🧠 Mnemonic — blackbody laws**
> **"Stefan Fourth, Wien Inverse"**
> Stefan: power ∝ T⁴; Wien: λ_max ∝ 1/T.
> *Why it sticks:* hotter bodies are far brighter (fourth power) and bluer (shorter wavelength).

---

## Unit VIII — Thermodynamics

### 8.1 Thermal equilibrium and zeroth law

**Definition.** Two systems are in **thermal equilibrium** when no net heat flows between them (same temperature). **Zeroth law:** if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.

**Key facts**
1. The zeroth law justifies the concept of temperature and the use of thermometers.
2. Temperature scales: °C = K − 273.15; F = (9/5)C + 32.
3. Ideal-gas (constant volume) thermometer defines the Kelvin scale; triple point of water = 273.16 K.

**Worked example.** 50 °C = 323.15 K = 122 °F.

**Common errors.** Calling thermal equilibrium "equal heat contents"; mixing the scale offsets.

### 8.2 Internal energy

**Definition.** The **internal energy** U of a system is the sum of the kinetic and potential energies of its molecules (excluding the bulk motion of the system).

**Key facts**
1. State function: depends only on the state, not the path.
2. For an ideal gas U depends only on temperature: U = (f/2) n R T; ΔU = n C_v ΔT.
3. Heat and work are path functions, not state functions.

**Worked example.** 1 mol monatomic ideal gas (f = 3) heated by 100 K: ΔU = (3/2) × 8.314 × 100 = 1247 J.

**Common errors.** Saying a gas "contains heat"; including bulk KE in U.

### 8.3 First law

**Definition.** **First law of thermodynamics:** the heat supplied to a system equals the increase in its internal energy plus the work done by the system: ΔQ = ΔU + ΔW. It is conservation of energy.

**Rules**
- ΔW = P ΔV; work by gas = area under P–V curve; cyclic process ΔU = 0.
- Sign convention (NCERT): Q positive when heat is absorbed; W positive when done by the gas.
- Constant volume: Q = ΔU; constant pressure: Q = n C_p ΔT; C_p − C_v = R; γ = C_p/C_v.
- Monatomic γ = 5/3; diatomic γ = 7/5.

**Worked example.** 500 J of heat is absorbed while the gas does 200 J of work: ΔU = 500 − 200 = 300 J.

**Common errors.** Sign mistakes (work done *on* the gas is negative of NCERT W); treating Q as a state function.

> **🧠 Mnemonic — thermodynamic sign convention**
> **"Heat In +, Work Out +"** → Q = ΔU + W
> *Why it sticks:* "Heat goes in, work comes out" like an engine.

### 8.4 Isothermal and adiabatic processes

**Definition.** **Isothermal:** temperature constant (slow, heat exchanged). **Adiabatic:** no heat exchange (Q = 0).

**Rules**
- Isothermal: PV = constant; ΔU = 0; W = nRT ln(V2/V1) = nRT ln(P1/P2).
- Adiabatic: P V^γ = constant; T V^(γ−1) = constant; W = (P1V1 − P2V2)/(γ − 1) = nR(T1 − T2)/(γ − 1).
- Adiabatic curve is steeper than the isotherm on a P–V graph.
- Isochoric: W = 0; isobaric: W = P ΔV.

**Worked example.** 1 mol ideal gas expands isothermally at 300 K to double volume: W = 8.314 × 300 × ln2 = 1729 J, equal to heat absorbed.

**Common errors.** Using PV^γ for isothermal; saying temperature does not change in an adiabatic process.

> **🧠 Mnemonic — the four gas processes**
> **"Iso-Thermal T, Iso-Baric P, Iso-Choric V, Adiabatic Q = 0"**
> Thermal = temperature, baric = pressure (barometer), choric = volume (Greek chora: space).
> *Why it sticks:* "iso" = same; the second half names the constant.

### 8.5 Second law

**Definition.** **Kelvin–Planck statement:** no process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work. **Clausius statement:** no process is possible whose sole result is the transfer of heat from a colder to a hotter body.

**Key facts**
1. The two statements are equivalent.
2. It gives the direction of natural processes; engines cannot have 100% efficiency.
3. Entropy of an isolated system never decreases (beyond the syllabus).

**Worked example.** A refrigerator needs electrical work input to take heat from the cold interior; it cannot work on its own.

**Common errors.** Believing the second law forbids heat flowing from cold to hot at all (it forbids it as the *sole* result).

### 8.6 Reversible and irreversible processes

**Definition.** A **reversible process** can be retraced exactly by reversing the controlling conditions (quasi-static, no dissipation). All others are **irreversible**.

**Key facts**
1. Real processes are irreversible: friction, free expansion, mixing, heat conduction across a finite temperature difference.
2. Reversible needs quasi-static change and no dissipative effect.
3. Carnot cycle is the ideal reversible cycle.

**Worked example.** Slow isothermal compression with the gas always in equilibrium is reversible; a gas rushing into a vacuum is irreversible.

**Common errors.** Calling any slow process reversible regardless of friction.

### 8.7 Heat engines

**Definition.** A **heat engine** converts heat to work in a cycle: it takes Q1 from a hot reservoir at T1, rejects Q2 to a cold reservoir at T2, and does W = Q1 − Q2.

**Rules**
- Efficiency η = W/Q1 = 1 − Q2/Q1.
- Carnot engine: η = 1 − T2/T1 (kelvin); no engine between two reservoirs is more efficient.
- Carnot cycle: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.

**Worked example.** Source 500 K, sink 300 K: η = 1 − 300/500 = 0.4 (40%). For Q1 = 1000 J, W = 400 J.

**Common errors.** Using Celsius in the Carnot formula; η = 1 attainable.

> **🧠 Mnemonic — Carnot cycle steps**
> **"Iso-Adia-Iso-Adia" → "I Am In Alert"**
> I — isothermal expansion (heat in); A — adiabatic expansion; I — isothermal compression (heat out); A — adiabatic compression.
> *Why it sticks:* alternate between "iso" and "adia" four times.

### 8.8 Refrigerators

**Definition.** A **refrigerator** (heat pump) is a heat engine run backwards: it takes Q2 from a cold reservoir, takes work W, and rejects Q1 = Q2 + W to a hot reservoir.

**Rules**
- Coefficient of performance α = Q2/W = Q2/(Q1 − Q2); for an ideal one α = T2/(T1 − T2).
- Relation to efficiency: α = (1 − η)/η.

**Worked example.** Freezer at 270 K, room at 300 K: α = 270/30 = 9, so 1 J of work removes 9 J of heat.

**Common errors.** Defining COP as W/Q2; claiming α ≤ 1.

---

## Unit IX — Behaviour of perfect gas & kinetic theory

### 9.1 Equation of state of a perfect gas

**Definition.** An **ideal (perfect) gas** obeys PV = nRT at all pressures and temperatures. This is its **equation of state**.

**Rules**
- PV = nRT = N k_B T, R = 8.314 J mol⁻¹ K⁻¹; k_B = R/N_A = 1.38 × 10⁻²³ J/K.
- Boyle: PV = const (T const); Charles: V/T = const (P const); Gay-Lussac: P/T = const (V const); Avogadro: equal volumes of gases contain equal numbers of molecules.
- At STP (273.15 K, 1 atm) 1 mole occupies 22.4 L.
- Real gases behave ideally at low pressure and high temperature.

**Worked example.** 1 mol at 300 K, 1 atm: V = RT/P = 8.314 × 300/1.013 × 10⁵ = 0.0246 m³ = 24.6 L.

**Common errors.** Using Celsius; mixing units of R (0.0821 L atm vs 8.314 J).

> **🧠 Mnemonic — gas laws**
> **"Boyle Bumps P V, Charles Changes V T, Gay-Lussac Goes P T"**
> Boyle: P–V (T const); Charles: V–T (P const); Gay-Lussac: P–T (V const).
> *Why it sticks:* the initials B, C, G pair with the two variables listed.

### 9.2 Kinetic theory postulates

**Definition.** **Kinetic theory** models a gas as a large number of tiny, rapidly moving molecules.

**Key facts (postulates)**
1. Gas consists of identical molecules in random motion.
2. Molecular size ≪ average separation (point masses).
3. No intermolecular forces except during collisions.
4. Collisions are perfectly elastic.
5. Time of collision ≪ time between collisions.
6. Gravity is negligible; distribution of velocities uniform in all directions.

**Worked example.** Postulate 2 explains why a gas is compressible and fills the container.

**Common errors.** Saying molecules attract between collisions; assuming all have the same speed.

> **🧠 Mnemonic — ideal gas assumptions**
> **"Tiny, Random, Elastic, No-force"** → "TREN"
> Tiny molecules; Random motion; Elastic collisions; No forces except at collision.
> *Why it sticks:* picture a train (TREN) of bouncing balls.

### 9.3 Pressure of a gas

**Definition.** The pressure arises from the average momentum transfer by molecular collisions on the walls.

**Rules**
- P = (1/3) ρ v_rms² = (1/3)(N/V) m v_rms² = (2/3)(N/V) × average KE per molecule.
- Gas speeds: v_rms = √(3RT/M) = √(3k_BT/m); v_avg = √(8RT/πM); v_mp = √(2RT/M); v_mp < v_avg < v_rms.

**Worked example.** Oxygen at 300 K (M = 0.032 kg/mol): v_rms = √(3 × 8.314 × 300/0.032) = 484 m/s.

**Common errors.** Using g/mol for M in the SI formula; mixing speed types.

### 9.4 Kinetic interpretation of temperature

**Definition.** Absolute temperature is proportional to the average translational KE per molecule.

**Rules**
- ⟨KE⟩ = (3/2) k_B T per molecule; (3/2) RT per mole.
- Depends only on T, not on the gas type. At the same T all gases have the same average KE; lighter gases are faster.
- Absolute zero: translational motion ceases (classically).

**Worked example.** At 300 K: ⟨KE⟩ = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J (0.039 eV).

**Common errors.** Saying all gases have the same speed at the same T (same KE, not speed).

### 9.5 Degrees of freedom

**Definition.** The **degrees of freedom** f is the number of independent ways a molecule can store energy (independent coordinates required to describe it).

**Key facts**
1. Monatomic: f = 3 (translation).
2. Diatomic rigid: f = 5 (3 translational + 2 rotational); with vibration add 2 at high temperature: f = 7.
3. Non-linear polyatomic: f = 6 (3 + 3) without vibration.
4. γ = 1 + 2/f: monatomic 5/3, diatomic 7/5.

**Worked example.** γ for diatomic: 1 + 2/5 = 1.4.

**Common errors.** Counting 3 rotational degrees for a linear molecule; ignoring that vibration is frozen at room temperature.

### 9.6 Equipartition of energy

**Definition.** **Law of equipartition:** in thermal equilibrium at temperature T, each degree of freedom contributes ½ k_B T to the average energy per molecule (and ½ RT per mole).

**Rules**
- U per mole = (f/2) RT; C_v = (f/2) R; C_p = (f/2 + 1) R.
- A vibrational mode counts as two (kinetic + potential): energy k_BT.

**Worked example.** Diatomic gas (f = 5): C_v = 5R/2 = 20.8 J mol⁻¹ K⁻¹; C_p = 7R/2.

**Common errors.** Counting each vibration as one degree (it contributes 2×½kT); using the law at low temperatures where quantum effects freeze degrees.

### 9.7 Mean free path

**Definition.** The **mean free path** λ is the average distance a molecule travels between two successive collisions.

**Rules**
- λ = 1/(√2 π d² n), where d is the molecular diameter and n the number density (N/V).
- Equivalent λ = k_B T/(√2 π d² P).
- λ ∝ T/P; for air at STP ≈ 10⁻⁷ m.

**Worked example.** If pressure doubles at constant T, λ halves.

**Common errors.** Forgetting √2 (relative motion); using radius in place of diameter.

### 9.8 Avogadro's number

**Definition.** **Avogadro's number** N_A = 6.022 × 10²³ mol⁻¹ is the number of molecules in one mole of a substance.

**Key facts**
1. One mole of any gas occupies 22.4 L at STP (0 °C, 1 atm).
2. k_B = R/N_A.
3. Molar mass M = N_A × mass of one molecule.

**Worked example.** Number of molecules in 4 g of helium (M = 4 g/mol): 1 mol → 6.022 × 10²³ atoms. Mass of an oxygen molecule: 32 × 10⁻³/6.022 × 10²³ = 5.3 × 10⁻²⁶ kg.

**Common errors.** Confusing mass of a mole with the number; using Avogadro's volume at other conditions.

---

## Unit X — Oscillations & waves

### 10.1 Periodic motion

**Definition.** **Periodic motion** repeats itself at regular intervals of time. **Oscillatory motion** is to-and-fro periodic motion about a mean position.

**Key facts**
1. Period T (s), frequency f = 1/T (Hz), angular frequency ω = 2πf = 2π/T.
2. All oscillations are periodic but not all periodic motions are oscillatory (e.g., uniform circular motion).
3. Displacement of a periodic body can be expressed as sine/cosine (Fourier series).

**Worked example.** A pendulum making 30 oscillations in 60 s: T = 2 s, f = 0.5 Hz, ω = π rad/s.

**Common errors.** Confusing ω with f; saying circular motion is oscillatory.

### 10.2 SHM and its equation

**Definition.** **Simple harmonic motion (SHM)** is oscillatory motion in which the restoring force (or acceleration) is proportional to displacement and directed toward the mean position: F = −kx.

**Rules**
- d²x/dt² = −ω²x, ω = √(k/m).
- x = A sin(ωt + φ) (or cos); v = Aω cos(ωt + φ) = ω√(A² − x²); a = −ω²x.
- v_max = Aω at the mean position; a_max = Aω² at extremes.
- SHM is the projection of UCM on a diameter.

**Worked example.** A = 0.1 m, T = 2 s: ω = π; v_max = 0.314 m/s; a_max = 0.987 m/s²; at x = 0.06 m, v = π√(0.01 − 0.0036) = 0.251 m/s.

**Common errors.** Confusing amplitude with total path length (2A); thinking acceleration is max at the mean position (v is).

> **🧠 Mnemonic — SHM extremes**
> **"Mean: Max Speed, Zero Acceleration; Edge: Zero Speed, Max Acceleration"**
> *Why it sticks:* speed and acceleration swap roles—like a swing: fastest at bottom, strongest pull back at the top.

### 10.3 Energy in SHM

**Definition.** The total mechanical energy of a particle in SHM is constant, exchanging between kinetic and potential.

**Rules**
- KE = ½ m ω² (A² − x²); PE = ½ m ω² x²; E = ½ m ω² A² = ½ k A².
- At the mean position KE max = E; at extremes PE max = E.
- Average KE = average PE = E/2 over a cycle; KE and PE oscillate with frequency 2f.
- KE = PE at x = A/√2.

**Worked example.** m = 0.2 kg, A = 0.1 m, ω = 10: E = 0.5 × 0.2 × 100 × 0.01 = 0.1 J.

**Common errors.** Saying energy depends on time; mixing amplitude with displacement.

### 10.4 Simple pendulum

**Definition.** A **simple pendulum** is a point mass (bob) suspended from a light inextensible string; for small angles (< ~7°) it executes SHM.

**Rules**
- T = 2π √(l/g); independent of mass and amplitude (small).
- Effective g: lift accelerating up a: T = 2π√(l/(g + a)); in free fall: T → infinity.
- Seconds pendulum: T = 2 s ⇒ l ≈ 0.994 m at g = 9.8.
- Time period at the Moon is √6 times that on Earth (g_moon = g/6).

**Worked example.** l = 1 m, g = 9.8: T = 2π × 0.3194 = 2.007 s.

**Common errors.** Using l as the string length without bob radius; using T ∝ √m; large-angle application.

### 10.5 Spring oscillations

**Definition.** A mass on a spring executes SHM about its equilibrium point with restoring force F = −kx.

**Rules**
- T = 2π √(m/k), independent of g (same period vertical or horizontal).
- Series: k_eq = k1k2/(k1 + k2); parallel: k_eq = k1 + k2.
- Spring cut into n equal parts: each has k' = nk.
- Vertical: extension at equilibrium x0 = mg/k.

**Worked example.** m = 0.5 kg, k = 200 N/m: T = 2π √(0.0025) = 0.314 s.

**Common errors.** Adding k in series; using g in the formula.

> **🧠 Mnemonic — periods**
> **"Pendulum: l over g; Spring: m over k"** (both 2π √(…))
> *Why it sticks:* pendulum "L-G" (el-gee); spring "M-K" (em-kay); the letters stay in order top/bottom.

### 10.6 Transverse and longitudinal waves

**Definition.** A **transverse wave** has particle oscillation perpendicular to the direction of propagation (crests, troughs); a **longitudinal wave** has oscillation along it (compressions, rarefactions).

**Key facts**
1. Transverse: strings, light/EM waves (can be polarised); travel in solids and on liquid surfaces.
2. Longitudinal: sound in air; travel in solids, liquids and gases.
3. Wave equation y = A sin(kx − ωt + φ); wave number k = 2π/λ; ω = 2πf.
4. Phase difference = (2π/λ) × path difference.

**Worked example.** y = 0.02 sin(2x − 40t): k = 2 rad/m ⇒ λ = π m; ω = 40 ⇒ f = 6.37 Hz; v = ω/k = 20 m/s.

**Common errors.** Calling sound transverse; confusing particle velocity with wave velocity.

### 10.7 Speed of a wave

**Definition.** The **wave speed** v is the distance a wave pattern travels per unit time: v = fλ.

**Rules**
- String: v = √(T/μ), T tension, μ mass per unit length.
- Sound in a fluid: v = √(B/ρ); in solid rod √(Y/ρ).
- Newton: v = √(P/ρ) (isothermal; wrong); Laplace: v = √(γP/ρ) (adiabatic; correct), air ≈ 332–343 m/s at 0–20 °C, v ∝ √T.
- Speed of sound increases with temperature (≈ 0.6 m/s per °C) and is independent of pressure for an ideal gas.

**Worked example.** String μ = 0.01 kg/m, T = 100 N: v = √(10⁴) = 100 m/s.

**Common errors.** Saying sound is faster in a denser medium always (depends on B/ρ); forgetting Laplace's correction.

### 10.8 Principle of superposition

**Definition.** When two or more waves overlap, the resultant displacement is the algebraic sum of the individual displacements: y = y1 + y2 + ….

**Key facts**
1. Constructive interference: path difference nλ (phase 2nπ): amplitude A1 + A2.
2. Destructive: path difference (n + ½)λ: amplitude |A1 − A2|.
3. Intensity I ∝ A².
4. It holds for small amplitudes (linear media).

**Worked example.** Two waves with amplitudes 3 and 4 in phase give 7; out of phase give 1; at 90° give 5.

**Common errors.** Adding intensities directly for coherent sources; losing energy conservation argument (energy redistributed).

### 10.9 Reflection

**Definition.** **Reflection** of a wave occurs when it meets a boundary and returns into the original medium.

**Key facts**
1. Reflection from a rigid (fixed) end: phase change π (inverted pulse).
2. Reflection from a free (open) end: no phase change.
3. Sound: echoes; the minimum distance for a distinct echo is about 17 m (0.1 s persistence of hearing, v = 340 m/s).
4. Law of reflection: angle of incidence = angle of reflection.

**Worked example.** A pulse on a string fixed at one end returns inverted; at a free ring it returns upright.

**Common errors.** Mixing phase changes at fixed vs free ends.

### 10.10 Standing waves

**Definition.** **Standing (stationary) waves** are formed by superposition of two identical waves travelling in opposite directions: y = 2A sin(kx) cos(ωt).

**Key facts**
1. Nodes: zero amplitude, spacing λ/2; antinodes: maximum amplitude 2A, spacing λ/2; node-antinode distance λ/4.
2. All particles between two successive nodes vibrate in phase; no net energy transport.
3. Fixed end: node; free end: antinode.

**Worked example.** λ = 40 cm: adjacent nodes are 20 cm apart.

**Common errors.** Saying energy flows along a standing wave; thinking nodes move.

### 10.11 Normal modes

**Definition.** **Normal modes** are the characteristic standing-wave patterns (natural frequencies) of a bounded system.

**Rules**
- String fixed at both ends / pipe open at both ends: f_n = n v/(2L), n = 1, 2, 3 … (all harmonics).
- Pipe closed at one end: f_n = (2n − 1) v/(4L) = odd harmonics only (1, 3, 5, …).
- Fundamental = first harmonic; frequency ratio 1 : 2 : 3 (open), 1 : 3 : 5 (closed).
- End correction in a pipe is ≈ 0.6 r.

**Worked example.** Closed organ pipe L = 0.85 m, v = 340 m/s: f1 = 340/(4 × 0.85) = 100 Hz; then 300 Hz, 500 Hz.

**Common errors.** Allowing even harmonics in a closed pipe; calling the second harmonic the first overtone in a closed pipe (it is the third harmonic).

> **🧠 Mnemonic — pipe harmonics**
> **"Open = Often (all), Closed = Chosen (odd)"**
> Open pipe: all harmonics f, 2f, 3f; closed pipe: odd harmonics f, 3f, 5f only.
> *Why it sticks:* "O-O": open has all; "C-C": closed has choosy odd.

### 10.12 Beats

**Definition.** **Beats** are the periodic variations in sound intensity heard when two waves of slightly different frequencies superpose.

**Rules**
- Beat frequency = |f1 − f2|; beat period = 1/|f1 − f2|.
- Resultant amplitude varies as 2A cos(π Δf t).
- Waxing/waning loaded-fork method: loading a fork (wax) lowers its frequency; filing raises it.

**Worked example.** Forks 256 Hz and 260 Hz produce 4 beats per second.

**Common errors.** Using beat frequency = (f1 + f2)/2 (that is the heard pitch); mixing sign for waxed fork.

### 10.13 Doppler effect

**Definition.** The **Doppler effect** is the apparent change in frequency of a wave due to relative motion between the source and the observer.

**Rules** (sound speed v; source speed v_s; observer speed v_o; take direction from observer to source as positive)
- f' = f (v ± v_o)/(v ∓ v_s): observer approaching source uses +v_o, source approaching observer uses −v_s.
- Approach: pitch rises; recede: pitch falls.
- For light with v ≪ c: Δf/f ≈ v/c (relative velocity along line of sight).

**Worked example.** A 500 Hz siren approaches a stationary observer at 20 m/s; v = 340: f' = 500 × 340/(340 − 20) = 531 Hz.

**Common errors.** Using the sign wrongly; including medium motion; claiming speed of sound itself changes.

> **🧠 Mnemonic — Doppler signs**
> **"Towards = Tighter (higher f), Away = Awkwardly stretched (lower f)"**
> Approach ⇒ numerator +v_o / denominator −v_s (increase); recede reverses.
> *Why it sticks:* an ambulance approaching sounds "sharper", receding sounds "lower".

---

## Practical work (JAC / NCERT Class XI laboratory manual)

Vernier callipers and screw gauge measurements (use least count and zero error); simple pendulum (T² against l); Young's modulus of a wire (Searle's / stretching method); surface tension by capillary rise; coefficient of viscosity by Stokes' method; specific heat by method of mixtures; speed of sound by resonance tube (v = 2f(L2 − L1)); Hooke's law using a helical spring; activities and a project/investigatory record. Practicals use the error rules from §1.5.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | four fundamental forces, strongest to weakest | "Strong Electric Weak Gravity" → "SEWG" | S — Strong nuclear ; E — Electromagnetic ; W — Weak nuclear ; G — Gravitational |
| 2 | seven SI base quantities | "LazyMl Tigers Can Take Many Lions"** (invented; no standard exists) | L — Length (m) ; M — Mass (kg) ; T — Time (s) ; C — electric Current (A) ; T — Temperature (K) ; M — Mole (mol) ; L — Luminous intensity (cd) |
| 3 | dimensions of force, work, power, pressure | "F = MLT⁻² → work × L, power ÷ T, pressure ÷ L²" | Work = F × L = ML²T⁻²; Power = Work/T = ML²T⁻³; Pressure = F/L² = ML⁻¹T⁻². |
| 4 | zero rules | "Sandwich yes, Leading no, Trailing-after-point yes" | Zeros between non-zeros count; zeros before the first non-zero digit do not; trailing zeros after a decimal point count. |
| 5 | error propagation | "Add for + −, Add relative for × ÷, Multiply by power" | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 6 | graph slopes and areas | "x–t slope is v, v–t slope is a, v–t area is x" | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 7 | three equations of motion | "VUAT, SUAT½, VUAS" → "v = u + at; s = ut + ½at²; v² = u² + 2as" | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 8 | which trig function for the adjacent component | "Along the angle, Cos; Opposite, Sin"** (SOH-CAH-TOA standard) | SOH — Sin = Opposite/Hypotenuse; CAH — Cos = Adjacent/Hypotenuse; TOA — Tan = Opposite/Adjacent |
| 9 | projectile formulas | "Time Two sin, Height sin-squared by two, Range sin-two-theta" | T = 2u sinθ/g; H = u² sin²θ/2g; R = u² sin2θ/g. |
| 10 | the three laws | "I-F-R" — Inertia, Force, Reaction | I — Law 1: Inertia (no net force, no change) ; F — Law 2: F = ma ; R — Law 3: Reaction equal and opposite |
| 11 | conditions for conservation | "No Outside Push, Total p Stays" | Net external force = 0 ⇒ total momentum constant. |
| 12 | friction ordering | "Static Starts, Kinetic Keeps, Rolling Rarely"** → f_static(max) > f_kinetic > f_rolling. | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 13 | banking angle | "Tan Theta = V² over R G"** → tanθ = v²/(rg) | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 14 | work and energy identities | "W-K-U": Work = ΔKinetic, Work(conservative) = −ΔPotential | W_net = ΔK; W_c = −ΔU; so ΔK + ΔU = 0. |
| 15 | collisions | "Momentum Always, Energy Only if Elastic"** → "MAEOE" | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 16 | linear-to-rotational analogies | "Mass → I, Force → Torque, Momentum → L, Velocity → ω" | F = ma ↔ τ = Iα; p = mv ↔ L = Iω; KE = ½mv² ↔ ½Iω². |
| 17 | moments of inertia coefficients | "Ring 1, Disc ½, Solid Sphere ⅖, Hollow Sphere ⅔"** (× MR²) | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 18 | which theorem for what | "Parallel = Plus M d²; Perpendicular = Plane Plus (z = x + y)" | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 19 | rolling race winner order | "Sphere Slips Ahead of Disc, Hollow, Ring" → S-D-H-R | Solid sphere, Disc (solid cylinder), Hollow sphere, Ring. |
| 20 | variation of g | "Up: Square drop, Down: Linear drop, Poles: Peak" | Height — g ∝ 1/(R+h)²; depth — g ∝ (1 − d/R); poles have maximum g. |
| 21 | Kepler's laws | "Orbits, Areas, Periods" → "OAP"** (1st, 2nd, 3rd) | O — Ellipse orbit; A — equal areas; P — T² ∝ a³. |
| 22 | three moduli | "YBS: Young length, Bulk volume, Shear shape" | Y — change in length; B — change in volume; S — change in shape. |
| 23 | Reynolds number | "Really Very Dense Velocity Divided by Viscosity"** → R = ρ v d / η | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 24 | Bernoulli's three terms | "Pressure + Pace + Place"** → P + ½ρv² + ρgh | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 25 | expansion coefficients | "α : β : γ = 1 : 2 : 3"** (linear : area : volume) | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 26 | heat transfer modes | "CCR: Contact, Currents, Rays" | Conduction — contact (particles pass it on); Convection — currents (fluid flows); Radiation — rays (no medium). |
| 27 | blackbody laws | "Stefan Fourth, Wien Inverse" | Stefan: power ∝ T⁴; Wien: λ_max ∝ 1/T. |
| 28 | thermodynamic sign convention | "Heat In +, Work Out +"** → Q = ΔU + W | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 29 | the four gas processes | "Iso-Thermal T, Iso-Baric P, Iso-Choric V, Adiabatic Q = 0" | Thermal = temperature, baric = pressure (barometer), choric = volume (Greek chora: space). |
| 30 | Carnot cycle steps | "Iso-Adia-Iso-Adia" → "I Am In Alert" | I — isothermal expansion (heat in); A — adiabatic expansion; I — isothermal compression (heat out); A — adiabatic compression. |
| 31 | gas laws | "Boyle Bumps P V, Charles Changes V T, Gay-Lussac Goes P T" | Boyle: P–V (T const); Charles: V–T (P const); Gay-Lussac: P–T (V const). |
| 32 | ideal gas assumptions | "Tiny, Random, Elastic, No-force"** → "TREN" | Tiny molecules; Random motion; Elastic collisions; No forces except at collision. |
| 33 | SHM extremes | "Mean: Max Speed, Zero Acceleration; Edge: Zero Speed, Max Acceleration" | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 34 | periods | "Pendulum: l over g; Spring: m over k"** (both 2π √(…)) | Self-decoding: the trigger spells out the rule (see the section for the formulas) |
| 35 | pipe harmonics | "Open = Often (all), Closed = Chosen (odd)" | Open pipe: all harmonics f, 2f, 3f; closed pipe: odd harmonics f, 3f, 5f only. |
| 36 | Doppler signs | "Towards = Tighter (higher f), Away = Awkwardly stretched (lower f)" | Approach ⇒ numerator +v_o / denominator −v_s (increase); recede reverses. |

---

## Sources

- NCERT *Physics Part I and Part II, Class XI* (current edition); JCERT Hindi edition (भौतिकी भाग 1 एवं 2).
- NCERT Laboratory Manual, Class XI (practical work).
- Parent syllabus: `../JH_Class-11_Science-PCM.md` §3.1 (Jharkhand Academic Council, JAC).
