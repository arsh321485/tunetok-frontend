---
notes_for: school|GJ|Class-10
board: GSEB (Gujarat Secondary and Higher Secondary Education Board)
level: Class 10 (Secondary / Board)
subject: Mathematics (Standard / Basic)
textbook: Ganit / Mathematics, Standard 10 (GSSTB, Gandhinagar) — 14 chapters
session: 2026-27
mnemonic_count: 17
last_written: 2026-10-07
---

# Gujarat (GSEB) Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../GJ_Class-10.md` §3.1 · Textbook: **Ganit / Mathematics, Standard 10 (GSSTB, Gandhinagar) — 14 chapters***

## How to use these notes

Every sub-topic named in §3.1 of the parent syllabus is its own heading, in syllabus order. Each section gives a definition, key facts, rules, a worked example, common errors and, where a list or sequence must be memorised, a mnemonic. All mnemonics are collected in the Master List at the end. The board paper is 80 marks (3 hours) plus 20 internal.

> ⚠️ Unverified — The syllabus lists topics, not page numbers. These notes teach the standard Class 10 mathematics behind each listed sub-topic (NCERT-aligned, as GSSTB follows); check chapter order and notation against your GSSTB copy. Basic-paper candidates may be asked fewer or simpler items of the same topics.

---

## Unit 1 — Real Numbers

### 1.1 Euclid's division lemma and algorithm

**Definition.** **Euclid's division lemma**: for positive integers a and b there exist unique integers q and r with a = bq + r, 0 ≤ r < b. **Euclid's algorithm** repeats the lemma to find HCF(a, b).

**Key facts**
1. Dividend = divisor × quotient + remainder
2. The algorithm stops when the remainder is 0; the last divisor is the HCF
3. It also proves that every odd integer is of the form 2q+1 and every integer is 3q, 3q+1 or 3q+2

**Rules**
- a = bq + r, 0 ≤ r < b (a > b > 0)

**Worked example.** HCF of 455 and 42.
455 = 42×10 + 35; 42 = 35×1 + 7; 35 = 7×5 + 0.
Last divisor is 7, so HCF = 7.

**Common errors**
- Dividing the smaller number by the larger
- Naming the last remainder (0) as HCF instead of the last divisor

> **🧠 Mnemonic — Steps of Euclid's algorithm**
> **DRQR-stop**
> D — Divide larger by smaller
> R — take the Remainder
> Q — turn the old divisor into the new dividend (repeat)
> R — Remainder zero? stop, the last divisor is HCF
> *Why it sticks:* Keep dividing until the remainder disappears; the last divisor is the answer.

### 1.2 The Fundamental Theorem of Arithmetic

**Definition.** Every composite number can be expressed as a product of primes, and this factorisation is **unique** apart from the order of the factors.

**Key facts**
1. HCF = product of smallest powers of common primes
2. LCM = product of greatest powers of all primes present
3. HCF(a,b) × LCM(a,b) = a × b (two numbers only)
4. A number ends in 0 only if 2 and 5 both divide it

**Rules**
- HCF × LCM = a × b
- HCF(a,b) = ab / LCM(a,b)

**Worked example.** HCF and LCM of 12 and 18.
12 = 2²×3; 18 = 2×3².
HCF = 2×3 = 6; LCM = 2²×3² = 36. Check: 6×36 = 216 = 12×18.

**Common errors**
- Using HCF × LCM = product for three numbers
- Taking greatest powers for HCF

> **🧠 Mnemonic — HCF vs LCM from prime powers**
> **Few-Small, All-Great**
> H — HCF: common primes only
> S — with the Smallest power
> L — LCM: all primes
> G — with the Greatest power
> *Why it sticks:* HCF is the small, shy number; LCM is big and takes everything.

### 1.3 Irrationality proofs for √2, √3, √5

**Definition.** A number is **irrational** if it cannot be written as p/q (p, q integers, q ≠ 0). Proofs use contradiction.

**Key facts**
1. If a prime p divides a², then p divides a
2. Assume √p = a/b in lowest terms (coprime)
3. Derive that p divides both a and b, contradicting coprimality
4. Rational + irrational, and non-zero rational × irrational, are irrational

**Rules**
- Proof pattern: assume rational → square → p
- a² → p
- a → substitute → p
- b → contradiction

**Worked example.** Prove √3 is irrational.
Suppose √3 = a/b, coprime. Then 3b² = a², so 3 | a²; hence 3 | a. Let a = 3c: 3b² = 9c², b² = 3c², so 3 | b. Then 3 divides both a and b, contradiction. Hence √3 is irrational.

**Common errors**
- Omitting "a and b coprime"
- Calling √4 or √9 irrational
- Not invoking the theorem p
- a² ⇒ p
- a

### 1.4 Decimal expansions of rational numbers

**Definition.** A rational number p/q (lowest terms) has either a **terminating** or a **non-terminating repeating** decimal expansion.

**Key facts**
1. Terminating iff the prime factorisation of q is of the form 2ⁿ5ᵐ
2. Otherwise the expansion is non-terminating repeating
3. Irrationals have non-terminating non-repeating expansions

**Rules**
- p/q terminates ⇔ q = 2ⁿ × 5ᵐ (n, m ≥ 0), with p/q in lowest terms

**Worked example.** Does 13/3125 terminate?
3125 = 5⁵, of the form 2⁰5⁵, so yes. 13/3125 = 0.00416.

**Common errors**
- Not reducing the fraction first (e.g. 6/15 = 2/5 terminates)
- Thinking all recurring decimals are irrational

> **🧠 Mnemonic — Terminating test**
> **2-5 only**
> T — Terminates
> 2 — denominator has factor 2
> 5 — and/or factor 5
> O — Only these, nothing else
> *Why it sticks:* Only two and five divide ten, the base of our number system.

## Unit 2 — Polynomials

### 2.1 Zeroes of a polynomial

**Definition.** A **zero** of p(x) is a real number k with p(k) = 0; geometrically, the x-coordinate where the graph of y = p(x) cuts the x-axis.

**Key facts**
1. A polynomial of degree n has at most n zeroes
2. Linear: one zero (straight line)
3. Quadratic: at most two (parabola)
4. Cubic: at most three

**Rules**
- k is a zero of p(x) ⇔ p(k) = 0

**Worked example.** Is 2 a zero of x² − 3x + 2?
p(2) = 4 − 6 + 2 = 0, so yes.

**Common errors**
- Counting a repeated root as a different graph crossing
- Confusing zero of the polynomial with its constant term

### 2.2 Relationship between zeroes and coefficients for quadratic polynomials

**Definition.** For ax² + bx + c with zeroes α, β, the sum and product of zeroes are fixed by the coefficients.

**Key facts**
1. Sum α+β = −b/a
2. Product αβ = c/a
3. A quadratic with given sum S and product P is x² − Sx + P (times any constant)

**Rules**
- α + β = −b/a
- αβ = c/a
- Polynomial: k[x² − (α+β)x + αβ]

**Worked example.** Zeroes of 2x² − 8x + 6 and check.
Factor: 2(x−1)(x−3), zeroes 1, 3. Sum 4 = −(−8)/2 ✔; product 3 = 6/2 ✔.

**Common errors**
- Forgetting the minus sign in −b/a
- Writing x² + Sx + P instead of x² − Sx + P

> **🧠 Mnemonic — Sum and product of zeroes**
> **Minus-B-A, C-A**
> S — Sum = −b/a
> P — Product = c/a
> *Why it sticks:* "Sum is Minus b over a; Product is c over a."

### 2.3 Division algorithm for polynomials

**Definition.** For polynomials p(x) and g(x) ≠ 0 there exist q(x) and r(x) with p(x) = g(x)·q(x) + r(x), where r(x) = 0 or deg r < deg g.

**Key facts**
1. Used to divide and to find remaining zeroes when one zero is known
2. Arrange both polynomials in descending powers (insert 0 terms)
3. Stop when the degree of the remainder is below the divisor's degree

**Rules**
- Dividend = Divisor × Quotient + Remainder

**Worked example.** Divide x² + 3x + 1 by x + 1.
x² + 3x + 1 = (x+1)(x+2) − 1. Quotient x+2, remainder −1.

**Common errors**
- Skipping missing powers (no placeholder 0x²)
- Subtracting incorrectly (sign slips)

## Unit 3 — Pair of Linear Equations in Two Variables

### 3.1 Graphical method

**Definition.** Each linear equation ax + by + c = 0 is a straight line; the solution of a pair is the point where the two lines meet.

**Key facts**
1. Intersecting lines: unique solution
2. Parallel lines: no solution
3. Coincident lines: infinitely many solutions
4. Plot at least three points per line to check

**Rules**
- Solve by reading the intersection point (x, y)

**Worked example.** x + y = 5, x − y = 1.
Points of first: (0,5),(5,0),(2,3); second: (0,−1),(1,0),(3,2). They meet at (3, 2).

**Common errors**
- Using only two points and mis-plotting
- Reading the coordinates in wrong order (y, x)

### 3.2 Consistency and inconsistency

**Definition.** A pair is **consistent** if it has at least one solution, **inconsistent** if none.

**Key facts**
1. a₁/a₂ ≠ b₁/b₂ → unique solution (consistent)
2. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → no solution (inconsistent)
3. a₁/a₂ = b₁/b₂ = c₁/c₂ → infinitely many (consistent, dependent)

**Rules**
- Compare ratios of coefficients of a₁x+b₁y+c₁=0 and a₂x+b₂y+c₂=0

**Worked example.** 2x + 3y = 7, 4x + 6y = 14.
2/4 = 3/6 = 7/14 = 1/2, so coincident: infinitely many solutions.

**Common errors**
- Writing the ratios in inconsistent order
- Mixing sign of c when equation is in form ax+by = c

> **🧠 Mnemonic — Cases of ratio test**
> **Different-Parallel-Same**
> D — Different ratios a/b: Distinct solution (intersect)
> P — Partly equal (a/a=b/b ≠ c/c): Parallel, none
> S — Same all three: Same line, infinite
> *Why it sticks:* Intersect, Parallel, Same: 1, 0, ∞ solutions.

### 3.3 Algebraic methods — substitution, elimination, cross-multiplication

**Definition.** Methods to solve a pair of equations exactly. **Substitution**: express one variable in terms of the other and substitute. **Elimination**: add/subtract after equalising a coefficient. **Cross-multiplication**: x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁).

**Key facts**
1. Elimination is usually fastest
2. Cross-multiplication needs a₁b₂ − a₂b₁ ≠ 0
3. Always verify by substituting back

**Rules**
- x = (b₁c₂ − b₂c₁)/(a₁b₂ − a₂b₁)
- y = (c₁a₂ − c₂a₁)/(a₁b₂ − a₂b₁)
- (for a₁x+b₁y+c₁=0)

**Worked example.** 3x + 2y = 12; x − y = 1.
From second x = y+1; 3(y+1) + 2y = 12 → 5y = 9 → y = 9/5, x = 14/5.

**Common errors**
- Sign errors on subtraction
- Using cross-multiplication with equations not in the form ax+by+c = 0 (c moved wrongly)

### 3.4 Equations reducible to linear form

**Definition.** Equations in 1/x and 1/y (or similar) become linear after a substitution.

**Key facts**
1. Put p = 1/x, q = 1/y
2. Solve the linear pair in p, q
3. Re-substitute x = 1/p, y = 1/q
4. Reject cases where x or y becomes undefined

**Rules**
- Substitute u = 1/x, v = 1/y

**Worked example.** 2/x + 3/y = 13, 5/x − 4/y = −2.
u=1/x, v=1/y: 2u+3v=13; 5u−4v=−2 → u=2, v=3. So x = 1/2, y = 1/3.

**Common errors**
- Stopping at u, v
- Writing x = u

### 3.5 Word problems

**Definition.** Real-life situations (ages, speed–distance, fractions, digits, money) translated into a pair of linear equations.

**Key facts**
1. Define two variables
2. Write two equations from two conditions
3. Solve and interpret
4. Check against the story

**Rules**
- Distance = speed × time; two-digit number = 10t + u

**Worked example.** Sum of two numbers is 50 and difference 12.
x + y = 50, x − y = 12 → x = 31, y = 19.

**Common errors**
- Not stating what x and y mean
- Reversing the digit number incorrectly

## Unit 4 — Quadratic Equations

### 4.1 Standard form

**Definition.** A **quadratic equation** in x is ax² + bx + c = 0 with a, b, c real and a ≠ 0.

**Key facts**
1. Degree is exactly 2
2. At most two roots
3. Rewrite any equation in descending powers equal to zero before solving

**Rules**
- ax² + bx + c = 0, a ≠ 0

**Worked example.** Is (x+1)² = 2(x−3) quadratic?
x² + 2x + 1 = 2x − 6 → x² + 7 = 0. Yes, a=1, b=0, c=7.

**Common errors**
- Calling (x+2)³ = x³ + 4 non-quadratic wrongly (it reduces to quadratic) — always expand first
- Forgetting a ≠ 0

### 4.2 Solution by factorisation and by completing the square

**Definition.** **Factorisation**: split the middle term so that the product equals ac and sum equals b; set each factor to zero. **Completing the square**: write x² + (b/a)x as (x + b/2a)² − (b/2a)².

**Key facts**
1. Zero-product property: pq = 0 ⇒ p = 0 or q = 0
2. Completing the square works for every quadratic
3. Divide by a first so the x² coefficient is 1

**Rules**
- x² + px = (x + p/2)² − (p/2)²

**Worked example.** x² − 5x + 6 = 0 → (x−2)(x−3) = 0 → x = 2, 3.
Completing: x² − 4x − 5 = 0 → (x−2)² = 9 → x = 5 or −1.

**Common errors**
- Dividing both sides by a factor containing x (loses a root)
- Forgetting ± when taking square roots

### 4.3 The quadratic formula

**Definition.** The roots of ax² + bx + c = 0 (b² − 4ac ≥ 0) are given by the **quadratic formula**.

**Key facts**
1. Derived by completing the square
2. The discriminant D = b² − 4ac sits under the root
3. Roots sum to −b/a and multiply to c/a

**Rules**
- x = [−b ± √(b² − 4ac)] / 2a

**Worked example.** 2x² − 7x + 3 = 0.
D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2.

**Common errors**
- Writing −b/2a ± √D without dividing the whole numerator
- Using b instead of −b

> **🧠 Mnemonic — Quadratic formula by rhyme**
> **"Minus b, plus-or-minus root of b-square minus four a c, all over two a"**
> M — Minus b
> P — Plus or minus
> R — Root of b² − 4ac
> O — Over 2a
> *Why it sticks:* Sing it like a nursery rhyme to the tune of "Twinkle Twinkle".

### 4.4 Nature of roots from the discriminant

**Definition.** The **discriminant** D = b² − 4ac decides whether roots are real and distinct, real and equal, or not real.

**Key facts**
1. D > 0: two distinct real roots
2. D = 0: two equal real roots, x = −b/2a
3. D < 0: no real roots

**Rules**
- D = b² − 4ac

**Worked example.** kx² − 6x + 1 = 0 has equal roots.
D = 36 − 4k = 0 → k = 9.

**Common errors**
- Applying the test before writing the equation in standard form
- D = b² − 4ac with sign slip on c

> **🧠 Mnemonic — Discriminant cases**
> **Positive-Zero-Negative = Two-One-None**
> P — Positive: Two roots
> Z — Zero: one repeated root
> N — Negative: No real roots
> *Why it sticks:* 2-1-0 for >, =, <.

### 4.5 Applications

**Definition.** Word problems (area, consecutive numbers, speed-time, ages) reduced to a quadratic equation.

**Key facts**
1. Form the equation from the conditions
2. Solve
3. Reject negative or impractical roots (length, age, time)
4. State units

**Rules**
- Time = distance/speed; area of rectangle = l × b

**Worked example.** Two consecutive positive integers have product 306.
x(x+1) = 306 → x² + x − 306 = 0 → (x+18)(x−17) = 0 → x = 17 (reject −18). Numbers 17, 18.

**Common errors**
- Keeping a negative length
- Forgetting to answer the actual question asked

## Unit 5 — Arithmetic Progressions

### 5.1 nth term

**Definition.** An **arithmetic progression (AP)** is a list in which each term is obtained by adding a fixed number d (common difference) to the previous one.

**Key facts**
1. d = aₙ₊₁ − aₙ
2. d > 0 increasing, d < 0 decreasing, d = 0 constant
3. nth term from the last term: l − (n−1)d

**Rules**
- aₙ = a + (n − 1)d, where a = first term, d = common difference, n = number of terms

**Worked example.** 10th term of 2, 7, 12, ….
a=2, d=5: a₁₀ = 2 + 9×5 = 47.

**Common errors**
- Using n·d instead of (n−1)d
- Finding d as aₙ − aₙ₊₁

### 5.2 Sum of the first n terms

**Definition.** The sum of the first n terms of an AP is Sₙ.

**Key facts**
1. When last term l known, Sₙ = n(a + l)/2
2. aₙ = Sₙ − Sₙ₋₁
3. Sum of first n natural numbers = n(n+1)/2

**Rules**
- Sₙ = (n/2)[2a + (n−1)d]
- Sₙ = (n/2)(a + l)

**Worked example.** Sum of 1, 4, 7, … 10 terms.
a=1, d=3: S₁₀ = 5[2 + 27] = 145.

**Common errors**
- Writing n(2a + (n−1)d) without the ½
- Using wrong n when the last term is given (find n first)

> **🧠 Mnemonic — Sum formula**
> **"n by 2 into 2a plus n-minus-1 d"**
> N — n/2 outside
> T — Two-a
> N1 — plus (n−1)d inside
> *Why it sticks:* Half of n times [twice the first plus (n−1) steps].

### 5.3 Applications

**Definition.** Problems on savings, seating rows, instalments, stacks etc. modelled as APs.

**Key facts**
1. Identify a, d, n
2. Choose aₙ or Sₙ
3. Check n is a positive integer

**Rules**
- aₙ = a + (n−1)d
- Sₙ = (n/2)[2a+(n−1)d]

**Worked example.** Rows of seats: 20, 22, 24, … 30 rows. Total seats?
S₃₀ = 15[40 + 29×2] = 15×98 = 1470.

**Common errors**
- Treating n as non-integer and accepting it
- Mixing instalments with interest

## Unit 6 — Triangles

### 6.1 Similar figures

**Definition.** Two figures of the same shape (not necessarily same size) are **similar**; polygons are similar if corresponding angles are equal and corresponding sides proportional.

**Key facts**
1. All circles are similar; all squares are similar
2. Congruent figures are similar, not conversely
3. Corresponding sides in the same ratio (scale factor)

**Rules**
- Similar ⇔ equal angles and sides in the same ratio

**Worked example.** Triangles with sides 3,4,5 and 6,8,10 are similar with scale 2.

**Common errors**
- Thinking equal angles suffice for polygons other than triangles (rectangles)
- Mismatched correspondence of vertices

### 6.2 Criteria for similarity — AAA, SSS, SAS

**Definition.** Two triangles are similar if (AAA) angles equal, (SSS) sides proportional, or (SAS) one angle equal and the sides including it proportional.

**Key facts**
1. AA is enough (third angle follows)
2. SSS: all three side ratios equal
3. SAS: included angle equal

**Rules**
- AAA (AA)
- SSS
- SAS

**Worked example.** ΔABC ~ ΔPQR if AB/PQ = AC/PR and ∠A = ∠P (SAS).

**Common errors**
- SAS with non-included angle
- Writing similarity with vertices in wrong order

> **🧠 Mnemonic — Similarity criteria**
> **AAA-SSS-SAS**
> A — Angles all equal
> S — Sides all proportional
> S2 — Side-Angle-Side (included) proportional
> *Why it sticks:* Three letters, three tests.

### 6.3 Areas of similar triangles

**Definition.** The ratio of areas of two similar triangles equals the square of the ratio of corresponding sides.

**Key facts**
1. Also equals square of ratio of altitudes or medians
2. Perimeters are in the ratio of sides

**Rules**
- ar(ΔABC)/ar(ΔPQR) = (AB/PQ)² = (BC/QR)² = (CA/RP)²

**Worked example.** Sides 4 and 6: area ratio = (4/6)² = 4/9.

**Common errors**
- Using the side ratio itself as the area ratio

### 6.4 Pythagoras theorem and its converse

**Definition.** In a right triangle the square on the hypotenuse equals the sum of squares on the other two sides; the **converse** states that if a² + b² = c² the angle opposite c is a right angle.

**Key facts**
1. Proved using similar triangles from the altitude to the hypotenuse
2. Triples 3-4-5, 5-12-13, 8-15-17, 7-24-25

**Rules**
- AC² = AB² + BC² (right angle at B)

**Worked example.** Ladder 13 m reaches 12 m on a wall.
Base² = 169 − 144 = 25; base 5 m.

**Common errors**
- Treating a non-right triangle with the formula
- Adding sides without squaring

> **🧠 Mnemonic — Pythagorean triples**
> **3-4-5, 5-12-13, 8-15-17, 7-24-25**
> T — 3,4,5
> F — 5,12,13
> E — 8,15,17
> S — 7,24,25
> *Why it sticks:* "Three-four-five, Five-twelve-thirteen, Eight-fifteen-seventeen, Seven-twenty-four-twenty-five" counting upwards.

### 6.5 The Basic Proportionality (Thales) theorem

**Definition.** If a line is drawn parallel to one side of a triangle, intersecting the other two sides, it divides them in the same ratio.

**Key facts**
1. Converse also true
2. Midpoint theorem is the special case with ratio 1:1

**Rules**
- In ΔABC, DE ∥ BC ⇒ AD/DB = AE/EC

**Worked example.** AD = 2, DB = 3, AE = 4; find EC.
2/3 = 4/EC → EC = 6.

**Common errors**
- Writing AD/AB = AE/EC (mixed ratio)
- Using it without parallelism

## Unit 7 — Coordinate Geometry

### 7.1 Distance formula

**Definition.** Distance between P(x₁, y₁) and Q(x₂, y₂).

**Key facts**
1. Distance from origin = √(x² + y²)
2. Used to test collinearity, shape of triangles, equal distances

**Rules**
- PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]

**Worked example.** A(2,3), B(6,6).
AB = √(16 + 9) = 5.

**Common errors**
- Not squaring negatives properly
- Forgetting the root

### 7.2 Section formula

**Definition.** Coordinates of the point dividing the segment joining (x₁,y₁) and (x₂,y₂) internally in ratio m : n.

**Key facts**
1. Ratio m:n means m goes with the second point's coordinates
2. Centroid = average of vertices

**Rules**
- P = ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n))

**Worked example.** Divide (1,2),(7,8) in 1:2.
x = (7+2)/3 = 3; y = (8+4)/3 = 4. P(3,4).

**Common errors**
- Swapping m and n

### 7.3 Midpoint

**Definition.** The point dividing a segment in ratio 1 : 1.

**Key facts**
1. Special case of the section formula
2. Diagonals of a parallelogram bisect each other

**Rules**
- M = ((x₁+x₂)/2, (y₁+y₂)/2)

**Worked example.** Midpoint of (−2,4) and (6,10) = (2, 7).

**Common errors**
- Subtracting instead of adding

### 7.4 Area of a triangle from coordinates

**Definition.** Area of a triangle with vertices (x₁,y₁),(x₂,y₂),(x₃,y₃).

**Key facts**
1. Area zero ⇔ points collinear
2. Take modulus (area positive)

**Rules**
- Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|

**Worked example.** (0,0),(4,0),(0,3): ½|0 + 4(3−0) + 0| = 6.

**Common errors**
- Omitting modulus and giving a negative area
- Mixing order of subtraction

## Unit 8 — Introduction to Trigonometry

### 8.1 Trigonometric ratios

**Definition.** For an acute angle θ in a right triangle: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent, and their reciprocals cosec, sec, cot.

**Key facts**
1. tan θ = sin θ/cos θ
2. cot θ = 1/tan θ
3. Ratios depend only on the angle, not the triangle size
4. sin and cos never exceed 1

**Rules**
- sin = P/H; cos = B/H; tan = P/B

**Worked example.** If sin A = 3/5, find cos A, tan A.
B = √(25−9) = 4: cos A = 4/5, tan A = 3/4.

**Common errors**
- Mixing opposite with adjacent relative to the wrong angle

> **🧠 Mnemonic — Trig ratios**
> **SOH-CAH-TOA**
> S — Sin = Opposite/Hypotenuse
> C — Cos = Adjacent/Hypotenuse
> T — Tan = Opposite/Adjacent
> *Why it sticks:* Standard worldwide trigger; Hindi hook "Pandit Badri Prasad Har Har Bole" (P/H, B/H, P/B).

### 8.2 Ratios of specific angles 0°, 30°, 45°, 60°, 90°

**Definition.** Fixed values of ratios at the standard angles.

**Key facts**
1. sin runs 0, ½, 1/√2, √3/2, 1
2. cos is sin reversed
3. tan 90° and cot 0° are undefined

**Rules**
- sin θ = √0/2, √1/2, √2/2, √3/2, √4/2 for 0°,30°,45°,60°,90°
- cos θ is the same list reversed
- tan = sin/cos

**Worked example.** sin 30° + cos 60° = ½ + ½ = 1.

**Common errors**
- Writing tan 90° = ∞ as an answer without "undefined"
- Swapping sin 30° and sin 60°

> **🧠 Mnemonic — Table of sin values**
> **"√0, √1, √2, √3, √4 over 2"**
> Z — 0°: √0/2
> T — 30°: √1/2
> F — 45°: √2/2
> S — 60°: √3/2
> N — 90°: √4/2
> *Why it sticks:* Counting root numbers 0 to 4, all over 2.

### 8.3 Ratios of complementary angles

**Definition.** Angles whose sum is 90°. Ratio of an angle equals the co-ratio of its complement.

**Key facts**
1. sin(90°−θ) = cos θ
2. cos(90°−θ) = sin θ
3. tan(90°−θ) = cot θ
4. sec(90°−θ) = cosec θ

**Rules**
- sin(90°−A) = cos A etc.

**Worked example.** sin 65°/cos 25° = cos 25°/cos 25° = 1.

**Common errors**
- Applying to supplementary angles
- Using 180° − A instead of 90° − A

### 8.4 Trigonometric identities

**Definition.** Equations true for all angles for which the ratios are defined.

**Key facts**
1. Derived from Pythagoras
2. Divide the first by cos² or sin² to get the other two

**Rules**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ

**Worked example.** Prove (1 − cos²A)(1 + cot²A) = 1.
sin²A × cosec²A = 1.

**Common errors**
- Writing sin²θ as sin θ²
- Cancelling terms across a sum

> **🧠 Mnemonic — Three identities**
> **"One sin-cos, tan-sec, cot-cosec"**
> S — sin² + cos² = 1
> T — 1 + tan² = sec²
> C — 1 + cot² = cosec²
> *Why it sticks:* Squares of the "co-pairs" always add 1 to the other.

## Unit 9 — Some Applications of Trigonometry

### 9.1 Heights and distances

**Definition.** Using trigonometric ratios of right triangles to find inaccessible heights and distances.

**Key facts**
1. Draw a clear right-triangle figure
2. Choose the ratio that links known and unknown
3. tan 45° = 1 simplifies many problems
4. Use √3 = 1.732 when told

**Rules**
- tan θ = height/distance

**Worked example.** Tower seen at 60° from 30 m.
h = 30 tan 60° = 30√3 ≈ 51.96 m.

**Common errors**
- Measuring angle from the vertical
- Wrong ratio selection

### 9.2 Angle of elevation and depression

**Definition.** **Angle of elevation**: angle between the horizontal and line of sight upward. **Angle of depression**: angle below the horizontal to an object below.

**Key facts**
1. Elevation from the lower point = depression from the upper point (alternate angles)
2. Both measured from the horizontal

**Rules**
- Alternate interior angles are equal

**Worked example.** From a 10 m building top, a car is at depression 30°. Distance = 10/tan 30° = 10√3 m.

**Common errors**
- Taking angle of depression as measured from the vertical wall

## Unit 10 — Circles

### 10.1 Tangent to a circle

**Definition.** A **tangent** is a line touching the circle at exactly one point (point of contact); a secant meets it at two points.

**Key facts**
1. Tangent is perpendicular to the radius at the point of contact
2. At a point on a circle there is exactly one tangent
3. A circle has infinitely many tangents

**Rules**
- OP ⊥ tangent at P

**Worked example.** Tangent PQ at P, O centre, ∠OQP = 30°, find ∠POQ.
∠OPQ = 90°, so ∠POQ = 60°.

**Common errors**
- Confusing tangent with chord or secant
- Forgetting the 90° at contact

### 10.2 Number of tangents from a point

**Definition.** Number of tangents depends on the position of the point relative to the circle.

**Key facts**
1. Point inside: 0 tangents
2. On the circle: 1 tangent
3. Outside: 2 tangents

**Rules**
- Inside 0, on 1, outside 2

**Worked example.** A point 5 cm from centre of a circle of radius 3 cm has two tangents.

**Common errors**
- Saying 2 tangents from a point on the circle

> **🧠 Mnemonic — Tangent count**
> **0-1-2**
> I — Inside: 0
> O — On: 1
> O2 — Outside: 2
> *Why it sticks:* Inside, On, Out: zero, one, two.

### 10.3 Length of tangents from an external point

**Definition.** The lengths of the two tangents drawn from an external point to a circle are equal.

**Key facts**
1. Tangents subtend equal angles at the centre
2. Line joining the point to the centre bisects the angle between tangents

**Rules**
- PA = PB; PA² = OP² − r²

**Worked example.** OP = 13, r = 5.
PA = √(169−25) = 12.

**Common errors**
- Using OP = PA + r
- Forgetting the right angle at A

## Unit 11 — Constructions

### 11.1 Division of a line segment in a given ratio

**Definition.** Dividing AB internally in ratio m : n using a ray at an acute angle.

**Key facts**
1. Draw ray AX at an acute angle
2. Mark m+n equal arcs
3. Join last point to B and draw parallel through the m-th point (basic proportionality theorem)

**Rules**
- Parallel through the m-th point meets AB at the required point

**Worked example.** Divide 7 cm in 3 : 2.
Mark 5 equal points on AX; join A₅B; draw A₃C ∥ A₅B meeting AB at C; AC : CB = 3 : 2.

**Common errors**
- Using m and n arcs not m+n
- Drawing a non-parallel line

### 11.2 Construction of similar triangles to a given scale factor

**Definition.** Constructing a triangle similar to a given one with sides in ratio m/n.

**Key facts**
1. Scale factor < 1 (reduce) or > 1 (enlarge)
2. Draw base, divide it using a ray, copy angles with parallels

**Rules**
- Steps: draw ΔABC; ray at B; mark max(m,n) points; join; draw parallels

**Worked example.** Scale 3/4: mark 4 points on ray BX; join B₄C; draw B₃C′ ∥ B₄C; then C′A′ ∥ CA. ΔA′BC′ ~ ΔABC with ratio 3/4.

**Common errors**
- Confusing scale factor with ratio of areas
- Not marking required number of points

### 11.3 Construction of tangents to a circle

**Definition.** Tangents from an external point P to a circle centre O.

**Key facts**
1. Bisect OP to get M
2. Draw circle with diameter OP
3. It meets the given circle at A and B
4. PA, PB are tangents (angle in a semicircle = 90°)

**Rules**
- ∠OAP = 90° (semicircle)

**Worked example.** P 7 cm from O, r = 3.5: construct as above and measure tangent length √(49 − 12.25) ≈ 6.06 cm.

**Common errors**
- Not drawing the perpendicular bisector accurately
- Misusing a compass radius

## Unit 12 — Areas Related to Circles

### 12.1 Perimeter and area of a circle

**Definition.** Circumference is the perimeter of the circle; area is the region enclosed.

**Key facts**
1. π ≈ 22/7 or 3.14 as told
2. Diameter = 2r

**Rules**
- C = 2πr
- A = πr²

**Worked example.** r = 7 cm. C = 44 cm; A = 154 cm².

**Common errors**
- Using diameter in A = πr²
- Mixing units

### 12.2 Areas of sectors and segments

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and the arc.

**Key facts**
1. Minor and major sectors
2. Segment area = sector area − triangle area
3. For θ = 90°, triangle area = ½r²

**Rules**
- Sector area = (θ/360) × πr²
- Arc length = (θ/360) × 2πr
- Segment = sector − ΔOAB

**Worked example.** r = 14, θ = 90°. Sector = ¼ × 22/7 × 196 = 154 cm²; triangle = ½×14×14 = 98; segment = 56 cm².

**Common errors**
- Subtracting triangle for a sector
- Using radians

### 12.3 Areas of combinations of plane figures

**Definition.** Regions made by combining or subtracting squares, rectangles, triangles and circle parts.

**Key facts**
1. Break into known shapes
2. Add or subtract areas
3. Shaded area = outer − inner

**Rules**
- Total = sum of parts; shaded = whole − unshaded

**Worked example.** Square of side 14 with an inscribed circle.
Shaded = 196 − 154 = 42 cm².

**Common errors**
- Forgetting to subtract overlapping region

## Unit 13 — Surface Areas and Volumes

### 13.1 Surface area and volume of combinations of cube, cuboid, cylinder, cone, sphere, hemisphere and frustum of a cone

**Definition.** Formulas for solids and their combinations; total surface area of a combination is the sum of exposed surfaces.

**Key facts**
1. Joined faces are not counted
2. Frustum has two circular ends
3. Slant height l = √(h² + r²)

**Rules**
- Cube: 6a², a³
- Cuboid: 2(lb+bh+hl), lbh
- Cylinder: 2πr(r+h), πr²h
- Cone: πr(r+l), ⅓πr²h
- Sphere: 4πr², 4⁄3πr³
- Hemisphere: 3πr², ⅔πr³
- Frustum: V = ⅓πh(r₁²+r₂²+r₁r₂), CSA = πl(r₁+r₂), l = √(h²+(r₁−r₂)²)

**Worked example.** A cone on a hemisphere, r = 7, cone height 24.
l = 25; CSA = πrl + 2πr² = 22×25 + 2×154 = 550 + 308 = 858 cm².

**Common errors**
- Counting the common circular face
- Using h instead of l for CSA of cone

> **🧠 Mnemonic — Solid formulas**
> **"Cube-Cuboid-Cylinder-Cone-Sphere-Hemisphere" ladder**
> C — Cylinder 2πrh
> N — Cone πrl
> S — Sphere 4πr²
> H — Hemisphere 2πr² (curved)
> *Why it sticks:* Sphere 4πr²; half of it is hemisphere 2πr²; cone is a third of the cylinder in volume.

### 13.2 Conversion of one solid into another

**Definition.** Reshaping (melting, recasting) a solid into another keeps the **volume** constant.

**Key facts**
1. Volume is conserved, surface area is not
2. Number of small pieces = volume of big / volume of small

**Rules**
- V(original) = V(new) (or n × V(small))

**Worked example.** Sphere radius 3 cm melted into small spheres radius 1 cm. n = 27.

**Common errors**
- Equating surface areas
- Ignoring wastage when told

## Unit 14 — Statistics and Probability

### 14.1 Mean, median and mode of grouped data

**Definition.** **Mean** is average; **median** is the middle value; **mode** is the most frequent.

**Key facts**
1. Mean: direct, assumed-mean, step-deviation
2. Median needs cumulative frequency
3. Mode uses modal class

**Rules**
- Mean = Σfx/Σf
- Median = l + [(n/2 − cf)/f] × h
- Mode = l + [(f₁−f₀)/(2f₁−f₀−f₂)] × h
- 3 Median = Mode + 2 Mean

**Worked example.** Classes 0–10 (f=2), 10–20 (f=3), 20–30 (f=5); n = 10, n/2 = 5.
cf: 2, 5, 10, so median class is 10–20 (first cf ≥ 5), l = 10, cf before = 2, f = 3, h = 10.
Median = 10 + [(5 − 2)/3] × 10 = 20.

**Common errors**
- Using class marks incorrectly
- Using the wrong class for median

> **🧠 Mnemonic — Statistics measures**
> **Mean-Median-Mode: "Mode = 3 Median − 2 Mean"**
> M — Mean
> M2 — Median
> M3 — Mode
> *Why it sticks:* A relation to check calculations.

### 14.2 Cumulative frequency

**Definition.** Running total of frequencies up to each class limit.

**Key facts**
1. Less-than type and more-than type
2. Last cumulative frequency = n

**Rules**
- cf = f₁ + f₂ + …

**Worked example.** Frequencies 3,5,7: cf = 3, 8, 15.

**Common errors**
- Adding wrong classes

### 14.3 Ogive

**Definition.** A graph of cumulative frequency against upper (less than) or lower (more than) class limits.

**Key facts**
1. Median = x-coordinate where cf = n/2
2. Intersection of two ogives gives median

**Rules**
- Plot (upper limit, cf)

**Worked example.** Plot less-than ogive and read at n/2 = 7.5 to find median.

**Common errors**
- Plotting at class marks

### 14.4 Classical (theoretical) probability

**Definition.** Probability of an event E is the ratio of favourable outcomes to total equally likely outcomes.

**Key facts**
1. 0 ≤ P(E) ≤ 1
2. Sure event = 1, impossible = 0
3. P(E) + P(not E) = 1
4. A die has 6 outcomes, a pack of cards 52 (4 suits, 26 red)

**Rules**
- P(E) = favourable / total

**Worked example.** Prime on a die: 2,3,5 → 3/6 = 1/2.

**Common errors**
- Probability above 1
- Treating outcomes as equally likely when they aren't

> **🧠 Mnemonic — Cards**
> **52 = 4×13**
> S — Spades 13
> H — Hearts 13
> D — Diamonds 13
> C — Clubs 13
> *Why it sticks:* Red = hearts+diamonds; Black = spades+clubs.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Steps of Euclid's algorithm | DRQR-stop | D=Divide larger by smaller; R=take the Remainder; Q=turn the old divisor into the new dividend (repeat); R=Remainder zero? stop, the last divisor is HCF |
| 2 | HCF vs LCM from prime powers | Few-Small, All-Great | H=HCF: common primes only; S=with the Smallest power; L=LCM: all primes; G=with the Greatest power |
| 3 | Terminating test | 2-5 only | T=Terminates; 2=denominator has factor 2; 5=and/or factor 5; O=Only these, nothing else |
| 4 | Sum and product of zeroes | Minus-B-A, C-A | S=Sum = −b/a; P=Product = c/a |
| 5 | Cases of ratio test | Different-Parallel-Same | D=Different ratios a/b: Distinct solution (intersect); P=Partly equal (a/a=b/b ≠ c/c): Parallel, none; S=Same all three: Same line, infinite |
| 6 | Quadratic formula by rhyme | "Minus b, plus-or-minus root of b-square minus four a c, all over two a" | M=Minus b; P=Plus or minus; R=Root of b² − 4ac; O=Over 2a |
| 7 | Discriminant cases | Positive-Zero-Negative = Two-One-None | P=Positive: Two roots; Z=Zero: one repeated root; N=Negative: No real roots |
| 8 | Sum formula | "n by 2 into 2a plus n-minus-1 d" | N=n/2 outside; T=Two-a; N1=plus (n−1)d inside |
| 9 | Similarity criteria | AAA-SSS-SAS | A=Angles all equal; S=Sides all proportional; S2=Side-Angle-Side (included) proportional |
| 10 | Pythagorean triples | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | T=3,4,5; F=5,12,13; E=8,15,17; S=7,24,25 |
| 11 | Trig ratios | SOH-CAH-TOA | S=Sin = Opposite/Hypotenuse; C=Cos = Adjacent/Hypotenuse; T=Tan = Opposite/Adjacent |
| 12 | Table of sin values | "√0, √1, √2, √3, √4 over 2" | Z=0°: √0/2; T=30°: √1/2; F=45°: √2/2; S=60°: √3/2; N=90°: √4/2 |
| 13 | Three identities | "One sin-cos, tan-sec, cot-cosec" | S=sin² + cos² = 1; T=1 + tan² = sec²; C=1 + cot² = cosec² |
| 14 | Tangent count | 0-1-2 | I=Inside: 0; O=On: 1; O2=Outside: 2 |
| 15 | Solid formulas | "Cube-Cuboid-Cylinder-Cone-Sphere-Hemisphere" ladder | C=Cylinder 2πrh; N=Cone πrl; S=Sphere 4πr²; H=Hemisphere 2πr² (curved) |
| 16 | Statistics measures | Mean-Median-Mode: "Mode = 3 Median − 2 Mean" | M=Mean; M2=Median; M3=Mode |
| 17 | Cards | 52 = 4×13 | S=Spades 13; H=Hearts 13; D=Diamonds 13; C=Clubs 13 |

---

## Sources

- GSSTB Standard 10 Mathematics (Gujarati/English medium)
- NCERT Mathematics, Class X (reference for standard content)
- Parent syllabus: `01-School/Class-10/State/GJ-Gujarat/GJ_Class-10.md` §3.1
