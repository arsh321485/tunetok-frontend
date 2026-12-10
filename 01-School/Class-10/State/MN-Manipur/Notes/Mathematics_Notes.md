---
notes_for: school|MN|Class-10
board: BSEM (Board of Secondary Education, Manipur)
level: Class 10 (Secondary / HSLC)
subject: Mathematics
textbook: Mathematics — Textbook for Class X (NCERT), plus BSEM material for Unit 7
session: 2026-27
mnemonic_count: 27
last_written: 2026-10-08
---

# Manipur (BSEM) Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../MN_Class-10.md` §3.1 · Textbook: NCERT Mathematics for Class X · HSLC: Theory 90 + Practical 10*

## How to use these notes

The seven units follow BSEM's grouped blueprint; each named sub-topic has its own heading. Every section gives Definition, Key facts, Rules, a worked example, common errors and (where there is a list or sequence) a 🧠 mnemonic. All mnemonics are collected in the Master List at the end.

---

## Unit 1 — Number System, Polynomials and Factorisation (14 marks)

### 1.1 Euclid's division lemma and algorithm

**Definition.** **Euclid's division lemma:** for positive integers a and b there exist unique whole numbers q and r with a = bq + r, 0 ≤ r < b. **Euclid's algorithm** repeatedly applies the lemma; the last non-zero remainder is HCF(a, b).

**Key facts**
1. a = dividend, b = divisor, q = quotient, r = remainder.
2. The algorithm stops when r = 0; the divisor at that step is the HCF.
3. Also used to show that every odd integer is of form 2q+1, and squares are of form 3m or 3m+1.

**Rules**
- HCF(a, b) = HCF(b, r) where a = bq + r.

**Worked example.** Find HCF(135, 225).
225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. So HCF = 45.

**Common errors**
- Dividing the smaller number by the larger first (always start with the larger as dividend).
- Taking the last remainder as 0 instead of the last divisor.

> **🧠 Mnemonic — Division lemma form**
> **"Dividend = Divisor × Quotient + Remainder"**
> a — dividend; b — divisor; q — quotient; r — remainder (r < b)
> *Why it sticks:* it is exactly how you check any long division.

### 1.2 The fundamental theorem of arithmetic

**Definition.** **Fundamental Theorem of Arithmetic:** every composite number can be expressed as a product of primes, and this factorisation is unique apart from the order of the primes.

**Key facts**
1. Primes are the "building blocks" of integers greater than 1.
2. 1 is neither prime nor composite.
3. A number ending in 0 has both 2 and 5 among its prime factors, so 4ⁿ can never end in 0.

**Rules**
- Prime factorisation of 7007 = 7² × 11 × 13 style: write as a product of prime powers.

**Worked example.** Factorise 3825: 3825 = 5 × 765 = 5 × 5 × 153 = 5² × 3² × 17.

**Common errors**
- Stopping at a composite factor.
- Treating 1 as a prime.

> **🧠 Mnemonic — Small primes**
> **"2, 3, 5, 7, 11, 13, 17, 19, 23, 29"**
> Read in order; memorise the primes below 30 as one chant.
> *Why it sticks:* ten primes you need constantly in factor trees.

### 1.3 HCF and LCM

**Definition.** **HCF** is the greatest number dividing both numbers; **LCM** is the least number divisible by both.

**Key facts**
1. By prime factorisation: HCF = product of smallest power of each common prime; LCM = product of greatest power of each prime present.
2. For two positive integers a and b: **HCF(a,b) × LCM(a,b) = a × b**.
3. The product formula does not hold for three numbers.

**Rules**
- LCM = (a × b) / HCF.

**Worked example.** 96 = 2⁵ × 3, 404 = 2² × 101. HCF = 2² = 4; LCM = 2⁵ × 3 × 101 = 9696. Check: 4 × 9696 = 38784 = 96 × 404 ✓.

**Common errors**
- Using the largest power for HCF (it is the smallest) or smallest for LCM.
- Applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF vs LCM powers**
> **"HCF = Highest of the Common, Fewest powers; LCM = Largest powers of Everything"**
> HCF — common primes, smaller (lowest) power
> LCM — all primes, greater (highest) power
> *Why it sticks:* HCF shrinks (lowest), LCM grows (highest).

### 1.4 Revisiting irrational numbers

**Definition.** An **irrational number** cannot be written as p/q (q ≠ 0, p and q integers). Rational numbers can.

**Key facts**
1. If a prime p divides a², then p divides a.
2. √2, √3, √5 are irrational (proved by contradiction).
3. Sum, difference, product, quotient of a non-zero rational and an irrational is irrational.
4. The sum of two irrationals may be rational, e.g. (2+√3) + (2−√3) = 4.

**Rules**
- Proof pattern: assume √p = a/b in lowest terms ⇒ a² = p b² ⇒ p | a ⇒ p | b, contradicting "lowest terms".

**Worked example.** Prove 3 + 2√5 is irrational. Suppose 3 + 2√5 = r (rational). Then √5 = (r−3)/2 is rational, contradicting the irrationality of √5.

**Common errors**
- Writing "assume irrational" instead of "assume rational" at the start.
- Forgetting "a/b in lowest terms (co-prime)".

> **🧠 Mnemonic — Irrationality proof steps**
> **"A-C-C-C: Assume, Conclude, Contradict, Close"**
> A — Assume √p is rational = a/b, co-prime
> C — Conclude p divides a, then p divides b
> C — Contradiction with co-primality
> C — Close: so √p is irrational
> *Why it sticks:* four fixed steps you can rehearse for every such proof.

### 1.5 Decimal expansions of rationals

**Definition.** A rational p/q (lowest terms) has either a **terminating** or a **non-terminating repeating** decimal expansion.

**Key facts**
1. Terminating iff the prime factorisation of q is of form 2ᵐ5ⁿ.
2. Otherwise non-terminating repeating.
3. Irrationals have non-terminating non-repeating expansions.

**Worked example.** 13/3125: 3125 = 5⁵ ⇒ terminating. 17/6: 6 = 2×3 has factor 3 ⇒ non-terminating repeating.

**Common errors**
- Testing q before reducing p/q to lowest terms (e.g. 21/35 reduces to 3/5, terminating).

> **🧠 Mnemonic — Terminating test**
> **"Two-Five Terminates"**
> Denominator only 2s and 5s (after reducing) → terminates; any other prime → repeats.
> *Why it sticks:* 2 and 5 are the prime factors of 10, our base.

### 1.6 Zeroes of a polynomial

**Definition.** A **zero** of polynomial p(x) is a real number k with p(k) = 0. Geometrically, it is where the graph of y = p(x) meets the x-axis.

**Key facts**
1. A linear polynomial has 1 zero, quadratic at most 2, cubic at most 3; degree n has at most n zeroes.
2. A quadratic graph is a parabola: opens up if a > 0, down if a < 0.
3. Parabola cuts x-axis at 2, 1 or 0 points ⇒ 2, 1 (equal) or no real zeroes.

**Worked example.** Zeroes of x² − 5x + 6: (x−2)(x−3) = 0 ⇒ 2 and 3.

**Common errors**
- Confusing "value of the polynomial" with "zero of the polynomial".
- Sign errors: zero of (x+3) is −3.

### 1.7 Relationship between zeroes and coefficients

**Definition.** For ax² + bx + c with zeroes α, β, the sum and product of zeroes are tied to coefficients.

**Key facts**
1. α + β = −b/a
2. αβ = c/a
3. Quadratic with given sum S and product P: x² − Sx + P.
4. Cubic ax³+bx²+cx+d: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a.

**Worked example.** Quadratic with zeroes 3 and −2: S = 1, P = −6 ⇒ x² − x − 6.
For 2x² − 8x + 6: sum = 8/2 = 4, product = 6/2 = 3 (zeroes 1 and 3 ✓).

**Common errors**
- Dropping the minus sign in −b/a.
- Forgetting to divide by a.

> **🧠 Mnemonic — Zeroes and coefficients (quadratic and cubic)**
> **"Minus-B over A, C over A"; cubic: "−b/a, c/a, −d/a" (alternating signs)**
> Sum of zeroes — −b/a
> Product (two at a time, cubic) — c/a
> Product of all three — −d/a
> *Why it sticks:* the signs alternate − + − just as the coefficients b, c, d are taken in turn.

### 1.8 Division algorithm for polynomials

**Definition.** For polynomials p(x) and g(x) ≠ 0 there exist q(x), r(x) with p(x) = g(x)·q(x) + r(x), where r(x) = 0 or deg r < deg g.

**Key facts**
1. Arrange both in descending powers; divide leading terms repeatedly.
2. If r(x) = 0, g(x) is a factor of p(x).
3. Used to find the other zeroes when some zeroes are given.

**Worked example.** Divide x³ − 3x² + 5x − 3 by x² − 2: 
x³ − 3x² + 5x − 3 = (x² − 2)(x − 3) + (7x − 9). Quotient x − 3, remainder 7x − 9.

**Common errors**
- Not inserting zero-coefficient terms (e.g. 0x) to keep columns aligned.
- Stopping while deg(remainder) ≥ deg(divisor).

### 1.9 Factorisation

**Definition.** **Factorisation** writes a polynomial as a product of lower-degree polynomials.

**Key facts**
1. Methods: common factor, grouping, splitting the middle term, identities, and Factor Theorem.
2. **Factor Theorem:** (x − a) is a factor of p(x) iff p(a) = 0.
3. **Remainder Theorem:** remainder on dividing p(x) by (x − a) is p(a).
4. Identities: (a±b)² = a²±2ab+b²; a²−b² = (a+b)(a−b); a³+b³ = (a+b)(a²−ab+b²); a³−b³ = (a−b)(a²+ab+b²).

**Rules**
- Split the middle term of ax²+bx+c into two terms whose product is ac and sum is b.

**Worked example.** Factorise 6x² + 5x − 6: ac = −36, find 9 and −4. 6x² + 9x − 4x − 6 = 3x(2x+3) − 2(2x+3) = (2x+3)(3x−2).
Factorise x³ − 6x² + 11x − 6: p(1) = 0 ⇒ (x−1) factor; quotient x² − 5x + 6 = (x−2)(x−3).

**Common errors**
- Writing (x − a) as a factor when p(−a) = 0 (sign slip).
- Dropping a common factor.

> **🧠 Mnemonic — Cube identities sign pattern**
> **"SOAP"**
> S — Same sign as the middle of the binomial
> O — Opposite sign in the trinomial middle term
> A — Always positive last term
> P — (applies to a³±b³ = (a±b)(a² ∓ ab + b²))
> *Why it sticks:* Same, Opposite, Always Positive gives the three signs in order.

---

## Unit 2 — Pair of Linear Equations, Quadratic Equations and Arithmetic Progression (14 marks)

### 2.1 Graphical method

**Definition.** A **pair of linear equations** a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 is solved graphically by plotting both lines; the solution is their point of intersection.

**Key facts**
1. Intersecting lines: one unique solution (consistent).
2. Coincident lines: infinitely many solutions (consistent, dependent).
3. Parallel lines: no solution (inconsistent).

**Worked example.** x + y = 5, x − y = 1: points (0,5),(5,0) and (1,0),(3,2); lines meet at (3, 2).

**Common errors**
- Taking too few points or an inaccurate scale.
- Reading the intersection loosely; verify in both equations.

### 2.2 Substitution method

**Definition.** Express one variable from one equation, substitute into the other, solve, back-substitute.

**Worked example.** x + y = 14, x − y = 4: x = 14 − y ⇒ 14 − y − y = 4 ⇒ y = 5, x = 9.

**Common errors**
- Substituting back into the same equation used to derive the expression (gives 0=0).
- Sign errors when moving terms.

### 2.3 Elimination method

**Definition.** Multiply equations to equalise the coefficient of one variable, then add or subtract to eliminate it.

**Worked example.** 3x + 2y = 11; 2x + 3y = 4. Multiply first by 3, second by 2: 9x + 6y = 33; 4x + 6y = 8. Subtract: 5x = 25, x = 5, y = −2.

**Common errors**
- Adding when signs are the same (should subtract) and vice versa.
- Multiplying only one side of an equation.

### 2.4 Cross-multiplication method

**Definition.** For a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0:
x / (b₁c₂ − b₂c₁) = y / (c₁a₂ − c₂a₁) = 1 / (a₁b₂ − a₂b₁).

**Rules**
- Valid only if a₁b₂ − a₂b₁ ≠ 0. Equations must be in the form ax + by + c = 0 (c on the left).

**Worked example.** 2x + y − 5 = 0; 3x + 2y − 8 = 0. a₁b₂−a₂b₁ = 4−3 = 1; b₁c₂−b₂c₁ = −8+10 = 2; c₁a₂−c₂a₁ = −15+16 = 1. x = 2, y = 1.

**Common errors**
- Putting the constant on the right side.
- Sign slips in the cyclic pattern.

> **🧠 Mnemonic — Cross-multiplication cross pattern**
> **"b c – b c, c a – c a, a b – a b"**
> x numerator: b₁c₂ − b₂c₁
> y numerator: c₁a₂ − c₂a₁
> Denominator: a₁b₂ − a₂b₁
> *Why it sticks:* the letters cycle b→c→a→b in alphabetical-rotation order.

### 2.5 Consistency and the nature of solutions

**Definition.** A pair is **consistent** if it has at least one solution, **inconsistent** otherwise.

**Rules**
| Condition | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | Intersecting | Unique |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | Coincident | Infinitely many |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Parallel | None |

**Worked example.** For 2x+3y=7 and 4x+6y=14, ratios 2/4 = 3/6 = 7/14 ⇒ coincident, infinite solutions. For 3x + y = 1 and (2k−1)x + (k−1)y = 2k+1 to have no solution: 3/(2k−1) = 1/(k−1) ≠ 1/(2k+1) ⇒ 3k−3 = 2k−1 ⇒ k = 2 (and 1/(k−1) = 1 ≠ 1/5 ✓).

**Common errors**
- Mixing up which equal-ratio condition gives "none" and which gives "infinitely many".

> **🧠 Mnemonic — Nature of solutions**
> **"Not equal: One. All equal: Many. Last differs: Zero (None)"**
> a₁/a₂ ≠ b₁/b₂ — one solution
> all three ratios equal — infinitely many
> first two equal, third differs — no solution
> *Why it sticks:* count the equal ratios — 0 → One, 3 → Many, 2 → None.

### 2.6 Equations reducible to linear form

**Definition.** Equations such as 2/x + 3/y = 13 become linear after substituting p = 1/x, q = 1/y.

**Worked example.** 2/x + 3/y = 13; 5/x − 4/y = −2. Put p=1/x, q=1/y: 2p+3q=13, 5p−4q=−2 ⇒ p=2, q=3 ⇒ x=1/2, y=1/3.

**Common errors**
- Forgetting to convert back from p, q to x, y.
- Ignoring x ≠ 0 or y ≠ 0 restrictions.

### 2.7 Standard form of a quadratic equation

**Definition.** A **quadratic equation** in x is ax² + bx + c = 0, with a ≠ 0.

**Key facts**
1. Degree 2; at most two real roots.
2. (x − 2)² + 1 = 2x − 3 reduces to x² − 6x + 8 = 0 (check by expanding first).
3. Word problems (speed, area, consecutive numbers) lead to quadratic forms.

**Common errors**
- Calling x(x+1) = x² + 1 (wrong expansion) or declaring cubic forms quadratic.

### 2.8 Solution by factorisation and by completing the square

**Definition.** **Factorisation:** write ax²+bx+c as a product of linear factors and set each to zero. **Completing the square:** rewrite as (x + b/2a)² = (b² − 4ac)/4a².

**Worked example.** x² − 3x − 10 = 0 ⇒ (x−5)(x+2)=0 ⇒ x = 5, −2.
Completing square: x² + 4x − 5 = 0 ⇒ (x+2)² = 9 ⇒ x = 1, −5.

**Common errors**
- Not taking both ± roots when square-rooting.
- Adding (b/2)² on one side only.

### 2.9 The quadratic formula

**Definition.** The roots of ax² + bx + c = 0 (b² − 4ac ≥ 0) are **x = (−b ± √(b² − 4ac)) / 2a**.

**Worked example.** 2x² − 7x + 3 = 0: D = 49 − 24 = 25; x = (7 ± 5)/4 ⇒ 3 or 1/2.

**Common errors**
- Writing −b/2a ± √D only (the 2a divides the whole numerator).
- Using −b with b already negative incorrectly: for b = −7, −b = +7.

> **🧠 Mnemonic — Quadratic formula song**
> **"x equals negative b, plus or minus the square root of b-squared minus four a c, all over two a"**
> −b — negative b; ± — plus or minus; √(b²−4ac) — root of discriminant; 2a — all over two a
> *Why it sticks:* sung to a simple tune, it reads out the symbols in order.

### 2.10 The discriminant and the nature of roots

**Definition.** The **discriminant** is D = b² − 4ac.

**Rules**
| D | Roots |
|---|---|
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots, x = −b/2a |
| D < 0 | No real roots |

**Worked example.** Find k so that 2x² + kx + 3 = 0 has equal roots: k² − 24 = 0 ⇒ k = ±2√6.

**Common errors**
- Writing D = b² + 4ac or forgetting that D < 0 means no *real* roots.

> **🧠 Mnemonic — Discriminant cases**
> **"Positive = Pair, Zero = Same, Negative = Nil"**
> D > 0 — two distinct real roots
> D = 0 — two equal (same) roots
> D < 0 — no real roots
> *Why it sticks:* alliteration on P, Z/S, N pairs each sign with its outcome.

### 2.11 Applications of quadratic equations

**Definition.** Translate a word problem into ax²+bx+c=0, solve, and reject roots that are physically impossible (negative lengths/speeds/ages).

**Worked example.** The product of two consecutive positive integers is 306. x(x+1)=306 ⇒ x²+x−306=0 ⇒ (x+18)(x−17)=0 ⇒ x = 17 (reject −18). Numbers 17, 18.

**Common errors**
- Not rejecting the negative root.
- Defining variables inconsistently (e.g. speed vs time).

### 2.12 Arithmetic progressions: the nth term

**Definition.** An **AP** is a list where each term after the first is obtained by adding a fixed **common difference d**.

**Rules**
- General AP: a, a+d, a+2d, …
- **aₙ = a + (n − 1)d**; d = aₙ₊₁ − aₙ.
- Three terms a, b, c are in AP iff 2b = a + c.

**Worked example.** Find the 10th term of 2, 7, 12, …: a=2, d=5, a₁₀ = 2 + 9×5 = 47.

**Common errors**
- Using n instead of (n−1).
- Computing d = aₙ − aₙ₊₁ (sign reversed).

### 2.13 Sum of the first n terms

**Rules**
- **Sₙ = n/2 [2a + (n − 1)d]**
- **Sₙ = n/2 (a + l)** where l is the last term.
- aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of the first 22 terms of 8, 3, −2, …: a=8, d=−5, S = 11[16 + 21×(−5)] = 11 × (−89) = −979.

**Common errors**
- Using n/2(a + l) with l not the last term.
- Mishandling negative d.

> **🧠 Mnemonic — AP formulas**
> **"nth: a plus (n minus 1) d; Sum: half n, first plus last"**
> aₙ = a + (n−1)d
> Sₙ = (n/2)(a + l)
> *Why it sticks:* "average of first and last, times the count" is how Gauss summed 1 to 100.

### 2.14 Applications of arithmetic progressions

**Definition.** Problems on savings, instalments, seating, staircases and prizes that increase by a fixed amount.

**Worked example.** Rows of seats: 20 in the first row, 2 more each next row, 15 rows. S₁₅ = 15/2[40 + 14×2] = 15/2 × 68 = 510 seats.

**Common errors**
- Treating a repeating-multiplication pattern (GP) as an AP.
- Counting the wrong number of terms (e.g. from 3 to 99 step 3: n = 33).

---

## Unit 3 — Triangles, Circles and Construction (15 marks)

### 3.1 Similarity of triangles

**Definition.** Two polygons are **similar** if their corresponding angles are equal and corresponding sides are in the same ratio. Congruent figures are similar; similar figures need not be congruent.

**Key facts**
1. All circles of any radius are similar; all squares are similar; all equilateral triangles are similar.
2. Symbol: △ABC ~ △PQR, with vertices written in corresponding order.

**Worked example.** If △ABC ~ △DEF, AB = 4, DE = 6, BC = 5, then EF = 5 × 6/4 = 7.5.

**Common errors**
- Writing the similarity with vertices in the wrong order, so ratios pair the wrong sides.

### 3.2 Basic proportionality (Thales) theorem and its converse

**Definition.** **BPT (Thales):** if a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, it divides those sides in the same ratio. **Converse:** if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.

**Rules**
- In △ABC with DE ∥ BC (D on AB, E on AC): AD/DB = AE/EC.

**Worked example.** DE ∥ BC, AD = 2 cm, DB = 3 cm, AE = 4 cm ⇒ EC = 4 × 3/2 = 6 cm.

**Common errors**
- Using AD/AB = AE/EC (mixing part-to-whole with part-to-part).
- Applying BPT without the parallel condition.

> **🧠 Mnemonic — BPT ratios**
> **"Top over Bottom equals Top over Bottom"**
> AD/DB = AE/EC — upper segment over lower segment on each side
> *Why it sticks:* the apex-side piece always goes on top.

### 3.3 Criteria for similarity (AAA, SSS, SAS)

**Definition.** Triangles are similar if **AAA** (all angles equal; two suffice, as the third follows), **SSS** (sides proportional) or **SAS** (one angle equal and the including sides proportional).

**Key facts**
1. AA is enough in practice.
2. For congruence the ratio is 1.

**Worked example.** In △ABC and △PQR, AB/PQ = BC/QR = CA/RP = 2/3 ⇒ similar by SSS.

**Common errors**
- Using SSA/ASS as a criterion (not valid).
- In SAS, the equal angle must lie between the proportional sides.

> **🧠 Mnemonic — Similarity tests**
> **"AAA, SSS, SAS — Always See Similar"**
> AAA (AA) — angles equal; SSS — sides proportional; SAS — angle between proportional sides
> *Why it sticks:* the same three letters-sets as congruence, minus RHS.

### 3.4 Areas of similar triangles

**Definition.** The ratio of the areas of two similar triangles equals the **square of the ratio of their corresponding sides** (also of corresponding altitudes or medians).

**Rules**
- ar(△ABC)/ar(△PQR) = (AB/PQ)² = (BC/QR)² = (CA/RP)².

**Worked example.** Sides in ratio 3:5 ⇒ areas in ratio 9:25. If the smaller area is 18 cm², the larger is 50 cm².

**Common errors**
- Forgetting to square the ratio; using perimeters' ratio as areas' ratio.

### 3.5 The Pythagoras theorem and its converse

**Definition.** **Pythagoras:** in a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides. **Converse:** if in a triangle the square of one side equals the sum of squares of the other two, the angle opposite the first side is a right angle.

**Rules**
- AC² = AB² + BC² with right angle at B.
- Common triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).

**Worked example.** A ladder 10 m long reaches a wall at 8 m height; distance of foot from wall = √(100−64) = 6 m.

**Common errors**
- Applying it to non-right triangles; adding instead of squaring first; treating a leg as hypotenuse.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> Learn as a chant; multiples (6-8-10, etc.) also work.
> *Why it sticks:* the hypotenuse is the second-largest sum: 5 = 4+1, 13 = 12+1, 17 = 15+2, 25 = 24+1.

### 3.6 Tangent to a circle and tangent–radius perpendicularity

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point (the point of contact). A **secant** meets it at two points.

**Key facts**
1. **Theorem:** the tangent at any point of a circle is perpendicular to the radius through the point of contact.
2. Through a point on the circle there is exactly one tangent; from an external point there are exactly two; none from an interior point.
3. The perpendicular to a tangent at the point of contact passes through the centre.

**Worked example.** From a point Q, tangent length QP = 24 cm and OQ = 25 cm. Radius OP ⊥ PQ so r = √(625−576) = 7 cm.

**Common errors**
- Treating the tangent as perpendicular to the diameter rather than the radius at the contact point (they are the same line, but the angle is at the contact point).

### 3.7 Lengths of tangents from an external point

**Definition/Theorem.** The lengths of the two tangents drawn from an external point to a circle are equal.

**Key facts**
1. PA = PB; ∠APO = ∠BPO (centre lies on the angle bisector).
2. Tangent length = √(d² − r²), d = distance from centre.
3. For a quadrilateral circumscribing a circle, the sums of opposite sides are equal (AB + CD = BC + AD).

**Worked example.** If ∠APB = 80° (tangents PA, PB), then ∠AOB = 100° and ∠OAB = 40°.

**Common errors**
- Assuming ∠APB + ∠AOB = 90° (it is 180°).

> **🧠 Mnemonic — Tangent facts**
> **"One touch, Right angle, Twins from outside"**
> One touch — a tangent meets the circle at exactly one point
> Right angle — tangent ⊥ radius at contact
> Twins — two tangents from an external point are equal
> *Why it sticks:* three phrases, three theorems.

### 3.8 Division of a line segment in a given ratio

**Definition.** Construction to divide AB internally in ratio m : n.

**Rules (steps)**
1. Draw ray AX making an acute angle with AB.
2. Mark m + n equal points A₁…A(m+n) on AX.
3. Join A(m+n) to B.
4. Through Aₘ draw a line parallel to A(m+n)B meeting AB at P. Then AP : PB = m : n (by BPT).

**Worked example.** Divide a 7.6 cm segment in 5 : 8: mark 13 points, join A₁₃B, draw parallel through A₅.

**Common errors**
- Wrong number of arcs; copying the angle inaccurately for the parallel.

### 3.9 Construction of a triangle similar to a given triangle

**Definition.** Construct △A′BC′ similar to △ABC with sides in scale factor m/n.

**Rules (steps)**
1. Draw base BC; construct the triangle ABC.
2. Draw ray BX below BC at an acute angle; mark the greater of m, n points on it.
3. If m/n < 1 (say 3/4): mark 4 points B₁…B₄; join B₄ to C; through B₃ draw a line ∥ B₄C meeting BC at C′. If m/n > 1 (say 5/3): mark 5 points; join B₃ to C; through B₅ draw a line ∥ B₃C meeting extended BC at C′. (Rule: join the denominator point to C; the parallel starts from the numerator point.)
4. Draw C′A′ ∥ CA.

**Worked example.** Scale 3/4: mark 4 points, join B₄C, parallel from B₃ to meet BC at C′, then C′A′ ∥ CA.

**Common errors**
- Mixing up which point is joined (denominator point) and which carries the parallel (numerator point).

### 3.10 Construction of tangents to a circle

**Definition.** Construct tangents from an external point P to a circle with centre O.

**Rules (steps)**
1. Join PO, bisect it at M.
2. With M as centre and MO as radius, draw a circle cutting the given circle at Q and R.
3. Join PQ and PR: these are the tangents (∠PQO is an angle in a semicircle = 90°).

**Worked example.** Circle radius 3 cm, P at 5 cm from O: tangent length = √(25−9) = 4 cm — verify by measurement.

**Common errors**
- Not bisecting PO accurately; using a radius other than MO.

---

## Unit 4 — Trigonometric Ratios, Heights and Distances, and Coordinate Geometry (15 marks)

### 4.1 Trigonometric ratios of an acute angle

**Definition.** In a right triangle with angle θ: **sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent**; cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Ratios depend only on the angle, not on triangle size.
3. sin and cos of an acute angle never exceed 1.

**Worked example.** If sin A = 3/5: cos A = 4/5 (3-4-5 triangle), tan A = 3/4.

**Common errors**
- Choosing the wrong side as "opposite"/"adjacent" (they are defined relative to the angle).

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard, pronounceable chant used worldwide.

### 4.2 Ratios of 0°, 30°, 45°, 60° and 90°

**Key facts**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

cosec and sec are reciprocals (cosec 0° and sec 90°, cot 0°, are not defined).

**Worked example.** sin 30° cos 60° + cos 30° sin 60° = ½·½ + (√3/2)(√3/2) = ¼ + ¾ = 1.

**Common errors**
- Swapping sin and cos columns; writing tan 90° = ∞ as a number.

> **🧠 Mnemonic — Sine table 0,1,2,3,4**
> **"√0/2, √1/2, √2/2, √3/2, √4/2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1
> cos is the same list reversed
> *Why it sticks:* a single pattern (root of 0 to 4, over 2) generates the whole row.

### 4.3 Ratios of complementary angles

**Rules**
- sin(90° − A) = cos A; cos(90° − A) = sin A
- tan(90° − A) = cot A; cot(90° − A) = tan A
- sec(90° − A) = cosec A; cosec(90° − A) = sec A

**Worked example.** sin 67° + cos 75° = cos 23° + sin 15° (valid conversion). Evaluate tan 26° tan 64° = tan 26° cot 26° = 1.

**Common errors**
- Applying it to angles not summing to 90°.

> **🧠 Mnemonic — Co-functions**
> **"Co means complement"**
> sin ↔ cos, tan ↔ cot, sec ↔ cosec swap when the angle becomes 90° − A
> *Why it sticks:* the "co" in cosine, cotangent, cosecant literally means "of the complement".

### 4.4 Trigonometric identities

**Definition.** Identities are equations true for all admissible angles.

**Rules**
1. **sin²θ + cos²θ = 1**
2. **1 + tan²θ = sec²θ**
3. **1 + cot²θ = cosec²θ**

**Worked example.** Prove (1 + tan²A)/(1 + cot²A) = tan²A. LHS = sec²A / cosec²A = (1/cos²A)(sin²A) = tan²A ✓.

**Common errors**
- Writing sin²θ as sin θ²; cancelling sin from "sin + cos"; wrong signs in the cot identity.

> **🧠 Mnemonic — Three identities**
> **"One, Tan-Sec, Cot-Cosec"**
> sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec²
> Derive the 2nd and 3rd by dividing the 1st by cos² and sin²
> *Why it sticks:* you memorise one and derive two in a line each.

### 4.5 Angle of elevation and depression

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight upward to an object above the observer's eye level. The **angle of depression** is the angle between the horizontal and the line of sight downward to an object below.

**Key facts**
1. Angle of elevation from A to B equals the angle of depression from B to A (alternate angles).
2. Angles are measured from the horizontal, not the vertical.

**Common errors**
- Measuring the angle from the vertical; ignoring the observer's eye height.

### 4.6 Heights and distances

**Rules**
- Draw a right triangle; use tan θ = height / horizontal distance for most problems; sin or cos if the line of sight (hypotenuse) is involved.
- √3 ≈ 1.732, √2 ≈ 1.414.

**Worked example.** From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Height = 30 tan 60° = 30√3 ≈ 51.96 m.
Two-triangle problem: elevations 30° and 60° from points differing by d: h = d·tan30°·tan60°/(tan60° − tan30°) = d√3/2.

**Common errors**
- Not adding the observer's height; wrong triangle in two-position problems; giving no unit.

### 4.7 The distance formula

**Definition.** Distance between P(x₁, y₁) and Q(x₂, y₂): **PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]**. Distance from the origin: √(x² + y²).

**Worked example.** A(2, 3), B(−1, 7): AB = √(9 + 16) = 5.
Collinearity: A, B, C collinear if the longest distance equals the sum of the other two.

**Common errors**
- Forgetting the square root; sign errors on negative coordinates; subtracting x from y.

### 4.8 The section formula

**Definition.** The point P dividing the segment joining A(x₁,y₁) and B(x₂,y₂) **internally** in ratio m : n is
P = ( (m x₂ + n x₁)/(m + n) , (m y₂ + n y₁)/(m + n) ). Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).

**Worked example.** Divide (4, −3) and (8, 5) in 3 : 1: x = (24+4)/4 = 7; y = (15−3)/4 = 3 ⇒ (7, 3).

**Common errors**
- Pairing m with x₁ (m goes with x₂, the far end); swapping ratio direction.

> **🧠 Mnemonic — Section formula cross-pairing**
> **"m with the far point, n with the near point"**
> m multiplies the coordinates of B (second point); n multiplies A (first)
> Divide by (m + n)
> *Why it sticks:* the weight m pulls the point toward B.

### 4.9 The area of a triangle from coordinates

**Definition.** For vertices (x₁,y₁), (x₂,y₂), (x₃,y₃):
**Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|**.

**Key facts**
1. Area = 0 ⇒ the three points are collinear.
2. Area of a quadrilateral: split into two triangles.

**Worked example.** (1, −1), (−4, 6), (−3, −5): ½|1(6+5) + (−4)(−5+1) + (−3)(−1−6)| = ½|11 + 16 + 21| = 24 sq units.

**Common errors**
- Omitting the modulus (area can't be negative); omitting ½.

---

## Unit 5 — Mensuration (10 marks)

### 5.1 Areas related to circles: area and perimeter of a circle

**Definition.** The **circumference** (perimeter) of a circle is 2πr and its **area** is πr², where r is the radius. π ≈ 22/7 or 3.14 (use the value given in the question).

**Key facts**
1. Diameter d = 2r; circumference = πd.
2. Number of revolutions of a wheel = distance / circumference.
3. Area of a ring (annulus) = π(R² − r²).

**Worked example.** A wheel of diameter 70 cm travels 440 m. Circumference = 22/7 × 70 = 220 cm; revolutions = 44000/220 = 200.

**Common errors**
- Using diameter as radius; mixing cm and m; confusing area with perimeter.

### 5.2 Areas of sectors and segments

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and its arc.

**Rules** (θ in degrees at the centre)
- Length of arc = (θ/360) × 2πr
- Area of sector = (θ/360) × πr²  (or ½ × l × r)
- Area of segment = area of sector − area of triangle = (θ/360)πr² − ½r² sin θ
- For θ = 90°, triangle area = ½r².

**Worked example.** Sector of radius 14 cm and angle 60°: area = (60/360) × 22/7 × 196 = 102.67 cm².

**Common errors**
- Using θ/180; subtracting the wrong triangle for minor/major segments.

### 5.3 Areas of combinations of plane figures

**Definition.** Composite areas formed by adding or subtracting squares, rectangles, triangles and circle parts.

**Worked example.** A circle of diameter 14 cm is inscribed in a square of side 14 cm. Shaded area = square − circle = 196 − (22/7 × 7 × 7) = 196 − 154 = 42 cm².

**Common errors**
- Missing a part of the figure; adding when subtraction is needed.

### 5.4 Surface areas and volumes: cube, cuboid, cylinder, cone, sphere and hemisphere

**Key facts / Rules**

| Solid | Curved/Lateral SA | Total SA | Volume |
|---|---|---|---|
| Cube (a) | 4a² | 6a² | a³ |
| Cuboid (l,b,h) | 2h(l+b) | 2(lb+bh+hl) | lbh |
| Cylinder (r,h) | 2πrh | 2πr(r+h) | πr²h |
| Cone (r,h,l) | πrl | πr(l+r) | ⅓πr²h |
| Sphere (r) | — | 4πr² | ⁴⁄₃πr³ |
| Hemisphere (r) | 2πr² | 3πr² | ⅔πr³ |

Slant height of cone: l = √(r² + h²).

**Worked example.** A cone with r = 7 cm, h = 24 cm: l = 25 cm; CSA = 22/7 × 7 × 25 = 550 cm²; volume = ⅓ × 22/7 × 49 × 24 = 1232 cm³.

**Common errors**
- Using h instead of l for CSA of a cone; mixing CSA and TSA.

> **🧠 Mnemonic — Volumes of round solids**
> **"Cone is a third, Sphere is four-thirds, Hemisphere is two-thirds"**
> Cylinder πr²h; cone ⅓πr²h; sphere ⁴⁄₃πr³; hemisphere ⅔πr³
> *Why it sticks:* cone = ⅓ cylinder; hemisphere = half the sphere (⅔ = ½ × ⁴⁄₃).

### 5.5 Combinations of solids

**Definition.** Solids formed by joining basic solids (a cone on a hemisphere, a cylinder with hemispherical ends, a toy, a capsule).

**Rules**
- Volume = sum of component volumes.
- Surface area = sum of **exposed** curved/lateral surfaces only (the joined faces vanish).

**Worked example.** A toy is a cone (r = 3.5 cm, height of the conical part 12 cm) on a hemisphere of radius 3.5 cm. Slant height l = √(3.5² + 12²) = 12.5 cm. Exposed surface = πrl + 2πr² = 22/7 × 3.5 × (12.5 + 7) = 11 × 19.5 = 214.5 cm².

**Common errors**
- Including the joined base twice; using the full height of the toy as cone height.

### 5.6 Conversion of one solid into another

**Definition.** Melting/recasting a solid into another changes the shape but **not the volume**.

**Rules**
- Volume(original) = n × Volume(new) for n identical pieces.

**Worked example.** A sphere of radius 6 cm is melted into a wire of radius 0.2 cm. ⁴⁄₃π(216) = π(0.04)h ⇒ h = 288/0.04 = 7200 cm = 72 m.

**Common errors**
- Equating surface areas instead of volumes; unit mismatches.

### 5.7 Frustum of a cone

**Definition.** A **frustum** is the portion of a cone left after cutting off the top by a plane parallel to the base. Radii R (bottom), r (top), vertical height h, slant height l.

**Rules**
- Slant height: l = √(h² + (R − r)²)
- Volume = ⅓πh (R² + r² + Rr)
- CSA = πl (R + r)
- TSA = πl (R + r) + πR² + πr²

**Worked example.** R = 20, r = 8, h = 16: l = √(256 + 144) = 20. Volume = ⅓π(16)(400 + 64 + 160) = ⅓π·16·624 = 3328π cm³.

**Common errors**
- Using R − r wrongly in l; omitting the top circle in TSA for closed frustum, or including it for an open bucket.

> **🧠 Mnemonic — Frustum**
> **"Volume: one-third π h, R-squared, r-squared, R-r"**
> V = ⅓πh(R² + r² + Rr); CSA = πl(R + r)
> *Why it sticks:* set r = 0 and the frustum becomes a cone, V = ⅓πhR² — a built-in check.

---

## Unit 6 — Statistics and Probability (10 marks)

### 6.1 Mean of grouped data: direct, assumed-mean and step-deviation methods

**Definition.** The **mean** of grouped data is the sum of (frequency × class mark) divided by total frequency. Class mark x = (lower limit + upper limit)/2.

**Rules**
- Direct: **x̄ = Σfx / Σf**
- Assumed mean a: **x̄ = a + Σfd / Σf**, d = x − a
- Step deviation: **x̄ = a + h·(Σfu / Σf)**, u = (x − a)/h, h = class width

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 4, 6, 10: x = 5, 15, 25; Σfx = 20 + 90 + 250 = 360; Σf = 20; mean = 18.

**Common errors**
- Using class limits instead of class marks; forgetting to multiply by h in the step-deviation method.

> **🧠 Mnemonic — Three mean methods**
> **"D-A-S: Direct, Assumed, Step"**
> Direct: Σfx/Σf; Assumed: a + Σfd/Σf; Step: a + h·Σfu/Σf
> *Why it sticks:* each method adds one more simplification, in alphabetical order D, A, S.

### 6.2 Mode of grouped data

**Definition.** The **modal class** is the class with the highest frequency.

**Rules**
- **Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h**
 l = lower limit of the modal class, f₁ = its frequency, f₀ = frequency of the class before, f₂ = frequency of the class after, h = class size.

**Worked example.** Modal class 30–40, f₁ = 12, f₀ = 5, f₂ = 7, h = 10: mode = 30 + (7/(24−12)) × 10 = 30 + 5.83 = 35.83.

**Common errors**
- Using f₂ − f₀ or f₁ − f₂ in the numerator (it is f₁ − f₀); taking f₀ and f₂ from the wrong classes; using unequal class widths.

### 6.3 Median of grouped data

**Definition.** The **median class** is the class whose cumulative frequency first reaches or exceeds n/2.

**Rules**
- **Median = l + [(n/2 − cf) / f] × h**
 l = lower limit of the median class, n = Σf, cf = cumulative frequency of the class before it, f = frequency of the median class, h = class size.

**Worked example.** n = 50, median class 20–30 with cf = 18, f = 14, h = 10: median = 20 + ((25 − 18)/14) × 10 = 25.

**Common errors**
- Using the cf of the median class itself; using n instead of n/2; classes not continuous (convert inclusive classes first).

> **🧠 Mnemonic — Empirical relation**
> **"3 Median − 2 Mean = Mode"**
> Mode = 3 Median − 2 Mean
> *Why it sticks:* read the symbols in the order Mode, Median, Mean: Mode = 3 × Median − 2 × Mean.

### 6.4 Cumulative frequency and the ogive

**Definition.** **Cumulative frequency (cf)** is the running total of frequencies. An **ogive** (cumulative frequency curve) is the graph of cf against class boundaries.

**Key facts**
1. **Less-than ogive:** plot (upper limit, cf of less-than type).
2. **More-than ogive:** plot (lower limit, cf of more-than type).
3. The x-coordinate of the point where the two ogives intersect is the **median**. Also, locate n/2 on the y-axis, go across to the curve and down to read the median.

**Worked example.** Marks 0–10, 10–20, 20–30 with f = 5, 10, 5: less-than cf at 10, 20, 30 = 5, 15, 20; plot (10,5), (20,15), (30,20), and start at (0,0). n/2 = 10 gives the median ≈ 15.

**Common errors**
- Plotting against lower limits for less-than ogive; forgetting the starting point (lower limit of the first class, 0).

### 6.5 Probability: the classical (theoretical) definition

**Definition.** The **probability** of an event E is P(E) = (number of outcomes favourable to E) / (total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(sure event) = 1; P(impossible event) = 0.
2. **P(E) + P(not E) = 1.**
3. Sum of probabilities of all elementary events of an experiment is 1.
4. A die has 6 outcomes; a coin 2; a pack of cards 52 (26 red, 26 black; 4 suits of 13; 12 face cards; 4 aces).

**Common errors**
- Writing probability > 1 or as a ratio of favourable to unfavourable; ignoring "equally likely".

> **🧠 Mnemonic — Playing cards**
> **"52 = 4 suits × 13; 12 faces"**
> 4 suits (spade, club — black; heart, diamond — red); 13 each (A, 2–10, J, Q, K); face cards J, Q, K = 3 × 4 = 12
> *Why it sticks:* 4 × 13 = 52 and 3 × 4 = 12 are two quick products.

### 6.6 Simple problems on single events

**Worked example.** A die is thrown once. P(prime) = 3/6 = 1/2 (2, 3, 5). P(number > 4) = 2/6 = 1/3. A bag has 3 red and 5 blue balls: P(red) = 3/8; P(not red) = 5/8.

**Common errors**
- Counting 1 as prime; counting outcomes wrongly (e.g. a face card has 12, not 16 including aces).

---

## Unit 7 — Trading and Demat Account (2 marks)

> ⚠️ Unverified — BSEM's notified content for this unit could not be retrieved. The sections below give general financial-literacy content on the topic area named in the syllabus file; they are not a reproduction of the board's text.

### 7.1 Introduction to trading

**Definition.** **Trading** is the buying and selling of financial instruments (shares, bonds, mutual-fund units) to earn returns. A **share** is a unit of ownership in a company; the holder is a **shareholder**.

**Key facts**
1. Shares are first issued in the **primary market** (IPO) and then traded in the **secondary market**.
2. Returns come from dividends and from a rise in share price (capital gain).
3. Investing in shares carries market risk; prices may fall.

**Worked example.** 50 shares bought at ₹120 and sold at ₹150: gain = 50 × 30 = ₹1,500.

**Common errors**
- Counting only the selling price as profit; ignoring brokerage and taxes.

### 7.2 The stock market

**Definition.** The **stock market** (stock exchange) is an organised marketplace where shares are bought and sold. India's main exchanges are the **Bombay Stock Exchange (BSE)** and the **National Stock Exchange (NSE)**; the regulator is **SEBI**.

**Key facts**
1. Indices such as **Sensex** (BSE) and **Nifty 50** (NSE) track the movement of major shares.
2. Trades are placed through a registered **broker**.
3. A rising market is a **bull** market; a falling one is a **bear** market.

**Common errors**
- Treating the index and a single share as the same thing.

> **🧠 Mnemonic — Indian exchanges and regulator**
> **"BSE – Sensex, NSE – Nifty, SEBI – Sheriff"**
> BSE → Sensex; NSE → Nifty 50; SEBI → regulator
> *Why it sticks:* the sheriff (SEBI) watches over the two markets.

### 7.3 Dematerialised (demat) accounts and their operation

**Definition.** A **demat account** holds shares and securities in electronic form, like a bank account holds money. Securities are held with a **depository** (in India **NSDL** and **CDSL**) through a **Depository Participant (DP)**.

**Key facts**
1. A **trading account** is used to place buy/sell orders; a demat account stores the shares; the two work together with a bank account.
2. Opening requires KYC (identity and address proof and PAN).
3. Bought shares are credited to, and sold shares debited from, the demat account (settlement).

**Worked example (flow).** Order via trading account → exchange matches → shares credited to demat → money debited from bank.

**Common errors**
- Confusing the trading account (orders) with the demat account (holding).

### 7.4 Basic financial literacy

**Key facts**
1. Save before you invest; maintain an emergency fund.
2. Diversification: do not put all savings in one share.
3. Beware of fraud and "guaranteed return" schemes.
4. Simple interest I = PRT/100; compound amount A = P(1 + r/100)ⁿ.

**Worked example.** ₹1,000 at 10% p.a. simple interest for 2 years: I = 1000 × 10 × 2/100 = ₹200.

**Common errors**
- Confusing simple and compound interest; ignoring risk.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Division lemma form | "Dividend = Divisor × Quotient + Remainder" | a — dividend; b — divisor; q — quotient; r — remainder (r < b) |
| 2 | Small primes | "2, 3, 5, 7, 11, 13, 17, 19, 23, 29" | Read in order; memorise the primes below 30 as one chant. |
| 3 | HCF vs LCM powers | "HCF = Highest of the Common, Fewest powers; LCM = Largest powers of Everything" | HCF — common primes, smaller (lowest) power; LCM — all primes, greater (highest) power |
| 4 | Irrationality proof steps | "A-C-C-C: Assume, Conclude, Contradict, Close" | A — Assume √p is rational = a/b, co-prime; C — Conclude p divides a, then p divides b; C — Contradiction with co-primality; C — Close: so √p is irrational |
| 5 | Terminating test | "Two-Five Terminates" | Denominator only 2s and 5s (after reducing) → terminates; any other prime → repeats. |
| 6 | Zeroes and coefficients (quadratic and cubic) | "Minus-B over A, C over A"; cubic: "−b/a, c/a, −d/a" (alternating signs) | Sum of zeroes — −b/a; Product (two at a time, cubic) — c/a; Product of all three — −d/a |
| 7 | Cube identities sign pattern | "SOAP" | S — Same sign as the middle of the binomial; O — Opposite sign in the trinomial middle term; A — Always positive last term; P — (applies to a³±b³ = (a±b)(a² ∓ ab + b²)) |
| 8 | Cross-multiplication cross pattern | "b c – b c, c a – c a, a b – a b" | x numerator: b₁c₂ − b₂c₁; y numerator: c₁a₂ − c₂a₁; Denominator: a₁b₂ − a₂b₁ |
| 9 | Nature of solutions | "Not equal: One. All equal: Many. Last differs: Zero (None)" | a₁/a₂ ≠ b₁/b₂ — one solution; all three ratios equal — infinitely many; first two equal, third differs — no solution |
| 10 | Quadratic formula song | "x equals negative b, plus or minus the square root of b-squared minus four a c, all over two a" | −b — negative b; ± — plus or minus; √(b²−4ac) — root of discriminant; 2a — all over two a |
| 11 | Discriminant cases | "Positive = Pair, Zero = Same, Negative = Nil" | D > 0 — two distinct real roots; D = 0 — two equal (same) roots; D < 0 — no real roots |
| 12 | AP formulas | "nth: a plus (n minus 1) d; Sum: half n, first plus last" | aₙ = a + (n−1)d; Sₙ = (n/2)(a + l) |
| 13 | BPT ratios | "Top over Bottom equals Top over Bottom" | AD/DB = AE/EC — upper segment over lower segment on each side |
| 14 | Similarity tests | "AAA, SSS, SAS — Always See Similar" | AAA (AA) — angles equal; SSS — sides proportional; SAS — angle between proportional sides |
| 15 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | Learn as a chant; multiples (6-8-10, etc.) also work. |
| 16 | Tangent facts | "One touch, Right angle, Twins from outside" | One touch — a tangent meets the circle at exactly one point; Right angle — tangent ⊥ radius at contact; Twins — two tangents from an external point are equal |
| 17 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 18 | Sine table 0,1,2,3,4 | "√0/2, √1/2, √2/2, √3/2, √4/2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1; cos is the same list reversed |
| 19 | Co-functions | "Co means complement" | sin ↔ cos, tan ↔ cot, sec ↔ cosec swap when the angle becomes 90° − A |
| 20 | Three identities | "One, Tan-Sec, Cot-Cosec" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec²; Derive the 2nd and 3rd by dividing the 1st by cos² and sin² |
| 21 | Section formula cross-pairing | "m with the far point, n with the near point" | m multiplies the coordinates of B (second point); n multiplies A (first); Divide by (m + n) |
| 22 | Volumes of round solids | "Cone is a third, Sphere is four-thirds, Hemisphere is two-thirds" | Cylinder πr²h; cone ⅓πr²h; sphere ⁴⁄₃πr³; hemisphere ⅔πr³ |
| 23 | Frustum | "Volume: one-third π h, R-squared, r-squared, R-r" | V = ⅓πh(R² + r² + Rr); CSA = πl(R + r) |
| 24 | Three mean methods | "D-A-S: Direct, Assumed, Step" | Direct: Σfx/Σf; Assumed: a + Σfd/Σf; Step: a + h·Σfu/Σf |
| 25 | Empirical relation | "3 Median − 2 Mean = Mode" | Mode = 3 Median − 2 Mean |
| 26 | Playing cards | "52 = 4 suits × 13; 12 faces" | 4 suits (spade, club — black; heart, diamond — red); 13 each (A, 2–10, J, Q, K); face cards J, Q, K = 3 × 4 = 12 |
| 27 | Indian exchanges and regulator | "BSE – Sensex, NSE – Nifty, SEBI – Sheriff" | BSE → Sensex; NSE → Nifty 50; SEBI → regulator |

---

## Sources

- Parent syllabus: `../MN_Class-10.md` (§3.1)
- *Mathematics — Textbook for Class X*, NCERT: https://ncert.nic.in/
- Board of Secondary Education, Manipur (BSEM): https://bsem.nic.in/
- Unit 7 content is general financial-literacy material (SEBI, NSE, BSE, NSDL, CDSL public information); the board's own text was not retrieved.

> Standard mnemonics (SOH-CAH-TOA, Pythagorean triples, √n/2 sine table, quadratic-formula chant) are long-established classroom devices in their common form; the rest were composed for these notes.

**Last written:** 8 October 2026
