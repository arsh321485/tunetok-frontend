---
notes_for: school|CIE-India|Class-06
board: CIE-India
programme: Cambridge Lower Secondary (Cambridge Pathway)
level: Class 6 / Cambridge Lower Secondary Stage 7
subject: Computing
framework_code: 0860 (see ⚠️ note below — parent syllabus records 0863)
textbook: none prescribed by Cambridge; endorsed — Cambridge Lower Secondary Computing Learner's Book 7 (CUP)
session: 2026-27
strands_covered: 5 + responsible online behaviour
mnemonic_count: 53
last_written: 2026-07-27
---

# Cambridge Lower Secondary Stage 7 (Class 6) — Computing: Complete Study Notes

*Based on the syllabus in [`../CIE-India_Class-06.md`](../CIE-India_Class-06.md) §3.4 · Cambridge Lower Secondary Computing curriculum framework*

## How to use these notes

The parent syllabus names five areas for Computing — **computational thinking, programming concepts, data, hardware/software, networks** — plus three Stage 7 emphases: **block-to-text programming transition**, **algorithms and flowcharts**, and **responsible online behaviour**. Each of those eight named items has its own heading here, in that order, with every sub-topic broken out underneath.

Every section runs **Definition → Key facts → Rules → Worked example → Common errors → 🧠 Mnemonic**. All 53 mnemonics are collected in the § Mnemonics Master List at the end, so you can revise them without re-reading the file.

> ⚠️ **Unverified — framework code.** The parent syllabus records Computing as framework **0863**. Cambridge's own published pages give the Lower Secondary Computing framework code as **0860** (support-site page "Computing (0860)"), and Digital Literacy as **0082**, not 0897. The notes below follow the **0860** content structure because that is what Cambridge publishes. The parent syllabus file has not been altered — check your school's scheme of work for the code it uses. See Sources.

> ⚠️ **Unverified — full learning-objective list.** The complete 0860 curriculum framework and Stage 7 scheme of work sit behind the Cambridge School Support Hub, which needs a school login. Only a handful of Stage 7 objective codes could be confirmed from open Cambridge pages (7CT.01, 7CS.01, 7CS.03, 7CS.04, 7MD.01, 7P.01, 7DC.01 — quoted verbatim where used). **No objective codes have been invented.** Content elsewhere is described from the strand definitions Cambridge publishes and from the topic list in the parent syllabus.

---

## Unit 0 — How the Computing framework is organised

### 0.1 The five strands

**Definition.** A **strand** is a collection of learning objectives forming one area of learning. Cambridge divides Lower Secondary Computing into **five strands that run through every stage** (7, 8 and 9).

**Key facts**

1. The five strands are **Computational Thinking**, **Programming**, **Managing Data**, **Networks and Digital Communication**, and **Computer Systems**.
2. Objective codes take the form *stage + strand + number*: `7CT.01` is Stage 7, Computational Thinking, objective 1. Confirmed strand letters: **CT**, **P**, **MD**, **CS**, and **DC** for the networks/digital-communication strand.
3. The framework was published in **September 2021** for **first teaching September 2022**, and is current for 2026-27.
4. **There is no Cambridge Progression Test and no Checkpoint for Computing.** Assessment is entirely school-based. (Contrast: English, Maths and Science *do* have Progression Tests.)
5. Cambridge deliberately mixes **"unplugged"** activities (no computer — card sorts, movement activities modelling data across a network, flowchart edits on paper) with **hands-on** programming.

**Common errors**

- Assuming Computing and Digital Literacy are the same subject. They are two separate frameworks. Computing asks *how does the machine work and how do I make it do things*; Digital Literacy asks *how do I use, judge and stay safe with digital tools*.
- Expecting an external exam. There is none at this level for Computing.

> **🧠 Mnemonic — the five Computing strands**
> **"Ciphers Protect Modern Digital Computers"**
> C — **C**omputational Thinking
> P — **P**rogramming
> M — **M**anaging Data
> D — **D**igital Communication (Networks and Digital Communication)
> C — **C**omputer Systems
> *Why it sticks:* it is itself a sentence about computing, and the initials map to the strand codes CT · P · MD · DC · CS.

### 0.2 What "spiral" progression means

**Definition.** A **spiral curriculum** revisits the same skill at a deeper level in each stage rather than teaching it once and moving on.

**Worked example — one skill across three stages (from Cambridge's published progression examples)**

| Strand | Stage 7 | Stage 8 | Stage 9 |
|---|---|---|---|
| Computer Systems | "Explain the use of automation in at least two industries, such as health, manufacture or advertising." | "Describe how autonomous programming and AI is used in robotics." | "Describe the benefits and risks of the computerisation of traditional manufacturing and industrial practices, for example Industry 4.0." |

Notice the verb climbing: *explain* → *describe how* → *describe benefits and risks*. The topic (automation) never changes; the demand does.

**Common errors**

- Treating Stage 7 loops as "done". Data types are *introduced* in Stage 7 and then applied with increasing complexity in Stages 8 and 9.

> **🧠 Mnemonic — the climbing verbs**
> **"Every Day Everyone Judges"** → **E**xplain → **D**escribe → **E**valuate → **J**udge
> *Why it sticks:* the four verbs in the order examiners escalate them across the stages.

---

## Unit 1 — Computational thinking

*(Syllabus §3.4, named area 1)*

### 1.1 What computational thinking is

**Definition.** **Computational thinking** is the set of thought processes used to express a problem and its solution in a way that a computer — or a person following instructions exactly — can carry out.

**Key facts**

1. It is a *thinking* skill, not a *coding* skill. You can do it entirely on paper.
2. Cambridge describes the Lower Secondary computational thinker as someone who can **abstract key information from a set of instructions, break down problems into smaller parts, and recognise patterns within sequences of instructions**, and represent those sequences **verbally and visually with increasing precision**.
3. Four classic pillars: **decomposition, pattern recognition, abstraction, algorithm design**.
4. A fifth working habit sits alongside them: **evaluation** — checking the solution actually solves the problem.

**Worked example — planning a school sports day, computationally**

| Pillar | Applied |
|---|---|
| Decomposition | Split into: entries, timetable, equipment, scoring, prizes. |
| Pattern recognition | Every race needs the same five steps → write the procedure once, reuse it. |
| Abstraction | Ignore the colour of the house T-shirts; keep house *name*, *event*, *position*. |
| Algorithm | Ordered steps: register → line up → start → time → record → next heat. |
| Evaluation | Ran a trial heat; timing step was too slow; added a second timekeeper. |

**Common errors**

- Confusing **abstraction** with **decomposition**. Decomposition *breaks a problem up*; abstraction *throws detail away*.
- Writing an "algorithm" that is really a wish ("sort the list") rather than a sequence of doable steps.

> **🧠 Mnemonic — the four pillars of computational thinking**
> **DPAA — "Dogs Park At Airports"**
> D — **D**ecomposition (break it up)
> P — **P**attern recognition (spot the repeats)
> A — **A**bstraction (drop what doesn't matter)
> A — **A**lgorithm design (write the steps)
> *Why it sticks:* absurd image — a car park of dogs at an airport — and the two A's sit together exactly as the two "designing" pillars do.

### 1.2 Decomposition

**Definition.** **Decomposition** is breaking a large problem into smaller sub-problems, each of which can be solved separately.

**Rules**

1. Keep breaking down until each part is a task you could actually do or code.
2. Sub-problems should be **independent** where possible, so they can be solved (or coded) in any order.
3. A decomposed problem is usually drawn as a **structure diagram** — a tree, most general at the top.

**Worked example — decomposing "make a quiz program"**

```
Quiz program
├── Store the questions and answers
├── Ask a question
│   ├── Display question text
│   └── Read the user's answer
├── Check the answer
│   ├── Compare with stored answer
│   └── Add 1 to score if correct
└── Show the final score
```

Each leaf is now small enough to write as a few lines of code.

**Common errors**

- Stopping too early — "check the answer" is still too big to code in one go.
- Going too far, producing forty trivial boxes that hide the structure.

> **🧠 Mnemonic — when to stop decomposing**
> **"Small enough to Solve, Simple enough to Say"**
> If you can say the step in one plain sentence *and* see how you would do it, stop breaking it down.

### 1.3 Pattern recognition

**Definition.** **Pattern recognition** is spotting similarities, repeats or trends within a problem or within a sequence of instructions, so that one solution can be reused.

**Key facts**

1. Repeated instructions become a **loop**.
2. Repeated blocks of logic used in different places become a **subroutine / function / procedure**.
3. Patterns also appear *between* problems — solving "average of 10 marks" tells you how to solve "average of 100 temperatures".

**Worked example**

Instructions to draw a square:
```
forward 50 · turn right 90 · forward 50 · turn right 90 · forward 50 · turn right 90 · forward 50 · turn right 90
```
Pattern: `forward 50 · turn right 90` repeated **4** times →
```
repeat 4 [ forward 50 · turn right 90 ]
```
Eight instructions become three. Generalise further: a regular polygon with *n* sides is `repeat n [ forward L · turn right 360/n ]`.

**Common errors**

- Spotting the repeat but getting the count wrong (off-by-one: writing `repeat 3` because you "already did the first one").
- Missing that the *turn angle* also follows a pattern (360 ÷ number of sides).

> **🧠 Mnemonic — exterior angle of a regular polygon in turtle graphics**
> **"Three-Sixty Over Sides"** → turn = 360 ÷ n
> Triangle 360/3 = 120 · Square 360/4 = 90 · Hexagon 360/6 = 60.
> *Why it sticks:* the turtle walks all the way round once, so its turns must total 360°.

### 1.4 Abstraction

**Definition.** **Abstraction** is removing detail that is not needed for the problem in hand, keeping only the information that matters.

**Key facts**

1. The London Underground map is the standard example: distances and geography are *wrong*, but the only facts a passenger needs — order of stations and interchanges — are exactly right.
2. Abstraction produces a **model** of the real thing (see §3.4 on modelling).
3. Different problems abstract the *same* object differently. For a timetable, a bus is "capacity + route". For a mechanic, it is "engine + brakes + tyres".

**Worked example — abstracting a student for a school database**

| Kept | Discarded |
|---|---|
| Student ID, name, class, date of birth, marks | Favourite colour, height, shoe size, hairstyle |

For a **school uniform supplier**, height *would* be kept and marks discarded. Abstraction depends on purpose.

**Common errors**

- Discarding something that turns out to be needed (removing date of birth, then being unable to sort by age).
- Thinking abstraction means "making it vague". It means making it *purposefully selective*.

> **🧠 Mnemonic — what abstraction keeps**
> **"KEEP: Kill Everything Except Purpose"**
> *Why it sticks:* the acrostic spells the instruction — keep only what serves the purpose.

### 1.5 Algorithms and flowcharts

*(Syllabus §3.4, named Stage 7 emphasis)*

**Definition.** An **algorithm** is a finite, ordered set of unambiguous steps that solves a problem or completes a task. A **flowchart** is a diagram that shows an algorithm using standard shapes joined by arrows.

**Confirmed Stage 7 objective:** *7CT.01 — "Follow, understand, edit and correct algorithms that are presented as flowcharts."* Note all four verbs: you must be able to **follow** it, **understand** it, **edit** it and **correct** it.

**Key facts — the standard flowchart symbols**

| Symbol | Shape | Use |
|---|---|---|
| Terminator | Rounded rectangle / stadium | START and STOP — every flowchart has exactly one START |
| Process | Rectangle | A calculation or an assignment: `total ← total + mark` |
| Input / Output | Parallelogram | `INPUT age` · `OUTPUT "Pass"` |
| Decision | Diamond | A yes/no question, exactly **two** arrows out, labelled Yes and No |
| Flow line | Arrow | Direction of travel |
| Sub-process | Rectangle with double side bars | Calls a separate, named algorithm |

**Rules**

1. Every path must eventually reach **STOP**. An unreachable STOP or a path that runs off the page is an error.
2. A decision box asks a question with a **yes/no** (Boolean) answer — never "what is the mark?".
3. Arrows flow **top to bottom, left to right** by default. A backward arrow means a loop.
4. Text inside boxes must be **imperative and specific**: "add 1 to score", not "score".

**Worked example — flowchart algorithm for a pass/fail grader**

```
        ( START )
            |
      [ INPUT mark ]                (parallelogram)
            |
        < mark >= 40 ? >            (diamond)
        /Yes        \No
[ OUTPUT "Pass" ]  [ OUTPUT "Fail" ]
        \            /
         ( STOP )
```

*Trace with mark = 40:* `40 >= 40` is **True** → OUTPUT "Pass". Boundary value handled correctly.
*Trace with mark = 39:* `39 >= 40` is **False** → OUTPUT "Fail".

**Worked example — editing and correcting a faulty flowchart (7CT.01 in action)**

A learner's flowchart to find the largest of three numbers has the decision `A > B?` leading to `OUTPUT A` immediately. **Fault:** C is never compared. **Correction:** replace `OUTPUT A` with a second decision `A > C?`, and only then output. Always ask: *does every input reach the right output?*

**Common errors**

- Using a rectangle where a parallelogram is needed (INPUT drawn as a process box).
- A decision box with three arrows out, or with unlabelled arrows.
- Forgetting the boundary case — writing `mark > 40` when the pass mark is 40 itself.
- Drawing a loop that never changes the loop variable, so it never exits (an **infinite loop**).

> **🧠 Mnemonic — flowchart shapes**
> **"Rounded Rectangles Prompt Decisions"**
> **R**ounded — start/stop
> **R**ectangle — process
> **P**arallelogram — input/output
> **D**iamond — decision
> *Why it sticks:* four shapes, four R-P-D initials, in the order you meet them going down a chart.

> **🧠 Mnemonic — the four things you must do with a flowchart (7CT.01)**
> **FUEC — "Follow, Understand, Edit, Correct"**
> Say it as "fuel-C": a flowchart is fuel for the program; you must be able to do all four.

### 1.6 Pseudocode

**Definition.** **Pseudocode** is a way of writing an algorithm in structured, English-like statements that is close to code but not tied to any programming language.

**Key facts** *(Cambridge's Stage 8 objective 8CT.03 identifies the characteristics; they apply from Stage 7 onward)*

1. Pseudocode should be **short, clear and precise**, with the **start and end clearly shown**.
2. Keywords are conventionally written in **CAPITALS**: `INPUT`, `OUTPUT`, `IF … THEN … ELSE … ENDIF`, `WHILE … ENDWHILE`, `FOR … NEXT`, `REPEAT … UNTIL`.
3. **Indentation** shows what is inside a block.
4. `←` (or `=`) means "assign the value on the right to the variable on the left".

**Worked example — the same grader in pseudocode**

```
BEGIN
    OUTPUT "Enter mark: "
    INPUT mark
    IF mark >= 40 THEN
        OUTPUT "Pass"
    ELSE
        OUTPUT "Fail"
    ENDIF
END
```

**Common errors**

- Writing real Python/Scratch instead of pseudocode (pseudocode must be language-neutral).
- Forgetting `ENDIF` / `ENDWHILE`, so the reader cannot see where the block stops.
- Writing prose ("then the program should decide whether…") instead of statements.

> **🧠 Mnemonic — what good pseudocode is**
> **"SCraPE — Short, Clear, Precise, Ends shown"**
> S — **S**hort · C — **C**lear · P — **P**recise · E — **E**nds (start and end) clearly shown
> *Why it sticks:* you *scrape* away everything that isn't needed.

### 1.7 Selection and iteration inside algorithms

**Definition.** **Selection** is choosing between paths based on a condition. **Iteration** is repeating a set of steps.

**Rules**

| Construct | Pseudocode | Use when |
|---|---|---|
| Selection | `IF condition THEN … ELSE … ENDIF` | Two (or more) alternatives |
| Count-controlled loop | `FOR i ← 1 TO 10 … NEXT i` | You know **how many** times |
| Pre-condition loop | `WHILE condition … ENDWHILE` | Repeat **while** something is true; may run zero times |
| Post-condition loop | `REPEAT … UNTIL condition` | Runs **at least once**, then tests |

**Worked example — three ways to total ten marks**

```
FOR i ← 1 TO 10            WHILE count < 10           count ← 0
    INPUT mark                 INPUT mark             REPEAT
    total ← total + mark       total ← total + mark       INPUT mark
NEXT i                         count ← count + 1          total ← total + mark
                           ENDWHILE                       count ← count + 1
                                                      UNTIL count = 10
```

All three give the same result. The FOR loop is clearest because the count is known.

**Common errors**

- Using `WHILE` when the count is known — correct but harder to read, and easy to forget the `count ← count + 1`, causing an infinite loop.
- Confusing `=` (test for equality) with `←` (assignment).

> **🧠 Mnemonic — which loop to choose**
> **"Know the Number → FOR · While it's true → WHILE · Do it once at least → REPEAT"**
> *Why it sticks:* each clause contains its own answer.

### 1.8 Predicting outcomes and testing algorithms — trace tables

**Definition.** A **trace table** (dry run) records the value of every variable after each step of an algorithm, so you can predict the output without running the program.

**Rules**

1. One **column per variable**, plus a column for OUTPUT.
2. One **row per step or per pass** of the loop.
3. Write the value only when it *changes*.

**Worked example — trace `total` for marks 8, 5, 9**

| Pass | mark | total | OUTPUT |
|---|---|---|---|
| start | — | 0 | |
| 1 | 8 | 8 | |
| 2 | 5 | 13 | |
| 3 | 9 | 22 | |
| end | | | 22 |

**Common errors**

- Forgetting to initialise `total ← 0` before the loop; the trace then starts from an unknown value.
- Updating the loop counter in the wrong place, so one pass is missed.

> **🧠 Mnemonic — how to dry-run**
> **"Be a Very Slow Computer"**
> **B**egin at the top · **V**alue of every variable written down · **S**tep one line at a time · **C**hange nothing you weren't told to change.
> *Why it sticks:* the whole trick is refusing to be clever and doing exactly what the machine does.

---

## Unit 2 — Programming concepts

*(Syllabus §3.4, named area 2)*

### 2.1 Block-to-text programming transition

*(Syllabus §3.4, named Stage 7 emphasis)*

**Definition.** The **block-to-text transition** is the move from dragging pre-made command blocks (Scratch, Blockly, MakeCode) to typing instructions as text (Python, JavaScript, MicroPython).

**Key facts**

1. Blocks and text express **exactly the same constructs** — sequence, selection, iteration, variables, operators. Only the *notation* changes.
2. In blocks the shape prevents syntax errors; in text **you** must get the syntax right. Errors now split into **syntax errors** (the computer cannot read it) and **logic errors** (it reads it and does the wrong thing).
3. Text is faster to write, easier to share, searchable, and version-controllable — which is why professionals use it.
4. Many classrooms use a **hybrid** view (MakeCode, Blockly) that shows the same program as blocks and as text side by side. Toggling between them is the single best transition exercise.

**Worked example — the same program in both notations**

| Scratch blocks | Python text |
|---|---|
| `when ▶ clicked` | *(program start)* |
| `ask "Name?" and wait` | `name = input("Name? ")` |
| `set [score] to (0)` | `score = 0` |
| `repeat (3)` | `for i in range(3):` |
| `  change [score] by (1)` | `    score = score + 1` |
| `say (join "Hi " name)` | `print("Hi " + name)` |

**Common errors (the classic four when moving to text)**

1. **Missing colon** after `if`, `for`, `while` in Python.
2. **Wrong indentation** — in blocks, nesting is visual; in Python, indentation *is* the syntax.
3. **Quotes forgotten** around strings, so `print(Hello)` is read as a variable name.
4. **`=` vs `==`** — one assigns, two compares.

> **🧠 Mnemonic — the four block-to-text traps**
> **"CIQE — Colons, Indents, Quotes, Equals"** (say "kick-ee")
> C — **C**olon at the end of `if` / `for` / `while`
> I — **I**ndent the body, consistently
> Q — **Q**uotes around text
> E — **E**quals: `=` assigns, `==` compares
> *Why it sticks:* these four account for the great majority of a beginner's first error messages.

### 2.2 Sequence

**Definition.** **Sequence** is the execution of instructions one after another, in the order written.

**Key facts**

1. Sequence is the default; selection and iteration are departures from it.
2. Order matters whenever one instruction depends on the result of another.

**Worked example**

```
a = 5          a = 5
a = a + 3      print(a)      →  prints 5, not 8
print(a)  → 8  a = a + 3
```
Same three lines, different order, different answer.

**Common errors**

- Using a variable before it has been given a value.
- Printing a result before calculating it.

> **🧠 Mnemonic — the three programming constructs**
> **SSI — "Sequence, Selection, Iteration"** → *"Steps, Switches, Spins"*
> Steps in order · Switches choose a path · Spins go round again.
> *Why it sticks:* three S-words, and every program ever written is built from these three.

### 2.3 Selection

**Definition.** **Selection** means the program tests a condition and chooses which instructions to run.

**Rules**

1. `if` alone → do something or nothing.
2. `if … else` → exactly one of two branches runs.
3. `if … elif … else` → the **first true** condition wins; the rest are skipped.
4. Conditions use **relational operators**: `==`, `!=`, `<`, `>`, `<=`, `>=`, and combine with **logical operators** `and`, `or`, `not`.

**Worked example — grade boundaries**

```python
if mark >= 80:
    grade = "A"
elif mark >= 60:
    grade = "B"
elif mark >= 40:
    grade = "C"
else:
    grade = "D"
```
*Trace with mark = 85:* first test true → "A", nothing else is tested.
*Trace with mark = 60:* first false, second true → "B".

**Common errors**

- Writing the boundaries **ascending** (`if mark >= 40` first): then 85 also passes the first test and everyone gets a C. **Order descending.**
- Using separate `if`s instead of `elif`, so more than one branch runs.
- `if mark = 40` instead of `if mark == 40`.

> **🧠 Mnemonic — ordering a chain of conditions**
> **"Top marks go on top"**
> In an `if/elif` chain, put the **hardest condition first** and work downwards; the first true one wins.

### 2.4 Iteration (loops)

**Definition.** **Iteration** is repeating a block of instructions, either a fixed number of times or until a condition changes.

**Key facts**

1. **Count-controlled**: `for i in range(5):` — runs 5 times, `i` takes 0,1,2,3,4.
2. **Condition-controlled**: `while total < 100:` — tests *before* each pass; may run zero times.
3. A loop that never changes the value it tests is an **infinite loop**.
4. **Nested loops**: a loop inside a loop. Total passes = outer × inner.

**Worked example — multiplication table with nested loops**

```python
for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()
```
Output:
```
1 2 3
2 4 6
3 6 9
```
Passes: 3 outer × 3 inner = **9** multiplications.

**Common errors**

- `range(5)` gives 0–4, **not** 1–5. For 1–5 write `range(1, 6)`.
- Forgetting to increment inside a `while` → infinite loop.
- Putting the `print()` inside the inner loop, so the newline appears after every number.

> **🧠 Mnemonic — Python's `range()`**
> **"Range starts at zero and stops just before"**
> `range(5)` → 0 1 2 3 4 · `range(1,6)` → 1 2 3 4 5
> *Why it sticks:* the second number is a **stop sign, not a destination** — you brake before it.

### 2.5 Variables, constants and data types

**Definition.** A **variable** is a named storage location whose value can change while the program runs. A **constant** is a named value that does not change. A **data type** states what kind of value a variable holds and therefore what can be done with it.

**Key facts — the core data types introduced at Stage 7**

| Type | Python name | Example | Notes |
|---|---|---|---|
| Integer | `int` | `42`, `-7` | Whole numbers, no decimal point |
| Real / float | `float` | `3.14`, `-0.5` | Numbers with a decimal part |
| String | `str` | `"Delhi"`, `"7"` | Text; always in quotes |
| Boolean | `bool` | `True`, `False` | Exactly two values |
| Character | `char` | `'A'` | A single symbol (not a separate type in Python) |

**Rules**

1. Variable names: start with a letter or underscore, no spaces, case-sensitive, not a keyword. Use meaningful names — `total_marks`, not `x`.
2. `input()` in Python always returns a **string**. Convert with `int()` or `float()` before doing arithmetic.
3. Adding two strings **joins** them; adding two integers **sums** them. `"7" + "7"` is `"77"`; `7 + 7` is `14`.

**Worked example — the classic input bug**

```python
age = input("Age? ")        # age is the STRING "12"
print(age + 1)              # ERROR: cannot add int to str
age = int(input("Age? "))   # correct — now age is the INTEGER 12
print(age + 1)              # 13
```

**Common errors**

- Forgetting `int()` around `input()`.
- Naming a variable the same as a built-in function (`print = 5`).
- Assuming `"12" > "9"` is True — as **strings** it is False, because comparison is character by character and `"1"` comes before `"9"`.

> **🧠 Mnemonic — the four core data types**
> **"I Really Should Behave"**
> I — **I**nteger (whole numbers)
> R — **R**eal / float (decimals)
> S — **S**tring (text in quotes)
> B — **B**oolean (True/False)
> *Why it sticks:* a promise a programmer makes after a long debugging session.

### 2.6 Operators

**Definition.** An **operator** is a symbol that performs an operation on one or more values.

**Key facts**

| Group | Operators | Note |
|---|---|---|
| Arithmetic | `+ - * / // % **` | `//` integer division, `%` remainder (modulo), `**` power |
| Relational | `== != < > <= >=` | Always produce a Boolean |
| Logical | `and` `or` `not` | Combine Booleans |

**Rules — order of operations**

Programming follows the same precedence as mathematics: **brackets → indices → division and multiplication → addition and subtraction**, left to right within a level.

**Worked example**

`3 + 4 * 2 ** 2` → indices first: `2 ** 2 = 4` → `3 + 4 * 4` → multiply: `3 + 16` → **19**.
`17 // 5 = 3` (how many whole 5s) and `17 % 5 = 2` (what is left over).

**Common errors**

- Expecting `3 + 4 * 2` to be 14. It is 11.
- Using `/` when whole numbers are needed — `7 / 2` is `3.5`, `7 // 2` is `3`.

> **🧠 Mnemonic — order of operations**
> **BODMAS** — **B**rackets, **O**rders (powers/roots), **D**ivision, **M**ultiplication, **A**ddition, **S**ubtraction.
> *(Also met as BIDMAS or, in the US, PEMDAS — same rule.)* Division and multiplication rank **equally**; work left to right. Same for addition and subtraction.
> *Why it sticks:* it is the standard mnemonic you already use in Mathematics — the machine obeys it too.

> **🧠 Mnemonic — modulo vs integer division**
> **"Slash-slash gives the Share, Percent gives the Pieces left"**
> `17 // 5 = 3` (each gets 3) · `17 % 5 = 2` (2 pieces left over).

### 2.7 Input, output and physical computing

**Definition.** **Input** is data going into the system; **output** is data coming out. **Physical computing** means programming a device with real sensors and actuators — a micro:bit, Arduino, Raspberry Pi or robot.

**Confirmed Stage 7 objective:** *7P.01 — "Know how to develop programs for a physical computing device to generate multiple outputs, based on multiple inputs."* Note **multiple** in both places: one input → one output is below Stage 7 standard.

**Key facts**

1. Common micro:bit inputs: buttons A and B, accelerometer (shake, tilt), light sensor, temperature sensor, compass, touch pins.
2. Common outputs: 5×5 LED display, speaker/buzzer, radio message, servo or motor.
3. The standard structure is an **event loop**: *forever → check input → decide → produce output*.

**Worked example — multiple inputs, multiple outputs (micro:bit pseudocode)**

```
FOREVER
    IF button A pressed THEN
        show icon HEART
        play tone C
    ELSE IF button B pressed THEN
        show number temperature
    ELSE IF shaken THEN
        show random number 1 to 6
        play tone G
    ELSE
        clear screen
    ENDIF
ENDFOREVER
```
Three inputs (A, B, shake) each drive a different combination of two output types (display, sound). That is exactly what 7P.01 asks for.

**Common errors**

- Checking inputs *outside* the forever loop, so the program responds only once.
- Ignoring the `ELSE` case, leaving the last icon stuck on the screen.
- Assuming a sensor reading is exact — sensors have **tolerance** and need a threshold, not equality: use `if light < 50`, not `if light == 50`.

> **🧠 Mnemonic — the physical computing cycle**
> **IPO + S — "In, Process, Out, Store"**
> **I**nput from sensor → **P**rocess (decide) → **O**utput to actuator → **S**tore the reading if you need it later.
> *Why it sticks:* IPO is the universal system model; the S is what turns a toy into a data logger.

### 2.8 Testing and debugging programs

**Definition.** **Testing** is running a program with chosen data to see whether it behaves as intended. **Debugging** is finding and removing the faults that testing reveals.

**Key facts — three kinds of error**

| Error | What happens | Example |
|---|---|---|
| **Syntax** | Program will not run at all | Missing colon, unclosed bracket |
| **Logic** | Program runs, answer is wrong | `>` used where `>=` was meant |
| **Runtime** | Program crashes part-way | Dividing by zero, converting `"abc"` with `int()` |

**Rules — choosing test data**

1. **Normal** data — an ordinary valid value (mark = 55).
2. **Boundary / extreme** data — right on the limit (mark = 0, 39, 40, 100).
3. **Erroneous / invalid** data — the program must reject it gracefully (mark = -5, mark = "seven").

**Worked example — test plan for the pass/fail grader**

| Test | Input | Expected | Type |
|---|---|---|---|
| 1 | 55 | Pass | Normal |
| 2 | 40 | Pass | Boundary |
| 3 | 39 | Fail | Boundary |
| 4 | -5 | "Invalid mark" | Erroneous |
| 5 | "abc" | "Invalid mark" | Erroneous |

**Common errors**

- Testing only values you expect to work.
- Changing three things at once, so you cannot tell which fix worked. **Change one thing, retest.**

> **🧠 Mnemonic — the three types of test data**
> **NEB — "Never Escape Boundaries"**
> N — **N**ormal · E — **E**rroneous · B — **B**oundary
> *Why it sticks:* boundaries are where programs break, and the phrase tells you never to skip them.

> **🧠 Mnemonic — the three types of error**
> **"SLR — Syntax, Logic, Runtime"**
> Syntax = won't start · Logic = wrong answer · Runtime = stops mid-way.
> *Why it sticks:* SLR is also a camera; think of the camera that (S) won't switch on, (L) takes the wrong photo, (R) dies half-way through the shoot.

---

## Unit 3 — Data

*(Syllabus §3.4, named area 3 — the **Managing Data** strand)*

### 3.1 What data is, and data vs information

**Definition.** **Data** is raw, unprocessed facts and figures. **Information** is data that has been processed, organised or given context so that it has meaning.

**Key facts**

1. `27` is data. "27 °C in Chennai at noon today" is information.
2. The pipeline is **collect → store → process → present → interpret**.
3. Cambridge expects learners to understand **the role data plays in the lives of individuals, businesses and the wider world**, and how computers use **large data sets** to model scenarios and inform decision-making.

**Worked example**

| Stage | Example |
|---|---|
| Data | 34, 31, 29, 35, 36 |
| Information | "Daily maximum temperature in Jaipur, Mon–Fri, in °C; mean 33 °C, rising at the weekend." |
| Decision | Schedule the sports meet on Wednesday, the coolest day. |

**Common errors**

- Using "data" and "information" interchangeably in an answer that specifically asks for the difference.

> **🧠 Mnemonic — data → information**
> **"Data + Context = Information"**
> Numbers alone say nothing; add *what, where, when, units* and they speak.

### 3.2 Data collection and data requirements

**Definition.** **Planning data collection** means deciding, before you gather anything, exactly what data you need, from whom, in what form, and how much.

**Confirmed Stage 7 context:** in the Managing Data strand at Stage 7, learners *"consider the role of simulations and data models for a range of purposes and consider the data requirements of those models and plan the collection of that data."*

**Rules — a data-collection plan answers five questions**

1. **What** variables? (temperature, in °C, to 1 decimal place)
2. **Who/where** from? (school weather station, roof, shaded)
3. **How often**? (every hour, 08:00–16:00)
4. **How many**? (enough to see a pattern — a week, not a day)
5. **How recorded**? (automatic logger to a spreadsheet, one row per reading)

**Key facts**

- **Primary data** you collect yourself; **secondary data** comes from someone else (a website, a published table).
- **Quantitative** data is numeric; **qualitative** data is descriptive.
- Data must be **valid** (measures what it claims), **accurate** (close to the true value) and **reliable** (repeatable).

**Worked example**

A model predicting canteen queue length needs: arrival time of each student (to the minute), service time per student (seconds), number of counters open. It does **not** need what each student ordered — that is abstracted away (§1.4).

**Common errors**

- Collecting data first and deciding what to do with it afterwards.
- Mixing units within one column (some readings in °C, some in °F).
- Too small a sample to show a pattern.

> **🧠 Mnemonic — the data-collection plan**
> **"What, Who, When, How Many, How Recorded"** — the **5 W-H questions of data**.
> *Why it sticks:* it mirrors the journalist's 5Ws you already use in English.

### 3.3 Representing data in a computer — binary

**Definition.** **Binary** is a base-2 number system using only the digits **0** and **1**. Every piece of data inside a computer is stored as binary because a circuit has only two reliable states: off (0) and on (1).

**Confirmed Stage 7 objective:** *7CS.04 — "Understand that a binary number can represent different data, such as numbers, characters, images, and sounds."*

**Key facts**

1. **1 bit** = one binary digit. **1 byte** = 8 bits.
2. Place values in an 8-bit byte: **128 · 64 · 32 · 16 · 8 · 4 · 2 · 1**. Largest 8-bit value = 255 (all ones); number of different patterns = 2⁸ = **256**.
3. The *same* pattern means different things depending on how it is interpreted — as a number, a character code, a pixel colour or a sound sample. That is the whole point of 7CS.04.
4. Text uses a **character set**: ASCII (7-bit, 128 characters) or Unicode (which covers Devanagari, Tamil, emoji and much more). In ASCII, `A` = 65, `a` = 97, `0` = 48.
5. Storage units: 1 kilobyte (kB) = 1000 bytes, 1 megabyte = 1000 kB, 1 gigabyte = 1000 MB, 1 terabyte = 1000 GB. *(Some textbooks use 1024; both conventions are in use — kB/MB/GB for powers of 1000, KiB/MiB/GiB for powers of 1024. Follow whichever your school's book uses and say which you are using.)*

**Rules — converting binary to denary**

Write the place values above the bits and add the values where the bit is 1.

**Worked example — 10110101 to denary**

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |

128 + 32 + 16 + 4 + 1 = **181**

**Worked example — 77 to binary (8 bits)**

77 − 64 = 13 → 64 ✓ · 32 too big ✗ · 16 too big ✗ · 13 − 8 = 5 → 8 ✓ · 5 − 4 = 1 → 4 ✓ · 2 ✗ · 1 − 1 = 0 → 1 ✓
= **01001101**

**Common errors**

- Writing the place values in the wrong direction. The **1** is always on the **right**.
- Dropping leading zeros when 8 bits are asked for (writing `1001101` instead of `01001101`).
- Confusing bit and byte — a lower-case **b** is a bit, an upper-case **B** is a byte, so 8 Mb ≠ 8 MB.

> **🧠 Mnemonic — the 8-bit place values**
> **"1, 2, 4, 8 — 16, 32, 64, 128"**, written **right to left**, each **double** the one before.
> Chant: *"one two four eight, sixteen thirty-two sixty-four one-twenty-eight."*
> *Why it sticks:* it is just doubling, and the rhythm of the chant fixes the direction — you start small on the right.

> **🧠 Mnemonic — what one binary pattern can be (7CS.04)**
> **"NCIS — Numbers, Characters, Images, Sounds"**
> *Why it sticks:* the same four letters as the TV series, and like the detectives, the meaning depends entirely on the context you read it in.

### 3.4 Digitising images and sound

**Definition.** **Digitising** is converting a continuous (analogue) signal into discrete binary values a computer can store.

**Confirmed Stage 7 objective:** *7CS.03 — "Describe how analogue images are digitised."*

**Key facts — images**

1. A digital image is a grid of **pixels** (picture elements). Each pixel stores a colour as a binary number.
2. **Resolution** = number of pixels (e.g. 1920 × 1080). More pixels → more detail → bigger file.
3. **Colour depth** = bits per pixel. 1 bit = 2 colours (black/white); 8 bits = 256 colours; 24 bits ("true colour") = 8 bits each for Red, Green, Blue = 16 777 216 colours.
4. **File size (bits) = width × height × colour depth.**

**Key facts — sound**

1. **Sampling** measures the amplitude of the wave at regular intervals.
2. **Sample rate** = samples per second, in hertz (CD audio = 44 100 Hz). **Bit depth** = bits per sample (CD = 16 bits).
3. Higher sample rate and bit depth → closer to the original → larger file.

**Worked example — file size of a small image**

A 100 × 200 pixel image at 24-bit colour:
100 × 200 × 24 = 480 000 bits → ÷ 8 = 60 000 bytes → ÷ 1000 = **60 kB** (uncompressed).

**Worked example — digitising a photograph, step by step (7CS.03)**

1. Light from the scene falls on the sensor, which is divided into a grid.
2. Each grid cell measures light intensity for red, green and blue — an **analogue** voltage.
3. An **analogue-to-digital converter (ADC)** turns each voltage into a binary number.
4. The numbers are stored in order, plus **metadata** (width, height, colour depth) so the file can be rebuilt.
5. Displaying reverses the process: read the numbers, light the pixels.

**Common errors**

- Confusing resolution with colour depth. Resolution is *how many* pixels; colour depth is *how many colours each* can be.
- Forgetting to divide bits by 8 to get bytes.
- Saying "more pixels means better quality" without adding "and a larger file".

> **🧠 Mnemonic — image file size**
> **"W × H × D, then ÷ 8"**
> **W**idth × **H**eight × colour **D**epth = bits; divide by 8 for bytes.

> **🧠 Mnemonic — the digitising chain**
> **"SQuASh — Sample, Quantise, Store"**
> **S**ample the wave at intervals · **Qu**antise each sample to the nearest allowed value · **St**ore as binary.
> *Why it sticks:* digitising literally *squashes* a smooth curve onto a staircase.

### 3.5 Data structures — lists and tables

**Definition.** A **data structure** organises many related values under one name. A **list** (array) holds items in order under a single name; a **table** organises data into records (rows) and fields (columns).

**Key facts**

1. List items are accessed by **index**. In Python, indexing starts at **0**: `marks[0]` is the first item.
2. A **record** is all the data about one thing (one student); a **field** is one item of data across all records (all the dates of birth).
3. A **primary key** is a field whose value is unique for every record (Student ID).

**Worked example**

```python
marks = [72, 55, 91, 40]
print(marks[2])        # 91  — third item, index 2
print(len(marks))      # 4
print(sum(marks)/len(marks))   # 64.5 — the mean
marks.append(68)       # list is now [72, 55, 91, 40, 68]
```

**Common errors**

- Off-by-one: `marks[4]` in a 4-item list is an error — the last index is 3.
- Treating a spreadsheet column heading as data. It is a **field name**.

> **🧠 Mnemonic — records and fields**
> **"Records Run across, Fields Fall down"**
> A record is a **row**; a field is a **column**.
> *Why it sticks:* R-R and F-F alliterate with the direction.

### 3.6 Spreadsheets and analysing data

**Definition.** A **spreadsheet** stores data in a grid of cells and can calculate with it using formulas and functions.

**Key facts**

1. A cell reference is **column letter + row number**: `B7`.
2. Every formula starts with `=`.
3. Core functions (formally taught by Stage 9 as 9MD.02, introduced earlier): `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `IF`.
4. **Relative** reference `B2` shifts when copied; **absolute** reference `$B$2` does not.

**Worked example**

| | A | B | C |
|---|---|---|---|
| 1 | Student | Mark | Result |
| 2 | Asha | 72 | `=IF(B2>=40,"Pass","Fail")` → Pass |
| 3 | Ravi | 35 | Fail |
| 4 | **Total** | `=SUM(B2:B3)` → 107 | |
| 5 | **Highest** | `=MAX(B2:B3)` → 72 | |
| 6 | **Count** | `=COUNT(B2:B3)` → 2 | |

**Common errors**

- Forgetting the `=`, so the cell shows the text of the formula.
- Including the heading row in a range: `=AVERAGE(B1:B3)` fails or misreads.
- Copying a formula down without `$` where the divisor should stay fixed.

> **🧠 Mnemonic — the five core spreadsheet functions**
> **"SAM Can Count MAX"** → **S**UM · **A**VERAGE · **M**IN · **C**OUNT · **MAX**
> *Why it sticks:* SAM is a person; picture him counting to the maximum.

### 3.7 Modelling and simulation

**Definition.** A **model** is a simplified computer representation of a real system. A **simulation** runs that model to predict what would happen in the real world.

**Confirmed Stage 7 objectives:** *7MD.01 — "Know that there are many systems that can be used to model real-life scenarios, such as simulators."* And *7MD.07 — "Know that data is used to model scenarios within a range of industries, including health, manufacture and retail."*

**Key facts**

1. Simulations are used when the real thing would be **too dangerous, too expensive, too slow, too fast, or impossible** to try.
2. Examples: flight simulators, crash tests, weather forecasting, epidemic spread, factory production lines, retail stock forecasting, hospital bed planning.
3. Every model is an **abstraction** — it is only as good as its assumptions and its data.
4. A model needs: **input variables**, **rules/relationships**, and **output predictions**.

**Worked example — a canteen queue model**

| Input variables | Rule | Output |
|---|---|---|
| Students arriving per minute = 12 | Queue grows by (arrivals − served) each minute | Predicted queue length at 13:05 |
| Students served per minute = 9 | | Grows by 3 per minute → after 5 min, queue = 15 |

Change one input (open a second counter → served = 18) and the model predicts the queue *shrinks*. That is the decision the model informs.

**Common errors**

- Trusting a simulation's output as fact. Change the assumptions and the answer changes.
- Forgetting that a model needs **real data** to be calibrated (7MD.07).

> **🧠 Mnemonic — why we simulate**
> **"DECSI — Dangerous, Expensive, Costly-in-time, Slow/fast, Impossible"** — simplify to the five-finger check:
> **"Too dangerous · too dear · too slow · too fast · can't be done at all."**
> *Why it sticks:* count them on one hand before you argue for a simulation.

---

## Unit 4 — Hardware and software

*(Syllabus §3.4, named area 4 — the **Computer Systems** strand)*

### 4.1 What a computer system is

**Definition.** A **computer system** is the combination of **hardware** (the physical parts) and **software** (the programs) working together to input, process, store and output data.

**Key facts**

1. The universal model: **Input → Process → Output**, with **Storage** available at every stage.
2. **Hardware** you can drop on your foot; **software** you cannot.
3. Every digital device — phone, washing machine, car ECU, smartwatch — fits this model.

**Worked example — the same model in three devices**

| Device | Input | Process | Storage | Output |
|---|---|---|---|---|
| Smartphone | Touchscreen, mic | CPU runs the app | Flash memory | Screen, speaker |
| Washing machine | Dial, water sensor | Microcontroller follows the cycle | Program memory | Motor, valve, buzzer |
| ATM | Card reader, keypad | Verifies PIN over network | Bank database | Screen, cash, receipt |

**Common errors**

- Calling an app "hardware" or a hard disk "software".
- Forgetting storage in the IPO diagram.

> **🧠 Mnemonic — the computer system model**
> **IPOS — "In, Process, Out, Store"**
> *Why it sticks:* four letters, four boxes, drawn left to right with storage underneath.

### 4.2 Input, output and storage devices

**Definition.** An **input device** sends data into the system; an **output device** presents data from it; a **storage device** keeps data when it is not being processed.

**Key facts**

| Category | Examples |
|---|---|
| Input | Keyboard, mouse, touchscreen, microphone, camera, scanner, barcode reader, sensors (temperature, light, motion, pressure) |
| Output | Monitor, printer, speaker, projector, actuator, motor, LED |
| Both | Touchscreen (in *and* out), headset, network card |
| Storage — primary | RAM (volatile — lost on power off), ROM (non-volatile, holds start-up instructions) |
| Storage — secondary | SSD, hard disk (HDD), USB flash drive, SD card, optical disc |
| Storage — off-site | Cloud storage (see §5.6) |

**Rules**

1. **RAM is volatile**: contents disappear when power is removed. **ROM and secondary storage are non-volatile.**
2. Faster storage is smaller and dearer. The hierarchy, fastest first: registers → cache → RAM → SSD → HDD → optical/tape.

**Worked example — where a document lives while you type**

Keystrokes (input) → held in **RAM** while you edit → you press Save → written to **SSD** (secondary storage) → power cut → RAM contents lost, saved file survives.

**Common errors**

- Calling RAM "memory" and secondary storage "storage" as though RAM is not storage. Both are storage; RAM is *primary* and volatile.
- Listing a printer as an input device because you "put paper in".

> **🧠 Mnemonic — volatile vs non-volatile**
> **"RAM Runs Away when the power goes; ROM Remains."**
> *Why it sticks:* the alliteration carries the fact.

### 4.3 The CPU and how a program is executed

**Definition.** The **CPU (central processing unit)** is the component that fetches, decodes and executes program instructions.

**Key facts**

1. The **fetch–decode–execute cycle** repeats billions of times a second.
   - **Fetch** the next instruction from memory.
   - **Decode** it — work out what operation is wanted.
   - **Execute** it — carry it out; store the result.
2. **Clock speed** in GHz = cycles per second. 3 GHz = 3 000 000 000 cycles per second.
3. More **cores** = more instruction streams at once. A quad-core can genuinely do four things simultaneously.
4. **Cache** is a small amount of very fast memory inside the CPU holding recently used data.

**Worked example — comparing two processors**

| | CPU A | CPU B |
|---|---|---|
| Clock speed | 3.6 GHz | 2.4 GHz |
| Cores | 2 | 8 |

CPU A is faster for a single task that cannot be split. CPU B is far better for editing video, running a server, or anything that divides into parallel work. **"Faster" depends on the job.**

**Common errors**

- Assuming higher GHz always means a faster computer.
- Confusing cache (inside the CPU) with RAM (outside it).

> **🧠 Mnemonic — the CPU cycle**
> **"FDE — Fetch, Decode, Execute"** → *"Fetch Dinner, Eat"*
> *Why it sticks:* you fetch the food, work out what it is, then eat it — and then you do it all over again.

### 4.4 System software and application software

**Definition.** **System software** manages the computer itself; **application software** does a job for the user.

**Key facts**

| System software | Application software |
|---|---|
| Operating system (Windows, macOS, Linux, Android, iOS) | Word processor, spreadsheet, browser |
| Device drivers | Games, media players |
| Utilities (antivirus, backup, disk clean-up, compression) | Photo editors, messaging apps |
| Firmware / BIOS | Programming environments |

**Rules — five jobs of an operating system**

1. Manage **memory**
2. Manage **processes** (which program gets the CPU, and when)
3. Manage **files** (folders, saving, permissions)
4. Manage **devices** (via drivers)
5. Provide a **user interface** (GUI or command line)

**Worked example**

You double-click a photo. The **OS** finds the file, loads it into RAM, starts the **application** (photo viewer), and the **driver** sends the image to the screen. Three layers of software for one click.

**Common errors**

- Calling antivirus an application. It is a **utility** — system software.
- Thinking the OS *is* the computer. It is one (large) program among many.

> **🧠 Mnemonic — the five OS jobs**
> **"My Preferred Friends Dance Under lights"**
> M — **M**emory management
> P — **P**rocess management
> F — **F**ile management
> D — **D**evice management
> U — **U**ser interface
> *Why it sticks:* a vivid, silly image, and the initials M-P-F-D-U map straight onto the list.

### 4.5 Evaluating the design of digital devices and systems

**Definition.** **Evaluating a design** means judging how well a device or system meets the needs of its users and its purpose, and saying what could be improved.

**Confirmed Stage 7 objective:** *7CS.01 — "Evaluate the design of digital devices and systems."*

**Rules — evaluate against criteria, not opinion**

1. **Purpose** — does it do the job it exists for?
2. **Users** — is it usable by everyone who needs it, including people with disabilities (**accessibility**)?
3. **Performance** — fast enough? Battery long enough? Storage sufficient?
4. **Cost** — purchase, running, repair.
5. **Reliability and safety**.
6. **Environmental impact** — power use, repairability, e-waste.

**Worked example — evaluating a school library self-issue kiosk**

| Criterion | Judgement |
|---|---|
| Purpose | ✓ Issues and returns books without staff |
| Users | ✗ Screen fixed at adult height — a Class 6 learner and a wheelchair user cannot reach. **Improvement:** adjustable or lower screen. |
| Performance | ✓ Scans in under 2 seconds |
| Cost | ✗ Needs a paid support contract |
| Reliability | ✗ Fails when the network drops. **Improvement:** offline queue that syncs later. |
| Environment | ✓ Sleeps after 5 minutes |

**Conclusion:** fit for purpose but not for all users; two specific improvements identified. *An evaluation that ends without an improvement is not an evaluation.*

**Common errors**

- Writing "it is good" with no criterion attached.
- Listing features instead of judging them.
- Forgetting accessibility.

> **🧠 Mnemonic — evaluation criteria for a digital device**
> **"PUPCRE — Purpose, Users, Performance, Cost, Reliability, Environment"** — say it "pup-cree".
> *Why it sticks:* picture a puppy inspecting the device with a clipboard, checking six boxes.

### 4.6 Automation, robotics and artificial intelligence

**Definition.** **Automation** is using machines or software to carry out a task with little or no human intervention. A **robot** is a programmable machine that senses and acts on the physical world. **Artificial intelligence (AI)** is computer systems that identify patterns in data to produce outcomes traditionally associated with human intelligence.

**Confirmed Stage 7 objective (published Cambridge example):** *"Explain the use of automation in at least two industries, such as health, manufacture or advertising."*

**Key facts — automation in three industries**

| Industry | Automation | Benefit | Risk / cost |
|---|---|---|---|
| **Health** | Robotic surgery assistants; automated pathology analysis; appointment and prescription systems | Greater precision, faster diagnosis, fewer clerical errors | High cost; needs training; over-reliance on the machine's reading |
| **Manufacture** | Assembly-line robots welding and painting; automated quality inspection by camera | Works 24/7, consistent quality, safer for dangerous tasks | Job displacement; large set-up cost; breakdown halts the line |
| **Advertising / retail** | Automated ad targeting from browsing data; automated stock reordering | Ads reach relevant people; shelves rarely empty | Privacy concerns; filter bubbles; wrong prediction wastes stock |

**Rules — where automation is chosen**

The classic four **D**s: tasks that are **Dull**, **Dirty**, **Dangerous** or **Difficult** (needing superhuman precision or speed).

**Worked example — should a school automate attendance?**

*For:* saves 5 minutes per lesson × 8 lessons × 200 days = ~130 hours a year; instant absence alerts to parents.
*Against:* cost of card readers; a learner who forgets a card is marked absent; storing biometric data on children raises serious privacy and consent questions.
*Judgement:* automate the *recording* with cards, keep a teacher check for exceptions — automation supporting a human, not replacing one.

**Common errors**

- Saying "robots take jobs" without noting that automation also creates jobs (maintenance, programming, data analysis) and changes others.
- Confusing automation (following fixed rules) with AI (learning patterns from data). A washing-machine cycle is automated; it is not intelligent.

> **🧠 Mnemonic — when to automate**
> **The four Ds — "Dull, Dirty, Dangerous, Difficult"**
> *Why it sticks:* four D's, one hand; if a task is none of these, a human is probably better at it.

> **🧠 Mnemonic — automation trade-off**
> **"Faster, Cheaper, Safer — but Jobs, Cost, Trust"**
> Three benefits, three costs. Any evaluation answer needs both halves.

---

## Unit 5 — Networks

*(Syllabus §3.4, named area 5 — the **Networks and Digital Communication** strand)*

### 5.1 What a network is

**Definition.** A **network** is two or more digital devices connected so that they can communicate and share data and resources.

**Key facts**

1. **LAN (Local Area Network)** — one site: a school, an office, a home. Usually owned by the organisation.
2. **WAN (Wide Area Network)** — geographically spread, usually using third-party infrastructure. **The internet is the largest WAN.**
3. **PAN (Personal Area Network)** — a few metres: Bluetooth earbuds to a phone.
4. Benefits of networking: share files, share printers, central backup, communication, central software updates, shared internet connection.
5. Drawbacks: cost of equipment, security risk (malware spreads), a server failure affects everyone, needs management.

**Worked example**

A school with 30 computers in one lab, a shared printer and a file server is a **LAN**. When it connects to the government exam portal, that traffic crosses a **WAN** (the internet).

**Common errors**

- Saying "the internet is a LAN".
- Thinking that a network requires cables. Wireless networks are networks.

> **🧠 Mnemonic — network sizes**
> **"Personal · Local · Wide"** — **P → L → W**, smallest to largest: a room, a building, a world.
> *Why it sticks:* three letters, three scales, always in that order.

> **🧠 Mnemonic — benefits of a network**
> **"SCoRe — Share, Communicate, Repair-centrally"**
> **S**hare files and hardware · **C**ommunicate · **R**epair, back up and update centrally.

### 5.2 Network hardware

**Definition.** **Network hardware** is the physical equipment that connects devices and moves data between them.

**Key facts**

| Device | Job |
|---|---|
| **NIC** (network interface card) | Lets a device connect; holds the MAC address |
| **Switch** | Connects devices within a LAN and sends data only to the intended recipient |
| **Router** | Connects *different* networks and directs data between them; the box that joins your LAN to the internet |
| **Wireless access point (WAP)** | Provides Wi-Fi coverage |
| **Modem** | Converts signals between the network and the telephone/cable line |
| **Server** | A computer that provides a service (files, web pages, email) to clients |
| **Cable / fibre** | Ethernet copper cable, or fibre-optic carrying light |

**Rules**

1. A **switch** works *within* one network; a **router** works *between* networks. That is the single most-tested distinction.
2. Every NIC has a permanent, unique **MAC address** (hardware address). An **IP address** is assigned by the network and can change.

**Worked example — the path of a web request in a school**

Laptop (NIC) → Wi-Fi to **WAP** → **switch** → **router** → ISP → internet → web **server** → and all the way back.

**Common errors**

- Using "router" for everything. The home "router" box is usually a router + switch + WAP + modem in one case.
- Confusing MAC (fixed, hardware) with IP (assigned, logical).

> **🧠 Mnemonic — switch vs router**
> **"Switch Stays inside · Router Reaches out"**
> *Why it sticks:* S-S and R-R alliterate with the answer.

### 5.3 IP addresses and URLs

**Definition.** An **IP address** is a numerical label identifying a device on a network. A **URL (Uniform Resource Locator)** is the human-readable location identifier for a resource on the internet.

**Confirmed Stage 7 objective:** *7DC.01 — "Explain the use of IP addresses and URLs."*

**Key facts**

1. **IPv4** addresses are four numbers 0–255 separated by dots: `192.168.1.15`. That gives about 4.3 billion addresses — not enough, which is why **IPv6** (eight groups of four hex digits) exists.
2. A URL has named parts:

```
https://www.cambridgeinternational.org/lowersecondary/computing?stage=7
└─┬──┘  └──────────┬───────────────┘└──────┬──────────────┘└───┬────┘
protocol         domain name             path              query
```

3. **DNS (Domain Name System)** translates the domain name into the IP address. It is "the internet's phone book".
4. The top-level domain (TLD) is the last part of the domain: `.org`, `.com`, `.edu`, `.gov`, `.in` (country code for India), `.ac.in` (Indian academic).
5. `https` (with the **s**) means the connection is **encrypted**. Never enter a password on a plain `http` page.

**Worked example — what happens when you type a URL**

1. You type `www.ncert.nic.in`.
2. The browser asks a **DNS server** for the matching IP address.
3. DNS replies with an IP address.
4. The browser sends a request to that IP address.
5. The web server returns the page, which the browser renders.

**Worked example — reading a URL for safety**

`https://www.mybank.in.secure-login24.com/account` — the real domain is the part **immediately before the first single slash**: `secure-login24.com`, **not** `mybank.in`. This is a phishing URL. *(Cambridge formalises this at Stage 8 as 8SW.03 — assessing site security by reading the URL — but the habit starts now.)*

**Common errors**

- Reading a URL left to right and stopping at the first familiar-looking word.
- Thinking a padlock icon guarantees a site is honest. It guarantees only that the connection is **encrypted**, not that the owner is trustworthy.
- Writing an IP octet greater than 255.

> **🧠 Mnemonic — the parts of a URL**
> **"Please Do Provide Queries"** → **P**rotocol · **D**omain · **P**ath · **Q**uery
> *Why it sticks:* left to right, exactly the order you read the address bar.

> **🧠 Mnemonic — DNS**
> **"Domain Name → Server finds the Number"**
> DNS is the **phone book**: you know the name, it gives you the number.

### 5.4 The internet and the World Wide Web

**Definition.** The **internet** is the global network of interconnected networks (the infrastructure). The **World Wide Web** is one *service* that runs on it — the collection of linked web pages accessed by browsers.

**Key facts**

1. The internet also carries email, video calls, streaming, online gaming and IoT traffic. The Web is not the whole internet.
2. A **web browser** requests, interprets and displays web pages. A **search engine** is a website that indexes other websites.
3. **ISP (Internet Service Provider)** — the company that connects a home or school to the internet.

**Worked example**

Sending a WhatsApp message uses the **internet** but not the **Web**. Reading a Wikipedia article uses both.

**Common errors**

- Using "internet" and "web" as synonyms in an answer that asks for the difference.
- Calling a search engine a browser.

> **🧠 Mnemonic — internet vs web**
> **"The internet is the Roads; the Web is the Shops."**
> Roads carry everything — vans, buses, cyclists. Shops are just one thing on the roads.

### 5.5 Data transmission — packets

**Definition.** **Packet switching** is the method by which data is broken into small pieces called **packets**, sent independently across the network, and reassembled at the destination.

**Key facts**

1. A packet carries a **header** (source IP, destination IP, packet number, total packets), the **payload** (the data itself) and a **trailer** (error-checking data).
2. Packets from one message may take **different routes** and arrive **out of order**; the packet numbers let the receiver reassemble them correctly.
3. If a packet is lost or corrupted, only that packet is resent — not the whole file.
4. **Bandwidth** is how much data can travel per second (Mbps). **Latency** is the delay before the first data arrives (ms).

**Worked example — the removal-van analogy**

Moving house, you do not send one enormous van. You send twenty numbered boxes by whatever roads are clear. Box 7 may arrive before box 3. The label on each box (the header) tells you where it goes and in what order to unpack. If box 12 is dropped, you ask for box 12 again — not the whole house.

**Common errors**

- Assuming packets arrive in order.
- Confusing bandwidth with speed of light travel — a high-bandwidth satellite link can still have high latency.

> **🧠 Mnemonic — what is in a packet**
> **"HPT — Header, Payload, Trailer"** → *"Head, Parcel, Tail"*
> Head says where it's going · Parcel is the stuff · Tail checks nothing broke.

### 5.6 Wired and wireless connections, and the cloud

**Definition.** A **wired** connection carries data along a physical cable; a **wireless** connection carries it as radio waves. **Cloud storage** keeps files on remote servers accessed over the internet rather than on the local device.

**Key facts**

| | Wired (Ethernet / fibre) | Wireless (Wi-Fi / mobile) |
|---|---|---|
| Speed | Generally higher and steadier | Varies with distance and interference |
| Security | Harder to intercept — needs physical access | Signal travels through walls; must be encrypted |
| Mobility | None | Full |
| Cost/installation | Cabling work needed | Cheap to add devices |
| Reliability | High | Affected by walls, weather, congestion |

**Cloud storage** *(links to Digital Literacy 7TC.03 — "files can be stored remotely on other computers, networks or in the cloud")*

- **Advantages:** access from any device anywhere; automatic backup; easy sharing and collaboration; no local disk needed.
- **Disadvantages:** needs an internet connection; ongoing subscription cost; data held by a third party in another country; security depends on the provider *and* your password.

**Worked example — choosing for a school**

Computer lab machines that never move → **wired** (fast, secure, reliable). Tablets used around the campus → **wireless**. Learners' project work that must be reachable from home → **cloud**, with the school's own backup as well.

**Common errors**

- Assuming the cloud means "no server". Your file is on *someone else's* computer.
- Assuming wireless is always slower — modern Wi-Fi can exceed older wired standards. Judge by the specification, not the medium.

> **🧠 Mnemonic — wired vs wireless trade-off**
> **"Wires win on Speed and Safety; Wireless wins on Walking about."**
> *Why it sticks:* three W's, and the trade-off is exactly mobility against speed and security.

### 5.7 Network security basics

**Definition.** **Network security** is the set of measures protecting a network and its data from unauthorised access, damage or misuse.

**Key facts — threats**

| Threat | What it does |
|---|---|
| **Malware** (virus, worm, trojan, ransomware, spyware) | Damages, steals or locks data |
| **Phishing** | Fake message tricks the user into revealing credentials |
| **Hacking / unauthorised access** | Someone gets in without permission |
| **Data interception** | Traffic is read in transit — the reason for encryption |

**Key facts — protections**

1. **Strong, unique passwords** and **two-factor authentication (2FA)**.
2. **Encryption** — scrambling data so that only the holder of the key can read it. `https` does this for web traffic.
3. **Firewall** — filters traffic entering and leaving the network.
4. **Antivirus / anti-malware**, kept updated.
5. **Software updates and patches** — most successful attacks exploit known, already-fixed holes.
6. **Access permissions** — each user sees only what they need. *(Formalised at Stage 8 as 8SW.01.)*
7. **Backups** — the only real defence against ransomware.

**Rules — a strong password**

Long (12+ characters), mixed character types, not a dictionary word, not reused across sites, not personal information. A passphrase of four unrelated words is both strong and memorable.

**Worked example**

`Ravi2013` — weak: a name plus a probable birth year, 8 characters, guessable from social media.
`purple-rickshaw-42-monsoon` — strong: 26 characters, four unrelated ideas, mixed types, no personal fact.

**Common errors**

- Believing a firewall stops viruses. A firewall filters **traffic**; antivirus handles **files**. You need both.
- Reusing one strong password everywhere — one breach then unlocks everything.

> **🧠 Mnemonic — the layers of network defence**
> **"PEFAB — Passwords, Encryption, Firewall, Antivirus, Backups"**
> *Why it sticks:* say it "pe-fab"; five layers, and backups deliberately last because they are what saves you when the other four fail.

> **🧠 Mnemonic — a strong password**
> **"Long, Unique, Random"** → **LUR**
> Long beats complicated · Unique per site · Random beats meaningful.

---

## Unit 6 — Responsible online behaviour

*(Syllabus §3.4, named Stage 7 emphasis)*

### 6.1 Personal responsibility online

**Definition.** **Responsible online behaviour** means acting online in a way that protects your own safety and wellbeing and respects the rights, feelings and property of others.

**Key facts**

1. Cambridge states the principle directly in the Digital Literacy framework at Stage 7 (*7SW.02*): learners **"understand that they have personal responsibility for their digital activity, safety and wellbeing"** — and it is repeated at Stage 8 and Stage 9, which tells you how central it is.
2. The test that works at any age: *would I say this, to this person, in this tone, standing in front of them and in front of my teacher?*
3. Anonymity is not real. Posts can be traced; screenshots outlive deletion.

**Worked example**

A group chat starts mocking a classmate's project. Responsible options, best first: (1) say clearly that it isn't fair and change the subject; (2) leave the chat and tell a trusted adult; (3) screenshot as evidence if it continues. Silent agreement is a choice too — the audience is what makes online cruelty work.

**Common errors**

- Believing "I only forwarded it" is neutral. Forwarding is publishing.
- Believing deleting removes something. It removes *your copy*.

> **🧠 Mnemonic — the online conduct test**
> **THINK before you post**
> T — is it **T**rue?
> H — is it **H**elpful?
> I — is it **I**nspiring or necessary?
> N — is it **N**ecessary?
> K — is it **K**ind?
> *Why it sticks:* the standard, widely taught test — you will meet it again elsewhere, which is exactly why to learn this version.

### 6.2 Digital footprint

**Definition.** Your **digital footprint** is the total record of your online activity — everything you post, plus everything collected about you.

**Key facts** *(Digital Literacy 7SW.03)*

1. **Active footprint**: what you deliberately post — messages, photos, comments, reviews.
2. **Passive footprint**: what is collected without you doing anything — pages visited, location, time spent, device details, search history.
3. The footprint has **positive and negative consequences**. A thoughtful public project, a coding portfolio or a well-run club account help you later. An angry post at 14 can be found at 24.
4. Universities and employers do search names.

**Worked example — auditing your own footprint**

1. Search your own name in a private browser window.
2. List what you find and who posted it.
3. For each item ask: *would I be content for a future teacher, coach or employer to read this?*
4. Remove or restrict what fails; deliberately add something you are proud of.

**Common errors**

- Thinking a private account has no footprint. The platform still records everything, and screenshots leave the account.

> **🧠 Mnemonic — the two footprints**
> **"Active = you Add it · Passive = they Pick it up"**
> *Why it sticks:* A for add, P for pick up.

### 6.3 Online conduct: antagonism, trolling and cyberbullying

**Definition.** **Trolling** is posting deliberately provocative content to antagonise others and cause an emotional reaction. **Cyberbullying** is repeated, deliberate harm to a person using digital means.

**Key facts** *(Digital Literacy 7SW.01)*

1. Cambridge's wording is precise: learners should **"know some people purposefully antagonise other online users and understand the risks of engaging with that behaviour."** The provocation is *deliberate* — it is bait.
2. Engaging rewards the troll with the reaction they wanted, escalates the exchange, and can leave *you* with a record of aggressive posts.
3. Response order: **do not reply → screenshot → block → report → tell a trusted adult.**
4. Cyberbullying differs from an argument by being **repeated**, **targeted** and **intended to harm**.

**Worked example**

Someone repeatedly posts insulting replies under your football video. You reply once angrily; they screenshot *your* reply and post it. Now the record shows you being aggressive. The correct sequence was: screenshot theirs, block, report to the platform, tell an adult, post nothing.

**Common errors**

- "Defending yourself" by matching the tone. It changes who looks responsible.
- Deleting the evidence before reporting.

> **🧠 Mnemonic — responding to trolls and cyberbullying**
> **"SBRT — Screenshot, Block, Report, Tell"** → *"Stop, Block, Report, Talk"*
> *Why it sticks:* four verbs, in the order that protects both your safety and your record. And the first rule under it: **do not feed the troll.**

### 6.4 Plagiarism, citation and fair use

**Definition.** **Plagiarism** is presenting someone else's work, words or ideas as your own. **Citation** is stating where information came from. **Fair use** is limited use of copyrighted material for purposes such as study, quotation or review.

**Key facts** *(Digital Literacy 7DW.03)*

1. Copying and pasting *with* the source named is a **quotation**; *without* it, plagiarism.
2. Images, music, video and code are all copyrighted, not just text.
3. **Creative Commons** licences give permission in advance, with conditions — most commonly "credit the author" (BY), "non-commercial" (NC), "share alike" (SA).
4. Public availability is not permission. "It was on the internet" is not a defence.

**Worked example — the same fact, three ways**

| Version | Verdict |
|---|---|
| "The internet is the largest wide area network." (copied, no source) | ✗ Plagiarism |
| "The internet is the largest wide area network" (Cambridge Lower Secondary Computing framework). | ✓ Quotation with citation |
| Networks are classified by size, and the internet is the biggest example of the widest class (Cambridge, 2021). | ✓ Paraphrase with citation — usually the best answer |

**Common errors**

- Paraphrasing but not citing. Changing the words does not change whose idea it is.
- Citing only the search engine ("Source: Google"). Cite the **page**, not the route you took to it.

> **🧠 Mnemonic — before you use someone else's work**
> **"CAP it — Credit, Ask, Paraphrase"**
> **C**redit the author every time · **A**sk (or check the licence) if you will publish it · **P**araphrase rather than copy where you can.

### 6.5 Balance, wellbeing and screen time

**Definition.** **Digital wellbeing** is managing technology use so that it supports, rather than damages, physical and emotional health.

**Key facts**

1. Cambridge asks learners to *"consider how to balance their use of digital devices with other, equally beneficial, activities"*.
2. Physical effects of long unbroken use: eye strain, headaches, neck and wrist pain, disturbed sleep from evening screen light.
3. **Resilience** is defined in the Cambridge glossary as *"the ability to recognise and respond to online risks without avoiding the online world altogether."* The goal is not fear; it is competence.
4. Practical habits: scheduled breaks, devices out of the bedroom at night, notifications off while studying, one screen-free activity a day.

**Worked example — the 20-20-20 rule for eye strain**

Every **20 minutes**, look at something **20 feet** (about 6 metres) away for **20 seconds**. Set it as a repeating timer while doing homework.

**Common errors**

- Treating "screen time" as one thing. Writing code, video-calling grandparents and scrolling a feed are not equivalent activities.
- Assuming tiredness is unrelated to a phone by the pillow.

> **🧠 Mnemonic — eye-strain breaks**
> **"20–20–20"** — every 20 minutes, 20 feet away, for 20 seconds.
> *Why it sticks:* one number, repeated three times, three different units.

### 6.6 Judging information found online

**Definition.** **Evaluating a source** is judging whether information is accurate, current and trustworthy before using or sharing it.

**Key facts**

1. Check: **who** wrote it, **why**, **when**, and **what evidence** is given.
2. Cross-check against **at least two independent** sources. Two sites copying the same press release are one source, not two.
3. Domain hints: `.gov.in`, `.nic.in` and `.ac.in` are official/academic in India; `.com` may be anything. A hint is not proof.
4. Emotional, urgent language ("SHARE BEFORE IT'S DELETED") is a reliable warning sign.
5. AI-generated text and images can be fluent and wrong. Verify claims, don't judge by polish.

**Worked example — the CRAAP check applied**

Claim: "Drinking hot water cures viral fever."

| Test | Finding |
|---|---|
| **C**urrency | Undated post |
| **R**elevance | Health claim, but on a lifestyle blog |
| **A**uthority | No named author, no qualification |
| **A**ccuracy | No study cited; contradicted by ICMR and WHO guidance |
| **P**urpose | Page sells a "wellness" product — commercial motive |

**Verdict: do not use, do not forward.**

**Common errors**

- Treating the first search result as the most reliable. Ranking reflects popularity and optimisation, not truth.
- Sharing "just in case it's true". Forwarding unverified health or safety claims causes real harm.

> **🧠 Mnemonic — evaluating a source**
> **CRAAP — Currency, Relevance, Authority, Accuracy, Purpose**
> *Why it sticks:* it is the standard librarians' test, taught worldwide, and the acronym is memorable precisely because it is rude — that is the point.

---

## § Quick-reference card

| Fact | Value |
|---|---|
| Computing strands | Computational Thinking · Programming · Managing Data · Networks & Digital Communication · Computer Systems |
| Pillars of computational thinking | Decomposition · Pattern recognition · Abstraction · Algorithm design |
| Flowchart shapes | Rounded = start/stop · Rectangle = process · Parallelogram = input/output · Diamond = decision |
| Three constructs | Sequence · Selection · Iteration |
| Core data types | Integer · Real/float · String · Boolean |
| 8-bit place values | 128 64 32 16 8 4 2 1 |
| 1 byte | 8 bits · max value 255 · 256 patterns |
| Image file size | width × height × colour depth (bits) ÷ 8 = bytes |
| CPU cycle | Fetch → Decode → Execute |
| Volatile memory | RAM (lost on power off); ROM and secondary storage are non-volatile |
| Switch vs router | Switch = within one network; router = between networks |
| IPv4 format | Four numbers 0–255, dot-separated |
| Packet parts | Header · Payload · Trailer |
| Test data types | Normal · Boundary · Erroneous |
| Error types | Syntax · Logic · Runtime |
| Source test | CRAAP — Currency, Relevance, Authority, Accuracy, Purpose |
| Assessment at Stage 7 | School-based only — no Progression Test or Checkpoint for Computing |

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | The five Computing strands | Ciphers Protect Modern Digital Computers | Computational Thinking · Programming · Managing Data · Digital Communication (Networks) · Computer Systems |
| 2 | Escalating command verbs across stages | Every Day Everyone Judges | Explain → Describe → Evaluate → Judge |
| 3 | Four pillars of computational thinking | DPAA — Dogs Park At Airports | Decomposition · Pattern recognition · Abstraction · Algorithm design |
| 4 | When to stop decomposing | Small enough to Solve, Simple enough to Say | Stop when you can say it in one sentence and see how to do it |
| 5 | Turtle-graphics polygon angle | Three-Sixty Over Sides | turn angle = 360 ÷ number of sides |
| 6 | What abstraction keeps | KEEP — Kill Everything Except Purpose | Retain only detail that serves the purpose |
| 7 | Flowchart shapes | Rounded Rectangles Prompt Decisions | Rounded=terminator · Rectangle=process · Parallelogram=input/output · Diamond=decision |
| 8 | The four flowchart skills (7CT.01) | FUEC — "fuel-C" | Follow · Understand · Edit · Correct |
| 9 | Qualities of good pseudocode | SCraPE | Short · Clear · Precise · Ends (start and end) shown |
| 10 | Choosing a loop type | Know the Number → FOR; While it's true → WHILE; Once at least → REPEAT | Count-controlled vs pre-condition vs post-condition |
| 11 | How to dry-run an algorithm | Be a Very Slow Computer | Begin at top · Value of each variable written · Step line by line · Change nothing extra |
| 12 | Block-to-text syntax traps | CIQE — "kick-ee" | Colons · Indents · Quotes · Equals (`=` vs `==`) |
| 13 | The three programming constructs | SSI — Steps, Switches, Spins | Sequence · Selection · Iteration |
| 14 | Ordering an if/elif chain | Top marks go on top | Put the hardest condition first, descend from there |
| 15 | Python `range()` behaviour | Starts at zero, stops just before | `range(5)` → 0-4; `range(1,6)` → 1-5 |
| 16 | The four core data types | I Really Should Behave | Integer · Real/float · String · Boolean |
| 17 | Order of operations | BODMAS | Brackets · Orders · Division · Multiplication · Addition · Subtraction |
| 18 | Integer division vs modulo | Slash-slash gives the Share, Percent gives the Pieces left | `17//5 = 3` · `17%5 = 2` |
| 19 | Physical computing cycle | IPO + S — In, Process, Out, Store | Sensor input → decision → actuator output → log the reading |
| 20 | The three types of test data | NEB — Never Escape Boundaries | Normal · Erroneous · Boundary |
| 21 | The three types of error | SLR | Syntax (won't start) · Logic (wrong answer) · Runtime (stops mid-way) |
| 22 | Data becomes information | Data + Context = Information | Add what, where, when and units |
| 23 | Planning data collection | What, Who, When, How Many, How Recorded | The five questions a collection plan must answer |
| 24 | 8-bit place values | 1, 2, 4, 8 — 16, 32, 64, 128 (right to left) | Each double the last; the 1 is always rightmost |
| 25 | What one binary pattern can represent (7CS.04) | NCIS | Numbers · Characters · Images · Sounds |
| 26 | Image file size | W × H × D, then ÷ 8 | Width × Height × colour Depth = bits; ÷8 = bytes |
| 27 | The digitising chain | SQuASh — Sample, Quantise, Store | Sample the wave · Quantise each sample · Store as binary |
| 28 | Records vs fields | Records Run across, Fields Fall down | Record = row · Field = column |
| 29 | Core spreadsheet functions | SAM Can Count MAX | SUM · AVERAGE · MIN · COUNT · MAX |
| 30 | Why we simulate | Too dangerous · too dear · too slow · too fast · can't be done | The five-finger case for a simulation |
| 31 | Computer system model | IPOS — In, Process, Out, Store | The universal hardware model |
| 32 | Volatile vs non-volatile memory | RAM Runs Away, ROM Remains | RAM loses contents on power off; ROM does not |
| 33 | The CPU cycle | FDE — Fetch Dinner, Eat | Fetch · Decode · Execute, repeating |
| 34 | The five jobs of an OS | My Preferred Friends Dance Under lights | Memory · Process · File · Device management · User interface |
| 35 | Evaluating a digital device (7CS.01) | PUPCRE — "pup-cree" | Purpose · Users · Performance · Cost · Reliability · Environment |
| 36 | When to automate | The four Ds | Dull · Dirty · Dangerous · Difficult |
| 37 | Automation trade-off | Faster, Cheaper, Safer — but Jobs, Cost, Trust | Three benefits and three costs; give both halves |
| 38 | Network sizes | Personal · Local · Wide | PAN → LAN → WAN, smallest to largest |
| 39 | Benefits of a network | SCoRe | Share · Communicate · Repair/back up centrally |
| 40 | Switch vs router | Switch Stays inside · Router Reaches out | Switch works within a LAN; router joins networks |
| 41 | Parts of a URL | Please Do Provide Queries | Protocol · Domain · Path · Query |
| 42 | What DNS does | Domain Name → Server finds the Number | The internet's phone book |
| 43 | Internet vs Web | The internet is the Roads; the Web is the Shops | Infrastructure vs one service running on it |
| 44 | Parts of a packet | HPT — Head, Parcel, Tail | Header · Payload · Trailer |
| 45 | Wired vs wireless | Wires win on Speed and Safety; Wireless wins on Walking about | The mobility-vs-performance trade-off |
| 46 | Layers of network defence | PEFAB | Passwords · Encryption · Firewall · Antivirus · Backups |
| 47 | A strong password | LUR — Long, Unique, Random | Length beats complexity; never reuse |
| 48 | The online conduct test | THINK | True · Helpful · Inspiring · Necessary · Kind |
| 49 | The two digital footprints | Active = you Add it · Passive = they Pick it up | Deliberate posts vs collected data |
| 50 | Responding to trolling | SBRT — Stop, Block, Report, Talk | Screenshot · Block · Report · Tell an adult. Do not feed the troll |
| 51 | Using others' work | CAP it | Credit · Ask (check the licence) · Paraphrase |
| 52 | Eye-strain breaks | 20–20–20 | Every 20 minutes, 20 feet away, 20 seconds |
| 53 | Evaluating a source | CRAAP | Currency · Relevance · Authority · Accuracy · Purpose |

---

## Sources

**Parent syllabus:** [`../CIE-India_Class-06.md`](../CIE-India_Class-06.md), §3.4 (Computing / Digital Literacy) — the topic contract for this file.

**Official Cambridge material consulted**

- Cambridge Lower Secondary Computing (0860) programme page — Cambridge International: https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-lower-secondary/curriculum/computing/
- Cambridge Lower Secondary Digital Literacy 0082 Curriculum Framework (UCLES, September 2019) — used for the responsible-online-behaviour objectives quoted in Unit 6 (7SW.01, 7SW.02, 7SW.03, 7DW.03, 7TC.03) and for the glossary definitions of *digital artefact*, *network*, *remote storage*, *resilience*, *URL*: https://static1.squarespace.com/static/59edc421bff200ece07aaea0/t/60dad957be5eba28ae305c02/1624955225542/0082+Lower+Secondary+Digital+Literacy+Curriculum+Framework+2019_tcm143-552565.pdf
- Cambridge Lower Secondary brochure: https://www.cambridgeinternational.org/Images/607719-cambridge-lower-secondary-brochure.pdf

**Cambridge-produced teacher guidance (Cambridge Community)**

- "A guide to Cambridge Lower Secondary Computing" — source of the five-strand structure, the Stage 7/8/9 automation progression example, the unplugged-activity list, the confirmed objectives 7CS.03, 7CS.04, 9MD.02, and the statement that there is no Progression Test or Checkpoint for Computing: https://cambridge-community.org.uk/guide-to/cambridge-lower-secondary/computing/

**Points flagged as unverified**

1. **Framework code.** Parent syllabus records Computing as 0863 and Digital Literacy as 0897. Cambridge's published pages give **0860** and **0082**. The syllabus file has not been edited; the discrepancy is recorded here and in the front matter.
2. **Full Stage 7 objective list.** The complete 0860 curriculum framework and Stage 7 scheme of work require a Cambridge School Support Hub login and could not be retrieved. Objective codes are quoted **only** where they were confirmed on an open Cambridge or Cambridge Community page: **7CT.01, 7P.01, 7MD.01, 7MD.07, 7CS.01, 7CS.03, 7CS.04, 7DC.01**, plus 8CT.03, 8SW.01, 8SW.03 and 9MD.02 where referenced forward. **No codes have been invented.** Remaining content follows the published strand descriptions and the parent syllabus topic list.
3. **Storage-unit convention.** Both the decimal (1 kB = 1000 B) and binary (1 KiB = 1024 B) conventions are in current use. §3.3 states both; follow your school's textbook and say which you are using.

*Last written: 27 July 2026.*
