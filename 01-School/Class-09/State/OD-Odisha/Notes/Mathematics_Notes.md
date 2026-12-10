---
notes_for: school|OD|Class-09
board: BSE Odisha / CHSE Odisha
level: Class 9 (Secondary)
subject: Mathematics
textbook: Madhyamik Bijaganita; Madhyamik Jyamiti (BSE Odisha)
session: 2026-27
mnemonic_count: 21
last_written: 2026-10-06
---

# BSE Odisha Class 9 — Mathematics: Complete Study Notes
*Based on the syllabus in `../OD_Class-09.md` §3.4 · Textbook: Madhyamik Bijaganita; Madhyamik Jyamiti (BSE Odisha)*

## How to use these notes
Each `##` heading is a branch (Algebra / Geometry) and each `###` heading is a chapter or section-block exactly as the parent syllabus names it. Learn the Rules, redo the Worked example with the book closed, read Common errors twice. Mnemonics are marked 🧠 and collected in the Master List.

> ⚠️ Unverified — the exact content of Madhyamik Bijaganita / Jyamiti sections 5.1–5.8, 6.1–6.7 and 7.1–7.5 could not be checked against the Odia textbooks. The notes below treat Mensuration 5.1–5.4 as area/perimeter of plane figures, 5.5–5.8 as surface area and volume of solids; Constructions as the standard ruler-compass set; Trigonometry 7.1–7.4 as ratios and standard angles, 7.5 as identities/applications. The mathematics itself is standard.

---

## Part A — Algebra (ମାଧ୍ୟମିକ ବୀଜଗଣିତ)

### Set operations and applications of sets

**Definition.** A **set** is a well-defined collection of distinct objects. Union `A ∪ B` = elements in A or B or both; intersection `A ∩ B` = elements in both; difference `A − B` = elements in A not in B; complement `A′` = elements of the universal set U not in A.

**Key facts**
1. `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`.
2. A and B are **disjoint** if `A ∩ B = ∅`.
3. A ⊆ B if every element of A is in B; the empty set is a subset of every set.
4. A set with n elements has `2^n` subsets.

**Rules**
- Commutative: `A∪B = B∪A`, `A∩B = B∩A`. Associative and distributive: `A∩(B∪C) = (A∩B)∪(A∩C)`.
- De Morgan: `(A∪B)′ = A′∩B′`, `(A∩B)′ = A′∪B′`.
- Three sets: `n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)`.

**Worked example.** In a class of 40, 25 like cricket, 20 like football, 8 like both. Find those liking neither. `n(C∪F) = 25+20−8 = 37`; neither = `40 − 37 = 3`.

**Common errors.** Forgetting to subtract the overlap; writing `{∅}` for the empty set (that has one element); treating A − B as equal to B − A.

> **🧠 Mnemonic — union/intersection symbols**
> **U for Union, ∩ is a Cap (or "Intersection = In the middle")**
> U — Union, the cup that holds everything from both
> ∩ — Intersection, the cap covering only the shared part
> *Why it sticks:* ∪ looks like a cup that collects; ∩ looks like an arch only common ground fits under.

### Real numbers

**Definition.** **Real numbers (R)** = rational numbers (terminating or non-terminating recurring decimals, `p/q`, q ≠ 0) together with **irrational numbers** (non-terminating non-recurring decimals, e.g. √2, π).

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. Between any two reals there are infinitely many rationals and irrationals.
3. Every real number has a unique point on the number line and vice versa.
4. √p is irrational for a prime p; sum/product of a non-zero rational and an irrational is irrational.

**Rules**
- Rationalisation: `1/(a+√b) = (a−√b)/(a²−b)`.
- Laws of exponents: `a^m·a^n = a^(m+n)`, `(a^m)^n = a^(mn)`, `a^m/a^n = a^(m−n)`, `a^m·b^m = (ab)^m`, `a^0 = 1`, `a^(1/n) = ⁿ√a`.

**Worked example.** Rationalise `1/(3+√2)`: multiply by `(3−√2)/(3−√2)` → `(3−√2)/(9−2) = (3−√2)/7`.

**Common errors.** Calling 22/7 irrational (it is rational; π is irrational); saying `√2 + √3 = √5`; thinking 0.333… is irrational.

> **🧠 Mnemonic — number-set nesting**
> **"NWZQR" — "Never Wear Zebra Quilts, Really"**
> N — Natural
> W — Whole
> Z — Integers
> Q — Rational
> R — Real
> *Why it sticks:* the letters run inward-to-outward, each set sitting inside the next.

### Algebraic expressions and identities

**Definition.** An **algebraic expression** combines constants and variables with +, −, ×, ÷. A **polynomial** has non-negative integer powers; an **identity** is true for all values of the variables.

**Key facts**
1. Degree of a polynomial = highest power of the variable.
2. Types: monomial, binomial, trinomial by number of terms.

**Rules (identities)**
- `(a+b)² = a²+2ab+b²`; `(a−b)² = a²−2ab+b²`; `a²−b² = (a+b)(a−b)`.
- `(x+a)(x+b) = x²+(a+b)x+ab`.
- `(a+b)³ = a³+3a²b+3ab²+b³`; `a³+b³ = (a+b)(a²−ab+b²)`; `a³−b³ = (a−b)(a²+ab+b²)`.
- `(a+b+c)² = a²+b²+c²+2ab+2bc+2ca`.
- If `a+b+c = 0` then `a³+b³+c³ = 3abc`.
- Factorisation: take out common factors, group, use identities, split the middle term.

**Worked example.** Factorise `x²+5x+6`: need two numbers with product 6, sum 5 → 2, 3. Result `(x+2)(x+3)`.

**Common errors.** `(a+b)² = a²+b²` (missing 2ab); sign slip in `a³−b³`; leaving expressions partly factorised.

> **🧠 Mnemonic — cube sum/difference factors**
> **SOAP**
> S — Same sign as the original (between the brackets' first factor)
> O — Opposite sign in the middle of the quadratic factor
> AP — Always Positive last sign
> *Why it sticks:* `a³+b³ = (a+b)(a²−ab+b²)`: Same, Opposite, Always Positive.

### Algebraic equations

**Definition.** A **linear equation in one variable** is `ax+b = 0` (a ≠ 0). A **linear equation in two variables** is `ax+by+c = 0`; a pair of them forms a **simultaneous system**.

**Key facts**
1. A linear equation in two variables has infinitely many solutions; its graph is a straight line.
2. A system may have a unique solution (lines intersect), none (parallel) or infinitely many (coincident).
3. Methods: substitution, elimination, graphical.

**Rules**
- Whatever is done to one side must be done to the other.
- Elimination: make coefficients of one variable equal, add/subtract equations.
- Consistency: `a₁/a₂ ≠ b₁/b₂` unique; `a₁/a₂ = b₁/b₂ ≠ c₁/c₂` none; all three equal infinite.

**Worked example.** Solve `x+y = 7`, `x−y = 3`. Add: `2x = 10`, x = 5; y = 2. Check: 5+2 = 7, 5−2 = 3.

**Common errors.** Not changing sign when transposing; adding equations when subtraction is needed; not verifying.

> **🧠 Mnemonic — three outcomes of a pair of lines**
> **"Cross, Parallel, Same"**
> Cross — intersect, one solution
> Parallel — never meet, no solution
> Same — coincide, infinitely many
> *Why it sticks:* picture two roads: crossing, side by side, or one on top of the other.

### Coordinate geometry

**Definition.** The **Cartesian plane** is formed by the x-axis and y-axis meeting at the origin O(0,0); a point is `(x, y)` — abscissa x, ordinate y.

**Key facts**
1. Four quadrants I(+,+), II(−,+), III(−,−), IV(+,−), numbered anticlockwise.
2. Points on the x-axis are `(a,0)`; on the y-axis `(0,b)`.

**Rules**
- Distance: `d = √[(x₂−x₁)² + (y₂−y₁)²]`; distance from origin `√(x²+y²)`.
- Midpoint: `((x₁+x₂)/2, (y₁+y₂)/2)`.

> ⚠️ Unverified — whether Class 9 Odisha includes the section formula; only distance and midpoint are asserted.

**Worked example.** Distance between (1,2) and (4,6): `√(9+16) = 5`.

**Common errors.** Writing `(y, x)` instead of `(x, y)`; wrong quadrant signs; forgetting the square root.

> **🧠 Mnemonic — quadrant signs**
> **"All Stations To Central" (ASTC)**
> A — all positive (Quadrant I)
> S — sin positive (II)
> T — tan positive (III)
> C — cos positive (IV)
> *Why it sticks:* the standard trig sign rule also fixes x,y signs as you go anticlockwise from I. For coordinates remember: I (+,+), II (−,+), III (−,−), IV (+,−).

### Ratio and proportion

**Definition.** The **ratio** of a to b is `a : b = a/b` (b ≠ 0). **Proportion**: four quantities a, b, c, d are in proportion if `a:b = c:d`, i.e. `ad = bc`.

**Key facts**
1. a, b, c, d: a, d are extremes; b, c are means (product of extremes = product of means).
2. Continued proportion: a : b = b : c, b is the mean proportional, `b² = ac`.
3. Properties: invertendo `b:a = d:c`; alternendo `a:c = b:d`; componendo `(a+b):b = (c+d):d`; dividendo `(a−b):b = (c−d):d`; componendo-dividendo `(a+b)/(a−b) = (c+d)/(c−d)`.
4. Direct variation `y = kx`; inverse variation `xy = k`.

**Worked example.** Divide ₹ 560 in the ratio 3 : 5. Total parts 8; shares `3/8×560 = 210`, `5/8×560 = 350`.

**Common errors.** Comparing quantities in different units; swapping order of the ratio; adding ratio terms instead of fractions of the whole.

> **🧠 Mnemonic — the five proportion transformations**
> **"I Always Come Down Cleverly"**
> I — Invertendo
> A — Alternendo
> C — Componendo
> D — Dividendo
> C — Componendo-dividendo
> *Why it sticks:* the sentence order matches the usual order of teaching.

### Statistics

**Definition.** **Statistics** is collecting, organising and interpreting numerical data. **Mean** = sum ÷ number of observations; **median** = middle value of ordered data; **mode** = most frequent value.

**Key facts**
1. Range = largest − smallest.
2. Median of n ordered values: middle one if n odd; average of the two middle ones if n even.
3. Frequency distribution: class intervals, class mark = (lower + upper)/2.
4. Data may be shown by bar graph, histogram, frequency polygon.

**Rules**
- Ungrouped mean `x̄ = Σx/n`; with frequency `x̄ = Σfx/Σf`.
- Empirical relation: `Mode = 3 Median − 2 Mean`.

**Worked example.** Data 3, 5, 7, 5, 10: mean 30/5 = 6; ordered 3,5,5,7,10 median 5; mode 5.

**Common errors.** Finding the median without ordering; dividing by the number of classes instead of Σf; histogram bars with gaps.

> **🧠 Mnemonic — mean, median, mode**
> **"Mean is Mean (calculation), Median is in the Middle, Mode is Most"**
> Mean — add all, divide
> Median — middle after sorting
> Mode — most frequent
> *Why it sticks:* the first letters tell the job.

### Probability

**Definition.** **Probability** of an event E = (number of favourable outcomes) ÷ (total equally likely outcomes) = `P(E) = n(E)/n(S)`.

**Key facts**
1. `0 ≤ P(E) ≤ 1`; impossible event 0; sure event 1.
2. `P(E) + P(not E) = 1`.
3. Sample space of a coin: {H, T}; of a die: {1..6}; of two coins: 4 outcomes; two dice: 36.
4. Experimental probability = times event occurred ÷ total trials.

**Worked example.** Probability of a prime on a die: primes 2, 3, 5 → 3/6 = 1/2.

**Common errors.** Giving probability > 1; treating outcomes as equally likely when they are not (e.g. sum of two dice); counting 1 as prime.

> **🧠 Mnemonic — probability formula**
> **"Fav over Total"**
> Fav — favourable outcomes on top
> Total — all possible outcomes below
> *Why it sticks:* it can never exceed 1 because favourable is part of total.

---

## Part B — Geometry (ମାଧ୍ୟମିକ ଜ୍ୟାମିତି)

### Lines and angles

**Definition.** Two angles are **complementary** if they sum to 90°, **supplementary** if 180°. A **transversal** cuts two lines.

**Key facts**
1. Linear pair: sum 180°. Vertically opposite angles are equal.
2. Parallel lines + transversal: corresponding angles equal, alternate interior angles equal, co-interior angles supplementary.
3. Converse: if corresponding or alternate angles are equal, lines are parallel.
4. Angle sum of a triangle = 180°; exterior angle = sum of the two opposite interior angles.

**Worked example.** AB ∥ CD, a transversal makes interior angle 65°; its alternate angle is 65°, co-interior angle 115°.

**Common errors.** Equating co-interior angles (they sum to 180°, not equal); assuming lines are parallel without being told.

> **🧠 Mnemonic — angles with parallel lines**
> **"F, Z, C"**
> F — corresponding angles equal
> Z — alternate angles equal
> C — co-interior angles add to 180°
> *Why it sticks:* the letter shapes trace the angle pair.

### Congruence of triangles

**Definition.** Two triangles are **congruent** if they have the same shape and size: corresponding sides and angles are equal.

**Key facts**
1. Criteria: SSS, SAS, ASA, AAS, RHS.
2. SSA (or ASS) is not a valid criterion in general.
3. CPCT: corresponding parts of congruent triangles are equal.
4. Isosceles triangle: angles opposite equal sides are equal, and converse.

**Worked example.** In △ABC, AB = AC; D is midpoint of BC. △ABD ≅ △ACD by SSS (AD common) so ∠B = ∠C by CPCT.

**Common errors.** Writing vertices in the wrong correspondence; using AAA; using SSA.

> **🧠 Mnemonic — congruence rules**
> **"SSS, SAS, ASA, AAS, RHS — no ASS"**
> SSS — three sides
> SAS — two sides and included angle
> ASA — two angles and included side
> AAS — two angles and a non-included side
> RHS — right angle, hypotenuse, side
> *Why it sticks:* the forbidden "ASS" is memorable and tells you SSA fails.

### Quadrilaterals

**Definition.** A **quadrilateral** is a closed four-sided figure; angle sum = 360°. A **parallelogram** has both pairs of opposite sides parallel.

**Key facts**
1. Parallelogram: opposite sides and angles equal, diagonals bisect each other.
2. Rectangle: parallelogram with right angles, equal diagonals.
3. Rhombus: equal sides, diagonals perpendicular bisectors.
4. Square: both rectangle and rhombus.
5. Mid-point theorem: the segment joining midpoints of two sides of a triangle is parallel to the third and half of it.

**Worked example.** Parallelogram ABCD with ∠A = 70°: ∠C = 70°, ∠B = ∠D = 110°.

**Common errors.** Saying diagonals of a parallelogram are equal; confusing rhombus with square.

> **🧠 Mnemonic — special parallelograms and their diagonals**
> **"Rect = Equal, Rhombus = Right"**
> Rect — rectangle diagonals are Equal
> Rhombus — diagonals cross at Right angles
> Square — both properties
> *Why it sticks:* the rhyme pairs each shape with its one distinct diagonal property.

### Area

**Definition.** **Area** is the measure of the region enclosed by a closed plane figure, in square units.

**Key facts**
1. Parallelograms on the same base and between the same parallels have equal area.
2. Triangle on the same base and between same parallels has half the area of the parallelogram.
3. Triangles on equal bases and between the same parallels have equal area.
4. A median divides a triangle into two equal-area triangles.

**Rules.** Parallelogram `= base × height`; triangle `= ½ × base × height`.

**Worked example.** Triangle with base 10 cm and height 6 cm: area `½×10×6 = 30 cm²`.

**Common errors.** Using the slant side as height; forgetting ½ for triangles.

> **🧠 Mnemonic — same base, same parallels**
> **"SBSP"**
> S — Same Base
> S — (and) Same
> P — Parallels
> Result: equal area (parallelograms) / half (triangle)
> *Why it sticks:* check both conditions before claiming equal area.

### Constructions (6.1 & 6.2)

**Definition.** A **construction** is a geometrical figure drawn with only an unmarked ruler and compass.

**Key facts**
1. Basic ones (assumed 6.1–6.2): bisect a line segment (perpendicular bisector); bisect an angle; construct 60°, 90°, 30°, 45°.
2. Perpendicular at a point, and from an external point.

**Rules.** Bisecting an angle: arc cuts both arms; two equal arcs from those points meet; join to vertex. Perpendicular bisector: arcs of equal radius > half the segment from each end meet at two points; join them.

**Worked example.** To make 60°: arc from O cuts arm at P; same radius from P cuts the arc at Q; ∠POQ = 60° (equilateral triangle).

**Common errors.** Changing compass radius mid-step; erasing arcs; radius too small.

> **🧠 Mnemonic — golden rule of construction**
> **"Keep arcs, keep radius"**
> Keep arcs — never rub out construction marks
> Keep radius — do not change the compass width within a step
> *Why it sticks:* the two habits that lose most marks.

### Mensuration (5.1 to 5.4)

**Definition.** **Mensuration** measures length, area, volume. Perimeter = boundary length; area = surface enclosed.

**Key facts / Rules**
1. Rectangle: A = lb, P = 2(l+b). Square: A = a², P = 4a.
2. Triangle: A = ½bh; equilateral `A = (√3/4)a²`; Heron's: `A = √[s(s−a)(s−b)(s−c)]`, `s = (a+b+c)/2`.
3. Parallelogram: A = bh. Rhombus: A = ½d₁d₂. Trapezium: A = ½(a+b)h.
4. Circle: A = πr², C = 2πr.

**Worked example.** Triangle sides 13, 14, 15: s = 21; `A = √(21×8×7×6) = √7056 = 84`.

**Common errors.** Mixing units; using perimeter formula for area; forgetting ½.

> **🧠 Mnemonic — Heron's formula**
> **"S-S-S-S under root"**
> s — semi-perimeter
> s−a, s−b, s−c — one factor per side
> *Why it sticks:* four factors, all starting with s.

### Mensuration (5.5 to 5.8)

**Definition.** **Surface area** is the total area of the faces of a solid; **volume** is the space it occupies.

**Rules**
- Cuboid: `V = lbh`, `TSA = 2(lb+bh+hl)`, `LSA = 2h(l+b)`, diagonal `√(l²+b²+h²)`.
- Cube: `V = a³`, `TSA = 6a²`, `LSA = 4a²`.
- Cylinder: `V = πr²h`, `CSA = 2πrh`, `TSA = 2πr(r+h)`.
- Cone: `V = ⅓πr²h`, `CSA = πrl`, `TSA = πr(r+l)`, `l² = r²+h²`.
- Sphere: `V = (4/3)πr³`, `SA = 4πr²`. Hemisphere: `CSA = 2πr²`, `TSA = 3πr²`, `V = (2/3)πr³`.

**Worked example.** Cylinder r = 7 cm, h = 10 cm: `V = (22/7)×49×10 = 1540 cm³`.

**Common errors.** Using height instead of slant height for cone CSA; forgetting that TSA of a hemisphere includes the flat base (3πr²); mixing cm² and cm³.

> **🧠 Mnemonic — volume formulae family**
> **"Cone is a third of the cylinder"**
> Cylinder — πr²h
> Cone — ⅓ πr²h
> Sphere — 4/3 πr³
> *Why it sticks:* three cones fill one cylinder of the same base and height.

### Constructions (6.3 & 6.4)

**Definition.** Constructions of triangles from given measurements.

**Key facts**
1. Triangle with given base, a base angle and the sum / difference of the other two sides (assumed).
2. Triangle given SSS, SAS, ASA, RHS.

**Rules.** Draw the base first; copy angles with arcs; locate the apex by intersecting arcs.

**Worked example.** SSS (4, 5, 6 cm): draw 6 cm base BC; arc radius 4 from B and 5 from C; intersection is A.

**Common errors.** Triangle inequality violated (sum of two sides must exceed the third); arcs not intersecting.

> **🧠 Mnemonic — triangle existence**
> **"Two sides beat the third"**
> Two sides — sum of any two
> beat — must exceed
> third — the remaining side
> *Why it sticks:* a short detour cannot be shorter than the straight road.

### Constructions (6.5 & 6.6)

**Definition.** Constructions of quadrilaterals (and further triangle types) from given data.

**Key facts**
1. A quadrilateral needs 5 independent measurements (e.g. 4 sides + 1 diagonal).
2. Parallelogram: two adjacent sides + included angle. Rhombus: side + diagonal. Rectangle: two sides.

**Worked example.** Quadrilateral with 4 sides and a diagonal: draw triangle with the diagonal as base, then second triangle on the other side.

**Common errors.** Starting without a rough sketch; wrong diagonal chosen.

> **🧠 Mnemonic — measurements needed**
> **"Triangle 3, Quadrilateral 5"**
> Triangle — 3 measurements
> Quadrilateral — 5 measurements
> *Why it sticks:* each extra side adds 2 more degrees of freedom.

### Constructions (6.7)

**Definition.** Concluding construction topic of the chapter (typically constructions requiring combination of earlier steps).

> ⚠️ Unverified — the specific content of section 6.7 could not be confirmed; commonly such sections cover constructing a triangle equal in area to a given figure or a circumscribed/inscribed circle.

**Key facts**
1. Circumcentre = intersection of perpendicular bisectors; incentre = intersection of angle bisectors.
2. Circumcircle passes through all three vertices; incircle touches all three sides.

**Worked example.** Circumcircle: draw perpendicular bisectors of two sides, meeting at O; radius = OA.

**Common errors.** Mixing circumcentre and incentre.

> **🧠 Mnemonic — centres of a triangle**
> **"Circum = Cuts sides, In = Inside angles"**
> Circumcentre — perpendicular bisectors of sides
> Incentre — angle bisectors
> *Why it sticks:* the word "in" points to the angles inside.

### Trigonometry (7.1 to 7.4)

**Definition.** In a right triangle, for an acute angle θ: `sin θ = opposite/hypotenuse`, `cos θ = adjacent/hypotenuse`, `tan θ = opposite/adjacent`; reciprocals cosec, sec, cot.

**Key facts**
1. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

2. `tan θ = sin θ/cos θ`.
3. Complementary: `sin(90°−θ) = cos θ`, `tan(90°−θ) = cot θ`.

**Worked example.** Right triangle with opposite 3, hypotenuse 5: adjacent 4; sin = 3/5, cos = 4/5, tan = 3/4.

**Common errors.** Mixing opposite/adjacent relative to the angle; wrong table values; treating sin θ as sin × θ.

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* standard chant used everywhere.

> **🧠 Mnemonic — sine values 0°–90°**
> **√0/2, √1/2, √2/2, √3/2, √4/2**
> √0/2 — sin 0° = 0
> √1/2 — sin 30° = 1/2
> √2/2 — sin 45° = 1/√2
> √3/2 — sin 60°
> √4/2 — sin 90° = 1
> *Why it sticks:* numerators count 0 to 4; cos reads the list backwards.

### Trigonometry (7.5)

**Definition.** A **trigonometric identity** is true for every angle for which it is defined.

**Key facts / Rules**
1. `sin²θ + cos²θ = 1`; `1 + tan²θ = sec²θ`; `1 + cot²θ = cosec²θ`.
2. Used to eliminate θ, to simplify and prove expressions.
3. Heights and distances (if included): `tan θ = height/distance`.

> ⚠️ Unverified — whether 7.5 covers identities only or also heights and distances.

**Worked example.** If `sin θ = 3/5`, then `cos²θ = 1 − 9/25 = 16/25`, cos θ = 4/5.

**Common errors.** Writing `sin²θ + cos²θ = 2`; dropping squares; proving by assuming the result.

> **🧠 Mnemonic — Pythagorean identities**
> **"One plus the other, squared, gives the third"**
> sin² + cos² = 1
> 1 + tan² = sec²
> 1 + cot² = cosec²
> *Why it sticks:* all three derive from `a²+b²=c²` by dividing by a side-square.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | union/intersection symbols | U for Union, ∩ is a Cap (or "Intersection = In the middle") | U — Union, the cup that holds everything from both; ∩ — Intersection, the cap covering only the shared part |
| 2 | number-set nesting | "NWZQR" — "Never Wear Zebra Quilts, Really" | N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real |
| 3 | cube sum/difference factors | SOAP | S — Same sign as the original (between the brackets' first factor); O — Opposite sign in the middle of the quadratic factor; AP — Always Positive last sign |
| 4 | three outcomes of a pair of lines | "Cross, Parallel, Same" | Cross — intersect, one solution; Parallel — never meet, no solution; Same — coincide, infinitely many |
| 5 | quadrant signs | "All Stations To Central" (ASTC) | A — all positive (Quadrant I); S — sin positive (II); T — tan positive (III); C — cos positive (IV) |
| 6 | the five proportion transformations | "I Always Come Down Cleverly" | I — Invertendo; A — Alternendo; C — Componendo; D — Dividendo; C — Componendo-dividendo |
| 7 | mean, median, mode | "Mean is Mean (calculation), Median is in the Middle, Mode is Most" | Mean — add all, divide; Median — middle after sorting; Mode — most frequent |
| 8 | probability formula | "Fav over Total" | Fav — favourable outcomes on top; Total — all possible outcomes below |
| 9 | angles with parallel lines | "F, Z, C" | F — corresponding angles equal; Z — alternate angles equal; C — co-interior angles add to 180° |
| 10 | congruence rules | "SSS, SAS, ASA, AAS, RHS — no ASS" | SSS — three sides; SAS — two sides and included angle; ASA — two angles and included side; AAS — two angles and a non-included side; RHS — right angle, hypotenuse, side |
| 11 | special parallelograms and their diagonals | "Rect = Equal, Rhombus = Right" | Rect — rectangle diagonals are Equal; Rhombus — diagonals cross at Right angles; Square — both properties |
| 12 | same base, same parallels | "SBSP" | S — Same Base; S — (and) Same; P — Parallels; Result: equal area (parallelograms) / half (triangle) |
| 13 | golden rule of construction | "Keep arcs, keep radius" | Keep arcs — never rub out construction marks; Keep radius — do not change the compass width within a step |
| 14 | Heron's formula | "S-S-S-S under root" | s — semi-perimeter; s−a, s−b, s−c — one factor per side |
| 15 | volume formulae family | "Cone is a third of the cylinder" | Cylinder — πr²h; Cone — ⅓ πr²h; Sphere — 4/3 πr³ |
| 16 | triangle existence | "Two sides beat the third" | Two sides — sum of any two; beat — must exceed; third — the remaining side |
| 17 | measurements needed | "Triangle 3, Quadrilateral 5" | Triangle — 3 measurements; Quadrilateral — 5 measurements |
| 18 | centres of a triangle | "Circum = Cuts sides, In = Inside angles" | Circumcentre — perpendicular bisectors of sides; Incentre — angle bisectors |
| 19 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 20 | sine values 0°–90° | √0/2, √1/2, √2/2, √3/2, √4/2 | √0/2 — sin 0° = 0; √1/2 — sin 30° = 1/2; √2/2 — sin 45° = 1/√2; √3/2 — sin 60°; √4/2 — sin 90° = 1 |
| 21 | Pythagorean identities | "One plus the other, squared, gives the third" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |

---

## Sources
- Parent syllabus: `01-School/Class-09/State/OD-Odisha/OD_Class-09.md` §3.4 (BSE Odisha, Break up Syllabus for HSC Class-IX 2026-2027, published 18 May 2026).
- Textbook(s): Madhyamik Bijaganita; Madhyamik Jyamiti (BSE Odisha). Content is standard textbook-level material; chapter-internal section numbering follows the syllabus where given.
