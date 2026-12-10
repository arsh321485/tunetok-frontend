---
notes_for: school|ML|Class-11|Science-PCM (also serves Science-PCB)
board: MBOSE (Meghalaya Board of School Education) — NCERT/CBSE-pattern syllabus
level: Class 11 (Higher Secondary, Science), Meghalaya
subject: Physics
textbook: Physics Part I and Part II, Class XI, NCERT (Meghalaya Edition), Laxmi Publications, Guwahati; Laboratory Manual of Physics Class XI, NCERT
session: 2026-27
units_covered: 10
mnemonic_count: 22
last_written: 2026-10-12
---

# Meghalaya Class 11 (Science) — Physics — Complete Study Notes

*Based on the syllabus in `../ML_Class-11_Science-PCM.md` §3.1 (verified identical in content to `../ML_Class-11_Science-PCB.md` §3.2) · Textbook: **Physics Part I and II, NCERT (Meghalaya Edition)***

## How to use these notes

Units I–X of the Meghalaya (CBSE-pattern, Subject Code 042) syllabus are the `##` sections; every semicolon-separated sub-topic in the syllabus table is its own `###` heading. One file serves **both Science-PCM and Science-PCB** — both streams study all ten units, including Unit VI Gravitation. Marks: Theory 70 (Units I–III: 23; IV–VI: 17; VII–IX: 20; X: 10) + Practical 30. Formulas are plain text; numericals show arithmetic; g = 9.8 m/s² unless stated (10 where noted). Mnemonics carry a brain symbol and are collected in the master list at the end.

---

## Unit 1 — Physical World and Measurement

### 1.1 Need for measurement

**Definition.** **Measurement** is the comparison of an unknown physical quantity with a standard of the same kind, called a **unit**; the result is a number times the unit.

**Key facts**
1. Physics is a quantitative science; laws are tested by measured values.
2. A complete measurement = numerical magnitude + unit (e.g. 5 m, not 5).
3. Standards must be well defined, reproducible, invariable and internationally acceptable.

**Rules.** Only quantities of the same kind (same dimensions) can be added, subtracted or equated.

**Worked example.** A table is 2.5 m long. Magnitude = 2.5, unit = metre, i.e. the table is 2.5 times the standard metre.

**Common errors.** Writing a magnitude without a unit; comparing 5 m with 5 s.

### 1.2 Units of measurement

**Definition.** A **unit** is an internationally accepted reference standard in terms of which a physical quantity is expressed.

**Key facts**
1. Physical quantities are of two types: **fundamental** (base) and **derived**.
2. Fundamental units are chosen independently; derived units are obtained by combining them.
3. Size of the unit and numerical value are inversely related: n₁u₁ = n₂u₂.

**Rules.** n₁u₁ = n₂u₂ (n = numerical value, u = unit). A larger unit gives a smaller number.

**Worked example.** Convert 72 km/h to m/s: 72 × 1000 m / 3600 s = 20 m/s.

**Common errors.** Multiplying instead of dividing when changing to a bigger unit.

### 1.3 Systems of units

**Definition.** A **system of units** is a complete set of fundamental and derived units.

**Key facts**
1. **CGS** — centimetre, gram, second.
2. **FPS** — foot, pound, second.
3. **MKS** — metre, kilogram, second.
4. **SI** (Système International, 1971 General Conference on Weights and Measures) — the modern internationally adopted system, an extension of MKS.

**Worked example.** 1 dyne = 1 g cm s⁻² = 10⁻³ kg × 10⁻² m s⁻² = 10⁻⁵ N.

**Common errors.** Taking 1 N = 10³ dyne (correct: 10⁵ dyne).

> **🧠 Mnemonic — the three older systems**
> **CGS-FPS-MKS**
> C — centimetre, gram, second
> F — foot, pound, second
> M — metre, kilogram, second
> *Why it sticks:* the letters are simply the initials of the length-mass-time units in order.

### 1.4 SI units, fundamental and derived units

**Definition.** **SI** has **seven base units**; all other units are **derived units** formed by products or quotients of base units. Two supplementary angle units are the radian (plane angle) and steradian (solid angle).

**Key facts**
1. Base quantities and units: length — metre (m); mass — kilogram (kg); time — second (s); electric current — ampere (A); thermodynamic temperature — kelvin (K); amount of substance — mole (mol); luminous intensity — candela (cd).
2. Examples of derived units: newton (kg m s⁻²), joule (kg m² s⁻²), watt (J s⁻¹), pascal (N m⁻²), hertz (s⁻¹).
3. Since 2019 SI base units are defined through fixed values of constants (e.g. speed of light c = 299 792 458 m/s defines the metre).
4. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².

**Rules.** Unit symbols are written in lower case, except those named after persons (N, J, W, Pa) which start with a capital; no plural 's'.

**Worked example.** Express 1 J in terms of base units: J = N m = (kg m s⁻²)(m) = kg m² s⁻².

**Common errors.** Calling kilogram a "derived" unit because of the prefix; writing "5 kgs".

> **🧠 Mnemonic — seven SI base quantities**
> **"Large Masses Take Courage To Make Light"**
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> C — electric Current (ampere)
> T — Temperature (kelvin)
> M — amount of substance, Mole
> L — Luminous intensity (candela)
> *Why it sticks:* the sentence follows the order in which the NCERT table lists the seven.

### 1.5 Significant figures

**Definition.** **Significant figures** are all the reliably known digits in a measurement plus the first uncertain digit.

**Key facts**
1. All non-zero digits are significant (2.34 has 3).
2. Zeros between non-zero digits are significant (1007 has 4).
3. Leading zeros are not significant (0.0025 has 2).
4. Trailing zeros after a decimal point are significant (2.500 has 4).
5. Trailing zeros in a number without a decimal point are ambiguous; use scientific notation (2.50 × 10³ has 3).
6. Change of units does not change the number of significant figures.

**Rules.**
- Multiplication/division: answer has as many significant figures as the factor with the **fewest**.
- Addition/subtraction: answer has as many **decimal places** as the term with the fewest decimal places.
- Rounding: drop digit < 5 (leave previous); > 5 raise; exactly 5 — round to make previous digit even.

**Worked example.** 4.327 × 1.2 = 5.1924, rounded to 2 s.f. = 5.2. And 12.11 + 0.3 = 12.41 → 12.4 (one decimal place).

**Common errors.** Counting leading zeros; keeping all calculator digits.

> **🧠 Mnemonic — which zeros count**
> **"Trapped zeros count, leading zeros flee"**
> Trapped (between non-zeros) — significant
> Leading — not significant
> Trailing after decimal — significant
> *Why it sticks:* a zero locked between digits cannot escape, a zero at the front is only a place-holder.

### 1.6 Determining the uncertainty in a result

**Definition.** **Absolute error** Δa = |a_mean − a_i|; **mean absolute error** Δā = average of the absolute errors; **relative (fractional) error** = Δā/ā; **percentage error** = (Δā/ā) × 100%.

**Key facts**
1. Systematic errors (instrumental, imperfection in technique, personal) have a fixed direction; random errors are unpredictable.
2. Least count = smallest value an instrument can measure; it sets the limit of precision.
3. Accuracy = closeness to true value; precision = closeness of repeated readings to each other.

**Rules.**
- Sum or difference Z = A ± B: ΔZ = ΔA + ΔB.
- Product or quotient Z = A·B or A/B: ΔZ/Z = ΔA/A + ΔB/B.
- Power Z = Aⁿ: ΔZ/Z = n(ΔA/A).
- Z = Aᵖ Bᵠ / Cʳ: ΔZ/Z = p ΔA/A + q ΔB/B + r ΔC/C.

**Worked example.** Length = 5.0 ± 0.1 cm, breadth = 2.0 ± 0.1 cm. Area = 10.0 cm²; ΔA/A = 0.1/5.0 + 0.1/2.0 = 0.02 + 0.05 = 0.07, so ΔA = 0.7 cm². Area = (10.0 ± 0.7) cm².

**Common errors.** Subtracting errors when subtracting quantities (errors always add); confusing accuracy with precision.

> **🧠 Mnemonic — error propagation**
> **"Add for ± ; add the fractions for × ÷ ; multiply by the power"**
> ± — add absolute errors
> × ÷ — add relative errors
> power n — multiply relative error by n
> *Why it sticks:* errors never cancel — every operation makes the result less certain.

### 1.7 Dimensions of physical quantities, dimensional analysis and its applications

**Definition.** The **dimensions** of a physical quantity are the powers to which the base quantities [M], [L], [T], [A], [K], [mol], [cd] are raised to represent it.

**Key facts**
1. Force [M L T⁻²]; work/energy [M L² T⁻²]; power [M L² T⁻³]; pressure [M L⁻¹ T⁻²]; momentum [M L T⁻¹]; velocity [L T⁻¹]; acceleration [L T⁻²]; surface tension [M T⁻²]; viscosity coefficient [M L⁻¹ T⁻¹]; G [M⁻¹ L³ T⁻²]; Planck's constant h [M L² T⁻¹].
2. Pure numbers, angles, trigonometric and log functions are dimensionless.
3. **Principle of homogeneity**: each term in a correct equation has the same dimensions.

**Rules (applications).**
- (a) Checking correctness of an equation. (b) Deriving a relation among quantities. (c) Converting units from one system to another.
- Limitations: cannot find dimensionless constants (like ½ or 2π); fails for sums of trig/exponential functions and when a quantity depends on more than three others; cannot decide whether a quantity is a scalar or vector.

**Worked example.** Derive the period of a simple pendulum, T ∝ lᵃ mᵇ gᶜ. [T] = [L]ᵃ[M]ᵇ[L T⁻²]ᶜ → M: b = 0; L: a + c = 0; T: −2c = 1 → c = −½, a = ½. So T = k√(l/g); k = 2π comes from experiment/theory.

**Common errors.** Declaring a dimensionally correct formula to be definitely true; forgetting that dimensions of k are lost.

> **🧠 Mnemonic — dimensions of force, work, pressure**
> **"F-ma, W-Fd, P-F/A"**
> F = ma → [M L T⁻²]
> W = F·d → [M L² T⁻²]
> P = F/A → [M L⁻¹ T⁻²]
> *Why it sticks:* derive the dimensions from the formula instead of memorising them.

---

## Unit 2 — Kinematics

### 2.1 Frame of reference

**Definition.** A **frame of reference** is a coordinate system (with a clock) relative to which the position and motion of a body are described.

**Key facts**
1. Rest and motion are relative; there is no absolute rest.
2. An **inertial frame** is one in which Newton's first law holds (non-accelerating frame).
3. Ch. 2 treats a body as a **point object** when its size is negligible compared with the distance travelled.

**Rules.** Position x of a body is measured from an origin along a chosen axis; direction to the right is usually taken as positive.

**Worked example.** A passenger sits still in a train moving at 20 m/s. Relative to the train v = 0; relative to the ground v = 20 m/s.

**Common errors.** Saying a body "is at rest" without naming the frame.

### 2.2 Motion in a straight line

**Definition.** **Rectilinear motion** is motion of a body along a straight line; its path length is the distance, and the shortest straight-line change of position is the displacement.

**Key facts**
1. Displacement Δx = x₂ − x₁ can be positive, negative or zero; distance is never negative.
2. Magnitude of displacement ≤ distance travelled.
3. Displacement is a vector; distance is a scalar.

**Rules.** Path length (distance) is the total length of the path; displacement depends only on end points.

**Worked example.** A man walks 3 m east, then 4 m west. Distance = 7 m; displacement = 3 − 4 = −1 m (1 m west).

**Common errors.** Treating distance and displacement as interchangeable in a round trip (displacement = 0).

### 2.3 Elementary concepts of differentiation and integration for describing motion

**Definition.** The **derivative** dy/dx is the limit of Δy/Δx as Δx → 0 and gives the instantaneous rate of change; the **integral** is the reverse (anti-derivative) and gives the accumulated area under a curve.

**Key facts**
1. v = dx/dt; a = dv/dt = d²x/dt² = v dv/dx.
2. Δx = ∫ v dt (area under v–t graph); Δv = ∫ a dt (area under a–t graph).
3. d(xⁿ)/dx = n xⁿ⁻¹; ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1); d(sin x)/dx = cos x; d(cos x)/dx = −sin x.

**Rules.** Definite integral ∫ₐᵇ f(x) dx = F(b) − F(a).

**Worked example.** x = 3t² + 2t. Then v = dx/dt = 6t + 2; a = dv/dt = 6 m/s². At t = 2 s: v = 14 m/s.

**Common errors.** Forgetting the constant of integration; differentiating x with respect to x instead of t.

### 2.4 Uniform and non-uniform motion

**Definition.** Motion is **uniform** when equal displacements occur in equal intervals of time (constant velocity); otherwise it is **non-uniform**.

**Key facts**
1. Uniform motion: x–t graph is a straight line, a = 0.
2. Non-uniform motion: velocity changes in magnitude and/or direction; x–t graph is a curve.
3. Uniform acceleration: velocity changes by equal amounts in equal intervals.

**Rules.** For uniform motion x = x₀ + vt.

**Worked example.** A car covers 20 m in each second, for 5 s, so it is in uniform motion with v = 20 m/s and covers 100 m.

**Common errors.** Calling constant speed on a circle "uniform velocity" (direction changes).

### 2.5 Average speed, average velocity, instantaneous velocity

**Definition.** **Average velocity** = displacement/time interval = Δx/Δt. **Average speed** = total path length/total time. **Instantaneous velocity** v = lim(Δt→0) Δx/Δt = dx/dt.

**Key facts**
1. Average speed ≥ |average velocity|.
2. Instantaneous velocity = slope of the x–t graph at that instant.
3. Instantaneous speed = magnitude of instantaneous velocity.
4. SI unit m/s; dimensions [L T⁻¹].

**Rules.** For two equal distances at speeds v₁, v₂: average speed = 2v₁v₂/(v₁ + v₂) (harmonic mean). For two equal times: (v₁ + v₂)/2.

**Worked example.** A car goes 30 km at 40 km/h and a further 30 km at 60 km/h. Time = 0.75 + 0.5 = 1.25 h; average speed = 60/1.25 = 48 km/h (= 2·40·60/100).

**Common errors.** Using the arithmetic mean (50 km/h) for equal distances.

### 2.6 Uniformly accelerated motion

**Definition.** **Acceleration** a = dv/dt is the rate of change of velocity; motion is **uniformly accelerated** when a is constant in magnitude and direction.

**Key facts**
1. SI unit m/s²; dimensions [L T⁻²].
2. Retardation (deceleration) means acceleration opposite to velocity.
3. Free fall near Earth is uniformly accelerated with a = g ≈ 9.8 m/s² downward (air resistance neglected).
4. Distance travelled in the nth second: s_n = u + a(2n − 1)/2.

**Rules.** Sign convention: choose a positive direction; downward-g gives a = −g if up is positive.

**Worked example.** A ball is dropped from rest. After 3 s: v = 9.8 × 3 = 29.4 m/s; distance = ½ × 9.8 × 9 = 44.1 m.

**Common errors.** Using the equations when acceleration is not constant; mixing sign conventions.

### 2.7 Velocity–time and position–time graphs

**Definition.** A **position–time (x–t) graph** plots position against time; a **velocity–time (v–t) graph** plots velocity against time.

**Key facts**
1. Slope of x–t = velocity; slope of v–t = acceleration.
2. Area under v–t = displacement; area under a–t = change in velocity.
3. Uniform motion: x–t straight line; uniform acceleration: x–t parabola, v–t straight line.
4. Horizontal x–t line = rest; horizontal v–t line = uniform velocity.

**Rules.** Area of v–t graph below the time axis is negative displacement; distance = sum of absolute areas.

**Worked example.** v rises uniformly 0 → 20 m/s in 5 s and then stays at 20 m/s for 5 s. Displacement = ½ × 5 × 20 + 20 × 5 = 50 + 100 = 150 m.

**Common errors.** Reading the slope of a v–t graph as velocity; ignoring negative areas.

### 2.8 Relations for uniformly accelerated motion (graphical and calculus treatment)

**Definition.** The **equations of motion** for constant acceleration a, initial velocity u, final velocity v, displacement s in time t.

**Key facts**
1. v = u + at
2. s = ut + ½at²
3. v² = u² + 2as
4. s = ½(u + v)t
5. Graphical derivation: in the v–t graph, slope = a gives v = u + at; area of the trapezium = s gives s = ½(u + v)t = ut + ½at².
6. Calculus: a = dv/dt → ∫dv = a∫dt → v = u + at; v = dx/dt → x − x₀ = ut + ½at²; a = v dv/dx → v² − u² = 2a(x − x₀).

**Rules.** Valid only for constant a along a straight line; u, v, a, s are signed quantities.

**Worked example.** A car moving at 20 m/s brakes with a = −5 m/s². Stopping distance s = (0 − 400)/(2 × −5) = 40 m; time = 20/5 = 4 s.

**Common errors.** Using a positive value of a for retardation; forgetting that v = 0 at the highest point of a vertical throw.

> **🧠 Mnemonic — the five kinematic variables (SUVAT)**
> **SUVAT**
> S — displacement
> U — initial velocity
> V — final velocity
> A — acceleration
> T — time
> *Why it sticks:* each equation omits exactly one SUVAT letter; choose the one whose missing variable is not asked.

### 2.9 Scalar and vector quantities

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction and obeys the triangle/parallelogram law of addition.

**Key facts**
1. Scalars: distance, speed, mass, time, energy, work, temperature, charge.
2. Vectors: displacement, velocity, acceleration, force, momentum, torque.
3. Current and pressure have direction-like sense but are scalars (they do not obey vector addition).
4. A vector is printed in bold or with an arrow: **A** or A⃗; its magnitude is |**A**|.

**Worked example.** Speed 30 m/s is a scalar; velocity 30 m/s due north is a vector.

**Common errors.** Calling electric current a vector.

### 2.10 Position and displacement vectors

**Definition.** The **position vector** **r** of a point P locates it from the origin O: **r** = OP. The **displacement vector** is the change of position vector: Δ**r** = **r**₂ − **r**₁.

**Key facts**
1. In a plane: **r** = x**i** + y**j**; |**r**| = √(x² + y²).
2. Displacement depends only on initial and final points, not the path.
3. Direction: tan θ = y/x.

**Worked example.** P(3, 4) → Q(6, 8): Δ**r** = (3**i** + 4**j**), magnitude 5 units.

**Common errors.** Confusing position vector (from origin) with displacement vector.

### 2.11 Equality of vectors

**Definition.** Two vectors are **equal** if they have the same magnitude and the same direction, irrespective of their initial points.

**Key facts**
1. A vector can be shifted parallel to itself without change (free vector).
2. Components must be equal: if **A** = **B** then Aₓ = Bₓ and A_y = B_y.
3. Negative vector −**A** has the same magnitude and opposite direction.

**Worked example.** (2**i** + 3**j**) = (2**i** + 3**j**) located anywhere in the plane.

**Common errors.** Assuming equal magnitude is enough.

### 2.12 Multiplication of a vector by a real number

**Definition.** Multiplying **A** by a real number λ gives a vector λ**A** of magnitude |λ||**A**|; direction same as **A** if λ > 0 and opposite if λ < 0.

**Key facts**
1. If λ = 0 the result is a null vector.
2. Multiplying a vector by a scalar with units changes the unit (e.g. **F** = m**a**).
3. Dividing by |**A**| gives a unit vector.

**Worked example.** **A** = 2**i** + 3**j**; 3**A** = 6**i** + 9**j**, magnitude tripled.

**Common errors.** Believing a negative scalar changes the magnitude sign.

### 2.13 Addition and subtraction of vectors

**Definition.** Vectors add by the **head-to-tail (triangle) rule** or the **parallelogram law**; subtraction is the addition of the negative: **A** − **B** = **A** + (−**B**).

**Key facts**
1. Commutative: **A** + **B** = **B** + **A**; associative: (**A** + **B**) + **C** = **A** + (**B** + **C**).
2. Resultant of **A**, **B** at angle θ: R = √(A² + B² + 2AB cos θ); tan α = B sin θ/(A + B cos θ), where α is the angle of **R** from **A**.
3. Maximum R = A + B (θ = 0°); minimum R = |A − B| (θ = 180°).
4. Difference: |**A** − **B**| = √(A² + B² − 2AB cos θ).

**Rules.** Only vectors of the same kind can be added.

**Worked example.** Two forces 3 N and 4 N at 90°: R = √(9 + 16 + 0) = 5 N.

**Common errors.** Adding magnitudes straight; using the wrong sign of cos θ in subtraction.

### 2.14 Unit vector

**Definition.** A **unit vector** has magnitude 1 and shows direction only: **Â** = **A**/|**A**|.

**Key facts**
1. **i**, **j**, **k** are unit vectors along the +x, +y, +z axes.
2. **A** = Aₓ**i** + A_y**j** + A_z**k**; |**A**| = √(Aₓ² + A_y² + A_z²).
3. Unit vectors have no unit and no dimensions.

**Worked example.** **A** = 3**i** + 4**j**; |**A**| = 5; **Â** = 0.6**i** + 0.8**j**.

**Common errors.** Forgetting to divide by the magnitude.

### 2.15 Resolution of a vector in a plane, rectangular components

**Definition.** **Resolution** splits a vector into two mutually perpendicular **rectangular components** along chosen axes.

**Key facts**
1. For **A** at angle θ with the x-axis: Aₓ = A cos θ; A_y = A sin θ.
2. A = √(Aₓ² + A_y²); tan θ = A_y/Aₓ.
3. Addition by components: Rₓ = Σ Aₓ; R_y = Σ A_y.

**Rules.** The angle must be measured from the axis whose component uses cos.

**Worked example.** A 10 N force at 30° to the horizontal: Fₓ = 10 cos 30° = 8.66 N; F_y = 10 sin 30° = 5 N.

**Common errors.** Swapping sin and cos when the angle is measured from the vertical.

> **🧠 Mnemonic — which component takes cos**
> **"Adjacent is cos, opposite is sin"**
> Component adjacent to the angle — A cos θ
> Component opposite to the angle — A sin θ
> *Why it sticks:* the component touching the angle is the cosine one (SOH-CAH-TOA).

### 2.16 Scalar and vector products

**Definition.** **Scalar (dot) product**: **A**·**B** = AB cos θ. **Vector (cross) product**: **A** × **B** = AB sin θ **n̂**, where **n̂** is perpendicular to both by the right-hand rule.

**Key facts**
1. **A**·**B** = **B**·**A**; **A** × **B** = −(**B** × **A**).
2. **i**·**i** = **j**·**j** = **k**·**k** = 1; **i**·**j** = 0.
3. **i** × **j** = **k**; **j** × **k** = **i**; **k** × **i** = **j**; **i** × **i** = 0.
4. **A**·**B** = AₓBₓ + A_yB_y + A_zB_z.
5. Work = **F**·**d**; power = **F**·**v**; torque **τ** = **r** × **F**; angular momentum **L** = **r** × **p**.
6. |**A** × **B**| = area of the parallelogram on **A**, **B**.

**Worked example.** **A** = 2**i** + 3**j**, **B** = **i** − **j**: **A**·**B** = 2 − 3 = −1; **A** × **B** = (2)(−1) − (3)(1) = −5 **k**.

**Common errors.** Assuming cross product is commutative; using sin in the dot product.

> **🧠 Mnemonic — cyclic order of unit-vector cross products**
> **"i-j-k, forward is plus"**
> i × j = k
> j × k = i
> k × i = j
> Reversing the order gives a minus sign.
> *Why it sticks:* going round the cycle i → j → k → i is positive.

### 2.17 Motion in a plane

**Definition.** **Motion in a plane** is two-dimensional motion described by position vector **r**(t) = x(t)**i** + y(t)**j**.

**Key facts**
1. **v** = d**r**/dt = vₓ**i** + v_y**j**; **a** = d**v**/dt.
2. The x and y motions are independent of each other.
3. Velocity is always tangent to the path.

**Rules.** Treat each axis separately with its own equations of motion and combine by vector addition.

**Worked example.** x = 2t, y = t². Then vₓ = 2, v_y = 2t; at t = 3 s v = √(4 + 36) = 6.32 m/s.

**Common errors.** Mixing x and y quantities in one equation.

### 2.18 Uniform velocity and uniform acceleration (motion in a plane)

**Definition.** In a plane with constant **a**: **v** = **v**₀ + **a**t and **r** = **r**₀ + **v**₀t + ½**a**t².

**Key facts**
1. Component form: vₓ = v₀ₓ + aₓt, v_y = v₀y + a_yt; x = x₀ + v₀ₓt + ½aₓt²; y likewise.
2. For zero acceleration, the path is a straight line.
3. Relative velocity: **v**_AB = **v**_A − **v**_B.

**Worked example.** A particle starts with v₀ = 3**i** m/s and a = 2**j** m/s². At t = 2 s: **v** = 3**i** + 4**j**; |v| = 5 m/s.

**Common errors.** Treating a vector equation as a scalar one.

### 2.19 Projectile motion

**Definition.** A **projectile** is a body thrown into the air that moves under gravity alone, following a parabolic path.

**Key facts**
1. For projection speed u at angle θ: uₓ = u cos θ (constant), u_y = u sin θ.
2. Time of flight T = 2u sin θ/g.
3. Maximum height H = u² sin²θ/(2g).
4. Horizontal range R = u² sin 2θ/g; maximum at θ = 45°, R_max = u²/g.
5. Range is the same for θ and (90° − θ).
6. Equation of trajectory: y = x tan θ − g x²/(2u² cos²θ).
7. H/R = tan θ/4; at the top velocity is u cos θ horizontal.

**Rules.** Neglect air resistance; g is constant; horizontal acceleration = 0.

**Worked example.** u = 20 m/s, θ = 30°, g = 10: T = 2·20·0.5/10 = 2 s; H = 400·0.25/20 = 5 m; R = 400·sin 60°/10 = 34.6 m.

**Common errors.** Using g in the horizontal direction; assuming velocity is zero at the top.

> **🧠 Mnemonic — projectile formulae**
> **"T-H-R: Two sin, sin-squared by two, sin-two"**
> T = 2u sinθ / g
> H = u² sin²θ / 2g
> R = u² sin2θ / g
> *Why it sticks:* the 2 is in the numerator for T, in the denominator for H, and inside the sine for R.

### 2.20 Uniform circular motion

**Definition.** **Uniform circular motion** is motion of a body in a circle at constant speed.

**Key facts**
1. Angular velocity ω = Δθ/Δt = 2π/T = 2πν; v = ωr.
2. Centripetal acceleration a_c = v²/r = ω²r, directed towards the centre.
3. Velocity changes direction continuously, so acceleration is non-zero even at constant speed.
4. Period T = 2πr/v; frequency ν = 1/T.

**Rules.** The acceleration vector is perpendicular to velocity at every instant.

**Worked example.** A stone on a 0.5 m string makes 2 rev/s: ω = 4π = 12.57 rad/s; a_c = ω²r = 158 × 0.5 = 79 m/s².

**Common errors.** Calling a_c "constant" (its magnitude is constant, its direction is not); confusing centripetal and centrifugal.

---

## Unit 3 — Laws of Motion

### 3.1 Intuitive concept of force

**Definition.** **Force** is a push or pull that changes, or tends to change, the state of rest or of uniform motion of a body, or its shape.

**Key facts**
1. SI unit newton (N): 1 N = 1 kg m s⁻²; dimensions [M L T⁻²]; vector quantity.
2. Fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear.
3. Contact forces: normal reaction, tension, friction; non-contact: gravity, electric, magnetic.
4. Aristotle thought force is needed to maintain motion; Galileo showed it is needed only to change motion.

**Worked example.** A 2 kg block accelerates at 3 m/s²: net force = 2 × 3 = 6 N.

**Common errors.** Thinking a moving body must have a force acting in its direction of motion.

### 3.2 Inertia

**Definition.** **Inertia** is the inability of a body to change by itself its state of rest or of uniform motion along a straight line.

**Key facts**
1. Mass is the quantitative measure of inertia (inertial mass).
2. Types: inertia of rest, of motion, of direction.
3. Examples: passengers jerk forward when a bus brakes; dust falls off a beaten carpet.

**Worked example.** A coin on a card over a glass falls into the glass when the card is flicked sharply — the coin's inertia of rest keeps it in place.

**Common errors.** Treating inertia as a force.

### 3.3 Newton's first, second and third laws

**Definition.** **First law:** every body continues in its state of rest or of uniform motion in a straight line unless compelled by an external force. **Second law:** the rate of change of momentum is proportional to the applied force and takes place in its direction. **Third law:** to every action there is an equal and opposite reaction.

**Key facts**
1. First law defines force qualitatively and inertial frames.
2. Second law: **F** = d**p**/dt = m**a** (constant mass); in components Fₓ = maₓ etc.
3. Third law: action and reaction are equal in magnitude, opposite in direction, act on **different** bodies, and occur simultaneously.
4. Third law pairs are of the same type (both gravitational, both contact).

**Rules.** F = ma; 1 N gives 1 kg an acceleration of 1 m/s². Free-body diagrams isolate the body and mark all forces on it.

**Worked example.** Atwood machine, masses 3 kg and 2 kg, g = 10: a = (3 − 2)·10/(3 + 2) = 2 m/s²; T = 2(10 + 2) = 24 N.

**Common errors.** Saying action and reaction cancel (they act on different bodies); applying F = ma with the wrong mass.

> **🧠 Mnemonic — Newton's three laws**
> **"I-F-R"**
> I — Inertia (first law)
> F — F = ma (second law)
> R — Reaction (third law)
> *Why it sticks:* the three letters give the key word of each law in order.

### 3.4 Momentum

**Definition.** **Linear momentum** **p** = m**v**, the product of mass and velocity.

**Key facts**
1. SI unit kg m s⁻¹; dimensions [M L T⁻¹]; vector.
2. Kinetic energy and momentum: K = p²/2m; p = √(2mK).
3. Newton's second law in terms of momentum: **F** = d**p**/dt.

**Worked example.** A 0.15 kg ball moving at 20 m/s has p = 3 kg m/s.

**Common errors.** Ignoring direction of momentum when adding.

### 3.5 Impulse

**Definition.** **Impulse** is the product of a large force and the short time it acts: **J** = ∫**F** dt = Δ**p**.

**Key facts**
1. Unit N s = kg m s⁻¹; vector.
2. Impulse–momentum theorem: impulse = change in momentum.
3. Cushioning (cricket catch, airbags) lengthens Δt and lowers the average force.

**Rules.** F_avg = Δp/Δt.

**Worked example.** A 0.15 kg ball at 12 m/s is hit back at 12 m/s in 0.01 s. Δp = 0.15(12 + 12) = 3.6 N s; F_avg = 360 N.

**Common errors.** Not reversing the sign of velocity when the ball rebounds.

### 3.6 Law of conservation of linear momentum and its applications

**Definition.** If the net external force on a system is zero, the total linear momentum of the system remains constant.

**Key facts**
1. Follows from Newton's second and third laws.
2. Applications: recoil of a gun, rocket propulsion, collisions, explosions, a boat and a jumping person.
3. Recoil velocity of gun v = −(m/M)u.
4. Valid in all collisions (elastic or inelastic).

**Rules.** m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (vector equation).

**Worked example.** A 5 g bullet at 400 m/s from a 2 kg gun: v = −(0.005 × 400)/2 = −1 m/s (1 m/s backward).

**Common errors.** Forgetting that the law applies to the **system**, not to one body; ignoring direction signs.

### 3.7 Equilibrium of concurrent forces

**Definition.** Forces acting on a point are **concurrent**; the body is in **equilibrium** when the net force is zero.

**Key facts**
1. Condition: ΣFₓ = 0 and ΣF_y = 0.
2. Three forces in equilibrium: the vector triangle closes. **Lami's theorem:** F₁/sin α = F₂/sin β = F₃/sin γ, where each angle is that opposite the corresponding force.
3. Equilibrium may be static (at rest) or with constant velocity.

**Worked example.** A 10 kg mass hangs by two strings each at 60° to the horizontal (symmetric): 2T sin 60° = 98, T = 56.6 N.

**Common errors.** Resolving along the wrong angle; forgetting that equilibrium does not imply rest.

### 3.8 Static and kinetic friction

**Definition.** **Friction** is the force opposing relative motion (or its tendency) between surfaces in contact. **Static friction** acts when there is no relative sliding, **kinetic (sliding) friction** when there is.

**Key facts**
1. Static friction is self-adjusting up to a maximum fₛ(max) = μₛN.
2. Kinetic friction f_k = μ_k N, with μ_k < μₛ.
3. The **angle of friction** λ: tan λ = μₛ; **angle of repose** θ equals λ, so tan θ = μₛ.

**Rules.** N is the normal reaction; on an incline N = mg cos θ.

**Worked example.** A 10 kg block on a rough floor, μₛ = 0.5, μ_k = 0.4. Maximum static friction = 0.5 × 98 = 49 N. If pushed with 60 N it moves; acceleration = (60 − 0.4 × 98)/10 = 2.08 m/s².

**Common errors.** Using μ_k·N for a body still at rest; saying friction always equals μN.

### 3.9 Laws of friction

**Definition.** The empirical **laws of friction** describe how limiting and kinetic friction depend on the surfaces.

**Key facts**
1. Friction is independent of the apparent area of contact (for given N).
2. Friction is proportional to the normal reaction.
3. Friction depends on the nature (roughness) of the surfaces.
4. Kinetic friction is nearly independent of speed; limiting friction > kinetic friction.

**Worked example.** Doubling the weight on a block doubles the limiting friction.

**Common errors.** Believing a wider block experiences more friction.

### 3.10 Rolling friction

**Definition.** **Rolling friction** is the friction when one body rolls over another without sliding.

**Key facts**
1. It is much smaller than sliding friction, which is why wheels and ball-bearings are used.
2. It arises from small deformations of the surfaces.
3. At the point of contact of a pure rolling body, the surface does not slip.

**Worked example.** Pushing a loaded trolley on wheels needs far less force than dragging it on its base.

**Common errors.** Thinking that rolling friction is zero.

### 3.11 Lubrication

**Definition.** **Lubrication** is the use of oil, grease or other fluid between surfaces to reduce friction and wear.

**Key facts**
1. The fluid film separates the surfaces, replacing solid friction by viscous friction.
2. Other methods: polishing, streamlining, ball bearings.
3. Friction is a necessary evil: needed for walking, brakes; wasteful in machines.

**Common errors.** Believing a lubricant removes friction entirely.

### 3.12 Dynamics of uniform circular motion — centripetal force

**Definition.** **Centripetal force** is the net inward force on a body in circular motion, F_c = mv²/r = mω²r.

**Key facts**
1. It is supplied by tension, gravity, friction or normal force; it is not an extra force.
2. It does no work, being perpendicular to velocity.
3. Whirling a stone: tension provides F_c; if the string breaks the stone flies off tangentially.

**Rules.** F_c = mv²/r directed to the centre.

**Worked example.** A 0.5 kg stone at 4 m/s on a 1 m string: T = 0.5 × 16/1 = 8 N.

**Common errors.** Adding "centrifugal force" in an inertial frame; drawing F_c as an extra arrow.

### 3.13 Vehicle on a level circular road

**Definition.** On a level road, **friction** between tyre and road provides the centripetal force.

**Key facts**
1. Condition for no skidding: mv²/r ≤ μₛmg.
2. Maximum safe speed v_max = √(μₛ r g).
3. It is independent of the mass of the vehicle.

**Worked example.** r = 50 m, μₛ = 0.4, g = 10: v_max = √(0.4 × 50 × 10) = √200 = 14.1 m/s.

**Common errors.** Including mass in v_max.

### 3.14 Vehicle on a banked road

**Definition.** A **banked road** is inclined at angle θ towards the centre so the horizontal component of the normal reaction contributes to the centripetal force.

**Key facts**
1. With no friction, optimum speed v = √(r g tan θ).
2. With friction: v_max = √[r g (μₛ + tan θ)/(1 − μₛ tan θ)].
3. Banking reduces dependence on friction and tyre wear.

**Rules.** Resolve N: N cos θ = mg and N sin θ = mv²/r, so tan θ = v²/(rg).

**Worked example.** r = 100 m, θ = 45°, g = 10: v = √(100 × 10 × 1) = 31.6 m/s.

**Common errors.** Resolving N incorrectly; using sin θ where tan θ is needed.

---

## Unit 4 — Work, Energy and Power

### 4.1 Work done by a constant force and a variable force

**Definition.** **Work** done by a constant force **F** for displacement **d** is W = **F**·**d** = F d cos θ. For a variable force, W = ∫F dx.

**Key facts**
1. SI unit joule (J) = N m; dimensions [M L² T⁻²]; scalar.
2. W is positive for θ < 90°, zero for θ = 90° (e.g. centripetal force), negative for θ > 90° (e.g. friction).
3. Work by a variable force = area under the F–x graph.
4. Other units: 1 erg = 10⁻⁷ J; 1 kWh = 3.6 × 10⁶ J; 1 eV = 1.6 × 10⁻¹⁹ J.

**Worked example.** A 10 N force at 60° moves a block 5 m: W = 10 × 5 × cos 60° = 25 J.

**Common errors.** Taking W = Fd when F is perpendicular to d; carrying weight horizontally does zero work.

### 4.2 Kinetic energy

**Definition.** **Kinetic energy** is the energy of a body due to its motion: K = ½mv².

**Key facts**
1. Scalar and never negative.
2. K = p²/2m.
3. Depends on the frame of reference.

**Worked example.** m = 2 kg, v = 3 m/s: K = ½ × 2 × 9 = 9 J.

**Common errors.** Doubling speed doubles K (actually quadruples it).

### 4.3 Work–energy theorem

**Definition.** The **work done by the net force** on a body equals the change in its kinetic energy: W_net = K_f − K_i.

**Key facts**
1. Valid for constant and variable forces.
2. Derivation: v² − u² = 2as ⇒ ½mv² − ½mu² = F s.
3. Valid in inertial frames.

**Worked example.** A 1000 kg car slows from 20 m/s to 10 m/s: W = ½·1000(100 − 400) = −1.5 × 10⁵ J.

**Common errors.** Using only one force instead of the net force.

### 4.4 Power

**Definition.** **Power** is the rate of doing work: P = dW/dt; instantaneous P = **F**·**v**.

**Key facts**
1. SI unit watt (W) = J s⁻¹; dimensions [M L² T⁻³]; 1 hp = 746 W.
2. Average power = total work/total time.
3. Energy unit: 1 kWh = 3.6 × 10⁶ J.

**Worked example.** A pump lifts 500 kg of water through 10 m in 50 s: P = 500 × 10 × 10/50 = 1000 W.

**Common errors.** Confusing kWh (energy) with kW (power).

### 4.5 Potential energy

**Definition.** **Potential energy** is the energy of a body due to its position or configuration; gravitational PE near Earth is U = mgh.

**Key facts**
1. It is defined only for conservative forces; the reference level is arbitrary.
2. F = −dU/dx.
3. Gravitational PE of a mass m at height h above the reference level is mgh.

**Worked example.** m = 5 kg at h = 4 m: U = 5 × 9.8 × 4 = 196 J.

**Common errors.** Applying mgh when h is comparable to Earth's radius.

### 4.6 Potential energy of a spring

**Definition.** The energy stored in a spring stretched or compressed by x is U = ½kx².

**Key facts**
1. Restoring force F = −kx (Hooke's law); k = force constant, unit N/m.
2. Work done in stretching from 0 to x is ½kx² (area under F–x).
3. Total mechanical energy of a spring–mass system: ½mv² + ½kx² = ½kA².

**Worked example.** k = 200 N/m, x = 0.1 m: U = ½ × 200 × 0.01 = 1 J.

**Common errors.** Writing ½kx instead of ½kx²; ignoring that U is the same for stretch or compression.

### 4.7 Conservative and non-conservative forces

**Definition.** A force is **conservative** if the work done in moving a body between two points is independent of the path (equivalently, zero in a closed loop).

**Key facts**
1. Conservative: gravitational, electrostatic, spring forces.
2. Non-conservative: friction, viscous drag.
3. Mechanical energy K + U is conserved under conservative forces only.
4. For a conservative force, F = −dU/dx.

**Worked example.** Lifting a 2 kg book 1 m by any path: W = mgh = 19.6 J, independent of the path.

**Common errors.** Saying friction is conservative because the surface is level.

> **🧠 Mnemonic — conservative vs non-conservative forces**
> **"GES conserve, FV waste"**
> G — Gravitational
> E — Electrostatic
> S — Spring (elastic)
> F — Friction (non-conservative)
> V — Viscous drag (non-conservative)
> *Why it sticks:* the first three conserve energy; the last two waste it as heat.

### 4.8 Motion in a vertical circle

**Definition.** A body tied to a string and moving in a vertical circle has varying speed because gravity does work along the path.

**Key facts**
1. At the bottom, T − mg = mv²/r; at the top, T + mg = mv²/r.
2. Minimum speed at the top to keep the string taut: v_top = √(gr).
3. Minimum speed at the bottom: v_bottom = √(5gr).
4. Energy conservation: v_bottom² = v_top² + 4gr.
5. Tension difference between bottom and top: 6mg.

**Rules.** For a rod (not string), v_top can be zero and v_bottom ≥ 2√(gr).

**Worked example.** r = 0.4 m, g = 10: v_bottom,min = √(5 × 10 × 0.4) = √20 = 4.47 m/s.

**Common errors.** Using v_top = 0 for a string; ignoring the change of PE.

> **🧠 Mnemonic — vertical circle speeds**
> **"Top root-g-r, bottom root-5-g-r"**
> v_top(min) = √(gr)
> v_bottom(min) = √(5gr)
> Tension difference = 6mg
> *Why it sticks:* the bottom is 5 times the top inside the root because 4gr is gained in falling 2r.

### 4.9 Elastic and inelastic collisions in one and two dimensions

**Definition.** In an **elastic collision** both momentum and kinetic energy are conserved; in an **inelastic collision** only momentum is conserved; if the bodies stick together it is **perfectly inelastic**.

**Key facts**
1. In 1-D elastic collision: v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂); v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁ + m₂).
2. Relative velocity of approach = relative velocity of separation (elastic).
3. Equal masses exchange velocities in 1-D elastic collisions.
4. Coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂): e = 1 elastic, 0 < e < 1 inelastic, e = 0 perfectly inelastic.
5. Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁ + m₂).
6. In 2-D, momentum is conserved along each axis separately; in a 2-D elastic collision with one body at rest and equal masses, the bodies move off at 90°.

**Worked example.** A 2 kg block at 3 m/s hits a stationary 1 kg block (elastic): v₁ = (1 × 3)/3 = 1 m/s; v₂ = (2 × 2 × 3)/3 = 4 m/s.

**Common errors.** Thinking KE is conserved in all collisions; ignoring vector components in 2-D.

---

## Unit 5 — Motion of System of Particles and Rigid Body

### 5.1 Centre of mass of a two-particle system

**Definition.** The **centre of mass (CM)** of a system is the point where the whole mass may be considered concentrated for describing its translational motion.

**Key facts**
1. For masses m₁, m₂ at x₁, x₂: X_CM = (m₁x₁ + m₂x₂)/(m₁ + m₂).
2. In vector form **R** = Σmᵢ**r**ᵢ/M.
3. CM lies on the line joining the particles, nearer the heavier one.
4. CM need not lie inside the body (ring, horseshoe).

**Worked example.** 1 kg at x = 0 and 3 kg at x = 4 m: X_CM = (0 + 12)/4 = 3 m.

**Common errors.** Using the geometric midpoint for unequal masses.

### 5.2 Momentum conservation and centre-of-mass motion

**Definition.** The CM moves as if all external forces act on a particle of mass M located at the CM: M **A**_CM = **F**_ext.

**Key facts**
1. **P** = M**V**_CM, the total momentum of the system.
2. If F_ext = 0, **V**_CM is constant (momentum conserved).
3. Internal forces cannot change the motion of the CM (explosion of a projectile: fragments' CM continues on the original parabola).

**Worked example.** A 6 kg shell bursts at the top into 2 kg (at rest) and 4 kg; the 4 kg piece moves at 3 m/s horizontally: momentum before = 6 V ⇒ V = 2 m/s (since 4 × 3 = 12 = 6V).

**Common errors.** Believing internal forces move the CM.

### 5.3 Centre of mass of a rigid body and of a uniform rod

**Definition.** For a rigid body the CM is computed by integrating over mass elements: **R** = (1/M)∫**r** dm.

**Key facts**
1. Uniform rod: at its geometrical centre (L/2).
2. Uniform disc, ring, sphere, cube: at the geometrical centre.
3. Triangular lamina: at the centroid, ⅓ the altitude from the base.
4. Gravitational torque about the CM is zero (CM = centre of gravity in uniform g).

**Worked example.** A uniform rod of length 1.2 m has its CM at 0.6 m from either end; a rod loaded with a 1 kg mass at one end shifts CM towards that end.

**Common errors.** Assuming CM is at the centre for a non-uniform body.

### 5.4 Moment of a force, torque, angular momentum

**Definition.** **Torque** (moment of force) **τ** = **r** × **F**, magnitude τ = rF sin θ. **Angular momentum** **L** = **r** × **p**, magnitude L = r p sin θ.

**Key facts**
1. Units: torque N m, dimensions [M L² T⁻²]; L: kg m² s⁻¹, [M L² T⁻¹].
2. d**L**/dt = **τ** (rotational analogue of Newton's second law).
3. τ = r⊥F = F × perpendicular distance (moment arm).
4. For rotation about a fixed axis L = Iω.
5. Couple: two equal and opposite forces with separate lines of action; torque = F × d.

**Worked example.** A 20 N force acts perpendicular at 0.5 m from the axis: τ = 10 N m.

**Common errors.** Taking r as the distance to the end instead of the perpendicular distance.

### 5.5 Law of conservation of angular momentum and applications

**Definition.** If the net external torque on a system is zero, its total angular momentum is constant.

**Key facts**
1. Iω = constant; if I decreases, ω increases.
2. Applications: ice-skater spinning faster when pulling in arms; diver somersaulting; planets sweeping equal areas in equal times; person on a rotating turntable.
3. Areal velocity dA/dt = L/2m.

**Worked example.** A skater with I = 4 kg m² at 2 rev/s pulls in arms to I = 1 kg m²: ω = 4 × 2/1 = 8 rev/s.

**Common errors.** Saying kinetic energy is conserved; it increases here (work done by the skater).

### 5.6 Equilibrium of rigid bodies

**Definition.** A rigid body is in **mechanical equilibrium** when the net force and the net torque on it are both zero.

**Key facts**
1. Translational: Σ**F** = 0; rotational: Σ**τ** = 0.
2. **Principle of moments:** in equilibrium, sum of clockwise moments = sum of anticlockwise moments about any point.
3. Centre of gravity must lie over the base for stability.
4. Lever: effort × effort arm = load × load arm.

**Worked example.** A lever has effort 30 N at 0.2 m from the fulcrum and load W at 0.6 m on the other side: 30 × 0.2 = W × 0.6, so W = 10 N.

**Common errors.** Balancing forces only and forgetting torque.

### 5.7 Rigid-body rotation and equations of rotational motion

**Definition.** In **rotation about a fixed axis** every particle moves in a circle about the axis with the same angular velocity ω.

**Key facts**
1. ω = dθ/dt; α = dω/dt.
2. For constant α: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.
3. v = ωr; tangential acceleration a_t = αr.
4. Rotational kinetic energy K = ½Iω²; τ = Iα.
5. Rolling without slipping: K = ½mv²(1 + k²/R²).

**Worked example.** A wheel starts from rest with α = 2 rad/s²: after 5 s ω = 10 rad/s and θ = ½ × 2 × 25 = 25 rad.

**Common errors.** Mixing degrees with radians; applying the equations when α is not constant.

### 5.8 Comparison of linear and rotational motion

**Definition.** Each linear quantity has a rotational analogue.

**Key facts**

| Linear | Rotational |
|---|---|
| displacement x | angular displacement θ |
| velocity v | angular velocity ω |
| acceleration a | angular acceleration α |
| mass m | moment of inertia I |
| force F | torque τ |
| momentum p = mv | angular momentum L = Iω |
| F = ma | τ = Iα |
| K = ½mv² | K = ½Iω² |
| power P = Fv | power P = τω |

**Worked example.** Linear v = u + at ↔ ω = ω₀ + αt.

**Common errors.** Equating mass with I (I depends on the axis).

> **🧠 Mnemonic — linear-to-rotational substitutions**
> **"x θ, v ω, a α, m I, F τ, p L"**
> x → θ; v → ω; a → α; m → I; F → τ; p → L
> *Why it sticks:* the Greek letters follow the same alphabetical order as the Roman ones.

### 5.9 Moment of inertia, radius of gyration, values for simple geometrical objects (no derivation)

**Definition.** **Moment of inertia** I = Σmᵢrᵢ², the rotational analogue of mass. **Radius of gyration** k is defined by I = Mk².

**Key facts** (values, no derivation)
1. Ring (axis through centre, perpendicular to plane): MR². 
2. Disc: ½MR².
3. Thin rod (axis through centre, perpendicular): ML²/12; about one end: ML²/3.
4. Solid sphere (about diameter): (2/5)MR²; hollow thin sphere: (2/3)MR².
5. Solid cylinder (own axis): ½MR²; hollow cylinder: MR².
6. **Parallel-axis theorem:** I = I_CM + Md².
7. **Perpendicular-axis theorem** (plane laminas): I_z = I_x + I_y.
8. SI unit kg m²; dimensions [M L²].

**Worked example.** Disc M = 2 kg, R = 0.5 m: I = ½ × 2 × 0.25 = 0.25 kg m². Rod M = 3 kg, L = 2 m about the end: I = 3 × 4/3 = 4 kg m².

**Common errors.** Using I_CM for an axis not through the CM; forgetting the I depends on the axis.

> **🧠 Mnemonic — moments of inertia fractions**
> **"Ring 1, Disc ½, Solid sphere 2/5, Hollow sphere 2/3"**
> Ring MR²; Disc ½MR²; Solid sphere ⅖MR²; Hollow sphere ⅔MR²; Rod ML²/12
> *Why it sticks:* the more mass at the rim, the larger the fraction (ring 1 is largest).

---

## Unit 6 — Gravitation

### 6.1 Kepler's laws of planetary motion

**Definition.** Three empirical laws of planetary motion: **(1) Law of orbits** — planets move in ellipses with the Sun at one focus. **(2) Law of areas** — the line joining planet and Sun sweeps equal areas in equal times. **(3) Law of periods** — T² ∝ a³, a being the semi-major axis.

**Key facts**
1. Second law is a consequence of conservation of angular momentum.
2. A planet moves fastest at perihelion (nearest) and slowest at aphelion.
3. For circular orbits T² = (4π²/GM) r³.
4. For two planets: (T₁/T₂)² = (a₁/a₂)³.

**Worked example.** A planet has orbital radius 4 times Earth's: T = 4^(3/2) = 8 years.

**Common errors.** Placing the Sun at the centre of the ellipse.

> **🧠 Mnemonic — Kepler's three laws**
> **"O-A-P: Orbits, Areas, Periods"**
> 1 — Orbits are ellipses
> 2 — Areas swept equal in equal times
> 3 — Periods squared ∝ axes cubed
> *Why it sticks:* the initials are in the order of the laws.

### 6.2 Universal law of gravitation

**Definition.** Every particle attracts every other with a force proportional to the product of their masses and inversely proportional to the square of the distance between them: F = G m₁m₂/r².

**Key facts**
1. G = 6.67 × 10⁻¹¹ N m² kg⁻²; dimensions [M⁻¹ L³ T⁻²]. 
2. The force is attractive, central, conservative, and obeys Newton's third law.
3. For extended spherical bodies, mass may be taken at the centre.
4. Gravitational field (intensity) E = GM/r².
5. Gravity is the weakest of the fundamental forces.

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67 × 10⁻¹¹ N.

**Common errors.** Confusing G (universal constant) with g.

### 6.3 Acceleration due to gravity and its variation with altitude and depth

**Definition.** **g** = GM/R² is the acceleration of free fall at Earth's surface (≈ 9.8 m/s²).

**Key facts**
1. At height h: g_h = g R²/(R + h)² ≈ g(1 − 2h/R) for h ≪ R.
2. At depth d: g_d = g(1 − d/R); zero at the centre.
3. Latitude and rotation: g_λ = g − Rω² cos²λ, so g is least at the equator and greatest at the poles.
4. Earth's R ≈ 6.4 × 10⁶ m; mass ≈ 6 × 10²⁴ kg.
5. Weight W = mg; mass is constant everywhere.

**Worked example.** At h = 3.2 × 10⁵ m (R/20): g_h ≈ 9.8(1 − 0.1) = 8.82 m/s².

**Common errors.** Using the approximation formula when h is comparable to R; confusing the variations at depth and altitude (both decrease, but at different rates).

### 6.4 Gravitational potential energy and gravitational potential

**Definition.** **Gravitational PE** of two masses is the work done in bringing them from infinity to separation r: U = −GMm/r. **Gravitational potential** V = U/m = −GM/r.

**Key facts**
1. Both are negative (bound system) and zero at infinity.
2. V unit J/kg; dimensions [L² T⁻²].
3. Field E = −dV/dr.
4. Near the surface, ΔU = mgh for h ≪ R.
5. Potential at the surface: −GM/R = −gR.

**Worked example.** Earth: V = −gR = −9.8 × 6.4 × 10⁶ = −6.27 × 10⁷ J/kg.

**Common errors.** Dropping the negative sign.

### 6.5 Escape speed

**Definition.** **Escape speed** is the minimum speed needed to escape from a planet's gravitational field to infinity.

**Key facts**
1. v_e = √(2GM/R) = √(2gR).
2. For Earth v_e ≈ 11.2 km/s; for the Moon ≈ 2.4 km/s.
3. v_e = √2 v_o (v_o = orbital speed at the surface).
4. Independent of the mass and the direction of projection.

**Worked example.** √(2 × 9.8 × 6.4 × 10⁶) = √(1.25 × 10⁸) = 1.12 × 10⁴ m/s = 11.2 km/s.

**Common errors.** Saying escape speed depends on the mass of the projectile.

### 6.6 Orbital velocity of a satellite

**Definition.** **Orbital velocity** is the speed with which a satellite revolves in a circular orbit.

**Key facts**
1. v_o = √(GM/r) = R√(g/(R + h)).
2. Near the Earth's surface v_o = √(gR) ≈ 7.9 km/s.
3. Time period T = 2π√(r³/GM); near the surface ≈ 84–85 minutes.
4. **Geostationary satellite:** period 24 h, orbit height ≈ 36 000 km, in the equatorial plane, revolves west to east.
5. Weightlessness in orbit arises as both satellite and occupant are in free fall.

**Worked example.** At h = R: v = √(gR/2) = 7.9/√2 = 5.6 km/s.

**Common errors.** Thinking orbital speed depends on the satellite's mass.

### 6.7 Energy of an orbiting satellite

**Definition.** For a satellite of mass m in a circular orbit of radius r: K = GMm/2r, U = −GMm/r, total E = −GMm/2r.

**Key facts**
1. E = −K = U/2; total energy is negative, meaning the satellite is bound.
2. Binding energy = +GMm/2r.
3. To escape from an orbit, energy GMm/2r must be supplied.
4. Larger orbit gives higher (less negative) total energy.

**Worked example.** m = 1000 kg at r = 7 × 10⁶ m: E = −(6.67×10⁻¹¹ × 6×10²⁴ × 1000)/(2 × 7×10⁶) = −2.86 × 10¹⁰ J.

**Common errors.** Giving KE a negative sign; forgetting the factor ½.

> **🧠 Mnemonic — satellite energies**
> **"K = −E, U = 2E"**
> K = +GMm/2r; U = −GMm/r; E = −GMm/2r
> *Why it sticks:* total energy equals minus the kinetic energy; PE is twice the total.

---

## Unit 7 — Properties of Bulk Matter

### 7.1 Elasticity

**Definition.** **Elasticity** is the property of a body by which it regains its original shape and size after the deforming force is removed.

**Key facts**
1. Perfectly elastic: regains fully (quartz, phosphor bronze); perfectly plastic: no recovery (putty).
2. Steel is more elastic than rubber (greater restoring stress for a given strain).
3. Elastic limit is the maximum stress up to which the body recovers completely.

**Worked example.** A steel wire stretched slightly returns to its length; beyond the elastic limit it keeps a permanent set.

**Common errors.** Saying rubber is more elastic than steel because it stretches more.

### 7.2 Stress–strain relationship

**Definition.** **Stress** = restoring force per unit area (N m⁻², Pa); **strain** = fractional change in dimension (no unit).

**Key facts**
1. Types: longitudinal (tensile/compressive), volumetric, shear.
2. Longitudinal strain = ΔL/L; volume strain = ΔV/V; shear strain = tan θ ≈ θ = Δx/L.
3. Stress–strain curve: proportional limit → elastic limit → yield point → plastic region → ultimate tensile strength → fracture point.
4. Stress dimensions [M L⁻¹ T⁻²].

**Worked example.** A 100 N load on a wire of area 10⁻⁶ m²: stress = 10⁸ Pa.

**Common errors.** Quoting stress in newtons (it is force per area, in pascals); treating strain as having a unit.

### 7.3 Hooke's law

**Definition.** Within the elastic limit, stress is directly proportional to strain: stress = E × strain.

**Key facts**
1. The constant E is the modulus of elasticity.
2. For a spring F = −kx.
3. Beyond the proportional limit Hooke's law fails.

**Worked example.** A spring stretches 2 cm under 4 N; k = 4/0.02 = 200 N/m.

**Common errors.** Applying Hooke's law beyond the elastic limit.

### 7.4 Young's, bulk and shear moduli (shear qualitative only)

**Definition.** **Young's modulus** Y = (F/A)/(ΔL/L). **Bulk modulus** B = −Δp/(ΔV/V). **Shear modulus (rigidity)** G = shear stress/shear strain.

**Key facts**
1. Y of steel ≈ 2 × 10¹¹ Pa; copper ≈ 1.1 × 10¹¹ Pa; for most metals G ≈ Y/3.
2. Compressibility k = 1/B.
3. Gases and liquids have only bulk modulus (no Y or G).
4. Elongation of a wire: ΔL = FL/(AY).
5. Shear modulus (qualitative): measures resistance to change of shape at constant volume.

**Rules.** Y = FL/(AΔL) = 4FL/(πd²ΔL).

**Worked example.** Steel wire L = 2 m, d = 1 mm, F = 100 N, Y = 2 × 10¹¹: A = π(5×10⁻⁴)² = 7.85 × 10⁻⁷ m²; ΔL = 100 × 2/(7.85×10⁻⁷ × 2×10¹¹) = 1.27 × 10⁻³ m.

**Common errors.** Using diameter instead of radius for A; equating Y with stress.

### 7.5 Poisson's ratio

**Definition.** **Poisson's ratio** σ = lateral strain / longitudinal strain.

**Key facts**
1. Dimensionless; theoretical range −1 to 0.5; typical values 0.2–0.4 for metals.
2. A wire stretched lengthwise thins laterally.

**Worked example.** Longitudinal strain 0.002, lateral strain 0.0006: σ = 0.3.

**Common errors.** Forgetting that σ is a ratio of two strains.

### 7.6 Elastic energy

**Definition.** The energy stored in a deformed body per unit volume is **elastic potential energy density**: u = ½ × stress × strain.

**Key facts**
1. Total energy U = ½ F ΔL = ½ Y (strain)² × AL.
2. For a spring U = ½kx².
3. Energy per unit volume = ½ Y ε².

**Worked example.** Wire in 7.4: U = ½ × 100 × 1.27×10⁻³ = 0.0637 J.

**Common errors.** Dropping the factor ½.

### 7.7 Applications of elastic behaviour (qualitative)

**Definition.** Elastic properties guide the design of structures and everyday items.

**Key facts**
1. Cranes use steel ropes made of many thin strands; a thick rod fails less under bending.
2. Beams use I-shaped cross-sections: depression δ = Wl³/(4bd³Y), so deeper beams bend less.
3. Bridge and building columns use a large cross-section; rubber is used in shock absorbers.
4. Choosing a safe load: maximum stress should be well below the breaking stress (safety factor).

**Common errors.** Ignoring the safety factor in design.

---

### 7.8 Pressure due to a fluid column

**Definition.** The **pressure** at depth h in a fluid of density ρ is P = P_a + ρgh (absolute); gauge pressure = ρgh.

**Key facts**
1. SI unit pascal (Pa); 1 atm = 1.013 × 10⁵ Pa = 760 mm Hg.
2. Pressure is a scalar; it acts equally in all directions at a point.
3. Pressure is the same at all points on the same horizontal level of a static fluid.
4. Mercury barometer: P = ρgh with h = 0.76 m.

**Worked example.** At 10 m under water, gauge pressure = 1000 × 9.8 × 10 = 9.8 × 10⁴ Pa; absolute ≈ 1.99 × 10⁵ Pa.

**Common errors.** Forgetting the atmospheric term in absolute pressure.

### 7.9 Pascal's law and its applications (hydraulic lift, hydraulic brakes)

**Definition.** **Pascal's law:** pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the walls.

**Key facts**
1. Hydraulic lift: F₂ = F₁ (A₂/A₁), a force multiplier.
2. Hydraulic brakes transmit the pedal force equally to all four wheels.
3. Work is conserved: the larger piston moves less.

**Worked example.** A₁ = 10 cm², A₂ = 1000 cm², F₁ = 100 N: F₂ = 100 × 100 = 10 000 N.

**Common errors.** Claiming a lift gives more energy than input.

### 7.10 Effect of gravity on fluid pressure

**Definition.** In a fluid at rest, gravity makes pressure increase with depth: dP/dh = ρg.

**Key facts**
1. Pressure difference between two points: ΔP = ρgΔh.
2. Atmospheric pressure decreases with altitude.
3. Pressure depends on depth, not on the shape of the container (hydrostatic paradox).

**Worked example.** A dam wall: pressure at the base of a 20 m column of water = 1000 × 9.8 × 20 = 1.96 × 10⁵ Pa gauge.

**Common errors.** Using total volume instead of vertical depth.

### 7.11 Viscosity, Stokes' law, terminal velocity

**Definition.** **Viscosity** is the internal friction of a fluid opposing relative motion between layers: F = ηA(dv/dx) (Newton's law of viscosity).

**Key facts**
1. η: SI unit Pa s (poiseuille); CGS poise (1 Pa s = 10 poise); dimensions [M L⁻¹ T⁻¹].
2. η decreases with rising temperature for liquids and increases for gases.
3. **Stokes' law:** viscous drag on a sphere F = 6πηrv.
4. **Terminal velocity:** v_t = 2r²(ρ − σ)g/(9η), where ρ is density of the sphere and σ that of the fluid.

**Worked example.** Terminal velocity ∝ r²: doubling the radius quadruples v_t.

**Common errors.** Believing the falling sphere keeps accelerating forever.

### 7.12 Streamline and turbulent flow

**Definition.** In **streamline (laminar) flow** each fluid particle follows a smooth path and each layer slides over the next; in **turbulent flow** velocity is irregular and eddies form.

**Key facts**
1. Equation of continuity: A₁v₁ = A₂v₂ (incompressible fluid).
2. Streamlines never cross.
3. Flow is faster where the cross-section is narrower.

**Worked example.** Pipe narrows from 8 cm² to 2 cm²; v₂ = 4 v₁.

**Common errors.** Thinking narrower pipes have lower speed.

### 7.13 Critical velocity

**Definition.** The **critical velocity** is the speed at which streamline flow becomes turbulent. Reynolds number R_e = ρvd/η.

**Key facts**
1. R_e < ~1000 laminar; > ~2000 turbulent; between is unstable (NCERT).
2. v_c = R_e η/(ρd).
3. A larger η raises the critical velocity.

**Worked example.** Water (η = 10⁻³ Pa s) in a 2 cm pipe, R_e = 2000: v_c = 2000 × 10⁻³/(1000 × 0.02) = 0.1 m/s.

**Common errors.** Using R_e as a dimensional quantity.

### 7.14 Bernoulli's theorem and its simple applications (Torricelli's law, dynamic lift)

**Definition.** For steady, incompressible, non-viscous flow: P + ½ρv² + ρgh = constant along a streamline.

**Key facts**
1. It is energy conservation per unit volume.
2. **Torricelli's law:** speed of efflux from a hole at depth h is v = √(2gh).
3. **Dynamic lift:** air faster over the curved top of a wing gives lower pressure above; also the spinning ball (Magnus effect).
4. Venturimeter, atomiser and Bunsen burner use pressure drop at high speed.

**Worked example.** Hole 1.8 m below the surface: v = √(2 × 10 × 1.8) = 6 m/s.

**Common errors.** Applying the theorem to viscous or turbulent flow.

### 7.15 Surface energy and surface tension

**Definition.** **Surface tension** S = force per unit length acting along a line in the surface (or surface energy per unit area).

**Key facts**
1. SI unit N m⁻¹ (= J m⁻²); dimensions [M T⁻²].
2. Water-air at 20 °C: about 0.072 N/m; decreases with temperature and with impurities such as soap.
3. Surface energy = S × area; work to enlarge the surface by ΔA = SΔA.
4. Cause: net inward cohesive force on molecules at the surface.

**Worked example.** Work to blow a soap bubble to radius 2 cm (two surfaces), S = 0.03: W = 0.03 × 2 × 4π(0.02)² = 3.0 × 10⁻⁴ J.

**Common errors.** Forgetting the two surfaces of a bubble.

### 7.16 Angle of contact

**Definition.** The **angle of contact** is the angle between the tangent to the liquid surface and the solid surface, measured inside the liquid.

**Key facts**
1. θ < 90°: liquid wets the surface (water-glass); θ > 90°: does not wet (mercury-glass ≈ 140°).
2. Pure water-glass angle ≈ 0°.

**Common errors.** Measuring the angle outside the liquid.

### 7.17 Excess pressure across a curved surface; drops and bubbles

**Definition.** Pressure inside a curved liquid surface exceeds that outside.

**Key facts**
1. Liquid drop: ΔP = 2S/r.
2. Soap bubble (two surfaces): ΔP = 4S/r.
3. Air bubble inside a liquid: ΔP = 2S/r.
4. Smaller bubbles have higher pressure; air flows from small to large when connected.

**Worked example.** Soap bubble r = 1 cm, S = 0.03 N/m: ΔP = 4 × 0.03/0.01 = 12 Pa.

**Common errors.** Using 2S/r for a soap bubble.

### 7.18 Capillary rise

**Definition.** A liquid rises or falls in a narrow tube by h = 2S cos θ/(rρg).

**Key facts**
1. Rise for wetting (θ < 90°), depression for non-wetting (θ > 90°, mercury).
2. h ∝ 1/r (narrower tube, greater rise).
3. Examples: oil rising in a wick, water in blotting paper.

**Worked example.** r = 0.5 mm, S = 0.072 N/m, θ = 0: h = 2 × 0.072/(0.0005 × 1000 × 9.8) = 0.0294 m = 2.9 cm.

**Common errors.** Using diameter in place of radius.

---

### 7.19 Heat and temperature

**Definition.** **Heat** is energy in transit due to temperature difference; **temperature** is the degree of hotness measuring the average kinetic energy of molecules.

**Key facts**
1. Heat unit joule (J); 1 cal = 4.186 J.
2. Scales: °C = (°F − 32) × 5/9; K = °C + 273.15.
3. Heat flows from higher to lower temperature.

**Worked example.** 98.6 °F = (66.6) × 5/9 = 37 °C = 310 K (approx).

**Common errors.** Calling heat and temperature the same.

### 7.20 Thermal expansion of solids, liquids and gases

**Definition.** Expansion of matter on heating.

**Key facts**
1. Linear: ΔL = αLΔT; area: β ≈ 2α; volume: γ ≈ 3α.
2. Liquids: γ_real = γ_apparent + γ_vessel.
3. Ideal gases expand at constant pressure with γ_V = 1/T (≈ 1/273 per °C).
4. Thermal stress = Y α ΔT when expansion is prevented.

**Worked example.** Steel rail 10 m, α = 1.2 × 10⁻⁵ K⁻¹, ΔT = 40 K: ΔL = 10 × 1.2×10⁻⁵ × 40 = 4.8 mm.

**Common errors.** Using γ = α instead of γ = 3α.

### 7.21 Anomalous expansion of water

**Definition.** Between 0 °C and 4 °C, water contracts on heating; its density is maximum at 4 °C.

**Key facts**
1. Maximum density 1000 kg/m³ at 4 °C.
2. Ice floats; lakes freeze from the top, so aquatic life survives.

**Common errors.** Saying water has minimum volume at 0 °C.

### 7.22 Specific heat capacity

**Definition.** **Specific heat capacity** s = Q/(mΔT), heat to raise unit mass by 1 K.

**Key facts**
1. Water: 4186 J kg⁻¹ K⁻¹ (≈ 1 cal g⁻¹ °C⁻¹), among the highest.
2. Molar heat capacity C = Q/(nΔT).

**Worked example.** Heat needed: 2 kg water 20 → 70 °C: Q = 2 × 4186 × 50 = 4.186 × 10⁵ J.

**Common errors.** Using Celsius degrees as if they differ from kelvin intervals (they do not).

### 7.23 Cp, Cv

**Definition.** C_p and C_v are the molar heat capacities at constant pressure and constant volume.

**Key facts**
1. Mayer's relation: C_p − C_v = R.
2. γ = C_p/C_v > 1.
3. For a gas C_p > C_v because heat is also needed to do work.

**Worked example.** For monatomic gas C_v = 3R/2, C_p = 5R/2, γ = 5/3.

**Common errors.** Reversing C_p and C_v.

### 7.24 Calorimetry

**Definition.** **Calorimetry** is the measurement of heat exchange; principle: heat lost by hot bodies = heat gained by cold bodies.

**Key facts**
1. Water equivalent W = ms.
2. Mixing: m₁s₁(T₁ − T) = m₂s₂(T − T₂).

**Worked example.** 200 g water at 20 °C mixed with 100 g at 80 °C: T = (200×20 + 100×80)/300 = 40 °C.

**Common errors.** Ignoring the calorimeter's heat capacity.

### 7.25 Change of state, latent heat capacity

**Definition.** **Latent heat** L = Q/m is the heat absorbed or released per unit mass during a change of state at constant temperature.

**Key facts**
1. Water: L_f (ice) = 3.33 × 10⁵ J/kg; L_v (steam) = 22.6 × 10⁵ J/kg.
2. Temperature stays constant during phase change.
3. Sequence: melting, vaporisation, sublimation; boiling point depends on pressure.

**Worked example.** Melt 0.5 kg ice at 0 °C: Q = 0.5 × 3.33×10⁵ = 1.67 × 10⁵ J.

**Common errors.** Adding a temperature rise during a change of state.

### 7.26 Heat transfer — conduction, convection, radiation

**Definition.** **Conduction** transfers heat through matter without bulk movement; **convection** by movement of the fluid itself; **radiation** by electromagnetic waves, requiring no medium.

**Key facts**
1. Conduction in metals is by free electrons.
2. Convection: sea breeze, ocean currents, boiling.
3. Radiation travels at the speed of light and heats the Earth.
4. Dark surfaces are better absorbers and emitters.

**Common errors.** Saying convection occurs in solids.

> **🧠 Mnemonic — modes of heat transfer**
> **"CCR: Contact, Currents, Rays"**
> C — Conduction (contact, particle to particle)
> C — Convection (currents in the fluid)
> R — Radiation (rays; no medium)
> *Why it sticks:* the one-word clue tells how the heat moves.

### 7.27 Thermal conductivity

**Definition.** Rate of heat flow through a slab: Q/t = K A (T₁ − T₂)/L, where K is the **thermal conductivity**.

**Key facts**
1. Unit W m⁻¹ K⁻¹; copper ≈ 400, good conductor; air, wool are poor.
2. Thermal resistance R = L/(KA).
3. Series: R = R₁ + R₂; parallel: 1/R = 1/R₁ + 1/R₂.

**Worked example.** Copper rod K = 400, A = 10⁻⁴ m², L = 0.5 m, ΔT = 100 K: Q/t = 400 × 10⁻⁴ × 100/0.5 = 8 W.

**Common errors.** Using thickness in cm without conversion.

### 7.28 Blackbody radiation, Wien's displacement law and Stefan's law (qualitative)

**Definition.** A **blackbody** absorbs all radiation incident on it. **Stefan's law:** emitted power per unit area E = σT⁴ (blackbody); **Wien's law:** λ_m T = b.

**Key facts**
1. Stefan–Boltzmann constant σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
2. Wien's constant b ≈ 2.9 × 10⁻³ m K.
3. Hotter bodies emit more and shift towards shorter wavelengths (red → white).
4. Newton's law of cooling: rate of cooling ∝ (T − T₀) for small differences.

**Worked example.** If the Sun's peak emission is near λ_m ≈ 5 × 10⁻⁷ m, then T ≈ 2.9×10⁻³/5×10⁻⁷ ≈ 5800 K.

**Common errors.** Using Celsius temperature in σT⁴.

---

## Unit 8 — Thermodynamics

### 8.1 Thermal equilibrium and definition of temperature

**Definition.** Two systems are in **thermal equilibrium** when no net heat flows between them; **temperature** is the property that is equal for systems in thermal equilibrium.

**Key facts**
1. Heat flows from higher to lower temperature until temperatures equalise.
2. Adiabatic walls block heat flow; diathermic walls allow it.
3. Temperature is a state variable.

**Worked example.** A hot cup of tea and a cold spoon reach the same temperature after a while.

**Common errors.** Saying equilibrium means equal heat content.

### 8.2 Zeroth law

**Definition.** If two systems A and B are each in thermal equilibrium with a third system C, then A and B are in thermal equilibrium with each other.

**Key facts**
1. It justifies thermometers and the concept of temperature.
2. It was named "zeroth" because it was stated after the first and second but is logically prior.

**Worked example.** If A and C read 30 °C and B and C read 30 °C, then A and B are in equilibrium.

**Common errors.** Confusing it with the first law.

### 8.3 Heat, work and internal energy

**Definition.** **Internal energy U** is the sum of molecular kinetic and potential energies of a system; **heat Q** is energy transferred due to temperature difference; **work W** is energy transferred by mechanical means (e.g. volume change).

**Key facts**
1. U is a state function; Q and W are path-dependent.
2. For an ideal gas, U depends only on temperature: U = nC_vT.
3. Work done by gas W = ∫P dV; positive in expansion.

**Worked example.** A gas expands at constant P = 2 × 10⁵ Pa from 1 L to 3 L: W = 2×10⁵ × 2×10⁻³ = 400 J.

**Common errors.** Calling U "heat content" or Q a state function.

### 8.4 First law of thermodynamics

**Definition.** The heat supplied to a system equals the increase in internal energy plus the work done by the system: ΔQ = ΔU + ΔW.

**Key facts**
1. It is the law of conservation of energy for thermodynamic systems.
2. Isothermal ideal gas: ΔU = 0, Q = W.
3. Adiabatic: Q = 0, ΔW = −ΔU.
4. Isochoric: W = 0, Q = ΔU. Isobaric: Q = nC_pΔT, W = PΔV.
5. Sign convention: Q positive if absorbed; W positive if done by the system.

**Worked example.** Q = 500 J absorbed, W = 200 J done by the gas: ΔU = 300 J.

**Common errors.** Mixing the sign of W.

### 8.5 Second law of thermodynamics

**Definition.** **Kelvin–Planck:** no process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work. **Clausius:** no process is possible whose sole result is the transfer of heat from a colder to a hotter body.

**Key facts**
1. Efficiency of a heat engine η = W/Q₁ = 1 − Q₂/Q₁ < 1.
2. Carnot engine (reversible) efficiency η = 1 − T₂/T₁ (temperatures in kelvin).
3. Coefficient of performance of a refrigerator: α = Q₂/W = T₂/(T₁ − T₂).

**Worked example.** Source 500 K, sink 300 K: η = 1 − 300/500 = 0.4 = 40%.

**Common errors.** Using Celsius temperatures; stating that 100% efficiency is possible.

### 8.6 Thermodynamic state variable and equation of state

**Definition.** **State variables** (P, V, T, U) describe the equilibrium state of a system; the **equation of state** relates them, e.g. PV = nRT for an ideal gas.

**Key facts**
1. Extensive variables (V, U, mass) scale with system size; intensive (P, T, density) do not.
2. Path functions (Q, W) are not state variables.
3. R = 8.314 J mol⁻¹ K⁻¹.

**Worked example.** n = 1 mol at T = 300 K, V = 24.9 L: P = nRT/V ≈ 1 × 10⁵ Pa.

**Common errors.** Listing work as a state variable.

### 8.7 Isothermal process

**Definition.** A process at constant temperature (ΔT = 0).

**Key facts**
1. PV = constant (Boyle's law); ΔU = 0 for an ideal gas.
2. Work W = nRT ln(V₂/V₁).
3. Slow process with thermal contact.

**Worked example.** 1 mol at 300 K doubling volume: W = 8.314 × 300 × ln 2 = 1729 J.

**Common errors.** Using ln for log₁₀.

### 8.8 Adiabatic process

**Definition.** A process in which no heat enters or leaves the system (Q = 0).

**Key facts**
1. PV^γ = constant; TV^(γ−1) = constant; P^(1−γ)T^γ = constant.
2. Work W = (P₁V₁ − P₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1).
3. Adiabatic curves are steeper than isotherms.
4. Fast compression heats the gas; expansion cools it.

**Worked example.** γ = 1.4, V halved from T₁ = 300 K: T₂ = 300 × 2^0.4 = 300 × 1.32 = 396 K.

**Common errors.** Thinking temperature stays constant.

### 8.9 Reversible and irreversible processes

**Definition.** A **reversible process** can be retraced exactly by an infinitesimal change in conditions; all others are **irreversible**.

**Key facts**
1. Reversible: quasi-static, no dissipation (ideal).
2. Irreversible: friction, free expansion, heat flow across a finite ΔT, diffusion; all natural processes.
3. Carnot cycle is reversible.

**Common errors.** Calling a fast process reversible.

### 8.10 Cyclic processes

**Definition.** A **cyclic process** returns the system to its initial state.

**Key facts**
1. ΔU = 0 over a cycle, so Q_net = W_net.
2. W_net = area enclosed on the P–V diagram (clockwise: positive).
3. Examples: Carnot cycle (two isotherms + two adiabats), Otto cycle.

**Worked example.** A cycle absorbs 1000 J and rejects 600 J: W = 400 J; η = 40%.

**Common errors.** Saying W = 0 for a cycle.

---

## Unit 9 — Behaviour of Perfect Gases and Kinetic Theory of Gases

### 9.1 Equation of state of a perfect gas

**Definition.** For n moles of a perfect (ideal) gas: PV = nRT = Nk_BT.

**Key facts**
1. R = 8.314 J mol⁻¹ K⁻¹; Boltzmann constant k_B = 1.38 × 10⁻²³ J K⁻¹.
2. Boyle: P ∝ 1/V (T const); Charles: V ∝ T (P const); Gay-Lussac: P ∝ T (V const).
3. At STP (273 K, 1 atm) 1 mol occupies 22.4 L.
4. Real gases approach ideal behaviour at low pressure and high temperature.

**Worked example.** 2 mol at 300 K in 10 L: P = 2 × 8.314 × 300/0.01 = 4.99 × 10⁵ Pa.

**Common errors.** Using °C for T.

### 9.2 Work done in compressing a gas

**Definition.** Work done on the gas during compression is the area under the P–V curve.

**Key facts**
1. Isothermal: W = nRT ln(V_i/V_f) (done on the gas).
2. Isobaric: W = PΔV; adiabatic: nR(T₂ − T₁)/(γ − 1) on the gas.
3. More work is needed for adiabatic than isothermal compression to the same volume.

**Worked example.** At P = 1 × 10⁵ Pa, compressing 4 L to 1 L at constant pressure: work on gas = 10⁵ × 3×10⁻³ = 300 J.

**Common errors.** Sign mix-up between work by and work on the gas.

### 9.3 Kinetic theory of gases — assumptions

**Definition.** The **kinetic theory** explains gas properties from molecular motion.

**Key facts** (assumptions)
1. A gas consists of a very large number of identical molecules.
2. Molecules are in random motion with all speeds.
3. Molecular size is negligible compared with their separation.
4. No intermolecular forces except during collisions.
5. Collisions are perfectly elastic.
6. Time of collision is negligible compared with time between collisions.
7. Gravity is neglected; molecules are uniformly distributed.

**Common errors.** Assuming all molecules have the same speed.

> **🧠 Mnemonic — assumptions of kinetic theory**
> **"MERCS: Many, Elastic, Random, Collisions only, Size negligible"**
> M — Many molecules
> E — Elastic collisions
> R — Random motion
> C — no forces except during Collisions
> S — Size negligible
> *Why it sticks:* a MERCS crowd of tiny elastic particles bouncing randomly.

### 9.4 Concept of pressure

**Definition.** Gas pressure results from the momentum transferred by molecular collisions with the walls: P = ⅓ρ⟨v²⟩ = ⅓(N/V)m⟨v²⟩.

**Key facts**
1. P = (2/3)(N/V)(½m⟨v²⟩) = (2/3) n_v K̄.
2. Pressure is proportional to the mean KE per unit volume.
3. Derived from a molecule's momentum change 2mvₓ per collision.

**Worked example.** ρ = 1.2 kg/m³, v_rms = 500 m/s: P = ⅓ × 1.2 × 25×10⁴ = 1.0 × 10⁵ Pa.

**Common errors.** Forgetting the ⅓.

### 9.5 Kinetic interpretation of temperature

**Definition.** The mean translational kinetic energy per molecule is ½m⟨v²⟩ = (3/2)k_BT.

**Key facts**
1. Temperature is a measure of the average molecular KE.
2. KE per mole = (3/2)RT.
3. At 300 K the mean KE per molecule is about 6.2 × 10⁻²¹ J.
4. At absolute zero, translational motion ceases (classically).

**Worked example.** At 300 K: (3/2)(1.38×10⁻²³)(300) = 6.2 × 10⁻²¹ J.

**Common errors.** Saying T measures total KE.

### 9.6 rms speed

**Definition.** The **root-mean-square speed** v_rms = √⟨v²⟩ = √(3k_BT/m) = √(3RT/M) = √(3P/ρ).

**Key facts**
1. v_rms ∝ √T and ∝ 1/√M.
2. Oxygen at 300 K is about 483 m/s; hydrogen is 4 times faster than oxygen at the same T.
3. v_mp : v_av : v_rms = 1 : 1.128 : 1.224 (√2 : √(8/π) : √3).

**Worked example.** N₂ (M = 0.028) at 300 K: √(3 × 8.314 × 300/0.028) = √(2.67×10⁵) = 517 m/s.

**Common errors.** Using grams for M.

### 9.7 Degrees of freedom

**Definition.** The **degrees of freedom** f are the independent ways a molecule can store energy (translational, rotational, vibrational coordinates).

**Key facts**
1. Monatomic: f = 3.
2. Diatomic (rigid, ordinary temperature): f = 5 (3 translational + 2 rotational).
3. Diatomic with vibration (high T): f = 7.
4. Non-linear polyatomic: f = 6 (3 + 3), plus vibrations.

**Common errors.** Counting 3 rotational degrees for a diatomic (only 2 are active).

### 9.8 Law of equipartition of energy (statement only) and application to specific heat capacities

**Definition.** In thermal equilibrium, the energy is shared equally, ½k_BT per molecule for each quadratic degree of freedom.

**Key facts**
1. Energy per mole U = (f/2)RT; C_v = (f/2)R; C_p = (f/2 + 1)R; γ = 1 + 2/f.
2. Monatomic: C_v = 3R/2, γ = 5/3 = 1.67. Diatomic: C_v = 5R/2, γ = 7/5 = 1.4.
3. Vibrational mode contributes two quadratic terms (kinetic + potential).

**Worked example.** Diatomic gas: C_p = 7R/2 = 29.1 J mol⁻¹ K⁻¹.

**Common errors.** Applying f = 5 for diatomic gases at very high temperature.

> **🧠 Mnemonic — γ for gases**
> **"3 gives 5/3, 5 gives 7/5, 6 gives 4/3"**
> f = 3 → γ = 5/3; f = 5 → γ = 7/5; f = 6 → γ = 4/3
> *Why it sticks:* γ = (f + 2)/f.

### 9.9 Mean free path

**Definition.** The **mean free path** λ is the average distance a molecule travels between successive collisions: λ = 1/(√2 π n d²) = k_BT/(√2 π d² P).

**Key facts**
1. n = number density; d = molecular diameter.
2. λ ∝ T/P; it decreases as pressure increases.
3. At room conditions for air λ ≈ 10⁻⁷ m (~10³ times the molecular diameter).

**Worked example.** Doubling the pressure at constant T halves λ.

**Common errors.** Omitting the √2 factor (from relative motion).

### 9.10 Avogadro's number

**Definition.** **Avogadro's number** N_A is the number of molecules in one mole of a substance: N_A = 6.022 × 10²³ mol⁻¹.

**Key facts**
1. Avogadro's law: equal volumes of all gases at the same T and P contain equal numbers of molecules.
2. k_B = R/N_A.
3. Number of molecules N = n N_A.

**Worked example.** 18 g water: n = 1, N = 6.022 × 10²³.

**Common errors.** Applying N_A to mass in kg instead of moles.

---

## Unit 10 — Oscillations and Waves

### 10.1 Periodic motion — time period, frequency, displacement as a function of time, periodic functions

**Definition.** **Periodic motion** repeats itself at regular intervals. **Time period** T is the shortest time for one complete repetition; **frequency** ν = 1/T.

**Key facts**
1. Units: T in s, ν in hertz (Hz = s⁻¹); angular frequency ω = 2πν = 2π/T.
2. A function f(t) is periodic if f(t + T) = f(t); sin ωt and cos ωt are the simplest periodic functions.
3. Any periodic function can be expressed as a sum of sines and cosines (Fourier).
4. **Oscillatory motion** is to-and-fro periodic motion about a mean position; all oscillations are periodic but not all periodic motions are oscillatory (e.g. uniform circular motion).

**Worked example.** A pendulum completes 30 oscillations in 60 s: T = 2 s, ν = 0.5 Hz, ω = π rad/s.

**Common errors.** Confusing frequency with angular frequency.

### 10.2 Simple harmonic motion

**Definition.** **SHM** is oscillatory motion in which the restoring force (or acceleration) is proportional to the displacement from the mean position and directed towards it: F = −kx; a = −ω²x.

**Key facts**
1. x(t) = A cos(ωt + φ), where A = amplitude, φ = initial phase.
2. v = −Aω sin(ωt + φ) = ±ω√(A² − x²); a = −ω²x.
3. v is maximum (Aω) at the mean position and zero at the extremes; a is maximum (ω²A) at the extremes.
4. ω = √(k/m); T = 2π√(m/k).
5. The period is independent of amplitude.

**Worked example.** A = 0.1 m, T = 2 s: ω = π; v_max = 0.314 m/s; a_max = π² × 0.1 = 0.987 m/s².

**Common errors.** Thinking acceleration is largest at the mean position.

### 10.3 Uniform circular motion and equations of motion of SHM

**Definition.** SHM is the projection of uniform circular motion on a diameter.

**Key facts**
1. A particle on a circle of radius A with angular speed ω has projection x = A cos(ωt + φ).
2. The speed v = ωA of the circular motion corresponds to the maximum speed of SHM.
3. Equation of motion: d²x/dt² + ω²x = 0.

**Worked example.** A reference circle of radius 5 cm at 2 rad/s: SHM amplitude 5 cm, T = π s.

**Common errors.** Confusing the reference-circle speed with the instantaneous SHM speed.

### 10.4 Phase

**Definition.** **Phase** is the argument (ωt + φ) of the sinusoidal function, specifying the state of oscillation at time t.

**Key facts**
1. φ is the initial phase (epoch).
2. Phase difference between two SHMs: Δφ; in phase when Δφ = 0, 2π; out of phase when Δφ = π.
3. Velocity leads displacement by π/2; acceleration is π out of phase with displacement.

**Worked example.** x = A sin(ωt) = A cos(ωt − π/2): initial phase −π/2.

**Common errors.** Mixing degrees and radians.

### 10.5 Oscillations of a loaded spring — restoring force and force constant

**Definition.** A mass m on a spring of force constant k oscillates with T = 2π√(m/k).

**Key facts**
1. Restoring force F = −kx; k in N m⁻¹.
2. Series: 1/k = 1/k₁ + 1/k₂; parallel: k = k₁ + k₂.
3. For a vertical spring, the equilibrium shifts by mg/k; T is unchanged.
4. Period does not depend on g.

**Worked example.** m = 0.5 kg, k = 200 N/m: T = 2π√(0.5/200) = 2π × 0.05 = 0.314 s.

**Common errors.** Using total length instead of extension.

### 10.6 Energy in SHM

**Definition.** Total mechanical energy of an SHM oscillator remains constant: E = ½kA².

**Key facts**
1. KE = ½mω²(A² − x²); PE = ½mω²x².
2. KE and PE oscillate at twice the frequency of x.
3. KE = PE at x = ±A/√2.
4. Average KE = average PE = ¼kA² over a period.

**Worked example.** k = 100 N/m, A = 0.2 m: E = ½ × 100 × 0.04 = 2 J.

**Common errors.** Saying that KE is maximum at the extremes.

### 10.7 Simple pendulum and derivation of its time period

**Definition.** A **simple pendulum** is a point mass suspended by an inextensible, massless string.

**Key facts**
1. For small angles (θ ≲ 10°), restoring torque −mgL sin θ ≈ −mgLθ.
2. Equation: d²θ/dt² = −(g/L)θ ⇒ ω² = g/L.
3. T = 2π√(L/g).
4. Second's pendulum: T = 2 s, length ≈ 0.994 m at g = 9.8.
5. T is independent of mass and amplitude (small), depends on L and g.
6. In an accelerating frame g → g_eff; in a lift with upward acceleration a, T = 2π√(L/(g + a)).

**Worked example.** L = 1 m, g = 9.8: T = 2π√(1/9.8) = 2.007 s.

**Common errors.** Believing T depends on the mass of the bob.

> **🧠 Mnemonic — periods in SHM**
> **"Spring: m over k; Pendulum: L over g"**
> T = 2π√(m/k) for the spring; T = 2π√(L/g) for the pendulum
> *Why it sticks:* the "inertia" (m or L) is on top and the "stiffness" (k or g) at the bottom.

### 10.8 Wave motion

**Definition.** A **wave** is a disturbance that travels through a medium (or space) carrying energy and momentum without bulk transport of matter.

**Key facts**
1. Mechanical waves need a medium; electromagnetic waves do not.
2. Basic relation v = νλ; ν depends on the source, v on the medium.
3. Wave number k = 2π/λ; angular frequency ω = 2πν.

**Worked example.** ν = 500 Hz, λ = 0.68 m: v = 340 m/s.

**Common errors.** Saying particles travel with the wave.

### 10.9 Transverse and longitudinal waves

**Definition.** In a **transverse wave** particle motion is perpendicular to the direction of propagation; in a **longitudinal wave** it is parallel to it.

**Key facts**
1. Transverse: crests and troughs; e.g. on a string, light; only in solids and on liquid surfaces (shear rigidity).
2. Longitudinal: compressions and rarefactions; e.g. sound in air; possible in all media.
3. Speed of transverse wave on a string v = √(T/μ); of sound in a fluid v = √(B/ρ); in a solid rod v = √(Y/ρ); Newton–Laplace in a gas v = √(γP/ρ).
4. Speed of sound in air at 0 °C ≈ 331 m/s.

**Worked example.** T = 100 N, μ = 0.01 kg/m: v = √10⁴ = 100 m/s.

**Common errors.** Using Newton's isothermal formula (without γ) for sound.

> **🧠 Mnemonic — wave types**
> **"T-perp, L-parallel"**
> Transverse — perpendicular to the direction of travel
> Longitudinal — parallel to the direction of travel
> *Why it sticks:* the "L" runs Along in a Line.

### 10.10 Speed of a travelling wave

**Definition.** The speed with which the wave pattern advances: v = νλ = ω/k.

**Key facts**
1. v = λ/T.
2. For a string v = √(T/μ).
3. Doppler shifts (not in this syllabus) are separate.

**Worked example.** y = 0.02 sin(10x − 200t) m: k = 10, ω = 200, v = ω/k = 20 m/s.

**Common errors.** Using the particle velocity as the wave speed.

### 10.11 Displacement relation for a progressive wave

**Definition.** A sinusoidal wave moving in +x: y(x, t) = a sin(kx − ωt + φ).

**Key facts**
1. a = amplitude, k = 2π/λ, ω = 2πν; wave in −x: sin(kx + ωt + φ).
2. Particle velocity ∂y/∂t = −aω cos(kx − ωt + φ); maximum aω.
3. Phase difference between two points Δx apart: Δφ = kΔx = 2πΔx/λ.
4. Phase difference for a time interval Δt: ωΔt.

**Worked example.** λ = 2 m: points 0.5 m apart have Δφ = 2π × 0.5/2 = π/2.

**Common errors.** Using the wrong sign for the direction.

### 10.12 Principle of superposition

**Definition.** When two or more waves overlap, the resultant displacement is the algebraic sum of individual displacements: y = y₁ + y₂ + …

**Key facts**
1. Basis of interference: constructive when Δφ = 2nπ, destructive when (2n+1)π.
2. Resultant amplitude A = √(a₁² + a₂² + 2a₁a₂ cos Δφ).
3. Valid for small amplitude waves in linear media.

**Worked example.** Two waves of equal amplitude a in phase give 2a; in antiphase 0.

**Common errors.** Believing energy is destroyed in destructive interference (it is redistributed).

### 10.13 Reflection of waves

**Definition.** A wave striking a boundary returns into the first medium.

**Key facts**
1. Reflection from a fixed (rigid) end: phase change π (crest returns as trough).
2. Reflection from a free end: no phase change.
3. Open end of an organ pipe reflects a compression as a rarefaction; closed end reflects it as a compression.
4. Angle of incidence equals angle of reflection.

**Worked example.** A pulse on a string tied to a wall returns inverted.

**Common errors.** Saying fixed-end reflection has no phase change.

### 10.14 Standing waves in strings and organ pipes

**Definition.** A **standing (stationary) wave** is formed by superposition of two identical waves travelling in opposite directions: y = 2a sin kx cos ωt.

**Key facts**
1. Nodes (zero amplitude) at kx = nπ; antinodes (maximum amplitude 2a) halfway; node–node spacing λ/2.
2. String fixed at both ends: ν_n = n v/2L = (n/2L)√(T/μ), n = 1, 2, 3, …
3. Open pipe: ν_n = n v/2L, n = 1, 2, 3, … (all harmonics).
4. Closed pipe: ν_n = (2n − 1)v/4L, i.e. odd harmonics only.
5. End correction for pipes: e = 0.6 r (open pipes, 1.2 r at both ends).

**Worked example.** String 1 m, T = 100 N, μ = 0.01: v = 100 m/s; ν₁ = 100/2 = 50 Hz.

**Common errors.** Assuming closed pipes also produce even harmonics.

### 10.15 Fundamental mode and harmonics

**Definition.** The lowest frequency possible in a system is the **fundamental** (first harmonic); higher modes are multiples (**harmonics**) or overtones.

**Key facts**
1. String and open pipe: ν, 2ν, 3ν, … (overtones are second, third harmonics etc.).
2. Closed pipe: ν, 3ν, 5ν, … (first overtone is the third harmonic).
3. For equal lengths, a closed pipe's fundamental is half that of an open pipe: v/4L vs v/2L.

**Worked example.** Open pipe of length 0.5 m, v = 340 m/s: ν₁ = 340 m/s ÷ 1 m = 340 Hz, harmonics 680, 1020 Hz. Closed pipe: 170, 510, 850 Hz.

**Common errors.** Calling the first overtone the first harmonic.

> **🧠 Mnemonic — pipe harmonics**
> **"Open = All, Closed = Odd"**
> Open pipe — all harmonics (1, 2, 3 …)
> Closed pipe — odd harmonics only (1, 3, 5 …)
> *Why it sticks:* "Open-All" and "Closed-Odd" share their initials.

### 10.16 Beats

**Definition.** **Beats** are the periodic variations in loudness heard when two waves of slightly different frequencies overlap.

**Key facts**
1. Beat frequency = |ν₁ − ν₂|.
2. Resultant: y = 2a cos[π(ν₁ − ν₂)t] sin[π(ν₁ + ν₂)t]; intensity maximum when the waves are in phase.
3. Audible if |ν₁ − ν₂| ≲ 10–12 Hz.
4. Used in tuning musical instruments.

**Worked example.** 256 Hz and 260 Hz tuning forks: 4 beats per second.

**Common errors.** Taking beat frequency as the sum or average.

---

## Practical — Physics (30 marks, 3 hours)

**Scheme.** Two experiments, one from each section (7 + 7); practical record (5); one activity (3); investigatory project (3); viva (5). The record must contain at least 8 experiments (4 per section), 6 activities (3 per section) and the project report.

**Section A experiments.** Measuring length with a Vernier callipers (diameter of a cylinder/sphere, dimensions of a cube) and a screw gauge (thickness of wire/sheet); using a spherometer; weighing with a beam balance; parallelogram law of vector addition; simple pendulum (dissipation of energy; T²–L graph) and second's pendulum; coefficient of friction; inclined-plane roller.

**Section B experiments.** Young's modulus of a wire; spring constant (loaded spring); Boyle's law; surface tension by capillary rise; viscosity by terminal velocity; cooling curve; specific heat by method of mixtures; two sonometer experiments; speed of sound by resonance tube.

**Key skills.**
1. **Least count** of Vernier = 1 MSD − 1 VSD; screw gauge LC = pitch/number of circular scale divisions. Correct for zero error: true reading = observed − zero error.
2. Take repeated readings, tabulate, compute mean and the percentage error.
3. Plot graphs with labelled axes, units and a best-fit line; use the slope to obtain the result.
4. **Worked example.** Screw gauge pitch 1 mm, 100 divisions: LC = 0.01 mm. Zero error +0.03 mm; reading 2.46 mm → true = 2.43 mm.

> ⚠️ Unverified — the syllabus names experiments in general terms; the exact list/wording of apparatus and activities follows the NCERT Laboratory Manual of Physics, Class XI, which should be consulted for procedure details.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the three older systems | CGS-FPS-MKS | C — centimetre, gram, second ; F — foot, pound, second ; M — metre, kilogram, second |
| 2 | seven SI base quantities | "Large Masses Take Courage To Make Light" | L — Length (metre) ; M — Mass (kilogram) ; T — Time (second) ; C — electric Current (ampere) ; T — Temperature (kelvin) ; M — amount of substance, Mole ; L — Luminous intensity (candela) |
| 3 | which zeros count | "Trapped zeros count, leading zeros flee" | Trapped (between non-zeros) — significant ; Leading — not significant ; Trailing after decimal — significant |
| 4 | error propagation | "Add for ± ; add the fractions for × ÷ ; multiply by the power" | ± — add absolute errors ; × ÷ — add relative errors ; power n — multiply relative error by n |
| 5 | dimensions of force, work, pressure | "F-ma, W-Fd, P-F/A" | F = ma → [M L T⁻²] ; W = F·d → [M L² T⁻²] ; P = F/A → [M L⁻¹ T⁻²] |
| 6 | the five kinematic variables (SUVAT) | SUVAT | S — displacement ; U — initial velocity ; V — final velocity ; A — acceleration ; T — time |
| 7 | which component takes cos | "Adjacent is cos, opposite is sin" | Component adjacent to the angle — A cos θ ; Component opposite to the angle — A sin θ |
| 8 | cyclic order of unit-vector cross products | "i-j-k, forward is plus" | i × j = k ; j × k = i ; k × i = j ; Reversing the order gives a minus sign. |
| 9 | projectile formulae | "T-H-R: Two sin, sin-squared by two, sin-two" | T = 2u sinθ / g ; H = u² sin²θ / 2g ; R = u² sin2θ / g |
| 10 | Newton's three laws | "I-F-R" | I — Inertia (first law) ; F — F = ma (second law) ; R — Reaction (third law) |
| 11 | conservative vs non-conservative forces | "GES conserve, FV waste" | G — Gravitational ; E — Electrostatic ; S — Spring (elastic) ; F — Friction (non-conservative) ; V — Viscous drag (non-conservative) |
| 12 | vertical circle speeds | "Top root-g-r, bottom root-5-g-r" | v_top(min) = √(gr) ; v_bottom(min) = √(5gr) ; Tension difference = 6mg |
| 13 | linear-to-rotational substitutions | "x θ, v ω, a α, m I, F τ, p L" | x → θ; v → ω; a → α; m → I; F → τ; p → L |
| 14 | moments of inertia fractions | "Ring 1, Disc ½, Solid sphere 2/5, Hollow sphere 2/3" | Ring MR²; Disc ½MR²; Solid sphere ⅖MR²; Hollow sphere ⅔MR²; Rod ML²/12 |
| 15 | Kepler's three laws | "O-A-P: Orbits, Areas, Periods" | 1 — Orbits are ellipses ; 2 — Areas swept equal in equal times ; 3 — Periods squared ∝ axes cubed |
| 16 | satellite energies | "K = −E, U = 2E" | K = +GMm/2r; U = −GMm/r; E = −GMm/2r |
| 17 | modes of heat transfer | "CCR: Contact, Currents, Rays" | C — Conduction (contact, particle to particle) ; C — Convection (currents in the fluid) ; R — Radiation (rays; no medium) |
| 18 | assumptions of kinetic theory | "MERCS: Many, Elastic, Random, Collisions only, Size negligible" | M — Many molecules ; E — Elastic collisions ; R — Random motion ; C — no forces except during Collisions ; S — Size negligible |
| 19 | γ for gases | "3 gives 5/3, 5 gives 7/5, 6 gives 4/3" | f = 3 → γ = 5/3; f = 5 → γ = 7/5; f = 6 → γ = 4/3 |
| 20 | periods in SHM | "Spring: m over k; Pendulum: L over g" | T = 2π√(m/k) for the spring; T = 2π√(L/g) for the pendulum |
| 21 | wave types | "T-perp, L-parallel" | Transverse — perpendicular to the direction of travel ; Longitudinal — parallel to the direction of travel |
| 22 | pipe harmonics | "Open = All, Closed = Odd" | Open pipe — all harmonics (1, 2, 3 …) ; Closed pipe — odd harmonics only (1, 3, 5 …) |

---

## Sources
- NCERT, *Physics Part I* and *Physics Part II*, Class XI (Meghalaya Edition, Laxmi Publications, Guwahati); NCERT *Laboratory Manual of Physics, Class XI*.
- CBSE Physics (Subject Code 042) Classes XI–XII curriculum 2026-27, as followed by MBOSE.
- Parent syllabus files: `../ML_Class-11_Science-PCM.md` §3.1 and `../ML_Class-11_Science-PCB.md` §3.2 (content verified equivalent: same ten units, same marks, same practical scheme).
