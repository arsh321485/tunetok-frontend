---
notes_for: school|MZ|Class-10
board: MBSE
level: Class 10 (Secondary / HSLC)
subject: Mathematics
textbook: Learning Maths — Bilingual Textbook for Class 10 (Frank Educational Aids, Noida)
session: 2026-27
mnemonic_count: 20
last_written: 2026-10-08
---

# MBSE Class 10 (HSLC) — Mathematics: Complete Study Notes
*Based on the syllabus in `../MZ_Class-10.md` §3.1 · Textbook: Learning Maths — Bilingual Textbook for Class 10 (Frank Educational Aids)*

## How to use these notes
Each unit of the MBSE syllabus is a `##` section; every named sub-topic is a `###`. Each has Definition, Key facts, Rules, a worked example, Common errors and (where there is a list or sequence) a boxed Mnemonic block. All mnemonics are collected at the end. Paper: 80 marks, 3 hours; weightage Arithmetic 8, Algebra 18, Sets 3, Geometry 15, Coordinate Geometry 8, Trigonometry 10, Mensuration 10, Statistics 8.

> ⚠️ Unverified — The MBSE textbook is a bilingual commercial text; chapter order and numbering inside it were not checked. These notes follow the syllabus order and standard (NCERT-level) content.

---

## Unit 1 — Arithmetic (Commercial Mathematics; Time, Distance & Work) — 8 marks

### 1.1 Instalments

**Definition.** An **instalment** is a part-payment of a total amount made at regular intervals. *Instalment payment* settles a debt (principal + interest) in equal parts; *instalment buying* means paying part of the price in cash (down payment) and the balance in instalments, usually with interest. (Syllabus limits: buying — not more than 2 instalments; equal instalments only; payments — not more than three instalments.)

**Key facts**
1. Interest is charged on the unpaid balance only (simple interest in school problems).
2. Cash price − down payment = balance to be paid in instalments.
3. Total price paid = down payment + sum of instalments, so it exceeds the cash price by the interest.

**Rules / formulas**
- Simple interest: `SI = P × R × T / 100` (P principal, R rate % per annum, T years).
- Amount: `A = P + SI`.
- Equal yearly instalments x clearing a debt P in 2 years at R% simple interest: the first instalment earns interest for 1 year, so `x(1 + R/100) + x = P(1 + 2R/100)`, giving `x = P(1 + 2R/100) / (2 + R/100)`.
- Instalment buying: financed balance B = cash price − down payment; apply the same equation with B in place of P.

**Worked example.** A radio costs Rs 2,000 cash. It can be bought by paying Rs 800 down and the balance in 2 equal yearly instalments at 10% p.a. SI. Find each instalment.
1. Balance B = 2000 − 800 = 1200.
2. Let each instalment be x. Debt after 2 years with interest = 1200 + 1200×10×2/100 = 1200 + 240 = 1440.
3. First instalment x paid at end of year 1 earns SI for 1 year in the lender's view: x + x×10/100 = 1.1x. Second instalment x paid at end of year 2: x.
4. 1.1x + x = 1440 → 2.1x = 1440 → x ≈ Rs 685.71.

**Common errors**
- Charging interest on the whole cash price instead of the balance after down payment.
- Forgetting that an early instalment is credited with interest for the remaining time.
- Mixing yearly rate with half-yearly periods.

> **🧠 Mnemonic — Instalment buying steps**
> **CBIR**
> C — Cash price minus down payment
> B — Balance is what is financed
> I — Interest on balance (SI = PRT/100)
> R — Reduce the debt by equal instalments
> *Why it sticks:* "Cash, Balance, Interest, Repay" is the order you actually write the solution.

### 1.2 Time, distance and work

**Definition.** **Time and work**: if a worker does a job in n days, the work done in 1 day is 1/n. **Time and distance**: `Speed = Distance / Time`.

**Key facts**
1. Treat the whole job as 1 unit.
2. Work rates add when workers work together; a pipe that empties a tank has a negative rate.
3. Boat in stream: downstream speed = u + v, upstream = u − v (u = boat still-water speed, v = stream speed); u = (down + up)/2, v = (down − up)/2.
4. Average speed = total distance / total time (not the mean of speeds).
5. Km/h to m/s: multiply by 5/18; m/s to km/h: multiply by 18/5.

**Rules**
- A in a days, B in b days together: `ab/(a+b)` days.
- If A:B efficiency is p:q then days are in ratio q:p.
- Wages are shared in the ratio of work done.

**Worked example.** A can do a job in 12 days, B in 18 days. Together?
1. 1-day work = 1/12 + 1/18 = 3/36 + 2/36 = 5/36.
2. Time = 36/5 = 7.2 days.

**Common errors**
- Adding the days (12 + 18) instead of the rates.
- Averaging two speeds for the same distance (use total distance ÷ total time; two equal-distance legs give 2uv/(u+v)).

> **🧠 Mnemonic — Distance-Speed-Time triangle**
> **DST**
> D — Distance (top of the triangle)
> S — Speed (bottom left)
> T — Time (bottom right)
> *Why it sticks:* cover the one you want: D alone = S×T; S = D/T; T = D/S ("Dust" — Distance over Speed Times).

---

## Unit 2 — Algebra — 18 marks

### 2.1 Polynomials

**Definition.** A **polynomial** in x is an expression `p(x) = a_n x^n + ... + a_1 x + a_0` with non-negative integer powers. A **zero** of p(x) is a number k with p(k) = 0; geometrically, where the graph of y = p(x) meets the x-axis. A **rational expression** is a ratio p(x)/q(x) of polynomials with q(x) ≠ 0.

**Key facts**
1. Degree 1 = linear (1 zero), degree 2 = quadratic (at most 2 zeros), degree 3 = cubic (at most 3).
2. A quadratic graph is a parabola: opens up if a > 0, down if a < 0.
3. The HCF of polynomials is the highest-degree common factor; LCM is the lowest-degree polynomial divisible by each; and `p(x) × q(x) = HCF × LCM`.

**Rules / formulas**
- For `ax² + bx + c` with zeros α, β: `α + β = −b/a`, `αβ = c/a`.
- Quadratic with given zeros: `x² − (sum)x + (product)`.
- Rational expressions are simplified by cancelling common factors, added by taking the LCM of denominators.

**Worked example.** Find the zeros of `x² − 5x + 6` and verify the relations.
1. Factorise: (x − 2)(x − 3) → zeros 2, 3.
2. Sum = 5 = −(−5)/1 ✓; product = 6 = 6/1 ✓.

**Common errors**
- Sign slip: sum of zeros is −b/a, not b/a.
- Cancelling terms (not factors) in rational expressions, e.g. cancelling x in (x + 2)/x.

> **🧠 Mnemonic — Sum and product of zeros**
> **"Minus b over a; c over a"**
> S — Sum = minus b over a
> P — Product = c over a
> *Why it sticks:* chant "minus-b-by-a, c-by-a" — b gets the sign flip, c does not.

### 2.2 Linear equations in two variables

**Definition.** A **linear equation in two variables** has the form `ax + by + c = 0` (a, b not both zero). A **system** is two such equations solved together; its solution is a pair (x, y) satisfying both.

**Key facts**
1. Graphically each equation is a line; the system has: intersecting lines (unique solution), parallel lines (no solution), coincident lines (infinitely many).
2. For `a1x + b1y + c1 = 0`, `a2x + b2y + c2 = 0`: unique if a1/a2 ≠ b1/b2; none if a1/a2 = b1/b2 ≠ c1/c2; infinite if a1/a2 = b1/b2 = c1/c2.

**Rules (methods)**
- **Graphical:** tabulate 2–3 points per line, plot, read the intersection.
- **Substitution:** express one variable from one equation, substitute in the other.
- **Elimination (equating coefficients):** multiply to make a coefficient equal, add/subtract.
- **Cross-multiplication:** `x/(b1c2 − b2c1) = y/(c1a2 − c2a1) = 1/(a1b2 − a2b1)`.

**Worked example.** Solve 2x + 3y = 12 and x − y = 1.
1. From the second, x = y + 1.
2. Substitute: 2(y + 1) + 3y = 12 → 5y = 10 → y = 2, x = 3.
3. Check: 2(3) + 3(2) = 12 ✓.

**Common errors**
- Subtracting equations without changing every sign of the second.
- Reading only one intercept when plotting; plot at least three points to catch errors.
- Word problems: not defining the variables before forming equations.

> **🧠 Mnemonic — Consistency test**
> **"Different, Equal, Same"**
> D — ratios of a and b Different → one solution (lines cross)
> E — a and b ratios Equal, c ratio different → no solution (parallel)
> S — all three ratios the Same → infinitely many (same line)
> *Why it sticks:* picture two roads crossing, running side by side, or lying on top of each other.

### 2.3 Quadratic equations

**Definition.** A **quadratic equation** is `ax² + bx + c = 0`, a ≠ 0. Its **roots** are the values of x that satisfy it.

**Key facts**
1. At most two real roots.
2. The **discriminant** is `D = b² − 4ac`.
3. D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: no real roots.

**Rules / formulas**
- Factorisation: split the middle term (find two numbers with sum b and product ac).
- Quadratic formula: `x = (−b ± √(b² − 4ac)) / 2a`.
- Word problems: define x, form the equation, solve, reject impossible roots (negative length, age or number of items).

**Worked example.** Solve `2x² − 7x + 3 = 0`.
1. ac = 6, b = −7 → numbers −6 and −1. 2x² − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3).
2. x = 1/2 or x = 3.
3. D = 49 − 24 = 25 > 0, consistent with two real roots.

**Common errors**
- Writing the formula with `+b` rather than `−b`.
- Forgetting the 2a denominator applies to the entire numerator.
- Not rejecting a negative root in a length/age problem.

> **🧠 Mnemonic — Nature of roots via discriminant**
> **"Plus two, Zero one, Minus none"**
> P — D positive: two real roots
> Z — D zero: one repeated root
> M — D minus (negative): no real roots
> *Why it sticks:* the count 2–1–0 matches the sign + / 0 / −.

### 2.4 Arithmetic Progression

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term after the first is obtained by adding a fixed number, the **common difference d**, to the previous term.

**Key facts**
1. First term a; d = a₂ − a₁ (can be negative or zero).
2. Three terms a − d, a, a + d are convenient for sum problems.

**Rules / formulas**
- General term: `aₙ = a + (n − 1)d`.
- Sum of n terms: `Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)` where l is the last term.
- `aₙ = Sₙ − Sₙ₋₁`.

**Worked example.** Find the sum of the first 20 terms of 3, 7, 11, ...
1. a = 3, d = 4, n = 20.
2. S₂₀ = 20/2 [6 + 19×4] = 10 × 82 = 820.

**Common errors**
- Using n×d instead of (n − 1)d for the n-th term.
- Wrong sign of d for a decreasing AP.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d"**
> A — nth term = a + (n − 1)d
> S — sum = n over 2 times (first + last)
> *Why it sticks:* the sum is "number of terms × average of first and last".

---

## Unit 3 — Sets — 3 marks

### 3.1 Revision

**Definition.** A **set** is a well-defined collection of distinct objects. Written by roster `{1, 2, 3}` or set-builder `{x : x is a natural number < 4}`.

**Key facts**
1. Empty set ∅; universal set U; subset A ⊆ B; equal sets have the same elements.
2. If a set has n elements it has 2ⁿ subsets.
3. Types of numbers: N, W, Z, Q, R.

**Worked example.** A = {1, 2, 3}: subsets number 2³ = 8: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.

**Common errors**
- Writing 2 ⊂ A instead of 2 ∈ A (element vs subset).
- Treating {∅} as empty (it has one element).

### 3.2 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle that represents U. (Syllabus: not more than three sets.)

**Key facts**
1. Overlap region = intersection.
2. For two sets: `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`.
3. Three sets: `n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)`.

**Worked example.** In a class of 40, 25 play football, 20 play cricket, 8 play both. How many play neither?
1. n(F ∪ C) = 25 + 20 − 8 = 37.
2. Neither = 40 − 37 = 3.

**Common errors**
- Filling the overlap with the full count instead of the exclusive count: always start from the innermost region.

### 3.3 Complement of a set

**Definition.** The **complement** of A, written A′, is the set of elements of U not in A.

**Key facts**
1. `A ∪ A′ = U`; `A ∩ A′ = ∅`; `(A′)′ = A`.
2. De Morgan: `(A ∪ B)′ = A′ ∩ B′`; `(A ∩ B)′ = A′ ∪ B′`.
3. `n(A′) = n(U) − n(A)`.

**Worked example.** U = {1,…,10}, A = {2,4,6,8,10}. A′ = {1,3,5,7,9}.

**Common errors**
- Taking the complement without specifying U.

### 3.4 Union, intersection and difference of two sets

**Definition.** **Union** A ∪ B: elements in A or B (or both). **Intersection** A ∩ B: elements in both. **Difference** A − B: elements in A but not in B.

**Key facts**
1. A − B = A ∩ B′.
2. A − B ≠ B − A in general.
3. Disjoint sets have A ∩ B = ∅.
4. `n(A − B) = n(A) − n(A ∩ B)`.

**Worked example.** A = {1,2,3,4}, B = {3,4,5}: A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; A − B = {1,2}; B − A = {5}.

**Common errors**
- Counting common elements twice in a union.

> **🧠 Mnemonic — Set symbols**
> **"∪ = U for Union, ∩ = cap (and)"**
> ∪ — looks like the letter U: Union ("or")
> ∩ — looks like a cap: intersection ("and")
> *Why it sticks:* the union cup holds everything; the cap covers only the shared part.

---

## Unit 4 — Geometry — 15 marks

### 4.1 Triangles

**Definition.** Two figures are **similar** if corresponding angles are equal and corresponding sides are proportional. Two triangles are similar if they satisfy AA (AAA), SSS (sides proportional) or SAS (two sides proportional and included angle equal) similarity.

**Key facts (the syllabus's 11 results; items 1, 2 and 3 below are to be *proved*, the rest *motivated*)**
1. **Basic Proportionality Theorem (Thales):** a line parallel to one side of a triangle and cutting the other two sides divides them in the same ratio. (Prove.)
2. **Converse:** a line dividing two sides in the same ratio is parallel to the third side.
3. **Ratio of areas:** the ratio of areas of two similar triangles equals the square of the ratio of corresponding sides. (Prove.)
4. **Pythagoras' Theorem:** in a right triangle `AB² + BC² = AC²` (AC the hypotenuse). (Prove.)
5. **Converse of Pythagoras:** if the square on one side equals the sum of squares on the other two, the angle opposite is a right angle.
6. AA criterion; 7. SSS criterion; 8. SAS criterion for similarity.
9. A perpendicular from the right-angle vertex to the hypotenuse makes two triangles similar to the whole and to each other.
10. Corresponding sides, medians, altitudes of similar triangles are in the same ratio.
11. The bisector of an angle divides the opposite side in the ratio of the sides containing the angle (internal bisector theorem).

**Rules / formulas**
- If DE ∥ BC: `AD/DB = AE/EC`.
- Similar triangles: `Area(ABC)/Area(PQR) = (AB/PQ)² = (BC/QR)² = (CA/RP)²`.
- Pythagorean triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).

**Worked example.** In ΔABC, DE ∥ BC with D on AB, E on AC; AD = 3 cm, DB = 5 cm, AC = 12 cm. Find AE.
1. AD/DB = AE/EC → 3/5 = AE/EC.
2. AE : EC = 3 : 5 and AE + EC = 12 → AE = 12 × 3/8 = 4.5 cm.

**Common errors**
- Writing AD/AB = AE/EC (mixing part-to-part with part-to-whole).
- Taking the area ratio as the same as the side ratio (it is squared).
- Naming similar triangles with vertices in the wrong correspondence order.

> **🧠 Mnemonic — Similarity tests**
> **"AA, SSS, SAS"**
> A A — two angles equal (third follows)
> S S S — all three sides in proportion
> S A S — two sides proportional with the included angle equal
> *Why it sticks:* read it as the sound "AA-SSS-SAS" — note there is no "ASS" test.

### 4.2 Circles

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (radius) from a fixed point (centre). A **tangent** meets the circle at exactly one point; a **chord** joins two points; a **cyclic quadrilateral** has all four vertices on a circle.

**Key facts (the 12 results; the major ones)**
1. Equal chords subtend equal angles at the centre (and conversely).
2. The perpendicular from the centre to a chord bisects it.
3. The angle subtended by an arc at the centre is **double** the angle at any point on the remaining circle.
4. Angles in the same segment are equal.
5. The angle in a semicircle is a right angle.
6. Opposite angles of a cyclic quadrilateral sum to 180°; the converse also holds (if so, the quadrilateral is cyclic).
7. A tangent is perpendicular to the radius at the point of contact.
8. Tangents from an external point are equal in length.
9. Intersecting chords: if chords AB and CD meet at P, `PA × PB = PC × PD` (rectangle property).
10. Alternate-segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.
11. Exterior angle of a cyclic quadrilateral = interior opposite angle.
12. Tangent-secant: `PT² = PA × PB`.

> ⚠️ Unverified — the exact numbering and wording of the 12 results in the MBSE 2009 curriculum was not checked; the list above is the standard set matching the syllabus's description.

**Worked example.** From an external point P, tangents PA and PB are drawn to a circle with centre O. If ∠APB = 70°, find ∠AOB.
1. OA ⊥ PA and OB ⊥ PB, so ∠OAP = ∠OBP = 90°.
2. In quadrilateral OAPB, angle sum 360°: ∠AOB = 360 − 90 − 90 − 70 = 110°.

**Common errors**
- Forgetting that tangent-radius angle is 90° only at the point of contact.
- Using the centre-angle theorem for an angle on the same side as the arc's minor part.

> **🧠 Mnemonic — Circle theorems to recall**
> **"CASTLE" (invented)**
> C — Centre angle = twice the circumference angle
> A — Angles in the same segment are equal
> S — Semicircle angle = 90°
> T — Tangent ⟂ radius; tangents from a point are equal
> L — (cyclic) quadrilateral opposite angles = 180° (the "Lines up to 180")
> E — chords Exchange: PA×PB = PC×PD
> *Why it sticks:* a castle is built on a circular moat; each letter is one wall of the proof toolkit.

### 4.3 Constructions

**Definition.** A **geometric construction** draws figures using only a ruler (unmarked straightedge) and compasses. Proofs of the constructions are not required.

**Key facts / steps**
1. **Dividing a line segment AB in ratio m : n internally:** draw a ray AX at an acute angle; mark m + n equal arcs on AX; join the (m + n)th point to B; draw a parallel to it through the mth point to meet AB.
2. **Tangent to a circle at a point P on it (with centre O):** join OP; draw a perpendicular to OP at P.
3. **Tangent at a point without using the centre:** use the alternate-segment theorem (draw chord PQ, copy the angle in the alternate segment at P).
4. **Tangents from an external point P:** join PO; find midpoint M of PO; draw a circle with centre M and radius MO to cut the given circle at A and B; PA and PB are tangents.
5. **Triangle similar to a given triangle with scale factor m/n:** draw base; divide as in step 1 using the ratio; draw parallels.
6. **Triangle given base, vertical angle and altitude/median:** use the angle in a segment/arc method.

**Worked example.** Divide a 7 cm segment in the ratio 2 : 3.
1. Draw AB = 7 cm; ray AX at an acute angle.
2. Mark 5 equal arcs A1…A5 on AX.
3. Join A5 to B; draw A2 parallel to A5B meeting AB at P.
4. AP : PB = 2 : 3 (AP = 2.8 cm, PB = 4.2 cm).

**Common errors**
- Erasing construction arcs (examiners award marks for them).
- Using a protractor in a construction of tangents.
- Drawing the ray AX at 90° or too large an angle which blurs the intersections.

> **🧠 Mnemonic — Tangent from an external point**
> **"Join, Mid, Circle, Cut"**
> J — Join P to centre O
> M — find the Midpoint M of PO
> C — draw a Circle centre M radius MO
> C — Cut the given circle; join P to the cut points
> *Why it sticks:* the semicircle on PO makes right angles (angle in a semicircle = 90°), which is why the lines are tangents.

---

## Unit 5 — Coordinate Geometry — 8 marks

### 5.1 Review of coordinate geometry including graphs of linear equations

**Definition.** The **Cartesian plane** has perpendicular axes (x horizontal, y vertical) meeting at the origin; a point is (x, y) with x the abscissa and y the ordinate. The graph of `ax + by + c = 0` is a straight line.

**Key facts**
1. Quadrants I (+,+), II (−,+), III (−,−), IV (+,−).
2. Points on the x-axis are (x, 0); on the y-axis (0, y).
3. Slope intercept form: `y = mx + c`.

**Worked example.** Draw 2x + y = 4: points (0, 4), (2, 0), (1, 2) — join them to get the line.

**Common errors**
- Interchanging x and y when plotting.

> **🧠 Mnemonic — Quadrant signs**
> **"All Students Take Chai" (ASTC)**
> A — I quadrant: All positive
> S — II: Sine positive (x −, y +)
> T — III: Tan positive (both −)
> C — IV: Cos positive (x +, y −)
> *Why it sticks:* ASTC also doubles as the trigonometric sign rule used in higher classes.

### 5.2 Geometrical representation of quadratic polynomials

**Definition.** The graph of `y = ax² + bx + c` is a **parabola**; its x-intercepts are the zeros of the polynomial.

**Key facts**
1. a > 0 opens upward; a < 0 downward.
2. Number of x-intercepts: two (D > 0), one touching (D = 0), none (D < 0).
3. Axis of symmetry `x = −b/2a`; vertex at that x.

**Worked example.** y = x² − 4x + 3: zeros 1, 3; axis x = 2; vertex (2, −1); opens upward.

**Common errors**
- Joining parabola points with straight segments rather than a smooth curve.

### 5.3 Distance formula

**Definition.** The distance between P(x₁, y₁) and Q(x₂, y₂) is found from Pythagoras' theorem.

**Rules / formulas**
- `PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]`.
- Distance of (x, y) from the origin: `√(x² + y²)`.
- Collinear points: sum of two distances equals the third.

**Worked example.** Distance between (1, 2) and (4, 6): √(9 + 16) = 5.

**Common errors**
- Forgetting the square root, or subtracting before squaring incorrectly.

### 5.4 Section formula (internal)

**Definition.** The point dividing PQ internally in the ratio m : n.

**Rules / formulas**
- `R = ( (m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n) )`.
- Midpoint (m = n): `((x₁ + x₂)/2, (y₁ + y₂)/2)`.

**Worked example.** Divide (1, 2) and (7, 8) in the ratio 1 : 2: x = (1×7 + 2×1)/3 = 3, y = (1×8 + 2×2)/3 = 4 → (3, 4).

**Common errors**
- Putting m with the wrong point: m multiplies the **second** point's coordinates.

> **🧠 Mnemonic — Section formula pairing**
> **"m times the far point, n times the near point"**
> m — multiplies the far end (x₂, y₂)
> n — multiplies the starting end (x₁, y₁)
> *Why it sticks:* the nearer to P the point R is (small m), the less weight on Q.

### 5.5 Area of a triangle

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃).

**Rules / formulas**
- `Area = ½ | x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂) |`.
- Area = 0 means the three points are collinear.

**Worked example.** A(0,0), B(4,0), C(0,3): ½ |0 + 4(3 − 0) + 0| = 6 sq. units.

**Common errors**
- Dropping the modulus (area cannot be negative).
- Mis-ordering the cyclic subtractions.

---

## Unit 6 — Trigonometry — 10 marks

### 6.1 Identities based on sin²A + cos²A = 1, sec²A = 1 + tan²A, cosec²A = 1 + cot²A

**Definition.** A **trigonometric identity** is an equation true for all angles for which both sides are defined. (Proofs of the identities are not required.)

**Key facts**
1. In a right triangle: `sin = opp/hyp`, `cos = adj/hyp`, `tan = opp/adj`, `cosec = 1/sin`, `sec = 1/cos`, `cot = 1/tan`.
2. `tan A = sin A / cos A`; `cot A = cos A / sin A`.
3. Ratio values at standard angles:

| Angle | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Rules**
- `sin²A + cos²A = 1`; `1 + tan²A = sec²A`; `1 + cot²A = cosec²A`.

**Worked example.** Prove `(1 − sin²A) sec²A = 1`. LHS = cos²A × (1/cos²A) = 1 = RHS.

**Common errors**
- Writing sin²A + cos²B = 1 (angles must match).
- Cancelling "sin" as though it were a number: sin 2A ≠ 2 sin A.

> **🧠 Mnemonic — Trigonometric ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant, said as one rhythmic word.

> **🧠 Mnemonic — Table values of sin 0°, 30°, 45°, 60°, 90°**
> **"√0, √1, √2, √3, √4 all over 2"**
> sin: √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos: reverse the order.
> *Why it sticks:* a single pattern 0-1-2-3-4 under a root, over 2; cos simply reads it backward.

### 6.2 Trigonometric ratios of complementary angles (all six relations)

**Definition.** Angles A and (90° − A) are **complementary**.

**Rules (all six)**
- `sin(90° − A) = cos A`; `cos(90° − A) = sin A`
- `tan(90° − A) = cot A`; `cot(90° − A) = tan A`
- `sec(90° − A) = cosec A`; `cosec(90° − A) = sec A`

**Key facts**
1. A "co-" ratio is the ratio of the complement.
2. Useful for simplifying e.g. `sin 25°/cos 65°` = 1.

**Worked example.** Evaluate `tan 35° tan 55°`: tan 55° = tan(90° − 35°) = cot 35°, so the product = tan 35° × cot 35° = 1.

**Common errors**
- Applying the relation to angles that are not complementary.

> **🧠 Mnemonic — Complementary pairs**
> **"Co-pairs swap"**
> sin ↔ cos
> tan ↔ cot
> sec ↔ cosec
> *Why it sticks:* the "co" in cosine, cotangent, cosecant means "of the complement" — the pairs swap for 90° − A.

### 6.3 Heights and distances

**Definition.** The **angle of elevation** is the angle above the horizontal when looking up at an object; the **angle of depression** is the angle below the horizontal when looking down. (Syllabus: not more than two right triangles; angles restricted to 30°, 45°, 60°.)

**Key facts**
1. The two angles from the same horizontal line of sight are equal alternate angles with the ground.
2. Draw the figure; mark the right angle at the ground.
3. Use tan for height–base links, sin/cos when the line of sight length is involved.

**Rules**
- `tan θ = height / horizontal distance`.
- √3 ≈ 1.732, √2 ≈ 1.414.

**Worked example.** From a point 30 m from the foot of a tower, the angle of elevation of its top is 60°. Height?
1. tan 60° = h/30 → h = 30√3 ≈ 51.96 m.

**Common errors**
- Measuring the angle of depression from the vertical.
- Using the observer's eye level as ground without adding the observer's height.

> **🧠 Mnemonic — Elevation / Depression**
> **"Elevator goes up, Depression is down"**
> E — Elevation: eye looks UP from horizontal
> D — Depression: eye looks DOWN from horizontal
> *Why it sticks:* an elevator rises; depression is a sinking feeling.

---

## Unit 7 — Mensuration — 10 marks

### 7.1 Areas related to circles

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and its arc. (Segment problems restricted to central angles of 60°, 90°, 120°.)

**Rules / formulas** (r radius, θ in degrees)
- Circumference `C = 2πr`; area `A = πr²` (π = 22/7 or 3.14 as the question states).
- Arc length `l = (θ/360) × 2πr`.
- Area of sector `= (θ/360) × πr²`.
- Area of minor segment `= (θ/360)πr² − area of triangle = (θ/360)πr² − ½ r² sin θ`; for θ = 60°, triangle area = (√3/4) r²; for θ = 90°, ½ r²; for θ = 120°, (√3/4) r².
- Ring (annulus) `= π(R² − r²)`.

**Worked example.** Area of the minor segment of a circle of radius 14 cm with central angle 90° (π = 22/7).
1. Sector = (90/360) × (22/7) × 14² = ¼ × 616 = 154.
2. Triangle = ½ × 14 × 14 = 98.
3. Segment = 154 − 98 = 56 cm².

**Common errors**
- Using diameter in place of radius.
- Forgetting to subtract the triangle for a segment.

### 7.2 Surface areas and volumes

**Definition.** **Surface area** is the total area of the faces of a solid; **volume** is the space it occupies. (Syllabus: combinations of any two of cube, cuboid, sphere, hemisphere, cylinder, cone; frustum of a cone; conversion of one solid into another.)

**Key facts**
1. Slant height of a cone `l = √(r² + h²)`.
2. In remoulding, volume is conserved (surface area is not).
3. Number of small solids from a large one = volume ratio.

**Rules / formulas**

| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cube (a) | 4a² | 6a² | a³ |
| Cuboid (l,b,h) | 2h(l+b) | 2(lb+bh+hl) | lbh |
| Cylinder | 2πrh | 2πr(r+h) | πr²h |
| Cone | πrl | πr(r+l) | ⅓πr²h |
| Sphere | — | 4πr² | ⁴⁄₃πr³ |
| Hemisphere | 2πr² | 3πr² | ⅔πr³ |
| Frustum (R,r,h,l) | π(R+r)l | π(R+r)l + πR² + πr² | ⅓πh(R² + r² + Rr) |

Frustum slant height `l = √(h² + (R − r)²)`.

**Worked example.** A metal sphere of radius 3 cm is melted and recast into a cylinder of radius 1 cm. Find its height.
1. Sphere volume = ⁴⁄₃π(27) = 36π.
2. Cylinder: π(1)²h = 36π → h = 36 cm.

**Common errors**
- Counting the joined face twice (or leaving it out) in combined solids: when two solids are joined, hidden faces are not counted.
- Using h instead of slant height l in cone surface area.

> **🧠 Mnemonic — Cone, cylinder, sphere volumes**
> **"1-3 : 1 : 4-3"**
> Cone — ⅓πr²h
> Cylinder — πr²h
> Sphere — ⁴⁄₃πr³
> *Why it sticks:* for the same r and h = 2r the three volumes are in the ratio 1 : 3 : 2 (cone : cylinder : sphere) — "ice-cream cone fits one-third of a can".

---

## Unit 8 — Statistics (and Probability) — 8 marks

### 8.1 Mean of grouped data (including the assumed-mean method)

**Definition.** The **mean** of grouped data is the sum of (class mark × frequency) divided by total frequency. The **class mark** is (upper limit + lower limit)/2.

**Rules / formulas**
- Direct: `x̄ = Σ f x / Σ f`.
- Assumed mean a, deviation `d = x − a`: `x̄ = a + Σ f d / Σ f`.
- Step-deviation: `u = (x − a)/h`: `x̄ = a + h × Σ f u / Σ f`.

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 2, 5, 3; marks x = 5, 15, 25. Take a = 15: d = −10, 0, 10; Σfd = −20 + 0 + 30 = 10; Σf = 10; mean = 15 + 1 = 16.

**Common errors**
- Using class limits instead of class marks.
- Dividing Σfd by the number of classes rather than Σf.

> **🧠 Mnemonic — Mean by assumed deviation**
> **"A + (Σfd over Σf)"**
> A — pick an assumed mean in the middle
> d — deviations from it
> f — weight by frequency, divide by total frequency
> *Why it sticks:* "guess, correct, average" — guess a, then add the average of the errors.

### 8.2 Median and mode of grouped data

**Definition.** The **median** is the middle value; the **mode** is the most frequent value. In grouped data the median class contains the cumulative frequency n/2; the modal class has the highest frequency.

**Rules / formulas**
- Median `= l + [(n/2 − cf)/f] × h` (l lower boundary of median class, cf cumulative frequency before it, f its frequency, h class width, n = Σf).
- Mode `= l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h` (f₁ modal-class frequency, f₀ before, f₂ after).
- Empirical relation: `Mode = 3 Median − 2 Mean`.

**Worked example.** Frequencies for classes 0–10, 10–20, 20–30, 30–40: 4, 6, 8, 2 (n = 20). n/2 = 10; cumulative 4, 10, 18, 20 → the median class is the first class with cumulative frequency of at least 10 is 10–20, so cf (before it) = 4, f = 6: Median = 10 + (10 − 4)/6 × 10 = 20. Mode: modal class 20–30, f₁ = 8, f₀ = 6, f₂ = 2: 20 + (2)/(16 − 8) × 10 = 22.5.

**Common errors**
- Using continuous (exclusive) classes only after converting inclusive classes to true boundaries.
- Mixing up f₀ and f₂ in the mode formula.

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> Mo — Mode
> 3Md — three medians
> 2Mn — minus two means
> *Why it sticks:* "Mode is 3-2": three medians, minus two means.

### 8.3 Elementary idea of probability (single event only)

**Definition.** The **probability** of an event E is `P(E) = (number of favourable outcomes) / (total number of equally likely outcomes)`.

**Key facts**
1. `0 ≤ P(E) ≤ 1`; sure event P = 1; impossible event P = 0.
2. `P(E) + P(not E) = 1`.
3. A standard die has 6 outcomes; a pack of cards has 52 (26 red, 26 black, 4 suits of 13, 12 face cards, 4 aces).
4. A fair coin has 2 outcomes.

**Worked example.** One card is drawn from 52. P(a king) = 4/52 = 1/13; P(not a king) = 12/13.

**Common errors**
- Writing probability as a number greater than 1 or negative.
- Not checking outcomes are equally likely.

> **🧠 Mnemonic — Playing-card facts**
> **"52 = 4 × 13; faces 12; red 26"**
> 4 suits — spades, clubs (black), hearts, diamonds (red)
> 13 cards in each suit; 3 face cards (J, Q, K) per suit → 12
> *Why it sticks:* 4 × 13 = 52; 4 × 3 = 12.

### 8.4 Pie charts

**Definition.** A **pie chart** (circle graph) shows data as sectors of a circle; each sector's angle is proportional to its share. (Syllabus: not more than five sub-parts; central angles in multiples of 5°.)

**Rules**
- `Central angle = (value / total) × 360°`.
- Sector area is proportional to the value; the angles total 360°.

**Worked example.** Monthly spending: Food 40, Rent 30, Travel 10, Other 20 (total 100). Angles: 144°, 108°, 36°, 72° (sum 360°).

**Common errors**
- Angles that do not sum to 360°.
- Using percentages directly as degrees.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Instalment buying steps | CBIR | C — Cash price minus down payment; B — Balance is what is financed; I — Interest on balance (SI = PRT/100); R — Reduce the debt by equal instalments |
| 2 | Distance-Speed-Time triangle | DST | D — Distance (top of the triangle); S — Speed (bottom left); T — Time (bottom right) |
| 3 | Sum and product of zeros | "Minus b over a; c over a" | S — Sum = minus b over a; P — Product = c over a |
| 4 | Consistency test | "Different, Equal, Same" | D — ratios of a and b Different → one solution (lines cross); E — a and b ratios Equal, c ratio different → no solution (parallel); S — all three ratios the Same → infinitely many (same line) |
| 5 | Nature of roots via discriminant | "Plus two, Zero one, Minus none" | P — D positive: two real roots; Z — D zero: one repeated root; M — D minus (negative): no real roots |
| 6 | AP formulas | "a plus n-minus-one d" | A — nth term = a + (n − 1)d; S — sum = n over 2 times (first + last) |
| 7 | Set symbols | "∪ = U for Union, ∩ = cap (and)" | ∪ — looks like the letter U: Union ("or"); ∩ — looks like a cap: intersection ("and") |
| 8 | Similarity tests | "AA, SSS, SAS" | A A — two angles equal (third follows); S S S — all three sides in proportion; S A S — two sides proportional with the included angle equal |
| 9 | Circle theorems to recall | "CASTLE" (invented) | C — Centre angle = twice the circumference angle; A — Angles in the same segment are equal; S — Semicircle angle = 90°; T — Tangent ⟂ radius; tangents from a point are equal; L — (cyclic) quadrilateral opposite angles = 180° (the "Lines up to 180"); E — chords Exchange: PA×PB = PC×PD |
| 10 | Tangent from an external point | "Join, Mid, Circle, Cut" | J — Join P to centre O; M — find the Midpoint M of PO; C — draw a Circle centre M radius MO; C — Cut the given circle; join P to the cut points |
| 11 | Quadrant signs | "All Students Take Chai" (ASTC) | A — I quadrant: All positive; S — II: Sine positive (x −, y +); T — III: Tan positive (both −); C — IV: Cos positive (x +, y −) |
| 12 | Section formula pairing | "m times the far point, n times the near point" | m — multiplies the far end (x₂, y₂); n — multiplies the starting end (x₁, y₁) |
| 13 | Trigonometric ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 14 | Table values of sin 0°, 30°, 45°, 60°, 90° | "√0, √1, √2, √3, √4 all over 2" | sin: √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1; cos: reverse the order. |
| 15 | Complementary pairs | "Co-pairs swap" | sin ↔ cos; tan ↔ cot; sec ↔ cosec |
| 16 | Elevation / Depression | "Elevator goes up, Depression is down" | E — Elevation: eye looks UP from horizontal; D — Depression: eye looks DOWN from horizontal |
| 17 | Cone, cylinder, sphere volumes | "1-3 : 1 : 4-3" | Cone — ⅓πr²h; Cylinder — πr²h; Sphere — ⁴⁄₃πr³ |
| 18 | Mean by assumed deviation | "A + (Σfd over Σf)" | A — pick an assumed mean in the middle; d — deviations from it; f — weight by frequency, divide by total frequency |
| 19 | Empirical relation | "Mode = 3 Median − 2 Mean" | Mo — Mode; 3Md — three medians; 2Mn — minus two means |
| 20 | Playing-card facts | "52 = 4 × 13; faces 12; red 26" | 4 suits — spades, clubs (black), hearts, diamonds (red); 13 cards in each suit; 3 face cards (J, Q, K) per suit → 12 |

---

## Sources
- MBSE, *High School Curriculum w.e.f. 2009* and *Scheme of Examinations & Question Design for the H.S.L.C. Examination, w.e.f. 2019* (see `../MZ_Class-10.md` Sources).
- MBSE Textbook List 2026-27: *Learning Maths — Bilingual Textbook for Class 10* (Frank Educational Aids).
- Standard secondary-level mathematics content (NCERT-aligned) for formulas and theorems.
- Parent syllabus: `../MZ_Class-10.md` §3.1.
