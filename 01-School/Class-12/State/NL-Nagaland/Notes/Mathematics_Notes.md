---
notes_for: school|NL|Class-12|Science-PCM
board: NBSE (Nagaland Board of School Education)
level: Class 12 (Senior Secondary / Board)
subject: Mathematics
textbook: Mathematics Part I and Part II, Class XII (NCERT); R.S. Aggarwal, Senior Secondary School Mathematics for Class 12; K.C. Sinha, A Textbook of Mathematics Class XII
session: 2026-27
mnemonic_count: 104
last_written: 2026-10-18
---

# Nagaland (NBSE) Class 12 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../NL_Class-12_Science-PCM.md` (section 3.3, Mathematics, 80 marks, no practical) · Textbooks: NCERT Mathematics Part I and II; R.S. Aggarwal; K.C. Sinha*

## How to use these notes

> **NBSE scope note (PCM).** Nagaland's Class XII Mathematics is Theory 80 + Internal 20: Relations and Functions 8, Algebra 12, Calculus 35, Vectors and Three-Dimensional Geometry 14, Linear Programming 4, Probability 7. NBSE's itemised deletion list is published only as scanned images and could not be read; the notes cover the full NCERT scope listed in the NBSE sub-topics, and any topic found in the deletion pages is out of examination scope. Weightages follow Nagaland, not Mizoram.

The six units of the NBSE syllabus (I Relations and Functions, II Algebra, III Calculus, IV Vectors and Three-Dimensional Geometry, V Linear Programming, VI Probability) are `##` sections, in syllabus order. Every sub-topic named in the syllabus table has its own `###` heading numbered `unit.topic`. Each carries Definition, Key facts, Rules, Worked example (with arithmetic), Common errors and, where there is a list or sequence, a 🧠 mnemonic with its expansion. All mnemonics are collected in the Master List at the end.

**Exam pattern:** 80 marks, 3 hours, 32 questions — 16 objective (1 mark), 4 Short Answer I (2), 8 Short Answer II (4), 4 Long Answer (6); no overall choice, internal choice in five questions. **There is no practical.**

**Weightage:** I = 8, II = 10, III = 34, IV = 14, V = 6, VI = 8.

**Syllabus limits to respect:** determinants up to 3 × 3; simple standard types of integration only; FTC without proof; area under standard-form simple curves; linear programming with up to three non-trivial constraints; the plane is not named in Unit IV (see the unverified flag there). Unlike the Manipur/CBSE rationalised notes, the NBSE table **includes** composite functions, the inverse of a function, and the variance of a random variable, so these have their own headings.

**Notation:** `√` square root, `∫` integral, `Σ` sum, `A'` or `Aᵀ` transpose, `|A|` determinant, `⁻¹` inverse or inverse function, vectors written in bold-style letters a, b with unit vectors i, j, k.

---

## Unit I — Relations and Functions

*Weightage: 8 marks.* Covers relations (reflexive, symmetric, transitive, equivalence), one-one/onto functions, composite functions, inverse of a function, and inverse trigonometric functions with principal value branches.

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R from a set A to a set B is a subset of A × B. A relation **on** A is a subset of A × A. If (a, b) ∈ R we write a R b.

- **Empty relation:** R = ∅ (no element is related to any element).
- **Universal relation:** R = A × A (every element is related to every element).
- **Reflexive:** (a, a) ∈ R for every a ∈ A.
- **Symmetric:** (a, b) ∈ R ⟹ (b, a) ∈ R.
- **Transitive:** (a, b) ∈ R and (b, c) ∈ R ⟹ (a, c) ∈ R.
- **Equivalence relation:** reflexive, symmetric and transitive together.

**Key facts**
1. If A has n elements, A × A has n² elements, so the number of relations on A is 2^(n²).
2. Number of reflexive relations on an n-element set = 2^(n² − n) (diagonal pairs are forced; the other n² − n pairs are free).
3. Number of symmetric relations = 2^(n(n+1)/2).
4. The empty and universal relations are both symmetric and transitive; the universal relation is an equivalence relation; the empty relation on a non-empty set is not reflexive.
5. An equivalence relation partitions A into disjoint **equivalence classes** [a] = {x ∈ A : x R a}. Any two classes are either identical or disjoint, and their union is A.
6. Examples: "is parallel to" for lines, "has the same remainder on division by 3", "is congruent to" for triangles are equivalence relations. "Is less than" is transitive only; "is perpendicular to" is symmetric only; "is a divisor of" on positive integers is reflexive and transitive but not symmetric.
7. Congruence modulo n: a ≡ b (mod n) when n divides a − b is an equivalence relation on Z.

**Rules (how to test).**
- Reflexive: pick arbitrary a, show a R a.
- Symmetric: assume a R b, derive b R a.
- Transitive: assume a R b and b R c, derive a R c.
- To disprove a property, give **one counter-example**.

**Worked example 1.** On Z, define R = {(a, b) : a − b is divisible by 5}. Show R is an equivalence relation and name the classes.
- Reflexive: a − a = 0 = 5 × 0, divisible by 5, so a R a.
- Symmetric: if 5 | (a − b) then a − b = 5m, so b − a = 5(−m), hence 5 | (b − a).
- Transitive: a − b = 5m and b − c = 5n give a − c = 5(m + n), divisible by 5.
- Hence R is an equivalence relation. Classes: [0] = {…, −10, −5, 0, 5, 10, …}, [1] = {…, −9, −4, 1, 6, 11, …}, [2], [3], [4]. Exactly five classes (remainders 0 to 4).

**Worked example 2.** A = {1, 2, 3}, R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}. Reflexive: yes (all diagonal pairs present). Symmetric: (1, 2) ∈ R but (2, 1) ∉ R, so no. Transitive: (1, 2) and (2, 3) are in R but (1, 3) ∉ R, so no. Hence R is only reflexive.

**Worked example 3.** On the set of all lines in a plane, L1 R L2 iff L1 ⊥ L2. Not reflexive (no line is perpendicular to itself). Symmetric: yes. Not transitive: if L1 ⊥ L2 and L2 ⊥ L3 then L1 ∥ L3, not L1 ⊥ L3. So R is symmetric only.

**Common errors**
- Checking transitivity with a single pair instead of for all chains; for a counter-example one failing chain suffices, but for a proof the argument must be general.
- Believing "symmetric and transitive imply reflexive" always. It fails if some element is related to nothing: A = {1, 2}, R = {(1, 1)} is symmetric and transitive but not reflexive on A.
- Forgetting that vacuous conditions hold: the empty relation is symmetric and transitive.

> **🧠 Mnemonic — conditions for an equivalence relation**
> **RST — "Really Sweet Tea"**
> R — Reflexive (a R a)
> S — Symmetric (a R b ⟹ b R a)
> T — Transitive (a R b, b R c ⟹ a R c)
> *Why it sticks:* a cup of "Really Sweet Tea" must have all three — remove any one and the relation is not an equivalence.

> **🧠 Mnemonic — order of proof**
> **"Same, Swap, Chain"**
> Same — a with itself (reflexive)
> Swap — exchange a and b (symmetric)
> Chain — link a→b→c to a→c (transitive)
> *Why it sticks:* the three physical actions mirror the three properties in the order you prove them.

### 1.2 One-to-one and onto functions

**Definition.** A **function** f : A → B assigns to each element x ∈ A exactly one element f(x) ∈ B. A is the **domain**, B the **codomain**, and {f(x) : x ∈ A} ⊆ B is the **range**.

- **One-one (injective):** f(x₁) = f(x₂) ⟹ x₁ = x₂; equivalently, different inputs give different outputs.
- **Onto (surjective):** for every y ∈ B there exists x ∈ A with f(x) = y; equivalently, range = codomain.
- **Bijective:** both one-one and onto.

**Key facts**
1. Horizontal line test: f is one-one iff no horizontal line meets the graph more than once (for real functions). Onto iff every horizontal line in the codomain meets the graph at least once.
2. For finite sets with |A| = m, |B| = n: the number of functions is nᵐ; one-one functions exist only if m ≤ n and number n!/(n − m)! = nPm; onto functions need m ≥ n; a function between sets of the same finite size is one-one iff it is onto.
3. A strictly increasing or strictly decreasing function is one-one.
4. Whether a function is onto depends on the codomain chosen. f(x) = x² on R is not onto R but is onto [0, ∞).
5. Even-degree polynomials are generally not one-one on R; odd-degree ones are onto R.
6. f(x) = |x| on R is neither one-one nor onto R. f(x) = x³ on R is bijective. f(x) = 2x + 3 on R is bijective.

*Note:* composite functions and the inverse of a function are covered in 1.3 and 1.4 (listed in the NBSE syllabus).

**Rules (how to test).**
- One-one: assume f(x₁) = f(x₂), simplify to x₁ = x₂.
- Onto: let y be in the codomain, solve y = f(x) for x, check x lies in the domain.

**Worked example 1.** f : R → R, f(x) = 3x − 5. One-one: 3x₁ − 5 = 3x₂ − 5 ⟹ 3x₁ = 3x₂ ⟹ x₁ = x₂. Onto: let y ∈ R, then y = 3x − 5 gives x = (y + 5)/3 ∈ R, and f(x) = y. So f is bijective.

**Worked example 2.** f : R → R, f(x) = x². f(2) = f(−2) = 4 with 2 ≠ −2, so not one-one. For y = −1 there is no real x with x² = −1, so not onto.

**Worked example 3.** f : N → N, f(x) = 2x. One-one: 2x₁ = 2x₂ ⟹ x₁ = x₂. Not onto: 1 has no pre-image in N. Hence one-one but not onto.

**Worked example 4.** f : R → R, f(x) = x³ + 1. One-one: x₁³ = x₂³ ⟹ x₁ = x₂ (cube root is unique over R). Onto: y = x³ + 1 ⟹ x = (y − 1)^(1/3) ∈ R. Bijective.

**Worked example 5 (counting).** If A has 3 elements and B has 4: total functions = 4³ = 64; one-one = 4 × 3 × 2 = 24; onto = 0 (since 3 < 4).

**Common errors**
- Declaring a function onto without naming the codomain.
- Testing one-one by plugging two values: a single pair of equal outputs disproves one-one, but a proof needs the general argument.
- Treating a relation as a function when one input has two outputs (fails the "exactly one" rule).

> **🧠 Mnemonic — one-one vs onto**
> **"Injection = Individual, Surjection = Saturate"**
> Injective (one-one) — Individual: every input has its own unique output
> Surjective (onto) — Saturate: every codomain element is hit at least once
> Bijective — both: perfect pairing
> *Why it sticks:* an injection goes to one point individually; a "sur-" (over) jection covers the whole target.

> **🧠 Mnemonic — graph tests**
> **"Vertical for Function, Horizontal for One-one"**
> Vertical line meets graph at most once → it is a function
> Horizontal line meets graph at most once → it is one-one
> Horizontal line meets every y of the codomain → it is onto
> *Why it sticks:* V comes first (is it a function at all?), H comes second (what kind?).

### 1.3 Composite functions

**Definition.** If f : A → B and g : B → C, the **composite function** g ∘ f : A → C is defined by (g ∘ f)(x) = g(f(x)). The inner function acts first; the range of the inner function must lie inside the domain of the outer one.

**Key facts**
1. Composition is generally **not commutative**: f ∘ g ≠ g ∘ f.
2. Composition is **associative**: h ∘ (g ∘ f) = (h ∘ g) ∘ f.
3. If f and g are both one-one, g ∘ f is one-one; if both are onto, g ∘ f is onto.
4. If g ∘ f is one-one then f is one-one; if g ∘ f is onto then g is onto.
5. The identity function I(x) = x satisfies f ∘ I = I ∘ f = f.
6. Read right to left: in g ∘ f, f is applied first.

**Worked example 1.** f(x) = 2x + 1, g(x) = x². (g ∘ f)(x) = g(2x + 1) = (2x + 1)² = 4x² + 4x + 1; (f ∘ g)(x) = f(x²) = 2x² + 1. They differ.

**Worked example 2.** f(x) = |x|, g(x) = sin x. (f ∘ g)(x) = |sin x|; (g ∘ f)(x) = sin |x|. Both are defined on R but are different functions.

**Worked example 3 (domain).** f(x) = √x on [0, ∞), g(x) = x − 4 on R. (f ∘ g)(x) = √(x − 4) is defined only when x − 4 ≥ 0, i.e. x ≥ 4, because g(x) must lie in the domain of f.

**Common errors**
- Applying the outer function first (reading g ∘ f left to right).
- Forgetting to restrict the domain so that the inner range lies in the outer domain.
- Assuming g ∘ f = f ∘ g.

> **🧠 Mnemonic — order of a composite**
> **"Inside-Out: g after f"**
> In g ∘ f the function nearest the x (f) acts first, then g
> *Why it sticks:* g ∘ f is read "g of f of x" — f sits closest to x, just like the inner bracket.

### 1.4 Inverse of a function

**Definition.** A function f : A → B is **invertible** if there is a function g : B → A with g ∘ f = I_A and f ∘ g = I_B. Then g is the **inverse** of f, written f⁻¹.

**Key facts**
1. f is invertible **iff f is bijective** (one-one and onto).
2. The inverse is **unique**.
3. (f⁻¹)⁻¹ = f; (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹ (order reverses).
4. f⁻¹(f(x)) = x and f(f⁻¹(y)) = y.
5. The graph of f⁻¹ is the reflection of the graph of f in the line y = x.
6. Method: put y = f(x), solve for x in terms of y, then swap the names to get f⁻¹(x) (or keep f⁻¹(y)).
7. A non-bijective function can be made invertible by restricting domain and codomain (this is how the principal value branches of inverse trigonometric functions arise, see 1.5).

**Worked example 1.** f : R → R, f(x) = 3x + 4. y = 3x + 4 ⟹ x = (y − 4)/3. f⁻¹(y) = (y − 4)/3.

**Worked example 2.** f : [0, ∞) → [0, ∞), f(x) = x². It is one-one and onto, so invertible: y = x² ⟹ x = √y (x ≥ 0), f⁻¹(y) = √y.

**Worked example 3.** f : R − {−4/3} → R − {4/3}, f(x) = 4x/(3x + 4). y(3x + 4) = 4x ⟹ 3xy + 4y = 4x ⟹ x(4 − 3y) = 4y ⟹ x = 4y/(4 − 3y). So f⁻¹(y) = 4y/(4 − 3y), y ≠ 4/3.

**Common errors**
- Confusing f⁻¹(x) with 1/f(x) (reciprocal).
- Trying to invert a function that is not bijective without restricting domain/codomain.
- Writing (g ∘ f)⁻¹ = g⁻¹ ∘ f⁻¹.

> **🧠 Mnemonic — finding the inverse**
> **"Solve for x, Swap the Roles"**
> Put y = f(x); solve for x; swap input and output names
> *Why it sticks:* the inverse undoes f, so inputs and outputs trade places.

> **🧠 Mnemonic — inverse of a composite**
> **"Socks and Shoes"**
> (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹
> *Why it sticks:* you put on socks then shoes, but undo shoes first, then socks.

### 1.5 Inverse trigonometric functions — definition, range, domain, principal value branches, graphs

**Definition.** Trigonometric functions are many-one over R, so they are restricted to a **branch** on which each is bijective onto its range; the inverse of that restricted function is the **inverse trigonometric function**. The **principal value branch** is the standard choice. If sin θ = x on the branch, then sin⁻¹ x = θ. Note sin⁻¹ x means "arcsin x", **not** 1/sin x.

**Key facts — domain, range (principal value branch)**

| Function | Domain | Range (principal value branch) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1), i.e. |x| ≥ 1 | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1), i.e. |x| ≥ 1 | [−π/2, π/2] − {0} |

**Principal values** (a few standard ones): sin⁻¹(1/2) = π/6; sin⁻¹(−1/2) = −π/6; cos⁻¹(1/2) = π/3; cos⁻¹(−1/2) = 2π/3; tan⁻¹(1) = π/4; tan⁻¹(−1) = −π/4; tan⁻¹(√3) = π/3; cot⁻¹(1) = π/4; sec⁻¹(2) = π/3; cosec⁻¹(2) = π/6; cos⁻¹(0) = π/2; sin⁻¹(1) = π/2.

**Graphs.** The graph of the inverse is the mirror image of the graph of the restricted trigonometric function in the line y = x. Hence:
- sin⁻¹ x rises from (−1, −π/2) through the origin to (1, π/2), odd and increasing.
- cos⁻¹ x falls from (−1, π) through (0, π/2) to (1, 0), decreasing.
- tan⁻¹ x rises through the origin with horizontal asymptotes y = ±π/2, odd and increasing.
- cot⁻¹ x falls from asymptote y = π (left) to y = 0 (right), passing (0, π/2).
- sec⁻¹ x has two branches (x ≤ −1 with y ∈ (π/2, π], x ≥ 1 with y ∈ [0, π/2)), asymptote y = π/2.
- cosec⁻¹ x has two branches (x ≤ −1 with y ∈ [−π/2, 0), x ≥ 1 with y ∈ (0, π/2]), asymptote y = 0.

**Rules / identities**
1. sin(sin⁻¹ x) = x for x ∈ [−1, 1]; sin⁻¹(sin θ) = θ only for θ ∈ [−π/2, π/2]. Similarly cos⁻¹(cos θ) = θ only for θ ∈ [0, π]; tan⁻¹(tan θ) = θ only for θ ∈ (−π/2, π/2).
2. sin⁻¹(−x) = −sin⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x; cosec⁻¹(−x) = −cosec⁻¹ x.
3. cos⁻¹(−x) = π − cos⁻¹ x; cot⁻¹(−x) = π − cot⁻¹ x; sec⁻¹(−x) = π − sec⁻¹ x.
4. sin⁻¹ x + cos⁻¹ x = π/2 (x ∈ [−1, 1]); tan⁻¹ x + cot⁻¹ x = π/2 (x ∈ R); sec⁻¹ x + cosec⁻¹ x = π/2 (|x| ≥ 1).
5. sin⁻¹(1/x) = cosec⁻¹ x, cos⁻¹(1/x) = sec⁻¹ x (|x| ≥ 1); tan⁻¹(1/x) = cot⁻¹ x for x > 0.
6. tan⁻¹ x + tan⁻¹ y = tan⁻¹[(x + y)/(1 − xy)] if xy < 1; = π + tan⁻¹[(x + y)/(1 − xy)] if x, y > 0 and xy > 1.
7. tan⁻¹ x − tan⁻¹ y = tan⁻¹[(x − y)/(1 + xy)] if xy > −1.
8. 2 tan⁻¹ x = sin⁻¹[2x/(1 + x²)] (|x| ≤ 1) = cos⁻¹[(1 − x²)/(1 + x²)] (x ≥ 0) = tan⁻¹[2x/(1 − x²)] (|x| < 1).

**Worked example 1.** Find sin⁻¹(sin 2π/3). 2π/3 ∉ [−π/2, π/2]. sin(2π/3) = sin(π − π/3) = sin(π/3). So sin⁻¹(sin 2π/3) = π/3.

**Worked example 2.** Evaluate cos⁻¹(cos 7π/6). 7π/6 ∉ [0, π]. cos(7π/6) = cos(2π − 5π/6) = cos(5π/6), and 5π/6 ∈ [0, π]. Answer: 5π/6.

**Worked example 3.** Prove tan⁻¹(1/2) + tan⁻¹(1/3) = π/4. Here xy = 1/6 < 1, so sum = tan⁻¹[(1/2 + 1/3)/(1 − 1/6)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹(1) = π/4.

**Worked example 4.** Simplify tan⁻¹[(√(1 + x²) − 1)/x], x ≠ 0. Put x = tan θ, θ ∈ (−π/2, π/2). Then √(1 + x²) = sec θ and (sec θ − 1)/tan θ = (1 − cos θ)/sin θ = 2 sin²(θ/2) / (2 sin(θ/2) cos(θ/2)) = tan(θ/2). So the expression = tan⁻¹(tan θ/2) = θ/2 (as θ/2 ∈ (−π/4, π/4)) = (1/2) tan⁻¹ x.

**Worked example 5.** Solve tan⁻¹ 2x + tan⁻¹ 3x = π/4. Using identity (valid if 6x² < 1): (2x + 3x)/(1 − 6x²) = tan(π/4) = 1 ⟹ 5x = 1 − 6x² ⟹ 6x² + 5x − 1 = 0 ⟹ (6x − 1)(x + 1) = 0 ⟹ x = 1/6 or x = −1. For x = −1, 6x² = 6 > 1 and both terms are negative, so the sum cannot be π/4; reject. Answer: x = 1/6.

**Common errors**
- Reading sin⁻¹ x as (sin x)⁻¹.
- Writing sin⁻¹(sin 5π/6) = 5π/6; the answer is π/6 (the principal value).
- Applying the tan⁻¹ addition formula without checking xy < 1, which changes the answer by π.
- Mixing up the range of cos⁻¹ ([0, π]) and sin⁻¹ ([−π/2, π/2]).
- Giving cot⁻¹ the range (−π/2, π/2) instead of (0, π) (NCERT uses (0, π)).

> **🧠 Mnemonic — principal value ranges**
> **"Co-functions live on top: [0, π]"**
> cos⁻¹ → [0, π]
> cot⁻¹ → (0, π)
> sec⁻¹ → [0, π] − {π/2}
> The other three (sin⁻¹, tan⁻¹, cosec⁻¹) → centred on 0, i.e. [−π/2, π/2] type
> *Why it sticks:* every "co-" function has a name starting with c and sits in the upper half-plane (0 to π); the non-co functions straddle zero.

> **🧠 Mnemonic — ranges that exclude a point**
> **"Reciprocals Remove the Root"**
> sec⁻¹ removes π/2 (cos is 0 there)
> cosec⁻¹ removes 0 (sin is 0 there)
> *Why it sticks:* a reciprocal function cannot take the value where its partner is zero, so that angle is deleted from the range.

> **🧠 Mnemonic — SOH-CAH-TOA (to build right triangles for substitutions)**
> **SOH-CAH-TOA**
> S — Sine = Opposite / Hypotenuse
> C — Cosine = Adjacent / Hypotenuse
> T — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard chant; use it to convert "sin⁻¹ x = θ" into a triangle with opposite = x, hypotenuse = 1 and find cos θ = √(1 − x²).

> **🧠 Mnemonic — sign of trigonometric ratios in each quadrant (to reduce to the principal branch)**
> **ASTC — "All Students Take Chocolate"**
> A — All positive in quadrant I
> S — Sine (and cosec) positive in quadrant II
> T — Tangent (and cot) positive in quadrant III
> C — Cosine (and sec) positive in quadrant IV
> *Why it sticks:* go anticlockwise from quadrant I; the word order matches the quadrant order.

## Unit II — Algebra

*Weightage: 10 marks.* Matrices and determinants of order up to 3 × 3, adjoint, inverse, and solving linear systems by the matrix method.

### 2.1 Matrices — concept, notation, order, equality, types, zero matrix

**Definition.** A **matrix** is a rectangular array of numbers (entries) arranged in m rows and n columns, written A = [aᵢⱼ]ₘₓₙ, where aᵢⱼ is the entry in the i-th row and j-th column. Its **order** is m × n (rows × columns).

**Key facts — types**
1. **Row matrix:** one row (1 × n). **Column matrix:** one column (m × 1).
2. **Square matrix:** m = n. Its **principal (main) diagonal** has entries aᵢᵢ.
3. **Diagonal matrix:** square, aᵢⱼ = 0 for i ≠ j. **Scalar matrix:** diagonal with all diagonal entries equal. **Identity matrix** Iₙ: scalar with diagonal entries 1.
4. **Zero (null) matrix:** all entries 0.
5. **Upper triangular:** aᵢⱼ = 0 for i > j; **lower triangular:** aᵢⱼ = 0 for i < j.
6. **Equal matrices:** same order and corresponding entries equal.
7. A matrix with m × n entries has mn entries; number of possible matrices of order m × n with entries from a set of k values is k^(mn).
8. Constructing from a rule: for a 2 × 2 matrix with aᵢⱼ = (i + 2j)²/2: a₁₁ = 9/2, a₁₂ = 25/2, a₂₁ = 8, a₂₂ = 18.

**Worked example.** Construct a 3 × 2 matrix with aᵢⱼ = |i − 3j|/2. a₁₁ = |1 − 3|/2 = 1; a₁₂ = |1 − 6|/2 = 5/2; a₂₁ = |2 − 3|/2 = 1/2; a₂₂ = |2 − 6|/2 = 2; a₃₁ = 0; a₃₂ = |3 − 6|/2 = 3/2. Matrix = [[1, 5/2], [1/2, 2], [0, 3/2]].

**Common errors**
- Writing order as columns × rows. It is **rows × columns**.
- Calling any matrix with equal diagonal entries "scalar" without checking off-diagonal entries are zero.

> **🧠 Mnemonic — order of a matrix**
> **"RC Cola — Rows then Columns"**
> R — Rows first
> C — Columns second
> *Why it sticks:* the drink's name is the order of the reading; the same order is used in aᵢⱼ (i = row, j = column).

> **🧠 Mnemonic — types of square matrices by inclusion**
> **"Identity ⊂ Scalar ⊂ Diagonal ⊂ Square"**
> Identity — diagonal all 1
> Scalar — diagonal all equal
> Diagonal — only diagonal non-zero
> Square — m = n
> *Why it sticks:* like Russian dolls — each is a special case of the next outer one.

### 2.2 Transpose of a matrix

**Definition.** The **transpose** of A = [aᵢⱼ]ₘₓₙ is the n × m matrix A' (or Aᵀ) whose (j, i) entry is aᵢⱼ: rows become columns.

**Rules**
1. (A')' = A.
2. (kA)' = kA'.
3. (A + B)' = A' + B'.
4. **(AB)' = B'A'** — order reverses.

**Worked example.** A = [[1, 2, 3], [4, 5, 6]] (2 × 3), A' = [[1, 4], [2, 5], [3, 6]] (3 × 2). Check (AB)' = B'A' with B = [[1], [0], [2]]: AB = [1 + 0 + 6, 4 + 0 + 12]ᵀ = [7, 16]ᵀ; (AB)' = [7, 16]. B' = [1, 0, 2]; B'A' = [1·1 + 0·2 + 2·3, 1·4 + 0·5 + 2·6] = [7, 16]. Equal, as the rule says.

**Common errors**
- Writing (AB)' = A'B'. The orders usually do not even allow that product.
- Forgetting that transpose changes the order from m × n to n × m.

> **🧠 Mnemonic — reversal law**
> **"Socks and Shoes"**
> You put on socks, then shoes (AB); to undo, you remove shoes first, then socks. So (AB)' = B'A' and later (AB)⁻¹ = B⁻¹A⁻¹.
> *Why it sticks:* undoing any sequence reverses the order.

### 2.3 Symmetric and skew-symmetric matrices

**Definition.** A square matrix A is **symmetric** if A' = A (aᵢⱼ = aⱼᵢ) and **skew-symmetric** if A' = −A (aᵢⱼ = −aⱼᵢ).

**Key facts**
1. Diagonal entries of a skew-symmetric matrix are all 0 (aᵢᵢ = −aᵢᵢ).
2. For any square matrix A, A + A' is symmetric and A − A' is skew-symmetric.
3. **Every square matrix is uniquely the sum of a symmetric and a skew-symmetric matrix:** A = ½(A + A') + ½(A − A').
4. If A is symmetric, kA and Aⁿ are symmetric; AA' and A'A are symmetric for every A.
5. The sum of two symmetric matrices is symmetric; the product of two symmetric matrices is symmetric iff they commute.

**Worked example.** Express A = [[3, 5], [1, −1]] as a sum of symmetric P and skew-symmetric Q. A' = [[3, 1], [5, −1]]. P = ½(A + A') = ½[[6, 6], [6, −2]] = [[3, 3], [3, −1]], symmetric. Q = ½(A − A') = ½[[0, 4], [−4, 0]] = [[0, 2], [−2, 0]], skew-symmetric. Check P + Q = [[3, 5], [1, −1]] = A.

**Proof (fact 2).** (A + A')' = A' + A'' = A' + A = A + A', so symmetric. (A − A')' = A' − A = −(A − A'), so skew-symmetric.

**Common errors**
- Thinking a skew-symmetric matrix can have a non-zero diagonal.
- Forgetting the factor ½ in the decomposition.
- Claiming AB is symmetric when A, B are symmetric without checking AB = BA.

> **🧠 Mnemonic — symmetric vs skew**
> **"Mirror and Minus-mirror"**
> Symmetric — entries mirror across the diagonal (aᵢⱼ = aⱼᵢ)
> Skew — entries mirror with a minus sign (aᵢⱼ = −aⱼᵢ), diagonal zero
> *Why it sticks:* the diagonal is a mirror; skew puts a minus sign on the reflection, so the mirror line itself must vanish.

### 2.4 Addition, scalar multiplication and multiplication of matrices, and their properties

**Definition.**
- **Addition:** for A = [aᵢⱼ], B = [bᵢⱼ] of the same order, A + B = [aᵢⱼ + bᵢⱼ].
- **Scalar multiplication:** kA = [k aᵢⱼ].
- **Multiplication:** for A of order m × n and B of order n × p, AB is of order m × p with (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ (row i of A dotted with column j of B).

**Key facts**
1. Addition is commutative and associative; zero matrix is the additive identity; −A is the additive inverse.
2. Multiplication is associative, A(B + C) = AB + AC, (A + B)C = AC + BC, AI = IA = A.
3. Multiplication is **not commutative** in general: AB ≠ BA (BA may not even exist).
4. AB = O does **not** imply A = O or B = O.
5. AB = AC does not imply B = C (no cancellation law).
6. Product exists only if (columns of A) = (rows of B).
7. (A + B)² = A² + AB + BA + B² (not A² + 2AB + B²) in general.
8. Powers: A² = AA, Aⁿ for square A.

**Worked example 1.** A = [[1, 2], [3, 4]], B = [[2, 0], [1, 5]].
AB: (1,1) = 1·2 + 2·1 = 4; (1,2) = 1·0 + 2·5 = 10; (2,1) = 3·2 + 4·1 = 10; (2,2) = 3·0 + 4·5 = 20. AB = [[4, 10], [10, 20]].
BA: (1,1) = 2·1 + 0·3 = 2; (1,2) = 2·2 + 0·4 = 4; (2,1) = 1·1 + 5·3 = 16; (2,2) = 1·2 + 5·4 = 22. BA = [[2, 4], [16, 22]]. So AB ≠ BA.

**Worked example 2.** If A = [[0, 1], [0, 0]], then A² = [[0·0 + 1·0, 0·1 + 1·0], [0, 0]] = O although A ≠ O. This shows AB = O does not force a zero factor.

**Worked example 3.** Find x if [x 4 1] [[1, 2, 1], [2, 0, 1], [0, 1, 2]] [x, 4, −1]ᵀ = 0 (a 1 × 3 times 3 × 3 times 3 × 1). First row-vector times matrix: [x·1 + 4·2 + 1·0, x·2 + 4·0 + 1·1, x·1 + 4·1 + 1·2] = [x + 8, 2x + 1, x + 6]. Multiply by column [x, 4, −1]ᵀ: x(x + 8) + 4(2x + 1) − (x + 6) = x² + 8x + 8x + 4 − x − 6 = x² + 15x − 2 = 0. Hence x = [−15 ± √(225 + 8)]/2 = [−15 ± √233]/2.

**Worked example 4 (word problem).** Two shops sell pens (₹10) and books (₹50). Shop 1 sells 20 pens and 5 books; shop 2 sells 10 pens and 8 books. Sales matrix S = [[20, 5], [10, 8]], price column P = [10, 50]ᵀ. Revenue = SP = [20·10 + 5·50, 10·10 + 8·50]ᵀ = [450, 500]ᵀ. So shop 1 earns ₹450 and shop 2 ₹500.

**Common errors**
- Multiplying entry by entry (that is the Hadamard product, not matrix multiplication).
- Using (A + B)² = A² + 2AB + B² or (AB)ᵏ = AᵏBᵏ.
- Forgetting the condition that inner dimensions must agree.
- Adding matrices of different orders.

> **🧠 Mnemonic — dimension check for product**
> **"Inner Match, Outer Make"**
> Inner dimensions must match: (m × n)(n × p)
> Outer dimensions make the result: m × p
> *Why it sticks:* write the two orders side by side and cross out the middle pair.

> **🧠 Mnemonic — how entries of a product are computed**
> **"Row Runs, Column Climbs"**
> Row of the left matrix runs across; column of the right matrix climbs down; multiply pairs and add.
> *Why it sticks:* the motion of your two fingers over the matrices gives each entry.

### 2.5 Non-commutativity of matrix multiplication

**Definition.** Matrix multiplication is **not commutative**: even when both AB and BA are defined, in general AB ≠ BA. (AB may exist while BA does not, if the orders do not match.)

**Key facts**
1. If A is m × n and B is n × p, AB exists; BA exists only if p = m, and then it is n × n (different order from AB unless m = n).
2. Even for square matrices of the same order, AB and BA are usually different.
3. Consequences: (A + B)² = A² + AB + BA + B² (not A² + 2AB + B²); (AB)² ≠ A²B² in general; (A − B)(A + B) = A² + AB − BA − B² ≠ A² − B².
4. AB = O does not imply A = O or B = O; AB = AC does not imply B = C (no cancellation law).
5. Multiplication is still associative, A(BC) = (AB)C, and distributive, A(B + C) = AB + AC; also AI = IA = A.

**Worked example 1.** A = [[1, 2], [3, 4]], B = [[0, 1], [1, 0]].
AB: row1 = (1·0 + 2·1, 1·1 + 2·0) = (2, 1); row2 = (3·0 + 4·1, 3·1 + 4·0) = (4, 3). So AB = [[2, 1], [4, 3]].
BA: row1 = (0·1 + 1·3, 0·2 + 1·4) = (3, 4); row2 = (1·1 + 0·3, 1·2 + 0·4) = (1, 2). So BA = [[3, 4], [1, 2]] ≠ AB.

**Worked example 2.** A = [[1, 0], [0, 0]], B = [[0, 1], [0, 0]]. AB = [[0, 1], [0, 0]] = B, but BA = [[0, 0], [0, 0]] = O. Here BA = O although neither B nor A is the zero matrix.

**Common errors**
- Expanding (A + B)² as A² + 2AB + B².
- Cancelling a common matrix factor (AB = AC ⟹ B = C) without knowing A is invertible.
- Writing AB = BA as an automatic property when only AB is given.

> **🧠 Mnemonic — consequences of non-commutativity**
> **"Order Matters, so Expand with Both, Never Cancel"**
> Order matters — AB ≠ BA generally; Expand with both — (A + B)² = A² + AB + BA + B²; Never cancel — AB = O or AB = AC gives no conclusion about A, B, C
> *Why it sticks:* think of dressing: socks then shoes is not shoes then socks.

### 2.6 Existence of non-zero matrices with zero product (order 2)

**Definition.** Unlike real numbers, two **non-zero** matrices can have the **zero matrix as their product**: AB = O does not imply A = O or B = O.

**Key facts**
1. If AB = O then |A||B| = |AB| = 0, so at least one of A, B is singular (for square matrices).
2. If A is invertible and AB = O, then B = A⁻¹O = O; so both factors being non-zero requires both to be singular.
3. Such matrices are sometimes called zero divisors; the syllabus asks only for examples of order 2 × 2.
4. A non-zero matrix can also square to O (e.g. nilpotent matrices).

**Worked example 1.** A = [[1, 1], [1, 1]], B = [[1, −1], [−1, 1]]. AB = [[1 − 1, −1 + 1], [1 − 1, −1 + 1]] = [[0, 0], [0, 0]] = O, yet A ≠ O and B ≠ O.

**Worked example 2.** A = [[1, 0], [0, 0]], B = [[0, 0], [0, 1]]. AB = [[0, 0], [0, 0]] and BA = [[0, 0], [0, 0]].

**Worked example 3 (nilpotent).** N = [[0, 1], [0, 0]]. N² = [[0·0 + 1·0, 0·1 + 1·0], [0, 0]] = O although N ≠ O.

**Common errors**
- Concluding "A = O or B = O" from AB = O (valid for real numbers, not matrices).
- Cancelling: AB = AC does not give B = C unless A is invertible.

> **🧠 Mnemonic — zero product**
> **"Two Wrongs can make Zero"**
> Two non-zero (singular) matrices can multiply to O; both must have |A| = 0 and |B| = 0
> *Why it sticks:* an invertible factor would "cancel" and force the other to be O.

### 2.7 Invertible matrices and uniqueness of the inverse

**Definition.** A square matrix A of order n is **invertible** if there exists a square matrix B of the same order such that AB = BA = I; B is called the **inverse** of A and is written A⁻¹.

**Key facts**
1. If the inverse exists it is **unique**. (If B and C are both inverses, B = BI = B(AC) = (BA)C = IC = C.)
2. A is invertible **iff |A| ≠ 0** (non-singular). If |A| = 0, A is singular and has no inverse.
3. (A⁻¹)⁻¹ = A; (AB)⁻¹ = B⁻¹A⁻¹; (A')⁻¹ = (A⁻¹)'; (kA)⁻¹ = (1/k)A⁻¹ for k ≠ 0.
4. If A and B are invertible of the same order, AB is invertible.
5. Inverse of a 2 × 2: for A = [[a, b], [c, d]] with ad − bc ≠ 0, A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]] — swap the diagonal, negate the off-diagonal, divide by determinant.
6. The usual computational route is via adjoint (see 2.11). NCERT also introduces elementary row/column operations as an alternative way to find the inverse of simple matrices: transform [A | I] to [I | A⁻¹] using row operations only.

**Worked example 1.** Find the inverse of A = [[2, 1], [7, 4]]. |A| = 8 − 7 = 1. A⁻¹ = (1/1)[[4, −1], [−7, 2]] = [[4, −1], [−7, 2]]. Check: A A⁻¹ = [[2·4 + 1·(−7), 2·(−1) + 1·2], [7·4 + 4·(−7), 7·(−1) + 4·2]] = [[1, 0], [0, 1]].

**Worked example 2 (row operations).** Invert A = [[1, 2], [3, 5]]. Write [A | I] = [[1, 2 | 1, 0], [3, 5 | 0, 1]]. R₂ → R₂ − 3R₁: [[1, 2 | 1, 0], [0, −1 | −3, 1]]. R₂ → −R₂: [[1, 2 | 1, 0], [0, 1 | 3, −1]]. R₁ → R₁ − 2R₂: [[1, 0 | −5, 2], [0, 1 | 3, −1]]. So A⁻¹ = [[−5, 2], [3, −1]]. Check: |A| = 5 − 6 = −1, A⁻¹ = (1/−1)[[5, −2], [−3, 1]] = [[−5, 2], [3, −1]]. ✓.

**Common errors**
- Mixing row and column operations in one inverse calculation.
- Writing (AB)⁻¹ = A⁻¹B⁻¹.
- Trying to invert a non-square matrix (inverse is defined only for square matrices).

> **🧠 Mnemonic — 2 × 2 inverse**
> **"Swap, Negate, Divide"**
> Swap the main-diagonal entries (a ↔ d)
> Negate the off-diagonal entries (b, c → −b, −c)
> Divide by the determinant ad − bc
> *Why it sticks:* three verbs in order give the answer instantly.

### 2.8 Determinant of a square matrix (up to 3 × 3)

**Definition.** To every square matrix A is assigned a number called its **determinant**, |A| or det A. For A = [a] (1 × 1), |A| = a. For 2 × 2: |A| = ad − bc. For 3 × 3, **expansion along a row (or column)**:
|A| = a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁).

**Key facts**
1. The value is the same whichever row or column is used for expansion (use signs from 2.9). It is convenient to expand along a row/column containing the most zeros.
2. |kA| = kⁿ|A| for an n × n matrix.
3. |AB| = |A||B| for square matrices of the same order. |A'| = |A|.
4. Geometric meaning: area of a triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is ½ |det [[x₁, y₁, 1], [x₂, y₂, 1], [x₃, y₃, 1]]| (absolute value). Three points are collinear iff this determinant is 0.
5. A matrix is singular if |A| = 0, non-singular otherwise.

*Out of scope:* the general **properties of determinants** (row/column interchange, factor-taking, row operations) are excluded by rationalisation; only direct expansion is used.

**Worked example 1.** |[[2, −3, 5], [6, 0, 4], [1, 5, −7]]| expanding along the first row:
2(0·(−7) − 4·5) − (−3)(6·(−7) − 4·1) + 5(6·5 − 0·1)
= 2(−20) + 3(−42 − 4) + 5(30)
= −40 + 3(−46) + 150 = −40 − 138 + 150 = −28.

**Worked example 2 (area).** Triangle with vertices (3, 8), (−4, 2), (5, 1). Determinant = |[[3, 8, 1], [−4, 2, 1], [5, 1, 1]]|. Expand along the first row: 3(2·1 − 1·1) − 8((−4)·1 − 1·5) + 1((−4)·1 − 2·5) = 3(1) − 8(−9) + (−14) = 3 + 72 − 14 = 61. Area = ½ × 61 = 30.5 square units.

**Worked example 3 (collinearity / finding k).** Points (k, 2), (2, 4), (3, 6)? Determinant = |[[k, 2, 1], [2, 4, 1], [3, 6, 1]]| = k(4 − 6) − 2(2 − 3) + 1(12 − 12) = −2k + 2 = 0 ⟹ k = 1. So (1, 2), (2, 4), (3, 6) are collinear (all lie on y = 2x).

**Common errors**
- Forgetting the alternating signs (+, −, +) during expansion.
- Using |A + B| = |A| + |B| (false).
- Using |kA| = k|A|; the correct factor is kⁿ.
- Giving a negative area; take the absolute value.

> **🧠 Mnemonic — sign pattern (checkerboard) for cofactors and expansion**
> **"Plus-Minus-Plus"**
> Row 1: + − +
> Row 2: − + −
> Row 3: + − +
> The sign of position (i, j) is (−1)^(i+j).
> *Why it sticks:* it is a chessboard starting with + at the top-left corner.

### 2.9 Minors and cofactors

**Definition.** The **minor** Mᵢⱼ of the entry aᵢⱼ in a determinant is the determinant of the (n − 1) × (n − 1) sub-matrix obtained by deleting the i-th row and j-th column. The **cofactor** is Aᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts**
1. Expansion along row i: |A| = Σⱼ aᵢⱼ Aᵢⱼ. Expansion along column j: |A| = Σᵢ aᵢⱼ Aᵢⱼ.
2. Sum of products of the entries of one row with the cofactors of **another** row is **zero**: Σⱼ aᵢⱼ Aₖⱼ = 0 for i ≠ k. This identity is what makes A·adj A = |A|I work.
3. For a 2 × 2 matrix [[a, b], [c, d]], cofactors are A₁₁ = d, A₁₂ = −c, A₂₁ = −b, A₂₂ = a.

**Worked example.** For A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]]:
M₁₁ = |[[4, 5], [0, 6]]| = 24, A₁₁ = +24.
M₁₂ = |[[0, 5], [1, 6]]| = 0 − 5 = −5, A₁₂ = (−1)³(−5) = 5.
M₁₃ = |[[0, 4], [1, 0]]| = −4, A₁₃ = (+1)(−4) = −4.
|A| = 1·24 + 2·5 + 3·(−4) = 24 + 10 − 12 = 22.
Check the "other row" identity: a₂₁A₁₁ + a₂₂A₁₂ + a₂₃A₁₃ = 0·24 + 4·5 + 5·(−4) = 0 ✓.

**Common errors**
- Using the minor instead of the cofactor in the expansion (sign omitted).
- Deleting the wrong row/column when forming a minor.

> **🧠 Mnemonic — minor to cofactor**
> **"Minor + Sign = Cofactor"**
> Cover row and column → 2 × 2 determinant (minor)
> Apply checkerboard sign (−1)^(i+j) → cofactor
> *Why it sticks:* "co-" means with; cofactor is the minor wearing its sign.

### 2.10 Area of a triangle (using determinants)

**Definition.** The **area of a triangle** with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is Δ = ½ |det [[x₁, y₁, 1], [x₂, y₂, 1], [x₃, y₃, 1]]|.

**Key facts**
1. Expand: Δ = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.
2. Use the absolute value, because area cannot be negative; the determinant itself may be negative.
3. Three points are **collinear** iff the determinant is 0.
4. If the area is given, the equation is |det| = 2Δ, which usually gives two values of an unknown (positive and negative cases).
5. The equation of the line through (x₁, y₁) and (x₂, y₂) is det [[x, y, 1], [x₁, y₁, 1], [x₂, y₂, 1]] = 0 (a point (x, y) on the line makes the area zero).

**Worked example 1.** Vertices (1, 0), (6, 0), (4, 3). det = 1(0 − 3) − 0(6 − 4) + 1(18 − 0) = −3 + 18 = 15. Area = ½ × 15 = 7.5 square units. (Check: base 5, height 3, ½ × 5 × 3 = 7.5.)

**Worked example 2.** Find k if the area of the triangle with vertices (−2, 0), (0, 4), (0, k) is 4 square units. det = −2(4 − k) − 0 + 1(0 − 0) = 2k − 8. Area = ½|2k − 8| = |k − 4| = 4, so k − 4 = ±4, giving k = 8 or k = 0.

**Worked example 3 (collinearity).** (1, 2), (3, 4), (5, 6): det = 1(4 − 6) − 2(3 − 5) + 1(18 − 20) = −2 + 4 − 2 = 0, so the points are collinear.

**Common errors**
- Forgetting the ½ or the absolute value.
- Giving only one value of k when the area equation has two solutions.
- Mis-signing the 3 × 3 expansion (use the checkerboard +, −, + along the first row).

> **🧠 Mnemonic — area of triangle by determinant**
> **"Half of the Modulus of the Matrix with a column of Ones"**
> Half — Δ = ½; Modulus — take |·|; matrix with a column of ones — rows (xᵢ, yᵢ, 1)
> *Why it sticks:* the three ingredients are in the phrase itself: ½, absolute value, and the 1s column; zero gives collinear.

### 2.11 Adjoint and inverse

**Definition.** The **adjoint** of a square matrix A is the **transpose of the matrix of cofactors**: adj A = [Aᵢⱼ]'. 

**Rules**
1. A (adj A) = (adj A) A = |A| I.
2. Hence if |A| ≠ 0: **A⁻¹ = (1/|A|) adj A**.
3. For n × n A: |adj A| = |A|ⁿ⁻¹; for 3 × 3, |adj A| = |A|².
4. adj(AB) = (adj B)(adj A); adj(A') = (adj A)'.
5. For a 2 × 2 matrix [[a, b], [c, d]], adj A = [[d, −b], [−c, a]].

**Worked example.** Find A⁻¹ for A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]] (from 2.9, |A| = 22 ≠ 0).
Cofactors: A₁₁ = 24, A₁₂ = 5, A₁₃ = −4.
A₂₁ = (−1)³ M₂₁, M₂₁ = |[[2, 3], [0, 6]]| = 12, so A₂₁ = −12.
A₂₂ = M₂₂ = |[[1, 3], [1, 6]]| = 6 − 3 = 3.
A₂₃ = (−1)⁵ M₂₃, M₂₃ = |[[1, 2], [1, 0]]| = −2, so A₂₃ = 2.
A₃₁ = M₃₁ = |[[2, 3], [4, 5]]| = 10 − 12 = −2.
A₃₂ = (−1)⁵ M₃₂, M₃₂ = |[[1, 3], [0, 5]]| = 5, so A₃₂ = −5.
A₃₃ = M₃₃ = |[[1, 2], [0, 4]]| = 4.
Cofactor matrix = [[24, 5, −4], [−12, 3, 2], [−2, −5, 4]]. Transpose gives adj A = [[24, −12, −2], [5, 3, −5], [−4, 2, 4]].
A⁻¹ = (1/22) [[24, −12, −2], [5, 3, −5], [−4, 2, 4]].
Check first row of A times first column of adj A: 1·24 + 2·5 + 3·(−4) = 22 ✓ (gives |A|, so (1,1) of A⁻¹ is 1). Second row × first column: 0·24 + 4·5 + 5·(−4) = 0 ✓.

**Common errors**
- Forgetting to transpose the cofactor matrix.
- Forgetting the 1/|A| factor.
- Sign slips in the checkerboard.

> **🧠 Mnemonic — steps to find the inverse**
> **"D-C-T-D": Determinant, Cofactors, Transpose, Divide**
> D — compute |A| (stop if zero)
> C — cofactor of every entry
> T — transpose to get adj A
> D — divide by |A|
> *Why it sticks:* it is a four-letter recipe in the order you do it.

### 2.12 Consistency and number of solutions of a system of linear equations

**Definition.** A system of linear equations is **consistent** if it has at least one solution (unique or infinitely many) and **inconsistent** if it has none. In matrix form, AX = B where A is the coefficient matrix, X the column of unknowns and B the column of constants.

**Rules**
1. If |A| ≠ 0 (A non-singular): unique solution X = A⁻¹B = (1/|A|)(adj A)B. System is consistent.
2. If |A| = 0: compute (adj A)B.
   - If (adj A)B ≠ O: no solution (inconsistent).
   - If (adj A)B = O: either infinitely many solutions or none; for the board syllabus, treat as consistent with infinitely many solutions (NCERT statement).
3. Homogeneous system AX = O always has the trivial solution X = O; non-trivial solutions exist iff |A| = 0.

**Worked example 1 (unique).** Solve 2x − 3y + 5z = 11; 3x + 2y − 4z = −5; x + y − 2z = −3.
A = [[2, −3, 5], [3, 2, −4], [1, 1, −2]], B = [11, −5, −3]ᵀ.
|A| = 2(2·(−2) − (−4)·1) − (−3)(3·(−2) − (−4)·1) + 5(3·1 − 2·1) = 2(−4 + 4) + 3(−6 + 4) + 5(1) = 0 − 6 + 5 = −1 ≠ 0.
Cofactors: A₁₁ = (2·(−2) − (−4)(1)) = 0; A₁₂ = −(3·(−2) − (−4)(1)) = −(−6 + 4) = 2; A₁₃ = 3·1 − 2·1 = 1; A₂₁ = −((−3)(−2) − 5·1) = −(6 − 5) = −1; A₂₂ = 2·(−2) − 5·1 = −9; A₂₃ = −(2·1 − (−3)·1) = −5; A₃₁ = (−3)(−4) − 5·2 = 12 − 10 = 2; A₃₂ = −(2·(−4) − 5·3) = −(−8 − 15) = 23; A₃₃ = 2·2 − (−3)·3 = 13.
adj A = transpose of [[0, 2, 1], [−1, −9, −5], [2, 23, 13]] = [[0, −1, 2], [2, −9, 23], [1, −5, 13]].
X = (1/−1) adj A B = −[[0·11 + (−1)(−5) + 2(−3)], [2·11 + (−9)(−5) + 23(−3)], [1·11 + (−5)(−5) + 13(−3)]] = −[5 − 6, 22 + 45 − 69, 11 + 25 − 39] = −[−1, −2, −3] = [1, 2, 3].
So x = 1, y = 2, z = 3. Verify eq. 1: 2 − 6 + 15 = 11 ✓.

**Worked example 2 (inconsistent).** x + 2y = 4; 2x + 4y = 9. A = [[1, 2], [2, 4]], |A| = 0. adj A = [[4, −2], [−2, 1]]; (adj A)B = [4·4 − 2·9, −2·4 + 1·9] = [−2, 1] ≠ O. Hence no solution (parallel distinct lines).

**Worked example 3 (infinitely many).** x + 2y = 4; 2x + 4y = 8. |A| = 0; (adj A)B = [4·4 − 2·8, −2·4 + 8] = [0, 0] = O. Infinitely many solutions: x = 4 − 2t, y = t.

**Worked example 4 (word problem).** The cost of 2 pencils, 3 pens and 1 eraser is ₹13; of 1 pencil, 2 pens and 3 erasers is ₹10; of 3 pencils, 1 pen and 2 erasers is ₹13. Find the price of each. With x, y, z the prices: A = [[2, 3, 1], [1, 2, 3], [3, 1, 2]], B = [13, 10, 13]ᵀ. |A| = 2(4 − 3) − 3(2 − 9) + 1(1 − 6) = 2 + 21 − 5 = 18 ≠ 0. Cofactors: A₁₁ = 1, A₁₂ = 7, A₁₃ = −5, A₂₁ = −5, A₂₂ = 1, A₂₃ = 7, A₃₁ = 7, A₃₂ = −5, A₃₃ = 1. adj A = [[1, −5, 7], [7, 1, −5], [−5, 7, 1]]. (adj A)B = [13 − 50 + 91, 91 + 10 − 65, −65 + 70 + 13]ᵀ = [54, 36, 18]ᵀ. X = (1/18)[54, 36, 18]ᵀ = [3, 2, 1]ᵀ. So a pencil costs ₹3, a pen ₹2 and an eraser ₹1. Check: 6 + 6 + 1 = 13 ✓; 3 + 4 + 3 = 10 ✓; 9 + 2 + 2 = 13 ✓.

**Common errors**
- Declaring "no solution" just because |A| = 0 without computing (adj A)B.
- Multiplying B·A⁻¹ instead of A⁻¹B (order matters; X = A⁻¹B).
- Sign errors in cofactors.

> **🧠 Mnemonic — nature of solutions**
> **"Nonzero Unique, Zero-then-Check"**
> |A| ≠ 0 → Unique solution
> |A| = 0 and (adj A)B ≠ O → None (inconsistent)
> |A| = 0 and (adj A)B = O → Infinitely many (consistent)
> *Why it sticks:* a three-branch tree; the determinant decides first, the (adj A)B check decides second.

> **🧠 Mnemonic — solving AX = B**
> **"X Equals A-inverse Before B"**
> X = A⁻¹B; the inverse stands on the left, because matrix multiplication is not commutative.
> *Why it sticks:* read the equation: "A-inverse acts on B".

### 2.13 Solving systems in two or three variables by the inverse of a matrix

**Definition.** A system of n linear equations in n unknowns is written AX = B. When |A| ≠ 0 the **matrix method** gives the unique solution X = A⁻¹B, where A⁻¹ = (1/|A|) adj A.

**Key facts**
1. Steps: write A, X, B; find |A| (must be ≠ 0); find adj A; compute X = (1/|A|)(adj A)B.
2. Works for 2 variables (A is 2 × 2) and 3 variables (A is 3 × 3).
3. Always multiply B on the **right** of A⁻¹.
4. A full 3-variable worked example (unique solution) and the word-problem example are in the preceding section on consistency.

**Worked example (two variables).** Solve 2x + y = 5, x + 3y = 10. A = [[2, 1], [1, 3]], |A| = 6 − 1 = 5. A⁻¹ = (1/5)[[3, −1], [−1, 2]]. X = A⁻¹B = (1/5)[3·5 − 1·10, −1·5 + 2·10]ᵀ = (1/5)[5, 15]ᵀ = [1, 3]ᵀ. So x = 1, y = 3. Check: 2 + 3 = 5 ✓; 1 + 9 = 10 ✓.

**Common errors**
- Using BA⁻¹ instead of A⁻¹B.
- Using the method when |A| = 0 (then A⁻¹ does not exist).
- Putting the unknowns in the wrong order in X.

> **🧠 Mnemonic — matrix method steps**
> **"A-Det-Adj-X"**
> A (set up AX = B), Det (check |A| ≠ 0), Adj (find adj A), X (compute (1/|A|)(adj A)B)
> *Why it sticks:* the four steps read like a short word list in the order you perform them.

## Unit III — Calculus

*Weightage: 34 marks* — the heart of the paper. Syllabus limits: integration by substitution, partial fractions and by parts are **simple standard types only**; the Fundamental Theorem of Calculus is used **without proof**; area is for **simple curves in standard form** (lines, arcs of circles/parabolas/ellipses).

### 3.1 Continuity and differentiability

**Definition.** A function f is **continuous at x = a** if lim(x→a) f(x) exists and equals f(a); that is, LHL = RHL = f(a), where LHL = lim(x→a⁻) f(x) and RHL = lim(x→a⁺) f(x). It is continuous on an interval if continuous at every point of it (at the end points of a closed interval, one-sided continuity is used). f is **differentiable at a** if
f'(a) = lim(h→0) [f(a + h) − f(a)]/h exists, i.e. the left-hand derivative (LHD) equals the right-hand derivative (RHD).

**Key facts**
1. **Differentiable ⟹ continuous**, but continuous does **not** imply differentiable (f(x) = |x| at 0: LHD = −1, RHD = +1).
2. Sums, differences, products and quotients (denominator ≠ 0) of continuous functions are continuous. Polynomials, sin x, cos x, eˣ are continuous on R; rational functions are continuous wherever the denominator is non-zero; log x is continuous on (0, ∞); tan x is continuous except at odd multiples of π/2.
3. Composite of continuous functions is continuous.
4. Three types of discontinuity: **removable** (limit exists but ≠ f(a) or f(a) undefined), **jump** (LHL ≠ RHL), **infinite/essential** (a one-sided limit is infinite or does not exist).
5. **Chain rule:** if y = f(u), u = g(x), then dy/dx = (dy/du)(du/dx).
6. Standard limits: lim(x→0) sin x/x = 1; lim(x→0) (eˣ − 1)/x = 1; lim(x→0) log(1 + x)/x = 1; lim(x→0) (1 − cos x)/x² = 1/2.
7. Rules: d/dx (u ± v) = u' ± v'; (uv)' = u'v + uv'; (u/v)' = (u'v − uv')/v².
8. Standard derivatives: (xⁿ)' = n xⁿ⁻¹; (sin x)' = cos x; (cos x)' = −sin x; (tan x)' = sec² x; (cot x)' = −cosec² x; (sec x)' = sec x tan x; (cosec x)' = −cosec x cot x; (eˣ)' = eˣ; (aˣ)' = aˣ log a; (log x)' = 1/x.

**Worked example 1.** Let f(x) = { 3x − 1, x < 2; k, x = 2; x + 3, x > 2 }. Find k for continuity at 2. LHL = 3(2) − 1 = 5; RHL = 2 + 3 = 5; so k = f(2) = 5.

**Worked example 2.** f(x) = { (sin 3x)/x, x ≠ 0; k, x = 0 }. lim(x→0) sin 3x/x = 3 · lim sin 3x/(3x) = 3. So f is continuous at 0 iff k = 3.

**Worked example 3 (differentiability).** f(x) = |x − 1| at x = 1. LHD = lim(h→0⁻) [|1 + h − 1| − 0]/h = |h|/h = −1; RHD = lim(h→0⁺) |h|/h = +1. LHD ≠ RHD so f is not differentiable at 1, although continuous there.

**Worked example 4.** f(x) = { x², x ≤ 1; ax + b, x > 1 } is differentiable at 1. Continuity: 1 = a + b. Differentiability: LHD = 2x at 1 = 2 and RHD = a, so a = 2, b = −1.

**Worked example 5 (chain rule).** y = sin(x²). dy/dx = cos(x²) · 2x = 2x cos x².

**Common errors**
- Checking only the RHL (or only f(a)) and not all three quantities.
- Saying "continuous therefore differentiable".
- Forgetting that a function must be defined at the point to be continuous there.
- Differentiating |x|-type or piecewise functions by formula at the junction instead of using LHD and RHD.

> **🧠 Mnemonic — three conditions for continuity**
> **"L-R-V: Left, Right, Value must all meet"**
> L — left-hand limit
> R — right-hand limit
> V — value f(a)
> *Why it sticks:* a road is unbroken only if the left road, the right road and the point on the map all meet.

> **🧠 Mnemonic — continuity vs differentiability**
> **"Smooth ⊂ Connected"**
> Differentiable (smooth, no corners) ⟹ continuous (connected). Converse fails: a corner is connected but not smooth.
> *Why it sticks:* a smooth road is always connected, but a connected road can have a sharp corner.

> **🧠 Mnemonic — "co-" derivatives are negative**
> **"Co means Minus"**
> (cos x)' = −sin x; (cot x)' = −cosec² x; (cosec x)' = −cosec x cot x
> *Why it sticks:* all three "co" functions have a minus sign in the derivative; the non-co ones (sin, tan, sec) are positive.

### 3.2 Derivative of composite functions — chain rule

**Definition.** For a composite function y = f(g(x)), the **chain rule** states dy/dx = f'(g(x)) · g'(x). Equivalently, if y = f(u) and u = g(x), then dy/dx = (dy/du)(du/dx).

**Key facts**
1. Differentiate the outer function leaving the inner untouched, then multiply by the derivative of the inner function.
2. For three layers, multiply three factors: dy/dx = (dy/du)(du/dv)(dv/dx).
3. Requires f differentiable at g(x) and g differentiable at x.

**Worked example 1.** y = sin(cos(x²)). dy/dx = cos(cos x²) · (−sin x²) · 2x = −2x sin(x²) cos(cos x²).

**Common errors**
- Forgetting to multiply by the derivative of the inner function.

> **🧠 Mnemonic — chain rule**
> **"Peel the Onion: Outer-prime of Inner, times Inner-prime"**
> d/dx f(g(x)) = f'(g(x)) × g'(x)
> *Why it sticks:* you peel layers from the outside in, multiplying a factor for each layer.

### 3.3 Derivatives of inverse trigonometric functions

**Definition.** The derivatives of the six inverse trigonometric functions follow from implicit differentiation of x = sin y, x = tan y, etc., on the principal value branches.

**Key facts — derivatives of inverse trigonometric functions**

| f(x) | f'(x) | Domain of validity |
|---|---|---|
| sin⁻¹ x | 1/√(1 − x²) | (−1, 1) |
| cos⁻¹ x | −1/√(1 − x²) | (−1, 1) |
| tan⁻¹ x | 1/(1 + x²) | R |
| cot⁻¹ x | −1/(1 + x²) | R |
| sec⁻¹ x | 1/(|x|√(x² − 1)) | |x| > 1 |
| cosec⁻¹ x | −1/(|x|√(x² − 1)) | |x| > 1 |

**Rules**
- Substitution trick: for sin⁻¹[2x/(1 + x²)], put x = tan θ; for cos⁻¹[(1 − x²)/(1 + x²)], put x = tan θ; for tan⁻¹[(3x − x³)/(1 − 3x²)], put x = tan θ to get 3 tan⁻¹ x, and so on, simplifying before differentiating.

**Worked example 3.** y = tan⁻¹[(√(1 + x²) − 1)/x] = (1/2) tan⁻¹ x (shown in 1.5), so dy/dx = (1/2)·1/(1 + x²) = 1/(2(1 + x²)).

**Worked example 4.** y = sin⁻¹[2x/(1 + x²)], |x| < 1. Put x = tan θ: y = sin⁻¹(sin 2θ) = 2θ = 2 tan⁻¹ x (as 2θ ∈ (−π/2, π/2)). dy/dx = 2/(1 + x²).

**Common errors**
- Quoting the sec⁻¹ derivative without |x|.
- Applying a trigonometric substitution without checking that the resulting angle lies in the principal branch.

> **🧠 Mnemonic — derivative of inverse trig pairs**
> **"Partner Pairs Differ in Sign Only"**
> sin⁻¹ and cos⁻¹ give ±1/√(1 − x²); tan⁻¹ and cot⁻¹ give ±1/(1 + x²); sec⁻¹ and cosec⁻¹ give ±1/(|x|√(x² − 1)).
> *Why it sticks:* because sin⁻¹ x + cos⁻¹ x = π/2 is constant, the derivatives must cancel; so each pair is the same expression with opposite signs.

### 3.4 Implicit differentiation

**Definition.** An **implicit function** is defined by a relation F(x, y) = 0 in which y is not isolated. To find dy/dx, differentiate both sides with respect to x, treating y as a function of x (so d/dx[yⁿ] = n yⁿ⁻¹ dy/dx), then solve for dy/dx.

**Key facts**
1. Use the product rule for terms like xy: d/dx(xy) = y + x dy/dx.
2. Collect all dy/dx terms on one side and factor.
3. The result usually contains both x and y.

**Worked example 2 (implicit).** x² + y² + xy = 100. Differentiate: 2x + 2y y' + y + x y' = 0 ⟹ y'(2y + x) = −(2x + y) ⟹ y' = −(2x + y)/(x + 2y).

**Common errors**
- Forgetting dy/dx after differentiating y-terms, or differentiating xy as 1·y' (product rule is required).

> **🧠 Mnemonic — implicit differentiation**
> **"Every y brings a y-prime"**
> Differentiate each y-term and attach dy/dx
> *Why it sticks:* y depends on x, so the chain rule always adds the tag dy/dx.

### 3.5 Derivatives of exponential and logarithmic functions — loge x and eˣ

**Definition.** The exponential function eˣ is its own derivative, and the natural logarithm ln x = logₑ x has derivative 1/x for x > 0.

**Key facts**
1. d/dx (eˣ) = eˣ; d/dx (aˣ) = aˣ ln a (a > 0); d/dx (ln x) = 1/x; d/dx (log_a x) = 1/(x ln a); d/dx (e^(g(x))) = g'(x) e^(g(x)); d/dx ln g(x) = g'(x)/g(x).
2. For general bases: d/dx(aˣ) = aˣ ln a, d/dx(log_a x) = 1/(x ln a).
3. Chain-rule forms: d/dx e^(g(x)) = g'(x)e^(g(x)); d/dx ln g(x) = g'(x)/g(x).

**Worked example 5.** y = e^(sin⁻¹ x). dy/dx = e^(sin⁻¹ x) · 1/√(1 − x²).

**Worked example 6.** y = ln(sec x + tan x). dy/dx = (sec x tan x + sec² x)/(sec x + tan x) = sec x(tan x + sec x)/(sec x + tan x) = sec x.

**Common errors**
- Writing d/dx(eˣ) = x eˣ⁻¹ (the power rule does not apply to eˣ).
- Forgetting the g'(x) factor in the chain-rule forms.
- Differentiating aˣ as a·aˣ⁻¹.

> **🧠 Mnemonic — exponential and logarithm**
> **"e stays e; ln flips to 1 over x"**
> d/dx eˣ = eˣ; d/dx ln x = 1/x
> *Why it sticks:* eˣ is the only function that is its own derivative, and ln x is its inverse so its derivative is the reciprocal 1/x.

### 3.6 Logarithmic differentiation

**Definition.** **Logarithmic differentiation** is the technique of taking natural logarithms of both sides of y = f(x) before differentiating, so that products, quotients and variable powers become sums, differences and products.

**Key facts**
1. Use it when the function is of the form [f(x)]^(g(x)) (variable base and exponent) or a long product/quotient/power expression.
2. Steps: (i) take ln of both sides; (ii) expand with log laws; (iii) differentiate both sides w.r.t. x; (iv) multiply by y and substitute y.
3. Log laws: ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln aⁿ = n ln a.
4. d/dx (xˣ) = xˣ(1 + ln x).
5. Result: d/dx [f(x)^g(x)] = f^g [g' ln f + g f'/f].

**Worked example 1.** y = xˣ. ln y = x ln x. (1/y) y' = ln x + 1. y' = xˣ(1 + ln x).

**Worked example 2.** y = (sin x)^(cos x) + x^(x²). Let u = (sin x)^(cos x), v = x^(x²).
ln u = cos x ln sin x ⟹ u'/u = −sin x ln sin x + cos x · cos x/sin x ⟹ u' = (sin x)^(cos x)[cos²x/sin x − sin x ln sin x].
ln v = x² ln x ⟹ v'/v = 2x ln x + x ⟹ v' = x^(x²)(2x ln x + x).
dy/dx = u' + v'.

**Worked example 3.** y = (x − 1)(x − 2)/[(x − 3)(x − 4)(x − 5)]. ln y = ln(x−1) + ln(x−2) − ln(x−3) − ln(x−4) − ln(x−5). y'/y = 1/(x−1) + 1/(x−2) − 1/(x−3) − 1/(x−4) − 1/(x−5). Multiply by y.

**Common errors**
- Differentiating xˣ by the power rule (x·xˣ⁻¹) — wrong.
- Writing ln(a + b) = ln a + ln b.
- Forgetting to multiply by y at the end.

> **🧠 Mnemonic — when to use log differentiation**
> **"Variable-Variable: Power in the Power seat"**
> Whenever both the base and the exponent contain x (e.g. xˣ, (sin x)^x), take ln first.
> *Why it sticks:* two variables, one expression — logs turn the exponent into a multiplier.

> **🧠 Mnemonic — four steps**
> **"LDMS: Log, Differentiate, Multiply by y, Substitute"**
> L — take ln both sides
> D — differentiate
> M — multiply by y
> S — substitute y back
> *Why it sticks:* LDMS reads as a sequence you tick off.

### 3.7 Derivatives of functions in parametric form

**Definition.** If x = f(t), y = g(t) (t the parameter), then dy/dx = (dy/dt)/(dx/dt) = g'(t)/f'(t), provided dx/dt ≠ 0.

**Key facts**
1. Common parametrisations: circle x = a cos θ, y = a sin θ; parabola x = at², y = 2at; ellipse x = a cos θ, y = b sin θ; hyperbola x = a sec θ, y = b tan θ.
2. Second derivative: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).

**Worked example 1.** x = a(θ + sin θ), y = a(1 − cos θ). dx/dθ = a(1 + cos θ), dy/dθ = a sin θ. dy/dx = sin θ/(1 + cos θ) = [2 sin(θ/2) cos(θ/2)]/[2 cos²(θ/2)] = tan(θ/2).

**Worked example 2.** x = a cos θ, y = b sin θ. dy/dx = (b cos θ)/(−a sin θ) = −(b/a) cot θ.

**Worked example 3.** x = 2t, y = t² − 1. dy/dx = 2t/2 = t. d²y/dx² = d(t)/dt ÷ dx/dt = 1/2.

**Common errors**
- Differentiating y w.r.t. t and stopping there.
- Dividing dx/dt by dy/dt (inverted).
- In the second derivative, forgetting to divide again by dx/dt.

> **🧠 Mnemonic — parametric slope**
> **"Y over X, with T in between"**
> dy/dx = (dy/dt) ÷ (dx/dt)
> *Why it sticks:* the t's cancel like a fraction, leaving dy/dx.

### 3.8 Second-order derivatives

**Definition.** The **second-order derivative** of y = f(x) is d²y/dx² = d/dx(dy/dx) = f''(x).

**Key facts**
1. Notation: y₂, y'', f''(x), D²y.
2. Interpretation: rate of change of the slope; in motion, if s(t) is position, ds/dt is velocity and d²s/dt² is acceleration.
3. Concavity: f'' > 0 on an interval ⟹ the graph is concave up; f'' < 0 ⟹ concave down.
4. To prove a relation such as x² y'' + x y' + y = 0, find y', y'' and substitute.

**Worked example 1.** y = x³ sin x. y' = 3x² sin x + x³ cos x. y'' = 6x sin x + 3x² cos x + 3x² cos x − x³ sin x = 6x sin x + 6x² cos x − x³ sin x.

**Worked example 2.** If y = A cos(log x) + B sin(log x), show x²y'' + xy' + y = 0.
y' = [−A sin(log x) + B cos(log x)]/x, so x y' = −A sin(log x) + B cos(log x).
Differentiate x y': y' + x y'' = [−A cos(log x) − B sin(log x)]/x. Multiply by x: x y' + x² y'' = −[A cos(log x) + B sin(log x)] = −y. Hence x²y'' + xy' + y = 0. ✓

**Worked example 3.** y = e^(2x) · sin x: y' = e^(2x)(2 sin x + cos x); y'' = e^(2x)[2(2 sin x + cos x) + 2 cos x − sin x] = e^(2x)(3 sin x + 4 cos x).

**Common errors**
- Writing d²y/dx² = (dy/dx)².
- Dropping a term when differentiating a product twice.

> **🧠 Mnemonic — derivative ladder in motion**
> **"P-V-A: Position, Velocity, Acceleration"**
> s → ds/dt → d²s/dt²
> *Why it sticks:* each step of differentiation climbs one rung of the ladder.

### 3.9 Applications of derivatives — rate of change

**Definition.** The derivative dy/dx is the **instantaneous rate of change** of y with respect to x. If several quantities change with time t, they are connected by the chain rule: dy/dt = (dy/dx)(dx/dt).

**Key facts**
1. Area of circle A = πr²: dA/dt = 2πr dr/dt. Volume of sphere V = (4/3)πr³: dV/dt = 4πr² dr/dt. Surface of sphere S = 4πr². Volume of cube V = a³: dV/dt = 3a² da/dt. Volume of cone V = (1/3)πr²h.
2. Sign: an increasing quantity has a positive rate, a decreasing one a negative rate.
3. Steps: write the relation, differentiate w.r.t. t, substitute the given instant's values (only **after** differentiating).

**Worked example 1.** The radius of a circular ripple grows at 5 cm/s. How fast is the area increasing when r = 8 cm? dA/dt = 2πr dr/dt = 2π(8)(5) = 80π cm²/s.

**Worked example 2.** A balloon (sphere) is inflated so that its volume increases at 900 cm³/s. How fast is the radius increasing when r = 15 cm? dV/dt = 4πr² dr/dt ⟹ 900 = 4π(225) dr/dt ⟹ dr/dt = 900/(900π) = 1/π cm/s.

**Worked example 3.** A 5 m ladder slides with its foot moving away from the wall at 2 m/s. How fast does the top slide down when the foot is 4 m from the wall? x² + y² = 25 ⟹ 2x dx/dt + 2y dy/dt = 0 ⟹ dy/dt = −(x/y)(dx/dt). When x = 4, y = 3: dy/dt = −(4/3)(2) = −8/3 m/s. The top descends at 8/3 m/s.

**Worked example 4.** Total cost C(x) = 0.007x³ − 0.003x² + 15x + 4000. Marginal cost at x = 17: C'(x) = 0.021x² − 0.006x + 15; C'(17) = 0.021(289) − 0.006(17) + 15 = 6.069 − 0.102 + 15 = 20.967.

**Common errors**
- Substituting the numerical values before differentiating (e.g. putting r = 8 in A = πr² first).
- Losing the sign of a decreasing rate.
- Confusing average rate (Δy/Δx) with instantaneous rate (dy/dx).

> **🧠 Mnemonic — related-rates procedure**
> **"R-E-D-S: Relate, Equate, Differentiate, Substitute"**
> R — write the Relation (formula) between variables
> E — express in a single equation (eliminate extras)
> D — Differentiate w.r.t. time
> S — Substitute the instant's values
> *Why it sticks:* the one irreversible step is substituting last.

### 3.10 Increasing and decreasing functions

**Definition.** On an interval I, f is **increasing** if x₁ < x₂ ⟹ f(x₁) ≤ f(x₂), and **strictly increasing** if f(x₁) < f(x₂); **decreasing** and **strictly decreasing** are analogous with the inequality reversed.

**Rules**
1. If f'(x) > 0 for all x in (a, b), f is strictly increasing on (a, b); if f'(x) < 0, strictly decreasing; if f'(x) = 0 throughout, f is constant.
2. To find intervals: solve f'(x) = 0, mark the critical points on a number line, check the sign of f' in each sub-interval.
3. For a polynomial or rational function, f' keeps a constant sign between consecutive zeros.

**Worked example 1.** f(x) = x² − 4x + 6. f'(x) = 2x − 4 = 0 at x = 2. For x < 2, f' < 0 (decreasing on (−∞, 2)); for x > 2, f' > 0 (increasing on (2, ∞)).

**Worked example 2.** f(x) = 2x³ − 3x² − 36x + 7. f' = 6x² − 6x − 36 = 6(x² − x − 6) = 6(x − 3)(x + 2). Zeros: −2, 3. Sign of f': positive for x < −2, negative on (−2, 3), positive for x > 3. So f is increasing on (−∞, −2) ∪ (3, ∞) and decreasing on (−2, 3).

**Worked example 3.** Show f(x) = x − sin x is increasing on R. f' = 1 − cos x ≥ 0, equal to 0 only at isolated points 2nπ; hence f is increasing on R (strictly).

**Worked example 4.** Show f(x) = e^(2x) is strictly increasing: f' = 2e^(2x) > 0 for all x.

**Common errors**
- Mishandling the end points of intervals: because f is continuous at a critical point, it may be included or excluded in the stated interval; be consistent.
- Forgetting to test sign on each side of every critical point.
- Giving the answer in terms of f values instead of x-intervals.

> **🧠 Mnemonic — sign of f'**
> **"Positive Slope = Uphill"**
> f' > 0 → increasing (uphill when walking left to right)
> f' < 0 → decreasing (downhill)
> f' = 0 → flat (turning or constant)
> *Why it sticks:* a hill walk, read left to right.

### 3.11 Maxima and minima — first and second derivative tests

**Definition.** A point c in the domain is a **local maximum** if f(c) ≥ f(x) for x near c, a **local minimum** if f(c) ≤ f(x) near c. Points where f'(c) = 0 or f' does not exist are **critical points**. The **absolute (global) maximum/minimum** on [a, b] is the greatest/least value of f on the interval.

**Rules**
1. **First derivative test:** at a critical point c, if f' changes from positive to negative, c is a local maximum; from negative to positive, a local minimum; no sign change, a point of inflection (neither).
2. **Second derivative test:** if f'(c) = 0 and f''(c) < 0, local maximum; f''(c) > 0, local minimum; f''(c) = 0, test fails — use the first derivative test.
3. **Absolute extrema on [a, b]:** evaluate f at all critical points inside (a, b) and at the end points a, b; take the greatest and least.
4. Optimisation: express the quantity in one variable using the constraint, differentiate, find critical point, verify by the second derivative test.

**Worked example 1.** f(x) = x³ − 3x² − 9x + 5. f' = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0 ⟹ x = 3, −1. f'' = 6x − 6. f''(3) = 12 > 0 ⟹ local minimum f(3) = 27 − 27 − 27 + 5 = −22. f''(−1) = −12 < 0 ⟹ local maximum f(−1) = −1 − 3 + 9 + 5 = 10.

**Worked example 2 (absolute extrema).** f(x) = 2x³ − 15x² + 36x + 1 on [1, 5]. f' = 6x² − 30x + 36 = 6(x − 2)(x − 3) = 0 ⟹ x = 2, 3 (both in [1, 5]). f(1) = 2 − 15 + 36 + 1 = 24; f(2) = 16 − 60 + 72 + 1 = 29; f(3) = 54 − 135 + 108 + 1 = 28; f(5) = 250 − 375 + 180 + 1 = 56. Absolute maximum = 56 at x = 5; absolute minimum = 24 at x = 1.

**Worked example 3 (optimisation — open box).** From a square tin sheet of side 18 cm, equal squares of side x are cut at the corners and the flaps folded to form an open box. Volume V = x(18 − 2x)² for 0 < x < 9. V' = (18 − 2x)² + x·2(18 − 2x)(−2) = (18 − 2x)(18 − 2x − 4x) = (18 − 2x)(18 − 6x). V' = 0 ⟹ x = 3 (x = 9 gives zero volume). V'' = d/dx(324 − 108x − 36x + 12x²) = 24x − 144; V''(3) = −72 < 0, so maximum. V_max = 3 × 12² = 432 cm³.

**Worked example 4 (optimisation — closed cylinder).** A closed cylinder of fixed volume V has least surface area when height = diameter. S = 2πr² + 2πrh with h = V/(πr²): S = 2πr² + 2V/r. dS/dr = 4πr − 2V/r² = 0 ⟹ r³ = V/(2π). d²S/dr² = 4π + 4V/r³ > 0 (minimum). Then h = V/(πr²) = 2πr³/(πr²) = 2r. So h = 2r (height equals diameter).

**Worked example 5.** Find two positive numbers with sum 16 whose product of one and square of the other is maximum? Let x and 16 − x with P = x²(16 − x). P' = 32x − 3x² = x(32 − 3x) = 0 ⟹ x = 32/3. P'' = 32 − 6x; at x = 32/3, P'' = 32 − 64 = −32 < 0, maximum. Numbers: 32/3 and 16/3.

**Common errors**
- Not checking end points when asked for the absolute maximum/minimum on a closed interval.
- Taking f'(c) = 0 as automatically a max or min (e.g. x³ at 0 is an inflection point).
- Not verifying the answer with the second derivative or first derivative test in optimisation.
- Ignoring the domain restriction (e.g. 0 < x < 9).

> **🧠 Mnemonic — second derivative test**
> **"Frown is Max, Smile is Min"**
> f'' < 0 → frown ∩ → maximum
> f'' > 0 → smile ∪ → minimum
> f'' = 0 → inconclusive
> *Why it sticks:* the faces mimic the shape of the curve at the turning point.

> **🧠 Mnemonic — first derivative test**
> **"Plus-to-Minus is a Mountain top; Minus-to-Plus is a Mug bottom"**
> + → − : maximum
> − → + : minimum
> *Why it sticks:* climb up (positive slope) then slide down (negative slope) means you were at a peak.

> **🧠 Mnemonic — absolute extrema on [a, b]**
> **"Critical Points + Corners (End Points)"**
> Check every critical point and both end points, compare the values.
> *Why it sticks:* the candidates for extremes are "critical" or "corners" of the interval.

### 3.12 Simple real-life problems on maxima and minima

**Definition.** An **optimisation word problem** asks for the largest or smallest value of a quantity (area, volume, cost, profit) subject to a condition. Translate it into a function of one variable, find critical points, then test them.

**Key facts**
1. Steps: define the variable; write the quantity to optimise; use the constraint to eliminate extra variables; find f'(x) = 0; test by f''(x) (or sign change of f'); check the domain and state the answer with units.
2. If f''(c) < 0, the value is a maximum; if f''(c) > 0, a minimum.
3. Reject critical points that fall outside the allowed domain or give a degenerate figure (zero volume).

**Worked example 1.** A square sheet of side 18 cm has equal squares of side x cut from each corner and the flaps folded to form an open box. V = x(18 − 2x)² = 4x³ − 72x² + 324x. V' = 12x² − 144x + 324 = 12(x − 3)(x − 9). x = 9 gives zero volume (reject), so x = 3. V'' = 24x − 144 = −72 < 0 at x = 3 ⟹ maximum. V = 3 × 12² = 432 cm³.

**Worked example 2.** Two positive numbers have sum 20; find them if their product is maximum. Let the numbers be x and 20 − x; P = x(20 − x) = 20x − x². P' = 20 − 2x = 0 ⟹ x = 10; P'' = −2 < 0 ⟹ maximum. Numbers: 10 and 10, product 100.

**Common errors**
- Not eliminating the second variable before differentiating.
- Skipping the second-derivative (or sign) test and assuming every critical point is a maximum.
- Forgetting units or the domain.

> **🧠 Mnemonic — optimisation recipe**
> **"VCDT: Variable, Constraint, Derivative, Test"**
> V — choose the variable; C — use the constraint; D — differentiate and set to zero; T — test (f'' sign) and state the answer
> *Why it sticks:* the four letters are the four stages of every maxima-minima problem.

### 3.13 Integrals — integration as the inverse of differentiation

**Definition.** If d/dx [F(x)] = f(x), then F is an **antiderivative** (primitive) of f and ∫ f(x) dx = F(x) + C, the **indefinite integral**; C is the arbitrary constant of integration.

**Key facts — standard integrals**
1. ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫ 1/x dx = ln|x| + C.
2. ∫ eˣ dx = eˣ + C; ∫ aˣ dx = aˣ/ln a + C.
3. ∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C.
4. ∫ sec² x dx = tan x + C; ∫ cosec² x dx = −cot x + C.
5. ∫ sec x tan x dx = sec x + C; ∫ cosec x cot x dx = −cosec x + C.
6. ∫ tan x dx = ln|sec x| + C; ∫ cot x dx = ln|sin x| + C.
7. ∫ sec x dx = ln|sec x + tan x| + C; ∫ cosec x dx = ln|cosec x − cot x| + C.
8. ∫ dx/√(1 − x²) = sin⁻¹ x + C; ∫ dx/(1 + x²) = tan⁻¹ x + C; ∫ dx/(x√(x² − 1)) = sec⁻¹ x + C.
9. ∫ dx/√(a² − x²) = sin⁻¹(x/a) + C; ∫ dx/(a² + x²) = (1/a) tan⁻¹(x/a) + C; ∫ dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)| + C; ∫ dx/(a² − x²) = (1/2a) ln|(a + x)/(a − x)| + C; ∫ dx/√(x² − a²) = ln|x + √(x² − a²)| + C; ∫ dx/√(x² + a²) = ln|x + √(x² + a²)| + C.
10. ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C; ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C; ∫ √(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) ln|x + √(x² + a²)| + C.
11. Linearity: ∫ [af(x) + bg(x)] dx = a∫ f dx + b∫ g dx. Two antiderivatives of a function differ by a constant.
12. Geometrically, the indefinite integral represents a family of curves, one for each C.
13. Useful conversions: sin²x = (1 − cos 2x)/2; cos²x = (1 + cos 2x)/2; sin x cos x = ½ sin 2x; sin A cos B = ½[sin(A + B) + sin(A − B)].
14. A rule for ∫ f(ax + b) dx = (1/a) F(ax + b) + C.

**Worked example 1.** ∫ (3x² + 2/x − cos x + eˣ) dx = x³ + 2 ln|x| − sin x + eˣ + C.

**Worked example 2.** ∫ sin²x dx = ∫ (1 − cos 2x)/2 dx = x/2 − sin 2x/4 + C.

**Worked example 3 (initial value).** Find the curve through (1, 2) whose slope is 3x² − 2x. y = ∫ (3x² − 2x) dx = x³ − x² + C. At (1, 2): 2 = 1 − 1 + C ⟹ C = 2. Curve: y = x³ − x² + 2.

**Worked example 4.** ∫ dx/(x² + 4x + 13) = ∫ dx/[(x + 2)² + 9] = (1/3) tan⁻¹[(x + 2)/3] + C.

**Worked example 5.** ∫ dx/√(5 − 4x − x²): 5 − 4x − x² = 9 − (x + 2)². So integral = sin⁻¹[(x + 2)/3] + C.

**Common errors**
- Omitting + C in indefinite integrals.
- Writing ∫ 1/x dx = ln x without modulus.
- Writing ∫ xⁿ dx = xⁿ⁺¹ without dividing by n + 1, or using the formula for n = −1.
- Confusing ∫ dx/(a² − x²) with ∫ dx/(x² − a²) (opposite signs).

> **🧠 Mnemonic — integral signs for trigonometric functions**
> **"Integrate sin and cosec² to get a minus"**
> ∫ sin x dx = −cos x
> ∫ cosec² x dx = −cot x
> ∫ sec x tan x = +sec x, but ∫ cosec x cot x = −cosec x
> ∫ cos x dx = +sin x, ∫ sec² x dx = +tan x
> *Why it sticks:* it is the reverse of "co means minus": the minus appears wherever the derivative of a "co" function was involved ((cos)' = −sin, so ∫ sin carries the minus).

> **🧠 Mnemonic — three inverse-trig integrals**
> **"Root-minus → sin⁻¹, Plus-no-root → tan⁻¹, x-root → sec⁻¹"**
> 1/√(a² − x²) → sin⁻¹
> 1/(a² + x²) → tan⁻¹ (with 1/a)
> 1/(x√(x² − a²)) → sec⁻¹ (with 1/a)
> *Why it sticks:* identify the denominator's shape, and the inverse function follows.

### 3.14 Integration by substitution

**Definition.** **Substitution** changes the variable of integration: put t = g(x), dt = g'(x) dx, so ∫ f(g(x)) g'(x) dx = ∫ f(t) dt. It is the chain rule in reverse.

**Key facts**
1. Choose t as the inner function whose derivative (up to a constant) is also present.
2. Result of the form ∫ f'(x)/f(x) dx = ln|f(x)| + C.
3. For ∫ sinⁿ x cos x dx put t = sin x; for ∫ cosⁿ x sin x dx put t = cos x.
4. For ∫ tan x dx = −ln|cos x| = ln|sec x|; for ∫ dx/(eˣ + e⁻ˣ) multiply numerator and denominator by eˣ.
5. For powers of sin/cos both odd: separate one factor and substitute the other function.
6. Trigonometric substitutions: √(a² − x²) → x = a sin θ; √(a² + x²) → x = a tan θ; √(x² − a²) → x = a sec θ.
7. In definite integrals, change the limits with the substitution (or re-substitute back).

**Worked example 1.** ∫ 2x cos(x²) dx. Put t = x², dt = 2x dx. ∫ cos t dt = sin t + C = sin x² + C.

**Worked example 2.** ∫ tan x sec² x dx. Put t = tan x, dt = sec² x dx. ∫ t dt = t²/2 + C = (tan²x)/2 + C.

**Worked example 3.** ∫ (2x + 3)/(x² + 3x + 5) dx. Numerator is the derivative of the denominator. So integral = ln|x² + 3x + 5| + C = ln(x² + 3x + 5) + C (denominator positive).

**Worked example 4.** ∫ sin³x cos²x dx. Write sin³x = sin²x · sin x = (1 − cos²x) sin x. Put t = cos x, dt = −sin x dx. ∫ −(1 − t²) t² dt = −∫ (t² − t⁴) dt = −t³/3 + t⁵/5 + C = −cos³x/3 + cos⁵x/5 + C.

**Worked example 5.** ∫ dx/(x ln x). Put t = ln x, dt = dx/x. ∫ dt/t = ln|t| + C = ln|ln x| + C.

**Worked example 6.** ∫ x√(x + 2) dx. Put t = x + 2, x = t − 2, dx = dt. ∫ (t − 2) t^(1/2) dt = ∫ (t^(3/2) − 2t^(1/2)) dt = (2/5)t^(5/2) − (4/3)t^(3/2) + C = (2/5)(x + 2)^(5/2) − (4/3)(x + 2)^(3/2) + C.

**Worked example 7.** ∫ √(1 − x²) dx using x = sin θ: dx = cos θ dθ. ∫ cos²θ dθ = θ/2 + (sin 2θ)/4 + C = (sin⁻¹ x)/2 + (x√(1 − x²))/2 + C.

**Common errors**
- Not substituting dx (leaving x and t mixed).
- In definite integrals, forgetting to change limits.
- Choosing a substitution that does not simplify and then stalling instead of reconsidering.

> **🧠 Mnemonic — "derivative in disguise" substitution**
> **"Inside-Out: Spot the Inner whose derivative sits outside"**
> If f'(x)/f(x), put t = f(x). If a function-of-g(x) times g'(x), put t = g(x).
> *Why it sticks:* you are un-doing the chain rule — look for the inner layer and its derivative beside it.

> **🧠 Mnemonic — trigonometric substitutions for roots**
> **"Minus → sin, Plus → tan, x-root → sec"**
> √(a² − x²) → x = a sin θ
> √(a² + x²) → x = a tan θ
> √(x² − a²) → x = a sec θ
> *Why it sticks:* matches the Pythagorean identities 1 − sin² = cos², 1 + tan² = sec², sec² − 1 = tan².

### 3.15 Integration by partial fractions

**Definition.** A **rational function** P(x)/Q(x) (proper if deg P < deg Q) is decomposed into simpler fractions whose integrals are standard. If improper, first divide to obtain polynomial + proper fraction.

**Rules (forms of decomposition)**
1. Distinct linear factors: (px + q)/[(x − a)(x − b)] = A/(x − a) + B/(x − b).
2. Repeated linear factor: P/[(x − a)²(x − b)] = A/(x − a) + B/(x − a)² + C/(x − b).
3. Irreducible quadratic factor: P/[(x − a)(x² + bx + c)] = A/(x − a) + (Bx + C)/(x² + bx + c).
4. Coefficients by equating or by substituting convenient x values (cover-up method).
5. Integrals: ∫ dx/(x − a) = ln|x − a|; ∫ dx/(x − a)² = −1/(x − a); (Bx + C)/(x² + bx + c) is split into a derivative part and a constant part.
6. Standard integral types: ∫ dx/(x² − a²) etc.

**Worked example 1.** ∫ (x + 3)/[(x − 1)(x + 2)] dx. (x + 3)/[(x − 1)(x + 2)] = A/(x − 1) + B/(x + 2). x + 3 = A(x + 2) + B(x − 1). Put x = 1: 4 = 3A ⟹ A = 4/3. Put x = −2: 1 = −3B ⟹ B = −1/3. Integral = (4/3) ln|x − 1| − (1/3) ln|x + 2| + C.

**Worked example 2 (repeated factor).** ∫ (3x − 2)/[(x + 1)²(x + 3)] dx. Write = A/(x + 1) + B/(x + 1)² + C/(x + 3). 3x − 2 = A(x + 1)(x + 3) + B(x + 3) + C(x + 1)². x = −1: −5 = 2B ⟹ B = −5/2. x = −3: −11 = 4C ⟹ C = −11/4. Coefficient of x²: 0 = A + C ⟹ A = 11/4. Integral = (11/4) ln|x + 1| + (5/2)/(x + 1) − (11/4) ln|x + 3| + C, using ∫ −(5/2)/(x + 1)² dx = (5/2)/(x + 1).

**Worked example 3 (quadratic factor).** ∫ dx/[(x + 1)(x² + 1)]. 1/[(x + 1)(x² + 1)] = A/(x + 1) + (Bx + C)/(x² + 1). 1 = A(x² + 1) + (Bx + C)(x + 1). x = −1: 1 = 2A ⟹ A = 1/2. x² coeff: 0 = A + B ⟹ B = −1/2. Constant: 1 = A + C ⟹ C = 1/2. Integral = ½ ln|x + 1| − ¼ ln(x² + 1) + ½ tan⁻¹ x + C.

**Worked example 4 (improper).** ∫ (x²)/(x² − 1) dx = ∫ [1 + 1/(x² − 1)] dx = x + (1/2) ln|(x − 1)/(x + 1)| + C.

**Common errors**
- Not dividing first when deg P ≥ deg Q.
- Leaving out the term B/(x − a)² for repeated factors.
- Using Bx + C when a linear numerator A is correct (for linear factor) or vice versa.
- Forgetting the absolute value in logarithms.

> **🧠 Mnemonic — numerator shape in partial fractions**
> **"Linear factor wants a Lonely constant, Quadratic factor wants Line"**
> (x − a) → A (constant)
> (x − a)² → A/(x − a) + B/(x − a)²
> (x² + bx + c) → Bx + C (linear numerator)
> *Why it sticks:* the numerator is always one degree lower than its denominator factor.

> **🧠 Mnemonic — procedure**
> **"Divide, Factor, Split, Solve, Integrate"**
> D — divide if improper
> F — factorise denominator
> S — split into partial fractions
> S — solve for constants
> I — integrate term by term
> *Why it sticks:* five verbs in the exact order you work.

### 3.16 Integration by parts

**Definition.** For differentiable u(x), v(x): ∫ u v dx = u ∫ v dx − ∫ (u' ∫ v dx) dx, i.e. ∫ u dv = uv − ∫ v du. It is the product rule in reverse.

**Key facts**
1. **Choice of u** by priority ILATE: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential (earlier in the list = choose as u; later = dv).
2. Repeated application is used for xⁿ eˣ, xⁿ sin x etc.
3. For ∫ eˣ[f(x) + f'(x)] dx = eˣ f(x) + C.
4. For ∫ eˣ sin x dx, ∫ eˣ cos x dx: apply parts twice and solve for the integral. ∫ eᵃˣ sin bx dx = eᵃˣ(a sin bx − b cos bx)/(a² + b²) + C.
5. ∫ ln x dx = x ln x − x + C (take u = ln x, dv = dx). ∫ tan⁻¹ x dx = x tan⁻¹ x − ½ ln(1 + x²) + C.
6. ∫ √(a² − x²) dx can also be obtained by parts.

**Worked example 1.** ∫ x eˣ dx. u = x (A), dv = eˣ dx (E). = x eˣ − ∫ eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C.

**Worked example 2.** ∫ x² sin x dx. u = x², dv = sin x dx: = −x² cos x + ∫ 2x cos x dx. Again with u = 2x: ∫ 2x cos x dx = 2x sin x − ∫ 2 sin x dx = 2x sin x + 2 cos x. Total: −x² cos x + 2x sin x + 2 cos x + C.

**Worked example 3.** ∫ x ln x dx. u = ln x, dv = x dx: = (x²/2) ln x − ∫ (x²/2)(1/x) dx = (x²/2) ln x − x²/4 + C.

**Worked example 4.** ∫ tan⁻¹ x dx = x tan⁻¹ x − ∫ x/(1 + x²) dx = x tan⁻¹ x − ½ ln(1 + x²) + C.

**Worked example 5 (cyclic).** I = ∫ eˣ sin x dx. Parts: I = eˣ sin x − ∫ eˣ cos x dx = eˣ sin x − [eˣ cos x + ∫ eˣ sin x dx] = eˣ sin x − eˣ cos x − I. So 2I = eˣ(sin x − cos x), I = ½ eˣ(sin x − cos x) + C.

**Worked example 6 (eˣ[f + f']).** ∫ eˣ (1/x − 1/x²) dx: here f = 1/x, f' = −1/x². So = eˣ/x + C.

**Common errors**
- Choosing u as the exponential in ILATE-violating ways and getting a more complicated integral.
- Sign errors with repeated parts (alternate signs).
- Forgetting to include constants such as "−I" move when solving cyclic integrals.

> **🧠 Mnemonic — which function is u**
> **"ILATE" (equivalently LIATE)**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> The earlier letter in this list is taken as the first function u.
> *Why it sticks:* ILATE is one word; the function closest to the start is chosen to differentiate (it gets simpler), the one at the end is easy to integrate.

> **🧠 Mnemonic — parts formula**
> **"The first times the integral of the second, minus the integral of (derivative of first times integral of second)"**
> ∫ u v dx = u ∫ v dx − ∫ ( u' ∫ v dx ) dx
> *Why it sticks:* recite it as the sentence "first-times-integral-second minus integral of derivative-first times integral-second".

### 3.17 Fundamental theorem of calculus (without proof)

*Syllabus note: the theorem is stated and **used without proof**.*

**Definition.** **First FTC:** if f is continuous on [a, b] and A(x) = ∫ₐˣ f(t) dt, then A'(x) = f(x) for all x in [a, b]. **Second FTC:** if F is any antiderivative of f on [a, b], then ∫ₐᵇ f(x) dx = F(b) − F(a) = [F(x)]ₐᵇ.

**Key facts**
1. The integral is independent of the variable name: ∫ f(x) dx = ∫ f(t) dt.
2. The constant C cancels in F(b) − F(a), so it is not written in definite integrals.
3. If the integrand's substitution t = g(x) is used, limits change to g(a) and g(b).
4. ∫ₐᵇ f dx = −∫ᵇₐ f dx; ∫ₐᵃ f dx = 0.
5. Leibniz-type result (use with care): d/dx ∫ₐ^{g(x)} f(t) dt = f(g(x)) g'(x).

**Worked example 1.** ∫₀^{π/2} cos x dx = [sin x]₀^{π/2} = 1 − 0 = 1.

**Worked example 2.** ∫₁² (3x² + 2x) dx = [x³ + x²]₁² = (8 + 4) − (1 + 1) = 10.

**Worked example 3 (with substitution).** ∫₀¹ x/(1 + x²) dx. Put t = 1 + x², dt = 2x dx, limits t = 1 to 2. = ½ ∫₁² dt/t = ½ ln 2.

**Worked example 4.** ∫₁⁴ |x − 2| dx splits at 2: ∫₁² (2 − x) dx + ∫₂⁴ (x − 2) dx = [2x − x²/2]₁² + [x²/2 − 2x]₂⁴ = (4 − 2) − (2 − 1/2) + (8 − 8) − (2 − 4) = 2 − 1.5 + 0 + 2 = 2.5.

**Worked example 5.** If F(x) = ∫₀ˣ t sin t dt, then F'(x) = x sin x by FTC-I.

**Common errors**
- Forgetting to evaluate at both limits (F(b) − F(a)).
- Using the substituted antiderivative with the old limits.
- Ignoring points where the integrand changes definition (modulus, piecewise functions) — split the interval.

> **🧠 Mnemonic — second FTC**
> **"Top minus Bottom"**
> ∫ₐᵇ f = F(top) − F(bottom)
> *Why it sticks:* upper limit minus lower limit, in that order.

### 3.18 Properties and evaluation of definite integrals

**Definition / Rules**
1. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(t) dt (dummy variable).
2. ∫ₐᵇ f dx = −∫ᵇₐ f dx.
3. ∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫ᶜᵇ f dx for any c (additivity).
4. **King property:** ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx.
5. ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx (special case).
6. ∫₀²ᵃ f(x) dx = ∫₀ᵃ f(x) dx + ∫₀ᵃ f(2a − x) dx; equals 2∫₀ᵃ f(x) dx if f(2a − x) = f(x), and 0 if f(2a − x) = −f(x).
7. ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even; = 0 if f is odd.

**Worked example 1 (king property).** I = ∫₀^{π/2} sin x/(sin x + cos x) dx. By rule 5: I = ∫₀^{π/2} cos x/(cos x + sin x) dx. Add: 2I = ∫₀^{π/2} 1 dx = π/2 ⟹ I = π/4.

**Worked example 2 (odd function).** ∫₋π/2^{π/2} sin⁵ x dx = 0 as sin⁵ x is odd.

**Worked example 3 (even function).** ∫₋₁¹ x² dx = 2∫₀¹ x² dx = 2·1/3 = 2/3.

**Worked example 4.** ∫₀^π x sin x/(1 + cos² x) dx. Let I be it. Use I = ∫₀^π (π − x) sin x/(1 + cos²x) dx. Add: 2I = π ∫₀^π sin x/(1 + cos² x) dx. Put t = cos x, dt = −sin x dx: = π ∫₋₁¹ dt/(1 + t²) = π[tan⁻¹ t]₋₁¹ = π(π/4 + π/4) = π²/2. So I = π²/4.

**Worked example 5.** ∫₀^{π/2} log(sin x) dx = −(π/2) log 2 (a standard result); proof uses rule 5 and sin 2x = 2 sin x cos x. Using I = ∫ log sin x = ∫ log cos x, 2I = ∫ log(sin x cos x) = ∫ log(sin 2x/2) = ∫ log sin 2x dx − (π/2) log 2. The first integral with t = 2x equals (1/2)∫₀^π log sin t dt = I (symmetry). So 2I = I − (π/2) log 2 ⟹ I = −(π/2) log 2.

**Worked example 6.** ∫₋₂² (x³ + 2x² + 1) dx: split; the odd part x³ vanishes; 2x² + 1 even. = 2∫₀² (2x² + 1) dx = 2[2x³/3 + x]₀² = 2(16/3 + 2) = 44/3.

**Common errors**
- Using the even/odd shortcut on non-symmetric limits.
- Applying property 4 when the form a + b − x does not make the integral simpler.
- Forgetting that the property needs a function whose symmetry is verified.

> **🧠 Mnemonic — symmetric limits**
> **"Even Doubles, Odd Dies"**
> ∫₋ₐᵃ even = 2∫₀ᵃ; ∫₋ₐᵃ odd = 0
> *Why it sticks:* even functions double the area, odd functions cancel it.

> **🧠 Mnemonic — King property**
> **"a + b − x: the King flips the road"**
> Replace x by (a + b − x); the integral does not change; add the two forms and halve.
> *Why it sticks:* flipping the interval end-for-end is the trick, and you add the "flipped copy".

### 3.19 Applications of integrals — area under simple curves

*Syllabus note: standard-form curves only (lines, arcs of circles, parabolas, ellipses). The area between two curves in the text below extends this slightly and is optional.*

**Definition.** The area bounded by y = f(x), the x-axis and the lines x = a, x = b (f ≥ 0) is A = ∫ₐᵇ y dx. For a region bounded by x = g(y), the y-axis and y = c, y = d: A = ∫꜀ᵈ x dy. The area between curves y = f(x) (upper) and y = g(x) (lower) from x = a to x = b is A = ∫ₐᵇ [f(x) − g(x)] dx. 

**Key facts**
1. Curves of interest: lines, circles (x² + y² = a²), parabolas (y² = 4ax, x² = 4ay), ellipses (x²/a² + y²/b² = 1), standard form only.
2. Area is taken as positive; where the curve is below the axis, take absolute value and add separately.
3. Symmetry halves work: for a circle or ellipse, compute the first quadrant and multiply by 4.
4. Intersection points are found by solving the two curve equations together.
5. Standard results: area of circle x² + y² = a² is πa²; area of ellipse x²/a² + y²/b² = 1 is πab; area bounded by y² = 4ax and its latus rectum x = a is 8a²/3; area between y² = 4ax and x² = 4ay is 16a²/3.

**Worked example 1 (circle).** Area enclosed by x² + y² = a². Four times the first-quadrant area: 4 ∫₀ᵃ √(a² − x²) dx = 4 [(x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a)]₀ᵃ = 4 [(a²/2)(π/2)] = πa².

**Worked example 2 (ellipse).** x²/a² + y²/b² = 1. y = (b/a)√(a² − x²) in the first quadrant. Area = 4 (b/a) ∫₀ᵃ √(a² − x²) dx = 4(b/a)(πa²/4) = πab.

**Worked example 3 (parabola and line).** Area between y² = 4x and y = x. Intersection: x² = 4x ⟹ x = 0, 4. Upper curve y = 2√x, lower y = x. A = ∫₀⁴ (2√x − x) dx = [(4/3)x^(3/2) − x²/2]₀⁴ = (4/3)(8) − 8 = 32/3 − 8 = 8/3 square units.

**Worked example 4 (two curves).** Area between y = x² and y = x. Intersections x = 0, 1; upper y = x. A = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6.

**Worked example 5 (area between line and circle).** Smaller region cut from x² + y² = 4 by x = 1... the line x = 1 meets the circle at y = ±√3. The area to the right of x = 1: 2∫₁² √(4 − x²) dx = 2 [(x/2)√(4 − x²) + 2 sin⁻¹(x/2)]₁² = 2[(0 + 2·π/2) − (√3/2 + 2·π/6)] = 2[π − √3/2 − π/3] = 2[2π/3 − √3/2] = 4π/3 − √3.

**Worked example 6.** Area under y = sin x between 0 and π: ∫₀^π sin x dx = [−cos x]₀^π = 2.

**Common errors**
- Wrong order of subtraction (upper − lower), giving a negative area.
- Not finding the intersections before choosing limits.
- Integrating across a point where the curve crosses the axis without splitting.
- Forgetting units "square units".

> **🧠 Mnemonic — area between curves**
> **"Top minus Bottom, Left to Right"**
> A = ∫ (upper − lower) dx from left intersection to right intersection.
> *Why it sticks:* the same "top minus bottom" chant as FTC, and it is applied to the curves themselves.

> **🧠 Mnemonic — steps for area problems**
> **"S-I-S-I: Sketch, Intersect, Slice, Integrate"**
> S — sketch the region
> I — find intersection points
> S — choose slice (vertical dx / horizontal dy)
> I — integrate (upper − lower)
> *Why it sticks:* a rhythm of four steps, same every time.

### 3.20 Differential equations — order and degree

**Definition.** A **differential equation (DE)** is an equation containing a dependent variable, an independent variable and derivatives of the dependent variable. The **order** is the order of the highest-order derivative present. The **degree** is the power of the highest-order derivative after the equation has been made a polynomial in the derivatives (free of radicals and fractions in derivatives); it is defined only when the DE is a polynomial in the derivatives.

**Key facts**
1. Examples: dy/dx + y = 0 is order 1, degree 1; (d²y/dx²)² + dy/dx = 0 is order 2, degree 2; d³y/dx³ + x² (d²y/dx²)³ = 0 is order 3, degree 1.
2. Degree is **not defined** for equations like dy/dx + sin(dy/dx) = 0 (not polynomial in the derivative).
3. A **general solution** contains as many arbitrary constants as the order; a **particular solution** has the constants fixed using initial conditions.
4. Forming a DE: differentiate the given family of curves as many times as the number of arbitrary constants, then eliminate the constants.

**Worked example 1.** Order and degree of [1 + (dy/dx)²]^(3/2) = k (d²y/dx²). Square both sides to remove the fractional power: [1 + (y')²]³ = k²(y'')². Highest derivative y'' (order 2) with power 2 (degree 2).

**Worked example 2 (forming a DE).** Family y = a eˣ + b e⁻ˣ (two constants). y' = a eˣ − b e⁻ˣ; y'' = a eˣ + b e⁻ˣ = y. So y'' − y = 0.

**Worked example 3.** Family of parabolas y² = 4ax (one constant). 2y y' = 4a ⟹ y² = 2y y' · x ⟹ y = 2x y'. Required DE: y − 2x dy/dx = 0.

**Common errors**
- Giving degree before clearing radicals (as in example 1).
- Confusing order with degree.
- Counting the power of a lower-order derivative as the degree.

> **🧠 Mnemonic — order vs degree**
> **"Order = Outermost derivative; Degree = Dress (power) of that derivative"**
> Order — highest derivative number
> Degree — its power, after clearing radicals
> *Why it sticks:* O for Order and Outermost; D for Degree and "Dress" the power on that highest derivative.

### 3.21 Differential equations — general and particular solutions

**Definition.** A **general solution** of a differential equation of order n is a solution containing n independent arbitrary constants. A **particular solution** is obtained from the general solution by giving specific values to the constants, usually from initial or boundary conditions.

**Key facts**
1. The general solution represents a family of curves; the number of arbitrary constants equals the order.
2. To form a differential equation from a family of curves with n constants: differentiate n times and eliminate the constants.
3. A particular solution is one member of the family, picked by conditions such as y(x₀) = y₀.
4. Verification of a solution: differentiate the given function and substitute into the equation.

**Worked example 1.** dy/dx = 2x. Integrating, y = x² + C (general solution, order 1, one constant). With y(1) = 3: 3 = 1 + C, so C = 2 and y = x² + 2 (particular solution).

**Worked example 2 (forming the equation).** y = Ae^(2x). Then dy/dx = 2Ae^(2x) = 2y. So the differential equation is dy/dx − 2y = 0 (order 1, one constant eliminated).

**Worked example 3 (order 2).** y = A cos x + B sin x. y' = −A sin x + B cos x, y'' = −A cos x − B sin x = −y, so y'' + y = 0. With y(0) = 1 and y'(0) = 0: A = 1, B = 0, particular solution y = cos x.

**Common errors**
- Dropping the constant C in the general solution, then finding no way to use the initial condition.
- Using fewer constants than the order.
- Applying the initial condition before integrating completely.

> **🧠 Mnemonic — general versus particular**
> **"General has Constants, Particular is Pinned"**
> General — n arbitrary constants for order n; Particular — constants fixed by given conditions
> *Why it sticks:* a family of curves (general) versus one curve pinned through a given point (particular).

### 3.22 Differential equations — solution by separation of variables

**Definition.** A first-order DE dy/dx = f(x) g(y) is solved by **separating variables**: dy/g(y) = f(x) dx, then integrating both sides: ∫ dy/g(y) = ∫ f(x) dx + C.

**Key facts**
1. Apply when x terms and y terms can be placed on opposite sides.
2. The constant of integration is added once (on one side).
3. Use the initial condition to find a particular solution.
4. Check for lost solutions where g(y) = 0.
5. Models: growth and decay dN/dt = kN gives N = N₀ e^(kt); Newton's cooling; compound interest.

**Worked example 1.** dy/dx = (1 + y²)/(1 + x²), y(0) = 1. Separate: dy/(1 + y²) = dx/(1 + x²) ⟹ tan⁻¹ y = tan⁻¹ x + C. With y(0) = 1: π/4 = 0 + C. So tan⁻¹ y = tan⁻¹ x + π/4 ⟹ y = (x + 1)/(1 − x).

**Worked example 2.** x dy/dx = y; find the curve through (1, 2). dy/y = dx/x ⟹ ln|y| = ln|x| + ln|C| ⟹ y = Cx. At (1, 2): C = 2, y = 2x.

**Worked example 3 (growth).** Bacteria grow at a rate proportional to the present number; the count doubles in 2 hours. How long to become 8 times? dN/dt = kN ⟹ N = N₀ e^(kt). N(2) = 2N₀ ⟹ e^(2k) = 2. For 8N₀: e^(kt) = 8 = 2³ = e^(6k) ⟹ t = 6 hours.

**Worked example 4.** dy/dx = e^(x + y). e⁻ʸ dy = eˣ dx ⟹ −e⁻ʸ = eˣ + C, i.e. eˣ + e⁻ʸ = C' (taking C' = −C).

**Common errors**
- Failing to separate completely, leaving y in the x-side.
- Writing the constant on both sides separately.
- Losing the absolute value in ln|y| and mismanaging ± constants.

> **🧠 Mnemonic — separation**
> **"x with dx, y with dy"**
> Move every y-term (and dy) to one side, every x-term (and dx) to the other, then integrate.
> *Why it sticks:* each variable must stay with its own differential, like family members seated together.

### 3.23 Homogeneous differential equations of first order and first degree

**Definition.** A DE dy/dx = F(x, y) is **homogeneous** if F(x, y) can be written as a function of y/x alone, i.e. F(λx, λy) = F(x, y) (degree 0). Equivalently, f(x, y) dx + g(x, y) dy = 0 where both f and g are homogeneous of the same degree.

**Rules**
1. Put y = vx, so dy/dx = v + x dv/dx.
2. The equation becomes separable in v and x: x dv/dx = F(v) − v ⟹ dv/(F(v) − v) = dx/x.
3. Integrate, then replace v by y/x.
4. If it is of form dx/dy = G(x/y), use x = vy.

**Worked example 1.** (x² + y²) dx − 2xy dy = 0 ⟹ dy/dx = (x² + y²)/(2xy). Put y = vx: v + x dv/dx = (1 + v²)/(2v). x dv/dx = (1 + v²)/(2v) − v = (1 − v²)/(2v). Separate: 2v dv/(1 − v²) = dx/x ⟹ −ln|1 − v²| = ln|x| + ln C ⟹ 1/(1 − v²) = Cx. Since 1 − v² = (x² − y²)/x², this reads x²/(x² − y²) = Cx, i.e. x = C(x² − y²). General solution: x² − y² = kx (k = 1/C).

**Worked example 2.** dy/dx = (x + y)/x. y = vx: v + x v' = 1 + v ⟹ x v' = 1 ⟹ dv = dx/x ⟹ v = ln|x| + C ⟹ y = x ln|x| + Cx.

**Worked example 3 (particular).** Solve x dy − y dx − √(x² + y²) dx = 0 given y(1) = 0. dy/dx = [y + √(x² + y²)]/x. For x > 0, y = vx: v + x v' = v + √(1 + v²) ⟹ dv/√(1 + v²) = dx/x ⟹ ln|v + √(1 + v²)| = ln x + ln C ⟹ v + √(1 + v²) = Cx. With x = 1, y = 0, v = 0: 1 = C. So y/x + √(x² + y²)/x = x ⟹ y + √(x² + y²) = x².

**Common errors**
- Not checking that the DE is truly homogeneous (e.g. x + y² terms break the degree).
- Forgetting dy/dx = v + x dv/dx (dropping the v).
- Not substituting back v = y/x.

> **🧠 Mnemonic — homogeneous DE**
> **"y equals v-x, then v-plus-x-v-prime"**
> y = vx ⟹ dy/dx = v + x(dv/dx); then separate v and x.
> *Why it sticks:* the product rule for y = v·x gives both terms.

### 3.24 Linear differential equations

**Definition.** A first-order **linear DE** has the form dy/dx + P y = Q, where P and Q are functions of x only (or constants). The other standard form is dx/dy + P₁ x = Q₁, with P₁, Q₁ functions of y only.

**Rules**
1. **Integrating factor (IF)** = e^(∫P dx).
2. Solution: y · IF = ∫ (Q · IF) dx + C.
3. For dx/dy + P₁ x = Q₁: IF = e^(∫P₁ dy), solution x · IF = ∫ (Q₁ · IF) dy + C.
4. Note: e^(ln f(x)) = f(x); ∫ P dx constant is not needed for the IF.

**Worked example 1.** dy/dx + 2y = e⁻ˣ. P = 2, Q = e⁻ˣ. IF = e^(2x). y e^(2x) = ∫ e⁻ˣ e^(2x) dx = ∫ eˣ dx = eˣ + C. So y = e⁻ˣ + C e⁻²ˣ.

**Worked example 2.** x dy/dx + 2y = x² (x ≠ 0). Divide by x: dy/dx + (2/x) y = x. IF = e^(2 ln x) = x². y x² = ∫ x · x² dx = x⁴/4 + C ⟹ y = x²/4 + C/x².

**Worked example 3 (particular).** dy/dx + y cot x = 2x + x² cot x, y(π/2) = 0. IF = e^(∫ cot x dx) = sin x. y sin x = ∫ (2x + x² cot x) sin x dx = ∫ 2x sin x dx + ∫ x² cos x dx. Note d/dx (x² sin x) = 2x sin x + x² cos x. Hence y sin x = x² sin x + C. At x = π/2, y = 0: 0 = π²/4 + C ⟹ C = −π²/4. y = x² − π²/(4 sin x).

**Worked example 4 (in x).** y dx − (x + 2y²) dy = 0 ⟹ dx/dy − x/y = 2y. P₁ = −1/y, IF = e^(−ln y) = 1/y. x/y = ∫ 2y · (1/y) dy = 2y + C ⟹ x = 2y² + Cy.

**Common errors**
- Not first reducing to the standard form (coefficient of dy/dx must be 1).
- Dropping the integrating factor on the right side of the integral.
- Mis-evaluating e^(ln f).
- Forgetting the constant of integration.

> **🧠 Mnemonic — linear DE**
> **"IF y: Integrating Factor is e to the integral of P"**
> y' + Py = Q ⟹ IF = e^(∫P dx); y(IF) = ∫ Q(IF) dx + C
> *Why it sticks:* the IF is the multiplier that makes the left side the derivative of y·IF.

## Unit IV — Vectors and Three-Dimensional Geometry

*Weightage: 14 marks.* Vectors in 3D and the geometry of lines in space.

> ⚠️ Unverified — the NBSE table for this unit names lines (Cartesian and vector equation, coplanar and skew lines, shortest distance, angle between lines) but **not the plane**, the angle between planes, the distance of a point from a plane or the angle between a line and a plane (these appear in the NCERT chapter). It is unclear whether this is a deliberate exclusion or a drafting gap; the plane is therefore not covered here. Confirm with the Board.

### 4.1 Vectors and scalars

**Definition.** A **scalar** is a quantity with magnitude only (mass, length, time, speed, temperature). A **vector** has both magnitude and direction (displacement, velocity, force). A vector is drawn as a directed line segment AB with initial point A and terminal point B and written a (or AB with an arrow).

**Key facts**
1. The magnitude of a is written |a|; it is a non-negative scalar.
2. Equality of vectors needs same magnitude and same direction (not same position).
3. Vector algebra uses the unit vectors i, j, k along the x-, y-, z-axes.

**Worked example.** Classify: distance (scalar), displacement (vector), speed (scalar), velocity (vector), work (scalar, although computed from two vectors), torque (vector).

**Common errors**
- Treating a vector like a scalar and adding magnitudes directly.
- Calling "weight" and "mass" both scalar; weight (force) is a vector.

> **🧠 Mnemonic — scalar vs vector**
> **"Scalar = Size only, Vector = Value with Voyage (direction)"**
> *Why it sticks:* S for size, V for "direction of travel (voyage)".

### 4.2 Magnitude and direction

**Definition.** For a = x i + y j + z k, magnitude |a| = √(x² + y² + z²). The **unit vector** in the direction of a is â = a/|a|, with |â| = 1.

**Key facts**
1. Zero vector 0 has magnitude 0 and no definite direction.
2. A vector a has the **direction** of â; the vector −a has the same magnitude but opposite direction.
3. Vector AB with A(x₁, y₁, z₁), B(x₂, y₂, z₂) is (x₂ − x₁) i + (y₂ − y₁) j + (z₂ − z₁) k; |AB| = distance between A and B.
4. A vector of magnitude m in the direction of a is m â.

**Worked example 1.** a = 2i − 3j + 6k. |a| = √(4 + 9 + 36) = 7. Unit vector = (2i − 3j + 6k)/7.

**Worked example 2.** Find a vector of magnitude 10 in the direction of 3i + 4j. |3i + 4j| = 5, so vector = 10 (3i + 4j)/5 = 6i + 8j.

**Worked example 3.** A(1, 2, 3), B(4, 6, 15). AB = 3i + 4j + 12k, |AB| = √(9 + 16 + 144) = 13.

**Common errors**
- Subtracting terminal minus initial in the wrong order for AB.
- Forgetting to divide by |a| to get the unit vector.

> **🧠 Mnemonic — AB vector**
> **"Head minus Tail"**
> AB = (position of the head B) − (position of the tail A)
> *Why it sticks:* a head−tail subtraction is the standard order of the arrow's flight.

### 4.3 Direction cosines and direction ratios

**Definition.** If a vector (or directed line) makes angles α, β, γ with the positive x-, y-, z-axes, then **direction cosines (d.c.s)** are l = cos α, m = cos β, n = cos γ. Any three numbers a, b, c proportional to l, m, n are **direction ratios (d.r.s)**.

**Key facts**
1. l² + m² + n² = 1; sin²α + sin²β + sin²γ = 2.
2. For a vector r = x i + y j + z k, l = x/|r|, m = y/|r|, n = z/|r|; its unit vector is l i + m j + n k.
3. From d.r.s a, b, c: l = a/√(a² + b² + c²), m = b/√(…), n = c/√(…) (take ± for the two opposite directions).
4. For the line through (x₁, y₁, z₁) and (x₂, y₂, z₂): d.r.s are x₂ − x₁, y₂ − y₁, z₂ − z₁.
5. d.c.s of the axes: x-axis (1, 0, 0), y-axis (0, 1, 0), z-axis (0, 0, 1).
6. The d.c.s of a line are unique up to a sign; d.r.s are not unique (any multiple).

**Worked example 1.** d.r.s (2, −1, −2). √(4 + 1 + 4) = 3, so d.c.s = (2/3, −1/3, −2/3).

**Worked example 2.** Line through P(2, 3, 5) and Q(−1, 7, 17)? d.r.s = (−3, 4, 12); √(9 + 16 + 144) = 13; d.c.s = (−3/13, 4/13, 12/13).

**Worked example 3.** A vector has equal inclinations to the three axes: l = m = n and 3l² = 1 ⟹ l = ±1/√3; so d.c.s = (1/√3, 1/√3, 1/√3), with each angle cos⁻¹(1/√3) = 54.74° approx.

**Common errors**
- Writing d.c.s that do not satisfy l² + m² + n² = 1.
- Calling d.r.s "unique".
- Mixing the d.c.s of the opposite direction (all signs reverse).

> **🧠 Mnemonic — direction cosines identity**
> **"L-M-N squares sum to One"**
> l² + m² + n² = 1
> *Why it sticks:* the cosines are the components of a unit vector — LMN-squared is the unit length squared.

> **🧠 Mnemonic — d.r. vs d.c.**
> **"Ratios are Rough, Cosines are Calibrated"**
> d.r. — any proportional triple; d.c. — the normalised triple with l² + m² + n² = 1
> *Why it sticks:* the "c" in cosines stands for "calibrated" (divided by length).

### 4.4 Types of vectors

**Definition and facts**
1. **Zero (null) vector** 0: magnitude 0.
2. **Unit vector:** magnitude 1.
3. **Coinitial vectors:** same initial point.
4. **Collinear vectors:** parallel to the same line (a = λ b).
5. **Equal vectors:** same magnitude and direction.
6. **Negative of a vector:** −a has the same magnitude, opposite direction.
7. **Free vectors:** can be translated parallel to themselves.
8. **Position vector** of a point P(x, y, z) relative to the origin O: OP = x i + y j + z k.
9. **Coplanar vectors:** lie in the same plane (concept only; the scalar triple product test is excluded).
10. Two vectors a = a₁i + a₂j + a₃k and b = b₁i + b₂j + b₃k are parallel iff a₁/b₁ = a₂/b₂ = a₃/b₃.

**Worked example.** Are a = 2i − 4j + 6k and b = −i + 2j − 3k collinear? a/b ratios: 2/(−1) = −2, −4/2 = −2, 6/(−3) = −2. Yes: a = −2b, antiparallel and collinear.

**Common errors**
- Treating equal magnitude as equality of vectors (direction also needed).
- Forgetting that the zero vector is parallel to every vector.

> **🧠 Mnemonic — types of vectors**
> **"Zero, Unit, Coinitial, Collinear, Equal, Negative, Free"**
> Z — zero; U — unit; C — coinitial; C — collinear; E — equal; N — negative; F — free
> *Why it sticks:* recite "Zu-Cho-Chee-En-Fe" or as a list of seven; each takes its name from its property.

### 4.5 Position vector of a point

**Definition.** The **position vector** of a point P relative to the origin O is r = OP. If P is (x, y, z) then r = x i + y j + z k and |r| = √(x² + y² + z²).

**Key facts**
1. If A and B have position vectors a and b, then AB = b − a (head minus tail).
2. |AB| = |b − a| = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).
3. The position vector depends on the chosen origin; AB does not.

**Worked example.** A(1, 2, 3), B(4, 6, 8): AB = 3i + 4j + 5k and |AB| = √(9 + 16 + 25) = √50 = 5√2.

**Common errors**
- Subtracting in the wrong order (AB = b − a, not a − b).

> **🧠 Mnemonic — vector between two points**
> **"Head minus Tail"**
> AB = (position of B) − (position of A)
> *Why it sticks:* the arrow's head (B) comes first in the subtraction.

### 4.6 Negative of a vector

**Definition.** The **negative** of a vector a, written −a, has the **same magnitude** as a but the **opposite direction**. In components, −(a₁i + a₂j + a₃k) = −a₁i − a₂j − a₃k.

**Key facts**
1. |−a| = |a|; a + (−a) = 0; −a = (−1)a.
2. For points A and B, BA = −AB.
3. Subtraction of vectors is addition of the negative: a − b = a + (−b).
4. Two vectors a and b with b = −a are called negatives of each other; they are collinear (anti-parallel).

**Worked example.** If a = 2i − 3j + k then −a = −2i + 3j − k, |a| = |−a| = √14, and a + (−a) = 0.

**Common errors**
- Negating only one component.
- Thinking −a has a different magnitude.

> **🧠 Mnemonic — negative vector**
> **"Same Size, Opposite Way"**
> |−a| = |a|, direction reversed
> *Why it sticks:* turn the arrow around without changing its length.

### 4.7 Components of a vector

**Definition.** Any vector in three dimensions can be written as r = x i + y j + z k, where x i, y j, z k are the **component vectors** along the axes and x, y, z are the **scalar components** (the coordinates of the terminal point if r is a position vector).

**Key facts**
1. i = (1, 0, 0), j = (0, 1, 0), k = (0, 0, 1), mutually perpendicular unit vectors.
2. In terms of d.c.s: r = |r| (l i + m j + n k).
3. In two dimensions, r = x i + y j, with x = |r| cos θ, y = |r| sin θ for a vector making angle θ with the x-axis.
4. Resolving a vector means writing it as its components. Equality of vectors means equality of corresponding components.

**Worked example.** A force of 20 N acts at 30° to the x-axis in the xy-plane. Components: Fₓ = 20 cos 30° = 10√3 ≈ 17.32 N; F_y = 20 sin 30° = 10 N. F = 10√3 i + 10 j.

**Common errors**
- Mixing sine and cosine for the angle with the x-axis.
- Forgetting that components can be negative.

> **🧠 Mnemonic — component along the axis**
> **"Cos along, Sin across"**
> Component along the reference axis uses cos θ; the perpendicular component uses sin θ (with θ measured from that axis).
> *Why it sticks:* the "along" and "cos" both point sideways; "across" and "sin" both climb.

### 4.8 Addition of vectors

**Definition.** The **triangle law**: if two vectors are represented by two sides of a triangle in order (AB then BC), their sum is the third side AC taken in the opposite sense: AB + BC = AC. The **parallelogram law**: if two vectors are represented by adjacent sides OA and OB of a parallelogram, the sum is the diagonal OC. In components, (a₁i + a₂j + a₃k) + (b₁i + b₂j + b₃k) = (a₁ + b₁)i + (a₂ + b₂)j + (a₃ + b₃)k.

**Key facts**
1. a + b = b + a (commutative); (a + b) + c = a + (b + c) (associative); a + 0 = a; a + (−a) = 0.
2. Triangle inequality: |a + b| ≤ |a| + |b|.
3. Subtraction: a − b = a + (−b).
4. Closed polygon law: sum of vectors forming the sides of a closed polygon in order is 0.
5. For the parallelogram with a, b adjacent sides: diagonals are a + b and a − b (or b − a).
6. |a + b|² = |a|² + |b|² + 2|a||b| cos θ, θ the angle between them.

**Worked example 1.** a = i + 2j − 3k, b = 2i − j + k. a + b = 3i + j − 2k; |a + b| = √(9 + 1 + 4) = √14. a − b = −i + 3j − 4k.

**Worked example 2.** Show the triangle ABC with A(1, 1, 1), B(2, 3, 5), C(3, 5, 9) is degenerate. AB = i + 2j + 4k, BC = i + 2j + 4k = AB, so A, B, C are collinear (AB ∥ BC and share B).

**Common errors**
- Adding magnitudes instead of vectors.
- Wrong direction when subtracting vectors.

> **🧠 Mnemonic — head-to-tail**
> **"Head to Tail, Result from Start to Finish"**
> Place the tail of the second vector at the head of the first; the sum runs from the first tail to the last head.
> *Why it sticks:* like walking two legs of a journey; the displacement is the straight line from start to finish.

### 4.9 Multiplication of a vector by a scalar

**Definition.** For a scalar λ and vector a, λa has magnitude |λ||a| and direction the same as a if λ > 0, opposite if λ < 0. In components λ(a₁i + a₂j + a₃k) = λa₁ i + λa₂ j + λa₃ k.

**Key facts**
1. |λa| = |λ||a|; λ(a + b) = λa + λb; (λ + μ)a = λa + μa; λ(μa) = (λμ)a.
2. a ∥ b iff a = λb for some scalar λ.
3. Unit vector â = (1/|a|) a.
4. 0·a = 0; (−1)a = −a.

**Worked example.** a = i + j + k. 3a − 2(i − j) = 3i + 3j + 3k − 2i + 2j = i + 5j + 3k.

**Common errors**
- Multiplying only one component by λ.
- Forgetting that a negative scalar reverses direction.

> **🧠 Mnemonic — scalar multiple**
> **"Stretch and Stamp: |λ| stretches, sign stamps direction"**
> *Why it sticks:* magnitude is scaled by |λ|; a negative λ stamps the opposite direction.

### 4.10 Section formula

**Definition.** The **section formula** gives the position vector of the point R dividing the line segment joining A(a) and B(b) in a given ratio m : n, internally or externally.

**Rules (section formula)**
1. **Internal division** in ratio m : n: R = (m b + n a)/(m + n).
2. **External division** in ratio m : n: R = (m b − n a)/(m − n).
3. **Midpoint:** (a + b)/2.
4. In coordinates: R = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n), (m z₂ + n z₁)/(m + n)).
5. **Centroid** of a triangle with vertices a, b, c: (a + b + c)/3.

**Worked example 1.** Find the position vector of the point dividing the join of P(2i − j + k) and Q(−i + 3j + 4k)... internally in ratio 2 : 1. R = (2(−i + 3j + 4k) + 1(2i − j + k))/3 = (−2i + 6j + 8k + 2i − j + k)/3 = (5j + 9k)/3 = (5/3) j + 3k.

**Worked example 2 (external).** Same points, ratio 2 : 1 externally. R = (2Q − 1P)/(2 − 1) = 2(−i + 3j + 4k) − (2i − j + k) = −2i + 6j + 8k − 2i + j − k = −4i + 7j + 7k.

**Worked example 3.** Show that A(1, 2, 3), B(3, 4, 7), C(−3, −2, −5) are collinear and find the ratio in which B divides AC. AB = 2i + 2j + 4k; AC = −4i − 4j − 8k = −2 AB. So collinear. Let B divide AC in ratio m : n: B = (m C + n A)/(m + n). x: 3 = (−3m + n)/(m + n) ⟹ 3m + 3n = −3m + n ⟹ 6m = −2n ⟹ m : n = −1 : 3. Negative ratio means external: B divides AC externally in the ratio 1 : 3.

**Common errors**
- Swapping m and n in the formula (the weight m goes with the **far** point b).
- Using the internal formula for external division.

> **🧠 Mnemonic — section formula**
> **"Cross the Weights: m with b, n with a"**
> Internal: (m b + n a)/(m + n); external: (m b − n a)/(m − n)
> *Why it sticks:* the larger share m belongs to the point farther away — a point closer to A uses a larger weight on B.

### 4.11 Scalar (dot) product of vectors

**Definition.** The **scalar (dot) product** of a and b is a · b = |a||b| cos θ, 0 ≤ θ ≤ π, where θ is the angle between the vectors. In components, a · b = a₁b₁ + a₂b₂ + a₃b₃.

**Key facts**
1. The result is a scalar. a · b = b · a (commutative); a · (b + c) = a · b + a · c; (λa) · b = λ(a · b).
2. a · a = |a|²; i·i = j·j = k·k = 1; i·j = j·k = k·i = 0.
3. a ⊥ b iff a · b = 0 (for non-zero vectors).
4. cos θ = (a · b)/(|a||b|) = (a₁b₁ + a₂b₂ + a₃b₃)/(√(a₁² + a₂² + a₃²) √(b₁² + b₂² + b₃²)).
5. |a + b|² = |a|² + |b|² + 2 a · b.
6. Cauchy–Schwarz: |a · b| ≤ |a||b|.
7. Work done by a force F over displacement d: W = F · d.

**Worked example 1.** a = 2i + 3j − k, b = i − 2j + 4k. a · b = 2 − 6 − 4 = −8. |a| = √14, |b| = √21. cos θ = −8/√294 = −8/(7√6) ≈ −0.4666, so θ ≈ 117.8°.

**Worked example 2.** Find λ such that a = 2i + λj + k and b = i − 2j + 3k are perpendicular. a · b = 2 − 2λ + 3 = 0 ⟹ λ = 5/2.

**Worked example 3.** If |a| = 3, |b| = 4 and |a + b| = 5, find |a − b|. |a + b|² = 25 = 9 + 16 + 2a·b ⟹ a·b = 0. |a − b|² = 9 + 16 − 0 = 25. |a − b| = 5.

**Worked example 4 (work).** F = 3i + 2j − 4k moves a particle from (1, 2, 3) to (5, 4, 1). d = 4i + 2j − 2k. W = 12 + 4 + 8 = 24 units.

**Common errors**
- Treating a · b as a vector.
- Using cos θ without dividing by magnitudes.
- Writing a · b · c (undefined).

> **🧠 Mnemonic — dot vs cross**
> **"Dot gives a Digit (scalar), Cross gives a Contraption (vector)"**
> a · b → number; a × b → vector
> *Why it sticks:* D for dot, digit; C for cross, "carried direction" with the vector.

> **🧠 Mnemonic — dot product table**
> **"Same is 1, different is 0"**
> i·i = j·j = k·k = 1; i·j = j·k = k·i = 0
> *Why it sticks:* the dot product of a unit vector with itself is length squared (1); with a perpendicular one it is 0.

### 4.12 Projection of a vector on a line

**Definition.** The **projection** (scalar component) of a on b is (a · b)/|b| = a · b̂. The **projection vector** of a on b is [(a · b)/|b|²] b.

**Key facts**
1. Projection of a on b = |a| cos θ; it is negative if θ is obtuse.
2. Projection of a on the line with d.c.s l, m, n: a₁l + a₂m + a₃n.
3. Projection of a on b is different from projection of b on a: (a · b)/|a|.

**Worked example 1.** Projection of a = i + 3j + 7k on b = 7i − j + 8k: a · b = 7 − 3 + 56 = 60; |b| = √(49 + 1 + 64) = √114. Projection = 60/√114.

**Worked example 2.** Projection vector of a = 2i + j on b = i + j: a·b = 3, |b|² = 2; vector = (3/2)(i + j).

**Worked example 3.** Find the projection of AB on CD where A(1, 2, 3), B(4, 5, 6), C(0, 1, 0), D(0, 1, 2). AB = 3i + 3j + 3k, CD = 2k. Projection = (3·2)/2 = 3.

**Common errors**
- Dividing by |b|² instead of |b| for the scalar projection.
- Using the wrong vector in the denominator.

> **🧠 Mnemonic — projection**
> **"Dot, then Divide by the one you project ONTO"**
> Projection of a on b = (a · b) / |b|
> *Why it sticks:* the vector you project "on" is the one whose length you divide by.

### 4.13 Vector (cross) product of vectors

**Definition.** The **vector (cross) product** of a and b is a × b = |a||b| sin θ n̂, where θ is the angle between them and n̂ is the unit vector perpendicular to both such that a, b, n̂ form a right-handed system. In determinant form:
a × b = | i j k ; a₁ a₂ a₃ ; b₁ b₂ b₃ | = (a₂b₃ − a₃b₂) i − (a₁b₃ − a₃b₁) j + (a₁b₂ − a₂b₁) k.

**Key facts**
1. a × b = −(b × a) (anti-commutative); a × (b + c) = a × b + a × c; (λa) × b = λ(a × b).
2. a × a = 0; a ∥ b iff a × b = 0.
3. |a × b| = |a||b| sin θ; **area of the parallelogram** with adjacent sides a, b is |a × b|; **area of a triangle** is ½|a × b|; area of a parallelogram with diagonals d₁, d₂ is ½|d₁ × d₂|.
4. i × j = k, j × k = i, k × i = j; j × i = −k, k × j = −i, i × k = −j.
5. Lagrange identity: |a × b|² = |a|²|b|² − (a · b)².
6. Torque τ = r × F; angular momentum L = r × p.
7. A vector perpendicular to both a and b: a × b (unit vector: (a × b)/|a × b|).

**Worked example 1.** a = 2i + j + 3k, b = 3i − 2j + k. a × b = i(1·1 − 3·(−2)) − j(2·1 − 3·3) + k(2·(−2) − 1·3) = i(1 + 6) − j(2 − 9) + k(−4 − 3) = 7i + 7j − 7k. |a × b| = 7√3. Unit vector = (i + j − k)/√3.

**Worked example 2 (area of a triangle).** A(1, 1, 2), B(2, 3, 5), C(1, 5, 5). AB = i + 2j + 3k, AC = 0i + 4j + 3k. AB × AC = i(2·3 − 3·4) − j(1·3 − 3·0) + k(1·4 − 2·0) = −6i − 3j + 4k. Magnitude = √(36 + 9 + 16) = √61. Area = √61/2 square units.

**Worked example 3.** Find the angle between a and b if |a| = 3, |b| = 4, |a × b| = 6√3? sin θ = 6√3/12 = √3/2 ⟹ θ = 60° or 120°. (Use the dot product to resolve which.)

**Worked example 4.** Show that (a − b) × (a + b) = 2(a × b). Expand: a × a + a × b − b × a − b × b = 0 + a × b + a × b − 0 = 2(a × b).

**Common errors**
- Sign slip in the middle (j) term of the determinant.
- Assuming a × b = b × a.
- Using the cross product in a context asking for a scalar.
- Forgetting that a × b = 0 does not mean either vector is zero (they may be parallel).

> **🧠 Mnemonic — cyclic order of unit vectors**
> **"i-j-k, j-k-i, k-i-j are all plus; reverse is minus"**
> i × j = k; j × k = i; k × i = j
> *Why it sticks:* go clockwise around the circle i → j → k → i for a plus; anticlockwise for a minus (the right-hand rule).

> **🧠 Mnemonic — right-hand rule**
> **"Fingers from a to b, Thumb gives a × b"**
> Curl the fingers of the right hand from a towards b; the thumb points along a × b.
> *Why it sticks:* a physical gesture — also gives torque and magnetic force directions in physics.

> **🧠 Mnemonic — area facts**
> **"Parallelogram is the whole cross, Triangle is the half"**
> Area of parallelogram = |a × b|; triangle = ½|a × b|
> *Why it sticks:* a triangle is half a parallelogram.

### 4.14 Direction cosines and direction ratios of a line joining two points

**Definition.** For a directed line in space, the **direction cosines** l, m, n are the cosines of the angles it makes with the positive coordinate axes; the **direction ratios** are any numbers a, b, c proportional to l, m, n.

**Key facts**
1. l² + m² + n² = 1; l = a/√(a² + b² + c²), etc.
2. For the line joining P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): d.r.s = (x₂ − x₁, y₂ − y₁, z₂ − z₁); d.c.s = d.r.s/|PQ|.
3. Two lines with d.r.s (a₁, b₁, c₁) and (a₂, b₂, c₂): **parallel** iff a₁/a₂ = b₁/b₂ = c₁/c₂; **perpendicular** iff a₁a₂ + b₁b₂ + c₁c₂ = 0.
4. Projection of segment PQ on a line with d.c.s l, m, n: l(x₂ − x₁) + m(y₂ − y₁) + n(z₂ − z₁).

**Worked example 1.** A line has d.r.s (1, −2, 2) and another (2, 3, 2)? Check perpendicular: 2 − 6 + 4 = 0 ⟹ yes perpendicular.

**Worked example 2.** Direction cosines of the line through (−2, 4, −5) and (1, 2, 3): d.r.s = (3, −2, 8); length √(9 + 4 + 64) = √77; d.c.s = (3/√77, −2/√77, 8/√77).

**Common errors**
- Using d.r.s directly in l² + m² + n² = 1 without normalising.
- Confusing parallel (ratios equal) with perpendicular (dot product zero).

> **🧠 Mnemonic — parallel vs perpendicular lines**
> **"Parallel = Proportional; Perpendicular = Product-sum zero"**
> Parallel: a₁/a₂ = b₁/b₂ = c₁/c₂
> Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0
> *Why it sticks:* P for Parallel/Proportional, P for Perpendicular/Product-sum.

### 4.15 Cartesian and vector equation of a line

**Definition.** A line in space is determined by a point and a direction (or by two points).

**Rules**
1. **Vector form (point a, parallel to b):** r = a + λ b, λ ∈ R.
2. **Cartesian form (through (x₁, y₁, z₁), d.r.s (a, b, c)):** (x − x₁)/a = (y − y₁)/b = (z − z₁)/c. A zero denominator means that numerator is also zero (e.g. b = 0 gives y = y₁).
3. **Through two points (a and b position vectors):** r = a + λ(b − a); Cartesian: (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).
4. Conversion: from Cartesian to vector, read the point and d.r.s and write r = (x₁i + y₁j + z₁k) + λ(a i + b j + c k).
5. Equations of the coordinate axes: x-axis: r = λ i; y-axis: r = λ j; z-axis: r = λ k.
6. General point on a line: (x₁ + λa, y₁ + λb, z₁ + λc).

**Worked example 1.** Line through (5, 2, −4) parallel to 3i + 2j − 8k: vector r = (5i + 2j − 4k) + λ(3i + 2j − 8k); Cartesian: (x − 5)/3 = (y − 2)/2 = (z + 4)/(−8).

**Worked example 2.** Line through A(−1, 0, 2) and B(3, 4, 6): d.r.s = (4, 4, 4) ∼ (1, 1, 1). Cartesian: (x + 1)/4 = y/4 = (z − 2)/4, i.e. x + 1 = y = z − 2. Vector: r = (−i + 2k) + λ(i + j + k).

**Worked example 3.** Convert (x − 2)/3 = (y + 1)/(−2) = (z − 5)/6 to vector form and find d.c.s. Point (2, −1, 5); d.r.s (3, −2, 6); r = (2i − j + 5k) + λ(3i − 2j + 6k). |d.r.| = √(9 + 4 + 36) = 7; d.c.s (3/7, −2/7, 6/7).

**Worked example 4.** Does (1, 2, 3) lie on x/1 = (y − 1)/1 = (z − 2)/1? Test: x = 1, y − 1 = 1, z − 2 = 1: all equal 1 ✓. Yes it lies on the line.

**Common errors**
- Writing (x + x₁) instead of (x − x₁).
- Taking denominators from the point instead of the direction.
- Forgetting the parameter λ in vector form.

> **🧠 Mnemonic — equation of a line**
> **"Point plus Parameter times Pointer"**
> r = a (point) + λ (parameter) b (direction pointer)
> *Why it sticks:* three P's say exactly what the equation needs.

### 4.16 Coplanar lines

**Definition.** Two lines in space are **coplanar** if they lie in one plane. Two distinct coplanar lines are either parallel or intersecting; non-coplanar lines are skew (see 4.17).

**Key facts**
1. Lines r = a₁ + λb₁ and r = a₂ + μb₂ are coplanar iff (a₂ − a₁) · (b₁ × b₂) = 0.
2. In Cartesian form, with points (x₁, y₁, z₁), (x₂, y₂, z₂) and direction ratios (l₁, m₁, n₁), (l₂, m₂, n₂), the condition is det [[x₂ − x₁, y₂ − y₁, z₂ − z₁], [l₁, m₁, n₁], [l₂, m₂, n₂]] = 0.
3. If b₁ × b₂ = 0 the lines are parallel, hence coplanar.
4. If the lines are coplanar and not parallel they meet at exactly one point.

**Worked example 1.** Line 1 through (1, 2, 3) with direction (1, 2, 3); line 2 through (2, 4, 6) with direction (1, 0, 1). a₂ − a₁ = (1, 2, 3). b₁ × b₂ = i(2·1 − 3·0) − j(1·1 − 3·1) + k(1·0 − 2·1) = 2i + 2j − 2k. Dot product = 2 + 4 − 6 = 0. Coplanar, and they meet at (2, 4, 6).

**Worked example 2.** Find k so that (x − 1)/2 = (y − 2)/3 = (z − 3)/4 and (x − 2)/1 = (y − 3)/2 = (z − 4)/k are coplanar. a₂ − a₁ = (1, 1, 1); b₁ = (2, 3, 4), b₂ = (1, 2, k). b₁ × b₂ = (3k − 8)i − (2k − 4)j + (4 − 3)k. Dot with (1, 1, 1) = 3k − 8 − 2k + 4 + 1 = k − 3. Coplanar iff k − 3 = 0, i.e. k = 3.

**Common errors**
- Using the test and forgetting that parallel lines also give zero.
- Mixing up the direction ratios with the point coordinates when reading the Cartesian form.
- Sign errors in the cross product.

> **🧠 Mnemonic — coplanar test**
> **"Join the Points, Cross the Directions, Dot Zero"**
> Join the points — a₂ − a₁; Cross the directions — b₁ × b₂; Dot zero — (a₂ − a₁) · (b₁ × b₂) = 0
> *Why it sticks:* a vector joining the lines must be perpendicular to the normal b₁ × b₂ to lie in the same plane.

### 4.17 Skew lines

**Definition.** Two lines in space are **skew** if they are neither parallel nor intersecting; skew lines are non-coplanar.

**Key facts**
1. In a plane, any two lines either meet or are parallel; skew lines exist only in 3D.
2. Lines r = a₁ + λb₁ and r = a₂ + μb₂ are skew iff they are non-parallel (b₁ × b₂ ≠ 0) and (a₂ − a₁) · (b₁ × b₂) ≠ 0.
3. They intersect iff (a₂ − a₁) · (b₁ × b₂) = 0 with b₁ × b₂ ≠ 0 (coplanar and not parallel).
4. To test by equations: equate coordinates of a general point on each line and solve; if the system is inconsistent and lines are not parallel, they are skew.

**Worked example 1.** Lines (x − 1)/2 = (y − 2)/3 = (z − 3)/4 and (x − 2)/3 = (y − 3)/4 = (z − 4)/5. Points: a₁ = (1, 2, 3), a₂ = (2, 3, 4); directions b₁ = (2, 3, 4), b₂ = (3, 4, 5). b₁ × b₂ = i(15 − 16) − j(10 − 12) + k(8 − 9) = −i + 2j − k. a₂ − a₁ = (1, 1, 1). (a₂ − a₁) · (b₁ × b₂) = −1 + 2 − 1 = 0. Coplanar, non-parallel: the lines intersect (not skew).

**Worked example 2.** Lines r = (i + j) + λ(2i − j + k) and r = (2i + j − k) + μ(3i − 5j + 2k). b₁ × b₂ = i(−2 + 5) − j(4 − 3) + k(−10 + 3) = 3i − j − 7k. a₂ − a₁ = i − k. Dot = 3 + 0 + 7 = 10 ≠ 0. Hence skew.

**Common errors**
- Calling two non-parallel lines "skew" without verifying they do not meet.
- Forgetting that parallel lines are not skew.

> **🧠 Mnemonic — three cases for two lines in space**
> **"Parallel, Pierce, or Pass-by"**
> Parallel — same direction; Pierce — intersect at a point; Pass-by — skew (miss each other without being parallel)
> *Why it sticks:* an aircraft analogy: two flight paths either run side by side, cross at a point, or pass at different heights.

### 4.18 Shortest distance between two lines

**Definition.** The **shortest distance** between two lines is the length of the segment perpendicular to both (the common perpendicular). For intersecting lines it is 0; for parallel lines it is the perpendicular distance between them.

**Rules**
1. **Skew lines** r = a₁ + λb₁ and r = a₂ + μb₂: d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|.
2. **Cartesian** (x − x₁)/a₁ = (y − y₁)/b₁ = (z − z₁)/c₁ and (x − x₂)/a₂ = (y − y₂)/b₂ = (z − z₂)/c₂: d = |det [[x₂ − x₁, y₂ − y₁, z₂ − z₁], [a₁, b₁, c₁], [a₂, b₂, c₂]]| / √[(b₁c₂ − b₂c₁)² + (c₁a₂ − c₂a₁)² + (a₁b₂ − a₂b₁)²].
3. **Parallel lines** r = a₁ + λb and r = a₂ + μb: d = |b × (a₂ − a₁)| / |b|.

**Worked example 1 (skew).** From 4.14 Example 2: b₁ × b₂ = 3i − j − 7k, |b₁ × b₂| = √(9 + 1 + 49) = √59; (b₁ × b₂) · (a₂ − a₁) = 10. d = 10/√59.

**Worked example 2 (NCERT-type).** Lines r = (i + 2j + 3k) + λ(i − 3j + 2k) and r = (4i + 5j + 6k) + μ(2i + 3j + k). b₁ × b₂ = i(−3·1 − 2·3) − j(1·1 − 2·2) + k(1·3 − (−3)·2) = i(−9) − j(−3) + k(9) = −9i + 3j + 9k. |b₁ × b₂| = √(81 + 9 + 81) = √171 = 3√19. a₂ − a₁ = 3i + 3j + 3k. Dot = −27 + 9 + 27 = 9. d = 9/(3√19) = 3/√19.

**Worked example 3 (parallel).** Lines r = (i + 2j + 3k) + λ(i − j + k) and r = (2i − j − k) + μ(2i − 2j + 2k). Directions are proportional (b₂ = 2b₁). Take b = i − j + k, a₂ − a₁ = i − 3j − 4k. b × (a₂ − a₁) = i((−1)(−4) − 1(−3)) − j(1(−4) − 1·1) + k(1(−3) − (−1)(1)) = i(4 + 3) − j(−5) + k(−2) = 7i + 5j − 2k. Magnitude √(49 + 25 + 4) = √78; |b| = √3. d = √78/√3 = √26.

**Common errors**
- Applying the skew formula to parallel lines (b₁ × b₂ = 0 gives 0 in the denominator).
- Using the cross product of the position vectors rather than the direction vectors.
- Forgetting the modulus in the numerator.

> **🧠 Mnemonic — skew distance**
> **"Triple Over Cross"**
> d = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|
> Numerator: triple (dot of gap vector with the cross); denominator: length of the cross.
> *Why it sticks:* the gap is projected onto the direction perpendicular to both lines — dot over cross-length.

> **🧠 Mnemonic — parallel-lines distance**
> **"b cross Gap, over b"**
> d = |b × (a₂ − a₁)| / |b|
> *Why it sticks:* the "area of the parallelogram divided by the base" idea.

### 4.19 Angle between two lines

**Definition.** The angle θ between two lines is the angle between their direction vectors (or the acute angle between them).

**Rules**
1. **Vector form** r = a₁ + λb₁, r = a₂ + μb₂: cos θ = |b₁ · b₂| / (|b₁||b₂|).
2. **Cartesian (d.r.s a₁, b₁, c₁ and a₂, b₂, c₂):** cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²)).
3. In terms of d.c.s: cos θ = |l₁l₂ + m₁m₂ + n₁n₂|.
4. sin θ = |b₁ × b₂| / (|b₁||b₂|) and tan θ = |b₁ × b₂| / |b₁ · b₂|.
5. Lines are perpendicular iff b₁ · b₂ = 0; parallel iff b₁ × b₂ = 0.

*Out of scope:* the angle between a line and a plane is not named in the NBSE table (see the unverified flag at the start of this unit).

**Worked example 1.** Lines with d.r.s (2, 5, −3) and (−1, 8, 4). Dot = −2 + 40 − 12 = 26. |b₁| = √(4 + 25 + 9) = √38; |b₂| = √(1 + 64 + 16) = 9. cos θ = 26/(9√38) ≈ 26/55.48 ≈ 0.4686, θ ≈ 62.0°.

**Worked example 2.** r = 3i + 2j − 4k + λ(i + 2j + 2k) and r = 5i − 2j + μ(3i + 2j + 6k). b₁ · b₂ = 3 + 4 + 12 = 19; |b₁| = 3; |b₂| = 7. cos θ = 19/21, θ = cos⁻¹(19/21).

**Worked example 3.** Find k such that the lines with d.r.s (1, 2, k) and (k, 1, 1)... perpendicular: k + 2 + k = 0 ⟹ k = −1.

**Common errors**
- Forgetting the modulus (cos θ negative gives the obtuse angle; the angle between lines is taken acute).
- Using position-vector parts (a) rather than direction vectors (b).
- Making the lines' equations unnormalised before reading d.r.s (e.g. (x − 1)/(−2) = (2 − y)/3 means d.r.s (−2, −3, ·)).

> **🧠 Mnemonic — angle between lines**
> **"Dot over Lengths, take Absolute"**
> cos θ = |b₁ · b₂| / (|b₁||b₂|)
> *Why it sticks:* identical to the vector angle formula, plus a modulus to keep it acute.

> **🧠 Mnemonic — reading d.r.s from a Cartesian equation**
> **"Denominators are Directions"**
> In (x − x₁)/a = (y − y₁)/b = (z − z₁)/c, the denominators a, b, c are the d.r.s; the numerators give the point.
> *Why it sticks:* D for Denominator and Direction.

## Unit V — Linear Programming

*Weightage: 6 marks.* Graphical method in two variables; **up to three non-trivial constraints**.

### 5.1 Introduction and related terminology — constraints, objective function, optimisation

**Definition.** A **linear programming problem (LPP)** is one that seeks to **optimise** (maximise or minimise) a linear function Z = ax + by, called the **objective function**, subject to a set of linear inequalities called **constraints**, which include the **non-negativity restrictions** x ≥ 0, y ≥ 0. The variables x, y are the **decision variables**.

**Key facts**
1. Objective function and all constraints must be linear in the decision variables.
2. Typical applications: manufacturing (maximise profit under limits on labour/machine time), diet (minimise cost subject to nutrient requirements), transport, investment.
3. **Optimisation** means finding the maximum or minimum value of Z over the allowed values.
4. **Formulation steps:** (i) identify decision variables; (ii) write the objective function; (iii) translate every limitation into an inequality; (iv) add x, y ≥ 0.
5. A "≤" constraint often represents a resource limit; "≥" represents a minimum requirement.

**Worked example (formulation).** A furniture maker makes tables (profit ₹300 each) and chairs (profit ₹100 each). A table needs 3 hours of carpentry and 1 hour of finishing; a chair needs 1 hour of carpentry and 1 hour of finishing. Available: 60 carpentry hours, 30 finishing hours. Let x tables, y chairs. Maximise Z = 300x + 100y subject to 3x + y ≤ 60, x + y ≤ 30, x ≥ 0, y ≥ 0.

**Common errors**
- Writing a non-linear objective (like xy).
- Forgetting non-negativity constraints.
- Flipping the direction of an inequality while translating the words.

> **🧠 Mnemonic — parts of an LPP**
> **"D-O-C: Decision variables, Objective, Constraints"**
> D — decision variables (x, y)
> O — objective function Z (max or min)
> C — constraints (including x, y ≥ 0)
> *Why it sticks:* every LPP needs its "doc" prepared before it can be treated.

### 5.2 Graphical method of solution for problems in two variables

**Definition.** The **graphical method** solves a two-variable LPP by plotting the constraints, identifying the common region, and evaluating Z at the corners of that region.

**Rules**
1. Replace each inequality by an equation, draw the line; choose the half-plane by testing a point (usually the origin, if not on the line).
2. The **feasible region** is the intersection of all half-planes (it is convex).
3. **Corner point theorem:** if the feasible region is bounded, the objective function attains both a maximum and a minimum, each at a corner point (vertex).
4. If the feasible region is **unbounded**: a maximum or minimum may or may not exist. For a maximum (minimum) value M (m) found at corners, draw the open half-plane ax + by > M (ax + by < m); if it has **no point** in common with the feasible region, M (m) is the maximum (minimum); otherwise Z has no maximum (minimum).
5. If two adjacent corners give the same optimum, every point on the segment joining them is optimal (**multiple optimal solutions**).

**Worked example 1 (maximise, bounded).** Maximise Z = 5x + 3y subject to 3x + 5y ≤ 15, 5x + 2y ≤ 10, x, y ≥ 0. Corner points: O(0, 0); on x-axis, 5x = 10 ⟹ (2, 0); on y-axis, 5y = 15 ⟹ (0, 3); intersection of the two lines: 3x + 5y = 15 and 5x + 2y = 10. From the second y = (10 − 5x)/2; substitute: 3x + 5(10 − 5x)/2 = 15 ⟹ 6x + 50 − 25x = 30 ⟹ x = 20/19, y = (10 − 100/19)/2 = 45/19. Z values: O: 0; (2, 0): 10; (0, 3): 9; (20/19, 45/19): (100 + 135)/19 = 235/19 ≈ 12.37. Maximum Z = 235/19 at (20/19, 45/19).

**Worked example 2 (minimise).** Minimise Z = 200x + 500y subject to x + 2y ≥ 10, 3x + 4y ≤ 24, x, y ≥ 0. Intersection of x + 2y = 10 and 3x + 4y = 24: x = 10 − 2y ⟹ 30 − 6y + 4y = 24 ⟹ y = 3, x = 4. The feasible region has corners (0, 5), (0, 6), (4, 3). Z(0, 5) = 2500; Z(0, 6) = 3000; Z(4, 3) = 800 + 1500 = 2300. Minimum Z = 2300 at (4, 3).

**Worked example 3 (unbounded).** Minimise Z = 2x + 3y subject to x + y ≥ 4, x + 3y ≥ 6, x, y ≥ 0. Corners: (0, 4), (3, 1) [from x + y = 4 and x + 3y = 6], (6, 0). Z: 12, 9, 12. Smallest value 9 at (3, 1). Check the open half-plane 2x + 3y < 9: since 2x + 3y = 1.5(x + y) + 0.5(x + 3y) ≥ 1.5(4) + 0.5(6) = 9 on the feasible region, no feasible point satisfies it. So minimum = 9. (No maximum exists since the region extends indefinitely and Z grows.)

**Worked example 4 (multiple optima).** Maximise Z = 2x + 4y with x + 2y ≤ 10, 3x + y ≤ 15, x, y ≥ 0. Corners: (0, 0), (5, 0), (0, 5), and intersection x + 2y = 10, 3x + y = 15: y = 15 − 3x ⟹ x + 30 − 6x = 10 ⟹ x = 4, y = 3. Z: 0, 10, 20, 8 + 12 = 20. The maximum 20 occurs at (0, 5) and (4, 3) and at every point of the segment joining them.

**Common errors**
- Evaluating Z at points that are not corners or outside the feasible region.
- Using the corner point test on an unbounded region without the open half-plane check.
- Shading the wrong side of an inequality.
- Calculation slips in the intersection point.

> **🧠 Mnemonic — graphical method**
> **"F-G-C-E: Formulate, Graph, Corners, Evaluate"**
> F — formulate the LPP
> G — graph the constraints and shade the feasible region
> C — find all Corner points
> E — Evaluate Z at each and choose max/min
> *Why it sticks:* four verbs in the order of work.

> **🧠 Mnemonic — corner point theorem**
> **"Optima Hide in the Corners"**
> For a bounded region, max and min of a linear Z are at vertices; on a flat edge of equal value, all points tie.
> *Why it sticks:* a linear function cannot peak inside a flat region; it climbs until it hits an edge or corner.

### 5.3 Feasible and infeasible regions (bounded and unbounded)

**Definition.** The **feasible region** is the set of all points satisfying all constraints (including x, y ≥ 0). If no point satisfies all constraints the region is empty and the problem is **infeasible**. A feasible region is **bounded** if it can be enclosed in a circle; otherwise it is **unbounded**.

**Key facts**
1. Feasible regions of LPPs are convex polygons (or unbounded convex regions).
2. Constraints of "≤ type" with positive coefficients usually give bounded regions; "≥ type" constraints give unbounded ones.
3. A bounded region always has an optimum (both max and min); an unbounded one may not.
4. Infeasible example: x + y ≤ 2 and x + y ≥ 5 have no common points.

**Worked example.** Region defined by x + y ≤ 4, x ≥ 0, y ≥ 0 is the triangle with vertices (0, 0), (4, 0), (0, 4): bounded. Region defined by x + y ≥ 4, x, y ≥ 0 is unbounded (extends to infinity).

**Common errors**
- Treating an empty feasible region as "zero" optimum.
- Believing every LPP has a solution.

> **🧠 Mnemonic — bounded or unbounded**
> **"Less-than Locks, Greater-than Goes"**
> ≤ constraints enclose (lock) the region; ≥ constraints let it extend (go) to infinity.
> *Why it sticks:* ≤ puts a ceiling; ≥ gives only a floor.

### 5.4 Feasible and infeasible solutions

**Definition.** A **feasible solution** is any point (x, y) satisfying all constraints and the non-negativity restrictions. A point that violates at least one constraint is an **infeasible solution**.

**Key facts**
1. Feasible solutions are the points of the feasible region (boundary included for ≤ and ≥ constraints).
2. A feasible solution is not necessarily optimal.
3. Testing a point: substitute into every inequality.

**Worked example.** Constraints: x + y ≤ 6, 2x + y ≥ 4, x, y ≥ 0. Point (1, 2): 3 ≤ 6 ✓; 4 ≥ 4 ✓; non-negative ✓ ⟹ feasible. Point (0, 1): 1 ≤ 6 ✓; 1 ≥ 4 ✗ ⟹ infeasible. Point (5, 5): 10 ≤ 6 ✗ ⟹ infeasible.

**Common errors**
- Skipping x, y ≥ 0 when testing.
- Treating boundary points as infeasible for non-strict inequalities.

> **🧠 Mnemonic — checking a solution**
> **"Test every Rule, Include the Axes"**
> Substitute the point into each constraint and both non-negativity conditions; one failure makes it infeasible.
> *Why it sticks:* a single broken rule disqualifies the candidate.

### 5.5 Optimal feasible solutions (up to three non-trivial constraints)

**Definition.** An **optimal feasible solution** is a feasible solution at which the objective function attains its maximum (or minimum) value over the feasible region. Non-trivial constraints are those other than x ≥ 0, y ≥ 0; the syllabus limits problems to **at most three** such constraints.

**Key facts**
1. For three constraints, the feasible polygon can have up to five or six vertices; find every intersection of consecutive boundary lines and check feasibility of each against all constraints.
2. Verify each candidate vertex by substituting into all constraints.
3. State the answer as "maximum (minimum) value of Z is … at (x, y)".

**Worked example (three constraints).** Maximise Z = 3x + 2y subject to x + y ≤ 8, 2x + y ≤ 12, x + 3y ≤ 18, x, y ≥ 0. Boundary intercepts: x + y = 8 meets the axes at (8, 0), (0, 8); 2x + y = 12 at (6, 0), (0, 12); x + 3y = 18 at (18, 0), (0, 6). Intersections of consecutive lines: 2x + y = 12 with x + y = 8 gives x = 4, y = 4; x + y = 8 with x + 3y = 18 gives 2y = 10, y = 5, x = 3. Check feasibility: (4, 4): 8 ≤ 8, 12 ≤ 12, 16 ≤ 18 ✓; (3, 5): 8 ≤ 8, 11 ≤ 12, 18 ≤ 18 ✓; (6, 0): 6 ≤ 8, 12 ≤ 12, 6 ≤ 18 ✓; (0, 6): 6 ≤ 8, 6 ≤ 12, 18 ≤ 18 ✓. Vertices of the feasible region: (0, 0), (6, 0), (4, 4), (3, 5), (0, 6). Z = 3x + 2y: 0, 18, 20, 19, 12. Maximum Z = 20 at (4, 4).

**Common errors**
- Missing a vertex when three lines are involved.
- Accepting an intersection point that violates the third constraint.

> **🧠 Mnemonic — final answer discipline**
> **"Max/Min value AND where"**
> Always report the optimal value and the point at which it occurs.
> *Why it sticks:* the question has two parts — the value and the location.

## Unit VI — Probability

*Weightage: 8 marks.* The syllabus lists: multiplication theorem, conditional probability, independent events, total probability, Bayes' theorem, random variable and its probability distribution, mean and variance.

### 6.1 Multiplication theorem on probability

**Definition.** For events E and F of a sample space with P(E) ≠ 0 and P(F) ≠ 0: P(E ∩ F) = P(E) · P(F | E) = P(F) · P(E | F). For three events: P(E ∩ F ∩ G) = P(E) P(F | E) P(G | E ∩ F).

**Key facts**
1. It is the rearranged conditional probability formula.
2. For sampling **without replacement** the conditional probabilities change after each draw; with replacement they do not.
3. Tree diagrams multiply along branches.

**Worked example 1.** Two cards are drawn without replacement from a deck. Probability both are aces: P = (4/52)(3/51) = 12/2652 = 1/221.

**Worked example 2.** An urn has 10 black and 5 white balls. Two balls drawn one after another without replacement. Probability both black: (10/15)(9/14) = 90/210 = 3/7.

**Worked example 3.** Three cards drawn without replacement: all hearts. (13/52)(12/51)(11/50) = 1716/132600 = 11/850.

**Common errors**
- Using 4/52 twice for a without-replacement draw.
- Adding probabilities along a branch instead of multiplying.

> **🧠 Mnemonic — multiplication rule**
> **"AND means Multiply, the second one is Conditional"**
> P(E and F) = P(E) × P(F given E)
> *Why it sticks:* "and" signals multiplication; the second probability is adjusted because the first event has happened.

### 6.2 Conditional probability

**Definition.** The **conditional probability** of event E given that event F has occurred (P(F) ≠ 0) is P(E | F) = P(E ∩ F)/P(F).

**Key facts**
1. 0 ≤ P(E | F) ≤ 1; P(S | F) = P(F | F) = 1.
2. P(E′ | F) = 1 − P(E | F).
3. P((E ∪ G) | F) = P(E | F) + P(G | F) − P((E ∩ G) | F).
4. In a sample space with equally likely outcomes: P(E | F) = n(E ∩ F)/n(F).
5. Conditioning shrinks the sample space to F.

**Worked example 1.** Two fair dice are thrown. Find the probability that the first die shows 3 given that the sum is 8. Let E = {first die shows 3}, F = {sum is 8}. F = {(2,6), (3,5), (4,4), (5,3), (6,2)}, n(F) = 5. E ∩ F = {(3,5)}, so P(E | F) = 1/5.

**Worked example 2.** A family has two children. Given at least one is a boy, probability both are boys. S = {BB, BG, GB, GG}. F = {BB, BG, GB}, E = {BB}. P(E | F) = (1/4)/(3/4) = 1/3.

**Worked example 3.** P(A) = 0.6, P(B) = 0.3, P(A ∩ B) = 0.2. P(A | B) = 0.2/0.3 = 2/3; P(B | A) = 0.2/0.6 = 1/3.

**Common errors**
- Dividing by P(E) instead of P(F), the given event.
- Treating P(E | F) = P(F | E).
- Using the original sample space size in the denominator.

> **🧠 Mnemonic — conditional probability**
> **"Both over Given"**
> P(E | F) = P(E ∩ F) / P(F)
> *Why it sticks:* the "given" event goes at the bottom, where the new sample space is counted.

### 6.3 Independent events

**Definition.** Events E and F are **independent** if the occurrence of one does not affect the probability of the other: P(E ∩ F) = P(E) P(F). Equivalent: P(E | F) = P(E) when P(F) ≠ 0. Three events A, B, C are **mutually independent** if they are pairwise independent and P(A ∩ B ∩ C) = P(A)P(B)P(C).

**Key facts**
1. If E and F are independent, so are E and F′, E′ and F, E′ and F′.
2. Independent is **not** the same as mutually exclusive: mutually exclusive events with positive probabilities are dependent (P(E ∩ F) = 0 ≠ P(E)P(F)).
3. Sampling with replacement gives independent trials.
4. P(at least one of independent E, F) = 1 − P(E′)P(F′).

**Worked example 1.** A coin is tossed and a die is thrown. E = head, F = even number. P(E) = 1/2, P(F) = 1/2, P(E ∩ F) = 1/4 = P(E)P(F). Independent.

**Worked example 2.** If P(A) = 1/2, P(B) = 1/3 and P(A ∩ B) = 1/6, then P(A)P(B) = 1/6 = P(A ∩ B): independent. If instead P(A) = 1/2, P(B) = 7/12 and P(A ∩ B) = 1/4, then P(A)P(B) = 7/24 ≠ 1/4: dependent.

**Worked example 3.** Two independent events with P(A) = 0.3 and P(B) = 0.6. P(A ∩ B) = 0.18. P(A ∪ B) = 0.3 + 0.6 − 0.18 = 0.72. P(neither) = (0.7)(0.4) = 0.28 = 1 − 0.72 ✓.

**Worked example 4.** A can hit a target with probability 3/5, B with 2/3, independently. Probability that the target is hit by at least one: 1 − (2/5)(1/3) = 1 − 2/15 = 13/15. Hit by exactly one: (3/5)(1/3) + (2/5)(2/3) = 3/15 + 4/15 = 7/15.

**Common errors**
- Equating independence with mutual exclusivity.
- Checking only P(E ∩ F) ≈ P(E)P(F) by rounding.
- Assuming independence without being told.

> **🧠 Mnemonic — independence**
> **"Independent = Product"**
> P(E ∩ F) = P(E) P(F)
> *Why it sticks:* the product rule holds only when the events do not influence each other.

> **🧠 Mnemonic — independent vs mutually exclusive**
> **"Exclusive Excludes, Independent Ignores"**
> Mutually exclusive: cannot both happen (P(E ∩ F) = 0). Independent: one does not influence the other (P(E ∩ F) = P(E)P(F)).
> *Why it sticks:* two different verbs for two different ideas.

### 6.4 Total probability

**Definition.** Let E₁, E₂, …, Eₙ be a **partition** of the sample space S (mutually exclusive, exhaustive, each with positive probability) and A any event. Then **P(A) = Σ P(Eᵢ) P(A | Eᵢ)**.

**Key facts**
1. Proof: A = (A ∩ E₁) ∪ … ∪ (A ∩ Eₙ), which are disjoint; apply the multiplication theorem.
2. Practical form: "first stage" (which urn/machine/path) × "second stage" (the outcome given the first).
3. For two events: P(A) = P(E)P(A | E) + P(E′)P(A | E′).
4. Sum of the Eᵢ probabilities must be 1.

**Worked example 1.** Urn I has 3 white and 4 black balls; urn II has 5 white and 6 black. One urn is selected at random and a ball is drawn. P(white) = (1/2)(3/7) + (1/2)(5/11) = 3/14 + 5/22 = (33 + 35)/154 = 68/154 = 34/77.

**Worked example 2.** Three machines produce 50%, 30%, 20% of a factory's items with defect rates 1%, 2%, 3%. P(defective) = 0.5(0.01) + 0.3(0.02) + 0.2(0.03) = 0.005 + 0.006 + 0.006 = 0.017.

**Common errors**
- Forgetting to weight by the probability of each partition cell.
- Using a partition that is not exhaustive.

> **🧠 Mnemonic — total probability**
> **"Branch-weights: Chance of Path × Chance on Path, then Add"**
> P(A) = Σ P(Eᵢ) · P(A | Eᵢ)
> *Why it sticks:* in a tree, multiply along each branch to A, then add all branches ending at A.

### 6.5 Bayes' theorem

**Definition.** If E₁, …, Eₙ form a partition of S with positive probabilities and A is an event with P(A) > 0, then
**P(Eᵢ | A) = P(Eᵢ) P(A | Eᵢ) / Σⱼ P(Eⱼ) P(A | Eⱼ).**
P(Eᵢ) are **prior** probabilities, P(A | Eᵢ) **likelihoods**, P(Eᵢ | A) **posterior** probabilities.

**Key facts**
1. It is the conditional-probability formula combined with total probability: P(Eᵢ | A) = P(Eᵢ ∩ A)/P(A).
2. It reverses the direction of conditioning: from P(A | E) to P(E | A).
3. The posterior probabilities of all Eᵢ sum to 1.
4. Standard applications: defective items, medical tests, urn problems, bags of coins.

**Worked example 1.** From Example 1 of 6.4, given that a white ball was drawn, probability it came from urn I: P(I | W) = (1/2)(3/7) / (34/77) = (3/14)/(34/77) = (3/14)(77/34) = 231/476 = 33/68.

**Worked example 2 (machines).** In 6.4 Example 2, an item is found defective; probability it came from machine 1: 0.005/0.017 = 5/17.

**Worked example 3 (medical test).** 1% of people have a disease. A test is positive for 99% of those with the disease and 5% of those without. P(disease | positive) = (0.01 × 0.99)/(0.01 × 0.99 + 0.99 × 0.05) = 0.0099/(0.0099 + 0.0495) = 0.0099/0.0594 = 1/6 ≈ 0.167.

**Worked example 4.** A bag has an unbiased coin and a two-headed coin; one is chosen at random and tossed; it shows head. P(two-headed | head) = (1/2)(1)/[(1/2)(1) + (1/2)(1/2)] = (1/2)/(3/4) = 2/3.

**Common errors**
- Confusing P(A | E) with P(E | A).
- Forgetting the denominator is the total probability (not just one branch).
- Using Bayes' theorem on a non-exhaustive set of causes.

> **🧠 Mnemonic — Bayes' theorem**
> **"Posterior = Prior × Likelihood ÷ Evidence"**
> P(E | A) = P(E) P(A | E) / P(A)
> *Why it sticks:* a reading in words that exactly names each factor.

> **🧠 Mnemonic — steps in a Bayes problem**
> **"List causes, Weight them, Find total, Take the fraction"**
> L — list the causes Eᵢ and their priors
> W — write the likelihoods P(A | Eᵢ)
> F — find the total P(A)
> T — take the required branch ÷ total
> *Why it sticks:* a drill so that the total in the denominator is never forgotten.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function whose domain is the sample space of a random experiment. Its **probability distribution** is the list of values x₁, x₂, …, xₙ together with their probabilities p₁, p₂, …, pₙ, where P(X = xᵢ) = pᵢ.

**Key facts**
1. Conditions for a probability distribution: pᵢ ≥ 0 for each i and Σ pᵢ = 1.
2. Examples: number of heads in 3 tosses; sum of numbers on two dice; number of aces in a draw of cards.
3. Discrete random variables take countable values.
4. The table of values and probabilities is the standard presentation.

*Out of scope:* the binomial distribution is not in the NBSE syllabus list; variance is treated in 6.8.

**Worked example 1.** Two fair coins are tossed; X = number of heads. Outcomes: HH, HT, TH, TT. P(X = 0) = 1/4, P(X = 1) = 2/4 = 1/2, P(X = 2) = 1/4. Sum = 1 ✓.

**Worked example 2.** Two balls are drawn without replacement from a bag of 4 red and 3 white; X = number of red balls. Total pairs: C(7, 2) = 21. P(X = 0) = C(3, 2)/21 = 3/21 = 1/7; P(X = 1) = (4 × 3)/21 = 12/21 = 4/7; P(X = 2) = C(4, 2)/21 = 6/21 = 2/7. Sum = (1 + 4 + 2)/7 = 1 ✓.

**Worked example 3 (finding k).** X takes values 0, 1, 2, 3 with P(X = x) = k(x + 1). Σ = k(1 + 2 + 3 + 4) = 10k = 1 ⟹ k = 1/10. Distribution: 0.1, 0.2, 0.3, 0.4.

**Worked example 4.** A die is thrown; X is 1 if the number is prime and 0 otherwise. Prime numbers on a die: 2, 3, 5 (3 outcomes). P(X = 1) = 1/2, P(X = 0) = 1/2.

**Common errors**
- Writing a distribution whose probabilities do not sum to 1.
- Omitting a value of X that has probability zero or missing impossible gaps.
- Treating X as an event rather than a number.

> **🧠 Mnemonic — valid distribution**
> **"Non-negative and Sum to One: N-S-O"**
> N — each pᵢ ≥ 0
> S — Σpᵢ
> O — equals 1
> *Why it sticks:* the check list is a short acronym you can tick before tabulating.

### 6.7 Mean of a random variable

**Definition.** The **mean (expected value)** of a random variable X with distribution (xᵢ, pᵢ) is μ = E(X) = Σ xᵢ pᵢ.

**Key facts**
1. It is a weighted average of the values of X with the probabilities as weights.
2. E(X) need not be a possible value of X.
3. E(aX + b) = a E(X) + b.
4. E(X) is a measure of the long-run average outcome.
5. Practical: expected profit or loss in a game; a game is **fair** if E(gain) = 0.

*Variance and standard deviation follow in 6.8.

**Worked example 1.** From 6.6 Example 1: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1.

**Worked example 2.** Roll a fair die; X = number shown. E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3.5.

**Worked example 3.** From 6.6 Example 2: E(X) = 0(1/7) + 1(4/7) + 2(2/7) = 4/7 + 4/7 = 8/7.

**Worked example 4 (game).** A player pays ₹5 to toss two coins and receives ₹10 for two heads, ₹4 for one head, nothing for no heads. Net gain G = 5 (HH), −1 (one head), −5 (no head). E(G) = 5(1/4) + (−1)(1/2) + (−5)(1/4) = 1.25 − 0.5 − 1.25 = −0.5. The game favours the organiser by ₹0.50 per play.

**Worked example 5.** X has distribution 0.1, 0.2, 0.3, 0.4 for x = 0, 1, 2, 3 (from 6.6). E(X) = 0 + 0.2 + 0.6 + 1.2 = 2.0.

**Common errors**
- Dividing by the number of values instead of weighting by probability.
- Forgetting to include zero-valued terms' effect on the count (they contribute zero but the probabilities must still sum to 1).
- Taking E(X) as the most probable value.

> **🧠 Mnemonic — expected value**
> **"Multiply each Value by its Probability and Pile up (sum)"**
> E(X) = Σ x p
> *Why it sticks:* "Value times Probability" — the weights are the chances.

> **🧠 Mnemonic — linear change**
> **"Stretch and Shift pass straight through E"**
> E(aX + b) = aE(X) + b
> *Why it sticks:* expectation is linear, so scaling and shifting commute with it.

### 6.8 Variance of a random variable

**Definition.** For a random variable X with distribution (xᵢ, pᵢ) and mean μ = E(X), the **variance** is Var(X) = Σ (xᵢ − μ)² pᵢ = E(X²) − [E(X)]², where E(X²) = Σ xᵢ² pᵢ. The **standard deviation** is σ = √Var(X).

**Key facts**
1. Variance measures the spread of X about its mean; Var(X) ≥ 0.
2. Var(aX + b) = a² Var(X) (adding a constant does not change the spread).
3. The shortcut formula E(X²) − [E(X)]² is quicker than the definition.
4. Var(X) = 0 only if X takes a single value with probability 1.

> ⚠️ Unverified — the rationalised NCERT Class XII text no longer teaches variance and standard deviation, but the NBSE syllabus table (Unit VI) lists "mean and variance of a random variable" explicitly, and the prescribed R.S. Aggarwal / K.C. Sinha books cover it. It is therefore included here.

**Worked example 1.** A fair die; X = number shown. E(X) = 3.5. E(X²) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Var(X) = 91/6 − (7/2)² = 91/6 − 49/4 = (182 − 147)/12 = 35/12 ≈ 2.92.

**Worked example 2.** Two coins; X = number of heads, P = 1/4, 1/2, 1/4 for 0, 1, 2. E(X) = 1. E(X²) = 0 + 1(1/2) + 4(1/4) = 3/2. Var(X) = 3/2 − 1 = 1/2; σ = √(1/2) = 1/√2 ≈ 0.707.

**Worked example 3.** X takes 1, 2, 3 with probabilities 0.3, 0.4, 0.3. E(X) = 0.3 + 0.8 + 0.9 = 2. E(X²) = 0.3 + 1.6 + 2.7 = 4.6. Var(X) = 4.6 − 4 = 0.6.

**Common errors**
- Writing Var(X) = E(X)² − E(X²) (negative result is impossible; the order is reversed).
- Using [E(X)]² in place of E(X²).
- Forgetting to take the square root for the standard deviation.

> **🧠 Mnemonic — variance shortcut**
> **"Mean of Squares minus Square of Mean"**
> Var(X) = E(X²) − [E(X)]²
> *Why it sticks:* the phrase is the formula in words, with the bigger "mean of squares" first so the answer stays non-negative.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | conditions for an equivalence relation | RST — "Really Sweet Tea" | R — Reflexive (a R a); S — Symmetric (a R b ⟹ b R a); T — Transitive (a R b, b R c ⟹ a R c) |
| 2 | order of proof | "Same, Swap, Chain" | Same — a with itself (reflexive); Swap — exchange a and b (symmetric); Chain — link a→b→c to a→c (transitive) |
| 3 | one-one vs onto | "Injection = Individual, Surjection = Saturate" | Injective (one-one) — Individual: every input has its own unique output; Surjective (onto) — Saturate: every codomain element is hit at least once; Bijective — both: perfect pairing |
| 4 | graph tests | "Vertical for Function, Horizontal for One-one" | Vertical line meets graph at most once → it is a function; Horizontal line meets graph at most once → it is one-one; Horizontal line meets every y of the codomain → it is onto |
| 5 | order of a composite | "Inside-Out: g after f" | In g ∘ f the function nearest the x (f) acts first, then g |
| 6 | finding the inverse | "Solve for x, Swap the Roles" | Put y = f(x); solve for x; swap input and output names |
| 7 | inverse of a composite | "Socks and Shoes" | (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹ |
| 8 | principal value ranges | "Co-functions live on top: [0, π]" | cos⁻¹ → [0, π]; cot⁻¹ → (0, π); sec⁻¹ → [0, π] − {π/2}; The other three (sin⁻¹, tan⁻¹, cosec⁻¹) → centred on 0, i.e. [−π/2, π/2] type |
| 9 | ranges that exclude a point | "Reciprocals Remove the Root" | sec⁻¹ removes π/2 (cos is 0 there); cosec⁻¹ removes 0 (sin is 0 there) |
| 10 | SOH-CAH-TOA (to build right triangles for substitutions) | SOH-CAH-TOA | S — Sine = Opposite / Hypotenuse; C — Cosine = Adjacent / Hypotenuse; T — Tangent = Opposite / Adjacent |
| 11 | sign of trigonometric ratios in each quadrant (to reduce to the principal branch) | ASTC — "All Students Take Chocolate" | A — All positive in quadrant I; S — Sine (and cosec) positive in quadrant II; T — Tangent (and cot) positive in quadrant III; C — Cosine (and sec) positive in quadrant IV |
| 12 | order of a matrix | "RC Cola — Rows then Columns" | R — Rows first; C — Columns second |
| 13 | types of square matrices by inclusion | "Identity ⊂ Scalar ⊂ Diagonal ⊂ Square" | Identity — diagonal all 1; Scalar — diagonal all equal; Diagonal — only diagonal non-zero; Square — m = n |
| 14 | reversal law | "Socks and Shoes" | You put on socks, then shoes (AB); to undo, you remove shoes first, then socks. So (AB)' = B'A' and later (AB)⁻¹ = B⁻¹A⁻¹. |
| 15 | symmetric vs skew | "Mirror and Minus-mirror" | Symmetric — entries mirror across the diagonal (aᵢⱼ = aⱼᵢ); Skew — entries mirror with a minus sign (aᵢⱼ = −aⱼᵢ), diagonal zero |
| 16 | dimension check for product | "Inner Match, Outer Make" | Inner dimensions must match: (m × n)(n × p); Outer dimensions make the result: m × p |
| 17 | how entries of a product are computed | "Row Runs, Column Climbs" | Row of the left matrix runs across; column of the right matrix climbs down; multiply pairs and add. |
| 18 | consequences of non-commutativity | "Order Matters, so Expand with Both, Never Cancel" | Order matters — AB ≠ BA generally; Expand with both — (A + B)² = A² + AB + BA + B²; Never cancel — AB = O or AB = AC gives no conclusion about A, B, C |
| 19 | zero product | "Two Wrongs can make Zero" | Two non-zero (singular) matrices can multiply to O; both must have \|A\| = 0 and \|B\| = 0 |
| 20 | 2 × 2 inverse | "Swap, Negate, Divide" | Swap the main-diagonal entries (a ↔ d); Negate the off-diagonal entries (b, c → −b, −c); Divide by the determinant ad − bc |
| 21 | sign pattern (checkerboard) for cofactors and expansion | "Plus-Minus-Plus" | Row 1: + − +; Row 2: − + −; Row 3: + − +; The sign of position (i, j) is (−1)^(i+j). |
| 22 | minor to cofactor | "Minor + Sign = Cofactor" | Cover row and column → 2 × 2 determinant (minor); Apply checkerboard sign (−1)^(i+j) → cofactor |
| 23 | area of triangle by determinant | "Half of the Modulus of the Matrix with a column of Ones" | Half — Δ = ½; Modulus — take \|·\|; matrix with a column of ones — rows (xᵢ, yᵢ, 1) |
| 24 | steps to find the inverse | "D-C-T-D": Determinant, Cofactors, Transpose, Divide | D — compute \|A\| (stop if zero); C — cofactor of every entry; T — transpose to get adj A; D — divide by \|A\| |
| 25 | nature of solutions | "Nonzero Unique, Zero-then-Check" | \|A\| ≠ 0 → Unique solution; \|A\| = 0 and (adj A)B ≠ O → None (inconsistent); \|A\| = 0 and (adj A)B = O → Infinitely many (consistent) |
| 26 | solving AX = B | "X Equals A-inverse Before B" | X = A⁻¹B; the inverse stands on the left, because matrix multiplication is not commutative. |
| 27 | matrix method steps | "A-Det-Adj-X" | A (set up AX = B), Det (check \|A\| ≠ 0), Adj (find adj A), X (compute (1/\|A\|)(adj A)B) |
| 28 | three conditions for continuity | "L-R-V: Left, Right, Value must all meet" | L — left-hand limit; R — right-hand limit; V — value f(a) |
| 29 | continuity vs differentiability | "Smooth ⊂ Connected" | Differentiable (smooth, no corners) ⟹ continuous (connected). Converse fails: a corner is connected but not smooth. |
| 30 | "co-" derivatives are negative | "Co means Minus" | (cos x)' = −sin x; (cot x)' = −cosec² x; (cosec x)' = −cosec x cot x |
| 31 | chain rule | "Peel the Onion: Outer-prime of Inner, times Inner-prime" | d/dx f(g(x)) = f'(g(x)) × g'(x) |
| 32 | derivative of inverse trig pairs | "Partner Pairs Differ in Sign Only" | sin⁻¹ and cos⁻¹ give ±1/√(1 − x²); tan⁻¹ and cot⁻¹ give ±1/(1 + x²); sec⁻¹ and cosec⁻¹ give ±1/(\|x\|√(x² − 1)). |
| 33 | implicit differentiation | "Every y brings a y-prime" | Differentiate each y-term and attach dy/dx |
| 34 | exponential and logarithm | "e stays e; ln flips to 1 over x" | d/dx eˣ = eˣ; d/dx ln x = 1/x |
| 35 | when to use log differentiation | "Variable-Variable: Power in the Power seat" | Whenever both the base and the exponent contain x (e.g. xˣ, (sin x)^x), take ln first. |
| 36 | four steps | "LDMS: Log, Differentiate, Multiply by y, Substitute" | L — take ln both sides; D — differentiate; M — multiply by y; S — substitute y back |
| 37 | parametric slope | "Y over X, with T in between" | dy/dx = (dy/dt) ÷ (dx/dt) |
| 38 | derivative ladder in motion | "P-V-A: Position, Velocity, Acceleration" | s → ds/dt → d²s/dt² |
| 39 | related-rates procedure | "R-E-D-S: Relate, Equate, Differentiate, Substitute" | R — write the Relation (formula) between variables; E — express in a single equation (eliminate extras); D — Differentiate w.r.t. time; S — Substitute the instant's values |
| 40 | sign of f' | "Positive Slope = Uphill" | f' > 0 → increasing (uphill when walking left to right); f' < 0 → decreasing (downhill); f' = 0 → flat (turning or constant) |
| 41 | second derivative test | "Frown is Max, Smile is Min" | f'' < 0 → frown ∩ → maximum; f'' > 0 → smile ∪ → minimum; f'' = 0 → inconclusive |
| 42 | first derivative test | "Plus-to-Minus is a Mountain top; Minus-to-Plus is a Mug bottom" | + → − : maximum; − → + : minimum |
| 43 | absolute extrema on [a, b] | "Critical Points + Corners (End Points)" | Check every critical point and both end points, compare the values. |
| 44 | optimisation recipe | "VCDT: Variable, Constraint, Derivative, Test" | V — choose the variable; C — use the constraint; D — differentiate and set to zero; T — test (f'' sign) and state the answer |
| 45 | integral signs for trigonometric functions | "Integrate sin and cosec² to get a minus" | ∫ sin x dx = −cos x; ∫ cosec² x dx = −cot x; ∫ sec x tan x = +sec x, but ∫ cosec x cot x = −cosec x; ∫ cos x dx = +sin x, ∫ sec² x dx = +tan x |
| 46 | three inverse-trig integrals | "Root-minus → sin⁻¹, Plus-no-root → tan⁻¹, x-root → sec⁻¹" | 1/√(a² − x²) → sin⁻¹; 1/(a² + x²) → tan⁻¹ (with 1/a); 1/(x√(x² − a²)) → sec⁻¹ (with 1/a) |
| 47 | "derivative in disguise" substitution | "Inside-Out: Spot the Inner whose derivative sits outside" | If f'(x)/f(x), put t = f(x). If a function-of-g(x) times g'(x), put t = g(x). |
| 48 | trigonometric substitutions for roots | "Minus → sin, Plus → tan, x-root → sec" | √(a² − x²) → x = a sin θ; √(a² + x²) → x = a tan θ; √(x² − a²) → x = a sec θ |
| 49 | numerator shape in partial fractions | "Linear factor wants a Lonely constant, Quadratic factor wants Line" | (x − a) → A (constant); (x − a)² → A/(x − a) + B/(x − a)²; (x² + bx + c) → Bx + C (linear numerator) |
| 50 | procedure | "Divide, Factor, Split, Solve, Integrate" | D — divide if improper; F — factorise denominator; S — split into partial fractions; S — solve for constants; I — integrate term by term |
| 51 | which function is u | "ILATE" (equivalently LIATE) | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential; The earlier letter in this list is taken as the first function u. |
| 52 | parts formula | "The first times the integral of the second, minus the integral of (derivative of first times integral of second)" | ∫ u v dx = u ∫ v dx − ∫ ( u' ∫ v dx ) dx |
| 53 | second FTC | "Top minus Bottom" | ∫ₐᵇ f = F(top) − F(bottom) |
| 54 | symmetric limits | "Even Doubles, Odd Dies" | ∫₋ₐᵃ even = 2∫₀ᵃ; ∫₋ₐᵃ odd = 0 |
| 55 | King property | "a + b − x: the King flips the road" | Replace x by (a + b − x); the integral does not change; add the two forms and halve. |
| 56 | area between curves | "Top minus Bottom, Left to Right" | A = ∫ (upper − lower) dx from left intersection to right intersection. |
| 57 | steps for area problems | "S-I-S-I: Sketch, Intersect, Slice, Integrate" | S — sketch the region; I — find intersection points; S — choose slice (vertical dx / horizontal dy); I — integrate (upper − lower) |
| 58 | order vs degree | "Order = Outermost derivative; Degree = Dress (power) of that derivative" | Order — highest derivative number; Degree — its power, after clearing radicals |
| 59 | general versus particular | "General has Constants, Particular is Pinned" | General — n arbitrary constants for order n; Particular — constants fixed by given conditions |
| 60 | separation | "x with dx, y with dy" | Move every y-term (and dy) to one side, every x-term (and dx) to the other, then integrate. |
| 61 | homogeneous DE | "y equals v-x, then v-plus-x-v-prime" | y = vx ⟹ dy/dx = v + x(dv/dx); then separate v and x. |
| 62 | linear DE | "IF y: Integrating Factor is e to the integral of P" | y' + Py = Q ⟹ IF = e^(∫P dx); y(IF) = ∫ Q(IF) dx + C |
| 63 | scalar vs vector | "Scalar = Size only, Vector = Value with Voyage (direction)" |  |
| 64 | AB vector | "Head minus Tail" | AB = (position of the head B) − (position of the tail A) |
| 65 | direction cosines identity | "L-M-N squares sum to One" | l² + m² + n² = 1 |
| 66 | d.r. vs d.c. | "Ratios are Rough, Cosines are Calibrated" | d.r. — any proportional triple; d.c. — the normalised triple with l² + m² + n² = 1 |
| 67 | types of vectors | "Zero, Unit, Coinitial, Collinear, Equal, Negative, Free" | Z — zero; U — unit; C — coinitial; C — collinear; E — equal; N — negative; F — free |
| 68 | vector between two points | "Head minus Tail" | AB = (position of B) − (position of A) |
| 69 | negative vector | "Same Size, Opposite Way" | \|−a\| = \|a\|, direction reversed |
| 70 | component along the axis | "Cos along, Sin across" | Component along the reference axis uses cos θ; the perpendicular component uses sin θ (with θ measured from that axis). |
| 71 | head-to-tail | "Head to Tail, Result from Start to Finish" | Place the tail of the second vector at the head of the first; the sum runs from the first tail to the last head. |
| 72 | scalar multiple | "Stretch and Stamp: \|λ\| stretches, sign stamps direction" |  |
| 73 | section formula | "Cross the Weights: m with b, n with a" | Internal: (m b + n a)/(m + n); external: (m b − n a)/(m − n) |
| 74 | dot vs cross | "Dot gives a Digit (scalar), Cross gives a Contraption (vector)" | a · b → number; a × b → vector |
| 75 | dot product table | "Same is 1, different is 0" | i·i = j·j = k·k = 1; i·j = j·k = k·i = 0 |
| 76 | projection | "Dot, then Divide by the one you project ONTO" | Projection of a on b = (a · b) / \|b\| |
| 77 | cyclic order of unit vectors | "i-j-k, j-k-i, k-i-j are all plus; reverse is minus" | i × j = k; j × k = i; k × i = j |
| 78 | right-hand rule | "Fingers from a to b, Thumb gives a × b" | Curl the fingers of the right hand from a towards b; the thumb points along a × b. |
| 79 | area facts | "Parallelogram is the whole cross, Triangle is the half" | Area of parallelogram = \|a × b\|; triangle = ½\|a × b\| |
| 80 | parallel vs perpendicular lines | "Parallel = Proportional; Perpendicular = Product-sum zero" | Parallel: a₁/a₂ = b₁/b₂ = c₁/c₂; Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0 |
| 81 | equation of a line | "Point plus Parameter times Pointer" | r = a (point) + λ (parameter) b (direction pointer) |
| 82 | coplanar test | "Join the Points, Cross the Directions, Dot Zero" | Join the points — a₂ − a₁; Cross the directions — b₁ × b₂; Dot zero — (a₂ − a₁) · (b₁ × b₂) = 0 |
| 83 | three cases for two lines in space | "Parallel, Pierce, or Pass-by" | Parallel — same direction; Pierce — intersect at a point; Pass-by — skew (miss each other without being parallel) |
| 84 | skew distance | "Triple Over Cross" | d = \|(a₂ − a₁) · (b₁ × b₂)\| / \|b₁ × b₂\|; Numerator: triple (dot of gap vector with the cross); denominator: length of the cross. |
| 85 | parallel-lines distance | "b cross Gap, over b" | d = \|b × (a₂ − a₁)\| / \|b\| |
| 86 | angle between lines | "Dot over Lengths, take Absolute" | cos θ = \|b₁ · b₂\| / (\|b₁\|\|b₂\|) |
| 87 | reading d.r.s from a Cartesian equation | "Denominators are Directions" | In (x − x₁)/a = (y − y₁)/b = (z − z₁)/c, the denominators a, b, c are the d.r.s; the numerators give the point. |
| 88 | parts of an LPP | "D-O-C: Decision variables, Objective, Constraints" | D — decision variables (x, y); O — objective function Z (max or min); C — constraints (including x, y ≥ 0) |
| 89 | graphical method | "F-G-C-E: Formulate, Graph, Corners, Evaluate" | F — formulate the LPP; G — graph the constraints and shade the feasible region; C — find all Corner points; E — Evaluate Z at each and choose max/min |
| 90 | corner point theorem | "Optima Hide in the Corners" | For a bounded region, max and min of a linear Z are at vertices; on a flat edge of equal value, all points tie. |
| 91 | bounded or unbounded | "Less-than Locks, Greater-than Goes" | ≤ constraints enclose (lock) the region; ≥ constraints let it extend (go) to infinity. |
| 92 | checking a solution | "Test every Rule, Include the Axes" | Substitute the point into each constraint and both non-negativity conditions; one failure makes it infeasible. |
| 93 | final answer discipline | "Max/Min value AND where" | Always report the optimal value and the point at which it occurs. |
| 94 | multiplication rule | "AND means Multiply, the second one is Conditional" | P(E and F) = P(E) × P(F given E) |
| 95 | conditional probability | "Both over Given" | P(E \| F) = P(E ∩ F) / P(F) |
| 96 | independence | "Independent = Product" | P(E ∩ F) = P(E) P(F) |
| 97 | independent vs mutually exclusive | "Exclusive Excludes, Independent Ignores" | Mutually exclusive: cannot both happen (P(E ∩ F) = 0). Independent: one does not influence the other (P(E ∩ F) = P(E)P(F)). |
| 98 | total probability | "Branch-weights: Chance of Path × Chance on Path, then Add" | P(A) = Σ P(Eᵢ) · P(A \| Eᵢ) |
| 99 | Bayes' theorem | "Posterior = Prior × Likelihood ÷ Evidence" | P(E \| A) = P(E) P(A \| E) / P(A) |
| 100 | steps in a Bayes problem | "List causes, Weight them, Find total, Take the fraction" | L — list the causes Eᵢ and their priors; W — write the likelihoods P(A \| Eᵢ); F — find the total P(A); T — take the required branch ÷ total |
| 101 | valid distribution | "Non-negative and Sum to One: N-S-O" | N — each pᵢ ≥ 0; S — Σpᵢ; O — equals 1 |
| 102 | expected value | "Multiply each Value by its Probability and Pile up (sum)" | E(X) = Σ x p |
| 103 | linear change | "Stretch and Shift pass straight through E" | E(aX + b) = aE(X) + b |
| 104 | variance shortcut | "Mean of Squares minus Square of Mean" | Var(X) = E(X²) − [E(X)]² |

---

## Sources

- NCERT, *Mathematics Part I* and *Part II*, Textbook for Class XII.
- R.S. Aggarwal, *Senior Secondary School Mathematics for Class 12*, Bharati Bhawan; K.C. Sinha, *A Textbook of Mathematics Class XII, Vol. I & II*, Rastogi Publications (prescribed by NBSE; used for variance and composite/inverse functions).
- Parent syllabus: `../NL_Class-12_Science-PCM.md`, section 3.3 (NBSE Higher Secondary Syllabus w.e.f. 2024-25 and Scheme of Examinations w.e.f. 2025, https://www.mbse.edu.in).
- Adapted from the sibling Manipur notes `../../MN-Manipur/Notes/Mathematics_Notes.md`.
- Re-based for Nagaland (NBSE): parent syllabus `../NL_Class-12_Science-PCB.md` section 3.3; adapted from `../../MZ-Mizoram/Notes/Mathematics_Notes.md` (NCERT-based) with NBSE scope note above.
