---
notes_for: school|CIE-India|Class-11
board: Cambridge International (CIE) via CIE-India
level: Class 11 (AS Level year)
subject: Mathematics (9709)
textbook: CUP Cambridge International AS & A Level Mathematics (Pure Mathematics 1, Mechanics, Probability & Statistics 1) - endorsed, none prescribed
session: 2026-27
mnemonic_count: 25
last_written: 2026-10-09
---

# CIE-India Class 11 — Mathematics (9709) AS: Complete Study Notes
*Based on the syllabus in `../CIE-India_Class-11_Science-PCM.md` (section 3.1) · Endorsed textbooks: CUP Cambridge International AS & A Level Mathematics series*

## How to use these notes
Three units: Pure Mathematics 1 (Paper 1), Mechanics (Paper 4), Probability & Statistics 1 (Paper 5). Each topic has Definition, Key facts, Rules, Worked example, Common errors and (where useful) a 🧠 mnemonic. Cambridge convention: g = 10 m/s² unless told otherwise; give non-exact answers to 3 significant figures, angles to 0.1°.

---

## Unit 1 — Pure Mathematics 1

### 1.1 Quadratics (completing the square, discriminant)

**Definition.** A **quadratic** is a polynomial ax² + bx + c with a ≠ 0. The **discriminant** is Δ = b² − 4ac.

**Key facts**
1. Completing the square: ax² + bx + c = a(x + b/2a)² + (c − b²/4a).
2. Vertex (turning point) at x = −b/2a; minimum if a > 0, maximum if a < 0.
3. Roots: x = [−b ± √(b² − 4ac)] / 2a.
4. Sum of roots = −b/a, product = c/a.

**Rules**
- Δ > 0: two distinct real roots (curve cuts x-axis twice). Δ = 0: one repeated root (curve touches the axis). Δ < 0: no real roots.
- Line y = mx + k meets a curve: substitute, get a quadratic; Δ > 0 intersects twice, Δ = 0 tangent, Δ < 0 misses.
- "Always positive" for all x: a > 0 and Δ < 0.

**Worked example.** (a) Write 2x² − 12x + 5 in the form a(x + p)² + q.
2x² − 12x + 5 = 2(x² − 6x) + 5 = 2[(x − 3)² − 9] + 5 = 2(x − 3)² − 13. Minimum value −13 at x = 3.
(b) Find k so that kx² + 4x + k = 0 has real roots: Δ = 16 − 4k² ≥ 0 so k² ≤ 4, hence −2 ≤ k ≤ 2 (and k ≠ 0 for a quadratic).
(c) Line y = 2x + c is tangent to y = x² − 2x + 5: x² − 2x + 5 = 2x + c gives x² − 4x + (5 − c) = 0; Δ = 16 − 4(5 − c) = 0 so c = 1.

**Common errors.** Forgetting to factor out a before completing the square; writing the vertex as x = +3 sign wrongly; solving k² ≤ 4 as k ≤ 2 only (must give both bounds); using Δ ≥ 0 when "distinct" roots are asked (needs Δ > 0).

> **🧠 Mnemonic — discriminant outcomes**
> **PZN = Pair, Zero-gap, Nil**
> P — Positive b² − 4ac: a Pair of real roots
> Z — Zero: roots collapse into a single repeated root (Zero gap between them)
> N — Negative: Nil real roots
> *Why it sticks:* three letters, three cases, always in order of Δ rising from negative to positive reversed.

### 1.2 Functions (domain/range, composition, inverse, transformations of graphs)

**Definition.** A **function** f assigns each x in its **domain** exactly one value f(x); the set of outputs is the **range**. A **composite** fg(x) means f(g(x)) (g first). The **inverse** f⁻¹ reverses f and exists only if f is one-one.

**Key facts**
1. Domain = allowed inputs (avoid ÷0, √ of negatives); range = resulting outputs.
2. fg means apply g first, then f. In general fg ≠ gf.
3. f⁻¹ is the reflection of f in the line y = x; domain of f⁻¹ = range of f, and range of f⁻¹ = domain of f.
4. ff⁻¹(x) = f⁻¹f(x) = x.
5. To make a many-one function one-one, restrict the domain (e.g. x² with x ≥ 0).

**Rules — transformations of y = f(x)**
- y = f(x) + a: translate up a. y = f(x + a): translate LEFT a (vector (−a, 0)).
- y = af(x): stretch parallel to y-axis, factor a. y = f(ax): stretch parallel to x-axis, factor 1/a.
- y = −f(x): reflect in x-axis. y = f(−x): reflect in y-axis.

**Worked example.** f(x) = 2x + 3 (x ∈ ℝ), g(x) = x² (x ∈ ℝ).
fg(x) = f(x²) = 2x² + 3. gf(x) = (2x + 3)². f⁻¹: y = 2x + 3, x = (y − 3)/2, so f⁻¹(x) = (x − 3)/2.
Second: h(x) = (x − 2)² + 1 for x ≥ 2. Range h ≥ 1. Inverse: y = (x − 2)² + 1, x − 2 = √(y − 1) (positive since x ≥ 2), so h⁻¹(x) = 2 + √(x − 1), domain x ≥ 1.
Transformation: y = f(x) = x² becomes y = (x − 3)² + 4 by translation 3 right and 4 up.

**Common errors.** Reading fg as "f first"; moving f(x + 3) to the right (it moves LEFT); giving the inverse the wrong domain; picking ± when the restricted domain fixes the sign.

> **🧠 Mnemonic — transformations**
> **IIOO: Inside Inverts, Outside Obeys**
> I — Inside the bracket (x-changes): do the opposite (x + a moves left; f(2x) halves widths)
> I — Inside affects the x-direction (horizontal)
> O — Outside the bracket (y-changes): do exactly what it says (+a up, ×a taller)
> O — Outside affects the y-direction (vertical)
> *Why it sticks:* "inside" things are sneaky and backwards; "outside" things behave.

### 1.3 Coordinate geometry (straight line, circle equations)

**Definition.** Coordinate geometry describes lines and circles by equations in x and y. A **circle** is the set of points a fixed distance r (radius) from a fixed centre.

**Key facts**
1. Gradient m = (y₂ − y₁)/(x₂ − x₁); midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2); distance = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Parallel lines: m₁ = m₂. Perpendicular lines: m₁m₂ = −1.
3. A tangent to a circle is perpendicular to the radius at the point of contact.
4. The perpendicular from the centre to a chord bisects the chord. Angle in a semicircle = 90°.

**Rules**
- Line: y − y₁ = m(x − x₁); or y = mx + c.
- Circle: (x − a)² + (y − b)² = r², centre (a, b).
- Expanded: x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f), r² = g² + f² − c.
- Line meets circle: substitute, use the discriminant (tangent when Δ = 0).

**Worked example.** Circle x² + y² − 6x + 4y − 12 = 0. Complete squares: (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25; centre (3, −2), r = 5. Check (6, 2): 36 + 4 − 36 + 8 − 12 = 0, so on circle. Radius gradient = (2 − (−2))/(6 − 3) = 4/3; tangent gradient = −3/4. Tangent: y − 2 = −¾(x − 6) so 4y − 8 = −3x + 18, i.e. 3x + 4y = 26.

**Common errors.** Reading the centre as (+3, +2) from (x − 3)² + (y + 2)²; using r² as r; taking the perpendicular gradient as the plain negative rather than the negative reciprocal.

> **🧠 Mnemonic — circle centre signs**
> **"Brackets Lie"**
> B — Bracket sign is opposite to the centre coordinate: (x − 3) means centre x = +3
> L — Expanded form: centre is (−g, −f), the Lie flips again
> *Why it sticks:* the bracket "lies" about the sign; always flip it.

### 1.4 Circular measure (radians, arc length, sector area)

**Definition.** One **radian** is the angle subtended at the centre by an arc equal in length to the radius. π rad = 180°.

**Key facts**
1. Degrees to radians: multiply by π/180; radians to degrees: multiply by 180/π.
2. Common: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 120° = 2π/3, 180° = π, 360° = 2π.
3. Formulae valid only with θ in radians.

**Rules**
- Arc length s = rθ.
- Sector area A = ½r²θ.
- Segment area = ½r²(θ − sin θ).
- Perimeter of a sector = 2r + rθ.

**Worked example.** (a) r = 8 cm, θ = 0.7 rad: s = 8 × 0.7 = 5.6 cm; A = ½ × 64 × 0.7 = 22.4 cm².
(b) A sector has perimeter 20 cm and radius 5 cm. Arc = 20 − 10 = 10, so θ = 10/5 = 2 rad; area = ½ × 25 × 2 = 25 cm².
(c) Segment for r = 6, θ = π/3: ½ × 36 × (1.0472 − 0.8660) = 18 × 0.1812 = 3.26 cm².

**Common errors.** Calculator left in degree mode; forgetting the two radii in the perimeter of a sector; using s = rθ with θ in degrees.

> **🧠 Mnemonic — sector formulae**
> **"S = Rθ; A = Half R-squared θ"**
> S — Sir (arc length S)
> R — Rides (equals r)
> θ — Theta, times the angle
> A — Area is Half r-squared θ (like the triangle's ½ base × height)
> *Why it sticks:* area carries the ½ and the square, arc length is bare.

### 1.5 Trigonometry (sine/cosine/tangent graphs, identities sin²+cos²=1, tan=sin/cos, equations)

**Definition.** For an angle θ in standard position, sin θ, cos θ and tan θ = sin θ / cos θ are defined from the unit circle (y, x and y/x of the point at angle θ).

**Key facts**
1. y = sin x: period 360° (2π), range [−1, 1]. y = cos x: same period, range [−1, 1]. y = tan x: period 180° (π), range ℝ, asymptotes at x = 90°, 270°, …
2. Exact values: sin 30° = ½, cos 30° = √3/2, tan 30° = 1/√3; sin 45° = cos 45° = 1/√2, tan 45° = 1; sin 60° = √3/2, cos 60° = ½, tan 60° = √3.
3. sin(180° − x) = sin x; cos(360° − x) = cos x; tan(180° + x) = tan x; sin(−x) = −sin x; cos(−x) = cos x.
4. y = a sin(bx) has amplitude a, period 360°/b.

**Rules**
- sin²θ + cos²θ ≡ 1; tan θ ≡ sin θ / cos θ.
- Solving: find the principal value, then use symmetry (sin: x and 180° − x; cos: x and 360° − x; tan: x and x + 180°) and add periods within the stated interval.
- For sin(kx) = c, solve kx over the enlarged interval, then divide by k.

**Worked example.** (a) Solve 2sin²x + cos x = 1, 0° ≤ x ≤ 360°. Replace sin²x = 1 − cos²x: 2 − 2cos²x + cos x = 1, so 2cos²x − cos x − 1 = 0 = (2cos x + 1)(cos x − 1). cos x = −½: x = 120°, 240°. cos x = 1: x = 0°, 360°. Solutions: 0°, 120°, 240°, 360°.
(b) Solve tan 2x = 1, 0° ≤ x ≤ 180°. 2x in [0°, 360°]: 2x = 45°, 225°; x = 22.5°, 112.5°.
(c) Prove (1 − cos²θ)/ (cos θ) ≡ sin θ tan θ: LHS = sin²θ/cos θ = sin θ · (sin θ/cos θ) = sin θ tan θ. ✓

**Common errors.** Dividing both sides by sin x (loses the solutions where sin x = 0) instead of factorising; missing the second solution; not extending the interval when solving sin 2x; squaring wrongly: sin²x means (sin x)².

> **🧠 Mnemonic — signs by quadrant (CAST)**
> **ASTC — "Add Sugar To Coffee"**
> A — All positive in quadrant 1 (0°–90°)
> S — Sine positive in quadrant 2 (90°–180°)
> T — Tangent positive in quadrant 3 (180°–270°)
> C — Cosine positive in quadrant 4 (270°–360°)
> *Why it sticks:* go anticlockwise from the top right: Add, Sugar, To, Coffee.

> **🧠 Mnemonic — ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant used worldwide.

### 1.6 Series (binomial expansion for positive integer n, arithmetic and geometric progressions, sum to infinity)

**Definition.** A **series** is a sum of terms of a sequence. An **arithmetic progression (AP)** has constant common difference d; a **geometric progression (GP)** has constant common ratio r.

**Key facts**
1. Binomial: (a + b)ⁿ = aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + bⁿ, n a positive integer; n + 1 terms.
2. ⁿCᵣ = n! / [r!(n − r)!]; symmetric ⁿCᵣ = ⁿCₙ₋ᵣ; Pascal rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1.
3. General term (r + 1)th: ⁿCᵣ aⁿ⁻ʳ bʳ.
4. AP: uₙ = a + (n − 1)d. GP: uₙ = arⁿ⁻¹.

**Rules**
- AP sum: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), l = last term.
- GP sum: Sₙ = a(1 − rⁿ)/(1 − r) (r ≠ 1) = a(rⁿ − 1)/(r − 1).
- Sum to infinity: S∞ = a/(1 − r), valid ONLY if |r| < 1 (the series converges).
- Three numbers in GP: middle² = product of the outer two.

**Worked example.** (a) Coefficient of x³ in (2 + 3x)⁵ = ⁵C₃ · 2² · 3³ = 10 × 4 × 27 = 1080.
(b) AP with 3rd term 11 and 7th term 23: 4d = 12, d = 3, a = 11 − 6 = 5. S₂₀ = 10[10 + 57] = 670.
(c) GP with first term 8 and S∞ = 32: 8/(1 − r) = 32 so 1 − r = ¼ and r = ¾. Fourth term = 8 × (¾)³ = 27/8 = 3.375.
(d) (1 + 2x)⁴ = 1 + 4(2x) + 6(2x)² + 4(2x)³ + (2x)⁴ = 1 + 8x + 24x² + 32x³ + 16x⁴.

**Common errors.** Forgetting to raise the coefficient 3 to the power too (3x)³; using S∞ when |r| ≥ 1; confusing n and r in uₙ = ar^(n−1); mixing up the AP and GP sum formulae.

> **🧠 Mnemonic — binomial expansion pattern**
> **"Down, Up, Sum n"**
> D — Powers of the first term go Down from n to 0
> U — Powers of the second term go Up from 0 to n
> S — the powers in each term Sum to n
> *Why it sticks:* a quick self-check on every term.

> **🧠 Mnemonic — S∞**
> **"First over One-minus-ratio"**
> F — First term a on top
> O — Over
> M — Minus: 1 − r underneath, with |r| < 1
> *Why it sticks:* a/(1 − r) is spoken straight off the phrase.

### 1.7 Differentiation (gradients, tangents/normals, stationary points, rates of change)

**Definition.** The **derivative** dy/dx is the gradient of the tangent to the curve y = f(x) at a point; the instantaneous rate of change of y with respect to x.

**Key facts**
1. d/dx (axⁿ) = naxⁿ⁻¹ for any rational n; derivative of a constant = 0.
2. Chain rule: dy/dx = dy/du × du/dx. E.g. d/dx (ax + b)ⁿ = na(ax + b)ⁿ⁻¹.
3. Stationary point: dy/dx = 0. Increasing where dy/dx > 0; decreasing where dy/dx < 0.
4. Second derivative d²y/dx²: > 0 minimum, < 0 maximum (if = 0, test the sign of dy/dx either side).
5. Rates: dy/dt = dy/dx × dx/dt.
6. Product and quotient rules are Pure 3 content, not P1.

**Rules**
- Tangent at (x₁, y₁): y − y₁ = m(x − x₁), m = dy/dx at x₁.
- Normal: perpendicular to the tangent, gradient −1/m.
- Optimisation: express the quantity in one variable, set derivative to 0, confirm max/min.

**Worked example.** (a) y = x³ − 6x² + 9x + 1. dy/dx = 3x² − 12x + 9 = 3(x − 1)(x − 3). Stationary at x = 1 (y = 5) and x = 3 (y = 1). d²y/dx² = 6x − 12: at x = 1, −6 < 0 so maximum (1, 5); at x = 3, +6 > 0 so minimum (3, 1).
(b) Tangent and normal to y = x² − 3x + 2 at x = 3: y = 2, m = 2x − 3 = 3. Tangent: y − 2 = 3(x − 3), i.e. y = 3x − 7. Normal: y − 2 = −⅓(x − 3), i.e. x + 3y = 9.
(c) Square of side x cm increases with dx/dt = 0.2 cm/s. A = x², dA/dt = 2x · 0.2. When x = 5: dA/dt = 2 cm²/s.
(d) y = (3x − 1)⁴: dy/dx = 4 · 3 · (3x − 1)³ = 12(3x − 1)³.

**Common errors.** Forgetting the inner derivative (the "3" in the chain rule); stating nature of a stationary point without checking; using the tangent gradient for the normal; not rewriting 1/x² or √x as powers before differentiating.

> **🧠 Mnemonic — power rule**
> **"Bring down, Take one"**
> B — Bring the power down in front as a multiplier
> T — Take one off the power
> *Why it sticks:* two actions, done in that order.

> **🧠 Mnemonic — nature of stationary points**
> **"Positive Pit, Negative Peak"**
> P — Positive d²y/dx² gives a Pit (minimum, a smile)
> N — Negative d²y/dx² gives a Peak (maximum, a frown)
> *Why it sticks:* the sign matches the face shape: smile = positive.

### 1.8 Integration (indefinite/definite, areas under and between curves, volumes of revolution about x/y axes)

**Definition.** **Integration** is the reverse of differentiation. The **definite integral** ∫ₐᵇ f(x) dx gives the signed area between the curve, the x-axis and the lines x = a, x = b.

**Key facts**
1. ∫xⁿ dx = xⁿ⁺¹/(n + 1) + c, n ≠ −1. Always add + c for indefinite integrals.
2. ∫(ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + c.
3. Area below the x-axis counts negative; split the integral at the roots to find total area.
4. A given point on a curve fixes c.

**Rules**
- Area under y = f(x) from a to b: ∫ₐᵇ y dx.
- Area between curves (top y₁, bottom y₂): ∫ₐᵇ (y₁ − y₂) dx. Area right of a curve versus the y-axis: ∫ x dy.
- Volume about the x-axis: V = π ∫ₐᵇ y² dx.
- Volume about the y-axis: V = π ∫ x² dy (between the y-limits c and d).

**Worked example.** (a) dy/dx = 6x − 2 through (1, 3): y = 3x² − 2x + c; 3 − 2 + c = 3 so c = 2, y = 3x² − 2x + 2.
(b) Area between y = x² and y = 2x: intersect at x = 0, 2. ∫₀² (2x − x²) dx = [x² − x³/3]₀² = 4 − 8/3 = 4/3.
(c) y = √x, x from 0 to 4, rotated about the x-axis: V = π ∫₀⁴ x dx = π [x²/2]₀⁴ = 8π.
(d) y = x², y from 0 to 4, rotated about the y-axis: V = π ∫₀⁴ y dy = π [y²/2]₀⁴ = 8π.

**Common errors.** Omitting + c; integrating (ax + b)ⁿ without dividing by a; squaring y after integrating rather than before (y² must be expanded first); using x² dy without rewriting x² in terms of y.

> **🧠 Mnemonic — power integration**
> **"Add one, Divide by it"**
> A — Add one to the power
> D — Divide by the new power
> *Why it sticks:* the exact reverse of "bring down, take one".

> **🧠 Mnemonic — volumes of revolution**
> **"Spin about X: π y² dx. Spin about Y: π x² dy" — Square the Other**
> S — Square the OTHER letter (not the axis you spin about)
> O — about x-axis, square y; about y-axis, square x
> *Why it sticks:* the integration variable matches the axis, the squared one does not.

---

## Unit 2 — Mechanics

### 2.1 Forces and equilibrium (resolution, friction, limiting equilibrium)

**Definition.** A **force** is a push or pull measured in newtons (N). A particle is in **equilibrium** when the resultant force on it is zero. **Friction** F is the force opposing (tendency of) sliding between rough surfaces; **normal reaction** R acts perpendicular to the surface.

**Key facts**
1. Weight W = mg (g = 10 m/s²), acting vertically down.
2. A force F at angle θ to a direction has component F cos θ along it and F sin θ perpendicular to it.
3. In equilibrium: sum of components in any two perpendicular directions = 0.
4. Friction F ≤ μR. In **limiting equilibrium** (on the point of slipping) F = μR; μ = coefficient of friction.
5. Smooth surface: no friction. A light object has negligible weight.
6. On a rough plane inclined at angle α in limiting equilibrium, μ = tan α.

**Rules**
- Resolve horizontally and vertically (or parallel and perpendicular to a slope).
- On a slope: weight components mg sin α down the slope, mg cos α into the slope; R = mg cos α (no other perpendicular forces).
- Triangle of forces: three forces in equilibrium form a closed triangle.
- Moving friction: F = μR (always when sliding).

**Worked example.** A 5 kg block (weight 50 N) on a rough horizontal table is pulled by a rope at 30° above horizontal with tension 20 N, just about to slip. Vertical: R + 20 sin 30° = 50 gives R = 40 N. Horizontal: F = 20 cos 30° = 17.32 N. Limiting: μ = F/R = 17.32/40 = 0.433.
Second: three forces on a particle: 8 N east, 6 N north, and P. The resultant of the two is 10 N (√(64 + 36)) at tan⁻¹(6/8) = 36.9° north of east, so for equilibrium P = 10 N pointing 36.9° south of west.

**Common errors.** Using R = mg on a slope or when a rope has a vertical component; using F = μR when the body is not limiting; mixing sin and cos on slopes (the slope component of weight is mg SIN α); drawing friction in the wrong direction.

> **🧠 Mnemonic — procedure**
> **"DLR: Draw, Label, Resolve"**
> D — Draw a clear force diagram
> L — Label every force with size and direction
> R — Resolve into two perpendicular directions and set sums to zero
> *Why it sticks:* skipping the diagram is the commonest source of lost marks.

### 2.2 Kinematics of motion in a straight line (displacement/velocity/acceleration graphs, constant-acceleration formulae, calculus-based kinematics)

**Definition.** **Displacement** s (vector, m), **velocity** v = rate of change of displacement (m/s), **acceleration** a = rate of change of velocity (m/s²). **Speed** and **distance** are the scalar equivalents.

**Key facts**
1. Displacement–time graph: gradient = velocity. Velocity–time graph: gradient = acceleration; area under graph = displacement (area above minus area below axis); total distance uses areas as positive.
2. Free fall under gravity: a = g = 10 m/s² downward (take sign carefully).
3. Constant acceleration only for SUVAT: s displacement, u initial velocity, v final velocity, a acceleration, t time.

**Rules**
- v = u + at
- s = ut + ½at²
- v² = u² + 2as
- s = ½(u + v)t
- s = vt − ½at²
- Calculus (variable acceleration): v = ds/dt, a = dv/dt = d²s/dt²; s = ∫v dt, v = ∫a dt (use known conditions to find c).
- Particle at instantaneous rest: v = 0. Change of direction: v changes sign.

**Worked example.** (a) A car starts at 5 m/s, accelerates at 2 m/s² for 6 s: v = 5 + 12 = 17 m/s; s = 5(6) + ½(2)(36) = 66 m.
(b) A ball is thrown up at 20 m/s. Greatest height: v = 0, 0 = 400 − 20s so s = 20 m (taking up as positive, a = −10: 0 = 400 + 2(−10)s). Time to return: s = 0 = 20t − 5t² gives t = 4 s.
(c) v = 3t² − 12t + 9 (m/s), s = 0 at t = 0. a = 6t − 12. Rest when 3(t − 1)(t − 3) = 0, t = 1 and 3. s = t³ − 6t² + 9t. At t = 1, s = 4; at t = 3, s = 0. Distance in first 3 s = 4 + 4 = 8 m (goes out to 4 m then returns).

**Common errors.** Using SUVAT when acceleration varies; sign mix-ups with upward/downward; confusing displacement with distance when velocity changes sign; forgetting + c.

> **🧠 Mnemonic — SUVAT: pick the formula by the missing variable**
> **"Five letters, five formulae, each hides one"**
> v = u + at — no s
> s = ut + ½at² — no v
> v² = u² + 2as — no t
> s = ½(u + v)t — no a
> s = vt − ½at² — no u
> *Why it sticks:* list your knowns, spot the unknown, choose the formula missing the other letter.

### 2.3 Momentum (conservation, direct impacts)

> ⚠️ Unverified — the current Cambridge 9709 Mechanics (Paper 4) specification may place momentum outside the AS core (it appeared in older versions); the notes below follow the syllabus file as written. Coefficient of restitution is not included here.

**Definition.** **Momentum** p = mv (kg m/s), a vector. An **impulse** is force × time, equal to the change in momentum. A **direct impact** is a collision along the line of centres of two bodies moving on one straight line.

**Key facts**
1. Principle of conservation of linear momentum: if no external force acts along the line, total momentum before = total momentum after.
2. Kinetic energy is not necessarily conserved (collisions are generally inelastic); it is conserved only in an elastic collision.
3. If the bodies move off together (coalesce), they share one final velocity.

**Rules**
- m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (choose a positive direction; velocities carry signs).
- Coalescence: m₁u₁ + m₂u₂ = (m₁ + m₂)v.
- Impulse = mv − mu = Ft.

**Worked example.** (a) 3 kg at 4 m/s hits 2 kg at rest and they coalesce: 12 + 0 = 5v, v = 2.4 m/s.
(b) 2 kg moving at +6 m/s collides with 3 kg moving at −2 m/s; after impact the 2 kg moves at −1 m/s: 12 − 6 = −2 + 3v, so 3v = 8 and v = 8/3 = 2.67 m/s. Loss of KE: before ½(2)(36) + ½(3)(4) = 42 J; after ½(2)(1) + ½(3)(64/9) = 1 + 10.67 = 11.67 J, loss 30.3 J.

**Common errors.** Forgetting that velocity opposite to the chosen direction is negative; assuming KE is conserved; adding momenta of the wrong objects.

> **🧠 Mnemonic — conservation**
> **"Before = After, Mind the Sign"**
> B — total momentum Before
> A — equals total momentum After
> S — Signs matter: pick a positive direction first
> *Why it sticks:* a single equation line and one check.

### 2.4 Newton's laws of motion (connected particles, pulleys, inclined planes)

**Definition.** Newton's first law: a body stays at rest or in uniform motion unless a resultant force acts. Second law: resultant force F = ma. Third law: every action has an equal and opposite reaction.

**Key facts**
1. Light inextensible string: tension is the same throughout (over a smooth pulley) and connected particles share the same acceleration magnitude.
2. Weight on a slope: mg sin α along, mg cos α perpendicular. Smooth slope: a = g sin α.
3. Rough slope, sliding down: a = g(sin α − μ cos α).
4. Connected particles: write F = ma for each separately, then solve simultaneously (or treat the system as one when no internal forces are needed).

**Rules**
- Resultant force in direction of motion = ma.
- Vertical lift: T − mg = ma (acceleration upward).
- Limiting friction when sliding: F = μR.

**Worked example.** (a) Particles of 3 kg and 5 kg hang over a smooth light pulley. Heavier moves down: 5g − T = 5a; T − 3g = 3a. Adding: 2g = 8a so a = 2.5 m/s². T = 3(10 + 2.5) = 37.5 N.
(b) 2 kg on a smooth slope at 30° released from rest: 2g sin 30 = 2a gives a = 5 m/s².
(c) 4 kg sliding down a rough 30° slope with μ = 0.2: R = 40 cos 30 = 34.64; F = 6.93; 40 sin 30 − 6.93 = 4a; 13.07 = 4a, a = 3.27 m/s².
(d) Truck of 800 kg pulls a 200 kg trailer at a = 0.5 m/s² with resistances 400 N and 100 N: Driving force D − 500 = 1000 × 0.5 so D = 1000 N; tension in the tow bar: T − 100 = 200 × 0.5 so T = 200 N.

**Common errors.** Using the same tension for particles on different strings; forgetting that heavier mass moves down; wrong sign of acceleration in a connected system; omitting friction's direction.

> **🧠 Mnemonic — method for F = ma problems**
> **"Diagrams Lead to Right Answers"**
> D — Draw each particle separately
> L — Label forces and acceleration direction
> R — Resolve along the motion
> A — Apply F = ma
> *Why it sticks:* a four-step routine for every connected-particle question.

### 2.5 Energy, work and power (work–energy principle, conservation of energy, power as rate of working)

**Definition.** **Work done** by a force = force × distance moved in the direction of the force (joules). **Power** is the rate of doing work (watts).

**Key facts**
1. Work W = Fd cos θ, θ the angle between force and displacement.
2. Kinetic energy KE = ½mv². Gravitational potential energy PE = mgh.
3. Work–energy principle: work done by driving forces − work done against resistances = change in KE + change in PE.
4. Conservation of energy: with no resistance (smooth), KE + PE is constant.
5. Power P = work/time = Fv (F driving force, v velocity). 1 kW = 1000 W.

**Rules**
- Constant speed on level ground: driving force = resistance, so P = Rv.
- Accelerating: F − R = ma, with F = P/v.
- Up a slope at constant speed: F = R + mg sin α.

**Worked example.** (a) 2 kg dropped from 5 m: mgh = ½mv², v² = 2gh = 100 so v = 10 m/s.
(b) 3 kg slides 4 m down a rough 30° slope from rest, friction constant 6 N: PE lost = 3 × 10 × 4 sin 30 = 60 J; work against friction = 6 × 4 = 24 J; KE gained = 36 J = ½(3)v², so v² = 24 and v = 4.90 m/s.
(c) A 1000 kg car, power 20 kW, at 20 m/s: F = P/v = 1000 N. Resistance 800 N at 10 m/s: F = 2000 N, 2000 − 800 = 1000a, a = 1.2 m/s².

**Common errors.** Using cos θ with the wrong angle; forgetting the vertical height h (not the slope length) in PE; using kW instead of W in P = Fv; omitting friction work in the energy equation.

> **🧠 Mnemonic — energy formulae**
> **"KE half-m-v-squared; PE em-gee-aitch; Power Fast Vehicle"**
> KE — ½mv²
> PE — mgh
> P — Power
> F — equals Force
> V — times Velocity
> *Why it sticks:* P = Fv reads "Pretty Fast Vehicles".

---

## Unit 3 — Probability & Statistics 1

### 3.1 Representation of data (stem-and-leaf, box-and-whisker, histograms, cumulative frequency; mean/median/mode, standard deviation)

**Definition.** Data are summarised by **averages** (mean, median, mode) and **spread** (range, interquartile range, standard deviation). Standard deviation σ is the square root of the variance, the mean squared deviation from the mean.

**Key facts**
1. Mean = Σx/n (ungrouped), Σfx/Σf (frequency table; grouped data use class mid-points). Median = middle value; Mode = most frequent (modal class if grouped).
2. Stem-and-leaf: sort leaves, include a key (e.g. 3 | 4 means 34); back-to-back for two sets.
3. Box-and-whisker: five numbers - minimum, Q1, median, Q3, maximum. IQR = Q3 − Q1.
4. Histogram: unequal widths use **frequency density** = frequency / class width; area of bar ∝ frequency.
5. Cumulative frequency: plot against UPPER class boundaries; read median at n/2, Q1 at n/4, Q3 at 3n/4.
6. Outliers are not required in the AS content for box plots here (in some papers, a value is an outlier beyond 1.5 × IQR; apply only if the question states it).

**Rules**
- Variance = Σx²/n − (mean)²; or Σ(x − mean)²/n. σ = √variance. With frequencies: Σfx²/Σf − (mean)².
- Coding y = ax + b: mean_y = a(mean_x) + b; σ_y = |a| σ_x.
- Compare two sets: one average (mean or median) and one spread (σ or IQR).

**Worked example.** (a) Data 2, 4, 4, 6, 9: mean = 25/5 = 5; Σx² = 4 + 16 + 16 + 36 + 81 = 153; variance = 153/5 − 25 = 5.6; σ = 2.37.
(b) Histogram: class 10–20 with frequency 30 has FD = 30/10 = 3; class 20–40 with frequency 50 has FD = 50/20 = 2.5.
(c) Cumulative frequency total 80: median at the 40th value, Q1 at the 20th, Q3 at the 60th; IQR = Q3 − Q1 read from the curve.
(d) Mean 12, σ = 3; coded y = 2x − 1: mean = 23, σ = 6.

**Common errors.** Plotting cumulative frequency at class mid-points; using frequency instead of frequency density on a histogram's vertical axis; using variance in place of standard deviation; forgetting to subtract the mean² before taking the root; applying "+ b" to the standard deviation.

> **🧠 Mnemonic — five-number summary**
> **"Many Quiet Monkeys Quietly Munch"**
> M — Minimum
> Q — Q1 (lower quartile)
> M — Median
> Q — Q3 (upper quartile)
> M — Maximum
> *Why it sticks:* the box plot reads left to right in that order.

> **🧠 Mnemonic — averages**
> **"Mean = Average, Median = Middle, Mode = Most"**
> *Why it sticks:* all three start with M and each second word hints at the meaning.

### 3.2 Permutations and combinations

**Definition.** A **permutation** is an ordered arrangement; a **combination** is an unordered selection. n! = n(n − 1)…1, with 0! = 1.

**Key facts**
1. Arrangements of n distinct items in a line: n!.
2. With repeated items: n!/(p! q! …) where p, q… are the repeat counts.
3. Rule of products: independent stages multiply; alternatives add.
4. ⁿCᵣ = ⁿCₙ₋ᵣ.

**Rules**
- ⁿPᵣ = n!/(n − r)! (r from n, order matters).
- ⁿCᵣ = n!/[r!(n − r)!] (order irrelevant).
- Items together: treat as one block, then multiply by the internal arrangements.
- Not together: total − together; or place others first and slot into gaps.
- "At least" selections: use complement (total − none unwanted).

**Worked example.** (a) Letters of BANANA: 6!/(3! 2!) = 60.
(b) Team of 5 from 6 men and 4 women, at least 2 women: ¹⁰C₅ = 252; subtract 0 women (⁶C₅ = 6) and 1 woman (⁴C₁ · ⁶C₄ = 4 × 15 = 60): 252 − 66 = 186.
(c) 5 people in a line with A and B together: 4! × 2 = 48; not together: 120 − 48 = 72.
(d) Four-digit numbers from 1–5, no repeats, even: last digit 2 or 4 (2 ways), then ⁴P₃ = 24: 48.

**Common errors.** Counting order when it does not matter (or vice versa); forgetting the internal arrangements of the block; not dividing for identical items; counting "at least" cases individually and missing one.

> **🧠 Mnemonic — P versus C**
> **"P = Position, C = Committee"**
> P — Permutation: Position/President, order matters
> C — Combination: Committee, order does not matter
> *Why it sticks:* a committee has no ranking, a podium does.

### 3.3 Probability (addition/multiplication rules, conditional probability, independence)

**Definition.** The **probability** of an event A, P(A), is a number from 0 to 1. Events are **mutually exclusive** if they cannot both occur; **independent** if one occurring does not change the probability of the other.

**Key facts**
1. P(A') = 1 − P(A).
2. Mutually exclusive: P(A ∩ B) = 0. Independent: P(A ∩ B) = P(A)P(B). The two ideas are different.
3. Sampling without replacement gives dependent events.
4. Tree diagrams: multiply along branches, add across branches.

**Rules**
- Addition: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- Multiplication: P(A ∩ B) = P(A | B) P(B).
- Conditional: P(A | B) = P(A ∩ B) / P(B).
- Test of independence: P(A | B) = P(A), equivalently P(A ∩ B) = P(A)P(B).

**Worked example.** (a) Bag with 5 red and 3 blue; two drawn without replacement. P(both red) = 5/8 × 4/7 = 5/14. P(second red given first blue) = 5/7.
(b) P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2: 0.4 × 0.5 = 0.2, so independent; P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7.
(c) P(rain) = 0.3; if rain, P(late) = 0.6; if no rain, P(late) = 0.1. P(late) = 0.3 × 0.6 + 0.7 × 0.1 = 0.25. P(rain | late) = 0.18/0.25 = 0.72.

**Common errors.** Treating "mutually exclusive" as "independent"; forgetting to subtract P(A ∩ B); not updating the denominators when there is no replacement; dividing by the wrong event in conditional probability.

> **🧠 Mnemonic — and/or**
> **"AND multiplies, OR adds (minus the overlap)"**
> A — AND: multiply along branches
> O — OR: add across branches, subtract the overlap if not exclusive
> *Why it sticks:* two words, two operations.

### 3.4 Discrete random variables (probability distributions, E(X), Var(X))

**Definition.** A **discrete random variable** X takes separate values x with probabilities P(X = x). The list of values and probabilities is its **probability distribution**.

**Key facts**
1. ΣP(X = x) = 1, each probability between 0 and 1.
2. E(X) = Σ xP(X = x), the mean (long-run average).
3. Var(X) = E(X²) − [E(X)]²; standard deviation = √Var(X).
4. E(aX + b) = aE(X) + b; Var(aX + b) = a²Var(X).

**Rules**
- E(X²) = Σ x² P(X = x).
- Use ΣP = 1 to find an unknown constant.
- Expected value of a function: E(g(X)) = Σ g(x) P(X = x).

**Worked example.** X takes 1, 2, 3, 4 with P = k, 2k, 3k, 4k. 10k = 1 so k = 0.1. E(X) = 0.1 + 0.4 + 0.9 + 1.6 = 3.0. E(X²) = 0.1 + 0.8 + 2.7 + 6.4 = 10. Var(X) = 10 − 9 = 1. E(2X + 1) = 7; Var(2X + 1) = 4.

**Common errors.** Forgetting to subtract the square of the mean; applying a (not a²) to the variance; adding b to the variance; presenting probabilities that do not sum to 1.

> **🧠 Mnemonic — variance**
> **"Mean of squares minus Square of mean"**
> M — Mean of the squares, E(X²)
> S — minus the Square of the mean, [E(X)]²
> *Why it sticks:* it is the same pattern as the data formula Σx²/n − mean².

### 3.5 The binomial and geometric distributions

**Definition.** X ~ B(n, p) counts successes in n fixed independent trials with constant success probability p. X ~ Geo(p) counts the trial on which the first success occurs.

**Key facts**
1. Binomial conditions: fixed number of trials; two outcomes; independent; constant p.
2. Binomial: P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ, q = 1 − p; E(X) = np; Var(X) = npq.
3. Geometric: P(X = r) = qʳ⁻¹ p, r = 1, 2, 3, …; E(X) = 1/p. P(X > r) = qʳ.
4. Geometric is the "waiting time" for the first success (trials unlimited).

> ⚠️ Unverified — Var(X) = q/p² for the geometric distribution is the standard result but may not be required in the AS examination; confirm against the syllabus.

**Rules**
- P(X ≥ 1) = 1 − qⁿ (binomial).
- Use cumulative sums or complement for "at least"/"at most".
- Geometric: P(X ≤ r) = 1 − qʳ.

**Worked example.** (a) X ~ B(10, 0.3): P(X = 3) = ¹⁰C₃ (0.3)³(0.7)⁷ = 120 × 0.027 × 0.0823543 = 0.267. P(X ≥ 1) = 1 − 0.7¹⁰ = 0.972. E(X) = 3, Var(X) = 2.1.
(b) X ~ Geo(0.2): P(first success on the 4th trial) = 0.8³ × 0.2 = 0.1024; E(X) = 5; P(X > 3) = 0.8³ = 0.512.

**Common errors.** Using binomial for "first success" or geometric for "number of successes"; missing ⁿCᵣ; writing q^r instead of q^(r−1) in the geometric; using P(X ≥ r) as P(X > r) with discrete values.

> **🧠 Mnemonic — binomial conditions**
> **BINS**
> B — Binary outcomes (success/failure)
> I — Independent trials
> N — Number of trials fixed
> S — Same probability each trial
> *Why it sticks:* four letters, four checks - if any fails, it is not binomial.

### 3.6 The normal distribution (standardisation, use of tables, normal approximation to binomial with continuity correction)

**Definition.** The **normal distribution** N(μ, σ²) is the symmetric bell-shaped continuous distribution with mean μ and variance σ². The **standard normal** Z ~ N(0, 1).

**Key facts**
1. Total area under the curve = 1; symmetric about μ; P(X = a) = 0.
2. Standardise: Z = (X − μ)/σ.
3. Tables give Φ(z) = P(Z < z) for z ≥ 0. Φ(−z) = 1 − Φ(z); P(Z > z) = 1 − Φ(z).
4. Approximating B(n, p) by N(np, npq) is acceptable when np > 5 and nq > 5.
5. Useful: Φ(1.5) = 0.9332; Φ(1.28) ≈ 0.8997 (z for 90% ≈ 1.282); Φ(1.645) ≈ 0.95; Φ(1.96) ≈ 0.975.

**Rules**
- Continuity correction (discrete r to continuous): P(X ≥ r) → P(Y > r − 0.5); P(X > r) → P(Y > r + 0.5); P(X ≤ r) → P(Y < r + 0.5); P(X < r) → P(Y < r − 0.5); P(X = r) → P(r − 0.5 < Y < r + 0.5).
- Inverse: find z from P, then x = μ + zσ.
- Unknown μ or σ: standardise to form an equation in the unknown.

**Worked example.** (a) X ~ N(50, 16): P(X > 56): z = 6/4 = 1.5; 1 − 0.9332 = 0.0668.
(b) Find k with P(X < k) = 0.9: z = 1.282; k = 50 + 4 × 1.282 = 55.1.
(c) X ~ B(100, 0.4); P(X ≥ 45). np = 40, npq = 24, σ = 4.899. Use Y ~ N(40, 24): P(Y > 44.5): z = 4.5/4.899 = 0.918 (table 0.92); 1 − Φ(0.92) = 1 − 0.8212 = 0.179.

**Common errors.** Using the variance instead of the standard deviation in Z; forgetting the continuity correction; correcting in the wrong direction; failing to use symmetry for negative z; giving P as Φ(z) when the question wants the upper tail.

> **🧠 Mnemonic — standardise**
> **"Subtract, then Squeeze"**
> S — Subtract the mean μ
> S — Squeeze (divide) by the standard deviation σ
> *Why it sticks:* Z = (X − μ)/σ in two verbs.

> **🧠 Mnemonic — continuity correction**
> **"Include? step half OUT. Exclude? step half IN."**
> I — Included value (≥ r or ≤ r): move half a unit outward to include r
> E — Excluded value (> r or < r): move half a unit inward to exclude r
> *Why it sticks:* the half-step either brings r into the region or keeps it out.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | discriminant outcomes | PZN = Pair, Zero-gap, Nil | P — Positive b² − 4ac: a Pair of real roots; Z — Zero: roots collapse into a single repeated root (Zero gap between them); N — Negative: Nil real roots |
| 2 | transformations | IIOO: Inside Inverts, Outside Obeys | I — Inside the bracket (x-changes): do the opposite (x + a moves left; f(2x) halves widths); I — Inside affects the x-direction (horizontal); O — Outside the bracket (y-changes): do exactly what it says (+a up, ×a taller); O — Outside affects the y-direction (vertical) |
| 3 | circle centre signs | "Brackets Lie" | B — Bracket sign is opposite to the centre coordinate: (x − 3) means centre x = +3; L — Expanded form: centre is (−g, −f), the Lie flips again |
| 4 | sector formulae | "S = Rθ; A = Half R-squared θ" | S — Sir (arc length S); R — Rides (equals r); θ — Theta, times the angle; A — Area is Half r-squared θ (like the triangle's ½ base × height) |
| 5 | signs by quadrant (CAST) | ASTC — "Add Sugar To Coffee" | A — All positive in quadrant 1 (0°–90°); S — Sine positive in quadrant 2 (90°–180°); T — Tangent positive in quadrant 3 (180°–270°); C — Cosine positive in quadrant 4 (270°–360°) |
| 6 | ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 7 | binomial expansion pattern | "Down, Up, Sum n" | D — Powers of the first term go Down from n to 0; U — Powers of the second term go Up from 0 to n; S — the powers in each term Sum to n |
| 8 | S∞ | "First over One-minus-ratio" | F — First term a on top; O — Over; M — Minus: 1 − r underneath, with /r/ < 1 |
| 9 | power rule | "Bring down, Take one" | B — Bring the power down in front as a multiplier; T — Take one off the power |
| 10 | nature of stationary points | "Positive Pit, Negative Peak" | P — Positive d²y/dx² gives a Pit (minimum, a smile); N — Negative d²y/dx² gives a Peak (maximum, a frown) |
| 11 | power integration | "Add one, Divide by it" | A — Add one to the power; D — Divide by the new power |
| 12 | volumes of revolution | "Spin about X: π y² dx. Spin about Y: π x² dy" — Square the Other | S — Square the OTHER letter (not the axis you spin about); O — about x-axis, square y; about y-axis, square x |
| 13 | procedure | "DLR: Draw, Label, Resolve" | D — Draw a clear force diagram; L — Label every force with size and direction; R — Resolve into two perpendicular directions and set sums to zero |
| 14 | SUVAT: pick the formula by the missing variable | "Five letters, five formulae, each hides one" | v = u + at — no s; s = ut + ½at² — no v; v² = u² + 2as — no t; s = ½(u + v)t — no a; s = vt − ½at² — no u |
| 15 | conservation | "Before = After, Mind the Sign" | B — total momentum Before; A — equals total momentum After; S — Signs matter: pick a positive direction first |
| 16 | method for F = ma problems | "Diagrams Lead to Right Answers" | D — Draw each particle separately; L — Label forces and acceleration direction; R — Resolve along the motion; A — Apply F = ma |
| 17 | energy formulae | "KE half-m-v-squared; PE em-gee-aitch; Power Fast Vehicle" | KE — ½mv²; PE — mgh; P — Power; F — equals Force; V — times Velocity |
| 18 | five-number summary | "Many Quiet Monkeys Quietly Munch" | M — Minimum; Q — Q1 (lower quartile); M — Median; Q — Q3 (upper quartile); M — Maximum |
| 19 | averages | "Mean = Average, Median = Middle, Mode = Most" | see note above |
| 20 | P versus C | "P = Position, C = Committee" | P — Permutation: Position/President, order matters; C — Combination: Committee, order does not matter |
| 21 | and/or | "AND multiplies, OR adds (minus the overlap)" | A — AND: multiply along branches; O — OR: add across branches, subtract the overlap if not exclusive |
| 22 | variance | "Mean of squares minus Square of mean" | M — Mean of the squares, E(X²); S — minus the Square of the mean, [E(X)]² |
| 23 | binomial conditions | BINS | B — Binary outcomes (success/failure); I — Independent trials; N — Number of trials fixed; S — Same probability each trial |
| 24 | standardise | "Subtract, then Squeeze" | S — Subtract the mean μ; S — Squeeze (divide) by the standard deviation σ |
| 25 | continuity correction | "Include? step half OUT. Exclude? step half IN." | I — Included value (≥ r or ≤ r): move half a unit outward to include r; E — Excluded value (> r or < r): move half a unit inward to exclude r |

---

## Sources
- Parent syllabus: `01-School/Class-11/National/CIE-India/CIE-India_Class-11_Science-PCM.md` (section 3.1 Mathematics 9709).
- Cambridge International AS & A Level Mathematics 9709 syllabus (Pure Mathematics 1, Mechanics, Probability & Statistics 1).
- CUP Cambridge International AS & A Level Mathematics series (Pemberton et al.), endorsed textbooks.
