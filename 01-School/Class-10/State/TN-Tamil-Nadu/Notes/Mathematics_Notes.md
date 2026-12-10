---
notes_for: school|TN|Class-10
board: TN State Board
level: Class 10 (SSLC)
subject: Mathematics
textbook: Mathematics, Standard Ten (SCERT Tamil Nadu / TNTBESC, 2019 revised edition)
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-08
---

# TN State Board Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../TN_Class-10.md` §3.1 · Textbook: Mathematics, Standard Ten (SCERT Tamil Nadu)*

## How to use these notes
Eight units, one `##` each; every sub-topic listed in the syllabus has its own `###` with Definition, Key facts, Rules, Worked example, Common errors and (where there is a list or sequence) a Mnemonic box. All boxes are collected in the Master List at the end. Tamil Nadu SCERT differs from NCERT: it includes Ceva/Menelaus, matrices, modular arithmetic, and dispersion (variance, SD, CV).

---

## Unit 1 — Relations and Functions

### 1.1 Ordered pairs

**Definition.** An **ordered pair** (a, b) is a pair of elements in which the order matters: (a, b) = (c, d) iff a = c and b = d.

**Key facts**
1. (a, b) ≠ (b, a) unless a = b.
2. a is the first coordinate, b the second.

**Rules.** (x+1, 3) = (5, y−2) ⇒ x+1 = 5, y−2 = 3.

**Worked example.** (a+2, 4) = (5, 2b) ⇒ a = 3, b = 2.

**Common errors.** Treating (2,3) as the same as (3,2).

### 1.2 Cartesian product

**Definition.** For sets A and B, the **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. n(A × B) = n(A) × n(B).
2. A × B ≠ B × A in general (equal only if A = B or one is empty).
3. A × ∅ = ∅.
4. A × (B ∩ C) = (A × B) ∩ (A × C); A × (B ∪ C) = (A × B) ∪ (A × C).

**Rules.** If A has m elements and B has n, A × B has mn elements and there are 2^(mn) relations from A to B.

**Worked example.** A = {1, 2}, B = {3, 4, 5}: A × B = {(1,3),(1,4),(1,5),(2,3),(2,4),(2,5)}, n = 6.

**Common errors.** Writing A × B as a union of elements; forgetting order of pairs.

### 1.3 Relations

**Definition.** A **relation** R from A to B is any subset of A × B. Domain = set of first coordinates; range = set of second coordinates; B is the co-domain.

**Key facts**
1. Number of relations from A to B = 2^(n(A)·n(B)).
2. A relation can be shown as an arrow diagram, table or set of pairs.

**Rules.** x R y means (x, y) ∈ R.

**Worked example.** A = {1,2,3}, R = {(x, y): y = x+2, y ∈ {3,4,5,6}} gives R = {(1,3),(2,4),(3,5)}; domain {1,2,3}, range {3,4,5}.

**Common errors.** Confusing range with co-domain.

### 1.4 Functions and their representation (arrow, table, set of ordered pairs, graph)

**Definition.** A **function** f : A → B is a relation in which every element of A has exactly one image in B.

**Key facts**
1. Every element of the domain must be used; none may have two images.
2. Four representations: arrow diagram, table, set of ordered pairs, graph.
3. **Vertical line test**: a graph represents a function if no vertical line cuts it at more than one point.

**Rules.** y = f(x); x is the independent variable, y the dependent one.

**Worked example.** {(1,2),(2,3),(3,3)} is a function; {(1,2),(1,3)} is not (1 has two images).

**Common errors.** Saying a relation is a function when some domain element has no image or two images.

> **🧠 Mnemonic — functions vs relations**
> **ONE-FOR-EACH**
> Every domain element → exactly one image
> Think of every student (domain) having one roll number.
> *Why it sticks:* a student cannot hold two roll numbers or none.

### 1.5 Types — one-one, many-one, into, onto, bijective, constant, identity, real-valued

**Definition.** **One-one (injective):** different elements have different images. **Many-one:** at least two elements share an image. **Onto (surjective):** range = co-domain. **Into:** range ⊂ co-domain (some co-domain element unused). **Bijective:** both one-one and onto. **Constant:** f(x) = c for all x. **Identity:** f(x) = x. **Real-valued:** the range is a subset of ℝ.

**Key facts**
1. Horizontal line test: a graph is one-one if every horizontal line cuts at most once.
2. For finite sets, a bijection needs n(A) = n(B).
3. Identity and linear (non-constant) functions are bijections on ℝ.

**Rules.** f(a) = f(b) ⇒ a = b proves one-one.

**Worked example.** f : ℝ→ℝ, f(x) = x² is many-one (f(2) = f(−2)) and into (negatives never reached).

**Common errors.** Confusing "into" with "one-one"; thinking a constant function is not a function.

> **🧠 Mnemonic — types of functions**
> **ONE-ONE, ONTO, BI**
> One-one — no two share an image
> Onto — no co-domain element left out
> Bijective — both together
> *Why it sticks:* picture a wedding hall seating: one guest per chair (one-one), no empty chair (onto), both = bijective.

### 1.6 Composition of functions and its associativity

**Definition.** For f : A→B and g : B→C, the **composition** g∘f : A→C is (g∘f)(x) = g(f(x)).

**Key facts**
1. g∘f ≠ f∘g in general (not commutative).
2. Composition is associative: (h∘g)∘f = h∘(g∘f).
3. f∘I = I∘f = f for the identity I.

**Rules.** Apply the inner function first.

**Worked example.** f(x) = 2x, g(x) = x+3: (g∘f)(x) = 2x+3; (f∘g)(x) = 2(x+3) = 2x+6.

**Common errors.** Applying f and g in the wrong order.

### 1.7 Graphs of linear, quadratic, cubic and reciprocal functions

**Definition.** Linear y = ax+b is a straight line; quadratic y = ax²+bx+c is a parabola; cubic y = ax³+… has an S-like curve; reciprocal y = k/x is a hyperbola.

**Key facts**
1. Linear: line; quadratic: parabola opening up if a > 0, down if a < 0; cubic y = x³ passes through origin, rising; reciprocal y = 1/x has two branches in quadrants I and III and never meets the axes (x ≠ 0).
2. Quadratic's vertex lies on its axis of symmetry x = −b/2a.

**Rules.** Plot by table of values then join with a smooth curve.

**Worked example.** y = x²: points (−2,4),(−1,1),(0,0),(1,1),(2,4) give a U-shaped parabola.

**Common errors.** Joining parabola points with straight segments; drawing 1/x touching an axis.

---

## Unit 2 — Numbers and Sequences

### 2.1 Euclid's division lemma and algorithm

**Definition.** **Euclid's division lemma:** for integers a > b > 0 there exist unique q, r with a = bq + r, 0 ≤ r < b. **Euclid's algorithm** repeats the lemma until remainder 0; the last divisor is the HCF.

**Key facts**
1. HCF(a, b) = HCF(b, r).
2. Any positive integer is of the form 3q, 3q+1 or 3q+2 (similarly 2q, 2q+1, etc.).

**Rules.** Stop when r = 0.

**Worked example.** HCF(455, 42): 455 = 42×10+35; 42 = 35×1+7; 35 = 7×5+0. HCF = 7.

**Common errors.** Taking the last remainder (0) as HCF instead of the last divisor.

### 2.2 HCF and LCM

**Definition.** **HCF** is the greatest number dividing all given numbers; **LCM** is the least number divisible by all of them.

**Key facts**
1. HCF × LCM = product of the two numbers (for two numbers only).
2. HCF divides LCM.

**Rules.** a × b = HCF × LCM.

**Worked example.** HCF = 6, a = 12, b = 18 ⇒ LCM = 216/6 = 36.

**Common errors.** Applying the product rule to three numbers.

### 2.3 Fundamental theorem of arithmetic

**Definition.** Every composite number can be expressed as a product of primes, uniquely apart from the order of the factors.

**Key facts**
1. HCF = product of smallest powers of common primes; LCM = product of greatest powers of all primes.
2. 1 is neither prime nor composite.

**Rules.** Use prime factorisation trees.

**Worked example.** 12 = 2²×3, 18 = 2×3². HCF = 2×3 = 6; LCM = 2²×3² = 36.

**Common errors.** Using the largest power for HCF.

### 2.4 Modular arithmetic and congruence modulo

**Definition.** a is **congruent to b modulo n** (a ≡ b (mod n)) if n divides (a − b). Equivalent: a and b leave the same remainder on division by n.

**Key facts**
1. If a ≡ b and c ≡ d (mod n) then a+c ≡ b+d, a−c ≡ b−d, ac ≡ bd (mod n).
2. a ≡ r (mod n) where r is the remainder of a ÷ n.
3. Clock arithmetic is modulo 12; days of week modulo 7.

**Rules.** a ≡ b (mod n) ⇔ a − b = kn for some integer k.

**Worked example.** 61 ≡ 5 (mod 7)? 61 − 5 = 56 = 7×8, yes. Solve 5x ≡ 4 (mod 6): try x = 2: 10 ≡ 4 (mod 6). ✓. x = 2 + 6k.

**Common errors.** Reporting a negative remainder; dividing both sides blindly by a number not coprime to n.

### 2.5 Sequences

**Definition.** A **sequence** is a list of numbers in a definite order, a function with domain ℕ (or {1,…,n}); terms are a₁, a₂, …, aₙ.

**Key facts**
1. Finite or infinite sequences.
2. Defined by a formula for aₙ or by a recurrence.

**Rules.** Fibonacci: aₙ = aₙ₋₁ + aₙ₋₂.

**Worked example.** aₙ = n² + 1 gives 2, 5, 10, 17, …

**Common errors.** Starting the index from 0 when the formula assumes n = 1.

### 2.6 Arithmetic progression — nth term, sum of n terms

**Definition.** An **AP** has a constant common difference d = aₙ₊₁ − aₙ.

**Key facts**
1. Three terms a−d, a, a+d are convenient in AP.
2. If a, b, c are in AP then 2b = a + c.

**Rules.**
- tₙ = a + (n−1)d
- Sₙ = (n/2)[2a + (n−1)d] = (n/2)(a + l), l = last term.

**Worked example.** 3, 7, 11, … Find t₁₀ and S₁₀: t₁₀ = 3+9×4 = 39; S₁₀ = 5(3+39) = 210.

**Common errors.** Using n×d instead of (n−1)d.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d"**
> tₙ = a + (n−1)d
> Sₙ = n/2 × (first + last)
> *Why it sticks:* the 1st term needs zero jumps, so only n−1 jumps are added.

### 2.7 Geometric progression — nth term, sum

**Definition.** A **GP** has a constant common ratio r = tₙ₊₁/tₙ.

**Key facts**
1. If a, b, c are in GP then b² = ac.
2. Sum to infinity exists only when |r| < 1 (beyond core TN syllabus).

**Rules.**
- tₙ = a rⁿ⁻¹
- Sₙ = a(rⁿ − 1)/(r − 1) for r > 1; a(1 − rⁿ)/(1 − r) for r < 1; Sₙ = na if r = 1.

**Worked example.** 2, 6, 18, …: r = 3; S₅ = 2(3⁵ − 1)/2 = 242.

**Common errors.** Using the AP formula for a GP; wrong sign of denominator.

### 2.8 Special series — sum of first n natural numbers, squares and cubes

**Definition.** Standard sums of the first n natural numbers and of their powers.

**Key facts**
1. Σn = n(n+1)/2
2. Σn² = n(n+1)(2n+1)/6
3. Σn³ = [n(n+1)/2]² = (Σn)²

**Rules.** Σ of a constant c, n times = nc.

**Worked example.** 1²+2²+…+10² = 10×11×21/6 = 385. 1³+…+10³ = 55² = 3025.

**Common errors.** Forgetting to square in Σn³.

> **🧠 Mnemonic — special series**
> **"one, six, square"**
> Σn = n(n+1)/2
> Σn² = n(n+1)(2n+1)/6 — the "six" series
> Σn³ = (Σn)² — the "square"
> *Why it sticks:* the cubes sum is the square of the natural-number sum.

---

## Unit 3 — Algebra

### 3.1 Simultaneous linear equations in three variables

**Definition.** A system a₁x+b₁y+c₁z = d₁ etc. of three linear equations in x, y, z; the solution is the triple satisfying all.

**Key facts**
1. Unique solution, no solution (inconsistent) or infinitely many.
2. Method: eliminate one variable to obtain two equations in two variables.

**Rules.** Eliminate z using pairs (1,2) and (2,3), solve for x, y, then back-substitute.

**Worked example.** x+y+z = 6, x−y+z = 2, x+y−z = 0. Add (1)+(3): 2x+2y = 6 → x+y=3 → z = 3; (1)−(2): 2y = 4, y = 2, x = 1. Solution (1, 2, 3).

**Common errors.** Eliminating different variables from different pairs; sign errors.

### 3.2 GCD and LCM of polynomials

**Definition.** The **GCD** of polynomials is the highest-degree polynomial dividing all; the **LCM** is the lowest-degree polynomial divisible by all.

**Key facts**
1. Factorise fully, then take common factors with least power for GCD, all with greatest power for LCM.
2. f(x)×g(x) = GCD × LCM (two polynomials).

**Rules.** LCM = (f × g)/GCD.

**Worked example.** x²−1 = (x−1)(x+1), x²+x = x(x+1): GCD = x+1; LCM = x(x−1)(x+1).

**Common errors.** Missing a constant factor or a repeated factor.

### 3.3 Rational expressions and operations

**Definition.** A **rational expression** is p(x)/q(x) with q(x) ≠ 0, p and q polynomials.

**Key facts**
1. In lowest terms when p and q have GCD 1.
2. Add/subtract with LCM of denominators; multiply numerators and denominators; divide by multiplying by the reciprocal.

**Rules.** a/b ± c/d = (ad ± bc)/bd.

**Worked example.** 1/(x−1) + 1/(x+1) = [(x+1)+(x−1)]/(x²−1) = 2x/(x²−1).

**Common errors.** Cancelling terms rather than factors.

### 3.4 Square root of polynomials by factorisation and long division

**Definition.** The square root of a polynomial p(x) is a polynomial q(x) with q² = p.

**Key facts**
1. Factorisation: write p as a perfect square of factors, e.g. (x+1)²(x−2)² → |(x+1)(x−2)|.
2. Long division method works like numeric square root, pairing terms from the highest degree.
3. Arrange the polynomial in descending order first.

**Rules.** √(a²) = |a|.

**Worked example.** √(x²+6x+9) = √((x+3)²) = |x+3|.

**Common errors.** Not arranging in descending powers; ignoring the modulus.

### 3.5 Quadratic equations — factorisation, completing the square, formula

**Definition.** A **quadratic equation** is ax²+bx+c = 0 (a ≠ 0).

**Key facts**
1. Maximum two real roots.
2. Methods: factorisation, completing the square, formula.

**Rules.** x = [−b ± √(b²−4ac)]/2a. Completing the square: x² + (b/a)x = −c/a, add (b/2a)² to both sides.

**Worked example.** 2x²−5x+3 = 0: D = 25−24 = 1; x = (5±1)/4 = 3/2 or 1.

**Common errors.** Forgetting ± in the formula; dividing by x and losing a root.

### 3.6 Nature of roots via discriminant

**Definition.** The **discriminant** Δ = b² − 4ac.

**Key facts**
1. Δ > 0: two distinct real roots.
2. Δ = 0: two equal real roots (x = −b/2a).
3. Δ < 0: no real roots.

**Rules.** For rational a, b, c with Δ a perfect square, roots are rational.

**Worked example.** x²−4x+4: Δ = 16−16 = 0, equal roots x = 2.

**Common errors.** Computing b² − 4ac with a wrong sign of c.

> **🧠 Mnemonic — discriminant**
> **"Plus two, Zero one, Minus none"**
> Δ>0: 2 real roots
> Δ=0: 1 (repeated) root
> Δ<0: no real roots
> *Why it sticks:* the sign decides the count: positive-two, zero-one, negative-none.

### 3.7 Relation between roots and coefficients

**Definition.** If α, β are roots of ax²+bx+c = 0, their sum and product depend only on coefficients.

**Key facts**
1. α + β = −b/a
2. αβ = c/a
3. α − β = √Δ / a (magnitude).

**Rules.** α²+β² = (α+β)² − 2αβ; α³+β³ = (α+β)³ − 3αβ(α+β).

**Worked example.** x²−5x+6: sum 5, product 6 (roots 2, 3). α²+β² = 25−12 = 13.

**Common errors.** Forgetting the minus sign in sum = −b/a.

### 3.8 Forming equations from roots

**Definition.** The quadratic with roots α, β is x² − (α+β)x + αβ = 0.

**Key facts**
1. Multiply by any constant for an equivalent equation.
2. To form equations with roots related to α, β (e.g. 2α, 2β; 1/α, 1/β) compute new sum and product.

**Rules.** x² − Sx + P = 0.

**Worked example.** Roots 3 and −2: S = 1, P = −6, x² − x − 6 = 0.

**Common errors.** Writing x² + Sx + P.

### 3.9 Quadratic graphs

**Definition.** The graph of y = ax²+bx+c is a parabola; its x-intercepts are the roots of the equation.

**Key facts**
1. Cuts the x-axis at two points (Δ>0), touches at one (Δ=0), misses it (Δ<0).
2. Solve ax²+bx+c = 0 by reading x where y = 0; solve with another equation by intersecting graphs.

**Rules.** Axis x = −b/2a; vertex gives minimum (a>0) or maximum (a<0).

**Worked example.** y = x²−2x−3: roots at x = −1 and 3; vertex (1, −4).

**Common errors.** Choosing too narrow a range of x-values so the curve is incomplete.

### 3.10 Matrices — order, types, equality, addition, scalar multiplication, matrix multiplication and its properties

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns; its **order** is m × n.

**Key facts**
1. Types: row (1×n), column (m×1), square (m=n), zero (O), diagonal, scalar, identity (I), upper/lower triangular, transpose Aᵀ.
2. **Equality:** same order and equal corresponding elements.
3. **Addition/subtraction:** only for same order, element-wise; commutative and associative.
4. **Scalar multiplication:** k·A multiplies every entry.
5. **Multiplication** AB is defined only if columns of A = rows of B; order (m×n)(n×p) = m×p.
6. Properties: AB ≠ BA generally; A(BC) = (AB)C; A(B+C) = AB + AC; AI = IA = A; (AB)ᵀ = BᵀAᵀ.

**Rules.** (AB)ᵢⱼ = row i of A × column j of B.

**Worked example.** A = [[1,2],[3,4]], B = [[0,1],[1,0]]: AB = [[2,1],[4,3]]; BA = [[3,4],[1,2]] ≠ AB.

**Common errors.** Adding matrices of different order; multiplying element by element; assuming AB = BA.

> **🧠 Mnemonic — matrix multiplication rule**
> **"Row × Column, inner match"**
> (m×n)(n×p): the inner n's must match, outer m×p is the result
> *Why it sticks:* inner numbers touch and cancel; outer numbers give the answer's order.

---

## Unit 4 — Geometry

### 4.1 Similar triangles and criteria

**Definition.** Two triangles are **similar** if corresponding angles are equal and corresponding sides proportional.

**Key facts**
1. AA (or AAA), SSS (sides proportional), SAS (two sides proportional and included angle equal).
2. Ratio of areas of similar triangles = square of ratio of corresponding sides.
3. Ratio of perimeters = ratio of sides.

**Rules.** △ABC ~ △DEF ⇒ AB/DE = BC/EF = CA/FD.

**Worked example.** Sides 3:5, area of smaller 18 cm²: bigger area = 18×(25/9) = 50 cm².

**Common errors.** Matching vertices in the wrong order; not squaring the ratio for areas.

> **🧠 Mnemonic — similarity criteria**
> **AA · SSS · SAS**
> AA — two angles equal
> SSS — all three sides proportional
> SAS — two sides proportional, included angle equal
> *Why it sticks:* "ASS" (SSA) is missing — it never proves similarity.

### 4.2 Basic Proportionality (Thales) Theorem and converse

**Definition.** **BPT:** a line drawn parallel to one side of a triangle intersects the other two sides in distinct points and divides them proportionally. **Converse:** if a line divides two sides proportionally, it is parallel to the third side.

**Key facts**
1. In △ABC, DE ∥ BC with D on AB, E on AC ⇒ AD/DB = AE/EC.
2. Also AD/AB = AE/AC.

**Rules.** Use ratios of corresponding segments on the same side.

**Worked example.** AD = 3, DB = 6, AE = 2.5: EC = AE×DB/AD = 5.

**Common errors.** Comparing AD/DB with EC/AE (inverted).

### 4.3 Angle Bisector Theorem and converse

**Definition.** The internal bisector of an angle of a triangle divides the opposite side in the ratio of the sides containing the angle. Converse: if D on BC satisfies BD/DC = AB/AC, then AD bisects ∠A.

**Key facts**
1. AD bisects ∠A ⇒ BD/DC = AB/AC.
2. The external bisector divides the opposite side externally in the same ratio.

**Rules.** BD : DC = AB : AC.

**Worked example.** AB = 6, AC = 9, BC = 10: BD = 10×6/15 = 4, DC = 6.

**Common errors.** Using the sides of BC instead of AB and AC.

### 4.4 Pythagoras theorem

**Definition.** In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides. The converse also holds.

**Key facts**
1. If AB² + BC² = AC², then ∠B = 90°.
2. Triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).
3. Proved in TN using similar triangles (altitude on hypotenuse).

**Rules.** c² = a² + b².

**Worked example.** A 13 m ladder reaches 12 m up a wall: base = √(169−144) = 5 m.

**Common errors.** Applying the theorem to non-right triangles; treating a leg as hypotenuse.

### 4.5 Circles — tangent properties

**Definition.** A **tangent** touches a circle at exactly one point (point of contact).

**Key facts**
1. Tangent is perpendicular to the radius at the point of contact.
2. Two tangents from an external point are equal in length.
3. The centre lies on the angle bisector of the angle between them.
4. Length of tangent = √(d² − r²), d = distance from centre to the external point.

**Rules.** OP ⊥ PT, PT² = OT² − r².

**Worked example.** d = 13, r = 5: tangent = √(13² − 5²) = √144 = 12.

**Common errors.** Using the diameter in place of the radius.

### 4.6 Tangent–chord (alternate segment) theorem

**Definition.** If a line touches a circle and a chord is drawn from the point of contact, the angle between the tangent and the chord equals the angle in the alternate segment.

**Key facts**
1. Converse: if a line through an endpoint of a chord makes with it an angle equal to the angle in the alternate segment, the line is a tangent.
2. Intersecting chords: PA×PB = PC×PD; secant–tangent: PT² = PA×PB.

**Rules.** ∠(tangent, chord) = ∠ in the opposite segment.

**Worked example.** Chord AB, tangent at A, angle between = 40°: any angle ∠ACB at C in the alternate segment = 40°.

**Common errors.** Choosing the angle in the same segment instead of the alternate one.

### 4.7 Ceva's theorem

**Definition.** In △ABC, if D, E, F lie on BC, CA, AB, the cevians AD, BE, CF are concurrent iff (BD/DC)(CE/EA)(AF/FB) = 1.

**Key facts**
1. Concurrent cevians: medians, internal bisectors, altitudes (acute triangle).
2. Both the theorem and its converse are used in TN.

**Rules.** BD/DC × CE/EA × AF/FB = 1.

**Worked example.** Medians: each ratio = 1, product = 1, so medians are concurrent (centroid).

**Common errors.** Taking ratios not in the cyclic order.

> **🧠 Mnemonic — Ceva's cyclic product**
> **"B-D-C, C-E-A, A-F-B"**
> Write BD/DC · CE/EA · AF/FB — each denominator's first letter begins the next numerator.
> *Why it sticks:* ABC runs round the triangle like a cycle, and the product = 1 for concurrency.

### 4.8 Menelaus' theorem

**Definition.** If a transversal cuts the sides BC, CA, AB (extended) of △ABC at D, E, F then (BD/DC)(CE/EA)(AF/FB) = −1; in unsigned lengths the product = 1. Converse: this implies D, E, F are collinear.

**Key facts**
1. A transversal meets either 0 or 2 sides internally, i.e. an even number of points inside.
2. Menelaus gives collinearity; Ceva gives concurrency.

**Rules.** Same cyclic product as Ceva.

**Worked example.** If BD/DC = 2, CE/EA = 3/2 and the points are collinear, AF/FB = 1/3.

**Common errors.** Mixing up Ceva (concurrent) and Menelaus (collinear).

### 4.9 Concurrency and collinearity

**Definition.** Lines are **concurrent** if they pass through a common point; points are **collinear** if they lie on one line.

**Key facts**
1. Concurrency: Ceva; collinearity: Menelaus.
2. Centres: centroid (medians), incentre (angle bisectors), circumcentre (perpendicular bisectors), orthocentre (altitudes).

**Rules.** Use the converses of the two theorems.

**Worked example.** Verify the incentre exists: with D, E, F as bisector feet, BD/DC = c/b, CE/EA = a/c, AF/FB = b/a, product = 1.

**Common errors.** Calling collinearity concurrency.

### 4.10 Constructions — similar triangles, tangents to a circle, triangles given base, vertical angle and median/altitude, cyclic quadrilateral

**Definition.** Ruler-and-compass constructions.

**Key facts**
1. **Similar triangle** with scale factor m/n: draw base, make a ray at an angle, mark m or n equal parts, join and draw parallels.
2. **Tangent from an external point P:** join OP, bisect to get M, draw circle with centre M and radius MO cutting the circle at A, B; PA and PB are tangents. Tangent at a point: perpendicular to radius.
3. **Triangle given base, vertical angle and median (or altitude):** draw the base, construct the circular arc of the segment holding the given angle, then locate the vertex using the median length (circle about the midpoint) or altitude (parallel at that height).
4. **Cyclic quadrilateral** from side/diagonal data: draw the triangle from the three given data, circumscribe it, and mark the fourth vertex on the circle.

**Rules.** Show construction arcs and give steps of construction.

**Worked example.** Tangents from P at 8 cm from O, r = 3 cm: tangent length √(64−9) = √55 ≈ 7.4 cm; verify by measuring.

**Common errors.** Erasing arcs; wrong scale factor direction (m<n shrinks, m>n enlarges).

---

## Unit 5 — Coordinate Geometry

### 5.1 Area of a triangle and of a quadrilateral by the determinant/shoelace method

**Definition.** For vertices (x₁,y₁),(x₂,y₂),(x₃,y₃), area = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|.

**Key facts**
1. Shoelace: list vertices anticlockwise, repeat the first, cross-multiply and subtract.
2. Quadrilateral: area = ½|(x₁y₂+x₂y₃+x₃y₄+x₄y₁) − (y₁x₂+y₂x₃+y₃x₄+y₄x₁)|.
3. Always take the modulus.

**Rules.** Area = ½ |Σ xᵢyᵢ₊₁ − Σ yᵢxᵢ₊₁|.

**Worked example.** (0,0),(4,0),(0,3): ½|0 + 4×3 + 0 − 0| = 6 sq. units.

**Common errors.** Not listing vertices in order; forgetting ½ or the modulus.

### 5.2 Collinearity

**Definition.** Three points are **collinear** if the area of the triangle they form is zero.

**Key facts**
1. Equivalent: equal slopes of AB and BC.
2. Also AB + BC = AC with distances.

**Rules.** x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂) = 0.

**Worked example.** (1,2),(2,4),(3,6): 1(4−6)+2(6−2)+3(2−4) = −2+8−6 = 0, collinear.

**Common errors.** Declaring collinear after an arithmetic slip.

### 5.3 Inclination and slope of a line

**Definition.** The **inclination** θ is the angle (0°≤θ<180°) a line makes with the positive x-axis measured anticlockwise; **slope** m = tan θ.

**Key facts**
1. Slope through (x₁,y₁),(x₂,y₂): m = (y₂−y₁)/(x₂−x₁).
2. x-axis: m = 0; vertical lines: slope undefined.
3. θ acute ⇒ m > 0, θ obtuse ⇒ m < 0.

**Rules.** m = tan θ = rise/run.

**Worked example.** (1,2),(3,8): m = 6/2 = 3, θ = tan⁻¹3.

**Common errors.** Subtracting coordinates in inconsistent order.

### 5.4 Slope of parallel and perpendicular lines

**Definition.** Parallel lines have equal slopes; perpendicular lines have slopes whose product is −1.

**Key facts**
1. l₁ ∥ l₂ ⇔ m₁ = m₂.
2. l₁ ⊥ l₂ ⇔ m₁m₂ = −1.

**Rules.** Perpendicular slope = −1/m.

**Worked example.** Line slope 2/3 ⇒ perpendicular slope −3/2.

**Common errors.** Taking just the reciprocal without the sign change.

### 5.5 Equation of a straight line — point-slope, two-point, slope-intercept, intercept and general forms

**Definition.** Different forms of the equation of a line.

**Key facts**
1. Point-slope: y − y₁ = m(x − x₁).
2. Two-point: (y−y₁)/(y₂−y₁) = (x−x₁)/(x₂−x₁).
3. Slope-intercept: y = mx + c.
4. Intercept: x/a + y/b = 1.
5. General: ax + by + c = 0, slope = −a/b.
6. x-axis y = 0; y-axis x = 0; parallel to x-axis y = k; parallel to y-axis x = h.

**Rules.** Choose the form according to the data.

**Worked example.** Through (2,3) with slope 4: y−3 = 4(x−2) ⇒ 4x − y − 5 = 0.

**Common errors.** Using x/a + y/b = 1 for lines through the origin.

> **🧠 Mnemonic — forms of a line**
> **P-T-S-I-G**
> Point-slope, Two-point, Slope-intercept, Intercept, General
> *Why it sticks:* "PTSIG" reads like a teacher's roll-call; use data to choose.

### 5.6 Concurrency of straight lines

**Definition.** Three lines are **concurrent** if they pass through a common point.

**Key facts**
1. Solve two lines for their intersection and check it satisfies the third.
2. Condition for a₁x+b₁y+c₁=0 etc.: determinant of coefficients = 0.

**Rules.** Concurrency ⇔ |a₁ b₁ c₁; a₂ b₂ c₂; a₃ b₃ c₃| = 0.

**Worked example.** x+y=2, x−y=0, 2x+y=3: first two meet at (1,1), which satisfies 2+1 = 3. Concurrent.

**Common errors.** Confusing with collinearity of points.

---

## Unit 6 — Trigonometry

### 6.1 Trigonometric identities

**Definition.** Equalities true for all values of the angle for which both sides are defined.

**Key facts**
1. sin²θ + cos²θ = 1
2. 1 + tan²θ = sec²θ
3. 1 + cot²θ = cosec²θ
4. tanθ = sinθ/cosθ; cotθ = 1/tanθ.
5. Values for 0°, 30°, 45°, 60°, 90° (sin: 0, ½, 1/√2, √3/2, 1).

**Rules.** Rearrangements: sin²θ = 1 − cos²θ etc.

**Worked example.** If sinθ = 3/5, cosθ = 4/5 and tanθ = 3/4.

**Common errors.** Writing sin²θ as sin θ²; sec²θ = 1 − tan²θ (wrong sign).

> **🧠 Mnemonic — Pythagorean identities**
> **"1 plus T-square = S-square"**
> sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec²
> *Why it sticks:* the first is Pythagoras on the unit circle; divide by cos² or sin² for the other two.

> **🧠 Mnemonic — trigonometric ratio values**
> **SOH-CAH-TOA**
> Sin = Opposite / Hypotenuse
> Cos = Adjacent / Hypotenuse
> Tan = Opposite / Adjacent
> *Why it sticks:* the standard chant gives all three ratios.

### 6.2 Proving identities

**Definition.** To **prove an identity** transform one side into the other using known identities.

**Key facts**
1. Start with the more complex side (usually LHS).
2. Convert to sin and cos.
3. Use conjugate multiplication; combine fractions; factorise.

**Rules.** Never move terms across the "=" sign.

**Worked example.** Prove (1 − sin²θ) sec²θ = 1: LHS = cos²θ × (1/cos²θ) = 1.

**Common errors.** Cross-multiplying across the "=" sign (assumes what is to be proved).

### 6.3 Heights and distances — angle of elevation and depression, problems involving one and two observers, one and two objects

**Definition.** **Angle of elevation:** angle between horizontal and line of sight to an object above it. **Angle of depression:** angle between horizontal and line of sight to an object below it.

**Key facts**
1. Angle of elevation from A to B = angle of depression from B to A (alternate angles).
2. Use tan θ = height / horizontal distance.
3. Two observers or two objects: form two right triangles with a common height and use the difference in distances.
4. Standard values: tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.

**Rules.** Draw a figure, mark the right angles, choose the ratio containing the unknown and the given.

**Worked example.** Angle of elevation of the top of a tower from a point 30 m away is 30°: height = 30 tan30° = 30/√3 = 10√3 ≈ 17.3 m.

**Common errors.** Measuring angles from the vertical; omitting the observer's height.

---

## Unit 7 — Mensuration

### 7.1 Curved and total surface area and volume of the right circular cylinder, cone, sphere, hemisphere and frustum

**Definition.** Formulas for common solids.

**Key facts**
| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cylinder | 2πrh | 2πr(h+r) | πr²h |
| Cone | πrl | πr(l+r) | ⅓πr²h |
| Sphere | 4πr² | 4πr² | (4/3)πr³ |
| Hemisphere | 2πr² | 3πr² | (2/3)πr³ |
| Frustum | π(R+r)l | π(R+r)l + π(R²+r²) | ⅓πh(R²+r²+Rr) |

**Rules.** Cone: l² = r² + h². Frustum: l² = h² + (R−r)².

**Worked example.** Cone r = 7, h = 24: l = 25, CSA = π×7×25 = 550 cm² (π = 22/7); V = ⅓×22/7×49×24 = 1232 cm³.

**Common errors.** Using height instead of slant height in CSA; forgetting to add base areas for TSA.

> **🧠 Mnemonic — CSA of the solids**
> **"2 r h, r l, 4 r-square"**
> Cylinder 2πrh, cone πrl, sphere 4πr², hemisphere 2πr²
> *Why it sticks:* the cone's "rl" gives the radius and slant; sphere 4 and hemisphere 2 are half and half.

### 7.2 Combined solids

**Definition.** A **combined solid** is made by joining two or more basic solids.

**Key facts**
1. TSA = sum of the exposed curved/outer surfaces (do not include joined faces).
2. Volume = sum (or difference if a part is scooped out).
3. Typical: cone on a hemisphere, cylinder with hemispherical ends (capsule), toy.

**Rules.** Draw the figure and list exposed surfaces.

**Worked example.** Capsule: cylinder r = 2, h = 5 plus two hemispheres: surface = 2πrh + 4πr² = 2π×2×5 + 16π = 36π cm².

**Common errors.** Counting hidden/joined faces.

### 7.3 Conversion of one solid into another of equal volume

**Definition.** When a solid is melted and recast, its volume stays constant.

**Key facts**
1. Volume before = volume after (surface areas differ).
2. Number of small solids = volume of large ÷ volume of small.

**Rules.** n × V(small) = V(large).

**Worked example.** A sphere of r = 3 is melted into cones r = 1, h = 3: n = (4/3·π·27)/(⅓π·1·3) = 36/1 = 36.

**Common errors.** Equating surface areas; unit mismatch.

---

## Unit 8 — Statistics and Probability

### 8.1 Measures of dispersion — range, variance, standard deviation (raw, discrete and grouped data)

**Definition.** **Dispersion** measures spread of data. **Range** = L − S. **Variance** σ² = mean of the squared deviations from the mean; **standard deviation** σ = √variance.

**Key facts**
1. Coefficient of range = (L−S)/(L+S).
2. Raw data: σ = √[Σ(x−x̄)²/n] = √[Σx²/n − (Σx/n)²].
3. Discrete/grouped: σ = √[Σfx²/Σf − (Σfx/Σf)²]; use step-deviation d = (x−A)/c: σ = c√[Σfd²/N − (Σfd/N)²].
4. Adding a constant to every value leaves σ unchanged; multiplying by k multiplies σ by |k|.
5. SD of first n natural numbers = √[(n²−1)/12].

**Rules.** σ² = Σx²/n − x̄².

**Worked example.** Data 2, 4, 6, 8: mean 5; deviations −3,−1,1,3; squares 9,1,1,9 = 20; variance 5; σ = √5 ≈ 2.24.

**Common errors.** Dividing by n−1 (not used in Std X); forgetting to square the mean in the shortcut formula.

> **🧠 Mnemonic — variance shortcut**
> **"Mean of squares minus square of mean"**
> σ² = Σx²/n − (x̄)²
> *Why it sticks:* the phrase is the formula; swap the order and it goes negative.

### 8.2 Coefficient of variation

**Definition.** **C.V.** = (σ / x̄) × 100%, a relative measure of dispersion.

**Key facts**
1. Unitless; used to compare the consistency of two series.
2. Lower C.V. = more consistent (more stable); higher C.V. = more variable.

**Rules.** C.V. = σ/x̄ × 100.

**Worked example.** A: x̄ = 50, σ = 5 ⇒ C.V. = 10%. B: x̄ = 40, σ = 6 ⇒ 15%. A is more consistent.

**Common errors.** Comparing σ values directly when the means differ.

### 8.3 Probability — random experiment, sample space, events

**Definition.** A **random experiment** has more than one possible outcome and the result cannot be predicted in advance. The **sample space** S is the set of all outcomes; an **event** is a subset of S.

**Key facts**
1. Coin: S = {H, T}, n = 2; die: S = {1,…,6}; two coins: 4; two dice: 36; three coins: 8.
2. Impossible event ∅, sure event S.
3. Elementary event: a single outcome.

**Rules.** n(S) for two dice = 6×6 = 36.

**Worked example.** Two coins: S = {HH, HT, TH, TT}; event "at least one head" = {HH, HT, TH}.

**Common errors.** Treating HT and TH as one outcome.

### 8.4 Classical definition

**Definition.** For equally likely outcomes, P(A) = n(A)/n(S).

**Key facts**
1. 0 ≤ P(A) ≤ 1.
2. P(sure) = 1; P(impossible) = 0.
3. Playing cards: 52 (4 suits × 13; 26 red, 26 black; 12 face cards; 4 aces).

**Rules.** P(A) = favourable / total.

**Worked example.** P(sum of two dice = 8): (2,6),(3,5),(4,4),(5,3),(6,2) = 5/36.

**Common errors.** Using unequal outcomes as equally likely.

### 8.5 Addition theorem

**Definition.** For any events A, B: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

**Key facts**
1. If A and B are mutually exclusive, P(A ∪ B) = P(A) + P(B).
2. n(A∪B) = n(A)+n(B)−n(A∩B).

**Rules.** Subtract the overlap.

**Worked example.** P(A)=0.5, P(B)=0.4, P(A∩B)=0.2 ⇒ P(A∪B) = 0.7.

**Common errors.** Not subtracting P(A∩B).

### 8.6 Mutually exclusive and exhaustive events

**Definition.** **Mutually exclusive:** A ∩ B = ∅ (cannot occur together). **Exhaustive:** A ∪ B = S (together cover all outcomes).

**Key facts**
1. Mutually exclusive and exhaustive events partition S; their probabilities sum to 1.
2. Example: getting a head and getting a tail on one toss.

**Rules.** P(A) + P(B) = 1 for exclusive and exhaustive A, B.

**Worked example.** Die: "even" and "odd" are exclusive and exhaustive: 3/6 + 3/6 = 1.

**Common errors.** Confusing "mutually exclusive" with "independent".

### 8.7 Complementary events

**Definition.** The **complement** A′ (or Ā) of A is the event "A does not occur"; A′ = S − A.

**Key facts**
1. P(A) + P(A′) = 1.
2. P(at least one) = 1 − P(none).

**Rules.** P(A′) = 1 − P(A).

**Worked example.** P(no six in one throw of a die) = 1 − 1/6 = 5/6.

**Common errors.** Computing "at least one" directly when the complement is far quicker.

> **🧠 Mnemonic — probability rules**
> **"Add, minus overlap; one minus not"**
> P(A∪B) = P(A)+P(B)−P(A∩B); P(A′) = 1−P(A)
> *Why it sticks:* the overlap is counted twice and is removed once; "not" is the rest of the whole.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | functions vs relations | ONE-FOR-EACH | Every domain element → exactly one image / Think of every student (domain) having one roll number. |
| 2 | types of functions | ONE-ONE, ONTO, BI | One-one — no two share an image / Onto — no co-domain element left out / Bijective — both together |
| 3 | AP formulas | "a plus n-minus-one d" | tₙ = a + (n−1)d / Sₙ = n/2 × (first + last) |
| 4 | special series | "one, six, square" | Σn = n(n+1)/2 / Σn² = n(n+1)(2n+1)/6 — the "six" series / Σn³ = (Σn)² — the "square" |
| 5 | discriminant | "Plus two, Zero one, Minus none" | Δ>0: 2 real roots / Δ=0: 1 (repeated) root / Δ<0: no real roots |
| 6 | matrix multiplication rule | "Row × Column, inner match" | (m×n)(n×p): the inner n's must match, outer m×p is the result |
| 7 | similarity criteria | AA · SSS · SAS | AA — two angles equal / SSS — all three sides proportional / SAS — two sides proportional, included angle equal |
| 8 | Ceva's cyclic product | "B-D-C, C-E-A, A-F-B" | Write BD/DC · CE/EA · AF/FB — each denominator's first letter begins the next numerator. |
| 9 | forms of a line | P-T-S-I-G | Point-slope, Two-point, Slope-intercept, Intercept, General |
| 10 | Pythagorean identities | "1 plus T-square = S-square" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |
| 11 | trigonometric ratio values | SOH-CAH-TOA | Sin = Opposite / Hypotenuse / Cos = Adjacent / Hypotenuse / Tan = Opposite / Adjacent |
| 12 | CSA of the solids | "2 r h, r l, 4 r-square" | Cylinder 2πrh, cone πrl, sphere 4πr², hemisphere 2πr² |
| 13 | variance shortcut | "Mean of squares minus square of mean" | σ² = Σx²/n − (x̄)² |
| 14 | probability rules | "Add, minus overlap; one minus not" | P(A∪B) = P(A)+P(B)−P(A∩B); P(A′) = 1−P(A) |

---

## Sources
- Mathematics, Standard Ten, SCERT Tamil Nadu / TNTBESC (2019 revised edition) — chapter structure per the parent syllabus.
- Parent syllabus file: `../TN_Class-10.md` §3.1.
- Content written from standard curriculum knowledge; formulas are standard results.

> ⚠️ Unverified — exact unit order, worked-example numbers and the depth of items such as external-bisector and secant–tangent results should be checked against the current printed textbook; the Samacheer unit titles were taken from the parent syllabus, not from the book itself.
