---
notes_for: school|MP|Class-11
board: MPBSE
board_full: Madhya Pradesh Board of Secondary Education (MPBSE)
state: MP
level: Class 11 (Senior Secondary, Commerce)
subject: Mathematics
textbook: *Mathematics — Textbook for Class XI* (NCERT)
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-12
---

# Madhya Pradesh (MPBSE) Class 11 Commerce — Mathematics: Complete Study Notes
*Based on the syllabus in `../MP_Class-11_Commerce.md` · Textbook: *Mathematics — Textbook for Class XI* (NCERT)*

## How to use these notes
These notes cover the fourteen Class XI units listed in the Madhya Pradesh syllabus (taken from MP syllabus §4.4, with sub-topic detail from the companion Science-PCM file). Every listed sub-topic has its own `###` heading in syllabus order. Each gives a definition, key facts, rules, a worked example, common errors and, where there is a list or sequence, a memory trigger marked 🧠. All mnemonics are collected in the Master List at the end. Figures in examples are illustrative.

---

## Unit 1 — Sets

### 1.1 Sets and their representation

**Definition.** A **set** is a well-defined collection of distinct objects.

**Key facts**
1. Roster (tabular) form lists elements; set-builder form gives a property.
2. N, Z, Q, R denote natural numbers, integers, rationals and reals.
3. Intervals: (a,b) open, [a,b] closed.

**Worked example**

Write {x : x is a prime less than 10} in roster form: {2, 3, 5, 7}.

**Common errors**
- Repeating an element in roster form.

> **🧠 Mnemonic — number sets**
> **N Z Q R**
> N — Natural
> Z — Integers (Zahlen)
> Q — Rationals (Quotient)
> R — Reals
> *Why it sticks:* small inside big.

### 1.2 Empty, finite, infinite and equal sets

**Definition.** An **empty set** has no elements; a **finite set** has a countable number of elements; sets are **equal** if they have the same elements.

**Key facts**
1. Empty set is {} or ∅.
2. {∅} is not empty; it has one element.
3. Equal sets: A = B if A ⊆ B and B ⊆ A.

**Worked example**

{x : x² = 4, x odd} = ∅.

**Common errors**
- Writing the empty set as {0}.

### 1.3 Subsets, power set and universal set

**Definition.** A set **A is a subset of B** if every element of A is in B; the **power set** P(A) is the set of all subsets; the **universal set** U contains all sets under study.

**Key facts**
1. If n(A) = n then n(P(A)) = 2ⁿ.
2. Every set is a subset of itself; ∅ is a subset of every set.

**Rules**
n(P(A)) = 2ⁿ.

**Worked example**

A = {1, 2}: P(A) = {∅, {1}, {2}, {1,2}}; 2² = 4.

**Common errors**
- Using ∈ for ⊆.

### 1.4 Venn diagrams

**Definition.** A **Venn diagram** represents sets by closed regions inside a rectangle denoting U.

**Key facts**
1. Overlapping circles show intersection.

**Worked example**

A ∩ B is the overlap region.

**Common errors**
- Drawing disjoint sets as overlapping.

### 1.5 Union, intersection, difference and complement of sets and their properties

**Definition.** **Union** A ∪ B has elements in A or B; **intersection** A ∩ B in both; **difference** A − B in A not B; **complement** A′ = U − A.

**Key facts**
1. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
2. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
3. Commutative, associative and distributive laws.

**Rules**
n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example**

In a class 30 like tea, 20 coffee, 10 both: n(A ∪ B) = 30 + 20 − 10 = 40.

**Common errors**
- Forgetting to subtract the overlap.

> **🧠 Mnemonic — De Morgan**
> **Break the line, change the sign**
> Complement of a union is the intersection of complements
> Complement of an intersection is the union of complements
> *Why it sticks:* breaking the bar flips ∪ and ∩.


---

## Unit 2 — Relations and Functions

### 2.1 Ordered pairs and Cartesian product

**Definition.** The **Cartesian product** A × B is the set of all ordered pairs (a, b) with a ∈ A, b ∈ B.

**Key facts**
1. n(A × B) = n(A) · n(B).
2. (a, b) ≠ (b, a) unless a = b.

**Rules**
n(A × B) = n(A) × n(B).

**Worked example**

A = {1, 2}, B = {3}: A × B = {(1,3), (2,3)}.

**Common errors**
- Treating A × B = B × A.

### 2.2 Relations — domain, co-domain and range

**Definition.** A **relation** from A to B is a subset of A × B.

**Key facts**
1. Domain: set of first elements; range: set of second elements.
2. Number of relations from A to B = 2^(n(A)·n(B)).

**Worked example**

R = {(1,2), (2,4)}: domain {1,2}, range {2,4}.

**Common errors**
- Confusing range and co-domain.

### 2.3 Functions as a special kind of relation

**Definition.** A **function** from A to B assigns to each element of A exactly one element of B.

**Key facts**
1. Every element of the domain has a unique image.
2. Vertical line test.

**Worked example**

f(x) = x² on R is a function; x = ±y² is not.

**Common errors**
- Allowing one input to give two outputs.

### 2.4 Real-valued functions and their graphs

**Definition.** Standard real functions.

**Key facts**
1. Constant, identity, polynomial, rational, modulus |x|, signum, exponential, logarithmic, greatest integer [x].
2. [x] is the largest integer ≤ x; [−1.5] = −2.

**Worked example**

|−3| = 3; [2.7] = 2; sgn(−5) = −1.

**Common errors**
- Taking [−1.5] as −1.

> **🧠 Mnemonic — function types**
> **CIPRMSEL G**
> C — Constant
> I — Identity
> P — Polynomial
> R — Rational
> M — Modulus
> S — Signum
> E — Exponential
> L — Logarithmic
> G — Greatest integer
> *Why it sticks:* read in the order of the syllabus.

### 2.5 Algebra of real functions

**Definition.** Functions can be added, subtracted, multiplied and divided.

**Key facts**
1. (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x) g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0.

**Worked example**

f = x, g = x²: (f + g)(2) = 2 + 4 = 6.

**Common errors**
- Dividing where g(x) = 0.


---

## Unit 3 — Trigonometric Functions

### 3.1 Positive and negative angles; radian and degree measure

**Definition.** An **angle** is positive when measured anticlockwise; one **radian** is the angle subtended at the centre by an arc equal to the radius.

**Key facts**
1. π radians = 180°.
2. Arc length l = rθ (θ in radians).

**Rules**
Radians = degrees × π/180; l = rθ.

**Worked example**

60° = 60π/180 = π/3 rad.

**Common errors**
- Using degrees in l = rθ.

### 3.2 Trigonometric functions and their graphs

**Definition.** Functions sin, cos, tan, cot, sec, cosec defined on the unit circle.

**Key facts**
1. sin and cos have period 2π; tan has period π.
2. Range of sin, cos: [−1, 1].
3. Signs: ASTC by quadrant.

**Worked example**

sin(150°) = sin(30°) = 1/2 (second quadrant positive).

**Common errors**
- Wrong sign in a quadrant.

> **🧠 Mnemonic — quadrant signs**
> **All Students Take Coffee**
> A — All positive in I
> S — Sine in II
> T — Tangent in III
> C — Cosine in IV
> *Why it sticks:* standard ASTC rule.

### 3.3 Trigonometric identities

**Definition.** Identities hold for all permitted angles.

**Key facts**
1. sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.

**Worked example**

If sin x = 3/5 (x acute): cos x = √(1 − 9/25) = 4/5.

**Common errors**
- Forgetting the sign of the root.

### 3.4 Sum and difference formulae

**Definition.** Formulae for compound angles.

**Key facts**
1. sin(A ± B) = sinA cosB ± cosA sinB.
2. cos(A ± B) = cosA cosB ∓ sinA sinB.
3. tan(A ± B) = (tanA ± tanB)/(1 ∓ tanA tanB).

**Worked example**

sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4.

**Common errors**
- Wrong sign in cos(A + B).

### 3.5 Multiple- and sub-multiple-angle formulae

**Definition.** Double and triple angle results.

**Key facts**
1. sin2x = 2 sinx cosx; cos2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x.
2. tan2x = 2tanx/(1 − tan²x).
3. sin3x = 3sinx − 4sin³x.

**Worked example**

If cos x = 3/5: cos2x = 2(9/25) − 1 = −7/25.

**Common errors**
- Writing sin2x = 2 sinx.

### 3.6 General solution of trigonometric equations

**Definition.** The **general solution** lists all angles satisfying the equation.

**Key facts**
1. sinx = 0: x = nπ; cosx = 0: x = (2n+1)π/2; tanx = 0: x = nπ.
2. sinx = sinα: x = nπ + (−1)ⁿα.
3. cosx = cosα: x = 2nπ ± α; tanx = tanα: x = nπ + α.

**Worked example**

cosx = 1/2 → x = 2nπ ± π/3.

**Common errors**
- Giving only the principal solution.


---

## Unit 4 — Complex Numbers and Quadratic Equations

### 4.1 Need for complex numbers

**Definition.** x² + 1 = 0 has no real root; define i = √−1.

**Key facts**
1. i² = −1; iⁿ cycles with period 4: i, −1, −i, 1.

**Worked example**

i⁷ = i⁴·i³ = −i.

**Common errors**
- Writing √−4 = −2.

> **🧠 Mnemonic — powers of i**
> **i, -1, -i, 1**
> i¹ = i
> i² = −1
> i³ = −i
> i⁴ = 1
> *Why it sticks:* cycle of four.

### 4.2 Algebraic properties

**Definition.** A complex number is z = a + ib.

**Key facts**
1. Addition, multiplication follow the usual rules with i² = −1.
2. Division: multiply by the conjugate.

**Worked example**

(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 5 + i.

**Common errors**
- Forgetting i² = −1.

### 4.3 The Argand plane

**Definition.** Plot z = a + ib as the point (a, b).

**Key facts**
1. x-axis real axis; y-axis imaginary axis.

**Worked example**

3 − 4i is plotted at (3, −4).

**Common errors**
- Plotting (b, a).

### 4.4 Modulus and conjugate

**Definition.** |z| = √(a² + b²); conjugate z̄ = a − ib.

**Key facts**
1. z z̄ = |z|²; 1/z = z̄/|z|².
2. Argument arg z = tan⁻¹(b/a) with quadrant care.

**Worked example**

|3 + 4i| = 5.

**Common errors**
- Taking |z| = a + b.

### 4.5 Solution of a quadratic equation with real coefficients in the complex number system

**Definition.** For ax² + bx + c = 0 with D = b² − 4ac < 0 the roots are complex conjugates.

**Key facts**
1. x = (−b ± √D)/(2a).

**Rules**
x = [−b ± √(b² − 4ac)] / 2a.

**Worked example**

x² + 2x + 5 = 0: D = −16, x = (−2 ± 4i)/2 = −1 ± 2i.

**Common errors**
- Giving real roots when D < 0.


---

## Unit 5 — Linear Inequalities

### 5.1 Linear inequalities in one variable — algebraic solution and number line

**Definition.** A linear inequality compares two linear expressions with <, >, ≤, ≥.

**Key facts**
1. Adding or subtracting the same number keeps the sign.
2. Multiplying or dividing by a negative reverses the sign.
3. Solid dot for ≤ and ≥; open for < and >.

**Worked example**

−3x < 9 → x > −3.

**Common errors**
- Not reversing the sign.

### 5.2 Graphical solution of linear inequalities in two variables

**Definition.** Draw the line, then shade the half-plane using a test point.

**Key facts**
1. Dashed line for strict inequality.

**Worked example**

x + y ≥ 2: shade side containing (2, 2) as test point: 4 ≥ 2 true.

**Common errors**
- Testing a point on the line.

### 5.3 Systems of linear inequalities in two variables

**Definition.** The solution is the common region of all inequalities.

**Key facts**
1. Include x ≥ 0, y ≥ 0 when given.

**Worked example**

x ≥ 0, y ≥ 0, x + y ≤ 4 gives a triangle.

**Common errors**
- Shading the union rather than the intersection.


---

## Unit 6 — Permutations and Combinations

### 6.1 Fundamental principle of counting

**Definition.** If one task can be done in m ways and another in n ways, then both in sequence in m × n ways (multiplication); either one in m + n ways (addition).

**Key facts**
1. Multiplication for 'and', addition for 'or'.

**Worked example**

3 shirts and 2 trousers: 6 outfits.

**Common errors**
- Adding when multiplication applies.

### 6.2 Factorial notation

**Definition.** n! = n(n − 1) … 1; 0! = 1.

**Key facts**
1. n! = n (n − 1)!.

**Worked example**

5! = 120.

**Common errors**
- Taking 0! = 0.

### 6.3 Permutations

**Definition.** A **permutation** is an arrangement.

**Key facts**
1. ⁿPᵣ = n!/(n − r)!.
2. Arrangements of n objects with p alike = n!/p!.

**Rules**
ⁿPᵣ = n!/(n − r)!

**Worked example**

Arrange letters of MATH: 4! = 24.

**Common errors**
- Ignoring repeated letters.

### 6.4 Combinations

**Definition.** A **combination** is a selection where order does not matter.

**Key facts**
1. ⁿCᵣ = n!/(r!(n − r)!) = ⁿPᵣ/r!; ⁿCᵣ = ⁿCₙ₋ᵣ.

**Rules**
ⁿCᵣ = n!/[r!(n − r)!]

**Worked example**

Choose 2 from 5: 5C2 = 10.

**Common errors**
- Using permutation for selection.

> **🧠 Mnemonic — P vs C**
> **Permutation = Position, Combination = Committee**
> Permutation — order matters (arrangement)
> Combination — order does not matter (selection)
> *Why it sticks:* a committee has no order.

### 6.5 Derivation of the formulae for ⁿPᵣ and ⁿCᵣ

**Definition.** ⁿPᵣ is filling r places from n objects.

**Key facts**
1. First place n ways, second n − 1, … r-th n − r + 1 ways; product = n!/(n − r)!.
2. Divide by r! to remove order: ⁿCᵣ.

**Worked example**

7P3 = 7 × 6 × 5 = 210.

**Common errors**
- Starting the product with the wrong factor.

### 6.6 Simple applications

**Definition.** Typical uses.

**Key facts**
1. Word arrangements, committees, handshakes (nC2), diagonals n(n − 3)/2.

**Worked example**

Handshakes among 10 people: 10C2 = 45.

**Common errors**
- Counting each handshake twice.


---

## Unit 7 — Binomial Theorem

### 7.1 Statement and proof of the binomial theorem for a positive integral index

**Definition.** (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + … + ⁿCₙbⁿ.

**Key facts**
1. There are n + 1 terms.
2. Proof by induction using ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.

**Worked example**

(x + 1)³ = x³ + 3x² + 3x + 1.

**Common errors**
- Using n terms.

### 7.2 Pascal's triangle

**Definition.** Row n lists the coefficients of (a + b)ⁿ.

**Key facts**
1. Each entry is the sum of the two above.

**Worked example**

Row 4: 1 4 6 4 1.

**Common errors**
- Starting row count at 1.

### 7.3 General and middle terms

**Definition.** General term T(r+1) = ⁿCᵣ aⁿ⁻ʳ bʳ.

**Key facts**
1. n even: one middle term, (n/2 + 1)th.
2. n odd: two middle terms.

**Rules**
T(r+1) = ⁿCᵣ aⁿ⁻ʳ bʳ

**Worked example**

In (x + 2)⁵, T3 = 5C2 x³ · 4 = 40x³.

**Common errors**
- Using r instead of r + 1 for the term number.

### 7.4 Simple applications

**Definition.** Compute powers and approximations.

**Key facts**
1. (1 + x)ⁿ ≈ 1 + nx for small x.

**Worked example**

(1.01)⁵ ≈ 1.051.

**Common errors**
- Using the approximation for large x.


---

## Unit 8 — Sequences and Series

### 8.1 Sequence and series

**Definition.** A **sequence** is an ordered list of numbers; a **series** is the sum of its terms.

**Key facts**
1. General term aₙ.

**Worked example**

aₙ = 2n gives 2, 4, 6.

**Common errors**
- Mixing sequence and series.

### 8.2 Arithmetic progression and arithmetic mean

**Definition.** An **AP** has a constant common difference d.

**Key facts**
1. aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d].
2. AM of a and b = (a + b)/2.

**Rules**
aₙ = a + (n − 1)d; Sₙ = (n/2)(2a + (n − 1)d)

**Worked example**

2, 5, 8 …: a₁₀ = 2 + 9·3 = 29; S₁₀ = 5(4 + 27) = 155.

**Common errors**
- Using n instead of n − 1.

### 8.3 Geometric progression, general term and sum of n terms

**Definition.** A **GP** has a constant common ratio r.

**Key facts**
1. aₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1), r ≠ 1.

**Rules**
Sₙ = a(rⁿ − 1)/(r − 1)

**Worked example**

2, 6, 18: S₄ = 2(81 − 1)/2 = 80.

**Common errors**
- Using the formula for r = 1.

### 8.4 Sum of an infinite GP

**Definition.** If |r| < 1, S∞ = a/(1 − r).

**Key facts**
1. Does not exist for |r| ≥ 1.

**Rules**
S∞ = a/(1 − r)

**Worked example**

1 + 1/2 + 1/4 + … = 1/(1 − 1/2) = 2.

**Common errors**
- Using it with r = 2.

### 8.5 Geometric mean and relation between AM and GM

**Definition.** GM of a, b = √(ab).

**Key facts**
1. AM ≥ GM for positive numbers, equality when a = b.

**Worked example**

a = 4, b = 9: AM 6.5 ≥ GM 6.

**Common errors**
- Applying to negatives.


---

## Unit 9 — Straight Lines

### 9.1 Brief recall of two-dimensional geometry

**Definition.** Distance formula: d = √[(x₂ − x₁)² + (y₂ − y₁)²]; section formula.

**Key facts**
1. Mid-point = ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example**

Distance (0,0)–(3,4) = 5.

**Common errors**
- Not squaring correctly.

### 9.2 Slope of a line and angle between two lines

**Definition.** Slope m = tanθ = (y₂ − y₁)/(x₂ − x₁).

**Key facts**
1. Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.
2. tanθ = |(m₂ − m₁)/(1 + m₁m₂)|.

**Worked example**

Slope of (1,2)–(3,6) = 2.

**Common errors**
- Using m₁m₂ = 1 for perpendicular.

### 9.3 Various forms of the equation of a line

**Definition.** Forms of a line.

**Key facts**
1. Point-slope: y − y₁ = m(x − x₁).
2. Two-point: y − y₁ = (y₂ − y₁)/(x₂ − x₁)(x − x₁).
3. Slope-intercept: y = mx + c.
4. Intercept: x/a + y/b = 1.
5. Normal: x cosα + y sinα = p.

**Worked example**

Line through (1,2) slope 3: y − 2 = 3(x − 1).

**Common errors**
- Mixing intercept and slope forms.

> **🧠 Mnemonic — forms**
> **PTSIN**
> P — Point-slope
> T — Two-point
> S — Slope-intercept
> I — Intercept
> N — Normal
> *Why it sticks:* Please Take Some Ice Now.

### 9.4 General equation of a line

**Definition.** Ax + By + C = 0.

**Key facts**
1. Slope = −A/B; x-intercept −C/A; y-intercept −C/B.

**Worked example**

2x + 3y − 6 = 0: slope −2/3.

**Common errors**
- Wrong sign of slope.

### 9.5 Distance of a point from a line

**Definition.** d = |Ax₁ + By₁ + C| / √(A² + B²).

**Key facts**
1. Distance between parallel lines: |C₁ − C₂|/√(A² + B²).

**Rules**
d = |Ax₁ + By₁ + C|/√(A² + B²)

**Worked example**

Point (1,1), line 3x + 4y − 10 = 0: |3 + 4 − 10|/5 = 3/5.

**Common errors**
- Dropping the modulus.


---

## Unit 10 — Conic Sections

### 10.1 Sections of a cone — circle, ellipse, parabola, hyperbola

**Definition.** Conics arise by cutting a cone with a plane.

**Key facts**
1. Perpendicular to axis: circle; between: ellipse; parallel to a generator: parabola; both nappes: hyperbola.

**Worked example**

A horizontal cut yields a circle.

**Common errors**
- Mixing the conditions.

> **🧠 Mnemonic — conics**
> **CEPH**
> C — Circle
> E — Ellipse
> P — Parabola
> H — Hyperbola
> *Why it sticks:* increasing eccentricity: 0, <1, 1, >1.

### 10.2 Standard equations and simple properties

**Definition.** Standard forms.

**Key facts**
1. Circle: (x − h)² + (y − k)² = r².
2. Parabola: y² = 4ax (focus (a,0)); x² = 4ay.
3. Ellipse: x²/a² + y²/b² = 1, a > b, e = √(1 − b²/a²).
4. Hyperbola: x²/a² − y²/b² = 1, e = √(1 + b²/a²).

**Worked example**

y² = 8x: 4a = 8, a = 2, focus (2, 0).

**Common errors**
- Wrong focus.

### 10.3 Degenerate cases — a point, a straight line and a pair of intersecting lines

**Definition.** A plane through the vertex gives degenerate conics.

**Key facts**
1. Point, line, pair of intersecting lines.

**Worked example**

x² − y² = 0 is a pair of lines.

**Common errors**
- Calling them hyperbolas.


---

## Unit 11 — Introduction to Three-Dimensional Geometry

### 11.1 Coordinate axes and planes in three dimensions

**Definition.** Three mutually perpendicular axes, three coordinate planes (XY, YZ, ZX) and eight octants.

**Key facts**
1. Origin (0,0,0).

**Worked example**

Point (2,3,4) is in the first octant.

**Common errors**
- Counting octants as four.

### 11.2 Coordinates of a point

**Definition.** A point is (x, y, z).

**Key facts**
1. x on YZ-plane distance, etc.

**Worked example**

Foot of perpendicular of (2,3,4) on XY-plane: (2,3,0).

**Common errors**
- Mixing coordinate planes.

### 11.3 Distance between two points

**Definition.** d = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²].

**Key facts**
1. Distance from origin = √(x² + y² + z²).

**Worked example**

(1,2,3) to (4,6,15): √(9+16+144) = 13.

**Common errors**
- Omitting z.

### 11.4 Section formula

**Definition.** Internal division in ratio m:n: ((mx₂ + nx₁)/(m + n), …).

**Key facts**
1. Midpoint for m = n.

**Worked example**

Divide (0,0,0) and (3,6,9) in 1:2: (1,2,3).

**Common errors**
- Swapping m and n.


---

## Unit 12 — Limits and Derivatives

### 12.1 Intuitive idea of a limit

**Definition.** lim x→a f(x) = L means f(x) approaches L as x approaches a.

**Key facts**
1. Left and right limits must agree.

**Worked example**

lim x→2 (x² − 4)/(x − 2) = lim (x + 2) = 4.

**Common errors**
- Substituting directly in 0/0.

### 12.2 Limits of polynomial, rational and trigonometric functions

**Definition.** Standard limits.

**Key facts**
1. lim x→a (xⁿ − aⁿ)/(x − a) = naⁿ⁻¹.
2. lim x→0 sinx/x = 1; lim x→0 (1 − cosx)/x = 0.

**Worked example**

lim x→0 sin3x/x = 3.

**Common errors**
- Using degrees for sinx/x.

### 12.3 Derivative as rate of change and slope of tangent

**Definition.** f′(x) is the rate of change and the tangent slope.

**Key facts**
1. f′(a) = slope at x = a.

**Worked example**

y = x² at x = 3: slope 6.

**Common errors**
- Mixing average and instantaneous rates.

### 12.4 Definition of the derivative

**Definition.** f′(x) = lim h→0 [f(x + h) − f(x)]/h.

**Key facts**
1. First principles.

**Rules**
f′(x) = lim [f(x+h) − f(x)]/h

**Worked example**

f = x²: (2xh + h²)/h → 2x.

**Common errors**
- Dropping the limit.

### 12.5 Derivatives of polynomial and trigonometric functions

**Definition.** Standard derivatives.

**Key facts**
1. d/dx xⁿ = nxⁿ⁻¹; d/dx sinx = cosx; d/dx cosx = −sinx; d/dx tanx = sec²x.

**Worked example**

d/dx (3x² + sinx) = 6x + cosx.

**Common errors**
- Sign of d/dx cosx.

> **🧠 Mnemonic — derivatives**
> **sin→cos→−sin**
> sin x → cos x
> cos x → −sin x
> *Why it sticks:* the cos derivative gets the minus sign.

### 12.6 Algebra of derivatives

**Definition.** Sum, product and quotient rules.

**Key facts**
1. (u ± v)′ = u′ ± v′; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v².

**Worked example**

(x sinx)′ = sinx + x cosx.

**Common errors**
- Writing (uv)′ = u′v′.

> **🧠 Mnemonic — quotient rule**
> **Low d-high minus high d-low**
> Denominator × derivative of numerator
> minus numerator × derivative of denominator
> all over denominator squared
> *Why it sticks:* sing it as a rhyme.


---

## Unit 13 — Statistics

### 13.1 Range and mean deviation for ungrouped and grouped data

**Definition.** Range = max − min; MD = Σ|xᵢ − x̄|/n (about the mean).

**Key facts**
1. Grouped: MD = Σf|x − x̄|/Σf.

**Worked example**

3, 5, 7: mean 5; MD = (2 + 0 + 2)/3 = 4/3.

**Common errors**
- Using signed deviations.

### 13.2 Variance and standard deviation for ungrouped and grouped data

**Definition.** σ² = Σ(xᵢ − x̄)²/n; σ = √σ².

**Key facts**
1. Grouped: σ² = Σf(x − x̄)²/N.
2. Shortcut: σ² = Σx²/n − x̄².

**Rules**
σ² = Σx²/n − (x̄)²

**Worked example**

3, 5, 7: Σx² = 83, 83/3 − 25 = 8/3.

**Common errors**
- Taking √ of mean deviation.

### 13.3 Analysis of frequency distributions with equal means but different variances

**Definition.** Compare using coefficient of variation: CV = σ/x̄ × 100.

**Key facts**
1. Lower CV means more consistent.

**Worked example**

Means 50 each, σ 5 and 10: first more consistent.

**Common errors**
- Comparing σ when means differ.


---

## Unit 14 — Probability

### 14.1 Random experiments — outcomes and sample spaces

**Definition.** A **random experiment** has uncertain outcomes; the **sample space** S lists all.

**Key facts**
1. Coin: {H, T}; die: {1..6}.

**Worked example**

Two coins: 4 outcomes.

**Common errors**
- Missing outcomes.

### 14.2 Events — occurrence, exhaustive, mutually exclusive

**Definition.** An **event** is a subset of S.

**Key facts**
1. Mutually exclusive: A ∩ B = ∅; exhaustive: union = S.

**Worked example**

On a die, 'even' and 'odd' are exclusive and exhaustive.

**Common errors**
- Confusing exclusive with independent.

### 14.3 Axiomatic probability

**Definition.** 0 ≤ P(E) ≤ 1; P(S) = 1; P(A ∪ B) = P(A) + P(B) for exclusive events.

**Key facts**
1. P(∅) = 0.

**Worked example**

Sum of probabilities of outcomes is 1.

**Common errors**
- Probabilities above 1.

### 14.4 Connections with classical and empirical approaches

**Definition.** Classical: P = favourable/total for equally likely outcomes; empirical: relative frequency.

**Key facts**
1. P(E) = n(E)/n(S).

**Rules**
P(E) = n(E)/n(S)

**Worked example**

Die: P(prime) = 3/6 = 1/2.

**Common errors**
- Using classical rule for unequal outcomes.

### 14.5 Probability of an event, of 'not', 'and' and 'or' events

**Definition.** Rules for combined events.

**Key facts**
1. P(not A) = 1 − P(A).
2. P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

**Rules**
P(A∪B) = P(A) + P(B) − P(A∩B)

**Worked example**

P(A) = 0.5, P(B) = 0.4, P(A∩B) = 0.2: P(A∪B) = 0.7.

**Common errors**
- Not subtracting the overlap.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | number sets | N Z Q R | N — Natural; Z — Integers (Zahlen); Q — Rationals (Quotient); R — Reals |
| 2 | De Morgan | Break the line, change the sign | Complement of a union is the intersection of complements; Complement of an intersection is the union of complements |
| 3 | function types | CIPRMSEL G | C — Constant; I — Identity; P — Polynomial; R — Rational; M — Modulus; S — Signum; E — Exponential; L — Logarithmic; G — Greatest integer |
| 4 | quadrant signs | All Students Take Coffee | A — All positive in I; S — Sine in II; T — Tangent in III; C — Cosine in IV |
| 5 | powers of i | i, -1, -i, 1 | i¹ = i; i² = −1; i³ = −i; i⁴ = 1 |
| 6 | P vs C | Permutation = Position, Combination = Committee | Permutation — order matters (arrangement); Combination — order does not matter (selection) |
| 7 | forms | PTSIN | P — Point-slope; T — Two-point; S — Slope-intercept; I — Intercept; N — Normal |
| 8 | conics | CEPH | C — Circle; E — Ellipse; P — Parabola; H — Hyperbola |
| 9 | derivatives | sin→cos→−sin | sin x → cos x; cos x → −sin x |
| 10 | quotient rule | Low d-high minus high d-low | Denominator × derivative of numerator; minus numerator × derivative of denominator; all over denominator squared |

---

## Sources

- NCERT, *Mathematics Textbook for Class XI*.
- Parent syllabus: `../MP_Class-11_Commerce.md` §4.4 (sub-topic detail from the companion Class 11 Science-PCM file in this compendium, e.g. `../../MN-Manipur/MN_Class-11_Science-PCM.md` §3.3).

> ⚠️ Unverified — the MP syllabus (§4.4) lists the standard 14-chapter Mathematics paper (80 theory + 20 internal); sub-topic wording follows the NCERT contents.
