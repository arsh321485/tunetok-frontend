---
notes_for: school|AR|Class-10
board: Directorate of School Education / CBSE-affiliated
level: Class 10 (Secondary / Board)
subject: Mathematics (Standard 041 / Basic 241)
textbook: Mathematics — Textbook for Class X (NCERT, rationalised edition)
session: 2026-27
units_covered: 7
mnemonic_count: 16
last_written: 2026-10-07
---

# Arunachal Pradesh Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../AR_Class-10.md` §3.2 · Textbook: **Mathematics — Textbook for Class X**, NCERT (rationalised edition, final legacy cohort)*

## How to use these notes

Every unit and named sub-topic in §3.2 of the parent syllabus is a heading, in syllabus order. Each section gives a definition, key facts, rules, a worked example, common errors and, where something must be memorised, a mnemonic. All mnemonics are collected in the Master List at the end. The board paper is 80 marks; Standard and Basic share this syllabus.

> ⚠️ Unverified — The syllabus lists topics, not page numbers. These notes teach the standard NCERT Class 10 mathematics behind each listed sub-topic; check chapter order and notation against your copy of the textbook.

---

## Unit 1 — Number Systems (Real Numbers)

### 1.1 Real numbers — HCF and LCM via the fundamental theorem of arithmetic

**Definition.** The **Fundamental Theorem of Arithmetic**: every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order in which the prime factors occur. **HCF** (highest common factor) of two numbers is the greatest number dividing both; **LCM** is the smallest positive number divisible by both.

**Key facts**
1. For prime factorisations, HCF = product of the **smallest** power of each **common** prime; LCM = product of the **greatest** power of **every** prime that occurs.
2. For any two positive integers a and b: **HCF(a, b) × LCM(a, b) = a × b**. This product rule holds for two numbers only, not three.
3. Euclid's division lemma: for positive integers a and b there exist unique q and r with a = bq + r, 0 ≤ r < b. Repeating it (Euclid's algorithm) gives the HCF.
4. Numbers of the form 4n, 6n etc. end in 0 only if both 2 and 5 are among the prime factors.

**Rules**
- HCF(a, b) = (a × b) / LCM(a, b), where a, b are positive integers.

**Worked example.** Find HCF and LCM of 96 and 404.
96 = 2⁵ × 3; 404 = 2² × 101.
HCF = 2² = 4 (smallest power of the common prime 2).
LCM = 2⁵ × 3 × 101 = 32 × 303 = 9696.
Check: 4 × 9696 = 38784 = 96 × 404 (96 × 404 = 38784). Correct.

**Common errors**
- Taking the *largest* power of common primes for HCF (that is for LCM).
- Leaving out primes that are not common when forming LCM.
- Applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF versus LCM from prime powers**
> **"HCF = Honest Common Few; LCM = Largest of Many"**
> H — HCF: take only the **common** primes
> C — with the **smallest** power of each
> L — LCM: take **all** primes (even uncommon ones)
> M — with the **greatest** power of each
> *Why it sticks:* HCF is a small number (few, smallest); LCM is a big number (many, largest).

### 1.2 Irrationality proofs (√2, √3, √5)

**Definition.** A number is **irrational** if it cannot be written as p/q with p, q integers and q ≠ 0. Numbers that can be so written are **rational**.

**Key facts**
1. Theorem: if a prime p divides a², then p divides a (a a positive integer). This is the engine of every proof below.
2. The proofs use **contradiction**: assume the number is rational in lowest terms, derive that p and q share a common factor.
3. √2, √3, √5 (indeed √p for any prime p) are irrational.
4. Sum, difference, product or quotient of a non-zero rational and an irrational is irrational (e.g. 3 + 2√5, 7√5).

**Worked example.** Prove √5 is irrational.
Assume √5 = p/q, p, q coprime integers, q ≠ 0. Then 5q² = p², so 5 divides p². By the theorem 5 divides p; write p = 5m. Then 5q² = 25m², so q² = 5m², hence 5 divides q². So 5 divides q. Now 5 divides both p and q, contradicting that they are coprime. Hence √5 is irrational. (The same steps work for √2 with 2, and √3 with 3.)

**Common errors**
- Forgetting to state "p and q are coprime (no common factor other than 1)" at the start.
- Stopping after "5 divides p²" without invoking the theorem to get "5 divides p".
- Claiming √4 or √9 is irrational; perfect squares are rational.

---

## Unit 2 — Algebra

### 2.1 Polynomials — zeroes and coefficient relations

**Definition.** A **polynomial** in x is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with whole-number exponents. A **zero** of p(x) is a value k with p(k) = 0; geometrically it is where the graph of y = p(x) meets the x-axis. Degree 1, 2, 3 polynomials are **linear, quadratic, cubic**.

**Key facts**
1. A polynomial of degree n has **at most n zeroes**.
2. A linear polynomial has one zero; a quadratic graph is a **parabola** (opens up if a > 0, down if a < 0) and meets the x-axis in 0, 1 or 2 points; a cubic meets it in at most 3 points.
3. For the zeroes α, β of the quadratic ax² + bx + c the relations below hold.

**Rules**
- Quadratic: α + β = −b/a ; αβ = c/a.
- Cubic ax³ + bx² + cx + d with zeroes α, β, γ: α + β + γ = −b/a ; αβ + βγ + γα = c/a ; αβγ = −d/a.
- A quadratic with given sum S and product P of zeroes: x² − Sx + P (times any non-zero constant).

**Worked example.** Find a quadratic polynomial whose zeroes sum to −3 and have product 2.
x² − (−3)x + 2 = x² + 3x + 2 = (x + 1)(x + 2), zeroes −1 and −2: sum −3, product 2. ✓.

**Common errors**
- Writing the sum of zeroes as b/a (forgetting the minus sign).
- Writing the constant-term relation for the cubic as +d/a.
- Reading the number of zeroes from the degree rather than from the graph's x-axis crossings (degree gives the *maximum*).

> **🧠 Mnemonic — signs in the coefficient relations**
> **"Minus b over a is the Sum; c over a is the Product"**
> S — Sum of zeroes = **−b/a**
> P — Product of zeroes = **c/a**
> *Why it sticks:* for cubic, signs alternate: −b/a, +c/a, −d/a — "minus, plus, minus".

### 2.2 Pair of linear equations in two variables — graphical solution

**Definition.** A **pair of linear equations** in x, y is two equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Each represents a straight line; a **solution** is an (x, y) satisfying both.

**Key facts**
1. Lines **intersect at one point** → unique solution (**consistent**).
2. Lines **coincide** → infinitely many solutions (**consistent, dependent**).
3. Lines are **parallel** → no solution (**inconsistent**).
4. Graph method: plot at least two (preferably three) points for each line; the intersection is the solution.

**Rules (consistency table)**

| Condition | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | Intersecting | Exactly one |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | Coincident | Infinitely many |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Parallel | None |

**Worked example.** Does 2x + 3y = 9, 4x + 6y = 18 have a solution? a₁/a₂ = 1/2, b₁/b₂ = 1/2, c₁/c₂ = 1/2 (all equal) → coincident lines, infinitely many solutions.

**Common errors**
- Comparing a₁/b₁ instead of a₁/a₂.
- Writing the equation in the form ax + by = c and then using c as is; the ratio test works with either sign convention as long as both equations use the same one.
- Plotting with too few points and misreading the intersection.

> **🧠 Mnemonic — the three cases of a pair of lines**
> **"ONE, ALL, NONE" — "Ratios Differ, Equal, Equal-but-c-differs"**
> O — ONE solution: a₁/a₂ ≠ b₁/b₂ (lines cross)
> A — ALL (infinitely many): all three ratios equal (lines coincide)
> N — NONE: first two ratios equal, third differs (lines parallel)
> *Why it sticks:* the number of solutions is the number of meeting points of two lines: one, all, or none.

### 2.3 Algebraic solution — substitution

**Definition.** The **substitution method** solves one equation for one variable in terms of the other and substitutes it into the second equation.

**Key facts**
1. Pick the variable with coefficient ±1 where possible to avoid fractions.
2. After finding one variable, substitute back to find the other.
3. If the result is a true statement like 0 = 0, the lines coincide; a false one like 0 = 5 means parallel lines.

**Worked example.** Solve x + y = 14, x − y = 4.
From the first, x = 14 − y. Substitute: (14 − y) − y = 4 → 14 − 2y = 4 → y = 5. Then x = 9. Check: 9 + 5 = 14, 9 − 5 = 4. ✓

**Common errors**
- Substituting back into the same equation used to isolate the variable (gives 0 = 0 and no information).
- Sign slips while moving terms.
- Not checking in both equations.

### 2.4 Algebraic solution — elimination

**Definition.** In the **elimination method** one multiplies the equations by suitable numbers so that a variable has equal (or opposite) coefficients, then adds or subtracts to eliminate it.

**Key facts**
1. Equalise coefficients of one variable; subtract if signs are the same, add if opposite.
2. Solve the resulting one-variable equation, then back-substitute.
3. Word problems (age, speed–time, fractions, digits) reduce to a pair of such equations.

**Worked example.** Solve 3x + 2y = 11, 2x + 3y = 4.
Multiply first by 3, second by 2: 9x + 6y = 33; 4x + 6y = 8. Subtract: 5x = 25 → x = 5. Then 15 + 2y = 11 → y = −2. Check second: 10 − 6 = 4 ✓.

**Common errors**
- Multiplying only one side of an equation.
- Subtracting when the signs call for adding.
- Reading the solution as (y, x).

### 2.5 Quadratic equations — factorisation

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its **roots** are values of x satisfying it (the zeroes of the quadratic polynomial).

**Key facts**
1. A quadratic has at most two real roots.
2. Factorisation: split the middle term bx into two terms whose product is ac and sum is b; factorise by grouping; set each factor to 0 (zero product property).
3. Many word problems (areas, consecutive integers, speed, age, work) form quadratics; reject roots that are negative where a length, time or count is required.

**Worked example.** Solve 6x² − x − 2 = 0.
ac = −12; find two numbers with product −12 and sum −1: −4 and 3. 6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (3x − 2)(2x + 1). Roots x = 2/3 and x = −1/2.

**Common errors**
- Dividing both sides by x (loses the root x = 0).
- Setting a product equal to a non-zero number and equating each factor to it.
- Keeping an inadmissible negative root in word problems.

### 2.6 Quadratic equations — quadratic formula

**Definition.** The **quadratic formula** gives the roots of ax² + bx + c = 0 in terms of its coefficients; it is derived by completing the square.

**Rules**
- x = [−b ± √(b² − 4ac)] / 2a, valid when b² − 4ac ≥ 0 (for real roots).

**Worked example.** Solve 2x² − 7x + 3 = 0.
a = 2, b = −7, c = 3. b² − 4ac = 49 − 24 = 25. x = (7 ± 5)/4 → x = 3 or x = 1/2.

**Common errors**
- Writing −b as b when b is already negative (−(−7) = +7).
- Putting only the b² − 4ac under the root but dividing by 2 instead of 2a.
- Putting the "2a" divider under only the square-root term.

> **🧠 Mnemonic — chanting the quadratic formula**
> **"x equals minus b, plus or minus the root of b-squared minus four a c, all over two a"**
> −b — start with minus b
> ± — plus or minus
> √(b² − 4ac) — root of discriminant
> / 2a — all over two a
> *Why it sticks:* said aloud as a rhythmic line it matches the symbol order exactly; it is also commonly sung to a familiar tune.

### 2.7 Quadratic equations — nature of roots

**Definition.** The **discriminant** D = b² − 4ac decides the nature of the roots of ax² + bx + c = 0.

**Rules**

| D | Roots |
|---|---|
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots, x = −b/2a |
| D < 0 | No real roots |

**Key facts**
1. Graph of y = ax² + bx + c: D > 0 cuts the x-axis twice; D = 0 touches it once; D < 0 does not meet it.
2. To find a parameter k for which roots are equal, set D = 0 and solve for k.

**Worked example.** Find k for which kx² − 6x + 1 = 0 has equal roots.
D = 36 − 4k = 0 → k = 9.

**Common errors**
- Declaring "no solution" for D < 0; correct is "no *real* roots".
- Forgetting a ≠ 0.

> **🧠 Mnemonic — discriminant cases**
> **"Positive Pair, Zero Same, Negative None"**
> P — D positive: a **pair** of distinct real roots
> Z — D zero: **same** (equal) roots
> N — D negative: **none** (real)
> *Why it sticks:* three short matched phrases for three signs.

### 2.8 Arithmetic progressions — nth term

**Definition.** An **arithmetic progression (AP)** is a list of numbers in which each term after the first is obtained by adding a fixed number, the **common difference d**. First term a.

**Rules**
- General term: **aₙ = a + (n − 1)d**.
- d = a₂ − a₁ = a₃ − a₂ = …; positive d gives an increasing AP, negative d a decreasing AP.
- Three terms a, b, c are in AP iff 2b = a + c.
- Last term l = a + (n − 1)d; the nth term from the end is l − (n − 1)d.

**Worked example.** Which term of 3, 8, 13, 18, … is 78?
a = 3, d = 5. 78 = 3 + (n − 1)5 → n − 1 = 15 → n = 16. The 16th term.

**Common errors**
- Using aₙ = a + nd (off by one).
- Computing d as a₁ − a₂ (wrong sign).
- Accepting a non-integer n; if n is not a positive integer, the number is not a term.

### 2.9 Arithmetic progressions — sum

**Definition.** Sₙ denotes the **sum of the first n terms** of an AP.

**Rules**
- Sₙ = (n/2)[2a + (n − 1)d], or Sₙ = (n/2)(a + l) if the last term l is known.
- aₙ = Sₙ − Sₙ₋₁.
- Sum of the first n natural numbers = n(n + 1)/2.

**Worked example.** Sum of the first 22 terms of 8, 3, −2, …
a = 8, d = −5, n = 22. S = 11[16 + 21(−5)] = 11(16 − 105) = 11 × (−89) = −979.

**Common errors**
- Dropping a negative d inside the bracket.
- Using n/2 × (a + l) with l not being the nth term.
- Forgetting to take the n/2 factor outside the bracket.

> **🧠 Mnemonic — AP formulae (nth term versus sum)**
> **"a plus n-minus-one d; half n times two-a plus n-minus-one d"**
> aₙ — a + (n − 1)d : first term plus (n − 1) steps
> Sₙ — (n/2)[2a + (n − 1)d] : half n times (first + last), written in a and d
> *Why it sticks:* the sum is the average of first and last, times the number of terms.

---

## Unit 3 — Coordinate Geometry

### 3.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ, found from the Pythagoras theorem on the right triangle with PQ as hypotenuse.

**Rules**
- PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
- Distance of P(x, y) from the origin = √(x² + y²).

**Key facts**
1. Three points are **collinear** if the sum of two distances equals the third.
2. A triangle is isosceles if two sides are equal; equilateral if all three; right-angled if the Pythagoras relation holds.
3. A quadrilateral is a parallelogram if opposite sides are equal and diagonals bisect each other (same midpoint); a rhombus if all four sides are equal; a rectangle if opposite sides and diagonals are equal; a square if all four sides and both diagonals are equal.

**Worked example.** Distance between A(2, 3) and B(4, 1): √[(4 − 2)² + (1 − 3)²] = √(4 + 4) = 2√2.

**Common errors**
- Forgetting the square root.
- Mixing x and y subtraction order across the two brackets (harmless because squared, but mixing within a bracket is not).
- Squaring a negative incorrectly.

### 3.2 Section formula (internal division)

**Definition.** A point P that divides the segment joining A(x₁, y₁) and B(x₂, y₂) **internally** in the ratio m₁ : m₂ lies on AB between A and B with AP : PB = m₁ : m₂.

**Rules**
- P = ( (m₁x₂ + m₂x₁)/(m₁ + m₂) , (m₁y₂ + m₂y₁)/(m₁ + m₂) ).
- **Midpoint** (ratio 1 : 1): ( (x₁ + x₂)/2 , (y₁ + y₂)/2 ).

**Worked example.** Find the point dividing A(4, −3) and B(8, 5) in the ratio 3 : 1.
x = (3×8 + 1×4)/4 = 28/4 = 7; y = (3×5 + 1×(−3))/4 = 12/4 = 3. Point (7, 3).

**Common errors**
- Pairing m₁ with x₁ instead of with x₂ (the *far* point's coordinate gets the *near* ratio part).
- Dividing by m₁ or m₂ alone instead of (m₁ + m₂).

> **🧠 Mnemonic — which ratio part multiplies which coordinate**
> **"Cross multiply: each ratio number goes with the OTHER end"**
> m₁ — multiplies the coordinate of **B** (x₂, y₂)
> m₂ — multiplies the coordinate of **A** (x₁, y₁)
> ÷ (m₁ + m₂) — total parts underneath
> *Why it sticks:* if P is close to A (small m₁), A's coordinate must get the larger weight m₂.

---

## Unit 4 — Geometry

### 4.1 Triangles — similarity criteria

**Definition.** Two polygons of the same number of sides are **similar** if their corresponding angles are equal and corresponding sides are in the same ratio (proportion). Similar triangles have the same shape, not necessarily the same size.

**Key facts (criteria)**
1. **AAA** (or **AA**): if two angles of one triangle equal two angles of another, the triangles are similar.
2. **SSS**: corresponding sides in the same ratio ⇒ similar.
3. **SAS**: one angle equal and the sides including it in the same ratio ⇒ similar.
4. Similar triangles: if △ABC ~ △PQR then AB/PQ = BC/QR = CA/RP and ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R.

**Worked example.** In △ABC, DE ∥ BC with D on AB, E on AC. ∠A is common; ∠ADE = ∠ABC (corresponding angles). By AA, △ADE ~ △ABC.

**Common errors**
- Matching vertices in the wrong order when writing the similarity (order carries the correspondence).
- Using SSA/ASS, which is not a similarity criterion.
- Confusing similar with congruent.

> **🧠 Mnemonic — similarity criteria**
> **"A-A, S-S-S, S-A-S" — "Angles, Sides, Sandwich"**
> AA — two angles equal
> SSS — three side ratios equal
> SAS — the angle *sandwiched* between two proportional sides equal
> *Why it sticks:* the "sandwich" image reminds you the angle must lie between the two sides.

### 4.2 Triangles — related theorems

**Definition.** The related theorems are the **Basic Proportionality (Thales) theorem**, its converse, the **area theorem** for similar triangles, and the **Pythagoras theorem** with its converse.

**Rules**
- **BPT:** a line parallel to one side of a triangle, cutting the other two sides in distinct points, divides them in the same ratio: AD/DB = AE/EC.
- **Converse of BPT:** if a line divides two sides in the same ratio, it is parallel to the third side.
- **Areas of similar triangles:** ratio of areas = (ratio of corresponding sides)² (also of altitudes², medians²).
- **Pythagoras:** in a right triangle, (hypotenuse)² = (base)² + (perpendicular)². **Converse:** if the square of one side equals the sum of the squares of the other two, the angle opposite the first side is a right angle.

**Worked example.** △ABC ~ △DEF with areas 64 cm² and 121 cm²; EF = 15.4 cm. Find BC.
ar(ABC)/ar(DEF) = (BC/EF)² → 64/121 = (BC/15.4)² → BC/15.4 = 8/11 → BC = 11.2 cm.

**Common errors**
- Forgetting to square the ratio when using areas.
- Using BPT without confirming a parallel line.
- Applying Pythagoras to a triangle that is not right-angled.

### 4.3 Circles — tangent theorems

**Definition.** A **tangent** to a circle is a line that meets the circle at exactly **one** point (the point of contact). A **secant** meets it at two points.

**Key facts**
1. **Theorem 1:** the tangent at any point is perpendicular to the radius through the point of contact.
2. **Theorem 2:** the lengths of the two tangents drawn from an external point to a circle are equal.
3. From an external point there are exactly two tangents; from a point on the circle, one; from an interior point, none.
4. The centre lies on the bisector of the angle between the two tangents; the line from the external point to the centre bisects the angle between tangents.
5. If OP = d is the distance of external point P from centre O and r the radius, tangent length = √(d² − r²).

**Worked example.** Tangent PQ = 24 cm from P to circle of centre O, radius 7 cm. Find OP.
∠OQP = 90°, so OP² = OQ² + PQ² = 49 + 576 = 625 → OP = 25 cm.

**Common errors**
- Treating a chord extended as a tangent.
- Forgetting that the radius-tangent angle is 90° when using Pythagoras.
- Mixing up tangent length with the distance to the centre.

> **🧠 Mnemonic — circle tangent facts**
> **"Touch at ONE, Right at the radius, Twin tangents Equal"**
> O — One point of contact
> R — **R**adius ⟂ tangent at contact point
> E — **E**qual lengths from an external point
> *Why it sticks:* one, right, equal — three words for the three facts.

### 4.4 Constructions — removed

**Definition.** The syllabus states that **constructions are removed** from the Class 10 examination (division of a line segment in a ratio, construction of similar triangles, and tangents to a circle).

**Key facts**
1. No board question will be set on geometric constructions.
2. The related theory (BPT, similarity, tangent properties in 4.1–4.3) remains examinable.

> ⚠️ Unverified — The syllabus file records only that constructions are removed; it does not restate the deleted chapter. Whether the school's internal assessment or practical activities use constructions was not established.

---

## Unit 5 — Trigonometry

### 5.1 Ratios of acute angles

**Definition.** In a right triangle with an acute angle θ, the **trigonometric ratios** are sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent, and their reciprocals cosec θ, sec θ, cot θ.

**Rules**
- sin θ = P/H, cos θ = B/H, tan θ = P/B = sin θ / cos θ.
- cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ = cos θ / sin θ.
- Complementary angles: sin(90° − θ) = cos θ; cos(90° − θ) = sin θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.

**Worked example.** If tan A = 4/3, find sin A and cos A. Hypotenuse = √(16 + 9) = 5. sin A = 4/5, cos A = 3/5.

**Common errors**
- Naming "opposite" and "adjacent" with respect to the wrong angle.
- Treating sin A as sin × A.
- Writing cosec = 1/cos (the reciprocal pairing is sin–cosec, cos–sec, tan–cot).

> **🧠 Mnemonic — definitions of sin, cos, tan**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* the standard worldwide mnemonic; read as a single "word".

### 5.2 Identities

**Definition.** A **trigonometric identity** is an equation true for all values of the angle for which the expressions are defined.

**Rules**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ

**Key facts**
1. The second and third follow by dividing the first by cos²θ and sin²θ respectively.
2. Strategy for proofs: start from the more complicated side; convert everything to sin and cos; simplify; or multiply by a conjugate.

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1.
LHS = sec²A (1 − sin²A) = sec²A cos²A = 1 = RHS. ∎

**Common errors**
- Writing sin²θ as sin θ²; or writing (sin θ)² = sin(θ²).
- Cancelling terms across a sum.
- Assuming sin²θ + cos²θ = 1 only for acute angles (it holds for all).

> **🧠 Mnemonic — the three Pythagorean identities**
> **"One-plus goes with the second ratio of the pair"**
> 1 — sin² + cos² = 1
> 2 — 1 + tan² = sec²
> 3 — 1 + cot² = cosec²
> *Why it sticks:* every identity is the first one divided by cos² or sin²; "sin-cos, tan-sec, cot-cosec" follow the pairing of ratio and reciprocal.

### 5.3 Values 0°–90°

**Definition.** The trigonometric ratios at **0°, 30°, 45°, 60°, 90°** are the standard values students must know without a calculator.

**Rules**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Key facts**
1. As θ increases from 0° to 90°, sin θ increases from 0 to 1 and cos θ decreases from 1 to 0.
2. tan 90°, sec 90° are not defined; cot 0°, cosec 0° are not defined.
3. sin θ and cos θ never exceed 1; sec and cosec are never less than 1.

**Worked example.** Evaluate 2 tan²45° + cos²30° − sin²60° = 2(1) + 3/4 − 3/4 = 2.

**Common errors**
- Swapping the sin and cos rows.
- Giving tan 90° = ∞ as a value (it is undefined).
- Writing sin 60° = 1/2.

> **🧠 Mnemonic — sine values by counting**
> **"0, 1, 2, 3, 4 under a root, over 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1
> cos values = the same list read backwards
> tan = sin ÷ cos
> *Why it sticks:* one number list 0–4 gives all of sin; reverse it for cos.

### 5.4 Heights and distances — single and double application at 30°/45°/60°

**Definition.** The **angle of elevation** is the angle between the horizontal line of sight and the line of sight up to an object above the observer's eye level; the **angle of depression** is the angle between the horizontal and the line of sight down to an object below.

**Key facts**
1. Draw a right triangle: the vertical height, the horizontal distance, and the line of sight.
2. The angle of depression from the top equals the angle of elevation from the ground (alternate angles).
3. **Single application:** one right triangle (e.g. height of a tower from one position). **Double application:** two right triangles sharing a side (two positions, or two objects such as a tower and building), solved as two equations.
4. Use tan for height–distance, sin or cos when the line of sight is involved.

**Worked example.** A tower stands on level ground. From a point 30 m from its foot the angle of elevation of the top is 30°. Find its height.
tan 30° = h/30 → h = 30/√3 = 10√3 m ≈ 17.3 m (√3 ≈ 1.73).

**Double example.** From the top of a 75 m cliff the angles of depression of two boats in line are 30° and 45°. Distance to boat 1: 75/tan 45° = 75 m; boat 2: 75/tan 30° = 75√3 m. Distance between boats (same side) = 75(√3 − 1) m.

**Common errors**
- Measuring the angle from the vertical instead of the horizontal.
- Forgetting to add the observer's eye height to the tower height where given.
- Rounding √3 too early.

---

## Unit 6 — Mensuration

### 6.1 Areas related to circles — sectors, segments, combinations

**Definition.** A **sector** is the region bounded by two radii and the arc between them; a **segment** is the region between a chord and its arc. The **minor** sector/segment lies on the smaller arc.

**Rules** (θ = angle at the centre, in degrees; r = radius)
- Circumference = 2πr; area = πr².
- Length of arc = (θ/360°) × 2πr.
- Area of sector = (θ/360°) × πr².
- Area of segment = area of sector − area of triangle formed by the two radii and the chord; the triangle is right-angled when θ = 90° (area ½r²) and equilateral when θ = 60° (area (√3/4)r²).
- Area of the **ring (annulus)** = π(R² − r²).
- Use π = 22/7 unless told otherwise.

**Worked example.** Sector of angle 60° in a circle of radius 6 cm: area = (60/360) × (22/7) × 36 = (1/6) × (792/7) = 132/7 ≈ 18.86 cm². Minor segment area = 18.86 − (√3/4)(36) ≈ 18.86 − 15.59 = 3.27 cm² (√3 = 1.73).

**Common errors**
- Using the sector formula with θ in radians.
- Subtracting the wrong triangle for a segment.
- Using the diameter in place of the radius.

> **🧠 Mnemonic — sector and arc fractions**
> **"Fraction first: θ over 360, then the whole circle quantity"**
> θ/360 — the fraction of the circle
> × 2πr — gives arc length
> × πr² — gives sector area
> *Why it sticks:* a sector is a slice of pizza; slice = fraction × whole.

### 6.2 Surface areas and volumes of combinations of solids

**Definition.** A **combination of solids** is a solid formed by joining basic solids (cube, cuboid, cylinder, cone, sphere, hemisphere); conversion problems melt one solid and recast it into another.

**Rules**

| Solid | Curved/Lateral surface area | Total surface area | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube (a) | 4a² | 6a² | a³ |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, slant l) | πrl | πr(r + l) | ⅓πr²h |
| Sphere (r) | 4πr² | 4πr² | (4/3)πr³ |
| Hemisphere (r) | 2πr² | 3πr² | (2/3)πr³ |

- Cone: l² = r² + h².
- Frustum of a cone (older editions): volume ⅓πh(r₁² + r₁r₂ + r₂²), CSA πl(r₁ + r₂), l = √(h² + (r₁ − r₂)²).

> ⚠️ Unverified — The parent syllabus names "combinations of solids" but not the frustum. Frustum formulas are given for completeness; confirm whether your current NCERT edition includes the frustum.

**Key facts**
1. In a combination, **surface area** counts only exposed surfaces (the joined faces vanish); **volume** is the sum or difference of component volumes.
2. When a solid is melted and recast, **volume stays the same**.
3. The number of small objects = volume of the large ÷ volume of one small.

**Worked example.** A toy is a cone of radius 3.5 cm on a hemisphere of the same radius; total height 15.5 cm. Cone height = 15.5 − 3.5 = 12 cm. Volume = ⅓πr²h + ⅔πr³ = ⅓ × (22/7) × 12.25 × 12 + ⅔ × (22/7) × 42.875 = 154 + 89.83. Total ≈ 243.83 cm³.

**Common errors**
- Adding the area of the common face when it is hidden.
- Using the cone height in place of the slant height for curved area.
- Mixing units (cm with m).

> **🧠 Mnemonic — hemisphere and cone formulae**
> **"Cone is a third of cylinder; sphere is four-thirds pi r cubed"**
> ⅓ — cone volume = ⅓ × cylinder
> 4/3 πr³ — sphere; half of it (2/3 πr³) — hemisphere
> *Why it sticks:* the cone-cylinder-sphere volume ratio is 1 : 3 : 2 for equal r and h = 2r.

---

## Unit 7 — Statistics & Probability

### 7.1 Mean, median and mode of grouped data

**Definition.** For grouped (class-interval) data: **mean** is the average, **median** the middle value, **mode** the most frequent value, each estimated from class intervals.

**Rules** (fᵢ = frequency, xᵢ = class mark = (lower + upper)/2)
- **Mean (direct)** = Σfᵢxᵢ / Σfᵢ.
- **Assumed mean** (a): x̄ = a + Σfᵢdᵢ / Σfᵢ, dᵢ = xᵢ − a.
- **Step-deviation**: x̄ = a + h × Σfᵢuᵢ / Σfᵢ, uᵢ = (xᵢ − a)/h.
- **Median** = l + [(n/2 − cf)/f] × h; l = lower limit of the median class, n = Σf, cf = cumulative frequency of the class just before, f = frequency of the median class, h = class width.
- **Mode** = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h; l = lower limit of the modal class, f₁ = its frequency, f₀ and f₂ = frequencies of the classes before and after it, h = width.
- **Empirical relation:** 3 Median = Mode + 2 Mean.

**Key facts**
1. Classes must be **continuous** (convert inclusive 10–19, 20–29 to 9.5–19.5, …).
2. Median class is the first class whose cumulative frequency is ≥ n/2.
3. The modal class has the highest frequency.

**Worked example.** Classes 0–10, 10–20, 20–30 with frequencies 4, 8, 3 (n = 15). Mean: marks 5, 15, 25 → Σfx = 20 + 120 + 75 = 215; mean = 215/15 ≈ 14.33. Median: n/2 = 7.5; cf: 4, 12, 15 → median class 10–20; median = 10 + [(7.5 − 4)/8] × 10 = 10 + 4.375 = 14.375. Mode: modal class 10–20, f₁ = 8, f₀ = 4, f₂ = 3; mode = 10 + [(8 − 4)/(16 − 4 − 3)] × 10 = 10 + 40/9 ≈ 14.44.

**Common errors**
- Using n instead of n/2 in the median.
- Using the upper limit instead of the lower limit as l.
- Leaving classes discontinuous.

> **🧠 Mnemonic — the three averages**
> **"Mean = Mid-points, Median = Middle-class, Mode = Most-frequent"**
> Mean — use class marks (mid-points)
> Median — locate the class where cf crosses n/2
> Mode — pick the class with the greatest frequency
> *Why it sticks:* each M-word names the key step.

### 7.2 Classical probability — simple problems

**Definition.** The **probability** of an event E = (number of outcomes favourable to E) / (total number of equally likely outcomes).

**Rules**
- P(E) = favourable / total, with 0 ≤ P(E) ≤ 1.
- P(sure event) = 1; P(impossible event) = 0.
- P(E) + P(not E) = 1, i.e. P(Ē) = 1 − P(E).
- Cards: 52 cards; 4 suits of 13; 26 red, 26 black; 12 face cards (J, Q, K); 4 aces. A die: 6 faces; two dice: 36 outcomes; a coin: 2 outcomes.

**Worked example.** A die is thrown once. P(prime number): primes are 2, 3, 5 → 3/6 = 1/2. P(number > 4) = 2/6 = 1/3.

**Common errors**
- Counting outcomes that are not equally likely.
- Giving a probability greater than 1.
- Forgetting to simplify, or giving an answer as "3 out of 6" without the fraction.

> **🧠 Mnemonic — probability at a glance**
> **"Favourable Over Total; Zero to One"**
> F/T — favourable ÷ total
> 0 — impossible; 1 — certain
> P + P̄ = 1 — complement
> *Why it sticks:* a fraction that can never exceed 1 because the top is part of the bottom.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM from primes | Honest Common Few; Largest of Many | HCF: common primes, smallest power; LCM: all primes, greatest power |
| 2 | Coefficient relations | −b/a is Sum, c/a is Product | α+β = −b/a, αβ = c/a; cubic signs alternate −, +, − |
| 3 | Pair of lines cases | ONE, ALL, NONE | ratios differ / all equal / first two equal, third differs |
| 4 | Quadratic formula | "x equals minus b plus or minus…" | x = [−b ± √(b²−4ac)]/2a |
| 5 | Nature of roots | Positive Pair, Zero Same, Negative None | D>0 two real; D=0 equal; D<0 none real |
| 6 | AP formulae | a plus n-minus-one d; half n … | aₙ = a+(n−1)d; Sₙ = (n/2)[2a+(n−1)d] |
| 7 | Section formula | Cross multiply — ratio goes with the other end | m₁ with B, m₂ with A, over m₁+m₂ |
| 8 | Similarity criteria | Angles, Sides, Sandwich | AA, SSS, SAS |
| 9 | Tangent facts | Touch at ONE, Right, Equal | one contact point; radius ⟂ tangent; equal tangents |
| 10 | sin, cos, tan | SOH-CAH-TOA | S=O/H, C=A/H, T=O/A |
| 11 | Pythagorean identities | One-plus pairing | sin²+cos²=1; 1+tan²=sec²; 1+cot²=cosec² |
| 12 | Standard trig values | 0,1,2,3,4 under a root over 2 | sin 0°–90° = √0/2 … √4/2; cos reversed |
| 13 | Sector/arc | Fraction first: θ/360 | arc = θ/360×2πr; area = θ/360×πr² |
| 14 | Solid volumes | Cone is a third; sphere four-thirds | ⅓πr²h; (4/3)πr³; hemisphere (2/3)πr³ |
| 15 | Mean/median/mode | Mid-points, Middle-class, Most-frequent | class marks; cf crosses n/2; highest frequency |
| 16 | Probability | Favourable Over Total; Zero to One | P = F/T; 0 ≤ P ≤ 1; P + P̄ = 1 |

---

## Sources

- NCERT, *Mathematics — Textbook for Class X* (rationalised edition).
- CBSE Curriculum 2026-27 (Mathematics Standard 041 / Basic 241) — https://cbseacademic.nic.in/
- Parent syllabus: `01-School/Class-10/State/AR-Arunachal-Pradesh/AR_Class-10.md` §3.2.
