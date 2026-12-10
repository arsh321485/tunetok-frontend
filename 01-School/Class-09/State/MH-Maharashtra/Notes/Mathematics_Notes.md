---
notes_for: school|MH|Class-09
board: MSBSHSE
level: Class 9 (Secondary)
subject: Mathematics
textbook: Mathematics Part I (Algebra) and Part II (Geometry), Standard Nine, Balbharati
session: 2026-27
units_covered: 16
mnemonic_count: 24
last_written: 2026-10-06
---

# Maharashtra (MSBSHSE) Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../MH_Class-09.md` §3.1 · Textbooks: **Mathematics Part I (Algebra)** and **Part II (Geometry)**, Std IX, Balbharati*

## How to use these notes

Part I (Algebra) units are labelled A1–A7 and Part II (Geometry) units G1–G9, in the syllabus order. Every sub-topic has its own heading with definition, key facts, rules, a worked example, common errors and, where there is a list to remember, a 🧠 mnemonic. All mnemonics are collected in the master table at the end.

> ⚠️ Unverified — the syllabus file states that sub-topic expansions are curricular reconstruction. Content below is standard Std 9 mathematics matched to the listed sub-topics, not a transcription of the Balbharati books.

---

# PART I — ALGEBRA

## Unit A1 — Sets

### A1.1 Concept and notation

**Definition.** A **set** is a well-defined collection of distinct objects, called **elements** or members. "Well-defined" means we can say definitely whether any object belongs to it.

**Key facts**
1. Sets are named by capital letters (A, B, N, Z, Q, R); elements by small letters.
2. x ∈ A means "x belongs to A"; x ∉ A means "x does not belong to A".
3. N = natural numbers, W = whole numbers, Z = integers, Q = rationals, R = reals.
4. The order of elements does not matter, and repeats are not counted: {1,2,2,3} = {3,1,2}.

**Rules.** "The collection of tall boys" is NOT a set (not well-defined); "the vowels of English" is.

**Worked example.** Is 6 ∈ A where A = {x | x is a prime number less than 10}? A = {2,3,5,7}. 6 is not prime, so 6 ∉ A.

**Common errors.** Writing repeated elements twice; treating vague collections ("good players") as sets.

### A1.2 Methods of writing sets

**Definition.** A set can be written in **roster (tabular) form** by listing elements, or in **set-builder (rule) form** by stating a property.

**Key facts**
1. Roster: A = {1, 2, 3, 4, 5}.
2. Set-builder: A = {x | x ∈ N, x < 6} read "x such that".
3. Ellipsis (…) is used when the pattern is obvious: {2, 4, 6, …}.

**Worked example.** Write {x | x = n², n ∈ N, n ≤ 4} in roster form: n = 1,2,3,4 gives {1, 4, 9, 16}.

**Common errors.** Forgetting that each element is listed once; writing the condition without the domain (N, Z, …).

### A1.3 Types of set

**Definition.** Sets are classed by size and relation: **empty** (null) set ∅ has no element; **singleton** has exactly one; **finite** has countable elements; **infinite** does not end; **equal** sets have identical elements; **equivalent** sets have the same number of elements; **universal** set U contains all elements under discussion.

**Key facts**
1. A ⊆ B (subset) if every element of A is in B. Every set is a subset of itself; ∅ is a subset of every set.
2. A set with n elements has 2ⁿ subsets and 2ⁿ − 1 proper subsets.
3. The set of all subsets of A is the **power set** P(A).

**Worked example.** A = {a, b, c}: number of subsets = 2³ = 8; proper subsets = 7. They are ∅, {a}, {b}, {c}, {a,b}, {a,c}, {b,c}, {a,b,c}.

**Common errors.** Writing {∅} as the empty set (it has one element); confusing "equal" with "equivalent".

> **🧠 Mnemonic — kinds of set**
> **"E-S-F-I-U"**
> E — Empty (no elements)
> S — Singleton (one element)
> F — Finite (countable)
> I — Infinite (never ends)
> U — Universal (everything in the discussion)
> *Why it sticks:* read it as "ESFIU" going from zero elements up to everything.

### A1.4 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle representing the universal set U.

**Key facts**
1. Overlapping circles show common elements (intersection).
2. Disjoint sets are drawn as separate circles.
3. A subset is drawn inside its superset.

**Worked example.** U = {1..8}, A = {1,2,3,4}, B = {3,4,5,6}. Place 3, 4 in the overlap; 1, 2 in A only; 5, 6 in B only; 7, 8 outside both circles.

**Common errors.** Forgetting to place elements outside all circles; counting an overlap element twice.

### A1.5 Operations — union, intersection, difference, complement

**Definition.** **A ∪ B** = elements in A or B or both. **A ∩ B** = elements in both. **A − B** = elements in A but not in B. **A′** = U − A, elements of U not in A.

**Key facts**
1. A ∩ B = ∅ means A and B are disjoint.
2. Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A.
3. De Morgan's laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
4. A − B = A ∩ B′.

**Worked example.** A = {1,2,3,4}, B = {3,4,5,6}, U = {1..8}. A ∪ B = {1,2,3,4,5,6}; A ∩ B = {3,4}; A − B = {1,2}; A′ = {5,6,7,8}.

**Common errors.** Writing A − B = B − A (not equal in general); including the intersection twice in a union.

> **🧠 Mnemonic — union vs intersection symbols**
> **"U for Union, ∩ is the Cap that catches common"**
> ∪ — looks like the letter U: Union, everything together
> ∩ — looks like a cap or an arch: only what lies under both
> *Why it sticks:* the cup (∪) holds everything; the cap (∩) covers only the shared part.

### A1.6 Number of elements in a set

**Definition.** n(A) is the **cardinal number** of A, the count of its elements.

**Rules**
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
- If A, B are disjoint: n(A ∪ B) = n(A) + n(B)
- n(A′) = n(U) − n(A)

**Worked example.** In a class of 40, 25 play cricket, 18 play football, 8 play both. n(C ∪ F) = 25 + 18 − 8 = 35; those playing neither = 40 − 35 = 5.

**Common errors.** Adding n(A) + n(B) without subtracting the overlap; forgetting the "neither" group.

---

## Unit A2 — Real Numbers

### A2.1 Rational and irrational numbers

**Definition.** A **rational number** can be written as p/q with p, q integers and q ≠ 0. An **irrational number** cannot be so written; its decimal never ends or repeats.

**Key facts**
1. Examples of irrationals: √2, √3, π, 0.101001000…
2. √n is irrational when n is not a perfect square.
3. Sum or product of a nonzero rational and an irrational is irrational.
4. Between any two real numbers there are infinitely many rationals and irrationals.

**Worked example.** Is 0.36 rational? 0.36 = 36/100 = 9/25, so yes. Is √16 irrational? √16 = 4, so no.

**Common errors.** Calling π = 22/7 irrational "because it looks like a fraction" (22/7 is only an approximation); thinking every root is irrational.

### A2.2 Decimal expansions — terminating, recurring, non-recurring

**Definition.** A **terminating** decimal ends (0.25). A **non-terminating recurring** decimal repeats a block forever (0.333…, written 0.3̄). A **non-terminating non-recurring** decimal never repeats.

**Rules**
- Terminating or recurring ⇒ rational. Non-terminating non-recurring ⇒ irrational.
- p/q (lowest terms) terminates iff q has only prime factors 2 and/or 5.
- To convert 0.ab̄ type: let x = 0.7̄; 10x = 7.7̄; subtract: 9x = 7; x = 7/9.

**Worked example.** Convert 0.45̄ (45 repeating) to p/q: x = 0.4545…; 100x = 45.4545…; 99x = 45; x = 45/99 = 5/11.

**Common errors.** Multiplying by 10 when the block has two digits (use 100); not reducing to lowest terms.

> **🧠 Mnemonic — decimal type to number type**
> **"End or Repeat = Rational; Neither = Irrational"**
> E — Ends (terminates) → rational
> R — Repeats → rational
> N — Neither ends nor repeats → irrational
> *Why it sticks:* a decimal with a pattern can be tamed into a fraction; a patternless one cannot.

### A2.3 The real number line

**Definition.** The **real number line** is a line on which every real number corresponds to exactly one point and every point to exactly one real number.

**Key facts**
1. Rationals and irrationals together fill the line completely; this union is R.
2. √2 can be located by building a right triangle with legs 1 and 1 and swinging the hypotenuse (length √2) onto the line with a compass.
3. Numbers increase to the right.

**Worked example.** To plot √3: draw OA = 1 unit on the line; at A draw AB = √2 perpendicular; OB = √(1 + 2) = √3; arc from O with radius OB cuts the line at √3.

**Common errors.** Assuming a calculator value like 1.732 is exactly √3; placing negative numbers to the right of zero.

### A2.4 Surds — order, simplification, rationalisation

**Definition.** A **surd** is an irrational root of a rational number, written ⁿ√a; n is its **order**, a is the **radicand**. √5 is a surd of order 2 (quadratic); ∛4 is of order 3.

**Rules**
- √a × √b = √(ab); √a / √b = √(a/b)
- Simplify: √72 = √(36×2) = 6√2
- **Like surds** have the same irrational part (3√2, 5√2) and can be added/subtracted.
- **Rationalisation:** 1/√a = √a/a; 1/(a + √b) = (a − √b)/(a² − b). (a + √b) and (a − √b) are **conjugates**.

**Worked example.** Rationalise 3/(2 + √5): multiply by (2 − √5)/(2 − √5): numerator 3(2 − √5); denominator 4 − 5 = −1. Result: −6 + 3√5.

**Common errors.** Writing √a + √b = √(a + b); forgetting to change the sign when forming the conjugate.

> **🧠 Mnemonic — rationalising a binomial surd**
> **"Flip the middle sign"**
> F — Flip the sign between terms (a + √b becomes a − √b)
> M — Multiply top and bottom by that conjugate
> S — Square difference in denominator: a² − b, no root left
> *Why it sticks:* flipping the middle sign makes cross terms cancel, as in (a + b)(a − b).

### A2.5 Laws of exponents for real numbers

**Definition.** For a > 0 and real exponents, aᵐ means a multiplied m times (m natural), extended to a⁰ = 1 and a⁻ᵐ = 1/aᵐ and a^(1/n) = ⁿ√a.

**Rules**
- aᵐ × aⁿ = aᵐ⁺ⁿ
- aᵐ ÷ aⁿ = aᵐ⁻ⁿ
- (aᵐ)ⁿ = aᵐⁿ
- (ab)ᵐ = aᵐbᵐ; (a/b)ᵐ = aᵐ/bᵐ
- a^(m/n) = (ⁿ√a)ᵐ

**Worked example.** Simplify 8^(2/3): ∛8 = 2; 2² = 4.

**Common errors.** Adding exponents when bases differ (2³ × 3² ≠ 6⁵); writing (aᵐ)ⁿ = aᵐ⁺ⁿ.

> **🧠 Mnemonic — exponent laws: operation drops one level**
> **"Times adds, Divide subtracts, Power multiplies"**
> T — multiplication of same bases: ADD exponents
> D — division of same bases: SUBTRACT exponents
> P — power of a power: MULTIPLY exponents
> *Why it sticks:* each operation moves one rung down (× → +, ÷ → −, power → ×).

### A2.6 Absolute value

**Definition.** The **absolute value** (modulus) of a real number x, written |x|, is its distance from 0 on the number line: |x| = x if x ≥ 0 and |x| = −x if x < 0.

**Key facts**
1. |x| ≥ 0 always.
2. |x| = |−x|.
3. |xy| = |x||y|.
4. |x| = a (a > 0) gives x = a or x = −a.

**Worked example.** Solve |x − 3| = 5: x − 3 = 5 → x = 8; x − 3 = −5 → x = −2.

**Common errors.** Giving only one solution; thinking |−7| = −7.

---

## Unit A3 — Algebraic Expressions (Polynomials)

### A3.1 Degree, types and standard form of polynomials

**Definition.** A **polynomial** in x is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with whole-number powers. The **degree** is the highest power of the variable (with nonzero coefficient).

**Key facts**
1. By degree: constant (0), linear (1), quadratic (2), cubic (3), biquadratic (4).
2. By terms: monomial (1), binomial (2), trinomial (3).
3. **Standard form:** terms written in descending powers.
4. A constant 0 is the zero polynomial; its degree is undefined.

**Worked example.** 5 − 3x² + 2x³ in standard form: 2x³ − 3x² + 5; degree 3 (cubic), a trinomial.

**Common errors.** Calling 1/x or √x a polynomial (powers must be whole numbers); reading degree from the first term of a non-standard-form expression.

> **🧠 Mnemonic — degree names**
> **"Can Lazy Queens Cut Bread"**
> C — Constant (degree 0)
> L — Linear (1)
> Q — Quadratic (2)
> C — Cubic (3)
> B — Biquadratic (4)
> *Why it sticks:* the initial letters follow degrees 0 to 4 in order.

### A3.2 Operations on polynomials

**Definition.** Polynomials are added or subtracted by combining like terms, multiplied by the distributive law, and divided by long division.

**Rules**
- Degree of sum ≤ the larger degree.
- Degree of product = sum of degrees.
- Long division: Dividend = Divisor × Quotient + Remainder, with remainder degree < divisor degree.

**Worked example.** (x + 3)(x² − 2x + 1) = x³ − 2x² + x + 3x² − 6x + 3 = x³ + x² − 5x + 3.

**Common errors.** Dropping signs when subtracting a bracket; not arranging both polynomials in descending order before dividing.

### A3.3 Synthetic division

**Definition.** **Synthetic division** is a shortcut for dividing a polynomial by a linear divisor (x − a) using only coefficients.

**Rules.** Write coefficients (include 0 for missing powers); bring down the first; multiply by a and add to the next; repeat. The last number is the remainder; the others are quotient coefficients.

**Worked example.** Divide x³ − 6x² + 11x − 6 by (x − 1). a = 1. Coefficients 1, −6, 11, −6. Bring 1; 1×1 = 1, −6 + 1 = −5; −5×1 = −5, 11 − 5 = 6; 6×1 = 6, −6 + 6 = 0. Quotient x² − 5x + 6, remainder 0.

**Common errors.** Using −a instead of a for divisor (x − a); omitting zero placeholders for missing powers.

### A3.4 The remainder and factor theorems

**Definition.** **Remainder theorem:** when p(x) is divided by (x − a), the remainder is p(a). **Factor theorem:** (x − a) is a factor of p(x) iff p(a) = 0.

**Rules.** For divisor (ax − b) the remainder is p(b/a).

**Worked example.** Is (x − 2) a factor of x³ − 3x² + 4? p(2) = 8 − 12 + 4 = 0. Yes.

**Common errors.** Evaluating p(−a) for divisor (x − a); concluding "factor" from a nonzero remainder.

> **🧠 Mnemonic — which value to substitute**
> **"Zero of the divisor"**
> Z — set the divisor to Zero: x − a = 0
> O — Obtain x = a
> D — Derive the remainder by p(a)
> *Why it sticks:* the number that makes the divisor vanish is the one you plug in.

### A3.5 Factorisation

**Definition.** **Factorisation** writes a polynomial as a product of lower-degree polynomials.

**Rules / identities**
- a² − b² = (a + b)(a − b)
- (a ± b)² = a² ± 2ab + b²
- a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)
- Quadratic x² + px + q: find two numbers with product q and sum p.
- Cubic: find a root by trial (factor theorem), then divide.

**Worked example.** Factorise x³ − 6x² + 11x − 6: p(1) = 0, so (x − 1) is a factor; quotient x² − 5x + 6 = (x − 2)(x − 3). Result (x − 1)(x − 2)(x − 3).

**Common errors.** Sign mistakes in sum/difference of cubes; stopping before the factors are fully broken down.

> **🧠 Mnemonic — sum and difference of cubes signs**
> **"SOAP"**
> S — Same sign as the original (first bracket)
> O — Opposite sign (middle term of the quadratic)
> AP — Always Positive (last term)
> *Why it sticks:* a³ + b³ = (a + b)(a² − ab + b²): same, opposite, always positive.

---

## Unit A4 — Graphs

### A4.1 The Cartesian coordinate system

**Definition.** The **Cartesian plane** is formed by a horizontal **x-axis** and vertical **y-axis** meeting at the **origin O (0, 0)**. A point is located by an ordered pair (x, y).

**Key facts**
1. x is the **abscissa**, y the **ordinate**.
2. Points on the x-axis have y = 0; on the y-axis, x = 0.
3. The order matters: (2, 5) ≠ (5, 2).

**Worked example.** Locate (−3, 2): go 3 left of origin, then 2 up.

**Common errors.** Reversing x and y; labelling the axes without equal scale.

### A4.2 Quadrants

**Definition.** The axes divide the plane into four **quadrants**, numbered anticlockwise from the top right.

**Key facts**
1. I: (+, +); II: (−, +); III: (−, −); IV: (+, −).
2. Points on axes lie in no quadrant.

**Worked example.** (−4, −1) lies in quadrant III; (3, −5) in quadrant IV.

**Common errors.** Numbering quadrants clockwise.

> **🧠 Mnemonic — signs in the four quadrants**
> **"All Students Take Chocolate" (ASTC)**
> A — quadrant I: All of x, y positive
> S — quadrant II: Sine (y) positive only
> T — quadrant III: Tangent (both negative, ratio positive)
> C — quadrant IV: Cosine (x) positive only
> *Why it sticks:* it is the same ASTC you will use again for trigonometric signs.

### A4.3 Plotting points

**Definition.** To **plot** (a, b) mark the point a units along the x-axis and b units parallel to the y-axis.

**Key facts**
1. Choose a convenient, equal scale on both axes.
2. Label each plotted point with its coordinates.
3. Joining the points in order draws the figure.

**Worked example.** Plot A(1, 1), B(4, 1), C(4, 3), D(1, 3): joining gives a rectangle 3 by 2.

**Common errors.** Different scales on the two axes; unlabelled axes.

### A4.4 Reading and drawing graphs

**Definition.** A **graph** shows how one quantity changes with another. The independent variable goes on the x-axis, the dependent variable on the y-axis.

**Key facts**
1. A steeper line means a faster rate of change.
2. A horizontal line means no change.
3. Read values by drawing perpendicular lines from the axes to the curve.

**Worked example.** A distance-time graph rising from (0, 0) to (2, 100) shows 100 km in 2 h: speed 50 km/h.

**Common errors.** Swapping the variables; reading a value from the wrong axis.

### A4.5 Graph of a linear equation

**Definition.** The graph of ax + by + c = 0 (a, b not both zero) is a **straight line**.

**Rules.** Make a table of at least three points (the third is a check); plot and join with a ruler.

**Worked example.** y = 2x − 1: x = 0 → y = −1; x = 1 → y = 1; x = 2 → y = 3. Points (0, −1), (1, 1), (2, 3) lie on a line.

**Common errors.** Computing only two points and missing an arithmetic slip; joining points freehand.

---

## Unit A5 — Linear Equations in Two Variables

### A5.1 Forming equations

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0, with a and b not both zero.

**Key facts**
1. It has infinitely many solutions (x, y).
2. Word problems: name the unknowns, translate each statement into an equation.

**Worked example.** Sum of two numbers is 15, their difference is 3: x + y = 15, x − y = 3.

**Common errors.** Assigning one symbol to two unknowns; forgetting to state what x and y mean.

### A5.2 Simultaneous equations — elimination

**Definition.** The **elimination method** removes one variable by adding or subtracting the equations after making a coefficient equal.

**Worked example.** 2x + 3y = 12; 3x − 3y = 3. Add: 5x = 15, x = 3. Substitute: 6 + 3y = 12, y = 2. Check in the other equation: 9 − 6 = 3 ✓.

**Common errors.** Adding when the signs call for subtracting; forgetting to multiply every term when scaling an equation.

### A5.3 Simultaneous equations — substitution

**Definition.** The **substitution method** expresses one variable from one equation and substitutes it into the other.

**Worked example.** y = 2x; x + y = 9. Then x + 2x = 9, x = 3, y = 6.

**Common errors.** Substituting back into the same equation used to derive the expression (gives 0 = 0).

### A5.4 Graphical method

**Definition.** Draw both lines; the **point of intersection** gives the solution.

**Key facts**
1. Lines intersect at one point: unique solution.
2. Lines are parallel: no solution (inconsistent).
3. Lines coincide: infinitely many solutions.

**Worked example.** x + y = 5 and x − y = 1 cross at (3, 2).

**Common errors.** Imprecise plotting; reading the intersection to the nearest gridline carelessly.

### A5.5 Determinants (Cramer's rule)

**Definition.** For a₁x + b₁y = c₁ and a₂x + b₂y = c₂, define D = a₁b₂ − a₂b₁, Dₓ = c₁b₂ − c₂b₁, D_y = a₁c₂ − a₂c₁.

**Rules.** x = Dₓ / D, y = D_y / D, provided D ≠ 0. If D = 0 there is no unique solution.

**Worked example.** 2x + y = 5; x − y = 1. D = 2(−1) − 1(1) = −3; Dₓ = 5(−1) − 1(1) = −6; D_y = 2(1) − 1(5) = −3. x = 2, y = 1.

**Common errors.** Wrong order of subtraction in the cross-products; putting the constants in the wrong column.

> **🧠 Mnemonic — Cramer's determinants**
> **"Cover your own column"**
> D — original coefficients (a, b columns)
> Dₓ — replace the x-column (a) by constants (c)
> D_y — replace the y-column (b) by constants (c)
> *Why it sticks:* for each unknown, swap its column with the constants and divide by D.

### A5.6 Word problems

**Definition.** A **word problem** is solved by forming two equations from two statements, solving, and interpreting.

**Worked example.** A pen and a pencil cost ₹15; 2 pens and 3 pencils cost ₹36. p + q = 15; 2p + 3q = 36. Multiply the first by 2: 2p + 2q = 30; subtract: q = 6, p = 9. Pen ₹9, pencil ₹6.

**Common errors.** Not answering with units; not checking against both statements.

---

## Unit A6 — Ratio, Proportion and Variation

### A6.1 Ratio in composition

**Definition.** The **ratio** a : b compares two like quantities. Ratios are compounded by multiplying: (a : b) × (c : d) = ac : bd.

**Key facts**
1. Duplicate ratio of a : b is a² : b²; triplicate a³ : b³; sub-duplicate √a : √b.
2. Ratio of equal-unit quantities has no unit.

**Worked example.** Compound ratio of 2 : 3 and 5 : 7 is 10 : 21.

**Common errors.** Comparing quantities in different units without converting.

### A6.2 Continued proportion

**Definition.** Quantities a, b, c are in **continued proportion** if a : b = b : c, i.e. b² = ac; b is the **mean proportional** between a and c.

**Worked example.** Mean proportional of 4 and 25 is √(4 × 25) = 10.

**Common errors.** Taking the arithmetic mean instead of √(ac).

### A6.3 The k-method

**Definition.** If a/b = c/d = k, put a = bk and c = dk; this simplifies proofs and finding unknowns.

**Worked example.** If a/b = c/d, show (a + c)/(b + d) = a/b. Put a = bk, c = dk: (bk + dk)/(b + d) = k = a/b ✓.

**Common errors.** Using different k for each ratio.

### A6.4 Direct, inverse, joint and combined variation

**Definition.** **Direct:** y ∝ x, y = kx. **Inverse:** y ∝ 1/x, xy = k. **Joint:** z ∝ xy, z = kxy. **Combined:** z ∝ x/y, z = kx/y.

**Key facts**
1. k is the constant of variation.
2. Find k from one data set, then use it for new values.

**Worked example.** y varies inversely with x; y = 6 when x = 4. k = 24; at x = 8, y = 3.

**Common errors.** Treating inverse variation as "subtraction"; forgetting to find k first.

> **🧠 Mnemonic — types of variation**
> **"Direct Is Just Cool"** (D, I, J, C)
> D — Direct: y = kx (ratio constant)
> I — Inverse: xy = k (product constant)
> J — Joint: z = kxy
> C — Combined: z = kx/y
> *Why it sticks:* the four initials are the four types in textbook order.

### A6.5 Partnership

**Definition.** In a **partnership**, profit or loss is shared in the ratio of (capital × time) of each partner.

**Rules.** Profit share ∝ investment × period. For equal time, share ∝ capital.

**Worked example.** A invests ₹4000 for 12 months, B ₹6000 for 8 months. Ratio = 48000 : 48000 = 1 : 1; profit ₹5000 splits ₹2500 each.

**Common errors.** Ignoring the time when periods differ.

---

## Unit A7 — Statistics

### A7.1 Collection, classification and tabulation of data

**Definition.** **Data** are collected facts. **Raw data** are unorganised; **primary** data are gathered first-hand, **secondary** from existing sources. **Tabulation** arranges them in rows and columns.

**Key facts**
1. Variable can be discrete (counts) or continuous (measures).
2. Tally marks in groups of five speed up counting.

**Worked example.** Marks 3, 5, 3, 4, 5, 3 → tally: 3 ||| ; 4 | ; 5 || giving frequencies 3, 1, 2.

**Common errors.** Missing an observation while tallying; no total check.

### A7.2 Frequency distribution — inclusive and exclusive

**Definition.** A **frequency distribution** lists classes with the number of observations in each. **Exclusive** classes (10–20, 20–30) include the lower limit but exclude the upper. **Inclusive** classes (10–19, 20–29) include both limits.

**Rules**
- Class width = upper limit − lower limit (exclusive).
- Convert inclusive to exclusive by subtracting 0.5 from lower and adding 0.5 to upper limits.
- Class mark = (lower + upper)/2.

**Worked example.** Class 10–19 (inclusive) becomes 9.5–19.5; class mark 14.5.

**Common errors.** Putting 20 in both 10–20 and 20–30.

### A7.3 Cumulative frequency

**Definition.** **Cumulative frequency (cf)** of a class is the sum of its frequency and all earlier ones.

**Key facts**
1. The last cf equals the total number N.
2. Less-than cf uses upper limits.

**Worked example.** f = 4, 6, 10 → cf = 4, 10, 20.

**Common errors.** Adding the wrong rows; cf not ending at N.

### A7.4 Graphical representation — histogram, frequency polygon, pie chart

**Definition.** A **histogram** is adjacent bars (no gaps) with width = class width and height = frequency. A **frequency polygon** joins midpoints of the tops of bars (or class marks vs frequencies). A **pie chart** shows parts of a whole as angles.

**Rules.** Angle of a sector = (item value / total) × 360°.

**Worked example.** 30 of 120 students walk: angle = (30/120) × 360° = 90°.

**Common errors.** Leaving gaps between histogram bars; angles not summing to 360°.

### A7.5 Mean, median and mode (ungrouped and grouped)

**Definition.** **Mean** = sum of observations / number. **Median** = middle value of ordered data. **Mode** = most frequent value.

**Rules**
- Ungrouped mean = Σx / n. Median: odd n is the ((n + 1)/2)th item; even n is the mean of the n/2th and (n/2 + 1)th.
- Grouped mean = Σfx / Σf, using class marks x.
- Grouped median = L + [(N/2 − cf)/f] × h; grouped mode = L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h (L lower limit of the median or modal class, h width, cf preceding cumulative frequency, f₁ modal frequency, f₀ before, f₂ after).
- Empirical relation: Mode ≈ 3 Median − 2 Mean.

**Worked example.** Data 2, 4, 4, 6, 9: mean = 25/5 = 5; median = 4; mode = 4.

**Common errors.** Not sorting before finding the median; using class limits instead of class marks.

> **🧠 Mnemonic — measures of central tendency**
> **"Mean = Average, Median = Middle, Mode = Most"**
> Mean — add all and divide
> Median — Middle of the sorted list
> Mode — Most frequent
> *Why it sticks:* the three M-words each start with the right idea.

---

# PART II — GEOMETRY

## Unit G1 — Lines and Angles

### G1.1 Basic concepts

**Definition.** A **point** has position, no size. A **line** extends infinitely both ways; a **ray** has one end point; a **line segment** has two. An **angle** is the figure formed by two rays from a common vertex.

**Key facts**
1. Acute < 90°; right = 90°; obtuse between 90° and 180°; straight = 180°; reflex between 180° and 360°.
2. Euclid's postulate: through two points exactly one line passes.

**Worked example.** 135° is obtuse; 270° is reflex.

**Common errors.** Calling a straight angle a "line"; mixing up ray and segment.

> **🧠 Mnemonic — angle kinds by size**
> **"A Real Oak Stands Rooted"**
> A — Acute (< 90°)
> R — Right (90°)
> O — Obtuse (90° to 180°)
> S — Straight (180°)
> R — Reflex (> 180°)
> *Why it sticks:* the words grow in size just like the angles.

### G1.2 Pairs of angles

**Definition.** **Complementary** angles sum to 90°; **supplementary** sum to 180°; a **linear pair** is adjacent supplementary angles; **vertically opposite** angles are the opposite angles formed by two intersecting lines.

**Rules**
- Vertically opposite angles are equal.
- Angles on a straight line sum to 180°; angles around a point sum to 360°.

**Worked example.** Two lines intersect; one angle is 70°. Its vertical angle is 70°; the adjacent angles are each 110°.

**Common errors.** Confusing complementary with supplementary.

> **🧠 Mnemonic — complementary vs supplementary**
> **"C comes before S, 90 before 180"**
> C — Complementary: sum 90° (Corner)
> S — Supplementary: sum 180° (Straight)
> *Why it sticks:* alphabetically C < S, numerically 90 < 180; a Corner is a right angle, a Straight line is 180°.

### G1.3 Parallel lines and transversal

**Definition.** A **transversal** is a line cutting two or more lines at distinct points. For parallel lines it creates **corresponding**, **alternate interior**, **alternate exterior** and **co-interior (consecutive interior)** angle pairs.

**Rules** (lines parallel)
- Corresponding angles are equal.
- Alternate interior angles are equal.
- Co-interior angles are supplementary (sum 180°).

**Worked example.** Parallel lines cut by a transversal: one interior angle is 65°. Its alternate interior angle is 65°; the co-interior partner is 115°.

**Common errors.** Using these rules for lines not known to be parallel.

> **🧠 Mnemonic — angle pairs from a transversal**
> **"F, Z, C shapes"**
> F — Corresponding angles (equal)
> Z — Alternate angles (equal)
> C (or U) — Co-interior angles (sum 180°)
> *Why it sticks:* trace the letter on the figure and the pair appears.

### G1.4 Properties and converse

**Definition.** The **converse** of a statement "If P then Q" is "If Q then P".

**Rules** (converses, all true)
- If corresponding angles are equal, the lines are parallel.
- If alternate interior angles are equal, the lines are parallel.
- If co-interior angles sum to 180°, the lines are parallel.
- Lines parallel to the same line are parallel to each other.

**Worked example.** A transversal makes alternate angles 55° and 55°; hence the two lines are parallel.

**Common errors.** Assuming a converse is true without checking (many are false in general).

### G1.5 Proofs

**Definition.** A **proof** is a logical chain from given facts through accepted theorems to the result, with a reason at every step.

**Key facts**
1. Structure: Given, To prove, Construction, Proof, Hence proved.
2. Cite the theorem used (e.g. "alternate angles").

**Worked example.** Prove vertically opposite angles equal. ∠AOC + ∠COB = 180° and ∠COB + ∠BOD = 180° (linear pairs); hence ∠AOC = ∠BOD.

**Common errors.** Missing reasons; using the result to be proved as a step.

---

## Unit G2 — Triangles

### G2.1 Angle-sum and exterior-angle properties

**Definition.** The **angle sum property**: the three angles of a triangle sum to 180°. An **exterior angle** is formed by extending a side.

**Rules**
- Exterior angle = sum of the two interior opposite angles.
- Sum of exterior angles (one at each vertex) = 360°.

**Worked example.** Angles 50° and 60°: third = 70°; the exterior angle at the 70° vertex = 110°.

**Common errors.** Using adjacent instead of opposite interior angles.

### G2.2 Classification

**Definition.** By sides: **equilateral** (3 equal), **isosceles** (2 equal), **scalene** (none). By angles: **acute**, **right**, **obtuse**.

**Key facts**
1. Equilateral: each angle 60°.
2. Right triangle: the hypotenuse is opposite the 90° angle; a² + b² = c².

**Worked example.** Sides 5, 5, 8: isosceles. 3, 4, 5: right-angled (9 + 16 = 25).

**Common errors.** Calling an equilateral triangle only "equal-angled" and not noting it is also isosceles.

### G2.3 Inequalities in a triangle

**Definition.** In any triangle the greater side is opposite the greater angle, and conversely.

**Rules**
- Sum of any two sides > the third.
- Difference of any two sides < the third.
- Hypotenuse is the longest side of a right triangle.

**Worked example.** Can 3, 4, 8 form a triangle? 3 + 4 = 7 < 8. No.

**Common errors.** Checking only one pair of sides; equal sum (7 = 7) also fails (a degenerate line).

### G2.4 Properties of isosceles and equilateral triangles

**Definition.** In an **isosceles** triangle, angles opposite equal sides are equal, and conversely. In an **equilateral** triangle all sides and all angles (60°) are equal.

**Key facts**
1. The median, altitude and angle bisector from the apex of an isosceles triangle coincide.
2. In an equilateral triangle this holds from every vertex.

**Worked example.** Isosceles with apex angle 40°: base angles = (180° − 40°)/2 = 70° each.

**Common errors.** Assigning the equal angles to the wrong vertices.

### G2.5 Median, altitude, angle bisector, perpendicular bisector

**Definition.** A **median** joins a vertex to the mid-point of the opposite side. An **altitude** is the perpendicular from a vertex to the opposite side. An **angle bisector** divides an angle equally. A **perpendicular bisector** is perpendicular to a side at its mid-point.

**Key facts**
1. The three medians meet at the **centroid**, dividing each median 2 : 1 from the vertex.
2. Altitudes meet at the **orthocentre**; angle bisectors at the **incentre**; perpendicular bisectors at the **circumcentre**.
3. Every point on the perpendicular bisector is equidistant from the segment's ends.

**Worked example.** Median of length 9 cm: centroid is 6 cm from the vertex and 3 cm from the side.

**Common errors.** Confusing median with altitude; confusing incentre with circumcentre.

> **🧠 Mnemonic — triangle centres**
> **"My Aunt Brings Pizza"**
> M — Medians → Centroid (balance point)
> A — Altitudes → Orthocentre
> B — angle Bisectors → Incentre (inscribed circle)
> P — Perpendicular bisectors → Circumcentre (circumscribed circle)
> *Why it sticks:* the initials follow the order Median, Altitude, Bisector, Perpendicular.

### G2.6 Theorem on the mid-point of a side

**Definition.** **Theorem:** the line through the mid-point of one side of a triangle, parallel to another side, bisects the third side. Its converse: the line segment joining the mid-points of two sides is parallel to the third and half its length.

**Rules.** If D and E are the mid-points of AB and AC: DE ∥ BC and DE = ½ BC.

**Worked example.** BC = 14 cm; DE = 7 cm.

**Common errors.** Using DE = BC/3 or applying it when the points are not mid-points.

---

## Unit G3 — Congruence of Triangles

### G3.1 SAS, SSS, ASA, AAS and RHS criteria

**Definition.** Two triangles are **congruent** if they have the same shape and size: all corresponding sides and angles are equal.

**Rules**
- **SSS:** three sides equal.
- **SAS:** two sides and the **included** angle equal.
- **ASA:** two angles and the included side equal.
- **AAS:** two angles and a non-included side equal.
- **RHS:** right angle, hypotenuse and one side equal (right triangles only).
- AAA and SSA (non-right) are NOT criteria.

**Worked example.** AB = PQ = 5, ∠B = ∠Q = 60°, BC = QR = 7: SAS gives △ABC ≅ △PQR.

**Common errors.** Using SSA; writing vertices in the wrong correspondence order.

> **🧠 Mnemonic — congruence criteria**
> **"SSS, SAS, ASA, AAS, RHS; never AAA or SSA"**
> SSS — Side-Side-Side
> SAS — Side-Angle-Side (angle between)
> ASA — Angle-Side-Angle (side between)
> AAS — Angle-Angle-Side
> RHS — Right-Hypotenuse-Side
> *Why it sticks:* AAA gives similar (same shape) triangles only, and SSA can fit two different triangles, so those two are never criteria.

### G3.2 Corresponding parts of congruent triangles

**Definition.** **CPCT**: corresponding parts of congruent triangles are equal.

**Key facts**
1. First prove the triangles congruent; only then use CPCT.
2. Vertex order shows correspondence: △ABC ≅ △PQR means A↔P, B↔Q, C↔R.

**Worked example.** △ABC ≅ △PQR, AB = 6: so PQ = 6; ∠C = ∠R.

**Common errors.** Using CPCT before proving congruence.

### G3.3 Applications and proofs

**Definition.** Congruence is used to prove equal lengths or angles.

**Worked example.** Prove base angles of an isosceles triangle are equal. In △ABC with AB = AC, draw the bisector AD of ∠A. In △ABD and △ACD: AB = AC, ∠BAD = ∠CAD, AD common (SAS). So ∠B = ∠C (CPCT).

**Common errors.** Drawing constructions without stating them; missing the common side as a reason.

---

## Unit G4 — Circle

### G4.1 Centre, radius, chord, arc, sector, segment

**Definition.** A **circle** is the set of points at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points of the circle; a **diameter** is the longest chord (2r) through the centre; an **arc** is a part of the circle; a **sector** is the region between two radii and an arc; a **segment** is the region between a chord and an arc.

**Key facts**
1. Minor arc < semicircle < major arc.
2. A diameter divides a circle into two semicircles.

**Worked example.** Radius 7 cm: diameter 14 cm.

**Common errors.** Confusing sector (two radii) with segment (a chord).

> **🧠 Mnemonic — sector vs segment**
> **"Sector = Slice of pizza, Segment = Slice cut by a chord"**
> Sector — two radii bound it (like a pizza slice)
> Segment — one chord bounds it
> *Why it sticks:* a pizza slice has a point at the centre; a segment has a flat cut.

### G4.2 Chords and their distances from the centre

**Definition.** The **distance** of a chord from the centre is the length of the perpendicular from the centre to the chord.

**Rules**
- The perpendicular from the centre to a chord bisects the chord, and conversely.
- Equal chords are equidistant from the centre, and conversely.
- Perpendicular distance d, radius r, chord length 2l: r² = d² + l².

**Worked example.** r = 13 cm, d = 5 cm: half-chord = √(169 − 25) = 12; chord = 24 cm.

**Common errors.** Forgetting to double the half-chord.

### G4.3 Arcs and central angles

**Definition.** A **central angle** is subtended at the centre by an arc; the arc's measure equals the angle.

**Rules**
- Equal chords subtend equal central angles, and conversely.
- Arc length = (θ/360°) × 2πr.

**Worked example.** θ = 90°, r = 14: arc = (90/360) × 2 × 22/7 × 14 = 22 cm.

**Common errors.** Using the diameter in place of the radius.

### G4.4 Congruent circles

**Definition.** Circles are **congruent** if their radii are equal.

**Key facts**
1. Equal chords of congruent circles subtend equal angles at the centres.
2. Equal arcs of congruent circles subtend equal angles at the centres.

**Worked example.** Two circles of radius 5 cm are congruent regardless of position.

**Common errors.** Comparing chords of different circles without confirming the radii match.

---

## Unit G5 — Quadrilateral

### G5.1 Types and their properties

**Definition.** A **quadrilateral** is a closed four-sided figure.

**Key facts**
1. The four angles sum to 360°.
2. A diagonal splits it into two triangles.
3. Types: parallelogram, rectangle, rhombus, square, trapezium, kite.

**Worked example.** Three angles 80°, 100°, 90°: fourth = 360° − 270° = 90°.

**Common errors.** Using 180° as the angle sum.

### G5.2 The parallelogram and its converse tests

**Definition.** A **parallelogram** has both pairs of opposite sides parallel.

**Rules**
- Opposite sides equal; opposite angles equal; diagonals bisect each other.
- Converse tests: a quadrilateral is a parallelogram if (any one) opposite sides equal; opposite angles equal; diagonals bisect each other; one pair of opposite sides equal and parallel.

**Worked example.** Diagonals AC = 10 and BD = 8 bisect each other: they meet at distances 5 and 4 from the vertices; it is a parallelogram.

**Common errors.** Assuming equal diagonals in every parallelogram.

### G5.3 Rectangle, rhombus, square

**Definition.** **Rectangle:** parallelogram with a right angle. **Rhombus:** parallelogram with equal sides. **Square:** a rectangle and rhombus together.

**Key facts**
1. Rectangle: equal diagonals.
2. Rhombus: diagonals bisect at 90°.
3. Square: all of the above.

**Worked example.** A rhombus has diagonals 6 and 8; its side = √(3² + 4²) = 5.

**Common errors.** Saying rhombus diagonals are equal.

> **🧠 Mnemonic — diagonal properties**
> **"Rectangle Equal, Rhombus Right"**
> Rectangle — Equal diagonals
> Rhombus — diagonals meet at Right angles
> Square — both
> *Why it sticks:* R-E for Rectangle-Equal, R-R for Rhombus-Right.

### G5.4 Trapezium and kite

**Definition.** A **trapezium** has exactly one pair of parallel sides. A **kite** has two pairs of adjacent equal sides.

**Key facts**
1. Isosceles trapezium: non-parallel sides equal, diagonals equal.
2. Trapezium area = ½ (a + b) h.
3. Kite: diagonals cross at right angles; one diagonal bisects the other.

**Worked example.** Parallel sides 8 and 12, height 5: area = ½ × 20 × 5 = 50.

**Common errors.** Taking a slant side as height.

### G5.5 The mid-point theorem

**Definition.** In a quadrilateral, joining the mid-points of consecutive sides gives a parallelogram (Varignon). The theorem for triangles (see G2.6) also applies.

**Rules.** The line joining mid-points of two sides of a triangle is parallel to the third and half of it. The line through the mid-point of one side parallel to the base bisects the other side.

**Worked example.** Base 18 cm: mid-segment is 9 cm.

**Common errors.** Using it when the points are not mid-points.

---

## Unit G6 — Coordinate Geometry

### G6.1 Coordinates in a plane

**Definition.** Every point in the plane has a unique ordered pair (x, y); the **coordinate plane** is built from two perpendicular number lines.

**Key facts**
1. Quadrant signs as in A4.2.
2. Mid-point of (x₁, y₁) and (x₂, y₂) is ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** Mid-point of (2, 4) and (6, 8) = (4, 6).

**Common errors.** Subtracting instead of adding for the mid-point.

### G6.2 Distance between two points

**Definition.** The **distance formula** comes from Pythagoras.

**Rules.** d = √[(x₂ − x₁)² + (y₂ − y₁)²].

**Worked example.** A(1, 2), B(4, 6): d = √(9 + 16) = 5.

**Common errors.** Forgetting the square root; mixing the order of subtraction inside different brackets.

### G6.3 Slope of a line

**Definition.** The **slope** m of a line measures its steepness: rise over run.

**Rules**
- m = (y₂ − y₁)/(x₂ − x₁) = tan θ.
- Parallel lines have equal slopes; perpendicular lines have m₁ × m₂ = −1.
- Horizontal line m = 0; vertical line slope undefined.

**Worked example.** (1, 2) and (3, 8): m = 6/2 = 3.

**Common errors.** Taking run over rise; inconsistent order of points in numerator and denominator.

> **🧠 Mnemonic — slope**
> **"Rise over Run, Y over X"**
> Rise — change in y (vertical)
> Run — change in x (horizontal)
> *Why it sticks:* you must run before you rise, but the fraction puts rise on top.

### G6.4 Equations of lines parallel to the axes

**Definition.** A line parallel to the x-axis is y = b; parallel to the y-axis is x = a.

**Key facts**
1. x-axis itself: y = 0; y-axis: x = 0.
2. y = b has slope 0; x = a has undefined slope.

**Worked example.** The line through (3, 5) parallel to the y-axis is x = 3.

**Common errors.** Swapping x = a and y = b.

### G6.5 Intercepts

**Definition.** The **x-intercept** is where a line meets the x-axis (y = 0); the **y-intercept** is where it meets the y-axis (x = 0).

**Rules.** For x/a + y/b = 1 the intercepts are a and b.

**Worked example.** 2x + 3y = 6: y = 0 gives x = 3; x = 0 gives y = 2.

**Common errors.** Mixing which variable to set to zero.

---

## Unit G7 — Geometric Constructions

### G7.1 Perpendicular bisector

**Definition.** The **perpendicular bisector** of AB is the line at 90° through its mid-point.

**Steps.** With centres A and B and the same radius (more than half AB) draw arcs that meet at two points; join them. The line cuts AB at its mid-point at 90°.

**Worked example.** AB = 6 cm: arcs of radius 4 cm; the joining line meets AB at 3 cm from each end.

**Common errors.** Using a radius less than half AB; changing the compass opening between arcs.

### G7.2 Angle bisector

**Definition.** The **angle bisector** divides an angle into two equal parts.

**Steps.** Mark arcs on both arms from the vertex; from those points draw equal arcs that intersect inside the angle; join the vertex to the intersection.

**Worked example.** Bisecting 70° gives two 35° angles.

**Common errors.** Arcs that do not intersect (radius too small).

### G7.3 Constructing triangles from given conditions

**Definition.** A triangle is constructible from SSS, SAS, ASA, or RHS data.

**Key facts**
1. Draw a rough sketch first.
2. SSS requires the triangle inequality.
3. Keep construction arcs visible.

**Worked example.** SSS: 5, 6, 7 cm. Draw 6 cm base; arcs of 5 and 7 cm from the ends; they intersect at the apex.

**Common errors.** Erasing construction arcs; skipping the rough figure.

### G7.4 Dividing a line segment in a given ratio

**Definition.** A segment AB is divided internally in the ratio m : n by a point P such that AP : PB = m : n.

**Steps.** Draw a ray from A at an acute angle; mark m + n equal parts on it; join the last point to B; draw a line parallel to it from the m-th point to meet AB at P (basic proportionality).

**Worked example.** Divide AB = 9 cm in 2 : 3: mark 5 equal parts; P is the point from the 2nd mark, so AP = 3.6 cm, PB = 5.4 cm.

**Common errors.** Marking only m or n parts; joining the wrong mark.

---

## Unit G8 — Trigonometry

### G8.1 Trigonometric ratios of an acute angle

**Definition.** In a right triangle with angle θ: sin θ = opposite/hypotenuse; cos θ = adjacent/hypotenuse; tan θ = opposite/adjacent; cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.

**Key facts**
1. tan θ = sin θ / cos θ.
2. Sides: opposite, adjacent are with respect to θ; hypotenuse is always opposite the right angle.

**Worked example.** Right triangle 3, 4, 5, θ opposite the side 3: sin θ = 3/5, cos θ = 4/5, tan θ = 3/4.

**Common errors.** Mislabelling opposite and adjacent when the reference angle changes.

> **🧠 Mnemonic — SOH CAH TOA**
> **"SOH-CAH-TOA"**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant spells the three ratios in order.

### G8.2 Ratios of 0°, 30°, 45°, 60°, 90°

**Definition.** These are standard-angle values to be memorised.

**Rules (table)**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** sin 30° + cos 60° = 1/2 + 1/2 = 1.

**Common errors.** Swapping sin and cos values; claiming tan 90° = ∞ as a number (it is undefined).

> **🧠 Mnemonic — sine values**
> **"√0, √1, √2, √3, √4 over 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos is the same list reversed
> *Why it sticks:* numerators run 0 to 4 under square roots, all over 2.

### G8.3 Trigonometric identities

**Definition.** An **identity** is true for every admissible value of the angle.

**Rules**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ
- Complementary angles: sin(90° − θ) = cos θ; tan(90° − θ) = cot θ.

**Worked example.** Prove (1 − sin²θ) sec²θ = 1: LHS = cos²θ × 1/cos²θ = 1 ✓.

**Common errors.** Writing sin²θ as sin θ²; cancelling terms across a sum.

> **🧠 Mnemonic — Pythagorean identities**
> **"One plus the other becomes the third squared"**
> sin² + cos² = 1
> 1 + tan² = sec²
> 1 + cot² = cosec²
> *Why it sticks:* divide the first by cos² to get the second, by sin² to get the third.

### G8.4 Simple applications

**Definition.** Trigonometry finds unknown heights and distances using the **angle of elevation** (looking up) and **angle of depression** (looking down).

**Key facts**
1. Both are measured from the horizontal.
2. tan is used when height and base distance are involved.

**Worked example.** A tower is seen at 30° elevation from 20√3 m away: height = 20√3 × tan 30° = 20√3 × 1/√3 = 20 m.

**Common errors.** Measuring the angle from the vertical; using sin where tan is needed.

---

## Unit G9 — Mensuration

### G9.1 Area of a triangle (including Heron's formula)

**Definition.** Area measures the surface a figure covers.

**Rules**
- Area = ½ × base × height.
- **Heron's formula:** Area = √[s(s − a)(s − b)(s − c)], s = (a + b + c)/2.
- Equilateral triangle, side a: area = (√3/4) a².

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84.

**Common errors.** Using the semi-perimeter as the perimeter; slant height as the height.

### G9.2 Area of quadrilaterals

**Definition.** Areas of standard quadrilaterals.

**Rules**
- Rectangle = l × b; square = a²; parallelogram = base × height.
- Rhombus = ½ d₁d₂; trapezium = ½(a + b)h; kite = ½ d₁d₂.

**Worked example.** Rhombus diagonals 10 and 24: area = 120.

**Common errors.** Using the slant side for parallelogram area.

### G9.3 Area of circle, sector and segment

**Definition.** Circle area = πr²; circumference = 2πr.

**Rules**
- Sector area = (θ/360°) × πr²; arc length = (θ/360°) × 2πr.
- Segment area = sector area − triangle area (for the minor segment).

**Worked example.** r = 14, θ = 60°: sector = (1/6) × 22/7 × 196 = 102.67 cm².

**Common errors.** Using diameter in place of radius; forgetting units squared.

### G9.4 Surface area and volume of cube, cuboid, cylinder, cone and sphere

**Definition.** **Total surface area (TSA)** is the sum of all faces; **lateral/curved surface area (CSA)** excludes bases; **volume** is the space occupied.

**Rules (table)**

| Solid | CSA / LSA | TSA | Volume |
|---|---|---|---|
| Cube (a) | 4a² | 6a² | a³ |
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, l) | πrl | πr(r + l) | ⅓πr²h |
| Sphere (r) | 4πr² | 4πr² | ⁴⁄₃πr³ |

Slant height of a cone: l = √(r² + h²).

**Worked example.** Cylinder r = 7, h = 10: volume = (22/7) × 49 × 10 = 1540; CSA = 2 × 22/7 × 7 × 10 = 440.

**Common errors.** Using h instead of l for cone CSA; confusing the CSA and TSA formulas.

> **🧠 Mnemonic — which formula for which solid**
> **"Cone is a third of a Cylinder"**
> Cone volume = ⅓ × cylinder volume (same r, h)
> Sphere volume = ⁴⁄₃πr³; sphere surface = 4πr²
> *Why it sticks:* three cones of water fill one cylinder.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | kinds of set | "E-S-F-I-U" | E — Empty (no elements); S — Singleton (one element); F — Finite (countable); I — Infinite (never ends); U — Universal (everything in the discussion) |
| 2 | union vs intersection symbols | "U for Union, ∩ is the Cap that catches common" | ∪ — looks like the letter U: Union, everything together; ∩ — looks like a cap or an arch: only what lies under both |
| 3 | decimal type to number type | "End or Repeat = Rational; Neither = Irrational" | E — Ends (terminates) → rational; R — Repeats → rational; N — Neither ends nor repeats → irrational |
| 4 | rationalising a binomial surd | "Flip the middle sign" | F — Flip the sign between terms (a + √b becomes a − √b); M — Multiply top and bottom by that conjugate; S — Square difference in denominator: a² − b, no root left |
| 5 | exponent laws: operation drops one level | "Times adds, Divide subtracts, Power multiplies" | T — multiplication of same bases: ADD exponents; D — division of same bases: SUBTRACT exponents; P — power of a power: MULTIPLY exponents |
| 6 | degree names | "Can Lazy Queens Cut Bread" | C — Constant (degree 0); L — Linear (1); Q — Quadratic (2); C — Cubic (3); B — Biquadratic (4) |
| 7 | which value to substitute | "Zero of the divisor" | Z — set the divisor to Zero: x − a = 0; O — Obtain x = a; D — Derive the remainder by p(a) |
| 8 | sum and difference of cubes signs | "SOAP" | S — Same sign as the original (first bracket); O — Opposite sign (middle term of the quadratic); AP — Always Positive (last term) |
| 9 | signs in the four quadrants | "All Students Take Chocolate" (ASTC) | A — quadrant I: All of x, y positive; S — quadrant II: Sine (y) positive only; T — quadrant III: Tangent (both negative, ratio positive); C — quadrant IV: Cosine (x) positive only |
| 10 | Cramer's determinants | "Cover your own column" | D — original coefficients (a, b columns); Dₓ — replace the x-column (a) by constants (c); D_y — replace the y-column (b) by constants (c) |
| 11 | types of variation | "Direct Is Just Cool"** (D, I, J, C) | D — Direct: y = kx (ratio constant); I — Inverse: xy = k (product constant); J — Joint: z = kxy; C — Combined: z = kx/y |
| 12 | measures of central tendency | "Mean = Average, Median = Middle, Mode = Most" | Mean — add all and divide; Median — Middle of the sorted list; Mode — Most frequent |
| 13 | angle kinds by size | "A Real Oak Stands Rooted" | A — Acute (< 90°); R — Right (90°); O — Obtuse (90° to 180°); S — Straight (180°); R — Reflex (> 180°) |
| 14 | complementary vs supplementary | "C comes before S, 90 before 180" | C — Complementary: sum 90° (Corner); S — Supplementary: sum 180° (Straight) |
| 15 | angle pairs from a transversal | "F, Z, C shapes" | F — Corresponding angles (equal); Z — Alternate angles (equal); C (or U) — Co-interior angles (sum 180°) |
| 16 | triangle centres | "My Aunt Brings Pizza" | M — Medians → Centroid (balance point); A — Altitudes → Orthocentre; B — angle Bisectors → Incentre (inscribed circle); P — Perpendicular bisectors → Circumcentre (circumscribed circle) |
| 17 | congruence criteria | "SSS, SAS, ASA, AAS, RHS; never AAA or SSA" | SSS — Side-Side-Side; SAS — Side-Angle-Side (angle between); ASA — Angle-Side-Angle (side between); AAS — Angle-Angle-Side; RHS — Right-Hypotenuse-Side |
| 18 | sector vs segment | "Sector = Slice of pizza, Segment = Slice cut by a chord" | Sector — two radii bound it (like a pizza slice); Segment — one chord bounds it |
| 19 | diagonal properties | "Rectangle Equal, Rhombus Right" | Rectangle — Equal diagonals; Rhombus — diagonals meet at Right angles; Square — both |
| 20 | slope | "Rise over Run, Y over X" | Rise — change in y (vertical); Run — change in x (horizontal) |
| 21 | SOH CAH TOA | "SOH-CAH-TOA" | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 22 | sine values | "√0, √1, √2, √3, √4 over 2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1; cos is the same list reversed |
| 23 | Pythagorean identities | "One plus the other becomes the third squared" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |
| 24 | which formula for which solid | "Cone is a third of a Cylinder" | Cone volume = ⅓ × cylinder volume (same r, h); Sphere volume = ⁴⁄₃πr³; sphere surface = 4πr² |

---

## Sources

- Parent syllabus: `../MH_Class-09.md` §3.1 (MSBSHSE Std 9, 2026-27)
- Mathematics Part I (Algebra) and Part II (Geometry), Standard Nine, Balbharati, Pune
- Euclid-based geometry and standard school trigonometry results
