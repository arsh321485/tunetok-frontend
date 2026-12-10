---
notes_for: school|HR|Class-10
board: BSEH
level: Class 10 (Secondary / Board)
subject: Mathematics (Basic & Standard)
textbook: NCERT Class 10 Mathematics, rationalised 2023 edition (baseline; BSEH Smart Textbook also available from 2026-27)
session: 2026-27
units_covered: 7
mnemonic_count: 17
last_written: 2026-10-08
---

# BSEH Class 10 — Mathematics (Basic & Standard): Complete Study Notes
*Based on the syllabus in `../HR_Class-10.md` §3.1 · Content base: NCERT Class 10 Mathematics (rationalised 2023)*

## How to use these notes
Every unit and sub-topic of §3.1 is a `###` heading in syllabus order. Each has Definition, Key facts, Rules, Worked example and Common errors; a mnemonic appears where there is a list, sequence or classification. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — BSEH publishes one combined Basic & Standard syllabus; how the two papers differ (likely question difficulty only) is not confirmed. These notes cover the full common content. BSEH's own PDF governs where it differs.

---

## Unit I — Number Systems

### 1.1 Fundamental Theorem of Arithmetic

**Definition.** **Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique apart from the order of the prime factors.

**Key facts**
1. 1 is neither prime nor composite.
2. Composite n = p₁^a × p₂^b × … (primes in ascending order).
3. A number ending in 0 has both 2 and 5 as prime factors.
4. To show 4ⁿ never ends in 0: its only prime factor is 2, no 5.

**Rules.** Use a factor tree / repeated division by 2, 3, 5, 7, … until quotient is 1.

**Worked example.** Factorise 3825. 3825 = 5 × 765 = 5 × 5 × 153 = 5² × 9 × 17 = 3² × 5² × 17.

**Common errors**
- Treating 1 as prime; stopping at a non-prime factor (e.g. leaving 15).

### 1.2 HCF and LCM by prime factorisation

**Definition.** **HCF** is the largest number dividing all the given numbers; **LCM** is the smallest number divisible by all of them.

**Key facts**
1. HCF = product of the **smallest** power of each **common** prime.
2. LCM = product of the **greatest** power of **each** prime appearing.
3. For two positive integers a, b: **HCF(a,b) × LCM(a,b) = a × b**.
4. The product relation is valid for two numbers only (not three).

**Worked example.** Find HCF and LCM of 6 and 20. 6 = 2×3; 20 = 2²×5. HCF = 2; LCM = 2²×3×5 = 60. Check: 2×60 = 120 = 6×20.

**Common errors**
- Using the largest power for HCF; applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF vs LCM powers**
> **"HCF = Common-Few; LCM = All-Large"**
> HCF — take only Common primes, with the Fewest (smallest) powers
> LCM — take All primes, with the Largest powers
> *Why it sticks:* HCF shrinks (few, common), LCM grows (all, largest).

### 1.3 Proofs of irrationality of √2, √3, √5

**Definition.** An **irrational number** cannot be written as p/q (q ≠ 0, p, q integers). Proofs use **contradiction**.

**Key facts**
1. Theorem: if a prime p divides a², then p divides a.
2. Sum/difference/product of a rational (non-zero for product) and an irrational is irrational (e.g. 3 + √5, 2√3).
3. √p is irrational for every prime p.

**Rules (proof pattern for √p).** Assume √p = a/b with a, b coprime. Then a² = p b², so p | a; write a = pc, then p b² = p²c² gives b² = p c², so p | b. Now p divides both a and b, contradicting coprimality. Hence √p is irrational.

**Worked example.** Show 5 − √3 is irrational. Suppose 5 − √3 = r (rational). Then √3 = 5 − r is rational, contradicting the irrationality of √3.

**Common errors**
- Forgetting to state "a and b are coprime" at the start; assuming the result in the proof.

> **🧠 Mnemonic — Steps of a proof by contradiction**
> **"ACDC" — Assume, Coprime, Divide, Contradict**
> A — Assume √p = a/b
> C — a, b are Coprime
> D — p Divides a², so p divides a; then p divides b
> C — Contradiction to coprime
> *Why it sticks:* the band name ACDC marks four beats of the proof.

### 1.4 Revisiting rational numbers and their decimal expansions

**Definition.** A rational number has a decimal expansion that is either **terminating** or **non-terminating repeating**.

**Key facts**
1. For x = p/q in lowest terms, x terminates iff q = 2ᵐ5ⁿ (m, n ≥ 0).
2. If q has any other prime factor, expansion is non-terminating repeating.
3. Irrational numbers have non-terminating, non-repeating expansions.

**Worked example.** Does 13/3125 terminate? 3125 = 5⁵, so yes. Does 17/6 terminate? 6 = 2×3, factor 3 present, so no.

**Common errors**
- Testing the denominator before reducing the fraction (e.g. 21/35 = 3/5 terminates).

---

## Unit II — Algebra

### 2.1 Zeroes of a polynomial and their geometrical meaning

**Definition.** A **zero** of polynomial p(x) is a real number k with p(k) = 0. Geometrically, zeroes are the x-coordinates of points where the graph of y = p(x) meets the x-axis.

**Key facts**
1. Linear polynomial: graph is a line; **1** zero.
2. Quadratic: graph is a parabola (opens upward if a > 0, downward if a < 0); **at most 2** zeroes.
3. Cubic: at most **3** zeroes. A polynomial of degree n has at most n zeroes.
4. Parabola cuts x-axis at 2 points, touches at 1 point, or misses it (0 real zeroes).

**Worked example.** Zeroes of x² − 3x − 4: (x − 4)(x + 1) = 0, so x = 4, −1. Graph crosses the x-axis at (4,0) and (−1,0).

**Common errors**
- Giving y-coordinates as zeroes; saying a quadratic always has two real zeroes.

### 2.2 Relationship between zeroes and coefficients of a quadratic polynomial

**Definition.** For ax² + bx + c with zeroes α, β, the sum and product of zeroes are fixed by the coefficients.

**Rules**
- α + β = −b/a
- αβ = c/a
- Polynomial with given zeroes: k[x² − (α+β)x + αβ].

**Worked example.** Find a quadratic with sum 3 and product −10. x² − 3x − 10 (k = 1).

**Common errors**
- Sign error: sum is −b/a, not b/a.

> **🧠 Mnemonic — Sum and product of zeroes**
> **"Sum is Minus b over a; Product is c over a"**
> S — Sum α+β = −b/a
> P — Product αβ = c/a
> *Why it sticks:* coefficients run a, b, c; sum uses b (with a minus), product uses c.

### 2.3 Pair of linear equations — graphical method of solution

**Definition.** A **pair of linear equations** a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 represents two straight lines; the solution is the point of intersection.

**Key facts**
1. Intersecting lines: one solution. Parallel: none. Coincident: infinitely many.
2. Plot at least two (preferably three) points per line from a table of x and y.

**Worked example.** x + y = 5 and x − y = 1. Points: (0,5),(5,0),(1,0),(0,−1),(3,2). Lines meet at (3,2). Solution x = 3, y = 2.

**Common errors**
- Plotting with unequal scales; reading intersection approximately instead of verifying by substitution.

### 2.4 Algebraic methods — substitution and elimination

**Definition.** **Substitution:** express one variable in terms of the other from one equation and substitute into the second. **Elimination:** make coefficients of one variable equal (numerically), then add or subtract.

**Key facts**
1. Substitution suits an equation with a coefficient of 1.
2. Elimination: multiply equations to match a coefficient; add if signs are opposite, subtract if same.
3. Result like 0 = 5 means no solution; 0 = 0 means infinite solutions.

**Worked example.** 2x + 3y = 11; 2x − 4y = −24. Subtract: 7y = 35, y = 5. Then 2x + 15 = 11, x = −2. Check second: −4 − 20 = −24 ✓.

**Common errors**
- Subtracting only some terms; sign slips on the right-hand side.

### 2.5 Consistency and inconsistency

**Definition.** A pair is **consistent** if it has at least one solution (intersecting or coincident lines) and **inconsistent** if it has none (parallel lines).

**Key facts**
1. Consistent and independent: unique solution. Consistent and dependent: infinitely many.
2. Inconsistent: no solution.

### 2.6 Conditions for unique, no or infinitely many solutions

**Rules**

| Ratios | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersecting | exactly one |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many |

**Worked example.** For what k does 3x + 2y = 5, 6x + ky = 10 have infinitely many solutions? 3/6 = 2/k = 5/10 → k = 4.

**Common errors**
- Comparing a₁/b₁ instead of a₁/a₂; forgetting the c-ratio for the parallel case.

> **🧠 Mnemonic — Consistency conditions**
> **"ONE, NO, INF" — "different, same-same-different, all same"**
> ONE solution — a₁/a₂ ≠ b₁/b₂ (ratios different)
> NO solution — a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (first two same, third different)
> INFINITE — all three ratios equal
> *Why it sticks:* count how many ratios agree: none → one, two → none, three → infinite.

### 2.7 Word problems on pairs of linear equations

**Definition.** Translate a situation into two equations in two unknowns, solve, and interpret.

**Key facts**
1. Steps: define variables, form two equations, solve, verify, state the answer.
2. Typical types: numbers/digits, ages, speed–distance–time (upstream/downstream), cost, fractions, geometry.

**Worked example.** Sum of two numbers is 27 and difference 5. x + y = 27, x − y = 5 → x = 16, y = 11.

**Common errors**
- Not defining variables; mixing units; forgetting to check against the question.

### 2.8 Quadratic equations — standard form

**Definition.** A **quadratic equation** in x is ax² + bx + c = 0, a ≠ 0, a, b, c real.

**Key facts**
1. It has at most two real roots.
2. A root α satisfies aα² + bα + c = 0.
3. Check by expanding: (x − 2)(x + 3) = x² + x − 6 is quadratic; x(x + 1) + x³ type is not.

**Worked example.** Is (x + 1)² = 2(x − 3) quadratic? x² + 2x + 1 = 2x − 6 → x² + 7 = 0, yes (a = 1).

**Common errors**
- Declaring an equation non-quadratic because the x term vanishes after simplifying.

### 2.9 Solution of a quadratic equation by factorisation

**Rules.** Split the middle term into two numbers with product ac and sum b; factorise; set each factor to zero.

**Worked example.** 6x² − x − 2 = 0. ac = −12, split −x = −4x + 3x: 6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (3x − 2)(2x + 1). Roots x = 2/3, −1/2.

**Common errors**
- Not first moving all terms to one side with RHS = 0.

### 2.10 Solution by the quadratic formula

**Rules**
- x = [−b ± √(b² − 4ac)] / 2a, valid when b² − 4ac ≥ 0.

**Worked example.** x² − 7x + 3 = 0: D = 49 − 12 = 37; x = (7 ± √37)/2.

**Common errors**
- Writing −b/2a ± √D (the 2a must divide the whole numerator); wrong sign of b.

> **🧠 Mnemonic — Quadratic formula (song)**
> **"x equals negative b, plus or minus the square root of b squared minus four a c, all over two a"**
> x = −b ± √(b² − 4ac) / 2a
> *Why it sticks:* sung to "Pop Goes the Weasel", it fixes the order of terms.

### 2.11 Nature of roots and the discriminant

**Definition.** The **discriminant** is D = b² − 4ac.

**Rules**
- D > 0: two distinct real roots.
- D = 0: two equal real roots (x = −b/2a).
- D < 0: no real roots.

**Worked example.** Find k for equal roots of kx² − 6x + 1 = 0: D = 36 − 4k = 0, k = 9.

**Common errors**
- Writing D = b² + 4ac; forgetting that "equal roots" means D = 0.

> **🧠 Mnemonic — Sign of discriminant**
> **"Positive Two, Zero One, Negative None"**
> D > 0 — two real roots
> D = 0 — one (repeated) root
> D < 0 — no real root
> *Why it sticks:* the count of roots tracks the sign: P-T, Z-O, N-N.

### 2.12 Word problems on quadratic equations

**Key facts**
1. Form a quadratic from the situation; reject roots that are negative or non-integer when length, age, count or speed is required.
2. Typical types: consecutive numbers, areas, speed–time, work/tap problems, right triangles.

**Worked example.** The product of two consecutive positive integers is 306. x(x + 1) = 306 → x² + x − 306 = 0 → (x + 18)(x − 17) = 0; x = 17 (reject −18). Numbers 17, 18.

**Common errors**
- Retaining the negative root for a physical quantity.

### 2.13 Arithmetic progression — first term and common difference

**Definition.** An **AP** is a list a, a + d, a + 2d, … where each term is obtained by adding a fixed number **d** (common difference) to the previous one; **a** is the first term.

**Key facts**
1. d = a₍ₖ₊₁₎ − aₖ (same for every consecutive pair).
2. d > 0 increasing, d = 0 constant, d < 0 decreasing.

**Worked example.** 7, 4, 1, −2: d = 4 − 7 = −3.

**Common errors**
- Computing d as aₖ − aₖ₊₁ (wrong sign).

### 2.14 nth term of an AP

**Rules**
- aₙ = a + (n − 1)d.
- Last term l = a + (n − 1)d; number of terms n = (l − a)/d + 1.

**Worked example.** Which term of 3, 8, 13, … is 78? 78 = 3 + (n − 1)5 → n = 16.

**Common errors**
- Using nd instead of (n − 1)d.

### 2.15 Sum of the first n terms of an AP

**Rules**
- Sₙ = (n/2)[2a + (n − 1)d]
- Sₙ = (n/2)(a + l) when the last term l is known.
- aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of first 22 terms of 8, 3, −2, …: a = 8, d = −5; S = 11[16 + 21(−5)] = 11(−89) = −979.

**Common errors**
- Using n/2 × (a + d); forgetting a negative d.

> **🧠 Mnemonic — AP formulas**
> **"A-N-D: aₙ = a + (n−1)d; Sum = half n, then a plus last"**
> a — first term
> n — number of terms
> d — common difference
> Sₙ = n/2 (a + l) — "average of first and last, times n"
> *Why it sticks:* the sum is the average of ends times the count.

### 2.16 Applications of AP

**Key facts**
1. Recognise AP in savings plans, stacked logs, seat rows, instalments, salary increments.
2. Identify a, d, n, then pick aₙ or Sₙ.

**Worked example.** A ladder has 20 rungs; the lowest is 45 cm, the top 25 cm, spacing equal. Total rung length = (20/2)(45 + 25) = 700 cm.

**Common errors**
- Counting n as the number of gaps rather than terms.

---

## Unit III — Coordinate Geometry

### 3.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length PQ.

**Rules**
- PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]; distance of P(x,y) from origin = √(x² + y²).

**Worked example.** Distance of (2,3) from (4,1): √(4 + 4) = 2√2.

**Common errors**
- Forgetting the square root; mixing x and y differences.

**Key facts.** Collinearity: AB + BC = AC. Isosceles: two equal sides. Parallelogram: both pairs of opposite sides equal and diagonals bisect each other.

### 3.2 Section formula (internal division)

**Definition.** Point P divides AB internally in ratio m₁ : m₂ if AP : PB = m₁ : m₂.

**Rules**
- P = ( (m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂) ).

**Worked example.** Divide (4,−3) and (8,5) in 3 : 1. x = (3×8 + 1×4)/4 = 7; y = (3×5 + 1×(−3))/4 = 3. P(7,3).

**Common errors**
- Pairing m₁ with x₁ instead of x₂ (cross multiplication is the pattern).

> **🧠 Mnemonic — Section formula crossing**
> **"Mix Opposite" — each ratio number multiplies the OTHER end's coordinate**
> m₁ — multiplies x₂ (second point)
> m₂ — multiplies x₁ (first point)
> Denominator — m₁ + m₂
> *Why it sticks:* the nearer the point is to B, the more weight on B's coordinate.

### 3.3 Midpoint

**Rules**
- Midpoint of A(x₁,y₁), B(x₂,y₂) = ((x₁ + x₂)/2, (y₁ + y₂)/2) (section formula with 1 : 1).

**Worked example.** Midpoint of (−2,6) and (4,2) = (1, 4). If midpoint is (2,−3) and one end (1,5), other end = (3, −11).

**Common errors**
- Subtracting instead of adding coordinates.

---

## Unit IV — Geometry

### 4.1 Similar figures

**Definition.** Two figures are **similar** if they have the same shape but not necessarily the same size. Two polygons are similar if corresponding angles are equal and corresponding sides are proportional.

**Key facts**
1. All circles are similar; all squares are similar; all equilateral triangles are similar.
2. Congruent figures are similar, but similar figures need not be congruent.

**Common errors**
- Assuming equal angles suffice for polygons other than triangles (a square and a rectangle have equal angles but are not similar).

### 4.2 Basic Proportionality Theorem (Thales) and its converse

**Definition.** **BPT:** if a line is drawn parallel to one side of a triangle, intersecting the other two sides in distinct points, it divides those sides in the same ratio.

**Rules**
- In △ABC, DE ∥ BC with D on AB, E on AC ⟹ AD/DB = AE/EC.
- **Converse:** if AD/DB = AE/EC then DE ∥ BC.

**Worked example.** AD = 1.5, DB = 3, AE = 1; if DE ∥ BC, then EC = AE × DB/AD = 1 × 3/1.5 = 2.

**Common errors**
- Using AD/AB = AE/EC (mixing part with whole); applying BPT without the parallel condition.

### 4.3 Criteria for similarity — AAA, SSS, SAS

**Definition.** Two triangles are similar if either condition holds.

**Rules**
1. **AAA (equiangular):** corresponding angles equal (so AA suffices).
2. **SSS:** corresponding sides in the same ratio.
3. **SAS:** one angle equal and the sides including it proportional.

**Worked example.** △ABC and △PQR with AB/PQ = BC/QR = 2 and ∠B = ∠Q: SAS similarity.

**Common errors**
- Matching non-corresponding vertices; applying SSA (not a valid criterion).

> **🧠 Mnemonic — Similarity tests**
> **"Triple A, Same Sides, Sandwich Angle"**
> AAA — all angles equal (AA enough)
> SSS — three side ratios equal
> SAS — angle sandwiched between proportional sides
> *Why it sticks:* the "sandwich" image reminds you the angle must be between the two sides.

### 4.4 Areas of similar triangles (outline)

**Rules**
- If △ABC ~ △PQR, then area(ABC)/area(PQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)².
- Ratio of areas = square of the ratio of corresponding sides.

**Worked example.** Sides in ratio 3 : 5 → areas in ratio 9 : 25. If the smaller area is 36 cm², larger = 100 cm².

**Common errors**
- Equating area ratio to side ratio (forgetting the square); comparing non-corresponding sides.

### 4.5 Tangent to a circle — definition and tangent–radius theorem

**Definition.** A **tangent** is a line that touches a circle at exactly one point (the point of contact).

**Key facts**
1. A secant cuts the circle at two points.
2. **Theorem:** the tangent at any point of a circle is perpendicular to the radius through the point of contact.

**Worked example.** OP = 5, radius 3, PT tangent: OT ⊥ PT so PT = √(25 − 9) = 4.

**Common errors**
- Treating a line from the centre to the tangent as not perpendicular.

### 4.6 Number of tangents from a point

**Key facts**
1. Point inside the circle: **no** tangent.
2. Point on the circle: **exactly one** tangent.
3. Point outside: **exactly two** tangents.
4. Parallel tangents: at most two for a given direction (ends of a diameter).

> **🧠 Mnemonic — Tangents from a point**
> **"In-0, On-1, Out-2"**
> In — inside point: 0 tangents
> On — point on circle: 1 tangent
> Out — outside point: 2 tangents
> *Why it sticks:* rhymes with the numbers 0, 1, 2 in order of distance.

### 4.7 Lengths of tangents from an external point

**Rules**
- **Theorem:** tangents drawn from an external point are **equal in length**, subtend equal angles at the centre, and the line joining the point to the centre bisects the angle between them.
- PT = √(OP² − r²).

**Worked example.** Tangents PA, PB from P to a circle with ∠APB = 80°. ∠PAB = ∠PBA = (180° − 80°)/2 = 50° (since PA = PB).

**Common errors**
- Missing that PA = PB gives an isosceles triangle.

---

## Unit V — Trigonometry

### 5.1 Trigonometric ratios of an acute angle

**Definition.** In right △ABC, right-angled at B, for angle A: sin A = opposite/hypotenuse = BC/AC; cos A = adjacent/hypotenuse = AB/AC; tan A = opposite/adjacent = BC/AB.

**Rules**
- cosec A = 1/sin A, sec A = 1/cos A, cot A = 1/tan A; tan A = sin A / cos A.

**Worked example.** If tan A = 3/4, hypotenuse = 5, so sin A = 3/5, cos A = 4/5.

**Common errors**
- Swapping opposite and adjacent when the reference angle changes.

> **🧠 Mnemonic — Ratio definitions**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard three-syllable chant.

### 5.2 Ratios of 0°, 30°, 45°, 60°, 90°

**Key facts**

| ∠A | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** 2 tan²45° + cos²30° − sin²60° = 2 + 3/4 − 3/4 = 2.

**Common errors**
- Writing tan 90° = ∞ as a number; swapping sin and cos values.

> **🧠 Mnemonic — sin values table**
> **"√0, √1, √2, √3, √4 over 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos values — read the same list backwards
> *Why it sticks:* a single counting pattern 0–4 produces the whole sin row.

### 5.3 Trigonometric identities

**Rules**
- sin²A + cos²A = 1
- 1 + tan²A = sec²A
- 1 + cot²A = cosec²A

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1. LHS = sec²A × (1 − sin²A) = sec²A cos²A = 1.

**Common errors**
- Cancelling terms across a sum; proving by working on both sides together.

> **🧠 Mnemonic — Pythagorean identities**
> **"Sin-Cos-1, 1-Tan-Sec, 1-Cot-Cosec"**
> sin² + cos² = 1
> 1 + tan² = sec²
> 1 + cot² = cosec²
> *Why it sticks:* divide the first by cos² and by sin² to get the other two.

### 5.4 Relationships between ratios

**Key facts**
1. All six ratios can be written in terms of any one of them (draw the right triangle).
2. sin A = 1/cosec A, cos A = 1/sec A, tan A = 1/cot A; tan A = sin A/cos A, cot A = cos A/sin A.
3. sin A and cos A are ≤ 1; sec A and cosec A are ≥ 1. sin and tan increase from 0° to 90° while cos decreases.
4. Complementary-angle relations (sin(90° − A) = cos A etc.) are only partly retained in the rationalised edition.

> ⚠️ Unverified — the extent to which BSEH retains complementary-angle ratios is unconfirmed (the syllabus says "in part").

**Worked example.** If sec A = 13/12, then cos A = 12/13, sin A = 5/13, tan A = 5/12.

**Common errors**
- Forgetting that sin A cannot exceed 1.

### 5.5 Angle of elevation and depression

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the observer's eye level. The **angle of depression** is the angle between the horizontal and the line of sight to an object below.

**Key facts**
1. Angle of depression from a point = angle of elevation from the lower point (alternate angles).
2. Angles are measured from the **horizontal**, never from the vertical.

**Common errors**
- Measuring from the vertical.

### 5.6 Heights and distances problems

**Rules.** Draw a figure, mark the right triangles (not more than two), choose the ratio linking the known and unknown side (tan for height/distance).

**Worked example.** From a point 30 m from a tower's base, the angle of elevation of the top is 60°. Height = 30 tan 60° = 30√3 ≈ 51.96 m.

**Common errors**
- Forgetting to add the observer's height; using the wrong ratio.

---

## Unit VI — Mensuration

### 6.1 Area of a sector and segment

**Definition.** A **sector** is the region between two radii and an arc; a **segment** is the region between a chord and its arc.

**Rules**
- Arc length l = (θ/360°) × 2πr; sector area = (θ/360°) × πr².
- Segment area = sector area − triangle area (minor segment) = (θ/360)πr² − ½ r² sin θ; for θ = 60°, triangle area = (√3/4)r²; for θ = 90°, = ½r².

**Worked example.** Sector with r = 21 cm, θ = 60°: area = (60/360) × (22/7) × 441 = 231 cm².

**Common errors**
- Using 2πr for area; subtracting the wrong triangle for major segments.

### 6.2 Areas of combinations of plane figures

**Key facts**
1. Break the figure into rectangles, triangles, circles, semicircles, sectors; add or subtract.
2. Perimeter of the shaded region may include arc lengths.

**Worked example.** Square of side 14 cm with a circle inscribed: shaded area = 196 − (22/7)(49) = 196 − 154 = 42 cm².

**Common errors**
- Counting overlapping areas twice; using diameter for radius.

### 6.3 Surface area and volume of combinations of solids

**Rules**

| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cuboid | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | — | 4πr² | (4/3)πr³ |
| Hemisphere | 2πr² | 3πr² | (2/3)πr³ |

with l = √(r² + h²) for a cone.

**Worked example.** Toy: cone (r = 3.5, h = 15.5) on a hemisphere. Cone slant l = √(12.25 + 240.25) ≈ 15.9; surface = 2πr² + πrl = π(3.5)(7 + 15.9) ≈ 251.8 cm² (approx.).

**Common errors**
- Including surfaces that are joined; using height instead of slant height.

> **🧠 Mnemonic — Solids formulae**
> **"Cone is a third, Hemisphere is two-thirds, Sphere is four-thirds"**
> Cone volume — ⅓πr²h
> Hemisphere volume — ⅔πr³
> Sphere volume — 4⁄3 πr³
> *Why it sticks:* 1, 2, 4 thirds (cone, hemisphere, sphere); Pi-r-cubed for the round ones.

### 6.4 Conversion of one solid into another

**Rules.** Volume is conserved when a solid is melted and recast: V_old = N × V_new.

**Worked example.** A metallic sphere of radius 4.2 cm is melted into a cylinder of radius 6 cm. h = (4/3)(4.2)³/36 = 2.74 cm (approx. (4/3)(74.088)/36 ≈ 2.744).

**Common errors**
- Equating surface areas; ignoring wastage when stated.

---

## Unit VII — Statistics & Probability

### 7.1 Mean of grouped data — direct method

**Rules**
- Mean x̄ = Σfᵢxᵢ / Σfᵢ, where xᵢ is the class mark = (upper + lower)/2.

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 2, 5, 3: x = 5, 15, 25; Σfx = 10 + 75 + 75 = 160; Σf = 10; mean = 16.

**Common errors**
- Using class limits instead of class marks.

### 7.2 Mean — assumed-mean method

**Rules**
- Let a = assumed mean, dᵢ = xᵢ − a. x̄ = a + Σfᵢdᵢ / Σfᵢ.

**Worked example.** For the data above take a = 15: d = −10, 0, 10; Σfd = −20 + 0 + 30 = 10; mean = 15 + 10/10 = 16.

**Common errors**
- Forgetting to add a back.

### 7.3 Mean — step-deviation method

**Rules**
- uᵢ = (xᵢ − a)/h with h class width. x̄ = a + h × Σfᵢuᵢ / Σfᵢ.

**Worked example.** Same data, h = 10: u = −1, 0, 1; Σfu = 1; mean = 15 + 10 × 1/10 = 16.

**Common errors**
- Forgetting to multiply by h; using unequal class widths.

> **🧠 Mnemonic — Three methods of mean**
> **"DAS — Direct, Assumed, Step"**
> D — x̄ = Σfx/Σf
> A — x̄ = a + Σfd/Σf
> S — x̄ = a + h·Σfu/Σf
> *Why it sticks:* each method adds one simplification to the last.

### 7.4 Median of grouped data

**Rules**
- Median = l + [(n/2 − cf)/f] × h, where l = lower limit of the median class, n = Σf, cf = cumulative frequency of the class before, f = frequency of the median class, h = class width. Median class: first class with cumulative frequency ≥ n/2.

**Worked example.** n = 50; median class 20–30 with l = 20, cf = 18, f = 14, h = 10: median = 20 + (25 − 18)/14 × 10 = 25.

**Common errors**
- Using n/2 on the class with wrong cf; using inclusive class limits without making classes continuous.

### 7.5 Mode of grouped data

**Rules**
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h, where l is the lower limit of the modal class (highest frequency), f₁ its frequency, f₀ the frequency of the preceding class, f₂ of the following class.
- Empirical relation: 3 Median = Mode + 2 Mean.

**Worked example.** Modal class 30–40: f₁ = 12, f₀ = 7, f₂ = 5, h = 10: mode = 30 + (12 − 7)/(24 − 7 − 5) × 10 = 30 + 50/12 ≈ 34.17.

**Common errors**
- Swapping f₀ and f₂; wrong denominator.

> **🧠 Mnemonic — Mode formula**
> **"Mode: l + (f₁−f₀)/(2f₁−f₀−f₂) × h"**
> f₁ — modal class frequency
> f₀ — class before
> f₂ — class after
> *Why it sticks:* numerator is "me minus before"; denominator is "twice me minus both neighbours".

### 7.6 Cumulative frequency

**Definition.** The **cumulative frequency** of a class is the sum of the frequencies of that class and all classes before it ("less than" type).

**Key facts**
1. Last cumulative frequency = n.
2. Used to locate the median class.
3. Ogives (graph of cumulative frequency) were removed in the rationalised edition.

**Common errors**
- Making cumulative frequencies non-monotonic through addition slips.

### 7.7 Classical definition of probability

**Definition.** **Probability** of an event E: P(E) = (number of outcomes favourable to E) / (total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(sure event) = 1; P(impossible) = 0.
2. P(E) + P(not E) = 1.
3. Sum of probabilities of all elementary events is 1.

**Worked example.** One die: P(prime) = 3/6 = 1/2 (2, 3, 5).

**Common errors**
- Writing probability as a ratio favourable : unfavourable; probability > 1.

### 7.8 Simple problems on single events

**Key facts**
1. Standard sample spaces: coin {H,T}; die 1–6; deck of 52 cards (4 suits × 13; 26 red; 12 face cards; 4 aces); month/day/letter selections.
2. Choose by drawing from a bag: favourable/total.

**Worked example.** Card from a well-shuffled deck: P(king of hearts) = 1/52; P(red face card) = 6/52 = 3/26.

**Common errors**
- Miscounting the deck; assuming outcomes are equally likely when they are not.

> **🧠 Mnemonic — Deck of cards**
> **"52 = 4 × 13; 12 faces; 26 red"**
> 4 suits — clubs, spades (black), hearts, diamonds (red)
> 13 per suit — A, 2–10, J, Q, K
> 12 face cards — J, Q, K in each suit
> *Why it sticks:* 4 × 13 = 52 and 3 faces × 4 suits = 12.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM powers | "HCF = Common-Few; LCM = All-Large" | HCF — take only Common primes, with the Fewest (smallest) powers; LCM — take All primes, with the Largest powers |
| 2 | Steps of a proof by contradiction | "ACDC" — Assume, Coprime, Divide, Contradict | A — Assume √p = a/b; C — a, b are Coprime; D — p Divides a², so p divides a; then p divides b; C — Contradiction to coprime |
| 3 | Sum and product of zeroes | "Sum is Minus b over a; Product is c over a" | S — Sum α+β = −b/a; P — Product αβ = c/a |
| 4 | Consistency conditions | "ONE, NO, INF" — "different, same-same-different, all same" | ONE solution — a₁/a₂ ≠ b₁/b₂ (ratios different); NO solution — a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (first two same, third different); INFINITE — all three ratios equal |
| 5 | Quadratic formula (song) | "x equals negative b, plus or minus the square root of b squared minus four a c, all over two a" | x = −b ± √(b² − 4ac) / 2a |
| 6 | Sign of discriminant | "Positive Two, Zero One, Negative None" | D > 0 — two real roots; D = 0 — one (repeated) root; D < 0 — no real root |
| 7 | AP formulas | "A-N-D: aₙ = a + (n−1)d; Sum = half n, then a plus last" | a — first term; n — number of terms; d — common difference; Sₙ = n/2 (a + l) — "average of first and last, times n" |
| 8 | Section formula crossing | "Mix Opposite" — each ratio number multiplies the OTHER end's coordinate | m₁ — multiplies x₂ (second point); m₂ — multiplies x₁ (first point); Denominator — m₁ + m₂ |
| 9 | Similarity tests | "Triple A, Same Sides, Sandwich Angle" | AAA — all angles equal (AA enough); SSS — three side ratios equal; SAS — angle sandwiched between proportional sides |
| 10 | Tangents from a point | "In-0, On-1, Out-2" | In — inside point: 0 tangents; On — point on circle: 1 tangent; Out — outside point: 2 tangents |
| 11 | Ratio definitions | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 12 | sin values table | "√0, √1, √2, √3, √4 over 2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1; cos values — read the same list backwards |
| 13 | Pythagorean identities | "Sin-Cos-1, 1-Tan-Sec, 1-Cot-Cosec" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |
| 14 | Solids formulae | "Cone is a third, Hemisphere is two-thirds, Sphere is four-thirds" | Cone volume — ⅓πr²h; Hemisphere volume — ⅔πr³; Sphere volume — 4⁄3 πr³ |
| 15 | Three methods of mean | "DAS — Direct, Assumed, Step" | D — x̄ = Σfx/Σf; A — x̄ = a + Σfd/Σf; S — x̄ = a + h·Σfu/Σf |
| 16 | Mode formula | "Mode: l + (f₁−f₀)/(2f₁−f₀−f₂) × h" | f₁ — modal class frequency; f₀ — class before; f₂ — class after |
| 17 | Deck of cards | "52 = 4 × 13; 12 faces; 26 red" | 4 suits — clubs, spades (black), hearts, diamonds (red); 13 per suit — A, 2–10, J, Q, K; 12 face cards — J, Q, K in each suit |

---

## Sources

- BSEH Class 10th Syllabus with Question Paper Design 2026-2027 (Mathematics Basic & Standard) — https://bseh.org.in/syllabusqpd10th2026
- NCERT Class 10 Mathematics (rationalised 2023): https://ncert.nic.in/textbook.php
- Parent syllabus file: `../HR_Class-10.md` §3.1

