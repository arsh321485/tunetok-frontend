---
notes_for: school|JK|Class-11|Science-PCM
board: JKBOSE
level: Class 11 (Higher Secondary Part-I)
subject: Computer Science
textbook: NCERT-aligned Computer Science, Class XI (JKBOSE prescribed text unverified)
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-11
---

# JKBOSE Class 11 Science (PCM) — Computer Science: Complete Study Notes

*Based on the syllabus in `../JK_Class-11_Science-PCM.md` (section 3.5) · Textbook: NCERT-aligned Computer Science, Class XI (JKBOSE prescribed text unverified)*

## How to use these notes

The syllabus lists 7 reported unit blocks of 10 theory marks each (70 theory + 30 practical, pass mark 23/70). Each unit is a `##` section and each semicolon-separated sub-topic has its own `###` heading, in syllabus order. Code examples use Python 3. Mnemonics follow list-like content and are gathered in the master list at the end.

> ⚠️ Unverified — the seven unit titles are a reconstruction of the standard content base, not a transcription of the JKBOSE syllabus; the prescribed programming language (Python, C++ or both) is not confirmed. The 7 x 10 theory structure, 30-mark practical and 23/70 pass mark are reported by corroborating sources only.

---

## Unit 1 — Computer Fundamentals

### 1.1 Generations and classification of computers

**Definition.** A **computer** is an electronic device that accepts data, processes it under stored instructions and produces information. **Generations** classify computers by their key technology.

**Key facts**
1. First (1940–56): vacuum tubes. Second (1956–63): transistors. Third (1964–71): integrated circuits (IC). Fourth (1971–present): microprocessors (VLSI). Fifth (present and beyond): AI, ULSI, parallel processing.
2. By size/power: **supercomputer**, **mainframe**, **minicomputer**, **microcomputer** (desktop, laptop, tablet, smartphone).
3. By type of data handled: analog, digital, hybrid.

**Worked example.** ENIAC used vacuum tubes (1st gen); the Intel 4004 microprocessor (1971) began the 4th gen.

**Common errors.** Placing transistors in the third generation; calling a smartphone a "minicomputer".

> **🧠 Mnemonic — generation technologies**
> **Very Tall Intelligent Men Aim**
> V — Vacuum tubes (1st)
> T — Transistors (2nd)
> I — Integrated circuits (3rd)
> M — Microprocessors (4th)
> A — Artificial intelligence (5th)
> *Why it sticks:* the initials run in generation order.

### 1.2 CPU, ALU, control unit and registers

**Definition.** The **CPU** (central processing unit) is the brain of the computer. It contains the **ALU** (arithmetic logic unit, which performs arithmetic and logical operations), the **control unit** (CU, which fetches, decodes and directs execution) and **registers** (small, very fast storage inside the CPU).

**Key facts**
1. Important registers: program counter (PC, address of the next instruction), instruction register (IR), memory address register (MAR), memory data register (MDR), accumulator (ACC).
2. Instruction cycle: **fetch → decode → execute**.
3. Clock speed is measured in Hz (GHz).

**Worked example.** To add two numbers the CU fetches the instruction, decodes it, the ALU adds the operands from registers, and the result goes to the accumulator.

**Common errors.** Saying the CU performs calculations; confusing registers with RAM.

> **🧠 Mnemonic — instruction cycle**
> **FDE: Fetch, Decode, Execute**
> F — Fetch the instruction from memory
> D — Decode it in the control unit
> E — Execute it in the ALU
> *Why it sticks:* three beats, repeated billions of times a second.

### 1.3 Memory hierarchy — cache, primary and secondary

**Definition.** The **memory hierarchy** ranks storage by speed, cost per byte and capacity.

**Key facts**
1. Order from fastest/smallest/costliest to slowest/largest/cheapest: registers → **cache** → **primary** (RAM, ROM) → **secondary** (HDD, SSD, optical, flash).
2. RAM is volatile read/write; ROM is non-volatile, read-only (stores boot firmware).
3. Units: 1 byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.

**Worked example.** A 2 GB file in MB: 2 × 1024 = 2048 MB.

**Common errors.** Calling secondary storage "volatile"; confusing cache (inside/near CPU) with RAM.

> **🧠 Mnemonic — memory speed order**
> **Run Carefully, Programmers Slow**
> R — Registers (fastest)
> C — Cache
> P — Primary (RAM)
> S — Secondary (slowest)
> *Why it sticks:* speed falls as you go down the sentence.

### 1.4 Input and output devices

**Definition.** **Input devices** feed data to the computer; **output devices** present results.

**Key facts**
1. Input: keyboard, mouse, scanner, microphone, webcam, touchscreen, barcode/QR reader, OMR/OCR, biometric sensor.
2. Output: monitor (soft copy), printer (hard copy: inkjet, laser, dot-matrix), speaker, projector, plotter.
3. Touchscreen is both input and output.

**Worked example.** A barcode reader at a store is an input device; the receipt printer is an output device.

**Common errors.** Listing a scanner as an output device.

### 1.5 Number systems — binary, octal, hexadecimal and inter-conversion

**Definition.** A **number system** of base (radix) b uses b digits. Binary b = 2 (0,1); octal 8 (0–7); decimal 10; hexadecimal 16 (0–9, A–F, where A = 10 … F = 15).

**Rules**
1. Decimal → base b: repeatedly divide by b, read remainders bottom-up. For fractions multiply by b and read integer parts top-down.
2. Base b → decimal: sum digit × bᵖᵒˢⁱᵗⁱᵒⁿ.
3. Binary → octal: group bits in 3s from the right; binary → hex: groups of 4.
4. Octal/hex → binary: expand each digit into 3/4 bits.

**Worked example.** 45₁₀ → binary: 45 ÷ 2 = 22 r1; 22 → 11 r0; 11 → 5 r1; 5 → 2 r1; 2 → 1 r0; 1 → 0 r1; reading up gives 101101₂. Group in 3s: 101 101 = 55₈. Group in 4s: 0010 1101 = 2D₁₆.

**Common errors.** Reading remainders top-down; grouping bits from the left.

> **🧠 Mnemonic — grouping bits**
> **Eight is 3, Sixteen is 4**
> 2³ = 8 so octal = 3 bits per digit; 2⁴ = 16 so hex = 4 bits per digit.
> *Why it sticks:* the power of 2 equals the group size.

### 1.6 Boolean logic and logic gates

**Definition.** **Boolean algebra** works with two values (0/false, 1/true). **Logic gates** implement Boolean operations in circuits.

**Rules (truth behaviour)**
| Gate | Symbol | Output is 1 when |
|---|---|---|
| AND | A·B | both inputs 1 |
| OR | A+B | at least one input 1 |
| NOT | A′ | input is 0 |
| NAND | (A·B)′ | not both inputs 1 |
| NOR | (A+B)′ | both inputs 0 |
| XOR | A⊕B | inputs differ |
| XNOR | (A⊕B)′ | inputs equal |

- De Morgan: (A+B)′ = A′·B′; (A·B)′ = A′+B′. NAND and NOR are **universal gates**.

**Worked example.** A = 1, B = 0: AND = 0, OR = 1, NAND = 1, NOR = 0, XOR = 1.

**Common errors.** Treating XOR as OR (XOR is 0 for 1,1).

> **🧠 Mnemonic — the seven gates**
> **A Nice Orange Needs Nothing, Xtra Xmas**
> AND, NOT, OR, NAND, NOR, XOR, XNOR.
> *Why it sticks:* the first letters follow the table order.

---

## Unit 2 — Software and Operating Systems

### 2.1 System software vs application software

**Definition.** **System software** manages and operates the hardware (operating system, language translators, device drivers, utilities). **Application software** performs tasks for the user.

**Key facts**
1. Application software: general-purpose (word processor, spreadsheet, browser) or specific/custom (payroll).
2. Translators: **compiler** (whole program at once), **interpreter** (line by line), **assembler** (assembly → machine code).
3. Firmware is permanent software in ROM.

**Worked example.** Windows is system software; MS Word is application software.

**Common errors.** Calling a compiler an application program.

### 2.2 Types of operating system

**Definition.** An **operating system (OS)** is system software that acts as the interface between user and hardware and manages resources.

**Key facts**
1. **Batch:** jobs processed in groups without interaction.
2. **Multiprogramming / multitasking:** several programs share the CPU.
3. **Time-sharing:** CPU time sliced among users.
4. **Real-time (RTOS):** responds within a deadline (air-traffic control, medical devices).
5. **Distributed / network:** many machines act as one or share resources.
6. **Mobile:** Android, iOS. **Single-user vs multi-user.**

**Worked example.** A bank's overnight statement printing is a batch job; a flight-control system needs a real-time OS.

**Common errors.** Confusing time-sharing with real-time.

> **🧠 Mnemonic — OS types**
> **BM-TRDM: Big Machines Transform Real Data Magically**
> B — Batch; M — Multiprogramming; T — Time-sharing; R — Real-time; D — Distributed; M — Mobile
> *Why it sticks:* a sentence with one word per type.

### 2.3 Process, memory and file management

**Definition.** Core OS functions: **process management** (creating, scheduling, ending processes), **memory management** (allocating and freeing RAM) and **file management** (naming, storing, organising files).

**Key facts**
1. A **process** is a program in execution; states: new, ready, running, waiting, terminated.
2. CPU scheduling algorithms: FCFS, SJF, round robin.
3. Memory: allocation, paging, **virtual memory** using disk as an extension of RAM.
4. File management: directories/folders, paths, permissions, create/read/write/delete.

**Worked example.** Round robin with a 2 ms quantum gives each of three processes the CPU in turn for up to 2 ms.

**Common errors.** Confusing a program (passive) with a process (active).

### 2.4 GUI and CLI

**Definition.** A **GUI** (graphical user interface) uses windows, icons, menus and pointer. A **CLI** (command-line interface) uses typed text commands.

**Key facts**
1. GUI is easy for beginners but uses more resources; CLI is fast, scriptable and lighter but needs memorised commands.
2. Examples: Windows/macOS desktops (GUI); DOS, Linux terminal (CLI).
3. Common commands: `dir`/`ls` (list), `cd` (change directory), `mkdir`, `copy`/`cp`, `del`/`rm`.

**Worked example.** `mkdir notes` then `cd notes` creates and enters a folder in the CLI.

**Common errors.** Saying a CLI cannot run programs; mixing DOS and Linux commands.

### 2.5 Utility software

**Definition.** **Utility software** supports and maintains the computer.

**Key facts**
1. Examples: antivirus, disk clean-up, defragmenter, backup, file compression (ZIP), disk formatter, firewall.
2. Compression reduces file size for storage or transfer.

**Worked example.** Zipping a folder of photos before emailing is using a compression utility.

**Common errors.** Calling utilities "application software".

### 2.6 Open-source software

**Definition.** **Open-source software** makes its source code freely available to view, modify and redistribute under a licence.

**Key facts**
1. Examples: Linux, Python, LibreOffice, Firefox, Apache.
2. **Free software** (freedom) is not always "free of cost"; **freeware** is free but closed; **proprietary** is owned and restricted.
3. Licences: GPL, MIT, Apache.

**Worked example.** LibreOffice can be downloaded, studied and modified; MS Office cannot.

**Common errors.** Equating open source with "no copyright"; it still has a licence.

---

## Unit 3 — Programming Methodology

### 3.1 Problem solving

**Definition.** **Problem solving** is the process of understanding a problem and designing a step-by-step solution.

**Key facts**
1. Stages: analyse the problem → design an algorithm → code → test and debug → document and maintain.
2. Identify input, process and output (IPO).

**Worked example.** Problem: find the average of three marks. Input: 3 marks; Process: sum ÷ 3; Output: average.

**Common errors.** Coding before understanding the requirements.

> **🧠 Mnemonic — problem-solving stages**
> **A D C T D: Always Design Code Test Document**
> A — Analyse; D — Design; C — Code; T — Test; D — Document
> *Why it sticks:* a to-do list in order.

### 3.2 Algorithms and flowcharts

**Definition.** An **algorithm** is a finite, ordered set of unambiguous steps that solves a problem. A **flowchart** is its graphical representation.

**Key facts**
1. Algorithm properties: finiteness, definiteness, input, output, effectiveness.
2. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow), circle (connector).
3. Pseudocode is an informal, language-like description of an algorithm.

**Worked example.** Algorithm to find the larger of A and B: 1. Start. 2. Read A, B. 3. If A > B print A, else print B. 4. Stop.

**Common errors.** Using a rectangle for a decision; an algorithm with no end.

> **🧠 Mnemonic — flowchart symbols**
> **Oval Starts, Parallelogram Plays, Rectangle Runs, Diamond Decides**
> Oval — start/stop; Parallelogram — input/output; Rectangle — process; Diamond — decision
> *Why it sticks:* each shape gets one verb.

### 3.3 Top-down design and modularity

**Definition.** **Top-down design** breaks a problem into smaller sub-problems, refined step by step. **Modularity** divides a program into independent modules (functions).

**Key facts**
1. Benefits: easier testing, reuse, teamwork, maintenance.
2. A good module has high cohesion and low coupling.

**Worked example.** A "result card" program splits into modules: read marks, compute total, assign grade, print.

**Common errors.** Writing one huge block of code instead of modules.

### 3.4 Testing and debugging

**Definition.** **Testing** checks whether a program gives correct output; **debugging** is locating and removing errors.

**Key facts**
1. **Syntax error:** violation of language rules (caught before running).
2. **Runtime error:** occurs during execution (division by zero).
3. **Logical error:** program runs but gives wrong result.
4. Testing uses normal, boundary and invalid data; dry-run and trace tables help.

**Worked example.** `avg = a + b / 2` runs but gives a wrong average: a logical error (needs `(a + b) / 2`).

**Common errors.** Assuming a program is correct because it runs.

### 3.5 Documentation

**Definition.** **Documentation** is the written explanation of a program for users and developers.

**Key facts**
1. Internal: comments (`#` in Python), docstrings, meaningful names.
2. External: user manual, technical manual, design documents.

**Worked example.** `# calculate simple interest` above the formula line.

**Common errors.** Over-commenting obvious lines while leaving logic unexplained.

### 3.6 Programming paradigms

**Definition.** A **programming paradigm** is a style or approach to writing programs.

**Key facts**
1. **Procedural:** sequence of instructions grouped in procedures (C, Python).
2. **Object-oriented:** objects, classes, inheritance, encapsulation (Java, C++, Python).
3. **Functional:** functions as first-class values (Haskell, Lisp).
4. **Logic and declarative** (Prolog, SQL).
5. Python supports several paradigms.

**Worked example.** Solving with a list of functions called in order is procedural; modelling a `Student` class is object-oriented.

**Common errors.** Assigning one language to exactly one paradigm.

---

## Unit 4 — Programming Language Fundamentals

> ⚠️ Unverified — JKBOSE's prescribed language (Python, C++ or both) is not confirmed. Examples below use Python 3, the usual medium; the concepts transfer to other languages.

### 4.1 Character set and tokens

**Definition.** The **character set** is the valid set of characters a language accepts (letters, digits, special symbols, whitespace). A **token** is the smallest meaningful unit of a program.

**Key facts**
1. Token types: keywords, identifiers, literals, operators, punctuators (delimiters).
2. Python uses Unicode.

**Worked example.** In `x = a + 5` the tokens are `x`, `=`, `a`, `+`, `5`.

**Common errors.** Treating whitespace inside an expression as a token.

> **🧠 Mnemonic — token types**
> **KILOP**
> K — Keywords; I — Identifiers; L — Literals; O — Operators; P — Punctuators
> *Why it sticks:* a single pronounceable word, "kill-op".

### 4.2 Identifiers, keywords and literals

**Definition.** An **identifier** is a user-given name. **Keywords** are reserved words. A **literal** is a fixed value written directly in code.

**Rules**
1. Identifier: letters, digits, underscore; cannot start with a digit; no spaces or special symbols; case-sensitive; cannot be a keyword.
2. Python keywords include `if`, `else`, `while`, `for`, `def`, `True`, `None`.
3. Literals: numeric (`10`, `3.14`), string (`"hi"`), Boolean (`True`), `None`.

**Worked example.** `total_marks` is valid; `2marks` and `my-name` are invalid.

**Common errors.** Using a keyword as a variable name; confusing `Total` and `total`.

### 4.3 Data types

**Definition.** A **data type** defines the kind of values a variable holds and the operations allowed.

**Key facts**
1. Python core types: `int`, `float`, `complex`, `bool`, `str`; collections `list`, `tuple`, `dict`, `set`.
2. `type(x)` reports the type.
3. Mutable: list, dict, set. Immutable: int, float, str, tuple.

**Worked example.** `type(3.0)` gives `float`; `type("3")` gives `str`.

**Common errors.** Treating `"5"` as the number 5.

### 4.4 Variables and constants

**Definition.** A **variable** is a named location holding a value that can change; a **constant** holds a fixed value (by convention in capitals, e.g. `PI`).

**Key facts**
1. Assignment: `x = 10`; multiple: `a, b = 1, 2`.
2. Python variables are references; type is decided at run time (dynamic typing).
3. Python has no built-in constants; naming convention only.

**Worked example.** `x = 5; x = x + 1` gives 6.

**Common errors.** Mixing `=` (assignment) with `==` (comparison).

### 4.5 Operators and expressions, precedence

**Definition.** An **operator** acts on **operands**; an **expression** combines them to give a value.

**Key facts**
1. Arithmetic: `+ - * / // % **`. Relational: `< > <= >= == !=`. Logical: `and or not`. Assignment: `= += -=`. Membership: `in`, `not in`. Identity: `is`.
2. `/` true division; `//` floor division; `%` remainder; `**` power.
3. Precedence (high to low): `()`, `**`, unary `-`, `* / // %`, `+ -`, comparisons, `not`, `and`, `or`.

**Worked example.** `2 + 3 * 4 ** 2` = 2 + 3 × 16 = 50. `17 // 5` = 3, `17 % 5` = 2.

**Common errors.** Assuming left-to-right evaluation; thinking `/` gives an integer.

> **🧠 Mnemonic — precedence**
> **PEMDAS-like: Please Excuse My Dear Aunt Sally**
> P — Parentheses; E — Exponent; M/D — Multiply, Divide (also // %); A/S — Add, Subtract
> *Why it sticks:* the standard BODMAS/PEMDAS order carries into code.

### 4.6 Input and output

**Key facts**
1. `input()` reads text as a string; `print()` displays output.
2. `print(a, b, sep=", ", end="")` controls separator and ending.
3. Formatted output: f-strings, e.g. `f"Total = {t}"`.

**Worked example.**
```python
n = int(input("Enter a number: "))
print("Square =", n * n)
```

**Common errors.** Forgetting that `input()` returns a string, so `"2" + "3"` gives `"23"`.

### 4.7 Type conversion

**Definition.** **Type conversion** changes a value from one type to another: **implicit** (automatic) or **explicit** (casting).

**Key facts**
1. Implicit: `3 + 2.5` becomes float `5.5` (promotion to the wider type).
2. Explicit: `int("7")`, `float(3)`, `str(10)`, `bool(0)`.
3. `int(3.9)` truncates to 3; `int("abc")` raises ValueError.

**Worked example.** `a = input(); b = int(a) + 1`.

**Common errors.** Casting a non-numeric string; thinking `int()` rounds.

---

## Unit 5 — Control Structures

### 5.1 Sequence

**Definition.** In **sequence**, statements run one after another in the order written.

**Key facts**
1. The default flow of control.
2. Selection and iteration alter the flow.

**Worked example.**
```python
a = 4
b = 6
print(a + b)   # runs line by line, prints 10
```

**Common errors.** Using a variable before assigning it.

### 5.2 Selection — if, if-else, nested if, switch/elif

**Definition.** **Selection** chooses between paths depending on a condition.

**Key facts**
1. `if` runs a block when the condition is true; `if-else` provides an alternative; `elif` chains several conditions; nested `if` places one inside another.
2. Python uses indentation to mark blocks; it has no `switch` (use `elif` ladder, or `match` in 3.10+).

**Worked example.**
```python
m = 72
if m >= 90:   g = "A"
elif m >= 60: g = "B"
else:         g = "C"
print(g)      # B
```

**Common errors.** Missing colon or indentation; `=` instead of `==`.

### 5.3 Iteration — while, for and nested loops

**Definition.** **Iteration** repeats a block.

**Key facts**
1. `while cond:` repeats while the condition is true; update the control variable or the loop is infinite.
2. `for i in range(start, stop, step)`: stop excluded; `range(5)` gives 0–4.
3. Nested loop: inner loop runs fully for each outer iteration.

**Worked example.**
```python
for i in range(1, 4):
    for j in range(1, i + 1):
        print("*", end="")
    print()
# *  / **  / ***
```

**Common errors.** Off-by-one with `range`; forgetting to update the `while` variable.

> **🧠 Mnemonic — range arguments**
> **Start, Stop-before, Step**
> `range(start, stop, step)` includes start, stops before stop.
> *Why it sticks:* the loop "stops before the stop sign".

### 5.4 break and continue

**Definition.** `break` exits the loop immediately; `continue` skips the rest of the current iteration and goes to the next.

**Key facts**
1. A loop's `else` runs only if the loop ended without `break`.
2. `pass` does nothing (placeholder).

**Worked example.**
```python
for i in range(1, 6):
    if i == 3: continue
    if i == 5: break
    print(i)    # 1 2 4
```

**Common errors.** Confusing `break` (exit loop) with `continue` (skip iteration).

### 5.5 Loop-based problem sets

**Key facts.** Standard problems: sum of n numbers, factorial, Fibonacci, prime check, palindrome number, digit sum, reversing a number, multiplication table, patterns.

**Worked example (prime check).**
```python
n = 29
prime = n > 1
for i in range(2, int(n ** 0.5) + 1):
    if n % i == 0:
        prime = False
        break
print(prime)    # True
```

**Common errors.** Treating 1 as prime; testing divisors up to n instead of √n.

---

## Unit 6 — Data Structures and Collections

### 6.1 Arrays/lists — traversal, insertion and deletion

**Definition.** A **list** is an ordered, mutable collection `[a, b, c]` (an array-like structure in Python); indexing starts at 0, negative indices count from the end.

**Key facts**
1. Traversal: `for x in L:` or `for i in range(len(L)):`.
2. Insertion: `L.append(x)` (end), `L.insert(i, x)` (position), `L.extend(M)`.
3. Deletion: `L.remove(x)` (by value), `L.pop(i)` (by index; last if omitted), `del L[i]`.
4. Slicing: `L[a:b:c]`.

**Worked example.**
```python
L = [10, 20, 30]
L.insert(1, 15)    # [10, 15, 20, 30]
L.pop(2)           # removes 20
```

**Common errors.** `IndexError` from index len(L); modifying a list while looping over it.

### 6.2 Linear and binary search

**Definition.** **Linear search** checks each element in turn. **Binary search** repeatedly halves a **sorted** list.

**Key facts**
1. Linear: works on any list; worst-case n comparisons.
2. Binary: needs sorted data; compare with the middle, discard half; about log₂ n steps.

**Worked example.** Binary search for 23 in [4, 9, 15, 23, 31]: mid = 15 < 23, so search the right half [23, 31]; mid 23: found.
```python
lo, hi = 0, len(L) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if L[mid] == key: break
    elif L[mid] < key: lo = mid + 1
    else: hi = mid - 1
```

**Common errors.** Using binary search on unsorted data.

### 6.3 Bubble, selection and insertion sort

**Definition.** **Sorting** arranges elements in order.

**Key facts**
1. **Bubble:** compare adjacent pairs, swap if out of order; the largest "bubbles" to the end each pass.
2. **Selection:** find the minimum of the unsorted part and swap it to the front.
3. **Insertion:** pick the next element and insert it into its place among the sorted part.
4. All three take about n² comparisons in the worst case.

**Worked example.** Bubble sort [5, 2, 4]: pass 1: (5,2) swap → [2,5,4]; (5,4) swap → [2,4,5]. Sorted.
```python
for p in range(len(L) - 1):
    for i in range(len(L) - 1 - p):
        if L[i] > L[i + 1]:
            L[i], L[i + 1] = L[i + 1], L[i]
```

**Common errors.** Not shrinking the inner loop; confusing selection and insertion.

> **🧠 Mnemonic — three sorts**
> **Bubble Swaps, Selection Seeks, Insertion Slides**
> Bubble — swaps neighbours; Selection — seeks the minimum; Insertion — slides each item into place
> *Why it sticks:* a verb per algorithm.

### 6.4 Strings and string functions

**Definition.** A **string** is an immutable sequence of characters, written in quotes.

**Key facts**
1. Indexing and slicing like lists; `s[::-1]` reverses; `+` concatenates, `*` repeats.
2. Functions: `len`, `upper`, `lower`, `title`, `strip`, `find`, `replace`, `split`, `join`, `count`, `isdigit`, `isalpha`, `startswith`.
3. Strings cannot be changed in place: `s[0] = "x"` is an error.

**Worked example.** `"hello world".title()` gives `"Hello World"`; `"a,b".split(",")` gives `['a','b']`. Palindrome test: `s == s[::-1]`.

**Common errors.** Trying to assign to an index; forgetting methods return new strings.

### 6.5 Tuples and dictionaries

**Definition.** A **tuple** is an immutable ordered collection `(1, 2)`. A **dictionary** stores key:value pairs `{"a": 1}`; keys are unique and immutable.

**Key facts**
1. Tuples: indexing, slicing, `count`, `index`; a one-element tuple needs a comma `(5,)`.
2. Dictionaries: `d[k]`, `d.get(k)`, `d.keys()`, `d.values()`, `d.items()`, `del d[k]`, `k in d`.
3. Dictionary lookup is by key, not position.

**Worked example.**
```python
marks = {"Asha": 80, "Bilal": 75}
marks["Asha"] = 85
for name, m in marks.items(): print(name, m)
```

**Common errors.** Writing `(5)` for a one-element tuple; using a list as a key.

> **🧠 Mnemonic — brackets**
> **Square Lists, Round Tuples, Curly Dicts**
> [ ] list; ( ) tuple; { } dictionary (or set)
> *Why it sticks:* shape of bracket maps to type.

---

## Unit 7 — Functions and Modularity

### 7.1 Function definition and call

**Definition.** A **function** is a named, reusable block of code.

**Rules**
```python
def area(r):
    return 3.14 * r * r
print(area(2))     # call -> 12.56
```
1. Definition with `def name(params):`; body indented.
2. A function runs only when called.

**Worked example.** `def greet(): print("Hello")` then `greet()` prints Hello.

**Common errors.** Defining but never calling; calling before definition.

### 7.2 Parameters and arguments — default and keyword

**Definition.** **Parameters** are names in the definition; **arguments** are values passed in the call.

**Key facts**
1. **Positional:** matched by order. **Keyword:** matched by name, `f(b=2, a=1)`. **Default:** `def f(a, b=10)`.
2. Default parameters must come after non-default ones.
3. `*args` collects extra positional arguments.

**Worked example.** `def power(x, n=2): return x ** n`; `power(3)` gives 9, `power(3, 3)` gives 27.

**Common errors.** Non-default parameter after a default one (SyntaxError); passing too few arguments.

### 7.3 Scope — local and global

**Definition.** **Scope** is the region where a name is visible. A **local** variable exists inside a function; a **global** variable is defined at module level.

**Key facts**
1. Lookup order (LEGB): Local, Enclosing, Global, Built-in.
2. Assigning inside a function creates a local; use `global x` to modify the global.

**Worked example.**
```python
x = 10
def f():
    x = 5      # local
    return x
f(); print(x)  # 10
```

**Common errors.** Expecting a function's assignment to change a global; using a local outside.

> **🧠 Mnemonic — name lookup**
> **LEGB: Look Everywhere, Go Back**
> L — Local; E — Enclosing; G — Global; B — Built-in
> *Why it sticks:* Python searches inside-out.

### 7.4 Return values

**Key facts**
1. `return` sends a value back and ends the function.
2. A function without `return` gives `None`.
3. Several values may be returned as a tuple: `return a, b`.

**Worked example.** `def mm(a, b): return min(a, b), max(a, b)`; `lo, hi = mm(4, 9)`.

**Common errors.** Printing instead of returning; code after `return` never runs.

### 7.5 Library and user-defined modules

**Definition.** A **module** is a file of Python code (functions, variables) imported for reuse; a **library** is a collection of modules.

**Key facts**
1. `import math`, `from math import sqrt`, `import random as r`.
2. Standard modules: `math` (`sqrt`, `pow`, `ceil`, `floor`, `pi`), `random` (`random`, `randint`), `statistics` (`mean`, `median`), `datetime`.
3. **User-defined module:** save functions in `mymod.py`, then `import mymod`.

**Worked example.** `import math; math.sqrt(49)` gives 7.0; `math.ceil(4.1)` gives 5.

**Common errors.** Using a module's function without the module prefix; naming your file after a standard module.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | generation technologies | Very Tall Intelligent Men Aim | V — Vacuum tubes (1st); T — Transistors (2nd); I — Integrated circuits (3rd); M — Microprocessors (4th); A — Artificial intelligence (5th) |
| 2 | instruction cycle | FDE: Fetch, Decode, Execute | F — Fetch the instruction from memory; D — Decode it in the control unit; E — Execute it in the ALU |
| 3 | memory speed order | Run Carefully, Programmers Slow | R — Registers (fastest); C — Cache; P — Primary (RAM); S — Secondary (slowest) |
| 4 | grouping bits | Eight is 3, Sixteen is 4 | 2³ = 8 so octal = 3 bits per digit; 2⁴ = 16 so hex = 4 bits per digit. |
| 5 | the seven gates | A Nice Orange Needs Nothing, Xtra Xmas | AND, NOT, OR, NAND, NOR, XOR, XNOR. |
| 6 | OS types | BM-TRDM: Big Machines Transform Real Data Magically | B — Batch; M — Multiprogramming; T — Time-sharing; R — Real-time; D — Distributed; M — Mobile |
| 7 | problem-solving stages | A D C T D: Always Design Code Test Document | A — Analyse; D — Design; C — Code; T — Test; D — Document |
| 8 | flowchart symbols | Oval Starts, Parallelogram Plays, Rectangle Runs, Diamond Decides | Oval — start/stop; Parallelogram — input/output; Rectangle — process; Diamond — decision |
| 9 | token types | KILOP | K — Keywords; I — Identifiers; L — Literals; O — Operators; P — Punctuators |
| 10 | precedence | PEMDAS-like: Please Excuse My Dear Aunt Sally | P — Parentheses; E — Exponent; M/D — Multiply, Divide (also // %); A/S — Add, Subtract |
| 11 | range arguments | Start, Stop-before, Step | `range(start, stop, step)` includes start, stops before stop. |
| 12 | three sorts | Bubble Swaps, Selection Seeks, Insertion Slides | Bubble — swaps neighbours; Selection — seeks the minimum; Insertion — slides each item into place |
| 13 | brackets | Square Lists, Round Tuples, Curly Dicts | [ ] list; ( ) tuple; { } dictionary (or set) |
| 14 | name lookup | LEGB: Look Everywhere, Go Back | L — Local; E — Enclosing; G — Global; B — Built-in |

---

## Sources

- Parent syllabus: `../JK_Class-11_Science-PCM.md` (section 3.5)
- NCERT, *Computer Science*, Class XI (Python): <https://ncert.nic.in/textbook.php>
- PW Live JKBOSE Class 11 Computer syllabus (unit pattern): <https://www.pw.live/state-boards/jkbose/exams/jkbose-class-11-computer-syllabus>
