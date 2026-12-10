---
notes_for: school|GA|Class-12|Science-PCM
board: GBSHSE (Goa Board)
level: Class 12 (Senior Secondary / Board)
subject: Mathematics
textbook: Mathematics Textbook for Class XII, Parts I and II (NCERT)
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-16
---

# GBSHSE Class 12 (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../GA_Class-12_Science-PCM.md` §3.3 · Textbook: NCERT Mathematics XII Parts I and II*

## How to use these notes
The syllabus gives six units, each with chapters and a list of sub-topics. Each unit is a `##` section here and every listed sub-topic is its own `###`. Formulas are in plain text. Mnemonics are marked 🧠 and gathered at the end.

> ⚠️ Unverified — the Board has not published unit-wise marks or a deletion list for Mathematics; these notes cover the full adopted NCERT content listed in the syllabus.

---

## Unit I — Relations and Functions

### 1.1 Types of relations: reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R from A to B is a subset of A × B. On a set A: **reflexive** if (a, a) ∈ R for all a; **symmetric** if (a, b) ∈ R ⇒ (b, a) ∈ R; **transitive** if (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. An **equivalence relation** is reflexive, symmetric and transitive; it partitions A into equivalence classes.

**Worked example.** R = {(a, b): a − b is divisible by 3} on Z. Reflexive: a − a = 0. Symmetric: if 3 | (a − b) then 3 | (b − a). Transitive: a − c = (a − b) + (b − c). So R is an equivalence relation with 3 classes.

**Common errors.** Checking only some pairs; "x < y" is transitive but neither reflexive nor symmetric.

> **🧠 Mnemonic — equivalence relation**
> **"RST"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* the three letters in alphabetical order.

### 1.2 One-one and onto functions

**Definition.** A **function** f: A → B assigns each element of A exactly one element of B. **One-one (injective):** f(x₁) = f(x₂) ⇒ x₁ = x₂. **Onto (surjective):** range = codomain. **Bijective:** both.

**Rules.** For finite sets with |A| = m, |B| = n: number of functions nᵐ; one-one functions n!/(n − m)! (n ≥ m); bijections n! (m = n).

**Worked example.** f(x) = 2x + 3 on R: f(x₁) = f(x₂) ⇒ x₁ = x₂ (one-one); for y, x = (y − 3)/2 exists (onto).

**Common errors.** f(x) = x² on R is not one-one (f(−1) = f(1)) and not onto (negatives missed).

### 1.3 Composite functions and invertible functions

**Definition.** (g∘f)(x) = g(f(x)). f is **invertible** iff it is bijective; then f⁻¹(f(x)) = x. (f⁻¹)⁻¹ = f; (g∘f)⁻¹ = f⁻¹∘g⁻¹.

**Worked example.** f(x) = 3x − 4: y = 3x − 4 ⇒ x = (y + 4)/3 so f⁻¹(x) = (x + 4)/3.

**Common errors.** Reversing the order in (g∘f)⁻¹.

### 1.4 Binary operations

**Definition.** A **binary operation** * on A is a function A × A → A. Properties: commutative (a*b = b*a), associative ((a*b)*c = a*(b*c)), **identity** e (a*e = e*a = a), **inverse** (a*b = e). Identity is unique.

**Worked example.** On R, a*b = a + b + ab: identity e: a + e + ae = a ⇒ e = 0. Inverse of a: b = −a/(1 + a), a ≠ −1.

### 1.5 Inverse trigonometric functions: definition, domain, range, principal values

**Definition.** Principal value branches: sin⁻¹: [−1, 1] → [−π/2, π/2]; cos⁻¹: [−1, 1] → [0, π]; tan⁻¹: R → (−π/2, π/2); cot⁻¹: R → (0, π); sec⁻¹: R − (−1, 1) → [0, π] − {π/2}; cosec⁻¹: R − (−1, 1) → [−π/2, π/2] − {0}.

**Worked example.** sin⁻¹(−1/2) = −π/6; cos⁻¹(−1/2) = 2π/3.

**Common errors.** Giving 5π/6 for sin⁻¹(1/2); it must lie in [−π/2, π/2], so π/6.

> **🧠 Mnemonic — ranges of inverse trig**
> **"Sin-Tan-Cosec straddle zero; Cos-Cot-Sec start at zero"**
> sin⁻¹, tan⁻¹, cosec⁻¹ — range is about 0 (−π/2 to π/2, excluding the undefined point)
> cos⁻¹, cot⁻¹, sec⁻¹ — range is 0 to π (sec⁻¹ excludes π/2)
> *Why it sticks:* the "co-" partners sit in the upper range.

### 1.6 Graphs and elementary properties

**Rules.** sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; tan⁻¹(−x) = −tan⁻¹x. sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2. tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)], xy < 1. 2tan⁻¹x = sin⁻¹[2x/(1 + x²)] = cos⁻¹[(1 − x²)/(1 + x²)] = tan⁻¹[2x/(1 − x²)]. Graphs of inverse functions are reflections of the principal branch in y = x.

**Worked example.** tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹[(5/6)/(1 − 1/6)] = tan⁻¹1 = π/4.

---

## Unit II — Algebra

### 2.1 Matrices: concept, notation, order, equality, types

**Definition.** A **matrix** is a rectangular array of m rows and n columns (order m × n). Types: row, column, square, diagonal, scalar, identity I, zero. Two matrices are equal iff same order and equal corresponding elements.

### 2.2 Transpose; symmetric and skew-symmetric matrices

**Rules.** (Aᵀ)ᵀ = A; (A + B)ᵀ = Aᵀ + Bᵀ; (AB)ᵀ = BᵀAᵀ. Symmetric: Aᵀ = A; skew-symmetric: Aᵀ = −A (diagonal zero). Any square matrix = ½(A + Aᵀ) + ½(A − Aᵀ).

**Worked example.** A = [[1,2],[3,4]]: symmetric part [[1,2.5],[2.5,4]]; skew part [[0,−0.5],[0.5,0]].

### 2.3 Operations: addition, scalar multiplication, multiplication; non-commutativity

**Rules.** Add matrices of same order. AB defined when columns of A = rows of B; (AB)ᵢⱼ = Σ aᵢₖbₖⱼ. Generally AB ≠ BA; AB = 0 does not imply A = 0 or B = 0.

**Worked example.** A = [[1,2],[3,4]], B = [[0,1],[1,0]]: AB = [[2,1],[4,3]], BA = [[3,4],[1,2]].

**Common errors.** Assuming AB = BA, or that (A + B)² = A² + 2AB + B².

> **🧠 Mnemonic — matrix multiplication shape**
> **"Inner match, Outer result"**
> (m × n)(n × p) — inner numbers n must match
> Result is m × p (outer numbers)
> *Why it sticks:* inside to match, outside to answer.

### 2.4 Invertible matrices and uniqueness of the inverse

**Definition.** A square A is **invertible** if there is B with AB = BA = I; B = A⁻¹ is unique. (AB)⁻¹ = B⁻¹A⁻¹. A⁻¹ = adj A/|A|.

### 2.5 Determinant of a square matrix up to 3 × 3

**Rules.** |[[a,b],[c,d]]| = ad − bc. 3 × 3: expand along a row, with signs (+ − +; − + −; + − +). Properties: swapping rows changes sign; identical rows → 0; |AB| = |A||B|; |kA| = kⁿ|A| for n × n; |Aᵀ| = |A|.

**Worked example.** |[[1,2,3],[0,4,5],[1,0,6]]| = 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22.

### 2.6 Minors and cofactors

**Definition.** Minor Mᵢⱼ = determinant after deleting row i and column j; cofactor Cᵢⱼ = (−1)^{i+j}Mᵢⱼ. Sum of products of elements of a row with cofactors of another row = 0.

### 2.7 Adjoint and inverse

**Rules.** adj A = transpose of cofactor matrix. A·adj A = |A|·I; |adj A| = |A|ⁿ⁻¹. A⁻¹ exists iff |A| ≠ 0 (non-singular).

**Worked example.** A = [[2,1],[5,3]]: |A| = 1; adj A = [[3,−1],[−5,2]] = A⁻¹.

> **🧠 Mnemonic — adjoint of a 2 × 2**
> **"Swap the main, Sign the other"**
> Swap a and d (main diagonal)
> Change signs of b and c (other diagonal)
> *Why it sticks:* two actions, two diagonals.

### 2.8 Applications: consistency and solution of linear equations in up to three variables

**Rules.** For AX = B with |A| ≠ 0: X = A⁻¹B (unique solution). If |A| = 0: compute (adj A)B; if ≠ 0 → inconsistent (no solution); if = 0 → consistent with infinitely many or no solution.

**Worked example.** x + y = 3, 2x − y = 0: |A| = −3; X = A⁻¹B gives x = 1, y = 2.

---

## Unit III — Calculus

### 3.1 Continuity and differentiability

**Definition.** f is **continuous** at c if lim(x→c) f(x) = f(c), i.e. LHL = RHL = f(c). Differentiable at c if limit of [f(c + h) − f(c)]/h exists. Differentiable ⇒ continuous (not conversely: |x| at 0).

**Worked example.** f(x) = x² for x ≤ 1; k x for x > 1. Continuity at 1: 1 = k, so k = 1.

### 3.2 Chain rule and derivatives of inverse trigonometric, implicit, exponential and logarithmic functions

**Rules.** (dy/dx) = (dy/du)(du/dx). d/dx(sin⁻¹x) = 1/√(1 − x²); (cos⁻¹x) = −1/√(1 − x²); (tan⁻¹x) = 1/(1 + x²); (eˣ) = eˣ; (aˣ) = aˣ ln a; (ln x) = 1/x. Implicit: differentiate both sides w.r.t. x and solve for dy/dx.

**Worked example.** x² + y² = 25: 2x + 2y y′ = 0 ⇒ y′ = −x/y.

> **🧠 Mnemonic — derivatives of inverse trig**
> **"Co-functions are negative"**
> d(cos⁻¹x), d(cot⁻¹x), d(cosec⁻¹x) carry a minus sign
> *Why it sticks:* the "co-" functions are the negatives.

### 3.3 Logarithmic differentiation and parametric forms

**Rules.** For y = f(x)^{g(x)}: ln y = g ln f; differentiate. Parametric x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt).

**Worked example.** y = xˣ: ln y = x ln x; y′/y = ln x + 1; y′ = xˣ(1 + ln x).

### 3.4 Second-order derivatives

**Rule.** d²y/dx² = d/dx(dy/dx). For parametric forms: d²y/dx² = d/dt(dy/dx)/(dx/dt).

### 3.5 Rolle's and Lagrange's Mean Value Theorems

**Definitions.** **Rolle:** f continuous on [a, b], differentiable on (a, b), f(a) = f(b) ⇒ ∃c with f′(c) = 0. **Lagrange (MVT):** ∃c with f′(c) = [f(b) − f(a)]/(b − a).

**Worked example.** f(x) = x² on [1, 3]: f′(c) = 2c = (9 − 1)/2 = 4 ⇒ c = 2.

### 3.6 Rate of change; increasing and decreasing functions

**Rules.** Rate of change = dy/dx. f increasing on an interval if f′ ≥ 0; decreasing if f′ ≤ 0 (strict for >, <).

**Worked example.** Radius of a circle grows at 2 cm/s; at r = 5, dA/dt = 2πr dr/dt = 20π cm²/s.

### 3.7 Tangents and normals

**Rules.** Slope of tangent = f′(x₁); tangent: y − y₁ = m(x − x₁); normal slope = −1/m.

**Worked example.** y = x² at (1, 1): m = 2; tangent y − 1 = 2(x − 1); normal slope −1/2.

### 3.8 Maxima and minima (first and second derivative tests)

**Rules.** Critical points f′ = 0. Second derivative test: f″ < 0 → local max; f″ > 0 → local min; f″ = 0 inconclusive (use first derivative sign change). Absolute extrema on [a, b]: compare critical points and endpoints.

**Worked example.** f = x³ − 3x: f′ = 3x² − 3 = 0 ⇒ x = ±1; f″ = 6x: x = 1 min, x = −1 max.

### 3.9 Integration as inverse of differentiation

**Standard results.** ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫1/x dx = ln|x| + C; ∫eˣ = eˣ; ∫sin x = −cos x; ∫cos x = sin x; ∫sec²x = tan x; ∫1/(1 + x²) = tan⁻¹x; ∫1/√(1 − x²) = sin⁻¹x.

### 3.10 Methods: substitution, partial fractions, parts

**Rules.** Substitution: put u = g(x). By parts: ∫u v dx = u∫v dx − ∫(u′∫v dx)dx. Partial fractions for rational functions. Special forms: ∫dx/(x² ± a²), ∫dx/√(a² − x²), ∫√(a² − x²) dx etc.

**Worked example.** ∫x eˣ dx = x eˣ − eˣ + C.

> **🧠 Mnemonic — choosing u in integration by parts**
> **"ILATE"**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the order gives the priority for the first function u.

### 3.11 Definite integrals as a limit of a sum

**Definition.** ∫ₐᵇ f(x) dx = lim(n→∞) h Σ f(a + rh), h = (b − a)/n. Useful sums: Σr = n(n + 1)/2, Σr² = n(n + 1)(2n + 1)/6.

**Worked example.** ∫₀² x dx via limit = 2.

### 3.12 Fundamental Theorem of Calculus and properties

**Rules.** If F′ = f then ∫ₐᵇ f dx = F(b) − F(a). Properties: ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx; ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx; ∫₋ₐᵃ f = 2∫₀ᵃ f for even f, 0 for odd f.

**Worked example.** ∫₀^{π/2} sin x/(sin x + cos x) dx = π/4 (King's property: I + I = π/2).

### 3.13 Area under simple curves

**Rule.** Area = ∫ₐᵇ |y| dx (curve to x-axis); between curves ∫ₐᵇ (y_top − y_bottom) dx. Area of circle x² + y² = a² = πa².

**Worked example.** Area under y = x² from 0 to 3: [x³/3] = 9 sq. units.

### 3.14 Order and degree of a differential equation

**Definitions.** **Order** = highest derivative present; **degree** = power of that highest derivative when the equation is polynomial in derivatives. General solution has constants equal to the order.

**Worked example.** (y″)³ + (y′)² + y = 0: order 2, degree 3.

### 3.15 Variables separable

**Rule.** dy/dx = f(x)g(y) ⇒ ∫dy/g(y) = ∫f(x)dx + C.

**Worked example.** dy/dx = y: ln y = x + C ⇒ y = Aeˣ.

### 3.16 Homogeneous and linear differential equations

**Rules.** Homogeneous (f(λx, λy) = f(x, y)): put y = vx. Linear: dy/dx + Py = Q; integrating factor I.F. = e^{∫P dx}; solution y·I.F. = ∫Q·I.F. dx + C.

**Worked example.** dy/dx + y = x: I.F. = eˣ; y eˣ = (x − 1)eˣ + C ⇒ y = x − 1 + Ce⁻ˣ.

**Common errors.** Forgetting +C, or using ln instead of |P| in I.F.

---

## Unit IV — Vectors and Three-Dimensional Geometry

### 4.1 Vectors and scalars; magnitude and direction

**Definition.** A **vector** has magnitude and direction; |a| = √(a₁² + a₂² + a₃²). Unit vector â = a/|a|.

### 4.2 Direction cosines and direction ratios

**Rules.** l = cosα, m = cosβ, n = cosγ with l² + m² + n² = 1; direction ratios a, b, c proportional: l = a/√(a² + b² + c²). Line through two points: ratios (x₂ − x₁, y₂ − y₁, z₂ − z₁).

### 4.3 Position vector and types of vectors

**Key facts.** Position vector of P(x, y, z) is xî + yĵ + zk̂. Types: zero, unit, equal, collinear, coplanar, negative, free. Section formula: (m b + n a)/(m + n).

### 4.4 Components; addition; scalar multiplication

**Rules.** a = a₁î + a₂ĵ + a₃k̂. Triangle law, parallelogram law. AB = position(B) − position(A). Vectors a ∥ b iff a = λb.

### 4.5 Scalar (dot) product

**Rule.** a·b = |a||b|cosθ = a₁b₁ + a₂b₂ + a₃b₃. a ⊥ b iff a·b = 0. Projection of a on b = a·b/|b|.

**Worked example.** a = 2î + ĵ, b = î + 3ĵ: cosθ = 5/(√5√10) = 1/√2 ⇒ θ = 45°.

### 4.6 Vector (cross) product

**Rule.** a × b = |a||b| sinθ n̂ = determinant of [î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃]. Area of parallelogram = |a × b|; triangle = ½|a × b|. a × b = −(b × a); parallel iff a × b = 0.

> **🧠 Mnemonic — unit vector products**
> **"î ĵ k̂ in a cycle: î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ"**
> Forward cycle is positive
> Backward cycle is negative
> *Why it sticks:* walking around the circle.

### 4.7 Scalar triple product

**Rule.** [a b c] = a·(b × c) = determinant of components. Volume of parallelepiped = |[a b c]|; coplanar iff [a b c] = 0.

### 4.8 Cartesian and vector equations of a line

**Rules.** Vector: r = a + λb. Cartesian: (x − x₁)/l = (y − y₁)/m = (z − z₁)/n. Through two points: (x − x₁)/(x₂ − x₁) = …

### 4.9 Angle between two lines; coplanar and skew lines; shortest distance

**Rules.** cosθ = |b₁·b₂|/(|b₁||b₂|). Skew lines: not parallel, not intersecting. Shortest distance = |(a₂ − a₁)·(b₁ × b₂)|/|b₁ × b₂|; parallel lines: |(a₂ − a₁) × b|/|b|. Coplanar iff (a₂ − a₁)·(b₁ × b₂) = 0.

**Worked example.** Lines r = (î + ĵ) + λ(2î − ĵ + k̂) and r = (2î + ĵ − k̂) + μ(3î − 5ĵ + 2k̂): b₁ × b₂ = (−2+5)î − (4 − 3)ĵ + (−10 + 3)k̂ = 3î − ĵ − 7k̂; (a₂ − a₁) = î − k̂; dot = 3 + 7 = 10; |b₁×b₂| = √59; d = 10/√59.

### 4.10 Cartesian and vector equations of a plane; angles

**Rules.** r·n = d; ax + by + cz + d = 0 with normal (a, b, c); intercept form x/a + y/b + z/c = 1; through three points. Angle between planes = angle between normals; line–plane: sinθ = |b·n|/(|b||n|). Distance from point to plane = |ax₁ + by₁ + cz₁ + d|/√(a² + b² + c²).

**Worked example.** Distance of (1, 2, 3) from 2x − y + 2z = 0: |2 − 2 + 6|/3 = 2.

**Common errors.** Mixing direction ratios (line) with normal ratios (plane).

---

## Unit V — Linear Programming

### 5.1 Introduction and related terminology

**Definition.** **LPP:** optimise (max/min) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and non-negativity x, y ≥ 0. Related terms: decision variables, feasible region, feasible/infeasible solution, optimal solution.

### 5.2 Graphical solution of two-variable problems

**Method.** Draw each constraint line, shade the correct side, identify the feasible region, find corner points.

### 5.3 Feasible and infeasible regions and solutions

**Key facts.** The feasible region is the common area (convex polygon). A point is a feasible solution if it satisfies all constraints. If no common region exists, the LPP is infeasible.

### 5.4 Optimal feasible solutions (up to three non-trivial constraints)

**Rules (Corner point method).** The optimum occurs at a corner point. If the region is bounded, max and min both exist; if unbounded, a max (or min) exists only if the half-plane Z > M (or < m) has no point in common with the feasible region. If two corners tie, every point on the segment is optimal.

**Worked example.** Max Z = 3x + 2y: x + y ≤ 4, x ≤ 3, x, y ≥ 0. Corners (0,0): 0; (3,0): 9; (3,1): 11; (0,4): 8. Max = 11 at (3, 1).

**Common errors.** Using intersection of lines outside the feasible region, forgetting x, y ≥ 0.

> **🧠 Mnemonic — LPP steps**
> **"Form, Plot, Corner, Compare"**
> Form — write Z and constraints
> Plot — draw feasible region
> Corner — find corner points
> Compare — evaluate Z at corners
> *Why it sticks:* four verbs in order.

---

## Unit VI — Probability

### 6.1 Conditional probability

**Definition.** P(A|B) = P(A ∩ B)/P(B), P(B) ≠ 0. Properties: 0 ≤ P(A|B) ≤ 1; P(A′|B) = 1 − P(A|B).

**Worked example.** Two dice, sum = 8 given that first is even: favourable (2,6),(4,4),(6,2) = 3 of 18; P = 1/6.

### 6.2 Multiplication theorem

**Rule.** P(A ∩ B) = P(A)P(B|A) = P(B)P(A|B).

### 6.3 Independent events

**Definition.** A, B are independent if P(A ∩ B) = P(A)P(B). Independent ≠ mutually exclusive.

**Common errors.** Treating mutually exclusive events as independent.

### 6.4 Total probability and Bayes' theorem

**Rules.** For partition E₁…Eₙ: P(A) = ΣP(Eᵢ)P(A|Eᵢ). Bayes: P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/ΣP(Eⱼ)P(A|Eⱼ).

**Worked example.** Bag 1 (3R, 2B), Bag 2 (2R, 3B); pick a bag at random, draw a red: P(bag 1|red) = (½·3/5)/(½·3/5 + ½·2/5) = 3/5.

> **🧠 Mnemonic — Bayes' theorem**
> **"Prior times Likelihood over Total"**
> Prior — P(Eᵢ)
> Likelihood — P(A|Eᵢ)
> Total — Σ over all Eⱼ (total probability)
> *Why it sticks:* three words in the formula's order.

### 6.5 Random variable and its probability distribution; mean and variance

**Rules.** Σp(xᵢ) = 1. Mean E(X) = Σxᵢpᵢ; variance Var(X) = Σxᵢ²pᵢ − [E(X)]²; SD = √Var.

**Worked example.** Fair die: E(X) = 3.5; E(X²) = 91/6; Var = 91/6 − 49/4 = 35/12.

### 6.6 Binomial distribution

**Rules.** n Bernoulli trials: P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ, q = 1 − p; mean = np; variance = npq.

**Worked example.** 5 coin tosses, exactly 2 heads: ⁵C₂(½)⁵ = 10/32 = 5/16.

> **🧠 Mnemonic — binomial**
> **"N-P for mean, N-P-Q for variance"**
> Mean = np
> Variance = npq
> *Why it sticks:* variance just adds the q.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | equivalence relation | "RST" | R — Reflexive; S — Symmetric; T — Transitive |
| 2 | ranges of inverse trig | "Sin-Tan-Cosec straddle zero; Cos-Cot-Sec start at zero" | sin⁻¹, tan⁻¹, cosec⁻¹ — range is about 0 (−π/2 to π/2, excluding the undefined point); cos⁻¹, cot⁻¹, sec⁻¹ — range is 0 to π (sec⁻¹ excludes π/2) |
| 3 | matrix multiplication shape | "Inner match, Outer result" | (m × n)(n × p) — inner numbers n must match; Result is m × p (outer numbers) |
| 4 | adjoint of a 2 × 2 | "Swap the main, Sign the other" | Swap a and d (main diagonal); Change signs of b and c (other diagonal) |
| 5 | derivatives of inverse trig | "Co-functions are negative" | d(cos⁻¹x), d(cot⁻¹x), d(cosec⁻¹x) carry a minus sign |
| 6 | choosing u in integration by parts | "ILATE" | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 7 | unit vector products | "î ĵ k̂ in a cycle: î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ" | Forward cycle is positive; Backward cycle is negative |
| 8 | LPP steps | "Form, Plot, Corner, Compare" | Form — write Z and constraints; Plot — draw feasible region; Corner — find corner points; Compare — evaluate Z at corners |
| 9 | Bayes' theorem | "Prior times Likelihood over Total" | Prior — P(Eᵢ); Likelihood — P(A/Eᵢ); Total — Σ over all Eⱼ (total probability) |
| 10 | binomial | "N-P for mean, N-P-Q for variance" | Mean = np; Variance = npq |

---

## Sources

- Parent syllabus: `../GA_Class-12_Science-PCM.md` (§3.3 Mathematics)
- *Mathematics — Textbook for Class XII, Parts I and II*, NCERT: https://ncert.nic.in/textbook.php

> ILATE and RST-style devices are standard; the others were composed for these notes.
