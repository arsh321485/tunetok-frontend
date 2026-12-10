---
notes_for: school|HP|Class-08
board: HPBOSE
level: Class 8 (Upper Primary)
subject: Mathematics
textbook: Ganita Prakash Parts 1 & 2 (NCERT, NCF-SE)
session: 2026-27
mnemonic_count: 19
last_written: 2026-10-05
---

# HPBOSE Class 8 — Mathematics: Complete Study Notes
*Based on the syllabus in `../HP_Class-08.md` · Textbook: Ganita Prakash Parts 1 & 2 (NCERT, NCF-SE)*

## How to use these notes
Every unit and sub-topic of the parent syllabus (§3 of `../HP_Class-08.md`) appears as its own heading, in order. Each section gives the definition, key facts, rules, a worked example, common errors and a memory trigger. Mnemonics are marked with the brain symbol and collected in one revision table at the end of the file.

> ⚠️ Unverified — The parent syllabus records the content as the NCERT NCF-SE baseline, not a transcription of an HPBOSE document. Where HPBOSE's own Class 8 syllabus differs, that document governs.

---

## Unit 1 — Chapter 1: A Square and A Cube (Part 1)

### 1.1 Perfect squares and cubes

**Definition.** A **perfect square** is a number that equals n × n = n² for some natural number n. A **perfect cube** is a number that equals n × n × n = n³.

**Key facts**
1. Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225.
2. Cubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.
3. 64 is both a square (8²) and a cube (4³); numbers that are both are sixth powers (1, 64, 729, ...).
4. A square can be drawn as an n × n grid of dots; a cube as an n × n × n stack of unit cubes.

**Rules**
- To test a square: write the prime factorisation; every prime must occur an **even** number of times.
- To test a cube: every prime must occur a number of times that is a **multiple of 3**.

**Worked example.** Is 1458 a perfect cube? 1458 = 2 × 3 × 3 × 3 × 3 × 3 × 3 = 2 × 3⁶. The prime 2 occurs once (not a multiple of 3), so 1458 is not a cube. Smallest multiplier to make it a cube: 2² = 4, giving 5832 = 18³.

**Common errors**
- Treating 2³ as 2 × 3 = 6 (it is 8).
- Saying a number is a square because it "looks even"; always test the prime powers.

> **🧠 Mnemonic — Prime powers in squares and cubes**
> **"Square = pairs, Cube = triples"**
> Square — every prime appears in pairs (even power)
> Cube — every prime appears in triples (power divisible by 3)
> *Why it sticks:* pairs of socks make a square, triplets make a cube.

### 1.2 Properties and patterns

**Definition.** Properties of squares and cubes are regularities in their digits, differences and sums that let you recognise or compute them quickly.

**Key facts**
1. A perfect square ends only in 0, 1, 4, 5, 6 or 9 — never in 2, 3, 7 or 8.
2. The number of zeros at the end of a square is always even.
3. n² = sum of the first n odd numbers: 1 + 3 + 5 + 7 = 16 = 4².
4. (n + 1)² − n² = 2n + 1.
5. Between n² and (n + 1)² there are 2n non-square numbers.
6. Sum of two consecutive triangular numbers is a square: 6 + 10 = 16.
7. A cube ends in the digit that fixes it: last digit of n³ is determined by last digit of n (1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9, 0→0).
8. Pythagorean triplet: for m > 1, (2m, m² − 1, m² + 1) is a triplet. For m = 3: 6, 8, 10.
9. 1³ + 2³ + ... + n³ = (1 + 2 + ... + n)².

**Worked example.** Find 13² using patterns: 13² = 12² + 12 + 13 = 144 + 25 = 169. Or 169 = sum of first 13 odd numbers.

**Common errors**
- Concluding a number ending in 1, 4, 5, 6, 9 or 0 must be a square; the condition is necessary, not sufficient (e.g. 21).
- Mixing up the cube last-digit pairs 2↔8 and 3↔7.

> **🧠 Mnemonic — Possible last digits of a square**
> **"Squares live at 0-1-4-5-6-9"**
> Allowed: 0, 1, 4, 5, 6, 9
> Forbidden: 2, 3, 7, 8 (read as "2378 never squares")
> *Why it sticks:* the forbidden four read like a phone-number "2-3-7-8" you should never dial.

### 1.3 Square roots and cube roots by prime factorisation and by estimation

**Definition.** The **square root** of n (written √n) is the positive number whose square is n. The **cube root** (written ∛n) is the number whose cube is n. Both are the inverse of squaring and cubing.

**Key facts**
1. √(a × b) = √a × √b; √(a/b) = √a / √b. Likewise for cube roots.
2. ∛(−n) = −∛n (cube roots of negatives exist; square roots of negatives do not exist among real numbers).
3. For a non-perfect square, the root is irrational; we estimate it.

**Rules**
- **Prime factorisation method.** Factorise; for √ pair equal primes and take one from each pair; for ∛ group in triples and take one from each triple.
- **Estimation.** If n² < N < (n + 1)², then n < √N < n + 1. Refine by interpolating: √N ≈ n + (N − n²)/(2n + 1).
- Cube roots of perfect cubes up to 1000 by last-digit and leading-digit trick: last digit gives units digit of root; the thousands-and-above part sits between two cubes and gives the tens digit.

**Worked example 1.** √7056: 7056 = 2⁴ × 3² × 7². Pairs: (2·2)(2·2)(3)(7) → 2 × 2 × 3 × 7 = 84.
**Worked example 2.** ∛17576: last digit 6 → units digit 6; 17 lies between 2³ = 8 and 3³ = 27 → tens digit 2; ∛17576 = 26.
**Worked example 3.** Estimate √50: 7² = 49, 8² = 64 so between 7 and 8; 7 + (50 − 49)/15 ≈ 7.07 (true value 7.071).

**Common errors**
- Forgetting to take only one prime from each pair or triple (answer too large).
- Writing √(a + b) = √a + √b; it is false.

> **🧠 Mnemonic — Prime factorisation method for roots**
> **"Pair for square, Triple for cube"**
> Factorise into primes
> Pair identical primes (square root) / group in triples (cube root)
> Pick one prime from each group
> Multiply the picks
> *Why it sticks:* dancing pairs for squares, trios for cubes; one leader from each group.

---

## Unit 2 — Chapter 2: Power Play (Part 1)

### 2.1 Exponents and powers

**Definition.** In aⁿ, **a** is the **base** and **n** is the **exponent** (index); aⁿ means a multiplied by itself n times. aⁿ is read "a to the power n".

**Key facts**
1. a¹ = a; a⁰ = 1 for a ≠ 0.
2. 2⁵ = 32, 3⁴ = 81, 5³ = 125, 10ⁿ = 1 followed by n zeros.
3. (−a)ⁿ is positive when n is even and negative when n is odd.
4. −aⁿ means −(aⁿ); (−a)ⁿ is different.

**Worked example.** Evaluate (−2)⁵ and −2⁴: (−2)⁵ = −32; −2⁴ = −(16) = −16.

**Common errors**
- Writing 2³ = 6.
- Treating (−3)² and −3² as the same (9 vs −9).

> **🧠 Mnemonic — Sign of a power**
> **"Even makes happy, odd keeps sad"**
> Negative base with even exponent → positive
> Negative base with odd exponent → negative
> *Why it sticks:* an even pairing cancels the minus signs, an odd one leaves one over.

### 2.2 Laws of exponents

**Definition.** The **laws of exponents** are rules for combining powers that share a base (or exponent).

**Rules** (a, b non-zero; m, n integers)
1. aᵐ × aⁿ = aᵐ⁺ⁿ
2. aᵐ ÷ aⁿ = aᵐ⁻ⁿ
3. (aᵐ)ⁿ = aᵐⁿ
4. aᵐ × bᵐ = (ab)ᵐ
5. aᵐ ÷ bᵐ = (a/b)ᵐ
6. a⁰ = 1

**Worked example.** Simplify (2³ × 2⁵) ÷ 2⁴: = 2⁸ ÷ 2⁴ = 2⁴ = 16. Simplify (3² × 3⁴)/ (3³)² = 3⁶ / 3⁶ = 1.

**Common errors**
- Adding exponents when bases differ (2³ × 3² ≠ 6⁵).
- Multiplying instead of adding in aᵐ × aⁿ, or adding instead of multiplying in (aᵐ)ⁿ.

> **🧠 Mnemonic — Six laws of exponents**
> **"MDPUZ — Multiply-Add, Divide-Subtract, Power-Multiply"**
> M — same base multiplied: add exponents
> D — same base divided: subtract exponents
> P — power of a power: multiply exponents
> U — same exponent: unite the bases (ab)ᵐ
> Z — zero exponent gives 1
> *Why it sticks:* the operation on the base is "one step up" the ladder for the exponent: multiply→add, divide→subtract, power→multiply.

### 2.3 Negative exponents

**Definition.** For a ≠ 0 and positive n, **a⁻ⁿ = 1/aⁿ**; a negative exponent means the reciprocal of the positive power.

**Key facts**
1. 2⁻³ = 1/8; 10⁻² = 1/100 = 0.01.
2. (a/b)⁻ⁿ = (b/a)ⁿ.
3. All the laws of exponents still hold for negative integers.
4. A negative exponent does not make the number negative.

**Worked example.** (2/3)⁻³ = (3/2)³ = 27/8. Also 5⁻² × 5⁴ = 5² = 25.

**Common errors**
- Writing 2⁻³ = −8 or −6.
- Flipping only the base but forgetting to change the sign of the exponent.

> **🧠 Mnemonic — Negative exponent flip**
> **"Negative power? Flip the tower."**
> Negative exponent → move base to the other side of the fraction bar
> Exponent turns positive
> *Why it sticks:* the base flips like a pancake and the exponent's sign flips with it.

### 2.4 Scientific notation

**Definition.** A number is in **scientific (standard) form** when written as **a × 10ⁿ**, where 1 ≤ a < 10 and n is an integer.

**Key facts**
1. Large numbers use positive n: 3,50,000 = 3.5 × 10⁵.
2. Small numbers use negative n: 0.00042 = 4.2 × 10⁻⁴.
3. Distance from Earth to Sun ≈ 1.5 × 10¹¹ m; the diameter of a hydrogen atom ≈ 10⁻¹⁰ m.

**Rules**
- Move the decimal point until one non-zero digit remains before it; the number of places moved is |n|. Moving left → n positive; moving right → n negative.
- To multiply: multiply the a-parts and add the exponents (then re-normalise).

**Worked example.** (4 × 10³) × (5 × 10⁴) = 20 × 10⁷ = 2 × 10⁸.

**Common errors**
- Leaving the coefficient as 35 × 10⁴ (not standard).
- Using positive n for a small number.

> **🧠 Mnemonic — Direction of decimal shift**
> **"Big goes Left (+), Small goes Right (−)"**
> Decimal moved left → positive power of 10
> Decimal moved right → negative power of 10
> *Why it sticks:* big numbers "climb up" (positive), small numbers "dive down" (negative).

---

## Unit 3 — Remaining Part 1 chapters

### 3.1 Number systems and rational numbers

**Definition.** A **rational number** is a number of the form p/q where p and q are integers and q ≠ 0. Its standard form has q > 0 and p, q having no common factor other than 1.

**Key facts**
1. Natural numbers N ⊂ whole numbers W ⊂ integers Z ⊂ rational numbers Q.
2. Between any two rational numbers there are infinitely many rational numbers.
3. Properties for +, ×: **closure** (for +, −, ×; not for ÷ by zero), **commutative** (+, ×), **associative** (+, ×), **identity** (0 for +, 1 for ×), **inverse** (additive inverse −a/b; multiplicative inverse b/a for a ≠ 0), **distributive** a(b + c) = ab + ac.
4. Subtraction and division are neither commutative nor associative.
5. Zero has no multiplicative inverse; the reciprocal of 1 is 1 and of −1 is −1.

**Rules**
- a/b + c/d = (ad + bc)/bd. a/b × c/d = ac/bd. a/b ÷ c/d = a/b × d/c.
- Mean of two rational numbers lies between them: one way to find a rational between x and y.

**Worked example.** Find three rational numbers between 1/4 and 1/2: write as 2/8 and 4/8 → scale by 4: 8/32 and 16/32 → 9/32, 10/32, 11/32 (any three). Also (−2/3) + (5/6) = −4/6 + 5/6 = 1/6.

**Common errors**
- Adding numerators and denominators separately (1/2 + 1/3 ≠ 2/5).
- Believing there is a "next" rational after a given one.

> **🧠 Mnemonic — Properties of rational number operations**
> **"CCAID-Z": Closure, Commutative, Associative, Identity, Distributive; Zero has no reciprocal**
> C — Closure
> C — Commutative
> A — Associative
> I — Identity and Inverse
> D — Distributive
> Z — zero has no multiplicative inverse
> *Why it sticks:* "see-see-aid" — the aid you need for checking any operation.

### 3.2 Quadrilaterals and their properties

**Definition.** A **quadrilateral** is a closed figure with four sides, four angles and four vertices; its **angle sum is 360°**.

**Key facts**
1. **Trapezium**: one pair of parallel sides.
2. **Kite**: two pairs of adjacent equal sides; diagonals meet at right angles and one diagonal bisects the other.
3. **Parallelogram**: both pairs of opposite sides parallel. Opposite sides equal, opposite angles equal, adjacent angles supplementary (sum 180°), diagonals bisect each other.
4. **Rectangle**: parallelogram with four right angles; diagonals equal.
5. **Rhombus**: parallelogram with four equal sides; diagonals bisect each other at right angles and bisect the vertex angles.
6. **Square**: rectangle and rhombus together; all sides equal, all angles 90°, diagonals equal and perpendicular bisectors.
7. Exterior angles of any convex polygon sum to 360°. Interior angle sum of an n-sided polygon = (n − 2) × 180°. Each exterior angle of a regular n-gon = 360°/n.

**Rules**
- Whether a parallelogram counts as a trapezium depends on the definition ("exactly one" vs "at least one" pair of parallel sides).

> ⚠️ Unverified — the textbook's own wording of the trapezium definition was not checked.
- Diagonal of a parallelogram divides it into two congruent triangles.

**Worked example.** Three angles of a quadrilateral are 75°, 90° and 105°. Fourth = 360° − 270° = 90°. Also, number of sides of a regular polygon with exterior angle 40°: 360/40 = 9.

**Common errors**
- Saying a rhombus has equal diagonals (it does not unless it is a square).
- Using (n − 2) × 180° on exterior angles.

> **🧠 Mnemonic — Diagonal properties of special quadrilaterals**
> **"Rectangle EQUALS, Rhombus RIGHT, Square BOTH, Parallelogram HALVES"**
> Rectangle — diagonals equal
> Rhombus — diagonals perpendicular (right angle) bisectors
> Square — equal and perpendicular
> Parallelogram — diagonals just bisect each other
> *Why it sticks:* each name keeps one keyword so the right property pops out.

### 3.3 Proportional reasoning — ratio, percentage, discount, simple and compound interest

**Definition.** A **ratio** a : b compares two quantities of the same kind. A **percentage** is a ratio with denominator 100 (x% = x/100). **Discount** is the reduction on the marked price. **Interest** is the money paid for the use of money: **Simple Interest** is computed on the original principal only; **Compound Interest** is computed on the principal plus accumulated interest.

**Key facts**
1. Two ratios are in proportion if a/b = c/d (a × d = b × c). Direct proportion: both quantities rise or fall together; inverse proportion: one rises as the other falls (product constant).
2. Increase or decrease % = (change ÷ original) × 100.
3. Profit % and Loss % are calculated on the cost price.
4. Discount % is calculated on the marked price.
5. GST is a tax added on the selling price at a stated rate (the stated rate applies on the price before tax).
6. Compound interest for 2 years exceeds simple interest by P(R/100)².

**Rules / formulas**
- Discount = Marked Price − Selling Price; Discount% = (Discount / MP) × 100; SP = MP × (1 − d/100).
- Profit = SP − CP; Profit% = (Profit / CP) × 100; Loss = CP − SP.
- **SI = P × R × T / 100** (P principal, R rate % per annum, T years); Amount A = P + SI.
- **A = P(1 + R/100)ⁿ** (compounded annually); CI = A − P.
- Half-yearly compounding: rate R/2, periods 2n.
- Growth/depreciation: A = P(1 ± r/100)ⁿ.

**Worked example.** Find SI and CI on ₹10,000 at 10% per annum for 2 years. SI = 10000 × 10 × 2 / 100 = ₹2,000. A = 10000 × (1.1)² = 10000 × 1.21 = ₹12,100; CI = ₹2,100. Difference = 10000 × (10/100)² = ₹100 ✓.

**Common errors**
- Computing profit % on selling price.
- Using SI for the second year when CI is asked.
- Forgetting to halve the rate and double the periods for half-yearly compounding.

> **🧠 Mnemonic — SI formula**
> **"PRT over 100"**
> P — Principal
> R — Rate per cent per annum
> T — Time in years
> SI = P × R × T ÷ 100
> *Why it sticks:* "PRT" reads as one word, then divide by the hundred of "per cent".

> **🧠 Mnemonic — Where does the percentage base sit?**
> **"Profit-Loss on Cost, Discount on Mark"**
> Profit % and Loss % — divide by Cost Price
> Discount % — divide by Marked Price
> *Why it sticks:* "Cost carries profit, Mark makes discount."

### 3.4 Algebraic expressions and identities

**Definition.** An **algebraic expression** is a combination of variables and constants joined by +, −, ×, ÷. A **monomial** has one term, a **binomial** two, a **trinomial** three; a **polynomial** has one or more terms. An **identity** is an equality true for every value of the variables.

**Key facts**
1. Like terms have the same variable part and can be added or subtracted.
2. Degree of a polynomial = highest power of the variable (for one variable).
3. Multiplication: monomial × monomial, monomial × polynomial, polynomial × polynomial using the distributive law.

**Rules — standard identities**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab

**Worked example.** (i) 103² = (100 + 3)² = 10000 + 600 + 9 = 10609. (ii) 99 × 101 = (100 − 1)(100 + 1) = 9999. (iii) (3x + 2)(3x − 2) = 9x² − 4.

**Common errors**
- (a + b)² = a² + b² (the middle term 2ab is missing).
- Sign error: (a − b)² has + b² and − 2ab.

> **🧠 Mnemonic — Square of a binomial**
> **"First square, twice the cross, last square"**
> a² — first term squared
> 2ab — twice the product of the two terms
> b² — last term squared
> *Why it sticks:* the middle "twice the cross" carries the sign of the binomial.

---

## Unit 4 — Part 2 chapters

### 4.1 Linear equations in one variable

**Definition.** A **linear equation in one variable** is an equation that can be written as ax + b = 0 (a ≠ 0), where the highest power of the variable is 1. Its **solution** is the value that makes both sides equal.

**Key facts**
1. Same number can be added/subtracted/multiplied (non-zero)/divided (non-zero) on both sides.
2. **Transposing** a term changes its sign; multiplier becomes divisor and vice versa.
3. Variables on both sides: collect variable terms on one side, constants on the other.
4. Equations with fractions: multiply by the LCM of the denominators.

**Worked example.** Solve (2x − 3)/4 = (x + 1)/3 + 1. Multiply by 12: 3(2x − 3) = 4(x + 1) + 12 → 6x − 9 = 4x + 16 → 2x = 25 → x = 25/2. Check: LHS = (25 − 3)/4 = 5.5; RHS = (13.5)/3 + 1 = 5.5 ✓.

Word problem: The sum of two consecutive integers is 63. Let integers be x, x + 1: 2x + 1 = 63 → x = 31; numbers 31, 32.

**Common errors**
- Not changing the sign when moving a term across the equals sign.
- Multiplying only one side when clearing fractions, or missing a term like "+1".

> **🧠 Mnemonic — Steps to solve a linear equation**
> **"BTCD" — Brackets, Transpose, Combine, Divide**
> B — open the Brackets (and clear fractions)
> T — Transpose variable terms to one side
> C — Combine like terms
> D — Divide by the coefficient, then check
> *Why it sticks:* a short routine that works on every one-variable equation.

### 4.2 Mensuration — surface area and volume

**Definition.** **Surface area** is the total area of all faces of a solid (measured in square units); **volume** is the space occupied (cubic units). **Lateral (curved) surface area** excludes the bases.

**Key facts**
1. 1 m³ = 1000 litres; 1 cm³ = 1 mL.
2. Area of trapezium = ½ × (sum of parallel sides) × height. Area of rhombus = ½ × d₁ × d₂. Area of general quadrilateral = ½ × diagonal × (sum of perpendicular offsets).
3. Area of circle = πr²; circumference = 2πr (π = 22/7 or 3.14).

**Formulas**

| Solid | Lateral/Curved SA | Total SA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | l × b × h |
| Cube (a) | 4a² | 6a² | a³ |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |

**Worked example.** A cylinder has radius 7 cm and height 10 cm. Curved SA = 2 × 22/7 × 7 × 10 = 440 cm². Volume = 22/7 × 49 × 10 = 1540 cm³ (= 1.54 litres).

**Common errors**
- Mixing units (cm with m).
- Using diameter for radius.
- Giving volume in square units or area in cubic units.

> **🧠 Mnemonic — Cylinder formulas**
> **"Curved is 2 pi r h; the tin has pi r squared h"**
> CSA = 2πrh
> TSA = 2πr(r + h)
> V = πr²h
> *Why it sticks:* unroll the can into a rectangle 2πr wide and h tall; stack circles of πr² for h layers.

### 4.3 Graphs and introduction to coordinates

**Definition.** A **graph** is a picture of data or a relation. The **Cartesian plane** is formed by two perpendicular number lines — the **x-axis** (horizontal) and **y-axis** (vertical) — meeting at the **origin O(0, 0)**. A point is located by an **ordered pair (x, y)**: x is the abscissa, y the ordinate.

**Key facts**
1. Quadrants (anticlockwise from top right): I (+,+), II (−,+), III (−,−), IV (+,−).
2. A point on the x-axis has y = 0; on the y-axis has x = 0.
3. Types of graph: bar graph, pie chart, histogram, line graph, linear graph.
4. A **linear graph** (e.g. y = 2x) is a straight line; two points are enough to draw it, a third checks it.
5. Time-distance graph: slope shows speed; a horizontal line means rest.

**Worked example.** Draw y = x + 1: table x = 0, 1, 2 gives y = 1, 2, 3. Plot (0,1), (1,2), (2,3); they lie on a straight line.

**Common errors**
- Writing (y, x) instead of (x, y).
- Starting scales unevenly on the axes.

> **🧠 Mnemonic — Signs in the four quadrants**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus"**
> I — both positive
> II — x negative, y positive
> III — both negative
> IV — x positive, y negative
> *Why it sticks:* walk anticlockwise from the top right: x turns negative first, then y, then x flips back.

### 4.4 Playing with numbers and divisibility

**Definition.** A number is **divisible** by another if the remainder is 0. A **generalised form** writes a number using place values: ab = 10a + b; abc = 100a + 10b + c.

**Key facts — divisibility tests**
1. By 2: last digit 0, 2, 4, 6, 8.
2. By 3: sum of digits divisible by 3.
3. By 4: last two digits divisible by 4.
4. By 5: last digit 0 or 5.
5. By 6: divisible by both 2 and 3.
6. By 8: last three digits divisible by 8.
7. By 9: sum of digits divisible by 9.
8. By 10: last digit 0.
9. By 11: (sum of digits at odd places) − (sum at even places) is 0 or a multiple of 11.
10. A number and the number formed by reversing its digits have a difference divisible by 9 (two-digit case: 9(a − b)).

**Rules**
- Cryptarithms (letter puzzles): use the sum/units-digit rules; each letter stands for one digit, leading digit non-zero.
- If a number is divisible by two co-prime numbers, it is divisible by their product.

**Worked example.** Is 7,29,816 divisible by 11? Digits from the right: 6, 1, 8, 9, 2, 7. Odd places: 6 + 8 + 2 = 16; even places: 1 + 9 + 7 = 17; difference = 1 → not divisible. By 3? Sum = 33 → yes; by 9? 33 is not → no.

**Common errors**
- Using last two digits for 8 (needs last three).
- Testing divisibility by 6 with only one of 2 or 3.

> **🧠 Mnemonic — Divisibility by 3, 9 and 11**
> **"3 and 9 add up, 11 alternates"**
> 3 — digit sum divisible by 3
> 9 — digit sum divisible by 9
> 11 — alternating sum (odd places − even places) is 0 or multiple of 11
> *Why it sticks:* "add" for the nine family, "alternate" for the eleven.

### 4.5 Introduction to probability

**Definition.** **Probability** measures how likely an event is. For equally likely outcomes, **P(E) = (number of outcomes favourable to E) / (total number of outcomes)**.

**Key facts**
1. 0 ≤ P(E) ≤ 1. P = 0 for an impossible event, P = 1 for a certain event.
2. P(E) + P(not E) = 1.
3. A **random experiment** has outcomes we cannot predict with certainty; the set of all outcomes is the **sample space**.
4. Fair coin: sample space {H, T}; fair die: {1, 2, 3, 4, 5, 6}; standard deck: 52 cards (26 red, 26 black, 4 suits of 13).
5. Experimental (empirical) probability = number of times the event occurs / total trials.

**Worked example.** A die is thrown. P(prime) = 3/6 = 1/2 (2, 3, 5). P(number > 4) = 2/6 = 1/3. P(7) = 0.

**Common errors**
- Giving probability as greater than 1 or negative.
- Treating outcomes as equally likely when they are not (e.g. sum of two dice).

> **🧠 Mnemonic — Probability scale**
> **"Zero never, One always"**
> 0 — impossible event
> 1 — certain event
> in between — more or less likely
> *Why it sticks:* a ruler from 0 (never) to 1 (always).

### 4.6 Solid shapes and visualisation

**Definition.** A **polyhedron** is a solid bounded by polygonal faces, with **edges** (where two faces meet) and **vertices** (corners). A **net** is a flat pattern that folds into a solid.

**Key facts**
1. **Euler's formula**: F + V − E = 2.
2. Cube: F = 6, V = 8, E = 12. Cuboid same. Triangular prism: F = 5, V = 6, E = 9. Square pyramid: F = 5, V = 5, E = 8. Tetrahedron: F = 4, V = 4, E = 6.
3. **Prism** has two identical parallel bases; **pyramid** has one base and triangular side faces meeting at an apex.
4. Cylinder, cone and sphere are not polyhedra (curved surfaces).
5. A **regular polyhedron** has identical regular faces and the same number of faces at each vertex (five Platonic solids: tetrahedron, cube, octahedron, dodecahedron, icosahedron).
6. Solids look different from different views — front, side and top views (elevations).

**Worked example.** A polyhedron has 8 faces and 12 vertices. By Euler, 8 + 12 − E = 2 → E = 18.

**Common errors**
- Counting hidden faces or edges incorrectly in the picture.
- Applying Euler's formula to a cylinder or cone.

> **🧠 Mnemonic — Euler's formula**
> **"Faces plus Vertices, minus Edges, equals Two"**
> F — Faces
> V — Vertices
> E — Edges
> F + V − E = 2
> *Why it sticks:* "Fun Vacation Ends at Two" — F, V, E, 2.

### 4.7 Factorisation

**Definition.** **Factorisation** is writing an expression as a product of its factors, so that the product is the original expression.

**Key facts**
1. Methods: **common factor**; **regrouping** terms; **using identities**; **splitting the middle term** for x² + bx + c.
2. Factorising reverses multiplication.
3. Division of polynomials: monomial ÷ monomial, polynomial ÷ monomial, polynomial ÷ polynomial by factorisation or long division.
4. The expression is correct when expanding the factors returns the original.

**Rules**
- a² − b² = (a + b)(a − b); a² + 2ab + b² = (a + b)²; a² − 2ab + b² = (a − b)².
- x² + (a + b)x + ab = (x + a)(x + b): find two numbers whose sum is b and product is c.

**Worked example.** (i) 6x²y − 9xy² = 3xy(2x − 3y). (ii) 4x² − 25 = (2x + 5)(2x − 5). (iii) x² + 7x + 12 → numbers with sum 7, product 12 are 3, 4 → (x + 3)(x + 4). (iv) ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y).

**Common errors**
- Pulling out a common factor but dropping a term (leaving a 1 where one belongs).
- Assuming x² + 25 factorises as (x + 5)² (it has no real factors).

> **🧠 Mnemonic — Factorisation checklist**
> **"CRIS" — Common, Regroup, Identity, Split**
> C — take the Common factor first
> R — Regroup four terms in pairs
> I — spot an Identity (difference or perfect square)
> S — Split the middle term for a quadratic
> *Why it sticks:* always try them in this order, like a quick "cris" (crisp) check.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Prime powers in squares and cubes | "Square = pairs, Cube = triples" | Square — every prime appears in pairs (even power); Cube — every prime appears in triples (power divisible by 3) |
| 2 | Possible last digits of a square | "Squares live at 0-1-4-5-6-9" | Allowed: 0, 1, 4, 5, 6, 9; Forbidden: 2, 3, 7, 8 (read as "2378 never squares") |
| 3 | Prime factorisation method for roots | "Pair for square, Triple for cube" | Factorise into primes; Pair identical primes (square root) / group in triples (cube root); Pick one prime from each group; Multiply the picks |
| 4 | Sign of a power | "Even makes happy, odd keeps sad" | Negative base with even exponent → positive; Negative base with odd exponent → negative |
| 5 | Six laws of exponents | "MDPUZ — Multiply-Add, Divide-Subtract, Power-Multiply" | M — same base multiplied: add exponents; D — same base divided: subtract exponents; P — power of a power: multiply exponents; U — same exponent: unite the bases (ab)ᵐ; Z — zero exponent gives 1 |
| 6 | Negative exponent flip | "Negative power? Flip the tower." | Negative exponent → move base to the other side of the fraction bar; Exponent turns positive |
| 7 | Direction of decimal shift | "Big goes Left (+), Small goes Right (−)" | Decimal moved left → positive power of 10; Decimal moved right → negative power of 10 |
| 8 | Properties of rational number operations | "CCAID-Z": Closure, Commutative, Associative, Identity, Distributive; Zero has no reciprocal | C — Closure; C — Commutative; A — Associative; I — Identity and Inverse; D — Distributive; Z — zero has no multiplicative inverse |
| 9 | Diagonal properties of special quadrilaterals | "Rectangle EQUALS, Rhombus RIGHT, Square BOTH, Parallelogram HALVES" | Rectangle — diagonals equal; Rhombus — diagonals perpendicular (right angle) bisectors; Square — equal and perpendicular; Parallelogram — diagonals just bisect each other |
| 10 | SI formula | "PRT over 100" | P — Principal; R — Rate per cent per annum; T — Time in years; SI = P × R × T ÷ 100 |
| 11 | Where does the percentage base sit? | "Profit-Loss on Cost, Discount on Mark" | Profit % and Loss % — divide by Cost Price; Discount % — divide by Marked Price |
| 12 | Square of a binomial | "First square, twice the cross, last square" | a² — first term squared; 2ab — twice the product of the two terms; b² — last term squared |
| 13 | Steps to solve a linear equation | "BTCD" — Brackets, Transpose, Combine, Divide | B — open the Brackets (and clear fractions); T — Transpose variable terms to one side; C — Combine like terms; D — Divide by the coefficient, then check |
| 14 | Cylinder formulas | "Curved is 2 pi r h; the tin has pi r squared h" | CSA = 2πrh; TSA = 2πr(r + h); V = πr²h |
| 15 | Signs in the four quadrants | "Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus" | I — both positive; II — x negative, y positive; III — both negative; IV — x positive, y negative |
| 16 | Divisibility by 3, 9 and 11 | "3 and 9 add up, 11 alternates" | 3 — digit sum divisible by 3; 9 — digit sum divisible by 9; 11 — alternating sum (odd places − even places) is 0 or multiple of 11 |
| 17 | Probability scale | "Zero never, One always" | 0 — impossible event; 1 — certain event; in between — more or less likely |
| 18 | Euler's formula | "Faces plus Vertices, minus Edges, equals Two" | F — Faces; V — Vertices; E — Edges; F + V − E = 2 |
| 19 | Factorisation checklist | "CRIS" — Common, Regroup, Identity, Split | C — take the Common factor first; R — Regroup four terms in pairs; I — spot an Identity (difference or perfect square); S — Split the middle term for a quadratic |

---

## Sources
- Parent syllabus: `../HP_Class-08.md` (HPBOSE Class 8, 2026-27).
- Ganita Prakash Parts 1 & 2 (NCERT, NCF-SE)
- NCERT, NCF-SE 2023 (https://ncert.nic.in/pdf/NCFSE-2023-August_2023.pdf).
- *Ganita Prakash* Class 8 Parts 1 & 2, NCERT (chapter titles beyond Ch 1-2 not individually verified; content areas follow the syllabus file).
