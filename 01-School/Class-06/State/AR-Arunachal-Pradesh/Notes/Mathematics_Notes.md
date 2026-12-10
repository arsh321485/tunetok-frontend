---
notes_for: school|AR|Class-06
board: Directorate of School Education, Arunachal Pradesh (SCERT Itanagar; CBSE-affiliated)
level: Class 6 (Middle Stage, NEP 5+3+3+4)
subject: Mathematics
textbook: Ganita Prakash (NCERT, 2024)
session: 2026-27
units_covered: 10
sub_topics_covered: 38
mnemonic_count: 40
last_written: 2026-07-27
---

# Arunachal Pradesh Class 6 — Mathematics: Complete Study Notes

*Based on the syllabus in [`../AR_Class-06.md`](../AR_Class-06.md) §3.1 · Textbook: **Ganita Prakash**, NCERT 2024*

## How to use these notes

Arunachal Pradesh has no separate state board — the Directorate of School Education follows the **NCERT curriculum under NCF-SE 2023**, and Classes 10 and 12 are certified by **CBSE**. So the mathematics here is exactly the national Class 6 course, and everything you learn now is the direct foundation for the CBSE papers four and six years from now.

*Ganita Prakash* is written as **exploration, not instruction** — chapters are called "Number Play" and "Prime Time", not "Whole Numbers" and "Factors". That is deliberate, but it means the *rules* are buried inside the activities. These notes dig them out and state them plainly.

Each sub-topic runs: **Definition → Key facts → Rules/formulas → Worked example → Common errors → 🧠 Mnemonic**.

There is no board exam at Class 6. Assessment is internal — periodic tests, notebook, activity portfolio and term exams.

---

## Unit 1 — Patterns in Mathematics

### 1.1 Number patterns and sequences

**Definition.** A **sequence** is a list of numbers written in a fixed order. The **rule** of a sequence tells you how to get from any term to the next.

**Key facts**

1. Every sequence has two things worth naming: the **first term** and the **rule**.
2. Rules come in two common shapes — **add/subtract a fixed amount** (arithmetic-like), or **multiply by a fixed amount** (geometric-like).
3. The counting numbers 1, 2, 3, 4… are the simplest sequence of all; almost every other one in this chapter is built from them.

**Standard Class 6 sequences**

| Name | Sequence | Rule |
|---|---|---|
| Counting (natural) numbers | 1, 2, 3, 4, 5… | +1 |
| Odd numbers | 1, 3, 5, 7, 9… | +2 |
| Even numbers | 2, 4, 6, 8, 10… | +2 |
| Multiples of 3 | 3, 6, 9, 12… | +3 |
| Triangular numbers | 1, 3, 6, 10, 15… | add 2, then 3, then 4… |
| Square numbers | 1, 4, 9, 16, 25… | n × n |
| Cube numbers | 1, 8, 27, 64… | n × n × n |
| Powers of 2 | 1, 2, 4, 8, 16… | × 2 |
| Powers of 3 | 1, 3, 9, 27, 81… | × 3 |
| Virahānka (Fibonacci) numbers | 1, 1, 2, 3, 5, 8, 13… | add the two before it |

**Rules**

- To find the rule, compute the **differences** between consecutive terms. If the differences are constant, the rule is "+ that number". If the differences themselves form a pattern, look one level deeper.
- To find the rule of a multiplying sequence, compute the **ratio** (divide each term by the one before).

**Worked example**

> Find the next two terms of 2, 6, 12, 20, 30, …
>
> Differences: 6 − 2 = 4, 12 − 6 = 6, 20 − 12 = 8, 30 − 20 = 10.
> The differences are 4, 6, 8, 10 — they go up by 2 each time. Next difference = 12, then 14.
> Next terms: 30 + 12 = **42**, then 42 + 14 = **56**.
>
> *Check:* these are 1×2, 2×3, 3×4, 4×5, 5×6, 6×7, 7×8 — the rule is n(n+1). 6×7 = 42 ✓, 7×8 = 56 ✓.

**Common errors**

- Finding one difference and assuming it holds. Always check **at least three** differences.
- Confusing a multiplying rule with an adding rule: 2, 4, 6, 8 is +2; 2, 4, 8, 16 is ×2. Look at the third term to tell them apart.

> **🧠 Mnemonic — how to crack any sequence**
> **"DIFFERENCE first, RATIO second, DEEPER third"**
> **D** — subtract consecutive terms; constant? Done.
> **R** — divide consecutive terms; constant? Done.
> **D** — if neither works, take differences *of the differences*.
> *Why it sticks:* three moves in a fixed order — you never have to guess where to start.

### 1.2 Visualising patterns

**Definition.** A **figurate number** is a number that can be drawn as a regular arrangement of dots — triangles, squares, hexagons and so on. Drawing the number is often faster than calculating it.

**Key facts**

1. **Triangular numbers** T₁ = 1, T₂ = 3, T₃ = 6, T₄ = 10, T₅ = 15 — dots stacked in a triangle, one more in each row.
2. **Square numbers** S₁ = 1, S₂ = 4, S₃ = 9, S₄ = 16 — dots in an n × n square.
3. **Two consecutive triangular numbers add to a square number**: 1 + 3 = 4, 3 + 6 = 9, 6 + 10 = 16, 10 + 15 = 25.
4. **Odd numbers add up to squares**: 1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16. Adding the next odd number puts an L-shaped border around the square.

**Rules**

`Tₙ = n(n + 1) ÷ 2` — the nth triangular number
`Sₙ = n × n` — the nth square number
`Sum of first n odd numbers = n × n`

**Worked example**

> Find the 10th triangular number two ways.
>
> **Formula:** T₁₀ = 10 × 11 ÷ 2 = 110 ÷ 2 = **55**
> **Picture:** two copies of the triangle fit together into a 10 × 11 rectangle of 110 dots; one triangle is half of it = 55 ✓
>
> Then check fact 3: T₉ + T₁₀ should be a square. T₉ = 9 × 10 ÷ 2 = 45. 45 + 55 = 100 = 10 × 10 ✓

**Common errors**

- Writing Tₙ = n(n+1) and forgetting to halve.
- Assuming the pattern "two triangulars make a square" works for *any* two — it only works for **consecutive** ones.

> **🧠 Mnemonic — triangular number formula**
> **"n, its neighbour, then halve"**
> Tₙ = **n** × **(n + 1)** ÷ **2**
> *Why it sticks:* the picture explains the halving — two triangles clip together into a rectangle, so one triangle is half of it.

> **🧠 Mnemonic — odd numbers make squares**
> **"Odd sums are perfect squares"**
> 1 + 3 + 5 + … + (2n − 1) = n²
> *Why it sticks:* each new odd number is the L-shaped strip you add to grow a square by one unit — count the strip and you get the odd number.

### 1.3 Patterns in shapes

**Definition.** A **shape pattern** repeats or grows a geometric figure by a fixed rule. The question is always the same: *how many pieces at step n?*

**Key facts**

1. **Regular polygons** grow by one side at a time: triangle (3), square (4), pentagon (5), hexagon (6), heptagon (7), octagon (8), nonagon (9), decagon (10).
2. **Matchstick patterns** are the classic exam type: a row of n squares made of matchsticks needs `3n + 1` sticks; a row of n triangles needs `2n + 1`.
3. **Stacked-square (koch-like) and dot-grid patterns** grow by a constant added amount — find that amount and you have the rule.

**Rules**

For a growing shape pattern:
`Number at step n = (constant increase × n) + (starting extra)`

To find it: work out the **increase per step**, multiply by n, then adjust with a constant so step 1 comes out right.

**Worked example**

> Squares are made in a row from matchsticks: 1 square uses 4, 2 squares use 7, 3 squares use 10. How many for 20 squares?
>
> Increase per step = 3. So the rule is `3n + something`.
> At n = 1: 3(1) + something = 4 → something = 1.
> **Rule: 3n + 1.**
> For 20 squares: 3(20) + 1 = 60 + 1 = **61 matchsticks**.
>
> *Why 3n + 1:* the first square needs 4 sticks, and each square after it only needs 3 more because it shares a side.

**Common errors**

- Giving the answer as 4 × 20 = 80 (forgetting shared sides).
- Getting the increase right but not testing the rule against step 1.

> **🧠 Mnemonic — matchstick rules**
> **"SQUARES 3n + 1 · TRIANGLES 2n + 1 — always plus one"**
> Row of n squares → 3n + 1 sticks
> Row of n triangles → 2n + 1 sticks
> *Why it sticks:* the "+1" is the very first upright stick; after that, every new shape only costs you the sides it does *not* share.

### 1.4 Relations between patterns

**Definition.** A **relation between patterns** is a statement that links two different sequences — such as "odd numbers sum to squares" or "triangulars pair into squares".

**Key facts**

1. Consecutive triangular numbers → square numbers (§1.2 fact 3).
2. Sum of first n odd numbers → n² (§1.2 fact 4).
3. Sum of first n counting numbers → the nth triangular number: 1 + 2 + 3 + … + n = n(n+1)/2.
4. Sum of first n even numbers = n(n + 1).
5. Powers of 2 minus 1 give 1, 3, 7, 15, 31 — each is *one less than* the next power of 2.

**Rules**

`1 + 2 + 3 + … + n = n(n + 1) ÷ 2`
`1 + 3 + 5 + … + (2n − 1) = n²`
`2 + 4 + 6 + … + 2n = n(n + 1)`

**Worked example**

> Add 1 + 2 + 3 + … + 100 without adding 100 numbers.
>
> Use the rule: n = 100, so sum = 100 × 101 ÷ 2 = 10100 ÷ 2 = **5050**.
>
> *The picture (Gauss's trick):* pair the ends — 1 + 100 = 101, 2 + 99 = 101, 3 + 98 = 101… There are 50 such pairs, and 50 × 101 = 5050 ✓

**Common errors**

- Using the odd-number rule when the list contains all counting numbers. Check first: does the list go up by 1 or by 2?
- Off-by-one on n. In 1 + 3 + 5 + 7, the last term is 7, but n = **4** (there are four terms), so the sum is 4² = 16, not 7².

> **🧠 Mnemonic — three summation rules**
> **"ALL make triangles · ODD make squares · EVEN make rectangles"**
> All counting numbers → n(n+1)/2, a **triangle**
> Odd numbers → n², a **square**
> Even numbers → n(n+1), a **rectangle**
> *Why it sticks:* each sum is named after the shape its dots actually make. Draw the shape and the formula follows.

---

## Unit 2 — Lines and Angles

### 2.1 Point, line segment, ray, line

**Definition.**

- A **point** marks a position. It has no length, width or thickness. Named with a capital letter: P.
- A **line segment** is the straight path between two points, including both endpoints. Written `AB`. It has a definite length.
- A **ray** starts at one point and goes on forever in one direction. Written `AB` with the starting point first. It has no length.
- A **line** goes on forever in **both** directions. Written `AB` with arrows both ways, or as a single lower-case letter.

**Key facts**

| Figure | Endpoints | Length | Extends |
|---|---|---|---|
| Point | — | none | nowhere |
| Line segment | 2 | measurable | not at all |
| Ray | 1 | infinite | one direction |
| Line | 0 | infinite | both directions |

1. Through **one** point, infinitely many lines can pass.
2. Through **two** distinct points, exactly **one** line can pass. This is why two nails hold a plank straight.
3. Two lines that meet are **intersecting**; the meeting point is the **point of intersection**.
4. Two lines in the same plane that never meet are **parallel**.
5. Three or more points on the same line are **collinear**.

**Rules**

- Order matters for a ray: ray AB ≠ ray BA (different starting points).
- Order does not matter for a line or segment: segment AB = segment BA.

**Worked example**

> Points A, B, C lie on a line in that order, with AB = 4 cm and BC = 3 cm. Name (i) two rays with different starting points, (ii) the length of AC.
>
> (i) Ray AB (starts at A, through B) and ray BC (starts at B, through C). Also ray BA, which points the other way.
> (ii) Since B lies between A and C, AC = AB + BC = 4 + 3 = **7 cm**.

**Common errors**

- Writing "ray BA" when the ray clearly starts at A. **The first letter is always the starting point.**
- Saying a line segment "goes on forever" — that is a line, not a segment.

> **🧠 Mnemonic — the four basics**
> **"Point · Segment · Ray · Line — 0, 2, 1, 0 ends and 0, some, ∞, ∞ length"**
> **P**oint — no size
> **S**egment — **2** ends, measurable
> **R**ay — **1** end, infinite
> **L**ine — **0** ends, infinite
> *Why it sticks:* count the endpoints — 2, then 1, then 0 — and the figures line up from most bounded to least.

> **🧠 Mnemonic — ray notation**
> **"The ray starts where the letter starts"**
> Ray **AB** begins at **A**.
> *Why it sticks:* reading order = travelling order.

### 2.2 Angles and their comparison

**Definition.** An **angle** is the figure formed by two rays sharing a common starting point. The shared point is the **vertex**; the two rays are the **arms**. An angle measures **turning**, not length.

**Key facts**

1. An angle is named with three letters, **vertex in the middle**: ∠ABC has vertex B.
2. The size of an angle does **not** depend on how long you draw the arms. Longer arms, same angle.
3. To compare two angles without a protractor: trace one on paper and lay it on the other.
4. A full turn is 360°; a half turn 180°; a quarter turn 90°.

**Rules**

- To compare by superposition: place vertex on vertex and one arm on one arm; whichever second arm lies further round is the larger angle.

**Worked example**

> ∠PQR is drawn with arms 3 cm long. ∠XYZ is drawn with arms 8 cm long. Both open by the same amount. Which is bigger?
>
> **Neither — they are equal.** Angle measures the turn between the arms, and both turn by the same amount. The 8 cm arms only look more impressive.

**Common errors**

- Judging angle size by arm length. This is the single most common Class 6 angle error.
- Naming an angle with the vertex letter not in the middle (writing ∠BAC when the vertex is B).

> **🧠 Mnemonic — angle naming**
> **"VERTEX IN THE MIDDLE"**
> ∠A**B**C → the vertex is **B**.
> *Why it sticks:* the vertex is where the two arms meet, so its letter sits between the two arm letters — the notation is a little picture of the angle.

> **🧠 Mnemonic — arms don't matter**
> **"It's the TURN, not the LENGTH"**
> *Why it sticks:* think of a door — it opens by the same angle whether the door is wide or narrow.

### 2.3 Measuring angles in degrees

**Definition.** A **degree** (°) is the unit of angle, defined so that a full turn is **360°**. A **protractor** is the instrument used to measure angles.

**Key facts**

1. 360° in a full turn; 180° in a straight angle; 90° in a right angle.
2. A protractor has **two scales** — inner and outer — running in opposite directions.
3. 360 was chosen historically because it divides evenly by 2, 3, 4, 5, 6, 8, 9, 10, 12 — which makes fractions of a turn come out whole.

**Rules — using a protractor**

1. Place the protractor's **centre** exactly on the **vertex**.
2. Line the **baseline (0° line)** up along **one arm**.
3. Read where the **second arm** crosses the scale.
4. Use the scale that starts at **0** on the arm you lined up.

**Worked example**

> An angle is measured and the second arm crosses at both "60" and "120" on the protractor. Which is the answer?
>
> Look at the arm you aligned. If that arm sits on the **0 of the inner scale**, read the inner scale → 60°. If it sits on the **0 of the outer scale**, read the outer → 120°.
> **Sanity check:** the angle looks acute (less than a right angle), so it is **60°**. If it looked obtuse, it would be 120°.

**Common errors**

- Reading the wrong scale — always fix this by eye: is the angle smaller or larger than a right angle?
- Putting the *edge* of the protractor on the vertex instead of the marked **centre point** (which sits slightly above the edge).

> **🧠 Mnemonic — protractor procedure**
> **"CENTRE · BASELINE · READ · CHECK"**
> **C** — centre on the vertex
> **B** — baseline on one arm
> **R** — read where the other arm crosses
> **C** — check against a right angle: acute or obtuse?
> *Why it sticks:* the final C is the one that saves the marks — it catches every wrong-scale error.

### 2.4 Types of angles

**Definition.** Angles are classified by size relative to the right angle (90°) and the straight angle (180°).

**Key facts**

| Type | Size | Example |
|---|---|---|
| **Zero angle** | 0° | arms lying on top of each other |
| **Acute** | more than 0°, less than 90° | 45°, 89° |
| **Right** | exactly 90° | corner of a page |
| **Obtuse** | more than 90°, less than 180° | 91°, 145° |
| **Straight** | exactly 180° | a straight line |
| **Reflex** | more than 180°, less than 360° | 200°, 310° |
| **Complete** | exactly 360° | a full turn |

**Rules**

- Every angle and its reflex partner add to 360°. If the angle is 130°, the reflex angle on the other side is 360 − 130 = 230°.

**Worked example**

> Classify: 37°, 90°, 90.5°, 180°, 275°, 360°.
>
> 37° — acute · 90° — right · 90.5° — obtuse (only just!) · 180° — straight · 275° — reflex · 360° — complete.

**Common errors**

- Calling 91° "right" because it looks right. Classification is by **number**, not by look.
- Forgetting that reflex angles exist; a reflex angle is still a legitimate angle.

> **🧠 Mnemonic — the angle ladder**
> **"A Right Obtuse Student Refuses Class"**
> **A**cute (< 90°) → **R**ight (= 90°) → **O**btuse (90–180°) → **S**traight (= 180°) → **R**eflex (180–360°) → **C**omplete (= 360°)
> *Why it sticks:* the list runs strictly from smallest to largest, so if you can say the sentence you can place any angle.

### 2.5 Drawing angles

**Definition.** **Construction** of an angle means producing an angle of a stated size using a protractor (or, later, compass alone).

**Rules — drawing ∠ABC = 65° with a protractor**

1. Draw ray BC (this is your baseline arm) with a ruler.
2. Put the protractor's centre on **B**, baseline along **BC**.
3. Find 65 on the scale that reads 0 at C. Mark a dot there — call it A.
4. Join B to A with a ruler. Mark the angle arc and label 65°.

**Worked example**

> Draw an angle of 235°.
>
> 235° is reflex — a protractor only reaches 180°. So:
> 360 − 235 = **125°**.
> Draw a 125° angle. The **outside** of it (the way round you did *not* draw) is 235°. Mark the arc on the outside and label it 235°.

**Common errors**

- Trying to measure a reflex angle directly with a 180° protractor.
- Drawing the arm before positioning the protractor, then finding the arm is in the wrong place. **Baseline first, always.**

> **🧠 Mnemonic — drawing reflex angles**
> **"Reflex? Subtract from 360 and mark the OUTSIDE"**
> To draw 235°: draw 360 − 235 = 125°, then label the outside.
> *Why it sticks:* the protractor cannot go past 180°, so you always draw the small angle and claim the big one.

---

## Unit 3 — Number Play

### 3.1 Numbers on grids

**Definition.** A **number grid** arranges numbers in rows and columns so that patterns become visible as shapes.

**Key facts**

1. On a 10-wide grid (1–100), multiples of 10 form the last column and multiples of 5 form two straight columns.
2. Moving one square **right** adds 1; one square **down** adds 10 (on a 10-wide grid).
3. Diagonal moves add 11 (down-right) or 9 (down-left).
4. A **supercell** in *Ganita Prakash* is a cell whose number is larger than all of its immediate neighbours.

**Rules**

On a grid of width w: `moving down one row = + w` · `moving right one column = + 1`

**Worked example**

> On a 1–100 grid (10 wide), what number is two rows below and one column right of 34?
>
> Two rows down: 34 + 10 + 10 = 54. One column right: 54 + 1 = **55**.
> *Check on the grid:* 34 → 44 → 54 → 55 ✓

**Common errors**

- Adding the grid width when moving sideways. **Down = width, right = 1.**
- Falling off the edge — moving right from 40 on a 10-wide grid takes you to 41, which is the *next row*, not the same row.

> **🧠 Mnemonic — grid movement**
> **"DOWN adds the WIDTH · RIGHT adds ONE"**
> *Why it sticks:* going down a row skips a whole row's worth of numbers — that is exactly the width.

### 3.2 Digit sums

**Definition.** The **digit sum** of a number is the total of its digits. Repeating until one digit remains gives the **digital root**.

**Key facts**

1. Digit sum of 487 = 4 + 8 + 7 = 19; digital root = 1 + 9 = 10 → 1 + 0 = **1**.
2. A number is divisible by **3** if its digit sum is divisible by 3.
3. A number is divisible by **9** if its digit sum is divisible by 9.
4. Digit sums are unchanged by rearranging the digits: 487, 748 and 874 all have digit sum 19.

**Worked example**

> Is 5,832 divisible by 9?
>
> Digit sum: 5 + 8 + 3 + 2 = 18. 18 ÷ 9 = 2 ✓
> So **yes, 5832 is divisible by 9**. (Check: 5832 ÷ 9 = 648 ✓)

**Common errors**

- Applying the digit-sum test to divisibility by 2, 4 or 5 — it does **not** work for those. Digit sums test only **3 and 9**.

> **🧠 Mnemonic — digit-sum tests**
> **"THREE and NINE, add the line"**
> Only 3 and 9 are tested by adding digits.
> *Why it sticks:* three rhymes with nine's test partner, and the pair is exclusive — nothing else uses digit sums.

### 3.3 Palindromes

**Definition.** A **palindromic number** reads the same forwards and backwards: 121, 4554, 78987.

**Key facts**

1. All 1-digit numbers are palindromes.
2. 2-digit palindromes are the nine numbers 11, 22, 33 … 99.
3. **Reverse-and-add:** take any number, add its reverse, repeat — most numbers reach a palindrome quickly.
4. Every 4-digit palindrome (abba) is divisible by **11**.

**Worked example**

> Turn 68 into a palindrome by reverse-and-add.
>
> 68 + 86 = 154 (not a palindrome)
> 154 + 451 = 605 (not a palindrome)
> 605 + 506 = **1111** ✓ — a palindrome in three steps.

**Common errors**

- Stopping after one step and declaring failure. The process usually needs two to four rounds.
- Reversing incorrectly when there is a zero: the reverse of 120 is 021 = 21.

> **🧠 Mnemonic — reverse-and-add**
> **"FLIP it, ADD it, REPEAT it"**
> *Why it sticks:* three verbs, and "repeat" is the one students skip.

### 3.4 Estimation

**Definition.** **Estimation** means finding an answer close enough to be useful, quickly, usually by rounding first.

**Key facts**

1. Round to the **nearest ten, hundred or thousand** depending on how rough an answer you need.
2. **Rounding rule:** look at the digit to the right of the rounding place. 5 or more → round up. 4 or less → round down.
3. Estimation is a **check**, not a substitute — always compare your exact answer to your estimate.

**Rules**

`Estimate = round each number, then compute`

**Worked example**

> Estimate 487 × 21, then compute exactly and compare.
>
> **Estimate:** 487 ≈ 500, 21 ≈ 20 → 500 × 20 = **10,000**
> **Exact:** 487 × 21 = 487 × 20 + 487 = 9,740 + 487 = **10,227**
> The estimate is within 3% — close enough to catch a slip. If you had written 1,022 or 102,270, the estimate would have exposed it instantly.

**Common errors**

- Rounding 4.5 down. 5 rounds **up**.
- Rounding both numbers up and then being surprised the estimate is too high. Rounding one up and one down keeps estimates tighter.

> **🧠 Mnemonic — rounding rule**
> **"5 and above, give it a shove · 4 and below, let it go"**
> Digit to the right is 5, 6, 7, 8, 9 → round **up**
> Digit to the right is 0, 1, 2, 3, 4 → round **down**
> *Why it sticks:* it rhymes, and it names the deciding digit rather than the digit you are changing.

### 3.5 Games with number properties

**Definition.** *Ganita Prakash* uses **number games** — Kaprekar's routine, digit-shuffling puzzles, target games — to make properties of numbers visible.

**Key facts — Kaprekar's constant**

1. Take any 4-digit number with **at least two different digits** (e.g. 3524).
2. Arrange the digits in **descending** order, then in **ascending** order.
3. Subtract the smaller from the larger.
4. Repeat. You always reach **6174** — Kaprekar's constant — in **at most 7 steps**.

**Worked example**

> Run Kaprekar's routine on 3524.
>
> 5432 − 2345 = 3087
> 8730 − 0378 = 8352
> 8532 − 2358 = **6174** ✓
> Once at 6174: 7641 − 1467 = 6174 — it stays there forever.

**Other games**

- **Digit shuffling:** the difference between a 2-digit number and its reverse is always a multiple of **9** (72 − 27 = 45 = 9 × 5).
- **Target games:** given four digits and the four operations, reach a stated target — practises order of operations.

**Common errors**

- Using a number with all four digits the same (1111) — the routine collapses to 0, which is why the rule requires two different digits.
- Forgetting leading zeros: after 8730, the ascending arrangement is 0378, not 378. The subtraction must stay 4-digit.

> **🧠 Mnemonic — Kaprekar's routine**
> **"BIG minus SMALL, land on 6174"**
> Descending − ascending, repeat, always **6174**, in at most **7** steps.
> *Why it sticks:* 6174 — read it as "**6**1**7**4", and note 6 + 1 + 7 + 4 = 18, a multiple of 9, which is why the routine works at all.

### 3.6 Mental arithmetic

**Definition.** **Mental arithmetic** is computing without writing, by reshaping the numbers into friendlier ones.

**Key strategies**

| Strategy | How | Example |
|---|---|---|
| **Compensate** | round, then correct | 47 + 38 = 47 + 40 − 2 = 85 |
| **Split (partition)** | break into tens and ones | 36 × 4 = (30 × 4) + (6 × 4) = 120 + 24 = 144 |
| **Double and halve** | halve one factor, double the other | 25 × 16 = 50 × 8 = 100 × 4 = 400 |
| **Use ten** | multiply by 10 and adjust | 99 × 7 = 700 − 7 = 693 |
| **Make friendly pairs** | reorder to make tens | 7 + 8 + 3 + 2 = (7 + 3) + (8 + 2) = 20 |

**Worked example**

> Compute 48 × 25 mentally.
>
> Double-and-halve: 48 × 25 = 24 × 50 = 12 × 100 = **1200**.
> *Or:* 25 = 100 ÷ 4, so 48 × 25 = 48 × 100 ÷ 4 = 4800 ÷ 4 = 1200 ✓

**Common errors**

- Compensating in the wrong direction: if you rounded 38 **up** to 40, you must **subtract** the 2 back.
- Doubling and halving the *same* number (both must change, in opposite directions).

> **🧠 Mnemonic — mental maths toolkit**
> **"CoSDUM"** → *"Cos Dum"*
> **Co** — Compensate
> **S** — Split
> **D** — Double and halve
> **U** — Use ten
> **M** — Make friendly pairs
> *Why it sticks:* five tools; try them in that order and one of them always fits.

---

## Unit 4 — Data Handling and Presentation

### 4.1 Collecting and organising data

**Definition.** **Data** is a collection of facts, figures or observations gathered for a purpose. **Raw data** is data as first collected, in no particular order.

**Key facts**

1. **Primary data** — you collect it yourself (a class survey).
2. **Secondary data** — someone else collected it (a census report, a newspaper table).
3. A **tally mark** system groups counts in fives: ‖‖‖ with the fifth stroke crossing the first four.
4. A **frequency** is how many times a value occurs. A **frequency table** lists each value with its frequency.

**Rules**

- The frequencies in a table must add to the **total number of observations**. Always check this.
- Tally in fives because the eye can count groups of five faster and more reliably than long rows.

**Worked example**

> Favourite fruits of 20 pupils: apple, orange, apple, banana, orange, apple, banana, apple, orange, banana, apple, apple, orange, banana, apple, orange, banana, apple, apple, orange.
>
> | Fruit | Tally | Frequency |
> |---|---|---|
> | Apple | ‖‖‖‖ ‖‖‖‖ | 9 |
> | Orange | ‖‖‖‖ | 6 |
> | Banana | ‖‖‖‖ | 5 |
> | **Total** | | **20** ✓
>
> Total = 9 + 6 + 5 = 20 ✓ matches the number of pupils.

**Common errors**

- Forgetting the total check — the commonest way a tally error survives to the graph.
- Making one tally stroke per group of five instead of crossing four.

> **🧠 Mnemonic — data handling steps**
> **"COTIP"** → **C**ollect · **O**rganise · **T**abulate · **I**llustrate · **P**resent-and-interpret
> **C** — collect the data
> **O** — organise (sort it)
> **T** — tabulate (tally and frequency)
> **I** — illustrate (pictograph or bar graph)
> **P** — interpret (answer the question you started with)
> *Why it sticks:* five steps in the order every data question walks through — and the last one is the one worth the most marks.

### 4.2 Pictographs

**Definition.** A **pictograph** represents data using pictures or symbols, where one symbol stands for a fixed number of items.

**Key facts**

1. Every pictograph must have a **key** (also called a scale): "🍎 = 5 pupils".
2. **Part-symbols** show quantities between multiples: half an apple = 2.5 pupils if one apple = 5.
3. Pictographs are best for **small, whole-number-friendly** data sets.

**Rules**

`Number of symbols = quantity ÷ key value`

**Worked example**

> Draw a pictograph for the fruit data above with key 🍎 = 3 pupils.
>
> Apple: 9 ÷ 3 = **3 symbols**
> Orange: 6 ÷ 3 = **2 symbols**
> Banana: 5 ÷ 3 = 1⅔ → **1 full symbol + a two-thirds symbol**
>
> Because banana does not divide neatly, a key of 3 is a poor choice here. A key of **1** would be cleaner for this data.

**Common errors**

- Omitting the key. Without it the pictograph means nothing and scores zero.
- Drawing symbols of different sizes — the eye compares area, so unequal symbols mislead.

> **🧠 Mnemonic — pictograph essentials**
> **"No KEY, no meaning"**
> Every pictograph needs: **Title · Key · Equal-sized symbols · Labels**
> *Why it sticks:* it names the failure, not the requirement — and forgetting the key is the failure that actually happens.

### 4.3 Bar graphs

**Definition.** A **bar graph** represents data with rectangular bars whose **lengths** are proportional to the values.

**Key facts**

1. Bars have **equal width** and **equal gaps** between them. Only the length varies.
2. The vertical axis needs a **uniform scale** starting at **0**.
3. Bars may be vertical (column graph) or horizontal.
4. A **double bar graph** compares two sets of data side by side.

**Rules — the five things every bar graph needs**

1. **Title**
2. **Labelled axes** (with units)
3. **Uniform scale** starting at 0
4. **Equal bar widths and gaps**
5. **Category labels**

**Worked example**

> Draw a bar graph for: Apple 9, Orange 6, Banana 5.
>
> **Scale:** values go to 9, so use 1 cm = 2 pupils; the axis runs 0, 2, 4, 6, 8, 10.
> **Bar heights:** Apple 9 ÷ 2 = 4.5 cm · Orange 6 ÷ 2 = 3 cm · Banana 5 ÷ 2 = 2.5 cm
> **Title:** "Favourite Fruit of 20 Pupils, Class 6"
> **Axes:** x = Fruit, y = Number of pupils
>
> **Reading it back:** the tallest bar (Apple) is the **mode** — the most common value. The difference between tallest and shortest = 9 − 5 = 4 pupils.

**Common errors**

- Starting the vertical axis at something other than 0 — this exaggerates differences and is the classic misleading-graph trick.
- Using a non-uniform scale (0, 2, 5, 10).
- Varying bar widths.

> **🧠 Mnemonic — bar graph checklist**
> **"TALUS"**
> **T** — Title
> **A** — Axes labelled with units
> **L** — Labels on each category
> **U** — Uniform scale from zero
> **S** — Same width bars, same gaps
> *Why it sticks:* TALUS is a bone in the ankle — the bit that holds you upright, like the five things holding a graph up.

### 4.4 Drawing inferences

**Definition.** An **inference** is a conclusion drawn from data — going beyond "what the graph shows" to "what that means".

**Key facts**

1. The **mode** is the most frequent value — the tallest bar.
2. The **range** is largest value minus smallest value.
3. A valid inference uses **only** what the data shows. "Apples are healthiest" is not an inference from a popularity survey.

**Worked example**

> From the fruit graph, state three things you can conclude and one you cannot.
>
> **Can:** (i) Apple is the most popular fruit (mode). (ii) 9 out of 20 = **45%** chose apple. (iii) The range is 9 − 5 = **4 pupils**, so preferences are fairly close.
> **Cannot:** "Apple is the most popular fruit in Arunachal Pradesh." — the sample is 20 pupils in one class, not the state.

**Common errors**

- Over-generalising from a small sample.
- Reading exact values off a graph when the scale only allows estimates.

> **🧠 Mnemonic — safe inference**
> **"Only what the DATA says, only for WHO was ASKED"**
> *Why it sticks:* two limits — the values, and the sample. Every wrong inference breaks one of them.

---

## Unit 5 — Prime Time

### 5.1 Factors and multiples

**Definition.**

- A **factor** of a number divides it exactly, leaving remainder 0.
- A **multiple** of a number is what you get by multiplying it by a counting number.

**Key facts**

1. 1 is a factor of **every** number. Every number is a factor of **itself**.
2. Every number has a **finite** number of factors but **infinitely many** multiples.
3. The smallest factor of any number is **1**; the largest is **the number itself**.
4. The smallest multiple of a number is **the number itself**.
5. Factors of a number are always **less than or equal to** it; multiples are always **greater than or equal to** it.

**Rules**

To list all factors of N, test 1, 2, 3, … and stop when the test number squared exceeds N — every factor found gives you its partner for free.

**Worked example**

> List all factors of 36.
>
> 1 × 36 · 2 × 18 · 3 × 12 · 4 × 9 · 6 × 6
> Stop at 6, because 7 × 7 = 49 > 36.
> **Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36** — nine factors.
>
> *Note:* 36 has an **odd** number of factors because it is a perfect square (6 pairs with itself).

**Common errors**

- Swapping the words. **Factors go INTO the number; multiples come OUT of it.**
- Missing a factor by not working in pairs. Pairing catches everything.

> **🧠 Mnemonic — factor vs multiple**
> **"Factors are FEWER and FIT INSIDE · Multiples are MANY and MARCH ON"**
> Factors ≤ the number, finite in count.
> Multiples ≥ the number, infinite in count.
> *Why it sticks:* both F-words go together (Factor, Fewer, Fits), both M-words go together (Multiple, Many, Marches).

### 5.2 Prime and composite numbers

**Definition.**

- A **prime number** has **exactly two** factors: 1 and itself.
- A **composite number** has **more than two** factors.
- **1 is neither prime nor composite** — it has only one factor.

**Key facts**

1. Primes up to 50: **2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47** — fifteen of them.
2. **2 is the only even prime.** Every other even number has 2 as a third factor.
3. 2 and 3 are the only **consecutive** primes.
4. There are infinitely many primes (proved by Euclid).
5. The **Sieve of Eratosthenes** finds primes: list 1–100, cross out 1, keep 2 and cross its multiples, keep 3 and cross its multiples, and so on.

**Worked example**

> Is 91 prime?
>
> Test the primes in order: 2? no (odd). 3? 9+1 = 10, not divisible by 3. 5? doesn't end in 0 or 5. 7? **91 ÷ 7 = 13** ✓
> So 91 = 7 × 13 — **composite**, not prime. This one catches almost everybody.
>
> *When to stop testing:* stop when your test prime squared exceeds the number. For 91, 11² = 121 > 91, so testing 2, 3, 5, 7 is enough.

**Common errors**

- Calling 1 prime. It is not — a prime needs **exactly two** factors, and 1 has one.
- Calling 2 composite because it is even. 2 is prime.
- Calling 91, 51 (= 3 × 17) or 87 (= 3 × 29) prime. They all look prime and are not.

> **🧠 Mnemonic — the primes to 50**
> **"2, 3, 5, 7 · 11, 13, 17, 19 · 23, 29 · 31, 37 · 41, 43, 47"**
> Chant in the groups shown: **four, four, two, two, three** = 15 primes.
> *Why it sticks:* the grouping follows the decades, so you can rebuild the list by walking through the tens.

> **🧠 Mnemonic — the one-and-two rule**
> **"ONE is neither · TWO is the only even prime"**
> *Why it sticks:* both exceptions in one breath, and they are the only two exceptions there are.

### 5.3 Divisibility rules

**Definition.** A **divisibility rule** is a shortcut that tells you whether one number divides another without doing the division.

**Rules**

| Divisor | Test | Example |
|---|---|---|
| **2** | last digit is 0, 2, 4, 6 or 8 | 3,476 ✓ |
| **3** | digit sum divisible by 3 | 4,521 → 12 ✓ |
| **4** | last **two** digits form a multiple of 4 | 7,316 → 16 ✓ |
| **5** | last digit is 0 or 5 | 8,905 ✓ |
| **6** | passes **both** the 2 test and the 3 test | 4,512 ✓ |
| **8** | last **three** digits form a multiple of 8 | 51,024 → 024 ✓ |
| **9** | digit sum divisible by 9 | 5,832 → 18 ✓ |
| **10** | last digit is 0 | 4,570 ✓ |
| **11** | alternating digit sum difference is 0 or a multiple of 11 | 4,829 → (4+2) − (8+9) = −11 ✓ |

**Worked example**

> Test 3,672 for divisibility by 2, 3, 4, 6, 8, 9.
>
> **2:** ends in 2 ✓
> **3:** 3+6+7+2 = 18, and 18 ÷ 3 = 6 ✓
> **4:** last two digits 72, and 72 ÷ 4 = 18 ✓
> **6:** passes 2 and 3 ✓
> **8:** last three digits 672, and 672 ÷ 8 = 84 ✓
> **9:** digit sum 18, and 18 ÷ 9 = 2 ✓
> So 3,672 is divisible by **2, 3, 4, 6, 8 and 9**.

**Common errors**

- Testing 6 by checking only 3 (or only 2). **6 needs both.**
- Using the digit-sum test for 4 or 8. Those need the last two/three **digits**, not the sum.

> **🧠 Mnemonic — which test for which divisor**
> **"LAST DIGITS for 2, 4, 5, 8, 10 · DIGIT SUMS for 3 and 9 · BOTH for 6"**
> **2** — last 1 digit · **4** — last 2 digits · **8** — last 3 digits
> **5, 10** — last 1 digit
> **3, 9** — add all digits
> **6** — pass 2 **and** 3
> *Why it sticks:* 2, 4, 8 need 1, 2, 3 digits respectively — the powers of two need as many digits as their power.

### 5.4 Prime factorisation

**Definition.** **Prime factorisation** expresses a number as a product of prime numbers only. Every composite number has exactly **one** prime factorisation (the Fundamental Theorem of Arithmetic).

**Rules — the factor tree**

1. Write the number.
2. Split it into any two factors.
3. Keep splitting composite branches until every leaf is prime.
4. Write the primes in increasing order, using powers for repeats.

**Worked example**

> Prime factorise 360.
>
> ```
>          360
>         /   \
>       36     10
>      /  \   /  \
>     6    6 2    5
>    / \  / \
>   2  3 2  3
> ```
> Leaves: 2, 3, 2, 3, 2, 5
> **360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5**
>
> *Check:* 8 × 9 × 5 = 360 ✓
>
> *Different tree, same answer:* start 360 = 4 × 90 instead — you still land on 2³ × 3² × 5. That is the Fundamental Theorem in action.

**Common errors**

- Stopping while a composite leaf remains (leaving 4 or 9 in the answer).
- Including 1 in the factorisation. 1 is not prime, so it never appears.

> **🧠 Mnemonic — factor tree discipline**
> **"Split till every LEAF is PRIME"**
> *Why it sticks:* the tree image tells you exactly when to stop — no green leaves left to split.

### 5.5 HCF and LCM foundations

**Definition.**

- The **HCF (Highest Common Factor)** of two numbers is the largest number that divides both.
- The **LCM (Lowest Common Multiple)** is the smallest number that both divide into.

**Rules — the prime factorisation method**

- **HCF:** take each prime that appears in **both**, with the **lower** power. Multiply.
- **LCM:** take **every** prime that appears in either, with the **higher** power. Multiply.
- `HCF × LCM = product of the two numbers` (for two numbers only).

**Worked example**

> Find the HCF and LCM of 36 and 60.
>
> 36 = 2² × 3²
> 60 = 2² × 3 × 5
>
> **HCF** — common primes at lower power: 2² × 3¹ = 4 × 3 = **12**
> **LCM** — all primes at higher power: 2² × 3² × 5 = 4 × 9 × 5 = **180**
>
> *Check:* HCF × LCM = 12 × 180 = 2,160. And 36 × 60 = 2,160 ✓

**Real use.** HCF answers "what is the largest equal group I can make?" LCM answers "when will these two cycles coincide again?"

> Two buses leave a station in Itanagar, one every 12 minutes and one every 18 minutes. If they leave together at 6:00 am, when do they next leave together?
> LCM(12, 18): 12 = 2² × 3, 18 = 2 × 3² → LCM = 2² × 3² = **36 minutes** → **6:36 am**.

**Common errors**

- Swapping the rules. **HCF takes the LOWER powers of the SHARED primes; LCM takes the HIGHER powers of ALL primes.**
- Using the HCF × LCM identity for three numbers — it only holds for two.

> **🧠 Mnemonic — HCF vs LCM**
> **"HCF is High-name but LOW-power and SHARED · LCM is Low-name but HIGH-power and ALL"**
> **HCF** — *Highest* Common Factor, but you take the **lower** power, only of **common** primes. Answer is **small**.
> **LCM** — *Lowest* Common Multiple, but you take the **higher** power, of **all** primes. Answer is **large**.
> *Why it sticks:* it names the trap head-on — the words "highest" and "lowest" point the opposite way to what you do with the powers.

### 5.6 Co-primes

**Definition.** Two numbers are **co-prime** (or relatively prime) if their **HCF is 1** — they share no factor except 1.

**Key facts**

1. Co-prime numbers need not be prime themselves: 8 and 9 are co-prime, though both are composite.
2. Any two **consecutive** numbers are always co-prime (n and n+1 share only 1).
3. Any two distinct **primes** are always co-prime.
4. If a and b are co-prime, then LCM(a, b) = a × b.

**Worked example**

> Are 14 and 15 co-prime? Are 14 and 21?
>
> **14 and 15:** 14 = 2 × 7, 15 = 3 × 5. No shared prime → HCF = 1 → **co-prime** ✓ (also consecutive, so guaranteed).
> **14 and 21:** 14 = 2 × 7, 21 = 3 × 7. Both contain **7** → HCF = 7 → **not co-prime**.

**Common errors**

- Thinking co-prime means "both prime". It means **no shared factor**, which is a different thing.

> **🧠 Mnemonic — co-prime test**
> **"Share NOTHING but ONE"**
> HCF = 1 → co-prime. Consecutive numbers always qualify.
> *Why it sticks:* it is the definition in three words, and it makes clear that the numbers themselves need not be prime.

---

## Unit 6 — Perimeter and Area

### 6.1 Perimeter of polygons

**Definition.** The **perimeter** of a closed figure is the total distance around its boundary. It is a **length**, so it is measured in cm, m, km.

**Rules**

| Shape | Perimeter formula |
|---|---|
| Any polygon | sum of all sides |
| Rectangle | `2 × (length + breadth)` |
| Square | `4 × side` |
| Equilateral triangle | `3 × side` |
| Regular polygon of n sides | `n × side` |

**Worked example**

> A rectangular field near Itanagar is 45 m long and 30 m wide. Fencing costs ₹60 per metre. What is the total cost?
>
> Perimeter = 2 × (45 + 30) = 2 × 75 = **150 m**
> Cost = 150 × 60 = **₹9,000**
>
> *Second part:* if a square field had the same perimeter, its side would be 150 ÷ 4 = 37.5 m.

**Common errors**

- Using `length + breadth` and forgetting to double.
- Giving perimeter in cm² — perimeter is a length, so **never** squared units.

> **🧠 Mnemonic — perimeter meaning**
> **"PERIMETER = the PATH you walk RIM to RIM"**
> Rectangle: 2(l + b) · Square: 4s
> *Why it sticks:* "peri-" means *around* (as in perimeter fence, periscope) — and a path has length, never area.

### 6.2 Area of rectangles and squares

**Definition.** **Area** is the amount of surface a flat figure covers. It is measured in **square** units: cm², m², km².

**Rules**

`Area of rectangle = length × breadth`
`Area of square = side × side = side²`

Unit conversions:
`1 m² = 10,000 cm²` (because 1 m = 100 cm, and 100 × 100 = 10,000)
`1 km² = 1,000,000 m²`

**Worked example**

> A room is 6 m by 4.5 m. Tiles are 30 cm × 30 cm. How many tiles are needed?
>
> **Room area:** 6 × 4.5 = 27 m²
> **Tile area:** 30 × 30 = 900 cm². Convert: 900 ÷ 10,000 = 0.09 m²
> **Tiles needed:** 27 ÷ 0.09 = **300 tiles**
>
> *Check by counting rows instead:* the room is 600 cm by 450 cm. Along the length, 600 ÷ 30 = 20 tiles. Along the width, 450 ÷ 30 = 15 tiles. 20 × 15 = 300 ✓

**Common errors**

- Mixing units without converting. Metres and centimetres cannot be multiplied together.
- Using `1 m² = 100 cm²`. It is **10,000** — you square the conversion factor too.

> **🧠 Mnemonic — squaring the conversion**
> **"Convert the UNIT, then SQUARE the CONVERSION"**
> 1 m = 100 cm → 1 m² = 100² = **10,000** cm²
> 1 km = 1000 m → 1 km² = 1000² = **1,000,000** m²
> *Why it sticks:* an area has two directions, so the conversion happens twice.

> **🧠 Mnemonic — perimeter vs area units**
> **"Around = plain units · Covered = SQUARE units"**
> Perimeter → cm, m · Area → cm², m²
> *Why it sticks:* if the answer has a little 2 on it, it must be about covering, not walking.

### 6.3 Area by counting squares

**Definition.** For an **irregular** figure, area can be found by drawing it on squared paper and counting the squares it covers.

**Rules — the counting convention**

| What you see | Count as |
|---|---|
| Fully covered square | **1** |
| More than half covered | **1** |
| Exactly half covered | **½** |
| Less than half covered | **0** |

**Worked example**

> A leaf is traced on 1 cm squared paper. Counting gives: 12 full squares, 7 more-than-half, 4 exactly-half, 9 less-than-half.
>
> Area = 12 × 1 + 7 × 1 + 4 × ½ + 9 × 0
> = 12 + 7 + 2 + 0
> = **21 cm²**

**Common errors**

- Counting every partly-covered square as 1 — this overestimates badly.
- Forgetting units. The answer is in **cm²** if the grid squares are 1 cm.

> **🧠 Mnemonic — the counting rule**
> **"FULL and MORE = 1 · HALF = ½ · LESS = 0"**
> *Why it sticks:* it is a rounding rule, exactly like "5 and above, give it a shove" — the over-halves round up, the under-halves round down, and true halves split the difference.

### 6.4 Area of triangles as half-rectangles

**Definition.** A triangle drawn inside a rectangle with the same base and height covers exactly **half** the rectangle.

**Rules**

`Area of triangle = ½ × base × height`

The **height** must be **perpendicular** to the base — the shortest distance from the base to the opposite vertex, not the slanted side.

**Worked example**

> A triangular vegetable plot has base 12 m and perpendicular height 7 m. Find its area.
>
> Area = ½ × 12 × 7 = ½ × 84 = **42 m²**
>
> *Why the half:* draw the 12 m × 7 m rectangle around it. Rectangle area = 84 m². The triangle's two off-cuts fit together to fill the other half exactly.

**Common errors**

- Using a slanted side as the height. Height is always the **perpendicular** distance.
- Forgetting the ½. If your triangle answer equals base × height, you have skipped it.

> **🧠 Mnemonic — triangle area**
> **"HALF the BASE times the HEIGHT — and the HEIGHT stands UP STRAIGHT"**
> Area = ½ × b × h, with h ⊥ b
> *Why it sticks:* the rhyme carries the two things students drop — the half, and the perpendicularity.

---

## Unit 7 — Fractions

### 7.1 Fractions as parts and as numbers on the number line

**Definition.** A **fraction** `a/b` represents a parts out of b equal parts of a whole. The top number is the **numerator**, the bottom the **denominator**.

**Key facts**

1. The parts must be **equal** — cutting a chapati into two unequal bits does not give halves.
2. A fraction is also a **number with a position** on the number line: ¾ sits three-quarters of the way from 0 to 1.
3. **Proper fraction:** numerator < denominator (value < 1), e.g. ⅗.
4. **Improper fraction:** numerator ≥ denominator (value ≥ 1), e.g. 7/5.
5. **Mixed number:** a whole plus a proper fraction, e.g. 1⅖.
6. **Unit fraction:** numerator 1, e.g. ⅐.

**Rules**

To place a/b on the number line: divide the segment from 0 to 1 into b equal parts, count a of them.

Improper → mixed: divide numerator by denominator. `quotient remainder/denominator`
Mixed → improper: `(whole × denominator + numerator) / denominator`

**Worked example**

> Convert 17/5 to a mixed number, then back.
>
> **To mixed:** 17 ÷ 5 = 3 remainder 2 → **3⅖**
> **Back:** (3 × 5 + 2) / 5 = (15 + 2)/5 = **17/5** ✓
> **On the number line:** 3⅖ lies between 3 and 4, two-fifths of the way along.

**Common errors**

- Writing 3⅖ as 3 × ⅖. A mixed number means **plus**, not times: 3 + ⅖.
- Assuming a bigger denominator means a bigger fraction. ⅒ is *smaller* than ½ — more parts means each part is tinier.

> **🧠 Mnemonic — numerator and denominator**
> **"Denominator is DOWN and DECIDES the size · Numerator is the NUMBER you take"**
> **D**enominator — **D**own, and it says how many pieces the whole was cut into
> **N**umerator — the **N**umber of those pieces you have
> *Why it sticks:* both start with the same letter as their position or job.

> **🧠 Mnemonic — mixed to improper**
> **"Multiply, Add, Keep the bottom"** — *MAK*
> 3⅖ → 3 **×** 5 = 15, **+** 2 = 17, keep 5 → 17/5
> *Why it sticks:* three moves, and the last one warns you not to touch the denominator.

### 7.2 Equivalent fractions

**Definition.** **Equivalent fractions** name the same quantity with different numbers: ½ = 2/4 = 3/6 = 50/100.

**Rules**

`Multiply or divide numerator AND denominator by the same non-zero number.`

A fraction is in **lowest terms (simplest form)** when the HCF of numerator and denominator is 1.

**Worked example**

> Reduce 36/48 to lowest terms.
>
> HCF(36, 48): 36 = 2² × 3², 48 = 2⁴ × 3 → HCF = 2² × 3 = 12
> 36 ÷ 12 = 3, 48 ÷ 12 = 4
> **36/48 = ¾**
>
> *Or in steps:* 36/48 → ÷2 → 18/24 → ÷2 → 9/12 → ÷3 → ¾. Same answer, more steps.

**Common errors**

- **Adding** the same number to top and bottom. 1/2 + 1 over 2 + 1 = 2/3, which is not ½. Only **multiplying and dividing** preserve value.
- Stopping before lowest terms (leaving 9/12).

> **🧠 Mnemonic — what keeps a fraction equal**
> **"×  and ÷ keep it TRUE · + and − make it NEW"**
> Multiply/divide top and bottom by the same number → equivalent.
> Add/subtract → a completely different fraction.
> *Why it sticks:* it rhymes, and it names the exact operation that goes wrong.

### 7.3 Comparison of fractions

**Definition.** To **compare** fractions is to decide which represents more.

**Rules — three cases**

| Case | Method |
|---|---|
| **Same denominator** | bigger numerator wins: 5/7 > 3/7 |
| **Same numerator** | **smaller** denominator wins: 3/5 > 3/8 |
| **Neither** | convert to a common denominator (use the LCM), then compare numerators |

**Cross-multiplication shortcut:** to compare a/b and c/d, compare `a × d` with `c × b`. The bigger product sits over the bigger fraction.

**Worked example**

> Compare ⅝ and ⅔.
>
> **Common denominator:** LCM(8, 3) = 24. ⅝ = 15/24, ⅔ = 16/24. Since 16 > 15, **⅔ > ⅝**.
> **Cross-multiply check:** 5 × 3 = 15, 2 × 8 = 16. 16 > 15, so ⅔ is larger ✓
>
> Arrange in ascending order: ½, ⅔, ⅝, ¾
> Common denominator 24: 12/24, 16/24, 15/24, 18/24
> Ascending: 12, 15, 16, 18 → **½ < ⅝ < ⅔ < ¾**

**Common errors**

- Comparing by denominator alone. 3/8 is not bigger than 3/5 just because 8 > 5.
- Cross-multiplying but then reading the answer onto the wrong fraction. The product **belongs to the numerator it came from**.

> **🧠 Mnemonic — same numerator rule**
> **"More people, smaller slice"**
> 3/5 vs 3/8 — the same 3 slices, but the ⅛ slices are smaller, so **3/5 wins**.
> *Why it sticks:* it is the chapati at the table. More people sharing means each gets less.

### 7.4 Addition and subtraction of fractions

**Rules**

**Like fractions (same denominator):** add or subtract the numerators; keep the denominator.
`a/c ± b/c = (a ± b)/c`

**Unlike fractions:**
1. Find the LCM of the denominators.
2. Convert both to equivalent fractions with that denominator.
3. Add or subtract the numerators.
4. Simplify; convert improper to mixed if asked.

**Mixed numbers:** either convert to improper first (safer), or add wholes and fractions separately (faster, but watch for carrying).

**Worked example**

> Compute 2¾ + 1⅚.
>
> **Method 1 — improper first:**
> 2¾ = 11/4 · 1⅚ = 11/6
> LCM(4, 6) = 12 → 11/4 = 33/12 · 11/6 = 22/12
> 33/12 + 22/12 = 55/12 = **4 7/12**
>
> **Method 2 — separately:**
> Wholes: 2 + 1 = 3
> Fractions: ¾ + ⅚ = 9/12 + 10/12 = 19/12 = 1 7/12
> Total: 3 + 1 7/12 = **4 7/12** ✓ (note the carry of 1 from the fractions)

**Common errors**

- **Adding denominators.** ½ + ⅓ is **not** 2/5. Convert first: 3/6 + 2/6 = 5/6.
- Forgetting to carry when the fraction parts of mixed numbers add to more than 1.

> **🧠 Mnemonic — never add denominators**
> **"You can't add SLICES of DIFFERENT SIZES"**
> ½ + ⅓ ≠ 2/5. Make the slices the same size first (common denominator), then add.
> *Why it sticks:* it explains *why* the rule exists rather than just stating it — half a chapati and a third of a chapati are not "two fifths" of anything.

### 7.5 Brahmagupta's rules for fractions

**Definition.** **Brahmagupta** (598–668 CE), in the *Brāhmasphuṭasiddhānta*, set out systematic rules for combining fractions — among the earliest such statements anywhere. *Ganita Prakash* presents fraction arithmetic through this narrative.

**Key facts**

1. Brahmagupta stated addition of unlike fractions as: multiply each numerator by the other denominator, add, and put the result over the product of the denominators.
2. In modern notation: `a/b + c/d = (ad + cb)/(bd)`
3. This always works but does not always give lowest terms — the LCM method gives smaller numbers.
4. Brahmagupta also gave the first known systematic rules for **zero** and for **negative numbers** (see Unit 10).

**Worked example**

> Add ⅝ + ⅔ by Brahmagupta's rule, and compare with the LCM method.
>
> **Brahmagupta:** (5 × 3 + 2 × 8) / (8 × 3) = (15 + 16)/24 = **31/24 = 1 7/24**
> **LCM method:** LCM(8,3) = 24 → 15/24 + 16/24 = 31/24 ✓ — identical here, because 8 and 3 are co-prime so their product *is* their LCM.
>
> **Where they differ:** ¾ + ⅚
> Brahmagupta: (3 × 6 + 5 × 4)/(4 × 6) = (18 + 20)/24 = 38/24 = **19/12**
> LCM: LCM(4,6) = 12 → 9/12 + 10/12 = **19/12** ✓ same answer, but Brahmagupta needed simplifying.

**Common errors**

- Multiplying the numerator by its **own** denominator instead of the other one.
- Not simplifying at the end — Brahmagupta's rule often leaves a reducible fraction.

> **🧠 Mnemonic — Brahmagupta's rule**
> **"CROSS on top, MULTIPLY below"**
> a/b + c/d = (a**d** + c**b**) / (b**d**)
> Each numerator crosses to the *other* denominator; the bottom is just the two denominators multiplied.
> *Why it sticks:* draw the X between the two fractions — the X is literally the crossing.

---

## Unit 8 — Playing with Constructions

### 8.1 Using ruler and compass

**Definition.** A **geometric construction** produces an exact figure using only an ungraduated ruler (for straight lines) and a compass (for circles and equal lengths). Measurements are not read off; they are transferred.

**Key facts**

1. The compass **carries** a length — that is its real job, not just drawing circles.
2. Construction arcs must be **left visible**; erasing them loses marks.
3. Every construction reduces to two moves: **draw a straight line** and **draw a circle of a chosen radius**.

**Rules — copying a line segment**

1. Draw a working line and mark point P on it.
2. Open the compass to the length of the given segment AB.
3. With centre P, draw an arc cutting the line at Q.
4. PQ = AB.

**Worked example**

> Construct a perpendicular bisector of a 6 cm segment AB.
>
> 1. Draw AB = 6 cm.
> 2. Open the compass to **more than half** of AB (say 4 cm).
> 3. With centre A, draw arcs above and below the line.
> 4. With the **same** radius and centre B, draw arcs cutting the first two. Call the crossings P and Q.
> 5. Join PQ. It cuts AB at its midpoint M, at 90°.
> 6. **Check:** measure AM and MB — both should be 3 cm.
>
> *Why "more than half":* if the radius is less than half of AB, the arcs never meet.

**Common errors**

- Changing the compass radius between the two centres. The radius **must stay the same**.
- Using a radius less than half the segment, so the arcs miss.
- Rubbing out the arcs to make the drawing "neat".

> **🧠 Mnemonic — perpendicular bisector**
> **"SAME radius, MORE than half, BOTH ends, JOIN the crossings"**
> *Why it sticks:* four instructions, and the first two are exactly the two things that go wrong.

### 8.2 Constructing circles, squares and rectangles

**Rules — circle of radius r**

1. Open the compass to r against a ruler.
2. Place the point at the centre; rotate the pencil a full turn.
3. Label the centre O and mark the radius.

**Rules — square of side a**

1. Draw AB = a.
2. Construct a perpendicular to AB at A, and another at B.
3. Mark AD = a on the first perpendicular and BC = a on the second.
4. Join DC. ABCD is the square.
5. **Check:** the two diagonals should be equal and should cross at 90°.

**Rules — rectangle l × b**

Same as the square, but mark AD = BC = b instead of a.
**Check:** diagonals equal (but they do **not** meet at 90° unless it is a square).

**Worked example**

> Construct a rectangle 5 cm × 3 cm and verify.
>
> Draw AB = 5 cm. Erect perpendiculars at A and B. Mark AD = 3 cm and BC = 3 cm. Join DC.
> **Verification:** DC should measure 5 cm ✓ and both diagonals AC and BD should measure the same.
> *Predicted diagonal:* by the Pythagorean relation (met formally later), √(5² + 3²) = √34 ≈ 5.83 cm — measure and see.

**Common errors**

- Marking the second side by eye instead of constructing the perpendicular.
- Not checking the diagonals — this is the fastest way to catch an inaccurate construction.

> **🧠 Mnemonic — construction check**
> **"Every construction ends with a CHECK: measure the side you did NOT draw"**
> Square/rectangle → check DC and the diagonals
> Perpendicular bisector → check the two halves
> *Why it sticks:* the check is a mark-earner in itself, and it catches errors while you can still fix them.

### 8.3 Exploring diagonals

**Definition.** A **diagonal** joins two non-adjacent vertices of a polygon.

**Key facts**

| Polygon | Sides | Diagonals |
|---|---|---|
| Triangle | 3 | 0 |
| Quadrilateral | 4 | 2 |
| Pentagon | 5 | 5 |
| Hexagon | 6 | 9 |
| Heptagon | 7 | 14 |
| Octagon | 8 | 20 |

**Rules**

`Number of diagonals of an n-sided polygon = n(n − 3) ÷ 2`

Diagonal properties of quadrilaterals:

| Shape | Diagonals equal? | Bisect each other? | Meet at 90°? |
|---|---|---|---|
| Square | ✓ | ✓ | ✓ |
| Rectangle | ✓ | ✓ | ✗ |
| Rhombus | ✗ | ✓ | ✓ |
| Parallelogram | ✗ | ✓ | ✗ |

**Worked example**

> How many diagonals has a decagon (10 sides)?
>
> n(n − 3)/2 = 10 × 7 ÷ 2 = 70 ÷ 2 = **35**
>
> *Why the formula:* each of the 10 vertices connects to 7 others (not itself, not its 2 neighbours) = 70 connections, but each diagonal was counted from both ends, so halve it.

**Common errors**

- Using n(n − 3) and forgetting to halve — this double-counts every diagonal.
- Thinking a triangle has diagonals. It has none: every pair of vertices is already adjacent.

> **🧠 Mnemonic — diagonal count**
> **"Each corner sees all but THREE — itself and its two NEIGHBOURS — then HALVE for double-counting"**
> Diagonals = n(n − 3) ÷ 2
> *Why it sticks:* the "3" is explained (self + 2 neighbours) and the "÷ 2" is explained (each diagonal has two ends), so you can rebuild the formula rather than recall it.

> **🧠 Mnemonic — quadrilateral diagonals**
> **"SQUARE has it ALL · RECTANGLE loses the RIGHT ANGLE · RHOMBUS loses the EQUAL length · PARALLELOGRAM keeps only the BISECTING"**
> *Why it sticks:* it is a ladder of losses — start with the square, which has all three properties, and drop one at each step.

---

## Unit 9 — Symmetry

### 9.1 Line symmetry

**Definition.** A figure has **line symmetry** (reflection symmetry) if a line can be drawn so that one half is the mirror image of the other. That line is the **line of symmetry** or **axis of symmetry**.

**Key facts**

| Figure | Lines of symmetry |
|---|---|
| Scalene triangle | 0 |
| Isosceles triangle | 1 |
| Equilateral triangle | 3 |
| Rectangle | 2 |
| Square | 4 |
| Rhombus | 2 |
| Parallelogram | **0** |
| Regular pentagon | 5 |
| Regular hexagon | 6 |
| Circle | infinitely many |
| Regular n-gon | **n** |

**English capital letters:**

| Symmetry | Letters |
|---|---|
| Vertical line only | A, M, T, U, V, W, Y |
| Horizontal line only | B, C, D, E, K |
| Both | H, I, O, X |
| None | F, G, J, L, N, P, Q, R, S, Z |

**Worked example**

> How many lines of symmetry has a regular hexagon? Describe them.
>
> **6.** Three run through **opposite vertices**; three run through the **midpoints of opposite sides**. For a regular polygon with an even number of sides, the axes split into these two families; with an odd number, every axis goes vertex-to-side-midpoint.

**Common errors**

- Giving a parallelogram 2 lines of symmetry. It has **none** — folding along a diagonal does not match the halves.
- Giving a rectangle 4. It has **2** (the two mid-lines); its diagonals are **not** lines of symmetry.

> **🧠 Mnemonic — regular polygon symmetry**
> **"n SIDES, n LINES"**
> Equilateral triangle 3 · square 4 · regular pentagon 5 · regular hexagon 6
> *Why it sticks:* it is only true for **regular** polygons — which is exactly the fact worth remembering, because irregular ones have to be checked one by one.

> **🧠 Mnemonic — the two trap shapes**
> **"PARALLELOGRAM: none · RECTANGLE: two, not four"**
> *Why it sticks:* these are the only two the exam asks in order to catch you.

### 9.2 Reflection

**Definition.** A **reflection** flips a figure across a line (the mirror line), producing a mirror image. The figure and its image are **congruent** — same size, same shape, opposite orientation.

**Key facts**

1. Every point and its image are the **same distance** from the mirror line, on opposite sides.
2. The line joining a point to its image is **perpendicular** to the mirror line.
3. Points **on** the mirror line do not move.
4. Reflection reverses left and right, which is why text in a mirror reads backwards.

**Rules**

`distance from point to mirror = distance from mirror to image`, measured perpendicular.

**Worked example**

> A point P is 4 cm to the left of a vertical mirror line. Where is its image P′?
>
> **4 cm to the right** of the mirror line, on the same horizontal level as P.
> The segment PP′ is 8 cm long, perpendicular to the mirror, and the mirror cuts it exactly in half.

**Common errors**

- Drawing the image at a different distance from the mirror.
- Forgetting that reflection reverses orientation — a reflected "R" is backwards, not rotated.

> **🧠 Mnemonic — reflection rule**
> **"SAME distance, OPPOSITE side, PERPENDICULAR across"**
> *Why it sticks:* three conditions, and together they pin the image point uniquely.

### 9.3 Rotational symmetry and angle of rotation

**Definition.** A figure has **rotational symmetry** if it looks unchanged after being turned by less than a full turn about a fixed **centre of rotation**. The **order of rotational symmetry** is the number of positions in one full turn where it matches.

**Key facts**

| Figure | Order | Angle of rotation |
|---|---|---|
| Equilateral triangle | 3 | 120° |
| Square | 4 | 90° |
| Rectangle | 2 | 180° |
| Regular pentagon | 5 | 72° |
| Regular hexagon | 6 | 60° |
| Parallelogram | 2 | 180° |
| Circle | infinite | any angle |
| Letter S, N, Z | 2 | 180° |

**Rules**

`Angle of rotation = 360° ÷ order`
Every figure has order **at least 1** (a full 360° turn always matches), so "order 1" means *no* rotational symmetry.

**Worked example**

> A regular octagon is rotated about its centre. Find the order and the smallest angle that maps it onto itself.
>
> Order = **8** (it matches at eight positions in a full turn).
> Angle = 360 ÷ 8 = **45°**
>
> *Check:* rotating by 45° eight times gives 360°, back to the start ✓

**Common errors**

- Saying a figure with no rotational symmetry has order 0. It has order **1**.
- Confusing line symmetry with rotational symmetry. A parallelogram has **0 lines** but **order 2** rotational. The letter S has **0 lines** but **order 2**.

> **🧠 Mnemonic — angle of rotation**
> **"360 divided by the ORDER"**
> Order 3 → 120° · order 4 → 90° · order 6 → 60°
> *Why it sticks:* the order is how many equal turns fit into a full circle, so dividing the circle by it gives one turn.

> **🧠 Mnemonic — the parallelogram test case**
> **"Parallelogram: NO mirror, but it SPINS"**
> 0 lines of symmetry, order 2 rotational symmetry.
> *Why it sticks:* it proves the two kinds of symmetry are independent — which is the whole point of the chapter.

### 9.4 Symmetry in nature and design

**Key facts**

1. **Bilateral (line) symmetry** dominates in animals — butterflies, human faces, most leaves.
2. **Radial (rotational) symmetry** dominates in flowers, starfish and snowflakes. Snowflakes have order **6**.
3. Traditional **Arunachali textile motifs** — the geometric bands woven on Adi, Apatani, Nyishi and Mishmi cloth — are built from repeating and reflecting a single unit, the same principle as a frieze pattern.
4. **Tessellation** is a tiling that covers a plane with no gaps or overlaps. Regular polygons that tessellate alone: **equilateral triangle, square, regular hexagon** — and only those three.

**Worked example**

> Why do only three regular polygons tessellate on their own?
>
> The angles meeting at a point must total exactly 360°.
> Equilateral triangle: interior angle 60° → 360 ÷ 60 = 6 fit ✓
> Square: 90° → 360 ÷ 90 = 4 fit ✓
> Regular hexagon: 120° → 360 ÷ 120 = 3 fit ✓
> Regular pentagon: 108° → 360 ÷ 108 = 3.33… ✗ leaves a gap
>
> So the interior angle must **divide 360 exactly** — and only 60°, 90° and 120° do among regular polygons.

**Common errors**

- Claiming the regular pentagon tessellates. It does not.
- Confusing "has symmetry" with "tessellates" — they are different properties.

> **🧠 Mnemonic — which regular polygons tessellate**
> **"TRIangle, SQuare, HEXagon — 'Try Some Hexagons'"**
> 60° × 6 = 360 · 90° × 4 = 360 · 120° × 3 = 360
> *Why it sticks:* three shapes, and the test is always the same — does the interior angle divide 360 exactly?

---

## Unit 10 — The Other Side of Zero

### 10.1 Negative numbers

**Definition.** A **negative number** is less than zero, written with a minus sign: −5, −17. Negative numbers extend the number line to the **left** of zero.

**Key facts**

1. Zero is **neither positive nor negative** — it is the boundary.
2. Everyday negatives: temperature below 0 °C, altitude below sea level, a debt, a floor below ground level, a loss in a game.
3. Arunachal Pradesh gives natural examples — Tawang and Sela Pass fall well below 0 °C in winter, while much of the Brahmaputra plain stays above it.
4. **Brahmagupta** (598–668 CE) gave the first systematic rules for negative numbers, calling positives "fortunes" and negatives "debts".

**Rules**

`Opposite (additive inverse) of a is −a`, and `a + (−a) = 0`
`−(−a) = a`

**Worked example**

> The temperature at Sela Pass is −7 °C and at Itanagar is 21 °C. What is the difference?
>
> 21 − (−7) = 21 + 7 = **28 °C**
>
> *On the number line:* count from −7 up to 0 (7 steps), then 0 up to 21 (21 more) = 28 ✓

**Common errors**

- Calling zero negative.
- Reading −7 as "smaller in size than −3". In **size** 7 > 3, but in **value** −7 < −3. Keep the two ideas apart.

> **🧠 Mnemonic — where the negatives live**
> **"LEFT of zero, LESS than zero"**
> The further left on the number line, the smaller the number.
> *Why it sticks:* it links the picture to the meaning, which is the only reliable way to compare negatives.

### 10.2 Integers on the number line

**Definition.** The **integers** are the whole numbers together with their negatives: … −3, −2, −1, 0, 1, 2, 3 … They are written **Z**.

**Key facts**

1. Integers have **no smallest and no largest** member.
2. Every integer has a **predecessor** (one less) and a **successor** (one more).
3. **Absolute value** |a| is the distance from zero, always positive or zero: |−7| = 7, |7| = 7, |0| = 0.
4. The number line is the master picture: right = increasing, left = decreasing.

**Worked example**

> Write the integers between −4 and 3, and give the predecessor and successor of −1.
>
> **Between −4 and 3:** −3, −2, −1, 0, 1, 2 (six integers; "between" excludes the ends)
> **Predecessor of −1:** −2 · **Successor of −1:** 0

**Common errors**

- Including the endpoints when asked for integers "between" two numbers.
- Saying the predecessor of −1 is 0. Predecessor means **one less**, so it is −2. Going left, not right.

> **🧠 Mnemonic — predecessor and successor**
> **"PREdecessor comes BEFORE (left) · SUCcessor SUCceeds (right)"**
> Predecessor of −1 = −2 · Successor of −1 = 0
> *Why it sticks:* "pre-" means before, and before on the number line means to the left — even when the numbers are negative.

### 10.3 Comparison and ordering of integers

**Rules**

1. Any **positive** integer is greater than any **negative** integer.
2. **Zero** is greater than every negative and less than every positive.
3. Among **negatives**, the one closer to zero is **greater**: −2 > −9.
4. On the number line, **right is always greater**.

**Worked example**

> Arrange in ascending order: 3, −8, 0, −1, 7, −15
>
> Negatives first, most negative leftmost: −15, −8, −1
> Then zero: 0
> Then positives: 3, 7
> **Ascending: −15 < −8 < −1 < 0 < 3 < 7**
>
> *Check on the number line:* they appear left to right in exactly this order ✓

**Common errors**

- Ordering negatives by size instead of value: writing −1 < −8 because 1 < 8. **Wrong** — −8 is further left, so −8 < −1.

> **🧠 Mnemonic — comparing negatives**
> **"The BIGGER the negative LOOKS, the SMALLER it IS"**
> −15 < −8 < −1
> *Why it sticks:* it states the paradox out loud, which is the only way to stop the instinct that 15 > 8 must mean −15 > −8. Think of debts: owing ₹15 is worse than owing ₹8.

### 10.4 Addition and subtraction of integers in context

**Rules**

**Addition**

| Case | Rule | Example |
|---|---|---|
| Same signs | add the sizes, keep the sign | (−4) + (−6) = −10 |
| Different signs | subtract the smaller size from the larger, keep the **larger's sign** | (−9) + 5 = −4 |

**Subtraction**

`a − b = a + (−b)` — change the sign of the second number and add.

**Number line method:** start at the first number. Adding a positive moves **right**; adding a negative moves **left**.

**Worked example**

> A shopkeeper in Ziro makes a profit of ₹350 on Monday, a loss of ₹500 on Tuesday, and a profit of ₹280 on Wednesday. What is the position after three days?
>
> +350 + (−500) + 280
> = (350 − 500) + 280
> = (−150) + 280
> = **+130** — a net profit of ₹130.
>
> **Second example — subtracting a negative:**
> The temperature falls from 5 °C to −3 °C. By how much did it fall?
> 5 − (−3) = 5 + 3 = **8 °C**

**Common errors**

- Treating subtraction of a negative as subtraction. `5 − (−3)` is **8**, not 2. Two minuses next to each other make a plus.
- Getting the sign right but the size wrong when signs differ. With different signs you **subtract** the sizes; only same signs get added.

> **🧠 Mnemonic — adding integers**
> **"SAME signs, ADD and KEEP · DIFFERENT signs, SUBTRACT and take the BIGGER's sign"**
> (−4) + (−6) = −10 (same → add, keep minus)
> (−9) + 5 = −4 (different → 9 − 5 = 4, and 9 was the bigger, so minus)
> *Why it sticks:* two cases, two instructions, and each instruction says what to do with both the numbers and the sign.

> **🧠 Mnemonic — subtracting a negative**
> **"Minus a minus makes a PLUS"**
> 5 − (−3) = 5 + 3 = 8
> *Why it sticks:* taking away a debt makes you richer — the real-world version of the rule.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Cracking any sequence | **Difference first, Ratio second, Deeper third** | Subtract → divide → differences of differences |
| 2 | Triangular number formula | **n, its neighbour, then halve** | Tₙ = n(n+1)/2 |
| 3 | Odd numbers make squares | **Odd sums are perfect squares** | 1+3+5+…+(2n−1) = n² |
| 4 | Matchstick patterns | **Squares 3n + 1 · Triangles 2n + 1 — always plus one** | The +1 is the first upright stick |
| 5 | Three summation rules | **All make triangles · Odd make squares · Even make rectangles** | n(n+1)/2 · n² · n(n+1) |
| 6 | The four basic figures | **Point · Segment · Ray · Line — 2, 1, 0 endpoints** | Segment 2 ends, ray 1, line 0 |
| 7 | Ray notation | **The ray starts where the letter starts** | Ray AB begins at A |
| 8 | Angle naming | **Vertex in the middle** | ∠ABC → vertex B |
| 9 | Angle size independence | **It's the turn, not the length** | Arm length does not affect the angle |
| 10 | Protractor procedure | **Centre · Baseline · Read · Check** | The final Check catches wrong-scale errors |
| 11 | The angle ladder | **A Right Obtuse Student Refuses Class** | Acute · Right · Obtuse · Straight · Reflex · Complete |
| 12 | Drawing reflex angles | **Reflex? Subtract from 360 and mark the outside** | 235° → draw 125°, label the outside |
| 13 | Grid movement | **Down adds the width · Right adds one** | 10-wide grid: down = +10, right = +1 |
| 14 | Digit-sum tests | **Three and Nine, add the line** | Only 3 and 9 use digit sums |
| 15 | Palindrome routine | **Flip it, Add it, Repeat it** | 68 → 154 → 605 → 1111 |
| 16 | Rounding rule | **5 and above, give it a shove · 4 and below, let it go** | Round up / round down |
| 17 | Kaprekar's routine | **Big minus Small, land on 6174** | Descending − ascending, ≤ 7 steps |
| 18 | Mental maths toolkit | **CoSDUM** | Compensate · Split · Double-halve · Use ten · Make pairs |
| 19 | Data handling steps | **COTIP** | Collect · Organise · Tabulate · Illustrate · Present |
| 20 | Pictograph essentials | **No key, no meaning** | Title · Key · Equal symbols · Labels |
| 21 | Bar graph checklist | **TALUS** | Title · Axes · Labels · Uniform scale from 0 · Same widths |
| 22 | Safe inference | **Only what the data says, only for who was asked** | Don't over-generalise from a sample |
| 23 | Factor vs multiple | **Factors are Fewer and Fit inside · Multiples are Many and March on** | Factors ≤ N, finite · Multiples ≥ N, infinite |
| 24 | Primes to 50 | **2,3,5,7 · 11,13,17,19 · 23,29 · 31,37 · 41,43,47** | 15 primes in decade groups |
| 25 | Prime exceptions | **One is neither · Two is the only even prime** | The only two exceptions |
| 26 | Divisibility methods | **Last digits for 2, 4, 5, 8, 10 · Digit sums for 3 and 9 · Both for 6** | 2→1 digit, 4→2 digits, 8→3 digits |
| 27 | Factor tree | **Split till every leaf is prime** | No composite leaves left |
| 28 | HCF vs LCM | **HCF: High-name, LOW power, SHARED primes · LCM: Low-name, HIGH power, ALL primes** | HCF small, LCM large |
| 29 | Co-prime test | **Share nothing but one** | HCF = 1; consecutive numbers always qualify |
| 30 | Perimeter meaning | **Perimeter = the path you walk, rim to rim** | 2(l+b) · 4s · never squared units |
| 31 | Area unit conversion | **Convert the unit, then square the conversion** | 1 m² = 100² = 10,000 cm² |
| 32 | Perimeter vs area units | **Around = plain units · Covered = square units** | cm vs cm² |
| 33 | Counting squares | **Full and more = 1 · Half = ½ · Less = 0** | Rounding rule for irregular areas |
| 34 | Triangle area | **Half the base times the height — and the height stands up straight** | ½ × b × h, h ⊥ b |
| 35 | Fraction parts | **Denominator is Down and Decides · Numerator is the Number you take** | Bottom = pieces cut, top = pieces taken |
| 36 | Mixed to improper | **MAK — Multiply, Add, Keep the bottom** | 3⅖ → (3×5+2)/5 = 17/5 |
| 37 | Equivalent fractions | **× and ÷ keep it true · + and − make it new** | Only multiply/divide top and bottom |
| 38 | Same-numerator comparison | **More people, smaller slice** | 3/5 > 3/8 |
| 39 | Adding unlike fractions | **You can't add slices of different sizes** | Common denominator first; ½ + ⅓ ≠ 2/5 |
| 40 | Brahmagupta's rule | **Cross on top, multiply below** | a/b + c/d = (ad + cb)/bd |
| 41 | Perpendicular bisector | **Same radius, more than half, both ends, join the crossings** | Radius must exceed half of AB |
| 42 | Construction check | **Measure the side you did not draw** | Verify DC and the diagonals |
| 43 | Diagonal count | **Each corner sees all but three, then halve** | n(n−3)/2 |
| 44 | Quadrilateral diagonals | **Square has it all · Rectangle loses the right angle · Rhombus loses the equal length · Parallelogram keeps only the bisecting** | Ladder of losses |
| 45 | Regular polygon symmetry | **n sides, n lines** | Only for regular polygons |
| 46 | Symmetry trap shapes | **Parallelogram: none · Rectangle: two, not four** | The two the exam uses to catch you |
| 47 | Reflection rule | **Same distance, opposite side, perpendicular across** | Pins the image point uniquely |
| 48 | Angle of rotation | **360 divided by the order** | Order 4 → 90° |
| 49 | Two kinds of symmetry | **Parallelogram: no mirror, but it spins** | 0 lines, order 2 |
| 50 | Tessellating polygons | **Try Some Hexagons — TRIangle, SQuare, HEXagon** | 60×6 = 90×4 = 120×3 = 360 |
| 51 | Where negatives live | **Left of zero, less than zero** | Further left = smaller |
| 52 | Predecessor/successor | **PREdecessor comes before (left) · SUCcessor succeeds (right)** | Pred of −1 = −2 |
| 53 | Comparing negatives | **The bigger the negative looks, the smaller it is** | −15 < −8 < −1; owing ₹15 is worse |
| 54 | Adding integers | **Same signs, add and keep · Different signs, subtract and take the bigger's sign** | (−4)+(−6) = −10 · (−9)+5 = −4 |
| 55 | Subtracting a negative | **Minus a minus makes a plus** | 5 − (−3) = 8 |

---

## Sources

**Parent syllabus file**
- [`../AR_Class-06.md`](../AR_Class-06.md) — §3.1 Mathematics (*Ganita Prakash*, ten chapters with sub-topics), §2 Scheme of Studies, §4 Assessment & Grading.

**Official**
- NCERT — textbooks portal (*Ganita Prakash*, Grade 6, 2024): https://ncert.nic.in/textbook.php
- Department of Education, Govt of Arunachal Pradesh: https://www.education.arunachal.gov.in
- SCERT Arunachal Pradesh: https://www.education.arunachal.gov.in/scert.php
- CBSE: https://www.cbse.gov.in

**Authoring rules**
- [`../../../../../NOTES_STYLE_GUIDE.md`](../../../../../NOTES_STYLE_GUIDE.md)

**Accuracy notes**

1. **Chapter list and sub-topics** are taken directly from the parent syllabus file's §3.1 table. All ten chapters and every listed sub-topic appear above as headings.
2. **Formulas, divisibility rules, prime lists, symmetry counts and integer rules** given here are standard mathematics and do not vary by board or edition.
3. **Brahmagupta's dates (598–668 CE)** and his authorship of the *Brāhmasphuṭasiddhānta* are established history of mathematics; *Ganita Prakash* uses this narrative framing for fractions and for negative numbers, as the syllabus file records.
4. ⚠️ **Assessment weightings.** The parent syllabus file marks the state assessment circular as unlocated and its weightings as reflecting standard CBSE-pattern practice. Nothing in these notes should be read as a published Arunachal Pradesh mark blueprint.
5. **Worked examples set in Arunachal Pradesh** (Itanagar, Ziro, Sela Pass, Tawang) are **written for these notes** to give local context. The temperature and place references are illustrative, not measured data.
6. **Kaprekar's constant 6174** and the ≤ 7-step bound apply to 4-digit numbers with at least two distinct digits; this condition is stated in the text.

**Last written:** 27 July 2026
