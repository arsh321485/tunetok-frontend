---
notes_for: school|LA|Class-11|Science-PCM
board: CBSE (Ladakh UT)
level: Class 11 (Senior Secondary — Science PCM)
subject: Mathematics
textbook: Mathematics, NCERT (rationalised edition)
session: 2026-27
mnemonic_count: 38
last_written: 2026-10-11
---

# Ladakh Class 11 (Science PCM) — Mathematics — Complete Study Notes
*Based on the syllabus in `../LA_Class-11_Science-PCM.md` §3.3 · Textbook: Mathematics, NCERT (rationalised edition) · Ladakh follows the CBSE/NCERT curriculum.*

## How to use these notes
Units I–V follow the syllabus order (23 / 25 / 12 / 8 / 12 = 80 marks theory; 20 marks internal). Every sub-topic listed in the syllabus table has its own heading. Each heading gives Definition, Key facts, Formulas (plain-text notation), a worked example and common errors. Where a list or set of formulas must be remembered there is a brain-icon mnemonic block, decoded in full; all are collected in the Master List at the end.

Notation: `^` means power, `sqrt()` square root, `nCr` / `nPr` combinations / permutations, `pi` = 3.14159..., `[x]` greatest integer, `|x|` modulus, `U` union, `n` between sets intersection (written `∩`).

> ⚠️ Unverified — the exact 2026-27 chapter-wise mark split inside each unit; unit weightages (23 / 25 / 12 / 8 / 12) follow the Ladakh syllabus file.

---

# Unit I — Sets and Functions (23 marks)

## Chapter: Sets

### 1.1 Sets and representations

**Definition.** A **set** is a well-defined collection of distinct objects; the objects are its **elements** or members. "Well-defined" means that for any object it is clear whether it belongs or not. We write `a ∈ A` (belongs) and `a ∉ A`.

**Key facts**
1. Sets are denoted by capital letters; elements are written in curly brackets.
2. **Roster (tabular) form:** list the elements, separated by commas, each once: `A = {2, 3, 5, 7}`.
3. **Set-builder form:** state the common property: `A = {x : x is a prime number less than 10}`.
4. Standard sets: N (natural numbers), W (whole), Z (integers), Q (rationals), R (reals), with `N ⊂ W ⊂ Z ⊂ Q ⊂ R`.
5. Order and repetition do not matter: `{1,2,2,3} = {3,1,2}`.

**Worked example.** Write `B = {x : x = n^2, n ∈ N, n ≤ 4}` in roster form.
Put n = 1, 2, 3, 4: squares 1, 4, 9, 16. So `B = {1, 4, 9, 16}`.

**Common errors.** "The collection of brave students" is not a set (not well-defined). Writing `{a, a, b}` as having three elements: it has two.

> **🧠 Mnemonic — Chain of number sets**
> **"Naughty Wolves Zip Quietly Round"**
> N — Natural numbers
> W — Whole numbers
> Z — Integers (German Zahlen)
> Q — Rational numbers (Quotients)
> R — Real numbers
> *Why it sticks:* each word is bigger than the one before, just as each set contains the previous one.

### 1.2 Empty set

**Definition.** The **empty (null/void) set** has no elements; it is denoted `∅` or `{ }`.

**Key facts**
1. `∅` is a subset of every set.
2. `{0}` is NOT empty: it has one element, 0. `{∅}` is also non-empty (one element, the empty set).
3. n(∅) = 0.

**Worked example.** Is `A = {x : x ∈ N, 3 < x < 4}` empty? No natural number lies strictly between 3 and 4, so `A = ∅`.

**Common errors.** Writing `∅ = {0}` or `∅ = {∅}`.

### 1.3 Finite sets

**Definition.** A set is **finite** if the counting of its elements ends; the number of elements is n(A), its cardinal number.

**Key facts**
1. `∅` is finite with n = 0.
2. A set with n elements has 2^n subsets.
3. Union of finitely many finite sets is finite.

**Worked example.** `A = {x : x is a month of the year starting with J}` = {January, June, July}; n(A) = 3, finite.

**Common errors.** Calling "the set of days in a year" infinite because it is large; large is not infinite.

### 1.4 Infinite sets

**Definition.** A set that is not finite is **infinite**: counting its elements never ends.

**Key facts**
1. N, Z, Q, R are infinite. The set of points on a line is infinite.
2. Every superset of an infinite set is infinite.
3. Between any two distinct reals there are infinitely many reals.

**Worked example.** Show `A = {x : x is a multiple of 5, x ∈ N}` is infinite: 5, 10, 15, ... never stops.

**Common errors.** Using "..." in a finite set without an end element, e.g. {1, 2, 3, ...} is infinite but {1, 2, ..., 100} is finite.

> **🧠 Mnemonic — Kinds of sets**
> **"E-F-I-E" — "Every Fox Is Equal"**
> E — Empty (no element)
> F — Finite (counting ends)
> I — Infinite (counting never ends)
> E — Equal (same elements)
> *Why it sticks:* the four syllabus kinds in the order they are listed.

### 1.5 Equal sets

**Definition.** Two sets A and B are **equal**, `A = B`, if every element of A is in B and every element of B is in A (A ⊂ B and B ⊂ A).

**Key facts**
1. Equal sets have the same elements irrespective of order/repetition.
2. **Equivalent sets** have the same number of elements but not necessarily the same elements.
3. To prove A = B, prove both inclusions.

**Worked example.** `A = {x : x^2 − 3x + 2 = 0}`, `B = {1, 2}`. Solving (x−1)(x−2) = 0 gives x = 1, 2, so A = B.

**Common errors.** Taking equivalent sets {1,2} and {5,6} as equal.

### 1.6 Subsets

**Definition.** A is a **subset** of B, `A ⊂ B`, if every element of A is also an element of B. If A ⊂ B and A ≠ B, A is a **proper subset**.

**Key facts**
1. Every set is a subset of itself; `∅ ⊂ A` for all A.
2. A set with n elements has 2^n subsets and 2^n − 1 proper subsets.
3. Intervals: `(a,b)` open, `[a,b]` closed; both are subsets of R.
4. Transitive: A ⊂ B and B ⊂ C implies A ⊂ C.

**Worked example.** List the subsets of {a, b}: ∅, {a}, {b}, {a,b}. That is 2^2 = 4 subsets (3 proper).

**Common errors.** Mixing `∈` with `⊂`: write `2 ∈ {1,2}` and `{2} ⊂ {1,2}`.

### 1.7 Power set

**Definition.** The **power set** P(A) is the set of all subsets of A.

**Key facts**
1. If n(A) = m, then n(P(A)) = 2^m.
2. P(∅) = {∅}, which has 1 element.
3. `∅` and A itself are always in P(A).

**Worked example.** `A = {1, 2, 3}`. P(A) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}; n = 2^3 = 8.

**Common errors.** Omitting ∅ or A itself from the list.

> **🧠 Mnemonic — Counting subsets**
> **"Two to the n"**
> 2^n — all subsets (power set size)
> 2^n − 1 — proper subsets (drop A itself)
> 2^n − 2 — non-empty proper subsets (drop ∅ too)
> *Why it sticks:* each element has two choices, "in" or "out" — so multiply 2 by itself n times.

### 1.8 Universal set

**Definition.** The **universal set** U is the set containing all objects under discussion in a given context; every other set is a subset of U.

**Key facts**
1. U changes with the problem: for integers, U = Z; for school students, U = all students.
2. Complements are always taken with respect to U.

**Worked example.** For A = {1,2,3} and B = {3,4,5}, a convenient U is {1,2,3,4,5,6}. Then A' = {4,5,6}.

**Common errors.** Not stating U before computing A'.

### 1.9 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle that represents U.

**Key facts**
1. Overlapping circles show common elements (A ∩ B).
2. Disjoint circles: A ∩ B = ∅.
3. Nested circle: subset.
4. For two sets: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
5. For three sets: n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).

**Worked example.** In a class of 60, 35 like tea (T), 30 like coffee (C), 10 like both. How many like at least one, and neither?
At least one = 35 + 30 − 10 = 55. Neither = 60 − 55 = 5.

**Common errors.** Adding n(A) + n(B) without subtracting the overlap; filling the overlap region last instead of first (always start with the innermost intersection).

### 1.10 Union

**Definition.** The **union** `A ∪ B` is the set of elements in A or in B (or both).

**Key facts**
1. `A ∪ B = {x : x ∈ A or x ∈ B}`.
2. Commutative, associative; `A ∪ ∅ = A`; `A ∪ U = U`; `A ∪ A = A`.
3. `A ⊂ A ∪ B` and `B ⊂ A ∪ B`.

**Worked example.** `A = {1,2,3}`, `B = {3,4}` → `A ∪ B = {1,2,3,4}` (3 listed once).

**Common errors.** Listing the common element twice.

### 1.11 Intersection

**Definition.** The **intersection** `A ∩ B` is the set of elements common to A and B.

**Key facts**
1. `A ∩ B = {x : x ∈ A and x ∈ B}`.
2. A and B are **disjoint** if `A ∩ B = ∅`.
3. `A ∩ ∅ = ∅`; `A ∩ U = A`; distributive: `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)` and `A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)`.

**Worked example.** `A = {x : x is even, x ≤ 10}`, `B = {x : x is a multiple of 3, x ≤ 10}`. A = {2,4,6,8,10}, B = {3,6,9}; `A ∩ B = {6}`.

**Common errors.** Confusing "and" (intersection) with "or" (union).

> **🧠 Mnemonic — Union vs intersection symbols**
> **"U for Union, ∩ is the Cap"**
> ∪ — looks like the letter U → Union ("or", everything)
> ∩ — looks like a cap/arch → Intersection ("and", only the common part)
> *Why it sticks:* the cup (U) holds everything; the cap (∩) covers only the overlap.

### 1.12 Difference

**Definition.** The **difference** `A − B` is the set of elements in A that are not in B.

**Key facts**
1. `A − B = {x : x ∈ A and x ∉ B}`; in general `A − B ≠ B − A`.
2. `A − B`, `A ∩ B`, `B − A` are mutually disjoint, and their union is `A ∪ B`.
3. n(A − B) = n(A) − n(A ∩ B).

**Worked example.** `A = {1,2,3,4}`, `B = {3,4,5}`: `A − B = {1,2}`, `B − A = {5}`.

**Common errors.** Assuming A − B = B − A.

### 1.13 Complement

**Definition.** The **complement** `A'` is the set of elements of U that are not in A: `A' = U − A`.

**Key facts**
1. `(A')' = A`; `∅' = U`; `U' = ∅`; `A ∪ A' = U`; `A ∩ A' = ∅`.
2. **De Morgan's laws:** `(A ∪ B)' = A' ∩ B'` and `(A ∩ B)' = A' ∪ B'`.
3. `A − B = A ∩ B'`.

**Worked example.** `U = {1,...,10}`, `A = {1,2,3,4}`, `B = {3,4,5,6}`. `A ∪ B = {1,...,6}` so `(A ∪ B)' = {7,8,9,10}`. `A' = {5,...,10}`, `B' = {1,2,7,8,9,10}`; `A' ∩ B' = {7,8,9,10}` ✓.

**Common errors.** Forgetting to flip the operation (∪ ↔ ∩) when breaking the bar.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> Break the bar — the complement is applied to each set separately
> Change the sign — ∪ becomes ∩ and ∩ becomes ∪
> *Why it sticks:* the line (bar) breaks in the middle and the sign flips like a switch.

## Chapter: Relations and Functions

### 1.14 Ordered pairs and Cartesian product

**Definition.** An **ordered pair** (a, b) is a pair in which order matters: (a, b) = (c, d) iff a = c and b = d. The **Cartesian product** `A × B = {(a, b) : a ∈ A, b ∈ B}`.

**Key facts**
1. n(A × B) = n(A) × n(B). `A × ∅ = ∅`.
2. In general `A × B ≠ B × A` (equal only if A = B or one is empty).
3. `R × R` is the coordinate plane; `A × B × C` is a set of ordered triplets.
4. If (x+1, 2) = (3, y−1) then x = 2, y = 3.

**Worked example.** `A = {1, 2}`, `B = {a, b, c}`. `A × B = {(1,a),(1,b),(1,c),(2,a),(2,b),(2,c)}`; n = 2×3 = 6. `B × A` has also 6 elements but different pairs.

**Common errors.** Treating (1,2) as the set {1,2}; counting pairs when one set is empty.

### 1.15 Relations — domain, co-domain, range

**Definition.** A **relation** R from A to B is any subset of `A × B`. **Domain** = set of first components; **co-domain** = B; **range** = set of second components actually used (range ⊂ co-domain).

**Key facts**
1. If n(A) = p and n(B) = q, the number of relations from A to B is 2^(pq).
2. (a, b) ∈ R is written `a R b`; b is the **image** of a.
3. A relation can be shown by roster form, arrow diagram or set-builder.

**Worked example.** `A = {1,2,3,4}`, R = {(x, y) : y = x + 2, x ∈ A, y ∈ {3,4,5,6,7}}. R = {(1,3),(2,4),(3,5),(4,6)}. Domain = {1,2,3,4}; range = {3,4,5,6}; co-domain = {3,4,5,6,7}.

**Common errors.** Confusing range with co-domain (7 is in co-domain but not in range).

> **🧠 Mnemonic — Domain, co-domain, range**
> **"DCR — Dining Chairs Reserved"**
> D — Domain: the inputs (first coordinates)
> C — Co-domain: the whole allowed target set
> R — Range: the outputs actually reached
> *Why it sticks:* chairs laid out (co-domain), only the reserved ones used (range).

### 1.16 Functions as special relations

**Definition.** A **function** f : A → B is a relation in which every element of A has **exactly one** image in B.

**Key facts**
1. Every element of the domain is used, none has two images.
2. Vertical line test: a vertical line meets the graph of a function at most once.
3. Number of functions from A to B = q^p if n(A)=p, n(B)=q.
4. A real function has domain and range subsets of R.

**Worked example.** R1 = {(1,a),(2,b),(3,a)} is a function (a repeated as image is fine). R2 = {(1,a),(1,b),(2,c)} is not (1 has two images).

**Common errors.** Rejecting a many-to-one correspondence; the rule is "no input with two outputs", not "no output used twice".

### 1.17 Constant function

**Definition.** `f(x) = c` for all real x, c constant. Domain = R, range = {c}.

**Key facts**
1. Graph: a horizontal line `y = c`.
2. Slope is 0.

**Worked example.** For `f(x) = 5`: f(−3) = 5, f(100) = 5, range {5}.

**Common errors.** Saying the range is R.

### 1.18 Identity function

**Definition.** `f(x) = x` for all x. Domain = range = R.

**Key facts**
1. Graph: line `y = x` through the origin at 45 degrees.
2. It is one-one and onto.

**Worked example.** f(−7) = −7; f(0.5) = 0.5.

**Common errors.** Confusing with the constant function.

### 1.19 Polynomial function

**Definition.** `f(x) = a0 + a1 x + a2 x^2 + ... + an x^n`, with real coefficients and non-negative integer n (an ≠ 0, degree n).

**Key facts**
1. Domain = R.
2. Degree 1: linear; degree 2: quadratic (parabola); degree 3: cubic.
3. Range of a quadratic `ax^2+bx+c` with a>0 is `[ (4ac−b^2)/(4a), ∞ )`.

**Worked example.** For f(x) = x^2 − 4x + 3: minimum at x = 2 giving f = 4 − 8 + 3 = −1; range = [−1, ∞).

**Common errors.** Calling `x^(1/2)` or `1/x` a polynomial (powers must be non-negative integers).

### 1.20 Rational function

**Definition.** `f(x) = p(x)/q(x)` where p, q are polynomials and q(x) ≠ 0.

**Key facts**
1. Domain = R minus the zeros of q.
2. `f(x) = 1/x` has domain and range `R − {0}`; graph is a rectangular hyperbola in quadrants I and III.

**Worked example.** Domain of `f(x) = (x+1)/(x^2 − 4)`: q = 0 at x = ±2 so domain = R − {2, −2}.

**Common errors.** Cancelling a factor and forgetting to exclude its zero from the domain.

### 1.21 Modulus function

**Definition.** `f(x) = |x| = x if x ≥ 0; = −x if x < 0`. Domain = R, range = [0, ∞).

**Key facts**
1. Graph: V-shape with vertex at the origin, symmetric about the y-axis.
2. `|x| < a` means `−a < x < a`; `|x| > a` means `x < −a` or `x > a` (a > 0).
3. `|xy| = |x||y|`; `|x + y| ≤ |x| + |y|`.

**Worked example.** Solve |x − 2| < 3: −3 < x − 2 < 3, so −1 < x < 5.

**Common errors.** Writing |x| = −x as a general rule; it applies only for x < 0.

### 1.22 Signum function

**Definition.** `f(x) = |x|/x` for x ≠ 0 and `f(0) = 0`. That is: 1 if x > 0; 0 if x = 0; −1 if x < 0.

**Key facts**
1. Domain = R, range = {−1, 0, 1}.
2. Graph: two horizontal rays at y = 1 (right) and y = −1 (left) and the point (0, 0).

**Worked example.** sgn(−8) = −1, sgn(3.2) = 1, sgn(0) = 0.

**Common errors.** Defining the value at 0 as 1 or leaving it undefined.

### 1.23 Exponential function

**Definition.** `f(x) = a^x`, a > 0, a ≠ 1. Domain R, range (0, ∞).

**Key facts**
1. Graph passes through (0, 1); never touches the x-axis.
2. a > 1: increasing; 0 < a < 1: decreasing.
3. Natural exponential: `e^x`, where e ≈ 2.718.
4. Laws: a^m · a^n = a^(m+n); (a^m)^n = a^(mn).

**Worked example.** f(x) = 2^x: f(3) = 8, f(0) = 1, f(−2) = 1/4.

**Common errors.** Believing a^x can be negative or zero.

### 1.24 Logarithmic function

**Definition.** `f(x) = log_a x`, a > 0, a ≠ 1, is the inverse of a^x: `log_a x = y` iff `a^y = x`. Domain (0, ∞), range R.

**Key facts**
1. Graph passes through (1, 0); the y-axis is an asymptote.
2. log_a(mn) = log_a m + log_a n; log_a(m/n) = log_a m − log_a n; log_a(m^k) = k log_a m; log_a a = 1; log_a 1 = 0.
3. Change of base: log_a b = (log_c b)/(log_c a).

**Worked example.** Evaluate log_2 32 + log_2 (1/4): 5 + (−2) = 3.

**Common errors.** Writing log(m + n) = log m + log n.

### 1.25 Greatest integer function

**Definition.** `f(x) = [x]` = the greatest integer less than or equal to x. Domain R, range Z.

**Key facts**
1. [3.7] = 3; [−2.3] = −3; [5] = 5.
2. `[x] = n` for `n ≤ x < n+1`.
3. Graph: a staircase of horizontal segments, closed (filled) at the left end, open at the right.
4. x = [x] + {x}, where {x} is the fractional part, 0 ≤ {x} < 1.

**Worked example.** Evaluate [−1.5] + [2.5] + [0.9]: −2 + 2 + 0 = 0.

**Common errors.** Computing [−2.3] = −2 (this is truncation, not the floor).

### 1.26 Sum, difference, product and quotient of functions

**Definition.** For f, g with domains D_f, D_g, on D = D_f ∩ D_g:
(f + g)(x) = f(x) + g(x); (f − g)(x) = f(x) − g(x); (fg)(x) = f(x) g(x); (f/g)(x) = f(x)/g(x), with g(x) ≠ 0; (kf)(x) = k f(x).

**Key facts**
1. The domain is the intersection of the domains (and for quotient, remove zeros of g).
2. Order matters for f − g and f/g.

**Worked example.** f(x) = x^2, g(x) = x + 1. (f+g)(x) = x^2 + x + 1; (f−g)(x) = x^2 − x − 1; (fg)(x) = x^3 + x^2; (f/g)(x) = x^2/(x+1), x ≠ −1. At x = 2: 7, 1, 12, 4/3.

**Common errors.** Ignoring the domain restriction x ≠ −1 in the quotient.

> **🧠 Mnemonic — Types of real functions in the syllabus**
> **"Clever Isaac Plays Real Music, Sings Easy Lovely Gaanas"**
> C — Constant
> I — Identity
> P — Polynomial
> R — Rational
> M — Modulus
> S — Signum
> E — Exponential
> L — Logarithmic
> G — Greatest integer
> *Why it sticks:* nine words for the nine functions, in syllabus order (a Hindi "Gaana" at the end for the last one).

## Chapter: Trigonometric Functions

### 1.27 Positive and negative angles, radian and degree measure

**Definition.** An **angle** is the rotation of a ray about its endpoint. Anticlockwise rotation gives a **positive** angle; clockwise gives a **negative** angle. One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius.

**Key facts**
1. 2*pi radians = 360 degrees; pi radians = 180 degrees; 1 radian = 57 degrees 17' 45" (approx).
2. Radian = (pi/180) × degree; degree = (180/pi) × radian.
3. Arc length: `l = r θ` (θ in radians).
4. Degree subdivisions: 1 degree = 60 minutes; 1 minute = 60 seconds.
5. Common: 30° = pi/6; 45° = pi/4; 60° = pi/3; 90° = pi/2; 120° = 2pi/3; 150° = 5pi/6; 270° = 3pi/2.

**Worked example.** (a) Convert 40°20' to radians: 40°20' = 40 + 1/3 = 121/3 degrees; × pi/180 = 121 pi / 540 rad. (b) A wheel of radius 15 cm turns through 75°; arc length = 15 × (75 × pi/180) = 15 × 5pi/12 = 25 pi/4 = 19.6 cm (pi = 3.14).

**Common errors.** Using `l = r θ` with θ in degrees; forgetting that a negative angle is clockwise.

> **🧠 Mnemonic — Radian-degree anchor**
> **"Pi is a Half-turn: pi = 180"**
> pi — 180 degrees (half revolution)
> pi/2 — 90, pi/3 — 60, pi/4 — 45, pi/6 — 30 (divide 180 by the denominator)
> 2 pi — 360
> *Why it sticks:* the denominator under pi just divides 180 — no formula needed.

### 1.28 Trigonometric functions and their graphs

**Definition.** For a point P(x, y) on the unit circle at angle θ: `sin θ = y`, `cos θ = x`, `tan θ = y/x`, `cosec θ = 1/y`, `sec θ = 1/x`, `cot θ = x/y`.

**Key facts**
1. Standard values:

| θ | 0 | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

2. Signs by quadrant: I all positive; II only sin (cosec); III only tan (cot); IV only cos (sec).
3. Domain/range: sin, cos: domain R, range [−1, 1], period 2pi. tan: domain R minus odd multiples of pi/2, range R, period pi. cot: domain R minus multiples of pi, period pi. sec, cosec: range (−∞, −1] U [1, ∞).
4. Graphs: sin is a wave through the origin; cos is the same wave shifted left by pi/2 (starts at 1); tan has vertical asymptotes at x = ±pi/2, ±3pi/2 and increases between them.
5. Allied angles: sin(−x) = −sin x; cos(−x) = cos x; sin(pi/2 − x) = cos x; sin(pi − x) = sin x; cos(pi − x) = −cos x; sin(pi + x) = −sin x; tan(pi + x) = tan x.

**Worked example.** Find sin 150° and cos 225°. 150° = 180° − 30° (quadrant II, sin positive): sin 150° = sin 30° = 1/2. 225° = 180° + 45° (quadrant III, cos negative): cos 225° = −cos 45° = −1/sqrt2.

**Common errors.** Taking sin and cos period as pi; forgetting tan 90° is undefined; wrong sign by quadrant.

> **🧠 Mnemonic — Trigonometric ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a chant of three syllables-groups; the reciprocals are cosec, sec, cot (the "co" ones pair as cos–sec, sin–cosec).

> **🧠 Mnemonic — Signs in the four quadrants**
> **ASTC — "All Students Take Coffee"**
> A — All positive (quadrant I)
> S — Sine (and cosec) positive (quadrant II)
> T — Tangent (and cot) positive (quadrant III)
> C — Cosine (and sec) positive (quadrant IV)
> *Why it sticks:* go anticlockwise from quadrant I reading A, S, T, C.

> **🧠 Mnemonic — sin values of 0, 30, 45, 60, 90**
> **"0, 1, 2, 3, 4 under root 4"**
> sin: sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2 = 0, 1/2, 1/sqrt2, sqrt3/2, 1
> cos: the same list written backwards
> *Why it sticks:* count 0 to 4 under a square root over 2; cos is the mirror image.

### 1.29 Trigonometric identities

**Definition.** A **trigonometric identity** is an equation true for all values of the angle where both sides are defined.

**Key facts**
1. Pythagorean: `sin^2 x + cos^2 x = 1`; `1 + tan^2 x = sec^2 x`; `1 + cot^2 x = cosec^2 x`.
2. Sum/difference: `sin(x ± y) = sin x cos y ± cos x sin y`; `cos(x ± y) = cos x cos y ∓ sin x sin y`; `tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y)`.
3. Double angle: `sin 2x = 2 sin x cos x = 2tan x/(1+tan^2 x)`; `cos 2x = cos^2 x − sin^2 x = 2cos^2 x − 1 = 1 − 2sin^2 x`; `tan 2x = 2tan x/(1 − tan^2 x)`.
4. Triple angle: `sin 3x = 3 sin x − 4 sin^3 x`; `cos 3x = 4cos^3 x − 3 cos x`; `tan 3x = (3tan x − tan^3 x)/(1 − 3tan^2 x)`.
5. Product to sum: `2 sin x cos y = sin(x+y) + sin(x−y)`; `2 cos x cos y = cos(x+y) + cos(x−y)`; `2 sin x sin y = cos(x−y) − cos(x+y)`.
6. Sum to product: `sin x + sin y = 2 sin((x+y)/2) cos((x−y)/2)`; `sin x − sin y = 2 cos((x+y)/2) sin((x−y)/2)`; `cos x + cos y = 2 cos((x+y)/2) cos((x−y)/2)`; `cos x − cos y = −2 sin((x+y)/2) sin((x−y)/2)`.

**Worked example.** (a) sin 75° = sin(45° + 30°) = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2) = (sqrt6 + sqrt2)/4.
(b) Prove `(sin 3x + sin x)/(cos 3x + cos x) = tan 2x`. Numerator = 2 sin 2x cos x; denominator = 2 cos 2x cos x; ratio = tan 2x. ✓

**Common errors.** Sign errors in `cos(x + y)` (it is minus sin x sin y); writing sin 2x = 2 sin x; dividing by a factor that may be zero.

> **🧠 Mnemonic — Compound-angle sign pattern**
> **"Sin-sin stay, Cos-cos flip"**
> sin(x ± y) = sin x cos y ± cos x sin y — sign stays the same
> cos(x ± y) = cos x cos y ∓ sin x sin y — sign flips
> *Why it sticks:* sine "stays" faithful to the sign; cosine "changes its mind".

> **🧠 Mnemonic — The three Pythagorean identities**
> **"1 plus tan-squared is sec-squared; cot goes with cosec"**
> sin^2 + cos^2 = 1 (divide by cos^2 gives 1 + tan^2 = sec^2)
> divide by sin^2 gives 1 + cot^2 = cosec^2
> *Why it sticks:* one master identity; the other two come by dividing by cos^2 or sin^2.

### 1.30 General solution of trigonometric equations

**Definition.** The **general solution** of a trigonometric equation is the expression giving all its solutions, using an integer n.

**Key facts**
1. `sin x = 0` ⇒ x = n pi; `cos x = 0` ⇒ x = (2n+1) pi/2; `tan x = 0` ⇒ x = n pi.
2. `sin x = sin y` ⇒ `x = n pi + (−1)^n y`.
3. `cos x = cos y` ⇒ `x = 2n pi ± y`.
4. `tan x = tan y` ⇒ `x = n pi + y`.
5. `sin^2 x = sin^2 y` or `cos^2 x = cos^2 y` or `tan^2 x = tan^2 y` ⇒ `x = n pi ± y`.
6. Principal solution: the solution in [0, 2pi) (for sin/cos) or in the first-turn interval.

**Worked example.** Solve `tan x = sqrt3` and `cos x = −1/2`.
(a) tan x = tan(pi/3) so x = n pi + pi/3.
(b) cos x = cos(2pi/3) so x = 2n pi ± 2pi/3.
Another: `sin x = −sqrt3/2`: sin(−pi/3) form gives x = n pi + (−1)^n (−pi/3) = n pi + (−1)^(n+1) pi/3.

**Common errors.** Using the principal value only; using `2n pi ± y` for sine; leaving n undefined (n ∈ Z).

> **🧠 Mnemonic — General solutions**
> **"Sine alternates, Cosine mirrors, Tangent repeats"**
> sin x = sin y — x = n pi + (−1)^n y (alternating sign)
> cos x = cos y — x = 2n pi ± y (mirror: plus or minus)
> tan x = tan y — x = n pi + y (repeats every pi)
> *Why it sticks:* three verbs for the three shapes of the graphs' symmetry.

---

# Unit II — Algebra (25 marks)

## Chapter: Complex Numbers and Quadratic Equations

### 2.1 Need for complex numbers

**Definition.** The equation `x^2 + 1 = 0` has no real root. We introduce **i** with `i^2 = −1`. A **complex number** is `z = a + ib`, a, b real; a is the real part Re(z), b the imaginary part Im(z). The set of complex numbers is C.

**Key facts**
1. R ⊂ C (b = 0); pure imaginary: a = 0.
2. `a + ib = c + id` iff a = c and b = d.
3. Powers of i: `i^1 = i`, `i^2 = −1`, `i^3 = −i`, `i^4 = 1`; in general `i^(4k) = 1`.
4. Square root of a negative real: `sqrt(−a) = i sqrt(a)` (a > 0). Beware: `sqrt(a) sqrt(b) = sqrt(ab)` fails when both a, b are negative.

**Worked example.** Find i^25 and i^(−35). 25 = 4 × 6 + 1 so i^25 = i. i^(−35) = 1/i^35; 35 = 4 × 8 + 3, i^35 = −i; 1/(−i) = i. So i^(−35) = i.

**Common errors.** sqrt(−2) × sqrt(−3) = sqrt(6) (wrong; it equals −sqrt6).

> **🧠 Mnemonic — Powers of i cycle**
> **"I, Negative one, Negative I, One" — remainder 1, 2, 3, 0**
> remainder 1 → i
> remainder 2 → −1
> remainder 3 → −i
> remainder 0 → 1
> *Why it sticks:* divide the exponent by 4; the four answers repeat like a clock.

### 2.2 Algebraic properties of complex numbers

**Definition.** For z1 = a + ib and z2 = c + id the operations are defined by treating i as a symbol with `i^2 = −1`.

**Key facts**
1. Addition: (a + c) + i(b + d). Subtraction similar.
2. Multiplication: (a + ib)(c + id) = (ac − bd) + i(ad + bc).
3. Division: z1/z2 = z1 × conj(z2) / |z2|^2 = [(ac + bd) + i(bc − ad)]/(c^2 + d^2).
4. Closure, commutative, associative, distributive laws hold; additive identity 0, multiplicative identity 1; additive inverse −z, multiplicative inverse 1/z = conj(z)/|z|^2 (z ≠ 0).
5. Complex numbers cannot be ordered: z1 < z2 has no meaning (unless both are real).

**Worked example.** Express (2 + 3i)/(1 − i) as a + ib. Multiply top and bottom by (1 + i): numerator (2 + 3i)(1 + i) = 2 + 2i + 3i + 3i^2 = −1 + 5i; denominator (1 − i)(1 + i) = 2. Result = −1/2 + (5/2) i.

**Common errors.** Forgetting that i^2 = −1 when multiplying; dividing without rationalising with the conjugate.

### 2.3 Argand plane

**Definition.** The **Argand (complex) plane** represents z = x + iy by the point (x, y): the x-axis is the **real axis**, the y-axis the **imaginary axis**.

**Key facts**
1. Polar form: z = r (cos θ + i sin θ), r = |z|, θ = argument.
2. Principal argument lies in (−pi, pi]; locate the quadrant first: tan θ = y/x gives only the reference angle.
3. Addition of complex numbers is vector addition (parallelogram law).
4. Conjugate is the mirror image in the real axis.

**Worked example.** Write z = 1 + i sqrt3 in polar form. r = sqrt(1 + 3) = 2; tan θ = sqrt3, point in quadrant I so θ = pi/3. z = 2(cos pi/3 + i sin pi/3).

**Common errors.** Reading θ = tan^(−1)(y/x) blindly for points in quadrant II or III.

### 2.4 Modulus and conjugate

**Definition.** For z = x + iy: **modulus** `|z| = sqrt(x^2 + y^2)` (distance from the origin); **conjugate** `z̄ = x − iy`.

**Key facts**
1. `z z̄ = |z|^2`.
2. `conj(z1 + z2) = z̄1 + z̄2`; `conj(z1 z2) = z̄1 z̄2`; `conj(z̄) = z`.
3. z is real iff z = z̄; Re(z) = (z + z̄)/2; Im(z) = (z − z̄)/(2i).
4. `|z1 z2| = |z1||z2|`; `|z1/z2| = |z1|/|z2|`; `|z1 + z2| ≤ |z1| + |z2|` (triangle inequality).

**Worked example.** Find the modulus and conjugate of (3 − 4i)/(1 + 2i). Value = (3 − 4i)(1 − 2i)/5 = (3 − 6i − 4i + 8i^2)/5 = (−5 − 10i)/5 = −1 − 2i. Modulus = sqrt(1 + 4) = sqrt5; conjugate = −1 + 2i. Check: |3 − 4i|/|1 + 2i| = 5/sqrt5 = sqrt5 ✓.

**Common errors.** Using |z| = x + y; conjugating only the imaginary unit but not the real denominator work.

### 2.5 Quadratic equations with real coefficients in the complex number system

**Definition.** For `ax^2 + bx + c = 0`, a, b, c real, a ≠ 0, the discriminant is `D = b^2 − 4ac`.

**Key facts**
1. Roots: `x = [−b ± sqrt(b^2 − 4ac)]/(2a)`.
2. If D < 0 the roots are complex conjugates: `x = [−b ± i sqrt(4ac − b^2)]/(2a)`.
3. D > 0: two distinct real roots; D = 0: equal real roots.
4. Sum of roots = −b/a; product = c/a.
5. Complex roots of a real quadratic always occur as a conjugate pair.

**Worked example.** Solve x^2 + x + 1 = 0. D = 1 − 4 = −3; x = (−1 ± i sqrt3)/2. Check: sum = −1 = −b/a ✓; product = (1 + 3)/4 = 1 = c/a ✓.

**Common errors.** Leaving sqrt(−3) unsimplified; sign slip in −b; writing only one root.

> **🧠 Mnemonic — Quadratic formula (chant)**
> **"x equals negative b, plus or minus the square root of b-squared minus four a c, all over two a"**
> −b — negative b
> ± — two roots
> sqrt(b^2 − 4ac) — the discriminant under the root
> 2a — all over two a
> *Why it sticks:* sung to a simple tune, the sentence IS the formula.

## Chapter: Linear Inequalities

### 2.6 Linear inequalities in one and two variables — algebraic and graphical solution

**Definition.** A **linear inequality** compares linear expressions using <, >, ≤, ≥. Its solution set is all values making it true.

**Key facts**
1. Rules: add/subtract the same number on both sides — direction unchanged. Multiply/divide by a **positive** number — unchanged; by a **negative** number — **reverse** the sign.
2. One variable: solution is an interval on the number line; open circle for < >, filled for ≤ ≥.
3. Two variables: `ax + by ≤ c` represents a **half-plane**. Draw the line `ax + by = c` (solid for ≤ ≥, dotted for < >); test the origin (0, 0) (if it is not on the line) to choose the side.
4. System: the solution is the common (overlapping) region; x ≥ 0, y ≥ 0 restricts to quadrant I.
5. Absolute value: `|x| ≤ a` ⇔ −a ≤ x ≤ a; `|x| ≥ a` ⇔ x ≤ −a or x ≥ a.

**Worked example.** (a) Solve 3x − 2 < 2x + 1: x < 3, i.e. (−∞, 3). (b) Solve −2x ≥ 6: divide by −2 and flip: x ≤ −3. (c) Graph 3x + 2y ≤ 12 with x, y ≥ 0: line through (4, 0) and (0, 6), solid. Test (0, 0): 0 ≤ 12 true, so shade towards the origin; the region is the triangle with vertices (0,0), (4,0), (0,6).

**Common errors.** Not flipping the sign on multiplying by a negative; a dotted line for ≤; shading the wrong side.

> **🧠 Mnemonic — Inequality rule**
> **"Negative Flips"**
> Negative multiply/divide — flip the inequality sign
> Positive — keep the sign
> Graph: dotted for < >, solid for ≤ ≥ ; test the origin
> *Why it sticks:* a negative turns the number line around, so the sign turns too.

## Chapter: Permutations and Combinations

### 2.7 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one event can occur in m ways and, following it, a second event in n ways, the two together occur in m × n ways. **Addition principle:** if two events are mutually exclusive, with m and n ways, then one or the other occurs in m + n ways.

**Key facts**
1. Extends to any number of stages.
2. "AND / then" means multiply; "OR / either" means add.
3. Restrictions (first digit non-zero, repetition not allowed) are handled first.

**Worked example.** How many 3-digit numbers can be formed from 1–9 if repetition is not allowed? Hundreds: 9 ways, tens: 8, ones: 7. Total = 9 × 8 × 7 = 504.

**Common errors.** Adding where stages are in sequence; ignoring "no repetition".

> **🧠 Mnemonic — Which principle**
> **"AND multiplies, OR adds"**
> AND / then / followed by — multiply (m × n)
> OR / either / alternatively — add (m + n)
> *Why it sticks:* AND builds a bigger tree; OR just joins two separate piles.

### 2.8 Factorial

**Definition.** For a positive integer n, `n! = n × (n−1) × (n−2) × ... × 2 × 1`. By definition `0! = 1`.

**Key facts**
1. `n! = n × (n−1)!`.
2. 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040, 8! = 40320.
3. Not additive: (a + b)! ≠ a! + b!.

**Worked example.** Evaluate 8!/(6! × 2!) = (8 × 7 × 6!)/(6! × 2) = 56/2 = 28.

**Common errors.** Taking 0! = 0; cancelling without writing the larger factorial as a product.

### 2.9 Permutations nPr and combinations nCr with derivations and applications

**Definition.** A **permutation** is an arrangement of r objects chosen from n distinct objects (order matters). A **combination** is a selection (order does not matter).

**Key facts**
1. **Derivation of nPr.** Fill r places in order: first n ways, second n−1, ..., r-th n−r+1. By the multiplication principle `nPr = n(n−1)...(n−r+1) = n!/(n−r)!`.
2. nPn = n!; nP0 = 1; nP1 = n.
3. **Derivation of nCr.** Each combination of r objects can be arranged in r! ways, so `nPr = nCr × r!`, hence `nCr = n!/[r!(n−r)!]`.
4. nCr = nC(n−r); nC0 = nCn = 1; nCr + nC(r−1) = (n+1)Cr.
5. If nCa = nCb then a = b or a + b = n.
6. Permutations when p objects are alike of one kind, q of another: `n!/(p! q! ...)`.
7. Applications: with conditions — treat required-together objects as one block; arrange the rest, then arrange inside the block.

**Worked example.**
(a) Arrangements of the letters of MISSISSIPPI: 11 letters with I ×4, S ×4, P ×2: 11!/(4! 4! 2!) = 39916800/1152 = 34650.
(b) A committee of 3 from 5 men and 4 women with at least one woman: total 9C3 = 84; all men 5C3 = 10; answer = 84 − 10 = 74.
(c) Words using the letters of "DELHI" with D and E together: block (DE) in 2 ways; arrange 4 units: 4! = 24; total 2 × 24 = 48.

**Common errors.** Using nPr where order does not matter; forgetting to divide by repeated letters; in "at least" problems adding many cases instead of using the complement.

> **🧠 Mnemonic — Permutation vs combination**
> **"Permutation = Position; Combination = Committee"**
> Permutation — Position/Placing: order matters, nPr = n!/(n−r)!
> Combination — Committee/Choosing: order ignored, nCr = n!/[r!(n−r)!]
> *Why it sticks:* a committee has no first or last member; a queue has.

> **🧠 Mnemonic — nCr identities**
> **"Symmetry, Edges, Pascal"**
> Symmetry — nCr = nC(n−r)
> Edges — nC0 = nCn = 1
> Pascal — nCr + nC(r−1) = (n+1)Cr
> *Why it sticks:* the three S-E-P properties explain every row of Pascal's triangle.

---

## Chapter: Binomial Theorem

### 2.10 Binomial theorem for a positive integral index

**Definition.** For every positive integer n, `(a + b)^n = nC0 a^n + nC1 a^(n−1) b + nC2 a^(n−2) b^2 + ... + nCn b^n`.

**Key facts**
1. There are n + 1 terms; the sum of the indices of a and b in every term is n.
2. The coefficients nC0, nC1, ..., nCn are the **binomial coefficients**; they are symmetric.
3. Putting a = 1, b = x: `(1 + x)^n = Σ nCr x^r`; total of coefficients: `2^n`.
4. `(a − b)^n` has alternating signs: the term with b^r carries (−1)^r.

**Worked example.** Expand (x + 2)^4 = x^4 + 4C1 x^3 (2) + 4C2 x^2 (4) + 4C3 x (8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16. At x = 1: 81 = 3^4 ✓.

**Common errors.** Dropping the power of the second term (2^r); not alternating signs in (a − b)^n.

### 2.11 Pascal's triangle

**Definition.** **Pascal's triangle** is a triangular array whose n-th row (counting the top 1 as row 0) lists the coefficients of (a + b)^n.

**Key facts**
1. Each entry is the sum of the two entries just above it (because nCr + nC(r−1) = (n+1)Cr).
2. Rows: 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 / 1 5 10 10 5 1 / 1 6 15 20 15 6 1.
3. Row n sums to 2^n; each row is symmetric.

**Worked example.** Expand (1 − y)^5 using row 5 (1, 5, 10, 10, 5, 1) with alternating signs: 1 − 5y + 10y^2 − 10y^3 + 5y^4 − y^5.

**Common errors.** Starting the row count at 1 instead of 0 (then the row number is off by one).

> **🧠 Mnemonic — Building Pascal's triangle**
> **"Add the two above"**
> Edges — always 1
> Inside — each number = left-above + right-above
> Row n — sums to 2^n
> *Why it sticks:* every number is a "sum of its parents".

### 2.12 General and middle terms

**Definition.** The **general term** of (a + b)^n is `T(r+1) = nCr a^(n−r) b^r`, r = 0, 1, ..., n.

**Key facts**
1. n even: one middle term, `T(n/2 + 1)`.
2. n odd: two middle terms, `T((n+1)/2)` and `T((n+3)/2)`.
3. To find the term free of x (independent term), put the power of x equal to 0 in T(r+1).
4. Coefficient of a given power: equate the exponent of x to that power and solve for r.

**Worked example.** (a) Term independent of x in (x + 1/x)^6: T(r+1) = 6Cr x^(6−r) x^(−r) = 6Cr x^(6−2r); 6 − 2r = 0 ⇒ r = 3; term = 6C3 = 20.
(b) Middle term of (2x + 3)^5: n = 5 odd so T3 and T4: T3 = 5C2 (2x)^3 (3)^2 = 10 × 8x^3 × 9 = 720 x^3; T4 = 5C3 (2x)^2 (3)^3 = 10 × 4x^2 × 27 = 1080 x^2.

**Common errors.** Calling T(r) the general term for the r-th power; confusing T(r+1) with the (r+1)-th power.

> **🧠 Mnemonic — General term of (a + b)^n**
> **"T plus one: n-C-r, a down, b up"**
> T(r+1) — the (r+1)-th term
> nCr — the coefficient
> a^(n−r) — power of a goes down from n
> b^r — power of b goes up from 0
> *Why it sticks:* a falls while b rises, always summing to n.

---

## Chapter: Sequences and Series

### 2.13 Arithmetic progression

**Definition.** An **AP** is a sequence in which each term after the first is obtained by adding a fixed number d (common difference): a, a + d, a + 2d, ...

**Key facts**
1. n-th term: `a_n = a + (n−1)d`.
2. Sum of n terms: `S_n = (n/2)[2a + (n−1)d] = (n/2)(a + l)`, where l = last term.
3. Three terms in AP: a − d, a, a + d. Four terms: a − 3d, a − d, a + d, a + 3d.
4. If a, b, c are in AP then 2b = a + c.

**Worked example.** The 3rd term of an AP is 7 and the 7th term is 15. Find S_20. a + 2d = 7 and a + 6d = 15 ⇒ 4d = 8, d = 2, a = 3. S_20 = (20/2)[6 + 19 × 2] = 10 × 44 = 440.

**Common errors.** Using n instead of n − 1 in the n-th term; mixing the formulas for AP and GP.

### 2.14 Arithmetic mean

**Definition.** The **arithmetic mean** of a and b is the number A such that a, A, b are in AP: `A = (a + b)/2`.

**Key facts**
1. n arithmetic means between a and b: common difference `d = (b − a)/(n + 1)`, and the means are a + d, a + 2d, ..., a + nd.
2. Sum of the n means = n × (a + b)/2.

**Worked example.** Insert 4 arithmetic means between 3 and 18. d = (18 − 3)/5 = 3. Means: 6, 9, 12, 15.

**Common errors.** Dividing by n instead of n + 1.

> **🧠 Mnemonic — AP formulas**
> **"AP is Add, Plus-d"**
> a_n = a + (n−1)d
> S_n = n/2 [2a + (n−1)d] = n/2 (first + last)
> AM = (a + b)/2 ; d = (b−a)/(n+1)
> *Why it sticks:* an AP "adds"; the average of first and last times the count gives the sum.

### 2.15 Geometric progression

**Definition.** A **GP** is a sequence in which each term is a fixed non-zero multiple r (common ratio) of the previous: a, ar, ar^2, ...

**Key facts**
1. n-th term (general term): `a_n = a r^(n−1)`.
2. `r = a_(n+1)/a_n`.
3. Three terms in GP: a/r, a, ar. If a, b, c in GP then b^2 = ac.

**Worked example.** The 2nd term of a GP is 6 and the 5th term is 162. r^3 = 162/6 = 27, r = 3; a = 2. General term: 2 × 3^(n−1). Check: a_5 = 2 × 81 = 162 ✓.

**Common errors.** Treating r as a difference; r^(n) instead of r^(n−1).

### 2.16 Sum of n terms of a GP

**Definition.** `S_n = a + ar + ... + ar^(n−1)`.

**Key facts**
1. `S_n = a (r^n − 1)/(r − 1)` for r > 1 (or r ≠ 1); `S_n = a (1 − r^n)/(1 − r)` for r < 1.
2. If r = 1, S_n = n a.

**Worked example.** Sum of 2, 6, 18, ... to 6 terms: r = 3; S_6 = 2(3^6 − 1)/(3 − 1) = 729 − 1 = 728.

**Common errors.** Using the r > 1 form when r < 1 gives sign trouble; forgetting r = 1 is a special case.

### 2.17 Infinite GP and its sum

**Definition.** An **infinite GP** has infinitely many terms: a, ar, ar^2, ...

**Key facts**
1. The sum to infinity exists only if |r| < 1: `S∞ = a/(1 − r)`.
2. If |r| ≥ 1 the sum does not exist (diverges).
3. Recurring decimals are infinite GPs.

**Worked example.** Find the sum 8 + 4 + 2 + 1 + ... : a = 8, r = 1/2; S∞ = 8/(1 − 1/2) = 16. Also 0.333... = 0.3/(1 − 0.1) = 1/3.

**Common errors.** Using S∞ with |r| ≥ 1.

### 2.18 Geometric mean

**Definition.** The **geometric mean** of two positive numbers a, b is `G = sqrt(ab)`, so that a, G, b are in GP.

**Key facts**
1. n geometric means between a and b: ratio `r = (b/a)^(1/(n+1))`; the means are ar, ar^2, ..., ar^n.
2. Product of the n means = (sqrt(ab))^n = G^n.

**Worked example.** Insert 2 geometric means between 3 and 81. r^3 = 81/3 = 27, r = 3. Means: 9 and 27.

**Common errors.** Using the exponent 1/n instead of 1/(n+1).

> **🧠 Mnemonic — GP formulas**
> **"GP is Grow by r-times"**
> a_n = a r^(n−1)
> S_n = a (r^n − 1)/(r − 1)
> S∞ = a/(1 − r), only if |r| < 1
> GM = sqrt(ab)
> *Why it sticks:* a GP "grows by multiplying"; the infinite sum is first term over (1 − ratio).

### 2.19 Relation between AM and GM

**Definition.** For positive numbers a, b with `A = (a + b)/2` and `G = sqrt(ab)`: **A ≥ G**, with equality iff a = b.

**Key facts**
1. Proof: A − G = (sqrt a − sqrt b)^2 / 2 ≥ 0.
2. Also `G^2 = A × H` where H is the harmonic mean (for two numbers).
3. The numbers a, b are the roots of `x^2 − 2A x + G^2 = 0`.
4. For n positive numbers, AM ≥ GM also holds.
5. Application: for positive x, `x + 1/x ≥ 2`.

**Worked example.** If the AM of two positive numbers is 10 and the GM is 8, find them. x^2 − 20x + 64 = 0 ⇒ (x − 16)(x − 4) = 0; the numbers are 16 and 4. Check: (16 + 4)/2 = 10; sqrt(64) = 8 ✓.

**Common errors.** Writing A ≤ G; applying AM ≥ GM to negative numbers.

> **🧠 Mnemonic — AM versus GM**
> **"Arithmetic Mean Always Greater or equal"**
> AM — Arithmetic Mean (a + b)/2
> GM — Geometric Mean sqrt(ab)
> AM >= GM, equal only when the numbers are equal
> *Why it sticks:* the A (arithmetic) is the "bigger" mean; AM-GM reads left-to-right as "greater or equal".

---

# Unit III — Coordinate Geometry (12 marks)

## Chapter: Straight Lines

### 3.1 Slope of a line

**Definition.** The **slope** (gradient) m of a non-vertical line is `m = tan θ`, where θ is the angle the line makes with the positive x-axis, measured anticlockwise.

**Key facts**
1. Through (x1, y1), (x2, y2): `m = (y2 − y1)/(x2 − x1)`.
2. Horizontal line: m = 0; vertical line: slope not defined.
3. Parallel lines: m1 = m2. Perpendicular lines: m1 m2 = −1.
4. Three points are collinear iff the slopes of AB and BC are equal.

**Worked example.** Find the slope of the line through (2, 3) and (6, 11): m = (11 − 3)/(6 − 2) = 2 (θ = tan^(−1) 2). A line perpendicular to it has slope −1/2.

**Common errors.** Subtracting in different orders in numerator and denominator.

### 3.2 Angle between two lines

**Definition.** The acute angle θ between lines of slopes m1 and m2 satisfies `tan θ = |(m2 − m1)/(1 + m1 m2)|`.

**Key facts**
1. Parallel: m1 = m2 (θ = 0). Perpendicular: 1 + m1 m2 = 0.
2. The obtuse angle is 180° − θ.
3. For lines `a1x + b1y + c1 = 0` and `a2x + b2y + c2 = 0`, the slopes are −a1/b1 and −a2/b2.

**Worked example.** Angle between y = 2x + 1 and y = 3x − 4: tan θ = |(3 − 2)/(1 + 6)| = 1/7; θ = tan^(−1)(1/7).

**Common errors.** Forgetting the modulus; applying the formula when one line is vertical.

> **🧠 Mnemonic — Slope facts**
> **"Parallel Equal, Perpendicular Negative-reciprocal"**
> Parallel — m1 = m2
> Perpendicular — m1 × m2 = −1
> Angle — tan θ = |(m2 − m1)/(1 + m1 m2)|
> *Why it sticks:* equal slopes never meet; flip and negate to turn through 90 degrees.

### 3.3 Various forms of the equation of a line — parallel to axes

**Definition.** A line parallel to the x-axis at distance b: `y = b`. A line parallel to the y-axis at distance a: `x = a`.

**Key facts**
1. The x-axis itself is y = 0; the y-axis is x = 0.
2. The slope of `y = b` is 0; that of `x = a` is undefined.

**Worked example.** The line through (3, −2) parallel to the x-axis is y = −2; the line parallel to the y-axis is x = 3.

**Common errors.** Swapping x and y (the line y = b is horizontal).

### 3.4 Various forms of the equation of a line — point-slope

**Definition.** The line through (x0, y0) with slope m: `y − y0 = m (x − x0)`.

**Key facts**
1. Needs one point and the slope.
2. Rearrangement gives the general form.

**Worked example.** Slope 3 through (1, 2): y − 2 = 3(x − 1) ⇒ 3x − y − 1 = 0.

**Common errors.** Writing y + y0 or using the wrong sign for the point coordinates.

### 3.5 Various forms of the equation of a line — two-point

**Definition.** The line through (x1, y1) and (x2, y2): `y − y1 = [(y2 − y1)/(x2 − x1)] (x − x1)`.

**Key facts**
1. Obtained from the point-slope form with m = (y2 − y1)/(x2 − x1).
2. Works only when x1 ≠ x2 (otherwise the line is x = x1).

**Worked example.** Through (1, 2) and (3, 8): m = 6/2 = 3; y − 2 = 3(x − 1) ⇒ y = 3x − 1.

**Common errors.** Using the same point inconsistently for y and x.

### 3.6 Various forms of the equation of a line — slope-intercept

**Definition.** The line with slope m and y-intercept c: `y = m x + c`. With x-intercept d: `y = m (x − d)`.

**Key facts**
1. Read m and c directly from the equation once it is solved for y.
2. Intercept c is the y-value at x = 0.

**Worked example.** Slope −2, y-intercept 5: y = −2x + 5, i.e. 2x + y − 5 = 0.

**Common errors.** Calling the constant on the right the intercept before the equation is solved for y.

### 3.7 Various forms of the equation of a line — intercept

**Definition.** The line cutting off intercepts a on the x-axis and b on the y-axis: `x/a + y/b = 1`.

**Key facts**
1. Intercepts may be negative; a and b are non-zero (the line does not pass through the origin).
2. From the general form: x-intercept = −C/A, y-intercept = −C/B.

**Worked example.** Intercepts 4 and −3: x/4 − y/3 = 1 ⇒ 3x − 4y = 12.

**Common errors.** Writing x/a + y/b = 0; losing the sign of a negative intercept.

### 3.8 Various forms of the equation of a line — normal

**Definition.** A line whose perpendicular from the origin has length p (> 0) and makes angle ω with the positive x-axis: `x cos ω + y sin ω = p`.

**Key facts**
1. To reduce Ax + By + C = 0 to normal form, write Ax + By = −C, make the right side positive, and divide by sqrt(A^2 + B^2).
2. Then cos ω = A/sqrt(A^2+B^2), sin ω = B/sqrt(A^2+B^2), p = |C|/sqrt(A^2+B^2) after sign adjustment.

**Worked example.** Reduce x − sqrt3 y + 8 = 0. Write −x + sqrt3 y = 8; divide by sqrt(1 + 3) = 2: −(1/2)x + (sqrt3/2)y = 4. So cos ω = −1/2, sin ω = sqrt3/2 ⇒ ω = 120°, p = 4.

**Common errors.** Dividing before making the constant positive; choosing ω in the wrong quadrant.

> **🧠 Mnemonic — Forms of a line**
> **"Please Tell Students: Slope, Intercepts, Normal"**
> Parallel to axes — y = b, x = a
> Point-slope — y − y0 = m(x − x0)
> Two-point — through two given points
> Slope-intercept — y = mx + c
> Intercept — x/a + y/b = 1
> Normal — x cos ω + y sin ω = p
> *Why it sticks:* the six forms in syllabus order, each named for what you are given.

### 3.9 General equation of a line

**Definition.** `Ax + By + C = 0` with A and B not both zero.

**Key facts**
1. Slope = −A/B; y-intercept = −C/B; x-intercept = −C/A.
2. Every first-degree equation in x, y represents a line.
3. Parallel line to it: Ax + By + k = 0; perpendicular line: Bx − Ay + k = 0.

**Worked example.** For 3x + 4y − 12 = 0: slope = −3/4, x-intercept = 4, y-intercept = 3. A perpendicular line through (1, 1): 4x − 3y + k = 0 ⇒ 4 − 3 + k = 0 ⇒ k = −1: 4x − 3y − 1 = 0.

**Common errors.** Remembering slope as A/B (missing the minus).

### 3.10 Distance of a point from a line

**Definition.** The perpendicular distance of (x1, y1) from `Ax + By + C = 0` is `d = |A x1 + B y1 + C| / sqrt(A^2 + B^2)`.

**Key facts**
1. Distance between parallel lines Ax + By + C1 = 0 and Ax + By + C2 = 0: `|C1 − C2|/sqrt(A^2 + B^2)`.
2. The origin's distance is |C|/sqrt(A^2 + B^2).

**Worked example.** Distance from (3, 4) to 3x + 4y − 10 = 0: |9 + 16 − 10|/5 = 15/5 = 3.

**Common errors.** Omitting the modulus; keeping the equation not in the form "= 0".

## Chapter: Conic Sections

### 3.11 Sections of a cone — circle, ellipse, parabola, hyperbola

**Definition.** **Conic sections** are the curves obtained by cutting a double right circular cone with a plane. Let α be the semi-vertical angle of the cone and β the angle between the cutting plane and the axis.

**Key facts**
1. Circle: β = 90° (plane perpendicular to the axis).
2. Ellipse: α < β < 90°.
3. Parabola: β = α (plane parallel to a generator).
4. Hyperbola: 0 ≤ β < α (plane cuts both nappes).
5. Through the vertex: a point, a line, or a pair of intersecting lines (degenerate conics).
6. Focus-directrix definition: the locus of points whose distance from a fixed point (focus) is e times the distance from a fixed line (directrix). e < 1 ellipse; e = 1 parabola; e > 1 hyperbola; e = 0 circle.

**Worked example.** A plane parallel to a generator of the cone cuts it: the section is a parabola (β = α).

**Common errors.** Mixing the angle β (with the axis) with the angle with the base.

> **🧠 Mnemonic — Eccentricity of the conics**
> **"Circle Zero, Ellipse Less, Parabola One, Hyperbola More"**
> Circle — e = 0
> Ellipse — 0 < e < 1
> Parabola — e = 1
> Hyperbola — e > 1
> *Why it sticks:* eccentricity increases as the curve opens up more.

### 3.12 Standard equations and simple properties — circle

**Definition.** A **circle** is the set of points at a fixed distance r from a fixed centre (h, k).

**Key facts**
1. Standard: `(x − h)^2 + (y − k)^2 = r^2`; centre at origin: `x^2 + y^2 = r^2`.
2. General: `x^2 + y^2 + 2gx + 2fy + c = 0`; centre (−g, −f); radius `sqrt(g^2 + f^2 − c)`.
3. Diameter = 2r; circumference 2 pi r; area pi r^2.

**Worked example.** Find the centre and radius of x^2 + y^2 − 6x + 4y − 12 = 0. Complete squares: (x − 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25. Centre (3, −2), r = 5.

**Common errors.** Sign of the centre (x + 2 means h = −2); forgetting to add the same numbers to the right side.

### 3.13 Standard equations and simple properties — parabola

**Definition.** A **parabola** is the set of points equidistant from a fixed point (focus) and a fixed line (directrix).

**Key facts**
1. `y^2 = 4ax` (a > 0): vertex (0, 0), focus (a, 0), directrix x = −a, axis the x-axis, latus rectum length 4a.
2. Other forms: `y^2 = −4ax` (opens left), `x^2 = 4ay` (opens up; focus (0, a), directrix y = −a), `x^2 = −4ay` (opens down).
3. Latus rectum: the chord through the focus perpendicular to the axis; end points (a, ±2a).
4. Symmetric about its axis.

**Worked example.** For y^2 = 12x: 4a = 12 ⇒ a = 3. Focus (3, 0); directrix x = −3; latus rectum = 12.

**Common errors.** Using a = coefficient of x (it is 4a); wrong axis for x^2 = 4ay.

### 3.14 Standard equations and simple properties — ellipse

**Definition.** An **ellipse** is the set of points the sum of whose distances from two fixed points (foci) is constant (= 2a).

**Key facts**
1. `x^2/a^2 + y^2/b^2 = 1` with a > b: major axis along x, length 2a; minor axis 2b.
2. Foci (±c, 0), where `c^2 = a^2 − b^2`; eccentricity `e = c/a < 1`; vertices (±a, 0).
3. Latus rectum length `2b^2/a`; directrices x = ±a/e.
4. If b > a, the major axis is along y (foci (0, ±c), c^2 = b^2 − a^2).

**Worked example.** For x^2/25 + y^2/16 = 1: a = 5, b = 4; c = sqrt(25 − 16) = 3; foci (±3, 0); e = 3/5; major axis 10, minor axis 8; latus rectum = 2 × 16/5 = 32/5.

**Common errors.** Assuming a is always under x^2 (the larger denominator is a^2).

### 3.15 Standard equations and simple properties — hyperbola

**Definition.** A **hyperbola** is the set of points the difference of whose distances from two fixed points (foci) is constant (= 2a).

**Key facts**
1. `x^2/a^2 − y^2/b^2 = 1`: transverse axis along x, length 2a; conjugate axis 2b.
2. Foci (±c, 0), where `c^2 = a^2 + b^2`; eccentricity `e = c/a > 1`; vertices (±a, 0).
3. Latus rectum `2b^2/a`; asymptotes `y = ±(b/a) x`.
4. Conjugate form `y^2/a^2 − x^2/b^2 = 1` has transverse axis along y.

**Worked example.** For x^2/16 − y^2/9 = 1: a = 4, b = 3; c = sqrt(16 + 9) = 5; foci (±5, 0); e = 5/4; latus rectum 2 × 9/4 = 9/2; asymptotes y = ±(3/4)x.

**Common errors.** Using c^2 = a^2 − b^2 (ellipse formula); taking a as the larger value always (not required here).

> **🧠 Mnemonic — Standard conics: formulas**
> **"Ellipse Minus, Hyperbola Plus; Parabola uses 4a"**
> Ellipse: x^2/a^2 + y^2/b^2 = 1, c^2 = a^2 − b^2 (minus), e < 1
> Hyperbola: x^2/a^2 − y^2/b^2 = 1, c^2 = a^2 + b^2 (plus), e > 1
> Parabola: y^2 = 4ax, focus (a, 0), latus rectum 4a
> Latus rectum: 2b^2/a for ellipse and hyperbola
> *Why it sticks:* the ellipse "takes away" b^2 from a^2; the hyperbola "adds in" b^2.

## Chapter: Introduction to Three-dimensional Geometry

### 3.16 Coordinate axes and planes in three dimensions

**Definition.** Three mutually perpendicular lines through the origin O — the x-, y- and z-axes — form the coordinate axes. They determine three **coordinate planes**: xy-plane (z = 0), yz-plane (x = 0) and zx-plane (y = 0), which divide space into **eight octants**.

**Key facts**
1. Axes taken as a right-handed system.
2. On the x-axis: (x, 0, 0); on the xy-plane: (x, y, 0).
3. Octant signs: (+,+,+) I; (−,+,+) II; (−,−,+) III; (+,−,+) IV; (+,+,−) V; (−,+,−) VI; (−,−,−) VII; (+,−,−) VIII.

**Worked example.** The point (−2, 3, −4) has signs (−, +, −): octant VI.

**Common errors.** Assuming the planes themselves are octants; mixing the plane (z = 0) with the axis.

### 3.17 Coordinates of a point

**Definition.** A point P is given by (x, y, z), where x, y, z are its perpendicular distances (with sign) from the yz-, zx- and xy-planes respectively.

**Key facts**
1. Locate P by moving x along the x-axis, y parallel to the y-axis, z parallel to the z-axis.
2. Foot of the perpendicular on the xy-plane: (x, y, 0); reflection in the xy-plane: (x, y, −z).
3. Distance of P from the x-axis: sqrt(y^2 + z^2).

**Worked example.** P(3, −4, 5): distance from the xy-plane = 5; from the yz-plane = 3; from the x-axis = sqrt(16 + 25) = sqrt41.

**Common errors.** Taking x as the distance from the x-axis.

> **🧠 Mnemonic — What each coordinate measures**
> **"The letter names the plane it stays away from"**
> x — distance from the yz-plane (plane without x)
> y — distance from the zx-plane
> z — distance from the xy-plane
> *Why it sticks:* the coordinate is the distance from the plane that does NOT contain its axis.

### 3.18 Distance between two points

**Definition.** The distance between P(x1, y1, z1) and Q(x2, y2, z2) is `PQ = sqrt[(x2 − x1)^2 + (y2 − y1)^2 + (z2 − z1)^2]`.

**Key facts**
1. Distance of P(x, y, z) from the origin: `sqrt(x^2 + y^2 + z^2)`.
2. It is the 3D extension of the Pythagorean theorem.
3. Collinearity or shape tests (isosceles, right-angled) use the squared distances.

**Worked example.** P(1, 2, 3), Q(4, 6, 15): differences 3, 4, 12 ⇒ PQ = sqrt(9 + 16 + 144) = sqrt169 = 13.

**Common errors.** Dropping the z-term; forgetting the final square root.

---

# Unit IV — Calculus (8 marks)

## Chapter: Limits and Derivatives

### 4.1 Intuitive idea of a limit

**Definition.** `lim (x → a) f(x) = L` means f(x) gets arbitrarily close to L as x gets close to a, from both sides. Left limit (x → a−) and right limit (x → a+) must be equal for the limit to exist.

**Key facts**
1. The limit describes behaviour near a, not necessarily at a.
2. Algebra of limits: limit of f ± g, f g, f/g (denominator limit non-zero) = same operation on the limits; limit of kf = k × limit of f.
3. Squeeze (sandwich): if g(x) ≤ f(x) ≤ h(x) and g, h have the same limit L, so does f.
4. Indeterminate form 0/0: factorise, rationalise or use standard limits.

**Worked example.** Find lim (x → 3) (x^2 − 9)/(x − 3). Direct substitution gives 0/0; factorise: (x − 3)(x + 3)/(x − 3) = x + 3 → 6.

**Common errors.** Cancelling (x − 3) and believing the function is defined at 3; thinking the limit equals f(a) always.

### 4.2 Limits of polynomial and rational functions

**Definition.** For a polynomial p, `lim (x → a) p(x) = p(a)`. For a rational function p/q, the limit is p(a)/q(a) when q(a) ≠ 0.

**Key facts**
1. If q(a) = 0 and p(a) = 0, cancel the common factor (x − a) and substitute again.
2. `lim (x → a) (x^n − a^n)/(x − a) = n a^(n−1)`.
3. At infinity: compare the highest powers.

**Worked example.** lim (x → −1) (x^2 + 3x + 2)/(x^2 − 1) = (x + 1)(x + 2)/[(x − 1)(x + 1)] = (x + 2)/(x − 1) → 1/(−2) = −1/2.

**Common errors.** Substituting into the original form and stating the limit "does not exist" at 0/0.

### 4.3 Limits of trigonometric, exponential and logarithmic functions

**Definition.** Standard limits used for evaluation.

**Key facts**
1. `lim (x → 0) sin x / x = 1` (x in radians); `lim (x → 0) (1 − cos x)/x = 0`; `lim (x → 0) tan x / x = 1`.
2. `lim (x → 0) (e^x − 1)/x = 1`; `lim (x → 0) (a^x − 1)/x = ln a`.
3. `lim (x → 0) ln(1 + x)/x = 1`.
4. `lim (x → a) (x^n − a^n)/(x − a) = n a^(n−1)`.
5. Method: reshape the expression to match the standard form (multiply and divide to make the same argument).

**Worked example.** lim (x → 0) sin 3x / x = 3 × lim (sin 3x)/(3x) = 3 × 1 = 3. And lim (x → 0) (1 − cos x)/x^2 = lim 2 sin^2(x/2)/x^2 = 2 × (1/4) = 1/2.

**Common errors.** Using sin x / x → 1 with x in degrees; not matching the argument of sin with the denominator.

> **🧠 Mnemonic — Standard limits at 0**
> **"SELP — Sin, E-power, Log, Power"**
> S — sin x / x → 1
> E — (e^x − 1)/x → 1
> L — ln(1 + x)/x → 1
> P — (x^n − a^n)/(x − a) → n a^(n−1)
> *Why it sticks:* three limits equal 1 and the power rule gives n times a to the n minus one.

### 4.4 Derivative — definition from first principles

**Definition.** The **derivative** of f at x is `f'(x) = lim (h → 0) [f(x + h) − f(x)]/h`, when the limit exists. It is also written dy/dx.

**Key facts**
1. Derivative at a point = rate of change of f with respect to x at that point.
2. Differentiable implies continuous (not the reverse).
3. First-principles results: d/dx (x^n) = n x^(n−1); d/dx (constant) = 0.

**Worked example.** Derivative of f(x) = x^2 from first principles: [(x + h)^2 − x^2]/h = (2xh + h^2)/h = 2x + h → 2x. For sin x: [sin(x+h) − sin x]/h = 2cos(x + h/2) sin(h/2)/h → cos x.

**Common errors.** Substituting h = 0 before simplifying the 0/0 expression.

### 4.5 Geometric meaning of the derivative — slope of the tangent

**Definition.** `f'(a)` is the slope of the **tangent** to the curve y = f(x) at the point (a, f(a)); the tangent is the limiting position of the secant.

**Key facts**
1. Tangent at (a, f(a)): `y − f(a) = f'(a)(x − a)`.
2. Normal: perpendicular to the tangent, slope −1/f'(a).
3. f'(a) > 0: rising; f'(a) < 0: falling; f'(a) = 0: horizontal tangent.

**Worked example.** Tangent to y = x^2 at x = 2: slope = 2x = 4; point (2, 4); tangent y − 4 = 4(x − 2), or 4x − y − 4 = 0.

**Common errors.** Using the slope value as y; not evaluating f'(x) at the given point.

### 4.6 Derivative of sum, difference, product and quotient

**Definition.** Algebra of derivatives for differentiable u(x), v(x).

**Key facts**
1. (u ± v)' = u' ± v'; (ku)' = k u'.
2. **Product rule:** (uv)' = u'v + uv'.
3. **Quotient rule:** (u/v)' = (u'v − uv')/v^2, v ≠ 0.
4. (x^n)' = n x^(n−1).

**Worked example.** (a) d/dx [x^2 sin x] = 2x sin x + x^2 cos x. (b) d/dx [(x + 1)/(x − 1)] = [(x − 1) − (x + 1)]/(x − 1)^2 = −2/(x − 1)^2.

**Common errors.** Writing (uv)' = u'v'; reversing the numerator order in the quotient rule.

> **🧠 Mnemonic — Product and quotient rules**
> **"Low d-High minus High d-Low, over Low squared"**
> Quotient: (u/v)' = (v u' − u v')/v^2 — v is "low", u is "high"
> Product: (uv)' = first × d(second) + second × d(first)
> *Why it sticks:* a chant with a rhythm; the denominator squared at the end.

### 4.7 Derivatives of polynomial functions

**Definition.** For a polynomial, differentiate term by term.

**Key facts**
1. `d/dx (a_n x^n + ... + a_1 x + a_0) = n a_n x^(n−1) + ... + a_1`.
2. Derivative of a constant is 0; of kx is k.
3. Each differentiation reduces the degree by 1.

**Worked example.** f(x) = 3x^4 − 5x^2 + 7x − 9 ⇒ f'(x) = 12x^3 − 10x + 7. f'(1) = 12 − 10 + 7 = 9.

**Common errors.** Differentiating the constant term to 1; forgetting the coefficient.

### 4.8 Derivatives of trigonometric functions

**Definition.** Standard derivatives (x in radians).

**Key facts**
1. d/dx (sin x) = cos x; d/dx (cos x) = −sin x.
2. d/dx (tan x) = sec^2 x; d/dx (cot x) = −cosec^2 x.
3. d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.

**Worked example.** Differentiate tan x = sin x / cos x using the quotient rule: (cos x cos x + sin x sin x)/cos^2 x = 1/cos^2 x = sec^2 x. And d/dx (x cos x) = cos x − x sin x.

**Common errors.** Missing the minus sign on cos, cot, cosec; forgetting to square sec.

> **🧠 Mnemonic — Derivatives of trigonometric functions**
> **"Co- goes negative"**
> sin → cos
> cos → −sin (co-function, minus)
> tan → sec^2; cot → −cosec^2 (co-function, minus)
> sec → sec tan; cosec → −cosec cot (co-function, minus)
> *Why it sticks:* every function whose name starts with "co" has a minus in its derivative.

---

# Unit V — Statistics and Probability (12 marks)

## Chapter: Statistics

### 5.1 Measures of dispersion — mean deviation

**Definition.** **Dispersion** is the spread of data about a central value. The **mean deviation** about a central value a is the mean of the absolute deviations: `MD(a) = Σ |x_i − a| / n`.

**Key facts**
1. Ungrouped: `MD(x̄) = Σ|x_i − x̄|/n`; about median M: `Σ|x_i − M|/n`.
2. Grouped (discrete or continuous with midpoints x_i): `MD(x̄) = Σ f_i |x_i − x̄| / N`, N = Σ f_i.
3. Mean deviation is least about the median.
4. Relative measure: coefficient of MD = MD / (mean or median).

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12 (n = 8): mean = 72/8 = 9. |deviations| = 3, 2, 1, 3, 4, 5, 1, 3, sum 22; MD = 22/8 = 2.75.
Grouped: classes 0–10, 10–20, 20–30, 30–40 with f = 2, 3, 3, 2 (midpoints 5, 15, 25, 35): mean = 200/10 = 20; Σ f|x − 20| = 30 + 15 + 15 + 30 = 90; MD = 9.

**Common errors.** Not taking absolute values (deviations about the mean then sum to 0); using the wrong central value for the stated MD.

### 5.2 Measures of dispersion — variance and standard deviation for ungrouped and grouped data

**Definition.** **Variance** σ^2 is the mean of the squared deviations from the mean; **standard deviation** σ = sqrt(variance).

**Key facts**
1. Ungrouped: `σ^2 = Σ(x_i − x̄)^2 / n = (Σ x_i^2)/n − x̄^2`.
2. Grouped: `σ^2 = Σ f_i (x_i − x̄)^2 / N = (Σ f_i x_i^2)/N − x̄^2`.
3. Step-deviation: with y_i = (x_i − A)/h, `σ^2 = (h^2/N^2) [N Σ f_i y_i^2 − (Σ f_i y_i)^2]`.
4. Coefficient of variation `CV = (σ/x̄) × 100`; lower CV means more consistent.
5. Adding a constant to every item does not change σ; multiplying by k multiplies σ by |k|.

**Worked example.** Ungrouped data above: squares of deviations 9, 4, 1, 9, 16, 25, 1, 9, total 74; σ^2 = 74/8 = 9.25; σ = 3.04.
Grouped data above (mean 20): d = −15, −5, 5, 15; Σ f d^2 = 2(225) + 3(25) + 3(25) + 2(225) = 1050; σ^2 = 105; σ = sqrt105 = 10.25.

**Common errors.** Dividing by n − 1 (Class 11 uses N); forgetting the "minus mean-square" in the shortcut formula; squaring after summing.

> **🧠 Mnemonic — Variance shortcut**
> **"Mean of squares minus square of mean"**
> Mean of squares — (Σ x^2)/n
> minus
> Square of mean — (x̄)^2
> *Why it sticks:* the sentence is the formula: variance = (Σx^2)/n − (x̄)^2.

> **🧠 Mnemonic — Measures of dispersion**
> **"Range, Mean deviation, Variance, Standard deviation — RMVS"**
> R — Range (max − min)
> M — Mean deviation (absolute deviations)
> V — Variance (squared deviations)
> S — Standard deviation (root of variance)
> *Why it sticks:* "Run My Very Strict" sums up the order of increasing refinement.

## Chapter: Probability

### 5.3 Random experiments, outcomes, sample space

**Definition.** A **random experiment** has more than one possible outcome and its result cannot be predicted in advance. Each result is an **outcome**; the set of all outcomes is the **sample space** S.

**Key facts**
1. Tossing a coin: S = {H, T}. Rolling a die: S = {1, 2, 3, 4, 5, 6}.
2. Two coins: S = {HH, HT, TH, TT}; two dice: 36 outcomes (n(S) = 36); three coins: 8.
3. A card drawn from a pack: 52 outcomes (13 in each of 4 suits).

**Worked example.** Write the sample space of tossing a coin and then rolling a die: 2 × 6 = 12 outcomes: (H,1)...(H,6), (T,1)...(T,6).

**Common errors.** Treating HT and TH as the same outcome; counting a sum of two dice as equally likely (sums are not equally likely).

### 5.4 Events — occurrence, exhaustive, mutually exclusive

**Definition.** An **event** E is a subset of the sample space. It **occurs** when the outcome of the experiment is an element of E. Events A and B are **mutually exclusive** if they cannot occur together (A ∩ B = ∅). Events E1, ..., En are **exhaustive** if E1 ∪ ... ∪ En = S.

**Key facts**
1. Simple (elementary) event: one outcome; compound event: more than one.
2. Sure event = S; impossible event = ∅.
3. "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A'; "A but not B" = A − B = A ∩ B'.
4. Mutually exclusive and exhaustive: they partition S.

**Worked example.** Die roll: A = even = {2, 4, 6}; B = prime = {2, 3, 5}; C = {1}. A and B are not mutually exclusive (both contain 2). A and C are mutually exclusive. A ∪ B ∪ C = {1,...,6} = S: A, B, C are exhaustive.

**Common errors.** Calling "mutually exclusive" the same as "exhaustive"; thinking mutually exclusive events are independent.

> **🧠 Mnemonic — Types of events**
> **"MEE — Mutually Exclusive, Exhaustive"**
> Mutually exclusive — no common outcome (A ∩ B = ∅)
> Exhaustive — together cover everything (A ∪ B = S)
> Both together — a partition of S
> *Why it sticks:* "exclusive" keeps them apart; "exhaustive" leaves nothing out.

### 5.5 Axiomatic probability

**Definition.** Probability P is a function that assigns to each event A a number P(A) such that: **(i)** `0 ≤ P(A) ≤ 1`; **(ii)** `P(S) = 1`; **(iii)** for mutually exclusive A and B, `P(A ∪ B) = P(A) + P(B)`.

**Key facts**
1. For outcomes w1, ..., wn: P(w_i) ≥ 0 and `Σ P(w_i) = 1`.
2. Equally likely outcomes: each has probability 1/n.
3. P(∅) = 0.
4. Axiom (iii) extends to any number of mutually exclusive events.

**Worked example.** A die is loaded: P(1) = P(2) = P(3) = 0.1, P(4) = 0.2, P(5) = 0.2, P(6) = ? Sum must be 1: 0.1×3 + 0.2×2 = 0.7, so P(6) = 0.3.

**Common errors.** Probabilities not summing to 1; a negative or above-1 value.

> **🧠 Mnemonic — Axioms of probability**
> **"Non-negative, Normalised, Additive — NNA"**
> N — Non-negative: 0 ≤ P(A) ≤ 1
> N — Normalised: P(S) = 1
> A — Additive: P(A ∪ B) = P(A) + P(B) for mutually exclusive events
> *Why it sticks:* three adjectives, three axioms, in order.

### 5.6 Probability of an event

**Definition.** For equally likely outcomes, `P(E) = n(E)/n(S)` = (number of favourable outcomes)/(total outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. Odds in favour = P(E) : P(E').
3. Sum of the probabilities of all outcomes = 1.

**Worked example.** Two dice thrown; find P(sum = 8). Favourable: (2,6), (3,5), (4,4), (5,3), (6,2) = 5; n(S) = 36; P = 5/36.

**Common errors.** Counting (2,6) and (6,2) as one; using the formula when outcomes are not equally likely.

### 5.7 Probability of "not", "and", "or" events

**Definition.** Rules for combining events A and B.

**Key facts**
1. **Not:** `P(A') = 1 − P(A)`.
2. **Or (addition theorem):** `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`; for mutually exclusive events `P(A ∪ B) = P(A) + P(B)`.
3. **And:** P(A ∩ B) = number of outcomes common to both / n(S).
4. P(A − B) = P(A) − P(A ∩ B); P(A' ∩ B') = 1 − P(A ∪ B).
5. If A ⊂ B then P(A) ≤ P(B).

**Worked example.** One card is drawn from a pack of 52. P(king or heart): P(K) = 4/52, P(H) = 13/52, P(K and H) = 1/52; P(K or H) = (4 + 13 − 1)/52 = 16/52 = 4/13. P(not an ace) = 1 − 4/52 = 12/13.

**Common errors.** Not subtracting P(A ∩ B) when events overlap; adding when "and" is needed.

> **🧠 Mnemonic — Probability rules**
> **"NOT is one minus; OR is add-then-subtract-overlap; AND is the overlap"**
> NOT — P(A') = 1 − P(A)
> OR — P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
> AND — P(A ∩ B) is the overlap region
> *Why it sticks:* picture the Venn overlap: counted twice by OR, so subtract it once.

---

## Internal Assessment (20 marks)

| Component | Marks | Note |
|---|---|---|
| Periodic tests | 10 | Best-of or average of unit/periodic tests as per the school's scheme under the CBSE policy |
| Mathematics activities / practical file | 10 | Activities from the NCERT laboratory manual (e.g. verifying the number of subsets, Pascal's triangle patterns, slope of lines on graph paper), record file and viva |

Theory paper: 80 marks, 3 hours. Unit marks: I 23 | II 25 | III 12 | IV 8 | V 12.

> ⚠️ Unverified — the specific list of activities prescribed for the 2026-27 practical file; follow the school's assignment from the CBSE laboratory manual.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Chain of number sets | "Naughty Wolves Zip Quietly Round" | N — Natural numbers; W — Whole numbers; Z — Integers (German Zahlen); Q — Rational numbers (Quotients); R — Real numbers |
| 2 | Kinds of sets | "E-F-I-E" — "Every Fox Is Equal" | E — Empty (no element); F — Finite (counting ends); I — Infinite (counting never ends); E — Equal (same elements) |
| 3 | Counting subsets | "Two to the n" | 2^n — all subsets (power set size); 2^n − 1 — proper subsets (drop A itself); 2^n − 2 — non-empty proper subsets (drop ∅ too) |
| 4 | Union vs intersection symbols | "U for Union, ∩ is the Cap" | ∪ — looks like the letter U → Union ("or", everything); ∩ — looks like a cap/arch → Intersection ("and", only the common part) |
| 5 | De Morgan's laws | "Break the bar, change the sign" | Break the bar — the complement is applied to each set separately; Change the sign — ∪ becomes ∩ and ∩ becomes ∪ |
| 6 | Domain, co-domain, range | "DCR — Dining Chairs Reserved" | D — Domain: the inputs (first coordinates); C — Co-domain: the whole allowed target set; R — Range: the outputs actually reached |
| 7 | Types of real functions in the syllabus | "Clever Isaac Plays Real Music, Sings Easy Lovely Gaanas" | C — Constant; I — Identity; P — Polynomial; R — Rational; M — Modulus; S — Signum; E — Exponential; L — Logarithmic; G — Greatest integer |
| 8 | Radian-degree anchor | "Pi is a Half-turn: pi = 180" | pi — 180 degrees (half revolution); pi/2 — 90, pi/3 — 60, pi/4 — 45, pi/6 — 30 (divide 180 by the denominator); 2 pi — 360 |
| 9 | Trigonometric ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 10 | Signs in the four quadrants | ASTC — "All Students Take Coffee" | A — All positive (quadrant I); S — Sine (and cosec) positive (quadrant II); T — Tangent (and cot) positive (quadrant III); C — Cosine (and sec) positive (quadrant IV) |
| 11 | sin values of 0, 30, 45, 60, 90 | "0, 1, 2, 3, 4 under root 4" | sin: sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2 = 0, 1/2, 1/sqrt2, sqrt3/2, 1; cos: the same list written backwards |
| 12 | Compound-angle sign pattern | "Sin-sin stay, Cos-cos flip" | sin(x ± y) = sin x cos y ± cos x sin y — sign stays the same; cos(x ± y) = cos x cos y ∓ sin x sin y — sign flips |
| 13 | The three Pythagorean identities | "1 plus tan-squared is sec-squared; cot goes with cosec" | sin^2 + cos^2 = 1 (divide by cos^2 gives 1 + tan^2 = sec^2); divide by sin^2 gives 1 + cot^2 = cosec^2 |
| 14 | General solutions | "Sine alternates, Cosine mirrors, Tangent repeats" | sin x = sin y — x = n pi + (−1)^n y (alternating sign); cos x = cos y — x = 2n pi ± y (mirror: plus or minus); tan x = tan y — x = n pi + y (repeats every pi) |
| 15 | Powers of i cycle | "I, Negative one, Negative I, One" — remainder 1, 2, 3, 0 | remainder 1 → i; remainder 2 → −1; remainder 3 → −i; remainder 0 → 1 |
| 16 | Quadratic formula (chant) | "x equals negative b, plus or minus the square root of b-squared minus four a c, all over two a" | −b — negative b; ± — two roots; sqrt(b^2 − 4ac) — the discriminant under the root; 2a — all over two a |
| 17 | Inequality rule | "Negative Flips" | Negative multiply/divide — flip the inequality sign; Positive — keep the sign; Graph: dotted for < >, solid for ≤ ≥ ; test the origin |
| 18 | Which principle | "AND multiplies, OR adds" | AND / then / followed by — multiply (m × n); OR / either / alternatively — add (m + n) |
| 19 | Permutation vs combination | "Permutation = Position; Combination = Committee" | Permutation — Position/Placing: order matters, nPr = n!/(n−r)!; Combination — Committee/Choosing: order ignored, nCr = n!/[r!(n−r)!] |
| 20 | nCr identities | "Symmetry, Edges, Pascal" | Symmetry — nCr = nC(n−r); Edges — nC0 = nCn = 1; Pascal — nCr + nC(r−1) = (n+1)Cr |
| 21 | Building Pascal's triangle | "Add the two above" | Edges — always 1; Inside — each number = left-above + right-above; Row n — sums to 2^n |
| 22 | General term of (a + b)^n | "T plus one: n-C-r, a down, b up" | T(r+1) — the (r+1)-th term; nCr — the coefficient; a^(n−r) — power of a goes down from n; b^r — power of b goes up from 0 |
| 23 | AP formulas | "AP is Add, Plus-d" | a_n = a + (n−1)d; S_n = n/2 [2a + (n−1)d] = n/2 (first + last); AM = (a + b)/2 ; d = (b−a)/(n+1) |
| 24 | GP formulas | "GP is Grow by r-times" | a_n = a r^(n−1); S_n = a (r^n − 1)/(r − 1); S∞ = a/(1 − r), only if /r/ < 1; GM = sqrt(ab) |
| 25 | AM versus GM | "Arithmetic Mean Always Greater or equal" | AM — Arithmetic Mean (a + b)/2; GM — Geometric Mean sqrt(ab); AM >= GM, equal only when the numbers are equal |
| 26 | Slope facts | "Parallel Equal, Perpendicular Negative-reciprocal" | Parallel — m1 = m2; Perpendicular — m1 × m2 = −1; Angle — tan θ = /(m2 − m1)/(1 + m1 m2)/ |
| 27 | Forms of a line | "Please Tell Students: Slope, Intercepts, Normal" | Parallel to axes — y = b, x = a; Point-slope — y − y0 = m(x − x0); Two-point — through two given points; Slope-intercept — y = mx + c; Intercept — x/a + y/b = 1; Normal — x cos ω + y sin ω = p |
| 28 | Eccentricity of the conics | "Circle Zero, Ellipse Less, Parabola One, Hyperbola More" | Circle — e = 0; Ellipse — 0 < e < 1; Parabola — e = 1; Hyperbola — e > 1 |
| 29 | Standard conics: formulas | "Ellipse Minus, Hyperbola Plus; Parabola uses 4a" | Ellipse: x^2/a^2 + y^2/b^2 = 1, c^2 = a^2 − b^2 (minus), e < 1; Hyperbola: x^2/a^2 − y^2/b^2 = 1, c^2 = a^2 + b^2 (plus), e > 1; Parabola: y^2 = 4ax, focus (a, 0), latus rectum 4a; Latus rectum: 2b^2/a for ellipse and hyperbola |
| 30 | What each coordinate measures | "The letter names the plane it stays away from" | x — distance from the yz-plane (plane without x); y — distance from the zx-plane; z — distance from the xy-plane |
| 31 | Standard limits at 0 | "SELP — Sin, E-power, Log, Power" | S — sin x / x → 1; E — (e^x − 1)/x → 1; L — ln(1 + x)/x → 1; P — (x^n − a^n)/(x − a) → n a^(n−1) |
| 32 | Product and quotient rules | "Low d-High minus High d-Low, over Low squared" | Quotient: (u/v)' = (v u' − u v')/v^2 — v is "low", u is "high"; Product: (uv)' = first × d(second) + second × d(first) |
| 33 | Derivatives of trigonometric functions | "Co- goes negative" | sin → cos; cos → −sin (co-function, minus); tan → sec^2; cot → −cosec^2 (co-function, minus); sec → sec tan; cosec → −cosec cot (co-function, minus) |
| 34 | Variance shortcut | "Mean of squares minus square of mean" | Mean of squares — (Σ x^2)/n; minus; Square of mean — (x̄)^2 |
| 35 | Measures of dispersion | "Range, Mean deviation, Variance, Standard deviation — RMVS" | R — Range (max − min); M — Mean deviation (absolute deviations); V — Variance (squared deviations); S — Standard deviation (root of variance) |
| 36 | Types of events | "MEE — Mutually Exclusive, Exhaustive" | Mutually exclusive — no common outcome (A ∩ B = ∅); Exhaustive — together cover everything (A ∪ B = S); Both together — a partition of S |
| 37 | Axioms of probability | "Non-negative, Normalised, Additive — NNA" | N — Non-negative: 0 ≤ P(A) ≤ 1; N — Normalised: P(S) = 1; A — Additive: P(A ∪ B) = P(A) + P(B) for mutually exclusive events |
| 38 | Probability rules | "NOT is one minus; OR is add-then-subtract-overlap; AND is the overlap" | NOT — P(A') = 1 − P(A); OR — P(A ∪ B) = P(A) + P(B) − P(A ∩ B); AND — P(A ∩ B) is the overlap region |

---

## Sources
- NCERT, *Mathematics* Textbook for Class XI (rationalised edition), Chapters 1–16 (Sets; Relations and Functions; Trigonometric Functions; Complex Numbers and Quadratic Equations; Linear Inequalities; Permutations and Combinations; Binomial Theorem; Sequences and Series; Straight Lines; Conic Sections; Introduction to Three Dimensional Geometry; Limits and Derivatives; Statistics; Probability).
- Parent syllabus file: `../LA_Class-11_Science-PCM.md` §3.3.
- CBSE Curriculum 2026-27 (Senior Secondary), cbseacademic.nic.in; Ladakh UT follows the CBSE/NCERT scheme.
