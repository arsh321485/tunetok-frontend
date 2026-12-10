---
notes_for: school|MH|Class-10
board: MSBSHSE
level: Class 10 (Secondary / SSC Board)
subject: Mathematics
textbook: Mathematics Part I (Algebra) and Part II (Geometry), Standard Ten, Balbharati (2018 revised edition)
session: 2026-27
mnemonic_count: 22
last_written: 2026-10-08
---

# Maharashtra SSC Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../MH_Class-10.md` §3.1 · Textbooks: Balbharati Mathematics Part I (Algebra) and Part II (Geometry), Standard Ten*

## How to use these notes

Paper I (Algebra, 40 marks) has six units and Paper II (Geometry, 40 marks) has seven. Sub-topics are numbered A1.1, A1.2 … for Algebra and G1.1, G1.2 … for Geometry, following the order in the syllabus. Every sub-topic has a definition, rules, a worked example, common errors and (where there is a list or sequence) a 🧠 mnemonic. All mnemonics are collected at the end.

> ⚠️ Unverified — the rollout year of the new SCF-SE / NCERT-aligned Class 10 textbooks (see syllabus §1). These notes follow the existing Balbharati books, which the syllabus says to plan on for 2026-27. Notation and exact textbook phrasing may differ slightly from the edition in use.

---

# PAPER I — ALGEBRA

## Algebra Unit 1 — Linear Equations in Two Variables

### A1.1 Forming and solving simultaneous linear equations

**Definition.** A **linear equation in two variables** has the form ax + by = c, with a, b not both zero. Two such equations considered together are **simultaneous linear equations**; a **solution** is the pair (x, y) satisfying both.

**Key facts**
1. For a1x + b1y = c1 and a2x + b2y = c2, the system has a unique solution if a1/a2 ≠ b1/b2.
2. If a1/a2 = b1/b2 = c1/c2 the lines coincide: infinitely many solutions.
3. If a1/a2 = b1/b2 ≠ c1/c2 the lines are parallel: no solution.

**Worked example.** Solve x + y = 5 and x − y = 1. Adding: 2x = 6, so x = 3. Then y = 5 − 3 = 2. Check: 3 + 2 = 5 and 3 − 2 = 1.

**Common errors.** Giving only x and forgetting y; not checking the answer in both equations.

> **🧠 Mnemonic — the three cases of a pair of linear equations**
> **"UCP: Unique, Coincide, Parallel"**
> U — Unique solution: a1/a2 ≠ b1/b2 (lines intersect)
> C — Coincident: all three ratios equal (infinitely many)
> P — Parallel: first two ratios equal, third differs (none)
> *Why it sticks:* Think of two roads: they cross once, overlap completely, or never meet.

### A1.2 Elimination and substitution methods

**Definition.** The **elimination method** removes one variable by making its coefficients equal in size and adding or subtracting the equations. The **substitution method** expresses one variable in terms of the other from one equation and substitutes it in the second.

**Rules**
- Elimination: multiply equations by suitable numbers so the coefficients of one variable are numerically equal; add if signs differ, subtract if signs are the same.
- Substitution: x = (c − by)/a from one equation, then put into the other.

**Worked example.** Solve 3x + 2y = 13 and 2x − y = 4.
Multiply the second by 2: 4x − 2y = 8. Add to the first: 7x = 21, so x = 3. Then 2(3) − y = 4, so y = 2. Check: 9 + 4 = 13.

**Common errors.** Sign errors when subtracting a whole equation (subtract every term); multiplying only one side of an equation.

> **🧠 Mnemonic — steps of elimination**
> **"MESS: Multiply, Eliminate, Solve, Substitute back"**
> M — Multiply to match one coefficient
> E — Eliminate that variable by add/subtract
> S — Solve the single-variable equation
> S — Substitute back to get the other variable
> *Why it sticks:* A MESS is cleaned one variable at a time.

### A1.3 Graphical method

**Definition.** In the **graphical method** each equation is drawn as a straight line; the coordinates of the point of intersection are the solution.

**Key facts**
1. Find at least two (preferably three) points for each line using a table of x and y values.
2. Intersecting lines: unique solution; parallel lines: no solution; coincident lines: infinitely many.
3. Use the same scale on both axes for both lines.

**Worked example.** Solve x + y = 4, x − y = 2 graphically. Line 1 points: (0,4), (4,0), (2,2). Line 2 points: (0,−2), (2,0), (3,1). The lines meet at (3, 1), so x = 3, y = 1.

**Common errors.** Different scales for the two lines; plotting with only one point; reading the intersection imprecisely instead of verifying algebraically.

### A1.4 Cramer's rule and determinants of order 2

**Definition.** A **determinant of order 2** is the number |a b; c d| = ad − bc (rows a b and c d).

**Rules.** For a1x + b1y = c1, a2x + b2y = c2:
- D = a1b2 − a2b1 (coefficients of x and y)
- Dx = c1b2 − c2b1 (x-column replaced by constants)
- Dy = a1c2 − a2c1 (y-column replaced by constants)
- x = Dx/D, y = Dy/D, valid only when D ≠ 0.
If D = 0 there is no unique solution.

**Worked example.** Solve 2x + 3y = 13, 5x − 2y = 4.
D = 2(−2) − 5(3) = −19. Dx = 13(−2) − 4(3) = −38. Dy = 2(4) − 5(13) = −57.
x = −38/−19 = 2, y = −57/−19 = 3. Check: 4 + 9 = 13; 10 − 6 = 4.

**Common errors.** Writing the equations not in the form ax + by = c first; wrong sign of the cross-product; replacing the wrong column.

> **🧠 Mnemonic — which column is replaced**
> **"Dx drops x, Dy drops y"**
> D — original coefficient determinant
> Dx — the x-coefficient column is replaced by constants
> Dy — the y-coefficient column is replaced by constants
> *Why it sticks:* The letter after D is the column that disappears.

### A1.5 Equations reducible to linear form

**Definition.** Equations such as a/x + b/y = c are not linear in x and y, but become linear after substituting p = 1/x, q = 1/y.

**Rules.** Substitute, solve the linear pair in p and q, then find x = 1/p, y = 1/q.

**Worked example.** Solve 2/x + 3/y = 13 and 5/x − 4/y = −2.
Let p = 1/x, q = 1/y: 2p + 3q = 13 and 5p − 4q = −2.
Multiply by 4 and 3: 8p + 12q = 52; 15p − 12q = −6. Add: 23p = 46, p = 2, q = 3.
So x = 1/2, y = 1/3.

**Common errors.** Stopping at p and q instead of returning to x and y.

### A1.6 Word problems (age, speed–distance, fractions, currency notes)

**Rules**
- Choose variables for the unknown quantities; translate each statement into one equation.
- Age: present ages x, y; "n years ago" gives (x − n), (y − n).
- Speed–distance: distance = speed × time; upstream speed = boat − stream; downstream = boat + stream.
- Fraction: let the fraction be x/y.
- Currency notes: value = (number of notes) × (denomination).

**Worked example (fraction).** If 1 is added to the numerator and 1 subtracted from the denominator, a fraction becomes 1; if 1 is added to the denominator only, it becomes 1/2. Find it.
Let the fraction be x/y. (x+1)/(y−1) = 1 gives y = x + 2. x/(y+1) = 1/2 gives 2x = y + 1 = x + 3, so x = 3, y = 5. Fraction = 3/5.

**Common errors.** Mixing units (km/h and minutes); using the sum where a difference is described.

---

## Algebra Unit 2 — Quadratic Equations

### A2.1 Standard form

**Definition.** A **quadratic equation** in x is an equation that can be written as ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.

**Key facts.** Highest power is 2; at most two roots; a ≠ 0 is essential (otherwise it is linear).

**Worked example.** Write (x + 2)² = 3x + 7 in standard form: x² + 4x + 4 − 3x − 7 = 0, so x² + x − 3 = 0 (a = 1, b = 1, c = −3).

**Common errors.** Not expanding (x + 2)² as x² + 4x + 4 (dropping the middle term).

### A2.2 Roots of a quadratic

**Definition.** A **root** (zero) is a value of x that satisfies the equation, i.e. makes ax² + bx + c = 0 true.

**Worked example.** Is x = 3 a root of x² − 5x + 6 = 0? 9 − 15 + 6 = 0. Yes.

**Common errors.** Substituting into only one side without simplifying.

### A2.3 Solution by factorisation, completing the square and the quadratic formula

**Rules**
- Factorisation: split the middle term so that the two parts have sum b and product ac; then set each factor to zero.
- Completing the square: divide by a, move c, add (b/2a)² to both sides, take square roots.
- Quadratic formula: x = [−b ± √(b² − 4ac)] / 2a.

**Worked example.**
(i) Factorisation: x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or 3.
(ii) Completing the square: x² + 6x − 7 = 0 → (x + 3)² = 16 → x + 3 = ±4 → x = 1 or −7.
(iii) Formula: 2x² + 5x − 3 = 0: b² − 4ac = 25 + 24 = 49, x = (−5 ± 7)/4 = 1/2 or −3.

**Common errors.** Forgetting the ± sign (losing one root); writing −b ± √… over 2 only instead of 2a; not rearranging to = 0 before factorising.

> **🧠 Mnemonic — the quadratic formula (sung form)**
> **"x equals minus b, plus or minus the square root, of b squared minus four a c, all over two a"**
> −b — start with the opposite of b
> ± — two roots
> √(b² − 4ac) — discriminant under the root
> 2a — the whole numerator is divided by 2a
> *Why it sticks:* It is a chant; say it aloud until the rhythm is automatic.

### A2.4 Nature of roots from the discriminant

**Definition.** The **discriminant** is Δ = b² − 4ac.

**Rules**
- Δ > 0: two distinct real roots.
- Δ = 0: two equal real roots (x = −b/2a).
- Δ < 0: no real roots.

**Worked example.** For kx² − 4x + 1 = 0 to have equal roots, Δ = 16 − 4k = 0, so k = 4.

**Common errors.** Computing Δ without first writing the equation in standard form; sign mistakes with b² when b is negative (b² is always positive).

> **🧠 Mnemonic — sign of the discriminant**
> **"Plus-Two, Zero-Twin, Minus-None"**
> Plus (Δ > 0) — Two distinct real roots
> Zero (Δ = 0) — Twin (equal) roots
> Minus (Δ < 0) — None real
> *Why it sticks:* Twin for zero is the one oddity to remember.

### A2.5 Relation between roots and coefficients

**Rules.** If α and β are roots of ax² + bx + c = 0:
- α + β = −b/a
- αβ = c/a
(These follow from the quadratic formula.)

**Worked example.** For 2x² − 7x + 3 = 0, sum = 7/2 and product = 3/2. (Roots are 3 and 1/2: 3 + 1/2 = 7/2, 3 × 1/2 = 3/2.)

**Common errors.** Writing sum = b/a (losing the minus sign).

### A2.6 Forming a quadratic from given roots

**Rules.** If roots are α and β, the equation is x² − (α + β)x + αβ = 0.

**Worked example.** Roots 2 and 3: sum = 5, product = 6, equation x² − 5x + 6 = 0.

**Common errors.** Using +(α + β)x instead of −(α + β)x.

### A2.7 Applications and word problems

**Rules.** Form the quadratic from the situation, solve, and reject roots that are impossible (negative lengths, non-integer counts).

**Worked example.** The product of two consecutive positive integers is 306. Let them be x and x + 1: x(x + 1) = 306 → x² + x − 306 = 0 → (x + 18)(x − 17) = 0. Since x > 0, x = 17; the numbers are 17 and 18. Check 17 × 18 = 306.

**Common errors.** Keeping the negative root when the quantity must be positive.

---

## Algebra Unit 3 — Arithmetic Progression

### A3.1 Sequence and progression

**Definition.** A **sequence** is a list of numbers in a definite order. An **Arithmetic Progression (AP)** is a sequence in which the difference between each term and the preceding one is a constant d (the **common difference**). The first term is a.

**Key facts**
1. d = t₂ − t₁; d may be positive, negative or zero.
2. The AP is written a, a + d, a + 2d, …

**Worked example.** 7, 10, 13, 16 … is an AP with a = 7, d = 3.

**Common errors.** Calling a sequence like 1, 2, 4, 8 an AP (the differences are not constant).

### A3.2 The nth term (tₙ) of an AP

**Rules.** tₙ = a + (n − 1)d, where a is the first term, d the common difference and n the position.

**Worked example.** Find the 10th term of 2, 5, 8 …: a = 2, d = 3, t₁₀ = 2 + 9 × 3 = 29.

**Common errors.** Using n × d instead of (n − 1) × d.

### A3.3 Sum of the first n terms (Sₙ)

**Rules**
- Sₙ = n/2 [2a + (n − 1)d]
- Sₙ = n/2 (a + l), when the last term l is known.

**Worked example.** Sum of the first 10 terms of 2, 5, 8 …: S₁₀ = 10/2 [4 + 27] = 5 × 31 = 155.

**Common errors.** Forgetting the n/2 factor; using tₙ in place of Sₙ.

> **🧠 Mnemonic — AP formulas**
> **"Nth: a plus n-minus-one d; Sum: half n times first plus last"**
> tₙ = a + (n − 1)d
> Sₙ = n/2 (a + l)
> *Why it sticks:* Sum is the average of first and last, multiplied by the number of terms.

### A3.4 Arithmetic mean

**Definition.** If a, A, b are in AP, A is the **arithmetic mean** of a and b: A = (a + b)/2.

**Worked example.** The AM of 8 and 20 is 14.

**Common errors.** Confusing the AM of two numbers (a single middle term) with the mean of a data set.

### A3.5 Word problems including instalment and savings problems

**Rules.** Identify a and d from the story; choose tₙ or Sₙ.

**Worked example.** A person saves ₹100 in the first month and increases savings by ₹20 each month. Total savings in 12 months: a = 100, d = 20, n = 12. S₁₂ = 12/2 [200 + 11 × 20] = 6 × 420 = ₹2520.

**Common errors.** Taking d as the total rather than the monthly increase.

---

## Algebra Unit 4 — Financial Planning

### A4.1 GST — taxable value, CGST/SGST/IGST, input tax credit, GST on services and on goods, e-invoicing basics

**Definition.** **Goods and Services Tax (GST)** is an indirect tax on the supply of goods and services. **Taxable value** is the price on which tax is charged (before GST).

**Key facts**
1. Within a state (intra-state): GST = CGST (Centre) + SGST (State), each equal to half of the GST rate.
2. Between states (inter-state): the whole tax is IGST.
3. Tax invoice amount = taxable value + GST.
4. **Input tax credit (ITC):** a registered dealer can subtract the GST paid on purchases (input tax) from the GST collected on sales (output tax); GST payable = output tax − input tax.
5. GST applies to both goods and services.

**Rules.** GST = (rate/100) × taxable value; CGST = SGST = GST/2.

**Worked example.** A shop sells goods of taxable value ₹10,000 at 18% GST within the state. GST = ₹1,800; CGST = ₹900, SGST = ₹900; invoice = ₹11,800. If the shop paid ₹600 input tax, GST payable to the government = 1800 − 600 = ₹1,200.

**Common errors.** Applying GST on the GST-inclusive price; taking CGST as the full rate.

> ⚠️ Unverified — the Balbharati treatment of e-invoicing is introductory only; no formula is involved and no detail beyond "GST invoices are generated electronically for notified dealers" is stated here. GST rate slabs change by notification; use the rate given in the question.

> **🧠 Mnemonic — GST split**
> **"Inside the state: C + S; Between states: I"**
> C — CGST (Central)
> S — SGST (State)
> I — IGST (Integrated, inter-state)
> *Why it sticks:* Inside = two shares, across = one big share (I).

### A4.2 Shares — face value, market value, premium and discount, brokerage, GST on brokerage, dividend, rate of return

**Definition.** A **share** is a unit of ownership in a company. **Face value (FV)** is the nominal value printed on the share. **Market value (MV)** is its current trading price.

**Key facts**
1. MV > FV: share is at **premium** (premium = MV − FV).
2. MV < FV: share is at **discount** (discount = FV − MV).
3. MV = FV: at par.
4. **Dividend** is the company's profit distributed to shareholders, declared as a percentage of face value.

**Rules**
- Investment = number of shares × MV (plus brokerage and its GST when bought).
- Brokerage = (rate/100) × MV per share; GST on brokerage = (GST rate/100) × brokerage.
- Dividend per share = (dividend %/100) × FV.
- Total dividend = number of shares × dividend per share.
- Rate of return (%) = (dividend per share / MV) × 100, or total dividend / total investment × 100.

**Worked example.** Meera buys 50 shares of FV ₹100 at MV ₹150; brokerage 0.5%; dividend 10%. Cost of shares = 7500. Brokerage = 0.5% of 7500 = ₹37.50. (Add GST on brokerage if stated.) Dividend = 50 × 10 = ₹500. Return = 500 / 7500 × 100 = 6.67% (before brokerage).

**Common errors.** Computing dividend on MV instead of FV; using FV to compute the investment.

> ⚠️ Unverified — the GST rate on brokerage used in the textbook problems (the question will state it; 18% is the usual rate on brokerage services).

> **🧠 Mnemonic — dividend and return base**
> **"Dividend on Face, Return on Market"**
> Face value — base of the dividend percentage
> Market value — base of the investment and rate of return
> *Why it sticks:* The company pays you by the face on the paper, but you paid the market price.

### A4.3 Mutual funds and SIP (introductory)

**Definition.** A **mutual fund** pools money from many investors and invests it in shares, bonds and other securities through a professional fund manager. A **Systematic Investment Plan (SIP)** is investing a fixed amount at regular intervals (for example monthly) in a mutual fund.

**Key facts**
1. Each investor gets **units**; the price per unit is the **Net Asset Value (NAV)**.
2. Units bought = amount invested / NAV on that date.
3. SIP spreads purchases over time, so units are bought at varying NAVs.

**Worked example.** ₹1,000 invested when NAV = ₹20 buys 1000/20 = 50 units.

**Common errors.** Assuming mutual funds give guaranteed returns.

> ⚠️ Unverified — the depth to which the textbook develops SIP (the syllabus calls it introductory); only definitions and the NAV/units relation are covered here.

---

## Algebra Unit 5 — Probability

### A5.1 Random experiment, outcome, sample space, event

**Definition.** A **random experiment** is an experiment whose result cannot be predicted with certainty though all possible results are known. Each result is an **outcome**. The set of all outcomes is the **sample space (S)**. An **event** is a subset of the sample space.

**Key facts**
1. One coin: S = {H, T}, n(S) = 2. Two coins: n(S) = 4.
2. One die: S = {1,2,3,4,5,6}. Two dice: n(S) = 36.
3. A pack of 52 cards: 4 suits of 13; 26 red, 26 black; 12 face cards (K, Q, J); 4 aces.

**Worked example.** Tossing three coins: n(S) = 2³ = 8.

**Common errors.** Treating HT and TH as the same outcome for two coins.

> **🧠 Mnemonic — the pack of cards**
> **"4 suits x 13 = 52; 12 faces, 4 aces"**
> 4 suits — spade, club (black); heart, diamond (red)
> 13 each — A, 2–10, J, Q, K
> 12 — face cards (J, Q, K in each suit)
> *Why it sticks:* Face cards: 3 faces x 4 suits = 12.

### A5.2 Equally likely outcomes

**Definition.** Outcomes are **equally likely** if none is preferred over another (a fair coin, a fair die).

**Worked example.** On a fair die each face has chance 1/6.

**Common errors.** Assuming outcomes are equally likely when they are not (e.g. "rain or no rain").

### A5.3 Classical (theoretical) probability

**Rules.** P(E) = n(E) / n(S), where n(E) is the number of outcomes favourable to E and n(S) the total outcomes. 0 ≤ P(E) ≤ 1; P(sure event) = 1; P(impossible event) = 0.

**Worked example.** Probability of an even number on a die: n(E) = 3 (2, 4, 6); P = 3/6 = 1/2.

**Common errors.** Reporting probability greater than 1; not simplifying fractions.

### A5.4 Probability of an event, complementary events

**Definition.** The **complement** E′ of an event E is "not E".

**Rules.** P(E) + P(E′) = 1, so P(E′) = 1 − P(E).

**Worked example.** If P(rain) = 0.3 then P(no rain) = 0.7. Probability of not getting a 6 on a die = 1 − 1/6 = 5/6.

**Common errors.** Adding instead of subtracting from 1.

### A5.5 Problems on coins, dice, cards and marbles

**Worked example 1 (two dice).** Probability that the sum is 8: favourable outcomes (2,6), (3,5), (4,4), (5,3), (6,2) = 5. P = 5/36.

**Worked example 2 (cards).** P(drawing a king) = 4/52 = 1/13. P(a red face card) = 6/52 = 3/26.

**Worked example 3 (marbles).** A bag has 4 red, 5 blue, 3 green marbles. P(blue) = 5/12. P(not green) = 9/12 = 3/4.

**Common errors.** Counting total marbles wrongly; counting (3,5) and (5,3) as one outcome.

---

## Algebra Unit 6 — Statistics

### A6.1 Mean of grouped data by the direct, assumed-mean (deviation) and step-deviation methods

**Definition.** The **mean** of grouped data is the sum of (frequency × class mark) divided by total frequency. The **class mark** x = (lower limit + upper limit)/2.

**Rules**
- Direct: x̄ = Σfx / Σf
- Assumed mean: d = x − A (A an assumed mean, usually a central class mark); x̄ = A + Σfd / Σf
- Step-deviation: u = (x − A)/h (h = class width); x̄ = A + h × (Σfu / Σf)

**Worked example.** Classes 0–10, 10–20, 20–30, 30–40, 40–50 with f = 5, 8, 15, 16, 6 (Σf = 50). Class marks 5, 15, 25, 35, 45. Take A = 25: d = −20, −10, 0, 10, 20; fd = −100, −80, 0, 160, 120; Σfd = 100. x̄ = 25 + 100/50 = 27. Direct method check: Σfx = 25 + 120 + 375 + 560 + 270 = 1350; 1350/50 = 27.

**Common errors.** Using class limits rather than class marks; forgetting to multiply by h in the step-deviation method.

> **🧠 Mnemonic — three mean formulas**
> **"Direct: sum f x; Assumed: A plus avg d; Step: A plus h times avg u"**
> Direct — Σfx / Σf
> Assumed mean — A + Σfd / Σf
> Step-deviation — A + h(Σfu / Σf)
> *Why it sticks:* Each method adds one more simplifying shift; the final formula adds that shift back.

### A6.2 Median and mode of grouped data

**Rules**
- Median = L + [(n/2 − cf) / f] × h, where L = lower limit of the median class (the class whose cumulative frequency first reaches n/2), cf = cumulative frequency of the class before it, f = frequency of the median class, h = class width, n = Σf.
- Mode = L + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h, where L = lower limit of the modal class (class with the highest frequency), f₁ its frequency, f₀ the frequency before it, f₂ the frequency after it.

**Worked example.** Using the data above (n = 50): cumulative frequencies 5, 13, 28, 44, 50. n/2 = 25, so the median class is 20–30; L = 20, cf = 13, f = 15, h = 10. Median = 20 + (12/15) × 10 = 28.
Modal class 30–40 (f₁ = 16, f₀ = 15, f₂ = 6): Mode = 30 + (1/11) × 10 = 30.91 (approx.).

**Common errors.** Using n instead of n/2; picking the class before the one where cf crosses n/2; classes not continuous (convert to exclusive form first).

> **🧠 Mnemonic — empirical relationship of the three averages**
> **"Mode = 3 Median − 2 Mean"**
> Mode — 3 x Median − 2 x Mean
> *Why it sticks:* "Mode is 3 over 2": 3 for median, 2 for mean, mode on the left.

> ⚠️ Unverified — whether the Balbharati Class 10 textbook uses this empirical relation as a required formula; it is stated here as the standard (Karl Pearson) approximation for moderately skewed data.

### A6.3 Ogives (cumulative frequency curves) and drawing the median from an ogive

**Definition.** An **ogive** is the graph of cumulative frequency. A **less-than ogive** plots cumulative frequency against the upper class limit; a **more-than ogive** plots against the lower class limit.

**Rules**
- Plot (upper limit, less-than cf) and join by a smooth curve.
- Median: mark n/2 on the cf axis, go across to the curve, then down to the x-axis; that value is the median.
- The x-coordinate of the intersection of the less-than and more-than ogives is also the median.

**Worked example.** With the data above, the less-than points are (10, 5), (20, 13), (30, 28), (40, 44), (50, 50). At cf = 25 the curve reads about x = 28, agreeing with the formula.

**Common errors.** Plotting against class marks; reading n/2 against the wrong axis.

### A6.4 Pie diagrams and bar/histogram interpretation

**Rules.** In a **pie diagram** the angle of a sector = (value / total) × 360°. A **bar graph** uses separate bars for categories; a **histogram** uses touching bars for continuous class intervals, with bar width proportional to class width.

**Worked example.** Expenses of ₹20,000: food ₹8,000, rent ₹6,000, other ₹6,000. Angles: food 144°, rent 108°, other 108° (total 360°).

**Common errors.** Angles not adding to 360°; leaving gaps between bars in a histogram.

---

# PAPER II — GEOMETRY

## Geometry Unit 1 — Similarity

### G1.1 Ratio of areas of two triangles

**Rules**
- Triangles with equal heights (same height): A(△1)/A(△2) = base₁/base₂.
- Triangles with equal bases: A(△1)/A(△2) = height₁/height₂.
- In general A(△1)/A(△2) = (b₁ × h₁)/(b₂ × h₂).

**Worked example.** △ABC and △ADC share the vertex A and have bases BC = 6 cm and DC = 9 cm on the same line. Their areas are in ratio 6 : 9 = 2 : 3.

**Common errors.** Using the sides instead of the heights when the bases are the same.

### G1.2 Basic Proportionality Theorem and its converse

**Definition.** **Basic Proportionality Theorem (BPT, Thales):** a line parallel to one side of a triangle, meeting the other two sides at distinct points, divides those sides in the same ratio. **Converse:** if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.

**Rules.** In △ABC with DE ∥ BC (D on AB, E on AC): AD/DB = AE/EC.

**Worked example.** AD = 2, DB = 3, AE = 4. Then 2/3 = 4/EC, so EC = 6.

**Common errors.** Writing AD/AB = AE/EC (mixing part-to-part with part-to-whole); forgetting to check the ratio is of corresponding segments for the converse.

### G1.3 Property of an angle bisector

**Definition.** The bisector of an angle of a triangle divides the opposite side in the ratio of the other two sides.

**Rules.** If AD bisects ∠A of △ABC with D on BC: BD/DC = AB/AC.

**Worked example.** AB = 6, AC = 9, BC = 10. BD/DC = 6/9 = 2/3, so BD = 4 and DC = 6.

**Common errors.** Taking the ratio as AB/BC instead of AB/AC.

### G1.4 Tests of similarity (AAA/AA, SAS, SSS)

**Definition.** Two triangles are **similar** (~) if corresponding angles are equal and corresponding sides are proportional.

**Key facts**
1. **AA (AAA) test:** two angles of one equal two angles of the other.
2. **SAS test:** two pairs of sides in proportion and the included angles equal.
3. **SSS test:** all three pairs of sides in proportion.
4. Write the similarity with vertices in matching order (△ABC ~ △PQR).

**Worked example.** In △ABC and △PQR, ∠A = ∠P = 50° and ∠B = ∠Q = 60°. By the AA test △ABC ~ △PQR; hence ∠C = ∠R = 70°.

**Common errors.** Using SSA (not a valid test); matching vertices wrongly.

> **🧠 Mnemonic — tests of similarity**
> **"AA, SAS, SSS"**
> AA — two equal angles (third follows)
> SAS — two sides proportional and the angle between them equal
> SSS — three sides proportional
> *Why it sticks:* Spell the three letter-groups; the 'A' is the angle, the 'S' the side, and "included" angle sits between the two S's.

### G1.5 Theorem on the areas of similar triangles

**Rules.** The ratio of the areas of two similar triangles equals the ratio of the squares of their corresponding sides: A(△ABC)/A(△PQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)².

**Worked example.** Corresponding sides in the ratio 3 : 5 give areas in the ratio 9 : 25. If the smaller area is 27 cm², the larger is 27 × 25/9 = 75 cm².

**Common errors.** Using the ratio of sides directly for areas without squaring.

### G1.6 Similarity in right-angled triangles

**Definition.** In a right-angled triangle, the altitude to the hypotenuse divides it into two triangles each similar to the original and to each other.

**Rules.** In △ABC with ∠B = 90° and BD ⟂ AC: △ADB ~ △BDC ~ △ABC. Hence BD² = AD × DC (the altitude is the geometric mean of the segments), AB² = AD × AC and BC² = DC × AC.

**Worked example.** If AD = 4 and DC = 9, BD² = 36, so BD = 6.

**Common errors.** Applying the geometric-mean relation to an altitude that is not drawn to the hypotenuse.

---

## Geometry Unit 2 — Pythagoras Theorem

### G2.1 Similarity and the right-angled triangle

This sub-topic uses the result of G1.6: the altitude on the hypotenuse creates three similar triangles, which is the basis of the proof of the Pythagoras theorem.

**Key facts**
1. AB² = AD × AC and BC² = DC × AC (G1.6).
2. Adding: AB² + BC² = AC(AD + DC) = AC².

**Worked example.** In a right triangle with BD ⟂ AC, AD = 2, AC = 8: AB² = 2 × 8 = 16, AB = 4.

**Common errors.** Mixing which part of the hypotenuse pairs with which leg.

### G2.2 The Pythagoras theorem and its converse

**Definition.** In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides. **Converse:** if in a triangle the square of one side equals the sum of the squares of the other two, the angle opposite that side is a right angle.

**Rules.** c² = a² + b² (c = hypotenuse).

**Key facts.** Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).

**Worked example.** Is a triangle with sides 9, 12, 15 right-angled? 9² + 12² = 81 + 144 = 225 = 15². Yes, the right angle is opposite the side 15.

**Common errors.** Adding the hypotenuse's square to a leg; assuming the longest side is not the hypotenuse.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> 3, 4, 5 — smallest triple
> 5, 12, 13 — next
> 8, 15, 17 — and 7, 24, 25
> *Why it sticks:* Chant the four hypotenuses 5, 13, 17, 25.

### G2.3 The property of a 30°–60°–90° and a 45°–45°–90° triangle

**Rules**
- **45°–45°–90°:** each leg = hypotenuse/√2; hypotenuse = leg × √2.
- **30°–60°–90°:** side opposite 30° = ½ hypotenuse; side opposite 60° = (√3/2) × hypotenuse = √3 × (side opposite 30°).

**Worked example.** A 30°–60°–90° triangle with hypotenuse 10: opposite 30° is 5; opposite 60° is 5√3. Check: 25 + 75 = 100.

**Common errors.** Swapping the 30° and 60° sides (the shorter leg is opposite the smaller angle).

> **🧠 Mnemonic — side ratios**
> **"45: 1 : 1 : √2; 30-60-90: 1 : √3 : 2"**
> 45°-45°-90° — sides 1, 1, √2
> 30°-60°-90° — sides 1 (opp. 30°), √3 (opp. 60°), 2 (hyp.)
> *Why it sticks:* √2 for the square's diagonal and √3 for the half-equilateral.

### G2.4 Apollonius theorem

**Definition.** In △ABC, if M is the midpoint of BC, then AB² + AC² = 2(AM² + BM²) (equivalently 2AM² + ½BC²).

**Worked example.** AB = 6, AC = 8, BC = 10, so BM = 5. 36 + 64 = 100 = 2(AM² + 25), giving AM² = 25 and AM = 5.

**Common errors.** Using BC (instead of BM = BC/2) in the formula.

### G2.5 Applications

**Worked example.** A 13 m ladder leans against a wall with its foot 5 m from the wall. Height reached = √(13² − 5²) = √144 = 12 m. Diagonal of a rectangle 8 m × 6 m = √(64 + 36) = 10 m.

**Common errors.** Forgetting to take the square root at the end.

---

## Geometry Unit 3 — Circle

### G3.1 Tangent and its properties

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, the **point of contact**. A **secant** meets it at two points.

**Key facts**
1. At any point of a circle there is exactly one tangent.
2. Through a point inside a circle no tangent can be drawn; from a point on it, one; from a point outside, two.
3. The lengths of the two tangent segments from an external point are equal.

**Worked example.** From P outside a circle, tangents PA and PB are drawn; PA = 7 cm so PB = 7 cm.

**Common errors.** Confusing a tangent with a secant or a chord.

### G3.2 Tangent–radius theorem and its converse

**Definition.** A tangent at a point of a circle is perpendicular to the radius through that point. **Converse:** a line perpendicular to a radius at its outer end is a tangent.

**Worked example.** PT is a tangent at T and O is the centre; OT = 5 cm, OP = 13 cm. Then PT = √(13² − 5²) = 12 cm.

**Common errors.** Applying ∠OTP = 90° at a point other than the point of contact.

### G3.3 Number of tangents from a point

**Key facts**
1. Point inside: 0 tangents. On the circle: 1. Outside: 2.
2. The two tangents from an outside point are equal in length and subtend equal angles at the centre.
3. The line from the external point to the centre bisects the angle between the tangents.

**Worked example.** Angle between two tangents from P is 60°; the angle at the centre between the radii to the contact points = 180° − 60° = 120°.

**Common errors.** Forgetting the quadrilateral of centre, two contact points and external point has two right angles.

> **🧠 Mnemonic — tangents from a point**
> **"In 0, On 1, Out 2"**
> In — inside the circle: zero tangents
> On — on the circle: one
> Out — outside: two
> *Why it sticks:* The numbers rise as the point moves outward.

### G3.4 Touching circles

**Definition.** Two circles that meet at exactly one point are **touching circles**; the common point is the point of contact, and it lies on the line joining their centres.

**Rules.** Distance between centres d: externally touching, d = r₁ + r₂; internally touching, d = |r₁ − r₂|.

**Worked example.** Circles of radii 5 and 3 touch externally: d = 8. If they touch internally: d = 2.

**Common errors.** Using the sum for internal touching.

### G3.5 Arcs and central angles

**Definition.** The **measure of a minor arc** equals the measure of its central angle; the measure of a **major arc** = 360° − the measure of the corresponding minor arc. A semicircle measures 180°.

**Worked example.** Central angle ∠AOB = 80°: minor arc AB = 80°, major arc AB = 280°.

**Common errors.** Confusing arc measure (degrees) with arc length (units of length).

### G3.6 The inscribed-angle theorem

**Definition.** The measure of an **inscribed angle** is half the measure of the arc it intercepts (so half the central angle on the same arc).

**Key facts**
1. Angles in the same segment (on the same arc) are equal.
2. The angle in a semicircle is 90°.
3. The angle between a tangent and a chord through the point of contact equals the inscribed angle in the alternate segment.

**Worked example.** Arc AB = 100°. The inscribed angle on it = 50°.

**Common errors.** Using the major arc when the inscribed angle stands on the minor arc.

### G3.7 Cyclic quadrilateral theorem

**Definition.** A quadrilateral whose four vertices lie on a circle is a **cyclic quadrilateral**.

**Rules**
- Opposite angles are supplementary (sum 180°).
- An exterior angle equals the interior opposite angle.
- Converse: if opposite angles of a quadrilateral are supplementary, it is cyclic.

**Worked example.** In cyclic ABCD, ∠A = 110°; then ∠C = 70°.

**Common errors.** Taking adjacent angles as supplementary.

> **🧠 Mnemonic — circle theorems**
> **"CIRCLE: Centre double, In-same-segment equal, semi 90, Cyclic 180"**
> Central angle = 2 x inscribed angle
> Same segment — angles equal
> Semicircle — 90 degrees
> Cyclic quadrilateral — opposite angles total 180
> *Why it sticks:* Four numbers: double, equal, 90, 180.

### G3.8 Tangent–secant and the theorem of internal/external division of chords

**Rules**
- **Internal division of chords:** chords AB and CD meet at P inside the circle: PA × PB = PC × PD.
- **External division:** chords AB and CD produced meet at P outside: PA × PB = PC × PD.
- **Tangent–secant:** from external P, tangent PT and secant PAB: PT² = PA × PB.

**Worked example.** From P, secant PAB with PA = 4, PB = 9: PT² = 36, PT = 6.

**Common errors.** Using AB (the chord) instead of PB (whole secant from P) in the tangent–secant theorem.

---

## Geometry Unit 4 — Geometric Constructions

### G4.1 Dividing a segment in a given ratio

**Steps.** To divide AB in the ratio m : n:
1. Draw a ray AX making an acute angle with AB.
2. Mark m + n equal arcs on AX: A₁, A₂, … A_{m+n}.
3. Join A_{m+n} to B.
4. Through A_m draw a line parallel to A_{m+n}B, meeting AB at P. Then AP : PB = m : n (by BPT).

**Worked example.** For 3 : 2, mark 5 points on the ray, join A₅B, and draw the line through A₃ parallel to A₅B.

**Common errors.** Using unequal arc spacing; joining the wrong point to B.

### G4.2 Constructing a triangle similar to a given triangle in a given ratio

**Steps.** To construct a triangle similar to △ABC with sides m/n times the originals (m < n):
1. Draw base BC; construct △ABC.
2. Draw a ray BX at an acute angle to BC; mark n equal points B₁ … Bₙ.
3. Join Bₙ to C; draw a line from B_m parallel to BₙC meeting BC at C′.
4. From C′ draw a line parallel to CA meeting BA at A′. △A′BC′ is the required triangle.
For ratio greater than 1 (m > n), mark m points, join Bₙ to C, and draw from Bₘ a parallel to BₙC meeting BC produced.

**Common errors.** Reversing the ratio (using n/m); parallel lines drawn inaccurately.

### G4.3 Constructing a tangent to a circle at a point on it and from a point outside it

**Steps (point P on the circle, centre O).** Join OP; draw a line perpendicular to OP at P. This is the tangent.

**Steps (point P outside).**
1. Join OP and bisect it; let M be the midpoint.
2. With M as centre and MO as radius, draw a circle cutting the given circle at A and B.
3. Join PA and PB. They are the tangents (∠OAP = 90°, angle in a semicircle).

**Worked example.** Circle of radius 3 cm, P at 7 cm from O: tangent length = √(49 − 9) = √40 cm, verifying the construction by measurement.

**Common errors.** Not bisecting OP accurately; using an arbitrary radius for the auxiliary circle.

---

## Geometry Unit 5 — Co-ordinate Geometry

### G5.1 Distance formula

**Rules.** The distance between A(x₁, y₁) and B(x₂, y₂) is d = √[(x₂ − x₁)² + (y₂ − y₁)²]. The distance of a point (x, y) from the origin is √(x² + y²).

**Worked example.** A(1, 2), B(4, 6): d = √(9 + 16) = 5.

**Common errors.** Forgetting the square root; mishandling negative differences (squares are positive).

### G5.2 Section formula (internal division) and the midpoint formula

**Rules.** If P divides A(x₁, y₁) B(x₂, y₂) internally in the ratio m : n, then P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)). The midpoint is ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** A(1, 2), B(7, 8), ratio 1 : 2 → P = ((7 + 2)/3, (8 + 4)/3) = (3, 4).

**Common errors.** Crossing the ratio (m should multiply the coordinates of B, the second point).

> **🧠 Mnemonic — section formula**
> **"m goes with the far end"**
> m — multiplies the second point's coordinate (x₂, y₂)
> n — multiplies the first point's coordinate (x₁, y₁)
> m + n — denominator
> *Why it sticks:* The part m next to A is "pulled" toward B, so it weighs B.

### G5.3 Centroid of a triangle

**Definition.** The **centroid** is the point where the three medians meet; it divides each median in the ratio 2 : 1 from the vertex.

**Rules.** Centroid G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).

**Worked example.** Vertices (2, 3), (4, 7), (6, 8): G = (12/3, 18/3) = (4, 6).

**Common errors.** Dividing by 2 instead of 3.

### G5.4 Slope of a line

**Definition.** The **slope** m of a non-vertical line is the tangent of the angle θ the line makes with the positive x-axis: m = tan θ.

**Rules.** Through (x₁, y₁), (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁). Horizontal line: m = 0. Vertical line: slope undefined.

**Worked example.** A(1, 2), B(3, 6): m = 4/2 = 2.

**Common errors.** Mixing the order of subtraction in numerator and denominator.

### G5.5 Conditions for parallel and perpendicular lines

**Rules.** Two lines with slopes m₁, m₂ are parallel if m₁ = m₂ and perpendicular if m₁ × m₂ = −1.

**Worked example.** Slopes 2 and −1/2 are perpendicular (product −1).

**Common errors.** Taking perpendicular slopes as negatives only (−2) instead of negative reciprocals.

### G5.6 Collinearity

**Definition.** Points are **collinear** if they lie on one straight line.

**Rules.** Three points A, B, C are collinear if slope AB = slope BC (or if AB + BC = AC by the distance formula).

**Worked example.** A(1, 1), B(2, 3), C(3, 5): slope AB = 2, slope BC = 2, collinear.

**Common errors.** Comparing the slope AB with slope AC wrongly by miscalculating a difference.

### G5.7 Intercepts

**Definition.** The **x-intercept** is the x-coordinate where a line crosses the x-axis (y = 0); the **y-intercept** is the y-coordinate where it crosses the y-axis (x = 0).

**Worked example.** For the line through (2, 0) and (0, 4), the x-intercept is 2 and the y-intercept is 4; slope = (4 − 0)/(0 − 2) = −2.

**Common errors.** Reporting the intercept as a point instead of a number (or vice versa).

> ⚠️ Unverified — whether the Balbharati Class 10 book states the equation of a line in intercept or slope-intercept form; only definitions and slope calculation are given here.

---

## Geometry Unit 6 — Trigonometry

### G6.1 Trigonometric ratios and identities

**Definition.** In a right-angled triangle, for an acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.

**Key facts.** tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.

**Worked example.** In a triangle with sides 3, 4, 5 and θ opposite 3: sin θ = 3/5, cos θ = 4/5, tan θ = 3/4.

**Common errors.** Using the wrong side as "opposite" (it depends on the angle chosen).

> **🧠 Mnemonic — SOH-CAH-TOA**
> **"SOH-CAH-TOA"**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* One chant covers all three basic ratios.

### G6.2 Ratios of complementary angles

**Rules.** For acute θ: sin(90° − θ) = cos θ; cos(90° − θ) = sin θ; tan(90° − θ) = cot θ; cot(90° − θ) = tan θ; sec(90° − θ) = cosec θ; cosec(90° − θ) = sec θ.

**Key facts — standard values**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

**Worked example.** sin 35° / cos 55° = 1, because cos 55° = sin(90° − 55°) = sin 35°.

**Common errors.** Applying the complement rule to the same ratio (sin with sin).

> **🧠 Mnemonic — values of sin at standard angles**
> **"√0, √1, √2, √3, √4 all over 2"**
> sin 0° = √0/2 = 0
> sin 30° = √1/2 = 1/2
> sin 45° = √2/2 = 1/√2
> sin 60° = √3/2
> sin 90° = √4/2 = 1
> *Why it sticks:* Count the numbers 0 to 4 under the root; cos is the same list backwards.

### G6.3 The standard identities

**Rules**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ
(valid for all θ where the ratios are defined.)

**Worked example.** Prove sin θ/(1 + cos θ) + (1 + cos θ)/sin θ = 2 cosec θ.
LHS = [sin²θ + (1 + cos θ)²] / [sin θ (1 + cos θ)] = [sin²θ + 1 + 2cos θ + cos²θ] / [sin θ (1 + cos θ)] = (2 + 2cos θ) / [sin θ (1 + cos θ)] = 2/sin θ = 2 cosec θ.

**Common errors.** Writing sin²θ + cos²θ = 0; cancelling terms across a plus sign; treating sin²θ as sin(θ²).

> **🧠 Mnemonic — the three identities**
> **"One-Two-Three: Pythagoras, tan, cot"**
> sin² + cos² = 1 (derived from Pythagoras)
> 1 + tan² = sec² (divide by cos²)
> 1 + cot² = cosec² (divide by sin²)
> *Why it sticks:* The second and third come from the first by dividing; no new memory needed.

### G6.4 Heights and distances — angle of elevation and depression, applications

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the horizontal. The **angle of depression** is the angle between the horizontal and the line of sight to an object below it. The two are equal for the same line of sight (alternate angles).

**Rules.** Draw a right-angled triangle; choose tan θ = height/horizontal distance (or sin, cos if the hypotenuse is given).

**Worked example.** From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Height = 30 tan 60° = 30√3 ≈ 51.9 m (taking √3 = 1.73).

**Common errors.** Measuring the angle from the vertical; ignoring the observer's eye height; using the angle of depression as if measured from the ground.

---

## Geometry Unit 7 — Mensuration

### G7.1 Surface area and volume of the cylinder, cone, sphere, hemisphere and combinations of solids

**Rules** (r = radius, h = height, l = slant height)

| Solid | Curved (lateral) surface | Total surface area | Volume |
|---|---|---|---|
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(l + r) | ⅓πr²h |
| Sphere | — | 4πr² | 4/3 πr³ |
| Hemisphere | 2πr² | 3πr² | 2/3 πr³ |

For the cone, l = √(r² + h²). For combinations (e.g. a toy: cone on a hemisphere), add volumes and add exposed surfaces only (the joined faces are not counted).

**Worked example.** Cylinder r = 7 cm, h = 10 cm: CSA = 2 × 22/7 × 7 × 10 = 440 cm²; V = 22/7 × 49 × 10 = 1540 cm³. Cone r = 3, h = 4: l = 5; CSA = 15π; V = 12π.

**Common errors.** Using h instead of l for the cone's surface area; including the joined faces in a combined solid.

> **🧠 Mnemonic — volume family**
> **"Cone is a third of a cylinder; Hemisphere is two thirds of a cylinder; Sphere is four thirds"**
> Cylinder πr²h (whole)
> Cone ⅓ (of the same base and height)
> Hemisphere ⅔πr³ (with h = r)
> Sphere 4/3 πr³
> *Why it sticks:* The numerators go 1, 2, 4 over three: cone, hemisphere, sphere.

### G7.2 Frustum of a cone

**Definition.** A **frustum** is the part of a cone left when the top is cut off by a plane parallel to the base.

**Rules.** With radii r₁ (larger), r₂ (smaller) and height h:
- Slant height l = √[h² + (r₁ − r₂)²]
- Volume = (πh/3)(r₁² + r₂² + r₁r₂)
- Curved surface area = π(r₁ + r₂)l
- Total surface area = π(r₁ + r₂)l + πr₁² + πr₂²

**Worked example.** r₁ = 10, r₂ = 4, h = 8: l = √(64 + 36) = 10; CSA = π × 14 × 10 = 140π cm².

**Common errors.** Using h instead of l in the area formula; forgetting that the TSA includes both circular ends.

### G7.3 Conversion of one solid into another

**Rules.** When a solid is melted and recast, the volume is unchanged. Number of small solids = volume of large solid / volume of one small solid.

**Worked example.** A sphere of radius 6 cm is melted into cones of base radius 3 cm and height 4 cm. Sphere = 4/3 π × 216 = 288π. Cone = ⅓π × 9 × 4 = 12π. Number = 288π / 12π = 24.

**Common errors.** Equating surface areas instead of volumes.

### G7.4 Sector and segment of a circle — arc length, area of a sector and of a segment

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and its arc.

**Rules** (θ = central angle in degrees)
- Arc length l = (θ/360) × 2πr
- Area of sector = (θ/360) × πr² = ½ l r
- Area of (minor) segment = area of sector − area of triangle formed by the two radii and the chord

**Worked example.**
(i) r = 14 cm, θ = 90°: l = ¼ × 2 × 22/7 × 14 = 22 cm; area = ¼ × 22/7 × 196 = 154 cm².
(ii) r = 10 cm, θ = 60° (triangle is equilateral): sector = (60/360) × 3.14 × 100 = 52.33 cm²; triangle = (√3/4) × 100 = 43.25 cm² (√3 = 1.73); segment = 9.08 cm².

**Common errors.** Forgetting to subtract the triangle for the segment; using the diameter in place of the radius.

> **🧠 Mnemonic — sector as a fraction of the circle**
> **"Angle over 360 times the whole"**
> θ/360 — the fraction of the circle
> x 2πr — gives arc length
> x πr² — gives sector area
> *Why it sticks:* One fraction multiplies whichever whole (circumference or area) you need.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the three cases of a pair of linear equations | "UCP: Unique, Coincide, Parallel" | U — Unique solution: a1/a2 ≠ b1/b2 (lines intersect); C — Coincident: all three ratios equal (infinitely many); P — Parallel: first two ratios equal, third differs (none) |
| 2 | steps of elimination | "MESS: Multiply, Eliminate, Solve, Substitute back" | M — Multiply to match one coefficient; E — Eliminate that variable by add/subtract; S — Solve the single-variable equation; S — Substitute back to get the other variable |
| 3 | which column is replaced | "Dx drops x, Dy drops y" | D — original coefficient determinant; Dx — the x-coefficient column is replaced by constants; Dy — the y-coefficient column is replaced by constants |
| 4 | the quadratic formula (sung form) | "x equals minus b, plus or minus the square root, of b squared minus four a c, all over two a" | −b — start with the opposite of b; ± — two roots; √(b² − 4ac) — discriminant under the root; 2a — the whole numerator is divided by 2a |
| 5 | sign of the discriminant | "Plus-Two, Zero-Twin, Minus-None" | Plus (Δ > 0) — Two distinct real roots; Zero (Δ = 0) — Twin (equal) roots; Minus (Δ < 0) — None real |
| 6 | AP formulas | "Nth: a plus n-minus-one d; Sum: half n times first plus last" | tₙ = a + (n − 1)d; Sₙ = n/2 (a + l) |
| 7 | GST split | "Inside the state: C + S; Between states: I" | C — CGST (Central); S — SGST (State); I — IGST (Integrated, inter-state) |
| 8 | dividend and return base | "Dividend on Face, Return on Market" | Face value — base of the dividend percentage; Market value — base of the investment and rate of return |
| 9 | the pack of cards | "4 suits x 13 = 52; 12 faces, 4 aces" | 4 suits — spade, club (black); heart, diamond (red); 13 each — A, 2–10, J, Q, K; 12 — face cards (J, Q, K in each suit) |
| 10 | three mean formulas | "Direct: sum f x; Assumed: A plus avg d; Step: A plus h times avg u" | Direct — Σfx / Σf; Assumed mean — A + Σfd / Σf; Step-deviation — A + h(Σfu / Σf) |
| 11 | empirical relationship of the three averages | "Mode = 3 Median − 2 Mean" | Mode — 3 x Median − 2 x Mean |
| 12 | tests of similarity | "AA, SAS, SSS" | AA — two equal angles (third follows); SAS — two sides proportional and the angle between them equal; SSS — three sides proportional |
| 13 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | 3, 4, 5 — smallest triple; 5, 12, 13 — next; 8, 15, 17 — and 7, 24, 25 |
| 14 | side ratios | "45: 1 : 1 : √2; 30-60-90: 1 : √3 : 2" | 45°-45°-90° — sides 1, 1, √2; 30°-60°-90° — sides 1 (opp. 30°), √3 (opp. 60°), 2 (hyp.) |
| 15 | tangents from a point | "In 0, On 1, Out 2" | In — inside the circle: zero tangents; On — on the circle: one; Out — outside: two |
| 16 | circle theorems | "CIRCLE: Centre double, In-same-segment equal, semi 90, Cyclic 180" | Central angle = 2 x inscribed angle; Same segment — angles equal; Semicircle — 90 degrees; Cyclic quadrilateral — opposite angles total 180 |
| 17 | section formula | "m goes with the far end" | m — multiplies the second point's coordinate (x₂, y₂); n — multiplies the first point's coordinate (x₁, y₁); m + n — denominator |
| 18 | SOH-CAH-TOA | "SOH-CAH-TOA" | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 19 | values of sin at standard angles | "√0, √1, √2, √3, √4 all over 2" | sin 0° = √0/2 = 0; sin 30° = √1/2 = 1/2; sin 45° = √2/2 = 1/√2; sin 60° = √3/2; sin 90° = √4/2 = 1 |
| 20 | the three identities | "One-Two-Three: Pythagoras, tan, cot" | sin² + cos² = 1 (derived from Pythagoras); 1 + tan² = sec² (divide by cos²); 1 + cot² = cosec² (divide by sin²) |
| 21 | volume family | "Cone is a third of a cylinder; Hemisphere is two thirds of a cylinder; Sphere is four thirds" | Cylinder πr²h (whole); Cone ⅓ (of the same base and height); Hemisphere ⅔πr³ (with h = r); Sphere 4/3 πr³ |
| 22 | sector as a fraction of the circle | "Angle over 360 times the whole" | θ/360 — the fraction of the circle; x 2πr — gives arc length; x πr² — gives sector area |

---

## Sources

- Maths Part I (Algebra) and Part II (Geometry), Standard Ten, Balbharati / Maharashtra State Bureau of Textbook Production and Curriculum Research, Pune (2018 revised edition).
- Parent syllabus: `../MH_Class-10.md` (§3.1 Mathematics).
- Standard results (BPT, Pythagoras, circle theorems, AP, quadratic formula, mensuration) are stated as in the Balbharati course; the unverified flags above mark items not confirmed against the textbook.
