---
notes_for: school|TS|Class-09
board: Telangana State (SCERT Telangana / BSE Telangana)
level: Class 9 (Secondary)
subject: Mathematics
textbook: Mathematics, Class 9 (SCERT Telangana)
session: 2026-27
mnemonic_count: 22
last_written: 2026-10-06
---

# Telangana State Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../TS_Class-09.md`, section 3.1 · Textbook: **Mathematics, Class 9**, SCERT Telangana*

## How to use these notes

Each of the fifteen chapters is a `##` section; every sub-topic listed in the syllabus is its own `###` heading in the same order. Each gives definition, key facts, formulas, a worked example, common errors and, where there is a list to remember, a mnemonic marked 🧠. All mnemonics are collected at the end.

> ⚠️ Unverified — chapter titles and order follow the syllabus file, which itself is reported from published indexes and not confirmed against the textbook contents page. Standard textbook content is given for each sub-topic.

---

## Chapter 1 — Real Numbers

### 1.1 Rational numbers revisited

**Definition.** A **rational number** is a number that can be written as p/q where p and q are integers and q ≠ 0.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R (natural, whole, integers, rationals, reals).
2. Between any two rationals there are infinitely many rationals.
3. A rational has many equivalent forms (1/2 = 2/4 = 3/6); the **standard form** has gcd(p, q) = 1 and q > 0.
4. Mean of a and b, (a + b)/2, lies between them.

**Worked example.** Find three rationals between 1/3 and 1/2.
Write with denominator 24: 1/3 = 8/24, 1/2 = 12/24. Three between them: 9/24, 10/24, 11/24 = 3/8, 5/12, 11/24.

**Common errors**
- Treating 0 as not rational: 0 = 0/1 is rational.
- Allowing q = 0: p/0 is undefined.

> **🧠 Mnemonic — Number-system nesting**
> **"Nobody Wants Zero In Real Quiz"**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next, from the smallest to the largest.

### 1.2 Decimal expansion — terminating and non-terminating recurring

**Definition.** The decimal expansion of a rational p/q (by long division) either **terminates** (remainder becomes 0) or is **non-terminating recurring** (a block of digits repeats forever).

**Key facts**
1. A rational p/q in lowest terms has a terminating expansion iff the prime factors of q are only 2 and/or 5.
2. Otherwise the expansion is non-terminating recurring.
3. Bar notation: 1/3 = 0.3̅ (0.333…); 1/7 = 0.142857 repeating, period 6.
4. In long division by q, at most q − 1 different non-zero remainders can occur, so the repeating block has length < q.

**Worked example.** Without dividing, say if 7/40 terminates. 40 = 2³ × 5, only 2 and 5, so yes: 7/40 = 0.175.

**Common errors**
- Testing q before reducing: 21/30 = 7/10 terminates even though 30 contains 3.
- Writing 0.3̅ as 0.3.

### 1.3 Converting a recurring decimal to a fraction

**Rule.** Let x be the recurring decimal. Multiply by 10ⁿ (n = length of repeating block) so the repeating parts align, subtract, and solve.

**Worked example 1.** Express 0.6̅ as p/q.
Let x = 0.666…; 10x = 6.666…; 10x − x = 6 → 9x = 6 → x = 2/3.

**Worked example 2.** Express 0.47̅ (0.4777…) as p/q.
x = 0.4777…; 10x = 4.777…; 100x = 47.777…; 100x − 10x = 43 → 90x = 43 → x = 43/90.

**Worked example 3.** 0.001̅ ... let 0.001001… = x; 1000x = 1.001001…; 999x = 1 → x = 1/999.

**Common errors**
- Multiplying by 10 when the block has two digits (use 100).
- Not aligning the repeating blocks before subtracting.

### 1.4 Irrational numbers and their decimal expansion

**Definition.** An **irrational number** cannot be written as p/q (q ≠ 0); its decimal expansion is **non-terminating and non-recurring**.

**Key facts**
1. √2, √3, √5, π are irrational. √4 = 2 and √9 = 3 are rational.
2. If p is a prime, √p is irrational.
3. π = 22/7 is only an approximation; π is irrational (3.14159…).
4. Sum/product of a non-zero rational and an irrational is irrational. Sum/product of two irrationals may be rational: √2 × √2 = 2.
5. 0.101001000100001… (pattern, no repetition) is irrational.

**Worked example.** Classify 0.1010010001…, 2.5, √12, 0.3̅.
Irrational (non-recurring), rational (terminating), irrational (√12 = 2√3), rational (recurring).

**Common errors**
- Calling any non-terminating decimal irrational: it must also be non-recurring.
- Believing 22/7 equals π.

### 1.5 The real number line and successive magnification

**Definition.** Every real number corresponds to exactly one point on the **number line**, and each point to exactly one real number. Rational and irrational numbers together fill the line.

**Key facts**
1. **Successive magnification** locates a decimal: to place 5.37 magnify between 5 and 6 into 10 parts, then between 5.3 and 5.4 into 10 parts, and so on.
2. Infinite expansions are located by repeating the process; each step narrows the interval by a factor 10.

**Worked example.** Locate 2.665 in the interval 2 to 3: divide [2,3] in 10 parts → 2.6 to 2.7; divide again → 2.66 to 2.67; again → 2.665 is the midpoint.

**Common errors**
- Splitting the interval in unequal parts.
- Assuming a number such as 0.999… is not on the line; 0.9̅ = 1.

### 1.6 Representing √x geometrically

**Method (spiral/right-triangle construction).** To mark √n on the line: draw a unit-based right triangle; with legs a and b the hypotenuse = √(a² + b²). Use a compass to bring the hypotenuse back to the number line.

**Alternative for √x (x > 0).** Mark AB = x units, extend BC = 1 unit, so AC = x + 1. Find the midpoint O of AC and draw a semicircle with radius (x + 1)/2. Draw BD ⟂ AC at B meeting the semicircle at D. Then **BD = √x** (by the right-angle-in-a-semicircle property).

**Worked example.** Mark √2: take OA = 1, AB = 1 perpendicular at A; OB = √(1 + 1) = √2. Arc with centre O, radius OB cuts the line at √2. Next take BC = 1 perpendicular to OB: OC = √3, and so on.

**Common errors**
- Not placing the unit leg perpendicular to the previous hypotenuse.
- Using a different unit length for each triangle.

### 1.7 Operations on real numbers

**Key facts**
1. Real numbers obey closure, commutativity, associativity, distributivity, identities and inverses for + and ×.
2. Sum, difference, product, quotient (divisor ≠ 0) of a rational and an irrational is irrational (rational ≠ 0 for × and ÷).
3. Sum of two irrationals may be rational: (3 + √2) + (3 − √2) = 6.
4. Product: √a × √b = √(ab); √a / √b = √(a/b) for a, b > 0.
5. Identities with surds (a, b > 0): (√a + √b)(√a − √b) = a − b; (√a + √b)² = a + b + 2√(ab).

**Worked example.** Simplify (3 + √3)(2 + √2).
= 6 + 3√2 + 2√3 + √6.

**Common errors**
- Writing √a + √b = √(a + b).
- Writing √(a²+b²) = a + b.

### 1.8 Rationalising the denominator

**Definition.** **Rationalising** means multiplying numerator and denominator by a suitable number so the denominator becomes rational.

**Rules**
- 1/√a = √a/a.
- 1/(a + √b): multiply by (a − √b)/(a − √b) → (a − √b)/(a² − b).
- The **conjugate** of a + √b is a − √b.

**Worked example.** Rationalise 1/(√5 + √2).
= (√5 − √2)/((√5)² − (√2)²) = (√5 − √2)/3.

**Common errors**
- Multiplying only the denominator.
- Using the same sign (not the conjugate), which does not remove the root.

### 1.9 Laws of exponents for real numbers

**Laws** (a, b > 0; m, n rational):
1. aᵐ · aⁿ = aᵐ⁺ⁿ
2. (aᵐ)ⁿ = aᵐⁿ
3. aᵐ / aⁿ = aᵐ⁻ⁿ
4. aᵐ · bᵐ = (ab)ᵐ
5. a⁰ = 1; a⁻ⁿ = 1/aⁿ
6. a^(1/n) = ⁿ√a; a^(m/n) = (ⁿ√a)ᵐ

**Worked example.** Find 64^(2/3) and (81)^(−3/4).
64^(2/3) = (4³)^(2/3) = 4² = 16. 81^(−3/4) = (3⁴)^(−3/4) = 3⁻³ = 1/27.

**Common errors**
- Adding exponents when bases differ: 2³ × 3² ≠ 6⁵.
- (aᵐ)ⁿ confused with aᵐ·aⁿ.

> **🧠 Mnemonic — Exponent laws**
> **"Multiply — Add; Divide — Subtract; Power of power — Multiply"**
> Same base × : add exponents
> Same base ÷ : subtract exponents
> (aᵐ)ⁿ : multiply exponents
> *Why it sticks:* operation drops one level — × becomes +, ÷ becomes −, power becomes ×.

### 1.10 Surds

**Definition.** A **surd** is an irrational root of a rational number, ⁿ√a (a rational, root irrational). √2, ∛5 are surds; √9 and ∛8 are not.

**Key facts**
1. Order = n; radicand = a. Pure surd: √12; mixed surd: 2√3.
2. **Like surds** have the same irrational part and can be added: 2√3 + 5√3 = 7√3.
3. Simplify by taking out perfect squares: √72 = 6√2.
4. Compare surds by raising to a common power: compare √3 and ∛4 → 6th powers 27 and 16, so √3 > ∛4.

**Worked example.** Simplify 2√50 − 3√18 + √8.
= 2(5√2) − 3(3√2) + 2√2 = 10√2 − 9√2 + 2√2 = 3√2.

**Common errors**
- Adding unlike surds (√2 + √3 ≠ √5).
- Not reducing to simplest form before combining.

---

## Chapter 2 — Polynomials and Factorisation

### 2.1 Polynomial in one variable — degree, coefficients

**Definition.** A **polynomial in one variable x** is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with real coefficients and non-negative integer powers. The **degree** is the highest power of x with non-zero coefficient.

**Key facts**
1. Coefficient of each term is the number multiplying the power: in 3x² − 5x + 7, coefficients are 3, −5, 7.
2. Constant polynomial: degree 0 (non-zero constant). The zero polynomial has no defined degree.
3. √x + 2, 1/x + 1 are not polynomials (power not a whole number).

**Worked example.** Degree of 5x⁴ − 3x² + 2x⁷ − 1? Highest power 7 → degree 7.

**Common errors**
- Taking the first term, not the highest power, as degree.
- Counting x⁻¹ or x^(1/2) terms as polynomial terms.

### 2.2 Types by degree — linear, quadratic, cubic

**Definition.** Degree 1: **linear** (ax + b, a ≠ 0). Degree 2: **quadratic** (ax² + bx + c, a ≠ 0). Degree 3: **cubic** (ax³ + bx² + cx + d, a ≠ 0). Degree 4: biquadratic/quartic.

**Worked example.** x² − 4 is quadratic; 7x + 2 linear; x³ − x cubic; 5 is a constant polynomial.

**Common errors**
- Calling x(x + 1) linear because it looks short; expanded it is x² + x, quadratic.

> **🧠 Mnemonic — Names of polynomial degrees**
> **"Can Lions Quietly Climb"**
> C — Constant (0)
> L — Linear (1)
> Q — Quadratic (2)
> C — Cubic (3)
> *Why it sticks:* the initials follow degrees 0, 1, 2, 3.

### 2.3 Types by number of terms

**Definition.** **Monomial**: 1 term; **binomial**: 2 terms; **trinomial**: 3 terms.

**Worked example.** 5x² (monomial), x + 3 (binomial), x² + x + 1 (trinomial), x³ + x² + x + 1 (polynomial with four terms).

**Common errors**
- Confusing "number of terms" with "degree". x² + 1 is a binomial of degree 2.
- Not simplifying like terms first: x + x + 1 is a binomial 2x + 1.

### 2.4 Value and zero of a polynomial

**Definition.** The **value** of p(x) at x = a is p(a), found by substituting a. If p(a) = 0, then a is a **zero** (root) of p(x).

**Key facts**
1. A linear polynomial ax + b has exactly one zero, −b/a.
2. A polynomial of degree n has at most n zeros.
3. Zero of the polynomial vs. the zero polynomial are different ideas.

**Worked example.** p(x) = x² − 3x + 2. p(1) = 1 − 3 + 2 = 0 → 1 is a zero. p(2) = 4 − 6 + 2 = 0 → 2 is a zero. p(3) = 2.

**Common errors**
- Sign slips when substituting negative numbers: (−2)² = 4, not −4.

### 2.5 Remainder theorem

**Statement.** If p(x) is a polynomial of degree ≥ 1 and a is any real number, then when p(x) is divided by (x − a) the **remainder is p(a)**.

**Key facts**
1. For divisor (ax − b) the remainder is p(b/a).
2. For divisor (x + a) the remainder is p(−a).
3. Proof: p(x) = (x − a)q(x) + r; put x = a → r = p(a).

**Worked example.** Remainder when x³ + 3x² + 3x + 1 is divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.

**Common errors**
- Using p(a) for divisor x + a (should be p(−a)).

### 2.6 Factor theorem

**Statement.** (x − a) is a **factor** of p(x) iff p(a) = 0.

**Key facts**
1. Special case of the remainder theorem with remainder 0.
2. To find rational-root candidates for integer coefficients, test factors of the constant term.

**Worked example.** Show x − 1 is a factor of x³ − 3x² + 2x. p(1) = 1 − 3 + 2 = 0 ✓.

**Worked example 2.** Find k if x + 1 is a factor of x³ + kx² + 2x + 3. p(−1) = −1 + k − 2 + 3 = k = 0.

**Common errors**
- Writing the factor as (x + a) when the zero is a.

### 2.7 Factorisation of polynomials including cubics

**Method.** (1) Take out the common factor. (2) Use an identity. (3) For a quadratic ax² + bx + c, split the middle term: find two numbers with product ac and sum b. (4) For a cubic, find one zero by trial (factor theorem), divide, then factorise the quotient.

**Worked example 1.** Factorise 6x² + 5x − 6. ac = −36; numbers 9 and −4. 6x² + 9x − 4x − 6 = 3x(2x + 3) − 2(2x + 3) = (2x + 3)(3x − 2).

**Worked example 2.** Factorise x³ − 6x² + 11x − 6. p(1) = 0, so (x − 1) is a factor. Division gives x² − 5x + 6 = (x − 2)(x − 3). So (x − 1)(x − 2)(x − 3).

**Common errors**
- Stopping before the factors are irreducible.
- Wrong sign choice in splitting the middle term.

### 2.8 Algebraic identities

**Formulae**
1. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
2. (x + y)³ = x³ + y³ + 3xy(x + y)
3. (x − y)³ = x³ − y³ − 3xy(x − y)
4. x³ + y³ = (x + y)(x² − xy + y²)
5. x³ − y³ = (x − y)(x² + xy + y²)
6. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)
7. If x + y + z = 0 then x³ + y³ + z³ = 3xyz.

**Worked example.** Evaluate 103³ using (100 + 3)³ = 10⁶ + 3·10⁴·3 + 3·100·9 + 27 = 1,000,000 + 90,000 + 2,700 + 27 = 1,092,727.

**Common errors**
- Using (x + y)³ = x³ + y³ (missing the middle terms).
- Sign error in x³ − y³: the second factor has + xy.

> **🧠 Mnemonic — Sum/difference of cubes signs**
> **"SOAP"** (same, opposite, always positive)
> S — Same sign as the cubes' sign in the first bracket: x³ ± y³ → (x ± y)
> O — Opposite sign in the middle term of the quadratic: ∓ xy
> AP — Always Positive last term: + y²
> *Why it sticks:* soap cleans every cube factorisation — the last sign is never negative.

### 2.9 Applications

**Uses.** Evaluate numerical expressions quickly; factorise to simplify fractions; prove a³ + b³ + c³ = 3abc when a + b + c = 0.

**Worked example.** Find 28³ + (−15)³ + (−13)³. Sum 28 − 15 − 13 = 0, so value = 3 × 28 × (−15) × (−13) = 16,380.

**Common errors**
- Applying identity 7 when x + y + z ≠ 0.

---

## Chapter 3 — The Elements of Geometry

### 3.1 The history of geometry — Egypt, Babylon, India, Greece

**Key facts**
1. **Egypt:** geometry arose from re-marking field boundaries after Nile floods and from pyramid building; they knew formulae for areas and volumes (e.g. frustum of a pyramid).
2. **Babylon:** clay tablets show knowledge of Pythagorean triples and area calculation.
3. **India:** the **Sulba Sutras** (Baudhayana, Apastamba, Katyayana) give altar constructions and a statement of the Pythagorean relation; Aryabhata, Brahmagupta and Bhaskara later advanced geometry and mensuration.
4. **Greece:** Thales, Pythagoras and others turned geometry into a deductive science; Euclid (c. 300 BCE) organised it in the *Elements*.

> ⚠️ Unverified — exact dates of the Sulba Sutras are debated; they are usually placed between about 800 and 200 BCE.

**Common errors**
- Saying geometry began only in Greece; the Greeks introduced **proof**, not the practical geometry.

> **🧠 Mnemonic — Order of the geometry traditions**
> **"Every Bright Idea Grows"**
> E — Egypt (practical, surveying)
> B — Babylon (tablets)
> I — India (Sulba Sutras)
> G — Greece (proof)
> *Why it sticks:* the initials say that ideas grow from practice to proof.

### 3.2 Euclid's *Elements*

**Definition.** The ***Elements*** is a work of 13 books by Euclid of Alexandria that builds geometry from a small set of definitions, axioms and postulates by logical deduction.

**Key facts**
1. 13 books, 465 propositions (statements and constructions).
2. Starting point: undefined terms (point, line, plane) plus definitions, then axioms and postulates, then theorems.
3. It was the model for later axiomatic mathematics.

**Common errors**
- Calling Euclid the "inventor" of all geometry; he systematised existing knowledge.

### 3.3 Definitions, axioms and postulates

**Definition.** A **definition** names a concept. An **axiom** (common notion) is an assumption used throughout mathematics; a **postulate** is an assumption specific to geometry. Both are accepted without proof.

**Euclid's definitions (examples)**
- A point is that which has no part.
- A line is breadthless length.
- The ends of a line are points.
- A surface is that which has length and breadth only.

**Euclid's axioms**
1. Things equal to the same thing are equal to one another.
2. If equals are added to equals, the wholes are equal.
3. If equals are subtracted from equals, the remainders are equal.
4. Things which coincide with one another are equal to one another.
5. The whole is greater than the part.
6. Things which are double of the same things are equal to one another.
7. Things which are halves of the same things are equal to one another.

**Worked example.** If AB = CD, then AB + BC = CD + BC (axiom 2) ⇒ AC = BD when the points are in order.

**Common errors**
- Treating a theorem as an axiom; theorems must be proved.
- Saying "axioms are provable"; they are assumed.

> **🧠 Mnemonic — Euclid's axioms in brief**
> **"SAS-CWDH"** — Same, Add, Subtract, Coincide, Whole, Double, Half
> S — Same thing → equal to each other
> A — Add equals to equals
> S — Subtract equals from equals
> C — Coincide → equal
> W — Whole > part
> D — Doubles of same are equal
> H — Halves of same are equal
> *Why it sticks:* seven key words give the seven axioms in order.

### 3.4 Euclid's five postulates

1. A straight line may be drawn from any point to any other point.
2. A terminated line can be produced indefinitely.
3. A circle can be drawn with any centre and any radius.
4. All right angles are equal to one another.
5. If a straight line falling on two straight lines makes the interior angles on the same side of it together less than two right angles, the two lines, if produced indefinitely, meet on that side.

**Key facts**
- Postulate 5 is the **parallel postulate**; it is much longer and less obvious than the others, which led mathematicians to try (unsuccessfully) to prove it from the first four.

**Common errors**
- Writing "two right angles = 180°" but forgetting "on the same side" in postulate 5.

> **🧠 Mnemonic — The five postulates**
> **"Join, Produce, Circle, Right, Fifth"**
> Join — line between any two points
> Produce — extend a line segment
> Circle — any centre, any radius
> Right — all right angles equal
> Fifth — interior angles < 180° → lines meet
> *Why it sticks:* the verbs are the five things you may do in order.

### 3.5 The parallel postulate and non-Euclidean geometry (informal)

**Key facts**
1. Playfair's version: through a point not on a given line there is exactly one line parallel to the given line.
2. Attempts to prove the fifth postulate failed; in the 19th century Gauss, Bolyai and Lobachevsky (and Riemann) built consistent **non-Euclidean geometries** by changing it.
3. On a sphere there are no parallel lines (great circles meet); angle sums of triangles exceed 180°. In hyperbolic geometry more than one parallel exists and the sum is less than 180°.

**Common errors**
- Claiming Euclidean geometry is "wrong"; it is correct for flat surfaces. Other geometries describe other surfaces.

### 3.6 Theorem, proof and the axiomatic method

**Definition.** A **theorem** is a statement proved from axioms, definitions and previously proved theorems. A **proof** is a logical chain of such steps.

**Key facts**
1. Axiomatic method: undefined terms → definitions → axioms/postulates → theorems.
2. A good proof states **Given**, **To prove**, **Construction**, **Proof**.

**Worked example.** Theorem: two distinct lines cannot have more than one point in common. Proof: if they had two points P and Q, two different lines would pass through both, contradicting that a unique line passes through two points (postulate 1 and axiom). Hence the lines share at most one point.

**Common errors**
- Using the thing to be proved inside the proof (circular reasoning).

### 3.7 Equivalent versions of the fifth postulate

**Key facts**
1. **Playfair's axiom:** for every line l and point P not on l, there is a unique line through P parallel to l.
2. This is logically equivalent to Euclid's fifth postulate (given the other postulates).
3. Other equivalent forms: the angle sum of a triangle is 180°; two lines parallel to a third are parallel to each other.

**Worked example.** Using Playfair: two intersecting lines cannot both be parallel to a third line, since that would give two parallels through the point of intersection.

**Common errors**
- Confusing "equivalent" with "same wording"; they are different statements with the same logical strength.

---

## Chapter 4 — Lines and Angles

### 4.1 Basic terms revisited

**Definitions.** A **point** has position, no size. A **line** extends endlessly both ways; a **line segment** has two endpoints; a **ray** has one. An **angle** is formed by two rays with a common endpoint (vertex). Types: acute (<90°), right (90°), obtuse (90°–180°), straight (180°), reflex (180°–360°), complete (360°).

**Key facts**
1. Collinear points lie on one line.
2. Angle is measured in degrees (°).

**Common errors**
- Calling an angle of exactly 90° acute.

### 4.2 Pairs of angles

**Definitions**
- **Complementary:** sum 90°. **Supplementary:** sum 180°.
- **Adjacent angles:** common vertex, common arm, non-common arms on opposite sides of the common arm.
- **Linear pair:** adjacent angles whose non-common arms form a line; sum 180°.
- **Vertically opposite angles:** formed by two intersecting lines, opposite each other.

**Worked example.** Find the angle whose supplement is 3 times its complement.
180 − x = 3(90 − x) ⇒ 180 − x = 270 − 3x ⇒ 2x = 90 ⇒ x = 45°.

**Common errors**
- Calling every adjacent pair a linear pair; the sum must be 180°.

> **🧠 Mnemonic — Complementary vs supplementary**
> **"C comes before S, 90 comes before 180"**
> C — Complementary → 90°
> S — Supplementary → 180°
> *Why it sticks:* alphabetical order matches numerical order.

### 4.3 The linear pair axiom and the vertically-opposite-angles theorem

**Linear pair axiom.** If a ray stands on a line, the two adjacent angles so formed sum to 180°. Conversely, if two adjacent angles sum to 180°, their non-common arms form a line.

**Theorem.** If two lines intersect, the vertically opposite angles are equal.

**Proof.** Lines AB and CD meet at O. ∠AOC + ∠COB = 180° (linear pair) and ∠COB + ∠BOD = 180°. So ∠AOC = ∠BOD. Similarly ∠COB = ∠AOD.

**Worked example.** Two lines meet; one angle = 3x, vertically opposite = 2x + 20°. 3x = 2x + 20 ⇒ x = 20, angle = 60°, adjacent angle = 120°.

**Common errors**
- Equating adjacent angles instead of vertically opposite ones.

### 4.4 Parallel lines and the transversal

**Definition.** A **transversal** is a line that intersects two or more lines at distinct points. Eight angles are formed.

**Pairs of angles**
- Corresponding: ∠1 = ∠5 etc.
- Alternate interior: equal.
- Interior angles on the same side: supplementary.

**Theorems (axiom and converses).**
1. If a transversal cuts two parallel lines, each pair of **corresponding angles** is equal (axiom). Converse: if corresponding angles are equal, the lines are parallel.
2. If lines are parallel, **alternate interior angles** are equal. Converse holds.
3. If lines are parallel, **interior angles on the same side** of the transversal sum to 180°. Converse holds.

**Worked example.** AB ∥ CD, transversal makes ∠ = 70° as an alternate angle; the co-interior angle is 180° − 70° = 110°.

**Common errors**
- Using these properties when lines are not stated to be parallel.
- Mixing up alternate and co-interior angle relations.

> **🧠 Mnemonic — Transversal angle relations**
> **"F, Z, C"** shapes
> F — Corresponding angles equal
> Z — Alternate angles equal
> C — Co-interior angles add to 180°
> *Why it sticks:* trace the letter on the figure to find the angle pair.

### 4.5 Lines parallel to the same line

**Theorem.** Lines which are parallel to the same line are parallel to each other.

**Proof idea.** Let l ∥ m and n ∥ m; draw a transversal t. Corresponding angles ∠1 = ∠2 (l ∥ m) and ∠2 = ∠3 (m ∥ n), so ∠1 = ∠3, hence l ∥ n by the converse.

**Common errors**
- Applying it to lines in three dimensions where non-parallel skew lines can exist.

### 4.6 The angle sum property of a triangle proved

**Theorem.** The sum of the angles of a triangle is 180°.

**Proof.** In △ABC draw a line PQ through A parallel to BC. ∠PAB = ∠B (alternate), ∠QAC = ∠C (alternate). ∠PAB + ∠BAC + ∠QAC = 180° (straight line) ⇒ ∠A + ∠B + ∠C = 180°.

**Worked example.** Angles in ratio 2 : 3 : 4. 9k = 180 ⇒ k = 20; angles 40°, 60°, 80°.

**Common errors**
- Forgetting that the proof uses the parallel postulate.

### 4.7 Exterior angle theorem proved

**Theorem.** If a side of a triangle is produced, the exterior angle equals the sum of the two **interior opposite angles**.

**Proof.** ∠ACD + ∠ACB = 180° (linear pair); ∠A + ∠B + ∠ACB = 180°. So ∠ACD = ∠A + ∠B.

**Key facts.** An exterior angle is greater than either interior opposite angle.

**Worked example.** Interior opposite angles 50° and 65° ⇒ exterior angle = 115°.

**Common errors**
- Adding the adjacent interior angle instead of the two opposite ones.

---

## Chapter 5 — Co-Ordinate Geometry

### 5.1 The Cartesian plane

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines: the **x-axis** (horizontal) and **y-axis** (vertical), meeting at the **origin** O(0, 0). It is divided into four **quadrants**.

**Key facts**
1. Quadrant I: (+, +); II: (−, +); III: (−, −); IV: (+, −).
2. Named after René Descartes.
3. Points on axes belong to no quadrant.

**Common errors**
- Numbering quadrants clockwise; they run anticlockwise.

> **🧠 Mnemonic — Signs in the four quadrants**
> **"++, −+, −−, +−"** (go anticlockwise from quadrant I)
> I — x positive, y positive
> II — x negative, y positive
> III — both negative
> IV — x positive, y negative
> *Why it sticks:* go anticlockwise; only x flips first, then y, then x again.

### 5.2 Ordered pairs and coordinates

**Definition.** A point is located by an **ordered pair (x, y)**; x is the **abscissa** (distance from the y-axis), y is the **ordinate** (distance from the x-axis).

**Key facts**
1. (a, b) ≠ (b, a) unless a = b.
2. Origin: (0, 0).

**Worked example.** A is 3 units right of the y-axis and 2 below the x-axis: A = (3, −2).

**Common errors**
- Reversing x and y.

### 5.3 Plotting a point and reading its coordinates

**Method.** Start at the origin, move x units horizontally (right if positive), then y units vertically (up if positive); mark the point. To read: drop perpendiculars to the axes.

**Worked example.** Plot P(−2, 3): 2 left, 3 up → quadrant II.

**Common errors**
- Counting from the previous point rather than from the origin.

### 5.4 Points on the axes

**Key facts**
1. A point on the x-axis: (a, 0). On the y-axis: (0, b).
2. x-axis equation y = 0; y-axis equation x = 0.
3. Reflection in x-axis: (x, y) → (x, −y); in y-axis: (x, y) → (−x, y).

**Worked example.** (−4, 0) lies on the negative x-axis, not in any quadrant.

**Common errors**
- Saying (0, 5) is on the x-axis; it is on the y-axis.

### 5.5 Plotting a linear relation from a table

**Method.** Choose x values, compute y from the relation, tabulate, plot the pairs.

**Worked example.** y = 2x + 1.
| x | −1 | 0 | 1 | 2 |
|---|---|---|---|---|
| y | −1 | 1 | 3 | 5 |
Plot (−1,−1), (0,1), (1,3), (2,5); they are collinear.

**Common errors**
- An arithmetic slip gives one point off the line; all points must be collinear.

### 5.6 The graph of a straight line (introductory)

**Key facts**
1. The graph of y = mx + c is a straight line; two points determine it (a third checks).
2. Slope-intercept idea: c is where the line cuts the y-axis.
3. y = k is horizontal; x = k is vertical.

**Worked example.** y = x passes through (0,0), (1,1), (2,2), bisecting quadrants I and III.

**Common errors**
- Joining points with a freehand curve; use a ruler.

### 5.7 Distance concepts (informal)

**Rules**
- Distance between points on the same horizontal line (a, y) and (b, y) = |b − a|; on the same vertical line = |y₂ − y₁|.
- Distance from the x-axis = |y|; from the y-axis = |x|.
- General distance (preview, uses Pythagoras): d = √((x₂ − x₁)² + (y₂ − y₁)²).

**Worked example.** Distance between (1, 2) and (4, 6) = √(9 + 16) = 5.

**Common errors**
- Forgetting absolute value, giving a negative distance.

---

## Chapter 6 — Linear Equations in Two Variables

### 6.1 The general form ax + by + c = 0

**Definition.** A **linear equation in two variables** is ax + by + c = 0 with a, b, c real and a, b not both zero.

**Key facts**
1. Convert to this form: 3x = 5 − 2y ⇒ 3x + 2y − 5 = 0 (a = 3, b = 2, c = −5).
2. Highest power of each variable is 1; no xy term.

**Common errors**
- Saying x + y² = 3 is linear.

### 6.2 Solutions — infinitely many

**Definition.** A **solution** is a pair (x, y) that makes the equation true.

**Key facts**
1. Every linear equation in two variables has infinitely many solutions.
2. Each solution is a point on its graph; every point on the graph is a solution.

**Worked example.** x + 2y = 6: (0,3), (2,2), (6,0), (−2,4) are all solutions.

**Common errors**
- Seeking a unique solution from one equation.

### 6.3 Graph of a linear equation

**Method.** Find at least two (preferably three) solutions, plot, join with a straight line, extend.

**Worked example.** 2x + y = 4: points (0,4), (2,0), (1,2); line through them.

**Common errors**
- Plotting only one point.

### 6.4 Equations of lines parallel to the axes

**Key facts**
1. x = a is a vertical line parallel to the y-axis at distance |a|.
2. y = b is a horizontal line parallel to the x-axis.
3. In two variables, x = 3 means x + 0·y − 3 = 0.

**Worked example.** x = −2 is vertical through (−2, 0), (−2, 5), etc.

**Common errors**
- Swapping which axis the line is parallel to.

> **🧠 Mnemonic — Which line is which**
> **"x = vertical, y = horizontal: X marks a Vertical stick, Y lies Horizontal"**
> x = a → vertical line (parallel to y-axis)
> y = b → horizontal line (parallel to x-axis)
> *Why it sticks:* the equation names the coordinate that stays fixed, so the line runs along the other axis.

### 6.5 Simultaneous linear equations — graphical solution

**Method.** Draw both lines on the same axes; the **point of intersection** is the solution.

**Worked example.** x + y = 5 and x − y = 1. Lines through (0,5),(5,0) and (0,−1),(1,0); they cross at (3, 2). Check: 3 + 2 = 5, 3 − 2 = 1 ✓.

**Common errors**
- Drawing without a common scale; inaccurate intersection.

### 6.6 Consistent and inconsistent systems

**Rules** for a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0:
1. a₁/a₂ ≠ b₁/b₂: lines intersect — **consistent, unique solution**.
2. a₁/a₂ = b₁/b₂ = c₁/c₂: coincident lines — consistent, **infinitely many solutions**.
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂: parallel lines — **inconsistent, no solution**.

**Worked example.** 2x + 3y = 5 and 4x + 6y = 12: ratios 1/2 = 1/2 ≠ 5/12 ⇒ no solution.

**Common errors**
- Comparing a₁/b₁ with a₂/b₂ instead of a₁/a₂ with b₁/b₂.

> **🧠 Mnemonic — Nature of solutions of a pair of lines**
> **"Different, Same, Same-but-shifted" — "Ek, Anant, Koi nahin"** (One, Infinite, None)
> Ratios a, b unequal → intersect → one solution
> All three ratios equal → coincide → infinitely many
> a, b ratios equal but c differs → parallel → none
> *Why it sticks:* the rhyme counts the solutions 1, ∞, 0.

### 6.7 Applications and word problems

**Method.** (1) Name the unknowns. (2) Form two equations. (3) Solve (graphically, or by substitution/elimination). (4) Check against the story.

**Worked example.** The sum of two numbers is 20 and their difference is 6. x + y = 20, x − y = 6 ⇒ x = 13, y = 7.

**Worked example 2.** A pen costs ₹5 more than a pencil; 2 pens and 3 pencils cost ₹60. Let pencil p, pen p + 5: 2(p + 5) + 3p = 60 ⇒ 5p = 50 ⇒ p = 10; pen ₹15.

**Common errors**
- Defining unknowns without units and then forming the wrong equation.
- Not checking that the answer is sensible (a negative price or count).

---

## Chapter 7 — Triangles

### 7.1 Congruence of triangles — SAS, ASA, AAS, SSS and RHS

**Definition.** Two triangles are **congruent** if they have exactly the same shape and size: all corresponding sides and angles are equal. Notation △ABC ≅ △PQR (order of vertices shows correspondence).

**Criteria**
1. **SAS:** two sides and the included angle equal (axiom).
2. **ASA:** two angles and the included side equal (theorem).
3. **AAS:** two angles and a non-included side equal (follows from ASA and the angle sum).
4. **SSS:** three sides equal.
5. **RHS:** right angle, hypotenuse and one side equal (right triangles).

**Worked example.** In a quadrilateral ABCD, AB = CD and AD = BC. Prove △ABC ≅ △CDA. AC is common; AB = CD, BC = DA ⇒ SSS ✓.

**Common errors**
- **SSA/ASS** is **not** a valid criterion (except in the RHS special case).
- **AAA** shows similarity, not congruence.
- Writing the vertices in the wrong order.

> **🧠 Mnemonic — Congruence tests**
> **"SAS, ASA, AAS, SSS, RHS"**
> SAS — Side, included Angle, Side
> ASA — Angle, included Side, Angle
> AAS — Angle, Angle, non-included Side
> SSS — three Sides
> RHS — Right angle, Hypotenuse, Side
> *Why it sticks:* SSA and AAA are the two orderings that do not work; remember to avoid them.

### 7.2 CPCT

**Definition.** **CPCT** = **C**orresponding **P**arts of **C**ongruent **T**riangles are equal.

**Key facts**
1. Use it only **after** proving the triangles congruent.
2. It gives equal sides and angles to prove other results (e.g. isosceles base angles, diagonal properties).

**Worked example.** AB and CD bisect each other at O. In △AOC and △BOD: AO = BO, ∠AOC = ∠BOD (vertical), CO = DO ⇒ SAS ⇒ AC = BD (CPCT).

**Common errors**
- Applying CPCT before establishing congruence.
- Matching the wrong corresponding parts.

### 7.3 Properties of the isosceles triangle and its converse

**Theorem 1.** Angles opposite equal sides of a triangle are equal.
**Proof.** In △ABC with AB = AC, draw the bisector AD of ∠A. △ABD ≅ △ACD (SAS) ⇒ ∠B = ∠C (CPCT).

**Theorem 2 (converse).** Sides opposite equal angles are equal.

**Key facts**
1. Each angle of an equilateral triangle = 60°.
2. In an isosceles triangle the bisector of the vertex angle bisects the base and is perpendicular to it.

**Worked example.** In an isosceles triangle with vertex angle 40°, each base angle = (180 − 40)/2 = 70°.

**Common errors**
- Assuming the converse needs no proof.
- Stating "the base angles equal" without naming which sides are equal.

### 7.4 Inequalities in a triangle

**Theorems**
1. If two sides of a triangle are unequal, the **angle opposite the longer side is larger**.
2. In a triangle, the **side opposite the larger angle is longer**.
3. **Triangle inequality:** the sum of any two sides is greater than the third side.

**Rule (existence).** Sides a, b, c form a triangle iff a + b > c, b + c > a, c + a > b.

**Worked example.** Can 3, 4, 8 be sides? 3 + 4 = 7 < 8 ⇒ No.

**Worked example 2.** Two sides 5 and 9: the third side x satisfies 4 < x < 14.

**Common errors**
- Checking only one inequality, or using ≥ (equal gives a degenerate triangle).
- Thinking the longest side faces the smallest angle.

> **🧠 Mnemonic — Longest side vs largest angle**
> **"Big faces Big"**
> Longest side ↔ largest angle (opposite)
> Shortest side ↔ smallest angle
> *Why it sticks:* picture the biggest person standing opposite the biggest door.

### 7.5 Construction and proof exercises

**Method.** For a proof: draw a neat figure, write Given and To Prove, add construction if needed, state each step with its reason (SAS, CPCT, etc.), end with "Hence proved".

**Worked example.** Prove that the bisector of the vertex angle of an isosceles triangle is the perpendicular bisector of the base. In △ABC, AB = AC; AD bisects ∠A meeting BC at D. △ABD ≅ △ACD (SAS: AB = AC, ∠BAD = ∠CAD, AD common). So BD = DC and ∠ADB = ∠ADC = 90° (equal, linear pair).

**Common errors**
- Missing reasons against the steps.
- Using the conclusion in the proof.

---

## Chapter 8 — Quadrilaterals

### 8.1 Angle sum property of a quadrilateral

**Theorem.** The sum of the four angles of a quadrilateral is 360°.

**Proof.** Draw diagonal AC dividing ABCD into two triangles, each with angle sum 180° ⇒ 360°.

**Worked example.** Angles in ratio 1 : 2 : 3 : 4: 10k = 360, k = 36°; angles 36°, 72°, 108°, 144°.

**Common errors**
- Applying the 360° rule to a self-crossing figure.

### 8.2 Types of quadrilateral and their defining properties

**Definitions**
- **Trapezium:** one pair of parallel sides.
- **Parallelogram:** both pairs of opposite sides parallel.
- **Rectangle:** parallelogram with one right angle.
- **Rhombus:** parallelogram with all four sides equal.
- **Square:** rectangle with all sides equal (also a rhombus with a right angle).
- **Kite:** two pairs of adjacent sides equal.

**Key facts.** Every square is a rectangle and a rhombus; every rectangle and rhombus is a parallelogram; but not conversely.

**Common errors**
- Saying a rectangle is a rhombus.

> **🧠 Mnemonic — Family of quadrilaterals**
> **"Square Rules Rhombus, Rectangle, Parallelogram, Trapezium"**
> Square ⊂ Rhombus, Rectangle ⊂ Parallelogram ⊂ Trapezium (in the Indian treatment where a trapezium has at least one parallel pair)
> *Why it sticks:* the king (square) has every property of the ones listed after it.

### 8.3 The parallelogram — properties proved, and the converses

**Theorems**
1. A diagonal divides a parallelogram into two congruent triangles.
2. In a parallelogram, **opposite sides are equal**; converse: if opposite sides of a quadrilateral are equal, it is a parallelogram.
3. **Opposite angles are equal**; converse holds.
4. **Diagonals bisect each other**; converse: a quadrilateral whose diagonals bisect each other is a parallelogram.
5. Adjacent angles are supplementary.

**Proof of 2.** ABCD with AB ∥ DC, AD ∥ BC; diagonal AC. ∠BAC = ∠DCA, ∠BCA = ∠DAC (alternate), AC common ⇒ △ABC ≅ △CDA (ASA) ⇒ AB = DC and BC = AD.

**Worked example.** In parallelogram ABCD, ∠A = 65°. ∠C = 65°, ∠B = ∠D = 115°.

**Common errors**
- Using "one pair of opposite sides equal" to claim a parallelogram (need also them parallel).

### 8.4 The diagonal properties of rectangle, rhombus and square

**Theorems**
1. **Rectangle:** diagonals are equal and bisect each other. Converse: a parallelogram with equal diagonals is a rectangle.
2. **Rhombus:** diagonals bisect each other **at right angles** (and bisect the angles). Converse: a parallelogram whose diagonals are perpendicular is a rhombus.
3. **Square:** diagonals are equal, bisect each other at right angles.

**Worked example.** Rhombus diagonals 16 and 12. Half-diagonals 8 and 6 form a right triangle, so side = √(64 + 36) = 10.

**Common errors**
- Saying rectangle diagonals are perpendicular (that is a rhombus property).

> **🧠 Mnemonic — Diagonal properties**
> **"Rect-Equal, Rhom-Right"**
> Rectangle — diagonals Equal
> Rhombus — diagonals at Right angles
> Square — both
> *Why it sticks:* the first letters of each shape pair with the first letter of its property.

### 8.5 The mid-point theorem and its converse

**Theorem.** The line segment joining the mid-points of two sides of a triangle is **parallel to the third side** and is **half of it**.

**Converse.** The line through the mid-point of one side of a triangle, parallel to another side, bisects the third side.

**Formula.** In △ABC with D, E midpoints of AB, AC: DE ∥ BC and DE = ½ BC.

**Worked example.** If BC = 12 cm then DE = 6 cm.

**Common errors**
- Applying it when only one point is a midpoint (use the converse instead).

### 8.6 Conditions for a quadrilateral to be a parallelogram

A quadrilateral is a parallelogram if any one holds:
1. Both pairs of opposite sides are parallel.
2. Both pairs of opposite sides are equal.
3. Both pairs of opposite angles are equal.
4. Diagonals bisect each other.
5. One pair of opposite sides is **equal and parallel**.

**Worked example.** In △ABC, E and F are midpoints of AB and AC; EF is extended to G with FG = EF. In quadrilateral AGCE the diagonals AC and EG bisect each other at F (AF = FC, EF = FG), so AECG is a parallelogram.

**Common errors**
- Using "one pair equal" without "parallel".

---

## Chapter 9 — Statistics

### 9.1 Collection and presentation of data

**Definition.** **Data** are facts or figures collected for a purpose. **Primary** data are collected by the investigator; **secondary** data from existing sources. **Raw data** is unorganised; **range** = highest − lowest.

**Key facts.** Data can be presented as a list, a table, or a graph.

**Common errors**
- Mixing up primary and secondary data.

### 9.2 Grouped and ungrouped frequency distribution

**Definitions.** **Frequency** = number of times an observation occurs. A **frequency distribution table** lists values with their frequencies. In a **grouped** distribution observations are in **class intervals**.

**Key facts**
1. **Class width** = upper limit − lower limit.
2. **Class mark** = (upper + lower limit)/2.
3. **Cumulative frequency** = running total.
4. Use **tally marks** in groups of five.
5. Inclusive classes (10–19) must be converted to exclusive (9.5–19.5) for graphs.

**Worked example.** Marks: 5, 7, 7, 8, 5, 9, 7. Table: 5→2, 7→3, 8→1, 9→1; total 7.

**Common errors**
- Counting a boundary value in two classes.

### 9.3 Graphical representation — bar graph, histogram, frequency polygon

**Bar graph.** Equal-width separated bars; height shows frequency for **discrete** categories.

**Histogram.** Adjacent rectangles for a **continuous** grouped distribution; **no gaps**; class intervals on the x-axis. For **equal widths**, height = frequency. For **unequal widths**, height = **adjusted frequency** = (frequency ÷ class width) × (smallest class width).

**Frequency polygon.** Join the mid-points of the tops of the histogram bars; close the polygon at both ends on the x-axis at imaginary classes of zero frequency.

**Worked example.** Classes 10–20 (f = 8), 20–30 (f = 12), 30–50 (f = 10); smallest width 10. Heights: 8, 12, 10 ÷ 20 × 10 = 5.

**Common errors**
- Using frequency as height for unequal intervals.
- Leaving gaps between histogram bars.

### 9.4 Measures of central tendency — mean (direct, assumed mean, step-deviation), median and mode

**Mean (ungrouped).** x̄ = Σx / n.

**Mean (grouped).**
- Direct: x̄ = Σfx / Σf, where x is the class mark.
- Assumed mean (a): x̄ = a + Σfd / Σf, d = x − a.
- Step deviation: x̄ = a + h × Σfu / Σf, u = (x − a)/h, h = class width.

**Median.** Arrange in order. n odd: middle value, the ((n+1)/2)th. n even: mean of (n/2)th and (n/2 + 1)th. For grouped data: Median = l + [(n/2 − cf)/f] × h.

**Mode.** The value with the highest frequency. For grouped data: Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.

**Empirical relation.** Mode = 3 Median − 2 Mean.

> ⚠️ Unverified — the grouped median and mode formulas are standard in Class 10; whether the Class 9 Telangana book requires them for grouped data is not confirmed here.

**Worked example (mean).** 5, 8, 10, 12, 15: Σ = 50, n = 5, mean = 10; median = 10.

**Worked example (step deviation).**
Classes 0–10, 10–20, 20–30; f = 4, 6, 10. Marks x = 5, 15, 25; a = 15, h = 10; u = −1, 0, 1; fu = −4, 0, 10, Σfu = 6, Σf = 20. Mean = 15 + 10 × 6/20 = 18.

**Common errors**
- Not arranging data before finding the median.
- Using class limits instead of class marks in the mean.

> **🧠 Mnemonic — Mean, Median, Mode**
> **"Mean is Average, Median is Middle, Mode is Most"**
> Mean — Σx ÷ n (average)
> Median — the Middle value
> Mode — the Most frequent
> *Why it sticks:* all three words begin with "M", and each second word starts with the same letter.

### 9.5 Choosing an appropriate measure

**Key facts**
1. **Mean:** uses every value; best for symmetric data without extremes; affected by outliers.
2. **Median:** best with outliers/skewed data (incomes, house prices).
3. **Mode:** best for categorical data and "most popular" (shoe size to stock).

**Worked example.** Salaries 20, 22, 25, 24, 200 (thousand). Mean = 58.2, misleading; median = 24 describes typical pay.

**Common errors**
- Using the mean for categorical data.

### 9.6 Misuse of statistics

**Key facts.** Misleading graphs (truncated axis, uneven scales), selected data, biased samples and wrong averages can give false impressions. Always check the scale, source and sample.

**Common errors**
- Accepting a graph without reading its axes.

---

## Chapter 10 — Surface Areas and Volumes

### 10.1 Cube and cuboid — lateral and total surface area, volume

**Formulas** (l, b, h = length, breadth, height; a = edge)
| Solid | LSA | TSA | Volume |
|---|---|---|---|
| Cuboid | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube | 4a² | 6a² | a³ |
Diagonal of cuboid = √(l² + b² + h²); of cube = a√3.

**Worked example.** Cuboid 8 × 5 × 3 cm: TSA = 2(40 + 15 + 24) = 158 cm²; volume = 120 cm³.

**Common errors**
- Mixing units (cm with m); areas in cm², volumes in cm³.
- Using TSA for a box without a lid.

### 10.2 Right circular cylinder — curved and total surface area, volume

**Formulas** (r radius, h height)
- CSA = 2πrh; TSA = 2πr(r + h); Volume = πr²h.

**Worked example.** r = 7 cm, h = 10 cm (π = 22/7): CSA = 2 × 22/7 × 7 × 10 = 440 cm²; V = 22/7 × 49 × 10 = 1540 cm³.

**Common errors**
- Using the diameter in place of the radius.
- Forgetting that an open pipe has no top and bottom.

### 10.3 Right circular cone — slant height, curved and total surface area, volume

**Formulas**
- Slant height l = √(r² + h²).
- CSA = πrl; TSA = πr(l + r); Volume = ⅓πr²h.

**Worked example.** r = 3, h = 4: l = 5; CSA = π × 3 × 5 = 15π; V = ⅓π × 9 × 4 = 12π.

**Common errors**
- Using h in place of l in the CSA formula.
- Forgetting the ⅓ in volume.

### 10.4 Sphere and hemisphere — surface area and volume

**Formulas**
- Sphere: SA = 4πr²; V = (4/3)πr³.
- Hemisphere: CSA = 2πr²; TSA = 3πr²; V = (2/3)πr³.

**Worked example.** r = 7: sphere SA = 4 × 22/7 × 49 = 616; V = 4/3 × 22/7 × 343 = 4312/3 ≈ 1437.33.

**Common errors**
- Writing 3πr² for a sphere; it is for a solid hemisphere (including the flat base).

> **🧠 Mnemonic — Solid formulas**
> **"CCC-SH"** — Cube, Cylinder, Cone, Sphere, Hemisphere volumes
> Cuboid/Cube: lbh, a³
> Cylinder: πr²h
> Cone: ⅓πr²h (one-third of the cylinder)
> Sphere: 4/3 πr³
> Hemisphere: 2/3 πr³ (half the sphere)
> *Why it sticks:* cone = ⅓ cylinder; hemisphere = ½ sphere; sphere has the 4/3.

### 10.5 Combined solids

**Method.** Add the exposed surfaces and volumes of the parts; subtract any face that joins them.

**Worked example.** A toy: cone (r = 3, h = 4) on a hemisphere (r = 3). Volume = ⅓π9 × 4 + ⅔π27 = 12π + 18π = 30π. Surface = cone CSA + hemisphere CSA = 15π + 18π = 33π.

**Common errors**
- Including the joined (interior) base twice in surface area.

### 10.6 Conversion of one solid to another

**Principle.** On recasting, **volume is conserved**: V(old) = V(new) (× number of pieces).

**Worked example.** A sphere of radius 3 is melted into a cylinder of radius 1.5; find height. 4/3 π27 = π 2.25 h ⇒ 36 = 2.25h ⇒ h = 16.

**Common errors**
- Equating surface areas instead of volumes.

### 10.7 Problems on cost, capacity and material

**Key facts**
1. Capacity of a container = its volume; 1 m³ = 1000 litres; 1 cm³ = 1 mL.
2. Cost = area (or volume) × rate.
3. Material for painting = surface area that is exposed.

**Worked example.** A cylindrical tank has r = 70 cm, h = 1.5 m; find its capacity in litres. V = 22/7 × 70 × 70 × 150 = 2,310,000 cm³ = 2310 L.

**Common errors**
- Not converting cm³ to litres (÷ 1000).

---

## Chapter 11 — Areas

### 11.1 Figures on the same base and between the same parallels

**Definition.** Two figures are on the **same base** and **between the same parallels** if they share a base and their opposite vertices (or sides) lie on a line parallel to the base.

**Key facts**
1. The distance between two parallel lines is the same everywhere (perpendicular distance), so figures between them with the same base have the same height.
2. Congruent figures have equal areas, but equal areas do not mean congruent.

**Common errors**
- Treating figures with equal bases lying on different base lines as "between the same parallels".

### 11.2 Parallelograms on the same base and between the same parallels are equal in area

**Theorem.** Parallelograms on the same base and between the same parallels are equal in area.

**Proof sketch.** ABCD and ABEF share base AB, with D, C, E, F on a line parallel to AB (order D, C, E, F... with C between D and E). △ADF ≅ △BCE (AD = BC, AF = BE, ∠DAF = ∠CBE). Adding the common trapezium ABED to each triangle gives equal areas: ar(ABCD) = ar(ABED) + ar(△BCE)... hence ar(ABCD) = ar(ABEF).

**Corollary.** Area of a parallelogram = base × corresponding height. A parallelogram and a rectangle on the same base and between the same parallels have equal area.

**Worked example.** Base 12 cm, height 7 cm: area = 84 cm². A parallelogram on the same base between the same parallels with slant side 10 cm still has area 84 cm².

**Common errors**
- Using the slant side, not the perpendicular height.

### 11.3 Triangles on the same base and between the same parallels

**Theorem.** Triangles on the same base and between the same parallels are equal in area. Area of a triangle = ½ × base × height.

**Corollaries**
1. If a triangle and a parallelogram are on the same base and between the same parallels, area(triangle) = ½ area(parallelogram).
2. Triangles with equal bases and equal heights have equal areas.
3. Converse: triangles on the same base with equal areas lie between the same parallels.

**Worked example.** Parallelogram area 60 cm²; triangle on the same base between the same parallels = 30 cm².

**Common errors**
- Forgetting the ½.

### 11.4 The median divides a triangle into two triangles of equal area

**Theorem.** A median of a triangle divides it into two triangles of equal area.

**Proof.** In △ABC, AD is a median (BD = DC). Both △ABD and △ACD have the same height from A and equal bases, so equal areas.

**Key facts.** The three medians divide the triangle into six triangles of equal area.

**Worked example.** Area of △ABC = 48; each half formed by a median = 24.

**Common errors**
- Confusing a median with an angle bisector (which does not halve area).

### 11.5 Area problems and proofs

**Method.** Identify base and parallels, apply the equal-area theorems, add or subtract areas.

**Worked example.** In parallelogram ABCD, P is any point on CD. Prove ar(△APB) = ½ ar(ABCD). △APB and the parallelogram share base AB and lie between AB and CD, so by the corollary ar(△APB) = ½ ar(ABCD).

**Common errors**
- Not naming the common base and the parallels in the proof.

---

## Chapter 12 — Circles

### 12.1 Circle, chord, arc, sector, segment

**Definitions**
- **Circle:** set of all points in a plane at a fixed distance (**radius**) from a fixed point (**centre**).
- **Chord:** segment joining two points of the circle; the longest chord is the **diameter** = 2r.
- **Arc:** a part of the circle; **minor** arc < semicircle, **major** arc > semicircle.
- **Sector:** region between an arc and the two radii. **Segment:** region between an arc and its chord.
- **Concentric circles:** same centre.

**Key facts.** Equal chords of a circle (or congruent circles) subtend equal angles at the centre.

**Common errors**
- Calling the radius a chord.

### 12.2 The perpendicular from the centre to a chord

**Theorems**
1. The perpendicular from the centre of a circle to a chord **bisects the chord**.
2. Converse: the line from the centre to the mid-point of a chord is perpendicular to the chord.

**Formula.** Chord of length 2x at distance d from the centre: r² = d² + x².

**Worked example.** r = 13, chord 24 ⇒ half = 12 ⇒ d = √(169 − 144) = 5.

**Common errors**
- Using the full chord length instead of half in Pythagoras.

### 12.3 Equal chords and their distance from the centre

**Theorems**
1. Equal chords of a circle are equidistant from the centre.
2. Chords equidistant from the centre are equal.
3. Equal chords subtend equal angles at the centre (and conversely).

**Worked example.** Chords AB = CD = 8 in a circle of r = 5: each is at distance 3 from the centre.

**Common errors**
- Thinking a longer chord is farther from the centre; it is **nearer**.

### 12.4 The circle through three points

**Theorem.** Through three **non-collinear** points there is **one and only one** circle. Its centre is the intersection of the perpendicular bisectors of the chords joining them.

**Key facts.** Three collinear points lie on no circle. Through two points infinitely many circles pass.

**Worked example.** To draw a circle through A, B, C: draw perpendicular bisectors of AB and BC; the meeting point is the centre; radius = distance to A.

**Common errors**
- Trying to draw a circle through three collinear points.

### 12.5 Angle subtended by an arc — the central angle theorem

**Theorem.** The angle subtended by an arc at the centre is **double** the angle subtended by it at any point on the remaining part of the circle.

**Formula.** ∠AOB = 2 ∠ACB.

**Worked example.** The central angle on arc AB is 100° ⇒ the angle at the circumference = 50°.

**Common errors**
- Using the angle on the same side as the arc when it is the major arc (the figure changes; reflex angle at the centre).

### 12.6 Angles in the same segment

**Theorem.** Angles in the same segment of a circle are equal.

**Converse.** If a line segment joining two points subtends equal angles at two other points on the same side of it, the four points are concyclic.

**Worked example.** ∠ACB = 35° ⇒ ∠ADB = 35° for D on the same side.

**Common errors**
- Taking points on opposite sides of the chord (then the angles are supplementary).

### 12.7 The angle in a semicircle

**Theorem.** The angle in a semicircle is a right angle (90°).

**Proof.** The central angle on the diameter is 180°, so the angle at the circumference is 90° by the central angle theorem.

**Worked example.** AB diameter, C on circle, ∠A = 40° ⇒ ∠B = 50°.

**Common errors**
- Applying it when the chord is not a diameter.

### 12.8 Cyclic quadrilaterals

**Definition.** A **cyclic quadrilateral** has all four vertices on a circle.

**Theorems**
1. Opposite angles of a cyclic quadrilateral are **supplementary** (∠A + ∠C = 180°, ∠B + ∠D = 180°).
2. **Converse:** if a pair of opposite angles of a quadrilateral is supplementary, it is cyclic.
3. An exterior angle equals the interior opposite angle.

**Worked example.** ∠A = 85°, ∠B = 70° ⇒ ∠C = 95°, ∠D = 110°.

**Common errors**
- Assuming every quadrilateral is cyclic; only rectangles, squares, isosceles trapeziums among special ones.

> **🧠 Mnemonic — Circle theorems**
> **"Centre Double, Same Segment Same, Semi 90, Cyclic 180"**
> Centre angle = 2 × circumference angle
> Same segment → equal angles
> Semicircle → 90°
> Cyclic quadrilateral → opposite angles sum to 180°
> *Why it sticks:* four short phrases, one per theorem, with the number it yields.

---

## Chapter 13 — Geometrical Constructions

### 13.1 Perpendicular bisector of a segment and bisector of an angle (revisited)

**Perpendicular bisector.** With A and B as centres and the same radius (more than half of AB), draw arcs meeting above and below; join the points.

**Angle bisector.** With the vertex as centre draw an arc cutting both arms; from the two cut points draw equal arcs meeting inside; join the vertex to this point.

**Common errors**
- Changing the compass radius between the two arcs.
- Radius less than half the segment, so arcs do not meet.

### 13.2 Angles of 60°, 30°, 90°, 45°, 120° and their bisectors

**Constructions**
- **60°:** arc from vertex cutting the ray at P; same radius arc from P cuts the first at Q; join O to Q.
- **30°:** bisect 60°.
- **90°:** construct 60°, then 120° from it (arcs of same radius), bisect the 60° between them, or use perpendicular construction.
- **45°:** bisect 90°.
- **120°:** two successive 60° arcs.
- **15° and 75°, 135°** by further bisection/addition.

**Worked example.** To make 135°: construct 90° and the 45° beyond it (bisect the adjacent right angle).

**Common errors**
- Changing the compass setting between arcs.

> **🧠 Mnemonic — Construction angles**
> **"Sixty-Six-Eighty: 60, 30, 90, 45, 120"**
> 60° — equilateral arcs
> 30° — half of 60
> 90° — bisect 120/180 or perpendicular
> 45° — half of 90
> 120° — double 60
> *Why it sticks:* every angle comes from 60 by halving or doubling (or by 90).

### 13.3 Construction of triangles — base, a base angle and the sum or difference of the other two sides

**Case 1: given BC, ∠B and AB + AC.**
1. Draw BC; at B make ∠XBC = given angle.
2. On BX cut BD = AB + AC.
3. Join DC; draw the perpendicular bisector of DC meeting BD at A.
4. Join AC. △ABC is required (AD = AC).

**Case 2: given BC, ∠B and AB − AC (AB > AC).**
1. Draw BC, ∠XBC, on BX cut BD = AB − AC.
2. Join DC; draw the perpendicular bisector of DC meeting BX produced at A.
3. Join AC.

**Case 3: given BC, ∠B and AC − AB (AC > AB).** Cut BD = AC − AB on BX **extended below** (opposite side), join DC, perpendicular bisector of DC meets BX at A.

**Existence condition.** In case 1: AB + AC > BC.

**Common errors**
- Wrong side for D in the difference constructions.
- Not drawing the perpendicular bisector accurately.

### 13.4 Construction given the perimeter and two base angles

**Method.** Draw XY = perimeter. At X make ∠ = ∠B/2... : construct angles ½∠B at X and ½∠C at Y; the arms meet at A. Draw perpendicular bisectors of AX and AY meeting XY at B and C. △ABC has the given base angles and perimeter XY.

**Worked example.** Perimeter 11 cm, base angles 60° and 45°: XY = 11, angles 30° and 22.5° at X and Y.

**Common errors**
- Using the full angles at X and Y instead of half the base angles.

### 13.5 Division of a line segment in a given ratio

**Method (m : n).**
1. Draw AB. Draw a ray AX at an acute angle to AB.
2. Mark m + n equal arcs AA₁, A₁A₂, … on AX.
3. Join A_(m+n) to B.
4. Through A_m draw a line parallel to A_(m+n)B meeting AB at P. Then AP : PB = m : n.

**Worked example.** Divide AB = 8 cm in 3 : 2. Mark 5 points on AX; join A₅B; through A₃ draw a parallel to A₅B; P divides AB so that AP = 4.8 and PB = 3.2.

**Common errors**
- Marking the wrong total count (use m + n).
- Not keeping the parallel exact.

---

## Chapter 14 — Probability

### 14.1 Random experiment, outcome and event

**Definitions.** A **random experiment** has more than one possible result and the result cannot be predicted. Each result is an **outcome**; the set of all outcomes is the **sample space**. An **event** is a set of outcomes. An **elementary event** has one outcome.

**Key facts.** Tossing a coin: {H, T}. Throwing a die: {1,2,3,4,5,6}.

**Common errors**
- Calling an event with several outcomes an elementary event.

### 14.2 Empirical (experimental) probability

**Formula.** P(E) = (number of trials in which E happened) / (total number of trials).

**Worked example.** A coin is tossed 500 times: 280 heads. P(head) = 280/500 = 0.56.

**Worked example 2.** In 40 days the weather forecast was right 32 times: P = 32/40 = 0.8.

**Common errors**
- Quoting probabilities from too few trials.

### 14.3 P(E) as a fraction between 0 and 1

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. Sum of the probabilities of all elementary events = 1.
3. P(not E) = 1 − P(E).

**Worked example.** If P(rain) = 0.35 then P(no rain) = 0.65.

**Common errors**
- Giving a probability like 1.2 or −0.3.

### 14.4 Sure and impossible events

**Definitions.** A **sure (certain)** event always happens: P = 1. An **impossible** event never happens: P = 0.

**Worked example.** Rolling a number < 7 on a die: sure (P = 1). Rolling 7: impossible (P = 0).

**Common errors**
- Calling an unlikely event impossible.

> **🧠 Mnemonic — Probability scale**
> **"Zero Nothing, One Everything"**
> P = 0 — impossible
> P = 1 — certain
> 0 < P < 1 — possible but not certain
> *Why it sticks:* the scale runs from "never" to "always" in a line from 0 to 1.

### 14.5 The limitation of empirical probability

**Key facts**
1. It depends on the experiment actually performed; different sets of trials give different values.
2. As the number of trials increases, the empirical probability settles near a stable value.
3. It cannot be used when trials are impossible or dangerous (e.g. rocket failure from tests alone).

**Common errors**
- Treating a few trials as proof.

### 14.6 Distinguishing empirical from theoretical probability (introductory)

**Definition.** **Theoretical probability** = (favourable outcomes) / (total equally likely outcomes), found by reasoning without experiment.

**Worked example.** A die: P(even) = 3/6 = 1/2 (theoretical). Rolled 60 times with 34 evens: empirical 34/60 ≈ 0.57. Close, not identical.

**Common errors**
- Applying the theoretical formula when outcomes are not equally likely.

---

## Chapter 15 — Proofs in Mathematics

### 15.1 Statement and its truth value

**Definition.** A **mathematical statement** is a sentence that is **either true or false, not both**. Questions, commands and opinions are not statements. Open sentences with variables (x + 3 = 5) become statements once the variable is given a value.

**Worked example.** "7 is a prime" (true statement); "x + 2 = 9" (open sentence); "Go home" (not a statement).

**Common errors**
- Treating "this statement is hard" as a mathematical statement.

### 15.2 Conjecture and generalisation

**Definition.** A **conjecture** is a statement believed true from observed cases but not yet proved. **Generalisation** extends a pattern to all cases.

**Worked example.** Observing 1 + 3 = 4, 1 + 3 + 5 = 9, we conjecture that the sum of the first n odd numbers is n².

**Common errors**
- Treating many examples as a proof.

### 15.3 Inductive and deductive reasoning

**Definitions.** **Inductive reasoning**: from particular cases to a general rule (may be wrong). **Deductive reasoning**: from general facts, by logic, to a specific conclusion (certain if premises are true).

**Worked example.** Deductive: all multiples of 4 are even; 24 is a multiple of 4; so 24 is even.

**Common errors**
- Calling inductive conclusions "proved".

> **🧠 Mnemonic — Induction vs deduction**
> **"In-duction goes IN to Examples; De-duction comes DOWN from Rules"**
> Inductive — specific cases to a general guess
> Deductive — general rule to a certain specific result
> *Why it sticks:* "De" suggests "down from".

### 15.4 Hypothesis, argument and conclusion

**Definitions.** In "If P then Q": **P** is the **hypothesis** (given), **Q** is the **conclusion** (to be shown). An **argument** is the chain of logical steps linking them.

**Worked example.** "If a number is even then its square is even." Hypothesis: n is even; conclusion: n² is even.

**Common errors**
- Confusing hypothesis with conclusion; "if x then y" is not the same as "if y then x".

### 15.5 What constitutes a mathematical proof

**Key facts**
1. Starts from given facts, axioms or proved results.
2. Every step is justified.
3. Ends in the required conclusion for **all** cases.
4. Parts: Given, To prove, Proof, Conclusion.

**Worked example.** Prove that the sum of two even numbers is even. Let 2m and 2n; their sum 2m + 2n = 2(m + n), which is a multiple of 2 ⇒ even. ∎

**Common errors**
- Proof by example for a universal claim.
- Skipping reasons.

### 15.6 Disproof by counterexample

**Definition.** A **counterexample** is one case where a statement fails; a single counterexample disproves a universal statement.

**Worked example.** "Every prime is odd": counterexample 2. "n² + n + 41 is prime for all n": fails at n = 40 (1681 = 41²).

**Common errors**
- Thinking several supporting examples can offset a counterexample.

### 15.7 Negation and converse

**Definitions.** The **negation** of a statement P is "not P" (true when P is false). The **converse** of "If P then Q" is "If Q then P" (not equivalent; truth must be checked separately).

**Worked example.** "If a figure is a square, it is a rectangle" (true); converse "If a figure is a rectangle, it is a square" (false).

**Common errors**
- Assuming the converse is true whenever the original statement is.

### 15.8 Worked examples of proof and of failed proof

**Worked proof.** Prove: the product of two odd numbers is odd. Let 2m + 1 and 2n + 1. Product = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1, which is odd. ∎

**Failed proof.** "Proof" that 1 = 2: let a = b; then a² = ab, a² − b² = ab − b², (a − b)(a + b) = b(a − b), so a + b = b, 2b = b, 2 = 1. Error: dividing by (a − b) = 0.

**Common errors**
- Dividing by zero without noticing.
- Using a result that is itself unproved.

### 15.9 Why mathematics requires proof

**Key facts**
1. Patterns can fail (the n² + n + 41 example).
2. A proof guarantees truth for every case, including infinitely many.
3. Proofs show why a result holds and let results be built upon one another.

**Common errors**
- Saying "it works for several cases, so it is true".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-system nesting | Nobody Wants Zero In Real Quiz | N, W, Z (integers), Q, R |
| 2 | Exponent laws | Multiply–Add; Divide–Subtract; Power–Multiply | × adds exponents, ÷ subtracts, power-of-power multiplies |
| 3 | Polynomial degrees | Can Lions Quietly Climb | Constant, Linear, Quadratic, Cubic |
| 4 | Cube factor signs | SOAP | Same, Opposite, Always Positive |
| 5 | Geometry traditions | Every Bright Idea Grows | Egypt, Babylon, India, Greece |
| 6 | Euclid's axioms | SAS-CWDH | Same, Add, Subtract, Coincide, Whole, Double, Half |
| 7 | Euclid's postulates | Join, Produce, Circle, Right, Fifth | The five postulates in order |
| 8 | Complementary vs supplementary | C before S, 90 before 180 | Complementary 90°, Supplementary 180° |
| 9 | Transversal angles | F, Z, C | Corresponding, alternate, co-interior |
| 10 | Quadrant signs | Anticlockwise: ++, −+, −−, +− | Quadrants I to IV |
| 11 | Lines parallel to axes | x = vertical, y = horizontal | x = a vertical; y = b horizontal |
| 12 | Pair of lines solutions | Ek, Anant, Koi nahin | One, infinite, none |
| 13 | Congruence tests | SAS, ASA, AAS, SSS, RHS | Valid criteria; SSA and AAA fail |
| 14 | Triangle inequality sides/angles | Big faces Big | Longest side opposite largest angle |
| 15 | Quadrilateral family | Square Rules Rhombus, Rectangle, Parallelogram, Trapezium | Hierarchy of properties |
| 16 | Diagonals | Rect-Equal, Rhom-Right | Rectangle equal; rhombus perpendicular |
| 17 | Mean, median, mode | Average, Middle, Most | Σx/n, middle value, most frequent |
| 18 | Solid volumes | CCC-SH | Cuboid, Cylinder, Cone, Sphere, Hemisphere |
| 19 | Circle theorems | Centre Double, Same Segment Same, Semi 90, Cyclic 180 | Four circle theorems |
| 20 | Construction angles | 60, 30, 90, 45, 120 | From 60 by halving or doubling |
| 21 | Probability scale | Zero Nothing, One Everything | 0 impossible, 1 certain |
| 22 | Induction vs deduction | In-duction IN, De-duction DOWN | Examples to rule; rule to case |

---

## Sources

- Mathematics, Class 9, SCERT Telangana (state textbook; chapter list reported, not confirmed against the contents page).
- National Curriculum Framework principles and NCERT Class 9 Mathematics for cross-checking standard results.
- Euclid, *Elements* (for Chapter 3 definitions, axioms and postulates).
- Parent syllabus file: `../TS_Class-09.md`, section 3.1 Mathematics.
