---
notes_for: school|MP|Class-10
board: MPBSE
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: MP Text Book Corporation edition of NCERT Class 10 Mathematics (Ganit), 14 chapters
session: 2026-27
mnemonic_count: 24
last_written: 2026-10-08
---

# MPBSE Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../MP_Class-10.md` · Textbook: MP Text Book Corporation edition of NCERT Class 10 Mathematics (Ganit), 14 chapters*

## How to use these notes
Every chapter and sub-topic in the parent syllabus (section 4) appears as its own heading, in syllabus order. Each gives definition, key facts, rules, a worked example, common errors and a memory trigger. Mnemonic blocks are collected in the Master List at the end.

---

## Unit 1 — Real Numbers (Vastavik Sankhyayein) [6 marks]

### 1.1 Euclid's division lemma

**Definition.** **Euclid's division lemma:** for any two positive integers a and b there exist unique whole numbers q and r such that a = bq + r, with 0 ≤ r < b.

**Key facts**
1. a = dividend, b = divisor, q = quotient, r = remainder.
2. If r = 0 then b divides a, and b is the HCF of a and b.
3. Euclid's algorithm: apply the lemma repeatedly; the last non-zero remainder's divisor is the HCF.

**Rules**
- HCF(a, b) = HCF(b, r) where a = bq + r.
- Any positive integer is of form 2q or 2q+1; any odd integer is 4q+1 or 4q+3; squares are of form 3m or 3m+1.

**Worked example.** Find HCF(135, 225).
225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. So HCF = **45**.

**Common errors.** Dividing the smaller by the larger first; stopping at the last remainder instead of the last divisor; allowing r ≥ b.

> **🧠 Mnemonic — Division lemma**
> **a = bq + r**
> a — a dividend (the big number)
> b — b divisor (what you divide by)
> q — q quotient
> r — r remainder (always smaller than b)
> *Why it sticks:* "Big Quietly Remains" — r stays below b.

### 1.2 Fundamental Theorem of Arithmetic

**Definition.** **Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique apart from the order of the primes.

**Key facts**
1. 1 is neither prime nor composite.
2. The only even prime is 2.
3. Numbers ending in 0 have both 2 and 5 as prime factors, so 4ⁿ can never end in 0 (its only prime factor is 2).

**Worked example.** 32760 = 2³ × 3² × 5 × 7 × 13.

**Common errors.** Treating 1 as prime; stopping with a composite factor remaining; claiming 7×11×13+13 is prime (it is composite: 13(77+1)).

### 1.3 HCF and LCM by prime factorisation

**Definition.** **HCF** = product of the *smallest* power of each common prime factor. **LCM** = product of the *greatest* power of each prime factor appearing in either number.

**Rules**
- HCF(a, b) × LCM(a, b) = a × b (for two numbers only; not valid for three).
- HCF divides LCM.

**Worked example.** 96 = 2⁵×3; 404 = 2²×101. HCF = 2² = 4; LCM = 2⁵×3×101 = 9696. Check: 4 × 9696 = 38784 = 96 × 404 ✓.

**Common errors.** Using the largest power for HCF; applying HCF×LCM = product to three numbers.

> **🧠 Mnemonic — HCF vs LCM powers**
> **"HCF takes the Least, LCM takes the Most"**
> HCF — common primes only, smallest (least) power
> LCM — every prime that appears, greatest (most) power
> *Why it sticks:* the names cross over: Highest factor takes the Lowest power.

### 1.4 Irrationality of √2, √3, √5

**Definition.** An **irrational number** cannot be written as p/q (q ≠ 0, p, q integers). Its decimal expansion is non-terminating and non-recurring.

**Key facts**
1. Theorem: if a prime p divides a², then p divides a.
2. Proof by contradiction for √p: assume √p = a/b in lowest terms (coprime); then a² = p b², so p | a; write a = pc; then b² = p c², so p | b — contradicting coprimality.
3. Sum/difference/product of a non-zero rational and an irrational is irrational (e.g. 3 + 2√5, 5√2).

**Worked example.** Prove √3 irrational: suppose √3 = a/b, a, b coprime. Then 3b² = a², so 3 | a, a = 3c. Then 3b² = 9c², b² = 3c², so 3 | b. Both divisible by 3, contradicting coprimality. Hence √3 is irrational.

**Common errors.** Forgetting "lowest terms/coprime" in the assumption; saying √4 or √9 is irrational; claiming the sum of two irrationals is always irrational (√2 + (−√2) = 0).

> **🧠 Mnemonic — Proof by contradiction steps**
> **A-C-D-C**
> A — Assume rational, a/b in lowest terms
> C — Cross-multiply, square: a² = p b²
> D — Divisibility: p | a, then p | b
> C — Contradiction with "coprime"
> *Why it sticks:* ACDC — the rock band always ends in contradiction.

### 1.5 Decimal expansions of rational numbers

**Definition.** A rational number p/q (lowest terms) has a **terminating** decimal expansion iff the prime factorisation of q is of the form 2ⁿ5ᵐ; otherwise it is **non-terminating recurring**.

**Key facts**
1. 13/3125: 3125 = 5⁵ → terminates (0.00416).
2. 17/6: 6 = 2×3, factor 3 present → non-terminating recurring.
3. Always reduce p/q to lowest terms first.

**Worked example.** 77/210 = 11/30; 30 = 2×3×5 has factor 3 → non-terminating recurring.

**Common errors.** Not reducing the fraction first; thinking 1/7 terminates.

> **🧠 Mnemonic — Terminating decimals**
> **"Two-Five only, ends alive"**
> 2 and 5 — only these primes in the denominator
> Any other prime — recurring decimal forever
> *Why it sticks:* 2 × 5 = 10, the base of our decimal system.

---

## Unit 2 — Polynomials (Bahupad) [5 marks]

### 2.1 Zeros of a polynomial

**Definition.** A **zero** of polynomial p(x) is a real number k such that p(k) = 0. Geometrically it is the x-coordinate where the graph of y = p(x) meets the x-axis.

**Key facts**
1. A linear polynomial has 1 zero, a quadratic at most 2, a cubic at most 3; degree n has at most n zeros.
2. Graph of a quadratic is a parabola: opens up if a > 0, down if a < 0.
3. Parabola cuts the x-axis at 2 points, touches at 1, or misses (0 real zeros).

**Worked example.** p(x) = x² − 3x − 4 = (x − 4)(x + 1); zeros are 4 and −1.

**Common errors.** Confusing the zero of the polynomial with the y-intercept; saying a polynomial with no x-intercept has "zero zeros" meaning value 0.

### 2.2 Relationship between zeros and coefficients of quadratic polynomials

**Definition.** For ax² + bx + c with zeros α, β the relations are given below.

**Rules**
- Sum α + β = −b/a
- Product αβ = c/a
- Polynomial from zeros: x² − (α+β)x + αβ (times any non-zero constant k).
- For cubic ax³+bx²+cx+d: Σα = −b/a, Σαβ = c/a, αβγ = −d/a (extension).

**Worked example.** Quadratic with sum 1/4 and product −1: x² − x/4 − 1, or 4x² − x − 4.

**Common errors.** Sign slip: sum is −b/a, not b/a; forgetting that product = c/a, not c.

> **🧠 Mnemonic — Sum and product of zeros**
> **"Sum is minus b over a; product is c over a"**
> α + β — −b/a
> αβ — c/a
> *Why it sticks:* "Be Negative to Add, be Cheerful to Multiply" — b is negated for sum, c stays positive for product.

### 2.3 Division algorithm for polynomials

**Definition.** **Division algorithm:** for polynomials p(x) and g(x) ≠ 0 there exist unique q(x), r(x) with p(x) = g(x)·q(x) + r(x), where r(x) = 0 or degree r < degree g.

**Key facts**
1. Arrange both polynomials in descending powers; insert missing terms with 0 coefficient.
2. Divide leading term by leading term, multiply back, subtract, repeat.
3. If r(x) = 0, g(x) is a factor of p(x).

**Worked example.** Divide x³ − 3x² + 5x − 3 by x² − 2.
x³ ÷ x² = x; subtract x³ − 2x → −3x² + 7x − 3; −3x² ÷ x² = −3; subtract −3x² + 6 → 7x − 9. So q = x − 3, r = 7x − 9. Check: (x²−2)(x−3) + 7x − 9 = x³ − 3x² − 2x + 6 + 7x − 9 = x³ − 3x² + 5x − 3 ✓.

**Common errors.** Not writing missing powers; sign errors in subtraction; continuing division when degree r < degree g.

> **🧠 Mnemonic — Division algorithm**
> **Dividend = Divisor × Quotient + Remainder**
> p(x) — Dividend
> g(x) — Divisor
> q(x) — Quotient
> r(x) — Remainder
> *Why it sticks:* same shape as 17 = 5×3 + 2 from primary school.

---

## Unit 3 — Pair of Linear Equations in Two Variables [7 marks]

### 3.1 Graphical method

**Definition.** Each linear equation ax + by + c = 0 is a straight line; the solution of the pair is the point(s) common to both lines.

**Key facts**
1. Intersecting lines: unique solution (consistent).
2. Coincident lines: infinitely many solutions (consistent, dependent).
3. Parallel lines: no solution (inconsistent).

**Worked example.** x + y = 5 and x − y = 1: points (0,5),(5,0) and (1,0),(0,−1); lines meet at (3, 2).

**Common errors.** Choosing too few points; plotting wrongly scaled axes; misreading the intersection.

### 3.2 Algebraic methods — substitution, elimination, cross-multiplication

**Definition.** Methods to find x and y exactly: **substitution** (express one variable, substitute), **elimination** (equalise coefficients and add/subtract), **cross-multiplication** (formula).

**Rules**
- For a₁x+b₁y+c₁=0 and a₂x+b₂y+c₂=0:
  x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁)
- Valid only when a₁b₂ − a₂b₁ ≠ 0.

**Worked example.** 2x + 3y = 11, 2x − 4y = −24. Subtract: 7y = 35, y = 5; then 2x = 11 − 15 = −4, x = −2.

**Common errors.** Forgetting to put the equations in the form ax + by + c = 0 (sign of c) before cross-multiplying; not substituting back to find the second variable.

### 3.3 Conditions for consistency

**Definition.** A pair is **consistent** if it has at least one solution, **inconsistent** if none.

**Rules**
| Ratios | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | Intersecting | Exactly one |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | Coincident | Infinitely many |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Parallel | None |

**Worked example.** 3x + 2y = 5 and 2x − 3y = 7: 3/2 ≠ 2/−3 → unique solution.

**Common errors.** Comparing a₁/b₁ rather than a₁/a₂; concluding "consistent" for parallel lines.

> **🧠 Mnemonic — Consistency conditions**
> **"Different = One, Same = Many, Half-same = None"**
> a₁/a₂ ≠ b₁/b₂ — different ratios, One solution
> all three ratios equal — Same line, Many solutions
> first two equal, third different — Half-same, parallel, None
> *Why it sticks:* counts how many ratios agree: 0, 3 or exactly 2.

### 3.4 Equations reducible to linear form

**Definition.** Equations such as 2/x + 3/y = 13 become linear on substituting p = 1/x, q = 1/y.

**Worked example.** 2/x + 3/y = 13 and 5/x − 4/y = −2. Let p = 1/x, q = 1/y: 2p + 3q = 13, 5p − 4q = −2. Multiply first by 4, second by 3 and add: 23p = 46, p = 2; q = 3. So x = 1/2, y = 1/3.

**Common errors.** Giving p, q as the final answer instead of x = 1/p, y = 1/q.

### 3.5 Word problems

**Definition.** Translate a situation into two equations in two unknowns.

**Key facts**
1. Define variables clearly (units!).
2. Typical types: numbers/digits, ages, fractions, speed-distance (upstream/downstream), cost, geometry.
3. Two-digit number 10x + y; reversed 10y + x.

**Worked example.** Sum of digits is 9 and number is 27 more than reversed number: x + y = 9; (10x+y) − (10y+x) = 27 → x − y = 3. x = 6, y = 3; number 63.

**Common errors.** Writing digit number as xy instead of 10x + y; forgetting to answer the question asked.

---

## Unit 4 — Quadratic Equations (Dwighat Samikaran) [5 marks]

### 4.1 Standard form

**Definition.** A **quadratic equation** in x is ax² + bx + c = 0, where a, b, c are real and a ≠ 0.

**Key facts**
1. Degree is exactly 2; it has at most two roots.
2. Check: (x+1)² = 2(x−3) → x² + 2x + 1 = 2x − 6 → x² + 7 = 0: yes quadratic.
3. x(x+1)+8 = (x+2)(x−2) simplifies to x + 12 = 0: not quadratic.

**Common errors.** Declaring an equation quadratic without simplifying; allowing a = 0.

### 4.2 Solution by factorisation

**Definition.** Split the middle term so bx = px + qx with pq = ac, then factorise and set each factor to zero.

**Worked example.** 6x² − x − 2 = 0: ac = −12, split −x = −4x + 3x. 6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (3x − 2)(2x + 1). Roots: x = 2/3, −1/2.

**Common errors.** Wrong sign pair in splitting; forgetting that each factor gives a root.

### 4.3 Solution by completing the square

**Definition.** Rewrite as (x + b/2a)² = (b² − 4ac)/4a² and take square roots.

**Worked example.** 2x² − 7x + 3 = 0 → x² − 7x/2 = −3/2 → (x − 7/4)² = −3/2 + 49/16 = 25/16 → x − 7/4 = ±5/4 → x = 3 or 1/2.

**Common errors.** Not dividing by a first; adding (b/2)² on one side only; omitting the ± sign.

### 4.4 Quadratic formula

**Rules**
- x = [−b ± √(b² − 4ac)] / 2a, valid when b² − 4ac ≥ 0.
- Sum of roots = −b/a; product = c/a.

**Worked example.** Solve 2x² + x − 4 = 0: D = 1 + 32 = 33; x = (−1 ± √33)/4.

**Common errors.** Writing −b as b; forgetting that 2a is the full denominator; negative sign inside D when b is negative (b² is always positive).

> **🧠 Mnemonic — Quadratic formula (song)**
> **"x equals minus b, plus or minus the square root, of b squared minus four a c, all over two a"**
> −b ± — minus b, plus or minus
> √(b² − 4ac) — the square root of the discriminant
> 2a — all over two a
> *Why it sticks:* sung to the tune of "Pop Goes the Weasel".

### 4.5 Nature of roots via the discriminant

**Definition.** The **discriminant** is D = b² − 4ac.

**Rules**
| D | Roots |
|---|---|
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots (x = −b/2a) |
| D < 0 | No real roots |

**Worked example.** Find k for equal roots of kx(x − 2) + 6 = 0: kx² − 2kx + 6 = 0; D = 4k² − 24k = 0 → k = 6 (k ≠ 0).

**Common errors.** Taking k = 0 as an answer when a = k must be non-zero; mixing up D = 0 with D < 0.

> **🧠 Mnemonic — Discriminant cases**
> **"Plus = Pair, Zero = Twin, Minus = Missing"**
> D > 0 — Pair of distinct roots
> D = 0 — Twin (equal) roots
> D < 0 — Missing (no real) roots
> *Why it sticks:* three one-word images for three cases.

### 4.6 Situational problems

**Definition.** Real situations (consecutive integers, area, speed-time, age) modelled as quadratics.

**Key facts**
1. Reject roots that make lengths, ages, or counts negative or zero.
2. Time = distance ÷ speed produces rational equations that reduce to quadratics.

**Worked example.** Product of two consecutive positive integers is 306: x(x+1) = 306 → x² + x − 306 = 0 → (x + 18)(x − 17) = 0; x = 17 (reject −18). Integers: 17, 18.

**Common errors.** Keeping negative lengths; not stating the final answer in context.

## Unit 5 — Arithmetic Progressions (Samantar Shredhiyan) [5 marks]

### 5.1 AP, first term and common difference

**Definition.** An **arithmetic progression (AP)** is a list of numbers in which each term after the first is obtained by adding a fixed number d, the **common difference**, to the preceding term. First term = a.

**Key facts**
1. d = a₂ − a₁ = a₃ − a₂ = … ; d may be positive, negative or zero.
2. 2, 5, 8, 11…: a = 2, d = 3. 10, 7, 4…: d = −3.
3. A list is an AP only if all consecutive differences are equal.

**Worked example.** Is 1, 4, 9, 16 an AP? 4−1 = 3, 9−4 = 5 → differences unequal → not an AP.

**Common errors.** Computing d as a₁ − a₂ (sign error); testing only two terms.

### 5.2 nth term

**Rules**
- aₙ = a + (n − 1)d
- Last term l: l = a + (n − 1)d, so n = (l − a)/d + 1.
- Three terms in AP: middle = average of the other two (2b = a + c).

**Worked example.** Which term of 3, 8, 13, … is 78? 78 = 3 + (n−1)5 → n − 1 = 15 → n = 16.

**Common errors.** Using n·d instead of (n−1)d; accepting non-integer n (then the number is not a term).

### 5.3 Sum of the first n terms

**Rules**
- Sₙ = (n/2)[2a + (n − 1)d]
- Sₙ = (n/2)(a + l) when the last term l is known.
- aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of the first 22 terms of 8, 3, −2, …: a = 8, d = −5. S = 11[16 + 21(−5)] = 11(−89) = −979.

**Common errors.** Forgetting the n/2 factor; wrong sign of d; using n instead of n − 1.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d; half n times first plus last"**
> aₙ — a + (n−1)d
> Sₙ — (n/2)(first + last)
> *Why it sticks:* Gauss pairing: 1+100, 2+99 … so n/2 pairs of (first + last).

### 5.4 Applications

**Key facts**
1. Look for equal increments: savings, rows of seats/logs, prizes, loan instalments.
2. Identify a, d, n, then pick aₙ or Sₙ.

**Worked example.** A salary starts ₹8000 with annual increment ₹500. Salary in 10th year = 8000 + 9×500 = ₹12500.

**Common errors.** Mis-identifying whether the question wants a term or a sum.

---

## Unit 6 — Triangles (Tribhuj) [5 marks]

### 6.1 Similar figures

**Definition.** Two polygons are **similar** if (i) corresponding angles are equal and (ii) corresponding sides are in the same ratio. Written △ABC ~ △DEF.

**Key facts**
1. All circles are similar; all squares are similar; all equilateral triangles are similar.
2. Congruent figures are similar, but similar need not be congruent.
3. For polygons both conditions must hold (a square and a rhombus have equal-ratio sides but unequal angles).

**Common errors.** Matching vertices in the wrong order; assuming equal angles alone suffice for polygons (they do for triangles).

### 6.2 Basic Proportionality Theorem (Thales) and its converse

**Definition.** **BPT:** if a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, it divides those sides in the same ratio.

**Rules**
- In △ABC, DE ∥ BC with D on AB and E on AC ⇒ AD/DB = AE/EC.
- **Converse:** if a line divides two sides in the same ratio, it is parallel to the third side.
- Mid-point theorem is a special case (ratio 1:1).

**Worked example.** DE ∥ BC, AD = 1.5, DB = 3, AE = 1: 1.5/3 = 1/EC ⇒ EC = 2.

**Common errors.** Taking AD/AB = AE/EC (mixing part and whole); applying BPT without a parallel line.

### 6.3 Criteria for similarity — AAA, SSS, SAS

**Definition.** Triangles are similar if any one criterion holds.

**Rules**
- **AAA / AA:** two (hence all three) angles equal.
- **SSS:** AB/DE = BC/EF = CA/FD.
- **SAS:** AB/DE = AC/DF and ∠A = ∠D (the included angle).

**Worked example.** Triangles with sides 3,4,5 and 6,8,10: 3/6 = 4/8 = 5/10 = ½ → similar by SSS.

**Common errors.** Using SAS with a non-included angle; matching longest side to shortest.

> **🧠 Mnemonic — Similarity criteria**
> **"AAA, SSS, SAS — All Angles, Sides in Scale, Scale-Angle-Scale"**
> AAA — all angles equal (AA is enough)
> SSS — three side ratios equal
> SAS — two side ratios equal with the included angle equal
> *Why it sticks:* no "ASA" or "RHS" needed: similarity is about ratio, not size.

### 6.4 Areas of similar triangles

**Rules**
- If △ABC ~ △DEF, area(ABC)/area(DEF) = (AB/DE)² = (BC/EF)² = (CA/FD)².
- Also holds for corresponding altitudes, medians, perimeters (ratio, not squared).

**Worked example.** Corresponding sides 4 cm and 6 cm: area ratio = 16/36 = 4/9.

**Common errors.** Forgetting to square; squaring the perimeter ratio.

### 6.5 Pythagoras theorem and its converse

**Definition.** **Pythagoras:** in a right triangle the square of the hypotenuse equals the sum of the squares of the other two sides. **Converse:** if c² = a² + b² then the angle opposite c is 90°.

**Rules**
- AC² = AB² + BC² for right angle at B.
- Triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).

**Worked example.** Ladder 10 m reaches 8 m up a wall: base distance = √(100−64) = 6 m.

**Common errors.** Treating a leg as the hypotenuse; using the converse without checking that the longest side is squared alone.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> (3,4,5) — smallest; multiples (6,8,10), (9,12,15)
> (5,12,13), (8,15,17), (7,24,25) — next triples
> *Why it sticks:* hypotenuse is always one more than an even leg in the first, second and fourth.

---

## Unit 7 — Coordinate Geometry (Nirdeshank Jyamiti) [5 marks]

### 7.1 Distance formula

**Rules**
- Distance between P(x₁, y₁) and Q(x₂, y₂): PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
- Distance from origin: √(x² + y²).
- Collinear check: sum of two distances equals the third.

**Worked example.** (2, 3) to (4, 1): √(4 + 4) = 2√2.

**Common errors.** Subtracting x from y; forgetting the square root; sign errors with negative coordinates.

### 7.2 Section formula

**Definition.** The point P dividing AB internally in ratio m : n.

**Rules**
- P = ( (m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n) ).
- Ratio in which x-axis divides AB: put y = 0.

**Worked example.** Divide (−1, 7) and (4, −3) in ratio 2 : 3: x = (8 − 3)/5 = 1; y = (−6 + 21)/5 = 3. P = (1, 3).

**Common errors.** Crossing m and n incorrectly (m multiplies the *second* point); using the wrong ratio order.

> **🧠 Mnemonic — Section formula**
> **"m goes with the far end"**
> m — multiplies x₂, y₂ (the second point)
> n — multiplies x₁, y₁ (the first point)
> Denominator — m + n
> *Why it sticks:* point closer to B means more weight m on B.

### 7.3 Midpoint

**Rules**
- Midpoint of A(x₁, y₁), B(x₂, y₂) = ((x₁+x₂)/2, (y₁+y₂)/2) (section formula with m = n).
- Diagonals of a parallelogram bisect each other (equal midpoints).

**Worked example.** Midpoint of (3, −4) and (−1, 8) = (1, 2).

**Common errors.** Dividing by 2 only one coordinate.

### 7.4 Area of a triangle from coordinates

**Rules**
- Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.
- Area = 0 ⇒ the three points are collinear.

**Worked example.** (1, −1), (−4, 6), (−3, −5): ½|1(11) + (−4)(−4) + (−3)(−7)| = ½|11+16+21| = 24.

**Common errors.** Omitting the modulus; forgetting ½.

---

## Unit 8 — Introduction to Trigonometry [5 marks]

### 8.1 Trigonometric ratios

**Definition.** In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec, sec, cot are their reciprocals.

**Rules**
- tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
- cosec θ = 1/sin θ; sec θ = 1/cos θ.

**Worked example.** If sin A = 3/5: opp = 3, hyp = 5, adj = 4; cos A = 4/5, tan A = 3/4.

**Common errors.** Mixing opposite and adjacent relative to θ; treating "sin A" as sin × A.

> **🧠 Mnemonic — Trigonometric ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant; Hindi form "Pandit Badri Prasad Har Har Bole Shankar Bhole" (P/H, B/H, P/B).

### 8.2 Ratios of 0°, 30°, 45°, 60°, 90°

**Key facts**
| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** sin 30° cos 60° + cos 30° sin 60° = ¼ + ¾ = 1.

**Common errors.** Mixing sin and cos columns; thinking tan 90° = 0; forgetting cosec 0° and cot 0° are undefined.

> **🧠 Mnemonic — sin values table**
> **√0/2, √1/2, √2/2, √3/2, √4/2**
> sin 0° — √0/2 = 0
> sin 30° — √1/2 = 1/2
> sin 45° — √2/2 = 1/√2
> sin 60° — √3/2
> sin 90° — √4/2 = 1
> *Why it sticks:* numerators run 0 to 4; cos is the same list backwards, tan = sin ÷ cos.

### 8.3 Trigonometric ratios of complementary angles

**Rules**
- sin(90° − A) = cos A; cos(90° − A) = sin A
- tan(90° − A) = cot A; cot(90° − A) = tan A
- sec(90° − A) = cosec A; cosec(90° − A) = sec A

**Worked example.** sin 67° + cos 75° = cos 23° + sin 15°.

**Common errors.** Applying the rule to supplementary angles; forgetting that angles must sum to 90°.

### 8.4 Trigonometric identities

**Rules**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1: sec²A × (1 − sin²A) = sec²A cos²A = 1 ✓.

**Common errors.** Writing sin²θ as sin θ²; cancelling terms across a sum; proving by working on both sides together.

> **🧠 Mnemonic — Three identities**
> **"Pythagoras on the unit hypotenuse"**
> sin² + cos² = 1 — divide by cos² to get 1 + tan² = sec²
> divide by sin² to get 1 + cot² = cosec²
> *Why it sticks:* one identity generates the other two.

---

## Unit 9 — Some Applications of Trigonometry [5 marks]

### 9.1 Heights and distances

**Definition.** **Line of sight:** the line from the observer's eye to the object. Use right triangles and tan θ = height/distance.

**Key facts**
1. Draw a figure; mark the right angle and the given angle.
2. Add observer's eye height where stated.
3. Typical: tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.

**Worked example.** A tower casts a 30 m shadow when the sun's altitude is 60°: tan 60° = h/30 → h = 30√3 ≈ 51.96 m.

**Common errors.** Using sin/cos when tan is needed; not adding the observer's height.

### 9.2 Angle of elevation and depression

**Definition.** **Angle of elevation:** angle between horizontal and line of sight when looking up. **Angle of depression:** angle between horizontal and line of sight when looking down.

**Key facts**
1. Angle of elevation from B to A equals angle of depression from A to B (alternate angles).
2. Both angles are measured from the *horizontal*, not the vertical.

**Common errors.** Measuring depression from the vertical; placing the depression angle inside the triangle at the top instead of using alternate angles.

### 9.3 Simple problems with angles of 30°, 45° and 60°

**Worked example.** From a point on the ground the elevation of the top of a building is 30°; after walking 20 m closer it is 60°. Let height h, original distance x: h = (x)tan30 and h = (x−20)tan60 ⇒ x/√3 = √3(x − 20) ⇒ x = 3x − 60 ⇒ x = 30; h = 30/√3 = 10√3 ≈ 17.32 m.

**Common errors.** Setting up one equation for two unknowns; arithmetic slips in rationalising.

> **🧠 Mnemonic — tan values for heights**
> **"1/√3, 1, √3 for 30, 45, 60"**
> tan 30° — 1/√3 (small angle, small slope)
> tan 45° — 1
> tan 60° — √3 (steeper)
> *Why it sticks:* tan increases with angle: 0.58, 1, 1.73.

---

## Unit 10 — Circles (Vritt) [5 marks]

### 10.1 Tangent to a circle

**Definition.** A **tangent** is a line that touches a circle at exactly one point (the point of contact). A **secant** meets it at two points.

**Key facts**
1. At each point there is exactly one tangent.
2. A tangent is the limiting position of a secant as the two intersection points merge.

### 10.2 Number of tangents from a point

**Key facts**
1. From a point inside the circle: 0 tangents.
2. From a point on the circle: 1 tangent.
3. From a point outside the circle: 2 tangents.
4. A circle has infinitely many tangents; parallel tangents: at most 2 for a given direction (ends of a diameter).

**Common errors.** Saying 2 tangents from a point on the circle.

> **🧠 Mnemonic — Tangents from a point**
> **"In 0, On 1, Out 2"**
> Inside the circle — 0 tangents
> On the circle — 1 tangent
> Outside the circle — 2 tangents
> *Why it sticks:* count rises as you move outward.

### 10.3 Tangent perpendicular to the radius

**Theorem.** The tangent at any point of a circle is perpendicular to the radius through the point of contact.

**Worked example.** PQ tangent at P, O centre, OQ = 25, PQ = 24: OP = √(625 − 576) = 7 (since ∠OPQ = 90°).

**Common errors.** Forgetting to mark the right angle; using the diameter instead of the radius.

### 10.4 Lengths of tangents from an external point

**Theorem.** The lengths of tangents drawn from an external point to a circle are equal.

**Rules**
- PA = PB; ∠APO = ∠BPO; OP bisects ∠AOB.
- For a circle inscribed in a quadrilateral: AB + CD = AD + BC.
- Circumscribed triangle: tangent lengths from each vertex equal.

**Worked example.** Tangents PA, PB from P with ∠APB = 80°: ∠OAP = 90°, quadrilateral OAPB gives ∠AOB = 100°; ∠PAB = 50°.

**Common errors.** Assuming tangents from different points are equal; wrong angle sum in the quadrilateral.

---

## Unit 11 — Areas Related to Circles [5 marks]

### 11.1 Perimeter and area of a circle

**Definition.** **Circumference** = distance round the circle; **area** = region enclosed.

**Rules**
- Circumference = 2πr; area = πr² (π = 22/7 or 3.14 as the question states).
- Ring (annulus) area = π(R² − r²).
- Distance by a wheel in n revolutions = n × 2πr.

**Worked example.** Circle of radius 7 cm: C = 2 × 22/7 × 7 = 44 cm; A = 22/7 × 49 = 154 cm².

**Common errors.** Using diameter in place of radius; mixing C and A formulas; unit not squared for area.

> **🧠 Mnemonic — Circle formulas**
> **"Two pi r goes round; pi r squared is the ground"**
> 2πr — circumference (around)
> πr² — area (ground inside)
> *Why it sticks:* rhyme separates length from area.

### 11.2 Areas of sector and segment

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and its arc (minor/major).

**Rules**
- Length of arc = (θ/360°) × 2πr
- Area of sector = (θ/360°) × πr²
- Area of minor segment = Area of sector − Area of triangle = (θ/360)πr² − ½r² sin θ
- Area of triangle (θ = 90°) = ½r²; for 60°, = (√3/4)r².
- Major segment = πr² − minor segment.

**Worked example.** Sector angle 60°, r = 6 cm: area = (1/6)(22/7)(36) = 132/7 ≈ 18.86 cm². Minor segment = 18.86 − (√3/4)(36) = 18.86 − 15.59 = 3.27 cm².

**Common errors.** Using the segment formula for a sector; using θ in radians where degrees are intended; forgetting to subtract the triangle.

### 11.3 Areas of combinations of plane figures

**Key facts**
1. Break the figure into squares, rectangles, triangles, semicircles and sectors.
2. Shaded area = total area − unshaded area.
3. Quarter circles at square corners: area ¼πr² each.

**Worked example.** Square of side 14 cm with four quarter-circles of radius 7 cm cut from corners: shaded = 196 − 4(¼ × 22/7 × 49) = 196 − 154 = 42 cm².

**Common errors.** Double-counting overlap; using full circle where a part is shown.

---

## Unit 12 — Surface Areas and Volumes [6 marks]

### 12.1 Surface area and volume of combinations of cuboid, cone, cylinder, sphere and hemisphere

**Rules**
| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cuboid | 2h(l+b) | 2(lb+bh+hl) | lbh |
| Cube | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r+h) | πr²h |
| Cone | πrl | πr(r+l) | ⅓πr²h |
| Sphere | — | 4πr² | (4/3)πr³ |
| Hemisphere | 2πr² | 3πr² | (2/3)πr³ |
- Cone slant height l = √(r² + h²).
- Combined solid: add volumes; for surface area add visible faces only (joining faces disappear).

**Worked example.** A toy is a cone on a hemisphere, both of radius 3.5 cm, total height 15.5 cm, so cone height = 15.5 − 3.5 = 12 cm. Volume = ⅓(22/7)(12.25)(12) + ⅔(22/7)(42.875) = 154 + 89.83 = 243.83 cm³.

**Common errors.** Adding the hidden joining areas; using total height as the cone height; mixing r with d.

> **🧠 Mnemonic — Solid formulas**
> **"Cone is a third of the cylinder; sphere is four-thirds pi r cubed"**
> ⅓πr²h — cone (one-third of cylinder πr²h)
> (4/3)πr³ — sphere; hemisphere is half → (2/3)πr³
> *Why it sticks:* 1 cone : 2 hemispheres : 3 cylinder volumes (cone : hemisphere : cylinder of equal r = h → 1 : 2 : 3).

### 12.2 Conversion of one solid to another

**Rules**
- When a solid is melted and recast, **volume is conserved**: V₁ = V₂ (number of pieces × volume of one).
- Unit consistency: 1 m³ = 1000 litres; 1 cm³ = 1 mL.

**Worked example.** A metallic sphere of radius 4.2 cm is melted into a cylinder of radius 6 cm: (4/3)π(4.2)³ = π(36)h ⇒ h = (4 × 74.088)/(3 × 36) = 2.744 cm.

**Common errors.** Equating surface areas instead of volumes; unit mismatch.

### 12.3 Frustum of a cone

**Definition.** A **frustum** is the portion left when a smaller cone is cut off from a cone by a plane parallel to its base. Radii R (bottom) and r (top), height h, slant height l.

**Rules**
- l = √(h² + (R − r)²)
- Volume = (πh/3)(R² + r² + Rr)
- CSA = πl(R + r)
- TSA = πl(R + r) + πR² + πr²

**Worked example.** h = 4, R = 4, r = 2 (cm): l = √(16 + 4) = √20; V = (π·4/3)(16+4+8) = (π·4·28)/3 = 112π/3 ≈ 117.3 cm³.

**Common errors.** Taking l = h; including the top circle in CSA; forgetting both circles in TSA (for open containers like buckets include only the bottom).

> **🧠 Mnemonic — Frustum formulas**
> **"Pi h over three, R-squared, r-squared, R-r"**
> V — (πh/3)(R² + r² + Rr)
> CSA — πl(R + r)
> *Why it sticks:* if r = R it collapses to the cylinder.

---

## Unit 13 — Statistics (Sankhyiki) [5 marks]

### 13.1 Mean of grouped data — direct, assumed mean and step-deviation methods

**Definition.** **Mean** = sum of all observations ÷ number of observations; for grouped data use class marks xᵢ = (upper + lower)/2.

**Rules**
- Direct: x̄ = Σfᵢxᵢ / Σfᵢ
- Assumed mean: x̄ = a + Σfᵢdᵢ / Σfᵢ, dᵢ = xᵢ − a
- Step-deviation: x̄ = a + h × Σfᵢuᵢ / Σfᵢ, uᵢ = (xᵢ − a)/h

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 2, 3, 5: x = 5, 15, 25; Σfx = 10+45+125 = 180; Σf = 10; mean = 18.

**Common errors.** Using class limits instead of class marks; forgetting to multiply by h in step-deviation.

> **🧠 Mnemonic — Mean methods**
> **"Direct, Assumed, Step"**
> Direct — Σfx / Σf
> Assumed — a + Σfd / Σf
> Step — a + h·Σfu / Σf
> *Why it sticks:* each method adds one simplification (subtract a, then divide by h).

### 13.2 Mode of grouped data

**Definition.** **Modal class** = class with highest frequency.

**Rules**
- Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h
- l = lower limit of modal class, f₁ = its frequency, f₀ = preceding class frequency, f₂ = succeeding, h = class size.

**Worked example.** Modal class 40–55 (h = 15), f₁ = 12, f₀ = 6, f₂ = 8. Mode = 40 + (6)/(24 − 14) × 15 = 40 + 9 = 49.

**Common errors.** Taking f₀, f₂ wrong way; using class mark instead of lower limit.

### 13.3 Median of grouped data

**Rules**
- Median = l + [ (n/2 − cf) / f ] × h
- l = lower limit of median class (the class where cumulative frequency first ≥ n/2), cf = cumulative frequency of preceding class, f = frequency of median class.
- Empirical relation: 3 Median = Mode + 2 Mean.

**Worked example.** n = 50, median class 20–30 with cf = 18, f = 16: Median = 20 + (25 − 18)/16 × 10 = 24.375.

**Common errors.** Using n instead of n/2; picking cf of the median class itself; non-continuous classes not converted to continuous first.

> **🧠 Mnemonic — Averages relationship**
> **"3 Median = Mode + 2 Mean"**
> Median — middle value
> Mode — most frequent
> Mean — arithmetic average
> *Why it sticks:* "Mode comes first, Mean doubles, Median triples".

### 13.4 Cumulative frequency curves (ogive)

**Definition.** An **ogive** is the graph of cumulative frequency. **Less-than ogive** plots (upper limit, cf); **more-than ogive** plots (lower limit, cf).

**Key facts**
1. Join points with a smooth free-hand curve.
2. The x-coordinate of the intersection of the two ogives is the median.
3. Reading n/2 on the y-axis across to the curve and down gives the median.

**Worked example.** Plot less-than points (10, 2), (20, 5), (30, 10) …; locate n/2 on y-axis; read the median on x-axis.

**Common errors.** Plotting against class marks; plotting lower limit for a less-than ogive.

---

## Unit 14 — Probability (Prayikta) [6 marks]

### 14.1 Classical definition

**Definition.** The **probability** of an event E: P(E) = number of outcomes favourable to E ÷ total number of equally likely outcomes.

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. P(impossible event) = 0; P(sure event) = 1.
3. P(E) + P(not E) = 1.
4. Sum of probabilities of all elementary events = 1.
5. Standard sample spaces: coin = {H, T}; die = {1..6}; two dice = 36 outcomes; deck = 52 cards (26 red, 26 black, 4 suits of 13, 12 face cards, 4 aces).

**Common errors.** Giving probability > 1 or negative; mixing counts of favourable and unfavourable; assuming outcomes are equally likely when they are not.

> **🧠 Mnemonic — Playing cards**
> **"4-13-12-26"**
> 4 — suits (spades, hearts, diamonds, clubs)
> 13 — cards in each suit
> 12 — face cards (J, Q, K × 4)
> 26 — red cards (and 26 black)
> *Why it sticks:* 4 × 13 = 52 total.

### 14.2 Simple problems on single events

**Worked example.** One card from a well-shuffled deck. P(king) = 4/52 = 1/13; P(red queen) = 2/52 = 1/26; P(not an ace) = 1 − 4/52 = 12/13.
Two dice: P(sum 8) = 5/36 [(2,6),(3,5),(4,4),(5,3),(6,2)].
Bag with 3 red, 5 black: P(red) = 3/8.

**Common errors.** Counting (2,6) and (6,2) as the same; forgetting complementary events; stating probability as a ratio such as 3:8 rather than 3/8.

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Division lemma | a = bq + r | a — a dividend (the big number); b — b divisor (what you divide by); q — q quotient; r — r remainder (always smaller than b) |
| 2 | HCF vs LCM powers | "HCF takes the Least, LCM takes the Most" | HCF — common primes only, smallest (least) power; LCM — every prime that appears, greatest (most) power |
| 3 | Proof by contradiction steps | A-C-D-C | A — Assume rational, a/b in lowest terms; C — Cross-multiply, square: a² = p b²; D — Divisibility: p / a, then p / b; C — Contradiction with "coprime" |
| 4 | Terminating decimals | "Two-Five only, ends alive" | 2 and 5 — only these primes in the denominator; Any other prime — recurring decimal forever |
| 5 | Sum and product of zeros | "Sum is minus b over a; product is c over a" | α + β — −b/a; αβ — c/a |
| 6 | Division algorithm | Dividend = Divisor × Quotient + Remainder | p(x) — Dividend; g(x) — Divisor; q(x) — Quotient; r(x) — Remainder |
| 7 | Consistency conditions | "Different = One, Same = Many, Half-same = None" | a₁/a₂ ≠ b₁/b₂ — different ratios, One solution; all three ratios equal — Same line, Many solutions; first two equal, third different — Half-same, parallel, None |
| 8 | Quadratic formula (song) | "x equals minus b, plus or minus the square root, of b squared minus four a c, all over two a" | −b ± — minus b, plus or minus; √(b² − 4ac) — the square root of the discriminant; 2a — all over two a |
| 9 | Discriminant cases | "Plus = Pair, Zero = Twin, Minus = Missing" | D > 0 — Pair of distinct roots; D = 0 — Twin (equal) roots; D < 0 — Missing (no real) roots |
| 10 | AP formulas | "a plus n-minus-one d; half n times first plus last" | aₙ — a + (n−1)d; Sₙ — (n/2)(first + last) |
| 11 | Similarity criteria | "AAA, SSS, SAS — All Angles, Sides in Scale, Scale-Angle-Scale" | AAA — all angles equal (AA is enough); SSS — three side ratios equal; SAS — two side ratios equal with the included angle equal |
| 12 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | (3,4,5) — smallest; multiples (6,8,10), (9,12,15); (5,12,13), (8,15,17), (7,24,25) — next triples |
| 13 | Section formula | "m goes with the far end" | m — multiplies x₂, y₂ (the second point); n — multiplies x₁, y₁ (the first point); Denominator — m + n |
| 14 | Trigonometric ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 15 | sin values table | √0/2, √1/2, √2/2, √3/2, √4/2 | sin 0° — √0/2 = 0; sin 30° — √1/2 = 1/2; sin 45° — √2/2 = 1/√2; sin 60° — √3/2; sin 90° — √4/2 = 1 |
| 16 | Three identities | "Pythagoras on the unit hypotenuse" | sin² + cos² = 1 — divide by cos² to get 1 + tan² = sec²; divide by sin² to get 1 + cot² = cosec² |
| 17 | tan values for heights | "1/√3, 1, √3 for 30, 45, 60" | tan 30° — 1/√3 (small angle, small slope); tan 45° — 1; tan 60° — √3 (steeper) |
| 18 | Tangents from a point | "In 0, On 1, Out 2" | Inside the circle — 0 tangents; On the circle — 1 tangent; Outside the circle — 2 tangents |
| 19 | Circle formulas | "Two pi r goes round; pi r squared is the ground" | 2πr — circumference (around); πr² — area (ground inside) |
| 20 | Solid formulas | "Cone is a third of the cylinder; sphere is four-thirds pi r cubed" | ⅓πr²h — cone (one-third of cylinder πr²h); (4/3)πr³ — sphere; hemisphere is half → (2/3)πr³ |
| 21 | Frustum formulas | "Pi h over three, R-squared, r-squared, R-r" | V — (πh/3)(R² + r² + Rr); CSA — πl(R + r) |
| 22 | Mean methods | "Direct, Assumed, Step" | Direct — Σfx / Σf; Assumed — a + Σfd / Σf; Step — a + h·Σfu / Σf |
| 23 | Averages relationship | "3 Median = Mode + 2 Mean" | Median — middle value; Mode — most frequent; Mean — arithmetic average |
| 24 | Playing cards | "4-13-12-26" | 4 — suits (spades, hearts, diamonds, clubs); 13 — cards in each suit; 12 — face cards (J, Q, K × 4); 26 — red cards (and 26 black) |

---

## Sources
- Parent syllabus: `../MP_Class-10.md`
- MP Text Book Corporation edition of NCERT Class 10 Mathematics (Ganit), 14 chapters; NCERT textbooks: https://ncert.nic.in/textbook.php
- MPBSE: https://mpbse.nic.in/

> Standard mnemonics are reproduced in their common classroom form; the rest were composed for these notes. Marks weightage follows the parent syllabus and is unverified against the MPBSE PDF.

**Last written:** 8 October 2026
