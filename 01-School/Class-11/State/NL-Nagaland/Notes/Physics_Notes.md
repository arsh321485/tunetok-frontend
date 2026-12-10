---
notes_for: school|NL|Class-11|Science-PCB
also_serves: school|NL|Class-11|Science-PCM
board: NBSE
board_full: Nagaland Board of School Education (NBSE), Kohima
level: Class 11 (Senior Secondary, Science)
subject: Physics
textbook: Physics Class XI (Srijan Publishers) with Laboratory Manual Book, Physics Class XI (Academic Publishers, Kohima); reference NCERT Physics Class XI; 2025 list unverified
session: 2026-27
mnemonic_count: 57
last_written: 2026-10-12
---

# NBSE Class 11 — Physics: Complete Study Notes
*Based on the syllabus in `../NL_Class-11_Science-PCB.md` §3.2 and `../NL_Class-11_Science-PCM.md` §3.1 · Units I–X plus a practicals unit*

## How to use these notes
Each sub-topic has Definition, Key facts, Rules / formulas (symbols and units), a Worked example with arithmetic, Common errors and, wherever there is a list or classification, a mnemonic marked with the brain symbol. Constants used: g = 9.8 m s⁻², G = 6.67 × 10⁻¹¹ N m² kg⁻², R = 8.31 J mol⁻¹ K⁻¹, k_B = 1.38 × 10⁻²³ J K⁻¹, N_A = 6.022 × 10²³ mol⁻¹, radius of Earth R_E = 6.4 × 10⁶ m, mass of Earth M_E = 6.0 × 10²⁴ kg. Mnemonics are collected in the Master List at the end.

**PCB versus PCM.** The PCB file (§3.2) and the PCM file (§3.1) give the same ten units, the same marks (4, 10, 8, 6, 6, 6, 10, 5, 5, 10 = 70) and the same two deletions. PCB additionally lists sub-topics, which these notes follow. There is no stream difference in Physics content.

**Reduced / deleted contents (not taught here).** (1) Unit V — the values of moment of inertia for simple geometrical objects (no derivation) and their application. (2) Unit X — forced and damped oscillations (qualitative ideas only).

> ⚠️ Unverified — weightage within a unit, the 2025 textbook list, and the split of the 30 practical marks are not published in the sources used.

---

## Unit I — Physical World and Measurement

### 1.1 Physics: scope and excitement

**Definition.** **Physics** is the study of the basic laws of nature and their manifestation in different natural phenomena.

**Key facts**
1. Scope ranges from sub-nuclear (about 10⁻¹⁵ m) to the universe (about 10²⁶ m); times from 10⁻²² s to 10¹⁸ s.
2. Two approaches: **unification** (fewer laws explain many phenomena) and **reductionism** (complex systems explained by simpler constituents).
3. Four fundamental forces: **gravitational** (weakest, long range, relative strength 1), **weak nuclear** (about 10²⁵), **electromagnetic** (about 10³⁶), **strong nuclear** (about 10³⁸, strongest).
4. Conservation laws: energy, linear momentum, angular momentum, charge.

**Worked example**
Ratio of electromagnetic to gravitational strength is about 10³⁶, so in an atom the electric attraction dominates the gravitational pull between electron and proton.

**Common errors**
- Saying the weak nuclear force is weaker than gravity; it is far stronger than gravity.

> **🧠 Mnemonic — four forces from weakest to strongest**
> **Great Wizards Eat Strawberries**
> Great — Gravitational
> Wizards — Weak nuclear
> Eat — Electromagnetic
> Strawberries — Strong nuclear
> *Why it sticks:* initials G-W-E-S give the order of increasing strength.

### 1.2 Units and measurement

**Definition.** **Measurement** compares a physical quantity with a standard called a unit. The **SI** system has seven base units.

**Key facts**
1. Base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd). Supplementary: radian (rad) and steradian (sr).
2. Derived units: newton (kg m s⁻²), joule (kg m² s⁻²), watt (J s⁻¹), pascal (N m⁻²), hertz (s⁻¹).
3. **Significant figures** are the reliable digits plus one doubtful digit. Rules: all non-zero digits count; zeros between digits count; leading zeros do not; trailing zeros after a decimal point count.
4. In addition or subtraction, the answer has as many decimal places as the term with the fewest; in multiplication or division, as many significant figures as the factor with the fewest.

**Worked example**
Area of a rectangle 4.25 cm × 2.1 cm = 8.925 cm², rounded to 2 significant figures (as 2.1 has two) = 8.9 cm². Sum 12.11 + 0.3 = 12.41, rounded to one decimal place = 12.4.

**Common errors**
- Counting leading zeros in 0.0025 (it has 2 significant figures, not 4).

> **🧠 Mnemonic — seven SI base units**
> **Many Kids Sit And Kneel, Making Candles**
> Many — Metre (length)
> Kids — Kilogram (mass)
> Sit — Second (time)
> And — Ampere (current)
> Kneel — Kelvin (temperature)
> Making — Mole (amount)
> Candles — Candela (luminous intensity)
> *Why it sticks:* seven words, seven units, in the usual order.

### 1.3 Dimensional analysis

**Definition.** The **dimensions** of a quantity are the powers to which base quantities must be raised to represent it, written with [M], [L], [T], [A], [K], [mol], [cd].

**Key facts**
1. Velocity [LT⁻¹]; acceleration [LT⁻²]; force [MLT⁻²]; work and energy [ML²T⁻²]; power [ML²T⁻³]; pressure [ML⁻¹T⁻²]; momentum [MLT⁻¹].
2. **Principle of homogeneity**: every term of a correct equation has the same dimensions.
3. Uses: check equations, convert units, derive relations (up to a dimensionless constant).
4. Limitations: cannot give dimensionless constants; cannot handle sums of functions like sin or exponentials of dimensional arguments; fails if a quantity depends on more than three others in a product form.

**Rules**
If x = a + bt + ct², then [a] = [b][T] = [c][T²] = [x].

**Worked example**
Check s = ut + ½at². [s] = L; [ut] = LT⁻¹ × T = L; [½at²] = LT⁻² × T² = L. All terms equal L, so the equation is dimensionally correct. Derive time period of a simple pendulum T ∝ lᵃ gᵇ: [T] = Lᵃ(LT⁻²)ᵇ = L^(a+b) T^(−2b). So a + b = 0 and −2b = 1, b = −½, a = ½: T = k√(l/g).

**Common errors**
- Treating a dimensionally correct equation as necessarily true.

> **🧠 Mnemonic — dimensions of mechanical quantities**
> **F = M L T⁻² ; E = F × L**
> F — force [MLT⁻²]
> E — energy [ML²T⁻²] = force × length
> P — power = energy / time [ML²T⁻³]
> *Why it sticks:* build each from force by multiplying or dividing by L and T.

### 1.4 Errors in measurement

**Definition.** **Error** is the difference between the measured and true value. **Absolute error** Δa = |a_mean − a_i|; **relative error** = Δa_mean / a_mean; **percentage error** = relative error × 100 %.

**Key facts**
1. Systematic errors (instrumental, imperfection in technique, personal) vs random errors; least count error.
2. Combination: for sum or difference, add absolute errors: Δz = ΔA + ΔB. For product or quotient, add relative errors: Δz/z = ΔA/A + ΔB/B. For z = Aⁿ, Δz/z = n ΔA/A.
3. Arithmetic mean a_mean = (a₁ + a₂ + … + aₙ)/n.

**Worked example**
Length measured as 5.0 cm and 5.2 cm and 5.1 cm: mean = 5.1 cm; absolute errors 0.1, 0.1, 0 cm; mean absolute error = 0.2/3 = 0.07 cm; percentage error = 0.07/5.1 × 100 = 1.3 %. For a sphere of radius r with 2 % error in r, volume (∝ r³) has 3 × 2 = 6 % error.

**Common errors**
- Subtracting errors when subtracting quantities; absolute errors always add.

> **🧠 Mnemonic — combining errors**
> **Add-Sub: add absolute; Mul-Div: add relative**
> Sum/difference — add absolute errors
> Product/quotient — add relative (or percentage) errors
> Power n — multiply relative error by n
> *Why it sticks:* errors only ever accumulate, never cancel.

---

## Unit II — Kinematics

### 2.1 Motion in a straight line

**Definition.** **Kinematics** describes motion without its causes. **Displacement** is the shortest vector from initial to final position; **velocity** v = dx/dt; **acceleration** a = dv/dt.

**Key facts**
1. Average speed = total distance / total time; average velocity = displacement / time.
2. Area under a v–t graph = displacement; slope of v–t graph = acceleration; slope of x–t graph = velocity.
3. Free fall: a = g = 9.8 m s⁻² downward.

**Rules (constant acceleration)**
v = u + at; s = ut + ½at²; v² = u² + 2as; s_n (distance in the nth second) = u + a(2n − 1)/2. Symbols: u initial velocity, v final velocity, a acceleration (m s⁻²), t time (s), s displacement (m).

**Worked example**
A car starts from rest and reaches 20 m s⁻¹ in 5 s. a = (20 − 0)/5 = 4 m s⁻²; s = ½ × 4 × 5² = 50 m. A stone dropped from a 19.6 m tower: t = √(2h/g) = √(2 × 19.6/9.8) = 2 s; v = gt = 19.6 m s⁻¹.

**Common errors**
- Using these equations when acceleration is not constant; mixing up distance and displacement.

> **🧠 Mnemonic — the three kinematic equations**
> **VUAT, SUAT, VUAS**
> v = u + at (no s)
> s = ut + ½at² (no v)
> v² = u² + 2as (no t)
> *Why it sticks:* each equation is missing one of the five variables; pick the one without your unknown.

### 2.2 Motion in a plane

**Definition.** In two dimensions the position vector **r** = x î + y ĵ, velocity **v** = dr/dt, acceleration **a** = dv/dt; motion along each axis is independent.

**Key facts**
1. Components: v_x = dx/dt, v_y = dy/dt.
2. With constant acceleration: **v** = **u** + **a**t; **r** = **u**t + ½**a**t².
3. Speed |v| = √(v_x² + v_y²); direction tan θ = v_y / v_x.

**Worked example**
A particle has velocity (3 î + 4 ĵ) m s⁻¹. Speed = √(9 + 16) = 5 m s⁻¹, direction θ = tan⁻¹(4/3) = 53° from the x axis.

**Common errors**
- Adding speeds instead of vector components.

> **🧠 Mnemonic — independence of axes**
> **X and Y never talk**
> x motion — unaffected by y motion
> y motion — unaffected by x motion
> *Why it sticks:* two strangers on two roads.

### 2.3 Relative velocity

**Definition.** **Relative velocity** of A with respect to B is v_AB = v_A − v_B.

**Key facts**
1. For motion along a line, signs matter; v_BA = −v_AB.
2. River-boat problems: the resultant v = v_boat + v_river as vectors; shortest time when the boat heads perpendicular to the bank.

**Worked example**
Boat speed in still water 5 m s⁻¹, river flows at 3 m s⁻¹, width 100 m, heading perpendicular: time = 100/5 = 20 s; drift = 3 × 20 = 60 m.

**Common errors**
- Adding speeds when objects move in the same direction.

> **🧠 Mnemonic — direction trick**
> **Same direction subtract, opposite direction add**
> Same direction — |v_A − v_B|
> Opposite direction — v_A + v_B
> *Why it sticks:* trains overtaking move slowly; trains passing head-on move quickly.

### 2.4 Scalars and vectors

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction and obeys the triangle (parallelogram) law.

**Key facts**
1. Scalars: distance, speed, mass, time, energy, work. Vectors: displacement, velocity, acceleration, force, momentum, torque.
2. Resultant: R = √(A² + B² + 2AB cos θ), tan α = B sin θ /(A + B cos θ).
3. Resolution: A_x = A cos θ, A_y = A sin θ.
4. **Dot product** A·B = AB cos θ (scalar); **cross product** A × B = AB sin θ n̂ (vector, right-hand rule); A × B = −B × A.
5. î·î = 1, î·ĵ = 0, î × ĵ = k̂.

**Worked example**
Two forces 3 N and 4 N at 90°: R = √(9 + 16 + 0) = 5 N. Work done by 10 N force over 5 m at 60°: W = 10 × 5 × cos 60° = 25 J.

**Common errors**
- Using cos for the cross product and sin for the dot product.

> **🧠 Mnemonic — dot vs cross**
> **Dot = cos (scalar), Cross = sin (vector)**
> Dot — A·B = AB cos θ → scalar
> Cross — A×B = AB sin θ → vector
> *Why it sticks:* "Dot-Cos, Cross-Sin" alphabetical pairing.

### 2.5 Projectile motion

**Definition.** A **projectile** moves under gravity alone after being projected with speed u at angle θ to the horizontal.

**Key facts**
1. Horizontal velocity constant u cos θ; vertical a = −g.
2. Path is a parabola y = x tan θ − g x² /(2u² cos² θ).
3. Time of flight T = 2u sin θ / g; maximum height H = u² sin² θ /(2g); range R = u² sin 2θ / g.
4. Maximum range at θ = 45°, R_max = u²/g; ranges for θ and (90° − θ) are equal.

**Worked example**
u = 20 m s⁻¹, θ = 30°, g = 10 m s⁻² (rounded): T = 2 × 20 × 0.5 / 10 = 2 s; H = 400 × 0.25 / 20 = 5 m; R = 400 × sin 60° / 10 = 40 × 0.866 = 34.6 m.

**Common errors**
- Using sin θ for the horizontal component.

> **🧠 Mnemonic — projectile formulas**
> **T-H-R: 2usinθ/g , u²sin²θ/2g , u²sin2θ/g**
> T — time of flight (2 u sin θ / g)
> H — height (u² sin² θ / 2g)
> R — range (u² sin 2θ / g)
> *Why it sticks:* "Tall Hills Run": T, H, R each with one more power of u.

### 2.6 Uniform circular motion

**Definition.** Motion in a circle of radius r with constant speed v; the velocity changes direction, so there is a **centripetal acceleration** a_c = v²/r = ω²r directed to the centre.

**Key facts**
1. Angular velocity ω = Δθ/Δt = 2π/T = 2πν (rad s⁻¹); v = ωr.
2. Period T = 2πr/v; frequency ν = 1/T.
3. Centripetal force F = mv²/r = mω²r.

**Worked example**
Stone of 0.5 kg on a string of 1 m at 4 m s⁻¹: a_c = 16/1 = 16 m s⁻²; F = 0.5 × 16 = 8 N. Time period = 2π × 1 / 4 = 1.57 s.

**Common errors**
- Calling the centripetal force an additional force; it is the resultant of real forces.

> **🧠 Mnemonic — circular motion relations**
> **v = ωr, a = v²/r, T = 2π/ω**
> v — linear speed
> ω — angular speed
> r — radius
> *Why it sticks:* "v equals Omega-R", like "v = WR".

---

## Unit III — Laws of Motion

### 3.1 Newton's laws of motion

**Definition.** **First law**: a body stays at rest or in uniform motion unless acted on by an external force (inertia). **Second law**: the rate of change of momentum is proportional to the applied force, F = ma (for constant mass). **Third law**: to every action there is an equal and opposite reaction.

**Key facts**
1. Unit of force: newton, 1 N = 1 kg m s⁻².
2. Action and reaction act on different bodies, so they never cancel.
3. Free-body diagram: draw only forces on one body.
4. Weight W = mg.

**Rules**
F_net = ma = dp/dt. Lift accelerating up with a: apparent weight N = m(g + a); down: N = m(g − a).

**Worked example**
A 60 kg person in a lift accelerating upward at 2 m s⁻²: N = 60 × (9.8 + 2) = 708 N. In free fall (a = g), N = 0 (weightlessness).

**Common errors**
- Treating action and reaction as acting on the same body.

> **🧠 Mnemonic — three laws**
> **I-F-R**
> I — Inertia (first law)
> F — F = ma (second law)
> R — Reaction (third law)
> *Why it sticks:* "I Feel Right".

### 3.2 Momentum and impulse

**Definition.** **Momentum** p = mv (kg m s⁻¹). **Impulse** J = F Δt = Δp.

**Key facts**
1. **Conservation of linear momentum**: if net external force is zero, total momentum is constant.
2. Recoil of a gun, rocket propulsion.
3. Long contact time reduces force for the same impulse (cricket catching, airbags).

**Worked example**
Gun of mass 5 kg fires a 20 g bullet at 300 m s⁻¹: 0 = 0.02 × 300 + 5 × V; V = −6/5 = −1.2 m s⁻¹ (recoil 1.2 m s⁻¹). Impulse on a 0.15 kg ball changing velocity from +20 to −20 m s⁻¹ = 0.15 × (−20 − 20) = −6 N s.

**Common errors**
- Forgetting that velocity reversal changes the sign of p.

> **🧠 Mnemonic — impulse**
> **Impulse = FΔt = Δp**
> F — force
> Δt — time of contact
> Δp — change in momentum
> *Why it sticks:* a catcher "gives" with the ball to lengthen Δt and shrink F.

### 3.3 Friction

**Definition.** **Friction** is the force that opposes relative motion or its tendency between surfaces in contact.

**Key facts**
1. Static friction f_s ≤ μ_s N; limiting friction f_max = μ_s N; kinetic f_k = μ_k N, with μ_k < μ_s. Rolling friction is much smaller.
2. Angle of friction λ: tan λ = μ_s. Angle of repose θ: tan θ = μ_s.
3. Block on a rough incline slides if tan θ > μ_s.
4. Friction does not depend on the area of contact (for the laws used here).

**Rules**
f = μN, where μ is the coefficient of friction (dimensionless) and N is the normal reaction (N).

**Worked example**
Block of 5 kg on a floor with μ_s = 0.4: limiting friction = 0.4 × 5 × 9.8 = 19.6 N. A push of 15 N will not move it; friction equals 15 N (static, less than limit).

**Common errors**
- Always using f = μN even before the block starts moving.

> **🧠 Mnemonic — friction order**
> **Static > Kinetic > Rolling**
> Static — highest
> Kinetic — middle
> Rolling — lowest
> *Why it sticks:* "Stuck, Sliding, Smoothly rolling" — easier at each step.

### 3.4 Dynamics of circular motion

**Definition.** Motion in a circle requires a net inward (centripetal) force F = mv²/r supplied by tension, friction, gravity or the normal force.

**Key facts**
1. **Level road**: friction provides it; safe speed v_max = √(μ_s r g).
2. **Banked road** (no friction): tan θ = v²/(rg); with friction: v_max = √(rg (μ_s + tan θ)/(1 − μ_s tan θ)).
3. **Vertical circle**: minimum speed at the bottom for a complete loop v = √(5gr) and at the top v = √(gr).
4. Conical pendulum: T = 2π√(l cos θ / g).

**Worked example**
Car on a level curve of radius 50 m, μ_s = 0.5: v_max = √(0.5 × 50 × 9.8) = √245 = 15.7 m s⁻¹ (about 56 km h⁻¹). Banking angle for v = 20 m s⁻¹ at r = 40 m: tan θ = 400/(40 × 9.8) = 1.02, θ = 45.6°.

**Common errors**
- Including centrifugal force in an inertial frame analysis.

> **🧠 Mnemonic — vertical loop speeds**
> **5 at the bottom, 1 at the top (under the root)**
> Bottom — v² = 5gr
> Top — v² = gr
> *Why it sticks:* "Five down, One up".

---

## Unit IV — Work, Energy and Power

### 4.1 Work and power

**Definition.** **Work** W = F·d = F d cos θ (joule). **Power** P = W/t = F·v (watt).

**Key facts**
1. Work by a variable force W = ∫F dx = area under F–x graph.
2. Work is zero if displacement is zero or force ⊥ displacement; negative if the force opposes motion.
3. 1 horse power = 746 W; 1 kWh = 3.6 × 10⁶ J.

**Worked example**
A pump lifts 100 kg of water through 10 m in 20 s: W = mgh = 100 × 9.8 × 10 = 9800 J; P = 9800/20 = 490 W.

**Common errors**
- Calling kWh a unit of power (it is energy).

> **🧠 Mnemonic — work cases by angle**
> **0° max, 90° zero, 180° negative**
> 0° — W = Fd
> 90° — W = 0
> 180° — W = −Fd
> *Why it sticks:* cos 0 = 1, cos 90 = 0, cos 180 = −1.

### 4.2 Work–energy theorem

**Definition.** The work done by the net force equals the change in kinetic energy: W_net = ½mv² − ½mu².

**Key facts**
1. Valid for constant and variable forces.
2. Friction does negative work and reduces KE.

**Worked example**
A 2 kg body at 3 m s⁻¹ is pushed until speed is 5 m s⁻¹: W = ½ × 2 × (25 − 9) = 16 J.

**Common errors**
- Using total work including gravity inconsistently with potential energy.

> **🧠 Mnemonic — theorem**
> **W = ΔK**
> W — net work
> ΔK — change in kinetic energy
> *Why it sticks:* two symbols, one equal sign.

### 4.3 Kinetic and potential energy

**Definition.** **Kinetic energy** K = ½mv² = p²/2m. **Gravitational potential energy** U = mgh near the surface. **Spring potential energy** U = ½kx² (k spring constant in N m⁻¹).

**Key facts**
1. A **conservative force** does work independent of path; around a closed path work is zero (gravity, spring).
2. F = −dU/dx.
3. Kinetic energy is always positive.

**Worked example**
A spring k = 200 N m⁻¹ compressed by 0.1 m stores ½ × 200 × 0.01 = 1 J. A 2 kg book at 3 m has U = 2 × 9.8 × 3 = 58.8 J.

**Common errors**
- Taking potential energy as absolute rather than relative to a reference level.

> **🧠 Mnemonic — energy formulas**
> **Half-m-v-squared, m-g-h, Half-k-x-squared**
> K — ½mv²
> U (gravity) — mgh
> U (spring) — ½kx²
> *Why it sticks:* two halves and one mgh.

### 4.4 Conservation of energy

**Definition.** In an isolated system with only conservative forces, the total mechanical energy K + U is constant.

**Key facts**
1. Energy can change form but is neither created nor destroyed.
2. Mass–energy: E = mc² (c = 3 × 10⁸ m s⁻¹).
3. Free fall: mgh at top = ½mv² at bottom.

**Worked example**
Ball released from rest at 5 m: v = √(2gh) = √(2 × 9.8 × 5) = √98 = 9.9 m s⁻¹ on reaching the ground. Pendulum bob raised 0.2 m has speed at the bottom √(2 × 9.8 × 0.2) = 1.98 m s⁻¹.

**Common errors**
- Applying conservation of mechanical energy when friction acts.

> **🧠 Mnemonic — energy bookkeeping**
> **K + U = constant**
> K — falls as U rises
> U — falls as K rises
> *Why it sticks:* a see-saw.

### 4.5 Collisions

**Definition.** In an **elastic collision** both momentum and kinetic energy are conserved; in an **inelastic collision** only momentum is conserved; if the bodies stick together it is **perfectly inelastic**.

**Key facts**
1. Elastic in 1-D: v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂); v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁ + m₂).
2. Equal masses exchange velocities in a 1-D elastic collision.
3. Coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂); e = 1 elastic, e = 0 perfectly inelastic.
4. Perfectly inelastic: V = (m₁u₁ + m₂u₂)/(m₁ + m₂).

**Worked example**
2 kg at 4 m s⁻¹ hits 2 kg at rest and sticks: V = (2 × 4)/4 = 2 m s⁻¹. KE lost = ½ × 2 × 16 − ½ × 4 × 4 = 16 − 8 = 8 J.

**Common errors**
- Assuming kinetic energy is conserved in every collision.

> **🧠 Mnemonic — collision types**
> **E-I-P: Elastic, Inelastic, Perfectly inelastic**
> E — KE and momentum conserved (e = 1)
> I — only momentum (0 < e < 1)
> P — stick together (e = 0)
> *Why it sticks:* e values fall 1 → 0.

---

## Unit V — Motion of System of Particles and Rigid Body

### 5.1 Centre of mass

**Definition.** The **centre of mass** (CM) of a system is the point at which the whole mass may be considered concentrated for translational motion: **R** = Σmᵢ**r**ᵢ / Σmᵢ.

**Key facts**
1. For two particles on a line: x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).
2. CM of a uniform rod is at its midpoint, of a ring or sphere at the centre, of a triangle at its centroid.
3. External force: M **a**_cm = **F**_ext; internal forces do not change CM motion. If F_ext = 0 the CM moves with constant velocity.

**Worked example**
Masses 2 kg at x = 0 and 3 kg at x = 5 m: x_cm = (0 + 15)/5 = 3 m from the first mass.

**Common errors**
- Assuming CM must lie inside the body (a ring's CM is in empty space).

> **🧠 Mnemonic — CM formula**
> **Mass-weighted average position**
> Σ m r — moment of mass
> Σ m — total mass
> *Why it sticks:* it is a weighted average, like a class average weighted by credits.

### 5.2 Torque

**Definition.** **Torque** **τ** = **r** × **F**, magnitude τ = rF sin θ (N m); it is the turning effect of a force.

**Key facts**
1. τ = Iα (rotational analogue of F = ma).
2. Equilibrium of a rigid body: ΣF = 0 and Στ = 0.
3. A **couple** is two equal and opposite parallel forces; its torque = F × d (separation).
4. Principle of moments: at equilibrium, clockwise moment = anticlockwise moment.

**Worked example**
A 20 N force acts at 0.5 m from a hinge at 30° to the arm: τ = 0.5 × 20 × sin 30° = 5 N m. A uniform 1 m plank pivoted at its centre with 4 kg at 0.3 m on one side: the other side needs 2 kg at 0.6 m (4 × 0.3 = 2 × 0.6).

**Common errors**
- Using the total distance r instead of the perpendicular distance r sin θ.

> **🧠 Mnemonic — torque**
> **τ = r F sin θ**
> r — lever arm distance
> F — force
> sin θ — perpendicular component
> *Why it sticks:* "Turn = Radius × Force × Sin".

### 5.3 Angular momentum

**Definition.** **Angular momentum** **L** = **r** × **p**; for a rigid body about a fixed axis L = Iω (kg m² s⁻¹).

**Key facts**
1. τ = dL/dt.
2. **Conservation**: if net external torque is zero, L is constant (ice skater pulls arms in, ω increases).
3. Kepler's second law follows from conservation of angular momentum.

**Worked example**
A skater with I₁ = 4 kg m², ω₁ = 2 rad s⁻¹ pulls arms in to I₂ = 2 kg m²: ω₂ = I₁ω₁/I₂ = 8/2 = 4 rad s⁻¹. Kinetic energy rises from ½ × 4 × 4 = 8 J to ½ × 2 × 16 = 16 J; the skater does extra work.

**Common errors**
- Thinking that kinetic energy is also conserved when I changes.

> **🧠 Mnemonic — linear to rotational analogues**
> **m→I, v→ω, p→L, F→τ**
> m→I — mass becomes moment of inertia
> v→ω — velocity becomes angular velocity
> p→L — momentum becomes angular momentum
> F→τ — force becomes torque
> *Why it sticks:* every linear law has a rotational twin by swapping these four.

### 5.4 Moment of inertia

**Definition.** **Moment of inertia** I = Σmᵢrᵢ² (kg m²) measures a body's resistance to change in rotational motion about an axis.

**Key facts**
1. Radius of gyration k: I = Mk².
2. **Parallel axes theorem**: I = I_cm + Md² (d is the distance between parallel axes).
3. **Perpendicular axes theorem** (for a plane lamina): I_z = I_x + I_y.
4. Rotational kinetic energy ½Iω²; work-energy for rotation W = τθ.
5. Values of I for standard bodies (ring, disc, rod, sphere) are deleted by NBSE and are not taught; questions give I or k.

**Rules**
Rotational equation: τ = Iα; kinematics ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ.

**Worked example**
A flywheel with I = 0.5 kg m² under a torque of 2 N m: α = τ/I = 4 rad s⁻²; after 5 s, ω = 20 rad s⁻¹ and K = ½ × 0.5 × 400 = 100 J. Parallel axes: a body with I_cm = 2 kg m² and M = 4 kg about an axis 0.5 m away: I = 2 + 4 × 0.25 = 3 kg m².

**Common errors**
- Applying the parallel axes theorem when neither axis passes through the CM.

> **🧠 Mnemonic — theorems**
> **Parallel: Plus Md²; Perpendicular: Plane Pair-sum**
> Parallel axes — I = I_cm + Md²
> Perpendicular axes — I_z = I_x + I_y (flat bodies only)
> *Why it sticks:* P with P, and P with P.

### 5.5 Rolling motion

**Definition.** **Rolling** is a combination of translation of the CM and rotation about it; pure rolling means v_cm = ωR (no slipping).

**Key facts**
1. Total kinetic energy K = ½Mv² + ½Iω² = ½Mv²(1 + k²/R²).
2. On an incline of height h without slipping: v = √[2gh/(1 + k²/R²)]; acceleration a = g sin θ /(1 + k²/R²).
3. The point of contact is instantaneously at rest.
4. A body with smaller k²/R² reaches the bottom first.

**Worked example**
A body with k²/R² = ½ rolling down h = 1.5 m: v = √(2 × 9.8 × 1.5 / 1.5) = √19.6 = 4.43 m s⁻¹, whereas a sliding block gets √(2 × 9.8 × 1.5) = 5.42 m s⁻¹.

**Common errors**
- Writing the energy as only ½Mv² for a rolling body.

> **🧠 Mnemonic — rolling KE**
> **Two halves: translate + rotate**
> ½Mv² — translation
> ½Iω² — rotation
> *Why it sticks:* a wheel moves forward and spins.

---

## Unit VI — Gravitation

### 6.1 Kepler's laws

**Definition.** Johannes Kepler's three laws describe planetary motion.

**Key facts**
1. **Law of orbits**: every planet moves in an ellipse with the Sun at one focus.
2. **Law of areas**: the line joining the Sun and planet sweeps equal areas in equal times (areal velocity constant; follows from conservation of angular momentum).
3. **Law of periods**: T² ∝ a³ (a = semi-major axis).
4. A planet moves faster near the Sun (perihelion).

**Worked example**
Planet with a = 4 AU: T² = 4³ = 64 (in years², with Earth as the unit); T = 8 years.

**Common errors**
- Putting the Sun at the centre of the ellipse.

> **🧠 Mnemonic — Kepler's laws**
> **O-A-P**
> O — Orbits are ellipses
> A — Areas swept equal
> P — Periods squared ∝ axes cubed
> *Why it sticks:* "Oh, A Planet!".

### 6.2 Universal law of gravitation

**Definition.** Every particle attracts every other with a force F = G m₁m₂ / r² along the line joining them.

**Key facts**
1. G = 6.67 × 10⁻¹¹ N m² kg⁻²; dimensions [M⁻¹L³T⁻²].
2. Acceleration due to gravity g = GM/R² ≈ 9.8 m s⁻² at Earth's surface.
3. Variation: at height h (h ≪ R) g' = g(1 − 2h/R); at depth d: g' = g(1 − d/R); at the centre g = 0; at the equator slightly less than at poles due to rotation and shape.
4. Mass of Earth M = gR²/G = 9.8 × (6.4 × 10⁶)²/6.67 × 10⁻¹¹ ≈ 6.0 × 10²⁴ kg.

**Worked example**
Force between two 1 kg masses 1 m apart = 6.67 × 10⁻¹¹ N. g at h = 320 km: 9.8 × (1 − 2 × 320/6400) = 9.8 × 0.9 = 8.82 m s⁻² (approximation). g at depth 640 km: 9.8 × (1 − 0.1) = 8.82 m s⁻².

**Common errors**
- Confusing G (universal constant) with g (local acceleration).

> **🧠 Mnemonic — variation of g**
> **Up 2, Down 1**
> Height h: g(1 − 2h/R)
> Depth d: g(1 − d/R)
> *Why it sticks:* the factor 2 goes with going up.

### 6.3 Gravitational potential energy

**Definition.** The **gravitational potential energy** of a mass m at distance r from the centre of the Earth is U = −GMm/r (zero at infinity).

**Key facts**
1. Gravitational potential V = −GM/r (J kg⁻¹).
2. Near the surface, the change ΔU = mgh (h ≪ R).
3. Gravity is conservative.

**Worked example**
U on Earth's surface for 1 kg: −GM/R = −(6.67 × 10⁻¹¹ × 6.0 × 10²⁴)/(6.4 × 10⁶) = −6.25 × 10⁷ J.

**Common errors**
- Forgetting that U is negative.

> **🧠 Mnemonic — sign of U**
> **Bound = Below zero**
> U < 0 — bound
> U = 0 — free at infinity
> *Why it sticks:* debts are negative; the satellite is in debt to Earth.

### 6.4 Escape velocity

**Definition.** The **escape velocity** is the minimum speed needed to escape the gravitational field without further propulsion: v_e = √(2GM/R) = √(2gR).

**Key facts**
1. For the Earth, v_e = 11.2 km s⁻¹; for the Moon, 2.4 km s⁻¹.
2. Independent of the mass and direction of projection.
3. v_e = √2 × v_orbital (surface).

**Worked example**
v_e = √(2 × 9.8 × 6.4 × 10⁶) = √(1.254 × 10⁸) = 1.12 × 10⁴ m s⁻¹ = 11.2 km s⁻¹.

**Common errors**
- Writing that v_e depends on the mass of the projectile.

> **🧠 Mnemonic — escape speed**
> **√2 times orbital**
> v_e = √2 v_o
> 11.2 = 1.414 × 7.9
> *Why it sticks:* "root two" links the two speeds.

### 6.5 Satellites

**Definition.** A **satellite** is a body revolving round a planet under its gravitational pull.

**Key facts**
1. Orbital speed v_o = √(GM/r) (r = R + h); near surface v_o = √(gR) = 7.9 km s⁻¹.
2. Period T = 2π√(r³/GM); near Earth ≈ 85 minutes.
3. **Geostationary** satellite: T = 24 h, orbit in the equatorial plane at height about 36,000 km, west to east.
4. Total energy E = −GMm/(2r) = −K; K = GMm/2r; U = −GMm/r.
5. Weightlessness in orbit: the satellite and occupants are in free fall.

**Worked example**
T for r = R = 6.4 × 10⁶ m: T = 2π√[(6.4 × 10⁶)³/(6.67 × 10⁻¹¹ × 6.0 × 10²⁴)] = 2π√(2.62 × 10²⁰/4.0 × 10¹⁴) = 2π × 809 = 5080 s ≈ 85 min.

**Common errors**
- Saying astronauts float because there is no gravity.

> **🧠 Mnemonic — satellite energies**
> **K : U : E = +1 : −2 : −1**
> K — +GMm/2r
> U — −GMm/r
> E — −GMm/2r
> *Why it sticks:* the total equals minus kinetic.

---

## Unit VII — Properties of Bulk Matter

### 7.1 Elasticity and Hooke's law

**Definition.** **Elasticity** is the property by which a body regains its shape after the deforming force is removed. **Stress** = force/area (N m⁻²); **strain** = fractional change.

**Key facts**
1. **Hooke's law**: within the elastic limit, stress ∝ strain; the ratio is the modulus of elasticity.
2. Young's modulus Y = (F/A)/(ΔL/L); bulk modulus B = −ΔP/(ΔV/V); shear modulus G = shear stress/shear strain; compressibility = 1/B.
3. Elastic potential energy per unit volume = ½ × stress × strain.
4. Typical Y: steel 2.0 × 10¹¹ Pa; copper 1.1 × 10¹¹ Pa. Poisson's ratio = lateral strain/longitudinal strain.
5. Stress–strain curve: proportional limit, elastic limit, yield point, ultimate strength, fracture.

**Worked example**
A steel wire of length 2 m, cross-section 1 mm² under a 100 N load: ΔL = FL/(AY) = 100 × 2/(1 × 10⁻⁶ × 2 × 10¹¹) = 1 × 10⁻³ m = 1 mm.

**Common errors**
- Using the diameter instead of the area A.

> **🧠 Mnemonic — three moduli**
> **Y-B-S: Young (length), Bulk (volume), Shear (shape)**
> Y — Young: length change
> B — Bulk: volume change
> S — Shear: shape change
> *Why it sticks:* "Yes, Bring Spices".

### 7.2 Pressure and Pascal's law

**Definition.** **Pressure** P = F/A (pascal, Pa = N m⁻²). **Pascal's law**: pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid.

**Key facts**
1. Pressure at depth h: P = P_a + ρgh; atmospheric pressure P_a = 1.013 × 10⁵ Pa; the pressure depends on depth, not on shape.
2. Hydraulic lift: F₂/F₁ = A₂/A₁.
3. Archimedes' principle and buoyancy: B = ρ_fluid V_sub g; a body floats if its density is less than the fluid's.
4. **Bernoulli's equation** (for steady, non-viscous, incompressible flow): P + ½ρv² + ρgh = constant; continuity A₁v₁ = A₂v₂.

**Worked example**
Hydraulic press: small piston area 5 cm², large 500 cm², force 50 N: F₂ = 50 × 500/5 = 5000 N. Pressure at 10 m depth in water: ρgh = 1000 × 9.8 × 10 = 9.8 × 10⁴ Pa, so absolute = 1.98 × 10⁵ Pa.

**Common errors**
- Adding atmospheric pressure to the gauge pressure incorrectly.

> **🧠 Mnemonic — Bernoulli terms**
> **P-K-U: Pressure, Kinetic, Potential**
> P — pressure
> ½ρv² — kinetic energy per unit volume
> ρgh — potential energy per unit volume
> *Why it sticks:* "Pay Kind Uncle".

### 7.3 Viscosity and Stokes' law

**Definition.** **Viscosity** is the internal friction of a fluid: F = ηA (dv/dx). **Stokes' law**: the viscous drag on a sphere of radius r moving with speed v is F = 6πηrv.

**Key facts**
1. η in poiseuille (Pa s); water ≈ 1 × 10⁻³ Pa s at 20 °C. Viscosity of liquids decreases with temperature; of gases increases.
2. **Terminal velocity** v_t = 2r²(ρ − σ)g/(9η) (ρ density of sphere, σ of fluid).
3. Streamline (laminar) flow vs turbulent; Reynolds number Re = ρvd/η: below about 1000 laminar, above about 2000 turbulent.

**Worked example**
Steel ball (r = 1 mm, ρ = 8000 kg m⁻³) in glycerin (σ = 1260 kg m⁻³, η = 0.83 Pa s): v_t = 2 × 10⁻⁶ × 6740 × 9.8/(9 × 0.83) = 0.132/7.47 = 0.0177 m s⁻¹ ≈ 1.8 cm s⁻¹.

**Common errors**
- Saying viscosity of liquids increases when heated.

> **🧠 Mnemonic — viscosity vs temperature**
> **Liquids Lose, Gases Gain**
> Liquids — η falls as T rises
> Gases — η rises as T rises
> *Why it sticks:* alliteration.

### 7.4 Surface tension

**Definition.** **Surface tension** S = F/l (N m⁻¹) is the force per unit length acting along a line on the liquid surface, or equivalently energy per unit area (J m⁻²).

**Key facts**
1. Excess pressure inside a drop = 2S/r; inside a soap bubble (two surfaces) = 4S/r.
2. Angle of contact θ: acute for water on glass (wets), obtuse for mercury on glass.
3. **Capillary rise** h = 2S cos θ /(rρg).
4. Surface tension decreases with temperature and impurities (detergents); S of water ≈ 0.072 N m⁻¹.

**Worked example**
Rise of water in a capillary of radius 0.5 mm (θ = 0, S = 0.072 N m⁻¹): h = 2 × 0.072/(0.5 × 10⁻³ × 1000 × 9.8) = 0.144/4.9 = 0.0294 m ≈ 2.9 cm. Excess pressure in a soap bubble of radius 1 cm: 4 × 0.03/0.01 = 12 Pa (S ≈ 0.03 N m⁻¹).

**Common errors**
- Using 2S/r for a soap bubble (it has two surfaces, so 4S/r).

> **🧠 Mnemonic — excess pressure**
> **Drop 2, Bubble 4**
> Liquid drop — 2S/r
> Soap bubble — 4S/r
> *Why it sticks:* a bubble has two skins, so double.

### 7.5 Thermal expansion

**Definition.** Most substances expand on heating. Coefficients: linear α = ΔL/(LΔT), area β = 2α, volume γ = 3α (per K or °C).

**Key facts**
1. Solids: ΔL = αLΔT. Liquids have only volume expansion; apparent expansion of a liquid in a container = real − that of the container.
2. Water anomaly: it contracts from 0 °C to 4 °C, with maximum density at 4 °C.
3. Gases: at constant pressure γ ≈ 1/273 per °C (Charles' law).

**Rules**
α : β : γ = 1 : 2 : 3.

**Worked example**
A steel rail 30 m long (α = 1.2 × 10⁻⁵ K⁻¹) heated by 40 K: ΔL = 1.2 × 10⁻⁵ × 30 × 40 = 0.0144 m = 1.44 cm.

**Common errors**
- Using γ = 2α for volumes.

> **🧠 Mnemonic — expansion coefficients**
> **1-2-3: line, area, volume**
> α — length
> 2α — area
> 3α — volume
> *Why it sticks:* the number equals the dimension count.

### 7.6 Specific heat and calorimetry

**Definition.** **Specific heat capacity** c = Q/(mΔT) (J kg⁻¹ K⁻¹). **Calorimetry** is the measurement of heat exchange; heat lost = heat gained.

**Key facts**
1. Q = mcΔT; heat capacity = mc; c of water = 4186 J kg⁻¹ K⁻¹ (1 cal = 4.186 J).
2. Water equivalent W = mc (in kg of water).
3. Principle of calorimetry: Σ(heat lost) = Σ(heat gained) when no heat escapes.

**Worked example**
200 g of water at 80 °C is mixed with 300 g at 20 °C: let final T be T. 0.2 × (80 − T) = 0.3 × (T − 20) → 16 − 0.2T = 0.3T − 6 → 22 = 0.5T → T = 44 °C.

**Common errors**
- Mixing grams and kilograms with J kg⁻¹ K⁻¹.

> **🧠 Mnemonic — calorimetry equation**
> **Q = m c Δ T**
> Q — heat
> m — mass
> c — specific heat
> ΔT — temperature change
> *Why it sticks:* "Q equals McDT" — reads like a name (Mc D T).

### 7.7 Change of state

**Definition.** **Latent heat** L = Q/m is the heat absorbed or released per unit mass during change of state at constant temperature.

**Key facts**
1. Latent heat of fusion of ice L_f = 3.33 × 10⁵ J kg⁻¹ (80 cal g⁻¹); vaporisation of water L_v = 2.26 × 10⁶ J kg⁻¹ (540 cal g⁻¹).
2. Changes: melting/freezing, vaporisation/condensation, sublimation (solid to gas). Triple point of water 273.16 K.
3. Boiling point rises with pressure; melting point of ice falls with pressure (regelation).

**Worked example**
Heat to convert 100 g of ice at 0 °C to water at 0 °C: Q = mL_f = 0.1 × 3.33 × 10⁵ = 3.33 × 10⁴ J. Heat to take 100 g of ice at −10 °C (c = 2100) to steam at 100 °C: 0.1 × 2100 × 10 + 3.33 × 10⁴ + 0.1 × 4186 × 100 + 0.1 × 2.26 × 10⁶ = 2100 + 33,300 + 41,860 + 226,000 = 303,260 J ≈ 3.03 × 10⁵ J.

**Common errors**
- Expecting temperature to change while a phase change is in progress.

> **🧠 Mnemonic — state changes**
> **Melt, Boil, Sublime**
> Melting — solid to liquid
> Boiling — liquid to gas
> Sublimation — solid to gas
> *Why it sticks:* "Make Big Soup".

### 7.8 Heat transfer

**Definition.** Heat flows by **conduction**, **convection** and **radiation**.

**Key facts**
1. **Conduction**: Q/t = KA(T₁ − T₂)/L, K thermal conductivity (W m⁻¹ K⁻¹).
2. **Convection**: bulk motion of the fluid (sea breeze, boiling).
3. **Radiation**: no medium needed; **Stefan–Boltzmann law** E = σT⁴ for a black body (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); **Wien's law** λ_m T = 2.9 × 10⁻³ m K; **Newton's law of cooling**: rate of cooling ∝ (T − T₀) for small differences.
4. Good absorbers are good emitters (Kirchhoff).

**Worked example**
A copper rod, K = 400 W m⁻¹ K⁻¹, A = 1 cm² = 10⁻⁴ m², L = 0.5 m, ends at 100 °C and 0 °C: Q/t = 400 × 10⁻⁴ × 100/0.5 = 8 W. Power radiated by a black body of area 0.01 m² at 500 K: σAT⁴ = 5.67 × 10⁻⁸ × 0.01 × 6.25 × 10¹⁰ = 35.4 W.

**Common errors**
- Using Celsius in Stefan's law; use kelvin.

> **🧠 Mnemonic — modes of heat transfer**
> **CCR: Conduction, Convection, Radiation**
> C — Conduction (solids, contact)
> C — Convection (fluids, flow)
> R — Radiation (no medium)
> *Why it sticks:* "Cold Cups Rest".

---

## Unit VIII — Thermodynamics

### 8.1 Thermal equilibrium (zeroth law)

**Definition.** Two systems are in **thermal equilibrium** if they have the same temperature. The **zeroth law**: if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.

**Key facts**
1. The zeroth law defines temperature.
2. Scales: C/5 = (F − 32)/9; K = C + 273.15.
3. State variables: P, V, T, internal energy U.

**Worked example**
98.6 °F: C = (98.6 − 32) × 5/9 = 37 °C; K = 310.15 K.

**Common errors**
- Using K = C + 273 for precise work without noting rounding.

> **🧠 Mnemonic — conversions**
> **C/5 = (F−32)/9 = (K−273)/5**
> C — Celsius
> F — Fahrenheit
> K — kelvin
> *Why it sticks:* three equal fractions.

### 8.2 First law of thermodynamics

**Definition.** Heat supplied to a system equals the change in internal energy plus the work done by the system: ΔQ = ΔU + ΔW.

**Key facts**
1. Work by gas W = ∫P dV = area under the P–V graph; isothermal W = nRT ln(V₂/V₁); adiabatic W = (P₁V₁ − P₂V₂)/(γ − 1).
2. Processes: **isothermal** (ΔT = 0, ΔU = 0, Q = W); **isochoric** (W = 0, Q = ΔU); **isobaric** (W = PΔV); **adiabatic** (Q = 0, PVᵞ = constant); cyclic (ΔU = 0).
3. C_p − C_v = R (Mayer's relation); γ = C_p/C_v.
4. Internal energy depends only on temperature for an ideal gas.

**Worked example**
A gas absorbs 500 J of heat and does 200 J of work: ΔU = 500 − 200 = 300 J. Isothermal expansion of 1 mol at 300 K from V to 2V: W = 1 × 8.31 × 300 × ln 2 = 2493 × 0.693 = 1728 J.

**Common errors**
- Getting the sign of W wrong (positive when the system expands).

> **🧠 Mnemonic — processes**
> **I-I-I-A: Isothermal, Isochoric, Isobaric, Adiabatic**
> Isothermal — T constant
> Isochoric — V constant
> Isobaric — P constant
> Adiabatic — Q = 0
> *Why it sticks:* the Greek prefixes iso-thermal (temperature), iso-choric (volume), iso-baric (pressure).

### 8.3 Second law of thermodynamics

**Definition.** **Kelvin–Planck**: no cyclic engine can convert all the heat from a single reservoir into work. **Clausius**: heat cannot flow by itself from a colder to a hotter body.

**Key facts**
1. Both statements are equivalent.
2. Entropy tends to increase in an isolated system.
3. Natural processes are irreversible.

**Worked example**
A refrigerator moves heat from cold to hot, but only if work is supplied from outside, consistent with the Clausius statement.

**Common errors**
- Believing a heat engine can be 100 % efficient.

> **🧠 Mnemonic — two statements**
> **KP for engines, C for coolers**
> Kelvin–Planck — engine can't be 100 %
> Clausius — heat won't flow uphill alone
> *Why it sticks:* "KP engine, C chill".

### 8.4 Reversible and irreversible processes

**Definition.** A **reversible process** can be retraced exactly in the opposite direction with no change in the surroundings; it is quasi-static, with no dissipation.

**Key facts**
1. Irreversible: free expansion, friction, heat conduction across a finite temperature difference, mixing, rusting.
2. A reversible process is an idealisation.

**Worked example**
A very slow isothermal expansion against a piston by small pressure changes approximates a reversible process; the sudden expansion of a gas into a vacuum is irreversible.

**Common errors**
- Calling any slow process reversible regardless of friction.

> **🧠 Mnemonic — causes of irreversibility**
> **F-C-M-D: Friction, Conduction, Mixing, Dissipation**
> F — Friction
> C — Conduction over finite ΔT
> M — Mixing
> D — Dissipative effects
> *Why it sticks:* "Fix Cracked Mugs, Dear".

### 8.5 Heat engines and refrigerators

**Definition.** A **heat engine** takes Q₁ from a hot source at T₁, does work W, and rejects Q₂ to a cold sink at T₂. A **refrigerator** does the reverse using work.

**Key facts**
1. Efficiency η = W/Q₁ = 1 − Q₂/Q₁. **Carnot engine** (reversible): η = 1 − T₂/T₁ (T in kelvin); no engine between the same temperatures is more efficient.
2. Coefficient of performance of a refrigerator α = Q₂/W = T₂/(T₁ − T₂) (Carnot).
3. Carnot cycle: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.

**Worked example**
Engine between 600 K and 300 K: η = 1 − 300/600 = 0.5 = 50 %. If it absorbs 1000 J, W = 500 J, rejects 500 J. Refrigerator between 270 K and 300 K: α = 270/30 = 9.

**Common errors**
- Using Celsius temperatures in the Carnot formula.

> **🧠 Mnemonic — Carnot cycle steps**
> **IE-AE-IC-AC**
> IE — isothermal expansion
> AE — adiabatic expansion
> IC — isothermal compression
> AC — adiabatic compression
> *Why it sticks:* two isothermals and two adiabatics alternate.

---

## Unit IX — Behaviour of Perfect Gas and Kinetic Theory of Gases

### 9.1 Equation of state of a perfect gas

**Definition.** A **perfect (ideal) gas** obeys PV = nRT at all pressures and temperatures.

**Key facts**
1. R = 8.31 J mol⁻¹ K⁻¹; PV = NkT with k = 1.38 × 10⁻²³ J K⁻¹ (N molecules).
2. Boyle: PV = constant (T fixed); Charles: V/T = constant (P fixed); Gay-Lussac: P/T = constant (V fixed).
3. Avogadro: equal volumes of gases at the same T and P have equal numbers of molecules; one mole occupies 22.4 L at STP.

**Worked example**
Volume of 2 mol of an ideal gas at 300 K and 1 atm (1.013 × 10⁵ Pa): V = nRT/P = 2 × 8.31 × 300/1.013 × 10⁵ = 4986/1.013 × 10⁵ = 0.0492 m³ = 49.2 L.

**Common errors**
- Using temperature in °C.

> **🧠 Mnemonic — gas laws**
> **BCG: Boyle (T), Charles (P), Gay-Lussac (V)**
> Boyle — constant T: P ∝ 1/V
> Charles — constant P: V ∝ T
> Gay-Lussac — constant V: P ∝ T
> *Why it sticks:* the law's letter group names the variable held constant in order T, P, V.

### 9.2 Kinetic theory of gases

**Definition.** The kinetic theory models a gas as a very large number of point molecules in random motion with elastic collisions and no intermolecular forces except during collisions.

**Key facts**
1. Pressure P = ⅓ ρ v²_rms = ⅓ (N/V) m v²_rms.
2. Average KE per molecule = (3/2) k T; T is proportional to the mean KE.
3. v_rms = √(3kT/m) = √(3RT/M); v_avg = √(8RT/πM); v_mp = √(2RT/M); v_rms : v_avg : v_mp = √3 : √(8/π) : √2.
4. Real gases deviate at high P and low T.

**Rules**
M is molar mass in kg mol⁻¹.

**Worked example**
v_rms of oxygen (M = 0.032 kg mol⁻¹) at 300 K: √(3 × 8.31 × 300/0.032) = √(233,719) = 483 m s⁻¹. Average KE of a molecule at 300 K: 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J.

**Common errors**
- Using grams in M.

> **🧠 Mnemonic — three speeds**
> **rms > avg > mp**
> rms — √3
> avg — √(8/π) ≈ 1.60
> mp — √2 ≈ 1.41
> *Why it sticks:* "Real Always More Probable", in size order.

### 9.3 Degrees of freedom

**Definition.** The **degrees of freedom** f of a molecule are the independent ways in which it can possess energy: translational, rotational and vibrational.

**Key facts**
1. Monatomic: f = 3 (translational). Diatomic (rigid, ordinary temperature): f = 5 (3 translational + 2 rotational). Linear triatomic: 5 (rigid); non-linear: 6.
2. At high temperature, vibrations add: diatomic f = 7.
3. γ = 1 + 2/f: monatomic 1.67, diatomic 1.40.

**Worked example**
For a diatomic gas, γ = 1 + 2/5 = 1.4, C_v = (5/2)R = 20.8 J mol⁻¹ K⁻¹, C_p = (7/2)R = 29.1 J mol⁻¹ K⁻¹.

**Common errors**
- Giving a diatomic molecule 6 degrees of freedom at room temperature.

> **🧠 Mnemonic — degrees of freedom**
> **3-5-6**
> 3 — monatomic
> 5 — diatomic
> 6 — non-linear polyatomic
> *Why it sticks:* three numbers rising with atoms.

### 9.4 Law of equipartition of energy

**Definition.** For a system in thermal equilibrium at temperature T, each quadratic degree of freedom contributes ½kT to the average energy per molecule (½RT per mole).

**Key facts**
1. Mean energy per molecule = (f/2) kT; internal energy of n mol U = (f/2) nRT.
2. C_v = (f/2)R; C_p = (f/2 + 1)R.
3. A vibrational mode counts twice (kinetic and potential), giving kT.

**Worked example**
Internal energy of 2 mol of a diatomic gas at 300 K: U = (5/2) × 2 × 8.31 × 300 = 12,465 J.

**Common errors**
- Forgetting that the law works only in classical limits.

> **🧠 Mnemonic — equipartition**
> **Half kT each**
> ½ kT — per degree of freedom per molecule
> ½ RT — per degree per mole
> *Why it sticks:* every degree gets an equal half-share.

### 9.5 Mean free path

**Definition.** The **mean free path** λ is the average distance a molecule travels between successive collisions: λ = 1/(√2 π n d²), where n is number density and d the molecular diameter.

**Key facts**
1. λ decreases with increasing pressure (n increases) and increases with temperature at constant pressure.
2. Typical value for air at STP: about 10⁻⁷ m (100 nm).
3. Collision frequency = v_avg/λ.

**Worked example**
Air at STP: n ≈ 2.7 × 10²⁵ m⁻³, d ≈ 3 × 10⁻¹⁰ m; λ = 1/(1.414 × 3.14 × 2.7 × 10²⁵ × 9 × 10⁻²⁰) = 1/(1.08 × 10⁷) = 9.3 × 10⁻⁸ m.

**Common errors**
- Confusing mean free path with molecular diameter.

> **🧠 Mnemonic — λ depends on**
> **n and d², inverse**
> n — more molecules, shorter path
> d — fatter molecules, shorter path
> *Why it sticks:* a crowded room with large people: you bump sooner.

---

## Unit X — Oscillations and Waves

*Forced and damped oscillations are deleted by NBSE and are not taught here.*

### 10.1 Simple harmonic motion (SHM)

**Definition.** **SHM** is periodic motion in which the restoring force (or acceleration) is proportional to the displacement from the mean position and directed towards it: F = −kx, a = −ω²x.

**Key facts**
1. Displacement x = A sin(ωt + φ); velocity v = Aω cos(ωt + φ) = ω√(A² − x²); acceleration a = −ω²x.
2. ω = 2π/T = 2πν; amplitude A, phase (ωt + φ), initial phase φ.
3. Maximum speed Aω at the mean position; maximum acceleration Aω² at the extremes.
4. Energy: K = ½mω²(A² − x²), U = ½mω²x², total E = ½mω²A² (constant).
5. Projection of uniform circular motion on a diameter is SHM.

**Worked example**
x = 0.1 sin(20t): A = 0.1 m, ω = 20 rad s⁻¹, T = 2π/20 = 0.314 s, v_max = 0.1 × 20 = 2 m s⁻¹, a_max = 0.1 × 400 = 40 m s⁻². At x = 0.06 m: v = 20 × √(0.01 − 0.0036) = 20 × 0.08 = 1.6 m s⁻¹.

**Common errors**
- Thinking acceleration is greatest at the mean position (it is zero there).

> **🧠 Mnemonic — SHM at extremes and centre**
> **Centre: fast, no push; Edge: slow, big push**
> Mean position — v maximum, a = 0
> Extreme — v = 0, a maximum
> *Why it sticks:* a swing: fastest at the bottom, momentarily still at the top.

### 10.2 Oscillations of a spring

**Definition.** A mass m attached to a spring of force constant k oscillates with F = −kx.

**Key facts**
1. ω = √(k/m); T = 2π√(m/k).
2. Series combination: 1/k = 1/k₁ + 1/k₂; parallel: k = k₁ + k₂.
3. T is independent of g and amplitude; for a vertical spring it is the same as horizontal.
4. If the spring is cut into n equal parts, each part has constant nk.

**Worked example**
m = 0.5 kg, k = 200 N m⁻¹: T = 2π√(0.5/200) = 2π × 0.05 = 0.314 s; frequency ν = 3.18 Hz. Two such springs in parallel: k = 400, T = 2π√(0.5/400) = 0.222 s.

**Common errors**
- Using the wrong rule for series and parallel (it is opposite to resistors in some textbooks).

> **🧠 Mnemonic — spring combinations**
> **Parallel adds, Series reciprocal**
> Parallel — k = k₁ + k₂
> Series — 1/k = 1/k₁ + 1/k₂
> *Why it sticks:* "Parallel Plus".

### 10.3 Simple pendulum

**Definition.** A **simple pendulum** is a point mass suspended by a light, inextensible string, oscillating through small angles (< 10°).

**Key facts**
1. T = 2π√(l/g), independent of mass and amplitude (for small angles).
2. Seconds pendulum: T = 2 s; l ≈ 0.994 m on Earth.
3. In a lift accelerating up with a: g_eff = g + a. On the Moon g is about one-sixth, so T is √6 times longer.
4. If l is the effective length including the bob's radius, plot T² against l (slope 4π²/g).

**Worked example**
l = 1.0 m, g = 9.8: T = 2π√(1/9.8) = 2π × 0.3194 = 2.006 s. For l = 0.25 m: T = 2π × 0.1597 = 1.003 s.

**Common errors**
- Measuring length to the top of the bob rather than to its centre.

> **🧠 Mnemonic — pendulum**
> **T = 2π√(l/g): long and low-gravity = slow**
> longer l — larger T
> weaker g — larger T
> *Why it sticks:* a long swing on the Moon is lazy.

### 10.4 Wave motion

**Definition.** A **wave** is a disturbance that transfers energy without transfer of matter. **Transverse** waves have particle motion perpendicular to propagation (string, light); **longitudinal** waves have motion along it (sound).

**Key facts**
1. Wavelength λ, frequency ν, period T = 1/ν, speed v = νλ.
2. Wave number k = 2π/λ; angular frequency ω = 2πν.
3. Mechanical waves need a medium; EM waves do not.
4. Sound is longitudinal, with compressions and rarefactions.

**Worked example**
A sound of 440 Hz in air at 340 m s⁻¹: λ = 340/440 = 0.773 m.

**Common errors**
- Thinking particles travel with the wave.

> **🧠 Mnemonic — wave types**
> **TPR / LPA**
> T — Transverse: Perpendicular (crest and trough)
> L — Longitudinal: Parallel (compression and rarefaction)
> *Why it sticks:* "Transverse is Perpendicular; Longitudinal is Parallel".

### 10.5 Speed of a travelling wave

**Definition.** A progressive wave travelling along +x: y(x, t) = A sin(kx − ωt + φ).

**Key facts**
1. v = ω/k = νλ.
2. Transverse wave on a string: v = √(T/μ) (T tension, μ mass per unit length).
3. Longitudinal wave in a solid rod: v = √(Y/ρ); in a fluid: v = √(B/ρ).
4. Sound in an ideal gas (**Newton–Laplace**): v = √(γP/ρ) = √(γRT/M); Newton's isothermal value √(P/ρ) is wrong; v ∝ √T. In air at 0 °C about 332 m s⁻¹ (at 20 °C about 343 m s⁻¹).

**Worked example**
Wire of mass per metre 5 × 10⁻³ kg under tension 80 N: v = √(80/5 × 10⁻³) = √16,000 = 126.5 m s⁻¹. Speed of sound at 27 °C relative to 0 °C: v₂/v₁ = √(300/273) = 1.048, so v₂ = 332 × 1.048 = 348 m s⁻¹.

**Common errors**
- Using isothermal (Newton) value; use adiabatic γ.

> **🧠 Mnemonic — speed formulas**
> **String √(T/μ); Gas √(γP/ρ); Solid √(Y/ρ)**
> String — tension over linear density
> Gas — gamma-pressure over density
> Solid rod — Young's modulus over density
> *Why it sticks:* "Stiffness over inertia" in each case.

### 10.6 Principle of superposition of waves

**Definition.** When two or more waves meet, the resultant displacement is the algebraic sum of the individual displacements: y = y₁ + y₂.

**Key facts**
1. Constructive interference: path difference nλ (phase difference 2nπ), amplitude A₁ + A₂.
2. Destructive: path difference (n + ½)λ (phase difference (2n + 1)π), amplitude |A₁ − A₂|.
3. Intensity I ∝ A².
4. Waves pass through each other unchanged.

**Worked example**
Two waves of amplitude 3 cm and 4 cm in phase: A = 7 cm; out of phase: A = 1 cm. At phase difference 90°: A = √(9 + 16) = 5 cm.

**Common errors**
- Adding intensities directly where interference occurs.

> **🧠 Mnemonic — interference conditions**
> **Whole = Wow (constructive), Half = Hush (destructive)**
> nλ — constructive
> (n + ½)λ — destructive
> *Why it sticks:* whole wavelengths shout, half wavelengths silence.

### 10.7 Standing waves

**Definition.** A **standing (stationary) wave** forms from two identical waves travelling in opposite directions, with fixed nodes (zero amplitude) and antinodes (maximum amplitude), separated by λ/2 between consecutive nodes.

**Key facts**
1. String fixed at both ends of length L: λ = 2L/n, ν_n = nv/2L (n = 1, 2, 3 … all harmonics); fundamental ν₁ = v/2L.
2. Open pipe: ν_n = nv/2L (all harmonics). Closed pipe: ν = (2n − 1)v/4L (odd harmonics only: ν, 3ν, 5ν).
3. Nodes: displacement zero, pressure variation maximum; antinodes: displacement maximum.
4. Resonance tube: L + 0.3 d = λ/4 (end correction e = 0.3d).

**Worked example**
A string 0.5 m long with v = 200 m s⁻¹: ν₁ = 200/(2 × 0.5) = 200 Hz; second harmonic 400 Hz. Closed pipe 0.85 m with v = 340 m s⁻¹: ν₁ = 340/(4 × 0.85) = 100 Hz; next 300 Hz.

**Common errors**
- Allowing even harmonics in a closed pipe.

> **🧠 Mnemonic — harmonics**
> **Closed = Odd only; Open and String = All**
> Closed pipe — 1, 3, 5, …
> Open pipe — 1, 2, 3, …
> String (fixed ends) — 1, 2, 3, …
> *Why it sticks:* "Closed Odd".

### 10.8 Beats

**Definition.** **Beats** are periodic variations of loudness when two sound waves of nearly equal frequencies superpose.

**Key facts**
1. Beat frequency = |ν₁ − ν₂| per second.
2. Resultant frequency (ν₁ + ν₂)/2; amplitude varies as 2A cos(π(ν₁ − ν₂)t).
3. Loading a tuning fork with wax lowers its frequency.
4. Used for tuning musical instruments.

**Worked example**
Forks of 256 Hz and 260 Hz sound together: 4 beats per second. An unknown fork gives 3 beats per second with a standard 512 Hz fork. Loading the unknown fork with wax lowers its frequency, and the beats rise to 5. So the unknown frequency was below 512 Hz: 512 − 3 = 509 Hz (after loading it is lower, e.g. 507 Hz, giving 5 beats).

**Common errors**
- Counting beats per minute rather than per second.

> **🧠 Mnemonic — beat frequency**
> **Difference, not sum**
> Δν = |ν₁ − ν₂|
> *Why it sticks:* beats are the "gap" between two notes.

### 10.9 Doppler effect

**Definition.** The **Doppler effect** is the apparent change in the frequency of a wave when the source and the observer are in relative motion.

**Key facts**
1. General formula: ν' = ν (v + v_o)/(v − v_s) where v_o and v_s are positive when observer moves towards the source and source moves towards the observer respectively. Source approaching: frequency rises; receding: falls.
2. Observer approaching: ν' = ν(v + v_o)/v; observer receding: ν(v − v_o)/v.
3. Source approaching: ν' = νv/(v − v_s); receding: νv/(v + v_s).
4. For light and v ≪ c: Δν/ν = v_r/c (red shift if receding).

**Worked example**
A whistle at 500 Hz moves towards a stationary observer at 20 m s⁻¹ (v = 340 m s⁻¹): ν' = 500 × 340/(340 − 20) = 531.3 Hz; receding: 500 × 340/360 = 472.2 Hz.

**Common errors**
- Putting the speed of the observer and source in the wrong places in the formula.

> **🧠 Mnemonic — Doppler signs**
> **Toward = Taller pitch, Away = Awkward low**
> Toward — higher frequency
> Away — lower frequency
> *Why it sticks:* an approaching ambulance siren shrieks, then drops.

---

## Unit XI — Practicals (Physics)

### 11.1 Practical and internal assessment (30 marks)

**Definition.** Practical work follows NBSE's *Laboratory Manual Book, Physics Class XI* (Academic Publishers, Kohima) for 30 of the 100 marks.

> ⚠️ Unverified — the split of the 30 practical marks (experiments, record, viva, project) and the exact list of experiments at Class XI Physics were not located; the list below is the typical NCERT-style set and must be confirmed with the school.

**Key facts**
1. **Vernier calipers**: least count (LC) = 1 MSD − 1 VSD = value of one main scale division / number of vernier divisions (e.g. 1 mm/10 = 0.1 mm = 0.01 cm). Reading = MSR + VSR × LC − zero error.
2. **Screw gauge**: LC = pitch / number of circular scale divisions (e.g. 1 mm/100 = 0.01 mm).
3. **Simple pendulum**: T² versus l graph; g = 4π²l/T².
4. Others: parallelogram law of forces, coefficient of friction on an inclined plane, Young's modulus of a wire, surface tension by capillary rise, viscosity by Stokes' method, specific heat of a solid, speed of sound by resonance tube, force constant of a spring, relation between frequency and length of a string (sonometer).

**Worked example**
Vernier: main scale reading 2.3 cm, 4th vernier division coincides, LC = 0.01 cm, zero error +0.02 cm: reading = 2.3 + 4 × 0.01 − 0.02 = 2.32 cm. Screw gauge: pitch 0.5 mm, 50 divisions → LC = 0.01 mm; reading 3 on the linear scale (1.5 mm) plus 27 divisions × 0.01 = 0.27 mm → 1.77 mm. Pendulum: l = 0.80 m, 20 oscillations in 36 s → T = 1.8 s; g = 4π² × 0.80/3.24 = 39.48 × 0.8/3.24 = 9.75 m s⁻².

**Common errors**
- Forgetting the zero error correction (subtract positive zero error).

> **🧠 Mnemonic — instruments' least count**
> **LC = Value / Divisions**
> Vernier — smallest main scale division ÷ number of vernier divisions
> Screw gauge — pitch ÷ number of circular divisions
> *Why it sticks:* "Least count is the lowest slice of the scale."

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | four forces from weakest to strongest | Great Wizards Eat Strawberries | Great — Gravitational; Wizards — Weak nuclear; Eat — Electromagnetic; Strawberries — Strong nuclear |
| 2 | seven SI base units | Many Kids Sit And Kneel, Making Candles | Many — Metre (length); Kids — Kilogram (mass); Sit — Second (time); And — Ampere (current); Kneel — Kelvin (temperature); Making — Mole (amount); Candles — Candela (luminous intensity) |
| 3 | dimensions of mechanical quantities | F = M L T⁻² ; E = F × L | F — force [MLT⁻²]; E — energy [ML²T⁻²] = force × length; P — power = energy / time [ML²T⁻³] |
| 4 | combining errors | Add-Sub: add absolute; Mul-Div: add relative | Sum/difference — add absolute errors; Product/quotient — add relative (or percentage) errors; Power n — multiply relative error by n |
| 5 | the three kinematic equations | VUAT, SUAT, VUAS | v = u + at (no s); s = ut + ½at² (no v); v² = u² + 2as (no t) |
| 6 | independence of axes | X and Y never talk | x motion — unaffected by y motion; y motion — unaffected by x motion |
| 7 | direction trick | Same direction subtract, opposite direction add | Same direction — /v_A − v_B/; Opposite direction — v_A + v_B |
| 8 | dot vs cross | Dot = cos (scalar), Cross = sin (vector) | Dot — A·B = AB cos θ → scalar; Cross — A×B = AB sin θ → vector |
| 9 | projectile formulas | T-H-R: 2usinθ/g , u²sin²θ/2g , u²sin2θ/g | T — time of flight (2 u sin θ / g); H — height (u² sin² θ / 2g); R — range (u² sin 2θ / g) |
| 10 | circular motion relations | v = ωr, a = v²/r, T = 2π/ω | v — linear speed; ω — angular speed; r — radius |
| 11 | three laws | I-F-R | I — Inertia (first law); F — F = ma (second law); R — Reaction (third law) |
| 12 | impulse | Impulse = FΔt = Δp | F — force; Δt — time of contact; Δp — change in momentum |
| 13 | friction order | Static > Kinetic > Rolling | Static — highest; Kinetic — middle; Rolling — lowest |
| 14 | vertical loop speeds | 5 at the bottom, 1 at the top (under the root) | Bottom — v² = 5gr; Top — v² = gr |
| 15 | work cases by angle | 0° max, 90° zero, 180° negative | 0° — W = Fd; 90° — W = 0; 180° — W = −Fd |
| 16 | theorem | W = ΔK | W — net work; ΔK — change in kinetic energy |
| 17 | energy formulas | Half-m-v-squared, m-g-h, Half-k-x-squared | K — ½mv²; U (gravity) — mgh; U (spring) — ½kx² |
| 18 | energy bookkeeping | K + U = constant | K — falls as U rises; U — falls as K rises |
| 19 | collision types | E-I-P: Elastic, Inelastic, Perfectly inelastic | E — KE and momentum conserved (e = 1); I — only momentum (0 < e < 1); P — stick together (e = 0) |
| 20 | CM formula | Mass-weighted average position | Σ m r — moment of mass; Σ m — total mass |
| 21 | torque | τ = r F sin θ | r — lever arm distance; F — force; sin θ — perpendicular component |
| 22 | linear to rotational analogues | m→I, v→ω, p→L, F→τ | m→I — mass becomes moment of inertia; v→ω — velocity becomes angular velocity; p→L — momentum becomes angular momentum; F→τ — force becomes torque |
| 23 | theorems | Parallel: Plus Md²; Perpendicular: Plane Pair-sum | Parallel axes — I = I_cm + Md²; Perpendicular axes — I_z = I_x + I_y (flat bodies only) |
| 24 | rolling KE | Two halves: translate + rotate | ½Mv² — translation; ½Iω² — rotation |
| 25 | Kepler's laws | O-A-P | O — Orbits are ellipses; A — Areas swept equal; P — Periods squared ∝ axes cubed |
| 26 | variation of g | Up 2, Down 1 | Height h: g(1 − 2h/R); Depth d: g(1 − d/R) |
| 27 | sign of U | Bound = Below zero | U < 0 — bound; U = 0 — free at infinity |
| 28 | escape speed | √2 times orbital | v_e = √2 v_o; 11.2 = 1.414 × 7.9 |
| 29 | satellite energies | K : U : E = +1 : −2 : −1 | K — +GMm/2r; U — −GMm/r; E — −GMm/2r |
| 30 | three moduli | Y-B-S: Young (length), Bulk (volume), Shear (shape) | Y — Young: length change; B — Bulk: volume change; S — Shear: shape change |
| 31 | Bernoulli terms | P-K-U: Pressure, Kinetic, Potential | P — pressure; ½ρv² — kinetic energy per unit volume; ρgh — potential energy per unit volume |
| 32 | viscosity vs temperature | Liquids Lose, Gases Gain | Liquids — η falls as T rises; Gases — η rises as T rises |
| 33 | excess pressure | Drop 2, Bubble 4 | Liquid drop — 2S/r; Soap bubble — 4S/r |
| 34 | expansion coefficients | 1-2-3: line, area, volume | α — length; 2α — area; 3α — volume |
| 35 | calorimetry equation | Q = m c Δ T | Q — heat; m — mass; c — specific heat; ΔT — temperature change |
| 36 | state changes | Melt, Boil, Sublime | Melting — solid to liquid; Boiling — liquid to gas; Sublimation — solid to gas |
| 37 | modes of heat transfer | CCR: Conduction, Convection, Radiation | C — Conduction (solids, contact); C — Convection (fluids, flow); R — Radiation (no medium) |
| 38 | conversions | C/5 = (F−32)/9 = (K−273)/5 | C — Celsius; F — Fahrenheit; K — kelvin |
| 39 | processes | I-I-I-A: Isothermal, Isochoric, Isobaric, Adiabatic | Isothermal — T constant; Isochoric — V constant; Isobaric — P constant; Adiabatic — Q = 0 |
| 40 | two statements | KP for engines, C for coolers | Kelvin–Planck — engine can't be 100 %; Clausius — heat won't flow uphill alone |
| 41 | causes of irreversibility | F-C-M-D: Friction, Conduction, Mixing, Dissipation | F — Friction; C — Conduction over finite ΔT; M — Mixing; D — Dissipative effects |
| 42 | Carnot cycle steps | IE-AE-IC-AC | IE — isothermal expansion; AE — adiabatic expansion; IC — isothermal compression; AC — adiabatic compression |
| 43 | gas laws | BCG: Boyle (T), Charles (P), Gay-Lussac (V) | Boyle — constant T: P ∝ 1/V; Charles — constant P: V ∝ T; Gay-Lussac — constant V: P ∝ T |
| 44 | three speeds | rms > avg > mp | rms — √3; avg — √(8/π) ≈ 1.60; mp — √2 ≈ 1.41 |
| 45 | degrees of freedom | 3-5-6 | 3 — monatomic; 5 — diatomic; 6 — non-linear polyatomic |
| 46 | equipartition | Half kT each | ½ kT — per degree of freedom per molecule; ½ RT — per degree per mole |
| 47 | λ depends on | n and d², inverse | n — more molecules, shorter path; d — fatter molecules, shorter path |
| 48 | SHM at extremes and centre | Centre: fast, no push; Edge: slow, big push | Mean position — v maximum, a = 0; Extreme — v = 0, a maximum |
| 49 | spring combinations | Parallel adds, Series reciprocal | Parallel — k = k₁ + k₂; Series — 1/k = 1/k₁ + 1/k₂ |
| 50 | pendulum | T = 2π√(l/g): long and low-gravity = slow | longer l — larger T; weaker g — larger T |
| 51 | wave types | TPR / LPA | T — Transverse: Perpendicular (crest and trough); L — Longitudinal: Parallel (compression and rarefaction) |
| 52 | speed formulas | String √(T/μ); Gas √(γP/ρ); Solid √(Y/ρ) | String — tension over linear density; Gas — gamma-pressure over density; Solid rod — Young's modulus over density |
| 53 | interference conditions | Whole = Wow (constructive), Half = Hush (destructive) | nλ — constructive; (n + ½)λ — destructive |
| 54 | harmonics | Closed = Odd only; Open and String = All | Closed pipe — 1, 3, 5, …; Open pipe — 1, 2, 3, …; String (fixed ends) — 1, 2, 3, … |
| 55 | beat frequency | Difference, not sum | Δν = /ν₁ − ν₂/ |
| 56 | Doppler signs | Toward = Taller pitch, Away = Awkward low | Toward — higher frequency; Away — lower frequency |
| 57 | instruments' least count | LC = Value / Divisions | Vernier — smallest main scale division ÷ number of vernier divisions; Screw gauge — pitch ÷ number of circular divisions |

---

## Sources
- Parent syllabus: `../NL_Class-11_Science-PCB.md` §3.2 and §3.4; `../NL_Class-11_Science-PCM.md` §3.1.
- NBSE, *Rationalised Higher Secondary Syllabus, Classes XI and XII* (unit-wise marks and Reduced / Deleted Contents).
- *Physics Class XI* (Srijan Publishers); *Laboratory Manual Book, Physics Class XI* (Academic Publishers, Kohima); reference: NCERT *Physics, Textbook for Class XI*; *Modern's abc of Physics*.
- Constants: standard NCERT values (G, R, k_B, N_A, latent heats, Y of steel); numerical examples use g = 9.8 m s⁻² unless stated.
