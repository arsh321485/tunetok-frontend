---
notes_for: school|RJ|Class-11|Science-PCB (also used by Science-PCM)
board: RBSE / BSER (Board of Secondary Education Rajasthan, Ajmer)
level: Class 11 (Senior Secondary, Science)
subject: Physics (042)
textbook: Physics Part I and Part II (NCERT, Class XI)
session: 2026-27
units_covered: 10
mnemonic_count: 51
last_written: 2026-10-13
---

# Rajasthan (RBSE) Class 11 Science — Physics (042): Complete Study Notes
*Based on the syllabus in `../RJ_Class-11_Science-PCB.md` §3.2 (shared by the Science-PCM stream, same CBSE Physics 042) · Textbook: Physics Part I and II (NCERT, Class XI)*

## How to use these notes
Theory is 70 marks, practical 30. The syllabus has Units I-X; its chapter list has 13 chapters, each a `##` section below (the Unit it belongs to is stated under the heading). Every named sub-topic has its own `###` with Definition, Key facts, Rules, Worked example, Common errors and a 🧠 mnemonic where there is a list or sequence. Formulas are plain text with SI units; g = 9.8 m/s² unless stated (10 m/s² is used where marked). All mnemonics are collected in the master table at the end, followed by the practical section.

---

## Chapter 1 — Units and Measurement *(Unit I: Physical World and Measurement)*

### 1.1 SI units

**Definition.** The **SI (Système International)** is the internationally agreed system of units built on seven **base units**; all other units (derived units) are products or ratios of them.

**Key facts**
1. Base quantities and units: length - metre (m); mass - kilogram (kg); time - second (s); electric current - ampere (A); thermodynamic temperature - kelvin (K); amount of substance - mole (mol); luminous intensity - candela (cd).
2. Two supplementary (dimensionless) units: plane angle - radian (rad); solid angle - steradian (sr).
3. Since 2019 the SI is defined by fixed constants (e.g. c = 299 792 458 m/s, h = 6.62607015 × 10⁻³⁴ J s, e = 1.602176634 × 10⁻¹⁹ C).
4. Derived units: newton (N = kg m s⁻²), joule (J = N m), watt (W = J s⁻¹), pascal (Pa = N m⁻²), hertz (Hz = s⁻¹).
5. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².

**Rules.** Unit symbols are not pluralised and not followed by a full stop; a unit named after a person is written in lower case (newton) but its symbol is capital (N).

**Worked example.** Convert 72 km/h to m/s: 72 × 1000 m / 3600 s = 72000/3600 = 20 m/s.

**Common errors.** Treating the gram as the SI base unit of mass (it is the kilogram); writing "Kg" or "mts".

> **🧠 Mnemonic — Seven SI base quantities**
> **"Large Magnets Take Currents To Make Lights"**
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> C — Current (ampere)
> T — Temperature (kelvin)
> M — Mole (amount of substance)
> L — Luminous intensity (candela)
> *Why it sticks:* a silly picture of huge magnets passing currents to make bulbs glow.

### 1.2 Significant figures

**Definition.** **Significant figures** are all the reliably known digits in a measurement plus the first uncertain digit.

**Key facts**
1. All non-zero digits are significant (2.37 has 3).
2. Zeros between non-zero digits are significant (2.0705 has 5).
3. Leading zeros are not significant (0.0042 has 2).
4. Trailing zeros after a decimal point are significant (4.300 has 4); trailing zeros in a number without a decimal point are ambiguous (use scientific notation: 4.3 × 10³ has 2).
5. Exact numbers and conversion counts have infinite significant figures.

**Rules**
- Multiplication/division: the result has as many significant figures as the factor with the fewest.
- Addition/subtraction: the result has as many decimal places as the term with the fewest decimal places.
- Rounding: drop if the next digit < 5; raise if > 5; if exactly 5, make the retained digit even.

**Worked example.** Area of a sheet 5.74 cm × 1.2 cm = 6.888 cm² → 2 sig. figs → 6.9 cm². Sum 12.62 + 3.1 = 15.72 → one decimal place → 15.7.

**Common errors.** Counting leading zeros; keeping all calculator digits; applying the multiplication rule to addition.

> **🧠 Mnemonic — Zero rules in significant figures**
> **"Leading Lost, Captive Caught, Trailing Tell (after a point)"**
> Leading zeros — Lost (not counted)
> Captive zeros (between digits) — Caught (counted)
> Trailing zeros — Tell (counted only if a decimal point is present)
> *Why it sticks:* zeros at the front are lost, trapped zeros are caught, trailing ones tell only when a decimal point is shown.

### 1.3 Dimensional analysis

**Definition.** The **dimensions** of a physical quantity are the powers to which the base quantities [M], [L], [T], [A], [K] must be raised to represent it. **Dimensional analysis** uses these to check equations, convert units and derive relations.

**Key facts**
1. Velocity [L T⁻¹]; acceleration [L T⁻²]; force [M L T⁻²]; work/energy [M L² T⁻²]; power [M L² T⁻³]; pressure [M L⁻¹ T⁻²]; momentum [M L T⁻¹]; angular momentum [M L² T⁻¹]; surface tension [M T⁻²]; viscosity coefficient [M L⁻¹ T⁻¹]; G [M⁻¹ L³ T⁻²]; Planck constant [M L² T⁻¹].
2. Strain, angle, refractive index are dimensionless.

**Rules**
- **Principle of homogeneity:** every term of a correct equation has the same dimensions.
- Only quantities of the same dimensions can be added, subtracted or equated.
- Limits: cannot find dimensionless constants (like ½ or 2π), cannot handle trigonometric/exponential functions, and fails if a quantity depends on more than three others (without extra information).

**Worked example.** Derive the time period of a pendulum: assume T = k l^a m^b g^c. Dimensions: [T] = [L]^a [M]^b [L T⁻²]^c. M: b = 0. T: -2c = 1 → c = -½. L: a + c = 0 → a = ½. So T = k √(l/g) (experiment gives k = 2π).

**Common errors.** Believing a dimensionally correct equation must be physically correct (constants may be wrong); trying to add terms with different dimensions.

> **🧠 Mnemonic — Dimensional formula of common quantities**
> **"Force is M-L-T-minus-2"**
> Force [M L T⁻²]; Work = Force × L → [M L² T⁻²]; Power = Work ÷ T → [M L² T⁻³]; Pressure = Force ÷ L² → [M L⁻¹ T⁻²]
> *Why it sticks:* remember force once, then multiply or divide by L or T to build the rest.

---

## Chapter 2 — Motion in a Straight Line and in a Plane *(Unit II: Kinematics)*

### 2.1 Graphs

**Definition.** Motion graphs display position, velocity or acceleration against time; the slope or area carries the physical meaning.

**Key facts**
1. x-t graph: slope = velocity; a straight line means uniform velocity; a parabola means constant acceleration.
2. v-t graph: slope = acceleration; area under the curve = displacement.
3. a-t graph: area under the curve = change in velocity.
4. A horizontal x-t line means rest; a horizontal v-t line means uniform velocity; a v-t line crossing zero shows a reversal of direction.

**Rules.** Displacement = ∫ v dt (area with sign); distance = total area taken positive.

**Worked example.** A body's v rises uniformly from 0 to 20 m/s in 5 s, then stays constant for 10 s. Slope in first part = 20/5 = 4 m/s². Displacement = ½ × 5 × 20 + 10 × 20 = 50 + 200 = 250 m.

**Common errors.** Reading the v-t graph as a path; taking slope of x-t as acceleration; forgetting areas below the axis are negative displacement.

> **🧠 Mnemonic — What slope and area give**
> **"Slope Up the ladder, Area Down"**
> x-t → slope gives v
> v-t → slope gives a; area gives x
> a-t → area gives Δv
> *Why it sticks:* slope differentiates (down the derivative chain x→v→a), area integrates back.

### 2.2 Uniformly accelerated motion

**Definition.** Motion with constant acceleration along a straight line.

**Key facts / Rules (equations of motion)**
1. v = u + at
2. s = ut + ½at²
3. v² = u² + 2as
4. s_n (displacement in the nth second) = u + a(2n - 1)/2
5. Valid only for constant a. Free fall: a = g = 9.8 m/s² downward.

**Worked example.** A car moving at 10 m/s accelerates at 2 m/s² for 5 s. v = 10 + 2×5 = 20 m/s. s = 10×5 + ½×2×25 = 50 + 25 = 75 m. Check: v² = 100 + 2×2×75 = 400 → v = 20. ✓

**Common errors.** Using the equations when acceleration varies; wrong sign for g when the upward direction is positive; mixing distance with displacement.

> **🧠 Mnemonic — The three equations**
> **"V-U-AT, S-U-T-half-A-T-squared, V-squared-U-squared-2-A-S"**
> v = u + at (no s)
> s = ut + ½at² (no v)
> v² = u² + 2as (no t)
> *Why it sticks:* each equation is missing exactly one variable; pick the one that omits the unknown you do not need.

### 2.3 Vectors

**Definition.** A **vector** has magnitude and direction and obeys the triangle (parallelogram) law of addition; a **scalar** has magnitude only.

**Key facts**
1. Vectors: displacement, velocity, acceleration, force, momentum. Scalars: distance, speed, mass, time, energy.
2. Resolution: A_x = A cosθ, A_y = A sinθ; magnitude A = √(A_x² + A_y²), tanθ = A_y/A_x.
3. Resultant of A and B at angle θ: R = √(A² + B² + 2AB cosθ), tanα = B sinθ/(A + B cosθ).
4. Dot product: A·B = AB cosθ (scalar). Cross product: |A × B| = AB sinθ, direction by the right-hand rule.
5. Unit vectors i, j, k: i·i = 1, i × j = k, j × k = i, k × i = j.

**Worked example.** Two forces of 3 N and 4 N act at 90°. R = √(9 + 16 + 0) = 5 N; tanα = 4/3 → α ≈ 53° from the 3 N force.

**Common errors.** Adding magnitudes directly; assuming A × B = B × A (B × A = -A × B); using cos where sin is needed in resolving.

> **🧠 Mnemonic — Cross-product direction**
> **"Right-hand curl: fingers A to B, thumb gives A × B"**
> Fingers — from first vector A
> Curl — toward second vector B
> Thumb — direction of A × B
> *Why it sticks:* the hand physically performs the rotation.

### 2.4 Projectile motion

**Definition.** A **projectile** is a body thrown into the air that moves under gravity alone; it follows a parabola, with independent horizontal (uniform) and vertical (accelerated) motions.

**Key facts / Rules** (launch speed u at angle θ to horizontal, level ground)
1. Time of flight T = 2u sinθ / g.
2. Maximum height H = u² sin²θ / (2g).
3. Horizontal range R = u² sin2θ / g; maximum at θ = 45°, R_max = u²/g.
4. Equal ranges for θ and (90° - θ). R = 4H/tanθ.
5. Trajectory: y = x tanθ - g x² / (2u² cos²θ).

**Worked example.** u = 20 m/s, θ = 30°, g = 10 m/s². T = 2×20×0.5/10 = 2 s. H = 400×0.25/20 = 5 m. R = 400×sin60°/10 = 40×0.866 = 34.6 m.

**Common errors.** Applying the range formula for non-level ground; thinking horizontal velocity changes; thinking velocity is zero at the top (only the vertical component is).

> **🧠 Mnemonic — Projectile formulas**
> **"T-Two sin, H-Half sin-squared, R-Range sin-two-theta"**
> T = 2u sinθ/g; H = u² sin²θ/2g; R = u² sin2θ/g
> *Why it sticks:* T has 2, H has ½ and sin², R has sin2θ.

### 2.5 Uniform circular motion

**Definition.** **Uniform circular motion** is motion in a circle at constant speed; velocity changes in direction, so there is a centripetal acceleration towards the centre.

**Key facts / Rules**
1. Angular velocity ω = 2π/T = 2πf (rad/s); v = ωr.
2. Centripetal acceleration a_c = v²/r = ω²r, directed to the centre.
3. Centripetal force F = mv²/r = mω²r (provided by tension, friction, gravity etc.; not an extra force).
4. Period T = 2πr/v.

**Worked example.** A stone of 0.5 kg on a 0.4 m string at 4 m/s: a = 16/0.4 = 40 m/s²; F = 0.5 × 40 = 20 N.

**Common errors.** Calling centripetal force a separate force in free-body diagrams; saying acceleration is zero because speed is constant; "centrifugal force" in the inertial frame.

> **🧠 Mnemonic — Circular motion relations**
> **"Vee equals Omega Are"**
> v = ωr; a = v²/r = ω²r; ω = 2π/T
> *Why it sticks:* the spoken phrase carries v = ω r.

---

## Chapter 3 — Laws of Motion *(Unit III: Laws of Motion)*

### 3.1 Newton's laws

**Definition.** **First law:** a body stays at rest or in uniform motion in a straight line unless an external net force acts on it (defines inertia). **Second law:** the rate of change of momentum is proportional to the net force, F = dp/dt = ma for constant mass. **Third law:** to every action there is an equal and opposite reaction.

**Key facts**
1. Inertia is the property of resisting change of state; mass measures it.
2. Action and reaction act on different bodies, so they never cancel.
3. 1 N = force giving 1 kg an acceleration of 1 m/s².
4. Newton's laws hold in inertial frames.

**Rules.** F_net = ma; in a lift accelerating upward with a, apparent weight N = m(g + a); downward, N = m(g - a); free fall, N = 0.

**Worked example.** A 60 kg person stands in a lift moving up at 2 m/s². N = 60(9.8 + 2) = 60 × 11.8 = 708 N.

**Common errors.** Cancelling action-reaction pairs in one free-body diagram; thinking force is needed to maintain constant velocity.

> **🧠 Mnemonic — Newton's three laws**
> **"I-F-A"** 
> I — Inertia (first)
> F — F = ma (second)
> A — Action-reaction (third)
> *Why it sticks:* IFA in order 1-2-3.

### 3.2 Momentum and impulse

**Definition.** **Linear momentum** p = mv (kg m/s). **Impulse** J = F Δt = change in momentum = Δp (N s).

**Key facts**
1. Law of conservation of momentum: if net external force is zero, total momentum is constant.
2. Impulse is the area under the F-t graph.
3. Longer collision time lowers the average force (airbags, cricket catch).
4. Recoil of a gun: m v_bullet + M V_gun = 0.

**Rules.** Average force F = Δp/Δt.

**Worked example.** A 0.15 kg ball arrives at 20 m/s and is hit back at 30 m/s. Δp = 0.15(30 - (-20)) = 0.15 × 50 = 7.5 N s. If contact time is 0.01 s, F = 7.5/0.01 = 750 N.

**Common errors.** Ignoring the direction reversal; mixing impulse with force.

> **🧠 Mnemonic — Impulse–momentum link**
> **"J = F-delta-t = delta-p"**
> J — Impulse; F Δt — force times time; Δp — change in momentum
> *Why it sticks:* the three equal forms chain as one line.

### 3.3 Friction

**Definition.** **Friction** is the contact force that opposes relative motion (or its tendency) between surfaces.

**Key facts**
1. Static friction adjusts up to a limit: f_s ≤ μ_s N. Kinetic friction f_k = μ_k N, with μ_k < μ_s.
2. Rolling friction is far smaller than sliding friction.
3. Friction is independent of the apparent area of contact.
4. Angle of friction λ: tanλ = μ_s; angle of repose θ: tanθ = μ_s.

**Rules.** On an incline, N = mg cosθ, driving component = mg sinθ. Body just slides when tanθ = μ_s. Acceleration down a rough incline a = g(sinθ - μ_k cosθ).

**Worked example.** A 10 kg block on a floor, μ_s = 0.5. Maximum static friction = 0.5 × 10 × 9.8 = 49 N. A 40 N push does not move it (friction = 40 N); a 60 N push does.

**Common errors.** Using f = μN for static friction when the body is not on the verge of slipping; taking N = mg on an incline.

> **🧠 Mnemonic — Types of friction in increasing order of size**
> **"Roll Slide Static"** (smallest to largest)
> Roll — rolling friction (smallest)
> Slide — kinetic friction
> Static — limiting static friction (largest)
> *Why it sticks:* rolling is easy, sliding is harder, starting to move is hardest.

### 3.4 Banking of roads

**Definition.** **Banking** is raising the outer edge of a curved road so that part of the normal reaction provides the centripetal force, reducing dependence on friction.

**Key facts**
1. On a level road, safe speed v_max = √(μ_s r g).
2. On a banked road with friction, v_max = √[r g (μ_s + tanθ)/(1 - μ_s tanθ)].
3. Optimum (no friction needed) speed v = √(r g tanθ).
4. tanθ = v²/(rg) is the bank angle for speed v.

**Worked example.** A level curve of radius 50 m, μ_s = 0.4: v_max = √(0.4 × 50 × 9.8) = √196 = 14 m/s. For a frictionless bank at 14 m/s: tanθ = 196/(50 × 9.8) = 0.4 → θ ≈ 21.8°.

**Common errors.** Using mass in the speed formula (it cancels); putting friction up the slope when the car tends to skid outward (friction acts inward, down the slope).

> **🧠 Mnemonic — Bank angle**
> **"Tan theta = V-squared over R-G"**
> tanθ = v²/(rg)
> *Why it sticks:* "tan" with "V-squared-over-RG" sound-alike.

---

## Chapter 4 — Work, Energy and Power *(Unit IV)*

### 4.1 Work–energy theorem

**Definition.** **Work** W = F·s = F s cosθ (joule). The **work–energy theorem**: the net work done on a body equals the change in its kinetic energy.

**Key facts**
1. Kinetic energy K = ½mv² = p²/2m.
2. W_net = ½mv² - ½mu².
3. Work is positive for 0° ≤ θ < 90°, zero at 90°, negative for θ > 90°.
4. Work by a variable force: W = ∫ F dx (area under F-x graph).
5. Spring: F = -kx, PE = ½kx²; power P = W/t = F·v (watt); 1 hp = 746 W; 1 kWh = 3.6 × 10⁶ J.

**Worked example.** A 2 kg body at 3 m/s is pushed by a net force until it moves at 7 m/s. W = ½×2×(49 - 9) = 40 J.

**Common errors.** Saying centripetal force does work (it does not, θ = 90°); thinking KE can be negative.

> **🧠 Mnemonic — Sign of work**
> **"Acute Adds, Right Rests, Obtuse Opposes"**
> θ < 90° — positive; θ = 90° — zero; θ > 90° — negative
> *Why it sticks:* acute angle helps motion, obtuse opposes it.

### 4.2 Conservation of energy

**Definition.** **Conservation of mechanical energy:** if only conservative forces act, K + U is constant.

**Key facts**
1. Gravitational PE U = mgh near Earth's surface.
2. A force is conservative if the work done is path-independent (gravity, spring, electrostatic); friction is non-conservative.
3. Total energy (all forms) is always conserved.
4. Vertical circle: minimum speed at bottom to complete the loop (string) = √(5gr); at top = √(gr).

**Worked example.** A 2 kg ball drops from 5 m. Speed at ground: mgh = ½mv² → v = √(2 × 9.8 × 5) = √98 ≈ 9.9 m/s.

**Common errors.** Applying mechanical energy conservation when friction acts; measuring h from different reference levels in the same problem.

> **🧠 Mnemonic — Conservative forces**
> **"G-E-S"** — Gravity, Electrostatic, Spring
> G — gravitational force
> E — electrostatic force
> S — spring force
> *Why it sticks:* friction and air drag are the usual non-conservative contrast.

### 4.3 Elastic and inelastic collisions

**Definition.** In an **elastic collision** both momentum and kinetic energy are conserved; in an **inelastic collision** momentum is conserved but kinetic energy is not; in a **perfectly inelastic** collision the bodies stick together.

**Key facts**
1. Elastic, 1-D: v₁ = [(m₁ - m₂)u₁ + 2m₂u₂]/(m₁ + m₂); v₂ = [(m₂ - m₁)u₂ + 2m₁u₁]/(m₁ + m₂).
2. Equal masses elastic: velocities exchange.
3. Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁ + m₂).
4. Coefficient of restitution e = (v₂ - v₁)/(u₁ - u₂): e = 1 elastic, 0 < e < 1 inelastic, e = 0 perfectly inelastic.

**Worked example.** 2 kg at 6 m/s hits a stationary 4 kg and sticks. v = 12/6 = 2 m/s. KE lost = ½×2×36 - ½×6×4 = 36 - 12 = 24 J.

**Common errors.** Assuming KE is conserved in all collisions; ignoring direction signs.

> **🧠 Mnemonic — Restitution values**
> **"One is Elastic, Zero is Stuck"**
> e = 1 — elastic; 0 < e < 1 — inelastic; e = 0 — bodies stick
> *Why it sticks:* zero bounce means stuck together.

---

## Chapter 5 — System of Particles and Rotational Motion *(Unit V)*

### 5.1 Centre of mass

**Definition.** The **centre of mass (COM)** is the point where the whole mass of a system may be taken to be concentrated for translational motion: R = Σmᵢrᵢ / Σmᵢ.

**Key facts**
1. Two particles on a line: x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).
2. COM of uniform rod, disc, sphere, ring is at the geometric centre; of a triangle at the centroid.
3. M a_cm = F_ext; internal forces do not move the COM.
4. If F_ext = 0, the COM moves with constant velocity.

**Worked example.** Masses 2 kg at x = 0 and 3 kg at x = 5 m: x_cm = (0 + 15)/5 = 3 m.

**Common errors.** Thinking COM must lie inside the body (a ring's COM is at its empty centre); using distances without a common origin.

> **🧠 Mnemonic — COM formula**
> **"Moment over Mass"**
> x_cm = Σ(m x) / Σm
> *Why it sticks:* the sum of mass-moments divided by total mass.

### 5.2 Torque

**Definition.** **Torque** τ = r × F, magnitude rF sinθ (N m), the turning effect of a force.

**Key facts**
1. τ = I α (rotational analogue of F = ma).
2. Equilibrium: ΣF = 0 and Στ = 0.
3. Principle of moments: for a lever in balance, clockwise moment = anticlockwise moment.
4. A couple has two equal and opposite forces; its torque = F × d.

**Worked example.** A 40 N force at 30° to a 0.5 m spanner: τ = 0.5 × 40 × sin30° = 10 N m.

**Common errors.** Using the full force instead of its perpendicular component; wrong unit (joule for torque).

> **🧠 Mnemonic — Torque expression**
> **"Tau equals R F Sine"**
> τ = r F sinθ
> *Why it sticks:* sine, because only the perpendicular part turns.

### 5.3 Angular momentum

**Definition.** **Angular momentum** L = r × p (kg m²/s); for a rigid body about a fixed axis, L = Iω.

**Key facts**
1. τ_ext = dL/dt.
2. If τ_ext = 0, L is conserved: I₁ω₁ = I₂ω₂ (ice-skater spin, diver).
3. Angular analogies: x→θ, v→ω, a→α, m→I, F→τ, p→L.
4. Rotational KE = ½Iω².

**Worked example.** A skater with I = 4 kg m² at 2 rad/s pulls arms in to I = 1 kg m²: ω = 4×2/1 = 8 rad/s.

**Common errors.** Saying KE is also conserved (the skater does work, so it rises); mixing I values.

> **🧠 Mnemonic — Linear to angular analogues**
> **"X-V-A-M-F-P becomes Theta-Omega-Alpha-I-Tau-L"**
> x→θ, v→ω, a→α, m→I, F→τ, p→L
> *Why it sticks:* same order on both sides.

### 5.4 Moment of inertia

**Definition.** **Moment of inertia** I = Σmᵢrᵢ² (kg m²), the rotational inertia about an axis.

**Key facts**
1. Ring (axis through centre, perpendicular): MR². Disc: ½MR². Solid sphere (diameter): (2/5)MR². Hollow sphere: (2/3)MR². Rod about centre perpendicular: ML²/12; about end: ML²/3.
2. **Parallel axis theorem:** I = I_cm + Md². **Perpendicular axis theorem** (plane laminas): I_z = I_x + I_y.
3. Radius of gyration k: I = Mk².

**Worked example.** Rod M = 3 kg, L = 2 m: about centre I = 3×4/12 = 1 kg m²; about end I = 1 + 3×1² = 4 kg m² (= ML²/3 = 4 ✓).

**Common errors.** Applying the parallel axis theorem from a non-COM axis; using the perpendicular axis theorem for 3-D bodies.

> **🧠 Mnemonic — Moments of inertia**
> **"Ring is Full, Disc is Half, Solid sphere is Two-fifths"**
> Ring MR²; disc ½MR²; solid sphere (2/5)MR²
> *Why it sticks:* ring has all mass far out, so the largest coefficient.

### 5.5 Rolling

**Definition.** **Rolling** is the combination of translation of the COM and rotation about it; pure rolling means v = ωR, with the contact point instantaneously at rest.

**Key facts**
1. Total KE = ½mv² + ½Iω² = ½mv²(1 + k²/R²).
2. Acceleration down an incline a = g sinθ/(1 + I/mR²): solid sphere 5g sinθ/7, disc 2g sinθ/3, ring (g sinθ)/2; hollow sphere 3g sinθ/5.
3. The faster body down a smooth incline: sphere > disc > ring (smaller k²/R² wins).

**Worked example.** A solid sphere rolls down a 30° incline: a = (5/7)(9.8)(0.5) = 3.5 m/s².

**Common errors.** Ignoring rotational KE; assuming friction dissipates energy in pure rolling (it does not).

> **🧠 Mnemonic — Race down a slope**
> **"Sphere Soon, Disc Dawdles, Ring Resting"**
> Order of arrival: solid sphere, disc, ring
> *Why it sticks:* smaller I/MR² means faster.

---

## Chapter 6 — Gravitation *(Unit VI)*

### 6.1 Kepler's laws

**Definition.** Kepler's laws describe planetary motion: (1) **Law of orbits** - planets move in ellipses with the Sun at one focus; (2) **Law of areas** - the line joining planet and Sun sweeps equal areas in equal times; (3) **Law of periods** - T² ∝ a³ (a = semi-major axis).

**Key facts**
1. The areal-velocity law is a consequence of conservation of angular momentum: dA/dt = L/2m = constant.
2. A planet moves fastest at perihelion (closest) and slowest at aphelion.
3. Newton's law of gravitation: F = G m₁m₂/r², G = 6.67 × 10⁻¹¹ N m² kg⁻².
4. T² = (4π²/GM) a³.

**Worked example.** A planet has orbital radius 4 times Earth's. T² ∝ r³ → T = 8 years (since 4^1.5 = 8).

**Common errors.** Placing the Sun at the centre of the ellipse; saying speed is constant.

> **🧠 Mnemonic — Kepler's three laws**
> **"Orbit, Area, Period: O-A-P"**
> O — ellipse orbit; A — equal areas in equal times; P — T² ∝ a³
> *Why it sticks:* the laws are numbered in the order O-A-P.

### 6.2 Variation of g

**Definition.** **g** is the acceleration due to gravity, g = GM/R² ≈ 9.8 m/s² at Earth's surface.

**Key facts**
1. Height h above the surface: g_h = g R²/(R + h)² ≈ g(1 - 2h/R) for h << R.
2. Depth d below the surface: g_d = g(1 - d/R); g = 0 at Earth's centre.
3. Latitude λ: g_λ = g - Rω² cos²λ; zero effect at the poles, maximum effect at the equator (g_equator < g_pole).
4. Earth's shape (equatorial bulge) also makes g larger at the poles.

**Worked example.** At d = R/2 (halfway to the centre): g_d = g(1 - ½) = 4.9 m/s². At h = R: g_h = g/4 = 2.45 m/s².

**Common errors.** Saying g is greatest at the centre; using g(1 - 2h/R) for large h.

> **🧠 Mnemonic — Where is g largest?**
> **"Poles Peak, Depth and Height Drop"**
> g is maximum at the surface at the poles; decreases with height and depth; least at the equator (rotation)
> *Why it sticks:* the surface is the "peak"; going up or down reduces g.

### 6.3 Orbital and escape velocity

**Definition.** **Orbital velocity** v_o is the speed needed for a circular orbit: v_o = √(GM/r). **Escape velocity** v_e is the minimum speed to leave the gravitational field to infinity: v_e = √(2GM/R) = √(2gR).

**Key facts**
1. Near Earth's surface: v_o = √(gR) ≈ 7.9 km/s; v_e ≈ 11.2 km/s; v_e = √2 v_o.
2. For the Moon v_e ≈ 2.4 km/s.
3. v_e is independent of the mass and direction of the projectile.
4. Gravitational potential energy U = -GMm/r; potential V = -GM/r.

**Worked example.** v_o = √(9.8 × 6.4 × 10⁶) = √(6.27 × 10⁷) ≈ 7.9 × 10³ m/s; v_e = 1.414 × 7.9 ≈ 11.2 km/s.

**Common errors.** Believing v_e depends on the object's mass; omitting the negative sign of potential energy.

> **🧠 Mnemonic — Escape versus orbit**
> **"Escape is Root-Two times Orbit"**
> v_e = √2 v_o = 11.2 km/s versus 7.9 km/s
> *Why it sticks:* 7.9 × 1.414 = 11.2.

### 6.4 Satellites

**Definition.** A **satellite** is a body orbiting a planet under gravity. A **geostationary satellite** has period 24 h, orbits in the equatorial plane in the Earth's rotation sense, appearing fixed.

**Key facts**
1. Period T = 2π√(r³/GM); for a near-Earth orbit T ≈ 84 min (about 85 min).
2. Geostationary height ≈ 36 000 km above the surface (orbital radius ≈ 42 400 km).
3. Total energy of a satellite E = -GMm/2r (KE = GMm/2r, PE = -GMm/r); binding energy = +GMm/2r.
4. A satellite is weightless: the gravitational force supplies the centripetal force.
5. Polar satellites orbit at ~800 km altitude over the poles.

**Worked example.** A 100 kg satellite at r = 7 × 10⁶ m: KE = GMm/2r = (6.67 × 10⁻¹¹ × 6 × 10²⁴ × 100)/(1.4 × 10⁷) = 4.0 × 10¹⁶/1.4 × 10⁷ ≈ 2.9 × 10⁹ J.

**Common errors.** Saying there is no gravity in orbit; saying a higher satellite moves faster (v = √(GM/r) decreases with r).

> **🧠 Mnemonic — Satellite energies**
> **"K is Plus-Half, E is Minus-Half, U is Minus-Full"**
> K = +GMm/2r; E = -GMm/2r; U = -GMm/r
> *Why it sticks:* E = -K and U = 2E.

---

## Chapter 7 — Mechanical Properties of Solids *(Unit VII: Properties of Bulk Matter)*

### 7.1 Stress

**Definition.** **Stress** is the restoring force per unit area developed in a deformed body: σ = F/A (N m⁻² = Pa).

**Key facts**
1. Types: tensile/compressive (normal), shear (tangential), hydraulic (bulk) stress.
2. Dimensions [M L⁻¹ T⁻²].
3. Elastic limit: the maximum stress up to which the body regains its shape.

**Worked example.** A 200 N pull on a wire of cross-section 2 mm² (2 × 10⁻⁶ m²): σ = 200/(2 × 10⁻⁶) = 1 × 10⁸ Pa.

**Common errors.** Confusing stress with pressure units of force alone; using diameter for area.

> **🧠 Mnemonic — Kinds of stress**
> **"Tough Cookies Shear Hard"**
> T — tensile; C — compressive; S — shear; H — hydraulic
> *Why it sticks:* four stress types in a catchy phrase.

### 7.2 Strain

**Definition.** **Strain** is the fractional deformation, a dimensionless ratio.

**Key facts**
1. Longitudinal strain = ΔL/L.
2. Shearing strain = tanφ ≈ φ = Δx/L.
3. Volumetric strain = ΔV/V.
4. Stress-strain curve: proportional limit, elastic limit, yield point, ultimate strength, fracture point.

**Worked example.** A 2 m wire extends 1 mm: strain = 0.001/2 = 5 × 10⁻⁴.

**Common errors.** Attaching a unit to strain; mixing ΔL with L.

> **🧠 Mnemonic — Stress-strain curve landmarks**
> **"Please Eat Your Ultimate Fruit"**
> P — proportional limit; E — elastic limit; Y — yield point; U — ultimate tensile strength; F — fracture
> *Why it sticks:* points come in this order along the curve.

### 7.3 Hooke's law

**Definition.** **Hooke's law:** within the elastic limit, stress is directly proportional to strain.

**Key facts**
1. Stress = E × strain (E = constant, the modulus of elasticity).
2. For a spring, F = -kx.
3. Elastic potential energy per unit volume u = ½ × stress × strain.
4. Total energy stored in a stretched wire U = ½ F ΔL.
5. Ductile (copper), brittle (glass), elastomers (rubber, no Hooke region).

**Worked example.** Wire (Y = 2 × 10¹¹ Pa, A = 1 mm², L = 2 m) stretched by 100 N: ΔL = FL/(AY) = 100 × 2/(10⁻⁶ × 2 × 10¹¹) = 200/(2 × 10⁵) = 1 × 10⁻³ m. Energy = ½ × 100 × 10⁻³ = 0.05 J.

**Common errors.** Applying Hooke's law beyond the elastic limit.

> **🧠 Mnemonic — Hooke**
> **"Hooke: Hold stress ∝ strain"**
> Stress ∝ strain (within elastic limit)
> *Why it sticks:* "Hooke" and "hold" both start with H.

### 7.4 Elastic moduli

**Definition.** Elastic moduli are stress-to-strain ratios: **Young's modulus** Y = (F/A)/(ΔL/L); **bulk modulus** B = -p/(ΔV/V); **shear modulus** G = (F/A)/φ.

**Key facts**
1. Units: Pa (N m⁻²) for all three. Compressibility = 1/B.
2. Young's modulus: steel ≈ 2 × 10¹¹ Pa, copper ≈ 1.1 × 10¹¹ Pa, aluminium ≈ 7 × 10¹⁰ Pa.
3. Steel is more elastic than rubber (larger Y).
4. Poisson's ratio σ = lateral strain/longitudinal strain (dimensionless).
5. Gases and liquids have bulk modulus only; solids have all three.

**Worked example.** Water compressed by pressure 2 × 10⁷ Pa with B = 2.2 × 10⁹ Pa: ΔV/V = 2 × 10⁷/2.2 × 10⁹ = 9.1 × 10⁻³ (0.91 %).

**Common errors.** Saying rubber is more elastic than steel (elasticity means resistance to deformation).

> **🧠 Mnemonic — Moduli**
> **"Y-B-S: Young Length, Bulk Volume, Shear Shape"**
> Young's - change in length; Bulk - change in volume; Shear - change in shape
> *Why it sticks:* each pairs one modulus with one kind of change.

---

## Chapter 8 — Mechanical Properties of Fluids *(Unit VII)*

### 8.1 Pascal's law

**Definition.** **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the container walls.

**Key facts**
1. Pressure p = F/A (Pa). Pressure at depth h: p = p₀ + ρgh.
2. Hydraulic lift: F₂ = F₁ (A₂/A₁).
3. Atmospheric pressure 1.013 × 10⁵ Pa = 760 mm Hg = 1 atm.
4. Archimedes' principle: buoyant force = weight of fluid displaced.

**Worked example.** Pistons 10 cm² and 500 cm² with 100 N on the small piston: F₂ = 100 × 500/10 = 5000 N.

**Common errors.** Taking pressure to depend on container shape; forgetting p₀ (use gauge pressure ρgh when only gauge is asked).

> **🧠 Mnemonic — Pressure with depth**
> **"Rho-G-H"**
> p = ρ g h
> *Why it sticks:* the three letters read like a short name.

### 8.2 Viscosity

**Definition.** **Viscosity** is the internal friction between fluid layers; coefficient η = (F/A)/(dv/dx) (Pa s; CGS poise, 1 Pa s = 10 poise).

**Key facts**
1. Viscosity of liquids decreases with temperature; of gases it increases.
2. **Stokes' law:** F = 6πηrv.
3. **Terminal velocity** v_t = 2r²(ρ - σ)g/(9η) (ρ sphere, σ fluid).
4. **Reynolds number** Re = ρvd/η: < 1000 laminar, > 2000 turbulent (approx.).

**Worked example.** A steel ball (r = 1 mm, ρ = 8000 kg/m³) in glycerine (σ = 1260, η = 0.83 Pa s): v_t = 2 × 10⁻⁶ × 6740 × 9.8/(9 × 0.83) = 0.132/7.47 ≈ 1.8 × 10⁻² m/s.

**Common errors.** Saying liquid viscosity increases on heating; confusing viscosity with density.

> **🧠 Mnemonic — Temperature and viscosity**
> **"Liquids Lose, Gases Gain"**
> Heat: liquids' viscosity falls; gases' viscosity rises
> *Why it sticks:* alliteration of L-L and G-G.

### 8.3 Bernoulli's theorem

**Definition.** For steady, incompressible, non-viscous flow, p + ½ρv² + ρgh = constant along a streamline.

**Key facts**
1. Equation of continuity: A₁v₁ = A₂v₂.
2. Speed of efflux from a hole at depth h: v = √(2gh) (Torricelli).
3. Applications: aerofoil lift, Venturimeter, atomiser, magnus effect.
4. Based on conservation of energy.

**Worked example.** Pipe narrows from 20 cm² to 5 cm² with 2 m/s in the wide part: v₂ = 2 × 20/5 = 8 m/s; pressure drop = ½ × 1000 × (64 - 4) = 30 000 Pa.

**Common errors.** Applying it to viscous or turbulent flow; ignoring the height term.

> **🧠 Mnemonic — Terms of Bernoulli's equation**
> **"Pressure, Kinetic, Potential: P-K-P"**
> p + ½ρv² + ρgh = constant
> *Why it sticks:* the three energy-per-volume terms in order.

### 8.4 Surface tension

**Definition.** **Surface tension** S = F/l (N/m) or surface energy per unit area (J/m²), arising from unbalanced molecular forces at a liquid surface.

**Key facts**
1. Excess pressure in a drop: 2S/r; in a soap bubble (two surfaces): 4S/r.
2. Capillary rise h = 2S cosθ/(r ρ g); θ < 90° rise (water), θ > 90° fall (mercury).
3. Surface tension decreases with temperature; detergents reduce it.
4. Work to increase surface area = S × ΔA.

**Worked example.** Rise in a capillary of r = 0.5 mm for water (S = 0.072 N/m, θ ≈ 0): h = 2 × 0.072/(5 × 10⁻⁴ × 1000 × 9.8) = 0.144/4.9 = 0.029 m ≈ 2.9 cm.

**Common errors.** Using 2S/r for a soap bubble (use 4S/r); using diameter for r.

> **🧠 Mnemonic — Excess pressure**
> **"Drop Two, Bubble Four"**
> Drop 2S/r; soap bubble 4S/r
> *Why it sticks:* a bubble has two surfaces, so double.

---

## Chapter 9 — Thermal Properties of Matter *(Unit VII)*

### 9.1 Expansion

**Definition.** **Thermal expansion** is the increase in dimensions of a body on heating.

**Key facts**
1. Linear: ΔL = αLΔT; area: β = 2α; volume: γ = 3α (isotropic solids).
2. Liquids have a real expansion γ_r = γ_a + γ_vessel (apparent + vessel).
3. Water is anomalous: its density is maximum at 4 °C, so a lake freezes from the top.
4. Temperature scales: C/5 = (F - 32)/9; K = C + 273.15.
5. Ideal gas: absolute zero = -273.15 °C.

**Worked example.** A steel rail 20 m long (α = 1.2 × 10⁻⁵ K⁻¹) heated by 40 K: ΔL = 1.2 × 10⁻⁵ × 20 × 40 = 9.6 × 10⁻³ m = 9.6 mm.

**Common errors.** Using γ = 2α; forgetting the vessel's expansion.

> **🧠 Mnemonic — Expansion coefficients**
> **"One-Two-Three: Alpha, Beta, Gamma"**
> α (linear) : β (area) : γ (volume) = 1 : 2 : 3
> *Why it sticks:* count dimensions.

### 9.2 Specific heat and latent heat

**Definition.** **Specific heat** c = Q/(mΔT) (J kg⁻¹ K⁻¹). **Latent heat** L = Q/m (J/kg) is the heat absorbed or released during a change of state at constant temperature.

**Key facts**
1. Water: c = 4186 J kg⁻¹ K⁻¹ (≈ 4200); ice c ≈ 2100.
2. L_fusion(ice) = 3.34 × 10⁵ J/kg; L_vaporisation(water) = 2.26 × 10⁶ J/kg.
3. Calorimetry principle: heat lost = heat gained.
4. Molar heat capacity C = Q/(nΔT).
5. Water's high specific heat moderates coastal climates.

**Worked example.** Heat to convert 100 g ice at 0 °C into water at 20 °C: Q = mL + mcΔT = 0.1 × 3.34 × 10⁵ + 0.1 × 4186 × 20 = 33 400 + 8372 = 41 772 J.

**Common errors.** Applying mcΔT during a phase change; omitting unit conversion of g to kg.

> **🧠 Mnemonic — Heat formulas**
> **"Q = M-C-Delta-T for warming, Q = M-L for changing"**
> Warming: Q = mcΔT; change of state: Q = mL
> *Why it sticks:* "C" for changing temperature, "L" for the latent step.

### 9.3 Heat transfer

**Definition.** Heat is transferred by **conduction** (through matter without bulk motion), **convection** (bulk motion of fluid) and **radiation** (electromagnetic waves, no medium).

**Key facts**
1. Conduction: Q/t = K A (T₁ - T₂)/d (K = thermal conductivity, W m⁻¹ K⁻¹).
2. Stefan-Boltzmann: P = eσAT⁴, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
3. Wien's law: λ_m T = 2.9 × 10⁻³ m K.
4. A black body absorbs and emits the most.
5. Series conductors: thermal resistance R = d/KA adds.

**Worked example.** Copper slab (K = 400 W m⁻¹ K⁻¹), A = 0.01 m², d = 0.1 m, ΔT = 50 K: Q/t = 400 × 0.01 × 50/0.1 = 2000 W.

**Common errors.** Saying convection occurs in solids; using °C in the T⁴ law.

> **🧠 Mnemonic — Modes of heat transfer**
> **"CCR: Conduct, Convect, Radiate"**
> C — conduction (solids); C — convection (fluids); R — radiation (vacuum)
> *Why it sticks:* three letters CCR, same order as the usual chapter.

### 9.4 Newton's law of cooling

**Definition.** The rate of loss of heat of a body is proportional to the excess of its temperature over the surroundings (for small differences): dT/dt = -k(T - T₀).

**Key facts**
1. T(t) = T₀ + (T₁ - T₀) e^(-kt).
2. Approximation for small ΔT: (T₁ - T₂)/t = K[(T₁ + T₂)/2 - T₀].
3. It follows from Stefan's law for a small difference.
4. The cooling curve is exponential.

**Worked example.** Water cools 80 °C → 70 °C in 5 min in a 30 °C room. Average = 75; (80-70)/5 = 2 = K(75-30) → K = 2/45. Time from 70 to 60: 10/t = (2/45)(65 - 30) = 1.556 → t = 6.4 min.

**Common errors.** Assuming constant rate of cooling; taking T₀ as zero.

> **🧠 Mnemonic — Cooling law**
> **"Hot cools Fast, Warm cools Slow"**
> Rate ∝ (T - T₀)
> *Why it sticks:* bigger excess, quicker loss.

---

## Chapter 10 — Thermodynamics *(Unit VIII)*

### 10.1 Zeroth, first and second laws

**Definition.** **Zeroth law:** if A and B are each in thermal equilibrium with C, they are in equilibrium with each other (defines temperature). **First law:** ΔQ = ΔU + ΔW (energy conservation). **Second law:** (Kelvin-Planck) no cyclic engine can convert all absorbed heat into work; (Clausius) heat cannot flow by itself from a colder to a hotter body.

**Key facts**
1. ΔU depends only on the initial and final states (state function); Q and W are path functions.
2. Sign convention: Q positive when absorbed, W positive when done by the system.
3. C_p - C_v = R (Mayer's relation); γ = C_p/C_v.
4. Entropy increases in spontaneous processes.

**Worked example.** A gas absorbs 500 J and does 200 J of work: ΔU = 500 - 200 = 300 J.

**Common errors.** Mixing W done by vs on gas; saying heat is a state function.

> **🧠 Mnemonic — Laws of thermodynamics**
> **"Z-T, F-E, S-D"**
> Zeroth - Temperature; First - Energy; Second - Direction (entropy)
> *Why it sticks:* each law has one keyword.

### 10.2 Isothermal and adiabatic processes

**Definition.** **Isothermal:** constant temperature (pV = constant). **Adiabatic:** no heat exchange (pV^γ = constant).

**Key facts**
1. Isothermal work W = nRT ln(V₂/V₁); ΔU = 0, so Q = W.
2. Adiabatic work W = (p₁V₁ - p₂V₂)/(γ - 1) = nR(T₁ - T₂)/(γ - 1); Q = 0.
3. Isochoric: W = 0. Isobaric: W = pΔV.
4. Adiabatic: TV^(γ-1) = constant. γ = 5/3 (monatomic), 7/5 (diatomic).
5. The adiabatic curve is steeper than the isothermal on a p-V diagram.

**Worked example.** 1 mol ideal gas doubles volume isothermally at 300 K: W = 1 × 8.314 × 300 × ln2 = 2494 × 0.693 = 1729 J.

**Common errors.** Adiabatic does not mean constant temperature; confusing the exponents.

> **🧠 Mnemonic — Four processes**
> **"Iso-T, Iso-P, Iso-V, Adia-Q"**
> Isothermal T constant; isobaric P constant; isochoric V constant; adiabatic Q = 0
> *Why it sticks:* the quantity held constant is the letter after "iso".

### 10.3 Heat engines

**Definition.** A **heat engine** takes heat Q₁ from a hot source, does work W, and rejects Q₂ to a cold sink; efficiency η = W/Q₁ = 1 - Q₂/Q₁.

**Key facts**
1. **Carnot engine** (reversible): η = 1 - T₂/T₁ (kelvin); no engine between two temperatures is more efficient.
2. Carnot cycle: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.
3. Refrigerator coefficient of performance COP = Q₂/W = T₂/(T₁ - T₂).
4. Irreversible processes: friction, free expansion, mixing.

**Worked example.** Carnot engine between 500 K and 300 K: η = 1 - 300/500 = 0.4 (40 %). Given 1000 J, W = 400 J.

**Common errors.** Using Celsius in η; claiming 100 % efficiency is possible.

> **🧠 Mnemonic — Carnot cycle steps**
> **"I-A-I-A: Isothermal, Adiabatic, Isothermal, Adiabatic"**
> Expansion isothermal; expansion adiabatic; compression isothermal; compression adiabatic
> *Why it sticks:* alternates in a pattern.

---

## Chapter 11 — Kinetic Theory *(Unit IX: Kinetic Theory of Gases)*

### 11.1 Ideal gas equation

**Definition.** An **ideal gas** obeys pV = nRT at all pressures and temperatures.

**Key facts**
1. R = 8.314 J mol⁻¹ K⁻¹; k_B = 1.38 × 10⁻²³ J/K; N_A = 6.022 × 10²³ mol⁻¹.
2. pV = NkT. Molar volume at STP = 22.4 L.
3. Boyle: pV constant (T); Charles: V/T constant (p); Gay-Lussac: p/T constant (V).
4. Kinetic theory: p = ⅓ ρ v_rms² .
5. Dalton's law: total pressure = sum of partial pressures.

**Worked example.** 2 mol at 300 K in 0.05 m³: p = nRT/V = 2 × 8.314 × 300/0.05 = 4988/0.05 ≈ 9.98 × 10⁴ Pa.

**Common errors.** Using Celsius; mixing litres with m³.

> **🧠 Mnemonic — Gas laws**
> **"Boyle Binds P-V, Charles Chases V-T, Gay-Lussac Grips P-T"**
> Boyle: p-V (T const); Charles: V-T (p const); Gay-Lussac: p-T (V const)
> *Why it sticks:* the name pairs with the two variables it ties.

### 11.2 Kinetic interpretation of temperature

**Definition.** Absolute temperature measures the average translational kinetic energy of molecules: ½m⟨v²⟩ = (3/2)kT.

**Key facts**
1. v_rms = √(3kT/m) = √(3RT/M).
2. Average speed v_avg = √(8RT/πM); most probable speed v_mp = √(2RT/M); v_mp : v_avg : v_rms = 1 : 1.128 : 1.224.
3. Total KE of one mole = (3/2)RT.
4. Temperature is meaningful only for a large number of molecules.

**Worked example.** v_rms of oxygen (M = 0.032 kg/mol) at 300 K: √(3 × 8.314 × 300/0.032) = √(2.338 × 10⁵) ≈ 484 m/s.

**Common errors.** Saying all molecules have the same speed; using M in grams.

> **🧠 Mnemonic — Speed ordering**
> **"Most Probable < Average < Root-mean-square"**
> v_mp < v_avg < v_rms (1 : 1.13 : 1.22)
> *Why it sticks:* alphabetically "M-A-R" - mp, avg, rms.

### 11.3 Degrees of freedom

**Definition.** **Degrees of freedom** are the independent ways a molecule can possess energy.

**Key facts**
1. **Law of equipartition:** each degree of freedom contributes ½kT per molecule.
2. Monatomic f = 3; diatomic (rigid) f = 5 (3 translational + 2 rotational); with vibration f = 7; nonlinear triatomic f = 6.
3. U = (f/2) nRT; C_v = fR/2; C_p = (f/2 + 1)R; γ = 1 + 2/f.
4. Monatomic γ = 5/3, diatomic 7/5.

**Worked example.** 1 mol diatomic at 300 K: U = (5/2) × 8.314 × 300 = 6236 J; C_v = 20.8 J mol⁻¹ K⁻¹.

**Common errors.** Counting vibration at room temperature; wrong γ.

> **🧠 Mnemonic — Degrees of freedom**
> **"3 for Mono, 5 for Di"**
> Monatomic 3; diatomic 5; (vibration adds 2 at high T)
> *Why it sticks:* the word "mono" is simple (3), "di" has rotation (+2).

### 11.4 Mean free path

**Definition.** The **mean free path** λ is the average distance a molecule travels between collisions: λ = 1/(√2 π d² n) = kT/(√2 π d² p).

**Key facts**
1. n = number density (molecules/m³); d = molecular diameter.
2. λ ∝ T/p; it increases as pressure falls.
3. For air at STP λ ≈ 10⁻⁷ m, about 1000 times the molecular size.
4. Collision frequency = v_avg/λ.

**Worked example.** At STP n = 2.7 × 10²⁵ m⁻³, d = 2 × 10⁻¹⁰ m: λ = 1/(1.414 × 3.14 × 4 × 10⁻²⁰ × 2.7 × 10²⁵) = 1/(4.8 × 10⁶) ≈ 2 × 10⁻⁷ m.

**Common errors.** Using radius for d; forgetting √2.

> **🧠 Mnemonic — What shortens λ**
> **"More Crowd, Short Walk"**
> Higher n, higher p or larger d shorten λ
> *Why it sticks:* a crowded room means short walks between bumps.

---

## Chapter 12 — Oscillations *(Unit X: Oscillations and Waves)*

### 12.1 Simple harmonic motion (SHM)

**Definition.** **SHM** is periodic motion in which the restoring force/acceleration is proportional to displacement and directed to the mean position: a = -ω²x.

**Key facts**
1. x = A sin(ωt + φ); ω = 2π/T = 2πf.
2. v = ω√(A² - x²); maximum v = Aω at the mean position; maximum a = Aω² at the extremes.
3. KE = ½k(A² - x²), PE = ½kx², E = ½kA² (constant).
4. Spring: T = 2π√(m/k). Series spring k = k₁k₂/(k₁ + k₂); parallel k = k₁ + k₂.
5. Phase difference between x and v is π/2.

**Worked example.** m = 0.5 kg, k = 50 N/m, A = 0.1 m: ω = √(50/0.5) = 10 rad/s; T = 2π/10 = 0.628 s; v_max = 0.1 × 10 = 1 m/s; E = ½ × 50 × 0.01 = 0.25 J.

**Common errors.** Calling any periodic motion SHM; thinking the period depends on amplitude.

> **🧠 Mnemonic — SHM extremes**
> **"Mean: Velocity Max, Ends: Acceleration Max"**
> At x = 0: v max, a = 0; at x = ±A: v = 0, a max
> *Why it sticks:* speed peaks in the middle, force peaks at the ends.

### 12.2 Simple pendulum

**Definition.** A **simple pendulum** is a point mass on a light inextensible string; for small angles it executes SHM with T = 2π√(l/g).

**Key facts**
1. Period is independent of mass and (for small amplitude < ~5°) of amplitude.
2. Seconds pendulum: T = 2 s, length ≈ 0.994 m.
3. In a lift accelerating up g → g + a; on the Moon, T is 2.45× longer (g/6).
4. Effective length includes the radius of the bob.
5. Using it: g = 4π²l/T².

**Worked example.** l = 1 m, g = 9.8: T = 2π√(1/9.8) = 6.283 × 0.3194 = 2.007 s ≈ 2.0 s.

**Common errors.** Using a large angle; including mass in T.

> **🧠 Mnemonic — Pendulum period**
> **"Two-Pi Root L over G"**
> T = 2π√(l/g)
> *Why it sticks:* read the formula aloud.

### 12.3 Damped and forced oscillations

**Definition.** **Damped** oscillations lose amplitude due to a resistive force (A = A₀e^(-bt/2m)); **forced** oscillations are driven by an external periodic force at frequency ω_d.

**Key facts**
1. Natural (free) oscillations occur at ω₀ without damping or driving.
2. Damped angular frequency ω' = √(k/m - b²/4m²).
3. In steady state a forced oscillator oscillates at the driving frequency, not its natural one.
4. Amplitude depends on the driving frequency and damping.

**Worked example.** An oscillator's amplitude halves in 10 s; after 30 s: A = A₀(½)³ = A₀/8.

**Common errors.** Believing damped motion has an unchanged period when damping is heavy; assuming forced motion has the natural frequency.

> **🧠 Mnemonic — Three oscillation types**
> **"Free, Damped, Forced: F-D-F"**
> Free - natural frequency; Damped - energy lost; Forced - driven
> *Why it sticks:* one trait each.

### 12.4 Resonance

**Definition.** **Resonance** occurs when the driving frequency equals the natural frequency of the system, giving maximum amplitude.

**Key facts**
1. Condition ω_d = ω₀ (for light damping).
2. Less damping gives a sharper and taller resonance peak.
3. Examples: swing pushing, radio tuning, Tacoma Narrows bridge, soldiers breaking step on a bridge.
4. Energy transfer is maximum.

**Worked example.** A 0.5 m pendulum (T = 1.42 s) is driven at 0.70 Hz: its natural frequency is 1/1.42 = 0.70 Hz, so it resonates with large amplitude.

**Common errors.** Saying resonance needs zero damping (finite amplitude always exists with damping).

> **🧠 Mnemonic — Resonance condition**
> **"Same Frequency, Big Swing"**
> f_drive = f_natural → maximum amplitude
> *Why it sticks:* pushing a swing at its own rhythm builds a big swing.

---

## Chapter 13 — Waves *(Unit X: Oscillations and Waves)*

### 13.1 Superposition

**Definition.** The **principle of superposition:** when two or more waves overlap, the resultant displacement is the algebraic sum of the individual displacements, y = y₁ + y₂.

**Key facts**
1. Wave equation: y = A sin(kx - ωt); v = fλ = ω/k.
2. Speed on a string v = √(T/μ); in a gas v = √(γp/ρ) (Laplace); sound in air ≈ 332-343 m/s at 0-20 °C, increasing ~0.6 m/s per °C.
3. Constructive interference: phase difference 0, 2π...; path difference nλ. Destructive: phase difference π; path difference (n + ½)λ.
4. Resultant amplitude: A = √(A₁² + A₂² + 2A₁A₂ cosφ); intensity I ∝ A².
5. Transverse waves (string) vs longitudinal waves (sound).

**Worked example.** Two waves of amplitude 3 cm and 4 cm in phase quadrature (φ = 90°): A = √(9 + 16 + 0) = 5 cm. In phase: 7 cm; out of phase: 1 cm.

**Common errors.** Adding intensities instead of amplitudes; thinking waves permanently alter each other after crossing.

> **🧠 Mnemonic — Interference conditions**
> **"Whole Wavelength Wins, Half Wavelength Wipes"**
> Path difference nλ - constructive; (n + ½)λ - destructive
> *Why it sticks:* "W-W-W" for whole, "H-W-W" for half.

### 13.2 Standing waves

**Definition.** **Standing (stationary) waves** form when two identical waves travel in opposite directions, giving fixed nodes (zero amplitude) and antinodes (maximum amplitude): y = 2A sin kx cos ωt.

**Key facts**
1. Node-to-node (or antinode-to-antinode) distance = λ/2; node-to-antinode = λ/4.
2. Stretched string (both ends fixed): f_n = n v/2L (n = 1, 2, 3...), all harmonics.
3. Open organ pipe: f_n = n v/2L (all harmonics). Closed pipe: f_n = (2n - 1) v/4L (odd harmonics only).
4. Fundamental = first harmonic; 2nd harmonic = first overtone (open pipe/string).
5. No net energy transfer in a standing wave.

**Worked example.** String of 0.8 m, wave speed 320 m/s: f₁ = 320/1.6 = 200 Hz; f₂ = 400 Hz. A closed pipe 0.5 m long, v = 340 m/s: f₁ = 340/2 = 170 Hz, then 510 Hz, 850 Hz (odd harmonics).

**Common errors.** Applying all-harmonic formula to closed pipes; calling a node a point of maximum displacement.

> **🧠 Mnemonic — Closed pipe harmonics**
> **"Closed means Odd"**
> Closed pipe: f, 3f, 5f... (odd only); open pipe/string: f, 2f, 3f...
> *Why it sticks:* closed pipe = closed to even harmonics.

### 13.3 Beats

**Definition.** **Beats** are the periodic waxing and waning of loudness when two waves of nearly equal frequencies f₁ and f₂ superpose.

**Key facts**
1. Beat frequency = |f₁ - f₂| (beats per second).
2. Resultant amplitude varies as 2A cos[(ω₁ - ω₂)t/2].
3. Audible beats need a difference up to ~10 Hz.
4. Used to tune musical instruments.
5. Loading a tuning fork with wax lowers its frequency; filing raises it.

**Worked example.** Forks of 256 Hz and 260 Hz sounded together give 4 beats/s. Loading the 260 Hz fork changes beats to 6/s? Its frequency lowers (e.g. 260 → 258) so beats would be 2/s - decreasing beats signals the loaded fork was the higher one.

**Common errors.** Adding frequencies; confusing beat frequency with the average frequency (f₁ + f₂)/2.

> **🧠 Mnemonic — Beat frequency**
> **"Beats are Subtraction"**
> f_beat = |f₁ - f₂|
> *Why it sticks:* beats come from the small gap, not from the sum.

---

## Practical (30 marks) — Physics 042

### P.1 Structure and skills

**Definition.** The practical is assessed as two experiments (8 + 8 marks), record (5), activity (3), project and viva (remainder of the 30), per the standard CBSE split.

**Key facts**
1. Vernier callipers: least count (LC) = 1 MSD - 1 VSD = 0.1 mm (typically 1 cm/10 divisions → 0.01 cm).
2. Screw gauge: LC = pitch/number of circular divisions (e.g. 0.5 mm/50 = 0.01 mm); always correct for zero error: corrected = observed - zero error.
3. Standard experiments: measure the diameter of a wire/sphere with a screw gauge, inner and outer diameter with vernier callipers, g by simple pendulum (T² against l graph), Young's modulus by Searle's method or stretching wire, surface tension by capillary rise, coefficient of viscosity by Stokes' method, specific heat of a solid by method of mixtures, resonance tube (speed of sound), Hooke's law with a spring.
4. Always record at least 5 readings, tabulate with units, take the mean and compute the percentage error.

**Rules.** Total reading = MSR + (VSR × LC) for vernier; = PSR + (CSR × LC) - zero error for screw gauge. Maximum fractional error in x = aᵖbᵠ: Δx/x = pΔa/a + qΔb/b.

**Worked example.** Screw gauge, pitch 1 mm, 100 divisions (LC = 0.01 mm). PSR = 3 mm, CSR = 28, zero error = +0.03 mm. Reading = 3 + 28 × 0.01 - 0.03 = 3.25 mm.

**Common errors.** Ignoring zero error sign; measuring pendulum length to the string end rather than the bob centre; counting oscillations from the extreme position.

> **🧠 Mnemonic — Reading a vernier or screw gauge**
> **"Main plus Fine times Least Count"**
> Main-scale reading + (fine/vernier or circular-scale reading × LC)
> *Why it sticks:* the reading always comes in two parts.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Seven SI base quantities | "Large Magnets Take Currents To Make Lights" | L — Length (metre); M — Mass (kilogram); T — Time (second); C — Current (ampere); T — Temperature (kelvin); M — Mole (amount of substance); L — Luminous intensity (candela) |
| 2 | Zero rules in significant figures | "Leading Lost, Captive Caught, Trailing Tell (after a point)" | Leading zeros — Lost (not counted); Captive zeros (between digits) — Caught (counted); Trailing zeros — Tell (counted only if a decimal point is present) |
| 3 | Dimensional formula of common quantities | "Force is M-L-T-minus-2" | Force [M L T⁻²]; Work = Force × L → [M L² T⁻²]; Power = Work ÷ T → [M L² T⁻³]; Pressure = Force ÷ L² → [M L⁻¹ T⁻²] |
| 4 | What slope and area give | "Slope Up the ladder, Area Down" | x-t → slope gives v; v-t → slope gives a; area gives x; a-t → area gives Δv |
| 5 | The three equations | "V-U-AT, S-U-T-half-A-T-squared, V-squared-U-squared-2-A-S" | v = u + at (no s); s = ut + ½at² (no v); v² = u² + 2as (no t) |
| 6 | Cross-product direction | "Right-hand curl: fingers A to B, thumb gives A × B" | Fingers — from first vector A; Curl — toward second vector B; Thumb — direction of A × B |
| 7 | Projectile formulas | "T-Two sin, H-Half sin-squared, R-Range sin-two-theta" | T = 2u sinθ/g; H = u² sin²θ/2g; R = u² sin2θ/g |
| 8 | Circular motion relations | "Vee equals Omega Are" | v = ωr; a = v²/r = ω²r; ω = 2π/T |
| 9 | Impulse–momentum link | "J = F-delta-t = delta-p" | J — Impulse; F Δt — force times time; Δp — change in momentum |
| 10 | Bank angle | "Tan theta = V-squared over R-G" | tanθ = v²/(rg) |
| 11 | Sign of work | "Acute Adds, Right Rests, Obtuse Opposes" | θ < 90° — positive; θ = 90° — zero; θ > 90° — negative |
| 12 | Restitution values | "One is Elastic, Zero is Stuck" | e = 1 — elastic; 0 < e < 1 — inelastic; e = 0 — bodies stick |
| 13 | COM formula | "Moment over Mass" | x_cm = Σ(m x) / Σm |
| 14 | Torque expression | "Tau equals R F Sine" | τ = r F sinθ |
| 15 | Linear to angular analogues | "X-V-A-M-F-P becomes Theta-Omega-Alpha-I-Tau-L" | x→θ, v→ω, a→α, m→I, F→τ, p→L |
| 16 | Moments of inertia | "Ring is Full, Disc is Half, Solid sphere is Two-fifths" | Ring MR²; disc ½MR²; solid sphere (2/5)MR² |
| 17 | Race down a slope | "Sphere Soon, Disc Dawdles, Ring Resting" | Order of arrival: solid sphere, disc, ring |
| 18 | Kepler's three laws | "Orbit, Area, Period: O-A-P" | O — ellipse orbit; A — equal areas in equal times; P — T² ∝ a³ |
| 19 | Where is g largest? | "Poles Peak, Depth and Height Drop" | g is maximum at the surface at the poles; decreases with height and depth; least at the equator (rotation) |
| 20 | Escape versus orbit | "Escape is Root-Two times Orbit" | v_e = √2 v_o = 11.2 km/s versus 7.9 km/s |
| 21 | Satellite energies | "K is Plus-Half, E is Minus-Half, U is Minus-Full" | K = +GMm/2r; E = -GMm/2r; U = -GMm/r |
| 22 | Kinds of stress | "Tough Cookies Shear Hard" | T — tensile; C — compressive; S — shear; H — hydraulic |
| 23 | Stress-strain curve landmarks | "Please Eat Your Ultimate Fruit" | P — proportional limit; E — elastic limit; Y — yield point; U — ultimate tensile strength; F — fracture |
| 24 | Hooke | "Hooke: Hold stress ∝ strain" | Stress ∝ strain (within elastic limit) |
| 25 | Moduli | "Y-B-S: Young Length, Bulk Volume, Shear Shape" | Young's - change in length; Bulk - change in volume; Shear - change in shape |
| 26 | Pressure with depth | "Rho-G-H" | p = ρ g h |
| 27 | Temperature and viscosity | "Liquids Lose, Gases Gain" | Heat: liquids' viscosity falls; gases' viscosity rises |
| 28 | Terms of Bernoulli's equation | "Pressure, Kinetic, Potential: P-K-P" | p + ½ρv² + ρgh = constant |
| 29 | Excess pressure | "Drop Two, Bubble Four" | Drop 2S/r; soap bubble 4S/r |
| 30 | Expansion coefficients | "One-Two-Three: Alpha, Beta, Gamma" | α (linear) : β (area) : γ (volume) = 1 : 2 : 3 |
| 31 | Heat formulas | "Q = M-C-Delta-T for warming, Q = M-L for changing" | Warming: Q = mcΔT; change of state: Q = mL |
| 32 | Modes of heat transfer | "CCR: Conduct, Convect, Radiate" | C — conduction (solids); C — convection (fluids); R — radiation (vacuum) |
| 33 | Cooling law | "Hot cools Fast, Warm cools Slow" | Rate ∝ (T - T₀) |
| 34 | Laws of thermodynamics | "Z-T, F-E, S-D" | Zeroth - Temperature; First - Energy; Second - Direction (entropy) |
| 35 | Four processes | "Iso-T, Iso-P, Iso-V, Adia-Q" | Isothermal T constant; isobaric P constant; isochoric V constant; adiabatic Q = 0 |
| 36 | Carnot cycle steps | "I-A-I-A: Isothermal, Adiabatic, Isothermal, Adiabatic" | Expansion isothermal; expansion adiabatic; compression isothermal; compression adiabatic |
| 37 | Gas laws | "Boyle Binds P-V, Charles Chases V-T, Gay-Lussac Grips P-T" | Boyle: p-V (T const); Charles: V-T (p const); Gay-Lussac: p-T (V const) |
| 38 | Speed ordering | "Most Probable < Average < Root-mean-square" | v_mp < v_avg < v_rms (1 : 1.13 : 1.22) |
| 39 | Degrees of freedom | "3 for Mono, 5 for Di" | Monatomic 3; diatomic 5; (vibration adds 2 at high T) |
| 40 | What shortens λ | "More Crowd, Short Walk" | Higher n, higher p or larger d shorten λ |
| 41 | SHM extremes | "Mean: Velocity Max, Ends: Acceleration Max" | At x = 0: v max, a = 0; at x = ±A: v = 0, a max |
| 42 | Pendulum period | "Two-Pi Root L over G" | T = 2π√(l/g) |
| 43 | Three oscillation types | "Free, Damped, Forced: F-D-F" | Free - natural frequency; Damped - energy lost; Forced - driven |
| 44 | Resonance condition | "Same Frequency, Big Swing" | f_drive = f_natural → maximum amplitude |
| 45 | Interference conditions | "Whole Wavelength Wins, Half Wavelength Wipes" | Path difference nλ - constructive; (n + ½)λ - destructive |
| 46 | Closed pipe harmonics | "Closed means Odd" | Closed pipe: f, 3f, 5f... (odd only); open pipe/string: f, 2f, 3f... |
| 47 | Beat frequency | "Beats are Subtraction" | f_beat = /f₁ - f₂/ |
| 48 | Reading a vernier or screw gauge | "Main plus Fine times Least Count" | Main-scale reading + (fine/vernier or circular-scale reading × LC) |
| 49 | Newton's three laws | I-F-A | I - Inertia (first); F - F = ma (second); A - Action-reaction (third) |
| 50 | Types of friction, smallest to largest | Roll Slide Static | Rolling friction; kinetic (sliding) friction; limiting static friction |
| 51 | Conservative forces | G-E-S | Gravity; Electrostatic; Spring |

---

## Sources
- NCERT Physics Part I and Part II, Class XI (Textbook for Class XI, rationalised edition).
- RBSE/BSER Class 11 Physics syllabus (same NCERT Class XI course) as set out in the parent syllabus file; CBSE Senior School Curriculum 2026-27, Physics (042), Class XI.
- Parent syllabus file: `../RJ_Class-11_Science-PCB.md` §3.2 (also serves the Science-PCM stream).
