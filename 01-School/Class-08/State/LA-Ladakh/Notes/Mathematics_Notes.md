---
notes_for: school|LA|Class-08
board: CBSE (UT Ladakh government schools; NCERT-based, formerly JKBOSE)
level: Class 8 (Upper Primary, terminal year of Middle Stage)
subject: Mathematics
textbook: Ganita Prakash Parts I & II (NCERT, 2025)
session: 2026-27
mnemonic_count: 31
last_written: 2026-10-05
---

# UT Ladakh Class 8 — Mathematics: Complete Study Notes
*Based on the syllabus in `../LA_Class-08.md` (section 3.1) · Textbook: Ganita Prakash Parts I & II (NCERT, 2025)*

## How to use these notes
Each chapter is a `##` unit and each sub-topic listed in the syllabus is a `###` heading with Definition, Key facts, Rules, Worked example, Common errors and (where there is something to memorise) a mnemonic. Mnemonics sit in `🧠` boxes and are all collected in the Master List at the end. Chapters 1-7 (Part I) follow the confirmed syllabus table.

> ⚠️ Unverified — Part II chapter titles (chapters 8-14). The parent syllabus could not confirm them. Units 8-14 below follow the *expected curricular coverage* (inverse proportion and compound interest, linear equations, area, surface area, volume, data handling and graphs, probability) split into seven units. Titles, numbering and order must be checked against the printed Part II. The content itself is standard Class 8 mathematics. No board examination exists at Class 8; assessment is school-based.

---

## Unit 1 — A Square and A Cube

### 1.1 Square numbers and properties

**Definition.** A **square number** (perfect square) is the product of a natural number with itself: n² = n × n.

**Key facts**
1. Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225 ...
2. A square number ends only in 0, 1, 4, 5, 6 or 9, never in 2, 3, 7 or 8.
3. Squares of even numbers are even; squares of odd numbers are odd.
4. A number ending in an odd count of zeros is not a perfect square; squares have an even number of zeros.
5. n² = sum of the first n odd numbers (1+3+5+7 = 16 = 4²).
6. Between n² and (n+1)² there are 2n non-square numbers.
7. (n+1)² − n² = 2n + 1.

**Rules / formulas**
- (a + b)² = a² + 2ab + b²; for numbers ending in 5: (10a+5)² = a(a+1) hundreds + 25, i.e. a(a+1) followed by 25.

**Worked example.** Find 75². a = 7, so a(a+1) = 7 × 8 = 56. Append 25: 75² = 5625. Check: 75 × 75 = 5625.

**Common errors.** Believing that a number ending in 1, 4, 5, 6 or 9 *must* be a perfect square (the unit digit is only a necessary test). Writing 15² = 125.

> **🧠 Mnemonic — unit digits a square can end in**
> **"0 1 4 5 6 9 — NINE-ish, not 2 3 7 8"**
> 0, 1, 4, 5, 6, 9 — allowed last digits of a square
> 2, 3, 7, 8 — never
> *Why it sticks:* the allowed digits are exactly the last digits of 0², 1², 2², 3², 4², 5² (0,1,4,9,6,5): square the digits 0-5 and read the last digit.

### 1.2 Square roots by factorisation and long division

**Definition.** The **square root** of n, written √n, is the positive number whose square is n.

**Key facts**
1. Factorisation method: split the number into prime factors, pair equal primes, take one from each pair.
2. If any prime remains unpaired, the number is not a perfect square.
3. Long division method: pair digits from the decimal point (right to left for the integer part), find the largest square ≤ the first pair, bring down the next pair, double the quotient, find the next digit x so that (20q + x) × x fits.
4. For decimals, pair the digits of the fractional part left to right, adding zeros as needed.
5. A perfect square with k digits has a root of ⌈k/2⌉ digits.

**Worked example (factorisation).** √1764. 1764 = 4 × 441 = 2² × 21² = 2² × 3² × 7². So √1764 = 2 × 3 × 7 = 42.

**Worked example (long division).** √529: pairs 5|29. Largest square ≤ 5 is 4 (2). Remainder 1, bring down 29 → 129. Double 2 = 4; find x with (40 + x)x ≤ 129: x = 3 gives 43 × 3 = 129. Remainder 0. √529 = 23.

**Common errors.** Pairing digits from the left in the integer part; forgetting to double the whole quotient; taking one factor per prime rather than one per *pair*.

> **🧠 Mnemonic — long-division square root steps**
> **PDDRB — "Pair, Divide, Double, Reckon, Bring"**
> P — Pair the digits from the decimal point
> D — Divide: largest square under the first pair
> D — Double the quotient so far for the new divisor stub
> R — Reckon the digit x so that (stub + x) × x fits
> B — Bring down the next pair and repeat
> *Why it sticks:* it reads like the loop you run each round.

### 1.3 Cube numbers

**Definition.** A **cube number** (perfect cube) is n³ = n × n × n for a natural number n.

**Key facts**
1. Cubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.
2. A cube of an even number is even, of an odd number odd.
3. n³ ends in the digit pattern: cube of a number ending in 1,4,5,6,9,0 ends in the same digit; 2↔8 and 3↔7 swap.
4. Sum of the first n odd-number groups: 1³ = 1, 2³ = 3+5, 3³ = 7+9+11, ...
5. 1³ + 2³ + ... + n³ = (1 + 2 + ... + n)².
6. Taxicab number 1729 = 1³ + 12³ = 9³ + 10³ (Ramanujan, the smallest number expressible as a sum of two cubes in two ways).

**Worked example.** Is 3375 a perfect cube? 3375 = 5³ × 27 = 5³ × 3³ — every prime appears in a triple. Yes: 3375 = 15³.

**Common errors.** Confusing 2³ = 8 with 2 × 3 = 6; thinking negative numbers have no cube (they do: (−3)³ = −27).

> **🧠 Mnemonic — last digit of a cube**
> **"Same stays, 2-8 and 3-7 swap"**
> 0, 1, 4, 5, 6, 9 — cube ends in the same digit
> 2 → 8 and 8 → 2
> 3 → 7 and 7 → 3
> *Why it sticks:* the swapped pairs add up to 10 (2+8, 3+7), a visible "swap with the partner" picture.

### 1.4 Cube roots

**Definition.** The **cube root** of n, ∛n, is the number whose cube is n.

**Key facts**
1. Prime-factorisation method: group primes in triples, take one from each triple.
2. Unit-digit method for perfect cubes up to 6 digits: split the number into the last three digits and the rest. The last three digits give the units digit of the root; the rest bounds the tens digit between consecutive cubes.
3. ∛(−n) = −∛n; ∛(ab) = ∛a × ∛b.

**Worked example.** ∛13824. Last three digits 824 end in 4, so the root ends in 4. The rest is 13; 2³ = 8 ≤ 13 < 27 = 3³, so the tens digit is 2. Root = 24. Check: 24³ = 13824.

**Common errors.** Grouping prime factors in pairs; using the unit-digit method on non-cubes without checking the result.

> **🧠 Mnemonic — grouping primes**
> **"Square = Pairs, Cube = Triples"**
> S — square root takes one from every pair of equal primes
> C — cube root takes one from every triple of equal primes
> *Why it sticks:* the name of the power (2 or 3) tells you the size of the group.

### 1.5 Pythagorean-type patterns

**Definition.** A **Pythagorean triplet** is three natural numbers (a, b, c) with a² + b² = c².

**Key facts**
1. For any natural m > 1, (2m, m² − 1, m² + 1) is a Pythagorean triplet.
2. Familiar triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (20,21,29).
3. Multiples of a triple are triples: (6,8,10), (9,12,15).
4. Square-number pattern: 1² = 1, 11² = 121, 111² = 12321 ...

**Worked example.** Take m = 4: 2m = 8, m² − 1 = 15, m² + 1 = 17. Check: 64 + 225 = 289 = 17².

**Common errors.** Applying the formula with m = 1 (gives a zero side); assuming every triplet has the pattern (m² − 1) with consecutive hypotenuse (e.g. (20,21,29) does not arise from it directly).

> **🧠 Mnemonic — triplet generator**
> **"Twice-m, m-square minus, m-square plus"**
> 2m — twice m
> m² − 1 — m square minus one
> m² + 1 — m square plus one
> *Why it sticks:* the long sides differ by 2, so the last two are always "one below, one above" m².

### 1.6 Estimating roots

**Definition.** **Estimating** a root means locating it between two consecutive integers (or to a decimal place) by comparing with nearby perfect squares or cubes.

**Key facts**
1. If a² < n < (a+1)², then a < √n < a + 1.
2. Refine by squaring the midpoint, or linear interpolation: √n ≈ a + (n − a²)/(2a + 1).
3. The same logic works for cube roots with consecutive cubes.

**Worked example.** Estimate √50: 7² = 49 < 50 < 64 = 8², so 7 < √50 < 8. Formula: 7 + (50 − 49)/15 = 7.067. Actual √50 = 7.071 (to 3 d.p.).

**Common errors.** Saying √50 is "about 25"; ignoring which perfect square is nearer.

> **🧠 Mnemonic — sandwiching**
> **"Nearest neighbours": a² ≤ n < (a+1)²**
> Find the perfect-square neighbours of n, then the root sits between their roots.
> *Why it sticks:* picture n as a house between two numbered gates.

---

## Unit 2 — Power Play

### 2.1 Exponents and powers

**Definition.** In aⁿ, **a** is the **base** and **n** the **exponent** (or index); aⁿ means a multiplied by itself n times (n a natural number).

**Key facts**
1. a¹ = a; a⁰ = 1 (a ≠ 0).
2. (−a)ⁿ is positive when n is even and negative when n is odd.
3. 10ⁿ is 1 followed by n zeros.
4. Powers grow very fast: 2¹⁰ = 1024.

**Worked example.** Evaluate (−2)⁵ = −32; (−2)⁴ = 16; −2⁴ = −16 (the minus is not inside the bracket).

**Common errors.** Reading 2³ as 2 × 3; confusing (−2)⁴ with −2⁴.

### 2.2 Laws of exponents

**Definition.** The **laws of exponents** are rules for combining powers with the same base (or same exponent).

**Rules**
1. aᵐ × aⁿ = aᵐ⁺ⁿ
2. aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)
3. (aᵐ)ⁿ = aᵐⁿ
4. aᵐ × bᵐ = (ab)ᵐ
5. aᵐ ÷ bᵐ = (a/b)ᵐ (b ≠ 0)
6. a⁰ = 1

**Worked example.** Simplify (2³ × 2⁵) ÷ 2⁴ = 2⁸ ÷ 2⁴ = 2⁴ = 16. Simplify (3²)³ × 3 = 3⁶ × 3 = 3⁷ = 2187.

**Common errors.** Adding bases (2³ × 2⁵ ≠ 4⁸); multiplying exponents when multiplying powers (that is only for power-of-a-power); using the laws with different bases and different exponents.

> **🧠 Mnemonic — the laws of exponents**
> **"MAD-PUP": Multiply-Add, Divide-subtract, Power-multiply, Product, Unit zero, Power of quotient**
> M — Multiply same bases: Add exponents
> D — Divide same bases: subtract exponents
> P — Power of a power: multiply exponents
> (ab)ᵐ — Product to the power splits
> a⁰ — zero power is 1
> *Why it sticks:* "Multiply → Add, Divide → subtract, Power → multiply": the operation on bases drops one level down in the exponent.

### 2.3 Negative exponents

**Definition.** For a ≠ 0 and n a natural number, **a⁻ⁿ = 1/aⁿ**; a⁻ⁿ is the reciprocal of aⁿ.

**Key facts**
1. (a/b)⁻ⁿ = (b/a)ⁿ.
2. All laws of exponents remain valid for integer exponents.
3. 10⁻¹ = 0.1, 10⁻² = 0.01, 10⁻³ = 0.001.

**Worked example.** (2/3)⁻³ = (3/2)³ = 27/8. And 5⁻² × 5⁴ = 5² = 25.

**Common errors.** Writing 2⁻³ = −8 or −1/8; negative exponent means *reciprocal*, not a negative number.

> **🧠 Mnemonic — negative exponent**
> **"Flip it, then forget the minus"**
> F — flip the base to its reciprocal
> F — forget the minus sign on the exponent
> *Why it sticks:* the minus in the exponent does its work by flipping, so it is used up and disappears.

### 2.4 Expressing large and small numbers in standard (scientific) form

**Definition.** A number is in **standard (scientific) form** when written as k × 10ⁿ with 1 ≤ k < 10 and n an integer.

**Key facts**
1. Large numbers have positive n, numbers below 1 have negative n.
2. To convert, move the decimal point until one non-zero digit lies to its left; count the places moved.
3. Examples: distance Earth–Sun ≈ 1.496 × 10¹¹ m; diameter of a hydrogen atom ≈ 1 × 10⁻¹⁰ m (approximate values).

**Worked example.** 0.000056 = 5.6 × 10⁻⁵ (decimal point moved 5 places right). 7,200,000 = 7.2 × 10⁶ (moved 6 places left).

**Common errors.** Writing 56 × 10⁻⁶ (k must be between 1 and 10); wrong sign of n.

> **🧠 Mnemonic — sign of the exponent**
> **"Big goes Left: positive; Small goes Right: negative"**
> L — decimal moves Left for a big number, n positive
> R — decimal moves Right for a small number, n negative
> *Why it sticks:* a big number needs the point to travel back to its start; a tiny number sends it forward into the decimals.

### 2.5 Comparing magnitudes

**Definition.** To **compare magnitudes** is to decide which of two numbers is larger, using standard form.

**Key facts**
1. First compare the exponents of 10: the larger exponent gives the larger number (for positive numbers).
2. If exponents are equal, compare the k values.
3. To say "how many times larger", divide the two numbers: (a × 10ᵐ) ÷ (b × 10ⁿ) = (a/b) × 10ᵐ⁻ⁿ.

**Worked example.** Which is larger: 3.2 × 10⁵ or 9.8 × 10⁴? Exponent 5 > 4, so 3.2 × 10⁵ (= 320,000) is larger. Ratio ≈ 3.27.

**Common errors.** Comparing k values first (9.8 > 3.2 so "9.8 × 10⁴ is larger"), ignoring the exponents.

---

## Unit 3 — A Story of Numbers

### 3.1 Development of number systems

**Definition.** A **number system** is a set of symbols and rules used to represent and combine quantities.

**Key facts**
1. Early counting used tallies, notches and objects (pebbles, knots).
2. Additive systems (Egyptian) repeat symbols; positional systems use place value.
3. Systems differ in base: base 10 (decimal), base 20 (Mayan), base 60 (Babylonian).
4. Number sets grow: natural numbers N → whole numbers W → integers Z → rational numbers Q.

**Worked example.** In an additive system with symbol for 10 and 1, 23 is written as two tens and three ones. In place value, the same digits 2 and 3 mean 2 × 10 + 3.

**Common errors.** Saying all ancient systems had a zero; assuming "Hindu-Arabic" digits arrived in a single step.

> **🧠 Mnemonic — number-set nesting**
> **"No Wonder I Read"**
> N — Natural
> W — Whole
> I — Integers
> R — Rational
> *Why it sticks:* each set sits inside the next; N ⊂ W ⊂ Z ⊂ Q.

### 3.2 Numerals across cultures

**Definition.** **Numerals** are the written symbols for numbers; different cultures developed different numeral systems.

**Key facts**
1. Egyptian hieroglyphic: additive, base 10.
2. Babylonian: positional, base 60, wedge marks (cuneiform).
3. Roman: I, V, X, L, C, D, M with subtractive forms (IV = 4); no zero.
4. Mayan: base 20 with dots and bars, with a symbol for zero.
5. Brahmi numerals (India) are ancestors of modern Hindu-Arabic numerals.

**Worked example.** Roman XLIV = (50 − 10) + (5 − 1) = 44.

**Common errors.** Repeating a Roman symbol four times (IIII, XXXX); writing VX for 5.

> **🧠 Mnemonic — Roman numerals in order**
> **"I Value Xylophones Like Cows Don't Mind"**
> I — 1
> V — 5
> X — 10
> L — 50
> C — 100
> D — 500
> M — 1000
> *Why it sticks:* the funny sentence keeps the order I V X L C D M; the pattern 1-5-10-50-100-500-1000 alternates ×5, ×2.

### 3.3 Place value and the role of zero

**Definition.** In a **place-value system** the value of a digit depends on its position; **zero** serves as a placeholder and as a number.

**Key facts**
1. In base 10, positions are units, tens, hundreds, ... with each place ten times the one on its right.
2. Zero as a placeholder distinguishes 205 from 25.
3. Zero as a number with its own arithmetic is an Indian contribution; Brahmagupta (628 CE, *Brahmasphutasiddhanta*) stated rules for operating with zero.

**Worked example.** 4,07,305 (Indian system) = 4 × 100000 + 0 × 10000 + 7 × 1000 + 3 × 100 + 0 × 10 + 5.

**Common errors.** Treating the placeholder zero as optional; saying that x ÷ 0 is 0 (it is undefined).

### 3.4 Indian mathematical tradition

**Definition.** The **Indian mathematical tradition** refers to the body of mathematical work from the Vedic period through Aryabhata, Brahmagupta, Bhaskara and the Kerala school.

**Key facts**
1. Aryabhata (born 476 CE) wrote the *Aryabhatiya*; gave a value of π ≈ 3.1416.
2. Brahmagupta (628 CE): rules for zero and negative numbers.
3. Bhaskara II (12th century) wrote the *Lilavati* (arithmetic) and *Bijaganita* (algebra).
4. The Kerala school (Madhava, c. 14th century) developed infinite series for sine, cosine and arctangent.
5. The decimal place-value system with zero spread via Arab scholars to Europe.

> ⚠️ Unverified — exact dates and the choice of mathematicians highlighted in the 2025 textbook chapter; the above are standard historical dates, not a transcription of the textbook.

**Worked example.** Brahmagupta's rule for zero: a + 0 = a and a × 0 = 0 for any number a; so 7 + 0 = 7 and 7 × 0 = 0, while 7 ÷ 0 has no value.

**Common errors.** Calling the digits "Arabic invention" without crediting their Indian origin; assigning Madhava to the wrong century.

> **🧠 Mnemonic — who did what**
> **"A-B-B-M": Aryabhata, Brahmagupta, Bhaskara, Madhava**
> A — Aryabhata: π and the Aryabhatiya
> B — Brahmagupta: zero rules
> B — Bhaskara II: Lilavati
> M — Madhava: infinite series
> *Why it sticks:* the order is chronological: 5th, 7th, 12th, 14th century.

### 3.5 Rational numbers on the number line

**Definition.** A **rational number** is a number that can be written p/q with p, q integers and q ≠ 0.

**Key facts**
1. Every integer is rational (n = n/1).
2. Rational numbers are dense: between any two there are infinitely many more.
3. To plot p/q (q > 0), divide each unit segment into q equal parts and count p parts from zero (to the left if p is negative).
4. Mean of two rationals a and b, (a + b)/2, lies between them.
5. Decimal expansions of rationals terminate or repeat.

**Worked example.** Find a rational between 1/4 and 1/2: (1/4 + 1/2)/2 = 3/8. Plot −3/4: divide the segment from 0 to −1 into 4 parts and take 3.

**Common errors.** Thinking there is "no number between 0.1 and 0.2"; plotting −3/4 to the right of 0.

---

## Unit 4 — Quadrilaterals

### 4.1 Types of quadrilaterals

**Definition.** A **quadrilateral** is a closed figure bounded by four line segments.

**Key facts**
1. Parts: 4 vertices, 4 sides, 2 diagonals, 4 angles.
2. Convex: both diagonals lie inside; concave: one diagonal lies outside.
3. Types: trapezium (one pair of parallel sides), parallelogram (two pairs), rhombus, rectangle, square, kite.
4. Hierarchy: a square is a rectangle and a rhombus; each of these is a parallelogram; each parallelogram is a trapezium (under the inclusive definition).

> ⚠️ Unverified — whether the 2025 textbook uses the inclusive definition of the trapezium (at least one pair of parallel sides) or the older exclusive one (exactly one). Follow the textbook in use.

**Worked example.** A shape has 4 equal sides and 4 right angles: it is a square (rhombus + rectangle).

**Common errors.** Saying "a rectangle is not a parallelogram".

> **🧠 Mnemonic — the family tree**
> **"Quad → Trap → Para → Rhom/Rect → Square"**
> Quad — any four-sided figure
> Trap — one pair parallel
> Para — two pairs parallel
> Rhom/Rect — equal sides / right angles
> Square — both
> *Why it sticks:* each step adds a requirement; Square is at the bottom with all of them.

### 4.2 Angle sum property

**Definition.** The **angle sum property** states that the sum of the interior angles of a quadrilateral is 360°.

**Key facts**
1. Proof: a diagonal splits a quadrilateral into two triangles, each with angle sum 180°.
2. Sum of exterior angles (one at each vertex) of any convex polygon = 360°.
3. For an n-sided polygon, interior sum = (n − 2) × 180°.

**Worked example.** Three angles of a quadrilateral are 85°, 100° and 70°. Fourth = 360° − 255° = 105°.

**Common errors.** Using 180° for a quadrilateral; assuming the property fails for concave quadrilaterals (it holds).

> **🧠 Mnemonic — interior angle sum**
> **"Two triangles in a box = 360"**
> Draw a diagonal: 2 triangles × 180° = 360°.
> *Why it sticks:* the image of a square cut diagonally gives the number.

### 4.3 Properties of parallelogram, rhombus, rectangle, square, trapezium, kite

**Definition.** Each special quadrilateral is defined by its sides or angles; the properties follow.

**Key facts**
| Figure | Sides | Angles | Diagonals |
|---|---|---|---|
| Parallelogram | Opposite sides parallel and equal | Opposite angles equal; consecutive supplementary | Bisect each other |
| Rectangle | As parallelogram | All 90° | Equal; bisect each other |
| Rhombus | All four sides equal | Opposite angles equal | Bisect at right angles; bisect the vertex angles |
| Square | All sides equal | All 90° | Equal, bisect at 90° |
| Trapezium | One pair parallel | Angles on the same leg supplementary | Not equal in general; equal in an isosceles trapezium |
| Kite | Two pairs of adjacent sides equal | One pair of opposite angles equal | Perpendicular; one bisects the other |

**Worked example.** In parallelogram ABCD, ∠A = 70°. Then ∠C = 70° and ∠B = ∠D = 110°.

**Common errors.** Claiming rectangle diagonals are perpendicular (they are equal, not perpendicular); claiming rhombus diagonals are equal.

> **🧠 Mnemonic — diagonals**
> **"Rectangle Equal, Rhombus Right"**
> Rectangle — diagonals Equal
> Rhombus — diagonals at Right angles
> Square — both
> *Why it sticks:* the first letter matches the property; the square collects both.

### 4.4 Diagonals

**Definition.** A **diagonal** is a segment joining two non-adjacent vertices.

**Key facts**
1. A quadrilateral has exactly 2 diagonals.
2. A polygon with n sides has n(n − 3)/2 diagonals.
3. The properties of diagonals are the main tool for identifying a quadrilateral (see 4.3).
4. Diagonals bisecting each other (only) → parallelogram; also equal → rectangle; also perpendicular → rhombus; both → square.

**Worked example.** A pentagon has 5 × 2/2 = 5 diagonals; a hexagon has 6 × 3/2 = 9.

**Common errors.** Counting the sides as diagonals; forgetting the division by 2.

### 4.5 Construction of quadrilaterals

**Definition.** A quadrilateral is **constructed** from enough measurements to fix its shape (five independent measurements in general).

**Key facts**
1. Possible data sets: four sides and one diagonal; two diagonals and three sides; two adjacent sides and three angles; three sides and two included angles.
2. Standard approach: draw a triangle from the data, then locate the fourth vertex.
3. A parallelogram needs fewer data (e.g. two adjacent sides and the included angle); a rhombus needs a side and a diagonal; a square only the side.

**Worked example (steps).** Construct ABCD with AB = 5, BC = 4, CD = 6, DA = 3.5, AC = 7 cm. (i) Draw AC = 7. (ii) With A and C as centres, arcs of 5 and 4 meet at B. (iii) With A and C, arcs 3.5 and 6 meet at D (on the other side of AC). (iv) Join AB, BC, CD, DA.

**Common errors.** Four sides alone do not fix a quadrilateral (it can flex); measuring angles without a protractor aligned to the baseline.

---

## Unit 5 — Number Play

### 5.1 Number puzzles and patterns

**Definition.** A **number pattern** is a sequence or arrangement following a rule; a **puzzle** asks for numbers satisfying given conditions.

**Key facts**
1. Examples: triangular numbers 1, 3, 6, 10, 15 (nth = n(n+1)/2); square numbers; Fibonacci 1, 1, 2, 3, 5, 8 ...
2. Magic squares: all rows, columns and diagonals have the same sum.
3. Collatz-type sequences (halve if even, 3n + 1 if odd) are a classic curiosity.
4. Kaprekar's routine: 6174 for four-digit numbers (not all digits equal).

**Worked example.** 3 × 3 magic square with the numbers 1-9: constant 15. Rows: 2-7-6, 9-5-1, 4-3-8.

**Common errors.** Declaring a rule from two terms; assuming a pattern continues without checking.

> **🧠 Mnemonic — magic square sum**
> **"n times (n² + 1) over 2"**
> n(n² + 1)/2 — n = 3: 3 × 10 / 2 = 15
> *Why it sticks:* check with n = 3 gives the famous 15.

### 5.2 Divisibility reasoning

**Definition.** **a is divisible by b** if a = b × k for some integer k.

**Key facts (tests)**
1. 2: last digit even. 5: last digit 0 or 5. 10: last digit 0.
2. 3: digit sum divisible by 3. 9: digit sum divisible by 9.
3. 4: last two digits divisible by 4. 8: last three digits divisible by 8.
4. 6: divisible by 2 and 3. 11: (sum of digits in odd places) − (sum in even places) is 0 or a multiple of 11.
5. If a divides both b and c, then it divides b + c and b − c.

**Worked example.** Is 2,718 divisible by 9? 2+7+1+8 = 18, yes. Is 918,082 divisible by 11? odd places (from right): 2+0+1 = 3... use alternate sums: (2 + 0 + 1) − (8 + 8 + 9) = 3 − 25 = −22, divisible by 11: yes.

**Common errors.** Using the digit sum for 4; checking 6 only by 2 or only by 3.

> **🧠 Mnemonic — divisibility tests**
> **"2-5-10 last, 4-8 last-two-three, 3-9 sum, 11 alternate"**
> 2, 5, 10 — last digit
> 4, 8 — last 2, last 3 digits
> 3, 9 — digit sum
> 11 — alternating sum
> *Why it sticks:* each group of numbers shares a trick, just like their prime relatives.

### 5.3 Digit manipulation

**Definition.** **Digit manipulation** covers reversing, rearranging and operating on the digits of a number, using place value.

**Key facts**
1. A two-digit number with tens digit a and units digit b equals 10a + b; reversed it is 10b + a.
2. Sum of a two-digit number and its reverse = 11(a + b); difference = 9(a − b).
3. A three-digit number abc = 100a + 10b + c.
4. Cryptarithms: letters stand for digits; solve by column logic and carries.

**Worked example.** Show that 52 + 25 is divisible by 11: = 77 = 11 × 7; in general 11(a + b) with a = 5, b = 2.

**Common errors.** Writing the number as a × b instead of 10a + b; allowing the leading digit to be 0.

### 5.4 Generalising from patterns

**Definition.** To **generalise** is to express a pattern by a rule with variables, then verify it algebraically.

**Key facts**
1. Even number: 2n; odd number: 2n + 1; multiple of 5: 5n.
2. Three consecutive numbers: n, n + 1, n + 2, with sum 3(n + 1), always a multiple of 3.
3. Examples checked are not proofs; algebra proves for all numbers.

**Worked example.** Prove that the sum of two consecutive odd numbers is divisible by 4. (2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1).

**Common errors.** Concluding from three examples; using the same letter for different numbers.

---

## Unit 6 — We Distribute, Yet Things Multiply

### 6.1 Distributive property

**Definition.** The **distributive property** states a(b + c) = ab + ac.

**Key facts**
1. Works for subtraction: a(b − c) = ab − ac.
2. It makes mental maths easier: 7 × 98 = 7 × (100 − 2) = 700 − 14 = 686.
3. It is the base of expansion and factorisation.

**Worked example.** 12 × 105 = 12 × 100 + 12 × 5 = 1200 + 60 = 1260.

**Common errors.** a(b + c) = ab + c (distributing only to the first term).

### 6.2 Algebraic expressions and identities

**Definition.** An **algebraic expression** combines variables and constants by operations; an **identity** is an equation true for all values of the variables.

**Key facts**
1. Terms are added; factors are multiplied. Monomial (1 term), binomial (2), trinomial (3).
2. Like terms have the same variable part and can be combined.
3. Degree: the highest power of the variable.

**Worked example.** Simplify 3x² + 5x − 2x² + 7x = x² + 12x.

**Common errors.** Combining unlike terms (x² + x = x³); an equation is true for some values, an identity for all.

### 6.3 Multiplication of binomials

**Definition.** A **binomial** has two terms; multiplication uses the distributive property twice.

**Rules.** (a + b)(c + d) = ac + ad + bc + bd.

**Worked example.** (x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15. And (2a − 3)(a + 4) = 2a² + 8a − 3a − 12 = 2a² + 5a − 12.

**Common errors.** Missing the cross terms; sign errors with negative terms.

> **🧠 Mnemonic — binomial multiplication**
> **FOIL**
> F — First × First
> O — Outer × Outer
> I — Inner × Inner
> L — Last × Last
> *Why it sticks:* four letters for four products; none is skipped.

### 6.4 Factorisation

**Definition.** **Factorisation** writes an expression as a product of factors; it reverses expansion.

**Key facts**
1. Common factor method: 6x² + 9x = 3x(2x + 3).
2. Grouping: ax + ay + bx + by = (a + b)(x + y).
3. Using identities (see 6.5).
4. Trinomial x² + (p + q)x + pq = (x + p)(x + q).

**Worked example.** x² + 7x + 12: find two numbers with sum 7 and product 12: 3 and 4. = (x + 3)(x + 4).

**Common errors.** Stopping early (not taking the *highest* common factor); sign slips.

> **🧠 Mnemonic — factorising a trinomial**
> **"Sum in the middle, Product at the end"**
> S — the two numbers add to the middle coefficient
> P — and multiply to the constant
> *Why it sticks:* the mid-term is the sum; the last term is the product.

### 6.5 Standard identities

**Rules**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. (a + b)(a − b) = a² − b²
4. (x + a)(x + b) = x² + (a + b)x + ab

**Worked example.** 103² = (100 + 3)² = 10000 + 600 + 9 = 10609. 98 × 102 = (100 − 2)(100 + 2) = 9996. Factorise 49x² − 25 = (7x)² − 5² = (7x + 5)(7x − 5).

**Common errors.** (a + b)² = a² + b² (missing the middle term 2ab); (a − b)² = a² − b².

> **🧠 Mnemonic — squares of binomials**
> **"First squared, twice the product, last squared"**
> First² — a²
> Twice the product — ±2ab (sign follows the binomial)
> Last² — b² (always plus)
> *Why it sticks:* the recited rhythm replaces the missing middle term error.

---

## Unit 7 — Proportional Reasoning-1

### 7.1 Ratio and proportion

**Definition.** A **ratio** a : b compares two quantities of the same kind; a **proportion** states that two ratios are equal, a : b = c : d.

**Key facts**
1. In a proportion a : b :: c : d, a and d are the extremes, b and c the means; ad = bc.
2. Ratios are simplified by dividing by the HCF.
3. Sharing a quantity Q in ratio a : b gives aQ/(a + b) and bQ/(a + b).

**Worked example.** Share Rs 750 in the ratio 2 : 3. Parts = 5; Rs 150 per part. Shares: Rs 300 and Rs 450.

**Common errors.** Comparing quantities in different units (cm to m) without converting.

### 7.2 Direct proportion

**Definition.** Two quantities are in **direct proportion** if they increase (or decrease) together so that their ratio y/x stays constant.

**Key facts**
1. y/x = k (a constant) or x₁/y₁ = x₂/y₂.
2. Graph of direct proportion is a straight line through the origin.

**Worked example.** 5 kg of apples cost Rs 600; 8 kg cost x. 5/600 = 8/x, x = 960.

**Common errors.** Treating a quantity with a fixed charge (taxi fare with base fee) as direct proportion.

### 7.3 Unitary method

**Definition.** The **unitary method** finds the value of one unit first, then of the required number of units.

**Worked example.** 12 pens cost Rs 84. One pen = 84 ÷ 12 = Rs 7; 20 pens = 20 × 7 = Rs 140.

**Common errors.** Dividing when you should multiply at the second step.

### 7.4 Percentage

**Definition.** **Percent** means "per hundred": x% = x/100.

**Key facts**
1. x% of N = (x/100) × N.
2. Percentage increase/decrease = (change/original) × 100.
3. Convert: fraction → decimal → percent (multiply by 100).

**Worked example.** A price rises from Rs 400 to Rs 460: change 60, % = 60/400 × 100 = 15%.

**Common errors.** Taking the percentage change over the new value rather than the original.

### 7.5 Profit, loss and discount

**Definition.** **Profit** = SP − CP when SP > CP; **loss** = CP − SP when CP > SP. **Discount** = marked price − selling price.

**Rules**
1. Profit % = (Profit/CP) × 100; Loss % = (Loss/CP) × 100.
2. SP = CP × (100 + P%)/100 (profit); SP = CP × (100 − L%)/100 (loss).
3. Discount % = (Discount/MP) × 100; SP = MP × (100 − D%)/100.
4. Profit and loss are on the cost price; discount is on the marked price.

**Worked example.** A shirt marked Rs 800 is sold at 15% discount. SP = 800 × 85/100 = Rs 680. If CP = Rs 600, profit = Rs 80; profit % = 80/600 × 100 = 13.33%.

**Common errors.** Calculating profit % on SP; adding successive discounts (10% + 20% ≠ 30%).

> **🧠 Mnemonic — which base to use**
> **"CP for profit, MP for discount"**
> CP — Cost Price is the base for profit and loss %
> MP — Marked Price is the base for discount %
> *Why it sticks:* P and P (Profit/CP), D and M (Discount/Marked).

### 7.6 Simple interest

**Definition.** **Simple interest** (SI) is interest calculated only on the original principal.

**Rules.** SI = (P × R × T)/100; Amount A = P + SI. P = principal (Rs), R = rate (% per annum), T = time (years).

**Worked example.** P = Rs 5000, R = 8%, T = 3 years: SI = 5000 × 8 × 3/100 = Rs 1200; A = Rs 6200.

**Common errors.** Using months for T without converting to years (6 months = 0.5 year).

> **🧠 Mnemonic — SI formula**
> **"PRT over 100", "Please Return The 100"**
> P — Principal, R — Rate, T — Time; all over 100
> *Why it sticks:* the phrase is the formula in order.

---

## Unit 8 — Proportional Reasoning-2 (compound interest and inverse proportion)

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 8.1 Compound interest

**Definition.** **Compound interest** (CI) is interest calculated on the principal plus the interest already earned; CI = A − P.

**Rules**
1. Annual compounding: A = P(1 + R/100)ⁿ, with n in years.
2. Half-yearly compounding: A = P(1 + R/200)²ⁿ.
3. Quarterly compounding: A = P(1 + R/400)⁴ⁿ.
4. For the first year CI = SI; afterwards CI > SI.

**Worked example.** P = Rs 10,000, R = 10% p.a., n = 2 years. A = 10000 × (1.1)² = 10000 × 1.21 = Rs 12,100; CI = Rs 2,100. (SI would be Rs 2,000.)

**Common errors.** Using SI for CI; with half-yearly compounding forgetting to halve the rate *and* double the periods.

> **🧠 Mnemonic — compounding frequency**
> **"Halve the rate, double the time"**
> Half-yearly: rate ÷ 2, periods × 2
> Quarterly: rate ÷ 4, periods × 4
> *Why it sticks:* more periods per year means a smaller rate each time.

### 8.2 Inverse proportion

**Definition.** Two quantities are in **inverse proportion** if one increases as the other decreases so that their product xy remains constant.

**Key facts**
1. x₁y₁ = x₂y₂ = k.
2. Examples: speed and time for a fixed distance; workers and days for a fixed job.
3. The graph is a curve (a hyperbola), not a straight line.

**Worked example.** 6 workers finish a job in 10 days. 15 workers: 6 × 10 = 15 × d, d = 4 days.

**Common errors.** Applying direct proportion to workers and days; assuming "more means more" always.

> **🧠 Mnemonic — direct or inverse?**
> **"Same direction: divide (ratio); opposite: multiply (product)"**
> Direct — y/x constant
> Inverse — x × y constant
> *Why it sticks:* "inverse" flips the operation from division to multiplication.

---

## Unit 9 — Linear Equations in One Variable

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 9.1 Linear equations in one variable

**Definition.** A **linear equation in one variable** is an equation that can be written ax + b = 0 (a ≠ 0), with variable power 1.

**Key facts**
1. The **solution (root)** is the value of the variable that makes both sides equal.
2. Operations done on both sides keep the equation balanced: add, subtract, multiply or divide by the same non-zero number.
3. Transposing a term changes its sign.
4. Equations with the variable on both sides: collect variable terms on one side, constants on the other.
5. Equations with fractions: multiply by the LCM of denominators.
6. Word problems: choose the variable, form the equation, solve, check against the story.

**Worked example 1.** 5x − 7 = 3x + 9 → 2x = 16 → x = 8. Check: 40 − 7 = 33 = 24 + 9.

**Worked example 2.** x/2 + x/3 = 10. Multiply by 6: 3x + 2x = 60 → x = 12.

**Worked example 3 (word problem).** The sum of three consecutive numbers is 72. Let them be x, x + 1, x + 2: 3x + 3 = 72, x = 23. The numbers: 23, 24, 25.

**Worked example 4 (reducible form).** (2x + 1)/(3x − 2) = 5/4. Cross-multiply: 4(2x + 1) = 5(3x − 2) → 8x + 4 = 15x − 10 → 14 = 7x, x = 2.

**Common errors.** Forgetting to change the sign when transposing; multiplying only one term by the LCM; not checking the solution.

> **🧠 Mnemonic — solving steps**
> **"CBTD: Clear, Bracket, Transpose, Divide"**
> C — Clear fractions (multiply by the LCM)
> B — open Brackets
> T — Transpose variable to one side, constants to the other
> D — Divide by the coefficient
> *Why it sticks:* the order is the order of work; add "check" as a final step.

---

## Unit 10 — Area

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 10.1 Area of plane figures

**Definition.** **Area** is the measure of the surface enclosed by a closed plane figure, in square units.

**Rules**
1. Rectangle: l × b. Square: a². Parallelogram: base × height. Triangle: ½ × base × height.
2. Trapezium: ½ × (a + b) × h, where a and b are the parallel sides and h the distance between them.
3. Rhombus (or any quadrilateral with perpendicular diagonals): ½ × d₁ × d₂.
4. Kite: ½ × d₁ × d₂.
5. General quadrilateral: split it along a diagonal into two triangles; area = ½ × d × (h₁ + h₂), where h₁, h₂ are the perpendicular distances to the diagonal d.
6. Polygons: divide into triangles and trapezia.
7. Conversions: 1 m² = 10,000 cm²; 1 hectare = 10,000 m².

**Worked example.** Trapezium with parallel sides 10 cm and 6 cm, height 5 cm: ½ × 16 × 5 = 40 cm². Rhombus with diagonals 12 cm and 16 cm: ½ × 12 × 16 = 96 cm²; side = √(6² + 8²) = 10 cm.

**Common errors.** Using the slant side instead of the height; forgetting the ½; mixing units (m with cm).

> **🧠 Mnemonic — area formulas**
> **"Half for the pointed ones"**
> Triangle: ½ b h
> Trapezium: ½ (a + b) h
> Rhombus/kite: ½ d₁ d₂
> *Why it sticks:* shapes that taper or are built from triangles carry the half.

### 10.2 Area of a circle and composite figures

**Definition.** A **circle** of radius r has area πr² and circumference 2πr.

**Key facts**
1. π ≈ 22/7 or 3.14 (use the value given in the problem).
2. Composite figures: add or subtract the areas of simple parts.
3. Sector with angle θ: (θ/360) × πr².

> ⚠️ Unverified — whether the 2025 textbook covers circles and sectors in this chapter; they appear in the expected curricular coverage for the middle stage.

**Worked example.** Circle with radius 7 cm: area = 22/7 × 49 = 154 cm². A square of side 14 cm with a circle of radius 7 cm cut out: 196 − 154 = 42 cm².

**Common errors.** Using the diameter in place of the radius; area in linear units.

---

## Unit 11 — Surface Area

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 11.1 Surface area of cubes, cuboids and cylinders

**Definition.** The **surface area** of a solid is the total area of its outer faces. The **lateral (curved) surface area** (LSA/CSA) excludes the top and bottom.

**Rules** (l, b, h = length, breadth, height; r = radius)
1. Cuboid: TSA = 2(lb + bh + hl); LSA = 2h(l + b).
2. Cube (side a): TSA = 6a²; LSA = 4a².
3. Cylinder: CSA = 2πrh; TSA = 2πr(r + h).
4. Diagonal of a cuboid = √(l² + b² + h²).

**Worked example.** Cuboid 8 × 5 × 3 cm: TSA = 2(40 + 15 + 24) = 158 cm². Closed cylinder r = 7 cm, h = 10 cm: TSA = 2 × 22/7 × 7 × 17 = 748 cm².

**Common errors.** Using TSA where the open top or open bottom is not part of the surface (a tank without a lid: TSA − top); missing the factor 2.

> **🧠 Mnemonic — cuboid and cylinder surface**
> **"Cuboid: 2 of each pair; Cylinder: two circles plus a rolled rectangle"**
> Cuboid — 2(lb + bh + hl)
> Cylinder — 2πr² (two circles) + 2πrh (rectangle of height h and width 2πr)
> *Why it sticks:* the label of a tin of beans unrolled is a rectangle.

---

## Unit 12 — Volume

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 12.1 Volume of solids

**Definition.** **Volume** is the space occupied by a solid, in cubic units; **capacity** is the volume a container can hold.

**Rules**
1. Cuboid: l × b × h. Cube: a³.
2. Cylinder: πr²h.
3. Units: 1 m³ = 1,000,000 cm³; 1 litre = 1000 cm³; 1 m³ = 1000 litres.
4. Volume of a prism-like solid = base area × height.

**Worked example.** A tank 2 m × 1.5 m × 1 m holds 3 m³ = 3000 litres. A cylindrical can of r = 7 cm and h = 10 cm holds 22/7 × 49 × 10 = 1540 cm³.

**Common errors.** Mixing metres and centimetres; writing cm² for volume; using πrh instead of πr²h.

> **🧠 Mnemonic — volume = base × height**
> **"Base area times height, always"**
> Cuboid: (lb) × h; Cylinder: (πr²) × h
> *Why it sticks:* stacking layers of the base to the height makes the solid.

---

## Unit 13 — Data Handling and Graphs

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 13.1 Organising data and measures of central tendency

**Definition.** **Data** are collected facts or numbers. The **mean** is the sum of the observations divided by their count; the **median** is the middle value of the ordered data; the **mode** is the most frequent value.

**Key facts**
1. Mean = (sum of observations)/(number of observations).
2. Median: for n odd, the ((n + 1)/2)th value; for n even, the average of the (n/2)th and (n/2 + 1)th.
3. Range = highest − lowest.
4. A frequency table lists each value with its tally and count.

**Worked example.** Data: 4, 7, 7, 9, 13. Mean = 40/5 = 8; median = 7; mode = 7; range = 9.

**Common errors.** Taking the median without ordering the data; forgetting that a data set can have two modes or none.

> **🧠 Mnemonic — three Ms**
> **"Mean = Mathematical average, Median = Middle, Mode = Most"**
> Mean — total ÷ count
> Median — the middle one after sorting
> Mode — most often
> *Why it sticks:* the alliteration M-M-M gives each its meaning.

### 13.2 Graphs: bar graphs, histograms, pie charts and line graphs

**Definition.** A **graph** displays data visually. A **bar graph** uses separated bars for categories; a **histogram** uses touching bars for class intervals; a **pie chart** shows parts of a whole as sectors; a **line graph** shows change over time.

**Key facts**
1. Class interval 10-20 has width 10; class marks are midpoints.
2. In a histogram the bars touch because the data are continuous.
3. Pie chart central angle = (value/total) × 360°.
4. Choose the graph to fit the story: categories (bar), continuous intervals (histogram), parts of a whole (pie), trend (line).

**Worked example.** A class of 40 has 10 pupils choosing cricket: angle = 10/40 × 360° = 90°.

**Common errors.** Leaving gaps in a histogram; pie angles not summing to 360°; unequal scale on axes.

> **🧠 Mnemonic — pie chart angle**
> **"Fraction times 360"**
> (value ÷ total) × 360°
> *Why it sticks:* a full circle is the whole data set; each share is its fraction of 360.

---

## Unit 14 — Introduction to Probability

> ⚠️ Unverified — Part II title and chapter number; see the note at the top.

### 14.1 Probability: experiments, outcomes and events

**Definition.** **Probability** measures how likely an event is: P(E) = (number of outcomes favourable to E)/(total number of equally likely outcomes).

**Key facts**
1. An **experiment** is an action with uncertain result (tossing a coin); each possible result is an **outcome**; the set of outcomes is the **sample space**; an **event** is a collection of outcomes.
2. 0 ≤ P(E) ≤ 1; P = 0 for an impossible event, P = 1 for a certain event.
3. P(E) + P(not E) = 1.
4. Sum of the probabilities of all outcomes of an experiment = 1.
5. Equally likely outcomes: fair coin (H, T), fair die (1-6), cards (52 in a deck: 4 suits of 13).
6. Experimental (relative frequency) probability = times the event happened / total trials; it approaches the theoretical value for many trials.

**Worked example.** A die is rolled; P(a prime) = outcomes {2, 3, 5} → 3/6 = 1/2. P(not a prime) = 1 − 1/2 = 1/2. P(a number greater than 6) = 0.

**Common errors.** Thinking that after five heads a tail is "due" (tosses are independent); writing probability as a ratio favourable : unfavourable instead of favourable : total.

> **🧠 Mnemonic — probability**
> **"Favourable over Total, between Zero and One"**
> F/T — favourable outcomes divided by total outcomes
> 0 — impossible; 1 — certain
> *Why it sticks:* the fraction can never exceed its own whole.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | unit digits a square can end in | "0 1 4 5 6 9 — NINE-ish, not 2 3 7 8" | 0, 1, 4, 5, 6, 9 — allowed last digits of a square; 2, 3, 7, 8 — never |
| 2 | long-division square root steps | PDDRB — "Pair, Divide, Double, Reckon, Bring" | P — Pair the digits from the decimal point; D — Divide: largest square under the first pair; D — Double the quotient so far for the new divisor stub; R — Reckon the digit x so that (stub + x) × x fits; B — Bring down the next pair and repeat |
| 3 | last digit of a cube | "Same stays, 2-8 and 3-7 swap" | 0, 1, 4, 5, 6, 9 — cube ends in the same digit; 2 → 8 and 8 → 2; 3 → 7 and 7 → 3 |
| 4 | grouping primes | "Square = Pairs, Cube = Triples" | S — square root takes one from every pair of equal primes; C — cube root takes one from every triple of equal primes |
| 5 | triplet generator | "Twice-m, m-square minus, m-square plus" | 2m — twice m; m² − 1 — m square minus one; m² + 1 — m square plus one |
| 6 | sandwiching | "Nearest neighbours": a² ≤ n < (a+1)² | Find the perfect-square neighbours of n, then the root sits between their roots. |
| 7 | the laws of exponents | "MAD-PUP": Multiply-Add, Divide-subtract, Power-multiply, Product, Unit zero, Power of quotient | M — Multiply same bases: Add exponents; D — Divide same bases: subtract exponents; P — Power of a power: multiply exponents; (ab)ᵐ — Product to the power splits; a⁰ — zero power is 1 |
| 8 | negative exponent | "Flip it, then forget the minus" | F — flip the base to its reciprocal; F — forget the minus sign on the exponent |
| 9 | sign of the exponent | "Big goes Left: positive; Small goes Right: negative" | L — decimal moves Left for a big number, n positive; R — decimal moves Right for a small number, n negative |
| 10 | number-set nesting | "No Wonder I Read" | N — Natural; W — Whole; I — Integers; R — Rational |
| 11 | Roman numerals in order | "I Value Xylophones Like Cows Don't Mind" | I — 1; V — 5; X — 10; L — 50; C — 100; D — 500; M — 1000 |
| 12 | who did what | "A-B-B-M": Aryabhata, Brahmagupta, Bhaskara, Madhava | A — Aryabhata: π and the Aryabhatiya; B — Brahmagupta: zero rules; B — Bhaskara II: Lilavati; M — Madhava: infinite series |
| 13 | the family tree | "Quad → Trap → Para → Rhom/Rect → Square" | Quad — any four-sided figure; Trap — one pair parallel; Para — two pairs parallel; Rhom/Rect — equal sides / right angles; Square — both |
| 14 | interior angle sum | "Two triangles in a box = 360" | Draw a diagonal: 2 triangles × 180° = 360°. |
| 15 | diagonals | "Rectangle Equal, Rhombus Right" | Rectangle — diagonals Equal; Rhombus — diagonals at Right angles; Square — both |
| 16 | magic square sum | "n times (n² + 1) over 2" | n(n² + 1)/2 — n = 3: 3 × 10 / 2 = 15 |
| 17 | divisibility tests | "2-5-10 last, 4-8 last-two-three, 3-9 sum, 11 alternate" | 2, 5, 10 — last digit; 4, 8 — last 2, last 3 digits; 3, 9 — digit sum; 11 — alternating sum |
| 18 | binomial multiplication | FOIL | F — First × First; O — Outer × Outer; I — Inner × Inner; L — Last × Last |
| 19 | factorising a trinomial | "Sum in the middle, Product at the end" | S — the two numbers add to the middle coefficient; P — and multiply to the constant |
| 20 | squares of binomials | "First squared, twice the product, last squared" | First² — a²; Twice the product — ±2ab (sign follows the binomial); Last² — b² (always plus) |
| 21 | which base to use | "CP for profit, MP for discount" | CP — Cost Price is the base for profit and loss %; MP — Marked Price is the base for discount % |
| 22 | SI formula | "PRT over 100", "Please Return The 100" | P — Principal, R — Rate, T — Time; all over 100 |
| 23 | compounding frequency | "Halve the rate, double the time" | Half-yearly: rate ÷ 2, periods × 2; Quarterly: rate ÷ 4, periods × 4 |
| 24 | direct or inverse? | "Same direction: divide (ratio); opposite: multiply (product)" | Direct — y/x constant; Inverse — x × y constant |
| 25 | solving steps | "CBTD: Clear, Bracket, Transpose, Divide" | C — Clear fractions (multiply by the LCM); B — open Brackets; T — Transpose variable to one side, constants to the other; D — Divide by the coefficient |
| 26 | area formulas | "Half for the pointed ones" | Triangle: ½ b h; Trapezium: ½ (a + b) h; Rhombus/kite: ½ d₁ d₂ |
| 27 | cuboid and cylinder surface | "Cuboid: 2 of each pair; Cylinder: two circles plus a rolled rectangle" | Cuboid — 2(lb + bh + hl); Cylinder — 2πr² (two circles) + 2πrh (rectangle of height h and width 2πr) |
| 28 | volume = base × height | "Base area times height, always" | Cuboid: (lb) × h; Cylinder: (πr²) × h |
| 29 | three Ms | "Mean = Mathematical average, Median = Middle, Mode = Most" | Mean — total ÷ count; Median — the middle one after sorting; Mode — most often |
| 30 | pie chart angle | "Fraction times 360" | (value ÷ total) × 360° |
| 31 | probability | "Favourable over Total, between Zero and One" | F/T — favourable outcomes divided by total outcomes; 0 — impossible; 1 — certain |

---

## Sources
- NCERT, *Ganita Prakash* Textbook of Mathematics, Grade 8, Part I (2025) — https://ncert.nic.in/textbook/pdf/hegp1ps.pdf
- NCERT, *Ganita Prakash* Grade 8, Part II (2025) — https://ncert.nic.in/textbook.php (chapter titles not verified; see the note at the top)
- NCERT online textbook portal — https://ncertbooks.ncert.gov.in/
- National Curriculum Framework for School Education (NCF-SE) 2023
- Parent syllabus: `../LA_Class-08.md`, section 3.1 Mathematics
- General standard mathematical content (formulas and identities) is established school mathematics; textbook-specific examples and notation are not transcribed.
