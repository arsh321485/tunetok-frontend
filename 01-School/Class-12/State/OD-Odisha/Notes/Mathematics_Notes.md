---
notes_for: school|OD|Class-12|Science-PCM
board: CHSE Odisha
level: Class 12 (+2 Second Year)
subject: Mathematics
textbook: NCERT Mathematics Class XII Parts I & II; Bureau's Higher Secondary (+2) Elements of Mathematics (OSBTPP)
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-18
---

# CHSE Odisha Class 12 (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../OD_Class-12_Science-PCM.md` §3.3 · BFC PCMB (Rationalised) 2024*

## How to use these notes
Six units; each notified sub-topic has a `###` heading. Mnemonics are in 🧠 blocks and collected at the end. Differential equations and planes in 3-D are not in this rationalised syllabus.

---

## Unit I — Relations and Functions

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R on A is a subset of A × A. R is **reflexive** if (a,a) ∈ R ∀a; **symmetric** if (a,b) ∈ R ⇒ (b,a) ∈ R; **transitive** if (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R. An **equivalence relation** is all three.

**Worked example.** On Z, aRb iff a − b is divisible by 3: reflexive (0), symmetric (b − a = −(a − b)), transitive (sum of multiples of 3) ⇒ equivalence; classes are residues mod 3.

**Common errors.** Checking only some elements instead of proving for all; "empty relation is reflexive" is false unless A = ∅.

> **🧠 Mnemonic — Equivalence relation**
> **RST**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* "RST" reads like a short test you must pass all three letters of.

### 1.2 One-to-one and onto functions

**Definition.** f: A → B is **one-one** if f(x₁) = f(x₂) ⇒ x₁ = x₂; **onto** if range = codomain; **bijective** if both. Number of functions from m-set to n-set = nᵐ; one-one: n!/(n−m)!; bijections (m = n): n!.

**Worked example.** f(x) = 2x + 3 on R: one-one (2x₁ = 2x₂); onto (y = 2x + 3 ⇒ x = (y−3)/2) ⇒ bijective. f(x) = x² on R is neither.

**Common errors.** Ignoring the codomain when judging "onto".

### 1.3 Inverse trigonometric functions — definition, range, domain, principal value branch

**Key facts**

| Function | Domain | Principal value range |
|---|---|---|
| sin⁻¹x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹x | [−1, 1] | [0, π] |
| tan⁻¹x | R | (−π/2, π/2) |
| cot⁻¹x | R | (0, π) |
| sec⁻¹x | R − (−1,1) | [0, π] − {π/2} |
| cosec⁻¹x | R − (−1,1) | [−π/2, π/2] − {0} |

Identities: sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2; tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] (xy < 1).

**Worked example.** sin⁻¹(sin 2π/3) = sin⁻¹(√3/2) = π/3 (not 2π/3, outside the branch).

**Common errors.** Giving an answer outside the principal branch.

> **🧠 Mnemonic — Principal value ranges**
> **"Sine and Cosec & Tan take the half-circle −π/2 to π/2; Cos, Cot, Sec take 0 to π"**
> sin⁻¹, cosec⁻¹, tan⁻¹ → [−π/2, π/2]
> cos⁻¹, cot⁻¹, sec⁻¹ → [0, π]
> *Why it sticks:* the "co-" functions (starting with c) go from 0 to π.

---

## Unit II — Algebra

### 2.1 Matrices — concept, notation, order, equality

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns; order m × n. Two matrices are equal if they have the same order and corresponding entries are equal.

### 2.2 Types of matrices; zero and identity matrix

**Key facts.** Row, column, square, diagonal, scalar, identity (I, aᵢⱼ = 1 if i = j else 0), zero (O), upper/lower triangular.

### 2.3 Transpose; symmetric and skew-symmetric matrices

**Rules.** (Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ. A symmetric: Aᵀ = A; skew-symmetric: Aᵀ = −A (diagonal entries 0). Every square matrix A = ½(A + Aᵀ) + ½(A − Aᵀ).

**Worked example.** A = [[1,2],[3,4]]: symmetric part ½(A+Aᵀ) = [[1,2.5],[2.5,4]]; skew part [[0,−0.5],[0.5,0]].

### 2.4 Operations — addition, multiplication, scalar multiplication; simple properties

**Rules.** Add only same-order matrices. AB defined if columns of A = rows of B; (AB)ᵢⱼ = Σ aᵢₖbₖⱼ. A(BC) = (AB)C; A(B + C) = AB + AC.

**Worked example.** [[1,2],[3,4]]·[[0,1],[1,0]] = [[2,1],[4,3]].

**Common errors.** Multiplying entry by entry.

### 2.5 Non-commutativity; non-zero matrices with zero product (order 2)

**Key facts.** In general AB ≠ BA. AB = O does not imply A = O or B = O: [[1,0],[0,0]]·[[0,0],[0,1]] = O.

### 2.6 Invertible matrices; uniqueness of inverse (real entries)

**Definition.** A is **invertible** if ∃B with AB = BA = I. **Uniqueness:** if B and C are inverses, B = BI = B(AC) = (BA)C = IC = C. (AB)⁻¹ = B⁻¹A⁻¹.

### 2.7 Solving linear equations by matrix inverse

**Rules.** AX = B ⇒ X = A⁻¹B (|A| ≠ 0).

**Worked example.** x + y = 3, x − y = 1: A = [[1,1],[1,−1]], |A| = −2, A⁻¹ = −½[[−1,−1],[−1,1]]; X = A⁻¹[3,1]ᵀ = [2,1]ᵀ.

### 2.8 Determinant of a square matrix (up to 3 × 3)

**Rules.** |[[a,b],[c,d]]| = ad − bc. For 3×3 expand along any row/column with alternating signs. Properties: |Aᵀ| = |A|; row swap changes sign; two equal rows ⇒ 0; |kA| = kⁿ|A|; |AB| = |A||B|.

**Worked example.** |[[1,2,3],[0,1,4],[5,6,0]]| = 1(0−24) − 2(0−20) + 3(0−5) = −24 + 40 − 15 = 1.

> **🧠 Mnemonic — Cofactor signs**
> **Chess-board "+ − +"**
> + − +
> − + −
> + − +
> *Why it sticks:* alternate like black and white squares, starting + at the top-left.

### 2.9 Minors, co-factors; area of a triangle

**Rules.** Minor Mᵢⱼ; cofactor Aᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ. Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|; collinear if area = 0.

**Worked example.** (0,0),(4,0),(0,3): area = ½|0 + 4(3−0) + 0| = 6.

### 2.10 Adjoint and inverse of a square matrix

**Rules.** adj A = transpose of cofactor matrix; A·adj A = |A| I; A⁻¹ = adj A/|A| (|A| ≠ 0, "non-singular").

**Worked example.** A = [[2,1],[1,1]]: |A| = 1; adj A = [[1,−1],[−1,2]] = A⁻¹.

**Common errors.** Forgetting to transpose the cofactor matrix; for 2×2: swap diagonal, negate off-diagonal.

### 2.11 Consistency, inconsistency, number of solutions

**Key facts.** |A| ≠ 0: unique solution (consistent). |A| = 0: if (adj A)B ≠ O inconsistent (no solution); if (adj A)B = O, consistent with infinitely many solutions (or none, check).

### 2.12 Solving systems by Cramer's rule

**Rules.** x = D_x/D, y = D_y/D, z = D_z/D (D ≠ 0), replacing the respective column by constants.

**Worked example.** 2x + y = 5, x − y = 1: D = −3; D_x = −6, D_y = −3 ⇒ x = 2, y = 1.

---

## Unit III — Calculus

### 3.1 Continuity and differentiability

**Definition.** f is **continuous** at a if lim_{x→a} f(x) = f(a). **Differentiable** if f′(a) = lim (f(a+h) − f(a))/h exists. Differentiable ⇒ continuous (not conversely: |x| at 0).

**Worked example.** f(x) = |x| at 0: left derivative −1, right +1 ⇒ not differentiable.

### 3.2 Chain rule

**Rules.** d/dx[f(g(x))] = f′(g(x))·g′(x); dy/dx = (dy/du)(du/dx).

**Worked example.** d/dx sin(x²) = 2x cos(x²).

### 3.3 Derivatives of inverse trigonometric functions (sin⁻¹x, cos⁻¹x, tan⁻¹x)

**Rules.** d/dx sin⁻¹x = 1/√(1−x²); cos⁻¹x → −1/√(1−x²); tan⁻¹x → 1/(1+x²).

> **🧠 Mnemonic — Inverse trig derivatives**
> **"Co- functions are Negative"**
> The derivative of each co-function (cos⁻¹, cot⁻¹, cosec⁻¹) is the negative of its partner
> *Why it sticks:* the "co" flips the sign.

### 3.4 Derivative of implicit functions

**Method.** Differentiate both sides w.r.t. x, treating y as y(x), then solve for dy/dx.

**Worked example.** x² + y² = 25 ⇒ 2x + 2y y′ = 0 ⇒ y′ = −x/y.

### 3.5 Exponential and logarithmic functions — concept and derivatives

**Rules.** d/dx eˣ = eˣ; d/dx aˣ = aˣ ln a; d/dx ln x = 1/x; d/dx logₐx = 1/(x ln a).

### 3.6 Logarithmic differentiation

**Method.** For y = f(x)^{g(x)} or long products: take ln, differentiate: y′/y = …

**Worked example.** y = xˣ: ln y = x ln x ⇒ y′ = xˣ(1 + ln x).

### 3.7 Derivative of functions in parametric form

**Rules.** x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt).

**Worked example.** x = a cos t, y = a sin t: dy/dx = −cot t.

### 3.8 Second-order derivatives

**Rules.** d²y/dx² = d/dx(dy/dx). For parametric: d²y/dx² = [d/dt(dy/dx)]/(dx/dt).

### 3.9 Rate of change of quantities

**Rules.** dy/dt = (dy/dx)(dx/dt). Circle area A = πr²: dA/dt = 2πr dr/dt.

**Worked example.** Radius grows at 2 cm/s; at r = 5 cm: dA/dt = 2π(5)(2) = 20π cm²/s.

### 3.10 Increasing and decreasing functions

**Rules.** f′(x) > 0 on an interval ⇒ increasing; f′(x) < 0 ⇒ decreasing.

### 3.11 Maxima and minima; first- and second-derivative tests

**Rules.** Critical point: f′(c) = 0. First-derivative test: sign change + → − (max), − → + (min). Second-derivative test: f″(c) < 0 max, f″(c) > 0 min, f″(c) = 0 inconclusive.

**Worked example.** f = x³ − 3x: f′ = 3x² − 3 = 0 ⇒ x = ±1; f″ = 6x: x = −1 local max (2), x = 1 local min (−2).

> **🧠 Mnemonic — Second-derivative test**
> **"Positive = Pot (Min), Negative = Hill (Max)"**
> f″ > 0 → minimum (cup, holds water)
> f″ < 0 → maximum (hill/frown)
> *Why it sticks:* a smile curve (cup) has a lowest point; a frown has a highest.

### 3.12 Integration as the inverse of differentiation

**Rules.** ∫xⁿdx = xⁿ⁺¹/(n+1) + C (n ≠ −1); ∫1/x dx = ln|x| + C; ∫eˣdx = eˣ + C; ∫sin x = −cos x + C; ∫cos x = sin x + C; ∫sec²x = tan x + C.

### 3.13 Integration by substitution

**Method.** Put u = g(x), du = g′(x)dx.

**Worked example.** ∫2x cos(x²)dx = sin(x²) + C.

### 3.14 Integration by partial fractions

**Method.** Resolve a proper rational function into simpler fractions.

**Worked example.** 1/[(x−1)(x−2)] = 1/(x−2) − 1/(x−1) ⇒ ∫ = ln|(x−2)/(x−1)| + C.

### 3.15 Integration by parts

**Rules.** ∫u v dx = u∫v dx − ∫(u′∫v dx)dx. Choose u by ILATE.

**Worked example.** ∫x eˣdx = x eˣ − eˣ + C.

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the first letter in the list is chosen as u.

### 3.16 Standard integral types

**Rules**
- ∫dx/(x²+a²) = (1/a) tan⁻¹(x/a) + C
- ∫dx/(x²−a²) = (1/2a) ln|(x−a)/(x+a)| + C
- ∫dx/(a²−x²) = (1/2a) ln|(a+x)/(a−x)| + C
- ∫dx/√(a²−x²) = sin⁻¹(x/a) + C
- ∫√(a²−x²)dx = (x/2)√(a²−x²) + (a²/2) sin⁻¹(x/a) + C
- ∫√(x²−a²)dx = (x/2)√(x²−a²) − (a²/2) ln|x + √(x²−a²)| + C
- ∫√(x²+a²)dx = (x/2)√(x²+a²) + (a²/2) ln|x + √(x²+a²)| + C
- For ∫dx/(ax²+bx+c), ∫(px+q)dx/(ax²+bx+c), ∫√(ax²+bx+c)dx, ∫(px+q)√(ax²+bx+c)dx: complete the square (and write px+q = A(2ax+b)+B) then use the forms above.

**Worked example.** ∫dx/(x²+4x+13): x²+4x+13 = (x+2)²+9 ⇒ (1/3) tan⁻¹((x+2)/3) + C.

### 3.17 Fundamental Theorem of Calculus (without proof)

**Statement.** If F′ = f on [a,b]: ∫ₐᵇ f(x)dx = F(b) − F(a). Also d/dx ∫ₐˣ f(t)dt = f(x).

### 3.18 Properties of definite integrals and evaluation

**Rules.** ∫ₐᵇ f = ∫ₐᵇ f(a+b−x)dx; ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx; ∫₋ₐᵃ f = 2∫₀ᵃ f if f even, 0 if odd; ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ.

**Worked example.** ∫₋π/₂^π/₂ sin x dx = 0 (odd). ∫₀² x²dx = 8/3.

### 3.19 Area under simple curves (lines, circles, parabolas, ellipses)

**Rules.** Area = ∫ₐᵇ y dx (above x-axis). Circle x² + y² = a²: πa²; ellipse x²/a² + y²/b² = 1: πab; parabola y² = 4ax from 0 to a: ∫ 2√(ax) dx = (8/3)a².

**Worked example.** Area enclosed by y = x² and x-axis between 0 and 3: 9.

**Common errors.** Ignoring regions below the axis (take |area|).

---

## Unit IV — Vectors and Three-Dimensional Geometry

### 4.1 Vectors and scalars; magnitude and direction

**Definition.** A **vector** has magnitude and direction; |a| = √(a₁² + a₂² + a₃²); unit vector â = a/|a|.

### 4.2 Direction cosines and direction ratios

**Rules.** l = cosα, m = cosβ, n = cosγ with l² + m² + n² = 1; DR a:b:c ∝ (l,m,n): l = a/√(a²+b²+c²).

**Worked example.** DR (1,2,2) ⇒ DC (1/3, 2/3, 2/3).

### 4.3 Types of vectors

**Key facts.** Equal, unit, zero, parallel (a = λb), collinear, coinitial, free.

### 4.4 Position vector; negative of a vector; components

**Rules.** OP = x i + y j + z k. −a has the same magnitude, opposite direction. AB = OB − OA.

### 4.5 Addition; scalar multiplication

**Rules.** Triangle law; parallelogram law; a + b = (a₁+b₁)i + …; λa scales magnitude by |λ|.

### 4.6 Position vector of a point dividing a line segment

**Rules.** Internal ratio m:n: (n a + m b)/(m + n); mid-point (a + b)/2; external: (m b − n a)/(m − n).

**Worked example.** a = (1,2,3), b = (4,5,6), ratio 1:2: (2a + b)/3 = (2,3,4).

### 4.7 Scalar (dot) product

**Rules.** a·b = |a||b|cosθ = a₁b₁ + a₂b₂ + a₃b₃. Perpendicular ⇔ a·b = 0. Projection of a on b = a·b/|b|.

**Worked example.** a = i + 2j, b = 3i − j: a·b = 3 − 2 = 1.

### 4.8 Vector (cross) product

**Rules.** a × b = |a||b| sinθ n̂ = determinant of [i j k; a₁ a₂ a₃; b₁ b₂ b₃]. Parallel ⇔ a×b = 0. Area of parallelogram = |a×b|; triangle ½|a×b|.

**Worked example.** i × j = k; (i + j) × (i − j) = −2k; area of triangle = 1.

**Common errors.** a × b ≠ b × a (anticommutative).

> **🧠 Mnemonic — Cross-product of unit vectors**
> **"i j k, i j k" cycle**
> i × j = k, j × k = i, k × i = j (clockwise); reverse order gives negative
> *Why it sticks:* keep the cyclic "i → j → k → i" wheel.

### 4.9 Direction cosines/ratios of a line joining two points

**Rules.** For P(x₁,y₁,z₁), Q(x₂,y₂,z₂): DR = (x₂−x₁, y₂−y₁, z₂−z₁).

### 4.10 Cartesian equation of a line

**Rules.** (x − x₁)/a = (y − y₁)/b = (z − z₁)/c; through two points: DR from their difference. Vector form r = a + λb.

**Worked example.** Through (1,2,3) with DR (2,−1,4): (x−1)/2 = (y−2)/(−1) = (z−3)/4.

### 4.11 Angle between two lines

**Rules.** cosθ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²)). Parallel: ratios equal; perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0.

---

## Unit V — Linear Programming

### 5.1 Introduction and terminology — constraints, objective function, optimisation

**Definition.** **LPP**: optimise (maximise/minimise) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and non-negativity x, y ≥ 0.

### 5.2 Graphical method for two variables

**Method.** (1) Plot each constraint line; (2) shade the feasible side; (3) find the corner points of the feasible region; (4) evaluate Z at each; (5) choose max/min.

### 5.3 Feasible and infeasible regions (bounded/unbounded); feasible and infeasible solutions

**Definition.** **Feasible region** — set of points satisfying all constraints. If it lies inside a circle it is **bounded**. Points outside it are **infeasible**; no common region ⇒ no solution.

### 5.4 Optimal feasible solutions (up to three non-trivial constraints)

**Rules.** Corner Point Theorem: if the region is bounded, Z has a max and a min at corner points. If unbounded, a max/min exists only if the open half-plane ax + by > M (or < M) has no point in common with the feasible region.

**Worked example.** Max Z = 3x + 2y subject to x + y ≤ 4, x ≤ 3, x,y ≥ 0: corners (0,0),(3,0),(3,1),(0,4): Z = 0, 9, 11, 8 ⇒ maximum 11 at (3,1).

**Common errors.** Checking only the intersection of constraints and missing a corner on an axis.

> **🧠 Mnemonic — LPP steps**
> **"PSCE-O"**
> P — Plot constraints
> S — Shade feasible region
> C — Corner points
> E — Evaluate Z
> O — Optimal value
> *Why it sticks:* read as "peace, O" — what the maximiser finally gets.

---

## Unit VI — Probability

### 6.1 Conditional probability

**Definition.** P(A|B) = P(A∩B)/P(B), P(B) ≠ 0.

**Worked example.** Two coins, given at least one head, P(both heads) = (1/4)/(3/4) = 1/3.

### 6.2 Multiplication theorem on probability

**Rules.** P(A∩B) = P(A)P(B|A) = P(B)P(A|B).

### 6.3 Independent events

**Definition.** A, B independent iff P(A∩B) = P(A)P(B).

**Worked example.** A die: P(even) = 1/2, P(≤ 2) = 1/3; P(both) = 1/6 = 1/2 × 1/3 ⇒ independent.

**Common errors.** "Independent" ≠ "mutually exclusive": exclusive events with positive probability are dependent.

### 6.4 Total probability

**Rules.** For a partition E₁…Eₙ of the sample space: P(A) = ΣP(Eᵢ)P(A|Eᵢ).

### 6.5 Bayes' theorem

**Rules.** P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / ΣP(Eⱼ)P(A|Eⱼ).

**Worked example.** Bag I has 3 red, 2 black; Bag II 2 red, 3 black; a bag is chosen at random and a red ball drawn. P(Bag I | red) = (½·3/5)/(½·3/5 + ½·2/5) = 3/5.

> **🧠 Mnemonic — Bayes' theorem**
> **"Posterior = Prior × Likelihood ÷ Evidence"**
> P(E|A) = P(E)·P(A|E) / P(A)
> *Why it sticks:* update your belief after seeing evidence — the new belief is the old belief scaled by how well it predicts the evidence.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | Reflexive, Symmetric, Transitive |
| 2 | Principal value ranges | co- functions go 0 to π | sin⁻¹, cosec⁻¹, tan⁻¹ → [−π/2, π/2]; cos⁻¹, cot⁻¹, sec⁻¹ → [0, π] |
| 3 | Cofactor signs | Chess-board + − + | Alternating sign pattern |
| 4 | Inverse trig derivatives | Co- functions are Negative | Derivatives of cos⁻¹, cot⁻¹, cosec⁻¹ negative |
| 5 | Second-derivative test | Positive = Pot, Negative = Hill | f″ > 0 min; f″ < 0 max |
| 6 | Integration by parts | ILATE | Inverse, Log, Algebraic, Trig, Exponential |
| 7 | Cross product of units | i j k cycle | i×j = k, j×k = i, k×i = j |
| 8 | LPP steps | PSCE-O | Plot, Shade, Corner points, Evaluate, Optimal |
| 9 | Bayes' theorem | Posterior = Prior × Likelihood ÷ Evidence | Bayes formula in words |

---

## Sources
NCERT Mathematics Class XII Parts I & II; Bureau's Higher Secondary (+2) Elements of Mathematics (OSBTPP); CHSE Odisha BFC PCMB (Rationalised) 2024; parent syllabus `../OD_Class-12_Science-PCM.md` §3.3.
