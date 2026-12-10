---
notes_for: school|CIE-India|Class-05
board: CIE-India (Cambridge Assessment International Education)
level: Class 5 / Cambridge Primary Stage 5 (age 9–10)
subject: Mathematics
framework: Cambridge Primary Mathematics Curriculum Framework 0096 (published 2020, first teaching 2021)
textbook: Cambridge Primary Mathematics Learner's Book 5 & Workbook 5 (Cambridge University Press & Assessment) — endorsed, not mandatory
session: 2026-27
units_covered: 12
last_written: 2026-07-26
---

# Cambridge Primary Stage 5 (Class 5) — Mathematics: Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-05.md` · Framework: **Cambridge Primary Mathematics 0096***

## How to use these notes

Cambridge Primary is a **framework of learning objectives, not a chapter-by-chapter textbook**. So these notes are organised by the framework's own architecture: three content strands (Number; Geometry and Measure; Statistics and Probability), broken into their sub-strands, with every Stage 5 sub-topic named in the parent syllabus given its own heading in the same order.

Each section gives the definition an examiner would accept, the key facts, the rule or formula, at least one fully worked example, the mistakes learners actually make, and a memory trigger. Mnemonics are marked 🧠 and are gathered into one revision table at the end (§ Mnemonics Master List).

**A note on notation.** Cambridge uses the **international place-value system** — commas every three digits (1,000,000 = one million), *not* the Indian lakh–crore grouping. An Indian learner in a Cambridge school must be fluent in the international system, because Progression Tests use it. Where the two differ, both are shown. Currency examples use ₹ because that is what Indian Cambridge classrooms use; Cambridge's own materials use a generic $.

**Thinking and Working Mathematically (TWM)** is *not* a fourth strand — it runs through all three. It has its own unit at the end (Unit 12) because it is examined implicitly in every question that says "explain", "convince me" or "is this always true?".

---

## Unit 1 — Number › Counting and sequences

### 1.1 Counting on and back in steps, including fractions and decimals

**Definition.** To **count in steps** is to add (count on) or subtract (count back) the same fixed amount repeatedly. That fixed amount is the **step size**.

**Key facts**

1. At Stage 5 the step size may be a whole number, a fraction, a decimal, or a negative number.
2. Counting on in a step of *s* from a start *a* gives: a, a+s, a+2s, a+3s, …
3. Counting back is the same process with subtraction; it may cross zero into negative numbers.
4. Counting in steps of a unit fraction (½, ¼, ⅓, ⅒) is the foundation of later fraction addition.
5. Counting in decimal steps (0.1, 0.25, 0.5, 0.01) is the foundation of decimal place value.

**Rules**

- Step size = (any term) − (the term before it). It must be the **same every time** for a true step-count.
- When counting in tenths past a whole number, the whole increases: 0.8, 0.9, **1.0**, 1.1, 1.2 — not "0.10".
- When counting back past zero: 2, 1, 0, **−1, −2** — the numbers get *smaller*, even though the digits look bigger.

**Worked example**

Count back from 3 in steps of ¼, giving six terms.

- 3
- 3 − ¼ = 2¾
- 2¾ − ¼ = 2½
- 2½ − ¼ = 2¼
- 2¼ − ¼ = 2
- 2 − ¼ = 1¾

Sequence: **3, 2¾, 2½, 2¼, 2, 1¾**

Check by converting to quarters: 12/4, 11/4, 10/4, 9/4, 8/4, 7/4 — the numerators fall by exactly 1 each time. ✓

**Common errors**

- Writing 0.9 → 0.10 instead of 0.9 → 1.0. Ten tenths make one whole, not "point ten".
- Losing the step size halfway through a long count. Write the step above each arrow: `3 --(−¼)--> 2¾`.
- Thinking −5 is bigger than −2 because 5 > 2. On the number line −5 is further left, so it is **smaller**.

> **🧠 Mnemonic — counting back through zero**
> **"Left is less, even when the digit is big."**
> On the number line, everything to the left is smaller: −9 < −2 < 0 < 2 < 9.
> *Why it sticks:* it replaces the digit comparison (which fails) with a position comparison (which never fails).

### 1.2 Sequences and their term-to-term rules

**Definition.** A **sequence** is an ordered list of numbers. Each number is a **term**. The **term-to-term rule** tells you how to get from one term to the next.

**Key facts**

1. A **linear** (arithmetic) sequence has a constant *difference*: 4, 7, 10, 13 → rule "+3".
2. A **geometric** sequence has a constant *ratio*: 2, 6, 18, 54 → rule "×3".
3. A sequence may combine operations: 1, 3, 7, 15 → rule "×2 then +1".
4. **Special sequences** to recognise on sight:
   - Square numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100
   - Triangular numbers: 1, 3, 6, 10, 15, 21, 28
   - Multiples of a number: 6, 12, 18, 24 …
5. The **position-to-term rule** (given the position *n*, find the term) is introduced at Stage 5 only for simple multiple-based sequences: position 1, 2, 3 → term 5, 10, 15 gives rule "5 × position".

**Rules**

- To find a term-to-term rule: subtract consecutive terms. Constant difference ⇒ the rule is "+d" (or "−d").
- If the differences are *not* constant, try dividing consecutive terms. Constant quotient ⇒ the rule is "×r".
- If neither works, look at the **differences of the differences**. Constant second difference means a growing pattern (e.g. triangular numbers, whose second difference is 1).

**Worked example**

Find the rule and the next two terms of: 2, 5, 11, 23, 47, …

Step 1 — differences: 3, 6, 12, 24. Not constant, so it is not "+d".
Step 2 — ratios: 5 ÷ 2 = 2.5, 11 ÷ 5 = 2.2. Not constant, so it is not "×r" alone.
Step 3 — test "×2 then +1": 2×2+1 = 5 ✓; 5×2+1 = 11 ✓; 11×2+1 = 23 ✓; 23×2+1 = 47 ✓
Rule: **× 2 then + 1**.
Next terms: 47 × 2 + 1 = **95**; 95 × 2 + 1 = **191**.

**Common errors**

- Guessing the rule from only two terms. **Always test the rule against every term you were given.**
- Confusing the term-to-term rule with the position-to-term rule. "+3" tells you the *next* term; it does not tell you the 100th term directly.
- Assuming a sequence must be increasing. 20, 17, 14, 11 is a perfectly good sequence with rule "−3".

> **🧠 Mnemonic — how to crack any sequence**
> **DR. DD** — "Doctor Double-D diagnoses sequences."
> **D** — **D**ifferences first (subtract neighbours)
> **R** — **R**atios next (divide neighbours)
> **D** — **D**ouble operation (try ×then+)
> **D** — **D**ifferences of the **D**ifferences (for growing patterns)
> *Why it sticks:* it is a fixed checklist in the exact order of likelihood, so you never sit staring at a sequence with no plan.

---

## Unit 2 — Number › Integers and powers

### 2.1 Negative numbers in context

**Definition.** A **negative number** is a number less than zero, written with a minus sign in front: −3, −17, −0.5. Together with zero and the positive whole numbers, the negative whole numbers form the **integers**.

**Key facts**

1. Real Stage 5 contexts: temperature below 0 °C, floors below ground level (basement B1 = −1), money owed, height below sea level, points lost in a game.
2. On a horizontal number line, negatives sit to the **left** of zero; on a thermometer they sit **below** zero.
3. Zero is neither positive nor negative.
4. Every positive number has a mirror-image negative the same distance from zero: +7 and −7.
5. Ordering: −8 < −3 < −1 < 0 < 1 < 3 < 8.

**Rules**

- **Difference between two temperatures** = count the steps along the number line. From −4 °C to 6 °C: 4 steps up to zero, then 6 more = **10 °C**.
- A rise of *n* from a negative number moves right; a fall moves left.
- To compare two negatives, the one **closer to zero is larger**.

**Worked example**

At 6 a.m. in Shimla the temperature was −3 °C. By 2 p.m. it had risen by 11 °C. By midnight it had fallen 14 °C from the 2 p.m. value. What was the midnight temperature?

- 2 p.m.: −3 + 11 = **8 °C**
- Midnight: 8 − 14 = **−6 °C**

Check on a number line: from 8, count back 8 to reach 0, then 6 more into the negatives → −6 ✓

**Common errors**

- Saying −10 °C is warmer than −2 °C. It is 8 degrees *colder*.
- Forgetting to count the zero step when finding a difference across zero. From −4 to 6 is 10, not 9 and not 2.
- Writing the answer without the minus sign. A missing minus sign is a wrong answer, not a slip.

> **🧠 Mnemonic — comparing negative numbers**
> **"The nearer to zero, the higher the hero."**
> −1 beats −9; −0.2 beats −5.
> *Why it sticks:* rhyme plus the image of climbing a ladder up towards zero.

> **🧠 Mnemonic — temperature difference across zero**
> **"Climb to zero, then climb again."**
> Count the steps up to 0 first, then the steps from 0 to the target, and add.
> *Why it sticks:* it turns one confusing jump into two easy ones.

### 2.2 Square numbers

**Definition.** A **square number** is the result of multiplying a whole number by itself. It is written with a small raised 2: 7 × 7 = 7² = 49.

**Key facts**

1. The first ten square numbers: **1, 4, 9, 16, 25, 36, 49, 64, 81, 100**.
2. They are called square numbers because that many dots can be arranged into a perfect square: 9 dots = a 3 × 3 square.
3. The gaps between consecutive squares are the odd numbers: 1 →(+3) 4 →(+5) 9 →(+7) 16 →(+9) 25.
4. A square number never ends in 2, 3, 7 or 8.
5. 1 is both the first square number and the first triangular number.

**Rules**

- n² = n × n. The 2 is an *instruction to multiply the number by itself*, not an instruction to double.
- Area of a square of side *n* = n².
- Sum of the first *n* odd numbers = n². (1+3 = 4 = 2²; 1+3+5 = 9 = 3²)

**Worked example**

Is 144 a square number? If so, what is its square root?

Test by trial: 10² = 100 (too small), 11² = 121 (too small), 12² = 144 ✓
So 144 **is** a square number and 12 × 12 = 144.

Bonus check with the odd-number rule: 1+3+5+7+9+11+13+15+17+19+21+23 = 144 (twelve odd numbers) ✓

**Common errors**

- Reading 5² as 5 × 2 = 10. It is 5 × 5 = 25.
- Thinking 20² = 40. It is 400 — square the 2 and add the two zeros.
- Assuming every number ending in a square digit is square. 24 ends in 4 but is not a square.

> **🧠 Mnemonic — the first ten squares as a chant**
> **"1, 4, 9 — 16, 25, 36 — 49, 64, 81, 100."**
> Chant it in three beats: *one-four-nine · sixteen-twenty-five-thirty-six · forty-nine-sixty-four-eighty-one-hundred*.
> *Why it sticks:* the rhythm carries the list; almost every Stage 5 square-number question uses one of these ten.

> **🧠 Mnemonic — squares grow by odd numbers**
> **"Odd steps build squares."**
> 1 **+3** 4 **+5** 9 **+7** 16 **+9** 25 — the added amounts are the odd numbers in order.
> *Why it sticks:* gives you a way to extend the list without multiplying.

---

## Unit 3 — Number › Place value, ordering and rounding

### 3.1 Place value to 1,000,000 and to two and three decimal places

**Definition.** **Place value** is the value a digit has because of its position. **Face value** is the digit itself, which never changes.

**Key facts**

1. The international place-value columns from small to large:
   thousandths → hundredths → tenths → **ones** → tens → hundreds → thousands → ten thousands → hundred thousands → **millions**
2. Each column is worth **ten times** the column on its right, and **one tenth** of the column on its left.
3. 1,000,000 = one million = 1000 thousands. In the Indian system this same number is written 10,00,000 and read *ten lakh*. **They are the same quantity, written with different comma placement.**
4. Decimal places: 0.4 = four tenths = 4/10; 0.04 = four hundredths = 4/100; 0.004 = four thousandths = 4/1000.
5. The decimal point separates wholes from parts. It never moves — the **digits** move (see 3.2).

**Rules**

- Place value of a digit = digit × the value of its column.
- **Expanded form:** 3,058,406 = 3,000,000 + 50,000 + 8,000 + 400 + 6
- **Decimal expanded form:** 6.375 = 6 + 0.3 + 0.07 + 0.005
- Zeros between digits are **place holders** and must be written: 3,058,406 without the 0 in the ten-thousands column becomes a different number.

**Worked example**

In 4,206,573.089, state the place value of the digit 8 and the digit 2.

| Digit | Column | Place value |
|---|---|---|
| 4 | Millions | 4,000,000 |
| 2 | Hundred thousands | 200,000 |
| 0 | Ten thousands | 0 |
| 6 | Thousands | 6,000 |
| 5 | Hundreds | 500 |
| 7 | Tens | 70 |
| 3 | Ones | 3 |
| 0 | Tenths | 0 |
| 8 | Hundredths | 0.08 |
| 9 | Thousandths | 0.009 |

So the 8 is worth **0.08** (eight hundredths) and the 2 is worth **200,000** (two hundred thousand).

**Common errors**

- Using Indian commas in a Cambridge answer: writing 42,06,573 instead of 4,206,573. Progression Tests expect the international grouping.
- Reading 0.089 as "nought point eighty-nine". Read it digit by digit: "nought point nought eight nine".
- Thinking 0.5 < 0.45 because 45 > 5. Line up the decimal points: 0.50 vs 0.45 → 0.5 is bigger.

> **🧠 Mnemonic — the place-value columns in order**
> **"Many Hungry Tigers Take Huge Tasty Ones · Then Hunt Thousandths"**
> **M**illions · **H**undred thousands · **T**en thousands · **T**housands · **H**undreds · **T**ens · **O**nes · [decimal point] · **T**enths · **H**undredths · **T**housandths
> *Why it sticks:* the mirror image around the decimal point — Tens/Tenths, Hundreds/Hundredths, Thousands/Thousandths — is built into the sentence.

> **🧠 Mnemonic — Indian vs international grouping**
> **"Three-three-three abroad; two-two-three at home."**
> International: 1,000,000 (groups of 3 from the right). Indian: 10,00,000 (3 then 2 then 2).
> *Why it sticks:* one line settles which comma pattern a question wants.

### 3.2 Multiplying and dividing by 10, 100 and 1,000

**Definition.** Multiplying or dividing by a power of ten shifts every digit to a new column, because our number system is built in tens.

**Key facts**

1. × 10 → digits move **one place left**; the number becomes ten times bigger.
2. × 100 → two places left. × 1,000 → three places left.
3. ÷ 10 → digits move **one place right**; ÷ 100 → two; ÷ 1,000 → three.
4. The **decimal point stays still**. Saying "move the decimal point" gives the right answer but the wrong idea, and it breaks down later.
5. Adding zeros only works for whole numbers. 3.6 × 10 is **36**, not "3.60".

**Rules**

| Operation | Digit movement | Example |
|---|---|---|
| × 10 | 1 place left | 4.75 → 47.5 |
| × 100 | 2 places left | 4.75 → 475 |
| × 1,000 | 3 places left | 4.75 → 4,750 |
| ÷ 10 | 1 place right | 68 → 6.8 |
| ÷ 100 | 2 places right | 68 → 0.68 |
| ÷ 1,000 | 3 places right | 68 → 0.068 |

**Worked example**

Calculate 0.6 × 1,000 and 45 ÷ 1,000.

*0.6 × 1,000:* the 6 is in the tenths column. Moving three places left takes it tenths → ones → tens → hundreds. So 6 lands in the hundreds column: **600**.

*45 ÷ 1,000:* the 4 is in the tens and the 5 in the ones. Moving three places right takes the 4 to hundredths and the 5 to thousandths: **0.045**.

**Common errors**

- "Just add a zero" applied to a decimal: 2.5 × 10 = 2.50 ✗. It is 25.
- Losing the place-holder zeros when dividing: 68 ÷ 100 = 0.68, but 6 ÷ 100 = 0.06 — the zero in the tenths column is essential.
- Moving in the wrong direction. Multiplying makes numbers **bigger** (left, towards the big columns).

> **🧠 Mnemonic — which way do the digits go?**
> **"Multiply → Move Left, it's More. Divide → Drift Right, it's Diminished."**
> M–M–L–M and D–D–R–D: the letters match within each pair.
> *Why it sticks:* the initial letter of the operation matches the initial letter of the outcome.

### 3.3 Rounding to the nearest 10, 100, 1,000 and to one decimal place

**Definition.** To **round** a number is to replace it with the nearest "tidy" number to a stated accuracy, so it is easier to handle or to report.

**Key facts**

1. Rounding always needs a stated accuracy: "to the nearest 100", "to 1 decimal place".
2. The **deciding digit** is the digit immediately to the right of the place you are rounding to.
3. Deciding digit 0, 1, 2, 3, 4 → round **down** (leave the rounding digit alone).
4. Deciding digit 5, 6, 7, 8, 9 → round **up** (add 1 to the rounding digit).
5. Exactly halfway (a deciding digit of 5) rounds **up** by convention in Cambridge Primary.

**Rules**

- Rounding to the nearest 10/100/1,000: after deciding, replace every digit to the right with **zero**.
- Rounding to 1 decimal place: after deciding, **delete** every digit to the right (do not write zeros).
- Rounding up can cascade: 3,996 to the nearest 10 → 4,000; 9.97 to 1 d.p. → 10.0.

**Worked example**

Round 47,382.65 (a) to the nearest 1,000, (b) to the nearest 100, (c) to 1 decimal place.

(a) Nearest 1,000: rounding digit is 7 (thousands); deciding digit is 3 (hundreds) → round down → **47,000**
(b) Nearest 100: rounding digit is 3 (hundreds); deciding digit is 8 (tens) → round up → 47,400 → **47,400**
(c) 1 decimal place: rounding digit is 6 (tenths); deciding digit is 5 (hundredths) → round up → **47,382.7**

**Common errors**

- Rounding twice ("double rounding"): 4.46 → 4.5 → 5. Round **once**, from the original number.
- Writing zeros after the decimal point when rounding to 1 d.p.: 3.24 → 3.2, not 3.20 (though 3.20 is not *wrong* in value, it claims 2 d.p. accuracy).
- Looking at the wrong deciding digit — checking the last digit of the whole number instead of the one next door.

> **🧠 Mnemonic — the rounding decision**
> **"Five and above, give it a shove. Four and below, let it go."**
> Deciding digit 5–9 → round up. Deciding digit 0–4 → round down.
> *Why it sticks:* the classic playground rhyme; every Cambridge and CBSE classroom uses it.

> **🧠 Mnemonic — which digit decides?**
> **"The neighbour on the right decides."**
> Find the place you are rounding to; the digit immediately right of it is the only one that votes.
> *Why it sticks:* stops learners scanning the whole number for a 5.

### 3.4 Comparing and ordering numbers, including decimals

**Definition.** To **compare** is to say which of two numbers is greater; to **order** is to arrange several numbers by size, either **ascending** (smallest first) or **descending** (largest first).

**Key facts**

1. Symbols: `>` greater than, `<` less than, `=` equal to, `≥` at least, `≤` at most.
2. For whole numbers, more digits means a bigger number (with no leading zeros).
3. For decimals, **more digits does not mean bigger**: 0.7 > 0.65.
4. Equalising the number of decimal places by adding trailing zeros never changes the value: 0.7 = 0.70 = 0.700.
5. Negative numbers are always smaller than positives.

**Rules**

- **Compare from the left.** Match the columns, then find the first column where the digits differ. That column decides.
- Line up the **decimal points**, not the last digits.
- Pad with trailing zeros so all numbers have the same number of decimal places before comparing.

**Worked example**

Put in ascending order: 3.5, 3.05, 3.55, 3.045, −3.5

Step 1 — the negative is smallest: −3.5 first.
Step 2 — pad the rest to 3 decimal places: 3.500 · 3.050 · 3.550 · 3.045
Step 3 — compare column by column (all have 3 ones):
 tenths: 5, 0, 5, 0 → the two starting 3.0… are smaller
 among 3.050 and 3.045: hundredths 5 vs 4 → 3.045 < 3.050
 among 3.500 and 3.550: hundredths 0 vs 5 → 3.500 < 3.550

Answer: **−3.5 < 3.045 < 3.05 < 3.5 < 3.55**

**Common errors**

- "Longer is larger": choosing 3.045 over 3.5 because it has more digits.
- Comparing from the right-hand end instead of the left.
- Muddling `<` and `>`. The **open mouth eats the bigger number**; the point points at the smaller one.

> **🧠 Mnemonic — the inequality symbols**
> **"The crocodile eats the bigger fish."**
> 7 > 3 — the open jaws face 7.
> *Why it sticks:* universal, visual, and it works in any orientation.

> **🧠 Mnemonic — comparing decimals**
> **"Pad, don't count."**
> Pad every number to the same number of decimal places with zeros; never judge by how many digits it has.
> *Why it sticks:* it names the single most common Stage 5 decimal error and gives the fix in three words.

---

## Unit 4 — Number › Fractions, decimals, percentages, ratio and proportion

### 4.1 Equivalence between fractions, decimals and percentages

**Definition.** A **fraction**, a **decimal** and a **percentage** are three ways of writing the same part of a whole. A **percentage** means "out of 100" (*per cent* = per hundred).

**Key facts — the conversion table every Stage 5 learner must know by heart**

| Fraction | Decimal | Percentage |
|---|---|---|
| 1/100 | 0.01 | 1% |
| 1/20 | 0.05 | 5% |
| 1/10 | 0.1 | 10% |
| 1/5 | 0.2 | 20% |
| 1/4 | 0.25 | 25% |
| 1/3 | 0.333… | 33⅓% |
| 2/5 | 0.4 | 40% |
| 1/2 | 0.5 | 50% |
| 3/5 | 0.6 | 60% |
| 2/3 | 0.666… | 66⅔% |
| 3/4 | 0.75 | 75% |
| 4/5 | 0.8 | 80% |
| 1 | 1.0 | 100% |

**Rules**

- Fraction → decimal: **divide the numerator by the denominator**. 3/8 = 3 ÷ 8 = 0.375
- Decimal → percentage: **× 100**. 0.375 × 100 = 37.5%
- Percentage → decimal: **÷ 100**. 64% = 0.64
- Percentage → fraction: write over 100 and simplify. 64% = 64/100 = 16/25
- Fraction → percentage directly: scale the denominator to 100 where possible. 7/20 = 35/100 = 35%

**Worked example**

Arrange in ascending order: 0.35, 3/8, 32%, 1/3

Convert everything to decimals:
- 0.35 = 0.350
- 3/8 = 3 ÷ 8 = 0.375
- 32% = 0.320
- 1/3 = 0.333…

Order: 0.320 < 0.333 < 0.350 < 0.375

Answer: **32% < 1/3 < 0.35 < 3/8**

**Common errors**

- Converting a decimal to a percentage by ÷ 100 instead of × 100. Percentages are the *bigger-looking* number.
- Writing 0.5% for one half. One half is **50%**; 0.5% is one two-hundredth.
- Treating 1/3 as 0.3. It is 0.333…, which is larger.

> **🧠 Mnemonic — direction of the ×100**
> **"Decimal to Percent: Point moves Past two places — it gets Plumper."**
> 0.42 → 42%. Percent to decimal is the reverse: 42% → 0.42.
> *Why it sticks:* the percentage always *looks* bigger, so the number must grow.

> **🧠 Mnemonic — fraction to decimal**
> **"Top dog goes into the house."**
> The numerator (top) goes *inside* the division bracket: 3/8 → 8)3.000
> *Why it sticks:* it fixes the one thing learners reverse — which number goes inside.

### 4.2 Simplifying fractions

**Definition.** To **simplify** (or *reduce*) a fraction is to write it with the smallest possible whole-number numerator and denominator, without changing its value. A fraction in this form is in its **lowest terms**.

**Key facts**

1. Dividing numerator *and* denominator by the same number never changes the value.
2. The fastest route is to divide by the **HCF** (highest common factor).
3. A fraction is fully simplified when the only common factor left is 1.
4. Common quick checks: both even → ÷2; both end in 0 or 5 → ÷5; digit sums both divisible by 3 → ÷3.

**Rules**

- Simplify: a/b = (a ÷ HCF) / (b ÷ HCF)
- Equivalent fractions are made by multiplying top and bottom by the same number: 2/3 = 4/6 = 6/9 = 20/30.
- **Whatever you do to the top, you must do to the bottom.**

**Worked example**

Simplify 84/126.

Step 1 — both even: 84/126 = 42/63
Step 2 — digit sums 4+2 = 6 and 6+3 = 9, both divisible by 3: 42/63 = 14/21
Step 3 — both divisible by 7: 14/21 = **2/3**

Faster route: HCF(84, 126) = 42. 84 ÷ 42 = 2; 126 ÷ 42 = 3 → **2/3** ✓

**Common errors**

- Subtracting the same number from top and bottom instead of dividing. 4/6 − 2 top and bottom gives 2/4, which is not equal to 4/6… it happens to be, but 5/7 → 3/5 shows the method fails. **Only multiplying and dividing preserve value.**
- Stopping too early: leaving 6/8 instead of going on to 3/4.
- Cancelling across an addition: in (3+4)/6 you cannot cancel the 3 with the 6.

> **🧠 Mnemonic — the golden rule of fractions**
> **"Same to the top, same to the bottom — times or divide, never plus."**
> *Why it sticks:* it states the rule *and* the exception in one breath.

### 4.3 Improper fractions and mixed numbers

**Definition.** A **proper fraction** has a numerator smaller than its denominator (3/5). An **improper fraction** has a numerator greater than or equal to its denominator (17/5). A **mixed number** is a whole number written alongside a proper fraction (3⅖).

**Key facts**

1. 17/5 and 3⅖ are the same quantity in two notations.
2. An improper fraction is sometimes called a *top-heavy* fraction.
3. Answers to Stage 5 problems are usually expected as **mixed numbers**, unless the question says otherwise.
4. For calculation, the improper form is usually easier; for reporting, the mixed form is clearer.

**Rules**

- **Improper → mixed:** divide numerator by denominator. Quotient = whole number, remainder = new numerator, denominator unchanged.
- **Mixed → improper:** (whole × denominator) + numerator, all over the denominator.

**Worked example**

(a) Convert 47/6 to a mixed number.
47 ÷ 6 = 7 remainder 5 → **7 ⁵⁄₆**

(b) Convert 4 ⅜ to an improper fraction.
(4 × 8) + 3 = 32 + 3 = 35 → **35/8**

Check: 35 ÷ 8 = 4 remainder 3 = 4⅜ ✓

**Common errors**

- Adding instead of multiplying in the mixed → improper conversion: writing 4 + 8 + 3 = 15/8. Multiply first.
- Changing the denominator during conversion. **The denominator never changes.**
- Writing 7 5/6 as 756 or 7·5/6. Use a clear space or a proper mixed-number layout.

> **🧠 Mnemonic — mixed number to improper fraction**
> **"Multiply, Add, Keep — MAK."**
> **M**ultiply the whole by the denominator · **A**dd the numerator · **K**eep the same denominator.
> *Why it sticks:* three steps, three letters, in the exact order performed.

> **🧠 Mnemonic — improper to mixed**
> **"Divide and the remainder rides on top."**
> 47/6 → 47 ÷ 6 = 7 r 5 → 7 with the 5 riding above the 6.
> *Why it sticks:* the word "rides" places the remainder physically where it goes.

### 4.4 Adding and subtracting fractions with related denominators

**Definition.** Two denominators are **related** when one is a multiple of the other (e.g. 3 and 12, 5 and 10, 8 and 4). Fractions can only be added or subtracted when the denominators are the **same**.

**Key facts**

1. Denominators must match before adding: 1/2 + 1/4 is *not* 2/6.
2. With related denominators you only need to change **one** fraction.
3. The matching denominator is the **LCM** — for related denominators, that is simply the larger one.
4. Always simplify the answer, and convert an improper answer to a mixed number.

**Rules**

- a/n + b/m (where m is a multiple of n, m = k×n): rewrite a/n as (a×k)/(k×n) = ak/m, then add numerators.
- **Add the numerators only. The denominator stays put.**
- For mixed numbers: add the wholes and the fractions separately, then regroup if the fraction part is improper.

**Worked example**

Calculate 2 ⅔ + 1 ⁵⁄₁₂.

Step 1 — denominators 3 and 12 are related (12 = 4 × 3). Convert: ⅔ = 8/12
Step 2 — wholes: 2 + 1 = 3
Step 3 — fractions: 8/12 + 5/12 = 13/12
Step 4 — 13/12 is improper: 13/12 = 1 1/12
Step 5 — regroup: 3 + 1 1/12 = **4 1/12**

**Common errors**

- Adding denominators as well as numerators: 1/2 + 1/4 = 2/6 ✗. The correct answer is 3/4.
- Forgetting to convert *both* parts of the fraction being changed: writing ⅔ = 8/12 correctly but then using 2/12.
- Leaving an improper fraction inside a mixed number: 3 13/12 is unfinished.

> **🧠 Mnemonic — the one rule for adding fractions**
> **"Same bottom, add the top — different bottom, make them match first."**
> *Why it sticks:* states the requirement and the fix together, so the illegal shortcut never gets a foothold.

### 4.5 Multiplying a fraction by a whole number

**Definition.** Multiplying a fraction by a whole number means taking that many copies of the fraction. ¾ × 5 means five lots of three-quarters.

**Key facts**

1. Multiplying by a whole number makes a proper fraction **bigger** (unlike multiplying by a fraction, which is Stage 6+).
2. The answer is often improper and should be converted to a mixed number.
3. "of" means multiply: ⅔ **of** 24 = ⅔ × 24.
4. Multiplication is commutative: ¾ × 5 = 5 × ¾.

**Rules**

- (a/b) × n = (a × n) / b — **multiply the numerator only**; the denominator stays.
- Alternatively, to find a fraction *of* a whole quantity: **divide by the denominator, multiply by the numerator**.

**Worked example**

(a) Calculate ⅗ × 7.
(3 × 7)/5 = 21/5 = **4 ⅕**

(b) A jug holds 840 ml. Rhea drinks ⅜ of it. How much does she drink?
840 ÷ 8 = 105 (that is one eighth)
105 × 3 = **315 ml**

Check: 315/840 = 3/8 ✓

**Common errors**

- Multiplying the denominator too: ⅗ × 7 = 21/35 ✗. That equals ⅗ again — a giveaway that the method was wrong.
- Doing "multiply by the denominator, divide by the numerator" — the operations swapped. Remember: **divide by the bottom first**.
- Leaving 21/5 as the final answer when a mixed number is expected.

> **🧠 Mnemonic — finding a fraction of an amount**
> **"Divide by the Down, times by the Top — DDTT."**
> ⅗ of 40 → 40 ÷ 5 = 8 → 8 × 3 = 24.
> *Why it sticks:* "Down" and "denominator" share the D, so the order can't invert.

### 4.6 Percentages of quantities

**Definition.** To find a **percentage of a quantity** is to find that many hundredths of it. 15% of 300 means 15 hundredths of 300.

**Key facts**

1. 10% = ÷ 10 · 50% = ÷ 2 · 25% = ÷ 4 · 20% = ÷ 5 · 1% = ÷ 100
2. 5% is half of 10%. 15% = 10% + 5%. 30% = 3 × 10%. 75% = 50% + 25%.
3. 100% of anything is the whole thing; 0% is nothing.
4. Percentages above 100% are possible (150% of 40 = 60) but are rare at Stage 5.

**Rules**

- Percentage of a quantity = (percentage ÷ 100) × quantity
- **Building-block method** (the one Cambridge Stage 5 favours): find 10% and 1%, then combine.

**Worked example**

A school of 480 pupils has 35% girls. How many girls?

Building-block method:
- 10% of 480 = 48
- 30% = 3 × 48 = 144
- 5% = half of 48 = 24
- 35% = 144 + 24 = **168 girls**

Check with the formula: (35 ÷ 100) × 480 = 0.35 × 480 = 168 ✓

**Common errors**

- Finding 10% by dividing by 100. 10% is one **tenth**, so divide by 10.
- Adding percentages of different totals: 20% of 50 plus 20% of 80 is not 20% of 130 in a problem where the totals mean different things.
- Giving the percentage as the answer instead of the quantity ("35" instead of "168").

> **🧠 Mnemonic — the percentage building blocks**
> **"Ten by ten, half for five, quarter for twenty-five."**
> 10% → ÷10 · 5% → half of the 10% · 25% → ÷4 · 50% → ÷2 · 1% → ÷100
> *Why it sticks:* every Stage 5 percentage can be built from these four blocks with no calculator.

### 4.7 Ratio and direct proportion in simple contexts

**Definition.** A **ratio** compares two or more quantities of the same kind, written with a colon: 3 : 5. **Direct proportion** means two quantities increase or decrease at the same rate — double one, double the other.

**Key facts**

1. 3 : 5 read aloud is "three to five".
2. A ratio compares **part to part**; a fraction compares **part to whole**. If red : blue = 3 : 5, then red is 3/8 of the total, not 3/5.
3. Ratios simplify like fractions: 12 : 18 = 2 : 3.
4. The order matters. 3 : 5 is not the same as 5 : 3.
5. Direct proportion problems are solved by the **unitary method**: find the value of one, then scale.

**Rules**

- **Sharing in a ratio a : b** — total parts = a + b; value of one part = amount ÷ total parts; then multiply.
- **Unitary method** — divide down to one, multiply up to many.
- If y is directly proportional to x, then y ÷ x is constant.

**Worked example**

(a) Share ₹720 between Aarav and Meera in the ratio 4 : 5.
Total parts = 4 + 5 = 9
One part = 720 ÷ 9 = ₹80
Aarav = 4 × 80 = **₹320** · Meera = 5 × 80 = **₹400**
Check: 320 + 400 = 720 ✓

(b) Seven identical notebooks cost ₹161. What do 12 cost?
One notebook = 161 ÷ 7 = ₹23
Twelve = 23 × 12 = **₹276**

**Common errors**

- Dividing by one of the ratio numbers instead of by their **sum**.
- Reading 4 : 5 as "4 out of 5". It is 4 out of 9.
- Reversing the two shares. Match each number to its name before calculating.

> **🧠 Mnemonic — sharing in a ratio**
> **"Add the parts, Divide the whole, Multiply back — ADM."**
> Add 4+5 = 9 · Divide 720 ÷ 9 = 80 · Multiply 80 × 4 and 80 × 5.
> *Why it sticks:* three letters, three steps, unbreakable order.

> **🧠 Mnemonic — the unitary method**
> **"Down to one, then up to many."**
> Divide to get the value of one item; multiply to get the value of however many you need.
> *Why it sticks:* describes the shape of the calculation as a dip then a climb.

> **🧠 Mnemonic — ratio vs fraction**
> **"Ratio splits, fraction shares."**
> Ratio 3 : 5 splits the group into parts (3 and 5). The fraction 3/8 shares out of the whole (8).
> *Why it sticks:* names the single commonest ratio mistake.

---

## Unit 5 — Number › Calculation

### 5.1 Mental and written addition and subtraction

**Definition.** **Mental methods** work with the number as a whole, using known facts and clever regrouping. **Written methods** (column addition and subtraction) work digit by digit in place-value columns.

**Key facts**

1. Addition is **commutative** (7 + 5 = 5 + 7) and **associative**. Subtraction is neither.
2. Number bonds to 10, 100 and 1,000 are the backbone of mental work: 37 + 63 = 100.
3. Column methods require the **decimal points and place-value columns to line up**.
4. When adding decimals with different numbers of places, pad with trailing zeros: 3.7 + 0.85 → 3.70 + 0.85.

**Rules — the four mental strategies Cambridge Stage 5 expects**

| Strategy | When to use | Example |
|---|---|---|
| **Partitioning** | Numbers split cleanly by place value | 456 + 237 = (400+200) + (50+30) + (6+7) = 693 |
| **Compensation** | One number is near a tidy number | 498 + 267 = 500 + 267 − 2 = 765 |
| **Counting on** | Subtraction with numbers close together | 502 − 497: count on 5 |
| **Near doubles** | The two numbers are almost equal | 36 + 37 = (36 × 2) + 1 = 73 |

**Worked example**

Calculate 6.4 − 2.87 by a written method.

```
   6.40
 − 2.87
 ------
```
Pad 6.4 as 6.40.
Hundredths: 0 − 7 → borrow. 10 − 7 = 3
Tenths: 3 − 8 → borrow. 13 − 8 = 5
Ones: 5 − 2 = 3
Answer: **3.53**

Check by addition: 3.53 + 2.87 = 6.40 ✓

**Common errors**

- Ragged decimal points in column work. Line up the **points**, not the right-hand edges.
- Subtracting the smaller digit from the larger regardless of position ("7 − 0 = 7" in the hundredths column above) instead of exchanging.
- Forgetting to reduce the digit you borrowed from.

> **🧠 Mnemonic — checking a subtraction**
> **"Add it back and you should be back."**
> Answer + the number you subtracted = the number you started with.
> *Why it sticks:* it is a genuine, fast, self-marking check that costs ten seconds.

> **🧠 Mnemonic — decimal column work**
> **"Points in a pillar."**
> Every decimal point must sit vertically above the next, like a pillar down the page.
> *Why it sticks:* the visual image of a straight column catches ragged setting-out immediately.

### 5.2 Multiplication of two- and three-digit numbers

**Definition.** **Long multiplication** (the formal written method) multiplies each digit of one number by each digit of the other, keeping place value with partial products.

**Key facts**

1. Times-table facts to 10 × 10 must be instant; Stage 5 formal methods break down without them.
2. Multiplying by a two-digit number produces **two partial products**; by a three-digit number, **three**.
3. Each new partial product shifts one place to the left because it is a multiple of 10, 100, …
4. The **grid (area) method** and long multiplication give the same answer; the grid makes the place value visible.

**Rules**

- Long multiplication of a × bc:
  1. Multiply a by the ones digit of the second number.
  2. Write a **0 place holder**, then multiply a by the tens digit.
  3. Add the partial products.
- Estimate first by rounding, so you can spot an answer that is ten times out.

**Worked example**

Calculate 346 × 27.

*Estimate:* 350 × 30 = 10,500 — expect an answer around ten and a half thousand.

Grid method:

| × | 300 | 40 | 6 |
|---|---|---|---|
| **20** | 6,000 | 800 | 120 |
| **7** | 2,100 | 280 | 42 |

Sum: 6,000 + 800 + 120 + 2,100 + 280 + 42 = **9,342**

Long multiplication check:
```
    346
  ×  27
  -----
   2422   (346 × 7)
   6920   (346 × 20)
  -----
   9342
```
Answer **9,342**, close to the estimate of 10,500 ✓

**Common errors**

- Omitting the place-holder zero on the second row, which makes the answer far too small.
- Adding the carry before multiplying instead of after. Multiply the digits first, *then* add the carried figure.
- Not estimating, so a factor-of-ten error goes unnoticed.

> **🧠 Mnemonic — the long-multiplication place holder**
> **"Tens row? Zero first."**
> Before multiplying by the tens digit, write a 0 in the ones column of that row.
> *Why it sticks:* it is a single instruction attached to the exact moment the mistake happens.

> **🧠 Mnemonic — always estimate**
> **"Guess before you press."**
> Round and estimate before doing the formal method, so you know roughly what the answer must be.
> *Why it sticks:* rhyme, and it catches the biggest category of Stage 5 marks lost.

### 5.3 Short and long division, with remainders as fractions or decimals

**Definition.** **Division** shares a quantity into equal groups or finds how many groups fit. **Short division** ("bus stop") divides by a single digit; **long division** divides by a two-digit number, showing the subtraction steps.

**Key facts**

1. Vocabulary: in 154 ÷ 7 = 22, **154** is the dividend, **7** the divisor, **22** the quotient.
2. A **remainder** is what is left over when the division is not exact.
3. A remainder can be expressed three ways: as `r 3`, as the fraction **remainder/divisor**, or as a decimal by continuing the division after the decimal point.
4. Division is **not** commutative: 20 ÷ 4 ≠ 4 ÷ 20.
5. Dividing by 1 leaves the number unchanged; dividing by itself gives 1; **dividing by zero is undefined**.

**Rules**

- Short division: work left to right, carrying each remainder into the next column as a "little number".
- Remainder as fraction: quotient + (remainder ÷ divisor), simplified.
- Remainder as decimal: add a decimal point and zeros to the dividend and keep going.
- **Context decides the form.** "How many full buses?" → round down. "How many buses needed?" → round up. "Share the money equally" → decimal.

**Worked example**

Calculate 458 ÷ 8, giving the answer (a) with a remainder, (b) as a mixed number, (c) as a decimal.

Short division:
```
     0 5 7 r2
 8 )4 5⁵8²
```
- 4 ÷ 8 = 0 r 4 → carry 4 → 45
- 45 ÷ 8 = 5 r 5 → carry 5 → 58
- 58 ÷ 8 = 7 r 2

(a) **57 r 2**
(b) 57 + 2/8 = 57 + ¼ = **57 ¼**
(c) Continue: 2 → 20 tenths; 20 ÷ 8 = 2 r 4 → 40 hundredths; 40 ÷ 8 = 5 → **57.25**

All three are the same number ✓

**Common errors**

- Reversing dividend and divisor: setting up 8 ÷ 458.
- Dropping the leading zero place-holder and getting a quotient with the wrong number of digits.
- Writing "r 2" when the question asked for a decimal, or leaving 2/8 unsimplified.
- Rounding down when the context requires rounding up (the classic "how many buses?" trap).

> **🧠 Mnemonic — the short-division steps**
> **DMSB — "Dad, Mum, Sister, Brother."**
> **D**ivide · **M**ultiply · **S**ubtract · **B**ring down
> Then repeat for the next digit.
> *Why it sticks:* a family walking in order; the classic long-division mnemonic, used worldwide.

> **🧠 Mnemonic — what to do with a remainder**
> **"Buses up, boxes down, money decimal."**
> "How many buses are needed?" → round **up**. "How many full boxes?" → round **down**. "Share ₹ equally" → give a **decimal**.
> *Why it sticks:* three concrete contexts cover almost every Stage 5 remainder question.

### 5.4 Order of operations

**Definition.** The **order of operations** is the agreed sequence in which a calculation with more than one operation must be carried out, so that everybody gets the same answer.

**Key facts**

1. The agreed order: **Brackets → Orders (indices/powers) → Division and Multiplication → Addition and Subtraction**.
2. Division and multiplication rank **equally** — do them left to right.
3. Addition and subtraction also rank equally — left to right.
4. Different countries teach the same rule under different names: BODMAS (UK/India), BIDMAS, PEMDAS (US). The rule is identical.

**Rules**

- 3 + 4 × 5 = 3 + 20 = 23 (**not** 35)
- (3 + 4) × 5 = 7 × 5 = 35
- 20 − 8 ÷ 2 = 20 − 4 = 16
- 24 ÷ 6 × 2 = 4 × 2 = 8 (left to right — **not** 24 ÷ 12)
- 10 − 4 + 3 = 6 + 3 = 9 (left to right — **not** 10 − 7)

**Worked example**

Calculate 6 + 3 × (10 − 4)² ÷ 9

1. **B**rackets: (10 − 4) = 6 → 6 + 3 × 6² ÷ 9
2. **O**rders: 6² = 36 → 6 + 3 × 36 ÷ 9
3. **D/M** left to right: 3 × 36 = 108 → 6 + 108 ÷ 9; then 108 ÷ 9 = 12 → 6 + 12
4. **A/S**: 6 + 12 = **18**

**Common errors**

- Doing all the multiplication before all the division, when the division came first from the left.
- Doing addition before subtraction for the same reason.
- Ignoring brackets inside brackets. Work from the **innermost** outwards.

> **🧠 Mnemonic — the order of operations**
> **BODMAS**
> **B** — Brackets
> **O** — Orders (powers, square numbers, roots)
> **DM** — Division and Multiplication, **left to right, equal rank**
> **AS** — Addition and Subtraction, **left to right, equal rank**
> *Why it sticks:* the international standard. Say the DM and AS as **pairs**, never as four separate steps — that single habit prevents the commonest error.

### 5.5 Factors, multiples, primes and composite numbers

**Definition.**
- A **factor** of a number divides into it exactly, with no remainder.
- A **multiple** of a number is the result of multiplying it by a whole number.
- A **prime number** has exactly **two** factors: 1 and itself.
- A **composite number** has **more than two** factors.

**Key facts**

1. Primes below 50: **2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47**.
2. **2 is the only even prime.** Every other even number has 2 as a third factor.
3. **1 is neither prime nor composite** — it has only one factor.
4. Factors come in **pairs**: for 36 → (1,36) (2,18) (3,12) (4,9) (6,6). Because of the (6,6) pair, 36 has an odd number of factors — that is true of every square number.
5. **HCF** = highest common factor (the biggest number dividing both). **LCM** = lowest common multiple (the smallest number both divide into).

**Rules — divisibility tests**

| Divisible by | Test |
|---|---|
| 2 | Last digit is 0, 2, 4, 6 or 8 |
| 3 | Digit sum is divisible by 3 |
| 4 | Last two digits form a number divisible by 4 |
| 5 | Last digit is 0 or 5 |
| 6 | Divisible by 2 **and** by 3 |
| 9 | Digit sum is divisible by 9 |
| 10 | Last digit is 0 |

**Worked example**

(a) List all factors of 48 and say whether it is prime or composite.
Pairs: (1,48) (2,24) (3,16) (4,12) (6,8)
Factors: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48 — ten factors, so **composite**.

(b) Find the HCF and LCM of 12 and 18.
Factors of 12: 1, 2, 3, 4, 6, 12 · Factors of 18: 1, 2, 3, 6, 9, 18 → common: 1, 2, 3, 6 → **HCF = 6**
Multiples of 12: 12, 24, **36**, 48 · Multiples of 18: 18, **36**, 54 → **LCM = 36**
Check: HCF × LCM = 6 × 36 = 216 = 12 × 18 ✓

**Common errors**

- Calling 1 a prime. It is not — a prime needs *exactly two* factors.
- Calling 2 composite because it is even. 2 is prime.
- Muddling factors and multiples. Factors are **few and small**; multiples are **many and large**.

> **🧠 Mnemonic — factors vs multiples**
> **"Factors are Few and Fit inside; Multiples are Many and Move outside."**
> Factors of 12: only six of them, all ≤ 12. Multiples of 12: endless, all ≥ 12.
> *Why it sticks:* alliteration on F and M does the whole job.

> **🧠 Mnemonic — the primes to 50**
> **"2, 3, 5, 7 — 11, 13, 17, 19 — 23, 29 — 31, 37 — 41, 43, 47."**
> Chant in decade-groups: *four in the first ten, four in the teens, two in the twenties, two in the thirties, three in the forties.*
> *Why it sticks:* the "4-4-2-2-3" shape lets you check you haven't dropped one.

> **🧠 Mnemonic — divisibility by 3 and 9**
> **"Add the digits and ask again."**
> For 471: 4 + 7 + 1 = 12, and 12 is divisible by 3, so 471 is too.
> *Why it sticks:* the same trick serves both 3 and 9, so it is one rule, not two.

---

## Unit 6 — Number › Money

### 6.1 Money problems, including profit and loss contexts

**Definition.** **Cost price (CP)** is what an item cost the seller. **Selling price (SP)** is what the buyer pays. If SP > CP there is a **profit**; if CP > SP there is a **loss**.

**Key facts**

1. Money is written to **two decimal places**: ₹45.50, not ₹45.5, in a money answer.
2. 100 paise = ₹1. In Cambridge's own materials the unit is generic ($ or ¢), but the arithmetic is identical.
3. Profit = SP − CP · Loss = CP − SP. Both are always written as positive amounts, with the word "profit" or "loss".
4. Profit percentage is calculated **on the cost price**: Profit % = (Profit ÷ CP) × 100.
5. A **discount** reduces the marked price: Sale price = Marked price − Discount.

**Rules**

| Quantity | Formula |
|---|---|
| Profit | SP − CP |
| Loss | CP − SP |
| Profit % | (Profit ÷ CP) × 100 |
| Loss % | (Loss ÷ CP) × 100 |
| Selling price after discount | MP − (Discount % of MP) |
| Total bill | Σ (quantity × rate) |
| Change | Amount paid − total bill |

**Worked example**

A shopkeeper buys 15 water bottles for ₹1,200 in total and sells each for ₹95.

1. CP of one bottle = 1,200 ÷ 15 = ₹80
2. SP of one bottle = ₹95
3. Profit per bottle = 95 − 80 = ₹15
4. Total profit = 15 × 15 = **₹225**
5. Profit % = (15 ÷ 80) × 100 = 0.1875 × 100 = **18.75%**

Check: total SP = 15 × 95 = ₹1,425; 1,425 − 1,200 = ₹225 ✓

**Common errors**

- Calculating profit percentage on the **selling** price. Stage 5 convention: always on the **cost** price.
- Writing ₹45.5 instead of ₹45.50 in a money answer.
- Mixing rupees and paise in one column without converting: ₹4 + 60 p must become ₹4.60.
- Forgetting to multiply the per-item profit by the number of items.

> **🧠 Mnemonic — profit or loss?**
> **"Sold high, profit in the sky. Sold low, loss below."**
> SP > CP ⇒ profit. SP < CP ⇒ loss.
> *Why it sticks:* the up/down image maps straight onto the inequality.

> **🧠 Mnemonic — what percentage is based on**
> **"Percentage sits on Cost."**
> The denominator in a profit % or loss % is always the **cost price**.
> *Why it sticks:* it names the denominator directly, which is the only decision in the calculation.

> **🧠 Mnemonic — money answers**
> **"Two places, always."**
> Money is written with exactly two decimal places: ₹7.00, ₹7.50, ₹7.05.
> *Why it sticks:* short enough to become a reflex when writing the final line.

---

## Unit 7 — Geometry and Measure › Time

### 7.1 Reading and interpreting 12-hour and 24-hour time

**Definition.** The **12-hour clock** counts 1 to 12 twice a day and needs **a.m.** (*ante meridiem*, before noon) or **p.m.** (*post meridiem*, after noon). The **24-hour clock** counts 00:00 to 23:59 once a day and needs no suffix.

**Key facts**

1. Midnight = 00:00 (start of the day) or 24:00 (end of the day). Noon = 12:00.
2. 12-hour times from 1 p.m. onwards: **add 12** to get 24-hour time. 4:30 p.m. → 16:30.
3. 24-hour times from 13:00 onwards: **subtract 12** to get 12-hour time. 21:45 → 9:45 p.m.
4. 24-hour times are always written with **four digits and a colon**: 09:05, not 9:5.
5. 12:15 a.m. is a quarter past midnight = 00:15. 12:15 p.m. is a quarter past noon = 12:15. This is the pair learners reverse most often.

**Rules**

| 12-hour | 24-hour |
|---|---|
| 12:00 midnight | 00:00 |
| 6:00 a.m. | 06:00 |
| 12:00 noon | 12:00 |
| 1:00 p.m. | 13:00 |
| 7:20 p.m. | 19:20 |
| 11:59 p.m. | 23:59 |

**Worked example**

A train leaves at 6:40 p.m. and the schedule board shows arrival at 23:05. Write the departure in 24-hour time and the arrival in 12-hour time.

- Departure: 6:40 p.m. → 6 + 12 = 18 → **18:40**
- Arrival: 23:05 → 23 − 12 = 11 → **11:05 p.m.**

**Common errors**

- Writing 12:30 p.m. as 24:30. Afternoon starts at 12:00, so 12:30 p.m. is **12:30**.
- Writing 8:15 a.m. as 8:15 in 24-hour form without the leading zero. It must be **08:15**.
- Adding 12 to a morning time. Only p.m. times need the +12.

> **🧠 Mnemonic — a.m. vs p.m.**
> **"A.M. = After Midnight · P.M. = Past Midday."**
> *Why it sticks:* the initials match the meaning even though they come from Latin, so no translation is needed.

> **🧠 Mnemonic — converting to 24-hour time**
> **"Afternoon adds twelve; morning just pads a zero."**
> 3:00 p.m. → 15:00 (add 12). 3:00 a.m. → 03:00 (pad with 0).
> *Why it sticks:* two cases, one line, and it names the leading-zero rule that examiners mark.

### 7.2 Time intervals, timetables and calendars

**Definition.** A **time interval** is the length of time between two moments. A **timetable** presents scheduled times in rows and columns. A **calendar** organises days into weeks, months and years.

**Key facts**

1. Time is **base 60**, not base 10: 1 hour = 60 minutes, 1 minute = 60 seconds.
2. Days in the months: 31 in Jan, Mar, May, Jul, Aug, Oct, Dec; 30 in Apr, Jun, Sep, Nov; 28 in Feb (29 in a leap year).
3. A common year has 365 days; a leap year has 366.
4. **Leap-year rule:** divisible by 4 → leap, **unless** divisible by 100, **unless also** divisible by 400. So 1900 was not a leap year; 2000 was. 2024 and 2028 are.
5. In a timetable, each **column** is usually one bus/train and each **row** one stop.

**Rules**

- **Time interval by bridging:** count up to the next whole hour, then in whole hours, then the remaining minutes.
- Adding times: add minutes; if the total is 60 or more, exchange 60 minutes for 1 hour.
- Subtracting times: borrow **60**, not 10.

**Worked example**

A film starts at 17:45 and runs for 2 hours 50 minutes. When does it end? And how long is it from the start of the film to 22:10?

*End time:* 17:45 + 2 h = 19:45; 19:45 + 50 min → 19:45 + 15 min = 20:00, then 35 min more = **20:35**

*Interval 17:45 → 22:10:*
- 17:45 → 18:00 = 15 min
- 18:00 → 22:00 = 4 hours
- 22:00 → 22:10 = 10 min
Total = **4 hours 25 minutes**

**Common errors**

- Subtracting times as if they were decimals: 3.20 − 1.45 treated in base 10 gives 1.75, but 3:20 − 1:45 = **1 h 35 min**.
- Writing 1.5 hours as "1 hour 50 minutes". It is 1 hour **30** minutes.
- Reading across the wrong row of a timetable. Use a ruler or a finger.

> **🧠 Mnemonic — days in each month**
> **"Thirty days hath September, April, June and November. All the rest have thirty-one, excepting February alone: twenty-eight days clear, and twenty-nine in each leap year."**
> *Why it sticks:* the standard English calendar rhyme, four centuries old. The knuckle method is the backup: knuckles = 31, dips = 30.

> **🧠 Mnemonic — the leap-year rule**
> **"Four is the door, hundred is the wall, four hundred is the key."**
> Divisible by 4 → in. Divisible by 100 → blocked. Divisible by 400 → in after all.
> *Why it sticks:* three images in the order the three tests are applied.

> **🧠 Mnemonic — time borrows differently**
> **"Time borrows sixty; money borrows a hundred."**
> When subtracting 3:20 − 1:45, borrow 60 minutes from the hour.
> *Why it sticks:* pairs the unfamiliar base-60 rule with the familiar base-100 one.

### 7.3 Converting between units of time

**Definition.** Converting between units of time means expressing the same duration in a different unit, using the fixed relationships between seconds, minutes, hours, days, weeks, months and years.

**Key facts**

| Relationship | Value |
|---|---|
| 1 minute | 60 seconds |
| 1 hour | 60 minutes = 3,600 seconds |
| 1 day | 24 hours = 1,440 minutes |
| 1 week | 7 days |
| 1 fortnight | 14 days |
| 1 year | 12 months = 52 weeks (approx.) = 365 days |
| 1 leap year | 366 days |
| 1 decade | 10 years |
| 1 century | 100 years |
| 1 millennium | 1,000 years |

**Rules**

- **Bigger unit → smaller unit: multiply.** Hours to minutes: × 60.
- **Smaller unit → bigger unit: divide.** Seconds to minutes: ÷ 60.
- Convert one step at a time. Seconds → hours means ÷ 60 then ÷ 60 again, not ÷ 120.
- A fractional answer in time is usually converted back to mixed units: 2.25 hours = 2 hours 15 minutes.

**Worked example**

(a) How many seconds in 2 hours 15 minutes?
2 h 15 min = (2 × 60) + 15 = 135 minutes
135 × 60 = **8,100 seconds**

(b) Express 500 minutes in hours and minutes.
500 ÷ 60 = 8 remainder 20 → **8 hours 20 minutes**

**Common errors**

- Using 100 instead of 60. 1.5 hours is 90 minutes, not 150.
- Converting 0.25 hours to "25 minutes". It is a quarter of 60 = **15 minutes**.
- Doing a two-step conversion in one multiplication with the wrong number.

> **🧠 Mnemonic — direction of a unit conversion**
> **"Big to small, multiply and it'll grow tall. Small to big, divide and it'll shrink."**
> Hours → minutes: ×60 (the number gets bigger). Minutes → hours: ÷60.
> *Why it sticks:* the answer's size tells you instantly whether you chose the right operation.

---

## Unit 8 — Geometry and Measure › Geometrical reasoning, shapes and measurements

### 8.1 Properties of 2-D shapes: triangles

**Definition.** A **triangle** is a closed 2-D shape with three straight sides, three vertices and three interior angles.

**Key facts**

| Type | Sides | Angles | Symmetry |
|---|---|---|---|
| **Equilateral** | all 3 equal | all 60° | 3 lines, order-3 rotation |
| **Isosceles** | 2 equal | 2 equal (base angles) | 1 line |
| **Scalene** | all different | all different | none |
| **Right-angled** | any | one angle = 90° | 0 or 1 line |

1. The interior angles of any triangle add to **180°**.
2. A triangle can be right-angled *and* isosceles (angles 90°, 45°, 45°) or right-angled *and* scalene.
3. A triangle cannot have two right angles — that would already use 180°.
4. The longest side is always opposite the largest angle.

**Rules**

- Angle sum: a + b + c = 180°
- In an isosceles triangle, the two angles opposite the equal sides are equal.
- **Triangle inequality:** the two shorter sides together must be longer than the longest side, or the triangle cannot close.

**Worked example**

An isosceles triangle has an apex angle of 36°. Find the base angles.

Angle sum = 180°
Remaining for the two equal base angles = 180 − 36 = 144°
Each base angle = 144 ÷ 2 = **72°**

Check: 36 + 72 + 72 = 180 ✓

**Common errors**

- Assuming "isosceles" means the two equal angles are always at the bottom. They are the two opposite the equal sides, wherever the triangle is drawn.
- Classifying by sides when the question asks about angles, or vice versa. A triangle has **both** a side-name and an angle-name.
- Believing a drawing that is not to scale. Work from the marked values, not the picture.

> **🧠 Mnemonic — triangle types by sides**
> **"Equal-lateral, I-sos-two, Scalene-none."**
> **Equi**lateral = all three equal · **Iso**sceles = two equal ("iso" = same, and there are two of them) · **Scalene** = zero equal.
> *Why it sticks:* the count 3–2–0 is embedded in the sound of each name.

> **🧠 Mnemonic — angle sum of a triangle**
> **"Tear the corners, make a straight line."**
> Tear the three corners off a paper triangle and place them together: they form a straight line = 180°.
> *Why it sticks:* it is a proof you can do with your hands, so the fact is never in doubt.

### 8.2 Properties of 2-D shapes: quadrilaterals

**Definition.** A **quadrilateral** is a closed 2-D shape with four straight sides. Its interior angles always add to **360°**.

**Key facts**

| Quadrilateral | Sides | Angles | Parallel sides | Diagonals | Lines of symmetry |
|---|---|---|---|---|---|
| **Square** | 4 equal | 4 × 90° | 2 pairs | equal, bisect at 90° | 4 |
| **Rectangle** | opposite pairs equal | 4 × 90° | 2 pairs | equal, bisect | 2 |
| **Rhombus** | 4 equal | opposite equal | 2 pairs | bisect at 90° | 2 |
| **Parallelogram** | opposite pairs equal | opposite equal | 2 pairs | bisect | 0 |
| **Trapezium** | no rule | no rule | exactly 1 pair | — | 0 (1 if isosceles) |
| **Kite** | 2 adjacent pairs equal | 1 pair of opposite equal | none | cross at 90° | 1 |

1. A square is a special rectangle, a special rhombus **and** a special parallelogram.
2. A rhombus is a "pushed-over square"; a parallelogram is a "pushed-over rectangle".
3. Angle sum = 360° for every quadrilateral, however irregular.
4. In a parallelogram, co-interior angles (next to each other along a side) add to 180°.

**Rules**

- a + b + c + d = 360° for any quadrilateral.
- A quadrilateral can be split into **two triangles**, which is why 2 × 180° = 360°.

**Worked example**

Three angles of a quadrilateral are 85°, 100° and 62°. Find the fourth.

360 − (85 + 100 + 62) = 360 − 247 = **113°**

Check: 85 + 100 + 62 + 113 = 360 ✓

**Common errors**

- Saying a square is "not a rectangle". It is — it satisfies every rectangle property.
- Giving a parallelogram lines of symmetry. It has **rotational** symmetry of order 2 but no reflective lines (unless it is also a rhombus or rectangle).
- Using 180° for a quadrilateral angle sum.

> **🧠 Mnemonic — the quadrilateral family**
> **"Square Rules Really Precise Thin Kites"**
> **S**quare · **R**ectangle · **R**hombus · **P**arallelogram · **T**rapezium · **K**ite
> *Why it sticks:* the order runs from most-regular to least-regular, which is also the order of decreasing symmetry (4, 2, 2, 0, 0, 1).

> **🧠 Mnemonic — angle sum of any polygon**
> **"Cut it into triangles and count them."**
> Quadrilateral → 2 triangles → 360°. Pentagon → 3 triangles → 540°. Hexagon → 4 → 720°.
> *Why it sticks:* one method replaces a table of memorised sums.

### 8.3 Regular and irregular polygons

**Definition.** A **polygon** is a closed 2-D shape made only of straight sides. It is **regular** if all its sides are equal *and* all its angles are equal; otherwise it is **irregular**.

**Key facts**

| Sides | Name | Interior angle sum | Regular interior angle |
|---|---|---|---|
| 3 | Triangle | 180° | 60° |
| 4 | Quadrilateral | 360° | 90° |
| 5 | Pentagon | 540° | 108° |
| 6 | Hexagon | 720° | 120° |
| 7 | Heptagon | 900° | ≈128.6° |
| 8 | Octagon | 1080° | 135° |
| 9 | Nonagon | 1260° | 140° |
| 10 | Decagon | 1440° | 144° |

1. A regular polygon with *n* sides has *n* lines of symmetry and rotational symmetry of order *n*.
2. Both conditions are needed for "regular": a rhombus has equal sides but unequal angles, so it is irregular.
3. A **concave** polygon has at least one interior angle greater than 180° (a "dent"); a **convex** polygon has none.

**Rules**

- Interior angle sum of an n-sided polygon = **(n − 2) × 180°**
- One interior angle of a **regular** n-gon = (n − 2) × 180° ÷ n
- Exterior angles of any polygon always sum to **360°**.

**Worked example**

Find one interior angle of a regular octagon.

n = 8
Sum = (8 − 2) × 180 = 6 × 180 = 1,080°
Each angle = 1,080 ÷ 8 = **135°**

Check via exterior angles: each exterior angle = 360 ÷ 8 = 45°, and 180 − 45 = 135° ✓

**Common errors**

- Calling any six-sided shape a "regular hexagon". Regular means equal sides **and** equal angles.
- Using n × 180 instead of (n − 2) × 180.
- Confusing pentagon (5) with hexagon (6) — the Greek roots settle it.

> **🧠 Mnemonic — polygon names by side count**
> **"Try Quietly Pushing Her Home On Nice Days"**
> **Tri**angle 3 · **Quad**rilateral 4 · **Pent**agon 5 · **Hex**agon 6 · **Hept**agon 7 · **Oct**agon 8 · **Non**agon 9 · **Dec**agon 10
> *Why it sticks:* the initial letters follow the Greek stems in strict numerical order.

> **🧠 Mnemonic — the definition of "regular"**
> **"Regular needs both: equal sides AND equal angles."**
> A rhombus fails on angles; a rectangle fails on sides.
> *Why it sticks:* it flags the two classic counter-examples in the same breath.

### 8.4 Properties of 3-D shapes: nets, faces, edges and vertices

**Definition.** A **3-D shape** (solid) has length, width and height. A **face** is a flat surface, an **edge** is where two faces meet, a **vertex** is where edges meet (plural: vertices). A **net** is the 2-D pattern that folds up into the solid.

**Key facts**

| Solid | Faces | Edges | Vertices |
|---|---|---|---|
| Cube | 6 (all squares) | 12 | 8 |
| Cuboid | 6 (rectangles) | 12 | 8 |
| Triangular prism | 5 | 9 | 6 |
| Square-based pyramid | 5 | 8 | 5 |
| Tetrahedron (triangular pyramid) | 4 | 6 | 4 |
| Cylinder | 3 (2 flat + 1 curved) | 2 curved | 0 |
| Cone | 2 (1 flat + 1 curved) | 1 curved | 1 apex |
| Sphere | 1 curved | 0 | 0 |

1. **Prisms** have the same cross-section all the way through and are named after that cross-section.
2. **Pyramids** taper to a single apex and are named after their base.
3. A cube has **11 distinct nets**.
4. **Euler's formula** for polyhedra: F + V − E = 2. Cube: 6 + 8 − 12 = 2 ✓

**Rules**

- To test whether a net folds into a cube: it must have exactly 6 squares, and no four squares may form a 2 × 2 block.
- Surface area of a cuboid = 2(lw + lh + wh).

**Worked example**

A triangular prism has 5 faces and 6 vertices. Use Euler's formula to find the number of edges.

F + V − E = 2
5 + 6 − E = 2
11 − E = 2
E = **9** ✓ (matches the table)

**Common errors**

- Counting the curved surface of a cylinder as an edge or a face wrongly — Cambridge Stage 5 counts it as 1 curved face and 2 curved edges.
- Saying a cube has 8 faces (confusing faces with vertices).
- Assuming any arrangement of six squares is a cube net. A 2 × 2 block of squares makes overlapping faces.

> **🧠 Mnemonic — faces, edges, vertices**
> **"Faces are Flat, Edges are Lines, Vertices are Points."**
> F–flat · E–edge/line · V–vertex/point (V looks like a sharp corner).
> *Why it sticks:* the letter V is literally the shape of a corner.

> **🧠 Mnemonic — Euler's formula**
> **"Faces plus Vertices, minus Edges, is always Two."**
> F + V − E = 2, for every polyhedron.
> *Why it sticks:* it is a self-check you can run on any solid in ten seconds.

> **🧠 Mnemonic — prisms vs pyramids**
> **"Prisms keep going, pyramids come to a point."**
> A prism has a constant cross-section; a pyramid narrows to an apex.
> *Why it sticks:* one image each, and it also explains why prisms and pyramids are named after their cross-section/base.

### 8.5 Angles: acute, right, obtuse, reflex and straight

**Definition.** An **angle** is the amount of turn between two lines meeting at a point. It is measured in **degrees (°)**; one full turn is 360°.

**Key facts**

| Angle type | Size |
|---|---|
| **Acute** | greater than 0° and less than 90° |
| **Right** | exactly 90° |
| **Obtuse** | greater than 90° and less than 180° |
| **Straight** | exactly 180° |
| **Reflex** | greater than 180° and less than 360° |
| **Full turn** | exactly 360° |

1. A right angle is marked with a small **square**, not an arc.
2. A reflex angle and its "inside" angle add to 360°.
3. Quarter turn = 90°, half turn = 180°, three-quarter turn = 270°.
4. Angles are named by three letters with the vertex in the middle: ∠ABC has its vertex at B.

**Rules**

- Reflex angle = 360° − the corresponding non-reflex angle.
- Angles are classified by size alone, regardless of how the shape is oriented on the page.

**Worked example**

The non-reflex angle at a point is 145°. Classify it, and find and classify the reflex angle.

145° is between 90° and 180° → **obtuse**
Reflex angle = 360 − 145 = **215°**, which is between 180° and 360° → **reflex** ✓

**Common errors**

- Calling a 180° angle "reflex". It is **straight**; reflex starts *above* 180°.
- Reading the reflex angle straight off a protractor. A standard protractor only goes to 180° — measure the non-reflex angle and subtract from 360°.
- Judging angle type by how big the drawn arms are. The arm length is irrelevant; only the turn matters.

> **🧠 Mnemonic — the angle types in size order**
> **"A Right Old Straight Reflex" — A cute little angle grows up.**
> **A**cute (<90) → **R**ight (=90) → **O**btuse (90–180) → **S**traight (=180) → **R**eflex (180–360)
> *Why it sticks:* the letters run in strict increasing size order, so the sequence itself encodes the boundaries.

> **🧠 Mnemonic — acute vs obtuse**
> **"A cute angle is a small, cute one. An obtuse person is big and blunt."**
> *Why it sticks:* the two words are the only pair learners swap, and this fixes both at once.

### 8.6 Estimating, measuring and drawing angles with a protractor

**Definition.** A **protractor** is a semicircular instrument marked 0°–180° in both directions, used to measure and draw angles.

**Key facts**

1. A protractor has **two scales** — an outer one running left-to-right and an inner one running right-to-left.
2. The **centre point (origin)** of the protractor must sit exactly on the vertex of the angle.
3. The **base line (0° line)** must lie exactly along one arm of the angle.
4. Read from the scale that starts at **0** on that arm.
5. Estimate first: is it clearly less than 90° or clearly more? That tells you which scale reading is sensible.

**Rules — measuring, in order**

1. Place the protractor's centre on the vertex.
2. Align the 0° line with one arm.
3. Read where the other arm crosses the scale, using the scale that began at 0.
4. If the arm is too short, extend it with a ruler first.

**Rules — drawing an angle of x°**

1. Draw a base line and mark the vertex.
2. Place the protractor centre on the vertex, base line along the line.
3. Mark a dot at x° on the correct scale.
4. Join the vertex to the dot with a ruler.

**Worked example**

Measure an angle whose arms clearly form less than a right angle, where the outer scale reads 130° and the inner reads 50°.

Estimate: the angle is visibly **acute**, so it must be under 90°.
The outer reading of 130° would be obtuse — impossible.
Answer: **50°**

**Common errors**

- Reading the wrong scale — by far the most common protractor error, and always a 180-minus mistake (reading 130 instead of 50).
- Placing the *edge* of the protractor on the vertex instead of the marked centre point.
- Not extending a short arm, so it does not reach the scale.

> **🧠 Mnemonic — protractor procedure**
> **"Centre on the Corner, Zero on the Line, Read from the Zero."**
> *Why it sticks:* three steps, in order, and the third one is the fix for the two-scale trap.

> **🧠 Mnemonic — which scale to use**
> **"Estimate first, then choose."**
> Decide acute or obtuse by eye; that tells you whether the answer is under or over 90°, and only one of the two scale readings can be right.
> *Why it sticks:* it makes the estimate a *required* step, not an optional nicety.

### 8.7 Angles on a straight line and around a point

**Definition.** Angles that meet along a straight line are **supplementary** and total 180°. Angles that meet all the way round a point total 360°.

**Key facts**

1. Angles on a straight line sum to **180°**.
2. Angles around a point sum to **360°**.
3. Angles in a right angle sum to **90°** (complementary angles).
4. **Vertically opposite angles** (formed when two straight lines cross) are equal.
5. These facts, plus the triangle sum, solve almost every Stage 5 missing-angle problem.

**Rules**

| Situation | Rule |
|---|---|
| Two or more angles on a straight line | Sum = 180° |
| Angles around a point | Sum = 360° |
| Two angles in a right angle | Sum = 90° |
| Two lines crossing | Vertically opposite angles equal |

**Worked example**

Four angles meet at a point: 95°, 2x, 70° and x. Find x.

95 + 2x + 70 + x = 360
165 + 3x = 360
3x = 195
x = **65°**

Check: 95 + 130 + 70 + 65 = 360 ✓

**Common errors**

- Using 180° when the angles go all the way round a point.
- Assuming two angles that *look* equal are equal. Only vertically opposite angles are equal by rule.
- Forgetting the right-angle square counts as 90° in the sum.

> **🧠 Mnemonic — the three angle sums**
> **"Corner 90, Line 180, Point 360 — 90, 180, 360, each one double the last."**
> Right angle 90° → straight line 180° → full point 360°.
> *Why it sticks:* the doubling pattern means you only have to remember 90 and then double twice.

### 8.8 Length, mass and capacity: metric units and conversion

**Definition.** The **metric system** measures length in metres, mass in grams and capacity in litres, with prefixes that scale each unit by powers of ten.

**Key facts**

| Prefix | Meaning | Length | Mass | Capacity |
|---|---|---|---|---|
| kilo- | ×1000 | 1 km = 1000 m | 1 kg = 1000 g | 1 kl = 1000 l |
| — | base | metre | gram | litre |
| centi- | ÷100 | 1 m = 100 cm | — | — |
| milli- | ÷1000 | 1 m = 1000 mm | 1 g = 1000 mg | 1 l = 1000 ml |

1. 1 cm = 10 mm · 1 m = 100 cm = 1,000 mm · 1 km = 1,000 m
2. 1 kg = 1,000 g · 1 tonne = 1,000 kg
3. 1 litre = 1,000 ml · 1 ml = 1 cm³ (this equivalence links capacity to volume)
4. **Mass** is how much matter an object contains (kg); **weight** is the force of gravity on it (N). Stage 5 uses "mass" for the kilogram measurement.
5. Estimating benchmarks: a door is about 2 m tall, a bag of sugar is 1 kg, a large water bottle is 1 litre, a paperclip is about 1 g.

**Rules**

- Bigger unit → smaller unit: **multiply**. Smaller → bigger: **divide**.
- 2.4 km = 2.4 × 1,000 = 2,400 m
- 750 g = 750 ÷ 1,000 = 0.75 kg
- Always convert to a **common unit before adding or comparing**.

**Worked example**

Add 1.4 kg + 850 g + 0.25 kg, giving the answer in kilograms and then in grams.

Convert all to grams: 1,400 g + 850 g + 250 g = **2,500 g**
In kilograms: 2,500 ÷ 1,000 = **2.5 kg**

**Common errors**

- Adding unlike units directly: 1.4 + 850 = 851.4 is meaningless.
- Using 100 for the kilo- prefix. Kilo means **1,000**.
- Writing 2.5 kg as "2 kg 5 g". It is 2 kg 500 g.

> **🧠 Mnemonic — the metric prefixes in order**
> **"King Henry Died By Drinking Chocolate Milk"**
> **K**ilo · **H**ecto · **D**eca · **B**ase (metre/gram/litre) · **D**eci · **C**enti · **M**illi
> Each step is × 10 going right, ÷ 10 going left.
> *Why it sticks:* the classic metric-staircase mnemonic; move the decimal point one place per step.

> **🧠 Mnemonic — millilitres and cubic centimetres**
> **"One millilitre fills one cubic centimetre."**
> 1 ml = 1 cm³, so a litre is 1,000 cm³.
> *Why it sticks:* it is the bridge between the capacity unit and the volume unit, which Stage 5 questions use to link 8.12 with 8.8.

### 8.9 Perimeter of rectilinear shapes

**Definition.** The **perimeter** is the total distance all the way round the outside of a 2-D shape. A **rectilinear** shape is one made only of straight sides meeting at right angles (an L-shape, a T-shape, a staircase shape).

**Key facts**

1. Perimeter is a **length**, so its units are cm, m, km — never squared.
2. Two shapes can have the same perimeter but different areas, and vice versa.
3. For a rectilinear shape, opposite "runs" of the outline add up: the total horizontal distance on top equals the total on the bottom.
4. Missing side lengths in a rectilinear shape can always be deduced from the given ones.

**Rules**

| Shape | Perimeter |
|---|---|
| Rectangle | 2 × (length + width) |
| Square | 4 × side |
| Any polygon | sum of all sides |
| Rectilinear compound shape | sum of all sides, after finding the missing ones |

**Worked example**

An L-shape has these sides going clockwise from the top-left: 10 cm right, 4 cm down, 6 cm right, 5 cm down, then back to the start.

Missing sides: the bottom run must equal the total top run = 10 + 6 = **16 cm**.
The left side must equal the total downward run = 4 + 5 = **9 cm**.

Perimeter = 10 + 4 + 6 + 5 + 16 + 9 = **50 cm**

Shortcut check: for **any** rectilinear L-shape, the perimeter equals the perimeter of the enclosing rectangle: 2 × (16 + 9) = 50 ✓

**Common errors**

- Giving the answer in cm² . Perimeter is never squared.
- Missing a side out on a compound shape. Mark each side with a tick as you add it.
- Confusing perimeter with area — the two words are the single biggest source of lost marks in this unit.

> **🧠 Mnemonic — perimeter vs area**
> **"Perimeter is the fence; area is the grass."**
> You buy fencing in metres (perimeter); you buy turf in square metres (area).
> *Why it sticks:* it also encodes the units, which is the second half of the same mistake.

> **🧠 Mnemonic — rectilinear shortcut**
> **"An L is just a rectangle in disguise."**
> The perimeter of any rectilinear L-shape equals the perimeter of the rectangle that boxes it in.
> *Why it sticks:* gives an instant self-check on a fiddly addition.

### 8.10 Area of rectangles and compound rectilinear shapes

**Definition.** The **area** is the amount of flat surface a shape covers, measured in **square units** (cm², m², km²).

**Key facts**

1. Area of a rectangle = length × width.
2. Area of a square = side × side = side².
3. Units are squared because two lengths are multiplied: cm × cm = cm².
4. 1 m² = 10,000 cm² (because 100 cm × 100 cm), **not** 100 cm².
5. A compound rectilinear shape is split into rectangles; the areas are then added (or a piece is subtracted from a big rectangle).

**Rules**

| Shape | Area |
|---|---|
| Rectangle | l × w |
| Square | s² |
| Compound rectilinear | split into rectangles, then add |
| Compound (subtraction method) | area of enclosing rectangle − area of the missing piece |

**Worked example**

An L-shaped room is a 10 m × 9 m rectangle with a 6 m × 5 m rectangle removed from one corner. Find the area, by both methods.

*Subtraction method:*
Whole rectangle = 10 × 9 = 90 m²
Removed piece = 6 × 5 = 30 m²
Area = 90 − 30 = **60 m²**

*Splitting method:*
Piece A = 10 × 4 = 40 m² · Piece B = 4 × 5 = 20 m²
Area = 40 + 20 = **60 m²** ✓ Both methods agree.

**Common errors**

- Writing the answer in m instead of m².
- Adding length and width instead of multiplying (that gives half the perimeter).
- Converting m² to cm² by multiplying by 100 instead of 10,000.
- On compound shapes, using a side length twice by mistake. Label each rectangle before calculating.

> **🧠 Mnemonic — area formula and units**
> **"Length times Width, and Square the unit."**
> 6 cm × 4 cm = 24 **cm²** — two centimetres multiplied make a *squared* centimetre.
> *Why it sticks:* the phrase produces the number and the unit in one line.

> **🧠 Mnemonic — compound-shape strategy**
> **"Split it or Subtract it — then Sum it."**
> Cut the shape into rectangles and add, or box it in and subtract the hole.
> *Why it sticks:* three S-words for the only three moves available.

### 8.11 Estimating the area of irregular shapes

**Definition.** An **irregular shape** has curved or uneven edges, so no formula applies. Its area is **estimated** by counting the squares it covers on a grid.

**Key facts**

1. Each full square counts as 1; each square more than half covered counts as 1; each square less than half covered counts as 0.
2. An alternative convention counts every part-square as ½. Cambridge accepts either if the method is stated.
3. The estimate improves as the grid squares get smaller.
4. The answer is written with the word "approximately" or the symbol ≈.

**Rules**

- Estimated area ≈ (number of full squares) + (number of squares at least half covered)
- Or: Estimated area ≈ full squares + ½ × (part squares)
- Always state the square size: "each square = 1 cm²".

**Worked example**

A leaf drawn on a 1 cm² grid covers 23 full squares, 9 squares more than half covered, and 12 squares less than half covered.

Method 1 (half-rule): 23 + 9 = **≈ 32 cm²**
Method 2 (all part-squares as ½): 23 + ½ × (9 + 12) = 23 + 10.5 = **≈ 33.5 cm²**

Both are acceptable estimates; the two agreeing to within about 5% confirms the count.

**Common errors**

- Counting every touched square as a full one, which badly over-estimates.
- Forgetting the units, or writing cm instead of cm².
- Presenting an estimate as an exact answer. Use ≈ or "about".

> **🧠 Mnemonic — the square-counting rule**
> **"Whole ones count, big halves count, small bits don't."**
> Full square → 1 · more than half → 1 · less than half → 0
> *Why it sticks:* three cases, three verdicts, in the order you meet them as you sweep across the grid.

### 8.12 Volume and capacity of cuboids

**Definition.** **Volume** is the amount of space a 3-D solid occupies, measured in **cubic units** (cm³, m³). **Capacity** is the amount a container can hold, measured in millilitres and litres.

**Key facts**

1. Volume of a cuboid = length × width × height.
2. Volume of a cube = side³.
3. Units are cubed because three lengths are multiplied: cm × cm × cm = cm³.
4. **1 cm³ = 1 ml** and **1,000 cm³ = 1 litre**. This is the bridge between volume and capacity.
5. 1 m³ = 1,000,000 cm³ (100 × 100 × 100).
6. Volume can also be counted as the number of unit cubes that fill the solid — the origin of the formula.

**Rules**

| Quantity | Formula |
|---|---|
| Volume of cuboid | l × w × h |
| Volume of cube | s³ |
| Capacity in ml | volume in cm³ |
| Capacity in litres | volume in cm³ ÷ 1,000 |
| Surface area of cuboid | 2(lw + lh + wh) |

**Worked example**

A fish tank measures 40 cm long, 25 cm wide and 30 cm high. Find its volume, and its capacity in litres. If it is filled to 80% of capacity, how many litres of water does it hold?

1. Volume = 40 × 25 × 30 = 30,000 cm³
2. Capacity = 30,000 ml = 30,000 ÷ 1,000 = **30 litres**
3. 80% of 30 = 0.8 × 30 = **24 litres**

**Common errors**

- Writing the volume in cm² instead of cm³.
- Multiplying only two dimensions (that gives an area, not a volume).
- Converting cm³ to litres by dividing by 100. It is **÷ 1,000**.
- Confusing volume with surface area — volume fills, surface area wraps.

> **🧠 Mnemonic — volume of a cuboid**
> **"LWH — Long Wide High, and cube the unit."**
> V = l × w × h, answer in cm³.
> *Why it sticks:* three dimensions, three letters, three in the index.

> **🧠 Mnemonic — the volume–capacity bridge**
> **"A thousand cubic centimetres pour one litre."**
> 1 cm³ = 1 ml, so 1,000 cm³ = 1 l.
> *Why it sticks:* the word "pour" flags that this is the point where a solid measurement becomes a liquid one.

---

## Unit 9 — Geometry and Measure › Position and transformation

### 9.1 Coordinates in the first quadrant

**Definition.** **Coordinates** locate a point on a grid using an ordered pair (x, y), where **x** is the horizontal distance from the origin and **y** the vertical distance. The **first quadrant** is the region where both x and y are positive or zero.

**Key facts**

1. The **origin** is (0, 0), where the two axes cross.
2. The **x-axis** is horizontal; the **y-axis** is vertical.
3. Coordinates are always written in brackets, separated by a comma, x first: **(3, 5)**.
4. (3, 5) and (5, 3) are **different points**.
5. Points on the x-axis have y = 0; points on the y-axis have x = 0.

**Rules**

- Read the x-coordinate by moving **along the corridor** (horizontally), then the y-coordinate by going **up the stairs**.
- To plot: start at the origin every time.
- The four vertices of a rectangle drawn on a grid share coordinates in pairs: two points share an x-value, two share a y-value.

**Worked example**

Three vertices of a rectangle are A(2, 1), B(8, 1) and C(8, 6). Find D, and the rectangle's perimeter and area.

- A and B share y = 1, so AB is horizontal, length 8 − 2 = 6 units.
- B and C share x = 8, so BC is vertical, length 6 − 1 = 5 units.
- D must share x with A and y with C → **D(2, 6)**
- Perimeter = 2 × (6 + 5) = **22 units**
- Area = 6 × 5 = **30 square units**

**Common errors**

- Reversing the order and plotting (5, 3) for (3, 5). The x always comes first.
- Counting grid squares instead of grid **lines** when reading a coordinate.
- Miscounting the length of a side. Length = difference of the coordinates, not the count of squares from zero.

> **🧠 Mnemonic — the order of coordinates**
> **"Along the corridor, then up the stairs."**
> x first (horizontal), y second (vertical).
> *Why it sticks:* it is the physical route you'd walk in a building, and it is impossible to do in the other order.

> **🧠 Mnemonic — which axis is which**
> **"X is a cross, and it goes across. Y is to the sky."**
> *Why it sticks:* rhyme on both halves, and it works whichever axis you're asked about.

### 9.2 Translation, reflection and rotation

**Definition.** A **transformation** changes the position (and sometimes orientation) of a shape without changing its size. At Stage 5 there are three:
- **Translation** — a slide, with no turning or flipping.
- **Reflection** — a flip in a mirror line.
- **Rotation** — a turn about a fixed centre.

**Key facts**

1. All three are **congruent** transformations: the image is exactly the same size and shape as the original.
2. **Translation** is described by "x squares right/left and y squares up/down".
3. **Reflection** is described by naming the **mirror line**. Each point of the image is the same perpendicular distance from the mirror line as the original.
4. **Rotation** is described by three things: the **centre**, the **angle** (90°, 180°, 270°) and the **direction** (clockwise or anticlockwise).
5. A 180° rotation is the same clockwise or anticlockwise, so direction need not be stated.

**Rules**

| Transformation | What you must state | What changes |
|---|---|---|
| Translation | distance right/left and up/down | position only |
| Reflection | the mirror line | position and orientation (mirror image) |
| Rotation | centre, angle, direction | position and orientation (turned) |

**Worked example**

Triangle P has vertices (1, 1), (4, 1) and (1, 3). Translate it 3 right and 2 up. Then reflect the image in the vertical line x = 8.

*Translation (+3, +2):*
(1,1) → (4, 3) · (4,1) → (7, 3) · (1,3) → (4, 5)

*Reflection in x = 8:* the new x-coordinate is 8 + (8 − old x); the y-coordinate is unchanged.
(4,3) → (12, 3) · (7,3) → (9, 3) · (4,5) → (12, 5)

**Common errors**

- Describing a rotation without the direction. "Rotate 90° about (0,0)" is incomplete.
- Reflecting by copying rather than mirroring, so the image is a translation instead of a flip.
- Counting the distance to the mirror line inclusively, so the image lands one square out. Count the **gaps**, not the lines.

> **🧠 Mnemonic — the three transformations**
> **"Slide, Flip, Turn"**
> **Slide** = translation · **Flip** = reflection · **Turn** = rotation
> *Why it sticks:* three one-syllable everyday words that map exactly onto three technical terms.

> **🧠 Mnemonic — describing a rotation completely**
> **CAD — "Centre, Angle, Direction."**
> Every rotation description needs all three.
> *Why it sticks:* three letters catch the incomplete-answer mark loss, which is the commonest one here.

### 9.3 Lines of symmetry

**Definition.** A **line of symmetry** (mirror line, axis of symmetry) divides a shape into two halves that are exact mirror images. A shape with **rotational symmetry of order n** looks the same n times during a full 360° turn.

**Key facts**

| Shape | Lines of symmetry | Rotational order |
|---|---|---|
| Equilateral triangle | 3 | 3 |
| Isosceles triangle | 1 | 1 |
| Scalene triangle | 0 | 1 |
| Square | 4 | 4 |
| Rectangle | 2 | 2 |
| Rhombus | 2 | 2 |
| Parallelogram | 0 | 2 |
| Kite | 1 | 1 |
| Regular pentagon | 5 | 5 |
| Regular hexagon | 6 | 6 |
| Circle | infinite | infinite |

1. A **regular n-sided polygon has n lines of symmetry**.
2. Rotational symmetry of order 1 means "no rotational symmetry" (it only matches after a full turn).
3. Capital letters with a vertical line of symmetry: A, H, I, M, O, T, U, V, W, X, Y. With a horizontal line: B, C, D, E, H, I, K, O, X.
4. A shape can have rotational symmetry but no line symmetry (the parallelogram) — this is the classic exam distinction.

**Rules**

- Test a line of symmetry by folding: if the two halves match exactly, it is a line of symmetry.
- Test rotational order by counting how many times the shape fits its own outline in one full turn.

**Worked example**

Compare a rectangle and a parallelogram (not a rectangle).

*Rectangle:* fold vertically down the middle → halves match ✓; fold horizontally → halves match ✓; fold along a diagonal → the halves do **not** match ✗. So **2 lines of symmetry**. Turning it 180° reproduces it, so rotational order **2**.

*Parallelogram:* no fold produces matching halves → **0 lines of symmetry**. But a 180° turn about its centre reproduces it exactly → rotational order **2**.

**Common errors**

- Giving a rectangle four lines of symmetry by including the diagonals. The diagonals of a rectangle are **not** lines of symmetry (only of a square or rhombus).
- Giving a parallelogram a line of symmetry. It has none.
- Saying a shape has "rotational symmetry of order 0". The minimum is 1.

> **🧠 Mnemonic — lines of symmetry in a regular polygon**
> **"As many mirrors as it has sides."**
> Regular pentagon → 5 lines. Regular octagon → 8 lines.
> *Why it sticks:* one sentence replaces the entire table for all regular shapes.

> **🧠 Mnemonic — the rectangle diagonal trap**
> **"A rectangle's diagonal is not a mirror — only a square's is."**
> Rectangle: 2 lines. Square: 4 lines.
> *Why it sticks:* it names the exact error and the exact exception together.

---

## Unit 10 — Statistics and Probability › Statistics

### 10.1 Planning a statistical enquiry

**Definition.** A **statistical enquiry** is the full cycle of asking a question, collecting data to answer it, presenting the data, and drawing a conclusion. Cambridge calls this the **statistical enquiry cycle**.

**Key facts**

1. The four stages: **specify the question → collect the data → analyse and present → interpret and conclude**.
2. A good statistical question has a range of possible answers and can be answered with data. "How tall are Stage 5 learners?" is a statistical question; "How tall am I?" is not.
3. The **population** is everyone the question is about; a **sample** is the part you actually measure.
4. A **biased** sample does not represent the population fairly (e.g. asking only the football team about favourite sports).
5. The cycle often loops: the conclusion raises a new question.

**Rules**

- Decide **what** to collect, **from whom**, and **how**, before collecting anything.
- Use a data-collection sheet (tally chart, table or questionnaire) prepared in advance.
- Record the units and the date of collection.

**Worked example**

Plan an enquiry into "Do Stage 5 learners in our school walk, cycle or ride to school?"

1. **Question:** How do Stage 5 learners travel to school?
2. **Collect:** ask every learner in all three Stage 5 classes (the whole population, so no sampling bias). Use a tally chart with four categories: walk, cycle, bus, car.
3. **Analyse:** total the tallies into a frequency table; draw a bar chart; identify the mode.
4. **Conclude:** state the most common method and one comparison, e.g. "twice as many walk as cycle". Note any limitation, such as data collected on one rainy day.

**Common errors**

- Collecting data before deciding what the question is, so the data cannot answer it.
- Asking a leading question ("Don't you agree walking is best?").
- Using overlapping categories in a data-collection sheet ("0–10, 10–20" — where does 10 go?).

> **🧠 Mnemonic — the statistical enquiry cycle**
> **PCAI — "Plan, Collect, Analyse, Interpret."**
> **P**lan the question · **C**ollect the data · **A**nalyse and present · **I**nterpret and conclude
> *Why it sticks:* four stages, four letters, and the cycle repeats — P follows I again.

### 10.2 Collecting, organising and classifying discrete and continuous data

**Definition.** **Discrete data** can only take separate, countable values (number of siblings, shoe size). **Continuous data** can take any value in a range and is measured, not counted (height, mass, time, temperature).

**Key facts**

1. Discrete data is **counted**; continuous data is **measured**.
2. **Categorical** (qualitative) data is non-numerical: eye colour, favourite sport.
3. Continuous data must be grouped into class intervals for practical use; the intervals must not overlap.
4. Discrete numerical data is best shown in a bar chart with gaps between bars; continuous data in a line graph or histogram.
5. Every measurement of continuous data is an approximation, limited by the instrument.

**Rules**

| Data type | Test | Example | Best display |
|---|---|---|---|
| Categorical | Words, not numbers | favourite colour | bar chart, pie chart |
| Discrete | Can you count it in whole units? | number of pets | bar chart with gaps |
| Continuous | Do you measure it with an instrument? | height in cm | line graph |

**Worked example**

Classify each: (a) number of goals scored, (b) the mass of each pupil's bag, (c) favourite subject, (d) time taken to run 100 m, (e) shoe size.

(a) **Discrete** — you count whole goals; 2½ goals is impossible.
(b) **Continuous** — measured on a balance; any value in a range.
(c) **Categorical** — a word, not a number.
(d) **Continuous** — measured with a stopwatch.
(e) **Discrete** — sizes come in fixed steps, even half-sizes.

**Common errors**

- Calling age continuous or discrete without saying which convention: age *in completed years* is treated as discrete; age as an exact elapsed time is continuous. State the assumption.
- Treating shoe size as continuous because half sizes exist. Fixed steps ⇒ discrete.
- Building overlapping class intervals.

> **🧠 Mnemonic — discrete vs continuous**
> **"Discrete you Count; Continuous you Measure."**
> Counted with fingers → discrete. Measured with a ruler, scale, stopwatch or thermometer → continuous.
> *Why it sticks:* the test is an action, not a definition, so it can be applied instantly to any example.

### 10.3 Frequency tables and tally charts

**Definition.** A **tally chart** records each observation as a mark as it happens. A **frequency table** lists each category or value alongside how many times it occurred (its **frequency**).

**Key facts**

1. Tally marks are grouped in **fives**: four vertical strokes with the fifth struck diagonally across them.
2. Grouping in fives makes counting fast and reduces miscounts.
3. The **total frequency** must equal the number of observations — always check.
4. A frequency table may include a "frequency" column, a "tally" column and, for grouped data, a class-interval column.
5. The **mode** is the value with the highest frequency and can be read straight off the table.

**Rules**

- One mark per observation, made **as it happens**, never from memory.
- Sum the frequency column and compare with the known total.
- Class intervals for grouped data must be equal in width and must not overlap.

**Worked example**

Thirty learners were asked how many books they read last month.

| Books | Tally | Frequency |
|---|---|---|
| 0 | ‖‖ | 2 |
| 1 | ⦀⦀⦀⦀ ⦀ | 6 |
| 2 | ⦀⦀⦀⦀ ⦀⦀⦀⦀ | 10 |
| 3 | ⦀⦀⦀⦀ ⦀⦀ | 7 |
| 4 | ⦀⦀⦀ | 3 |
| 5 | ‖ | 2 |
| **Total** | | **30** ✓ |

Mode = **2 books** (highest frequency, 10).
Number who read at least 3 books = 7 + 3 + 2 = **12**.

**Common errors**

- Making six or seven marks in a group instead of five.
- Forgetting to total the frequency column, so a miscount goes undetected.
- Reading the **category** as the answer when the question asks for the **frequency**, or vice versa.

> **🧠 Mnemonic — tally marks**
> **"Four in a row, the fifth lies low."**
> Four uprights, then a diagonal stroke across them to close the group of five.
> *Why it sticks:* it describes the physical action of making the mark.

> **🧠 Mnemonic — always check the total**
> **"Sum it or you've sunk it."**
> Add the frequency column and match it to the number of observations before doing anything else.
> *Why it sticks:* a two-second check that catches the error before it propagates into a chart.

### 10.4 Venn and Carroll diagrams

**Definition.** A **Venn diagram** uses overlapping circles to sort items by whether they have one, both or neither of two properties. A **Carroll diagram** uses a rectangular grid with a property and its negation on each axis.

**Key facts**

1. In a Venn diagram, the **overlap (intersection)** holds items with **both** properties.
2. Items with **neither** property go outside all the circles but inside the surrounding rectangle (the **universal set**).
3. A Carroll diagram with two criteria has **four cells**: both, first only, second only, neither.
4. Both diagram types hold the same information; the Carroll diagram makes the "neither" box explicit and impossible to forget.
5. The four cells / four regions must total the number of items sorted.

**Rules**

- Every item is placed **exactly once**.
- Sort the overlap **first**, then fill the single-property regions, then the outside.
- Check: sum of all regions = total number of items.

**Worked example**

Sort the numbers 1–20 by "multiple of 3" and "even".

- Both (multiples of 6): 6, 12, 18 → 3 numbers
- Multiple of 3 only (odd multiples of 3): 3, 9, 15 → 3 numbers
- Even only (even, not multiple of 3): 2, 4, 8, 10, 14, 16, 20 → 7 numbers
- Neither: 1, 5, 7, 11, 13, 17, 19 → 7 numbers

Carroll diagram:

| | Even | Not even |
|---|---|---|
| **Multiple of 3** | 6, 12, 18 (3) | 3, 9, 15 (3) |
| **Not a multiple of 3** | 2, 4, 8, 10, 14, 16, 20 (7) | 1, 5, 7, 11, 13, 17, 19 (7) |

Check: 3 + 3 + 7 + 7 = 20 ✓

**Common errors**

- Putting an item in the overlap **and** in one of the single regions. Each item appears once only.
- Forgetting the "neither" region entirely, so the totals don't add up.
- Counting the overlap twice when asked "how many are multiples of 3?" (the answer is 3 + 3 = 6, the whole circle, not just the non-overlap part).

> **🧠 Mnemonic — the four regions**
> **"Both, Only-A, Only-B, Neither."**
> Every two-criterion sort has exactly these four boxes, and they must total the whole set.
> *Why it sticks:* naming the "Neither" box last but explicitly is what stops it being dropped.

> **🧠 Mnemonic — Venn sorting order**
> **"Middle first."**
> Fill the intersection before anything else; the rest then falls out.
> *Why it sticks:* it removes the double-counting error at source.

### 10.5 Bar charts, dot plots, waffle diagrams, line graphs and pie charts

**Definition.** These are the five statistical displays Stage 5 learners must read, interpret and (except pie charts) draw.

**Key facts**

| Display | What it shows | Key feature |
|---|---|---|
| **Bar chart** | Frequency of categories | Bars of equal width, **gaps** between them; height = frequency |
| **Dot plot** | Frequency of discrete values | One dot per observation, stacked above the value |
| **Waffle diagram** | Proportion of a whole | A 10 × 10 grid = 100%; each square = 1% |
| **Line graph** | Change over time (continuous) | Points joined by straight lines; only valid for continuous data |
| **Pie chart** | Proportion of a whole | A full circle = the whole; each sector's angle is proportional |

1. Every chart needs a **title**, **labelled axes** and a stated **scale**.
2. A bar chart compares categories; a line graph shows a **trend over time**.
3. In a waffle diagram, 25 shaded squares out of 100 means 25%.
4. In a pie chart, half the circle = 50% = 180°; a quarter = 25% = 90°.
5. Pie charts show **proportions**, not amounts — two pie charts of different-sized groups cannot be compared square-on.

**Rules**

- Bar chart: choose a scale so the tallest bar nearly fills the axis; keep the scale intervals equal.
- Line graph: read intermediate values by **interpolation** along the line.
- Pie chart angle for a category = (frequency ÷ total) × 360°.
- Waffle: number of squares to shade = the percentage.

**Worked example**

In a survey of 60 learners, 15 chose cricket. Show this on (a) a waffle diagram and (b) a pie chart.

Proportion = 15/60 = ¼ = **25%**
(a) Waffle: shade **25 squares** out of 100.
(b) Pie chart: angle = (15 ÷ 60) × 360 = 0.25 × 360 = **90°** — a quarter of the circle.

**Common errors**

- Drawing bars with no gaps for categorical data (that is a histogram, not a bar chart).
- Joining points on a line graph when the data is categorical — favourite colours have no "in between".
- Misreading a scale where each gridline is worth 2 or 5 rather than 1. **Always check the scale interval first.**
- Comparing raw numbers between two pie charts of different totals.

> **🧠 Mnemonic — every chart needs**
> **TASK — "Title, Axes, Scale, Key."**
> **T**itle · **A**xes labelled · **S**cale stated and even · **K**ey (if more than one data set)
> *Why it sticks:* it is exactly the mark scheme for a "draw the chart" question.

> **🧠 Mnemonic — bar chart vs line graph**
> **"Bars for categories, Lines for time."**
> Favourite fruit → bars. Temperature through the day → line.
> *Why it sticks:* it settles the single choice a Stage 5 question ever asks about display type.

> **🧠 Mnemonic — reading any graph**
> **"Scale first, then look."**
> Find out what one small square is worth before reading a single value.
> *Why it sticks:* it prevents the whole answer being consistently wrong by a factor.

### 10.6 Mode and median

**Definition.** The **mode** is the most frequently occurring value. The **median** is the middle value when the data is arranged in order. Both are **averages** — single values that represent a data set.

**Key facts**

1. A data set may have one mode, several modes (bimodal, multimodal) or **no mode** at all.
2. The mode is the only average that works for **categorical** data ("the modal colour is blue").
3. For the median, the data **must be sorted first**. This is the step learners skip.
4. With an **odd** number of values, the median is the middle one. With an **even** number, it is the mean of the two middle values.
5. Position of the median for n values = (n + 1) ÷ 2.
6. The **range** (largest − smallest) is a measure of spread, not an average.

**Rules**

| Measure | How to find it |
|---|---|
| Mode | The value with the highest frequency |
| Median (n odd) | The value in position (n+1)/2 after sorting |
| Median (n even) | Mean of positions n/2 and n/2 + 1 after sorting |
| Range | Largest − smallest |

**Worked example**

Find the mode, median and range of: 7, 3, 9, 3, 12, 5, 3, 8

Step 1 — **sort**: 3, 3, 3, 5, 7, 8, 9, 12
Step 2 — mode: 3 appears three times → **mode = 3**
Step 3 — n = 8 (even). Middle positions are 4th and 5th: 5 and 7. Median = (5 + 7) ÷ 2 = **6**
Step 4 — range = 12 − 3 = **9**

Note the median (6) is not one of the data values — that is normal for an even-sized set.

**Common errors**

- Finding the median without sorting. This gives a wrong answer nearly every time.
- Saying "there is no mode" when a value repeats — or claiming a mode when every value appears once (correct answer: **no mode**).
- Giving the range as "3 to 12". The range is a **single number**: 9.
- Confusing mode (most common) with median (middle).

> **🧠 Mnemonic — telling the averages apart**
> **"Mode is Most · Median is Middle · Range is the Reach."**
> **Mo**de–**Mo**st common · **Med**ian–**Mid**dle (both have "mid" sounds) · Range–how far it reaches from bottom to top.
> *Why it sticks:* each pair shares its opening letters, so the definition is inside the name.

> **🧠 Mnemonic — the median's first step**
> **"No sort, no median."**
> Always put the numbers in order before looking for the middle.
> *Why it sticks:* it makes the missing step into a rule with a consequence.

### 10.7 Interpreting and comparing data sets and drawing conclusions

**Definition.** To **interpret** data is to say what it means in the context of the original question. To **compare** two data sets is to describe how they differ, using both an average and a measure of spread.

**Key facts**

1. A good comparison mentions **an average and the spread**: "Class A's median score was higher (18 vs 14) and its range was smaller (6 vs 11), so Class A was both better and more consistent."
2. Every conclusion must refer back to the **original question**.
3. Data shows **association, not proof of cause**. Ice-cream sales and swimming accidents both rise in summer; neither causes the other.
4. Limitations worth naming: small sample, one-day snapshot, self-reported answers, biased sample.
5. Numbers in a conclusion must be **quoted from the data**, not described vaguely.

**Rules**

- Structure a conclusion: **What the data shows → the numbers that show it → what it means for the question → one limitation.**
- When comparing, compare **like with like** (same measure, same units).
- Beware a graph with a truncated axis (not starting at zero) — it exaggerates differences.

**Worked example**

Two classes took the same 20-mark test.

| | Class A | Class B |
|---|---|---|
| Median | 15 | 12 |
| Range | 5 | 14 |
| Mode | 15 | 9 |

Conclusion: Class A performed better overall — its median was 15 compared with Class B's 12, and its modal score was also higher (15 against 9). Class A was also far more consistent: its range of 5 is much smaller than Class B's 14, meaning Class B contained both very high and very low scorers. **Limitation:** the class sizes are not given, so a small class could make these figures unstable, and one test does not establish general ability.

**Common errors**

- Comparing only the average and ignoring the spread — worth half the marks.
- Writing "Class A is better" with no figures quoted.
- Claiming causation from a correlation.
- Ignoring a truncated y-axis and over-stating a small difference.

> **🧠 Mnemonic — writing a data conclusion**
> **"SAIL" — Statement, Average, Interpretation, Limitation.**
> **S**tatement of what the data shows · **A**verage and spread with actual numbers · **I**nterpretation in context of the question · **L**imitation of the data
> *Why it sticks:* four letters cover exactly the four things a mark scheme rewards.

> **🧠 Mnemonic — correlation and cause**
> **"Together is not because."**
> Two things rising together does not mean one causes the other.
> *Why it sticks:* four words, and it is the single most valuable idea in the whole strand.

---

## Unit 11 — Statistics and Probability › Probability

### 11.1 The language of probability

**Definition.** **Probability** is the measure of how likely an event is to happen. At Stage 5 it is described in words and, increasingly, as a fraction between 0 and 1.

**Key facts**

1. The likelihood scale, in order: **impossible → unlikely → even chance → likely → certain**.
2. Impossible = probability 0. Certain = probability 1. Even chance = ½ or 50%.
3. All probabilities lie **between 0 and 1** inclusive. A probability can never be negative or greater than 1.
4. An **event** is a thing that might happen; an **outcome** is a single possible result.
5. Complementary events: P(event happens) + P(event does not happen) = 1.

**Rules**

| Word | Value |
|---|---|
| Impossible | 0 |
| Unlikely | between 0 and ½ |
| Even chance / evens | ½ |
| Likely | between ½ and 1 |
| Certain | 1 |

- For **equally likely** outcomes: P(event) = (number of favourable outcomes) ÷ (total number of outcomes)

**Worked example**

A bag holds 3 red, 5 blue and 2 green counters. One counter is drawn at random.

Total = 3 + 5 + 2 = 10
- P(blue) = 5/10 = **½** → an **even chance**
- P(red) = 3/10 → **unlikely** (less than ½)
- P(yellow) = 0/10 = **0** → **impossible**
- P(red, blue or green) = 10/10 = **1** → **certain**
- P(not blue) = 1 − ½ = **½**

**Common errors**

- Saying "50–50" for any two-outcome situation. Two outcomes are only equally likely if they are genuinely equally likely; a biased spinner is not.
- Giving a probability greater than 1, or as a number like "3 out of 2".
- Confusing "unlikely" with "impossible". Unlikely still means it can happen.

> **🧠 Mnemonic — the likelihood scale in order**
> **"I Usually Eat Long Chapatis"**
> **I**mpossible · **U**nlikely · **E**ven chance · **L**ikely · **C**ertain
> *Why it sticks:* five words in strict order from 0 to 1, with an everyday Indian image to hang them on.

> **🧠 Mnemonic — the probability formula**
> **"Wanted over Total."**
> P = number of outcomes you want ÷ total number of possible outcomes.
> *Why it sticks:* names the numerator and denominator in three words, and prevents the classic "wanted over unwanted" error.

### 11.2 Listing the outcomes of a chance experiment

**Definition.** An **outcome** is one possible result of a chance experiment. The **sample space** is the complete list of all possible outcomes.

**Key facts**

1. The outcomes must be listed **systematically** so that none is missed and none is repeated.
2. A fair coin has 2 outcomes; a standard dice has 6; a standard pack of playing cards has 52.
3. For two events together, the total number of outcomes is the product: 2 coins → 2 × 2 = 4 outcomes.
4. A sample-space **table** (grid) is the reliable way to list two-event outcomes.
5. Order sometimes matters: (Heads, Tails) and (Tails, Heads) are two distinct outcomes when tossing two distinguishable coins.

**Rules**

- List systematically: fix the first item, vary the second through all its values, then move on.
- Use a two-way grid for two events.
- Count the outcomes and check against the multiplication (2 × 6 = 12, etc.).

**Worked example**

List all outcomes when a coin is tossed and a dice is rolled. How many show a head and an even number?

Sample space grid:

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **H** | H1 | H2 | H3 | H4 | H5 | H6 |
| **T** | T1 | T2 | T3 | T4 | T5 | T6 |

Total outcomes = 2 × 6 = **12** ✓
Head and even: H2, H4, H6 → **3 outcomes**
P(head and even) = 3/12 = **¼**

**Common errors**

- Listing haphazardly and missing outcomes. The grid removes the risk entirely.
- Adding instead of multiplying the numbers of outcomes: 2 + 6 = 8 ✗.
- Treating HT and TH as the same outcome when the two coins are distinguishable.

> **🧠 Mnemonic — listing outcomes**
> **"Fix one, run the other."**
> Hold the first event's outcome fixed and run through every outcome of the second; then move to the next.
> *Why it sticks:* it describes the exact hand movement across a sample-space grid.

> **🧠 Mnemonic — counting combined outcomes**
> **"And means times."**
> A coin **and** a dice → 2 × 6 = 12 outcomes.
> *Why it sticks:* three words that fix the add-versus-multiply confusion.

### 11.3 Conducting chance experiments and recording results

**Definition.** A **chance experiment** (trial) is a repeated activity with an uncertain outcome. **Experimental probability** (relative frequency) is the fraction of trials in which the event actually occurred; **theoretical probability** is what the maths predicts.

**Key facts**

1. Experimental probability = (number of times the event occurred) ÷ (total number of trials).
2. The more trials you run, the closer the experimental probability usually gets to the theoretical one. This is the **law of large numbers**, seen informally at Stage 5.
3. Results are recorded in a tally/frequency table as the experiment runs.
4. A **fair** (unbiased) dice or spinner has equally likely outcomes; a **biased** one does not.
5. A large gap between experimental and theoretical probability, over many trials, is evidence of bias.

**Rules**

- State the number of trials with any experimental probability. "12 out of 50" is meaningful; "12" alone is not.
- Compare experimental with theoretical: if they differ a lot after many trials, suspect bias or a recording error.
- Never predict the next single outcome from past results — a coin has no memory.

**Worked example**

A spinner with four equal sections (red, blue, green, yellow) is spun 80 times.

| Colour | Frequency | Experimental probability | Theoretical probability |
|---|---|---|---|
| Red | 19 | 19/80 ≈ 0.24 | 0.25 |
| Blue | 21 | 21/80 ≈ 0.26 | 0.25 |
| Green | 38 | 38/80 = 0.475 | 0.25 |
| Yellow | 2 | 2/80 = 0.025 | 0.25 |
| **Total** | **80** | **1.00** | **1.00** |

Conclusion: red and blue are close to the expected 0.25, but green came up far too often and yellow far too rarely over 80 trials. This is strong evidence that **the spinner is biased**, most likely with unequal sections or an off-centre spindle.

**Common errors**

- Expecting exactly 20 of each in 80 spins. Random variation is normal; 19 and 21 are unremarkable.
- Declaring bias from 10 trials. Small samples vary wildly.
- The **gambler's fallacy**: believing a coin that has landed heads five times is "due" a tail. Each toss is independent.

> **🧠 Mnemonic — experimental vs theoretical**
> **"Theory predicts, Experiment records."**
> Theoretical probability comes from reasoning; experimental probability comes from counting what happened.
> *Why it sticks:* two verbs, two sources, no overlap.

> **🧠 Mnemonic — how many trials is enough**
> **"More trials, truer numbers."**
> Experimental probability drifts towards theoretical as the number of trials rises.
> *Why it sticks:* it justifies the "don't judge from 10 spins" rule in four words.

### 11.4 Describing the likelihood of familiar events

**Definition.** This objective asks learners to place everyday events on the likelihood scale and justify the placement with a reason.

**Key facts**

1. The justification matters as much as the label. "Unlikely, because only 2 of the 20 counters are yellow" earns the mark; "unlikely" alone often does not.
2. Some events are certain by definition (the sun will rise tomorrow — treated as certain at Stage 5); some are impossible by definition (rolling a 7 on a standard six-sided dice).
3. Likelihood can depend on context: "it will rain today" is likely in Mumbai in July and unlikely in Jaisalmer in April.
4. A probability line from 0 to 1 is the standard way to display several events' likelihoods together.

**Rules**

- Label the event, then give the reason drawn from the numbers or the context.
- On a probability line, mark 0, ½ and 1 first, then place the events relative to those anchors.

**Worked example**

Place these on a probability line and justify each: (a) rolling a number less than 7 on a standard dice, (b) rolling a 6, (c) rolling an even number, (d) rolling a 9.

(a) **Certain**, P = 1 — all six faces (1–6) are less than 7.
(b) **Unlikely**, P = 1/6 ≈ 0.17 — one favourable face out of six.
(c) **Even chance**, P = 3/6 = ½ — three even faces (2, 4, 6) out of six.
(d) **Impossible**, P = 0 — a standard dice has no face showing 9.

```
0 -------- ¼ -------- ½ -------- ¾ -------- 1
|          |          |                     |
(d)       (b)        (c)                   (a)
```

**Common errors**

- Labelling without a reason.
- Assuming anything with two outcomes has an even chance.
- Placing "unlikely" events at 0 on the line. Unlikely is *near* 0, not *at* 0.

> **🧠 Mnemonic — justifying a likelihood**
> **"Label, then Because."**
> Every likelihood answer has two halves: the word, and the reason drawn from the numbers.
> *Why it sticks:* it turns the mark scheme into a two-word instruction.

---

## Unit 12 — Thinking and Working Mathematically (cross-cutting)

**Definition.** **Thinking and Working Mathematically (TWM)** is not a fourth content strand. It is a set of eight characteristics that Cambridge embeds *within and across* Number, Geometry and Measure, and Statistics and Probability. They are presented as **four complementary pairs**, usually drawn as the **TWM star**.

**Key facts — the four pairs**

| Pair | Characteristic | What the learner does |
|---|---|---|
| **1** | **Specialising** | Choose and test a specific example to see whether it satisfies a statement |
| | **Generalising** | Recognise an underlying pattern and state a rule that covers all cases |
| **2** | **Conjecturing** | Form a mathematical question or hypothesis worth investigating |
| | **Convincing** | Present evidence and reasoning to justify or challenge a claim |
| **3** | **Characterising** | Identify and describe the mathematical properties of an object |
| | **Classifying** | Organise objects into groups by their shared properties |
| **4** | **Critiquing** | Compare methods or solutions and identify their advantages and disadvantages |
| | **Improving** | Refine a method or solution to make it better |

1. The pairs are **complementary**, not opposite: specialising feeds generalising, conjecturing invites convincing.
2. TWM is assessed **implicitly** — through questions that say *explain*, *show how you know*, *is this always true?*, *whose method is better?*
3. There is no separate TWM test or mark; it is woven through the Progression Tests.

**Rules — recognising which characteristic a question is asking for**

| Question wording | Characteristic |
|---|---|
| "Try some examples…" | Specialising |
| "What do you notice? Write a rule." | Generalising |
| "Do you think this is always true?" | Conjecturing |
| "Explain how you know / convince me" | Convincing |
| "Describe this shape's properties" | Characterising |
| "Sort these into groups" | Classifying |
| "Whose method is better, and why?" | Critiquing |
| "How could you make this method quicker?" | Improving |

**Worked example**

*Claim: "The sum of any three consecutive whole numbers is always a multiple of 3."*

- **Specialising:** try 4 + 5 + 6 = 15 ✓ (a multiple of 3); try 10 + 11 + 12 = 33 ✓; try 99 + 100 + 101 = 300 ✓
- **Conjecturing:** the claim looks true for every case tried, so conjecture that it is always true.
- **Convincing:** the middle number is the average, and the three numbers are (middle − 1), middle, (middle + 1). The −1 and +1 cancel, so the sum is **3 × middle** — always a multiple of 3. ∎
- **Generalising:** for any whole number n, (n−1) + n + (n+1) = 3n.
- **Critiquing and improving:** testing more examples never proves the claim; the algebraic argument does. That is why the second method is better.

**Common errors**

- Treating "I tried five examples and it worked" as a proof. Examples support a conjecture; they do not establish it.
- Answering "explain how you know" by repeating the calculation instead of giving the reason.
- Skipping the specialising stage and guessing a rule from nothing.

> **🧠 Mnemonic — the eight TWM characteristics**
> **"Some Great Cooks CanCeaselessly Classify, Criticise and Improve."**
> **S**pecialising · **G**eneralising · **C**onjecturing · **C**onvincing · **C**haracterising · **C**lassifying · **C**ritiquing · **I**mproving
> *Why it sticks:* the four pairs come out in order, and the run of C-words matches the four C-characteristics in the middle and end of the list.

> **🧠 Mnemonic — the direction of each pair**
> **"Special before General · Conjecture before Convince · Character before Class · Critique before Improve."**
> Within each pair, the first characteristic feeds the second.
> *Why it sticks:* it captures the workflow, not just the vocabulary — you always do them in that order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion / meaning |
|---|---|---|---|
| 1 | Counting back through zero | Left is less, even when the digit is big | −9 < −2 < 0 < 2 < 9 |
| 2 | Cracking any sequence | DR. DD | Differences · Ratios · Double operation · Differences of Differences |
| 3 | Comparing negatives | The nearer to zero, the higher the hero | −1 > −9 |
| 4 | Temperature difference across zero | Climb to zero, then climb again | Count up to 0, then on to the target |
| 5 | First ten squares | 1, 4, 9 — 16, 25, 36 — 49, 64, 81, 100 | Squares of 1–10 |
| 6 | Growth of squares | Odd steps build squares | Gaps between squares are 3, 5, 7, 9 … |
| 7 | Place-value columns | Many Hungry Tigers Take Huge Tasty Ones · Then Hunt Thousandths | Millions→Ones→Tenths→Thousandths |
| 8 | Comma grouping | Three-three-three abroad; two-two-three at home | International vs Indian numerals |
| 9 | × and ÷ by powers of ten | Multiply → Move Left, it's More. Divide → Drift Right, it's Diminished | Digit-shift direction |
| 10 | Rounding decision | Five and above, give it a shove. Four and below, let it go | Deciding digit ≥5 rounds up |
| 11 | Which digit decides | The neighbour on the right decides | Only the digit immediately right votes |
| 12 | Inequality symbols | The crocodile eats the bigger fish | Open jaws face the larger number |
| 13 | Comparing decimals | Pad, don't count | Add trailing zeros, never judge by digit count |
| 14 | Decimal ↔ percentage | Decimal to Percent: Point moves Past two places — it gets Plumper | × 100 one way, ÷ 100 the other |
| 15 | Fraction → decimal | Top dog goes into the house | Numerator inside the division bracket |
| 16 | Golden rule of fractions | Same to the top, same to the bottom — times or divide, never plus | Only × and ÷ preserve value |
| 17 | Mixed → improper | MAK | Multiply, Add, Keep the denominator |
| 18 | Improper → mixed | Divide and the remainder rides on top | 47/6 → 7 r 5 → 7⁵⁄₆ |
| 19 | Adding fractions | Same bottom, add the top — different bottom, make them match first | Common denominators required |
| 20 | Fraction of an amount | Divide by the Down, times by the Top (DDTT) | ⅗ of 40 → ÷5 then ×3 |
| 21 | Percentage building blocks | Ten by ten, half for five, quarter for twenty-five | 10%→÷10 · 5%→half of that · 25%→÷4 · 50%→÷2 |
| 22 | Sharing in a ratio | ADM | Add the parts · Divide the whole · Multiply back |
| 23 | Direct proportion | Down to one, then up to many | The unitary method |
| 24 | Ratio vs fraction | Ratio splits, fraction shares | 3:5 means 3/8 of the whole |
| 25 | Checking subtraction | Add it back and you should be back | Answer + subtrahend = original |
| 26 | Decimal column work | Points in a pillar | Line up decimal points vertically |
| 27 | Long multiplication | Tens row? Zero first | Place holder before multiplying by the tens digit |
| 28 | Estimating | Guess before you press | Estimate before the formal method |
| 29 | Short/long division steps | DMSB — Dad, Mum, Sister, Brother | Divide, Multiply, Subtract, Bring down |
| 30 | Handling remainders | Buses up, boxes down, money decimal | Round up / round down / express as decimal |
| 31 | Order of operations | BODMAS | Brackets, Orders, Division & Multiplication, Addition & Subtraction (each pair left to right) |
| 32 | Factors vs multiples | Factors are Few and Fit inside; Multiples are Many and Move outside | Factors ≤ the number, multiples ≥ it |
| 33 | Primes to 50 | 2,3,5,7 — 11,13,17,19 — 23,29 — 31,37 — 41,43,47 | The 4-4-2-2-3 decade shape |
| 34 | Divisibility by 3 and 9 | Add the digits and ask again | Digit-sum test |
| 35 | Profit or loss | Sold high, profit in the sky. Sold low, loss below | SP > CP ⇒ profit |
| 36 | Profit percentage base | Percentage sits on Cost | Denominator is always the cost price |
| 37 | Money notation | Two places, always | ₹7.00, ₹7.50, ₹7.05 |
| 38 | a.m. and p.m. | A.M. = After Midnight · P.M. = Past Midday | Before/after noon |
| 39 | 24-hour conversion | Afternoon adds twelve; morning just pads a zero | 3 p.m.→15:00 · 3 a.m.→03:00 |
| 40 | Days in each month | Thirty days hath September, April, June and November… | The calendar rhyme |
| 41 | Leap years | Four is the door, hundred is the wall, four hundred is the key | ÷4 yes, ÷100 no, ÷400 yes |
| 42 | Time subtraction | Time borrows sixty; money borrows a hundred | Base-60 exchange |
| 43 | Unit conversion direction | Big to small, multiply and it'll grow tall. Small to big, divide and it'll shrink | × for down-scaling, ÷ for up-scaling |
| 44 | Triangle types by sides | Equal-lateral, I-sos-two, Scalene-none | 3 equal, 2 equal, 0 equal |
| 45 | Triangle angle sum | Tear the corners, make a straight line | a + b + c = 180° |
| 46 | Quadrilateral family | Square Rules Really Precise Thin Kites | Square, Rectangle, Rhombus, Parallelogram, Trapezium, Kite |
| 47 | Polygon angle sum | Cut it into triangles and count them | (n − 2) × 180° |
| 48 | Polygon names | Try Quietly Pushing Her Home On Nice Days | Tri, Quad, Pent, Hex, Hept, Oct, Non, Dec |
| 49 | Meaning of "regular" | Regular needs both: equal sides AND equal angles | Rhombus and rectangle each fail one test |
| 50 | Faces, edges, vertices | Faces are Flat, Edges are Lines, Vertices are Points | V looks like a corner |
| 51 | Euler's formula | Faces plus Vertices, minus Edges, is always Two | F + V − E = 2 |
| 52 | Prisms vs pyramids | Prisms keep going, pyramids come to a point | Constant cross-section vs apex |
| 53 | Angle types in size order | A Right Old Straight Reflex | Acute, Right, Obtuse, Straight, Reflex |
| 54 | Acute vs obtuse | A cute angle is small; an obtuse person is big and blunt | <90° vs >90° |
| 55 | Using a protractor | Centre on the Corner, Zero on the Line, Read from the Zero | The three-step placement rule |
| 56 | Choosing the protractor scale | Estimate first, then choose | Acute or obtuse decides which reading is possible |
| 57 | The three angle sums | Corner 90, Line 180, Point 360 | Each is double the last |
| 58 | Metric prefixes | King Henry Died By Drinking Chocolate Milk | Kilo, Hecto, Deca, Base, Deci, Centi, Milli |
| 59 | Volume–capacity link | One millilitre fills one cubic centimetre | 1 ml = 1 cm³ |
| 60 | Perimeter vs area | Perimeter is the fence; area is the grass | m vs m² |
| 61 | Rectilinear perimeter | An L is just a rectangle in disguise | Same perimeter as its bounding rectangle |
| 62 | Area of a rectangle | Length times Width, and Square the unit | l × w, answer in cm² |
| 63 | Compound-shape area | Split it or Subtract it — then Sum it | Two valid strategies |
| 64 | Estimating irregular area | Whole ones count, big halves count, small bits don't | Square-counting convention |
| 65 | Volume of a cuboid | LWH — Long Wide High, and cube the unit | V = l × w × h, in cm³ |
| 66 | Litres from cm³ | A thousand cubic centimetres pour one litre | 1,000 cm³ = 1 l |
| 67 | Coordinate order | Along the corridor, then up the stairs | x before y |
| 68 | Naming the axes | X is a cross and goes across; Y is to the sky | Horizontal vs vertical |
| 69 | The transformations | Slide, Flip, Turn | Translation, Reflection, Rotation |
| 70 | Describing a rotation | CAD | Centre, Angle, Direction |
| 71 | Symmetry of regular polygons | As many mirrors as it has sides | Regular n-gon has n lines |
| 72 | Rectangle symmetry trap | A rectangle's diagonal is not a mirror — only a square's is | Rectangle 2 lines, square 4 |
| 73 | Statistical enquiry cycle | PCAI | Plan, Collect, Analyse, Interpret |
| 74 | Discrete vs continuous | Discrete you Count; Continuous you Measure | Counting vs measuring |
| 75 | Tally marks | Four in a row, the fifth lies low | Groups of five |
| 76 | Checking a frequency table | Sum it or you've sunk it | Total must match the observations |
| 77 | Venn/Carroll regions | Both, Only-A, Only-B, Neither | The four cells must total the set |
| 78 | Venn sorting order | Middle first | Fill the intersection before anything else |
| 79 | Chart requirements | TASK | Title, Axes, Scale, Key |
| 80 | Choosing a display | Bars for categories, Lines for time | Bar chart vs line graph |
| 81 | Reading any graph | Scale first, then look | Establish the gridline value before reading |
| 82 | The averages | Mode is Most · Median is Middle · Range is the Reach | Definitions inside the names |
| 83 | Finding the median | No sort, no median | Order the data first, always |
| 84 | Writing a conclusion | SAIL | Statement, Average (+ spread), Interpretation, Limitation |
| 85 | Correlation | Together is not because | Association ≠ causation |
| 86 | Likelihood scale | I Usually Eat Long Chapatis | Impossible, Unlikely, Even, Likely, Certain |
| 87 | Probability formula | Wanted over Total | P = favourable ÷ all possible |
| 88 | Listing outcomes | Fix one, run the other | Systematic sample-space listing |
| 89 | Counting combined outcomes | And means times | 2 coins × 6 dice faces = 12 |
| 90 | Experimental vs theoretical | Theory predicts, Experiment records | Two sources of probability |
| 91 | Sample size | More trials, truer numbers | Law of large numbers, informally |
| 92 | Justifying likelihood | Label, then Because | The word plus the numerical reason |
| 93 | The eight TWM characteristics | Some Great Cooks Can Ceaselessly Classify, Criticise and Improve | Specialising, Generalising, Conjecturing, Convincing, Characterising, Classifying, Critiquing, Improving |
| 94 | TWM pair order | Special before General · Conjecture before Convince · Character before Class · Critique before Improve | The first of each pair feeds the second |

---

## Sources

- Parent syllabus: `../CIE-India_Class-05.md`
- Cambridge Assessment International Education — Cambridge Primary Mathematics (0096) curriculum page: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-primary/curriculum/mathematics/
- Cambridge Assessment International Education — Cambridge Primary curriculum overview: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-primary/curriculum/
- Cambridge Community (Cambridge International teacher support) — Cambridge Primary Mathematics, including the Thinking and Working Mathematically star and its four complementary pairs: https://cambridge-community.org.uk/guide-to/cambridge-primary/mathematics/
- Endorsed resource referenced: *Cambridge Primary Mathematics Learner's Book 5* and *Workbook 5*, Cambridge University Press & Assessment

> ⚠️ **Unverified — objective-by-objective stage placement.** The full Cambridge Primary Mathematics 0096 curriculum framework PDF is distributed to registered Cambridge schools through the Cambridge Primary Support Site and is not publicly downloadable. The Stage 5 sub-topic list used here is the one recorded in the parent syllabus file, which was itself compiled from Cambridge's published stage descriptions and endorsed Stage 5 learner materials. Individual objectives may sit a stage earlier or later in a particular framework edition, and schools sequence within the stage as they choose. The mathematics itself is standard and is not affected.

> Standard mnemonics reproduced here in their common form (BODMAS; "Dad, Mum, Sister, Brother"; "Thirty days hath September"; "King Henry Died By Drinking Chocolate Milk"; the crocodile inequality image; "Five and above, give it a shove") are long-established classroom devices. The remainder were composed for these notes.

**Last written:** 26 July 2026
