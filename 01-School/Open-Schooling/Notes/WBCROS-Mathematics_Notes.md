---
notes_for: open|WBCROS
board: WBCROS
level: Madhyamik (Class 10 equivalent, Open)
subject: Mathematics
textbook: WBCROS self-learning material; content follows WBBSE Madhyamik Mathematics
session: 2025-26 / 2026-27
mnemonic_count: 26
last_written: 2026-10-21
---

# WBCROS Madhyamik — Mathematics: Complete Study Notes

*Based on the syllabus in `../WBCROS.md` §3.3 · Content follows WBBSE Madhyamik Mathematics*

## How to use these notes

Each content area is a `##` section and each listed sub-topic has its own `###` heading, in syllabus order. Every sub-topic gives definition, key facts, rules, a worked example, common errors and (where there is a list) a 🧠 mnemonic. All mnemonics are collected at the end.

> ⚠️ Unverified — whether WBCROS retains the WBBSE 90 theory + 10 internal-assessment split for Mathematics at Madhyamik. WBBSE publishes that split; WBCROS is described as reducing internal/practical components for open learners. Not confirmed either way.

---

## Area 1 — Arithmetic

### 1.1 Simple interest

**Definition.** **Simple interest (SI)** is interest calculated on the original principal only, for the whole period.

**Key facts**
1. P = principal, r = rate per cent per annum, n = time in years, A = amount.
2. Amount A = P + SI.

**Rules**
- SI = P × r × n / 100
- A = P(1 + rn/100)

**Worked example.** Find SI and amount on Rs 5,000 at 8% p.a. for 3 years.
SI = 5000 × 8 × 3 / 100 = Rs 1,200. A = 5000 + 1200 = Rs 6,200.

**Common errors**
- Using months as years: convert 6 months to 1/2 year.
- Forgetting to add SI to P when the amount is asked.

> **🧠 Mnemonic — SI formula**
> **PRN by 100**
> P — Principal, R — Rate, N — Number of years, divided by 100.
> *Why it sticks:* "Prn" is said as one word and the 100 always sits underneath.

### 1.2 Compound interest

**Definition.** **Compound interest (CI)** is interest calculated on the principal plus the interest already earned, so interest earns interest each period.

**Key facts**
1. CI = A − P.
2. If interest is compounded half-yearly, rate is halved and periods doubled.
3. For the same P, r, n (n > 1 year), CI > SI.

**Rules**
- A = P(1 + r/100)^n
- Half-yearly: A = P(1 + r/200)^(2n)
- For 2 years, CI − SI = P(r/100)^2

**Worked example.** CI on Rs 10,000 at 10% p.a. for 2 years.
A = 10000 × (1.1)^2 = 10000 × 1.21 = 12,100. CI = 12,100 − 10,000 = Rs 2,100.
(SI would be Rs 2,000; difference Rs 100 = 10000 × (0.1)^2 ✓.)

**Common errors**
- Writing the answer A and forgetting to subtract P for CI.
- Not halving the rate for half-yearly compounding.
- Multiplying P × (1 + r/100) × n instead of raising to the power n.

> **🧠 Mnemonic — compound interest vs simple**
> **"CI = Amount minus Principal"**
> Compute the Amount with the power, then take Principal away.
> *Why it sticks:* the "A" in the formula hides the P that you must remove.

### 1.3 Instalments

**Definition.** An **instalment** is a fixed payment made at regular intervals to clear a debt along with its interest.

**Key facts**
1. Two common types: equal annual instalments with simple interest, and with compound interest.
2. Each instalment pays part of the debt plus interest on what remains unpaid.

**Rules**
- Equal annual instalments x, simple interest, n years: sum of money repaid = nx + interest on earlier instalments; equate to the value of debt with SI.
- With compound interest for 2 years: P = x/(1 + r/100) + x/(1 + r/100)^2 (present-value form).

**Worked example.** A loan is repaid in 2 equal yearly instalments of x at 10% CI. Present value = x/1.1 + x/1.21 = x(1.1 + 1)/1.21 = 2.1x/1.21. If loan = Rs 4,200, x = 4200 × 1.21 / 2.1 = Rs 2,420.

**Common errors**
- Charging interest on the instalment already paid.
- Mixing present-value and future-value forms in one equation.

> **🧠 Mnemonic — steps for an instalment sum**
> **"Debt = Discounted Payments"**
> Bring every instalment back to today (divide by (1 + r/100)^t) and add; equal to the loan.
> *Why it sticks:* money later is worth less now, so divide.

### 1.4 Ratio and proportion

**Definition.** A **ratio** a : b compares two like quantities (a/b). A **proportion** states that two ratios are equal: a : b = c : d.

**Key facts**
1. In a : b = c : d, a and d are **extremes**; b and c are **means**.
2. Continued proportion: a : b = b : c, so b is the mean proportional, b^2 = ac.
3. If a/b = c/d = k, then a = bk, c = dk.

**Rules**
- Product of extremes = product of means: ad = bc.
- Invertendo: b/a = d/c. Alternendo: a/c = b/d. Componendo: (a + b)/b = (c + d)/d. Dividendo: (a − b)/b = (c − d)/d. Componendo-dividendo: (a + b)/(a − b) = (c + d)/(c − d).

**Worked example.** If a : b = 3 : 2, find (a + b) : (a − b).
By componendo–dividendo, (a+b)/(a−b) = (3+2)/(3−2) = 5 : 1.

**Common errors**
- Using componendo–dividendo without checking the signs (a − b can be negative).
- Comparing quantities of unlike units.

> **🧠 Mnemonic — the six ratio-operations**
> **"I A C D CD"**: Invertendo, Alternendo, Componendo, Dividendo, Componendo-Dividendo.
> I — flip both sides; A — swap the means; C — add denominator to numerator; D — subtract; CD — do both and divide.
> *Why it sticks:* say "I-A-C-D-CD" like a short roll call.

### 1.5 Partnership

**Definition.** A **partnership** is a business in which two or more persons invest capital and share the profit or loss in a fixed way.

**Key facts**
1. Profit is shared in the ratio of capital × time (investment-months).
2. If time is equal, profit ratio = capital ratio. If capital is equal, profit ratio = time ratio.

**Rules**
- Share of partner = (capital × time of partner / total of all capital × time) × total profit.

**Worked example.** A invests Rs 6,000 for 12 months, B invests Rs 8,000 for 6 months; profit Rs 4,200.
Ratio = 6000×12 : 8000×6 = 72000 : 48000 = 3 : 2. A gets 4200 × 3/5 = Rs 2,520; B gets Rs 1,680.

**Common errors**
- Dividing the profit by capital alone when times differ.
- Mixing years and months across partners.

> **🧠 Mnemonic — partnership share**
> **"Money × Months"**
> Multiply each investor's money by months invested before taking the ratio.
> *Why it sticks:* two M's together, like two partners.

---

## Area 2 — Algebra

### 2.1 Quadratic equations

**Definition.** A **quadratic equation** in x is ax^2 + bx + c = 0 with a ≠ 0. Its solutions are called **roots**.

**Key facts**
1. A quadratic has at most two roots.
2. Discriminant D = b^2 − 4ac decides the nature of roots.
3. Sum of roots = −b/a; product of roots = c/a.

**Rules**
- Formula (Sridhar Acharya): x = [−b ± √(b^2 − 4ac)] / 2a
- D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: no real roots. D a perfect square (a, b, c rational): roots rational.

**Worked example.** Solve 2x^2 − 7x + 3 = 0.
D = 49 − 24 = 25. x = (7 ± 5)/4 → x = 3 or x = 1/2.

**Common errors**
- Sign slip in −b when b is negative (−(−7) = +7).
- Forgetting a ≠ 0 or dividing through before checking the form.
- Writing only one root.

> **🧠 Mnemonic — the quadratic formula**
> **"x equals minus b, plus or minus the square root of b-squared minus four a c, all over two a."**
> Sing it to the tune of "Pop Goes the Weasel".
> *Why it sticks:* the tune carries the order of the terms.

### 2.2 Simultaneous equations

**Definition.** **Simultaneous linear equations** are two equations in two unknowns, a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0, solved for values of x and y satisfying both.

**Key facts**
1. a1/a2 ≠ b1/b2: unique solution. a1/a2 = b1/b2 = c1/c2: infinitely many. a1/a2 = b1/b2 ≠ c1/c2: no solution.
2. Methods: substitution, elimination, cross-multiplication.

**Rules**
- Cross-multiplication: x/(b1c2 − b2c1) = y/(c1a2 − c2a1) = 1/(a1b2 − a2b1).

**Worked example.** Solve x + y = 7 and x − y = 1. Add: 2x = 8, x = 4; y = 3. Check 4 + 3 = 7 ✓, 4 − 3 = 1 ✓.

**Common errors**
- Subtracting only one term when eliminating.
- Not substituting back to check.

> **🧠 Mnemonic — solution types by ratios**
> **"Same-Same-Same, Same-Same-Diff, Diff"**
> All three ratios equal: infinite; first two equal, third different: none; first two different: one solution.
> *Why it sticks:* count how many ratios are "same".

### 2.3 Indices

**Definition.** In a^n, a is the **base** and n the **index (exponent)**: a multiplied by itself n times.

**Key facts**
1. a^0 = 1 (a ≠ 0). a^(−n) = 1/a^n. a^(1/n) = nth root of a.

**Rules (laws of indices)**
- a^m × a^n = a^(m+n)
- a^m ÷ a^n = a^(m−n)
- (a^m)^n = a^(mn)
- (ab)^n = a^n b^n; (a/b)^n = a^n/b^n
- If a^x = a^y with a ≠ 0, ±1 then x = y.

**Worked example.** Simplify (2^3 × 2^4) / 2^5 = 2^(7−5) = 2^2 = 4.

**Common errors**
- Adding bases: 2^3 × 3^3 is 6^3, not 5^6.
- Treating a^m + a^n as a^(m+n).

> **🧠 Mnemonic — laws of indices**
> **"Multiply — Add, Divide — Subtract, Power — Multiply"**
> *Why it sticks:* the operation on the base is "one level down" in the index.

### 2.4 Surds

**Definition.** A **surd** is an irrational root of a rational number, like √2 or ∛5, which cannot be written as a fraction.

**Key facts**
1. √2, √3, √5 are surds; √4 is not.
2. Conjugate of a + √b is a − √b; product = a^2 − b (rational).
3. Rationalising removes the surd from a denominator.

**Rules**
- √a × √b = √(ab); √a / √b = √(a/b)
- 1/(a + √b) = (a − √b)/(a^2 − b)

**Worked example.** Rationalise 1/(3 + √2): multiply by (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7.

**Common errors**
- √a + √b ≠ √(a + b).
- Leaving the denominator irrational.

> **🧠 Mnemonic — rationalising**
> **"Flip the sign in the middle"**
> Use the conjugate (change + to −) to make the denominator rational.
> *Why it sticks:* (a + b)(a − b) removes the cross terms.

### 2.5 Variation

**Definition.** **Variation** describes how quantities change together. **Direct variation:** x ∝ y means x = ky. **Inverse variation:** x ∝ 1/y means xy = k. **Joint variation:** x ∝ yz means x = kyz.

**Key facts**
1. k is the constant of variation.
2. Direct: ratio constant. Inverse: product constant.

**Rules**
- Direct: x1/y1 = x2/y2. Inverse: x1y1 = x2y2.

**Worked example.** x ∝ 1/y, x = 6 when y = 4. Then k = 24. For y = 8, x = 24/8 = 3.

**Common errors**
- Confusing direct and inverse for "more men, less days".
- Forgetting to find k first.

> **🧠 Mnemonic — direct vs inverse**
> **"Direct — Divide (ratio), Inverse — Increase product (multiply)"**
> Direct: x/y constant. Inverse: x × y constant.
> *Why it sticks:* D with Divide, I with "In-the-product".

### 2.6 Logarithms

**Definition.** If a^x = N (a > 0, a ≠ 1), then x is the **logarithm** of N to base a: log_a N = x.

**Key facts**
1. log_a 1 = 0; log_a a = 1.
2. Common base is 10; logs of negatives and zero are undefined.

**Rules**
- log(mn) = log m + log n
- log(m/n) = log m − log n
- log(m^p) = p log m
- Change of base: log_a b = log_c b / log_c a

**Worked example.** Evaluate log 8 + log 125 (base 10) = log(1000) = 3.

**Common errors**
- log(m + n) ≠ log m + log n.
- Applying a log law without matching bases.

> **🧠 Mnemonic — log laws**
> **"Product → Plus, Quotient → Minus, Power → Pull down"**
> *Why it sticks:* each operation drops to a simpler one.

---

## Area 3 — Geometry

### 3.1 Theorems on circles

**Definition.** A **circle** is the locus of points at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points of the circle; an **arc** is a part of the circle.

**Key facts**
1. The perpendicular from the centre to a chord bisects the chord (and its converse).
2. Equal chords are equidistant from the centre.
3. The angle at the centre is double the angle at the circumference on the same arc.
4. Angles in the same segment are equal; the angle in a semicircle is 90°.
5. Opposite angles of a cyclic quadrilateral are supplementary.
6. A tangent is perpendicular to the radius at the point of contact; tangents from an external point are equal.
7. Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.

**Rules**
- Tangent–secant: PT^2 = PA × PB (T point of contact, PAB secant).

**Worked example.** In a cyclic quadrilateral ABCD, angle A = 100°. Then angle C = 180° − 100° = 80°.

**Common errors**
- Using the centre-angle theorem for angles not on the same arc.
- Assuming a quadrilateral is cyclic without proof.

> **🧠 Mnemonic — circle theorems**
> **CASC**
> C — Centre angle is double the circumference angle
> A — Angle in a semicircle is 90°
> S — Same-segment angles are equal
> C — Cyclic quadrilateral: opposite angles sum to 180°
> *Why it sticks:* four letters, four most-used results.

### 3.2 Similarity

**Definition.** Two figures are **similar** if they have the same shape: corresponding angles equal and corresponding sides in the same ratio.

**Key facts**
1. Triangle similarity tests: AAA (equiangular), SAS (one equal angle, including sides proportional), SSS (all sides proportional).
2. Basic proportionality (Thales): a line parallel to one side divides the other two sides in the same ratio.
3. Areas of similar triangles are in the ratio of the squares of corresponding sides.

**Rules**
- DE ∥ BC in triangle ABC: AD/DB = AE/EC.
- Area ratio = (side ratio)^2.

**Worked example.** Triangles with sides in ratio 2 : 3. Area ratio = 4 : 9.

**Common errors**
- Taking area ratio equal to the side ratio.
- Matching vertices in the wrong order.

> **🧠 Mnemonic — similarity tests**
> **"AAA, SAS, SSS"** (similarity needs ratios, not equal lengths).
> *Why it sticks:* similarity compares ratios, not lengths.

### 3.3 Pythagoras theorem

**Definition.** In a right-angled triangle, the square on the **hypotenuse** equals the sum of the squares on the other two sides.

**Key facts**
1. The hypotenuse is opposite the right angle and is the longest side.
2. Converse: if a^2 + b^2 = c^2, the triangle is right-angled.
3. Pythagorean triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).

**Rules**
- c^2 = a^2 + b^2.

**Worked example.** Right triangle with legs 6 and 8: c^2 = 36 + 64 = 100, c = 10.

**Common errors**
- Applying the theorem to a non-right triangle.
- Forgetting to take the square root at the end.

> **🧠 Mnemonic — triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"** — recite as a phone number.
> *Why it sticks:* the numbers grow in a steady pattern.

### 3.4 Constructions

**Definition.** A **construction** draws a figure using only a ruler and compass.

**Key facts**
1. Commonly examined constructions: circumcircle of a triangle, incircle of a triangle, tangent to a circle from an external point.
2. The circumcentre lies at the intersection of perpendicular bisectors; the incentre at the intersection of angle bisectors.

**Rules**
- Circumcircle: draw perpendicular bisectors of two sides; their meeting point is the centre, radius = distance to any vertex.
- Incircle: bisect two angles; the foot of the perpendicular from the incentre to a side gives the radius.

**Worked example.** Tangent from P to a circle with centre O: join OP, find its midpoint M, draw a circle with centre M and radius MO; it meets the given circle at T; PT is the tangent (angle in a semicircle is 90°).

**Common errors**
- Erasing construction arcs (examiners want visible arcs).
- Confusing circumcentre with incentre.

> **🧠 Mnemonic — centres of a triangle**
> **"Circum = Perpendicular, In = bIsector"**
> Circumcentre from perpendicular bisectors; incentre from angle bisectors.
> *Why it sticks:* "P" for the perpendicular; "I" appears in "bisector" and "in".

> ⚠️ Unverified — the exact list of constructions in the current WBBSE syllabus (the WBCROS note names only "constructions"). Items above are the commonly examined ones.

---

## Area 4 — Trigonometry

### 4.1 Trigonometric ratios

**Definition.** In a right triangle, for an acute angle θ: **sin θ** = opposite/hypotenuse, **cos θ** = adjacent/hypotenuse, **tan θ** = opposite/adjacent; cosec, sec, cot are their reciprocals.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Rules**
- sin^2 θ + cos^2 θ = 1; 1 + tan^2 θ = sec^2 θ; 1 + cot^2 θ = cosec^2 θ.

**Worked example.** If sin θ = 3/5, cos θ = 4/5 (3-4-5 triangle), tan θ = 3/4.

**Common errors**
- Mixing up opposite and adjacent relative to θ.
- Writing sin^2 θ as sin θ^2.

> **🧠 Mnemonic — ratios**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite/Hypotenuse
> CAH — Cos = Adjacent/Hypotenuse
> TOA — Tan = Opposite/Adjacent
> *Why it sticks:* a standard chant read as one word.

### 4.2 Complementary angles

**Definition.** Two angles are **complementary** if they sum to 90°.

**Key facts**
1. sin(90° − θ) = cos θ; cos(90° − θ) = sin θ.
2. tan(90° − θ) = cot θ; cot(90° − θ) = tan θ.
3. sec(90° − θ) = cosec θ; cosec(90° − θ) = sec θ.

**Rules**
- The "co-" ratio of the complement equals the ratio of the angle.

**Worked example.** sin 65° / cos 25° = cos 25° / cos 25° = 1 (since sin 65° = cos 25°).

**Common errors**
- Applying the rule with 180° − θ.
- Not converting both angles to the same ratio before cancelling.

> **🧠 Mnemonic — complementary pairs**
> **"Co-ratio swaps with the complement"**
> sin ↔ cos, tan ↔ cot, sec ↔ cosec.
> *Why it sticks:* "co" literally means "complement's".

### 4.3 Heights and distances

**Definition.** The **angle of elevation** is the angle above the horizontal from the observer's eye to the object; the **angle of depression** is the angle below the horizontal.

**Key facts**
1. Angle of elevation from A to B = angle of depression from B to A (alternate angles).
2. Use tan when the height and the horizontal distance are involved.

**Rules**
- tan θ = height / horizontal distance.

**Worked example.** From a point 20 m from the foot of a tower, the angle of elevation is 45°. Height = 20 × tan 45° = 20 m.

**Common errors**
- Measuring the angle from the vertical instead of the horizontal.
- Forgetting the observer's eye height.

> **🧠 Mnemonic — which ratio**
> **"Tan for Tower"**
> Height and ground distance → tangent.
> *Why it sticks:* both start with T.

---

## Area 5 — Mensuration

### 5.1 Rectangular parallelepiped

**Definition.** A **rectangular parallelepiped (cuboid)** is a solid with six rectangular faces, with length l, breadth b and height h.

**Key facts**
1. It has 6 faces, 12 edges, 8 vertices.

**Rules**
- Volume = l × b × h
- Total surface area = 2(lb + bh + hl)
- Lateral surface area = 2h(l + b)
- Diagonal = √(l^2 + b^2 + h^2)
- Cube (side a): volume a^3, TSA 6a^2, diagonal a√3.

**Worked example.** l = 5, b = 4, h = 3 cm. V = 60 cm^3; TSA = 2(20 + 12 + 15) = 94 cm^2; diagonal = √50 cm.

**Common errors**
- Using area units for volume.
- Mixing up lateral and total surface area.

> **🧠 Mnemonic — surface area**
> **"Two of each pair"**
> 2(lb + bh + hl): three pairs of faces.
> *Why it sticks:* pair the dimensions in a loop l-b, b-h, h-l.

### 5.2 Cylinder

**Definition.** A **right circular cylinder** has two parallel circular bases of radius r and height h.

**Key facts**
1. Curved surface unrolls into a rectangle of size 2πr × h.

**Rules**
- Curved surface area = 2πrh
- Total surface area = 2πr(r + h)
- Volume = πr^2 h

**Worked example.** r = 7 cm, h = 10 cm (π = 22/7): CSA = 2 × 22/7 × 7 × 10 = 440 cm^2; V = 22/7 × 49 × 10 = 1,540 cm^3.

**Common errors**
- Using diameter as radius.
- Forgetting the two bases in TSA.

> **🧠 Mnemonic — cylinder**
> **"Pie are squared aitch" (πr²h) for volume; "Two pie are aitch" (2πrh) for CSA.**
> *Why it sticks:* spoken aloud, it is a sentence.

### 5.3 Sphere

**Definition.** A **sphere** is the set of all points at a fixed distance r from a fixed centre.

**Key facts**
1. A hemisphere is half a sphere; its flat face is a circle.

**Rules**
- Surface area = 4πr^2; Volume = (4/3)πr^3
- Hemisphere: CSA = 2πr^2, TSA = 3πr^2, Volume = (2/3)πr^3

**Worked example.** r = 3 cm: V = (4/3)π × 27 = 36π cm^3; area = 4π × 9 = 36π cm^2.

**Common errors**
- Writing (4/3)πr^2 or 4πr^3.
- Forgetting the base circle in the hemisphere TSA.

> **🧠 Mnemonic — sphere**
> **"Four pie r-squared is the skin; four-thirds pie r-cubed is the stuff"**
> *Why it sticks:* skin = area, stuff = volume; volume has the cube.

### 5.4 Cone

**Definition.** A **right circular cone** has a circular base of radius r, height h and slant height l.

**Key facts**
1. l^2 = r^2 + h^2.

**Rules**
- CSA = πrl; TSA = πr(l + r); Volume = (1/3)πr^2 h

**Worked example.** r = 3, h = 4 → l = 5. CSA = 15π; V = (1/3)π × 9 × 4 = 12π cm^3.

**Common errors**
- Using h instead of l in the CSA.
- Dropping the 1/3 in volume.

> **🧠 Mnemonic — cone vs cylinder**
> **"A cone is one-third of its cylinder"**
> Cone volume = (1/3) × cylinder volume of the same r and h.
> *Why it sticks:* three cones fill one cylinder.

---

## Area 6 — Statistics

### 6.1 Mean

**Definition.** The **arithmetic mean** is the sum of all observations divided by their number.

**Key facts**
1. For grouped data, use class marks (mid-values).

**Rules**
- Direct: x̄ = Σfx / Σf
- Assumed mean: x̄ = a + Σfd / Σf, where d = x − a
- Step deviation: x̄ = a + h × Σfu / Σf, where u = (x − a)/h

**Worked example.** Marks 5, 7, 8, 10: mean = 30/4 = 7.5.

**Common errors**
- Using class limits instead of class marks.
- Forgetting to add the assumed mean back.

> **🧠 Mnemonic — mean methods**
> **"D-A-S"**: Direct, Assumed mean, Step deviation.
> *Why it sticks:* from simplest to the shortest calculation.

### 6.2 Median

**Definition.** The **median** is the middle value of the data arranged in order.

**Key facts**
1. For n odd, the median is the ((n + 1)/2)th value; for n even, the average of the (n/2)th and (n/2 + 1)th.

**Rules**
- Grouped data: Median = l + [(N/2 − cf)/f] × h
  l = lower limit of the median class, cf = cumulative frequency before it, f = its frequency, h = class width, N = Σf.

**Worked example.** Data 3, 5, 7, 9: n = 4, median = (5 + 7)/2 = 6.

**Common errors**
- Not sorting the data first.
- Taking the wrong class as the median class.

> **🧠 Mnemonic — median**
> **"Median = Middle"** (both start with M).
> *Why it sticks:* the median of a road is its middle.

### 6.3 Mode

**Definition.** The **mode** is the most frequently occurring value.

**Key facts**
1. A data set may have more than one mode.
2. Empirical relation: Mode = 3 Median − 2 Mean.

**Rules**
- Grouped data: Mode = l + [(f1 − f0)/(2f1 − f0 − f2)] × h, where f1 is the modal class frequency, f0 and f2 the frequencies before and after.

**Worked example.** 2, 3, 3, 4, 5, 3: mode = 3.

**Common errors**
- Choosing the highest frequency as the mode instead of the value with it.
- Mixing up f0 and f2.

> **🧠 Mnemonic — empirical relation**
> **"Mode = 3 Med − 2 Mean"** — "Mode is three Median minus two Mean".
> *Why it sticks:* 3 and 2 in that order.

### 6.4 Ogive

**Definition.** An **ogive** (cumulative frequency curve) is a graph of cumulative frequency against class boundaries.

**Key facts**
1. "Less than" ogive: plot upper limits against cumulative frequencies.
2. "More than" ogive: plot lower limits against "more than" cumulative frequencies.
3. The two ogives intersect at the median.

**Rules**
- Median from ogive: locate N/2 on the y-axis, go across to the curve, drop to the x-axis.

**Worked example.** N = 50: find 25 on the y-axis, read across to the curve, then down to x; that value is the median.

**Common errors**
- Plotting against lower limits for a "less than" ogive.
- Joining points with straight lines rather than a smooth curve.

> **🧠 Mnemonic — ogive**
> **"Less than → Upper limit"**
> *Why it sticks:* "less than" fewer than the upper limit.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Simple interest | PRN by 100 | Principal, Rate, Number of years over 100 |
| 2 | CI vs amount | CI = A − P | Amount via power then subtract Principal |
| 3 | Instalments | Debt = Discounted Payments | Divide each instalment by (1 + r/100)^t |
| 4 | Ratio operations | I A C D CD | Invertendo, Alternendo, Componendo, Dividendo, Comp-Div |
| 5 | Partnership share | Money × Months | Capital times months, then ratio |
| 6 | Quadratic formula | Pop Goes the Weasel tune | x = [−b ± √(b²−4ac)]/2a |
| 7 | Simultaneous types | Same-Same-Same... | Ratio equality gives infinite, none or one solution |
| 8 | Laws of indices | Multiply–Add, Divide–Subtract, Power–Multiply | Index operation one level down |
| 9 | Rationalising | Flip the sign in the middle | Multiply by conjugate |
| 10 | Variation | Direct–Divide, Inverse–product | x/y constant vs xy constant |
| 11 | Log laws | Product→Plus, Quotient→Minus, Power→Pull down | Log rules |
| 12 | Circle theorems | CASC | Centre, Angle in semicircle, Same segment, Cyclic |
| 13 | Similarity tests | AAA, SAS, SSS | Ratios not lengths |
| 14 | Pythagorean triples | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | Common right triangles |
| 15 | Triangle centres | Circum = Perpendicular, In = bIsector | Circumcentre vs incentre |
| 16 | Trig ratios | SOH-CAH-TOA | Standard |
| 17 | Complementary angles | Co-ratio swaps | sin↔cos, tan↔cot, sec↔cosec |
| 18 | Heights and distances | Tan for Tower | Use tangent |
| 19 | Cuboid area | Two of each pair | 2(lb + bh + hl) |
| 20 | Cylinder | Pie are squared aitch | πr²h; 2πrh |
| 21 | Sphere | Skin and stuff | 4πr²; (4/3)πr³ |
| 22 | Cone | One-third of cylinder | (1/3)πr²h |
| 23 | Mean methods | D-A-S | Direct, Assumed, Step deviation |
| 24 | Median | Median = Middle | Middle value |
| 25 | Mode relation | Mode = 3 Med − 2 Mean | Empirical formula |
| 26 | Ogive | Less than → Upper limit | Plot upper limits |

---

## Sources
WBCROS syllabus file `../WBCROS.md` §3.3; WBBSE Madhyamik Mathematics (parent syllabus).
