---
notes_for: open|APOSS
board: APOSS
level: SSC (Class 10 equivalent)
subject: Mathematics (211)
syllabus_source: ../APOSS.md §3.1
mnemonic_count: 31
last_written: 2026-10-21
---

# APOSS SSC — Mathematics (211): Complete Study Notes

*Based on §3.1 of the parent file `../APOSS.md` · Andhra Pradesh Open School Society, Secondary (SSC) level, 100 marks*

> ⚠️ **Unverified — source of the content.** These notes follow the **NIOS-lineage Secondary Mathematics outline** on which the APOSS code block (211) is modelled, exactly as tabulated in `APOSS.md` §3.1. They are **not transcribed from the APOSS textbook PDFs**, which were not opened. Standard results (theorems, formulae, identities) are universal mathematics and safe; **the order, emphasis, notation, value of pi used (22/7 or 3.14) and any extra or omitted topics in the APOSS textbook govern** where they differ.

## How to use these notes

Each Module in the APOSS syllabus table is a `##` Unit; each semicolon-separated sub-topic in the Module row is its own `###` section, in syllabus order. Every section gives a definition, key facts, rules or formulae, a worked example, common errors, and, where there is a list or sequence, a mnemonic. Mnemonics are in blockquotes headed "Mnemonic" and are collected into one table at the end.

---

## Unit 1 — Algebra

### 1.1 Number systems — natural, whole, integers, rational and irrational, real numbers, surds and rationalisation

**Definition.** A **rational number** is one that can be written p/q with p, q integers and q ≠ 0. An **irrational number** cannot be so written; its decimal expansion is non-terminating and non-repeating. **Real numbers** are all rational and irrational numbers together. A **surd** is an irrational root of a rational number, such as √2 or ∛5.

**Key facts**

1. Natural numbers N = {1, 2, 3, …}. Whole numbers W = {0, 1, 2, …}. Integers Z = {…, −2, −1, 0, 1, 2, …}.
2. N ⊂ W ⊂ Z ⊂ Q ⊂ R (each set sits inside the next).
3. Rational numbers have terminating or non-terminating **repeating** decimals (1/4 = 0.25; 1/3 = 0.333…).
4. √2, √3, √5, π are irrational. The sum of a rational and an irrational is irrational.
5. Between any two real numbers there are infinitely many rationals and irrationals.

**Rules**

- A pure repeating decimal 0.ab ab… = ab/99; 0.333… = 3/9 = 1/3.
- **Rationalising** a denominator: multiply numerator and denominator by the **conjugate**. For (√a − √b) the conjugate is (√a + √b), because (√a − √b)(√a + √b) = a − b.
- For a single surd denominator, 1/√a = √a/a.

**Worked example**

Rationalise 1/(√5 − √2).

1. Multiply top and bottom by (√5 + √2).
2. Denominator: (√5)² − (√2)² = 5 − 2 = 3.
3. Result: (√5 + √2)/3.

Express 0.121212… as a fraction: let x = 0.1212…; 100x = 12.1212…; 99x = 12; x = 12/99 = 4/33.

**Common errors**

- Treating √(a + b) as √a + √b. It is not.
- Calling 22/7 irrational: it is rational (a ratio of integers); π is the irrational one.
- Calling 0.101001… (pattern) rational when it never repeats.

> **🧠 Mnemonic — nesting of number sets**
> **"Nobody Wants Zero Quarrels, Really"**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* the sets grow from the innermost to the outermost in the order of the letters.

### 1.2 Exponents and radicals

**Definition.** In aⁿ, **a** is the **base** and **n** the **exponent** (index): a multiplied by itself n times. The **nth root** of a, written ⁿ√a or a^(1/n), is the number whose nth power is a. A **radical** is an expression under a root sign.

**Key facts**

1. a⁰ = 1 for a ≠ 0.
2. a⁻ⁿ = 1/aⁿ.
3. a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ).

**Rules (laws of exponents, a, b > 0 for fractional powers)**

- aᵐ × aⁿ = aᵐ⁺ⁿ
- aᵐ ÷ aⁿ = aᵐ⁻ⁿ
- (aᵐ)ⁿ = aᵐⁿ
- (ab)ⁿ = aⁿbⁿ; (a/b)ⁿ = aⁿ/bⁿ
- √a × √b = √(ab); √a ÷ √b = √(a/b)

**Worked example**

Simplify (2³ × 2⁵) ÷ 2⁶: 2³⁺⁵⁻⁶ = 2² = 4.
Evaluate 16^(3/4): 16 = 2⁴, so (2⁴)^(3/4) = 2³ = 8.

**Common errors**

- Multiplying exponents when multiplying powers of the same base (they are added).
- Applying the laws to different bases: 2³ × 3² ≠ 6⁵.
- Writing a⁻ⁿ as a negative number; it is a reciprocal.

> **🧠 Mnemonic — laws of exponents (same base)**
> **"Multiply → Add, Divide → Subtract, Power → Multiply"**
> M — multiplying powers: add the exponents
> D — dividing powers: subtract the exponents
> P — power of a power: multiply the exponents
> *Why it sticks:* the operation is always "one level down" from what you are asked to do.

### 1.3 Algebraic expressions and polynomials — degree, zeroes, remainder and factor theorems, factorisation

**Definition.** A **polynomial** in x is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with non-negative integer powers of x. Its **degree** is the highest power of x with non-zero coefficient. A **zero** of p(x) is a number a with p(a) = 0.

**Key facts**

1. Degree 1: linear; 2: quadratic; 3: cubic. A non-zero constant has degree 0.
2. A polynomial of degree n has at most n zeroes.
3. Terms: **monomial** (1 term), **binomial** (2), **trinomial** (3).

**Rules**

- **Remainder theorem:** if p(x) is divided by (x − a), the remainder is p(a).
- **Factor theorem:** (x − a) is a factor of p(x) if and only if p(a) = 0.
- **Factorisation methods:** take out the common factor; group terms; split the middle term (for ax² + bx + c find two numbers with product ac and sum b); use identities (see 1.4).

**Worked example**

Factorise p(x) = x³ − 6x² + 11x − 6.

1. Try x = 1: 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor.
2. Divide: x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6).
3. Split: x² − 5x + 6 = (x − 2)(x − 3).
4. So p(x) = (x − 1)(x − 2)(x − 3).

Remainder when x³ + 2x² − x + 5 is divided by (x − 2): p(2) = 8 + 8 − 2 + 5 = 19.

**Common errors**

- Using p(−a) instead of p(a) for divisor (x − a). For (x + 3) use p(−3).
- Stopping before factorising completely.
- Splitting the middle term with the wrong signs.

> **🧠 Mnemonic — order of factorisation methods**
> **"Careful Gardeners Sow Flowers"**
> C — Common factor first
> G — Grouping
> S — Split the middle term
> F — Formulae (identities)
> *Why it sticks:* always try the cheapest method first, then escalate.

### 1.4 Special products

**Definition.** **Special products** (algebraic identities) are expansions true for all values of the variables.

**Key facts and rules**

1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b)³ = a³ + 3a²b + 3ab² + b³; (a − b)³ = a³ − 3a²b + 3ab² − b³
6. a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)
7. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca
8. a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca); so if a + b + c = 0, then a³ + b³ + c³ = 3abc.

**Worked example**

(i) 102² = (100 + 2)² = 10000 + 400 + 4 = 10404.
(ii) 98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = 9996.
(iii) Factorise 27x³ + 8 = (3x)³ + 2³ = (3x + 2)(9x² − 6x + 4).

**Common errors**

- (a + b)² = a² + b²: the middle term 2ab is lost.
- Wrong sign inside the trinomial of the cubes identity.
- In (a − b)², writing −2ab but then +b² as −b².

> **🧠 Mnemonic — signs in the sum/difference of cubes**
> **"SOAP"**
> S — Same sign as in the cube expression (first bracket)
> O — Opposite sign (middle term of the trinomial)
> A — Always
> P — Positive (last term)
> *Why it sticks:* it is a standard classroom trigger; for a³ + b³ the factors are (a + b)(a² − ab + b²).

### 1.5 Linear equations in one and two variables

**Definition.** A **linear equation** has variables only to the first power. In one variable: ax + b = 0 (a ≠ 0). In two variables: ax + by + c = 0, whose graph is a straight line.

**Key facts**

1. One variable: one solution x = −b/a.
2. Two variables: a pair of equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 is solved by **substitution**, **elimination** or **cross-multiplication**.
3. Consistency depends on the coefficient ratios (below).

**Rules**

- If a₁/a₂ ≠ b₁/b₂: lines intersect, exactly **one** solution.
- If a₁/a₂ = b₁/b₂ ≠ c₁/c₂: lines parallel, **no** solution.
- If a₁/a₂ = b₁/b₂ = c₁/c₂: lines coincide, **infinitely many** solutions.
- Whatever is done to one side must be done to the other.

**Worked example**

Solve 2x + 3y = 12 and x − y = 1.

1. From the second, x = 1 + y.
2. Substitute: 2(1 + y) + 3y = 12 → 2 + 5y = 12 → y = 2.
3. Then x = 3.
4. Check: 2(3) + 3(2) = 12 ✓; 3 − 2 = 1 ✓.

**Common errors**

- Not changing the sign when moving a term across the equals sign.
- Multiplying only one term when scaling an equation in elimination.
- Skipping the check by substitution.

> **🧠 Mnemonic — nature of solutions of a pair of linear equations**
> **"Different → One, Parallel → None, Same → Many"**
> Different ratios (a₁/a₂ ≠ b₁/b₂) — one solution
> Parallel (c-ratio differs) — no solution
> Same line (all three ratios equal) — infinitely many
> *Why it sticks:* picture two lines crossing, never meeting, or lying on each other.

### 1.6 Quadratic equations

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its solutions are called **roots**. The **discriminant** is D = b² − 4ac.

**Key facts**

1. A quadratic has at most two roots.
2. D > 0: two distinct real roots. D = 0: two equal real roots. D < 0: no real roots.
3. Sum of roots = −b/a. Product of roots = c/a.

**Rules**

- Roots: x = [−b ± √(b² − 4ac)] / 2a.
- Methods: factorisation, completing the square, the quadratic formula.

**Worked example**

Solve 2x² + x − 3 = 0.

1. a = 2, b = 1, c = −3. D = 1² − 4(2)(−3) = 1 + 24 = 25.
2. x = (−1 ± 5)/4, so x = 1 or x = −3/2.
3. Check sum: 1 − 3/2 = −1/2 = −b/a ✓; product: −3/2 = c/a ✓.

Also: x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or 3.

**Common errors**

- Forgetting a ≠ 0.
- Sign slips in −b and in 4ac when c is negative.
- Dividing both sides by x and losing the root x = 0.

> **🧠 Mnemonic — the quadratic formula (spoken)**
> **"Minus b, plus or minus the root of b squared minus four a c, all over two a"**
> −b — minus b
> ± — plus or minus
> √(b² − 4ac) — root of the discriminant
> 2a — all over two a
> *Why it sticks:* said as a chant, the words follow the symbols left to right.

### 1.7 Arithmetic progressions

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term after the first is obtained by adding a fixed number, the **common difference** d.

**Key facts**

1. First term a; nth term aₙ; common difference d = aₙ₊₁ − aₙ.
2. Three numbers a − d, a, a + d are in AP.
3. If a, b, c are in AP then 2b = a + c.

**Rules**

- nth term: aₙ = a + (n − 1)d.
- Sum of first n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l), where l is the last term.

**Worked example**

For the AP 3, 7, 11, … find the 10th term and the sum of the first 10 terms.

1. a = 3, d = 4. a₁₀ = 3 + 9 × 4 = 39.
2. S₁₀ = (10/2)(3 + 39) = 5 × 42 = 210.

**Common errors**

- Using n instead of (n − 1) in the nth term formula.
- Taking d with the wrong sign for a decreasing AP.
- Using (n/2)(a + l) with l not being the nth term.

> **🧠 Mnemonic — sum of an AP**
> **"Average of first and last, times the count"**
> (a + l)/2 — average of first and last
> × n — times the number of terms
> *Why it sticks:* it is the Gauss pairing idea: pairs from both ends have equal sums.

---

## Unit 2 — Commercial Mathematics

### 2.1 Ratio, proportion and percentage

**Definition.** A **ratio** a : b compares two quantities of the same kind (same unit). Four quantities a, b, c, d are in **proportion** if a : b = c : d. A **percentage** is a ratio with denominator 100: x% = x/100.

**Key facts**

1. A ratio has no unit and is usually given in simplest form.
2. In a : b :: c : d, a and d are the **extremes**; b and c are the **means**.
3. Percentage change = (change ÷ original) × 100.

**Rules**

- Proportion holds iff a × d = b × c.
- To divide a quantity Q in the ratio m : n, the shares are Q × m/(m + n) and Q × n/(m + n).
- x% of N = (x/100) × N.

**Worked example**

Divide ₹1,200 in the ratio 3 : 5. Total parts = 8. Shares: 1200 × 3/8 = ₹450 and 1200 × 5/8 = ₹750 (sum 1,200 ✓).
A price rises from ₹80 to ₹100: change 20; 20/80 × 100 = 25% increase.

**Common errors**

- Comparing quantities in different units (cm to m) without converting.
- Computing percentage change on the **new** value instead of the original.
- Adding ratio terms wrongly: 3 : 5 has 8 parts, not 15.

> **🧠 Mnemonic — test for proportion**
> **"Product of Extremes = Product of Means"**
> E — extremes (first and last): a and d
> M — means (middle two): b and c
> a × d = b × c
> *Why it sticks:* the outer pair and inner pair swap places like cross-multiplying.

### 2.2 Profit, loss and discount

**Definition.** **Cost price (CP)** is what is paid to buy; **selling price (SP)** is what is received. **Profit** = SP − CP when SP > CP; **loss** = CP − SP when CP > SP. **Marked price (MP)** is the listed price; **discount** is the reduction on MP.

**Key facts**

1. Profit % and loss % are always calculated on **CP**.
2. Discount % is always calculated on **MP**.
3. SP = MP − discount.

**Rules**

- Profit % = (Profit / CP) × 100; Loss % = (Loss / CP) × 100.
- SP = CP × (1 + p/100) for profit p%; SP = CP × (1 − l/100) for loss l%.
- Discount = MP − SP; Discount % = (Discount / MP) × 100.

**Worked example**

An article marked ₹800 is sold at 10% discount; it cost ₹600. Find the profit %.

1. Discount = 10% of 800 = ₹80, so SP = ₹720.
2. Profit = 720 − 600 = ₹120.
3. Profit % = 120/600 × 100 = 20%.

**Common errors**

- Calculating profit % on SP.
- Applying discount on CP instead of MP.
- Treating "10% profit then 10% loss" as cancelling; the bases differ.

> **🧠 Mnemonic — which base for which percentage**
> **"Profit on Cost, Discount on Marked"**
> Profit and loss percent — base is Cost price
> Discount percent — base is Marked price
> *Why it sticks:* the first letters pair P-C and D-M like a short rule of thumb.

### 2.3 Simple and compound interest

**Definition.** **Interest** is the money paid for using borrowed money. With **simple interest (SI)** it is calculated on the original principal only. With **compound interest (CI)** it is calculated on the principal plus interest already earned. **Amount** A = Principal + Interest.

**Key facts**

1. P = principal, R = rate per cent per annum, T (or n) = time in years.
2. CI is the same as SI for the first year.
3. CI = A − P.

**Rules**

- SI = (P × R × T) / 100; A = P + SI.
- CI (annual compounding): A = P (1 + R/100)ⁿ.
- Half-yearly compounding: rate becomes R/2 and the number of periods 2n.
- For 2 years: CI − SI = P(R/100)².

**Worked example**

(i) SI on ₹5,000 at 8% p.a. for 3 years = 5000 × 8 × 3 / 100 = ₹1,200.
(ii) CI on ₹10,000 at 10% p.a. for 2 years: A = 10000 × (1.1)² = 10000 × 1.21 = ₹12,100; CI = ₹2,100.
Check: SI = ₹2,000; difference = ₹100 = 10000 × (0.1)² ✓.

**Common errors**

- Using the CI formula to give interest instead of amount (forgetting to subtract P).
- Not converting months to years in T.
- Forgetting to halve the rate and double the periods for half-yearly compounding.

> **🧠 Mnemonic — simple interest formula**
> **"Please Remember To divide by 100"**
> P — Principal
> R — Rate
> T — Time
> ÷100 — divide the product by one hundred
> *Why it sticks:* the sentence ends with the one step students forget.

### 2.4 Instalment buying

**Definition.** In **instalment buying** an article is bought by paying a part immediately (the **down payment** or cash down) and the rest in a fixed number of **instalments**, usually with interest charged on the unpaid balance.

**Key facts**

1. Balance to be paid = cash price − down payment.
2. Total amount paid under the instalment scheme = down payment + sum of instalments.
3. Extra paid over the cash price = interest charged.

**Rules**

- Interest charged = total instalment price − cash price.
- Equal annual instalments with simple interest (textbook method): each instalment x earns interest for the years it is held back, and the sum of the instalments with interest equals the balance with interest for the whole period.

**Worked example**

(i) A cash price is ₹8,000. Buying on instalments: ₹2,000 down and 6 monthly instalments of ₹1,100 each. Total = 2000 + 6600 = ₹8,600. Interest charged = 8600 − 8000 = ₹600.

(ii) Balance ₹10,500 paid in two equal annual instalments at 10% simple interest. Let instalment = x. First instalment is paid after 1 year and is settled one year before the end: 1.1x; second: x. So 2.1x = 10500 × (1 + 0.1 × 2) = 12600, giving x = ₹6,000.

> ⚠️ **Unverified — the exact interest convention in the APOSS textbook.** Examples (ii) uses the common school-textbook method above; a **reducing-balance** method gives a different instalment. Use the method the APOSS textbook specifies.

**Common errors**

- Forgetting to include the down payment in the total paid.
- Charging interest on the whole cash price rather than on the balance.
- Mixing months and years for the interest period.

> **🧠 Mnemonic — instalment cost trail**
> **"Down + Dues = Dear price"**
> Down — down payment
> Dues — the sum of all instalments
> Dear — the dearer instalment price (above the cash price)
> *Why it sticks:* the instalment price is always dearer; the gap is the interest.

### 2.5 Banking and taxation

**Definition.** A **bank** accepts deposits and lends money. A **recurring deposit (RD)** is a fixed amount deposited every month for a fixed period. A **fixed deposit (FD)** is a lump sum deposited for a fixed period at an agreed rate. **GST (Goods and Services Tax)** is the indirect tax levied on supply of goods and services in India.

**Key facts**

1. Account types: savings, current, fixed deposit, recurring deposit.
2. Instruments: cheque, demand draft, pay order; also net banking and UPI.
3. GST is divided into **CGST** (Centre) + **SGST** (State) for supply within a state, and **IGST** for supply between states.
4. GST rates are fixed by the GST Council and have been revised from time to time.

> ⚠️ **Unverified — current GST slabs.** Rates have changed over time; the figures below are **illustrative**. Use the rate stated in the question.

**Rules**

- FD maturity: A = P(1 + R/100)ⁿ for yearly compounding (or SI form if the textbook states so).
- RD with monthly deposit P for n months at R% p.a.: Interest = P × [n(n + 1)/2] × R/(12 × 100); Maturity = P × n + Interest.
- GST amount = (rate/100) × price; invoice total = price + GST. For intra-state supply, CGST = SGST = half of the GST.

**Worked example**

(i) RD: ₹1,000 a month for 12 months at 6% p.a. Interest = 1000 × (12 × 13/2) × 6/1200 = 1000 × 78 × 0.005 = ₹390. Maturity = 12,000 + 390 = ₹12,390.
(ii) Price ₹2,000 plus GST at 18% (illustrative): GST = ₹360; total ₹2,360. Within a state, CGST = SGST = ₹180 each.

**Common errors**

- Using n instead of n(n + 1)/2 in the RD interest formula.
- Applying GST on the discounted price versus the marked price inconsistently; follow the invoice value stated.
- Mixing up CGST/SGST (same state) and IGST (different states).

> **🧠 Mnemonic — FD versus RD**
> **"Fixed = Full once, Recurring = Regular monthly"**
> FD — Fixed: one full lump sum at the start
> RD — Recurring: a regular amount every month
> *Why it sticks:* the words "Full" and "Regular" start with the right letters.

---

## Unit 3 — Geometry

### 3.1 Lines and angles

**Definition.** Two angles are **complementary** if they sum to 90°, **supplementary** if they sum to 180°. A **linear pair** is two adjacent angles on a straight line. A **transversal** is a line cutting two or more lines at distinct points.

**Key facts**

1. Linear pair angles sum to 180°.
2. **Vertically opposite angles** are equal.
3. If two parallel lines are cut by a transversal: corresponding angles are equal; alternate interior angles are equal; co-interior (same-side interior) angles sum to 180°. The converses also hold.
4. Angle sum of a triangle = 180°. An exterior angle of a triangle equals the sum of the two interior opposite angles.
5. Lines parallel to the same line are parallel to each other.

**Worked example**

Two parallel lines are cut by a transversal. Co-interior angles are (2x + 10)° and (3x − 20)°. Find them.

1. Sum = 180: 5x − 10 = 180 → x = 38.
2. Angles: 2(38) + 10 = 86° and 3(38) − 20 = 94°. Check: 86 + 94 = 180 ✓.

**Common errors**

- Assuming angles are equal or supplementary without lines being parallel.
- Mistaking co-interior angles for alternate angles.
- Naming an exterior angle's partner wrongly (it must be the **opposite** interior angles).

> **🧠 Mnemonic — angle pairs with parallel lines**
> **"F, Z, C"**
> F-shape — corresponding angles equal
> Z-shape — alternate interior angles equal
> C-shape — co-interior angles add up to 180°
> *Why it sticks:* the letter drawn by the two parallels and the transversal names the pair.

### 3.2 Congruence of triangles

**Definition.** Two triangles are **congruent** if they have exactly the same shape and size: the corresponding sides and angles are equal. Written △ABC ≅ △PQR.

**Key facts**

1. Valid criteria: **SAS** (two sides and the included angle), **ASA** (two angles and the included side), **AAS** (two angles and a non-included side), **SSS** (three sides), **RHS** (right angle, hypotenuse, one side).
2. **AAA** and **SSA** (non-included angle) are **not** congruence criteria.
3. CPCT: corresponding parts of congruent triangles are equal.
4. In a triangle, angles opposite equal sides are equal, and the converse.

**Worked example**

In △ABC, AB = AC and D is the midpoint of BC. Prove ∠B = ∠C.

1. In △ABD and △ACD: AB = AC (given), BD = DC (D is midpoint), AD = AD (common).
2. So △ABD ≅ △ACD by SSS.
3. By CPCT, ∠B = ∠C.

**Common errors**

- Using AAA or SSA as proof.
- Writing vertices in the wrong order, which breaks CPCT.
- Using SAS when the angle is not between the two sides.

> **🧠 Mnemonic — valid congruence tests**
> **"SAS · ASA · AAS · SSS · RHS — banned: AAA and SSA"**
> S-A-S — two sides, angle between
> A-S-A — two angles, side between
> A-A-S — two angles, a side not between
> S-S-S — three sides
> R-H-S — right angle, hypotenuse, side
> *Why it sticks:* AAA gives same shape but different size (similar, not congruent); that is the reason it is banned.

### 3.3 Concurrent lines in a triangle

**Definition.** Lines meeting at a single point are **concurrent**. In a triangle four sets of lines are concurrent, giving four **centres**.

**Key facts**

1. **Medians** (vertex to midpoint of opposite side) meet at the **centroid**, which divides each median 2 : 1 from the vertex.
2. **Altitudes** (perpendiculars from vertex to opposite side) meet at the **orthocentre**.
3. **Angle bisectors** meet at the **incentre**, equidistant from all three sides; it is the centre of the incircle.
4. **Perpendicular bisectors of the sides** meet at the **circumcentre**, equidistant from the three vertices; it is the centre of the circumcircle.
5. In an equilateral triangle all four points coincide. In a right triangle the orthocentre is at the right-angle vertex and the circumcentre is the midpoint of the hypotenuse.

**Worked example**

The median AD of △ABC is 12 cm and G is its centroid. AG : GD = 2 : 1, so AG = 8 cm and GD = 4 cm.

**Common errors**

- Using 1 : 1 instead of 2 : 1 for the centroid.
- Mixing incentre (angle bisectors) and circumcentre (perpendicular bisectors of sides).
- Assuming the circumcentre is always inside the triangle (outside for an obtuse triangle).

> **🧠 Mnemonic — line → centre pairs**
> **"My Cat Always Obeys Big Idle Pet Cows"**
> M C — Median → Centroid
> A O — Altitude → Orthocentre
> B I — (Angle) Bisector → Incentre
> P C — Perpendicular bisector → Circumcentre
> *Why it sticks:* the initials of the sentence line up with each line-and-centre pair in order.

### 3.4 Quadrilaterals

**Definition.** A **quadrilateral** is a closed figure with four sides. A **parallelogram** has both pairs of opposite sides parallel.

**Key facts**

1. Angle sum of a quadrilateral = 360°.
2. **Parallelogram:** opposite sides equal, opposite angles equal, diagonals bisect each other. A quadrilateral is a parallelogram if one pair of opposite sides is equal and parallel.
3. **Rectangle:** parallelogram with a right angle; diagonals equal.
4. **Rhombus:** parallelogram with all sides equal; diagonals bisect each other at right angles.
5. **Square:** both rectangle and rhombus; diagonals equal and perpendicular.
6. **Trapezium:** one pair of parallel sides.
7. **Mid-point theorem:** the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length.

**Worked example**

The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. Find them. Sum of ratio = 10; one part = 360/10 = 36°. Angles: 36°, 72°, 108°, 144° (sum 360 ✓).

**Common errors**

- Saying all rectangles are rhombuses or the reverse.
- Applying the equal-diagonals property to a parallelogram or rhombus.
- Forgetting that a square is a special rectangle and rhombus.

> **🧠 Mnemonic — what diagonals do**
> **"Parallelogram bisects, Rectangle is Rod-equal, Rhombus Right-angles"**
> Parallelogram — diagonals bisect each other
> Rectangle — diagonals equal
> Rhombus — diagonals cross at right angles
> *Why it sticks:* the words with the same first letter name the property.

### 3.5 Similarity of triangles

**Definition.** Two triangles are **similar** (△ABC ~ △PQR) if corresponding angles are equal and corresponding sides are in the same ratio.

**Key facts**

1. Criteria: **AA** (two angles), **SSS** (three pairs of sides proportional), **SAS** (two pairs proportional and included angles equal).
2. **Basic Proportionality (Thales) theorem:** a line parallel to one side of a triangle meets the other two sides in the same ratio. Converse also holds.
3. The ratio of areas of similar triangles = the square of the ratio of corresponding sides.
4. **Pythagoras theorem:** in a right triangle, (hypotenuse)² = (base)² + (perpendicular)². The converse holds.
5. Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).

**Worked example**

In △ABC, DE ∥ BC with D on AB, E on AC; AD = 4, DB = 6, AE = 3. Find EC. By BPT: AD/DB = AE/EC → 4/6 = 3/EC → EC = 4.5.
Similar triangles with sides in ratio 2 : 3 have areas in the ratio 4 : 9.

**Common errors**

- Using the side ratio as the area ratio (it must be squared).
- Matching the wrong vertices when writing the similarity.
- Applying Pythagoras to a triangle that is not right-angled.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> 3² + 4² = 5²
> 5² + 12² = 13²
> 8² + 15² = 17²
> 7² + 24² = 25²
> *Why it sticks:* the pairs 3-4, 5-12, 8-15, 7-24 each have hypotenuse one or two more than the larger leg; multiples of a triple (6-8-10) also work.

### 3.6 Circles — chords, arcs, angles in a segment, cyclic quadrilaterals

**Definition.** A **circle** is the set of points at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points of the circle; a **diameter** is a chord through the centre. An **arc** is a part of the circle. A **cyclic quadrilateral** has all four vertices on a circle.

**Key facts**

1. The perpendicular from the centre to a chord bisects the chord, and the line from the centre to the midpoint of a chord is perpendicular to it.
2. Equal chords are equidistant from the centre, and the converse.
3. The angle subtended by an arc at the centre is **double** the angle it subtends at any point on the remaining part of the circle.
4. Angles in the same segment are equal.
5. The angle in a semicircle is 90°.
6. In a cyclic quadrilateral opposite angles sum to 180°; the exterior angle equals the interior opposite angle.

**Worked example**

(i) An arc subtends 80° at the centre: the angle at the circumference is 40°.
(ii) A chord is 3 cm from the centre of a circle of radius 5 cm. Half-chord = √(5² − 3²) = 4 cm, so chord = 8 cm.
(iii) In cyclic quadrilateral ABCD, ∠A = 70°, so ∠C = 180° − 70° = 110°.

**Common errors**

- Halving the wrong way: the angle at the **centre** is double, not the circumference.
- Using the cyclic property for a quadrilateral that is not cyclic.
- Forgetting the perpendicular distance when finding chord length.

> **🧠 Mnemonic — the circle theorems**
> **"Centre is Double, Same segment Same, Semicircle is Square, Cyclic adds to 180"**
> Centre double — angle at centre = 2 × angle at circumference
> Same segment — equal angles
> Semicircle — 90° (the "right angle", a square corner)
> Cyclic — opposite angles sum to 180°
> *Why it sticks:* four short phrases, one per theorem.

### 3.7 Tangents

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, the **point of contact**.

**Key facts**

1. The tangent at a point is perpendicular to the radius through that point.
2. From an external point exactly two tangents can be drawn, and their lengths are equal.
3. No tangent can be drawn from a point inside the circle.
4. Tangent length from a point at distance d from the centre: √(d² − r²).

**Worked example**

A point P is 13 cm from the centre of a circle of radius 5 cm. Tangent length = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.

**Common errors**

- Forgetting the right angle between tangent and radius.
- Using the diameter in place of the radius.
- Assuming the two tangents are equal when they are drawn from different points.

> **🧠 Mnemonic — tangents from an outside point**
> **"Twin Tangents, Touching at ninety"**
> Twin — the two tangents from one external point are equal
> Touching at ninety — tangent meets the radius at 90°
> *Why it sticks:* the 5-12-13 triangle (radius, tangent, centre-to-point) appears again and again.

### 3.8 Constructions

**Definition.** A **geometrical construction** draws a figure using only a ruler (unmarked straightedge) and compasses.

**Key facts**

1. Basic constructions: bisect a line segment; bisect an angle; perpendicular at a point; angles of 60°, 90°, 30°, 45°, 120°.
2. A triangle can be constructed given SSS, SAS, ASA/AAS, or RHS.
3. A line segment is divided in a given ratio using a parallel-line (equal arcs) method based on the BPT.
4. Tangent to a circle at a point on it: draw the radius, then the perpendicular to it at that point.

**Worked example**

Construct the tangents from an external point P to a circle with centre O:

1. Join OP.
2. Bisect OP; M is its midpoint.
3. With centre M and radius MO draw a circle meeting the given circle at A and B.
4. Join PA and PB. Each is a tangent, because ∠OAP is the angle in a semicircle, i.e. 90°.

**Common errors**

- Changing the compass opening between arcs that must be equal.
- Erasing construction arcs (they are the proof).
- Measuring with a protractor when the question asks for a construction.

> **🧠 Mnemonic — tangents from an external point (steps)**
> **"Join, Mid, Circle, Join"**
> Join — join O to P
> Mid — find the midpoint M of OP
> Circle — draw the circle on OP as diameter
> Join — join P to the two points where the circles meet
> *Why it sticks:* four verbs in the order you act.

### 3.9 Coordinate geometry — distance and section formulae

**Definition.** The position of a point in a plane is given by an ordered pair (x, y), its **coordinates**, measured from two perpendicular axes meeting at the **origin** O(0, 0).

**Key facts**

1. Quadrants (anticlockwise from top right): I (+, +); II (−, +); III (−, −); IV (+, −).
2. Points on the x-axis have y = 0; on the y-axis, x = 0.

**Rules**

- **Distance formula:** d = √[(x₂ − x₁)² + (y₂ − y₁)²].
- **Section formula (internal):** the point dividing the segment from A(x₁, y₁) to B(x₂, y₂) in the ratio m : n is ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)).
- **Midpoint:** ((x₁ + x₂)/2, (y₁ + y₂)/2) (the case m = n).
- **Centroid** of a triangle: ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).

**Worked example**

(i) Distance between (2, 3) and (6, 6): √(16 + 9) = 5.
(ii) The point dividing A(1, 2) and B(7, 8) in the ratio 1 : 2: x = (1 × 7 + 2 × 1)/3 = 3; y = (1 × 8 + 2 × 2)/3 = 4. The point is (3, 4).

**Common errors**

- Dropping the squares or the square root in the distance formula.
- Swapping m and n in the section formula.
- Sign errors when a coordinate is negative.

> **🧠 Mnemonic — section formula cross-pairing**
> **"m goes with the far point"**
> m — multiplies the coordinates of B (the second point)
> n — multiplies the coordinates of A (the first point)
> Divide by m + n
> *Why it sticks:* the ratio m : n starts at A, so the weight on B is m: the larger the m, the closer to B.

---

## Unit 4 — Mensuration

### 4.1 Perimeter and area of plane figures

**Definition.** **Perimeter** is the total length of the boundary of a closed plane figure (unit: cm, m). **Area** is the measure of the surface enclosed (unit: cm², m²).

**Key facts and formulae**

| Figure | Perimeter | Area |
|---|---|---|
| Rectangle (l, b) | 2(l + b) | l × b |
| Square (a) | 4a | a² |
| Triangle (base b, height h) | sum of sides | ½ × b × h |
| Triangle (sides a, b, c), s = (a + b + c)/2 | a + b + c | √[s(s − a)(s − b)(s − c)] (Heron) |
| Equilateral triangle (a) | 3a | (√3/4) a² |
| Parallelogram | 2(a + b) | base × height |
| Rhombus (diagonals d₁, d₂) | 4 × side | ½ d₁ d₂ |
| Trapezium (parallel sides a, b; height h) | sum of sides | ½ (a + b) h |
| Circle (r) | 2πr (circumference) | πr² |

Use π = 22/7 or 3.14 as the question states.

**Worked example**

(i) Triangle with sides 13, 14, 15 cm: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².
(ii) Circle of radius 7 cm: circumference = 2 × 22/7 × 7 = 44 cm; area = 22/7 × 49 = 154 cm².

**Common errors**

- Using the slant side instead of the perpendicular height.
- Mixing units (m with cm) or writing cm instead of cm² for area.
- Using diameter in πr².

> **🧠 Mnemonic — the half-family**
> **"Triangle, Rhombus, Trapezium all carry a half"**
> Triangle — ½ b h
> Rhombus — ½ d₁ d₂
> Trapezium — ½ (a + b) h
> *Why it sticks:* three figures with one factor in common, so the ½ is the hook.

### 4.2 Surface area and volume of the cube, cuboid, cylinder, cone and sphere

**Definition.** **Surface area** is the total area of the outer surface (cm²). **Volume** is the space occupied (cm³). **Lateral** or **curved surface area** excludes the base(s); **total surface area** includes them.

**Key facts and formulae**

| Solid | Lateral / curved surface area | Total surface area | Volume |
|---|---|---|---|
| Cube (a) | 4a² | 6a² | a³ |
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | l b h |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, slant l) | πrl | πr(l + r) | ⅓πr²h |
| Sphere (r) | — | 4πr² | (4/3)πr³ |
| Hemisphere (r) | 2πr² | 3πr² | (2/3)πr³ |

- Cone: l = √(r² + h²).
- Diagonal of a cube = a√3; of a cuboid = √(l² + b² + h²).

**Worked example**

A cone has r = 7 cm, h = 24 cm.

1. l = √(49 + 576) = √625 = 25 cm.
2. Curved surface area = 22/7 × 7 × 25 = 550 cm².
3. Volume = ⅓ × 22/7 × 49 × 24 = 1,232 cm³.

A cylinder with r = 7 cm and h = 10 cm has volume 22/7 × 49 × 10 = 1,540 cm³.

**Common errors**

- Using the height instead of the slant height in the cone's curved surface area.
- Forgetting the ⅓ in the volume of a cone.
- Giving volume in square units.

> **🧠 Mnemonic — cone, hemisphere, cylinder volumes**
> **"1 : 2 : 3"**
> 1 — cone (⅓πr²h)
> 2 — hemisphere ((2/3)πr³)
> 3 — cylinder (πr²h)
> *Why it sticks:* with the same radius and height h = r, the volumes are in the ratio 1 : 2 : 3, so the cone is one-third of the cylinder.

---

## Unit 5 — Trigonometry

### 5.1 Trigonometric ratios of an acute angle

**Definition.** In a right-angled triangle, for an acute angle θ the **ratios** are defined with the sides: opposite (to θ), adjacent (to θ), hypotenuse (opposite the right angle). The ratios depend only on the angle, not on the size of the triangle.

**Key facts**

1. sin θ = opposite / hypotenuse; cos θ = adjacent / hypotenuse; tan θ = opposite / adjacent.
2. cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.
3. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
4. For acute θ, sin and cos lie between 0 and 1; sec and cosec are at least 1.

**Worked example**

In a right triangle with sides 3, 4, 5, let θ be the angle opposite the side 3: sin θ = 3/5, cos θ = 4/5, tan θ = 3/4.
If sin A = 5/13: adjacent = √(169 − 25) = 12, so cos A = 12/13, tan A = 5/12.

**Common errors**

- Swapping opposite and adjacent when the reference angle changes.
- Taking sin and cos as ratios of any two sides.
- Writing sin θ as "sin × θ".

> **🧠 Mnemonic — the three basic ratios**
> **"SOH-CAH-TOA"**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard chant, said as one word.

### 5.2 Trigonometric ratios of standard angles

**Definition.** The **standard angles** are 0°, 30°, 45°, 60° and 90°; their ratios are exact values.

**Key facts**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin θ | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos θ | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan θ | 0 | 1/√3 | 1 | √3 | not defined |

**Rules**

- Complementary angles: sin(90° − θ) = cos θ, cos(90° − θ) = sin θ, tan(90° − θ) = cot θ.

**Worked example**

(i) sin 30° cos 60° + cos 30° sin 60° = (1/2)(1/2) + (√3/2)(√3/2) = 1/4 + 3/4 = 1.
(ii) sin 35° / cos 55° = 1, because cos 55° = sin(90° − 55°) = sin 35°.

**Common errors**

- Assigning tan 90° a value; it is undefined.
- Mixing the sin and cos rows.
- Treating sin(A + B) as sin A + sin B.

> **🧠 Mnemonic — sine values of 0°, 30°, 45°, 60°, 90°**
> **"√0, √1, √2, √3, √4, each over 2"**
> √0/2 = 0 (sin 0°)
> √1/2 = 1/2 (sin 30°)
> √2/2 = 1/√2 (sin 45°)
> √3/2 (sin 60°)
> √4/2 = 1 (sin 90°)
> Cosine is the same list read backwards.
> *Why it sticks:* counting 0 to 4 under a root, then reading it in reverse for cosine.

### 5.3 Trigonometric identities

**Definition.** A **trigonometric identity** is an equation true for every angle for which both sides are defined.

**Rules**

- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ

(Divide the first by cos²θ to obtain the second, and by sin²θ to obtain the third.)

**Worked example**

Prove (sin θ + cos θ)² + (sin θ − cos θ)² = 2.
LHS = (sin²θ + 2 sinθ cosθ + cos²θ) + (sin²θ − 2 sinθ cosθ + cos²θ) = 2(sin²θ + cos²θ) = 2 = RHS.

**Common errors**

- Writing sin²θ + cos²θ = sin θ + cos θ.
- Working on both sides of the equation at once; instead, take one side to the other.
- Forgetting to convert everything to sin and cos when stuck.

> **🧠 Mnemonic — the three identities**
> **"One plus tan-square is sec-square; divide the first by cos-square"**
> sin² + cos² = 1 — the parent identity
> ÷ cos² → 1 + tan² = sec²
> ÷ sin² → 1 + cot² = cosec²
> *Why it sticks:* you only need to remember one identity; the other two are one division away.

### 5.4 Heights and distances

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the observer's eye. The **angle of depression** is the angle between the horizontal and the line of sight to an object below the eye.

**Key facts**

1. Both angles are measured from the **horizontal** line through the eye.
2. The angle of elevation from point A to B equals the angle of depression from B to A (alternate angles).
3. Draw a right triangle: height as the opposite side, horizontal distance as the adjacent side. So tan θ = height / distance.

**Worked example**

From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Height = 30 × tan 60° = 30√3 ≈ 30 × 1.732 = 51.96 m (about 52 m). If the angle were 30°, height = 30/√3 = 10√3 ≈ 17.32 m.

**Common errors**

- Measuring the angle from the vertical.
- Forgetting to add the observer's eye height when the question gives it.
- Using sin or cos where tan is needed (height and distance both known or sought).

> **🧠 Mnemonic — where the angle is measured**
> **"Look UP from level = Elevation, look DOWN from level = Depression"**
> Elevation — above the horizontal
> Depression — below the horizontal
> *Why it sticks:* the "level" line is the reference; the direction of the look names the angle.

---

## Unit 6 — Statistics

### 6.1 Data and its representation

**Definition.** **Data** are collected facts or figures. **Raw (ungrouped) data** are in the order collected. A **frequency distribution** shows how often each value or class occurs. **Primary data** are collected first-hand; **secondary data** come from existing sources.

**Key facts**

1. **Range** = highest value − lowest value.
2. **Class interval**: a group such as 10–20. **Class width** = upper limit − lower limit. **Class mark** = (lower limit + upper limit)/2.
3. **Frequency** = number of observations in a class. **Cumulative frequency** = running total of frequencies.
4. Tally marks record counts in groups of five (four vertical strokes crossed by one).
5. Inclusive classes (10–19, 20–29) must be converted to exclusive (9.5–19.5, …) before graphing.

**Worked example**

Marks of 20 students grouped into classes:

| Class | 0–10 | 10–20 | 20–30 |
|---|---|---|---|
| Frequency | 5 | 8 | 7 |
| Class mark | 5 | 15 | 25 |
| Cumulative frequency | 5 | 13 | 20 |

Total = 20 observations; class width = 10.

**Common errors**

- Counting a boundary value in both neighbouring classes. In 10–20, a value of 10 belongs to 10–20 (upper limit excluded) under the exclusive convention.
- Using the wrong class mark.
- Forgetting that the last cumulative frequency equals the total.

> **🧠 Mnemonic — class mark**
> **"Mark is the Middle"**
> Mark — class mark
> Middle — average of the lower and upper limits
> *Why it sticks:* the word starts with the same sound as "middle" and tells you to average the limits.

### 6.2 Bar graph, histogram, frequency polygon, ogive

**Definition.** A **bar graph** shows data by bars of equal width with gaps between them. A **histogram** shows a continuous frequency distribution with touching bars, area proportional to frequency. A **frequency polygon** is formed by joining the mid-points of the tops of the histogram bars. An **ogive** (cumulative frequency curve) plots cumulative frequency against class limits.

**Key facts**

1. Bar graph: categories or discrete data; bars have equal width and gaps.
2. Histogram: classes on the x-axis, frequency on the y-axis, no gaps. If class widths are unequal, frequencies must be adjusted to keep area proportional.
3. Frequency polygon: add an extra class with zero frequency at each end, so the polygon closes on the x-axis.
4. **Less-than ogive:** plot (upper limit, cumulative frequency "less than"). **More-than ogive:** plot (lower limit, cumulative frequency "more than"). The x-value of the intersection of the two ogives is the **median**.

**Worked example**

Using the table in 6.1, the less-than ogive points are (0, 0), (10, 5), (20, 13), (30, 20), joined by a smooth curve. Reading at height n/2 = 10 gives a median of about 16.

**Common errors**

- Leaving gaps between bars of a histogram.
- Plotting cumulative frequency against class marks instead of limits.
- Joining the polygon points but not closing it on the axis.

> **🧠 Mnemonic — bar graph versus histogram**
> **"Bars Break apart, Histograms Hug"**
> Bar graph — bars Break apart (gaps)
> Histogram — bars Hug (touch)
> *Why it sticks:* the first letters pair B-B and H-H.

### 6.3 Mean, median and mode

**Definition.** The **mean** is the sum of observations divided by their number. The **median** is the middle value when data are arranged in order. The **mode** is the most frequent value.

**Rules**

- Ungrouped mean: x̄ = Σx / n. Grouped (direct): x̄ = Σ f x / Σ f, where x is the class mark.
- Assumed-mean method: x̄ = a + Σ f d / Σ f, with d = x − a.
- Ungrouped median: odd n → the ((n + 1)/2)th value; even n → mean of the (n/2)th and (n/2 + 1)th values.
- Grouped median: l + [(n/2 − cf) / f] × h, where l is the lower limit of the median class, cf the cumulative frequency before it, f its frequency, h its width.
- Grouped mode: l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h, where f₁ is the modal-class frequency, f₀ and f₂ the frequencies before and after it.
- Empirical relation: Mode = 3 Median − 2 Mean (approximate, for moderately skewed data).

**Worked example**

(i) Data 3, 5, 7, 8, 12: mean = 35/5 = 7; median (3rd value) = 7.
(ii) Using the table in 6.1 (n = 20):
- Mean: Σ f x = 5(5) + 8(15) + 7(25) = 25 + 120 + 175 = 320; mean = 320/20 = 16.
- Median: n/2 = 10; median class 10–20 (cf up to 10 is 5, then 13 ≥ 10); median = 10 + (10 − 5)/8 × 10 = 16.25.
- Mode: modal class 10–20, f₁ = 8, f₀ = 5, f₂ = 7; mode = 10 + (8 − 5)/(16 − 5 − 7) × 10 = 10 + 3/4 × 10 = 17.5.

**Common errors**

- Not arranging data in order before taking the median.
- Using class limits instead of class marks for the mean.
- Using n/2 in place of cf when locating the median class (compare n/2 to the cumulative column).

> **🧠 Mnemonic — the three averages**
> **"Mean = Mathematical average, Median = Middle, Mode = Most"**
> Mean — add up and divide
> Median — Middle value in order
> Mode — Most frequent
> *Why it sticks:* the "Me" in Median and "Mo" in Mode map to Middle and Most.

### 6.4 Elementary probability

**Definition.** **Probability** measures how likely an event is. For an experiment with equally likely outcomes, P(E) = (number of outcomes favourable to E) / (total number of outcomes). The set of all outcomes is the **sample space**.

**Key facts**

1. 0 ≤ P(E) ≤ 1. P = 0 is an **impossible** event; P = 1 is a **certain** event.
2. P(E) + P(not E) = 1.
3. The sum of the probabilities of all outcomes of an experiment is 1.
4. A standard deck has 52 cards: 4 suits of 13; 4 kings, 4 queens, 4 jacks; 26 red, 26 black. A die has outcomes 1 to 6.

**Worked example**

(i) Die: P(prime) = 3/6 = 1/2 (primes: 2, 3, 5).
(ii) Two coins tossed: sample space HH, HT, TH, TT. P(exactly one head) = 2/4 = 1/2.
(iii) A card from 52: P(king) = 4/52 = 1/13; P(not a king) = 1 − 1/13 = 12/13.

**Common errors**

- Counting 1 as a prime on a die.
- Writing a probability greater than 1 or as a negative number.
- Treating outcomes as equally likely when they are not (the total of two dice is not equally likely).

> **🧠 Mnemonic — the probability scale**
> **"0 = Never, 1 = Always"**
> 0 — impossible, never happens
> 1 — certain, always happens
> Everything else lies between, as a fraction
> *Why it sticks:* the scale is a number line from "never" to "always".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | nesting of number sets | "Nobody Wants Zero Quarrels, Really" | N — Natural; W — Whole; Z — Integers (Zahlen); Q — Rational (Quotient); R — Real |
| 2 | laws of exponents (same base) | "Multiply → Add, Divide → Subtract, Power → Multiply" | M — multiplying powers: add the exponents; D — dividing powers: subtract the exponents; P — power of a power: multiply the exponents |
| 3 | order of factorisation methods | "Careful Gardeners Sow Flowers" | C — Common factor first; G — Grouping; S — Split the middle term; F — Formulae (identities) |
| 4 | signs in the sum/difference of cubes | "SOAP" | S — Same sign as in the cube expression (first bracket); O — Opposite sign (middle term of the trinomial); A — Always; P — Positive (last term) |
| 5 | nature of solutions of a pair of linear equations | "Different → One, Parallel → None, Same → Many" | Different ratios (a₁/a₂ ≠ b₁/b₂) — one solution; Parallel (c-ratio differs) — no solution; Same line (all three ratios equal) — infinitely many |
| 6 | the quadratic formula (spoken) | "Minus b, plus or minus the root of b squared minus four a c, all over two a" | −b — minus b; ± — plus or minus; √(b² − 4ac) — root of the discriminant; 2a — all over two a |
| 7 | sum of an AP | "Average of first and last, times the count" | (a + l)/2 — average of first and last; × n — times the number of terms |
| 8 | test for proportion | "Product of Extremes = Product of Means" | E — extremes (first and last): a and d; M — means (middle two): b and c; a × d = b × c |
| 9 | which base for which percentage | "Profit on Cost, Discount on Marked" | Profit and loss percent — base is Cost price; Discount percent — base is Marked price |
| 10 | simple interest formula | "Please Remember To divide by 100" | P — Principal; R — Rate; T — Time; ÷100 — divide the product by one hundred |
| 11 | instalment cost trail | "Down + Dues = Dear price" | Down — down payment; Dues — the sum of all instalments; Dear — the dearer instalment price (above the cash price) |
| 12 | FD versus RD | "Fixed = Full once, Recurring = Regular monthly" | FD — Fixed: one full lump sum at the start; RD — Recurring: a regular amount every month |
| 13 | angle pairs with parallel lines | "F, Z, C" | F-shape — corresponding angles equal; Z-shape — alternate interior angles equal; C-shape — co-interior angles add up to 180° |
| 14 | valid congruence tests | "SAS · ASA · AAS · SSS · RHS — banned: AAA and SSA" | S-A-S — two sides, angle between; A-S-A — two angles, side between; A-A-S — two angles, a side not between; S-S-S — three sides; R-H-S — right angle, hypotenuse, side |
| 15 | line → centre pairs | "My Cat Always Obeys Big Idle Pet Cows" | M C — Median → Centroid; A O — Altitude → Orthocentre; B I — (Angle) Bisector → Incentre; P C — Perpendicular bisector → Circumcentre |
| 16 | what diagonals do | "Parallelogram bisects, Rectangle is Rod-equal, Rhombus Right-angles" | Parallelogram — diagonals bisect each other; Rectangle — diagonals equal; Rhombus — diagonals cross at right angles |
| 17 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | 3² + 4² = 5²; 5² + 12² = 13²; 8² + 15² = 17²; 7² + 24² = 25² |
| 18 | the circle theorems | "Centre is Double, Same segment Same, Semicircle is Square, Cyclic adds to 180" | Centre double — angle at centre = 2 × angle at circumference; Same segment — equal angles; Semicircle — 90° (the "right angle", a square corner); Cyclic — opposite angles sum to 180° |
| 19 | tangents from an outside point | "Twin Tangents, Touching at ninety" | Twin — the two tangents from one external point are equal; Touching at ninety — tangent meets the radius at 90° |
| 20 | tangents from an external point (steps) | "Join, Mid, Circle, Join" | Join — join O to P; Mid — find the midpoint M of OP; Circle — draw the circle on OP as diameter; Join — join P to the two points where the circles meet |
| 21 | section formula cross-pairing | "m goes with the far point" | m — multiplies the coordinates of B (the second point); n — multiplies the coordinates of A (the first point); Divide by m + n |
| 22 | the half-family | "Triangle, Rhombus, Trapezium all carry a half" | Triangle — ½ b h; Rhombus — ½ d₁ d₂; Trapezium — ½ (a + b) h |
| 23 | cone, hemisphere, cylinder volumes | "1 : 2 : 3" | 1 — cone (⅓πr²h); 2 — hemisphere ((2/3)πr³); 3 — cylinder (πr²h) |
| 24 | the three basic ratios | "SOH-CAH-TOA" | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 25 | sine values of 0°, 30°, 45°, 60°, 90° | "√0, √1, √2, √3, √4, each over 2" | √0/2 = 0 (sin 0°); √1/2 = 1/2 (sin 30°); √2/2 = 1/√2 (sin 45°); √3/2 (sin 60°); √4/2 = 1 (sin 90°); Cosine is the same list read backwards. |
| 26 | the three identities | "One plus tan-square is sec-square; divide the first by cos-square" | sin² + cos² = 1 — the parent identity; ÷ cos² → 1 + tan² = sec²; ÷ sin² → 1 + cot² = cosec² |
| 27 | where the angle is measured | "Look UP from level = Elevation, look DOWN from level = Depression" | Elevation — above the horizontal; Depression — below the horizontal |
| 28 | class mark | "Mark is the Middle" | Mark — class mark; Middle — average of the lower and upper limits |
| 29 | bar graph versus histogram | "Bars Break apart, Histograms Hug" | Bar graph — bars Break apart (gaps); Histogram — bars Hug (touch) |
| 30 | the three averages | "Mean = Mathematical average, Median = Middle, Mode = Most" | Mean — add up and divide; Median — Middle value in order; Mode — Most frequent |
| 31 | the probability scale | "0 = Never, 1 = Always" | 0 — impossible, never happens; 1 — certain, always happens; Everything else lies between, as a fraction |

---

## Sources

- Parent syllabus file: `01-School/Open-Schooling/APOSS.md`, section 3.1 (SSC Mathematics 211, Modules and sub-topics).
- Curriculum lineage: NIOS Secondary Mathematics course (code 311), the outline on which the APOSS code block is modelled, as stated in `APOSS.md`.
- Standard school-mathematics results (algebraic identities, circle theorems, coordinate geometry, mensuration, trigonometry, statistics) are universal; wording follows NCERT-level Class 9-10 usage.
- APOSS textbook PDFs by code (`apopenschool.ap.gov.in`) were **not** opened; see the Unverified note at the top and in 2.4 and 2.5.
