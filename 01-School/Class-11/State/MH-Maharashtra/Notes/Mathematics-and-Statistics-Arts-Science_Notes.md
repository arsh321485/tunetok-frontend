---
notes_for: school|MH|Class-11|Science-PCM
board: MSBSHSE (Maharashtra State Board), Balbharati
level: Class 11 / FYJC (Senior Secondary) - Science
subject: Mathematics and Statistics (Arts and Science)
textbook: Mathematics and Statistics (Arts and Science) Part I and Part II, Standard Eleven (Balbharati, Pune, 2019 edition)
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-12
---

# Maharashtra Class 11 (FYJC) — Mathematics and Statistics (Arts and Science): Complete Study Notes
*Based on section 3.3 of `../MH_Class-11_Science-PCM.md` · Textbook: Mathematics and Statistics (Arts and Science) Parts I and II, Standard Eleven (Balbharati, 2019) · Pattern: 80 theory + 20 internal. This is the Arts/Science book pair, not the Commerce variant.*

## How to use these notes
18 chapters (9 in Part I, 9 in Part II), each a `##` section. Each sub-topic from the syllabus table has its own `###` numbered Part.Chapter.Sub-topic (e.g. I.2.3 = Part I, Chapter 2, third sub-topic). Blocks: Definition, Key facts, Rules, Worked example, Common errors, and a mnemonic wherever a list or sequence exists. Angles are in radians unless degrees are shown. All mnemonics are collected in the final **Mnemonics Master List**.

> ⚠️ Unverified — the syllabus table is a summary; the Balbharati 2019 textbook's exact chapter wording and which advanced results (e.g. 3-D ab-initio forms, some conic tangent forms, exponential and logarithmic series) are examinable may differ. Results here are standard mathematics; confirm scope against the current Balbharati book and the college's guidance.

---

## Part I — Chapter 1: Angle and Its Measurement

### I.1.1 Directed angles

**Definition.** A **directed angle** is the amount of rotation of a ray (the initial side) about its fixed end-point (the vertex) to a final position (the terminal side). Anticlockwise rotation gives a **positive** angle; clockwise rotation gives a **negative** angle.

**Key facts**
1. One full anticlockwise turn = 360° (or 2π rad); a straight angle = 180°; a right angle = 90°.
2. The magnitude of rotation is not limited to 360°; angles such as 450° or -720° are allowed.
3. Two directed angles can have the same initial and terminal sides yet differ by whole turns.

**Rules.** Sign convention: anticlockwise = +, clockwise = -. Angle = (terminal position) - (initial position) in the sense of rotation.

**Worked example.** A ray rotates 1¼ turns clockwise. Angle = -(1.25 × 360°) = -450°.

**Common errors.** Ignoring direction and writing +450°; treating angles as always less than 360°.

### I.1.2 Sexagesimal (degree) and circular (radian) systems and conversion

**Definition.** In the **sexagesimal system** a right angle is divided into 90 degrees, 1° = 60 minutes (60′), 1′ = 60 seconds (60″). In the **circular system** the unit is the **radian**: the angle subtended at the centre of a circle by an arc equal in length to the radius. 1 radian is written 1ᶜ.

**Key facts**
1. π radians = 180°, so 1ᶜ = 180°/π ≈ 57°17′45″ (taking π = 22/7 or 3.1416).
2. 1° = π/180 radian ≈ 0.01746 rad.
3. The radian measure of an angle is independent of the circle's radius.

**Rules**
- Degrees to radians: radian = degree × (π/180).
- Radians to degrees: degree = radian × (180/π).

**Worked example.** Convert 75° to radians: 75 × π/180 = 5π/12. Convert 3π/4 rad to degrees: (3π/4) × 180/π = 135°.

**Common errors.** Using 360 instead of 180 in the conversion factor; forgetting that degree-minute-second conversions are base 60, not base 10 (e.g. 30′ = 0.5°, not 0.30°).

> **🧠 Mnemonic — Angle conversion factors**
> **"PI = 180"**
> D → R: multiply by π/180 (degree is the Denominator side: 180 below)
> R → D: multiply by 180/π (radian's π cancels)
> *Why it sticks:* the unit you want to remove must cancel, so put its measure of a half-turn (180° or π) in the denominator.

### I.1.3 Length of an arc

**Definition.** The **length of an arc** of a circle of radius r that subtends an angle θ (in radians) at the centre is l = rθ.

**Key facts**
1. θ must be in radians; for an angle of n° the arc is l = (πrn)/180.
2. Perimeter of a sector = 2r + l = r(2 + θ).
3. The whole circumference is the special case θ = 2π, giving 2πr.

**Rules.** l = rθ (l and r in the same length unit; θ in radians, a pure number).

**Worked example.** A pendulum of length 21 cm swings through 60°. θ = π/3, so l = 21 × π/3 = 7π = 22 cm (π = 22/7).

**Common errors.** Substituting θ in degrees into l = rθ; mixing units of l and r.

### I.1.4 Area of a sector

**Definition.** The **area of a sector** of a circle of radius r and central angle θ (radians) is A = ½r²θ.

**Key facts**
1. A = ½ r l, where l = rθ is the arc length.
2. For θ in degrees, A = (θ/360) × πr².
3. Area of the minor segment = ½r²(θ − sin θ).

**Rules.** A = ½r²θ, valid only when θ is in radians.

**Worked example.** Sector of radius 10 cm and angle 36° = π/5 rad: A = ½ × 100 × π/5 = 10π ≈ 31.4 cm².

**Common errors.** Forgetting the ½; using degrees in A = ½r²θ.

### I.1.5 Angles in standard position and coterminal angles

**Definition.** An angle is in **standard position** when its vertex is at the origin and its initial side lies along the positive x-axis. Two angles in standard position are **coterminal** if they have the same terminal side.

**Key facts**
1. Coterminal angles differ by an integral multiple of 360° (2π): θ and θ + 360°n.
2. The quadrant of an angle is the quadrant in which its terminal side lies; angles with terminal side on an axis are **quadrantal**.
3. Coterminal angles have identical trigonometric ratios.

**Rules.** General coterminal angle: θ + 2nπ, n ∈ Z.

**Worked example.** Find an angle between 0° and 360° coterminal with -400°: -400° + 720° = 320° (fourth quadrant).

**Common errors.** Adding 180° instead of 360°; not reducing to the principal range before judging the quadrant.

---

## Part I — Chapter 2: Trigonometry – I

### I.2.1 Trigonometric ratios of any angle

**Definition.** For a point P(x, y) on the terminal side of an angle θ in standard position, with r = √(x² + y²) > 0: sin θ = y/r, cos θ = x/r, tan θ = y/x, cosec θ = r/y, sec θ = r/x, cot θ = x/y. These are the **trigonometric ratios** of any angle.

**Key facts**
1. cosec, sec, cot are the reciprocals of sin, cos, tan.
2. Ratios depend only on θ, not on the choice of P.
3. Undefined cases: tan and sec when x = 0; cot and cosec when y = 0.
4. Standard values: sin 0°,30°,45°,60°,90° = 0, ½, 1/√2, √3/2, 1; cos is the same list reversed.

**Rules.** tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.

**Worked example.** P(−3, 4): r = 5, so sin θ = 4/5, cos θ = −3/5, tan θ = −4/3.

**Common errors.** Taking r as x + y; dropping the sign of x or y.

### I.2.2 Signs in the four quadrants

**Definition.** The sign of each ratio depends on the quadrant of the terminal side, because x and y change sign.

**Key facts**
1. Quadrant I: all ratios positive. II: only sin (and cosec) positive. III: only tan (and cot) positive. IV: only cos (and sec) positive.

**Rules.** The sign is that of the ratio's x/y/r expression with r always positive.

**Worked example.** θ = 210° is in quadrant III: sin 210° < 0, cos 210° < 0, tan 210° > 0.

**Common errors.** Assuming cos is positive in quadrant II.

> **🧠 Mnemonic — Positive ratios by quadrant (I to IV)**
> **"All Students Take Coffee" (ASTC)**
> A — All positive (I)
> S — Sine (and cosec) positive (II)
> T — Tangent (and cot) positive (III)
> C — Cosine (and sec) positive (IV)
> *Why it sticks:* read anticlockwise starting from quadrant I; the letters trace the quadrants in order.

### I.2.3 Ratios of allied angles

**Definition.** **Allied angles** are angles of the form (90° ± θ), (180° ± θ), (270° ± θ), (360° ± θ) and −θ; their ratios are expressible through those of θ.

**Key facts**
1. sin(−θ) = −sin θ, cos(−θ) = cos θ, tan(−θ) = −tan θ.
2. sin(90°−θ) = cos θ, cos(90°−θ) = sin θ, tan(90°−θ) = cot θ.
3. sin(180°−θ) = sin θ, cos(180°−θ) = −cos θ; sin(180°+θ) = −sin θ, cos(180°+θ) = −cos θ.
4. sin(360°−θ) = −sin θ, cos(360°−θ) = cos θ.

**Rules.** For (90° or 270°) ± θ the ratio changes to its co-ratio (sin ↔ cos, tan ↔ cot); for (180° or 360°) ± θ it stays the same. The sign is taken from the quadrant of the original angle (treating θ as acute).

**Worked example.** sin 150° = sin(180° − 30°) = sin 30° = ½. cos 300° = cos(360° − 60°) = cos 60° = ½.

**Common errors.** Changing the ratio for 180° multiples; getting the sign from θ rather than from the quadrant of the combined angle.

> **🧠 Mnemonic — When does the ratio change?**
> **"Odd multiples of 90 flip, even multiples stay"**
> 90°, 270° (odd multiples of 90°) — sin ⇄ cos, tan ⇄ cot
> 180°, 360° (even multiples of 90°) — ratio unchanged
> Then fix the sign by ASTC.
> *Why it sticks:* a quarter-turn (odd) swaps the axis you measure along; a half-turn (even) keeps it.

### I.2.4 Periodicity and fundamental identities

**Definition.** A function f is **periodic** with period p if f(θ + p) = f(θ) for all θ in its domain, p being the smallest positive such number. The **fundamental identities** hold for all θ for which both sides are defined.

**Key facts**
1. sin, cos, cosec, sec have period 2π; tan and cot have period π.
2. sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
3. Ranges: −1 ≤ sin θ, cos θ ≤ 1; |sec θ|, |cosec θ| ≥ 1; tan, cot take all real values.

**Rules.** sin(θ + 2nπ) = sin θ, tan(θ + nπ) = tan θ, n ∈ Z.

**Worked example.** Prove (1 − sin²θ) sec²θ = 1: LHS = cos²θ × (1/cos²θ) = 1.

**Common errors.** Taking the period of tan as 2π; writing sin²θ + cos²θ = 0.

> **🧠 Mnemonic — Pythagorean identities**
> **"1 + tan = sec, 1 + cot = cosec (squared)"**
> sin² + cos² = 1 (divide by cos² to get 1 + tan² = sec²; divide by sin² to get 1 + cot² = cosec²)
> *Why it sticks:* only one identity needs remembering; the other two are obtained by division.

### I.2.5 Graphs of the trigonometric functions

**Definition.** The **graph** of a trigonometric function plots y = f(x) with x in radians; graphs are periodic curves.

**Key facts**
1. y = sin x and y = cos x: wave between −1 and 1, period 2π; cos x is sin x shifted left by π/2.
2. y = tan x: period π, vertical asymptotes at x = (2n+1)π/2, range R, increasing in each branch.
3. sin x and tan x are odd (symmetric about origin); cos x is even (symmetric about the y-axis).
4. sin x = 0 at x = nπ; cos x = 0 at x = (2n+1)π/2.

**Rules.** For y = a sin(bx): amplitude |a|, period 2π/|b|.

**Worked example.** y = 3 sin 2x has amplitude 3 and period π.

**Common errors.** Drawing tan x without asymptotes; using degrees on the x-axis while using π scale.

### I.2.6 Polar coordinates

**Definition.** In the **polar coordinate system** a point P is located by (r, θ): r = distance from the pole O, θ = angle of OP from the polar axis (positive x-axis) measured anticlockwise.

**Key facts**
1. Polar to Cartesian: x = r cos θ, y = r sin θ.
2. Cartesian to polar: r = √(x² + y²), tan θ = y/x (choose θ in the correct quadrant).
3. A point has infinitely many polar representations: (r, θ + 2nπ).

**Rules.** Use the quadrant of (x, y) to fix θ, not the calculator value of tan⁻¹(y/x) alone.

**Worked example.** (1, √3): r = 2, tan θ = √3 and the point lies in quadrant I, so θ = π/3; polar form (2, π/3).

**Common errors.** Taking θ = tan⁻¹(y/x) blindly for points in quadrants II and III.

---

## Part I — Chapter 3: Trigonometry – II

### I.3.1 Compound-angle (sum and difference) formulae

**Definition.** The **compound-angle formulae** express trigonometric ratios of A ± B in terms of ratios of A and B.

**Key facts**
1. sin(A ± B) = sin A cos B ± cos A sin B.
2. cos(A ± B) = cos A cos B ∓ sin A sin B.
3. tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).
4. cot(A + B) = (cot A cot B − 1)/(cot A + cot B).

**Rules.** Valid where all quantities are defined (tan formulae need cos A, cos B, cos(A ± B) ≠ 0).

**Worked example.** sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).

**Common errors.** Writing sin(A+B) = sin A + sin B; wrong sign in the cos formula (sign in the result is opposite to the sign in the angle).

> **🧠 Mnemonic — Signs in sin and cos sum/difference formulae**
> **"Sin keeps, Cos flips"**
> sin(A ± B): sign stays the same as in the angle (sin A cos B ± cos A sin B)
> cos(A ± B): sign is reversed (cos A cos B ∓ sin A sin B)
> *Why it sticks:* cosine is the "contrary" one.

### I.3.2 Multiple- and sub-multiple-angle formulae

**Definition.** **Multiple-angle** formulae give ratios of 2A, 3A in terms of A; **sub-multiple** formulae give ratios of A in terms of A/2 (or equivalent).

**Key facts**
1. sin 2A = 2 sin A cos A = 2 tan A/(1 + tan²A).
2. cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A = (1 − tan²A)/(1 + tan²A).
3. tan 2A = 2 tan A/(1 − tan²A).
4. sin 3A = 3 sin A − 4 sin³A; cos 3A = 4cos³A − 3 cos A; tan 3A = (3 tan A − tan³A)/(1 − 3tan²A).
5. 2cos²A = 1 + cos 2A; 2sin²A = 1 − cos 2A.

**Rules.** Replace A by A/2 to obtain the sub-multiple forms, e.g. sin A = 2 sin(A/2) cos(A/2).

**Worked example.** If sin A = 3/5 (A acute): cos A = 4/5, so sin 2A = 2(3/5)(4/5) = 24/25.

**Common errors.** Writing sin 2A = 2 sin A; confusing the three forms of cos 2A.

### I.3.3 Factorisation and defactorisation formulae

**Definition.** **Factorisation formulae** convert a sum/difference of ratios into a product; **defactorisation formulae** convert a product into a sum/difference.

**Key facts**
1. sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2); sin C − sin D = 2 cos((C+D)/2) sin((C−D)/2).
2. cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2); cos C − cos D = −2 sin((C+D)/2) sin((C−D)/2).
3. 2 sin A cos B = sin(A+B) + sin(A−B); 2 cos A sin B = sin(A+B) − sin(A−B).
4. 2 cos A cos B = cos(A+B) + cos(A−B); 2 sin A sin B = cos(A−B) − cos(A+B).

**Rules.** Defactorisation is obtained by adding/subtracting the compound-angle formulae.

**Worked example.** sin 75° + sin 15° = 2 sin 45° cos 30° = 2(1/√2)(√3/2) = √3/√2 = √6/2.

**Common errors.** Losing the minus in cos C − cos D; mixing which half-angle goes in sin and which in cos.

> **🧠 Mnemonic — Sum-to-product patterns**
> **"Sin+Sin = Sin·Cos, Cos+Cos = Cos·Cos"**
> sin + sin → 2 sin(avg) cos(half-diff)
> cos + cos → 2 cos(avg) cos(half-diff)
> cos − cos → −2 sin(avg) sin(half-diff)
> *Why it sticks:* the first letter of the product often repeats the type of the sum; only the cosine difference changes to sine and a minus.

### I.3.4 Trigonometric functions of angles of a triangle

**Definition.** For a triangle ABC, A + B + C = π, so each angle is expressible through the other two: sin(B + C) = sin A, etc.

**Key facts**
1. sin(A+B) = sin C; cos(A+B) = −cos C; tan(A+B) = −tan C.
2. sin((B+C)/2) = cos(A/2); cos((B+C)/2) = sin(A/2).
3. In any triangle: tan A + tan B + tan C = tan A tan B tan C; sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C.
4. cos A + cos B + cos C = 1 + 4 sin(A/2) sin(B/2) sin(C/2).

**Rules.** Replace C by π − (A + B) and apply allied-angle rules.

**Worked example.** If A + B + C = π, tan A + tan B + tan C: tan(A+B) = −tan C ⇒ (tan A + tan B)/(1 − tan A tan B) = −tan C ⇒ tan A + tan B + tan C = tan A tan B tan C.

**Common errors.** Writing A + B + C = 180 and then mixing π and degrees; forgetting the minus in cos(A + B) = −cos C.

### I.3.5 The sine rule, cosine rule, projection rule

**Definition.** Let a, b, c be sides opposite A, B, C and R the circumradius.

**Key facts**
1. **Sine rule:** a/sin A = b/sin B = c/sin C = 2R.
2. **Cosine rule:** a² = b² + c² − 2bc cos A (and cyclic); cos A = (b² + c² − a²)/(2bc).
3. **Projection rule:** a = b cos C + c cos B (and cyclic).

**Rules.** Use the sine rule for AAS/ASA/SSA data; the cosine rule for SAS/SSS.

**Worked example.** a = 7, b = 8, C = 60°: c² = 49 + 64 − 2(7)(8)(½) = 57, so c = √57.

**Common errors.** Using the sine rule for SAS data; sign error in the cosine rule (it is minus 2bc cos A).

> **🧠 Mnemonic — Which rule when**
> **"SAS and SSS need Cosine; ASA, AAS need Sine"**
> S-A-S → cosine rule
> S-S-S → cosine rule
> A-S-A / A-A-S → sine rule
> *Why it sticks:* Cosine for "Corner-sandwich" (SAS) and "Sides only" (SSS).

### I.3.6 Half-angle formulae, Heron's formula

**Definition.** With semi-perimeter s = (a + b + c)/2, the **half-angle formulae** express A/2 in terms of the sides; **Heron's formula** gives the area of the triangle.

**Key facts**
1. sin(A/2) = √[(s−b)(s−c)/(bc)]; cos(A/2) = √[s(s−a)/(bc)]; tan(A/2) = √[(s−b)(s−c)/(s(s−a))].
2. Area Δ = ½ bc sin A = √[s(s−a)(s−b)(s−c)] (Heron).
3. Circumradius R = abc/(4Δ); inradius r = Δ/s.

**Rules.** s − a, s − b, s − c must all be positive (triangle inequality).

**Worked example.** a = 13, b = 14, c = 15: s = 21; Δ = √(21 × 8 × 7 × 6) = √7056 = 84.

**Common errors.** Using perimeter instead of semi-perimeter s; forgetting the square root.

### I.3.7 Inverse trigonometric functions and their principal values

**Definition.** The **inverse trigonometric function** sin⁻¹ x (also arcsin x) is the angle whose sine is x, restricted to its **principal value branch** so that it is a function.

**Key facts**
1. sin⁻¹: [−1,1] → [−π/2, π/2]; cos⁻¹: [−1,1] → [0, π]; tan⁻¹: R → (−π/2, π/2).
2. cosec⁻¹: R−(−1,1) → [−π/2, π/2] excluding 0; sec⁻¹: R−(−1,1) → [0, π] excluding π/2; cot⁻¹: R → (0, π).
3. sin⁻¹(−x) = −sin⁻¹ x; cos⁻¹(−x) = π − cos⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x.
4. sin⁻¹ x + cos⁻¹ x = π/2; tan⁻¹ x + cot⁻¹ x = π/2.

**Rules.** sin(sin⁻¹ x) = x for x in [−1,1]; sin⁻¹(sin θ) = θ only if θ is in [−π/2, π/2].

**Worked example.** cos⁻¹(−½) = π − cos⁻¹(½) = π − π/3 = 2π/3.

**Common errors.** Reading sin⁻¹ x as 1/sin x; giving 7π/6 as sin⁻¹(−½) (the principal value is −π/6).

> **🧠 Mnemonic — Principal value ranges**
> **"Sin and Tan stay Around zero; Cos and Cot stay Positive from zero"**
> sin⁻¹, tan⁻¹ (and cosec⁻¹) → symmetric about 0 (−π/2 to π/2)
> cos⁻¹ (sec⁻¹), cot⁻¹ → start at 0 and run up to π
> *Why it sticks:* the "co" functions begin at zero and go to π.

---

## Part I — Chapter 4: Determinants and Matrices

### I.4.1 Determinants of order 2 and 3

**Definition.** A **determinant** is a number associated with a square array. For order 2: |a b; c d| = ad − bc. For order 3, expand along a row: |A| = a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁).

**Key facts**
1. The value is the same by expansion along any row or column (with the correct sign pattern + − + / − + − / + − +).
2. Expanding along a row or column with many zeros is quickest.

**Rules.** Sign of the element in position (i, j) is (−1)^(i+j).

**Worked example.** |1 2 3; 0 1 4; 5 6 0| = 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1.

**Common errors.** Forgetting the alternating sign for the middle term; treating the determinant as a matrix (it is a number).

### I.4.2 Properties of determinants

**Definition.** The **properties of determinants** allow simplification before expansion.

**Key facts**
1. |A| = |Aᵀ| (rows and columns interchange gives the same value).
2. Interchanging two rows (or columns) changes the sign.
3. Two identical rows (or columns) ⇒ determinant = 0; a zero row ⇒ 0.
4. Multiplying one row by k multiplies the determinant by k; so for order n, |kA| = kⁿ|A|.
5. Adding a multiple of one row to another does not change the value.
6. If each element of a row is a sum of two terms, the determinant splits into a sum of two determinants.

**Rules.** Use R₂ → R₂ − kR₁ type operations to create zeros.

**Worked example.** |2 4; 1 2| has proportional rows (R₁ = 2R₂), so the value is 4 − 4 = 0.

**Common errors.** Believing |A + B| = |A| + |B|; forgetting that scaling a row scales the determinant.

### I.4.3 Minors and cofactors

**Definition.** The **minor** Mᵢⱼ of element aᵢⱼ is the determinant obtained by deleting the i-th row and j-th column. The **cofactor** is Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts**
1. |A| = Σⱼ aᵢⱼCᵢⱼ (expansion along row i).
2. Sum of products of elements of one row with cofactors of another row = 0.

**Rules.** Cofactor = signed minor.

**Worked example.** In A = |1 2 3; 4 5 6; 7 8 9|, M₁₁ = 45 − 48 = −3; C₁₂ = −(36 − 42) = 6.

**Common errors.** Omitting the sign factor (−1)^(i+j); deleting the wrong row or column.

### I.4.4 **Cramer's rule** and consistency of a system of linear equations

**Definition.** **Cramer's rule** solves a linear system with as many equations as unknowns using determinants. For a₁x + b₁y = c₁, a₂x + b₂y = c₂: D = |a₁ b₁; a₂ b₂|, Dₓ = |c₁ b₁; c₂ b₂|, D_y = |a₁ c₁; a₂ c₂|.

**Key facts**
1. If D ≠ 0: unique solution x = Dₓ/D, y = D_y/D (system consistent).
2. If D = 0 and at least one of Dₓ, D_y ≠ 0: no solution (inconsistent).
3. If D = Dₓ = D_y = 0: infinitely many solutions or none; check by inspection (dependent equations give infinite solutions).
4. For three variables, z = D_z/D likewise.

**Rules.** Replace the column of the unknown being found by the constants column.

**Worked example.** x + y = 5, x − y = 1: D = −2, Dₓ = −6, D_y = −4, so x = 3, y = 2.

**Common errors.** Replacing the wrong column; concluding "no solution" whenever D = 0.

### I.4.5 Area of a triangle and the condition for collinearity

**Definition.** For vertices (x₁,y₁), (x₂,y₂), (x₃,y₃), the **area of a triangle** is ½ |x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1| (absolute value).

**Key facts**
1. Three points are **collinear** iff this determinant = 0.
2. The sign of the determinant depends on the order (clockwise/anticlockwise) of the vertices; area uses its modulus.

**Rules.** Area = ½ |Δ|.

**Worked example.** Points (1,1), (2,3), (3,5): |1 1 1; 2 3 1; 3 5 1| = 1(3−5) − 1(2−3) + 1(10−9) = −2 + 1 + 1 = 0, so collinear.

**Common errors.** Not taking the modulus; forgetting the column of 1s.

### I.4.6 Matrices — types, algebra of matrices, transpose, symmetric and skew-symmetric matrices

**Definition.** A **matrix** is a rectangular array of numbers (order m × n). Types: row, column, square, zero, diagonal, scalar, identity (I), triangular. Operations: addition (same order), scalar multiplication, multiplication, transpose.

**Key facts**
1. Product AB exists only if columns of A = rows of B; (AB)ᵢⱼ = Σ aᵢₖbₖⱼ. Order (m×n)(n×p) = m×p.
2. Matrix multiplication is generally not commutative: AB ≠ BA; it is associative and distributive.
3. AI = IA = A. (AB)ᵀ = BᵀAᵀ; (Aᵀ)ᵀ = A.
4. **Symmetric:** Aᵀ = A. **Skew-symmetric:** Aᵀ = −A (diagonal entries are 0). Every square matrix = symmetric part ½(A + Aᵀ) + skew part ½(A − Aᵀ).

**Rules.** AB = 0 does not imply A = 0 or B = 0.

**Worked example.** A = [1 2; 3 4], B = [0 1; 1 0]: AB = [2 1; 4 3]; BA = [3 4; 1 2] — different.

**Common errors.** Multiplying element-by-element; assuming (AB)ᵀ = AᵀBᵀ; wrong order for multiplication.

> **🧠 Mnemonic — Matrix multiplication compatibility**
> **"Inner match, outer result"**
> (m × n)(n × p): the inner numbers n must match; the outer numbers m × p give the order of the product.
> *Why it sticks:* picture the two n's shaking hands in the middle.

### I.4.7 Elementary transformations

**Definition.** **Elementary transformations** (row/column operations) on a matrix: (i) interchange Rᵢ ↔ Rⱼ; (ii) multiply a row by a non-zero k, Rᵢ → kRᵢ; (iii) add k times a row to another, Rᵢ → Rᵢ + kRⱼ. The same applies to columns (C).

**Key facts**
1. They do not alter the rank/equivalence of the matrix, and each can be undone by an elementary operation of the same type.
2. They are used to reduce a matrix to a triangular or identity form.

**Rules.** Do not mix row and column operations when finding an inverse in the same pass.

**Worked example.** [1 2; 3 4] with R₂ → R₂ − 3R₁ becomes [1 2; 0 −2].

**Common errors.** Multiplying a row by 0; mixing row and column operations in an inverse computation.

### I.4.8 Inverse of a matrix by adjoint and by elementary transformations

**Definition.** The **inverse** A⁻¹ of a square matrix A satisfies AA⁻¹ = A⁻¹A = I; it exists iff |A| ≠ 0 (A is non-singular). The **adjoint** adj A is the transpose of the cofactor matrix.

**Key facts**
1. A⁻¹ = (1/|A|) adj A. A·adj A = |A| I.
2. (AB)⁻¹ = B⁻¹A⁻¹. (A⁻¹)⁻¹ = A.
3. For 2×2 A = [a b; c d]: A⁻¹ = (1/(ad − bc)) [d −b; −c a].
4. By elementary transformations: write [A | I] and apply row operations until it becomes [I | A⁻¹].

**Rules.** Use only row operations (or only column operations) in the elementary method.

**Worked example.** A = [2 1; 5 3]: |A| = 1, A⁻¹ = [3 −1; −5 2].

**Common errors.** Using the cofactor matrix without transposing; (AB)⁻¹ = A⁻¹B⁻¹ (wrong order).

### I.4.9 Solution of simultaneous equations by the matrix method and by the method of reduction

**Definition.** A system AX = B (A coefficient matrix, X unknowns, B constants) is solved by the **matrix method** X = A⁻¹B when |A| ≠ 0, and by the **method of reduction** by reducing [A | B] to row-echelon form.

**Key facts**
1. |A| ≠ 0: unique solution X = A⁻¹B.
2. |A| = 0: reduce the augmented matrix; a row [0 0 0 | k], k ≠ 0, shows inconsistency; a zero row shows infinitely many solutions.

**Rules.** Use R operations on the augmented matrix; back-substitute.

**Worked example.** x + y = 3, 2x + 3y = 8: A = [1 1; 2 3], |A| = 1, A⁻¹ = [3 −1; −2 1]; X = A⁻¹B = [9 − 8; −6 + 8] = [1; 2]. So x = 1, y = 2.

**Common errors.** Writing X = BA⁻¹ (wrong order); wrong constants column.

---

## Part I — Chapter 5: Straight Line

### I.5.1 Locus and its equation

**Definition.** A **locus** is the set of all points (and only those points) satisfying a given geometric condition. Its **equation** is the algebraic relation satisfied by the coordinates of every point of the locus and by no other point.

**Key facts**
1. To find a locus: take a general point P(h, k), translate the condition into an equation in h and k, then replace (h, k) by (x, y).
2. Distance between (x₁,y₁) and (x₂,y₂) is √[(x₂−x₁)² + (y₂−y₁)²].
3. Section formula (internal, m:n): ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)).

**Rules.** Check that the final equation represents exactly the required set of points.

**Worked example.** Locus of a point equidistant from A(1,0) and B(−1,0): (h−1)² + k² = (h+1)² + k² ⇒ −2h = 2h ⇒ h = 0; locus is the y-axis, x = 0.

**Common errors.** Leaving the answer in (h, k); squaring and introducing extra points.

### I.5.2 Slope

**Definition.** The **slope** (gradient) m of a non-vertical line is the tangent of the angle θ it makes with the positive x-axis (measured anticlockwise): m = tan θ.

**Key facts**
1. Through (x₁,y₁) and (x₂,y₂): m = (y₂ − y₁)/(x₂ − x₁).
2. Parallel lines: m₁ = m₂. Perpendicular lines: m₁m₂ = −1.
3. Horizontal line: m = 0; vertical line: slope undefined.
4. Three points are collinear iff slopes of any two pairs are equal.

**Rules.** θ is taken as the inclination, 0° ≤ θ < 180°.

**Worked example.** (2, 3) and (5, 9): m = 6/3 = 2; a perpendicular line has slope −½.

**Common errors.** Subtracting coordinates in a mixed order; claiming vertical lines have slope 0.

### I.5.3 The various forms of the equation of a line — slope-intercept, point-slope, two-point, double-intercept, normal and general form

**Definition.** A line can be written in several standard **forms** depending on the given data.

**Key facts**
1. Slope-intercept: y = mx + c. Point-slope: y − y₁ = m(x − x₁).
2. Two-point: (y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁).
3. Double-intercept: x/a + y/b = 1 (x-intercept a, y-intercept b).
4. Normal form: x cos α + y sin α = p, with p the (positive) perpendicular distance from the origin and α the angle the normal makes with the +x-axis.
5. General form: Ax + By + C = 0; slope = −A/B, y-intercept = −C/B.
6. Axes: x-axis y = 0; y-axis x = 0; line parallel to the x-axis y = k.

**Rules.** Convert to the form that makes the required quantity visible.

**Worked example.** Line through (1, 2) with slope 3: y − 2 = 3(x − 1) ⇒ 3x − y − 1 = 0.

**Common errors.** Using intercept form for lines through the origin (intercepts are 0); sign of p in normal form.

> **🧠 Mnemonic — Forms of a line**
> **"SPIT-NG"**
> S — Slope-intercept (y = mx + c)
> P — Point-slope
> I — Intercept (double-intercept)
> T — Two-point
> N — Normal form
> G — General form
> *Why it sticks:* one pronounceable tag lists all six forms.

### I.5.4 Angle between two lines

**Definition.** The **angle between two lines** with slopes m₁, m₂ is the acute (or obtuse) angle θ given by tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.

**Key facts**
1. Parallel: m₁ = m₂ (θ = 0). Perpendicular: 1 + m₁m₂ = 0.
2. For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0: tan θ = |(a₁b₂ − a₂b₁)/(a₁a₂ + b₁b₂)|.
3. Parallel iff a₁/a₂ = b₁/b₂; perpendicular iff a₁a₂ + b₁b₂ = 0.

**Rules.** The modulus gives the acute angle; drop it to get the angle from line 1 to line 2.

**Worked example.** m₁ = 1, m₂ = 3: tan θ = |(1−3)/(1+3)| = ½, so θ = tan⁻¹(½).

**Common errors.** Using m₁m₂ − 1 in the denominator; forgetting vertical-line cases.

### I.5.5 Distance of a point from a line

**Definition.** The **perpendicular distance** of a point (x₁, y₁) from the line Ax + By + C = 0 is d = |Ax₁ + By₁ + C| / √(A² + B²).

**Key facts**
1. Distance of the origin: |C|/√(A² + B²).
2. The sign of Ax₁ + By₁ + C tells which side of the line the point lies on.

**Rules.** The line must be in the form Ax + By + C = 0 (all terms on one side).

**Worked example.** Distance of (3, 4) from 3x + 4y − 5 = 0: |9 + 16 − 5|/5 = 4.

**Common errors.** Forgetting the modulus; not moving constants to one side first.

### I.5.6 Distance between parallel lines

**Definition.** The **distance between parallel lines** Ax + By + C₁ = 0 and Ax + By + C₂ = 0 is |C₁ − C₂|/√(A² + B²).

**Key facts**
1. Equations must have identical coefficients of x and y (scale first if necessary).
2. Equivalent: take any point on one line and use the point-to-line distance.

**Rules.** d = |C₁ − C₂|/√(A² + B²).

**Worked example.** 3x + 4y − 10 = 0 and 6x + 8y + 5 = 0: rewrite second as 3x + 4y + 5/2 = 0, so d = |−10 − 5/2|/5 = 12.5/5 = 2.5.

**Common errors.** Applying the formula without making coefficients equal.

### I.5.7 The family of lines through the point of intersection of two lines

**Definition.** The **family of lines** through the intersection of L₁ ≡ a₁x + b₁y + c₁ = 0 and L₂ ≡ a₂x + b₂y + c₂ = 0 is L₁ + λL₂ = 0, λ a parameter.

**Key facts**
1. Every member passes through the point of intersection of L₁ and L₂.
2. λ is fixed by one additional condition (a point, slope, or distance).

**Rules.** Substitute the given condition into L₁ + λL₂ = 0 and solve for λ.

**Worked example.** Line through the intersection of x + y − 3 = 0 and 2x − y = 0 and through (1, 0): (1 + 0 − 3) + λ(2 − 0) = 0 ⇒ λ = 1, so (x + y − 3) + (2x − y) = 0 ⇒ 3x − 3 = 0, i.e. x = 1. (Check: the lines meet at (1, 2), which lies on x = 1.)

**Common errors.** Losing the case where L₂ itself is the required line (λ → ∞).

---

## Part I — Chapter 6: Circle

### I.6.1 The standard, centre-radius and general equation of a circle

**Definition.** A **circle** is the locus of a point moving at a constant distance (radius r) from a fixed point (centre C).

**Key facts**
1. Standard form (centre at origin): x² + y² = r².
2. Centre-radius form: (x − h)² + (y − k)² = r², centre (h, k).
3. General form: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g² + f² − c).
4. Real circle iff g² + f² − c > 0; point circle if = 0.

**Rules.** Coefficients of x² and y² must be equal and there must be no xy term.

**Worked example.** x² + y² − 6x + 4y − 12 = 0: g = −3, f = 2, c = −12; centre (3, −2); r = √(9 + 4 + 12) = 5.

**Common errors.** Taking centre as (g, f) instead of (−g, −f); forgetting the minus under the root: r = √(g² + f² − c).

### I.6.2 The diameter form

**Definition.** The **diameter form** of the circle with end-points of a diameter A(x₁, y₁) and B(x₂, y₂) is (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.

**Key facts**
1. Follows from the angle in a semicircle being 90° (PA ⊥ PB).
2. Centre is the midpoint of AB; radius is AB/2.

**Rules.** Expand to get the general form if needed.

**Worked example.** Ends (1, 2) and (3, 4): (x−1)(x−3) + (y−2)(y−4) = 0 ⇒ x² + y² − 4x − 6y + 11 = 0.

**Common errors.** Mixing up the signs of the coordinates when expanding.

### I.6.3 Parametric equations

**Definition.** The **parametric equations** of the circle x² + y² = r² are x = r cos θ, y = r sin θ; for centre (h, k): x = h + r cos θ, y = k + r sin θ, θ the parameter.

**Key facts**
1. The point 'θ' is (r cos θ, r sin θ).
2. θ is the angle made by the radius to the point with the +x-axis.
3. Eliminating θ using cos²θ + sin²θ = 1 returns the Cartesian equation.

**Rules.** Parameter range 0 ≤ θ < 2π covers the whole circle.

**Worked example.** x = 2 + 3 cos θ, y = −1 + 3 sin θ represents the circle with centre (2, −1), radius 3.

**Common errors.** Forgetting to add the centre's coordinates for a shifted circle.

### I.6.4 Tangent to a circle — condition of tangency, equation of a tangent at a point and from an external point

**Definition.** A **tangent** to a circle is a line that meets it at exactly one point (the point of contact).

**Key facts**
1. Condition of tangency for line y = mx + c and circle x² + y² = r²: c² = r²(1 + m²) (distance from centre = radius).
2. Tangent at (x₁, y₁) to x² + y² = r²: xx₁ + yy₁ = r². For x² + y² + 2gx + 2fy + c = 0: xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0.
3. Tangent with slope m: y = mx ± r√(1 + m²).
4. From an external point there are two tangents; the chord of contact has equation T = 0, i.e. the same expression as the tangent formula evaluated at the external point.
5. A tangent is perpendicular to the radius at the point of contact.

**Rules.** Tangent from a point: set distance from centre to the line equal to r and solve for m; or use the chord of contact.

**Worked example.** Tangent to x² + y² = 25 at (3, 4): 3x + 4y = 25.

**Common errors.** Using this tangent formula for a point not on the circle (that gives the chord of contact); dropping ± for the two slope tangents.

### I.6.5 The director circle

**Definition.** The **director circle** of a conic is the locus of the point from which two perpendicular tangents can be drawn to it. For the circle x² + y² = r², it is x² + y² = 2r².

**Key facts**
1. Radius of the director circle = r√2.
2. Concentric with the given circle.
3. For a general circle (x−h)² + (y−k)² = r²: (x−h)² + (y−k)² = 2r².

**Rules.** Use the condition that tangents with slopes m₁, m₂ satisfy m₁m₂ = −1.

**Worked example.** For x² + y² = 9 the director circle is x² + y² = 18.

**Common errors.** Writing radius 2r instead of r√2.

### I.6.6 The length of a tangent

**Definition.** The **length of the tangent** from an external point P(x₁, y₁) to the circle S ≡ x² + y² + 2gx + 2fy + c = 0 is √S₁, where S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c.

**Key facts**
1. Length = √(d² − r²), where d = distance from P to the centre.
2. S₁ > 0 outside, = 0 on, < 0 inside the circle (power of the point).

**Rules.** Substitute the point's coordinates into the left side of the circle's equation (with RHS zero).

**Worked example.** P(5, 0), circle x² + y² = 9: S₁ = 25 − 9 = 16; length = 4.

**Common errors.** Taking the square root of the wrong quantity or using a circle equation not equated to zero.

---

## Part I — Chapter 7: Conic Sections

### I.7.1 The double cone and its sections

**Definition.** A **conic section** is the curve of intersection of a plane with a **double (right circular) cone**. Depending on the plane's angle: circle (plane perpendicular to axis), ellipse, parabola (plane parallel to a generator), hyperbola (plane cuts both nappes).

**Key facts**
1. A conic is the locus of a point whose distance from a fixed point (focus) is e times its distance from a fixed line (directrix); e is the **eccentricity**.
2. e = 0 circle; 0 < e < 1 ellipse; e = 1 parabola; e > 1 hyperbola.
3. Degenerate conics: a point, a line, a pair of lines.

**Rules.** Classify by e (or by the plane-cone angle).

**Worked example.** If the plane passes through the vertex of the cone, the section is a point or one/two lines (degenerate).

**Common errors.** Calling every curve with e < 1 a circle.

> **🧠 Mnemonic — Eccentricity and conic type**
> **"0, Less, One, More"**
> e = 0 → circle
> e < 1 → ellipse
> e = 1 → parabola
> e > 1 → hyperbola
> *Why it sticks:* the numbers increase along with the "openness" of the curve.

### I.7.2 The **parabola** — standard equation, parametric form, tangent and normal, focal distance

**Definition.** A **parabola** is the locus of a point equidistant from a fixed point (focus S) and a fixed line (directrix). Standard form: y² = 4ax.

**Key facts** (for y² = 4ax, a > 0)
1. Vertex (0,0); focus (a, 0); directrix x = −a; axis the x-axis; latus rectum length 4a.
2. Other forms: y² = −4ax, x² = 4ay, x² = −4ay.
3. Parametric: x = at², y = 2at. Focal distance of P(x₁, y₁) = x₁ + a.
4. Tangent at (x₁, y₁): yy₁ = 2a(x + x₁); slope form: y = mx + a/m.
5. Normal at (x₁, y₁): slope −y₁/(2a); in parameter t: y = −tx + 2at + at³.

**Rules.** Tangent condition for y = mx + c: c = a/m.

**Worked example.** y² = 12x: 4a = 12, a = 3; focus (3,0), directrix x = −3, latus rectum 12.

**Common errors.** Taking a = 4 for y² = 4ax with 4a = 16; using wrong sign of directrix.

### I.7.3 The **ellipse** — standard equation, focus, directrix, eccentricity, latus rectum, auxiliary circle, tangents

**Definition.** An **ellipse** is the locus of a point for which the sum of its distances from two fixed points (foci) is constant (= 2a). Standard form: x²/a² + y²/b² = 1 (a > b).

**Key facts**
1. b² = a²(1 − e²); e = √(1 − b²/a²) < 1.
2. Foci (±ae, 0); directrices x = ±a/e; major axis length 2a, minor axis 2b; vertices (±a, 0).
3. Latus rectum = 2b²/a.
4. Sum of focal distances = 2a.
5. **Auxiliary circle:** x² + y² = a²; parametric point (a cos θ, b sin θ).
6. Tangent at (x₁, y₁): xx₁/a² + yy₁/b² = 1; slope form y = mx ± √(a²m² + b²).
7. If b > a, the major axis lies along the y-axis (swap roles).

**Rules.** Tangency condition: c² = a²m² + b².

**Worked example.** x²/25 + y²/9 = 1: a = 5, b = 3; e = √(1 − 9/25) = 4/5; foci (±4, 0); latus rectum 18/5.

**Common errors.** Using b² = a²(e² − 1) (hyperbola formula); not checking which denominator is larger.

### I.7.4 The **hyperbola** — standard equation, conjugate hyperbola, asymptotes, tangents

**Definition.** A **hyperbola** is the locus of a point for which the absolute difference of its distances from two fixed points (foci) is constant (= 2a). Standard form: x²/a² − y²/b² = 1.

**Key facts**
1. b² = a²(e² − 1); e > 1.
2. Foci (±ae, 0); directrices x = ±a/e; transverse axis 2a (along x), conjugate axis 2b; latus rectum 2b²/a.
3. **Conjugate hyperbola:** −x²/a² + y²/b² = 1 (i.e. x²/a² − y²/b² = −1); same asymptotes; transverse and conjugate axes interchanged.
4. **Asymptotes:** y = ±(b/a)x, i.e. x²/a² − y²/b² = 0; the hyperbola and its conjugate differ from this pair of lines by the same constant ±1.
5. Tangent at (x₁, y₁): xx₁/a² − yy₁/b² = 1; slope form y = mx ± √(a²m² − b²).
6. Rectangular hyperbola: a = b, e = √2, asymptotes perpendicular.

**Rules.** Tangency condition: c² = a²m² − b².

**Worked example.** x²/16 − y²/9 = 1: a = 4, b = 3, e = 5/4; foci (±5, 0); asymptotes y = ±(3/4)x.

**Common errors.** Mixing the sign in b² = a²(e² − 1) versus the ellipse formula; wrong asymptote slope (b/a, not a/b).

> **🧠 Mnemonic — Ellipse vs hyperbola: relation between a, b, e**
> **"Ellipse MINUS (1 − e²), Hyperbola PLUS (e² − 1)"**
> Ellipse: b² = a²(1 − e²)
> Hyperbola: b² = a²(e² − 1)
> *Why it sticks:* e is smaller than 1 for the ellipse, so 1 − e² is the positive form; for the hyperbola e > 1 so e² − 1 is.

---

## Part I — Chapter 8: Measures of Dispersion

### I.8.1 Range, quartile deviation, mean deviation, variance and standard deviation for raw, discrete and grouped data

**Definition.** **Measures of dispersion** quantify how far data are spread about a central value. **Range** = L − S (largest − smallest). **Quartile deviation** QD = (Q₃ − Q₁)/2. **Mean deviation** about a (mean or median) = Σfᵢ|xᵢ − a|/N. **Variance** σ² = Σfᵢ(xᵢ − x̄)²/N; **standard deviation** σ = √variance.

**Key facts**
1. Raw data: σ² = Σ(xᵢ − x̄)²/n = Σxᵢ²/n − x̄².
2. Discrete/grouped: σ² = Σfᵢxᵢ²/N − (Σfᵢxᵢ/N)², N = Σfᵢ; for classes use mid-points xᵢ.
3. Step-deviation method: with d = (x − A)/h, σ² = h²[Σfd²/N − (Σfd/N)²]. Variance is unchanged by a change of origin and scales by h² under a change of scale.
4. Coefficient of range = (L − S)/(L + S); coefficient of QD = (Q₃ − Q₁)/(Q₃ + Q₁); coefficient of mean deviation = MD/average.
5. Mean deviation is minimum when taken about the median.

**Rules.** Use the assumed mean A and step h to shorten arithmetic.

**Worked example.** Data 2, 4, 6, 8: x̄ = 5; deviations −3, −1, 1, 3; Σd² = 20; σ² = 20/4 = 5; σ = √5 ≈ 2.24.

**Common errors.** Dividing by n − 1 (not used in this syllabus); forgetting to square h in step-deviation; forgetting the square root.

### I.8.2 The coefficient of variation

**Definition.** The **coefficient of variation** is C.V. = (σ/x̄) × 100, expressed as a percentage — a unit-free relative measure.

**Key facts**
1. Used to compare variability of series with different units or very different means.
2. Smaller C.V. means greater consistency (more uniform); larger C.V. means more variable.

**Rules.** C.V. = (σ/x̄) × 100; x̄ ≠ 0.

**Worked example.** Series A: x̄ = 50, σ = 5 ⇒ C.V. = 10%. Series B: x̄ = 20, σ = 3 ⇒ C.V. = 15%. A is more consistent.

**Common errors.** Comparing standard deviations directly when the means differ; forgetting × 100.

### I.8.3 Comparison of variability

**Definition.** **Comparison of variability** of two series is made by their coefficient of variation; for the same units and similar means, standard deviations may be compared directly.

**Key facts**
1. Equal means: smaller σ ⇒ greater consistency.
2. Unequal means or units: compare C.V.
3. A series with lower C.V. is also called more stable or more uniform (e.g. a more consistent batsman).

**Rules.** State the conclusion explicitly: "Series with smaller C.V. is more consistent."

**Worked example.** Two players: scores mean 40, σ = 8 (C.V. = 20%) and mean 60, σ = 9 (C.V. = 15%). The second is more consistent.

**Common errors.** Choosing the series with the larger σ as "more consistent".

### I.8.4 Combined variance and standard deviation

**Definition.** For two groups with sizes n₁, n₂, means x̄₁, x̄₂ and standard deviations σ₁, σ₂, the **combined mean** and **combined variance/standard deviation** are computed from group data.

**Key facts**
1. Combined mean x̄ = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂).
2. Combined variance σ² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)]/(n₁ + n₂), where d₁ = x̄₁ − x̄, d₂ = x̄₂ − x̄.
3. σ = √σ².

**Rules.** Compute the combined mean first; then the deviations d₁, d₂.

**Worked example.** n₁ = n₂ = 10; x̄₁ = 4, x̄₂ = 6; σ₁² = σ₂² = 4. x̄ = 5; d₁ = −1, d₂ = 1; σ² = [10(4 + 1) + 10(4 + 1)]/20 = 5; σ = √5.

**Common errors.** Averaging σ₁ and σ₂ directly; omitting d² terms.

---

## Part I — Chapter 9: Probability

### I.9.1 Random experiments, sample space, events and types of events

**Definition.** A **random experiment** is an experiment whose outcome cannot be predicted in advance though all possible outcomes are known. The **sample space** S is the set of all possible outcomes; an **event** is a subset of S.

**Key facts**
1. Types of events: simple (elementary) and compound; sure (S) and impossible (∅); mutually exclusive (A ∩ B = ∅); exhaustive (A ∪ B ∪ … = S); equally likely; complementary (A′ = S − A).
2. For n tosses of a coin, n(S) = 2ⁿ; for two dice, n(S) = 36.
3. Number of events for a sample space of n outcomes is 2ⁿ.

**Rules.** Mutually exclusive events cannot occur together; exhaustive events cover all possibilities.

**Worked example.** Throw a die: S = {1,…,6}; event "even number" E = {2, 4, 6}; complement E′ = {1, 3, 5}.

**Common errors.** Calling independent events "mutually exclusive" (they are different); omitting outcomes from S.

> **🧠 Mnemonic — Mutually exclusive vs independent**
> **"Exclusive = Can't Meet; Independent = Don't Influence"**
> Mutually exclusive: A ∩ B = ∅ (P(A ∩ B) = 0)
> Independent: P(A ∩ B) = P(A)P(B)
> *Why it sticks:* two events with nonzero probability can never be both exclusive and independent.

### I.9.2 Algebra of events

**Definition.** The **algebra of events** uses set operations on events: A ∪ B (A or B), A ∩ B (A and B), A′ (not A), A − B (A but not B).

**Key facts**
1. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
2. A − B = A ∩ B′. A ∪ A′ = S; A ∩ A′ = ∅.
3. "At least one" = A ∪ B; "both" = A ∩ B; "neither" = A′ ∩ B′; "exactly one" = (A ∩ B′) ∪ (A′ ∩ B).

**Rules.** Translate wording into set symbols first.

**Worked example.** "Neither A nor B occurs" = A′ ∩ B′ = (A ∪ B)′, so P = 1 − P(A ∪ B).

**Common errors.** Confusing "or" with "exactly one".

### I.9.3 The classical and axiomatic definitions

**Definition.** **Classical:** if all outcomes are equally likely, P(A) = n(A)/n(S). **Axiomatic:** P assigns each event A a real number such that (i) P(A) ≥ 0; (ii) P(S) = 1; (iii) for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).

**Key facts**
1. 0 ≤ P(A) ≤ 1; P(∅) = 0; P(A′) = 1 − P(A).
2. Classical definition needs a finite, equally likely sample space.
3. P(A − B) = P(A) − P(A ∩ B).

**Rules.** Count n(A) and n(S) by permutation/combination if needed.

**Worked example.** Two coins: P(at least one head) = 3/4 (outcomes HH, HT, TH out of 4).

**Common errors.** Treating non-equally-likely outcomes as equally likely (e.g. sum of two dice values).

### I.9.4 Addition theorem

**Definition.** The **addition theorem**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

**Key facts**
1. For mutually exclusive events: P(A ∪ B) = P(A) + P(B).
2. Three events: P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C).
3. P(neither) = 1 − P(A ∪ B).

**Rules.** Subtract the overlap once.

**Worked example.** P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2 ⇒ P(A ∪ B) = 0.7.

**Common errors.** Not subtracting P(A ∩ B).

### I.9.5 Conditional probability

**Definition.** The **conditional probability** of A given B (B has occurred, P(B) > 0) is P(A|B) = P(A ∩ B)/P(B).

**Key facts**
1. B becomes the new sample space.
2. 0 ≤ P(A|B) ≤ 1; P(A′|B) = 1 − P(A|B).
3. P(A|B) ≠ P(B|A) in general.

**Rules.** P(A ∩ B) = P(B)P(A|B).

**Worked example.** A die shows an even number; probability it is a 6: P = (1/6)/(3/6) = 1/3.

**Common errors.** Dividing by the wrong event's probability; swapping P(A|B) and P(B|A).

### I.9.6 Multiplication theorem

**Definition.** The **multiplication theorem**: P(A ∩ B) = P(A)P(B|A) = P(B)P(A|B).

**Key facts**
1. For three events: P(A ∩ B ∩ C) = P(A)P(B|A)P(C|A ∩ B).
2. Used for sampling without replacement.

**Rules.** Multiply conditional probabilities along a branch of the tree.

**Worked example.** Two cards drawn without replacement from 52: P(both aces) = (4/52)(3/51) = 1/221.

**Common errors.** Using the same denominator (52) for the second draw.

### I.9.7 Independent events

**Definition.** Events A and B are **independent** if the occurrence of one does not affect the other: P(A ∩ B) = P(A)P(B).

**Key facts**
1. Equivalent: P(A|B) = P(A).
2. If A, B are independent, so are A and B′, A′ and B, A′ and B′.
3. Three events: pairwise independence and P(A ∩ B ∩ C) = P(A)P(B)P(C).
4. P(at least one) = 1 − P(A′)P(B′) for independent events.

**Rules.** Test independence by checking P(A ∩ B) = P(A)P(B).

**Worked example.** P(A) = 0.6, P(B) = 0.5 independent ⇒ P(A ∩ B) = 0.3; P(A ∪ B) = 0.8.

**Common errors.** Assuming exclusive events are independent.

### I.9.8 **Bayes' theorem**

**Definition.** **Bayes' theorem:** if E₁, …, Eₙ are mutually exclusive and exhaustive events with P(Eᵢ) > 0 and A is any event with P(A) > 0, then P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/Σⱼ P(Eⱼ)P(A|Eⱼ).

**Key facts**
1. Denominator = total probability P(A) = ΣP(Eⱼ)P(A|Eⱼ).
2. P(Eᵢ) are priors; P(Eᵢ|A) are posteriors.

**Rules.** Draw a tree: first stage Eᵢ, second stage A.

**Worked example.** Bag 1 (3 red, 2 blue) and bag 2 (1 red, 4 blue) chosen with equal chance; a red ball is drawn. P(bag 1|red) = (½·3/5)/(½·3/5 + ½·1/5) = (3/10)/(4/10) = 3/4.

**Common errors.** Forgetting the priors; using only part of the denominator.

### I.9.9 Odds in favour and against

**Definition.** If P(A) = p, the **odds in favour** of A are p : (1 − p) = m : n and the **odds against** are (1 − p) : p = n : m.

**Key facts**
1. If odds in favour are a : b, then P(A) = a/(a + b).
2. If odds against are a : b, then P(A) = b/(a + b).

**Rules.** Convert odds to probability by dividing by the sum.

**Worked example.** Odds in favour 3 : 5 ⇒ P = 3/8; odds against = 5 : 3.

**Common errors.** Writing P = a/b instead of a/(a + b).

---

## Part II — Chapter 1: Complex Numbers

### II.1.1 The imaginary unit and the need for complex numbers

**Definition.** The **imaginary unit** i satisfies i² = −1. Equations such as x² + 1 = 0 have no real roots, so the number system is extended to **complex numbers** z = a + ib (a, b real).

**Key facts**
1. i⁴ = 1, i³ = −i; iⁿ depends on n mod 4: i⁰ = 1, i¹ = i, i² = −1, i³ = −i.
2. a = Re(z), b = Im(z). z is real if b = 0, purely imaginary if a = 0.
3. Two complex numbers are equal iff real and imaginary parts are respectively equal.

**Rules.** i⁴ᵏ = 1; reduce the index modulo 4.

**Worked example.** i²⁰²³: 2023 mod 4 = 3, so i²⁰²³ = i³ = −i.

**Common errors.** √(−a)·√(−b) = √(ab) is false; correct: √(−a)√(−b) = i√a · i√b = −√(ab).

> **🧠 Mnemonic — Powers of i**
> **"1, i, −1, −i" cycle**
> i⁰ = 1; i¹ = i; i² = −1; i³ = −i; then repeats (period 4)
> *Why it sticks:* a quarter-turn each time around the Argand plane — East, North, West, South.

### II.1.2 Algebra of complex numbers

**Definition.** **Algebra of complex numbers:** for z₁ = a + ib, z₂ = c + id: sum (a + c) + i(b + d); difference similarly; product (ac − bd) + i(ad + bc); quotient z₁/z₂ = z₁ z̄₂ / |z₂|².

**Key facts**
1. Addition and multiplication are commutative, associative, distributive.
2. Additive identity 0; additive inverse −z; multiplicative identity 1; inverse 1/z = z̄/|z|².
3. (a + ib)(a − ib) = a² + b².

**Rules.** To divide, multiply numerator and denominator by the conjugate of the denominator.

**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/2 = (2 + 2i + 3i − 3)/2 = (−1 + 5i)/2.

**Common errors.** Forgetting i² = −1 when multiplying; not rationalising the denominator.

### II.1.3 Conjugate and modulus

**Definition.** The **conjugate** of z = a + ib is z̄ = a − ib. The **modulus** is |z| = √(a² + b²).

**Key facts**
1. z z̄ = |z|²; z + z̄ = 2Re(z); z − z̄ = 2i Im(z).
2. conj(z₁ ± z₂) = z̄₁ ± z̄₂; conj(z₁z₂) = z̄₁z̄₂; conj(z₁/z₂) = z̄₁/z̄₂.
3. |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z̄| = |z|.
4. Triangle inequality: |z₁ + z₂| ≤ |z₁| + |z₂|.
5. z is real iff z = z̄.

**Rules.** |z| ≥ 0, equal to 0 only when z = 0.

**Worked example.** z = 3 − 4i: z̄ = 3 + 4i; |z| = 5; z z̄ = 25.

**Common errors.** Writing |z| = a + b or √(a² − b²).

### II.1.4 Square root of a complex number

**Definition.** A **square root** of z = a + ib is a complex number x + iy with (x + iy)² = a + ib.

**Key facts**
1. Equate parts: x² − y² = a, 2xy = b.
2. Using |z|: x = ±√((|z| + a)/2), y = ±√((|z| − a)/2), with the sign of xy equal to the sign of b.
3. Every non-zero complex number has exactly two square roots, negatives of each other.

**Rules.** Solve x² − y² = a, 2xy = b together with x² + y² = |z|.

**Worked example.** √(3 + 4i): |z| = 5; x = ±√((5 + 3)/2) = ±2, y = ±√((5 − 3)/2) = ±1; b > 0 ⇒ same signs: ±(2 + i).

**Common errors.** Ignoring the sign relation and giving four roots.

### II.1.5 The **Argand diagram**

**Definition.** In the **Argand diagram** (complex plane) the number z = a + ib is plotted as the point P(a, b); the x-axis is the real axis, the y-axis the imaginary axis.

**Key facts**
1. |z| = OP, distance from the origin.
2. z̄ is the reflection of z in the real axis; −z is the reflection through the origin.
3. z₁ + z₂ is the fourth vertex of the parallelogram on OP₁ and OP₂; |z₁ − z₂| is the distance P₁P₂.
4. |z − z₀| = r is a circle with centre z₀ and radius r.

**Rules.** Plot (Re, Im).

**Worked example.** z = −1 + i is in quadrant II at distance √2 from the origin.

**Common errors.** Plotting (Im, Re); forgetting that the imaginary axis carries i-coefficient only.

### II.1.6 Modulus–argument (polar) form

**Definition.** The **polar (modulus-argument) form** of z = a + ib is z = r(cos θ + i sin θ) = r cis θ, where r = |z| and θ = arg z (angle with the +real axis, anticlockwise).

**Key facts**
1. a = r cos θ, b = r sin θ; tan θ = b/a, θ in the quadrant of (a, b).
2. **Principal argument** −π < θ ≤ π.
3. arg(z₁z₂) = arg z₁ + arg z₂; arg(z₁/z₂) = arg z₁ − arg z₂ (mod 2π).
4. Product: r₁r₂ cis(θ₁ + θ₂); quotient: (r₁/r₂) cis(θ₁ − θ₂).

**Rules.** Find r first, then fix θ using the quadrant.

**Worked example.** z = 1 + i√3: r = 2, tan θ = √3, quadrant I ⇒ θ = π/3; z = 2(cos π/3 + i sin π/3).

**Common errors.** Taking θ = tan⁻¹(b/a) for second- and third-quadrant points.

### II.1.7 De Moivre's theorem

**Definition.** **De Moivre's theorem:** for any integer n, (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ. (It holds for rational n with the principal value.)

**Key facts**
1. For z = r cis θ: zⁿ = rⁿ cis nθ.
2. Used to find powers and roots; the n-th roots of z = r cis θ are r^(1/n) cis((θ + 2kπ)/n), k = 0, 1, …, n − 1.
3. e^(iθ) = cos θ + i sin θ (Euler's form, background).

**Rules.** Convert to polar form, apply the theorem, convert back.

**Worked example.** (1 + i)⁸: 1 + i = √2 cis π/4; (√2)⁸ cis 2π = 16(1 + 0i) = 16.

**Common errors.** Raising only the modulus or only the angle; forgetting k values for roots.

### II.1.8 Cube roots of unity and their properties

**Definition.** The **cube roots of unity** are the solutions of x³ = 1: 1, ω = (−1 + i√3)/2 and ω² = (−1 − i√3)/2.

**Key facts**
1. ω³ = 1; 1 + ω + ω² = 0.
2. ω² = ω̄ = 1/ω; |ω| = 1.
3. Cube roots of −1 are −1, −ω, −ω².
4. x³ − 1 = (x − 1)(x − ω)(x − ω²); x² + x + 1 = (x − ω)(x − ω²).
5. Powers: ω^(3k) = 1, ω^(3k+1) = ω, ω^(3k+2) = ω².
6. Roots form an equilateral triangle on the unit circle in the Argand plane.

**Rules.** Reduce exponent mod 3; use 1 + ω + ω² = 0.

**Worked example.** (1 + ω²)⁶ = (−ω)⁶ = ω⁶ = 1.

**Common errors.** Taking ω³ = ω; forgetting 1 + ω + ω² = 0.

> **🧠 Mnemonic — Properties of ω**
> **"ω-cubed is one, sum is none"**
> ω³ = 1
> 1 + ω + ω² = 0
> *Why it sticks:* the rhyme sums the two key identities.

### II.1.9 Solving equations with complex roots

**Definition.** To **solve equations with complex roots**, use the quadratic formula when the discriminant D = b² − 4ac < 0, giving x = (−b ± i√(4ac − b²))/(2a).

**Key facts**
1. Complex roots of a real-coefficient polynomial occur in **conjugate pairs**.
2. Sum of roots = −b/a; product = c/a still hold.
3. To solve z² = z̄ type equations, put z = x + iy and compare parts.

**Rules.** If p + iq is a root of a real polynomial, so is p − iq.

**Worked example.** x² − 2x + 5 = 0: D = 4 − 20 = −16; x = (2 ± 4i)/2 = 1 ± 2i.

**Common errors.** Giving only one of the conjugate roots; sign slip in √(−16) = 4i (not −4).

---

## Part II — Chapter 2: Sequences and Series

### II.2.1 Arithmetic, geometric and harmonic progressions

**Definition.** An **arithmetic progression (AP)** has constant difference d between consecutive terms; a **geometric progression (GP)** has constant ratio r; a **harmonic progression (HP)** is a sequence whose reciprocals form an AP.

**Key facts**
1. AP: tₙ = a + (n − 1)d. GP: tₙ = arⁿ⁻¹. HP: tₙ = 1/[a′ + (n − 1)d′] where a′, d′ come from the reciprocal AP.
2. Three terms in AP: a − d, a, a + d. In GP: a/r, a, ar.
3. a, b, c in AP ⇔ 2b = a + c; in GP ⇔ b² = ac; in HP ⇔ b = 2ac/(a + c).

**Rules.** To handle an HP, invert terms and treat as an AP.

**Worked example.** 5th term of HP 1/2, 1/4, 1/6,…: reciprocals 2, 4, 6,…; t₅ = 10; so the HP term = 1/10.

**Common errors.** Applying AP formulae directly to an HP.

### II.2.2 The *n*th term and sum of *n* terms

**Definition.** The **nth term** tₙ and the **sum of n terms** Sₙ of AP and GP.

**Key facts**
1. AP: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l), l the last term. tₙ = Sₙ − Sₙ₋₁.
2. GP: Sₙ = a(rⁿ − 1)/(r − 1) (r > 1), a(1 − rⁿ)/(1 − r) (r < 1); Sₙ = na if r = 1.
3. AP: sum of first n natural numbers = n(n + 1)/2.

**Rules.** Choose the GP form so the denominator is positive.

**Worked example.** AP 3, 7, 11,…: S₁₀ = 5[6 + 36] = 210. GP 2, 6, 18,…: S₅ = 2(3⁵ − 1)/2 = 242.

**Common errors.** Using n instead of (n − 1) in tₙ; using the r > 1 formula for r < 1 giving sign problems.

### II.2.3 Arithmetic, geometric and harmonic means and the relation between them

**Definition.** For positive numbers a and b: **arithmetic mean** A = (a + b)/2, **geometric mean** G = √(ab), **harmonic mean** H = 2ab/(a + b). n means inserted between a and b form an AP/GP/HP.

**Key facts**
1. A ≥ G ≥ H, with equality iff a = b.
2. G² = AH (G is the GM of A and H).
3. n AMs between a and b: common difference d = (b − a)/(n + 1).
4. n GMs between a and b: common ratio r = (b/a)^(1/(n + 1)).

**Rules.** For n numbers, AM = Σx/n; GM = (Πx)^(1/n); HM = n/Σ(1/x).

**Worked example.** a = 4, b = 9: A = 6.5, G = 6, H = 72/13 ≈ 5.54; check G² = 36 = AH = 6.5 × 72/13 = 36.

**Common errors.** Ordering the means wrongly; inserting means using d = (b − a)/n.

> **🧠 Mnemonic — Order of the means**
> **"AGH" (A ≥ G ≥ H)**
> A — Arithmetic (largest)
> G — Geometric (middle)
> H — Harmonic (smallest)
> *Why it sticks:* alphabetical order A, G, H is also descending size order.

### II.2.4 Sum to infinity of a GP

**Definition.** The **sum to infinity** of a GP a, ar, ar², … with |r| < 1 is S∞ = a/(1 − r).

**Key facts**
1. Converges only if |r| < 1; otherwise no finite sum.
2. A recurring decimal can be written as an infinite GP.

**Rules.** Check |r| < 1 first.

**Worked example.** 0.333… = 3/10 + 3/100 + … ⇒ S = (3/10)/(1 − 1/10) = 1/3.

**Common errors.** Applying the formula when |r| ≥ 1.

### II.2.5 Special series — Σn, Σn², Σn³

**Definition.** **Special series** are sums of powers of natural numbers: Σn, Σn², Σn³.

**Key facts**
1. Σn = n(n + 1)/2.
2. Σn² = n(n + 1)(2n + 1)/6.
3. Σn³ = [n(n + 1)/2]² = (Σn)².
4. Σ of a constant c over n terms = nc.

**Rules.** For a general term tₖ = ak² + bk + c, sum term by term.

**Worked example.** 1² + 2² + … + 10² = 10 · 11 · 21/6 = 385.

**Common errors.** Forgetting the square in Σn³; applying Σn² = [Σn]².

> **🧠 Mnemonic — Sum of cubes**
> **"Cubes = (Σn)²"**
> Σn³ = (n(n + 1)/2)², the square of the sum of the first n natural numbers
> *Why it sticks:* "cubes of numbers sum to the square of their sum" is a unique, easy to say fact.

### II.2.6 The arithmetico-geometric series

**Definition.** The **arithmetico-geometric series** has terms that are products of an AP term and a GP term: a, (a + d)r, (a + 2d)r², …

**Key facts**
1. Sₙ = a + (a + d)r + … + [a + (n − 1)d]rⁿ⁻¹.
2. Method: compute Sₙ − rSₙ to obtain a GP.
3. Sum to infinity for |r| < 1: S∞ = a/(1 − r) + dr/(1 − r)².

**Rules.** Multiply by r, subtract, sum the resulting GP.

**Worked example.** 1 + 2x + 3x² + … (|x| < 1): a = 1, d = 1, r = x ⇒ S = 1/(1 − x) + x/(1 − x)² = 1/(1 − x)².

**Common errors.** Forgetting the leftover last term after subtraction.

### II.2.7 Exponential and logarithmic series (introductory)

**Definition.** The **exponential series** eˣ = 1 + x/1! + x²/2! + x³/3! + … (all real x) and the **logarithmic series** log(1 + x) = x − x²/2 + x³/3 − … (−1 < x ≤ 1). Introductory treatment.

**Key facts**
1. e = 1 + 1/1! + 1/2! + … ≈ 2.71828.
2. log(1 − x) = −(x + x²/2 + x³/3 + …).
3. log here is the natural logarithm (base e).

**Rules.** Compare the given series with the standard ones, substituting x appropriately.

**Worked example.** 1 + 1/2! + 1/3! + … = e − 1.

**Common errors.** Using the log series outside its range of convergence.

---

## Part II — Chapter 3: Permutations and Combinations

### II.3.1 The fundamental principle of counting

**Definition.** **Fundamental principle of counting:** if one task can be done in m ways and, following it, a second task in n ways, the two together can be done in m × n ways (**multiplication principle**). If the tasks are alternatives (either one or the other), there are m + n ways (**addition principle**).

**Key facts**
1. Extends to any number of tasks.
2. AND ⇒ multiply; OR ⇒ add.

**Rules.** Decide whether the choices are sequential (multiply) or exclusive (add).

**Worked example.** 3 shirts and 4 trousers give 3 × 4 = 12 outfits.

**Common errors.** Adding where multiplication is required.

### II.3.2 Factorial notation

**Definition.** The **factorial** n! = n(n − 1)(n − 2)…3·2·1 for n a positive integer; 0! = 1 by definition.

**Key facts**
1. n! = n · (n − 1)!.
2. 5! = 120, 6! = 720, 7! = 5040.
3. n! is defined only for non-negative integers.

**Rules.** Simplify ratios by cancelling the common factorial: 10!/8! = 10 × 9 = 90.

**Worked example.** 8!/(5! 3!) = (8 · 7 · 6)/6 = 56.

**Common errors.** Writing (a + b)! = a! + b!; taking 0! = 0.

### II.3.3 Permutations of distinct objects, with repetition, of objects not all distinct, and circular permutations

**Definition.** A **permutation** is an ordered arrangement. ⁿPᵣ = n!/(n − r)! is the number of arrangements of r objects chosen from n distinct objects.

**Key facts**
1. n distinct objects all together: n!.
2. With repetition allowed (r places, each from n choices): nʳ.
3. n objects with p alike of one kind, q alike of another, …: n!/(p! q! …).
4. **Circular permutations:** (n − 1)! for n distinct objects around a circle; (n − 1)!/2 when clockwise and anticlockwise are alike (necklace/garland).
5. Arrangements with two particular objects together: treat them as one (×2!); never together = total − together.

**Rules.** ⁿPᵣ = n(n − 1)…(n − r + 1).

**Worked example.** Letters of MATHEMATICS (11 letters; M, A, T twice): 11!/(2! 2! 2!) = 4989600.

**Common errors.** Using n! for circular arrangements; not dividing for repeated letters.

### II.3.4 Combinations and their properties

**Definition.** A **combination** is a selection (order unimportant). ⁿCᵣ = n!/(r!(n − r)!) is the number of ways to choose r objects from n distinct objects.

**Key facts**
1. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿC₀ = ⁿCₙ = 1.
2. ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ (Pascal's rule).
3. ⁿPᵣ = ⁿCᵣ · r!.
4. ⁿCₓ = ⁿCᵧ ⇒ x = y or x + y = n.
5. Total selections of any number from n distinct objects: 2ⁿ − 1.

**Rules.** Use ⁿCᵣ = ⁿCₙ₋ᵣ to reduce computation.

**Worked example.** ⁸C₃ = 8·7·6/6 = 56.

**Common errors.** Using permutations when order does not matter.

> **🧠 Mnemonic — Permutation vs Combination**
> **"Permutation = Position; Combination = Committee"**
> Permutation: order matters (arranging, seating, codes)
> Combination: order does not matter (selecting a team or committee)
> *Why it sticks:* a position has a place, a committee does not.

### II.3.5 Problems on selection and distribution

**Definition.** **Selection** problems use combinations with conditions (always include, always exclude, at least one); **distribution** problems share objects among persons or groups.

**Key facts**
1. Selecting r from n with k particular objects always included: ⁿ⁻ᵏCᵣ₋ₖ; always excluded: ⁿ⁻ᵏCᵣ.
2. At least one of a given type: total − none.
3. Dividing 2m objects into two equal groups: (2m)!/(2(m!)²) (unlabelled), (2m)!/(m!)² (labelled).
4. Distinct objects into groups of sizes p, q, r (all different): n!/(p! q! r!).

**Rules.** Choose first, then arrange if the task needs ordering.

**Worked example.** Committee of 3 from 5 men and 4 women with at least one woman: ⁹C₃ − ⁵C₃ = 84 − 10 = 74.

**Common errors.** Double counting when groups are unlabelled and equal.

---

## Part II — Chapter 4: Methods of Induction and Binomial Theorem

### II.4.1 The principle of mathematical induction and its applications

**Definition.** The **principle of mathematical induction (PMI)**: a statement P(n) is true for all natural numbers n ≥ n₀ if (i) P(n₀) is true (**basis step**) and (ii) P(k) true implies P(k + 1) true for every k ≥ n₀ (**inductive step**).

**Key facts**
1. Assumption in step (ii) is the **inductive hypothesis** P(k).
2. Both steps are needed; neither alone proves the statement.
3. Applied to sums, divisibility and inequalities.

**Rules.** Write P(k), assume it, prove P(k + 1) using it.

**Worked example.** Prove 1 + 2 + … + n = n(n + 1)/2. n = 1: 1 = 1. Assume true for k; then 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the formula for k + 1. Hence true for all n.

**Common errors.** Skipping the basis step; assuming P(k + 1) instead of deriving it.

> **🧠 Mnemonic — Steps of induction**
> **"Domino rule: First falls, each topples next"**
> Basis — first domino falls (P(1) true)
> Hypothesis — assume the k-th falls
> Step — show the (k+1)-th falls
> *Why it sticks:* a row of dominoes falls only if the first falls and each knocks over the next.

### II.4.2 The **binomial theorem** for a positive integral index

**Definition.** The **binomial theorem** for a positive integer n: (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + ⁿCₙbⁿ.

**Key facts**
1. There are n + 1 terms; the power of a decreases and that of b increases; the sum of the indices in each term is n.
2. (a − b)ⁿ has alternating signs.
3. (1 + x)ⁿ = Σ ⁿCᵣxʳ. Pascal's triangle gives the coefficients.
4. (1 + x)ⁿ + (1 − x)ⁿ = 2[ⁿC₀ + ⁿC₂x² + …].

**Rules.** Expansion of (x + y)ⁿ in descending powers of x.

**Worked example.** (x + 2)⁴ = x⁴ + 4x³·2 + 6x²·4 + 4x·8 + 16 = x⁴ + 8x³ + 24x² + 32x + 16.

**Common errors.** Forgetting powers of the constant (2²= 4, etc.); sign errors in (a − b)ⁿ.

### II.4.3 The general and middle term

**Definition.** The **general term** (r + 1)th term in (a + b)ⁿ is Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ. The **middle term(s)**: if n is even, one middle term T_{n/2+1}; if n is odd, two: T_{(n+1)/2} and T_{(n+3)/2}.

**Key facts**
1. Term independent of x: set the power of x equal to zero and solve for r.
2. Ratio of consecutive terms: Tᵣ₊₂/Tᵣ₊₁ = [(n − r)/(r + 1)]·(b/a).
3. Coefficient of xᵏ: find r with the required power.

**Rules.** Write Tᵣ₊₁ with all powers collected, then equate the index.

**Worked example.** Middle term of (x + 1/x)⁸: n = 8, T₅ = ⁸C₄ x⁴ x⁻⁴ = 70.

**Common errors.** Using r instead of r + 1 as the term number; wrong count of middle terms.

### II.4.4 Binomial coefficients and their properties

**Definition.** The **binomial coefficients** are C₀, C₁, …, Cₙ with Cᵣ = ⁿCᵣ, the coefficients in (1 + x)ⁿ.

**Key facts**
1. C₀ + C₁ + … + Cₙ = 2ⁿ.
2. C₀ + C₂ + C₄ + … = C₁ + C₃ + C₅ + … = 2ⁿ⁻¹.
3. C₀ − C₁ + C₂ − … = 0.
4. Cᵣ = Cₙ₋ᵣ (symmetry); Cᵣ + Cᵣ₋₁ = ⁿ⁺¹Cᵣ.
5. Greatest coefficient ⁿC_{n/2} for even n.

**Rules.** Put x = 1 and x = −1 in (1 + x)ⁿ to get properties 1 to 3.

**Worked example.** ¹⁰C₀ + ¹⁰C₁ + … + ¹⁰C₁₀ = 2¹⁰ = 1024.

**Common errors.** Taking sum = 2ⁿ⁻¹ for the full sum.

### II.4.5 The binomial theorem for a negative or fractional index

**Definition.** For a **negative or fractional index** n and |x| < 1: (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + … (an infinite series).

**Key facts**
1. The series has infinitely many terms (unless n is a non-negative integer).
2. Valid only for |x| < 1.
3. (1 − x)⁻¹ = 1 + x + x² + …; (1 + x)⁻¹ = 1 − x + x² − …; (1 − x)⁻² = 1 + 2x + 3x² + …
4. For (a + b)ⁿ with n not a positive integer: take out the larger term: aⁿ(1 + b/a)ⁿ with |b/a| < 1.

**Rules.** Factor to make the first term 1.

**Worked example.** (1 + x)^(1/2) = 1 + x/2 − x²/8 + x³/16 − …

**Common errors.** Using the expansion for |x| ≥ 1; forgetting the factorial denominators.

### II.4.6 Applications to approximations

**Definition.** **Approximations** use the first few terms of the binomial expansion when |x| is very small.

**Key facts**
1. (1 + x)ⁿ ≈ 1 + nx (first-order), ≈ 1 + nx + n(n − 1)x²/2 (second-order).
2. Higher powers of x are negligible.

**Rules.** Write the number as 1 ± small quantity.

**Worked example.** √1.02 = (1 + 0.02)^(1/2) ≈ 1 + 0.01 = 1.01. Also (0.99)⁵ = (1 − 0.01)⁵ ≈ 1 − 0.05 = 0.95.

**Common errors.** Using the approximation when x is not small.

---

## Part II — Chapter 5: Sets and Relations

### II.5.1 Sets and their representation

**Definition.** A **set** is a well-defined collection of distinct objects. Representation: **roster (tabular)** form lists elements, e.g. {1, 2, 3}; **set-builder (rule)** form gives a property, e.g. {x : x is a natural number < 4}.

**Key facts**
1. x ∈ A means "x belongs to A"; x ∉ A means it does not.
2. Standard sets: N, W, Z, Q, R.
3. A ⊆ B (subset) if every element of A is in B; the empty set ∅ is a subset of every set.

**Rules.** Order and repetition do not matter in a set.

**Worked example.** {x : x² − 5x + 6 = 0} = {2, 3}.

**Common errors.** Writing {∅} for the empty set (it is a set with one element).

### II.5.2 Types of set

**Definition.** **Types of set:** empty (null), singleton, finite, infinite, equal, equivalent (same cardinality), universal set U, subset, proper subset, power set P(A).

**Key facts**
1. If n(A) = m, then n(P(A)) = 2ᵐ and the number of proper subsets is 2ᵐ − 1.
2. Equal sets have the same elements; equivalent sets have the same number of elements.
3. Two sets are disjoint if A ∩ B = ∅.

**Rules.** A = B iff A ⊆ B and B ⊆ A.

**Worked example.** A = {1, 2, 3}: P(A) has 8 elements, with ∅ and A included.

**Common errors.** Counting ∅ and A itself as proper subsets.

### II.5.3 Operations on sets and the algebra of sets

**Definition.** **Operations on sets:** union A ∪ B, intersection A ∩ B, difference A − B, complement A′ = U − A, symmetric difference A Δ B = (A − B) ∪ (B − A).

**Key facts (algebra of sets)**
1. Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A. Associative. Idempotent: A ∪ A = A.
2. Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
3. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
4. A − B = A ∩ B′; (A′)′ = A; A ∪ U = U; A ∩ ∅ = ∅.

**Rules.** Prove identities by showing each side is a subset of the other, or with Venn diagrams.

**Worked example.** A = {1,2,3}, B = {2,3,4}: A ∪ B = {1,2,3,4}; A ∩ B = {2,3}; A − B = {1}.

**Common errors.** Treating A − B as equal to B − A.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the line, change the sign"**
> (A ∪ B)′ = A′ ∩ B′
> (A ∩ B)′ = A′ ∪ B′
> *Why it sticks:* splitting the bar swaps ∪ and ∩ (the "break" of the complement bar flips the operation).

### II.5.4 Venn diagrams

**Definition.** A **Venn diagram** represents sets as regions (usually circles) inside a rectangle that stands for the universal set U.

**Key facts**
1. Overlap of circles = intersection; combined region = union; outside the circles = complement of the union.
2. Disjoint sets are drawn as non-overlapping circles; a subset circle lies inside the larger one.
3. Used to verify identities and solve counting problems.

**Rules.** Shade the required region step by step.

**Worked example.** To show A − B = A ∩ B′: shade the part of circle A outside B; this is the same region as A ∩ B′.

**Common errors.** Shading the whole of A when only A − B is needed.

### II.5.5 The number of elements in a set and the inclusion–exclusion principle

**Definition.** The **number of elements** n(A) of a finite set gives its cardinality. The **inclusion-exclusion principle** counts elements of a union without double counting.

**Key facts**
1. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
2. n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(A ∩ C) + n(A ∩ B ∩ C).
3. n(A′) = n(U) − n(A); n(A − B) = n(A) − n(A ∩ B).
4. Number belonging to exactly one of A, B = n(A) + n(B) − 2n(A ∩ B).

**Rules.** Start from the innermost region (all three sets) in a three-set Venn diagram.

**Worked example.** In a class of 60, 35 take Maths, 30 take Physics, 10 take both. n(M ∪ P) = 55; neither = 60 − 55 = 5.

**Common errors.** Forgetting to add back the triple intersection.

### II.5.6 Intervals of real numbers

**Definition.** **Intervals** are subsets of R: open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open (a, b] and [a, b); and infinite intervals such as (a, ∞), (−∞, b].

**Key facts**
1. Round bracket excludes an end-point; square bracket includes it.
2. Length of an interval with end-points a and b is b − a.
3. ∞ is never included (always a round bracket).
4. Union and intersection of intervals: (1, 4) ∩ [3, 6] = [3, 4).

**Rules.** |x − a| < r ⇔ x ∈ (a − r, a + r).

**Worked example.** |x − 2| ≤ 3 ⇒ −3 ≤ x − 2 ≤ 3 ⇒ x ∈ [−1, 5].

**Common errors.** Writing a square bracket next to ∞.

### II.5.7 Ordered pairs and the Cartesian product

**Definition.** An **ordered pair** (a, b) is a pair in which order matters; (a, b) = (c, d) iff a = c and b = d. The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. n(A × B) = n(A)·n(B).
2. A × B ≠ B × A unless A = B (or one is empty).
3. A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).
4. R × R is the coordinate plane.

**Rules.** First element from A, second from B.

**Worked example.** A = {1, 2}, B = {a, b}: A × B = {(1,a), (1,b), (2,a), (2,b)}; n = 4.

**Common errors.** Writing unordered pairs; wrong count of pairs.

### II.5.8 Relations, domain, co-domain and range

**Definition.** A **relation** R from A to B is a subset of A × B. The **domain** is the set of first elements; the **co-domain** is B; the **range** is the set of second elements actually appearing.

**Key facts**
1. If n(A) = m, n(B) = n, the number of relations from A to B is 2^(mn).
2. Relation on A is a subset of A × A.
3. Inverse relation R⁻¹ = {(b, a) : (a, b) ∈ R}; domain and range interchange.
4. Range ⊆ co-domain.

**Rules.** Describe R by roster or by a rule.

**Worked example.** R = {(1,2), (2,3), (3,4)} on A = {1,2,3,4}: domain {1,2,3}; range {2,3,4}.

**Common errors.** Taking range = co-domain always.

### II.5.9 Types of relation — reflexive, symmetric, transitive, equivalence

**Definition.** A relation R on a set A is **reflexive** if (a, a) ∈ R for all a ∈ A; **symmetric** if (a, b) ∈ R ⇒ (b, a) ∈ R; **transitive** if (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. R is an **equivalence relation** if it is reflexive, symmetric and transitive.

**Key facts**
1. An equivalence relation partitions A into disjoint equivalence classes.
2. Examples: equality; "has same remainder on division by 3"; "is parallel to" (on lines).
3. "Is less than" is neither reflexive nor symmetric but is transitive.
4. "Is perpendicular to" is symmetric only.

**Rules.** Check each property separately and prove with arbitrary elements.

**Worked example.** R = {(a, b) : a − b is divisible by 5} on Z: reflexive (a − a = 0), symmetric (b − a = −(a − b)), transitive (sum of two multiples of 5) ⇒ equivalence.

**Common errors.** Showing only one example instead of proving for all elements.

> **🧠 Mnemonic — Equivalence relation**
> **"RST"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* "R-S-T" - Rest, Sit, Talk: all three must hold.

---

## Part II — Chapter 6: Functions

### II.6.1 Function as a special relation

**Definition.** A **function** f from A to B is a relation in which every element of A is associated with exactly one element of B; written f: A → B. A is the domain, B the co-domain, and {f(x)} the range.

**Key facts**
1. Every function is a relation, but not every relation is a function.
2. Vertical line test: a curve is a function's graph iff no vertical line meets it more than once.
3. Domain restrictions: division by zero, even roots of negatives, logarithms of non-positives.

**Rules.** Each x has one image, but different x may share an image.

**Worked example.** f(x) = √(x − 2)/(x − 5): domain x ≥ 2, x ≠ 5.

**Common errors.** Allowing one input to map to two outputs; ignoring the domain.

### II.6.2 Types of function — one-one, onto, into, bijective

**Definition.** f: A → B is **one-one (injective)** if different inputs have different images; **onto (surjective)** if range = co-domain; **into** if range ⊂ co-domain; **bijective** if both one-one and onto.

**Key facts**
1. One-one: f(x₁) = f(x₂) ⇒ x₁ = x₂.
2. Horizontal line test: one-one iff every horizontal line meets the graph at most once.
3. For finite sets with n(A) = m, n(B) = n: number of functions = nᵐ; number of one-one functions = ⁿPₘ (n ≥ m); bijections (m = n) = n!.
4. f(x) = x² is many-one on R, but one-one on [0, ∞).

**Rules.** To prove onto: solve y = f(x) for x and show x lies in the domain for every y in the co-domain.

**Worked example.** f(x) = 2x + 3 on R: f(x₁) = f(x₂) ⇒ x₁ = x₂ (one-one); x = (y − 3)/2 exists for every y (onto); so f is bijective.

**Common errors.** Calling f(x) = x² one-one on R; mixing up "into" and "onto".

### II.6.3 Composite and inverse functions

**Definition.** The **composite** of f: A → B and g: B → C is g∘f: A → C, (g∘f)(x) = g(f(x)). The **inverse** f⁻¹: B → A of a bijective f satisfies f⁻¹(f(x)) = x and f(f⁻¹(y)) = y.

**Key facts**
1. g∘f ≠ f∘g in general.
2. Composition is associative: h∘(g∘f) = (h∘g)∘f.
3. f exists with an inverse iff f is bijective.
4. (g∘f)⁻¹ = f⁻¹∘g⁻¹.
5. Graph of f⁻¹ is the reflection of the graph of f in the line y = x.

**Rules.** To find f⁻¹: put y = f(x), solve for x in terms of y, then swap names.

**Worked example.** f(x) = 3x − 2; g(x) = x². (g∘f)(x) = (3x − 2)²; (f∘g)(x) = 3x² − 2. f⁻¹(x) = (x + 2)/3.

**Common errors.** Reading (g∘f)(x) as f(g(x)); forgetting to reverse the order in (g∘f)⁻¹.

### II.6.4 Standard functions and their graphs — constant, identity, polynomial, rational, modulus, signum, greatest-integer, exponential, logarithmic

**Definition.** **Standard functions:** constant f(x) = c; identity f(x) = x; polynomial; rational P(x)/Q(x); modulus |x|; signum; greatest-integer [x]; exponential aˣ; logarithmic logₐ x.

**Key facts**
1. |x| = x for x ≥ 0, −x for x < 0; domain R, range [0, ∞).
2. sgn(x) = 1, 0, −1 for x > 0, = 0, < 0.
3. [x] = greatest integer ≤ x; domain R, range Z; [2.7] = 2, [−2.7] = −3.
4. aˣ (a > 0, a ≠ 1): domain R, range (0, ∞); logₐ x: domain (0, ∞), range R; they are inverses of each other.
5. Graphs: |x| is V-shaped; [x] is a step graph; aˣ increasing for a > 1 and passing through (0, 1); log x passes through (1, 0).

**Rules.** The graph of the inverse is the mirror image in y = x.

**Worked example.** [3.2] + [−3.2] = 3 + (−4) = −1.

**Common errors.** Taking [−2.7] = −2; giving log a defined range of all reals.

### II.6.5 Algebra of functions

**Definition.** For functions f and g with domains D_f, D_g, the **algebra of functions** gives (f ± g)(x) = f(x) ± g(x), (fg)(x) = f(x)g(x), (f/g)(x) = f(x)/g(x), (cf)(x) = c f(x).

**Key facts**
1. Domain of f ± g and fg is D_f ∩ D_g.
2. Domain of f/g is D_f ∩ D_g with points where g(x) = 0 removed.
3. Operations are commutative and associative for sum and product.

**Rules.** Always state the domain of the new function.

**Worked example.** f(x) = √x, g(x) = x − 1: (f/g)(x) = √x/(x − 1), domain [0, ∞) − {1}.

**Common errors.** Ignoring the intersection of domains.

### II.6.6 Even and odd functions

**Definition.** A function f is **even** if f(−x) = f(x) for all x in the domain; **odd** if f(−x) = −f(x).

**Key facts**
1. Even: graph symmetric about the y-axis (x², |x|, cos x). Odd: symmetric about the origin (x³, sin x, tan x).
2. Domain must be symmetric about 0.
3. Sum of even functions is even; sum of odd is odd; product of two odd functions is even; product of an even and an odd function is odd.
4. Any function = even part + odd part: f(x) = ½[f(x) + f(−x)] + ½[f(x) − f(−x)].
5. A function can be neither (e.g. x + 1).

**Rules.** Compute f(−x) and compare with f(x) and −f(x).

**Worked example.** f(x) = x³ + x: f(−x) = −x³ − x = −f(x); odd.

**Common errors.** Claiming 0 is both even and odd for all non-zero functions; neglecting to check the domain.

> **🧠 Mnemonic — Even vs odd functions**
> **"Even = Mirror (y-axis); Odd = Spin (origin)"**
> f(−x) = f(x) → even → mirror image about the y-axis
> f(−x) = −f(x) → odd → rotates 180° about the origin onto itself
> *Why it sticks:* even powers (x², x⁴) are even functions; odd powers are odd.

---

## Part II — Chapter 7: Limits

### II.7.1 The concept of a limit

**Definition.** The **limit** of f(x) as x approaches a is L, written lim_{x→a} f(x) = L, if f(x) gets arbitrarily close to L as x gets sufficiently close to (but not equal to) a.

**Key facts**
1. The value of f at x = a itself is irrelevant to the limit.
2. A limit, when it exists, is unique.
3. lim_{x→a} c = c; lim_{x→a} x = a.

**Rules.** Evaluate by direct substitution first; if the form is indeterminate, simplify.

**Worked example.** lim_{x→2} (x² + 1) = 5.

**Common errors.** Confusing the value f(a) with the limit.

### II.7.2 Left- and right-hand limits

**Definition.** The **left-hand limit** lim_{x→a⁻} f(x) is the value approached as x increases to a from the left; the **right-hand limit** lim_{x→a⁺} f(x) is the value approached from the right. The limit exists iff both exist and are equal.

**Key facts**
1. x → a⁻ means x = a − h, h → 0⁺; x → a⁺ means x = a + h.
2. Used for modulus, greatest-integer and piecewise functions.

**Rules.** Check LHL = RHL.

**Worked example.** lim_{x→0} |x|/x: LHL = −1, RHL = +1, not equal, so the limit does not exist.

**Common errors.** Reporting the limit without comparing both sides.

### II.7.3 Algebra of limits

**Definition.** The **algebra of limits**: if lim f = l and lim g = m (finite), the limits of sums, products and quotients follow from l and m.

**Key facts**
1. lim (f ± g) = l ± m; lim (fg) = lm; lim (cf) = cl.
2. lim (f/g) = l/m provided m ≠ 0.
3. lim [f(x)]ⁿ = lⁿ.

**Rules.** Valid only when both individual limits exist and are finite.

**Worked example.** lim_{x→3} (x² − x)/(x + 1) = 6/4 = 3/2.

**Common errors.** Using the quotient rule when the denominator's limit is 0.

### II.7.4 Standard limits — trigonometric, exponential, logarithmic

**Definition.** **Standard limits** are results used to evaluate others.

**Key facts**
1. lim_{x→a} (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.
2. lim_{x→0} sin x/x = 1; lim_{x→0} tan x/x = 1 (x in radians); lim_{x→0} (1 − cos x)/x² = ½.
3. lim_{x→0} (eˣ − 1)/x = 1; lim_{x→0} (aˣ − 1)/x = log a.
4. lim_{x→0} log(1 + x)/x = 1.
5. lim_{x→0} (1 + x)^(1/x) = e; lim_{x→∞} (1 + 1/x)ˣ = e.

**Rules.** Rewrite the given limit so it matches a standard form (adjust variable by multiplying and dividing).

**Worked example.** lim_{x→0} sin 3x/x = 3 lim (sin 3x)/(3x) = 3.

**Common errors.** Using sin x/x → 1 with x in degrees; forgetting the log a factor.

> **🧠 Mnemonic — Standard limits at 0 that equal 1**
> **"Sin, Tan, Exp, Log — all one"**
> sin x/x → 1
> tan x/x → 1
> (eˣ − 1)/x → 1
> log(1 + x)/x → 1
> *Why it sticks:* the four common functions all have slope 1 at the origin.

### II.7.5 Limits of the form 0/0 and ∞/∞

**Definition.** A limit is of the form **0/0** if both numerator and denominator tend to 0, and of the form **∞/∞** if both tend to infinity; these are **indeterminate forms** and need simplification.

**Key facts**
1. Other indeterminate forms: ∞ − ∞, 0·∞, 1^∞.
2. Methods: factorisation, rationalisation, standard limits, dividing by the highest power.
3. A form 0/0 does not mean the limit is zero or non-existent.

**Rules.** Simplify to remove the factor that makes numerator and denominator vanish.

**Worked example.** lim_{x→2} (x² − 4)/(x − 2) = lim (x + 2) = 4.

**Common errors.** Stopping at 0/0 and declaring "undefined".

### II.7.6 Limits at infinity

**Definition.** A **limit at infinity** lim_{x→∞} f(x) describes the behaviour of f as x grows without bound.

**Key facts**
1. lim_{x→∞} 1/xⁿ = 0 (n > 0).
2. For a rational function P(x)/Q(x) of degrees p, q: limit = 0 if p < q; = ratio of leading coefficients if p = q; ∞ (or −∞) if p > q.
3. Method: divide numerator and denominator by the highest power of x.

**Rules.** Use 1/x → 0 as x → ∞.

**Worked example.** lim_{x→∞} (3x² + 1)/(2x² − x) = 3/2.

**Common errors.** Treating ∞/∞ as 1.

### II.7.7 The substitution and factorisation methods

**Definition.** The **substitution method** evaluates by direct substitution of x = a when no indeterminate form arises (or after changing variables); the **factorisation method** cancels common factors causing 0/0.

**Key facts**
1. Substitution x = a + h (h → 0) helps with trigonometric limits.
2. Factorisation uses identities a² − b² = (a − b)(a + b), a³ − b³ = (a − b)(a² + ab + b²).
3. Change of variable y = 1/x converts x → ∞ into y → 0.

**Rules.** Cancel the factor (x − a) before substituting.

**Worked example.** lim_{x→1} (x³ − 1)/(x² − 1) = lim (x² + x + 1)/(x + 1) = 3/2.

**Common errors.** Substituting before cancelling, ending with 0/0.

### II.7.8 Limits of rationalised expressions

**Definition.** For expressions with square roots, **rationalise** by multiplying numerator and denominator by the conjugate to remove the 0/0 form.

**Key facts**
1. (√a − √b)(√a + √b) = a − b.
2. Conjugate of √(x + 1) − 1 is √(x + 1) + 1.

**Rules.** Multiply and divide by the conjugate, simplify, then substitute.

**Worked example.** lim_{x→0} (√(1 + x) − 1)/x = lim x/[x(√(1 + x) + 1)] = 1/2.

**Common errors.** Rationalising only the numerator without cancelling x.

---

## Part II — Chapter 8: Continuity

### II.8.1 Continuity of a function at a point and over an interval

**Definition.** A function f is **continuous at x = a** if lim_{x→a} f(x) exists and equals f(a): i.e. LHL = RHL = f(a). f is continuous over an interval if it is continuous at every point of it.

**Key facts**
1. Three conditions: f(a) defined; limit exists; limit = f(a).
2. Continuous on (a, b) means at all interior points; on [a, b] additionally one-sided continuity at the end points.
3. Graph can be drawn without lifting the pen over the interval.

**Rules.** Check LHL, RHL and f(a).

**Worked example.** f(x) = x² for x ≠ 1, f(1) = 3: limit at 1 is 1 ≠ 3, so f is discontinuous at x = 1.

**Common errors.** Checking only that f(a) exists.

### II.8.2 Types of discontinuity — removable and irremovable, jump

**Definition.** A discontinuity at x = a is **removable** if the limit exists but ≠ f(a) (or f(a) is undefined); **irremovable** otherwise. A **jump discontinuity** occurs when LHL and RHL both exist but are unequal.

**Key facts**
1. Removable: redefining f(a) = lim removes the discontinuity.
2. Jump: finite break, e.g. [x] at integers.
3. Infinite discontinuity: a limit tends to ±∞ (e.g. 1/x at 0).
4. Oscillatory discontinuity: no limit.

**Rules.** Classify by the behaviour of both one-sided limits.

**Worked example.** f(x) = (x² − 1)/(x − 1) at x = 1: limit 2, f(1) undefined ⇒ removable; set f(1) = 2.

**Common errors.** Calling a jump discontinuity removable.

> **🧠 Mnemonic — Types of discontinuity**
> **"RJIO" — Removable, Jump, Infinite, Oscillatory**
> R — Removable (limit exists ≠ f(a))
> J — Jump (LHL ≠ RHL, finite)
> I — Infinite (limit → ±∞)
> O — Oscillatory (no limit)
> *Why it sticks:* a pronounceable four-letter tag.

### II.8.3 Continuity of standard functions

**Definition.** **Continuity of standard functions:** polynomials, rational functions (where the denominator ≠ 0), |x|, sin x, cos x, eˣ, aˣ, log x (x > 0) are continuous on their domains.

**Key facts**
1. tan x, sec x are continuous except at x = (2n + 1)π/2; cot x, cosec x except at nπ.
2. [x] is discontinuous at every integer.
3. Every polynomial is continuous on R.

**Rules.** A function is continuous wherever it is defined if built from continuous pieces.

**Worked example.** f(x) = 1/(x − 3) is continuous on R − {3}.

**Common errors.** Saying 1/x is discontinuous "at x = 0" and so not continuous at all (it is continuous on its domain).

### II.8.4 Algebra of continuous functions

**Definition.** **Algebra of continuous functions:** if f and g are continuous at a, then so are f ± g, fg, cf, and f/g (provided g(a) ≠ 0).

**Key facts**
1. The composite g∘f is continuous at a if f is continuous at a and g is continuous at f(a).
2. The converse fails: a sum can be continuous even if the individual functions are not.

**Rules.** Apply the theorem repeatedly to build up complicated functions.

**Worked example.** h(x) = sin(x²) + |x| is continuous on R (composite plus sum).

**Common errors.** Applying f/g when g(a) = 0.

### II.8.5 Continuity in an interval and at end points

**Definition.** A function is continuous in an interval [a, b] if it is continuous at every interior point and **one-sided continuous** at the end points: lim_{x→a⁺} f(x) = f(a) and lim_{x→b⁻} f(x) = f(b).

**Key facts**
1. Piecewise functions are continuous at the joining point iff LHL = RHL = value there.
2. To find an unknown constant k, equate the two limits.

**Rules.** At end points only the one-sided limit inside the interval is required.

**Worked example.** f(x) = kx + 1 for x ≤ 2 and 3 − x for x > 2: LHL = 2k + 1, RHL = 1; continuity requires 2k + 1 = 1 ⇒ k = 0.

**Common errors.** Requiring a two-sided limit at an end point.

---

## Part II — Chapter 9: Differentiation

### II.9.1 The derivative from first principles (ab-initio)

**Definition.** The **derivative** of f at x is f′(x) = lim_{h→0} [f(x + h) − f(x)]/h, if the limit exists. Finding it by this definition is **differentiation from first principles (ab-initio)**.

**Key facts**
1. Derivative at a point a: f′(a) = lim_{x→a} [f(x) − f(a)]/(x − a).
2. Differentiable at a point ⇒ continuous there (the converse is false; |x| at 0).
3. Left derivative = right derivative needed.

**Rules.** Compute the difference quotient, simplify, then take h → 0.

**Worked example.** f(x) = x²: [(x + h)² − x²]/h = 2x + h → 2x.

**Common errors.** Substituting h = 0 before simplifying; claiming continuity implies differentiability.

### II.9.2 The derivative as a rate measure and as the slope of a tangent

**Definition.** The derivative has two interpretations: the **rate of change** dy/dx of y with respect to x, and the **slope of the tangent** to y = f(x) at a point.

**Key facts**
1. Slope of the tangent at (x₁, y₁) = f′(x₁); slope of the normal = −1/f′(x₁).
2. Tangent: y − y₁ = f′(x₁)(x − x₁).
3. Velocity v = ds/dt; acceleration a = dv/dt.

**Rules.** Always evaluate f′ at the given point.

**Worked example.** y = x² at x = 3: slope = 6; tangent y − 9 = 6(x − 3).

**Common errors.** Using the slope of the tangent as the slope of the normal.

### II.9.3 Derivatives of standard functions

**Definition.** **Derivatives of standard functions.**

**Key facts**
1. d/dx (c) = 0; d/dx (xⁿ) = nxⁿ⁻¹.
2. d/dx (eˣ) = eˣ; d/dx (aˣ) = aˣ log a; d/dx (log x) = 1/x.
3. d/dx (sin x) = cos x; d/dx (cos x) = −sin x; d/dx (tan x) = sec²x.
4. d/dx (cot x) = −cosec²x; d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.
5. d/dx (√x) = 1/(2√x); d/dx (1/x) = −1/x².

**Rules.** Rewrite roots and reciprocals as powers before differentiating.

**Worked example.** d/dx (3x⁴ − 2 sin x) = 12x³ − 2 cos x.

**Common errors.** d/dx (cos x) = sin x (sign); d/dx (aˣ) = xaˣ⁻¹.

> **🧠 Mnemonic — Signs in trigonometric derivatives**
> **"Co-functions carry a minus"**
> d(sin) = + cos; d(tan) = + sec²; d(sec) = + sec tan
> d(cos) = − sin; d(cot) = − cosec²; d(cosec) = − cosec cot
> *Why it sticks:* every function starting with "co" has a negative derivative.

### II.9.4 Rules — sum, difference, product, quotient

**Definition.** **Rules of differentiation:** sum, difference, product and quotient.

**Key facts**
1. (u ± v)′ = u′ ± v′; (cu)′ = cu′.
2. **Product:** (uv)′ = u′v + uv′.
3. **Quotient:** (u/v)′ = (u′v − uv′)/v², v ≠ 0.

**Rules.** Differentiate each factor in turn; keep order in the quotient numerator.

**Worked example.** d/dx (x² sin x) = 2x sin x + x² cos x. d/dx (x/(x + 1)) = [1·(x + 1) − x·1]/(x + 1)² = 1/(x + 1)².

**Common errors.** (uv)′ = u′v′; reversing the order in the quotient numerator.

> **🧠 Mnemonic — Quotient rule**
> **"Low d-High minus High d-Low, over Low-Low"**
> (u/v)′ = (v·u′ − u·v′)/v²
> *Why it sticks:* the jingle keeps the numerator order and the squared denominator.

### II.9.5 The chain rule

**Definition.** The **chain rule**: if y = f(u) and u = g(x), then dy/dx = (dy/du)(du/dx).

**Key facts**
1. For composite functions h(x) = f(g(x)): h′(x) = f′(g(x))·g′(x).
2. Can be chained further for three or more nested functions.

**Rules.** Differentiate the outer function, keep the inner, then multiply by the derivative of the inner.

**Worked example.** d/dx (sin x²) = cos(x²)·2x; d/dx (3x + 1)⁵ = 5(3x + 1)⁴·3 = 15(3x + 1)⁴.

**Common errors.** Forgetting to multiply by the inner derivative.

### II.9.6 Derivatives of composite, implicit, parametric, inverse and logarithmic functions

**Definition.** Derivatives of various function types:

**Key facts**
1. **Composite:** by the chain rule.
2. **Implicit** (F(x, y) = 0): differentiate both sides w.r.t. x treating y as a function of x, using dy/dx; solve for dy/dx.
3. **Parametric** (x = φ(t), y = ψ(t)): dy/dx = (dy/dt)/(dx/dt), with dx/dt ≠ 0.
4. **Inverse functions:** d/dx (sin⁻¹x) = 1/√(1 − x²); d/dx (cos⁻¹x) = −1/√(1 − x²); d/dx (tan⁻¹x) = 1/(1 + x²); d/dx (cot⁻¹x) = −1/(1 + x²); sec⁻¹, cosec⁻¹: ±1/(|x|√(x² − 1)).
5. **Logarithmic differentiation:** for y = f(x)^g(x) or products and quotients, take logs: log y = g(x) log f(x), then differentiate. d/dx (xˣ) = xˣ(1 + log x).
6. If y = f(x) and x = f⁻¹(y), then dy/dx = 1/(dx/dy).

**Rules.** Choose the method matching the form of the function.

**Worked example.** x² + y² = 25: 2x + 2y y′ = 0 ⇒ y′ = −x/y. Parametric: x = t², y = 2t ⇒ dy/dx = 2/(2t) = 1/t.

**Common errors.** Omitting dy/dx in implicit differentiation; forgetting the logarithm step for variable powers.

### II.9.7 Higher-order derivatives

**Definition.** The **second derivative** d²y/dx² = d/dx (dy/dx) is the derivative of the first derivative; **higher-order derivatives** f‴, f⁗, … (or f⁽ⁿ⁾) follow in sequence.

**Key facts**
1. Acceleration = d²s/dt².
2. dⁿ/dxⁿ (eᵃˣ) = aⁿeᵃˣ; dⁿ/dxⁿ (xᵐ) = m!/(m − n)! xᵐ⁻ⁿ.
3. For parametric forms: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).

**Rules.** Differentiate repeatedly; simplify at each stage.

**Worked example.** y = x⁴: y′ = 4x³, y″ = 12x², y‴ = 24x.

**Common errors.** Using d²y/dx² = (dy/dx)²; using only dt for second derivative in parametric.

### II.9.8 Applications (introductory)

**Definition.** **Introductory applications** of derivatives: tangents and normals, rate of change, and increasing or decreasing behaviour.

**Key facts**
1. f is increasing where f′(x) > 0 and decreasing where f′(x) < 0.
2. Tangent: y − y₁ = f′(x₁)(x − x₁); normal: y − y₁ = −(1/f′(x₁))(x − x₁).
3. Related rates: dA/dt = (dA/dr)(dr/dt).

**Rules.** Sign of f′ determines monotonicity.

**Worked example.** Area of a circle changes as radius grows at 2 cm/s: dA/dt = 2πr·2; at r = 5, dA/dt = 20π cm²/s.

**Common errors.** Mixing up the slope of the tangent and the normal; omitting units.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Angle conversion factors | PI = 180 | D → R: multiply by π/180 (degree is the Denominator side: 180 below); R → D: multiply by 180/π (radian's π cancels) |
| 2 | Positive ratios by quadrant (I to IV) | All Students Take Coffee" (ASTC) | A — All positive (I); S — Sine (and cosec) positive (II); T — Tangent (and cot) positive (III); C — Cosine (and sec) positive (IV) |
| 3 | When does the ratio change? | Odd multiples of 90 flip, even multiples stay | 90°, 270° (odd multiples of 90°) — sin ⇄ cos, tan ⇄ cot; 180°, 360° (even multiples of 90°) — ratio unchanged; Then fix the sign by ASTC. |
| 4 | Pythagorean identities | 1 + tan = sec, 1 + cot = cosec (squared) | sin² + cos² = 1 (divide by cos² to get 1 + tan² = sec²; divide by sin² to get 1 + cot² = cosec²) |
| 5 | Signs in sin and cos sum/difference formulae | Sin keeps, Cos flips | sin(A ± B): sign stays the same as in the angle (sin A cos B ± cos A sin B); cos(A ± B): sign is reversed (cos A cos B ∓ sin A sin B) |
| 6 | Sum-to-product patterns | Sin+Sin = Sin·Cos, Cos+Cos = Cos·Cos | sin + sin → 2 sin(avg) cos(half-diff); cos + cos → 2 cos(avg) cos(half-diff); cos − cos → −2 sin(avg) sin(half-diff) |
| 7 | Which rule when | SAS and SSS need Cosine; ASA, AAS need Sine | S-A-S → cosine rule; S-S-S → cosine rule; A-S-A / A-A-S → sine rule |
| 8 | Principal value ranges | Sin and Tan stay Around zero; Cos and Cot stay Positive from zero | sin⁻¹, tan⁻¹ (and cosec⁻¹) → symmetric about 0 (−π/2 to π/2); cos⁻¹ (sec⁻¹), cot⁻¹ → start at 0 and run up to π |
| 9 | Matrix multiplication compatibility | Inner match, outer result | (m × n)(n × p): the inner numbers n must match; the outer numbers m × p give the order of the product. |
| 10 | Forms of a line | SPIT-NG | S — Slope-intercept (y = mx + c); P — Point-slope; I — Intercept (double-intercept); T — Two-point; N — Normal form; G — General form |
| 11 | Eccentricity and conic type | 0, Less, One, More | e = 0 → circle; e < 1 → ellipse; e = 1 → parabola; e > 1 → hyperbola |
| 12 | Ellipse vs hyperbola: relation between a, b, e | Ellipse MINUS (1 − e²), Hyperbola PLUS (e² − 1) | Ellipse: b² = a²(1 − e²); Hyperbola: b² = a²(e² − 1) |
| 13 | Mutually exclusive vs independent | Exclusive = Can't Meet; Independent = Don't Influence | Mutually exclusive: A ∩ B = ∅ (P(A ∩ B) = 0); Independent: P(A ∩ B) = P(A)P(B) |
| 14 | Powers of i | 1, i, −1, −i" cycle | i⁰ = 1; i¹ = i; i² = −1; i³ = −i; then repeats (period 4) |
| 15 | Properties of ω | ω-cubed is one, sum is none | ω³ = 1; 1 + ω + ω² = 0 |
| 16 | Order of the means | AGH" (A ≥ G ≥ H) | A — Arithmetic (largest); G — Geometric (middle); H — Harmonic (smallest) |
| 17 | Sum of cubes | Cubes = (Σn)² | Σn³ = (n(n + 1)/2)², the square of the sum of the first n natural numbers |
| 18 | Permutation vs Combination | Permutation = Position; Combination = Committee | Permutation: order matters (arranging, seating, codes); Combination: order does not matter (selecting a team or committee) |
| 19 | Steps of induction | Domino rule: First falls, each topples next | Basis — first domino falls (P(1) true); Hypothesis — assume the k-th falls; Step — show the (k+1)-th falls |
| 20 | De Morgan's laws | Break the line, change the sign | (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′ |
| 21 | Equivalence relation | RST | R — Reflexive; S — Symmetric; T — Transitive |
| 22 | Even vs odd functions | Even = Mirror (y-axis); Odd = Spin (origin) | f(−x) = f(x) → even → mirror image about the y-axis; f(−x) = −f(x) → odd → rotates 180° about the origin onto itself |
| 23 | Standard limits at 0 that equal 1 | Sin, Tan, Exp, Log — all one | sin x/x → 1; tan x/x → 1; (eˣ − 1)/x → 1; log(1 + x)/x → 1 |
| 24 | Types of discontinuity | RJIO" — Removable, Jump, Infinite, Oscillatory | R — Removable (limit exists ≠ f(a)); J — Jump (LHL ≠ RHL, finite); I — Infinite (limit → ±∞); O — Oscillatory (no limit) |
| 25 | Signs in trigonometric derivatives | Co-functions carry a minus | d(sin) = + cos; d(tan) = + sec²; d(sec) = + sec tan; d(cos) = − sin; d(cot) = − cosec²; d(cosec) = − cosec cot |
| 26 | Quotient rule | Low d-High minus High d-Low, over Low-Low | (u/v)′ = (v·u′ − u·v′)/v² |

---

## Sources
- Mathematics and Statistics (Arts and Science) Part I and Part II, Standard Eleven, Maharashtra State Bureau of Textbook Production and Curriculum Research (Balbharati), Pune, 2019 edition.
- Parent syllabus file: `../MH_Class-11_Science-PCM.md`, section 3.3.
- Standard results cross-checked against NCERT Class 11 and 12 Mathematics where the topic overlaps.
