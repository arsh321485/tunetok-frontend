---
notes_for: school|MH|Class-11|Commerce
board: MSBSHSE (Maharashtra State Board), Balbharati
level: Class 11 / FYJC (Senior Secondary) - Commerce
subject: Mathematics and Statistics (Commerce)
textbook: Mathematics and Statistics (Commerce) Parts I and II, Standard Eleven (Balbharati, 2019 edition)
session: 2026-27
mnemonic_count: 8
last_written: 2026-10-12
---

# Maharashtra Class 11 (FYJC) - Mathematics and Statistics (Commerce): Complete Study Notes
*Based on the syllabus in `../MH_Class-11_Commerce.md` 3.4.1 - Textbook: Mathematics and Statistics (Commerce) Parts I and II, Standard Eleven (Balbharati, 2019 edition) - Pattern: 80 theory + 20 internal = 100*

## How to use these notes
The parent syllabus gives twelve content areas (not numbered chapters); each is an Area and each listed topic a sub-heading. Every chapter/sub-topic in the syllabus table has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and (where there is a list) a mnemonic. All mnemonics are collected in **Section Mnemonics Master List** at the end.

> ⚠️ Unverified - the parent file flags that the chapter division and placement of Linear Programming, Time Series and Index Numbers between Class 11 and 12 is unconfirmed; notes cover all listed areas. Some examples (Bayes, bill discount) use standard textbook methods.


---

## Area 1 - Sets and Relations

### 1.1 Sets, operations, Venn diagrams and the inclusion-exclusion principle

**Definition.** A **set** is a well-defined collection of objects. Operations: union, intersection, difference, complement.

**Key facts**
1. n(A U B) = n(A) + n(B) - n(A n B).
2. n(A U B U C) = n(A)+n(B)+n(C) - n(A n B) - n(B n C) - n(A n C) + n(A n B n C).
3. De Morgan: (A U B)' = A' n B'; (A n B)' = A' U B'.

**Rules.** Use Venn diagrams to avoid double counting.

**Worked example.** In a class, 30 like tea, 20 like coffee, 10 like both: n(T U C) = 30 + 20 - 10 = 40.

**Common errors.** Forgetting to subtract the intersection.

### 1.2 Intervals

**Definition.** **Intervals** are subsets of real numbers: open (a,b), closed [a,b], half-open (a,b], [a,b).

**Key facts**
1. Open excludes endpoints; closed includes them.
2. Length of an interval = b - a.

**Rules.** Round bracket excludes; square bracket includes.

**Worked example.** [2,5) contains 2 but not 5.

**Common errors.** Mixing up brackets.

### 1.3 Cartesian product

**Definition.** **A x B** = {(a,b) : a in A, b in B}.

**Key facts**
1. n(A x B) = n(A) x n(B).
2. A x B is not equal to B x A in general.

**Rules.** Ordered pairs.

**Worked example.** A = {1,2}, B = {3}: A x B = {(1,3),(2,3)}.

**Common errors.** Assuming A x B = B x A.

### 1.4 Relations and their types

**Definition.** A **relation** from A to B is a subset of A x B.

**Key facts**
1. Reflexive: (a,a) in R for all a; symmetric: (a,b) in R implies (b,a) in R; transitive: (a,b),(b,c) in R implies (a,c) in R.
2. Equivalence relation = reflexive + symmetric + transitive.
3. Number of relations from A to B = 2^(mn).

**Rules.** Test each property separately.

**Worked example.** R = {(a,b): a = b} on any set is an equivalence relation.

**Common errors.** Checking only two of the three properties.

> **🧠 Mnemonic - Equivalence relation**
> **RST**
> R - Reflexive
> S - Symmetric
> T - Transitive
> *Why it sticks:* Rest-Sit-Talk: all three must hold.

---

## Area 2 - Functions

### 2.1 Types of function

**Definition.** A **function** f: A -> B assigns to each element of A exactly one element of B.

**Key facts**
1. One-one (injective), onto (surjective), bijective (both), constant, identity, even/odd functions.
2. Domain, codomain, range.

**Rules.** Horizontal line test for one-one.

**Worked example.** f(x) = 2x + 1 on R is one-one and onto.

**Common errors.** Calling a many-one function one-one.

### 2.2 Composite and inverse functions

**Definition.** **Composite** (g o f)(x) = g(f(x)); **inverse** f^-1 exists only for bijective f.

**Key facts**
1. (f o g) is not equal to (g o f) generally.
2. f(f^-1(x)) = x.

**Rules.** Inverse: interchange x and y and solve.

**Worked example.** f(x) = 2x+3: y = 2x+3 gives x = (y-3)/2, so f^-1(x) = (x-3)/2.

**Common errors.** Applying g before f in g o f.

### 2.3 Standard functions and graphs

**Definition.** Standard functions: modulus, signum, greatest integer, exponential, logarithmic.

**Key facts**
1. |x| = x if x >= 0, -x if x < 0.
2. [x] = greatest integer <= x.
3. Exponential a^x and log are inverses.

**Rules.** Know the graph shape of each.

**Worked example.** [3.7] = 3; [-1.2] = -2.

**Common errors.** Taking [-1.2] as -1.

### 2.4 Algebra of functions

**Definition.** For f and g: (f+g)(x) = f(x)+g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) not equal to 0.

**Key facts**
1. Domain is the intersection of domains.

**Rules.** Check domain before dividing.

**Worked example.** f(x) = x, g(x) = x-1: (f/g)(x) = x/(x-1), x not equal to 1.

**Common errors.** Ignoring excluded points.

---

## Area 3 - Complex Numbers

### 3.1 Algebra of complex numbers

**Definition.** A **complex number** is z = a + ib with i^2 = -1.

**Key facts**
1. Add/subtract real and imaginary parts separately; multiply as binomials.
2. i^2 = -1, i^3 = -i, i^4 = 1.

**Rules.** (a+ib)(c+id) = (ac-bd) + i(ad+bc).

**Worked example.** (2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i.

**Common errors.** Taking i^2 = 1.

### 3.2 Conjugate and modulus

**Definition.** Conjugate of z = a+ib is a-ib; modulus |z| = sqrt(a^2+b^2).

**Key facts**
1. z times conjugate = |z|^2.
2. |z1 z2| = |z1||z2|.

**Rules.** Division: multiply numerator and denominator by conjugate of denominator.

**Worked example.** 1/(3+4i) = (3-4i)/25.

**Common errors.** Taking |z| = a+b.

### 3.3 Argand diagram and polar form

**Definition.** A complex number is plotted as the point (a,b) on the Argand plane; polar form z = r(cos t + i sin t).

**Key facts**
1. r = |z|; t = argument.
2. Choose t in correct quadrant.

**Rules.** tan t = b/a with quadrant check.

**Worked example.** z = 1 + i: r = sqrt2, t = 45 degrees.

**Common errors.** Ignoring the quadrant of z.

### 3.4 De Moivre's theorem

**Definition.** (cos t + i sin t)^n = cos nt + i sin nt.

**Key facts**
1. Useful to find powers and roots.

**Rules.** Valid for integer n (and rational n in root form).

**Worked example.** (cos 30 + i sin 30)^3 = cos 90 + i sin 90 = i.

**Common errors.** Applying it to non-unit modulus without adjusting.

### 3.5 Cube roots of unity

**Definition.** Cube roots of unity: 1, w, w^2 where w = (-1 + i sqrt3)/2.

**Key facts**
1. 1 + w + w^2 = 0; w^3 = 1.
2. w^2 = conjugate of w.

**Rules.** Use w^3 = 1 to reduce powers.

**Worked example.** w^7 = w^(6+1) = w.

**Common errors.** Saying w^3 = w.

> **🧠 Mnemonic - Cube roots of unity**
> **1 W W2**
> 1 - 1 + w + w^2 = 0
> 2 - w^3 = 1
> 3 - product of w and w^2 is 1
> *Why it sticks:* Sum zero, cube one.

---

## Area 4 - Sequences and Series

### 4.1 Arithmetic progression

**Definition.** An **AP** has a constant common difference d.

**Key facts**
1. Tn = a + (n-1)d; Sn = n/2 [2a + (n-1)d] = n/2 (a + l).

**Rules.** Terms in AP: a-d, a, a+d.

**Worked example.** AP 3, 7, 11: T10 = 3 + 9x4 = 39; S10 = 5 x (3+39) = 210.

**Common errors.** Using n instead of n-1.

### 4.2 Geometric progression

**Definition.** A **GP** has constant common ratio r.

**Key facts**
1. Tn = a r^(n-1); Sn = a(r^n - 1)/(r - 1) for r > 1.

**Rules.** Terms in GP: a/r, a, ar.

**Worked example.** GP 2, 6, 18: T5 = 2 x 3^4 = 162.

**Common errors.** Using n instead of n-1.

### 4.3 Harmonic progression

**Definition.** A **HP** is a sequence whose reciprocals form an AP.

**Key facts**
1. Tn of HP = 1/(a + (n-1)d) where a, d belong to the reciprocal AP.

**Rules.** Convert to AP, solve, invert.

**Worked example.** HP 1/2, 1/4, 1/6: AP 2, 4, 6.

**Common errors.** Applying AP formula directly.

### 4.4 AM, GM, HM and their relation

**Definition.** AM = (a+b)/2; GM = sqrt(ab); HM = 2ab/(a+b).

**Key facts**
1. AM >= GM >= HM; GM^2 = AM x HM for two numbers.

**Rules.** Equality holds only when a = b.

**Worked example.** a=4, b=16: AM = 10, GM = 8, HM = 6.4; GM^2 = 64 = 10 x 6.4.

**Common errors.** Writing HM > AM.

> **🧠 Mnemonic - AM, GM, HM order**
> **AGH**
> A - Arithmetic mean - biggest
> G - Geometric mean - middle
> H - Harmonic mean - smallest
> *Why it sticks:* Alphabetical order = size order.

### 4.5 Sum to infinity

**Definition.** For a GP with |r| < 1, S-infinity = a/(1 - r).

**Key facts**
1. Series converges only when |r| < 1.

**Rules.** Check |r| < 1 first.

**Worked example.** 1 + 1/2 + 1/4 + ... = 1/(1 - 1/2) = 2.

**Common errors.** Using it for r >= 1.

### 4.6 Special series

**Definition.** Special sums: sum n = n(n+1)/2; sum n^2 = n(n+1)(2n+1)/6; sum n^3 = [n(n+1)/2]^2.

**Key facts**
1. Used to sum series like 1^2 + 2^2 + ... + n^2.

**Rules.** Memorise the three standard sums.

**Worked example.** 1^2 + ... + 5^2 = 5x6x11/6 = 55.

**Common errors.** Mixing the n^2 and n^3 formulas.

---

## Area 5 - Permutations and Combinations

### 5.1 Fundamental principle of counting and factorial

**Definition.** **Multiplication principle:** if one job can be done in m ways and another in n ways, both in m x n ways. **Addition principle:** either, in m + n ways.

**Key facts**
1. n! = n(n-1)...1; 0! = 1.

**Rules.** 'And' means multiply; 'or' means add.

**Worked example.** 3 shirts and 2 trousers give 6 outfits.

**Common errors.** Adding when the choices are sequential.

### 5.2 Permutations (distinct, repeated, circular)

**Definition.** A **permutation** is an arrangement.

**Key facts**
1. nPr = n!/(n-r)!.
2. With repetition: n!/(p! q! r!).
3. Circular: (n-1)!.

**Rules.** Order matters.

**Worked example.** Arrangements of letters of MATHS: 5! = 120; of ALL: 3!/2! = 3.

**Common errors.** Using n! for circular arrangements.

### 5.3 Combinations

**Definition.** A **combination** is a selection.

**Key facts**
1. nCr = n!/[r!(n-r)!]; nCr = nC(n-r); nCr + nC(r-1) = (n+1)Cr.

**Rules.** Order does not matter.

**Worked example.** Choosing 3 from 5: 5C3 = 10.

**Common errors.** Using permutations for selections.

> **🧠 Mnemonic - Permutation vs combination**
> **PC**
> P - Position matters - arrangement
> C - Choose only - selection
> *Why it sticks:* 'P for Position, C for Choose'.

---

## Area 6 - Methods of Induction and the Binomial Theorem

### 6.1 Mathematical induction

**Definition.** Prove P(n) true for all natural numbers by (i) showing P(1) true and (ii) assuming P(k) true and proving P(k+1).

**Key facts**
1. Steps: basis, hypothesis, inductive step, conclusion.

**Rules.** All four steps are required.

**Worked example.** Prove 1 + 2 + ... + n = n(n+1)/2: n=1: 1 = 1. Assume for k: add (k+1) to both sides: k(k+1)/2 + (k+1) = (k+1)(k+2)/2.

**Common errors.** Skipping the basis step.

> **🧠 Mnemonic - Induction steps**
> **BHIC**
> B - Basis
> H - Hypothesis
> I - Induction step
> C - Conclusion
> *Why it sticks:* 'Be Happy In Class'.

### 6.2 Binomial theorem for a positive integral index

**Definition.** (a+b)^n = sum nCr a^(n-r) b^r, r = 0 to n.

**Key facts**
1. n+1 terms; coefficients symmetric; sum of coefficients = 2^n.

**Rules.** Use Pascal's triangle for small n.

**Worked example.** (1+x)^3 = 1 + 3x + 3x^2 + x^3.

**Common errors.** Writing n terms.

### 6.3 General term and middle term

**Definition.** General term T(r+1) = nCr a^(n-r) b^r.

**Key facts**
1. If n even: one middle term T(n/2 + 1); if n odd: two middle terms T((n+1)/2) and T((n+3)/2).

**Rules.** Use general term to find a given power of x.

**Worked example.** Coefficient of x^2 in (1+x)^5 = 5C2 = 10.

**Common errors.** Using r instead of r+1 for term number.

### 6.4 Binomial theorem for negative or fractional index

**Definition.** For |x| < 1: (1+x)^n = 1 + nx + n(n-1)x^2/2! + n(n-1)(n-2)x^3/3! + ... (infinite series).

**Key facts**
1. Valid only if |x| < 1.

**Rules.** Infinite terms; n not a positive integer.

**Worked example.** (1+x)^-1 = 1 - x + x^2 - ... 

**Common errors.** Using it when |x| >= 1.

---

## Area 7 - Determinants and Matrices

### 7.1 Determinants of order 2 and 3 and properties

**Definition.** |a b; c d| = ad - bc. A 3x3 determinant expands along any row or column with cofactors.

**Key facts**
1. Interchange of rows changes sign; two identical rows give zero; row operations R(i) -> R(i) + kR(j) leave value unchanged.

**Rules.** Expand along the row/column with most zeros.

**Worked example.** |2 3; 1 4| = 8 - 3 = 5.

**Common errors.** Forgetting alternating signs in cofactors.

### 7.2 Cramer's rule

**Definition.** For ax+by=e, cx+dy=f: x = Dx/D, y = Dy/D where D = |a b; c d| not 0.

**Key facts**
1. If D = 0 no unique solution.

**Rules.** Replace column of unknown by constants.

**Worked example.** x+y=3, x-y=1: D=-2, Dx=-4, Dy=-2: x=2, y=1.

**Common errors.** Dividing by D = 0.

### 7.3 Matrices and algebra of matrices

**Definition.** A **matrix** is a rectangular array of numbers; operations: addition, scalar multiplication, multiplication.

**Key facts**
1. AB defined if columns of A = rows of B; AB not equal to BA generally; transpose (AB)' = B'A'.

**Rules.** Row-by-column multiplication.

**Worked example.** [1 2][3;4] = 1x3 + 2x4 = 11.

**Common errors.** Assuming AB = BA.

### 7.4 Inverse of a matrix

**Definition.** A^-1 = adj A / |A|, exists if |A| not 0.

**Key facts**
1. A A^-1 = I; (AB)^-1 = B^-1 A^-1.

**Rules.** For 2x2: swap diagonal, change signs of off-diagonal, divide by determinant.

**Worked example.** A = [2 1; 1 1]: |A| = 1, A^-1 = [1 -1; -1 2].

**Common errors.** Forgetting to divide by |A|.

### 7.5 Solving simultaneous equations

**Definition.** Use matrix method: AX = B gives X = A^-1 B.

**Key facts**
1. Consistent if unique or infinite solutions.

**Rules.** Check |A| not 0.

**Worked example.** x+y=3, x-y=1: A=[1 1;1 -1], X=[2;1].

**Common errors.** Multiplying X = B A^-1.

---

## Area 8 - Limits, Continuity and Differentiation

### 8.1 Limits and standard limits

**Definition.** The **limit** of f(x) as x -> a is the value f(x) approaches.

**Key facts**
1. lim (x^n - a^n)/(x - a) = n a^(n-1); lim sin x / x = 1; lim (e^x - 1)/x = 1; lim (1 + 1/x)^x = e.

**Rules.** Factor or rationalise to remove 0/0.

**Worked example.** lim (x^2 - 4)/(x - 2) = 4.

**Common errors.** Substituting directly in 0/0 form.

> **🧠 Mnemonic - Standard limits**
> **SELP**
> S - sin x / x = 1
> E - (e^x - 1)/x = 1
> L - log(1 + x)/x = 1
> P - power: (x^n - a^n)/(x - a) = n a^(n-1)
> *Why it sticks:* 'Super Easy Limits, Please'.

### 8.2 Continuity

**Definition.** f is **continuous** at a if lim f(x) = f(a).

**Key facts**
1. Left limit = right limit = value.

**Rules.** Check three conditions.

**Worked example.** f(x) = x^2 is continuous everywhere.

**Common errors.** Ignoring the function value.

### 8.3 Derivative from first principles

**Definition.** f'(x) = lim [f(x+h) - f(x)]/h as h -> 0.

**Key facts**
1. Derivative measures rate of change.

**Rules.** Differentiability implies continuity.

**Worked example.** f(x) = x^2: f'(x) = lim (2xh + h^2)/h = 2x.

**Common errors.** Assuming continuity implies differentiability.

### 8.4 Rules of differentiation

**Definition.** Sum, product, quotient rules; d/dx x^n = n x^(n-1).

**Key facts**
1. (uv)' = u'v + uv'; (u/v)' = (u'v - uv')/v^2; d/dx e^x = e^x; d/dx log x = 1/x.

**Rules.** Identify the form before differentiating.

**Worked example.** d/dx (x^2 e^x) = 2x e^x + x^2 e^x.

**Common errors.** Differentiating a product as product of derivatives.

### 8.5 The chain rule

**Definition.** If y = f(g(x)), dy/dx = f'(g(x)) . g'(x).

**Key facts**
1. Differentiate outside, then inside.

**Rules.** Work from outside in.

**Worked example.** y = (3x+1)^5: dy/dx = 5(3x+1)^4 x 3.

**Common errors.** Forgetting the inner derivative.

---

## Area 9 - Commercial Mathematics

### 9.1 Ratio, proportion and partnership

**Definition.** If a:b = c:d then ad = bc. In partnership, profit is shared in ratio of (capital x time).

**Key facts**
1. Simple partnership: capital ratio when time equal.

**Rules.** Profit share = (capital x time) / total.

**Worked example.** A invests 20,000 for 12 months, B 30,000 for 8 months: ratio 240:240 = 1:1.

**Common errors.** Ignoring time.

### 9.2 Percentage, profit and loss

**Definition.** Profit = SP - CP; Profit% = Profit/CP x 100; Loss% = Loss/CP x 100.

**Key facts**
1. SP = CP x (1 + profit%/100).

**Rules.** Percentages on cost price unless stated.

**Worked example.** CP 500, SP 600: profit 20%.

**Common errors.** Taking profit % on selling price.

### 9.3 Simple and compound interest

**Definition.** SI = PRT/100; CI: A = P(1 + r/100)^n.

**Key facts**
1. CI = A - P; for half-yearly, rate halves and periods double.

**Rules.** Convert the compounding period.

**Worked example.** P=10,000, 10% for 2 years: CI = 10,000 x 1.21 - 10,000 = 2,100.

**Common errors.** Using SI formula for CI.

### 9.4 Annuities

**Definition.** An **annuity** is a series of equal payments at regular intervals.

**Key facts**
1. Present value of ordinary annuity = C [1 - (1+i)^-n]/i; future value = C [(1+i)^n - 1]/i.

**Rules.** Ordinary: payment at the end; due: at the start.

**Worked example.** Rs 1,000 per year for 2 years at 10%: FV = 1,000 x (1.21 - 1)/0.1 = 2,100.

**Common errors.** Treating annuity due as ordinary.

### 9.5 Shares, dividend and brokerage

**Definition.** **Face value (FV)** is nominal; **market value (MV)** is the price; **dividend** is a % of FV.

**Key facts**
1. Number of shares = investment / MV; dividend = shares x FV x rate%; yield = dividend / investment x 100.
2. Brokerage is added when buying and deducted when selling.

**Rules.** Dividend is calculated on FV not MV.

**Worked example.** 100 shares FV Rs 10, 20% dividend: Rs 200.

**Common errors.** Computing dividend on market value.

### 9.6 GST - computation, input tax credit, CGST/SGST/IGST

**Definition.** GST is charged on the value of supply; input tax credit offsets tax paid on purchases.

**Key facts**
1. GST payable = output tax - ITC; intra-state: CGST + SGST; inter-state: IGST.

**Rules.** Total GST = rate x value.

**Worked example.** Sale Rs 10,000 at 18%: GST Rs 1,800; ITC Rs 600: payable Rs 1,200.

**Common errors.** Ignoring ITC.

### 9.7 Bills of exchange and discounting

**Definition.** Bill discount: banker's discount BD = face value x rate x time; true discount; cash value = face value - BD.

**Key facts**
1. Time is unexpired period including days of grace.

**Rules.** BD = FV x r x t.

**Worked example.** Bill Rs 10,000, 12%, 3 months: BD = Rs 300; proceeds Rs 9,700.

**Common errors.** Ignoring days of grace.

---

## Area 10 - Statistics

### 10.1 Classification and tabulation

**Definition.** **Classification** arranges data into classes; **tabulation** presents it in rows and columns.

**Key facts**
1. Types of classification: chronological, geographical, qualitative, quantitative.

**Rules.** Frequency distribution counts occurrences.

**Worked example.** Marks grouped as 0-10, 10-20 etc.

**Common errors.** Overlapping classes.

### 10.2 Measures of central tendency

**Definition.** Mean, median and mode.

**Key facts**
1. Mean = sum / n; median = middle value; mode = most frequent; empirical relation: Mode = 3 Median - 2 Mean.

**Rules.** Choose the measure by data nature.

**Worked example.** Data 2, 4, 6, 8, 10: mean 6, median 6.

**Common errors.** Using mean with extreme values.

### 10.3 Measures of dispersion

**Definition.** Range, quartile deviation, mean deviation, variance and standard deviation.

**Key facts**
1. Range = L - S; variance = sum (x - mean)^2 / n; SD = sqrt(variance); coefficient of variation = SD/mean x 100.

**Rules.** Smaller CV means more consistent.

**Worked example.** Data 2, 4, 6: mean 4, variance = (4+0+4)/3 = 8/3.

**Common errors.** Dividing by n-1 in this course unless stated.

### 10.4 Partition values - quartiles, deciles, percentiles

**Definition.** Values dividing a distribution into 4, 10 or 100 equal parts.

**Key facts**
1. Q1 = L + [(N/4 - cf)/f] x h.

**Rules.** Same method as the median with a different position.

**Worked example.** For N=100, Q1 at 25th item.

**Common errors.** Using wrong cumulative frequency.

### 10.5 Skewness

**Definition.** **Skewness** measures the asymmetry of a distribution.

**Key facts**
1. Karl Pearson's coefficient = (Mean - Mode)/SD; Bowley's = (Q3 + Q1 - 2 Median)/(Q3 - Q1).

**Rules.** Positive skew: mean > median > mode.

**Worked example.** Mean 20, mode 14, SD 6: Sk = 1.

**Common errors.** Reversing sign.

### 10.6 Correlation - Karl Pearson's coefficient and Spearman's rank correlation

**Definition.** **Correlation** measures relation between two variables; r lies between -1 and +1.

**Key facts**
1. r = cov(x,y)/(SDx SDy); Spearman's R = 1 - 6 sum d^2 / [n(n^2 - 1)].

**Rules.** r = +1 perfect positive, 0 none, -1 perfect negative.

**Worked example.** n = 5, sum d^2 = 4: R = 1 - 24/120 = 0.8.

**Common errors.** Concluding causation from correlation.

### 10.7 Index numbers - simple, weighted, Laspeyres, Paasche, Fisher and cost-of-living index

**Definition.** An **index number** measures relative change over time.

**Key facts**
1. Laspeyres = sum p1 q0 / sum p0 q0 x 100; Paasche = sum p1 q1 / sum p0 q1 x 100; Fisher = sqrt(L x P).

**Rules.** Base-year quantities for Laspeyres; current-year for Paasche.

**Worked example.** If L = 120, P = 108, Fisher = sqrt(120x108) = 113.8.

**Common errors.** Interchanging base and current-year weights.

> **🧠 Mnemonic - Index number weights**
> **LBPC**
> L - Laspeyres - base-year quantities
> P - Paasche - current-year quantities
> F - Fisher - geometric mean of both
> *Why it sticks:* Laspeyres looks back; Paasche looks present.

### 10.8 Time series - trend by moving-average and least-squares methods

**Definition.** A **time series** records values over time; **trend** is the long-run movement.

**Key facts**
1. Moving average smooths fluctuations; least squares fits y = a + bx.

**Rules.** Odd period moving average centres directly.

**Worked example.** 3-year moving average of 10, 12, 14: 12.

**Common errors.** Wrong period centring.

---

## Area 11 - Probability

### 11.1 Random experiment, sample space and events

**Definition.** A **random experiment** has known outcomes but uncertain result; the **sample space** S is the set of all outcomes; an **event** is a subset.

**Key facts**
1. Sure event S; impossible event empty set; mutually exclusive and exhaustive events.

**Rules.** List S carefully.

**Worked example.** Throw of a die: S = {1,...,6}.

**Common errors.** Missing an outcome.

### 11.2 Classical and axiomatic probability

**Definition.** P(A) = n(A)/n(S); axioms: 0 <= P(A) <= 1; P(S) = 1; P(A U B) = P(A) + P(B) for exclusive events.

**Key facts**
1. P(A') = 1 - P(A).

**Rules.** Equally likely outcomes required.

**Worked example.** P(even on die) = 3/6 = 1/2.

**Common errors.** Applying the classical formula to unequal outcomes.

### 11.3 Addition and multiplication theorems

**Definition.** P(A U B) = P(A) + P(B) - P(A n B); P(A n B) = P(A) P(B|A); independent: P(A n B) = P(A)P(B).

**Key facts**
1. For exclusive events P(A n B) = 0.

**Rules.** Check independence before multiplying.

**Worked example.** P(A)=0.4, P(B)=0.5, independent: P(both) = 0.2.

**Common errors.** Treating exclusive events as independent.

### 11.4 Conditional probability

**Definition.** P(A|B) = P(A n B)/P(B), P(B) > 0.

**Key facts**
1. Reduces the sample space to B.

**Rules.** Divide by probability of given event.

**Worked example.** Two coins; given at least one head, P(both heads) = 1/3.

**Common errors.** Dividing by P(A).

### 11.5 Bayes' theorem

**Definition.** P(Ei|A) = P(Ei) P(A|Ei) / sum P(Ej) P(A|Ej).

**Key facts**
1. Used to revise probability after observing evidence.

**Rules.** Total probability in denominator.

**Worked example.** Machine A makes 60% items (2% defective), B 40% (3% defective); P(from A | defective) = 0.012/(0.012+0.012) = 0.5.

**Common errors.** Forgetting the prior.

---

## Area 12 - Linear Programming

### 12.1 Formulation of an LPP

**Definition.** An **LPP** optimises (max or min) a linear objective function subject to linear constraints.

**Key facts**
1. Decision variables, objective function, constraints, non-negativity.

**Rules.** Define variables first.

**Worked example.** Maximise Z = 3x + 2y s.t. x + y <= 5, x,y >= 0.

**Common errors.** Forgetting non-negativity.

### 12.2 Graphical solution in two variables and the feasible region

**Definition.** Plot constraints; the **feasible region** satisfies all.

**Key facts**
1. Shade the region; corner points are vertices.

**Rules.** Convert inequalities to lines, test a point.

**Worked example.** x + y <= 5 region is below the line.

**Common errors.** Shading the wrong side.

### 12.3 Optimisation

**Definition.** The optimum lies at a corner point of the feasible region.

**Key facts**
1. Evaluate Z at each corner; choose max or min.

**Rules.** Corner point method.

**Worked example.** Corners (0,0), (5,0), (0,5): Z = 0, 15, 10; max Z = 15 at (5,0).

**Common errors.** Using non-corner points.

> **🧠 Mnemonic - LPP steps**
> **FPCE**
> F - Formulate
> P - Plot constraints
> C - Corner points
> E - Evaluate Z
> *Why it sticks:* 'Find Prime Corner Earnings'.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | R - Reflexive; S - Symmetric; T - Transitive |
| 2 | Cube roots of unity | 1 W W2 | 1 - 1 + w + w^2 = 0; 2 - w^3 = 1; 3 - product of w and w^2 is 1 |
| 3 | AM, GM, HM order | AGH | A - Arithmetic mean - biggest; G - Geometric mean - middle; H - Harmonic mean - smallest |
| 4 | Permutation vs combination | PC | P - Position matters - arrangement; C - Choose only - selection |
| 5 | Induction steps | BHIC | B - Basis; H - Hypothesis; I - Induction step; C - Conclusion |
| 6 | Standard limits | SELP | S - sin x / x = 1; E - (e^x - 1)/x = 1; L - log(1 + x)/x = 1; P - power: (x^n - a^n)/(x - a) = n a^(n-1) |
| 7 | Index number weights | LBPC | L - Laspeyres - base-year quantities; P - Paasche - current-year quantities; F - Fisher - geometric mean of both |
| 8 | LPP steps | FPCE | F - Formulate; P - Plot constraints; C - Corner points; E - Evaluate Z |

---

## Sources
- Parent syllabus: `../MH_Class-11_Commerce.md` section 3.4.1.
- Mathematics and Statistics (Commerce) Parts I and II, Standard Eleven, Balbharati (2019); standard HSC/NCERT-level results.
