---
notes_for: school|DNHDD|Class-10
board: UT Directorate / CBSE (CBSE track)
level: Class 10 (Secondary / Board)
subject: Mathematics (Standard 041 / Basic 241)
textbook: Mathematics — Textbook for Class X (NCERT, rationalised edition)
session: 2026-27
units_covered: 7
mnemonic_count: 18
last_written: 2026-10-07
---

# DNH & DD Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../DNHDD_Class-10.md` §3.1 · Textbook: **Mathematics — Textbook for Class X**, NCERT (rationalised edition)*

## How to use these notes

Every unit and named sub-topic in §3.1 of the parent syllabus is a heading, in syllabus order. Each gives a definition, key facts, rules, a worked example, common errors and a mnemonic where something must be memorised. All mnemonics are collected in the Master List at the end. Standard (041) and Basic (241) share this syllabus; the paper is 80 marks.

> ⚠️ Unverified — The syllabus lists topics, not page numbers. These notes teach the standard NCERT Class 10 content behind each sub-topic; check notation against your textbook. GSEB-track students also study Constructions and the frustum of a cone (see §4 of the parent file); these are not covered here because the CBSE track has removed them.

---

## Unit I — Number Systems

### 1.1 Real numbers — HCF and LCM via the Fundamental Theorem of Arithmetic

**Definition.** The **Fundamental Theorem of Arithmetic**: every composite number can be written as a product of primes, and this factorisation is **unique** apart from the order of the factors. **HCF** is the greatest number dividing both numbers; **LCM** is the smallest positive number divisible by both.

**Key facts**
1. HCF = product of the **smallest** power of each **common** prime.
2. LCM = product of the **greatest** power of **every** prime that occurs.
3. For two positive integers: **HCF × LCM = a × b** (not valid for three numbers).
4. Euclid's division lemma: a = bq + r, 0 ≤ r < b.

**Rules**
- HCF(a, b) = (a × b) / LCM(a, b).

**Worked example.** HCF and LCM of 96 and 404: 96 = 2⁵ × 3; 404 = 2² × 101. HCF = 2² = 4. LCM = 2⁵ × 3 × 101 = 9696. Check: 4 × 9696 = 38784 = 96 × 404.

**Common errors**
- Using the greatest power for HCF (that is LCM's rule).
- Omitting non-common primes from the LCM.
- Applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF versus LCM from prime powers**
> **"HCF = Common-Smallest; LCM = All-Greatest"**
> H — HCF takes only the **common** primes
> C — with the **smallest** power
> L — LCM takes **all** primes
> M — with the **greatest** power
> *Why it sticks:* HCF is the small, shared part; LCM is the big, all-inclusive one.

### 1.2 Irrationality proofs for √2, √3, √5

**Definition.** A number is **irrational** if it cannot be written as p/q with integers p, q and q ≠ 0.

**Key facts**
1. If a prime p divides a², then p divides a.
2. The proof is by **contradiction**: assume √p = a/b in lowest terms and show a and b share the factor p.
3. √2, √3, √5 are irrational; so is √p for every prime p.
4. A non-zero rational plus, minus, times or divided by an irrational is irrational (e.g. 3 + 2√5).

**Rules**
- Structure: assume rational → square → prime divides a² → prime divides a → substitute a = pm → prime divides b → contradiction with coprime.

**Worked example.** Prove √3 irrational. Suppose √3 = a/b, coprime. Then a² = 3b², so 3 | a², so 3 | a; put a = 3m. Then 9m² = 3b², b² = 3m², so 3 | b. Now 3 divides both a and b, contradicting coprimality. Hence √3 is irrational.

**Common errors**
- Not stating "a and b are coprime" at the start.
- Stopping at "3 divides a²" without invoking the theorem.
- Calling √4 or √9 irrational (perfect squares are rational).

> **🧠 Mnemonic — steps of an irrationality proof**
> **"A S P S C" — "A Smart Person Solves Contradictions"**
> A — Assume √p = a/b, coprime
> S — Square both sides
> P — Prime divides a², so divides a
> S — Substitute a = pm
> C — Contradiction: p divides b too
> *Why it sticks:* the five-word sentence is the exact order of lines in the answer.

---

## Unit II — Algebra

### 2.1 Polynomials — zeroes and coefficient relations

**Definition.** A **polynomial** p(x) is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with whole-number powers. A **zero** of p(x) is a value k with p(k) = 0; geometrically it is where the graph meets the x-axis.

**Key facts**
1. Degree 1, 2, 3 are called linear, quadratic and cubic; a polynomial of degree n has at most n zeroes.
2. A quadratic's graph is a parabola: opening upward if a > 0, downward if a < 0; it cuts the x-axis in 2, 1 or 0 points.
3. A cubic has at most 3 zeroes.

**Rules**
- For ax² + bx + c with zeroes α, β: **α + β = −b/a**, **αβ = c/a**.
- Quadratic with given sum S and product P: x² − Sx + P.
- For ax³ + bx² + cx + d with zeroes α, β, γ: α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a.

**Worked example.** Zeroes of x² − 2x − 8: (x − 4)(x + 2) = 0 so α = 4, β = −2. Sum = 2 = −(−2)/1; product = −8 = −8/1. Both match.

**Common errors**
- Forgetting the minus sign in −b/a.
- Writing the quadratic with S and P as x² + Sx + P.
- Counting a repeated zero twice as separate x-axis intersections.

> **🧠 Mnemonic — relations of the zeroes**
> **"Sum = −b over a; Product = c over a"**
> S — Sum of zeroes
> B — equals minus **b** over a
> P — Product of zeroes
> C — equals **c** over a
> *Why it sticks:* "b-sum-minus, c-product-plain" runs in alphabetical order b, c.

### 2.2 Pair of linear equations in two variables — graphical and algebraic solution, substitution, elimination

**Definition.** A **pair of linear equations** a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 is solved by finding (x, y) satisfying both. It is **consistent** if a solution exists, **inconsistent** if none.

**Key facts**
1. Graphically: intersecting lines (unique solution), coincident lines (infinitely many), parallel lines (no solution).
2. **Substitution**: express one variable via the other and substitute.
3. **Elimination**: make the coefficient of one variable equal, then add or subtract.
4. Cross-multiplication is also in the textbook (x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁)).

**Rules**
- a₁/a₂ ≠ b₁/b₂ → one solution (consistent).
- a₁/a₂ = b₁/b₂ = c₁/c₂ → infinitely many (dependent, consistent).
- a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → no solution (inconsistent).

**Worked example.** Solve x + y = 5, 2x − y = 1. Add: 3x = 6, x = 2; then y = 3. Check: 2(2) − 3 = 1. 

**Common errors**
- Comparing a₁/a₂ with c₁/c₂ instead of b₁/b₂.
- Sign mistakes when subtracting equations.
- Writing equations as ax + by = c and then using c₁/c₂ rules without moving c to the left (the ratio test is unaffected in sign, but the cross-multiplication formula is).

> **🧠 Mnemonic — nature of solutions from ratios**
> **"Different = One; All Equal = Many; Last Different = None"**
> D — a₁/a₂ ≠ b₁/b₂ : one solution (lines cross)
> A — all three ratios equal: infinitely many (lines coincide)
> L — a/b ratios equal but c ratio different: no solution (lines parallel)
> *Why it sticks:* the number of "equals" in the ratios equals how close the lines are.

### 2.3 Quadratic equations — factorisation, quadratic formula, nature of roots from the discriminant

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its **roots** are the values of x satisfying it. The **discriminant** is D = b² − 4ac.

**Key facts**
1. Factorisation: split the middle term into two numbers with product ac and sum b.
2. Completing the square leads to the quadratic formula.
3. Roots are real and distinct if D > 0; real and equal if D = 0; not real if D < 0.

**Rules**
- **x = [−b ± √(b² − 4ac)] / 2a**.
- D > 0: two distinct real roots; D = 0: x = −b/2a (twice); D < 0: no real roots.

**Worked example.** Solve 2x² − 7x + 3 = 0. a = 2, b = −7, c = 3; D = 49 − 24 = 25. x = (7 ± 5)/4 = 3 or 1/2.

**Common errors**
- Using −b with b already negative incorrectly (b = −7 gives −b = +7).
- Writing √b² − 4ac with the root covering only b².
- Forgetting a ≠ 0.

> **🧠 Mnemonic — sign of the discriminant**
> **"Plus Two, Zero One, Minus None"**
> P — D positive: two real roots
> Z — D zero: one (repeated) real root
> M — D negative: no real roots
> *Why it sticks:* the count of roots simply follows the word.

### 2.4 Arithmetic progressions — nth term, sum of n terms

**Definition.** An **arithmetic progression (AP)** is a list a, a + d, a + 2d, … in which each term after the first is got by adding a fixed number d, the **common difference**.

**Key facts**
1. a is the first term; d = a₂ − a₁ (can be negative or zero).
2. Three numbers a − d, a, a + d are convenient for sum-based problems.
3. Sₙ − Sₙ₋₁ = aₙ.

**Rules**
- **aₙ = a + (n − 1)d**.
- **Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)**, where l is the last term.

**Worked example.** Sum of first 20 terms of 3, 7, 11, …: a = 3, d = 4. S₂₀ = 20/2 [6 + 19 × 4] = 10 × 82 = 820.

**Common errors**
- Using n instead of n − 1 in aₙ.
- Computing d by subtracting later minus earlier in the wrong order.
- Forgetting n must be a positive integer.

> **🧠 Mnemonic — AP formulas**
> **"Nth = a plus (n minus one) d"**
> N — nth term
> A — a (first term)
> P — plus (n − 1) times d
> *Why it sticks:* "a plus n-minus-one d" is chantable; for the sum, "half n times first plus last".

---

## Unit III — Coordinate Geometry

### 3.1 Distance formula

**Definition.** The **distance** between points P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ.

**Key facts**
1. It comes from Pythagoras on a right triangle drawn with PQ as hypotenuse.
2. Distance of (x, y) from the origin is √(x² + y²).
3. Three points are collinear if the largest distance equals the sum of the other two.

**Rules**
- **PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]**.

**Worked example.** Distance between (2, 3) and (6, 6): √(16 + 9) = 5.

**Common errors**
- Forgetting the square root.
- Mixing x with y coordinates in the subtraction.
- Dropping a negative inside brackets, e.g. (−3 − 2)² = 25, not 1.

> **🧠 Mnemonic — distance formula in words**
> **"Square the Steps, Sum, then Root"**
> S — Square the horizontal step
> S — Square the vertical step
> R — Root of the sum
> *Why it sticks:* picture a staircase whose diagonal is the distance.

### 3.2 Section formula (internal division)

**Definition.** A point P divides segment AB **internally in the ratio m : n** if P lies on AB with AP : PB = m : n.

**Key facts**
1. Mid-point is the case m = n = 1.
2. Centroid (not in internal section) is the average of the three vertices; it is often used alongside.
3. The ratio k : 1 form helps when the ratio is unknown.

**Rules**
- For A(x₁, y₁), B(x₂, y₂): **P = ( (mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n) )**.
- Mid-point: ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** Point dividing (1, 3) and (5, 7) in 1 : 3: x = (1×5 + 3×1)/4 = 2; y = (1×7 + 3×3)/4 = 4. P = (2, 4).

**Common errors**
- Pairing m with the wrong endpoint (m multiplies the **second** point's coordinates).
- Dividing by m or n alone instead of m + n.

> **🧠 Mnemonic — which ratio number multiplies which point**
> **"m goes with the far end"**
> M — m multiplies the second point (x₂, y₂)
> N — n multiplies the first point (x₁, y₁)
> *Why it sticks:* the part m near A pulls P toward the far end B in the formula.

---

## Unit IV — Geometry

### 4.1 Triangles — similarity criteria and related theorems

**Definition.** Two triangles are **similar** if their corresponding angles are equal and corresponding sides are proportional.

**Key facts**
1. **AAA** (or AA): two angles equal imply similarity.
2. **SSS**: three pairs of sides proportional.
3. **SAS**: one angle equal and the including sides proportional.
4. **Basic Proportionality (Thales) theorem**: a line parallel to one side of a triangle divides the other two sides in the same ratio; the converse also holds.
5. Ratio of areas of similar triangles = square of the ratio of corresponding sides.
6. **Pythagoras theorem** and its converse.

**Rules**
- If DE ∥ BC in △ABC: AD/DB = AE/EC.
- ar(△ABC)/ar(△PQR) = (AB/PQ)².
- In a right triangle: hypotenuse² = base² + perpendicular².

**Worked example.** In △ABC, DE ∥ BC, AD = 2, DB = 3, AE = 4: 2/3 = 4/EC, so EC = 6.

**Common errors**
- Equating AD/AB with AE/EC (use AD/DB or AD/AB = AE/AC consistently).
- Forgetting to square the ratio for areas.
- Matching vertices in the wrong order when writing similarity.

> **🧠 Mnemonic — similarity criteria**
> **"A-A, S-S-S, S-A-S"**
> A — Angle–Angle (AA/AAA)
> S — Side–Side–Side
> S — Side–Angle–Side (angle included)
> *Why it sticks:* the three code names are read off like a short beat: two, three, three.

### 4.2 Circles — tangent theorems

**Definition.** A **tangent** to a circle is a line touching it at exactly one point, the **point of contact**.

**Key facts**
1. A tangent at any point is **perpendicular** to the radius through the point of contact.
2. From an external point exactly **two tangents** can be drawn.
3. Lengths of tangents from an external point are **equal**.
4. A circle has infinitely many tangents; none from an interior point.

**Rules**
- If OP is the radius and PT a tangent: ∠OPT = 90°.
- If T is external: TP = TQ, and OT bisects ∠PTQ.
- Distance OT² = r² + TP².

**Worked example.** A tangent PT from a point 13 cm from the centre of a circle of radius 5 cm: PT = √(13² − 5²) = √144 = 12 cm.

**Common errors**
- Treating the tangent as perpendicular to the **chord**.
- Applying Pythagoras with OT as a leg rather than the hypotenuse.
- Claiming two tangents from an interior point.

> **🧠 Mnemonic — tangent facts**
> **"TEP"**
> T — Tangent touches at one point
> E — Equal tangents from an external point
> P — Perpendicular to radius at the contact
> *Why it sticks:* TEP is short and each letter is one theorem.

---

## Unit V — Trigonometry

### 5.1 Trigonometric ratios of acute angles

**Definition.** In a right triangle with acute angle θ, **sin θ** = opposite/hypotenuse, **cos θ** = adjacent/hypotenuse, **tan θ** = opposite/adjacent; cosec, sec, cot are their reciprocals.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.
3. Complementary angles: sin(90° − θ) = cos θ, tan(90° − θ) = cot θ, sec(90° − θ) = cosec θ.
4. Ratios depend only on the angle, not on the triangle's size.

**Rules**
- Use the right triangle with sides in the form that suits the question (3-4-5, 5-12-13).

**Worked example.** If sin A = 3/5: adjacent = 4, so cos A = 4/5, tan A = 3/4.

**Common errors**
- Swapping opposite and adjacent when the reference angle changes.
- Using the wrong reciprocal pair (sec goes with cos, not sin).

> **🧠 Mnemonic — the three ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard chant used worldwide.

### 5.2 Identities including sin²θ + cos²θ = 1

**Definition.** A **trigonometric identity** is an equation true for every angle for which both sides are defined.

**Key facts**
1. Dividing sin²θ + cos²θ = 1 by cos²θ gives 1 + tan²θ = sec²θ.
2. Dividing by sin²θ gives 1 + cot²θ = cosec²θ.
3. To prove an identity: begin with the more complicated side, convert everything to sin and cos.

**Rules**
- **sin²θ + cos²θ = 1**; **1 + tan²θ = sec²θ**; **1 + cot²θ = cosec²θ**.

**Worked example.** Prove (1 − cos²θ) cosec θ = sin θ. LHS = sin²θ × (1/sin θ) = sin θ = RHS.

**Common errors**
- Writing sin²θ as sin θ² or as 2 sin θ.
- Cancelling terms across a "+" sign.
- Treating "prove" as "substitute a value".

> **🧠 Mnemonic — the three Pythagorean identities**
> **"One-One-One: S-C, T-S, C-C"**
> S-C — sin² + cos² = 1
> T-S — 1 + tan² = sec²
> C-C — 1 + cot² = cosec²
> *Why it sticks:* the "1" sits first in the tan and cot identities and ends the sin–cos one.

### 5.3 Values of trigonometric ratios at 0°–90°

**Definition.** The standard angles are 0°, 30°, 45°, 60° and 90°, whose ratios have exact values.

**Key facts**
1. sin takes values √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1.
2. cos is sin reversed.
3. tan 90°, sec 90°, cot 0°, cosec 0° are **not defined**.

**Rules**
- tan θ = sin θ / cos θ for all entries.

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Worked example.** Evaluate sin 30° cos 60° + tan 45° = ½ × ½ + 1 = 5/4.

**Common errors**
- Putting tan 90° = 0 or 1.
- Swapping sin 30° and sin 60°.

> **🧠 Mnemonic — sine values 0° to 90°**
> **"0 1 2 3 4 over 2, then square-root"**
> 0 — √0/2 = 0
> 1 — √1/2 = 1/2
> 2 — √2/2 = 1/√2
> 3 — √3/2
> 4 — √4/2 = 1
> *Why it sticks:* write 0, 1, 2, 3, 4, root them, divide by 2; cos reads the row backwards.

### 5.4 Heights and distances — angles of 30°, 45°, 60°

**Definition.** The **angle of elevation** is the angle above the horizontal when looking up at an object; the **angle of depression** is the angle below the horizontal when looking down. The **line of sight** joins the eye to the object.

**Key facts**
1. Angle of depression from the top = angle of elevation from the ground point (alternate angles).
2. Draw a clear right-angled triangle first.
3. Use tan for height and base; sin or cos if the line of sight length is involved.

**Rules**
- tan θ = height / horizontal distance.

**Worked example.** From a point 20 m from a tower's foot the angle of elevation of its top is 60°. Height = 20 tan 60° = 20√3 ≈ 34.6 m.

**Common errors**
- Measuring the angle from the vertical instead of the horizontal.
- Ignoring the observer's height.
- Using sin when only base and height are in the problem.

> **🧠 Mnemonic — which ratio to choose**
> **"Height and base? Tan is the case"**
> H — height and base given → tan
> B — base and line of sight → cos
> L — height and line of sight → sin
> *Why it sticks:* the rhyme names the commonest case; the others are SOH and CAH.

---

## Unit VI — Mensuration

### 6.1 Areas related to circles — sectors, segments, combinations of plane figures

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and the arc.

**Key facts**
1. Circumference 2πr; area πr² (π = 22/7 unless stated).
2. The minor segment is the sector minus the triangle formed by the radii and chord.
3. For combinations, add or subtract standard areas.

**Rules**
- Length of arc = (θ/360°) × 2πr.
- Area of sector = (θ/360°) × πr².
- Area of segment = area of sector − area of triangle = (θ/360°)πr² − ½r² sin θ (the triangle may be computed otherwise for θ = 60°, 90°, 120°).

**Worked example.** Sector of 90° in a circle of radius 14 cm: (90/360) × (22/7) × 196 = 154 cm².

**Common errors**
- Using diameter as radius.
- Forgetting to subtract the triangle for a segment.
- Using θ/180 for areas.

> **🧠 Mnemonic — sector pieces**
> **"Fraction of the angle × whole circle"**
> F — fraction θ/360
> W — × the whole quantity (circumference gives arc, area gives sector)
> *Why it sticks:* a sector is a pizza slice; the fraction of angle equals the fraction of pizza.

### 6.2 Surface areas and volumes of combinations of solids

**Definition.** A **combination of solids** is a body made by joining two or more of cuboid, cylinder, cone, sphere and hemisphere.

**Key facts**
1. When solids are joined, the joined faces are not on the surface.
2. Volume of a combination = sum of volumes; surface area = sum of curved/exposed areas.
3. Melting and recasting preserves volume.

**Rules**
- Cylinder: CSA 2πrh; TSA 2πr(r + h); V = πr²h.
- Cone: CSA πrl; TSA πr(r + l); V = ⅓πr²h; l² = r² + h².
- Sphere: SA 4πr²; V = 4/3 πr³.
- Hemisphere: CSA 2πr²; TSA 3πr²; V = 2/3 πr³.

**Worked example.** A toy: cone (r = 3, h = 4) on a hemisphere (r = 3). Volume = ⅓π(9)(4) + ⅔π(27) = 12π + 18π = 30π cm³. Surface area = cone CSA (π × 3 × 5 = 15π) + hemisphere CSA (18π) = 33π cm².

**Common errors**
- Including the base circle where solids are joined.
- Using h instead of slant height l in cone CSA.
- Mixing units.

> **🧠 Mnemonic — solids formulas**
> **"Cone is one-third, hemisphere is two-thirds, sphere is four-thirds"**
> C — cone ⅓πr²h
> H — hemisphere ⅔πr³
> S — sphere 4/3 πr³
> *Why it sticks:* the fraction rises 1, 2, 4 over three.

---

## Unit VII — Statistics & Probability

### 7.1 Mean, median and mode of grouped data

**Definition.** The **mean** is the sum of observations divided by their number; the **median** is the middle value; the **mode** is the most frequent value. For grouped data these are estimated from class intervals.

**Key facts**
1. Direct method, assumed-mean method and step-deviation method give the same mean.
2. The **modal class** has the highest frequency; the **median class** contains the (n/2)th observation in cumulative frequency.
3. Empirical relation: 3 Median = Mode + 2 Mean.

**Rules**
- Mean = Σfᵢxᵢ / Σfᵢ (xᵢ = class mark = (upper + lower)/2).
- Median = l + [(n/2 − cf)/f] × h.
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.
 (l = lower limit of the class, h = class width, cf = cumulative frequency before the class, f₀, f₁, f₂ = frequencies of the previous, modal and next classes.)

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 4, 8, 3. Class marks 5, 15, 25: Σfx = 20 + 120 + 75 = 215, Σf = 15. Mean = 215/15 ≈ 14.33. Modal class 10–20: Mode = 10 + (8 − 4)/(16 − 4 − 3) × 10 = 10 + 40/9 ≈ 14.44.

**Common errors**
- Using class limits instead of class marks.
- Using n/2 as cf.
- Forgetting classes must be continuous before using the median formula.

> **🧠 Mnemonic — empirical relation of the averages**
> **"3 Median = Mode + 2 Mean"**
> 3M — three Median
> Mo — equals Mode
> 2M — plus two Mean
> *Why it sticks:* "Three Meds make Mo plus two Means."

### 7.2 Classical probability — simple problems

**Definition.** The **probability** of an event E is P(E) = (number of favourable outcomes) / (total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; a **sure event** has P = 1, an **impossible event** P = 0.
2. P(E) + P(not E) = 1.
3. A pack has 52 cards: 4 suits × 13; 26 red, 26 black; 12 face cards; 4 aces.
4. A die has 6 outcomes; two dice give 36.

**Rules**
- P(E) = n(E)/n(S); P(Ē) = 1 − P(E).

**Worked example.** P(getting a prime on a die) = {2, 3, 5} → 3/6 = 1/2.

**Common errors**
- Counting 1 as prime.
- Writing probability as a ratio favourable : unfavourable.
- Forgetting that outcomes must be equally likely.

> **🧠 Mnemonic — range of probability**
> **"Zero never, one always"**
> Z — 0 : impossible event
> O — 1 : sure event
> *Why it sticks:* all other probabilities live between "never" and "always".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF versus LCM from prime powers | "HCF = Common-Smallest; LCM = All-Greatest" | H — HCF takes only the **common** primes; C — with the **smallest** power; L — LCM takes **all** primes; M — with the **greatest** power |
| 2 | steps of an irrationality proof | "A S P S C" — "A Smart Person Solves Contradictions" | A — Assume √p = a/b, coprime; S — Square both sides; P — Prime divides a², so divides a; S — Substitute a = pm; C — Contradiction: p divides b too |
| 3 | relations of the zeroes | "Sum = −b over a; Product = c over a" | S — Sum of zeroes; B — equals minus **b** over a; P — Product of zeroes; C — equals **c** over a |
| 4 | nature of solutions from ratios | "Different = One; All Equal = Many; Last Different = None" | D — a₁/a₂ ≠ b₁/b₂ : one solution (lines cross); A — all three ratios equal: infinitely many (lines coincide); L — a/b ratios equal but c ratio different: no solution (lines parallel) |
| 5 | sign of the discriminant | "Plus Two, Zero One, Minus None" | P — D positive: two real roots; Z — D zero: one (repeated) real root; M — D negative: no real roots |
| 6 | AP formulas | "Nth = a plus (n minus one) d" | N — nth term; A — a (first term); P — plus (n − 1) times d |
| 7 | distance formula in words | "Square the Steps, Sum, then Root" | S — Square the horizontal step; S — Square the vertical step; R — Root of the sum |
| 8 | which ratio number multiplies which point | "m goes with the far end" | M — m multiplies the second point (x₂, y₂); N — n multiplies the first point (x₁, y₁) |
| 9 | similarity criteria | "A-A, S-S-S, S-A-S" | A — Angle–Angle (AA/AAA); S — Side–Side–Side; S — Side–Angle–Side (angle included) |
| 10 | tangent facts | "TEP" | T — Tangent touches at one point; E — Equal tangents from an external point; P — Perpendicular to radius at the contact |
| 11 | the three ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 12 | the three Pythagorean identities | "One-One-One: S-C, T-S, C-C" | S-C — sin² + cos² = 1; T-S — 1 + tan² = sec²; C-C — 1 + cot² = cosec² |
| 13 | sine values 0° to 90° | "0 1 2 3 4 over 2, then square-root" | 0 — √0/2 = 0; 1 — √1/2 = 1/2; 2 — √2/2 = 1/√2; 3 — √3/2; 4 — √4/2 = 1 |
| 14 | which ratio to choose | "Height and base? Tan is the case" | H — height and base given → tan; B — base and line of sight → cos; L — height and line of sight → sin |
| 15 | sector pieces | "Fraction of the angle × whole circle" | F — fraction θ/360; W — × the whole quantity (circumference gives arc, area gives sector) |
| 16 | solids formulas | "Cone is one-third, hemisphere is two-thirds, sphere is four-thirds" | C — cone ⅓πr²h; H — hemisphere ⅔πr³; S — sphere 4/3 πr³ |
| 17 | empirical relation of the averages | "3 Median = Mode + 2 Mean" | 3M — three Median; Mo — equals Mode; 2M — plus two Mean |
| 18 | range of probability | "Zero never, one always" | Z — 0 : impossible event; O — 1 : sure event |

---

## Sources

- *Mathematics — Textbook for Class X*, NCERT (rationalised edition)
- CBSE Academic — Secondary Curriculum 2026-27, https://cbseacademic.nic.in/curriculum.html
- Parent syllabus: `../DNHDD_Class-10.md` §3.1
