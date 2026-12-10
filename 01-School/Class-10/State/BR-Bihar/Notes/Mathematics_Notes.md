---
notes_for: school|BR|Class-10
board: BSEB (Bihar)
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: NCERT Mathematics/Ganit Class 10 (BSEB/BSTBPC edition)
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-07
---

# BSEB Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../BR_Class-10.md` §3.3 · Textbook: NCERT Mathematics Class 10 (BSTBPC edition)*

## How to use these notes

Units and chapters follow the syllabus table in the same order. Each chapter has definitions, formulas, a worked example, common errors and memory triggers. Mnemonics are collected in the final table. Paper pattern: 50 objective (OMR) + 50 subjective.

---

## Unit 1 — Number Systems

### 1.1 Real Numbers

**Definition.** **Real numbers** = rational numbers (p/q, q ≠ 0) together with irrational numbers (non-terminating, non-repeating decimals).

#### Fundamental Theorem of Arithmetic

**Statement.** Every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order of the prime factors.

**Key facts**
1. For positive integers a, b: HCF(a,b) × LCM(a,b) = a × b (true for two numbers only, not three).
2. HCF = product of smallest powers of common primes; LCM = product of greatest powers of all primes.
3. Euclid's division lemma: a = bq + r, 0 ≤ r < b. Repeating it gives the HCF (Euclid's algorithm).
4. Terminating decimal: p/q (lowest terms) terminates iff q = 2^m × 5^n.

**Worked example.** Find HCF and LCM of 12 and 18. 12 = 2² × 3; 18 = 2 × 3². HCF = 2 × 3 = 6; LCM = 2² × 3² = 36. Check: 6 × 36 = 216 = 12 × 18 ✓

**Common errors.** Using HCF × LCM = product for three numbers; taking the *larger* power for HCF.

> **🧠 Mnemonic — HCF vs LCM powers**
> **"HCF = Heaviest Cuts Few, LCM = Large Collects Many"**
> HCF — smallest power, common primes only
> LCM — greatest power, every prime
> *Why it sticks:* HCF is a "common, small" divisor; LCM must be big enough to hold everything.

#### Irrationality proofs

**Key facts.** Proof by contradiction: assume √p = a/b in lowest terms (a, b co-prime). Then a² = p b², so p | a², hence p | a (p prime). Write a = pc, get b² = p c², so p | b. Contradiction: a and b share the factor p. Hence √p is irrational. Also: sum/product of a rational (non-zero) and an irrational is irrational.

**Worked example.** Prove √2 is irrational. Suppose √2 = a/b, co-prime. 2b² = a² ⇒ 2 | a ⇒ a = 2c ⇒ b² = 2c² ⇒ 2 | b. Both divisible by 2: contradicts co-primality. ∎

**Common errors.** Forgetting to state "p prime" when claiming p | a² ⇒ p | a; not stating the contradiction.

---

## Unit 2 — Algebra

### 2.1 Polynomials

**Definition.** A **polynomial** p(x) is an algebraic expression with whole-number powers of x. A **zero** of p(x) is a value k with p(k) = 0; geometrically, where the graph meets the x-axis. A polynomial of degree n has at most n zeroes.

#### Relationship between zeroes and coefficients

**Rules.**
- Linear ax + b: zero = −b/a.
- Quadratic ax² + bx + c with zeroes α, β: α + β = −b/a; αβ = c/a.
- Cubic ax³ + bx² + cx + d: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a.
- Quadratic with given sum S and product P: x² − Sx + P.
- Graph: parabola opens up if a > 0, down if a < 0; 2, 1 or 0 x-intercepts.

**Worked example.** Zeroes of x² − 5x + 6: sum = 5, product = 6 → 2 and 3. Check: −(−5)/1 = 5 ✓, 6/1 = 6 ✓.

**Common errors.** Sign slip on −b/a; writing x² + Sx + P instead of x² − Sx + P.

> **🧠 Mnemonic — Zeroes and coefficients of a quadratic**
> **"SPs: Sum = −b/a, Product = c/a"**
> S — Sum of zeroes = −b/a
> P — Product of zeroes = c/a
> *Why it sticks:* "Sum has a minus, Product stays positive" — read the coefficients a, b, c in order.

### 2.2 Pair of Linear Equations in Two Variables

**Definition.** Two equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 form a **pair of linear equations**.

#### Consistency

| Ratio condition | Lines | Solutions | Nature |
|---|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersect | exactly one | consistent |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many | consistent (dependent) |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none | inconsistent |

#### Algebraic and graphical solution

Methods: substitution, elimination, cross-multiplication x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁). Graphical: plot both lines; the intersection point is the solution.

**Worked example.** x + y = 5, x − y = 1. Add: 2x = 6 → x = 3; y = 2. Check: 3+2 = 5 ✓, 3−2 = 1 ✓.

**Common errors.** Mixing up the ratio conditions (parallel needs the third ratio *different*); sign errors when subtracting equations; word problems without defining variables.

> **🧠 Mnemonic — Consistency of two lines**
> **"ONE-ALL-NONE"**
> ONE — a₁/a₂ ≠ b₁/b₂ → one solution (intersecting)
> ALL — all three ratios equal → infinitely many (coincident)
> NONE — first two equal, third different → no solution (parallel)
> *Why it sticks:* the third ratio is the "odd one out" only for NONE.

### 2.3 Quadratic Equations

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its roots are values of x satisfying it.

#### Nature of roots

**Rules.** Discriminant D = b² − 4ac.
- D > 0: two distinct real roots.
- D = 0: two equal real roots (x = −b/2a).
- D < 0: no real roots.

#### Quadratic formula

x = [−b ± √(b² − 4ac)] / 2a. Other methods: factorisation, completing the square.

**Worked example.** 2x² − 7x + 3 = 0: D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2.

**Common errors.** Forgetting the "2a" covers the entire numerator; dropping the sign of −b; rejecting a negative root in a word problem is right only when the quantity is a length/age/count — say so.

> **🧠 Mnemonic — Discriminant cases**
> **"Positive-Two, Zero-Equal, Negative-None"**
> D > 0 — two distinct real roots
> D = 0 — equal real roots
> D < 0 — no real roots
> *Why it sticks:* the number of roots equals the "size" of D's sign: big, nothing, below nothing.

### 2.4 Arithmetic Progressions

**Definition.** An **AP** is a list of numbers in which each term after the first is obtained by adding a fixed number d (common difference).

#### nth term

aₙ = a + (n − 1)d, where a = first term, d = common difference, n = term number.

#### Sum of n terms

Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), where l = last term. Also aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of the first 20 terms of 3, 7, 11, …: a = 3, d = 4. S₂₀ = 10 [6 + 76] = 820.

**Common errors.** Using n instead of (n−1) in aₙ; computing d as a₁ − a₂ (should be a₂ − a₁).

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d; half-n times first-plus-last"**
> aₙ = a + (n−1)d
> Sₙ = n/2 (a + l)
> *Why it sticks:* sum = average of first and last × number of terms.

---

## Unit 3 — Coordinate Geometry

### 3.1 Coordinate Geometry

#### Distance formula

Distance between P(x₁, y₁) and Q(x₂, y₂): PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]. Distance of P(x, y) from origin = √(x² + y²).

#### Section formula

Point dividing PQ internally in ratio m₁ : m₂: ( (m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂) ). Midpoint: m₁ = m₂ → ((x₁+x₂)/2, (y₁+y₂)/2).

**Key facts.** Collinear points: sum of two distances = third. Triangle area = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|. (Area of triangle is in the NCERT Class 10 syllabus for coordinate geometry; the BSEB table lists only distance and section formula — see unverified note below.)

> ⚠️ Unverified — the BSEB syllabus table lists only distance and section formula; the triangle-area formula is included as it appears in the rationalised NCERT chapter, but its exam weight for BSEB 2026-27 is not confirmed.

**Worked example.** Point dividing A(1, 2), B(4, 8) in ratio 1 : 2: x = (1×4 + 2×1)/3 = 2; y = (1×8 + 2×2)/3 = 4 → (2, 4).

**Common errors.** Crossing the ratio (m₁ goes with the *second* point's coordinate); forgetting the square root.

> **🧠 Mnemonic — Section formula pattern**
> **"Cross-multiply, then divide by the sum"**
> m₁ multiplies the second point's x or y
> m₂ multiplies the first point's x or y
> Divide by m₁ + m₂
> *Why it sticks:* the point nearer to A gets more of A's weight, so the *smaller* ratio part multiplies B.

---

## Unit 4 — Geometry

### 4.1 Triangles

**Definition.** Two figures are **similar** if corresponding angles are equal and corresponding sides are proportional.

#### Similarity criteria and theorems

1. **BPT (Thales):** a line parallel to one side of a triangle, cutting the other two sides, divides them in the same ratio. Converse also holds.
2. **AAA / AA:** equal angles ⇒ similar.
3. **SSS:** sides proportional ⇒ similar.
4. **SAS:** one angle equal and sides including it proportional ⇒ similar.
5. Areas of similar triangles are in the ratio of the **squares** of corresponding sides.
6. **Pythagoras:** in a right triangle, hypotenuse² = sum of squares of other two sides; converse holds.

**Worked example.** DE ∥ BC in △ABC, AD = 2, DB = 3, AE = 4. By BPT AD/DB = AE/EC → 2/3 = 4/EC → EC = 6.

**Common errors.** Matching sides in the wrong order; using the ratio of sides for areas without squaring; applying BPT without the "parallel" condition.

> **🧠 Mnemonic — Similarity criteria**
> **"AAA, SSS, SAS — Always See Similar"**
> AA(A) — angle–angle(–angle)
> SSS — sides proportional
> SAS — included angle plus proportional sides
> *Why it sticks:* unlike congruence, ASA/RHS names are replaced by AA and proportion; only three letters-pairs to learn.

### 4.2 Circles

**Definition.** A **tangent** to a circle is a line meeting it at exactly one point (point of contact). A **secant** meets it at two points.

#### Tangent theorems

1. The tangent at any point is perpendicular to the radius through the point of contact.
2. Lengths of tangents drawn from an external point are equal.
3. From an external point exactly two tangents can be drawn; from a point on the circle, one; from inside, none.
4. The centre lies on the bisector of the angle between the two tangents.

**Worked example.** PA and PB are tangents from P; ∠APB = 80°. Then OA ⊥ PA, OB ⊥ PB, so ∠AOB = 360° − 90° − 90° − 80° = 100°.

**Common errors.** Forgetting the 90° at the point of contact; assuming equal tangents from different points.

> **🧠 Mnemonic — Tangent facts**
> **"PEP: Perpendicular, Equal, Pair"**
> P — tangent ⟂ radius at contact
> E — tangents from external point Equal
> P — Pair of tangents from outside point
> *Why it sticks:* "pep" talk — three quick facts.

---

## Unit 5 — Trigonometry

### 5.1 Introduction to Trigonometry

**Definition.** In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec, sec, cot are the reciprocals.

#### Ratios

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

Complementary angles: sin(90°−θ) = cos θ, tan(90°−θ) = cot θ, sec(90°−θ) = cosec θ.

#### Identities

sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.

**Worked example.** Prove (1 − sin²θ) sec²θ = 1: cos²θ × 1/cos²θ = 1 ✓.

**Common errors.** Writing sin²θ as sin θ²; applying ratios to non-right triangles; swapping 30° and 60° values.

> **🧠 Mnemonic — Trig ratios**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* standard mnemonic, one chant.

> **🧠 Mnemonic — sin values at 0°, 30°, 45°, 60°, 90°**
> **√0/2, √1/2, √2/2, √3/2, √4/2**
> sin: 0, 1/2, 1/√2, √3/2, 1 (cos is the same list reversed)
> *Why it sticks:* numbers 0–4 under the root, all over 2.

### 5.2 Applications of Trigonometry

**Definition.** The **angle of elevation** is the angle above the horizontal when looking up at an object; **angle of depression** is the angle below the horizontal when looking down. Both are measured from the horizontal line of sight.

#### Heights and distances

**Method.** (1) Draw a neat figure; (2) mark the right triangle; (3) choose tan (usually) linking height and base; (4) solve. Use √3 = 1.732, √2 = 1.414 unless told otherwise.

**Worked example.** From 30 m from the base of a tower, the elevation of the top is 60°. Height = 30 tan 60° = 30√3 ≈ 51.96 m.

**Common errors.** Treating depression as measured from the vertical; ignoring the observer's height; mislabelling the angle in the figure.

---

## Unit 6 — Mensuration

### 6.1 Areas Related to Circles

#### Sector and segment

**Formulas.** Circumference = 2πr; area = πr². For central angle θ: arc length = θ/360 × 2πr; **sector** area = θ/360 × πr². **Segment** area = sector area − area of triangle (minor segment) = θ/360 × πr² − ½ r² sin θ. Use π = 22/7 unless told otherwise.

**Worked example.** Sector of r = 14 cm, θ = 90°: area = ¼ × 22/7 × 196 = 154 cm². Arc = ¼ × 2 × 22/7 × 14 = 22 cm.

**Common errors.** Mixing arc length and area formulas; using diameter for r; segment = sector (forgetting to subtract triangle).

> **🧠 Mnemonic — Sector formulas**
> **"Fraction of the circle: θ over 360"**
> Arc = (θ/360) × circumference
> Sector = (θ/360) × area
> Segment = sector − triangle
> *Why it sticks:* a sector is just a slice — take the fraction of the whole pizza.

### 6.2 Surface Areas & Volumes

#### Combined solids

For combinations (cone on hemisphere, cylinder with hemispherical ends, etc.): total curved/surface area = sum of the exposed surfaces only; volume = sum of volumes. Conversion of solids (melting/recasting): volume is conserved.

| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cylinder | 2πrh | 2πr(r+h) | πr²h |
| Cone | πrl | πr(r+l) | ⅓πr²h |
| Sphere | — | 4πr² | 4/3 πr³ |
| Hemisphere | 2πr² | 3πr² | 2/3 πr³ |

l = √(r² + h²). Frustum: volume = ⅓πh(r₁² + r₂² + r₁r₂).

**Worked example.** A toy is a cone (r = 3, h = 4) on a hemisphere (r = 3). l = 5. Surface = πrl + 2πr² = π(15 + 18) = 33π ≈ 103.7 cm²; the joined base is not counted.

**Common errors.** Counting the joined circular face; using h instead of l in CSA of cone; forgetting to equate volumes when recasting.

> **🧠 Mnemonic — Volumes of round solids**
> **"Cylinder: pi-r-squared-h; Cone one-third of it; Sphere four-thirds pi-r-cubed"**
> Cylinder πr²h → cone ⅓ of that
> Hemisphere = half the sphere (2/3 πr³)
> *Why it sticks:* cone is one-third of its matching cylinder.

---

## Unit 7 — Statistics & Probability

### 7.1 Statistics

#### Mean, median, mode of grouped data

**Rules.** Class mark xᵢ = (upper + lower)/2.
- Mean (direct): x̄ = Σfᵢxᵢ / Σfᵢ. Assumed-mean: x̄ = a + Σfᵢdᵢ/Σfᵢ, dᵢ = xᵢ − a. Step-deviation: x̄ = a + h × Σfᵢuᵢ/Σfᵢ.
- Median = l + [(n/2 − cf)/f] × h.
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.
- Empirical: Mode = 3 Median − 2 Mean.
(l = lower limit of median/modal class, cf = cumulative frequency before it, f = its frequency, h = class size, f₁ = modal class frequency, f₀, f₂ = preceding/succeeding.)

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 5, 8, 7: n = 20, n/2 = 10. cf (before 10–20) = 5, f = 8: median = 10 + (10−5)/8 × 10 = 16.25.

**Common errors.** Not making the classes continuous first; using n instead of n/2; wrong cf (must be the cf of the class *before* the median class).

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median − 2 Mean — Mode is 3-2"**
> Mode = 3 × Median − 2 × Mean
> *Why it sticks:* the mode takes the larger weight ("3") from the median, the mean gets the "2".

### 7.2 Probability

**Definition.** **Probability** of an event E = (number of outcomes favourable to E) / (total number of equally likely outcomes). 0 ≤ P(E) ≤ 1; P(E) + P(not E) = 1; sure event = 1, impossible = 0.

#### Classical probability

**Key facts.** A die: 6 outcomes. A coin: 2. Pack of 52 cards: 26 red, 26 black, 4 suits × 13, 12 face cards, 4 aces. Sum of probabilities of all outcomes of an experiment = 1.

**Worked example.** Two coins tossed: sample space {HH, HT, TH, TT}. P(at least one head) = 3/4.

**Common errors.** Counting HT and TH as the same; counting favourable outcomes as a ratio to *unfavourable*; probabilities > 1.

> **🧠 Mnemonic — Cards in a pack**
> **"52 = 4 × 13; 12 face = 3 × 4"**
> 4 suits (♠ ♣ red ♥ ♦), each 13 cards
> Face cards: King, Queen, Jack in each suit → 12
> *Why it sticks:* 4 suits × 3 faces = 12.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM powers | "HCF = Heaviest Cuts Few, LCM = Large Collects Many" | HCF — smallest power, common primes only; LCM — greatest power, every prime |
| 2 | Zeroes and coefficients of a quadratic | "SPs: Sum = −b/a, Product = c/a" | S — Sum of zeroes = −b/a; P — Product of zeroes = c/a |
| 3 | Consistency of two lines | "ONE-ALL-NONE" | ONE — a₁/a₂ ≠ b₁/b₂ → one solution (intersecting); ALL — all three ratios equal → infinitely many (coincident); NONE — first two equal, third different → no solution (parallel) |
| 4 | Discriminant cases | "Positive-Two, Zero-Equal, Negative-None" | D > 0 — two distinct real roots; D = 0 — equal real roots; D < 0 — no real roots |
| 5 | AP formulas | "a plus n-minus-one d; half-n times first-plus-last" | aₙ = a + (n−1)d; Sₙ = n/2 (a + l) |
| 6 | Section formula pattern | "Cross-multiply, then divide by the sum" | m₁ multiplies the second point's x or y; m₂ multiplies the first point's x or y; Divide by m₁ + m₂ |
| 7 | Similarity criteria | "AAA, SSS, SAS — Always See Similar" | AA(A) — angle–angle(–angle); SSS — sides proportional; SAS — included angle plus proportional sides |
| 8 | Tangent facts | "PEP: Perpendicular, Equal, Pair" | P — tangent ⟂ radius at contact; E — tangents from external point Equal; P — Pair of tangents from outside point |
| 9 | Trig ratios | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 10 | sin values at 0°, 30°, 45°, 60°, 90° | √0/2, √1/2, √2/2, √3/2, √4/2 | sin: 0, 1/2, 1/√2, √3/2, 1 (cos is the same list reversed) |
| 11 | Sector formulas | "Fraction of the circle: θ over 360" | Arc = (θ/360) × circumference; Sector = (θ/360) × area; Segment = sector − triangle |
| 12 | Volumes of round solids | "Cylinder: pi-r-squared-h; Cone one-third of it; Sphere four-thirds pi-r-cubed" | Cylinder πr²h → cone ⅓ of that; Hemisphere = half the sphere (2/3 πr³) |
| 13 | Empirical relation | "Mode = 3 Median − 2 Mean — Mode is 3-2" | Mode = 3 × Median − 2 × Mean |
| 14 | Cards in a pack | "52 = 4 × 13; 12 face = 3 × 4" | 4 suits (♠ ♣ red ♥ ♦), each 13 cards; Face cards: King, Queen, Jack in each suit → 12 |

---

## Sources

- NCERT Mathematics Class 10 (rationalised, 2023 onward); BSEB/BSTBPC edition.
- BSEB model papers: https://biharboardonline.bihar.gov.in
- BSTBPC: https://bstbpc.gov.in
- Parent syllabus: `../BR_Class-10.md` (BSEB Class 10, 2026-27).
