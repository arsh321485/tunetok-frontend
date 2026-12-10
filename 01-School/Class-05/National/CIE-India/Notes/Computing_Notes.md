---
notes_for: school|CIE-India|Class-05
board: CIE-India (Cambridge Assessment International Education)
level: Class 5 / Cambridge Primary Stage 5 (age 9–10)
subject: Computing
framework: Cambridge Primary Computing (curriculum code not confirmed — see note)
textbook: School-selected; Cambridge University Press & Assessment publishes endorsed Primary Computing materials
session: 2026-27
units_covered: 4 strands
last_written: 2026-07-26
---

# Cambridge Primary Stage 5 (Class 5) — Computing: Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-05.md` · Framework: **Cambridge Primary Computing***

## How to use these notes

These notes follow the four areas named for Stage 5 Computing in the parent syllabus:

1. **Computational thinking** — decomposition, pattern recognition, abstraction, algorithm design
2. **Programming** — block-based (typically Scratch): sequence, repetition, selection, variables
3. **Debugging**
4. **Data and information** — collecting, structuring and representing data; spreadsheets and databases
5. **Networks and how the internet works**

Every sub-topic named in the parent syllabus has its own heading, in the same order. Each gives a definition an examiner would accept, key facts, rules, a fully worked example (with actual block sequences where relevant), the mistakes learners make, and a memory trigger. Mnemonics are marked 🧠 and gathered into one table at the end.

**A note on the tool.** The syllabus names **Scratch** as the typical block-based environment, so all programming examples use Scratch blocks. The concepts — sequence, repetition, selection, variables — are identical in Blockly, MakeCode, Snap! or any other block language, and identical again in Python later; only the block shapes change.

> ⚠️ **Unverified — the Cambridge Primary Computing curriculum code and the exact framework wording.** As the parent syllabus records, Cambridge assigns four-digit codes to the assessed Primary subjects (English 0058, ESL 0057, Mathematics 0096, Science 0097, Global Perspectives 0838); the code for Primary Computing was not confirmed during that verification pass and is therefore left blank here rather than guessed. The framework document itself is available to registered Cambridge schools through the Cambridge Primary Support Site and is not publicly downloadable, so exact objective codes and their stage placement could not be independently verified. The topic list here follows the parent syllabus exactly. Where a school's scheme of work differs, the school's scheme governs.

---

## Unit 1 — Computational thinking

**Definition.** **Computational thinking** is the set of thinking skills used to work out how a problem could be solved by a computer — or by a person following clear instructions. It has four cornerstones: **decomposition, pattern recognition, abstraction and algorithm design**.

### 1.1 Decomposition

**Definition.** **Decomposition** is breaking a large, complicated problem down into smaller sub-problems, each of which is easier to understand and solve on its own.

**Key facts**

1. A decomposed problem is easier to **solve**, easier to **share out** among a team, and easier to **test**, because each small piece can be checked separately.
2. Decomposition works recursively: a sub-problem too big to solve can itself be decomposed.
3. A sub-problem is small enough when you can see exactly how to do it.
4. In programming, decomposition leads naturally to **separate scripts, sprites or custom blocks** — each handling one job.
5. Decomposition is used far beyond computing: planning an event, writing a report, cooking a meal.

**Rules**

- Keep decomposing until each piece is a task you could describe in one sentence.
- The pieces together must cover the **whole** problem — nothing left out, nothing counted twice.
- Note which pieces depend on which; some must be done in order, others can be done in parallel.

**Worked example**

Problem: **make a maze game in Scratch.**

Decomposed:

| Sub-problem | Further decomposition |
|---|---|
| **1. The maze itself** | Draw the maze as a backdrop; choose a wall colour that nothing else uses |
| **2. Moving the player** | Detect arrow key presses; move the sprite; set the step size |
| **3. Stopping at walls** | Detect touching the wall colour; move back the same number of steps |
| **4. Winning** | Place a goal sprite; detect touching it; show a "You win!" message; stop the game |
| **5. Starting the game** | Reset the player to the start position; reset the score/timer |
| **6. Scoring or timing** | Create a timer variable; increase it each second; display it |

Six sub-problems, each a single sentence, each testable on its own. You could build and test **2** before writing any of **3**, and if the game later fails, you know which of the six to look at.

**Common errors**

- Trying to write the whole program in one go, then being unable to find what is wrong.
- Breaking the problem into pieces that overlap, so the same job is done twice in two places.
- Stopping too early, leaving a "sub-problem" that is still too big to see how to do ("make the game work").
- Forgetting a piece — typically the **start/reset** step, which is why games behave oddly on the second play.

> **🧠 Mnemonic — decomposition**
> **"Chop the elephant."**
> You cannot eat an elephant in one bite; you can eat it one piece at a time. Keep chopping until each piece is one sentence long.
> *Why it sticks:* the image contains both the reason (the whole is impossible) and the method (repeat until small enough).

### 1.2 Pattern recognition

**Definition.** **Pattern recognition** is spotting similarities, repetitions and regularities — within one problem, or between a new problem and one you have solved before.

**Key facts**

1. Two kinds of pattern matter: **repetition inside a problem** (the same steps happening again and again) and **similarity between problems** (this is like something I have solved before).
2. Spotting repetition inside a problem tells you where to use a **loop**.
3. Spotting similarity between problems lets you **reuse** a solution instead of inventing a new one.
4. Patterns may be in the **data** (all these records have the same fields), in the **steps** (every level does the same three things), or in the **structure** (every sprite needs a reset).
5. Recognising a pattern is what makes a program shorter, and shorter programs have fewer bugs.

**Rules**

- Whenever you find yourself writing the same blocks a second time, stop — there is a loop or a reusable block waiting.
- Ask of any new problem: *what does this remind me of?*
- Look for what **changes** between the repetitions; that is what becomes the loop variable.

**Worked example**

A learner writes this to draw a square:

```
pen down
move 100 steps
turn right 90 degrees
move 100 steps
turn right 90 degrees
move 100 steps
turn right 90 degrees
move 100 steps
turn right 90 degrees
pen up
```

**Pattern spotted:** the pair `move 100 / turn right 90` appears **four times**, unchanged.

**Rewritten using the pattern:**

```
pen down
repeat 4
    move 100 steps
    turn right 90 degrees
pen up
```

Nine blocks become five, and the intent is now obvious at a glance.

**Second-level pattern — between problems.** A triangle needs `repeat 3 / turn 120`; a pentagon needs `repeat 5 / turn 72`. The pattern across all of them:

> **Any regular polygon: `repeat n` with `turn (360 ÷ n) degrees`.**

Check it: square, n = 4 → 360 ÷ 4 = 90 ✓ · triangle, n = 3 → 120 ✓ · hexagon, n = 6 → 60 ✓

So one general solution replaces a separate program for every shape — which is pattern recognition turning into **abstraction**.

**Common errors**

- Copying and pasting blocks instead of looking for the loop.
- Spotting a pattern that is not quite exact and forcing a loop where the repetitions genuinely differ.
- Missing the pattern because the repeated section is separated by other blocks.
- Not noticing that a new problem is the old problem with different numbers.

> **🧠 Mnemonic — pattern recognition**
> **"Twice is a coincidence; three times is a loop."**
> If you are writing the same blocks a third time, stop and loop it.
> *Why it sticks:* it gives a countable trigger for when to act, rather than a vague instruction to "look for patterns".

> **🧠 Mnemonic — the regular polygon rule**
> **"Repeat n, turn 360 over n."**
> Square: repeat 4, turn 90 · Triangle: repeat 3, turn 120 · Hexagon: repeat 6, turn 60
> *Why it sticks:* one rule replaces a table of shapes, and it is the classic first taste of a general solution.

### 1.3 Abstraction

**Definition.** **Abstraction** is removing detail that does not matter for the problem in hand, so that the important structure becomes clear.

**Key facts**

1. Abstraction is **deciding what to ignore**. A map is an abstraction of a city: it keeps the roads and leaves out the shop signs, the traffic and the weather.
2. Different problems need different abstractions of the same thing. A **metro map** ignores real distances and geography, keeping only stations and connections — because that is all a passenger needs.
3. In programming, abstraction produces **general solutions**: a polygon-drawing block that takes the number of sides as an input, rather than a separate script per shape.
4. **Naming** something well is an act of abstraction — a `draw_square` block hides ten instructions behind one idea.
5. Too much abstraction hides information you actually need; too little leaves you drowning in detail. Judging the level is the skill.

**Rules**

- Ask: *what does this problem actually need to know?* Everything else is detail to remove.
- Give abstractions **meaningful names**. `score` is an abstraction; `variable1` is not.
- Test an abstraction by trying it on a case you have not tried before. A good abstraction generalises.

**Worked example**

Turning the polygon pattern into a proper abstraction — a **custom block** in Scratch:

```
define draw_polygon (sides) (length)
    pen down
    repeat (sides)
        move (length) steps
        turn right (360 / sides) degrees
    pen up
```

Now the whole family of shapes is one block:

| Call | Result |
|---|---|
| `draw_polygon (3) (100)` | Triangle with 100-step sides |
| `draw_polygon (4) (100)` | Square |
| `draw_polygon (6) (50)` | Small hexagon |
| `draw_polygon (36) (10)` | Something that looks like a circle |

**What has been abstracted away:** the specific angle (now calculated), the specific number of repeats (now an input), and the ten separate scripts (now one). What has been kept: exactly the two things that actually differ between shapes — **how many sides** and **how long each side is**.

**Everyday parallel:** a bus timetable abstracts a journey to *departure time* and *arrival time*. It ignores the driver's name, the colour of the bus, the traffic and the route's exact geography — none of which a passenger planning a trip needs.

**Common errors**

- Confusing abstraction with decomposition. Decomposition **breaks a problem up**; abstraction **removes detail**.
- Abstracting away something that turns out to matter.
- Names that hide meaning instead of revealing it (`thing`, `x2`, `sprite3`).
- Building a general solution before understanding a single specific case — abstract *after* you have solved one example, not before.

> **🧠 Mnemonic — abstraction**
> **"Keep what matters, hide the rest."**
> A map keeps the roads and hides the weather. A `score` variable keeps the number and hides how it is stored.
> *Why it sticks:* it defines abstraction as a **choice** — and the choice is always about the problem you are solving.

> **🧠 Mnemonic — the four cornerstones of computational thinking**
> **"DPAA — Decompose, Pattern, Abstract, Algorithm."**
> Say it as: **"Don't Panic — Ask an Algorithm."**
> **D** — **D**ecomposition (break it up)
> **P** — **P**attern recognition (spot the repeats)
> **A** — **A**bstraction (remove the detail)
> **A** — **A**lgorithm design (write the steps)
> *Why it sticks:* the four appear in the order you actually use them, and "don't panic" is exactly the advice a large problem needs.

### 1.4 Algorithm design

**Definition.** An **algorithm** is a precise, ordered set of steps for solving a problem or completing a task. It is written for a human to read; the **program** is the same algorithm written in a language a computer can run.

**Key facts**

1. Three ways to write an algorithm at this level:
   - **Ordered list / numbered steps** — plain English, numbered.
   - **Pseudocode** — structured English that looks like code but is not tied to a language.
   - **Flowchart** — a diagram using standard symbols.
2. Standard flowchart symbols:

| Symbol | Meaning |
|---|---|
| **Oval (terminator)** | START or STOP |
| **Rectangle (process)** | An action or calculation |
| **Parallelogram (input/output)** | Get something in, or show something out |
| **Diamond (decision)** | A question with two exits, YES and NO |
| **Arrow** | The direction of flow |

3. Every algorithm must be **precise** (no ambiguity), **ordered** (steps in the right sequence), **finite** (it ends), and **complete** (it covers every case, including the unusual ones).
4. Two algorithms can both be correct but differ in **efficiency** — the number of steps taken.
5. **Testing an algorithm** means walking through it by hand with example values (a "dry run" or trace) before building it.

**Rules**

- Write for a reader who will follow the instructions **exactly and stupidly**. If a step can be misread, it will be.
- Every decision diamond needs **both** exits labelled.
- Order matters: the same steps in a different order is a different algorithm.

**Worked example**

Algorithm: **decide whether a learner passes a test** (pass mark 50, distinction 80).

**As numbered steps:**

1. START
2. INPUT the mark
3. IF the mark is 80 or more, OUTPUT "Distinction" and go to step 7
4. IF the mark is 50 or more, OUTPUT "Pass" and go to step 7
5. OUTPUT "Not yet passed"
6. (fall through)
7. STOP

**As pseudocode:**

```
START
    INPUT mark
    IF mark >= 80 THEN
        OUTPUT "Distinction"
    ELSE IF mark >= 50 THEN
        OUTPUT "Pass"
    ELSE
        OUTPUT "Not yet passed"
    END IF
STOP
```

**As a flowchart (described):** oval START → parallelogram *input mark* → diamond *mark ≥ 80?* → YES to parallelogram *"Distinction"* → oval STOP; NO to diamond *mark ≥ 50?* → YES to *"Pass"* → STOP; NO to *"Not yet passed"* → STOP.

**Dry run — trace table:**

| Test mark | mark ≥ 80? | mark ≥ 50? | Output |
|---|---|---|---|
| 92 | Yes | — | Distinction |
| 80 | Yes | — | Distinction (boundary tested ✓) |
| 79 | No | Yes | Pass |
| 50 | No | Yes | Pass (boundary tested ✓) |
| 49 | No | No | Not yet passed |
| 0 | No | No | Not yet passed |

**Why the order of the conditions matters:** if `mark >= 50` were tested **first**, a mark of 92 would output "Pass" and never reach the distinction test. Testing the **most restrictive condition first** is the fix — and this is a classic Stage 5 bug.

**Common errors**

- Ambiguous steps ("move a bit forward").
- Steps out of order — most often, using a value before it has been input or calculated.
- Testing the less restrictive condition first, so the more specific case never fires.
- Not testing the **boundary** values (exactly 50, exactly 80), where off-by-one errors hide.
- A flowchart decision with only one labelled exit.
- Confusing the algorithm (the plan, language-independent) with the program (the code).

> **🧠 Mnemonic — what makes a good algorithm**
> **POFC — "Precise, Ordered, Finite, Complete."**
> **P** — **P**recise: no step can be misunderstood
> **O** — **O**rdered: the steps are in the right sequence
> **F** — **F**inite: it stops
> **C** — **C**omplete: every case is covered, including the odd ones
> *Why it sticks:* four qualities, and an algorithm that fails any one of them will fail when run.

> **🧠 Mnemonic — flowchart symbols**
> **"Oval starts, Rectangle does, Parallelogram talks, Diamond decides."**
> Oval = start/stop · Rectangle = process · Parallelogram = input/output · Diamond = decision
> *Why it sticks:* each shape is glued to a verb, so the symbol's job is recoverable from its name.

> **🧠 Mnemonic — testing an algorithm**
> **"Trace the tricky ones: first, last, and the boundary."**
> Test the smallest case, the largest case, and the exact value where the behaviour changes.
> *Why it sticks:* those three are where nearly every logic bug lives, and they take under a minute to check.

---

## Unit 2 — Programming in a block-based environment

**Definition.** A **program** is a set of instructions written in a language a computer can execute. In a **block-based** environment such as Scratch, instructions are coloured blocks dragged together, so the syntax cannot be mistyped and the learner can concentrate on the logic.

### 2.1 Sequence

**Definition.** **Sequence** is the execution of instructions **one after another, in the order they are written**. It is the most fundamental of the three programming constructs.

**Key facts**

1. In Scratch, blocks in a stack run **top to bottom**, each one finishing before the next starts.
2. A script begins with a **hat block** — most commonly `when green flag clicked`, but also `when [space] key pressed`, `when this sprite clicked`, or `when I receive [message]`.
3. **Order changes the result.** `move 10 / turn 90` does not produce the same path as `turn 90 / move 10`.
4. Scripts on **different sprites**, or several scripts on one sprite, run **at the same time** (concurrently) when triggered together. Order within a stack is guaranteed; order between stacks is not.
5. A `wait (n) seconds` block pauses a script without stopping the others.
6. Any program that will be run more than once needs a **reset/initialisation** section at the top: set the position, direction, costume, and all variables to known starting values.

**Rules**

- Every program that moves or changes anything must **reset its state** at the start, or the second run will behave differently from the first.
- If two things must happen in a definite order across sprites, use **broadcast and receive**, not `wait` blocks and hope.

**Worked example**

A sprite should walk to the middle of the stage, greet the user, and change colour.

**Buggy version:**

```
when green flag clicked
say "Hello!" for 2 seconds
glide 1 secs to x: 0 y: 0
change colour effect by 25
```

Problems: it greets **before** arriving, and it never resets — so on the second run it starts wherever it stopped and the colour keeps drifting further.

**Corrected version:**

```
when green flag clicked
go to x: (-180) y: (0)          ← reset position
point in direction (90)          ← reset direction
clear graphic effects            ← reset appearance
glide 1 secs to x: (0) y: (0)
say "Hello!" for 2 seconds
change colour effect by 25
```

Now the first three blocks guarantee an identical starting state, and the actions happen in the intended order. Run it ten times; it behaves identically every time.

**Common errors**

- No reset section, so the program works once and then misbehaves.
- Assuming two scripts started by the same green flag will run in a particular order relative to each other.
- Putting a `say` before the movement that it describes.
- Forgetting that `say "…"` (without "for n seconds") does not pause — the next block runs immediately.

> **🧠 Mnemonic — sequence**
> **"Top to bottom, one at a time."**
> Blocks in a stack run in order; each finishes before the next begins.
> *Why it sticks:* it is the whole of sequence in six words, and it is the assumption every other construct builds on.

> **🧠 Mnemonic — always reset**
> **"Green flag = fresh start."**
> Position, direction, costume, effects and every variable get set at the top of the script.
> *Why it sticks:* "works the first time, breaks the second time" is the single most common Stage 5 bug, and this trigger prevents it.

### 2.2 Repetition (loops)

**Definition.** **Repetition** (iteration) is running a set of instructions more than once. A **loop** is the structure that does it.

**Key facts**

1. Three loop types in Scratch:

| Block | Type | Runs |
|---|---|---|
| `repeat (n)` | **Count-controlled** | Exactly n times |
| `forever` | **Infinite** | Until the program is stopped |
| `repeat until <condition>` | **Condition-controlled** | Until the condition becomes true |

2. Use `repeat (n)` when you know **how many times**; `repeat until` when you know **when to stop but not how many**; `forever` for things that must run for the whole program (checking for key presses, checking for collisions).
3. Loops can be **nested** — one inside another. The inner loop completes fully on **every** pass of the outer loop.
4. Total repetitions of a nested loop = outer count **×** inner count.
5. A `forever` loop has no blocks after it — nothing following it would ever run.
6. Loops make programs **shorter**, and shorter programs are easier to read and to fix.

**Rules**

- Whenever you find yourself duplicating blocks, replace the duplication with a loop.
- A `repeat until` loop must contain something that can **change** the condition, or it will never end.
- Put blocks that must run only once **outside** the loop; blocks that must run every time **inside** it.

**Worked example 1 — counting the repeats**

```
repeat (4)
    move (100) steps
    turn right (90) degrees
```
Draws a square: 4 sides.

**Worked example 2 — nested loops**

```
repeat (5)                       ← outer: 5 shapes
    repeat (3)                   ← inner: 3 sides each
        move (80) steps
        turn right (120) degrees
    turn right (72) degrees      ← rotate before the next shape
```

- Inner loop runs 3 times per pass of the outer loop.
- Outer loop runs 5 times.
- **Total `move` blocks executed: 5 × 3 = 15.**
- Result: five triangles arranged in a rosette, each rotated 72° from the last (5 × 72 = 360 ✓).

**Worked example 3 — the wrong loop type**

Task: *keep moving the sprite towards the mouse pointer until it is touching the goal.*

> ❌ `repeat (100) { point towards mouse-pointer; move 5 steps }` — an arbitrary count that may stop too early or carry on past the goal.

> ✅ `repeat until <touching (Goal)?> { point towards mouse-pointer; move 5 steps }` — stops exactly when the condition is met.

**Common errors**

- Copy-pasting blocks instead of using a loop.
- Placing a block that should run once (like `pen down`) inside the loop, so it runs every time.
- A `repeat until` whose condition nothing inside the loop can ever change → an infinite loop.
- Miscounting nested repetitions (adding instead of multiplying).
- Putting blocks after a `forever` loop and wondering why they never run.

> **🧠 Mnemonic — choosing a loop**
> **"Know the number → repeat n. Know the finish → repeat until. Never finish → forever."**
> *Why it sticks:* it maps each loop type to the exact thing you know about the problem, which is how the choice is actually made.

> **🧠 Mnemonic — nested loops**
> **"Inner finishes first, and you Multiply."**
> The inner loop runs to completion on every single pass of the outer loop; total runs = outer × inner.
> *Why it sticks:* it states both the behaviour and the arithmetic, which are the two things tested.

### 2.3 Selection (decisions)

**Definition.** **Selection** is choosing between different sets of instructions depending on whether a **condition** is true or false.

**Key facts**

1. Two selection blocks in Scratch:
   - `if <condition> then …` — do it only if the condition is true; otherwise do nothing.
   - `if <condition> then … else …` — do one thing if true, a different thing if false.
2. A **condition** is anything that evaluates to true or false: `touching (colour)?`, `key (space) pressed?`, `(score) > (10)`, `mouse down?`, `<(x) = (y)>`.
3. Comparison operators: `>` (greater than), `<` (less than), `=` (equal to). Scratch has no built-in `≥`, so "50 or more" is written as `not (score < 50)`, or as `(score > 49)` for whole numbers.
4. **Logical operators** combine conditions: `and` (both must be true), `or` (either is enough), `not` (reverses it).
5. **Nested selection** — an `if` inside another `if` — handles more than two outcomes, as does a chain of `if / else if`.
6. Order matters in a chain: test the **most restrictive** condition first.

**Rules**

- Use `if` when there is one thing to do or not do; `if/else` when there are two alternatives — never write two opposite `if` blocks where one `if/else` would do.
- Selection blocks that must be checked continuously go **inside a `forever` loop**; on their own they are tested once and never again.
- Check the **boundary**: does the condition behave correctly at exactly the changeover value?

**Worked example 1 — grading**

```
when green flag clicked
ask "What was your mark?" and wait
set [mark] to (answer)

if <(mark) > (79)> then
    say "Distinction"
else
    if <(mark) > (49)> then
        say "Pass"
    else
        say "Not yet passed"
```

Trace it: 92 → "Distinction" ✓ · 80 → 80 > 79 true → "Distinction" ✓ · 79 → false, 79 > 49 true → "Pass" ✓ · 50 → "Pass" ✓ · 49 → "Not yet passed" ✓

**If the tests were swapped** (checking `> 49` first), a mark of 92 would satisfy it and output "Pass", and the distinction branch would be unreachable. **Most restrictive first.**

**Worked example 2 — selection inside a forever loop**

```
when green flag clicked
forever
    if <key (right arrow) pressed?> then
        change x by (5)
    if <key (left arrow) pressed?> then
        change x by (-5)
    if <touching (colour blue)?> then
        say "Wall!" for 1 seconds
        change x by (-5)
```

Without the `forever` loop, each `if` would be checked once, at the instant the flag was clicked, and the sprite would never respond to a key pressed a second later.

**Worked example 3 — combining conditions**

`if <<(score) > (100)> and <not <(lives) = (0)>>> then say "You win!"`

Reads as: *if the score is over 100 **and** lives is not zero, say "You win!"*. Both parts must be true.

**Common errors**

- Selection blocks not inside a loop, so they are only ever tested once.
- Using two separate `if` blocks with opposite conditions instead of `if/else` — this works but is longer and can produce contradictory behaviour if the conditions overlap.
- Testing the broad condition before the narrow one, making a branch unreachable.
- Confusing `=` (comparison) with "set to" (assignment).
- Getting `and` and `or` the wrong way round — `or` is satisfied by either, so it fires far more often than learners expect.

> **🧠 Mnemonic — the three programming constructs**
> **SSR — "Sequence, Selection, Repetition."**
> **Sequence** — one after another
> **Selection** — choose a path (`if`)
> **Repetition** — do it again (`repeat`)
> *Why it sticks:* every program ever written is built from these three, in any language — this is the most valuable single fact in the unit.

> **🧠 Mnemonic — ordering conditions**
> **"Narrow before broad."**
> Test the most restrictive condition first, or its branch will never be reached.
> *Why it sticks:* it names the classic grading-program bug, in three words.

> **🧠 Mnemonic — and vs or**
> **"AND is strict, OR is generous."**
> `and` needs both true; `or` is happy with either.
> *Why it sticks:* it pairs each operator with a personality, so the behaviour is recoverable without a truth table.

### 2.4 Variables

**Definition.** A **variable** is a named store that holds a value which can change while the program runs. Its **name** identifies it; its **value** is what it currently holds.

**Key facts**

1. Common uses at Stage 5: **score**, **lives**, **timer**, **level**, **speed**, **player name**, **counter**.
2. The three variable blocks in Scratch:
   - `set [name] to (value)` — replaces the value completely
   - `change [name] by (n)` — adds n to the current value (n may be negative)
   - The **reporter** (the rounded variable block) — used inside other blocks to read the value
3. **Initialise every variable** at the start of the program with `set`. A variable keeps its value from the previous run otherwise.
4. Scope: a variable can be **for all sprites** (global — any sprite can read and change it) or **for this sprite only** (local — each clone or sprite has its own copy). Use global for score; local for something each sprite tracks separately, such as its own speed.
5. Variables can hold **numbers or text**. `answer` (from `ask … and wait`) is a built-in variable holding whatever the user typed.
6. A **list** is a variable that holds many values in numbered positions — useful for a set of questions, high scores or names.

**Rules**

- **Name variables meaningfully.** `score`, `lives`, `secondsLeft` — never `a`, `x2` or `variable1`.
- `set` at the start of the program; `change` during play.
- Never use a variable before it has been set — its value is unpredictable.

**Worked example — a complete scoring game**

```
when green flag clicked
set [score] to (0)                ← initialise
set [lives] to (3)                ← initialise
go to x: (0) y: (-120)            ← reset position
forever
    if <touching (Star)?> then
        change [score] by (1)
        hide (Star) ... move Star to a random position
    if <touching (Bomb)?> then
        change [lives] by (-1)
        if <(lives) = (0)> then
            say (join "Game over! Score: " (score)) for 3 seconds
            stop [all]
```

Trace a short play:

| Event | score | lives |
|---|---|---|
| Green flag | 0 | 3 |
| Touch star | 1 | 3 |
| Touch star | 2 | 3 |
| Touch bomb | 2 | 2 |
| Touch star | 3 | 2 |
| Touch bomb | 3 | 1 |
| Touch bomb | 3 | 0 → "Game over! Score: 3", stop |

**Note the two block types doing different jobs:** `set` fixes the starting values once; `change` adjusts them during play. Using `set [score] to (1)` instead of `change [score] by (1)` would freeze the score at 1 forever.

**Common errors**

- Not initialising, so the second game starts with the previous score.
- Using `set` where `change` is meant (and vice versa) — the commonest variable bug at this stage.
- Meaningless names, making the program unreadable a week later.
- Making a variable "for this sprite only" when the score must be shared, so each sprite counts separately.
- Reading a variable before it has been set.

> **🧠 Mnemonic — what a variable is**
> **"A labelled box: the label is the name, what's inside is the value."**
> You can look inside (read it), empty and refill it (`set`), or add to it (`change`).
> *Why it sticks:* the box image makes clear that the name and the value are two different things — which is exactly what learners conflate.

> **🧠 Mnemonic — set vs change**
> **"Set REPLACES; Change ADDS."**
> `set [score] to (0)` wipes it to zero. `change [score] by (1)` adds one to whatever is there.
> *Why it sticks:* two verbs, two behaviours, and it names the most frequent variable bug.

> **🧠 Mnemonic — the variable rule**
> **"Set at the start, Change during the game."**
> Initialise everything under the green flag; adjust it during play.
> *Why it sticks:* it puts each block where it belongs in the program's structure, preventing the "works once" bug.

---

## Unit 3 — Debugging

### 3.1 Finding and fixing errors

**Definition.** A **bug** is an error in a program that makes it behave incorrectly. **Debugging** is the process of finding and fixing bugs. The word comes from an actual moth found in an early computer's relay in 1947.

**Key facts**

1. Three kinds of error:

| Error type | What it is | In Scratch |
|---|---|---|
| **Syntax error** | The code breaks the rules of the language | **Almost impossible** in block languages — blocks only fit where they are valid. This is the main reason Stage 5 uses blocks |
| **Logic error** | The program runs, but does the wrong thing | The main kind at this stage — wrong order, wrong operator, wrong loop count, wrong condition |
| **Runtime error** | The program stops or misbehaves while running | Infinite loops; using a variable never set; dividing by zero |

2. Debugging techniques, in order of usefulness:
   - **Read the code aloud**, block by block, and say what each does.
   - **Trace/dry-run** with a specific value on paper.
   - **Test one part at a time** — click a single script to run just that stack.
   - **Add a temporary `say` block** to show the value of a variable at a chosen point.
   - **Tick the variable's checkbox** to display it live on stage while the program runs.
   - **Comment out** (drag away) a section to see whether the bug disappears with it.
   - **Change one thing at a time**, and retest after each change.
3. Reproducing a bug reliably is more than half of fixing it. A bug you cannot make happen on demand cannot be confirmed fixed.
4. Bugs are **normal**. Professional programmers spend a large share of their time debugging; it is part of the work, not a sign of failure.

**Rules**

- **Change one thing at a time.** Change three and, if it works, you will not know which fix mattered — or which new bug you introduced.
- Find out **what the program actually does** before deciding why. Assumption is the enemy of debugging.
- Keep a working copy before making large changes.

**Worked example — debugging a real script**

Intended behaviour: *the sprite moves right with the right-arrow key and stops at the right edge of the stage.*

**Buggy code:**

```
when green flag clicked
if <key (right arrow) pressed?> then
    change x by (10)
if <(x position) > (240)> then
    set x to (240)
```

**Step 1 — what does it actually do?** Pressing the right arrow does nothing at all.

**Step 2 — trace it.** The green flag runs the script **once**, top to bottom, in a fraction of a second. At that instant the key is almost certainly not pressed, so the `if` is false. The script then ends. Nothing is ever checked again.

**Step 3 — form a hypothesis.** The checks need to run **continuously**, not once.

**Step 4 — change one thing:** wrap both `if` blocks in a `forever` loop.

```
when green flag clicked
go to x: (0) y: (0)
forever
    if <key (right arrow) pressed?> then
        change x by (10)
    if <(x position) > (240)> then
        set x to (240)
```

**Step 5 — retest.** The sprite now moves and stops at the edge. ✓

**A second bug in the same program:** the sprite always starts from wherever it last stopped. **Fix:** the `go to x: 0 y: 0` reset added above. Note that this was fixed **separately**, after the first fix was confirmed working.

**Common errors**

- Changing several things at once, then not knowing what fixed it.
- Guessing at the cause instead of tracing the actual behaviour.
- Deleting the whole script and starting again, losing the parts that worked.
- Assuming the computer made a mistake. The computer did exactly what it was told; the instructions were wrong.
- Declaring a bug fixed without retesting the case that revealed it.

> **🧠 Mnemonic — the debugging process**
> **"Read, Repeat, Reduce, Repair, Retest."**
> **Read** the code and say what each block does · **Repeat** the bug reliably · **Reduce** to the smallest part that still shows it · **Repair** one thing · **Retest** the original case
> *Why it sticks:* five R's in the order a professional would actually work, and "reduce" is the step that turns a mysterious bug into an obvious one.

> **🧠 Mnemonic — the golden rule of debugging**
> **"One change, one test."**
> Never change two things before retesting.
> *Why it sticks:* four words, and breaking this rule is how a one-bug program becomes a three-bug program.

> **🧠 Mnemonic — the three error types**
> **"Syntax won't build; Logic builds wrong; Runtime breaks mid-run."**
> Blocks prevent most syntax errors — which is why almost every Stage 5 bug is a **logic** error.
> *Why it sticks:* it tells you where to look first, which is the most useful thing to know when something is broken.

---

## Unit 4 — Data and information

**Definition.** **Data** are raw facts and figures with no context. **Information** is data that has been organised, processed or interpreted so that it has meaning. `42` is data; `42 learners attended` is information.

### 4.1 Collecting data

**Definition.** **Data collection** is gathering the raw values needed to answer a question, by an appropriate and consistent method.

**Key facts**

1. Collection methods: **survey or questionnaire**, **observation and tally**, **measurement**, **automatic sensing** (a data logger recording temperature or light), and **extraction from existing sources**.
2. **Quantitative** data are numbers (height, count, time). **Qualitative** data are descriptions (colour, opinion, category).
3. **Discrete** data take separate fixed values (number of siblings — you cannot have 2.4). **Continuous** data can take any value in a range (height, temperature).
4. Question design matters: **closed** questions (fixed options) are easy to count; **open** questions give richer answers but are far harder to analyse.
5. Every collection has a **sample** — who or what was measured. A sample that is too small, or not representative, makes the data misleading regardless of how carefully it was recorded.
6. **Accuracy** matters at the point of collection: a mis-set instrument or an ambiguous question cannot be fixed later.

**Rules**

- Decide the **question first**, then what data would answer it, then how to collect it. Collecting data first and looking for a question afterwards is backwards.
- Make every question unambiguous, with options that do not overlap and that cover every case.
- Record data in a prepared table, not on scraps.

**Worked example**

Question: *What is the most popular way of travelling to school in our class?*

**Poor question design:**
> "How do you get to school?" — open, so answers arrive as "bus", "by bus", "school bus", "my dad drops me sometimes but usually the bus" — impossible to tally consistently.

**Good question design:**
> "How do you travel to school on **most** days? Tick **one**: ☐ Walk ☐ Cycle ☐ School bus ☐ Public bus ☐ Car/two-wheeler ☐ Other (please state)"

Why it works: **closed** with fixed options; options **do not overlap**; "most days" removes the ambiguity of mixed answers; "Other" makes the list **complete**; "tick one" prevents double-counting.

**Data collected (tally):**

| Method | Tally | Frequency |
|---|---|---|
| Walk | ⦀⦀ ⦀⦀ | 8 |
| Cycle | ⦀⦀ | 4 |
| School bus | ⦀⦀ ⦀⦀ ⦀ | 11 |
| Public bus | ⦀ | 2 |
| Car / two-wheeler | ⦀⦀ | 5 |
| Other | — | 0 |
| **Total** | | **30** |

Data type: **qualitative** (categories) with **discrete** frequency counts.

**Common errors**

- Open questions on a survey that must be counted.
- Overlapping options ("bus" and "school bus" as separate choices with no rule for which to pick).
- Allowing multiple ticks, so totals exceed the number of respondents.
- Collecting data with no question in mind.
- Assuming a class of 30 represents the whole school.

> **🧠 Mnemonic — designing a survey question**
> **CONE — "Closed, One answer, No overlap, Everything covered."**
> **C** — **C**losed options, so it can be counted
> **O** — **O**ne answer only per respondent
> **N** — **N**o overlap between options
> **E** — **E**verything covered (include "Other")
> *Why it sticks:* four rules, and a question breaking any one of them produces data that cannot be totalled.

> **🧠 Mnemonic — data vs information**
> **"Data is the ingredient; Information is the meal."**
> `42` is data. "42 learners attended, up from 30 last week" is information.
> *Why it sticks:* it makes clear that information requires **context** added to data, which is the definition being tested.

### 4.2 Structuring data — records, fields and databases

**Definition.** A **database** is an organised collection of data stored so that it can be searched, sorted and updated. A **record** is all the data about one item or person. A **field** is one category of data within a record. A **file/table** is a set of records with the same fields.

**Key facts**

1. The hierarchy: **field → record → table → database**.
2. Fields have **data types**, and choosing the right one matters:

| Type | Holds | Example |
|---|---|---|
| **Text (string)** | Letters, words, mixed characters | Name, city, phone number* |
| **Number (integer/decimal)** | Numeric values used in calculations | Age, marks, price |
| **Date** | Calendar dates | Date of birth |
| **Boolean (yes/no)** | Exactly two states | Library book issued? |

\* A phone number is stored as **text**, not a number: you never add phone numbers together, and leading zeros must be preserved.

3. A **key field** (primary key) uniquely identifies each record — a roll number, an ID. Names make poor keys because two people can share one.
4. **Sorting** puts records in order by a chosen field (ascending or descending). **Searching/filtering (querying)** finds only the records that meet a condition.
5. Search conditions use the same operators as programming: `=`, `>`, `<`, and combinations with **AND** / **OR**.
6. **Validation** checks that entered data is sensible: a **range check** (age between 5 and 15), a **type check** (marks must be a number), a **presence check** (this field cannot be empty), a **length check**. Validation cannot guarantee data is *correct* — only that it is *plausible*.

**Rules**

- One fact per field. Storing "Class 5A, Section A" in a single field makes sorting by class impossible — split it.
- Choose the data type by asking: *will I ever do arithmetic with this?* If not, it is text.
- Every table needs a unique key field.

**Worked example**

A class library database:

| BookID (key) | Title | Author | Category | Year | Issued? |
|---|---|---|---|---|---|
| B001 | Panchatantra Tales | (traditional) | Stories | 2019 | Yes |
| B002 | The Solar System | R. Menon | Science | 2023 | No |
| B003 | Kites Over Kolkata | A. Basu | Stories | 2021 | Yes |
| B004 | Simple Machines | P. Iyer | Science | 2022 | No |
| B005 | Rivers of India | S. Rao | Geography | 2024 | No |

- **Fields:** BookID, Title, Author, Category, Year, Issued? — **six** fields
- **Records:** five (one per book)
- **Key field:** BookID — unique, never repeated
- **Data types:** BookID text; Title, Author, Category text; Year number; Issued? Boolean

**Query 1:** *Show all Science books.* → Condition: `Category = "Science"` → returns **B002, B004** (2 records)

**Query 2:** *Show books published after 2021 that are not issued.* → Condition: `Year > 2021 AND Issued? = No` → returns **B002 (2023), B004 (2022), B005 (2024)** (3 records)

**Query 3:** *Show all Stories or Geography books.* → Condition: `Category = "Stories" OR Category = "Geography"` → returns **B001, B003, B005** (3 records)

**Sort:** by Year, descending → B005 (2024), B002 (2023), B004 (2022), B003 (2021), B001 (2019)

Notice how **AND narrows** the result and **OR widens** it — the same behaviour as in programming.

**Common errors**

- Swapping the meanings of record and field.
- Storing numbers that are never calculated with (phone numbers, PIN codes) as number fields, losing leading zeros.
- Using a name as the key field.
- Putting two facts in one field.
- Using OR where AND was meant, and getting far more records than expected.
- Believing validation guarantees correctness — a date of birth of 01/01/2015 passes every check and may still be wrong.

> **🧠 Mnemonic — the database hierarchy**
> **"Fields make a Record; Records make a Table."**
> One field = one fact · one record = one thing (a book, a person) · one table = all the things
> *Why it sticks:* it builds upwards in the order of size, and it fixes the record/field distinction, which is the most-tested point in the topic.

> **🧠 Mnemonic — record vs field**
> **"Records run Across; Fields fall Down."**
> In a table, a record is a **row** (across); a field is a **column** (down).
> *Why it sticks:* it ties each term to a visible direction on the screen, so it can be checked by looking.

> **🧠 Mnemonic — AND vs OR in searches**
> **"AND narrows, OR widens."**
> Adding an AND condition can only reduce the results; adding an OR can only increase them.
> *Why it sticks:* it predicts the direction of the result before you run the query, so a surprising count is spotted immediately.

### 4.3 Spreadsheets

**Definition.** A **spreadsheet** is a program that stores data in a grid of **cells**, arranged in lettered **columns** and numbered **rows**, and can perform calculations on them automatically.

**Key facts**

1. A **cell reference** is the column letter followed by the row number: **B4** is the cell in column B, row 4. A **range** is written with a colon: **B2:B10**.
2. Every formula begins with **`=`**. Without it, the entry is treated as text.
3. Formulas use **cell references, not typed-in numbers**, so that changing a value updates every result automatically. This is the single most important idea in the topic.
4. Common functions:

| Function | Does | Example |
|---|---|---|
| `=SUM(B2:B6)` | Adds a range | Total marks |
| `=AVERAGE(B2:B6)` | Mean of a range | Average mark |
| `=MAX(B2:B6)` / `=MIN(B2:B6)` | Largest / smallest | Highest, lowest |
| `=COUNT(B2:B6)` | How many numeric entries | Number of entries |
| `=IF(B2>=50,"Pass","Fail")` | Chooses between two results | Pass/fail column |

5. Arithmetic operators: `+ - * /`, and `^` for powers. **Order of operations applies** — brackets first, then × and ÷, then + and −.
6. **Filling down** copies a formula to the cells below and **adjusts the references automatically** (a relative reference): `=B2*C2` in row 2 becomes `=B3*C3` in row 3.
7. **Charts** are built from selected cells and update when the data change. Chart choice follows the same rule as in mathematics and science: **categories → bar chart; continuous/time → line graph; parts of a whole → pie chart**.
8. Spreadsheets are used for **modelling**: change one input and see every dependent figure update — a "what if?" tool.

**Rules**

- **Never type a number into a formula** if that number is in a cell. Use the reference.
- Check a formula's **range** — the commonest spreadsheet bug is a SUM that misses the last row.
- Label every column with a heading, including units.

**Worked example**

A class tuck-shop record:

| | **A** | **B** | **C** | **D** |
|---|---|---|---|---|
| **1** | Item | Price (₹) | Quantity sold | Total (₹) |
| **2** | Samosa | 10 | 24 | `=B2*C2` → 240 |
| **3** | Juice | 15 | 18 | `=B3*C3` → 270 |
| **4** | Biscuits | 5 | 40 | `=B4*C4` → 200 |
| **5** | Sandwich | 25 | 12 | `=B5*C5` → 300 |
| **6** | | | **Total** | `=SUM(D2:D5)` → **1010** |
| **7** | | | **Average sale** | `=AVERAGE(D2:D5)` → **252.5** |
| **8** | | | **Best seller value** | `=MAX(D2:D5)` → **300** |

**The power of references — a "what if?" test:** change the price of a samosa in **B2** from 10 to 12. Instantly:
- D2 recalculates: 12 × 24 = **288**
- D6 recalculates: 288 + 270 + 200 + 300 = **1058**
- D7 recalculates: 1058 ÷ 4 = **264.5**

**Nothing was retyped.** Had the totals been typed as fixed numbers, all three would now be wrong — and silently wrong, which is worse.

**Adding an IF:** in column E, `=IF(D2>250,"Good","Low")` gives Low, Good, Low, Good for the original figures.

**Common errors**

- Forgetting the leading `=`, so the formula appears as text.
- Typing values into formulas (`=10*24`), which breaks as soon as a price changes.
- A range that misses the last row (`=SUM(D2:D4)` when the data run to D5).
- Confusing a **cell reference** (B2) with the **value inside it** (10).
- Using a pie chart for data that are not parts of one whole.
- Mixing text and numbers in one column, so functions ignore some entries.

> **🧠 Mnemonic — spreadsheet formulas**
> **"Equals first, References not numbers."**
> Every formula starts with `=`, and it refers to cells rather than containing typed values.
> *Why it sticks:* these two rules prevent the two most common spreadsheet failures — a formula shown as text, and results that quietly stop being true.

> **🧠 Mnemonic — reading a cell reference**
> **"Letter for the column, Number for the row — like a street then a house."**
> B4 = column B, row 4.
> *Why it sticks:* the address analogy fixes the order, which is where learners reverse it.

> **🧠 Mnemonic — why spreadsheets are useful**
> **"Change one, change all."**
> Alter a single input and every dependent result updates — which is what makes a spreadsheet a model, not just a table.
> *Why it sticks:* it names the actual advantage, so the point of using formulas at all becomes obvious.

### 4.4 Representing and presenting data

**Definition.** **Data representation** is displaying data in a form — table, chart or diagram — that makes its meaning visible.

**Key facts**

1. Choosing the display:

| Data | Display |
|---|---|
| Categories being compared | **Bar chart** (bars separated) |
| Change over time, or continuous values | **Line graph** |
| Parts of a single whole | **Pie chart** |
| Two values compared per category | **Grouped/double bar chart** |
| Exact values needed | **Table** |
| Relationship between two measurements | **Scatter graph** (introductory) |

2. Every chart needs: **title**, **labelled axes with units**, an **even scale**, and a **key** if more than one data set is shown.
3. Charts can **mislead**, deliberately or accidentally: an axis not starting at zero exaggerates differences; uneven intervals distort trends; a 3-D pie chart makes the front slice look larger than it is.
4. Presenting a chart means **saying what it shows** — the pattern, the figures, and the answer to the question. A chart alone is not a conclusion.
5. **Infographics** combine chart, icon and short text; they are persuasive but compress detail, so the underlying data still matter.

**Rules**

- Choose the chart from the **data type**, never from what looks impressive.
- Start a numeric axis at **zero** unless there is a clear reason not to — and mark a break if you do not.
- Always state what the chart shows in words underneath it.

**Worked example**

Using the travel survey (Walk 8, Cycle 4, School bus 11, Public bus 2, Car 5; total 30):

**Chart choice:** the categories are travel methods — **a bar chart**. A line graph would be wrong (nothing is continuous), and a pie chart would be defensible here (the categories do make one whole) but a bar chart compares individual categories more precisely.

**Building it:**
- x-axis: travel method (five categories, bars separated by gaps)
- y-axis: number of learners, scale 0 to 12 in steps of 2
- Title: *How Class 5B travels to school on most days (n = 30)*

**Percentages for the pie-chart version:**

| Method | Count | Percentage | Pie angle (°) |
|---|---|---|---|
| School bus | 11 | 36.7% | 11/30 × 360 = 132° |
| Walk | 8 | 26.7% | 96° |
| Car / two-wheeler | 5 | 16.7% | 60° |
| Cycle | 4 | 13.3% | 48° |
| Public bus | 2 | 6.7% | 24° |
| **Total** | **30** | **100%** | **360°** ✓ |

The angles totalling exactly 360° is the check that the arithmetic is right.

**Saying what it shows:** "The school bus is the most common method, used by 11 of 30 learners (37%). Active travel — walking and cycling together — accounts for 12 learners (40%), slightly more than the bus. Only 5 learners (17%) come by private vehicle. The chart cannot show *why*: distance from school was not asked, and it is likely to explain much of the difference."

Notice the final sentence — stating what the data **cannot** show is part of presenting them honestly.

**Common errors**

- Using a line graph for categorical data.
- A pie chart whose slices do not represent parts of one whole.
- Missing axis labels or units.
- An axis starting partway up, exaggerating small differences.
- Presenting the chart with no written interpretation.
- Claiming the chart shows a cause when it shows only a count.

> **🧠 Mnemonic — chart choice**
> **"Bars compare, Lines show change, Pies show parts."**
> Categories → bar · over time → line · parts of a whole → pie
> *Why it sticks:* three verbs matched to three chart types, decided by what you want the reader to see.

> **🧠 Mnemonic — what every chart needs**
> **TAILS** — Title, Axes labelled, Intervals even, Legend if needed, Scale sensible.
> *Why it sticks:* five checkable items, each a separate mark, and the same trigger is used in Science — so one habit serves both subjects.

> **🧠 Mnemonic — spotting a misleading chart**
> **"Check the zero, check the gaps."**
> Does the axis start at zero? Are the intervals even? Either fault can make a small difference look enormous.
> *Why it sticks:* two checks catch the overwhelming majority of misleading graphs.

---

## Unit 5 — Networks and how the internet works

### 5.1 Networks

**Definition.** A **computer network** is two or more computing devices connected together so that they can **share data and resources** (files, printers, an internet connection).

**Key facts**

1. Types by size:

| Type | Full name | Covers |
|---|---|---|
| **LAN** | Local Area Network | One building or site — a school, an office, a home |
| **WAN** | Wide Area Network | A large geographical area, linking LANs — the internet is the largest WAN of all |

2. Connections are **wired** (Ethernet cable, fibre optic) or **wireless** (Wi-Fi, mobile data, Bluetooth).

| | Wired | Wireless |
|---|---|---|
| Speed | Generally faster and steadier | Varies with distance and interference |
| Reliability | High | Lower — walls, distance and other devices affect it |
| Convenience | Fixed position | Move freely |
| Security | Physical access needed | Signal is in the air; encryption essential |

3. Key hardware:
   - **Router** — joins networks together and directs data between them; the box at home that connects your LAN to the internet.
   - **Switch** — connects devices *within* a LAN and sends data only to the intended device.
   - **Server** — a computer that provides a service (files, web pages, email) to other computers, called **clients**.
   - **Network adapter / NIC** — the component in each device that lets it connect.
   - **Modem** — converts signals between the home network and the provider's line (often built into the router).
4. **Client–server** model: your device (client) **requests**; a server **responds**. Every web page you view is a request-and-response.
5. Advantages of networking: share files and printers, share one internet connection, communicate, central backup, work on the same document together. Disadvantages: cost of equipment, if the server or router fails everyone is affected, and security risks (malware and unauthorised access spread across a network).

**Rules**

- LAN = one site; WAN = many sites. The internet is a WAN.
- Router **between** networks; switch **within** a network.

**Worked example**

Trace what is connected in a typical school:

| Device | Connects to | Network type |
|---|---|---|
| 30 classroom computers | The school **switch**, by Ethernet cable | **LAN** |
| Teachers' laptops and tablets | Wi-Fi access points → switch | **LAN** (wireless) |
| The school **file server** | The switch | **LAN** — serves files to all clients |
| The shared printer | The switch | **LAN** resource |
| The switch | The school **router** | Boundary of the LAN |
| The router | The internet service provider | **WAN** — out to the internet |

**What this shows:** everything up to the router is the school's **LAN**. The router is the doorway. Beyond it lies the **WAN** — the internet. A learner saving a file to the school server never leaves the LAN; a learner loading a web page passes through the router and out.

**Common errors**

- Saying the internet is a LAN.
- Confusing router and switch.
- Thinking Wi-Fi *is* the internet. Wi-Fi is only the wireless link between a device and the router; the internet is what lies beyond.
- Believing wireless is always slower — it can be fast, but it is more variable.
- Confusing a server (a role a computer plays) with a particular kind of machine.

> **🧠 Mnemonic — LAN vs WAN**
> **"LAN is Local — one place. WAN is Wide — the World."**
> A school is a LAN; the internet is the biggest WAN.
> *Why it sticks:* the first letter of each acronym already carries the meaning — Local and Wide.

> **🧠 Mnemonic — router vs switch**
> **"Switch talks Inside; Router talks Outside."**
> A switch connects devices within one network; a router connects one network to another.
> *Why it sticks:* it names the boundary each device works at, which is the only thing that distinguishes them at this level.

> **🧠 Mnemonic — client and server**
> **"Client asks, Server answers."**
> Your device requests; the server responds.
> *Why it sticks:* two words, and it describes literally every internet transaction you will ever make.

### 5.2 How the internet works

**Definition.** The **internet** is a global network of interconnected networks. The **World Wide Web** is one *service* running on the internet: the collection of linked web pages accessed through a browser.

**Key facts**

1. **The internet ≠ the Web.** The internet is the infrastructure; the Web is one thing that runs on it. Email, video calls, online games and app updates also use the internet but are **not** the Web. This distinction is regularly tested.
2. **Packets.** Data sent across the internet is broken into small **packets**. Each packet carries the data plus the **destination address**, the **source address**, and its **sequence number**. Packets may travel by different routes and arrive out of order; the receiving device reassembles them in sequence number order and requests any that are missing.
3. **IP address.** Every device on the internet has an **IP address** — a numerical label such as `192.168.1.4` — which identifies it so data can be delivered.
4. **DNS (Domain Name System).** People remember names, computers need numbers. DNS is the internet's address book: it translates a domain name (`cambridgeinternational.org`) into an IP address. Without DNS you would have to remember numbers for every site.
5. **URL** — a web address. `https://www.example.co.in/science/page1`
   - `https` — the **protocol** (the `s` means the connection is encrypted)
   - `www.example.co.in` — the **domain name**
   - `/science/page1` — the **path** to a particular page
6. **What happens when you type a URL** (the standard exam question):
   1. The browser sends the domain name to a **DNS server**.
   2. The DNS server returns the **IP address**.
   3. The browser sends a **request** to that IP address.
   4. The **web server** responds, sending the page's files back **in packets**.
   5. The packets arrive, are **reassembled in order**, and the browser **renders** the page.
7. **Protocols** are agreed rules that let different devices communicate: **HTTP/HTTPS** (web pages), **TCP/IP** (packet delivery), **SMTP** (sending email).
8. **Search engines** do not search the live web when you type a query; they search their own **index**, built in advance by programs called **crawlers** that follow links between pages. Results are ranked by relevance — and being ranked first does not mean being most accurate.
9. **Searching effectively:** use specific terms; use quotation marks for an exact phrase (`"Cambridge Primary Computing"`); use a minus sign to exclude (`jaguar -car`); use `site:` to search within one site.
10. **Nothing on the web is automatically true.** Anyone can publish. Apply the same source checks used in Global Perspectives: who wrote it, when, why, what evidence, who else agrees.

**Rules**

- Web address in → DNS → IP address → request → server → **packets back** → reassembled → page displayed. Learn this chain in order.
- Judge a search result by its **source**, never by its position in the list.

**Worked example**

**What happens when you type `www.isro.gov.in` and press Enter?**

| Step | What happens | Why |
|---|---|---|
| 1 | The browser checks whether it already knows the IP address (cache) | Saves a lookup |
| 2 | If not, it asks a **DNS server**: "what is the IP address for www.isro.gov.in?" | Computers route by number, not by name |
| 3 | The DNS server replies with an IP address | The address book lookup |
| 4 | The browser sends an **HTTP(S) request** to that address | Asking the server for the page |
| 5 | The **web server** finds the page files and sends them back, **split into packets** | Large files travel more reliably in small pieces |
| 6 | Packets travel by possibly **different routes** through many networks | If one route is busy or broken, packets take another — this is why the internet is resilient |
| 7 | The device **reassembles** the packets using their sequence numbers and requests any missing ones | Restores the original file exactly |
| 8 | The browser **renders** the HTML, images and styles into the page you see | Turning code into a visible page |

**Why packets rather than one big file?** If a single large transmission were interrupted, everything would have to be sent again. With packets, only the missing packet is resent. Packets also let many users share the same cables at once, because their packets interleave instead of one user blocking the line.

**Common errors**

- Saying the internet and the World Wide Web are the same thing.
- Saying data travels as one continuous stream.
- Saying a search engine searches the whole internet at the moment you press Enter — it searches its pre-built **index**.
- Believing the first search result is the most reliable.
- Thinking a URL and an IP address are unrelated — DNS is precisely the link between them.
- Saying Wi-Fi and the internet are the same.

> **🧠 Mnemonic — internet vs Web**
> **"The Internet is the Roads; the Web is the Shops."**
> The internet is the infrastructure; the Web is one of the services built on it — email, games and video calls are others.
> *Why it sticks:* the road/shop image makes the relationship obvious and makes clear why there can be more than one service.

> **🧠 Mnemonic — what happens when you load a page**
> **"Name → Number → Knock → Packets → Page."**
> **Name** (you type a domain) → **Number** (DNS gives the IP address) → **Knock** (the browser requests the page) → **Packets** (the server sends it in pieces, reassembled in order) → **Page** (the browser renders it)
> *Why it sticks:* five steps, alliterating, in exactly the order the standard exam question expects them.

> **🧠 Mnemonic — what DNS does**
> **"DNS = the internet's phone book."**
> It turns a name you can remember into a number the network can route to.
> *Why it sticks:* one image gives both what DNS does and why it exists.

> **🧠 Mnemonic — why packets**
> **"Small pieces, many roads, resend only what's lost."**
> Splitting data allows different routes, shared cables, and re-sending just the missing part.
> *Why it sticks:* it gives all three advantages, which is what an "explain why data is sent in packets" question asks for.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Decomposition | **Chop the elephant** | Keep breaking the problem down until each piece is one sentence |
| 2 | Pattern recognition | **Twice is a coincidence; three times is a loop** | Repeated blocks mean a loop is needed |
| 3 | Regular polygon rule | **Repeat n, turn 360 over n** | Square: repeat 4, turn 90; hexagon: repeat 6, turn 60 |
| 4 | Abstraction | **Keep what matters, hide the rest** | A map keeps roads and hides weather |
| 5 | Four cornerstones of computational thinking | **DPAA — "Don't Panic, Ask an Algorithm"** | Decomposition, Pattern recognition, Abstraction, Algorithm design |
| 6 | Qualities of a good algorithm | **POFC** | Precise, Ordered, Finite, Complete |
| 7 | Flowchart symbols | **Oval starts, Rectangle does, Parallelogram talks, Diamond decides** | Terminator, process, input/output, decision |
| 8 | Testing an algorithm | **Trace the tricky ones: first, last, and the boundary** | Smallest, largest, and the changeover value |
| 9 | Sequence | **Top to bottom, one at a time** | Blocks in a stack run in order |
| 10 | Initialisation | **Green flag = fresh start** | Reset position, direction, costume and all variables |
| 11 | Choosing a loop | **Know the number → repeat n; know the finish → repeat until; never finish → forever** | Matches loop type to what you know |
| 12 | Nested loops | **Inner finishes first, and you Multiply** | Total runs = outer × inner |
| 13 | The three programming constructs | **SSR** | Sequence, Selection, Repetition — all programs are built from these |
| 14 | Ordering conditions | **Narrow before broad** | Test the most restrictive condition first |
| 15 | Logical operators | **AND is strict, OR is generous** | AND needs both; OR needs either |
| 16 | What a variable is | **A labelled box** | The label is the name; what's inside is the value |
| 17 | set vs change | **Set REPLACES; Change ADDS** | `set score to 0` vs `change score by 1` |
| 18 | Variable placement | **Set at the start, Change during the game** | Initialise under the green flag |
| 19 | Debugging process | **Read, Repeat, Reduce, Repair, Retest** | Understand it, reproduce it, shrink it, fix one thing, retest |
| 20 | Golden rule of debugging | **One change, one test** | Never change two things before retesting |
| 21 | The three error types | **Syntax won't build; Logic builds wrong; Runtime breaks mid-run** | Blocks prevent syntax errors, so most bugs are logic errors |
| 22 | Survey question design | **CONE** | Closed, One answer, No overlap, Everything covered |
| 23 | Data vs information | **Data is the ingredient; Information is the meal** | Information = data + context |
| 24 | Database hierarchy | **Fields make a Record; Records make a Table** | Field → record → table → database |
| 25 | Record vs field | **Records run Across; Fields fall Down** | Row vs column |
| 26 | Search conditions | **AND narrows, OR widens** | AND reduces results; OR increases them |
| 27 | Spreadsheet formulas | **Equals first, References not numbers** | Start with `=`; use cell references so results update |
| 28 | Cell references | **Letter for the column, Number for the row** | B4 = column B, row 4 |
| 29 | Why spreadsheets matter | **Change one, change all** | One input changes every dependent result |
| 30 | Chart choice | **Bars compare, Lines show change, Pies show parts** | Categories, continuous/time, parts of a whole |
| 31 | Chart checklist | **TAILS** | Title, Axes labelled, Intervals even, Legend, Scale sensible |
| 32 | Misleading charts | **Check the zero, check the gaps** | Non-zero axis start and uneven intervals distort |
| 33 | LAN vs WAN | **LAN is Local — one place; WAN is Wide — the World** | A school is a LAN; the internet is a WAN |
| 34 | Router vs switch | **Switch talks Inside; Router talks Outside** | Within a network vs between networks |
| 35 | Client–server | **Client asks, Server answers** | Every web request follows this pattern |
| 36 | Internet vs Web | **The Internet is the Roads; the Web is the Shops** | The Web is one service running on the internet |
| 37 | Loading a web page | **Name → Number → Knock → Packets → Page** | Domain → DNS gives IP → request → packets returned → rendered |
| 38 | What DNS does | **DNS = the internet's phone book** | Translates domain names into IP addresses |
| 39 | Why packets | **Small pieces, many roads, resend only what's lost** | The three advantages of packet switching |

**Total mnemonics in this file: 39**

---

## Sources

**Parent syllabus:** `../CIE-India_Class-05.md` (unit `school|CIE-India|Class-05`, session 2026-27)

**Framework and official Cambridge sources**

- Cambridge Assessment International Education — *Cambridge Primary curriculum overview*: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-primary/curriculum/
- Cambridge Assessment International Education — *Cambridge Primary Checkpoint*: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-primary/assessment/cambridge-primary-checkpoint/

**Tools referenced**

- **Scratch** (MIT Media Lab) — https://scratch.mit.edu — the block-based environment named in the parent syllabus. All block examples in this file use Scratch syntax; the constructs are identical in other block languages.

**Notes on accuracy**

- **Curriculum code unconfirmed.** As recorded in the parent syllabus and flagged at the top of this file, Cambridge's four-digit code for Primary Computing was not confirmed and is therefore left blank rather than guessed. The framework document is available only to registered Cambridge schools through the Cambridge Primary Support Site.
- Cambridge Primary Computing is a **framework of learning objectives**, not a prescribed content syllabus, and the parent syllabus notes that Computing and Digital Literacy have been restructured across framework editions. The topic headings here follow the parent syllabus §3.5 exactly; the *teaching content* under each heading is standard primary computing content appropriate to Stage 5, not text quoted from the Cambridge framework.
- **Block syntax.** Scratch block names and shapes are written here in plain text (`repeat (4)`, `if <condition> then`) to remain readable without images. The exact on-screen wording varies slightly between Scratch versions; the logic does not.
- **Illustrative data.** The tuck-shop figures, library database, travel survey and all program traces are constructed teaching examples, not real data.
- No formula, protocol name, technical definition or numeric claim in this file has been invented. Where a fact could not be confirmed — specifically the curriculum code — it is flagged rather than guessed.
- Spelling follows **British English**, consistent with Cambridge assessment practice.

**Last written:** 26 July 2026.
