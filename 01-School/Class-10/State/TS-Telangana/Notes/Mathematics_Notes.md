---
notes_for: school|TS|Class-10
board: TSBSE (BSE Telangana)
level: Class 10 (Secondary / SSC)
subject: Mathematics
textbook: Mathematics, Class 10 (SCERT Telangana)
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-08
---

# TSBSE Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../TS_Class-10.md` §4.1 · Textbook: Mathematics, Class 10, SCERT Telangana*

## How to use these notes
Each of the 14 chapters is a `##` section; every sub-topic in the syllabus row has its own `###`. Mnemonics are marked 🧠 and collected in the Master List at the end.

> ⚠️ Unverified — Chapter list and order follow the parent syllabus file (not read off the textbook contents page). Content is the standard textbook treatment; formulas are standard results.

---

## Chapter 1 — Real Numbers

### 1.1 Euclid's division lemma and the division algorithm
**Definition.** **Euclid's division lemma:** for positive integers a and b there exist unique integers q and r with a = bq + r, 0 ≤ r < b.
**Key facts**
1. The **division algorithm** repeats the lemma on (b, r) until the remainder is 0; the last divisor is HCF(a, b).
2. Any positive integer is of the form 3q, 3q+1 or 3q+2 (for b = 3), and so on.
**Worked example.** HCF(135, 225): 225 = 135×1 + 90; 135 = 90×1 + 45; 90 = 45×2 + 0. HCF = 45.
**Common errors.** Taking the first remainder as the HCF; allowing r = b.

> **🧠 Mnemonic — Lemma form**
> **DQR: Dividend = Divisor × Quotient + Remainder**
> D — Dividend (a)
> Q — Quotient times divisor (bq)
> R — Remainder (r), always smaller than divisor
> *Why it sticks:* it is just the school long-division check written as an equation.

### 1.2 The Fundamental Theorem of Arithmetic and its applications to HCF and LCM
**Definition.** Every composite number can be written as a product of primes, uniquely apart from order.
**Rules**
1. HCF = product of the **smallest** power of each **common** prime.
2. LCM = product of the **greatest** power of **every** prime present.
3. For positive integers: HCF(a, b) × LCM(a, b) = a × b (true for two numbers only).
**Worked example.** 12 = 2²×3, 18 = 2×3². HCF = 2×3 = 6; LCM = 2²×3² = 36; 6×36 = 216 = 12×18.
**Common errors.** Swapping smallest/greatest powers; applying HCF×LCM = product to three numbers.

> **🧠 Mnemonic — HCF vs LCM powers**
> **HCF = Hardly Common, Few; LCM = Largest, Collect-all-Members**
> H — HCF: common primes only, smallest power
> L — LCM: all primes, largest power
> *Why it sticks:* HCF is the smaller number, so it takes the smaller powers.

### 1.3 Rational numbers and their decimal expansions — the condition for a terminating expansion
**Rules.** Let x = p/q in lowest terms. If q = 2ᵐ5ⁿ the decimal **terminates**; otherwise it is **non-terminating recurring**.
**Worked example.** 7/40: 40 = 2³×5 → terminates (0.175). 5/12: 12 = 2²×3 → recurring (0.41666…).
**Common errors.** Testing the denominator before reducing (21/35 = 3/5 terminates).

### 1.4 Proving irrationality of √2, √3 and similar
**Definition.** An **irrational number** cannot be written as p/q (q ≠ 0).
**Key facts.** Proof is by contradiction. If a prime p divides a², then p divides a.
**Worked example (√3).** Assume √3 = a/b in lowest terms. Then a² = 3b², so 3 | a; let a = 3c: 9c² = 3b², b² = 3c², so 3 | b. Both divisible by 3 contradicts lowest terms. So √3 is irrational.
**Common errors.** Calling 22/7 or 3.14 irrational; concluding √4 is irrational; forgetting to state the "lowest terms" assumption. Also, the sum of two irrationals can be rational: (2+√3)+(2−√3) = 4.

### 1.5 Logarithms — definition, laws (product, quotient, power), change of base, and their use in computation
**Definition.** If aˣ = N (a > 0, a ≠ 1, N > 0) then **x = log_a N**.
**Rules**
1. log_a(mn) = log_a m + log_a n
2. log_a(m/n) = log_a m − log_a n
3. log_a(mⁿ) = n log_a m
4. log_a a = 1; log_a 1 = 0
5. Change of base: log_a m = log_b m / log_b a
**Worked example.** log 8 + log 125 = log 1000 = 3 (base 10). Also 2 log 5 − log 25 = log 25 − log 25 = 0.
**Common errors.** log(m+n) = log m + log n (false); log(m)/log(n) ≠ log(m/n).

> **🧠 Mnemonic — Log laws**
> **PQP: Product → plus, Quotient → minus, Power → in front**
> P — Product becomes sum
> Q — Quotient becomes difference
> P — Power comes in front as multiplier
> *Why it sticks:* each operation drops one level (× to +, ÷ to −, power to ×).

---

## Chapter 2 — Sets

### 2.1 Set and its representation — roster and set-builder form
**Definition.** A **set** is a well-defined collection of distinct objects; x ∈ A means x belongs to A.
**Key facts.** Roster form: A = {1, 2, 3}. Set-builder form: A = {x : x ∈ N, x < 4}.
**Worked example.** B = {x : x is a vowel in "BOARD"} = {O, A}.
**Common errors.** Repeating elements; using vague collections ("brave students") that are not well defined.

### 2.2 Types of set — empty, finite, infinite, equal, equivalent
**Key facts**
1. **Empty set** ∅ has no elements; **finite** sets have countably ending elements; **infinite** do not end.
2. **Equal** sets have exactly the same elements; **equivalent** sets have the same number of elements, n(A) = n(B).
**Worked example.** {1,2,3} and {a,b,c} are equivalent but not equal; {1,2,3} = {3,2,1}.
**Common errors.** Writing {∅} as empty (it has one element); equal ⇒ equivalent but not conversely.

### 2.3 Subset, proper subset, universal set, power set
**Definition.** A ⊆ B if every element of A is in B; a **proper subset** is A ⊂ B with A ≠ B. The **universal set** U contains all elements under discussion. The **power set** P(A) is the set of all subsets of A.
**Rules.** If n(A) = n, then n(P(A)) = 2ⁿ and the number of proper subsets is 2ⁿ − 1.
**Worked example.** A = {a, b}: P(A) = {∅, {a}, {b}, {a,b}}, 2² = 4 members.
**Common errors.** Forgetting ∅ and A itself as subsets; confusing ∈ (element) with ⊂ (subset).

### 2.4 Operations — union, intersection, difference, complement
**Rules**
1. A ∪ B: in A or B or both. 2. A ∩ B: in both. 3. A − B: in A but not B. 4. A′ = U − A.
5. n(A∪B) = n(A) + n(B) − n(A∩B).
**Worked example.** A={1,2,3,4}, B={3,4,5,6}: A∪B={1..6}, A∩B={3,4}, A−B={1,2}; n(A∪B)=4+4−2=6.
**Common errors.** A − B ≠ B − A in general.

> **🧠 Mnemonic — Set operation symbols**
> **U-cup, I-cap, D-"but not"**
> ∪ — Union (cup holds everything: "or")
> ∩ — Intersection (cap covers only the shared part: "and")
> − — Difference: first "but not" second
> *Why it sticks:* a cup collects everything poured in; a cap sits only on the overlap.

### 2.5 Venn diagrams and their use in problems
**Definition.** A **Venn diagram** shows sets as closed regions inside a rectangle representing U.
**Key facts.** Fill the overlap (A∩B) first, then the "only A" and "only B" regions, then outside.
**Worked example.** In a class of 40, 25 like tea, 20 like coffee, 5 like neither. Either = 35; both = 25+20−35 = 10.
**Common errors.** Forgetting elements outside all circles; double-counting the overlap.

### 2.6 Disjoint sets
**Definition.** Sets A and B are **disjoint** if A ∩ B = ∅.
**Rules.** For disjoint sets n(A∪B) = n(A) + n(B).
**Worked example.** Even numbers {2,4,6} and odd {1,3,5} are disjoint.
**Common errors.** Calling sets disjoint just because they are unequal.

### 2.7 Applications to counting
**Rules.** n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).
**Worked example.** n(A)=10, n(B)=8, n(A∩B)=3 → n(A∪B)=15; if U has 20, 5 are in neither.
**Common errors.** Adding the three pairwise overlaps without adding back the triple overlap.

---

## Chapter 3 — Polynomials

### 3.1 Polynomial in one variable and its degree
**Definition.** A **polynomial** p(x) = aₙxⁿ + … + a₁x + a₀ has whole-number powers; the **degree** is the highest power with non-zero coefficient. Degree 1, 2, 3 = linear, quadratic, cubic.
**Worked example.** p(x) = x²−3x−4 has degree 2; p(4) = 0, so 4 is a zero.
**Common errors.** Treating 1/x or √x as polynomial terms.

> **🧠 Mnemonic — Degree names**
> **L-Q-C: Linear 1, Quadratic 2, Cubic 3**
> L — Linear, degree 1 (a line)
> Q — Quadratic, degree 2 (quad = square)
> C — Cubic, degree 3 (cube)
> *Why it sticks:* square and cube already tell the power.

### 3.2 Geometrical meaning of the zeroes of a polynomial from its graph
**Key facts.** The zeroes are the x-coordinates where the graph meets the x-axis. A linear polynomial has 1 zero (straight line); a quadratic graph is a parabola with at most 2 zeroes; a cubic has at most 3.
**Worked example.** y = x²−4 cuts the x-axis at −2 and 2, so its zeroes are ±2.
**Common errors.** Reading the y-intercept as a zero; a parabola that does not touch the x-axis has no real zero.

### 3.3 Relationship between zeroes and coefficients for quadratic and cubic polynomials
**Rules**
1. Quadratic ax²+bx+c with zeroes α, β: α+β = −b/a; αβ = c/a.
2. Cubic ax³+bx²+cx+d with zeroes α, β, γ: Σα = −b/a; Σαβ = c/a; αβγ = −d/a.
**Worked example.** x²−5x+6: sum = 5, product = 6 → zeroes 2 and 3.
**Common errors.** Dropping the minus sign in −b/a; using wrong sign for −d/a.

> **🧠 Mnemonic — Sign pattern of Vieta's relations**
> **"Minus b, c, minus d — all over a"**
> −b/a — sum of zeroes
> c/a — sum of products in pairs (or product, for quadratic)
> −d/a — product of three zeroes
> *Why it sticks:* the signs alternate − , + , − down the coefficients.

### 3.4 Division algorithm for polynomials
**Rule.** p(x) = g(x) · q(x) + r(x), where r(x) = 0 or deg r < deg g.
**Worked example.** Divide x³−3x²+5x−3 by x²−2: quotient x−3, remainder 7x−9. Check: (x²−2)(x−3)+7x−9 = x³−3x²−2x+6+7x−9 ✓.
**Common errors.** Not arranging terms in descending powers; stopping when deg r ≥ deg g.

### 3.5 Finding all zeroes given some
**Method.** If α, β are zeroes, (x−α)(x−β) is a factor; divide the polynomial by it, then factorise the quotient.
**Worked example.** x³−4x²+x+6 has zeroes 2 and 3 (check). Product of factors (x−2)(x−3) = x²−5x+6; dividing gives x+1, so the third zero is −1.
**Common errors.** Sign mistakes in the factor (x+α instead of x−α).

### 3.6 Forming a polynomial from its zeroes
**Rule.** A quadratic with zeroes α, β is k[x² − (α+β)x + αβ].
**Worked example.** Zeroes 2, −3: sum = −1, product = −6 → x² + x − 6.
**Common errors.** Writing + (sum) instead of − (sum) as the middle coefficient.

---

## Chapter 4 — Pair of Linear Equations in Two Variables

### 4.1 Graphical representation and the three cases — intersecting, coincident and parallel lines
**Key facts.** Two lines in a plane: intersect at one point (unique solution), coincide (infinitely many), or are parallel (no solution).
**Worked example.** x+y=5, x−y=1 meet at (3, 2).
**Common errors.** Plotting with too few points or wrong scale.

### 4.2 Consistency and inconsistency and the ratio test on the coefficients
**Rules.** For a₁x+b₁y+c₁=0 and a₂x+b₂y+c₂=0:
1. a₁/a₂ ≠ b₁/b₂ → intersecting, consistent, unique solution.
2. a₁/a₂ = b₁/b₂ = c₁/c₂ → coincident, consistent, infinitely many.
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel, inconsistent, none.
**Worked example.** 2x+3y=7, 4x+6y=14 → ratios 1/2 each → coincident.

> **🧠 Mnemonic — Ratio test**
> **"Different = One, Same = Many, Almost-same = None"**
> Different a:b ratios — one solution
> All three ratios same — infinitely many
> a:b same but c differs — no solution
> *Why it sticks:* parallel lines are "almost the same" line, but never meet.

### 4.3 Algebraic solution by substitution, elimination and cross-multiplication
**Rules.** Substitution: express one variable and substitute. Elimination: make coefficients equal and add/subtract. Cross-multiplication: x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁).
**Worked example.** x+y=7, x−y=1: add → 2x=8, x=4, y=3.
**Common errors.** Sign errors when subtracting equations; forgetting to find the second variable.

### 4.4 Equations reducible to a pair of linear equations
**Method.** Substitute u = 1/x, v = 1/y (or similar) to get linear equations in u, v, solve, then revert.
**Worked example.** 2/x + 3/y = 13, 5/x − 4/y = −2: let u=1/x, v=1/y → 2u+3v=13, 5u−4v=−2 → u=2, v=3 → x=1/2, y=1/3.
**Common errors.** Reporting u, v as final answers.

### 4.5 Word problems — age, digits, speed, work, mixture, fraction
**Method.** Assign variables, form two equations, solve, check against the story.
**Worked example (digits).** Sum of digits is 9; reversing adds 27. Tens x, units y: x+y=9, (10y+x)−(10x+y)=27 → y−x=3 → y=6, x=3; number 36.
**Common errors.** Writing a two-digit number as xy instead of 10x+y; ignoring units in speed problems.

---

## Chapter 5 — Quadratic Equations

### 5.1 Standard form
**Definition.** A **quadratic equation** is ax² + bx + c = 0 with a ≠ 0.
**Worked example.** (x+1)² = 2(x−3) → x²+2x+1 = 2x−6 → x²+7 = 0 is quadratic (b = 0).
**Common errors.** Calling x(x+2)=x² quadratic (the x² cancels).

### 5.2 Solution by factorisation
**Method.** Split the middle term: find two numbers with product ac and sum b; factorise; equate each factor to zero.
**Worked example.** x²−5x+6=0 → (x−2)(x−3)=0 → x=2, 3.
**Common errors.** Cancelling x on both sides and losing the root x = 0.

### 5.3 Completing the square
**Method.** Divide by a, move constant, add (b/2a)² to both sides, take square roots.
**Worked example.** x²+6x−7=0 → (x+3)² = 16 → x+3=±4 → x=1 or −7.
**Common errors.** Adding the square on one side only.

### 5.4 The quadratic formula
**Rule.** x = [−b ± √(b²−4ac)] / 2a.
**Worked example.** 2x²−7x+3=0: D=49−24=25; x=(7±5)/4 = 3 or 1/2.
**Common errors.** Writing −b/2a ± √D (the 2a must divide the whole numerator).

> **🧠 Mnemonic — Quadratic formula song**
> **"x equals minus b, plus or minus the square root of b squared minus four a c, all over two a"**
> Chant to the tune of "Pop Goes the Weasel"
> *Why it sticks:* rhythm fixes the order of terms.

### 5.5 The discriminant and the nature of the roots — real and distinct, real and equal, no real roots
**Rules.** D = b²−4ac. D > 0: two distinct real roots; D = 0: two equal real roots (−b/2a); D < 0: no real roots.
**Worked example.** kx²−2x+1=0 has equal roots when 4−4k=0 → k=1.
**Common errors.** Applying D to equations with a = 0.

> **🧠 Mnemonic — Discriminant sign**
> **"Positive Pair, Zero Same, Negative None"**
> D > 0 — Pair of different real roots
> D = 0 — the roots are the Same
> D < 0 — None (real)
> *Why it sticks:* three short words map to three signs.

### 5.6 Relationship between roots and coefficients
**Rules.** α+β = −b/a; αβ = c/a; the equation is x² − (α+β)x + αβ = 0.
**Worked example.** x²−7x+12: roots sum 7, product 12 → 3 and 4.
**Common errors.** Sign of the sum.

### 5.7 Word problems reducible to a quadratic
**Method.** Form the equation, solve, reject roots that are negative or not meaningful (length, age, time).
**Worked example.** Product of two consecutive positive integers is 306: x(x+1)=306 → x²+x−306=0 → x=17 (−18 rejected).
**Common errors.** Not rejecting an inadmissible root.

---

## Chapter 6 — Progressions

### 6.1 Arithmetic progression — first term, common difference, nth term, sum of the first n terms
**Definition.** An **AP** is a sequence where each term differs from the previous by a constant **d**.
**Rules**
1. aₙ = a + (n−1)d
2. Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l)
**Worked example.** AP 3, 7, 11: a₁₀ = 3+9×4 = 39; S₁₀ = 5(3+39) = 210.
**Common errors.** Using nd instead of (n−1)d.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d"; "half n, first plus last"**
> aₙ — a + (n−1)d
> Sₙ — (n/2)(first + last)
> *Why it sticks:* Gauss pairing — average of first and last times the count.

### 6.2 Arithmetic mean
**Definition.** If a, A, b are in AP, A = (a+b)/2 is the **arithmetic mean**.
**Worked example.** AM of 7 and 13 = 10.
**Common errors.** Confusing with the mean of n terms.

### 6.3 Problems on AP
**Key facts.** If three terms are in AP, take a−d, a, a+d; for four, a−3d, a−d, a+d, a+3d. Sum of n natural numbers = n(n+1)/2.
**Worked example.** Three numbers in AP, sum 27, product 693 (a=9): (9−d)·9·(9+d)=693 → 81−d²=77 → d=±2: 7, 9, 11.
**Common errors.** Using a general a, d without simplifying the chosen terms.

### 6.4 Geometric progression — common ratio, nth term, geometric mean
**Definition.** A **GP** has a constant ratio **r** between successive terms.
**Rules.** aₙ = a rⁿ⁻¹. If a, G, b are in GP, G = √(ab).
**Worked example.** GP 2, 6, 18: r=3; a₅ = 2×3⁴ = 162; GM of 4 and 9 = 6.
**Common errors.** Using r(n) instead of rⁿ⁻¹.

### 6.5 Sum of a GP (introductory)
**Rule.** Sₙ = a(rⁿ−1)/(r−1) for r > 1; = a(1−rⁿ)/(1−r) for r < 1.
**Worked example.** 1+2+4+8+16: S₅ = (2⁵−1)/(2−1) = 31.
**Common errors.** Sign mix-ups with r < 1.

### 6.6 Identifying and applying progressions in patterns and word problems
**Method.** Check differences (AP) or ratios (GP).
**Worked example.** Seats in rows: 20, 22, 24… 30 rows. a₃₀ = 20+29×2 = 78; total = 15(20+78) = 1470.
**Common errors.** Applying AP to a doubling pattern.

---

## Chapter 7 — Coordinate Geometry

### 7.1 Distance formula and its derivation
**Rule.** Distance between (x₁, y₁) and (x₂, y₂) = √[(x₂−x₁)² + (y₂−y₁)²], derived from Pythagoras on the right triangle formed with the axes.
**Worked example.** (2, 3) to (6, 6): √(16+9) = 5.
**Common errors.** Forgetting to square-root; sign slip in differences.

### 7.2 Collinearity and the condition for it
**Rule.** Points A, B, C are collinear if AB + BC = AC (largest = sum of other two), or area of triangle = 0.
**Worked example.** (1,1), (2,2), (3,3): AB = BC = √2, AC = 2√2 ✓ collinear.
**Common errors.** Checking only two distances.

### 7.3 Section formula — internal division, midpoint
**Rules.** Point dividing the join in ratio m:n internally: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)). Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).
**Worked example.** Divide (1,2) and (7,8) in 1:2: ((7+2)/3, (8+4)/3) = (3, 4).
**Common errors.** Swapping m and n.

> **🧠 Mnemonic — Section formula cross-multiplication**
> **"m with the far point, n with the near point"**
> m multiplies x₂ (the second point)
> n multiplies x₁ (the first point)
> *Why it sticks:* the ratio m:n weights the opposite end.

### 7.4 Centroid of a triangle
**Rule.** G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3); medians meet in the ratio 2:1.
**Worked example.** (0,0), (6,0), (3,9) → G = (3, 3).
**Common errors.** Dividing by 2.

### 7.5 Area of a triangle from its vertices
**Rule.** Area = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|.
**Worked example.** (0,0), (4,0), (0,3): ½|0 + 4(3−0) + 0| = 6.
**Common errors.** Omitting the modulus (negative area).

### 7.6 Area of a quadrilateral by triangulation
**Method.** Split along a diagonal into two triangles and add their areas.
**Worked example.** (0,0), (4,0), (4,3), (0,3): two triangles, 6 + 6 = 12.
**Common errors.** Taking vertices out of order.

### 7.7 Slope of a line and the condition for parallel and perpendicular lines
**Rules.** Slope m = (y₂−y₁)/(x₂−x₁) = tan θ. Parallel: m₁ = m₂. Perpendicular: m₁m₂ = −1.
**Worked example.** (1,2),(3,6): m = 2; a perpendicular line has slope −1/2.
**Common errors.** Inverting the ratio (Δx/Δy).

### 7.8 The straight line
**Rules.** y = mx + c (slope–intercept); y − y₁ = m(x − x₁) (point–slope).
**Worked example.** Line through (1, 2) with slope 3: y − 2 = 3(x−1) → y = 3x − 1.
**Common errors.** Using c as the x-intercept.

---

## Chapter 8 — Similar Triangles

### 8.1 Similar figures and the meaning of similarity
**Definition.** Figures are **similar** if corresponding angles are equal and corresponding sides are in the same ratio.
**Key facts.** All circles are similar; all squares are similar; congruent figures are similar but not conversely.
**Common errors.** Believing equal angles alone make quadrilaterals similar (true only for triangles).

### 8.2 Basic Proportionality Theorem (Thales) and its converse, with proof
**Statement.** A line parallel to one side of a triangle, cutting the other two, divides them in the same ratio: AD/DB = AE/EC.
**Proof outline.** Join BE, CD. Triangles ADE and BDE share the base DE and lie between the same parallels → equal areas; so ar(ADE)/ar(BDE) = AD/DB (same height) and ar(ADE)/ar(CDE) = AE/EC; since ar(BDE) = ar(CDE), AD/DB = AE/EC. **Converse:** if a line divides two sides in the same ratio, it is parallel to the third side.
**Common errors.** Taking ratio AD/AB with AE/EC.

### 8.3 Criteria for similarity — AAA/AA, SSS, SAS
**Rules.** AA: two angles equal. SSS: three sides proportional. SAS: one angle equal and including sides proportional.
**Worked example.** Triangles with sides 3,4,5 and 6,8,10 are similar by SSS (ratio 1:2).
**Common errors.** Using SSA; non-included angle for SAS.

> **🧠 Mnemonic — Similarity tests**
> **AA, SSS, SAS — "All Angles, Sides Same, Sides And angle"**
> AA — two Angles equal
> SSS — Sides all proportional
> SAS — Sides proportional with included Angle
> *Why it sticks:* similarity needs ratio, not equality — only the acronym letters change.

### 8.4 Areas of similar triangles and the ratio-of-squares theorem
**Rule.** ar(△ABC)/ar(△PQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)².
**Worked example.** Sides in ratio 2:3 → areas in ratio 4:9.
**Common errors.** Using the side ratio as area ratio.

### 8.5 Pythagoras theorem and its converse, proved by similarity
**Rule.** In a right triangle, hypotenuse² = sum of squares of the other two sides. Proof: the altitude from the right angle creates triangles similar to the whole and to each other, giving AB² = BD·BC and AC² = DC·BC; adding gives BC². **Converse:** if a² + b² = c², the angle opposite c is a right angle.
**Worked example.** 5, 12, 13: 25+144 = 169, so right-angled.
**Common errors.** Applying the converse by squaring the wrong side as hypotenuse.

### 8.6 Applications including heights and distances by shadow
**Method.** At the same time of day, objects and their shadows form similar right triangles.
**Worked example.** A 1.5 m stick casts 2 m shadow; a tower casts 40 m shadow → height = 1.5×40/2 = 30 m.
**Common errors.** Mixing units.

---

## Chapter 9 — Tangents and Secants to a Circle

### 9.1 Tangent to a circle and the number of tangents from a point
**Definition.** A **tangent** touches the circle at exactly one point (point of contact). A **secant** cuts it at two points.
**Key facts.** From a point inside: no tangent; on the circle: one; outside: two.
**Common errors.** Confusing secant and tangent.

### 9.2 The tangent is perpendicular to the radius at the point of contact, with proof
**Theorem.** The tangent at any point is perpendicular to the radius through the point of contact.
**Proof.** Take Q on the tangent other than P; OQ > OP (Q is outside the circle), so OP is the shortest distance from O to the tangent line, hence OP ⟂ tangent.
**Common errors.** Assuming the perpendicular without proof in an exam asking for proof.

### 9.3 Lengths of tangents from an external point are equal, with proof
**Theorem.** PA = PB for tangents PA, PB from P.
**Proof.** In △OAP and △OBP: OA = OB (radii), OP common, ∠OAP = ∠OBP = 90° → RHS congruence → PA = PB.
**Worked example.** PA = 12 cm, radius 5 cm: OP = √(144+25) = 13 cm.
**Common errors.** Forgetting the right angle at contact.

### 9.4 Construction of tangents to a circle from an external point
**Steps.** Join O to P; bisect OP at M; draw a circle with centre M and radius MO; it cuts the given circle at A and B; join PA and PB. (Angle in a semicircle = 90°.)
**Common errors.** Wrong radius for the auxiliary circle.

### 9.5 Segment of a circle — area of the minor and major segment
**Rules.** Area of sector = (θ/360°)πr². Minor segment = sector − triangle = (θ/360°)πr² − ½r² sinθ. Major segment = πr² − minor segment.
**Worked example.** r = 14 cm, θ = 90°: sector = ¼×22/7×196 = 154; triangle = ½×14×14 = 98; segment = 56 cm².
**Common errors.** Using the triangle formula with the wrong base.

### 9.6 Area cut off by a chord
**Method.** The area between a chord and the arc is the segment; find it as sector minus triangle (or plus, if the centre is on the other side).
**Worked example.** Chord of a circle r = 10 subtending 60°: sector = (60/360)π100 = 52.4; triangle (equilateral, side 10) = 43.3; segment ≈ 9.1.
**Common errors.** Subtracting triangle area when the angle exceeds 180°.

---

## Chapter 10 — Mensuration

### 10.1 Surface area and volume of combinations of solids — cone on a cylinder, hemisphere on a cylinder, and similar composites
**Rules.** Cylinder: CSA 2πrh, V = πr²h. Cone: CSA πrl, V = ⅓πr²h, l² = r²+h². Sphere: 4πr², V = 4/3πr³. Hemisphere: CSA 2πr², TSA 3πr², V = 2/3πr³.
**Key facts.** Total surface area of a composite = sum of the **exposed** surfaces only; volume = sum of volumes.
**Worked example.** A cone on a hemisphere (r = 3, cone h = 4): l = 5; CSA = π·3·5 + 2π·9 = 33π.
**Common errors.** Adding the joining base areas.

> **🧠 Mnemonic — Solid formulae**
> **"Cone is a third of a cylinder; sphere is four-thirds pi r cubed"**
> ⅓ — cone from cylinder
> 4/3 — sphere volume
> 2/3 — hemisphere volume
> *Why it sticks:* three cones fill one cylinder.

### 10.2 Conversion of a solid from one shape to another and the conservation of volume
**Rule.** When a solid is melted and recast, volume stays the same; number of pieces = volume of big / volume of small.
**Worked example.** Sphere r = 3 recast into wires of radius 0.1 cm: 4/3π27 = π(0.01)h → h = 36/0.01 = 3600 cm.
**Common errors.** Equating surface areas.

### 10.3 Frustum of a cone — surface area and volume
**Rules.** Volume = ⅓πh(r₁² + r₂² + r₁r₂); slant l = √(h² + (r₁−r₂)²); CSA = π(r₁+r₂)l; TSA = π(r₁+r₂)l + πr₁² + πr₂².
**Worked example.** r₁ = 8, r₂ = 4, h = 3: l = 5; CSA = π·12·5 = 60π.
**Common errors.** Using h in place of l for CSA.

### 10.4 Problems on cost, capacity and material
**Method.** Cost = area (or volume) × rate; capacity in litres: 1000 cm³ = 1 L.
**Worked example.** Bucket frustum volume 8800 cm³ = 8.8 L.
**Common errors.** Unit conversion between m³, cm³ and litres.

---

## Chapter 11 — Trigonometry

### 11.1 Trigonometric ratios of an acute angle in a right triangle — sine, cosine, tangent and their reciprocals
**Definitions.** sin θ = opp/hyp; cos θ = adj/hyp; tan θ = opp/adj; cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.
**Worked example.** 3-4-5 triangle: sin = 3/5, cos = 4/5, tan = 3/4.
**Common errors.** Mislabelling opposite/adjacent relative to θ.

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH CAH TOA**
> S — Sin = Opposite/Hypotenuse
> C — Cos = Adjacent/Hypotenuse
> T — Tan = Opposite/Adjacent
> *Why it sticks:* the standard chant; say it as one Hawaiian word.

### 11.2 Ratios of 0°, 30°, 45°, 60° and 90°
| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |
**Common errors.** tan 90° is undefined, not 0 or ∞ as a number.

> **🧠 Mnemonic — Sine table**
> **√0, √1, √2, √3, √4 all over 2**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2
> cos is the same list reversed
> *Why it sticks:* a counting pattern 0-1-2-3-4 under the root.

### 11.3 Trigonometric ratios of complementary angles
**Rules.** sin(90°−θ) = cos θ; cos(90°−θ) = sin θ; tan(90°−θ) = cot θ; cot(90°−θ) = tan θ; sec(90°−θ) = cosec θ; cosec(90°−θ) = sec θ.
**Worked example.** sin 65° / cos 25° = 1; tan 35° · tan 55° = tan 35° cot 35° = 1.
**Common errors.** Applying it to angles that do not sum to 90°.

### 11.4 Trigonometric identities — sin²θ + cos²θ = 1 and its two derived forms
**Rules.** sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
**Worked example.** If sin θ = 3/5, cos θ = 4/5, tan = 3/4, and 1 + 9/16 = 25/16 = sec² ✓.
**Common errors.** Writing sin²θ as sin θ².

> **🧠 Mnemonic — Identity trio**
> **"One plus tan-squared is sec-squared; one plus cot-squared is cosec-squared"**
> Divide sin²+cos²=1 by cos² to get the tan/sec form
> Divide by sin² to get the cot/cosec form
> *Why it sticks:* derive the two others in one line from the first.

### 11.5 Evaluating and simplifying expressions
**Method.** Replace tan, cot, sec, cosec by sin and cos; use standard values.
**Worked example.** sin 30° cos 60° + sin 60° cos 30° = ¼ + ¾ = 1.
**Common errors.** Arithmetic slips in surds.

### 11.6 Proving identities
**Method.** Start from the more complex side; convert to sin and cos; simplify to the other side. Never move terms across the equals sign.
**Worked example.** Prove (1 − cos²θ)(1 + cot²θ) = 1: sin²θ × cosec²θ = sin²θ/sin²θ = 1.
**Common errors.** Working both sides at once.

---

## Chapter 12 — Applications of Trigonometry

### 12.1 Line of sight, angle of elevation and angle of depression
**Definitions.** **Line of sight:** line from the eye to the object. **Angle of elevation:** angle above horizontal when looking up. **Angle of depression:** angle below horizontal when looking down.
**Key facts.** Angle of depression from the top equals angle of elevation from the bottom (alternate angles).
**Common errors.** Measuring the angle from the vertical.

### 12.2 Heights and distances — single-observer and two-observer problems
**Method.** Draw a right triangle; use tan θ = height/distance.
**Worked example.** At 30 m from a tower, elevation is 60°: h = 30 tan 60° = 30√3 ≈ 52 m.
**Common errors.** Using sin where tan is needed.

### 12.3 Problems involving two objects, a moving observer, or an object at two positions
**Method.** Use two equations in two unknowns (height h and distance x), e.g. h = x tan α, h = (x+d) tan β.
**Worked example.** From two points 20 m apart in line, elevations 60° and 30°: h = x√3, h = (x+20)/√3 → 3x = x+20 → x = 10, h = 10√3.
**Common errors.** Taking the second distance as x−d instead of x+d.

### 12.4 Drawing and labelling the figure as the first step
**Key facts.** Mark right angles, given lengths, unknown h, angle of elevation at the observer's eye.
**Common errors.** Ignoring the height of the observer.

### 12.5 Practical measurement
**Method.** Use a clinometer (angle) and measuring tape (distance) to find heights of trees and buildings in school; verify with a calculation.
**Common errors.** Not adding the eye-level height to the result.

---

## Chapter 13 — Probability

### 13.1 Theoretical (classical) probability and its definition
**Definition.** P(E) = number of outcomes favourable to E / total number of equally likely outcomes.
**Worked example.** P(even on a die) = 3/6 = 1/2.
**Common errors.** Counting outcomes that are not equally likely.

### 13.2 Sample space and equally likely outcomes
**Definition.** The **sample space** is the set of all possible outcomes. Two coins: {HH, HT, TH, TT}; one die: {1…6}; two dice: 36 outcomes.
**Common errors.** Treating HT and TH as the same.

### 13.3 Complementary events and P(E) + P(not E) = 1
**Rule.** P(E′) = 1 − P(E).
**Worked example.** P(rain) = 0.3 → P(no rain) = 0.7.

### 13.4 Impossible and sure events
**Key facts.** Impossible event: P = 0; sure event: P = 1.
**Worked example.** P(getting 7 on one die) = 0.

### 13.5 Probability problems with coins, dice, cards and balls
**Key facts.** A deck has 52 cards: 4 suits × 13; 26 red, 26 black; 12 face cards; 4 aces.
**Worked example.** P(king) = 4/52 = 1/13. Bag with 3 red, 5 blue: P(red) = 3/8. Two dice, sum 8: (2,6)(3,5)(4,4)(5,3)(6,2) → 5/36.
**Common errors.** Not reducing; changing the total after drawing without replacement.

> **🧠 Mnemonic — Deck of cards**
> **"4 suits, 13 each, 12 faces, 26 red"**
> 4 suits — spade, club, heart, diamond
> 13 — cards per suit
> 12 — face cards (J, Q, K × 4)
> 26 — red (hearts + diamonds)
> *Why it sticks:* the counts follow the order you say them: suits, size, faces, colour.

### 13.6 Empirical vs theoretical probability compared
**Key facts.** Empirical probability = number of trials with the event / total trials; it approaches the theoretical value as trials increase.
**Worked example.** 100 coin tosses give 56 heads: empirical 0.56 vs theoretical 0.5.

### 13.7 The range 0 ≤ P(E) ≤ 1
**Rule.** Probability is never negative or greater than 1. Sum of probabilities of all outcomes = 1.
**Common errors.** Reporting probability as 3/2 or −0.2.

---

## Chapter 14 — Statistics

### 14.1 Mean of grouped data — direct, assumed-mean and step-deviation methods
**Rules**
1. Direct: x̄ = Σfᵢxᵢ / Σfᵢ (xᵢ = class mark = (lower + upper)/2).
2. Assumed mean: x̄ = a + Σfᵢdᵢ/Σfᵢ, dᵢ = xᵢ − a.
3. Step deviation: x̄ = a + h·Σfᵢuᵢ/Σfᵢ, uᵢ = (xᵢ − a)/h.
**Worked example.** Classes 0–10, 10–20, 20–30 with f = 2, 3, 5: x = 5, 15, 25; Σfx = 10+45+125 = 180; Σf = 10 → mean 18.
**Common errors.** Using class limit rather than class mark; forgetting h.

### 14.2 Mode of grouped data and the modal class formula
**Rule.** Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h, where l = lower limit of modal class (highest frequency), f₁ its frequency, f₀ previous, f₂ next, h class width.
**Worked example.** Modal class 20–30, l=20, f₁=12, f₀=5, f₂=7, h=10: Mode = 20 + (7/12)×10 = 25.83.
**Common errors.** Taking classes as non-uniform width; swapping f₀ and f₂.

### 14.3 Median of grouped data and the median class formula
**Rule.** Median = l + [(n/2 − cf)/f] × h, where cf = cumulative frequency before the median class.
**Worked example.** n = 50; median class has cumulative 18 before it, f = 14, l = 20, h = 10: 20 + (25−18)/14×10 = 25.
**Common errors.** Using cf of the median class itself.

### 14.4 Cumulative frequency distributions — less than and more than type
**Key facts.** "Less than" cf adds frequencies from the lowest class upward against upper limits; "more than" cf is from the top downward against lower limits.
**Common errors.** Using the wrong limit (lower vs upper).

### 14.5 The ogive and finding the median graphically
**Method.** Plot (upper limit, less-than cf) and (lower limit, more-than cf); join smoothly. The x-coordinate of the intersection of the two ogives, or of the point at n/2 on the less-than ogive, is the median.
**Common errors.** Plotting points at class marks.

### 14.6 The empirical relationship between mean, median and mode
**Rule.** Mode = 3 Median − 2 Mean.
**Worked example.** Median 40, mean 38 → Mode = 120 − 76 = 44.
**Common errors.** Wrong coefficient order.

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median − 2 Mean: Mode is 3-2"**
> 3 — multiplies Median
> 2 — multiplies Mean (subtracted)
> *Why it sticks:* the numbers 3 then 2 run in the order Median, Mean.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Lemma form | **DQR: Dividend = Divisor × Quotient + Remainder** | D — Dividend (a); Q — Quotient times divisor (bq); R — Remainder (r), always smaller than divisor |
| 2 | HCF vs LCM powers | **HCF = Hardly Common, Few; LCM = Largest, Collect-all-Members** | H — HCF: common primes only, smallest power; L — LCM: all primes, largest power |
| 3 | Log laws | **PQP: Product → plus, Quotient → minus, Power → in front** | P — Product becomes sum; Q — Quotient becomes difference; P — Power comes in front as multiplier |
| 4 | Set operation symbols | **U-cup, I-cap, D-"but not"** | ∪ — Union (cup holds everything: "or"); ∩ — Intersection (cap covers only the shared part: "and"); − — Difference: first "but not" second |
| 5 | Degree names | **L-Q-C: Linear 1, Quadratic 2, Cubic 3** | L — Linear, degree 1 (a line); Q — Quadratic, degree 2 (quad = square); C — Cubic, degree 3 (cube) |
| 6 | Sign pattern of Vieta's relations | **"Minus b, c, minus d — all over a"** | −b/a — sum of zeroes; c/a — sum of products in pairs (or product, for quadratic); −d/a — product of three zeroes |
| 7 | Ratio test | **"Different = One, Same = Many, Almost-same = None"** | Different a:b ratios — one solution; All three ratios same — infinitely many; a:b same but c differs — no solution |
| 8 | Quadratic formula song | **"x equals minus b, plus or minus the square root of b squared minus four a c, all over two a"** | Chant to the tune of "Pop Goes the Weasel" |
| 9 | Discriminant sign | **"Positive Pair, Zero Same, Negative None"** | D > 0 — Pair of different real roots; D = 0 — the roots are the Same; D < 0 — None (real) |
| 10 | AP formulas | **"a plus n-minus-one d"; "half n, first plus last"** | aₙ — a + (n−1)d; Sₙ — (n/2)(first + last) |
| 11 | Section formula cross-multiplication | **"m with the far point, n with the near point"** | m multiplies x₂ (the second point); n multiplies x₁ (the first point) |
| 12 | Similarity tests | **AA, SSS, SAS — "All Angles, Sides Same, Sides And angle"** | AA — two Angles equal; SSS — Sides all proportional; SAS — Sides proportional with included Angle |
| 13 | Solid formulae | **"Cone is a third of a cylinder; sphere is four-thirds pi r cubed"** | ⅓ — cone from cylinder; 4/3 — sphere volume; 2/3 — hemisphere volume |
| 14 | SOH-CAH-TOA | **SOH CAH TOA** | S — Sin = Opposite/Hypotenuse; C — Cos = Adjacent/Hypotenuse; T — Tan = Opposite/Adjacent |
| 15 | Sine table | **√0, √1, √2, √3, √4 all over 2** | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2; cos is the same list reversed |
| 16 | Identity trio | **"One plus tan-squared is sec-squared; one plus cot-squared is cosec-squared"** | Divide sin²+cos²=1 by cos² to get the tan/sec form; Divide by sin² to get the cot/cosec form |
| 17 | Deck of cards | **"4 suits, 13 each, 12 faces, 26 red"** | 4 suits — spade, club, heart, diamond; 13 — cards per suit; 12 — face cards (J, Q, K × 4); 26 — red (hearts + diamonds) |
| 18 | Empirical relation | **"Mode = 3 Median − 2 Mean: Mode is 3-2"** | 3 — multiplies Median; 2 — multiplies Mean (subtracted) |

---

## Sources
- *Mathematics, Class 10*, SCERT Telangana (standard chapter treatment; textbook contents page not re-checked).
- NCERT Class 10 Mathematics for standard proofs and formulae.
- Parent syllabus file: `../TS_Class-10.md` §4.1.
