---
notes_for: school|RJ|Class-11|Commerce (optional sixth subject) and Science-PCM
board: RBSE / BSER (Board of Secondary Education Rajasthan, Ajmer)
level: Class 11 (Senior Secondary, Commerce — optional sixth subject)
subject: Mathematics
textbook: Mathematics — Textbook for Class XI (NCERT)
session: 2026-27
units_covered: 16
mnemonic_count: 31
last_written: 2026-10-13
---

# Rajasthan (RBSE) Class 11 Commerce — Mathematics (Optional Sixth Subject): Complete Study Notes


*Based on §3.4 of `../RJ_Class-11_Commerce.md`, with the sub-topic lists taken from §3.3 of `../RJ_Class-11_Science-PCM.md`, as the Commerce file directs · Textbook: **Mathematics**, NCERT, Class XI · Board: BSER Ajmer*

## How to use these notes
*Shared file: serves Commerce (optional sixth subject) and Science-PCM. Units 4A (Principle of Mathematical Induction) and 12A (Mathematical Reasoning) are in the Science-PCM list (units 4 and 14 there) and were added without renumbering the Commerce units.*


The fourteen units follow the Commerce-stream weightage table (Sets to Probability). Principle of Mathematical Induction and Mathematical Reasoning are not in the Commerce table and are therefore omitted. Every sub-topic named in the sub-topic list has its own `###` heading in syllabus order, with a definition, key facts, rules, a fully worked example, common errors and, where there is a list or sequence, a mnemonic marked with the brain symbol; all mnemonics are gathered in the Master List at the end. Theory is 80 marks plus 20 marks internal; the school paper follows the BSER blueprint (3 hours 15 minutes).

> ⚠️ Unverified — the published unit weights sum to 100, not 80, and the board mapping onto the 80-mark paper was not confirmed. Whether the Commerce and Science Mathematics papers actually differ (the Commerce table drops Mathematical Induction and Mathematical Reasoning) is an open discrepancy in the parent syllabus files; follow the board PDF if it differs.


---

## Unit 1 — Sets (published weight 7)


### 1.1 Sets and their representation

**Definition.** A **set** is a well-defined collection of distinct objects; the objects are its **elements** (members). "Well-defined" means that for any object we can decide whether it belongs to the set. We write `a ∈ A` (belongs) and `a ∉ A`. Sets are named with capital letters.

**Key facts**
1. **Roster (tabular) form:** elements listed inside braces, separated by commas, each once, order irrelevant. `A = {1, 2, 3, 4, 5}`.
2. **Set-builder form:** a property common to all elements. `A = {x : x ∈ N, x < 6}` (read "the set of all x such that ...").
3. Standard number sets: N (natural numbers 1, 2, 3, ...), W (whole numbers, with 0), Z (integers), Q (rational numbers), R (real numbers), T (irrational numbers), Z⁺ (positive integers). N ⊂ W ⊂ Z ⊂ Q ⊂ R.
4. Types of sets: **empty (null) set** φ or { } (no element); **singleton** (one element); **finite** (countable elements); **infinite**; **equal sets** (same elements, A = B); **equivalent sets** (same number of elements); **universal set** U (all elements under discussion).
5. **Subset:** A ⊂ B if every element of A is in B. Every set is a subset of itself, and φ is a subset of every set. If A has n elements, it has 2ⁿ subsets and 2ⁿ − 1 proper subsets. The **power set** P(A) is the set of all subsets of A and has 2ⁿ elements.
6. **Intervals** (subsets of R): open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. Length of each is b − a.

**Rules.** Two sets are equal iff A ⊂ B and B ⊂ A. Repeated elements are counted once: {1, 2, 2, 3} = {1, 2, 3}.

**Worked example.** Write A = {x : x is a letter of the word "SCHOOL"} in roster form and find its number of subsets and proper subsets. Letters: S, C, H, O, O, L. The repeated O is written once, so A = {S, C, H, O, L}, n = 5. Subsets = 2⁵ = 32; proper subsets = 32 − 1 = 31.

**Common errors.** Writing φ as {φ} (that is a singleton containing the empty set, not the empty set); counting a repeated letter twice; treating {a} ∈ A when the right symbol is {a} ⊂ A; forgetting that the empty set is always a subset.

> **🧠 Mnemonic — Number-set nesting N ⊂ W ⊂ Z ⊂ Q ⊂ R**
> **"Naughty Wolves Zip Quietly Round"**
> N — Natural
> W — Whole
> Z — Integers (German *Zahlen*)
> Q — Rational (*Quotient*)
> R — Real
> *Why it sticks:* each word is a bigger circle around the previous one, like ripples; read left to right as "inside → outside".


### 1.2 Empty, finite and infinite sets

**Definition.** The **empty set** φ has no element; a **finite set** has a countable number of elements that ends; an **infinite set** does not end.

**Key facts**
1. φ = { } is unique and is a subset of every set; {φ} is a different set (one element).
2. A set with n elements has cardinality n(A) = n.
3. N, Z, Q, R are infinite; the days of the week form a finite set.
4. The set of even prime numbers is a singleton {2}.

**Worked example.** A = {x : x ∈ N, x² = 4} = {2} (singleton). B = {x : x ∈ N, 3 < x < 4} = φ because no natural number lies between 3 and 4.

**Common errors.** Writing the empty set as {0} or {φ}; calling a very large set infinite.


### 1.3 Equal sets

**Definition.** Two sets A and B are **equal** (A = B) if they have exactly the same elements; equivalently A ⊂ B and B ⊂ A.

**Key facts**
1. Order and repetition do not matter: {1, 2, 3} = {3, 2, 1, 1}.
2. Equal sets have the same number of elements, but sets with the same number of elements need not be equal (they are equivalent).
3. To show A = B prove each is a subset of the other.

**Worked example.** Let A = {x : x² − 5x + 6 = 0} and B = {2, 3}. Solving x² − 5x + 6 = (x − 2)(x − 3) = 0 gives A = {2, 3} = B.

**Common errors.** Calling {1, 2} and {a, b} equal because they have equal size.


### 1.4 Subsets

**Definition.** A set A is a **subset** of B (A ⊂ B) if every element of A is also in B; A is a **proper subset** if A ⊂ B and A ≠ B.

**Key facts**
1. Every set is a subset of itself, and φ is a subset of every set.
2. If A has n elements it has 2ⁿ subsets and 2ⁿ − 1 proper subsets.
3. The relation ⊂ is between sets, ∈ is between an element and a set.

**Worked example.** A = {a, b, c}: subsets are φ, {a}, {b}, {c}, {a,b}, {a,c}, {b,c}, {a,b,c}: 8 = 2³ subsets, 7 proper.

**Common errors.** Writing a ⊂ A for an element a; forgetting φ and A itself when listing subsets.


### 1.5 Subsets of the set of real numbers, especially intervals

**Definition.** An **interval** is a subset of R containing all real numbers between two end-points.

**Key facts**
1. Open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b].
2. Length of every such interval is b − a.
3. Infinite intervals: (a, ∞), (−∞, b]; ∞ is never included with a square bracket.
4. The number-set chain is N ⊂ Z ⊂ Q ⊂ R.

**Worked example.** The set {x : x ∈ R, −3 < x ≤ 5} is the half-open interval (−3, 5], of length 8; on the number line an open circle is at −3 and a filled one at 5.

**Common errors.** Using a square bracket next to ∞; mixing up (a, b) as a point with (a, b) as an interval.


### 1.6 Power set

**Definition.** The **power set** P(A) of a set A is the set of all subsets of A, including φ and A.

**Key facts**
1. If n(A) = n then n(P(A)) = 2ⁿ.
2. P(φ) = {φ}, which has 1 element.
3. Elements of P(A) are themselves sets.

**Worked example.** A = {1, 2}: P(A) = {φ, {1}, {2}, {1, 2}}, so n(P(A)) = 2² = 4. If n(A) = 5, P(A) has 32 elements.

**Common errors.** Writing P(A) without φ; counting the elements of A instead of the subsets.


### 1.7 Universal set

**Definition.** A **universal set** U is the set that contains all the objects under discussion in a given problem; every set considered is a subset of U.

**Key facts**
1. U depends on the context: for numbers it may be N or R; for a class, all the students.
2. It is the reference for complements and Venn diagrams (the rectangle).
3. A − B and A′ are defined only inside U.

**Worked example.** If the context is single-digit natural numbers, U = {1, 2, ..., 9}. For A = {2, 4, 6}, the complement is A′ = U − A = {1, 3, 5, 7, 8, 9}.

**Common errors.** Taking complements without stating U.


### 1.8 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle that represents the universal set; overlapping regions show intersections.

**Key facts**
1. Rectangle = U; circle = a set; overlap = A ∩ B; shaded outside of all circles = (A ∪ B)′.
2. For disjoint sets the circles do not overlap; if A ⊂ B, circle A lies wholly inside B.
3. Two sets split U into four regions: only A, only B, both, neither. Three sets give eight regions.
4. Regions: only A = n(A) − n(A ∩ B); neither = n(U) − n(A ∪ B).

**Rules.** Fill a Venn diagram from the innermost region (intersection) outwards, subtracting as you go.

**Worked example.** In a class of 60, 35 play cricket, 25 play hockey and 10 play both. Find how many play neither. n(C ∪ H) = 35 + 25 − 10 = 50. Neither = 60 − 50 = 10. Only cricket = 35 − 10 = 25; only hockey = 25 − 10 = 15. Check: 25 + 10 + 15 + 10 = 60.

**Common errors.** Placing 35 and 25 straight into the "only" regions (they already include the overlap); forgetting the "neither" region outside the circles.


### 1.9 Union and intersection of sets

**Definition.** The **union** A ∪ B = {x : x ∈ A or x ∈ B}. The **intersection** A ∩ B = {x : x ∈ A and x ∈ B}. The **difference** A − B = {x : x ∈ A and x ∉ B}. The **complement** A′ = U − A = {x : x ∈ U, x ∉ A}. Sets with A ∩ B = φ are **disjoint**.

**Key facts**
1. Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A.
2. Associative: (A ∪ B) ∪ C = A ∪ (B ∪ C); same for ∩.
3. Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
4. Identity and complement laws: A ∪ φ = A; A ∩ U = A; A ∪ A′ = U; A ∩ A′ = φ; (A′)′ = A; φ′ = U; U′ = φ.
5. **De Morgan's laws:** (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
6. Number of elements: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). For three sets: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(A ∩ C) + n(A ∩ B ∩ C).

**Worked example.** U = {1, 2, ..., 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. Verify (A ∪ B)′ = A′ ∩ B′.
A ∪ B = {1, 2, 3, 4, 5, 6, 7}, so (A ∪ B)′ = {8, 9, 10}.
A′ = {6, 7, 8, 9, 10}; B′ = {1, 2, 3, 8, 9, 10}; A′ ∩ B′ = {8, 9, 10}. Both sides equal. Also A − B = {1, 2, 3} and B − A = {6, 7}; note A − B ≠ B − A.

**Common errors.** Taking "A − B" to be symmetric; forgetting U when finding complements; in De Morgan's laws changing the bracket but not the operation (the ∪ must become ∩ and vice versa).

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the line, change the sign"**
> Break the line — distribute the complement bar over each set
> Change the sign — ∪ becomes ∩, ∩ becomes ∪
> *Why it sticks:* picture the bar as a stick that snaps over the operator, flipping it.


### 1.10 Difference of sets

**Definition.** The **difference** A − B is the set of elements that belong to A but not to B: A − B = {x : x ∈ A and x ∉ B}.

**Key facts**
1. A − B = A ∩ B′.
2. A − B ≠ B − A in general; the three sets A − B, A ∩ B, B − A are mutually disjoint.
3. A ∪ B = (A − B) ∪ (A ∩ B) ∪ (B − A).
4. n(A − B) = n(A) − n(A ∩ B).

**Worked example.** A = {1, 2, 3, 4}, B = {3, 4, 5}: A − B = {1, 2}, B − A = {5}, A ∩ B = {3, 4}.

**Common errors.** Treating difference as symmetric; forgetting to remove the common elements.


### 1.11 Complement of a set and its properties

**Definition.** The **complement** of A is A′ = U − A = {x : x ∈ U, x ∉ A}.

**Key facts**
1. (A′)′ = A; φ′ = U; U′ = φ.
2. A ∪ A′ = U and A ∩ A′ = φ.
3. A ⊂ B ⇒ B′ ⊂ A′.
4. De Morgan's laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.

**Worked example.** U = {1, ..., 10}, A = {2, 4, 6, 8, 10}: A′ = {1, 3, 5, 7, 9}; A ∪ A′ = U and A ∩ A′ = φ, as expected.

**Common errors.** Forgetting the universal set; changing the bracket but not the operation in De Morgan's laws.


---

## Unit 2 — Relations and Functions (published weight 10)


### 2.1 Ordered pairs

**Definition.** An **ordered pair** (a, b) is a pair of elements written in a fixed order; a is the first element and b the second.

**Key facts**
1. (a, b) = (c, d) if and only if a = c and b = d.
2. (a, b) ≠ (b, a) unless a = b.
3. Ordered pairs locate points in the plane and form relations.

**Worked example.** If (x + 1, 3) = (4, y − 2), then x + 1 = 4 ⇒ x = 3 and y − 2 = 3 ⇒ y = 5.

**Common errors.** Treating (2, 3) and (3, 2) as the same; confusing an ordered pair with the set {2, 3}.


### 2.2 Cartesian product of sets

**Definition.** An **ordered pair** (a, b) has a first element a and second element b; (a, b) = (c, d) iff a = c and b = d. The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. (a, b) ≠ (b, a) unless a = b, so A × B ≠ B × A in general.
2. If n(A) = p and n(B) = q then n(A × B) = pq. If either set is empty, A × B = φ.
3. R × R is the plane; R × R × R is 3-space.
4. A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).

**Worked example.** A = {1, 2}, B = {3, 4, 5}. A × B = {(1,3), (1,4), (1,5), (2,3), (2,4), (2,5)}, so n(A × B) = 2 × 3 = 6. B × A has the same count but different pairs, e.g. (3,1).

**Common errors.** Assuming A × B = B × A; writing pairs with braces (curly) instead of parentheses; listing only 5 of the pq pairs.


### 2.3 Number of elements in the Cartesian product of two finite sets

**Definition.** If A and B are finite sets with n(A) = p and n(B) = q then **n(A × B) = pq**.

**Key facts**
1. If either set is empty, A × B = φ.
2. n(A × B) = n(B × A), although A × B ≠ B × A.
3. Number of relations from A to B is 2^(pq), since each subset of A × B is a relation.
4. n(A × A) = p².

**Worked example.** n(A) = 3, n(B) = 4: n(A × B) = 12 and the number of relations from A to B is 2¹².

**Common errors.** Adding p + q instead of multiplying; saying n(A × B) ≠ n(B × A).


### 2.4 Cartesian product of the set of real numbers with itself

**Definition.** **R × R = {(x, y) : x, y ∈ R}** is the set of all ordered pairs of real numbers; it represents every point of the coordinate plane.

**Key facts**
1. Each point of the plane corresponds to exactly one pair (x, y).
2. R × R × R represents 3-dimensional space.
3. Subsets of R × R are relations on R; graphs of functions are subsets of R × R.

**Worked example.** The pair (2, −3) is the point two units right of the y-axis and three units below the x-axis; the set {(x, y) : y = 2x} is a line through the origin.

**Common errors.** Writing the plane as R + R.


### 2.5 Relation — definition, pictorial diagrams, domain, co-domain and range

**Definition.** A **relation** R from A to B is any subset of A × B. If (a, b) ∈ R we write a R b. The set of first elements is the **domain**, the set of second elements actually used is the **range**, and B is the **co-domain**.

**Key facts**
1. If n(A) = p and n(B) = q, the number of possible relations from A to B is 2^(pq).
2. A relation can be shown as a set of pairs, a table, a roster rule, or an arrow diagram.
3. Range ⊂ co-domain.

**Worked example.** A = {1, 2, 3, 4}; R = {(x, y) : y = x + 2, x, y ∈ A}. Check pairs: x = 1 gives y = 3 ∈ A, x = 2 gives 4 ∈ A, x = 3 gives 5 ∉ A, x = 4 gives 6 ∉ A. R = {(1,3), (2,4)}. Domain = {1, 2}; range = {3, 4}; co-domain = {1, 2, 3, 4}. For A = {1, 2}, B = {3, 4, 5} the number of relations is 2⁶ = 64.

**Common errors.** Calling the co-domain the range; including pairs whose second element is outside B; not noticing that domain may be smaller than A.


### 2.6 Function as a special type of relation

**Definition.** A **function** f from A to B is a relation in which every element of A has exactly one image in B. We write f : A → B and y = f(x).

**Key facts**
1. Domain = A (every element must be used); co-domain = B; range = set of actual images.
2. Vertical-line test: every vertical line meets the graph at most once.
3. Algebra of functions with domain D: (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (kf)(x) = k f(x).
4. Natural domain: exclude values that make a denominator zero or an even-root radicand negative.

**Worked example.** f(x) = √(x − 2)/(x − 5). Need x − 2 ≥ 0 and x ≠ 5. Domain = [2, 5) ∪ (5, ∞). Also, if f(x) = x² on {−1, 0, 1}, the range is {0, 1}.

**Common errors.** Allowing one input to have two outputs (that is only a relation); forgetting to exclude the denominator zero; writing the range as the co-domain.


### 2.7 Pictorial representation of a function

**Definition.** A function is shown by an **arrow diagram**: two ovals (A and B) with an arrow from each element of A to its image in B.

**Key facts**
1. Each element of A has exactly one arrow leaving it; several arrows may meet at one element of B (many-one function).
2. An element of B with no arrow arriving is in the co-domain but not in the range.
3. One element of A with two arrows ⇒ not a function.

**Worked example.** A = {1, 2, 3}, B = {a, b, c, d}: arrows 1→a, 2→a, 3→c. Valid function (many-one): range {a, c}, co-domain B.

**Common errors.** Drawing two arrows from one input; treating unused elements of A as allowed.


### 2.8 Domain, co-domain and range of a function

**Definition.** For f : A → B, the **domain** is A, the **co-domain** is B and the **range** is {f(x) : x ∈ A} ⊂ B.

**Key facts**
1. Range ⊂ co-domain; they may be equal.
2. For real functions, find the domain by excluding values that make a denominator zero or a square-root argument negative.
3. To find the range, solve y = f(x) for x and see which y give a real x.

**Worked example.** f(x) = 1/(x − 3): domain R − {3}. Solving y = 1/(x − 3) gives x = 3 + 1/y, which needs y ≠ 0, so range R − {0}.

**Common errors.** Giving the co-domain when the range is asked; ignoring restricted values.


### 2.9 Real-valued function: constant function

**Definition.** **Constant function** f(x) = c for all x ∈ R.

**Key facts.** Domain R, range {c}. Graph is a horizontal line y = c, parallel to the x-axis, slope 0.

**Worked example.** For f(x) = 3, f(−100) = 3 and f(0.5) = 3; graph passes through (0, 3), (5, 3).

**Common errors.** Drawing a vertical line x = c (that is not a function: one x gives many y).


### 2.10 Real-valued function: identity function

**Definition.** **Identity function** f : R → R, f(x) = x.

**Key facts.** Domain R, range R. Graph is the straight line through the origin at 45° to the axes, slope 1, passing through (−2, −2), (0, 0), (3, 3).

**Worked example.** f(−4.5) = −4.5. Points (1, 1), (2, 2) lie on the graph; the graph is symmetric about the origin (odd function).

**Common errors.** Confusing y = x with y = |x| (the latter has no negative values).


### 2.11 Real-valued function: polynomial function

**Definition.** A **polynomial function** is f(x) = a₀ + a₁x + a₂x² + ... + aₙxⁿ, with real coefficients and non-negative integer powers (aₙ ≠ 0, degree n).

**Key facts**
1. Domain is always R. Degree 1: line (linear). Degree 2: **parabola** (quadratic). Degree 3: cubic.
2. f(x) = x²: range [0, ∞), even function, symmetric about the y-axis, vertex (0, 0).
3. f(x) = x³: range R, odd function, symmetric about the origin.
4. For f(x) = ax² + bx + c the vertex is at x = −b/(2a); opens upward if a > 0, downward if a < 0.

**Worked example.** Graph f(x) = x² − 4x + 3. Vertex x = 4/2 = 2, f(2) = 4 − 8 + 3 = −1. Zeros: (x − 1)(x − 3) = 0, x = 1, 3. y-intercept f(0) = 3. Range = [−1, ∞).

**Common errors.** Confusing odd and even symmetry; taking the range of every quadratic as [0, ∞); allowing negative or fractional powers inside a "polynomial".


### 2.12 Real-valued function: rational function

**Definition.** A **rational function** is f(x) = p(x)/q(x) where p and q are polynomials and q(x) ≠ 0.

**Key facts**
1. Domain excludes the zeros of q. For f(x) = 1/x the domain and range are both R − {0}.
2. The graph of 1/x has two branches (first and third quadrants) with the axes as asymptotes; it is an odd function.
3. For f(x) = 1/x, f(x) decreases from +∞ toward 0 as x goes 0⁺ → ∞.

**Worked example.** f(x) = (x + 1)/(x − 2). Domain R − {2}. Writing f(x) = 1 + 3/(x − 2) shows y never equals 1, so the range is R − {1}. f(0) = −1/2; f(3) = 4.

**Common errors.** Forgetting to exclude points from the domain; treating a vertical asymptote as part of the graph.


### 2.13 Real-valued function: modulus function

**Definition.** **Modulus function** f(x) = |x| = x if x ≥ 0, and −x if x < 0.

**Key facts**
1. Domain R, range [0, ∞). The graph is a "V" with vertex at the origin, symmetric about the y-axis (even function).
2. |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a (a > 0).
3. |xy| = |x||y|; |x + y| ≤ |x| + |y|.

**Worked example.** f(x) = |x − 2|. Equals x − 2 for x ≥ 2 and 2 − x for x < 2. Vertex at (2, 0). f(5) = 3, f(−1) = 3.

**Common errors.** Writing |−3| = −3; ignoring that |x − 2| shifts the V to the right.


### 2.14 Real-valued function: signum function

**Definition.** **Signum function** f(x) = |x|/x = 1 if x > 0; 0 if x = 0; −1 if x < 0.

**Key facts.** Domain R; range {−1, 0, 1}. Graph: horizontal ray at y = 1 for x > 0, ray at y = −1 for x < 0, and the single point (0, 0). It is an odd function.

**Worked example.** f(−7) = −1; f(0) = 0; f(0.001) = 1. Also f(x) · |x| = x for all x.

**Common errors.** Defining f(0) = |0|/0 as undefined; the signum function is defined to be 0 at x = 0.


### 2.15 Real-valued function: exponential function

**Definition.** The **exponential function** is f(x) = aˣ with a > 0, a ≠ 1; the most important base is the number e ≈ 2.718.

**Key facts**
1. Domain R; range (0, ∞).
2. Graph passes through (0, 1) and never touches the x-axis (asymptote y = 0).
3. If a > 1 it is increasing; if 0 < a < 1 it is decreasing.
4. aˣ · aʸ = aˣ⁺ʸ and (aˣ)ʸ = aˣʸ.

**Worked example.** f(x) = 2ˣ: f(0) = 1, f(1) = 2, f(3) = 8, f(−1) = 1/2. Population doubling every year follows y = y₀ · 2ᵗ.

**Common errors.** Writing 0 in the range; confusing aˣ with xᵃ (a power function).


### 2.16 Real-valued function: logarithmic function

**Definition.** The **logarithmic function** f(x) = logₐ x (a > 0, a ≠ 1) is the inverse of aˣ: y = logₐ x ⇔ aʸ = x.

**Key facts**
1. Domain (0, ∞); range R.
2. Graph passes through (1, 0); asymptote is the y-axis.
3. logₐ(xy) = logₐ x + logₐ y; logₐ(x/y) = logₐ x − logₐ y; logₐ xⁿ = n logₐ x.
4. logₐ a = 1 and logₐ 1 = 0.

**Worked example.** log₂ 8 = 3 since 2³ = 8. log₁₀ 1000 = 3. Domain check: log(x − 2) needs x − 2 > 0, so x > 2.

**Common errors.** Taking the log of zero or a negative number; writing log(x + y) = log x + log y.


### 2.17 Real-valued function: greatest integer function

**Definition.** **Greatest integer (floor) function** f(x) = [x] = the greatest integer less than or equal to x.

**Key facts**
1. Domain R; range Z. Graph is a staircase: on every interval [n, n + 1) the value is n; there is a closed dot on the left end and an open dot on the right end.
2. [x] = x iff x is an integer. [x + n] = [x] + n for an integer n.
3. x − 1 < [x] ≤ x.

**Worked example.** [2.7] = 2; [−1.3] = −2 (the greatest integer not exceeding −1.3 is −2, not −1); [5] = 5; [0.99] = 0; [−0.5] = −1.

**Common errors.** Rounding instead of flooring; [−1.3] = −1 (wrong; truncation is not flooring).

> **🧠 Mnemonic — The six special graphs in textbook order**
> **"I Can Predict Real Math Scores, Greatly"**
> I — Identity
> C — Constant
> P — Polynomial
> R — Rational
> M — Modulus
> S — Signum; G — Greatest integer
> *Why it sticks:* the sentence mirrors the NCERT order, so a missing graph shows up as a gap in the sentence.


### 2.18 Sum, difference, product and quotient of functions

**Definition.** If f and g are real functions with a common domain D, then (f ± g)(x) = f(x) ± g(x), (fg)(x) = f(x)g(x) and (f/g)(x) = f(x)/g(x) for g(x) ≠ 0.

**Key facts**
1. The new domain is the common domain; for the quotient exclude points where g(x) = 0.
2. (kf)(x) = k f(x) for a constant k.
3. These operations are done value by value.

**Worked example.** f(x) = x², g(x) = x − 1: (f + g)(x) = x² + x − 1; (fg)(x) = x³ − x²; (f/g)(x) = x²/(x − 1), domain R − {1}.

**Common errors.** Forgetting to remove the zeros of g from the domain of f/g.


---

## Unit 3 — Trigonometric Functions (published weight 10)


### 3.1 Positive and negative angles

**Definition.** An **angle** is the amount of rotation of a ray about its end-point from an initial side to a terminal side. A rotation **anticlockwise** gives a **positive** angle; **clockwise** gives a **negative** angle.

**Key facts**
1. One full anticlockwise turn is 360° = 2π radians.
2. Angles in standard position have the vertex at the origin and the initial side along the positive x-axis; the terminal side fixes the quadrant.
3. Coterminal angles differ by a multiple of 360°; their trigonometric ratios are equal.

**Worked example.** −60° is a clockwise rotation, ending in quadrant IV; it is coterminal with 360° − 60° = 300°. So sin(−60°) = sin 300° = −√3/2.

**Common errors.** Reading the sign of an angle as its size; ignoring coterminal angles.


### 3.2 Measuring angles in radians and degrees and conversion

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc whose length equals the radius. An angle in radians is θ = s/r (arc length ÷ radius).

**Key facts**
1. One full turn = 360° = 2π radians; so π rad = 180°.
2. 1 radian = 180°/π ≈ 57°16′22″; 1° = π/180 rad ≈ 0.01745 rad.
3. Radian = (π/180) × degrees; degrees = (180/π) × radian.
4. 60′ = 1° and 60″ = 1′.
5. Anticlockwise angles are positive, clockwise negative.

**Rules.** Arc length s = rθ (θ in radians only). Common conversions: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 270° = 3π/2, 360° = 2π.

**Worked example.** (a) Convert 40°20′ to radians: 20′ = 1/3°, so angle = 40 1/3 = 121/3 degrees; × π/180 = 121π/540 rad. (b) A wheel of radius 21 cm turns through 60°; arc = rθ = 21 × π/3 = 7π = 22 cm (using π = 22/7).

**Common errors.** Using s = rθ with θ in degrees; forgetting to convert minutes to degrees; writing 1 rad = 180°.


### 3.3 Definition of trigonometric functions with the help of the unit circle

**Definition.** For a point P(x, y) on the unit circle at angle θ from the positive x-axis, **cos θ = x** and **sin θ = y**. Then tan θ = sin θ/cos θ, cot θ = cos θ/sin θ, sec θ = 1/cos θ, cosec θ = 1/sin θ.

**Key facts**
1. Domains: sin and cos are defined for all real θ with range [−1, 1]; tan and sec are undefined when cos θ = 0 (θ = (2k + 1)π/2); cot and cosec are undefined when sin θ = 0 (θ = kπ). Range of tan, cot is R; of sec, cosec is (−∞, −1] ∪ [1, ∞).
2. Periods: sin, cos, sec, cosec have period 2π; tan and cot have period π.
3. Sin and tan (and cosec, cot) are odd: sin(−θ) = −sin θ; cos and sec are even: cos(−θ) = cos θ.
4. Values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

5. Signs by quadrant: Q1 all positive; Q2 only sin (and cosec); Q3 only tan (and cot); Q4 only cos (and sec).
6. Reduction: sin(π − θ) = sin θ; cos(π − θ) = −cos θ; sin(π/2 − θ) = cos θ; sin(π + θ) = −sin θ; sin(2π − θ) = −sin θ.

**Worked example.** Find sin 150°, cos 210° and tan 315°. sin 150° = sin(180° − 30°) = sin 30° = 1/2. cos 210° = cos(180° + 30°) = −cos 30° = −√3/2. tan 315° = tan(360° − 45°) = −tan 45° = −1. Another: if cos x = −3/5 and x lies in Q3, sin x = −√(1 − 9/25) = −4/5 and tan x = 4/3.

**Common errors.** Wrong sign for the quadrant; mixing sin and cos columns of the table; reading sec as 1/sin.

> **🧠 Mnemonic — Signs in the four quadrants**
> **ASTC — "All Students Take Coffee"**
> A — All positive (Q1)
> S — Sin (and cosec) positive (Q2)
> T — Tan (and cot) positive (Q3)
> C — Cos (and sec) positive (Q4)
> *Why it sticks:* read anticlockwise starting at Q1; the standard classroom acrostic.

> **🧠 Mnemonic — Standard angle values of sin**
> **"0, 1, 2, 3, 4 under the root, then divide by 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 (= 0, 1/2, 1/√2, √3/2, 1)
> cos is the same list read backwards.
> *Why it sticks:* counting 0 to 4 is trivial; the cos list is the mirror image.


### 3.4 Truth of the identity sin²x + cos²x = 1

**Definition.** On the unit circle, a point at angle x is (cos x, sin x), and since it lies on x² + y² = 1, we get **sin²x + cos²x = 1** for every real x.

**Key facts**
1. Divide by cos²x: 1 + tan²x = sec²x (cos x ≠ 0).
2. Divide by sin²x: 1 + cot²x = cosec²x (sin x ≠ 0).
3. Hence |sin x| ≤ 1 and |cos x| ≤ 1.

**Worked example.** If sin x = 3/5 and x lies in the second quadrant, cos x = −√(1 − 9/25) = −4/5 and tan x = −3/4.

**Common errors.** Taking cos x positive in the second quadrant; claiming the identity holds only for acute angles.


### 3.5 Signs, domain and range of trigonometric functions and their graphs

**Definition.** The six trigonometric functions have different domains, ranges, signs by quadrant and graph shapes.

**Key facts**
1. sin x and cos x: domain R, range [−1, 1], period 2π; the graph of sin is a smooth wave through the origin, cos starts at 1 at x = 0.
2. tan x: domain R − {(2k + 1)π/2}, range R, period π, with vertical asymptotes at odd multiples of π/2.
3. sec x and cosec x: range (−∞, −1] ∪ [1, ∞); cot x: range R.
4. Sign rule (ASTC): Q1 all positive; Q2 sin (cosec); Q3 tan (cot); Q4 cos (sec).
5. sin and tan are odd functions; cos is an even function.

**Worked example.** For sin 210°: 210° is in Q3, reference angle 30°, sign negative, so sin 210° = −1/2. For cos x = 2: impossible since the range is [−1, 1].

**Common errors.** Putting 90° in the domain of tan; forgetting that tan has period π (not 2π).


### 3.6 Expressing sin(x ± y) and cos(x ± y) in terms of sin x, sin y, cos x and cos y, and their simple applications

**Definition.** Formulae that express a trigonometric function of A ± B in terms of functions of A and B.

**Key facts**
1. sin(A + B) = sin A cos B + cos A sin B; sin(A − B) = sin A cos B − cos A sin B.
2. cos(A + B) = cos A cos B − sin A sin B; cos(A − B) = cos A cos B + sin A sin B.
3. tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).
4. Product to sum: 2 sin A cos B = sin(A + B) + sin(A − B); 2 cos A cos B = cos(A + B) + cos(A − B); 2 sin A sin B = cos(A − B) − cos(A + B).
5. Sum to product: sin C + sin D = 2 sin((C + D)/2) cos((C − D)/2); cos C + cos D = 2 cos((C + D)/2) cos((C − D)/2).

**Worked example.** Find sin 15° and tan 75°. sin 15° = sin(45° − 30°) = sin45 cos30 − cos45 sin30 = (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1)/(2√2) = (√6 − √2)/4 ≈ 0.2588. tan 75° = tan(45° + 30°) = (1 + 1/√3)/(1 − 1/√3) = (√3 + 1)/(√3 − 1) = (√3 + 1)²/2 = 2 + √3 ≈ 3.732.

**Common errors.** Mis-signing the cosine formula (sign changes); treating sin(A + B) as sin A + sin B; wrong denominator sign in tan(A + B).

> **🧠 Mnemonic — Compound-angle formulae**
> **"Sine: sin-cos, cos-sin, sign stays. Cosine: cos-cos, sin-sin, sign switches."**
> sin(A ± B) = sin A cos B ± cos A sin B
> cos(A ± B) = cos A cos B ∓ sin A sin B
> *Why it sticks:* "sine keeps its sign, cosine flips it" covers all four formulas.


### 3.7 Deducing identities from the compound-angle formulae

**Definition.** Replacing y by x, by π/2, or adding two formulae gives many new identities.

**Key facts**
1. tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y).
2. cot(x + y) = (cot x cot y − 1)/(cot x + cot y).
3. sin(π/2 − x) = cos x, cos(π/2 − x) = sin x, sin(π − x) = sin x, cos(π − x) = −cos x.
4. Adding sin(x + y) and sin(x − y): 2 sin x cos y = sin(x + y) + sin(x − y), and similarly for the other products.

**Worked example.** Put y = x in sin(x + y): sin 2x = 2 sin x cos x. Put y = x in cos(x + y): cos 2x = cos²x − sin²x.

**Common errors.** Changing a sign in the denominator of tan(x ± y).


### 3.8 Identities related to sin 2x, cos 2x, tan 2x, sin 3x, cos 3x and tan 3x

**Definition.** A **trigonometric identity** is an equation that holds for every value of the angle for which both sides are defined.

**Key facts**
1. sin²θ + cos²θ = 1.
2. 1 + tan²θ = sec²θ (θ ≠ (2k + 1)π/2).
3. 1 + cot²θ = cosec²θ (θ ≠ kπ).
4. **Double angle:** sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ; tan 2θ = 2 tan θ/(1 − tan²θ).
5. **Triple angle:** sin 3θ = 3 sin θ − 4 sin³θ; cos 3θ = 4cos³θ − 3 cos θ.
6. **Half-angle forms:** sin²θ = (1 − cos 2θ)/2; cos²θ = (1 + cos 2θ)/2.

**Rules.** To prove an identity, work on the more complicated side only and reduce to the other; convert everything to sin and cos if stuck.

**Worked example.** Prove (1 − cos θ)/(1 + cos θ) = tan²(θ/2). Using 1 − cos θ = 2sin²(θ/2) and 1 + cos θ = 2cos²(θ/2), the ratio is sin²(θ/2)/cos²(θ/2) = tan²(θ/2). Numerical check: if sin x = 3/5, x acute, then cos x = 4/5, sin 2x = 2 × 3/5 × 4/5 = 24/25 and cos 2x = 16/25 − 9/25 = 7/25. Check: (24/25)² + (7/25)² = (576 + 49)/625 = 1.

**Common errors.** Writing sin 2θ = 2 sin θ; cancelling a common term across a sum; dividing by cos θ where it could be zero without a note.

#### Triple angle for tangent

tan 3x = (3 tan x − tan³x)/(1 − 3 tan²x), valid where cos 3x ≠ 0 and tan x is defined. Derivation: tan 3x = tan(2x + x) = (tan 2x + tan x)/(1 − tan 2x tan x); substitute tan 2x = 2t/(1 − t²) with t = tan x and simplify. Check: x = 45° gives t = 1, so numerator = 3 − 1 = 2 and denominator = 1 − 3 = −2, so tan 135° = −1, which is correct.


### 3.9 General solution of trigonometric equations

**Definition.** A **trigonometric equation** involves trigonometric functions of an unknown angle and is true only for particular angles. A **principal solution** lies in [0, 2π); a **general solution** gives all solutions with an integer n.

**Rules (general solutions)**
1. sin x = sin α ⇒ x = nπ + (−1)ⁿ α.
2. cos x = cos α ⇒ x = 2nπ ± α.
3. tan x = tan α ⇒ x = nπ + α.
4. sin²x = sin²α ⇒ x = nπ ± α (same for cos², tan²).
5. n ∈ Z in every case.

**Worked example.** (a) sin x = 1/2: α = π/6, so x = nπ + (−1)ⁿ π/6; principal solutions π/6 and 5π/6. (b) 2cos²x + cos x − 1 = 0 factorises as (2cos x − 1)(cos x + 1) = 0. cos x = 1/2 gives x = 2nπ ± π/3; cos x = −1 gives x = (2n + 1)π. (c) tan x = −1: tan(−π/4) = −1, so x = nπ − π/4.

**Common errors.** Giving only the principal solution when a general solution is asked; dividing both sides by a factor like cos x (losing roots); using ± in the sine formula.

> **🧠 Mnemonic — General solutions**
> **"Sine alternates, cosine plus-minus, tan just plus"**
> sin: nπ + (−1)ⁿ α — the sign alternates with n
> cos: 2nπ ± α — two-sided, full turns
> tan: nπ + α — repeats every half turn
> *Why it sticks:* the formula's shape matches the graph: sin zigzags, cos mirrors, tan repeats every π.


---

## Unit 4 — Complex Numbers and Quadratic Equations (published weight 7)


### 4.1 Need for complex numbers, especially √−1

**Definition.** Equations like x² + 1 = 0 have no real roots because the square of a real number is never negative. The **imaginary unit** i = √−1 (so i² = −1) is introduced so that every quadratic has roots.

**Key facts**
1. A complex number is a + ib with a, b real; the set of complex numbers is C and R ⊂ C.
2. With i, x² = −4 gives x = ±2i.
3. Square roots of negative numbers: √(−a) = i√a for a > 0.
4. Complex numbers have no ordering (no < or >).

**Worked example.** Solve x² + 9 = 0: x² = −9, x = ±3i.

**Common errors.** Using √(−4) × √(−9) = √36 = 6 (correct: 2i × 3i = −6).


### 4.2 Algebraic properties of complex numbers

**Definition.** A **complex number** is z = a + ib, where a, b ∈ R and i = √(−1) (i² = −1). a is the **real part** Re(z), b the **imaginary part** Im(z). Two complex numbers are equal iff their real and imaginary parts are equal.

**Key facts**
1. Addition and subtraction: (a + ib) ± (c + id) = (a ± c) + i(b ± d).
2. Multiplication: (a + ib)(c + id) = (ac − bd) + i(ad + bc).
3. **Conjugate** z̄ = a − ib; z z̄ = a² + b²; z + z̄ = 2a.
4. Division: z₁/z₂ = z₁ z̄₂/(z₂ z̄₂): multiply numerator and denominator by the conjugate of the denominator.
5. Powers of i: i⁴ᵏ = 1, i⁴ᵏ⁺¹ = i, i⁴ᵏ⁺² = −1, i⁴ᵏ⁺³ = −i. The inverse of z is z̄/(a² + b²).
6. Complex numbers are not ordered: "z₁ < z₂" has no meaning.

**Worked example.** (a) (2 + 3i)(1 − 2i) = 2 − 4i + 3i − 6i² = 2 − i + 6 = 8 − i. (b) (3 + 2i)/(1 − i) = (3 + 2i)(1 + i)/(1 + 1) = (3 + 3i + 2i + 2i²)/2 = (1 + 5i)/2. (c) i⁵⁷ = i⁵⁶ · i = (i⁴)¹⁴ · i = i.

**Common errors.** Writing √(−4)·√(−9) = √36 = 6 (correct: 2i × 3i = −6); forgetting i² = −1; not rationalising the denominator.

> **🧠 Mnemonic — Powers of i cycle**
> **"i, minus one, minus i, one — then round again"**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1; cycle length 4
> *Why it sticks:* a quarter-turn each step round the Argand plane; remainder of n ÷ 4 picks the value.


### 4.3 Argand plane and polar representation

#### Modulus and argument

**Definition.** The **modulus** of z = a + ib is |z| = √(a² + b²). The **argument** arg z is the angle θ that the line from the origin to (a, b) makes with the positive real axis; the **principal argument** lies in (−π, π].

**Key facts**
1. |z| ≥ 0; |z| = |z̄|; |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z₁ + z₂| ≤ |z₁| + |z₂|.
2. tan α = |b/a| defines the reference angle α. Then θ = α (Q1), π − α (Q2), −(π − α) (Q3), −α (Q4).
3. For z = 0 the argument is undefined.

**Worked example.** For z = −1 + i√3: |z| = √(1 + 3) = 2. tan α = √3/1 so α = π/3; the point is in Q2, so arg z = π − π/3 = 2π/3. For z = −1 − i: |z| = √2, α = π/4, Q3 so arg z = −3π/4.

**Common errors.** Using θ = tan⁻¹(b/a) blindly without checking the quadrant; writing |z| = a + b.

#### Argand plane and polar form

**Definition.** The **Argand (complex) plane** represents z = a + ib as the point (a, b); the x-axis is the real axis and the y-axis the imaginary axis. The **polar form** is z = r(cos θ + i sin θ), r = |z|, θ = arg z.

**Key facts**
1. Conjugate z̄ is the reflection of z in the real axis; −z is its reflection in the origin.
2. |z₁ − z₂| is the distance between the points z₁ and z₂.
3. Multiplying moduli and adding arguments: z₁z₂ has modulus r₁r₂ and argument θ₁ + θ₂ (mod 2π).
4. Pure real numbers lie on the real axis; pure imaginary numbers (a = 0) on the imaginary axis.

**Worked example.** Express z = 1 + i in polar form: r = √2, θ = π/4, so z = √2(cos π/4 + i sin π/4). Check: √2 × 1/√2 = 1 and √2 × 1/√2 = 1. Also z = −√3 + i = 2(cos 5π/6 + i sin 5π/6).

**Common errors.** Mistaking the polar form of a negative real number (z = −3 has θ = π, not 0); ignoring the quadrant.


### 4.4 Statement of the Fundamental Theorem of Algebra

**Definition.** **Fundamental Theorem of Algebra:** every non-constant polynomial with complex coefficients has at least one root in the complex numbers (statement only; proof is beyond this course).

**Key facts**
1. A polynomial of degree n has exactly n complex roots, counted with multiplicity.
2. If the coefficients are real, non-real roots occur in conjugate pairs.
3. A quadratic with real coefficients has two real roots or a conjugate pair.

**Worked example.** x³ − 1 = 0 has degree 3, so three roots: 1 and (−1 ± i√3)/2.

**Common errors.** Thinking that a polynomial with real coefficients has all real roots.


### 4.5 Solution of quadratic equations (with real coefficients) in the complex number system

**Definition.** A **quadratic equation** ax² + bx + c = 0 (a ≠ 0) has the **discriminant** D = b² − 4ac and roots x = (−b ± √D)/(2a).

**Key facts**
1. D > 0: two distinct real roots; D = 0: equal real roots; D < 0: two complex conjugate roots (−b ± i√(4ac − b²))/(2a).
2. Sum of roots = −b/a; product = c/a.
3. For real coefficients, complex roots come in conjugate pairs.

**Worked example.** Solve x² + x + 1 = 0. D = 1 − 4 = −3, so x = (−1 ± i√3)/2. Sum = −1 (= −b/a), product = (1 + 3)/4 = 1 (= c/a). Another: 2x² − 4x + 3 = 0 gives D = 16 − 24 = −8, x = (4 ± 2i√2)/4 = 1 ± i/√2.

**Common errors.** Forgetting the ± or the 2a in the denominator; writing √D when D is negative as an error rather than as i√|D|.


### 4.6 Square root of a complex number

**Definition.** To find √(a + ib) set (x + iy)² = a + ib, so x² − y² = a and 2xy = b, and solve for real x, y.

**Key facts**
1. Use also x² + y² = √(a² + b²) = |z|.
2. Two square roots exist and they differ by a sign.
3. Choose signs so that the product xy has the sign of b.

**Worked example.** Find √(3 + 4i). |z| = 5. So x² − y² = 3 and x² + y² = 5 ⇒ x² = 4, y² = 1. 2xy = 4 > 0, so x and y have the same sign: roots ±(2 + i). Check: (2 + i)² = 4 + 4i − 1 = 3 + 4i.

**Common errors.** Forgetting the second root; giving x and y with the wrong relative sign.


---

## Unit 4A — Principle of Mathematical Induction (PCM list, Unit 4)

### 4A.1 Process of proof by induction; natural numbers as the least inductive subset of the real numbers

**Definition.** **Mathematical induction** is a method of proving that a statement P(n) is true for every natural number n. A subset S of ℝ is **inductive** if 1 ∈ S and whenever x ∈ S, then x + 1 ∈ S. The set ℕ of natural numbers is the **least (smallest) inductive subset** of ℝ: every inductive set contains ℕ.

**Key facts**
1. Because ℕ is the smallest inductive set, if the set of n for which P(n) is true is inductive then it must contain all of ℕ.
2. The method has two steps: **base case** (verify P(1) or the first stated value) and **inductive step** (assume P(k) true and prove P(k + 1) true).
3. Both steps are necessary: base without induction proves only finitely many cases; induction without base can "prove" false statements.
4. The assumption "P(k) is true" is called the **induction hypothesis**.

**Rules.** To prove P(n) for all n ≥ n₀, check P(n₀) and prove P(k) ⇒ P(k+1) for k ≥ n₀.

**Worked example.** Show that the set S = {n ∈ ℕ : n ≥ 1} is inductive: 1 ∈ S and if x ∈ S then x + 1 ≥ 2 ≥ 1, so x + 1 ∈ S.

**Common errors**
- Proving the inductive step without a base case, or vice versa.
- Assuming P(k + 1) in the proof of P(k + 1).

> **🧠 Mnemonic — The induction ladder**
> **"Step on the first rung, then show every rung leads to the next"**
> First rung = base case; rung k to k+1 = inductive step
> *Why it sticks:* a ladder is climbable only if you can step on the first rung and from any rung to the next.

### 4A.2 The principle of mathematical induction and simple applications

**Definition.** **Principle of Mathematical Induction (PMI):** if P(n) is a statement for each n ∈ ℕ such that (i) P(1) is true, and (ii) whenever P(k) is true, P(k + 1) is also true, then P(n) is true for every n ∈ ℕ.

**Key facts**
1. Standard results proved by PMI: sum of first n natural numbers 1 + 2 + … + n = n(n + 1)/2; sum of squares 1² + 2² + … + n² = n(n + 1)(2n + 1)/6; sum of cubes 1³ + … + n³ = [n(n + 1)/2]²; sum of first n odd numbers = n².
2. Divisibility results: e.g., n(n² + 5) is divisible by 6; 7ⁿ − 3ⁿ is divisible by 4; 10ⁿ + 3·4ⁿ⁺² + 5 is divisible by 9.
3. Inequality results: 2ⁿ > n; (1 + x)ⁿ ≥ 1 + nx for x > −1 (Bernoulli's inequality); n! > 2ⁿ for n ≥ 4.
4. A variant starts at n₀ instead of 1 ("shifted base").

**Rules.** Method: (1) State P(n). (2) Verify P(1). (3) Assume P(k). (4) Prove P(k + 1) using P(k). (5) Conclude.

**Worked example.** Prove 1 + 3 + 5 + … + (2n − 1) = n².
P(1): LHS = 1, RHS = 1² = 1. True.
Assume P(k): 1 + 3 + … + (2k − 1) = k².
Add the next term (2k + 1): k² + (2k + 1) = (k + 1)² = RHS of P(k + 1). So P(k + 1) holds. By PMI the result is true for all n ∈ ℕ.

**Common errors**
- Not using the induction hypothesis at all in the step.
- Forgetting the base case.
- In divisibility, failing to write the expression as (multiple of the divisor) + (term already divisible).

> **🧠 Mnemonic — Steps of a PMI proof**
> **"BASIC": Base, Assume, Show, Induction concludes**
> B — Base case P(1)
> A — Assume P(k)
> S — Show P(k + 1)
> IC — Induction Concludes for all n
> *Why it sticks:* induction is "basic" once the routine is learnt.

---

## Unit 5 — Linear Inequalities (published weight 5)


### 5.1 Linear inequalities

**Definition.** A **linear inequality** is a statement that compares two linear expressions using <, >, ≤ or ≥, such as ax + b < c or ax + by ≤ c.

**Key facts**
1. Types: strict (<, >) and slack (≤, ≥).
2. One variable: the solution set is an interval on the number line.
3. Two variables: the solution is a half-plane in the coordinate plane.
4. Rules: add/subtract the same number freely; multiply/divide by a negative number reverses the sign.

**Worked example.** 3x + 8 > 2 ⇒ 3x > −6 ⇒ x > −2. Solution set (−2, ∞).

**Common errors.** Treating inequalities like equations and forgetting to reverse the sign.


### 5.2 Algebraic solutions in one variable and representation on the number line

**Definition.** A **linear inequality** in one variable is an inequality of the form ax + b < 0 (or >, ≤, ≥), a ≠ 0. A solution is any real value that makes it true; the **solution set** is usually an interval.

**Key facts**
1. Equal numbers may be added to or subtracted from both sides without changing the sense.
2. Both sides may be multiplied or divided by a **positive** number without change.
3. Multiplying or dividing both sides by a **negative** number **reverses** the inequality.
4. Absolute value: |x| < a ⇔ −a < x < a; |x| ≥ a ⇔ x ≤ −a or x ≥ a (a > 0).
5. On a number line a filled dot means "included" (≤, ≥); an open dot means "excluded" (<, >). Over N the solution is a list of natural numbers; over R it is an interval.
6. Two inequalities in the same variable are solved together by taking the intersection of their solution sets (a system).

**Worked example.** (a) 3x − 2 < 2x + 1 ⇒ x < 3. Over R: (−∞, 3). Over N: {1, 2}. (b) −5 ≤ (2 − 3x)/4 ≤ 9 ⇒ −20 ≤ 2 − 3x ≤ 36 ⇒ −22 ≤ −3x ≤ 34 ⇒ (divide by −3, reverse) 22/3 ≥ x ≥ −34/3, i.e. x ∈ [−34/3, 22/3]. (c) |x − 2| ≤ 5 ⇒ −5 ≤ x − 2 ≤ 5 ⇒ x ∈ [−3, 7]. (d) System: x + 1 > 0 and 2x < 8 ⇒ x > −1 and x < 4 ⇒ (−1, 4).

**Common errors.** Not reversing the sign when dividing by a negative; using a filled dot for a strict inequality; writing the interval from large to small.

> **🧠 Mnemonic — Inequality sign reversal**
> **"Multiply by minus, flip the sign, or your answer won't be fine."**
> × or ÷ by a negative number reverses < to > and ≤ to ≥
> *Why it sticks:* the rhyme fires at exactly the step where marks are lost.


### 5.3 Graphical solution of linear inequalities in two variables

**Definition.** To solve ax + by ≤ c graphically, draw the **boundary line** ax + by = c and shade the half-plane that satisfies the inequality.

**Key facts**
1. Draw the line solid for ≤ or ≥, dashed for < or >.
2. Pick a test point, usually the origin (0, 0) if it is not on the line; if it satisfies the inequality shade its side, else the other side.
3. x ≥ 0 and y ≥ 0 restrict the region to the first quadrant.

**Worked example.** Solve 2x + 3y ≤ 6. Line through (3, 0) and (0, 2). Test (0, 0): 0 ≤ 6 is true, so shade the side containing the origin, with a solid line.

**Common errors.** Using a solid line for a strict inequality; shading the wrong side by not testing.


### 5.4 Graphical method of finding a solution of a system of linear inequalities in two variables

**Definition.** The solution of a **system** of inequalities is the **common region** (intersection) of the half-planes of all the inequalities.

**Key facts**
1. Draw each boundary line and shade the half-plane; the region shaded by all is the feasible region.
2. If there is no common region the system has no solution.
3. The region may be bounded (a polygon) or unbounded.

**Worked example.** Solve x + y ≤ 4, x ≥ 0, y ≥ 0. The region is the triangle with vertices (0, 0), (4, 0), (0, 4) and its interior.

**Common errors.** Shading each inequality separately and not looking for the overlap.


---

## Unit 6 — Permutations and Combinations (published weight 7)


### 6.1 The fundamental principle of counting

**Definition.** The **multiplication principle:** if one job can be done in m ways and, after it, a second job in n ways, the two jobs in sequence can be done in m × n ways. The **addition principle:** if two jobs cannot be done together and can be done in m and n ways respectively, either job can be done in m + n ways.

**Key facts**
1. Extends to any number of jobs.
2. Factorial: n! = n(n − 1)(n − 2) ... 3·2·1, 0! = 1, n! = n (n − 1)!.
3. "And/then" means multiply; "or/either" means add.

**Worked example.** A 3-digit number is formed from the digits 1–5 with no repetition. Hundreds: 5 ways; tens: 4; units: 3. Total 5 × 4 × 3 = 60. With repetition allowed: 5 × 5 × 5 = 125. Even numbers (no repetition): units digit from {2, 4}: 2 ways, then hundreds 4, tens 3 ⇒ 2 × 4 × 3 = 24.

**Common errors.** Adding where jobs happen in sequence; ignoring the restricted position (choose the restricted place first); forgetting that 0! = 1.

> **🧠 Mnemonic — Multiply or add?**
> **"AND is a chain (×), OR is a fork (+)"**
> Steps one after another (this AND that) multiply
> Alternatives (this OR that) add
> *Why it sticks:* a chain joins links in sequence; a fork offers separate paths.


### 6.2 Factorial n

**Definition.** **n!** (factorial n) = n × (n − 1) × ... × 3 × 2 × 1 for a positive integer n, with 0! = 1.

**Key facts**
1. n! = n × (n − 1)!.
2. Useful: 5! = 120, 6! = 720, 7! = 5040.
3. n!/(n − r)! = n(n − 1)...(n − r + 1).

**Worked example.** 8!/6! = 8 × 7 = 56. 5!/(3! 2!) = 120/12 = 10.

**Common errors.** Writing 0! = 0; cancelling factorials incorrectly, e.g. treating (n − 1)! as n! − 1.


### 6.3 Permutations

**Definition.** A **permutation** is an arrangement of objects in a definite order. ⁿPᵣ is the number of arrangements of r objects chosen from n distinct objects (0 ≤ r ≤ n).

**Key facts**
1. ⁿPᵣ = n!/(n − r)! = n(n − 1)(n − 2) ... (n − r + 1).
2. ⁿPₙ = n!; ⁿP₀ = 1; ⁿP₁ = n.
3. With repetition allowed (r places): nʳ.
4. Arrangements of n objects where p are alike of one kind, q alike of another, r alike of a third: n!/(p! q! r!).

**Worked example.** (a) ⁷P₃ = 7 × 6 × 5 = 210. (b) Arrangements of the letters of MISSISSIPPI: 11 letters with I ×4, S ×4, P ×2, M ×1. Count = 11!/(4! 4! 2!) = 39916800/(24 × 24 × 2) = 39916800/1152 = 34650. (c) Words from the letters of "DELHI" (5 distinct) = 5! = 120.

**Common errors.** Using ⁿPᵣ when the order does not matter; forgetting to divide by the factorials of repeated letters; computing n! when only r are selected.

> **🧠 Mnemonic — Permutation vs combination**
> **"Permutation = Position, Combination = Committee"**
> P — Position matters (order counts: ranks, passwords, arrangements)
> C — Committee: no order (teams, hands of cards, selections)
> *Why it sticks:* a committee does not care who sits where; a queue does.


### 6.4 Combinations

**Definition.** A **combination** is a selection of objects where order is irrelevant. ⁿCᵣ is the number of ways to choose r objects from n distinct objects.

**Key facts**
1. ⁿCᵣ = n!/(r!(n − r)!) = ⁿPᵣ/r!.
2. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿC₀ = ⁿCₙ = 1; ⁿC₁ = n.
3. ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ (Pascal's rule).
4. If ⁿCₐ = ⁿC_b then a = b or a + b = n.

**Worked example.** From 5 men and 4 women a committee of 3 is chosen. All: ⁹C₃ = 9·8·7/6 = 84. Exactly 2 men and 1 woman: ⁵C₂ × ⁴C₁ = 10 × 4 = 40. At least one woman = total − all men = 84 − ⁵C₃ = 84 − 10 = 74. Also check Pascal: ⁹C₃ = ⁸C₃ + ⁸C₂ = 56 + 28 = 84.

**Common errors.** Not applying "total minus complement" for "at least" problems; confusing ⁿCᵣ with ⁿPᵣ; adding instead of multiplying separate selections.


### 6.5 Derivation of formulae for nPr and nCr and their connections

**Definition.** **ⁿPᵣ** counts the ordered selections of r objects from n distinct objects; **ⁿCᵣ** counts the unordered ones. They are connected by ⁿPᵣ = r! × ⁿCᵣ.

**Key facts**
1. Derivation of nPr: n choices for the first place, n − 1 for the second, ..., n − r + 1 for the rth: ⁿPᵣ = n(n − 1)...(n − r + 1) = n!/(n − r)!.
2. Each combination of r objects can be arranged in r! ways, so ⁿPᵣ = ⁿCᵣ × r! ⇒ ⁿCᵣ = n!/[r!(n − r)!].
3. ⁿCᵣ = ⁿCₙ₋ᵣ and ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.

**Worked example.** ⁶P₂ = 30 and ⁶C₂ = 15; indeed 30 = 2! × 15.

**Common errors.** Using the same formula for ordered and unordered selection.


### 6.6 Simple applications of permutations and combinations

**Definition.** Applications include arranging letters, forming committees, and counting numbers with restrictions.

**Key facts**
1. For arrangements with repeated letters divide by the factorials of repeats.
2. For 'at least' problems, subtract the complement from the total.
3. For restricted places, fill the restricted place first.
4. Selections: choose first, then arrange if order matters.

**Worked example.** Arrange the letters of 'MATH': 4! = 24 words. A committee of 3 from 6: ⁶C₃ = 20. Words of 'LEVEL': 5!/(2! 2!) = 30.

**Common errors.** Counting an unordered selection with permutations; ignoring repeats.


---

## Unit 7 — Binomial Theorem (published weight 6)


### 7.1 History, statement and proof of the binomial theorem for positive integral indices

**Definition.** For any positive integer n, **(a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + ... + ⁿCₙbⁿ** = Σ ⁿCₖ aⁿ⁻ᵏ bᵏ (k = 0 to n).

**Key facts**
1. The expansion has n + 1 terms; the power of a falls from n to 0 while that of b rises from 0 to n; the powers in each term sum to n.
2. Coefficients ⁿCₖ are symmetric: ⁿCₖ = ⁿCₙ₋ₖ. They form row n of **Pascal's triangle** (1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1).
3. (a − b)ⁿ has alternating signs: Σ (−1)ᵏ ⁿCₖ aⁿ⁻ᵏ bᵏ.
4. Sum of coefficients of (1 + x)ⁿ is 2ⁿ (put x = 1); ⁿC₀ − ⁿC₁ + ... = 0 (put x = −1).

**Worked example.** Expand (2x − 3)⁴. Terms: ⁴C₀(2x)⁴ = 16x⁴; −⁴C₁(2x)³(3) = −4 × 8x³ × 3 = −96x³; ⁴C₂(2x)²(9) = 6 × 4x² × 9 = 216x²; −⁴C₃(2x)(27) = −4 × 2x × 27 = −216x; ⁴C₄ × 81 = 81. Result: 16x⁴ − 96x³ + 216x² − 216x + 81. Check at x = 1: (2 − 3)⁴ = 1 and 16 − 96 + 216 − 216 + 81 = 1.

**Common errors.** Dropping the coefficient inside brackets (e.g. (2x)³ = 2x³ instead of 8x³); forgetting the alternating signs for (a − b)ⁿ; miscounting terms (n, not n + 1).

> **🧠 Mnemonic — Pascal's triangle**
> **"Each number is the sum of the two above it"**
> Row n of the triangle = ⁿC₀, ⁿC₁, ..., ⁿCₙ; edges are always 1
> *Why it sticks:* a pyramid of stones, each resting on the two beneath; it is Pascal's rule ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ drawn.

#### History and proof sketch

The coefficients were known to ancient Indian mathematicians (Pingala's *meru-prastara*, c. 200 BCE, a form of the triangle now called Pascal's) and to Chinese and Persian mathematicians; the triangle bears Blaise Pascal's name in Europe. Proof sketch by induction: assume (a + b)ᵏ = Σ ᵏCⱼ aᵏ⁻ʲ bʲ. Multiplying by (a + b) and collecting the coefficient of aᵏ⁺¹⁻ʲ bʲ gives ᵏCⱼ + ᵏCⱼ₋₁ = ᵏ⁺¹Cⱼ, so the formula holds for k + 1; it holds for k = 1, hence for all positive integers n.

> ⚠️ Unverified — the Pingala attribution is the standard history-of-mathematics account; the exact history paragraph set in the RBSE-prescribed textbook was not checked.


### 7.2 Pascal's triangle

**Definition.** **Pascal's triangle** is a triangular arrangement of numbers in which each number is the sum of the two numbers above it; row n lists the binomial coefficients ⁿC₀, ⁿC₁, ..., ⁿCₙ.

**Key facts**
1. Rows: 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 / 1 5 10 10 5 1.
2. Row sums are powers of 2: 1, 2, 4, 8, 16, 32 (sum = 2ⁿ).
3. Edges are always 1; every row is symmetric.
4. It follows from ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.

**Worked example.** Use row 4 to expand (a + b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴. Row 5 gives the coefficients 1, 5, 10, 10, 5, 1.

**Common errors.** Starting the row numbering from 1 instead of 0; mis-adding in the triangle.


### 7.3 General and middle term in a binomial expansion

**Definition.** The **general term** of (a + b)ⁿ is **Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ** (r = 0, 1, ..., n). The **middle term(s)** lie at the centre of the expansion.

**Key facts**
1. If n is even there is one middle term, the (n/2 + 1)th.
2. If n is odd there are two middle terms, the ((n + 1)/2)th and ((n + 3)/2)th.
3. The term independent of x is found by setting the power of x to 0 in the general term.
4. The ratio Tᵣ₊₁/Tᵣ = (n − r + 1)/r · b/a helps find the numerically greatest term.

**Worked example.** (a) 5th term of (x + 2)⁷ is T₅ = T₄₊₁ = ⁷C₄ x³ 2⁴ = 35 × 16 x³ = 560x³. (b) Term independent of x in (x² + 1/x)⁹: Tᵣ₊₁ = ⁹Cᵣ (x²)⁹⁻ʳ (1/x)ʳ = ⁹Cᵣ x¹⁸⁻³ʳ. Set 18 − 3r = 0 ⇒ r = 6, term = ⁹C₆ = 84. (c) Middle term of (1 + x)⁸: n = 8 even, T₅ = ⁸C₄ x⁴ = 70x⁴.

**Common errors.** Using Tᵣ instead of Tᵣ₊₁ (the "r + 1" trap); losing the sign of b; ignoring the coefficient of b when it is not 1.

> **🧠 Mnemonic — Which term is which**
> **"Tr-plus-one, r starts at zero"**
> T₁ is the term with r = 0, so the rth term is Tᵣ = ⁿCᵣ₋₁ aⁿ⁻ʳ⁺¹ bʳ⁻¹
> *Why it sticks:* the subscript is always one ahead of the b-power, as the first term has none.


### 7.4 Simple applications of the binomial theorem

**Definition.** The theorem helps to find approximate values of numbers near 1, to prove divisibility and to find specific coefficients.

**Key facts**
1. (1 + x)ⁿ ≈ 1 + nx when x is very small.
2. To test divisibility, write the number as (a + b)ⁿ with a multiple of the divisor.
3. Coefficient of xᵏ is found from the general term.

**Worked example.** (1.01)⁵ = (1 + 0.01)⁵ = 1 + 5(0.01) + 10(0.0001) + ... ≈ 1.0510. Also 11⁹ − 1 = (10 + 1)⁹ − 1 = 10⁹ + 9·10⁸ + ... + 9·10: divisible by 10.

**Common errors.** Using too few terms when the correction is not small.


---

## Unit 8 — Sequence and Series (published weight 7)


### 8.1 Sequence and series

**Definition.** A **sequence** is a list of numbers in a definite order, a₁, a₂, a₃, ..., aₙ, ...; a **series** is the sum a₁ + a₂ + ... + aₙ of its terms.

**Key facts**
1. A sequence is finite or infinite.
2. The general term aₙ is a function of n.
3. Fibonacci: 1, 1, 2, 3, 5, 8, ... (aₙ = aₙ₋₁ + aₙ₋₂).
4. Sigma notation: Σ aₖ.

**Worked example.** For aₙ = 2n + 1: 3, 5, 7, 9, ... The series of the first four terms is 3 + 5 + 7 + 9 = 24.

**Common errors.** Confusing a sequence (a list) with a series (a sum).


### 8.2 Arithmetic progression and arithmetic mean

**Definition.** An **arithmetic progression (AP)** is a sequence in which the difference d between consecutive terms is constant: a, a + d, a + 2d, ...

**Key facts**
1. nth term: **aₙ = a + (n − 1)d**.
2. Sum of first n terms: **Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)**, l = last term.
3. **Arithmetic mean** of a and b: A = (a + b)/2. n AMs between a and b: common difference d = (b − a)/(n + 1).
4. Three terms in AP: a − d, a, a + d. If a, b, c are in AP then 2b = a + c.
5. Sums: Σk = n(n + 1)/2; Σk² = n(n + 1)(2n + 1)/6; Σk³ = [n(n + 1)/2]².

**Worked example.** AP 3, 7, 11, ...: a = 3, d = 4. a₂₀ = 3 + 19 × 4 = 79. S₂₀ = (20/2)(2 × 3 + 19 × 4) = 10 × 82 = 820. Cross-check: (20/2)(a + l) = 10 × (3 + 79) = 820. Insert 3 AMs between 4 and 20: d = 16/4 = 4, giving 4, 8, 12, 16, 20.

**Common errors.** Using n instead of (n − 1) in aₙ; mixing S₂₀ with a₂₀; sign errors when d is negative.


### 8.3 Geometric progression — general term and sum of n terms

**Definition.** A **geometric progression (GP)** has a constant ratio r between consecutive terms: a, ar, ar², ...

**Key facts**
1. nth term: **aₙ = a rⁿ⁻¹**.
2. Sum of n terms: Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1 (or a(1 − rⁿ)/(1 − r)); Sₙ = na if r = 1.
3. **Geometric mean** of a and b (positive): G = √(ab). If a, b, c are in GP then b² = ac.
4. n GMs between a and b: ratio r = (b/a)^(1/(n + 1)).

**Worked example.** GP 2, 6, 18, ...: a = 2, r = 3. a₅ = 2 × 3⁴ = 162. S₆ = 2(3⁶ − 1)/(3 − 1) = 729 − 1 = 728. Check by adding: 2 + 6 + 18 + 54 + 162 + 486 = 728. Three numbers in GP with sum 14 and product 64: a/r, a, ar ⇒ a³ = 64, a = 4; 4/r + 4 + 4r = 14 ⇒ 2r² − 5r + 2 = 0 ⇒ r = 2 or 1/2; the numbers are 2, 4, 8.

**Common errors.** Using the AP formula; applying the sum formula with r = 1; writing aₙ = a rⁿ.


### 8.4 Infinite GP and its sum

**Definition.** An **infinite GP** a + ar + ar² + ... converges only if |r| < 1, and its sum to infinity is **S∞ = a/(1 − r)**.

**Key facts**
1. If |r| ≥ 1 the sum does not exist (diverges).
2. Recurring decimals can be converted: 0.333... = 0.3/(1 − 0.1) = 1/3.
3. As n → ∞, rⁿ → 0 when |r| < 1, so Sₙ → a/(1 − r).

**Worked example.** 8 + 4 + 2 + 1 + ...: a = 8, r = 1/2, S∞ = 8/(1 − 1/2) = 16. Recurring decimal 0.272727... = 27/100 + 27/10⁴ + ...: a = 0.27, r = 0.01, S = 0.27/0.99 = 27/99 = 3/11.

**Common errors.** Using the formula with r = 2 (it diverges); forgetting to state the condition |r| < 1.


### 8.5 Geometric mean

**Definition.** The **geometric mean** of two positive numbers a and b is G = √(ab); if a, G, b are in GP then G² = ab. n GMs between a and b form a GP with ratio r = (b/a)^(1/(n + 1)).

**Key facts**
1. For n numbers, GM = (a₁a₂...aₙ)^(1/n).
2. GM lies between the two numbers.
3. GMs between a and b: a, ar, ar², ..., ar^(n+1) = b.

**Worked example.** GM of 4 and 9 is √36 = 6. Insert 2 GMs between 3 and 24: r = (24/3)^(1/3) = 2, giving 3, 6, 12, 24.

**Common errors.** Using the arithmetic mean formula; taking GM of negative numbers.


### 8.6 Relation between AM and GM

**Definition.** For positive real numbers a and b, AM = (a + b)/2 and GM = √(ab).

**Key facts**
1. **AM ≥ GM**, with equality iff a = b. Proof: (a + b)/2 − √(ab) = (√a − √b)²/2 ≥ 0.
2. For two positive numbers, AM · HM = GM² (HM = 2ab/(a + b)), hence AM ≥ GM ≥ HM.
3. If the sum of two positive numbers is fixed, their product is largest when they are equal; if the product is fixed, their sum is least when they are equal.
4. Generalisation: (a₁ + ... + aₙ)/n ≥ (a₁...aₙ)^(1/n).

**Worked example.** a = 4, b = 9: AM = 6.5, GM = √36 = 6, HM = 72/13 ≈ 5.54. So 6.5 > 6 > 5.54. Check AM · HM = 6.5 × 72/13 = 36 = GM². Application: for x > 0 the minimum of x + 1/x is 2 (when x = 1) because AM of x and 1/x is ≥ their GM = 1.

**Common errors.** Applying AM ≥ GM to negative numbers; reversing the inequality; assuming equality when a ≠ b.

> **🧠 Mnemonic — AM ≥ GM ≥ HM**
> **A ≥ G ≥ H — "Alphabetical order, biggest first"**
> A — Arithmetic mean (largest)
> G — Geometric mean
> H — Harmonic mean (smallest)
> *Why it sticks:* the means shrink in alphabetical order; equality only when the numbers are equal.

> **🧠 Mnemonic — AP versus GP**
> **"AP adds d, GP times r"**
> AP: aₙ = a + (n − 1)d (repeated addition, linear growth)
> GP: aₙ = a rⁿ⁻¹ (repeated multiplication, exponential growth)
> *Why it sticks:* the operation in the name of the step (Add or Multiply) matches the formula's shape.


### 8.7 Sum to n terms of the special series Σn, Σn² and Σn³

**Definition.** The sums of the first n natural numbers, their squares and cubes have closed forms.

**Key facts**
1. Σn = 1 + 2 + ... + n = n(n + 1)/2.
2. Σn² = n(n + 1)(2n + 1)/6.
3. Σn³ = [n(n + 1)/2]².
4. Proof of the first: write the sum forwards and backwards and add to get n(n + 1).

**Worked example.** Sum 1² + 2² + ... + 10² = 10 × 11 × 21/6 = 385. Sum 1³ + ... + 5³ = [5 × 6/2]² = 15² = 225; check 1 + 8 + 27 + 64 + 125 = 225.

**Common errors.** Using n(n + 1)/2 for the squares; forgetting to square the bracket for cubes.


---

## Unit 9 — Straight Lines (published weight 7)


### 9.1 Brief recall of two-dimensional geometry from earlier classes

**Definition.** Basic coordinate geometry formulae used in this chapter.

**Key facts**
1. Distance between (x₁, y₁), (x₂, y₂) = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Section formula (internal, ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)); midpoint = average.
3. Centroid of triangle = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).
4. Area of a triangle = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** Distance between (1, 2) and (4, 6) is √(9 + 16) = 5; midpoint (2.5, 4). Area of triangle (0, 0), (4, 0), (0, 3) = ½ × 4 × 3 = 6.

**Common errors.** Subtracting coordinates in mixed order; dropping the ½ in the area formula.


### 9.2 Shifting of origin

**Definition.** **Shifting the origin** to a new point (h, k) while keeping the axes parallel changes coordinates: if (x, y) are old and (X, Y) new, then **x = X + h, y = Y + k** (equivalently X = x − h, Y = y − k).

**Key facts**
1. The shape and distances do not change; only the equation does.
2. It is used to simplify equations, e.g. to remove first-degree terms of a conic.
3. The new origin has old coordinates (h, k).

**Worked example.** Shift the origin to (1, 2): the point (4, 6) has new coordinates (3, 4). The line y = 2x − 5 becomes Y + 2 = 2(X + 1) − 5, i.e. Y = 2X − 5.

**Common errors.** Adding instead of subtracting h and k.


### 9.3 Slope of a line and the angle between two lines

**Definition.** The **slope** m of a non-vertical line is tan θ, where θ (0° ≤ θ < 180°, θ ≠ 90°) is the angle the line makes with the positive x-axis measured anticlockwise. Through (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).

**Key facts**
1. Horizontal line: m = 0; vertical line: slope undefined.
2. Parallel lines: m₁ = m₂. Perpendicular lines: m₁m₂ = −1.
3. Angle θ between lines of slopes m₁ and m₂: tan θ = |(m₂ − m₁)/(1 + m₁m₂)|.
4. Three points are collinear iff the slopes of two pairs are equal.

**Worked example.** Slope through (1, 2) and (3, 8) = 6/2 = 3, so θ = tan⁻¹3 ≈ 71.6°. Angle between lines of slopes m₁ = 2 and m₂ = 3: tan θ = |(3 − 2)/(1 + 6)| = 1/7. Perpendicular to the line of slope 3 has slope −1/3.

**Common errors.** Using (x₂ − x₁)/(y₂ − y₁); dropping the modulus in the angle formula; claiming a vertical line has slope 0.


### 9.4 Various forms of the equation of a line — parallel to the axes, point-slope, slope-intercept, two-point, intercept and normal form

**Definition.** The equation of a straight line can be written in several forms, depending on the information given.

**Key facts**
1. **Point-slope:** y − y₁ = m(x − x₁).
2. **Two-point:** y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁).
3. **Slope-intercept:** y = mx + c (c = y-intercept).
4. **Intercept form:** x/a + y/b = 1 (x-intercept a, y-intercept b).
5. **Normal form:** x cos ω + y sin ω = p (p is the perpendicular distance from the origin, ω the angle of that perpendicular with the +x axis).
6. Axes: x-axis y = 0; y-axis x = 0; line parallel to the x-axis through (h, k): y = k; parallel to the y-axis: x = h.

**Worked example.** Line through (1, 2) and (3, 8): m = 3; y − 2 = 3(x − 1) ⇒ y = 3x − 1 ⇒ 3x − y − 1 = 0. Intercept form for a line cutting 4 on x and −3 on y: x/4 + y/(−3) = 1 ⇒ 3x − 4y = 12.

**Common errors.** Swapping the intercepts a and b; reading c as the x-intercept in y = mx + c.

> **🧠 Mnemonic — Five forms of a line**
> **"Priya Takes Some Idli Now"**
> P — Point-slope
> T — Two-point
> S — Slope-intercept
> I — Intercept form
> N — Normal form
> *Why it sticks:* the sentence matches the NCERT order, from the least to the most specialised data.


### 9.5 General equation of a line

**Definition.** The **general (standard) equation** is Ax + By + C = 0, where A and B are not both zero.

**Key facts**
1. Slope = −A/B; y-intercept = −C/B; x-intercept = −C/A.
2. Conversion to normal form: divide by ±√(A² + B²).
3. Line through the intersection of L₁ = 0 and L₂ = 0: L₁ + λL₂ = 0.
4. Parallel to Ax + By + C = 0: Ax + By + k = 0. Perpendicular: Bx − Ay + k = 0.

**Worked example.** For 3x − 4y + 12 = 0: slope = 3/4, y-intercept = 3, x-intercept = −4. Equation of the line through (2, 1) parallel to it: 3x − 4y + k = 0 with 6 − 4 + k = 0 ⇒ k = −2, i.e. 3x − 4y − 2 = 0.

**Common errors.** Using B/A as the slope; forgetting to keep C with the same sign convention.


### 9.6 Equation of a family of lines passing through the point of intersection of two lines

**Definition.** If L₁ ≡ a₁x + b₁y + c₁ = 0 and L₂ ≡ a₂x + b₂y + c₂ = 0 intersect, then **L₁ + λL₂ = 0** (λ a constant) represents every line through their point of intersection.

**Key facts**
1. For each value of λ we get one line of the family.
2. Determine λ from one extra condition (a point, a slope, or perpendicularity).
3. It saves finding the intersection point.

**Worked example.** Find the line through the intersection of x + y − 3 = 0 and 2x − y = 0 and passing through (1, 1). Write (x + y − 3) + λ(2x − y) = 0. At (1, 1): −1 + λ(1) = 0 ⇒ λ = 1. Line: 3x − 3 = 0, i.e. x = 1.

**Common errors.** Dividing a line equation inconsistently so that L₁ and L₂ are not both equal to zero.


### 9.7 Distance of a point from a line

**Definition.** The perpendicular distance of (x₁, y₁) from Ax + By + C = 0 is **d = |Ax₁ + By₁ + C|/√(A² + B²)**.

**Key facts**
1. Distance between parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0 is |C₁ − C₂|/√(A² + B²) (same A, B).
2. Distance of the origin: |C|/√(A² + B²).
3. d = 0 means the point lies on the line.

**Worked example.** Distance of (3, 4) from 3x + 4y − 5 = 0 is |9 + 16 − 5|/√(9 + 16) = 20/5 = 4. Distance between 3x + 4y + 7 = 0 and 3x + 4y − 3 = 0 is |7 − (−3)|/5 = 2.

**Common errors.** Dropping the modulus; not making the coefficients of x and y identical before using the parallel-line formula.


---

## Unit 10 — Conic Sections (published weight 7)


### 10.1 Sections of a cone — circles, ellipse, parabola, hyperbola

**Definition.** A **conic section** is the curve obtained when a plane cuts a double-napped right circular cone.

**Key facts**
1. Plane perpendicular to the axis: circle.
2. Plane slightly tilted (cutting one nappe completely): ellipse.
3. Plane parallel to a generator: parabola.
4. Plane cutting both nappes: hyperbola.

**Worked example.** A torch held vertically on a wall makes a circle of light; tilted, it makes an ellipse; tilted further, a parabola, then a hyperbola.

**Common errors.** Calling a circle a different curve from an ellipse (it is a special ellipse).


### 10.2 A point, a straight line and a pair of intersecting lines as degenerate cases of a conic section

**Definition.** When the cutting plane passes through the **vertex** of the cone, the section is a **degenerate conic**.

**Key facts**
1. Plane through the vertex meeting only the vertex: a point (degenerate circle or ellipse).
2. Plane touching along a generator: a straight line (degenerate parabola).
3. Plane through the vertex cutting both nappes: a pair of intersecting lines (degenerate hyperbola).

**Worked example.** x² + y² = 0 represents a single point (0, 0); x² − y² = 0 represents the pair of lines y = ±x.

**Common errors.** Treating degenerate cases as ordinary conics.


### 10.3 Standard equation of a circle

**Definition.** A **circle** is the locus of points at a fixed distance r (radius) from a fixed point (h, k) (centre).

**Key facts**
1. Standard equation: **(x − h)² + (y − k)² = r²**. Centre at origin: x² + y² = r².
2. General form: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g² + f² − c).
3. Conic sections arise when a double-napped cone is cut by a plane: a plane perpendicular to the axis gives a circle; slightly tilted gives an ellipse; parallel to a generator gives a parabola; a steeper plane cutting both nappes gives a hyperbola. Degenerate cases are a point, a line, a pair of lines.

**Worked example.** x² + y² − 4x + 6y − 12 = 0: 2g = −4, g = −2; 2f = 6, f = 3; centre (2, −3); r = √(4 + 9 + 12) = 5. Circle with centre (1, 2) through (4, 6): r = √(9 + 16) = 5, so (x − 1)² + (y − 2)² = 25.

**Common errors.** Taking the centre as (g, f); leaving r² on the right side but writing r instead; sign slip in (x − h).


### 10.4 Standard equation and simple properties of a parabola

**Definition.** A **parabola** is the locus of a point equidistant from a fixed point (the **focus**) and a fixed line (the **directrix**); eccentricity e = 1.

**Key facts**
1. y² = 4ax (a > 0): vertex (0, 0), focus (a, 0), directrix x = −a, axis the x-axis, latus rectum length 4a, endpoints (a, ±2a).
2. y² = −4ax opens left; x² = 4ay opens upward (focus (0, a), directrix y = −a); x² = −4ay opens downward.
3. The latus rectum is the chord through the focus perpendicular to the axis.

**Worked example.** y² = 12x ⇒ 4a = 12 ⇒ a = 3. Focus (3, 0); directrix x = −3; latus rectum 12 (endpoints (3, ±6)). For x² = −8y: 4a = 8, a = 2, opens downward, focus (0, −2), directrix y = 2.

**Common errors.** Using the coefficient 4a as a; reversing direction of opening; mislocating the directrix.


### 10.5 Standard equation and simple properties of an ellipse

**Definition.** An **ellipse** is the locus of a point whose distances from two fixed points (foci) have a constant sum 2a; equivalently e < 1.

**Key facts**
1. x²/a² + y²/b² = 1 with a > b: major axis along x (length 2a), minor axis 2b, centre origin, vertices (±a, 0), foci (±c, 0) with **c² = a² − b²**.
2. Eccentricity e = c/a = √(1 − b²/a²) (0 < e < 1). Latus rectum length 2b²/a.
3. If b > a, the major axis is along y: foci (0, ±c), c² = b² − a².
4. A circle is the limiting case e = 0 (a = b).

**Worked example.** x²/25 + y²/16 = 1: a = 5, b = 4, c² = 25 − 16 = 9, c = 3. Foci (±3, 0), vertices (±5, 0), e = 3/5, major axis 10, minor axis 8, latus rectum 2 × 16/5 = 32/5. Check: sum of distances from (0, 4) to the foci = 2 × √(9 + 16) = 10 = 2a.

**Common errors.** Using c² = a² + b²; picking the larger denominator for b² rather than a²; swapping the major axis when the larger denominator is under y².


### 10.6 Standard equation and simple properties of a hyperbola

**Definition.** A **hyperbola** is the locus of a point whose distances from two fixed points (foci) have a constant difference 2a; equivalently e > 1.

**Key facts**
1. x²/a² − y²/b² = 1: transverse axis along x (length 2a), conjugate axis 2b, vertices (±a, 0), foci (±c, 0) with **c² = a² + b²**.
2. e = c/a = √(1 + b²/a²) > 1; latus rectum 2b²/a.
3. Asymptotes y = ±(b/a)x.
4. y²/a² − x²/b² = 1 has foci (0, ±c) and the transverse axis along y. A rectangular hyperbola has a = b, e = √2.

**Worked example.** x²/9 − y²/16 = 1: a = 3, b = 4, c² = 25, c = 5. Foci (±5, 0), vertices (±3, 0), e = 5/3, transverse axis 6, conjugate axis 8, latus rectum 32/3, asymptotes y = ±(4/3)x.

**Common errors.** Using the ellipse relation c² = a² − b²; assuming a is the larger of a and b (for hyperbolas a can be smaller); the positive term decides the axis.

> **🧠 Mnemonic — Eccentricity and the c-relation**
> **"Ellipse under one, Parabola exactly one, Hyperbola over one"**
> E: e < 1 and c² = a² − b² (Ellipse takes away)
> P: e = 1
> H: e > 1 and c² = a² + b² (Hyperbola helps, adds)
> *Why it sticks:* E-P-H is alphabetical order, and e rises through 1 in that order.

> **🧠 Mnemonic — Parabola y² = 4ax data**
> **"4a is the Latus, a is the Lead"**
> 4a — length of the latus rectum
> a — distance from the vertex to both focus and directrix
> *Why it sticks:* "a" leads you to the focus (a, 0); "4a" is the width.


---

## Unit 11 — Introduction to Three-Dimensional Geometry (published weight 4)


### 11.1 Coordinate axes and coordinate planes in three dimensions

**Definition.** Three mutually perpendicular lines X′OX, Y′OY, Z′OZ meeting at the origin O form the **coordinate axes**; the planes XY, YZ, ZX are the **coordinate planes**. A point is given as (x, y, z).

**Key facts**
1. The three planes divide space into **8 octants**.
2. Origin (0, 0, 0). x-axis points (x, 0, 0); y-axis (0, y, 0); z-axis (0, 0, z). XY-plane: z = 0; YZ-plane: x = 0; ZX-plane: y = 0.
3. Octant signs: the first octant is (+,+,+). NCERT numbers octants I to VIII with the signs of (x, y, z) = (+,+,+), (−,+,+), (−,−,+), (+,−,+), (+,+,−), (−,+,−), (−,−,−), (+,−,−).
4. x-coordinate = distance from the YZ-plane, etc.

**Worked example.** The point (3, −2, 5) has x = 3, y = −2, z = 5, and the signs (+,−,+) place it in octant IV. The foot of the perpendicular on the XY-plane is (3, −2, 0); distance from the XY-plane is 5.

**Common errors.** Mixing the plane equations (XY-plane is z = 0, not x = 0); wrong octant from sign pattern.


### 11.2 Coordinates of a point

**Definition.** A point P in space is described by an ordered triple **(x, y, z)**: its signed distances from the YZ, ZX and XY planes respectively.

**Key facts**
1. The foot of the perpendicular on the xy-plane is (x, y, 0).
2. Points on the x-axis are (x, 0, 0), on the y-axis (0, y, 0), on the z-axis (0, 0, z).
3. The sign pattern of (x, y, z) fixes the octant.

**Worked example.** P(3, −2, 5): 3 units from the yz-plane, 2 units behind the zx-plane (y negative), 5 units above the xy-plane; its foot on the xy-plane is (3, −2, 0).

**Common errors.** Swapping the roles of the coordinates and planes.


### 11.3 Distance between two points

**Definition.** The distance between P(x₁, y₁, z₁) and Q(x₂, y₂, z₂) is **PQ = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]**.

**Key facts**
1. Distance from the origin: √(x² + y² + z²).
2. **Section formula** (internal division in ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n)); midpoint takes m = n = 1.
3. Centroid of a triangle: the average of the three vertices.

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): 3² + 4² + 12² = 9 + 16 + 144 = 169, distance = 13. Point dividing (1, 2, 3) and (7, 8, 9) in ratio 1 : 2: ((2·1 + 1·7)/3, (2·2 + 1·8)/3, (2·3 + 1·9)/3) = (3, 4, 5). Midpoint = (4, 5, 6).

**Common errors.** Swapping m and n in the section formula (the ratio m : n puts m with the second point); forgetting to square z-differences.

> **🧠 Mnemonic — Octant count**
> **"2 × 2 × 2 = 8"**
> Each of x, y, z is either + or −, giving 2 choices each; 2³ = 8 octants
> *Why it sticks:* counting by the multiplication principle, no table needed.


### 11.4 Section formula

**Definition.** The **section formula** gives the point dividing the segment joining A(x₁, y₁, z₁) and B(x₂, y₂, z₂) in the ratio m : n.

**Key facts**
1. Internal: ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n)).
2. External: use (mx₂ − nx₁)/(m − n) and similarly for y and z.
3. Midpoint: m = n = 1.
4. Centroid of triangle: average of the three vertices.

**Worked example.** Divide A(1, 2, 3) and B(7, 8, 9) internally in the ratio 1 : 2: ((1·7 + 2·1)/3, (1·8 + 2·2)/3, (1·9 + 2·3)/3) = (3, 4, 5).

**Common errors.** Putting m with the first point instead of the second.


---

## Unit 12 — Limits and Derivatives (published weight 9)


### 12.1 Derivative introduced as rate of change — of the distance function and geometrically

**Definition.** The **derivative** measures the instantaneous rate of change of a quantity. For a distance function s(t), ds/dt is the velocity; geometrically, dy/dx is the slope of the tangent to the curve y = f(x).

**Key facts**
1. Average rate of change over [t₁, t₂] = (s(t₂) − s(t₁))/(t₂ − t₁).
2. Instantaneous rate = limit of the average rate as the interval shrinks to zero.
3. The slope of the tangent at a point is the limit of the slope of the chord (secant) as the second point approaches the first.

**Worked example.** A car's distance is s = t² metres. Average velocity from t = 2 to t = 3 is (9 − 4)/1 = 5 m/s; at t = 2 instantaneous velocity = 2t = 4 m/s.

**Common errors.** Confusing average and instantaneous rates.


### 12.2 Intuitive idea of a limit

**Definition.** The **limit** of f(x) as x approaches a is L, written lim(x→a) f(x) = L, if f(x) gets arbitrarily close to L as x gets close to a (from both sides), whether or not f(a) is defined. The **left-hand limit** (x → a⁻) and **right-hand limit** (x → a⁺) must be equal for the limit to exist.

**Key facts**
1. **Algebra of limits:** if lim f = l and lim g = m, then lim (f ± g) = l ± m; lim (fg) = lm; lim (f/g) = l/m (m ≠ 0); lim kf = kl.
2. Standard limits: lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹; lim(x→0) sin x/x = 1 (x in radians); lim(x→0) (1 − cos x)/x = 0; lim(x→0) (1 − cos x)/x² = 1/2; lim(x→0) tan x/x = 1.
3. Evaluate by direct substitution; if the result is 0/0, factorise and cancel, rationalise, or use a standard limit.
4. For a polynomial p, lim(x→a) p(x) = p(a).
5. lim(x→a) f(x) can exist even if f(a) is undefined.

**Worked example.** (a) lim(x→3) (x² − 9)/(x − 3) = lim (x + 3) = 6. (b) lim(x→0) sin 3x/x = 3 × lim sin 3x/(3x) = 3 × 1 = 3. (c) lim(x→0) (√(1 + x) − 1)/x: multiply by the conjugate to get x/[x(√(1 + x) + 1)] = 1/(√(1 + x) + 1) → 1/2. (d) For f(x) = |x|/x, left limit at 0 is −1 and right limit is +1, so the limit does not exist.

**Common errors.** Substituting into 0/0 and writing "0" or "undefined" without simplifying; using sin x/x → 1 with x in degrees; ignoring one-sided limits.

> **🧠 Mnemonic — Standard limits**
> **"Sine over x is one; one-minus-cos over x-squared is a half"**
> lim sin x/x = 1; lim tan x/x = 1; lim (1 − cos x)/x² = 1/2; (xⁿ − aⁿ)/(x − a) → n aⁿ⁻¹
> *Why it sticks:* "half" matches 1 − cos x ≈ x²/2 for small x; the power rule limit is the derivative of xⁿ.


### 12.3 Limits of polynomials and rational functions

**Definition.** For a polynomial p, **lim(x→a) p(x) = p(a)**. For a rational function p/q, lim(x→a) p(x)/q(x) = p(a)/q(a) if q(a) ≠ 0.

**Key facts**
1. If p(a) = q(a) = 0, factorise and cancel the common factor (x − a) and then substitute.
2. lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.
3. Limits at infinity of p/q depend on the highest powers.

**Worked example.** lim(x→2) (x² − 4)/(x − 2) = lim (x + 2) = 4. lim(x→3) (x² + 1)/(x + 1) = 10/4 = 5/2.

**Common errors.** Substituting before cancelling in a 0/0 form.


### 12.4 Limits of trigonometric functions

**Definition.** The key limits are **lim(x→0) sin x/x = 1**, lim(x→0) tan x/x = 1 and lim(x→0) (1 − cos x)/x² = 1/2 (x in radians).

**Key facts**
1. Rewrite the expression so that the argument of sine matches the denominator: sin kx/x = k × (sin kx)/(kx) → k.
2. Use the identities 1 − cos x = 2 sin²(x/2).
3. The limit of sin x and cos x as x → a is sin a and cos a (continuity).

**Worked example.** lim(x→0) sin 5x/(2x) = (5/2) × lim sin 5x/(5x) = 5/2. lim(x→0) (1 − cos 2x)/x² = 2 sin²x/x² → 2.

**Common errors.** Using degrees; leaving factors out of sin kx/x.


### 12.5 Limits of exponential and logarithmic functions

**Definition.** Two standard limits: **lim(x→0) (eˣ − 1)/x = 1** and **lim(x→0) log(1 + x)/x = 1** (natural logarithm).

**Key facts**
1. More generally lim(x→0) (aˣ − 1)/x = log a.
2. eˣ is continuous, so lim(x→a) eˣ = eᵃ.
3. lim(x→∞) (1 + 1/x)ˣ = e.

**Worked example.** lim(x→0) (e^(3x) − 1)/x = 3 × lim (e^(3x) − 1)/(3x) = 3. lim(x→0) log(1 + 2x)/x = 2.

**Common errors.** Mixing base-10 and natural logs in the standard limit.


### 12.6 Definition of a derivative and its relation to the slope of the tangent of a curve

**Definition.** The **derivative** of f at x is **f′(x) = lim(h→0) [f(x + h) − f(x)]/h**, provided the limit exists. It is the instantaneous rate of change and the slope of the tangent to the curve.

**Key facts**
1. Notation: f′(x), dy/dx, Dy.
2. The derivative at a point a: f′(a) = lim(x→a) [f(x) − f(a)]/(x − a).
3. Geometrically f′(a) = slope of the tangent at (a, f(a)).
4. Differentiability at a point implies continuity there, but not conversely (e.g. |x| at 0).

**Worked example.** (a) f(x) = x²: [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x. (b) f(x) = sin x: [sin(x + h) − sin x]/h = [2cos(x + h/2) sin(h/2)]/h = cos(x + h/2) × [sin(h/2)/(h/2)] → cos x. (c) f(x) = 1/x: [1/(x + h) − 1/x]/h = −1/[x(x + h)] → −1/x².

**Common errors.** Cancelling h before it is factorised out; forgetting to take h → 0 at the end; confusing f′(x) with f(x + h) − f(x).


### 12.7 Derivative of the sum, difference, product and quotient of functions

**Definition.** Rules that give the derivative of sums, products and quotients of differentiable functions u and v.

**Key facts**
1. Constant multiple: (ku)′ = k u′. Sum/difference: (u ± v)′ = u′ ± v′.
2. **Product rule:** (uv)′ = u′v + uv′.
3. **Quotient rule:** (u/v)′ = (v u′ − u v′)/v², v ≠ 0.
4. (constant)′ = 0; (x)′ = 1.

**Worked example.** (a) y = x² sin x: u = x², v = sin x; y′ = 2x sin x + x² cos x. (b) y = (x + 1)/(x − 1): u′ = 1, v′ = 1; y′ = [(x − 1) − (x + 1)]/(x − 1)² = −2/(x − 1)². Check at x = 2: slope −2/1 = −2; y goes from 3 at x = 2 to 2.5 at x = 2.2 approximately dropping by about 0.1 per 0.05, slope ≈ −2 (consistent).

**Common errors.** Writing (uv)′ = u′v′; reversing the numerator order in the quotient rule; forgetting to square the denominator.

> **🧠 Mnemonic — Quotient rule**
> **"Low d-High minus High d-Low, square the bottom and away we go"**
> Low = denominator v, High = numerator u: (v·u′ − u·v′)/v²
> *Why it sticks:* the chant gives the order of terms and the square in the denominator.


### 12.8 Derivatives of polynomial and trigonometric functions

**Definition.** Standard derivative formulae derived from first principles.

**Key facts**
1. Power rule: d/dx (xⁿ) = n xⁿ⁻¹ (n any real number in later classes; here positive integer or rational as in the text).
2. d/dx (sin x) = cos x; d/dx (cos x) = −sin x; d/dx (tan x) = sec²x; d/dx (cot x) = −cosec²x; d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.
3. For a polynomial a₀ + a₁x + ... + aₙxⁿ the derivative is a₁ + 2a₂x + ... + n aₙxⁿ⁻¹.

**Worked example.** (a) y = 3x⁴ − 5x² + 7x − 2 ⇒ y′ = 12x³ − 10x + 7. (b) y = tan x derived with the quotient rule: (cos x · cos x − sin x · (−sin x))/cos²x = 1/cos²x = sec²x. (c) y = 2 sin x − 3 cos x ⇒ y′ = 2 cos x + 3 sin x. At x = π/2, y′ = 3.

**Common errors.** Differentiating xⁿ as n xⁿ (not lowering the power); forgetting the minus sign for cos, cot and cosec; sec² vs sec.

> **🧠 Mnemonic — Signs of trig derivatives**
> **"Co-functions are negative"**
> cos x → −sin x; cot x → −cosec²x; cosec x → −cosec x cot x
> sin, tan, sec → positive derivatives
> *Why it sticks:* every function starting with "co" (cos, cot, cosec) carries a minus in its derivative.


---

## Unit 12A — Mathematical Reasoning (PCM list, Unit 14)

### 12A.1 Mathematically acceptable statements

**Definition.** A **statement** (proposition) is a sentence that is either true or false, but not both. Statements are denoted p, q, r.

**Key facts**
1. Sentences that are questions, exclamations, orders, or open (contain a variable whose value is unspecified, e.g. "x + 3 = 5") are *not* statements until a value is given.
2. **Negation** of p, written ~p or ¬p, is "it is not the case that p". p and ~p have opposite truth values.
3. A **compound statement** is formed from simple statements by connecting words ("and", "or", "if…then", "if and only if"). The simple parts are **component statements**.
4. **Quantifiers:** "for all" (universal, ∀) and "there exists" (existential, ∃).
5. Truth tables list truth values of compound statements for every combination of truth values of components.

**Worked example.** Which of these are statements? (a) The sum of 5 and 7 is 10 — a false statement. (b) Is 3 prime? — not a statement (question). (c) x² = 4 — not a statement (open). (d) The earth is round — true statement.

**Common errors**
- Treating opinions or questions as statements.
- Writing the negation of "all" as "none" rather than "there exists at least one that is not".

> **🧠 Mnemonic — Is it a statement?**
> **"T or F, not both, not neither"**
> A statement is exactly one of True or False.
> *Why it sticks:* the rhyme "both/neither" rules out the ambiguous sentences.

### 12A.2 Connecting words and phrases — "and", "or", "implies", "if and only if", "there exists", "implied by"

**Definition.** **Connectives** link statements: **conjunction** p ∧ q ("p and q"), **disjunction** p ∨ q ("p or q"), **implication** p ⇒ q ("if p then q"), **biconditional** p ⇔ q ("p if and only if q").

**Key facts**
1. p ∧ q is true only when both p and q are true.
2. p ∨ q is false only when both p and q are false (inclusive "or"). In "exclusive or" exactly one is true.
3. p ⇒ q is false only when p is true and q is false.
4. p ⇔ q is true when p and q have the same truth value. "p if and only if q" means "p is necessary and sufficient for q": (p ⇒ q) and (q ⇒ p).
5. "p ⇒ q" can be read: p implies q; if p then q; p only if q; p is sufficient for q; q is necessary for p; q is implied by p.
6. **Negation rules (De Morgan):** ~(p ∧ q) = ~p ∨ ~q; ~(p ∨ q) = ~p ∧ ~q. The negation of "for all x, p(x)" is "there exists x such that ~p(x)", and conversely.

**Rules.** Truth table of p ⇒ q:

| p | q | p ⇒ q |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

**Worked example.** Negate "All primes are odd". Negation: "There exists a prime that is not odd" (true: 2).

**Common errors**
- Thinking that an implication with a false hypothesis is false (it is true — vacuous truth).
- Confusing "p only if q" with "p if q".

> **🧠 Mnemonic — Truth conditions**
> **"AND needs both, OR needs one, IF-THEN fails only on True-then-False"**
> *Why it sticks:* the three sentence fragments cover all three common connectives.

### 12A.3 Validating statements involving connecting words

**Definition.** **Validating** a statement means deciding whether it is true, by direct proof, contrapositive, contradiction, or counterexample.

**Key facts**
1. **Direct method:** assume p true, deduce q is true.
2. **Contrapositive method:** prove ~q ⇒ ~p instead of p ⇒ q (logically equivalent).
3. **Contradiction method:** assume the statement false (assume p true and q false) and arrive at a contradiction.
4. **Counterexample:** to show "for all x, P(x)" is false it is enough to find one x for which P(x) fails.
5. To validate "p or q": show either p true or q true (or show that if p false then q true). To validate "p and q": show both. To validate "there exists x": exhibit an x.
6. To validate "p ⇔ q": show p ⇒ q and q ⇒ p.

**Worked example.** Verify: "If x is an integer and x² is even, then x is even." By contrapositive: if x is odd, x = 2k + 1, x² = 4k² + 4k + 1 is odd. So the original statement is true.

**Common errors**
- Proving a statement by checking only a few examples.
- Using an example to prove a universal statement.

> **🧠 Mnemonic — Methods of proof**
> **"D-C-C-C: Direct, Contrapositive, Contradiction, Counterexample"**
> Direct, Contrapositive, Contradiction (to prove), Counterexample (to disprove)
> *Why it sticks:* three 'C's to prove; Counterexample disproves.

### 12A.4 Difference between contradiction, converse and contrapositive

**Definition.** For an implication **p ⇒ q**:
- **Converse:** q ⇒ p.
- **Inverse:** ~p ⇒ ~q.
- **Contrapositive:** ~q ⇒ ~p.
- **Contradiction:** a statement that is always false, or a proof method that assumes the negation and obtains an impossibility.

**Key facts**
1. An implication and its contrapositive are logically equivalent (same truth table).
2. The converse and the inverse are equivalent to each other, but not to the original statement.
3. **Contradiction:** p ∧ ~p is always false. To prove p by contradiction, assume ~p and derive a statement and its negation.
4. The negation of p ⇒ q is p ∧ ~q.

**Worked example.** For "If a number is divisible by 6 then it is divisible by 3":
Converse — "If a number is divisible by 3 then it is divisible by 6" (false, e.g., 9).
Contrapositive — "If a number is not divisible by 3 then it is not divisible by 6" (true).
Negation — "A number is divisible by 6 and not divisible by 3" (false).

**Common errors**
- Writing the contrapositive as ~p ⇒ ~q (that is the inverse).
- Believing the converse is always true.

> **🧠 Mnemonic — Forming related statements from p ⇒ q**
> **"Converse Flips, Inverse Negates, Contrapositive Does Both"**
> Converse: swap → q ⇒ p
> Inverse: negate both → ~p ⇒ ~q
> Contrapositive: swap and negate → ~q ⇒ ~p
> *Why it sticks:* the verbs match the operations — only the one that does *both* is equivalent to the original.

---

## Unit 13 — Statistics (published weight 7)


### 13.1 Measures of dispersion — range

**Definition.** **Range** = largest observation − smallest observation; it measures the spread of the data in the simplest way.

**Key facts**
1. Coefficient of range = (L − S)/(L + S).
2. It depends only on the two extreme values and is sensitive to outliers.
3. For grouped data: range = upper limit of the highest class − lower limit of the lowest class.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12: range = 13 − 4 = 9; coefficient = 9/17 ≈ 0.53.

**Common errors.** Computing the range from the mean; using it for skewed data.


### 13.2 Mean deviation of ungrouped and grouped data

**Definition.** **Dispersion** measures how scattered the data are around a central value. The **range** = largest − smallest observation. The **mean deviation** about a central value a is the mean of the absolute deviations |xᵢ − a|.

**Key facts**
1. Ungrouped data: M.D.(a) = Σ|xᵢ − a|/n.
2. Discrete frequency distribution: M.D.(a) = Σfᵢ|xᵢ − a|/N, N = Σfᵢ.
3. Continuous distribution: use class mid-points xᵢ.
4. a is either the mean x̄ or the median M; M.D. is least about the median.
5. Quartile deviation is another measure; relative measure = M.D./(mean or median).

**Rules.** Steps: (i) find the mean (or median); (ii) find |xᵢ − a|; (iii) sum, weighting by frequency; (iv) divide by n or N.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12 (n = 8). Σx = 72, so x̄ = 9. Deviations: −3, −2, 1, 3, 4, −5, −1, 3; absolute: 3, 2, 1, 3, 4, 5, 1, 3 sum = 22. M.D. = 22/8 = 2.75. Range = 13 − 4 = 9.

**Common errors.** Summing deviations without taking absolute values (the sum is 0 about the mean); dividing by N − 1; using class limits instead of mid-points.


### 13.3 Variance of ungrouped and grouped data

**Definition.** The **variance** σ² is the mean of the squared deviations from the mean.

**Key facts**
1. Ungrouped: **σ² = Σ(xᵢ − x̄)²/n = Σxᵢ²/n − x̄²**.
2. Discrete: σ² = Σfᵢ(xᵢ − x̄)²/N = Σfᵢxᵢ²/N − x̄².
3. Continuous: use mid-points; step-deviation: with yᵢ = (xᵢ − A)/h, σ² = h²[Σfᵢyᵢ²/N − (Σfᵢyᵢ/N)²].
4. Adding a constant to every observation does not change σ²; multiplying every observation by k multiplies σ² by k².
5. The units of variance are squares of the data units.

**Worked example.** Same data (n = 8, x̄ = 9): squares of deviations 9, 4, 1, 9, 16, 25, 1, 9 sum = 74. σ² = 74/8 = 9.25. Check by the shortcut: Σx² = 36 + 49 + 100 + 144 + 169 + 16 + 64 + 144 = 722; 722/8 − 81 = 90.25 − 81 = 9.25.

**Common errors.** Forgetting to subtract the square of the mean; squaring the mean of deviations; reporting variance as if it were in data units.

> **🧠 Mnemonic — Variance shortcut**
> **"Mean of the squares minus the square of the mean"**
> σ² = Σx²/n − (x̄)²
> *Why it sticks:* the phrase names the two operations in their order.


### 13.4 Standard deviation of ungrouped and grouped data

**Definition.** The **standard deviation** is the positive square root of the variance, **σ = √variance**, expressed in the same units as the data.

**Key facts**
1. For discrete data: σ = (1/N)√(NΣfᵢxᵢ² − (Σfᵢxᵢ)²).
2. **Coefficient of variation** C.V. = (σ/x̄) × 100%. The series with the smaller C.V. is more consistent (less variable).
3. Rule of thumb: for a normal-looking series most data lie within x̄ ± 2σ (qualitative remark only, not examined).

**Worked example.** (a) Data above: σ = √9.25 ≈ 3.04, C.V. = 3.04/9 × 100 ≈ 33.8%. (b) Grouped data: classes 0–10, 10–20, 20–30 with f = 2, 5, 3; mid-points 5, 15, 25; N = 10. x̄ = (10 + 75 + 75)/10 = 16. σ² = (2 × 121 + 5 × 1 + 3 × 81)/10 = (242 + 5 + 243)/10 = 49, so σ = 7. (c) Consistency: Series A has x̄ = 50, σ = 5 (C.V. 10%); series B has x̄ = 20, σ = 3 (C.V. 15%). A is more consistent.

**Common errors.** Comparing σ values directly when the means differ (use C.V.); not taking the square root; using class limits as x.


### 13.5 Analysis of frequency distributions with equal means but different variances

**Definition.** Two distributions may have the **same mean** but differ in **variance**; the one with the smaller variance (or SD) is more consistent and less scattered.

**Key facts**
1. Mean describes the centre; variance/SD describes the spread.
2. For equal means compare σ directly; for unequal means compare the coefficient of variation CV = σ/x̄ × 100.
3. Smaller σ means data are bunched near the mean.

**Worked example.** Marks of A: 40, 50, 60 and of B: 10, 50, 90 both have mean 50. σ²(A) = (100 + 0 + 100)/3 = 66.7; σ²(B) = (1600 + 0 + 1600)/3 = 1066.7. A is far more consistent.

**Common errors.** Concluding that equal means mean equal performance.


---

## Unit 14 — Probability (published weight 7)


### 14.1 Random experiments — outcomes and sample spaces (set representation)

**Definition.** A **random experiment** is an experiment whose outcome cannot be predicted with certainty but whose possible outcomes are known and which can be repeated under identical conditions. Each result is an **outcome**; the set of all outcomes is the **sample space** S; any subset of S is an **event**.

**Key facts**
1. Sample spaces: one coin {H, T}; two coins {HH, HT, TH, TT} (4 outcomes); n coins 2ⁿ; one die {1, ..., 6}; two dice 36; n dice 6ⁿ.
2. Types of events: **simple** (one outcome), **compound** (more than one), **sure** (the whole S), **impossible** (φ), **mutually exclusive** (A ∩ B = φ), **exhaustive** (A ∪ B ∪ ... = S), **complementary** (A′ = S − A).
3. Playing cards: 52 cards = 4 suits (spades, hearts, diamonds, clubs) × 13; 26 red, 26 black; 12 face cards (J, Q, K), 4 aces.
4. Equally likely outcomes: P(E) = n(E)/n(S).

**Worked example.** Two dice are thrown. S has 6 × 6 = 36 outcomes. E = "sum is 8": (2,6), (3,5), (4,4), (5,3), (6,2) ⇒ 5 outcomes, P(E) = 5/36. Two coins: E = "at least one head" = {HH, HT, TH}, P = 3/4.

**Common errors.** Treating HT and TH as the same outcome; counting a sample space of two dice as 21 or 12; calling mutually exclusive events "independent" (they are different ideas).

> **🧠 Mnemonic — Sample space sizes and cards**
> **"Coins double (2ⁿ), dice sixfold (6ⁿ); cards are 4 × 13 = 52"**
> Each extra coin doubles the outcomes; each extra die multiplies them by 6
> Cards: four suits of thirteen; face cards J-Q-K in each suit = 12
> *Why it sticks:* growth rate is the number of faces on the object.


### 14.2 Events — occurrence of events, 'not', 'and' and 'or' events, exhaustive events and mutually exclusive events

**Definition.** An **event** is a subset of the sample space; it occurs if the outcome belongs to it. 'Not A' = A′, 'A and B' = A ∩ B, 'A or B' = A ∪ B.

**Key facts**
1. Exhaustive events: A₁ ∪ A₂ ∪ ... = S.
2. Mutually exclusive events: A ∩ B = φ (cannot happen together).
3. Mutually exclusive and exhaustive events partition S.
4. Complementary events are always exclusive and exhaustive.

**Worked example.** Throw a die: A = even {2, 4, 6}, B = multiple of 3 {3, 6}. A ∩ B = {6}, A ∪ B = {2, 3, 4, 6}, A′ = {1, 3, 5}. A and B are not mutually exclusive because 6 is common.

**Common errors.** Calling every pair of events with no obvious link mutually exclusive.


### 14.3 Axiomatic (set-theoretic) probability and connection with theories of earlier classes

**Definition.** **Probability** is a function P that assigns to each event E of a sample space S a real number P(E) satisfying the **axioms** (Kolmogorov): (1) 0 ≤ P(E) ≤ 1; (2) P(S) = 1; (3) if E and F are mutually exclusive, P(E ∪ F) = P(E) + P(F).

**Key facts**
1. If S = {ω₁, ..., ωₙ}, the probabilities pᵢ = P(ωᵢ) satisfy pᵢ ≥ 0 and Σpᵢ = 1; P(E) = sum of probabilities of outcomes in E.
2. For equally likely outcomes pᵢ = 1/n and P(E) = n(E)/n(S).
3. P(φ) = 0; P(A′) = 1 − P(A).
4. Odds in favour of E = P(E)/P(E′).

**Worked example.** A die is loaded so that P(1) = 0.1, P(2) = 0.2, P(3) = 0.2, P(4) = 0.2, P(5) = 0.1 and P(6) = x. Axiom (2) gives x = 1 − 0.8 = 0.2. P(even) = 0.2 + 0.2 + 0.2 = 0.6; P(odd) = 1 − 0.6 = 0.4 = 0.1 + 0.2 + 0.1. Odds in favour of even = 0.6/0.4 = 3 : 2.

**Common errors.** Probabilities that exceed 1 or sum to more than 1; adding probabilities for events that are not mutually exclusive.


### 14.4 Probability of an event; probability of 'not', 'and' and 'or' events

**Definition.** Using set language on events: A ∪ B = "A or B (or both) occurs"; A ∩ B = "both occur"; A′ = "A does not occur"; A − B = A ∩ B′ = "A occurs but not B"; "neither" = A′ ∩ B′.

**Key facts**
1. **Addition theorem:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
2. If A, B are mutually exclusive: P(A ∪ B) = P(A) + P(B).
3. P(A′ ∩ B′) = P((A ∪ B)′) = 1 − P(A ∪ B) (De Morgan).
4. P(A − B) = P(A) − P(A ∩ B).
5. Three events: P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C).

**Worked example.** A card is drawn from a pack of 52. A = king, B = heart. P(A) = 4/52, P(B) = 13/52, P(A ∩ B) = 1/52 (king of hearts). P(A ∪ B) = (4 + 13 − 1)/52 = 16/52 = 4/13. P(neither) = 1 − 4/13 = 9/13. Another: if P(A) = 0.5, P(B) = 0.4 and P(A ∪ B) = 0.7, then P(A ∩ B) = 0.5 + 0.4 − 0.7 = 0.2 and P(A − B) = 0.5 − 0.2 = 0.3.

**Common errors.** Forgetting to subtract the overlap; using P(A ∩ B) = P(A)P(B) (independence is not part of this course); mixing "A or B" with "A xor B".

> **🧠 Mnemonic — Addition theorem**
> **"Add both, then take off the overlap you counted twice"**
> P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
> *Why it sticks:* two overlapping circles: the lens-shaped overlap is covered twice, so remove it once.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set nesting N ⊂ W ⊂ Z ⊂ Q ⊂ R | "Naughty Wolves Zip Quietly Round" | N — Natural; W — Whole; Z — Integers (German *Zahlen*); Q — Rational (*Quotient*); R — Real |
| 2 | De Morgan's laws | "Break the line, change the sign" | Break the line — distribute the complement bar over each set; Change the sign — ∪ becomes ∩, ∩ becomes ∪ |
| 3 | The six special graphs in textbook order | "I Can Predict Real Math Scores, Greatly" | I — Identity; C — Constant; P — Polynomial; R — Rational; M — Modulus; S — Signum; G — Greatest integer |
| 4 | Signs in the four quadrants | ASTC — "All Students Take Coffee" | A — All positive (Q1); S — Sin (and cosec) positive (Q2); T — Tan (and cot) positive (Q3); C — Cos (and sec) positive (Q4) |
| 5 | Standard angle values of sin | "0, 1, 2, 3, 4 under the root, then divide by 2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 (= 0, 1/2, 1/√2, √3/2, 1); cos is the same list read backwards. |
| 6 | Compound-angle formulae | "Sine: sin-cos, cos-sin, sign stays. Cosine: cos-cos, sin-sin, sign switches." | sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B |
| 7 | General solutions | "Sine alternates, cosine plus-minus, tan just plus" | sin: nπ + (−1)ⁿ α — the sign alternates with n; cos: 2nπ ± α — two-sided, full turns; tan: nπ + α — repeats every half turn |
| 8 | Powers of i cycle | "i, minus one, minus i, one — then round again" | i¹ = i; i² = −1; i³ = −i; i⁴ = 1; cycle length 4 |
| 9 | Inequality sign reversal | "Multiply by minus, flip the sign, or your answer won't be fine." | × or ÷ by a negative number reverses < to > and ≤ to ≥ |
| 10 | Multiply or add? | "AND is a chain (×), OR is a fork (+)" | Steps one after another (this AND that) multiply; Alternatives (this OR that) add |
| 11 | Permutation vs combination | "Permutation = Position, Combination = Committee" | P — Position matters (order counts: ranks, passwords, arrangements); C — Committee: no order (teams, hands of cards, selections) |
| 12 | Pascal's triangle | "Each number is the sum of the two above it" | Row n of the triangle = ⁿC₀, ⁿC₁, ..., ⁿCₙ; edges are always 1 |
| 13 | Which term is which | "Tr-plus-one, r starts at zero" | T₁ is the term with r = 0, so the rth term is Tᵣ = ⁿCᵣ₋₁ aⁿ⁻ʳ⁺¹ bʳ⁻¹ |
| 14 | AM ≥ GM ≥ HM | A ≥ G ≥ H — "Alphabetical order, biggest first" | A — Arithmetic mean (largest); G — Geometric mean; H — Harmonic mean (smallest) |
| 15 | AP versus GP | "AP adds d, GP times r" | AP: aₙ = a + (n − 1)d (repeated addition, linear growth); GP: aₙ = a rⁿ⁻¹ (repeated multiplication, exponential growth) |
| 16 | Five forms of a line | "Priya Takes Some Idli Now" | P — Point-slope; T — Two-point; S — Slope-intercept; I — Intercept form; N — Normal form |
| 17 | Eccentricity and the c-relation | "Ellipse under one, Parabola exactly one, Hyperbola over one" | E: e < 1 and c² = a² − b² (Ellipse takes away); P: e = 1; H: e > 1 and c² = a² + b² (Hyperbola helps, adds) |
| 18 | Parabola y² = 4ax data | "4a is the Latus, a is the Lead" | 4a — length of the latus rectum; a — distance from the vertex to both focus and directrix |
| 19 | Octant count | "2 × 2 × 2 = 8" | Each of x, y, z is either + or −, giving 2 choices each; 2³ = 8 octants |
| 20 | Standard limits | "Sine over x is one; one-minus-cos over x-squared is a half" | lim sin x/x = 1; lim tan x/x = 1; lim (1 − cos x)/x² = 1/2; (xⁿ − aⁿ)/(x − a) → n aⁿ⁻¹ |
| 21 | Quotient rule | "Low d-High minus High d-Low, square the bottom and away we go" | Low = denominator v, High = numerator u: (v·u′ − u·v′)/v² |
| 22 | Signs of trig derivatives | "Co-functions are negative" | cos x → −sin x; cot x → −cosec²x; cosec x → −cosec x cot x; sin, tan, sec → positive derivatives |
| 23 | Variance shortcut | "Mean of the squares minus the square of the mean" | σ² = Σx²/n − (x̄)² |
| 24 | Sample space sizes and cards | "Coins double (2ⁿ), dice sixfold (6ⁿ); cards are 4 × 13 = 52" | Each extra coin doubles the outcomes; each extra die multiplies them by 6; Cards: four suits of thirteen; face cards J-Q-K in each suit = 12 |
| 25 | Addition theorem | "Add both, then take off the overlap you counted twice" | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| 26 | The induction ladder | "Step on the first rung, then show every rung leads to the next" | First rung = base case; rung k to k+1 = inductive step |
| 27 | Steps of a PMI proof | "BASIC": Base, Assume, Show, Induction concludes | B — Base case P(1); A — Assume P(k); S — Show P(k + 1); IC — Induction Concludes for all n |
| 28 | Is it a statement? | "T or F, not both, not neither" | A statement is exactly one of True or False. |
| 29 | Truth conditions | "AND needs both, OR needs one, IF-THEN fails only on True-then-False" |  |
| 30 | Methods of proof | "D-C-C-C: Direct, Contrapositive, Contradiction, Counterexample" | Direct, Contrapositive, Contradiction (to prove), Counterexample (to disprove) |
| 31 | Forming related statements from p ⇒ q | "Converse Flips, Inverse Negates, Contrapositive Does Both" | Converse: swap → q ⇒ p; Inverse: negate both → ~p ⇒ ~q; Contrapositive: swap and negate → ~q ⇒ ~p |

---

## Sources

- NCERT, *Mathematics — Textbook for Class XI* (Parts I and II).
- BSER Ajmer, Class 11 *anudeshika* as transcribed in the parent syllabus files (the PDF itself could not be retrieved).
- Parent syllabus files: `../RJ_Class-11_Commerce.md` (§3.4 Mathematics, unit weights) and `../RJ_Class-11_Science-PCM.md` (§3.3 Mathematics, sub-topic lists).
