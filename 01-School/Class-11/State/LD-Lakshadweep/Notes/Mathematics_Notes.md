---
notes_for: school|LD|Class-11|Science-PCM
also_serves: school|LD|Class-11|Science-PCB (fourth subject, code 1)
board: Kerala State Board / DHSE (SCERT Kerala), Lakshadweep
level: Class 11 / Plus One (Higher Secondary First Year), Science
subject: Mathematics
textbook: Mathematics — Higher Secondary First Year, SCERT Kerala, revised 2026 edition (Parts I and II)
session: 2026-27
units_covered: 6
mnemonic_count: 36
last_written: 2026-10-12
---

# Lakshadweep Plus One (Science) — Mathematics — Complete Study Notes
*Based on the syllabus in `../LD_Class-11_Science-PCM.md` §3.3 (also serves `../LD_Class-11_Science-PCB.md` §3.4, Mathematics as fourth subject) · Textbook: Mathematics, SCERT Kerala, revised 2026 (Parts I and II)*

## How to use these notes
Lakshadweep follows the Kerala higher-secondary scheme. Six units (I–VI) contain 15 chapters; every semicolon-separated sub-topic in the syllabus table has its own `###` heading numbered chapter.item. Each has definition, key facts, formulas, a worked example, common errors and (where a list or formula family exists) a 🧠 mnemonic with its expansion. Assessment: TE 80 + CE 20 = 100; no practical component.

> ⚠️ Unverified — chapter titles and order of the 2026 SCERT textbook were not confirmed; headings follow the syllabus wording, and the notes teach standard Plus One content.

---

## Chapter 1 — Sets (Unit I — Sets and functions)

### 1.1 Sets and their representation

**Definition.** A **set** is a well-defined collection of distinct objects (elements). Written A, B, …; elements a ∈ A.

**Key facts**
1. Roster (tabular) form: A = {1, 2, 3}. Set-builder form: A = {x : x is a natural number, x < 4}.
2. Standard sets: N (natural), W (whole), Z (integers), Q (rationals), R (reals).
3. Order and repetition do not matter: {1,2,2,3} = {3,1,2}.

**Worked example.** Write {x : x ∈ Z, −2 < x ≤ 3} in roster form. Integers greater than −2 up to 3: −1, 0, 1, 2, 3. So {−1, 0, 1, 2, 3}.

**Common errors.** Writing "collection of good students" as a set (not well-defined); listing an element twice and counting it twice.

> **🧠 Mnemonic — Number sets in order of inclusion**
> **N W Z Q R**
> N — Natural, W — Whole, Z — Integers (Zahlen), Q — Quotient (rationals), R — Real
> *Why it sticks:* "Never Walk Zig-zag Quickly, Run" — each set sits inside the next.

### 1.2 Empty, finite, infinite and equal sets

**Definition.** The **empty set** ∅ = { } has no elements. A **finite** set has a countable, ending number of elements; otherwise **infinite**. A = B (**equal**) iff they have exactly the same elements.

**Key facts**
1. ∅ ≠ {0} and ∅ ≠ {∅} (the latter has one element).
2. n(∅) = 0. N, Z, R are infinite.
3. Equivalent sets have equal cardinality but need not be equal.

**Worked example.** Is A = {x : x² − 3x + 2 = 0} equal to B = {1, 2}? x² − 3x + 2 = (x−1)(x−2) = 0 ⇒ x = 1, 2. So A = {1,2} = B.

**Common errors.** Calling {0} empty; calling {x : x² = −1, x ∈ R} non-empty (it is ∅).

### 1.3 Subsets, power set, universal set

**Definition.** A ⊆ B if every element of A is in B. The **power set** P(A) is the set of all subsets of A. The **universal set** U contains all elements under discussion.

**Key facts**
1. ∅ ⊆ A and A ⊆ A for every A. Proper subset: A ⊂ B, A ≠ B.
2. If n(A) = n, then n(P(A)) = 2ⁿ and the number of proper subsets is 2ⁿ − 1.
3. Intervals: (a,b), [a,b], (a,b], [a,b) are subsets of R.

**Worked example.** A = {1, 2, 3}. n(P(A)) = 2³ = 8: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.

**Common errors.** Forgetting ∅ and A itself in P(A); confusing ∈ with ⊆ (1 ∈ A but {1} ⊆ A).

> **🧠 Mnemonic — Subsets count**
> **"Two to the n"**
> Each of n elements has 2 choices: in or out → 2 × 2 × … × 2 (n times) = 2ⁿ.
> *Why it sticks:* a light-switch for every element.

### 1.4 Venn diagrams

**Definition.** A **Venn diagram** shows sets as regions (usually circles) inside a rectangle representing U.

**Key facts**
1. Overlap of circles = A ∩ B; both circles together = A ∪ B.
2. Disjoint sets: circles do not overlap.
3. A ⊂ B: circle A drawn inside circle B.

**Worked example.** U = {1,…,10}, A = {2,4,6,8,10}, B = {3,6,9}. Place 6 in the overlap; 2,4,8,10 only in A; 3,9 only in B; 1,5,7 outside both.

**Common errors.** Placing common elements twice; forgetting elements outside all circles.

### 1.5 Union, intersection, difference, complement

**Definition.** A ∪ B = {x : x ∈ A or x ∈ B}; A ∩ B = {x : x ∈ A and x ∈ B}; A − B = {x : x ∈ A, x ∉ B}; A′ = U − A.

**Key facts / Laws**
1. Commutative, associative, distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).
2. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
3. (A′)′ = A; A ∪ A′ = U; A ∩ A′ = ∅.

**Worked example.** U = {1,…,6}, A = {1,2,3}, B = {3,4}. A ∪ B = {1,2,3,4}; A ∩ B = {3}; A − B = {1,2}; (A ∪ B)′ = {5,6}; A′ ∩ B′ = {4,5,6} ∩ {1,2,5,6} = {5,6}. Verified.

**Common errors.** Writing A − B = B − A; changing ∪ to ∩ only on one side in De Morgan.

> **🧠 Mnemonic — De Morgan's law**
> **"Break the bar, change the sign"**
> Complement of a union is the intersection of complements, and vice versa.
> *Why it sticks:* the bar breaks over the sign and flips ∪ ↔ ∩.

### 1.6 Practical problems

**Definition.** Counting problems using cardinal numbers of finite sets.

**Formulas**
1. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
2. n(A ∪ B ∪ C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).
3. n(A − B) = n(A) − n(A ∩ B).

**Worked example.** In a class of 60, 35 like tea, 30 like coffee, 10 like both. n(T ∪ C) = 35 + 30 − 10 = 55. Neither = 60 − 55 = 5. Only tea = 35 − 10 = 25.

**Common errors.** Adding 35 + 30 = 65 (> 60) without subtracting the overlap.

> **🧠 Mnemonic — Inclusion–exclusion sign pattern**
> **"Add singles, subtract pairs, add triple"**
> + n(A)+n(B)+n(C); − the three pair overlaps; + the triple overlap.
> *Why it sticks:* signs alternate + − +.

---

## Chapter 2 — Relations and functions (Unit I — Sets and functions)

### 2.1 Ordered pairs

**Definition.** An **ordered pair** (a, b) has a first and a second element; (a,b) = (c,d) iff a = c and b = d.

**Key facts**
1. (a,b) ≠ (b,a) unless a = b.
2. Used to define coordinates, Cartesian products and relations.

**Worked example.** (x+1, 3) = (2, y−2) ⇒ x + 1 = 2 ⇒ x = 1; y − 2 = 3 ⇒ y = 5.

**Common errors.** Treating (a,b) as the set {a,b}.

### 2.2 Cartesian product

**Definition.** A × B = {(a,b) : a ∈ A, b ∈ B}.

**Key facts**
1. n(A × B) = n(A)·n(B).
2. A × B ≠ B × A in general; A × ∅ = ∅.
3. R × R = plane.

**Worked example.** A = {1,2}, B = {x,y,z}. A × B has 2 × 3 = 6 pairs: (1,x),(1,y),(1,z),(2,x),(2,y),(2,z).

**Common errors.** Listing only matching positions (1,x),(2,y); forgetting B × A differs.

### 2.3 Relations — domain, co-domain, range

**Definition.** A **relation** R from A to B is any subset of A × B. **Domain** = set of first elements; **co-domain** = B; **range** = set of second elements actually appearing.

**Key facts**
1. A relation from A to B with n(A)=p, n(B)=q: 2^(pq) possible relations.
2. Range ⊆ co-domain.

**Worked example.** A = {1,2,3}, R = {(a,b) : b = a + 2, b ∈ {3,4,5,6}} gives R = {(1,3),(2,4),(3,5)}. Domain {1,2,3}; co-domain {3,4,5,6}; range {3,4,5}.

**Common errors.** Taking range = co-domain (6 has no pre-image here).

> **🧠 Mnemonic — Domain and range**
> **"D before R"**
> Domain = Departures (inputs, first); Range = Results (outputs, second).
> *Why it sticks:* alphabet order D then R matches (x, y).

### 2.4 Functions

**Definition.** A **function** f : A → B is a relation in which every element of A has exactly one image in B.

**Key facts**
1. Vertical line test: no vertical line meets the graph twice.
2. Domain must be all of A; many-one allowed, one-many not.
3. If n(A)=p, n(B)=q, number of functions = q^p.

**Worked example.** f(x) = 2x + 1, A = {1,2,3}: f = {(1,3),(2,5),(3,7)}; range {3,5,7}. Number of functions {1,2}→{a,b,c} = 3² = 9.

**Common errors.** Calling {(1,a),(1,b)} a function; calling {(1,a)} on A = {1,2} a function.

### 2.5 Real-valued functions — identity, constant, polynomial, rational, modulus, signum, greatest integer

**Definition.** A **real function** has domain and range ⊆ R.

**Key facts**
1. Identity f(x) = x: domain R, range R.
2. Constant f(x) = c: range {c}.
3. Polynomial a₀+a₁x+…+aₙxⁿ: domain R.
4. Rational p(x)/q(x), q(x) ≠ 0: domain R minus zeros of q.
5. Modulus |x| = x (x ≥ 0), −x (x < 0): range [0, ∞).
6. Signum sgn(x) = 1, 0, −1 for x > 0, = 0, < 0: range {−1, 0, 1}.
7. Greatest integer [x] = largest integer ≤ x: range Z.

**Worked example.** Domain of f(x) = 1/(x² − 4): x² − 4 = 0 ⇒ x = ±2. Domain R − {−2, 2}. Also [3.7] = 3, [−2.3] = −3, |−5| = 5.

**Common errors.** [−2.3] = −2 (wrong; it is −3); including zeros of the denominator in the domain.

> **🧠 Mnemonic — The seven standard real functions**
> **I C P R M S G**
> Identity, Constant, Polynomial, Rational, Modulus, Signum, Greatest-integer
> *Why it sticks:* "I Can Play Real Music, Song Gently."

### 2.6 Algebra of functions

**Definition.** For f, g with common domain: (f±g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (cf)(x) = c f(x).

**Key facts**
1. Domain of f ± g, fg = D_f ∩ D_g; of f/g also excludes g(x) = 0.

**Worked example.** f(x) = x², g(x) = x − 1 at x = 3: (f+g)(3) = 9 + 2 = 11; (fg)(3) = 9·2 = 18; (f/g)(3) = 9/2. (f/g) domain: R − {1}.

**Common errors.** Forgetting to exclude zeros of g.

---

## Chapter 3 — Trigonometric functions (Unit I — Sets and functions)

### 3.1 Degree and radian measure

**Definition.** One **radian** is the angle subtended at the centre by an arc equal in length to the radius. 1 revolution = 360° = 2π rad.

**Formulas**
1. π rad = 180°; 1 rad ≈ 57°16′22″.
2. Radian = (π/180) × degree; degree = (180/π) × radian.
3. Arc length l = rθ (θ in radians).

**Worked example.** Convert 40°20′: 40°20′ = 40⅓° = 121/3°. In radians: (121/3)(π/180) = 121π/540. Arc: r = 15 cm, θ = π/3: l = 15 × π/3 = 5π cm ≈ 15.71 cm.

**Common errors.** Using l = rθ with θ in degrees.

> **🧠 Mnemonic — Degree ↔ radian conversion**
> **"π = 180"**
> Degree → radian: multiply by π/180. Radian → degree: multiply by 180/π.
> *Why it sticks:* put π where you want radians in the answer.

### 3.2 Trigonometric functions on the unit circle

**Definition.** For point P(x, y) on the unit circle at angle θ: cos θ = x, sin θ = y, tan θ = y/x (x ≠ 0).

**Key facts**
1. sin²θ + cos²θ = 1.
2. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | ½ | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | ½ | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

3. Reciprocals: cosec = 1/sin, sec = 1/cos, cot = 1/tan.

**Worked example.** sin 150° = sin(180° − 30°) = sin 30° = ½. cos(−60°) = cos 60° = ½ (cosine is even).

**Common errors.** Mixing sin/cos values at 30° and 60°.

> **🧠 Mnemonic — sin values 0°–90°**
> **√0, √1, √2, √3, √4 all over 2**
> sin: √0/2=0, √1/2=½, √2/2=1/√2, √3/2, √4/2=1. cos is the same list reversed.
> *Why it sticks:* count 0 to 4 under the root; cos runs backwards.

### 3.3 Signs, domain, range and graphs

#### Trigonometric functions: Signs, domain and range

**Key facts**
1. Signs by quadrant: I all +; II sin (cosec) +; III tan (cot) +; IV cos (sec) +.
2. Domains: sin, cos: R; tan: R − {(2n+1)π/2}; cot: R − {nπ}.
3. Ranges: sin, cos ∈ [−1,1]; tan, cot ∈ R; sec, cosec ∈ (−∞,−1] ∪ [1,∞).
4. Periods: sin, cos 2π; tan, cot π.

**Worked example.** sin 210°: III quadrant, reference angle 30°, sign − ⇒ −½. tan 315° = tan(360°−45°) = −1.

**Common errors.** Giving tan a range [−1,1].

> **🧠 Mnemonic — Signs in quadrants (I–IV)**
> **ASTC — "All Students Take Coffee"**
> All (I), Sine (II), Tan (III), Cos (IV) are positive.
> *Why it sticks:* anticlockwise from I.

#### Trigonometric functions: Graphs

**Key facts**
1. y = sin x: wave through origin, amplitude 1, period 2π; zeros at nπ.
2. y = cos x: starts at 1, zeros at (2n+1)π/2.
3. y = tan x: increasing branches with vertical asymptotes at x = (2n+1)π/2; passes origin.
4. sin is odd (symmetric about origin); cos is even (about y-axis).

**Worked example.** For y = sin x on [0, 2π]: values 0 (0), 1 (π/2), 0 (π), −1 (3π/2), 0 (2π). Plot these five points and join smoothly.

**Common errors.** Drawing tan with a maximum; wrong start value for cos.

### 3.4 Identities

**Formulas**
1. sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.
2. Allied angles: sin(π/2 − x) = cos x; sin(π − x) = sin x; cos(π − x) = −cos x; sin(π/2 + x) = cos x; cos(π/2 + x) = −sin x.
3. sin(−x) = −sin x; cos(−x) = cos x.

**Worked example.** If sin x = 3/5, x in II quadrant: cos²x = 1 − 9/25 = 16/25, cos x = −4/5 (II quadrant), tan x = −3/4.

**Common errors.** Ignoring the quadrant sign of the root.

> **🧠 Mnemonic — Pythagorean identities**
> **"1 + tan² = sec²" and "1 + cot² = cosec²"**
> Divide sin²+cos²=1 by cos² to get the first, by sin² for the second.
> *Why it sticks:* the "1 +" pairs with the "co-less" partner.

### 3.5 Sum and difference formulae

**Formulas**
1. cos(x ± y) = cos x cos y ∓ sin x sin y.
2. sin(x ± y) = sin x cos y ± cos x sin y.
3. tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y).
4. cos x + cos y = 2cos((x+y)/2)cos((x−y)/2); cos x − cos y = −2 sin((x+y)/2) sin((x−y)/2); sin x + sin y = 2 sin((x+y)/2) cos((x−y)/2); sin x − sin y = 2cos((x+y)/2) sin((x−y)/2).

**Worked example.** sin 75° = sin(45°+30°) = (1/√2)(√3/2) + (1/√2)(½) = (√3+1)/(2√2).

**Common errors.** Keeping the same sign in cos(x+y) (it flips).

> **🧠 Mnemonic — Sum formulae**
> **"Sin: sin-cos, cos-sin, same sign; Cos: cos-cos, sin-sin, opposite sign"**
> sin(x+y) = sin cos + cos sin; cos(x+y) = cos cos − sin sin.
> *Why it sticks:* cosines "cos-ply" with a mismatch sign.

### 3.6 Multiple and sub-multiple angles

**Formulas**
1. sin 2x = 2 sin x cos x = 2tan x/(1+tan²x).
2. cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1−tan²x)/(1+tan²x).
3. tan 2x = 2tan x/(1−tan²x).
4. sin 3x = 3 sin x − 4 sin³x; cos 3x = 4cos³x − 3 cos x; tan 3x = (3tan x − tan³x)/(1 − 3tan²x).
5. Half angles: sin(x/2) = ±√((1−cos x)/2); cos(x/2) = ±√((1+cos x)/2).

**Worked example.** cos 15° from cos 30° = 2cos²15° − 1 ⇒ cos²15° = (1 + √3/2)/2 = (2+√3)/4 ⇒ cos 15° = √(2+√3)/2 (positive, I quadrant).

**Common errors.** Choosing the wrong sign for ± in half-angle formulas.

> **🧠 Mnemonic — Three forms of cos 2x**
> **"cos² − sin², 2cos² − 1, 1 − 2sin²"**
> Replace sin² or cos² using sin²+cos²=1 to get each.
> *Why it sticks:* the "2" sits with the squared term you keep.

### 3.7 General solutions of trigonometric equations

**Formulas**
1. sin x = 0 ⇒ x = nπ; cos x = 0 ⇒ x = (2n+1)π/2; tan x = 0 ⇒ x = nπ.
2. sin x = sin y ⇒ x = nπ + (−1)ⁿ y.
3. cos x = cos y ⇒ x = 2nπ ± y.
4. tan x = tan y ⇒ x = nπ + y. (n ∈ Z)

**Worked example.** Solve sin x = −√3/2. sin x = sin(−π/3) hence x = nπ + (−1)ⁿ(−π/3). Check n=1: π + π/3 = 4π/3, sin 4π/3 = −√3/2. ✓. Solve tan 2x = tan(π/4)... ⇒ 2x = nπ + π/4 ⇒ x = nπ/2 + π/8.

**Common errors.** Giving only principal values; using nπ for cos.

> **🧠 Mnemonic — General solutions**
> **"Sine alternates, Cosine doubles-plus-minus, Tan plain"**
> sin: nπ + (−1)ⁿ y; cos: 2nπ ± y; tan: nπ + y.
> *Why it sticks:* sine zigzags up-down, cosine is symmetric (±), tan repeats every π.

### 3.8 Sine and cosine rules

**Formulas** (triangle ABC, sides a, b, c, circumradius R)
1. Sine rule: a/sin A = b/sin B = c/sin C = 2R.
2. Cosine rule: a² = b² + c² − 2bc cos A (cyclic).
3. cos A = (b² + c² − a²)/(2bc).

**Worked example.** b = 7, c = 5, A = 60°: a² = 49 + 25 − 2·7·5·½ = 74 − 35 = 39, a = √39 ≈ 6.24. Sine rule: a = 6, A = 30°, B = 45°: b = 6 sin45°/sin30° = 6(0.7071)/0.5 = 8.49.

**Common errors.** Forgetting the 2 in 2bc; using cosine rule with non-included angle.

> **🧠 Mnemonic — When to use which rule**
> **"SSS/SAS → Cosine; ASA/AAS → Sine"**
> *Why it sticks:* sides-heavy cases use cosine; angle-heavy cases use sine.

---

## Chapter 4 — Complex numbers and quadratic equations (Unit II — Algebra)

### 4.1 Need for complex numbers

**Definition.** x² + 1 = 0 has no real root, so define **i = √−1** (i² = −1). A **complex number** is z = a + ib, a, b ∈ R; Re z = a, Im z = b.

**Key facts**
1. Powers: i⁴ = 1; i⁴ⁿ⁺¹ = i; i⁴ⁿ⁺² = −1; i⁴ⁿ⁺³ = −i.
2. Equal iff real parts and imaginary parts match.
3. R ⊂ C.

**Worked example.** i²⁰²⁷: 2027 = 4×506 + 3 ⇒ i³ = −i.

**Common errors.** √−a × √−b = √(ab) (wrong; = −√(ab)).

> **🧠 Mnemonic — Powers of i**
> **"i, −1, −i, 1"**
> i¹ = i, i² = −1, i³ = −i, i⁴ = 1, then repeat.
> *Why it sticks:* cycle of four; divide exponent by 4, use remainder.

### 4.2 Algebraic properties

**Key facts**
1. (a+ib) ± (c+id) = (a±c) + i(b±d).
2. (a+ib)(c+id) = (ac − bd) + i(ad + bc).
3. Division: multiply numerator and denominator by conjugate of denominator.
4. Additive identity 0, multiplicative identity 1; inverse of z: z̄/|z|².
5. Commutative, associative, distributive laws hold.

**Worked example.** (2+3i)/(1−i) = (2+3i)(1+i)/((1−i)(1+i)) = (2 + 2i + 3i + 3i²)/2 = (2 − 3 + 5i)/2 = −½ + (5/2)i.

**Common errors.** Forgetting i² = −1; no ordering (< >) exists in C.

### 4.3 Modulus and conjugate

**Definition.** For z = a+ib: modulus |z| = √(a²+b²); conjugate z̄ = a − ib.

**Formulas**
1. z z̄ = |z|²; z + z̄ = 2a; z − z̄ = 2ib.
2. |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z₁+z₂| ≤ |z₁|+|z₂|.
3. conj(z₁z₂) = z̄₁ z̄₂.

**Worked example.** z = 3 − 4i: |z| = √(9+16) = 5; z̄ = 3 + 4i; 1/z = z̄/|z|² = (3+4i)/25.

**Common errors.** |z| = a + b; z̄ = −a + ib.

### 4.4 The Argand plane and polar form

**Definition.** Plot z = a+ib as (a, b) in the **Argand plane** (x-axis real, y-axis imaginary). Polar form z = r(cos θ + i sin θ), r = |z|, θ = arg z.

**Key facts**
1. Principal argument −π < θ ≤ π.
2. θ = tan⁻¹(b/a) adjusted for the quadrant.
3. z̄ is the reflection of z in the real axis.

**Worked example.** z = 1 + i√3: r = √(1+3) = 2; tan θ = √3 ⇒ θ = π/3 (I quadrant). z = 2(cos π/3 + i sin π/3). For z = −1 + i: r = √2, θ = π − π/4 = 3π/4.

**Common errors.** Using tan⁻¹(b/a) blindly for II/III quadrant points.

### 4.5 Quadratic equations with real coefficients in the complex system

**Formulas.** ax² + bx + c = 0 (a ≠ 0): x = (−b ± √(b² − 4ac))/(2a). If D = b² − 4ac < 0, roots are conjugate complex: x = (−b ± i√(4ac − b²))/(2a).

**Worked example.** x² + x + 1 = 0: D = 1 − 4 = −3; x = (−1 ± i√3)/2.

**Common errors.** Writing "no solution" when D < 0 (valid in C).

> **🧠 Mnemonic — Nature of roots by D**
> **"D > 0 two real, D = 0 equal, D < 0 conjugate pair"**
> *Why it sticks:* D is the discriminant — it "discriminates" the root type.

---

## Chapter 5 — Linear inequalities (Unit II — Algebra)

### 5.1 Algebraic solution in one variable and graphical representation

**Rules**
1. Add/subtract the same number on both sides: no change.
2. Multiply/divide by a positive number: no change. By a **negative** number: reverse the sign.
3. On a number line: open circle for < >, filled for ≤ ≥.

**Worked example.** 3 − 2x ≥ 9 ⇒ −2x ≥ 6 ⇒ x ≤ −3 (dividing by −2 flips). Solution (−∞, −3]. |x − 1| < 3 ⇒ −3 < x − 1 < 3 ⇒ −2 < x < 4.

**Common errors.** Not flipping the sign when dividing by a negative.

> **🧠 Mnemonic — Absolute-value inequalities**
> **"Less-than is between, greater-than is beyond"**
> |x| < a ⇒ −a < x < a; |x| > a ⇒ x < −a or x > a.
> *Why it sticks:* "L" for less-than = "Lined up between".

### 5.2 Graphical solution in two variables

**Method.** (1) Draw the boundary line ax + by = c (dashed for < >, solid for ≤ ≥). (2) Test the origin (if not on the line). (3) Shade the half-plane that satisfies it.

**Worked example.** 2x + 3y ≤ 6: line meets axes at (3,0), (0,2). Origin: 0 ≤ 6 true ⇒ shade the side containing origin; line solid.

**Common errors.** Shading the wrong side; using origin as a test when the line passes through it.

### 5.3 Systems of linear inequalities

**Method.** Graph each inequality; the solution is the **common (overlapping) shaded region**. It may be bounded or unbounded.

**Worked example.** x + y ≤ 4, x ≥ 0, y ≥ 0: the region is the triangle with vertices (0,0), (4,0), (0,4). Point (1,1): 2 ≤ 4 ✓ inside.

**Common errors.** Taking the union rather than intersection of shaded regions.

---

## Chapter 6 — Permutations and combinations (Unit II — Algebra)

### 6.1 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and a second in n ways, both in sequence can be done in m × n ways. **Addition principle:** either one (not both) in m + n ways.

**Worked example.** 4 shirts and 3 trousers: 4 × 3 = 12 outfits. A 3-digit number with digits from {1,2,3,4,5} without repetition: 5 × 4 × 3 = 60.

**Common errors.** Adding where steps are sequential; ignoring restrictions on repetition.

> **🧠 Mnemonic — AND/OR counting**
> **"AND multiplies, OR adds"**
> Both steps (AND) → multiply; alternative steps (OR) → add.
> *Why it sticks:* AND builds up (×), OR just picks one (+).

### 6.2 Factorial

**Definition.** n! = n(n−1)(n−2)…3·2·1; 0! = 1.

**Key facts**
1. n! = n·(n−1)!.
2. 5! = 120, 6! = 720, 7! = 5040.

**Worked example.** 8!/(6!·2!) = (8·7·6!)/(6!·2) = 56/2 = 28.

**Common errors.** 0! = 0.

### 6.3 Permutations and combinations

**Formulas**
1. ⁿPᵣ = n!/(n−r)!; ⁿCᵣ = n!/(r!(n−r)!).
2. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ; ⁿPᵣ = r!·ⁿCᵣ.
3. Permutations of n with p alike of one kind, q of another: n!/(p!q!).
4. Circular arrangements of n objects: (n−1)!.

**Worked example.** Letters of "MISSISSIPPI": 11!/(4!·4!·2!) = 39916800/(24·24·2) = 34650. Committee of 3 from 6: ⁶C₃ = 720/(6·6) = 20.

**Common errors.** Using P when order does not matter.

> **🧠 Mnemonic — P versus C**
> **"P = Place (order matters), C = Choose (order doesn't)"**
> *Why it sticks:* Presidents get placed in ranks; Committees are just chosen.

### 6.4 Derivation of formulae and applications

**Derivation.** Fill r places from n objects: n(n−1)…(n−r+1) = n!/(n−r)! ⇒ ⁿPᵣ. Each combination of r objects can be arranged in r! ways, so ⁿPᵣ = ⁿCᵣ · r! ⇒ ⁿCᵣ = n!/(r!(n−r)!).

**Worked example.** A team of 4 from 7 boys and 5 girls with exactly 2 girls: ⁷C₂ × ⁵C₂ = 21 × 10 = 210. At least 1 girl: ¹²C₄ − ⁷C₄ = 495 − 35 = 460.

**Common errors.** "At least" counted by listing cases wrongly; complement method is safer.

---

## Chapter 7 — Binomial theorem (Unit II — Algebra)

### 7.1 Statement and proof for positive integral indices

**Statement.** (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + … + ⁿCₙbⁿ, n ∈ N.

**Proof (induction).** n = 1: (a+b) = ¹C₀a + ¹C₁b ✓. Assume true for k; multiply by (a+b) and combine using ᵏCᵣ + ᵏCᵣ₋₁ = ᵏ⁺¹Cᵣ to obtain the form for k+1. Hence true for all n.

**Key facts.** n + 1 terms; sum of exponents in each term = n; ΣⁿCᵣ = 2ⁿ.

**Worked example.** (x + 2)⁴ = x⁴ + 4·2x³ + 6·4x² + 4·8x + 16 = x⁴ + 8x³ + 24x² + 32x + 16.

**Common errors.** Dropping the sign when expanding (a − b)ⁿ: signs alternate.

### 7.2 Pascal's triangle

**Definition.** Triangular array whose row n lists coefficients of (a+b)ⁿ; each entry is the sum of the two above.

```
n=0:        1
n=1:       1 1
n=2:      1 2 1
n=3:     1 3 3 1
n=4:    1 4 6 4 1
n=5:  1 5 10 10 5 1
```

**Worked example.** Row 6: 1, 6, 15, 20, 15, 6, 1 (5+10=15, 10+10=20). So (a+b)⁶ coefficients are those.

**Common errors.** Starting numbering at row 1 for n = 0.

> **🧠 Mnemonic — Pascal's rule**
> **"Add the shoulders"**
> Each interior number = the sum of the two numbers on its shoulders in the row above.
> *Why it sticks:* picture a person carrying two weights.

### 7.3 General and middle terms

**Formulas**
1. General term: Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.
2. n even: one middle term T₍ₙ/₂₎₊₁. n odd: two middle terms T₍ₙ₊₁₎/₂ and T₍ₙ₊₃₎/₂.
3. Term independent of x: set power of x to zero.

**Worked example.** 6th term of (2x − 3)⁸: T₆ = T₅₊₁ = ⁸C₅(2x)³(−3)⁵ = 56 × 8x³ × (−243) = −108864x³. Middle term of (x+1)⁶: T₄ = ⁶C₃x³ = 20x³.

**Common errors.** Using r = term number rather than r = term number − 1.

> **🧠 Mnemonic — General term**
> **"T-r-plus-one"**
> Tᵣ₊₁: the r in the combination and the exponent of the second term is always one less than the term number.
> *Why it sticks:* the 1st term has r = 0.

### 7.4 Applications

**Uses.** Approximation: (1+x)ⁿ ≈ 1 + nx for small x. Divisibility. Evaluate numbers like 101⁴, 99⁵.

**Worked example.** (1.01)⁵ = (1 + 0.01)⁵ ≈ 1 + 5(0.01) + 10(0.0001) = 1 + 0.05 + 0.001 = 1.051. 101⁴ = (100+1)⁴ = 10⁸ + 4·10⁶ + 6·10⁴ + 4·100 + 1 = 100000000 + 4000000 + 60000 + 400 + 1 = 104060401.

**Common errors.** Splitting 99 = 100 − 1 and ignoring alternating signs.

---

## Chapter 8 — Sequences and series (Unit II — Algebra)

### 8.1 Arithmetic progression and arithmetic mean

#### Sequences and series: Sequences and series

**Definition.** A **sequence** is a function from N (or a subset) to R, written a₁, a₂, …. A **series** is the sum a₁ + a₂ + … .

**Key facts.** Finite vs infinite; a_n = S_n − S_{n−1}.

**Worked example.** a_n = n² + 1: a₁=2, a₂=5, a₃=10. If S_n = 2n²+n: a₅ = S₅ − S₄ = 55 − 36 = 19.

**Common errors.** Confusing sequence and series.

#### Sequences and series: Arithmetic progression

**Definition.** AP: constant difference d; a, a+d, a+2d, ….

**Formulas**
1. aₙ = a + (n−1)d.
2. Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l).

**Worked example.** AP 3, 7, 11, …: a₂₀ = 3 + 19·4 = 79. S₂₀ = 10 × (3 + 79) = 820.

**Common errors.** Using nd instead of (n−1)d.

> **🧠 Mnemonic — AP sum**
> **"Average of ends × count"**
> Sₙ = n × (first + last)/2.
> *Why it sticks:* Gauss's trick for 1+2+…+100.

#### Sequences and series: Arithmetic mean

**Definition.** AM of a and b is A = (a+b)/2. n AMs between a and b: d = (b − a)/(n+1).

**Worked example.** Insert 3 AMs between 2 and 18: d = 16/4 = 4 ⇒ 6, 10, 14.

**Common errors.** Using d = (b−a)/n.

### 8.2 Geometric progression and geometric mean

**Definition.** GP: constant ratio r; a, ar, ar², …. GM of a and b: G = √(ab) (for a, b > 0).

**Formulas.** aₙ = arⁿ⁻¹. n GMs between a and b: r = (b/a)^(1/(n+1)).

**Worked example.** GP 2, 6, 18: a₆ = 2·3⁵ = 486. Insert 2 GMs between 3 and 81: r³ = 27 ⇒ r = 3 ⇒ 9, 27.

**Common errors.** Using the nth power rather than (n−1).

### 8.3 Sum to n terms and to infinity of a GP

**Formulas**
1. Sₙ = a(rⁿ − 1)/(r − 1) (r > 1); a(1 − rⁿ)/(1 − r) (r < 1); na if r = 1.
2. S∞ = a/(1 − r), only when |r| < 1.

**Worked example.** 1 + 2 + 4 + … 8 terms: (2⁸ − 1)/(2 − 1) = 255. 0.333… = 0.3 + 0.03 + …: a = 0.3, r = 0.1 ⇒ 0.3/0.9 = 1/3.

**Common errors.** Applying S∞ when |r| ≥ 1.

### 8.4 Relation between AM and GM

**Result.** For a, b > 0: AM ≥ GM, i.e. (a+b)/2 ≥ √(ab), with equality iff a = b. Proof: (√a − √b)² ≥ 0.

**Worked example.** a = 4, b = 9: AM = 6.5; GM = 6; 6.5 > 6 ✓. Also AM · HM = GM².

**Common errors.** Applying AM–GM to negative numbers.

> **🧠 Mnemonic — Mean ordering**
> **"A ≥ G ≥ H"**
> AM ≥ GM ≥ HM; "Arithmetic Greater than Geometric Greater than Harmonic".
> *Why it sticks:* alphabetical A, G, H in decreasing order.

### 8.5 Special series

**Formulas**
1. Σn = n(n+1)/2.
2. Σn² = n(n+1)(2n+1)/6.
3. Σn³ = [n(n+1)/2]².

**Worked example.** 1² + 2² + … + 10² = 10·11·21/6 = 385. 1³+…+5³ = (15)² = 225.

**Common errors.** Forgetting to square in Σn³.

> **🧠 Mnemonic — Sum formulas**
> **"n(n+1) over 2; times (2n+1) over 6; square for cubes"**
> Σn³ = (Σn)².
> *Why it sticks:* the denominators go 2 → 6 for first → second power.

---

## Chapter 9 — Straight lines (Unit III — Coordinate geometry)

### 9.1 Slope

#### Straight lines: Recall of two-dimensional geometry

**Formulas**
1. Distance: d = √((x₂−x₁)² + (y₂−y₁)²).
2. Section (internal) ratio m:n: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)). Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).
3. Centroid ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3). Area of triangle = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|.

**Worked example.** A(1,2), B(4,6): d = √(9+16) = 5. Midpoint (2.5, 4).

**Common errors.** Mixing x and y order in the section formula.

#### Straight lines: Slope

**Definition.** Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁); θ is the inclination from the +x axis.

**Key facts.** Horizontal line m = 0; vertical line undefined. Parallel: m₁ = m₂. Perpendicular: m₁m₂ = −1. Collinear if equal slopes.

**Worked example.** (2,3), (5,9): m = 6/3 = 2. A line perpendicular to it has slope −½.

**Common errors.** Calling the slope of a vertical line 0.

### 9.2 Forms of the equation of a line

**Formulas**
1. Horizontal y = b; vertical x = a.
2. Point–slope: y − y₁ = m(x − x₁).
3. Two-point: y − y₁ = [(y₂−y₁)/(x₂−x₁)](x − x₁).
4. Slope–intercept: y = mx + c.
5. Intercept: x/a + y/b = 1.
6. Normal form: x cos ω + y sin ω = p.

**Worked example.** Line through (1,2), (3,8): m = 3; y − 2 = 3(x − 1) ⇒ y = 3x − 1. Intercepts 3 and −2: x/3 + y/(−2) = 1 ⇒ 2x − 3y = 6.

**Common errors.** Misusing intercept form when the line passes through the origin.

> **🧠 Mnemonic — Line forms**
> **"P-T-S-I-N"**
> Point-slope, Two-point, Slope-intercept, Intercept, Normal.
> *Why it sticks:* "Please Take Some Ice Now".

### 9.3 The general equation

**Definition.** Ax + By + C = 0 (A, B not both 0). Slope = −A/B; x-intercept = −C/A; y-intercept = −C/B.

**Worked example.** 3x − 4y + 12 = 0: m = 3/4; x-int = −4; y-int = 3. Normal form: divide by √(9+16)=5 and make constant term on right: −3x/5 + 4y/5 = 12/5.

**Common errors.** Slope = A/B (missing sign).

### 9.4 Distance of a point from a line

**Formula.** d = |Ax₁ + By₁ + C| / √(A² + B²). Distance between parallel lines Ax+By+C₁=0, Ax+By+C₂=0: |C₁−C₂|/√(A²+B²).

**Worked example.** Distance of (3, 4) from 3x + 4y − 10 = 0: |9 + 16 − 10| / 5 = 15/5 = 3.

**Common errors.** Forgetting the absolute value; not writing the line as = 0 first.

### 9.5 Angle between lines

**Formula.** tan θ = |(m₂ − m₁)/(1 + m₁m₂)|. Parallel if m₁ = m₂; perpendicular if 1 + m₁m₂ = 0.

**Worked example.** m₁ = 1, m₂ = 1/3: tan θ = |(1/3 − 1)/(1 + 1/3)| = |(−2/3)/(4/3)| = 1/2 ⇒ θ = tan⁻¹(½) ≈ 26.57°.

**Common errors.** Dropping the absolute value for acute angle.

---

## Chapter 10 — Conic sections (Unit III — Coordinate geometry)

### 10.1 Sections of a cone — circle, ellipse, parabola, hyperbola

**Definition.** Conics are sections of a double-napped right circular cone by a plane. Plane ⟂ axis: circle; slightly tilted (cuts one nappe): ellipse; parallel to generator: parabola; cuts both nappes: hyperbola.

**Key facts.** Circle: |PC| = r. Parabola: |PF| = |Pd| (e=1). Ellipse e<1, hyperbola e>1.

**Worked example.** Circle centre (h,k), radius r: (x−h)² + (y−k)² = r². Centre (2,−1), r = 3: (x−2)² + (y+1)² = 9.

**Common errors.** Forgetting the sign flip in centre (x+1 means h = −1).

### 10.2 Standard equations and properties

| Conic | Equation | Key properties |
|---|---|---|
| Parabola | y² = 4ax | focus (a,0); directrix x = −a; latus rectum 4a |
| Ellipse | x²/a² + y²/b² = 1 (a>b) | foci (±c,0), c² = a² − b²; e = c/a; LR = 2b²/a |
| Hyperbola | x²/a² − y²/b² = 1 | foci (±c,0), c² = a² + b²; e = c/a; LR = 2b²/a; asymptotes y = ±(b/a)x |

**Worked example.** x²/25 + y²/9 = 1: a=5, b=3, c² = 25 − 9 = 16 ⇒ c = 4; foci (±4,0); e = 4/5; LR = 2·9/5 = 18/5. Parabola y² = 12x: 4a = 12 ⇒ a = 3, focus (3,0), directrix x = −3.

**Common errors.** Using c² = a² − b² for hyperbola.

> **🧠 Mnemonic — c² relations**
> **"Ellipse Minus, Hyperbola Plus"**
> Ellipse: c² = a² − b²; Hyperbola: c² = a² + b².
> *Why it sticks:* the hyperbola's arms stretch out, so c is bigger than a.

### 10.3 Degenerate conics

**Definition.** When the plane passes through the vertex of the cone, the section is degenerate: a **point**, a **single line**, or a **pair of intersecting lines**.

**Key facts.** Examples: x² + y² = 0 (point); x² − y² = 0 (two lines y = ±x); x² = 0 (coincident lines).

**Worked example.** x² − 4y² = 0 ⇒ (x − 2y)(x + 2y) = 0 ⇒ two lines x = ±2y.

**Common errors.** Calling these true ellipses/hyperbolas.

---

## Chapter 11 — Three-dimensional geometry (Unit III — Coordinate geometry)

### 11.1 Coordinate axes and planes in space

**Key facts**
1. Three mutually perpendicular axes X, Y, Z meet at O.
2. Coordinate planes XY, YZ, ZX divide space into 8 **octants**.
3. A point on x-axis: (x,0,0); in XY-plane: (x,y,0).
4. Right-handed system.

**Worked example.** P(2,−3,4): x>0,y<0,z>0 — the octant IV (+ − +) in the usual numbering.

**Common errors.** Mistaking the octant by sign.

### 11.2 Coordinates of a point

**Definition.** The coordinates (x, y, z) of P are its perpendicular distances (with sign) from the YZ, ZX and XY planes respectively.

**Worked example.** (3, 4, 5): 3 from YZ-plane, 4 from ZX-plane, 5 from XY-plane. Foot of perpendicular onto XY-plane: (3,4,0). Image in XY-plane: (3,4,−5).

**Common errors.** Mixing which coordinate is distance from which plane.

### 11.3 Distance between two points

**Formulas**
1. d = √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²); from origin √(x²+y²+z²).
2. Internal division m:n: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n), (mz₂+nz₁)/(m+n)). Midpoint: average each coordinate.
3. Centroid of triangle: average of three vertices.

**Worked example.** A(1,2,3), B(4,6,15): d = √(9+16+144) = √169 = 13. Point dividing 1:2 internally: ((1·4+2·1)/3, (1·6+2·2)/3, (1·15+2·3)/3) = (2, 10/3, 7).

**Common errors.** Swapping m and n in the weights.

### 11.4 The section formula

**Definition.** The **section formula** gives the coordinates of the point P that divides the line segment joining A(x₁, y₁, z₁) and B(x₂, y₂, z₂) in a given ratio m : n.

**Key facts**
1. Internal division (P lies between A and B, AP : PB = m : n).
2. External division (P lies on AB produced, AP : PB = m : n).
3. The midpoint is the special case m = n = 1.
4. The centroid of a triangle with vertices A, B, C is the average of the three vertices.

**Rules / formulas**
- Internal: P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n), (m z₂ + n z₁)/(m + n)).
- External: P = ((m x₂ − n x₁)/(m − n), (m y₂ − n y₁)/(m − n), (m z₂ − n z₁)/(m − n)), m ≠ n.
- Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2).
- Centroid: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3, (z₁+z₂+z₃)/3).

**Worked example.** Find the point dividing A(2, −1, 4) and B(−1, 3, 1) in the ratio 2 : 1 externally.
x = (2·(−1) − 1·2)/(2 − 1) = −4; y = (2·3 − 1·(−1))/1 = 7; z = (2·1 − 1·4)/1 = −2. P = (−4, 7, −2).

**Common errors.** Attaching m to the first point's coordinates in the internal formula (the weight m multiplies the SECOND point); using m + n for external division; forgetting to apply the formula to all three coordinates.

> **🧠 Mnemonic — section formula weights**
> **"Cross-multiply: m goes with the far end"**
> m — multiplies the coordinate of B (the far end of the ratio m)
> n — multiplies the coordinate of A
> Internal: add (m x₂ + n x₁) over (m + n); External: subtract over (m − n)
> *Why it sticks:* the nearer a point is to B, the bigger m is, and the more B's coordinate should count.

---

## Chapter 12 — Limits and derivatives (Unit IV — Calculus)

### 12.1 Intuitive idea of a limit

**Definition.** lim_{x→a} f(x) = L if f(x) approaches L as x approaches a from both sides (left limit = right limit). Value at a need not exist.

**Key facts.** Left limit x→a⁻ ; right limit x→a⁺. Limit exists iff both equal.

**Worked example.** f(x) = (x² − 1)/(x − 1): at x = 1 undefined; for x ≠ 1 it equals x + 1; limit = 2. Check: x=0.9 → 1.9; x=1.1 → 2.1.

**Common errors.** Substituting x = a and writing "does not exist" for 0/0.

### 12.2 Limits of polynomial, rational and trigonometric functions

**Rules.** lim(f±g) = lim f ± lim g; lim(fg) = lim f · lim g; lim(f/g) = lim f / lim g (lim g ≠ 0).

**Standard limits**
1. lim_{x→a} (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.
2. lim_{x→0} sin x / x = 1; lim_{x→0} (1 − cos x)/x = 0; lim_{x→0} tan x / x = 1 (x in radians).

**Worked example.** lim_{x→2}(x² − 4)/(x − 2) = lim (x+2) = 4. lim_{x→0} sin 3x/ x = 3 · (sin 3x / 3x) → 3·1 = 3. lim_{x→3}(x⁴ − 81)/(x − 3) = 4·3³ = 108.

**Common errors.** Using sin x/x → 1 when x is in degrees or x not → 0.

> **🧠 Mnemonic — Standard limits**
> **"Sine over x is one; one-minus-cos over x is zero; x^n minus a^n gives n a^(n−1)"**
> *Why it sticks:* three one-line facts for all indeterminate forms.

### 12.3 Derivative as rate of change and as slope of a tangent

**Definition.** f′(x) = dy/dx is the instantaneous rate of change of y with respect to x, and the slope of the tangent to y = f(x) at that point.

**Key facts.** Tangent at (x₀, y₀): y − y₀ = f′(x₀)(x − x₀). Velocity v = ds/dt.

**Worked example.** y = x² at x = 3: f′ = 2x = 6. Tangent: y − 9 = 6(x − 3) ⇒ y = 6x − 9.

**Common errors.** Using average rate instead of instantaneous.

### 12.4 First principles

**Definition.** f′(x) = lim_{h→0} [f(x + h) − f(x)] / h.

**Worked example.** f(x) = x²: [(x+h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x. For f(x) = 1/x: [1/(x+h) − 1/x]/h = −h/(x(x+h)h) = −1/(x(x+h)) → −1/x².

**Common errors.** Cancelling h before simplifying the numerator.

> **🧠 Mnemonic — First-principles steps**
> **"F-S-L: Form, Simplify, Limit"**
> Form the difference quotient; Simplify to cancel h; take Limit h → 0.
> *Why it sticks:* three steps always.

### 12.5 Algebra of derivatives

**Rules**
1. (u ± v)′ = u′ ± v′; (cu)′ = c u′.
2. Product: (uv)′ = u′v + uv′.
3. Quotient: (u/v)′ = (u′v − uv′)/v².

**Worked example.** y = x² sin x: y′ = 2x sin x + x² cos x. y = (x+1)/(x−1): y′ = [1·(x−1) − (x+1)·1]/(x−1)² = −2/(x−1)².

**Common errors.** (uv)′ = u′v′; wrong order in quotient numerator.

> **🧠 Mnemonic — Quotient rule**
> **"Low d-high minus high d-low, over low-squared"**
> (v u′ − u v′)/v², u = numerator (high), v = denominator (low).
> *Why it sticks:* classic chant; "minus" order matters.

### 12.6 Derivatives of polynomial and trigonometric functions

**Formulas**
1. d/dx(xⁿ) = n xⁿ⁻¹; d/dx(c) = 0.
2. (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x; (cot x)′ = −cosec²x; (sec x)′ = sec x tan x; (cosec x)′ = −cosec x cot x.

**Worked example.** y = 3x⁴ − 2x + 5 + sin x: y′ = 12x³ − 2 + cos x. y = tan x: y′ = sec²x.

**Common errors.** Sign of derivative of cos x.

> **🧠 Mnemonic — "Co" functions get minus**
> **cos, cot, cosec → negative derivative**
> (cos)′ = −sin; (cot)′ = −cosec²; (cosec)′ = −cosec cot.
> *Why it sticks:* the "co" names carry the minus.

---

## Chapter 13 — Mathematical reasoning (Unit V — Mathematical reasoning)

### 13.1 Statements

**Definition.** A **statement** (proposition) is a sentence that is either true or false but not both.

**Key facts.** Questions, commands, exclamations and open sentences ("x + 2 = 5") are not statements.

**Worked example.** "5 is prime" — true statement. "Close the door" — not a statement. "The sum of angles of a triangle is 180°" — true.

**Common errors.** Calling opinions or open sentences statements.

### 13.2 Negation

**Definition.** The **negation** ~p of p is false when p is true and true when p is false.

**Key facts.** Form: "It is not the case that p". ~(~p) = p.

**Worked example.** p: "All primes are odd" (false). ~p: "There exists a prime that is not odd" (true: 2).

**Common errors.** Negating "all are" as "none are".

### 13.3 Compound statements and connectives

#### Mathematical reasoning: Compound statements

**Definition.** A **compound statement** is formed from simple statements using connectives. Components may be identified from the wording.

**Worked example.** "Rain falls and the sky is dark" has components p: rain falls; q: the sky is dark.

**Common errors.** Treating a statement with "and" in a single idea (e.g. "Salt and pepper are..." ) as compound.

#### Mathematical reasoning: Connectives

**Definition.** Connectives: **and** (∧), **or** (∨), **if–then** (⇒), **if and only if** (⇔).

| p | q | p∧q | p∨q |
|---|---|---|---|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

**Key facts.** "or" can be inclusive or exclusive. De Morgan: ~(p∧q) = ~p ∨ ~q; ~(p∨q) = ~p ∧ ~q.

**Worked example.** p: 2 is even (T), q: 3 is even (F). p∧q is F; p∨q is T. Negation of "p and q" = "not p or not q".

**Common errors.** Believing "p or q" is false when both are true (inclusive or).

> **🧠 Mnemonic — AND/OR truth**
> **"AND needs all; OR needs one"**
> p∧q true only when both true; p∨q false only when both false.
> *Why it sticks:* AND = strict, OR = generous.

### 13.4 Quantifiers

**Definition.** "For all" (∀, universal) and "there exists" (∃, existential) specify how many elements satisfy a property.

**Key facts.** Negation swaps the quantifier: ~(∀x p(x)) ≡ ∃x ~p(x); ~(∃x p(x)) ≡ ∀x ~p(x).

**Worked example.** "Every square is a rectangle" — negation: "There is a square that is not a rectangle."

**Common errors.** Negating "all" as "no".

### 13.5 Implications — converse and contrapositive

**Definition.** p ⇒ q ("if p then q"; p is sufficient for q). Converse: q ⇒ p. Contrapositive: ~q ⇒ ~p. Inverse: ~p ⇒ ~q.

**Key facts.** The implication and its contrapositive are logically equivalent. p ⇔ q means p ⇒ q and q ⇒ p. Implication is false only when p is T and q is F.

**Worked example.** If x = 2 then x² = 4 (true). Converse: if x² = 4 then x = 2 (false, x = −2). Contrapositive: if x² ≠ 4 then x ≠ 2 (true).

**Common errors.** Treating converse as equivalent.

> **🧠 Mnemonic — Contrapositive**
> **"Flip and negate"**
> p ⇒ q becomes ~q ⇒ ~p: flip the order and negate both.
> *Why it sticks:* converse only flips; contrapositive flips AND negates.

### 13.6 Validating statements

**Methods.** (1) Direct: assume p, deduce q. (2) Contrapositive: assume ~q, deduce ~p. (3) Contradiction: assume ~(statement), reach a falsehood. (4) Counter-example to disprove "for all".

**Worked example.** Prove "if n² is even then n is even" by contrapositive: if n is odd, n = 2k+1 ⇒ n² = 4k² + 4k + 1 = odd. Hence done. Disprove "n² + n + 41 is prime for all n": n = 41 gives 41(41+1+1) = 41 × 43 — composite.

**Common errors.** Using examples to prove a universal statement.

> **🧠 Mnemonic — Proof methods**
> **D-C-C-C**
> Direct, Contrapositive, Contradiction, Counter-example.
> *Why it sticks:* "Do Check Conclusions Carefully."

---

## Chapter 14 — Statistics (Unit VI — Statistics and probability)

### 14.1 Measures of dispersion — range, mean deviation, variance, standard deviation for ungrouped and grouped data

**Definitions.** **Dispersion** measures spread. Range = max − min. Mean deviation about a: MD = Σ|xᵢ − a|/n (a = mean or median). Variance σ² = Σ(xᵢ − x̄)²/n; standard deviation σ = √variance.

**Formulas**
1. Ungrouped: σ² = Σxᵢ²/n − x̄².
2. Discrete frequency: σ² = Σfᵢxᵢ²/N − (Σfᵢxᵢ/N)².
3. Grouped (step-deviation): d = (x − A)/h: σ = (h/N)√(NΣfd² − (Σfd)²).
4. Coefficient of range = (max − min)/(max + min).

**Worked example.** Data 2, 4, 6, 8, 10: x̄ = 6; deviations −4, −2, 0, 2, 4. MD = (4+2+0+2+4)/5 = 2.4. Squares sum = 16+4+0+4+16 = 40 ⇒ σ² = 8, σ = √8 ≈ 2.83. Check: Σx²/n − x̄² = 220/5 − 36 = 44 − 36 = 8 ✓.

**Common errors.** Dividing by n−1; using signed deviations in MD.

> **🧠 Mnemonic — Variance shortcut**
> **"Mean of squares minus square of mean"**
> σ² = (Σx²/n) − (x̄)².
> *Why it sticks:* the order MS − SM names itself.

### 14.2 Coefficient of variation

**Formula.** C.V. = (σ / x̄) × 100%. Lower C.V. = more consistent / less variable.

**Worked example.** A: x̄ = 50, σ = 5 ⇒ CV = 10%. B: x̄ = 80, σ = 6 ⇒ CV = 7.5%. B is more consistent although its σ is larger.

**Common errors.** Comparing standard deviations when means differ.

---

## Chapter 15 — Probability (Unit VI — Statistics and probability)

### 15.1 Random experiments, outcomes and sample spaces

**Definition.** A **random experiment** has well-defined outcomes but an unpredictable result. The **sample space** S is the set of all possible outcomes.

**Worked example.** Toss two coins: S = {HH, HT, TH, TT}, n(S) = 4. Roll two dice: n(S) = 36. Draw one card: n(S) = 52.

**Common errors.** Treating HT and TH as the same outcome.

### 15.2 Events and the algebra of events

**Definition.** An **event** is a subset of S. Occurs if the outcome lies in it.

**Types.** Impossible (∅), sure (S), simple (one outcome), compound; mutually exclusive (A ∩ B = ∅); exhaustive (A ∪ B = S); complementary (A′ = S − A).

**Algebra.** "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A′; "A but not B" = A ∩ B′.

**Worked example.** One die: A = {even} = {2,4,6}; B = {>3} = {4,5,6}. A ∪ B = {2,4,5,6}; A ∩ B = {4,6}; A′ = {1,3,5}.

**Common errors.** Mixing "mutually exclusive" with "independent".

### 15.3 Axiomatic probability

#### Probability: Axiomatic probability

**Axioms.** (1) 0 ≤ P(E) ≤ 1; (2) P(S) = 1; (3) for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).

**Consequences.** P(∅) = 0; P(A′) = 1 − P(A); sum of simple-event probabilities = 1.

**Worked example.** P(1)=0.1, P(2)=0.2, P(3)=0.3, P(4)=0.25, P(5)=x: x = 1 − 0.85 = 0.15.

**Common errors.** Probabilities that exceed 1 or sum ≠ 1.

#### Probability: Probability of an event

**Formula.** For equally likely outcomes: P(E) = n(E)/n(S).

**Worked example.** Two dice, sum 8: outcomes (2,6),(3,5),(4,4),(5,3),(6,2) = 5; P = 5/36. Card: P(king) = 4/52 = 1/13.

**Common errors.** Assuming outcomes equally likely when they are not (e.g. total of two dice: sums are not equally likely).

### 15.4 The addition rule

**Formula.** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).

**Worked example.** One card from 52: A = heart (13), B = king (4), A ∩ B = king of hearts (1). P = 13/52 + 4/52 − 1/52 = 16/52 = 4/13.

**Common errors.** Not subtracting P(A ∩ B).

> **🧠 Mnemonic — Addition rule**
> **"Add, then undo the double-count"**
> P(A) + P(B) − P(A∩B).
> *Why it sticks:* same logic as n(A∪B) in sets.

### 15.5 Mutually exclusive and exhaustive events

**Definition.** Events E₁, …, Eₙ are **mutually exclusive** if no two can occur together; **exhaustive** if E₁ ∪ … ∪ Eₙ = S. If both, they form a **partition** and ΣP(Eᵢ) = 1.

**Worked example.** Die: E₁ = {1,2}, E₂ = {3,4}, E₃ = {5,6}: disjoint and cover S; 2/6 + 2/6 + 2/6 = 1. "Not A" is always exclusive and exhaustive with A.

**Common errors.** Assuming exclusive events are exhaustive.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets in order of inclusion | N W Z Q R | N — Natural, W — Whole, Z — Integers (Zahlen), Q — Quotient (rationals), R — Real |
| 2 | Subsets count | "Two to the n" | Each of n elements has 2 choices: in or out → 2 × 2 × … × 2 (n times) = 2ⁿ. |
| 3 | De Morgan's law | "Break the bar, change the sign" | Complement of a union is the intersection of complements, and vice versa. |
| 4 | Inclusion–exclusion sign pattern | "Add singles, subtract pairs, add triple" | + n(A)+n(B)+n(C); − the three pair overlaps; + the triple overlap. |
| 5 | Domain and range | "D before R" | Domain = Departures (inputs, first); Range = Results (outputs, second). |
| 6 | The seven standard real functions | I C P R M S G | Identity, Constant, Polynomial, Rational, Modulus, Signum, Greatest-integer |
| 7 | Degree ↔ radian conversion | "π = 180" | Degree → radian: multiply by π/180. Radian → degree: multiply by 180/π. |
| 8 | sin values 0°–90° | √0, √1, √2, √3, √4 all over 2 | sin: √0/2=0, √1/2=½, √2/2=1/√2, √3/2, √4/2=1. cos is the same list reversed. |
| 9 | Signs in quadrants (I–IV) | ASTC — "All Students Take Coffee" | All (I), Sine (II), Tan (III), Cos (IV) are positive. |
| 10 | Pythagorean identities | "1 + tan² = sec²" and "1 + cot² = cosec²" | Divide sin²+cos²=1 by cos² to get the first, by sin² for the second. |
| 11 | Sum formulae | "Sin: sin-cos, cos-sin, same sign; Cos: cos-cos, sin-sin, opposite sign" | sin(x+y) = sin cos + cos sin; cos(x+y) = cos cos − sin sin. |
| 12 | Three forms of cos 2x | "cos² − sin², 2cos² − 1, 1 − 2sin²" | Replace sin² or cos² using sin²+cos²=1 to get each. |
| 13 | General solutions | "Sine alternates, Cosine doubles-plus-minus, Tan plain" | sin: nπ + (−1)ⁿ y; cos: 2nπ ± y; tan: nπ + y. |
| 14 | When to use which rule | "SSS/SAS → Cosine; ASA/AAS → Sine" | Why it sticks:* sides-heavy cases use cosine; angle-heavy cases use sine. |
| 15 | Powers of i | "i, −1, −i, 1" | i¹ = i, i² = −1, i³ = −i, i⁴ = 1, then repeat. |
| 16 | Nature of roots by D | "D > 0 two real, D = 0 equal, D < 0 conjugate pair" | Why it sticks:* D is the discriminant — it "discriminates" the root type. |
| 17 | Absolute-value inequalities | "Less-than is between, greater-than is beyond" | /x/ < a ⇒ −a < x < a; /x/ > a ⇒ x < −a or x > a. |
| 18 | AND/OR counting | "AND multiplies, OR adds" | Both steps (AND) → multiply; alternative steps (OR) → add. |
| 19 | P versus C | "P = Place (order matters), C = Choose (order doesn't)" | Why it sticks:* Presidents get placed in ranks; Committees are just chosen. |
| 20 | Pascal's rule | "Add the shoulders" | Each interior number = the sum of the two numbers on its shoulders in the row above. |
| 21 | General term | "T-r-plus-one" | Tᵣ₊₁: the r in the combination and the exponent of the second term is always one less than the term number. |
| 22 | AP sum | "Average of ends × count" | Sₙ = n × (first + last)/2. |
| 23 | Mean ordering | "A ≥ G ≥ H" | AM ≥ GM ≥ HM; "Arithmetic Greater than Geometric Greater than Harmonic". |
| 24 | Sum formulas | "n(n+1) over 2; times (2n+1) over 6; square for cubes" | Σn³ = (Σn)². |
| 25 | Line forms | "P-T-S-I-N" | Point-slope, Two-point, Slope-intercept, Intercept, Normal. |
| 26 | c² relations | "Ellipse Minus, Hyperbola Plus" | Ellipse: c² = a² − b²; Hyperbola: c² = a² + b². |
| 27 | section formula weights | "Cross-multiply: m goes with the far end" | m — multiplies the coordinate of B (the far end of the ratio m); n — multiplies the coordinate of A; Internal: add (m x₂ + n x₁) over (m + n); External: subtract over (m − n) |
| 28 | Standard limits | "Sine over x is one; one-minus-cos over x is zero; x^n minus a^n gives n a^(n−1)" | Why it sticks:* three one-line facts for all indeterminate forms. |
| 29 | First-principles steps | "F-S-L: Form, Simplify, Limit" | Form the difference quotient; Simplify to cancel h; take Limit h → 0. |
| 30 | Quotient rule | "Low d-high minus high d-low, over low-squared" | (v u′ − u v′)/v², u = numerator (high), v = denominator (low). |
| 31 | "Co" functions get minus | cos, cot, cosec → negative derivative | (cos)′ = −sin; (cot)′ = −cosec²; (cosec)′ = −cosec cot. |
| 32 | AND/OR truth | "AND needs all; OR needs one" | p∧q true only when both true; p∨q false only when both false. |
| 33 | Contrapositive | "Flip and negate" | p ⇒ q becomes ~q ⇒ ~p: flip the order and negate both. |
| 34 | Proof methods | D-C-C-C | Direct, Contrapositive, Contradiction, Counter-example. |
| 35 | Variance shortcut | "Mean of squares minus square of mean" | σ² = (Σx²/n) − (x̄)². |
| 36 | Addition rule | "Add, then undo the double-count" | P(A) + P(B) − P(A∩B). |

---

## Sources
- Parent syllabus: `../LD_Class-11_Science-PCM.md` §3.3; `../LD_Class-11_Science-PCB.md` §3.4.
- Mathematics, Higher Secondary First Year, SCERT Kerala (revised 2026); NCERT Class 11 Mathematics for standard results.
- Content adapted from the sibling Kerala notes `../../KL-Kerala/Notes/Mathematics_Notes.md`, restructured to the Lakshadweep syllabus headings.
