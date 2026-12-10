---
notes_for: school|BR|Class-09
board: Bihar School Examination Board (BSEB), NCERT-aligned
level: Class 9 (Secondary)
subject: Mathematics
textbook: NCERT Mathematics Class 9 (as adopted by BSEB)
session: 2026-27
units_covered: 6
mnemonic_count: 15
last_written: 2026-10-06
---

# Bihar Board Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../BR_Class-09.md` (section 3.3) · Textbook: NCERT Mathematics Class 9 (BSEB-adopted)*

## How to use these notes
Each row of the syllabus table is a `##` section; each chapter or listed sub-topic is a `###`. Every sub-topic has definition, key facts, rules, a worked example and common errors; mnemonics are in boxes and collected at the end. Exam: 100 marks, 50 objective (OMR) + 50 subjective.

> ⚠️ Unverified — BSEB has not published Class 9 unit weightage; chapter numbering follows the rationalised NCERT book, which may differ slightly by reprint.

---

## Unit 1 — Number Systems

### 1.1 Irrational numbers

**Definition.** A **rational number** can be written p/q with p, q integers, q ≠ 0. An **irrational number** cannot; its decimal expansion is non-terminating and non-repeating.

**Key facts**
1. Rational decimals terminate or repeat (1/3 = 0.333…, 1/7 = 0.142857 repeating).
2. √2, √3, √5, π are irrational. π = 22/7 is only an approximation.
3. Sum/difference/product/quotient of a non-zero rational and an irrational is irrational.
4. Sum or product of two irrationals may be rational: √2 × √2 = 2.
5. Naturals ⊂ Wholes ⊂ Integers ⊂ Rationals ⊂ Reals.

**Rules.** To convert 0.ab̅ (repeating) to p/q: let x = value, multiply by 10^k (k = length of repeating block), subtract, solve.

**Worked example.** Express 0.6666… as p/q. x = 0.666…; 10x = 6.666…; 9x = 6; x = 2/3.

**Common errors**
- Calling √4 or √9 irrational (they are 2 and 3).
- Treating 22/7 as exactly π.

> **🧠 Mnemonic — number-system nesting**
> **NWIRR**
> N — Natural
> W — Whole
> I — Integers
> R — Rational
> R — Real
> *Why it sticks:* each set sits inside the next, like nested boxes, in alphabet-ish order "N-W-I-R-R".

### 1.2 Real numbers and their representation on the number line

**Definition.** The **real numbers** are all rational and irrational numbers together; every real number corresponds to exactly one point on the number line, and every point to one real number.

**Key facts**
1. Decimal expansion of a real number is found by successive magnification of the number line.
2. √2, √3 can be located by constructing right triangles: hypotenuse of a right triangle with legs 1 and 1 is √2; then legs √2 and 1 give √3.
3. To locate √x geometrically: draw a line AB = x + 1 units, mark C so AC = x, BC = 1, draw semicircle on AB, perpendicular at C meets the arc at D; CD = √x.

**Worked example.** Locate √3: from 0 mark √2 (as above); at that point draw a perpendicular of length 1; the hypotenuse = √(2+1) = √3; swing an arc onto the number line.

**Common errors**
- Treating the spiral construction as approximate; it is exact.
- Forgetting that between any two reals there are infinitely many rationals and irrationals.

### 1.3 Laws of exponents for real numbers

**Definition.** For a > 0 and rational exponents, aⁿ means a multiplied n times; a^(1/n) is the n-th root of a.

**Rules** (a, b > 0; m, n rational)
1. aᵐ × aⁿ = a^(m+n)
2. (aᵐ)ⁿ = a^(mn)
3. aᵐ / aⁿ = a^(m−n)
4. aᵐ × bᵐ = (ab)ᵐ
5. a⁰ = 1; a^(−n) = 1/aⁿ; a^(m/n) = (ⁿ√a)ᵐ

**Worked example.** Simplify (64)^(2/3). 64 = 4³, so (4³)^(2/3) = 4² = 16.

**Common errors**
- Multiplying exponents when bases are multiplied (2³ × 2⁴ = 2⁷, not 2¹²).
- (a + b)ⁿ ≠ aⁿ + bⁿ.

> **🧠 Mnemonic — the five exponent laws**
> **"Add, Multiply, Subtract, Share, Flip"**
> Add — same base, multiply → add powers
> Multiply — power of power → multiply powers
> Subtract — same base, divide → subtract powers
> Share — same power, different bases → combine bases
> Flip — negative power → reciprocal
> *Why it sticks:* one verb per law, in the textbook order.

### 1.4 Rationalisation

**Definition.** **Rationalising** the denominator means removing surds from it by multiplying numerator and denominator by a suitable factor.

**Rules**
1. 1/√a = √a/a.
2. 1/(a + √b) = (a − √b)/(a² − b); the multiplier is the **conjugate**.
3. 1/(√a + √b) = (√a − √b)/(a − b).

**Worked example.** Rationalise 1/(√5 + √2). Multiply by (√5 − √2)/(√5 − √2): numerator √5 − √2; denominator 5 − 2 = 3. Answer (√5 − √2)/3.

**Common errors**
- Multiplying only the denominator.
- Using the same sign in the conjugate (gives a² + 2a√b + b, still irrational).

---

## Unit 2 — Algebra

### 2.1 Polynomials: zeroes

**Definition.** A **polynomial** in x is an expression Σ aᵢxⁱ with whole-number powers. The highest power is its **degree**. A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. Degree 1: linear; 2: quadratic; 3: cubic. A constant non-zero polynomial has degree 0; the zero polynomial's degree is undefined.
2. A linear polynomial ax + b has exactly one zero, −b/a.
3. A polynomial of degree n has at most n zeroes.
4. Expressions like x + 1/x or √x are not polynomials.

**Worked example.** Zero of p(x) = 3x − 7: 3x − 7 = 0, x = 7/3.

**Common errors**
- Saying a zero of a polynomial is the same as the zero polynomial.
- Counting 1/x terms as polynomial terms.

> **🧠 Mnemonic — polynomial names by degree**
> **"CLQC"** — Constant (0), Linear (1), Quadratic (2), Cubic (3)
> *Why it sticks:* "Cool Little Quick Cats" climbing steps 0, 1, 2, 3.

### 2.2 Remainder theorem and Factor theorem

**Definition.** **Remainder Theorem:** if p(x) is divided by (x − a), the remainder is p(a). **Factor Theorem:** (x − a) is a factor of p(x) iff p(a) = 0.

**Rules**
1. For divisor (ax − b), remainder = p(b/a).
2. To factorise a cubic: find a by trial among the factors of the constant term; then divide by (x − a).

**Worked example.** Factorise x³ − 6x² + 11x − 6. p(1) = 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor. Dividing gives x² − 5x + 6 = (x − 2)(x − 3). So p(x) = (x − 1)(x − 2)(x − 3).

**Common errors**
- Evaluating p(−a) for divisor (x − a); sign slip (use p(+a)).
- Starting trial with numbers that do not divide the constant term.

> **🧠 Mnemonic — which value to substitute**
> **"Divisor = 0 → plug it in"**
> Set divisor (x − a) = 0 → x = a → compute p(a) → that is the remainder (zero ⇒ factor).
> *Why it sticks:* one repeatable recipe for both theorems.

### 2.3 Algebraic identities

**Rules**
1. (x + y)² = x² + 2xy + y²
2. (x − y)² = x² − 2xy + y²
3. x² − y² = (x + y)(x − y)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
6. (x + y)³ = x³ + y³ + 3xy(x + y)
7. (x − y)³ = x³ − y³ − 3xy(x − y)
8. x³ + y³ = (x + y)(x² − xy + y²)
9. x³ − y³ = (x − y)(x² + xy + y²)
10. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx); if x + y + z = 0 then x³ + y³ + z³ = 3xyz.

**Worked example.** Evaluate 103 × 97 = (100 + 3)(100 − 3) = 10000 − 9 = 9991.

**Common errors**
- Forgetting the middle term 2xy in (x + y)².
- In x³ + y³, writing the second factor as x² + xy + y² (sign must be −xy).

> **🧠 Mnemonic — sum and difference of cubes signs**
> **SOAP**
> S — Same sign as the original in the first bracket
> O — Opposite sign in the middle of the second bracket
> AP — Always Positive last term
> *Why it sticks:* x³ − y³ = (x − y)(x² + xy + y²): Same, Opposite, Always Positive.

### 2.4 Linear equations in two variables (graph of a linear equation)

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0 with a, b not both zero. Each solution is an ordered pair (x, y).

**Key facts**
1. It has infinitely many solutions; their graph is a **straight line**.
2. Every point on the line is a solution; every solution is a point on the line.
3. x = k is a line parallel to the y-axis; y = k is parallel to the x-axis.
4. y = mx passes through the origin.
5. Two points are enough to draw the line; a third point checks it.

**Worked example.** Draw x + y = 4. x = 0 → y = 4; x = 4 → y = 0; x = 2 → y = 2 (check). Plot (0,4), (4,0), (2,2) and join.

**Common errors**
- Joining plotted points with a curve, or plotting only one point.
- Thinking the equation x = 3 is a point on the number line only; in the plane it is a vertical line.

---

## Unit 3 — Coordinate Geometry

### 3.1 Cartesian plane

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines, the horizontal **x-axis** and vertical **y-axis**, meeting at the **origin** O(0, 0).

**Key facts**
1. The axes divide the plane into four **quadrants**, numbered anticlockwise from the top right.
2. Signs: I (+, +); II (−, +); III (−, −); IV (+, −).
3. Points on the x-axis have y = 0 (x, 0); on the y-axis x = 0 (0, y).
4. **Abscissa** = x-coordinate; **ordinate** = y-coordinate.
5. The point (a, b) differs from (b, a) unless a = b.

**Worked example.** (−3, 5): x negative, y positive, so quadrant II.

**Common errors**
- Reversing x and y.
- Placing axis points inside a quadrant (axis points belong to no quadrant).

> **🧠 Mnemonic — quadrant signs**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus"**
> I — (+,+); II — (−,+); III — (−,−); IV — (+,−)
> *Why it sticks:* going anticlockwise, x flips first, then y, then x again.

### 3.2 Plotting points

**Rules**
1. From the origin, move |x| units along the x-axis (right if +, left if −), then |y| units parallel to the y-axis (up if +, down if −).
2. Choose a suitable scale on each axis and state it.

**Worked example.** Plot (2, −3): 2 right, 3 down; lies in quadrant IV.

**Common errors**
- Moving vertically first.
- Using different unit lengths inconsistently on one axis.

---

## Unit 4 — Geometry

### 4.1 Euclid's Geometry: axioms and postulates

**Definition.** **Axioms** are universal assumptions (common notions); **postulates** are assumptions specific to geometry; a **theorem** is a statement proved from them.

**Key facts**
1. Euclid's axioms include: things equal to the same thing are equal to one another; if equals are added to equals, the wholes are equal; the whole is greater than the part; things which coincide are equal; things which are halves/double of the same thing are equal.
2. Postulate 1: a straight line may be drawn from any point to any other. Postulate 2: a terminated line can be produced indefinitely. Postulate 3: a circle can be drawn with any centre and radius. Postulate 4: all right angles are equal. Postulate 5: if a line falling on two lines makes interior angles on one side summing to less than two right angles, the lines meet on that side.
3. Postulate 5 is equivalent to **Playfair's axiom**: through a point not on a line, exactly one line can be drawn parallel to it.
4. Two distinct lines cannot have more than one point in common.

**Worked example.** If AB = PQ and PQ = XY, then AB = XY (first axiom).

**Common errors**
- Mixing axiom and postulate definitions.
- Stating Postulate 5 as "all parallels never meet".

> **🧠 Mnemonic — Euclid's five postulates in order**
> **"Join, Extend, Circle, Right, Parallel"**
> 1 Join any two points; 2 Extend a line; 3 draw a Circle; 4 Right angles are equal; 5 Parallel (interior-angle) postulate
> *Why it sticks:* five action words in order.

### 4.2 Lines and Angles

**Definition.** Two angles are **complementary** if they sum to 90°, **supplementary** if they sum to 180°. A **linear pair** is two adjacent angles whose non-common arms form a line.

**Rules**
1. Linear pair axiom: angles of a linear pair sum to 180°.
2. Vertically opposite angles are equal.
3. A transversal across parallel lines gives: corresponding angles equal; alternate interior angles equal; co-interior angles supplementary. The converses also hold.
4. Lines parallel to the same line are parallel to each other.
5. Angle sum of a triangle = 180°; exterior angle = sum of the two interior opposite angles.

**Worked example.** In a triangle, angles are x, 2x, 3x. 6x = 180°, x = 30°; angles 30°, 60°, 90°.

**Common errors**
- Calling co-interior angles equal (they sum to 180°).
- Using alternate angle equality without parallel lines.

> **🧠 Mnemonic — transversal angles**
> **"F, Z, C"**
> F-shape — corresponding angles equal
> Z-shape — alternate angles equal
> C-shape — co-interior angles add to 180°
> *Why it sticks:* the letters are the shapes drawn on the figure.

### 4.3 Triangles: congruence criteria and inequalities

**Definition.** Two triangles are **congruent** if they match exactly in all corresponding sides and angles.

**Rules**
1. Criteria: SAS, ASA, AAS, SSS, RHS (right angle–hypotenuse–side).
2. CPCT: corresponding parts of congruent triangles are equal.
3. Angles opposite equal sides are equal (isosceles triangle theorem) and its converse.
4. Each angle of an equilateral triangle = 60°.
5. In a triangle, the longer side has the larger opposite angle and vice versa.
6. The sum of any two sides is greater than the third.
7. AAA and SSA are not congruence criteria.

**Worked example.** In triangle ABC with AB = AC, AD bisects angle A, meeting BC at D. AB = AC, angle BAD = angle CAD, AD common; so triangle ABD ≅ ACD (SAS); hence angle B = angle C (CPCT).

**Common errors**
- Using SSA or AAA as proof.
- Matching vertices in the wrong order when writing congruence.

> **🧠 Mnemonic — congruence criteria**
> **SAS · ASA · AAS · SSS · RHS**
> S — Side, A — Angle (two sides + included angle; two angles + included side; two angles + any side; three sides)
> RHS — Right angle, Hypotenuse, Side (right triangles only)
> *Why it sticks:* five fixed letter-triples; "no SSA, no AAA" is the one-line warning.

### 4.4 Quadrilaterals: parallelogram theorems

**Definition.** A **parallelogram** is a quadrilateral with both pairs of opposite sides parallel.

**Rules**
1. Angle sum of a quadrilateral = 360°.
2. A diagonal divides a parallelogram into two congruent triangles.
3. In a parallelogram: opposite sides equal; opposite angles equal; diagonals bisect each other; adjacent angles supplementary.
4. Converses: a quadrilateral is a parallelogram if opposite sides are equal, or opposite angles are equal, or diagonals bisect each other, or one pair of opposite sides is equal and parallel.
5. **Mid-point theorem:** the segment joining the mid-points of two sides of a triangle is parallel to the third side and half its length; its converse also holds.
6. Parallelograms on the same base and between the same parallels have equal area.

**Worked example.** In parallelogram ABCD, angle A = 70°. Adjacent angle B = 180° − 70° = 110°; C = 70°; D = 110°.

**Common errors**
- Saying diagonals of a parallelogram are equal (only in rectangles).
- Using one pair of equal opposite sides alone as a test (they must also be parallel).

> **🧠 Mnemonic — properties of a parallelogram**
> **"SAD"** — Sides (opposite equal), Angles (opposite equal), Diagonals (bisect each other)
> *Why it sticks:* a "sad" parallelogram leans over.

### 4.5 Circles: chord, arc and cyclic-quadrilateral theorems

**Definition.** A **chord** joins two points of a circle; an **arc** is a part of the circumference; a **cyclic quadrilateral** has all four vertices on a circle.

**Rules**
1. Equal chords subtend equal angles at the centre (and conversely).
2. The perpendicular from the centre to a chord bisects it; the line from the centre to the mid-point of a chord is perpendicular to it.
3. Equal chords are equidistant from the centre (and conversely).
4. The angle subtended by an arc at the centre is double that at any point on the remaining circle.
5. Angles in the same segment are equal; the angle in a semicircle is 90°.
6. Opposite angles of a cyclic quadrilateral are supplementary; the converse is true.
7. Exactly one circle passes through three non-collinear points.

**Worked example.** Arc subtends 80° at the centre; angle at the circumference = 40°.

**Common errors**
- Halving when the angle is at the centre being asked (centre = double).
- Applying the cyclic result to a quadrilateral not inscribed.

> **🧠 Mnemonic — circle angle facts**
> **"Centre Double, Same Segment Same, Semicircle Right, Cyclic 180"**
> *Why it sticks:* four short phrases for the four main angle theorems.

---

## Unit 5 — Mensuration

### 5.1 Heron's Formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides a, b, c without needing height.

**Rules**
1. s = (a + b + c)/2 (semi-perimeter).
2. Area = √[s(s − a)(s − b)(s − c)].
3. Equilateral triangle: area = (√3/4) a². Quadrilateral area: split into two triangles by a diagonal.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 sq units.

**Common errors**
- Using perimeter instead of semi-perimeter.
- Forgetting the square root or the units (square units).

> **🧠 Mnemonic — Heron's formula**
> **"S, S-a, S-b, S-c, root"**
> Compute s, then multiply s with three differences, take square root.
> *Why it sticks:* a four-factor product under a root.

### 5.2 Surface Areas and Volumes: cone, sphere, hemisphere

**Key facts and formulas** (r = radius, h = height, l = slant height, l² = r² + h²; π = 22/7 unless stated)
1. Cone: CSA = πrl; TSA = πr(l + r); Volume = ⅓πr²h.
2. Sphere: SA = 4πr²; Volume = ⁴⁄₃πr³.
3. Hemisphere: CSA = 2πr²; TSA = 3πr²; Volume = ⅔πr³.
4. Cylinder (revision): CSA = 2πrh; TSA = 2πr(r + h); Volume = πr²h.
5. Cuboid and cube: TSA 2(lb + bh + hl) and 6a²; Volume lbh and a³.

**Worked example.** Cone r = 7 cm, h = 24 cm: l = √(49 + 576) = 25 cm; CSA = (22/7) × 7 × 25 = 550 cm².

**Common errors**
- Using h instead of l in CSA of a cone.
- Forgetting the ⅓ in cone volume; mixing hemisphere CSA (2πr²) and TSA (3πr²).

> **🧠 Mnemonic — solid formulas**
> **"Cone is a third; Sphere is four-thirds; Hemisphere is half the sphere"**
> Cone: ⅓πr²h; Sphere: ⁴⁄₃πr³; Hemisphere: ⅔πr³ (half of sphere); areas 4πr² and 2πr² (half).
> *Why it sticks:* a hemisphere is exactly half a sphere.

---

## Unit 6 — Statistics

### 6.1 Frequency distributions

**Definition.** **Data** are collected observations; a **frequency distribution** tabulates how often each value (or class) occurs.

**Key facts**
1. Raw data → tally marks → ungrouped frequency table.
2. Grouped data: class intervals; **class width** = upper limit − lower limit; **class mark** = (lower + upper)/2.
3. **Range** = highest value − lowest value.
4. Inclusive classes (10–19, 20–29) may need conversion to exclusive (9.5–19.5) for graphs.
5. Cumulative frequency adds up frequencies progressively.

**Worked example.** Class 20–30 has width 10 and class mark 25.

**Common errors**
- Counting a boundary value in both adjacent classes; unequal class widths in a histogram without adjustment.

### 6.2 Graphical representation: bar graph, histogram, frequency polygon

**Definition.** A **bar graph** uses separated bars of equal width for categories; a **histogram** uses touching rectangles for continuous classes; a **frequency polygon** joins mid-points of class tops.

**Key facts**
1. In a histogram, area of each rectangle ∝ frequency; with unequal widths use adjusted length = (frequency × minimum width)/class width.
2. Frequency polygon: plot (class mark, frequency); join by straight lines; add classes of zero frequency at both ends to close it.
3. Histogram bars touch; bar graph bars are spaced.

**Worked example.** Classes 0–10 (f=5) and 10–30 (f=8), minimum width 10: adjusted length for 10–30 = 8 × 10/20 = 4.

**Common errors**
- Leaving gaps in a histogram; plotting upper limits rather than class marks.

> **🧠 Mnemonic — which graph**
> **"Bar apart, Histogram together"**
> Bar graph: gaps between bars (categories); Histogram: bars touch (continuous classes).
> *Why it sticks:* continuous data has no breaks.

### 6.3 Measures of central tendency: mean, median, mode (ungrouped data)

**Definition.** **Mean** = sum of observations ÷ number of observations; **median** = middle value of the ordered data; **mode** = most frequent value.

**Rules**
1. Mean x̄ = Σx/n; for frequencies, x̄ = Σfx/Σf.
2. Median: arrange in order; if n odd, value at position (n + 1)/2; if n even, average of the n/2-th and (n/2 + 1)-th values.
3. Mode: highest frequency; a data set may have more than one mode or none.

**Worked example.** Data 3, 5, 5, 7, 10: mean = 30/5 = 6; median = 5; mode = 5. For 2, 4, 6, 8: median = (4 + 6)/2 = 5.

**Common errors**
- Finding median without ordering the data.
- Taking the highest value (not highest frequency) as mode.

> **🧠 Mnemonic — three averages**
> **"Mean = Mathematical, Median = Middle, Mode = Most"**
> Mean — arithmetic average; Median — middle after sorting; Mode — most often.
> *Why it sticks:* all three start with the same letters as their meaning.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number system nesting | NWIRR | Natural, Whole, Integers, Rational, Real |
| 2 | Exponent laws | Add, Multiply, Subtract, Share, Flip | Product, power of power, quotient, same power, negative power |
| 3 | Polynomial degrees | CLQC | Constant, Linear, Quadratic, Cubic |
| 4 | Remainder/Factor theorem | Divisor = 0 → plug it in | Substitute root of divisor into p(x) |
| 5 | Cube identities | SOAP | Same, Opposite, Always Positive |
| 6 | Quadrant signs | Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus | Quadrants I to IV |
| 7 | Euclid's postulates | Join, Extend, Circle, Right, Parallel | Postulates 1 to 5 |
| 8 | Transversal angles | F, Z, C | Corresponding, alternate, co-interior |
| 9 | Congruence criteria | SAS · ASA · AAS · SSS · RHS | SAS, ASA, AAS, SSS, RHS |
| 10 | Parallelogram properties | SAD | Sides, Angles, Diagonals |
| 11 | Circle angle theorems | Centre Double, Same Segment Same, Semicircle Right, Cyclic 180 | Four main circle theorems |
| 12 | Solid formulas | Cone a third; Sphere four-thirds; Hemisphere half | Volumes/areas of cone, sphere, hemisphere |
| 13 | Heron's formula | S, S-a, S-b, S-c, root | Area = √[s(s−a)(s−b)(s−c)] |
| 14 | Graph choice | Bar apart, Histogram together | Spaced vs touching bars |
| 15 | Averages | Mean = Mathematical, Median = Middle, Mode = Most | Definitions of three averages |

---

## Sources
- NCERT Mathematics Textbook for Class 9 (rationalised edition), as adopted by BSEB.
- Parent syllabus: `01-School/Class-09/State/BR-Bihar/BR_Class-09.md` (section 3.3).
