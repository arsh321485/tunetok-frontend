---
notes_for: school|NL|Class-10
board: NBSE (Nagaland)
level: Class 10 (HSLC)
subject: Mathematics (A and B, common blueprint)
textbook: NCERT-based Mathematics for Class X (rationalised)
session: 2026-27
units_covered: 7
mnemonic_count: 15
last_written: 2026-10-08
---

# Nagaland HSLC Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../NL_Class-10.md` §3.4 · Textbook: NCERT-pattern Class X Mathematics*

## How to use these notes
Each unit and chapter of the NBSE Blueprint of HSLC 2026 is a heading, in blueprint order (chapter numbers as in the blueprint). Marks per chapter are shown so you can budget time. Mnemonics are collected at the end. Paper: 80 marks; 15(1) MCQ, 7(2), 12(3), 3(5).

> ⚠️ Unverified — The blueprint lists chapters, not sub-topics. These notes cover the standard NCERT content of each chapter; confirm any deleted/rationalised portions with your NBSE textbook.

---

## Unit I — Number System (2 marks)

### 1 Real Numbers (2 marks)

**Definition.** **Euclid's division lemma**: for positive integers a, b there exist unique q, r with a = bq + r, 0 ≤ r < b. The **Fundamental Theorem of Arithmetic**: every composite number is a product of primes, uniquely apart from order. A number is **irrational** if it cannot be written p/q (q ≠ 0).

**Key facts**
1. Euclid's algorithm gives HCF(a, b) by repeated division until remainder 0.
2. HCF(a, b) × LCM(a, b) = a × b (two numbers only).
3. HCF = product of smallest powers of common primes; LCM = product of greatest powers of all primes.
4. √2, √3, √5 and p + q√r type numbers are irrational; if prime p divides a², then p divides a.
5. A rational p/q (lowest terms) has a terminating decimal iff q = 2^m × 5^n.

**Worked example.** HCF and LCM of 12 and 18: 12 = 2² × 3, 18 = 2 × 3². HCF = 2 × 3 = 6; LCM = 2² × 3² = 36. Check: 6 × 36 = 216 = 12 × 18.

**Common errors**
- Using greatest power for HCF. 
- Saying 3 + √2 is rational because 3 is.
- Applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF vs LCM**
> **"Few-Small / Many-Large"**
> HCF — Few (common) primes, Small powers
> LCM — Many (all) primes, Large powers
> *Why it sticks:* HCF is the smaller number, LCM the bigger.

---

## Unit II — Algebra (20 marks)

### 2 Polynomials (4 marks)

**Definition.** A **polynomial** p(x) is an expression a₀xⁿ + … + aₙ with whole-number powers. A **zero** is a value k with p(k) = 0; real zeros are x-coordinates where the graph meets the x-axis.

**Key facts**
1. Degree 1 = linear (1 zero), 2 = quadratic (≤2 zeros), 3 = cubic (≤3 zeros).
2. A polynomial of degree n has at most n zeros.
3. Parabola y = ax² + bx + c opens up if a > 0, down if a < 0.

**Rules** For ax² + bx + c with zeros α, β: α + β = −b/a, αβ = c/a. Quadratic with given sum S and product P: x² − Sx + P. For cubic ax³ + bx² + cx + d: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a. Division algorithm: p(x) = g(x)·q(x) + r(x), deg r < deg g.

**Worked example.** Zeros of x² − 5x + 6? Sum = 5, product = 6 → zeros 2, 3. Check: −b/a = 5, c/a = 6. A quadratic with sum 3, product −2: x² − 3x − 2.

**Common errors**
- Forgetting the minus sign in −b/a.
- Writing x² + Sx + P instead of x² − Sx + P.
- Believing every polynomial has real zeros.

> **🧠 Mnemonic — Sum and product of zeros**
> **"Minus-B over A, C over A"**
> Sum — −b/a
> Product — c/a
> *Why it sticks:* b is "bad", so it is negated; c is "calm" and stays.

### 3 Pair of Linear Equations in Two Variables (9 marks)

**Definition.** Two equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 form a **pair of linear equations**; a solution is an (x, y) satisfying both.

**Key facts / Rules**
1. a₁/a₂ ≠ b₁/b₂ → intersecting lines, **unique solution**, consistent.
2. a₁/a₂ = b₁/b₂ = c₁/c₂ → coincident lines, **infinitely many** solutions, consistent.
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel lines, **no solution**, inconsistent.
4. Methods: graphical, substitution, elimination, cross-multiplication: x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁).
5. Equations reducible to linear form: substitute u = 1/x, v = 1/y.

**Worked example.** x + y = 5, x − y = 1. Add: 2x = 6, x = 3, y = 2. Word problem: two numbers sum 20, differ by 4 → x = 12, y = 8.

**Common errors**
- Mixing up the condition for parallel and coincident lines.
- Sign errors while subtracting equations.
- Not answering the word problem in its own units.

> **🧠 Mnemonic — Consistency of a pair**
> **"1-2-3: Cross, Coincide, Climb apart"**
> a₁/a₂ ≠ b₁/b₂ — lines Cross (one solution)
> all three ratios equal — Coincide (infinite)
> first two equal, third different — parallel, never meet (none)
> *Why it sticks:* number of equal ratios (0, 3, 2) gives lines that cross, coincide, stay apart.

### 4 Quadratic Equations (3 marks)

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its roots are values of x satisfying it.

**Key facts**
1. Solve by factorisation, completing the square or the quadratic formula.
2. **Discriminant D = b² − 4ac** decides the nature of roots.

**Rules**
- x = [−b ± √(b² − 4ac)] / 2a.
- D > 0: two distinct real roots; D = 0: two equal real roots (x = −b/2a); D < 0: no real roots.

**Worked example.** 2x² − 7x + 3 = 0: D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2. Check by factorising: (2x − 1)(x − 3).

**Common errors**
- Forgetting a = coefficient of x² when it is not 1.
- Writing √(b² − 4ac) without the ± .
- Keeping a rejected negative length or age as an answer.

> **🧠 Mnemonic — Nature of roots**
> **"Plus two, Zero one, Minus none"**
> D positive — two real roots
> D zero — one (equal) root
> D negative — none (real)
> *Why it sticks:* sign of D directly maps to the count.

### 5 Arithmetic Progressions (4 marks)

**Definition.** An **AP** is a list a, a + d, a + 2d, … where each term is obtained by adding a constant **common difference d**.

**Rules**
- nth term: aₙ = a + (n − 1)d.
- Sum of n terms: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), l = last term.
- d = aₙ₊₁ − aₙ. Also aₙ = Sₙ − Sₙ₋₁.
- Sum of first n natural numbers = n(n+1)/2.

**Worked example.** AP 2, 5, 8, …: a = 2, d = 3. a₁₀ = 2 + 9×3 = 29. S₁₀ = 10/2 (2 + 29) = 155.

**Common errors**
- Using n instead of (n − 1) in aₙ.
- Computing d as first − second.
- Using a formula with l when l is not the n-th term of the sum.

> **🧠 Mnemonic — AP formulas**
> **"a-n-d: a plus n-minus-one d"**
> aₙ = a + (n − 1)d; Sₙ = n/2 × (first + last)
> *Why it sticks:* sum is average of ends times count (Gauss's pairing).

---

## Unit III — Trigonometry (12 marks)

### 8 Introduction to Trigonometry (7 marks)

**Definition.** In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec, sec, cot are their reciprocals.

**Key facts / Rules**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Identities: sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
3. Complementary angles: sin(90° − θ) = cos θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.
4. Values table:

| ∠ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** If sin A = 3/5, then cos A = 4/5 (3-4-5 triangle) and tan A = 3/4. Prove (1 − cos²θ)·cosec²θ = 1: LHS = sin²θ × 1/sin²θ = 1.

**Common errors**
- Writing sin(A + B) = sin A + sin B.
- Using sec for 1/sin.
- Swapping 30° and 60° values.

> **🧠 Mnemonic — Ratios**
> **SOH-CAH-TOA**
> Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent
> *Why it sticks:* the standard pronounceable chant.

> **🧠 Mnemonic — sin table 0°–90°**
> **"0, 1, 2, 3, 4 under root over 2"**
> sin = √0/2, √1/2, √2/2, √3/2, √4/2 for 0°, 30°, 45°, 60°, 90°; cos is the same list reversed.
> *Why it sticks:* a single pattern gives every value.

### 9 Application of Trigonometry (5 marks)

**Definition.** The **angle of elevation** is the angle above the horizontal from the eye to an object above; the **angle of depression** is the angle below the horizontal to an object below. The **line of sight** joins the eye to the object.

**Key facts**
1. Angle of elevation from A to B equals angle of depression from B to A (alternate angles).
2. Heights/distances use tan most often: tan θ = height/horizontal distance.
3. Draw a figure, mark the right angle, label known data, pick the ratio linking known and unknown.

**Worked example.** A tower casts a 20 m shadow when the sun's elevation is 60°. Height = 20 tan 60° = 20√3 ≈ 34.6 m (√3 = 1.73).

**Common errors**
- Measuring angle of depression from the vertical.
- Adding eye-height incorrectly.
- Using calculator in degree/radian wrong mode.

> **🧠 Mnemonic — Elevation vs depression**
> **"Elevator up, Depress down"**
> Elevation — looking up from horizontal; Depression — looking down from horizontal
> *Why it sticks:* the elevator goes up.

---

## Unit IV — Coordinate Geometry (6 marks)

### 7 Coordinate Geometry (6 marks)

**Definition.** A point in the plane is located by an ordered pair (x, y), its distances from the y-axis and x-axis.

**Rules**
- Distance formula: d = √[(x₂ − x₁)² + (y₂ − y₁)²]; distance from origin = √(x² + y²).
- Section formula (internal ratio m:n): ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)).
- Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).
- Area of triangle = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|; area 0 means collinear.

**Worked example.** Distance between (2, 3) and (6, 6): √(16 + 9) = 5. Point dividing (1, 2) and (7, 8) in 1:2: ((1×7 + 2×1)/3, (1×8 + 2×2)/3) = (3, 4).

**Common errors**
- Putting m with x₁ instead of x₂ in the section formula.
- Forgetting the square root.
- Leaving a negative area.

> **🧠 Mnemonic — Section formula**
> **"m goes with the far point"**
> m (the ratio part near P1) multiplies the opposite point's coordinates x₂, y₂; n multiplies x₁, y₁.
> *Why it sticks:* the weights cross over: the larger share of m pulls the point toward the second point.

---

## Unit V — Geometry (16 marks)

### 6 Triangles (12 marks)

**Definition.** Two figures are **similar** if corresponding angles are equal and corresponding sides proportional.

**Key facts / Rules**
1. **Basic Proportionality (Thales) Theorem:** a line parallel to one side of a triangle divides the other two sides in the same ratio; the converse also holds.
2. Similarity criteria: **AAA (AA), SSS, SAS**.
3. Areas of similar triangles: ratio of areas = square of ratio of corresponding sides.
4. **Pythagoras:** in a right triangle, hypotenuse² = sum of squares of other two sides; the converse also holds.
5. Triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).

**Worked example.** In ΔABC, DE ∥ BC, AD = 2, DB = 3, AE = 4: AD/DB = AE/EC → EC = 6. For similar triangles with side ratio 2:3, area ratio = 4:9.

**Common errors**
- Writing area ratio as the side ratio.
- Matching vertices in the wrong order for similarity.
- Using Pythagoras on non-right triangles.

> **🧠 Mnemonic — Similarity tests**
> **"AAA, SSS, SAS"**
> Angle-Angle-Angle; Side-Side-Side (proportional); Side-Angle-Side (proportional, included angle equal)
> *Why it sticks:* three short sets of three letters.

### 10 Circles (4 marks)

**Definition.** A **tangent** is a line touching a circle at exactly one point (point of contact); a **secant** meets it at two points.

**Key facts**
1. Tangent at any point is perpendicular to the radius through the point of contact.
2. From an external point exactly two tangents can be drawn; they are equal in length.
3. There is one tangent at a point on the circle and none from an interior point.
4. Tangents from an external point subtend equal angles at the centre.

**Worked example.** OP = 5 cm from centre O to external point P, radius 3 cm: tangent length = √(25 − 9) = 4 cm.

**Common errors**
- Treating a secant as a tangent.
- Forgetting the 90° angle with the radius.
- Using diameter instead of radius.

> **🧠 Mnemonic — Tangent facts**
> **"Right-angle, Two-equal"**
> Tangent ⟂ radius; two tangents from an external point are equal.
> *Why it sticks:* a kite OAPB made by the two radii and tangents.

---

## Unit VI — Mensuration (12 marks)

### 11 Areas Related to Circles (4 marks)

**Rules**
- Circumference = 2πr; Area = πr².
- Sector (angle θ): arc length = θ/360 × 2πr; area = θ/360 × πr².
- Segment area = sector area − triangle area (minor segment).
- Use π = 22/7 unless stated.

**Worked example.** Sector of radius 14 cm, angle 90°: area = 90/360 × 22/7 × 14 × 14 = 154 cm². Arc = ¼ × 2 × 22/7 × 14 = 22 cm.

**Common errors**
- Using diameter as radius.
- Writing area in cm rather than cm².
- Subtracting wrongly in ring (annulus) = π(R² − r²).

> **🧠 Mnemonic — Sector**
> **"θ over 360 times the whole"**
> Take the fraction θ/360 of the full circle's circumference or area.
> *Why it sticks:* a slice is a fraction of the pizza.

### 12 Surface Areas and Volumes (8 marks)

**Rules**

| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cuboid | 2h(l+b) | 2(lb+bh+hl) | lbh |
| Cube | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r+h) | πr²h |
| Cone | πrl | πr(r+l) | ⅓πr²h |
| Sphere | 4πr² | 4πr² | 4/3 πr³ |
| Hemisphere | 2πr² | 3πr² | 2/3 πr³ |

l (slant height) = √(r² + h²). Frustum: V = ⅓πh(r₁² + r₂² + r₁r₂); CSA = πl(r₁ + r₂); TSA = πl(r₁+r₂) + πr₁² + πr₂²; l = √(h² + (r₁−r₂)²). Combination solids: add volumes/areas. Melting and recasting: volume is conserved.

**Worked example.** Cone r = 7, h = 24: l = 25; V = ⅓ × 22/7 × 49 × 24 = 1232 cm³; CSA = 22/7 × 7 × 25 = 550 cm².

**Common errors**
- Using h instead of l in CSA of cone.
- Adding surface areas of joined faces that are hidden.
- Mixing units.

> **🧠 Mnemonic — Cylinder : cone : sphere volumes**
> **"1 : 1/3 : 2/3 ... of the cylinder"**
> Cone = ⅓ cylinder; hemisphere = ⅔ cylinder (same r, h = r).
> *Why it sticks:* cone + hemisphere = cylinder (⅓ + ⅔ = 1).

---

## Unit VII — Statistics & Probability (12 marks)

### 13 Statistics (8 marks)

**Definition.** **Mean** = sum of observations / number; **median** = middle value; **mode** = most frequent value.

**Rules (grouped data)**
- Direct: x̄ = Σfx / Σf. Assumed mean: x̄ = a + Σfd / Σf. Step-deviation: x̄ = a + h × Σfu / Σf.
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h (l lower limit of modal class).
- Median = l + [(n/2 − cf)/f] × h (cf = cumulative frequency before median class).
- Empirical: Mode = 3 Median − 2 Mean.
- Ogive: less-than/more-than cumulative curves; intersection gives median.

**Worked example.** Marks 10, 20, 30 with f = 2, 5, 3: Σf = 10, Σfx = 20 + 100 + 90 = 210, mean = 21.

**Common errors**
- Using class limits instead of class marks in mean.
- Using n instead of n/2 for median.
- Not making classes continuous first.

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> "3 Med, 2 Mean" — Median is the 3, Mean is the 2.
> *Why it sticks:* the bigger multiplier 3 goes with Median, the smaller 2 with Mean (mean is pulled away from the mode).

### 14 Probability (4 marks)

**Definition.** **Probability** of event E: P(E) = number of favourable outcomes / total equally likely outcomes.

**Key facts**
1. 0 ≤ P(E) ≤ 1; sure event 1; impossible event 0.
2. P(E) + P(not E) = 1.
3. A pack has 52 cards: 4 suits × 13; 26 red; 12 face cards; 4 aces.
4. A die has 6 outcomes; two dice 36; two coins 4.

**Worked example.** Two dice, sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) = 5 → P = 5/36. Drawing a king from a pack: 4/52 = 1/13.

**Common errors**
- Counting (2,6) and (6,2) as one.
- Giving probability above 1.
- Forgetting "not E" complement.

> **🧠 Mnemonic — Probability range**
> **"Zero never, one sure"**
> P = 0 impossible; P = 1 certain; between is possible.
> *Why it sticks:* simple bounds.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM | Few-Small / Many-Large | HCF: common primes, smallest powers; LCM: all primes, largest |
| 2 | Zeros of quadratic | Minus-B over A, C over A | sum = −b/a, product = c/a |
| 3 | Pair of linear equations | Cross, Coincide, Climb apart | unique / infinite / none |
| 4 | Nature of roots | Plus two, Zero one, Minus none | D>0, =0, <0 |
| 5 | AP formulas | a plus n-minus-one d | aₙ, Sₙ |
| 6 | Trig ratios | SOH-CAH-TOA | sin, cos, tan definitions |
| 7 | Trig table | 0,1,2,3,4 under root over 2 | sin values for 0–90° |
| 8 | Elevation/depression | Elevator up, Depress down | angle above/below horizontal |
| 9 | Section formula | m goes with the far point | cross-multiplication |
| 10 | Similarity tests | AAA, SSS, SAS | criteria |
| 11 | Tangent facts | Right-angle, Two-equal | tangent ⟂ radius; equal tangents |
| 12 | Sector | θ over 360 times the whole | fraction of circle |
| 13 | Solid volumes | Cone ⅓, hemisphere ⅔ of cylinder | ⅓ + ⅔ = 1 |
| 14 | Empirical relation | Mode = 3 Median − 2 Mean | statistics |
| 15 | Probability range | Zero never, one sure | 0 ≤ P ≤ 1 |

---

## Sources
NBSE Blueprint of HSLC 2026 (via `../NL_Class-10.md` §3.4); NCERT Class X Mathematics (rationalised).
