---
notes_for: school|AP|Class-11|Science-PCM
board: Board of Intermediate Education, Andhra Pradesh (BIEAP)
level: Intermediate First Year (Class 11), Science (PCM)
subject: Mathematics (Papers 1A and 1B)
textbook: Mathematics IA and Mathematics IB, Intermediate First Year (Telugu Akademi)
session: 2026-27
mnemonic_count: 19
last_written: 2026-10-09
---

# AP Intermediate First Year — Mathematics (Papers 1A and 1B): Complete Study Notes
*Based on the syllabus in `../AP_Class-11_Science-PCM.md` section 3.1 · Textbook: Mathematics IA and IB, Intermediate First Year, Telugu Akademi*

## How to use these notes

The syllabus has fourteen units; each is a `##` section and every sub-topic listed in the syllabus table has its own `###` heading numbered unit.sub-topic (1.1, 1.2 and so on) in syllabus order. Each sub-topic gives a definition, key facts, rules or formulas, a worked example with the arithmetic shown, common errors and, where a list or classification exists, a mnemonic marked with the brain symbol. All mnemonics are repeated in the Master List at the end. Formulas are in plain text: `^` means power, `sqrt` means square root, `pi` is the number 3.14159..., `theta` is an angle, `C(n,r)` is the number of combinations and `P(n,r)` the number of permutations. Under the traditional scheme, Paper 1A holds algebra, trigonometry and probability, and Paper 1B holds coordinate geometry and calculus.

---

## Unit 1 — Sets

### 1.1 Sets and their representations

**Definition.** A **set** is a well-defined collection of distinct objects; the objects are its **elements** or members. We write `a ∈ A` when a belongs to A and `a ∉ A` when it does not.

**Key facts**
1. Sets are named with capital letters; elements are listed inside braces `{ }`.
2. **Roster (tabular) form:** list the elements, separated by commas, each once, order irrelevant. Example: A = {a, e, i, o, u}.
3. **Set-builder form:** describe a common property. Example: A = {x : x is a vowel of the English alphabet}. Read ":" as "such that".
4. Standard sets: N = natural numbers {1, 2, 3, ...}; W = whole numbers {0, 1, 2, ...}; Z = integers; Q = rational numbers; R = real numbers; Z+ = positive integers.
5. Relation among them: N ⊂ W ⊂ Z ⊂ Q ⊂ R.

**Rules**
- "Well-defined" means we can decide for every object whether it is in the set. "The collection of tall boys" is not a set; "boys taller than 170 cm" is.
- Repetition and order do not change a set: {1, 2, 2, 3} = {3, 1, 2}.

**Worked example.** Write A = {x : x = 2n, n ∈ N, n ≤ 4} in roster form. For n = 1, 2, 3, 4: x = 2, 4, 6, 8. So A = {2, 4, 6, 8}. Conversely, {1, 4, 9, 16, 25} = {x : x = n^2, n ∈ N, n ≤ 5}.

**Common errors**
- Writing a repeated element twice and then counting it twice.
- Using "(" instead of "{" for sets; round brackets mean ordered pairs.
- Treating "good students" as a set; it is not well-defined.

> **🧠 Mnemonic — chain of number sets**
> **"Natural Whales Zip Quietly to the Region"** (N, W, Z, Q, R)
> N — Natural numbers
> W — Whole numbers (adds 0)
> Z — Integers (adds negatives; Z from German Zahlen)
> Q — Rational numbers (adds fractions; Q for quotient)
> R — Real numbers (adds irrationals)
> *Why it sticks:* each word is bigger than the last, like each set swallowing the one before it.

### 1.2 The empty set

**Definition.** The **empty set** (null or void set) is the set with no elements. It is written ∅ or { }.

**Key facts**
1. n(∅) = 0, where n(A) is the number of elements of A.
2. ∅ is a subset of every set.
3. ∅ is unique: any two empty sets are equal.
4. {0} and {∅} are NOT empty: each has one element.

**Rules**
- To show a set is empty, show its defining condition is impossible.

**Worked example.** Show that A = {x : x ∈ N, 3 < x < 4} is empty. No natural number lies strictly between 3 and 4, so A has no elements and A = ∅. Likewise {x : x^2 = -1, x ∈ R} = ∅ because a square of a real number is never negative.

**Common errors**
- Writing ∅ = {0} or ∅ = {∅}.
- Saying n(∅) = 1.

### 1.3 Finite and infinite sets

**Definition.** A set is **finite** if the counting of its elements comes to an end; the number of elements is its **cardinal number** n(A). A set that is not finite is **infinite**.

**Key facts**
1. ∅ is finite with n = 0.
2. N, Z, Q, R and the set of points on a line are infinite.
3. A finite set with n elements has 2^n subsets; the **power set** P(A) is the set of all subsets of A.
4. If A is finite then n(P(A)) = 2^n(A).

**Rules**
- A subset of a finite set is finite; a superset of an infinite set is infinite.

**Worked example.** A = {2, 3, 5, 7}. Then n(A) = 4 and A is finite. P(A) has 2^4 = 16 elements. The set of even natural numbers {2, 4, 6, ...} is infinite because the listing never ends.

**Common errors**
- Calling a very large set such as the grains of sand on Earth "infinite"; it is finite.
- Forgetting that ∅ and A itself are both elements of P(A).

### 1.4 Equal sets

**Definition.** Two sets A and B are **equal** (A = B) if they have exactly the same elements; equivalently, A ⊂ B and B ⊂ A.

**Key facts**
1. Order and repetition do not matter.
2. **Equivalent sets** only need the same number of elements: n(A) = n(B). Equal sets are always equivalent but not conversely.
3. To prove A = B, prove each is a subset of the other.

**Rules**
- A = B if and only if every x in A is in B and every x in B is in A.

**Worked example.** A = {x : x^2 - 3x + 2 = 0} and B = {1, 2}. Factorise: (x - 1)(x - 2) = 0 gives x = 1 or 2. So A = {1, 2} = B. But {1, 2} and {5, 6} are only equivalent (both have 2 elements), not equal.

**Common errors**
- Mixing up "equal" and "equivalent".
- Thinking {1, 2, 3} and {1, 2, 3, 3} are different.

### 1.5 Subsets

**Definition.** A is a **subset** of B (A ⊂ B) if every element of A is also an element of B. If A ⊂ B and A ≠ B, then A is a **proper subset** of B.

**Key facts**
1. Every set is a subset of itself, and ∅ ⊂ A.
2. A set with n elements has 2^n subsets and 2^n - 1 proper subsets.
3. **Intervals** (subsets of R): open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. The length of each is b - a.
4. If A ⊂ B and B ⊂ C then A ⊂ C (transitive).

**Rules**
- The symbols ∈ (element of) and ⊂ (subset of) are different: 2 ∈ {1, 2} but {2} ⊂ {1, 2}.

**Worked example.** List all subsets of {a, b, c}. Size 0: ∅. Size 1: {a}, {b}, {c}. Size 2: {a, b}, {a, c}, {b, c}. Size 3: {a, b, c}. Total 1 + 3 + 3 + 1 = 8 = 2^3. Proper subsets: 8 - 1 = 7.

**Common errors**
- Writing 2 ⊂ {1, 2} (should be 2 ∈ ) or {2} ∈ {1, 2}.
- Forgetting ∅ when listing subsets.

### 1.6 Universal set

**Definition.** The **universal set** U is the set that contains all the objects under discussion in a given problem; every set considered is a subset of U.

**Key facts**
1. U depends on the context: for numbers it may be N, Z or R; for a class, all its students.
2. Complements and Venn diagrams are always taken with respect to U.
3. The same sets can have different universal sets in different problems.

**Rules**
- Always state U before taking a complement.

**Worked example.** For A = {1, 2, 3} and B = {2, 4, 6}, a suitable universal set is U = {1, 2, 3, 4, 5, 6}, since A ⊂ U and B ⊂ U. Any larger set such as N is also acceptable.

**Common errors**
- Taking the complement without knowing U, which gives different answers for different U.

### 1.7 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle representing U, so relations among sets are seen at a glance.

**Key facts**
1. Rectangle = U; circle = a set; overlap = common elements.
2. Disjoint sets are drawn as non-overlapping circles; A ⊂ B is a circle inside a circle.
3. Elements may be written inside the regions.
4. Two overlapping sets create four regions: only A, only B, both, and neither (inside U but outside both).

**Rules**
- Fill in the intersection first, then the "only" regions, then "neither".

**Worked example.** U = {1, 2, ..., 10}, A = {2, 4, 6, 8, 10}, B = {3, 6, 9}. Common element: 6 (in the overlap). Only A: {2, 4, 8, 10}. Only B: {3, 9}. Neither: {1, 5, 7}. Check: 4 + 1 + 2 + 3 = 10 elements.

**Common errors**
- Writing a common element in both "only" regions rather than the overlap.
- Forgetting the "neither" region.

### 1.8 Operations on sets

**Definition.** **Union** A ∪ B = {x : x ∈ A or x ∈ B}. **Intersection** A ∩ B = {x : x ∈ A and x ∈ B}. **Difference** A - B = {x : x ∈ A and x ∉ B}.

**Key facts**
1. A and B are **disjoint** if A ∩ B = ∅.
2. Laws: commutative (A ∪ B = B ∪ A); associative; idempotent (A ∪ A = A); identity (A ∪ ∅ = A, A ∩ U = A); distributive: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) and A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).
3. **De Morgan's laws:** (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'.
4. A - B, B - A and A ∩ B are mutually disjoint.

**Rules**
- n(A ∪ B) = n(A) + n(B) - n(A ∩ B).
- For three sets: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) - n(A ∩ B) - n(B ∩ C) - n(A ∩ C) + n(A ∩ B ∩ C).

**Worked example.** In a class of 40, 25 take tea, 20 take coffee, 10 take both. At least one: 25 + 20 - 10 = 35. Neither: 40 - 35 = 5. Only tea: 25 - 10 = 15.

**Common errors**
- Adding n(A) + n(B) and forgetting to subtract the overlap.
- Reading A - B as the same as B - A.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> B — Break the bar: the complement bar is split over each set
> S — Switch the sign: ∪ becomes ∩ and ∩ becomes ∪
> *Why it sticks:* picture snapping a bar over (A ∪ B); both pieces land on A and B and the joining symbol flips.

### 1.9 Complement of a set

**Definition.** The **complement** of A, written A' or A^c, is the set of elements of U that are not in A: A' = {x : x ∈ U and x ∉ A} = U - A.

**Key facts**
1. (A')' = A.
2. A ∪ A' = U and A ∩ A' = ∅.
3. U' = ∅ and ∅' = U.
4. A - B = A ∩ B'.
5. n(A') = n(U) - n(A).

**Rules**
- Complement laws above plus De Morgan's laws solve most proofs.

**Worked example.** U = {1, 2, 3, 4, 5, 6, 7, 8, 9}, A = {2, 4, 6, 8}. Then A' = {1, 3, 5, 7, 9}. Check n(A') = 9 - 4 = 5 and A ∪ A' = U.

**Common errors**
- Forgetting that A' changes if U changes.
- Writing A' ∩ A = U.

---

## Unit 2 — Relations and Functions

### 2.1 Cartesian product of sets

**Definition.** The **Cartesian product** of sets A and B is A × B = {(a, b) : a ∈ A, b ∈ B}, the set of all ordered pairs with first element from A and second from B.

**Key facts**
1. Ordered pairs: (a, b) = (c, d) if and only if a = c and b = d.
2. A × B ≠ B × A unless A = B (or one is empty).
3. If n(A) = p and n(B) = q then n(A × B) = pq.
4. A × ∅ = ∅.
5. A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).
6. R × R is the Cartesian plane.

**Rules**
- Pairs are ordered, so (1, 2) ≠ (2, 1).

**Worked example.** A = {1, 2}, B = {a, b, c}. A × B = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)}: 2 × 3 = 6 pairs. B × A has 6 pairs too, but (a, 1) is in B × A and not in A × B.

**Common errors**
- Treating A × B as multiplication of numbers.
- Missing a pair; list systematically by fixing the first element.

### 2.2 Relations

**Definition.** A **relation** R from A to B is any subset of A × B. If (a, b) ∈ R we write a R b; b is the image of a.

**Key facts**
1. **Domain** = set of all first elements; **co-domain** = B; **range** = set of second elements actually used.
2. Range ⊂ co-domain.
3. Number of relations from A to B = 2^(pq), where n(A) = p, n(B) = q.
4. A relation on A is a subset of A × A.
5. Arrow diagrams and roster form both display a relation.

**Rules**
- Any subset of A × B, including ∅ and A × B, is a relation.

**Worked example.** A = {1, 2, 3}, B = {1, 4, 9, 10}. R = {(a, b) : b = a^2}. Pairs: (1,1), (2,4), (3,9). Domain = {1, 2, 3}; range = {1, 4, 9}; co-domain = {1, 4, 9, 10}. 10 is in the co-domain but not in the range.

**Common errors**
- Writing the co-domain as the range.
- Counting relations as pq instead of 2^(pq).

### 2.3 Functions — domain, co-domain, range

**Definition.** A **function** f from A to B (f: A → B) is a relation in which every element of A has exactly one image in B. A is the **domain**, B the **co-domain**, and {f(x) : x ∈ A} the **range**.

**Key facts**
1. Two conditions: every element of A is used (nothing left out), and no element has two images.
2. If n(A) = p and n(B) = q, number of functions = q^p.
3. A **real function** has domain a subset of R and range a subset of R.
4. **Vertical line test:** every vertical line cuts the graph at most once.
5. Typical domain restrictions: denominator not zero; expression under an even root not negative; log argument positive.

**Rules**
- f(x) is the value at x; f is the rule. Equal functions have the same domain, co-domain and rule.

**Worked example.** Find domain and range of f(x) = sqrt(x - 2). Need x - 2 ≥ 0, so domain = [2, ∞). As x runs over [2, ∞), x - 2 runs over [0, ∞), so range = [0, ∞). For f(x) = 1/(x - 3): x ≠ 3, domain R - {3}.

**Common errors**
- Allowing a domain element with two images (e.g. a circle is not a function y of x).
- Ignoring domain restrictions when simplifying (x^2 - 1)/(x - 1) to x + 1: the original is undefined at x = 1.

### 2.4 Types of functions

**Definition.** Functions are classified by the pattern of their images: one-one, onto, many-one, and by their form: identity, constant, polynomial, rational, modulus, signum, greatest integer.

**Key facts**
1. **One-one (injective):** different elements have different images. **Onto (surjective):** range = co-domain. **Bijective:** both.
2. If n(A) = n(B) = n, the number of bijections is n!.
3. **Identity:** f(x) = x. **Constant:** f(x) = c, range {c}.
4. **Polynomial:** f(x) = a0 + a1 x + ... + an x^n. **Rational:** ratio of two polynomials, g(x)/h(x), h(x) ≠ 0.
5. **Modulus:** f(x) = |x| = x for x ≥ 0 and -x for x < 0; domain R, range [0, ∞).
6. **Signum:** f(x) = 1 if x > 0, 0 if x = 0, -1 if x < 0; range {-1, 0, 1}.
7. **Greatest integer:** f(x) = [x] = greatest integer ≤ x; so [2.7] = 2, [-1.3] = -2; range Z.

**Rules**
- Horizontal line test: if any horizontal line cuts the graph twice, f is not one-one.

**Worked example.** Is f: R → R, f(x) = 2x + 3 one-one and onto? One-one: 2x1 + 3 = 2x2 + 3 gives x1 = x2. Onto: for y in R, x = (y - 3)/2 is in R and f(x) = y. So f is bijective. By contrast f(x) = x^2 is not one-one since f(2) = f(-2) = 4.

**Common errors**
- Writing [-1.3] = -1 (should be -2).
- Saying a function is onto without checking the co-domain.

> **🧠 Mnemonic — special real functions**
> **"I Can Make Super Gifts"** (Identity, Constant, Modulus, Signum, Greatest integer)
> I — Identity f(x) = x
> C — Constant f(x) = c
> M — Modulus |x|
> S — Signum sgn(x) with values 1, 0, -1
> G — Greatest integer [x]
> *Why it sticks:* the sentence follows the order in which the textbook introduces them.

---

## Unit 3 — Trigonometric Functions

### 3.1 Angles and their measure

**Definition.** An **angle** is the amount of rotation of a ray about its initial point. Positive when anticlockwise, negative when clockwise. One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius.

**Key facts**
1. Sexagesimal system: 1 right angle = 90°; 1° = 60'; 1' = 60''.
2. Circular system: unit is the radian.
3. 2 pi radians = 360°, so pi radians = 180°.
4. 1 radian = 180/pi degrees, about 57°17'45''. 1° = pi/180 radians, about 0.01746 radian.
5. In a circle of radius r, arc length l = r × theta, where theta is in radians.
6. Area of a sector = (1/2) r^2 theta = (1/2) r l.

**Rules**
- Radians to degrees: multiply by 180/pi. Degrees to radians: multiply by pi/180.

**Worked example.** Convert 40°20' to radians. 20' = 20/60° = 1/3°, so angle = 40 1/3° = 121/3°. In radians: (121/3) × (pi/180) = 121 pi/540. Another: a pendulum of length 75 cm swings through an angle of 12°. theta = 12 × pi/180 = pi/15. Arc l = 75 × pi/15 = 5 pi cm, about 15.7 cm.

**Common errors**
- Using l = r theta with theta in degrees.
- Forgetting that the radian measure has no unit symbol.

### 3.2 Trigonometric functions

**Definition.** For a point P(x, y) on a circle of radius r at angle theta: sin theta = y/r, cos theta = x/r, tan theta = y/x; cosec theta = r/y, sec theta = r/x, cot theta = x/y (where defined).

**Key facts**
1. Unit circle (r = 1): cos theta = x, sin theta = y.
2. Identities: sin^2 theta + cos^2 theta = 1; 1 + tan^2 theta = sec^2 theta; 1 + cot^2 theta = cosec^2 theta.
3. Reciprocals: cosec = 1/sin, sec = 1/cos, cot = 1/tan; tan = sin/cos.
4. Domain and range: sin and cos have domain R and range [-1, 1]. tan is undefined at odd multiples of pi/2.
5. Periodicity: sin and cos repeat every 2 pi; tan repeats every pi.
6. sin(-x) = -sin x (odd); cos(-x) = cos x (even); tan(-x) = -tan x.
7. Sign by quadrant: I all positive; II only sin (and cosec); III only tan (and cot); IV only cos (and sec).
8. Standard values:

| theta | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

9. Reduction: sin(pi/2 - x) = cos x; sin(pi - x) = sin x; cos(pi - x) = -cos x; sin(pi + x) = -sin x; tan(pi + x) = tan x. Related-angle sign comes from the quadrant of the original function.

**Rules**
- To find a value for a large angle: reduce to a first-quadrant related angle, then attach the quadrant sign.

**Worked example.** Find sin 150° and cos 240°. 150° = 180° - 30°, in quadrant II where sin is positive: sin 150° = sin 30° = 1/2. 240° = 180° + 60°, quadrant III where cos is negative: cos 240° = -cos 60° = -1/2. Also, if sin x = 3/5 and x is in quadrant II: cos x = -sqrt(1 - 9/25) = -4/5, tan x = (3/5)/(-4/5) = -3/4.

**Common errors**
- Using the wrong sign for the quadrant.
- Taking cos x = +4/5 without checking the quadrant.
- Writing sin^2 x as sin x^2.

> **🧠 Mnemonic — signs of trigonometric ratios by quadrant**
> **"All Silver Tea Cups"** (A-S-T-C, anticlockwise from quadrant I)
> A — All six ratios positive in quadrant I
> S — Sin (and cosec) positive in quadrant II
> T — Tan (and cot) positive in quadrant III
> C — Cos (and sec) positive in quadrant IV
> *Why it sticks:* a tea set travels anticlockwise around the plane, one word per quadrant.

> **🧠 Mnemonic — sine values of 0°, 30°, 45°, 60°, 90°**
> **"Root 0, 1, 2, 3, 4 over 2"**
> sin 0° = sqrt(0)/2 = 0
> sin 30° = sqrt(1)/2 = 1/2
> sin 45° = sqrt(2)/2 = 1/sqrt2
> sin 60° = sqrt(3)/2
> sin 90° = sqrt(4)/2 = 1
> *Why it sticks:* the numbers under the root simply count 0 to 4; for cosine read the list backwards.

### 3.3 Trigonometric functions of sum and difference of two angles

**Definition.** The **compound-angle formulas** express sin, cos and tan of (A ± B) in terms of the ratios of A and B.

**Key facts**
1. sin(A + B) = sin A cos B + cos A sin B; sin(A - B) = sin A cos B - cos A sin B.
2. cos(A + B) = cos A cos B - sin A sin B; cos(A - B) = cos A cos B + sin A sin B.
3. tan(A + B) = (tan A + tan B)/(1 - tan A tan B); tan(A - B) = (tan A - tan B)/(1 + tan A tan B).
4. Multiple angles: sin 2A = 2 sin A cos A; cos 2A = cos^2 A - sin^2 A = 2cos^2 A - 1 = 1 - 2 sin^2 A; tan 2A = 2 tan A/(1 - tan^2 A).
5. Transformations: 2 sin A cos B = sin(A + B) + sin(A - B); 2 cos A cos B = cos(A + B) + cos(A - B); 2 sin A sin B = cos(A - B) - cos(A + B).
6. sin C + sin D = 2 sin((C + D)/2) cos((C - D)/2); cos C + cos D = 2 cos((C + D)/2) cos((C - D)/2).
7. Half-angle forms: sin^2 A = (1 - cos 2A)/2; cos^2 A = (1 + cos 2A)/2.

**Rules**
- For tan, the sign in the numerator matches the sign in (A ± B); the denominator has the opposite sign.

**Worked example.** Find sin 75°. 75° = 45° + 30°. sin 75° = sin 45° cos 30° + cos 45° sin 30° = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2). Numerically 2.732/2.828 = 0.966. Also cos 15° = cos(45° - 30°) = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2), the same, as expected since cos 15° = sin 75°.

**Common errors**
- Writing sin(A + B) = sin A + sin B.
- Wrong sign in cos(A ± B): it is opposite to the sign inside.
- Dropping the denominator sign switch in tan(A ± B).

> **🧠 Mnemonic — sin and cos addition formulas**
> **"Sin: sin-cos, cos-sin, same sign. Cos: cos-cos, sin-sin, opposite sign."**
> sin(A ± B) = sin A cos B ± cos A sin B (sign kept)
> cos(A ± B) = cos A cos B ∓ sin A sin B (sign flipped)
> *Why it sticks:* sine is "sociable" so it keeps the sign, cosine is "contrary" so it flips it.

---

## Unit 4 — Complex Numbers and Quadratic Equations

### 4.1 Complex numbers

**Definition.** A **complex number** is z = a + ib, where a and b are real and i = sqrt(-1), so i^2 = -1. a is the **real part** Re(z); b is the **imaginary part** Im(z).

**Key facts**
1. z is real if b = 0; purely imaginary if a = 0 and b ≠ 0.
2. Two complex numbers are equal if their real parts are equal and their imaginary parts are equal.
3. Powers of i repeat in a cycle of 4: i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1.
4. For integer n, i^n depends only on the remainder of n divided by 4.
5. sqrt(-a) = i sqrt(a) for a > 0; sqrt(a)sqrt(b) = sqrt(ab) holds only when at least one of a, b is non-negative.
6. Complex numbers cannot be ordered with < or >.

**Rules**
- i^(4k) = 1, i^(4k+1) = i, i^(4k+2) = -1, i^(4k+3) = -i.

**Worked example.** Find i^57 and i^-3. 57 = 4 × 14 + 1, so i^57 = i^1 = i. i^-3 = 1/i^3 = 1/(-i) = i/(-i × i) = i/1 = i. Check: i^-3 = i^(-4+1) = i. Also, find x, y if x + 2i = 3 + iy: equate parts, x = 3 and y = 2.

**Common errors**
- Writing sqrt(-2) × sqrt(-3) = sqrt(6); correct is i sqrt2 × i sqrt3 = -sqrt6.
- Using i^2 = 1.

> **🧠 Mnemonic — cycle of powers of i**
> **"I, Minus, Minus-I, One" — "i, -1, -i, 1"**
> i^1 = i
> i^2 = -1
> i^3 = -i
> i^4 = 1, then repeat
> *Why it sticks:* the four values rotate like the hands of a clock quarter-turn at a time (see Argand plane).

### 4.2 Algebra of complex numbers

**Definition.** For z1 = a + ib and z2 = c + id: addition, subtraction, multiplication and division are defined by treating i as a symbol with i^2 = -1.

**Key facts**
1. z1 + z2 = (a + c) + i(b + d); z1 - z2 = (a - c) + i(b - d).
2. z1 z2 = (ac - bd) + i(ad + bc).
3. Division: z1/z2 = z1 × conj(z2) / (c^2 + d^2) = [(ac + bd) + i(bc - ad)]/(c^2 + d^2).
4. Reciprocal: 1/z = conj(z)/|z|^2.
5. Addition and multiplication are commutative, associative and distributive; 0 + 0i is the additive identity, 1 + 0i the multiplicative identity.
6. Quadratic equation a x^2 + b x + c = 0 (a ≠ 0) has roots x = (-b ± sqrt(D))/(2a), D = b^2 - 4ac. If D < 0 the roots are complex: x = (-b ± i sqrt(-D))/(2a), a conjugate pair for real coefficients.
7. Sum of roots = -b/a; product of roots = c/a.

**Rules**
- To divide, multiply numerator and denominator by the conjugate of the denominator.

**Worked example.** Divide (2 + 3i) by (1 - 2i). Multiply by (1 + 2i)/(1 + 2i): numerator = (2 + 3i)(1 + 2i) = 2 + 4i + 3i + 6i^2 = 2 + 7i - 6 = -4 + 7i. Denominator = 1 + 4 = 5. Result = -4/5 + (7/5) i. Quadratic: x^2 + x + 1 = 0 has D = 1 - 4 = -3, so x = (-1 ± i sqrt3)/2.

**Common errors**
- Not rationalising the denominator.
- Forgetting i^2 = -1 when multiplying, leaving a term in i^2.
- Using D with the wrong sign: D < 0 means no real roots.

### 4.3 Modulus and conjugate

**Definition.** The **modulus** of z = a + ib is |z| = sqrt(a^2 + b^2). The **conjugate** is conj(z) = a - ib.

**Key facts**
1. |z| ≥ 0, with |z| = 0 only for z = 0.
2. z × conj(z) = a^2 + b^2 = |z|^2.
3. |z1 z2| = |z1||z2|; |z1/z2| = |z1|/|z2|; |z1 + z2| ≤ |z1| + |z2| (triangle inequality).
4. conj(z1 ± z2) = conj(z1) ± conj(z2); conj(z1 z2) = conj(z1) conj(z2); conj(conj z) = z.
5. z + conj(z) = 2 Re(z); z - conj(z) = 2i Im(z).
6. z is real if and only if z = conj(z).

**Rules**
- |z| is the distance of z from the origin on the Argand plane.

**Worked example.** z = 3 - 4i. |z| = sqrt(9 + 16) = 5. conj(z) = 3 + 4i. z × conj(z) = 9 + 16 = 25 = |z|^2. Also |(1 + i)(2 - i)| = |1 + i||2 - i| = sqrt2 × sqrt5 = sqrt10.

**Common errors**
- Writing |z| = a + b or sqrt(a^2 - b^2).
- Including the i in the modulus: |3 + 4i| = sqrt(3^2 + (4)^2), not sqrt(9 + 16i^2).

### 4.4 Argand plane and polar representation

**Definition.** The **Argand plane** represents z = a + ib as the point (a, b); the x-axis is the real axis and the y-axis the imaginary axis. The **polar form** is z = r(cos theta + i sin theta), where r = |z| and theta = arg(z) is the angle from the positive real axis.

**Key facts**
1. a = r cos theta, b = r sin theta; r = sqrt(a^2 + b^2); tan theta = b/a.
2. **Principal argument:** the value of theta with -pi < theta ≤ pi. General argument = principal + 2 n pi.
3. The conjugate is the mirror image of z in the real axis; -z is the reflection through the origin.
4. Multiplication by i rotates z by 90° anticlockwise about the origin.
5. Product: |z1 z2| = r1 r2 and arg adds; quotient: moduli divide, args subtract.

**Rules**
- Find the quadrant of (a, b) first; then theta = alpha (quadrant I), pi - alpha (II), -(pi - alpha) (III), -alpha (IV), where alpha = tan^-1 |b/a|.

**Worked example.** Write z = 1 + i sqrt3 in polar form. r = sqrt(1 + 3) = 2. alpha = tan^-1 (sqrt3/1) = 60° = pi/3. Quadrant I, so theta = pi/3. z = 2(cos pi/3 + i sin pi/3). For -1 + i: r = sqrt2; alpha = pi/4; quadrant II so theta = pi - pi/4 = 3 pi/4.

**Common errors**
- Using tan^-1 (b/a) directly, which fails for quadrants II and III.
- Writing r negative.

---

## Unit 5 — Linear Inequalities

### 5.1 Inequalities

**Definition.** An **inequality** compares two expressions with <, >, ≤ or ≥. A **linear inequality** involves a polynomial of degree one, e.g. ax + b < 0.

**Key facts**
1. Numerical inequalities, e.g. 3 < 5; literal inequalities contain variables.
2. **Strict** (<, >) excludes equality; **slack** (≤, ≥) includes it.
3. Solution set: all values that make it true. An inequality in one variable has a solution that is an interval or union of intervals.
4. Inequality in two variables, e.g. ax + by ≤ c, has a half-plane as solution.

**Rules**
- Adding or subtracting the same number on both sides keeps the sign.
- Multiplying or dividing by a positive number keeps the sign.
- Multiplying or dividing by a negative number reverses the sign.
- Two sides can be reciprocated only when both are of the same sign, and then the sign reverses.

**Worked example.** Solve -3x + 5 < 14. Subtract 5: -3x < 9. Divide by -3 and flip: x > -3. Solution (-3, ∞). Check x = 0: 0 + 5 = 5 < 14, true.

**Common errors**
- Failing to reverse the sign when dividing by a negative.
- Multiplying both sides by an expression whose sign is unknown.

> **🧠 Mnemonic — rules for transforming inequalities**
> **"Negative Flips"** — N for negative multiplier or divisor, F for flip
> Add or subtract any number: sign stays
> Multiply or divide by a positive number: sign stays
> Multiply or divide by a negative number: sign FLIPS
> *Why it sticks:* a negative sign turns the whole number line around like a mirror, so the "bigger" side swaps.

### 5.2 Algebraic solution of linear inequalities in one variable and their graphical representation

**Definition.** To **solve** a linear inequality in one variable is to isolate the variable by the rules above; its **graphical representation** shows the solution on the number line.

**Key facts**
1. On the number line, an open circle (○) marks a strict inequality, a filled circle (●) marks ≤ or ≥.
2. Intervals: x > a is (a, ∞); x ≤ a is (-∞, a]; a < x ≤ b is (a, b].
3. For a system, find the solution of each and take the intersection (the common part).
4. For two variables, draw the boundary line ax + by = c: dashed for strict, solid for ≤ or ≥; test the origin (0, 0) to decide which side to shade.
5. |x| < a means -a < x < a; |x| > a means x < -a or x > a (a > 0).

**Rules**
- N means natural or integer domain restricts the solution to those numbers only.

**Worked example.** Solve 3x - 2 ≥ x + 4 and x + 5 < 3x + 1 together. First: 2x ≥ 6, x ≥ 3. Second: 4 < 2x, x > 2. Intersection: x ≥ 3, interval [3, ∞). Two-variable: shade 2x + y ≤ 4: line 2x + y = 4 solid; origin gives 0 ≤ 4 true, so shade the side containing the origin. If x must be a natural number, the first inequality 3x - 2 ≥ x + 4 gives x ∈ {3, 4, 5, ...}.

**Common errors**
- Shading the wrong side; always test a point.
- Using a solid line for a strict inequality.
- Taking the union instead of the intersection for a system.

---

## Unit 6 — Permutations and Combinations

### 6.1 Fundamental principle of counting

**Definition.** The **fundamental principle of counting** has two parts. **Multiplication principle:** if one event can occur in m ways and, after it, a second can occur in n ways, the two together occur in m × n ways. **Addition principle:** if two events are mutually exclusive and occur in m and n ways, then either occurs in m + n ways.

**Key facts**
1. Multiplication applies to "and" (tasks done one after another); addition applies to "or" (alternatives).
2. It extends to any number of stages.
3. **Factorial:** n! = n(n - 1)(n - 2) ... 3 × 2 × 1, with 0! = 1 and n! = n (n - 1)!.
4. Constraints (first digit non-zero, specific position fixed) are filled first.

**Rules**
- Fill the restricted places first, then the free ones.

**Worked example.** How many 3-digit numbers can be formed from 1, 2, 3, 4, 5 with repetition allowed? Each of the three places has 5 choices: 5 × 5 × 5 = 125. Without repetition: 5 × 4 × 3 = 60. Even numbers without repetition: units place must be 2 or 4 (2 ways), then 4 × 3 for the rest = 2 × 4 × 3 = 24.

**Common errors**
- Adding where the stages are sequential (should multiply).
- Starting with the free places before the restricted one.
- Taking 0! = 0.

### 6.2 Permutations

**Definition.** A **permutation** is an arrangement of objects in a definite order. P(n, r) is the number of arrangements of r objects chosen from n distinct objects.

**Key facts**
1. P(n, r) = n!/(n - r)! for 0 ≤ r ≤ n; P(n, n) = n!; P(n, 1) = n; P(n, 0) = 1.
2. With repetition allowed, the number of r-letter arrangements from n objects is n^r.
3. With identical objects: n objects of which p alike of one kind, q alike of a second, r alike of a third: n!/(p! q! r!).
4. Arrangements with a given set always together: treat the set as one block, then multiply by the arrangements inside the block.
5. Arrangements with two specified objects never together = total - together.

**Rules**
- P(n, r) is used when order matters: positions, ranks, words, numbers.

**Worked example.** (a) P(8, 3) = 8!/5! = 8 × 7 × 6 = 336. (b) Arrangements of MISSISSIPPI: 11 letters with I × 4, S × 4, P × 2, M × 1: 11!/(4! 4! 2!) = 39916800/(24 × 24 × 2) = 39916800/1152 = 34650. (c) Arrangements of the word APPLE: 5!/2! = 60.

**Common errors**
- Applying n! without dividing for identical letters.
- Using permutations when the question is about selection.
- Treating "together" blocks as a single object but forgetting the internal arrangement.

> **🧠 Mnemonic — permutation versus combination**
> **"Permutation = Position, Combination = Committee"**
> P — Permutation: Position matters (order counts)
> C — Combination: Committee (only who is chosen counts)
> *Why it sticks:* a queue or a password cares who stands where; a committee cares only who is in.

### 6.3 Combinations

**Definition.** A **combination** is a selection of objects without regard to order. C(n, r) is the number of selections of r objects from n distinct objects.

**Key facts**
1. C(n, r) = n!/[r!(n - r)!] = P(n, r)/r!.
2. C(n, r) = C(n, n - r); C(n, 0) = C(n, n) = 1; C(n, 1) = n.
3. If C(n, a) = C(n, b) then a = b or a + b = n.
4. Pascal's rule: C(n, r) + C(n, r - 1) = C(n + 1, r).
5. Total selections of any number from n distinct objects: 2^n (including none) or 2^n - 1 (at least one).
6. Selections with conditions: multiply the selections for each group, e.g. C(m, a) × C(n, b).

**Rules**
- Choose r to be the smaller of r and n - r to reduce arithmetic.

**Worked example.** A committee of 3 women and 2 men from 6 women and 5 men. C(6, 3) = 20 and C(5, 2) = 10. Total = 20 × 10 = 200. For C(10, 8) use C(10, 2) = 10 × 9/2 = 45. Check Pascal: C(5, 2) + C(5, 1) = 10 + 5 = 15 = C(6, 2) = 6 × 5/2 = 15.

**Common errors**
- Multiplying P(n, r) by r! instead of dividing.
- Adding the group selections rather than multiplying.
- Treating "at least one" as the total count 2^n.

---

## Unit 7 — Binomial Theorem

### 7.1 Binomial theorem for positive integral indices

**Definition.** For any positive integer n: (a + b)^n = C(n,0) a^n + C(n,1) a^(n-1) b + C(n,2) a^(n-2) b^2 + ... + C(n,n) b^n.

**Key facts**
1. The expansion has n + 1 terms.
2. The powers of a fall from n to 0 while the powers of b rise from 0 to n, so every term has total degree n.
3. The coefficients C(n, r) are binomial coefficients; they are symmetric: C(n, r) = C(n, n - r).
4. (a - b)^n has alternating signs: the term with b^r carries (-1)^r.
5. **Pascal's triangle** gives the coefficients: row n lists C(n, 0) ... C(n, n), each entry the sum of the two above it. Rows 0 to 5: 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 / 1 5 10 10 5 1.
6. Sum of coefficients: C(n,0) + C(n,1) + ... + C(n,n) = 2^n (put a = b = 1). Sum of even-place coefficients = sum of odd-place coefficients = 2^(n-1).

**Rules**
- For (1 + x)^n = 1 + C(n,1) x + C(n,2) x^2 + ... + x^n.

**Worked example.** Expand (2x - 3)^4. Using coefficients 1, 4, 6, 4, 1: (2x)^4 - 4(2x)^3(3) + 6(2x)^2(9) - 4(2x)(27) + 81 = 16x^4 - 96x^3 + 216x^2 - 216x + 81. Check at x = 1: (2 - 3)^4 = 1 and 16 - 96 + 216 - 216 + 81 = 1. ✓

**Common errors**
- Forgetting to raise the coefficient of x (the 2 in 2x) to the power.
- Missing the alternating signs in (a - b)^n.
- Using n terms instead of n + 1.

### 7.2 General and middle terms

**Definition.** The **general term** of (a + b)^n is T(r+1) = C(n, r) a^(n-r) b^r, for r = 0, 1, ..., n. The **middle term(s)** are the central term(s) of the expansion.

**Key facts**
1. If n is even there are n + 1 (odd number of) terms and one middle term: the (n/2 + 1)th.
2. If n is odd there are two middle terms: the ((n+1)/2)th and ((n+3)/2)th.
3. The term independent of x is found by setting the power of x to 0 in the general term.
4. Ratio of consecutive terms: T(r+2)/T(r+1) = [(n - r)/(r + 1)] × (b/a).
5. The coefficient of x^k is found by equating the exponent of x in T(r+1) to k and solving for r.
6. Numerical approximations: (1 + x)^n is approximately 1 + nx for small x.

**Rules**
- The (r + 1)th term from the beginning is the (n - r + 1)th term from the end.

**Worked example.** Find the term independent of x in (x + 1/x)^6. T(r+1) = C(6, r) x^(6-r) (1/x)^r = C(6, r) x^(6-2r). Set 6 - 2r = 0, so r = 3. Term = C(6, 3) = 20. Middle term: n = 6 even, so the (6/2 + 1) = 4th term, the same T(4) = 20. For (x + y)^7, middle terms are 4th and 5th.

**Common errors**
- Using r as the term number instead of r + 1.
- Mistaking the number of middle terms for even/odd n.
- Losing the powers of a coefficient attached to x or b.

> **🧠 Mnemonic — which are the middle terms**
> **"Even One, Odd Two"**
> E — Even n: one middle term, the (n/2 + 1)th
> O — Odd n: two middle terms, the ((n+1)/2)th and ((n+3)/2)th
> *Why it sticks:* an even n gives an odd count (n + 1) of terms, which has a single centre, and vice versa.

---

## Unit 8 — Sequences and Series

### 8.1 Sequences

**Definition.** A **sequence** is a function whose domain is N (or its subset): an ordered list a1, a2, a3, ... The nth term is a_n. A sequence is **finite** or **infinite**.

**Key facts**
1. A sequence may be given by a formula for a_n or by a recurrence such as a_1 = 1, a_(n+1) = a_n + 2.
2. **Arithmetic progression (A.P.):** each term minus the previous is a constant d. a_n = a + (n - 1)d, where a is the first term.
3. Sum of first n terms of an A.P.: S_n = (n/2)[2a + (n - 1)d] = (n/2)(a + l), l the last term.
4. Arithmetic mean of a and b: (a + b)/2; three terms a - d, a, a + d are convenient for an A.P.
5. If a, b, c are in A.P., then 2b = a + c.
6. Fibonacci sequence: 1, 1, 2, 3, 5, 8, ... with a_(n+1) = a_n + a_(n-1).

**Rules**
- To test an A.P., check that a_(n+1) - a_n is the same for all n.

**Worked example.** Find the 20th term and the sum of the first 20 terms of 3, 7, 11, ... Here a = 3, d = 4. a_20 = 3 + 19 × 4 = 79. S_20 = (20/2)(3 + 79) = 10 × 82 = 820. Check with the formula (n/2)[2a + (n - 1)d] = 10 × (6 + 76) = 820. ✓

**Common errors**
- Using a + nd for the nth term.
- Confusing a_n with S_n.

### 8.2 Series

**Definition.** A **series** is the sum of the terms of a sequence, a1 + a2 + ... + an. The sigma notation is the sum of a_k for k = 1 to n.

**Key facts**
1. Sum of first n natural numbers: 1 + 2 + ... + n = n(n + 1)/2.
2. Sum of squares: 1^2 + 2^2 + ... + n^2 = n(n + 1)(2n + 1)/6.
3. Sum of cubes: 1^3 + 2^3 + ... + n^3 = [n(n + 1)/2]^2.
4. Sum of first n odd numbers = n^2; of first n even numbers = n(n + 1).
5. a_n = S_n - S_(n-1) for n ≥ 2.
6. Sigma is linear: sum(c a_k) = c sum(a_k).

**Rules**
- To sum a series like 1 × 2 + 2 × 3 + ..., write the general term k(k + 1) = k^2 + k and sum each part.

**Worked example.** Sum 1 × 2 + 2 × 3 + ... + 10 × 11. General term k(k + 1) = k^2 + k. Sum of squares to 10 = 10 × 11 × 21/6 = 385. Sum of k to 10 = 10 × 11/2 = 55. Total = 385 + 55 = 440.

**Common errors**
- Writing the sum of cubes as n(n + 1)/2 without squaring.
- Forgetting the differing starting index for sums.

> **🧠 Mnemonic — sums of natural numbers, squares, cubes**
> **"Half, Sixth, Square of Half"**
> Half — n(n + 1)/2
> Sixth — n(n + 1)(2n + 1)/6
> Square of half — [n(n + 1)/2]^2
> *Why it sticks:* the denominators are 2, 6 and the square of the first; the cube sum is the first sum squared.

### 8.3 Geometric progression

**Definition.** A **geometric progression (G.P.)** is a sequence in which each term after the first is the previous term multiplied by a fixed non-zero number r, the **common ratio**.

**Key facts**
1. a_n = a r^(n-1), where a is the first term.
2. Sum of first n terms: S_n = a(r^n - 1)/(r - 1) if r > 1 (or r ≠ 1), and S_n = a(1 - r^n)/(1 - r) if r < 1. For r = 1, S_n = na.
3. Sum to infinity, if |r| < 1: S = a/(1 - r).
4. If a, b, c are in G.P., b^2 = ac; the geometric mean of a and b is G = sqrt(ab) (for positive a, b).
5. To insert n geometric means between a and b: the common ratio is r = (b/a)^(1/(n+1)), and the means are a r, a r^2, ..., a r^n.
6. Three terms in G.P.: a/r, a, ar.

**Rules**
- Common ratio r = a_(n+1)/a_n; test that it is constant.

**Worked example.** G.P. 2, 6, 18, ...: a = 2, r = 3. a_6 = 2 × 3^5 = 486. S_6 = 2(3^6 - 1)/(3 - 1) = 3^6 - 1 = 728. Infinite: 8 + 4 + 2 + ... has a = 8, r = 1/2, S = 8/(1 - 1/2) = 16.

**Common errors**
- Using the infinite-sum formula when |r| ≥ 1.
- Writing a_n = a r^n.
- Using the sign convention of the finite-sum formula incorrectly when r < 1.

> **🧠 Mnemonic — A.P. versus G.P.**
> **"A adds, G grows by times"**
> A — Arithmetic: add the same d each step, a_n = a + (n - 1)d
> G — Geometric: multiply by the same r each step, a_n = a r^(n - 1)
> *Why it sticks:* the "d" is a difference and the "r" is a ratio; the letters sit in the formula names.

### 8.4 Relationship between A.M. and G.M.

**Definition.** For two positive numbers a and b, **A.M.** = (a + b)/2 and **G.M.** = sqrt(ab).

**Key facts**
1. A.M. ≥ G.M., with equality if and only if a = b.
2. Proof: (a + b)/2 - sqrt(ab) = (sqrt a - sqrt b)^2/2 ≥ 0.
3. For positive a and b, (A.M.)(H.M.) = (G.M.)^2 with H.M. = 2ab/(a + b), so A.M. ≥ G.M. ≥ H.M. (the harmonic mean is a side note, not a listed sub-topic).
4. For a given sum, the product is maximum when the numbers are equal; for a given product the sum is minimum when they are equal.
5. The A.M. of a and b is the single arithmetic mean inserted between them: A = (a + b)/2.

**Rules**
- For n positive numbers, A.M. ≥ G.M. holds in general; use it for maxima and minima.

**Worked example.** a = 4, b = 9: A.M. = 13/2 = 6.5; G.M. = sqrt(36) = 6. So A.M. > G.M. For a = b = 5: A.M. = 5, G.M. = 5, equal. Minimum of x + 1/x for x > 0: A.M. ≥ G.M. gives (x + 1/x)/2 ≥ sqrt(1) = 1, so x + 1/x ≥ 2, with minimum 2 at x = 1.

**Common errors**
- Applying A.M. ≥ G.M. to negative numbers.
- Writing A.M. ≤ G.M.

---

## Unit 9 — Straight Lines

### 9.1 Slope of a line

**Definition.** The **slope** (gradient) of a non-vertical line is m = tan theta, where theta is the angle the line makes with the positive x-axis, measured anticlockwise.

**Key facts**
1. For points (x1, y1), (x2, y2) with x1 ≠ x2: m = (y2 - y1)/(x2 - x1).
2. The slope of the x-axis (or any horizontal line) is 0; of a vertical line it is not defined.
3. Parallel lines: m1 = m2. Perpendicular lines: m1 m2 = -1.
4. Angle between two lines: tan theta = |(m2 - m1)/(1 + m1 m2)|.
5. Three points are collinear if the slopes of AB and BC are equal.
6. For a line a x + b y + c = 0 the slope is -a/b.

**Rules**
- 0 < theta < 90° gives m > 0; 90° < theta < 180° gives m < 0.

**Worked example.** Slope of the line through (2, 3) and (6, 11): m = (11 - 3)/(6 - 2) = 8/4 = 2, so theta = tan^-1 2. A line perpendicular to it has slope -1/2. The angle between lines of slopes 2 and 3: tan theta = |(3 - 2)/(1 + 6)| = 1/7.

**Common errors**
- Swapping the order of subtraction in numerator and denominator.
- Saying a vertical line has slope 0.

### 9.2 Various forms of the equation of a line

**Definition.** A line can be written in several standard forms depending on the data given.

**Key facts**
1. Horizontal line through (0, b): y = b. Vertical line through (a, 0): x = a.
2. **Point-slope form:** y - y1 = m(x - x1).
3. **Two-point form:** y - y1 = [(y2 - y1)/(x2 - x1)](x - x1).
4. **Slope-intercept form:** y = m x + c, where c is the y-intercept.
5. **Intercept form:** x/a + y/b = 1, with x-intercept a and y-intercept b.
6. **Normal (perpendicular) form:** x cos w + y sin w = p, where p > 0 is the length of the perpendicular from the origin and w the angle it makes with the positive x-axis.
7. **General form:** A x + B y + C = 0, with A and B not both 0. Convert to slope-intercept: y = (-A/B)x - C/B; to intercept form: x/(-C/A) + y/(-C/B) = 1.
8. Equation of a line parallel to A x + B y + C = 0 is A x + B y + k = 0; perpendicular to it is B x - A y + k = 0.

**Rules**
- To go to normal form, divide by sqrt(A^2 + B^2) and arrange the constant on the right to be positive.

**Worked example.** Line through (1, 2) and (3, 8): m = 6/2 = 3. Point-slope: y - 2 = 3(x - 1), giving y = 3x - 1, or 3x - y - 1 = 0. Intercepts: x-intercept 1/3, y-intercept -1. Normal form of x + y - 2 = 0: divide by sqrt2: x/sqrt2 + y/sqrt2 = sqrt2, which gives cos w = sin w = 1/sqrt2, w = 45°, p = sqrt2.

**Common errors**
- Using the intercept form for lines through the origin or parallel to an axis.
- A negative p in normal form: move the sign into the angle.

> **🧠 Mnemonic — forms of a line**
> **"Some Pigeons Take Interesting Nuts Gently"** (Slope-intercept, Point-slope, Two-point, Intercept, Normal, General)
> S — Slope-intercept: y = mx + c
> P — Point-slope: y - y1 = m(x - x1)
> T — Two-point form
> I — Intercept form: x/a + y/b = 1
> N — Normal form: x cos w + y sin w = p
> G — General form: Ax + By + C = 0
> *Why it sticks:* the order goes from the simplest (slope and one number) to the most general.

### 9.3 Distance of a point from a line

**Definition.** The **distance** of the point (x1, y1) from the line A x + B y + C = 0 is the length of the perpendicular from the point to the line.

**Key facts**
1. d = |A x1 + B y1 + C| / sqrt(A^2 + B^2).
2. Distance between parallel lines A x + B y + C1 = 0 and A x + B y + C2 = 0: d = |C1 - C2| / sqrt(A^2 + B^2) (with the same coefficients of x and y).
3. The two points are on the same side of the line if A x + B y + C has the same sign for both.
4. The distance from the origin to the line is |C|/sqrt(A^2 + B^2).

**Rules**
- First write both lines so that A and B are identical before using the parallel-lines formula.

**Worked example.** Distance of (3, -2) from 4x + 3y - 5 = 0: numerator |12 - 6 - 5| = 1; denominator sqrt(16 + 9) = 5. So d = 1/5. Parallel lines 3x + 4y - 6 = 0 and 6x + 8y + 7 = 0: rewrite the second as 3x + 4y + 7/2 = 0. d = |-6 - 7/2| / 5 = (19/2)/5 = 19/10 = 1.9.

**Common errors**
- Omitting the modulus (giving a negative distance).
- Using the parallel-lines formula when coefficients are not matched.

---

## Unit 10 — Conic Sections

### 10.1 Sections of a cone

**Definition.** **Conic sections** (conics) are the curves obtained by cutting a double-napped right circular cone with a plane. The fixed line is the axis, the fixed point the vertex, and the lines on the cone are generators.

**Key facts**
1. Plane perpendicular to the axis (not through the vertex): **circle**.
2. Plane parallel to a generator: **parabola**.
3. Plane meeting only one nappe, tilted more than a parallel plane to a generator: **ellipse**.
4. Plane cutting both nappes: **hyperbola**.
5. Through the vertex: degenerate cases: a point, a straight line, or a pair of intersecting lines.
6. Focus-directrix definition: the locus of a point whose distance from a fixed point (focus) is e times its distance from a fixed line (directrix). e < 1 ellipse; e = 1 parabola; e > 1 hyperbola; e = 0 circle.

**Rules**
- Every conic is a second-degree equation in x and y.

**Worked example.** A plane cuts a cone so that it is parallel to a generator and does not pass through the vertex. The section is a parabola. If the same plane is tilted to cut both nappes, it gives a hyperbola.

**Common errors**
- Treating the degenerate sections (point, line pair) as ordinary conics.

> **🧠 Mnemonic — eccentricity of the four conics**
> **"Cats Eat Paneer Happily"** (0, less than 1, 1, greater than 1)
> C — Circle: e = 0
> E — Ellipse: e < 1
> P — Parabola: e = 1
> H — Hyperbola: e > 1
> *Why it sticks:* the initials C-E-P-H climb in order of eccentricity.

### 10.2 Circle

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (radius r) from a fixed point (centre).

**Key facts**
1. Centre (h, k), radius r: (x - h)^2 + (y - k)^2 = r^2. Centre at the origin: x^2 + y^2 = r^2.
2. General form: x^2 + y^2 + 2gx + 2fy + c = 0, with centre (-g, -f) and radius sqrt(g^2 + f^2 - c) (real if g^2 + f^2 - c > 0).
3. Circle on the diameter with ends (x1, y1), (x2, y2): (x - x1)(x - x2) + (y - y1)(y - y2) = 0.
4. Point (x1, y1) lies outside, on or inside the circle according to whether x1^2 + y1^2 + 2g x1 + 2f y1 + c is positive, zero or negative.
5. Circumference = 2 pi r; area = pi r^2.

**Rules**
- Complete the square to read off centre and radius.

**Worked example.** Find the centre and radius of x^2 + y^2 - 6x + 4y - 12 = 0. Here 2g = -6 so g = -3; 2f = 4 so f = 2; c = -12. Centre = (-g, -f) = (3, -2). Radius = sqrt(9 + 4 + 12) = sqrt25 = 5.

**Common errors**
- Reading the centre as (g, f) instead of (-g, -f).
- Forgetting that the coefficients of x^2 and y^2 must be equal (and 1) before using g, f, c.

### 10.3 Parabola

**Definition.** A **parabola** is the set of all points in a plane equidistant from a fixed point (the **focus**) and a fixed line (the **directrix**) not through the focus.

**Key facts**
1. Standard form y^2 = 4ax (a > 0): vertex (0, 0); focus (a, 0); directrix x = -a; axis the x-axis; opens right.
2. y^2 = -4ax opens left (focus (-a, 0), directrix x = a). x^2 = 4ay opens up (focus (0, a), directrix y = -a). x^2 = -4ay opens down.
3. **Latus rectum:** chord through the focus perpendicular to the axis; length 4a; end points (a, ±2a) for y^2 = 4ax.
4. The curve is symmetric about its axis; e = 1.
5. Focal distance of (x1, y1) on y^2 = 4ax is x1 + a.

**Rules**
- The sign of the x^2 or y^2 term and which variable is squared tells the direction.

**Worked example.** y^2 = 12x. Compare with y^2 = 4ax: 4a = 12, a = 3. Focus (3, 0); directrix x = -3; latus rectum = 12; its endpoints (3, ±6) (since y^2 = 36). For x^2 = -8y: 4a = 8, a = 2; focus (0, -2); directrix y = 2.

**Common errors**
- Taking a = 12 instead of 4a = 12.
- Placing the directrix on the wrong side of the vertex.

### 10.4 Ellipse

**Definition.** An **ellipse** is the set of points in a plane the sum of whose distances from two fixed points (**foci**) is constant and greater than the distance between the foci.

**Key facts**
1. Standard form x^2/a^2 + y^2/b^2 = 1 with a > b: centre (0, 0); foci (±c, 0), c^2 = a^2 - b^2; vertices (±a, 0); major axis length 2a (on the x-axis); minor axis length 2b.
2. Eccentricity e = c/a (0 < e < 1); directrices x = ±a/e.
3. Latus rectum length = 2b^2/a.
4. If the larger denominator is under y^2, the major axis is the y-axis and foci are (0, ±c).
5. Sum of focal distances of any point = 2a.
6. When a = b the ellipse is a circle (c = 0, e = 0).

**Rules**
- Identify a^2 as the larger denominator; the foci lie along that axis.

**Worked example.** x^2/25 + y^2/9 = 1. a^2 = 25, b^2 = 9, a = 5, b = 3. c = sqrt(25 - 9) = 4. Foci (±4, 0); vertices (±5, 0); e = 4/5; major axis 10; minor axis 6; latus rectum = 2 × 9/5 = 18/5.

**Common errors**
- Using c^2 = a^2 + b^2 (that is the hyperbola).
- Writing a = 25 instead of a = 5: the denominator is a^2, so take the square root.

> **🧠 Mnemonic — c in ellipse versus hyperbola**
> **"Ellipse Eliminates, Hyperbola Helps"**
> E — Ellipse: c^2 = a^2 - b^2 (b^2 is taken away)
> H — Hyperbola: c^2 = a^2 + b^2 (b^2 is added)
> *Why it sticks:* the ellipse is the closed, smaller curve, so c is less than a; the hyperbola spreads outward, so c is greater than a.

### 10.5 Hyperbola

**Definition.** A **hyperbola** is the set of points in a plane the difference of whose distances from two fixed points (**foci**) is a constant.

**Key facts**
1. Standard form x^2/a^2 - y^2/b^2 = 1: centre (0, 0); foci (±c, 0), c^2 = a^2 + b^2; vertices (±a, 0).
2. **Transverse axis** length 2a (along the x-axis); **conjugate axis** length 2b.
3. Eccentricity e = c/a > 1; directrices x = ±a/e.
4. Latus rectum length = 2b^2/a.
5. y^2/a^2 - x^2/b^2 = 1 has foci (0, ±c) and transverse axis along the y-axis.
6. Rectangular (equilateral) hyperbola: a = b, so e = sqrt2.
7. Difference of focal distances of any point = 2a.

**Rules**
- The positive term decides the transverse axis.

**Worked example.** x^2/16 - y^2/9 = 1. a^2 = 16, b^2 = 9, a = 4, b = 3. c = sqrt(16 + 9) = 5. Foci (±5, 0); vertices (±4, 0); e = 5/4; transverse axis 8; conjugate axis 6; latus rectum = 2 × 9/4 = 9/2.

**Common errors**
- Choosing the larger denominator as a^2 (in a hyperbola a^2 is the one under the positive term).
- Using c^2 = a^2 - b^2.

---

## Unit 11 — Introduction to Three-Dimensional Geometry

### 11.1 Coordinate axes and coordinate planes in 3-D space

**Definition.** In 3-D space three mutually perpendicular lines through the origin O, the **x-axis, y-axis and z-axis**, form the coordinate axes. The three planes containing pairs of axes, the XY-, YZ- and ZX-planes, are the **coordinate planes**.

**Key facts**
1. The three planes divide space into **eight octants**.
2. Right-handed system: when the fingers curl from the positive x-axis to the positive y-axis, the thumb shows the positive z-axis.
3. Equations: XY-plane z = 0; YZ-plane x = 0; ZX-plane y = 0.
4. Equations of axes: x-axis is y = 0 and z = 0; y-axis is x = 0 and z = 0; z-axis is x = 0 and y = 0.
5. Octant signs (convention): I (+,+,+); II (-,+,+); III (-,-,+); IV (+,-,+); V (+,+,-); VI (-,+,-); VII (-,-,-); VIII (+,-,-).

**Rules**
- A plane parallel to the XY-plane at distance k is z = k.

**Worked example.** The point (-2, 3, 5) has x < 0, y > 0, z > 0, so it lies in octant II. A point with z = 0 lies in the XY-plane; (4, 0, 0) lies on the x-axis.

**Common errors**
- Confusing a plane with its normal axis: the XY-plane is z = 0, not x = 0.

> **🧠 Mnemonic — the eight octants**
> **"Quadrants on top, quadrants below"**
> I to IV — z positive, with (x, y) signs as in quadrants I to IV
> V to VIII — z negative, same (x, y) sign order as I to IV
> *Why it sticks:* octant V sits directly below octant I, VI below II, and so on.

### 11.2 Coordinates of a point in space

**Definition.** A point P in space has **coordinates (x, y, z)**: x, y, z are the signed perpendicular distances of P from the YZ-, ZX- and XY-planes respectively.

**Key facts**
1. Each point corresponds to exactly one ordered triple and conversely.
2. The feet of the perpendiculars on the axes give x, y, z; P is a vertex of a rectangular box with edges along the axes.
3. Coordinates of points on axes: (a, 0, 0), (0, b, 0), (0, 0, c).
4. Coordinates of points in the planes: XY-plane (x, y, 0); YZ-plane (0, y, z); ZX-plane (x, 0, z).
5. Reflection of (x, y, z) in the XY-plane is (x, y, -z); in the origin it is (-x, -y, -z).

**Rules**
- The missing letter of the plane's name is the coordinate that is zero.

**Worked example.** Find the foot of the perpendicular from P(3, 4, 5) to the XY-plane: (3, 4, 0). The image of P in the YZ-plane is (-3, 4, 5). The perpendicular distance of P from the ZX-plane is |y| = 4.

**Common errors**
- Using the distance from the axis when the distance from the plane is asked.
- Placing a point on the wrong octant.

### 11.3 Distance between two points

**Definition.** The **distance** between P(x1, y1, z1) and Q(x2, y2, z2) is the length of the segment PQ.

**Key facts**
1. PQ = sqrt[(x2 - x1)^2 + (y2 - y1)^2 + (z2 - z1)^2].
2. Distance of P(x, y, z) from the origin = sqrt(x^2 + y^2 + z^2).
3. Collinear test: three points A, B, C are collinear if the largest of the distances equals the sum of the other two.
4. Right-angled test: PQ^2 + QR^2 = PR^2.
5. Distances from the axes: from the x-axis sqrt(y^2 + z^2); from the y-axis sqrt(x^2 + z^2); from the z-axis sqrt(x^2 + y^2).

**Rules**
- The formula generalises the plane distance by adding the z term.

**Worked example.** Distance between A(1, 2, 3) and B(4, 6, 15): differences 3, 4, 12. AB^2 = 9 + 16 + 144 = 169, so AB = 13. Show (0, 7, -10), (1, 6, -6), (4, 9, -6) form an isosceles triangle: with P(0,7,-10), Q(1,6,-6), R(4,9,-6): PQ^2 = 1 + 1 + 16 = 18; QR^2 = 9 + 9 + 0 = 18; PR^2 = 16 + 4 + 16 = 36. Two sides equal sqrt18, and 18 + 18 = 36, so the triangle is also right angled.

**Common errors**
- Forgetting the z term.
- Omitting the square root.

---

## Unit 12 — Limits and Derivatives

### 12.1 Intuitive idea of derivatives

**Definition.** The **derivative** of a function at a point is the instantaneous rate of change of the function there: the limit of the average rate of change [f(x + h) - f(x)]/h as h tends to 0.

**Key facts**
1. Average rate over [x, x + h] = change in f divided by change in x.
2. Geometrically, the derivative is the slope of the tangent to the curve at the point; the average rate is the slope of the secant.
3. In motion, if s = f(t) then the derivative is the velocity.
4. The derivative need not exist everywhere, e.g. |x| at x = 0.

**Rules**
- f'(x) = lim (h → 0) [f(x + h) - f(x)]/h, when the limit exists.

**Worked example.** s = t^2. Average velocity from t = 2 to t = 3 = (9 - 4)/1 = 5. At t = 2, instantaneous velocity = lim [(2 + h)^2 - 4]/h = lim (4h + h^2)/h = lim (4 + h) = 4.

**Common errors**
- Treating average velocity as instantaneous velocity.
- Substituting h = 0 before cancelling the h.

### 12.2 Limits

**Definition.** The **limit** of f(x) as x tends to a is L (lim x→a f(x) = L) if f(x) gets as close to L as we please when x is close to a (x ≠ a). It exists if the left limit equals the right limit.

**Key facts**
1. Left-hand limit (x → a-) and right-hand limit (x → a+) must be equal.
2. Algebra of limits: lim (f ± g) = lim f ± lim g; lim (f g) = lim f × lim g; lim (f/g) = lim f / lim g (lim g ≠ 0); lim (c f) = c lim f.
3. For a polynomial p, lim x→a p(x) = p(a).
4. Standard limit: lim x→a (x^n - a^n)/(x - a) = n a^(n-1) (n rational).
5. Limits of the 0/0 form are evaluated by factorising or rationalising and cancelling.

**Rules**
- First try substitution; if you get 0/0, factorise or rationalise.

**Worked example.** lim x→3 (x^2 - 9)/(x - 3) = lim (x - 3)(x + 3)/(x - 3) = lim (x + 3) = 6. Via the standard result with n = 2, a = 3: 2 × 3 = 6. ✓ Another: lim x→1 (sqrt x - 1)/(x - 1) = 1/(sqrt x + 1) at x = 1 = 1/2.

**Common errors**
- Declaring the limit "does not exist" when the form is 0/0.
- Cancelling a term instead of a common factor.

### 12.3 Limits of trigonometric functions

**Definition.** Trigonometric limits are evaluated from the basic result lim x→0 (sin x)/x = 1, with x in radians.

**Key facts**
1. lim x→0 (sin x)/x = 1; lim x→0 (tan x)/x = 1.
2. lim x→0 cos x = 1; lim x→0 (1 - cos x)/x = 0.
3. lim x→0 (1 - cos x)/x^2 = 1/2.
4. lim x→0 (sin ax)/(bx) = a/b, lim x→0 (sin ax)/(sin bx) = a/b, lim x→0 (tan ax)/(bx) = a/b.
5. Squeeze: for 0 < x < pi/2, cos x < (sin x)/x < 1.
6. Substitution x - a = h reduces limits at a to limits at 0.

**Rules**
- Convert to the form (sin u)/u with the same u in numerator and denominator.

**Worked example.** lim x→0 (sin 3x)/(5x) = (3/5) × lim (sin 3x)/(3x) = (3/5) × 1 = 3/5. And lim (1 - cos x)/x^2: 1 - cos x = 2 sin^2(x/2), so the ratio = 2 sin^2(x/2)/x^2 = (1/2)[sin(x/2)/(x/2)]^2 → (1/2)(1) = 1/2.

**Common errors**
- Using degrees; the limit 1 holds only in radians.
- Cancelling "sin" as if it were a number.

### 12.4 Derivatives

**Definition.** The **derivative** of y = f(x) is f'(x) = dy/dx = lim h→0 [f(x + h) - f(x)]/h (first principle).

**Key facts**
1. Constants: d/dx(c) = 0. Power rule: d/dx(x^n) = n x^(n-1).
2. Sum: (u ± v)' = u' ± v'. Constant multiple: (c u)' = c u'.
3. Product: (uv)' = u'v + u v'. Quotient: (u/v)' = (u'v - u v')/v^2.
4. Trigonometric: (sin x)' = cos x; (cos x)' = -sin x; (tan x)' = sec^2 x; (cot x)' = -cosec^2 x; (sec x)' = sec x tan x; (cosec x)' = -cosec x cot x.
5. Differentiability implies continuity, but not conversely.

**Rules**
- A polynomial is differentiated term by term using the power rule.

**Worked example.** First principle for f(x) = x^2: [(x + h)^2 - x^2]/h = (2xh + h^2)/h = 2x + h → 2x. Product: d/dx(x^2 sin x) = 2x sin x + x^2 cos x. Quotient: d/dx[x/(x + 1)] = [1(x + 1) - x(1)]/(x + 1)^2 = 1/(x + 1)^2.

**Common errors**
- Differentiating a product as (u')(v').
- Reversing the numerator of the quotient rule.
- Forgetting the minus sign for cos, cot and cosec.

> **🧠 Mnemonic — derivatives of the six trigonometric functions**
> **"Co-functions go negative"**
> (sin x)' = cos x; (tan x)' = sec^2 x; (sec x)' = sec x tan x — no minus
> (cos x)' = -sin x; (cot x)' = -cosec^2 x; (cosec x)' = -cosec x cot x — minus (all start with "co")
> *Why it sticks:* every function whose name begins with "co" has a minus sign in its derivative.

---

## Unit 13 — Statistics

### 13.1 Measures of dispersion

**Definition.** **Measures of dispersion** show how far the observations of a data set are scattered about a central value. A measure of central tendency alone (mean, median) cannot show this.

**Key facts**
1. Main measures: range, quartile deviation, mean deviation, standard deviation (variance).
2. Absolute measures carry the units of the data. Relative measures are unit-free ratios, used to compare data sets.
3. A smaller dispersion means more consistency.
4. **Coefficient of variation (C.V.)** = (standard deviation / mean) × 100, used to compare variability of two series with different units or means.
5. The series with the smaller C.V. is more consistent.

**Rules**
- Compare two data sets on C.V., not on standard deviation, when their means differ.

**Worked example.** Series A: mean 50, S.D. 5, so C.V. = 5/50 × 100 = 10%. Series B: mean 20, S.D. 3, C.V. = 3/20 × 100 = 15%. A has the smaller C.V. (10% < 15%), so A is more consistent even though its S.D. is larger.

**Common errors**
- Choosing the series with the smaller S.D. as more consistent without comparing C.V.

### 13.2 Range

**Definition.** The **range** of a data set is the difference between the largest and smallest observations: Range = L - S.

**Key facts**
1. For a frequency distribution, range = highest value - lowest value of x, ignoring the frequencies.
2. For grouped data, range = upper limit of the highest class - lower limit of the lowest class.
3. Coefficient of range = (L - S)/(L + S).
4. It is quick, but depends only on the two extreme values.

**Rules**
- Range has the same unit as the data.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12. L = 13, S = 4. Range = 13 - 4 = 9. Coefficient of range = 9/(13 + 4) = 9/17 ≈ 0.53.

**Common errors**
- Adding the extremes instead of subtracting.
- Including a frequency in the calculation.

### 13.3 Mean deviation

**Definition.** The **mean deviation** about a point a is the arithmetic mean of the absolute values of the deviations of the observations from a. It is usually taken about the mean or the median.

**Key facts**
1. Ungrouped data (n items): M.D.(a) = sum |x_i - a| / n.
2. Discrete frequency distribution (N = sum f_i): M.D.(a) = sum f_i |x_i - a| / N.
3. Continuous distribution: use the class mark as x_i.
4. Mean deviation is least when taken about the median.
5. Relative measure: coefficient of M.D. = M.D./(mean or median).

**Rules**
- Take absolute values (modulus); signed deviations from the mean sum to zero.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12 (n = 8). Mean = 72/8 = 9. |deviations| = 3, 2, 1, 3, 4, 5, 1, 3; sum = 22. M.D. about mean = 22/8 = 2.75.

**Common errors**
- Not taking absolute values so that the sum becomes 0.
- Taking the median of an unsorted list.

### 13.4 Variance and standard deviation

**Definition.** The **variance** is the mean of the squared deviations from the mean: sigma^2 = sum (x_i - mean)^2 / n. The **standard deviation** sigma is its positive square root.

**Key facts**
1. Equivalent form: sigma^2 = (sum x_i^2)/n - (mean)^2.
2. Frequency distribution: sigma^2 = (1/N) sum f_i (x_i - mean)^2 = (sum f_i x_i^2)/N - (mean)^2.
3. Adding the same constant to every observation does not change sigma; multiplying every observation by k multiplies sigma by |k|.
4. Step-deviation shortcut: with d_i = x_i - A, sigma^2 = (sum f d^2)/N - (sum f d / N)^2.
5. S.D. has the same unit as the data; variance has the square of the unit.

**Rules**
- Compute the mean first, then the deviations, squares and their mean.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12. Mean = 9. Squared deviations: 9, 4, 1, 9, 16, 25, 1, 9; sum = 74. Variance = 74/8 = 9.25; S.D. = sqrt9.25 ≈ 3.04. Check: sum x^2 = 36 + 49 + 100 + 144 + 169 + 16 + 64 + 144 = 722; 722/8 - 81 = 90.25 - 81 = 9.25. ✓ C.V. = 3.04/9 × 100 ≈ 33.8%. Frequency data x = 3, 5, 7, 9 with f = 2, 3, 4, 1: N = 10; sum fx = 6 + 15 + 28 + 9 = 58; mean 5.8; sum fx^2 = 18 + 75 + 196 + 81 = 370; variance = 37 - 33.64 = 3.36; S.D. ≈ 1.83.

**Common errors**
- Forgetting the square root for S.D.
- Using (sum x)^2/n instead of n (mean)^2 in the shortcut.
- Taking a negative value of variance (it is never negative).

> **🧠 Mnemonic — variance shortcut**
> **"Mean of squares minus square of mean"**
> M — Mean of the squares: (sum x^2)/n
> S — minus the Square of the mean: (mean)^2
> *Why it sticks:* the words themselves spell the formula; square then average, versus average then square.

---

## Unit 14 — Probability

### 14.1 Random experiments and events

**Definition.** A **random experiment** is one whose outcome cannot be predicted in advance, though all possible outcomes are known. The set of all outcomes is the **sample space** S; an **event** is a subset of S.

**Key facts**
1. Outcome: one possible result. Examples: tossing a coin S = {H, T}; two coins S = {HH, HT, TH, TT}; one die S = {1,...,6}; two dice give 36 outcomes.
2. **Simple (elementary) event:** one outcome. **Compound event:** more than one.
3. **Impossible event:** the empty set; **sure event:** S.
4. **Complementary event** not-A: A' = S - A. Union A ∪ B (A or B); intersection A ∩ B (A and B); A - B (A but not B).
5. **Mutually exclusive** events: A ∩ B = ∅. **Exhaustive** events: A1 ∪ A2 ∪ ... = S.
6. Events are **equally likely** when none is preferred to another.

**Rules**
- Cards: 52 cards, 4 suits of 13, 12 face cards, 26 red and 26 black.

**Worked example.** Throw a die: A = "even number" = {2, 4, 6}; B = "number greater than 3" = {4, 5, 6}. A ∪ B = {2, 4, 5, 6}; A ∩ B = {4, 6}; A' = {1, 3, 5}; A - B = {2}. A and B are not mutually exclusive since A ∩ B ≠ ∅.

**Common errors**
- Writing the sample space of two dice with 12 outcomes instead of 36.
- Treating (H, T) and (T, H) as one outcome.

### 14.2 Axiomatic approach to probability

**Definition.** The **probability** P is a function giving each outcome a number so that: (i) 0 ≤ P(E) ≤ 1 for every event E; (ii) P(S) = 1; (iii) if E and F are mutually exclusive, P(E ∪ F) = P(E) + P(F).

**Key facts**
1. For equally likely outcomes: P(E) = n(E)/n(S).
2. P(∅) = 0; P(A') = 1 - P(A).
3. Addition theorem: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).
4. If A ⊂ B then P(A) ≤ P(B).
5. P(A - B) = P(A) - P(A ∩ B).
6. The probabilities of the outcomes of S add to 1.

**Rules**
- Use "1 - P(not A)" when "at least one" is asked.

**Worked example.** Two dice are thrown; find P(sum = 8). Favourable pairs: (2,6), (3,5), (4,4), (5,3), (6,2) = 5. P = 5/36. Another: P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2, so P(A ∪ B) = 0.5 + 0.4 - 0.2 = 0.7 and P(neither) = 1 - 0.7 = 0.3.

**Common errors**
- Using P(A) + P(B) for events that overlap.
- Giving a probability above 1 or below 0.
- Using n(E)/n(S) when outcomes are not equally likely.

> **🧠 Mnemonic — the three axioms of probability**
> **"NSA: Non-negative, Sure is one, Additive"**
> N — Non-negative: 0 ≤ P(E) ≤ 1
> S — Sure event has probability 1: P(S) = 1
> A — Additive for mutually exclusive events: P(E ∪ F) = P(E) + P(F)
> *Why it sticks:* three letters, three axioms, in the order the textbook states them.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | chain of number sets (1.1) | "Natural Whales Zip Quietly to the Region" | (N, W, Z, Q, R) N — Natural numbers; W — Whole numbers (adds 0); Z — Integers (adds negatives; Z from German Zahlen); Q — Rational numbers (adds fractions; Q for quotient); R — Real numbers (adds irrationals) |
| 2 | De Morgan's laws (1.8) | "Break the bar, change the sign" | B — Break the bar: the complement bar is split over each set; S — Switch the sign: ∪ becomes ∩ and ∩ becomes ∪ |
| 3 | special real functions (2.4) | "I Can Make Super Gifts" | (Identity, Constant, Modulus, Signum, Greatest integer) I — Identity f(x) = x; C — Constant f(x) = c; M — Modulus /x/; S — Signum sgn(x) with values 1, 0, -1; G — Greatest integer [x] |
| 4 | signs of trigonometric ratios by quadrant (3.2) | "All Silver Tea Cups" | (A-S-T-C, anticlockwise from quadrant I) A — All six ratios positive in quadrant I; S — Sin (and cosec) positive in quadrant II; T — Tan (and cot) positive in quadrant III; C — Cos (and sec) positive in quadrant IV |
| 5 | sine values of 0°, 30°, 45°, 60°, 90° (3.2) | "Root 0, 1, 2, 3, 4 over 2" | sin 0° = sqrt(0)/2 = 0; sin 30° = sqrt(1)/2 = 1/2; sin 45° = sqrt(2)/2 = 1/sqrt2; sin 60° = sqrt(3)/2; sin 90° = sqrt(4)/2 = 1 |
| 6 | sin and cos addition formulas (3.3) | "Sin: sin-cos, cos-sin, same sign. Cos: cos-cos, sin-sin, opposite sign." | sin(A ± B) = sin A cos B ± cos A sin B (sign kept); cos(A ± B) = cos A cos B ∓ sin A sin B (sign flipped) |
| 7 | cycle of powers of i (4.1) | "I, Minus, Minus-I, One" — "i, -1, -i, 1" | i^1 = i; i^2 = -1; i^3 = -i; i^4 = 1, then repeat |
| 8 | rules for transforming inequalities (5.1) | "Negative Flips" | — N for negative multiplier or divisor, F for flip Add or subtract any number: sign stays; Multiply or divide by a positive number: sign stays; Multiply or divide by a negative number: sign FLIPS |
| 9 | permutation versus combination (6.2) | "Permutation = Position, Combination = Committee" | P — Permutation: Position matters (order counts); C — Combination: Committee (only who is chosen counts) |
| 10 | which are the middle terms (7.2) | "Even One, Odd Two" | E — Even n: one middle term, the (n/2 + 1)th; O — Odd n: two middle terms, the ((n+1)/2)th and ((n+3)/2)th |
| 11 | sums of natural numbers, squares, cubes (8.2) | "Half, Sixth, Square of Half" | Half — n(n + 1)/2; Sixth — n(n + 1)(2n + 1)/6; Square of half — [n(n + 1)/2]^2 |
| 12 | A.P. versus G.P. (8.3) | "A adds, G grows by times" | A — Arithmetic: add the same d each step, a_n = a + (n - 1)d; G — Geometric: multiply by the same r each step, a_n = a r^(n - 1) |
| 13 | forms of a line (9.2) | "Some Pigeons Take Interesting Nuts Gently" | (Slope-intercept, Point-slope, Two-point, Intercept, Normal, General) S — Slope-intercept: y = mx + c; P — Point-slope: y - y1 = m(x - x1); T — Two-point form; I — Intercept form: x/a + y/b = 1; N — Normal form: x cos w + y sin w = p; G — General form: Ax + By + C = 0 |
| 14 | eccentricity of the four conics (10.1) | "Cats Eat Paneer Happily" | (0, less than 1, 1, greater than 1) C — Circle: e = 0; E — Ellipse: e < 1; P — Parabola: e = 1; H — Hyperbola: e > 1 |
| 15 | c in ellipse versus hyperbola (10.4) | "Ellipse Eliminates, Hyperbola Helps" | E — Ellipse: c^2 = a^2 - b^2 (b^2 is taken away); H — Hyperbola: c^2 = a^2 + b^2 (b^2 is added) |
| 16 | the eight octants (11.1) | "Quadrants on top, quadrants below" | I to IV — z positive, with (x, y) signs as in quadrants I to IV; V to VIII — z negative, same (x, y) sign order as I to IV |
| 17 | derivatives of the six trigonometric functions (12.4) | "Co-functions go negative" | (sin x)' = cos x; (tan x)' = sec^2 x; (sec x)' = sec x tan x — no minus; (cos x)' = -sin x; (cot x)' = -cosec^2 x; (cosec x)' = -cosec x cot x — minus (all start with "co") |
| 18 | variance shortcut (13.4) | "Mean of squares minus square of mean" | M — Mean of the squares: (sum x^2)/n; S — minus the Square of the mean: (mean)^2 |
| 19 | the three axioms of probability (14.2) | "NSA: Non-negative, Sure is one, Additive" | N — Non-negative: 0 ≤ P(E) ≤ 1; S — Sure event has probability 1: P(S) = 1; A — Additive for mutually exclusive events: P(E ∪ F) = P(E) + P(F) |

---

## Sources
- Mathematics IA and Mathematics IB, Intermediate First Year, Telugu Akademi (BIEAP prescribed textbooks).
- NCERT Mathematics Textbook for Class XI (the revised BIEAP syllabus follows the NCERT Class XI topic sequence).
- Parent syllabus file: `../AP_Class-11_Science-PCM.md`, section 3.1 (Mathematics, Papers 1A and 1B).
- > ⚠️ Unverified — the exact chapter-wise question-paper pattern and any sub-topic trimmed by BIEAP in 2026-27 were not checked against a circular; the unit list follows the parent syllabus file only.
