---
notes_for: school|CG|Class-10
board: CGBSE
level: Class 10 (Secondary / Board)
subject: Mathematics (code 100)
textbook: CGBSE / SCERT Chhattisgarh Class 10 Mathematics (state series), Chhattisgarh Textbook Corporation
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-07
---

# CGBSE Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../CG_Class-10.md` · Textbook: CGBSE / SCERT Chhattisgarh Class 10 Mathematics (state series)*

## How to use these notes

The headings follow the eight units of the CGBSE blueprint (75 marks theory: Algebra 20, Co-ordinate Geometry 8, Commercial Mathematics 7, Trigonometry 10, Geometry 12, Proof 4, Mensuration 8, Statistics 6). Each sub-topic named in the syllabus has its own heading with definition, facts, rules, a worked example, common errors and (where there is something to memorise) a 🧠 mnemonic. All mnemonics are collected at the end.

> ⚠️ Unverified — the syllabus file lists chapters and sub-topics but not the textbook's chapter-by-chapter section titles. Content below is standard Class 10 textbook-level mathematics; where the Chhattisgarh state textbook may use a different method or notation (e.g. for Commercial Mathematics) this is flagged.

---

## Unit 1 — Algebra (Polynomials; Linear Equations in Two Variables; Quadratic Equations in One Variable; Arithmetic Progression; Ratio and Proportion)

### 1.1 Zeroes and coefficients of polynomials

**Definition.** A **polynomial** in x is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with whole-number powers. A **zero** of p(x) is a value k with p(k) = 0; geometrically it is where the graph of y = p(x) meets the x-axis.

**Key facts**
1. Degree 1 = linear, 2 = quadratic, 3 = cubic.
2. A polynomial of degree n has at most n zeroes.
3. A quadratic's graph is a parabola: opens upward if a > 0, downward if a < 0.

**Rules** For ax² + bx + c with zeroes α, β:
- α + β = −b/a
- αβ = c/a
- Quadratic from zeroes: x² − (α+β)x + αβ.
For ax³ + bx² + cx + d with zeroes α, β, γ: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a.

**Worked example.** Find a quadratic whose zeroes sum to 3 and product is −10.
x² − 3x − 10 (taking a = 1). Check: (x − 5)(x + 2) gives zeroes 5 and −2, sum 3, product −10 ✓.

**Common errors**
- Writing sum of zeroes as b/a (the sign is negative).
- Forgetting that the quadratic from given zeroes is determined only up to a constant multiple k.

> **🧠 Mnemonic — sum and product of zeroes**
> **"Sum = minus-b-by-a, Product = c-by-a"**
> S — Sum of zeroes = −b/a
> P — Product of zeroes = c/a
> *Why it sticks:* "Sum is negative-minded" — the sum alone carries the minus sign.

### 1.2 Division algorithm

**Definition.** For polynomials p(x) and g(x) ≠ 0, there exist unique q(x) and r(x) such that **p(x) = g(x) · q(x) + r(x)**, where r(x) = 0 or deg r < deg g.

**Key facts**
1. p(x) is the dividend, g(x) the divisor, q(x) the quotient, r(x) the remainder.
2. If r(x) = 0, g(x) is a factor of p(x).

**Rules** Steps: arrange both in descending powers; divide the leading term of the dividend by the leading term of the divisor; multiply and subtract; repeat until the degree of the remainder is below that of the divisor.

**Worked example.** Divide x³ − 3x² + 5x − 3 by x² − 2.
x³ ÷ x² = x → subtract x³ − 2x: remainder −3x² + 7x − 3. −3x² ÷ x² = −3 → subtract −3x² + 6: remainder 7x − 9.
So quotient x − 3, remainder 7x − 9. Check: (x² − 2)(x − 3) + 7x − 9 = x³ − 3x² − 2x + 6 + 7x − 9 = x³ − 3x² + 5x − 3 ✓.

**Common errors**
- Not inserting a zero-coefficient term for a missing power (e.g. x³ + 1 needs 0x² + 0x).
- Subtracting only the first term of the product, not all terms.

### 1.3 Pair of linear equations by substitution, elimination and cross-multiplication

**Definition.** A **pair of linear equations in two variables** is a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. A solution is an (x, y) satisfying both.

**Key facts**
1. Substitution: express one variable from one equation, substitute in the other.
2. Elimination: multiply equations to equalise a coefficient, add/subtract.
3. Cross-multiplication: x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁), valid when a₁b₂ − a₂b₁ ≠ 0.

**Worked example.** Solve 2x + 3y = 13 and 5x − 2y = 4.
Elimination: ×2 and ×3 → 4x + 6y = 26 and 15x − 6y = 12. Add: 19x = 38, x = 2. Then 4 + 3y = 13, y = 3. Check in 5x − 2y: 10 − 6 = 4 ✓.
Cross-multiplication (written as 2x+3y−13=0, 5x−2y−4=0): x/(3·(−4) − (−2)(−13)) = x/(−12 − 26) = x/−38; y/((−13)(5) − (−4)(2)) = y/(−65 + 8) = y/−57; 1/(2(−2) − 5·3) = 1/−19. So x = 38/19 = 2, y = 57/19 = 3 ✓.

**Common errors**
- Not moving the constant to the same side (c on the left, = 0) before cross-multiplying.
- Sign slips when subtracting equations.
- Giving only x and forgetting to find y.

> **🧠 Mnemonic — cross-multiplication pattern**
> **"x = b-c-cross, y = c-a-cross, 1 = a-b-cross"**
> x — denominator b₁c₂ − b₂c₁
> y — denominator c₁a₂ − c₂a₁
> 1 — denominator a₁b₂ − a₂b₁
> *Why it sticks:* the letters rotate a→b→c→a, so each denominator starts with the next letter.

### 1.4 Graphical method of solving a pair of linear equations

**Definition.** Each linear equation graphs as a straight line; the **solution** of the pair is the point where the lines intersect.

**Key facts**
1. Two points fix a line; take three to check.
2. Intersecting lines: one solution. Parallel lines: no solution. Coincident lines: infinitely many.

**Worked example.** x + y = 5 and x − y = 1. Points for the first: (0,5), (5,0), (2,3). For the second: (0,−1), (1,0), (3,2). Lines meet at (3, 2), which satisfies both (3+2 = 5, 3−2 = 1).

**Common errors**
- Unequal scales on the two axes.
- Reading an approximate intersection instead of checking algebraically.

### 1.5 Consistency of a pair of linear equations

**Definition.** A pair is **consistent** if it has at least one solution, **inconsistent** if it has none.

**Rules**
| Condition | Lines | Solutions | Type |
|---|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersect | exactly one | consistent |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many | consistent (dependent) |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none | inconsistent |

**Worked example.** For 3x + 2y = 5 and 6x + 4y = 12: 3/6 = 2/4 = 1/2 but 5/12 ≠ 1/2, so parallel, no solution.

**Common errors**
- Comparing a₁/b₁ with a₂/b₂ instead of a₁/a₂ with b₁/b₂.
- Forgetting that the c-ratio must be compared once the first two ratios are equal.

> **🧠 Mnemonic — consistency conditions**
> **"Different = One, All-same = Many, Two-same-one-different = None"**
> Different ratios (a/a ≠ b/b) — one solution
> All three ratios equal — infinitely many
> First two equal, c different — no solution
> *Why it sticks:* the more ratios agree, the more solutions you get — until the c ratio breaks it.

### 1.6 Solution of quadratic equations by factorisation and formula

**Definition.** A **quadratic equation** is ax² + bx + c = 0 with a ≠ 0. Its roots are the values of x that satisfy it.

**Key facts**
1. At most two real roots.
2. Factorisation: split the middle term bx into two terms whose product is ac and sum b.
3. Quadratic formula: **x = (−b ± √(b² − 4ac)) / 2a**.

**Worked example.** Solve 2x² − 7x + 3 = 0.
Factorisation: ac = 6, need sum −7: −6 and −1. 2x² − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3). Roots x = 1/2, 3.
Formula: D = 49 − 24 = 25, x = (7 ± 5)/4 = 3 or 1/2 ✓.

**Common errors**
- Dividing both sides by x (losing the root x = 0).
- Writing −b² for (−b)² under the root.
- Writing only the "+" root.

> **🧠 Mnemonic — quadratic formula song**
> **"x equals minus b, plus or minus the square root, of b-squared minus four-a-c, all over two-a"**
> *Why it sticks:* chant it to a simple tune; the rhythm carries every symbol in order.

### 1.7 Nature of roots using the discriminant

**Definition.** The **discriminant** is D = b² − 4ac; it decides the nature of the roots without solving.

**Rules**
- D > 0: two distinct real roots.
- D = 0: two equal real roots, x = −b/2a.
- D < 0: no real roots.

**Worked example.** Find k so that kx² − 6x + 1 = 0 has equal roots. D = 36 − 4k = 0 → k = 9.

**Common errors**
- Treating D < 0 as "no roots at all" — the roots are not real (complex), not absent.
- Forgetting k ≠ 0 when the equation must stay quadratic.

> **🧠 Mnemonic — discriminant outcomes**
> **"Positive Two, Zero One, Negative None"**
> D > 0 — two real roots
> D = 0 — one repeated root
> D < 0 — no real root
> *Why it sticks:* the sign of D gives the count straight away.

### 1.8 nth term and sum of an AP

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term after the first is obtained by adding a fixed number, the **common difference d**.

**Rules** (a = first term, n = number of terms, l = last term)
- nth term: **aₙ = a + (n − 1)d**
- Sum of n terms: **Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)**
- aₙ = Sₙ − Sₙ₋₁; d = a₂ − a₁
- Three terms in AP: a − d, a, a + d.

**Worked example.** Find the sum of the first 20 terms of 3, 7, 11, … Here a = 3, d = 4. S₂₀ = 20/2 [6 + 19·4] = 10 × 82 = 820.
Which term is 99? 99 = 3 + (n − 1)4 → n − 1 = 24 → n = 25.

**Common errors**
- Using n instead of (n − 1) in aₙ.
- Taking d as a₁ − a₂ (wrong sign).
- Assuming a non-integer n is acceptable — n must be a positive integer.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d"**
> aₙ = a + (n − 1)d
> Sₙ = half-n of (first + last)
> *Why it sticks:* the sum formula is "average times count" — the average of an AP is (first + last)/2.

### 1.9 Ratio and proportion with applications

**Definition.** A **ratio** a : b compares two quantities of the same kind. A **proportion** states that two ratios are equal: a : b = c : d, written a : b :: c : d.

**Rules**
- In a proportion, product of extremes = product of means: ad = bc.
- Componendo: (a+b)/b = (c+d)/d. Dividendo: (a−b)/b = (c−d)/d. Componendo-dividendo: (a+b)/(a−b) = (c+d)/(c−d).
- Continued proportion: a : b = b : c means b² = ac (b is the mean proportional).
- Direct variation: y/x constant; inverse variation: xy constant.

**Worked example.** If a : b = 3 : 4, find (2a + 3b) : (3a + 2b). Put a = 3k, b = 4k: (6k + 12k) : (9k + 8k) = 18 : 17.
Mean proportional of 4 and 9: √36 = 6.

**Common errors**
- Adding the same number to both terms of a ratio (this changes the ratio; multiply instead).
- Mixing units (cm and m) before forming the ratio.

> **🧠 Mnemonic — componendo and dividendo**
> **"Add-over-second, Subtract-over-second, Add-over-Subtract"**
> Componendo — (a + b)/b = (c + d)/d
> Dividendo — (a − b)/b = (c − d)/d
> Both together — (a + b)/(a − b) = (c + d)/(c − d)
> *Why it sticks:* "Com-" adds, "Div-" subtracts, and the two together give the add-over-subtract ratio.

---

## Unit 2 — Co-ordinate Geometry (Co-ordinate Geometry; Graph)

### 2.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ.

**Rules**
- **PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]**
- Distance of P(x, y) from the origin: √(x² + y²).
- Collinear points: sum of two distances equals the third. Isosceles: two equal sides. Right triangle: Pythagoras holds. Parallelogram: diagonals bisect (equal midpoints). Rectangle: parallelogram with equal diagonals.

**Worked example.** Distance between A(2, 3) and B(6, 6): √(16 + 9) = 5.
Is (1, 5), (2, 3), (−2, −11) collinear? AB = √(1 + 4) = √5; BC = √(16 + 196) = √212; AC = √(9 + 256) = √265. No two add up to the third, so not collinear.

**Common errors**
- Forgetting the square root.
- Mixing x-difference of one point with y-difference of the other (keep order consistent).

> **🧠 Mnemonic — distance formula**
> **"Square the run, square the rise, add, root"**
> Run — difference in x
> Rise — difference in y
> Add the squares and take the square root.
> *Why it sticks:* it is Pythagoras on the right triangle formed by the run and rise.

### 2.2 Section formula

**Definition.** A point P divides the segment joining A(x₁, y₁) and B(x₂, y₂) **internally in the ratio m : n** if P lies between A and B with AP : PB = m : n.

**Rules**
- **P = ( (m x₂ + n x₁)/(m + n) , (m y₂ + n y₁)/(m + n) )**
- External division: replace n by −n (denominator m − n).
- Ratio in which the x-axis divides AB: y-coordinate zero.

**Worked example.** Find the point dividing A(1, 7) and B(6, −3) internally 2 : 3. x = (2·6 + 3·1)/5 = 3; y = (2·(−3) + 3·7)/5 = 15/5 = 3. P = (3, 3).
Centroid of triangle: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).

**Common errors**
- Swapping m and n: m multiplies the far point's coordinate (the second point).
- Using the formula for a ratio expressed as a fraction without converting it to m : n.

> **🧠 Mnemonic — section formula crossing**
> **"m goes with the far end"**
> m — multiplies the coordinates of B (the second point)
> n — multiplies the coordinates of A (the first point)
> Divide by m + n.
> *Why it sticks:* the nearer the point P is to B, the larger m is, so B must carry more weight.

### 2.3 Midpoint

**Definition.** The **midpoint** of AB is the point dividing it in the ratio 1 : 1.

**Rules**
- **M = ((x₁ + x₂)/2, (y₁ + y₂)/2)**

**Worked example.** Midpoint of (−2, 8) and (6, −4) is (2, 2). If the midpoint of AB is (1, 2) and A = (−3, 4), then B = (2·1 + 3, 2·2 − 4) = (5, 0).

**Common errors**
- Dividing by 2 only one of the coordinates.
- Finding B by simply subtracting midpoint coordinates (use B = 2M − A).

### 2.4 Area of a triangle

**Definition.** The area of the triangle with vertices A(x₁, y₁), B(x₂, y₂), C(x₃, y₃) is given by the coordinate formula (the determinant form).

**Rules**
- **Area = ½ | x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂) |**
- Area = 0 ⇔ the three points are collinear.

**Worked example.** A(1, 1), B(4, 5), C(7, 2): ½ |1(5 − 2) + 4(2 − 1) + 7(1 − 5)| = ½ |3 + 4 − 28| = ½ × 21 = 10.5 square units.
For what k are (1, 2), (3, k), (5, 6) collinear? 1(k − 6) + 3(6 − 2) + 5(2 − k) = 0 → k − 6 + 12 + 10 − 5k = 0 → k = 4.

**Common errors**
- Dropping the modulus and reporting a negative area.
- Forgetting the ½.

> **🧠 Mnemonic — area of triangle cyclic pattern**
> **"x one times y-two-minus-y-three, then rotate"**
> x₁(y₂ − y₃)
> x₂(y₃ − y₁)
> x₃(y₁ − y₂)
> *Why it sticks:* the subscripts cycle 1→2→3→1, so you never need to look at the formula again.

### 2.5 Plotting and interpreting graphs

**Definition.** The **Cartesian plane** is formed by the x-axis and y-axis meeting at the origin O(0, 0), dividing the plane into four quadrants. A **graph** shows the relation between two quantities.

**Key facts**
1. Quadrant I (+,+); II (−,+); III (−,−); IV (+,−).
2. A point on the x-axis has y = 0; on the y-axis x = 0.
3. A linear relation y = mx + c graphs as a straight line; a quadratic y = ax² + bx + c as a parabola.
4. For time-distance graphs, the slope represents speed.

**Rules** To plot: make a table of values, choose a convenient scale, mark points, join by a ruler (line) or a smooth curve (parabola). To read: draw perpendiculars from the point to the axes.

**Worked example.** Plot y = x² − 4 for x = −3 … 3: points (−3, 5), (−2, 0), (−1, −3), (0, −4), (1, −3), (2, 0), (3, 5). Zeroes read from the graph: x = ±2.

**Common errors**
- Plotting (y, x) instead of (x, y).
- Joining parabola points with straight segments.

> **🧠 Mnemonic — quadrant signs**
> **"All Students Take Chai" (reading anticlockwise from Quadrant I)**
> A — I: all positive (+,+)
> S — II: x negative, y positive (−,+)
> T — III: both negative (−,−)
> C — IV: x positive, y negative (+,−)
> *Why it sticks:* a standard sign-memory sentence run anticlockwise around the origin.

---

## Unit 3 — Commercial Mathematics (Banking and Taxation)

> ⚠️ Unverified — this unit is peculiar to the Chhattisgarh state textbook. The syllabus names the topics only; the formulas below are the standard ones used in Indian banking and GST arithmetic. Check the textbook for the state's exact method (e.g. quarterly compounding in recurring deposits) and current GST slab examples.

### 3.1 Savings and recurring deposit accounts

**Definition.** A **savings account** is a bank account that accepts deposits and withdrawals and pays interest on the balance. A **recurring deposit (RD)** is a scheme in which a fixed sum is deposited every month for a fixed period and the maturity amount is paid at the end.

**Key facts**
1. Principal in RD = monthly instalment × number of months deposited.
2. Interest in an RD is calculated on the balance of each instalment for the months it stays in the bank.
3. In savings accounts, interest is commonly computed on the minimum balance between the 10th and the last day of each month (traditional textbook convention).

**Rules** (simple-interest RD; P = monthly instalment, n = months, r = % per annum)
- **Interest = P × n(n + 1)/2 × r/(12 × 100)**
- **Maturity value = P × n + Interest**

**Worked example.** Monthly RD ₹500 for 12 months at 8% p.a.
Interest = 500 × (12 × 13/2) × 8/1200 = 500 × 78 × 8/1200 = ₹260. Maturity = 6000 + 260 = ₹6,260.

**Common errors**
- Applying the full period (n months) to every instalment; the k-th deposit earns for (n − k + 1) months.
- Not dividing by 12 to convert a yearly rate into a monthly one.

> **🧠 Mnemonic — RD interest**
> **"Pee, n-n-plus-one-by-two, r by twelve-hundred"**
> P — monthly instalment
> n(n+1)/2 — sum of months over all instalments
> r/1200 — rate for one month
> *Why it sticks:* the "n(n+1)/2" is the same triangular sum as 1 + 2 + … + n.

### 3.2 Interest computation

**Definition.** **Interest** is the money paid for using money. **Simple interest (SI)** is calculated on the original principal only; **compound interest (CI)** on the principal plus interest already earned.

**Rules**
- **SI = P r t / 100** (t in years); Amount A = P + SI.
- **A = P (1 + r/100)ⁿ** (annual compounding); CI = A − P.
- Half-yearly: rate r/2, periods 2n.

**Worked example.** ₹10,000 for 2 years at 10% p.a.: SI = 10000 × 10 × 2/100 = ₹2,000. CI: A = 10000 × (1.1)² = ₹12,100, so CI = ₹2,100.

**Common errors**
- Using t in months without converting.
- Reporting A as the CI.

> **🧠 Mnemonic — simple interest**
> **"PRT over hundred"**
> P — principal
> R — rate per cent per annum
> T — time in years
> *Why it sticks:* three letters spell "PRT", and the 100 is the "per cent".

### 3.3 Income tax and GST

**Definition.** **Income tax** is a direct tax levied on a person's taxable income. **GST (Goods and Services Tax)** is an indirect tax charged on the supply of goods and services, collected at each stage and passed on to the final consumer.

**Key facts**
1. Taxable income = gross income − permitted deductions/exemptions.
2. Tax is computed on slabs: the rate rises with income band. The slab rates change with the Union Budget; use the figures given in the question.
3. GST has 4 main slab rates in the older system (5%, 12%, 18%, 28%); the structure has been revised by the GST Council, so use the rate stated in the problem.
4. For an intra-state sale, GST splits equally into **CGST** (Centre) and **SGST** (State); for inter-state sale it is **IGST**.

**Rules**
- GST amount = price × rate/100; bill value = price + GST.
- CGST = SGST = GST/2.
- Input tax credit: tax payable = output GST − input GST.

**Worked example.** A shopkeeper sells an item with marked price ₹2,000 at 18% GST. GST = ₹360; CGST = ₹180, SGST = ₹180; customer pays ₹2,360.
Input credit: if he bought stock with ₹1,200 base and paid 18% (₹216), and sells it for ₹2,000 with GST ₹360, he deposits 360 − 216 = ₹144.

**Common errors**
- Charging GST on the price that already includes GST.
- Adding CGST and SGST each at the full rate.
- Applying one slab rate to the entire income instead of band by band.

> **🧠 Mnemonic — types of GST**
> **"C-S-I: Centre, State, Inter-state"**
> C — CGST (Central, intra-state share)
> S — SGST (State, intra-state share)
> I — IGST (Integrated, inter-state)
> *Why it sticks:* inside a state two halves (C + S); across states one whole (I).

### 3.4 Bills and invoices

**Definition.** A **bill (invoice)** is a document issued by a seller listing goods sold, quantity, price, discount, taxes and the total payable.

**Key facts**
1. Net price = marked price − discount.
2. GST is levied on the discounted (taxable) value.
3. A GST invoice shows GSTIN, HSN code, taxable value, CGST/SGST/IGST and total.

**Rules**
- Discount = marked price × d/100; selling price = MP − discount.
- Taxable value × (1 + GST rate/100) = invoice total.

**Worked example.** A pair of shoes marked ₹1,500, discount 20%, GST 12%. Discount = ₹300; taxable value ₹1,200; GST = ₹144; bill = ₹1,344.

**Common errors**
- Calculating GST on the marked price rather than the price after discount.
- Failing to total the bill by adding every line.

---

## Unit 4 — Trigonometry (Trigonometric Equations and Identities; Height & Distance — Trigonometrical Applications)

### 4.1 Ratios and identities

**Definition.** In a right triangle with acute angle θ: sin θ = perpendicular/hypotenuse, cos θ = base/hypotenuse, tan θ = perpendicular/base; cosec, sec, cot are their reciprocals.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Rules (identities)**
- **sin²θ + cos²θ = 1**
- **1 + tan²θ = sec²θ**
- **1 + cot²θ = cosec²θ**

**Worked example.** Prove (1 − sin²θ) sec²θ = 1. Left side: cos²θ × (1/cos²θ) = 1 ✓.
If sin θ = 3/5, cos θ = 4/5 and tan θ = 3/4 (3-4-5 triangle).

**Common errors**
- Writing sin²θ as sin θ².
- Treating sin(A + B) as sin A + sin B.
- Writing cosec as 1/cos instead of 1/sin.

> **🧠 Mnemonic — three basic ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard, widely used chant.

> **🧠 Mnemonic — standard values of sin**
> **"0, 1, 2, 3, 4 under root, divided by 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos is the same list read backwards.
> *Why it sticks:* the numbers 0 to 4 are the only things to remember.

### 4.2 Complementary angles

**Definition.** Two angles are **complementary** if they sum to 90°. The trigonometric ratios of θ and (90° − θ) are related.

**Rules**
- sin(90° − θ) = cos θ; cos(90° − θ) = sin θ
- tan(90° − θ) = cot θ; cot(90° − θ) = tan θ
- sec(90° − θ) = cosec θ; cosec(90° − θ) = sec θ

**Worked example.** Evaluate sin 25° / cos 65°: cos 65° = sin 25°, so the value is 1.
Evaluate tan 10° · tan 80°: tan 80° = cot 10°, product = 1.

**Common errors**
- Applying the rule to angles that do not sum to 90°.
- Forgetting that tan and cot are co-functions, as are sec and cosec.

> **🧠 Mnemonic — co-function pairs**
> **"Sin-Cos, Tan-Cot, Sec-Cosec swap at 90 minus"**
> Sine ↔ Cosine
> Tangent ↔ Cotangent
> Secant ↔ Cosecant
> *Why it sticks:* the "co-" in cosine, cotangent, cosecant literally means "complement's".

### 4.3 Angles of elevation and depression

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object **above** the observer's eye level. The **angle of depression** is the angle between the horizontal and the line of sight to an object **below**.

**Key facts**
1. Both angles are measured from the **horizontal**, never the vertical.
2. The angle of elevation of the observer from the object equals the angle of depression of the object from the observer (alternate angles).
3. Line of sight is the straight line from the eye to the object.

**Worked example.** From a point 30 m from the foot of a tower the angle of elevation of its top is 45°. tan 45° = height/30 → height = 30 m.

**Common errors**
- Measuring the angle from the vertical.
- Forgetting to add the observer's height.

### 4.4 Heights and distances

**Definition.** **Heights and distances** is the application of the trigonometric ratios of right triangles to find unknown heights, lengths and distances.

**Rules**
1. Draw a clear figure; mark the right angle, given angles and lengths.
2. Choose the ratio linking the known and unknown sides.
3. Use tan θ for height and horizontal distance; sin θ or cos θ when the hypotenuse (a rope, ladder, slope) is involved.
4. For two observations: set up two equations in the same unknown.

**Worked example.** A 20 m ladder leans on a wall making 60° with the ground. Height reached = 20 sin 60° = 10√3 ≈ 17.3 m; foot of the ladder from the wall = 20 cos 60° = 10 m.
Two-angle problem: from a point the angle of elevation of the top of a tower is 30°; after walking 20 m closer it is 60°. Let height h, original distance d: h = d tan 30°, h = (d − 20) tan 60°. So d/√3 = √3 (d − 20) → d = 3d − 60 → d = 30, h = 30/√3 = 10√3 m.

**Common errors**
- Using sin where the data fit tan.
- Using degrees mode inconsistently or using approximate decimals too early.
- Forgetting to subtract (not add) the distance moved when walking toward the object.

> **🧠 Mnemonic — which ratio to use**
> **"Height and base? Tan. Rope involved? Sin or Cos."**
> Tan — opposite and adjacent (height and distance)
> Sin — opposite and hypotenuse
> Cos — adjacent and hypotenuse
> *Why it sticks:* ask what two sides the problem mentions, then use the matching ratio.

---

## Unit 5 — Geometry (Similarity in Geometrical Shapes; Circles and Tangents; Geometrical Constructions)

### 5.1 Criteria for similarity of triangles

**Definition.** Two triangles are **similar** if their corresponding angles are equal and their corresponding sides are in the same ratio. Symbol: △ABC ~ △DEF.

**Key facts**
1. **AAA** (or AA): two angles equal ⇒ similar.
2. **SSS**: all three side-ratios equal.
3. **SAS**: one angle equal and the sides including it in proportion.
4. Congruent figures are similar; similar figures need not be congruent.

**Worked example.** In △ABC and △PQR, AB/PQ = BC/QR = 3/2 ⇒ △ABC ~ △PQR by SSS. If AB = 6 and PQ = 4, then AC : PR is also 3 : 2, so PR = 10 when AC = 15.

**Common errors**
- Matching sides in the wrong order (the letters must correspond).
- Using SSA (not a valid criterion).
- Applying SAS with an angle that is not the included angle.

> **🧠 Mnemonic — similarity criteria**
> **"AA, SSS, SAS — and never SSA"**
> AA — two angles equal
> SSS — three sides proportional
> SAS — one included angle equal, two sides proportional
> *Why it sticks:* the rude three-letter combination SSA is the forbidden one.

### 5.2 Areas of similar triangles

**Definition.** The ratio of the areas of two similar triangles equals the square of the ratio of their corresponding sides.

**Rules**
- **Area(△ABC) / Area(△DEF) = (AB/DE)² = (BC/EF)² = (AC/DF)²**
- Also equals the square of the ratio of corresponding altitudes, medians or perimeters.

**Worked example.** Two similar triangles have areas 81 cm² and 49 cm². The ratio of sides = √(81/49) = 9/7. If the larger has side 18 cm the smaller's corresponding side is 14 cm.

**Common errors**
- Equating the area ratio with the side ratio rather than its square.
- Squaring a ratio of non-corresponding sides.

### 5.3 Basic Proportionality Theorem

**Definition.** **Basic Proportionality Theorem (BPT / Thales' theorem):** if a line is drawn parallel to one side of a triangle intersecting the other two sides, it divides those sides in the same ratio.

**Rules**
- In △ABC, DE ∥ BC, D on AB, E on AC: **AD/DB = AE/EC**.
- **Converse:** if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.
- Also AD/AB = AE/AC.

**Worked example.** DE ∥ BC, AD = 3, DB = 5, AE = 4.5. Then AE/EC = 3/5 → EC = 7.5.

**Common errors**
- Using AD/AB = AE/EC (mixing part and whole).
- Applying the theorem without verifying that the line is parallel.

### 5.4 Pythagoras theorem and its converse

**Definition.** **Pythagoras theorem:** in a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides. **Converse:** if in a triangle the square of one side equals the sum of the squares of the other two, the angle opposite the first side is a right angle.

**Rules**
- **c² = a² + b²** (c hypotenuse).
- Standard triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).
- For an equilateral triangle of side a: altitude = (√3/2) a.

**Worked example.** Is a triangle with sides 7, 24, 25 right-angled? 7² + 24² = 49 + 576 = 625 = 25² — yes, right angle opposite the side 25.

**Common errors**
- Applying the theorem to a non-right triangle.
- Adding the sides instead of the squares.
- Taking the longest side as one of the legs.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> (3,4,5), (5,12,13), (8,15,17), (7,24,25) — and their multiples.
> *Why it sticks:* repeat them as a sequence; each multiple like 6-8-10 comes free.

### 5.5 Tangent properties

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, the **point of contact**. A **secant** meets it at two points.

**Key facts**
1. The tangent at any point is **perpendicular to the radius** through the point of contact.
2. A tangent is the limiting position of a secant as the two points merge.
3. The length of a tangent from a point is the distance from that point to the point of contact.
4. A circle has infinitely many tangents, one at each point.

**Worked example.** A tangent PT from P is 12 cm and the radius OT is 5 cm. OT ⊥ PT, so OP = √(12² + 5²) = 13 cm.

**Common errors**
- Treating the tangent as parallel to the radius.
- Forgetting the right angle when applying Pythagoras.

### 5.6 Number of tangents from an external point

**Definition.** From a point outside a circle exactly **two tangents** can be drawn, and their lengths are equal.

**Key facts**
1. From a point **on** the circle: exactly one tangent.
2. From a point **inside** the circle: none.
3. From an external point: two, of equal length.
4. The line from the centre to the external point bisects the angle between the tangents and is the perpendicular bisector of the chord of contact.

**Rules** If PA and PB are tangents from P to a circle with centre O: **PA = PB**, ∠APB + ∠AOB = 180°.

**Worked example.** Angle between two tangents from P is 70°. Then ∠AOB = 180° − 70° = 110°.

**Common errors**
- Claiming two tangents exist from a point on the circle.
- Using ∠AOB = ∠APB.

> **🧠 Mnemonic — tangents from a point**
> **"Inside None, On One, Outside Two"**
> Inside the circle — 0 tangents
> On the circle — 1 tangent
> Outside the circle — 2 tangents
> *Why it sticks:* the count rises as the point moves outward.

### 5.7 Constructions of tangents and similar triangles

**Definition.** A **construction** is a geometric drawing made with only an unmarked ruler and compasses.

**Key facts / steps**
1. *Tangent at a point P on a circle:* join OP, draw a perpendicular to OP at P.
2. *Tangents from an external point P:* join OP, bisect it at M, draw a circle with centre M and radius MO, cutting the given circle at A and B; PA and PB are the tangents.
3. *Triangle similar to a given △ABC with scale m/n:* draw base BX with an acute angle, mark the larger of m or n equal points on a ray BY, join and draw parallels (the usual ray-division method). If m/n < 1 the new triangle is smaller; if > 1 larger.

**Worked example.** Construct tangents from a point 7 cm from the centre of a circle of radius 3 cm. Draw OP = 7, bisect at M (3.5 cm), draw the circle centre M radius 3.5 cm to meet the circle at A and B; the tangent length PA = √(49 − 9) = √40 ≈ 6.3 cm (verify by measurement).

**Common errors**
- Dividing the ray into the wrong number of equal parts for the scale.
- Using the radius of the original circle for the bisector-circle.
- Erasing construction arcs (examiners expect to see them).

---

## Unit 6 — Proof of Mathematical Statements

> ⚠️ Unverified — the syllabus names this chapter but lists no sub-topics. The coverage below is the standard content of a mathematical-reasoning chapter at Class 10 level (statements, proof types, counter-examples); verify against the state textbook.

### 6.1 Proof of Mathematical Statements

**Definition.** A **mathematical statement** is a sentence that is either true or false, but not both. A **proof** is a logical argument showing that a statement follows from definitions, axioms and previously proved results.

**Key facts**
1. Statement types: **axiom/postulate** (accepted without proof), **theorem** (proved), **conjecture** (unproved claim), **corollary** (immediate consequence).
2. **Direct proof:** start from the hypothesis and reach the conclusion.
3. **Proof by contradiction:** assume the conclusion false and derive an absurdity — used for results like "√2 is irrational".
4. **Counter-example:** a single case that disproves a universal claim.
5. **Converse** of "if p then q" is "if q then p"; the converse of a true statement need not be true.

**Rules**
- To prove a universal claim, a general argument is needed — examples do not prove it.
- To disprove it, one counter-example suffices.

**Worked example.** Prove that the sum of two odd numbers is even. Let the numbers be 2m + 1 and 2n + 1. Sum = 2m + 2n + 2 = 2(m + n + 1), a multiple of 2 ✓.
Disprove: "every prime is odd" — counter-example 2.

**Common errors**
- Treating a few verified cases as a proof.
- Assuming the converse is automatically true.
- Beginning a contradiction proof without writing the negation correctly.

> **🧠 Mnemonic — ways to establish truth**
> **"D-C-C: Direct, Contradiction, Counter-example"**
> D — Direct proof from the hypothesis
> C — Contradiction: assume the opposite
> C — Counter-example: one case disproves "for all"
> *Why it sticks:* three C-and-D tools cover almost every Class 10 question.

---

## Unit 7 — Mensuration (Surface Area and Volume of Solids)

### 7.1 Surface area and volume of cylinder, cone, sphere and hemisphere

**Definition.** **Curved surface area (CSA)** is the area of the curved face only; **total surface area (TSA)** includes flat faces; **volume** is the space occupied.

**Rules** (r radius, h height, l slant height with l = √(r² + h²))

| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(l + r) | ⅓πr²h |
| Sphere | 4πr² | 4πr² | 4/3 πr³ |
| Hemisphere | 2πr² | 3πr² | ⅔πr³ |

**Worked example.** A cone has r = 7 cm, h = 24 cm. l = √(49 + 576) = 25. Volume = ⅓ × 22/7 × 49 × 24 = 1,232 cm³. CSA = 22/7 × 7 × 25 = 550 cm².

**Common errors**
- Using h instead of l in cone surface area.
- Using diameter as radius.
- Mixing units (cm and m).

> **🧠 Mnemonic — volume of cylinder, cone, sphere**
> **"1 : 2 : 3 — cone, hemisphere, cylinder"**
> A cone, hemisphere and cylinder of the same radius and height r have volumes in ratio 1 : 2 : 3.
> *Why it sticks:* ⅓πr³, ⅔πr³, πr³ — thirds, two-thirds, whole.

### 7.2 Frustum of a cone

**Definition.** A **frustum** is the part of a cone left when a smaller cone is cut off by a plane parallel to the base. R and r are the radii of the bottom and top circles, h the height, l the slant height.

**Rules**
- **l = √(h² + (R − r)²)**
- **Volume = ⅓πh(R² + Rr + r²)**
- **CSA = πl(R + r)**
- **TSA = πl(R + r) + πR² + πr²**

**Worked example.** R = 10, r = 4, h = 8 (cm). l = √(64 + 36) = 10. Volume = ⅓ π × 8 × (100 + 40 + 16) = 416π cm³. CSA = π × 10 × 14 = 140π cm².

**Common errors**
- Using R − r instead of R + r in CSA.
- Including the top circle in the TSA of an open bucket (a bucket is open at the top: omit πr² for the open face).

> **🧠 Mnemonic — frustum formulas**
> **"Volume: third pi h, R-squared, R-r, r-squared; Area: pi l, R plus r"**
> V = ⅓πh(R² + Rr + r²)
> CSA = πl(R + r)
> *Why it sticks:* the volume term has "Squares and the Product" and the area term "Plus".

### 7.3 Combinations of solids

**Definition.** A **combination of solids** is a single object made by joining two or more basic solids, e.g. a cone on a hemisphere (toy), a cylinder with hemispherical ends (capsule), a cylinder with a conical roof (tent).

**Rules**
- Volume of the whole = sum of the volumes of the parts.
- Surface area of the whole = sum of the **exposed** surfaces only (joined faces vanish).

**Worked example.** A toy: a cone (h = 12 cm) on a hemisphere, common radius 5 cm. Volume = ⅔π(125) + ⅓π(25)(12) = (250/3)π + 100π = (550/3)π cm³. Surface = hemisphere CSA 2π(25) + cone CSA π(5)(13) = 50π + 65π = 115π cm² (l = √(25 + 144) = 13).

**Common errors**
- Adding the TSA of both parts (counting the hidden joined face).
- Using the cone's slant height where the height is needed for volume.

### 7.4 Conversion of solids

**Definition.** **Conversion of solids** means melting or recasting a solid into another shape; the **volume stays the same** (no material is lost).

**Rules**
- Volume(old) = Volume(new) × number of pieces.
- Number of small objects = volume of large solid ÷ volume of one small object.
- Water flowing through a pipe: volume = π r² × length of flow.

**Worked example.** A metal sphere of radius 6 cm is melted into a cylinder of radius 4 cm. 4/3 π(216) = π(16)h → 288 = 16h → h = 18 cm.
Number of spherical balls of radius 1 cm from a sphere of radius 3 cm: 27.

**Common errors**
- Equating surface areas instead of volumes.
- Forgetting to convert units, e.g. litres to cm³ (1 L = 1000 cm³).

---

## Unit 8 — Statistics (Data Analytics)

### 8.1 Mean, median and mode of grouped data

**Definition.** The **mean** is the average, the **median** the middle value, the **mode** the most frequent value of a data set. For grouped data the frequencies are given against class intervals.

**Rules** (f frequency, x class mark = (upper + lower)/2, h class width)
- **Direct mean:** x̄ = Σfx / Σf
- **Assumed-mean:** x̄ = a + Σfd / Σf, d = x − a
- **Step-deviation:** x̄ = a + h × Σfu / Σf, u = (x − a)/h
- **Median** = l + [ (n/2 − cf)/f ] × h
- **Mode** = l + [ (f₁ − f₀)/(2f₁ − f₀ − f₂) ] × h
- **Empirical relation:** Mode = 3 Median − 2 Mean.
(l = lower limit of the median/modal class, cf = cumulative frequency before it, f = its frequency, f₀, f₂ = frequencies of the classes before and after the modal class.)

**Worked example.** Class 0–10, 10–20, 20–30 with f = 4, 6, 10. Class marks 5, 15, 25; Σf = 20; Σfx = 20 + 90 + 250 = 360; mean = 18.
Median: n/2 = 10; cf of 0–10 is 4, of 10–20 is 10 → median class is 10–20 (cf up to class = 4, f = 6): 10 + (10 − 4)/6 × 10 = 20.
Mode: modal class 20–30, f₁ = 10, f₀ = 6, f₂ = 0: 20 + (4/(20 − 6 − 0)) × 10 = 20 + 2.86 = 22.86.

**Common errors**
- Using the class limit instead of the class mark in the mean.
- Picking the median class by n/2 vs cumulative frequency incorrectly (take the first class whose cumulative frequency ≥ n/2).
- Using class intervals that are not continuous (convert 10–19, 20–29 to 9.5–19.5 etc. first).

> **🧠 Mnemonic — mean, median, mode**
> **"Mean is mean (average), Median is in the Middle, Mode is Most"**
> Mean — add all and divide
> Median — middle value
> Mode — most frequent value
> *Why it sticks:* each word starts with the same letters as its description.

> **🧠 Mnemonic — empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> Three medians less two means equals one mode.
> *Why it sticks:* "3 – 2" is easy to hold as the numbers 3 then 2.

### 8.2 Cumulative frequency and ogive

**Definition.** **Cumulative frequency (cf)** of a class is the sum of the frequencies of that class and all earlier ones. An **ogive** (cumulative frequency curve) is the graph of cumulative frequencies against class limits.

**Key facts**
1. **Less-than ogive:** plot (upper limit, cf of 'less than' that limit); rising curve.
2. **More-than ogive:** plot (lower limit, cf of 'more than' that limit); falling curve.
3. The two ogives intersect at the **median** (x-coordinate of the point of intersection).
4. Median is also read from a less-than ogive at cf = n/2.

**Worked example.** Frequencies 5, 8, 12, 5 for classes 0–10, 10–20, 20–30, 30–40. Less-than cf: 5, 13, 25, 30 at 10, 20, 30, 40 (plus (0, 0)). n/2 = 15: it lies between 13 (at 20) and 25 (at 30). The median is about 20 + (2/12) × 10 = 21.67.

**Common errors**
- Plotting cf against the class mark.
- Using the lower limit for a less-than ogive.
- Starting from the wrong zero point.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | sum and product of zeroes | "Sum = minus-b-by-a, Product = c-by-a" | S — Sum of zeroes = −b/a; P — Product of zeroes = c/a |
| 2 | cross-multiplication pattern | "x = b-c-cross, y = c-a-cross, 1 = a-b-cross" | x — denominator b₁c₂ − b₂c₁; y — denominator c₁a₂ − c₂a₁; 1 — denominator a₁b₂ − a₂b₁ |
| 3 | consistency conditions | "Different = One, All-same = Many, Two-same-one-different = None" | Different ratios (a/a ≠ b/b) — one solution; All three ratios equal — infinitely many; First two equal, c different — no solution |
| 4 | quadratic formula song | "x equals minus b, plus or minus the square root, of b-squared minus four-a-c, all over two-a" | *Why it sticks:* chant it to a simple tune; the rhythm carries every symbol in order. |
| 5 | discriminant outcomes | "Positive Two, Zero One, Negative None" | D > 0 — two real roots; D = 0 — one repeated root; D < 0 — no real root |
| 6 | AP formulas | "a plus n-minus-one d" | aₙ = a + (n − 1)d; Sₙ = half-n of (first + last) |
| 7 | componendo and dividendo | "Add-over-second, Subtract-over-second, Add-over-Subtract" | Componendo — (a + b)/b = (c + d)/d; Dividendo — (a − b)/b = (c − d)/d; Both together — (a + b)/(a − b) = (c + d)/(c − d) |
| 8 | distance formula | "Square the run, square the rise, add, root" | Run — difference in x; Rise — difference in y; Add the squares and take the square root. |
| 9 | section formula crossing | "m goes with the far end" | m — multiplies the coordinates of B (the second point); n — multiplies the coordinates of A (the first point); Divide by m + n. |
| 10 | area of triangle cyclic pattern | "x one times y-two-minus-y-three, then rotate" | x₁(y₂ − y₃); x₂(y₃ − y₁); x₃(y₁ − y₂) |
| 11 | quadrant signs | "All Students Take Chai" (reading anticlockwise from Quadrant I) | A — I: all positive (+,+); S — II: x negative, y positive (−,+); T — III: both negative (−,−); C — IV: x positive, y negative (+,−) |
| 12 | RD interest | "Pee, n-n-plus-one-by-two, r by twelve-hundred" | P — monthly instalment; n(n+1)/2 — sum of months over all instalments; r/1200 — rate for one month |
| 13 | simple interest | "PRT over hundred" | P — principal; R — rate per cent per annum; T — time in years |
| 14 | types of GST | "C-S-I: Centre, State, Inter-state" | C — CGST (Central, intra-state share); S — SGST (State, intra-state share); I — IGST (Integrated, inter-state) |
| 15 | three basic ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 16 | standard values of sin | "0, 1, 2, 3, 4 under root, divided by 2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1; cos is the same list read backwards. |
| 17 | co-function pairs | "Sin-Cos, Tan-Cot, Sec-Cosec swap at 90 minus" | Sine ↔ Cosine; Tangent ↔ Cotangent; Secant ↔ Cosecant |
| 18 | which ratio to use | "Height and base? Tan. Rope involved? Sin or Cos." | Tan — opposite and adjacent (height and distance); Sin — opposite and hypotenuse; Cos — adjacent and hypotenuse |
| 19 | similarity criteria | "AA, SSS, SAS — and never SSA" | AA — two angles equal; SSS — three sides proportional; SAS — one included angle equal, two sides proportional |
| 20 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | (3,4,5), (5,12,13), (8,15,17), (7,24,25) — and their multiples. |
| 21 | tangents from a point | "Inside None, On One, Outside Two" | Inside the circle — 0 tangents; On the circle — 1 tangent; Outside the circle — 2 tangents |
| 22 | ways to establish truth | "D-C-C: Direct, Contradiction, Counter-example" | D — Direct proof from the hypothesis; C — Contradiction: assume the opposite; C — Counter-example: one case disproves "for all" |
| 23 | volume of cylinder, cone, sphere | "1 : 2 : 3 — cone, hemisphere, cylinder" | A cone, hemisphere and cylinder of the same radius and height r have volumes in ratio 1 : 2 : 3. |
| 24 | frustum formulas | "Volume: third pi h, R-squared, R-r, r-squared; Area: pi l, R plus r" | V = ⅓πh(R² + Rr + r²); CSA = πl(R + r) |
| 25 | mean, median, mode | "Mean is mean (average), Median is in the Middle, Mode is Most" | Mean — add all and divide; Median — middle value; Mode — most frequent value |
| 26 | empirical relation | "Mode = 3 Median − 2 Mean" | Three medians less two means equals one mode. |

---

## Sources

- CGBSE / SCERT Chhattisgarh Class 10 Mathematics (state series), Chhattisgarh Textbook Corporation
- CGBSE blueprint on cgbse.nic.in; SCERT Chhattisgarh (scert.cg.gov.in)
- Standard Class 10 references (NCERT Mathematics Class 10) for formulas common to all boards
- Parent syllabus: `../CG_Class-10.md`
