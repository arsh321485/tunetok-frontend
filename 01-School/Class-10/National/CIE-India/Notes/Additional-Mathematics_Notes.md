---
notes_for: school|CIE-India|Class-10
board: CIE-India
level: Class 10 (Secondary) - IGCSE examination year
subject: Additional Mathematics (0606)
textbook: Cambridge IGCSE Additional Mathematics coursebooks (Hodder / CUP)
session: 2026-27
units_covered: 17
mnemonic_count: 20
last_written: 2026-10-07
---

# CIE-India Class 10 — Additional Mathematics (0606): Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-10.md` (section 3.8) · Endorsed texts: Cambridge IGCSE Additional Mathematics coursebooks (Hodder / CUP)*

## How to use these notes

The parent syllabus gives the paper structure and a one-line content list, not a sub-topic table. Each named content area is therefore a `## Unit`, and each named scope item (for example "factor/remainder theorem", "kinematics") gets its own `###`. Every sub-topic has a definition, key facts, rules, a worked example and common errors; memory triggers are marked 🧠 and gathered in the master list at the end.

> ⚠️ Unverified — the parent file lists only the topic names. The detailed content below follows the standard Cambridge IGCSE 0606 topic structure from memory; confirm against the official syllabus PDF (for example, which trigonometric formulae and vector applications are examined).

---

## Unit 0 — Exam structure

### 0.1 The two papers

**Definition.** Additional Mathematics 0606 has two calculator papers.

**Key facts**
1. Paper 1 and Paper 2: each 2 hours, 80 marks, 50% weighting.
2. Graded A*–E only (no F or G).
3. A scientific or graphic calculator is allowed; show working because method marks are awarded.
4. It is meant for students who enjoy algebra and are heading towards A-level Mathematics.

**Common errors.** Giving only a calculator answer for "show that" or "solve algebraically" questions.

---

## Unit 1 — Functions

### 1.1 Function, domain and range

**Definition.** A **function** assigns each input in the **domain** exactly one output; the set of outputs is the **range**.

**Key facts**
1. Notation `f(x) = 2x + 3` or `f : x ↦ 2x + 3`.
2. One-one and many-one mappings are functions; one-many are not.
3. Vertical line test: a vertical line meets the graph at most once.
4. Range comes from the graph; for `f(x) = x²` with `x ∈ ℝ` the range is `f(x) ≥ 0`.

**Worked example.** `f(x) = x² − 4x + 1`, `x ∈ ℝ`: `(x − 2)² − 3` so range `f(x) ≥ −3`.

**Common errors.** Confusing domain and range; forgetting to state the domain restriction.

### 1.2 Composite functions

**Definition.** `fg(x)` means `f(g(x))`: apply g first, then f.

**Key facts**
1. In general `fg(x) ≠ gf(x)`.
2. `f²(x)` means `ff(x)`, not squaring.

**Worked example.** `f(x) = 2x + 3`, `g(x) = x²`: `fg(x) = 2x² + 3`; `gf(x) = (2x + 3)²`.

**Common errors.** Doing f before g.

> **🧠 Mnemonic — order in composite functions**
> **"fg: g goes first"**
> f(g(x)) — the function nearest x acts first
> *Why it sticks:* "g" is next to x, like a person standing nearest the door who enters first.

### 1.3 Inverse functions

**Definition.** The **inverse** `f⁻¹` reverses f; it exists only if f is one-one.

**Key facts**
1. Swap x and y, then make y the subject.
2. `f f⁻¹(x) = x`. The graph of `f⁻¹` is the reflection of `f` in `y = x`.
3. Domain of `f⁻¹` = range of f; range of `f⁻¹` = domain of f.

**Worked example.** `f(x) = 2x + 3`: `y = 2x + 3 → x = (y − 3)/2`, so `f⁻¹(x) = (x − 3)/2`.

**Common errors.** Reading `f⁻¹` as 1/f.

### 1.4 Modulus functions

**Definition.** The **modulus** `|x|` is the non-negative size of x: `|x| = x` if `x ≥ 0`, `−x` if `x < 0`.

**Key facts**
1. `y = |f(x)|`: reflect the part of the graph below the x-axis upwards.
2. `|ax + b| = c` (c ≥ 0) gives `ax + b = c` or `ax + b = −c`.
3. `|ax + b| < c` gives `−c < ax + b < c`.

**Worked example.** `|2x − 1| = 5`: `2x − 1 = 5 → x = 3`; `2x − 1 = −5 → x = −2`. Check both.

**Common errors.** Missing the negative branch; not checking when the modulus appears on both sides.

---

## Unit 2 — Quadratic functions

### 2.1 Completing the square and turning points

**Definition.** A **quadratic** is `ax² + bx + c` (a ≠ 0). Completed square: `a(x + p)² + q`.

**Key facts**
1. Turning point `(−p, q)`; minimum if a > 0, maximum if a < 0.
2. Axis of symmetry `x = −p`.

**Worked example.** `x² − 6x + 5 = (x − 3)² − 4`: minimum −4 at x = 3.

**Common errors.** Wrong sign of p; forgetting to factor out a first.

### 2.2 The discriminant

**Definition.** The **discriminant** is `Δ = b² − 4ac`.

**Key facts**
1. `Δ > 0`: two distinct real roots. `Δ = 0`: one repeated root (line is a tangent). `Δ < 0`: no real roots (curve does not meet the x-axis or the line).
2. Roots by the formula: `x = (−b ± √(b² − 4ac)) / 2a`.
3. A quadratic `ax² + bx + c > 0` for all x if `a > 0` and `Δ < 0`.

**Worked example.** The line `y = 2x + k` touches `y = x² + 3`: `x² − 2x + (3 − k) = 0`; `Δ = 4 − 4(3 − k) = 4k − 8 = 0`, so `k = 2`.

**Common errors.** Using `Δ ≥ 0` for "two distinct roots"; mis-signing `−4ac`.

> **🧠 Mnemonic — discriminant outcomes**
> **"Plus two, Zero one, Minus none"**
> Δ > 0 — two real roots
> Δ = 0 — one (repeated) root
> Δ < 0 — no real roots
> *Why it sticks:* the signs match the number of roots.

### 2.3 Sketching quadratic graphs

**Definition.** A parabola is sketched using intercepts, turning point and shape.

**Key facts**
1. y-intercept is `c`. x-intercepts are the roots when they exist.
2. a > 0 gives a U-shape; a < 0 gives an ∩-shape.
3. Label turning point and intercepts.

**Common errors.** Drawing the wrong orientation; labelling the vertex with the wrong sign.

---

## Unit 3 — Equations and inequalities

### 3.1 Solving quadratic equations

**Definition.** A quadratic equation `ax² + bx + c = 0` is solved by factorising, completing the square or the formula.

**Key facts**
1. Equations reducible to quadratics: substitution such as `u = x²` or `u = √x`.
2. Always check for extraneous roots when squaring or taking logs.

**Worked example.** `x⁴ − 5x² + 4 = 0`: `u = x²`, `u² − 5u + 4 = 0`, `u = 1` or 4, so `x = ±1, ±2`.

**Common errors.** Stopping at `u`; dividing by x and losing the root x = 0.

> **🧠 Mnemonic — quadratic formula**
> **"x equals minus b, plus or minus the root of b-squared minus four a c, all over two a"** (sung to "Pop Goes the Weasel")
> x = (−b ± √(b² − 4ac)) / 2a
> *Why it sticks:* the tune fixes the order of the terms.

### 3.2 Quadratic inequalities

**Definition.** An inequality such as `ax² + bx + c < 0` is solved by sketching the parabola and reading the region.

**Key facts**
1. Find the roots, sketch, then choose the region above (>0) or below (<0) the x-axis.
2. For a positive-a parabola: `< 0` between the roots; `> 0` outside the roots.

**Worked example.** `x² − 5x + 6 < 0`: roots 2, 3; below the axis between them: `2 < x < 3`.

**Common errors.** Writing an "outside the roots" answer as one chain (`3 < x < 2` is impossible); it must be `x < 2 or x > 3`.

### 3.3 Modulus equations and inequalities

**Definition.** See 1.4; here applied to equations and inequalities.

**Key facts**
1. `|f(x)| > c`: `f(x) > c` or `f(x) < −c`.
2. Alternatively square both sides, e.g. `|x − 1| = |2x + 3|`.

**Worked example.** `|x − 1| = |2x + 3|`: `(x − 1)² = (2x + 3)²`; `x − 1 = 2x + 3 → x = −4`; `x − 1 = −2x − 3 → x = −2/3`.

**Common errors.** Squaring only one side.

---

## Unit 4 — Indices and surds

### 4.1 Laws of indices

**Definition.** An **index** (power) shows repeated multiplication.

**Key facts**
1. `aᵐ × aⁿ = aᵐ⁺ⁿ`; `aᵐ ÷ aⁿ = aᵐ⁻ⁿ`; `(aᵐ)ⁿ = aᵐⁿ`.
2. `a⁰ = 1`; `a⁻ⁿ = 1/aⁿ`; `a^(1/n) = ⁿ√a`; `a^(m/n) = (ⁿ√a)ᵐ`.
3. Solve `aˣ = b` by writing both sides to the same base.

**Worked example.** `8^(2/3) = (∛8)² = 4`. Solve `2^(x+1) = 32`: `x + 1 = 5`, `x = 4`.

**Common errors.** Adding bases; `(a + b)ⁿ = aⁿ + bⁿ`.

> **🧠 Mnemonic — index laws**
> **"Multiply add, divide subtract, power multiply"**
> Same base × — add indices
> Same base ÷ — subtract indices
> Power of a power — multiply indices
> *Why it sticks:* three verbs for three laws, in a row.

### 4.2 Surds and rationalising

**Definition.** A **surd** is an irrational root such as √2.

**Key facts**
1. `√a × √b = √(ab)`; `√a / √b = √(a/b)`.
2. Rationalise `1/√a` by × `√a/√a`; for `1/(a + √b)` multiply by the **conjugate** `(a − √b)`.
3. `(a + √b)(a − √b) = a² − b`.

**Worked example.** `1/(2 + √3) = (2 − √3)/(4 − 3) = 2 − √3`. Also `6/(3 − √2) = 6(3 + √2)/7`.

**Common errors.** Writing `√(a + b) = √a + √b`; leaving surds in the denominator.

---

## Unit 5 — Polynomials and the factor/remainder theorem

### 5.1 Polynomials and algebraic division

**Definition.** A **polynomial** is a sum of terms `aₙxⁿ`, n a non-negative integer; its **degree** is the highest power.

**Key facts**
1. Divide by long division or by inspection.
2. `f(x) = (divisor)(quotient) + remainder`.

**Worked example.** `x³ − 2x² − 5x + 6 ÷ (x − 1)` = `x² − x − 6`.

### 5.2 Remainder theorem

**Definition.** When f(x) is divided by `(x − a)` the **remainder** is `f(a)`.

**Key facts**
1. For `(ax − b)` the remainder is `f(b/a)`.

**Worked example.** `f(x) = 2x³ + x² − 3x + 4`, divide by `(x − 2)`: `f(2) = 16 + 4 − 6 + 4 = 18`.

**Common errors.** Using `f(−2)` for `(x − 2)`.

### 5.3 Factor theorem and solving cubics

**Definition.** `(x − a)` is a **factor** of f(x) if and only if `f(a) = 0`.

**Key facts**
1. Try factors of the constant term.
2. Divide, then factorise the quadratic.

**Worked example.** `f(x) = x³ − 2x² − 5x + 6`. `f(1) = 1 − 2 − 5 + 6 = 0`, `f(3) = 27 − 18 − 15 + 6 = 0`, `f(−2) = −8 − 8 + 10 + 6 = 0`. So `f(x) = (x − 1)(x − 3)(x + 2)`.

**Common errors.** Testing only positives; stopping before fully factorised.

> **🧠 Mnemonic — remainder and factor theorems**
> **"Plug in the opposite"**
> Divisor `(x − a)` — substitute `x = a`
> Result = remainder; if 0, a factor
> *Why it sticks:* the sign flips from the bracket to the substituted value.

---

## Unit 6 — Simultaneous equations

### 6.1 Linear and non-linear pairs

**Definition.** **Simultaneous equations** share solutions satisfying both; here one is linear and one non-linear.

**Key facts**
1. Make one variable the subject of the linear equation, substitute into the other.
2. Solutions are coordinate pairs; the number of intersections is given by the discriminant.
3. Always pair each x with its own y.

**Worked example.** `x + y = 5`, `x² + y² = 13`: `y = 5 − x`; `x² + 25 − 10x + x² = 13`; `x² − 5x + 6 = 0`; `x = 2` or `3`. Solutions `(2, 3)` and `(3, 2)`.

**Common errors.** Substituting into the same linear equation again; forgetting to find y.

> **🧠 Mnemonic — solving simultaneous equations**
> **"Subject, Substitute, Solve, Swap back"**
> Subject — rearrange the linear equation
> Substitute — into the quadratic
> Solve — the new quadratic
> Swap back — find the other variable
> *Why it sticks:* four S-words give the four steps.

---

## Unit 7 — Logarithmic and exponential functions

### 7.1 Logarithms and their laws

**Definition.** `log_a b = c` means `aᶜ = b` (a > 0, a ≠ 1, b > 0).

**Key facts**
1. `lg` is base 10; `ln` is base e. `log_a a = 1`; `log_a 1 = 0`.
2. `log_a(xy) = log_a x + log_a y`; `log_a(x/y) = log_a x − log_a y`; `log_a(xⁿ) = n log_a x`.
3. Change of base: `log_a b = log_c b / log_c a`.

**Worked example.** `log₂x + log₂(x − 2) = 3`: `x(x − 2) = 8`; `x² − 2x − 8 = 0`; `x = 4` or `−2`. Reject −2 (log of negative). `x = 4`.

**Common errors.** `log(x + y) = log x + log y`; failing to reject invalid roots.

> **🧠 Mnemonic — log laws**
> **"Product plus, Quotient minus, Power comes down"**
> log(xy) — add the logs
> log(x/y) — subtract the logs
> log(xⁿ) — n comes down in front
> *Why it sticks:* each law names its operation.

### 7.2 Exponential functions and e

**Definition.** An **exponential function** is `y = aˣ`; the natural one is `y = eˣ` where `e ≈ 2.718`.

**Key facts**
1. `eˣ` and `ln x` are inverses: `ln(eˣ) = x`, `e^(ln x) = x`.
2. Graph of `aˣ` passes through (0, 1), has x-axis asymptote, and is always positive.
3. `ln x` passes through (1, 0), asymptote the y-axis.
4. Solve `aˣ = b` using logs: `x = lg b / lg a`.

**Worked example.** `2ˣ = 7`: `x = lg 7 / lg 2 = 2.81`. `e^(2x) = 5`: `x = ½ ln 5 = 0.805`.

**Common errors.** Taking `ln` of a sum term by term.

### 7.3 Reducing to linear form

**Definition.** Non-linear data are changed into a straight-line form `Y = mX + c` to find constants.

**Key facts**
1. `y = axⁿ` → `lg y = n lg x + lg a` (plot `lg y` against `lg x`; gradient n).
2. `y = abˣ` → `lg y = (lg b)x + lg a`.
3. `y = a/x + b`: plot y against 1/x.

**Worked example.** If the plot of `lg y` against `lg x` has gradient 2 and intercept 0.3, `y = 10^0.3 x² ≈ 2x²`.

**Common errors.** Using the intercept as a rather than `lg a`.

---

## Unit 8 — Straight-line graphs

### 8.1 Gradient, equation, midpoint and distance

**Definition.** A straight line has equation `y = mx + c`; gradient `m = (y₂ − y₁)/(x₂ − x₁)`.

**Key facts**
1. Midpoint `((x₁ + x₂)/2, (y₁ + y₂)/2)`; length `√((x₂ − x₁)² + (y₂ − y₁)²)`.
2. `y − y₁ = m(x − x₁)`.
3. Parallel lines: equal gradients. Perpendicular: `m₁ m₂ = −1`.

**Worked example.** A(1, 2), B(5, 10): `m = 2`, midpoint (3, 6). The perpendicular bisector: `y − 6 = −½(x − 3)`.

**Common errors.** Using the same gradient for the perpendicular; mixing up the x and y differences.

> **🧠 Mnemonic — perpendicular gradients**
> **"Flip it and change the sign"**
> m → −1/m
> *Why it sticks:* two actions, two words: flip (reciprocal) and negate.

---

## Unit 9 — Circular measure

### 9.1 Radians, arc length and sector area

**Definition.** One **radian** is the angle subtended at the centre by an arc equal in length to the radius.

**Key facts**
1. `π rad = 180°`; `θ(rad) = θ° × π/180`.
2. Arc length `s = rθ`; sector area `A = ½r²θ` (θ in radians).
3. Segment area `= ½r²(θ − sin θ)`.
4. Perimeter of a sector = `2r + rθ`.

**Worked example.** r = 6 cm, θ = 1.2 rad: arc 7.2 cm; area `½ × 36 × 1.2 = 21.6 cm²`. Convert 150° = `5π/6` rad.

**Common errors.** Using degrees in `rθ`; calculator left in the wrong mode.

> **🧠 Mnemonic — circular measure**
> **"Arc is R-Theta, Area is half R-squared Theta"**
> s = rθ
> A = ½ r² θ
> *Why it sticks:* area is arc times half the radius.

---

## Unit 10 — Trigonometry

### 10.1 Trigonometric ratios, radians and special angles

**Definition.** For a right triangle: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.

**Key facts**
1. `sin 30° = ½`, `cos 60° = ½`, `tan 45° = 1`, `sin 60° = √3/2`, `tan 60° = √3`.
2. Exact angles in radians: `π/6, π/4, π/3, π/2`.
3. Graphs of `a sin(bx) + c`: amplitude |a|, period `360°/b` (or `2π/b`).
4. **Sign by quadrant** (CAST): all positive in quadrant 1; sin in 2; tan in 3; cos in 4.

**Worked example.** `2 sin x = 1`, 0° ≤ x ≤ 360°: `sin x = ½`; `x = 30°` or `150°`.

**Common errors.** Giving only one solution; mode errors between degrees and radians.

> **🧠 Mnemonic — ratios**
> **SOH-CAH-TOA**
> S — Sin = Opposite / Hypotenuse
> C — Cos = Adjacent / Hypotenuse
> T — Tan = Opposite / Adjacent
> *Why it sticks:* the standard chant, said as one word.

> **🧠 Mnemonic — signs by quadrant**
> **"All Students Take Calculus"** (ASTC, anticlockwise from quadrant 1)
> A — All positive
> S — Sin positive
> T — Tan positive
> C — Cos positive
> *Why it sticks:* walk round the quadrants in order.

### 10.2 Reciprocal functions and identities

**Definition.** `sec x = 1/cos x`, `cosec x = 1/sin x`, `cot x = 1/tan x`.

**Key facts**
1. `tan x = sin x / cos x`.
2. `sin²x + cos²x = 1`; `1 + tan²x = sec²x`; `1 + cot²x = cosec²x`.

**Worked example.** Prove `(1 − cos²x)/cos x = sin x tan x`: LHS = `sin²x/cos x = sin x · (sin x/cos x) = sin x tan x`.

**Common errors.** Reading `sin²x` as `sin(x²)`; cancelling terms inside a sum.

### 10.3 Compound- and double-angle formulae

**Definition.** Formulae giving trig ratios of sums and multiples of angles.

**Key facts**
1. `sin(A ± B) = sin A cos B ± cos A sin B`; `cos(A ± B) = cos A cos B ∓ sin A sin B`; `tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B)`.
2. `sin 2A = 2 sin A cos A`; `cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2 sin²A`.
3. `tan 2A = 2 tan A/(1 − tan²A)`.

> ⚠️ Unverified — which compound and double-angle formulae must be memorised versus supplied may vary by series; confirm with the current 0606 syllabus.

**Worked example.** `sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4`.

**Common errors.** Sign flip in the cosine formula (note the ∓).

> **🧠 Mnemonic — compound-angle pattern**
> **"Sin: sine-cos, cos-sine, same sign. Cos: cos-cos, sine-sine, sign flips"**
> sin(A+B) = sin A cos B + cos A sin B (sign kept)
> cos(A+B) = cos A cos B − sin A sin B (sign flipped)
> *Why it sticks:* sine keeps the sign, cosine opposes it.

---

## Unit 11 — Permutations and combinations

### 11.1 Factorials and permutations

**Definition.** A **permutation** is an arrangement in which order matters.

**Key facts**
1. `n! = n(n − 1)…1`; `0! = 1`.
2. `ⁿPᵣ = n!/(n − r)!`.
3. Arrangements with repeats: `n!/(p! q!…)`.
4. Restrictions (items together, or at the ends) are handled by treating a group as one object, or by choosing first the restricted positions.

**Worked example.** Letters of MATHS: 5! = 120. A 4-digit code from 1–9 with no repeats: `⁹P₄ = 9 × 8 × 7 × 6 = 3024`. Letters of "LEVEL": `5!/(2! 2!) = 30`.

**Common errors.** Using combinations when order matters.

### 11.2 Combinations

**Definition.** A **combination** is a selection in which order does not matter.

**Key facts**
1. `ⁿCᵣ = n!/(r!(n − r)!)`; `ⁿCᵣ = ⁿCₙ₋ᵣ`.
2. Multiply independent selections.

**Worked example.** A committee of 3 from 8: `⁸C₃ = 56`. Two boys from 5 and one girl from 4: `5C2 × 4C1 = 10 × 4 = 40`.

**Common errors.** Adding where the selections should be multiplied.

> **🧠 Mnemonic — P versus C**
> **"Permutation = Position, Combination = Committee"**
> P — order matters (positions)
> C — order does not matter (committee)
> *Why it sticks:* a committee has no ranks; a podium does.

---

## Unit 12 — Binomial expansion

### 12.1 Expansion of (a + b)ⁿ

**Definition.** The **binomial theorem** expands `(a + b)ⁿ` for positive integer n.

**Key facts**
1. `(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ`, r = 0 to n; n + 1 terms.
2. Pascal's triangle rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1.
3. General term `Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ`; powers of a fall while powers of b rise.

**Worked example.** `(1 + 2x)⁴ = 1 + 8x + 24x² + 32x³ + 16x⁴`. Coefficient of x³ in `(2 + x)⁵`: `⁵C₃ × 2² = 10 × 4 = 40`.

**Common errors.** Not raising the coefficient inside the bracket to the power (the 2 in `2x`); wrong r.

> **🧠 Mnemonic — binomial coefficients**
> **"Pascal's pyramid: add the two above"**
> Each entry is the sum of the two above it; edges are 1
> *Why it sticks:* a triangle you can rebuild in ten seconds.

---

## Unit 13 — Vectors

### 13.1 Vector notation, magnitude and operations

**Definition.** A **vector** has magnitude and direction; written as a column `(x, y)`, `a`, or `AB`.

**Key facts**
1. `|(x, y)| = √(x² + y²)`; unit vector = `v/|v|`.
2. Add component-wise; scalar multiples are parallel.
3. Position vector of A is `OA`; `AB = OB − OA`.
4. Parallel vectors are scalar multiples; **collinear** points: `AB = k BC`.
5. Midpoint M: `OM = ½(OA + OB)`; a point dividing AB in ratio m:n: `OP = (nOA + mOB)/(m + n)`.

**Worked example.** a = (3, 4): `|a| = 5`; unit vector `(3/5, 4/5)`. A(1, 2), B(5, 10): `AB = (4, 8)`.

**Common errors.** `AB = OA − OB` (wrong order); adding magnitudes instead of vectors.

> **🧠 Mnemonic — path vector**
> **"Head minus tail"**
> AB = (position of B, the head) − (position of A, the tail)
> *Why it sticks:* arrows have heads and tails; subtract the tail.

### 13.2 Geometric proofs and velocity problems

**Definition.** Use vectors to prove geometric results or to model motion.

**Key facts**
1. Two routes between the same points give an equation; compare coefficients when the vectors are not parallel.
2. Velocity = displacement ÷ time; for relative motion, resultant velocity is the vector sum.
3. Bearings: measured clockwise from north.

> ⚠️ Unverified — the depth of the vector-kinematics ("velocity") and ratio-proof content in the current 0606 syllabus should be checked.

**Worked example.** A moves at `(3, 4)` km/h from the origin: after 2 h its position is `(6, 8)`, speed `5` km/h.

**Common errors.** Mixing speed (scalar) and velocity (vector).

---

## Unit 14 — Differentiation

### 14.1 Gradient function and standard derivatives

**Definition.** The **derivative** `dy/dx` gives the gradient of the curve at any x.

**Key facts**
1. `d/dx (xⁿ) = n xⁿ⁻¹`; constants differentiate to 0.
2. `d/dx (eᵏˣ) = k eᵏˣ`; `d/dx (ln x) = 1/x`; `d/dx (sin x) = cos x`; `d/dx (cos x) = −sin x`; `d/dx (tan x) = sec²x`.
3. Linear arguments: `d/dx sin(ax + b) = a cos(ax + b)`.

**Worked example.** `y = 3x⁴ − 2x + 7`: `dy/dx = 12x³ − 2`. Tangent at x = 1: gradient 10, point (1, 8): `y − 8 = 10(x − 1)`.

**Common errors.** Forgetting `−sin x`; differentiating `eˣ` as `x eˣ⁻¹`.

> **🧠 Mnemonic — power rule**
> **"Bring it down, take one off"**
> xⁿ → n xⁿ⁻¹
> *Why it sticks:* two physical moves with the index.

### 14.2 Chain, product and quotient rules

**Definition.** Rules for differentiating composite functions, products and quotients.

**Key facts**
1. Chain: `dy/dx = dy/du × du/dx`.
2. Product: `d(uv)/dx = u dv/dx + v du/dx`.
3. Quotient: `d(u/v)/dx = (v du/dx − u dv/dx)/v²`.

**Worked example.** `y = (3x + 1)⁵`: `dy/dx = 15(3x + 1)⁴`. `y = x²eˣ`: `dy/dx = 2x eˣ + x² eˣ = x eˣ(2 + x)`.

**Common errors.** Reversing the quotient numerator; forgetting the inside derivative.

> **🧠 Mnemonic — quotient rule**
> **"Low d-high minus high d-low, over low squared"**
> (v·u′ − u·v′) / v²
> *Why it sticks:* a chant with a rhythm; "low" is the denominator.

### 14.3 Stationary points and optimisation

**Definition.** A **stationary point** has `dy/dx = 0`.

**Key facts**
1. `d²y/dx² > 0`: minimum; `< 0`: maximum; `= 0`: inconclusive (check gradient sign).
2. Increasing where `dy/dx > 0`; decreasing where `< 0`.
3. Optimisation: write the quantity as one variable, differentiate, set to 0, test.

**Worked example.** `y = x³ − 6x² + 9x`: `dy/dx = 3(x − 1)(x − 3)`; x = 1, y = 4 and `y″ = 6x − 12 = −6`, maximum; x = 3, y = 0, `y″ = 6`, minimum.

**Common errors.** Stating the stationary value instead of the x-coordinate (or vice versa); skipping the nature test.

> **🧠 Mnemonic — second-derivative test**
> **"Positive is a smile (minimum), Negative is a frown (maximum)"**
> y″ > 0 — minimum
> y″ < 0 — maximum
> *Why it sticks:* the face matches the curve shape.

### 14.4 Rates of change and connected rates

**Definition.** `dy/dt` is the rate of change of y with time t.

**Key facts**
1. Connected rates: `dy/dt = dy/dx × dx/dt`.
2. Small changes: `δy ≈ (dy/dx) δx`.

**Worked example.** A circle's radius grows at 2 cm/s. `A = πr²`, `dA/dt = 2πr × 2`; at r = 5: `20π ≈ 62.8 cm²/s`.

**Common errors.** Substituting the value before differentiating.

---

## Unit 15 — Integration

### 15.1 Indefinite integrals

**Definition.** **Integration** is the reverse of differentiation: `∫f(x)dx = F(x) + c`.

**Key facts**
1. `∫xⁿ dx = xⁿ⁺¹/(n + 1) + c` (n ≠ −1).
2. `∫(ax + b)ⁿ dx = (ax + b)ⁿ⁺¹/(a(n + 1)) + c`.
3. `∫eᵃˣ⁺ᵇ dx = eᵃˣ⁺ᵇ/a + c`; `∫1/(ax + b) dx = (1/a) ln|ax + b| + c`.
4. `∫sin(ax + b) dx = −(1/a) cos(ax + b) + c`; `∫cos(ax + b) dx = (1/a) sin(ax + b) + c`; `∫sec²(ax + b) dx = (1/a) tan(ax + b) + c`.
5. A point on the curve fixes `c`.

**Worked example.** `dy/dx = 6x − 2` through (1, 5): `y = 3x² − 2x + c`; `5 = 3 − 2 + c`, `c = 4`.

**Common errors.** Forgetting `+ c`; forgetting to divide by the coefficient of x.

> **🧠 Mnemonic — power integration**
> **"Add one, divide by the new"**
> xⁿ → xⁿ⁺¹ / (n + 1)
> *Why it sticks:* the exact opposite of "bring down, take one off".

### 15.2 Definite integrals and area

**Definition.** `∫ₐᵇ f(x) dx = F(b) − F(a)` gives the area under the curve between a and b (when f ≥ 0).

**Key facts**
1. Areas below the x-axis come out negative; take the modulus per region.
2. Area between curve and line: `∫(top − bottom) dx` between intersection points.

**Worked example.** `∫₀² (3x² + 2) dx = [x³ + 2x]₀² = 8 + 4 = 12`. Area between `y = 2x` and `y = x²`: `∫₀² (2x − x²) dx = 4 − 8/3 = 4/3`.

**Common errors.** Treating a negative result as an error; using the wrong order of limits.

---

## Unit 16 — Kinematics

### 16.1 Displacement, velocity and acceleration

**Definition.** **Kinematics** studies motion with displacement s, velocity v and acceleration a as functions of time t.

**Key facts**
1. `v = ds/dt`; `a = dv/dt = d²s/dt²`.
2. Reverse: `v = ∫a dt`; `s = ∫v dt` (use initial conditions for c).
3. Particle at **instantaneous rest** when v = 0; changes direction when v changes sign.
4. **Distance** is total path (add the magnitudes of each section); **displacement** is the change in position.

**Worked example.** `s = t³ − 6t² + 9t`: `v = 3t² − 12t + 9 = 3(t − 1)(t − 3)`; rest at t = 1, 3. `a = 6t − 12`; at t = 1 `a = −6`. s(1) = 4, s(3) = 0, so distance in the first 3 s = 4 + 4 = 8, displacement 0.

**Common errors.** Reporting displacement as distance; taking a = 0 as no motion.

> **🧠 Mnemonic — S-V-A ladder**
> **"Down differentiates, up integrates"**
> s → v → a — differentiate each step
> a → v → s — integrate each step
> *Why it sticks:* a three-rung ladder: the arrow down is d/dt, the arrow up is ∫.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Composite functions | fg: g goes first | f(g(x)): inner acts first |
| 2 | Discriminant | Plus two, Zero one, Minus none | Δ>0 two roots; Δ=0 one; Δ<0 none |
| 3 | Quadratic formula | Pop Goes the Weasel tune | x = (−b ± √(b²−4ac))/2a |
| 4 | Index laws | Multiply add, divide subtract, power multiply | Laws of indices |
| 5 | Remainder/factor theorem | Plug in the opposite | (x − a) → f(a) |
| 6 | Simultaneous equations | Subject, Substitute, Solve, Swap back | Four steps |
| 7 | Log laws | Product plus, Quotient minus, Power comes down | Three laws |
| 8 | Perpendicular gradients | Flip it and change the sign | m → −1/m |
| 9 | Arc and sector | Arc is R-Theta, Area is half R-squared Theta | s = rθ; A = ½r²θ |
| 10 | Trig ratios | SOH-CAH-TOA | Sin, Cos, Tan ratios |
| 11 | Signs by quadrant | All Students Take Calculus | A, S, T, C |
| 12 | Compound angles | Sine keeps the sign, cosine flips | sin(A±B), cos(A±B) |
| 13 | P versus C | Permutation = Position, Combination = Committee | Order matters or not |
| 14 | Binomial coefficients | Pascal's pyramid | Add the two above |
| 15 | Vector path | Head minus tail | AB = OB − OA |
| 16 | Power rule | Bring it down, take one off | xⁿ → n xⁿ⁻¹ |
| 17 | Quotient rule | Low d-high minus high d-low, over low squared | (vu′ − uv′)/v² |
| 18 | Second derivative test | Positive is a smile, Negative is a frown | Min / Max |
| 19 | Power integration | Add one, divide by the new | xⁿ⁺¹/(n+1) |
| 20 | Kinematics ladder | Down differentiates, up integrates | s, v, a |

---

## Sources

- Parent syllabus: `01-School/Class-10/National/CIE-India/CIE-India_Class-10.md` (section 3.8).
- Cambridge IGCSE Additional Mathematics 0606 syllabus (Cambridge International) — topic detail from memory; see the unverified notes above.
- Cambridge IGCSE Additional Mathematics coursebooks (Hodder / CUP).
