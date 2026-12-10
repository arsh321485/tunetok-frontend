---
notes_for: school|AP|Class-10
board: BSEAP
level: Class 10 (Secondary / SSC)
subject: Mathematics
textbook: Mathematics, Class X (SCERT Andhra Pradesh, bilingual edition)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-07
---

# BSEAP Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../AP_Class-10.md` · Textbook: Mathematics, Class X, SCERT A.P.*

## How to use these notes
Each chapter is a `##` unit; every syllabus sub-topic has its own `###`. Mnemonics are marked 🧠 and collected in the master list at the end.

> ⚠️ Unverified — Chapter order follows the parent syllabus file; the 2026-27 SCERT index was not re-checked. Formulas are standard results.

---

## Unit 1 — Real Numbers

### 1.1 Fundamental theorem of arithmetic
**Definition.** Every composite number can be expressed as a product of primes, and this factorisation is unique apart from the order of the factors.
**Key facts**
1. Used to find HCF (product of smallest powers of common primes) and LCM (product of greatest powers of all primes).
2. For positive integers a, b: HCF(a,b) × LCM(a,b) = a × b.
3. To show 4ⁿ never ends in 0: its only prime factor is 2, not 5.
**Worked example.** 12 = 2²×3, 18 = 2×3². HCF = 2×3 = 6; LCM = 2²×3² = 36. Check: 6×36 = 216 = 12×18 ✓
**Common errors.** Taking greatest powers for HCF (that is for LCM).

### 1.2 Rational and irrational numbers
**Definition.** A **rational number** is p/q with integers p, q, q ≠ 0; an **irrational number** cannot be so written.
**Key facts**
1. √2, √3, √5 are irrational; proved by contradiction using the fundamental theorem.
2. Sum/difference/product/quotient of a non-zero rational and an irrational is irrational.
3. Sum of two irrationals may be rational: (2+√3)+(2−√3) = 4.
**Worked example (√2 irrational).** Suppose √2 = p/q in lowest terms. Then p² = 2q², so 2 | p; let p = 2m, giving q² = 2m², so 2 | q. Both divisible by 2 contradicts "lowest terms". Hence √2 is irrational.
**Common errors.** Calling 22/7 or 3.14 irrational (both rational).

### 1.3 Decimal expansions (terminating / non-terminating recurring)
**Rules.** Let x = p/q in lowest terms. If q = 2ᵃ5ᵇ, the decimal **terminates**; otherwise it is **non-terminating recurring**. Irrationals are non-terminating non-recurring.
**Worked example.** 7/40: 40 = 2³×5 → terminates (0.175). 5/12: 12 = 2²×3 → recurring (0.41666…).
**Common errors.** Testing the denominator before reducing the fraction (e.g. 21/35 = 3/5 terminates).

### 1.4 Logarithms and laws of logarithms
**Definition.** If aˣ = N (a > 0, a ≠ 1, N > 0) then **x = log_a N**.
**Rules**
1. log_a(mn) = log_a m + log_a n
2. log_a(m/n) = log_a m − log_a n
3. log_a(mⁿ) = n·log_a m
4. log_a a = 1, log_a 1 = 0
5. Change of base: log_a m = log_b m / log_b a
**Worked example.** log 8 + log 125 = log(8×125) = log 1000 = 3 (base 10).
**Common errors.** Writing log(m+n) = log m + log n.

> **🧠 Mnemonic — Log laws**
> **PQR: Product → sum, Quotient → difference, Raise power → multiply**
> P — Product becomes sum
> Q — Quotient becomes difference
> R — Raised power comes in front as a multiplier
> *Why it sticks:* log turns each operation one level "down" (× to +, ÷ to −, power to ×).

---

## Unit 2 — Sets

### 2.1 Set notation and representation
**Definition.** A **set** is a well-defined collection of distinct objects (elements). x ∈ A means x belongs to A.
**Key facts.** Roster (tabular) form: A = {1,2,3}. Set-builder form: A = {x : x is a natural number, x < 4}.
**Worked example.** B = {x : x is a vowel in "BOARD"} = {O, A}.
**Common errors.** Repeating elements in roster form; vague (not well-defined) collections like "brave students".

### 2.2 Types of sets
**Key facts**
1. **Empty set** ∅ has no elements; **singleton** has one.
2. **Finite** vs **infinite** sets. **Universal set** U contains all elements under discussion.
3. **Subset** A ⊆ B if every element of A is in B; a set with n elements has 2ⁿ subsets.
4. **Disjoint** sets have no common element.
**Worked example.** {a,b,c} has 2³ = 8 subsets.
**Common errors.** Writing {∅} as empty (it has one element); ∅ is a subset of every set.

### 2.3 Venn diagrams
**Definition.** A **Venn diagram** shows sets as closed regions inside a rectangle representing U.
**Key facts.** Overlapping circles = common elements; non-overlapping = disjoint; a circle inside another = subset.
**Worked example.** U = {1..8}, A = {1,2,3,4}, B = {3,4,5,6}: put 3,4 in overlap; 1,2 only A; 5,6 only B; 7,8 outside both.
**Common errors.** Forgetting elements outside all circles.

### 2.4 Union, intersection, difference
**Rules**
1. A ∪ B = elements in A or B (or both).
2. A ∩ B = elements in both.
3. A − B = elements in A but not in B.
4. n(A∪B) = n(A) + n(B) − n(A∩B).
**Worked example.** A={1,2,3,4}, B={3,4,5,6}: A∪B={1..6}; A∩B={3,4}; A−B={1,2}; n(A∪B)=4+4−2=6 ✓
**Common errors.** A − B ≠ B − A in general.

### 2.5 Equal and equivalent sets
**Definition.** Sets are **equal** if they have exactly the same elements; **equivalent** if they have the same number of elements, n(A) = n(B).
**Worked example.** {1,2,3} and {a,b,c} are equivalent, not equal. {1,2,3} and {3,2,1} are equal.
**Common errors.** Equal ⇒ equivalent, but not the reverse.

> **🧠 Mnemonic — Set symbols**
> **U-I-D: Union = "Or" (cup ∪), Intersection = "And" (cap ∩), Difference = "But not"**
> U — Union: either/both
> I — Intersection: both only
> D — Difference: first but not second
> *Why it sticks:* ∪ looks like a cup that holds everything; ∩ is a cap covering only the shared part.

---

## Unit 3 — Polynomials

### 3.1 Degree and value of a polynomial
**Definition.** A **polynomial** p(x) = aₙxⁿ + … + a₁x + a₀ with whole-number powers; the **degree** is the highest power with non-zero coefficient. Degrees 1, 2, 3 are linear, quadratic, cubic.
**Rules.** Value at x = k is p(k); k is a **zero** if p(k) = 0.
**Worked example.** p(x)=x²−3x−4; p(4)=16−12−4=0, so 4 is a zero.
**Common errors.** Treating 1/x or √x terms as part of a polynomial.

### 3.2 Geometrical meaning of zeroes
**Key facts.** Zeroes of p(x) are the x-coordinates where y = p(x) meets the x-axis. A linear polynomial's graph is a line (1 zero); a quadratic's is a parabola (0, 1 or 2 zeroes); a cubic has at most 3.
**Worked example.** y = x²−4 cuts the x-axis at x = ±2 → zeroes 2 and −2.
**Common errors.** Reading the y-intercept as the zero.

### 3.3 Relationship between zeroes and coefficients
**Rules** (quadratic ax²+bx+c, zeroes α, β)
1. α + β = −b/a
2. αβ = c/a
3. Quadratic with given zeroes: x² − (α+β)x + αβ.
For cubic ax³+bx²+cx+d: Σα = −b/a, Σαβ = c/a, αβγ = −d/a.
**Worked example.** x²−5x+6: sum = 5, product = 6, zeroes 2 and 3 ✓.
**Common errors.** Losing the negative sign in −b/a.

### 3.4 Division algorithm
**Rule.** For polynomials p(x), g(x) ≠ 0: **p(x) = g(x)·q(x) + r(x)**, with r(x)=0 or deg r < deg g.
**Worked example.** Divide x²+3x+2 by x+1: quotient x+2, remainder 0.
**Common errors.** Not arranging terms in descending powers or leaving gaps for missing terms (write 0·x).

> **🧠 Mnemonic — Zeroes and coefficients**
> **"Sum is Minus b over a; Product is c over a" — SMP**
> S — Sum of zeroes
> M — Minus b / a
> P — Product = c / a
> *Why it sticks:* Sum goes with the "minus"; product with the last letter c.

---

## Unit 4 — Pair of Linear Equations in Two Variables

### 4.1 Graphical method
**Definition.** Each equation ax+by+c=0 plots as a straight line; the solution is the point where the lines meet.
**Worked example.** x+y=5, x−y=1 → lines meet at (3,2).
**Common errors.** Choosing too few points or inaccurate scales.

### 4.2 Consistency and inconsistency
**Rules** (a₁x+b₁y+c₁=0, a₂x+b₂y+c₂=0)
1. a₁/a₂ ≠ b₁/b₂ → intersecting lines, **unique** solution (consistent).
2. a₁/a₂ = b₁/b₂ = c₁/c₂ → coincident, **infinitely many** solutions (consistent, dependent).
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel, **no** solution (inconsistent).
**Worked example.** 2x+3y=5 and 4x+6y=7: 2/4 = 3/6 ≠ 5/7 → no solution.

> **🧠 Mnemonic — Consistency test**
> **"I-C-P": ratios Different → Intersect; all Common → Coincide; last Pops out → Parallel**
> I — a/a ≠ b/b: Intersect, one solution
> C — all three ratios equal: Coincide, infinite solutions
> P — a/a = b/b ≠ c/c: Parallel, none
> *Why it sticks:* the last ratio "pops out" of line only when lines are parallel.

### 4.3 Substitution, elimination and cross-multiplication
**Rules**
1. **Substitution:** express one variable from one equation, put into the other.
2. **Elimination:** make coefficients of one variable equal, add/subtract.
3. **Cross-multiplication:** x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁).
**Worked example.** 2x+3y=12, x−y=1. From 2nd, x=y+1; 2(y+1)+3y=12 → y=2, x=3.
**Common errors.** Sign slips when subtracting equations.

### 4.4 Equations reducible to linear form
**Method.** Substitute u=1/x, v=1/y (or similar) to get linear equations in u, v, solve, then back-substitute.
**Worked example.** 2/x+3/y=13, 5/x−4/y=−2 → u=1/x, v=1/y: 2u+3v=13, 5u−4v=−2 → u=2, v=3 → x=1/2, y=1/3.
**Common errors.** Reporting u, v instead of x, y.

---

## Unit 5 — Quadratic Equations

### 5.1 Standard form
**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. It has at most two roots.
**Worked example.** x(x+2)=15 → x²+2x−15=0 (a=1, b=2, c=−15).

### 5.2 Solution by factorisation and by completing the square
**Rules**
1. **Factorisation:** split the middle term so product = ac, sum = b; set each factor to zero.
2. **Completing the square:** divide by a, add (b/2a)² to both sides, take square roots.
**Worked example.** x²−5x+6=0 → (x−2)(x−3)=0 → x=2, 3. Completing: x²+6x−7=0 → (x+3)²=16 → x=1 or −7.
**Common errors.** Forgetting the ± when taking square roots.

### 5.3 Quadratic formula
**Rule.** **x = [−b ± √(b²−4ac)] / 2a**
**Worked example.** 2x²−7x+3=0: D=49−24=25; x=(7±5)/4 = 3 or 1/2.
**Common errors.** Dividing only part of the numerator by 2a.

> **🧠 Mnemonic — Quadratic formula**
> **"Minus b, plus or minus root b-square minus four a c, all over two a"** (chant)
> *Why it sticks:* the rhythm of the spoken line gives the formula in order.

### 5.4 Nature of roots via the discriminant
**Rules.** D = b²−4ac.
1. D > 0: two distinct real roots.
2. D = 0: two equal real roots (−b/2a).
3. D < 0: no real roots.
**Worked example.** x²+4x+5: D=16−20=−4 <0 → no real roots.
**Common errors.** Wrong sign of c when evaluating D.

### 5.5 Word problems
**Method.** Define variable, form equation, solve, reject impossible roots (negative length/age).
**Worked example.** Product of two consecutive positive integers is 306: x(x+1)=306 → x²+x−306=0 → (x−17)(x+18)=0 → x=17; numbers 17, 18.
**Common errors.** Retaining a negative root.

---

## Unit 6 — Progressions

### 6.1 Arithmetic progressions — nth term, sum of n terms
**Definition.** An **AP** has a constant common difference d between consecutive terms.
**Rules**
1. aₙ = a + (n−1)d
2. Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l)
**Worked example.** AP 3, 7, 11…: a₂₀ = 3+19×4 = 79; S₂₀ = 10(6+76) = 820.
**Common errors.** Using n instead of (n−1) with d.

### 6.2 Geometric progressions — nth term
**Definition.** A **GP** has a constant common ratio r.
**Rule.** aₙ = a·rⁿ⁻¹; r = a₂/a₁.
**Worked example.** 2, 6, 18…: a₅ = 2×3⁴ = 162.
**Common errors.** Confusing r with d.

### 6.3 Applications
**Key facts.** Savings plans, ladder rungs, stacking logs use AP sum; growth or depreciation use GP.
**Worked example.** Rungs decrease evenly from 45 cm to 25 cm over 25 rungs: S = 25/2(45+25) = 875 cm.

> **🧠 Mnemonic — AP vs GP**
> **"AP adds, GP grows (multiplies)"**
> A — Arithmetic: Add d
> G — Geometric: Grow by ratio r
> *Why it sticks:* A = Add, G = Grow.

---

## Unit 7 — Coordinate Geometry

### 7.1 Distance formula
**Rule.** For P(x₁,y₁), Q(x₂,y₂): **PQ = √[(x₂−x₁)² + (y₂−y₁)²]**. From the origin: √(x²+y²).
**Worked example.** (1,2) to (4,6): √(9+16)=5.
**Common errors.** Forgetting the square root.

### 7.2 Section formula
**Rule.** Point dividing PQ internally in m:n: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)).
**Worked example.** Divide (1,2),(7,8) in 1:2 → ((7+2)/3, (8+4)/3) = (3,4).
**Common errors.** Swapping m and n.

### 7.3 Midpoint
**Rule.** Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2) (section formula with m=n).
**Worked example.** Midpoint of (2,3),(6,9) = (4,6).

### 7.4 Area of a triangle
**Rule.** Area = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|.
**Worked example.** (0,0),(4,0),(0,3): ½|0+4(3−0)+0| = 6.
**Common errors.** Omitting the modulus bars.

### 7.5 Collinearity
**Rule.** Three points are collinear if the triangle area is 0, or if the sum of two distances equals the third.
**Worked example.** (1,1),(2,2),(3,3): area = ½|1(0)+2(0)+3(0)| = 0 → collinear.

### 7.6 Slope of a line
**Rule.** Slope m = (y₂−y₁)/(x₂−x₁) = tan θ. Parallel lines have equal slopes; perpendicular lines have m₁m₂ = −1.
**Worked example.** (1,2),(3,8): m = 6/2 = 3.
**Common errors.** Reversing the order of subtraction in numerator vs denominator.

> **🧠 Mnemonic — Section formula**
> **"Cross multiply the ratio: m with x₂, n with x₁"**
> M — m multiplies the far (second) point
> N — n multiplies the first point
> *Why it sticks:* the ratio part "crosses" over the point it is next to.

---

## Unit 8 — Similar Triangles

### 8.1 Basic proportionality (Thales) theorem and converse
**Theorem.** A line parallel to one side of a triangle, cutting the other two sides, divides them in the same ratio: DE ∥ BC ⇒ AD/DB = AE/EC. **Converse:** if a line divides two sides in the same ratio, it is parallel to the third.
**Worked example.** AD=2, DB=3, AE=4 ⇒ EC=6 when DE ∥ BC.
**Common errors.** Using AD/AB instead of AD/DB.

### 8.2 Criteria for similarity
**Key facts.** Triangles are similar if
1. **AAA** (equiangular),
2. **SSS** (sides proportional),
3. **SAS** (one equal angle between proportional sides).
Corresponding sides must be matched in the right order.

> **🧠 Mnemonic — Similarity criteria**
> **"A-S-S": AAA, SSS, SAS**
> A — AAA (all angles)
> S — SSS (all sides proportional)
> S — SAS (two sides proportional + included angle)
> *Why it sticks:* ask "What is similar?" and answer with three letters repeated.

### 8.3 Areas of similar triangles
**Rule.** Ratio of areas = (ratio of corresponding sides)².
**Worked example.** Sides 3:5 → areas 9:25.
**Common errors.** Not squaring.

### 8.4 Pythagoras theorem and converse
**Rule.** In a right triangle, hypotenuse² = sum of squares of the other sides. **Converse:** if c² = a²+b², the triangle is right-angled at the angle opposite c.
**Worked example.** 6, 8, 10: 36+64=100 ✓ right triangle.
**Common errors.** Taking the longest side as a leg.

---

## Unit 9 — Tangents and Secants to a Circle

### 9.1 Tangent at a point
**Definition.** A **tangent** touches the circle at exactly one point. **Theorem:** the tangent is perpendicular to the radius at the point of contact.
**Worked example.** If OP = 5, tangent length PT from P outside: PT = √(OP²−r²); r=3 ⇒ PT=4.

### 9.2 Number of tangents from an external point
**Key facts.** Exactly **two** tangents can be drawn from an external point; they are equal in length. One from a point on the circle; none from inside.
**Worked example.** Two tangents from P touching at A and B: PA = PB.

> **🧠 Mnemonic — Tangent counts**
> **"2 – 1 – 0": Outside – On – Inside**
> 2 — two tangents from an outside point
> 1 — one at a point on the circle
> 0 — none from inside
> *Why it sticks:* read the digits descending as you move toward the centre.

### 9.3 Segment and sector areas
**Rules.** Sector area = (θ/360)×πr²; arc length = (θ/360)×2πr.
**Worked example.** r=7, θ=90°: area = ¼×(22/7)×49 = 38.5 cm².

### 9.4 Area of the region between chord and arc
**Rule.** Segment area = sector area − triangle area = (θ/360)πr² − ½r² sin θ.
**Worked example.** r=10, θ=90°: 78.5 − 50 = 28.5 cm² (π=3.14).
**Common errors.** Using the wrong triangle (forgetting it has two radii as sides).

---

## Unit 10 — Mensuration

### 10.1 Surface area and volume of combined solids (cylinder, cone, sphere, hemisphere, frustum)
**Rules** (r radius, h height, l slant height)
1. Cylinder: CSA 2πrh; TSA 2πr(r+h); V πr²h.
2. Cone: CSA πrl; TSA πr(r+l); V ⅓πr²h; l = √(r²+h²).
3. Sphere: SA 4πr²; V 4/3 πr³.
4. Hemisphere: CSA 2πr²; TSA 3πr²; V ⅔πr³.
5. Frustum: l = √(h²+(R−r)²); V = πh/3 (R²+Rr+r²); CSA = πl(R+r); TSA = πl(R+r)+πR²+πr².
For combined solids, add only the **exposed** surfaces.
**Worked example.** Toy: cone (r=3, h=4) on a hemisphere (r=3). l=5. Surface = πrl + 2πr² = π(15+18) = 33π cm².
**Common errors.** Counting the joined face twice; using h for l.

> **🧠 Mnemonic — Volume formulas**
> **"Cone is a third of cylinder; hemisphere is two-thirds of the sphere's pair"**
> Cone = ⅓ cylinder
> Hemisphere = ½ sphere = ⅔πr³
> *Why it sticks:* cone, cylinder and hemisphere (same r, h=r) have volumes in ratio 1 : 3 : 2.

### 10.2 Conversion of solids from one shape to another
**Rule.** When a solid is melted and recast, **volume is conserved**.
**Worked example.** A sphere of r=3 cm melted into cones of r=1, h=3: N = (4/3 π 27)/(⅓ π·1·3) = 36.
**Common errors.** Equating surface areas.

---

## Unit 11 — Trigonometry

### 11.1 Trigonometric ratios of an acute angle
**Definition.** In a right triangle (angle θ): sin = opp/hyp, cos = adj/hyp, tan = opp/adj; cosec, sec, cot are reciprocals; tan = sin/cos.
**Worked example.** 3-4-5 triangle: sin = 3/5, cos = 4/5, tan = 3/4.

> **🧠 Mnemonic — Trig ratios**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* a chantable word reproduces all three.

### 11.2 Ratios of specific angles (0°, 30°, 45°, 60°, 90°)
| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | ½ | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | ½ | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |
**Worked example.** sin 30° cos 60° + cos 30° sin 60° = ¼ + ¾ = 1.

> **🧠 Mnemonic — sin table**
> **√0/2, √1/2, √2/2, √3/2, √4/2**
> Sin values for 0°, 30°, 45°, 60°, 90° are √n/2 for n = 0 to 4; cos is the same list reversed.
> *Why it sticks:* counting 0-1-2-3-4 under the root.

### 11.3 Complementary angles
**Rules.** sin(90°−A)=cos A; cos(90°−A)=sin A; tan(90°−A)=cot A; sec(90°−A)=cosec A.
**Worked example.** sin 65°/cos 25° = 1.

### 11.4 Trigonometric identities
**Rules**
1. sin²A + cos²A = 1
2. 1 + tan²A = sec²A
3. 1 + cot²A = cosec²A
**Worked example.** Prove (1−sin²A)sec²A = 1: cos²A·(1/cos²A) = 1 ✓
**Common errors.** Writing sin²A as sin A².

---

## Unit 12 — Applications of Trigonometry

### 12.1 Angle of elevation and depression
**Definition.** **Angle of elevation:** angle between the horizontal and line of sight to an object above. **Angle of depression:** angle below the horizontal to an object below. They are equal alternate angles.

### 12.2 Heights and distances
**Method.** Draw a right triangle; choose the ratio linking the known and unknown sides (tan for height/distance).
**Worked example.** From 30 m from a tower base, elevation of top is 60°: h = 30 tan 60° = 30√3 ≈ 51.96 m.
**Common errors.** Measuring angle from the vertical; ignoring observer height.

### 12.3 Single and two-observer problems
**Method.** Two angles → two equations sharing one height h; eliminate distance. E.g. h = x tan α, h = (x+d) tan β.
**Worked example.** Elevations 45° and 30° from points 20 m apart in line: h = x, h = (x+20)/√3 → x = 20/(√3−1) ≈ 27.3 m.

> **🧠 Mnemonic — Angle of depression**
> **"Depression = Down from Eye level"**
> D — Depression is measured Down from horizontal at the observer's eye
> *Why it sticks:* depression = going down.

---

## Unit 13 — Probability

### 13.1 Empirical and theoretical probability
**Definitions.** **Empirical** P(E) = trials where E occurred / total trials. **Theoretical** P(E) = favourable outcomes / total equally likely outcomes.
**Worked example.** Die: P(prime) = 3/6 = ½.

### 13.2 Sample space
**Definition.** The set of all possible outcomes. Two coins: {HH, HT, TH, TT}; two dice: 36 outcomes; a deck: 52 cards.

### 13.3 Complementary events
**Rule.** P(E) + P(not E) = 1; 0 ≤ P(E) ≤ 1.
**Worked example.** P(rain)=0.3 → P(no rain)=0.7.

### 13.4 Simple problems on coins, dice and cards
**Key facts.** Deck: 4 suits × 13; 26 red, 26 black; 12 face cards; 4 aces.
**Worked example.** P(king or queen) = 8/52 = 2/13. Two dice sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) = 5/36.
**Common errors.** Counting (2,6) and (6,2) as one.

> **🧠 Mnemonic — Cards in a deck**
> **"4 × 13 = 52; 3 face cards × 4 suits = 12"**
> *Why it sticks:* Jack, Queen, King (3) in every suit (4).

---

## Unit 14 — Statistics

### 14.1 Mean of grouped data (direct, deviation and step-deviation methods)
**Rules**
1. Direct: x̄ = Σfx / Σf (x = class mark).
2. Assumed mean: x̄ = a + Σfd / Σf, d = x − a.
3. Step deviation: x̄ = a + h·(Σfu / Σf), u = (x−a)/h.
**Worked example.** Classes 0–10, 10–20, 20–30 with f = 2, 5, 3: x = 5, 15, 25; Σfx = 10+75+75 = 160; Σf = 10; x̄ = 16.
**Common errors.** Using class limits instead of class marks.

### 14.2 Median and mode of grouped data
**Rules**
1. Median = l + [(n/2 − cf)/f]·h.
2. Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)]·h.
3. Empirical: Mode = 3 Median − 2 Mean.
**Worked example.** n=40; median class 20–30, l=20, cf=14, f=12, h=10: median = 20 + (6/12)×10 = 25.
**Common errors.** Using cumulative frequency of the median class itself as cf.

> **🧠 Mnemonic — Empirical relation**
> **"3 Median − 2 Mean = Mode"** (Mode = 3M − 2M)
> *Why it sticks:* the median gets the larger weight 3 because it sits between mean and mode.

### 14.3 Cumulative frequency curves (ogives)
**Method.** Make a cumulative table (less-than or more-than); plot (upper limit, cf) for less-than; join with smooth curve; the intersection of the two ogives gives the median; n/2 on the y-axis read across gives median.
**Common errors.** Plotting against class midpoints instead of upper limits.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Log laws | PQR | Product→sum, Quotient→difference, Raise power→multiply |
| 2 | Set symbols | U-I-D | Union or, Intersection and, Difference but-not |
| 3 | Zeroes & coefficients | SMP | Sum = −b/a, Product = c/a |
| 4 | Consistency of equations | I-C-P | Intersect / Coincide / Parallel |
| 5 | Quadratic formula | Chant | Minus b ± root(b²−4ac) over 2a |
| 6 | AP vs GP | Add / Grow | AP adds d, GP multiplies by r |
| 7 | Section formula | Cross multiply | m with x₂, n with x₁ |
| 8 | Similarity criteria | A-S-S | AAA, SSS, SAS |
| 9 | Tangent counts | 2-1-0 | Outside, On, Inside |
| 10 | Volume ratios | Cone/Hemisphere | 1 : 3 : 2 (cone : cylinder : hemisphere) |
| 11 | Trig ratios | SOH-CAH-TOA | Sin=O/H, Cos=A/H, Tan=O/A |
| 12 | Special sin values | √n/2 | n = 0,1,2,3,4 |
| 13 | Angle of depression | Down from eye | Measured below horizontal |
| 14 | Cards in a deck | 4×13 | 52 cards; 3 face cards × 4 suits = 12 |
| 15 | Empirical relation | 3M−2M | Mode = 3 Median − 2 Mean |

---

## Sources
- Mathematics, Class X, SCERT Andhra Pradesh (bilingual edition).
- Parent syllabus: `../AP_Class-10.md`.
