---
notes_for: school|MZ|Class-11|Science-PCM
board: MBSE
board_full: Mizoram Board of School Education (MBSE)
level: Class 11 (Senior Secondary)
subject: Mathematics
textbook: Mathematics for Class XI (NCERT); R.S. Aggarwal, Senior Secondary School Mathematics XI; K.C. Sinha, A Textbook of Mathematics
session: 2026-27
mnemonic_count: 36
last_written: 2026-10-12
---
# Mizoram Board (MBSE) Class 11 — Mathematics: Complete Study Notes
*Based on the syllabus in `../MZ_Class-11_Science-PCM.md` §3.3 · Textbook: Mathematics for Class XI (NCERT)*

## How to use these notes
Five units follow the MBSE table: Sets and Functions 23, Algebra 25, Coordinate Geometry 12, Calculus 8, Statistics and Probability 12; total 80 marks, no practical. Each listed sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a brain-symbol mnemonic where there is a list or sequence to remember. Mnemonics are gathered in the Master List at the end. Formulas are written in plain text (√, ², Σ).

---

## Unit I — Sets and Functions (23 marks)

### 1.1 Sets and their representations; empty, finite, infinite and equal sets; subsets

**Definition.** A **set** is a well-defined collection of objects (elements). The **empty set** ∅ has no element. Sets A and B are **equal** if they have the same elements. A is a **subset** of B (A ⊆ B) if every element of A is in B.

**Key facts**
1. Roster form {1, 2, 3}; set-builder form {x : x is a natural number less than 4}.
2. Finite set: elements can be counted; infinite set: cannot.
3. Power set P(A) has 2ⁿ elements if A has n elements; ∅ and A itself are subsets of A.
4. Standard sets: N, Z, Q, R and their relations N ⊂ Z ⊂ Q ⊂ R.

**Rules.** A = B iff A ⊆ B and B ⊆ A. Number of proper subsets = 2ⁿ − 1.

**Worked example.** A = {a, b, c}: subsets are ∅, {a}, {b}, {c}, {a,b}, {a,c}, {b,c}, {a,b,c} — 2³ = 8.

**Common errors.** Writing ∅ = {0} or {∅}; confusing ∈ (element of) with ⊆ (subset of).

> **🧠 Mnemonic — Number sets**
> **"Natural Zebras Quietly Run"** : N ⊂ Z ⊂ Q ⊂ R
> N — Natural
> Z — Integers (Zahlen)
> Q — Rationals (Quotient)
> R — Reals
> *Why it sticks:* each set sits inside the next one.

### 1.2 Subsets of the real numbers; intervals with notation

**Definition.** An **interval** is a subset of R containing all reals between two end points. Closed [a, b] = {x : a ≤ x ≤ b}; open (a, b) = {x : a < x < b}; half-open [a, b) and (a, b].

**Key facts**
1. Length of any interval with end points a and b is b − a.
2. Infinite intervals: (a, ∞), (−∞, b]; infinity is never included (always a round bracket).
3. A square bracket means the end point is included; a round bracket excludes it.

**Rules.** [a, b] ∩ [c, d] has end points max(a,c) and min(b,d) if they overlap.

**Worked example.** Write x ∈ [−3, 5) in set-builder form: {x ∈ R : −3 ≤ x < 5}.

**Common errors.** Using a square bracket with ∞; writing the larger end point first.

> **🧠 Mnemonic — Brackets**
> **"Square Sits In, Round Runs Out"**
> Square — included end point
> Round — excluded end point
> *Why it sticks:* a round bracket is like a ball rolling off the edge.

### 1.3 Universal set; Venn diagrams

**Definition.** The **universal set** U contains all elements under discussion. A **Venn diagram** shows sets as closed curves inside a rectangle representing U.

**Key facts**
1. All sets considered in a problem are subsets of U.
2. Overlapping circles show common elements (intersection); disjoint sets are drawn apart.
3. Venn diagrams illustrate union, intersection, difference and complement.

**Rules.** For finite sets n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example.** In a class of 40, 25 play cricket and 20 play football, 10 play both. n(C ∪ F) = 25 + 20 − 10 = 35; so 5 play neither.

**Common errors.** Adding n(A) + n(B) without subtracting the overlap.

> **🧠 Mnemonic — Inclusion-exclusion**
> **"Add, then Take back the Twin"**
> n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
> *Why it sticks:* the overlap was counted twice, so subtract once.

### 1.4 Union, intersection and difference of sets

**Definition.** A ∪ B = {x : x ∈ A or x ∈ B}; A ∩ B = {x : x ∈ A and x ∈ B}; A − B = {x : x ∈ A and x ∉ B}.

**Key facts**
1. Commutative, associative and distributive laws: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
2. A ∪ ∅ = A; A ∩ ∅ = ∅; A ∪ A = A.
3. A, B disjoint iff A ∩ B = ∅.
4. A − B, B − A and A ∩ B are mutually disjoint.

**Rules.** A − B = A ∩ B′. n(A − B) = n(A) − n(A ∩ B).

**Worked example.** A = {1,2,3,4}, B = {3,4,5}: A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; A − B = {1,2}; B − A = {5}.

**Common errors.** Assuming A − B = B − A.

> **🧠 Mnemonic — Symbol shapes**
> **"∪ is a Cup (holds all), ∩ is a Cap (only the overlap)"**
> ∪ — Union, a cup holding everything
> ∩ — Intersection, a cap covering only the common part
> *Why it sticks:* shapes mirror the meaning.

### 1.5 Complement of a set and its properties

**Definition.** The **complement** A′ of A is {x ∈ U : x ∉ A} = U − A.

**Key facts**
1. (A′)′ = A; ∅′ = U; U′ = ∅.
2. A ∪ A′ = U; A ∩ A′ = ∅.
3. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.

**Rules.** n(A′) = n(U) − n(A).

**Worked example.** U = {1,…,10}, A = {2,4,6,8,10}: A′ = {1,3,5,7,9}.

**Common errors.** Forgetting to define U; swapping ∪ and ∩ in De Morgan's laws.

> **🧠 Mnemonic — De Morgan**
> **"Break the bar, change the sign"**
> (A ∪ B)′ → A′ ∩ B′
> (A ∩ B)′ → A′ ∪ B′
> *Why it sticks:* breaking the bar flips union to intersection and vice versa.

### 1.6 Ordered pairs; Cartesian product; number of elements; R × R × R

**Definition.** The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}; an ordered pair (a, b) has order significance.

**Key facts**
1. (a, b) = (c, d) iff a = c and b = d.
2. n(A × B) = n(A) × n(B).
3. A × B ≠ B × A in general; A × ∅ = ∅.
4. R × R is the plane; R × R × R is three-dimensional space.

**Rules.** If n(A) = p and n(B) = q then A × B has pq elements and a relation from A to B has 2^(pq) possibilities.

**Worked example.** A = {1,2}, B = {3,4,5}: A × B has 6 pairs: (1,3),(1,4),(1,5),(2,3),(2,4),(2,5).

**Common errors.** Treating (a, b) as the set {a, b}.

> **🧠 Mnemonic — Product count**
> **"Pair by Pair: p times q"**
> n(A × B) = p × q
> *Why it sticks:* every element of A is paired with every element of B.

### 1.7 Relation; pictorial diagrams; domain, co-domain and range

**Definition.** A **relation** R from A to B is any subset of A × B. **Domain** = set of first components; **co-domain** = B; **range** = set of second components actually used.

**Key facts**
1. If (a, b) ∈ R, write a R b; b is the image of a.
2. Arrow diagrams show elements of A with arrows to B.
3. A relation on A is a subset of A × A.
4. Range ⊆ co-domain.

**Rules.** Number of relations from A to B: 2^(n(A)n(B)).

**Worked example.** A = {1,2,3}, R = {(x, y) : y = x + 1, y ∈ {2,3,4,5}} gives {(1,2),(2,3),(3,4)}; domain {1,2,3}, range {2,3,4}, co-domain {2,3,4,5}.

**Common errors.** Calling the range the same as the co-domain.

> **🧠 Mnemonic — DCR**
> **"Don't Confuse Range"** : Domain (inputs), Co-domain (allowed outputs), Range (actual outputs)
> D — Domain
> C — Co-domain
> R — Range
> *Why it sticks:* the middle letter is the "container", range ⊆ co-domain.

### 1.8 Function as a special relation; real-valued functions of a real variable

**Definition.** A **function** f: A → B is a relation in which every element of A has exactly one image in B. A real function has domain and range subsets of R.

**Key facts**
1. Vertical line test: a graph is a function if no vertical line cuts it more than once.
2. Domain restrictions: denominator ≠ 0; expression under an even root ≥ 0; log argument > 0.
3. Number of functions from A to B: n(B)^n(A).
4. Two functions are equal if they have the same domain and the same rule.

**Rules.** f(x) = 1/(x − 2): domain R − {2}. f(x) = √(x − 3): domain [3, ∞).

**Worked example.** f(x) = √(9 − x²): need 9 − x² ≥ 0 → −3 ≤ x ≤ 3; domain [−3, 3], range [0, 3].

**Common errors.** Saying a relation with one input mapped to two outputs is a function.

> **🧠 Mnemonic — Function test**
> **"One input, one output — or no function"**
> Every x has exactly one y.
> *Why it sticks:* a vending machine gives one item per button.

### 1.9 Constant, identity, polynomial, rational, modulus, signum and greatest-integer functions with graphs

**Definition.** Constant f(x) = c; identity f(x) = x; polynomial a₀ + a₁x + … + aₙxⁿ; rational p(x)/q(x), q ≠ 0; modulus |x|; signum sgn(x) = 1, 0, −1; greatest-integer [x] = largest integer ≤ x.

**Key facts**
1. Identity: line y = x through the origin, range R. Constant: horizontal line.
2. |x| = x for x ≥ 0 and −x for x < 0; graph is V-shaped; range [0, ∞).
3. Signum: domain R, range {−1, 0, 1}.
4. Greatest integer [x]: step graph; [−1.5] = −2, [2.9] = 2; range Z.
5. Fractional part {x} = x − [x].

**Rules.** |x| ≤ a ⟺ −a ≤ x ≤ a; |x| ≥ a ⟺ x ≤ −a or x ≥ a.

**Worked example.** Evaluate [−2.3] + |−4| + sgn(−7) = −3 + 4 − 1 = 0.

**Common errors.** Taking [−2.3] = −2 (it is −3).

> **🧠 Mnemonic — Greatest integer**
> **"Floor, not chop"**
> [x] is the floor: go down to the nearest integer.
> *Why it sticks:* negative numbers go down, not toward zero.

### 1.10 Sum, difference, product and quotient of functions

**Definition.** (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (cf)(x) = c f(x).

**Key facts**
1. Domain of f ± g and fg is D_f ∩ D_g.
2. Domain of f/g is D_f ∩ D_g minus points where g = 0.

**Rules.** Always find domains before combining.

**Worked example.** f(x) = x², g(x) = x − 1: (f/g)(x) = x²/(x − 1), domain R − {1}; (f+g)(2) = 4 + 1 = 5.

**Common errors.** Cancelling common factors and keeping the original undefined point in the domain.

> **🧠 Mnemonic — Operations on functions**
> **"Same Domain, Divide Dare Not Zero"**
> Combine on the common domain; division excludes where g = 0.
> *Why it sticks:* a reminder of the single exception.

### 1.11 Trigonometric functions: positive and negative angles; radians and degrees; unit circle

**Definition.** One **radian** is the angle subtended at the centre by an arc equal in length to the radius. π radians = 180°.

**Key facts**
1. Radian ↔ degree: degrees × π/180 = radians; radians × 180/π = degrees. 1 rad ≈ 57°16′.
2. Arc length l = rθ (θ in radians).
3. On the unit circle point P(cos x, sin x); sin and cos are defined for all real x; tan x = sin x/cos x (cos x ≠ 0).
4. Signs by quadrant: I all positive; II sin; III tan; IV cos.
5. Identity sin²x + cos²x = 1 for all x; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.
6. Standard values: sin 0, 30, 45, 60, 90 = 0, 1/2, 1/√2, √3/2, 1.

**Rules.** Positive angles are anticlockwise, negative angles clockwise. sin(−x) = −sin x; cos(−x) = cos x. Period of sin and cos: 2π; tan: π.

**Worked example.** Convert 135° to radians: 135 × π/180 = 3π/4. Arc of a circle of radius 7 cm for 60°: l = 7 × π/3 ≈ 7.33 cm.

**Common errors.** Calculator in the wrong mode; sign errors by quadrant.

> **🧠 Mnemonic — Signs in quadrants**
> **"All Students Take Chocolate"** (ASTC)
> A — All positive (I)
> S — Sine (II)
> T — Tangent (III)
> C — Cosine (IV)
> *Why it sticks:* anticlockwise from quadrant I.

> **🧠 Mnemonic — Ratio definitions**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* the standard chant used worldwide.

### 1.12 Expressing sin(x ± y) and cos(x ± y); deducing tan(x ± y) and cot(x ± y)

**Definition.** The **compound-angle formulas** express trigonometric functions of a sum or difference in terms of the individual angles.

**Key facts**
1. sin(x ± y) = sin x cos y ± cos x sin y.
2. cos(x ± y) = cos x cos y ∓ sin x sin y.
3. tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y).
4. cot(x ± y) = (cot x cot y ∓ 1)/(cot y ± cot x).
5. Complementary: sin(π/2 − x) = cos x; sin(π − x) = sin x.

**Rules.** In cos the middle sign flips; in sin it stays.

**Worked example.** sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).

**Common errors.** Writing sin(x + y) = sin x + sin y.

> **🧠 Mnemonic — Compound angles**
> **"Sin Cos Cos Sin, Cos Cos Sin Sin with opposite sign"**
> sin(x+y) = sin x cos y + cos x sin y
> cos(x+y) = cos x cos y − sin x sin y
> *Why it sticks:* sound pattern as you write them.

### 1.13 Sum-to-product identities

**Definition.** Sums and differences of sines and cosines convert to products.

**Key facts**
1. sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2).
2. sin C − sin D = 2 cos((C+D)/2) sin((C−D)/2).
3. cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2).
4. cos C − cos D = −2 sin((C+D)/2) sin((C−D)/2).
5. Reverse: 2 sin x cos y = sin(x+y) + sin(x−y); 2 cos x cos y = cos(x+y) + cos(x−y); 2 sin x sin y = cos(x−y) − cos(x+y).

**Rules.** Use when you want to factorise.

**Worked example.** sin 75° + sin 15° = 2 sin 45° cos 30° = 2(1/√2)(√3/2) = √3/√2 = √(3/2).

**Common errors.** Losing the minus sign in cos C − cos D.

> **🧠 Mnemonic — Sum to product**
> **"Sine plus Sine = Two Sin Cos; Cos plus Cos = Two Cos Cos"**
> sin+sin → sin cos; cos+cos → cos cos
> sin−sin → cos sin; cos−cos → −sin sin
> *Why it sticks:* the product mirrors the kind of sum.

### 1.14 Identities for sin 2x, cos 2x, tan 2x, sin 3x, cos 3x, tan 3x

**Definition.** Multiple-angle formulas express functions of 2x and 3x in terms of x.

**Key facts**
1. sin 2x = 2 sin x cos x = 2 tan x/(1 + tan²x).
2. cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1 − tan²x)/(1 + tan²x).
3. tan 2x = 2 tan x/(1 − tan²x).
4. sin 3x = 3 sin x − 4 sin³x; cos 3x = 4cos³x − 3 cos x; tan 3x = (3 tan x − tan³x)/(1 − 3tan²x).
5. Half-angle: sin²x = (1 − cos 2x)/2; cos²x = (1 + cos 2x)/2.

**Rules.** Derived from the compound angle formulae with y = x.

**Worked example.** If sin x = 3/5, x acute: cos x = 4/5; sin 2x = 2(3/5)(4/5) = 24/25; cos 2x = 1 − 2(9/25) = 7/25.

**Common errors.** Swapping signs in the triple-angle formulas; sin 3x = 3 sin x − 4 sin³x (not +).

> **🧠 Mnemonic — Triple angle**
> **"Sine: 3 minus 4 cubed; Cos: 4 cubed minus 3"**
> sin 3x = 3 sin x − 4 sin³x
> cos 3x = 4cos³x − 3 cos x
> *Why it sticks:* each is the mirror image of the other.

---

## Unit II — Algebra (25 marks)

### 2.1 Complex numbers: need for complex numbers; algebraic properties; Fundamental Theorem of Algebra

**Definition.** A **complex number** is z = a + ib with a, b real and i = √−1 (i² = −1). a is the real part, b the imaginary part.

**Key facts**
1. Need: x² + 1 = 0 has no real root; i makes every quadratic solvable.
2. Powers of i: i⁴ = 1; i⁴ⁿ⁺¹ = i, i⁴ⁿ⁺² = −1, i⁴ⁿ⁺³ = −i.
3. Operations: (a+ib) ± (c+id) = (a±c) + i(b±d); (a+ib)(c+id) = (ac − bd) + i(ad + bc).
4. Conjugate z̄ = a − ib; z·z̄ = a² + b² = |z|²; modulus |z| = √(a²+b²); reciprocal 1/z = z̄/|z|².
5. Algebraic properties: closure, commutativity, associativity, additive identity 0, multiplicative identity 1, inverses, distributivity.
6. **Fundamental Theorem of Algebra (statement):** every polynomial equation of degree n ≥ 1 with complex coefficients has at least one complex root; hence exactly n roots counted with multiplicity.
7. Argand plane: z represented as point (a, b); polar form r(cos θ + i sin θ).

**Rules.** Complex roots of a real quadratic occur in conjugate pairs.

**Worked example.** (3 + 2i)/(1 − i) = (3 + 2i)(1 + i)/2 = (3 + 3i + 2i − 2)/2 = (1 + 5i)/2.

**Common errors.** Writing i² = 1; writing √a·√b = √(ab) for negative a, b.

> **🧠 Mnemonic — Powers of i**
> **"i, −1, −i, 1" — "I Never Ignore One"**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1
> *Why it sticks:* cycle of length 4.

### 2.2 Quadratic equations in complex numbers

**Definition.** A **quadratic equation** ax² + bx + c = 0 (a ≠ 0) has roots x = (−b ± √D)/2a with **discriminant** D = b² − 4ac.

**Key facts**
1. D > 0: two distinct real roots; D = 0: equal real roots; D < 0: two complex conjugate roots.
2. Sum of roots = −b/a; product = c/a.
3. For D < 0, √D = i√(−D).

**Rules.** x² − (sum)x + (product) = 0 forms an equation from its roots.

**Worked example.** x² + 2x + 5 = 0: D = 4 − 20 = −16; x = (−2 ± 4i)/2 = −1 ± 2i.

**Common errors.** Forgetting the ± sign or dividing only part by 2a.

> **🧠 Mnemonic — Quadratic formula**
> **"Minus b, plus or minus the square root of b squared minus four a c, all over two a"** (sung to "Pop Goes the Weasel")
> *Why it sticks:* a song fixes the exact order.

### 2.3 Linear inequalities: algebraic solution in one variable; number-line representation

**Definition.** A **linear inequality** in one variable compares two linear expressions using <, ≤, > or ≥.

**Key facts**
1. Equal numbers may be added to or subtracted from both sides without changing the sign.
2. Multiplying or dividing by a positive number keeps the sign; by a negative number **reverses** it.
3. Number line: hollow circle for strict inequality (<, >); filled circle for ≤, ≥.
4. System of inequalities: solution is the intersection of individual solutions.
5. Absolute value: |x − a| < r ⟺ a − r < x < a + r.

**Rules.** Solution of ax + b < 0 given a < 0 flips the sign when dividing.

**Worked example.** −3x + 5 ≤ 14 → −3x ≤ 9 → x ≥ −3 (sign reversed). Solution [−3, ∞).

**Common errors.** Not flipping the sign on dividing by a negative.

> **🧠 Mnemonic — Flip rule**
> **"Negative Number? Flip the Sign!"**
> Multiplying/dividing by a negative reverses < to >.
> *Why it sticks:* the sign turns upside down like the number.

### 2.4 Permutations and combinations: fundamental principle of counting; factorial n; formulae and applications

**Definition.** **Fundamental principle:** if one task can be done in m ways and another in n ways, then both in sequence can be done in m × n ways (multiplication) and either one in m + n ways (addition). n! = n(n − 1)…1, 0! = 1.

**Key facts**
1. ⁿPᵣ = n!/(n − r)! (arrangements); ⁿCᵣ = n!/(r!(n − r)!) (selections); ⁿPᵣ = r!·ⁿCᵣ.
2. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.
3. Arrangements of n objects with repeats: n!/(p!q!r!).
4. Circular arrangements: (n − 1)!.

**Rules.** Use P when order matters, C when it does not.

**Worked example.** Arrangements of letters of MISSISSIPPI: 11!/(4!4!2!) = 34650. Choose 3 from 7: ⁷C₃ = 35.

**Common errors.** Using permutations for committees; forgetting 0! = 1.

> **🧠 Mnemonic — P vs C**
> **"Permutation = Position, Combination = Committee"**
> P — order matters
> C — order does not matter
> *Why it sticks:* a position (president) differs, a committee seat does not.

### 2.5 Binomial theorem: statement and proof for positive integral indices; Pascal's triangle; general and middle term

**Definition.** For positive integer n, (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ, r = 0 to n.

**Key facts**
1. History: Pascal's triangle (known in India as Meru Prastara, Pingala c. 200 BCE; also Halayudha); binomial coefficients appear in its rows.
2. Proof by induction uses ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.
3. Number of terms n + 1; sum of coefficients 2ⁿ.
4. **General term** Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.
5. **Middle term:** n even: single middle term T_(n/2+1); n odd: two middle terms T_((n+1)/2) and T_((n+3)/2).
6. Pascal's triangle rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1.

**Rules.** Coefficient of xᵏ in (x + a)ⁿ found by setting r from the exponent.

**Worked example.** Expand (x + 2)⁴ = x⁴ + 8x³ + 24x² + 32x + 16 (coefficients 1,4,6,4,1 times 2ʳ). 5th term of (1+x)⁸: ⁸C₄x⁴ = 70x⁴.

**Common errors.** Writing Tᵣ as the (r+1)th term; sign errors in (a − b)ⁿ.

> **🧠 Mnemonic — Pascal's triangle**
> **"Each number is the sum of the two above"**
> ⁿCᵣ = ⁿ⁻¹Cᵣ₋₁ + ⁿ⁻¹Cᵣ
> *Why it sticks:* you can rebuild the triangle without a formula.

### 2.6 Sequence and series: geometric progression, general term and sum of n terms

**Definition.** A **geometric progression (G.P.)** a, ar, ar², … has constant ratio r between consecutive terms.

**Key facts**
1. General term aₙ = a rⁿ⁻¹.
2. Sum of n terms: Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1; Sₙ = na for r = 1.
3. Three numbers in G.P.: a/r, a, ar; product-based choices simplify.
4. A.P. recall: aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d].

**Rules.** For r < 1 it is easier to use Sₙ = a(1 − rⁿ)/(1 − r).

**Worked example.** G.P. 3, 6, 12, …: a = 3, r = 2; S₅ = 3(2⁵ − 1)/(2 − 1) = 93; a₆ = 3·2⁵ = 96.

**Common errors.** Using n instead of n − 1 as the exponent in the general term.

> **🧠 Mnemonic — G.P. general term**
> **"First times ratio to the (n minus one)"**
> aₙ = a · r^(n−1)
> *Why it sticks:* the first term has exponent 0.

### 2.7 Arithmetic and geometric series; infinite G.P. and its sum

**Definition.** A **series** is the indicated sum of a sequence. An **infinite G.P.** with |r| < 1 has sum S∞ = a/(1 − r).

**Key facts**
1. Arithmetic series: sum of n terms; sum of first n natural numbers n(n+1)/2; squares n(n+1)(2n+1)/6; cubes [n(n+1)/2]².
2. Infinite G.P. converges only if |r| < 1.
3. Recurring decimals as infinite G.P.: 0.333… = 0.3/(1 − 0.1) = 1/3.

**Rules.** S∞ = a/(1 − r), |r| < 1.

**Worked example.** 1 + 1/2 + 1/4 + … has a = 1, r = 1/2: S∞ = 1/(1/2) = 2.

**Common errors.** Applying the infinite sum for |r| ≥ 1.

> **🧠 Mnemonic — Infinite sum**
> **"First over One-minus-ratio"**
> S∞ = a/(1 − r)
> *Why it sticks:* a short phrase with the numerator first.

### 2.8 Geometric mean; relation between A.M. and G.M.

**Definition.** Geometric mean of positive a and b is G = √(ab); arithmetic mean A = (a + b)/2.

**Key facts**
1. n geometric means between a and b: ratio r = (b/a)^(1/(n+1)).
2. **A.M. ≥ G.M.** for positive numbers with equality iff a = b.
3. For two numbers, G² = A · H (H harmonic mean).
4. Insert n A.M.s between a and b: d = (b − a)/(n + 1).

**Rules.** Proof: A − G = (√a − √b)²/2 ≥ 0.

**Worked example.** a = 4, b = 9: A = 6.5, G = 6; A > G. Insert 2 G.M.s between 3 and 81: r = (27)^(1/3) = 3 → 9, 27.

**Common errors.** Applying A.M.–G.M. to negative numbers.

> **🧠 Mnemonic — A.M. vs G.M.**
> **"Arithmetic Always Above Geometric"**
> A.M. ≥ G.M. for positive numbers
> *Why it sticks:* alliteration for the inequality direction.

---

## Unit III — Coordinate Geometry (12 marks)

### 3.1 Straight lines: brief recall of 2-D geometry; slope; angle between two lines

**Definition.** The **slope** of a non-vertical line is m = tan θ = (y₂ − y₁)/(x₂ − x₁), θ the angle from the positive x-axis.

**Key facts**
1. Distance between (x₁,y₁) and (x₂,y₂): √[(x₂−x₁)² + (y₂−y₁)²]. Section formula: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)). Midpoint: average.
2. Parallel lines: m₁ = m₂; perpendicular: m₁m₂ = −1.
3. Angle between lines: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.
4. Collinear points have equal slopes.
5. Horizontal line slope 0; vertical line slope undefined.

**Rules.** Lines are perpendicular if m₁m₂ = −1 (1 + m₁m₂ = 0).

**Worked example.** Lines y = 2x + 1 and y = x/3 + 4: tan θ = |(2 − 1/3)/(1 + 2/3)| = |(5/3)/(5/3)| = 1, θ = 45°.

**Common errors.** Mixing numerator order in the slope; forgetting the modulus in the angle formula.

> **🧠 Mnemonic — Slope**
> **"Rise over Run"**
> m = Δy/Δx
> *Why it sticks:* a staircase picture.

### 3.2 Equations of a line: parallel to axes, point-slope, slope-intercept, two-point, intercept forms

**Definition.** The **equation of a line** is a linear relation satisfied by exactly the points on it.

**Key facts**
1. Parallel to x-axis: y = k; parallel to y-axis: x = h.
2. Point-slope: y − y₁ = m(x − x₁).
3. Slope-intercept: y = mx + c.
4. Two-point: y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁).
5. Intercept form: x/a + y/b = 1.
6. General: Ax + By + C = 0; distance from (x₁, y₁) to the line: |Ax₁ + By₁ + C|/√(A² + B²); between parallel lines: |C₁ − C₂|/√(A² + B²).

**Rules.** Slope from general form is −A/B.

**Worked example.** Line through (1, 2) and (3, 6): m = 2; y − 2 = 2(x − 1) → y = 2x. Distance of (1,1) from 3x + 4y − 10 = 0: |3 + 4 − 10|/5 = 3/5.

**Common errors.** Taking intercepts with the wrong sign.

> **🧠 Mnemonic — Line forms**
> **"Point-Slope, Slope-Intercept, Two-Points, Intercepts" — PSTI**
> P — point-slope; S — slope-intercept; T — two-point; I — intercept form
> *Why it sticks:* an acronym of the four forms.

### 3.3 Conic sections: sections of a cone (circle, ellipse, parabola, hyperbola); degenerate cases

**Definition.** A **conic** is the curve of intersection of a plane and a right circular cone: circle (plane ⟂ axis), ellipse (inclined), parabola (parallel to a generator), hyperbola (cuts both nappes).

**Key facts**
1. Degenerate conics: a point (plane through vertex), a straight line, a pair of intersecting lines.
2. Eccentricity e: circle 0; ellipse 0 < e < 1; parabola 1; hyperbola > 1.
3. Focus-directrix definition: PS = e · PM.

**Rules.** e = distance to focus / distance to directrix.

**Worked example.** A plane through the vertex parallel to a generator gives a straight line; through the vertex cutting both nappes gives two intersecting lines.

**Common errors.** Saying a parabola is a curved line with e < 1.

> **🧠 Mnemonic — Eccentricity**
> **"Circle 0, Ellipse less, Parabola one, Hyperbola more"**
> e = 0, 0<e<1, e = 1, e>1
> *Why it sticks:* ascending order of the four conics.

### 3.4 Standard equations and properties of parabola, ellipse and hyperbola; standard equation of a circle

**Definition.** **Circle:** (x − h)² + (y − k)² = r². **Parabola:** y² = 4ax. **Ellipse:** x²/a² + y²/b² = 1 (a > b). **Hyperbola:** x²/a² − y²/b² = 1.

**Key facts**
1. Parabola y² = 4ax: focus (a, 0), directrix x = −a, axis x-axis, latus rectum 4a. Variants y² = −4ax, x² = ±4ay.
2. Ellipse: b² = a²(1 − e²); foci (±ae, 0); major axis 2a; minor axis 2b; latus rectum 2b²/a.
3. Hyperbola: b² = a²(e² − 1); foci (±ae, 0); transverse axis 2a; conjugate axis 2b; latus rectum 2b²/a.
4. Circle: centre (h, k), radius r; general form x² + y² + 2gx + 2fy + c = 0 with centre (−g, −f), r = √(g² + f² − c).
5. Rectangular hyperbola: a = b, e = √2.

**Rules.** Ellipse: a² > b²; hyperbola: a² and b² unrestricted in relation.

**Worked example.** x²/25 + y²/9 = 1: a = 5, b = 3; e = √(1 − 9/25) = 4/5; foci (±4, 0); latus rectum 2×9/5 = 18/5.

**Common errors.** Using the ellipse relation for the hyperbola (sign in b²).

> **🧠 Mnemonic — Ellipse vs hyperbola**
> **"Ellipse: a²−b²; Hyperbola: a²+b²"** for c²
> Ellipse c² = a² − b²; hyperbola c² = a² + b²
> *Why it sticks:* hyperbola stretches outward, so it adds.

### 3.5 Three-dimensional geometry: coordinate axes and planes; coordinates of a point; distance between two points

**Definition.** In 3-D, three mutually perpendicular axes (X, Y, Z) meet at O; the coordinate planes XY, YZ, ZX divide space into 8 **octants**.

**Key facts**
1. Point P(x, y, z): x is distance from the YZ-plane, y from ZX, z from XY.
2. Distance between P(x₁,y₁,z₁) and Q(x₂,y₂,z₂): √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²].
3. Distance of P from origin: √(x² + y² + z²).
4. Section formula (internal): ((mx₂+nx₁)/(m+n), …); midpoint: average.
5. Points on the x-axis: (x, 0, 0); in the XY-plane: (x, y, 0).

**Rules.** Octant is determined by signs: (+,+,+) is the first octant.

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): √(9 + 16 + 144) = √169 = 13.

**Common errors.** Using 2-D distance formula (omitting z).

> **🧠 Mnemonic — Plane names**
> **"XY, YZ, ZX: Z, X, Y is the one missing"**
> A point in plane XY has z = 0; YZ has x = 0; ZX has y = 0
> *Why it sticks:* the missing letter is the zero coordinate.

---

## Unit IV — Calculus (8 marks)

### 4.1 Limits and derivatives: derivative as rate of change; intuitive idea of a limit; standard limits

**Definition.** lim(x→a) f(x) = L if f(x) approaches L as x approaches a (from both sides). The **derivative** f′(a) = lim(h→0) [f(a + h) − f(a)]/h.

**Key facts**
1. Limit laws: limit of sum, product, quotient (denominator limit ≠ 0).
2. Standard limits: lim(x→0) sin x/x = 1; lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹; lim(x→0) log_e(1+x)/x = 1; lim(x→0) (eˣ − 1)/x = 1; lim(x→0) (1 − cos x)/x² = 1/2; lim tan x/x = 1.
3. Derivative gives instantaneous rate of change (velocity = ds/dt) and the slope of the tangent: m = f′(x).
4. Left and right limits must be equal for the limit to exist.
5. Indeterminate 0/0 is removed by factorising or rationalising.

**Rules.** Limit of a polynomial at a is its value at a.

**Worked example.** lim(x→2) (x² − 4)/(x − 2) = lim (x + 2) = 4. lim(x→0) sin 3x/x = 3 · 1 = 3.

**Common errors.** Substituting x = a into 0/0; assuming sin x/x → 0.

> **🧠 Mnemonic — Standard limits**
> **"Sine, Log, Exp all over x give One"**
> lim sin x/x = lim log(1+x)/x = lim (eˣ−1)/x = 1
> *Why it sticks:* three limits, one value.

### 4.2 Derivatives of sum, difference, product and quotient; polynomial and trigonometric functions

**Definition.** The derivative d/dx f(x) = f′(x), obtained by first principles and then by rules.

**Key facts**
1. d/dx(xⁿ) = nxⁿ⁻¹; d/dx(constant) = 0.
2. (u ± v)′ = u′ ± v′.
3. Product rule (uv)′ = u′v + uv′.
4. Quotient rule (u/v)′ = (u′v − uv′)/v².
5. d/dx(sin x) = cos x; d/dx(cos x) = −sin x; d/dx(tan x) = sec²x; d/dx(cot x) = −cosec²x; d/dx(sec x) = sec x tan x; d/dx(cosec x) = −cosec x cot x.

**Rules.** Co-functions (cos, cot, cosec) have negative derivatives.

**Worked example.** y = x² sin x: y′ = 2x sin x + x² cos x. y = (x + 1)/(x − 1): y′ = [(x − 1) − (x + 1)]/(x − 1)² = −2/(x − 1)².

**Common errors.** Writing (uv)′ = u′v′; forgetting the minus sign for cos.

> **🧠 Mnemonic — Product and quotient rules**
> **"Low d-High minus High d-Low over Low-squared"**
> (u/v)′ = (v·u′ − u·v′)/v²
> *Why it sticks:* a rhyme popular in classrooms.

> **🧠 Mnemonic — Co-function derivatives**
> **"Co means minus"**
> cos, cot, cosec have negative derivatives.
> *Why it sticks:* the prefix "co" signals the sign.

---

## Unit V — Statistics and Probability (12 marks)

### 5.1 Statistics: measures of dispersion; mean deviation about mean and median

**Definition.** **Dispersion** measures how far data are spread. **Mean deviation** about a (mean or median) is the average of |xᵢ − a|.

**Key facts**
1. Range = largest − smallest.
2. M.D.(x̄) = Σ|xᵢ − x̄|/n (ungrouped); Σ fᵢ|xᵢ − x̄|/Σ fᵢ (grouped).
3. Mean deviation is least about the median.
4. Coefficient of M.D. = M.D./(mean or median).

**Rules.** Mean x̄ = Σxᵢ/n; grouped x̄ = Σfᵢxᵢ/Σfᵢ.

**Worked example.** Data 2, 4, 6, 8, 10: x̄ = 6; deviations 4, 2, 0, 2, 4; M.D. = 12/5 = 2.4.

**Common errors.** Taking signed deviations (they sum to zero).

> **🧠 Mnemonic — Mean deviation**
> **"Take the Absolute gap, then Average"**
> M.D. = Σ|x − a|/n
> *Why it sticks:* absolute value avoids cancellation.

### 5.2 Variance and standard deviation of ungrouped and grouped data

**Definition.** **Variance** σ² = Σ(xᵢ − x̄)²/n; **standard deviation** σ = √variance.

**Key facts**
1. σ² = Σxᵢ²/n − x̄² (short method).
2. Grouped: σ² = Σfᵢ(xᵢ − x̄)²/N; step-deviation method with d = (x − A)/h: σ² = h²[Σfd²/N − (Σfd/N)²].
3. Adding a constant leaves σ unchanged; multiplying by k multiplies σ by |k|.
4. Coefficient of variation CV = (σ/x̄) × 100%; lower CV means more consistency.

**Rules.** Compare series using CV, not σ, when means differ.

**Worked example.** Data 2, 4, 6, 8, 10: σ² = (16+4+0+4+16)/5 = 8; σ = 2√2 ≈ 2.83.

**Common errors.** Dividing by n − 1 (not required at this level); forgetting the square root.

> **🧠 Mnemonic — Variance**
> **"Mean of squares minus Square of mean"**
> σ² = Σx²/n − (x̄)²
> *Why it sticks:* the phrase order mirrors the formula.

### 5.3 Probability: random experiments, outcomes, sample spaces

**Definition.** A **random experiment** has more than one possible outcome that cannot be predicted in advance; the **sample space** S is the set of all outcomes.

**Key facts**
1. Coin toss S = {H, T}; die S = {1,…,6}; two coins S = {HH, HT, TH, TT} with 4 outcomes.
2. A sample point is a single outcome.
3. An **event** is a subset of S; simple event has one outcome; sure event is S; impossible event is ∅.

**Rules.** n(S) for r dice = 6ʳ; for n coins = 2ⁿ.

**Worked example.** Three coins: n(S) = 8; event "exactly two heads" = {HHT, HTH, THH}.

**Common errors.** Treating HT and TH as the same outcome for distinguishable coins.

> **🧠 Mnemonic — Sample space size**
> **"Coins two to the n, dice six to the r"**
> n(S) = 2ⁿ (coins); 6ʳ (dice)
> *Why it sticks:* simple powers.

### 5.4 Events: occurrence, 'not', 'and', 'or' events; exhaustive and mutually exclusive events

**Definition.** Event A **occurs** if the outcome belongs to A. 'Not A' = A′; 'A and B' = A ∩ B; 'A or B' = A ∪ B. Events are **mutually exclusive** if A ∩ B = ∅ and **exhaustive** if A ∪ B ∪ … = S.

**Key facts**
1. 'A but not B' = A ∩ B′.
2. Mutually exclusive and exhaustive events form a partition of S.
3. 'Neither A nor B' = A′ ∩ B′.

**Rules.** A, B mutually exclusive: P(A ∩ B) = 0.

**Worked example.** Die: A = even {2,4,6}, B = prime {2,3,5}: A ∪ B = {2,3,4,5,6}; A ∩ B = {2}; A′ = {1,3,5}.

**Common errors.** Confusing mutually exclusive with independent.

> **🧠 Mnemonic — Event words to set symbols**
> **"Not → bar, And → cap, Or → cup"**
> not A = A′; and = ∩; or = ∪
> *Why it sticks:* matches the earlier cup-and-cap picture.

### 5.5 Axiomatic (set-theoretic) probability; probability of an event and of 'not', 'and', 'or' events

**Definition.** Probability is a function P on events satisfying (i) 0 ≤ P(E) ≤ 1; (ii) P(S) = 1; (iii) P(A ∪ B) = P(A) + P(B) for mutually exclusive A, B.

**Key facts**
1. Equally likely outcomes: P(E) = n(E)/n(S).
2. P(not A) = 1 − P(A); P(∅) = 0.
3. Addition theorem: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
4. P(A or B) for mutually exclusive = P(A) + P(B).
5. P(A − B) = P(A) − P(A ∩ B).
6. Links with earlier classes: classical probability and relative frequency.

**Rules.** Odds in favour = P(E)/P(E′).

**Worked example.** A card drawn from 52: P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.

**Common errors.** Forgetting to subtract P(A ∩ B) for overlapping events; probability greater than 1.

> **🧠 Mnemonic — Addition rule**
> **"Add them up, take the twin back"**
> P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
> *Why it sticks:* the same logic as inclusion-exclusion for sets.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets | "Natural Zebras Quietly Run"** : N ⊂ Z ⊂ Q ⊂ R | N — Natural; Z — Integers (Zahlen); Q — Rationals (Quotient); R — Reals |
| 2 | Brackets | "Square Sits In, Round Runs Out" | Square — included end point; Round — excluded end point |
| 3 | Inclusion-exclusion | "Add, then Take back the Twin" | n(A ∪ B) = n(A) + n(B) − n(A ∩ B) |
| 4 | Symbol shapes | "∪ is a Cup (holds all), ∩ is a Cap (only the overlap)" | ∪ — Union, a cup holding everything; ∩ — Intersection, a cap covering only the common part |
| 5 | De Morgan | "Break the bar, change the sign" | (A ∪ B)′ → A′ ∩ B′; (A ∩ B)′ → A′ ∪ B′ |
| 6 | Product count | "Pair by Pair: p times q" | n(A × B) = p × q |
| 7 | DCR | "Don't Confuse Range"** : Domain (inputs), Co-domain (allowed outputs), Range (actual outputs) | D — Domain; C — Co-domain; R — Range |
| 8 | Function test | "One input, one output — or no function" | Every x has exactly one y. |
| 9 | Greatest integer | "Floor, not chop" | [x] is the floor: go down to the nearest integer. |
| 10 | Operations on functions | "Same Domain, Divide Dare Not Zero" | Combine on the common domain; division excludes where g = 0. |
| 11 | Signs in quadrants | "All Students Take Chocolate"** (ASTC) | A — All positive (I); S — Sine (II); T — Tangent (III); C — Cosine (IV) |
| 12 | Ratio definitions | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 13 | Compound angles | "Sin Cos Cos Sin, Cos Cos Sin Sin with opposite sign" | sin(x+y) = sin x cos y + cos x sin y; cos(x+y) = cos x cos y − sin x sin y |
| 14 | Sum to product | "Sine plus Sine = Two Sin Cos; Cos plus Cos = Two Cos Cos" | sin+sin → sin cos; cos+cos → cos cos; sin−sin → cos sin; cos−cos → −sin sin |
| 15 | Triple angle | "Sine: 3 minus 4 cubed; Cos: 4 cubed minus 3" | sin 3x = 3 sin x − 4 sin³x; cos 3x = 4cos³x − 3 cos x |
| 16 | Powers of i | "i, −1, −i, 1" — "I Never Ignore One" | i¹ = i; i² = −1; i³ = −i; i⁴ = 1 |
| 17 | Quadratic formula | "Minus b, plus or minus the square root of b squared minus four a c, all over two a"** (sung to "Pop Goes the Weasel") |  |
| 18 | Flip rule | "Negative Number? Flip the Sign!" | Multiplying/dividing by a negative reverses < to >. |
| 19 | P vs C | "Permutation = Position, Combination = Committee" | P — order matters; C — order does not matter |
| 20 | Pascal's triangle | "Each number is the sum of the two above" | ⁿCᵣ = ⁿ⁻¹Cᵣ₋₁ + ⁿ⁻¹Cᵣ |
| 21 | G.P. general term | "First times ratio to the (n minus one)" | aₙ = a · r^(n−1) |
| 22 | Infinite sum | "First over One-minus-ratio" | S∞ = a/(1 − r) |
| 23 | A.M. vs G.M. | "Arithmetic Always Above Geometric" | A.M. ≥ G.M. for positive numbers |
| 24 | Slope | "Rise over Run" | m = Δy/Δx |
| 25 | Line forms | "Point-Slope, Slope-Intercept, Two-Points, Intercepts" — PSTI | P — point-slope; S — slope-intercept; T — two-point; I — intercept form |
| 26 | Eccentricity | "Circle 0, Ellipse less, Parabola one, Hyperbola more" | e = 0, 0<e<1, e = 1, e>1 |
| 27 | Ellipse vs hyperbola | "Ellipse: a²−b²; Hyperbola: a²+b²"** for c² | Ellipse c² = a² − b²; hyperbola c² = a² + b² |
| 28 | Plane names | "XY, YZ, ZX: Z, X, Y is the one missing" | A point in plane XY has z = 0; YZ has x = 0; ZX has y = 0 |
| 29 | Standard limits | "Sine, Log, Exp all over x give One" | lim sin x/x = lim log(1+x)/x = lim (eˣ−1)/x = 1 |
| 30 | Product and quotient rules | "Low d-High minus High d-Low over Low-squared" | (u/v)′ = (v·u′ − u·v′)/v² |
| 31 | Co-function derivatives | "Co means minus" | cos, cot, cosec have negative derivatives. |
| 32 | Mean deviation | "Take the Absolute gap, then Average" | M.D. = Σ|x − a|/n |
| 33 | Variance | "Mean of squares minus Square of mean" | σ² = Σx²/n − (x̄)² |
| 34 | Sample space size | "Coins two to the n, dice six to the r" | n(S) = 2ⁿ (coins); 6ʳ (dice) |
| 35 | Event words to set symbols | "Not → bar, And → cap, Or → cup" | not A = A′; and = ∩; or = ∪ |
| 36 | Addition rule | "Add them up, take the twin back" | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |

---

## Sources
- NCERT, *Mathematics, Class XI*
- R.S. Aggarwal, *Senior Secondary School Mathematics for Class 11*; K.C. Sinha, *A Textbook of Mathematics*
- Parent syllabus: `../MZ_Class-11_Science-PCM.md` §3.3
