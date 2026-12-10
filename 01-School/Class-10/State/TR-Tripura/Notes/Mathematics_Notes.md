---
notes_for: school|TR|Class-10
board: Board of Secondary Education, Tripura (TBSE)
level: Class 10 (Secondary / Madhyamik)
subject: Mathematics
textbook: Mathematics — Textbook for Class X (NCERT)
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-08
---

# Tripura (TBSE) Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../TR_Class-10.md` (§3.2) · Textbook: NCERT Mathematics Class X · 80 written marks + 20 internal assessment*

## How to use these notes
The syllabus (§3.2) lists seven units with marks but no chapter-level sub-topics. Each unit is a `##`; the `###` headings below are the standard NCERT chapters that make up each unit. Each follows Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonics carry the 🧠 marker and are decoded under the trigger; all are in the Master List. Formulas are plain text (x^2 = x squared, sqrt = square root).

> ⚠️ Unverified — The syllabus file gives unit names and marks only. Assigning NCERT chapters to units follows the usual CBSE-style layout (Constructions are not included here) and should be checked against the TBSE textbook.

---

## Unit 1 — Number Systems (6 marks)

### 1.1 Real Numbers — Euclid's division lemma, fundamental theorem of arithmetic, irrationals, decimals

**Definition.** **Euclid's division lemma**: for positive integers a and b there exist unique q and r with a = bq + r, 0 <= r < b. The **Fundamental Theorem of Arithmetic**: every composite number is a product of primes, uniquely apart from order. An **irrational number** cannot be written as p/q (q not 0).

**Key facts**
1. HCF(a, b) × LCM(a, b) = a × b (two numbers only).
2. HCF uses the lowest power of common primes; LCM uses the highest power of all primes.
3. sqrt(p) is irrational for prime p; rational ± irrational is irrational.
4. p/q in lowest terms has a terminating decimal iff q = 2^m × 5^n.
5. Euclid's algorithm finds HCF by repeated division until remainder is 0; the last divisor is the HCF.

**Rules**
- HCF(a, b): divide the larger by the smaller, then divisor by remainder, until remainder 0.
- Irrationality proof: assume a/b in lowest terms, square, show p divides a and b, contradict.

**Worked example.** HCF of 135 and 225 by Euclid: 225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. HCF = 45. LCM = 135 × 225 / 45 = 675.

**Common errors**
- Using the product formula with three numbers.
- Reversing lowest/highest power for HCF/LCM.
- Treating 1 as prime.

> **🧠 Mnemonic — powers for HCF and LCM**
> **HCF-LOW, LCM-HIGH**
> H — HCF: lowest power of common primes
> L — LCM: largest power of all primes
> *Why it sticks:* HCF is humble (takes least), LCM is large.

---

## Unit 2 — Algebra (20 marks)

### 2.1 Polynomials

**Definition.** A **polynomial** is an expression a_n x^n + ... + a_1 x + a_0 with whole-number powers; a **zero** is a value k with p(k) = 0.

**Key facts**
1. A polynomial of degree n has at most n zeroes.
2. Zeroes are the x-intercepts of y = p(x); a parabola may cut, touch or miss the axis.

**Rules**
- Quadratic ax^2 + bx + c: sum of zeroes = −b/a; product = c/a.
- Cubic ax^3 + bx^2 + cx + d: sum = −b/a; pairwise sum = c/a; product = −d/a.
- Quadratic from zeroes: x^2 − (sum)x + product.

**Worked example.** Quadratic with zeroes 2 and −3: sum = −1, product = −6, so x^2 + x − 6.

**Common errors**
- Sign slips: sum is −b/a, not b/a.
- Not writing in standard form first.

> **🧠 Mnemonic — zeroes of a quadratic**
> **"Sum = minus b by a; Product = c by a"**
> S — Sum of zeroes = −b/a
> P — Product = c/a
> *Why it sticks:* "Minus B Alone" for the sum; "C is the Constant over a" for the product.

### 2.2 Pair of Linear Equations in Two Variables

**Definition.** Two equations a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0 form a **pair of linear equations**; a solution satisfies both.

**Key facts**
1. a1/a2 ≠ b1/b2: unique solution (intersecting lines).
2. a1/a2 = b1/b2 = c1/c2: infinitely many solutions (coincident).
3. a1/a2 = b1/b2 ≠ c1/c2: no solution (parallel).
4. Methods: graphical, substitution, elimination, cross-multiplication.

**Rules**
- Cross-multiplication: x = (b1c2 − b2c1)/(a1b2 − a2b1), y = (c1a2 − c2a1)/(a1b2 − a2b1).

**Worked example.** x + y = 5, x − y = 1. Add: 2x = 6, x = 3, y = 2.

**Common errors**
- Mixing up which ratio decides consistency.
- Sign errors on subtraction in elimination.

> **🧠 Mnemonic — consistency conditions**
> **"Different, Same, Same-but-c-differs"**
> D — a/a ≠ b/b : one solution
> S — all three ratios equal: infinite solutions
> C — first two equal, c differs: no solution
> *Why it sticks:* lines meet once, overlap, or never meet.

### 2.3 Quadratic Equations

**Definition.** A **quadratic equation** is ax^2 + bx + c = 0, a ≠ 0.

**Key facts**
1. Roots by factorisation, completing the square or the formula.
2. Discriminant D = b^2 − 4ac: D > 0 two distinct real roots; D = 0 two equal real roots; D < 0 no real roots.

**Rules**
- x = (−b ± sqrt(b^2 − 4ac)) / 2a.

**Worked example.** 2x^2 − 7x + 3 = 0: D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2.

**Common errors**
- Forgetting the negative root of the sqrt.
- Writing b instead of −b.
- Rejecting the negative root in word problems only when the quantity cannot be negative.

> **🧠 Mnemonic — nature of roots**
> **"Positive Two, Zero One, Negative None"**
> P — D > 0: two real roots
> Z — D = 0: one repeated root
> N — D < 0: no real root
> *Why it sticks:* count of roots equals the sign story.

### 2.4 Arithmetic Progressions

**Definition.** An **AP** is a sequence where each term is obtained by adding a fixed number d (common difference).

**Key facts**
1. nth term a_n = a + (n − 1)d.
2. Sum S_n = n/2 [2a + (n − 1)d] = n/2 (a + l), l = last term.
3. Three numbers a − d, a, a + d are in AP.

**Rules**
- d = a_(k+1) − a_k, constant.
- a_n = S_n − S_(n−1).

**Worked example.** Sum of first 20 terms of 3, 7, 11, ...: a = 3, d = 4: S = 10 [6 + 76] = 820.

**Common errors**
- Using n instead of n − 1.
- Treating the sum formula as the nth term.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-1 d"; "n by 2 into 2a plus n-1 d"**
> a_n = a + (n − 1)d
> S_n = n/2 [2a + (n − 1)d]
> *Why it sticks:* the nth term is a "first plus (n−1) jumps"; the sum is the average times n.

---

## Unit 3 — Coordinate Geometry (6 marks)

### 3.1 Coordinate Geometry — distance, section and area formulae

**Definition.** A point is given by (x, y) in the Cartesian plane relative to two perpendicular axes.

**Key facts**
1. Distance between (x1, y1) and (x2, y2) = sqrt((x2 − x1)^2 + (y2 − y1)^2).
2. Distance from origin = sqrt(x^2 + y^2).
3. Section formula (internal, ratio m1 : m2): ((m1x2 + m2x1)/(m1 + m2), (m1y2 + m2y1)/(m1 + m2)).
4. Midpoint: ((x1 + x2)/2, (y1 + y2)/2).
5. Area of triangle = ½ |x1(y2 − y3) + x2(y3 − y1) + x3(y1 − y2)|; area 0 means collinear.

**Rules**
- Collinear points: area = 0, or sum of two distances = third.
- Parallelogram: diagonals bisect each other (equal midpoints).

**Worked example.** Distance between (2, 3) and (6, 6) = sqrt(16 + 9) = 5.

**Common errors**
- Swapping m1 and m2 in the section formula.
- Forgetting the modulus on area.
- Forgetting the square root.

> **🧠 Mnemonic — section formula cross-multiplication**
> **"m1 goes with the far point x2"**
> m1 multiplies x2; m2 multiplies x1; divide by m1 + m2
> *Why it sticks:* the nearer weight pulls the point toward the *other* end — cross-multiply.

---

## Unit 4 — Geometry (15 marks)

### 4.1 Triangles — similarity

**Definition.** Two triangles are **similar** if corresponding angles are equal and corresponding sides are proportional.

**Key facts**
1. Basic Proportionality (Thales) Theorem: a line parallel to one side divides the other two sides in the same ratio; its converse also holds.
2. Criteria: AA, SSS, SAS.
3. Ratio of areas of similar triangles = square of ratio of corresponding sides.
4. Pythagoras: in a right triangle, hypotenuse^2 = sum of squares of other two sides; the converse is true.

**Rules**
- If DE ∥ BC then AD/DB = AE/EC.
- Area ratio: ar(ABC)/ar(PQR) = (AB/PQ)^2.

**Worked example.** Right triangle with legs 6 and 8: hypotenuse = sqrt(36 + 64) = 10.

**Common errors**
- Matching the wrong vertices when writing similarity.
- Using the side ratio instead of its square for area.
- Applying Pythagoras to non-right triangles.

> **🧠 Mnemonic — similarity criteria**
> **"AAA... no, AA, SSS, SAS"**
> AA — two angles
> SSS — three proportional sides
> SAS — one equal included angle between proportional sides
> *Why it sticks:* AA is the quickest; ASS and SSA are not tests.

### 4.2 Circles — tangents

**Definition.** A **tangent** to a circle touches it at exactly one point (point of contact).

**Key facts**
1. The tangent is perpendicular to the radius at the point of contact.
2. From an external point exactly two tangents can be drawn; they are equal in length.
3. A circle can have at most two parallel tangents (parallel tangents are at the ends of a diameter).

**Rules**
- Tangent length = sqrt(d^2 − r^2), where d = distance from the centre to the external point.
- Tangents from an external point subtend equal angles at the centre.

**Worked example.** Centre to external point 13 cm, radius 5 cm: tangent length = sqrt(169 − 25) = 12 cm.

**Common errors**
- Forgetting the right angle at the point of contact.
- Calling a secant a tangent.

> **🧠 Mnemonic — tangent properties**
> **"One point, 90 degrees, two equal"**
> One — touches at one point
> 90 — perpendicular to radius
> Two equal — two tangents from an outside point are equal
> *Why it sticks:* a three-beat chant for the three theorems.

---

## Unit 5 — Trigonometry (12 marks)

### 5.1 Introduction to Trigonometry

**Definition.** In a right triangle, **sin A** = opposite/hypotenuse, **cos A** = adjacent/hypotenuse, **tan A** = opposite/adjacent; cosec, sec, cot are their reciprocals.

**Key facts**
1. Standard values:

| Angle | 0 | 30 | 45 | 60 | 90 |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

2. Identities: sin^2 A + cos^2 A = 1; 1 + tan^2 A = sec^2 A; 1 + cot^2 A = cosec^2 A.
3. Complementary: sin(90 − A) = cos A; tan(90 − A) = cot A.

**Rules**
- tan A = sin A / cos A; cot A = cos A / sin A.

**Worked example.** If sin A = 3/5, cos A = 4/5 and tan A = 3/4 (sides 3, 4, 5).

**Common errors**
- Mixing opposite and adjacent.
- Writing tan 90 = infinity as a value rather than undefined.

> **🧠 Mnemonic — ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard chant pronounced "so-ka-toa".

> **🧠 Mnemonic — sin values at 0, 30, 45, 60, 90**
> **sqrt(0/4), sqrt(1/4), sqrt(2/4), sqrt(3/4), sqrt(4/4)**
> Write 0, 1, 2, 3, 4 under a root over 4; cos is the same list reversed.
> *Why it sticks:* a counting pattern replaces memorising five values.

### 5.2 Some Applications of Trigonometry — heights and distances

**Definition.** The **angle of elevation** is measured upward from the horizontal to the line of sight; the **angle of depression** is measured downward from the horizontal.

**Key facts**
1. Angle of elevation from the observer equals the angle of depression from the object (alternate angles).
2. Height problems use tan = height / distance.

**Rules**
- Draw a diagram; mark the right triangle; choose the ratio with the known and unknown sides.

**Worked example.** At 30 m from a tower the elevation is 60 degrees: height = 30 tan 60 = 30 sqrt3 ≈ 51.96 m.

**Common errors**
- Measuring the angle from the vertical.
- Ignoring the observer's height.

> **🧠 Mnemonic — which ratio to pick**
> **"Height with Distance: TAN; Height with Slant: SIN; Distance with Slant: COS"**
> *Why it sticks:* match the two sides involved with the SOH-CAH-TOA letters.

---

## Unit 6 — Mensuration (10 marks)

### 6.1 Areas Related to Circles

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and its arc.

**Key facts**
1. Circumference = 2 pi r; area = pi r^2 (pi = 22/7 unless told otherwise).
2. Arc length = (theta/360) × 2 pi r.
3. Sector area = (theta/360) × pi r^2.
4. Segment area = sector area − triangle area.

**Rules**
- Use theta in degrees in these formulas.

**Worked example.** Sector of radius 7 cm, angle 90: area = (90/360) × 22/7 × 49 = 38.5 cm^2.

**Common errors**
- Using the diameter instead of the radius.
- Confusing arc length with sector area.

> **🧠 Mnemonic — circle formulas**
> **"Area is pi r r; Circumference is two pi r"**
> *Why it sticks:* a short rhyme: "pie are squared fills; two pie are goes round".

### 6.2 Surface Areas and Volumes

**Definition.** **Surface area** is the total area of the faces; **volume** is the space enclosed.

**Key facts**
1. Cuboid: volume lwh; TSA 2(lb + bh + hl).
2. Cylinder: CSA 2 pi r h; TSA 2 pi r (r + h); volume pi r^2 h.
3. Cone: volume (1/3) pi r^2 h; slant height l = sqrt(r^2 + h^2); CSA pi r l; TSA pi r (r + l).
4. Sphere: surface 4 pi r^2; volume (4/3) pi r^3. Hemisphere: CSA 2 pi r^2; TSA 3 pi r^2; volume (2/3) pi r^3.
5. Frustum: volume (1/3) pi h (r1^2 + r2^2 + r1 r2); CSA pi (r1 + r2) l.

**Rules**
- When a solid is melted and recast, volume is conserved.
- For combined solids, add volumes; for surface area, do not count the joined faces.

**Worked example.** Cone, r = 7 cm, h = 24 cm: l = 25 cm, volume = (1/3)(22/7)(49)(24) = 1232 cm^3.

**Common errors**
- Using height instead of slant height in CSA.
- Forgetting the base in total surface area.
- Mixing units.

> **🧠 Mnemonic — volume pattern**
> **"Cone is one-third of the cylinder"**
> Cylinder pi r^2 h, cone (1/3) pi r^2 h, hemisphere (2/3) pi r^3, sphere (4/3) pi r^3
> *Why it sticks:* cone : hemisphere : cylinder volumes (same r, h = r) are 1 : 2 : 3.

---

## Unit 7 — Statistics and Probability (11 marks)

### 7.1 Statistics

**Definition.** **Mean, median and mode** are measures of central tendency for grouped data.

**Key facts**
1. Mean (direct) = sum(f x) / sum(f); assumed-mean: a + sum(f d)/sum(f); step-deviation: a + h × sum(f u)/sum(f).
2. Mode = l + [(f1 − f0) / (2f1 − f0 − f2)] × h.
3. Median = l + [(n/2 − cf)/f] × h.
4. Empirical relation: 3 Median = Mode + 2 Mean.
5. Cumulative frequency curve (ogive): less-than and more-than types; their intersection gives the median.

**Rules**
- Use class marks x = (upper + lower)/2.
- Class intervals must be continuous before computing the median.

**Worked example.** Data 2, 4, 4, 6: mean = 4, median = 4, mode = 4.

**Common errors**
- Using cumulative frequency of the median class instead of the preceding class (cf).
- Forgetting to convert inclusive classes to exclusive.

> **🧠 Mnemonic — empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> *Why it sticks:* "Mode is 3-median less 2-mean" mirrors the order Mean, Median, Mode in a skewed set.

> **🧠 Mnemonic — median formula**
> **"Lower limit plus half-n minus cf, over f, times h"**
> *Why it sticks:* read it left to right as the formula.

### 7.2 Probability

**Definition.** The **probability** of an event E = (number of favourable outcomes) / (total number of equally likely outcomes).

**Key facts**
1. 0 <= P(E) <= 1; sure event 1; impossible event 0.
2. P(E) + P(not E) = 1.
3. A die has 6 outcomes; a card deck has 52 (26 red, 26 black, 4 suits of 13, 12 face cards, 4 aces).
4. A coin tossed twice has 4 outcomes.

**Rules**
- P(E) = favourable / total.

**Worked example.** Probability of an even number on a die = 3/6 = 1/2. Probability of a king from a deck = 4/52 = 1/13.

**Common errors**
- Counting 1 as prime.
- Giving a probability greater than 1.
- Forgetting that the card deck has 12 face cards (not 16).

> **🧠 Mnemonic — probability range**
> **"Zero never, One surely"**
> 0 — impossible
> 1 — sure
> *Why it sticks:* probabilities live between never and surely.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF and LCM powers | HCF-LOW, LCM-HIGH | Lowest power for HCF, highest for LCM |
| 2 | Zeroes of quadratic | Sum = −b/a, Product = c/a | Relations between zeroes and coefficients |
| 3 | Consistency of pair of equations | Different, Same, Same-but-c-differs | Unique, infinite, none |
| 4 | Nature of roots | Positive Two, Zero One, Negative None | D > 0, D = 0, D < 0 |
| 5 | AP formulas | a plus n-1 d | nth term and sum |
| 6 | Section formula | m1 with x2 | Cross-multiplication |
| 7 | Similarity criteria | AA, SSS, SAS | Three tests |
| 8 | Tangent properties | One point, 90, two equal | Three theorems |
| 9 | Trig ratios | SOH-CAH-TOA | Sin, cos, tan definitions |
| 10 | Standard trig values | sqrt(0..4 over 4) | Count 0-4 under root over 4 |
| 11 | Choosing the ratio in heights and distances | TAN / SIN / COS | Sides involved |
| 12 | Circle formulas | pi r r; two pi r | Area, circumference |
| 13 | Volume pattern | Cone one-third of cylinder | Volume formulas |
| 14 | Empirical relation | Mode = 3 Median − 2 Mean | Central tendency |
| 15 | Median formula | Lower limit plus ... | Grouped median |
| 16 | Probability range | Zero never, One surely | 0 <= P <= 1 |

---

## Sources
- NCERT, *Mathematics — Textbook for Class X*.
- Parent syllabus file: `../TR_Class-10.md` §3.2 (secondary compilation of TBSE PDFs).
