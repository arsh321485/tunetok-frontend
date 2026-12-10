---
notes_for: school|GJ|Class-12|Science-PCM
board: GSEB
level: Class 12 (Senior Secondary / Board)
subject: Mathematics
textbook: Mathematics Part 1 and Part 2, GSSTB (NCERT-derived)
session: 2026-27
units_covered: 6
mnemonic_count: 13
last_written: 2026-10-16
---

# GSEB Class 12 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../GJ_Class-12_Science-PCM.md` §3.3 · Textbook: **Mathematics Part 1 and Part 2**, GSSTB (NCERT-derived)*

## How to use these notes

Each syllabus unit is a `##` heading; each sub-topic in the syllabus table is a `###` heading in order. Blocks: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonics are marked 🧠 and collected at the end.

---

## Unit I — Relations and Functions

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R on A is a subset of A × A. R is **reflexive** if (a,a) ∈ R for all a; **symmetric** if (a,b) ∈ R ⇒ (b,a) ∈ R; **transitive** if (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R; an **equivalence relation** is all three.

**Key facts.** Equivalence relations partition the set into disjoint equivalence classes. Empty relation and universal relation are special cases. If |A| = n, the number of relations is 2^(n²).

**Worked example.** On Z, R = {(a,b): a − b divisible by 3}. Reflexive (a − a = 0), symmetric (3 | a−b ⇒ 3 | b−a), transitive (a−b, b−c divisible ⇒ a−c divisible). Hence an equivalence relation.

**Common errors.** Checking symmetry only for one pair; forgetting that "<" is transitive but neither reflexive nor symmetric.

> **🧠 Mnemonic — equivalence relation**
> **"RST"**
> R — Reflexive; S — Symmetric; T — Transitive.
> *Why it sticks:* three letters, in the order you test them.

### 1.2 Types of functions — one-one, onto, bijective

**Definition.** f: A → B is **one-one** if f(x₁) = f(x₂) ⇒ x₁ = x₂; **onto** if range = codomain; **bijective** if both.

**Key facts.** If |A| = m, |B| = n: number of functions n^m; if m ≤ n, one-one functions n!/(n−m)!; bijections m! when m = n. Horizontal line test checks one-one.

**Worked example.** f(x) = 2x + 3 on R: f(x₁)=f(x₂) ⇒ x₁ = x₂ (one-one); y = 2x + 3 gives x = (y−3)/2 ∈ R (onto). Bijective.

**Common errors.** Declaring x² one-one on R (f(−1) = f(1)).

### 1.3 Composition of functions

**Definition.** For f: A → B, g: B → C, **(g∘f)(x) = g(f(x))**.

**Rules.** Composition is associative, generally not commutative. If f, g are one-one (onto), so is g∘f.

**Worked example.** f(x) = x + 1, g(x) = x²: (g∘f)(x) = (x+1)², (f∘g)(x) = x² + 1.

**Common errors.** Reading g∘f in the wrong order; g∘f applies f first, then g.

### 1.4 Inverse of a function

**Definition.** f has an **inverse** f⁻¹ iff f is bijective; f⁻¹(f(x)) = x.

**Rules.** (f⁻¹)⁻¹ = f; (g∘f)⁻¹ = f⁻¹∘g⁻¹. To find f⁻¹: write y = f(x), solve for x, swap.

**Worked example.** f(x) = (3x − 2)/5 → x = (5y + 2)/3, so f⁻¹(x) = **(5x + 2)/3**.

### 1.5 Binary operations (where retained)

**Definition.** A **binary operation** * on A is a function A × A → A. Identity e: a*e = a; inverse b: a*b = e.

**Key facts.** Commutative if a*b = b*a; associative if (a*b)*c = a*(b*c). Number of binary operations on n-element set is n^(n²).

**Worked example.** a*b = a + b − ab on R − {1}: identity e satisfies a + e − ae = a ⇒ e(1 − a) = 0 ⇒ e = **0**.

> ⚠️ Unverified — the syllabus says "where retained"; NCERT's rationalised syllabus has de-emphasised binary operations, so GSEB's current status was not confirmed.

### 1.6 Inverse trigonometric functions — definition, range, domain, principal value branches

**Definition.** Principal value branches:

| Function | Domain | Range (principal value) |
|---|---|---|
| sin⁻¹x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹x | [−1, 1] | [0, π] |
| tan⁻¹x | R | (−π/2, π/2) |
| cot⁻¹x | R | (0, π) |
| sec⁻¹x | R − (−1,1) | [0, π] − {π/2} |
| cosec⁻¹x | R − (−1,1) | [−π/2, π/2] − {0} |

**Worked example.** sin⁻¹(−1/2) = −π/6; cos⁻¹(−1/2) = 2π/3.

**Common errors.** Giving 5π/6 for sin⁻¹(1/2); principal value lies in the stated range only.

> **🧠 Mnemonic — ranges**
> **"Sin and Cosec: symmetric half; Cos and Sec: top half; Tan and Cot: open"**
> sin⁻¹/cosec⁻¹ in [−π/2, π/2]; cos⁻¹/sec⁻¹ in [0, π]; tan⁻¹ in (−π/2, π/2), cot⁻¹ in (0, π).
> *Why it sticks:* "co-" functions in the cosine family use the upper semicircle.

### 1.7 Graphs of inverse trigonometric functions

**Key facts.** The graph of y = sin⁻¹x is the reflection of sin x (restricted) about y = x. sin⁻¹ and tan⁻¹ increasing; cos⁻¹, cot⁻¹ decreasing. tan⁻¹x has horizontal asymptotes y = ±π/2.

### 1.8 Elementary properties of inverse trigonometric functions

**Rules.**
- sin(sin⁻¹x) = x for x ∈ [−1,1]; sin⁻¹(sin x) = x for x ∈ [−π/2, π/2].
- sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cos⁻¹(−x) = π − cos⁻¹x.
- sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2.
- tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] for xy < 1.
- 2tan⁻¹x = sin⁻¹[2x/(1+x²)] = cos⁻¹[(1−x²)/(1+x²)] = tan⁻¹[2x/(1−x²)].

**Worked example.** tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹[(5/6)/(1 − 1/6)] = tan⁻¹ 1 = **π/4**.

**Common errors.** Using the addition formula without checking xy < 1.

---

## Unit II — Algebra

### 2.1 Concept, notation, order, types of matrices

**Definition.** A **matrix** is a rectangular array of m rows and n columns (order m × n). Types: row, column, square, diagonal, scalar, identity, zero, upper/lower triangular.

**Key facts.** A = [a_ij]; number of elements = mn.

### 2.2 Equality of matrices

**Definition.** A and B are **equal** if same order and equal corresponding entries.

**Worked example.** [[x, 2],[3, y]] = [[1, 2],[3, 4]] ⇒ x = 1, y = 4.

### 2.3 Operations — addition, multiplication, scalar multiplication and properties

**Rules.** Add only same-order matrices. AB defined iff columns of A = rows of B; (AB)_ij = Σ a_ik b_kj. A + B = B + A; A(BC) = (AB)C; A(B + C) = AB + AC; AB ≠ BA in general; AB = O does not imply A = O or B = O.

**Worked example.** [[1,2],[3,4]]·[[0,1],[1,0]] = [[2,1],[4,3]].

**Common errors.** Assuming commutativity; (A + B)² ≠ A² + 2AB + B².

### 2.4 Transpose; symmetric and skew-symmetric matrices

**Definition.** A′ interchanges rows and columns. **Symmetric:** A′ = A; **skew-symmetric:** A′ = −A (diagonal zero).

**Rules.** (AB)′ = B′A′; any square A = ½(A + A′) + ½(A − A′).

> **🧠 Mnemonic — transpose of a product**
> **"Socks and Shoes"** — (AB)′ = B′A′ and (AB)⁻¹ = B⁻¹A⁻¹: reverse the order.
> *Why it sticks:* you put socks on first and take them off last.

### 2.5 Elementary row and column operations

**Key facts.** Three operations: interchange R_i ↔ R_j; multiply a row by a non-zero constant; add a multiple of one row to another. Used to compute A⁻¹ via [A | I] → [I | A⁻¹]. Do not mix row and column operations in the same inverse computation.

### 2.6 Invertible matrices

**Definition.** A square A is **invertible** if there exists B with AB = BA = I. Exists iff |A| ≠ 0 (non-singular); unique if it exists.

**Rules.** (A⁻¹)⁻¹ = A; (AB)⁻¹ = B⁻¹A⁻¹.

### 2.7 Determinant of a square matrix up to 3×3

**Rules.** 2×2: |A| = ad − bc. 3×3: expand along a row, Σ a_ij C_ij. |kA| = kⁿ|A| for order n. |AB| = |A||B|.

**Worked example.** |[[1,2,3],[0,1,4],[5,6,0]]| = 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = **1**.

**Common errors.** |kA| = k|A| (wrong for n = 3).

### 2.8 Properties of determinants

**Key facts.** |A′| = |A|. Swapping two rows changes sign. Two identical rows (or proportional) ⇒ 0. Multiplying a row by k multiplies |A| by k. Adding a multiple of a row to another leaves |A| unchanged. Triangular matrix: product of diagonal entries.

### 2.9 Minors and cofactors

**Definition.** **Minor** M_ij is the determinant after deleting row i and column j; **cofactor** C_ij = (−1)^(i+j) M_ij.

**Key facts.** Sum a_ij C_kj = 0 for i ≠ k (expansion with wrong row's cofactors).

### 2.10 Adjoint and inverse

**Rules.** adj A = transpose of the cofactor matrix; A(adj A) = |A| I; A⁻¹ = adj A / |A|; |adj A| = |A|^(n−1).

**Worked example.** A = [[2,3],[1,2]]: |A| = 1; adj A = [[2,−3],[−1,2]]; so A⁻¹ = [[2,−3],[−1,2]].

**Common errors.** Forgetting to transpose the cofactor matrix.

> **🧠 Mnemonic — 2×2 adjoint**
> **"Swap the diagonal, Negate the off-diagonal"**
> For [[a,b],[c,d]]: adj = [[d,−b],[−c,a]].
> *Why it sticks:* two moves: swap a ↔ d, flip signs on b and c.

### 2.11 Area of a triangle

**Rules.** Area = ½|det [[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]| (take absolute value). Three points are collinear iff the determinant = 0.

**Worked example.** (0,0), (4,0), (0,3): area = ½|4×3| = **6**.

### 2.12 Consistency and solution of a system of linear equations in three variables by the matrix method

**Rules.** AX = B. If |A| ≠ 0: unique solution X = A⁻¹B (consistent). If |A| = 0 and (adj A)B ≠ O: inconsistent. If |A| = 0 and (adj A)B = O: infinitely many solutions (or none, check further).

**Worked example.** x + y + z = 6; y + z = 5; z = 3 ⇒ |A| = 1, solution **x = 1, y = 2, z = 3**.

**Common errors.** Multiplying B·A⁻¹ instead of A⁻¹B.

---

## Unit III — Calculus

### 3.1 Continuity and differentiability

**Definition.** f is **continuous** at c if lim_{x→c} f(x) = f(c) (LHL = RHL = f(c)). **Differentiable** at c if f′(c) = lim_{h→0} [f(c+h) − f(c)]/h exists (LHD = RHD).

**Key facts.** Differentiable ⇒ continuous, not conversely (|x| at 0). Sums, products, quotients (denominator ≠ 0), compositions of continuous functions are continuous.

**Worked example.** f(x) = |x| at 0: LHD = −1, RHD = 1 ⇒ not differentiable though continuous.

### 3.2 Derivative of composite functions, chain rule, derivatives of inverse trigonometric functions, implicit functions

**Rules.** dy/dx = (dy/du)(du/dx). d/dx sin⁻¹x = 1/√(1−x²); cos⁻¹x: −1/√(1−x²); tan⁻¹x: 1/(1+x²); cot⁻¹x: −1/(1+x²); sec⁻¹x: 1/(|x|√(x²−1)); cosec⁻¹x: −1/(|x|√(x²−1)). Implicit: differentiate both sides w.r.t. x and solve for dy/dx.

**Worked example.** x² + y² = 25: 2x + 2y y′ = 0 ⇒ y′ = **−x/y**.

> **🧠 Mnemonic — inverse trig derivatives**
> **"Co- functions Carry the Minus"** — derivatives of cos⁻¹, cot⁻¹, cosec⁻¹ are the negatives of sin⁻¹, tan⁻¹, sec⁻¹.

### 3.3 Derivatives of exponential and logarithmic functions

**Rules.** d/dx eˣ = eˣ; d/dx aˣ = aˣ ln a; d/dx ln x = 1/x; d/dx log_a x = 1/(x ln a).

### 3.4 Logarithmic differentiation

**Rules.** For y = f(x)^g(x), take ln: ln y = g ln f ⇒ y′/y = g′ ln f + g f′/f.

**Worked example.** y = xˣ: ln y = x ln x ⇒ y′ = xˣ(1 + ln x).

**Common errors.** Treating xˣ with the power rule or the exponential rule alone.

### 3.5 Derivative of functions in parametric form

**Rules.** x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt).

**Worked example.** x = a cos θ, y = a sin θ: dy/dx = −cot θ.

### 3.6 Second-order derivatives

**Rules.** d²y/dx² = d/dx(dy/dx). Parametric: d²y/dx² = [d/dt(dy/dx)]/(dx/dt).

**Worked example.** y = x³: y″ = 6x.

### 3.7 Rolle's and Lagrange's Mean Value Theorems (without proof) and geometric interpretation

**Definition.** **Rolle:** f continuous on [a,b], differentiable on (a,b), f(a) = f(b) ⇒ ∃ c with f′(c) = 0. **Lagrange (MVT):** ∃ c ∈ (a,b) with f′(c) = [f(b) − f(a)]/(b − a).

**Key facts.** Geometrically: a tangent parallel to the x-axis (Rolle) or to the chord (MVT).

**Worked example.** f(x) = x² on [1,3]: f′(c) = 2c = (9−1)/2 = 4 ⇒ c = **2**.

### 3.8 Applications of derivatives — rate of change

**Rules.** dy/dx = rate of change of y w.r.t. x. Related rates via the chain rule. Sphere: V = (4/3)πr³, S = 4πr²; circle area A = πr².

**Worked example.** Radius of circle grows at 2 cm/s: dA/dt = 2πr·2 = **4πr** cm²/s (r = 5: 20π).

### 3.9 Increasing and decreasing functions

**Rules.** f′(x) > 0 on an interval ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing.

**Worked example.** f(x) = x² − 4x: f′ = 2x − 4 > 0 for x > 2 — increasing on (2, ∞), decreasing on (−∞, 2).

### 3.10 Tangents and normals

**Rules.** Slope of tangent m = dy/dx at (x₁,y₁); tangent y − y₁ = m(x − x₁); normal slope = −1/m; normal y − y₁ = −(1/m)(x − x₁).

**Worked example.** y = x² at (1,1): tangent y = 2x − 1; normal y − 1 = −(x−1)/2.

### 3.11 Approximation

**Rules.** f(x + Δx) ≈ f(x) + f′(x)Δx; Δy ≈ dy = f′(x)Δx.

**Worked example.** √25.3 ≈ 5 + 0.3/(2×5) = **5.03**.

### 3.12 Maxima and minima (first and second derivative tests)

**Rules.** Critical point: f′(c) = 0. First derivative test: sign change + to − = local max, − to + = local min. Second derivative: f″(c) < 0 ⇒ max; f″(c) > 0 ⇒ min; f″(c) = 0 ⇒ inconclusive. Absolute extrema on [a,b] also check endpoints.

**Worked example.** f = x³ − 3x: f′ = 3x² − 3 = 0 ⇒ x = ±1; f″(1) = 6 > 0 ⇒ min **−2**; f″(−1) < 0 ⇒ max **2**.

> **🧠 Mnemonic — second derivative test**
> **"Positive = Pit (min), Negative = Peak (max)"**
> *Why it sticks:* f″ > 0 curves up like a cup (a minimum).

### 3.13 Integration as inverse of differentiation

**Definition.** ∫f(x)dx = F(x) + C where F′ = f. Standard results: ∫xⁿ dx = xⁿ⁺¹/(n+1) (n ≠ −1); ∫1/x = ln|x|; ∫eˣ = eˣ; ∫sin = −cos; ∫cos = sin; ∫sec² = tan; ∫cosec² = −cot; ∫sec tan = sec; ∫1/√(1−x²) = sin⁻¹x; ∫1/(1+x²) = tan⁻¹x.

**Common errors.** Omitting the constant C in indefinite integrals.

### 3.14 Integration by substitution

**Rules.** ∫f(g(x)) g′(x) dx: put t = g(x). ∫f′(x)/f(x) dx = ln|f(x)| + C. ∫tan x = ln|sec x|; ∫cot x = ln|sin x|.

**Worked example.** ∫2x cos(x²) dx: t = x², dt = 2x dx ⇒ **sin(x²) + C**.

### 3.15 Integration by partial fractions

**Rules.** Proper rational function: (px+q)/((x−a)(x−b)) = A/(x−a) + B/(x−b). Repeated factor (x−a)²: A/(x−a) + B/(x−a)². Quadratic factor: (Ax+B)/(x²+c). Improper: divide first.

**Worked example.** ∫dx/((x−1)(x−2)) = ∫[1/(x−2) − 1/(x−1)]dx = **ln|(x−2)/(x−1)| + C**.

### 3.16 Integration by parts

**Rules.** ∫u v dx = u∫v dx − ∫(u′∫v dx)dx. ∫eˣ[f(x) + f′(x)]dx = eˣ f(x) + C.

**Worked example.** ∫x eˣ dx = x eˣ − eˣ + C.

> **🧠 Mnemonic — choosing u (ILATE)**
> **"ILATE"**
> I — Inverse trig; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential. Pick u from the earliest.
> *Why it sticks:* a standard acronym; "I Love A Tasty Elaichi chai".

### 3.17 Standard integrals

**Rules.** ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/(x²−a²) = (1/2a)ln|(x−a)/(x+a)|; ∫dx/√(a²−x²) = sin⁻¹(x/a); ∫dx/√(x²±a²) = ln|x + √(x²±a²)|; ∫√(a²−x²)dx = (x/2)√(a²−x²) + (a²/2)sin⁻¹(x/a); ∫√(x²+a²)dx = (x/2)√(x²+a²) + (a²/2)ln|x + √(x²+a²)|.

### 3.18 Definite integrals as a limit of a sum

**Definition.** ∫ₐᵇ f(x)dx = lim_{n→∞} h Σ f(a + rh), h = (b−a)/n.

**Worked example.** ∫₀² x dx with h = 2/n: h Σ(rh) = h² n(n−1)/2 = 2(n−1)/n → **2** as n → ∞ (area of triangle base 2, height 2).

### 3.19 Fundamental Theorem of Calculus

**Definition.** (1) If A(x) = ∫ₐˣ f(t)dt then A′(x) = f(x). (2) ∫ₐᵇ f(x)dx = F(b) − F(a) where F′ = f.

**Worked example.** ∫₁² 3x² dx = 8 − 1 = **7**.

### 3.20 Properties of definite integrals

**Rules.** ∫ₐᵇ f(x) = ∫ₐᵇ f(a+b−x); ∫₀ᵃ f(x) = ∫₀ᵃ f(a−x); ∫₋ₐᵃ f = 2∫₀ᵃ f if f even, 0 if f odd; ∫₀²ᵃ f(x) = 2∫₀ᵃ f(x) if f(2a−x) = f(x), 0 if f(2a−x) = −f(x).

**Worked example.** ∫₀^{π/2} sin x/(sin x + cos x) dx = π/4 (use a+b−x).

### 3.21 Area under simple curves — lines, circles, parabolas, ellipses

**Rules.** Area under y = f(x) from a to b = ∫|y|dx. Circle x² + y² = a²: πa². Ellipse x²/a² + y²/b² = 1: πab. Parabola y² = 4ax and x² = 4ay: common area 16a²/3. Area bounded by y² = 4ax and its latus rectum = 8a²/3.

**Worked example.** Area of ellipse quadrant, a = 3, b = 2 → πab/4 = **3π/2**.

### 3.22 Area between two curves

**Rules.** Area = ∫ₐᵇ [f(x) − g(x)] dx where f ≥ g; find intersection points first.

**Worked example.** y = x and y = x²: x = 0, 1; area = ∫₀¹(x − x²)dx = 1/2 − 1/3 = **1/6**.

### 3.23 Differential equations — order and degree

**Definition.** **Order** = highest derivative; **degree** = power of the highest derivative after clearing radicals/fractions (only for polynomial equations).

**Worked example.** (d²y/dx²)³ + (dy/dx)² = 0: order 2, degree 3.

### 3.24 General and particular solutions, formation

**Key facts.** General solution has n arbitrary constants for an nth-order equation; particular solution fixes them. Formation: differentiate n times and eliminate constants.

**Worked example.** y = Ax: y′ = A, so y = xy′, giving xy′ − y = 0.

### 3.25 Solution by separation of variables

**Rules.** Write f(x)dx = g(y)dy and integrate.

**Worked example.** dy/dx = xy ⇒ ∫dy/y = ∫x dx ⇒ ln|y| = x²/2 + C ⇒ y = A e^{x²/2}.

### 3.26 Homogeneous differential equations of first order and first degree

**Rules.** dy/dx = F(y/x): put y = vx ⇒ dy/dx = v + x dv/dx, then separate.

**Worked example.** dy/dx = (x + y)/x: v + x v′ = 1 + v ⇒ dv = dx/x ⇒ y = x(ln|x| + C).

### 3.27 Linear differential equations of the form dy/dx + Py = Q

**Rules.** Integrating factor IF = e^{∫P dx}; solution y·IF = ∫Q·IF dx + C. For dx/dy + P₁x = Q₁: IF = e^{∫P₁dy}.

**Worked example.** dy/dx + y = eˣ: IF = eˣ ⇒ y eˣ = e²ˣ/2 + C.

> **🧠 Mnemonic — differential equation method**
> **"Separate, Homogenise, Integrate-factor" — "SHI"**
> S — separable (variables split); H — homogeneous (y = vx); I — linear (integrating factor).
> *Why it sticks:* matches the three standard types in the order of difficulty.

---

## Unit IV — Vectors and Three-Dimensional Geometry

### 4.1 Vectors and scalars

**Definition.** A **vector** has magnitude and direction; a **scalar** has magnitude only (e.g. displacement vs distance).

### 4.2 Magnitude and direction; direction cosines and ratios

**Rules.** |a| = √(x² + y² + z²) for a = xi + yj + zk. Direction cosines l, m, n: l² + m² + n² = 1; l = cos α etc. Direction ratios a, b, c ∝ (l, m, n): l = a/√(a²+b²+c²).

**Worked example.** Direction ratios (2, 3, 6): |·| = 7 ⇒ DCs (2/7, 3/7, 6/7).

### 4.3 Types of vectors — equal, unit, zero, parallel, collinear

**Key facts.** Unit vector â = a/|a|. Zero vector has magnitude 0. Parallel/collinear vectors: a = λb. Negative of a: −a. Equal: same magnitude and direction.

### 4.4 Position vector

**Definition.** Position vector of P(x,y,z) relative to O: OP = xi + yj + zk. AB = OB − OA (**head minus tail**).

### 4.5 Components

**Rules.** Components along axes: a = a₁i + a₂j + a₃k; i, j, k unit vectors along x, y, z.

### 4.6 Addition

**Rules.** Triangle law: AB + BC = AC; parallelogram law. Commutative and associative; a + 0 = a.

### 4.7 Multiplication by a scalar

**Rules.** λa has magnitude |λ||a|; direction same if λ > 0, opposite if λ < 0. λ(a + b) = λa + λb.

### 4.8 Section formula

**Rules.** Internally in ratio m:n: R = (m b + n a)/(m + n); externally: (m b − n a)/(m − n). Midpoint: (a + b)/2.

**Worked example.** A(1,2,3), B(4,5,6), ratio 1:2: R = (2·A + 1·B)/3 = (2+4, 4+5, 6+6)/3 = **(2, 3, 4)**.

### 4.9 Scalar (dot) product and projection

**Rules.** a·b = |a||b| cosθ = a₁b₁ + a₂b₂ + a₃b₃. a·b = 0 ⇔ perpendicular. Projection of a on b = a·b/|b|; i·i = 1, i·j = 0.

**Worked example.** a = 2i + j + k, b = i − j + 2k: a·b = 2 − 1 + 2 = 3.

### 4.10 Vector (cross) product

**Rules.** a×b = |a||b| sinθ n̂ = determinant of [i j k; a₁ a₂ a₃; b₁ b₂ b₃]. a×b = −b×a; a×b = 0 ⇔ parallel. Area of parallelogram = |a×b|; triangle = ½|a×b|.

**Worked example.** i×j = k; a = (1,2,3), b = (2,1,0): a×b = (−3, 6, −3).

**Common errors.** Commuting a×b; mixing up sign of the j-component in the determinant.

> **🧠 Mnemonic — dot vs cross**
> **"Dot is a Dull number (scalar); Cross is a Creator of a new vector"**
> a·b gives a scalar with cosθ; a×b gives a vector with sinθ.
> *Why it sticks:* "cos-dot", "sin-cross" (cos→scalar, sin→vector).

### 4.11 Scalar triple product

**Rules.** [a b c] = a·(b×c) = det of rows a, b, c. Volume of parallelepiped = |[a b c]|; coplanar ⇔ [a b c] = 0. Cyclic: [a b c] = [b c a].

**Worked example.** a = (1,0,0), b = (0,1,0), c = (0,0,1): [a b c] = **1**.

### 4.12 Direction cosines and ratios of a line

**Rules.** For a line through (x₁,y₁,z₁) and (x₂,y₂,z₂): DR = (x₂−x₁, y₂−y₁, z₂−z₁). Angle between lines: cosθ = |l₁l₂ + m₁m₂ + n₁n₂| (DCs) or |a₁a₂+b₁b₂+c₁c₂|/(√Σa₁² √Σa₂²) (DRs).

### 4.13 Equation of a line in space — cartesian and vector form

**Rules.** Vector: r = a + λb. Cartesian: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c. Two points: (x−x₁)/(x₂−x₁) = ….

**Worked example.** Through (1,2,3) with DR (2,−1,4): (x−1)/2 = (y−2)/(−1) = (z−3)/4.

### 4.14 Coplanar and skew lines

**Definition.** **Coplanar** lines lie in one plane (intersect or parallel); **skew** lines are neither parallel nor intersecting.

**Rules.** Coplanar iff (a₂ − a₁)·(b₁ × b₂) = 0.

### 4.15 Shortest distance between two lines

**Rules.** Skew: d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|. Parallel lines (b common): d = |(a₂ − a₁) × b|/|b|.

**Worked example.** L₁: r = i + j + λ(2i − j + k); L₂: r = 2i + j − k + μ(3i − 5j + 2k). b₁×b₂ = (3, −1, −7), |b₁×b₂| = √59; a₂−a₁ = (1, 0, −1); dot = 3 + 7 = 10; **d = 10/√59**.

### 4.16 Plane — cartesian and vector equation

**Rules.** Normal form r·n̂ = d. Cartesian: ax + by + cz + d = 0 with normal (a,b,c). Through a point with normal: a(x−x₁) + b(y−y₁) + c(z−z₁) = 0. Intercept form x/a + y/b + z/c = 1. Through three points: determinant = 0.

### 4.17 Angle between two planes, between a line and a plane

**Rules.** Planes: cosθ = |n₁·n₂|/(|n₁||n₂|) (angle between normals). Line and plane: sinθ = |b·n|/(|b||n|). Parallel planes: n₁ ∝ n₂; perpendicular: n₁·n₂ = 0.

**Common errors.** Using cosθ for the line–plane angle.

### 4.18 Distance of a point from a plane

**Rules.** d = |ax₁ + by₁ + cz₁ + d₀|/√(a² + b² + c²). Distance between parallel planes ax+by+cz+d₁ = 0, +d₂ = 0: |d₁ − d₂|/√(a²+b²+c²).

**Worked example.** Distance of (1,2,3) from 2x − y + 2z + 1 = 0: |2 − 2 + 6 + 1|/3 = **7/3**.

> **🧠 Mnemonic — angle formulae**
> **"Line-Plane uses Sine; Plane-Plane uses Cosine"**
> *Why it sticks:* the plane's normal is perpendicular to the plane, so angle with the plane flips cos→sin.

---

## Unit V — Linear Programming

### 5.1 Introduction and related terminology — constraints, objective function, optimisation

**Definition.** A **linear programming problem (LPP)** optimises (max or min) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and **non-negativity** x, y ≥ 0. **Optimisation** means finding the best value of Z.

### 5.2 Graphical method of solution for problems in two variables

**Rules.** (1) Draw each constraint line; shade the half-plane. (2) Locate the feasible region. (3) Find corner points. (4) Evaluate Z at each corner. (5) Take max/min.

**Worked example.** Maximise Z = 3x + 2y: x + y ≤ 4, x ≤ 3, x, y ≥ 0. Corners: (0,0), (3,0), (3,1), (0,4). Z = 0, 9, 11, 8 ⇒ max **11** at (3, 1).

### 5.3 Feasible and infeasible regions, bounded and unbounded

**Definition.** **Feasible region:** set satisfying all constraints. **Infeasible:** no common points. **Bounded:** can be enclosed in a circle; **unbounded:** cannot.

### 5.4 Feasible and infeasible solutions

**Definition.** A point inside the feasible region is a **feasible solution**; outside, **infeasible**.

### 5.5 Optimal feasible solutions (up to three non-trivial constraints)

**Rules.** In a bounded region, max and min exist at corner points. Unbounded region: if max/min M exists, check the open half-plane ax + by > M (or < M) has no point in the feasible region.

**Common errors.** Taking an unbounded region's corner value as the answer without the half-plane test.

> **🧠 Mnemonic — LPP steps**
> **"Draw, Region, Corner, Test"**
> D — Draw lines; R — Region shading; C — Corner points; T — Test Z values.
> *Why it sticks:* four verbs in the order you act.

---

## Unit VI — Probability

### 6.1 Conditional probability

**Definition.** P(A|B) = P(A∩B)/P(B), P(B) ≠ 0.

**Worked example.** A die: A = even, B = ≥ 4. P(A|B) = P({4,6})/P({4,5,6}) = **2/3**.

### 6.2 Multiplication theorem

**Rules.** P(A∩B) = P(A)P(B|A) = P(B)P(A|B). For three events: P(A∩B∩C) = P(A)P(B|A)P(C|A∩B).

**Worked example.** Two cards without replacement: P(both aces) = 4/52 × 3/51 = **1/221**.

### 6.3 Independent events

**Definition.** A and B are **independent** if P(A∩B) = P(A)P(B).

**Common errors.** Confusing independent with mutually exclusive (exclusive events with positive probability are dependent).

### 6.4 Total probability

**Rules.** For a partition E₁,…,Eₙ of S: P(A) = Σ P(Eᵢ)P(A|Eᵢ).

**Worked example.** Bag I (2R, 1B), Bag II (1R, 2B), pick bag at random: P(R) = ½·2/3 + ½·1/3 = **1/2**.

### 6.5 Bayes' theorem

**Rules.** P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/Σ P(Eⱼ)P(A|Eⱼ).

**Worked example.** Using above, P(Bag I | red) = (½·2/3)/(½) = **2/3**.

**Common errors.** Forgetting that Bayes uses the total probability in the denominator.

> **🧠 Mnemonic — Bayes' theorem**
> **"Part over Whole"**: P(cause | effect) = (prior × likelihood) / total probability of the effect.
> *Why it sticks:* the numerator is one branch of the tree; the denominator is all branches ending in the effect.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function on the sample space. Its **probability distribution** lists xᵢ with pᵢ = P(X = xᵢ), pᵢ ≥ 0, Σpᵢ = 1.

**Worked example.** Two coins, X = number of heads: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4.

### 6.7 Mean and variance of a random variable

**Rules.** E(X) = μ = Σ xᵢpᵢ; Var(X) = E(X²) − [E(X)]²; SD = √Var.

**Worked example.** From above: E(X) = 0 + 1/2 + 1/2 = 1; E(X²) = 1/2 + 1 = 3/2; Var = 3/2 − 1 = **1/2**.

### 6.8 Bernoulli trials and binomial distribution

**Definition.** **Bernoulli trials:** finite independent trials, each with exactly two outcomes (success p, failure q = 1 − p), same p each time.

**Rules.** P(X = r) = ⁿC_r p^r q^(n−r); mean = np; variance = npq.

**Worked example.** 5 tosses, P(exactly 2 heads) = ⁵C₂(1/2)⁵ = 10/32 = **5/16**.

**Common errors.** Applying the binomial formula to dependent trials (draws without replacement).

> **🧠 Mnemonic — binomial moments**
> **"n-p, n-p-q"**: mean = np; variance = npq.
> *Why it sticks:* variance just adds q.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | Reflexive, Symmetric, Transitive |
| 2 | Inverse trig ranges | Sin and Cosec symmetric; Cos and Sec top half; Tan and Cot open | Principal value branches |
| 3 | Transpose / inverse of a product | Socks and Shoes | Reverse the order |
| 4 | 2×2 adjoint | Swap the diagonal, Negate the off-diagonal | adj [[a,b],[c,d]] = [[d,−b],[−c,a]] |
| 5 | Inverse trig derivatives | Co- functions Carry the Minus | cos⁻¹, cot⁻¹, cosec⁻¹ negative |
| 6 | Second-derivative test | Positive = Pit, Negative = Peak | f″ > 0 min, f″ < 0 max |
| 7 | Choosing u in parts | ILATE | Inverse, Log, Algebraic, Trig, Exponential |
| 8 | Differential equation types | SHI | Separable, Homogeneous, linear (Integrating factor) |
| 9 | Dot vs cross | Dot Dull, Cross Creator | Scalar cosθ; vector sinθ |
| 10 | Angle formulae in 3D | Line-Plane Sine; Plane-Plane Cosine | sinθ for line–plane; cosθ for plane–plane |
| 11 | LPP steps | Draw, Region, Corner, Test | Graphical method order |
| 12 | Bayes' theorem | Part over Whole | Branch over total |
| 13 | Binomial moments | n-p, n-p-q | Mean np, variance npq |

---

## Sources

- *Mathematics Part 1* and *Part 2*, Standard 12, GSSTB (NCERT-derived); NCERT Class 12 Mathematics.
- *Mathematics Exemplar*, GSSTB.
- Parent syllabus: `../GJ_Class-12_Science-PCM.md` (§3.3 Mathematics).
