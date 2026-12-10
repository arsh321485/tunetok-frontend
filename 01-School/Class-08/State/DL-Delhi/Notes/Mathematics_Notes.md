---
notes_for: school|DL-Delhi|Class-08
board: Delhi DoE / SCERT Delhi (NCERT curriculum, NCF-SE 2023)
level: Class 8 (Upper Primary, Middle Stage)
subject: Mathematics
textbook: Ganita Prakash, Parts 1 and 2 (NCERT, 2025)
session: 2026-27
units_covered: 14
mnemonic_count: 17
last_written: 2026-10-05
---

# Delhi (DoE) Class 8 — Mathematics: Complete Study Notes

*Based on the syllabus in `../DL_Class-08.md` §3.1 · Textbook: **Ganita Prakash** Parts 1 and 2 (NCERT, 2025)*

## How to use these notes

The syllabus lists 14 chapters in two parts. Part 2 chapter numbers restart at 1 in the syllabus and are kept that way here, so headings read "Part 1, Chapter n" and "Part 2, Chapter n". Every sub-topic in the syllabus table has its own heading with a definition, key facts, rules, a worked example and common errors; mnemonics are marked with the brain symbol and collected in the Master List at the end.

> ⚠️ Unverified — the syllabus itself states that the sub-topic detail was reconstructed from chapter titles, previews and NCF-SE 2023 learning outcomes, not from the printed contents page. These notes give standard Class 8 content for each named sub-topic; the printed book's order, activities and notation may differ.

---

## Part 1, Chapter 1 — A Square and A Cube

### P1.1.1 Square and cube numbers

**Definition.** A **square number** (perfect square) is the product of a natural number with itself: n² = n × n. A **cube number** (perfect cube) is n³ = n × n × n.

**Key facts**
1. Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. Cubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.
2. A perfect square ends only in 0, 1, 4, 5, 6 or 9, never in 2, 3, 7 or 8.
3. A number ending in an odd number of zeros cannot be a perfect square.
4. The square of an even number is even; of an odd number is odd. The same holds for cubes.
5. 64 is both a square (8²) and a cube (4³).

**Rules.** To test a number, factorise it into primes: it is a perfect square if every prime occurs in pairs, a perfect cube if every prime occurs in triplets.

**Worked example.** Is 1176 a perfect square? 1176 = 2 × 2 × 2 × 3 × 7 × 7 = 2³ × 3 × 7². The primes 2 and 3 are unpaired, so no. Smallest multiplier to make it a square: 2 × 3 = 6, giving 7056 = 84².

**Common errors.** Writing 5² = 10 (it is 25). Believing every number ending in 1 is a perfect square.

### P1.1.2 Patterns in squares and cubes

**Definition.** A **pattern** here is a regularity linking consecutive squares or cubes that can be stated as a general rule.

**Key facts**
1. (n + 1)² − n² = 2n + 1, so the gap between consecutive squares is the next odd number.
2. Sum of the first n odd numbers = n² (1 + 3 + 5 + 7 = 16 = 4²).
3. Sum of the first n natural numbers = n(n + 1)/2 (triangular numbers); the sum of two consecutive triangular numbers is a square.
4. 1³ + 2³ + … + n³ = [n(n + 1)/2]².
5. For a number ending in 5: (10a + 5)² = 100·a(a + 1) + 25, so 35² = 3 × 4 = 12 followed by 25 = 1225.
6. Between n² and (n + 1)² there are 2n non-square numbers.

**Worked example.** 1 + 3 + 5 + 7 + 9 + 11 = 6² = 36. Cube check: 1³ + 2³ + 3³ = 36 = (6)², since 1 + 2 + 3 = 6.

**Common errors.** Using the shortcut for numbers not ending in 5. Forgetting to square the whole sum in the cube-sum rule.

> **🧠 Mnemonic — square of a number ending in 5**
> **"Next-up, then 25"**
> N — multiply the tens digit(s) by the Next number up
> 25 — attach 25 at the end
> *Why it sticks:* 65² → 6 × 7 = 42, then 25 → 4225.

### P1.1.3 Square roots and cube roots

**Definition.** The **square root** of n, written √n, is the non-negative number whose square is n. The **cube root** ∛n is the number whose cube is n. Roots are the inverse operations of squaring and cubing.

**Key facts**
1. √ of a perfect square is a natural number; √2, √3, √5 are not (they are irrational).
2. Prime-factorisation method: pair primes for a square root, group in triplets for a cube root.
3. Division method (long division) gives square roots to any decimal place.
4. Negative numbers have a real cube root (∛(−27) = −3) but no real square root.
5. √(a × b) = √a × √b; √(a/b) = √a / √b.

**Worked example.** ∛3375: 3375 = 3 × 3 × 3 × 5 × 5 × 5 = 3³ × 5³, so ∛3375 = 3 × 5 = 15. √1764 = √(2² × 3² × 7²) = 2 × 3 × 7 = 42.

**Common errors.** Taking √16 = ±4 as the principal value (the symbol means 4). Halving the number instead of rooting it.

### P1.1.4 Estimation

**Definition.** **Estimation** finds the whole numbers between which a root lies and a close approximate value without full calculation.

**Key facts**
1. If a² < n < b² for consecutive a and b, then a < √n < b.
2. Linear refinement: √n ≈ a + (n − a²)/(2a).
3. √n has as many digits before the decimal point as the number of digit-pairs in n (pairing from the right).
4. Cube roots: find consecutive cubes around n.

**Worked example.** Estimate √70: 8² = 64, 9² = 81, so between 8 and 9. √70 ≈ 8 + 6/16 = 8.375 (actual 8.367). Estimate ∛100: 4³ = 64, 5³ = 125, so about 4.6.

**Common errors.** Assuming the root is exactly halfway between the two integers; checking only one neighbouring square.

### P1.1.5 Geometric interpretation of squaring and cubing

**Definition.** n² is the **area** of a square of side n; n³ is the **volume** of a cube of edge n. √n and ∛n recover the side or edge.

**Key facts**
1. Doubling the side multiplies area by 4 and volume by 8.
2. A square number of dots can be laid out as an n × n array; adding an L-shaped border of 2n + 1 dots gives (n + 1)².
3. A cube of edge n is built from n layers of n² unit cubes.
4. Units: square units for area, cubic units for volume.

**Worked example.** A cube of edge 5 cm has volume 125 cm³. Its square face has area 25 cm². A cube of volume 216 cm³ has edge 6 cm.

**Common errors.** Saying that doubling the side doubles the area. Mixing cm², cm³ in answers.

> **🧠 Mnemonic — scaling a shape by factor k**
> **"Length k, Area k-squared, Volume k-cubed"**
> L — length scales by k
> A — area scales by k²
> V — volume scales by k³
> *Why it sticks:* the powers 1, 2, 3 match the dimensions 1-D, 2-D, 3-D.

---

## Part 1, Chapter 2 — Power Play

### P1.2.1 Exponents and powers

**Definition.** In aⁿ, **a** is the **base**, **n** the **exponent** (index) and aⁿ the **power**: a multiplied by itself n times.

**Key facts**
1. 2⁵ = 32; (−2)³ = −8; (−2)⁴ = 16 (even exponent gives positive).
2. a¹ = a; 1ⁿ = 1; 0ⁿ = 0 for n > 0.
3. (−1)ⁿ is 1 if n is even, −1 if n is odd.
4. aⁿ is read "a to the power n".

**Worked example.** (−3)⁴ = (−3)(−3)(−3)(−3) = 81, but −3⁴ = −(3⁴) = −81.

**Common errors.** Treating 2³ as 2 × 3 = 6. Confusing (−3)⁴ with −3⁴.

### P1.2.2 Laws of exponents

**Definition.** The **laws of exponents** are rules for combining powers of the same base or the same exponent.

**Rules** (a, b non-zero; m, n integers)
1. aᵐ × aⁿ = aᵐ⁺ⁿ
2. aᵐ ÷ aⁿ = aᵐ⁻ⁿ
3. (aᵐ)ⁿ = aᵐⁿ
4. aᵐ × bᵐ = (ab)ᵐ
5. aᵐ ÷ bᵐ = (a/b)ᵐ
6. a⁰ = 1

**Worked example.** Simplify (2⁵ × 2³) ÷ 2⁴ = 2⁸ ÷ 2⁴ = 2⁴ = 16. Simplify 4³ × 5³ = 20³ = 8000.

**Common errors.** Adding exponents when bases differ (2³ × 3² is not 6⁵). Writing (aᵐ)ⁿ = aᵐ⁺ⁿ. Claiming 2³ + 2⁴ = 2⁷.

> **🧠 Mnemonic — laws of exponents**
> **"Multiply — Add; Divide — Subtract; Power of power — Multiply"**
> M-A — same base multiplied: add exponents
> D-S — same base divided: subtract exponents
> P-M — power raised to a power: multiply exponents
> *Why it sticks:* the operation changes one level down (× becomes +, ÷ becomes −, power becomes ×).

### P1.2.3 Negative exponents

**Definition.** For a ≠ 0, **a⁻ⁿ = 1/aⁿ**: a negative exponent means the reciprocal of the positive power.

**Key facts**
1. 2⁻³ = 1/8; (1/2)⁻² = 4.
2. a⁻ⁿ and aⁿ are reciprocals: aⁿ × a⁻ⁿ = 1.
3. (a/b)⁻ⁿ = (b/a)ⁿ.
4. All the laws in P1.2.2 still hold for negative integers.
5. A negative exponent does not make the number negative.

**Worked example.** (2/3)⁻³ = (3/2)³ = 27/8. Also 5⁻² × 5⁴ = 5² = 25.

**Common errors.** Writing 2⁻³ = −8 or −6. Forgetting that (a/b)⁻ⁿ flips the fraction.

### P1.2.4 Very large and very small numbers

**Definition.** Very large and very small quantities are handled by writing them as powers of 10 with a convenient coefficient.

**Key facts**
1. 10³ = 1,000; 10⁶ = one million; 10⁹ = one billion (thousand million); 10⁻³ = 0.001.
2. Approximate magnitudes: distance Earth–Sun ≈ 1.5 × 10¹¹ m; speed of light ≈ 3 × 10⁸ m/s; mass of an electron ≈ 9.1 × 10⁻³¹ kg; diameter of a hydrogen atom ≈ 10⁻¹⁰ m.
3. Moving the decimal point left raises the power of 10; right lowers it.
4. Convenient for comparing: a number with the larger power of 10 is larger when coefficients are comparable.

**Worked example.** 0.00045 = 4.5 × 10⁻⁴; 5,70,000 = 5.7 × 10⁵.

**Common errors.** Miscounting zeros. Using a positive power for small numbers.

### P1.2.5 Standard (scientific) notation

**Definition.** A number is in **standard form** when written as **a × 10ⁿ**, where 1 ≤ a < 10 and n is an integer.

**Rules.** To add or subtract, first express with the same power of 10. To multiply: multiply coefficients, add exponents. To divide: divide coefficients, subtract exponents. Re-adjust so 1 ≤ a < 10.

**Worked example.** (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴. And 6.2 × 10⁴ + 3 × 10³ = 62 × 10³ + 3 × 10³ = 65 × 10³ = 6.5 × 10⁴.

**Common errors.** Leaving a = 12 or a = 0.5 (not between 1 and 10). Adding exponents in addition problems.

> **🧠 Mnemonic — standard form checks**
> **"One-to-Ten, Integer power"**
> 1-10 — coefficient a must satisfy 1 ≤ a < 10
> I — the power n must be an Integer
> *Why it sticks:* two short checks to run on every answer.

---

## Part 1, Chapter 3 — A Story of Numbers

> ⚠️ Unverified — the sub-topics below describe the standard history of numeration. Which civilisations and examples the printed chapter uses, and its dates, were not checked; approximate dates are marked "c.".

### P1.3.1 Historical development of number systems

**Definition.** A **number system** is a systematic way of naming and writing numbers. Counting began with matching objects to marks, fingers or pebbles, and developed into symbols, grouping and finally positional notation.

**Key facts**
1. Earliest records are **tally marks** (one mark per object) on bones, e.g. the Ishango bone.
2. Next came **grouping** (bundles of 5 or 10) and **symbols** for larger groups.
3. The decisive advance was **positional** notation with a symbol for **zero** as a placeholder.
4. Trade, taxation, astronomy and building drove the need for larger numbers.

**Worked example.** Tally of 13: |||| |||| ||| (two bundles of five plus three). Reading takes counting; a positional numeral "13" uses one tens and three ones.

**Common errors.** Believing zero was always part of numerals; mixing up the invention of zero as a placeholder with zero as a number.

### P1.3.2 Numeration across civilisations

**Definition.** **Numeration** is the system of writing numbers; each civilisation devised its own.

**Key facts**
1. **Egyptian**: base 10, additive, separate hieroglyph for 1, 10, 100, 1000 …; no zero; order did not matter.
2. **Babylonian**: base 60 (sexagesimal), positional, cuneiform wedge marks; a later placeholder sign for empty place (c.).
3. **Roman**: I, V, X, L, C, D, M = 1, 5, 10, 50, 100, 500, 1000; additive with subtraction (IV = 4, IX = 9); no zero; no place value.
4. **Mayan**: base 20, positional, dot (1) and bar (5), shell for zero.
5. **Chinese rod numerals**: decimal positional using counting rods.
6. **Hindu-Arabic** (now used worldwide): base 10, positional, ten digits including 0.

**Worked example.** MCMXCIV = M (1000) + CM (900) + XC (90) + IV (4) = 1994. Rules: V, L, D are never repeated; I, X, C, M repeat at most three times in a row.

**Common errors.** Writing IC for 99 (correct XCIX). Reading Roman numerals as if they had place value.

> **🧠 Mnemonic — Roman numeral values**
> **"I Value Xylophones Like Cows Do Milk"**
> I — 1
> V — 5
> X — 10
> L — 50
> C — 100
> D — 500
> M — 1000
> *Why it sticks:* the silly sentence keeps the letters in value order.

### P1.3.3 Place value and base

**Definition.** In a **positional** system, a digit's value depends on its **place**; the **base** is the number of distinct digits and the factor between successive places.

**Key facts**
1. Base 10: place values 1, 10, 100, … (powers of 10).
2. Base 2 (binary) uses digits 0 and 1; place values 1, 2, 4, 8, 16, …
3. Base 60 survives in 60 minutes and 60 seconds.
4. Zero as a placeholder distinguishes 205 from 25.
5. Expanded form: 4,305 = 4 × 10³ + 3 × 10² + 0 × 10¹ + 5 × 10⁰.

**Worked example.** Binary 1101 = 1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = 13. Decimal 19 = 16 + 2 + 1 = 10011 in binary.

**Common errors.** Reading base-2 digits as base-10 (1101 is not "one thousand…"). Dropping the placeholder zero.

### P1.3.4 Indian contributions to numeration

**Definition.** The decimal place-value system with a symbol for zero was developed in India and later transmitted through the Arab world to Europe, hence the name **Hindu-Arabic numerals**.

**Key facts**
1. Early Indian numerals: **Brahmi** numerals with separate signs for 1–9 and for tens and hundreds.
2. **Aryabhata** (born 476 CE) described place value and gave methods for square and cube roots.
3. **Brahmagupta** (628 CE, *Brahmasphutasiddhanta*) stated rules for arithmetic with zero and negative numbers.
4. Sanskrit number names (eka, dasha, shata, sahasra, ayuta, lakh, koti) are decimal.
5. Transmission: Arab scholars such as **al-Khwarizmi** wrote on Indian numerals; **Fibonacci**'s *Liber Abaci* (1202) spread them in Europe.

**Worked example.** In Sanskrit tradition 1 followed by seven zeros is **koti** (1,00,00,000); the Indian grouping 1,00,00,000 differs from the international 10,000,000 in comma placement only.

**Common errors.** Calling the numerals "Arabic" alone and omitting their Indian origin; attributing zero to a single named inventor without qualification.

---

## Part 1, Chapter 4 — Quadrilaterals

### P1.4.1 Classification of quadrilaterals

**Definition.** A **quadrilateral** is a closed figure with four sides, four vertices and four angles. A **convex** quadrilateral has all interior angles below 180°; a **concave** one has one reflex angle.

**Key facts**
1. Special types: **trapezium** (one pair of parallel sides), **parallelogram** (both pairs parallel), **rhombus**, **rectangle**, **square**, **kite**.
2. Hierarchy: every square is a rectangle and a rhombus; every rectangle and rhombus is a parallelogram; every parallelogram is a trapezium if a trapezium needs at least one pair of parallel sides (the inclusive definition).
3. A quadrilateral has two diagonals joining opposite vertices.

**Worked example.** A figure with all sides equal and all angles 90° is a square: it satisfies the definitions of rhombus (equal sides) and rectangle (right angles) together.

**Common errors.** Saying a square is "not a rectangle". Confusing a kite with a rhombus (a kite needs only two pairs of adjacent equal sides).

### P1.4.2 Angle-sum property

**Definition.** The **angle-sum property** states that the four interior angles of any quadrilateral add up to **360°**.

**Rules.** Draw one diagonal: it splits the quadrilateral into two triangles, each of angle sum 180°, so the total is 2 × 180° = 360°. The exterior angles (one at each vertex) also sum to 360°.

**Worked example.** Angles are x, 2x, 3x and 4x. Then 10x = 360° so x = 36°, giving 36°, 72°, 108°, 144°.

**Common errors.** Applying the rule for triangles (180°). Using it for a concave figure without splitting carefully (it still holds, the diagonal must lie inside).

### P1.4.3 Properties of a parallelogram

**Definition.** A **parallelogram** has both pairs of opposite sides parallel.

**Key facts**
1. Opposite sides are equal.
2. Opposite angles are equal.
3. Adjacent angles are supplementary (add to 180°).
4. Diagonals bisect each other (but are not generally equal or perpendicular).
5. A diagonal divides it into two congruent triangles.

**Worked example.** In parallelogram ABCD, ∠A = 65°. Then ∠C = 65° and ∠B = ∠D = 180° − 65° = 115°.

**Common errors.** Assuming diagonals are equal. Assuming adjacent angles are equal.

### P1.4.4 Properties of a rhombus

**Definition.** A **rhombus** is a parallelogram with all four sides equal.

**Key facts**
1. All properties of a parallelogram hold.
2. Diagonals are **perpendicular bisectors** of each other.
3. Diagonals bisect the vertex angles.
4. Area = ½ × d₁ × d₂.

**Worked example.** Diagonals 6 cm and 8 cm cross at right angles at the midpoint, giving half-diagonals 3 and 4: side = √(3² + 4²) = 5 cm.

**Common errors.** Stating that the diagonals of a rhombus are equal (that is a rectangle property).

### P1.4.5 Properties of a rectangle

**Definition.** A **rectangle** is a parallelogram with one (hence all) angle(s) equal to 90°.

**Key facts**
1. Opposite sides equal; every angle is 90°.
2. Diagonals are **equal** and bisect each other.
3. Diagonals are not perpendicular unless it is a square.
4. Area = length × breadth; diagonal = √(l² + b²).

**Worked example.** A rectangle 12 cm by 5 cm has diagonal √(144 + 25) = 13 cm.

**Common errors.** Claiming the diagonals bisect the angles (true only for a square).

### P1.4.6 Properties of a square

**Definition.** A **square** is a rectangle with all sides equal; equivalently a rhombus with all angles 90°.

**Key facts**
1. All four sides equal, all four angles 90°.
2. Diagonals are equal, perpendicular and bisect each other and bisect the vertex angles (45° each).
3. Diagonal = side × √2; area = side² = ½ × diagonal².

**Worked example.** Side 7 cm gives diagonal 7√2 ≈ 9.9 cm and area 49 cm².

**Common errors.** Writing diagonal = 2 × side.

### P1.4.7 Properties of a trapezium

**Definition.** A **trapezium** has exactly one pair of parallel sides (the **bases**); the non-parallel sides are the **legs**. If the legs are equal it is an **isosceles trapezium**.

**Key facts**
1. Angles on the same leg (between the parallel lines) are supplementary.
2. In an isosceles trapezium base angles are equal and the diagonals are equal.
3. Area = ½ × (sum of parallel sides) × height.

**Worked example.** Parallel sides 10 cm and 6 cm, height 4 cm: area = ½ × 16 × 4 = 32 cm².

**Common errors.** Using the slant leg as the height.

### P1.4.8 Properties of a kite

**Definition.** A **kite** has two pairs of equal **adjacent** sides.

**Key facts**
1. The diagonals are perpendicular.
2. The diagonal along the axis of symmetry bisects the other diagonal and the vertex angles it joins.
3. One pair of opposite angles (between unequal sides) are equal.
4. Area = ½ × d₁ × d₂.

**Worked example.** Diagonals 10 and 6 give area 30 square units.

**Common errors.** Believing both diagonals bisect each other (only one is bisected).

### P1.4.9 Diagonals

**Definition.** A **diagonal** joins two non-adjacent vertices. Its behaviour distinguishes the special quadrilaterals.

**Key facts**
1. Bisect each other: parallelogram, rhombus, rectangle, square.
2. Equal: rectangle, square, isosceles trapezium.
3. Perpendicular: rhombus, square, kite.
4. Bisect vertex angles: rhombus, square.

**Worked example.** If the diagonals of a quadrilateral bisect each other and are equal, it is a rectangle.

**Common errors.** Mixing the "equal" list with the "perpendicular" list.

> **🧠 Mnemonic — diagonal properties**
> **"Rectangle is Equal, Rhombus is Right"**
> Rectangle — Equal diagonals
> Rhombus — diagonals meet at Right angles
> Square — both (equal and right)
> Kite — Right angles only; one diagonal bisected
> *Why it sticks:* the R–E and R–R pairing is easy to rhyme.

### P1.4.10 Construction

**Definition.** To **construct** a quadrilateral uniquely, five independent measurements are needed.

**Key facts**
1. Known data sets: four sides and one diagonal; three sides and two diagonals; two adjacent sides and three angles; three sides and two included angles.
2. Special figures need fewer: a square needs one side; a rectangle two; a rhombus a side and a diagonal; a parallelogram two adjacent sides and the included angle.
3. Tools: ruler, compass, protractor.

**Rules.** Draw the known diagonal first, then locate remaining vertices as arc intersections from its ends.

**Worked example.** Quadrilateral ABCD: AB = 4, BC = 5, CD = 4.5, DA = 3.5, AC = 6 cm. Draw AC = 6. From A mark arcs 4 (to B) and 3.5 (to D); from C mark arcs 5 (to B) and 4.5 (to D) on opposite sides. Join ABCD.

**Common errors.** Trying to construct from only four measurements (the figure is not rigid). Placing B and D on the same side of the diagonal.

---

## Part 1, Chapter 5 — Number Play

### P1.5.1 Number puzzles and reasoning

**Definition.** A **number puzzle** asks the solver to find missing digits or numbers using logic about the number system.

**Key facts**
1. Work from the unit digit, where multiplication and addition behave simply.
2. Use parity (odd/even) and last digits to rule out options.
3. In a cryptarithm each letter stands for one digit and different letters for different digits.

**Worked example.** Solve the puzzle A5 + 3B = 98 (two-digit numbers): units 5 + B ends in 8, so B = 3; then A + 3 + 0 carry gives tens 9, so A = 6, i.e. 65 + 33 = 98. Magic square of order 3 with entries 1–9: each line sums to 15 and the centre is 5.

**Common errors.** Ignoring carries. Letting a leading digit be 0.

### P1.5.2 Divisibility patterns

**Definition.** A number **a** is **divisible** by b if a ÷ b leaves no remainder.

**Rules**
| By | Test |
|---|---|
| 2 | last digit even |
| 3 | sum of digits divisible by 3 |
| 4 | last two digits divisible by 4 |
| 5 | last digit 0 or 5 |
| 6 | divisible by both 2 and 3 |
| 8 | last three digits divisible by 8 |
| 9 | sum of digits divisible by 9 |
| 10 | last digit 0 |
| 11 | (sum of digits in odd places) − (sum in even places) is 0 or a multiple of 11 |

**Worked example.** 7,29,816: digit sum 7 + 2 + 9 + 8 + 1 + 6 = 33, divisible by 3 not by 9; last digit even, so divisible by 6. Test 11: odd places (from right) 6 + 8 + 2 = 16, even places 1 + 9 + 7 = 17; difference 1, so not divisible by 11.

**Common errors.** Using 3 × 2 = 6 logic for non-coprime pairs (a number divisible by 4 and 6 need not be divisible by 24). Digit-sum rule for 6.

> **🧠 Mnemonic — divisibility by 3 and 9 versus 11**
> **"Add for the 9-family, Alternate for 11"**
> Add — sum the digits for 3 and 9
> Alternate — alternating-sum for 11
> *Why it sticks:* one verb for 3 and 9, a different verb for 11.

### P1.5.3 Digit manipulation

**Definition.** **Digit manipulation** means rearranging, reversing or operating on the digits of a number.

**Key facts**
1. A two-digit number ab = 10a + b; three-digit abc = 100a + 10b + c.
2. ab + ba = 11(a + b); ab − ba = 9(a − b).
3. **Kaprekar's routine**: take a 4-digit number (not all digits equal), arrange digits largest to smallest and smallest to largest, subtract; repeat. The result reaches **6174** within seven steps. For 3-digit numbers it reaches 495.
4. A **palindrome** reads the same both ways (1331).

**Worked example.** 3524: 5432 − 2345 = 3087; 8730 − 0378 = 8352; 8532 − 2358 = 6174.

**Common errors.** Forgetting to keep leading zeros (0378). Using numbers whose four digits are identical.

### P1.5.4 Generalisation and proof at an introductory level

**Definition.** **Generalisation** states a pattern for all numbers using a variable; a **proof** shows it must hold for every case, not merely for examples.

**Key facts**
1. Odd = 2k + 1; even = 2k; consecutive numbers n, n + 1; multiple of 3 = 3k.
2. Examples never prove a rule; one counter-example disproves it.
3. Sum of two odd numbers is even: (2a + 1) + (2b + 1) = 2(a + b + 1).

**Worked example.** Prove: the sum of three consecutive numbers is divisible by 3. n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1). Proved.

**Common errors.** Testing only a few numbers and calling it proved. Using the same letter for two independent numbers.

---

## Part 1, Chapter 6 — We Distribute, Yet Things Multiply

### P1.6.1 The distributive property

**Definition.** The **distributive property** states a(b + c) = ab + ac (and a(b − c) = ab − ac).

**Key facts**
1. Multiplication distributes over addition and subtraction, not the other way round.
2. Mental maths: 7 × 98 = 7 × (100 − 2) = 700 − 14 = 686.
3. It underlies the algorithm for multi-digit multiplication.

**Worked example.** 23 × 12 = 23 × 10 + 23 × 2 = 230 + 46 = 276.

**Common errors.** Writing a + (b × c) = (a + b)(a + c) for numbers. Multiplying only the first term: 3(x + 4) = 3x + 4.

### P1.6.2 Expansion of algebraic expressions

**Definition.** **Expansion** removes brackets by multiplying every term of one expression with every term of the other.

**Rules.** (a + b)(c + d) = ac + ad + bc + bd. Combine like terms afterwards. Signs: (+)(+) = +, (−)(−) = +, mixed = −.

**Worked example.** (x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15.

**Common errors.** Missing the cross terms; wrong sign of the product 3 × (−5).

### P1.6.3 Identities

**Definition.** An **identity** is an equation true for every value of its variables (unlike an equation, true only for particular values).

**Rules**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. (a + b)(a − b) = a² − b²
4. (x + a)(x + b) = x² + (a + b)x + ab

**Worked example.** 103² = (100 + 3)² = 10000 + 600 + 9 = 10609. And 98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = 9996.

**Common errors.** (a + b)² = a² + b² (the middle term 2ab is lost). Writing (a − b)² = a² − b².

> **🧠 Mnemonic — squaring a binomial**
> **"First squared, twice the Product, Last squared"**
> F — first term squared
> P — twice the product of both terms
> L — last term squared
> *Why it sticks:* three beats; the sign of the middle term follows the sign inside the bracket.

### P1.6.4 Factorisation

**Definition.** **Factorisation** writes an expression as a product of simpler factors; it is the reverse of expansion.

**Rules.** (i) Take out the common factor. (ii) Group terms: ax + ay + bx + by = (a + b)(x + y). (iii) Use identities: a² − b² = (a + b)(a − b); a² ± 2ab + b² = (a ± b)².

**Worked example.** 6x² − 9x = 3x(2x − 3). And x² − 16 = (x + 4)(x − 4). And x² + 7x + 12 = (x + 3)(x + 4) since 3 + 4 = 7, 3 × 4 = 12.

**Common errors.** Not taking the highest common factor. Stopping before the factors are fully reduced.

### P1.6.5 Area models for multiplication

**Definition.** An **area model** shows a product as the area of a rectangle split into parts.

**Key facts**
1. (a + b)(c + d) is a rectangle of sides (a + b) and (c + d) cut into four rectangles of areas ac, ad, bc, bd.
2. (a + b)² is a square of side a + b: two squares a² and b² and two rectangles ab.
3. Numbers can be modelled too: 14 × 13 as (10 + 4)(10 + 3).

**Worked example.** 14 × 13: 10 × 10 = 100; 10 × 3 = 30; 4 × 10 = 40; 4 × 3 = 12; total 182.

**Common errors.** Omitting one of the four partial areas.

---

## Part 1, Chapter 7 — Proportional Reasoning – 1

### P1.7.1 Ratio and proportion

**Definition.** A **ratio** a : b compares two quantities of the same kind. **Proportion** is the equality of two ratios: a : b = c : d, written a/b = c/d.

**Key facts**
1. Reduce a ratio to lowest terms; the quantities must be in the same unit.
2. In a proportion, product of extremes = product of means: ad = bc.
3. Sharing a quantity in the ratio a : b gives a/(a + b) and b/(a + b) of the total.

**Worked example.** Divide ₹ 560 in the ratio 3 : 4: total parts 7, one part ₹ 80, shares ₹ 240 and ₹ 320.

**Common errors.** Comparing 50 cm with 2 m without converting. Dividing the whole by only one of the parts.

### P1.7.2 Unitary method

**Definition.** The **unitary method** first finds the value of one unit and then the value of the required number of units.

**Worked example.** 12 pens cost ₹ 84. One pen costs 84 ÷ 12 = ₹ 7; 20 pens cost 20 × 7 = ₹ 140.

**Common errors.** Multiplying before finding the unit value. Dividing the wrong way round when quantity and cost move together.

### P1.7.3 Direct proportion

**Definition.** Two quantities x and y are in **direct proportion** if both increase (or decrease) together so that **x/y is constant**.

**Key facts**
1. y = kx, with k the constant of proportionality; the graph is a straight line through the origin.
2. Examples: cost and quantity; distance and time at a fixed speed.

**Worked example.** A car covers 150 km in 3 hours. In 5 hours: 150/3 = 50 km per hour, so 250 km.

**Common errors.** Treating age and height as proportional (no constant ratio).

### P1.7.4 Percentage

**Definition.** A **percentage** expresses a number as a part of 100; x% = x/100.

**Key facts**
1. Percentage change = (change ÷ original) × 100.
2. Convert: fraction → decimal → percentage.
3. To find x% of N: (x/100) × N.
4. Successive changes multiply: +10% then −10% leaves 0.99 of the original (a 1% loss).

**Worked example.** A price rises from ₹ 80 to ₹ 92: change 12, percentage 12/80 × 100 = 15%.

**Common errors.** Dividing by the new instead of the original value. Adding a rise and a fall of the same percent to get zero.

### P1.7.5 Profit, loss and discount

**Definition.** **Profit** = selling price (SP) − cost price (CP) when SP > CP; **loss** = CP − SP when CP > SP. **Discount** = marked price (MP) − SP.

**Rules**
1. Profit % = (Profit ÷ CP) × 100; Loss % = (Loss ÷ CP) × 100.
2. Discount % = (Discount ÷ MP) × 100.
3. SP = CP × (100 + P%)/100 for profit; SP = MP × (100 − D%)/100 after discount.

**Worked example.** A shirt marked ₹ 800 is sold at 15% discount: SP = 800 × 85/100 = ₹ 680. If CP was ₹ 500, profit = ₹ 180, profit % = 180/500 × 100 = 36%.

**Common errors.** Computing profit % on SP. Applying the discount to the cost price.

> **🧠 Mnemonic — which base to divide by**
> **"Profit and loss ride on CP; discount rides on MP"**
> CP — denominator for profit % and loss %
> MP — denominator for discount %
> *Why it sticks:* P and L both ride the cost price; D takes the marked price.

---

## Part 2, Chapter 1 — Fractions in Disguise

### P2.1.1 Rational numbers

**Definition.** A **rational number** is a number that can be written as p/q where p and q are integers and **q ≠ 0**. The set is denoted **Q**.

**Key facts**
1. Integers, fractions and terminating or recurring decimals are all rational (5 = 5/1).
2. A rational number is in **lowest terms** if p and q have no common factor except 1 and q > 0.
3. Equivalent rationals: p/q = (p × k)/(q × k).
4. Positive, negative and zero; 0 is rational but 1/0 is undefined.
5. Compare by cross-multiplication or common denominator.

**Worked example.** Lowest terms of −18/24: HCF 6, so −3/4. Compare 3/4 and 5/7: 3 × 7 = 21 and 5 × 4 = 20, so 3/4 > 5/7.

**Common errors.** Allowing denominator 0. Treating −3/4 and 3/−4 as different (they are equal).

### P2.1.2 Terminating and recurring decimals

**Definition.** A **terminating decimal** ends after a finite number of digits (0.25). A **recurring (repeating) decimal** has digits that repeat forever (0.333… = 0.3̄, 1/7 = 0.142857 repeating).

**Key facts**
1. Every rational number is either terminating or recurring.
2. In lowest terms, p/q terminates **if and only if** q has no prime factors other than 2 and 5.
3. 1/3 = 0.3̄, 1/6 = 0.16̄, 1/7 = 0.142857 repeating block of six digits, 1/9 = 0.1̄.
4. A bar is placed over the repeating block.

**Worked example.** 7/40: 40 = 2³ × 5, so terminates: 0.175. 5/12: 12 = 2² × 3 includes 3, so recurring: 0.41666… = 0.416̄.

**Common errors.** Claiming 22/7 is exactly π (it is a rational approximation). Forgetting to reduce first (6/15 = 2/5 terminates).

> **🧠 Mnemonic — which fractions terminate**
> **"Only 2 and 5 may live in the denominator"**
> 2, 5 — a denominator in lowest terms with only these primes gives a terminating decimal
> Any other prime — recurring decimal
> *Why it sticks:* 2 and 5 are the factors of 10, the base of the decimal system.

### P2.1.3 Conversion

**Definition.** **Conversion** moves between fraction and decimal forms.

**Rules**
1. Fraction → decimal: divide the numerator by the denominator.
2. Terminating decimal → fraction: write over a power of 10 and reduce (0.125 = 125/1000 = 1/8).
3. Pure recurring decimal: let x = the decimal; multiply by 10ⁿ (n = block length), subtract.
4. Mixed recurring: multiply so that the repeating part aligns, then subtract.

**Worked example.** Convert 0.\overline{36} (0.3636…). Let x = 0.3636…; 100x = 36.3636…; 99x = 36; x = 36/99 = 4/11. Convert 0.1\overline{6}: x = 0.1666…; 10x = 1.666…; 100x = 16.666…; 90x = 15; x = 1/6.

**Common errors.** Multiplying by 10 when the block has two digits. Not reducing the final fraction.

### P2.1.4 Operations and properties

**Definition.** Rational numbers can be added, subtracted, multiplied and divided (except by zero), and these operations obey standard properties.

**Rules**
1. a/b + c/d = (ad + bc)/bd; a/b × c/d = ac/bd; a/b ÷ c/d = a/b × d/c.
2. **Closure**: Q is closed under +, −, ×, and ÷ (excluding division by 0).
3. **Commutative**: addition and multiplication; not subtraction or division.
4. **Associative**: addition and multiplication.
5. **Distributive**: a(b + c) = ab + ac.
6. **Identity**: 0 for addition, 1 for multiplication.
7. **Inverse**: additive inverse of p/q is −p/q; multiplicative inverse (reciprocal) is q/p (p ≠ 0). 0 has no reciprocal.

**Worked example.** 2/3 + (−5/6) = 4/6 − 5/6 = −1/6. Reciprocal of −3/7 is −7/3.

**Common errors.** Adding denominators. Saying division is commutative. Thinking 0 has a reciprocal.

> **🧠 Mnemonic — properties of rational numbers**
> **"CCAD-II"** — "Clever Cats Always Dine In, Inside"
> C — Closure
> C — Commutative
> A — Associative
> D — Distributive
> I — Identity
> I — Inverse
> *Why it sticks:* a sentence of six words in the order of the list.

### P2.1.5 The rational number line

**Definition.** The **number line** places every rational number at a point; positives right of 0, negatives left.

**Key facts**
1. Divide each unit interval into q equal parts to mark p/q.
2. Between any two rationals there are **infinitely many** rationals (density); one is their mean (a + b)/2.
3. Not every point on the line is rational (√2, π are not).

**Worked example.** Three rationals between 1/4 and 1/2: write them as 4/16 and 8/16; then 5/16, 6/16 (= 3/8) and 7/16 lie between them.

**Common errors.** Saying there are no rationals between consecutive-looking fractions. Placing −1/2 right of 0.

---

## Part 2, Chapter 2 — The Baudhayana–Pythagoras Theorem

> ⚠️ Unverified — dates and textual details of the Śulbasūtras (c. 800–500 BCE is the usual estimate for Baudhayana) are scholarly estimates and may differ in the printed chapter.

### P2.2.1 Statement and geometric proofs

**Definition.** In a **right-angled triangle** the square on the hypotenuse equals the sum of the squares on the other two sides: **a² + b² = c²**, c being the hypotenuse (opposite the right angle).

**Key facts**
1. Baudhayana's verbal form: the rope stretched along the diagonal of a rectangle makes an area equal to the sum of those made by the two sides.
2. **Proof by rearrangement**: place four copies of the right triangle in a square of side (a + b). The remaining region is a square of side c (area c²) in one arrangement and two squares a² and b² in another; the totals are equal.
3. **Converse**: if a² + b² = c² for the three sides, the triangle is right-angled at the angle opposite c.
4. If a² + b² > c² (c longest) the triangle is acute; if less, obtuse.

**Worked example.** Legs 6 and 8: c² = 36 + 64 = 100, c = 10. Check if 9, 12, 16 form a right triangle: 81 + 144 = 225 ≠ 256, so not.

**Common errors.** Using the theorem for a non-right triangle. Adding the sides instead of their squares. Treating a leg as the hypotenuse.

### P2.2.2 Pythagorean triples

**Definition.** A **Pythagorean triple** is a set of three positive integers (a, b, c) with a² + b² = c².

**Key facts**
1. Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29).
2. Multiples of a triple are triples: (6, 8, 10), (9, 12, 15).
3. For natural numbers m > n: (m² − n², 2mn, m² + n²) is a triple.
4. For any natural number m > 1: (2m, m² − 1, m² + 1) is a triple.

**Worked example.** m = 4: (8, 15, 17); check 64 + 225 = 289. m = 5 in rule 4: (10, 24, 26).

**Common errors.** Taking m = n. Forgetting that the largest member is the hypotenuse.

> **🧠 Mnemonic — the first triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> 3, 4, 5 — smallest triple
> 5, 12, 13 — next
> 8, 15, 17 — then
> 7, 24, 25 — then
> *Why it sticks:* the last numbers 5, 13, 17, 25 and the rhythm "three-four-five, five-twelve-thirteen" run like a chant.

### P2.2.3 The Śulbasūtra tradition

**Definition.** The **Śulbasūtras** are ancient Indian texts (attributed to Baudhayana, Apastamba, Katyayana and others) giving rules for constructing fire altars (vedis) using ropes (*śulba* means cord).

**Key facts**
1. They state the theorem in verbal form and use it for construction of squares, rectangles and altar shapes.
2. They give geometric constructions such as making a square of double area from a given square (side × √2).
3. They give a rational approximation of √2: 1 + 1/3 + 1/(3 × 4) − 1/(3 × 4 × 34) = **577/408 ≈ 1.414216**.
4. The name "Baudhayana–Pythagoras" acknowledges that the result was known in India before Pythagoras was born (Pythagoras: c. 570–495 BCE); knowledge of the result in Babylon is also recorded.

**Worked example.** Doubling a square of side 1 gives a square on its diagonal: area = 1² + 1² = 2, side √2 ≈ 577/408 = 1.41422.

**Common errors.** Assuming the theorem began with Pythagoras; assuming √2 equals the fraction exactly (it is irrational).

### P2.2.4 Applications to distance and construction

**Definition.** The theorem is used to find unknown lengths whenever a right angle appears.

**Key facts**
1. Diagonal of a rectangle: d = √(l² + b²); of a square: a√2.
2. Ladder problems: ladder length² = height² + base².
3. Distance between points (x₁, y₁) and (x₂, y₂) is √[(x₂ − x₁)² + (y₂ − y₁)²].
4. Height of an isosceles triangle on its base: h = √(a² − (b/2)²).
5. Field marking: the 3-4-5 rope check gives a right angle on the ground.

**Worked example.** A 13 m ladder leans on a wall with its foot 5 m from the wall: height = √(169 − 25) = √144 = 12 m. Distance from (0, 0) to (6, 8) is 10.

**Common errors.** Using total length on the wrong side of the equation. Not taking the square root at the end.

---

## Part 2, Chapter 3 — Proportional Reasoning – 2

### P2.3.1 Inverse proportion

**Definition.** Two quantities are in **inverse proportion** if one increases as the other decreases so that their **product is constant**: x × y = k.

**Key facts**
1. Examples: speed and time for a fixed distance; workers and days for a fixed job.
2. If x₁y₁ = x₂y₂, the ratio x₁/x₂ = y₂/y₁.
3. The graph is a curve, not a straight line.

**Worked example.** 6 workers build a wall in 10 days. 15 workers: 6 × 10 = 15 × d, d = 4 days.

**Common errors.** Using direct proportion (more workers means more days). Not recognising a fixed total work.

### P2.3.2 Compound proportion

**Definition.** **Compound proportion** involves one quantity depending on two or more others, some directly and some inversely.

**Rules.** Find the effect of each factor in turn, multiplying by the ratio that increases the answer: direct factor (new/old), inverse factor (old/new).

**Worked example.** 8 men working 6 hours a day build 240 m of road in 5 days. How many metres can 10 men working 8 hours a day build in 6 days? Length ∝ men × hours × days: 240 × (10/8) × (8/6) × (6/5) = 240 × 2 = 480 m.

**Common errors.** Flipping the wrong ratios. Ignoring one of the factors.

### P2.3.3 Simple and compound interest

**Definition.** **Interest** is money paid for the use of money. **Principal (P)** is the amount borrowed, **rate (R)** the percentage per year, **time (T)** in years, **Amount (A)** = P + interest.

**Rules**
1. **Simple interest**: SI = P × R × T / 100; A = P + SI.
2. **Compound interest**: interest is added to the principal each period. A = P (1 + R/100)ⁿ; CI = A − P.
3. Half-yearly compounding: rate R/2, periods 2n. Quarterly: R/4, 4n.
4. For one year, CI = SI; for two or more years CI > SI. For 2 years: CI − SI = P(R/100)².

**Worked example.** ₹ 10,000 at 10% for 2 years. SI = 10000 × 10 × 2/100 = ₹ 2,000. A = 10000 × (1.1)² = 12,100; CI = ₹ 2,100; difference 100 = 10000 × (0.1)².

**Common errors.** Using R as a decimal inside the SI formula. Forgetting to subtract P to get CI. Not halving the rate for half-yearly compounding.

> **🧠 Mnemonic — simple interest formula**
> **"PRT over a hundred"**
> P — Principal
> R — Rate (% per year)
> T — Time (years)
> /100 — convert percent
> *Why it sticks:* "PRT" is a short word-like chunk; the 100 is just percent.

### P2.3.4 Rate problems

**Definition.** A **rate** compares quantities of different kinds, such as km per hour or ₹ per kg.

**Key facts**
1. Speed = distance ÷ time; distance = speed × time; time = distance ÷ speed.
2. Work: if A completes a job in a days, the rate is 1/a per day; combined rate adds.
3. Convert km/h to m/s: multiply by 5/18.
4. Constant rate means direct proportion between the two quantities.

**Worked example.** A works 12 days, B works 6 days alone. Together: 1/12 + 1/6 = 3/12 = 1/4 per day, so 4 days. 72 km/h = 72 × 5/18 = 20 m/s.

**Common errors.** Averaging speeds directly for two journeys with equal distances. Adding times instead of rates.

---

## Part 2, Chapter 4 — Exploring Some Geometric Themes

> ⚠️ Unverified — this chapter's exact scope (it bundles several geometry themes) was reconstructed from the syllabus line; coverage here is standard Class 8 geometry and mensuration.

### P2.4.1 Circles and arcs

**Definition.** A **circle** is the set of points at a fixed distance (radius) from a fixed point (centre). An **arc** is a part of the circumference.

**Key facts**
1. Terms: radius, diameter (2r), chord, secant, tangent, arc, sector, segment.
2. Circumference C = 2πr = πd; Area = πr². Use π ≈ 22/7 or 3.14.
3. Arc length = (θ/360°) × 2πr; Sector area = (θ/360°) × πr².
4. The perpendicular from the centre to a chord bisects the chord.
5. A tangent is perpendicular to the radius at the point of contact.

**Worked example.** Radius 14 cm, central angle 90°: arc = 90/360 × 2 × 22/7 × 14 = 22 cm; sector area = 1/4 × 22/7 × 196 = 154 cm².

**Common errors.** Using the diameter in the area formula. Confusing arc length with chord length.

### P2.4.2 Symmetry

**Definition.** A figure has **line symmetry** if a line (mirror) divides it into two mirror-image halves. It has **rotational symmetry** if it fits onto itself after a turn of less than 360° about a point; the number of fits in a full turn is its **order**.

**Key facts**
1. Square: 4 lines, order 4. Rectangle: 2 lines, order 2. Equilateral triangle: 3 lines, order 3. Circle: infinite lines, infinite order.
2. Parallelogram: no lines, order 2. Isosceles triangle: 1 line. Kite: 1 line.
3. Angle of rotation = 360° ÷ order.

**Worked example.** Regular hexagon: 6 lines of symmetry, rotational order 6, smallest rotation 60°.

**Common errors.** Giving a parallelogram diagonal lines of symmetry (it has none). Mixing line and rotational symmetry counts.

### P2.4.3 Transformations

**Definition.** A **transformation** moves or changes a figure by a rule. In Class 8 the **rigid** ones are **translation** (slide), **reflection** (flip) and **rotation** (turn); the image is congruent to the object.

**Key facts**
1. Translation: every point moves the same distance in the same direction.
2. Reflection: image is at the same perpendicular distance from the mirror line, on the other side.
3. Rotation: defined by centre, angle and direction.
4. Enlargement (dilation) changes size but not shape, producing similar figures.

**Worked example.** Reflect (3, 2) in the y-axis: (−3, 2). Translate (3, 2) by 4 right and 1 down: (7, 1). Rotating (3, 2) by 90° anticlockwise about the origin gives (−2, 3).

**Common errors.** Reflecting in the wrong axis (changing y instead of x). Thinking enlargement preserves distances.

### P2.4.4 Solids and nets

**Definition.** A **solid** is a 3-D shape. A **net** is a 2-D pattern that folds into a solid.

**Key facts**
1. Cube: 6 faces, 12 edges, 8 vertices. Cuboid same counts. Triangular prism: 5 faces, 9 edges, 6 vertices. Square pyramid: 5 faces, 8 edges, 5 vertices.
2. **Euler's formula**: F + V − E = 2 for convex polyhedra.
3. Nets: cube (11 different nets), cuboid, cylinder (two circles and a rectangle), cone (circle and sector).

**Worked example.** Check pyramid: F 5 + V 5 − E 8 = 2. A cylinder net's rectangle has length 2πr and width h.

**Common errors.** Drawing a net whose faces overlap when folded. Mis-counting hidden edges.

> **🧠 Mnemonic — Euler's formula**
> **"Faces plus Vertices minus Edges is Two" — "FVE = 2" → "Five Very Easy"**
> F — Faces
> V — Vertices
> E — Edges
> 2 — always two for convex solids
> *Why it sticks:* F + V = E + 2 is the same rule; keep "Edges are the odd one out".

### P2.4.5 Surface area and volume

**Definition.** **Surface area** is the total area of the faces of a solid; **volume** is the space it occupies.

**Rules**
| Solid | Total surface area | Volume |
|---|---|---|
| Cube (a) | 6a² | a³ |
| Cuboid (l, b, h) | 2(lb + bh + hl) | lbh |
| Cylinder (r, h) | 2πr(r + h) | πr²h |

1. Lateral (curved) surface area: cube 4a²; cuboid 2h(l + b); cylinder 2πrh.
2. 1 m³ = 1000 litres; 1 cm³ = 1 mL.

**Worked example.** Cuboid 5 × 4 × 3 cm: TSA = 2(20 + 12 + 15) = 94 cm²; V = 60 cm³. Cylinder r = 7 cm, h = 10 cm: CSA = 2 × 22/7 × 7 × 10 = 440 cm²; V = 22/7 × 49 × 10 = 1540 cm³.

**Common errors.** Using lateral area when total is asked. Mixing units (cm with m). Using diameter as radius.

### P2.4.6 Visualising 3-D shapes

**Definition.** **Visualising** a 3-D shape means imagining it from different viewpoints and cross-sections.

**Key facts**
1. Standard views: top, front and side elevations.
2. A slice of a cube parallel to a face is a square; of a cylinder parallel to its base is a circle.
3. Isometric dot paper helps draw solids built of unit cubes.
4. Counting cubes: use layers.

**Worked example.** A stack of 3 layers each with 4 cubes has 12 cubes; the top view shows only a 2 × 2 square.

**Common errors.** Forgetting hidden cubes. Mixing front and side views.

---

## Part 2, Chapter 5 — Tales by Dots and Lines

### P2.5.1 Organising, representing and interpreting data

**Definition.** **Data** are collected facts. **Organising** is arranging them in tables (frequency tables with tally marks); **representing** is drawing them; **interpreting** is drawing conclusions.

**Key facts**
1. **Frequency** = number of times a value occurs; **class intervals** group continuous data.
2. Mean = sum ÷ number of values; median = middle value of ordered data; mode = most frequent value; range = max − min.
3. Grouped data: class width = upper limit − lower limit.

**Worked example.** Data 4, 6, 6, 7, 9: mean = 32/5 = 6.4; median 6; mode 6; range 5.

**Common errors.** Not ordering data before finding the median. Mixing frequency and value.

### P2.5.2 Bar and pie charts

**Definition.** A **bar chart** uses bars of equal width whose lengths represent values; a **pie chart** is a circle divided into sectors in proportion to the data.

**Rules**
1. Pie sector angle = (value ÷ total) × 360°.
2. Percentage of a sector = (angle ÷ 360) × 100.
3. Histogram: touching bars for continuous class intervals.

**Worked example.** Of 200 students, 50 prefer cricket: angle = 50/200 × 360 = 90°.

**Common errors.** Bars of unequal width or gaps in a histogram. Angles that do not sum to 360°.

### P2.5.3 Introduction to graphs and networks

**Definition.** In mathematics a **graph (network)** is a set of **vertices (nodes)** joined by **edges (lines)**. This is different from a coordinate graph.

**Key facts**
1. The **degree** of a vertex is the number of edges meeting at it. The sum of degrees = 2 × number of edges.
2. A **path** moves along edges; a **circuit** returns to the start.
3. **Euler path**: uses every edge exactly once; it exists if the number of odd-degree vertices is 0 or 2 (and the graph is connected). With 0 odd vertices there is an Euler circuit.
4. Real networks: roads, metro lines, friendships.

**Worked example.** The seven bridges of Königsberg: all four land masses have odd degree (3, 3, 3, 5), so no Euler path exists. A triangle graph (3 vertices, 3 edges) has all degrees 2, so it has an Euler circuit.

**Common errors.** Confusing a network graph with a line graph. Counting an edge twice for the degree sum.

> **🧠 Mnemonic — Euler path test**
> **"Zero or Two odd, you can go through"**
> Zero odd vertices — Euler circuit
> Two odd vertices — Euler path (start and end at the odd ones)
> More than two — impossible
> *Why it sticks:* a short rhyme about how many odd-degree vertices are allowed.

### P2.5.4 Reading and misreading data

**Definition.** **Misreading** arises when graphs are drawn or read in ways that distort the data.

**Key facts**
1. **Truncated axis** (not starting at 0) exaggerates differences.
2. Uneven scales and bar widths mislead.
3. Pictograph symbols of unequal size exaggerate.
4. Averages hide spread; a few extreme values shift the mean.
5. Check the title, units, source and sample size.
6. Correlation does not prove causation.

**Worked example.** Two bars of 52 and 54 on an axis starting at 50 look like 2 : 4, but the true ratio is about 1 : 1.04.

**Common errors.** Accepting a graph without reading its scale.

---

## Part 2, Chapter 6 — Algebra Play

### P2.6.1 Linear equations in one variable

**Definition.** A **linear equation in one variable** has the form ax + b = c with a ≠ 0, the variable having power 1. Its **solution (root)** is the value making both sides equal.

**Rules.** Do the same operation on both sides: add or subtract, multiply or divide by a non-zero number. **Transposition**: moving a term to the other side changes its sign. Variables on both sides: collect on one side.

**Worked example.** 3x + 7 = 2x + 15 → 3x − 2x = 15 − 7 → x = 8. Check: 31 = 31. Also (x + 2)/3 = 5 → x + 2 = 15 → x = 13. For x/2 + x/3 = 10: LCM 6: 3x + 2x = 60, x = 12.

**Common errors.** Not applying the operation to every term. Moving a term without changing its sign. Dividing by zero.

### P2.6.2 Forming and solving equations from context

**Definition.** **Forming an equation** means translating a word problem into algebra: define the variable, write the relationship, solve, check against the story.

**Key facts**
1. Consecutive numbers: n, n + 1; consecutive even: n, n + 2.
2. Age problems: present age x; after t years, x + t.
3. Perimeter, money and mixture problems each give a linear relation.

**Worked example.** The sum of three consecutive numbers is 87. n + (n + 1) + (n + 2) = 87 → 3n + 3 = 87 → n = 28, numbers 28, 29, 30. A father is 4 times his son; in 5 years the sum of their ages is 55: (4x + 5) + (x + 5) = 55 → 5x = 45, x = 9: son 9, father 36.

**Common errors.** Defining the variable vaguely. Skipping the check; answering with a number instead of what was asked.

### P2.6.3 Algebraic reasoning and generalisation

**Definition.** **Algebraic reasoning** uses variables to explain why a numerical pattern or trick works for every case.

**Key facts**
1. Pattern rule: the nth term of 5, 8, 11, … is 3n + 2.
2. Number tricks: "think of a number, double it, add 6, halve it, subtract the original" always gives 3: (2x + 6)/2 − x = 3.
3. Compare expressions: 2(n + 3) and 2n + 6 are equal for all n (identity).

**Worked example.** Matchstick squares in a row: 1 square uses 4 sticks, each extra square 3 more; sticks = 3n + 1.

**Common errors.** Generalising from two examples. Using the same variable for different quantities.

> **🧠 Mnemonic — solving a linear equation**
> **"Bring, Combine, Divide, Check" — "BCDC"**
> B — Bring variable terms to one side, numbers to the other
> C — Combine like terms
> D — Divide by the coefficient
> C — Check by substitution
> *Why it sticks:* four verbs in the order you perform them.

---

## Part 2, Chapter 7 — Area

### P2.7.1 Area of triangles, parallelograms, trapezia and composite figures

**Definition.** **Area** is the measure of the surface enclosed by a closed plane figure, in square units.

**Rules**
| Figure | Area |
|---|---|
| Rectangle | l × b |
| Triangle | ½ × base × height |
| Parallelogram | base × height |
| Trapezium | ½ × (a + b) × h |
| Rhombus | ½ × d₁ × d₂ |
| Kite | ½ × d₁ × d₂ |

1. **Height** is the perpendicular distance from the base to the opposite vertex or side.
2. A **composite figure** is split into simple shapes; areas are added (or subtracted for cut-outs).

**Worked example.** An L-shaped room: rectangle 8 × 5 plus rectangle 3 × 2: 40 + 6 = 46 m². Triangle with base 12 and height 7: ½ × 12 × 7 = 42 square units.

**Common errors.** Using the slant side as height. Omitting the ½ for the triangle and trapezium.

> **🧠 Mnemonic — which formulas carry a half**
> **"T, T, R, K — the half group"**
> T — Triangle ½bh
> T — Trapezium ½(a + b)h
> R — Rhombus ½d₁d₂
> K — Kite ½d₁d₂
> *Why it sticks:* four shapes share the ½; the rectangle and parallelogram do not.

### P2.7.2 Area on a grid

**Definition.** **Area on a grid** finds area by counting unit squares, counting half squares as halves.

**Key facts**
1. Count full squares, then pair partial squares.
2. Coordinates on a grid: use vertex coordinates to find base and height.
3. Smaller squares give a better estimate for curved shapes.

**Worked example.** A triangle on a grid covers 6 full squares and 4 half-squares: area ≈ 6 + 2 = 8 square units.

**Common errors.** Counting partial squares as whole. Counting boundary squares twice.

> ⚠️ Unverified — whether the printed chapter introduces Pick's theorem or a shear (equal-area) argument on grids could not be checked.

### P2.7.3 Relating area to algebraic identities

**Definition.** Many identities have an **area proof**: both sides are the area of the same figure counted in two ways.

**Key facts**
1. (a + b)² = a² + 2ab + b²: square of side (a + b) cut into two squares and two rectangles.
2. a² − b²: remove a b-by-b square from an a-by-a square, cut the L-shape and rearrange it into a rectangle of sides (a + b) and (a − b).
3. (a − b)² = a² − 2ab + b²: a square of side a minus two strips and adding back the corner.

**Worked example.** a = 7, b = 3: 7² − 3² = 49 − 9 = 40; (7 + 3)(7 − 3) = 10 × 4 = 40.

**Common errors.** Drawing the L-shape and forgetting the overlap square b² when subtracting strips.

### P2.7.4 Area of trapezia and polygon dissections

**Definition.** A trapezium's area can be obtained by dissection: join two copies to form a parallelogram of base (a + b) and height h, so one copy is ½(a + b)h.

**Key facts**
1. Splitting a quadrilateral along a diagonal gives two triangles: area = ½ × diagonal × (sum of perpendicular heights).
2. Any polygon can be divided into triangles.

**Worked example.** Quadrilateral with diagonal 10 and perpendiculars 4 and 6 from the other vertices: ½ × 10 × (4 + 6) = 50.

**Common errors.** Taking the perpendiculars on the same side of the diagonal.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Square of a number ending in 5 (P1.1.2) | Next-up, then 25 | Multiply tens digit by next number up; attach 25 |
| 2 | Scaling of length, area, volume (P1.1.5) | Length k, Area k², Volume k³ | Lengths scale by k, areas by k², volumes by k³ |
| 3 | Laws of exponents (P1.2.2) | Multiply — Add; Divide — Subtract; Power of power — Multiply | Same base × adds exponents; ÷ subtracts; (aᵐ)ⁿ multiplies |
| 4 | Standard form checks (P1.2.5) | One-to-Ten, Integer power | 1 ≤ a < 10 and n an integer |
| 5 | Roman numeral values (P1.3.2) | I Value Xylophones Like Cows Do Milk | I 1, V 5, X 10, L 50, C 100, D 500, M 1000 |
| 6 | Diagonal properties (P1.4.9) | Rectangle is Equal, Rhombus is Right | Rectangle: equal diagonals; rhombus: perpendicular diagonals; square both; kite perpendicular |
| 7 | Divisibility rules (P1.5.2) | Add for the 9-family, Alternate for 11 | Digit sum for 3 and 9; alternating sum for 11 |
| 8 | Squaring a binomial (P1.6.3) | First squared, twice the Product, Last squared | (a ± b)² = a² ± 2ab + b² |
| 9 | Base for profit, loss, discount (P1.7.5) | Profit and loss ride on CP; discount rides on MP | % profit/loss ÷ CP; % discount ÷ MP |
| 10 | Which fractions terminate (P2.1.2) | Only 2 and 5 may live in the denominator | Lowest-terms denominator with primes 2 and 5 only terminates |
| 11 | Properties of rational numbers (P2.1.4) | Clever Cats Always Dine In, Inside (CCAD-II) | Closure, Commutative, Associative, Distributive, Identity, Inverse |
| 12 | First Pythagorean triples (P2.2.2) | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | The four smallest primitive triples |
| 13 | Simple interest (P2.3.3) | PRT over a hundred | SI = P × R × T / 100 |
| 14 | Euler's formula (P2.4.4) | FVE = 2 | F + V − E = 2 for convex solids |
| 15 | Euler path test (P2.5.3) | Zero or Two odd, you can go through | 0 odd vertices: circuit; 2 odd: path; more: none |
| 16 | Solving linear equations (P2.6.3) | Bring, Combine, Divide, Check | Collect, simplify, divide by coefficient, verify |
| 17 | Area formulas with a half (P2.7.1) | T, T, R, K — the half group | Triangle, Trapezium, Rhombus, Kite use ½ |

---

## Sources

- NCERT, *Ganita Prakash* Class 8, Parts 1 and 2 (2025) — chapter titles as listed in the parent syllabus; content here follows standard Class 8 mathematics rather than the printed text.
- NCERT, National Curriculum Framework for School Education 2023 (Middle Stage learning outcomes).
- Parent syllabus: `01-School/Class-08/State/DL-Delhi/DL_Class-08.md` §3.1 (flags carried over: sub-topic detail reconstructed, not read from the official contents page).
