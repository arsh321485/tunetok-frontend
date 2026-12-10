---
notes_for: school|TR|Class-09
board: Tripura Board of Secondary Education (TBSE)
level: Class 9 (Secondary)
subject: Mathematics
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-06
---

# TBSE Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../TR_Class-09.md`, section 3.1 · 80 marks written + 20 Internal Assessment · Content follows the NCERT-style Class 9 course that TBSE adopts*

## How to use these notes

The syllabus has two blocks: **Half-Yearly** (Units I to V) and **Annual** (Units A-I to A-V). Every unit and sub-topic is its own heading, in syllabus order. Each gives definition, key facts, rules, a worked example, common errors and, where a list exists, a memory trigger marked 🧠. All mnemonics are collected at the end.

> ⚠️ Unverified — The official syllabus file records an inconsistency: the parenthetical unit totals in the Annual blueprint (Algebra 20, Coordinate Geometry 10, Geometry 27, Mensuration 13, Statistics 10) do not match the row totals in the same table (17, 10, 29, 9, 15). Both sets sum to 80. The discrepancy is reproduced, not resolved; revise all units at full depth and treat the row totals as the safer marking guide. Also note the Annual table labels Unit II as "Coordinate Geometry" but lists Linear Equations in Two Variables as its topic (repeated from Half-Yearly); it is covered once, in Half-Yearly Unit II, with a note in Annual Unit A-II.

---

# PART ONE — HALF-YEARLY SYLLABUS

## Unit I — Number System (10 marks): Real Numbers

### I.1 Irrational numbers and locating √2, √3 on the number line

**Definition.** A **rational number** is one that can be written p/q with p, q integers and q ≠ 0. A number that cannot be so written is **irrational**. Rational and irrational numbers together make the **real numbers (R)**.

**Key facts**
1. Number families: N (natural) ⊂ W (whole) ⊂ Z (integers) ⊂ Q (rational) ⊂ R (real).
2. Irrational numbers have non-terminating, non-recurring decimals, e.g. √2 = 1.41421356…, π = 3.14159…
3. √p is irrational for every prime p. Sum, difference, product or quotient of a non-zero rational and an irrational is irrational.
4. Between any two real numbers there are infinitely many rationals and infinitely many irrationals.
5. π = 22/7 is only an approximation; π itself is irrational (circumference ÷ diameter).

**Proof outline (√2 is irrational).** Suppose √2 = p/q with p, q co-prime. Then p² = 2q², so 2 divides p², hence 2 divides p; write p = 2m. Then 4m² = 2q², so q² = 2m² and 2 divides q. Now 2 divides both p and q, contradicting co-primality. Hence √2 is irrational.

**Locating √2 on the number line (construction).**
1. Mark O = 0 and A = 1 on the line; draw AB ⟂ OA with AB = 1.
2. Join OB. By Pythagoras OB = √(1²+1²) = √2.
3. With centre O and radius OB, draw an arc cutting the line at P. P represents √2.
4. For √3: draw BC ⟂ OB with BC = 1; OC = √(2+1) = √3. Arc with radius OC gives √3. Continue to build the "square-root spiral".

**Worked example.** Is 0.101001000100001… rational? It is non-terminating and non-recurring (the zero-blocks keep growing), so it is irrational.

**Common errors**
- Calling 22/7 irrational (it is rational) or √16 irrational (it is 4).
- Saying "sum of two irrationals is irrational": (2+√3) + (2−√3) = 4 is rational.

> **🧠 Mnemonic — Number-family nesting**
> **"Naughty Wolves Zip Quickly Round"**
> N — Natural
> W — Whole
> Z — Integers (German *Zahlen*)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each family sits inside the next, like boxes inside bigger boxes.

### I.2 Real numbers and their decimal expansions (terminating and recurring)

**Definition.** The **decimal expansion** of a real number is its representation in base 10. It may **terminate** (0.375), be **non-terminating recurring** (0.3333… = 0.3̄) or be **non-terminating non-recurring** (irrational).

**Key facts**
1. Every rational has a terminating or non-terminating recurring expansion; every such expansion is rational.
2. p/q (in lowest terms) terminates iff the prime factors of q are only 2 and/or 5.
3. The block of digits that repeats is the **period**; a bar is written over it.

**Rules: converting recurring decimals to p/q**
- Pure recurring x = 0.ab̄ (two-digit period): 100x − x = ab, so x = ab/99.
- Mixed (e.g. 0.12333…): multiply to align the repeating part, subtract.

**Worked example.** Express 0.3̄ and 0.47̄ (0.4777…) as fractions.
- x = 0.333…; 10x = 3.333…; 9x = 3; x = 1/3.
- y = 0.4777…; 10y = 4.777…; 100y = 47.777…; 100y − 10y = 43, so 90y = 43; y = 43/90.

**Common errors**
- Forgetting 0.999… = 1 (let x = 0.999…, 10x − x = 9, x = 1).
- Treating 1/7 = 0.142857 as terminating; it is recurring with period 6.

> **🧠 Mnemonic — When does p/q terminate?**
> **"Two-Five Only"** (also: "Ten has Two and Five")
> The denominator in lowest terms may carry only 2s and 5s, the prime factors of 10.
> *Why it sticks:* a decimal is a fraction over powers of 10, and 10 = 2 × 5.

### I.3 Representing real numbers on the number line

**Definition.** Every real number corresponds to exactly one point on the **number line**, and every point to exactly one real number.

**Key facts**
1. For a terminating decimal, use **successive magnification**: view the interval with a "magnifying glass" between consecutive tenths, hundredths, etc.
2. Recurring decimals are located to any desired accuracy by repeated magnification.
3. Irrationals of the form √n are constructed geometrically (see I.1).

**Worked example.** Locate 5.37 by magnification.
- 5.37 lies between 5 and 6. Divide [5, 6] into ten equal parts; 5.3 and 5.4 are marks.
- 5.37 lies between 5.3 and 5.4. Divide that into ten parts; the 7th mark is 5.37.

**Common errors**
- Dividing into the wrong number of parts (always ten for base-10 magnification).
- Placing √3 near 1.5; it is about 1.73.

### I.4 Operations on real numbers; rationalisation of 1/(a+b√x) and 1/(√x+√y)

**Definition.** **Rationalising the denominator** means removing the surd from the denominator by multiplying numerator and denominator by its **conjugate**.

**Rules**
- (√a)(√b) = √(ab); √a/√b = √(a/b), a, b > 0.
- (a+√b)(a−√b) = a² − b.
- 1/(a+b√x) = (a − b√x)/(a² − b²x).
- 1/(√x+√y) = (√x − √y)/(x − y).
- (√a+√b)(√a−√b) = a − b.

**Worked example 1.** Rationalise 1/(2+√3).
Multiply by (2−√3)/(2−√3): = (2−√3)/(4−3) = 2 − √3.

**Worked example 2.** Simplify 1/(√7−√6).
= (√7+√6)/(7−6) = √7 + √6.

**Worked example 3.** If x = 2+√3, find x + 1/x. 1/x = 2−√3, so x + 1/x = 4.

**Common errors**
- Using (a+b)² = a²+b² when squaring surds: (√2+√3)² = 5 + 2√6.
- Using the wrong conjugate sign (must flip the sign between the terms).
- Writing √(a+b) = √a + √b.

> **🧠 Mnemonic — Rationalising steps**
> **"FLIP the sign, MULTIPLY both, SQUARE away"**
> F — Flip the sign in the denominator to get the conjugate
> M — Multiply numerator and denominator by it
> S — Square-difference removes the root: (p+q)(p−q) = p² − q²
> *Why it sticks:* the middle terms cancel, so the root vanishes.

### I.5 Laws of exponents for real numbers; n-th roots

**Definition.** For a > 0 and n a positive integer, the **n-th root** a^(1/n) is the positive real b with bⁿ = a. Also a^(m/n) = (a^(1/n))^m.

**Rules (a, b > 0; p, q rational)**
1. a^p · a^q = a^(p+q)
2. (a^p)^q = a^(pq)
3. a^p / a^q = a^(p−q)
4. a^p · b^p = (ab)^p
5. a⁰ = 1; a^(−p) = 1/a^p

**Worked example.** Simplify (64)^(−2/3).
64 = 4³, so 64^(2/3) = 16; (64)^(−2/3) = 1/16.

**Worked example 2.** Simplify 2^(2/3) · 2^(1/3) = 2^(2/3+1/3) = 2¹ = 2.

**Common errors**
- Adding exponents when bases differ (2³·3² ≠ 6⁵).
- Multiplying instead of adding fractions in the exponent.
- Applying (a+b)^n = aⁿ+bⁿ.

> **🧠 Mnemonic — Laws of exponents**
> **"MAP-DIP"** — Multiply: Add powers; Power of power: multiply; DIvide: Pull (subtract) powers
> M·A — same base multiply → Add exponents
> P — Power of a power → multiply exponents
> D·I·P — Divide → subtract exponents
> *Why it sticks:* the operation drops one level: × becomes +, ÷ becomes −, power becomes ×.

---

## Unit II — Algebra (15 marks): Linear Equations in Two Variables

### II.1 Introduction

**Definition.** A **linear equation in two variables** is an equation that can be written as **ax + by + c = 0**, where a, b, c are real numbers and a, b are not both zero.

**Key facts**
1. Each variable has power 1 and there is no product xy.
2. Examples: 2x + 3y = 5; x − y/2 = 4; x = 3 (as x + 0y − 3 = 0).
3. Many real situations lead to such equations, e.g. "a notebook costs twice a pen": x = 2y.

**Worked example.** Write "the cost of a ball is ₹3 more than a bat" as x − y = 3 (x = ball, y = bat), i.e. x − y − 3 = 0 with a = 1, b = −1, c = −3.

**Common errors**
- Calling xy = 4 or x² + y = 2 linear.
- Forgetting the equation can be written with c on the other side; the standard form needs everything on one side.

### II.2 Solution of a linear equation

**Definition.** A **solution** is a pair (x, y) of values that makes both sides equal.

**Key facts**
1. A linear equation in two variables has **infinitely many** solutions.
2. Each solution is an ordered pair; (1, 2) and (2, 1) are different.
3. To find solutions, assign any value to one variable and solve for the other.

**Worked example.** Find four solutions of 2x + y = 7.
x = 0 → y = 7; x = 1 → y = 5; x = 2 → y = 3; x = 3 → y = 1. Solutions: (0,7), (1,5), (2,3), (3,1).

**Worked example 2.** Find k if x = 2, y = 1 is a solution of 3x + ky = 10: 6 + k = 10, so k = 4.

**Common errors**
- Writing the pair in the wrong order.
- Believing there is a unique solution without a second equation.

### II.3 Graph of a linear equation

**Definition.** The **graph** of ax + by + c = 0 is the set of all points whose coordinates satisfy it; it is a **straight line**.

**Key facts**
1. Every point on the line is a solution; every solution is a point on the line.
2. Two points suffice to draw the line; a third serves as a check.
3. Choose easy points: set x = 0 for the y-intercept, y = 0 for the x-intercept.

**Worked example.** Draw y = 2x − 1 (i.e. 2x − y = 1).
x = 0 → y = −1; x = 1 → y = 1; x = 2 → y = 3. Plot (0,−1), (1,1), (2,3); they lie on a line. Join and extend both ways.

**Common errors**
- Plotting only one point, or joining points that are not collinear (arithmetic slip).
- Drawing a segment instead of extending the line with arrows.

> **🧠 Mnemonic — Graphing steps**
> **"TPJ-C": Table, Plot, Join, Check**
> T — Table of at least 3 solutions
> P — Plot the points
> J — Join with a ruler, extend both ends
> C — Check that the third point lies on the line
> *Why it sticks:* the check point catches arithmetic slips.

### II.4 Equations of lines parallel to the x- and y-axes

**Definition.** The graph of **y = k** is a horizontal line parallel to the x-axis at distance |k|. The graph of **x = h** is a vertical line parallel to the y-axis at distance |h|.

**Key facts**
1. y = 0 is the x-axis itself; x = 0 is the y-axis.
2. On y = 3, every point has the form (t, 3).
3. In two variables, x = 4 means x + 0·y − 4 = 0: still a linear equation, with solutions (4, any y).

**Worked example.** Draw x = −2 and y = 3. The first is a vertical line through (−2, 0); the second a horizontal line through (0, 3). They meet at (−2, 3).

**Common errors**
- Mixing up the two: **y = constant is horizontal** (parallel to x-axis).
- Saying x = 4 is a point; on the plane it is a line.

> **🧠 Mnemonic — Which axis is it parallel to?**
> **"Y-constant lies flat, X-constant stands tall"**
> y = k → horizontal ("lying" like the horizon)
> x = h → vertical ("standing")
> *Why it sticks:* the letter named is the one that stays fixed; the other slides freely.

---

## Unit III — Coordinate Geometry (10 marks)

### III.1 Cartesian system, signs and quadrants

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines: the horizontal **x-axis** and vertical **y-axis**, meeting at the **origin O(0, 0)**. They divide the plane into four **quadrants**.

**Key facts**
1. The **abscissa** is the x-coordinate (distance from the y-axis); the **ordinate** is the y-coordinate (distance from the x-axis).
2. Quadrant signs: I (+,+), II (−,+), III (−,−), IV (+,−), numbered anticlockwise from the top right.
3. A point on the x-axis has form (a, 0); on the y-axis (0, b). The origin is (0,0).
4. (a, b) and (b, a) are different points unless a = b.

**Worked example.** Name the quadrant for (−3, 5), (4, −2), (−1, −6): II, IV, III.

**Common errors**
- Giving ordinate first.
- Placing axis points inside a quadrant: axes belong to no quadrant.

> **🧠 Mnemonic — Signs in quadrants I to IV**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus" = "PP, MP, MM, PM"**
> I — (+, +)
> II — (−, +)
> III — (−, −)
> IV — (+, −)
> *Why it sticks:* go anticlockwise from the top right; x turns negative first, y turns negative next, x turns positive again.

### III.2 Plotting a point given its coordinates

**Definition.** To **plot** (a, b), start at the origin, move |a| units along the x-axis (right if a > 0, left if a < 0), then |b| units parallel to the y-axis (up if b > 0, down if b < 0).

**Key facts**
1. Each ordered pair corresponds to exactly one point and vice versa.
2. Choose a convenient scale and use the same scale on both axes unless told otherwise.

**Worked example.** Plot A(2,3), B(−2,3), C(−2,−3), D(2,−3). Joining A-B-C-D gives a rectangle of length 4 and breadth 6.

**Common errors**
- Counting from the wrong axis; mixing up "run first, then rise".
- Inconsistent scale.

---

## Unit IV — Geometry (29 marks)

## IV (i) — Introduction to Euclid's Geometry (5 marks)

### IV.1 Definitions, axioms and postulates

**Definition.** A **definition** names a concept using earlier terms. Euclid began from undefined terms (point, line, plane). **Axioms** (common notions) are self-evident truths used across mathematics; **postulates** are self-evident assumptions specific to geometry.

**Key facts**
1. Euclid's definitions: a point is that which has no part; a line is breadthless length; the ends of a line are points; a surface has length and breadth only; the edges of a surface are lines.
2. Euclid's axioms (common notions):
   1. Things equal to the same thing are equal to one another.
   2. If equals are added to equals, the wholes are equal.
   3. If equals are subtracted from equals, the remainders are equal.
   4. Things which coincide with one another are equal to one another.
   5. The whole is greater than the part.
   6. Things which are double of the same thing are equal to one another.
   7. Things which are halves of the same thing are equal to one another.
3. Modern geometry treats point, line and plane as undefined terms.

**Worked example.** Points A, B, C, D lie on a line in that order with AB = CD. Show AC = BD. Add BC to both (axiom 2): AB + BC = CD + BC, so AC = BD.

**Common errors**
- Confusing axiom and postulate; axioms are general, postulates are geometric.
- Treating "definition" of point as precise; it is an undefined term in modern work.

> **🧠 Mnemonic — Euclid's seven axioms, in short**
> **"Same, Add, Subtract, Coincide, Whole, Double, Half"**
> Same — equal to the same thing
> Add — equals added
> Subtract — equals subtracted
> Coincide — coinciding things are equal
> Whole — whole greater than part
> Double — doubles of the same thing equal
> Half — halves of the same thing equal
> *Why it sticks:* seven words in the order of the seven axioms.

### IV.2 The five postulates

**Definition.** Euclid's **five postulates** are the basic geometric assumptions from which he derived theorems.

**Key facts**
1. **P1.** A straight line may be drawn from any one point to any other point.
2. **P2.** A terminated line can be produced indefinitely.
3. **P3.** A circle can be drawn with any centre and any radius.
4. **P4.** All right angles are equal to one another.
5. **P5.** If a straight line falling on two straight lines makes the interior angles on the same side of it together less than two right angles, then the two straight lines, if produced indefinitely, meet on that side on which the sum of the angles is less than two right angles.

**Worked example.** Postulate 1 gives the line through two points; the unique line through two distinct points (a consequence): two distinct lines cannot have more than one point in common.

**Common errors**
- Quoting P5 without the "same side / less than two right angles" condition.
- Thinking Euclid proved the postulates; they are assumed.

> **🧠 Mnemonic — Order of the five postulates**
> **"Line, Produce, Circle, Right, Parallel"**
> 1 — Line through two points
> 2 — Produce a line
> 3 — Circle at any centre and radius
> 4 — Right angles equal
> 5 — Parallel (interior angles) postulate
> *Why it sticks:* LPCRP follows the order drawn on the page.

### IV.3 Equivalent versions of the fifth postulate

**Definition.** **Playfair's axiom** is an equivalent version: for every line l and a point P not on l, there is **exactly one line** through P parallel to l.

**Key facts**
1. Another equivalent: two distinct intersecting lines cannot both be parallel to the same line.
2. Equivalence means each version can be derived from the other with the other postulates.
3. Attempts to prove P5 from the others led to non-Euclidean geometries.

**Worked example.** Use Playfair: through a point P off line l we draw m ∥ l. If a second line n through P also were parallel to l, there would be two parallels through P, which Playfair forbids; so n coincides with m.

**Common errors**
- Writing "at least one" instead of "exactly one".
- Missing that P must lie outside the line.

### IV.4 Axiom-theorem relationship

**Definition.** A **theorem** is a statement proved by logical reasoning from axioms, definitions and earlier theorems. Axioms are accepted without proof.

**Key facts**
1. Proof chain: undefined terms → definitions → axioms/postulates → theorems.
2. A **conjecture** is an unproven statement; once proved it becomes a theorem.
3. Consistency: axioms must not contradict each other.

**Worked example.** Theorem: two distinct lines cannot have more than one common point. Proof: suppose lines l and m meet at P and Q. Then two distinct lines pass through two points, contradicting the axiom that one and only one line passes through two distinct points.

**Common errors**
- Using a theorem not yet proved in proving another (circular reasoning).
- Giving a diagram as a proof.

## IV (ii) — Lines and Angles (11 marks)

### IV.5 Intersecting and non-intersecting lines

**Definition.** Two lines in a plane that meet at a point are **intersecting**; lines that never meet however far produced are **parallel** (non-intersecting).

**Key facts**
1. Two distinct lines intersect in at most one point.
2. A **ray** has one end point; a **line segment** has two.
3. **Collinear** points lie on one line.

**Common errors**
- Thinking a line has an end.
- Calling two lines in space parallel when they are skew (outside the plane syllabus).

### IV.6 Pairs of angles

**Definition.** **Complementary angles** add to 90°; **supplementary** angles add to 180°. **Adjacent angles** share a vertex and a common arm with no overlap.

**Key facts**
1. Acute < 90°; right = 90°; obtuse between 90° and 180°; straight = 180°; reflex between 180° and 360°.
2. Complement of x is 90° − x; supplement is 180° − x.
3. Angles around a point total 360°.

**Worked example.** Find an angle that is twice its complement. x = 2(90 − x) → 3x = 180 → x = 60°.

**Common errors**
- Swapping complement (90°) and supplement (180°).

> **🧠 Mnemonic — Complementary vs supplementary**
> **"C comes before S, 90 before 180"** and **"Corner = 90, Straight = 180"**
> C — Complementary — Corner — 90°
> S — Supplementary — Straight — 180°
> *Why it sticks:* alphabetical order matches numerical order.

### IV.7 Linear pair and converse

**Definition.** Two adjacent angles whose non-common arms are opposite rays form a **linear pair**.

**Key facts**
1. **Axiom 6.1:** If a ray stands on a line, the sum of the two adjacent angles is 180°.
2. **Axiom 6.2 (converse):** If the sum of two adjacent angles is 180°, their non-common arms form a line.
3. Every linear pair is supplementary and adjacent; not every supplementary pair is a linear pair (they might not be adjacent).

**Worked example.** Ray OC stands on line AB; ∠AOC = (3x + 7)° and ∠COB = (2x − 2)°. Then 5x + 5 = 180, x = 35; angles 112° and 68°.

**Common errors**
- Forgetting the angles must be adjacent.

### IV.8 Vertically opposite angles (proved)

**Definition.** When two lines intersect, the angles opposite each other at the vertex are **vertically opposite angles**.

**Theorem 6.1.** If two lines intersect, the vertically opposite angles are equal.

**Proof.** Lines AB and CD meet at O. Ray OA stands on line CD, so ∠AOC + ∠AOD = 180° (linear pair). Ray OD stands on line AB, so ∠AOD + ∠BOD = 180°. Hence ∠AOC + ∠AOD = ∠AOD + ∠BOD, so ∠AOC = ∠BOD. Similarly ∠AOD = ∠BOC. ∎

**Worked example.** Two lines meet; one angle is 65°. The vertically opposite angle is 65° and the other two are 115° each.

**Common errors**
- Calling adjacent angles "vertically opposite".
- Writing a proof without citing the linear-pair axiom.

### IV.9 Parallel lines and a transversal

**Definition.** A line cutting two or more lines at distinct points is a **transversal**. It creates corresponding, alternate interior, co-interior (consecutive interior) angles.

**Key facts**
1. **Axiom 6.3:** If a transversal cuts two parallel lines, each pair of corresponding angles is equal. Converse also holds.
2. **Theorem:** alternate interior angles are equal (for parallel lines); converse true.
3. **Theorem:** interior angles on the same side of the transversal add to 180°; converse true.
4. Lines parallel to the same line are parallel to each other.

**Proof outline (alternate interior angles equal).** Let transversal t cut parallel lines l, m with ∠a and ∠b alternate. ∠a = vertically opposite angle ∠c (Theorem 6.1); ∠c = ∠b as corresponding angles (Axiom 6.3). So ∠a = ∠b.

**Worked example.** AB ∥ CD, transversal makes ∠ = 75° as corresponding on one line. Alternate interior = 75°; co-interior = 105°.

**Common errors**
- Applying the equal-angle rules when lines are not parallel.
- Mixing up co-interior (supplementary) with alternate (equal).

> **🧠 Mnemonic — Angle pairs with parallels: F, Z, C**
> **F-Z-C**
> F — Corresponding angles (F-shape): equal
> Z — Alternate interior angles (Z-shape): equal
> C — Co-interior angles (C-shape): add to 180°
> *Why it sticks:* the letter shape drawn by the lines tells you the rule.

### IV.10 Angle sum property of a triangle

**Theorem 6.7.** The sum of the angles of a triangle is 180°.

**Proof.** In △ABC, draw through A the line PQ ∥ BC. Then ∠PAB = ∠B and ∠QAC = ∠C (alternate interior angles). ∠PAB + ∠BAC + ∠QAC = 180° (straight line). Hence ∠A + ∠B + ∠C = 180°. ∎

**Key facts**
1. **Exterior angle theorem:** an exterior angle equals the sum of the two interior opposite angles.
2. Each triangle has at most one obtuse or right angle.

**Worked example.** Angles in ratio 2 : 3 : 4. Sum 9 parts = 180°, one part 20°; angles 40°, 60°, 80°.

**Common errors**
- Using 360° for a triangle.
- Forgetting the exterior angle uses the *opposite* interior angles, not the adjacent one.

## IV (iii) — Triangles (13 marks)

### IV.11 Congruence

**Definition.** Two figures are **congruent** if they have exactly the same shape and size; one fits over the other. Triangles △ABC ≅ △PQR means A↔P, B↔Q, C↔R, with all corresponding sides and angles equal.

**Key facts**
1. CPCT: *corresponding parts of congruent triangles* are equal.
2. Congruence is reflexive, symmetric, transitive.
3. Order of letters matters.

**Common errors**
- Writing △ABC ≅ △QPR when correspondence is A↔P.
- Using AAA or SSA as congruence rules (they are not).

> **🧠 Mnemonic — Valid congruence rules**
> **"SAS, ASA, SSS, RHS — never AAA, never SSA"**
> SAS — two sides and included angle
> ASA/AAS — two angles and a side
> SSS — three sides
> RHS — right angle, hypotenuse, side
> NOT valid: AAA (same shape, any size) and SSA (the angle is not between the sides)
> *Why it sticks:* the valid four are the ones that "pin" a triangle down; the banned two leave it free to change.

### IV.12 SAS congruence (motivated)

**Rule.** Two triangles are congruent if two sides and the **included angle** of one equal two sides and the included angle of the other. Accepted as an axiom.

**Worked example.** In a quadrilateral with AB = AD and AC bisecting ∠A, prove △ABC ≅ △ADC: AB = AD (given), ∠BAC = ∠DAC (given), AC common. By SAS, congruent; so BC = DC (CPCT).

**Common errors**
- Using a non-included angle.

### IV.13 ASA congruence (proved)

**Theorem.** Two triangles are congruent if two angles and the included side of one equal two angles and the included side of the other.

**Proof outline.** Given ∠B = ∠E, BC = EF, ∠C = ∠F. Three cases on AB vs DE: (1) AB = DE → SAS gives congruence. (2) AB > DE: take P on AB with BP = DE; then △PBC ≅ △DEF (SAS), so ∠PCB = ∠DFE = ∠ACB, which is impossible since P ≠ A. (3) AB < DE gives a similar contradiction. So AB = DE and the triangles are congruent. ∎ (**AAS** follows: the third angle is determined by the angle sum.)

**Worked example.** In △ABC, ∠B = ∠C = 50° with BC = 6 and in △DEF, ∠E = ∠F = 50° with EF = 6. ASA (∠B = ∠E, BC = EF, ∠C = ∠F) gives △ABC ≅ △DEF.

**Common errors**
- Using ASA when the given side is not between the two angles (that is AAS, which is valid by the angle sum but must be justified).

### IV.14 SSS and RHS congruence (motivated)

**Rules**
- **SSS:** three sides of one equal three sides of the other → congruent.
- **RHS:** two right-angled triangles are congruent if the hypotenuse and one side of one equal the hypotenuse and a corresponding side of the other.

**Worked example.** AB = 5, BC = 12, AC = 13 and PQ = 5, QR = 12, PR = 13. SSS gives △ABC ≅ △PQR. For RHS, ∠B = ∠Q = 90°, AC = PR, AB = PQ gives the same.

**Common errors**
- Using RHS for non-right triangles.
- Matching the hypotenuse to a side that is not the longest.

### IV.15 Isosceles-triangle theorem

**Theorem 7.2.** Angles opposite equal sides of a triangle are equal. **Theorem 7.3 (converse):** sides opposite equal angles are equal.

**Proof (7.2).** △ABC, AB = AC. Draw bisector AD of ∠A meeting BC at D. In △ABD and △ACD: AB = AC, ∠BAD = ∠CAD, AD = AD. By SAS, congruent; so ∠B = ∠C (CPCT). ∎

**Key facts**
1. Each angle of an equilateral triangle is 60°.
2. The median, altitude and angle bisector from the apex of an isosceles triangle coincide.

**Worked example.** In an isosceles triangle with apex angle 40°, base angles are (180 − 40)/2 = 70° each.

**Common errors**
- Assuming base angles equal when the *equal sides* are not identified correctly.

### IV.16 Inequalities in a triangle

**Key facts**
1. If two sides of a triangle are unequal, the **angle opposite the longer side is larger**. (Theorem 7.4)
2. In a triangle, the **side opposite the larger angle is longer**. (Theorem 7.5)
3. **Triangle inequality (Theorem 7.6):** the sum of any two sides is greater than the third side.
4. The difference of two sides is less than the third side.
5. Of all segments from a point to a line, the perpendicular is the shortest.

**Worked example.** Can 3 cm, 4 cm, 8 cm form a triangle? 3 + 4 = 7 < 8, so no.

**Common errors**
- Checking only one pair; check that the two smaller sides sum to more than the largest.

> **🧠 Mnemonic — Triangle inequality**
> **"Two small ones must beat the big one"**
> Smaller side + middle side > largest side
> *Why it sticks:* a detour through two sides must be longer than the direct path.

---

## Unit V — Mensuration (16 marks): Area

### V.1 Heron's formula

**Definition.** For a triangle with sides a, b, c and **semi-perimeter s = (a+b+c)/2**, the area is **Area = √[s(s−a)(s−b)(s−c)]**.

**Key facts**
1. Used when the height is not known.
2. Equilateral triangle of side a: area = (√3/4)a²; isosceles with equal sides a and base b: area = (b/4)√(4a² − b²).
3. Right triangle: ½ × base × height.
4. Units: cm², m².

**Worked example.** Sides 13, 14, 15 cm. s = 21; area = √(21·8·7·6) = √7056 = 84 cm².

**Worked example 2.** Sides 5, 12, 13: s = 15; √(15·10·3·2) = √900 = 30 cm².

**Common errors**
- Using the perimeter instead of the semi-perimeter.
- Forgetting the square root.
- Not checking that the triangle exists (triangle inequality).

> **🧠 Mnemonic — Heron's formula**
> **"S times three differences, then root"**
> s, (s−a), (s−b), (s−c) multiplied, then √
> *Why it sticks:* four factors, one for s and one for each side.

### V.2 Application of Heron's formula to quadrilaterals

**Definition.** The area of a quadrilateral is found by splitting it with a **diagonal** into two triangles and adding their areas.

**Key facts**
1. If one diagonal and the sides are known, apply Heron to both triangles.
2. If a triangle is right-angled, use ½ × base × height for it.
3. A rhombus with side a and diagonal d: split into two congruent triangles with sides a, a, d.
4. Area of a parallelogram = base × height; of a trapezium = ½ (sum of parallel sides) × distance between them.

**Worked example.** Quadrilateral ABCD: AB = 3, BC = 4, CD = 4, DA = 5, ∠B = 90°. AC = 5. △ABC area = ½·3·4 = 6. △ACD sides 5, 4, 5: s = 7; area = √(7·2·3·2) = √84 ≈ 9.17. Total ≈ 15.17 cm².

**Common errors**
- Using sides of a quadrilateral directly in Heron's formula.
- Forgetting to add the two triangle areas.

# PART TWO — ANNUAL SYLLABUS

## Unit A-I — Algebra (17 marks per row total; 20 per heading): Polynomials

> ⚠️ Unverified — marks 17 (row) vs 20 (heading) for this unit; see the note at the top.

### A-I.1 Polynomials in one variable: zero, constant, coefficient, degree

**Definition.** A **polynomial in one variable x** is an expression a₀ + a₁x + a₂x² + … + aₙxⁿ with real coefficients and non-negative integer powers, aₙ ≠ 0. The highest power n is the **degree**.

**Key facts**
1. Each product aₖxᵏ is a **term**; aₖ is its **coefficient**.
2. A **constant polynomial** is a number, e.g. 7 (degree 0 if non-zero). The **zero polynomial** is 0; its degree is not defined.
3. By degree: linear (1), quadratic (2), cubic (3), biquadratic (4). By terms: monomial, binomial, trinomial.
4. A **zero (root) of p(x)** is a number c with p(c) = 0. A linear polynomial ax + b has exactly one zero, −b/a.
5. √x, 1/x, x^(2/3) are **not** polynomials (power not a non-negative integer).

**Worked example.** p(x) = 2x³ − 5x² + x − 7: degree 3; coefficient of x² is −5; constant term −7. p(2) = 16 − 20 + 2 − 7 = −9, so 2 is not a zero. For x − 3, zero is 3.

**Common errors**
- Calling x + 1/x a polynomial.
- Giving the degree of 5x + x³ as 1 (it is 3: the highest power).
- Saying a constant polynomial has no zero when it is the zero polynomial (every number is a zero of it).

> **🧠 Mnemonic — Degree names**
> **"Lazy Queens Cook Big"**
> L — Linear (degree 1)
> Q — Quadratic (2)
> C — Cubic (3)
> B — Biquadratic/quartic (4)
> *Why it sticks:* the initials are in degree order 1, 2, 3, 4.

### A-I.2 Remainder Theorem (stated and proved)

**Theorem.** If p(x) is a polynomial of degree ≥ 1 and a is any real number, then when p(x) is divided by **x − a**, the remainder is **p(a)**.

**Proof.** By the division algorithm, p(x) = (x − a)·q(x) + r, where the remainder r has degree less than 1, so r is a constant. Put x = a: p(a) = (a − a)q(a) + r = r. Hence r = p(a). ∎

**Key facts**
1. For divisor ax − b (a ≠ 0), the remainder is p(b/a).
2. For divisor x + a, the remainder is p(−a).
3. A shortcut for the remainder without long division.

**Worked example.** Remainder when x³ + 3x² + 3x + 1 is divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.

**Worked example 2.** Find k if x² + kx + 6 leaves remainder 4 on division by x − 1: p(1) = 1 + k + 6 = 4 → k = −3.

**Common errors**
- Evaluating p(a) for the divisor x + a instead of p(−a).
- Using the theorem for a divisor of degree 2 or more (it needs a linear divisor).

> **🧠 Mnemonic — Remainder vs Factor**
> **"Plug the Root"**: divisor x − a → plug **x = a**. Sign flips: divisor x + 3 → plug −3.
> *Why it sticks:* "set the divisor to zero and solve for x, then plug in."

### A-I.3 Factor Theorem (stated and proved)

**Theorem.** If p(x) is a polynomial of degree ≥ 1 and a is a real number, then **x − a is a factor of p(x) if and only if p(a) = 0**.

**Proof.** (⇒) If x − a is a factor, p(x) = (x − a)g(x); then p(a) = 0. (⇐) If p(a) = 0, the Remainder Theorem gives remainder 0 on dividing by x − a, so p(x) = (x − a)q(x), i.e. x − a is a factor. ∎

**Key facts**
1. Possible rational roots of a polynomial with integer coefficients and leading coefficient 1 are factors of the constant term.
2. Used to factorise cubics: find one root by trial (±1, ±2, ±3…), divide, then factorise the quotient.

**Worked example.** Show x − 1 is a factor of x³ − 6x² + 11x − 6: p(1) = 1 − 6 + 11 − 6 = 0 ✓. Dividing: x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3).

**Common errors**
- Declaring a factor because p(a) is small, rather than exactly zero.
- Testing p(−a) for factor x − a.

### A-I.4 Factorisation of ax² + bx + c and ax³ + bx² + cx + d

**Definition.** **Factorising** writes a polynomial as a product of polynomials of lower degree.

**Rules**
- **Quadratic ax² + bx + c (splitting the middle term):** find two numbers m, n with m + n = b and mn = ac. Then ax² + mx + nx + c, group.
- **Cubic:** use the Factor Theorem to find a root a; divide by (x − a); factorise the quadratic quotient.

**Worked example 1.** 6x² + 5x − 6. ac = −36; find m + n = 5, mn = −36: 9 and −4. 6x² + 9x − 4x − 6 = 3x(2x + 3) − 2(2x + 3) = (2x + 3)(3x − 2).

**Worked example 2.** x³ − 2x² − x + 2. p(1) = 1 − 2 − 1 + 2 = 0, so x − 1 is a factor. Division gives x² − x − 2 = (x − 2)(x + 1). Hence (x − 1)(x − 2)(x + 1).

**Common errors**
- Pairing numbers whose product is c instead of ac.
- Losing a common factor first (always take out the HCF).
- Stopping at a partly factorised expression.

> **🧠 Mnemonic — Splitting the middle term**
> **"Sum to B, Multiply to AC"**
> Sum — m + n = b (the middle coefficient)
> Multiply — m × n = a × c
> *Why it sticks:* "SB-MAC", the two numbers must satisfy both.

### A-I.5 Algebraic identities, including (x+y+z)², (x±y)³, x³±y³, x³+y³+z³−3xyz

**Definition.** An **identity** is an equation true for all values of the variables.

**Rules (name each symbol: x, y, z are any real numbers)**
1. (x + y)² = x² + 2xy + y²
2. (x − y)² = x² − 2xy + y²
3. x² − y² = (x + y)(x − y)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. **(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx**
6. **(x + y)³ = x³ + y³ + 3xy(x + y)** = x³ + 3x²y + 3xy² + y³
7. **(x − y)³ = x³ − y³ − 3xy(x − y)** = x³ − 3x²y + 3xy² − y³
8. **x³ + y³ = (x + y)(x² − xy + y²)**
9. **x³ − y³ = (x − y)(x² + xy + y²)**
10. **x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)**
11. Corollary: if x + y + z = 0, then x³ + y³ + z³ = 3xyz.

**Proof outline (10).** Expand (x + y + z)(x² + y² + z² − xy − yz − zx): each of x, y, z multiplies each term; the mixed terms cancel in pairs, leaving x³ + y³ + z³ − 3xyz.

**Worked example 1.** 103³ = (100 + 3)³ = 10⁶ + 3·100²·3 + 3·100·9 + 27 = 1,000,000 + 90,000 + 2,700 + 27 = 1,092,727.

**Worked example 2.** Factorise 8x³ + 27y³ = (2x)³ + (3y)³ = (2x + 3y)(4x² − 6xy + 9y²).

**Worked example 3.** Evaluate 28³ + (−15)³ + (−13)³. Sum = 0, so result = 3·28·(−15)(−13) = 16,380.

**Common errors**
- Wrong sign in the middle of x³ + y³ = (x + y)(x² − xy + y²): the second bracket's middle sign is the **opposite**.
- Writing (x + y)³ = x³ + y³.
- Using the x³+y³+z³ shortcut without first checking x + y + z = 0.

> **🧠 Mnemonic — Sign pattern in sum/difference of cubes**
> **"SOAP": Same, Opposite, Always Positive**
> S — first bracket: Same sign as the original cube sign
> O — middle term of second bracket: Opposite sign
> AP — last term: Always Positive
> *Why it sticks:* x³ + y³ → (x + y)(x² − xy + y²); x³ − y³ → (x − y)(x² + xy + y²).

---

## Unit A-II — Coordinate Geometry (10 marks): Linear Equations in Two Variables

> **Repeated topic.** The syllabus lists Linear Equations in Two Variables here as a repeat from the Half-Yearly block. It is not re-taught; revise **Half-Yearly Unit II (II.1 to II.4)** — introduction, solutions, graph, lines parallel to the axes — together with **Half-Yearly Unit III (III.1, III.2)**, Cartesian system and plotting, which the graph work depends on.

> ⚠️ Unverified — The unit heading says "Coordinate Geometry" but the topic named is the repeated Linear Equations content; coordinate-plane graphing is its natural bridge.

**Quick recap (for the exam).**
1. ax + by + c = 0 has infinitely many solutions; its graph is a straight line.
2. Two points suffice to plot; a third checks.
3. x = h is vertical; y = k is horizontal.

**Worked example (combined).** Draw the graphs of x + y = 4 and x − y = 2 on the same axes: lines pass through (0,4),(4,0) and (0,−2),(2,0); they meet at (3, 1), which satisfies both.

---

## Unit A-III — Geometry (27 marks per heading; 29 per row)

> ⚠️ Unverified — marks 27 (heading) vs 29 (row); see the note at the top.

## A-III (i) — Quadrilaterals (15 marks)

### A-III.1 Angle sum property of a quadrilateral

**Theorem 8.1.** The sum of the four angles of a quadrilateral is **360°**.

**Proof.** Join diagonal AC of quadrilateral ABCD. It splits it into △ABC and △ACD; each has angle sum 180°. The angles of the quadrilateral are the angles of both triangles together, so the sum is 360°. ∎

**Worked example.** Angles are in ratio 1 : 2 : 3 : 4; sum 10 parts = 360°, part = 36°; angles 36°, 72°, 108°, 144°.

**Common errors**
- Using 180° for a quadrilateral.

### A-III.2 Types of quadrilaterals

**Definition.** A **quadrilateral** is a closed figure of four sides.

**Key facts**
1. **Trapezium:** one pair of parallel sides.
2. **Parallelogram:** both pairs of opposite sides parallel.
3. **Rectangle:** parallelogram with one right angle (all four are 90°).
4. **Rhombus:** parallelogram with all sides equal.
5. **Square:** rectangle with all sides equal (also a rhombus).
6. **Kite:** two pairs of adjacent sides equal.
7. Hierarchy: Square ⊂ Rectangle, Rhombus ⊂ Parallelogram ⊂ Trapezium (in the inclusive definition).

**Common errors**
- Saying a rectangle is not a parallelogram.
- Believing the diagonals of a rhombus are equal (they are perpendicular bisectors; in a rectangle they are equal).

> **🧠 Mnemonic — Diagonal properties**
> **"Rectangle = Equal, Rhombus = Right, Square = Both"**
> Rectangle — diagonals equal and bisect each other
> Rhombus — diagonals bisect at right angles
> Square — diagonals equal, bisect, and meet at right angles
> *Why it sticks:* R-E, R-R, S-B (Both).

### A-III.3 Properties of a parallelogram (diagonal-congruence proved; four converses motivated)

**Theorem 8.2.** A diagonal of a parallelogram divides it into two congruent triangles.

**Proof.** ABCD is a parallelogram with diagonal AC. AB ∥ DC and AD ∥ BC. ∠BAC = ∠DCA and ∠BCA = ∠DAC (alternate interior angles); AC is common. By ASA, △ABC ≅ △CDA. ∎

**Key facts (consequences, with converses motivated)**
1. **8.3:** Opposite sides of a parallelogram are equal. **Converse (8.4):** if opposite sides of a quadrilateral are equal, it is a parallelogram.
2. **8.5:** Opposite angles are equal. **Converse (8.6):** if opposite angles are equal, it is a parallelogram.
3. **8.7:** Diagonals bisect each other. **Converse (8.8):** if the diagonals bisect each other, it is a parallelogram.
4. Adjacent angles are supplementary.

**Worked example.** In parallelogram ABCD, ∠A = 70°. Then ∠C = 70°, ∠B = ∠D = 110°.

**Common errors**
- Treating "diagonals equal" as a property of every parallelogram.
- Using a converse that was not stated (e.g. "one pair of equal opposite sides ⇒ parallelogram" is false).

> **🧠 Mnemonic — Parallelogram properties**
> **"SAD": Sides, Angles, Diagonals**
> S — opposite Sides equal
> A — opposite Angles equal
> D — Diagonals bisect each other
> *Why it sticks:* each property has a converse that makes a quadrilateral a parallelogram.

### A-III.4 A further condition for a parallelogram

**Theorem 8.9.** A quadrilateral is a parallelogram if **one pair of opposite sides is both equal and parallel**.

**Proof outline.** In ABCD with AB ∥ CD and AB = CD, draw AC. ∠BAC = ∠DCA (alternate), AB = CD, AC common, so △ABC ≅ △CDA by SAS; ∠BCA = ∠DAC, giving BC ∥ AD. Thus both pairs are parallel. ∎

**Worked example.** Quadrilateral PQRS with PQ ∥ SR and PQ = SR is a parallelogram; then PS = QR.

**Common errors**
- Using only "one pair equal" or only "one pair parallel".

### A-III.5 Mid-Point Theorem

**Theorem 8.10.** The line segment joining the mid-points of two sides of a triangle is **parallel to the third side** and **equal to half of it**.

**Proof.** In △ABC, E and F are mid-points of AB and AC. Extend EF to D so that EF = FD; join CD. In △AEF and △CDF: AF = CF, ∠AFE = ∠CFD (vertically opposite), EF = FD; △AEF ≅ △CDF (SAS). So AE = CD, ∠AEF = ∠CDF, so AB ∥ CD, and BE = AE = CD. Thus BECD is a parallelogram (one pair equal and parallel), hence EF ∥ BC and EF = ½ ED = ½ BC. ∎

**Converse (Theorem 8.11).** The line through the mid-point of one side of a triangle, parallel to another side, bisects the third side.

**Worked example.** In △ABC, D, E are mid-points of AB, AC and BC = 14 cm. Then DE ∥ BC and DE = 7 cm.

**Common errors**
- Joining a mid-point to a non-mid-point and claiming "half".
- Forgetting to state "parallel" as well as "half".

> **🧠 Mnemonic — Mid-point theorem**
> **"Mid-Mid is Parallel and Half"**
> Mid-point of two sides → joining line is Parallel to the third and Half its length.
> *Why it sticks:* three words: Mid-Mid, Parallel, Half.

## A-III (ii) — Circles (14 marks)

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (the **radius**) from a fixed point (the **centre**). A **chord** joins two points of the circle; a **diameter** is the longest chord, through the centre; an **arc** is a part of the circle; a **segment** lies between a chord and an arc; a **sector** lies between two radii and an arc.

### A-III.6 Angle subtended by a chord at a point

**Definition.** A chord AB **subtends** ∠AOB at the centre O (and ∠APB at a point P on the circle).

**Key facts**
1. Chords of larger length subtend larger angles at the centre.
2. A diameter subtends 180° at the centre and 90° at any point of the circle (angle in a semicircle).
3. Equal chords are of equal length; a circle has infinitely many equal chords.

**Common errors**
- Confusing the angle at the centre with the angle at the circumference (they differ by a factor of 2; see A-III.10).

### A-III.7 Equal chords subtend equal angles at the centre (proved), and converse

**Theorem 10.1.** Equal chords of a circle subtend equal angles at the centre.

**Proof.** Chords AB = CD, centre O. In △AOB and △COD: OA = OC, OB = OD (radii), AB = CD (given). By SSS the triangles are congruent, so ∠AOB = ∠COD (CPCT). ∎

**Converse (10.2).** If two chords subtend equal angles at the centre, the chords are equal (by SAS: OA = OC, OB = OD, ∠AOB = ∠COD → AB = CD).

**Worked example.** Chords PQ = RS; ∠POQ = 70°, so ∠ROS = 70°.

**Common errors**
- Claiming equality of angles for chords of different circles (the theorem is for the same circle or congruent circles).

### A-III.8 Perpendicular from the centre to a chord

**Theorem 10.3.** The perpendicular from the centre of a circle to a chord **bisects the chord**. **Converse (10.4):** the line from the centre to the mid-point of a chord is perpendicular to the chord.

**Proof.** Chord AB, centre O, OM ⟂ AB. In right △OMA and △OMB: OA = OB (radii), OM common, ∠OMA = ∠OMB = 90°. RHS → congruent, so AM = MB. ∎

**Worked example.** Radius 13 cm, chord 24 cm. Half chord = 12; distance from centre = √(13² − 12²) = √25 = 5 cm.

**Common errors**
- Forgetting to halve the chord before applying Pythagoras.
- Using an oblique line from the centre (the theorem needs the perpendicular).

### A-III.9 Equal chords are equidistant from the centre

**Theorem 10.5.** Equal chords of a circle are equidistant from the centre. **Converse (10.6):** chords equidistant from the centre are equal.

**Proof outline.** Let AB = CD with perpendiculars OM, ON. By A-III.8, AM = ½AB = ½CD = CN. In right triangles OMA and ONC: OA = OC and AM = CN, so by RHS △OMA ≅ △ONC, giving OM = ON. ∎

**Key facts**
1. The longer the chord, the nearer it is to the centre; the diameter is at distance 0.

**Worked example.** Two chords of length 8 are in a circle of radius 5. Each is √(25 − 16) = 3 cm from the centre.

**Common errors**
- Using this for chords of different circles with different radii.

> **🧠 Mnemonic — Chord facts**
> **"EASY": Equal chords, Angles equal, Same distance, Y (yes!) converse true**
> E — Equal chords…
> A — …subtend equal Angles at the centre
> S — …are the Same distance from the centre
> Y — and the converse is true for each
> *Why it sticks:* the three one-way facts and the converse sit under one word.

### A-III.10 Angle subtended by an arc: twice the angle at the remaining circumference

**Theorem 10.8.** The angle subtended by an arc at the centre is **double** the angle it subtends at any point on the remaining part of the circle.

**Proof outline.** Arc PQ, centre O, point A on the major arc. Join AO and produce to B. In △OAQ, OA = OQ so ∠OAQ = ∠OQA; the exterior angle ∠BOQ = ∠OAQ + ∠OQA = 2∠OAQ. Similarly ∠BOP = 2∠OAP. Adding, ∠POQ = 2∠PAQ. For the reflex case, use the reflex angle at O. ∎

**Key facts**
1. Angle in a semicircle = 90°.
2. The minor arc's angle at the centre is less than 180°; at the remaining circumference, half.

**Worked example.** ∠POQ = 100° at the centre; angle at the circumference on the major arc = 50°.

**Common errors**
- Halving the wrong angle (use the angle at the *centre* ÷ 2, not the reverse).
- Using a point on the same arc rather than the remaining part.

### A-III.11 Angles in the same segment

**Theorem 10.9.** Angles subtended by the same chord (or arc) at points in the **same segment** of the circle are equal. **Converse (10.10):** if a line segment subtends equal angles at two points on the same side of it, the four points are concyclic.

**Proof.** By A-III.10, ∠PAQ = ½∠POQ = ∠PBQ for any two points A, B on the same arc. ∎

**Worked example.** ∠ACB = 35°; D on the same segment gives ∠ADB = 35°.

**Common errors**
- Applying the theorem to points in opposite segments (angles then sum to 180°).

### A-III.12 Concyclic points

**Definition.** Points lying on one circle are **concyclic**.

**Key facts**
1. Through any three non-collinear points, exactly one circle passes.
2. Four points A, B, C, D are concyclic if AB subtends equal angles at C and D on the same side (A-III.11 converse), or if opposite angles of the quadrilateral ABCD sum to 180° (A-III.13 converse).
3. A line through three concyclic points is impossible; collinear points are not concyclic.

**Worked example.** ∠ACB = ∠ADB = 40°, C and D on the same side of AB → A, B, C, D are concyclic.

**Common errors**
- Claiming a circle through three collinear points.

### A-III.13 Cyclic quadrilaterals: opposite angles sum to 180° and converse

**Definition.** A quadrilateral whose four vertices lie on a circle is a **cyclic quadrilateral**.

**Theorem 10.11.** The sum of either pair of opposite angles of a cyclic quadrilateral is 180°. **Converse (10.12):** if the sum of a pair of opposite angles of a quadrilateral is 180°, it is cyclic.

**Proof.** ABCD in circle centre O. Arc BCD subtends ∠BOD = 2∠BAD at the centre (A on the remaining part), and arc BAD gives reflex ∠BOD = 2∠BCD. The angles at O total 360°, so 2∠A + 2∠C = 360°, hence ∠A + ∠C = 180°. Likewise ∠B + ∠D = 180°. ∎

**Key facts**
1. The exterior angle of a cyclic quadrilateral equals the interior opposite angle.
2. A cyclic parallelogram is a rectangle; a cyclic rhombus is a square.

**Worked example.** ABCD cyclic, ∠A = 85°, ∠B = 100°. Then ∠C = 95°, ∠D = 80°.

**Common errors**
- Pairing adjacent angles (the 180° rule applies to *opposite* angles).
- Applying it to a quadrilateral that is not cyclic.

> **🧠 Mnemonic — Circle theorems on angles**
> **"Centre doubles, Same segment same, Semi is right, Cyclic opposite 180"**
> Centre doubles — angle at centre = 2 × angle at circumference
> Same segment same — equal angles in the same segment
> Semi is right — angle in a semicircle = 90°
> Cyclic opposite 180 — opposite angles of a cyclic quadrilateral add to 180°
> *Why it sticks:* four short phrases, one per theorem.

---

## Unit A-IV — Mensuration (9 marks per row; 13 per heading): Surface Areas and Volumes

> ⚠️ Unverified — marks 9 (row) vs 13 (heading); see the note at the top.

### A-IV.1 Cuboids and cubes

**Definition.** A **cuboid** has six rectangular faces (length l, breadth b, height h). A **cube** has six equal square faces (edge a).

**Rules**
- Cuboid: **Lateral surface area (LSA) = 2h(l + b)**; **Total surface area (TSA) = 2(lb + bh + hl)**; **Volume = l × b × h**; **diagonal = √(l² + b² + h²)**.
- Cube: LSA = 4a²; TSA = 6a²; Volume = a³; diagonal = a√3.

**Worked example.** Cuboid 12 × 8 × 5 cm. TSA = 2(96 + 40 + 60) = 392 cm²; volume = 480 cm³; LSA = 2·5·20 = 200 cm².

**Common errors**
- Confusing LSA (four walls) with TSA (all six faces).
- Wrong units: area in cm², volume in cm³.

### A-IV.2 Right circular cylinder

**Definition.** A **right circular cylinder** has two parallel circular faces of radius r joined by a curved surface; height h is perpendicular to the base.

**Rules**
- **Curved (lateral) surface area = 2πrh**
- **Total surface area = 2πr(r + h)**
- **Volume = πr²h**
- Hollow cylinder: volume = πh(R² − r²).

**Worked example.** r = 7 cm, h = 10 cm (π = 22/7). CSA = 2 × 22/7 × 7 × 10 = 440 cm²; TSA = 2·22/7·7·17 = 748 cm²; volume = 22/7 × 49 × 10 = 1540 cm³.

**Common errors**
- Using diameter instead of radius.
- Omitting the two base circles in TSA.

### A-IV.3 Right circular cone

**Definition.** A **right circular cone** has a circular base of radius r, vertical height h, and slant height l, where **l = √(r² + h²)**.

**Rules**
- **Curved surface area = πrl**
- **Total surface area = πr(l + r)**
- **Volume = ⅓πr²h**

**Worked example.** r = 6 cm, h = 8 cm. l = 10 cm. CSA = π·6·10 = 60π ≈ 188.57 cm²; TSA = π·6·16 = 96π ≈ 301.7 cm²; V = ⅓π·36·8 = 96π ≈ 301.7 cm³.

**Common errors**
- Using height instead of slant height in CSA.
- Dropping the ⅓ in volume.

### A-IV.4 Sphere

**Definition.** A **sphere** is the set of points in space at a fixed distance r from a fixed point.

**Rules**
- **Surface area = 4πr²**
- **Volume = ⁴⁄₃πr³**

**Worked example.** r = 3.5 cm: surface area = 4 × 22/7 × 12.25 = 154 cm²; volume = ⁴⁄₃ × 22/7 × 42.875 ≈ 179.67 cm³.

**Common errors**
- Writing 2πr² for the surface (that is a hemisphere's curved surface).
- Using d for r.

### A-IV.5 Hemisphere

**Definition.** A **hemisphere** is half a sphere.

**Rules**
- **Curved surface area = 2πr²**
- **Total surface area = 3πr²** (curved + base circle πr²)
- **Volume = ⅔πr³**

**Worked example.** r = 7 cm: CSA = 2 × 22/7 × 49 = 308 cm²; TSA = 3 × 22/7 × 49 = 462 cm²; volume = ⅔ × 22/7 × 343 ≈ 718.67 cm³.

**Common errors**
- Using 3πr² for the curved area (that includes the flat base).

> **🧠 Mnemonic — Mensuration formulas**
> **"Cone: pi-r-l and a third; Sphere: four and four-thirds; Hemi: two, three, two-thirds"**
> Cone — CSA = πrl; V = ⅓πr²h
> Sphere — SA = 4πr²; V = ⁴⁄₃πr³
> Hemisphere — CSA = 2πr²; TSA = 3πr²; V = ⅔πr³
> Cylinder — CSA = 2πrh; TSA = 2πr(r+h); V = πr²h
> *Why it sticks:* the numbers read in order: 1, 4 & 4/3; 2, 3 & 2/3; and each hemisphere figure is half the sphere's volume.

---

## Unit A-V — Statistics (15 marks per row; 10 per heading)

> ⚠️ Unverified — marks 15 (row) vs 10 (heading); see the note at the top.

### A-V.1 Collection of data

**Definition.** **Statistics** deals with collecting, presenting, analysing and interpreting data. **Primary data** is collected first-hand by the investigator; **secondary data** is taken from existing sources.

**Key facts**
1. A **raw (ungrouped) data** set is a list of observations in the order collected.
2. **Range = highest − lowest value.**
3. **Frequency** = how many times a value occurs.

**Worked example.** Marks: 4, 7, 7, 2, 9, 4, 7. Range = 9 − 2 = 7. Frequency of 7 is 3.

**Common errors**
- Calling data copied from a book "primary data".

### A-V.2 Presentation of data

**Definition.** Data is presented as a **frequency distribution table**, using **tally marks**, in **ungrouped** or **grouped (class-interval)** form.

**Key facts**
1. **Class width** = upper limit − lower limit. **Class mark** = (upper + lower limit)/2.
2. **Inclusive** series: 10–19, 20–29 (both limits included); convert to **exclusive** classes (9.5–19.5…) to remove gaps.
3. In an exclusive series, the upper limit belongs to the next class.
4. Cumulative frequency is the running total.

**Worked example.** Ages 12, 14, 12, 15, 14, 12 → table: 12 (|||, 3), 14 (||, 2), 15 (|, 1). Total frequency 6.

**Common errors**
- Putting the boundary value into the wrong class.
- Leaving gaps between classes in an inclusive series before drawing a histogram.

### A-V.3 Graphical representation: bar graphs

**Definition.** A **bar graph** shows data by bars of **equal width** with **equal gaps**, with heights proportional to the values.

**Key facts**
1. Category on one axis, value on the other; scale uniform.
2. Used for discrete or categorical data.
3. Only the height carries information; width is uniform.

**Worked example.** Subjects with marks: Maths 80, Science 70, English 60 → three bars of heights 80, 70, 60.

**Common errors**
- Unequal widths or a non-uniform scale.

### A-V.4 Histograms of equal and unequal width

**Definition.** A **histogram** is a graph of a grouped continuous frequency distribution; rectangles with **no gaps**, class intervals on the x-axis (exclusive form), frequency on the y-axis.

**Key facts**
1. **Equal widths:** the height of each rectangle = frequency.
2. **Unequal widths:** area must be proportional to the frequency, so use **adjusted frequency (frequency density) = (frequency ÷ class width) × minimum class width**.
3. A kink on the x-axis may be used if the scale starts from a high value.

**Worked example (unequal width).** Classes 0–10 (f = 10), 10–20 (f = 20), 20–40 (f = 30), minimum width 10. Heights: 10, 20, (30/20) × 10 = 15.

**Common errors**
- Using raw frequency as height when widths differ.
- Leaving gaps between bars (a histogram has none; that is a bar graph).

> **🧠 Mnemonic — Bar graph vs histogram**
> **"Bar has Breathing space; Histogram is Hugging"**
> Bar graph — gaps between bars, categories
> Histogram — bars touch, continuous classes
> *Why it sticks:* B-B (Bar-Breathing), H-H (Histogram-Hugging).

### A-V.5 Frequency polygon

**Definition.** A **frequency polygon** is a line graph joining the **mid-points of the tops** of the histogram's rectangles (or plotting class marks against frequency), closed at the ends.

**Key facts**
1. Add a class of zero frequency at each end so the polygon touches the x-axis.
2. It can be drawn without first drawing the histogram, using class marks.
3. Useful to compare two data sets on one diagram.

**Worked example.** Classes 10–20, 20–30, 30–40 with f = 4, 9, 5. Class marks 15, 25, 35; add 5 (f = 0) and 45 (f = 0). Join (5,0), (15,4), (25,9), (35,5), (45,0).

**Common errors**
- Forgetting to close the polygon at both ends.
- Plotting class limits instead of class marks.

> **🧠 Mnemonic — Steps to a frequency polygon**
> **"Marks, Plot, Zero, Join"**
> Marks — find class marks
> Plot — plot (mark, frequency)
> Zero — add a zero-frequency class at both ends
> Join — join with straight lines
> *Why it sticks:* four verbs in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-family nesting | "Naughty Wolves Zip Quickly Round" | N — Natural ; W — Whole ; Z — Integers (German *Zahlen*) ; Q — Rational (Quotient) ; R — Real |
| 2 | Rationalising steps | "FLIP the sign, MULTIPLY both, SQUARE away" | F — Flip the sign in the denominator to get the conjugate ; M — Multiply numerator and denominator by it ; S — Square-difference removes the root: (p+q)(p−q) = p² − q² |
| 3 | Graphing steps | "TPJ-C": Table, Plot, Join, Check | T — Table of at least 3 solutions ; P — Plot the points ; J — Join with a ruler, extend both ends ; C — Check that the third point lies on the line |
| 4 | Which axis is it parallel to? | "Y-constant lies flat, X-constant stands tall" | y = k → horizontal ("lying" like the horizon) ; x = h → vertical ("standing") |
| 5 | Signs in quadrants I to IV | "Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus" = "PP, MP, MM, PM" | I — (+, +) ; II — (−, +) ; III — (−, −) ; IV — (+, −) |
| 6 | Euclid's seven axioms, in short | "Same, Add, Subtract, Coincide, Whole, Double, Half" | Same — equal to the same thing ; Add — equals added ; Subtract — equals subtracted ; Coincide — coinciding things are equal ; Whole — whole greater than part ; Double — doubles of the same thing equal ; Half — halves of the same thing equal |
| 7 | Order of the five postulates | "Line, Produce, Circle, Right, Parallel" | 1 — Line through two points ; 2 — Produce a line ; 3 — Circle at any centre and radius ; 4 — Right angles equal ; 5 — Parallel (interior angles) postulate |
| 8 | Complementary vs supplementary | "C comes before S, 90 before 180"** and **"Corner = 90, Straight = 180" | C — Complementary — Corner — 90° ; S — Supplementary — Straight — 180° |
| 9 | Angle pairs with parallels: F, Z, C | F-Z-C | F — Corresponding angles (F-shape): equal ; Z — Alternate interior angles (Z-shape): equal ; C — Co-interior angles (C-shape): add to 180° |
| 10 | Valid congruence rules | "SAS, ASA, SSS, RHS — never AAA, never SSA" | SAS — two sides and included angle ; ASA/AAS — two angles and a side ; SSS — three sides ; RHS — right angle, hypotenuse, side ; NOT valid: AAA (same shape, any size) and SSA (the angle is not between the sides) |
| 11 | Triangle inequality | "Two small ones must beat the big one" | Smaller side + middle side > largest side |
| 12 | Heron's formula | "S times three differences, then root" | s, (s−a), (s−b), (s−c) multiplied, then √ |
| 13 | Degree names | "Lazy Queens Cook Big" | L — Linear (degree 1) ; Q — Quadratic (2) ; C — Cubic (3) ; B — Biquadratic/quartic (4) |
| 14 | Splitting the middle term | "Sum to B, Multiply to AC" | Sum — m + n = b (the middle coefficient) ; Multiply — m × n = a × c |
| 15 | Sign pattern in sum/difference of cubes | "SOAP": Same, Opposite, Always Positive | S — first bracket: Same sign as the original cube sign ; O — middle term of second bracket: Opposite sign ; AP — last term: Always Positive |
| 16 | Diagonal properties | "Rectangle = Equal, Rhombus = Right, Square = Both" | Rectangle — diagonals equal and bisect each other ; Rhombus — diagonals bisect at right angles ; Square — diagonals equal, bisect, and meet at right angles |
| 17 | Parallelogram properties | "SAD": Sides, Angles, Diagonals | S — opposite Sides equal ; A — opposite Angles equal ; D — Diagonals bisect each other |
| 18 | Mid-point theorem | "Mid-Mid is Parallel and Half" | Mid-point of two sides → joining line is Parallel to the third and Half its length. |
| 19 | Chord facts | "EASY": Equal chords, Angles equal, Same distance, Y (yes!) converse true | E — Equal chords… ; A — …subtend equal Angles at the centre ; S — …are the Same distance from the centre ; Y — and the converse is true for each |
| 20 | Circle theorems on angles | "Centre doubles, Same segment same, Semi is right, Cyclic opposite 180" | Centre doubles — angle at centre = 2 × angle at circumference ; Same segment same — equal angles in the same segment ; Semi is right — angle in a semicircle = 90° ; Cyclic opposite 180 — opposite angles of a cyclic quadrilateral add to 180° |
| 21 | Mensuration formulas | "Cone: pi-r-l and a third; Sphere: four and four-thirds; Hemi: two, three, two-thirds" | Cone — CSA = πrl; V = ⅓πr²h ; Sphere — SA = 4πr²; V = ⁴⁄₃πr³ ; Hemisphere — CSA = 2πr²; TSA = 3πr²; V = ⅔πr³ ; Cylinder — CSA = 2πrh; TSA = 2πr(r+h); V = πr²h |
| 22 | Bar graph vs histogram | "Bar has Breathing space; Histogram is Hugging" | Bar graph — gaps between bars, categories ; Histogram — bars touch, continuous classes |
| 23 | Steps to a frequency polygon | "Marks, Plot, Zero, Join" | Marks — find class marks ; Plot — plot (mark, frequency) ; Zero — add a zero-frequency class at both ends ; Join — join with straight lines |
| 24 | When does p/q terminate? | "Two-Five Only" | Denominator in lowest terms has only prime factors 2 and 5 |
| 25 | Laws of exponents | "MAP-DIP" | Multiply: Add powers ; Power of power: multiply exponents ; Divide: subtract exponents |
| 26 | Remainder Theorem substitution | "Plug the Root" | Divisor x − a: plug x = a (set divisor to zero, solve, substitute) |

---

## Sources

- Parent syllabus: `../TR_Class-09.md`, section 3.1 Mathematics (Half-Yearly and Annual blueprints, Tripura Board of Secondary Education).
- NCERT Class 9 Mathematics textbook (chapters on Number Systems, Polynomials, Coordinate Geometry, Linear Equations in Two Variables, Introduction to Euclid's Geometry, Lines and Angles, Triangles, Quadrilaterals, Circles, Heron's Formula, Surface Areas and Volumes, Statistics), which TBSE follows; theorem numbering above follows NCERT.
- > ⚠️ Unverified — Exact TBSE textbook edition and chapter numbering were not checked against a TBSE-published text; content is standard Class 9 mathematics. Heron's-formula and hemisphere/sphere results are standard but marks distribution follows the syllabus file only.
