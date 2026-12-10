---
notes_for: school|MN|Class-11|Humanities-Arts
board: COHSEM (Manipur)
level: Class 11 (Senior Secondary, Humanities / Arts)
subject: Mathematics and Statistics
textbook: Mathematics — Textbook for Class XI (NCERT); Statistics (Arts elective)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-12
---

# Manipur (COHSEM) Class 11 Arts — Mathematics and Statistics: Complete Study Notes
*Based on the syllabus in `../MN_Class-11_Humanities-Arts.md` §3.11 · Textbook: Mathematics — Textbook for Class XI (NCERT); Statistics (Arts elective)*

## How to use these notes
Each syllabus sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and (where there is a list or sequence) a mnemonic, all collected in **§ Mnemonics Master List**.

> ⚠️ Unverified — COHSEM's own unit-wise marks for Mathematics and the Statistics syllabus could not be retrieved. Part A follows the 14 NCERT-based units listed in `MN_Class-11_Science-PCM.md` §3.3 (reused by the parent syllabus §3.11). Part B (Statistics) has no sub-topic table in the parent syllabus; its sub-topics are inferred from the standard senior-secondary Statistics scope (descriptive statistics and probability, aligned with NCERT Statistics for Economics) and should be checked.

---

## Part A — Mathematics (NCERT Class XI)


---

## Unit I — Sets

### I.1 Sets and their representation; empty, finite, infinite and equal sets

**Definition.** A **set** is a well-defined collection of objects; represented by roster (tabular) form {1,2,3} or set-builder form {x : x is a natural number < 4}.

**Key facts**
1. Empty set ∅ has no elements; finite sets have a countable number of elements; infinite sets do not.
2. Two sets are equal if they have exactly the same elements.
3. Standard sets: N, W, Z, Q, R.

**Worked example**
Write {x : x ∈ N, x² < 20} in roster form: {1,2,3,4}.

**Common errors**
- Writing {∅} as the empty set; it has one element.

> **🧠 Mnemonic — Number sets**
> **N W Z Q R**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rationals (Quotient)
> R — Reals
> *Why it sticks:* Each set contains the previous.

### I.2 Subsets, power set, universal set

**Definition.** A is a **subset** of B if every element of A is in B; the **power set** P(A) is the set of all subsets of A.

**Key facts**
1. If n(A) = n then n(P(A)) = 2ⁿ.
2. Universal set U contains all sets under discussion; ∅ is a subset of every set.

**Worked example**
A = {1,2}: P(A) = {∅,{1},{2},{1,2}}, with 2² = 4 elements.

**Common errors**
- Using ⊂ and ∈ interchangeably.

### I.3 Venn diagrams

**Definition.** **Venn diagrams** show sets as regions inside a rectangle for U.

**Key facts**
1. Overlap shows intersection; the whole of both circles shows union.

**Common errors**
- Drawing disjoint sets as overlapping.

### I.4 Union, intersection, difference, complement and their properties

**Definition.** A ∪ B has elements in A or B; A ∩ B in both; A − B in A but not B; A′ is U − A.

**Key facts**
1. Commutative, associative, distributive laws; De Morgan: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
2. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example**
n(A) = 20, n(B) = 15, n(A∩B) = 5 => n(A∪B) = 30.

**Common errors**
- Forgetting to subtract the intersection.

> **🧠 Mnemonic — De Morgan**
> **Break & flip**
> Complement of union = intersection of complements
> Complement of intersection = union of complements
> *Why it sticks:* Break the bar, flip the sign.


---

## Unit II — Relations and Functions

### II.1 Ordered pairs and Cartesian product

**Definition.** The **Cartesian product** A × B is the set of ordered pairs (a, b) with a ∈ A, b ∈ B.

**Key facts**
1. n(A × B) = n(A) × n(B).
2. (a,b) ≠ (b,a) unless a = b.

**Worked example**
A = {1,2}, B = {3}: A × B = {(1,3),(2,3)}.

**Common errors**
- Treating A × B = B × A.

### II.2 Relations — domain, co-domain and range

**Definition.** A **relation** R from A to B is a subset of A × B.

**Key facts**
1. Domain = first elements; co-domain = B; range = actual second elements used.
2. Number of relations from A to B = 2^(n(A)·n(B)).

**Worked example**
R = {(1,2),(2,3)}: domain {1,2}, range {2,3}.

**Common errors**
- Mixing range and co-domain.

### II.3 Functions as a special relation

**Definition.** A **function** from A to B assigns each element of A exactly one element of B.

**Key facts**
1. Domain A, co-domain B, range ⊆ B.
2. Vertical line test.

**Worked example**
f(x) = 2x + 1: f(3) = 7.

**Common errors**
- Allowing one input two outputs.

### II.4 Real-valued functions and their graphs

**Definition.** Types: constant, identity, polynomial, rational, modulus |x|, signum, exponential, logarithmic, greatest integer [x].

**Key facts**
1. |x| = x if x ≥ 0; −x if x < 0.
2. [x] = greatest integer ≤ x: [3.7] = 3, [−2.3] = −3.
3. Domain/range of f(x)=1/x: all reals except 0.

**Worked example**
[−2.3] = −3.

**Common errors**
- Writing [−2.3] = −2.

> **🧠 Mnemonic — Greatest integer**
> **Floor**
> [x] rounds DOWN to the integer below
> *Why it sticks:* Think of floors in a building: always step down.

### II.5 Algebra of real functions

**Definition.** For f, g: (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0.

**Key facts**
1. Domain is the intersection of domains.

**Worked example**
f = x², g = x+1: (f+g)(2) = 4+3 = 7.

**Common errors**
- Ignoring g(x) = 0 in the quotient.


---

## Unit III — Trigonometric Functions

### III.1 Positive and negative angles; radian and degree measure

**Definition.** An angle is positive if measured anticlockwise; **1 radian** is the angle subtended at the centre by an arc equal to the radius.

**Key facts**
1. π radians = 180°; Radian = Degree × π/180; Degree = Radian × 180/π.
2. l = rθ (θ in radians).

**Worked example**
60° = 60π/180 = π/3 rad; arc of 5 cm radius with θ = 2 rad has l = 10 cm.

**Common errors**
- Using l = rθ with θ in degrees.

### III.2 Trigonometric functions and their graphs

**Definition.** sin θ = y/r, cos θ = x/r, tan θ = y/x, etc. Domain of sin, cos: R; range [−1,1].

**Key facts**
1. Signs by quadrant; period of sin, cos = 2π, tan = π.
2. Values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2.

**Common errors**
- Quadrant sign errors.

> **🧠 Mnemonic — Signs of ratios by quadrant (ASTC)**
> **ASTC**
> I — All positive
> II — Sin positive
> III — Tan positive
> IV — Cos positive
> *Why it sticks:* 'All Students Take Coffee', anticlockwise from Quadrant I.

### III.3 Trigonometric identities

**Definition.** sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.

**Key facts**
1. Reduction: sin(π − x) = sin x; cos(π − x) = −cos x.

**Worked example**
If sin x = 3/5 in quadrant I: cos x = 4/5, tan x = 3/4.

**Common errors**
- Dropping the square.

### III.4 Sum and difference formulae

**Definition.** sin(x ± y) = sin x cos y ± cos x sin y; cos(x ± y) = cos x cos y ∓ sin x sin y; tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y).

**Key facts**
1. Use to find sin 75°, cos 15° etc.

**Worked example**
sin 75° = sin(45°+30°) = (√3+1)/(2√2).

**Common errors**
- Wrong sign in cos(x+y).

> **🧠 Mnemonic — cos sum sign**
> **Cos flips**
> cos(x+y) has a minus: cos x cos y − sin x sin y
> *Why it sticks:* Cos 'cops' the opposite sign.

### III.5 Multiple- and sub-multiple-angle formulae

**Definition.** sin 2x = 2 sin x cos x; cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x; tan 2x = 2tan x/(1 − tan²x); sin 3x = 3sin x − 4sin³x.

**Key facts**
1. Product-to-sum: 2 sin x cos y = sin(x+y) + sin(x−y).

**Worked example**
If cos x = 3/5: cos 2x = 2(9/25) − 1 = −7/25.

**Common errors**
- Mixing the three forms of cos 2x.

### III.6 General solution of trigonometric equations

**Definition.** sin x = sin y ⇒ x = nπ + (−1)ⁿy; cos x = cos y ⇒ x = 2nπ ± y; tan x = tan y ⇒ x = nπ + y (n ∈ Z).

**Key facts**
1. Principal solution lies in [0, 2π).

**Worked example**
sin x = 1/2: x = nπ + (−1)ⁿ π/6.

**Common errors**
- Giving only the principal value.


---

## Unit IV — Complex Numbers and Quadratic Equations

### IV.1 Need for complex numbers; algebraic properties

**Definition.** i = √−1; a **complex number** is z = a + ib, a = Re z, b = Im z.

**Key facts**
1. i² = −1, i³ = −i, i⁴ = 1; powers repeat in cycles of 4.
2. Addition, multiplication follow normal algebra; 1/z = z̄/|z|².

**Worked example**
(2+3i)(1−i) = 2 −2i +3i −3i² = 5 + i.

**Common errors**
- Writing i² = 1.

> **🧠 Mnemonic — Powers of i**
> **i,−1,−i,1**
> i¹ = i
> i² = −1
> i³ = −i
> i⁴ = 1
> *Why it sticks:* Rotates a quarter turn each time.

### IV.2 Argand plane, modulus and conjugate

**Definition.** z = a + ib is plotted at (a, b); |z| = √(a² + b²); conjugate z̄ = a − ib.

**Key facts**
1. z·z̄ = |z|²; |z₁z₂| = |z₁||z₂|.
2. Polar form: z = r(cos θ + i sin θ).

**Worked example**
|3+4i| = 5.

**Common errors**
- Including i in the modulus.

### IV.3 Quadratic equations with real coefficients in the complex number system

**Definition.** ax² + bx + c = 0 has roots x = (−b ± √(b² − 4ac))/(2a).

**Key facts**
1. Discriminant D = b² − 4ac; if D < 0, roots are complex conjugates.

**Worked example**
x² + x + 1 = 0: D = −3, x = (−1 ± i√3)/2.

**Common errors**
- Forgetting ± i for negative D.


---

## Unit V — Linear Inequalities

### V.1 Linear inequalities in one variable — algebraic solution and number line

**Definition.** Solve like an equation, but **reverse the sign when multiplying/dividing by a negative**.

**Key facts**
1. Represent on the number line: open circle for < or >, filled for ≤ or ≥.

**Worked example**
−2x < 6 ⇒ x > −3.

**Common errors**
- Not reversing the inequality.

### V.2 Graphical solution of linear inequalities in two variables

**Definition.** Draw the boundary line (dashed for < or >, solid for ≤ or ≥) and shade the half-plane satisfying a test point.

**Key facts**
1. Test point (0,0) when line does not pass through the origin.

**Worked example**
x + y ≤ 4: solid line, shade the origin's side.

**Common errors**
- Shading the wrong side.

### V.3 Systems of linear inequalities in two variables

**Definition.** The solution is the common (overlapping) region of all inequalities.

**Key facts**
1. The region may be bounded or unbounded; x ≥ 0, y ≥ 0 limits to quadrant I.

**Common errors**
- Taking the union instead of the intersection.


---

## Unit VI — Permutations and Combinations

### VI.1 The fundamental principle of counting

**Definition.** If one task can be done in m ways and another in n ways, both can be done in m × n ways (multiplication); either in m + n ways (addition, for exclusive tasks).

**Key facts**
1. Use AND = multiply, OR = add.

**Worked example**
3 shirts and 4 trousers give 12 outfits.

**Common errors**
- Adding when tasks occur together.

> **🧠 Mnemonic — Counting rule**
> **AND × / OR +**
> AND → multiply
> OR → add
> *Why it sticks:* The tall letters multiply.

### VI.2 Factorial notation

**Definition.** n! = n(n−1)...3·2·1; 0! = 1.

**Key facts**
1. n! = n(n−1)!.

**Worked example**
5! = 120.

**Common errors**
- Taking 0! = 0.

### VI.3 Permutations and the formula for nPr

**Definition.** A **permutation** is an arrangement; ⁿPᵣ = n!/(n−r)!.

**Key facts**
1. With repetition: nʳ; with identical objects: n!/(p!q!...).
2. Arranging n different items: n!

**Worked example**
Letters of MISSISSIPPI: 11!/(4!4!2!) = 34650.

**Common errors**
- Ignoring identical items.

### VI.4 Combinations and the formula for nCr

**Definition.** A **combination** is a selection; ⁿCᵣ = n!/(r!(n−r)!).

**Key facts**
1. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ; ⁿPᵣ = ⁿCᵣ · r!

**Worked example**
Choose 3 from 5: 5C3 = 10.

**Common errors**
- Using permutation when order is irrelevant.

> **🧠 Mnemonic — Order matters?**
> **P-C**
> Permutation = Position matters
> Combination = Choose only
> *Why it sticks:* P for place, C for choose.

### VI.5 Simple applications

**Definition.** Select committees, arrange words, form numbers.

**Key facts**
1. Split into cases; use complements (total − unwanted).

**Worked example**
A team of 3 from 4 boys and 3 girls with at least 1 girl = 7C3 − 4C3 = 35 − 4 = 31.

**Common errors**
- Double counting.


---

## Unit VII — Binomial Theorem

### VII.1 Statement and proof for a positive integral index

**Definition.** (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ... + ⁿCₙbⁿ, n a positive integer; proved by mathematical induction.

**Key facts**
1. n+1 terms; the sum of the powers in each term is n.

**Worked example**
(x+1)³ = x³ + 3x² + 3x + 1.

**Common errors**
- Wrong number of terms.

### VII.2 Pascal's triangle

**Definition.** Row n gives the coefficients of (a+b)ⁿ; each entry is the sum of the two above.

**Key facts**
1. Rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1.

**Common errors**
- Starting rows at the wrong index.

### VII.3 General and middle terms

**Definition.** General term: Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.

**Key facts**
1. n even: one middle term, the (n/2 + 1)th; n odd: two middle terms, the ((n+1)/2)th and ((n+3)/2)th.

**Worked example**
Fifth term of (x+2)⁷: T₅ = 7C4 x³·2⁴ = 35·16 x³ = 560x³.

**Common errors**
- Using r instead of r+1 as the term number.

### VII.4 Simple applications

**Definition.** Find coefficients, expand approximate values, remainders.

**Key facts**
1. (1.01)⁴ ≈ 1 + 0.04 + 0.0006 + ... 

**Worked example**
(1.01)⁴ ≈ 1.0406.

**Common errors**
- Over-expanding when approximation suffices.


---

## Unit VIII — Sequences and Series

### VIII.1 Sequence and series

**Definition.** A **sequence** is an ordered list; a **series** is the sum of terms.

**Key facts**
1. Finite/infinite; nth term denoted aₙ.

**Common errors**
- Calling a sequence a series.

### VIII.2 Arithmetic progression and arithmetic mean

**Definition.** AP: constant difference d; aₙ = a + (n−1)d; Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l).

**Key facts**
1. AM of a, b = (a+b)/2.

**Worked example**
2, 5, 8,...: a₁₀ = 2 + 9·3 = 29; S₁₀ = 5(4 + 27) = 155.

**Common errors**
- Using n instead of n−1.

### VIII.3 Geometric progression, general term and sum of n terms

**Definition.** GP: constant ratio r; aₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1) (r ≠ 1).

**Key facts**
1. GM of a, b = √(ab).

**Worked example**
2, 6, 18,...: S₄ = 2(81−1)/2 = 80.

**Common errors**
- Using wrong formula when r < 1.

### VIII.4 Sum of an infinite GP

**Definition.** If |r| < 1, S∞ = a/(1 − r).

**Key facts**
1. Does not exist for |r| ≥ 1.

**Worked example**
1 + 1/2 + 1/4 + ... = 1/(1 − 1/2) = 2.

**Common errors**
- Using the formula for |r| ≥ 1.

### VIII.5 Relation between AM and GM

**Definition.** For positive a, b: AM ≥ GM, i.e. (a+b)/2 ≥ √(ab), equality when a = b.

**Key facts**
1. AM × HM = GM² for two numbers.

**Worked example**
a=4,b=9: AM 6.5 ≥ GM 6.

**Common errors**
- Applying to negative numbers.

> **🧠 Mnemonic — AP vs GP**
> **A=add, G=gear**
> AP adds a common difference
> GP multiplies by a common ratio
> *Why it sticks:* A for add, G for grow multiplicatively.


---

## Unit IX — Straight Lines

### IX.1 Brief recall of two-dimensional geometry

**Definition.** Distance between (x₁,y₁) and (x₂,y₂) = √((x₂−x₁)² + (y₂−y₁)²); section formula; area of triangle.

**Key facts**
1. Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).

**Worked example**
Distance between (1,2) and (4,6) is 5.

**Common errors**
- Mis-ordering coordinates.

### IX.2 Slope of a line and angle between two lines

**Definition.** Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁).

**Key facts**
1. Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.
2. tan θ = |(m₂ − m₁)/(1 + m₁m₂)|.

**Worked example**
Slope through (1,2) and (3,8) is 3.

**Common errors**
- Forgetting the absolute value.

### IX.3 Various forms of the equation of a line

**Definition.** Point-slope y − y₁ = m(x − x₁); two-point; slope-intercept y = mx + c; intercept x/a + y/b = 1; normal x cos α + y sin α = p.

**Key facts**
1. Choose the form from the data given.

**Worked example**
Line with slope 2 through (1,3): y − 3 = 2(x − 1) i.e. y = 2x + 1.

**Common errors**
- Mixing intercept and slope forms.

> **🧠 Mnemonic — Line forms**
> **P-T-S-I-N**
> P — Point-slope
> T — Two-point
> S — Slope-intercept
> I — Intercept
> N — Normal
> *Why it sticks:* Five names in order of use.

### IX.4 General equation of a line and distance of a point from a line

**Definition.** Ax + By + C = 0; distance of (x₁,y₁) = |Ax₁ + By₁ + C|/√(A² + B²).

**Key facts**
1. Distance between parallel lines = |C₁ − C₂|/√(A² + B²).

**Worked example**
Distance of (1,1) from 3x + 4y + 5 = 0 is 12/5.

**Common errors**
- Missing the modulus.


---

## Unit X — Conic Sections

### X.1 Sections of a cone

**Definition.** Cutting a double cone by a plane gives the circle, ellipse, parabola and hyperbola; special cases: point, line, pair of lines.

**Key facts**
1. Eccentricity e: circle 0, ellipse <1, parabola =1, hyperbola >1.

**Common errors**
- Eccentricity values mixed up.

> **🧠 Mnemonic — Conic eccentricity**
> **0 <1 =1 >1**
> Circle 0
> Ellipse less than 1
> Parabola exactly 1
> Hyperbola greater than 1
> *Why it sticks:* CEPH rising in size.

### X.2 Circle

**Definition.** (x − h)² + (y − k)² = r², centre (h, k), radius r.

**Key facts**
1. Centre origin: x² + y² = r².

**Worked example**
Centre (1,2), r = 3: (x−1)² + (y−2)² = 9.

**Common errors**
- Sign errors in centre.

### X.3 Parabola

**Definition.** Standard: y² = 4ax (focus (a,0), directrix x = −a, latus rectum 4a); also x² = 4ay.

**Key facts**
1. Axis along the variable that is not squared.

**Worked example**
y² = 8x: a = 2, focus (2,0).

**Common errors**
- Mixing x and y.

### X.4 Ellipse

**Definition.** x²/a² + y²/b² = 1 (a > b): foci (±c, 0), c² = a² − b², e = c/a, latus rectum 2b²/a.

**Key facts**
1. Major axis length 2a, minor 2b.

**Worked example**
x²/25 + y²/9 = 1: c = 4, e = 4/5.

**Common errors**
- Using c² = a² + b².

### X.5 Hyperbola

**Definition.** x²/a² − y²/b² = 1: foci (±c, 0), c² = a² + b², e = c/a > 1.

**Key facts**
1. Transverse axis 2a; latus rectum 2b²/a.

**Worked example**
x²/16 − y²/9 = 1: c = 5, e = 5/4.

**Common errors**
- Using minus in c².

### X.6 Degenerate cases

**Definition.** A point, a line or a pair of intersecting lines arise when the plane passes through the vertex.

**Key facts**
1. These are the degenerate conics.

**Common errors**
- Forgetting that these are conics too.


---

## Unit XI — Introduction to Three-Dimensional Geometry

### XI.1 Coordinate axes and planes in three dimensions

**Definition.** Three mutually perpendicular axes X, Y, Z divide space into eight octants; the planes XY, YZ, ZX are the coordinate planes.

**Key facts**
1. Signs in octant I: (+,+,+).

**Common errors**
- Confusing octants and quadrants.

### XI.2 Coordinates of a point

**Definition.** A point is (x, y, z), the distances from the three coordinate planes.

**Key facts**
1. On the x-axis: (x,0,0); on XY plane: (x,y,0).

**Worked example**
Point (2,3,−4) lies in the octant (+,+,−).

**Common errors**
- Mixing plane and axis.

### XI.3 Distance between two points

**Definition.** d = √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²).

**Key facts**
1. Distance from origin √(x²+y²+z²).

**Worked example**
Between (1,2,3) and (4,6,15): √(9+16+144)=13.

**Common errors**
- Missing the z term.

### XI.4 Section formula

**Definition.** Point dividing (x₁,y₁,z₁), (x₂,y₂,z₂) internally in m:n = ((mx₂+nx₁)/(m+n), ...).

**Key facts**
1. Externally: replace n by −n. Midpoint is m:n = 1:1. Centroid = average of vertices.

**Worked example**
Divide (1,2,3) and (7,8,9) in 1:2: (3,4,5).

**Common errors**
- Swapping m and n.


---

## Unit XII — Limits and Derivatives

### XII.1 Intuitive idea of a limit

**Definition.** lim_{x→a} f(x) = L means f(x) gets arbitrarily close to L as x approaches a.

**Key facts**
1. Left and right limits must be equal.

**Worked example**
lim_{x→2}(x² + 1) = 5.

**Common errors**
- Substituting when result is 0/0.

### XII.2 Limits of polynomial, rational and trigonometric functions

**Definition.** lim_{x→a}(xⁿ − aⁿ)/(x − a) = naⁿ⁻¹; lim_{x→0} sin x / x = 1; lim_{x→0} (1 − cos x)/x = 0.

**Key facts**
1. Factorise or rationalise to remove 0/0.

**Worked example**
lim_{x→2}(x² − 4)/(x − 2) = 4.

**Common errors**
- Cancelling terms illegally.

> **🧠 Mnemonic — Standard limits**
> **sin x/x**
> sin x / x → 1
> tan x / x → 1
> (1 − cos x)/x → 0
> (xⁿ − aⁿ)/(x − a) → naⁿ⁻¹
> *Why it sticks:* Learn all four as one block.

### XII.3 The derivative as rate of change and slope of tangent

**Definition.** f′(x) = lim_{h→0} (f(x + h) − f(x))/h gives the slope of the tangent.

**Key facts**
1. Rate of change of y with x.

**Worked example**
f = x²: f′(x) = 2x.

**Common errors**
- Differentiating a constant as constant.

### XII.4 Definition of the derivative

**Definition.** First principles definition as above.

**Key facts**
1. Differentiable ⇒ continuous, not conversely.

**Worked example**
d/dx of x³ via first principles = 3x².

**Common errors**
- Algebra slips in expansion.

### XII.5 Derivatives of polynomial and trigonometric functions

**Definition.** d/dx(xⁿ) = nxⁿ⁻¹; d/dx(sin x) = cos x; d/dx(cos x) = −sin x; d/dx(tan x) = sec²x.

**Key facts**
1. Derivative of a constant is 0.

**Worked example**
d/dx(3x² + sin x) = 6x + cos x.

**Common errors**
- Dropping the minus in d(cos x).

> **🧠 Mnemonic — Derivative of trig**
> **S→C→−S**
> sin → cos
> cos → −sin
> *Why it sticks:* Cos's derivative carries a minus 'cost'.

### XII.6 Algebra of derivatives

**Definition.** (u ± v)′ = u′ ± v′; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v².

**Key facts**
1. Constant multiple: (cu)′ = cu′.

**Worked example**
d/dx(x sin x) = sin x + x cos x.

**Common errors**
- Using (uv)′ = u′v′.

> **🧠 Mnemonic — Product rule**
> **uv′+vu′**
> (uv)′ = u′v + uv′
> *Why it sticks:* 'First times derivative of second plus second times derivative of first.'


---

## Unit XIII — Statistics

### XIII.1 Measures of dispersion — range, mean deviation

**Definition.** **Range** = max − min; **mean deviation** about a = Σ|xᵢ − a|/n.

**Key facts**
1. MD about mean or median.

**Worked example**
Data 2,4,6,8: mean 5, MD = (3+1+1+3)/4 = 2.

**Common errors**
- Using signed deviations.

### XIII.2 Variance and standard deviation

**Definition.** Variance σ² = Σ(xᵢ − x̄)²/n; SD σ = √variance; grouped: σ² = (1/N)Σfᵢ(xᵢ − x̄)².

**Key facts**
1. Alternative: σ² = Σx²/n − x̄².

**Worked example**
Data 2,4,6,8: σ² = (9+1+1+9)/4 = 5, σ ≈ 2.24.

**Common errors**
- Forgetting the root for SD.

### XIII.3 Frequency distributions with equal means but different variances

**Definition.** Coefficient of variation CV = (σ/x̄) × 100 compares variability; lower CV means more consistent.

**Key facts**
1. Used when means differ or equal.

**Worked example**
Series A: x̄=50, σ=5 gives CV=10%; B: x̄=50, σ=10 gives CV=20%; A is more consistent.

**Common errors**
- Comparing SDs when means differ.


---

## Unit XIV — Probability

### XIV.1 Random experiments — outcomes and sample spaces

**Definition.** A **sample space** S is the set of all outcomes of a random experiment.

**Key facts**
1. Tossing two coins: S = {HH, HT, TH, TT}.

**Common errors**
- Missing outcomes.

### XIV.2 Events — occurrence, exhaustive and mutually exclusive events

**Definition.** An **event** is a subset of S. Mutually exclusive events cannot occur together; exhaustive events cover S.

**Key facts**
1. Complement event E′: 'not E'.

**Common errors**
- Confusing mutually exclusive with independent.

### XIV.3 Axiomatic probability

**Definition.** P(E) is between 0 and 1; P(S) = 1; for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).

**Key facts**
1. Classical: P = favourable/total for equally likely outcomes.

**Worked example**
P(sum 7 with two dice) = 6/36 = 1/6.

**Common errors**
- Counting unlike outcomes as equally likely.

### XIV.4 Probability of 'not', 'and', 'or' events

**Definition.** P(not A) = 1 − P(A); P(A or B) = P(A) + P(B) − P(A and B).

**Key facts**
1. For exclusive events P(A and B) = 0.

**Worked example**
P(card is heart or king) = 13/52 + 4/52 − 1/52 = 16/52 = 4/13.

**Common errors**
- Forgetting to subtract the overlap.


---

## Part B — Statistics (Arts elective)

### B.1 Introduction to statistics; collection and organisation of data

**Definition.** **Statistics** is the science of collecting, organising, presenting, analysing and interpreting data.

**Key facts**
1. Sources: primary and secondary; census and sample; classification into frequency distributions.

**Worked example**
Group marks 0–10, 10–20, ... into a frequency table.

**Common errors**
- Overlapping class intervals.

### B.2 Presentation of data — tables and diagrams

**Definition.** Data are shown by tables, bar diagrams, histograms, frequency polygons, ogives and pie charts.

**Key facts**
1. Histogram: adjoining bars for continuous data; bar diagram: separated bars for discrete.

**Common errors**
- Using a pie chart for a time series.

### B.3 Measures of central tendency

**Definition.** Mean, median and mode summarise a distribution.

**Key facts**
1. Mean = Σx/n; grouped mean = Σfx/Σf; median = middle value; mode = most frequent: Mode = 3 Median − 2 Mean (empirical).

**Worked example**
Data 2,3,3,4,8: mean 4, median 3, mode 3.

**Common errors**
- Ignoring ordering before finding the median.

> **🧠 Mnemonic — Central tendency**
> **MMM**
> Mean (average)
> Median (middle)
> Mode (most)
> *Why it sticks:* The three M's.

### B.4 Measures of dispersion

**Definition.** Range, quartile deviation, mean deviation, standard deviation and coefficient of variation.

**Key facts**
1. σ = √(Σ(x − x̄)²/n).

**Worked example**
See Unit XIII.

**Common errors**
- Treating SD as always smaller than range.

### B.5 Correlation

**Definition.** **Correlation** measures the degree and direction of relation between two variables; Karl Pearson's r = Cov(x,y)/(σx σy), −1 ≤ r ≤ 1.

**Key facts**
1. Spearman's rank correlation: r = 1 − 6Σd²/(n(n²−1)).

**Worked example**
Ranks differences d = 1,1,0,0,2 for n=5: r = 1 − 6·6/120 = 0.7.

**Common errors**
- Inferring causation.

### B.6 Index numbers and time series

**Definition.** An **index number** measures relative change over time, e.g., Laspeyres and Paasche price indices.

**Key facts**
1. CPI measures cost-of-living change; base year index = 100.

**Worked example**
Price index = (P₁/P₀) × 100.

**Common errors**
- Using the wrong base year.

### B.7 Probability basics

**Definition.** Probability of an event = favourable cases/total cases; addition and multiplication rules.

**Key facts**
1. See Unit XIV.

**Common errors**
- Confusing independence with exclusiveness.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets | N W Z Q R | N — Natural; W — Whole; Z — Integers (Zahlen); Q — Rationals (Quotient); R — Reals |
| 2 | De Morgan | Break & flip | Complement of union = intersection of complements; Complement of intersection = union of complements |
| 3 | Greatest integer | Floor | [x] rounds DOWN to the integer below |
| 4 | Signs of ratios by quadrant (ASTC) | ASTC | I — All positive; II — Sin positive; III — Tan positive; IV — Cos positive |
| 5 | cos sum sign | Cos flips | cos(x+y) has a minus: cos x cos y − sin x sin y |
| 6 | Powers of i | i,−1,−i,1 | i¹ = i; i² = −1; i³ = −i; i⁴ = 1 |
| 7 | Counting rule | AND × / OR + | AND → multiply; OR → add |
| 8 | Order matters? | P-C | Permutation = Position matters; Combination = Choose only |
| 9 | AP vs GP | A=add, G=gear | AP adds a common difference; GP multiplies by a common ratio |
| 10 | Line forms | P-T-S-I-N | P — Point-slope; T — Two-point; S — Slope-intercept; I — Intercept; N — Normal |
| 11 | Conic eccentricity | 0 <1 =1 >1 | Circle 0; Ellipse less than 1; Parabola exactly 1; Hyperbola greater than 1 |
| 12 | Standard limits | sin x/x | sin x / x → 1; tan x / x → 1; (1 − cos x)/x → 0; (xⁿ − aⁿ)/(x − a) → naⁿ⁻¹ |
| 13 | Derivative of trig | S→C→−S | sin → cos; cos → −sin |
| 14 | Product rule | uv′+vu′ | (uv)′ = u′v + uv′ |
| 15 | Central tendency | MMM | Mean (average); Median (middle); Mode (most) |

---

## Sources
- Parent syllabus: `../MN_Class-11_Humanities-Arts.md` §3.11.
- Mathematics — Textbook for Class XI (NCERT); Statistics (Arts elective)
- COHSEM, Curriculum & Syllabus for Classes XI & XII — https://www.cohsem.nic.in/Curriculum_Syllabus_for_Classes_XI_XII.html
