---
notes_for: school|MP|Class-11
board: MPBSE
board_full: Madhya Pradesh Board of Secondary Education (MPBSE)
state: MP
level: Class 11 (Senior Secondary, Commerce)
subject: Informatics Practices
textbook: Informatics Practices — Class XI (NCERT / CBSE-aligned, MP Text Book Corporation edition)
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-12
---

# Madhya Pradesh (MPBSE) Class 11 Commerce — Informatics Practices: Complete Study Notes
*Based on the syllabus in `../MP_Class-11_Commerce.md` · Textbook: Informatics Practices, Class XI (NCERT / CBSE-aligned, MP Text Book Corporation edition)*

## How to use these notes
Five units follow the syllabus (§4.5): Computer System, Emerging Trends, Introduction to Python, Database Concepts and SQL. Every semicolon-listed item has its own `###` heading in syllabus order. Python and SQL topics carry runnable examples with their outputs. A memory trigger is marked 🧠 and all of them are gathered in the Master List at the end. Marks: 70 theory + 30 practical. Outputs shown are what a standard Python 3 interpreter and a MySQL-style SQL engine print; sample data is illustrative.

---

## Unit 1 — Computer System

### 1.1 Basic computer organisation

**Definition.** A **computer** is an electronic device that accepts data (input), processes it under stored instructions, stores it and produces information (output).

**Key facts**
1. Five functional units: input unit, output unit, memory (storage) unit, control unit and arithmetic-logic unit.
2. Control unit + ALU together form the **CPU**.
3. Data = raw facts; information = processed, meaningful data.
4. A computer system = hardware + software (+ users and data).

**Rules.** Data flow: Input -> CPU (with memory) -> Output. The control unit directs; the ALU calculates; memory holds data and instructions.

**Worked example.** Adding two marks typed by a user: keyboard (input) sends 45 and 38 to memory; the control unit fetches the add instruction; the ALU computes 83; the monitor (output) displays 83.

**Common errors.** Calling the CPU "the whole box" (the cabinet also holds the motherboard, drive and power supply); treating data and information as identical.

### 1.2 CPU, memory, input/output devices

**Definition.** The **CPU (Central Processing Unit)** is the brain of the computer that fetches, decodes and executes instructions. **Memory** stores data and programs. **Input devices** feed data in; **output devices** present results.

**Key facts**
1. CPU parts: **ALU**, **CU**, **registers** (fast tiny storage); speed is measured in GHz.
2. **Primary memory**: RAM (volatile, read/write) and ROM (non-volatile, holds boot instructions); **cache** is a very fast memory between CPU and RAM.
3. **Secondary memory**: hard disk, SSD, pen drive, DVD — non-volatile, larger, slower.
4. Input: keyboard, mouse, scanner, microphone, touch screen, webcam. Output: monitor, printer, speaker, projector, plotter.
5. Machine cycle: **Fetch -> Decode -> Execute**.

**Rules.** Speed order: registers > cache > RAM > secondary storage. Capacity order is the reverse. Cost per byte falls down the same list.

**Worked example.** Typing a letter: keystroke (input) -> RAM (temporary) -> CPU formats it -> monitor (output). Switching off before saving loses it because RAM is volatile; saving moves it to the disk.

**Common errors.** Saying ROM is erased on power-off (RAM is); classing a touch screen only as output (it is both).

> **🧠 Mnemonic — the machine cycle**
> **FDE**
> F — Fetch the instruction from memory
> D — Decode it in the control unit
> E — Execute it in the ALU
> *Why it sticks:* "Fetch, Decode, Execute" — think of a dog fetching, understanding and doing.

### 1.3 Types of software

**Definition.** **Software** is a set of instructions (programs) that tells hardware what to do.

**Key facts**
1. **System software**: operating system, language translators (compiler, interpreter, assembler), utilities and device drivers.
2. **Application software**: general-purpose (word processor, spreadsheet, browser) and specific-purpose (tally accounting, railway reservation).
3. **Utility software**: antivirus, disk cleanup, backup, compression tools.
4. **Open source** (source code free to view/modify, e.g. Linux, LibreOffice, Python) vs **proprietary** (e.g. MS Office).
5. Freeware is free to use but source is closed; shareware is free for a trial period.

**Rules.** Translator types: a compiler converts the whole program, then runs; an interpreter converts and runs line by line; an assembler converts assembly language to machine code.

**Worked example.** Classify: Windows (system), Tally (application), WinZip (utility), Chrome (application), Python interpreter (system).

**Common errors.** Calling freeware "open source"; thinking an interpreter produces a stand-alone executable.

### 1.4 Operating system

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between the user and the computer.

**Key facts**
1. Functions: process management, memory management, file management, device management, security, user interface.
2. Interfaces: **CLI** (command line, e.g. DOS) and **GUI** (graphical, e.g. Windows).
3. Examples: Windows, Linux, macOS, Android, iOS.
4. Types: single-user, multi-user, multitasking, real-time.
5. A **file** is a named collection of data; a **folder** (directory) organises files.

**Rules.** The **boot process** loads the OS from disk into RAM when the computer starts (BIOS/firmware runs first from ROM).

**Worked example.** Printing while browsing: the OS shares the CPU between both processes (multitasking) and queues the print job through the printer driver.

**Common errors.** Confusing the OS with the BIOS; saying GUI is faster than CLI as a rule.

> **🧠 Mnemonic — functions of an operating system**
> **PMFDS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security and user interface
> *Why it sticks:* "Please Manage Files, Devices, Security."

### 1.5 Number systems

**Definition.** A **number system** represents numbers using a fixed set of digits and a **base (radix)**.

**Key facts**
1. Binary base 2 (0,1); octal base 8 (0-7); decimal base 10 (0-9); hexadecimal base 16 (0-9, A-F with A=10 ... F=15).
2. Computers use binary because electronic circuits have two stable states (on/off).
3. Place values are powers of the base.

**Rules.**
- Binary -> decimal: sum of digit x 2^position.
- Decimal -> binary: repeated division by 2, read remainders bottom to top.
- Binary -> octal: group in 3 bits; binary -> hex: group in 4 bits.

**Worked example.** Convert (45)10 to binary: 45/2=22 r1; 22/2=11 r0; 11/2=5 r1; 5/2=2 r1; 2/2=1 r0; 1/2=0 r1. Reading upward: 101101. Check: 32+8+4+1 = 45. In hex: 0010 1101 = (2D)16.

**Common errors.** Reading remainders top-down; grouping bits from the left instead of the right.

> **🧠 Mnemonic — number-system bases**
> **B-O-D-H = 2-8-10-16**
> B — Binary 2
> O — Octal 8
> D — Decimal 10
> H — Hexadecimal 16
> *Why it sticks:* the bases grow in the same order as the letters of the word "BODH" (Hindi: understanding).

### 1.6 Encoding schemes

**Definition.** An **encoding scheme** assigns a unique binary code to each character so that computers can store and exchange text.

**Key facts**
1. **ASCII**: 7 bits, 128 characters (extended ASCII uses 8 bits, 256). 'A' = 65, 'a' = 97, '0' = 48.
2. **ISCII**: Indian Script Code for Information Interchange, 8-bit, for Indian scripts.
3. **Unicode**: universal standard covering almost all scripts and emoji; forms UTF-8, UTF-16, UTF-32.
4. Unicode is backward-compatible with ASCII in its first 128 codes.

**Rules.** Lowercase code = uppercase code + 32 in ASCII.

**Worked example.** Code of 'D' = 65 + 3 = 68; binary 1000100. Code of 'd' = 68 + 32 = 100.

**Common errors.** Saying ASCII can store Hindi; saying Unicode is a font.

### 1.7 Memory units

**Definition.** A **bit** (binary digit, 0 or 1) is the smallest unit of memory; a **byte** is 8 bits.

**Key facts**
1. 1 Nibble = 4 bits; 1 Byte = 8 bits.
2. 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB; 1 PB = 1024 TB.
3. One ASCII character occupies 1 byte.

**Rules.** Each step up multiplies by 2^10 = 1024.

**Worked example.** How many bytes in 2 MB? 2 x 1024 x 1024 = 2,097,152 bytes.

**Common errors.** Using 1000 instead of 1024 in textbook conversions; confusing bit (b) with byte (B).

> **🧠 Mnemonic — order of memory units**
> **Be Kind, My Great Teacher, Please**
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte
> P — Petabyte
> *Why it sticks:* each step is 1024 times the previous one; the sentence gives the order.

---

## Unit 2 — Emerging Trends

### 2.1 Artificial intelligence

**Definition.** **Artificial intelligence (AI)** is the capability of a machine to imitate intelligent human behaviour such as learning, reasoning and problem-solving.

**Key facts**
1. Applications: voice assistants, face recognition, recommendations, self-driving vehicles, medical diagnosis, chatbots.
2. Core ideas: learning from data, reasoning, perception, decision-making.
3. The Turing test (Alan Turing) asks whether a machine's replies can be told from a human's.

**Worked example.** A bank's fraud-detection system flags an unusual transaction by comparing it with learned spending patterns.

**Common errors.** Thinking AI equals robots; AI is software and robots may or may not use it.

### 2.2 Machine learning

**Definition.** **Machine learning (ML)** is a branch of AI in which systems learn patterns from data and improve without being explicitly programmed for each task.

**Key facts**
1. Types: **supervised** (labelled data), **unsupervised** (unlabelled data, finds groups), **reinforcement** (learns by reward and penalty).
2. Needs training data, a model and testing data.
3. Examples: spam filters, price prediction, product recommendation.

**Worked example.** Training on 1000 emails labelled spam/not-spam to classify a new email is supervised learning.

**Common errors.** Calling every AI system machine learning; confusing unsupervised learning with "no data".

> **🧠 Mnemonic — types of machine learning**
> **SUR**
> S — Supervised (teacher gives labels)
> U — Unsupervised (finds structure alone)
> R — Reinforcement (reward and punishment)
> *Why it sticks:* "Sur" (tune) — a student learns to sing with a teacher, alone, or by applause.

### 2.3 Natural language processing

**Definition.** **Natural language processing (NLP)** enables computers to understand, interpret and generate human language, spoken or written.

**Key facts**
1. Uses: machine translation, speech recognition, chatbots, sentiment analysis, autocorrect.
2. Challenges: ambiguity, context, idioms, many languages.

**Worked example.** Typing "Mausam kaisa hai" to a voice assistant: speech is converted to text, intent is identified (weather query) and a spoken answer is produced.

**Common errors.** Believing NLP only handles English.

### 2.4 Immersive experience

**Definition.** **Immersive experience** technologies blend digital content with, or replace, the user's real surroundings.

**Key facts**
1. **Virtual reality (VR)**: fully computer-generated environment, usually via a headset.
2. **Augmented reality (AR)**: digital objects overlaid on the real world (e.g. camera filters, furniture-preview apps).
3. Mixed reality combines both interactively.
4. Uses: gaming, training, education, virtual tours.

**Worked example.** Viewing how a sofa looks in your room through a phone camera is AR; touring a museum in a headset is VR.

**Common errors.** Mixing up AR (adds to real world) with VR (replaces it).

### 2.5 Robotics

**Definition.** **Robotics** is the branch dealing with the design, construction and use of robots, machines that sense, decide and act on their environment.

**Key facts**
1. Parts: sensors, controller, actuators, power supply.
2. Uses: manufacturing, surgery, space exploration, warehouses, drones.
3. Asimov's laws are fiction, not engineering standards.

**Worked example.** A warehouse robot uses a camera sensor to find a parcel, plans a path (controller) and moves its wheels (actuators).

**Common errors.** Assuming all robots look human.

### 2.6 Big data and its characteristics

**Definition.** **Big data** is data so large, fast or varied that traditional tools cannot store or process it.

**Key facts** (the "V"s)
1. **Volume**: enormous quantity.
2. **Velocity**: speed of generation and processing.
3. **Variety**: structured, semi-structured and unstructured forms.
4. **Veracity**: trustworthiness and quality.
5. **Value**: usefulness extracted. (Some books give only the first three or four.)

**Rules.** Typical tools: Hadoop, Spark.

**Worked example.** Social media posts (text, images, video) arriving every second display volume, velocity and variety.

**Common errors.** Defining big data only by size.

> **🧠 Mnemonic — characteristics of big data**
> **5 V's: VVVVV**
> V — Volume
> V — Velocity
> V — Variety
> V — Veracity
> V — Value
> *Why it sticks:* every item starts with V, "very big data".

### 2.7 Internet of things

**Definition.** The **Internet of Things (IoT)** is a network of physical objects embedded with sensors, software and connectivity that collect and exchange data over the internet.

**Key facts**
1. Examples: smart bulbs, wearable fitness bands, smart meters, connected cars.
2. Workflow: sensors collect, network transmits, cloud analyses, user or actuator acts.
3. Concerns: privacy and security.

**Worked example.** A soil-moisture sensor sends readings; the farmer's app triggers an irrigation pump when moisture is low.

**Common errors.** Believing IoT devices must be computers with screens.

### 2.8 Web of things

**Definition.** The **Web of Things (WoT)** uses web standards (HTTP, URLs, JSON) to let IoT devices be accessed and controlled through the web like web pages.

**Key facts**
1. IoT focuses on connecting devices; WoT focuses on the application layer using web technologies.
2. Gives each device a web address and a uniform way to use it.

**Worked example.** Opening a URL in a browser to switch a smart lamp on, rather than a custom app.

**Common errors.** Using IoT and WoT as exact synonyms.

### 2.9 Cloud computing and its services

**Definition.** **Cloud computing** delivers computing resources (servers, storage, software) over the internet on demand, with pay-per-use pricing.

**Key facts**
1. Service models: **IaaS** (infrastructure — virtual servers, storage), **PaaS** (platform — tools to build apps), **SaaS** (software — ready applications like Gmail).
2. Deployment models: public, private, hybrid.
3. Benefits: scalability, cost saving, accessibility; risks: dependence on the internet, data privacy.

**Worked example.** A start-up rents virtual servers (IaaS), a developer deploys code on a managed platform (PaaS), staff use hosted email (SaaS).

**Common errors.** Thinking "cloud" means data is stored nowhere physical.

> **🧠 Mnemonic — cloud service models**
> **I-P-S: Infrastructure, Platform, Software**
> I — IaaS: rent the hardware
> P — PaaS: rent the workshop
> S — SaaS: use the finished product
> *Why it sticks:* a flat -> a kitchen -> a served meal; as you go up you manage less.

### 2.10 Grid computing

**Definition.** **Grid computing** links many geographically scattered computers to work together as one virtual supercomputer on a large task.

**Key facts**
1. Machines are loosely coupled and may use idle time.
2. Uses: scientific simulations, weather modelling, protein folding.
3. Differs from cloud: grid pools resources for one big job, cloud sells services on demand.

**Worked example.** Thousands of volunteers' idle PCs jointly analysing telescope data.

**Common errors.** Equating grid and cloud computing.

### 2.11 Blockchain technology

**Definition.** A **blockchain** is a distributed, tamper-evident digital ledger in which records (blocks) are linked by cryptographic hashes.

**Key facts**
1. Each block holds data, a timestamp, its own hash and the previous block's hash.
2. Copies are held by many nodes; changes need agreement (consensus).
3. Uses: cryptocurrencies like Bitcoin, supply chains, land records.

**Worked example.** Altering block 5 changes its hash, which no longer matches the "previous hash" stored in block 6, so tampering is detected.

**Common errors.** Saying blockchain and Bitcoin are the same thing.

---

## Unit 3 — Introduction to Python

### 3.1 Features

**Definition.** **Python** is a high-level, interpreted, general-purpose programming language created by Guido van Rossum (first released 1991).

**Key facts**
1. Free and open source; cross-platform.
2. Easy, readable syntax; uses **indentation** to mark blocks.
3. Interpreted and dynamically typed; case-sensitive.
4. Large standard library; supports object-oriented and procedural styles.

**Worked example.**
```python
print("Hello, MP!")
```
Output: `Hello, MP!`

**Common errors.** Writing `Print` (capital P) — Python is case-sensitive and raises `NameError`.

### 3.2 Execution modes

**Definition.** Python runs in two modes: **interactive mode** (one statement at a time at the `>>>` prompt) and **script mode** (a saved `.py` file executed as a whole).

**Key facts**
1. Interactive mode shows results immediately, good for testing; work is not saved.
2. Script mode saves the program; run with `python file.py` or from IDLE's Run menu.

**Worked example.**
```python
>>> 5 + 3
8
>>> print("Hi")
Hi
```
In script mode `5 + 3` alone prints nothing; you must write `print(5 + 3)`.

**Common errors.** Expecting a bare expression to display output in script mode.

### 3.3 Variables and data types

**Definition.** A **variable** is a named location holding a value; its **data type** decides which values and operations are allowed.

**Key facts**
1. Identifier rules: letters, digits, underscore; cannot start with a digit; no spaces; not a keyword (`if`, `for`, `while`, `True` ...).
2. Types: `int`, `float`, `complex`, `bool`, `str`, `list`, `tuple`, `dict`, `set`, `NoneType`.
3. Mutable: list, dict, set. Immutable: int, float, str, tuple, bool.
4. Check type with `type()`; identity with `id()`.

**Worked example.**
```python
a = 10
b = 3.5
c = "Ravi"
d = True
print(type(a), type(b), type(c), type(d))
```
Output: `<class 'int'> <class 'float'> <class 'str'> <class 'bool'>`

**Common errors.** Naming a variable `2marks` or `my-name`; assuming a variable must be declared with a type.

### 3.4 Operators

**Definition.** An **operator** is a symbol that performs an operation on **operands**.

**Key facts**
1. Arithmetic: `+ - * / // % **` (`/` true division, `//` floor division, `%` remainder, `**` power).
2. Relational: `== != > < >= <=`.
3. Logical: `and or not`.
4. Assignment: `= += -= *= /= //= %= **=`.
5. Membership `in`, `not in`; identity `is`, `is not`.

**Rules.** Precedence (high to low): `()`, `**`, unary `+ -`, `* / // %`, `+ -`, comparisons, `not`, `and`, `or`.

**Worked example.**
```python
print(17 / 5, 17 // 5, 17 % 5, 2 ** 5)
x = 5
x += 3
print(x, 3 < 5 and 5 < 4, 'a' in "cat")
```
Output:
```
3.4 3 2 32
8 False True
```

**Common errors.** Using `=` instead of `==` in a condition; expecting `/` to give an integer.

> **🧠 Mnemonic — Python arithmetic operators**
> **A-S-M-D-F-R-P**
> A — Add `+`, S — Subtract `-`, M — Multiply `*`
> D — Divide `/`, F — Floor divide `//`
> R — Remainder `%`, P — Power `**`
> *Why it sticks:* remember "Add, Subtract, Multiply, Divide, Floor, Remainder, Power" as one lap round the operator keys.

### 3.5 Expressions

**Definition.** An **expression** is a combination of operands, operators and function calls that evaluates to a value; a **statement** is an instruction that does something.

**Key facts**
1. Evaluated by precedence; same-level operators go left to right (except `**`, right to left).
2. Mixed `int` and `float` give a `float`.

**Worked example.** `2 + 3 * 4 ** 2 // 8 - 1`: `4**2 = 16`; `3*16 = 48`; `48//8 = 6`; `2 + 6 - 1 = 7`. Python prints `7`.

**Common errors.** Reading `-2 ** 2` as 4; it is -4.

> **🧠 Mnemonic — operator precedence**
> **PEMDAS-like "P-E-M-D-A-S"**
> P — Parentheses
> E — Exponent `**`
> M, D — Multiply, Divide (also `//`, `%`)
> A, S — Add, Subtract
> *Why it sticks:* "Please Excuse My Dear Aunt Sally" — the standard BODMAS cousin.

### 3.6 Input/output

**Definition.** `input()` reads a line from the keyboard as a **string**; `print()` displays output.

**Key facts**
1. `print(a, b, sep=", ", end="!")` controls separator and ending.
2. `input("prompt")` always returns `str`.

**Worked example.**
```python
name = input("Name: ")      # user types Asha
print("Hello", name)
print("A", "B", sep="-", end="!\n")
```
Output:
```
Name: Asha
Hello Asha
A-B!
```

**Common errors.** Adding two `input()` values without converting: `"2" + "3"` gives `"23"`.

### 3.7 Type conversion

**Definition.** **Type conversion** changes a value from one type to another; **implicit** (done automatically) or **explicit** (type casting with `int()`, `float()`, `str()`).

**Key facts**
1. `int(3.9)` gives 3 (truncates); `float(4)` gives 4.0; `str(25)` gives `'25'`.
2. `int("abc")` raises `ValueError`.
3. `bool(0)`, `bool("")` are `False`; other values `True`.

**Worked example.**
```python
a = int(input("First: "))   # 4
b = int(input("Second: "))  # 6
print(a + b, 4 + 2.5)
```
Output: `10 6.5` (implicit: int becomes float).

**Common errors.** `int("3.5")` raises an error; use `int(float("3.5"))`.

### 3.8 Control flow — if-else, for, while

**Definition.** **Control flow** decides which statements run and how often: **selection** (`if`), **iteration** (`for`, `while`).

**Key facts**
1. `if / elif / else` chooses one branch; a block ends when indentation ends; colon `:` is compulsory.
2. `for i in range(start, stop, step)` — stop is excluded.
3. `while` repeats while its condition is true; `break` exits, `continue` skips to the next iteration.

**Worked example.**
```python
marks = 72
if marks >= 75:
    print("Distinction")
elif marks >= 33:
    print("Pass")
else:
    print("Fail")

for i in range(1, 10, 3):
    print(i, end=" ")
print()
n = 3
while n > 0:
    print(n, end=" ")
    n -= 1
```
Output:
```
Pass
1 4 7 
3 2 1 
```

**Common errors.** Forgetting `:` or indentation; expecting `range(5)` to include 5; infinite loop from not updating the counter.

> **🧠 Mnemonic — parts of a range()**
> **R(S, E, S) = Start, End(excluded), Step**
> S — Start (included, default 0)
> E — End (excluded)
> S — Step (default 1)
> *Why it sticks:* "Stop before the stop" — the end value is never reached.

### 3.9 Strings

**Definition.** A **string** is an immutable sequence of characters in quotes.

**Key facts**
1. Indexing from 0 (forward) and -1 (backward); slicing `s[a:b:c]`.
2. Operators: `+` joins, `*` repeats, `in` tests membership.
3. Methods: `len()`, `upper()`, `lower()`, `title()`, `count()`, `find()`, `replace()`, `split()`, `strip()`, `isalpha()`, `isdigit()`.
4. Strings cannot be changed in place.

**Worked example.**
```python
s = "Informatics"
print(s[0], s[-1], s[2:6], s[::-1])
print(len(s), s.upper(), s.count("i"))
print("a,b,c".split(","))
```
Output:
```
I s form scitamrofnI
11 INFORMATICS 1
['a', 'b', 'c']
```
(`count("i")` is 1: only the lowercase `i` before `c` matches; the capital `I` is a different character.)

**Common errors.** `s[0] = 'X'` raises `TypeError`; forgetting that slice end is excluded.

### 3.10 Lists

**Definition.** A **list** is an ordered, mutable sequence written in square brackets.

**Key facts**
1. Can hold mixed types; indexing and slicing like strings.
2. Methods: `append()`, `insert()`, `extend()`, `remove()`, `pop()`, `sort()`, `reverse()`, `index()`, `count()`; functions `len()`, `min()`, `max()`, `sum()`.
3. `+` concatenates; `*` repeats.

**Worked example.**
```python
L = [10, 20, 30]
L.append(40)
L.insert(1, 15)
L.remove(30)
print(L, len(L), sum(L))
L.sort(reverse=True)
print(L, L.pop())
```
Output:
```
[10, 15, 20, 40] 4 85
[40, 20, 15, 10] 10
```

**Common errors.** Believing `L.sort()` returns the list (it returns `None`); copying with `B = A` shares the same list.

> **🧠 Mnemonic — list methods that add and remove**
> **A-I-E adds; R-P-D removes**
> A — append (end), I — insert (position), E — extend (many)
> R — remove (value), P — pop (index), D — `del` (index/slice)
> *Why it sticks:* vowels "A-I-E" add in; consonants "R-P-D" take out.

### 3.11 Tuples

**Definition.** A **tuple** is an ordered, **immutable** sequence written in parentheses.

**Key facts**
1. A single-element tuple needs a comma: `(5,)`.
2. Supports indexing, slicing, `+`, `*`, `len()`, `count()`, `index()`.
3. Faster and safer for fixed data; can be unpacked.

**Worked example.**
```python
t = (3, 7, 3, 9)
print(t[1], t.count(3), t + (1,))
a, b, c, d = t
print(a + d)
```
Output:
```
7 2 (3, 7, 3, 9, 1)
12
```

**Common errors.** `t[0] = 5` raises `TypeError`; writing `(5)` and expecting a tuple.

### 3.12 Dictionaries

**Definition.** A **dictionary** is an unordered-by-key (insertion-ordered in modern Python), mutable collection of **key : value** pairs in braces.

**Key facts**
1. Keys are unique and immutable; values can be anything.
2. Access `d[key]` (KeyError if absent) or `d.get(key, default)`.
3. Methods: `keys()`, `values()`, `items()`, `update()`, `pop()`, `del`.

**Worked example.**
```python
d = {"Ram": 80, "Sita": 92}
d["Gita"] = 75
print(d["Sita"], d.get("Hari", "NA"), len(d))
for k, v in d.items():
    print(k, v)
```
Output:
```
92 NA 3
Ram 80
Sita 92
Gita 75
```

**Common errors.** Using a list as a key; indexing by position.

### 3.13 Functions

**Definition.** A **function** is a named, reusable block of code defined with `def`, optionally taking parameters and returning a value.

**Key facts**
1. Syntax: `def name(params): ... return value`.
2. Types: built-in (`len`, `max`), module functions (`math.sqrt`), user-defined.
3. Parameters can have defaults; arguments may be positional or keyword.
4. Variables inside a function are **local**; `global` declares module scope. A function without `return` gives `None`.

**Worked example.**
```python
def area(l, b=2):
    return l * b

print(area(5, 4), area(5), area(b=3, l=2))
import math
print(math.sqrt(49), math.pow(2, 3))
```
Output:
```
20 10 6
7.0 8.0
```

**Common errors.** Using `print` instead of `return` and then trying to reuse the value; non-default parameters after default ones.

### 3.14 Debugging

**Definition.** **Debugging** is finding and removing errors (bugs) in a program.

**Key facts**
1. **Syntax error**: breaks language rules; program will not run (missing colon).
2. **Runtime error (exception)**: occurs while running (`ZeroDivisionError`, `ValueError`).
3. **Logical error**: runs but gives wrong result (using `+` for `*`).
4. Techniques: read the traceback, use `print()` tracing, test with sample inputs, dry-run.

**Worked example.**
```python
avg = (a + b + c) / 3   # NameError if a is undefined
print(10 / 0)           # ZeroDivisionError: division by zero
```
Fix the first by defining `a, b, c`; guard the second with an `if` check.

**Common errors.** Ignoring the line number in the traceback; confusing logical errors (no message) with syntax errors.

> **🧠 Mnemonic — types of programming errors**
> **SRL**
> S — Syntax (grammar broken, won't start)
> R — Runtime (crashes midway)
> L — Logical (runs, answer wrong)
> *Why it sticks:* "Spelling, Running, Logic" — three stages where a bug can show itself.

---

## Unit 4 — Database Concepts

### 4.1 Database and DBMS

**Definition.** A **database** is an organised collection of related data. A **database management system (DBMS)** is software that creates, stores, retrieves and manages databases (e.g. MySQL, Oracle, PostgreSQL, SQLite).

**Key facts**
1. File-system problems solved by a DBMS: data redundancy, inconsistency, difficult access, no sharing control, weak security.
2. Advantages: reduced redundancy, data integrity, security, concurrent access, backup and recovery.
3. Users: database administrator, application programmer, end user.
4. A **query** is a request for data; **schema** is the structure, **instance** is the data at a moment.

**Worked example.** A school keeps student details in separate class registers (redundant addresses, mismatched spellings). One STUDENT table in a DBMS stores each address once and every department reads the same record.

**Common errors.** Calling MySQL a database (it is a DBMS); saying a DBMS removes all duplication (it reduces it).

### 4.2 Relational data model — relation, tuple, attribute, domain, degree, cardinality

**Definition.** In the **relational model** data is stored in **relations** (tables) made of rows and columns.

**Key facts**
1. **Relation**: a table. **Tuple**: a row (record). **Attribute**: a column (field).
2. **Domain**: the set of permitted values of an attribute (e.g. marks 0-100).
3. **Degree**: number of attributes (columns). **Cardinality**: number of tuples (rows).
4. Properties: each cell holds one atomic value; rows are unique; column order and row order do not matter.

**Worked example.** Table STUDENT(RollNo, Name, Class, Marks) with 5 rows: degree = 4, cardinality = 5. Domain of Class could be {11, 12}.

**Common errors.** Swapping degree and cardinality; counting the header row as a tuple.

> **🧠 Mnemonic — relational terms**
> **Degree = columns, Cardinality = rows**
> Relation — table
> Tuple — row
> Attribute — column
> Degree — number of columns
> Cardinality — number of rows
> *Why it sticks:* "Degree" and "Down" both start with D: degree counts the columns going across the header, while Cardinality is the Count of rows.

### 4.3 Keys — candidate, primary, alternate, foreign

**Definition.** A **key** is an attribute (or set) used to identify tuples uniquely or to link tables.

**Key facts**
1. **Candidate key**: any attribute/set that can uniquely identify every tuple.
2. **Primary key**: the candidate key chosen to identify rows; cannot be NULL or repeated.
3. **Alternate key**: candidate keys not chosen as primary.
4. **Foreign key**: an attribute in one table that refers to the primary key of another table (may repeat or be NULL); it links tables.

**Worked example.** STUDENT(RollNo, AadhaarNo, Name, ClassCode). Candidate keys: RollNo, AadhaarNo. Choose RollNo as primary; AadhaarNo becomes the alternate key. In ENROL(RollNo, SubjectCode), RollNo is a foreign key referring to STUDENT.

**Common errors.** Thinking a table can have several primary keys; saying a foreign key must be unique.

> **🧠 Mnemonic — keys, from broad to narrow**
> **C -> P + A; F links**
> C — Candidate: all possible unique identifiers
> P — Primary: the one chosen
> A — Alternate: the leftover candidates
> F — Foreign: the link to another table's primary key
> *Why it sticks:* candidates stand for election; one becomes president (primary), the rest are alternates, a foreign key is an ambassador.

---

## Unit 5 — Structured Query Language (SQL)

Sample table used below: `STUDENT(RollNo, Name, Class, Marks, City)`

| RollNo | Name | Class | Marks | City |
|---|---|---|---|---|
| 1 | Asha | 11 | 85 | Bhopal |
| 2 | Ravi | 11 | 72 | Indore |
| 3 | Meena | 12 | 90 | Bhopal |
| 4 | Imran | 12 | 66 | Jabalpur |
| 5 | Neha | 11 | 72 | Indore |

### 5.1 Data types

**Definition.** A **data type** fixes the kind of value a column may hold.

**Key facts**
1. `INT` — whole numbers. `FLOAT` / `DECIMAL(m,d)` — real numbers; `DECIMAL(6,2)` holds up to 4 digits before and 2 after the point.
2. `CHAR(n)` — fixed-length text (padded); `VARCHAR(n)` — variable length up to n.
3. `DATE` — `'YYYY-MM-DD'`.
4. Text and date literals are enclosed in single quotes.

**Worked example.** A name column: `Name VARCHAR(30)`; a fixed code such as 'MP': `State CHAR(2)`; fee `DECIMAL(8,2)`.

**Common errors.** Using CHAR for variable text; quoting numbers needlessly or omitting quotes on text.

### 5.2 DDL and DML

**Definition.** **DDL (Data Definition Language)** commands define and change the structure of database objects; **DML (Data Manipulation Language)** commands add, change, delete and retrieve data.

**Key facts**
1. DDL: `CREATE`, `ALTER`, `DROP` (also `TRUNCATE`).
2. DML: `INSERT`, `UPDATE`, `DELETE`, `SELECT` (SELECT is often grouped as DQL).
3. SQL is not case-sensitive for keywords; each statement ends with a semicolon.

**Worked example.** Creating a table is DDL; adding a row to it is DML.

**Common errors.** Calling `DELETE` a DDL command (it is DML and removes rows; `DROP` removes the whole table).

> **🧠 Mnemonic — DDL vs DML commands**
> **C-A-D defines; I-U-D-S manipulates**
> DDL — Create, Alter, Drop
> DML — Insert, Update, Delete, Select
> *Why it sticks:* "CAD" builds the structure like a drawing; "I USD" (Insert, Update, Delete, Select) works with the contents.

### 5.3 CREATE, ALTER, DROP

**Definition.** `CREATE` makes a new database or table, `ALTER` modifies a table's structure, `DROP` deletes a table or database permanently.

**Key facts**
1. `CREATE DATABASE school;` then `USE school;`.
2. Constraints: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `DEFAULT`.
3. `ALTER TABLE ... ADD / MODIFY / DROP COLUMN`.
4. `DROP TABLE` loses structure and data.

**Worked example.**
```sql
CREATE TABLE STUDENT (
  RollNo INT PRIMARY KEY,
  Name VARCHAR(30) NOT NULL,
  Class INT,
  Marks INT DEFAULT 0,
  City VARCHAR(20)
);
ALTER TABLE STUDENT ADD Email VARCHAR(40);
ALTER TABLE STUDENT MODIFY City VARCHAR(30);
ALTER TABLE STUDENT DROP COLUMN Email;
DROP TABLE STUDENT;
```
Result: table created, column added, widened, removed, and finally the table is deleted.

**Common errors.** Running `DROP TABLE` when only rows should be removed; missing the comma between column definitions.

### 5.4 INSERT, UPDATE, DELETE

**Definition.** `INSERT` adds rows, `UPDATE` changes existing values, `DELETE` removes rows.

**Key facts**
1. `INSERT INTO t VALUES (...)` or with a column list.
2. `UPDATE t SET col = value WHERE condition;`
3. `DELETE FROM t WHERE condition;`
4. Without `WHERE`, UPDATE and DELETE affect every row.

**Worked example.**
```sql
INSERT INTO STUDENT VALUES (1, 'Asha', 11, 85, 'Bhopal');
INSERT INTO STUDENT (RollNo, Name, Class) VALUES (6, 'Karan', 11);
UPDATE STUDENT SET Marks = Marks + 5 WHERE RollNo = 4;
DELETE FROM STUDENT WHERE RollNo = 6;
```
After the update Imran's marks become 71 (from the sample table); the row for Karan is removed.

**Common errors.** Forgetting `WHERE` (all rows changed or deleted); mismatching the number of values and columns.

### 5.5 SELECT with WHERE, ORDER BY, DISTINCT

**Definition.** `SELECT` retrieves data. `WHERE` filters rows, `ORDER BY` sorts the result, `DISTINCT` removes duplicate values.

**Key facts**
1. `SELECT *` gives all columns.
2. `WHERE` conditions use relational operators, `AND`, `OR`, `NOT`, `BETWEEN`, `IN`, `LIKE` (`%` any characters, `_` one character), `IS NULL`.
3. `ORDER BY col [ASC|DESC]`; default is ascending.
4. Aliases: `AS`.

**Worked example.**
```sql
SELECT Name, Marks FROM STUDENT WHERE Class = 11 ORDER BY Marks DESC;
```
Output:
```
Asha   85
Ravi   72
Neha   72
```
```sql
SELECT DISTINCT City FROM STUDENT;
```
Output: Bhopal, Indore, Jabalpur.
```sql
SELECT Name FROM STUDENT WHERE Name LIKE 'M%' OR Marks BETWEEN 66 AND 72;
```
Output: Ravi, Meena, Imran, Neha.

**Common errors.** Writing `= NULL` instead of `IS NULL`; using `WHERE` to filter groups (that is `HAVING`).

> **🧠 Mnemonic — order in which clauses are written**
> **S-F-W-G-H-O**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* the sentence "Some Fine Women Give Honest Orders" follows the same letters.

### 5.6 Aggregate functions

**Definition.** **Aggregate functions** work on a set of rows and return one value.

**Key facts**
1. `COUNT(*)` counts rows; `COUNT(col)` counts non-NULL values.
2. `SUM()`, `AVG()`, `MIN()`, `MAX()`.
3. They ignore NULLs (except `COUNT(*)`).

**Worked example.**
```sql
SELECT COUNT(*), SUM(Marks), AVG(Marks), MIN(Marks), MAX(Marks) FROM STUDENT;
```
Output: `5  385  77  66  90` (385 / 5 = 77).

**Common errors.** Using aggregates in `WHERE`; mixing a plain column with an aggregate without `GROUP BY`.

### 5.7 GROUP BY and HAVING

**Definition.** `GROUP BY` collects rows with equal values into groups so that aggregates are computed per group; `HAVING` filters those groups.

**Key facts**
1. `WHERE` filters rows before grouping; `HAVING` filters groups after.
2. Columns in SELECT must be grouped columns or aggregates.

**Worked example.**
```sql
SELECT City, COUNT(*), AVG(Marks) FROM STUDENT GROUP BY City HAVING COUNT(*) > 1;
```
Output:
```
Bhopal  2  87.5
Indore  2  72
```
Jabalpur has one row, so it is dropped by HAVING.

**Common errors.** Putting an aggregate condition in `WHERE`.

### 5.8 Joins (introductory)

**Definition.** A **join** combines rows from two tables using a related column.

**Key facts**
1. **Cartesian product**: every row of one with every row of the other (m x n rows).
2. **Equi-join / inner join**: matches rows where the linked columns are equal.
3. Use table prefixes or aliases to avoid ambiguity.

**Worked example.** With `FEES(RollNo, Paid)` having rows (1, 5000), (2, 4500):
```sql
SELECT S.Name, F.Paid FROM STUDENT S, FEES F WHERE S.RollNo = F.RollNo;
```
Output:
```
Asha  5000
Ravi  4500
```
Without the `WHERE` link, the result would be 5 x 2 = 10 rows (Cartesian product).

**Common errors.** Forgetting the join condition; picking a column whose name is in both tables without a prefix.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Machine cycle | FDE | Fetch, Decode, Execute |
| 2 | OS functions | PMFDS | Process, Memory, File, Device, Security/UI management |
| 3 | Number-system bases | B-O-D-H = 2-8-10-16 | Binary 2, Octal 8, Decimal 10, Hexadecimal 16 |
| 4 | Memory units | Be Kind, My Great Teacher, Please | Byte, Kilobyte, Megabyte, Gigabyte, Terabyte, Petabyte |
| 5 | Types of ML | SUR | Supervised, Unsupervised, Reinforcement |
| 6 | Characteristics of big data | VVVVV | Volume, Velocity, Variety, Veracity, Value |
| 7 | Cloud service models | I-P-S | IaaS, PaaS, SaaS |
| 8 | Arithmetic operators | A-S-M-D-F-R-P | Add, Subtract, Multiply, Divide, Floor, Remainder, Power |
| 9 | Operator precedence | PEMDAS | Parentheses, Exponent, Multiply/Divide, Add/Subtract |
| 10 | range() arguments | R(S, E, S) | Start, End (excluded), Step |
| 11 | List add/remove methods | A-I-E adds; R-P-D removes | append, insert, extend; remove, pop, del |
| 12 | Types of errors | SRL | Syntax, Runtime, Logical |
| 13 | Relational terms | Degree = columns, Cardinality = rows | Relation table, tuple row, attribute column |
| 14 | Keys | C -> P + A; F links | Candidate, Primary, Alternate, Foreign |
| 15 | DDL vs DML | CAD / IUDS | Create, Alter, Drop; Insert, Update, Delete, Select |
| 16 | SQL clause order | SFWGHO | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |

---

## Sources

- NCERT / CBSE-aligned *Informatics Practices*, Class XI (MP Text Book Corporation edition).
- Python 3 documentation (python.org) for language behaviour and outputs.
- Parent syllabus: `../MP_Class-11_Commerce.md` §4.5.

> ⚠️ Unverified — exact chapter order and sub-topic wording in the MP Text Book Corporation edition were not available; headings follow the syllabus list in §4.5.
