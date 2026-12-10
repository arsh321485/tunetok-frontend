---
notes_for: school|TN|Class-11|Science-PCM
board: Tamil Nadu State Board (Samacheer Kalvi, TN DGE)
level: Class 11 (Higher Secondary First Year, Science-PCM)
subject: Mathematics
textbook: Mathematics, Standard Eleven, Volume I and II (Tamil Nadu Textbook and Educational Services Corporation)
session: 2026-27
units_covered: 12
mnemonic_count: 27
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Science (PCM) — Mathematics: Complete Study Notes

*Based on §3.3 of `../TN_Class-11_Science-PCM.md` · Textbook: **Mathematics, Standard Eleven**, Vol. I and II, TN Textbook Corporation (Samacheer Kalvi)*

## How to use these notes

The twelve chapters follow the syllabus table in order. Every semicolon-separated sub-topic in the syllabus has its own `###` heading, numbered chapter.sub-topic. Each section gives a definition, key facts, formulas, a worked example with steps, common errors and, where there is a list or sequence, a mnemonic marked 🧠. All mnemonics are collected in the Master List at the end. Paper pattern: 90 theory + 10 internal.

---

## Chapter 1 — Sets, Relations and Functions

### 1.1 Sets and set operations

**Definition.** A **set** is a well-defined collection of distinct objects (elements). Operations: **union** A ∪ B = {x : x ∈ A or x ∈ B}; **intersection** A ∩ B = {x : x ∈ A and x ∈ B}; **difference** A − B = {x : x ∈ A, x ∉ B}; **complement** A′ = U − A; **symmetric difference** A Δ B = (A − B) ∪ (B − A).

**Key facts**
1. De Morgan's laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
2. Distributive laws: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C); A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).
3. A − B = A ∩ B′. Sets A and B are **disjoint** if A ∩ B = φ.
4. A set with n elements has 2ⁿ subsets.

**Formulas**
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
- n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(A ∩ C) + n(A ∩ B ∩ C)

**Worked example.** In a class of 60, 35 like tea, 30 like coffee and 10 like both. How many like neither?
1. n(T ∪ C) = 35 + 30 − 10 = 55.
2. Neither = 60 − 55 = 5.

**Common errors.** Forgetting to subtract the intersection (counting it twice); writing (A ∪ B)′ = A′ ∪ B′ (the symbol must flip); confusing A − B with B − A.

> **🧠 Mnemonic — De Morgan: break the bar, change the sign**
> **"BREAK–FLIP"**
> B — Bar (complement) is broken over each set
> R — Result keeps each set complemented
> E — Each set gets its own prime
> A — ∪ becomes ∩ (and vice versa)
> K — Keep the same number of terms
> *Why it sticks:* snapping a bar over a bridge flips its direction.

### 1.2 Intervals and neighbourhoods

**Definition.** An **interval** is a subset of R containing every real number between two endpoints. Open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. A **neighbourhood** of a point a is an open interval (a − δ, a + δ), δ > 0, i.e. |x − a| < δ. A **deleted neighbourhood** excludes a itself: 0 < |x − a| < δ.

**Key facts**
1. Length of any interval with endpoints a < b is b − a.
2. Infinite intervals: (a, ∞), [a, ∞), (−∞, b), (−∞, b], (−∞, ∞) = R. ∞ is never included (always a round bracket).
3. |x − a| < δ ⇔ a − δ < x < a + δ.

**Worked example.** Write |x − 3| ≤ 2 as an interval.
1. −2 ≤ x − 3 ≤ 2.
2. Add 3: 1 ≤ x ≤ 5, so x ∈ [1, 5].

**Common errors.** Using a square bracket next to ∞; reading (2, 5) as including 2; mixing the order of inequalities when multiplying by a negative number.

### 1.3 Cartesian product

**Definition.** The **Cartesian product** of A and B is A × B = {(a, b) : a ∈ A, b ∈ B}, the set of all ordered pairs.

**Key facts**
1. (a, b) = (c, d) iff a = c and b = d. Order matters: A × B ≠ B × A unless A = B (or one is empty).
2. n(A × B) = n(A) · n(B).
3. A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).
4. A × φ = φ.
5. R × R = R² is the coordinate plane.

**Worked example.** A = {1, 2}, B = {a, b, c}. A × B = {(1,a),(1,b),(1,c),(2,a),(2,b),(2,c)}, so n = 2 × 3 = 6; B × A has the same count but different pairs.

**Common errors.** Treating (1, a) and (a, 1) as the same; forgetting that n(A × A) = [n(A)]².

### 1.4 Relations — domain, range, types

**Definition.** A **relation** R from A to B is any subset of A × B. **Domain** = set of first components; **range** = set of second components; **codomain** = B.

**Key facts**
1. Number of relations from A to B = 2^(n(A)·n(B)).
2. Types of relation on a set A: **reflexive** ((a, a) ∈ R for all a), **symmetric** ((a, b) ∈ R ⇒ (b, a) ∈ R), **transitive** ((a, b), (b, c) ∈ R ⇒ (a, c) ∈ R), **equivalence** (all three), **anti-symmetric**.
3. **Inverse relation** R⁻¹ = {(b, a) : (a, b) ∈ R}.
4. Identity, universal and empty relations are the trivial examples.

**Worked example.** On A = {1, 2, 3}, R = {(1,1),(2,2),(3,3),(1,2),(2,1)}. Reflexive: all three (a, a) present, yes. Symmetric: (1,2) and (2,1) both present, yes. Transitive: (1,2),(2,1) give (1,1), present; (2,1),(1,2) give (2,2), present; yes. So R is an equivalence relation.

**Common errors.** Checking symmetric with only one pair; claiming transitivity without testing every chain; forgetting that "reflexive" needs every element of A.

> **🧠 Mnemonic — Equivalence relation properties**
> **"RST"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* "Rest" - an equivalence relation is at rest; all three must hold.

### 1.5 Functions — one-one, onto, bijections

**Definition.** A **function** f : A → B assigns to each x ∈ A exactly one f(x) ∈ B. A is the domain, B the codomain, {f(x)} the range.

**Key facts**
1. **One-one (injective):** f(x₁) = f(x₂) ⇒ x₁ = x₂. Horizontal-line test: no horizontal line cuts the graph twice.
2. **Onto (surjective):** range = codomain.
3. **Bijection:** one-one and onto.
4. If n(A) = m and n(B) = n: number of functions = nᵐ; number of one-one functions = n!/(n − m)! (n ≥ m); bijections (m = n) = n!.
5. **Many-one** is a function that is not one-one.

**Worked example.** Show f : R → R, f(x) = 2x + 3 is a bijection.
1. One-one: 2x₁ + 3 = 2x₂ + 3 ⇒ x₁ = x₂.
2. Onto: for y ∈ R put x = (y − 3)/2, then f(x) = y.
3. Both hold, so f is a bijection.

**Common errors.** Calling x² : R → R one-one (f(2) = f(−2)); ignoring the codomain when testing onto; confusing "function" with "relation" (one input, two outputs is not a function).

### 1.6 Constants and variables

**Definition.** A **constant** keeps a fixed value in a given discussion; a **variable** can take different values from a set. An **independent variable** is the input, a **dependent variable** the output.

**Key facts**
1. In y = mx + c, x and y are variables; m and c are (arbitrary) constants.
2. A constant function f(x) = k has range {k}.
3. Standard function types: polynomial, rational, modulus |x|, greatest integer [x], signum, exponential, logarithmic, trigonometric.
4. Greatest integer function [x] = largest integer ≤ x, e.g. [−1.5] = −2.

**Worked example.** For f(x) = [x], find f(2.7) + f(−2.7). f(2.7) = 2; f(−2.7) = −3. Sum = −1.

**Common errors.** Taking [−2.7] as −2 (it is −3, the greatest integer not exceeding it); thinking a constant function is not a function.

### 1.7 Composition of functions

**Definition.** For f : A → B and g : B → C, the **composite** g∘f : A → C is (g∘f)(x) = g(f(x)). The inner function acts first.

**Key facts**
1. In general f∘g ≠ g∘f (not commutative).
2. Composition is associative: h∘(g∘f) = (h∘g)∘f.
3. The range of f must lie in the domain of g.
4. Composite of two bijections is a bijection.

**Worked example.** f(x) = 2x + 1, g(x) = x². Then (g∘f)(x) = (2x + 1)² = 4x² + 4x + 1 and (f∘g)(x) = 2x² + 1. At x = 1: 9 and 3, which differ.

**Common errors.** Reading g∘f as "g first"; assuming commutativity.

### 1.8 Inverse function

**Definition.** If f : A → B is a bijection, its **inverse** f⁻¹ : B → A satisfies f⁻¹(f(x)) = x and f(f⁻¹(y)) = y.

**Key facts**
1. Only bijections have inverses.
2. The graph of f⁻¹ is the reflection of the graph of f in the line y = x.
3. (g∘f)⁻¹ = f⁻¹∘g⁻¹ (reverse order, like removing socks and shoes).
4. f⁻¹(x) is not 1/f(x).

**Worked example.** Find the inverse of f(x) = (3x − 2)/5.
1. y = (3x − 2)/5.
2. 5y = 3x − 2, so x = (5y + 2)/3.
3. f⁻¹(x) = (5x + 2)/3.
Check: f(f⁻¹(x)) = (3(5x + 2)/3 − 2)/5 = (5x + 2 − 2)/5 = x.

**Common errors.** Confusing f⁻¹ with the reciprocal; forgetting to restrict the domain (e.g. x² has an inverse only on x ≥ 0).

### 1.9 Graphing functions using transformations (translation, reflection, stretching)

**Definition.** A **transformation** moves or reshapes the graph of y = f(x) in a systematic way.

**Key facts**
1. **Translation:** y = f(x) + k shifts up k; y = f(x − h) shifts right h (left if h < 0).
2. **Reflection:** y = −f(x) in the x-axis; y = f(−x) in the y-axis; y = |f(x)| folds the part below the x-axis upward.
3. **Stretching:** y = a f(x) stretches vertically by factor a; y = f(bx) compresses horizontally by factor 1/b.
4. Order: do horizontal changes inside, vertical changes outside.

**Worked example.** Sketch y = (x − 2)² + 3 from y = x².
1. Start with parabola y = x², vertex (0, 0).
2. x − 2: shift right 2, vertex (2, 0).
3. +3: shift up 3, vertex (2, 3). Axis x = 2.

**Common errors.** Moving f(x − 2) to the left (it moves right); mixing up y = f(−x) and y = −f(x).

> **🧠 Mnemonic — Transformation direction of y = f(x − h) + k**
> **"INSIDE-OPPOSITE, OUTSIDE-OBEY"**
> I — Inside the bracket (x − h): moves opposite to the sign
> O — Outside (+ k): moves the way the sign says
> *Why it sticks:* the argument is "sneaky", so inside changes work backwards.

---

## Chapter 2 — Basic Algebra

### 2.1 The real number system

**Definition.** The **real numbers** R are all rational and irrational numbers; each corresponds to a point on the number line. **Rational** numbers are p/q (q ≠ 0, p, q integers) with terminating or recurring decimals; **irrational** numbers (√2, π, e) have non-terminating, non-recurring decimals.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. Between any two reals there are infinitely many rationals and irrationals (density).
3. Order axioms: if a < b then a + c < b + c; if c > 0, ac < bc; if c < 0, ac > bc.
4. Closure, commutativity, associativity, identity (0, 1), inverses and distributivity hold in R.
5. Sum of a rational and an irrational is irrational; √p is irrational for prime p.

**Worked example.** Express 0.272727... = 0.2̅7̅ as a fraction.
1. x = 0.2727...; 100x = 27.2727...
2. 99x = 27, so x = 27/99 = 3/11.

**Common errors.** Calling π = 22/7 exactly (22/7 is an approximation); assuming sum of two irrationals is irrational (√2 + (−√2) = 0).

> **🧠 Mnemonic — Number-set nesting**
> **"Naughty Wolves Zip Quietly Round"**
> N — Natural, W — Whole, Z — Integers, Q — Rational, R — Real
> *Why it sticks:* each word is a bigger ripple around the last.

### 2.2 Absolute value and its properties

**Definition.** The **absolute value** |x| = x if x ≥ 0 and −x if x < 0; it is the distance of x from 0.

**Key facts**
1. |x| ≥ 0; |x| = 0 iff x = 0; |−x| = |x|.
2. |xy| = |x||y|; |x/y| = |x|/|y| (y ≠ 0).
3. |x|² = x²; √(x²) = |x|.
4. Triangle inequality: |x + y| ≤ |x| + |y|; also |x − y| ≥ ||x| − |y||.
5. |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a (a > 0).

**Worked example.** Solve |2x − 3| ≤ 5.
1. −5 ≤ 2x − 3 ≤ 5.
2. −2 ≤ 2x ≤ 8.
3. −1 ≤ x ≤ 4, so x ∈ [−1, 4].

**Common errors.** Writing |x| > a as −a > x > a (impossible; it is a union); thinking √(x²) = x for negative x; solving |x| = −3 (no solution).

### 2.3 Linear inequalities

**Definition.** A **linear inequality** in one variable has the form ax + b < 0 (or >, ≤, ≥), a ≠ 0.

**Key facts**
1. Adding or subtracting the same number does not change the sign.
2. Multiplying or dividing by a positive number keeps the sign; by a negative number **reverses** it.
3. Solution set is an interval, shown on the number line (open circle for strict, filled for ≤ or ≥).
4. Systems: take the intersection of the solution sets.

**Worked example.** Solve 3 − 2x < 7 and graph.
1. −2x < 4.
2. Divide by −2 and flip: x > −2.
3. Solution (−2, ∞), open circle at −2, arrow right.

**Common errors.** Forgetting to flip the sign when dividing by a negative; crossing multiplying an inequality by a variable of unknown sign.

### 2.4 Quadratic functions — nature of roots, quadratic inequalities

**Definition.** A **quadratic function** is f(x) = ax² + bx + c, a ≠ 0. Its roots satisfy ax² + bx + c = 0.

**Formulas**
- Roots: x = (−b ± √D) / 2a, where discriminant **D = b² − 4ac**.
- Sum of roots α + β = −b/a; product αβ = c/a. Equation: x² − (α + β)x + αβ = 0.
- D > 0: two distinct real roots; D = 0: equal real roots; D < 0: complex conjugate roots. If a, b, c are rational and D is a perfect square, roots are rational.
- Vertex at x = −b/2a; parabola opens up if a > 0.

**Quadratic inequalities.** For (x − α)(x − β) < 0 with α < β, the solution is α < x < β; for > 0 it is x < α or x > β.

**Worked example.** Solve x² − 5x + 6 > 0.
1. Factor: (x − 2)(x − 3) > 0.
2. Roots 2 and 3 divide the line into three parts; test signs: positive for x < 2, negative between, positive for x > 3.
3. Solution (−∞, 2) ∪ (3, ∞).

**Common errors.** Writing "2 < x < 3" for a "> 0" inequality; wrong sign of the sum of roots (−b/a); applying D to a non-quadratic.

> **🧠 Mnemonic — Nature of roots from D**
> **"POSITIVE-TWO, ZERO-ONE, NEGATIVE-NONE"**
> D > 0 — two real roots
> D = 0 — one repeated real root
> D < 0 — no real roots
> *Why it sticks:* counts go 2, 1, 0 as D falls.

### 2.5 Polynomial and rational functions

**Definition.** A **polynomial** is P(x) = aₙxⁿ + ... + a₁x + a₀ (aₙ ≠ 0), degree n. A **rational function** is P(x)/Q(x), Q(x) ≠ 0.

**Key facts**
1. **Remainder theorem:** the remainder when P(x) is divided by (x − a) is P(a).
2. **Factor theorem:** (x − a) is a factor iff P(a) = 0.
3. A polynomial of degree n has at most n real roots (exactly n complex roots counted with multiplicity).
4. Rational function is **proper** if deg P < deg Q, else improper (divide first).
5. Domain of P/Q excludes zeros of Q.

**Worked example.** Factorise P(x) = x³ − 6x² + 11x − 6.
1. P(1) = 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor.
2. Divide: P(x) = (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3).

**Common errors.** Testing P(−a) when the factor is (x − a); forgetting the domain restriction on rational functions; dividing out a common factor but retaining the excluded point.

### 2.6 Partial fractions

**Definition.** **Partial fractions** express a proper rational function as a sum of simpler fractions with denominators the factors of Q(x).

**Rules**
- Distinct linear factors: P/((x − a)(x − b)) = A/(x − a) + B/(x − b).
- Repeated factor: P/((x − a)²(x − b)) = A/(x − a) + B/(x − a)² + C/(x − b).
- Irreducible quadratic: P/((x − a)(x² + bx + c)) = A/(x − a) + (Bx + C)/(x² + bx + c).
- If improper, divide first.

**Worked example.** Resolve (3x + 5)/((x − 1)(x + 3)).
1. 3x + 5 = A(x + 3) + B(x − 1).
2. x = 1: 8 = 4A, A = 2. x = −3: −4 = −4B, B = 1.
3. Result: 2/(x − 1) + 1/(x + 3).

**Common errors.** Skipping the power terms for repeated factors; using constant numerators over a quadratic; not dividing an improper fraction first.

### 2.7 Exponents and radicals

**Definition.** aⁿ = a × a × ... × a (n times). a⁰ = 1 (a ≠ 0), a⁻ⁿ = 1/aⁿ, a^(1/n) = ⁿ√a (principal root), a^(m/n) = (ⁿ√a)ᵐ.

**Laws**
- aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ / aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; (ab)ⁿ = aⁿbⁿ; (a/b)ⁿ = aⁿ/bⁿ.
- ⁿ√a · ⁿ√b = ⁿ√(ab); ⁿ√a / ⁿ√b = ⁿ√(a/b).
- Rationalising: 1/(√a + √b) = (√a − √b)/(a − b).

**Worked example.** Simplify 1/(3 + √2).
1. Multiply by (3 − √2)/(3 − √2).
2. Denominator 9 − 2 = 7. Result: (3 − √2)/7.

**Common errors.** (a + b)² = a² + b² (wrong; there is the 2ab term); 0⁰ treated as 1 without comment; a^m · b^n combined when bases differ.

### 2.8 Logarithms and their properties

**Definition.** For a > 0, a ≠ 1, x > 0: **log_a x = y ⇔ aʸ = x**.

**Properties**
1. log_a(mn) = log_a m + log_a n.
2. log_a(m/n) = log_a m − log_a n.
3. log_a(mⁿ) = n log_a m.
4. Change of base: log_a b = log_c b / log_c a; log_a b = 1/log_b a.
5. log_a 1 = 0; log_a a = 1; a^(log_a x) = x.
6. Common log base 10; natural log base e ≈ 2.718.

**Worked example.** Given log 2 = 0.3010, find log 50. log 50 = log(100/2) = 2 − 0.3010 = 1.6990.

**Common errors.** log(m + n) = log m + log n (false); taking logs of zero or negatives; forgetting the base in change of base.

> **🧠 Mnemonic — Log laws**
> **"PQR: Product-Sum, Quotient-Difference, Raise-Multiply"**
> P — log of product = sum of logs
> Q — log of quotient = difference
> R — log of power = power times log
> *Why it sticks:* each operation drops one level (× to +, ÷ to −, power to ×).

### 2.9 Applications of algebra in real life

**Definition.** Real-life problems are modelled by forming equations or inequalities from word statements, then solving them.

**Key facts**
1. Define variables clearly, with units.
2. Typical models: simple/compound interest, mixtures, speed-distance-time, break-even, geometric growth.
3. Compound amount A = P(1 + r/100)ⁿ. Break-even when cost = revenue.
4. Check answer against the context (a length cannot be negative).

**Worked example.** A principal of ₹10,000 at 10% compound interest p.a. for 2 years.
1. A = 10000 × (1.1)² = 10000 × 1.21 = ₹12,100.
2. Interest = ₹2,100.

**Common errors.** Using simple interest for compound problems; accepting a negative root for a physical quantity; mismatching units of time and rate.

---

## Chapter 3 — Trigonometry

### 3.1 A recall of basic results

**Definition.** In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec, sec, cot are the reciprocals of sin, cos, tan.

**Key facts**
1. sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
2. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
3. Complementary: sin(90° − θ) = cos θ, tan(90° − θ) = cot θ.
4. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Worked example.** If sin θ = 3/5 (θ acute), find cos θ and tan θ.
1. cos θ = √(1 − 9/25) = 4/5.
2. tan θ = 3/4.

**Common errors.** Mis-remembering the table; sin²θ written as sin θ²; tan 90° given a value.

> **🧠 Mnemonic — Ratios**
> **"SOH-CAH-TOA"**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* the standard chant worldwide.

### 3.2 Degree and radian measure

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. 1 degree = 1/360 of a revolution.

**Formulas**
- π radians = 180°; 1 rad = 180°/π ≈ 57.3°; 1° = π/180 rad.
- Arc length **s = rθ** (θ in radians); sector area = ½r²θ.
- Degree-minute-second: 1° = 60′, 1′ = 60″.

**Worked example.** Convert 135° to radians and find the arc on a circle of radius 6 cm.
1. 135 × π/180 = 3π/4.
2. s = 6 × 3π/4 = 9π/2 ≈ 14.14 cm.

**Common errors.** Using s = rθ with θ in degrees; forgetting π when converting; mixing up the conversion factor direction.

### 3.3 Trigonometric functions, their domains, ranges, signs and graphs

**Definition.** For a point P(x, y) on the unit circle at angle θ: cos θ = x, sin θ = y, tan θ = y/x (x ≠ 0).

**Key facts**
1. sin and cos: domain R, range [−1, 1], period 2π. tan: domain R except odd multiples of π/2, range R, period π.
2. cosec θ: θ ≠ nπ, range |y| ≥ 1; sec θ: θ ≠ (2n+1)π/2, |y| ≥ 1; cot θ: θ ≠ nπ, range R.
3. sin, tan, cot, cosec are odd; cos, sec are even.
4. Signs by quadrant: I all +; II only sin (cosec); III only tan (cot); IV only cos (sec).
5. Reduction: sin(π − θ) = sin θ, cos(π − θ) = −cos θ, sin(π + θ) = −sin θ, tan(π + θ) = tan θ, sin(2π − θ) = −sin θ.
6. Graph of sin: passes through origin, amplitude 1, one wave per 2π; cos starts at 1 (a shift of π/2 from sin).

**Worked example.** Find sin 150° and cos 240°.
1. sin 150° = sin(180° − 30°) = sin 30° = 1/2 (II quadrant, sin +).
2. cos 240° = cos(180° + 60°) = −cos 60° = −1/2 (III quadrant, cos −).

**Common errors.** Wrong sign in quadrant; applying "180° ± θ" rules but changing the function; treating tan as having range [−1, 1].

> **🧠 Mnemonic — Signs by quadrant**
> **"ASTC — All Silver Tea Cups"**
> A — All positive (I)
> S — Sin positive (II)
> T — Tan positive (III)
> C — Cos positive (IV)
> *Why it sticks:* read anticlockwise from quadrant I.

### 3.4 Trigonometric identities

**Definition.** An **identity** is an equation true for all admissible values of the angle.

**Key facts**
1. sin²θ + cos²θ = 1; sec²θ − tan²θ = 1; cosec²θ − cot²θ = 1.
2. sin θ cosec θ = 1, cos θ sec θ = 1, tan θ cot θ = 1.
3. Method to prove: convert to sin and cos, work on the more complex side, simplify.
4. Useful: (sin θ + cos θ)² = 1 + 2 sin θ cos θ.

**Worked example.** Prove (1 − cos θ)/(1 + cos θ) = (cosec θ − cot θ)².
1. RHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)²/sin²θ.
2. sin²θ = (1 − cos θ)(1 + cos θ).
3. RHS = (1 − cos θ)²/[(1 − cos θ)(1 + cos θ)] = (1 − cos θ)/(1 + cos θ) = LHS.

**Common errors.** Working on both sides simultaneously; cancelling terms across a sum (not product); dropping squares.

### 3.5 Compound, multiple and sub-multiple angles

**Definition.** **Compound angles** are A ± B; **multiple angles** 2A, 3A; **sub-multiple angles** A/2.

**Formulas**
- sin(A ± B) = sin A cos B ± cos A sin B
- cos(A ± B) = cos A cos B ∓ sin A sin B
- tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)
- sin 2A = 2 sin A cos A = 2 tan A/(1 + tan²A)
- cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A = (1 − tan²A)/(1 + tan²A)
- tan 2A = 2 tan A/(1 − tan²A)
- sin 3A = 3 sin A − 4 sin³A; cos 3A = 4cos³A − 3 cos A; tan 3A = (3 tan A − tan³A)/(1 − 3 tan²A)
- Half angle: sin(A/2) = ±√((1 − cos A)/2); cos(A/2) = ±√((1 + cos A)/2)

**Worked example.** Find sin 75°.
1. 75° = 45° + 30°.
2. sin 75° = sin45 cos30 + cos45 sin30 = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).

**Common errors.** Sign mismatch in the cos formula (cos(A + B) has a minus); writing sin 2A = 2 sin A; ignoring ± in half-angle formulas.

> **🧠 Mnemonic — Compound angle formulas**
> **"Sin: Sam Cuts Cake Sweetly; Cos: Cats Cut Sausages Sadly"**
> sin(A+B) = sin·cos + cos·sin (S C C S)
> cos(A+B) = cos·cos − sin·sin (C C S S, sign flips)
> *Why it sticks:* the letter order matches the product order; for cos the sign flips ("sadly").

### 3.6 Sum-to-product and product-to-sum formulae

**Formulas**
- sin C + sin D = 2 sin((C + D)/2) cos((C − D)/2)
- sin C − sin D = 2 cos((C + D)/2) sin((C − D)/2)
- cos C + cos D = 2 cos((C + D)/2) cos((C − D)/2)
- cos C − cos D = −2 sin((C + D)/2) sin((C − D)/2)
- 2 sin A cos B = sin(A + B) + sin(A − B)
- 2 cos A sin B = sin(A + B) − sin(A − B)
- 2 cos A cos B = cos(A + B) + cos(A − B)
- 2 sin A sin B = cos(A − B) − cos(A + B)

**Definition.** These convert sums of trigonometric ratios into products (useful for factorising) and the reverse (useful for integration).

**Worked example.** Simplify (sin 5x + sin 3x)/(cos 5x + cos 3x).
1. Numerator = 2 sin 4x cos x; denominator = 2 cos 4x cos x.
2. Result = tan 4x.

**Common errors.** Missing the minus in cos C − cos D; using (C − D) and (C + D) in the wrong places.

### 3.7 Trigonometric equations and general solutions

**Definition.** A **trigonometric equation** is true only for particular angles; its **general solution** lists all of them using an integer n.

**Formulas**
- sin θ = sin α ⇒ θ = nπ + (−1)ⁿ α
- cos θ = cos α ⇒ θ = 2nπ ± α
- tan θ = tan α ⇒ θ = nπ + α
- sin θ = 0 ⇒ θ = nπ; cos θ = 0 ⇒ θ = (2n + 1)π/2; tan θ = 0 ⇒ θ = nπ
- Principal solution: smallest numerical value in [0, 2π).

**Worked example.** Solve 2 sin²θ − sin θ − 1 = 0.
1. Factor: (2 sin θ + 1)(sin θ − 1) = 0.
2. sin θ = −1/2 = sin(−π/6) ⇒ θ = nπ + (−1)ⁿ(−π/6) = nπ − (−1)ⁿ π/6.
3. sin θ = 1 = sin(π/2) ⇒ θ = 2nπ + π/2.

**Common errors.** Giving only the principal value; dividing out a trigonometric factor and losing roots; using 2nπ for sine equations.

### 3.8 Properties of triangles — sine rule, cosine rule, projection formula, area

**Formulas** (sides a, b, c opposite A, B, C; s = (a + b + c)/2; R circumradius)
- **Sine rule:** a/sin A = b/sin B = c/sin C = 2R.
- **Cosine rule:** a² = b² + c² − 2bc cos A; cos A = (b² + c² − a²)/(2bc).
- **Projection formula:** a = b cos C + c cos B (and cyclic).
- **Area** Δ = ½ab sin C = √(s(s − a)(s − b)(s − c)) (Heron).
- Also Δ = abc/(4R) = rs (r inradius). Napier's analogy: (a − b)/(a + b) = tan((A − B)/2) / tan((A + B)/2).

**Worked example.** a = 7, b = 8, c = 9: area by Heron.
1. s = 12.
2. Δ = √(12 × 5 × 4 × 3) = √720 = 12√5 ≈ 26.83 square units.

**Common errors.** Applying sine rule for SAS directly (use cosine rule first); a mismatch between the side and the opposite angle.

> **🧠 Mnemonic — Which rule when**
> **"ASA/AAS → Sine; SAS/SSS → Cosine"**
> Two angles known → use Sine rule
> Included angle (SAS) or all sides (SSS) → use Cosine rule
> *Why it sticks:* "S-S-S has no angle, so Cos(t) of the situation".

### 3.9 Solution of triangles and applications (heights and distances)

**Definition.** To **solve a triangle** is to find all sides and angles from three suitable data. **Angle of elevation** is the angle above the horizontal to the line of sight; **angle of depression** is below it.

**Key facts**
1. Draw the figure; mark right angles; set up tan = height/distance.
2. Angles of elevation/depression from the same horizontal level are equal (alternate angles).
3. For two observations use two equations in two unknowns (h and distance).
4. Sum of angles of a triangle = 180°.

**Worked example.** From a point 30 m from the foot of a tower the elevation of the top is 60°. Find the height.
1. tan 60° = h/30.
2. h = 30√3 ≈ 51.96 m.

**Worked example 2.** From the top of a 50 m cliff the angle of depression of a boat is 30°. Distance: tan 30° = 50/d, d = 50√3 ≈ 86.6 m.

**Common errors.** Measuring the angle from the vertical; wrong triangle for two-observation problems; forgetting the observer's height.

---

## Chapter 4 — Combinatorics and Mathematical Induction

### 4.1 Fundamental principles of counting — addition and multiplication rules

**Definition.** **Multiplication rule:** if one task can be done in m ways and, after it, a second in n ways, the two together can be done in m × n ways. **Addition rule:** if two tasks are mutually exclusive (cannot be done together) with m and n ways, either one can be done in m + n ways.

**Key facts**
1. "AND" (successive stages) means multiply; "OR" (alternatives) means add.
2. Extends to any number of stages.
3. Digits problems: fill places one by one, restricting the leading digit first.

**Worked example.** How many 3-digit numbers can be formed from digits 1–5 if repetition is allowed? Each place has 5 choices: 5 × 5 × 5 = 125. Without repetition: 5 × 4 × 3 = 60.

**Common errors.** Adding where stages are successive; overlooking the condition that a number cannot start with 0; counting overlapping cases in the addition rule.

> **🧠 Mnemonic — Which rule**
> **"AND = ×, OR = +"**
> A — And: tasks follow each other, multiply
> O — Or: tasks are alternatives, add
> *Why it sticks:* "AND" is greater (grows more); "OR" offers choices.

### 4.2 Factorials

**Definition.** For a positive integer n, **n! = n(n − 1)(n − 2)...3 · 2 · 1**, with **0! = 1**.

**Key facts**
1. n! = n × (n − 1)!.
2. 5! = 120, 6! = 720, 7! = 5040, 8! = 40320.
3. Number of trailing zeros in n! = ⌊n/5⌋ + ⌊n/25⌋ + ...
4. Simplify ratios by cancelling: n!/(n − r)! = n(n − 1)...(n − r + 1).

**Worked example.** Simplify 10!/(7! · 3!). = (10 × 9 × 8)/(3 × 2 × 1) = 720/6 = 120.

**Common errors.** Believing 0! = 0; (m + n)! = m! + n!; (2n)! = 2·n!.

### 4.3 Permutations — with and without repetition, circular permutations

**Definition.** A **permutation** is an arrangement of objects in a definite order.

**Formulas**
- Arrangements of r out of n distinct objects: **ⁿPᵣ = n!/(n − r)!**; ⁿPₙ = n!.
- With repetition allowed (r places, n choices each): nʳ.
- n objects where p are alike of one kind, q alike of another, r of third: n!/(p! q! r!).
- Circular arrangements of n distinct objects: (n − 1)!. If clockwise and anticlockwise are the same (necklace, garland): (n − 1)!/2.
- Restrictions: items together — treat as one block and multiply by internal arrangements; items never together — total minus together.

**Worked example.** Arrangements of the letters of MISSISSIPPI: n = 11, I ×4, S ×4, P ×2. Count = 11!/(4! 4! 2!) = 34650.

**Worked example 2.** 5 persons around a round table: (5 − 1)! = 24; with two particular persons together: treat as one block, (4 − 1)! × 2 = 12.

**Common errors.** Using n! for repeated letters; using n! for circular; forgetting the internal order of a block.

> **🧠 Mnemonic — Circular vs linear**
> **"FIX ONE, ARRANGE THE REST"**
> F — Fix one object to break symmetry
> then (n − 1)! for the rest
> *Why it sticks:* rotations are identical, so pinning one object kills them.

### 4.4 Combinations

**Definition.** A **combination** is a selection of objects where order does not matter.

**Formulas**
- **ⁿCᵣ = n!/(r!(n − r)!)** = ⁿPᵣ / r!.
- ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿC₀ = ⁿCₙ = 1; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.
- ⁿCₓ = ⁿCᵧ ⇒ x = y or x + y = n.
- Selection from n distinct objects (any number, at least one): 2ⁿ − 1.

**Worked example.** A committee of 3 from 6 men and 4 women with at least one woman. Total = ¹⁰C₃ = 120; all men = ⁶C₃ = 20. Answer = 100.

**Common errors.** Using permutation when order is irrelevant; computing "at least one" by direct cases and missing some (use complement); forgetting ⁿCᵣ = ⁿCₙ₋ᵣ to shorten.

### 4.5 Problems involving both

**Definition.** Many problems first **select** (combination) and then **arrange** (permutation): count = ⁿCᵣ × r!.

**Key facts**
1. Selection first, arrangement second.
2. Groups: dividing 2n objects into two equal unlabelled groups: (2n)!/(2 · (n!)²); labelled groups: (2n)!/(n!)².
3. Points/lines/polygons: lines through n points (no 3 collinear) = ⁿC₂; diagonals of an n-gon = ⁿC₂ − n; triangles = ⁿC₃.
4. Words with vowels together or in fixed places: block method.

**Worked example.** How many 4-letter words (not necessarily meaningful) from the letters of "EQUATION" with exactly 2 vowels? EQUATION has vowels E, U, A, I, O (5) and consonants Q, T, N (3). Choose 2 vowels ⁵C₂ = 10, 2 consonants ³C₂ = 3, arrange 4! = 24. Total = 10 × 3 × 24 = 720.

**Common errors.** Arranging before selecting; double counting equal groups; including degenerate cases (collinear points).

### 4.6 The principle of mathematical induction and its applications

**Definition.** The **principle of mathematical induction (PMI)** proves a statement P(n) for all natural numbers n ≥ n₀ by (i) **basis step**: P(n₀) is true; (ii) **inductive step**: if P(k) is true then P(k + 1) is true.

**Key facts**
1. Assume P(k) (the induction hypothesis) only in the inductive step.
2. Typical applications: sum formulas, divisibility, inequalities.
3. Σn = n(n + 1)/2; Σn² = n(n + 1)(2n + 1)/6; Σn³ = [n(n + 1)/2]².

**Worked example.** Prove 1 + 2 + ... + n = n(n + 1)/2.
1. n = 1: LHS = 1, RHS = 1·2/2 = 1. True.
2. Assume true for k: 1 + ... + k = k(k + 1)/2.
3. Add (k + 1): k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the formula for k + 1.
4. Hence true for all n ∈ N.

**Worked example 2.** Show 7ⁿ − 1 is divisible by 6. n = 1: 6 ✓. Assume 7ᵏ − 1 = 6m. Then 7ᵏ⁺¹ − 1 = 7(6m + 1) − 1 = 42m + 6 = 6(7m + 1) ✓.

**Common errors.** Omitting the basis step; in the inductive step assuming what is to be proved; failing to use the hypothesis.

> **🧠 Mnemonic — Steps of induction**
> **"BAIT: Basis, Assume, Induce, Transfer"**
> B — Basis: check n = 1
> A — Assume P(k) true
> I — Induce P(k + 1) from it
> T — Therefore true for all n
> *Why it sticks:* the hypothesis is the "bait" that pulls P(k + 1) in, like falling dominoes.

---

## Chapter 5 — Binomial Theorem, Sequences and Series

### 5.1 Binomial theorem for positive integral index

**Definition.** For positive integer n: **(a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + ... + ⁿCₙbⁿ**.

**Key facts**
1. n + 1 terms; exponents of a fall n to 0, of b rise 0 to n; each term has total degree n.
2. Coefficients are the entries of Pascal's triangle.
3. (a − b)ⁿ alternates signs.
4. Sum of coefficients (a = b = 1): 2ⁿ. Sum of even-place = sum of odd-place = 2ⁿ⁻¹.

**Worked example.** Expand (x + 2)⁴. = x⁴ + 4x³(2) + 6x²(4) + 4x(8) + 16 = x⁴ + 8x³ + 24x² + 32x + 16.

**Common errors.** Dropping the coefficient ⁿCᵣ; forgetting powers of the second term (2² = 4); wrong signs in (a − b)ⁿ.

### 5.2 General and middle terms

**Formulas**
- **General term:** Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.
- If n is even: one middle term, T₍ₙ/₂₎₊₁.
- If n is odd: two middle terms, T₍ₙ₊₁₎/₂ and T₍ₙ₊₃₎/₂.
- **Term independent of x**: set the power of x to 0.
- Coefficient of xᵐ: solve for r from the power.

**Worked example.** Find the term independent of x in (x² + 1/x)⁹.
1. Tᵣ₊₁ = ⁹Cᵣ (x²)⁹⁻ʳ (1/x)ʳ = ⁹Cᵣ x^(18 − 3r).
2. 18 − 3r = 0 ⇒ r = 6.
3. T₇ = ⁹C₆ = 84.

**Common errors.** Calling Tᵣ the general term (it is Tᵣ₊₁); using one middle term when n is odd; mistakes in the power of x.

### 5.3 Particular cases and applications

**Key facts**
1. (1 + x)ⁿ = 1 + ⁿC₁x + ⁿC₂x² + ... + xⁿ.
2. (1 − x)ⁿ alternates in sign; (1 + x)ⁿ + (1 − x)ⁿ keeps even powers only.
3. Approximation: (1 + x)ⁿ ≈ 1 + nx for small x.
4. Divisibility and remainders using expansions: write 11 = 10 + 1 or 9 = 10 − 1.
5. Showing ⁿC₀ + ⁿC₁ + ... + ⁿCₙ = 2ⁿ and alternating sum = 0.

**Worked example.** Find (1.01)¹⁰ correct to 3 decimals. = (1 + 0.01)¹⁰ = 1 + 10(0.01) + 45(0.0001) + 120(0.000001) ≈ 1 + 0.1 + 0.0045 + 0.00012 = 1.10462 ≈ 1.105.

**Worked example 2.** Remainder of 7⁹ ÷ 6: 7⁹ = (6 + 1)⁹, every term except the last is divisible by 6, so the remainder is 1.

**Common errors.** Using the approximation for large x; stopping the expansion too early for precision.

### 5.4 Finite sequences — AP, GP, HP, AM/GM/HM

**Definition.** A **sequence** is an ordered list a₁, a₂, ..., aₙ. **AP:** constant difference d. **GP:** constant ratio r. **HP:** reciprocals form an AP.

**Formulas**
- AP: aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l).
- GP: aₙ = a rⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1) (r ≠ 1); S∞ = a/(1 − r), |r| < 1.
- HP: nth term = 1/[a + (n − 1)d] where a, d from the reciprocal AP.
- Between a and b: **AM = (a + b)/2, GM = √(ab), HM = 2ab/(a + b)**.
- AM ≥ GM ≥ HM (for positive numbers) and GM² = AM · HM. Equality iff a = b.
- Three terms in AP: a − d, a, a + d; in GP: a/r, a, ar.

**Worked example.** Find the 10th term and the sum of 10 terms of 3, 7, 11, ...
1. a = 3, d = 4. a₁₀ = 3 + 9(4) = 39.
2. S₁₀ = 10/2 (3 + 39) = 210.

**Worked example 2.** GP 2, 6, 18, ...: sum of 5 terms = 2(3⁵ − 1)/2 = 242.

**Common errors.** Using n instead of n − 1; applying S∞ when |r| ≥ 1; treating HP as an AP.

> **🧠 Mnemonic — Order of the three means**
> **"A Great Hero: AM ≥ GM ≥ HM"**
> A — Arithmetic (largest)
> G — Geometric (middle)
> H — Harmonic (smallest)
> *Why it sticks:* alphabetical A, G, H also gives largest to smallest.

### 5.5 Finite series and summation formulae (Σn, Σn², Σn³)

**Formulas**
- **Σn = n(n + 1)/2**
- **Σn² = n(n + 1)(2n + 1)/6**
- **Σn³ = [n(n + 1)/2]²** (= (Σn)²)
- Σ(constant c) = nc; Σ(aᵢ ± bᵢ) = Σaᵢ ± Σbᵢ; Σ c aᵢ = c Σaᵢ.
- Sum of odd numbers 1 + 3 + ... + (2n − 1) = n².

**Worked example.** Sum 1² + 2² + ... + 10². = 10 × 11 × 21 / 6 = 385.

**Worked example 2.** Sum of the series 1·2 + 2·3 + ... + n(n + 1) = Σn² + Σn = n(n + 1)(2n + 1)/6 + n(n + 1)/2 = n(n + 1)(n + 2)/3.

**Common errors.** Σn³ forgotten as a square; incorrect factors in Σn²; treating Σ(n²) as (Σn)².

> **🧠 Mnemonic — Σn² formula**
> **"n, n+1, 2n+1, over 6"**
> Write the three factors in the order they grow, divide by six
> *Why it sticks:* "N N-plus-one 2N-plus-one, sixth" is a chant with a fixed rhythm.

### 5.6 Infinite sequences and series

**Definition.** An **infinite series** a₁ + a₂ + a₃ + ... has sum S = lim Sₙ if this limit exists (**convergent**); otherwise divergent.

**Key facts**
1. Infinite GP converges iff |r| < 1, with S∞ = a/(1 − r).
2. Recurring decimals are infinite GPs.
3. A necessary (not sufficient) condition for convergence: aₙ → 0.
4. 1 + 1/2 + 1/3 + ... (harmonic series) diverges even though aₙ → 0.

**Worked example.** Sum the series 1 + 1/3 + 1/9 + ... : a = 1, r = 1/3, S = 1/(1 − 1/3) = 3/2.

**Worked example 2.** 0.666... = 6/10 + 6/100 + ... = (6/10)/(1 − 1/10) = 2/3.

**Common errors.** Using the formula with |r| ≥ 1; assuming aₙ → 0 guarantees convergence.

### 5.7 Binomial, exponential and logarithmic series

**Formulas** (infinite series)
- **Binomial series:** (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + ... , valid for |x| < 1 and any real n (for positive integer n it terminates).
- **Exponential series:** eˣ = 1 + x + x²/2! + x³/3! + ... , all real x; e = 1 + 1/1! + 1/2! + ... ≈ 2.71828; aˣ = 1 + x ln a + (x ln a)²/2! + ...
- **Logarithmic series:** ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... , −1 < x ≤ 1; ln(1 − x) = −x − x²/2 − x³/3 − ...
- (1 − x)⁻¹ = 1 + x + x² + ...; (1 + x)⁻¹ = 1 − x + x² − ...

**Worked example.** Expand (1 + x)^(−2) up to x³: 1 + (−2)x + (−2)(−3)x²/2 + (−2)(−3)(−4)x³/6 = 1 − 2x + 3x² − 4x³.

**Worked example 2.** Find √1.02 approximately: (1 + 0.02)^(1/2) ≈ 1 + 0.01 − 0.00005 = 1.00995.

**Common errors.** Applying binomial series for |x| ≥ 1; forgetting factorials in the denominator; the log series has no factorials.

---

## Chapter 6 — Two Dimensional Analytical Geometry

### 6.1 Locus of a point

**Definition.** The **locus** of a point is the path traced by a point that moves under a given geometric condition; its **equation** is satisfied by all points of the locus and by no other.

**Key facts**
1. Steps: take a general point P(x, y); translate the condition into an equation in x and y; simplify.
2. Distance: PQ = √((x₂ − x₁)² + (y₂ − y₁)²). Section formula (m : n internal): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
3. Standard loci: circle (constant distance from a point), perpendicular bisector (equidistant from two points), parabola, ellipse.

**Worked example.** Find the locus of a point equidistant from A(1, 2) and B(3, 4).
1. PA² = PB²: (x − 1)² + (y − 2)² = (x − 3)² + (y − 4)².
2. −2x + 1 − 4y + 4 = −6x + 9 − 8y + 16.
3. 4x + 4y − 20 = 0, so **x + y = 5**, the perpendicular bisector of AB.

**Common errors.** Not squaring both sides consistently; leaving the equation unsimplified; fixing P to a specific point.

### 6.2 Straight lines — various forms of the equation, angle between two lines, distance of a point from a line, distance between parallel lines

**Forms of the equation**

| Form | Equation |
|---|---|
| Slope-intercept | y = mx + c |
| Point-slope | y − y₁ = m(x − x₁) |
| Two-point | (y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁) |
| Intercept | x/a + y/b = 1 |
| Normal (perpendicular) | x cos α + y sin α = p |
| General | Ax + By + C = 0 (slope −A/B) |
| Parametric/symmetric | (x − x₁)/cos θ = (y − y₁)/sin θ = r |

**Formulas**
- Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁).
- Parallel: m₁ = m₂; perpendicular: m₁ m₂ = −1.
- **Angle between lines:** tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.
- **Distance of point (x₁, y₁) from Ax + By + C = 0:** d = |Ax₁ + By₁ + C| / √(A² + B²).
- **Distance between parallel lines** Ax + By + C₁ = 0 and Ax + By + C₂ = 0: d = |C₁ − C₂| / √(A² + B²) (coefficients of x and y must match).

**Worked example.** Find the distance of (3, 4) from 3x + 4y − 5 = 0. d = |9 + 16 − 5|/5 = 20/5 = 4.

**Worked example 2.** Angle between y = 2x + 1 and y = 3x − 2: tan θ = |(2 − 3)/(1 + 6)| = 1/7.

**Common errors.** Using the parallel-line distance formula without matching coefficients; sign mistakes in the slope −A/B; forgetting the absolute value; missing that a vertical line has no slope.

> **🧠 Mnemonic — Forms of a line**
> **"SPITNG — Slope, Point, Intercept, Two-point, Normal, General"**
> S — Slope-intercept; P — Point-slope; I — Intercept; T — Two-point; N — Normal; G — General
> *Why it sticks:* "Spitting" with a G at the end; the list runs from simplest to most abstract.

### 6.3 Concurrency of lines

**Definition.** Three or more lines are **concurrent** if they pass through one common point.

**Key facts**
1. Lines a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0, a₃x + b₃y + c₃ = 0 are concurrent iff the determinant of their coefficients is zero.
2. Alternative: find the intersection of two lines and substitute in the third.
3. Concurrent lines in a triangle: medians (centroid), altitudes (orthocentre), perpendicular bisectors (circumcentre), angle bisectors (incentre).
4. Centroid = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).

**Worked example.** Show x + y − 3 = 0, 2x − y = 0 and x − 2y + 3 = 0 are concurrent.
1. Add first two: 3x = 3, x = 1, y = 2.
2. Third: 1 − 4 + 3 = 0 ✓. They meet at (1, 2).

**Common errors.** Checking only two of the three lines; sign errors when solving.

### 6.4 Family of lines

**Definition.** A **family of lines** is a set of lines sharing a common property, described by an equation with a parameter.

**Key facts**
1. Lines through the intersection of L₁ = 0 and L₂ = 0: **L₁ + λL₂ = 0**.
2. Lines parallel to ax + by + c = 0: ax + by + k = 0.
3. Lines perpendicular to ax + by + c = 0: bx − ay + k = 0.
4. Determine λ (or k) from one extra condition.

**Worked example.** Find the line through the intersection of x + y = 4 and x − y = 2 and through (0, 0).
1. (x + y − 4) + λ(x − y − 2) = 0.
2. Origin: −4 − 2λ = 0, λ = −2.
3. x + y − 4 − 2x + 2y + 4 = 0 → **−x + 3y = 0**, i.e. x = 3y.

**Common errors.** Solving for the intersection when a family approach is quicker; wrong sign in the perpendicular family.

### 6.5 Pair of straight lines — homogeneous second-degree equations, angle between a pair, general second-degree equation representing a pair of lines

**Definition.** The equation **ax² + 2hxy + by² = 0** (homogeneous second degree) represents a pair of straight lines through the origin.

**Formulas**
- Lines: y = m₁x and y = m₂x with m₁ + m₂ = −2h/b, m₁m₂ = a/b.
- **Angle between them:** tan θ = |2√(h² − ab)/(a + b)|.
- Real distinct lines if h² > ab; coincident if h² = ab; imaginary (only the origin) if h² < ab.
- Perpendicular if a + b = 0; coincident or parallel when h² = ab.
- **General second-degree** ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of lines iff **abc + 2fgh − af² − bg² − ch² = 0** (the determinant of the matrix [[a, h, g],[h, b, f],[g, f, c]] is zero).
- Angle between the pair: same formula as above.
- Pair of lines through (α, β): replace x by x − α, y by y − β.

**Worked example.** Find the angle between 2x² + 5xy + 3y² = 0. a = 2, 2h = 5 (h = 5/2), b = 3. h² − ab = 25/4 − 6 = 1/4. tan θ = |2 × (1/2)/5| = 1/5.

**Worked example 2.** Is x² − 5xy + 6y² + x − 2y = 0 a pair of lines? Factor the quadratic part: (x − 2y)(x − 3y) + (x − 2y) = (x − 2y)(x − 3y + 1) = 0 → lines x − 2y = 0 and x − 3y + 1 = 0. Yes.

**Common errors.** Taking h as the coefficient of xy (it is half); forgetting the 2 in 2√(h² − ab); applying the angle formula to non-homogeneous equations.

---

## Chapter 7 — Matrices and Determinants

### 7.1 Concept of a matrix

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns, of **order m × n**. The entry aᵢⱼ lies in row i, column j.

**Key facts**
1. A is written [aᵢⱼ]ₘₓₙ; number of entries = mn.
2. Two matrices are equal iff they have the same order and equal corresponding entries.
3. Matrices model systems of equations, transformations and data tables.
4. Construction: aᵢⱼ given by a rule, e.g. aᵢⱼ = i + j.

**Worked example.** Construct a 2 × 2 matrix with aᵢⱼ = 2i − j. a₁₁ = 1, a₁₂ = 0, a₂₁ = 3, a₂₂ = 2. A = [[1, 0],[3, 2]].

**Common errors.** Mixing the order (rows first); confusing the matrix with its determinant.

### 7.2 Types of matrices

**Definition and key facts**
1. **Row matrix** (1 × n), **column matrix** (m × 1), **square** (m = n), **rectangular**.
2. **Zero matrix** O; **diagonal** (non-diagonal entries zero); **scalar** (diagonal with equal entries); **identity** I (diagonal entries 1), AI = IA = A.
3. **Upper triangular** (entries below the diagonal zero); **lower triangular**.
4. **Orthogonal:** AAᵀ = I. **Idempotent:** A² = A. **Involutory:** A² = I. **Nilpotent:** Aᵏ = O for some k.
5. **Singular** (|A| = 0) and **non-singular** (|A| ≠ 0).

**Worked example.** Classify A = [[2, 0],[0, 2]]: square, diagonal with equal diagonal entries, so a **scalar matrix** (2I).

**Common errors.** Calling every diagonal matrix scalar; thinking a zero matrix has an inverse.

> **🧠 Mnemonic — Matrix types, from simple to special**
> **"Real Cats Sit Down, Silently, In Triangles"**
> R — Row, C — Column, S — Square, D — Diagonal, S — Scalar, I — Identity, T — Triangular
> *Why it sticks:* the story follows how a matrix gets more special: row to triangle.

### 7.3 Algebra of matrices — addition, scalar multiplication, matrix multiplication and its properties

**Definition.** Addition: A + B (same order) adds corresponding entries. Scalar multiplication: kA multiplies every entry by k. Product: for A (m × n) and B (n × p), AB is m × p with (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.

**Properties**
1. A + B = B + A; (A + B) + C = A + (B + C); k(A + B) = kA + kB.
2. AB is defined only if columns of A = rows of B.
3. **AB ≠ BA** in general (not commutative).
4. (AB)C = A(BC); A(B + C) = AB + AC.
5. AB = O does not imply A = O or B = O.
6. Aᵐ Aⁿ = Aᵐ⁺ⁿ; (A + B)² = A² + AB + BA + B².

**Worked example.** A = [[1, 2],[3, 4]], B = [[0, 1],[1, 0]].
1. AB: row1·col1 = 1·0 + 2·1 = 2; row1·col2 = 1·1 + 2·0 = 1; row2·col1 = 3·0 + 4·1 = 4; row2·col2 = 3·1 + 4·0 = 3. AB = [[2, 1],[4, 3]].
2. BA = [[3, 4],[1, 2]], so AB ≠ BA.

**Common errors.** Multiplying entry by entry; assuming (A + B)² = A² + 2AB + B²; ignoring the order condition.

> **🧠 Mnemonic — Matrix multiplication rule**
> **"ROWS go ACROSS, COLUMNS go DOWN"**
> take row i of A and column j of B, multiply pairs and add
> *Why it sticks:* picture a snake sliding across and down.

### 7.4 Transpose

**Definition.** The **transpose** Aᵀ (or A′) is obtained by interchanging rows and columns: (Aᵀ)ᵢⱼ = Aⱼᵢ. An m × n matrix gives an n × m transpose.

**Key facts**
1. (Aᵀ)ᵀ = A.
2. (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ.
3. **(AB)ᵀ = BᵀAᵀ** (order reverses).
4. |Aᵀ| = |A|.

**Worked example.** A = [[1, 2, 3],[4, 5, 6]] ⇒ Aᵀ = [[1, 4],[2, 5],[3, 6]].

**Common errors.** Writing (AB)ᵀ = AᵀBᵀ; not changing the order of the matrix.

### 7.5 Symmetric and skew-symmetric matrices

**Definition.** A square matrix is **symmetric** if Aᵀ = A (aᵢⱼ = aⱼᵢ) and **skew-symmetric** if Aᵀ = −A (aᵢⱼ = −aⱼᵢ).

**Key facts**
1. Diagonal entries of a skew-symmetric matrix are all 0.
2. For any square A, A + Aᵀ is symmetric and A − Aᵀ is skew-symmetric.
3. Every square matrix is uniquely a sum: **A = ½(A + Aᵀ) + ½(A − Aᵀ)**.
4. Odd-order skew-symmetric matrices have determinant 0.

**Worked example.** Express A = [[1, 3],[5, 7]] as symmetric + skew. Aᵀ = [[1, 5],[3, 7]]. P = ½(A + Aᵀ) = [[1, 4],[4, 7]]; Q = ½(A − Aᵀ) = [[0, −1],[1, 0]]. P + Q = A ✓.

**Common errors.** Non-zero diagonal in a skew-symmetric matrix; applying to non-square matrices.

### 7.6 Determinants — properties, minors and cofactors, expansion

**Definition.** The **determinant** |A| of a square matrix is a number. For 2 × 2: |a b; c d| = ad − bc. The **minor** Mᵢⱼ is the determinant after deleting row i, column j; the **cofactor** Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Expansion.** |A| = Σⱼ aᵢⱼ Cᵢⱼ along any row i (or column).

**Properties**
1. |Aᵀ| = |A|.
2. Interchanging two rows (columns) changes the sign.
3. Two identical (or proportional) rows give |A| = 0; a zero row gives 0.
4. Multiplying a row by k multiplies |A| by k; |kA| = kⁿ|A| for order n.
5. Adding a multiple of one row to another leaves |A| unchanged.
6. |AB| = |A||B|.
7. Sum of products of entries of one row and cofactors of another row = 0.

**Worked example.** Evaluate |1 2 3; 0 4 5; 1 0 6| by row 1.
1. 1·(4·6 − 5·0) − 2·(0·6 − 5·1) + 3·(0·0 − 4·1) = 24 + 10 − 12 = 22.

**Common errors.** Forgetting the alternating sign pattern + − +; |kA| = k|A|; dropping the cofactor sign.

> **🧠 Mnemonic — Cofactor sign pattern**
> **"Plus-Minus-Plus, Chessboard"**
> + − +
> − + −
> + − +
> *Why it sticks:* the signs follow a chessboard starting with + in the top-left corner.

### 7.7 Area of a triangle

**Formula.** Triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃):

Area = ½ |det [[x₁, y₁, 1],[x₂, y₂, 1],[x₃, y₃, 1]]| = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Key facts**
1. Area = 0 iff the three points are collinear.
2. The determinant may be negative; the area uses the absolute value.
3. For a quadrilateral, split into two triangles.

**Worked example.** Area of triangle (1, 1), (4, 2), (3, 5). = ½ |1(2 − 5) + 4(5 − 1) + 3(1 − 2)| = ½ |−3 + 16 − 3| = ½ × 10 = 5.

**Common errors.** Forgetting the ½; omitting the absolute value; arranging the determinant columns without the 1s.

### 7.8 Singular and non-singular matrices

**Definition.** A square matrix is **singular** if |A| = 0 and **non-singular** if |A| ≠ 0. Only non-singular matrices have inverses.

**Key facts**
1. Product of non-singular matrices is non-singular.
2. A is singular iff its rows (columns) are linearly dependent.
3. |A| = 0 if one row is a multiple of another.

**Worked example.** For what k is [[k, 2],[3, 6]] singular? 6k − 6 = 0 ⇒ k = 1.

**Common errors.** Saying a matrix with a zero entry is singular; mixing singular with "non-square".

### 7.9 Adjoint and inverse

**Definition.** The **adjoint** adj A is the transpose of the matrix of cofactors. The **inverse** is **A⁻¹ = adj A / |A|** (|A| ≠ 0), with AA⁻¹ = A⁻¹A = I.

**Key facts**
1. A · adj A = adj A · A = |A| I.
2. |adj A| = |A|ⁿ⁻¹ for order n.
3. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; |A⁻¹| = 1/|A|.
4. For 2 × 2: A = [[a, b],[c, d]] ⇒ A⁻¹ = (1/(ad − bc)) [[d, −b],[−c, a]].

**Worked example.** Inverse of A = [[2, 1],[5, 3]]. |A| = 6 − 5 = 1. A⁻¹ = [[3, −1],[−5, 2]]. Check: A A⁻¹ = [[6 − 5, −2 + 2],[15 − 15, −5 + 6]] = I ✓.

**Common errors.** Forgetting to transpose the cofactor matrix; dividing by zero when |A| = 0; (AB)⁻¹ = A⁻¹B⁻¹.

### 7.10 Solution of systems of linear equations by matrix and determinant methods

**Definition.** A system AX = B is solved by the **matrix inverse method** X = A⁻¹B (|A| ≠ 0) or by **Cramer's rule**: xⱼ = Dⱼ/D, where D = |A| and Dⱼ is D with column j replaced by B.

**Key facts**
1. D ≠ 0: unique solution.
2. D = 0 and all Dⱼ = 0: infinitely many solutions (or none, check consistency).
3. D = 0 and some Dⱼ ≠ 0: no solution.
4. Homogeneous system AX = O always has X = O; non-trivial solutions iff |A| = 0.

**Worked example.** Solve x + y = 5, 2x − y = 1 by Cramer's rule.
1. D = |1 1; 2 −1| = −3.
2. Dₓ = |5 1; 1 −1| = −6; Dᵧ = |1 5; 2 1| = −9.
3. x = −6/−3 = 2; y = −9/−3 = 3. Check: 2 + 3 = 5; 4 − 3 = 1 ✓.

**Common errors.** Swapping the replaced columns; attempting Cramer's rule when D = 0; writing X = BA⁻¹ instead of A⁻¹B.

---

## Chapter 8 — Vector Algebra

### 8.1 Scalars and vectors

**Definition.** A **scalar** has magnitude only (mass, time, speed); a **vector** has magnitude and direction (displacement, velocity, force). A vector from A to B is written **AB** (or a); its magnitude is |AB|.

**Key facts**
1. Two vectors are equal if they have the same magnitude and direction.
2. Negative of a: same magnitude, opposite direction.
3. Vector quantities obey the triangle law of addition.

**Worked example.** Classify: distance (scalar), displacement (vector), speed (scalar), velocity (vector), work (scalar), force (vector).

**Common errors.** Calling "speed" a vector; equating vectors with the same magnitude but different direction.

### 8.2 Representation, types of vectors

**Definition and types**
1. **Zero (null) vector** 0: zero magnitude. **Unit vector** â = a/|a|: magnitude 1.
2. **Equal**, **negative**, **parallel (collinear)** vectors: a = λb.
3. **Coinitial** (same starting point), **coplanar** (in one plane), **free** vectors (can be shifted), **localised** vectors.
4. **Like** vectors (same direction), **unlike** (opposite direction).
5. Unit vectors î, ĵ, k̂ along x, y, z axes.
6. In component form, a = a₁î + a₂ĵ + a₃k̂, |a| = √(a₁² + a₂² + a₃²).

**Worked example.** Unit vector along a = 3î − 4ĵ: |a| = 5, so â = (3î − 4ĵ)/5.

**Common errors.** Dividing by |a|² instead of |a|; treating the zero vector as having direction.

### 8.3 Position vectors

**Definition.** The **position vector** of a point P relative to the origin O is **OP**. If A and B have position vectors a and b, then **AB = b − a** (head minus tail).

**Key facts**
1. Point (x, y, z) has position vector xî + yĵ + zk̂.
2. Distance AB = |b − a|.
3. Section formula: point dividing AB internally in ratio m : n has position vector (m b + n a)/(m + n); externally (m b − n a)/(m − n).
4. Midpoint: (a + b)/2. Centroid of a triangle: (a + b + c)/3.
5. Three points are collinear iff AB = λAC.

**Worked example.** A(1, 2, 3), B(4, 6, 3). AB = 3î + 4ĵ, |AB| = 5. Point dividing AB in 2 : 1: (2b + a)/3 = (9î + 14ĵ + 9k̂)/3 = 3î + (14/3)ĵ + 3k̂.

**Common errors.** Writing AB = a − b; swapping m and n in the section formula.

### 8.4 Addition and scalar multiplication

**Definition.** **Triangle law:** if AB = a and BC = b, then AC = a + b. **Parallelogram law:** the diagonal from the common point gives a + b. **Scalar multiplication:** λa has magnitude |λ||a| and the direction of a (λ > 0) or opposite (λ < 0).

**Key facts**
1. a + b = b + a; (a + b) + c = a + (b + c); a + 0 = a; a + (−a) = 0.
2. λ(a + b) = λa + λb; (λ + μ)a = λa + μa.
3. a − b = a + (−b).
4. |a + b| ≤ |a| + |b| (triangle inequality).
5. Component form: add corresponding components.

**Worked example.** a = 2î + 3ĵ, b = î − ĵ. a + b = 3î + 2ĵ; 2a − 3b = 4î + 6ĵ − 3î + 3ĵ = î + 9ĵ.

**Common errors.** Adding magnitudes to get the magnitude of the sum; wrong direction on the triangle law (head-to-tail).

### 8.5 Resolution of vectors in two and three dimensions

**Definition.** **Resolving** a vector means writing it as a sum of components along chosen directions.

**Key facts**
1. In 2D: a = |a|cos θ î + |a| sin θ ĵ.
2. In 3D: a = xî + yĵ + zk̂; |a| = √(x² + y² + z²).
3. Two non-collinear vectors a, b span the plane: any coplanar r = λa + μb uniquely.
4. Three non-coplanar vectors span 3D space.
5. Collinear points A, B, C satisfy c = (1 − t)a + tb.

**Worked example.** Resolve a force of 10 N at 30° above the x-axis: Fx = 10 cos 30° = 5√3 N, Fy = 10 sin 30° = 5 N.

**Common errors.** Mixing cos and sin; taking the angle from the wrong axis.

### 8.6 Direction cosines and direction ratios

**Definition.** If a vector makes angles α, β, γ with the x, y, z axes, **l = cos α, m = cos β, n = cos γ** are its **direction cosines**. **Direction ratios** are any numbers a, b, c proportional to l, m, n.

**Formulas**
- l² + m² + n² = 1.
- For a = xî + yĵ + zk̂: l = x/|a|, m = y/|a|, n = z/|a|.
- Direction ratios (x, y, z); then l = a/√(a² + b² + c²), etc.
- Unit vector = lî + mĵ + nk̂.
- Direction ratios of the line through two points: (x₂ − x₁, y₂ − y₁, z₂ − z₁).

**Worked example.** Direction cosines of a = 2î − 3ĵ + 6k̂: |a| = 7; l = 2/7, m = −3/7, n = 6/7. Check: 4/49 + 9/49 + 36/49 = 1 ✓.

**Common errors.** Believing direction ratios are unique (they are only proportional); forgetting the sum of squares = 1.

### 8.7 Scalar (dot) product and its geometric applications

**Definition.** **a · b = |a||b| cos θ**, θ the angle between them (0 ≤ θ ≤ π). Result is a scalar.

**Key facts**
1. a · b = a₁b₁ + a₂b₂ + a₃b₃.
2. a · a = |a|²; î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = 0 etc.
3. a ⊥ b iff a · b = 0 (non-zero vectors).
4. Commutative; distributive over addition.
5. cos θ = a · b / (|a||b|).
6. Projection of a on b = (a · b)/|b|; vector component = ((a · b)/|b|²) b.
7. Work done W = F · d.

**Worked example.** Angle between a = î + ĵ and b = ĵ + k̂. a · b = 1, |a| = |b| = √2; cos θ = 1/2; θ = 60°.

**Worked example 2.** Show |a + b|² = |a|² + 2a·b + |b|² (expand (a + b)·(a + b)).

**Common errors.** Treating the dot product as a vector; forgetting that a · b = 0 can occur with a = 0; wrong angle (angle between tails).

### 8.8 Vector (cross) product

**Definition.** **a × b = |a||b| sin θ n̂**, where n̂ is the unit vector perpendicular to both, directed by the right-hand rule.

**Key facts**
1. Anti-commutative: a × b = −(b × a).
2. a × a = 0; a × b = 0 iff a ∥ b.
3. î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
4. Determinant: a × b = |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|.
5. Area of parallelogram with adjacent sides a, b = |a × b|; area of triangle = ½|a × b|.
6. Unit vector perpendicular to a, b: ±(a × b)/|a × b|.
7. Lagrange's identity: |a × b|² = |a|²|b|² − (a · b)².

**Worked example.** a = î + 2ĵ + 3k̂, b = 2î − ĵ + k̂.
1. a × b = î(2·1 − 3·(−1)) − ĵ(1·1 − 3·2) + k̂(1·(−1) − 2·2) = 5î + 5ĵ − 5k̂.
2. Triangle area = ½√(25 + 25 + 25) = (5√3)/2.

**Common errors.** Sign of the middle (ĵ) term; commutativity assumed; cross product of vectors of different dimension.

> **🧠 Mnemonic — Cyclic order of î, ĵ, k̂**
> **"IJK goes round: forward +, backward −"**
> î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ (clockwise on a clock face I-J-K)
> reverse order gives a minus sign
> *Why it sticks:* the three letters stand on a clock; clockwise is positive.

### 8.9 Scalar and vector triple products

**Definition.** **Scalar triple product** [a b c] = a · (b × c). **Vector triple product** a × (b × c).

**Key facts**
1. [a b c] = determinant of the component matrix (rows a, b, c).
2. Cyclic: [a b c] = [b c a] = [c a b]; swapping two vectors changes the sign.
3. Volume of parallelepiped = |[a b c]|; of tetrahedron = |[a b c]|/6.
4. a, b, c are coplanar iff [a b c] = 0.
5. **a × (b × c) = (a · c)b − (a · b)c** ("BAC–CAB").
6. a × (b × c) lies in the plane of b and c.

**Worked example.** Volume of parallelepiped with a = î, b = ĵ, c = k̂ + î: determinant |1 0 0; 0 1 0; 1 0 1| = 1.

**Common errors.** Expecting a × (b × c) = (a × b) × c (not equal in general); forgetting the absolute value for volume.

> **🧠 Mnemonic — Vector triple product**
> **"BAC − CAB"**
> a × (b × c) = b(a · c) − c(a · b)
> *Why it sticks:* the middle vector comes first, multiplied by dot of the other two; "back cab".

### 8.10 Applications to geometry

**Key facts**
1. Midpoint theorem, medians, diagonals of a parallelogram bisect each other: use position vectors.
2. Cosine rule from vectors: c² = a² + b² − 2ab cos C.
3. Angle in a semicircle is 90°: (r − a)·(r + a) = |r|² − |a|² = 0.
4. Equation of a line through a with direction b: r = a + tb; plane: r · n = d.
5. Collinearity: AB = λAC. Coplanarity: scalar triple product = 0.
6. Work done, moment (torque) τ = r × F.

**Worked example.** Prove that the diagonals of a parallelogram bisect each other. Let O be the vertex with position vectors a (for A), b (for C), and the opposite vertex a + b. Midpoint of OB (where B = a + b) = (a + b)/2. Midpoint of AC = (a + b)/2. They coincide.

**Common errors.** Not choosing a good origin; mixing vector and scalar equations.

---

## Chapter 9 — Differential Calculus — Limits and Continuity

### 9.1 The concept of a limit

**Definition.** The limit of f(x) as x → a is L, written **lim(x→a) f(x) = L**, if f(x) can be made arbitrarily close to L by taking x sufficiently close to a (x ≠ a).

**Key facts**
1. The limit depends on values near a, not on f(a) itself.
2. The limit, if it exists, is unique.
3. The formal (ε–δ) form: for every ε > 0 there exists δ > 0 such that 0 < |x − a| < δ ⇒ |f(x) − L| < ε.
4. Direct substitution works when f is continuous at a.

**Worked example.** lim(x→2) (x² + 3x) = 4 + 6 = 10.

**Common errors.** Confusing the limit with the value; assuming f(a) must be defined.

### 9.2 Left-hand and right-hand limits

**Definition.** The **left-hand limit** (LHL) lim(x→a⁻) f(x) uses x < a; the **right-hand limit** (RHL) lim(x→a⁺) f(x) uses x > a. The limit exists iff LHL = RHL.

**Key facts**
1. Evaluate LHL by x = a − h, RHL by x = a + h, h → 0⁺.
2. For |x|/x: LHL at 0 = −1, RHL = 1, so no limit.
3. For [x] (greatest integer) at integer a: LHL = a − 1, RHL = a.

**Worked example.** f(x) = |x − 2|/(x − 2) at x = 2. RHL: (x − 2)/(x − 2) = 1. LHL: −(x − 2)/(x − 2) = −1. Limit does not exist.

**Common errors.** Computing only one side; thinking LHL ≠ RHL means undefined (it only means no limit).

### 9.3 Algebra of limits

**Rules.** If lim f = l and lim g = m (finite):
1. lim (f ± g) = l ± m.
2. lim (f · g) = l m; lim (k f) = k l.
3. lim (f/g) = l/m if m ≠ 0.
4. lim [f(x)]ⁿ = lⁿ.
5. Squeeze theorem: if g ≤ f ≤ h near a and lim g = lim h = L, then lim f = L.

**Worked example.** lim(x→3) (x² − 9)/(x − 3). Direct substitution gives 0/0; factor: (x − 3)(x + 3)/(x − 3) = x + 3 → 6.

**Common errors.** Applying the quotient rule when the denominator limit is 0; separating a limit when one part does not exist.

### 9.4 Standard limits including trigonometric, exponential and logarithmic

**Standard limits**
- lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹
- lim(x→0) **sin x / x = 1**; lim(x→0) tan x / x = 1; lim(x→0) (1 − cos x)/x² = 1/2
- lim(x→0) (sin⁻¹x)/x = 1; lim(x→0) (tan⁻¹x)/x = 1 (x in radians for all of these)
- lim(x→0) **(eˣ − 1)/x = 1**; lim(x→0) (aˣ − 1)/x = ln a
- lim(x→0) **ln(1 + x)/x = 1**
- lim(x→0) **(1 + x)^(1/x) = e**; lim(x→∞) (1 + 1/x)ˣ = e

**Worked example.** lim(x→0) sin 5x / (3x). = (5/3) lim sin 5x/(5x) = 5/3.

**Worked example 2.** lim(x→0) (e^(3x) − 1)/x = 3 lim (e^(3x) − 1)/(3x) = 3.

**Common errors.** Using sin x/x = 1 with x in degrees; wrong constants when the argument is kx; applying it when the argument does not go to 0.

> **🧠 Mnemonic — Standard limits at 0 that equal 1**
> **"STEL — Sin, Tan, Exp(−1), Log(1+x)"**
> S — sin x / x → 1
> T — tan x / x → 1
> E — (eˣ − 1)/x → 1
> L — ln(1 + x)/x → 1
> *Why it sticks:* "STEL" sounds like "steel": all the standard limits are as solid as 1.

### 9.5 Indeterminate forms

**Definition.** An **indeterminate form** is an expression whose value cannot be decided by substitution: **0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, 0⁰, ∞⁰**.

**Methods**
1. Factorise and cancel; rationalise (multiply by the conjugate).
2. Divide by the highest power of x (for x → ∞).
3. Use standard limits; use a substitution (e.g. x = 1/t).
4. L'Hôpital's rule (beyond this course but a useful check): lim f/g = lim f′/g′.

**Worked example.** lim(x→0) (√(1 + x) − 1)/x. Multiply by the conjugate: x/[x(√(1 + x) + 1)] = 1/(√(1 + x) + 1) → 1/2.

**Common errors.** Calling 0/0 equal to 0 or 1; treating 1^∞ as 1.

### 9.6 Infinite limits and limits at infinity

**Definition.** lim(x→a) f(x) = ∞ means f grows without bound near a. lim(x→∞) f(x) = L means f approaches L as x grows large.

**Key facts**
1. lim(x→∞) 1/xⁿ = 0 for n > 0.
2. For a rational function P/Q: degree P < degree Q ⇒ 0; equal degrees ⇒ ratio of leading coefficients; degree P > degree Q ⇒ ±∞.
3. lim(x→0⁺) 1/x = +∞; lim(x→0⁻) 1/x = −∞.
4. lim(x→∞) aˣ = ∞ (a > 1), 0 (0 < a < 1).
5. A vertical asymptote x = a arises when limit ±∞; horizontal asymptote y = L from a limit at infinity.

**Worked example.** lim(x→∞) (3x² + 2x)/(5x² − 1). Divide by x²: (3 + 2/x)/(5 − 1/x²) → 3/5.

**Common errors.** Writing ∞ − ∞ = 0; forgetting the sign of ∞ from the left and right.

### 9.7 Continuity of a function at a point and on an interval

**Definition.** f is **continuous at x = a** if (i) f(a) is defined, (ii) lim(x→a) f(x) exists, (iii) lim(x→a) f(x) = f(a). It is continuous on an interval if it is continuous at every point of it (at the ends of [a, b], one-sided).

**Key facts**
1. Test: LHL = RHL = f(a).
2. Polynomials, sin, cos, eˣ are continuous everywhere; rational functions are continuous where the denominator ≠ 0.
3. Intermediate value property: a continuous function on [a, b] takes every value between f(a) and f(b).

**Worked example.** Find k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2, f(2) = k is continuous at 2. lim = x + 2 → 4; so k = 4.

**Common errors.** Checking only that the limit exists; skipping condition (i).

### 9.8 Types of discontinuity

**Definition.** A function is **discontinuous** at a if it fails the continuity test.

**Types**
1. **Removable:** the limit exists but ≠ f(a) (or f(a) is undefined) — can be fixed by redefining f(a).
2. **Jump (first kind):** LHL and RHL both exist but are unequal.
3. **Infinite/essential (second kind):** at least one one-sided limit is infinite or does not exist (e.g. 1/x at 0, sin(1/x) at 0).

**Worked example.** f(x) = [x] at x = 2: LHL = 1, RHL = 2: jump discontinuity.

**Common errors.** Calling all discontinuities removable; ignoring the one-sided limits.

> **🧠 Mnemonic — Discontinuity types**
> **"RJI — Removable, Jump, Infinite"**
> R — Removable: limit exists but disagrees with f(a)
> J — Jump: left and right limits differ
> I — Infinite: a limit blows up
> *Why it sticks:* "RJI" like a raja ruling over the three kinds of break in a graph.

### 9.9 Algebra of continuous functions

**Rules.** If f and g are continuous at a:
1. f ± g, f · g, k f are continuous at a.
2. f/g is continuous at a if g(a) ≠ 0.
3. The composite g∘f is continuous at a if f is continuous at a and g is continuous at f(a).
4. |f| is continuous wherever f is.
5. Continuous functions on a closed interval [a, b] are bounded and attain a maximum and minimum.

**Worked example.** f(x) = x² and g(x) = sin x are continuous on R; so is sin(x²) (composite) and x² sin x (product). tan x = sin x / cos x is continuous except where cos x = 0.

**Common errors.** Concluding f/g is continuous without checking g = 0; assuming the composite of discontinuous functions must be discontinuous.

---

## Chapter 10 — Differential Calculus — Differentiability and Methods of Differentiation

### 10.1 The derivative as a limit

**Definition.** The **derivative** of f at x is **f′(x) = lim(h→0) [f(x + h) − f(x)] / h**, provided the limit exists. Also written dy/dx or Df.

**Key facts**
1. This is "differentiation from first principles".
2. Equivalent: f′(a) = lim(x→a) [f(x) − f(a)]/(x − a).
3. Left and right derivatives: f′(a⁻) and f′(a⁺); f is differentiable iff they are equal.

**Worked example.** Differentiate f(x) = x² from first principles.
1. [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h.
2. h → 0: f′(x) = 2x.

**Common errors.** Letting h = 0 before simplifying (0/0); dropping the limit sign.

### 10.2 Geometrical and physical meaning

**Key facts**
1. **Geometrical:** f′(a) is the slope of the tangent to y = f(x) at (a, f(a)). Tangent: y − f(a) = f′(a)(x − a). Normal: slope −1/f′(a).
2. **Physical:** for position s(t), velocity v = ds/dt, acceleration a = dv/dt = d²s/dt². In general dy/dx is the rate of change of y with respect to x.
3. The tangent is horizontal where f′ = 0; vertical where f′ → ∞.
4. Angle of inclination θ: tan θ = f′(a).

**Worked example.** Tangent to y = x² at (1, 1): slope 2x = 2. Equation: y − 1 = 2(x − 1) ⇒ y = 2x − 1. Normal: y − 1 = −½(x − 1).

**Worked example 2.** s = t³ − 6t² + 9t. v = 3t² − 12t + 9 = 3(t − 1)(t − 3), so the particle is at rest at t = 1 and 3.

**Common errors.** Using the derivative as the tangent's equation; wrong normal slope sign.

### 10.3 Differentiability and its relation to continuity

**Definition.** f is **differentiable at a** if f′(a) exists.

**Key facts**
1. **Differentiable ⇒ continuous.** The converse is false: |x| is continuous at 0 but not differentiable (LHD = −1, RHD = 1).
2. Non-differentiability occurs at corners, cusps, vertical tangents and discontinuities.
3. Not continuous ⇒ not differentiable.

**Worked example.** f(x) = |x| at 0. RHD = lim(h→0⁺) h/h = 1; LHD = lim(h→0⁻) (−h)/h = −1. They differ, so f′(0) does not exist.

**Common errors.** Believing continuity implies differentiability; checking only the right-hand derivative.

### 10.4 Differentiation rules — sum, product, quotient, chain rule

**Rules**
- (u ± v)′ = u′ ± v′; (ku)′ = ku′
- **Product:** (uv)′ = u′v + uv′
- **Quotient:** (u/v)′ = (u′v − uv′) / v²
- **Chain:** d/dx f(g(x)) = f′(g(x)) · g′(x); equivalently dy/dx = (dy/du)(du/dx)

**Worked example.** Differentiate y = x² sin x: y′ = 2x sin x + x² cos x.

**Worked example 2.** y = (3x + 1)⁵: y′ = 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴.

**Worked example 3.** y = (x² + 1)/(x − 1): y′ = [2x(x − 1) − (x² + 1)]/(x − 1)² = (x² − 2x − 1)/(x − 1)².

**Common errors.** (uv)′ = u′v′; reversing the order in the quotient numerator (it is u′v − uv′); forgetting the inner derivative in the chain rule.

> **🧠 Mnemonic — Quotient rule**
> **"LO d-HI minus HI d-LO, over LO-LO"**
> (denominator × derivative of numerator − numerator × derivative of denominator) / denominator²
> *Why it sticks:* a famous chant that keeps the minus-sign order right.

### 10.5 Derivatives of standard functions

| f(x) | f′(x) |
|---|---|
| xⁿ | n xⁿ⁻¹ |
| eˣ | eˣ |
| aˣ | aˣ ln a |
| ln x | 1/x |
| log_a x | 1/(x ln a) |
| sin x | cos x |
| cos x | −sin x |
| tan x | sec²x |
| cot x | −cosec²x |
| sec x | sec x tan x |
| cosec x | −cosec x cot x |
| sin⁻¹x | 1/√(1 − x²) |
| cos⁻¹x | −1/√(1 − x²) |
| tan⁻¹x | 1/(1 + x²) |
| cot⁻¹x | −1/(1 + x²) |
| sec⁻¹x | 1/(|x|√(x² − 1)) |
| cosec⁻¹x | −1/(|x|√(x² − 1)) |

**Worked example.** y = e^(2x) cos 3x: y′ = 2e^(2x) cos 3x − 3e^(2x) sin 3x = e^(2x)(2 cos 3x − 3 sin 3x).

**Common errors.** d/dx(cos x) = sin x (sign); d/dx(aˣ) = x aˣ⁻¹ (wrong); mixing up inverse trig signs.

> **🧠 Mnemonic — "Co-" functions have a minus sign**
> **"CO means NEGATIVE"**
> cos, cot, cosec, and their inverses cos⁻¹, cot⁻¹, cosec⁻¹ all have a minus in the derivative
> *Why it sticks:* every function that begins with "co" takes a "negative" turn.

### 10.6 Implicit differentiation

**Definition.** When y is defined implicitly by F(x, y) = 0, differentiate both sides with respect to x, treating y as a function of x, and solve for dy/dx.

**Key facts**
1. d/dx(yⁿ) = n yⁿ⁻¹ dy/dx.
2. d/dx(xy) = y + x dy/dx.
3. Collect all dy/dx terms on one side.

**Worked example.** For x² + y² = 25, find dy/dx. 2x + 2y dy/dx = 0 ⇒ dy/dx = −x/y. At (3, 4): −3/4.

**Common errors.** Forgetting dy/dx on y-terms; not applying the product rule to xy.

### 10.7 Logarithmic differentiation

**Definition.** For y = f(x)^g(x) or products and quotients of many factors, take ln of both sides first, then differentiate.

**Key facts**
1. ln y = g(x) ln f(x) ⇒ y′/y = g′ ln f + g f′/f.
2. d/dx (xˣ) = xˣ(1 + ln x).
3. y > 0 must hold for ln y.

**Worked example.** y = xˣ. ln y = x ln x; (1/y) y′ = ln x + 1; y′ = xˣ(1 + ln x).

**Common errors.** Applying the power rule to xˣ; not multiplying back by y.

### 10.8 Parametric differentiation

**Definition.** If x = f(t) and y = g(t), then **dy/dx = (dy/dt)/(dx/dt)**, provided dx/dt ≠ 0.

**Key facts**
1. Second derivative: d²y/dx² = d/dt(dy/dx) / (dx/dt).
2. Standard parametrisations: circle x = a cos t, y = a sin t; parabola x = at², y = 2at.

**Worked example.** x = a cos t, y = a sin t. dy/dx = (a cos t)/(−a sin t) = −cot t.

**Common errors.** Dividing dx/dt by dy/dt; second derivative as d²y/dt² divided by d²x/dt².

### 10.9 Higher-order derivatives

**Definition.** f″ = d²y/dx² = d/dx(f′), f‴ = third derivative, and so on; Dⁿf = f⁽ⁿ⁾.

**Key facts**
1. dⁿ/dxⁿ (xᵐ) = m(m − 1)...(m − n + 1) xᵐ⁻ⁿ; (xⁿ)⁽ⁿ⁾ = n!.
2. (eᵃˣ)⁽ⁿ⁾ = aⁿ eᵃˣ.
3. (sin x)⁽ⁿ⁾ = sin(x + nπ/2); (cos x)⁽ⁿ⁾ = cos(x + nπ/2).
4. Concavity: f″ > 0 convex, f″ < 0 concave.

**Worked example.** y = x³ − 2x: y′ = 3x² − 2, y″ = 6x, y‴ = 6.

**Common errors.** Reading d²y/dx² as (dy/dx)²; stopping after one differentiation.

### 10.10 Substitution methods

**Definition.** To differentiate complicated expressions, simplify by a trigonometric or algebraic **substitution** before differentiating.

**Useful substitutions**
- a² + x² or tan⁻¹ forms: x = a tan θ.
- √(a² − x²): x = a sin θ.
- √(x² − a²): x = a sec θ.
- 2x/(1 + x²) = sin 2θ with x = tan θ; (1 − x²)/(1 + x²) = cos 2θ.

**Worked example.** y = tan⁻¹[2x/(1 − x²)]. Put x = tan θ: 2x/(1 − x²) = tan 2θ ⇒ y = 2θ = 2 tan⁻¹x. So dy/dx = 2/(1 + x²).

**Common errors.** Ignoring the range of θ (valid only for −π/4 < θ < π/4 here); differentiating the expression directly and making a long error-prone computation.

---

## Chapter 11 — Integral Calculus

### 11.1 Integration as the inverse of differentiation (the Newton–Leibniz integral)

**Definition.** If F′(x) = f(x), then **∫ f(x) dx = F(x) + C** (the indefinite integral; C is the constant of integration). The **definite integral** ∫ₐᵇ f(x) dx = F(b) − F(a) (Fundamental Theorem of Calculus, Newton–Leibniz formula) is the signed area under the curve.

**Key facts**
1. d/dx ∫ f(x) dx = f(x); ∫ f′(x) dx = f(x) + C.
2. Indefinite integral gives a family of curves; C is fixed by a given point.
3. Definite integral has no C.

**Worked example.** If dy/dx = 2x and y = 3 at x = 1, find y. y = x² + C; 3 = 1 + C ⇒ C = 2; y = x² + 2.

**Common errors.** Omitting +C; thinking ∫ = anti-derivative with no constant freedom.

### 11.2 Basic rules and standard integrals

**Rules.** ∫ k f dx = k ∫ f dx; ∫ (f ± g) dx = ∫ f ± ∫ g.

| ∫ f(x) dx | Result |
|---|---|
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n + 1) |
| 1/x | ln |x| |
| eˣ | eˣ |
| aˣ | aˣ/ln a |
| sin x | −cos x |
| cos x | sin x |
| sec²x | tan x |
| cosec²x | −cot x |
| sec x tan x | sec x |
| cosec x cot x | −cosec x |
| 1/√(1 − x²) | sin⁻¹x |
| 1/(1 + x²) | tan⁻¹x |
| 1/(x√(x² − 1)) | sec⁻¹x |
| tan x | ln |sec x| |
| cot x | ln |sin x| |
| sec x | ln |sec x + tan x| |
| cosec x | ln |cosec x − cot x| |

**Worked example.** ∫ (3x² − 4 sin x + 1/x) dx = x³ + 4 cos x + ln|x| + C.

**Common errors.** Applying the power rule to 1/x; ∫ cos x dx = −sin x (sign); forgetting the absolute value inside ln.

### 11.3 Integration by substitution

**Method.** To evaluate ∫ f(g(x)) g′(x) dx, put u = g(x), du = g′(x) dx, so ∫ f(u) du.

**Key facts**
1. ∫ f(ax + b) dx = F(ax + b)/a + C.
2. ∫ f′(x)/f(x) dx = ln|f(x)| + C.
3. ∫ [f(x)]ⁿ f′(x) dx = [f(x)]ⁿ⁺¹/(n + 1) + C.
4. For definite integrals change the limits with u.

**Worked example.** ∫ 2x (x² + 1)³ dx. Let u = x² + 1, du = 2x dx. ∫ u³ du = u⁴/4 + C = (x² + 1)⁴/4 + C.

**Worked example 2.** ∫₀¹ x e^(x²) dx: u = x², du = 2x dx; limits 0 to 1. ½ ∫₀¹ eᵘ du = ½(e − 1).

**Common errors.** Forgetting to convert dx; leaving the answer in u; not changing limits.

### 11.4 Integration by parts and Bernoulli's formula

**Formula.** **∫ u v dx = u ∫ v dx − ∫ (u′ ∫ v dx) dx.** Choose u by the order of **ILATE**.

**Bernoulli's formula** (repeated parts, when u is a polynomial): ∫ u v dx = u v₁ − u′ v₂ + u″ v₃ − ..., where v₁, v₂, ... are successive integrals of v and u′, u″, ... successive derivatives of u.

**Key facts**
1. ∫ ln x dx = x ln x − x + C.
2. ∫ eˣ[f(x) + f′(x)] dx = eˣ f(x) + C.
3. ∫ eᵃˣ sin bx dx needs two rounds of parts and solving for the integral.

**Worked example.** ∫ x eˣ dx. u = x, v = eˣ: x eˣ − ∫ eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C.

**Worked example 2 (Bernoulli).** ∫ x² e^(2x) dx = x²(e^(2x)/2) − 2x(e^(2x)/4) + 2(e^(2x)/8) + C = e^(2x)(x²/2 − x/2 + 1/4) + C.

**Common errors.** Wrong choice of u (an exponential chosen as u in ILATE); sign errors in Bernoulli's alternating terms; forgetting +C.

> **🧠 Mnemonic — Choosing u in integration by parts**
> **"ILATE"**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic (polynomial)
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the standard acronym; the earlier the letter, the better its choice for u.

### 11.5 Integration of rational and irrational functions

**Methods**
1. **Rational:** proper fractions by partial fractions; improper by division first.
2. Linear over quadratic: ∫ (px + q)/(ax² + bx + c) dx — write px + q = λ(2ax + b) + μ.
3. **Irrational:** √(ax + b) by substituting u = ax + b or u² = ax + b; (ax + b)/√(...) forms by completing the square.
4. ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C; ∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) ln|x + √(x² + a²)| + C; ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.

**Worked example.** ∫ dx/(x² − 1) = ∫ ½[1/(x − 1) − 1/(x + 1)] dx = ½ ln|(x − 1)/(x + 1)| + C.

**Worked example 2.** ∫ x/√(x + 1) dx: u = x + 1: ∫ (u − 1)/√u du = (2/3)u^(3/2) − 2√u + C.

**Common errors.** Not factorising the denominator; splitting improper fractions incorrectly; neglecting the ± in the sign.

### 11.6 Integrals of the forms 1/(ax²+bx+c) and related

**Standard results**
- ∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C
- ∫ dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)| + C
- ∫ dx/(a² − x²) = (1/2a) ln|(a + x)/(a − x)| + C
- ∫ dx/√(a² − x²) = sin⁻¹(x/a) + C
- ∫ dx/√(x² + a²) = ln|x + √(x² + a²)| + C
- ∫ dx/√(x² − a²) = ln|x + √(x² − a²)| + C

**Method.** Complete the square in ax² + bx + c, then use the matching form. For (px + q)/(ax² + bx + c) write the numerator as λ·(derivative of the denominator) + μ.

**Worked example.** ∫ dx/(x² + 4x + 13). x² + 4x + 13 = (x + 2)² + 9. Result: (1/3) tan⁻¹((x + 2)/3) + C.

**Common errors.** Wrong sign in the log version for (x − a)/(x + a); dropping the 1/a factor.

### 11.7 Properties of definite integrals

**Properties**
1. ∫ₐᵇ f dx = −∫ᵇₐ f dx; ∫ₐᵃ f dx = 0.
2. ∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫ᶜᵇ f dx.
3. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx; ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
4. ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx if f is even; = 0 if f is odd.
5. ∫₀²ᵃ f(x) dx = 2∫₀ᵃ f dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).

**Worked example.** ∫₋π/₂^(π/2) x³ cos x dx. The integrand is odd (x³ odd × cos even), so the value is 0.

**Worked example 2.** I = ∫₀^(π/2) sin x /(sin x + cos x) dx. Using property 3: I = ∫ cos x/(sin x + cos x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2; I = π/4.

**Common errors.** Using the even/odd shortcut for non-symmetric limits; forgetting to add the two forms for 2I.

### 11.8 Simple applications

**Key facts**
1. **Area under y = f(x)** from a to b: ∫ₐᵇ |f(x)| dx (split where f changes sign).
2. Area between curves: ∫ (upper − lower) dx.
3. Area under x-axis comes out negative; take the absolute value.
4. Average value of f on [a, b] = (1/(b − a)) ∫ₐᵇ f dx.
5. Displacement = ∫ v dt; velocity = ∫ a dt.

**Worked example.** Area between y = x² and the x-axis from 0 to 3. ∫₀³ x² dx = [x³/3]₀³ = 9 square units.

**Worked example 2.** Area between y = x and y = x²: they meet at x = 0, 1; ∫₀¹ (x − x²) dx = ½ − ⅓ = 1/6.

**Common errors.** Mis-ordering upper and lower curves; neglecting to split at sign changes.

---

## Chapter 12 — Introduction to Probability Theory

### 12.1 Random experiments, sample space and events

**Definition.** A **random experiment** has more than one possible outcome and the outcome cannot be predicted with certainty. The **sample space** S is the set of all outcomes. An **event** is a subset of S.

**Key facts**
1. Types of event: **simple** (one outcome), **compound**, **sure** (S), **impossible** (φ), **complementary** (A′).
2. **Mutually exclusive** events: A ∩ B = φ. **Exhaustive:** A ∪ B ∪ ... = S.
3. For n coins, |S| = 2ⁿ; for n dice, |S| = 6ⁿ; deck of cards: 52.
4. Events: "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A′.

**Worked example.** Two coins: S = {HH, HT, TH, TT}. Event "at least one head" = {HH, HT, TH}.

**Common errors.** Treating HT and TH as the same outcome; confusing mutually exclusive with independent.

### 12.2 Classical, relative-frequency and axiomatic definitions of probability

**Definitions**
1. **Classical:** P(A) = (number of favourable outcomes)/(total number of equally likely outcomes) = n(A)/n(S).
2. **Relative frequency (statistical):** P(A) = lim(n→∞) (times A occurred)/n.
3. **Axiomatic (Kolmogorov):** a function P on events with (i) P(A) ≥ 0, (ii) P(S) = 1, (iii) P(A ∪ B) = P(A) + P(B) if A ∩ B = φ.

**Key facts**
1. 0 ≤ P(A) ≤ 1; P(φ) = 0; P(S) = 1.
2. P(A′) = 1 − P(A).
3. Classical needs equally likely outcomes and a finite sample space.

**Worked example.** A die is rolled; P(even) = 3/6 = 1/2. If a coin landed heads in 520 of 1000 tosses, relative frequency = 0.52.

**Common errors.** Applying the classical definition to non-equally-likely outcomes (e.g. "it rains or it does not"); P > 1.

### 12.3 Finite sample spaces

**Key facts**
1. For a finite S = {w₁, ..., wₙ}, assign pᵢ ≥ 0 with Σpᵢ = 1; P(A) = sum of probabilities of the outcomes in A.
2. Equally likely: pᵢ = 1/n.
3. Counting with combinations: P(selecting r items) = (favourable ways)/(ⁿCᵣ).
4. Sum of two dice: 36 outcomes, with sums distributed 1,2,3,4,5,6,5,4,3,2,1 (for 2 to 12).

**Worked example.** Two dice: P(sum = 8) = 5/36 [(2,6),(3,5),(4,4),(5,3),(6,2)].

**Worked example 2.** 3 balls from 5 red and 4 blue: P(all red) = ⁵C₃/⁹C₃ = 10/84 = 5/42.

**Common errors.** Treating the sum of two dice as equally likely over 2 to 12; ordered versus unordered mismatch.

### 12.4 Addition and multiplication laws

**Laws**
- **Addition law:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For mutually exclusive: P(A ∪ B) = P(A) + P(B).
- For three events: P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C).
- **Multiplication law:** P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B).
- P(A − B) = P(A) − P(A ∩ B); P(A′ ∩ B′) = 1 − P(A ∪ B).

**Worked example.** A card drawn: P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.

**Common errors.** Adding without subtracting the overlap; using multiplication without the conditional.

### 12.5 Conditional probability

**Definition.** The probability of A given that B has occurred is **P(A | B) = P(A ∩ B)/P(B)**, P(B) > 0.

**Key facts**
1. P(S | B) = 1; P(A′ | B) = 1 − P(A | B).
2. P(A | B) is generally not equal to P(B | A).
3. P(A ∩ B) = P(A | B) P(B).

**Worked example.** Two dice; given the sum is 8, find P(both even). Sum 8: 5 outcomes; both even: (2,6),(4,4),(6,2) = 3. P = 3/5.

**Common errors.** Reversing the condition; dividing by P(A) instead of the given event B.

### 12.6 Independent events

**Definition.** Events A and B are **independent** if **P(A ∩ B) = P(A) P(B)** (equivalently P(A | B) = P(A)).

**Key facts**
1. If A, B are independent, so are A and B′, A′ and B, A′ and B′.
2. Mutually exclusive events with positive probabilities are never independent.
3. Pairwise independence of three events needs P(A ∩ B ∩ C) = P(A)P(B)P(C) in addition for mutual independence.
4. At least one of independent events: 1 − P(A′)P(B′).

**Worked example.** P(A) = 0.4, P(B) = 0.5, independent. P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7.

**Common errors.** Equating independent with mutually exclusive; checking only P(A | B) = P(B).

### 12.7 Total probability

**Definition.** If E₁, E₂, ..., Eₙ form a **partition** of S (mutually exclusive, exhaustive, P(Eᵢ) > 0), then for any event A: **P(A) = Σ P(Eᵢ) P(A | Eᵢ)**.

**Worked example.** Bag I: 3 red, 2 blue; Bag II: 1 red, 4 blue. A bag is chosen at random and a ball drawn. P(red) = ½ × 3/5 + ½ × 1/5 = 2/5.

**Common errors.** Not using a full partition; omitting the weights P(Eᵢ).

### 12.8 Bayes' theorem and applications

**Formula.** **P(Eᵢ | A) = P(Eᵢ) P(A | Eᵢ) / Σⱼ P(Eⱼ) P(A | Eⱼ).**

**Key facts**
1. Gives the "reverse" probability: the cause given the effect. Eᵢ are the hypotheses; P(Eᵢ) are priors; P(Eᵢ | A) are posteriors.
2. Steps: list the hypotheses; compute priors and likelihoods; compute total probability; divide.
3. Applications: medical tests, quality control, factory defect problems.

**Worked example.** Machine A makes 60% of items with 2% defective; machine B makes 40% with 5% defective. An item is defective; P(from A)?
1. P(D) = 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032.
2. P(A | D) = 0.012/0.032 = 3/8.

**Common errors.** Mixing up P(A | D) and P(D | A); forgetting the denominator.

> **🧠 Mnemonic — Bayes steps**
> **"PLUS: Prior, Likelihood, Upgrade, Sum"**
> P — Prior P(E)
> L — Likelihood P(A | E)
> U — Update by multiplying
> S — Sum (total probability) in the denominator
> *Why it sticks:* the posterior is the prior "plus" evidence.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | De Morgan: break the bar, change the sign | "BREAK–FLIP" | B — Bar (complement) is broken over each set; R — Result keeps each set complemented; E — Each set gets its own prime; A — ∪ becomes ∩ (and vice versa); K — Keep the same number of terms |
| 2 | Equivalence relation properties | "RST" | R — Reflexive; S — Symmetric; T — Transitive |
| 3 | Transformation direction of y = f(x − h) + k | "INSIDE-OPPOSITE, OUTSIDE-OBEY" | I — Inside the bracket (x − h): moves opposite to the sign; O — Outside (+ k): moves the way the sign says |
| 4 | Number-set nesting | "Naughty Wolves Zip Quietly Round" | N — Natural, W — Whole, Z — Integers, Q — Rational, R — Real |
| 5 | Nature of roots from D | "POSITIVE-TWO, ZERO-ONE, NEGATIVE-NONE" | D > 0 — two real roots; D = 0 — one repeated real root; D < 0 — no real roots |
| 6 | Log laws | "PQR: Product-Sum, Quotient-Difference, Raise-Multiply" | P — log of product = sum of logs; Q — log of quotient = difference; R — log of power = power times log |
| 7 | Ratios | "SOH-CAH-TOA" | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 8 | Signs by quadrant | "ASTC — All Silver Tea Cups" | A — All positive (I); S — Sin positive (II); T — Tan positive (III); C — Cos positive (IV) |
| 9 | Compound angle formulas | "Sin: Sam Cuts Cake Sweetly; Cos: Cats Cut Sausages Sadly" | sin(A+B) = sin·cos + cos·sin (S C C S); cos(A+B) = cos·cos − sin·sin (C C S S, sign flips) |
| 10 | Which rule when | "ASA/AAS → Sine; SAS/SSS → Cosine" | Two angles known → use Sine rule; Included angle (SAS) or all sides (SSS) → use Cosine rule |
| 11 | Which rule | "AND = ×, OR = +" | A — And: tasks follow each other, multiply; O — Or: tasks are alternatives, add |
| 12 | Circular vs linear | "FIX ONE, ARRANGE THE REST" | F — Fix one object to break symmetry; then (n − 1)! for the rest |
| 13 | Steps of induction | "BAIT: Basis, Assume, Induce, Transfer" | B — Basis: check n = 1; A — Assume P(k) true; I — Induce P(k + 1) from it; T — Therefore true for all n |
| 14 | Order of the three means | "A Great Hero: AM ≥ GM ≥ HM" | A — Arithmetic (largest); G — Geometric (middle); H — Harmonic (smallest) |
| 15 | Σn² formula | "n, n+1, 2n+1, over 6" | Write the three factors in the order they grow, divide by six |
| 16 | Forms of a line | "SPITNG — Slope, Point, Intercept, Two-point, Normal, General" | S — Slope-intercept; P — Point-slope; I — Intercept; T — Two-point; N — Normal; G — General |
| 17 | Matrix types, from simple to special | "Real Cats Sit Down, Silently, In Triangles" | R — Row, C — Column, S — Square, D — Diagonal, S — Scalar, I — Identity, T — Triangular |
| 18 | Matrix multiplication rule | "ROWS go ACROSS, COLUMNS go DOWN" | take row i of A and column j of B, multiply pairs and add |
| 19 | Cofactor sign pattern | "Plus-Minus-Plus, Chessboard" | + − +; − + −; + − + |
| 20 | Cyclic order of î, ĵ, k̂ | "IJK goes round: forward +, backward −" | î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ (clockwise on a clock face I-J-K); reverse order gives a minus sign |
| 21 | Vector triple product | "BAC − CAB" | a × (b × c) = b(a · c) − c(a · b) |
| 22 | Standard limits at 0 that equal 1 | "STEL — Sin, Tan, Exp(−1), Log(1+x)" | S — sin x / x → 1; T — tan x / x → 1; E — (eˣ − 1)/x → 1; L — ln(1 + x)/x → 1 |
| 23 | Discontinuity types | "RJI — Removable, Jump, Infinite" | R — Removable: limit exists but disagrees with f(a); J — Jump: left and right limits differ; I — Infinite: a limit blows up |
| 24 | Quotient rule | "LO d-HI minus HI d-LO, over LO-LO" | (denominator × derivative of numerator − numerator × derivative of denominator) / denominator² |
| 25 | "Co-" functions have a minus sign | "CO means NEGATIVE" | cos, cot, cosec, and their inverses cos⁻¹, cot⁻¹, cosec⁻¹ all have a minus in the derivative |
| 26 | Choosing u in integration by parts | "ILATE" | I — Inverse trigonometric; L — Logarithmic; A — Algebraic (polynomial); T — Trigonometric; E — Exponential |
| 27 | Bayes steps | "PLUS: Prior, Likelihood, Upgrade, Sum" | P — Prior P(E); L — Likelihood P(A / E); U — Update by multiplying; S — Sum (total probability) in the denominator |

---

## Sources
- Parent syllabus: `../TN_Class-11_Science-PCM.md` §3.3 (twelve-chapter table).
- Mathematics, Standard Eleven, Volume I and II — Tamil Nadu Textbook and Educational Services Corporation (Samacheer Kalvi).
- Shaalaa — Samacheer Kalvi Class 11 Mathematics chapter and concept list (as cited in the parent syllabus).
- Standard mnemonics (SOH-CAH-TOA, ASTC, ILATE, AM-GM-HM order) are in common use across Indian and international curricula.
