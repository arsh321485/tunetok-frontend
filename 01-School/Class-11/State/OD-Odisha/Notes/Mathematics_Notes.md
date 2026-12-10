---
notes_for: school|OD|Class-11|Science-PCM
board: CHSE Odisha (Council of Higher Secondary Education, Odisha)
level: Class 11 (+2 First Year, Science-PCM)
subject: Mathematics
textbook: Mathematics Part I and Part II (NCERT, Class XI); OSBTPP +2 Mathematics volumes (use unconfirmed, see Sources)
session: 2026-27
units_covered: 5
mnemonic_count: 26
last_written: 2026-10-12
---

# CHSE Odisha Class 11 Science (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../OD_Class-11_Science-PCM.md` §3.3 · Textbook: Mathematics Part I and Part II (NCERT, Class XI)*

## How to use these notes
The paper is one paper of 3 hours, 80 marks (180 periods), plus 20 marks internal assessment. Unit marks published by the Council: I Sets and Functions 23, II Algebra 25, III Coordinate Geometry 12, IV Calculus 8, V Statistics and Probability 12. The Council states there is no chapter-wise weightage, so cover everything. Every sub-topic named in the syllabus has its own `###` heading with Definition, Key facts, Rules, a worked example with arithmetic, Common errors and (where there is a list, order or classification) a 🧠 mnemonic with its expansion written out. All mnemonics are collected in the closing master table. Maths is written in plain text: `x^2` means x squared, `sqrt(x)` square root, `pi` is 3.14159..., `nCr` combinations.

> ⚠️ Unverified — the Council's extracted syllabus lists no Prescribed Books block for Mathematics. These notes follow the NCERT Class XI content which the syllabus topics match. Topics such as Sequences and Series, Mathematical Reasoning and Principle of Mathematical Induction are NOT listed in the Odisha syllabus and are therefore not covered here.

---

# UNIT I — SETS AND FUNCTIONS (35 periods, 23 marks)

## Chapter 1 — Sets (10 periods)

### 1.1 Sets and their representations

**Definition.** A **set** is a well-defined collection of distinct objects; the objects are its **elements**. "Well-defined" means that for any object we can decide whether it belongs. We write `a ∈ A` (belongs to) and `a ∉ A`. Sets are named with capital letters.

**Key facts**
1. **Roster (tabular) form:** elements listed in braces, separated by commas, each once, order irrelevant. `A = {1, 2, 3, 4, 5}`.
2. **Set-builder form:** a property shared by all elements. `A = {x : x ∈ N, x < 6}` read "the set of all x such that x is a natural number less than 6".
3. Standard sets: N (natural numbers 1, 2, 3, ...), W (whole numbers, with 0), Z (integers), Q (rationals), R (reals), T (irrationals). N ⊂ W ⊂ Z ⊂ Q ⊂ R.
4. Repeated elements count once: {1, 2, 2, 3} = {1, 2, 3}. Order does not matter: {1, 2, 3} = {3, 1, 2}.

**Rules.** To convert, find the common property: {2, 4, 6, 8} = {x : x = 2n, n ∈ N, n ≤ 4}.

**Worked example.** Write A = {x : x is a letter of the word "SCHOOL"} in roster form. Letters: S, C, H, O, O, L. The repeated O is written once, so A = {S, C, H, O, L} and n(A) = 5. Next, write B = {x : x ∈ Z, x^2 < 10}: x^2 < 10 gives −3 ≤ x ≤ 3 for integers, so B = {−3, −2, −1, 0, 1, 2, 3}, n(B) = 7.

**Common errors.** Counting a repeated letter twice; forgetting 0 and the negative integers when x^2 < k; confusing N with W.

> **🧠 Mnemonic — Number-set nesting N ⊂ W ⊂ Z ⊂ Q ⊂ R**
> **"Naughty Wolves Zip Quietly Round"**
> N — Natural
> W — Whole
> Z — Integers (German *Zahlen*)
> Q — Rational (*Quotient*)
> R — Real
> *Why it sticks:* each word is a bigger circle round the previous one, like ripples; read left to right as inside to outside.

### 1.2 Empty set

**Definition.** The **empty set** (null set) is the set with no element, written φ or { }.

**Key facts**
1. n(φ) = 0.
2. {φ} is NOT the empty set: it is a singleton whose only element is φ.
3. {0} is also not empty: it contains the number 0.
4. φ is a subset of every set.
5. Examples: {x : x ∈ N, 1 < x < 2}; {x : x^2 = −1, x ∈ R}.

**Worked example.** Is A = {x : x ∈ R, x^2 + 1 = 0} empty? x^2 = −1 has no real solution, so A = φ. Is B = {x : x ∈ N, x + 3 = 3} empty? x = 0 is not in N, so B = φ; but over W it would be {0}.

**Common errors.** Writing φ = {0} or φ = {φ}; forgetting that emptiness depends on the universal set (replace R by C and A above is no longer empty).

### 1.3 Finite and infinite sets

**Definition.** A set is **finite** if the counting of its elements comes to an end; otherwise it is **infinite**.

**Key facts**
1. φ is finite with 0 elements.
2. N, Z, Q, R and every interval (a, b) with a < b are infinite.
3. The set of points on a line, circle or any curve is infinite.
4. Subset of a finite set is finite; a superset of an infinite set is infinite.

**Worked example.** Classify: (i) {x : x ∈ N, x < 100} finite with 99 elements; (ii) {x : x ∈ Z, x < 5} infinite (all integers down to minus infinity); (iii) the prime numbers less than 20: {2, 3, 5, 7, 11, 13, 17, 19} finite, 8 elements.

**Common errors.** Calling a very large set "infinite" (finite means countable to an end, however large); calling the set of integers below 5 finite because it has an upper bound.

### 1.4 Equal sets

**Definition.** Sets A and B are **equal** (A = B) if they have exactly the same elements. Equivalent sets only have the same NUMBER of elements.

**Key facts**
1. A = B iff A ⊂ B and B ⊂ A.
2. Equal sets are always equivalent; equivalent sets need not be equal.
3. Equality ignores order and repetition.

**Worked example.** A = {x : x^2 − 5x + 6 = 0} and B = {2, 3}. Solving, (x − 2)(x − 3) = 0 so A = {2, 3} = B. Now C = {a, b} has two elements like B, so C is equivalent to B but C ≠ B.

**Common errors.** Declaring two sets equal because they have the same number of elements; forgetting to remove duplicates before comparing.

### 1.5 Subsets

**Definition.** A is a **subset** of B (A ⊂ B) if every element of A is also an element of B. A is a **proper subset** if A ⊂ B and A ≠ B. The **power set** P(A) is the set of all subsets of A.

**Key facts**
1. Every set is a subset of itself; φ is a subset of every set.
2. If n(A) = n then A has 2^n subsets, 2^n − 1 proper subsets, and n(P(A)) = 2^n.
3. N ⊂ Z ⊂ Q ⊂ R.
4. Use ⊂ between sets and ∈ between an element and a set: a ∈ A but {a} ⊂ A.

**Rules.** Subsets of {a, b, c}: φ; {a}, {b}, {c}; {a,b}, {a,c}, {b,c}; {a,b,c}. Count by size: 1, 3, 3, 1 = 8 = 2^3.

**Worked example.** A = {1, 2, 3, 4}. Subsets = 2^4 = 16; proper subsets = 15; subsets with exactly 2 elements = 4C2 = 6; non-empty proper subsets = 16 − 2 = 14.

**Common errors.** Forgetting φ or the set itself when listing; writing {a} ∈ A; counting proper subsets as 2^n.

> **🧠 Mnemonic — Number of subsets**
> **"Two to the n, minus one for proper"**
> 2^n — subsets of an n-element set (each element is "in" or "out": 2 choices, n times)
> 2^n − 1 — proper subsets (throw away the set itself)
> 2^n − 2 — non-empty proper subsets (also throw away φ)
> *Why it sticks:* picture n switches, each ON or OFF; every pattern is one subset.

### 1.6 Subsets of the set of real numbers — intervals

**Definition.** An **interval** is a subset of R containing every real between two end points. Open: (a, b) = {x : a < x < b}. Closed: [a, b] = {x : a ≤ x ≤ b}. Half-open: [a, b) = {x : a ≤ x < b}, (a, b] = {x : a < x ≤ b}.

**Key facts**
1. Round bracket ( ) excludes the end point (open circle); square bracket [ ] includes it (filled circle).
2. Length of any of these four intervals is b − a.
3. Infinite intervals: (a, ∞), [a, ∞), (−∞, b), (−∞, b], (−∞, ∞) = R. Infinity is never included, so it always takes a round bracket.
4. Intersection and union of intervals are done on the number line.

**Worked example.** Let A = [−3, 5) and B = (0, 8]. A ∩ B: common part is x > 0 and x < 5, so (0, 5). A ∪ B: from −3 (included) to 8 (included), so [−3, 8]. A − B = [−3, 0] (0 is not in B so it stays in A − B).

**Common errors.** Putting a square bracket at infinity; writing (5, 2) with the larger number first; wrongly excluding 0 in A − B.

> **🧠 Mnemonic — Bracket meaning**
> **"Square Soaks it in, Round Rejects"**
> Square [ ] — Soaks in the end point (includes, ≤ or ≥)
> Round ( ) — Rejects the end point (excludes, < or >)
> *Why it sticks:* a square box holds the point inside its corner; a round bubble lets it slip past.

### 1.7 Universal set

**Definition.** The **universal set** U is the set of all elements under discussion in a given context, of which every other set is a subset.

**Key facts**
1. U changes with the problem: for questions on integers U = Z; on school students, U = all students.
2. All complements are taken with respect to U.
3. U′ = φ and φ′ = U.

**Worked example.** For A = {2, 4, 6} with U = {1, 2, 3, 4, 5, 6, 7, 8}, A′ = {1, 3, 5, 7, 8}. If U = N then A′ = all natural numbers except 2, 4, 6, which is infinite; the complement depends on U.

**Common errors.** Taking a complement without naming U; assuming U is always R.

### 1.8 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle that represents U; overlapping regions show common elements.

**Key facts**
1. Rectangle = U; circle = a set; overlap = A ∩ B; the region outside all circles = (A ∪ B)′.
2. Disjoint sets: circles do not overlap. If A ⊂ B, circle A lies inside circle B.
3. Two sets split U into four regions (only A, only B, both, neither); three sets give eight regions.
4. Only A = n(A) − n(A ∩ B); neither = n(U) − n(A ∪ B).

**Rules.** Fill from the innermost region (the common part) outwards, subtracting as you go.

**Worked example.** In a class of 60, 35 play cricket, 25 play hockey and 10 play both. n(C ∪ H) = 35 + 25 − 10 = 50. Neither = 60 − 50 = 10. Only cricket = 35 − 10 = 25; only hockey = 25 − 10 = 15. Check: 25 + 10 + 15 + 10 = 60.

**Common errors.** Putting 35 and 25 straight into the "only" regions (they already include the overlap); forgetting the region outside the circles.

### 1.9 Union and intersection of sets

**Definition.** **Union** A ∪ B = {x : x ∈ A or x ∈ B}. **Intersection** A ∩ B = {x : x ∈ A and x ∈ B}. Sets with A ∩ B = φ are **disjoint**.

**Key facts**
1. Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A. Associative: (A ∪ B) ∪ C = A ∪ (B ∪ C), same for ∩.
2. Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
3. Identity: A ∪ φ = A, A ∩ U = A; A ∪ U = U, A ∩ φ = φ. Idempotent: A ∪ A = A = A ∩ A.
4. A ⊂ B implies A ∪ B = B and A ∩ B = A.
5. n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Three sets: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(A ∩ C) + n(A ∩ B ∩ C).

**Worked example.** In a group of 100 people 72 like tea, 43 like coffee, and each likes at least one. n(T ∪ C) = 100 = 72 + 43 − n(T ∩ C) so n(T ∩ C) = 115 − 100 = 15. Only tea = 72 − 15 = 57, only coffee = 43 − 15 = 28.

**Common errors.** Adding n(A) + n(B) without subtracting the overlap; confusing "or" (union) with "and" (intersection).

> **🧠 Mnemonic — Union and intersection symbols**
> **"∪ is a Cup that collects everything; ∩ is a Cap that covers only the common part"**
> ∪ (cup) — all elements, "or"
> ∩ (cap) — only common elements, "and"
> *Why it sticks:* a cup scoops up everything poured into it; a cap sits only where both heads overlap.

### 1.10 Difference of sets

**Definition.** The **difference** A − B = {x : x ∈ A and x ∉ B}: the elements of A that are not in B.

**Key facts**
1. A − B ≠ B − A in general; they are equal only when A = B.
2. A − B, A ∩ B and B − A are mutually disjoint and together make A ∪ B.
3. A − B = A ∩ B′.
4. n(A − B) = n(A) − n(A ∩ B).
5. A symmetric difference (A − B) ∪ (B − A) is often useful (extra, not separately listed).

**Worked example.** A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. A − B = {1, 2, 3}; B − A = {6, 7}; A ∩ B = {4, 5}. The three are disjoint and their union {1,...,7} = A ∪ B.

**Common errors.** Treating A − B as symmetric; subtracting counts without subtracting the intersection.

### 1.11 Complement of a set and its properties

**Definition.** The **complement** A′ = U − A = {x : x ∈ U, x ∉ A}.

**Key facts**
1. A ∪ A′ = U; A ∩ A′ = φ; (A′)′ = A; φ′ = U; U′ = φ.
2. **De Morgan's laws:** (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
3. A ⊂ B implies B′ ⊂ A′.
4. n(A′) = n(U) − n(A).

**Worked example.** U = {1, 2, ..., 10}, A = {1,2,3,4,5}, B = {4,5,6,7}. A ∪ B = {1,...,7}, so (A ∪ B)′ = {8, 9, 10}. A′ = {6,7,8,9,10}, B′ = {1,2,3,8,9,10}, A′ ∩ B′ = {8, 9, 10}. Both sides equal, verifying the first law.

**Common errors.** In De Morgan's laws changing the bracket but not the operation (∪ must become ∩ and vice versa); forgetting U.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the line, change the sign"**
> Break the line — distribute the complement bar over each set
> Change the sign — ∪ becomes ∩, ∩ becomes ∪
> *Why it sticks:* picture the bar as a stick that snaps over the operator and flips it.

---

## Chapter 2 — Relations and Functions (10 periods)

### 2.1 Ordered pairs

**Definition.** An **ordered pair** (a, b) has first element a and second element b. (a, b) = (c, d) iff a = c and b = d.

**Key facts**
1. (a, b) ≠ (b, a) unless a = b.
2. Used to name points in the plane.

**Worked example.** If (x + 1, 3) = (4, y − 2), then x + 1 = 4 so x = 3 and y − 2 = 3 so y = 5.

**Common errors.** Treating pairs as unordered sets; mixing up which coordinate is first.

### 2.2 Cartesian product of sets

**Definition.** The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. A × B ≠ B × A in general; A × B = B × A only if A = B or one is empty.
2. If either set is empty then A × B = φ.
3. R × R is the plane; R × R × R is 3-space.
4. A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).

**Worked example.** A = {1, 2}, B = {3, 4, 5}. A × B = {(1,3), (1,4), (1,5), (2,3), (2,4), (2,5)}. B × A starts (3,1), (3,2), ... a different set.

**Common errors.** Assuming commutativity; listing only some of the pairs; using braces instead of parentheses for each pair.

### 2.3 Number of elements in the Cartesian product of two finite sets

**Definition.** For finite sets, the number of ordered pairs in A × B is the product of the sizes.

**Key facts**
1. n(A × B) = n(A) × n(B).
2. n(A × A) = [n(A)]^2.
3. If A × B has k elements with k prime then one set has 1 element and the other k (or the product is 0 when one is empty).

**Worked example.** If n(A) = 4 and n(B) = 6, n(A × B) = 24. If A × B has 6 elements and contains (1, 3), (2, 5) and (3, 5)... then A ⊇ {1, 2, 3}, B ⊇ {3, 5}; with 6 elements, 3 × 2 = 6 so A = {1, 2, 3}, B = {3, 5}.

**Common errors.** Adding the sizes instead of multiplying; ignoring that the given pairs fix the elements.

### 2.4 Definition of relation

**Definition.** A **relation** R from A to B is any subset of A × B. If (a, b) ∈ R we write a R b; b is the **image** of a.

**Key facts**
1. If n(A) = p and n(B) = q the number of relations from A to B is 2^(pq).
2. A relation can be a set of pairs, a table, a rule or an arrow diagram.
3. A relation on A is a subset of A × A.

**Worked example.** A = {1, 2, 3, 4}; R = {(x, y) : y = x + 2, x, y ∈ A}. x = 1 gives y = 3 in A; x = 2 gives 4 in A; x = 3 gives 5 not in A; x = 4 gives 6 not in A. R = {(1,3), (2,4)}. For A = {1, 2}, B = {3, 4, 5} the number of relations is 2^6 = 64.

**Common errors.** Including pairs whose second element falls outside B; computing 2^p × 2^q instead of 2^(pq).

### 2.5 Pictorial diagrams of a relation

**Definition.** An **arrow (pictorial) diagram** draws A and B as two ovals and an arrow from a to b for each pair (a, b) in R.

**Key facts**
1. Every arrow starts in A and ends in B.
2. An element of A may have many arrows, one, or none in a relation.
3. Reading the diagram back gives the set of ordered pairs.

**Worked example.** R = {(1, 3), (2, 4)} on A = {1,2,3,4}: draw arrows 1 to 3 and 2 to 4. Elements 3 and 4 of the first oval have no outgoing arrow, so they are not in the domain.

**Common errors.** Drawing arrows from B back to A; omitting unused elements of the sets.

### 2.6 Domain, co-domain and range of a relation

**Definition.** For R from A to B: **domain** = set of all first elements; **co-domain** = B; **range** = set of second elements actually used.

**Key facts**
1. Domain ⊂ A and range ⊂ co-domain.
2. Range need not equal co-domain.

**Worked example.** R = {(1, 3), (2, 4)} from A = {1,2,3,4} to A. Domain = {1, 2}; co-domain = {1, 2, 3, 4}; range = {3, 4}.

**Common errors.** Calling the whole of B the range; listing repeated values twice.

> **🧠 Mnemonic — Domain, Co-domain, Range**
> **"DIRT: Domain In, Range Taken-out"**
> D — Domain: the inputs (first elements)
> I — In: they go in
> R — Range: the outputs actually reached
> T — Taken out of the co-domain (a subset of it)
> *Why it sticks:* a machine takes inputs from the domain and the outputs it really produces form the range, a part of the larger co-domain shelf.

### 2.7 Function as a special type of relation

**Definition.** A **function** f : A → B is a relation in which every element of A has exactly one image in B. We write y = f(x).

**Key facts**
1. Each x in A has one and only one y; two different x may share a y.
2. Not a function if some element of A has no arrow or has two arrows.
3. Vertical line test: a graph is a function if each vertical line meets it at most once.
4. Number of functions from A to B is q^p when n(A) = p and n(B) = q.

**Worked example.** A = {1, 2, 3}, B = {a, b}. R1 = {(1,a), (2,a), (3,b)} is a function. R2 = {(1,a), (1,b), (2,a), (3,b)} is not (1 has two images). R3 = {(1,a), (2,b)} is not (3 has no image). Number of functions A to B = 2^3 = 8.

**Common errors.** Believing two inputs cannot share an output; mixing the counts p^q and q^p.

### 2.8 Pictorial representation of a function

**Definition.** In an arrow diagram a function shows exactly one arrow leaving each element of the domain.

**Key facts**
1. Many-to-one and one-to-one arrow patterns are both functions; one-to-many is not.
2. Elements of the co-domain with no incoming arrow are allowed.

**Worked example.** f(x) = x^2 from A = {−2, −1, 0, 1, 2} to B = {0, 1, 2, 3, 4}. Arrows: −2 to 4, −1 to 1, 0 to 0, 1 to 1, 2 to 4. Two arrows meet at 1 and at 4 (many-to-one), still a function; 2 and 3 in B receive no arrow.

**Common errors.** Rejecting many-to-one diagrams; drawing two arrows from one input.

### 2.9 Domain, co-domain and range of a function

**Definition.** For f : A → B, **domain** = A (all permitted inputs), **co-domain** = B, **range** = {f(x) : x ∈ A}.

**Key facts**
1. For real functions the domain is the largest set of reals where the formula is defined.
2. Denominators cannot be 0; even roots need non-negative radicands; logarithms need positive arguments.
3. Range ⊂ co-domain.

**Rules.** To find a range, solve y = f(x) for x and see for which y a real x exists.

**Worked example.** f(x) = 1/(x − 3). Domain: x − 3 ≠ 0 so R − {3}. Range: y = 1/(x − 3) gives x = 3 + 1/y, defined for y ≠ 0, so range = R − {0}. For g(x) = sqrt(4 − x^2): need 4 − x^2 ≥ 0 so −2 ≤ x ≤ 2, domain [−2, 2]; sqrt takes 0 to 2 so range [0, 2].

**Common errors.** Ignoring the restriction at zero denominators; giving the range of sqrt as all reals.

### 2.10 Real-valued functions — domain and range

**Definition.** A **real-valued function** has real numbers as both domain and values: f : D → R with D ⊂ R.

**Key facts**
1. Graphed in the plane as points (x, f(x)).
2. Combine domains carefully: the domain of a combination is the intersection of the domains.

**Worked example.** f(x) = x^2 + 1 for all real x has range [1, ∞) because x^2 ≥ 0. Find domain of h(x) = sqrt(x − 1) + 1/(x − 5): need x ≥ 1 and x ≠ 5, so [1, ∞) − {5}.

**Common errors.** Stating domain by the first piece only; forgetting to intersect restrictions.

### 2.11 Constant and identity functions

**Definition.** **Constant function** f(x) = c for all x: domain R, range {c}, graph a horizontal line y = c. **Identity function** f(x) = x: domain R, range R, graph the line y = x through the origin at 45 degrees.

**Key facts**
1. Constant function is many-one; identity is one-one and onto.
2. Identity is symmetric about the line y = x; passes through (0,0).

**Worked example.** f(x) = 5: f(−3) = f(0) = f(100) = 5; range {5}. I(x) = x: I(−3) = −3, I(7) = 7.

**Common errors.** Saying range of a constant function is R; drawing the constant function as a vertical line.

### 2.12 Polynomial functions

**Definition.** A **polynomial function** f(x) = a0 + a1 x + a2 x^2 + ... + an x^n, with real coefficients and n a non-negative integer; if an ≠ 0 the degree is n.

**Key facts**
1. Domain is R. Degree 1: linear; 2: quadratic (parabola); 3: cubic.
2. A degree-n polynomial has at most n real roots.
3. Quadratic y = ax^2 + bx + c has vertex at x = −b/(2a).

**Worked example.** f(x) = x^2 − 4x + 3. Roots: (x − 1)(x − 3) = 0 so x = 1, 3. Vertex x = 4/2 = 2, f(2) = 4 − 8 + 3 = −1. Range: since a > 0, [−1, ∞).

**Common errors.** Taking the vertex x as +b/(2a); assuming range is all reals for even-degree polynomials.

### 2.13 Rational functions

**Definition.** A **rational function** is f(x) = p(x)/q(x) with polynomials p, q and q(x) ≠ 0.

**Key facts**
1. Domain: R minus the zeros of q.
2. The graph has breaks (vertical asymptotes) at the excluded points.
3. f(x) = 1/x has domain and range R − {0}; graph a hyperbola in quadrants I and III.

**Worked example.** f(x) = (x + 2)/(x^2 − 5x + 6). Denominator (x − 2)(x − 3) = 0 at x = 2, 3, so domain R − {2, 3}.

**Common errors.** Cancelling common factors and then forgetting the removed point; including zeros of the numerator as excluded points.

### 2.14 Modulus function

**Definition.** f(x) = |x| = x if x ≥ 0, and −x if x < 0.

**Key facts**
1. Domain R; range [0, ∞).
2. Graph a V shape with vertex at the origin, symmetric about the y-axis.
3. |x| < a (a > 0) means −a < x < a; |x| > a means x < −a or x > a.
4. |ab| = |a||b| and |x|^2 = x^2.

**Worked example.** f(x) = |x − 2|. At x = 5, f = 3; at x = −1, f = |−3| = 3. Solve |x − 2| < 3: −3 < x − 2 < 3 so −1 < x < 5.

**Common errors.** Saying |x| = x always; negative range; splitting |x| > a as an "and".

### 2.15 Signum function

**Definition.** sgn(x) = 1 if x > 0; 0 if x = 0; −1 if x < 0.

**Key facts**
1. Domain R; range {−1, 0, 1}.
2. Graph consists of two horizontal rays (open at the origin) and the point (0, 0).
3. x = |x| × sgn(x).

**Worked example.** sgn(−5.2) = −1; sgn(0) = 0; sgn(8) = 1. Evaluate sgn(x^2 − 4) at x = 1: 1 − 4 = −3 so −1; at x = 2: 0 so 0; at x = 3: 5 so 1.

**Common errors.** Giving sgn(0) = 1; including 0 in the range wrongly or leaving it out.

### 2.16 Exponential functions

**Definition.** f(x) = a^x with a > 0, a ≠ 1. The special case a = e (e ≈ 2.718) gives f(x) = e^x.

**Key facts**
1. Domain R; range (0, ∞).
2. Passes through (0, 1); no x-intercept; x-axis is the asymptote.
3. a > 1: increasing; 0 < a < 1: decreasing.
4. Laws: a^m a^n = a^(m+n); (a^m)^n = a^(mn); a^0 = 1; a^(−n) = 1/a^n.

**Worked example.** f(x) = 2^x: f(0) = 1, f(3) = 8, f(−2) = 1/4. Solve 2^x = 32: 32 = 2^5 so x = 5. For (1/2)^x the values decrease: 1, 0.5, 0.25.

**Common errors.** Allowing negative range values; confusing x^2 (power function) with 2^x (exponential).

### 2.17 Logarithmic functions

**Definition.** f(x) = log_a x (a > 0, a ≠ 1) is the inverse of a^x: y = log_a x means a^y = x.

**Key facts**
1. Domain (0, ∞); range R; passes through (1, 0); the y-axis is the asymptote.
2. log_a(mn) = log_a m + log_a n; log_a(m/n) = log_a m − log_a n; log_a(m^k) = k log_a m.
3. log_a a = 1; log_a 1 = 0; change of base: log_a x = log x/log a.
4. The graph is the mirror image of a^x in the line y = x.

**Worked example.** Evaluate log_2 64 = 6 since 2^6 = 64. Simplify log 5 + log 20 = log 100 = 2 (base 10). Solve log_3(x − 1) = 2: x − 1 = 9, x = 10 (valid since x − 1 = 9 > 0).

**Common errors.** Writing log(m + n) = log m + log n; ignoring domain x > 0; reversing the base and the argument.

### 2.18 Greatest integer function

**Definition.** f(x) = [x] is the greatest integer less than or equal to x.

**Key facts**
1. Domain R; range Z.
2. Step graph: constant on each interval [n, n + 1), value n, with a filled dot at the left end and open circle at the right.
3. For negative numbers [x] rounds toward minus infinity: [−2.3] = −3.
4. [x + n] = [x] + n for integer n; x − 1 < [x] ≤ x.

**Worked example.** [3.7] = 3; [−2.3] = −3; [5] = 5; [−0.5] = −1. Solve [x] = 4: 4 ≤ x < 5. Evaluate [2.5] + [−2.5] = 2 + (−3) = −1.

**Common errors.** Computing [−2.3] = −2 (that is truncation, not floor); drawing closed dots at the right end.

> **🧠 Mnemonic — Standard real functions: domain and range**
> **"Constant Is Plain, Rational Rarely, Modulus Mostly Positive, Signum Sees Three, Exponential Exceeds zero, Log Loves positives, Greatest-integer Gives integers"**
> Constant — range one value {c}
> Identity — R to R
> Polynomial — domain R
> Rational — domain excludes zeros of the denominator
> Modulus — range [0, ∞)
> Signum — range {−1, 0, 1}
> Exponential — range (0, ∞)
> Logarithmic — domain (0, ∞)
> Greatest-integer — range Z
> *Why it sticks:* one hook per function lets you rebuild the table in the exam in syllabus order.

### 2.19 Sum, difference, product and quotient of functions

**Definition.** For f, g with domains D_f, D_g: (f + g)(x) = f(x) + g(x); (f − g)(x) = f(x) − g(x); (fg)(x) = f(x) g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0. Also (kf)(x) = k f(x).

**Key facts**
1. Domain of f + g, f − g, fg is D_f ∩ D_g.
2. Domain of f/g is D_f ∩ D_g minus the points where g(x) = 0.

**Worked example.** f(x) = x^2 and g(x) = sqrt(x − 1). Common domain [1, ∞). (f + g)(5) = 25 + 2 = 27; (fg)(5) = 25 × 2 = 50; (f/g)(5) = 25/2 = 12.5; (f/g) is undefined at x = 1 since g(1) = 0, so its domain is (1, ∞).

**Common errors.** Taking the union of domains; not excluding zeros of g in the quotient; adding the domains.

---

## Chapter 3 — Trigonometric Functions (15 periods)

### 3.1 Positive and negative angles

**Definition.** An **angle** is the amount of rotation of a ray from its initial side to its terminal side. Anticlockwise rotation is **positive**; clockwise rotation is **negative**.

**Key facts**
1. Standard position: vertex at the origin, initial side along the positive x-axis.
2. One full rotation = 360 degrees = 2 pi radians; angles can exceed one rotation.
3. Coterminal angles share a terminal side and differ by multiples of 360 degrees (2 pi).
4. Quadrants I to IV are bounded by angles 0, 90, 180, 270, 360 degrees.

**Worked example.** −60 degrees and 300 degrees are coterminal (−60 + 360 = 300). The angle 750 degrees = 2 × 360 + 30, so it ends where 30 degrees ends, in quadrant I.

**Common errors.** Rotating clockwise for positive angles; not reducing large angles by multiples of 360.

### 3.2 Measuring angles in radians and degrees, and conversion

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. One **degree** is 1/360 of a complete rotation.

**Key facts**
1. pi radians = 180 degrees; 1 radian = 180/pi degrees ≈ 57 degrees 17′ 45″; 1 degree = pi/180 radians ≈ 0.01745 rad.
2. Radian measure = arc length / radius: theta = l/r.
3. Arc length l = r theta (theta in radians); sector area = (1/2) r^2 theta.
4. Radian measure is real and has no unit symbol needed.

**Rules.** Degrees to radians: multiply by pi/180. Radians to degrees: multiply by 180/pi.

**Worked example.** (i) 75 degrees = 75 × pi/180 = 5pi/12 rad. (ii) 7pi/6 rad = 7 × 180/6 = 210 degrees. (iii) An arc of 22 cm on a circle of radius 14 cm subtends theta = 22/14 = 11/7 rad = (11/7)(180/pi) degrees; taking pi = 22/7: (11/7)(180 × 7/22) = 90 degrees.

**Common errors.** Using l = r theta with theta in degrees; inverting the conversion factor.

> **🧠 Mnemonic — Common angle conversions**
> **"Pi is a half-turn: 30, 45, 60, 90 are pi over 6, 4, 3, 2"**
> pi = 180 degrees
> 30 degrees = pi/6
> 45 degrees = pi/4
> 60 degrees = pi/3
> 90 degrees = pi/2
> *Why it sticks:* the denominators 6, 4, 3, 2 fall in order as the angle grows, because 180 divided by each denominator gives 30, 45, 60, 90.

### 3.3 Trigonometric functions using the unit circle

**Definition.** On the **unit circle** x^2 + y^2 = 1, let P(x, y) be the point reached by rotating a ray through angle theta from (1, 0). Then cos theta = x, sin theta = y, tan theta = y/x (x ≠ 0), cot theta = x/y (y ≠ 0), sec theta = 1/x, cosec theta = 1/y.

**Key facts**
1. Reciprocals: cosec = 1/sin, sec = 1/cos, cot = 1/tan; tan = sin/cos.
2. Periodicity: sin, cos, cosec, sec have period 2 pi; tan, cot have period pi.
3. sin(−x) = −sin x (odd); cos(−x) = cos x (even); tan(−x) = −tan x.
4. Values table:

| theta | 0 | 30 | 45 | 60 | 90 |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

**Worked example.** At theta = 120 degrees: P = (−1/2, sqrt3/2), so sin 120 = sqrt3/2, cos 120 = −1/2, tan 120 = −sqrt3. Find sin 765 degrees: 765 − 720 = 45, so sin 765 = 1/sqrt2.

**Common errors.** Mixing sin as x and cos as y; forgetting the periods; tan 90 defined.

> **🧠 Mnemonic — sin values at 0, 30, 45, 60, 90**
> **"Root of 0, 1, 2, 3, 4 divided by 2"**
> sin: sqrt0/2, sqrt1/2, sqrt2/2, sqrt3/2, sqrt4/2 = 0, 1/2, 1/sqrt2, sqrt3/2, 1
> cos: the same list reversed
> tan = sin / cos
> *Why it sticks:* one counting pattern 0 to 4 generates the whole row; cos is just the row read backwards.

### 3.4 sin^2 x + cos^2 x = 1 for all x

**Definition.** The **Pythagorean identity** states sin^2 x + cos^2 x = 1 for every real x.

**Key facts**
1. Proof: P(cos x, sin x) lies on x^2 + y^2 = 1.
2. Dividing by cos^2 x: 1 + tan^2 x = sec^2 x. Dividing by sin^2 x: 1 + cot^2 x = cosec^2 x.
3. Hence −1 ≤ sin x ≤ 1 and −1 ≤ cos x ≤ 1.

**Worked example.** If sin x = 3/5 and x is in quadrant II, then cos^2 x = 1 − 9/25 = 16/25, cos x = −4/5 (negative in II), tan x = (3/5)/(−4/5) = −3/4.

**Common errors.** Taking the positive root of cos regardless of quadrant; writing sin x^2 for (sin x)^2.

### 3.5 Signs of trigonometric functions

**Definition.** The sign of a trigonometric ratio depends on the quadrant of the terminal side.

**Key facts**
1. Quadrant I: all positive. II: sin and cosec positive. III: tan and cot positive. IV: cos and sec positive.
2. Reduction: use the acute reference angle and attach the sign of the original quadrant.

**Worked example.** sin 210 degrees: 210 is in quadrant III, reference angle 30, sin negative: sin 210 = −1/2. tan 315 degrees: quadrant IV, reference 45, tan negative: −1.

**Common errors.** Applying the wrong quadrant list; forgetting to use the reference angle.

> **🧠 Mnemonic — Signs by quadrant (ASTC)**
> **"All Students Take Chocolate" (or "Add Sugar To Coffee")**
> A — All positive (quadrant I)
> S — Sin (and cosec) positive (II)
> T — Tan (and cot) positive (III)
> C — Cos (and sec) positive (IV)
> *Why it sticks:* read the letters anticlockwise starting at the top right, the way angles grow.

### 3.6 Domain, range and graphs of trigonometric functions

**Definition.** The six trigonometric functions are defined for real x; domains and ranges depend on where the denominator vanishes.

**Key facts**

| Function | Domain | Range | Period |
|---|---|---|---|
| sin x | R | [−1, 1] | 2 pi |
| cos x | R | [−1, 1] | 2 pi |
| tan x | R − {(2n+1) pi/2} | R | pi |
| cot x | R − {n pi} | R | pi |
| sec x | R − {(2n+1) pi/2} | (−∞, −1] ∪ [1, ∞) | 2 pi |
| cosec x | R − {n pi} | (−∞, −1] ∪ [1, ∞) | 2 pi |

Graph shapes: sine starts at 0 and rises to 1 at pi/2; cosine starts at 1; both oscillate between −1 and 1. Tan has vertical asymptotes at odd multiples of pi/2 and rises through the origin.

**Worked example.** Find the range of 3 sin x − 2: sin x lies in [−1, 1], so 3 sin x is in [−3, 3] and 3 sin x − 2 in [−5, 1]. Find the period of cos(2x): 2 pi/2 = pi.

**Common errors.** Giving tan a range limited to [−1, 1]; period of tan as 2 pi; dropping the excluded points.

> **🧠 Mnemonic — Where each function breaks**
> **"Tan and Sec dislike odd halves of pi; Cot and Cosec dislike multiples of pi"**
> tan, sec — undefined where cos = 0, at (2n+1) pi/2
> cot, cosec — undefined where sin = 0, at n pi
> *Why it sticks:* a ratio breaks where its denominator (cos for tan and sec, sin for cot and cosec) is zero.

### 3.7 sin(x ± y) and cos(x ± y) and simple applications

**Definition.** The **compound angle formulas** express sin and cos of a sum or difference using sin and cos of the parts.

**Rules**
1. sin(x + y) = sin x cos y + cos x sin y.
2. sin(x − y) = sin x cos y − cos x sin y.
3. cos(x + y) = cos x cos y − sin x sin y.
4. cos(x − y) = cos x cos y + sin x sin y.
5. Deduced: cos(pi/2 − x) = sin x; sin(pi/2 − x) = cos x; sin(pi − x) = sin x; cos(pi − x) = −cos x.

**Worked example.** sin 75 = sin(45 + 30) = sin45 cos30 + cos45 sin30 = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2). Also cos 15 = cos(45 − 30) = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2).

**Common errors.** Using sin(x + y) = sin x + sin y; wrong sign in the cos formulas (the sign is opposite to the operation).

> **🧠 Mnemonic — Signs in compound angle formulas**
> **"Sin keeps the sign, Cos flips it"**
> sin(x ± y) = sin x cos y ± cos x sin y (same sign as in the bracket)
> cos(x ± y) = cos x cos y ∓ sin x sin y (opposite sign)
> *Why it sticks:* sine is "sincere" and keeps its sign; cosine is "contrary".

### 3.8 tan(x ± y), cot(x ± y), sin x ± sin y, cos x ± cos y

**Rules**
1. tan(x + y) = (tan x + tan y)/(1 − tan x tan y); tan(x − y) = (tan x − tan y)/(1 + tan x tan y).
2. cot(x + y) = (cot x cot y − 1)/(cot y + cot x); cot(x − y) = (cot x cot y + 1)/(cot y − cot x).
3. Sum to product: sin x + sin y = 2 sin((x + y)/2) cos((x − y)/2); sin x − sin y = 2 cos((x + y)/2) sin((x − y)/2); cos x + cos y = 2 cos((x + y)/2) cos((x − y)/2); cos x − cos y = −2 sin((x + y)/2) sin((x − y)/2).
4. Product to sum: 2 sin x cos y = sin(x + y) + sin(x − y); 2 cos x cos y = cos(x + y) + cos(x − y); 2 sin x sin y = cos(x − y) − cos(x + y).

**Worked example.** tan 15 = tan(45 − 30) = (1 − 1/sqrt3)/(1 + 1/sqrt3) = (sqrt3 − 1)/(sqrt3 + 1) = (sqrt3 − 1)^2/2 = (4 − 2 sqrt3)/2 = 2 − sqrt3. Then sin 75 + sin 15 = 2 sin 45 cos 30 = 2 (1/sqrt2)(sqrt3/2) = sqrt3/sqrt2 = sqrt6/2.

**Common errors.** Omitting the minus sign in cos x − cos y; wrong half-angle arguments; forgetting tan(x + y) denominator is 1 minus the product.

> **🧠 Mnemonic — Sum-to-product patterns**
> **"Sin plus sin: sin-cos; Sin minus sin: cos-sin; Cos plus cos: cos-cos; Cos minus cos: minus sin-sin"**
> sinx + siny = 2 sin(half-sum) cos(half-diff)
> sinx − siny = 2 cos(half-sum) sin(half-diff)
> cosx + cosy = 2 cos(half-sum) cos(half-diff)
> cosx − cosy = −2 sin(half-sum) sin(half-diff)
> *Why it sticks:* the result uses half the sum first then half the difference, and the pair of function names follows the rhyme above.

### 3.9 Identities for sin 2x, cos 2x, tan 2x

**Rules**
1. sin 2x = 2 sin x cos x = 2 tan x/(1 + tan^2 x).
2. cos 2x = cos^2 x − sin^2 x = 2 cos^2 x − 1 = 1 − 2 sin^2 x = (1 − tan^2 x)/(1 + tan^2 x).
3. tan 2x = 2 tan x/(1 − tan^2 x).
4. Power reduction: sin^2 x = (1 − cos 2x)/2; cos^2 x = (1 + cos 2x)/2.

**Worked example.** If sin x = 3/5, x acute: cos x = 4/5, so sin 2x = 2(3/5)(4/5) = 24/25; cos 2x = 1 − 2(9/25) = 7/25; tan 2x = 24/7. Check 24/25 over 7/25 = 24/7. Prove sin 2x / (1 + cos 2x) = tan x: numerator 2 sin x cos x, denominator 2 cos^2 x, ratio = tan x.

**Common errors.** Writing sin 2x = 2 sin x; picking the wrong form of cos 2x for the given data.

### 3.10 Identities for sin 3x, cos 3x and tan 3x

**Rules**
1. sin 3x = 3 sin x − 4 sin^3 x.
2. cos 3x = 4 cos^3 x − 3 cos x.
3. tan 3x = (3 tan x − tan^3 x)/(1 − 3 tan^2 x).

**Derivation.** sin 3x = sin(2x + x) = sin 2x cos x + cos 2x sin x = 2 sin x cos^2 x + (1 − 2 sin^2 x) sin x = 2 sin x (1 − sin^2 x) + sin x − 2 sin^3 x = 3 sin x − 4 sin^3 x.

**Worked example.** Find sin 3x when sin x = 1/2 (x = 30 degrees): 3(1/2) − 4(1/8) = 1.5 − 0.5 = 1, and sin 90 = 1. Verified. Find cos 3x for cos x = 1/2 (x = 60): 4(1/8) − 3(1/2) = 0.5 − 1.5 = −1 = cos 180.

**Common errors.** Reversing the signs of sin 3x and cos 3x; confusing 4 sin^3 with 4 sin x^3.

> **🧠 Mnemonic — Triple angle formulas**
> **"Sin: 3 then 4, Cos: 4 then 3"**
> sin 3x = 3 sin x − 4 sin^3 x (3 first, then 4)
> cos 3x = 4 cos^3 x − 3 cos x (4 first, then 3)
> *Why it sticks:* the numbers swap order between the two; a check at x = 30 or 60 degrees confirms in seconds.

---

# UNIT II — ALGEBRA (25 periods, 25 marks)

## Chapter 4 — Complex Numbers and Quadratic Equations (06 periods)

### 4.1 Need for complex numbers, especially sqrt(−1)

**Definition.** The equation x^2 + 1 = 0 has no real root since x^2 ≥ 0 for real x. We introduce the **imaginary unit** i with i^2 = −1, i = sqrt(−1). A **complex number** is z = a + ib with a, b real; a = Re(z) is the real part and b = Im(z) the imaginary part.

**Key facts**
1. Powers of i repeat in cycles of 4: i^1 = i, i^2 = −1, i^3 = −i, i^4 = 1. So i^n depends on n mod 4. Also i^(−1) = −i.
2. If b = 0, z is real; if a = 0, z is purely imaginary.
3. Two complex numbers are equal iff real parts and imaginary parts are equal separately.
4. sqrt(−k) = i sqrt(k) for k > 0. Caution: sqrt(a) sqrt(b) = sqrt(ab) holds only if at least one of a, b is non-negative.
5. Quadratic ax^2 + bx + c = 0 with discriminant D = b^2 − 4ac < 0 has roots (−b ± i sqrt(4ac − b^2))/(2a).

**Worked example.** Solve x^2 + 2x + 5 = 0: D = 4 − 20 = −16, roots = (−2 ± 4i)/2 = −1 ± 2i. Evaluate i^57: 57 = 4 × 14 + 1 so i^57 = i. Evaluate i^(−35): −35 = 4(−9) + 1 so i^(−35) = i.

**Common errors.** Writing sqrt(−2) sqrt(−3) = sqrt6 (correct: i sqrt2 × i sqrt3 = −sqrt6); wrong remainder for negative powers.

> **🧠 Mnemonic — Powers of i**
> **"I, minus one, minus I, one"**
> i^1 = i
> i^2 = −1
> i^3 = −i
> i^4 = 1 (then the cycle repeats)
> *Why it sticks:* the signs go positive-negative-negative-positive like a loop; divide the power by 4 and use the remainder.

### 4.2 Algebraic properties of complex numbers

**Definition.** For z1 = a + ib and z2 = c + id: z1 + z2 = (a + c) + i(b + d); z1 z2 = (ac − bd) + i(ad + bc). The **conjugate** of z = a + ib is z̄ = a − ib. The **modulus** is |z| = sqrt(a^2 + b^2).

**Key facts**
1. Addition and multiplication are commutative, associative, distributive.
2. Additive identity 0; additive inverse −z; multiplicative identity 1; multiplicative inverse 1/z = z̄/|z|^2 for z ≠ 0.
3. z z̄ = |z|^2; z + z̄ = 2 Re(z); z − z̄ = 2i Im(z).
4. Division: z1/z2 = z1 z̄2 /|z2|^2.
5. |z1 z2| = |z1||z2|; |z1 + z2| ≤ |z1| + |z2| (triangle inequality).
6. Conjugate of a sum, product, quotient is the sum, product, quotient of conjugates.

**Worked example.** Express (2 + 3i)/(1 − i) in a + ib form. Multiply top and bottom by (1 + i): numerator (2 + 3i)(1 + i) = 2 + 2i + 3i + 3i^2 = −1 + 5i; denominator 1 + 1 = 2. Result = −1/2 + (5/2) i. Modulus of 3 − 4i = sqrt(9 + 16) = 5.

**Common errors.** Forgetting i^2 = −1 in products; not multiplying by the conjugate of the DENOMINATOR; sign slip in the conjugate.

### 4.3 The Argand plane

**Definition.** The **Argand (complex) plane** represents z = a + ib as the point (a, b); the x-axis is the **real axis** and the y-axis the **imaginary axis**. The **polar form** is z = r(cos theta + i sin theta) with r = |z| and theta = arg z.

**Key facts**
1. |z| is the distance of the point from the origin; z̄ is the mirror image in the real axis.
2. |z1 − z2| is the distance between the points z1 and z2.
3. Argument theta: tan theta = b/a, with the quadrant fixed by the signs of a and b. Principal value −pi < theta ≤ pi.
4. Addition of complex numbers follows the parallelogram law of vectors.

**Worked example.** Polar form of z = 1 + i sqrt3. r = sqrt(1 + 3) = 2; tan theta = sqrt3, point in quadrant I so theta = pi/3. z = 2(cos pi/3 + i sin pi/3). For z = −1 − i: r = sqrt2; tan theta = 1 but quadrant III so theta = −3pi/4 (principal value), i.e. 5pi/4.

**Common errors.** Taking theta = tan^(-1)(b/a) without checking the quadrant; plotting (b, a).

---

## Chapter 5 — Linear Inequalities (06 periods)

### 5.1 Linear inequalities

**Definition.** A **linear inequality** in one variable compares two linear expressions using <, >, ≤, ≥, for example ax + b < c. Inequalities with < or > are **strict**; ≤ and ≥ are **slack**.

**Key facts**
1. Adding or subtracting the same number on both sides keeps the inequality.
2. Multiplying or dividing both sides by a POSITIVE number keeps the sign; by a NEGATIVE number reverses it.
3. If a < b then 1/a > 1/b when a, b have the same sign.
4. Domain matters: the same inequality has different solution sets over N, Z, R.
5. Double inequality a < f(x) < b is solved by operating on all three parts at once.

**Worked example.** Solve 3x − 5 < 7 for x in N, Z and R. 3x < 12 gives x < 4. Over N: {1, 2, 3}. Over Z: {..., 1, 2, 3}. Over R: (−∞, 4).

**Common errors.** Not reversing the sign on dividing by a negative; mixing strict with slack.

### 5.2 Algebraic solution of linear inequalities in one variable

**Rules.** Collect x-terms on one side, constants on the other, then divide by the coefficient (reverse if negative). For fractions multiply by the LCM of denominators (positive). For absolute values: |x| ≤ a means −a ≤ x ≤ a; |x| ≥ a means x ≤ −a or x ≥ a.

**Worked example.** Solve (2x − 1)/3 ≥ (3x − 2)/4 − (2 − x)/5. Multiply by LCM 60: 20(2x − 1) ≥ 15(3x − 2) − 12(2 − x). Left 40x − 20. Right 45x − 30 − 24 + 12x = 57x − 54. So 40x − 20 ≥ 57x − 54, then 34 ≥ 17x, so x ≤ 2. Solution: (−∞, 2]. Another: solve −5 ≤ (2 − 3x)/2 ≤ 9: multiply by 2: −10 ≤ 2 − 3x ≤ 18; subtract 2: −12 ≤ −3x ≤ 16; divide by −3 (reverse): 4 ≥ x ≥ −16/3, so −16/3 ≤ x ≤ 4.

**Common errors.** Reversing the sign when dividing by a positive number; forgetting to multiply every term (including those without fractions) by the LCM.

### 5.3 Representation on the number line

**Definition.** The solution set of an inequality is shown on a number line: a **hollow circle** (open) for strict inequality, a **filled circle** for a slack one, and a thick line over the solution region.

**Key facts**
1. x > a: hollow circle at a with the line extending right; x ≤ a: filled circle, line left.
2. Intersections (and) are the overlapping region; unions (or) combine both regions.
3. For a system of inequalities in one variable, draw both and find the common part.

**Worked example.** Solve the system 3x − 2 > 1 and 2x + 3 ≤ 11. First: x > 1. Second: x ≤ 4. The common part is 1 < x ≤ 4, i.e. (1, 4]: hollow circle at 1, filled circle at 4. If it were "or", the union would be all R.

**Common errors.** Using a filled circle for strict inequality; shading the wrong side; reading "and" as "or".

---

## Chapter 6 — Permutations and Combinations (07 periods)

### 6.1 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and, after it, a second in n ways, the two together can be done in m × n ways. **Addition principle:** if two tasks are mutually exclusive (cannot occur together) with m and n ways, either one can be done in m + n ways.

**Key facts**
1. Extends to any number of tasks.
2. "And" (steps in sequence) means multiply; "or" (alternatives) means add.
3. Counting with restrictions: handle the restricted position first.

**Worked example.** A menu has 3 starters, 4 mains, 2 desserts. One of each: 3 × 4 × 2 = 24 meals. A 3-digit number from digits 1 to 5 without repetition: 5 × 4 × 3 = 60. 3-digit even numbers from {1,...,5}, no repetition: units digit 2 or 4 (2 ways) first, then 4 × 3 = 12 ways for the others: 2 × 12 = 24.

**Common errors.** Adding where steps are sequential; doing the free positions before the restricted one.

### 6.2 Factorial n

**Definition.** n! = n × (n − 1) × ... × 2 × 1 for n a positive integer; 0! = 1 by definition.

**Key facts**
1. n! = n × (n − 1)!.
2. 5! = 120; 6! = 720; 7! = 5040; 8! = 40320.
3. Factorial of a negative or fractional number is not defined here.
4. Trailing zeros: n! has floor(n/5) + floor(n/25) + ... zeros.

**Worked example.** Compute 8!/(6! × 2!) = (8 × 7 × 6!)/(6! × 2) = 56/2 = 28. Solve (n + 1)!/(n − 1)! = 20: (n + 1) n = 20 so n^2 + n − 20 = 0, (n + 5)(n − 4) = 0, n = 4.

**Common errors.** Taking 0! = 0; assuming (a + b)! = a! + b!.

### 6.3 Permutations

**Definition.** A **permutation** is an arrangement of objects in a definite order. nPr is the number of arrangements of r objects chosen from n distinct objects (0 ≤ r ≤ n).

**Key facts**
1. nPr = n!/(n − r)! = n(n − 1)...(n − r + 1).
2. nPn = n!; nP0 = 1; nP1 = n.
3. With repetition allowed, r positions can be filled in n^r ways.
4. n objects with p alike of one kind, q of another: n!/(p! q!).
5. Circular arrangements of n distinct objects: (n − 1)!.

**Worked example.** Arrangements of the letters of "MISSISSIPPI": 11 letters, I 4, S 4, P 2, M 1: 11!/(4! 4! 2!) = 39916800/(24 × 24 × 2) = 39916800/1152 = 34650. Number of ways to seat 5 people in a row of 5 chairs: 5! = 120. Round table: 4! = 24.

**Common errors.** Not dividing by factorials of repeated letters; using n! for a circular table.

> **🧠 Mnemonic — Order matters or not**
> **"Permutation = Position, Combination = Committee"**
> Permutation — Position matters (order counts), nPr
> Combination — Committee (order does not), nCr
> *Why it sticks:* a president-vice president pair is a position, but a committee of two has no seats.

### 6.4 Combinations

**Definition.** A **combination** is a selection of objects without regard to order. nCr is the number of ways of choosing r objects out of n distinct objects.

**Key facts**
1. nCr = n!/(r!(n − r)!); nPr = r! × nCr.
2. nCr = nC(n − r); nC0 = nCn = 1; nC1 = n.
3. nCr + nC(r − 1) = (n + 1)Cr (Pascal's rule).
4. If nCa = nCb then a = b or a + b = n.
5. Sum of all nCr for r = 0 to n is 2^n.

**Worked example.** Choose a committee of 3 from 5 men and 4 women with exactly 2 women: 4C2 × 5C1 = 6 × 5 = 30. With at least 2 women: 2 women + 1 man (30) plus 3 women (4C3 = 4) = 34. A 5-card hand from 52 cards: 52C5 = 2,598,960.

**Common errors.** Using permutations when order does not matter; forgetting to add the "more than" cases.

### 6.5 Derivation of the formulae for nPr and nCr and their connections

**Derivation of nPr.** Fill r places in a row from n objects. First place: n ways; second: n − 1; ...; r-th: n − r + 1. By the multiplication principle nPr = n(n − 1)...(n − r + 1) = n!/(n − r)!.

**Derivation of nCr.** Every selection of r objects can be arranged in r! orders. Hence nPr = nCr × r!, so nCr = nPr/r! = n!/(r!(n − r)!).

**Key facts**
1. Connection: nPr = r! × nCr.
2. Symmetry nCr = nC(n − r) follows because choosing r objects to take is the same as choosing n − r to leave.
3. nPr/nCr = r!.

**Worked example.** Given nP4 = 360, find n: n(n − 1)(n − 2)(n − 3) = 360 = 6 × 5 × 4 × 3, so n = 6. Given nC2 = 45: n(n − 1)/2 = 45, n(n − 1) = 90 = 10 × 9 so n = 10.

**Common errors.** Applying nCr = nPr/(n − r)!; assuming r > n is possible (it gives 0 selections).

### 6.6 Simple applications of permutations and combinations

**Rules**
1. Words that must keep a block together: treat the block as one unit.
2. Vowels and consonants: arrange one group, then slot the other group into gaps.
3. Geometry: number of triangles from n non-collinear points = nC3; lines = nC2; diagonals of an n-gon = nC2 − n.
4. Handshakes among n people = nC2.

**Worked example.** Letters of "LOGARITHM" (9 distinct) taken all at a time: 9! = 362880. With vowels O, A, I together: treat OAI as one block with 3! internal arrangements. Units = 6 consonant-letters + 1 block = 7, arranged in 7! = 5040. Total = 5040 × 6 = 30240. Diagonals of a hexagon: 6C2 − 6 = 15 − 6 = 9.

**Common errors.** Forgetting internal arrangements of the block; counting a diagonal and a side both.

---

## Chapter 7 — Binomial Theorem (06 periods)

### 7.1 Historical perspective

**Definition.** The expansion of (a + b)^n for small n was known to Indian mathematicians as early as Pingala (Chhandah-shastra, about the 2nd century BCE) in the form of the **Meru-prastara**, and later to Halayudha; Chinese and Persian mathematicians knew the same triangle. In Europe it is called Pascal's triangle after Blaise Pascal (17th century). Newton extended the theorem to non-integer exponents.

**Key facts**
1. The theorem here is proved for positive integer index n.
2. Pascal's triangle gives the coefficients row by row.

> ⚠️ Unverified — exact dates and attribution of the earliest Indian and Chinese statements of the triangle vary between sources; the NCERT text states that the idea is traced to Indian, Chinese and Persian sources without detailed dates.

**Worked example.** Row 4 of Pascal's triangle is 1 4 6 4 1, so (a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4a b^3 + b^4.

**Common errors.** Attributing the entire theorem solely to Pascal.

### 7.2 Statement and proof of the binomial theorem for positive integral indices

**Statement.** For any positive integer n: (a + b)^n = nC0 a^n + nC1 a^(n−1) b + nC2 a^(n−2) b^2 + ... + nCn b^n = sum of nCr a^(n−r) b^r for r = 0 to n.

**Key facts**
1. There are n + 1 terms; the powers of a decrease from n to 0 and of b increase from 0 to n; each term has total degree n.
2. (a − b)^n has alternating signs: nCr a^(n−r) (−b)^r.
3. General term T(r+1) = nCr a^(n−r) b^r.
4. Middle terms: n even, one middle term, the (n/2 + 1)-th; n odd, two middle terms, the ((n+1)/2)-th and ((n+3)/2)-th.
5. Sum of coefficients is 2^n (put a = b = 1); sum of even-placed = sum of odd-placed coefficients = 2^(n−1).

**Proof sketch (by induction).** For n = 1: (a + b) = 1C0 a + 1C1 b, true. Assume true for n = k; multiply both sides by (a + b) and collect like terms using kCr + kC(r−1) = (k+1)Cr; the result is the formula for n = k + 1. Hence true for all positive integers n.

**Worked example.** Expand (x + 2)^4 = x^4 + 4(2)x^3 + 6(4)x^2 + 4(8)x + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16. Find (101)^3 by (100 + 1)^3 = 1,000,000 + 3(10,000) + 3(100) + 1 = 1,030,301.

**Common errors.** Dropping the sign in (a − b)^n; counting terms as n instead of n + 1; forgetting to cube or square the coefficient inside b.

> **🧠 Mnemonic — Binomial general term**
> **"Choose r, a goes down, b goes up"**
> T(r+1) = nCr — choose r
> a^(n−r) — a counts down from n
> b^r — b counts up from 0
> *Why it sticks:* the term number is one more than r, and the exponents always add to n.

### 7.3 Pascal's triangle

**Definition.** **Pascal's triangle** lists binomial coefficients: row n contains nC0, nC1, ..., nCn. Each interior entry is the sum of the two entries above it.

**Key facts**
1. Rows (n = 0 to 5): 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 / 1 5 10 10 5 1.
2. Row sum = 2^n; symmetric about the middle.
3. Rule used: nCr + nC(r−1) = (n+1)Cr.

**Worked example.** Row 6 from row 5: 1, 1+5, 5+10, 10+10, 10+5, 5+1, 1 = 1 6 15 20 15 6 1. So (1 + x)^6 = 1 + 6x + 15x^2 + 20x^3 + 15x^4 + 6x^5 + x^6. Row sum 1+6+15+20+15+6+1 = 64 = 2^6.

**Common errors.** Starting the row count at 1 so the row numbers are off by one; adding wrong neighbours.

### 7.4 Simple applications of the binomial theorem

**Rules**
1. **General term**: T(r+1) = nCr a^(n−r) b^r.
2. **Specific term**: set the exponent of x equal to the required power and solve for r.
3. **Coefficient of x^k**: apply (2) and read off the numerical part.
4. **Middle term**: see 7.2 item 4.
5. **Approximations**: (1 + x)^n ≈ 1 + nx + n(n−1)x^2/2 for small x.
6. **Divisibility**: e.g. show 9^n − 8n − 1 divisible by 64 by writing 9^n = (1 + 8)^n.

**Worked example.** Find the coefficient of x^3 in (1 + 2x)^6: T(r+1) = 6Cr (2x)^r; for r = 3: 6C3 × 8 = 20 × 8 = 160. Middle term of (x + y)^6: 7 terms, middle is the 4th: 6C3 x^3 y^3 = 20 x^3 y^3. Evaluate (0.99)^5 approximately: (1 − 0.01)^5 ≈ 1 − 0.05 + 10(0.0001) = 0.951 (exact 0.95099...).

**Common errors.** Using r instead of r + 1 for the term number; forgetting the power of the numerical coefficient (2x)^r gives 2^r.

---

# UNIT III — COORDINATE GEOMETRY (40 periods, 12 marks)

## Chapter 8 — Straight Lines (15 periods)

### 8.1 Brief recall of two-dimensional geometry

**Definition.** In the Cartesian plane a point is P(x, y), where x is the abscissa and y the ordinate. The axes divide the plane into four quadrants.

**Key facts**
1. **Distance formula:** PQ = sqrt((x2 − x1)^2 + (y2 − y1)^2).
2. **Section formula (internal, ratio m : n):** ((m x2 + n x1)/(m + n), (m y2 + n y1)/(m + n)). Midpoint: ((x1 + x2)/2, (y1 + y2)/2).
3. **Centroid** of a triangle: ((x1 + x2 + x3)/3, (y1 + y2 + y3)/3).
4. **Area of triangle** = (1/2)|x1(y2 − y3) + x2(y3 − y1) + x3(y1 − y2)|; three points are collinear iff this is 0.
5. Origin shift: new coordinates X = x − h, Y = y − k when the origin moves to (h, k).

**Worked example.** Distance between A(1, 2) and B(4, 6): sqrt(9 + 16) = 5. Point dividing AB in the ratio 2 : 1: x = (2×4 + 1×1)/3 = 3, y = (2×6 + 1×2)/3 = 14/3. Area of triangle (0,0), (4,0), (0,3) = (1/2)|0 + 4(3 − 0) + 0| = 6.

**Common errors.** Swapping m and n in the section formula; forgetting the modulus in area.

### 8.2 Slope of a line and angle between two lines

**Definition.** The **slope** of a non-vertical line is m = tan theta, theta being the inclination (angle from the positive x-axis, 0 ≤ theta < 180 degrees). Through (x1, y1) and (x2, y2): m = (y2 − y1)/(x2 − x1).

**Key facts**
1. Horizontal line: m = 0. Vertical line: slope undefined (theta = 90).
2. Parallel lines: m1 = m2. Perpendicular lines: m1 m2 = −1.
3. Angle between lines with slopes m1, m2: tan theta = |(m2 − m1)/(1 + m1 m2)|; if m1 m2 = −1 the angle is 90 degrees; if 1 + m1 m2 = 0 the denominator vanishes.
4. Three points are collinear iff slopes of AB and BC are equal.

**Worked example.** Slope through (2, 3) and (6, 11) = 8/4 = 2. Angle between lines of slopes 2 and 1/3: tan theta = |(1/3 − 2)/(1 + 2/3)| = |(−5/3)/(5/3)| = 1 so theta = 45 degrees.

**Common errors.** Dropping the modulus (gives the obtuse angle); reversing the numerator order inconsistently; treating a vertical line as slope 0.

### 8.3 Forms of the equation of a line — parallel to an axis

**Definition.** A line parallel to the x-axis at distance b from it: y = b. A line parallel to the y-axis at distance a: x = a.

**Key facts**
1. x-axis itself: y = 0; y-axis: x = 0.
2. y = b has slope 0; x = a has undefined slope.
3. Sign of a or b gives the side of the axis.

**Worked example.** The line through (3, −2) parallel to the x-axis: y = −2. Parallel to the y-axis: x = 3.

**Common errors.** Swapping the two forms; giving y = 3 for a vertical line through x = 3.

### 8.4 Point-slope form

**Rule.** A line through (x0, y0) with slope m: y − y0 = m(x − x0).

**Key facts**
1. Derived from m = (y − y0)/(x − x0).
2. Useful when a point and the slope are given.

**Worked example.** Line through (−1, 4) with slope 3: y − 4 = 3(x + 1) so y = 3x + 7, or 3x − y + 7 = 0. Line through (2, 5) making 45 degrees with the x-axis: m = tan 45 = 1, y − 5 = x − 2, so x − y + 3 = 0.

**Common errors.** Sign mistakes with a negative x0; using angle instead of tan of angle as slope.

### 8.5 Slope-intercept form

**Rule.** With slope m and y-intercept c: y = mx + c.

**Key facts**
1. For x-intercept d: y = m(x − d).
2. Convert ax + by + c = 0 to y = (−a/b)x − c/b: slope −a/b, y-intercept −c/b.

**Worked example.** Slope and intercept of 3x + 4y − 12 = 0: y = −(3/4)x + 3. Slope −3/4, y-intercept 3.

**Common errors.** Forgetting to divide the constant by b; reading slope as a/b.

### 8.6 Two-point form

**Rule.** Line through (x1, y1) and (x2, y2): y − y1 = [(y2 − y1)/(x2 − x1)](x − x1).

**Key facts**
1. Equivalent to point-slope with m = (y2 − y1)/(x2 − x1).
2. If x1 = x2 the line is x = x1.

**Worked example.** Line through (1, 2) and (3, 8): m = 6/2 = 3; y − 2 = 3(x − 1); 3x − y − 1 = 0. Check (3, 8): 9 − 8 − 1 = 0. 

**Common errors.** Mixing coordinates from different points in the same fraction.

### 8.7 Intercept form

**Rule.** A line cutting the axes at (a, 0) and (0, b): x/a + y/b = 1.

**Key facts**
1. a is the x-intercept, b the y-intercept (signed).
2. Not usable for lines through the origin or parallel to an axis (an intercept is 0 or infinite).
3. Area of the triangle formed with the axes = (1/2)|ab|.

**Worked example.** Line through (2, 0) and (0, −4): x/2 + y/(−4) = 1, i.e. 2x − y − 4 = 0. Intercepts of 3x + 2y = 12: divide by 12: x/4 + y/6 = 1; intercepts 4 and 6; area = 12.

**Common errors.** Not making the right side 1; sign errors on negative intercepts.

> **🧠 Mnemonic — Forms of a straight line**
> **"A point-slope, mx+c, two points, intercepts: Parallels Pick Some Two Interesting"**
> Parallel to axis — x = a, y = b
> Point-slope — y − y1 = m(x − x1)
> Slope-intercept — y = mx + c
> Two-point — y − y1 = (y2 − y1)/(x2 − x1) × (x − x1)
> Intercept — x/a + y/b = 1
> *Why it sticks:* the initials P-P-S-T-I follow the order of the syllabus and each form matches the information you are given.

### 8.8 Distance of a point from a line

**Rule.** The perpendicular distance from (x1, y1) to ax + by + c = 0 is d = |a x1 + b y1 + c| / sqrt(a^2 + b^2). The distance between parallel lines ax + by + c1 = 0 and ax + by + c2 = 0 is |c1 − c2| / sqrt(a^2 + b^2).

**Key facts**
1. The line must be written with all terms on one side.
2. The distance is never negative (modulus).
3. For a point on the line d = 0.

**Worked example.** Distance of (3, −2) from 4x − 3y + 5 = 0: |12 + 6 + 5|/sqrt(16 + 9) = 23/5 = 4.6. Distance between 3x + 4y − 10 = 0 and 3x + 4y + 5 = 0: |−10 − 5|/5 = 3.

**Common errors.** Comparing parallel lines without equal x and y coefficients first; using the denominator a + b instead of sqrt(a^2 + b^2).

---

## Chapter 9 — Conic Sections (15 periods)

### 9.1 Standard equations and simple properties of the parabola

**Definition.** A **parabola** is the locus of a point whose distance from a fixed point (the **focus**) equals its distance from a fixed line (the **directrix**); eccentricity e = 1.

**Key facts** (vertex at the origin, a > 0)

| Equation | y^2 = 4ax | y^2 = −4ax | x^2 = 4ay | x^2 = −4ay |
|---|---|---|---|---|
| Focus | (a, 0) | (−a, 0) | (0, a) | (0, −a) |
| Directrix | x = −a | x = a | y = −a | y = a |
| Axis | x-axis | x-axis | y-axis | y-axis |
| Opens | right | left | up | down |

1. **Latus rectum**: chord through the focus perpendicular to the axis; length 4a.
2. Vertex at the origin; the axis is the line of symmetry.
3. Focal distance of a point (x1, y1) on y^2 = 4ax is x1 + a.

**Worked example.** For y^2 = 12x: 4a = 12, a = 3. Focus (3, 0), directrix x = −3, latus rectum length 12. Find the equation of the parabola with focus (0, −2) and vertex at the origin: opens downward, a = 2, equation x^2 = −8y.

**Common errors.** Using a instead of 4a for the latus rectum; wrong sign of direction; mixing which variable is squared.

> **🧠 Mnemonic — Parabola: which way it opens**
> **"The squared letter names the axis; the sign names the way"**
> y^2 = 4ax — squared y, so axis is the x-axis; positive, opens right
> y^2 = −4ax — opens left
> x^2 = 4ay — axis is the y-axis; positive, opens up
> x^2 = −4ay — opens down
> *Why it sticks:* the variable that is NOT squared is the one along which the curve travels.

### 9.2 Standard equation and properties of the ellipse

**Definition.** An **ellipse** is the locus of a point whose sum of distances from two fixed points (foci) is constant (= 2a, greater than the distance between the foci). Eccentricity 0 < e < 1.

**Key facts** (centre at the origin)
1. Equation x^2/a^2 + y^2/b^2 = 1 with a > b: major axis along the x-axis, length 2a; minor axis length 2b.
2. c^2 = a^2 − b^2; foci (±c, 0); e = c/a; vertices (±a, 0).
3. Directrices x = ±a/e; latus rectum length 2b^2/a.
4. If b > a (x^2/a^2 + y^2/b^2 = 1 with b the bigger) the major axis is along the y-axis: foci (0, ±c) with c^2 = b^2 − a^2.
5. Sum of focal distances = 2a.

**Worked example.** For x^2/25 + y^2/9 = 1: a = 5, b = 3, c^2 = 25 − 9 = 16, c = 4. Foci (±4, 0), vertices (±5, 0), e = 4/5, major axis 10, minor axis 6, latus rectum 2(9)/5 = 18/5. For 9x^2 + 4y^2 = 36: divide by 36: x^2/4 + y^2/9 = 1, so b^2 = 9 > a^2 = 4, major axis on the y-axis; c^2 = 9 − 4 = 5, foci (0, ±sqrt5), e = sqrt5/3.

**Common errors.** Using c^2 = a^2 + b^2 (that is the hyperbola); not identifying the larger denominator.

### 9.3 Standard equation and properties of the hyperbola

**Definition.** A **hyperbola** is the locus of a point whose difference of distances from two fixed points (foci) is constant (= 2a). Eccentricity e > 1.

**Key facts** (centre at the origin)
1. x^2/a^2 − y^2/b^2 = 1: transverse axis along x, length 2a; conjugate axis length 2b; vertices (±a, 0).
2. c^2 = a^2 + b^2; foci (±c, 0); e = c/a; directrices x = ±a/e; latus rectum 2b^2/a.
3. Asymptotes y = ±(b/a) x.
4. Conjugate form y^2/a^2 − x^2/b^2 = 1 has foci (0, ±c).
5. Rectangular hyperbola: a = b, e = sqrt2.

**Worked example.** For x^2/16 − y^2/9 = 1: a = 4, b = 3, c^2 = 25, c = 5. Foci (±5, 0), vertices (±4, 0), e = 5/4, latus rectum 2(9)/4 = 9/2, asymptotes y = ±(3/4)x. For y^2/9 − x^2/27 = 1: transverse axis along y, a^2 = 9, b^2 = 27, c^2 = 36, foci (0, ±6), e = 2.

**Common errors.** Taking the larger denominator as a^2 (in the hyperbola a^2 is the term with the POSITIVE sign); mixing c^2 formulas.

> **🧠 Mnemonic — Ellipse versus hyperbola, c^2 and e**
> **"Ellipse Elbows in (minus), Hyperbola Hops out (plus)"**
> Ellipse — c^2 = a^2 − b^2 and e < 1
> Hyperbola — c^2 = a^2 + b^2 and e > 1
> Parabola — e = 1
> *Why it sticks:* an ellipse is a squashed circle so c is smaller than a (subtract), while a hyperbola flies outward so c exceeds a (add).

### 9.4 Standard equation of a circle

**Definition.** A **circle** is the locus of points at a fixed distance r (radius) from a fixed point (centre).

**Key facts**
1. Centre (h, k), radius r: (x − h)^2 + (y − k)^2 = r^2.
2. Centre at the origin: x^2 + y^2 = r^2.
3. General form x^2 + y^2 + 2gx + 2fy + c = 0: centre (−g, −f), radius sqrt(g^2 + f^2 − c); real only if g^2 + f^2 − c > 0.
4. Circle through the endpoints of a diameter (x1,y1), (x2,y2): (x − x1)(x − x2) + (y − y1)(y − y2) = 0.
5. A circle is a conic with e = 0.

**Worked example.** Centre and radius of x^2 + y^2 − 6x + 4y − 12 = 0: 2g = −6 so g = −3; 2f = 4 so f = 2; centre (3, −2); r = sqrt(9 + 4 + 12) = 5. Equation of circle with centre (−2, 3) passing through (1, 7): r^2 = 9 + 16 = 25, so (x + 2)^2 + (y − 3)^2 = 25.

**Common errors.** Reading the centre as (g, f) instead of (−g, −f); forgetting the square root in the radius.

---

## Chapter 10 — Introduction to Three-dimensional Geometry (10 periods)

### 10.1 Coordinate axes and coordinate planes in three dimensions

**Definition.** Three mutually perpendicular lines meeting at the origin O form the **x-, y- and z-axes**. The planes through pairs of axes are the **coordinate planes**: XY, YZ and ZX. Together they divide space into **eight octants**.

**Key facts**
1. XY-plane: z = 0. YZ-plane: x = 0. ZX-plane: y = 0.
2. Axes: x-axis has y = z = 0; y-axis has x = z = 0; z-axis has x = y = 0.
3. Right-handed system: rotating from x toward y advances a right-handed screw along z.
4. Octant I is where x, y, z are all positive.

**Worked example.** The octant of (−2, 3, −5): signs (−, +, −): this is octant VI in the NCERT numbering (I: +++, II: −++, III: −−+, IV: +−+, V: ++−, VI: −+−, VII: −−−, VIII: +−−). A point on the XY-plane has z = 0, e.g. (4, 7, 0).

**Common errors.** Placing a point on a plane with the wrong coordinate zero.

### 10.2 Coordinates of a point

**Definition.** A point P in space is given by (x, y, z), its signed perpendicular distances from the YZ, ZX and XY planes respectively.

**Key facts**
1. Projection of P on the XY-plane is (x, y, 0); on the x-axis (x, 0, 0).
2. Reflection of (x, y, z) in the XY-plane is (x, y, −z); in the YZ plane (−x, y, z).
3. Distance of P from the x-axis = sqrt(y^2 + z^2); from the origin = sqrt(x^2 + y^2 + z^2).

**Worked example.** For P(3, −4, 5): foot on the XY-plane (3, −4, 0); distance from the z-axis sqrt(9 + 16) = 5; distance from the origin sqrt(9 + 16 + 25) = sqrt50 = 5 sqrt2.

**Common errors.** Using the wrong two coordinates for the distance from an axis; reflecting the wrong coordinate.

### 10.3 Distance between two points

**Rule.** For P(x1, y1, z1) and Q(x2, y2, z2): PQ = sqrt((x2 − x1)^2 + (y2 − y1)^2 + (z2 − z1)^2).

**Key facts**
1. Derived by applying Pythagoras twice.
2. Midpoint: ((x1+x2)/2, (y1+y2)/2, (z1+z2)/2).
3. Section formula (internal m : n): ((m x2 + n x1)/(m+n), (m y2 + n y1)/(m+n), (m z2 + n z1)/(m+n)) (extension).

**Worked example.** Distance between A(1, 2, 3) and B(4, 6, 15): sqrt(9 + 16 + 144) = sqrt169 = 13. Show that A(0, 7, 10), B(−1, 6, 6), C(−4, 9, 6) form an isosceles right-angled triangle: AB = sqrt(1 + 1 + 16) = sqrt18; BC = sqrt(9 + 9 + 0) = sqrt18; CA = sqrt(16 + 4 + 16) = 6. AB = BC so isosceles; AB^2 + BC^2 = 18 + 18 = 36 = CA^2, so the right angle is at B.

**Common errors.** Forgetting the third term (z); taking the square root of each term separately.

---

# UNIT IV — CALCULUS (40 periods, 8 marks)

## Chapter 11 — Limits and Derivatives

### 11.1 Derivative as a rate of change — distance function and geometrically

**Definition.** The **derivative** of y = f(x) with respect to x measures the instantaneous rate of change of y. For a distance function s(t), the derivative ds/dt is the **instantaneous velocity**. Geometrically, f′(x) is the **slope of the tangent** to the curve at the point (x, f(x)).

**Key facts**
1. Average rate of change over [x, x + h] = (f(x + h) − f(x))/h = slope of the secant.
2. Letting h tend to 0 turns the secant into the tangent.
3. Velocity v = ds/dt; acceleration a = dv/dt.
4. Units: the derivative has the units of y per unit of x (metres per second, etc.).

**Worked example.** If s = t^2 metres, the average velocity from t = 2 to t = 3 is (9 − 4)/1 = 5 m/s. For t = 2 to 2.1: (4.41 − 4)/0.1 = 4.1 m/s. As h shrinks the value approaches 4 m/s, the instantaneous velocity at t = 2 (indeed ds/dt = 2t = 4).

**Common errors.** Using the average rate as the instantaneous one; forgetting to take h towards 0.

### 11.2 Intuitive idea of a limit

**Definition.** The **limit** of f(x) as x approaches a is L, written lim(x→a) f(x) = L, if f(x) gets as close to L as we please by taking x sufficiently close to a (x ≠ a). It exists only if the **left-hand limit** equals the **right-hand limit**.

**Key facts**
1. The limit does not depend on the value of f at a (f(a) may be undefined).
2. lim f exists iff lim(x→a−) f = lim(x→a+) f.
3. Algebra of limits: limit of sum, difference, product, quotient (denominator limit ≠ 0) equals the sum, difference, product, quotient of limits; lim of k f = k lim f.
4. Indeterminate form 0/0 requires algebraic work (factorise, rationalise).

**Worked example.** lim(x→2) (x^2 − 4)/(x − 2): at x = 2 we get 0/0, so factorise (x − 2)(x + 2)/(x − 2) = x + 2 and the limit is 4. For f(x) = |x|/x: left limit at 0 is −1, right limit is +1; they differ, so the limit does not exist.

**Common errors.** Substituting x = a without checking for 0/0; confusing the limit with the value; ignoring one-sided limits for |x| and [x].

### 11.3 Limits of polynomial and rational functions

**Rules**
1. Polynomial: lim(x→a) p(x) = p(a) (direct substitution).
2. Rational p(x)/q(x): equals p(a)/q(a) if q(a) ≠ 0. If both are 0, cancel the common factor (x − a) and substitute again.
3. Key standard limit: lim(x→a) (x^n − a^n)/(x − a) = n a^(n−1).

**Worked example.** lim(x→1) (x^3 − 1)/(x − 1) = 3(1)^2 = 3 (or (x − 1)(x^2 + x + 1)/(x − 1) = 1 + 1 + 1 = 3). lim(x→3) (x^2 − 5x + 6)/(x^2 − 9) = (x − 2)(x − 3)/((x − 3)(x + 3)) = (x − 2)/(x + 3) = 1/6. lim(x→0) (sqrt(1 + x) − 1)/x: multiply by the conjugate: x/[x(sqrt(1 + x) + 1)] = 1/2.

**Common errors.** Applying the (x^n − a^n)/(x − a) rule when the variable is not tending to a; cancelling terms rather than factors.

### 11.4 Limits of trigonometric functions

**Rules**
1. lim(x→0) sin x / x = 1 (x in radians).
2. lim(x→0) (1 − cos x)/x = 0; lim(x→0) (1 − cos x)/x^2 = 1/2.
3. lim(x→0) tan x / x = 1.
4. lim(x→0) sin(kx)/x = k; lim(x→0) sin(ax)/sin(bx) = a/b; lim(x→0) tan(ax)/(bx) = a/b.
5. lim(x→0) cos x = 1; lim(x→a) sin x = sin a.

**Worked example.** lim(x→0) sin 4x / sin 2x = (4x)/(2x) type = 4/2 = 2. lim(x→0) (1 − cos 2x)/x^2 = 2 sin^2 x / x^2 = 2 (1) = 2. lim(x→0) tan 3x / (5x) = 3/5. lim(x→pi) sin(pi − x)/(pi − x): put h = pi − x, limit as h→0 of sin h / h = 1.

**Common errors.** Using the sin x / x = 1 limit with x in degrees; forgetting to match the argument inside and outside sine.

> **🧠 Mnemonic — Standard limits**
> **"Sine over self is one; one minus cos over self is zero"**
> sin x / x → 1
> tan x / x → 1
> (1 − cos x)/x → 0
> (1 − cos x)/x^2 → 1/2
> *Why it sticks:* near zero sin x is about x, so the ratio is 1; cos x is about 1 − x^2/2, so 1 − cos x is of order x^2.

### 11.5 Limits of exponential and logarithmic functions

**Rules**
1. lim(x→0) (e^x − 1)/x = 1.
2. lim(x→0) (a^x − 1)/x = log_e a (natural log of a).
3. lim(x→0) log(1 + x)/x = 1.
4. lim(x→0) (1 + x)^(1/x) = e (≈ 2.718).

**Worked example.** lim(x→0) (e^(3x) − 1)/x = 3 × (e^(3x) − 1)/(3x) → 3. lim(x→0) (2^x − 1)/x = ln 2 ≈ 0.693. lim(x→0) log(1 + 5x)/x = 5.

**Common errors.** Forgetting the multiplying factor when the argument is kx; using log base 10 instead of natural logarithm.

### 11.6 Definition of the derivative and its relation to the slope of the tangent

**Definition.** The **derivative** of f at x is f′(x) = lim(h→0) [f(x + h) − f(x)]/h, provided the limit exists. Also written dy/dx. The slope of the tangent to y = f(x) at (x0, f(x0)) is f′(x0).

**Key facts**
1. Differentiation from this formula is "first principles".
2. Equation of the tangent: y − f(x0) = f′(x0)(x − x0). Normal slope = −1/f′(x0).
3. A function is not differentiable where it has a corner (like |x| at 0), a break or a vertical tangent.
4. f′(x) exists at a ⇒ f is continuous at a (converse false).

**Worked example.** First principles for f(x) = x^2: [(x + h)^2 − x^2]/h = (2xh + h^2)/h = 2x + h → 2x. At x = 3 the tangent slope is 6, the tangent line is y − 9 = 6(x − 3), i.e. 6x − y − 9 = 0.

**Common errors.** Cancelling h before expanding; forgetting that the corner of |x| is not differentiable.

### 11.7 Derivative of the sum, difference, product and quotient of functions

**Rules**
1. (u ± v)′ = u′ ± v′. (c u)′ = c u′.
2. **Product rule:** (uv)′ = u′v + uv′.
3. **Quotient rule:** (u/v)′ = (u′v − uv′)/v^2, v ≠ 0.
4. Constant: (c)′ = 0.

**Worked example.** y = x^2 sin x: y′ = 2x sin x + x^2 cos x. y = x/(x + 1): y′ = [1 (x + 1) − x (1)]/(x + 1)^2 = 1/(x + 1)^2. y = (x^2 + 1)(x^3 − 2): y′ = 2x(x^3 − 2) + (x^2 + 1)3x^2 = 2x^4 − 4x + 3x^4 + 3x^2 = 5x^4 + 3x^2 − 4x.

**Common errors.** Writing (uv)′ = u′v′; reversing the numerator order in the quotient rule; forgetting to square v.

> **🧠 Mnemonic — Product and quotient rules**
> **"Product: first-d-second plus second-d-first. Quotient: low d-high minus high d-low, over low squared"**
> (uv)′ = u′v + uv′
> (u/v)′ = (v u′ − u v′)/v^2 — "low d-high minus high d-low, over the square of what's below"
> *Why it sticks:* the classic chant keeps the numerator order, where the minus sign makes order matter.

### 11.8 Derivatives of polynomial functions

**Rules**
1. d/dx (x^n) = n x^(n−1) (n any real in later courses; here n integer).
2. d/dx (constant) = 0; d/dx (x) = 1.
3. For p(x) = a0 + a1 x + ... + an x^n: p′(x) = a1 + 2 a2 x + ... + n an x^(n−1).

**Key facts**
1. Differentiate term by term.
2. Rewrite roots and reciprocals as powers: sqrt(x) = x^(1/2), 1/x^3 = x^(−3).

**Worked example.** y = 3x^4 − 5x^2 + 7x − 9: y′ = 12x^3 − 10x + 7. y = 4/x^2 + sqrt(x): y = 4x^(−2) + x^(1/2), y′ = −8x^(−3) + 1/(2 sqrt x). At x = 1 the first is y′ = 12 − 10 + 7 = 9 for the earlier polynomial.

**Common errors.** Differentiating a constant to 1; losing the negative exponent sign; not reducing the power by 1.

### 11.9 Derivatives of trigonometric functions

**Rules**
1. d/dx (sin x) = cos x; d/dx (cos x) = −sin x.
2. d/dx (tan x) = sec^2 x; d/dx (cot x) = −cosec^2 x.
3. d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.

**Key facts**
1. Proof of sin x by first principles uses sin(x + h) = sin x cos h + cos x sin h and the limits sin h / h → 1, (cos h − 1)/h → 0.
2. Tan, cot, sec, cosec follow by the quotient rule.
3. The "co-" functions have a minus sign in their derivatives.

**Worked example.** y = x^2 cos x: y′ = 2x cos x − x^2 sin x. y = tan x: sin x/cos x gives (cos^2 x + sin^2 x)/cos^2 x = sec^2 x. y = (sin x)/(1 + cos x): y′ = [cos x (1 + cos x) − sin x(−sin x)]/(1 + cos x)^2 = (cos x + cos^2 x + sin^2 x)/(1 + cos x)^2 = (1 + cos x)/(1 + cos x)^2 = 1/(1 + cos x).

**Common errors.** Writing d(cos x) = sin x; dropping the minus on cot and cosec; confusing sec^2 x with sec(x^2).

> **🧠 Mnemonic — Signs of trigonometric derivatives**
> **"Co-functions are Cold (negative)"**
> sin → cos (positive)
> cos → −sin (negative: starts with co)
> tan → sec^2 (positive)
> cot → −cosec^2 (negative: starts with co)
> sec → sec tan (positive)
> cosec → −cosec cot (negative: starts with co)
> *Why it sticks:* every function whose name begins with "co" gets a minus sign.

---

# UNIT V — STATISTICS AND PROBABILITY (40 periods, 12 marks)

## Chapter 12 — Statistics (20 periods)

### 12.1 Measures of dispersion — range

**Definition.** **Dispersion** measures how widely data are spread about a central value. The **range** = largest observation − smallest observation.

**Key facts**
1. Range is the simplest measure but uses only two values and is sensitive to outliers.
2. Coefficient of range = (L − S)/(L + S).
3. Other measures: mean deviation, variance, standard deviation (next sections).
4. Dispersion is measured in the same units as the data (variance in squared units).

**Worked example.** Marks 12, 15, 9, 22, 18: range = 22 − 9 = 13; coefficient of range = 13/31 ≈ 0.419. For a grouped distribution the range is the upper limit of the top class minus the lower limit of the bottom class.

**Common errors.** Taking the difference of the first and last values without sorting; using the range for grouped data on class marks.

### 12.2 Mean deviation of ungrouped data

**Definition.** The **mean deviation about a point a** is MD(a) = (sum of |xi − a|)/n. About the mean x̄: MD(x̄); about the median M: MD(M).

**Key facts**
1. Absolute values are used because plain deviations about the mean sum to 0.
2. The mean deviation is smallest about the median.
3. Mean x̄ = (sum xi)/n. Median: middle value of sorted data (average of the two middle values if n is even).
4. Relative measure: MD/(mean or median) is the coefficient of mean deviation.

**Rules.** Steps: find the central value; compute |xi − a|; sum; divide by n.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12. n = 8, sum = 72, x̄ = 9. |xi − 9|: 3, 2, 1, 3, 4, 5, 1, 3 = 22. MD(x̄) = 22/8 = 2.75. Median: sorted 4, 6, 7, 8, 10, 12, 12, 13, median = (8 + 10)/2 = 9, same here.

**Common errors.** Dropping the modulus so the sum is 0; dividing by the number of distinct values; using the mean when the question asks for the median.

### 12.3 Mean deviation of grouped data

**Rules** (discrete frequency distribution xi with frequency fi, N = sum fi)
1. x̄ = (sum fi xi)/N.
2. MD(x̄) = (sum fi |xi − x̄|)/N.
3. For continuous classes, take xi as the class mark = (lower + upper)/2.
4. The median for MD(M): M = l + [(N/2 − C)/f] × h (l lower limit of median class, C cumulative frequency before it, f its frequency, h class width).
5. Step-deviation for the mean: x̄ = A + h × (sum fi ui)/N with ui = (xi − A)/h.

**Worked example.** xi: 2, 5, 8; fi: 3, 4, 3; N = 10. sum fi xi = 6 + 20 + 24 = 50 so x̄ = 5. |xi − 5| = 3, 0, 3; fi|xi − x̄| = 9, 0, 9 = 18. MD = 18/10 = 1.8.

Continuous: classes 0-10, 10-20, 20-30 with f = 4, 6, 10 (N = 20); class marks 5, 15, 25. sum fx = 20 + 90 + 250 = 360, x̄ = 18. |5 − 18| = 13, |15 − 18| = 3, |25 − 18| = 7; fi × = 52, 18, 70 = 140; MD = 140/20 = 7.

**Common errors.** Using class limits instead of class marks; forgetting to multiply the deviation by fi.

### 12.4 Variance of ungrouped and grouped data

**Definition.** **Variance** σ² = (sum (xi − x̄)²)/n: the average of squared deviations from the mean.

**Rules**
1. Ungrouped: σ² = (1/n) sum (xi − x̄)^2 = (sum xi^2)/n − x̄^2.
2. Discrete frequency: σ² = (1/N) sum fi (xi − x̄)^2 = (sum fi xi^2)/N − x̄^2.
3. Step-deviation: σ² = (h²/N²)[N sum fi yi² − (sum fi yi)²] with yi = (xi − A)/h.
4. Adding a constant to every observation leaves the variance unchanged; multiplying by k multiplies the variance by k².

**Worked example.** Data 6, 8, 10, 12, 14, 16, 18, 20, 22, 24: n = 10, mean = 15; deviations −9, −7, −5, −3, −1, 1, 3, 5, 7, 9; squares 81, 49, 25, 9, 1, 1, 9, 25, 49, 81 = 330; variance = 33.

**Common errors.** Dividing by n − 1 (not used at this level); forgetting to square; subtracting x̄^2 incorrectly.

### 12.5 Standard deviation of ungrouped and grouped data

**Definition.** **Standard deviation** σ = sqrt(variance), in the same units as the data.

**Key facts**
1. Coefficient of variation CV = (σ/x̄) × 100%; the data set with the smaller CV is more consistent.
2. Standard deviation is unchanged by adding a constant and multiplied by |k| when data are multiplied by k.
3. For grouped continuous data take class marks.

**Worked example.** From the previous example σ = sqrt33 ≈ 5.74. Compare A (mean 50, σ = 5) and B (mean 80, σ = 6): CV_A = 5/50 × 100 = 10%; CV_B = 6/80 × 100 = 7.5%; B is more consistent.

Grouped: xi 4, 8, 12; fi 2, 3, 1; N = 6; sum fx = 8 + 24 + 12 = 44; x̄ = 22/3. sum fx^2 = 32 + 192 + 144 = 368; σ² = 368/6 − (22/3)² = 61.33 − 53.78 = 7.56; σ ≈ 2.75.

**Common errors.** Reporting variance as standard deviation; comparing consistency by σ alone.

> **🧠 Mnemonic — Dispersion measures**
> **"R-M-V-S: Range, Mean deviation, Variance, Standard deviation"**
> R — Range = largest − smallest
> M — Mean deviation = sum |x − a| / n
> V — Variance = mean of squared deviations = mean of squares − square of mean
> S — Standard deviation = square root of variance
> *Why it sticks:* the order goes from crudest to most refined; "mean of squares minus square of mean" fits in one breath.

---

## Chapter 13 — Probability (20 periods)

### 13.1 Events and occurrence of events

**Definition.** A **random experiment** has more than one possible outcome that cannot be predicted in advance. The **sample space** S is the set of all outcomes; an **event** is a subset of S. A **simple (elementary) event** has one outcome; a **compound event** has more. An event **occurs** when the outcome of the trial lies in it.

**Key facts**
1. Impossible event = φ; sure event = S.
2. Sample spaces: coin {H, T}; die {1, ..., 6}; two coins {HH, HT, TH, TT} (4 outcomes); two dice 36 outcomes.
3. n(S) for n coins is 2^n; for n dice 6^n.

**Worked example.** Throwing a die, A = "even number" = {2, 4, 6}; if 4 shows, A has occurred. Two coins: B = "at least one head" = {HH, HT, TH}.

**Common errors.** Treating HT and TH as one outcome; calling an event an outcome.

### 13.2 'Not', 'and' and 'or' events

**Definition.** For events A and B: **not A** (complement A′) = S − A; **A and B** = A ∩ B (both occur); **A or B** = A ∪ B (at least one occurs); **A but not B** = A − B = A ∩ B′.

**Key facts**
1. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
2. Neither A nor B = A′ ∩ B′. Exactly one = (A − B) ∪ (B − A).
3. Set operations from Chapter 1 translate directly into the language of events.

**Worked example.** Die: A = {1, 2, 3, 4}, B = {3, 4, 5}. A or B = {1, 2, 3, 4, 5}; A and B = {3, 4}; not A = {5, 6}; A but not B = {1, 2}; neither = {6}.

**Common errors.** Reading "or" as exclusive; forgetting that 'A or B' includes the overlap.

### 13.3 Exhaustive events

**Definition.** Events E1, E2, ..., En are **exhaustive** if E1 ∪ E2 ∪ ... ∪ En = S: at least one of them must occur in every trial.

**Key facts**
1. A and A′ are always exhaustive.
2. Exhaustive events may overlap.
3. If they are also pairwise disjoint they form a partition of S and their probabilities sum to 1.

**Worked example.** Die: A = {1, 2, 3, 4}, B = {3, 4, 5, 6} are exhaustive (union = S) but not mutually exclusive (3 and 4 are common). A = {1, 2, 3}, B = {5, 6} are not exhaustive (4 is missing).

**Common errors.** Confusing "exhaustive" with "mutually exclusive".

### 13.4 Mutually exclusive events

**Definition.** Events A and B are **mutually exclusive** if they cannot occur together: A ∩ B = φ.

**Key facts**
1. For mutually exclusive events P(A ∪ B) = P(A) + P(B).
2. Simple events of a sample space are mutually exclusive.
3. Mutually exclusive does not mean independent (with positive probabilities they are never independent).

**Worked example.** Die: A = "odd" = {1, 3, 5}, B = "multiple of 4" = {4}: A ∩ B = φ, mutually exclusive. C = "prime" = {2, 3, 5} and A overlap in {3, 5}, not mutually exclusive.

**Common errors.** Calling overlapping events exclusive.

> **🧠 Mnemonic — Exhaustive vs mutually exclusive**
> **"Exhaustive = Everything covered; Exclusive = Ends overlap-free"**
> Exhaustive — union of the events is the whole sample space (nothing left out)
> Mutually exclusive — intersection is empty (no overlap)
> Both together — a complete partition, probabilities add to 1
> *Why it sticks:* exhaustive is about coverage (E for Every outcome), exclusive about separation.

### 13.5 Axiomatic (set-theoretic) approach and its connection with earlier theories

**Definition.** Probability is a function P from events to real numbers satisfying the **Kolmogorov axioms**: (i) 0 ≤ P(E) ≤ 1; (ii) P(S) = 1; (iii) if E and F are mutually exclusive, P(E ∪ F) = P(E) + P(F) (extended to any number of pairwise mutually exclusive events).

**Key facts**
1. **Classical (a priori) theory:** if outcomes are equally likely, P(E) = n(E)/n(S).
2. **Empirical (relative frequency) theory:** P(E) ≈ (times E occurred)/(number of trials) for many trials.
3. The axiomatic approach contains both: the classical rule is a special case with equal probabilities for each simple event; the axioms also cover unequal probabilities.
4. For a finite sample space with simple events w1, ..., wn, assign pi = P(wi) with each pi ≥ 0 and sum pi = 1; then P(E) = sum of pi over wi in E.
5. P(φ) = 0.

**Worked example.** A loaded die has P(1) = P(2) = 0.1, P(3) = P(4) = 0.2, P(5) = 0.3, P(6) = x. Sum must be 1: 0.1 + 0.1 + 0.2 + 0.2 + 0.3 + x = 1 so x = 0.1. P(even) = P(2) + P(4) + P(6) = 0.1 + 0.2 + 0.1 = 0.4.

**Common errors.** Applying n(E)/n(S) when outcomes are not equally likely; probabilities that do not total 1.

### 13.6 Probability of an event

**Rules**
1. If outcomes are equally likely: P(E) = (number of favourable outcomes)/(total number of outcomes).
2. 0 ≤ P(E) ≤ 1; P(sure) = 1; P(impossible) = 0.
3. Odds in favour = P(E) : P(E′).
4. Playing cards: 52 cards, 4 suits of 13; 12 face cards; 26 red; 4 aces.

**Worked example.** Two dice thrown: n(S) = 36. Sum = 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5 outcomes, P = 5/36. Card drawn from 52: P(king or heart) = P(king) + P(heart) − P(king of hearts) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13. Three coins: P(exactly two heads) = 3/8.

**Common errors.** Counting 36 as 21 outcomes for two dice (treating (1,2) and (2,1) alike); not making the outcomes equally likely first.

### 13.7 Probability of 'not', 'and' and 'or' events

**Rules**
1. **Complement:** P(not A) = P(A′) = 1 − P(A).
2. **Addition theorem:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B); for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).
3. P(A − B) = P(A) − P(A ∩ B); P(neither) = 1 − P(A ∪ B).
4. For three events: P(A ∪ B ∪ C) = sum P − sum P(pairs) + P(all three).
5. P(A ∩ B) for independent events = P(A) P(B) (extension).

**Worked example.** If P(A) = 0.54, P(B) = 0.69, P(A ∩ B) = 0.35: P(A ∪ B) = 0.54 + 0.69 − 0.35 = 0.88; P(A′ ∩ B′) = 1 − 0.88 = 0.12; P(A ∩ B′) = 0.54 − 0.35 = 0.19. A card is drawn: P(not an ace) = 1 − 4/52 = 12/13.

**Common errors.** Forgetting to subtract P(A ∩ B); using the product rule for dependent events; treating P(A) + P(B) as the answer for overlapping events.

> **🧠 Mnemonic — Probability rules**
> **"Not: one minus. Or: add, take away both. And (independent): multiply"**
> P(not A) = 1 − P(A)
> P(A or B) = P(A) + P(B) − P(A and B)
> P(A and B) = P(A) × P(B) when independent
> *Why it sticks:* "or" adds but the overlap was counted twice so it is removed once.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set nesting N ⊂ W ⊂ Z ⊂ Q ⊂ R | "Naughty Wolves Zip Quietly Round" | N — Natural; W — Whole; Z — Integers (German *Zahlen*); Q — Rational (*Quotient*); R — Real |
| 2 | Number of subsets | "Two to the n, minus one for proper" | 2^n — subsets of an n-element set (each element is "in" or "out": 2 choices, n times); 2^n − 1 — proper subsets (throw away the set itself); 2^n − 2 — non-empty proper subsets (also throw away φ) |
| 3 | Bracket meaning | "Square Soaks it in, Round Rejects" | Square [ ] — Soaks in the end point (includes, ≤ or ≥); Round ( ) — Rejects the end point (excludes, < or >) |
| 4 | Union and intersection symbols | "∪ is a Cup that collects everything; ∩ is a Cap that covers only the common part" | ∪ (cup) — all elements, "or"; ∩ (cap) — only common elements, "and" |
| 5 | De Morgan's laws | "Break the line, change the sign" | Break the line — distribute the complement bar over each set; Change the sign — ∪ becomes ∩, ∩ becomes ∪ |
| 6 | Domain, Co-domain, Range | "DIRT: Domain In, Range Taken-out" | D — Domain: the inputs (first elements); I — In: they go in; R — Range: the outputs actually reached; T — Taken out of the co-domain (a subset of it) |
| 7 | Standard real functions: domain and range | "Constant Is Plain, Rational Rarely, Modulus Mostly Positive, Signum Sees Three, Exponential Exceeds zero, Log Loves positives, Greatest-integer Gives integers" | Constant — range one value {c}; Identity — R to R; Polynomial — domain R; Rational — domain excludes zeros of the denominator; Modulus — range [0, ∞); Signum — range {−1, 0, 1}; Exponential — range (0, ∞); Logarithmic — domain (0, ∞); Greatest-integer — range Z |
| 8 | Common angle conversions | "Pi is a half-turn: 30, 45, 60, 90 are pi over 6, 4, 3, 2" | pi = 180 degrees; 30 degrees = pi/6; 45 degrees = pi/4; 60 degrees = pi/3; 90 degrees = pi/2 |
| 9 | sin values at 0, 30, 45, 60, 90 | "Root of 0, 1, 2, 3, 4 divided by 2" | sin: sqrt0/2, sqrt1/2, sqrt2/2, sqrt3/2, sqrt4/2 = 0, 1/2, 1/sqrt2, sqrt3/2, 1; cos: the same list reversed; tan = sin / cos |
| 10 | Signs by quadrant (ASTC) | "All Students Take Chocolate" (or "Add Sugar To Coffee") | A — All positive (quadrant I); S — Sin (and cosec) positive (II); T — Tan (and cot) positive (III); C — Cos (and sec) positive (IV) |
| 11 | Where each function breaks | "Tan and Sec dislike odd halves of pi; Cot and Cosec dislike multiples of pi" | tan, sec — undefined where cos = 0, at (2n+1) pi/2; cot, cosec — undefined where sin = 0, at n pi |
| 12 | Signs in compound angle formulas | "Sin keeps the sign, Cos flips it" | sin(x ± y) = sin x cos y ± cos x sin y (same sign as in the bracket); cos(x ± y) = cos x cos y ∓ sin x sin y (opposite sign) |
| 13 | Sum-to-product patterns | "Sin plus sin: sin-cos; Sin minus sin: cos-sin; Cos plus cos: cos-cos; Cos minus cos: minus sin-sin" | sinx + siny = 2 sin(half-sum) cos(half-diff); sinx − siny = 2 cos(half-sum) sin(half-diff); cosx + cosy = 2 cos(half-sum) cos(half-diff); cosx − cosy = −2 sin(half-sum) sin(half-diff) |
| 14 | Triple angle formulas | "Sin: 3 then 4, Cos: 4 then 3" | sin 3x = 3 sin x − 4 sin^3 x (3 first, then 4); cos 3x = 4 cos^3 x − 3 cos x (4 first, then 3) |
| 15 | Powers of i | "I, minus one, minus I, one" | i^1 = i; i^2 = −1; i^3 = −i; i^4 = 1 (then the cycle repeats) |
| 16 | Order matters or not | "Permutation = Position, Combination = Committee" | Permutation — Position matters (order counts), nPr; Combination — Committee (order does not), nCr |
| 17 | Binomial general term | "Choose r, a goes down, b goes up" | T(r+1) = nCr — choose r; a^(n−r) — a counts down from n; b^r — b counts up from 0 |
| 18 | Forms of a straight line | "A point-slope, mx+c, two points, intercepts: Parallels Pick Some Two Interesting" | Parallel to axis — x = a, y = b; Point-slope — y − y1 = m(x − x1); Slope-intercept — y = mx + c; Two-point — y − y1 = (y2 − y1)/(x2 − x1) × (x − x1); Intercept — x/a + y/b = 1 |
| 19 | Parabola: which way it opens | "The squared letter names the axis; the sign names the way" | y^2 = 4ax — squared y, so axis is the x-axis; positive, opens right; y^2 = −4ax — opens left; x^2 = 4ay — axis is the y-axis; positive, opens up; x^2 = −4ay — opens down |
| 20 | Ellipse versus hyperbola, c^2 and e | "Ellipse Elbows in (minus), Hyperbola Hops out (plus)" | Ellipse — c^2 = a^2 − b^2 and e < 1; Hyperbola — c^2 = a^2 + b^2 and e > 1; Parabola — e = 1 |
| 21 | Standard limits | "Sine over self is one; one minus cos over self is zero" | sin x / x → 1; tan x / x → 1; (1 − cos x)/x → 0; (1 − cos x)/x^2 → 1/2 |
| 22 | Product and quotient rules | "Product: first-d-second plus second-d-first. Quotient: low d-high minus high d-low, over low squared" | (uv)′ = u′v + uv′; (u/v)′ = (v u′ − u v′)/v^2 — "low d-high minus high d-low, over the square of what's below" |
| 23 | Signs of trigonometric derivatives | "Co-functions are Cold (negative)" | sin → cos (positive); cos → −sin (negative: starts with co); tan → sec^2 (positive); cot → −cosec^2 (negative: starts with co); sec → sec tan (positive); cosec → −cosec cot (negative: starts with co) |
| 24 | Dispersion measures | "R-M-V-S: Range, Mean deviation, Variance, Standard deviation" | R — Range = largest − smallest; M — Mean deviation = sum /x − a/ / n; V — Variance = mean of squared deviations = mean of squares − square of mean; S — Standard deviation = square root of variance |
| 25 | Exhaustive vs mutually exclusive | "Exhaustive = Everything covered; Exclusive = Ends overlap-free" | Exhaustive — union of the events is the whole sample space (nothing left out); Mutually exclusive — intersection is empty (no overlap); Both together — a complete partition, probabilities add to 1 |
| 26 | Probability rules | "Not: one minus. Or: add, take away both. And (independent): multiply" | P(not A) = 1 − P(A); P(A or B) = P(A) + P(B) − P(A and B); P(A and B) = P(A) × P(B) when independent |

---

## Sources
- Parent syllabus: `../OD_Class-11_Science-PCM.md` §3.3 Mathematics — Class XI (Council of Higher Secondary Education, Odisha; one paper, 3 hours, 80 marks, 180 periods; internal assessment 20 marks).
- *Mathematics Textbook for Class XI, Part I and Part II*, NCERT (chapters on Sets; Relations and Functions; Trigonometric Functions; Complex Numbers and Quadratic Equations; Linear Inequalities; Permutations and Combinations; Binomial Theorem; Straight Lines; Conic Sections; Introduction to Three Dimensional Geometry; Limits and Derivatives; Statistics; Probability).
- > ⚠️ Unverified — the Council's extracted syllabus has no Prescribed Books block for Mathematics; the OSBTPP +2 Mathematics volumes are in general use in Odisha but this is not confirmed from the Council's document.
