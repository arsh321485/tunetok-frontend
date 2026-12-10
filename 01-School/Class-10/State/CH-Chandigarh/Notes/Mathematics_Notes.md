---
notes_for: school|CH|Class-10
board: CBSE-affiliated / UT Directorate (Chandigarh) — CBSE Secondary examination
level: Class 10 (Secondary / Board)
subject: Mathematics (041 Standard / 241 Basic)
textbook: Mathematics — Textbook for Class X (NCERT, rationalised)
session: 2026-27
units_covered: 7
mnemonic_count: 20
last_written: 2026-10-07
---

# Chandigarh Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../CH_Class-10.md` · Textbook: **Mathematics — Textbook for Class X**, NCERT (rationalised)*

## How to use these notes

Every unit and sub-topic in section 3.1 of the parent syllabus has its own heading, in syllabus order. Each gives Definition, Key facts, Rules, a Worked example, Common errors and (where there is a list or sequence) a Mnemonic marked 🧠. All mnemonics are collected in the Master List at the end. Standard (041) and Basic (241) share this syllabus; the Standard paper is harder.

> ⚠️ Unverified — the syllabus file gives unit weightages only (06, 20, 06, 15, 12, 10, 11 = 80). Chapter-level mark splits are not listed and are not asserted here. Constructions are removed under rationalisation, so they are not covered.

---

## Unit I — Number Systems (06 marks)

### 1.1 Real numbers — fundamental theorem of arithmetic, HCF and LCM

**Definition.** The **Fundamental Theorem of Arithmetic**: every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order in which the prime factors occur. **HCF** is the highest common factor (greatest number dividing all the given numbers); **LCM** is the least common multiple.

**Key facts**

1. Prime factorisation of 4^n can never end in digit 0, because 4^n = 2^(2n) has no factor 5.
2. A number ends in 0 only if its prime factorisation contains both 2 and 5.
3. For two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b. This holds for two numbers only, not three.
4. **Euclid's division lemma**: for positive integers a and b there exist unique q and r with a = bq + r, 0 ≤ r < b.

**Rules**

- HCF = product of the **smallest** power of each **common** prime factor.
- LCM = product of the **greatest** power of **every** prime factor that appears.
- Euclid's algorithm: divide, replace (a, b) by (b, r), repeat until r = 0; the last divisor is the HCF.

**Worked example.** Find HCF and LCM of 96 and 404.
96 = 2^5 × 3; 404 = 2^2 × 101.
HCF = 2^2 = 4. LCM = 2^5 × 3 × 101 = 9696.
Check: 4 × 9696 = 38784 = 96 × 404 ✓

**Common errors**

- Taking the *greatest* power for HCF (it is the smallest of the common primes).
- Using HCF × LCM = product for three numbers.
- Stopping the factor tree while a factor is still composite.

> **🧠 Mnemonic — HCF versus LCM powers**
> **"HCF: Hold the Common, Few; LCM: Largest of Many"**
> H C F — Highest Common Factor uses only Common primes, with the Smaller (fewer) power
> L M — Least Common Multiple uses all primes, with the Larger power
> *Why it sticks:* HCF is "few and common", LCM is "all and large".

### 1.2 Proofs of the irrationality of √2, √3, √5

**Definition.** A number is **irrational** if it cannot be written as p/q with integers p, q and q ≠ 0. Rationals have terminating or non-terminating repeating decimals; irrationals have non-terminating non-repeating decimals.

**Key facts**

1. **Theorem:** if a prime p divides a², then p divides a (a a positive integer).
2. √2, √3, √5 are irrational (proved by contradiction).
3. Sum or difference of a rational and an irrational is irrational; so is the product or quotient of a non-zero rational and an irrational.
4. A rational p/q (lowest terms) has a terminating decimal expansion iff the prime factorisation of q is of the form 2^n 5^m.

**Rules — proof pattern (for √p, p prime)**

1. Assume √p = a/b, with a, b coprime (no common factor other than 1), b ≠ 0.
2. Square: pb² = a², so p divides a², hence p divides a. Write a = pc.
3. Then pb² = p²c², so b² = pc², hence p divides b.
4. So p divides both a and b, contradicting coprimality. Hence √p is irrational.

**Worked example.** Prove that 3 + 2√5 is irrational.
Suppose 3 + 2√5 = a/b (rational). Then √5 = (a − 3b)/(2b), a rational number. This contradicts the fact that √5 is irrational. Hence 3 + 2√5 is irrational.

**Common errors**

- Forgetting to state that a and b are *coprime* at the start.
- Concluding from "p divides a²" without citing the theorem.
- Claiming √4 or √9 are irrational: only roots of non-perfect squares are.

> **🧠 Mnemonic — steps of a proof by contradiction**
> **"A-S-D-C"**
> A — Assume √p = a/b in lowest terms
> S — Square it: pb² = a²
> D — Deduce p divides a, then p divides b
> C — Contradiction with "coprime"; so irrational
> *Why it sticks:* the four letters follow the proof's order.

---

## Unit II — Algebra (20 marks)

### 2.1 Polynomials — zeroes and coefficient relations

**Definition.** A **polynomial** in x is an expression a_n x^n + … + a₁x + a₀ with non-negative integer powers. A **zero** of p(x) is a value k with p(k) = 0; geometrically it is where the graph of y = p(x) meets the x-axis.

**Key facts**

1. A polynomial of degree n has at most n zeroes.
2. Linear polynomial: 1 zero (straight line). Quadratic: parabola, up to 2 zeroes. Cubic: up to 3 zeroes.
3. Graph of a quadratic opens upward if a > 0, downward if a < 0.

**Rules — relation between zeroes and coefficients**

- Quadratic ax² + bx + c with zeroes α, β: α + β = −b/a; αβ = c/a.
- Quadratic with given sum S and product P: x² − Sx + P.
- Cubic ax³ + bx² + cx + d with zeroes α, β, γ: α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a.
- Division algorithm: p(x) = g(x) · q(x) + r(x), with deg r < deg g (or r = 0).

**Worked example.** Find the zeroes of x² − 3x − 10 and verify the relations.
x² − 5x + 2x − 10 = (x − 5)(x + 2), so zeroes are 5 and −2.
Sum = 3 = −(−3)/1 ✓. Product = −10 = −10/1 ✓.

**Common errors**

- Writing the sum of zeroes as b/a (the sign is negative).
- Forgetting that the cubic product is −d/a.
- Forming the quadratic as x² + Sx + P instead of x² − Sx + P.

> **🧠 Mnemonic — sum and product of zeroes**
> **"Sum is minus b over a; Product is c over a"**
> α + β — −b/a (b is the middle coefficient)
> αβ — c/a (c is the constant term)
> *Why it sticks:* "Sum has a minus, product has none."

### 2.2 Pair of linear equations in two variables — graphical solution

**Definition.** A **pair of linear equations** a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 is a **system**; a solution is an ordered pair (x, y) satisfying both. Graphically each equation is a straight line.

**Key facts / Rules — consistency**

| Condition | Lines | Solutions | Name |
|---|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersect | exactly one | consistent |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none | inconsistent |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many | consistent (dependent) |

**Worked example.** Solve graphically x + y = 5, x − y = 1.
Line 1 passes (0, 5), (5, 0); line 2 passes (0, −1), (1, 0), (3, 2). They meet at (3, 2). Check: 3 + 2 = 5 ✓; 3 − 2 = 1 ✓.

**Common errors**

- Plotting too few points or mis-scaling, which gives an inexact intersection.
- Mixing up "inconsistent" (no solution) and "dependent" (infinitely many).

> **🧠 Mnemonic — ratio test for number of solutions**
> **"Different = One, Partly-same = None, All-same = Many"**
> a₁/a₂ ≠ b₁/b₂ — Different ratios: ONE solution
> a₁/a₂ = b₁/b₂ ≠ c₁/c₂ — first two same, last differs: NONE
> all three equal — All same: MANY
> *Why it sticks:* the more ratios agree, the more solutions there are.

### 2.3 Pair of linear equations — algebraic solution by substitution

**Definition.** The **substitution method** expresses one variable of one equation in terms of the other, then substitutes into the second equation.

**Rules**

1. From either equation, write x (or y) in terms of the other variable.
2. Substitute into the other equation to get a one-variable linear equation.
3. Solve it, then back-substitute for the second variable.
4. If you reach a false statement (e.g. 0 = 5), no solution; if a true identity (0 = 0), infinitely many.

**Worked example.** Solve 2x + 3y = 11 and x − y = 2.
From the second, x = y + 2. Substitute: 2(y + 2) + 3y = 11, so 5y + 4 = 11, y = 7/5. Then x = 7/5 + 2 = 17/5.
Check: 2(17/5) + 3(7/5) = 34/5 + 21/5 = 11 ✓.

**Common errors**

- Not distributing the bracket: 2(y + 2) written as 2y + 2.
- Substituting back into the same equation used to isolate the variable (gives a trivial identity).

### 2.4 Pair of linear equations — algebraic solution by elimination

**Definition.** In the **elimination method** one equation is multiplied so that the coefficients of one variable become equal in magnitude, then the equations are added or subtracted to eliminate that variable.

**Rules**

1. Multiply equations by suitable non-zero constants to equalise one variable's coefficient.
2. Add if signs are opposite, subtract if signs are the same.
3. Solve the one-variable equation, then substitute back.

**Worked example.** Solve 3x + 2y = 12 and 2x − 2y = 3.
Add (y-coefficients are +2 and −2): 5x = 15, x = 3. Then 9 + 2y = 12, y = 3/2.
Check: 2(3) − 2(1.5) = 6 − 3 = 3 ✓.

**Common errors**

- Subtracting when signs are opposite (or vice versa).
- Multiplying only one side of an equation; the constant term must be multiplied too.
- Word problems: not defining variables before forming equations.

> **🧠 Mnemonic — add or subtract in elimination**
> **"Same Signs Subtract, Opposite Signs Add"**
> SSS — Same Signs Subtract
> OSA — Opposite Signs Add
> *Why it sticks:* you want the variable to cancel, so make opposites meet by adding and equals meet by subtracting.

### 2.5 Quadratic equations — factorisation

**Definition.** A **quadratic equation** is ax² + bx + c = 0 with a ≠ 0. Its roots are the values of x satisfying it; they equal the zeroes of the quadratic polynomial.

**Rules — splitting the middle term**

1. Multiply a × c.
2. Find two numbers with product ac and sum b.
3. Split bx into those two terms, group and factorise.
4. Use the zero-product property: if PQ = 0 then P = 0 or Q = 0.

**Worked example.** Solve 6x² − x − 2 = 0.
ac = −12; numbers with product −12 and sum −1 are −4 and +3.
6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (3x − 2)(2x + 1).
x = 2/3 or x = −1/2.

**Common errors**

- Dividing both sides by x (loses the root x = 0).
- Not first writing the equation in standard form (= 0).
- Sign errors when splitting the middle term.

### 2.6 Quadratic equations — quadratic formula

**Definition.** The **quadratic formula** gives the roots of ax² + bx + c = 0 (derived by completing the square).

**Rules**

- x = [−b ± √(b² − 4ac)] / 2a, valid when b² − 4ac ≥ 0 (for real roots).
- Sum of roots = −b/a; product = c/a.

**Worked example.** Solve 2x² − 7x + 3 = 0.
a = 2, b = −7, c = 3; D = 49 − 24 = 25.
x = (7 ± 5)/4, so x = 3 or x = 1/2.

**Common errors**

- Writing −b as b when b is already negative (−(−7) = +7).
- Dividing only the root by 2a, not −b as well (the whole numerator is over 2a).
- Forgetting a "±" and giving one root only.

> **🧠 Mnemonic — quadratic formula song**
> **"x equals minus b, plus or minus the square root of b-squared minus four a c, all over two a"**
> −b — minus b
> ± — plus or minus
> √(b² − 4ac) — root of b squared minus four-a-c
> 2a — over two a
> *Why it sticks:* sung to a simple tune, the sentence is the formula in reading order.

### 2.7 Quadratic equations — nature of roots

**Definition.** The **discriminant** D = b² − 4ac decides the nature of the roots of ax² + bx + c = 0.

**Rules**

| D | Roots |
|---|---|
| D > 0 | two distinct real roots |
| D = 0 | two equal real roots (−b/2a each) |
| D < 0 | no real roots |

**Worked example.** Find k so that kx² − 6x + 1 = 0 has equal roots.
D = 36 − 4k = 0, so k = 9.

**Common errors**

- Using D < 0 to say "no roots" without "real".
- Forgetting k ≠ 0 where the equation must remain quadratic.

> **🧠 Mnemonic — discriminant outcomes**
> **"Plus Two, Zero Same, Minus None"**
> D positive — Two distinct real roots
> D zero — the roots are the Same
> D negative — None real
> *Why it sticks:* the sign of D is read like a score: plus = more, zero = equal, minus = nothing.

### 2.8 Arithmetic progressions — nth term

**Definition.** An **arithmetic progression (AP)** is a list in which each term is obtained by adding a fixed number d (the **common difference**) to the previous term.

**Rules**

- a_n = a + (n − 1)d, where a = first term, d = common difference, n = position.
- d = a_(n+1) − a_n.
- Three numbers a − d, a, a + d are a convenient form of an AP; for four, a − 3d, a − d, a + d, a + 3d.
- Last term from the end: l − (n − 1)d.

**Worked example.** Which term of 3, 8, 13, … is 78?
a = 3, d = 5; 78 = 3 + (n − 1)5, so (n − 1) = 15, n = 16.

**Common errors**

- Writing a + nd instead of a + (n − 1)d.
- Finding d as a_n − a_(n+1) (negative of the right value).

### 2.9 Arithmetic progressions — sum of n terms

**Definition.** S_n is the sum of the first n terms of an AP.

**Rules**

- S_n = (n/2)[2a + (n − 1)d].
- S_n = (n/2)(a + l) when the last term l is known.
- a_n = S_n − S_(n−1).

**Worked example.** Sum of the first 20 terms of 3, 8, 13, …
S₂₀ = 10[6 + 19 × 5] = 10 × 101 = 1010.

**Common errors**

- Using n instead of n/2 outside the bracket.
- Using S_n = (n/2)(a + l) with l mistaken for the nth term of a different n.

> **🧠 Mnemonic — AP formulas**
> **"Nth term: a plus n-minus-one d; Sum: half n, twice a plus n-minus-one d"**
> a_n — a + (n − 1)d
> S_n — (n/2)[2a + (n − 1)d]
> *Why it sticks:* the sum formula is the nth term formula with "2a" and a half-n in front: average of first and last, times n.

---

## Unit III — Coordinate Geometry (06 marks)

### 3.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ, found by Pythagoras on the right triangle with legs |x₂ − x₁| and |y₂ − y₁|.

**Rules**

- PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
- Distance from origin: √(x² + y²).
- Three points are collinear if the sum of two distances equals the third.
- Triangle type: equal sides → isosceles/equilateral; a² + b² = c² → right-angled. Quadrilateral: square has four equal sides and equal diagonals; rhombus has four equal sides and unequal diagonals; parallelogram has opposite sides equal.

**Worked example.** Distance between (2, 3) and (4, 1).
√[(4 − 2)² + (1 − 3)²] = √(4 + 4) = √8 = 2√2.

**Common errors**

- Subtracting x from y coordinates.
- Forgetting to square negative differences (the square is positive).
- Leaving the square root unsimplified.

### 3.2 Section formula (internal division)

**Definition.** A point P divides the segment joining A(x₁, y₁) and B(x₂, y₂) **internally** in the ratio m₁ : m₂ when P lies between A and B with AP : PB = m₁ : m₂.

**Rules**

- P = ( (m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂) ).
- Midpoint (ratio 1 : 1) = ((x₁ + x₂)/2, (y₁ + y₂)/2).
- Centroid of a triangle (not required beyond use in problems) = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).

**Worked example.** Find the point dividing (4, −3) and (8, 5) internally in the ratio 3 : 1.
x = (3·8 + 1·4)/4 = 28/4 = 7; y = (3·5 + 1·(−3))/4 = 12/4 = 3. P = (7, 3).

**Common errors**

- Cross-multiplying wrongly: m₁ goes with the **second** point (x₂), m₂ with the first.
- Swapping the ratio direction.

> **🧠 Mnemonic — section formula cross-multiplication**
> **"First ratio hugs the Second point"**
> m₁ — multiplies x₂ (the far end)
> m₂ — multiplies x₁
> *Why it sticks:* the point closer to A uses the smaller share m₁ of B, so m₁ is attached to B.

---

## Unit IV — Geometry (15 marks)

### 4.1 Triangles — similarity criteria

**Definition.** Two triangles are **similar** if their corresponding angles are equal and corresponding sides are in the same ratio (proportion). Similar figures have the same shape, not necessarily the same size.

**Key facts — criteria**

1. **AAA** (or AA): two angles equal ⇒ third equal ⇒ similar.
2. **SSS**: corresponding sides in the same ratio.
3. **SAS**: one angle equal and the including sides in the same ratio.
4. All congruent triangles are similar; similar triangles need not be congruent.

**Rules**

- If △ABC ~ △DEF then AB/DE = BC/EF = CA/FD, with matching vertex order.
- Area ratio theorem: ratio of the areas of similar triangles = square of the ratio of corresponding sides.

**Worked example.** Two similar triangles have areas 64 cm² and 100 cm²; the shorter side of the first is 8 cm. Find the corresponding side of the second.
(8/x)² = 64/100 ⇒ 8/x = 8/10 ⇒ x = 10 cm.

**Common errors**

- Matching sides in the wrong order of vertices.
- Using SSA as a similarity criterion (it is not valid).
- Forgetting to square the ratio for areas.

> **🧠 Mnemonic — similarity criteria**
> **"Two Angles, Three Sides, Sandwiched Angle"**
> AA — Two Angles equal
> SSS — Three Sides in ratio
> SAS — Sandwiched Angle between proportional sides
> *Why it sticks:* three short tests; remember that "SSA" (angle not between the sides) is never a test.

### 4.2 Triangles — related theorems

**Definition.** The principal theorems in this chapter are the **Basic Proportionality Theorem (Thales)**, its converse, and the **Pythagoras theorem** with its converse.

**Key facts**

1. **BPT**: a line parallel to one side of a triangle, meeting the other two sides at distinct points, divides them in the same ratio: if DE ∥ BC then AD/DB = AE/EC.
2. **Converse**: if a line divides two sides in the same ratio, it is parallel to the third side.
3. **Pythagoras**: in a right triangle, (hypotenuse)² = (base)² + (perpendicular)².
4. **Converse**: if in a triangle the square of one side equals the sum of squares of the other two, the angle opposite is a right angle.
5. The altitude on the hypotenuse divides the triangle into two triangles similar to it and to each other.

**Worked example.** In △ABC, DE ∥ BC, AD = 3 cm, DB = 5 cm, AC = 12 cm. Find AE.
AD/DB = AE/EC ⇒ 3/5 = AE/(12 − AE) ⇒ 36 − 3AE = 5AE ⇒ AE = 4.5 cm.

**Common errors**

- Using AD/AB = AE/EC (mixing part and whole).
- Applying Pythagoras to a triangle that is not right-angled.
- Forgetting the hypotenuse is opposite the right angle.

> **🧠 Mnemonic — common Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> 3, 4, 5 — smallest triple
> 5, 12, 13 — next
> 8, 15, 17; 7, 24, 25 — further triples
> *Why it sticks:* the pairs of squares add: 9 + 16 = 25, 25 + 144 = 169; memorising four lets you spot right triangles at a glance.

### 4.3 Circles — tangent theorems

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point (the point of contact). A **secant** meets it at two points.

**Key facts**

1. The tangent at any point is **perpendicular** to the radius through the point of contact.
2. From an external point exactly **two** tangents can be drawn, and their lengths (to the points of contact) are **equal**.
3. A circle can have infinitely many tangents; no tangent from an interior point.
4. The centre lies on the bisector of the angle between the two tangents from an external point.

**Rules**

- If PT is a tangent from P and O is the centre, then ∠OTP = 90° and PT² = OP² − OT².
- Two tangents PA and PB: PA = PB; ∠APB + ∠AOB = 180°.

**Worked example.** Tangent PT from P is 12 cm; the radius OT = 5 cm. Find OP.
OP² = 12² + 5² = 169, so OP = 13 cm.

**Common errors**

- Forgetting the 90° at the contact point.
- Treating the radius as the hypotenuse in the right triangle OTP (OP is the hypotenuse).

> **🧠 Mnemonic — tangent properties**
> **"Radius Right, Twin Tangents Tie"**
> Radius Right — radius ⟂ tangent at contact
> Twin Tangents Tie — two tangents from an outside point are equal in length
> *Why it sticks:* the "T" words and the "R" of right keep the two theorems apart.

> ⚠️ Unverified — constructions (division of a line segment, tangent to a circle) were removed under rationalisation per the syllabus file; no board-specific confirmation of the exact deletion list was retrieved.

---

## Unit V — Trigonometry (12 marks)

### 5.1 Ratios of acute angles

**Definition.** In a right triangle, for an acute angle θ, the **trigonometric ratios** are: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent, and their reciprocals cosec θ, sec θ, cot θ.

**Key facts**

1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.
3. Complementary angles: sin(90° − θ) = cos θ; cos(90° − θ) = sin θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.
4. The values of ratios depend only on the angle, not on the size of the triangle.
5. sin and cos of an acute angle are always between 0 and 1.

**Worked example.** If sin A = 3/5, find cos A and tan A.
Hypotenuse = 5, opposite = 3, so adjacent = √(25 − 9) = 4. cos A = 4/5; tan A = 3/4.

**Common errors**

- Mixing up opposite and adjacent relative to the chosen angle.
- Treating sin θ as "sin × θ".
- Taking sin A = 3/5 and giving cos A = 2/5 (not "5 − 3").

> **🧠 Mnemonic — the three basic ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard, universal chant; it is also a nonsense "Hawaiian word".

### 5.2 Trigonometric identities

**Definition.** A **trigonometric identity** is an equation true for all values of the angle for which both sides are defined.

**Rules**

- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ
- Rearrangements: sin²θ = 1 − cos²θ; sec²θ − tan²θ = 1; cosec²θ − cot²θ = 1.

**Worked example.** Prove (1 − cos²θ) cosec θ = sin θ.
LHS = sin²θ × (1/sin θ) = sin θ = RHS ✓.

**Common errors**

- Cross-multiplying in a "prove that" instead of working on one side only.
- Writing sin²θ as sin θ².
- Not converting everything to sin and cos when stuck.

> **🧠 Mnemonic — identities from one**
> **"One is Sin-Cos, One-plus Tan gives Sec, One-plus Cot gives Cosec"**
> sin²θ + cos²θ = 1 — the base identity
> 1 + tan²θ = sec²θ — divide base by cos²θ
> 1 + cot²θ = cosec²θ — divide base by sin²θ
> *Why it sticks:* learn one identity, derive the other two by dividing.

### 5.3 Trigonometric ratios of specific angles — values 0° to 90°

**Definition.** The **standard angles** are 0°, 30°, 45°, 60° and 90°, whose ratios are exact values.

**Key facts**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |
| cosec | not defined | 2 | √2 | 2/√3 | 1 |
| sec | 1 | 2/√3 | √2 | 2 | not defined |
| cot | not defined | √3 | 1 | 1/√3 | 0 |

**Rules**

- sin θ increases from 0 to 1 as θ goes 0° to 90°; cos θ decreases from 1 to 0.
- sin 0° = 0 = cos 90°; sin 90° = 1 = cos 0°.

**Worked example.** Evaluate sin 30° cos 60° + sin 60° cos 30°.
= (1/2)(1/2) + (√3/2)(√3/2) = 1/4 + 3/4 = 1.

**Common errors**

- Swapping sin 30° and sin 60°.
- Writing tan 90° = 0 or ∞ — it is **not defined**.
- Reciprocal errors in the cosec/sec/cot rows.

> **🧠 Mnemonic — sine values for 0°, 30°, 45°, 60°, 90°**
> **"0, 1, 2, 3, 4 under root, divided by 2"**
> sin 0° — √0 / 2 = 0
> sin 30° — √1 / 2 = 1/2
> sin 45° — √2 / 2 = 1/√2
> sin 60° — √3 / 2
> sin 90° — √4 / 2 = 1
> *Why it sticks:* counting 0 to 4 under the root fills the whole sine row; cos is the same list backwards.

### 5.4 Heights and distances — angles of elevation and depression (30°, 45°, 60°)

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object **above** the observer's eye level. The **angle of depression** is the angle between the horizontal and the line of sight to an object **below** the observer's eye level.

**Key facts**

1. The angle of elevation of an object from a point equals the angle of depression of the observer from the object (alternate angles).
2. Draw a right triangle: horizontal = distance; vertical = height.
3. Observer's eye height must be added to the height found, when stated.

**Rules**

- tan θ = height / horizontal distance.
- For two observations from different distances: set up two tan equations and solve for the unknown height and distance together.
- Use √3 = 1.732, √2 = 1.414 as the textbook states.

**Worked example.** From a point 30 m from the foot of a tower the angle of elevation of the top is 60°. Find the height.
tan 60° = h/30 ⇒ h = 30√3 = 30 × 1.732 = 51.96 m ≈ 52 m.

**Common errors**

- Measuring the angle at the object rather than at the observer's eye.
- Using sin when the given data is the horizontal distance (use tan).
- Forgetting the observer's height.

> **🧠 Mnemonic — choosing the ratio in problems**
> **"Height over Base is Tan"**
> Height — the vertical side
> Base — the horizontal distance on the ground
> Tan — the ratio that joins them
> *Why it sticks:* most problems give base and ask height (or the reverse), so tan is nearly always the right call.

---

## Unit VI — Mensuration (10 marks)

### 6.1 Areas related to circles — sectors, segments, combinations

**Definition.** A **sector** is the region between two radii and the arc they enclose. A **segment** is the region between a chord and its arc (the minor segment is the smaller; the major segment is the larger).

**Rules**

- Circumference = 2πr; Area = πr² (use π = 22/7 unless told otherwise).
- Length of arc = (θ/360°) × 2πr.
- Area of sector = (θ/360°) × πr².
- Area of segment = area of sector − area of triangle formed by the radii and chord = (θ/360°)πr² − ½r² sin θ (for the textbook, the triangle area is found directly, e.g. ½r² for θ = 90°).
- Area of an equilateral triangle = (√3/4) a².
- Area of a ring (annulus) = π(R² − r²).
- Distance travelled by a wheel in one revolution = its circumference.

**Worked example.** Find the area of a sector of angle 60° in a circle of radius 6 cm (π = 22/7).
(60/360) × (22/7) × 36 = (1/6) × 792/7 = 132/7 ≈ 18.86 cm².

**Common errors**

- Using θ/180 instead of θ/360.
- Subtracting the wrong triangle area for a segment.
- Using the diameter in place of the radius.

> **🧠 Mnemonic — arc and sector**
> **"Angle over three-sixty times the whole"**
> Arc — (θ/360) × circumference
> Sector — (θ/360) × circle area
> *Why it sticks:* a sector is just a fraction of the whole circle; the fraction is θ over 360.

### 6.2 Surface areas and volumes of combinations of solids

**Definition.** A **combination of solids** is a shape built by joining two or more of: cube/cuboid, cylinder, cone, sphere, hemisphere. Its **total surface area** is the sum of the exposed areas only; its **volume** is the sum of the volumes of the parts.

**Rules**

| Solid | Curved/Lateral SA | Total SA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube (a) | 4a² | 6a² | a³ |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, l) | πrl | πr(r + l) | ⅓πr²h |
| Sphere (r) | — | 4πr² | (4/3)πr³ |
| Hemisphere (r) | 2πr² | 3πr² | (2/3)πr³ |

- Slant height of a cone: l = √(r² + h²).
- When a solid is melted and recast into another, **volume is conserved**.
- Frustum is **not** in this syllabus listing; do not study it for this file's coverage.

**Worked example.** A toy is a cone of radius 3.5 cm surmounted on a hemisphere of the same radius; total height of the toy is 15.5 cm. Find the volume (π = 22/7).
Cone height = 15.5 − 3.5 = 12 cm.
V = ⅓πr²h + ⅔πr³ = ⅓ × 22/7 × 12.25 × 12 + ⅔ × 22/7 × 42.875
= 154 + 89.83 ≈ 243.83 cm³.

**Common errors**

- Adding the area of the joining face (it is hidden in the combination).
- Using the total height as the cone's height.
- Using a cone's volume formula without ⅓.

> **🧠 Mnemonic — one-third and two-thirds**
> **"Cone is a Third of its Cylinder; Hemisphere is Two-Thirds of its Cube-ish Sphere"**
> Cone — ⅓πr²h
> Sphere — (4/3)πr³; hemisphere — (2/3)πr³
> *Why it sticks:* three cones fill a cylinder of the same base and height; the hemisphere is half the sphere.

---

## Unit VII — Statistics & Probability (11 marks)

### 7.1 Mean, median and mode of grouped data

**Definition.** For grouped (class-interval) data: the **mean** is the average value, the **median** is the middle value, and the **mode** is the most frequent value.

**Rules**

- **Mean (direct)**: x̄ = Σfᵢxᵢ / Σfᵢ, where xᵢ = class mark = (upper + lower)/2.
- **Assumed mean**: x̄ = a + Σfᵢdᵢ / Σfᵢ, dᵢ = xᵢ − a.
- **Step deviation**: x̄ = a + h × Σfᵢuᵢ / Σfᵢ, uᵢ = (xᵢ − a)/h.
- **Median** = l + [(n/2 − cf)/f] × h, where l = lower limit of the median class, n = Σf, cf = cumulative frequency before the median class, f = frequency of the median class, h = class width.
- **Mode** = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h, where f₁ = frequency of the modal class, f₀ = frequency before, f₂ = frequency after.
- Empirical relation: 3 Median = Mode + 2 Mean.

**Worked example.** Find the mode: classes 0–10, 10–20, 20–30, 30–40 with frequencies 5, 8, 12, 5.
Modal class = 20–30; l = 20, f₁ = 12, f₀ = 8, f₂ = 5, h = 10.
Mode = 20 + [(12 − 8)/(24 − 8 − 5)] × 10 = 20 + (4/11) × 10 ≈ 23.64.

**Common errors**

- Using the class lower limit instead of the class mark for mean.
- Picking the median class by n/2 on the wrong cumulative column.
- Not making the classes continuous before the median/mode formula.

> **🧠 Mnemonic — which grouped-data formula needs what**
> **"Mean: Class Marks; Median: Cumulative; Mode: Modal class"**
> Mean — use class marks xᵢ
> Median — use cumulative frequency cf
> Mode — use the modal class and its neighbours f₀, f₁, f₂
> *Why it sticks:* the name of each average announces the column you will need.

### 7.2 Classical probability

**Definition.** The **probability** of an event E is P(E) = (number of outcomes favourable to E) / (total number of equally likely outcomes).

**Key facts**

1. 0 ≤ P(E) ≤ 1.
2. P(sure event) = 1; P(impossible event) = 0.
3. P(E) + P(not E) = 1.
4. A die has outcomes 1–6; a coin has 2; a deck has 52 cards (26 red, 26 black; 4 suits of 13; 12 face cards; 4 aces).

**Rules**

- P(E) = n(E)/n(S). Complementary events: P(not E) = 1 − P(E).
- Elementary events of an experiment have probabilities that sum to 1.

**Worked example.** Two dice are thrown; find the probability that the sum is 8.
Total outcomes = 36. Favourable: (2,6), (3,5), (4,4), (5,3), (6,2) = 5. P = 5/36.

**Common errors**

- Counting (3,5) and (5,3) as one outcome for two distinguishable dice.
- Giving a probability greater than 1.
- Using a non-equally-likely sample space (e.g. sum values 2–12 as equally likely).

> **🧠 Mnemonic — the cards**
> **"52 = 4 suits × 13; 12 faces; 4 aces"**
> 26 — red (hearts, diamonds); 26 — black (spades, clubs)
> 12 — face cards (J, Q, K in each of 4 suits)
> 4 — aces
> *Why it sticks:* three numbers answer nearly every card question.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM powers | HCF few & common, LCM all & large | HCF: smallest power of common primes; LCM: greatest power of all primes |
| 2 | Proof of irrationality | A-S-D-C | Assume, Square, Deduce, Contradiction |
| 3 | Sum and product of zeroes | Sum is −b/a, product is c/a | α+β = −b/a; αβ = c/a |
| 4 | Number of solutions of a pair | Different = One, Partly-same = None, All-same = Many | ratio conditions for unique/none/infinite |
| 5 | Elimination | Same Signs Subtract, Opposite Signs Add | sign rule when eliminating |
| 6 | Quadratic formula | "x equals minus b plus or minus root b-squared minus four a c over two a" | x = [−b ± √(b²−4ac)]/2a |
| 7 | Discriminant | Plus Two, Zero Same, Minus None | D>0 two roots; D=0 equal; D<0 none real |
| 8 | AP formulas | a plus (n−1)d; half n [2a + (n−1)d] | a_n and S_n |
| 9 | Section formula | First ratio hugs the Second point | m₁ multiplies x₂, m₂ multiplies x₁ |
| 10 | Similarity criteria | Two Angles, Three Sides, Sandwiched Angle | AA, SSS, SAS |
| 11 | Pythagorean triples | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | common right-triangle triples |
| 12 | Tangent properties | Radius Right, Twin Tangents Tie | radius ⟂ tangent; two tangents equal |
| 13 | Basic ratios | SOH-CAH-TOA | sin=O/H, cos=A/H, tan=O/A |
| 14 | Identities | One is Sin-Cos; 1+Tan→Sec; 1+Cot→Cosec | three Pythagorean identities |
| 15 | Table of sines | 0,1,2,3,4 under root over 2 | sin 0°,30°,45°,60°,90° |
| 16 | Heights and distances | Height over Base is Tan | tan θ = height/distance |
| 17 | Arc and sector | Angle over 360 times the whole | arc, sector fractions |
| 18 | Solids' fractions | Cone a third; hemisphere two-thirds | ⅓πr²h; ⅔πr³ |
| 19 | Grouped data | Mean: marks; Median: cumulative; Mode: modal class | which column each average uses |
| 20 | Cards | 52 = 4 × 13; 12 faces; 4 aces | deck facts |

---

## Sources

- NCERT, *Mathematics — Textbook for Class X* (rationalised edition).
- CBSE Secondary Curriculum 2026-27 (Mathematics 041/241).
- Parent syllabus: `01-School/Class-10/State/CH-Chandigarh/CH_Class-10.md`; reference file `01-School/Class-10/National/CBSE/CBSE_Class-10.md`.
