---
notes_for: school|AN|Class-08
board: CBSE-affiliated / UT Directorate (A&N Administration)
level: Class 8 (Upper Primary — terminal Middle Stage year)
subject: Mathematics
textbook: Ganita Prakash (NCERT, 2025) — Part 1 (+ Part 2)
session: 2026-27
mnemonic_count: 86
last_written: 2026-10-02
---

# A&N Islands Class 8 — Mathematics: Complete Study Notes
*Based on the syllabus in `../AN_Class-08.md` §3.1 · Textbook: Ganita Prakash (NCERT, 2025)*

## How to use these notes
Each `##` heading is a **topic area exactly as the parent syllabus names it**; each `###` heading is one named **sub-topic**. Work top-down: read the Definition, learn the Rules block by heart, then re-do the Worked example on paper with the book closed. The **Common errors** block is the one examiners punish — read it twice. Every mnemonic is marked 🧠 and collected again in the Master List at the end, so you can revise all 86 triggers in five minutes the night before a test.

> ⚠️ **Unverified — chapter titles and their order in *Ganita Prakash* (Class 8).** The parent syllabus file could not confirm chapter names or the Part 1 / Part 2 split from the NCERT portal. These notes are therefore organised **by topic area**, in the syllabus table's order, and **assert no chapter numbers or titles**. The mathematics itself is standard and is stated exactly.

---

## Unit 1 — Rational Numbers

### 1.1 Rational numbers on the number line
**Definition.** A **rational number** is any number that can be written in the form `p/q`, where `p` and `q` are integers and `q ≠ 0`. The set of rational numbers is denoted **Q**.

**Key facts**
1. Every integer is rational: `5 = 5/1`, `−3 = −3/1`, `0 = 0/1`.
2. A rational number has infinitely many equivalent forms: `2/3 = 4/6 = 6/9 = −4/−6`.
3. **Standard form:** `p/q` with `q > 0` and HCF(|p|, |q|) = 1. Example: `−16/24` → `−2/3`.
4. On the number line, positive rationals lie right of 0, negative rationals left of 0.
5. `q ≠ 0` is the whole condition — `3/0` is **not** a number at all.

**Rules**
- To mark `p/q` (with `0 < p < q`) on the number line: divide the unit segment from 0 to 1 into `q` equal parts; the `p`-th mark is `p/q`.
- For an improper fraction, first convert to a mixed number: `7/3 = 2⅓`, so it lies between 2 and 3, one-third of the way.
- For a negative rational, do the same construction to the **left** of 0.

**Worked example**
Mark `−5/4` on the number line.
- `−5/4 = −1¼`, so it lies between −1 and −2.
- Divide the segment from −1 to −2 into 4 equal parts.
- `−5/4` is the **first** mark to the left of −1.
- Answer: one quarter of the way from −1 towards −2.

**Common errors**
- Dividing the **whole line** into `q` parts instead of **one unit**. Always divide the unit segment.
- Marking `−5/4` between 0 and −1 — a mixed number greater than 1 in size cannot sit inside the first unit.
- Writing standard form as `2/−3`. The denominator must be made positive: `−2/3`.

> **🧠 Mnemonic — the definition of a rational number**
> **P over Q, Q not ZERO**
> P — any integer on top (numerator)
> Q — any integer below (denominator)
> ZERO — the one value Q may never take
> *Why it sticks:* three words, three conditions — and the only trap in the whole definition is the last one.

### 1.2 Properties — closure, commutativity, associativity, identity, inverse
**Definition.** A **property** of a number system is a statement that holds for *every* pair or triple of its members. For rational numbers, the five properties examined at Class 8 are closure, commutativity, associativity, identity and inverse.

**Key facts — the closure table**

| Operation | Natural numbers | Integers | Rational numbers |
|---|---|---|---|
| Addition | Closed | Closed | **Closed** |
| Subtraction | **Not** closed | Closed | **Closed** |
| Multiplication | Closed | Closed | **Closed** |
| Division | Not closed | Not closed | **Not closed** (division by 0) |

**Rules** — for all rationals `a`, `b`, `c`:
- **Closure:** `a + b`, `a − b`, `a × b` are rational. `a ÷ b` is rational **only if b ≠ 0**.
- **Commutativity:** `a + b = b + a` and `a × b = b × a`. **Fails** for subtraction and division.
- **Associativity:** `(a + b) + c = a + (b + c)` and `(a × b) × c = a × (b × c)`. **Fails** for subtraction and division.
- **Additive identity:** `a + 0 = 0 + a = a`. The identity is **0**.
- **Multiplicative identity:** `a × 1 = 1 × a = a`. The identity is **1**.
- **Additive inverse:** `a + (−a) = 0`. Every rational has one.
- **Multiplicative inverse (reciprocal):** `a × (1/a) = 1`, valid for `a ≠ 0`. **0 has no reciprocal.**
- **Distributivity:** `a × (b + c) = a×b + a×c`.

**Worked example**
Verify associativity of multiplication for `a = −2/3`, `b = 3/5`, `c = 5/7`.
- LHS = `((−2/3) × (3/5)) × (5/7)` = `(−6/15) × (5/7)` = `(−2/5) × (5/7)` = `−10/35` = `−2/7`.
- RHS = `(−2/3) × ((3/5) × (5/7))` = `(−2/3) × (15/35)` = `(−2/3) × (3/7)` = `−6/21` = `−2/7`.
- LHS = RHS = `−2/7`. Verified.

**Common errors**
- Claiming rationals are closed under division. They are **not** — `5 ÷ 0` is undefined. Only `Q \ {0}` is closed under division.
- Saying 0 is the multiplicative identity. 0 is the **additive** identity; 1 is the multiplicative one.
- Giving 0 a reciprocal. It has none.
- Confusing the additive inverse (`−a`) with the multiplicative inverse (`1/a`).

> **🧠 Mnemonic — the five properties, in order**
> **CCAII — "See? See A-I-I!"**
> C — **C**losure
> C — **C**ommutativity
> A — **A**ssociativity
> I — **I**dentity (0 for +, 1 for ×)
> I — **I**nverse (−a for +, 1/a for ×)
> *Why it sticks:* the two C's come first because they are the two you test first; the two I's pair up as identity-then-inverse, which is also the logical order (you need the identity to define the inverse).

> **🧠 Mnemonic — which operations lose commutativity and associativity**
> **"Subtraction and Division are Selfish and Disorderly"**
> S — **S**ubtraction fails both
> D — **D**ivision fails both
> *Why it sticks:* the two operations that start with S and D are exactly the two that misbehave; addition and multiplication are always polite.

### 1.3 Operations on rational numbers
**Definition.** The four **operations** on rationals are addition, subtraction, multiplication and division, each carried out on the `p/q` form.

**Rules** — for rationals `a/b` and `c/d` (`b, d ≠ 0`):
- `a/b + c/d = (ad + bc) / bd`
- `a/b − c/d = (ad − bc) / bd`
- `a/b × c/d = ac / bd`
- `a/b ÷ c/d = a/b × d/c = ad / bc`, valid only for `c ≠ 0`
- Simplify the result to standard form at the end.
- Order of operations: **BODMAS** — Brackets, Of/Order, Division, Multiplication, Addition, Subtraction.

**Worked example**
Evaluate `(−3/4) + (5/6) − (−2/3)`.
- LCM of 4, 6, 3 = 12.
- `−3/4 = −9/12`; `5/6 = 10/12`; `−2/3 = −8/12`.
- Expression = `−9/12 + 10/12 − (−8/12)` = `−9/12 + 10/12 + 8/12`.
- Numerators: `−9 + 10 + 8 = 9`.
- Result = `9/12` = `3/4`.

**Common errors**
- Adding numerators and denominators separately: `1/2 + 1/3 = 2/5` is **wrong**. Take the LCM.
- Forgetting that subtracting a negative adds: `− (−8/12) = + 8/12`.
- Inverting the **first** fraction instead of the second when dividing. Flip the **divisor** only.
- Ignoring BODMAS when brackets are present.

> **🧠 Mnemonic — order of operations**
> **BODMAS**
> B — **B**rackets
> O — **O**f / **O**rder (powers and roots)
> D — **D**ivision
> M — **M**ultiplication
> A — **A**ddition
> S — **S**ubtraction
> *Why it sticks:* the established Indian-school standard. Remember D and M rank **equally** and are done left to right, as do A and S — BODMAS gives priority bands, not a strict six-step queue.

> **🧠 Mnemonic — dividing fractions**
> **KEEP–CHANGE–FLIP**
> KEEP — the first fraction unchanged
> CHANGE — the ÷ sign to ×
> FLIP — the second fraction upside down
> *Why it sticks:* three one-syllable verbs in the order your pen moves across the page.

### 1.4 Representation and density
**Definition.** The **density property** states that between any two distinct rational numbers there lies another rational number — and therefore **infinitely many** rational numbers.

**Key facts**
1. Between two consecutive integers there is **no** integer, but there are infinitely many rationals.
2. The **mean (average)** of two rationals always lies strictly between them.
3. Rationals are therefore called a **dense** set; integers and natural numbers are **not** dense.
4. Any rational can be written as a terminating or recurring decimal: `1/4 = 0.25` (terminating), `1/3 = 0.333…` (recurring).

**Rules**
- A rational strictly between `a` and `b`: `m = (a + b) / 2`.
- To find `n` rationals between `a` and `b`: convert both to equivalent fractions with a common denominator large enough that at least `n` whole numerators lie between the two numerators.

**Worked example**
Find five rational numbers between `2/5` and `3/5`.
- Multiply numerator and denominator of both by 6: `2/5 = 12/30`, `3/5 = 18/30`.
- Numerators strictly between 12 and 18: 13, 14, 15, 16, 17 — five of them.
- Answer: `13/30, 14/30, 15/30, 16/30, 17/30` — i.e. `13/30, 7/15, 1/2, 8/15, 17/30`.

**Common errors**
- Saying there is **no** rational between `2/5` and `3/5` because the numerators are consecutive. Scale the denominator first.
- Scaling only one of the two fractions, producing an unequal comparison.
- Confusing density with closure — they are different properties.

> **🧠 Mnemonic — the density property**
> **"MEAN squeezes IN"**
> MEAN — take the average `(a + b)/2`
> IN — it always lands strictly inside
> *Why it sticks:* the average of two numbers can never escape the gap between them, so you can repeat the trick forever — which is precisely why there are infinitely many.

---

## Unit 2 — Exponents and Powers

### 2.1 Laws of exponents
**Definition.** For a non-zero rational base `a` and integers `m`, `n`, the symbol `a^m` ("a raised to the power m") denotes repeated multiplication; the **laws of exponents** are the rules for combining such powers.

**Rules** — valid for `a, b ≠ 0` and all integers `m, n`:
1. `a^m × a^n = a^(m+n)` — same base, multiply → **add** indices
2. `a^m ÷ a^n = a^(m−n)` — same base, divide → **subtract** indices
3. `(a^m)^n = a^(mn)` — power of a power → **multiply** indices
4. `a^m × b^m = (ab)^m` — same index, different bases
5. `a^m ÷ b^m = (a/b)^m`
6. `a^0 = 1` for every `a ≠ 0`
7. `a^(−m) = 1 / a^m`
8. `(a/b)^(−m) = (b/a)^m`

**Worked example**
Simplify `(2^(−3) × 2^5) ÷ 2^(−1)`.
- Numerator: `2^(−3) × 2^5 = 2^(−3+5) = 2^2`.
- Divide: `2^2 ÷ 2^(−1) = 2^(2 − (−1)) = 2^3`.
- `2^3 = 8`.

**Common errors**
- `a^m × a^n = a^(mn)` — **wrong**; multiplication of powers *adds* indices.
- `2^0 = 0`. It is **1**.
- `(a + b)^m = a^m + b^m` — there is no such law.
- Sign slips in `m − n` when `n` is negative.

> **🧠 Mnemonic — the three core index laws**
> **"MAD — Multiply Add, Divide Subtract, Power Product"**
> M-A — **M**ultiply the powers → **A**dd the indices
> D-S — **D**ivide the powers → **S**ubtract the indices
> P-P — **P**ower of a power → **P**roduct of the indices
> *Why it sticks:* MAD is one syllable and it tells you the one law students reverse most. The operation on the powers is always one "level down" from the operation on the indices.

> **🧠 Mnemonic — zero index**
> **"ANY to NOTHING is ONE"**
> *Why it sticks:* `a^0 = 1` for every non-zero `a` — the answer never depends on the base, which is exactly what makes students doubt it.

### 2.2 Negative exponents
**Definition.** A **negative exponent** denotes a reciprocal: `a^(−m) = 1 / a^m` for `a ≠ 0`. It does **not** make the value negative.

**Key facts**
1. `2^(−1) = 1/2`; `2^(−3) = 1/8`; `10^(−2) = 1/100 = 0.01`.
2. `(2/3)^(−2) = (3/2)^2 = 9/4` — the negative index flips the fraction.
3. `a^(−m)` is positive whenever `a` is positive, however large `m` is.
4. Moving a factor across the fraction bar **changes the sign** of its index.

**Rules**
- `a^(−m) = 1 / a^m` and `1 / a^(−m) = a^m`
- `(a/b)^(−m) = (b/a)^m`
- All eight laws of 2.1 continue to hold for negative integer indices.

**Worked example**
Find the value of `(3^(−1) + 4^(−1)) ÷ 2^(−1)`.
- `3^(−1) = 1/3`, `4^(−1) = 1/4`, `2^(−1) = 1/2`.
- Sum: `1/3 + 1/4 = 4/12 + 3/12 = 7/12`.
- Divide: `7/12 ÷ 1/2 = 7/12 × 2/1 = 14/12 = 7/6`.

**Common errors**
- Writing `2^(−3) = −8`. A negative index gives a **reciprocal**, not a negative value: `2^(−3) = 1/8`.
- `(3^(−1) + 4^(−1)) = 7^(−1)`. There is no such rule — convert each term first.
- Flipping the index sign but forgetting to flip the fraction in `(a/b)^(−m)`.

> **🧠 Mnemonic — what a negative index means**
> **"MINUS means UPSIDE DOWN, not BELOW ZERO"**
> MINUS — a negative index
> UPSIDE DOWN — take the reciprocal
> BELOW ZERO — what it does **not** mean
> *Why it sticks:* it names the error and the correction in the same breath.

### 2.3 Expressing large and small numbers in standard form
**Definition.** A number is in **standard form** (scientific notation) when written as `k × 10^n`, where `1 ≤ k < 10` and `n` is an integer.

**Key facts**
1. `59,000 = 5.9 × 10^4`.
2. `0.000071 = 7.1 × 10^(−5)`.
3. Large numbers take a **positive** index; numbers smaller than 1 take a **negative** index.
4. `k` must have exactly **one** non-zero digit before the decimal point.
5. Speed of light ≈ `3 × 10^8` m/s. Diameter of a human red blood cell ≈ `7 × 10^(−6)` m.

**Rules**
- Place the decimal point after the first non-zero digit. Count the places moved:
  - moved **left** by `n` places → multiply by `10^n` (positive)
  - moved **right** by `n` places → multiply by `10^(−n)` (negative)
- To add or subtract numbers in standard form, first make the **indices equal**.

**Worked example**
Express `0.00000000837` in standard form, then add `1.2 × 10^(−8)` to it.
- Decimal point moves **right** 9 places to sit after the 8: `8.37 × 10^(−9)`.
- To add, match indices: `1.2 × 10^(−8) = 12 × 10^(−9)`.
- Sum: `(8.37 + 12) × 10^(−9) = 20.37 × 10^(−9)`.
- Restore standard form: `2.037 × 10^(−8)`.

**Common errors**
- Writing `59000 = 59 × 10^3`. `k` must satisfy `1 ≤ k < 10`, so it is `5.9 × 10^4`.
- Getting the index sign backwards for small numbers.
- Adding `k` values without first equalising the indices.
- Leaving the answer as `20.37 × 10^(−9)` — not standard form.

> **🧠 Mnemonic — the sign of the index**
> **"BIG = PLUS, TINY = MINUS"**
> BIG (≥ 10) — positive index, you moved the point **left**
> TINY (< 1) — negative index, you moved the point **right**
> *Why it sticks:* a number bigger than you need a bigger index; a number smaller than one needs the index to drag it back down.

### 2.4 Comparison of very large / small quantities
**Definition.** To **compare** two quantities in standard form, compare their powers of 10 first and their `k` values only if the powers are equal.

**Rules**
- For `k₁ × 10^m` and `k₂ × 10^n` with `m > n`, the first is larger (since `1 ≤ k < 10`).
- If `m = n`, compare `k₁` and `k₂`.
- **How many times larger:** divide — `(k₁ × 10^m) ÷ (k₂ × 10^n) = (k₁/k₂) × 10^(m−n)`.

**Worked example**
The mass of the Earth is about `5.97 × 10^24` kg and the mass of the Moon about `7.35 × 10^22` kg. How many times heavier is the Earth?
- Ratio = `(5.97 × 10^24) / (7.35 × 10^22)`
- `= (5.97 / 7.35) × 10^(24 − 22)`
- `= 0.812 × 10^2`
- `= 81.2`
- The Earth is about **81 times** as heavy as the Moon.

**Common errors**
- Comparing `k` values first and ignoring the powers: `9.1 × 10^3` is far **smaller** than `1.2 × 10^7`.
- Subtracting indices in the wrong order when dividing.
- Leaving `0.812 × 10^2` as the final answer without converting.

> **🧠 Mnemonic — comparison order**
> **"POWER first, PREFIX second"**
> POWER — compare the exponents of 10
> PREFIX — only if the powers tie, compare the `k` in front
> *Why it sticks:* a power of ten is worth more than any `k` you can put in front of it, so it always wins the comparison.

---

## Unit 3 — Squares, Square Roots, Cubes and Cube Roots

### 3.1 Perfect squares and their patterns
**Definition.** A **perfect square** (square number) is a natural number that is the square of a natural number: `n²= n × n`.

**Key facts — squares 1 to 30 (learn these)**
1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625, 676, 729, 784, 841, 900.

**Key facts — properties**
1. A perfect square **never** ends in 2, 3, 7 or 8.
2. A perfect square never ends in an **odd** number of zeros.
3. The square of an even number is even; of an odd number, odd.
4. Between `n²` and `(n+1)²` there are exactly `2n` non-square numbers.
5. The sum of the first `n` odd numbers is `n²`: `1 + 3 + 5 + 7 = 16 = 4²`.
6. A **Pythagorean triplet**: `(2m, m² − 1, m² + 1)` for `m > 1`.
7. **Triangular-number link:** the sum of two consecutive triangular numbers is a perfect square.

**Rules**
- `(a + b)² = a² + 2ab + b²`
- `(a − b)² = a² − 2ab + b²`
- `(n + 1)² − n² = 2n + 1` — the difference of consecutive squares is always the odd number in between.
- Units-digit shortcut: a number ending in 5 squares to a number ending in 25; `(10a + 5)² = 100·a(a+1) + 25`.

**Worked example**
Find `85²` without long multiplication.
- Use `(10a + 5)² = 100 × a(a + 1) + 25` with `a = 8`.
- `a(a + 1) = 8 × 9 = 72`.
- `85² = 100 × 72 + 25 = 7200 + 25 = 7225`.
Check with `(a+b)²`: `(80 + 5)² = 6400 + 2(80)(5) + 25 = 6400 + 800 + 25 = 7225`. ✓

**Common errors**
- Assuming any number ending in an even digit is a perfect square.
- `(a + b)² = a² + b²` — the `2ab` term is missing. This is the single most-penalised algebra error at Class 8.
- Thinking numbers ending in 0 are always perfect squares: 10, 1000 are not; 100, 400, 900 are.

> **🧠 Mnemonic — digits a perfect square can never end in**
> **"2, 3, 7, 8 — NEVER a perfect state"**
> *Why it sticks:* it rhymes, and the four digits it names are exactly the four to check first. If the last digit is 2, 3, 7 or 8, stop — it is not a perfect square.

> **🧠 Mnemonic — sum of odd numbers**
> **"ODDS ADD UP SQUARE"**
> 1 = 1²
> 1 + 3 = 2²
> 1 + 3 + 5 = 3²
> 1 + 3 + 5 + 7 = 4²
> *Why it sticks:* count how many odd numbers you added — that count, squared, is the answer.

### 3.2 Square roots by prime factorisation and long division
**Definition.** The **square root** of a non-negative number `a`, written `√a`, is the non-negative number whose square is `a`. Every positive number has two square roots, `+√a` and `−√a`; `√` denotes the positive one.

**Rules — prime factorisation method**
1. Write the number as a product of primes.
2. Group the primes into **identical pairs**.
3. Take **one** factor from each pair; multiply them.
4. If any prime is left unpaired, the number is **not** a perfect square.

**Rules — long division method** (works for any number, perfect square or not)
1. Place bars over pairs of digits from the **right** for the integer part, and from the **left of the decimal point** for the decimal part.
2. Find the largest number whose square is ≤ the leftmost group; that is the first digit of the root.
3. Subtract; bring down the next pair.
4. Double the root found so far — that is the "ten's part" of the new divisor; choose the units digit `x` so that `(2R·10 + x) × x` is as large as possible without exceeding the remainder.
5. Repeat. The number of bars = the number of digits in the root.

**Worked example (prime factorisation)**
Find `√1764`.
- `1764 = 2 × 882 = 2 × 2 × 441 = 2 × 2 × 3 × 147 = 2 × 2 × 3 × 3 × 49 = 2² × 3² × 7²`
- Pairs: (2,2), (3,3), (7,7).
- `√1764 = 2 × 3 × 7 = 42`.

**Worked example (long division)**
Find `√576`.
- Bars: `5̄ 76̄` → two groups, so the root has 2 digits.
- Largest square ≤ 5 is 4 = 2². First digit **2**. Remainder `5 − 4 = 1`. Bring down 76 → 176.
- Double the root: `2 × 2 = 4`. Trial divisor `4x`; need `4x × x ≤ 176`. Try `x = 4`: `44 × 4 = 176`. Exact.
- `√576 = 24`.

**Common errors**
- Taking **both** numbers from a pair instead of one: answering `√36 = 36` instead of 6.
- Pairing digits from the **left** for the integer part. Always pair from the right of the units digit.
- Forgetting that the number of bars tells you the number of digits in the answer — a useful check.
- Writing `√(a + b) = √a + √b`. False: `√(9 + 16) = 5`, not `3 + 4 = 7`.

> **🧠 Mnemonic — prime factorisation square root**
> **"PAIR UP, PICK ONE"**
> PAIR UP — group identical primes in twos
> PICK ONE — take a single factor from each pair and multiply
> *Why it sticks:* it is literally the whole method in four words, and it blocks the commonest error (taking both).

> **🧠 Mnemonic — long division square root steps**
> **D-S-B-D — "Divide, Subtract, Bring down, Double"**
> D — **D**ivide (largest square ≤ the group)
> S — **S**ubtract the remainder
> B — **B**ring down the next pair
> D — **D**ouble the root so far to build the new divisor
> *Why it sticks:* ordinary long division is Divide–Multiply–Subtract–Bring down; the square-root version swaps the Multiply for a Double at the end. One letter changed, whole method remembered.

### 3.3 Cubes
**Definition.** The **cube** of a number `n` is `n³ = n × n × n`. A **perfect cube** is a natural number that is the cube of a natural number.

**Key facts — cubes 1 to 15**
1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728, 2197, 2744, 3375.

**Key facts — properties**
1. The cube of an **even** number is even; of an **odd** number, odd.
2. The cube of a **negative** number is negative: `(−3)³ = −27`. (Unlike squares, cubes keep the sign.)
3. **Hardy–Ramanujan number 1729** — the smallest number expressible as the sum of two cubes in two ways: `1729 = 1³ + 12³ = 9³ + 10³`.
4. The sum of the first `n` odd numbers **grouped**: `1 = 1³`; `3 + 5 = 8 = 2³`; `7 + 9 + 11 = 27 = 3³`.
5. A cube can end in **any** digit 0–9 — unlike a square.

**Rules**
- `(ab)³ = a³ × b³`
- `(a/b)³ = a³/b³`
- `(a + b)³ = a³ + 3a²b + 3ab² + b³`
- `(a − b)³ = a³ − 3a²b + 3ab² − b³`

**Worked example**
Is 1944 a perfect cube? If not, find the smallest number by which it must be multiplied to make one.
- `1944 = 2 × 972 = 2 × 2 × 486 = 2 × 2 × 2 × 243 = 2³ × 3⁵`
- Triplets: `2³` is a complete triplet. `3⁵ = 3³ × 3²` — the `3²` is incomplete, needing **one more 3**.
- Multiply by **3**: `1944 × 3 = 5832 = 2³ × 3⁶ = (2 × 3²)³ = 18³`.
- Answer: multiply by **3**; the cube root is then 18.

**Common errors**
- Grouping primes in **pairs** when the question is about cubes. Cubes need **triplets**.
- Saying `(−3)³ = 27`. Cubes preserve the sign: `−27`.
- Confusing `3n` with `n³`.

> **🧠 Mnemonic — squares vs cubes grouping**
> **"SQUARES go in TWOS, CUBES go in THREES"**
> SQUARE — pair the primes, take 1 from each pair
> CUBE — triple the primes, take 1 from each triplet
> *Why it sticks:* the name of the operation tells you the group size — "square" has two dimensions, "cube" has three.

> **🧠 Mnemonic — 1729**
> **"RAMANUJAN'S TAXI"**
> 1729 = 1³ + 12³ = 9³ + 10³
> *Why it sticks:* the famous story — Hardy arrived in a taxi numbered 1729 and called it dull; Ramanujan replied it was the smallest number that is a sum of two cubes two different ways. An Indian number fact worth owning.

### 3.4 Cube roots by factorisation
**Definition.** The **cube root** of `a`, written `∛a`, is the number whose cube is `a`. Unlike square roots, cube roots exist for **negative** numbers too.

**Rules**
1. Prime-factorise the number.
2. Group identical primes into **triplets**.
3. Take **one** factor from each triplet; multiply.
4. If a prime is left over, the number is not a perfect cube.
5. `∛(−a) = −∛a`.
6. `∛(a × b) = ∛a × ∛b`.

**Worked example**
Find `∛13824`.
- `13824 = 2 × 6912 = 2² × 3456 = 2³ × 1728 = 2⁴ × 864 = 2⁵ × 432 = 2⁶ × 216 = 2⁶ × 2³ × 27 = 2⁹ × 3³`
- Triplets: `2³ · 2³ · 2³` and `3³`.
- Take one from each: `2 × 2 × 2 × 3 = 24`.
- `∛13824 = 24`. Check: `24³ = 13824`. ✓

**Common errors**
- Dividing the index by 2 instead of 3: `∛(2⁹) = 2³`, not `2^4.5`.
- Forgetting the sign of a negative cube root.
- Abandoning the factorisation too early and guessing.

> **🧠 Mnemonic — cube root by factorisation**
> **"TRIPLE UP, TAKE ONE"**
> TRIPLE UP — group identical primes in threes
> TAKE ONE — one factor from each triplet, multiplied
> *Why it sticks:* deliberately parallel to "PAIR UP, PICK ONE" for square roots, so the two methods stay distinct in your head instead of blurring.

### 3.5 Estimation
**Definition.** **Estimation** of a root is finding its approximate value by locating it between two consecutive perfect squares (or cubes), without computing it exactly.

**Rules — square roots**
- Find `n` with `n² < a < (n+1)²`. Then `n < √a < n+1`.
- Judge which end `a` is nearer, by comparing `a` with the midpoint of `n²` and `(n+1)²`.

**Rules — cube roots (3-digit grouping shortcut)**
- Group the digits of a perfect cube in **threes from the right**.
- The **last** group gives the **units digit** of the root (1→1, 8→2, 7→3, 4→4, 5→5, 6→6, 3→7, 2→8, 9→9, 0→0).
- The **first** group gives the **tens digit**: the largest `n` with `n³ ≤ first group`.

**Worked example**
Estimate `√750`.
- `27² = 729` and `28² = 784`. So `27 < √750 < 28`.
- Midpoint of 729 and 784 is 756.5. Since `750 < 756.5`, the root is nearer 27.
- Estimate: `√750 ≈ 27.4`. (True value 27.386…)

**Worked example (cube root shortcut)**
Estimate `∛17576`.
- Group from the right: `17 | 576`.
- Last group 576 ends in **6** → units digit of root is **6**.
- First group 17: `2³ = 8 ≤ 17 < 27 = 3³` → tens digit is **2**.
- Root = **26**. Check: `26³ = 17576`. ✓

**Common errors**
- Grouping cube digits in pairs.
- Reading the units-digit table backwards — note the swaps: cube ending in **3** → root ends in **7**; cube ending in **7** → root ends in **3**; cube ending in **2** → root ends in **8**; cube ending in **8** → root ends in **2**.
- Giving an estimate outside the bracketing pair.

> **🧠 Mnemonic — the cube units-digit swaps**
> **"2↔8, 3↔7, the rest STAY"**
> 2 ↔ 8 (since 2³ = 8 and 8³ = 512)
> 3 ↔ 7 (since 3³ = 27 and 7³ = 343)
> 0, 1, 4, 5, 6, 9 — unchanged
> *Why it sticks:* only two pairs swap; everything else is its own partner. Learn the two swaps and the whole table is yours.

---

## Unit 4 — Algebraic Expressions and Identities

### 4.1 Terms, coefficients and degree
**Definition.** An **algebraic expression** is a combination of variables, constants and operations. A **term** is a part of the expression separated by + or −. The **coefficient** is the numerical factor of a term. The **degree** of a term is the sum of the exponents of its variables; the **degree of a polynomial** is the highest degree among its terms.

**Key facts — classification by number of terms**
1. **Monomial** — one term: `5xy`
2. **Binomial** — two terms: `3x + 2`
3. **Trinomial** — three terms: `x² + 5x + 6`
4. **Polynomial** — one or more terms with whole-number exponents

**Key facts — classification by degree**
1. Degree 1 — **linear**: `3x + 7`
2. Degree 2 — **quadratic**: `x² − 4`
3. Degree 3 — **cubic**: `2x³ + x`

**Key facts — further**
5. **Like terms** have the same variables raised to the same powers: `3x²y` and `−7x²y` are like; `3x²y` and `3xy²` are **not**.
6. The degree of a non-zero constant is **0**.
7. `1/x` is **not** a polynomial term — the exponent is −1, not a whole number.

**Rules**
- Degree of `−7x³y²z` = `3 + 2 + 1 = 6`.
- Only **like terms** may be added or subtracted.

**Worked example**
For `4x³y − 7xy² + 2x²y²z − 9`, name the number of terms, the coefficient of the second term, and the degree.
- Terms: 4 → it is a polynomial (specifically a quadrinomial).
- Coefficient of `xy²` is **−7** (the sign belongs to the coefficient).
- Degrees of the terms: `4x³y` → 3+1 = 4; `−7xy²` → 1+2 = 3; `2x²y²z` → 2+2+1 = 5; `−9` → 0.
- Degree of the polynomial = **5**.

**Common errors**
- Dropping the minus sign from a coefficient.
- Taking degree as the **largest single exponent** instead of the **sum** of exponents in a term.
- Adding unlike terms: `3x + 4y = 7xy` is wrong.
- Giving a constant degree 1 instead of 0.

> **🧠 Mnemonic — terms count to name**
> **"MONO-BI-TRI = 1-2-3"**
> MONO — 1 term
> BI — 2 terms
> TRI — 3 terms
> POLY — many
> *Why it sticks:* the same Greek prefixes as monorail (one track), bicycle (two wheels), tricycle (three wheels).

> **🧠 Mnemonic — degree of a term**
> **"ADD the POWERS in a TERM, take the TOP term for the POLYNOMIAL"**
> *Why it sticks:* two steps, two verbs — add within a term, then pick the maximum across terms. Students who remember only one of the two get it half right.

### 4.2 Addition, subtraction and multiplication of expressions
**Definition.** To **add or subtract** expressions is to combine their like terms; to **multiply** is to apply the distributive law to every pair of terms.

**Rules**
- **Addition:** write like terms in columns, add coefficients.
- **Subtraction:** change the sign of **every** term of the expression being subtracted, then add.
- **Monomial × Monomial:** multiply coefficients, add indices of like variables.
- **Monomial × Polynomial:** `a(b + c) = ab + ac`.
- **Binomial × Binomial:** `(a + b)(c + d) = ac + ad + bc + bd` — four products.
- Number of terms before simplification = (terms in first) × (terms in second).

**Worked example**
Multiply `(3x − 4y)(2x + 5y − 3)`.
- `3x × 2x = 6x²`; `3x × 5y = 15xy`; `3x × (−3) = −9x`
- `−4y × 2x = −8xy`; `−4y × 5y = −20y²`; `−4y × (−3) = +12y`
- Sum all six: `6x² + 15xy − 9x − 8xy − 20y² + 12y`
- Collect like terms (`15xy − 8xy = 7xy`): **`6x² + 7xy − 20y² − 9x + 12y`**

**Worked example (subtraction)**
Subtract `(5a² − 3a + 7)` from `(2a² + a − 4)`.
- `(2a² + a − 4) − (5a² − 3a + 7)`
- Change every sign inside: `2a² + a − 4 − 5a² + 3a − 7`
- `= (2 − 5)a² + (1 + 3)a + (−4 − 7)` = **`−3a² + 4a − 11`**

**Common errors**
- In subtraction, changing the sign of only the **first** term of the bracket. Change all of them.
- Misreading "subtract A from B" as `A − B`. It is `B − A`.
- Multiplying coefficients but also multiplying the indices: `2x³ × 3x² = 6x⁵`, not `6x⁶`.
- Forgetting one of the four products in a binomial × binomial.

> **🧠 Mnemonic — binomial × binomial**
> **FOIL**
> F — **F**irst terms
> O — **O**uter terms
> I — **I**nner terms
> L — **L**ast terms
> *Why it sticks:* the established standard. For `(a + b)(c + d)`: First `ac`, Outer `ad`, Inner `bc`, Last `bd`. Four letters, four products, none dropped.

> **🧠 Mnemonic — subtracting a bracket**
> **"MINUS the BRACKET, FLIP the LOT"**
> *Why it sticks:* names the error (flipping only the first sign) by insisting on "the LOT".

### 4.3 Standard identities and their use in expansion and factorisation
**Definition.** An **identity** is an equality that holds for **all** values of its variables (unlike an equation, true only for particular values).

**Rules — the Class 8 standard identities**
1. `(a + b)² = a² + 2ab + b²`
2. `(a − b)² = a² − 2ab + b²`
3. `(a + b)(a − b) = a² − b²`
4. `(x + a)(x + b) = x² + (a + b)x + ab`
5. `(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca`

**Useful consequences**
- `a² + b² = (a + b)² − 2ab`
- `(a + b)² − (a − b)² = 4ab`
- `(a + b)² + (a − b)² = 2(a² + b²)`

**Worked example (expansion)**
Use an identity to find `103²`.
- `103² = (100 + 3)²`
- `= 100² + 2(100)(3) + 3²` [identity 1]
- `= 10000 + 600 + 9`
- `= 10609`

**Worked example (identity 3 as a shortcut)**
Find `98 × 102`.
- `= (100 − 2)(100 + 2)`
- `= 100² − 2²` [identity 3]
- `= 10000 − 4 = 9996`

**Worked example (factorisation)**
Factorise `49x² − 64y²`.
- `= (7x)² − (8y)²`
- `= (7x + 8y)(7x − 8y)` [identity 3]

**Common errors**
- `(a + b)² = a² + b²` — the `2ab` is compulsory.
- `(a − b)² = a² − b²` — confusing identity 2 with identity 3.
- In identity 5, writing only `2ab` and forgetting `2bc` and `2ca`.
- Treating an identity as an equation and "solving" it.

> **🧠 Mnemonic — the square of a binomial**
> **"FIRST squared, TWICE the product, LAST squared"**
> `(a + b)² = a² + 2ab + b²`
> `(a − b)² = a² − 2ab + b²`
> *Why it sticks:* three slots in the answer, three phrases, and the middle one is the one everybody drops — so it gets a whole phrase of its own.

> **🧠 Mnemonic — difference of two squares**
> **"SUM times DIFFERENCE = DIFFERENCE of SQUARES"**
> `(a + b)(a − b) = a² − b²`
> *Why it sticks:* the sentence is almost a palindrome, so you can run it in either direction — which is exactly what you need, since you use it forwards to expand and backwards to factorise.

> **🧠 Mnemonic — (a + b + c)²: how many cross terms?**
> **"THREE SQUARES, THREE PAIRS"**
> `a² + b² + c²` — three squares
> `+ 2ab + 2bc + 2ca` — three pairs, each doubled, going round the triangle a→b→c→a
> *Why it sticks:* picture a triangle with corners a, b, c; the three sides are the three cross terms, so you cannot miss one.

---

## Unit 5 — Factorisation

### 5.1 Common factors
**Definition.** To **factorise** an expression is to write it as a product of two or more factors. The **common-factor method** takes out the HCF of all terms.

**Rules**
- Find the HCF of the numerical coefficients.
- Take the **lowest** power of each variable common to all terms.
- Divide each term by the HCF; the quotients form the bracket.
- Check by expanding.

**Worked example**
Factorise `12x³y² − 18x²y³ + 24x²y²`.
- HCF of 12, 18, 24 = **6**.
- Lowest power of `x` common = `x²`; of `y` = `y²`. HCF = `6x²y²`.
- `12x³y² ÷ 6x²y² = 2x`; `−18x²y³ ÷ 6x²y² = −3y`; `24x²y² ÷ 6x²y² = 4`.
- Answer: **`6x²y²(2x − 3y + 4)`**
- Check: `6x²y² × 2x = 12x³y²` ✓

**Common errors**
- Taking the **highest** power of a variable instead of the lowest.
- Forgetting the `1` when a term is itself the HCF: `3x² + 3x = 3x(x + 1)`, not `3x(x)`.
- Stopping at a partial factorisation when the bracket can be factorised further.

> **🧠 Mnemonic — the order of factorisation methods to try**
> **C-R-I-D — "Can Rabbits Ice Doughnuts?"**
> C — **C**ommon factors (always try first)
> R — **R**egrouping (four terms, no single common factor)
> I — **I**dentities (`a² − b²`, `(a ± b)²`)
> D — **D**ivision / splitting the middle term (`x² + bx + c`)
> *Why it sticks:* a strict priority order. Taking out common factors first makes every later step smaller, which is why it is the C at the front.

### 5.2 Regrouping
**Definition.** **Factorisation by regrouping** rearranges the terms into groups that each have a common factor, so that a common **bracket** emerges.

**Rules**
- Use when there is no factor common to all terms (typically 4 terms).
- Pair the terms, take a common factor from each pair.
- The **remaining brackets must be identical** — if not, regroup differently.
- Take the common bracket out.

**Worked example**
Factorise `6xy − 4y + 6 − 9x`.
- Rearrange: `6xy − 9x − 4y + 6`
- Group: `(6xy − 9x) + (−4y + 6)`
- `= 3x(2y − 3) − 2(2y − 3)`
- Common bracket `(2y − 3)`: **`(2y − 3)(3x − 2)`**
- Check: `2y × 3x = 6xy`; `2y × (−2) = −4y`; `−3 × 3x = −9x`; `−3 × −2 = +6`. ✓

**Common errors**
- Not rearranging first, then concluding the expression cannot be factorised.
- Taking `+2` out of `(−4y + 6)` instead of `−2`, so the brackets do not match.
- Forgetting to write the second bracket from the two outside factors.

> **🧠 Mnemonic — regrouping check**
> **"BRACKETS MUST MATCH"**
> *Why it sticks:* it is the one-line test for whether your grouping was right. Mismatched brackets mean regroup, not "cannot be done".

### 5.3 Factorisation using identities
**Definition.** Identity-based factorisation recognises an expression as the **expanded form** of a standard identity and writes it back in factored form.

**Rules — read every identity right-to-left**
- `a² + 2ab + b² = (a + b)²`
- `a² − 2ab + b² = (a − b)²`
- `a² − b² = (a + b)(a − b)`
- `x² + (a + b)x + ab = (x + a)(x + b)` — **splitting the middle term**

**Rules — splitting the middle term for `x² + px + q`**
- Find two numbers whose **sum is `p`** and whose **product is `q`**.
- If `q > 0`, both numbers have the sign of `p`.
- If `q < 0`, the numbers have opposite signs; the larger in size takes the sign of `p`.

**Worked example (perfect square)**
Factorise `9x² − 30xy + 25y²`.
- `9x² = (3x)²`; `25y² = (5y)²`; middle term `−30xy = −2(3x)(5y)`. ✓ Matches `a² − 2ab + b²`.
- Answer: **`(3x − 5y)²`**

**Worked example (splitting the middle term)**
Factorise `x² − 2x − 15`.
- Need sum `= −2`, product `= −15`.
- Product negative → opposite signs. Pairs for 15: (1,15), (3,5). Difference 2 → use 3 and 5.
- Sum must be −2, so the larger (5) is negative: `+3` and `−5`.
- `x² + 3x − 5x − 15 = x(x + 3) − 5(x + 3)` = **`(x + 3)(x − 5)`**

**Common errors**
- Matching `a² + 2ab + b²` without checking the middle term is truly `2ab`. `9x² + 12xy + 25y²` is **not** a perfect square (`2 × 3 × 5 = 30 ≠ 12`).
- Getting the sign pattern wrong when the constant is negative.
- Reading `a² + b²` as factorisable. Over rationals, **it is not**.

> **🧠 Mnemonic — splitting the middle term**
> **"SUM to the MIDDLE, PRODUCT to the END"**
> SUM of the two numbers = coefficient of `x` (the middle term)
> PRODUCT of the two numbers = the constant (the end term)
> *Why it sticks:* the words point at where in the expression each condition lives, so you never swap them.

> **🧠 Mnemonic — the sign rule when splitting**
> **"PLUS product → SAME signs; MINUS product → OPPOSITE signs, BIG one follows the MIDDLE"**
> *Why it sticks:* three decisions compressed into one sentence, in the order you make them.

### 5.4 Division of algebraic expressions
**Definition.** **Division** of algebraic expressions is the inverse of multiplication: `Dividend ÷ Divisor = Quotient` (with a remainder where the division is not exact).

**Rules**
- **Monomial ÷ Monomial:** divide coefficients, subtract indices: `12x⁵y³ ÷ 4x²y = 3x³y²`.
- **Polynomial ÷ Monomial:** divide **each** term separately.
- **Polynomial ÷ Polynomial:** factorise both and cancel common factors (the Class 8 method), or use long division.
- Cancellation is only valid for **factors**, never for individual terms.

**Worked example**
Divide `(x² + 7x + 12)` by `(x + 4)`.
- Factorise the numerator: need sum 7, product 12 → 3 and 4.
- `x² + 7x + 12 = (x + 3)(x + 4)`
- `(x + 3)(x + 4) ÷ (x + 4) = x + 3` (for `x ≠ −4`).

**Worked example (polynomial ÷ monomial)**
Divide `20x³y² − 15x²y³ + 10xy` by `5xy`.
- `20x³y² ÷ 5xy = 4x²y`
- `−15x²y³ ÷ 5xy = −3xy²`
- `10xy ÷ 5xy = 2`
- Answer: **`4x²y − 3xy² + 2`**

**Common errors**
- Cancelling terms instead of factors: `(x² + 4)/x ≠ x + 4`.
- Dropping the final `+2` because `10xy ÷ 5xy` "looks like nothing". It is **2**.
- Subtracting indices in the wrong direction.

> **🧠 Mnemonic — the one legal cancellation**
> **"CANCEL FACTORS, NEVER TERMS"**
> *Why it sticks:* it is the single rule behind almost every algebra-fraction error in the subject. Say it before every cancellation.

### 5.5 Error analysis in algebra
**Definition.** **Error analysis** is the deliberate practice of identifying, naming and correcting a wrong algebraic step — a skill explicitly listed in the syllabus, and examined by asking students to find the mistake in a worked solution.

**Key facts — the standard error catalogue**

| # | Wrong statement | Correct statement |
|---|---|---|
| 1 | `(a + b)² = a² + b²` | `a² + 2ab + b²` |
| 2 | `(a − b)² = a² − b²` | `a² − 2ab + b²` |
| 3 | `√(a² + b²) = a + b` | No simplification |
| 4 | `3x + 4y = 7xy` | Unlike terms — cannot combine |
| 5 | `2x³ × 3x² = 6x⁶` | `6x⁵` (add indices) |
| 6 | `(x² + 4)/x = x + 4` | `x + 4/x` |
| 7 | `−(a − b) = −a − b` | `−a + b` |
| 8 | `5 − (3x − 2) = 5 − 3x − 2` | `5 − 3x + 2 = 7 − 3x` |
| 9 | `x² = x · 2` | `x² = x · x` |
| 10 | `2^0 = 0` | `2^0 = 1` |

**Rules — how to check your own work**
- **Substitute a number.** Put `a = 2`, `b = 3` into both sides of a suspected identity. If the values differ, the step is wrong.
- **Count the terms.** `(a + b)(c + d)` must give 4 products before simplification.
- **Check the signs** of every term inside a bracket you have just removed.
- **Expand your factorisation** to confirm you get back the original.

**Worked example (find the error)**
A student writes: `(2x − 3)² = 4x² − 9`. Identify and correct the error.
- The student used the **difference-of-squares** identity on a **squared binomial**.
- Test with `x = 1`: LHS `(2 − 3)² = 1`; student's answer `4 − 9 = −5`. Not equal → confirmed wrong.
- Correct: `(2x − 3)² = (2x)² − 2(2x)(3) + 3² = 4x² − 12x + 9`.
- Check with `x = 1`: `4 − 12 + 9 = 1` ✓

**Common errors**
- Correcting the arithmetic but not naming **which** rule was misused — examiners want the name.
- Not verifying the correction numerically.

> **🧠 Mnemonic — the self-check routine**
> **SUBSTITUTE — "When in doubt, PLUG a NUMBER in"**
> S — **S**ubstitute a small number for each variable
> U — **U**se both sides
> B — **B**oth equal? Then the step is probably right
> *Why it sticks:* no identity can survive a counterexample, so a 10-second substitution settles any argument about an algebra step.

---

## Unit 6 — Linear Equations in One Variable

### 6.1 Solving equations with the variable on both sides
**Definition.** A **linear equation in one variable** is an equation of the form `ax + b = 0` with `a ≠ 0`, where the variable occurs to the **first power only**. Its **solution (root)** is the value of the variable making the two sides equal.

**Key facts**
1. A linear equation in one variable has **exactly one** solution.
2. An **equation** is true for particular values; an **identity** is true for all.
3. The two sides are LHS and RHS; transposing a term across `=` **changes its sign**.

**Rules**
- Whatever you do to one side, do to the other (add, subtract, multiply, divide — never divide by 0).
- **Transposition:** move all variable terms to one side, all constants to the other.
- Collect, then divide by the coefficient of the variable.
- **Always verify** by substituting the root back into the original equation.

**Worked example**
Solve `5x − 2(2x − 7) = 2(3x − 1) + 7/2`.
- Expand: `5x − 4x + 14 = 6x − 2 + 7/2`
- Simplify LHS: `x + 14`. Simplify RHS: `6x + (−2 + 3.5) = 6x + 3/2`
- Transpose: `x − 6x = 3/2 − 14`
- `−5x = 3/2 − 28/2 = −25/2`
- `x = (−25/2) ÷ (−5) = 25/10 = 5/2`
- **Check:** LHS `= 5(2.5) − 2(5 − 7) = 12.5 − 2(−2) = 12.5 + 4 = 16.5`. RHS `= 2(7.5 − 1) + 3.5 = 13 + 3.5 = 16.5` ✓

**Common errors**
- Not changing the sign on transposing: `x + 14 = 0` → `x = 14` is wrong; `x = −14`.
- Forgetting to distribute the minus across a whole bracket: `−2(2x − 7) = −4x + 14`, not `−4x − 14`.
- Dividing only one term by the coefficient.
- Skipping the verification step, which costs a mark even when the answer is right.

> **🧠 Mnemonic — the transposition rule**
> **"CROSS the EQUALS, CHANGE the SIGN"**
> *Why it sticks:* a plus becomes a minus and a times becomes a divide, every time you cross the `=`. Four words, no exceptions.

> **🧠 Mnemonic — the solving sequence**
> **B-E-T-C-V — "Big Elephants Take Care of Variables"**
> B — **B**rackets open first
> E — **E**liminate fractions (multiply by the LCM)
> T — **T**ranspose: variables one side, constants the other
> C — **C**ollect like terms and divide by the coefficient
> V — **V**erify by substitution
> *Why it sticks:* five steps in the one order that never jams, and the V at the end is the step students skip and lose marks on.

### 6.2 Equations reducible to linear form
**Definition.** An equation that is **not** linear as written but becomes linear after clearing fractions or cross-multiplying is said to be **reducible to linear form**.

**Rules**
- For `(ax + b) / (cx + d) = p/q`, **cross-multiply:** `q(ax + b) = p(cx + d)`. Valid provided `cx + d ≠ 0`.
- For an equation with several denominators, multiply throughout by the **LCM** of the denominators.
- Always check the root does **not** make any original denominator zero.

**Worked example**
Solve `(3x + 4) / (x − 2) = 7/3`.
- Cross-multiply: `3(3x + 4) = 7(x − 2)`
- `9x + 12 = 7x − 14`
- `9x − 7x = −14 − 12`
- `2x = −26`, so `x = −13`
- **Check denominator:** `x − 2 = −15 ≠ 0` ✓
- **Check equation:** LHS `= (−39 + 4)/(−15) = −35/−15 = 7/3` ✓

**Worked example (LCM method)**
Solve `x/2 − 1/5 = x/3 + 1/4`.
- LCM of 2, 5, 3, 4 = **60**. Multiply every term by 60:
- `30x − 12 = 20x + 15`
- `10x = 27`, so `x = 27/10 = 2.7`

**Common errors**
- Cross-multiplying only one side's numerator.
- Multiplying only some terms by the LCM.
- Accepting a root that makes a denominator zero — it must be **rejected**.

> **🧠 Mnemonic — clearing fractions**
> **"LCM EVERY TERM"**
> *Why it sticks:* EVERY is the operative word — the commonest failure is multiplying the fractions by the LCM and leaving the whole numbers alone.

### 6.3 Word problems — ages, numbers, geometry, money
**Definition.** A **word problem** describes a situation in words; solving it means choosing a variable, translating each sentence into an equation, solving, and interpreting the answer back in the problem's own terms.

**Rules — the translation table**

| English | Algebra |
|---|---|
| "is", "equals", "will be" | `=` |
| "sum of", "more than", "increased by" | `+` |
| "less than", "decreased by", "difference" | `−` (watch the order) |
| "of", "times", "product" | `×` |
| "per", "ratio", "divided by" | `÷` |
| "consecutive integers" | `n, n+1, n+2` |
| "consecutive even/odd" | `n, n+2, n+4` |
| "two-digit number with digits a (tens), b (units)" | `10a + b` |
| "x years hence" | add `x` to each present age |
| "x years ago" | subtract `x` from each present age |
| Perimeter of a rectangle | `2(l + b)` |
| Angles on a straight line | sum `= 180°` |
| Angles of a triangle | sum `= 180°` |

**Worked example (ages)**
Aarti's father is 3 times as old as Aarti. After 12 years he will be twice as old as she is. Find their present ages.
- Let Aarti = `x`; father = `3x`.
- After 12 years: Aarti `= x + 12`, father `= 3x + 12`.
- Condition: `3x + 12 = 2(x + 12)`
- `3x + 12 = 2x + 24`
- `x = 12`
- Aarti is **12**, her father **36**.
- **Check:** in 12 years, 24 and 48 — exactly double ✓

**Worked example (two-digit number)**
The sum of the digits of a two-digit number is 11. Reversing the digits increases the number by 27. Find it.
- Let the units digit be `b` and the tens digit `a`. Number `= 10a + b`; `a + b = 11`, so `b = 11 − a`.
- Reversed number `= 10b + a`.
- Condition: `10b + a = 10a + b + 27`
- `9b − 9a = 27` → `b − a = 3`
- With `a + b = 11`: adding, `2b = 14`, so `b = 7`, `a = 4`.
- The number is **47**. Check: `74 − 47 = 27` ✓

**Worked example (money)**
A sum of ₹500 is made up of ₹10 and ₹20 notes, 35 notes in all. How many of each?
- Let the number of ₹10 notes be `x`; then ₹20 notes `= 35 − x`.
- `10x + 20(35 − x) = 500`
- `10x + 700 − 20x = 500`
- `−10x = −200`, so `x = 20`
- **20 notes of ₹10** and **15 notes of ₹20**. Check: `200 + 300 = 500` ✓

**Common errors**
- Writing "5 less than x" as `5 − x`. It is `x − 5`.
- For a two-digit number, writing `ab` (which means `a × b`) instead of `10a + b`.
- Adding the time gap to only one person's age.
- Leaving the answer as "x = 12" without naming whose age it is — word problems require an interpreted answer with units.

> **🧠 Mnemonic — the word-problem method**
> **R-A-T-S-C — "Read And Then Solve, Check"**
> R — **R**ead twice and underline the quantities
> A — **A**ssign a variable to the *smallest* unknown
> T — **T**ranslate each sentence into one equation
> S — **S**olve
> C — **C**heck against the words, not just the algebra
> *Why it sticks:* the C is the step that catches absurd answers (a negative age, 2.5 notes). Assigning the variable to the smallest unknown keeps every other expression a sum, not a difference.

> **🧠 Mnemonic — place value in digit problems**
> **"TENS times TEN, plus the UNITS"**
> Number `= 10a + b`; reversed `= 10b + a`
> *Why it sticks:* `47 = 10(4) + 7`. Say it with a real number once and the formula is obvious rather than memorised.

---

## Unit 7 — Understanding Quadrilaterals

### 7.1 Polygons and their angle sums
**Definition.** A **polygon** is a simple closed figure bounded by line segments. A **convex** polygon has every interior angle less than 180°; a **regular** polygon is both equilateral and equiangular.

**Key facts — names by number of sides**
| Sides | Name | Interior-angle sum |
|---|---|---|
| 3 | Triangle | 180° |
| 4 | Quadrilateral | 360° |
| 5 | Pentagon | 540° |
| 6 | Hexagon | 720° |
| 7 | Heptagon | 900° |
| 8 | Octagon | 1080° |
| 9 | Nonagon | 1260° |
| 10 | Decagon | 1440° |

**Rules** — for a polygon with `n` sides (`n ≥ 3`):
- **Interior-angle sum** `= (n − 2) × 180°`
- **Exterior-angle sum** `= 360°`, always, for **every** convex polygon
- **Each interior angle of a regular polygon** `= (n − 2) × 180° / n`
- **Each exterior angle of a regular polygon** `= 360° / n`
- **Interior + exterior at the same vertex** `= 180°`
- **Number of diagonals** `= n(n − 3) / 2`
- Number of triangles formed from one vertex `= n − 2`

**Worked example**
Each interior angle of a regular polygon is 156°. How many sides has it, and how many diagonals?
- Exterior angle `= 180° − 156° = 24°`.
- `n = 360° / 24° = 15`. It is a **15-gon**.
- Diagonals `= n(n − 3)/2 = 15 × 12 / 2 = 90`.
- Check the interior sum: `(15 − 2) × 180° = 2340°`; `2340 / 15 = 156°` ✓

**Common errors**
- Using `n × 180°` instead of `(n − 2) × 180°`.
- Thinking the exterior-angle sum grows with `n`. It is **always 360°**.
- Using the exterior-angle formula `360/n` for an **irregular** polygon — it applies only to regular ones.
- Counting each diagonal twice (forgetting the ÷ 2).

> **🧠 Mnemonic — interior-angle sum**
> **"MINUS TWO, TIMES ONE-EIGHTY"**
> `Sum = (n − 2) × 180°`
> *Why it sticks:* the "minus two" is the number of triangles you lose, because drawing all diagonals from one vertex of an `n`-gon gives exactly `n − 2` triangles — and each triangle supplies 180°.

> **🧠 Mnemonic — exterior angles**
> **"WALK the POLYGON, TURN a FULL CIRCLE"**
> Exterior-angle sum = 360°, for any convex polygon
> *Why it sticks:* walk once round the outside of any convex polygon and you end up facing the way you started — one complete turn, 360°, regardless of how many corners you turned.

> **🧠 Mnemonic — polygon names 5 to 10**
> **"PENta, HEXa, HEPTa, OCTa, NONa, DECa — 5, 6, 7, 8, 9, 10"**
> HEX — like a **hex**agonal pencil (6 sides)
> OCT — like an **oct**opus (8 arms)
> DEC — like **Dec**ember, the 10th month of the old Roman calendar
> *Why it sticks:* three real-world anchors (pencil, octopus, December) pin down 6, 8 and 10; the odd numbers fall into place between them.

### 7.2 Properties of parallelogram, rhombus, rectangle, square, trapezium and kite
**Definition.** A **quadrilateral** is a polygon with four sides. The named special quadrilaterals are distinguished by which of their sides, angles and diagonals are equal or parallel.

**Rules — the property table**

| Quadrilateral | Sides | Angles | Diagonals |
|---|---|---|---|
| **Trapezium** | one pair parallel | co-interior angles on each leg sum to 180° | no general property |
| **Isosceles trapezium** | one pair parallel, legs equal | base angles equal | diagonals **equal** |
| **Kite** | two **distinct** pairs of adjacent sides equal | one pair of opposite angles equal | diagonals **perpendicular**; one bisects the other |
| **Parallelogram** | opposite sides parallel **and** equal | opposite angles equal; adjacent angles supplementary | diagonals **bisect each other** |
| **Rhombus** | all four sides equal, opposite parallel | opposite angles equal | diagonals bisect at **90°**; they bisect the angles |
| **Rectangle** | opposite sides equal and parallel | **all 90°** | diagonals **equal** and bisect each other |
| **Square** | all four equal and parallel in pairs | **all 90°** | diagonals **equal**, bisect at **90°**, bisect the angles |

**Key facts — the hierarchy**
1. Every **square** is a rectangle, a rhombus and a parallelogram.
2. Every **rectangle** and every **rhombus** is a parallelogram.
3. Every **parallelogram** is a trapezium (one pair parallel is satisfied).
4. A **kite** is generally **not** a parallelogram.
5. The reverse implications are all false: a rectangle need not be a square.

**Worked example**
In parallelogram ABCD, ∠A = (3x + 20)° and ∠C = (5x − 10)°. Find all four angles.
- Opposite angles of a parallelogram are equal: `3x + 20 = 5x − 10`
- `30 = 2x`, so `x = 15`
- ∠A = `3(15) + 20 = 65°`; ∠C = `5(15) − 10 = 65°` ✓
- Adjacent angles are supplementary: ∠B = `180° − 65° = 115°` = ∠D.
- Angles: **65°, 115°, 65°, 115°**. Sum `= 360°` ✓

**Worked example (rhombus diagonals)**
The diagonals of a rhombus are 16 cm and 12 cm. Find a side.
- Diagonals bisect each other at 90°, so each half-diagonal is 8 cm and 6 cm, meeting at a right angle.
- By Pythagoras: `side² = 8² + 6² = 64 + 36 = 100`.
- Side `= 10 cm`.

**Common errors**
- Assuming the diagonals of a **parallelogram** are equal. Only in a **rectangle** (and square) are they equal.
- Assuming the diagonals of a **rectangle** are perpendicular. Only in a **rhombus** (and square) are they perpendicular.
- Saying "a square is not a rectangle". It is — a rectangle with all sides equal.
- Treating a kite as a parallelogram.

> **🧠 Mnemonic — which quadrilateral has equal diagonals, which has perpendicular diagonals**
> **"RECTANGLE = EQUAL, RHOMBUS = RIGHT ANGLE, SQUARE = BOTH"**
> RECT**angle** → diagonals **E**qual
> R**H**ombus → diagonals meet at **R**ight angles
> SQUARE → both, because a square is both
> *Why it sticks:* the two R-words split neatly — Rectangle takes Equal, Rhombus takes Right angle — and the square, being both shapes at once, inherits both properties.

> **🧠 Mnemonic — the quadrilateral family tree**
> **"SQUARE is the CHILD of TWO PARENTS"**
> Trapezium → Parallelogram → { Rectangle , Rhombus } → Square
> *Why it sticks:* the square sits at the bottom with two parents (rectangle and rhombus), which is exactly why it has every property both of them have. Read the arrows downwards as "is a special kind of".

> **🧠 Mnemonic — parallelogram angles**
> **"OPPOSITES AGREE, NEIGHBOURS make 180"**
> Opposite angles equal
> Adjacent (neighbouring) angles supplementary
> *Why it sticks:* two facts, two relationships, and between them they let you find all four angles from any one.

### 7.3 Exterior-angle results
**Definition.** An **exterior angle** of a polygon is the angle between one side produced and the adjacent side. For a triangle, the **exterior-angle theorem** states that an exterior angle equals the sum of the two interior opposite angles.

**Rules**
- **Triangle:** exterior angle `= sum of the two remote interior angles`.
- **Any convex polygon:** sum of exterior angles (one at each vertex) `= 360°`.
- **Regular `n`-gon:** each exterior angle `= 360° / n`.
- At each vertex: interior angle `+` exterior angle `= 180°` (linear pair).
- A regular polygon's exterior angle must **divide 360° exactly** — so no regular polygon has an exterior angle of 7°, 50° or 25°.

**Worked example**
Can a regular polygon have an exterior angle of 22°?
- If so, `n = 360 / 22 = 16.36…`, not a whole number.
- A polygon cannot have a fractional number of sides.
- **No** — 22° does not divide 360°.

**Worked example (triangle)**
In triangle PQR, side QR is produced to S. ∠PQR = 55° and ∠QPR = 70°. Find ∠PRS.
- By the exterior-angle theorem, ∠PRS `= ∠PQR + ∠QPR = 55° + 70° = 125°`.
- Check: ∠PRQ `= 180° − 125° = 55°`; and `55 + 70 + 55 = 180°` ✓

**Common errors**
- Adding all three interior angles instead of the two **remote** ones.
- Using `360/n` on an irregular polygon.
- Not testing divisibility when asked whether a regular polygon with a given exterior angle exists.

> **🧠 Mnemonic — the exterior-angle theorem for a triangle**
> **"EXTERIOR = the TWO FAR ONES"**
> Exterior angle = sum of the two interior angles **farthest** from it
> *Why it sticks:* "far" rules out the adjacent interior angle, which is the one students wrongly include. The adjacent one is its linear partner, not its sum.

---

## Unit 8 — Practical Geometry / Constructions

### 8.1 Constructing quadrilaterals from given measurements
**Definition.** A **construction** is a drawing made with ruler and compasses only — no measured protractor angles unless the angle itself is given — producing a figure that satisfies stated measurements exactly.

**Key facts — the five standard construction cases**
1. Four sides and one diagonal
2. Three sides and both diagonals
3. Two adjacent sides and three angles
4. Three sides and the two included angles
5. Special quadrilaterals (square, rhombus, rectangle, parallelogram) from fewer data, using their properties

**Rules — the general method**
1. Draw a **rough sketch** first and mark every given measurement on it.
2. Start with a **triangle** that can be fixed from the given data — usually a side with two more lengths, or a side with two angles.
3. Locate the fourth vertex as the **intersection of two arcs** (or an arc and a ray).
4. Join and letter the vertices in **order** (A→B→C→D), going round the figure.
5. Leave all construction arcs visible; they are the evidence of method.

**Worked example**
Construct quadrilateral ABCD with AB = 4.5 cm, BC = 5.5 cm, CD = 4 cm, AD = 6 cm and AC = 7 cm.
1. Rough sketch; note that AC splits ABCD into triangles ABC and ACD.
2. Draw `AC = 7 cm`.
3. **Triangle ABC:** arc of radius 4.5 cm centred at A; arc of radius 5.5 cm centred at C; they meet at **B**.
4. **Triangle ACD:** arc of radius 6 cm centred at A; arc of radius 4 cm centred at C — on the **opposite side** of AC from B; they meet at **D**.
5. Join AB, BC, CD, DA. ABCD is the required quadrilateral.

**Common errors**
- Placing B and D on the **same** side of the diagonal, producing a crossed or wrong figure.
- Erasing the construction arcs — marks are lost for this.
- Lettering the vertices out of cyclic order, so the "quadrilateral" self-intersects.
- Starting without a rough sketch and discovering mid-construction that the data do not fix a triangle.

> **🧠 Mnemonic — the construction routine**
> **S-T-A-J — "Sketch, Triangle, Arcs, Join"**
> S — **S**ketch rough and label every given measure
> T — **T**riangle first: build the half you can fix
> A — **A**rcs from two known vertices to find the fourth
> J — **J**oin in cyclic order, arcs left visible
> *Why it sticks:* every one of the five construction cases reduces to the same four moves; only the choice of starting triangle changes.

### 8.2 Conditions for a unique construction
**Definition.** A quadrilateral is **uniquely determined** (constructible in exactly one way, up to position and reflection) only when **five independent measurements** are given. Four are not enough.

**Key facts**
1. A quadrilateral has **5 degrees of freedom** in shape, so **5** independent measurements are needed.
2. A triangle needs only **3** (SSS, SAS, ASA, RHS).
3. Four sides alone do **not** fix a quadrilateral — the figure can flex, which is why a four-bar linkage moves but a triangle is rigid.
4. A **parallelogram** needs only 3 (two adjacent sides and the included angle); a **rectangle** only 2 (length and breadth); a **rhombus** only 2 (a side and an angle, or the two diagonals); a **square** only 1 (a side). Their defining properties supply the remaining information.
5. Triangle inequality must hold in each sub-triangle, or the arcs will not meet and the construction is **impossible**.

**Rules — valid 5-measurement sets**
- 4 sides + 1 diagonal
- 3 sides + 2 diagonals
- 2 adjacent sides + 3 angles
- 3 sides + 2 included angles
- 4 sides + 1 angle

**Worked example**
Can a quadrilateral be constructed with AB = 3 cm, BC = 4 cm, CD = 5 cm, DA = 6 cm and diagonal AC = 8 cm?
- AC must close triangle ABC with AB and BC.
- Triangle inequality: `AB + BC = 3 + 4 = 7`, which is **less than** AC = 8.
- The two arcs never meet, so triangle ABC does not exist.
- **No** — the construction is impossible.

**Common errors**
- Attempting a construction from four measurements and reporting a "unique" answer.
- Not checking the triangle inequality in each half and wasting time on an impossible figure.
- Forgetting that special quadrilaterals need fewer data, and asking for five measurements for a square.

> **🧠 Mnemonic — how many measurements**
> **"FIVE to FIX a FOUR-sided figure"**
> 5 measurements → unique quadrilateral
> 3 measurements → unique triangle
> *Why it sticks:* alliteration on F, and the number is one more than the number of sides — easy to recall, and it reminds you that 4 sides alone leave the shape floppy.

> **🧠 Mnemonic — when arcs will not meet**
> **"TWO SHORT SIDES can't REACH a LONG DIAGONAL"**
> Triangle inequality: the two sides must sum to **more** than the third
> *Why it sticks:* a picture — two short sticks hinged at a point simply cannot span a gap wider than their total length.

---

## Unit 9 — Mensuration

### 9.1 Area of trapezium, general quadrilateral and polygon
**Definition.** **Area** is the measure of the plane region enclosed by a closed figure, measured in square units (cm², m², etc.).

**Rules — plane areas**
- **Rectangle:** `Area = l × b` (`l` length, `b` breadth)
- **Square:** `Area = a²` (`a` side)
- **Triangle:** `Area = ½ × b × h` (`b` base, `h` perpendicular height)
- **Parallelogram:** `Area = b × h`
- **Trapezium:** `Area = ½ × (a + b) × h`, where `a` and `b` are the **lengths of the two parallel sides** and `h` is the **perpendicular distance** between them
- **Rhombus:** `Area = ½ × d₁ × d₂` (`d₁`, `d₂` the diagonals)
- **General quadrilateral** with diagonal `d` and perpendiculars `h₁`, `h₂` from the other two vertices onto it: `Area = ½ × d × (h₁ + h₂)`
- **Circle:** `Area = πr²`; `Circumference = 2πr`; take `π = 22/7` or 3.14
- **Polygon:** split into triangles and trapeziums, compute each, and add

**Worked example (trapezium)**
A field is a trapezium whose parallel sides are 25 m and 10 m and whose non-parallel sides are both 14 m. The distance between the parallel sides is 13.2 m. Find its area.
- `Area = ½ × (a + b) × h`
- `= ½ × (25 + 10) × 13.2`
- `= ½ × 35 × 13.2`
- `= 17.5 × 13.2`
- `= 231 m²`
(The 14 m legs are not needed — `h` is already given. Watch for such redundant data.)

**Worked example (general quadrilateral)**
A quadrilateral has a diagonal of 24 cm; the perpendiculars to it from the opposite vertices are 8 cm and 13 cm. Find the area.
- `Area = ½ × d × (h₁ + h₂) = ½ × 24 × (8 + 13)`
- `= 12 × 21 = 252 cm²`

**Worked example (polygon by splitting)**
A regular hexagon of side 5 cm is split by two diagonals into a rectangle of 11 cm × 5 cm and two congruent triangles each of base 5 cm and height 3 cm. Find the area.
- Rectangle: `11 × 5 = 55 cm²`
- Two triangles: `2 × (½ × 5 × 3) = 15 cm²`
- Total `= 70 cm²`

**Common errors**
- Using a **slant** side as `h` in the trapezium formula. `h` must be **perpendicular** to the parallel sides.
- Dropping the `½`.
- Adding the non-parallel sides instead of the parallel ones.
- Mixing units — convert everything to one unit **before** multiplying.

> **🧠 Mnemonic — area of a trapezium**
> **"HALF the SUM of the PARALLELS, TIMES the HEIGHT"**
> `Area = ½ × (a + b) × h`
> *Why it sticks:* the formula is just the average of the two parallel sides, `(a+b)/2`, multiplied by the height — i.e. a rectangle of the average width. Say "average width times height" and the ½ can never go missing.

> **🧠 Mnemonic — areas of the four-sided figures**
> **"BASE-HEIGHT for the STRAIGHT, HALF-DIAGONALS for the DIAMOND"**
> Rectangle / parallelogram → `b × h`
> Rhombus / kite → `½ × d₁ × d₂`
> Trapezium → `½ × (a + b) × h`
> Triangle → `½ × b × h`
> *Why it sticks:* the ½ appears exactly when the figure tapers to a point or is measured across its diagonals.

### 9.2 Surface area and volume of cube, cuboid and cylinder
**Definition.** **Total surface area (TSA)** is the sum of the areas of all faces of a solid; **lateral (or curved) surface area (LSA/CSA)** excludes the top and bottom; **volume** is the space the solid occupies, in cubic units.

**Rules — cuboid** (length `l`, breadth `b`, height `h`)
- `LSA = 2h(l + b)`
- `TSA = 2(lb + bh + hl)`
- `Volume = l × b × h`
- `Diagonal = √(l² + b² + h²)`

**Rules — cube** (edge `a`)
- `LSA = 4a²`
- `TSA = 6a²`
- `Volume = a³`
- `Diagonal = a√3`

**Rules — right circular cylinder** (radius `r`, height `h`)
- `CSA = 2πrh`
- `TSA (closed) = 2πr(r + h)` `= 2πrh + 2πr²`
- `TSA (open, one end) = 2πrh + πr²`
- `Volume = πr²h`

**Rules — capacity conversions**
- `1 cm³ = 1 mL`
- `1000 cm³ = 1 L`
- `1 m³ = 1000 L = 1 kL`
- `1 m² = 10,000 cm²`; `1 m³ = 1,000,000 cm³`

**Worked example (cylinder)**
A closed cylindrical water tank has radius 1.4 m and height 2 m. Find (a) its total surface area, (b) its capacity in litres. Take `π = 22/7`.
(a) `TSA = 2πr(r + h) = 2 × (22/7) × 1.4 × (1.4 + 2)`
- `2 × (22/7) × 1.4 = 2 × 22 × 0.2 = 8.8`
- `TSA = 8.8 × 3.4 = 29.92 m²`
(b) `Volume = πr²h = (22/7) × 1.4 × 1.4 × 2`
- `(22/7) × 1.96 = 6.16`; `6.16 × 2 = 12.32 m³`
- `12.32 m³ × 1000 L/m³ = 12,320 L`

**Worked example (cuboid)**
A cuboidal box is 60 cm × 40 cm × 50 cm. How much paper is needed to cover it completely, and what is its volume in litres?
- `TSA = 2(lb + bh + hl) = 2(60×40 + 40×50 + 50×60)`
- `= 2(2400 + 2000 + 3000) = 2 × 7400 = 14,800 cm²`
- `Volume = 60 × 40 × 50 = 120,000 cm³ = 120 L`

**Common errors**
- Using `TSA = 2πrh + πr²` for a **closed** cylinder. A closed cylinder has **two** circular ends: `2πrh + 2πr²`.
- Confusing `6a²` (TSA of a cube) with `4a²` (LSA).
- Cubing a linear conversion wrongly: `1 m³ = 1,000,000 cm³`, not 100 or 10,000.
- Giving volume in cm² or area in cm³ — always check the unit's power matches the quantity.

> **🧠 Mnemonic — cuboid total surface area**
> **"TWO of EACH PAIR"**
> `TSA = 2(lb + bh + hl)`
> *Why it sticks:* a cuboid has three distinct face shapes and two of each — so you compute the three different rectangles, add them, and double.

> **🧠 Mnemonic — cylinder surface areas**
> **"ROLL the LABEL, ADD the LIDS"**
> `CSA = 2πrh` — the label, a rectangle `2πr` wide and `h` tall
> `+ πr²` for each lid: one lid if open, **two** if closed
> *Why it sticks:* picture peeling the paper label off a tin of condensed milk — it unrolls into a rectangle whose width is the circumference. Then count the lids on the actual tin.

> **🧠 Mnemonic — units and dimensions**
> **"LENGTH is ONE, AREA is TWO, VOLUME is THREE"**
> cm → cm² → cm³
> `1 m = 100 cm`; `1 m² = 100² = 10,000 cm²`; `1 m³ = 100³ = 1,000,000 cm³`
> *Why it sticks:* the index on the unit tells you how many times to apply the conversion factor. One dimension, one factor of 100; three dimensions, three factors.

### 9.3 Unit conversion
**Definition.** **Unit conversion** is rewriting a measurement in a different unit of the same kind, by multiplying by a conversion factor equal to 1.

**Rules — length**
- `1 km = 1000 m`; `1 m = 100 cm`; `1 cm = 10 mm`
**Rules — area**
- `1 m² = 10,000 cm²`; `1 hectare = 10,000 m²`; `1 km² = 100 hectares = 1,000,000 m²`
**Rules — volume and capacity**
- `1 m³ = 1,000,000 cm³`; `1 L = 1000 cm³ = 1000 mL`; `1 m³ = 1000 L`
**Rules — mass**
- `1 kg = 1000 g`; `1 quintal = 100 kg`; `1 tonne = 1000 kg = 10 quintals`
**Rules — speed**
- `1 km/h = 5/18 m/s`; `1 m/s = 18/5 km/h = 3.6 km/h`

**Method**
- Convert to a **single common unit before** doing any multiplication, never after.
- To go from a larger unit to a smaller, **multiply**; smaller to larger, **divide**.

**Worked example**
A rectangular plot is 1.5 km long and 400 m wide. Find its area in hectares.
- Convert length: `1.5 km = 1500 m`.
- `Area = 1500 × 400 = 600,000 m²`.
- `1 hectare = 10,000 m²`, so area `= 600,000 / 10,000 = 60 hectares`.

**Worked example (speed)**
Convert 72 km/h to m/s.
- `72 × 5/18 = 360/18 = 20 m/s`.

**Common errors**
- Converting after multiplying, so the conversion factor is applied to the wrong power.
- Using `1 m² = 100 cm²`. It is **10,000**.
- Multiplying when you should divide. Ask: should the number get **bigger** or **smaller**? A metre count is always larger than the kilometre count.

> **🧠 Mnemonic — direction of conversion**
> **"BIG to SMALL, MULTIPLY; SMALL to BIG, DIVIDE"**
> km → m: multiply by 1000 (more metres than kilometres)
> g → kg: divide by 1000
> *Why it sticks:* a smaller unit needs a bigger number to measure the same thing. Sanity-check every conversion against that one sentence.

> **🧠 Mnemonic — km/h to m/s**
> **"FIVE over EIGHTEEN going DOWN, EIGHTEEN over FIVE coming UP"**
> km/h → m/s: × 5/18
> m/s → km/h: × 18/5
> *Why it sticks:* `5/18` comes from `1000/3600`. m/s is the "smaller-sounding" number for the same speed, so the fraction less than 1 goes that way.

---

## Unit 10 — Comparing Quantities

### 10.1 Ratio and percentage
**Definition.** A **ratio** `a : b` compares two quantities of the same kind by division. A **percentage** is a ratio with second term 100: `x% = x/100`.

**Key facts**
1. A ratio has **no units**; the two quantities must be in the **same** unit first.
2. `a : b` is not the same as `b : a`.
3. Common conversions: `½ = 50%`, `¼ = 25%`, `⅕ = 20%`, `⅛ = 12.5%`, `⅓ = 33⅓%`, `⅔ = 66⅔%`, `3/8 = 37.5%`.
4. To divide a quantity `Q` in the ratio `a : b : c`, the shares are `Q × a/(a+b+c)`, and so on.

**Rules**
- `Percentage = (Part / Whole) × 100`
- `Part = Whole × Percentage / 100`
- `Percentage increase = (Increase / Original value) × 100`
- `Percentage decrease = (Decrease / Original value) × 100`
- The **original** value is always the denominator — never the new value.

**Worked example**
A sum of ₹3,600 is divided among A, B and C in the ratio 2 : 3 : 7. Find each share, and what percentage of the whole C receives.
- Total parts `= 2 + 3 + 7 = 12`.
- One part `= 3600 / 12 = ₹300`.
- A `= 2 × 300 = ₹600`; B `= 3 × 300 = ₹900`; C `= 7 × 300 = ₹2100`.
- Check: `600 + 900 + 2100 = ₹3600` ✓
- C's percentage `= (2100 / 3600) × 100 = 58⅓%`.

**Worked example (percentage change)**
The price of rice rises from ₹40 to ₹46 per kg. Find the percentage increase.
- Increase `= 46 − 40 = ₹6`.
- `% increase = (6 / 40) × 100 = 15%`.

**Common errors**
- Dividing by the **new** value when computing percentage change. The denominator is the **original**.
- Comparing quantities in different units: `50 cm : 2 m` is `50 : 200 = 1 : 4`, not `25 : 1`.
- Thinking a 20% rise followed by a 20% fall returns the original. It does not: `100 → 120 → 96`.

> **🧠 Mnemonic — percentage change**
> **"CHANGE over ORIGINAL, times HUNDRED"**
> `% change = (change / original) × 100`
> *Why it sticks:* ORIGINAL is the whole point — put the word in the formula and you cannot reach for the new value instead.

> **🧠 Mnemonic — common fraction-percentage pairs**
> **"HALF-50, QUARTER-25, FIFTH-20, EIGHTH-12½"**
> *Why it sticks:* each pair halves as you go: 50, 25, 12½ — and 20 slots in between 25 and 12½ as the fifth. Knowing these four by sight saves a minute on every percentage question.

### 10.2 Discount, profit and loss, tax
**Definition.** **Cost price (CP)** is what the seller paid; **selling price (SP)** is what the buyer paid; **marked price (MP)** is the labelled price; **discount** is a reduction on MP; **profit** is `SP − CP` when positive, **loss** when negative.

**Rules**
- `Profit = SP − CP` (if `SP > CP`); `Loss = CP − SP` (if `CP > SP`)
- `Profit% = (Profit / CP) × 100` — **always on CP**
- `Loss% = (Loss / CP) × 100` — **always on CP**
- `SP = CP × (100 + Profit%) / 100`
- `CP = SP × 100 / (100 + Profit%)`
- `Discount = MP − SP`
- `Discount% = (Discount / MP) × 100` — **always on MP**
- `SP = MP × (100 − Discount%) / 100`
- **GST / sales tax** is charged **on the selling price**: `Final price = SP × (100 + GST%) / 100`
- `Overheads` (transport, repair) are **added to CP**.

**Worked example**
A shopkeeper marks a bicycle at ₹8,000, allows 15% discount, and the customer pays 12% GST on the discounted price. Find the amount paid. If the shopkeeper had bought it for ₹5,500 and spent ₹300 on assembly, find the profit percentage.
- Discount `= 15% of 8000 = ₹1200`. So `SP = 8000 − 1200 = ₹6800`.
- GST `= 12% of 6800 = ₹816`. Amount paid `= 6800 + 816 = ₹7,616`.
- Shopkeeper's `CP = 5500 + 300 = ₹5,800` (overheads added).
- Profit `= 6800 − 5800 = ₹1,000` (GST is collected for the government, not profit).
- `Profit% = (1000 / 5800) × 100 = 17.24%` (2 d.p.).

**Common errors**
- Computing profit% on **SP** instead of CP.
- Computing discount% on **SP** instead of MP.
- Forgetting to add overheads to CP.
- Counting GST as the seller's profit.
- Adding two successive discounts (20% then 10% ≠ 30%): `100 → 80 → 72`, a net 28%.

> **🧠 Mnemonic — which base for which percentage**
> **"PROFIT on COST, DISCOUNT on MARK, TAX on SALE"**
> Profit% / Loss% → base is **CP**
> Discount% → base is **MP**
> GST% → base is **SP**
> *Why it sticks:* three percentages, three different bases — and mixing them up is the single biggest source of lost marks in this unit. The rhyme pairs each percentage with its own letter: P–C, D–M, T–S.

> **🧠 Mnemonic — successive percentages never just add**
> **"SUCCESSIVE is not ADDITIVE"**
> Two 10% discounts = 19% total, not 20%
> *Why it sticks:* the second percentage acts on an already-reduced amount, so you always get less than the sum. Compute step by step.

### 10.3 Simple and compound interest
**Definition.** **Simple interest** is interest on the original principal only. **Compound interest** is interest on the principal **plus** accumulated interest — interest on interest.

**Rules — simple interest**
- `SI = (P × R × T) / 100`
  - `P` = principal (₹), `R` = rate per annum (%), `T` = time (years)
- `Amount A = P + SI`

**Rules — compound interest**
- `A = P × (1 + R/100)^n` where `n` is the number of **compounding periods**
- `CI = A − P`
- **Compounded annually:** `n = T` years, rate `R`
- **Compounded half-yearly:** `n = 2T`, rate `R/2`
- **Compounded quarterly:** `n = 4T`, rate `R/4`
- **Different rates each year:** `A = P(1 + R₁/100)(1 + R₂/100)…`
- For the same P, R, T with `T > 1`: **CI > SI**, always. For `T = 1` compounded annually, `CI = SI`.

**Worked example (compound interest, annual)**
Find the compound interest on ₹12,500 at 8% per annum for 2 years, compounded annually.
- `A = 12500 × (1 + 8/100)²`
- `= 12500 × (1.08)²`
- `(1.08)² = 1.1664`
- `A = 12500 × 1.1664 = ₹14,580`
- `CI = 14580 − 12500 = ₹2,080`
- Compare: `SI = (12500 × 8 × 2)/100 = ₹2,000`. CI exceeds SI by ₹80 — which is precisely 8% of the first year's ₹1,000 interest. ✓

**Worked example (half-yearly)**
Find the amount on ₹8,000 at 10% p.a. for 1½ years, compounded half-yearly.
- Half-yearly: rate `= 10/2 = 5%`; periods `n = 2 × 1.5 = 3`.
- `A = 8000 × (1.05)³`
- `(1.05)³ = 1.157625`
- `A = 8000 × 1.157625 = ₹9,261`
- `CI = 9261 − 8000 = ₹1,261`

**Common errors**
- Using `T` instead of `2T` when compounding half-yearly, or forgetting to halve the rate. **Both** must change.
- Computing `P × (1 + R/100) × n` instead of raising to the power `n`.
- Forgetting to subtract P to get CI, and reporting the amount as the interest.
- Dividing by 100 twice.

> **🧠 Mnemonic — the compound interest formula**
> **"P times ONE-PLUS-RATE, to the POWER of the PERIODS"**
> `A = P(1 + R/100)^n`
> `CI = A − P`
> *Why it sticks:* three parts in the order you type them, and the final `− P` is given its own line because forgetting it is the single commonest slip.

> **🧠 Mnemonic — half-yearly and quarterly compounding**
> **"HALVE the RATE, DOUBLE the TIME; QUARTER the RATE, FOUR-TIMES the TIME"**
> Half-yearly: `R/2`, `n = 2T`
> Quarterly: `R/4`, `n = 4T`
> *Why it sticks:* the two changes always come as a **pair**. Saying it as one sentence stops you making only one of the two adjustments.

### 10.4 Growth and depreciation
**Definition.** **Growth (appreciation)** is an increase at a constant percentage per period; **depreciation** is a decrease at a constant percentage per period. Both use the compound-interest machinery.

**Rules**
- **Growth:** `Final value = P × (1 + R/100)^n`
- **Depreciation:** `Final value = P × (1 − R/100)^n`
- **Population growth:** `Population after n years = P(1 + R/100)^n`
- **Population n years ago:** `P ÷ (1 + R/100)^n`
- **Bacterial / cell growth** with a fixed doubling interval: `N = N₀ × 2^(t/d)`, `d` the doubling time
- Depreciation is typically applied to machinery, vehicles and electronics; appreciation to land, population and investments.

**Worked example (depreciation)**
A machine costs ₹2,50,000 and depreciates at 10% per annum. Find its value after 3 years.
- `V = 250000 × (1 − 10/100)³ = 250000 × (0.9)³`
- `(0.9)³ = 0.729`
- `V = 250000 × 0.729 = ₹1,82,250`

**Worked example (population, backwards)**
A town's population is 54,000 now and grows at 5% p.a. What was it 2 years ago?
- `54000 = P × (1.05)²`
- `(1.05)² = 1.1025`
- `P = 54000 / 1.1025 = 48,979.6…`
- About **48,980** people.

**Worked example (bacteria)**
A bacterial count of 5,06,000 grows at 2.5% per hour. Find the count after 2 hours.
- `N = 506000 × (1.025)² = 506000 × 1.050625`
- `= 5,31,616.25`, i.e. about **5,31,616** bacteria.

**Common errors**
- Using `(1 + R/100)` for depreciation. Depreciation uses `(1 − R/100)`.
- Multiplying when working **backwards** in time. Going back divides.
- Rounding a population or bacterial count to a decimal — report a whole number.

> **🧠 Mnemonic — growth vs depreciation**
> **"UP is PLUS, DOWN is MINUS, both to the POWER n"**
> Growth: `P(1 + R/100)^n`
> Depreciation: `P(1 − R/100)^n`
> *Why it sticks:* one formula, one sign change. The only decision is whether the quantity is rising or falling — everything else is identical to compound interest.

> **🧠 Mnemonic — forwards and backwards in time**
> **"FORWARD MULTIPLY, BACKWARD DIVIDE"**
> *Why it sticks:* a past population must be **smaller** than today's, so dividing is the only move that can give you a smaller number.

---

## Unit 11 — Direct and Inverse Proportions

### 11.1 Recognising direct and inverse variation
**Definition.** Two quantities `x` and `y` are in **direct proportion** if `y/x` is constant — one increases as the other increases. They are in **inverse proportion** if `xy` is constant — one increases as the other decreases.

**Rules**
- **Direct:** `x/y = k`, or equivalently `x₁/y₁ = x₂/y₂`. Graph: a **straight line through the origin**.
- **Inverse:** `xy = k`, or `x₁y₁ = x₂y₂`. Graph: a **hyperbola** (a curve), never touching either axis.
- Test: double `x`. If `y` doubles → direct. If `y` halves → inverse. If neither → not a simple proportion.

**Key facts — classic pairs**

| Direct proportion | Inverse proportion |
|---|---|
| Number of articles ↔ total cost | Number of workers ↔ days to finish |
| Distance ↔ time (speed fixed) | Speed ↔ time (distance fixed) |
| Weight ↔ price | Number of eaters ↔ days provisions last |
| Map distance ↔ actual distance | Pipe diameter ↔ time to fill a tank |
| Principal ↔ simple interest | Number of machines ↔ production time |

**Worked example**
A car travelling at 60 km/h covers a journey in 5 hours. How long at 75 km/h?
- Speed and time, for a fixed distance, are in **inverse** proportion.
- `x₁y₁ = x₂y₂` → `60 × 5 = 75 × y₂`
- `300 = 75 y₂`, so `y₂ = 4 hours`.
- Sanity check: faster speed, shorter time ✓

**Common errors**
- Applying the direct rule to an inverse situation. **Always ask first:** as one goes up, does the other go up or down?
- Writing `x₁/y₁ = y₂/x₂` — a scrambled version of neither rule.
- Assuming every pair of quantities is in some proportion. Age and height are not.

> **🧠 Mnemonic — which rule to use**
> **"DIRECT: DIVIDE and it's DONE. INVERSE: MULTIPLY and MATCH."**
> Direct → `x₁/y₁ = x₂/y₂` (the **quotient** stays constant)
> Inverse → `x₁y₁ = x₂y₂` (the **product** stays constant)
> *Why it sticks:* D for Direct, D for Divide; the odd one out, Inverse, gets the multiplication. Two letters settle the whole unit.

> **🧠 Mnemonic — spotting inverse proportion in words**
> **"MORE WORKERS, FEWER DAYS"**
> *Why it sticks:* the archetypal inverse pair. Whenever a word problem has a quantity whose increase makes another quantity shrink, reach for `x₁y₁ = x₂y₂`.

### 11.2 Solving proportion problems
**Definition.** A **proportion problem** gives three of four related values and asks for the fourth — solved by the **unitary method** or by the direct/inverse equation.

**Rules — unitary method**
1. Find the value for **one** unit (divide).
2. Multiply up to the required number of units.

**Rules — scale and map problems**
- A scale `1 : n` means 1 unit on the map represents `n` units on the ground.
- `Actual distance = map distance × n`.

**Worked example (unitary method, direct)**
If 18 pens cost ₹243, what do 25 pens cost?
- Cost of 1 pen `= 243 / 18 = ₹13.50`.
- Cost of 25 pens `= 25 × 13.50 = ₹337.50`.
Or by proportion: `18/243 = 25/x` → `x = (243 × 25)/18 = 6075/18 = ₹337.50` ✓

**Worked example (inverse)**
A fort has provisions for 1,200 soldiers for 28 days. If 300 more soldiers arrive on day 0, how long will the provisions last?
- Soldiers and days are **inversely** proportional.
- `1200 × 28 = 1500 × d`
- `33600 = 1500 d`, so `d = 22.4 days`.
- Sanity check: more soldiers, fewer days ✓

**Worked example (scale)**
On a map of scale 1 : 50,000, two settlements are 7.2 cm apart. Find the actual distance in km.
- Actual `= 7.2 × 50,000 = 3,60,000 cm`
- `= 3600 m = 3.6 km`.

**Common errors**
- In the unitary method, multiplying when you should divide at step 1.
- Adding the extra 300 soldiers to the **days** instead of the soldiers.
- Scale errors: forgetting to convert cm to km at the end.

> **🧠 Mnemonic — the unitary method**
> **"ONE first, then MANY"**
> Step 1: find the value for **one** unit → divide
> Step 2: scale up to the number asked → multiply
> *Why it sticks:* two steps, two operations, in the only order that works. The word ONE is also a reminder that step 1 always divides.

### 11.3 Time–work and time–distance applications
**Definition.** **Time–work** problems use the idea that work done per unit time is a **rate**; **time–distance** problems use `Distance = Speed × Time`.

**Rules — time and work**
- If A alone finishes a job in `a` days, A's one-day work `= 1/a`.
- Working together: `1/a + 1/b = 1/t`, so `t = ab/(a + b)` for two workers.
- `Work = Rate × Time`; `Men × Days = constant` for a fixed job.
- **Combined formula:** `(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂` — M men, D days, H hours per day, W work.

**Rules — time, speed and distance**
- `Distance = Speed × Time`; `Speed = Distance / Time`; `Time = Distance / Speed`
- `Average speed = Total distance / Total time` — **not** the average of the speeds
- For equal distances at speeds `u` and `v`: `Average speed = 2uv/(u + v)` (the harmonic mean)
- `1 km/h = 5/18 m/s`

**Worked example (time and work)**
A can build a wall in 12 days and B in 18 days. How long together?
- A's one-day work `= 1/12`; B's `= 1/18`.
- Together `= 1/12 + 1/18 = 3/36 + 2/36 = 5/36` per day.
- Time `= 36/5 = 7.2 days` (7 days and about 5 hours).
- Shortcut check: `ab/(a+b) = (12 × 18)/30 = 216/30 = 7.2` ✓

**Worked example (combined formula)**
If 15 workers, working 8 hours a day, build a road in 20 days, how many days will 24 workers working 10 hours a day take?
- `(15 × 20 × 8) = (24 × D × 10)`
- `2400 = 240 D`, so `D = 10 days`.

**Worked example (average speed)**
A boat goes 30 km downstream at 15 km/h and returns at 10 km/h. Find the average speed for the whole trip.
- Time down `= 30/15 = 2 h`; time up `= 30/10 = 3 h`.
- Total distance `= 60 km`; total time `= 5 h`.
- `Average speed = 60/5 = 12 km/h`.
- Note: the average of 15 and 10 is 12.5 — **not** the answer. Harmonic mean `2(15)(10)/25 = 300/25 = 12` ✓

**Common errors**
- Adding the two workers' **times** instead of their **rates**: `12 + 18 = 30 days` is badly wrong — together they must be **faster** than either alone.
- Averaging speeds arithmetically for equal distances.
- Mixing km/h and m/s in one calculation.
- Forgetting the "hours per day" factor in the combined formula.

> **🧠 Mnemonic — working together**
> **"ADD the RATES, not the TIMES"**
> `1/a + 1/b = 1/t`
> *Why it sticks:* two people working together must finish **sooner** than either alone — so any method that makes the time bigger is instantly wrong. Rates add; times do not.

> **🧠 Mnemonic — the combined work formula**
> **M-D-H over W — "Men, Days, Hours over Work"**
> `(M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂`
> *Why it sticks:* three factors on top in the order a timetable lists them (how many people, for how many days, how many hours each day), divided by how much got done.

> **🧠 Mnemonic — average speed**
> **"TOTAL over TOTAL"**
> `Average speed = total distance / total time`
> *Why it sticks:* four words, and it rules out averaging the two speeds — which is the error in nearly every wrong answer to this type of question.

---

## Unit 12 — Data Handling

### 12.1 Grouped data
**Definition.** **Grouped data** is raw data organised into **class intervals**, used when the number of observations or the range is too large for an individual tally.

**Key facts**
1. **Class interval:** a range such as 10–20.
2. **Class limits:** the smallest and largest values of a class (10 and 20).
3. **Class size (width):** upper limit − lower limit (= 10).
4. **Class mark (mid-value):** `(upper limit + lower limit) / 2` = 15.
5. **Range:** largest observation − smallest observation.
6. **Inclusive form** (10–19, 20–29): limits belong to the class; gaps exist between classes.
7. **Exclusive form** (10–20, 20–30): the upper limit belongs to the **next** class. A value of exactly 20 goes in 20–30.
8. 5 to 10 classes is usually the practical range.

**Rules**
- `Class mark = (Lower limit + Upper limit) / 2`
- `Class size = Upper limit − Lower limit`
- To convert inclusive to exclusive, subtract/add half the gap: 10–19 and 20–29 become 9.5–19.5 and 19.5–29.5.
- `Number of classes ≈ Range / Class size`

**Worked example**
Marks of 30 students range from 12 to 97. Choose suitable class intervals of size 10 and give the class mark of the third class.
- Range `= 97 − 12 = 85`.
- With class size 10, start at 10: classes 10–20, 20–30, 30–40, …, 90–100. That is 9 classes.
- Third class `= 30–40`; class mark `= (30 + 40)/2 = 35`.

**Common errors**
- Placing a boundary value in both adjoining classes, so the total frequency exceeds the number of observations.
- Treating inclusive classes as if they had no gaps when drawing a histogram — they must be converted to exclusive form first.
- Computing the class mark as the difference instead of the mean of the limits.

> **🧠 Mnemonic — the exclusive-form boundary rule**
> **"UPPER goes UPSTAIRS"**
> In 10–20 and 20–30, a value of exactly 20 belongs to **20–30**, the class above
> *Why it sticks:* it fixes the one decision that otherwise double-counts an observation, and the alliteration makes it stay.

> **🧠 Mnemonic — the grouped-data vocabulary**
> **L-U-S-M — "Limits, Upper, Size, Mark"**
> L — **L**ower limit
> U — **U**pper limit
> S — **S**ize = U − L
> M — **M**ark = (U + L) / 2
> *Why it sticks:* the last two are the two you compute, and they differ only in minus-versus-plus-and-halve. Size subtracts; Mark averages.

### 12.2 Frequency distribution
**Definition.** A **frequency distribution** is a table showing each class interval against its **frequency** — the number of observations falling in that class.

**Key facts**
1. **Tally marks** are recorded in groups of five (four strokes crossed by a fifth).
2. The **sum of all frequencies** equals the total number of observations, `Σf = N`.
3. **Cumulative frequency** of a class is the running total up to and including that class; the last cumulative frequency equals `N`.
4. The class with the greatest frequency is the **modal class**.

**Rules**
- `Σf = N` — the compulsory check on every frequency table.
- Columns in order: Class interval | Tally | Frequency | Cumulative frequency.
- For **ungrouped** data: `Mean = Σx / n`; **Median** = middle value after arranging in order (mean of the two middle values if `n` is even); **Mode** = most frequent value.

**Worked example**
Build a frequency distribution for these 20 test scores, class size 10 starting at 20:
`34, 45, 22, 51, 38, 67, 44, 29, 56, 48, 33, 71, 42, 39, 58, 27, 46, 63, 52, 41`
| Class | Tally | Frequency | Cumulative |
|---|---|---|---|
| 20–30 | ||| | 3 | 3 |
| 30–40 | |||| | 4 | 7 |
| 40–50 | |||| | | 6 | 13 |
| 50–60 | |||| | 4 | 17 |
| 60–70 | || | 2 | 19 |
| 70–80 | | | 1 | 20 |
- `Σf = 3 + 4 + 6 + 4 + 2 + 1 = 20 = N` ✓
- Modal class: **40–50** (frequency 6).
- Median position: the 10th and 11th values; both lie in 40–50, so the median class is 40–50.

**Common errors**
- Not checking `Σf = N`, so a lost or double-counted observation goes unnoticed.
- Taking the **frequency** (6) as the mode rather than naming the modal **class** (40–50).
- Forgetting that cumulative frequency never decreases.

> **🧠 Mnemonic — mean, median, mode**
> **"MEAN is the AVERAGE, MEDIAN is the MIDDLE, MODE is the MOST"**
> MEAN — add and divide
> MEDIAN — arrange in order, take the middle
> MODE — the value appearing **most** often
> *Why it sticks:* each name shares its first sound with its own definition — Median/Middle, Mode/Most. Only the Mean needs the word "average" attached.

> **🧠 Mnemonic — the table check**
> **"SIGMA f equals N"**
> `Σf = N`
> *Why it sticks:* one line, applied to every frequency table you ever build. If it fails, something is miscounted — find it before going further.

### 12.3 Histogram
**Definition.** A **histogram** is a bar graph for **continuous grouped data** in which class intervals are shown on the x-axis and frequencies as the heights of **adjacent bars with no gaps**.

**Key facts**
1. Bars touch — the data are continuous.
2. A **bar graph** (for discrete categories) has gaps; a **histogram** does not. This is the examiner's favourite distinction.
3. Inclusive classes must be converted to **exclusive** form before drawing.
4. If the x-axis does not start at zero, show a **kink (zigzag)** near the origin.
5. A **frequency polygon** joins the **midpoints of the tops** of the bars.

**Rules**
- x-axis: class intervals (continuous scale); y-axis: frequency.
- With **equal** class sizes, the bar **height** is the frequency.
- With **unequal** class sizes, the bar **area** must be proportional to the frequency, so plot `frequency density = frequency / class width`.
- Label both axes with quantity and scale.

**Worked example**
Draw a histogram for: 0–10 → 4; 10–20 → 9; 20–30 → 12; 30–40 → 7; 40–50 → 3.
- Class sizes are all 10 (equal), so heights are 4, 9, 12, 7, 3.
- x-axis: 0 to 50, scale 1 cm = 10 units. y-axis: 0 to 12, scale 1 cm = 2 units.
- Draw five adjacent bars of those heights, no gaps.
- The tallest bar, 20–30, is the **modal class**.
- Join midpoints (5,4), (15,9), (25,12), (35,7), (45,3) for the frequency polygon, closing to (−5, 0) and (55, 0).

**Common errors**
- Leaving gaps between the bars — that makes it a bar graph, not a histogram.
- Plotting class **marks** as labels in the middle of bars when the question wants interval boundaries at the bar edges.
- With unequal classes, plotting raw frequency as the height. Use frequency **density**.
- Omitting axis labels and scale, which always loses a mark.

> **🧠 Mnemonic — histogram vs bar graph**
> **"HISTOGRAM HUGS, BAR GRAPH BREAKS"**
> HISTOGRAM — bars touch (continuous data)
> BAR GRAPH — gaps between bars (discrete categories)
> *Why it sticks:* both alliterate on their own initial — H for Hugs, B for Breaks — so you cannot swap them.

### 12.4 Pie chart
**Definition.** A **pie chart (circle graph)** shows how a whole is divided among categories, each category occupying a **sector** whose central angle is proportional to its share.

**Rules**
- `Central angle = (Value of the component / Total value) × 360°`
- `Percentage of the whole = (Central angle / 360°) × 100`
- All central angles must sum to **360°** — the compulsory check.
- `1% of the whole = 3.6°`.
- Draw with a protractor, starting from a fixed radius and going one way round; label every sector.

**Worked example**
A family's monthly expenditure of ₹24,000 is: food ₹8,000; rent ₹6,000; education ₹4,000; transport ₹3,000; savings ₹3,000. Draw the pie chart angles.
- Food: `(8000/24000) × 360 = (1/3) × 360 = 120°`
- Rent: `(6000/24000) × 360 = (1/4) × 360 = 90°`
- Education: `(4000/24000) × 360 = (1/6) × 360 = 60°`
- Transport: `(3000/24000) × 360 = (1/8) × 360 = 45°`
- Savings: `45°`
- **Check:** `120 + 90 + 60 + 45 + 45 = 360°` ✓

**Reverse worked example**
In a pie chart of 900 students, the sector for "cycling to school" measures 72°. How many students cycle?
- Students `= (72/360) × 900 = 0.2 × 900 = 180`.

**Common errors**
- Using 100 instead of 360 in the formula — that gives a percentage, not an angle.
- Not checking that the angles sum to 360°.
- Drawing sectors by eye rather than with a protractor.

> **🧠 Mnemonic — pie-chart angle**
> **"PART over WHOLE, times 360"**
> `Angle = (part / whole) × 360°`
> *Why it sticks:* identical in shape to the percentage formula, with 360 in place of 100 — because a full circle, not a hundred, is the whole here.

### 12.5 Probability of simple events
**Definition.** The **probability** of an event `E` in a situation with equally likely outcomes is `P(E) = (number of favourable outcomes) / (total number of possible outcomes)`.

**Key facts**
1. `0 ≤ P(E) ≤ 1`, always.
2. `P(E) = 0` means the event is **impossible**; `P(E) = 1` means it is **certain**.
3. `P(E) + P(not E) = 1`, so `P(not E) = 1 − P(E)`.
4. The **sum of the probabilities of all elementary outcomes** is 1.
5. Coin: 2 outcomes. Die: 6 outcomes. Two coins: 4 outcomes (HH, HT, TH, TT). Two dice: 36 outcomes. A standard pack: 52 cards, 4 suits of 13, 26 red and 26 black, 12 face cards.
6. Probability may be written as a fraction, a decimal or a percentage — never as a number above 1.

**Rules**
- `P(E) = n(E) / n(S)` where `n(S)` is the total number of equally likely outcomes.
- List the **sample space** before counting, for anything more complicated than one die.

**Worked example**
A bag has 5 red, 8 blue and 7 green marbles. One is drawn at random. Find (a) P(blue), (b) P(not green), (c) P(yellow).
- Total `= 5 + 8 + 7 = 20`.
(a) `P(blue) = 8/20 = 2/5 = 0.4`
(b) `P(green) = 7/20`, so `P(not green) = 1 − 7/20 = 13/20 = 0.65`
  — check directly: non-green marbles `= 5 + 8 = 13`, so `13/20` ✓
(c) There are no yellow marbles: `P(yellow) = 0/20 = 0` — impossible.

**Worked example (two coins)**
Two coins are tossed together. Find the probability of exactly one head.
- Sample space: HH, HT, TH, TT → `n(S) = 4`.
- Favourable (exactly one head): HT, TH → `n(E) = 2`.
- `P = 2/4 = 1/2`.
(Note: "exactly one head" is **not** 1/3 — HT and TH are distinct outcomes.)

**Common errors**
- Writing a probability greater than 1, or as a ratio like `8 : 20` instead of a fraction.
- Treating HT and TH as a single outcome, giving 3 outcomes instead of 4 for two coins.
- Using 52 as the denominator after a card has already been removed without replacement.
- Confusing `P(not E)` with `−P(E)`.

> **🧠 Mnemonic — the probability formula**
> **"FAVOURABLE over TOTAL"**
> `P(E) = favourable outcomes / total outcomes`
> *Why it sticks:* three words. And since favourable can never exceed total, it also encodes `P ≤ 1`.

> **🧠 Mnemonic — the complement rule**
> **"ONE MINUS"**
> `P(not E) = 1 − P(E)`
> *Why it sticks:* when "at least one" or "not" appears in the question, the complement is almost always the quicker route — count what you *don't* want and subtract.

---

## Unit 13 — Introduction to Graphs

### 13.1 Linear graphs
**Definition.** A **linear graph** is a graph whose points lie on a single straight line. A point is written as an **ordered pair** `(x, y)`, where `x` is the **abscissa** (horizontal) and `y` the **ordinate** (vertical).

**Key facts**
1. The two axes meet at the **origin**, `(0, 0)`.
2. The x-axis is horizontal; the y-axis vertical. They divide the plane into four **quadrants**.
3. Signs by quadrant: I `(+, +)`, II `(−, +)`, III `(−, −)`, IV `(+, −)`.
4. Any point on the x-axis has `y = 0`; any point on the y-axis has `x = 0`.
5. `(3, 5)` and `(5, 3)` are **different** points — order matters.
6. `y = mx` passes through the origin; `y = c` is a horizontal line; `x = k` is a vertical line.

**Rules**
- To plot `(a, b)`: move `a` units along the x-axis from the origin, then `b` units parallel to the y-axis.
- Two points determine a line; plot a **third** as a check.
- A relation gives a straight line through the origin exactly when it is of the form `y = mx` — i.e. when `x` and `y` are in **direct proportion**.

**Worked example**
Draw the graph of `y = 2x + 1` for `x = 0, 1, 2, 3` and use it to find `y` when `x = 2.5`.
| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| y | 1 | 3 | 5 | 7 |
- Plot `(0,1)`, `(1,3)`, `(2,5)`, `(3,7)`; they lie on a straight line.
- At `x = 2.5`, read up to the line and across: `y = 6`.
- Check algebraically: `2(2.5) + 1 = 6` ✓

**Common errors**
- Reversing the coordinates and plotting `(5, 3)` for `(3, 5)`.
- Joining the points with a freehand curve instead of a ruled straight line.
- Choosing an inconsistent scale on an axis, which bends the "line".
- Not labelling the axes or stating the scale.

> **🧠 Mnemonic — the order of coordinates**
> **"ALONG the CORRIDOR, then UP the STAIRS"**
> First the x-value (horizontal), then the y-value (vertical)
> *Why it sticks:* you cannot climb the stairs before walking down the corridor — so x always comes first. Alphabetical order (x before y) is the same reminder.

> **🧠 Mnemonic — quadrant signs**
> **"ALL, SOME, TANGENT, COSINE" is for later — at Class 8 use: "I (+,+), II (−,+), III (−,−), IV (+,−)"**
> **"The X turns NEGATIVE at II and stays till III; the Y turns NEGATIVE at III and stays till IV."**
> *Why it sticks:* go anticlockwise from quadrant I and each sign flips exactly once — x flips entering II, y flips entering III, x flips back entering IV.

### 13.2 Reading and plotting graphs
**Definition.** **Reading** a graph is extracting a value of one variable for a given value of the other; **plotting** is constructing the graph from a table of values.

**Rules — plotting**
1. Choose a scale that uses most of the graph paper and is easy to subdivide (1 cm = 1, 2, 5 or 10 units).
2. Label both axes with the quantity **and** its unit.
3. State the scale on the graph.
4. Mark each point with a clear dot or cross.
5. Join with a ruler if the relationship is linear.
6. Use a **kink** if an axis does not begin at zero.

**Rules — reading (interpolation)**
- To find `y` for a given `x`: draw a vertical line from `x` to the graph, then a horizontal line to the y-axis.
- To find `x` for a given `y`: the reverse.
- Reading **within** the plotted range is **interpolation**; beyond it is **extrapolation** and less reliable.

**Worked example**
A graph of a cyclist's journey passes through `(0, 0)`, `(1, 12)`, `(2, 24)`, `(3, 36)` with time in hours on the x-axis and distance in km on the y-axis. (a) How far in 2½ hours? (b) When had she covered 30 km? (c) What was her speed?
(a) Vertical from `x = 2.5` meets the line at `y = 30`. **30 km**.
(b) Horizontal from `y = 30` meets the line at `x = 2.5`. **After 2½ hours**.
(c) Slope `= 12 km per hour` — constant, since the graph is a straight line through the origin. **12 km/h**.

**Common errors**
- Misreading the scale — always check how many units one small square represents.
- Drawing the wrong axis as "time". By convention the **independent** variable (usually time) goes on the x-axis.
- Extrapolating far beyond the data and asserting the result confidently.

> **🧠 Mnemonic — plotting checklist**
> **S-A-L-P — "Scale, Axes, Label, Plot"**
> S — **S**cale chosen and written on the graph
> A — **A**xes drawn, independent variable on x
> L — **L**abel each axis with quantity and unit
> P — **P**lot the points, then join
> *Why it sticks:* the three marks most often lost in a graph question are scale, labels and units — the first three letters — and students usually jump straight to P.

### 13.3 Graphs in daily-life contexts — distance–time, quantity–cost
**Definition.** A **daily-life graph** represents a real relationship between two measured quantities, so that its shape and steepness carry physical meaning.

**Key facts — reading a distance–time graph**
1. **Straight line sloping up** → constant speed (uniform motion).
2. **Steeper line** → greater speed.
3. **Horizontal line** → at rest (distance unchanged while time passes).
4. **Curve getting steeper** → accelerating.
5. **Line sloping down** → returning towards the start (on a displacement–time graph).
6. The **slope** of a distance–time graph **is** the speed: `speed = Δdistance / Δtime`.

**Key facts — other common graphs**
7. **Quantity–cost** graph: a straight line **through the origin**, since cost is directly proportional to quantity; its slope is the **unit price**.
8. **Simple interest vs time** at a fixed rate: straight line through the origin.
9. **Compound interest vs time**: a rising **curve**, not a straight line.
10. **Temperature vs time of day**: neither a line nor a proportion — a curve with no fixed slope.
11. **Perimeter vs side of a square** (`P = 4a`): a line through the origin. **Area vs side** (`A = a²`): a curve.

**Worked example (distance–time)**
A graph shows: 0–1 h, distance rising 0 to 40 km; 1–1.5 h, flat at 40 km; 1.5–3 h, rising 40 to 130 km. Describe the journey and find the average speed.
- **0–1 h:** uniform motion at `40/1 = 40 km/h`.
- **1–1.5 h:** horizontal — the vehicle is **stationary** for half an hour.
- **1.5–3 h:** uniform motion at `(130 − 40)/(3 − 1.5) = 90/1.5 = 60 km/h` — steeper, so faster.
- Average speed for the whole journey `= total distance / total time = 130/3 = 43.33 km/h`.
- Note the average speed is **not** the average of 40 and 60, because of the stop.

**Worked example (quantity–cost)**
A shop's graph of cost against mass of sugar passes through `(2, 90)`, with mass in kg and cost in ₹. Find the unit price and the cost of 3.5 kg.
- Unit price `= 90/2 = ₹45 per kg`.
- Cost of 3.5 kg `= 3.5 × 45 = ₹157.50`.
- The graph passes through the origin, confirming direct proportion.

**Common errors**
- Reading a **horizontal** segment of a distance–time graph as "moving at constant speed". It means **stopped**.
- Reading a steeper line as "slower".
- Assuming any cost graph passes through the origin — a graph with a fixed charge plus a per-unit rate (e.g. a taxi fare, or an electricity bill with a standing charge) has a **positive y-intercept** and is **not** a direct proportion.
- Averaging the segment speeds instead of using total distance over total time.

> **🧠 Mnemonic — reading a distance–time graph**
> **"FLAT = STOPPED, STEEP = SPEEDY, SLOPE = SPEED"**
> FLAT — horizontal, no distance gained, at rest
> STEEP — a bigger slope, a faster journey
> SLOPE — the slope **is** the speed, numerically
> *Why it sticks:* three S-words, and the third one is the formula: `speed = rise / run`. The first one is the error every class makes at least once.

> **🧠 Mnemonic — does the graph pass through the origin?**
> **"NO FIXED CHARGE, THROUGH the ORIGIN"**
> Direct proportion (`y = mx`) → passes through `(0, 0)`
> A fixed charge plus a rate (`y = mx + c`) → cuts the y-axis at `c`
> *Why it sticks:* if you buy zero kilograms you pay zero rupees — but a taxi that charges ₹30 just for getting in does not pass through the origin, however far you don't travel.

---

## Unit 14 — Playing with Numbers

### 14.1 General form of numbers
**Definition.** The **general form** of a number expresses it in terms of the place values of its digits: a two-digit number with tens digit `a` and units digit `b` is `10a + b`.

**Key facts**
1. Two-digit number `= 10a + b`, where `1 ≤ a ≤ 9` and `0 ≤ b ≤ 9`.
2. Three-digit number `= 100a + 10b + c`.
3. **Reverse** of a two-digit number `= 10b + a`.
4. `(10a + b) + (10b + a) = 11(a + b)` — the sum of a two-digit number and its reverse is always divisible by **11**.
5. `(10a + b) − (10b + a) = 9(a − b)` — the difference is always divisible by **9**.
6. For a three-digit number, `(100a + 10b + c) − (100c + 10b + a) = 99(a − c)`, divisible by **99**.
7. The sum of all three "cyclic rotations" of a three-digit number, `abc + bca + cab = 111(a + b + c)`, divisible by **37** (since `111 = 3 × 37`).

**Worked example**
Prove that the difference between a two-digit number and the number formed by reversing its digits is always a multiple of 9.
- Let the number be `10a + b`; its reverse is `10b + a`.
- Difference `= (10a + b) − (10b + a) = 10a + b − 10b − a = 9a − 9b = 9(a − b)`.
- Since `a` and `b` are integers, `9(a − b)` is a multiple of **9**. Proved.
- Illustration: `73 − 37 = 36 = 9 × 4`, and indeed `a − b = 7 − 3 = 4` ✓

**Common errors**
- Writing a two-digit number as `ab`, which in algebra means `a × b`.
- Forgetting that `a ≠ 0` for the leading digit.
- Proving the result with one example and calling it a proof. The general form **is** the proof.

> **🧠 Mnemonic — the general-form results**
> **"SUM makes ELEVEN, DIFFERENCE makes NINE"**
> `(10a + b) + (10b + a) = 11(a + b)`
> `(10a + b) − (10b + a) = 9(a − b)`
> *Why it sticks:* the two reversal results in one line. Check it once on 52 and 25: sum 77 (= 11 × 7), difference 27 (= 9 × 3).

### 14.2 Divisibility tests and their justification
**Definition.** A **divisibility test** is a rule for deciding whether one number divides another without performing the division; its **justification** is an algebraic proof using the general form of a number.

**Rules — the tests**

| Divisor | Test |
|---|---|
| **2** | Last digit is 0, 2, 4, 6 or 8 |
| **3** | **Digit sum** is divisible by 3 |
| **4** | The number formed by the **last two** digits is divisible by 4 |
| **5** | Last digit is 0 or 5 |
| **6** | Divisible by **both** 2 and 3 |
| **7** | Double the last digit, subtract from the rest; repeat until the result is recognisably a multiple of 7 |
| **8** | The **last three** digits form a number divisible by 8 |
| **9** | **Digit sum** is divisible by 9 |
| **10** | Last digit is 0 |
| **11** | The **difference** of the sums of the digits in odd and even places is 0 or a multiple of 11 |

**Justification of the test for 9 (and 3)**
- A three-digit number `= 100a + 10b + c`
- `= (99a + a) + (9b + b) + c`
- `= 99a + 9b + (a + b + c)`
- `= 9(11a + b) + (a + b + c)`
- The first part is always a multiple of 9. So the whole number is divisible by 9 exactly when `(a + b + c)` — the **digit sum** — is. Since 9 is a multiple of 3, the same argument gives the test for 3.

**Justification of the test for 11**
- `100a + 10b + c = (99a + a) + (11b − b) + c = 99a + 11b + (a − b + c)`
- `99a + 11b` is a multiple of 11, so the number is divisible by 11 exactly when `a − b + c` is — that is, the alternating sum of the digits.

**Worked example**
Test 4,61,538 for divisibility by 3, 4, 8, 9 and 11.
- **3:** digit sum `= 4+6+1+5+3+8 = 27`; `27 ÷ 3 = 9` → **divisible by 3**.
- **9:** digit sum 27, `27 ÷ 9 = 3` → **divisible by 9**.
- **4:** last two digits 38; `38 ÷ 4` is not a whole number → **not** divisible by 4.
- **8:** last three digits 538; `538 ÷ 8 = 67.25` → **not** divisible by 8.
- **11:** from the right, odd places 8, 5, 6 → sum 19; even places 3, 1, 4 → sum 8. Difference `= 19 − 8 = 11` → **divisible by 11**.

**Common errors**
- Using the digit-sum test for 4 or 8. Digit sums work only for 3 and 9.
- For 11, **adding** all digits instead of taking the alternating difference.
- Testing divisibility by 6 with only one of the two conditions.
- Concluding that because a number is divisible by 2 and by 4 it must be divisible by 8. `12` is divisible by 2 and 4 but not 8.

> **🧠 Mnemonic — the digit-sum tests**
> **"THREE and NINE, ADD the LINE"**
> Divisible by 3 → digit sum divisible by 3
> Divisible by 9 → digit sum divisible by 9
> *Why it sticks:* only 3 and 9 use the digit sum. Every other test looks at the **end** of the number, not all of it.

> **🧠 Mnemonic — the end-digit tests**
> **"2 → ONE digit, 4 → TWO digits, 8 → THREE digits"**
> 2 → check the last **1** digit
> 4 → check the last **2** digits
> 8 → check the last **3** digits
> *Why it sticks:* `2 = 2¹`, `4 = 2²`, `8 = 2³` — the power of 2 tells you exactly how many digits from the end to look at. One fact, three tests.

> **🧠 Mnemonic — the test for 11**
> **"ELEVEN ALTERNATES"**
> Sum the digits in odd places, sum those in even places, take the **difference**; 0 or a multiple of 11 means divisible
> *Why it sticks:* 11 is the only test in the table that alternates, so pairing the words "eleven" and "alternates" leaves no room for confusion with 3 and 9.

### 14.3 Number puzzles and letter-digit problems
**Definition.** A **letter-digit puzzle (cryptarithm)** replaces the digits of an arithmetic sum with letters; the task is to recover the digits, given that each letter stands for exactly one digit and each digit for one letter.

**Rules — puzzle conventions**
1. Each letter stands for a **single** digit; different letters stand for **different** digits.
2. The **leading digit** of a number cannot be 0.
3. There is usually a **unique** solution.
4. Work from the column that is **most constrained** — usually the units column or a column with a visible carry.
5. A carry into a new leading column must be **1**.

**Rules — useful deductions**
- If `A + A` ends in `A`, then `A = 0`.
- If `A × A` ends in `A`, then `A ∈ {0, 1, 5, 6}`.
- `A × 5` ends in 0 or 5.
- A sum of two `n`-digit numbers has `n` or `n + 1` digits; if `n + 1`, the leading digit is 1.

**Worked example**
Solve:
```
   A B
 + 3 7
 -------
   9 A
```
- **Units column:** `B + 7` ends in `A`.
- **Tens column:** `A + 3 + (carry) = 9`.
- Try carry `= 0`: then `A = 6`. Units: `B + 7` must end in 6 → `B = 9` gives 16, which produces a carry of 1 — contradiction with carry 0. Reject.
- Try carry `= 1`: then `A + 3 + 1 = 9`, so `A = 5`. Units: `B + 7 = 15` (to end in 5 **with** a carry of 1) → `B = 8`.
- Check: `58 + 37 = 95`. With `A = 5`, `9A = 95` ✓
- **Answer: A = 5, B = 8.**

**Worked example (multiplication puzzle)**
Find A and B in `AB × 3 = CAB`, where the product is a three-digit number ending in the same two digits.
- `AB × 3 = CAB` means `3 × (10A + B) = 100C + 10A + B`
- `30A + 3B = 100C + 10A + B`
- `20A + 2B = 100C`, so `10A + B = 50C`.
- `AB` is two-digit, so `10 ≤ 50C ≤ 99` → `C = 1`, giving `10A + B = 50`: `A = 5`, `B = 0`.
- Check: `50 × 3 = 150` — and `CAB = 150` ✓
- **Answer: A = 5, B = 0, C = 1.**

**Common errors**
- Letting two different letters take the same digit.
- Allowing a leading 0.
- Forgetting a carry from the column to the right.
- Stopping at the first consistent-looking guess without checking every column.

> **🧠 Mnemonic — solving a cryptarithm**
> **U-C-L-U — "Units, Carry, Leading, Unique"**
> U — start at the **U**nits column
> C — track every **C**arry into the next column
> L — the **L**eading digit is never 0 (and a new leading digit is always 1)
> U — each letter is one **U**nique digit
> *Why it sticks:* the four rules you break if you get it wrong, in the order you need them. Starting anywhere but the units column almost always wastes time.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Definition of a rational number | **P over Q, Q not ZERO** | p/q form; denominator may never be 0 |
| 2 | The five properties of rationals | **CCAII** | Closure, Commutativity, Associativity, Identity, Inverse |
| 3 | Which operations lose commutativity/associativity | **Subtraction and Division are Selfish and Disorderly** | − and ÷ fail both; + and × never do |
| 4 | Order of operations | **BODMAS** | Brackets, Of/Order, Division, Multiplication, Addition, Subtraction |
| 5 | Dividing fractions | **KEEP–CHANGE–FLIP** | Keep the first, change ÷ to ×, flip the second |
| 6 | Density property | **MEAN squeezes IN** | (a+b)/2 always lies strictly between a and b |
| 7 | Core index laws | **MAD** | Multiply→Add indices, Divide→Subtract, Power→Product |
| 8 | Zero index | **ANY to NOTHING is ONE** | a⁰ = 1 for all a ≠ 0 |
| 9 | Meaning of a negative index | **MINUS means UPSIDE DOWN, not BELOW ZERO** | a^(−m) = 1/a^m, a reciprocal not a negative |
| 10 | Sign of the index in standard form | **BIG = PLUS, TINY = MINUS** | ≥10 → positive index; <1 → negative index |
| 11 | Comparing standard-form numbers | **POWER first, PREFIX second** | Compare exponents of 10; only then compare k |
| 12 | Digits a perfect square never ends in | **2, 3, 7, 8 — NEVER a perfect state** | No perfect square ends in 2, 3, 7 or 8 |
| 13 | Sum of consecutive odd numbers | **ODDS ADD UP SQUARE** | 1+3+5+…+(2n−1) = n² |
| 14 | Square root by prime factorisation | **PAIR UP, PICK ONE** | Group primes in pairs; take one per pair |
| 15 | Long-division square root | **D-S-B-D** | Divide, Subtract, Bring down, Double the root |
| 16 | Squares vs cubes grouping | **SQUARES go in TWOS, CUBES go in THREES** | Pairs for √, triplets for ∛ |
| 17 | The number 1729 | **RAMANUJAN'S TAXI** | 1729 = 1³+12³ = 9³+10³ |
| 18 | Cube root by factorisation | **TRIPLE UP, TAKE ONE** | Group primes in threes; take one per triplet |
| 19 | Cube units-digit table | **2↔8, 3↔7, the rest STAY** | Only those two pairs swap; 0,1,4,5,6,9 unchanged |
| 20 | Degree classification by terms | **MONO-BI-TRI = 1-2-3** | Monomial 1, binomial 2, trinomial 3, polynomial many |
| 21 | Degree of a term and polynomial | **ADD the POWERS in a TERM, take the TOP term** | Sum exponents within a term; max across terms |
| 22 | Binomial × binomial | **FOIL** | First, Outer, Inner, Last |
| 23 | Subtracting a bracket | **MINUS the BRACKET, FLIP the LOT** | Change the sign of every term, not just the first |
| 24 | Square of a binomial | **FIRST squared, TWICE the product, LAST squared** | a² + 2ab + b² (or − 2ab) |
| 25 | Difference of two squares | **SUM times DIFFERENCE = DIFFERENCE of SQUARES** | (a+b)(a−b) = a² − b² |
| 26 | (a+b+c)² | **THREE SQUARES, THREE PAIRS** | a²+b²+c² + 2ab+2bc+2ca |
| 27 | Order of factorisation methods | **C-R-I-D** | Common factors, Regrouping, Identities, Division/splitting |
| 28 | Regrouping check | **BRACKETS MUST MATCH** | Mismatched brackets → regroup, not "impossible" |
| 29 | Splitting the middle term | **SUM to the MIDDLE, PRODUCT to the END** | Two numbers: sum = x-coefficient, product = constant |
| 30 | Sign rule when splitting | **PLUS product → SAME signs; MINUS → OPPOSITE, BIG follows the MIDDLE** | Sign pattern for x² + bx + c |
| 31 | Legal cancellation | **CANCEL FACTORS, NEVER TERMS** | Only common factors cancel in a fraction |
| 32 | Algebra self-check | **SUBSTITUTE** | Plug a small number into both sides to test a step |
| 33 | Transposition | **CROSS the EQUALS, CHANGE the SIGN** | A term changes sign when it crosses = |
| 34 | Equation-solving sequence | **B-E-T-C-V** | Brackets, Eliminate fractions, Transpose, Collect, Verify |
| 35 | Clearing fractions | **LCM EVERY TERM** | Multiply every term, whole numbers included |
| 36 | Word-problem method | **R-A-T-S-C** | Read, Assign, Translate, Solve, Check against the words |
| 37 | Place value in digit problems | **TENS times TEN, plus the UNITS** | Number = 10a + b; reverse = 10b + a |
| 38 | Interior-angle sum | **MINUS TWO, TIMES ONE-EIGHTY** | Sum = (n − 2) × 180° |
| 39 | Exterior angles | **WALK the POLYGON, TURN a FULL CIRCLE** | Exterior-angle sum = 360° for any convex polygon |
| 40 | Polygon names 5–10 | **PENta, HEXa, HEPTa, OCTa, NONa, DECa** | Hexagonal pencil 6, octopus 8, December 10 |
| 41 | Equal vs perpendicular diagonals | **RECTANGLE = EQUAL, RHOMBUS = RIGHT ANGLE, SQUARE = BOTH** | Which quadrilateral has which diagonal property |
| 42 | Quadrilateral hierarchy | **SQUARE is the CHILD of TWO PARENTS** | Trapezium → Parallelogram → {Rectangle, Rhombus} → Square |
| 43 | Parallelogram angles | **OPPOSITES AGREE, NEIGHBOURS make 180** | Opposite equal; adjacent supplementary |
| 44 | Exterior-angle theorem | **EXTERIOR = the TWO FAR ONES** | Exterior angle = sum of the two remote interior angles |
| 45 | Construction routine | **S-T-A-J** | Sketch, Triangle, Arcs, Join |
| 46 | Measurements needed | **FIVE to FIX a FOUR-sided figure** | 5 measurements for a unique quadrilateral; 3 for a triangle |
| 47 | When arcs will not meet | **TWO SHORT SIDES can't REACH a LONG DIAGONAL** | Triangle inequality must hold in each half |
| 48 | Area of a trapezium | **HALF the SUM of the PARALLELS, TIMES the HEIGHT** | Area = ½(a + b)h |
| 49 | Areas of quadrilaterals | **BASE-HEIGHT for the STRAIGHT, HALF-DIAGONALS for the DIAMOND** | b×h vs ½d₁d₂ |
| 50 | Cuboid TSA | **TWO of EACH PAIR** | TSA = 2(lb + bh + hl) |
| 51 | Cylinder surface areas | **ROLL the LABEL, ADD the LIDS** | CSA = 2πrh; +πr² per end (two if closed) |
| 52 | Units and dimensions | **LENGTH is ONE, AREA is TWO, VOLUME is THREE** | 1 m = 100 cm; 1 m² = 10⁴ cm²; 1 m³ = 10⁶ cm³ |
| 53 | Direction of conversion | **BIG to SMALL, MULTIPLY; SMALL to BIG, DIVIDE** | Smaller unit needs a bigger number |
| 54 | km/h ↔ m/s | **FIVE over EIGHTEEN going DOWN, EIGHTEEN over FIVE coming UP** | ×5/18 to m/s; ×18/5 to km/h |
| 55 | Percentage change | **CHANGE over ORIGINAL, times HUNDRED** | Denominator is always the original value |
| 56 | Common fraction-percentage pairs | **HALF-50, QUARTER-25, FIFTH-20, EIGHTH-12½** | Sight conversions |
| 57 | Base for each percentage | **PROFIT on COST, DISCOUNT on MARK, TAX on SALE** | CP for profit%, MP for discount%, SP for GST |
| 58 | Successive percentages | **SUCCESSIVE is not ADDITIVE** | Two 10% cuts = 19%, not 20% |
| 59 | Compound interest formula | **P times ONE-PLUS-RATE, to the POWER of the PERIODS** | A = P(1 + R/100)^n; CI = A − P |
| 60 | Half-yearly / quarterly compounding | **HALVE the RATE, DOUBLE the TIME; QUARTER the RATE, FOUR-TIMES the TIME** | Both adjustments always together |
| 61 | Growth vs depreciation | **UP is PLUS, DOWN is MINUS, both to the POWER n** | P(1 ± R/100)^n |
| 62 | Working backwards in time | **FORWARD MULTIPLY, BACKWARD DIVIDE** | Past value = present ÷ (1 + R/100)^n |
| 63 | Direct vs inverse rule | **DIRECT: DIVIDE and it's DONE. INVERSE: MULTIPLY and MATCH.** | x₁/y₁ = x₂/y₂ vs x₁y₁ = x₂y₂ |
| 64 | Spotting inverse proportion | **MORE WORKERS, FEWER DAYS** | The archetypal inverse pair |
| 65 | Unitary method | **ONE first, then MANY** | Divide to one unit, then multiply up |
| 66 | Working together | **ADD the RATES, not the TIMES** | 1/a + 1/b = 1/t |
| 67 | Combined work formula | **M-D-H over W** | (M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂ |
| 68 | Average speed | **TOTAL over TOTAL** | Total distance ÷ total time, never the mean of speeds |
| 69 | Exclusive-class boundary | **UPPER goes UPSTAIRS** | In 10–20 / 20–30, the value 20 belongs to 20–30 |
| 70 | Grouped-data vocabulary | **L-U-S-M** | Lower, Upper, Size = U−L, Mark = (U+L)/2 |
| 71 | Mean, median, mode | **MEAN is the AVERAGE, MEDIAN is the MIDDLE, MODE is the MOST** | Three measures of central tendency |
| 72 | Frequency-table check | **SIGMA f equals N** | Σf = N on every table |
| 73 | Histogram vs bar graph | **HISTOGRAM HUGS, BAR GRAPH BREAKS** | Bars touch for continuous data; gaps for discrete |
| 74 | Pie-chart angle | **PART over WHOLE, times 360** | Angle = (component/total) × 360° |
| 75 | Probability formula | **FAVOURABLE over TOTAL** | P(E) = n(E)/n(S), always ≤ 1 |
| 76 | Complement rule | **ONE MINUS** | P(not E) = 1 − P(E) |
| 77 | Order of coordinates | **ALONG the CORRIDOR, then UP the STAIRS** | (x, y) — horizontal first |
| 78 | Quadrant signs | **X flips at II, Y flips at III** | I(+,+) II(−,+) III(−,−) IV(+,−) |
| 79 | Plotting checklist | **S-A-L-P** | Scale, Axes, Label, Plot |
| 80 | Reading a distance–time graph | **FLAT = STOPPED, STEEP = SPEEDY, SLOPE = SPEED** | Horizontal means at rest; slope is the speed |
| 81 | Does the graph pass through the origin? | **NO FIXED CHARGE, THROUGH the ORIGIN** | y = mx through origin; y = mx + c does not |
| 82 | Reversal results | **SUM makes ELEVEN, DIFFERENCE makes NINE** | 11(a+b) and 9(a−b) |
| 83 | Digit-sum divisibility tests | **THREE and NINE, ADD the LINE** | Only 3 and 9 use the digit sum |
| 84 | End-digit divisibility tests | **2 → ONE digit, 4 → TWO digits, 8 → THREE digits** | 2¹, 2², 2³ — the power tells you how many digits |
| 85 | Divisibility by 11 | **ELEVEN ALTERNATES** | Difference of odd-place and even-place digit sums |
| 86 | Solving a cryptarithm | **U-C-L-U** | Units first, track Carries, Leading ≠ 0, Unique digits |

---

## Sources

**Prescribed textbook**
- *Ganita Prakash*, Mathematics Textbook for Grade 8, NCERT, 2025 — issued in parts (Part 1 at session start).
  > ⚠️ **Unverified — chapter titles and the Part 1 / Part 2 distribution.** As recorded in the parent syllabus file, these could not be confirmed from the NCERT portal. These notes are organised by **topic area** in the syllabus table's order and assert **no chapter names or numbers**.

**Curriculum framework**
- *National Curriculum Framework for School Education 2023* (NCF-SE 2023), Middle Stage — Mathematics. https://ncert.nic.in/pdf/NCFSE-2023-August_2023.pdf
- NCERT textbooks portal — https://ncert.nic.in/textbook.php
- CBSE Academic — https://cbseacademic.nic.in/

**Administering body**
- Directorate of Education, Andaman & Nicobar Administration, Port Blair — https://education.andamannicobar.gov.in/
  > ⚠️ **Unverified — the Directorate publishes no Class 8 syllabus document of its own.** The subject content here follows the NCERT syllabus on the Directorate's stated basis that it adopts NCERT curriculum, syllabus and textbooks; it is **not** a transcription of an A&N document.

**Parent syllabus file**
- `../AN_Class-08.md` — Andaman & Nicobar Islands Class 8 Syllabus (2026-27), §3.1 Mathematics. Last verified 15 September 2026.

**Related**
- `01-School/Class-08/National/CBSE/CBSE_Class-08.md` — national reference file for this unit.
