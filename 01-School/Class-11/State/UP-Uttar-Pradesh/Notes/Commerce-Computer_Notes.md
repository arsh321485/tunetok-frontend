---
notes_for: school|UP|Class-11|Commerce
board: UPMSP
level: Class 11 (Senior Secondary)
subject: Computer
textbook: UPMSP prescribed Computer syllabus (Python, AI, Emerging Technologies)
session: 2026-27
mnemonic_count: 11
last_written: 2026-10-14
---

# UPMSP Class 11 Commerce — Computer: Complete Study Notes

*Based on the syllabus in `../UP_Class-11_Commerce.md` §3.5 · Subject code 144 · 60 marks written + 40 marks practical*

## How to use these notes

Five units (15 / 10 / 15 / 10 / 10 written marks). Programs for Units 2 and 3 are also examined in the 40-mark practical, so type and run every example. Mnemonics (🧠) are collected at the end.

> ⚠️ Unverified — no official textbook title is named in the source; content follows standard Class 11 computer-science (Python) coverage.

---

## Unit 1 — Computer Fundamentals and Number System (15 marks)

### 1.1 Computer and its functions

**Definition.** A **computer** is an electronic device that accepts data (input), processes it under stored instructions, stores it and produces information (output).

**Key facts**
1. Cycle: **Input -> Process -> Output -> Storage**.
2. Characteristics: speed, accuracy, diligence, versatility, storage, no IQ.
3. Components: CPU (ALU, CU, registers), memory, I/O devices.

> **🧠 Mnemonic — IPOS cycle**
> **"I Put Out Snacks"** — Input, Process, Output, Storage.
> *Why it sticks:* a tiny sentence in order.

### 1.2 Types of computers

**Key facts.** By size: supercomputer, mainframe, minicomputer, microcomputer (desktop, laptop, tablet, smartphone). By type: analog, digital, hybrid. By purpose: general vs special purpose. Generations: 1st vacuum tube, 2nd transistor, 3rd IC, 4th microprocessor, 5th AI.

> **🧠 Mnemonic — generations**
> **"Very Tiny Ice Makes Artificial"** — Vacuum tube, Transistor, IC, Microprocessor, AI.

### 1.3 Hardware and software

**Definition.** **Hardware** is the physical part; **software** is a set of programs.

**Key facts**
1. Hardware: input (keyboard, mouse, scanner), output (monitor, printer), memory (RAM volatile; ROM non-volatile; secondary storage HDD/SSD).
2. Software: **system software** (operating system, utilities, translators: compiler, interpreter, assembler) and **application software** (word processor, spreadsheet). Open-source vs proprietary.
3. Memory units: 8 bits = 1 byte; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.

**Common errors.** Calling the OS an application.

### 1.4 Number systems — binary, octal, hexadecimal, decimal

**Definition.** A **number system** uses a base (radix): binary 2 (0-1), octal 8 (0-7), decimal 10 (0-9), hexadecimal 16 (0-9, A-F where A=10 ... F=15).

**Rules (conversions)**
1. Decimal -> any base: repeatedly divide by the base; read remainders bottom-up. Fraction part: multiply by the base and read integer parts top-down.
2. Any base -> decimal: sum digit × base^position.
3. Binary <-> octal: group bits in 3s; binary <-> hex: group in 4s.

**Worked example.** (45)₁₀ to binary: 45/2=22 r1; 22/2=11 r0; 11/2=5 r1; 5/2=2 r1; 2/2=1 r0; 1/2=0 r1 -> 101101. Octal: 101 101 = 55. Hex: 0010 1101 = 2D.
(1101)₂ = 8+4+0+1 = 13.

**Common errors.** Reading remainders top-down; grouping from the left instead of the right for integers.

> **🧠 Mnemonic — bases**
> **"Binary 2 bits, Octal 3 bits, Hex 4 bits"** — group sizes 1, 3, 4 where 2³=8, 2⁴=16.

### 1.5 Floating-point numbers

**Definition.** **Floating-point** representation stores a real number as mantissa × base^exponent (e.g. 3.14 × 10²); in binary: sign bit, exponent, mantissa.

**Key facts.** Allows very large/small ranges; limited precision causes rounding (0.1 + 0.2 != 0.3 exactly in Python). IEEE 754: 32-bit single (1 + 8 + 23), 64-bit double (1 + 11 + 52).

### 1.6 Boolean algebra

**Definition.** **Boolean algebra** deals with variables taking values 0 or 1 using AND (·), OR (+), NOT (′).

**Key facts**
1. Laws: identity (A+0=A, A·1=A), null (A+1=1, A·0=0), idempotent (A+A=A), complement (A+A′=1, A·A′=0), commutative, associative, distributive (A+BC=(A+B)(A+C)), absorption (A+AB=A), involution (A″=A).
2. **De Morgan:** (A·B)′ = A′ + B′ ; (A+B)′ = A′·B′.

**Worked example.** Simplify A + A′B = (A + A′)(A + B) = A + B.

### 1.7 Truth tables

**Definition.** A **truth table** lists all input combinations and the output; n inputs -> 2ⁿ rows.

| A | B | A·B | A+B | A⊕B |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

### 1.8 Logic gates

**Key facts.** AND (1 only if all 1), OR (1 if any 1), NOT (inverts), NAND (NOT-AND), NOR (NOT-OR), XOR (1 if inputs differ), XNOR. **NAND and NOR are universal gates**.

**Common errors.** Confusing NAND output (0 only when both inputs 1).

> **🧠 Mnemonic — gates**
> **"AND = All, OR = Any, XOR = Exclusive (odd one)"**; "NAND and NOR are the Nothing-but-universal pair."

---

## Unit 2 — Introduction to Python Programming (10 marks)

### 2.1 Introduction to Python

**Definition.** **Python** is a high-level, interpreted, general-purpose, dynamically typed, case-sensitive language created by Guido van Rossum (1991).

**Key facts.** Modes: interactive (>>>) and script mode (.py). Comments with #. Indentation defines blocks. Keywords such as if, for, while, def, True, False, None.

### 2.2 Data types

**Key facts**
1. Numbers: int, float, complex; bool; str; list; tuple; dict; set; NoneType.
2. Mutable (list, dict, set) vs immutable (int, float, str, tuple).
3. `type(x)` gives the type; type conversion with int(), float(), str().
4. Variables: names refer to objects; rules: letters, digits, underscore; cannot start with digit or be a keyword.
5. Operators: arithmetic (+ − * / // % **), relational, logical (and, or, not), assignment, membership (in), identity (is).

**Worked example.** `7 // 2 = 3`, `7 % 2 = 1`, `2 ** 3 = 8`, `7 / 2 = 3.5`.

**Common errors.** Using = for comparison (== is equality); expecting `/` to give an int.

> **🧠 Mnemonic — mutable types**
> **"Lists, Dicts, Sets can Change"** — everything else is fixed.

### 2.3 Character set

**Key facts.** Python source uses Unicode (UTF-8): letters, digits, special symbols, whitespace. ASCII = 128 characters; ASCII 'A' = 65, 'a' = 97, '0' = 48. `ord('A')` -> 65; `chr(97)` -> 'a'.

### 2.4 Program structure

**Key facts.** Statements execute top to bottom; blocks via indentation (4 spaces); functions via `def`; modules via `import`. Tokens: keywords, identifiers, literals, operators, punctuators.

**Worked example.**
```python
def area(r):
    return 3.14 * r * r
print(area(5))
```
Output: 78.5

### 2.5 Input and output

**Rules.** `input()` always returns a string. `print()` writes to the screen with sep, end parameters.

**Worked example.**
```python
n = int(input("Enter a number: "))
print("Square =", n*n)
```

**Common errors.** Forgetting to convert input to int before arithmetic.

### 2.6 Control statements

**Rules.** `if`, `if-else`, `if-elif-else`, nested if. Condition ends with a colon; indented body.

**Worked example.**
```python
m = int(input())
if m >= 90: g = "A"
elif m >= 60: g = "B"
else: g = "C"
```

**Common errors.** Missing colon; wrong indentation (IndentationError).

### 2.7 Looping statements

**Rules.** `for i in range(start, stop, step)` stops before `stop`. `while condition:` repeats while true. `break` exits, `continue` skips an iteration, `else` runs if loop is not broken.

**Worked example.** Sum 1..10:
```python
s = 0
for i in range(1, 11):
    s += i
print(s)   # 55
```
Factorial with while, Fibonacci, prime check are standard practical programs.

**Common errors.** Off-by-one with range; infinite while loop; forgetting to update the counter.

> **🧠 Mnemonic — range**
> **"Range Rises To But not AT stop"** — stops one before `stop`.

---

## Unit 3 — Programming in Python (15 marks)

### 3.1 Strings

**Definition.** A **string** is an immutable sequence of characters in quotes ('...', "...", '''...''').

**Key facts.** Operations: concatenation +, repetition *, membership in, slicing, comparison.

### 3.2 String indexing

**Rules.** Index from 0 on the left; −1 on the right. Slicing `s[start:stop:step]`, stop excluded.

**Worked example.** s = "PYTHON": s[0]='P', s[-1]='N', s[1:4]='YTH', s[::-1]='NOHTYP'.

**Common errors.** Trying `s[0] = 'J'` (strings are immutable).

> **🧠 Mnemonic — indices**
> **"Zero from the Front, Minus-one from the Back"**

### 3.3 Built-in functions

**Key facts.** String methods: len(), upper(), lower(), title(), strip(), replace(), find(), index(), count(), split(), join(), startswith(), isdigit(), isalpha(). General: len(), min(), max(), sum(), sorted(), range(), type(), abs(), round().

**Worked example.** "hello world".title() -> 'Hello World'; "a,b,c".split(",") -> ['a','b','c'].

### 3.4 Lists

**Definition.** A **list** is a mutable ordered sequence written in [ ].

**Key facts.** Methods: append(), extend(), insert(i, x), remove(x), pop(i), sort(), reverse(), index(), count(), clear(). Slicing like strings; nested lists; list comprehension.

**Worked example.** L=[3,1,2]; L.append(5) -> [3,1,2,5]; L.sort() -> [1,2,3,5].

**Common errors.** `L2 = L` copies the reference, not the list; use `L.copy()`.

### 3.5 Tuples

**Definition.** A **tuple** is an immutable ordered sequence in ( ).

**Key facts.** Single element needs a comma: `(5,)`. Methods: count(), index(). Unpacking: `a, b = (1, 2)`. Faster and safe for fixed data.

### 3.6 Dictionaries

**Definition.** A **dictionary** stores key:value pairs in { }; keys unique and immutable; values any type.

**Key facts.** Access `d[key]`, `d.get(key)`, methods keys(), values(), items(), update(), pop(), del.

**Worked example.** d = {"name":"Asha","age":16}; d["age"] -> 16.

**Common errors.** KeyError for missing key (use get()).

> **🧠 Mnemonic — brackets**
> **"Square List, Round Tuple, Curly Dict"** — [ ] ( ) { }.

### 3.7 Traversing data structures

**Rules.** Use for-loops: `for ch in s`, `for x in L`, `for k, v in d.items()`, index-based with `range(len(L))`.

**Worked example.**
```python
for k, v in {"a":1, "b":2}.items():
    print(k, v)
```

---

## Unit 4 — Artificial Intelligence (10 marks)

### 4.1 Introduction to AI

**Definition.** **Artificial Intelligence** is the ability of machines to perform tasks that normally need human intelligence — learning, reasoning, problem solving, perception, language understanding. The term was coined by John McCarthy (1956).

**Key facts.** Narrow (weak) AI, general AI, super AI. Machine learning, deep learning are subfields. Applications: voice assistants, recommendation, fraud detection, medical diagnosis.

### 4.2 Future and characteristics of AI

**Key facts.** Characteristics: learning from data, reasoning, adaptability, perception, autonomy, natural language handling. Issues: bias, privacy, job impact, ethics and need for human oversight.

### 4.3 AI agents

**Definition.** An **AI agent** perceives its environment through sensors and acts through actuators to achieve goals.

**Key facts.** Types: simple reflex, model-based, goal-based, utility-based, learning agents.

> **🧠 Mnemonic — agent types**
> **"Rabbits Must Go Up Late"** — Reflex, Model-based, Goal-based, Utility-based, Learning.

### 4.4 Problem solving using AI

**Key facts.** Define state space, initial state, goal; search: breadth-first, depth-first, heuristic (A*). Games; puzzle solving.

### 4.5 Natural language processing

**Definition.** **NLP** enables computers to understand, interpret and generate human language. Tasks: tokenization, stemming, sentiment analysis, translation, chatbots, speech recognition.

### 4.6 Robotics

**Definition.** **Robotics** designs and uses robots — machines that sense, decide and act. Parts: sensors, actuators, controller. Uses: industry, surgery, space.

### 4.7 Expert systems

**Definition.** An **expert system** imitates a human expert in a narrow domain. Components: knowledge base, inference engine, user interface. Example: medical diagnosis (MYCIN).

### 4.8 Classification

**Definition.** **Classification** is supervised learning that predicts a **category** (spam / not spam). Algorithms: decision tree, k-NN, logistic regression, naive Bayes.

### 4.9 Regression

**Definition.** **Regression** is supervised learning that predicts a **continuous number** (house price). Linear regression: y = mx + c.

> **🧠 Mnemonic — classification vs regression**
> **"Classify = Category; Regress = a Real number"**

---

## Unit 5 — Emerging Technologies (10 marks)

### 5.1 Blockchain

**Definition.** A **blockchain** is a distributed, tamper-evident ledger of transactions grouped into blocks chained by cryptographic hashes.

**Key facts.** Decentralised, transparent, consensus (proof of work/stake). Uses: cryptocurrency, supply chain, records.

### 5.2 Digital cryptocurrency

**Key facts.** Digital currency secured by cryptography on blockchain; examples Bitcoin, Ethereum; wallets, mining. Risks: volatility, regulatory uncertainty. India's RBI has piloted a central bank digital currency (e-rupee).

> ⚠️ Unverified — the current legal status of private cryptocurrency in India; confirm from RBI/government notices.

### 5.3 Augmented reality

**Definition.** **AR** overlays digital content on the real world (Pokémon Go, Google Lens).

### 5.4 Virtual reality

**Definition.** **VR** immerses the user in a computer-generated environment using headsets. Uses: gaming, training, simulation.

### 5.5 Internet of Things

**Definition.** **IoT** is a network of physical objects with sensors and connectivity that exchange data. Examples: smart home, wearables, smart city.

### 5.6 3D printing

**Definition.** **3D printing (additive manufacturing)** builds objects layer by layer from a digital model. Uses: prototypes, prosthetics, construction.

### 5.7 Cloud computing

**Definition.** **Cloud computing** delivers computing services (servers, storage, software) over the internet on demand.

**Key facts.** Service models: **IaaS, PaaS, SaaS**; deployment: public, private, hybrid. Benefits: scalability, pay-as-you-go.

> **🧠 Mnemonic — cloud models**
> **"I Pay Sometimes"** — IaaS (infrastructure), PaaS (platform), SaaS (software).

---

## Practical (40 marks) — quick guide

Unit 2 programs (16 + viva 4) and Unit 3 programs (16 + viva 4); an AI mini project is part of the assessment. Typical programs: simple interest, even/odd, factorial, Fibonacci, prime, palindrome string, list statistics, dictionary word count.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | IPOS cycle | I Put Out Snacks | Input, Process, Output, Storage |
| 2 | Generations | Very Tiny Ice Makes Artificial | Vacuum tube, Transistor, IC, Microprocessor, AI |
| 3 | Number-system grouping | Binary 2 bits, Octal 3 bits, Hex 4 bits | Group size |
| 4 | Gates | AND = All, OR = Any, XOR = odd one | Truth behaviour |
| 5 | Mutable types | Lists, Dicts, Sets can Change | Mutable vs immutable |
| 6 | range() | Range Rises To But not AT stop | stop excluded |
| 7 | Indexing | Zero from the Front, Minus-one from the Back | s[0], s[-1] |
| 8 | Brackets | Square List, Round Tuple, Curly Dict | [ ] ( ) { } |
| 9 | Agent types | Rabbits Must Go Up Late | Reflex, Model, Goal, Utility, Learning |
| 10 | ML tasks | Classify = Category; Regress = Real number | Classification vs regression |
| 11 | Cloud models | I Pay Sometimes | IaaS, PaaS, SaaS |

---

## Sources

- Standard Class 11 Computer Science (Python) content; UPMSP Class 11 Computer syllabus 2026-27 (code 144), as transcribed in the parent syllabus file.
- Parent syllabus: `01-School/Class-11/State/UP-Uttar-Pradesh/UP_Class-11_Commerce.md` §3.5.
