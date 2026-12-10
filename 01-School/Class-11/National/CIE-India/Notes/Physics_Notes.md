---
notes_for: school|CIE-India|Class-11
board: CIE-India (Cambridge International AS & A Level)
level: Class 11 (AS Level)
subject: Physics (9702)
textbook: Cambridge International AS & A Level Physics Coursebook (Sang, Jones, Chadha, Woodside; CUP, 3rd ed. 2020)
session: 2026-27
units_covered: 11
mnemonic_count: 45
last_written: 2026-10-09
---

# CIE-India Class 11 — Physics (9702, AS): Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-11_Science-PCM.md` section 3.2 (identical AS content in `../CIE-India_Class-11_Science-PCB.md` section 3.3) · Textbook: Cambridge International AS & A Level Physics Coursebook, CUP 3rd ed. 2020*

## How to use these notes

Each of the 11 AS units is a `##` section and every sub-topic in the syllabus table has its own `###` heading, in syllabus order. Each gives Definition, Key facts, Rules, a worked numerical example, Common errors and a Mnemonic (marked with the brain emoji; all collected at the end). Use g = 9.81 m s⁻² unless stated (Cambridge data sheet value). Papers: P1 MCQ (40 marks), P2 structured (60), P3 practical (40).

---

## Unit 1 — Physical quantities and units

### 1.1 SI base/derived units

**Definition.** A **physical quantity** = numerical magnitude × unit. **Base quantities** are the independent ones; **derived units** are products/quotients of base units.

**Key facts**
1. Six base quantities needed at AS: mass (kg), length (m), time (s), electric current (A), thermodynamic temperature (K), amount of substance (mol).
2. Prefixes: pico 10⁻¹², nano 10⁻⁹, micro 10⁻⁶, milli 10⁻³, centi 10⁻², deci 10⁻¹, kilo 10³, mega 10⁶, giga 10⁹, tera 10¹².
3. Derived examples: N = kg m s⁻²; J = kg m² s⁻²; W = kg m² s⁻³; Pa = kg m⁻¹ s⁻²; C = A s; V = kg m² s⁻³ A⁻¹; Ω = kg m² s⁻³ A⁻².
4. Estimates: mass of person ~ 70 kg; walking speed ~ 1.5 m s⁻¹; air density ~ 1.2 kg m⁻³.

**Rules.** Convert units by multiplying by powers of ten, e.g. 1 g cm⁻³ = 10⁻³ kg / 10⁻⁶ m³ = 1000 kg m⁻³.

**Worked example.** Express the pascal in base units. p = F/A, F = kg m s⁻², A = m². So Pa = kg m s⁻² / m² = kg m⁻¹ s⁻².

**Common errors.** Writing 1 cm³ = 10⁻² m³ (correct: 10⁻⁶ m³). Treating the gram as the SI base unit (it is the kilogram). Writing "ms" for metres per second.

> **🧠 Mnemonic — SI base quantities (AS set)**
> **"Many Little Tigers Can Take Mice"**
> M — mass (kg)
> L — length (m)
> T — time (s)
> C — current (A)
> T — temperature (K)
> M — mole (mol)
> *Why it sticks:* a tiny cat-and-mouse scene, six words for six quantities.

### 1.2 Homogeneity

**Definition.** An equation is **homogeneous** (dimensionally consistent) if every term has the same base units.

**Key facts**
1. Homogeneity is necessary, not sufficient: a homogeneous equation can still be wrong (numerical constants such as ½ or 2π are dimensionless and invisible).
2. Only quantities of the same unit may be added or subtracted.
3. Arguments of sin, cos, exp, log must be dimensionless.

**Rules.** Reduce each side to base units and compare.

**Worked example.** Test s = ut + ½at². Units: m; (m s⁻¹)(s) = m; (m s⁻²)(s²) = m. All terms are m, so homogeneous. Test v = u + at²: at² = m, not m s⁻¹, so it is wrong.

**Common errors.** Claiming a homogeneous equation is proved correct. Forgetting that ½ and π have no units. Comparing base-unit powers without expanding derived units like N or J.

> **🧠 Mnemonic — homogeneity checking steps**
> **SAME**
> S — Substitute base units for each quantity
> A — Apply to every term (left and right)
> M — Match the powers of kg, m, s, A
> E — Exclude constants (they are dimensionless)
> *Why it sticks:* every term must be the SAME.

### 1.3 Scalars and vectors

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction.

**Key facts**
1. Scalars: distance, speed, mass, time, energy, work, power, temperature, density, pressure, charge.
2. Vectors: displacement, velocity, acceleration, force, momentum, weight, impulse, field strength, torque (moment).
3. Pressure is a scalar although force is a vector (it acts equally in all directions in a fluid).
4. Current is treated as a scalar at AS.

**Rules.** Vector quantities are added by the vector rules (1.4), not by arithmetic.

**Worked example.** A runner does one lap of a 400 m track in 50 s. Average speed = 400/50 = 8.0 m s⁻¹; average velocity = displacement/time = 0/50 = 0.

**Common errors.** Calling speed and velocity interchangeable. Saying energy is a vector because it "has direction" of transfer. Treating pressure as a vector.

> **🧠 Mnemonic — common vectors**
> **"Dad Vows Anger For Many Weeks"**
> D — displacement
> V — velocity
> A — acceleration
> F — force
> M — momentum
> W — weight
> *Why it sticks:* a grumpy dad; all six are vectors.

### 1.4 Vector addition/resolution

**Definition.** The **resultant** is the single vector with the same effect as the vectors combined. **Resolving** replaces a vector by two perpendicular components.

**Key facts**
1. Add by the triangle (head-to-tail) or parallelogram rule.
2. For perpendicular vectors, magnitude R = √(A² + B²), angle θ = tan⁻¹(B/A).
3. Components of F at angle θ to the x-axis: Fx = F cos θ, Fy = F sin θ.
4. Subtraction: A − B = A + (−B).

**Rules.** Three coplanar forces in equilibrium form a closed triangle.

**Worked example.** A 50 N force acts 30° above the horizontal. Fx = 50 cos 30° = 43.3 N; Fy = 50 sin 30° = 25.0 N. Check: √(43.3² + 25.0²) = 50.0 N.

**Common errors.** Using sin for the component adjacent to the angle. Calculator in radians. Adding magnitudes 3 + 4 = 7 N for perpendicular forces instead of 5 N.

> **🧠 Mnemonic — which component gets cos**
> **SOH-CAH-TOA**
> SOH — sin = opposite / hypotenuse
> CAH — cos = adjacent / hypotenuse
> TOA — tan = opposite / adjacent
> *Why it sticks:* the standard trio; the component ADJACENT to the angle uses CAH.

### 1.5 Errors and uncertainties (absolute/percentage, combining)

**Definition.** **Systematic error** shifts all readings the same way (e.g. zero error); **random error** scatters readings about the true value. **Accuracy** = closeness to true value; **precision** = closeness of repeated readings to each other. **Absolute uncertainty** = ΔX in the same units; **percentage uncertainty** = (ΔX/X) × 100%.

**Key facts**
1. Single reading: uncertainty ≈ ± half the smallest division (analogue) or ± the smallest digit (digital) — Cambridge allows ± one smallest division for analogue if reading is hard.
2. Repeated readings: uncertainty = half the range (max − min)/2.
3. Zero error is systematic; repeating does not remove it; reduce random error by averaging.

**Rules**
- Add or subtract: absolute uncertainties add. (a ± b → Δa + Δb)
- Multiply or divide: percentage uncertainties add.
- Power: Xⁿ has percentage uncertainty n × %X.
- Graph: gradient uncertainty from steepest and shallowest lines of best fit; error bars.

**Worked example.** Resistance R = V/I, V = 6.0 ± 0.1 V, I = 0.50 ± 0.02 A. %V = 1.67%, %I = 4.0%; %R = 5.67%. R = 12.0 Ω, ΔR = 0.0567 × 12.0 = 0.68, so R = 12.0 ± 0.7 Ω (uncertainty to 1 s.f., value to the same decimal place). Another: density ρ = m/(πr²h) has %ρ = %m + 2(%r) + %h.

**Common errors.** Adding absolute uncertainties when multiplying. Forgetting the power multiplier for r². Quoting uncertainty to many s.f. Confusing accuracy with precision.

> **🧠 Mnemonic — combining uncertainties**
> **"Add Absolute for Plus, Add Percent for Product"**
> A — add (a ± b): absolute uncertainties
> A — add (a × b, a ÷ b): percentage uncertainties
> P — powers: multiply % by the power
> *Why it sticks:* the AAP rule; plus/minus is absolute, times/divide is percent.

---

## Unit 2 — Kinematics

### 2.1 Equations of uniformly accelerated motion

**Definition.** **Displacement** s is the distance from the start in a stated direction; **velocity** v = ds/dt; **acceleration** a = dv/dt. Motion is **uniformly accelerated** if a is constant.

**Key facts**
1. The "suvat" variables: s displacement, u initial velocity, v final velocity, a acceleration, t time.
2. Free fall near Earth, no air resistance: a = g = 9.81 m s⁻² downward, independent of mass.
3. Choose a positive direction and keep signs consistent.

**Rules** (constant a only)
- v = u + at
- s = ut + ½at²
- v² = u² + 2as
- s = ½(u + v)t

**Worked example.** A car brakes from 20 m s⁻¹ with a = −5.0 m s⁻². Stopping distance: 0 = 20² + 2(−5.0)s so s = 400/10 = 40 m. Time: 0 = 20 − 5t so t = 4.0 s.

**Common errors.** Using the equations when a varies. Mixing up signs for upward throws. Using v for the average velocity. Leaving t² as 2t.

> **🧠 Mnemonic — which suvat equation**
> **"Missing Letter Picks the Equation"**
> Missing t → v² = u² + 2as
> Missing s → v = u + at
> Missing v → s = ut + ½at²
> Missing a → s = ½(u + v)t
> *Why it sticks:* list the three knowns, find the absent variable, pick the equation that lacks it.

### 2.2 Graphical analysis

**Definition.** Motion graphs encode kinematic quantities in their gradients and areas.

**Key facts**
1. s–t graph: gradient = velocity; curve steepening = acceleration.
2. v–t graph: gradient = acceleration; area under = displacement (areas below the axis are negative).
3. a–t graph: area under = change in velocity.
4. Straight line on v–t means constant a; horizontal means constant velocity.
5. Terminal velocity: v–t curve flattens as drag equals weight, a → 0.

**Rules.** Instantaneous value = gradient of the tangent. Average velocity = total displacement/total time.

**Worked example.** v rises uniformly from 0 to 12 m s⁻¹ in 4.0 s, stays at 12 m s⁻¹ for 6.0 s, then falls to 0 in 2.0 s. Distance = ½(4)(12) + (6)(12) + ½(2)(12) = 24 + 72 + 12 = 108 m. Initial acceleration = 12/4 = 3.0 m s⁻².

**Common errors.** Reading a v–t graph's height as distance. Gradient of s–t described as acceleration. Forgetting a negative area. Using the chord instead of a tangent.

> **🧠 Mnemonic — gradient and area meanings**
> **"Slope Says Rate, Area Adds Up"**
> s–t slope → velocity
> v–t slope → acceleration
> v–t area → displacement
> a–t area → change in velocity
> *Why it sticks:* slope is a rate, area is accumulation.

### 2.3 Projectile motion

**Definition.** A **projectile** moves under gravity alone; its horizontal and vertical motions are independent.

**Key facts**
1. Horizontal: constant velocity, ux = u cos θ, a = 0 (no air resistance).
2. Vertical: constant acceleration g downwards, uy = u sin θ.
3. At the top, vy = 0 but vx remains.
4. The path is a parabola; range is maximum at 45° on level ground.
5. Air resistance shortens range and lowers the peak.

**Rules.** Time of flight (level ground) T = 2u sin θ / g; range R = u² sin 2θ / g; maximum height H = u² sin² θ / (2g). Apply suvat separately to x and y.

**Worked example.** A ball is kicked at 20 m s⁻¹ at 30° above horizontal. uy = 10 m s⁻¹, ux = 17.3 m s⁻¹. T = 2(10)/9.81 = 2.04 s. R = 17.3 × 2.04 = 35.3 m. H = 10²/(2 × 9.81) = 5.10 m.

**Common errors.** Applying g to the horizontal motion. Setting vx = 0 at the top. Using the full speed in the vertical equation. Forgetting that a horizontal launch has uy = 0.

> **🧠 Mnemonic — projectile approach**
> **SPLIT**
> S — Separate x and y
> P — Pick components u cos θ and u sin θ
> L — Look: x has a = 0, y has a = −g
> I — Identify time as the link between them
> T — Thus solve with suvat
> *Why it sticks:* split the motion and time joins the halves.

---

## Unit 3 — Dynamics

### 3.1 Newton's laws

**Definition.** **N1:** a body stays at rest or in uniform motion in a straight line unless acted on by a resultant force. **N2:** the resultant force is proportional to the rate of change of momentum, F = Δp/Δt, in the direction of the force. **N3:** if body A exerts a force on B, B exerts an equal and opposite force on A, of the same type, on a different body.

**Key facts**
1. For constant mass F = ma; 1 newton is the force giving 1 kg an acceleration of 1 m s⁻².
2. N3 pairs: same type, equal magnitude, opposite direction, act on different bodies, simultaneous.
3. Drag increases with speed; terminal velocity occurs when resultant force is zero.
4. Free-body diagrams show forces on one body only.

**Rules.** ΣF = ma along each axis. Inclined plane: along slope mg sin θ, perpendicular mg cos θ.

**Worked example.** A 2.0 kg trolley is pulled up a smooth 30° slope by a 15 N force parallel to it. Net force = 15 − 2.0 × 9.81 × sin 30° = 15 − 9.81 = 5.19 N; a = 5.19/2.0 = 2.6 m s⁻² up the slope.

**Common errors.** Calling weight and normal reaction an N3 pair (different types, same body). Thinking motion needs a resultant force. Using mg cos θ along the slope.

> **🧠 Mnemonic — N3 pair test**
> **SOTS**
> S — Same type of force
> O — Opposite direction, equal size
> T — acting on Two different bodies
> S — Simultaneous
> *Why it sticks:* if both forces act on one body, it is not an N3 pair.

### 3.2 Mass/weight

**Definition.** **Mass** m is a measure of a body's inertia (kg, scalar). **Weight** W is the gravitational force on it, W = mg (N, vector, downward).

**Key facts**
1. Mass is constant everywhere; weight depends on g (Earth 9.81, Moon ~1.6 N kg⁻¹).
2. g is both gravitational field strength (N kg⁻¹) and free-fall acceleration (m s⁻²).
3. Apparent weight = normal reaction on you; in a lift accelerating up, R = m(g + a).

**Rules.** W = mg. Weight is measured with a spring balance, mass with a beam balance.

**Worked example.** A 60 kg person stands in a lift accelerating up at 1.5 m s⁻². R − mg = ma so R = 60(9.81 + 1.5) = 679 N (true weight 589 N).

**Common errors.** Quoting weight in kg. Saying astronauts are weightless because "gravity is zero" in orbit. Mixing mass and weight when converting.

> **🧠 Mnemonic — mass vs weight**
> **"Mass Is Intrinsic, Weight Wanders"**
> M — mass in kg, scalar, constant
> I — inertia measure
> W — weight in N, vector, varies with g
> *Why it sticks:* weight "wanders" from planet to planet.

### 3.3 Linear momentum and conservation

**Definition.** **Linear momentum** p = mv (kg m s⁻¹, vector). **Principle of conservation of momentum:** the total momentum of a system of interacting bodies remains constant provided no resultant external force acts.

**Key facts**
1. Applies to all collisions and explosions in a closed system.
2. Total momentum before = after, in each direction separately.
3. Newton's 2nd law in momentum form: F = Δp/Δt.
4. In an explosion from rest, total p = 0 so fragments move off in opposite directions.

**Rules.** m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (with signs).

**Worked example.** A 1.2 kg trolley at 3.0 m s⁻¹ hits a stationary 0.80 kg trolley and they stick. (1.2)(3.0) = (2.0)v so v = 1.8 m s⁻¹. KE before = ½(1.2)(9) = 5.4 J, after = ½(2.0)(1.8²) = 3.24 J; 2.16 J was lost.

**Common errors.** Ignoring direction signs. Applying conservation of KE to a sticking collision. Forgetting external force like friction on the system.

> **🧠 Mnemonic — momentum conservation checklist**
> **CLOSE**
> C — Choose a positive direction
> L — List all bodies and velocities
> O — Only if no external force
> S — Sum p before = sum p after
> E — Evaluate (and test KE)
> *Why it sticks:* the system must be CLOSEd.

### 3.4 Elastic vs inelastic collisions

**Definition.** In an **elastic collision** total kinetic energy is conserved; in an **inelastic collision** it is not (some becomes thermal/sound/deformation energy). **Perfectly inelastic** = bodies stick together (maximum KE loss).

**Key facts**
1. Momentum is conserved in all collisions (closed system).
2. Total energy is always conserved.
3. For elastic collisions, relative speed of approach = relative speed of separation.
4. Real macroscopic collisions are inelastic; gas molecule collisions are elastic.

**Rules.** Elastic head-on: u₁ − u₂ = v₂ − v₁.

**Worked example.** A 2.0 kg mass at 4.0 m s⁻¹ collides elastically with a stationary 2.0 kg mass. Equal masses exchange velocities: v₁ = 0, v₂ = 4.0 m s⁻¹. Check KE: ½(2)(16) = 16 J before and after.

**Common errors.** Saying momentum is lost in inelastic collisions. Saying energy is lost (it is transformed). Assuming equal-mass collisions are always elastic.

> **🧠 Mnemonic — collision types**
> **"MEK"**
> M — Momentum always conserved
> E — Energy total always conserved
> K — Kinetic energy conserved only if elastic
> *Why it sticks:* three letters, only K is conditional.

### 3.5 Impulse

**Definition.** **Impulse** = force × time of contact = change in momentum, J = FΔt = Δp (N s = kg m s⁻¹).

**Key facts**
1. Area under a F–t graph = impulse.
2. Longer contact time reduces average force for the same Δp (airbags, crumple zones, bending knees).
3. For a rebound, Δp = m(v − (−u)) = m(v + u).

**Rules.** F_avg = Δp/Δt.

**Worked example.** A 0.15 kg ball arrives at 20 m s⁻¹ and leaves at 12 m s⁻¹ in the opposite direction; contact 8.0 ms. Δp = 0.15(12 + 20) = 4.8 N s. F = 4.8/0.008 = 600 N.

**Common errors.** Subtracting speeds for a rebound (must add when reversing). Using the final momentum instead of the change. Time left in ms.

> **🧠 Mnemonic — impulse facts**
> **"FAT Δp"**
> F — Force
> A — Area under F–t graph
> T — Time; F × t equals Δp
> *Why it sticks:* a FAT force over time gives a change of momentum.

---

## Unit 4 — Forces, density and pressure

### 4.1 Turning effects, moments, couples

**Definition.** The **moment** of a force about a point = force × perpendicular distance from the point to the line of action of the force (N m). A **couple** is a pair of equal, parallel, opposite forces not in the same line; its **torque** = one force × perpendicular distance between the lines of action.

**Key facts**
1. A couple produces rotation only, no resultant force.
2. Centre of gravity: the point where the whole weight of a body appears to act.
3. Moments are clockwise or anticlockwise (signs).

**Rules.** Moment = F × d⊥; torque of couple = F × d.

**Worked example.** Two 12 N forces, opposite, on a steering wheel of diameter 0.36 m. Torque = 12 × 0.36 = 4.3 N m.

**Common errors.** Using the distance along the force instead of the perpendicular distance. Treating a couple as having a resultant force. Moment of a couple taken as F × radius for both forces (double counts).

> **🧠 Mnemonic — moment calculation**
> **"Force times Perpendicular"**
> F — force
> P — perpendicular distance to line of action
> *Why it sticks:* if the distance is not at 90 degrees to the force, resolve it.

### 4.2 Equilibrium

**Definition.** A body is in **equilibrium** when there is no resultant force and no resultant moment. **Principle of moments:** for equilibrium, the sum of clockwise moments about any point = the sum of anticlockwise moments about that point.

**Key facts**
1. Translational equilibrium: ΣF = 0 (closed force triangle for three forces).
2. Rotational equilibrium: Στ = 0 about any point.
3. Choose the pivot where an unknown force acts to eliminate it.
4. Three non-parallel forces in equilibrium are concurrent.

**Rules.** ΣF = 0 and Σ(moments) = 0.

**Worked example.** A uniform 4.0 m plank of weight 100 N rests on supports at its ends; a 300 N child stands 1.0 m from the left. About left end: R_R × 4.0 = 100 × 2.0 + 300 × 1.0 = 500, R_R = 125 N. R_L = 400 − 125 = 275 N.

**Common errors.** Forgetting the plank's own weight at its centre. Using different pivots in the same equation. Not stating equilibrium conditions.

> **🧠 Mnemonic — conditions for equilibrium**
> **"Zero Force, Zero Turn"**
> F — resultant force = 0
> T — resultant moment = 0
> *Why it sticks:* neither moves nor spins.

### 4.3 Density

**Definition.** **Density** ρ = mass per unit volume (kg m⁻³).

**Key facts**
1. Water 1000 kg m⁻³ (1.00 g cm⁻³); air ~1.2 kg m⁻³; steel ~7800 kg m⁻³.
2. 1 g cm⁻³ = 1000 kg m⁻³.
3. Measure irregular solids by mass and displacement volume.

**Rules.** ρ = m/V.

**Worked example.** A metal cylinder of diameter 2.0 cm, length 5.0 cm has mass 128 g. V = π(0.010)²(0.050) = 1.571×10⁻⁵ m³. ρ = 0.128/1.571×10⁻⁵ = 8.1×10³ kg m⁻³.

**Common errors.** Using diameter as radius. Leaving g and cm in an SI equation. Mixing density and relative density.

> **🧠 Mnemonic — density triangle**
> **"M over V, Rho in the middle"**
> M — mass on top
> V — volume bottom-right
> ρ — density bottom-left
> *Why it sticks:* cover the one you want in the triangle.

### 4.4 Pressure in fluids, upthrust

**Definition.** **Pressure** p = F/A (Pa = N m⁻²). **Upthrust** is the net upward force on a body immersed in a fluid due to pressure increasing with depth; by **Archimedes' principle** it equals the weight of fluid displaced.

**Key facts**
1. Pressure due to a column: Δp = ρgh.
2. Upthrust = ρ_fluid × V_displaced × g.
3. Origin: pressure on the bottom face > top face.
4. Floating: upthrust = weight; floating object displaces its own weight of fluid.
5. Pressure at a depth acts equally in all directions.

**Rules.** p = F/A; Δp = ρgh; U = ρVg.

**Worked example.** A 0.0020 m³ block of mass 1.5 kg is fully submerged in water. U = 1000 × 0.0020 × 9.81 = 19.6 N; weight = 14.7 N; so it floats (U > W). Floating fraction submerged = 1.5/(1000×0.0020) = 0.75 of its volume.

**Common errors.** Using total depth including atmospheric pressure for gauge pressure. Using object density in U. Saying upthrust depends on depth (it does not for incompressible fluid).

> **🧠 Mnemonic — hydrostatic formulae**
> **"Rho Gee Aitch" and "Rho Vee Gee"**
> ρgh — pressure change at depth h
> ρVg — upthrust (V displaced)
> *Why it sticks:* both start with rho and gee, h for height, V for volume.

---

## Unit 5 — Work, energy and power

### 5.1 Work–energy theorem

**Definition.** **Work done** by a force = force × displacement in the direction of the force, W = Fs cos θ (J). The **work–energy theorem**: net work done on a body = change in its kinetic energy.

**Key facts**
1. 1 J = work done when a force of 1 N moves its point of application 1 m in the force's direction.
2. Force perpendicular to motion does no work (centripetal, normal reaction).
3. Area under a F–s graph = work done.
4. Principle of conservation of energy: energy cannot be created or destroyed, only converted.

**Rules.** W = Fs cos θ; W_net = ΔE_k = ½mv² − ½mu².

**Worked example.** A 1500 kg car travelling at 15 m s⁻¹ is stopped over 30 m by a constant force. W = 0 − ½(1500)(15²) = −1.69×10⁵ J. F = 1.69×10⁵/30 = 5.6 kN opposing motion.

**Common errors.** Forgetting cos θ. Treating energy and work as distinct units. Taking W negative as "no work".

> **🧠 Mnemonic — work formula**
> **"Force, Shift, Cos"**
> F — force
> s — displacement
> cos θ — component along motion
> *Why it sticks:* work only counts the part of the force that shifts it.

### 5.2 Kinetic and potential energy

**Definition.** **Kinetic energy** E_k = ½mv² is energy due to motion. **Gravitational potential energy** change ΔE_p = mgΔh is the energy due to position in a gravitational field.

**Key facts**
1. E_k ∝ v²: doubling v quadruples E_k.
2. Near Earth's surface g is constant, so ΔE_p = mgΔh.
3. Free fall: E_p + E_k = constant (no drag).
4. Energy forms: chemical, elastic, thermal, electrical, nuclear.

**Rules.** E_k = ½mv²; ΔE_p = mgΔh; v = √(2gh) from rest.

**Worked example.** A 0.50 kg ball falls 8.0 m from rest, but reaches 11.5 m s⁻¹. ΔE_p = 0.50 × 9.81 × 8.0 = 39.2 J. E_k = ½(0.5)(11.5²) = 33.1 J. Energy lost to air resistance = 6.1 J, so average drag = 6.1/8.0 = 0.76 N.

**Common errors.** Using h as total length of an incline instead of vertical height. Forgetting the square on v. Mass in grams.

> **🧠 Mnemonic — energy formulae**
> **"Half Mass Vee squared, Mass Gee Aitch"**
> ½mv² — kinetic
> mgh — gravitational potential
> *Why it sticks:* the rhyme gives both formulae.

### 5.3 Efficiency

**Definition.** **Efficiency** = (useful output energy (or power)) / (total input energy (or power)) × 100%.

**Key facts**
1. Always less than 100% for real machines.
2. Wasted energy appears as thermal energy and is dissipated.
3. Sankey diagrams show energy flow, arrow width proportional to energy.

**Rules.** η = E_useful / E_input = P_useful / P_input.

**Worked example.** A motor lifts a 40 kg load 5.0 m in 10 s, drawing 300 W. Useful power = 40 × 9.81 × 5.0/10 = 196 W. η = 196/300 = 65%.

**Common errors.** Dividing input by output. Using output power in watts and input in joules. Efficiency above 100%.

> **🧠 Mnemonic — efficiency ratio**
> **"Useful Over Total"**
> U — useful output
> O — over
> T — total input
> *Why it sticks:* the useful part is always the top of the fraction.

### 5.4 Power

**Definition.** **Power** is the rate of doing work (or transferring energy), P = W/t (W = J s⁻¹).

**Key facts**
1. For a constant force moving at constant speed, P = Fv.
2. Drag at constant velocity: engine force = drag force.
3. 1 kW h = 3.6×10⁶ J.

**Rules.** P = W/t = ΔE/t = Fv.

**Worked example.** A car travels at constant 25 m s⁻¹ against total resistance 800 N. P = Fv = 800 × 25 = 20 kW.

**Common errors.** Using P = Fv for non-constant F without caution. Mixing kW h with J. Treating power as energy.

> **🧠 Mnemonic — power formulae**
> **"Work per Time, Force times Velocity"**
> W/t — rate of work
> Fv — force times velocity
> *Why it sticks:* P = W/t becomes Fv because s/t = v.

---

## Unit 6 — Deformation of solids

### 6.1 Stress, strain, Young modulus

**Definition.** **Stress** σ = F/A (Pa). **Strain** ε = extension/original length = x/L (no unit). **Young modulus** E = stress/strain, valid in the region where stress ∝ strain. **Hooke's law:** extension is proportional to applied force up to the limit of proportionality.

**Key facts**
1. Spring constant k = F/x (N m⁻¹); the stiffness of a given sample.
2. Young modulus is a material property (Pa); steel ~2×10¹¹ Pa.
3. Experiment: long thin wire, measure diameter with micrometer at several points, extension with a marker/vernier scale, plot F against x; E = (gradient × L)/A.
4. Springs in series: 1/k = 1/k₁ + 1/k₂; in parallel: k = k₁ + k₂.

**Rules.** E = (F/A)/(x/L) = FL/(Ax).

**Worked example.** A steel wire 2.0 m long, diameter 0.40 mm, stretches 3.0 mm under 40 N. A = π(2.0×10⁻⁴)² = 1.257×10⁻⁷ m². Stress = 40/1.257×10⁻⁷ = 3.18×10⁸ Pa. Strain = 3.0×10⁻³/2.0 = 1.5×10⁻³. E = 3.18×10⁸/1.5×10⁻³ = 2.1×10¹¹ Pa (consistent with steel).

**Common errors.** Using diameter instead of radius for A. Confusing k with E. Using extension where total length is needed.

> **🧠 Mnemonic — stress, strain, modulus**
> **"SS over S, E = FL/Ax"**
> Stress = F/A
> Strain = x/L
> E = stress ÷ strain
> *Why it sticks:* Force over Area on top, Length over x below.

### 6.2 Elastic/plastic behaviour

**Definition.** **Elastic deformation:** the material returns to its original size when the load is removed. **Plastic deformation:** permanent deformation remains. **Elastic limit:** the maximum stress beyond which behaviour is plastic.

**Key facts**
1. Order along a stress–strain curve for a ductile metal: limit of proportionality, elastic limit, yield point, plastic region, ultimate tensile stress (UTS), fracture.
2. **Ductile** metals (copper) have a large plastic region; **brittle** materials (glass) fracture with almost no plastic region; **polymers** (rubber) show non-linear behaviour with hysteresis.
3. A loading/unloading curve for rubber shows a loop; the area between curves is thermal energy.
4. For a metal past the elastic limit, unloading follows a line parallel to the initial straight section, leaving permanent extension.

**Rules.** Stress–strain graph gradient = E in the linear part; area under it = strain energy per unit volume.

**Worked example.** A wire has a limit of proportionality at 250 MPa. Loaded to 300 MPa then unloaded, it does not return to zero extension, because 300 MPa lies beyond the elastic limit.

**Common errors.** Assuming the limit of proportionality and the elastic limit are always identical. Saying "elastic" means "stretchy". Missing that brittle materials fracture in the elastic region.

> **🧠 Mnemonic — stress–strain curve points**
> **"Please Eat Your Pie Until Full"**
> P — limit of Proportionality
> E — Elastic limit
> Y — Yield point
> P — Plastic region
> U — Ultimate tensile stress
> F — Fracture
> *Why it sticks:* the order along the curve, left to right.

### 6.3 Strain energy

**Definition.** **Strain energy** is the energy stored in a deformed material; it equals the work done in deforming it, i.e. the area under a force–extension graph.

**Key facts**
1. Linear region: E = ½Fx = ½kx².
2. Energy per unit volume = ½ × stress × strain = ½σε.
3. Non-linear: count squares or integrate.
4. For plastic deformation most work becomes thermal energy.

**Rules.** E = ½Fx = ½kx² = F²/(2k).

**Worked example.** A spring with k = 80 N m⁻¹ is stretched 0.15 m. E = ½(80)(0.15)² = 0.90 J. If it launches a 0.050 kg trolley with all of this, v = √(2×0.90/0.050) = 6.0 m s⁻¹.

**Common errors.** Using E = Fx without the half. Using area under a graph with F on the x-axis wrongly. Using the extension as total length.

> **🧠 Mnemonic — strain energy**
> **"Half F x, half k x squared"**
> ½Fx — triangle area
> ½kx² — with F = kx
> *Why it sticks:* area of a triangle always carries the half.

---

## Unit 7 — Waves

### 7.1 Progressive waves

**Definition.** A **progressive wave** transfers energy from one place to another without transferring matter. **Wavelength** λ is the distance between two successive points in phase; **frequency** f is the number of oscillations per second; **period** T = 1/f; **amplitude** is the maximum displacement from equilibrium.

**Key facts**
1. Wave speed v = fλ.
2. **Phase difference** φ = (Δx/λ) × 360° = (Δx/λ) × 2π rad; also φ = (Δt/T) × 2π.
3. Displacement–distance graph is a snapshot; displacement–time graph is the record at one point.
4. Waves: reflection, refraction, diffraction, interference; ripple tank and CRO used to study them.
5. A CRO gives period from time-base setting: T = divisions × time/div.

**Rules.** v = fλ; f = 1/T.

**Worked example.** A CRO trace shows 4.0 divisions per cycle at 2.5 ms/div. T = 10 ms, f = 100 Hz. If the wave is a sound with v = 340 m s⁻¹, λ = 3.4 m. Two points 0.85 m apart have φ = (0.85/3.4) × 360° = 90°.

**Common errors.** Treating peak-to-peak as the amplitude. Confusing wavelength and period axes. Forgetting that wavelength changes on refraction but frequency does not.

> **🧠 Mnemonic — wave quantities**
> **"Velocity = Fred Lambda"**
> v — velocity
> f — frequency
> λ — wavelength
> *Why it sticks:* v = fλ, read "Fred" as f and λ.

### 7.2 Intensity

**Definition.** **Intensity** I is the power transmitted per unit cross-sectional area perpendicular to the direction of wave travel (W m⁻²).

**Key facts**
1. Intensity ∝ amplitude² (I ∝ A²).
2. For a point source in all directions, I = P/(4πr²), obeying the inverse square law.
3. Doubling amplitude quadruples intensity.

**Rules.** I = P/A; I ∝ A²; I ∝ 1/r².

**Worked example.** A 100 W lamp radiates uniformly; at r = 2.0 m, I = 100/(4π × 4.0) = 1.99 W m⁻². At 4.0 m, I = 0.50 W m⁻² (factor 1/4 for double distance).

**Common errors.** Using I ∝ A. Using circumference rather than sphere area. Forgetting the inverse-square law only applies to point sources without absorption.

> **🧠 Mnemonic — intensity proportions**
> **"Square Amplitude, Inverse Square Distance"**
> I ∝ A²
> I ∝ 1/r²
> *Why it sticks:* two squares, one up, one down.

### 7.3 Transverse/longitudinal

**Definition.** In a **transverse** wave the oscillations are perpendicular to the direction of energy transfer; in a **longitudinal** wave they are parallel to it.

**Key facts**
1. Transverse: light and all EM waves, waves on strings, water ripples (approximately), S seismic waves. Can be polarised.
2. Longitudinal: sound, P seismic waves, compression waves in a spring. Cannot be polarised.
3. Longitudinal waves consist of compressions and rarefactions.
4. Sound needs a medium; EM waves do not.

**Rules.** Only transverse waves show polarisation.

**Worked example.** A slinky pulsed along its length with 12 compressions in 3.0 m and 20 Hz: λ = 3.0/12 = 0.25 m so v = 20 × 0.25 = 5.0 m s⁻¹.

**Common errors.** Saying particles travel with the wave. Calling sound transverse. Saying longitudinal waves have crests and troughs (they have compressions/rarefactions).

> **🧠 Mnemonic — direction rule**
> **"Transverse = Turn right-angle; Longitudinal = Line"**
> T — transverse, perpendicular
> L — longitudinal, parallel along the line
> *Why it sticks:* L for Line, T for Turn.

### 7.4 Doppler effect (sound)

**Definition.** The **Doppler effect** is the change in observed frequency when there is relative motion between source and observer.

**Key facts**
1. Source approaching: wavefronts bunch up, observed f higher; receding: lower.
2. Only the speed of the source is at AS: f₀ = f_s × v/(v ± v_s), minus when the source moves towards the observer, plus when it moves away.
3. Applications: radar speed guns, blood flow, red shift (EM version).

**Rules.** f₀ = f_s v/(v ± v_s).

**Worked example.** An ambulance siren of 800 Hz approaches at 30 m s⁻¹ (v = 340). f₀ = 800 × 340/(340 − 30) = 877 Hz. Receding: 800 × 340/370 = 735 Hz.

**Common errors.** Using + for an approaching source. Changing the wave speed (v is fixed by the medium). Saying source emits a higher frequency (it is only observed higher).

> **🧠 Mnemonic — sign in the denominator**
> **"Towards Takes Away"**
> Towards: v − v_s (denominator smaller, f rises)
> Away: v + v_s
> *Why it sticks:* towards you the denominator is reduced.

### 7.5 Electromagnetic spectrum

**Definition.** The **EM spectrum** is the continuous family of transverse waves of oscillating electric and magnetic fields that travel in a vacuum at c = 3.00×10⁸ m s⁻¹.

**Key facts** (long to short wavelength)
1. Radio (>10⁻¹ m), microwave (10⁻³ to 10⁻¹), infrared (7×10⁻⁷ to 10⁻³), visible (400–700 nm), ultraviolet (10⁻⁸ to 4×10⁻⁷), X-rays (10⁻¹¹ to 10⁻⁸), gamma (<10⁻¹¹ m).
2. Visible: red ~700 nm to violet ~400 nm.
3. All obey c = fλ and photon energy E = hf rises with frequency.
4. Same speed in vacuum, all can be polarised, reflect, refract, diffract.

**Rules.** c = fλ.

**Worked example.** A 100 MHz FM signal: λ = 3.00×10⁸/1.00×10⁸ = 3.00 m. Green light 550 nm: f = 3.00×10⁸/5.5×10⁻⁷ = 5.5×10¹⁴ Hz.

**Common errors.** Saying gamma rays are faster. Mis-ordering the spectrum. Saying X-rays are always shorter than gamma (the ranges overlap).

> **🧠 Mnemonic — EM spectrum order**
> **"Raging Martians Invaded Venus Using X-ray Guns"**
> R — radio
> M — microwave
> I — infrared
> V — visible
> U — ultraviolet
> X — X-rays
> G — gamma
> *Why it sticks:* radio (long) to gamma (short), in order.

### 7.6 Polarisation and Malus's law

**Definition.** **Polarisation** restricts the oscillations of a transverse wave to one plane. **Malus's law:** the intensity of plane-polarised light passing through an analyser is I = I₀ cos² θ, where θ is the angle between the polarisation direction and the transmission axis.

**Key facts**
1. Unpolarised light through a polariser: intensity halves and becomes plane-polarised.
2. Crossed polarisers (θ = 90°): zero transmitted intensity.
3. Evidence that light is transverse.
4. Uses: Polaroid sunglasses (reduce glare), stress analysis, LCD screens, TV aerials aligned to signal polarisation.

**Rules.** I = I₀ cos² θ.

**Worked example.** Polarised light of intensity 8.0 W m⁻² meets an analyser at 30°. I = 8.0 × cos² 30° = 8.0 × 0.75 = 6.0 W m⁻². If the light were unpolarised at 8.0, the polariser gives 4.0 first.

**Common errors.** Using cos instead of cos². Applying Malus to unpolarised light without the 50% step. Using it for sound.

> **🧠 Mnemonic — polariser rules**
> **"Half then Cos Square"**
> Unpolarised: intensity × ½ first
> Then I = I₀ cos² θ
> *Why it sticks:* halve once, square the cosine after.

---

## Unit 8 — Superposition

### 8.1 Stationary waves

**Definition.** A **stationary (standing) wave** is formed by the superposition of two progressive waves of the same frequency and amplitude travelling in opposite directions. It has **nodes** (zero amplitude) and **antinodes** (maximum amplitude) and transfers no net energy.

**Key facts**
1. Node to adjacent node (or antinode to antinode) = λ/2.
2. Between nodes particles vibrate in phase; across a node they are in antiphase.
3. String fixed at both ends: f_n = n v/(2L) = n f₁, n = 1, 2, 3 ... Fundamental has λ = 2L.
4. Closed pipe (one end closed): node at closed end, antinode at open end; f = (2n−1)v/(4L), only odd harmonics; fundamental λ = 4L.
5. Open pipe: antinodes at both ends; f = nv/(2L), all harmonics.
6. Measuring v of sound: resonance tube, or a microwave/sound reflection set-up with λ/2 spacings.

**Rules.** v = fλ; compare progressive waves: all points have the same amplitude, phase varies progressively.

**Worked example.** A closed pipe of length 0.25 m, v = 340 m s⁻¹. f₁ = 340/(4 × 0.25) = 340 Hz; next resonance 3f₁ = 1020 Hz. Open pipe of same length: f₁ = 340/0.50 = 680 Hz.

**Common errors.** Saying nodes are the "points of maximum displacement". Using λ = L for the fundamental in a closed pipe. Saying a stationary wave transports energy.

> **🧠 Mnemonic — nodes and antinodes in pipes**
> **"Closed = Node, Open = Antinode"**
> Closed end: node (air cannot move)
> Open end: antinode
> *Why it sticks:* a closed door blocks movement, an open one allows maximum.

### 8.2 Diffraction

**Definition.** **Diffraction** is the spreading of a wave as it passes through a gap or around an obstacle.

**Key facts**
1. Maximum diffraction when gap width ≈ wavelength; negligible when gap ≫ λ.
2. Wavelength and speed unchanged; only the shape of the wavefront changes.
3. Single slit gives a wide central maximum, with first minimum at sin θ = λ/a.
4. Explains why sound bends round corners while light does not appreciably.

**Rules.** Single slit first minimum: a sin θ = λ.

**Worked example.** Light λ = 600 nm passes through a slit 0.10 mm wide. sin θ = 6.0×10⁻⁷/1.0×10⁻⁴ = 6.0×10⁻³, θ = 0.34° on either side.

**Common errors.** Saying frequency changes. Drawing wavefronts with a changed wavelength. Saying diffraction happens only for narrow gaps.

> **🧠 Mnemonic — diffraction condition**
> **"Gap Matches Wavelength"**
> G — gap size
> M — matches
> W — wavelength gives the most spreading
> *Why it sticks:* a bigger gap lets waves pass straight.

### 8.3 Interference and double-slit

**Definition.** **Interference** is the superposition of waves from coherent sources: **constructive** when path difference = nλ (in phase), **destructive** when path difference = (n + ½)λ (antiphase). **Coherent** sources have a constant phase difference and the same frequency.

**Key facts**
1. Young's double slit: fringe separation x = λD/a (a = slit separation, D = slit-to-screen distance).
2. Bright fringes: path difference nλ; dark: (n + ½)λ.
3. Equal-width, equally spaced fringes with white light give a white central fringe with coloured sides.
4. Two separate lamps are not coherent. Use a single source with two slits (or a laser).
5. Principle of superposition: resultant displacement = vector sum of displacements.

**Rules.** λ = ax/D.

**Worked example.** a = 0.50 mm, D = 2.0 m, fringe spacing x = 2.4 mm. λ = (0.50×10⁻³)(2.4×10⁻³)/2.0 = 6.0×10⁻⁷ m = 600 nm.

**Common errors.** Using a as slit width. Confusing path difference with phase difference. Measuring x over only one fringe (measure across several and divide).

> **🧠 Mnemonic — Young's fringe formula**
> **"Lambda = a x over D"**
> λ — wavelength
> a — slit separation
> x — fringe spacing
> D — screen distance
> *Why it sticks:* read it aloud, "lambda a x over D".

### 8.4 Diffraction grating

**Definition.** A **diffraction grating** has many equally spaced slits; maxima occur when d sin θ = nλ, where d is the grating spacing.

**Key facts**
1. d = 1/N where N is the number of lines per metre.
2. Sharper, brighter maxima than double slit as more slits contribute.
3. Highest order n_max < d/λ (sin θ cannot exceed 1).
4. White light: central white maximum and spectra of each order (violet nearest, red furthest).
5. Used to measure wavelength of spectral lines.

**Rules.** d sin θ = nλ.

**Worked example.** A grating has 300 lines per mm, light λ = 589 nm. d = 1/(3.00×10⁵) = 3.33×10⁻⁶ m. First order: sin θ = 5.89×10⁻⁷/3.33×10⁻⁶ = 0.177, θ = 10.2°. Max order: 3.33×10⁻⁶/5.89×10⁻⁷ = 5.66, so n = 5, giving 11 maxima in total (n = 0, ±1 to ±5).

**Common errors.** Not converting lines per mm to metres. Forgetting the central order in the count. Using the number of lines as d.

> **🧠 Mnemonic — grating equation**
> **"Dee Sine = N Lambda"**
> d — line spacing
> sin θ — angle
> n λ — order times wavelength
> *Why it sticks:* the spoken form of d sin θ = nλ.

---

## Unit 9 — Electricity

### 9.1 Charge, current, potential difference

**Definition.** **Charge** Q is measured in coulombs; **current** I = ΔQ/Δt (A); **potential difference** V between two points = energy transferred per unit charge, W/Q (V = J C⁻¹). The **coulomb** is the charge passing a point when a current of 1 A flows for 1 s. The **volt** is 1 J of electrical energy transferred per coulomb.

**Key facts**
1. Charge is quantised: e = 1.60×10⁻¹⁹ C; Q = ne.
2. Conventional current flows from + to −, opposite to electron flow.
3. Drift velocity: I = nAvq (n = free charge carriers per volume, A cross-section, v drift speed, q charge on each).
4. Power P = IV = I²R = V²/R; energy W = VIt.
5. Ammeter in series (low resistance); voltmeter in parallel (high resistance).

**Rules.** Q = It; V = W/Q; I = nAvq.

**Worked example.** Copper wire, A = 1.0 mm², n = 8.5×10²⁸ m⁻³, I = 2.0 A. v = I/(nAe) = 2.0/(8.5×10²⁸ × 1.0×10⁻⁶ × 1.6×10⁻¹⁹) = 1.5×10⁻⁴ m s⁻¹ (0.15 mm s⁻¹).

**Common errors.** Saying current is "used up". Using diameter in A. Thinking electrons travel at the speed of light.

> **🧠 Mnemonic — electricity relations**
> **"QIT, VQW"**
> Q = I t
> V = W/Q (energy per charge)
> *Why it sticks:* Q equals I times T; V is Work per charge.

### 9.2 Resistance and resistivity

**Definition.** **Resistance** R = V/I (Ω). **Resistivity** ρ is the property of a material given by ρ = RA/L (Ω m). **Ohm's law:** for a metallic conductor at constant temperature, I ∝ V.

**Key facts**
1. R = ρL/A: longer is higher, thicker is lower.
2. Series: R = R₁ + R₂ + ...; parallel: 1/R = 1/R₁ + 1/R₂ + ....
3. Metals: R increases with temperature (more lattice vibration scattering). NTC thermistor: R falls with temperature.
4. Copper ρ ≈ 1.7×10⁻⁸ Ω m; constantan ~ 5×10⁻⁷ Ω m.

**Rules.** R = V/I; R = ρL/A.

**Worked example.** A 2.0 m wire, diameter 0.50 mm, ρ = 5.0×10⁻⁷ Ω m. A = π(2.5×10⁻⁴)² = 1.96×10⁻⁷ m². R = 5.0×10⁻⁷ × 2.0/1.96×10⁻⁷ = 5.1 Ω. Doubling the diameter divides R by 4.

**Common errors.** Using diameter in A. Saying resistance is "V/I so it depends on V". Forgetting that doubling radius quarters R.

> **🧠 Mnemonic — resistance formula**
> **"Rho L over A"**
> ρ — resistivity
> L — length
> A — area
> *Why it sticks:* long makes it harder, wide makes it easier.

### 9.3 I–V characteristics

**Definition.** An **I–V characteristic** is the graph of current against p.d. for a component.

**Key facts**
1. Metal wire at constant T: straight line through the origin (ohmic).
2. Filament lamp: curve flattens at high V, as heating raises R.
3. Semiconductor diode: negligible current in reverse; forward current rises sharply above about 0.6 V (silicon).
4. Thermistor (NTC): R falls as T rises. LDR: R falls as light intensity rises.
5. Resistance at a point = V/I (not the gradient) unless linear.

**Rules.** R = V/I at the chosen point.

**Worked example.** A lamp passes 0.30 A at 3.0 V and 0.50 A at 9.0 V. R = 10 Ω then 18 Ω: resistance rose because the filament got hotter.

**Common errors.** Taking R as 1/gradient on a curve. Saying a lamp "breaks" Ohm's law because current changes (the temperature changes).

> **🧠 Mnemonic — I–V shapes**
> **"Wire Straight, Lamp Leans, Diode Dives"**
> Wire — straight line
> Lamp — curve flattens
> Diode — nothing then sudden rise
> *Why it sticks:* a verb-picture for each graph.

---

## Unit 10 — D.C. circuits

### 10.1 Kirchhoff's laws

**Definition.** **First law (junction rule):** the sum of currents entering a junction equals the sum leaving it (conservation of charge). **Second law (loop rule):** around any closed loop, the sum of e.m.f.s equals the sum of the p.d.s (conservation of energy).

**Key facts**
1. Series: same current; p.d.s add. Parallel: same p.d.; currents add.
2. Combined resistance in series R = ΣR; in parallel 1/R = Σ1/R.
3. Adding a parallel branch reduces total resistance.
4. Assign a direction to each loop and a sign to each e.m.f./p.d.

**Rules.** ΣI_in = ΣI_out; ΣE = ΣIR.

**Worked example.** A junction has 3.0 A and 1.5 A entering and one unknown leaving plus a 0.5 A branch leaving. I = 4.5 − 0.5 = 4.0 A. Loop: 12 V cell with 2.0 Ω and 4.0 Ω in series: I = 12/6.0 = 2.0 A; p.d.s 4.0 V + 8.0 V = 12 V.

**Common errors.** Mixing signs in a loop. Forgetting the internal resistance. Adding parallel resistances directly.

> **🧠 Mnemonic — Kirchhoff's two laws**
> **"Current in = out, Voltage up = down"**
> K1 — charge conserved at a junction
> K2 — energy conserved round a loop
> *Why it sticks:* what comes in must go out; what is gained is spent.

### 10.2 e.m.f. and internal resistance

**Definition.** **E.m.f.** E of a source is the energy transferred (from chemical or other forms to electrical) per unit charge passing through the source. The **terminal p.d.** V is the p.d. across the source's terminals. **Internal resistance** r is the resistance inside the source.

**Key facts**
1. E = I(R + r); V = E − Ir. 'Lost volts' = Ir.
2. Open circuit (I = 0): V = E.
3. Maximum power to the load when R = r.
4. Measure: vary R with a rheostat; plot V against I: gradient = −r, y-intercept = E.
5. E.m.f. is not a force; it is energy per charge.

**Rules.** V = E − Ir.

**Worked example.** A cell of E = 1.5 V gives V = 1.35 V with I = 0.30 A. Ir = 0.15 V so r = 0.50 Ω. Load R = 1.35/0.30 = 4.5 Ω. Short circuit current = E/r = 3.0 A.

**Common errors.** Saying e.m.f. is the p.d. in the external circuit. Claiming terminal p.d. is higher than e.m.f. Defining e.m.f. by "voltage".

> **🧠 Mnemonic — terminal p.d.**
> **"V = E minus Ir"**
> V — terminal p.d.
> E — e.m.f.
> Ir — lost volts inside
> *Why it sticks:* terminal voltage is e.m.f. minus what is lost inside.

### 10.3 Potential dividers, potentiometers, thermistors and LDRs in circuits

**Definition.** A **potential divider** is a series chain of resistors across a supply giving an output V_out = V_in × R₂/(R₁ + R₂), where R₂ is the resistor across which V_out is taken. A **potentiometer** is a uniform resistance wire with a movable contact, giving a continuously variable p.d. or comparing e.m.f.s via a null (zero deflection) balance.

**Key facts**
1. **Thermistor (NTC)** resistance falls as temperature rises; **LDR** resistance falls as light intensity rises.
2. In a divider with a sensor across the output, V_out falls as R falls: an LDR across the output gives a low V_out in bright light.
3. Swap the positions of fixed resistor and sensor to invert the behaviour.
4. Potentiometer null method: no current drawn from the cell under test, so the e.m.f. is found without internal-resistance error; E₁/E₂ = L₁/L₂.
5. A voltmeter of finite resistance in parallel lowers the output of a divider.
6. Variable resistor as a rheostat (variable current) vs divider (variable p.d. from 0).

**Rules.** V_out = V_in R₂/(R₁ + R₂).

**Worked example.** 9.0 V supply, fixed 2.0 kΩ in series with an LDR; output across the LDR. In the dark, R_LDR = 18 kΩ: V = 9.0 × 18/20 = 8.1 V. In bright light R_LDR = 1.0 kΩ: V = 9.0 × 1/3 = 3.0 V. Potentiometer: cell balances at 60.0 cm; a 1.5 V cell balanced at 75.0 cm. Unknown E = 1.5 × 60/75 = 1.2 V.

**Common errors.** Putting R₁ on top of the fraction. Forgetting meter loading. Saying a thermistor's R increases with T (that is a PTC).

> **🧠 Mnemonic — divider output**
> **"Output Over Total, Output Resistor on Top"**
> V_out = V_in × (resistor across output) / (total resistance)
> *Why it sticks:* the part you measure goes on top; sensor falling R lowers its share.

---

## Unit 11 — Particle physics

### 11.1 Atomic structure and nuclear model

**Definition.** The **nuclear model** (Rutherford, from Geiger–Marsden α-scattering): an atom has a tiny, dense, positively charged nucleus containing nearly all the mass, surrounded by electrons. **Proton number Z** = number of protons; **nucleon number A** = protons + neutrons.

**Key facts**
1. Observations: most α particles passed straight through (mostly empty space); a small fraction scattered through large angles; very few (about 1 in 8000) bounced back (small, dense, positive nucleus).
2. Atomic radius ~10⁻¹⁰ m; nuclear radius ~10⁻¹⁵ to 10⁻¹⁴ m.
3. Notation ᴬ_Z X.
4. Charges: proton +e, neutron 0, electron −e; e = 1.60×10⁻¹⁹ C. Masses: proton and neutron ≈ 1.67×10⁻²⁷ kg, electron ≈ 9.11×10⁻³¹ kg.
5. Strong nuclear force acts between nucleons, short range (~ few fm), attractive then repulsive at very short range.

**Rules.** Neutron number N = A − Z. Neutral atom: electrons = Z.

**Worked example.** ²³⁸₉₂U: Z = 92 protons, N = 146 neutrons, 92 electrons if neutral. Charge on nucleus = 92 × 1.60×10⁻¹⁹ = 1.47×10⁻¹⁷ C.

**Common errors.** Saying the nucleus occupies most of the atom's volume. Mixing A and Z. Saying α particles bounce back because they hit electrons.

> **🧠 Mnemonic — Rutherford observations**
> **"Most Through, Some Bent, Few Back"**
> Most through — mostly empty space
> Some bent — positive nucleus
> Few back — tiny, dense nucleus
> *Why it sticks:* a three-step ladder of fractions, each deducing a property.

### 11.2 Isotopes

**Definition.** **Isotopes** are nuclei of the same element (same Z) with different numbers of neutrons (different A).

**Key facts**
1. Same chemical properties (same electron arrangement); different physical properties (mass, stability).
2. Hydrogen: protium ¹₁H, deuterium ²₁H, tritium ³₁H.
3. Carbon: ¹²₆C, ¹³₆C, ¹⁴₆C (radioactive).
4. Unstable isotopes are radioactive.

**Rules.** Same Z, different N.

**Worked example.** Compare ³⁵₁₇Cl and ³⁷₁₇Cl: both Z = 17 and 17 electrons; neutrons 18 and 20.

**Common errors.** Saying isotopes differ in protons. Saying they differ chemically. Mixing "isotope" with "isomer".

> **🧠 Mnemonic — isotope meaning**
> **"ISO-TOPE: Same Place, Different Mass"**
> Iso — same
> Topos — place (in the periodic table)
> Different neutrons, so different mass
> *Why it sticks:* the Greek root says same place.

### 11.3 Fundamental particles — quarks, leptons

**Definition.** **Fundamental particles** have no internal structure. **Hadrons** (e.g. protons, neutrons) are made of quarks and feel the strong force; **leptons** (electron, neutrino) do not.

**Key facts**
1. Quarks: up (+⅔e), down (−⅓e), strange (−⅓e); each has an antiquark with opposite charge.
2. Proton = uud (+⅔ +⅔ −⅓ = +1); neutron = udd (+⅔ −⅓ −⅓ = 0).
3. Leptons: electron, electron neutrino (and their antiparticles); neutrino charge 0.
4. Hadrons: **baryons** (three quarks, e.g. p, n) and **mesons** (quark + antiquark, e.g. pions).
5. Antiparticles have the same mass, opposite charge.
6. Leptons are not affected by the strong force.

**Rules.** Total charge = sum of quark charges.

**Worked example.** π⁺ meson = u d̄: charge +⅔ + ⅓ = +1e. Check proton: ⅔ + ⅔ − ⅓ = 1.

**Common errors.** Calling the proton fundamental. Giving neutron quarks as uud. Treating neutrinos as having charge.

> **🧠 Mnemonic — quark content**
> **"Proton uud, Neutron udd"**
> uud — +⅔ +⅔ −⅓ = +1
> udd — +⅔ −⅓ −⅓ = 0
> *Why it sticks:* proton has two Ups, neutron has two Downs.

### 11.4 β-decay and (anti)neutrinos

**Definition.** **β⁻ decay:** a neutron becomes a proton, emitting an electron and an antineutrino: n → p + e⁻ + ν̄ₑ. **β⁺ decay:** a proton becomes a neutron, emitting a positron and a neutrino: p → n + e⁺ + νₑ.

**Key facts**
1. At quark level β⁻: d → u + e⁻ + ν̄ₑ (via the weak interaction); β⁺: u → d + e⁺ + νₑ.
2. Neutrino existence was postulated because β-particles show a continuous energy spectrum, not a single energy.
3. Neutrinos have very small mass, are uncharged and interact extremely weakly.
4. β⁻ decay raises Z by 1; β⁺ lowers it by 1; A unchanged.
5. α decay: ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He.

**Rules.** β⁻: ᴬ_Z X → ᴬ_{Z+1} Y + ⁰₋₁e + ν̄ₑ.

**Worked example.** ¹⁴₆C → ¹⁴₇N + ⁰₋₁e + ν̄ₑ. Check: A 14 = 14 + 0; Z 6 = 7 − 1; lepton number 0 = +1 (e⁻) − 1 (ν̄).

**Common errors.** Writing a neutrino instead of an antineutrino in β⁻. Changing A in β decay. Saying the electron comes from the orbital shells.

> **🧠 Mnemonic — which neutrino**
> **"Minus Makes Anti"**
> β⁻ emits anti-neutrino
> β⁺ emits plain neutrino
> *Why it sticks:* an electron (matter) must be balanced by an antineutrino to keep lepton number zero.

### 11.5 Conservation in nuclear reactions

**Definition.** In every nuclear reaction certain quantities are conserved: nucleon (baryon) number, charge, lepton number, and mass–energy (including momentum).

**Key facts**
1. Nucleon number A before = after.
2. Charge (proton number plus electron/positron charge) conserved.
3. Lepton number: leptons +1, antileptons −1, others 0; conserved.
4. Baryon number: baryons +1 (quarks +⅓), antibaryons −1.
5. Mass–energy: ΔE = Δm c².
6. Mass defect Δm is converted to kinetic energy of products.
7. Strangeness is not required at AS.

**Rules.** ΣA, ΣZ and Σ lepton number equal on both sides.

**Worked example.** ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. A: 238 = 234 + 4; Z: 92 = 90 + 2. If Δm = 8.0×10⁻³⁰ kg, E = 8.0×10⁻³⁰ × (3.00×10⁸)² = 7.2×10⁻¹³ J (about 4.5 MeV).

**Common errors.** Forgetting lepton number. Balancing only A and not Z. Treating the mass defect as lost matter.

> **🧠 Mnemonic — conserved quantities**
> **"CLAM"**
> C — Charge
> L — Lepton number
> A — nucleon (A) number
> M — Mass–energy
> *Why it sticks:* all four must be CLAMped equal on both sides.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | SI base quantities (AS set) | "Many Little Tigers Can Take Mice" | M — mass (kg); L — length (m); T — time (s); C — current (A); T — temperature (K); M — mole (mol) |
| 2 | homogeneity checking steps | SAME | S — Substitute base units for each quantity; A — Apply to every term (left and right); M — Match the powers of kg, m, s, A; E — Exclude constants (they are dimensionless) |
| 3 | common vectors | "Dad Vows Anger For Many Weeks" | D — displacement; V — velocity; A — acceleration; F — force; M — momentum; W — weight |
| 4 | which component gets cos | SOH-CAH-TOA | SOH — sin = opposite / hypotenuse; CAH — cos = adjacent / hypotenuse; TOA — tan = opposite / adjacent |
| 5 | combining uncertainties | "Add Absolute for Plus, Add Percent for Product" | A — add (a ± b): absolute uncertainties; A — add (a × b, a ÷ b): percentage uncertainties; P — powers: multiply % by the power |
| 6 | which suvat equation | "Missing Letter Picks the Equation" | Missing t → v² = u² + 2as; Missing s → v = u + at; Missing v → s = ut + ½at²; Missing a → s = ½(u + v)t |
| 7 | gradient and area meanings | "Slope Says Rate, Area Adds Up" | s–t slope → velocity; v–t slope → acceleration; v–t area → displacement; a–t area → change in velocity |
| 8 | projectile approach | SPLIT | S — Separate x and y; P — Pick components u cos θ and u sin θ; L — Look: x has a = 0, y has a = −g; I — Identify time as the link between them; T — Thus solve with suvat |
| 9 | N3 pair test | SOTS | S — Same type of force; O — Opposite direction, equal size; T — acting on Two different bodies; S — Simultaneous |
| 10 | mass vs weight | "Mass Is Intrinsic, Weight Wanders" | M — mass in kg, scalar, constant; I — inertia measure; W — weight in N, vector, varies with g |
| 11 | momentum conservation checklist | CLOSE | C — Choose a positive direction; L — List all bodies and velocities; O — Only if no external force; S — Sum p before = sum p after; E — Evaluate (and test KE) |
| 12 | collision types | "MEK" | M — Momentum always conserved; E — Energy total always conserved; K — Kinetic energy conserved only if elastic |
| 13 | impulse facts | "FAT Δp" | F — Force; A — Area under F–t graph; T — Time; F × t equals Δp |
| 14 | moment calculation | "Force times Perpendicular" | F — force; P — perpendicular distance to line of action |
| 15 | conditions for equilibrium | "Zero Force, Zero Turn" | F — resultant force = 0; T — resultant moment = 0 |
| 16 | density triangle | "M over V, Rho in the middle" | M — mass on top; V — volume bottom-right; ρ — density bottom-left |
| 17 | hydrostatic formulae | "Rho Gee Aitch" and "Rho Vee Gee" | ρgh — pressure change at depth h; ρVg — upthrust (V displaced) |
| 18 | work formula | "Force, Shift, Cos" | F — force; s — displacement; cos θ — component along motion |
| 19 | energy formulae | "Half Mass Vee squared, Mass Gee Aitch" | ½mv² — kinetic; mgh — gravitational potential |
| 20 | efficiency ratio | "Useful Over Total" | U — useful output; O — over; T — total input |
| 21 | power formulae | "Work per Time, Force times Velocity" | W/t — rate of work; Fv — force times velocity |
| 22 | stress, strain, modulus | "SS over S, E = FL/Ax" | Stress = F/A; Strain = x/L; E = stress ÷ strain |
| 23 | stress–strain curve points | "Please Eat Your Pie Until Full" | P — limit of Proportionality; E — Elastic limit; Y — Yield point; P — Plastic region; U — Ultimate tensile stress; F — Fracture |
| 24 | strain energy | "Half F x, half k x squared" | ½Fx — triangle area; ½kx² — with F = kx |
| 25 | wave quantities | "Velocity = Fred Lambda" | v — velocity; f — frequency; λ — wavelength |
| 26 | intensity proportions | "Square Amplitude, Inverse Square Distance" | I ∝ A²; I ∝ 1/r² |
| 27 | direction rule | "Transverse = Turn right-angle; Longitudinal = Line" | T — transverse, perpendicular; L — longitudinal, parallel along the line |
| 28 | sign in the denominator | "Towards Takes Away" | Towards: v − v_s (denominator smaller, f rises); Away: v + v_s |
| 29 | EM spectrum order | "Raging Martians Invaded Venus Using X-ray Guns" | R — radio; M — microwave; I — infrared; V — visible; U — ultraviolet; X — X-rays; G — gamma |
| 30 | polariser rules | "Half then Cos Square" | Unpolarised: intensity × ½ first; Then I = I₀ cos² θ |
| 31 | nodes and antinodes in pipes | "Closed = Node, Open = Antinode" | Closed end: node (air cannot move); Open end: antinode |
| 32 | diffraction condition | "Gap Matches Wavelength" | G — gap size; M — matches; W — wavelength gives the most spreading |
| 33 | Young's fringe formula | "Lambda = a x over D" | λ — wavelength; a — slit separation; x — fringe spacing; D — screen distance |
| 34 | grating equation | "Dee Sine = N Lambda" | d — line spacing; sin θ — angle; n λ — order times wavelength |
| 35 | electricity relations | "QIT, VQW" | Q = I t; V = W/Q (energy per charge) |
| 36 | resistance formula | "Rho L over A" | ρ — resistivity; L — length; A — area |
| 37 | I–V shapes | "Wire Straight, Lamp Leans, Diode Dives" | Wire — straight line; Lamp — curve flattens; Diode — nothing then sudden rise |
| 38 | Kirchhoff's two laws | "Current in = out, Voltage up = down" | K1 — charge conserved at a junction; K2 — energy conserved round a loop |
| 39 | terminal p.d. | "V = E minus Ir" | V — terminal p.d.; E — e.m.f.; Ir — lost volts inside |
| 40 | divider output | "Output Over Total, Output Resistor on Top" | V_out = V_in × (resistor across output) / (total resistance) |
| 41 | Rutherford observations | "Most Through, Some Bent, Few Back" | Most through — mostly empty space; Some bent — positive nucleus; Few back — tiny, dense nucleus |
| 42 | isotope meaning | "ISO-TOPE: Same Place, Different Mass" | Iso — same; Topos — place (in the periodic table); Different neutrons, so different mass |
| 43 | quark content | "Proton uud, Neutron udd" | uud — +⅔ +⅔ −⅓ = +1; udd — +⅔ −⅓ −⅓ = 0 |
| 44 | which neutrino | "Minus Makes Anti" | β⁻ emits anti-neutrino; β⁺ emits plain neutrino |
| 45 | conserved quantities | "CLAM" | C — Charge; L — Lepton number; A — nucleon (A) number; M — Mass–energy |

---

## Sources

- Cambridge International AS & A Level Physics (9702) syllabus 2025–2027, AS content.
- Cambridge International AS & A Level Physics Coursebook, Sang, Jones, Chadha, Woodside, CUP, 3rd ed. 2020; Hodder edition (Crundell and Goodwin, 4th ed.).
- Parent syllabus: `../CIE-India_Class-11_Science-PCM.md` section 3.2; `../CIE-India_Class-11_Science-PCB.md` section 3.3 (no extra topics found).

> ⚠️ Unverified — spectrum wavelength boundaries (7.5) and the one-in-8000 back-scatter figure (11.1) are textbook approximations; check against the current Cambridge syllabus and data booklet.
