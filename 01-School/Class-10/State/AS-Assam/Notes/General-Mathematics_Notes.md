---
notes_for: school|AS|Class-10
board: SEBA / ASSEB Division-I (HSLC)
level: Class 10 (Secondary / Board)
subject: General Mathematics
textbook: SEBA edition of NCERT Mathematics — Textbook for Class X
session: 2026-27
units_covered: 11
mnemonic_count: 18
last_written: 2026-10-07
---

# Assam HSLC Class 10 — General Mathematics: Complete Study Notes

*Based on the syllabus in `../AS_Class-10.md` · Textbook: SEBA edition of NCERT Mathematics, Class X*

## How to use these notes

Each syllabus unit is a `##` section and every named sub-topic has its own `###`. Mnemonics are marked 🧠 and collected in the Master List at the end.

> ⚠️ Unverified — the syllabus notes that SEBA retains some material (constructions, cross-multiplication) dropped by NCERT's rationalisation; confirm the live chapter list and marks weightage in the official HSLC PDF.

---

## Unit 1 — Real Numbers

### 1.1 Euclid's division lemma/algorithm

**Definition.** **Euclid's division lemma:** for positive integers a and b there exist unique integers q and r with a = bq + r, 0 ≤ r < b. The **algorithm** repeats this to find HCF(a, b).

**Key facts**
1. HCF(a, b) is the last non-zero divisor.
2. It also shows every odd integer is 4q+1 or 4q+3; every square is 3m or 3m+1.

**Worked example.** HCF(135, 225): 225 = 135×1 + 90; 135 = 90×1 + 45; 90 = 45×2 + 0. HCF = 45.

**Common errors.** Dividing the smaller by the larger first; stopping before remainder is 0.

> **🧠 Mnemonic — Division lemma**
> **"DQR"**
> D — Dividend = Divisor × Quotient + Remainder
> *Why it sticks:* a = bq + r reads "Dividend equals Divisor-Quotient plus Remainder".

### 1.2 Fundamental Theorem of Arithmetic

**Definition.** Every composite number can be expressed as a product of primes, and this factorisation is **unique** apart from the order of the primes.

**Key facts**
1. HCF = product of smallest powers of common primes.
2. LCM = product of greatest powers of all primes.
3. For two positive integers: HCF × LCM = a × b (not true for three numbers).

**Worked example.** 12 = 2²×3; 18 = 2×3². HCF = 2×3 = 6; LCM = 2²×3² = 36; 6×36 = 216 = 12×18. ✓

**Common errors.** Using HCF × LCM = product for three numbers.

> **🧠 Mnemonic — HCF vs LCM powers**
> **"HCF Has Few, LCM Looks Large"**
> HCF — Highest common factor takes the smallest powers (Few)
> LCM — takes the Largest powers of all primes
> *Why it sticks:* H-F pair, L-L pair.

### 1.3 Irrationality proofs

**Definition.** An **irrational number** cannot be written as p/q with integers p, q, q ≠ 0.

**Key facts**
1. √2, √3, √5 and, for prime p, √p are irrational.
2. Sum/difference/product/quotient of a non-zero rational and an irrational is irrational.
3. Method: proof by contradiction.

**Worked example (√2).** Assume √2 = p/q in lowest terms. Then 2q² = p², so 2 | p, p = 2m; so q² = 2m², 2 | q. Both divisible by 2 contradicts "lowest terms". Hence √2 is irrational.

**Common errors.** Forgetting the "coprime" assumption; asserting the sum of two irrationals is always irrational (√2 + (−√2) = 0).

### 1.4 Decimal expansions

**Definition.** A rational number p/q (lowest terms) has a **terminating** decimal iff the prime factorisation of q is 2ⁿ5ᵐ; otherwise it is **non-terminating repeating**.

**Key facts**
1. Irrational numbers have non-terminating non-repeating expansions.
2. 13/3125: 3125 = 5⁵ → terminating.

**Worked example.** 7/75: 75 = 3×5² has factor 3 → non-terminating repeating.

**Common errors.** Not reducing p/q to lowest terms first (e.g. 21/35 = 3/5 terminates).

> **🧠 Mnemonic — Terminating test**
> **"Two-Five Only"**
> Denominator in lowest terms must contain only 2s and 5s → terminates.
> *Why it sticks:* 2×5 = 10, base of our decimal system.

---

## Unit 2 — Polynomials

### 2.1 Zeroes and coefficients

**Definition.** A **zero** of p(x) is a value k with p(k) = 0; geometrically where the graph meets the x-axis. A polynomial of degree n has at most n zeroes.

**Rules** (for α, β zeroes)
- Quadratic ax²+bx+c: α+β = −b/a; αβ = c/a.
- Cubic ax³+bx²+cx+d: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a.
- Quadratic with sum S and product P: x² − Sx + P.

**Worked example.** x² − 5x + 6: sum = 5, product = 6 → zeroes 2, 3.

**Common errors.** Sign of −b/a; writing x² + Sx + P.

> **🧠 Mnemonic — Sum and product of roots**
> **"Minus b over a, c over a"**
> Sum = −b/a; Product = c/a
> *Why it sticks:* "b is minus, c is plain" — a-ways in the denominator.

### 2.2 Division algorithm for polynomials

**Definition.** For polynomials p(x), g(x) with g(x) ≠ 0 there exist q(x), r(x) with p(x) = g(x)·q(x) + r(x), where r(x) = 0 or deg r < deg g.

**Worked example.** Divide x³ − 3x² + 5x − 3 by x² − 2: quotient x − 3, remainder 7x − 9. (x³ ÷ x² = x; subtract x³ − 2x leaves −3x²+7x−3; −3x² ÷ x² = −3; subtract −3x²+6 leaves 7x−9.)

**Common errors.** Not arranging in descending powers; leaving gaps without 0 coefficients.

---

## Unit 3 — Pair of Linear Equations in Two Variables

### 3.1 Graphical and algebraic solutions (substitution, elimination, cross-multiplication)

**Definition.** For a₁x+b₁y+c₁=0, a₂x+b₂y+c₂=0:

| Condition | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersect | unique (consistent) |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none (inconsistent) |

**Rules.** Cross-multiplication: x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁).

**Worked example (elimination).** x+y=5, x−y=1. Add: 2x=6, x=3; y=2.

**Common errors.** Sign slips in the cross-multiplication denominators; reading "no solution" when a₁/a₂≠b₁/b₂.

> **🧠 Mnemonic — Nature of solutions**
> **"Different = Join, Double = Same, Triple-but-last = Never"**
> a/a ≠ b/b → meet (1 solution); all three ratios equal → coincide (∞); first two equal, third differs → parallel (none)
> *Why it sticks:* only the last ratio "breaks" the match for parallel lines.

### 3.2 Reducible equations

**Definition.** Equations not linear in x, y but linear in 1/x, 1/y, which become linear by substitution p = 1/x, q = 1/y.

**Worked example.** 2/x + 3/y = 13, 5/x − 4/y = −2. Put p=1/x, q=1/y: 2p+3q=13, 5p−4q=−2. Solve: p=2, q=3 → x=½, y=⅓.

**Common errors.** Forgetting to convert back to x, y.

### 3.3 Applications

**Key facts.** Typical types: numbers/digits, ages, fractions, speed (upstream/downstream), geometry, money.

**Worked example.** Two-digit number: sum of digits 9; reversing adds 27 to it. Let digits x (tens), y: x+y=9; (10y+x) − (10x+y)=27 → y−x=3. y=6, x=3 → 36.

**Common errors.** Reversing digit values wrongly; not stating the answer with units.

---

## Unit 4 — Quadratic Equations

### 4.1 Factorisation

**Definition.** A **quadratic equation** is ax²+bx+c=0, a≠0. Split the middle term into two numbers with product ac and sum b.

**Worked example.** 2x²−5x+3=0: ac=6; numbers −2, −3 → 2x²−2x−3x+3 = 2x(x−1)−3(x−1) = (2x−3)(x−1) → x=3/2, 1.

**Common errors.** Dividing both sides by an expression containing x (loses a root).

### 4.2 Quadratic formula

**Rules.** x = (−b ± √(b²−4ac)) / 2a, derived by completing the square.

**Worked example.** x²−7x+3=0: D=49−12=37; x=(7±√37)/2.

**Common errors.** Forgetting "−" in front of b when b is negative; √ applied only to 4ac.

> **🧠 Mnemonic — Quadratic formula song**
> **"x equals negative b, plus or minus the square root, of b-squared minus four a c, all over two a"**
> *Why it sticks:* sung to "Pop Goes the Weasel", it is a classic.

### 4.3 Nature of roots

**Rules.** Discriminant D = b²−4ac.

| D | Roots |
|---|---|
| > 0 | two distinct real |
| = 0 | two equal real (−b/2a) |
| < 0 | no real roots |

**Worked example.** 3x²−4√3x+4=0: D=48−48=0 → equal roots x=2/√3.

**Common errors.** Calling D<0 "no roots" instead of "no real roots".

> **🧠 Mnemonic — Discriminant cases**
> **"Positive Pair, Zero Same, Negative None"**
> D>0: two different real; D=0: equal; D<0: no real.
> *Why it sticks:* P-Z-N reads in the order of the number line.

### 4.4 Applications

**Worked example.** Product of two consecutive positive integers is 306. x(x+1)=306 → x²+x−306=0 → (x+18)(x−17)=0; x=17 (reject −18). Numbers 17, 18.

**Common errors.** Not rejecting negative lengths/ages.

---

## Unit 5 — Arithmetic Progressions

### 5.1 nth term

**Definition.** An **AP** is a sequence in which each term is obtained by adding a fixed **common difference d**.

**Rules.** aₙ = a + (n−1)d; d = aₙ₊₁ − aₙ. Three numbers in AP: a−d, a, a+d.

**Worked example.** 30th term of 10, 7, 4…: a=10, d=−3; a₃₀ = 10+29(−3) = −77.

**Common errors.** Using n instead of (n−1); wrong sign of d.

### 5.2 Sum of first n terms

**Rules.** Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l), where l = last term. aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of first 22 terms of 8, 3, −2…: a=8, d=−5; S = 11[16 − 105] = −979.

**Common errors.** Forgetting n/2; confusing n with last term value.

> **🧠 Mnemonic — AP sum**
> **"Half-n times first-plus-last"**
> Sₙ = (n/2)(a + l) — "average of ends times count".
> *Why it sticks:* Gauss's trick: pair terms from both ends.

### 5.3 Applications

**Worked example.** Salary starts ₹5000 and rises ₹200 yearly. Salary in 10th year = 5000+9×200 = ₹6800.

**Common errors.** Mixing "year number" and "increments" (n vs n−1).

---

## Unit 6 — Triangles

### 6.1 Similarity criteria

**Definition.** Two triangles are **similar** if corresponding angles are equal and corresponding sides proportional.

**Key facts**
1. **AAA (AA)**, **SSS** (sides proportional), **SAS** (one angle equal, including sides proportional).
2. **BPT (Thales):** a line parallel to one side divides the other two sides in the same ratio; converse holds.

**Worked example.** DE ∥ BC, AD=2, DB=3, AE=4 → AD/DB = AE/EC → EC = 6.

**Common errors.** Matching vertices in the wrong order; using "SSA" as a criterion.

> **🧠 Mnemonic — Similarity tests**
> **"AA-SSS-SAS"**
> AA, SSS, SAS — then remember RHS/SSA is not a test.
> *Why it sticks:* three letters only, the same as congruence minus ASA/RHS.

### 6.2 Areas of similar triangles

**Rules.** Ratio of areas = (ratio of corresponding sides)² = (ratio of altitudes)² = (ratio of medians)².

**Worked example.** Sides 3 cm and 5 cm corresponding → area ratio 9:25.

**Common errors.** Forgetting to square.

### 6.3 Pythagoras theorem and converse

**Definition.** In a right triangle, hypotenuse² = sum of squares of the other two sides. **Converse:** if c² = a²+b², the angle opposite c is 90°.

**Worked example.** 6, 8, 10: 36+64=100 ✓ right triangle.

**Common errors.** Applying theorem with the hypotenuse not as the longest side.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> Common integer right-triangle triples (and their multiples).
> *Why it sticks:* chant it as a phone number.

---

## Unit 7 — Coordinate Geometry

### 7.1 Distance formula

**Rules.** d = √[(x₂−x₁)² + (y₂−y₁)²]. Distance of P(x, y) from origin = √(x²+y²).

**Worked example.** A(2, 3), B(4, 1): d = √(4+4) = 2√2.

**Common errors.** Not squaring negatives properly; forgetting final root.

### 7.2 Section formula

**Rules.** Internal division in ratio m:n: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)). Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).

**Worked example.** Point dividing (4, −3) and (8, 5) in 3:1: x=(24+4)/4=7, y=(15−3)/4=3 → (7, 3).

**Common errors.** Swapping m and n (m multiplies the second point's coordinates).

> **🧠 Mnemonic — Section formula**
> **"m goes with the far end"**
> m attaches to (x₂, y₂); n attaches to (x₁, y₁).
> *Why it sticks:* m:n ratio is measured from the first point, so the "m" side is farther.

### 7.3 Area of triangle

**Rules.** Area = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|. Three points are collinear iff area = 0.

**Worked example.** (1,−1), (−4,6), (−3,−5): ½|1(11)+(−4)(−4)+(−3)(−7)| = ½|11+16+21| = 24.

**Common errors.** Dropping the modulus; arithmetic sign errors.

---

## Unit 8 — Introduction to Trigonometry & Applications

### 8.1 Ratios

**Definition.** In a right triangle with acute angle θ: sin θ = opp/hyp, cos θ = adj/hyp, tan θ = opp/adj; cosec, sec, cot are reciprocals.

**Key facts.**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | ½ | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | ½ | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Worked example.** If tan A = 3/4: hyp = 5, sin A = 3/5, cos A = 4/5.

**Common errors.** Mixing opposite/adjacent relative to the angle.

> **🧠 Mnemonic — Trig ratios**
> **"SOH-CAH-TOA"**
> S = Opposite/Hypotenuse; C = Adjacent/Hypotenuse; T = Opposite/Adjacent
> *Why it sticks:* standard worldwide.

> **🧠 Mnemonic — sin values table**
> **"0, 1, 2, 3, 4 each divided by 4, then square-rooted"**
> sin: √0/2, √1/2, √2/2, √3/2, √4/2 → 0, ½, 1/√2, √3/2, 1; cos is the same list reversed.
> *Why it sticks:* one pattern fills the whole table.

### 8.2 Identities

**Rules.** sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1: = sec²A · cos²A = 1.

**Common errors.** Writing sin²θ as sin θ²; cancelling terms across a sum.

### 8.3 Complementary angles; heights and distances

**Rules.** sin(90°−θ) = cos θ; tan(90°−θ) = cot θ; sec(90°−θ) = cosec θ.
**Heights and distances:** angle of elevation (looking up from horizontal) and depression (looking down) are equal to the alternate angle at the base; use tan = height/distance.

**Worked example.** A tower's shadow is 10√3 m when the sun's elevation is 30°; height = 10√3 × tan30° = 10 m.

**Common errors.** Drawing the angle at the wrong vertex; using elevation as the angle with the vertical.

> **🧠 Mnemonic — Co-ratios swap**
> **"Co-" means complement**
> sin ↔ cos, tan ↔ cot, sec ↔ cosec at (90° − θ).
> *Why it sticks:* the "co" in "cosine" literally means "of the complement".

---

## Unit 9 — Circles & Constructions

### 9.1 Tangents to a circle

**Definition.** A **tangent** touches the circle at exactly one point (point of contact).

**Key facts**
1. Tangent ⟂ radius at the point of contact.
2. Two tangents from an external point are equal in length.
3. From the external point, the centre lies on the bisector of the angle between the tangents.

**Worked example.** OP = 25 cm, radius 7 cm; tangent length = √(625−49) = 24 cm.

**Common errors.** Treating the tangent as meeting the radius at an angle other than 90°.

> **🧠 Mnemonic — Tangent facts**
> **"T-R-E"**
> Tangent perpendicular to Radius; Equal tangents from an external point.
> *Why it sticks:* three letters = two core theorems.

### 9.2 Division of a line segment, tangent constructions

**Key facts**
1. **Dividing AB in m:n:** draw ray AX at an acute angle, mark m+n equal arcs, join the (m+n)th point to B, draw a parallel from the m-th point.
2. **Tangent from an external point:** join P to centre O, bisect OP at M, draw a circle centre M radius MO; it cuts the circle at the points of tangency.
3. **Triangle similar to a given one with ratio m/n:** use the same ray-division method.

**Common errors.** Not measuring equal arcs; wrong point joined.

> ⚠️ Unverified — construction items are retained by SEBA per the parent syllabus; check the board PDF for which exact constructions are examinable.

---

## Unit 10 — Areas Related to Circles; Surface Areas & Volumes

### 10.1 Sector and segment areas

**Rules.** Area of sector = (θ/360°)πr²; arc length = (θ/360°)2πr. Area of segment = area of sector − area of triangle (minor segment).

**Worked example.** r = 14 cm, θ = 60°: sector = (1/6)×(22/7)×196 = 308/3 ≈ 102.67 cm².

**Common errors.** Using radians; confusing sector with segment.

### 10.2 Combinations of solids

**Rules.** Total surface area of combined solid = sum of the *exposed* curved/lateral areas only. Volume = sum of volumes.

**Worked example.** Toy: cone (r = 3.5, h = 15.5) on a hemisphere (r = 3.5). Volume = ⅓πr²h + ⅔πr³; CSA adds only cone slant + hemisphere curved.

**Common errors.** Adding the hidden joining faces.

### 10.3 Conversion of solids

**Key facts.** Melting/recasting preserves **volume**. Number of small solids = V(large)/V(small).

**Worked example.** Sphere radius 3 cm melted into cylinder radius 1 cm → 4/3π·27 = π·1·h → h = 36 cm.

**Common errors.** Equating surface areas instead of volumes.

### 10.4 Frustum

**Rules.** Frustum with radii r₁, r₂, height h, slant l: V = (πh/3)(r₁² + r₂² + r₁r₂); CSA = πl(r₁+r₂); TSA = πl(r₁+r₂) + πr₁² + πr₂²; l = √(h² + (r₁−r₂)²).

**Worked example.** r₁=8, r₂=2, h=8: V = (π·8/3)(64+4+16) = 224π cm³.

**Common errors.** Forgetting ⅓; using h in place of l for CSA.

> **🧠 Mnemonic — Cone/cylinder/sphere volumes**
> **"Cone is a third; sphere is four-thirds pi r cubed"**
> Cylinder πr²h; cone ⅓πr²h; sphere 4/3 πr³; hemisphere 2/3 πr³.
> *Why it sticks:* a cone holds 1/3 of its cylinder.

---

## Unit 11 — Statistics & Probability

### 11.1 Mean, median, mode of grouped data

**Rules.**
- Mean: x̄ = Σfx / Σf (direct); assumed mean: x̄ = a + Σfd/Σf; step deviation: x̄ = a + h·Σfu/Σf.
- Median = l + [(n/2 − cf)/f]·h.
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)]·h.
- Empirical: Mode = 3 Median − 2 Mean.

**Worked example.** Classes 0–10,10–20,20–30 with f = 5, 8, 7; midpoints 5,15,25: Σfx = 25+120+175 = 320; Σf=20; mean = 16.

**Common errors.** Using class limits instead of midpoints; using wrong cf (must be the one before the median class).

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median minus 2 Mean"**
> "Mo-3-Me-2-Mean".
> *Why it sticks:* 3 for the middle, 2 for mean.

### 11.2 Ogives

**Definition.** An **ogive** is a cumulative frequency curve. **Less-than ogive** plots upper limits vs cumulative frequency; **more-than ogive** plots lower limits.

**Key facts.** The x-coordinate of the intersection of both ogives = median.

**Common errors.** Plotting at midpoints; wrong axes.

### 11.3 Classical probability

**Definition.** P(E) = number of favourable outcomes / total equally likely outcomes. 0 ≤ P(E) ≤ 1; P(E) + P(not E) = 1.

**Worked example.** Two dice sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) → 5/36.

**Common errors.** Treating outcomes as unequally likely (e.g. sum of dice values); forgetting ordered pairs.

> **🧠 Mnemonic — Cards in a deck**
> **"52 = 4 suits × 13; 26 red, 26 black; 12 face cards"**
> Face cards: J, Q, K × 4 suits = 12.
> *Why it sticks:* 13 cards per suit = Ace + 9 numbers + 3 faces.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Division lemma | DQR | Dividend = Divisor×Quotient + Remainder |
| 2 | HCF vs LCM | HCF Has Few, LCM Looks Large | HCF smallest powers; LCM largest |
| 3 | Terminating decimals | Two-Five Only | denominator only 2s and 5s |
| 4 | Roots sum/product | Minus b over a, c over a | −b/a, c/a |
| 5 | Linear pair nature | Different/Double/Triple | ratio conditions |
| 6 | Quadratic formula | song | x = (−b ± √D)/2a |
| 7 | Nature of roots | Positive Pair, Zero Same, Negative None | D>0, =0, <0 |
| 8 | AP sum | Half-n times first-plus-last | n/2 (a+l) |
| 9 | Similarity tests | A-S-S | AA, SSS, SAS |
| 10 | Pythagorean triples | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | integer triples |
| 11 | Section formula | m goes with far end | m with (x₂,y₂) |
| 12 | Trig ratios | SOH-CAH-TOA | O/H, A/H, O/A |
| 13 | Trig table | 0–4 over 4 square-rooted | sin values |
| 14 | Complement ratios | Co- means complement | sin↔cos etc. |
| 15 | Tangent facts | T-R-E | ⟂ radius; equal tangents |
| 16 | Solid volumes | Cone is a third… | ⅓πr²h; 4/3πr³ |
| 17 | Empirical relation | Mode = 3 Median − 2 Mean | |
| 18 | Cards | 52 = 4×13 | 12 face cards |

---

## Sources
- SEBA edition of NCERT Mathematics, Class X (ncert.nic.in, site.sebaonline.org)
- Parent syllabus: `01-School/Class-10/State/AS-Assam/AS_Class-10.md`
