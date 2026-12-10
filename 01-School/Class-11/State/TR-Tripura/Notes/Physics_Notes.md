---
notes_for: school|TR|Class-11-Science-PCB
board: TBSE (Tripura Board of Secondary Education)
level: Class 11 (Senior Secondary, Science, Tripura)
subject: Physics (042)
textbook: Physics Part I and Part II (NCERT, Class XI)
session: 2026-27
units_covered: 14
mnemonic_count: 19
last_written: 2026-10-14
---

# Tripura (TBSE) Class 11 Science — Physics (042): Complete Study Notes

*Based on the syllabus in `../TR_Class-11_Science-PCB.md` §3.2 · Textbook: **Physics Part I and Part II**, NCERT, Class XI*

## How to use these notes

**Tripura (TBSE) scope note.** TBSE's Class XI Physics (70 theory + 30 practical) follows NCERT chapters 2-15 in ten units (I-X); NCERT Chapter 1 is not prescribed. Half-Yearly = Units I-VI; Annual = Units VII-X. These notes cover every TBSE sub-topic; the unit numbering below follows the 14-chapter NCERT layout (Units and Measurements to Waves). The 'no derivation' rule for moments of inertia and 'statement only' for equipartition of energy apply. TBSE practical (30): two experiments 10+10, record 3, attendance 5, viva 2.


Chapters 1-14 of the syllabus table are each a `##` Unit, and every semicolon-separated sub-topic has its own `###` heading. Formulas are in plain text; numericals show the arithmetic. Take g = 9.8 m/s² unless a problem says 10. Mnemonics are marked with the brain symbol and collected in a table at the end.

---

## Unit 1 — Units and Measurements

### 1.1 SI units

**Definition.** The **SI (Système International)** is the internationally agreed metric system of units. A **fundamental (base) unit** is independent of others; a **derived unit** is built from base units.

**Key facts**

1. Seven base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. Two supplementary quantities: plane angle (radian, rad) and solid angle (steradian, sr).
3. Derived examples: newton (kg m s⁻²), joule (kg m² s⁻²), watt (kg m² s⁻³), pascal (kg m⁻¹ s⁻²).
4. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².

**Rules**

- Unit names are written in lower case (newton); symbols of units named after people start with a capital (N).
- Conversion: multiply by the ratio of units, e.g. 1 km/h = 1000 m / 3600 s = 5/18 m/s.

**Worked example**

Convert 72 km/h to m/s: 72 × (5/18) = 20 m/s.

**Common errors**

- Treating the gram as the SI unit of mass; it is the kilogram.
- Writing "Kg" or "mts"; the symbols are kg and m.

> **🧠 Mnemonic — seven SI base quantities**
> **"Little Mice Tickle Cats, Teasing A Lion"** (invented hook; order is a memory aid only)
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> C — Current (ampere)
> T — Temperature (kelvin)
> A — Amount of substance (mole)
> L — Luminous intensity (candela)
> *Why it sticks:* a small cartoon scene with seven words, one per base quantity.

### 1.2 Significant figures

**Definition.** **Significant figures** are the reliable digits in a measurement plus the first uncertain digit.

**Key facts**

1. All non-zero digits are significant (2.37 has 3).
2. Zeros between non-zero digits are significant (2005 has 4).
3. Leading zeros are not significant (0.0042 has 2).
4. Trailing zeros after a decimal point are significant (4.300 has 4).
5. Trailing zeros in a number without a decimal point are ambiguous; use scientific notation (4.3 × 10³ has 2).
6. Powers of ten and exact counts or defined conversions do not affect significant figures.

**Rules**

- Addition/subtraction: the result keeps as many **decimal places** as the term with the fewest decimal places.
- Multiplication/division: the result keeps as many **significant figures** as the factor with the fewest.
- Rounding: drop digits below 5; if the digit dropped is more than 5 round up; if exactly 5 follow the rule that the preceding digit becomes even (NCERT convention).

**Worked example**

Area of a rectangle 5.74 m × 1.2 m: 5.74 × 1.2 = 6.888; 1.2 has 2 s.f., so area = 6.9 m².
Sum 12.11 + 0.3 + 1.234 = 13.644; fewest decimal places is 1 (0.3), so answer 13.6.

**Common errors**

- Using the s.f. rule for addition (it is decimal places there).
- Counting leading zeros as significant.

> **🧠 Mnemonic — counting significant zeros**
> **"Leading lost, Sandwiched safe, Trailing-after-point true"**
> Leading — leading zeros are not significant
> Sandwiched — zeros between non-zero digits are significant
> Trailing-after-point — trailing zeros after a decimal point are significant
> *Why it sticks:* three zero positions, three short verdicts.

### 1.3 Dimensional analysis and applications

**Definition.** The **dimensions** of a physical quantity are the powers to which the base quantities [M], [L], [T] (etc.) are raised to represent it. **Dimensional analysis** uses these to check or derive relations.

**Key facts**

1. Velocity [L T⁻¹]; acceleration [L T⁻²]; force [M L T⁻²]; work/energy [M L² T⁻²]; power [M L² T⁻³]; pressure [M L⁻¹ T⁻²]; momentum [M L T⁻¹]; impulse [M L T⁻¹]; density [M L⁻³].
2. Angle, strain, refractive index and relative density are dimensionless.
3. **Principle of homogeneity:** every term in a correct physical equation has the same dimensions.

**Rules (applications)**

- Check correctness of an equation.
- Convert units from one system to another.
- Derive a relation among quantities (cannot find dimensionless constants such as ½ or 2π, and fails if a quantity depends on more than the available number of base dimensions or on sums/trigonometric functions).

**Worked example**

Check v = u + at: [v] = L T⁻¹; [u] = L T⁻¹; [at] = (L T⁻²)(T) = L T⁻¹. Homogeneous, so dimensionally correct.
Derive time period of a pendulum: T ∝ l^a g^b m^c. [T] = T¹; [l] = L; [g] = L T⁻². So a + b = 0, −2b = 1, c = 0, giving b = −½, a = ½; T = k √(l/g) (k = 2π from experiment).

**Common errors**

- Thinking a dimensionally correct equation must be physically correct (constants and numerical factors are not checked).
- Adding quantities with different dimensions, e.g. in an exponent.

> **🧠 Mnemonic — dimensions of force, work, power, pressure**
> **"F-ma, W-Fd, P-W/t, p-F/A"** (build from definitions, not memory)
> F — [M L T⁻²] from mass × acceleration
> W — [M L² T⁻²] from force × distance
> P — [M L² T⁻³] from work ÷ time
> p — [M L⁻¹ T⁻²] from force ÷ area
> *Why it sticks:* each dimension is one step on the previous one.

---

## Unit 2 — Motion in a Straight Line

### 2.1 Position-time, velocity-time graphs

**Definition.** A **position-time (x-t) graph** plots position against time; a **velocity-time (v-t) graph** plots velocity against time.

**Key facts**

1. Slope of x-t graph = instantaneous velocity.
2. Slope of v-t graph = acceleration.
3. Area under v-t graph = displacement (signed); area under a-t graph = change in velocity.
4. Straight line in x-t: constant velocity. Parabola in x-t: constant acceleration. Horizontal line in x-t: rest.
5. Straight sloped line in v-t: uniform acceleration; horizontal line: uniform velocity.

**Rules**

- Average velocity = total displacement / total time; average speed = total distance / total time.
- Distance = area under |v|-t graph.

**Worked example**

A body's v rises uniformly from 0 to 10 m/s in 5 s, then stays at 10 m/s for 5 s. Displacement = ½ × 5 × 10 + 5 × 10 = 25 + 50 = 75 m. Acceleration in first 5 s = 10/5 = 2 m/s².

**Common errors**

- Reading the height of an x-t graph as velocity (it is the slope).
- Treating area below the time axis in v-t as positive displacement; it is negative displacement but positive distance.

### 2.2 Uniformly accelerated motion equations (calculus treatment)

**Definition.** **Uniformly accelerated motion** is motion along a line with constant acceleration a.

**Key facts**

1. v = dx/dt and a = dv/dt = v dv/dx.
2. Integrating a = dv/dt with constant a from t = 0: v = u + at.
3. Integrating v = dx/dt: x = ut + ½at² (taking x = 0 at t = 0).
4. Eliminating t using a = v dv/dx: v² = u² + 2ax.
5. Distance in the nth second: s_n = u + a(2n − 1)/2.

**Rules**

- Equations: v = u + at; s = ut + ½at²; v² = u² + 2as. Valid only when a is constant.
- Free fall: a = g = 9.8 m/s² downward; take upward positive, so a = −g.

**Worked example**

A ball thrown up at 19.6 m/s. Max height: v² = u² − 2gh, 0 = 19.6² − 2(9.8)h, h = 384.16/19.6 = 19.6 m. Time to top = u/g = 19.6/9.8 = 2 s; total flight = 4 s.

**Common errors**

- Using these equations when acceleration varies.
- Sign errors: not fixing a positive direction first.

> **🧠 Mnemonic — three equations of motion, missing variable**
> **"v-u-a-t, s-u-a-t, v-u-a-s"**
> v = u + at — no s
> s = ut + ½at² — no v
> v² = u² + 2as — no t
> *Why it sticks:* the first equation lacks displacement, the second lacks final velocity, the third lacks time; pick the one missing the unknown you do not have.

---

## Unit 3 — Motion in a Plane

### 3.1 Vectors — addition, resolution, products

**Definition.** A **vector** has magnitude and direction and obeys the triangle (parallelogram) law of addition; a **scalar** has magnitude only.

**Key facts**

1. Addition is commutative and associative. Triangle law: place tail of B on head of A; the resultant is tail of A to head of B.
2. Resolution: A = Ax i + Ay j, with Ax = A cos θ and Ay = A sin θ (θ from x-axis).
3. Scalar (dot) product: A·B = AB cos θ; result is a scalar; i·i = 1, i·j = 0.
4. Vector (cross) product: A × B = AB sin θ n̂ (right-hand rule); result is a vector; A × B = −B × A; i × j = k.

**Rules**

- Resultant of A and B at angle θ: R = √(A² + B² + 2AB cos θ); tan α = B sin θ / (A + B cos θ), α measured from A.
- Work = F·d; torque = r × F.

**Worked example**

Forces 3 N and 4 N at 90°: R = √(9 + 16 + 0) = 5 N. Dot product of A = 2i + 3j and B = i − j: 2(1) + 3(−1) = −1.

**Common errors**

- Adding magnitudes of vectors directly.
- Writing A × B = B × A.

### 3.2 Projectile motion

**Definition.** A **projectile** is a body thrown into the air that moves under gravity alone; its path is a parabola.

**Key facts**

1. Horizontal velocity is constant (u cos θ); vertical motion has acceleration −g.
2. At the highest point vertical velocity is zero; speed is u cos θ.
3. Range is maximum at θ = 45° for a given speed on level ground.
4. Ranges are equal for angles θ and (90° − θ).

**Rules**

- Time of flight T = 2u sin θ / g
- Maximum height H = u² sin²θ / 2g
- Range R = u² sin 2θ / g
- Maximum range = u²/g; trajectory y = x tan θ − g x² / (2u² cos²θ).

**Worked example**

u = 20 m/s at 30°, g = 10: T = 2(20)(0.5)/10 = 2 s; H = 400(0.25)/20 = 5 m; R = 400(sin 60° = 0.866)/10 = 34.6 m.

**Common errors**

- Using the full u in the horizontal equation.
- Thinking velocity is zero at the top; only the vertical component is zero.

> **🧠 Mnemonic — projectile formulas share the "u … g" pattern**
> **"T-2, H-2g, R-sin2θ"**
> T — 2u sinθ / g (two in the numerator)
> H — u² sin²θ / 2g (two in the denominator)
> R — u² sin 2θ / g (sin of double angle)
> *Why it sticks:* where the "2" sits identifies each formula.

### 3.3 Uniform circular motion

**Definition.** **Uniform circular motion** is motion in a circle at constant speed; velocity changes direction, so there is acceleration towards the centre.

**Key facts**

1. Angular velocity ω = 2π/T = 2πf; v = rω.
2. Centripetal acceleration a = v²/r = ω²r, directed to the centre.
3. Centripetal force F = mv²/r = mω²r (provided by tension, gravity, friction etc.; not an extra force).
4. Period T and frequency f = 1/T.

**Worked example**

A 0.5 kg stone on a 1 m string at 4 m/s: a = 16/1 = 16 m/s²; tension F = 0.5 × 16 = 8 N.

**Common errors**

- Saying velocity is constant (only speed is).
- Drawing centripetal force as an additional force on a free-body diagram.

---

## Unit 4 — Laws of Motion

### 4.1 Newton's laws

**Definition.** **First law:** a body stays at rest or in uniform motion in a straight line unless acted on by an external force (law of inertia). **Second law:** the rate of change of momentum is proportional to the applied force, F = dp/dt. **Third law:** to every action there is an equal and opposite reaction, acting on different bodies.

**Key facts**

1. The first law defines inertia and inertial frames; mass is the measure of inertia.
2. For constant mass, F = ma (1 N = 1 kg m s⁻²).
3. Action and reaction act on **different** bodies, so they never cancel.
4. Equilibrium of concurrent forces: net force = 0.

**Rules**

- F = ma along each axis separately: Fx = max, Fy = may.
- Atwood machine (masses m1 > m2): a = (m1 − m2)g/(m1 + m2); T = 2m1m2 g/(m1 + m2).
- Lift accelerating up at a: apparent weight N = m(g + a); down: m(g − a).

**Worked example**

Masses 5 kg and 3 kg over a light pulley, g = 10: a = (2)(10)/8 = 2.5 m/s²; T = 2(5)(3)(10)/8 = 37.5 N.

**Common errors**

- Cancelling action and reaction in one free-body diagram.
- Writing F = ma with mass in grams and force in newtons.

> **🧠 Mnemonic — Newton's three laws**
> **"I-F-A"**
> I — Inertia (first law)
> F — F = ma (second law)
> A — Action-reaction (third law)
> *Why it sticks:* "IFA" runs in the order of the laws.

### 4.2 Momentum, impulse

**Definition.** **Linear momentum** p = mv. **Impulse** J = F Δt = change in momentum (Δp); for a variable force, J = ∫F dt.

**Key facts**

1. Unit of momentum kg m/s; impulse N s (same dimensions).
2. Law of conservation of momentum: if net external force is zero, total momentum is constant.
3. Examples: recoil of a gun, rocket propulsion.
4. Catching a ball by drawing hands back increases Δt, reducing the force.

**Rules**

- F = Δp/Δt; recoil velocity of gun v = −(m/M)u.

**Worked example**

A 0.15 kg ball hits a bat at 12 m/s and returns at 12 m/s opposite way, contact 0.01 s. Δp = 0.15(12 − (−12)) = 3.6 kg m/s; F = 3.6/0.01 = 360 N.

**Common errors**

- Forgetting that momentum is a vector; reversal of direction doubles Δp.

### 4.3 Friction (static, kinetic, rolling)

**Definition.** **Friction** is the contact force opposing relative motion or its tendency. **Static** friction acts when no sliding occurs, **kinetic** during sliding, **rolling** when a body rolls.

**Key facts**

1. Static friction is self-adjusting up to a maximum: fs ≤ μs N.
2. Kinetic friction: fk = μk N; μk < μs, independent of speed and area (approximately).
3. Rolling friction is much smaller than sliding friction.
4. Angle of friction λ: tan λ = μs. Angle of repose θ: tan θ = μs.

**Rules**

- On an incline, a block starts to slide when tan θ = μs.
- Acceleration down a rough incline: a = g(sin θ − μk cos θ).

**Worked example**

Block of 10 kg on a surface with μs = 0.5, g = 10: maximum static friction = 0.5 × 10 × 10 = 50 N. A push of 40 N does not move it; friction is 40 N, not 50 N.

**Common errors**

- Using fs = μs N always; it is only the limiting value.
- Believing friction depends on contact area in these laws.

> **🧠 Mnemonic — order of friction magnitudes**
> **"Static Strongest, Kinetic Kind, Rolling Rare"**
> S — static (largest limiting value)
> K — kinetic (slightly smaller)
> R — rolling (smallest)
> *Why it sticks:* alphabetical-feeling descent S > K > R.

### 4.4 Circular-motion dynamics (banking of roads)

**Definition.** **Banking** is raising the outer edge of a curved road so that a component of the normal reaction supplies the centripetal force.

**Key facts**

1. On a level road, friction supplies the centripetal force: v_max = √(μs r g).
2. On a banked road with no friction, the optimum speed is v = √(r g tan θ).
3. With friction on a banked road: v_max = √[r g (μs + tan θ)/(1 − μs tan θ)].
4. Vertical circle: at the lowest point T − mg = mv²/r; minimum speed at the bottom to complete the circle = √(5gr); at the top = √(gr).

**Worked example**

Curve radius 50 m, μs = 0.4, g = 10: v_max = √(0.4 × 50 × 10) = √200 ≈ 14.1 m/s. Banking angle for 20 m/s with no friction: tan θ = v²/rg = 400/500 = 0.8, θ ≈ 38.7°.

**Common errors**

- Including mass in v_max (it cancels).
- Ignoring that the centripetal force is the net inward force, not an added one.

---

## Unit 5 — Work, Energy and Power

### 5.1 Work-energy theorem

**Definition.** **Work** done by a force is W = F·d = Fd cos θ. The **work-energy theorem** states that the net work done on a body equals the change in its kinetic energy.

**Key facts**

1. Work is a scalar; unit joule (J = N m).
2. Work by a variable force: W = ∫F dx = area under the F-x graph.
3. Power P = W/t = F·v; unit watt; 1 hp = 746 W.
4. Work is zero when force is perpendicular to displacement (e.g. centripetal force).

**Rules**

- W_net = ½mv² − ½mu².

**Worked example**

A 2 kg block pushed by 10 N through 5 m on a smooth floor, starting from rest: W = 50 J = ½(2)v², v² = 50, v ≈ 7.07 m/s.

**Common errors**

- Using F without cos θ.
- Counting friction's work as positive.

### 5.2 Kinetic and potential energy

**Definition.** **Kinetic energy** K = ½mv² (energy of motion). **Potential energy** is stored energy due to position or configuration; gravitational U = mgh; spring U = ½kx².

**Key facts**

1. K = p²/2m.
2. Potential energy is defined only for conservative forces; force = −dU/dx.
3. Gravitational and spring forces are conservative; friction is not.
4. Work done by a conservative force over a closed path is zero.

**Worked example**

2 kg at 5 m above ground, g = 10: U = 2 × 10 × 5 = 100 J. Spring k = 200 N/m compressed 0.1 m: U = ½ × 200 × 0.01 = 1 J.

**Common errors**

- Forgetting the reference level for U.
- Confusing K with p (K ∝ v², p ∝ v).

### 5.3 Conservation

**Definition.** **Conservation of mechanical energy:** when only conservative forces do work, K + U remains constant.

**Key facts**

1. Total energy of an isolated system is conserved (energy is only transformed).
2. With friction, mechanical energy is lost to heat but total energy is conserved.
3. Vertical circle and free-fall are standard applications.

**Worked example**

A ball dropped from 20 m, g = 10: speed at ground v = √(2gh) = √400 = 20 m/s. At 10 m, K = U = half the total.

**Common errors**

- Applying conservation of mechanical energy where friction or an external agent acts.

### 5.4 Collisions (elastic/inelastic, 1-D & 2-D)

**Definition.** In an **elastic collision** both momentum and kinetic energy are conserved; in an **inelastic collision** only momentum is conserved; if the bodies stick, it is **perfectly inelastic**.

**Key facts**

1. Momentum is conserved in all collisions (no external force).
2. Coefficient of restitution e = (relative speed of separation)/(relative speed of approach); e = 1 elastic, 0 < e < 1 inelastic, e = 0 perfectly inelastic.
3. 1-D elastic: v1 = [(m1 − m2)u1 + 2m2u2]/(m1 + m2); v2 = [(m2 − m1)u2 + 2m1u1]/(m1 + m2).
4. Equal masses in 1-D elastic collision exchange velocities.
5. 2-D: conserve momentum along each axis separately; for equal masses with one at rest in an elastic collision, the paths after collision are at 90°.
6. Perfectly inelastic: v = (m1u1 + m2u2)/(m1 + m2).

**Worked example**

A 2 kg mass at 6 m/s hits a stationary 4 kg mass and sticks: v = (2 × 6)/(6) = 2 m/s. Kinetic energy before = ½(2)(36) = 36 J, after = ½(6)(4) = 12 J; 24 J lost.

**Common errors**

- Conserving kinetic energy in an inelastic collision.
- Ignoring signs of velocities before the collision.

> **🧠 Mnemonic — collision types**
> **"EMI — Elastic: Momentum and K.E.; Inelastic: Momentum only"**
> E — Elastic keeps kinetic energy
> M — Momentum is always kept
> I — Inelastic loses kinetic energy
> *Why it sticks:* "Momentum is in the middle" of the word EMI.

---

## Unit 6 — System of Particles & Rotational Motion

### 6.1 Centre of mass

**Definition.** The **centre of mass (CM)** is the point where the whole mass of a system may be taken to be concentrated for describing its translational motion.

**Key facts**

1. For particles: x_cm = Σ mi xi / Σ mi.
2. CM of a uniform rod is at its midpoint; uniform ring/disc/sphere at the geometric centre; triangle at the centroid.
3. CM may lie outside the body (ring).
4. Without external forces, CM velocity is constant; internal forces do not move the CM.
5. M a_cm = F_ext.

**Worked example**

Masses 1 kg at x = 0 and 3 kg at x = 4 m: x_cm = (0 + 12)/4 = 3 m.

**Common errors**

- Confusing CM with geometric centre for non-uniform bodies.

### 6.2 Torque and angular momentum

**Definition.** **Torque** τ = r × F, magnitude rF sin θ. **Angular momentum** L = r × p, magnitude r p sin θ.

**Key facts**

1. τ = dL/dt; unit N m; L unit kg m² s⁻¹.
2. A **couple** is two equal and opposite parallel forces; it produces rotation without translation.
3. Equilibrium of a rigid body: net force = 0 and net torque = 0.
4. For rotation about a fixed axis, L = Iω and τ = Iα.

**Worked example**

A 20 N force at a 0.3 m spanner arm at 90°: τ = 0.3 × 20 = 6 N m. A particle of 2 kg moving 3 m/s in a circle of radius 0.5 m: L = mvr = 2 × 3 × 0.5 = 3 kg m²/s.

**Common errors**

- Taking r as the length along the force instead of the perpendicular distance.

### 6.3 Moment of inertia

**Definition.** **Moment of inertia** I = Σ m r² is the rotational analogue of mass.

**Key facts**

1. Ring (axis through centre, perpendicular to plane): MR²; disc: ½MR²; solid sphere: (2/5)MR²; hollow sphere: (2/3)MR²; rod about centre: ML²/12; rod about end: ML²/3.
2. **Parallel axis theorem:** I = I_cm + Md². **Perpendicular axis theorem** (plane laminae): Iz = Ix + Iy.
3. Radius of gyration k: I = Mk².
4. Rotational kinetic energy = ½Iω².

**Worked example**

Disc M = 4 kg, R = 0.5 m about an axis through its rim, perpendicular to plane: I = ½MR² + MR² = (3/2)(4)(0.25) = 1.5 kg m².

**Common errors**

- Applying the parallel axis theorem when the first axis does not pass through the CM.
- Using the perpendicular axis theorem for solids.

> **🧠 Mnemonic — moments of inertia coefficients**
> **"Ring 1, Disc ½, Solid sphere 2/5, Hollow sphere 2/3"**
> R — ring MR²
> D — disc ½MR²
> S — solid sphere ⅖MR²
> H — hollow sphere ⅔MR²
> *Why it sticks:* the coefficient falls as mass moves toward the axis (1 > ⅔ > ½ > ⅖).

### 6.4 Rolling motion

**Definition.** **Rolling** without slipping is a combination of translation of the CM and rotation about it, with v_cm = Rω.

**Key facts**

1. Total kinetic energy = ½Mv² + ½Iω² = ½Mv²(1 + k²/R²).
2. The point of contact is instantaneously at rest.
3. Acceleration down an incline without slipping: a = g sin θ/(1 + k²/R²).
4. Order of speed at the bottom: solid sphere > disc > ring (smaller k²/R² wins).

**Worked example**

A solid sphere rolls down an incline of 30°: k²/R² = 2/5, so a = (10 × 0.5)/(1.4) ≈ 3.57 m/s².

**Common errors**

- Using a = g sin θ (that is for sliding without friction).

### 6.5 Conservation of angular momentum

**Definition.** If the net external torque on a system is zero, its total angular momentum remains constant.

**Key facts**

1. I1ω1 = I2ω2.
2. A skater spins faster on pulling arms in (I decreases, ω increases).
3. Kepler's second law is a consequence of this conservation.

**Worked example**

A skater with I = 4 kg m² at 2 rad/s pulls arms in to I = 1 kg m²: ω = 4 × 2 / 1 = 8 rad/s. Kinetic energy rises from 8 J to 32 J (work done by the skater).

**Common errors**

- Saying kinetic energy is conserved when angular momentum is.

---

## Unit 7 — Gravitation

### 7.1 Kepler's laws

**Definition.** **Law of orbits:** planets move in ellipses with the Sun at one focus. **Law of areas:** the line joining planet and Sun sweeps equal areas in equal times. **Law of periods:** T² ∝ a³ (a = semi-major axis).

**Key facts**

1. Law of areas follows from conservation of angular momentum; areal velocity dA/dt = L/2m.
2. A planet moves fastest at perihelion (closest) and slowest at aphelion.
3. For circular orbit, T² = (4π²/GM) r³.

**Worked example**

A planet has orbit radius 4 times that of the Earth: T² ∝ r³ gives T = 8 years (since 4^{3/2} = 8).

**Common errors**

- Saying the Sun is at the centre of the ellipse (it is at a focus).

> **🧠 Mnemonic — Kepler's three laws**
> **"Orbit, Area, Period" — "OAP"**
> O — Orbits are ellipses
> A — equal Areas in equal times
> P — Periods: T² ∝ a³
> *Why it sticks:* the numbers 1, 2, 3 match the order O, A, P.

### 7.2 Universal gravitation

**Definition.** Every particle attracts every other with a force F = G m1 m2 / r², along the line joining them.

**Key facts**

1. G = 6.67 × 10⁻¹¹ N m² kg⁻² (NCERT value); dimensions [M⁻¹ L³ T⁻²].
2. Gravitation is always attractive, central and conservative.
3. Gravitational potential energy of two masses: U = −G m1 m2 / r (zero at infinity).
4. Gravitational potential V = −GM/r.

**Worked example**

Two 1 kg masses 1 m apart: F = 6.67 × 10⁻¹¹ N, very small.

**Common errors**

- Confusing G (universal constant) with g (local acceleration).
- Using r as the radius rather than the separation.

### 7.3 g variation

**Definition.** The **acceleration due to gravity** g = GM/R² at the surface of the Earth; it varies with height, depth, latitude and rotation.

**Key facts**

1. Height h above surface: g_h = g R²/(R + h)² ≈ g(1 − 2h/R) for h << R.
2. Depth d below surface: g_d = g(1 − d/R); zero at the centre.
3. Latitude λ: g' = g − Rω² cos²λ; no effect at poles, maximum reduction at the equator.
4. g is greater at the poles than at the equator (Earth's shape and rotation).

**Worked example**

At a depth d = R/2, g_d = g(1 − ½) = g/2 = 4.9 m/s². At h = R, g_h = g/4 = 2.45 m/s².

**Common errors**

- Applying g(1 − 2h/R) for large heights.

> **🧠 Mnemonic — where g is largest and smallest**
> **"Poles Peak, Centre Zero"**
> Poles — g maximum
> Equator — g reduced by Rω²
> Centre — g = 0
> *Why it sticks:* peak at the poles, zero at the centre.

### 7.4 Orbital and escape velocity

**Definition.** **Orbital velocity** is the speed of a satellite in a circular orbit; **escape velocity** is the minimum speed needed to leave the gravitational field of a body and never return.

**Key facts**

1. v_o = √(GM/(R + h)) ≈ √(gR) near surface ≈ 7.9 km/s.
2. v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s for Earth.
3. v_e = √2 × v_o.
4. Escape speed is independent of the mass and direction of the projectile.

**Worked example**

g = 9.8, R = 6.4 × 10⁶ m: v_o = √(9.8 × 6.4 × 10⁶) = √(6.27 × 10⁷) ≈ 7.9 × 10³ m/s; v_e = 1.414 × 7.9 ≈ 11.2 km/s.

**Common errors**

- Making escape velocity depend on the mass of the body thrown.

### 7.5 Satellites

**Definition.** A **satellite** is a body orbiting a larger body under gravity. A **geostationary** satellite has T = 24 h, orbits in the equatorial plane in the Earth's rotation direction, and appears fixed.

**Key facts**

1. Time period T = 2π√(r³/GM); for near-Earth orbit about 84-85 minutes.
2. Geostationary height ≈ 36,000 km above the surface (orbital radius ≈ 42,000 km).
3. Kinetic energy K = GMm/2r; potential U = −GMm/r; total E = −GMm/2r (negative means bound).
4. Binding energy = +GMm/2r; weightlessness occurs because the satellite and its occupants are in free fall.

**Worked example**

Satellite of 100 kg at orbital radius r: E = −K, so if K = 2 × 10⁹ J then E = −2 × 10⁹ J and the energy to free it = 2 × 10⁹ J.

> ⚠️ Unverified — the geostationary height is quoted as approximate (about 36,000 km, i.e. orbital radius about 42,000 km); verify exact figure against the NCERT text if needed.

**Common errors**

- Thinking astronauts are weightless because gravity is absent; they are in free fall.

---

## Unit 8 — Mechanical Properties of Solids

### 8.1 Stress-strain

**Definition.** **Stress** is restoring force per unit area (N m⁻²). **Strain** is the fractional change in dimension (dimensionless).

**Key facts**

1. Types: longitudinal (tensile/compressive), shear, and volumetric (bulk) stress.
2. Longitudinal strain = ΔL/L; shearing strain = tan θ ≈ θ; volumetric strain = ΔV/V.
3. Stress-strain curve: proportional limit, elastic limit, yield point, plastic region, ultimate tensile strength, fracture point.
4. Elastomers (rubber) can be stretched to large strains but are not obeying Hooke's law.

**Worked example**

Wire of area 2 × 10⁻⁶ m² under 100 N: stress = 100 / (2 × 10⁻⁶) = 5 × 10⁷ N m⁻².

**Common errors**

- Confusing stress (force/area) with pressure; pressure is external and normal.

### 8.2 Hooke's law

**Definition.** Within the elastic limit, stress is proportional to strain; the constant is the modulus of elasticity.

**Key facts**

1. For a spring, F = −kx.
2. Energy stored per unit volume = ½ × stress × strain.
3. Total elastic energy in a stretched wire = ½ F ΔL.

**Worked example**

Spring k = 100 N/m stretched by 0.2 m: F = 20 N; energy = ½ × 100 × 0.04 = 2 J.

**Common errors**

- Applying Hooke's law beyond the elastic limit.

### 8.3 Young's/shear/bulk moduli

**Definition.** **Young's modulus** Y = longitudinal stress / longitudinal strain; **shear modulus** G (η) = shear stress / shear strain; **bulk modulus** B = −p / (ΔV/V).

**Key facts**

1. Y = (F/A)/(ΔL/L) = FL/(AΔL).
2. Compressibility = 1/B.
3. Units N m⁻² (Pa). Steel has a larger Y than copper or rubber.
4. Poisson's ratio is lateral strain / longitudinal strain.
5. Solids have Y, G and B; liquids and gases have only B.

**Worked example**

Steel wire L = 2 m, A = 1 × 10⁻⁶ m², Y = 2 × 10¹¹ N m⁻², F = 100 N: ΔL = FL/(AY) = (100 × 2)/(10⁻⁶ × 2 × 10¹¹) = 200/(2 × 10⁵) = 1 × 10⁻³ m = 1 mm.

**Common errors**

- Using diameter instead of area.
- Ignoring the minus sign in B (so B stays positive).

> **🧠 Mnemonic — three moduli and what they resist**
> **"Y-Length, S-Shape, B-Bulk"**
> Y — Young's: change in length
> S — Shear: change in shape
> B — Bulk: change in volume
> *Why it sticks:* the initial letter hints at the deformation.

---

## Unit 9 — Mechanical Properties of Fluids

### 9.1 Pressure, Pascal's law

**Definition.** **Pressure** P = F/A (normal force per unit area). **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the walls.

**Key facts**

1. Pressure at depth h: P = P0 + ρgh (gauge pressure ρgh).
2. Pressure at the same level in a fluid at rest is the same.
3. Atmospheric pressure ≈ 1.013 × 10⁵ Pa = 1 atm; 1 bar = 10⁵ Pa.
4. Hydraulic lift: F2 = F1 × (A2/A1).
5. Unit: pascal (N m⁻²).

**Worked example**

Pressure at 10 m depth in water: ρgh = 1000 × 10 × 10 = 1 × 10⁵ Pa (gauge). In a hydraulic lift with A1 = 10 cm², A2 = 1000 cm², F1 = 50 N: F2 = 50 × 100 = 5000 N.

**Common errors**

- Thinking pressure depends on the shape or size of the container.

### 9.2 Viscosity, Stokes' law

**Definition.** **Viscosity** is the internal friction of a fluid opposing relative motion between layers. **Stokes' law:** viscous drag on a sphere of radius r moving at speed v is F = 6πηrv.

**Key facts**

1. Newton's law of viscosity: F = ηA (dv/dx); unit of η: Pa s (poiseuille); CGS: poise.
2. Viscosity of liquids decreases and of gases increases with temperature.
3. Terminal velocity: v_t = 2r²(ρ − σ)g / 9η (ρ sphere, σ fluid).
4. Reynolds number: flow is laminar at low values and turbulent at high values.

> ⚠️ Unverified — exact Reynolds-number thresholds (commonly quoted near 1000 and 2000) vary by source; treat as indicative.

**Worked example**

Steel ball r = 1 mm, ρ = 8000, σ = 1000 kg m⁻³ falling in a liquid with η = 2 Pa s, g = 10: v_t = 2(10⁻⁶)(7000)(10) / (9 × 2) = 0.14/18 ≈ 7.8 × 10⁻³ m/s.

**Common errors**

- Saying viscosity of liquids increases with temperature.

### 9.3 Streamline flow, Bernoulli's theorem

**Definition.** **Streamline flow** is steady flow in which every particle follows the path of earlier particles. **Bernoulli's theorem:** for an ideal fluid (incompressible, non-viscous) in steady flow, P + ½ρv² + ρgh = constant.

**Key facts**

1. Equation of continuity: A1 v1 = A2 v2 (conservation of mass).
2. Applications: Venturi meter, atomiser, aerofoil lift, speed of efflux v = √(2gh) (Torricelli).
3. Faster flow means lower pressure (at the same height).

**Worked example**

Pipe narrows from 10 cm² to 5 cm², speed in wide part 2 m/s: v2 = 10 × 2 / 5 = 4 m/s. Pressure drop = ½ × 1000 × (16 − 4) = 6000 Pa.

**Common errors**

- Applying Bernoulli to viscous or turbulent flow.

> **🧠 Mnemonic — Bernoulli's three energy terms**
> **"P-K-P"**
> P — Pressure energy per volume (P)
> K — Kinetic energy per volume (½ρv²)
> P — Potential energy per volume (ρgh)
> *Why it sticks:* three terms sum to a constant.

### 9.4 Surface tension, capillarity

**Definition.** **Surface tension** S = F/l, the force per unit length on a line in the surface (or surface energy per unit area). **Capillarity** is the rise or fall of liquid in a narrow tube.

**Key facts**

1. Unit N m⁻¹ (or J m⁻²); decreases with temperature and with detergents.
2. Excess pressure inside a drop = 2S/R; inside a soap bubble (two surfaces) = 4S/R.
3. Angle of contact is acute for wetting liquids (water on glass) and obtuse for non-wetting (mercury).
4. Capillary rise: h = 2S cos θ/(r ρ g).

**Worked example**

Water S = 0.073 N/m, r = 0.5 mm, θ = 0, ρ = 1000, g = 10: h = 2 × 0.073 / (0.5 × 10⁻³ × 1000 × 10) = 0.146/5 = 0.029 m ≈ 2.9 cm.

**Common errors**

- Using 2S/R for a soap bubble (it has two surfaces).

---

## Unit 10 — Thermal Properties of Matter

### 10.1 Thermal expansion

**Definition.** **Thermal expansion** is the increase in dimensions of a body on heating.

**Key facts**

1. Linear: ΔL = α L ΔT; area: ΔA = β A ΔT with β = 2α; volume: ΔV = γ V ΔT with γ = 3α.
2. Water contracts from 0 to 4 °C (maximum density at 4 °C).
3. Gases: γ_V = 1/273 per °C at constant pressure.
4. Thermal stress = Y α ΔT when expansion is prevented.

**Worked example**

Steel rod 2 m, α = 1.2 × 10⁻⁵ K⁻¹, heated by 50 K: ΔL = 1.2 × 10⁻⁵ × 2 × 50 = 1.2 × 10⁻³ m = 1.2 mm.

**Common errors**

- Using γ = 2α; correct is 3α.

### 10.2 Specific and latent heat

**Definition.** **Specific heat** c = Q/(mΔT). **Latent heat** L = Q/m is heat absorbed or released per unit mass during a change of state at constant temperature.

**Key facts**

1. Water: c = 4186 J kg⁻¹ K⁻¹ (1 cal/g °C); latent heat of fusion of ice = 3.33 × 10⁵ J/kg (80 cal/g); latent heat of vaporisation of water = 22.6 × 10⁵ J/kg (540 cal/g, NCERT lists 2256 kJ/kg).
2. Calorimetry principle: heat lost = heat gained.
3. Heat capacity = mc; water equivalent = mc/c_water.

**Worked example**

How much heat to turn 100 g ice at 0 °C to water at 20 °C? Q = mL + mcΔT = 0.1 × 3.33 × 10⁵ + 0.1 × 4186 × 20 = 33300 + 8372 = 41,672 J.

**Common errors**

- Forgetting latent heat when a phase change occurs; temperature does not rise during the change.

### 10.3 Heat transfer modes

**Definition.** Heat is transferred by **conduction** (through matter without bulk motion), **convection** (bulk motion of fluid), and **radiation** (electromagnetic waves, no medium needed).

**Key facts**

1. Conduction: Q/t = K A (T1 − T2)/L, K = thermal conductivity.
2. Thermal resistance R = L/(KA); series resistances add.
3. Stefan-Boltzmann law: energy radiated per second = σ A e T⁴, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
4. Wien's displacement law: λ_m T = constant (b ≈ 2.9 × 10⁻³ m K).
5. A good absorber is a good emitter; black body e = 1.

**Worked example**

Rod K = 200 W/m K, A = 10⁻⁴ m², L = 0.5 m, ΔT = 100 K: Q/t = 200 × 10⁻⁴ × 100 / 0.5 = 4 W.

**Common errors**

- Using Celsius temperatures in the T⁴ law.

> **🧠 Mnemonic — three modes of heat transfer**
> **"CCR" — Conduction, Convection, Radiation**
> C — Conduction: contact, solids
> C — Convection: currents in fluids
> R — Radiation: waves, no medium
> *Why it sticks:* the order goes from solid to fluid to empty space.

### 10.4 Newton's law of cooling

**Definition.** The rate of loss of heat of a body is proportional to the temperature difference between the body and its surroundings (for small differences).

**Key facts**

1. dT/dt = −k (T − T0).
2. Solution: T = T0 + (T_i − T0) e^{−kt}.
3. Approximate form for small drops: (T1 − T2)/t = k[(T1 + T2)/2 − T0].

**Worked example**

A liquid cools from 80 °C to 70 °C in 5 min in a room at 30 °C. Then k = (10/5) / (75 − 30) = 2/45 per min. Time to cool 70 °C to 60 °C (mean 65): t = 10 / (k × 35) = 10 × 45 / (2 × 35) ≈ 6.4 min, longer than 5 min as expected.

**Common errors**

- Using the law for large differences (radiation then follows T⁴).

---

## Unit 11 — Thermodynamics

### 11.1 Zeroth/first/second laws

**Definition.** **Zeroth law:** if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium (defines temperature). **First law:** ΔQ = ΔU + ΔW (conservation of energy). **Second law:** Kelvin-Planck: no engine can convert heat from a single reservoir wholly into work in a cycle; Clausius: heat cannot flow by itself from cold to hot body.

**Key facts**

1. Sign convention (NCERT): heat given to the system positive; work done **by** the system positive.
2. U is a state function; Q and W are path dependent.
3. For an ideal gas, internal energy depends only on temperature.
4. Cp − Cv = R (Mayer's relation); γ = Cp/Cv.
5. Work done by gas W = ∫P dV = area under the P-V curve.

**Rules**

- Isochoric: W = 0, Q = ΔU = nCvΔT. Isobaric: W = PΔV.

**Worked example**

A gas absorbs 500 J while doing 200 J of work: ΔU = Q − W = 500 − 200 = 300 J.

**Common errors**

- Mixing up the sign convention for W (some books use work done on the gas).

> **🧠 Mnemonic — numbering of thermodynamic laws**
> **"Zero = Zero-equilibrium (temperature), One = Energy, Two = Entropy/direction"**
> 0 — temperature (thermal equilibrium)
> 1 — energy conservation
> 2 — direction of heat flow, efficiency limit
> *Why it sticks:* number matches the idea: temperature, energy, direction.

### 11.2 Isothermal and adiabatic processes

**Definition.** An **isothermal** process occurs at constant temperature (PV = constant); an **adiabatic** process has no heat exchange (PV^γ = constant).

**Key facts**

1. Isothermal work: W = nRT ln(V2/V1); ΔU = 0, so Q = W.
2. Adiabatic work: W = nR(T1 − T2)/(γ − 1); Q = 0 so ΔU = −W.
3. Adiabatic curve is steeper than the isothermal on a P-V diagram.
4. Relations: TV^(γ−1) = constant; T^γ P^(1−γ) = constant.
5. Isothermal needs slow change and good conduction; adiabatic needs fast change or insulation.

**Worked example**

1 mole of ideal gas at 300 K expands isothermally to twice the volume: W = 8.31 × 300 × ln 2 = 8.31 × 300 × 0.693 ≈ 1728 J, absorbed as heat.

**Common errors**

- Using PV = constant for an adiabatic process.

### 11.3 Reversibility

**Definition.** A **reversible** process can be retraced exactly by reversing the controlling conditions, leaving no change in the surroundings. An **irreversible** process cannot.

**Key facts**

1. Reversible processes are quasi-static, with no dissipative effects such as friction.
2. All natural processes (free expansion, diffusion, heat conduction through a finite temperature difference) are irreversible.
3. The Carnot cycle (two isothermal and two adiabatic steps) is reversible.

**Worked example**

Slow isothermal compression of a gas in a frictionless cylinder with a heat bath is nearly reversible; a gas rushing into a vacuum is irreversible.

**Common errors**

- Calling any slowly done process reversible even when friction is present.

### 11.4 Heat engines and refrigerators (qualitative)

**Definition.** A **heat engine** takes heat Q1 from a hot reservoir, does work W, rejects Q2 to a cold reservoir. A **refrigerator** removes heat from a cold body using work.

**Key facts**

1. Efficiency η = W/Q1 = 1 − Q2/Q1.
2. Carnot engine: η = 1 − T2/T1 (temperatures in kelvin); the maximum possible between two temperatures.
3. Coefficient of performance of a refrigerator: α = Q2/W = T2/(T1 − T2) for ideal.
4. No engine has 100% efficiency (second law).

**Worked example**

Source 500 K, sink 300 K: η = 1 − 300/500 = 0.4 (40%). If Q1 = 1000 J, work = 400 J, rejected heat = 600 J.

**Common errors**

- Using Celsius in the Carnot formula.

---

## Unit 12 — Kinetic Theory

### 12.1 Ideal gas equation

**Definition.** An **ideal gas** obeys PV = nRT at all pressures and temperatures; molecules are point-like and interact only through elastic collisions.

**Key facts**

1. R = 8.31 J mol⁻¹ K⁻¹; k_B = 1.38 × 10⁻²³ J K⁻¹; PV = N k_B T.
2. Boyle's law: PV constant at constant T; Charles's law: V/T constant at constant P; Gay-Lussac: P/T constant at constant V.
3. Real gases behave ideally at low pressure and high temperature.
4. Kinetic theory pressure: P = (1/3) ρ v_rms² = (1/3)(mN/V) v_rms².

**Worked example**

Volume of 1 mole at 273 K and 1.013 × 10⁵ Pa: V = 8.31 × 273 / (1.013 × 10⁵) = 2268.6 / 1.013 × 10⁵ ≈ 0.0224 m³ = 22.4 L.

**Common errors**

- Using Celsius temperature in PV = nRT.

> **🧠 Mnemonic — gas laws and what is held constant**
> **"BTC-P" — Boyle: T constant; Charles: P constant; Gay-Lussac: V constant**
> B — Boyle holds Temperature constant
> C — Charles holds Pressure constant
> G — Gay-Lussac holds Volume constant
> *Why it sticks:* the one-line key to which variable is fixed in each law.

### 12.2 Kinetic interpretation of temperature

**Definition.** The absolute temperature of a gas is a measure of the average translational kinetic energy of its molecules.

**Key facts**

1. Average K.E. per molecule = (3/2) k_B T.
2. v_rms = √(3k_BT/m) = √(3RT/M).
3. Ratio v_mp : v_av : v_rms = √2 : √(8/π) : √3 (≈ 1 : 1.13 : 1.22).
4. v_rms ∝ √T and inversely ∝ √M.
5. At the same temperature, all ideal gas molecules have the same mean translational K.E.

**Worked example**

Mean K.E. at 300 K: 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J. Ratio v_rms(H2)/v_rms(O2) at same T = √(32/2) = 4.

**Common errors**

- Saying all molecules have the same speed at a given temperature.

### 12.3 Degrees of freedom

**Definition.** **Degrees of freedom** are the independent ways in which a molecule can possess energy (translational, rotational, vibrational).

**Key facts**

1. Law of equipartition: each quadratic degree of freedom contributes ½ k_B T per molecule (½ RT per mole).
2. Monatomic: f = 3 (Cv = 3R/2, γ = 5/3). Diatomic (rigid): f = 5 (Cv = 5R/2, γ = 7/5). With vibration, f = 7.
3. Cv = (f/2)R; Cp = (f/2 + 1)R; γ = 1 + 2/f.
4. Vibration contributes 2 (kinetic and potential) quadratic terms.

**Worked example**

For a diatomic gas at room temperature, f = 5: Cv = 2.5 × 8.31 = 20.8 J mol⁻¹ K⁻¹; Cp = 3.5 × 8.31 = 29.1; γ = 29.1/20.8 = 1.4.

**Common errors**

- Counting vibrational degrees of freedom at room temperature (they are frozen).

> **🧠 Mnemonic — degrees of freedom by molecule type**
> **"3, 5, 7 — Mono, Di, Di-with-vibration"**
> 3 — monatomic (translation only)
> 5 — diatomic (3 translation + 2 rotation)
> 7 — diatomic with vibration (adds 2)
> *Why it sticks:* odd numbers 3-5-7 climb by 2 each time.

### 12.4 Mean free path

**Definition.** The **mean free path** λ is the average distance a molecule travels between two successive collisions.

**Key facts**

1. λ = 1/(√2 π n d²), n = number density, d = molecular diameter.
2. λ ∝ 1/n, so it increases as pressure falls; at constant pressure λ increases with T.
3. At STP, the mean free path of air is of order 10⁻⁷ m.

**Worked example**

If n is halved (pressure halved at constant T), λ doubles.

**Common errors**

- Forgetting the √2 factor, which accounts for relative motion of molecules.

### 12.5 Avogadro's number

**Definition.** **Avogadro's number** N_A is the number of molecules in one mole of a substance.

**Key facts**

1. N_A = 6.022 × 10²³ mol⁻¹ (NCERT uses 6.02 × 10²³).
2. Equal volumes of all gases at the same T and P contain equal numbers of molecules (Avogadro's law).
3. R = N_A k_B.
4. One mole of an ideal gas at STP occupies 22.4 L.

**Worked example**

Number of molecules in 4 g of helium (M = 4 g/mol): 1 mole × 6.02 × 10²³ = 6.02 × 10²³. In 18 g of water: also 6.02 × 10²³ molecules.

**Common errors**

- Confusing number of molecules with number of atoms (e.g. 1 mol O2 has 2 N_A atoms).

---

## Unit 13 — Oscillations

### 13.1 SHM — equations, energy

**Definition.** **Simple harmonic motion (SHM)** is periodic motion in which the restoring force (or acceleration) is proportional to displacement and directed to the mean position: a = −ω²x.

**Key facts**

1. x = A sin(ωt + φ) (or A cos); v = ω√(A² − x²); a = −ω²x.
2. T = 2π/ω; f = 1/T; ω = 2πf.
3. Maximum velocity Aω at mean position; maximum acceleration Aω² at extremes.
4. Energy: K = ½ k (A² − x²); U = ½ k x²; total E = ½ k A² (constant). Energies oscillate at twice the frequency of x.
5. Spring-mass: T = 2π√(m/k).
6. Springs in series: 1/k = 1/k1 + 1/k2; in parallel: k = k1 + k2.

**Worked example**

m = 0.5 kg, k = 50 N/m: T = 2π√(0.5/50) = 2π × 0.1 = 0.628 s. If A = 0.1 m, v_max = Aω = 0.1 × 10 = 1 m/s, E = ½ × 50 × 0.01 = 0.25 J.

**Common errors**

- Calling all periodic motion SHM (needs a force proportional to displacement).
- Saying phase is zero at the extreme for a sine form without checking.

> **🧠 Mnemonic — where each quantity is max/zero in SHM**
> **"Mean: V max, A zero; Extreme: V zero, A max"**
> Mean position — velocity maximum, acceleration zero, K.E. maximum
> Extreme position — velocity zero, acceleration maximum, P.E. maximum
> *Why it sticks:* velocity and acceleration are always one-quarter cycle apart.

### 13.2 Simple pendulum

**Definition.** A **simple pendulum** is a point mass on a light inextensible string; for small angles its motion is SHM.

**Key facts**

1. T = 2π√(l/g), independent of mass and amplitude (small angles, under about 10-15°).
2. Seconds pendulum: T = 2 s, length about 1 m (0.994 m).
3. Time period increases with length and falls with increase in g.
4. In an accelerating lift, g is replaced by g_eff = g ± a; in free fall, the pendulum does not oscillate.

**Worked example**

l = 0.99 m, g = 9.8: T = 2π√(0.99/9.8) = 2π × 0.318 ≈ 2.0 s.

**Common errors**

- Putting the mass in the formula.
- Applying it at large amplitudes.

### 13.3 Free, forced, damped oscillations

**Definition.** **Free** oscillations occur at the natural frequency with no external force; **damped** oscillations lose amplitude due to dissipative forces; **forced** oscillations are driven by an external periodic force.

**Key facts**

1. Damped amplitude decays: A(t) = A0 e^{−bt/2m}; the damping force is −bv.
2. Damped angular frequency ω' = √(k/m − b²/4m²).
3. Forced oscillations occur at the frequency of the driving force, not the natural one.
4. Amplitude of forced oscillation depends on the driving frequency and damping.

**Worked example**

If amplitude falls to half in 10 s with e^{−bt/2m} form, then bt/2m = ln 2 at t = 10 s, so b/2m = 0.0693 s⁻¹.

**Common errors**

- Thinking damping changes only the amplitude; the damped frequency is also slightly lower than the natural frequency.

### 13.4 Resonance

**Definition.** **Resonance** is the large-amplitude response of a system when the driving frequency equals its natural frequency.

**Key facts**

1. Amplitude is maximum at resonance and limited by damping.
2. Examples: swing pushed in time, radio tuning, soldiers breaking step on a bridge, Tacoma Narrows bridge.
3. Less damping gives a sharper resonance peak.

**Worked example**

A system with natural frequency 5 Hz driven at 5 Hz shows peak amplitude; at 4 Hz or 6 Hz the amplitude is lower.

**Common errors**

- Thinking amplitude becomes infinite (damping always limits it).

---

## Unit 14 — Waves

### 14.1 Transverse/longitudinal waves

**Definition.** In a **transverse wave** particles vibrate perpendicular to the direction of propagation (crests and troughs); in a **longitudinal wave** they vibrate parallel to it (compressions and rarefactions).

**Key facts**

1. Wave equation: y = A sin(kx − ωt + φ); k = 2π/λ; v = fλ = ω/k.
2. Transverse waves need rigidity (solids, string surfaces); longitudinal waves travel in solids, liquids and gases (sound in air).
3. Speed on a stretched string v = √(T/μ), T tension, μ mass per unit length.
4. Speed of sound in a medium v = √(B/ρ) (liquids), √(Y/ρ) (solids); in a gas, Laplace: v = √(γP/ρ) (adiabatic).
5. Sound in air: about 332-343 m/s (depending on temperature; v ∝ √T).

**Worked example**

String: T = 100 N, μ = 0.01 kg/m: v = √(100/0.01) = 100 m/s. With f = 50 Hz, λ = v/f = 2 m.

**Common errors**

- Using Newton's isothermal formula for gases (it gives a wrong value; Laplace's adiabatic correction is needed).

### 14.2 Superposition

**Definition.** **Principle of superposition:** the resultant displacement at a point is the algebraic sum of displacements due to the individual waves.

**Key facts**

1. Constructive interference: path difference = nλ (phase difference 2nπ); resultant amplitude A1 + A2.
2. Destructive interference: path difference = (n + ½)λ (phase difference (2n + 1)π); amplitude |A1 − A2|.
3. Intensity I ∝ A².
4. Reflection: from a rigid boundary a phase change of π occurs; from a free end there is none.

**Worked example**

Two equal waves of amplitude 2 cm in phase: resultant amplitude 4 cm and intensity 4 times single wave's.

**Common errors**

- Adding intensities instead of amplitudes for coherent waves.

### 14.3 Standing waves in strings and pipes

**Definition.** A **standing wave** is formed by superposition of two identical waves travelling in opposite directions; it has fixed **nodes** (zero amplitude) and **antinodes** (maximum amplitude).

**Key facts**

1. Distance between consecutive nodes = λ/2.
2. String fixed at both ends: f_n = n v/2L (n = 1, 2, 3 …); all harmonics present.
3. Pipe closed at one end: f = (2n − 1) v/4L; only odd harmonics.
4. Pipe open at both ends: f = n v/2L; all harmonics.
5. Fundamental is the first harmonic; overtones are higher modes.
6. In a closed pipe: closed end is a node and open end an antinode; open pipe has antinodes at both ends.

**Worked example**

Closed pipe L = 0.5 m, v = 340 m/s: f1 = 340/(4 × 0.5) = 170 Hz; next f = 3 × 170 = 510 Hz. Open pipe same length: f1 = 340/(2 × 0.5) = 340 Hz.

**Common errors**

- Saying a closed pipe produces all harmonics.
- Confusing the position of node and antinode at open and closed ends.

> **🧠 Mnemonic — harmonics in pipes**
> **"Open = Overall, Closed = Odd only"**
> O — Open pipe: all harmonics (1, 2, 3 …)
> C — Closed pipe: odd harmonics only (1, 3, 5 …)
> *Why it sticks:* the letters O/O and C/O make the pairing direct.

### 14.4 Beats

**Definition.** **Beats** are the periodic variations in loudness heard when two sounds of slightly different frequencies superpose.

**Key facts**

1. Beat frequency = |f1 − f2|.
2. Resultant amplitude varies as 2A cos(π Δf t); the intensity maxima occur Δf times per second.
3. Beats are heard clearly if the difference is under about 10 Hz.
4. Used to tune instruments.

**Worked example**

Tuning forks of 256 Hz and 260 Hz give 260 − 256 = 4 beats per second. Loading a fork with wax lowers its frequency.

**Common errors**

- Adding frequencies instead of subtracting.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | seven SI base quantities | "Little Mice Tickle Cats, Teasing A Lion" | L — Length (metre); M — Mass (kilogram); T — Time (second); C — Current (ampere); T — Temperature (kelvin); A — Amount of substance (mole); L — Luminous intensity (candela) |
| 2 | counting significant zeros | "Leading lost, Sandwiched safe, Trailing-after-point true" | Leading — leading zeros are not significant; Sandwiched — zeros between non-zero digits are significant; Trailing-after-point — trailing zeros after a decimal point are significant |
| 3 | dimensions of force, work, power, pressure | "F-ma, W-Fd, P-W/t, p-F/A" | F — [M L T⁻²] from mass × acceleration; W — [M L² T⁻²] from force × distance; P — [M L² T⁻³] from work ÷ time; p — [M L⁻¹ T⁻²] from force ÷ area |
| 4 | three equations of motion, missing variable | "v-u-a-t, s-u-a-t, v-u-a-s" | v = u + at — no s; s = ut + ½at² — no v; v² = u² + 2as — no t |
| 5 | projectile formulas share the "u … g" pattern | "T-2, H-2g, R-sin2θ" | T — 2u sinθ / g (two in the numerator); H — u² sin²θ / 2g (two in the denominator); R — u² sin 2θ / g (sin of double angle) |
| 6 | Newton's three laws | "I-F-A" | I — Inertia (first law); F — F = ma (second law); A — Action-reaction (third law) |
| 7 | order of friction magnitudes | "Static Strongest, Kinetic Kind, Rolling Rare" | S — static (largest limiting value); K — kinetic (slightly smaller); R — rolling (smallest) |
| 8 | collision types | "EMI — Elastic: Momentum and K.E.; Inelastic: Momentum only" | E — Elastic keeps kinetic energy; M — Momentum is always kept; I — Inelastic loses kinetic energy |
| 9 | moments of inertia coefficients | "Ring 1, Disc ½, Solid sphere 2/5, Hollow sphere 2/3" | R — ring MR²; D — disc ½MR²; S — solid sphere ⅖MR²; H — hollow sphere ⅔MR² |
| 10 | Kepler's three laws | "Orbit, Area, Period" — "OAP" | O — Orbits are ellipses; A — equal Areas in equal times; P — Periods: T² ∝ a³ |
| 11 | where g is largest and smallest | "Poles Peak, Centre Zero" | Poles — g maximum; Equator — g reduced by Rω²; Centre — g = 0 |
| 12 | three moduli and what they resist | "Y-Length, S-Shape, B-Bulk" | Y — Young's: change in length; S — Shear: change in shape; B — Bulk: change in volume |
| 13 | Bernoulli's three energy terms | "P-K-P" | P — Pressure energy per volume (P); K — Kinetic energy per volume (½ρv²); P — Potential energy per volume (ρgh) |
| 14 | three modes of heat transfer | "CCR" — Conduction, Convection, Radiation | C — Conduction: contact, solids; C — Convection: currents in fluids; R — Radiation: waves, no medium |
| 15 | numbering of thermodynamic laws | "Zero = Zero-equilibrium (temperature), One = Energy, Two = Entropy/direction" | 0 — temperature (thermal equilibrium); 1 — energy conservation; 2 — direction of heat flow, efficiency limit |
| 16 | gas laws and what is held constant | "BTC-P" — Boyle: T constant; Charles: P constant; Gay-Lussac: V constant | B — Boyle holds Temperature constant; C — Charles holds Pressure constant; G — Gay-Lussac holds Volume constant |
| 17 | degrees of freedom by molecule type | "3, 5, 7 — Mono, Di, Di-with-vibration" | 3 — monatomic (translation only); 5 — diatomic (3 translation + 2 rotation); 7 — diatomic with vibration (adds 2) |
| 18 | where each quantity is max/zero in SHM | "Mean: V max, A zero; Extreme: V zero, A max" | Mean position — velocity maximum, acceleration zero, K.E. maximum; Extreme position — velocity zero, acceleration maximum, P.E. maximum |
| 19 | harmonics in pipes | "Open = Overall, Closed = Odd only" | O — Open pipe: all harmonics (1, 2, 3 …); C — Closed pipe: odd harmonics only (1, 3, 5 …) |

---

## Sources

- NCERT, Physics Part I and Part II, Class XI (chapters 1-14).
- CBSE Curriculum / syllabus for Physics (042), Class XI, session 2026-27.
- Parent syllabus file: `../TR_Class-11_Science-PCB.md` §3.2.
- TBSE Class XI syllabus (2024-25 document; no 2026-27 edition retrieved) follows the NCERT/SCERT texts; content here is the NCERT-based course, which is a superset of the TBSE-prescribed sub-topics (TBSE exclusions are listed in the scope note at the top).
