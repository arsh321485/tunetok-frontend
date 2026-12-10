---
notes_for: school|NIOS|Class-10
board: NIOS
level: Class 10 (Secondary)
subject: Mathematics (211)
textbook: NIOS Secondary Course Mathematics (211), Books 1 and 2 (self-learning material)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-07
---

# NIOS Secondary (Class 10) — Mathematics (211): Complete Study Notes

*Based on the syllabus in `../NIOS_Class-10.md` §3.1 · Material: NIOS Secondary Course Mathematics (211), Books 1 and 2*

## How to use these notes

Each item in the "Module scope" list of §3.1 of the parent syllabus is its own `###` heading, in the listed order, grouped under the six modules. Every section gives a definition, key facts, rules, a worked example, common errors and, where something must be memorised, a mnemonic. All mnemonics are collected in the Master List at the end. Use π = 22/7 unless a question says otherwise.

> ⚠️ Unverified — The parent syllabus states that the module scope is reconstructed from the NIOS Mathematics (211) course material index and corroborating portals; the authoritative lesson-by-lesson list is inside the subject page's PDF set, which could not be parsed. These notes teach the standard secondary-level mathematics behind each listed topic. NIOS lesson order, notation and the TMA-only versus public-exam bifurcation may differ; consult the official Syllabus Bifurcation file.

---

## Unit 1 — Algebra

### 1.1 Number systems

**Definition.** A **rational number** is one that can be written as p/q with p, q integers and q ≠ 0. A number that cannot be so written is **irrational**. Rationals and irrationals together form the **real numbers (R)**.

**Key facts**
1. Natural numbers N = {1, 2, 3, …}; whole numbers W = {0, 1, 2, …}; integers Z = {…, −2, −1, 0, 1, 2, …}; rationals Q; reals R. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. A rational number has a decimal expansion that is **terminating** or **non-terminating recurring**; an irrational number has a non-terminating, non-recurring expansion (e.g. √2, √3, π).
3. Between any two real numbers there are infinitely many rationals and irrationals.
4. Every real number is represented by exactly one point on the number line, and vice versa.

**Rules**
- Sum/product of two rationals is rational. Sum of a rational and an irrational is irrational. Product of a non-zero rational and an irrational is irrational. Sum or product of two irrationals may be either.
- To convert 0.ab recurring (bar over ab) to p/q: let x = 0.ababab…, multiply by 100, subtract.

**Worked example.** Express 0.333… as a fraction. Let x = 0.333…; 10x = 3.333…; 10x − x = 3 → 9x = 3 → x = 1/3.

**Common errors**
- Calling a non-terminating decimal irrational; 0.333… is rational. Only non-terminating **and** non-recurring is irrational.
- Treating 22/7 as equal to π; it is only an approximation.

> **🧠 Mnemonic — Chain of number sets (smallest to largest)**
> **No Water Zips Quickly Round**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next, like nested boxes, in alphabetical-looking order N, W, Z, Q, R.

### 1.2 Exponents and radicals

**Definition.** In aⁿ, **a** is the **base** and **n** the **exponent** (index): a multiplied by itself n times. A **radical** is a root: ⁿ√a = a^(1/n), the number whose nth power is a.

**Key facts**
1. a⁰ = 1 (a ≠ 0); a⁻ⁿ = 1/aⁿ.
2. √a × √b = √(ab); √a / √b = √(a/b) for a, b > 0.
3. **Rationalising** removes a radical from the denominator: 1/√a = √a/a; 1/(a + √b) = (a − √b)/(a² − b).

**Rules (laws of exponents, same base a ≠ 0)**
- aᵐ × aⁿ = aᵐ⁺ⁿ
- aᵐ ÷ aⁿ = aᵐ⁻ⁿ
- (aᵐ)ⁿ = aᵐⁿ
- (ab)ⁿ = aⁿbⁿ; (a/b)ⁿ = aⁿ/bⁿ
- a^(m/n) = (ⁿ√a)ᵐ

**Worked example.** Simplify (2³ × 2⁵) ÷ 2⁴. = 2⁸ ÷ 2⁴ = 2⁴ = 16. Rationalise 1/(3 + √2): multiply by (3 − √2)/(3 − √2) → (3 − √2)/(9 − 2) = (3 − √2)/7.

**Common errors**
- Adding exponents when bases differ (2³ × 3² ≠ 6⁵).
- Writing (a + b)ⁿ = aⁿ + bⁿ.
- Multiplying exponents in aᵐ × aⁿ (it is addition).

> **🧠 Mnemonic — Which operation on exponents**
> **Multiply ADD, Divide SUBTRACT, Power MULTIPLY**
> aᵐ × aⁿ — add the exponents
> aᵐ ÷ aⁿ — subtract the exponents
> (aᵐ)ⁿ — multiply the exponents
> *Why it sticks:* the operation on exponents is always "one level lower" than the operation on the numbers.

### 1.3 Algebraic expressions and polynomials

**Definition.** A **polynomial** in x is an expression of the form a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ, where n is a whole number and the a's are real coefficients. Its **degree** is the highest power of x with non-zero coefficient.

**Key facts**
1. Degree 1 = linear, 2 = quadratic, 3 = cubic. A non-zero constant has degree 0.
2. A **monomial**, **binomial**, **trinomial** has 1, 2, 3 terms.
3. A **zero** (root) of p(x) is a value k with p(k) = 0.
4. Like terms have the same variable part and can be added or subtracted.

**Rules**
- **Remainder Theorem:** when p(x) is divided by (x − a), the remainder is p(a).
- **Factor Theorem:** (x − a) is a factor of p(x) if and only if p(a) = 0.

**Worked example.** Is (x − 2) a factor of p(x) = x³ − 3x² + 4? p(2) = 8 − 12 + 4 = 0, so yes. Remainder of p(x) divided by (x + 1): p(−1) = −1 − 3 + 4 = 0.

**Common errors**
- Using p(−a) for the divisor (x − a); use p(a).
- Counting x⁻¹ or √x terms as polynomial terms; exponents must be whole numbers.

### 1.4 Special products and factorisation

**Definition.** **Factorisation** is writing an expression as a product of simpler expressions (factors). **Special products** are standard expansions (identities) true for all values of the variables.

**Key facts / Rules**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b)³ = a³ + 3a²b + 3ab² + b³; (a − b)³ = a³ − 3a²b + 3ab² − b³
6. a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)
7. Methods: common factor, grouping, splitting the middle term, identities.

**Worked example.** Factorise x² + 7x + 12: find two numbers with product 12 and sum 7 → 3 and 4. So x² + 7x + 12 = (x + 3)(x + 4). Factorise 49a² − 25: (7a)² − 5² = (7a + 5)(7a − 5).

**Common errors**
- Dropping the middle term 2ab in (a + b)².
- Writing a² − b² = (a − b)².
- Forgetting to take out the highest common factor first.

> **🧠 Mnemonic — Square of a binomial**
> **First squared, Twice the Product, Last squared (FTL)**
> F — first term squared (a²)
> T — twice the product of the two terms (2ab)
> L — last term squared (b²)
> *Why it sticks:* three words, three terms; the sign of the middle term follows the sign inside the bracket.

### 1.5 Linear equations

**Definition.** A **linear equation** in one variable has the form ax + b = 0 (a ≠ 0). A linear equation in two variables has the form ax + by + c = 0 and its graph is a straight line.

**Key facts**
1. Solution of ax + b = 0 is x = −b/a.
2. A pair of linear equations in x, y is **consistent** if it has a solution (unique, or infinitely many if the lines coincide) and **inconsistent** if the lines are parallel.
3. For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0: a₁/a₂ ≠ b₁/b₂ → unique solution (intersecting lines); a₁/a₂ = b₁/b₂ = c₁/c₂ → infinitely many (coincident); a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → none (parallel).

**Rules.** Solve by **substitution**, **elimination** or **graphically**. Whatever is done to one side must be done to the other.

**Worked example.** Solve x + y = 7 and x − y = 1. Add: 2x = 8 → x = 4; then y = 3. Check: 4 + 3 = 7 and 4 − 3 = 1.

**Common errors**
- Changing the sign of only one term when transposing.
- Not checking the solution in both equations.

### 1.6 Quadratic equations

**Definition.** A **quadratic equation** is one of the form ax² + bx + c = 0, a ≠ 0. Its solutions are called **roots**.

**Key facts**
1. A quadratic has at most two real roots.
2. Methods: factorisation, completing the square, quadratic formula.
3. **Discriminant** D = b² − 4ac: D > 0 two distinct real roots; D = 0 two equal real roots; D < 0 no real roots.
4. Sum of roots = −b/a; product of roots = c/a.

**Rules.** Quadratic formula: x = [−b ± √(b² − 4ac)] / 2a.

**Worked example.** Solve 2x² − 7x + 3 = 0. D = 49 − 24 = 25. x = (7 ± 5)/4 → x = 3 or x = 1/2.

**Common errors**
- Dividing both sides by x and losing the root x = 0 (e.g. x² = 5x gives x = 0 and x = 5).
- Forgetting the ± sign; sign slip in −b; writing −4ac as +4ac when c is negative.

> **🧠 Mnemonic — Quadratic formula**
> **"Minus b, plus or minus the root of b-square minus four a c, all over two a"**
> −b — minus b
> ± — plus or minus
> √(b² − 4ac) — root of b squared minus four a c
> 2a — all over two a
> *Why it sticks:* chant it as a rhythm until it flows without thinking.

### 1.7 Arithmetic progressions

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term after the first is obtained by adding a fixed number, the **common difference d**, to the previous term.

**Key facts**
1. First term a; nth term aₙ = a + (n − 1)d.
2. d = aₙ₊₁ − aₙ; it can be positive, negative or zero.
3. Three numbers a, b, c are in AP if 2b = a + c.

**Rules**
- Sum of first n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l), where l is the last term.
- Sum of first n natural numbers = n(n + 1)/2.

**Worked example.** Find the 10th term and the sum of the first 10 terms of 3, 7, 11, … a = 3, d = 4. a₁₀ = 3 + 9×4 = 39. S₁₀ = (10/2)(3 + 39) = 5 × 42 = 210.

**Common errors**
- Using n instead of (n − 1) in the nth term.
- Finding d as earlier term minus later term.

---

## Unit 2 — Commercial Mathematics

### 2.1 Percentage and its applications

**Definition.** **Percent** means "per hundred": x% = x/100. A **percentage** expresses a quantity as a fraction of 100.

**Key facts**
1. x% of N = (x/100) × N.
2. Percentage change = (change ÷ original) × 100.
3. **Profit** = SP − CP when SP > CP; **Loss** = CP − SP when CP > SP. (CP = cost price, SP = selling price.)
4. **Discount** = Marked Price − Selling Price.
5. **Simple interest** SI = P × R × T / 100; **Amount** A = P + SI.
6. **Compound interest** (annual compounding): A = P(1 + R/100)ⁿ; CI = A − P.

**Rules**
- Profit % = (Profit / CP) × 100; Loss % = (Loss / CP) × 100 — always on **cost price**.
- Discount % = (Discount / Marked Price) × 100 — on **marked price**.
- SP = CP × (100 + Profit%)/100; SP = CP × (100 − Loss%)/100.

**Worked example.** An article marked ₹800 is sold at 10% discount, and still gives 12.5% profit. Find CP. SP = 800 × 0.9 = ₹720. CP = SP × 100/112.5 = ₹640. Check: profit = 80; 80/640 = 12.5%.

**Common errors**
- Calculating profit % on the selling price.
- Using R/100 for T years of compound interest without raising to the power n.
- Forgetting that successive discounts of 10% and 10% are not 20%.

> **🧠 Mnemonic — Which base for which percentage**
> **Profit-Loss on Cost, Discount on Marked**
> Profit % — base is cost price
> Loss % — base is cost price
> Discount % — base is marked price
> *Why it sticks:* "Cost" pairs with gain/loss, "Marked" with discount; the first word of each pair tells the base.

### 2.2 Instalment buying

**Definition.** **Instalment buying** is purchasing an article by paying part of the price as a **down payment (cash down)** and the balance in equal periodic payments (**instalments**) that include interest.

**Key facts**
1. Cash price is the price if paid in full at once.
2. Total paid under the instalment plan is more than the cash price; the difference is the interest charged.
3. Interest is usually charged on the unpaid balance (the amount still owed after each payment).

**Rules**
- Balance to be paid in instalments = Cash price − Down payment.
- Total instalment price = Down payment + (number of instalments × instalment amount).
- Interest charged = Total instalment price − Cash price.

**Worked example.** A fan has cash price ₹3,000. Buyer pays ₹1,000 down and 4 monthly instalments of ₹550. Total paid = 1,000 + 4 × 550 = ₹3,200. Interest charged = ₹200 on the balance of ₹2,000, i.e. ₹200/₹2,000 = 10% over the plan.

**Common errors**
- Charging interest on the whole cash price instead of the balance after down payment.
- Forgetting to include the down payment in the total.

### 2.3 Banking

**Definition.** **Banking** is accepting deposits and lending money. Common deposit products are the **savings account**, **fixed (term) deposit** and **recurring deposit (RD)**.

**Key facts**
1. A **savings account** pays interest on the minimum balance in an account between set dates; rates are set by the bank.
2. A **fixed deposit** is a lump sum for a fixed term at a fixed rate.
3. In a **recurring deposit** a fixed amount is deposited every month for a stated period; interest is simple-interest based on the monthly balances.
4. A **cheque** is an order to the bank to pay a specified sum from the drawer's account.

**Rules**
- For an RD with monthly instalment P, n months and rate R% p.a.: Interest = P × [n(n + 1)/2] × (1/12) × (R/100). Maturity value = P × n + Interest.
- Fixed deposit maturity (annual compounding): A = P(1 + R/100)ᵗ.

**Worked example.** RD of ₹500 per month for 12 months at 6% p.a. Here n(n + 1)/2 = 12 × 13/2 = 78. Interest = 500 × 78 × (1/12) × (6/100) = 39,000 × (1/12) × 0.06 = 3,250 × 0.06 = ₹195. Maturity = 6,000 + 195 = ₹6,195.

**Common errors**
- Using time as years in n(n + 1)/2 without the factor 1/12.
- Treating RD like FD, ignoring that each instalment earns interest only for its own remaining months.

> ⚠️ Unverified — Interest rates quoted in textbook problems are illustrative and differ from current bank rates, which change often.

### 2.4 Taxation

**Definition.** A **tax** is a compulsory payment levied by government. A **direct tax** (e.g. income tax) is paid by the person on whom it is levied; an **indirect tax** (e.g. GST) is collected from the consumer through the seller.

**Key facts**
1. **GST (Goods and Services Tax)** replaced many indirect taxes in India from 1 July 2017.
2. For a sale **within a state**, GST is split equally into **CGST** (Centre) and **SGST/UTGST** (State/UT); for a sale **between states**, **IGST** is charged.
3. A seller collects GST on the sale and gets credit (**input tax credit**) for GST paid on purchases.
4. Income tax is charged on income above an exemption limit at slab rates fixed in each Union Budget.

**Rules**
- GST amount = (rate/100) × price before tax. Bill amount = price + GST.
- Intra-state: CGST = SGST = GST/2.
- If a price **includes** GST at r%: price before tax = inclusive price × 100/(100 + r).

**Worked example.** A shirt costs ₹1,000 before tax and GST is 5%. GST = ₹50, bill = ₹1,050; CGST = ₹25, SGST = ₹25.

**Common errors**
- Computing GST on the inclusive price by multiplying by r/100 instead of dividing by (100 + r).
- Splitting IGST into two halves.

> ⚠️ Unverified — GST slab rates and income-tax slabs change; no current rate is asserted here. Use the rate given in the question.

---

## Unit 3 — Geometry

### 3.1 Lines and angles

**Definition.** An **angle** is formed by two rays with a common end point (vertex). Angle types: acute (<90°), right (90°), obtuse (90°–180°), straight (180°), reflex (180°–360°).

**Key facts**
1. **Complementary** angles sum to 90°; **supplementary** angles sum to 180°.
2. **Linear pair** — adjacent angles on a straight line sum to 180°.
3. **Vertically opposite angles** are equal.
4. If a transversal cuts two **parallel** lines: corresponding angles equal; alternate interior angles equal; co-interior (same-side) angles supplementary. The converses also hold.
5. Angle sum of a triangle = 180°. Exterior angle = sum of the two interior opposite angles.

**Rules.** Lines that make equal corresponding (or alternate) angles with a transversal are parallel.

**Worked example.** Two parallel lines are cut by a transversal; one co-interior angle is 65°. The other is 180° − 65° = 115°.

**Common errors**
- Confusing "supplementary" (180°) and "complementary" (90°).
- Applying angle relations to non-parallel lines.

> **🧠 Mnemonic — Complementary vs supplementary**
> **C comes before S, 90 before 180**
> C — Complementary — 90° (Corner)
> S — Supplementary — 180° (Straight)
> *Why it sticks:* alphabetical order matches numerical order; C for Corner, S for Straight.

### 3.2 Congruence and similarity of triangles

**Definition.** Two triangles are **congruent** if they have exactly the same shape and size; they are **similar** if they have the same shape (equal corresponding angles, proportional corresponding sides).

**Key facts**
1. Congruence criteria: **SSS**, **SAS**, **ASA**, **AAS**, **RHS** (right-angle–hypotenuse–side).
2. Similarity criteria: **AA** (equivalently AAA), **SSS** (sides proportional), **SAS** (one angle equal and enclosing sides proportional).
3. Corresponding parts of congruent triangles are equal (CPCT).
4. In similar triangles, ratio of areas = square of ratio of corresponding sides.
5. **Basic Proportionality (Thales) theorem:** a line parallel to one side of a triangle divides the other two sides in the same ratio.
6. **Pythagoras theorem:** in a right triangle, hypotenuse² = sum of squares of the other two sides.

**Worked example.** In triangle ABC, DE ∥ BC with D on AB, E on AC. AD = 4, DB = 6, AE = 6. Then AD/DB = AE/EC → 4/6 = 6/EC → EC = 9.

**Common errors**
- Using SSA (ASS) as a congruence test; it is not valid in general.
- Writing correspondence in the wrong order (△ABC ≅ △PQR means A↔P, B↔Q, C↔R).
- Squaring the ratio of sides to get the ratio of areas but forgetting it for perimeters (perimeters are in the same ratio as sides).

> **🧠 Mnemonic — Congruence tests**
> **Some Soldiers Salute; Ants Always Stay; Rare Heroes**
> SSS — Side-Side-Side
> SAS — Side-Angle-Side
> ASA — Angle-Side-Angle
> AAS — Angle-Angle-Side
> RHS — Right angle, Hypotenuse, Side
> *Why it sticks:* the sentence rhythm lists the five tests; SSA is deliberately absent.

### 3.3 Quadrilaterals

**Definition.** A **quadrilateral** is a closed figure with four sides; its angle sum is 360°.

**Key facts**
1. **Parallelogram:** opposite sides parallel and equal; opposite angles equal; diagonals bisect each other.
2. **Rectangle:** parallelogram with all angles 90°; diagonals equal.
3. **Rhombus:** parallelogram with all sides equal; diagonals bisect at right angles.
4. **Square:** rectangle and rhombus together.
5. **Trapezium:** one pair of parallel sides.
6. **Kite:** two pairs of adjacent equal sides; one diagonal bisects the other at right angles.
7. **Mid-point theorem:** segment joining the mid-points of two sides of a triangle is parallel to the third side and half of it.

**Rules.** A quadrilateral is a parallelogram if (any one): both pairs of opposite sides equal; both pairs of opposite angles equal; diagonals bisect each other; one pair of opposite sides equal and parallel.

**Worked example.** One angle of a parallelogram is 70°. Adjacent angles are supplementary → 110°; opposite angles equal → angles are 70°, 110°, 70°, 110°.

**Common errors**
- Saying diagonals of a parallelogram are equal (only for a rectangle).
- Saying diagonals of a rectangle are perpendicular (only for a rhombus/square).

> **🧠 Mnemonic — Diagonal properties**
> **Rectangle = Equal, Rhombus = Right-angle**
> Rectangle — diagonals Equal
> Rhombus — diagonals cross at Right angles
> Square — both
> *Why it sticks:* R-E for rectangle, R-R for rhombus; a square inherits both.

### 3.4 Circles

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points of the circle; the longest chord is the **diameter** (2r). A **tangent** touches the circle at exactly one point; a **secant** cuts it at two.

**Key facts**
1. Equal chords subtend equal angles at the centre, and conversely.
2. The perpendicular from the centre to a chord bisects the chord; the line from the centre to the mid-point of a chord is perpendicular to it.
3. Equal chords are equidistant from the centre.
4. The angle subtended by an arc at the centre is **twice** the angle it subtends at any point on the remaining circle.
5. Angles in the same segment are equal; the angle in a semicircle is 90°.
6. In a **cyclic quadrilateral**, opposite angles are supplementary; the exterior angle equals the interior opposite angle.
7. A tangent is perpendicular to the radius at the point of contact; tangents from an external point are equal in length.

**Worked example.** An arc subtends 80° at the centre. The angle at a point on the major arc = 80°/2 = 40°. In a cyclic quadrilateral ABCD, ∠A = 105° → ∠C = 75°.

**Common errors**
- Confusing "angle at the centre = 2 × angle at the circumference" and halving the wrong way.
- Assuming any quadrilateral inside a circle is cyclic unless all four vertices lie on the circle.

> **🧠 Mnemonic — Key circle theorems**
> **Centre Twice, Semicircle Ninety, Cyclic Opposites Hundred-eighty**
> Centre Twice — angle at centre = 2 × angle at circumference
> Semicircle Ninety — angle in a semicircle = 90°
> Cyclic Opposites 180 — opposite angles of cyclic quadrilateral sum to 180°
> *Why it sticks:* three numbers, 2, 90, 180, attached to three words.

### 3.5 Geometric constructions

**Definition.** A **geometric construction** draws a figure using only a **ruler (straightedge)** and **compasses** (plus a protractor where an angle is given).

**Key facts**
1. Standard constructions: bisector of a line segment (perpendicular bisector); bisector of an angle; perpendicular at a point on a line; perpendicular from a point outside a line; angles of 60°, 90°, 30°, 45°, 120° etc.
2. Triangles can be constructed given SSS, SAS, ASA, or RHS data, or given base, one base angle and the sum or difference of the other two sides.
3. Constructions of tangents to a circle from an external point use the semicircle (90°) property.
4. A line parallel to a given line through a given point can be drawn by copying a corresponding angle.

**Rules.** Write the **steps of construction** in order, leave the arcs visible, and give a short **justification** if asked.

**Worked example (steps).** Bisect ∠ABC: (1) With B as centre draw an arc cutting BA at P and BC at Q. (2) With P and Q as centres and the same radius (more than half PQ) draw arcs meeting at R. (3) Join BR. BR is the bisector.

**Common errors**
- Changing the compass radius between the two intersecting arcs.
- Erasing construction arcs, which examiners need to see.

### 3.6 Coordinate geometry

**Definition.** **Coordinate geometry** locates points on a plane using an ordered pair (x, y) measured from two perpendicular axes meeting at the origin (0, 0).

**Key facts**
1. The axes divide the plane into four quadrants: I (+, +), II (−, +), III (−, −), IV (+, −).
2. A point on the x-axis is (a, 0); on the y-axis is (0, b).
3. The abscissa is the x-coordinate; the ordinate is the y-coordinate.

**Rules**
- **Distance formula:** d = √[(x₂ − x₁)² + (y₂ − y₁)²]; distance of (x, y) from origin = √(x² + y²).
- **Section formula** (internal, ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
- **Mid-point** = ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** Distance between A(1, 2) and B(4, 6): √(9 + 16) = 5. Mid-point = (2.5, 4).

**Common errors**
- Writing (y, x) instead of (x, y).
- Forgetting the square root; or taking x₂ − x₁ with one sign and y₂ − y₁ with the opposite.

> **🧠 Mnemonic — Quadrant signs**
> **All Students Take Coffee**
> A — Quadrant I: All positive
> S — Quadrant II: Sine positive (x negative, y positive)
> T — Quadrant III: Tan positive (both negative)
> C — Quadrant IV: Cos positive (x positive, y negative)
> *Why it sticks:* read anticlockwise from the top right; the same chant tells which trigonometric ratio stays positive.

---

## Unit 4 — Mensuration

### 4.1 Perimeter and area of plane figures

**Definition.** **Perimeter** is the length of the boundary of a plane figure; **area** is the measure of the region enclosed, in square units.

**Key facts / Rules**

| Figure | Perimeter | Area |
|---|---|---|
| Rectangle (l, b) | 2(l + b) | l × b |
| Square (side a) | 4a | a² |
| Triangle (base b, height h) | sum of sides | ½ × b × h |
| Triangle (sides a, b, c) | a + b + c | √[s(s − a)(s − b)(s − c)], s = (a + b + c)/2 |
| Equilateral triangle (a) | 3a | (√3/4)a² |
| Parallelogram | 2(a + b) | base × height |
| Rhombus | 4a | ½ × d₁ × d₂ |
| Trapezium (parallel sides a, b; height h) | sum of sides | ½(a + b)h |
| Circle (r) | 2πr | πr² |
| Sector (angle θ) | 2r + (θ/360) × 2πr | (θ/360) × πr² |

**Worked example.** Triangle with sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².

**Common errors**
- Mixing units (cm with m); use one unit throughout.
- Using the slant side instead of the perpendicular height.
- Confusing circumference (length) with area (square units).

### 4.2 Surface area and volume of solids

**Definition.** **Surface area** is the total area of the outer surface of a solid (square units); **volume** is the space it occupies (cubic units). **Curved (lateral) surface area** excludes the flat ends.

**Key facts / Rules**

| Solid | Curved/Lateral SA | Total SA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube (a) | 4a² | 6a² | a³ |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, slant l) | πrl | πr(r + l) | ⅓πr²h |
| Sphere (r) | — | 4πr² | (4/3)πr³ |
| Hemisphere (r) | 2πr² | 3πr² | (2/3)πr³ |

Slant height of a cone: l = √(r² + h²). 1 m³ = 1000 litres.

**Worked example.** A cylinder has r = 7 cm and h = 10 cm. Volume = (22/7) × 49 × 10 = 1540 cm³. Curved SA = 2 × (22/7) × 7 × 10 = 440 cm².

**Common errors**
- Using the height instead of the slant height in πrl.
- Forgetting the ⅓ in the cone's volume.
- Using the diameter as the radius.

> **🧠 Mnemonic — Volume formulas of round solids**
> **Cylinder: Pie-R-Square-H; Cone: one-third of Cylinder; Sphere: Four-thirds Pie R Cube**
> Cylinder — πr²h
> Cone — ⅓ πr²h (one-third of the cylinder on the same base and height)
> Sphere — (4/3)πr³
> *Why it sticks:* the cone is always exactly one-third of its matching cylinder.

---

## Unit 5 — Trigonometry

### 5.1 Trigonometric ratios

**Definition.** In a right triangle, for an acute angle θ: sin θ = opposite/hypotenuse; cos θ = adjacent/hypotenuse; tan θ = opposite/adjacent. The reciprocals are cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Values of standard angles:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

3. Complementary angles: sin(90° − θ) = cos θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.
4. sin θ and cos θ never exceed 1.

**Worked example.** In a right triangle with opposite 3 and hypotenuse 5: adjacent = 4 (Pythagoras); sin = 3/5, cos = 4/5, tan = 3/4.

**Common errors**
- Naming opposite and adjacent sides relative to the wrong angle.
- Treating sin(A + B) as sin A + sin B.

> **🧠 Mnemonic — Definitions of the three main ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a single chant gives all three ratios.

> **🧠 Mnemonic — sin values for 0°, 30°, 45°, 60°, 90°**
> **√0, √1, √2, √3, √4 all divided by 2**
> sin 0° = √0/2 = 0
> sin 30° = √1/2 = 1/2
> sin 45° = √2/2 = 1/√2
> sin 60° = √3/2
> sin 90° = √4/2 = 1
> *Why it sticks:* the numerators count 0 to 4 under a root; cos values are the same list read backwards.

### 5.2 Identities

**Definition.** A **trigonometric identity** is an equation true for every angle for which both sides are defined.

**Rules**
1. sin²θ + cos²θ = 1
2. 1 + tan²θ = sec²θ
3. 1 + cot²θ = cosec²θ

**Key facts.** Rearrangements: sin²θ = 1 − cos²θ; cos²θ = 1 − sin²θ; sec²θ − tan²θ = 1; cosec²θ − cot²θ = 1.

**Worked example.** Prove (1 − sin²θ) sec²θ = 1. LHS = cos²θ × (1/cos²θ) = 1 = RHS.

**Common errors**
- Writing sin²θ as sin θ².
- Cancelling terms across a sum, e.g. (sin θ + 1)/sin θ ≠ 1.
- Working on both sides at once; prove an identity by simplifying one side to the other.

> **🧠 Mnemonic — Three Pythagorean identities**
> **Start with 1 = sin² + cos²; divide by cos² for tan, by sin² for cot**
> Divide by cos²θ → tan²θ + 1 = sec²θ
> Divide by sin²θ → 1 + cot²θ = cosec²θ
> *Why it sticks:* you need to remember only one identity and a single dividing step.

### 5.3 Heights and distances

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object **above** the observer's eye. The **angle of depression** is measured downward from the horizontal to an object **below**.

**Key facts**
1. The angle of elevation of an object from a point equals the angle of depression of the observer from the object (alternate angles).
2. Draw a clear right-angled diagram and mark the given angle; the unknown height is usually the opposite side and the distance on the ground the adjacent side, so tan is used most often.

**Worked example.** From a point 20 m from the foot of a tower, the angle of elevation of the top is 45°. tan 45° = h/20 → h = 20 m. If the angle were 60°: h = 20√3 ≈ 34.6 m (√3 ≈ 1.73).

**Common errors**
- Measuring the angle of elevation from the vertical.
- Forgetting to add the observer's eye height.

---

## Unit 6 — Statistics and Probability

### 6.1 Data presentation

**Definition.** **Data** are collected facts or figures. **Raw data** is unorganised; a **frequency distribution** tabulates how often each value (or class interval) occurs.

**Key facts**
1. **Range** = highest − lowest value.
2. **Class interval** (e.g. 10–20); **class width** = upper limit − lower limit; **class mark** = (lower + upper)/2.
3. **Tally marks** group counts in fives.
4. **Cumulative frequency** is the running total of frequencies.
5. For inclusive classes (10–19, 20–29), convert to exclusive (9.5–19.5, …) before graphing.

**Worked example.** Marks 4, 6, 6, 7, 4, 6: frequency table: 4 → 2; 6 → 3; 7 → 1; total 6.

**Common errors**
- Missing a data item while tallying; check that Σf equals the number of observations.
- Class marks computed using wrong limits.

### 6.2 Measures of central tendency

**Definition.** A **measure of central tendency** is a single value representing the centre of data: **mean**, **median**, **mode**.

**Rules**
- **Mean** = Σx / n; grouped: Σfx / Σf (x = class mark).
- **Median:** middle value of ordered data (n odd: the ((n+1)/2)th; n even: average of the (n/2)th and (n/2 + 1)th). Grouped: l + [(n/2 − cf)/f] × h.
- **Mode:** most frequent value. Grouped: l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.
- Empirical relation: Mode = 3 Median − 2 Mean.

(l = lower limit of the median/modal class, cf = cumulative frequency before it, f = its frequency, h = class width, f₀ and f₂ = frequencies of the preceding and succeeding classes.)

**Worked example.** Data: 3, 5, 7, 9, 11. Mean = 35/5 = 7; median = 7. Data 2, 3, 3, 5, 7: median 3, mode 3, mean 4.

**Common errors**
- Not arranging the data in order before finding the median.
- Using the class limits instead of class marks for the grouped mean.
- Calling "no mode" a mode of zero.

> **🧠 Mnemonic — Three averages**
> **Mean = Mathematical average; Median = Middle; Mode = Most**
> Mean — add all and divide by the count
> Median — middle of ordered values
> Mode — most frequent value
> *Why it sticks:* M, M, M, with the second word of each telling the job.

### 6.3 Graphical representation

**Definition.** **Graphical representation** shows a frequency distribution visually.

**Key facts**
1. **Bar graph:** separate bars of equal width for categories; gaps between bars.
2. **Histogram:** adjacent rectangles for continuous classes; area is proportional to frequency. Unequal class widths require adjusting heights.
3. **Frequency polygon:** join the mid-points of tops of histogram bars (add zero-frequency classes at both ends).
4. **Ogive (cumulative frequency curve):** plot cumulative frequency against upper limits ("less than") or lower limits ("more than"). The median is read off where n/2 meets the curve.
5. **Pie chart:** central angle for a category = (value / total) × 360°.

**Worked example.** Of 200 students, 50 prefer cricket: angle = (50/200) × 360° = 90°.

**Common errors**
- Leaving gaps between histogram bars.
- Plotting ogive points at class mid-points rather than class limits.

### 6.4 Elementary probability

**Definition.** **Probability** of an event E: P(E) = (number of outcomes favourable to E) ÷ (total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(impossible event) = 0; P(sure event) = 1.
2. P(E) + P(not E) = 1.
3. Sample space of a die: {1, 2, 3, 4, 5, 6}; of a coin: {H, T}; of a standard pack of cards: 52 cards (26 red, 26 black, 4 suits of 13, 12 face cards).
4. The probabilities of all outcomes of an experiment add up to 1.

**Worked example.** A die is thrown once. P(prime) = {2, 3, 5} = 3/6 = 1/2. P(number greater than 4) = 2/6 = 1/3.

**Common errors**
- Giving a probability greater than 1 or negative.
- Counting outcomes that are not equally likely as if they were (e.g. "sum = 7" is likelier than "sum = 2" for two dice).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Chain of number sets (smallest to largest) | No Water Zips Quickly Round | N — Natural; W — Whole; Z — Integers (Zahlen); Q — Rational (Quotient); R — Real |
| 2 | Which operation on exponents | Multiply ADD, Divide SUBTRACT, Power MULTIPLY | aᵐ × aⁿ — add the exponents; aᵐ ÷ aⁿ — subtract the exponents; (aᵐ)ⁿ — multiply the exponents |
| 3 | Square of a binomial | First squared, Twice the Product, Last squared (FTL) | F — first term squared (a²); T — twice the product of the two terms (2ab); L — last term squared (b²) |
| 4 | Quadratic formula | "Minus b, plus or minus the root of b-square minus four a c, all over two a" | −b — minus b; ± — plus or minus; √(b² − 4ac) — root of b squared minus four a c; 2a — all over two a |
| 5 | Which base for which percentage | Profit-Loss on Cost, Discount on Marked | Profit % — base is cost price; Loss % — base is cost price; Discount % — base is marked price |
| 6 | Complementary vs supplementary | C comes before S, 90 before 180 | C — Complementary — 90° (Corner); S — Supplementary — 180° (Straight) |
| 7 | Congruence tests | Some Soldiers Salute; Ants Always Stay; Rare Heroes | SSS — Side-Side-Side; SAS — Side-Angle-Side; ASA — Angle-Side-Angle; AAS — Angle-Angle-Side; RHS — Right angle, Hypotenuse, Side |
| 8 | Diagonal properties | Rectangle = Equal, Rhombus = Right-angle | Rectangle — diagonals Equal; Rhombus — diagonals cross at Right angles; Square — both |
| 9 | Key circle theorems | Centre Twice, Semicircle Ninety, Cyclic Opposites Hundred-eighty | Centre Twice — angle at centre = 2 × angle at circumference; Semicircle Ninety — angle in a semicircle = 90°; Cyclic Opposites 180 — opposite angles of cyclic quadrilateral sum to 180° |
| 10 | Quadrant signs | All Students Take Coffee | A — Quadrant I: All positive; S — Quadrant II: Sine positive (x negative, y positive); T — Quadrant III: Tan positive (both negative); C — Quadrant IV: Cos positive (x positive, y negative) |
| 11 | Volume formulas of round solids | Cylinder: Pie-R-Square-H; Cone: one-third of Cylinder; Sphere: Four-thirds Pie R Cube | Cylinder — πr²h; Cone — ⅓ πr²h (one-third of the cylinder on the same base and height); Sphere — (4/3)πr³ |
| 12 | Definitions of the three main ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 13 | sin values for 0°, 30°, 45°, 60°, 90° | √0, √1, √2, √3, √4 all divided by 2 | sin 0° = √0/2 = 0; sin 30° = √1/2 = 1/2; sin 45° = √2/2 = 1/√2; sin 60° = √3/2; sin 90° = √4/2 = 1 |
| 14 | Three Pythagorean identities | Start with 1 = sin² + cos²; divide by cos² for tan, by sin² for cot | Divide by cos²θ → tan²θ + 1 = sec²θ; Divide by sin²θ → 1 + cot²θ = cosec²θ |
| 15 | Three averages | Mean = Mathematical average; Median = Middle; Mode = Most | Mean — add all and divide by the count; Median — middle of ordered values; Mode — most frequent value |

---

## Sources

- Mathematics (211): NIOS Secondary Course self-learning material (Books 1 and 2), NIOS.
- NCERT Mathematics, Classes IX and X (for standard theorem statements and identities).
- Parent syllabus: `../NIOS_Class-10.md` §3.1. Module scope reconstructed; see the ⚠️ note under How to use.
