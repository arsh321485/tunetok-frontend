---
notes_for: school|WB|Class-10
board: WBBSE (Madhyamik)
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: WBBSE Class 10 Mathematics (Ganit Prabha) — see Sources
session: 2026-27
mnemonic_count: 25
last_written: 2026-10-08
---

# WBBSE Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../WB_Class-10.md` §3.1 · Madhyamik Pariksha, session 2026-27*

## How to use these notes
Every chapter and sub-topic in the syllabus appears below as its own heading, in syllabus order. Each has Definition, Key facts, Rules, a Worked example, Common errors and (where a list exists) a mnemonic. Mnemonics are collected at the end. The syllabus has no coordinate geometry or probability chapter; none is written here.

> ⚠️ Unverified — Exact textbook edition/title and chapter numbering vary between printings; headings follow the syllabus wording, not textbook numbering.

---

## Chapter 1 — Arithmetic

### 1.1 Simple interest

**Definition.** **Interest** is the extra money paid for using borrowed money. In **simple interest (SI)** the interest is calculated on the original principal only, for every period.

**Key facts**
1. Principal (P) = money lent; Rate (r) = interest per Rs 100 per year; Time (n) in years; Amount (A) = P + I.
2. Interest grows by the same amount each year (an arithmetic progression).

**Rules**
- I = P × r × n / 100
- A = P + I = P(1 + rn/100)
- If time is in months, divide by 12; in days, by 365.

**Worked example.** Find SI and amount on Rs 5,000 at 8% per annum for 3 years.
I = 5000 × 8 × 3 / 100 = Rs 1,200. A = 5000 + 1200 = Rs 6,200.

**Common errors**
- Using months directly as n. Convert: 9 months = 9/12 year.
- Reporting interest when the question asks for amount.

> **🧠 Mnemonic — Simple interest formula**
> **"PRT over 100"**
> P — Principal
> R — Rate
> T — Time
> /100 — because rate is per hundred
> *Why it sticks:* "Pert" like a "Pirate over a hundred" coins.

### 1.2 Compound interest and uniform rate of increase or decrease

**Definition.** In **compound interest (CI)** the interest of each period is added to the principal, and the next period's interest is computed on this new, larger principal.

**Key facts**
1. CI = A − P. CI exceeds SI for more than one period.
2. For the first year CI = SI.
3. **Uniform rate of increase** (population, growth) uses (1 + r/100); **uniform decrease** (depreciation) uses (1 − r/100).

**Rules**
- Yearly: A = P(1 + r/100)^n
- Half-yearly: A = P(1 + r/200)^(2n); quarterly: A = P(1 + r/400)^(4n)
- Different rates r1, r2, r3 in successive years: A = P(1 + r1/100)(1 + r2/100)(1 + r3/100)
- Growth: Pn = P0(1 + r/100)^n; Depreciation: Vn = V0(1 − r/100)^n

**Worked example.** Compound interest on Rs 10,000 at 10% p.a. for 2 years, compounded yearly.
A = 10000 × (1.1)² = 10000 × 1.21 = Rs 12,100. CI = 12100 − 10000 = Rs 2,100. (SI would be Rs 2,000; difference Rs 100 = P(r/100)².)

**Common errors**
- Writing A as the CI. Always subtract P.
- Half-yearly: forgetting to halve the rate AND double the periods.
- Using (1 + r/100) for decrease; it must be (1 − r/100).

> **🧠 Mnemonic — Compounding frequency adjustments**
> **"Half the rate, double the time"**
> Half-yearly: rate ÷ 2, periods × 2
> Quarterly: rate ÷ 4, periods × 4
> Monthly: rate ÷ 12, periods × 12
> *Why it sticks:* a seesaw — as the rate per period falls, the number of periods rises by the same factor.

### 1.3 Partnership business

**Definition.** A **partnership** is a business run by two or more persons who invest capital (for given times) and share profit or loss in proportion to their investments.

**Key facts**
1. If the time of investment is equal, profit is shared in the ratio of capitals.
2. If the capital is equal, profit is shared in the ratio of times.
3. If both differ, profit is shared in the ratio of (capital × time).
4. A **sleeping (silent) partner** invests only; a working partner may also receive a salary/commission first.

**Rules**
- Share of A = [A's (capital × time)] / [Sum of all (capital × time)] × total profit.
- Loss is shared in the same ratio.

**Worked example.** A invests Rs 4,000 for 12 months, B invests Rs 6,000 for 8 months. Profit Rs 9,600.
A : B = 4000×12 : 6000×8 = 48000 : 48000 = 1 : 1. Each gets Rs 4,800.

**Common errors**
- Dividing profit by capital alone when times differ.
- Mixing years and months in the ratio; use one unit.

> **🧠 Mnemonic — Partnership profit-sharing ratio**
> **"CT shares the loot"**
> C — Capital
> T — Time
> *Why it sticks:* a "CT scan" of each partner: capital times time decides the share.

---

## Chapter 2 — Algebra

### 2.1 Quadratic equation in one variable

**Definition.** An equation that can be written as **ax² + bx + c = 0** (a, b, c real, a ≠ 0) is a **quadratic equation**. Its solutions are its **roots**.

**Key facts**
1. A quadratic has exactly two roots (real equal, real distinct, or non-real).
2. **Discriminant** D = b² − 4ac decides nature: D > 0 two distinct real roots; D = 0 two equal real roots; D < 0 no real roots. If D is a perfect square (a, b, c rational) roots are rational.
3. Sum of roots = −b/a; product of roots = c/a.

**Rules**
- Factorisation (splitting the middle term) or completing the square.
- **Sridharacharya formula:** x = [−b ± √(b² − 4ac)] / 2a

**Worked example.** Solve 2x² − 7x + 3 = 0.
D = 49 − 24 = 25. x = (7 ± 5)/4 → x = 3 or x = 1/2. Check: sum = 3.5 = 7/2 ✓; product = 1.5 = 3/2 ✓.

**Common errors**
- Not bringing the equation to standard form (= 0) first.
- Sign slip in −b when b is negative; −(−7) = +7.
- Dividing both sides by x and losing the root x = 0.

> **🧠 Mnemonic — Nature of roots from D**
> **"Positive Two, Zero One, Negative None"**
> D > 0 — two distinct real roots
> D = 0 — one repeated real root
> D < 0 — no real root
> *Why it sticks:* the count of roots follows the sign of D.

### 2.2 Variation

**Definition.** Two quantities are in **direct variation** if their ratio is constant (x ∝ y means x = ky); in **inverse variation** if their product is constant (x ∝ 1/y means xy = k). k is the **constant of variation**.

**Key facts**
1. **Joint variation:** x ∝ yz means x varies with y when z is fixed and with z when y is fixed; x = kyz.
2. If x ∝ y and y ∝ z then x ∝ z.
3. If x ∝ y and z ∝ y then (x ± z) ∝ y.
4. More men, less time (inverse); more cost, more weight (direct).

**Rules**
- Direct: x1/y1 = x2/y2. Inverse: x1·y1 = x2·y2.
- Find k from the first set of data, then substitute.

**Worked example.** y ∝ x, y = 12 when x = 4. Find y when x = 7.
k = 12/4 = 3, so y = 3x = 21.
Inverse: 6 men finish a job in 10 days; 4 men take 6×10/4 = 15 days.

**Common errors**
- Treating inverse variation as direct (men–days).
- Forgetting the constant k exists and equating x and y directly.

> **🧠 Mnemonic — Types of variation**
> **"DIJ — Direct is a Quotient, Inverse is a Product, Joint is a Mix"**
> D — Direct: x/y = k
> I — Inverse: xy = k
> J — Joint: x/(yz) = k
> *Why it sticks:* DIJ lists the three types, each tied to its constant.

### 2.3 Quadratic surd

**Definition.** A number of the form √a (a a positive rational that is not a perfect square) is a **quadratic surd**; a surd is **pure** (√12) or **mixed** (2√3 = √12). A **binomial quadratic surd** has two terms, e.g. 3 + √5.

**Key facts**
1. Surds are irrational; √2, √3, √5, √6, √7 are standard examples.
2. **Similar surds** have the same surd part: 2√3 and 5√3.
3. **Conjugate** of a + √b is a − √b; their product a² − b is rational.
4. √(a + b ± 2√(ab)) = √a ± √b (square root of a binomial surd).

**Rules**
- √a × √b = √(ab); √a / √b = √(a/b).
- To rationalise 1/(a + √b), multiply numerator and denominator by a − √b.
- To compare surds, convert to pure surds and compare radicands.

**Worked example.** Rationalise 1/(3 + √5).
= (3 − √5)/[(3 + √5)(3 − √5)] = (3 − √5)/(9 − 5) = (3 − √5)/4.
Also: √(7 + 4√3) = √(7 + 2√12) = √(4+3 + 2√(4×3)) = 2 + √3. Compare 3√2 and 2√5: 18 < 20 so 2√5 is greater.

**Common errors**
- Writing √a + √b = √(a + b).
- Multiplying by the same expression instead of the conjugate.

> **🧠 Mnemonic — Rationalising a binomial surd**
> **"Flip the middle sign"**
> Denominator a + √b → multiply by a − √b
> Product becomes a² − b
> *Why it sticks:* flipping the middle sign makes the cross terms cancel.

### 2.4 Ratio and proportion

**Definition.** If a/b = c/d the four quantities are in **proportion** (a : b :: c : d); a, d are extremes, b, c means. Product of extremes = product of means (ad = bc).

**Key facts**
1. **Continued proportion:** a : b = b : c, so b² = ac; b is the **mean proportional** (b = √ac); c is the **third proportional** to a and b (c = b²/a).
2. **Properties** (given a/b = c/d):
   - Invertendo: b/a = d/c
   - Alternendo: a/c = b/d
   - Componendo: (a + b)/b = (c + d)/d
   - Dividendo: (a − b)/b = (c − d)/d
   - Componendo-dividendo: (a + b)/(a − b) = (c + d)/(c − d)
3. If a/b = c/d = e/f then each ratio = (a + c + e)/(b + d + f).

**Rules**
- To prove an identity, put a/b = c/d = k, so a = bk, c = dk, and substitute.

**Worked example.** If a/b = c/d, show (a + b)/(a − b) = (c + d)/(c − d).
Let a = bk, c = dk. LHS = (bk + b)/(bk − b) = (k+1)/(k−1). RHS = (dk + d)/(dk − d) = (k+1)/(k−1). ✓ (Numeric check: 2/3 = 4/6 gives −5 on both sides.)

**Common errors**
- Applying componendo with a − b on one side only.
- Cancelling (a + b) incorrectly across the equality sign.

> **🧠 Mnemonic — Properties of proportion**
> **"I Am Cool, Dude, Completely"**
> I — Invertendo
> A — Alternendo
> C — Componendo
> D — Dividendo
> C — Componendo-dividendo
> *Why it sticks:* the initial letters follow the order in which the properties are taught.

---

## Chapter 3 — Geometry

### 3.1 Theorems on circles and their application to the solution of geometric problems

**Definition.** A **tangent** to a circle is a line touching it at exactly one point (the point of contact); a **secant** meets it at two points. A **cyclic quadrilateral** has all four vertices on a circle.

**Key facts (theorems)**
1. A tangent is perpendicular to the radius through the point of contact.
2. Two tangents drawn from an external point are equal in length and subtend equal angles at the centre.
3. **Alternate segment theorem:** the angle between a tangent and a chord at the point of contact equals the angle in the alternate segment.
4. If two circles touch, the point of contact lies on the line joining the centres.
5. Opposite angles of a cyclic quadrilateral are supplementary; its exterior angle equals the interior opposite angle. Converses hold.
6. **Chord-chord / tangent-secant:** if chords AB and CD meet at P, PA·PB = PC·PD. If PT is a tangent and PAB a secant, PT² = PA·PB.
7. **Common tangents** to two circles (centres distance d, radii r1, r2): direct common tangent length = √[d² − (r1 − r2)²]; transverse = √[d² − (r1 + r2)²].

**Rules**
- Join centre to contact point to create a right angle; use Pythagoras with radius and tangent.
- In a cyclic quadrilateral, state the theorem by name when giving reasons.

**Worked example.** From P, tangent PT = 8 cm, and a secant PAB with PA = 4 cm. Find PB.
PT² = PA × PB → 64 = 4 × PB → PB = 16 cm.
Direct common tangent: d = 13, r1 = 8, r2 = 3: length = √(169 − 25) = 12 cm. Transverse: √(169 − 121) = √48 = 4√3 cm.

**Common errors**
- Using + instead of − in the direct common tangent formula.
- Quoting a theorem without naming the angles/segments.
- Confusing "angle in the alternate segment" with the angle on the same side.

> **🧠 Mnemonic — Circle-tangent theorem list**
> **"RETAIL"**
> R — Radius perpendicular to tangent
> E — Equal tangents from an external point
> T — Touching circles: contact on line of centres
> A — Alternate segment theorem
> I — Intersecting chords: product equal
> L — cyclic quadrilateral: opposite angles supplementary (Loop)
> *Why it sticks:* a shop assistant tells you the "retail" list of circle facts.

### 3.2 Construction of the circumcircle of a triangle

**Definition.** The **circumcircle** is the circle passing through all three vertices of a triangle; its centre is the **circumcentre**, equidistant from the vertices.

**Key facts**
1. The circumcentre is the point of concurrence of the perpendicular bisectors of the sides.
2. It lies inside an acute triangle, at the midpoint of the hypotenuse of a right triangle, outside an obtuse triangle.

**Rules (steps)**
1. Draw the triangle ABC from the given data.
2. Draw the perpendicular bisectors of AB and BC (using arcs of the same radius above half the side).
3. Mark their intersection as O.
4. With centre O and radius OA, draw the circle through A, B, C.
5. Write a short **Proof/Justification**: O is on the perpendicular bisectors so OA = OB = OC.

**Worked example.** Construct triangle ABC with AB = 6 cm, BC = 7 cm, CA = 5 cm and draw its circumcircle: draw the triangle, bisect AB and BC perpendicularly, mark O, measure OA (about 3.6 cm) and draw the circle. (Measured radius is approximate.)

**Common errors**
- Using angle bisectors (that gives the incentre).
- Light arcs; the bisector must be accurate and the arcs visible.

> **🧠 Mnemonic — Which centre, which line**
> **"Circum = Perpendicular, In = Angle"**
> Circumcentre — perpendicular bisectors
> Incentre — angle bisectors
> *Why it sticks:* "Circum-P" and "In-A" as paired tags.

### 3.3 Construction of the incircle of a triangle

**Definition.** The **incircle** is the circle that touches all three sides of a triangle from inside; its centre is the **incentre**; its radius is the **inradius**.

**Key facts**
1. The incentre is the point of concurrence of the internal angle bisectors.
2. It is equidistant from the three sides and always lies inside the triangle.

**Rules (steps)**
1. Draw triangle ABC.
2. Draw the bisectors of angles B and C; they meet at I.
3. From I draw a perpendicular IP to BC (arcs on BC).
4. With centre I and radius IP, draw the circle; it touches all sides.

**Worked example.** For triangle with sides 6, 7, 5 cm, bisect angles B and C, drop a perpendicular from I to BC; the inradius measured is about 1.5 cm. (Approximate by measurement.) Check by formula r = Area / s: s = 9, Area = √(9·3·2·4) = √216 ≈ 14.7, r ≈ 1.63 cm.

**Common errors**
- Drawing the radius from I to a vertex instead of the perpendicular to a side.
- Taking the foot of the perpendicular carelessly so the circle crosses a side.

> **🧠 Mnemonic — Incircle steps**
> **"BIPC — Bisect, Intersect, Perpendicular, Circle"**
> B — Bisect two angles
> I — Intersection is incentre
> P — Perpendicular to a side gives radius
> C — Circle drawn
> *Why it sticks:* four verbs in the order you do them.

---

## Chapter 4 — Trigonometry

### 4.1 Concept of measurement of angle

**Definition.** An angle is the amount of rotation of a ray about its endpoint. Three systems measure it: **sexagesimal** (degrees), **centesimal** (grades) and **circular** (radians). One **radian** is the angle subtended at the centre by an arc equal in length to the radius.

**Key facts**
1. Sexagesimal: 1 right angle = 90°; 1° = 60′; 1′ = 60″.
2. Centesimal: 1 right angle = 100 grades (100g); 1g = 100′; 1′ = 100″.
3. Circular: π radians = 180°; 1 radian ≈ 57°17′45″.
4. In a circle, θ (radian) = arc length / radius = l / r.

**Rules**
- D/90 = G/100 = 2R/π (D degrees, G grades, R radians).

**Worked example.** Convert 63° to grades and radians.
G = 63 × 100/90 = 70g. R = 63 × π/180 = 7π/20.

**Common errors**
- Treating "1 radian = π degrees".
- Forgetting the base of 60 for minutes in sexagesimal arithmetic.

> **🧠 Mnemonic — Angle systems**
> **"SCC: Sexagesimal 90, Centesimal 100, Circular π/2"**
> S — Sexagesimal: right angle = 90°
> C — Centesimal: right angle = 100g
> C — Circular: right angle = π/2 radians
> *Why it sticks:* the same right angle takes three different numbers.

### 4.2 Trigonometric ratios and trigonometric identities

**Definition.** In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ. An **identity** is true for all valid values of the angle.

**Key facts**
1. tan θ = sin θ/cos θ; cot θ = cos θ/sin θ.
2. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

3. Sign by quadrant: All positive in I; sin (cosec) in II; tan (cot) in III; cos (sec) in IV.

**Rules (identities)**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ

**Worked example.** Prove (1 − sin²θ) sec²θ = 1.
LHS = cos²θ × (1/cos²θ) = 1 = RHS ✓.
Find the value of sin 30° cos 60° + cos 30° sin 60° = 1/4 + 3/4 = 1.

**Common errors**
- Writing sin²θ as sin θ².
- Mixing opposite and adjacent when θ is not at the marked vertex.
- Cancelling "sin" like a factor.

> **🧠 Mnemonic — Definitions of the ratios**
> **"SOH-CAH-TOA"**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard sing-song used worldwide.

> **🧠 Mnemonic — sin values of 0°, 30°, 45°, 60°, 90°**
> **"√0, √1, √2, √3, √4 all over 2"**
> sin: √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos: the same list in reverse
> *Why it sticks:* counting 0 to 4 under the root.

> **🧠 Mnemonic — Signs in quadrants**
> **"All Silver Tea Cups"** (ASTC)
> A — All positive (I)
> S — Sin positive (II)
> T — Tan positive (III)
> C — Cos positive (IV)
> *Why it sticks:* anticlockwise from Q1, set the tea table.

### 4.3 Trigonometric ratios of complementary angles

**Definition.** Two angles are **complementary** if their sum is 90°. The ratio of an angle equals the co-ratio of its complement.

**Key facts**
1. sin(90° − θ) = cos θ; cos(90° − θ) = sin θ
2. tan(90° − θ) = cot θ; cot(90° − θ) = tan θ
3. sec(90° − θ) = cosec θ; cosec(90° − θ) = sec θ

**Rules.** Reduce any ratio of an angle above 45° to that of its complement; if the angles in a product add to 90° and the ratios are co-ratios, the product simplifies (tan θ · tan(90° − θ) = 1).

**Worked example.** Evaluate sin 25°/cos 65° + tan 20° tan 70°.
cos 65° = sin 25°, so the first term is 1; tan 70° = cot 20°, so tan 20° cot 20° = 1. Total = 2.

**Common errors**
- Writing sin(90° − θ) = sin θ.
- Applying the rule to angles that do not add to 90°.

> **🧠 Mnemonic — Co-function pairs**
> **"Sin-Cos, Tan-Cot, Sec-Cosec swap"**
> sin ↔ cos
> tan ↔ cot
> sec ↔ cosec
> *Why it sticks:* the "co" prefix means "of the complement".

### 4.4 Application — heights and distances

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the observer's eye level; the **angle of depression** is the angle below the horizontal to an object lower than the observer.

**Key facts**
1. Angle of elevation from the foot of an object equals the angle of depression from the top (alternate angles).
2. Draw a clear figure, mark right angles, and assign variables.
3. Use tan for height and base; sin/cos when the hypotenuse (rope, ladder, line of sight) is involved.

**Rules**
- tan θ = height / horizontal distance.
- For two observations, form two equations and eliminate the common unknown.

**Worked example.** A tower stands on level ground. From a point 30 m from its foot the angle of elevation of the top is 60°. Find its height (√3 = 1.732).
tan 60° = h/30 → h = 30√3 = 30 × 1.732 = 51.96 m ≈ 52 m.
Two-position: from points 20 m apart in line with a tower, elevations 30° and 60°. Let the nearer distance be x: h = x√3, h = (x + 20)/√3 → 3x = x + 20 → x = 10, h = 10√3 ≈ 17.3 m.

**Common errors**
- Measuring the angle from the vertical instead of the horizontal.
- Forgetting to add the observer's eye height.
- Using degrees in a calculator set to radians.

> **🧠 Mnemonic — Elevation vs depression**
> **"Eyes Up = Elevation, Down = Depression"**
> E — Elevation: line of sight above the horizontal
> D — Depression: line of sight below the horizontal
> *Why it sticks:* the direction of your eyes names the angle.

---

## Chapter 5 — Mensuration

### 5.1 Cuboid

**Definition.** A **cuboid** is a solid with six rectangular faces; a **cube** is a cuboid with all edges equal.

**Key facts**
1. Length l, breadth b, height h; 12 edges, 8 vertices, 6 faces.
2. Volume = l × b × h; Total surface area = 2(lb + bh + hl); Lateral surface area = 2h(l + b).
3. Diagonal = √(l² + b² + h²).
4. Cube of edge a: V = a³; TSA = 6a²; LSA = 4a²; diagonal = a√3.

**Worked example.** Cuboid 8 × 6 × 5 cm: V = 240 cm³; TSA = 2(48 + 30 + 40) = 236 cm²; diagonal = √(64 + 36 + 25) = √125 = 5√5 cm.

**Common errors**
- Using the formula for area as a volume.
- Mixed units (cm and m).

> **🧠 Mnemonic — Cuboid formulas**
> **"V is LBH; Two of each pair for surface"**
> V — l × b × h
> TSA — 2 × (lb + bh + hl)
> *Why it sticks:* faces come in three pairs.

### 5.2 Right circular cylinder

**Definition.** A solid generated by rotating a rectangle about one of its sides; two parallel circular ends of radius r joined by a curved surface of height h.

**Key facts**
1. Curved (lateral) surface area = 2πrh
2. Total surface area = 2πr(h + r)
3. Volume = πr²h
4. Hollow cylinder (inner radius r, outer R): V = πh(R² − r²).

**Worked example.** r = 7 cm, h = 10 cm (π = 22/7): CSA = 2 × 22/7 × 7 × 10 = 440 cm²; TSA = 2 × 22/7 × 7 × 17 = 748 cm²; V = 22/7 × 49 × 10 = 1,540 cm³.

**Common errors**
- Using diameter as radius.
- Adding only one circle when asked for the total surface.

> **🧠 Mnemonic — Cylinder formulas**
> **"Curved 2 pi r h, Volume pi r squared h"**
> CSA — 2πrh
> V — πr²h
> *Why it sticks:* volume is base area (πr²) times height.

### 5.3 Sphere

**Definition.** A solid all of whose surface points are at a fixed distance (radius r) from the centre.

**Key facts**
1. Surface area = 4πr²; Volume = (4/3)πr³.
2. Hemisphere: curved surface = 2πr²; total surface = 3πr²; volume = (2/3)πr³.
3. Spherical shell: V = (4/3)π(R³ − r³).

**Worked example.** r = 3 cm: S = 4π(9) = 36π ≈ 113.1 cm²; V = (4/3)π(27) = 36π ≈ 113.1 cm³ (numerically equal because r = 3).

**Common errors**
- Forgetting the 4/3 or squaring r instead of cubing.
- Using 3πr² for a hemisphere's curved area.

> **🧠 Mnemonic — Sphere and hemisphere**
> **"4-2-3 for area; 4/3 and 2/3 for volume"**
> Sphere area 4πr²; hemisphere curved 2πr²; hemisphere total 3πr²
> Volume: 4/3 πr³ and 2/3 πr³
> *Why it sticks:* halving the sphere halves each number.

### 5.4 Right circular cone

**Definition.** A solid obtained by rotating a right triangle about one of its perpendicular sides; base radius r, height h, slant height l.

**Key facts**
1. l = √(r² + h²)
2. Curved surface area = πrl; Total surface area = πr(l + r)
3. Volume = (1/3)πr²h
4. A cone's volume is one-third of the cylinder on the same base and height.

**Worked example.** r = 3, h = 4: l = 5; CSA = 15π cm²; TSA = 24π cm²; V = (1/3)π(9)(4) = 12π cm³.

**Common errors**
- Using h instead of l in the curved area.
- Forgetting 1/3 in volume.

> **🧠 Mnemonic — Cone formulas**
> **"Pi-R-L curves it; a third of the cylinder fills it"**
> CSA — πrl
> V — (1/3)πr²h
> *Why it sticks:* "pearl" curves around the cone.

### 5.5 Problems on composite and combined solids

**Definition.** A **combined solid** joins two or more standard solids (e.g. cone on a hemisphere, cylinder with hemispherical ends). A **recast** problem melts one solid into another, keeping volume constant.

**Key facts**
1. Volume of combined solid = sum of the parts.
2. Surface area = sum of exposed surfaces only; faces joined together are not counted.
3. When melted and recast: volume before = volume after (surface area changes).

**Worked example.** A toy has a cone (r = 3, h = 4) on a hemisphere of radius 3. 
Exposed surface = cone CSA + hemisphere CSA = π·3·5 + 2π·9 = 15π + 18π = 33π cm².
Volume = 12π + (2/3)π(27) = 12π + 18π = 30π cm³.
Recast: a metal sphere of radius 3 cm (V = 36π) melted into a cylinder of radius 2 cm: 36π = π·4·h → h = 9 cm.

**Common errors**
- Counting the joining circle twice.
- Forgetting that the number of small solids = total volume ÷ volume of one.

> **🧠 Mnemonic — Combined solid method**
> **"Split, Strip, Sum"**
> Split into standard solids
> Strip the joined faces
> Sum the volumes or surfaces
> *Why it sticks:* three actions, same S sound.

---

## Chapter 6 — Statistics

### 6.1 Mean

**Definition.** The **arithmetic mean** of a data set is the sum of all observations divided by their number. For grouped data each class is represented by its **class mark** (mid-value).

**Key facts**
1. Direct: x̄ = Σfx / Σf.
2. Assumed-mean (deviation) method: x̄ = a + Σfd / Σf, with d = x − a.
3. Step-deviation: x̄ = a + h × Σfu / Σf, with u = (x − a)/h.
4. Class mark = (lower limit + upper limit)/2.

**Worked example.** Classes 0–10 (f 5), 10–20 (8), 20–30 (15), 30–40 (12), 40–50 (10).
Class marks 5, 15, 25, 35, 45; fx = 25, 120, 375, 420, 450; Σfx = 1,390; Σf = 50. Mean = 27.8.

**Common errors**
- Using class limits instead of class marks.
- Summing x rather than fx.

> **🧠 Mnemonic — Grouped mean method**
> **"Mid, Multiply, Marry, Divide"**
> Mid — class mark
> Multiply — f × x
> Marry — add them up
> Divide — by Σf
> *Why it sticks:* a chain of four steps in order.

### 6.2 Median

**Definition.** The **median** is the middle value of data arranged in order; half the observations lie below it.

**Key facts**
1. Build the cumulative frequency (cf) column; the **median class** is the first class with cf ≥ N/2.
2. Median = L + [(N/2 − cf) / f] × h, where L = lower limit of median class, cf = cumulative frequency of the class before it, f = frequency of the median class, h = class width.

**Worked example.** Using the table above, N = 50, N/2 = 25; cf = 5, 13, 28, 40, 50. Median class 20–30; L = 20, cf = 13, f = 15, h = 10.
Median = 20 + (12/15) × 10 = 28.

**Common errors**
- Using the cf of the median class itself instead of the one before.
- Not making classes continuous before applying the formula.

> **🧠 Mnemonic — Median formula**
> **"Lower plus Half-N minus cf over f times h"**
> L — lower limit
> N/2 − cf — how far past the previous total
> /f × h — fraction of the class width
> *Why it sticks:* walk into the class by the fraction you still need.

### 6.3 Ogive

**Definition.** An **ogive** (cumulative frequency curve) is a graph of cumulative frequency against class boundaries.

**Key facts**
1. **Less-than ogive:** plot (upper limit, cf less than) and join; rises left to right.
2. **More-than ogive:** plot (lower limit, cf more than) and join; falls left to right.
3. The x-coordinate of the point where the two ogives intersect is the median.
4. Alternatively, from N/2 on the y-axis draw a horizontal to the less-than ogive, then down to the x-axis to read the median.

**Worked example.** From the table above plot (10, 5), (20, 13), (30, 28), (40, 40), (50, 50) starting from (0, 0). Draw a horizontal from y = 25; it meets the curve between x = 20 and x = 30, near x ≈ 28, agreeing with the calculated median.

**Common errors**
- Plotting against class marks rather than limits.
- Forgetting the starting point (lower limit of the first class, 0).

> **🧠 Mnemonic — Ogive types**
> **"Less-than uses Upper; More-than uses Lower"**
> Less-than — upper limits, rising curve
> More-than — lower limits, falling curve
> *Why it sticks:* opposite words, opposite limits.

### 6.4 Mode

**Definition.** The **mode** is the most frequently occurring value; for grouped data it lies in the **modal class**, the class with the highest frequency.

**Key facts**
1. Mode = L + [(f1 − f0) / (2f1 − f0 − f2)] × h
   L = lower limit of modal class, f1 = its frequency, f0 = frequency of the class before, f2 = frequency of the class after, h = width.
2. Empirical relation: Mode = 3 Median − 2 Mean (approximate).
3. A set may have more than one mode (bimodal).

**Worked example.** Modal class 20–30: f1 = 15, f0 = 8, f2 = 12, h = 10.
Mode = 20 + (7 / 10) × 10 = 27.

**Common errors**
- Swapping f0 and f2.
- Taking the class with highest cf as the modal class.

> **🧠 Mnemonic — Mode formula pieces**
> **"Mode: Modal minus Before, over Twice Modal minus Both"**
> numerator — f1 − f0
> denominator — 2f1 − f0 − f2
> *Why it sticks:* the denominator is "twice the modal, minus both neighbours".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Simple interest | PRT over 100 | Principal, Rate, Time over 100 |
| 2 | Compounding frequency | Half the rate, double the time | Half-yearly: rate/2, periods x2 etc. |
| 3 | Partnership | CT shares the loot | Capital x Time |
| 4 | Nature of roots | Positive Two, Zero One, Negative None | D>0, D=0, D<0 |
| 5 | Variation | DIJ | Direct x/y, Inverse xy, Joint x/yz |
| 6 | Rationalising | Flip the middle sign | Multiply by conjugate |
| 7 | Proportion properties | I Am Cool, Dude, Completely | Invertendo, Alternendo, Componendo, Dividendo, C-D |
| 8 | Circle theorems | RETAIL | Radius, Equal tangents, Touching, Alternate segment, Intersecting chords, cyclic quad |
| 9 | Circum vs in centre | Circum = Perpendicular, In = Angle | Perpendicular bisectors vs angle bisectors |
| 10 | Incircle steps | BIPC | Bisect, Intersect, Perpendicular, Circle |
| 11 | Angle systems | SCC | Sexagesimal 90, Centesimal 100, Circular pi/2 |
| 12 | Ratios | SOH-CAH-TOA | Sin, Cos, Tan definitions |
| 13 | Standard sin values | root 0..4 over 2 | 0, 1/2, 1/root2, root3/2, 1 |
| 14 | Quadrant signs | All Silver Tea Cups | All, Sin, Tan, Cos |
| 15 | Complementary | Sin-Cos, Tan-Cot, Sec-Cosec swap | Co-function pairs |
| 16 | Elevation/depression | Eyes Up = Elevation | Up/down from horizontal |
| 17 | Cuboid | V is LBH | Volume and 2(lb+bh+hl) |
| 18 | Cylinder | Curved 2 pi r h | CSA, V |
| 19 | Sphere | 4-2-3, 4/3 and 2/3 | Area and volume of sphere/hemisphere |
| 20 | Cone | Pi-R-L | CSA, V |
| 21 | Combined solids | Split, Strip, Sum | Method |
| 22 | Grouped mean | Mid, Multiply, Marry, Divide | Steps |
| 23 | Median | Lower plus Half-N minus cf over f times h | Formula |
| 24 | Ogive | Less-than uses Upper | Limits used |
| 25 | Mode | Modal minus Before, over Twice Modal minus Both | Formula |

---

## Sources
- Parent syllabus: `../WB_Class-10.md` (§3.1 Mathematics)
- WBBSE Class 10 Mathematics textbook (title and edition: see unverified note above)
- Standard Class 10 mathematics results (SI/CI, Sridharacharya, mensuration, statistics)
