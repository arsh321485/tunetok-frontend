---
notes_for: school|MZ|Class-11|Science-PCM
board: MBSE
board_full: Mizoram Board of School Education (MBSE)
level: Class 11 (Senior Secondary; optional fourth subject for PCM)
subject: Computer Science
textbook: Computer Science, Class XI (NCERT); Computer Science with Python XI (Sumita Arora); Computer Science Class XI (CBSE)
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-12
---
# Mizoram Board (MBSE) Class 11 — Computer Science: Complete Study Notes
*Based on the syllabus in `../MZ_Class-11_Science-PCM.md` §3.6 · Textbook: Computer Science, Class XI (NCERT)*

## How to use these notes
Three units follow the MBSE table: I Computer Systems and Organisation 15, II Computational Thinking and Programming – 1 40, III Cyber Safety, Society, Law and Ethics 15; theory 70 plus practical 10 (Python programming 8, viva 2). Every listed sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a brain-symbol mnemonic where a list exists. Code is Python 3. Mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — the syllabus file lists the unit content as running text; the sub-topic split below follows that text with standard NCERT/CBSE Class XI Computer Science explanations.

---

## Unit I — Computer Systems and Organisation (15 marks)

### 1.1 Computer system overview and organisation

**Definition.** A **computer** is an electronic device that accepts data (input), processes it under stored instructions and produces information (output). A **computer system** is hardware plus software.

**Key facts**
1. Characteristics: speed, accuracy, diligence, versatility, storage, no intelligence of its own.
2. Von Neumann architecture: input unit, CPU (ALU + control unit + registers), memory, output unit; stored-program concept.
3. Data flow: input → memory ↔ CPU → output.
4. Generations: vacuum tube, transistor, integrated circuit, microprocessor (VLSI), AI.

**Rules.** Data = raw facts; information = processed data.

**Worked example.** Marks of students are data; their average and rank are information produced by processing.

**Common errors.** Saying a computer can think; mixing data with information.

> **🧠 Mnemonic — Computer functions**
> **IPO + S: "Input, Process, Output, Store"**
> I — Input
> P — Process
> O — Output
> S — Store
> *Why it sticks:* the four verbs describe all computing.

### 1.2 Input and output units

**Definition.** **Input devices** feed data into the computer; **output devices** present results.

**Key facts**
1. Input: keyboard, mouse, scanner, microphone, touchscreen, barcode reader, OMR, OCR, MICR, webcam, joystick, biometric sensors.
2. Output: monitor (CRT, LCD, LED), printers (dot-matrix, inkjet, laser — impact vs non-impact), plotter, speaker, projector.
3. Soft copy (screen) vs hard copy (paper).
4. Printer speed: pages per minute; resolution: dpi.

**Rules.** A touchscreen is both input and output.

**Worked example.** A bank cheque is read by MICR; a shop's product by barcode reader.

**Common errors.** Classing a scanner as an output device.

> **🧠 Mnemonic — Direction of data**
> **"In goes in, Out goes out"**
> Keyboard, mouse → input; monitor, printer → output
> *Why it sticks:* names say it.

### 1.3 Central Processing Unit (CPU)

**Definition.** The **CPU** is the brain of the computer that fetches, decodes and executes instructions.

**Key facts**
1. Parts: ALU (arithmetic and logical operations), CU (control unit, directs operations), registers (small fast storage: accumulator, program counter, instruction register).
2. Machine cycle: fetch → decode → execute → store.
3. Speed measured in Hz (GHz); factors: clock speed, cores, cache.
4. Microprocessor is a CPU on a single chip; examples include Intel and ARM.

**Rules.** One clock cycle is the smallest unit of CPU time; instructions per second (MIPS) measures speed.

**Worked example.** A 3 GHz CPU performs 3 × 10⁹ cycles per second.

**Common errors.** Saying the CPU stores files permanently.

> **🧠 Mnemonic — Instruction cycle**
> **"FDES" — "Fast Dogs Eat Snacks"**
> F — Fetch
> D — Decode
> E — Execute
> S — Store
> *Why it sticks:* a silly sentence in the correct order.

### 1.4 Memory: primary, cache and secondary storage

**Definition.** **Memory** stores data and instructions. Primary memory (RAM, ROM) is directly accessed by the CPU; **cache** is a small, very fast memory between CPU and RAM; secondary storage is permanent.

**Key facts**
1. RAM: volatile, read/write, SRAM (cache) and DRAM (main). ROM: non-volatile, stores BIOS; PROM, EPROM, EEPROM.
2. Hierarchy (fast/small/costly to slow/large/cheap): registers → cache → RAM → secondary storage.
3. Secondary: HDD (magnetic), SSD (flash), optical (CD, DVD, Blu-ray), pen drive, memory card; tape for archives.
4. Units: 1 byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.

**Rules.** Access speed: Registers > Cache > RAM > SSD > HDD.

**Worked example.** 2 GB = 2 × 1024 MB = 2048 MB = 2 × 1024 × 1024 KB.

**Common errors.** Calling ROM volatile; saying cache is larger than RAM.

> **🧠 Mnemonic — Memory hierarchy**
> **"Real Cats Run Slowly"**
> R — Registers
> C — Cache
> R — RAM
> S — Secondary
> *Why it sticks:* fastest to slowest, same order as the CPU looks.

### 1.5 System software and application software; software libraries

**Definition.** **System software** manages hardware (OS, language processors, utilities, device drivers); **application software** does user tasks.

**Key facts**
1. OS functions: process, memory, file, device management, user interface (e.g. Windows, Linux, Android).
2. Language processors: assembler, compiler (whole program, reports all errors), interpreter (line by line; Python).
3. Application software: general purpose (word processor, spreadsheet, presentation), specific purpose (railway reservation, payroll), custom-built.
4. **Software library:** pre-written collection of functions/modules that can be reused (math, random in Python).
5. Free and open source (FOSS) vs proprietary; freeware vs shareware.

**Rules.** Compiler translates the whole source to object code; interpreter executes one statement at a time.

**Worked example.** Python's `math.sqrt(25)` is a library function that returns 5.0.

**Common errors.** Calling Linux an application.

> **🧠 Mnemonic — Translators**
> **"Assemble, Compile, Interpret" — ACI**
> A — Assembler (assembly → machine)
> C — Compiler (high-level → machine, whole)
> I — Interpreter (line by line)
> *Why it sticks:* simple 3-step list of translators.

### 1.6 Data representation: decimal, binary, octal and hexadecimal number systems

**Definition.** A **number system** with base (radix) b uses b digits (0 to b − 1); the value of a digit depends on position.

**Key facts**
1. Decimal base 10 (0-9); binary base 2 (0, 1); octal base 8 (0-7); hexadecimal base 16 (0-9, A=10, B=11, C=12, D=13, E=14, F=15).
2. Positional value: digit × baseᵖᵒˢⁱᵗⁱᵒⁿ.
3. 1 hex digit = 4 bits; 1 octal digit = 3 bits.

**Rules.** Binary 1011 = 8 + 0 + 2 + 1 = 11.

**Worked example.** (1F)₁₆ = 1×16 + 15 = 31.

**Common errors.** Using digits 8 or 9 in an octal number.

> **🧠 Mnemonic — Bases**
> **"Binary 2, Octal 8, Decimal 10, Hex 16 — Bad Oranges Don't Help"**
> B — Binary base 2; O — Octal base 8; D — Decimal base 10; H — Hexadecimal base 16
> *Why it sticks:* bases increase 2, 8, 10, 16.

### 1.7 Number conversions

**Definition.** **Conversion** changes the representation of a number from one base to another without changing its value.

**Key facts**
1. Decimal → binary: repeated division by 2, read remainders upward.
2. Binary → decimal: sum of place values.
3. Binary ↔ octal: group 3 bits; binary ↔ hex: group 4 bits.
4. Decimal fraction → binary: repeated multiplication by 2; record integer parts.
5. Octal/hex → decimal: positional expansion.

**Rules.** Group from the binary point outward (pad zeros).

**Worked example.** 45₁₀: 45÷2 = 22 r1; 22÷2 = 11 r0; 11÷2 = 5 r1; 5÷2 = 2 r1; 2÷2 = 1 r0; 1÷2 = 0 r1 → 101101₂. 101101₂ → octal 55 (101 101), hex 2D (0010 1101).

**Common errors.** Reading remainders in the wrong direction.

> **🧠 Mnemonic — Decimal to binary**
> **"Divide by two, read from the top (last remainder first)"**
> *Why it sticks:* the bottom remainder is the leftmost digit.

### 1.8 Encoding schemes: ASCII, ISCII, Unicode

**Definition.** An **encoding scheme** assigns a number (code) to each character.

**Key facts**
1. ASCII: 7 bits, 128 characters (extended ASCII 8 bits, 256); 'A' = 65, 'a' = 97, '0' = 48, space = 32.
2. ISCII: Indian Script Code for Information Interchange, 8-bit, for Indian languages (1991 BIS).
3. Unicode: universal standard; UTF-8, UTF-16, UTF-32; covers almost all scripts and emoji.
4. Python: `ord('A')` gives 65; `chr(97)` gives 'a'.

**Rules.** Lowercase = uppercase + 32 in ASCII.

**Worked example.** ASCII of 'D' = 65 + 3 = 68 = 1000100₂.

**Common errors.** Saying ASCII covers all languages.

> **🧠 Mnemonic — ASCII anchors**
> **"A is 65, a is 97, zero is 48" — "A-65, a-97, 0-48"**
> *Why it sticks:* three anchors reconstruct the whole table.

### 1.9 Boolean logic: development, binary-valued quantities, logical operations

**Definition.** **Boolean logic** (George Boole) deals with variables that take only true (1) or false (0).

**Key facts**
1. Basic operations: AND (Y = A·B; 1 only if both are 1), OR (Y = A + B; 1 if any is 1), NOT (Y = A′).
2. Derived: NAND, NOR, XOR, XNOR; NAND and NOR are universal gates.
3. Truth table of AND: 00→0, 01→0, 10→0, 11→1; OR: 00→0, others 1; XOR: 1 when inputs differ.
4. Laws: De Morgan's (A·B)′ = A′ + B′; (A + B)′ = A′ · B′; identity, null, idempotent, complement, distributive.

**Rules.** A + A′ = 1; A · A′ = 0.

**Worked example.** Y = A·B + C with A=1, B=0, C=1: Y = 0 + 1 = 1.

**Common errors.** Confusing OR with XOR.

> **🧠 Mnemonic — Gate behaviour**
> **"AND is All, OR is Any, NOT is Opposite"**
> AND — 1 only if all inputs 1
> OR — 1 if any input 1
> NOT — flips the input
> *Why it sticks:* the first word of each gate describes its rule.

---

## Unit II — Computational Thinking and Programming – 1 (40 marks)

### 2.1 Problem-solving cycle and designing algorithms

**Definition.** An **algorithm** is a finite sequence of well-defined steps to solve a problem. A **flowchart** is its graphical form.

**Key facts**
1. Problem-solving steps: analyse the problem, develop algorithm, code, test and debug, document.
2. Properties of an algorithm: finiteness, definiteness, input, output, effectiveness.
3. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow).
4. Pseudocode: informal, language-like description.
5. Decomposition: break a big problem into small ones.

**Rules.** Test an algorithm with sample inputs (dry run).

**Worked example.** Largest of two numbers: Start; read A, B; if A > B print A else print B; Stop.

**Common errors.** Infinite loops with no termination condition; writing algorithms that are ambiguous.

> **🧠 Mnemonic — Problem-solving steps**
> **"All Dogs Can Take Dinner" — Analyse, Develop, Code, Test, Document**
> A — Analyse; D — Design algorithm; C — Code; T — Test and debug; D — Document
> *Why it sticks:* a short sentence for the cycle.

### 2.2 Getting started with Python: pluses and minuses; default distribution; Jupyter Notebook and Spyder IDE

**Definition.** **Python** is a high-level, interpreted, general-purpose language created by Guido van Rossum (1991).

**Key facts**
1. Pluses: readable syntax, free and open source, large libraries, portable, dynamically typed, interactive mode.
2. Minuses: slower than compiled languages, not ideal for mobile/memory-critical code, runtime errors appear only when executed.
3. Modes: interactive (>>> prompt) and script mode (.py file).
4. Default distribution (python.org) provides IDLE; Anaconda includes **Jupyter Notebook** (browser cells for code and text) and **Spyder IDE** (editor, console, variable explorer).
5. `print("Hello")` is the first program.

**Rules.** Python is case sensitive; indentation defines blocks.

**Worked example.** In interactive mode `>>> 2 + 3` returns 5.

**Common errors.** Mixing tabs and spaces; saving script without .py.

> **🧠 Mnemonic — Python advantages**
> **"Easy, Free, Portable, Rich"** — EFPR
> E — Easy to read; F — Free; P — Portable; R — Rich libraries
> *Why it sticks:* four adjectives, one phrase.

### 2.3 Python fundamentals: character set, tokens, barebones of a program, variables and assignments, simple input/output

**Definition.** A **token** is the smallest unit of a program: keywords, identifiers, literals, operators, punctuators.

**Key facts**
1. Character set: letters, digits, special symbols, whitespace.
2. Keywords (reserved): `if`, `else`, `for`, `while`, `def`, `True`, `None`, etc.
3. Identifier rules: letters, digits, underscore; cannot start with a digit; cannot be a keyword; case sensitive.
4. Literals: numeric, string, Boolean, None. Comments with `#`.
5. Variable: named reference to an object; assignment `x = 5`; multiple `a, b = 1, 2`; swapping `a, b = b, a`.
6. I/O: `input()` returns a string; convert with `int()`, `float()`; `print(a, b, sep=",", end="")`.

**Rules.** Names such as `my_var` valid; `2var`, `my-var`, `class` invalid.

**Worked example.** `n = int(input("Enter: "))` then `print("Square =", n*n)`; for 4 prints Square = 16.

**Common errors.** Forgetting that `input()` returns text so "2"+"3" = "23".

> **🧠 Mnemonic — Python tokens**
> **"Kids Ignore Little Open Pencils" — Keywords, Identifiers, Literals, Operators, Punctuators**
> K — Keywords; I — Identifiers; L — Literals; O — Operators; P — Punctuators
> *Why it sticks:* a single sentence fixes the five types.

### 2.4 Data handling: data types, mutable and immutable types

**Definition.** A **data type** defines the kind of values and operations allowed. Mutable objects can be changed after creation; immutable objects cannot.

**Key facts**
1. Numbers: `int`, `float`, `complex`; `bool` (True/False); None.
2. Sequences: `str`, `list`, `tuple`; mapping: `dict`; set.
3. **Immutable:** int, float, bool, str, tuple. **Mutable:** list, dict, set.
4. `type(x)` shows the type; `id(x)` shows identity; `isinstance(x, int)`.
5. Type conversion: implicit (int → float in mixed expression) and explicit (`int("5")`).

**Rules.** Strings and tuples reject item assignment: `s[0] = 'a'` raises TypeError.

**Worked example.** `a = [1,2]; b = a; b.append(3)` → a is also [1,2,3] because both refer to the same list.

**Common errors.** Assuming `b = a` copies a list.

> **🧠 Mnemonic — Immutable types**
> **"STIFB" — "Some Tigers Insist on Fighting Bears"**
> Str, Tuple, Int, Float, Bool are immutable; List, Dict, Set are mutable
> *Why it sticks:* the five initials S-T-I-F-B match Str, Tuple, Int, Float, Bool.

### 2.5 Operators, expressions and debugging

**Definition.** An **operator** acts on operands; an **expression** combines operators and operands to give a value.

**Key facts**
1. Arithmetic: `+ - * / // % **` (`/` true division; `//` floor division; `%` remainder; `**` power).
2. Relational: `< > <= >= == !=`; logical: `and or not`; assignment: `= += -= *= /= //= %= **=`; identity `is`, `is not`; membership `in`, `not in`.
3. Precedence (high → low): `()`, `**`, unary `+ -`, `* / // %`, `+ -`, comparisons, `not`, `and`, `or`.
4. Errors: **syntax** (violating rules, caught before running), **runtime** (exceptions like ZeroDivisionError, NameError), **logical** (wrong output without an error).
5. Debugging: tracing, print statements, using IDE debugger.

**Rules.** `a // b` rounds toward negative infinity: `-7 // 2 = -4`; `-7 % 2 = 1`.

**Worked example.** `2 + 3 * 4 ** 2 / 8` = 2 + 3×16/8 = 2 + 6.0 = 8.0.

**Common errors.** Using `=` instead of `==`; thinking `/` gives an integer.

> **🧠 Mnemonic — Precedence**
> **"PEMDAS" — "Please Excuse My Dear Aunt Sally"**
> P — Parentheses; E — Exponent; M/D — Multiply/Divide (`* / // %`); A/S — Add/Subtract
> *Why it sticks:* the standard order of operations.

### 2.6 Flow of control: statement types; `if`, `if-else`, `if-elif`, nested `if`

**Definition.** **Flow of control** is the order in which statements execute: sequential, selection (conditional) and iteration.

**Key facts**
1. `if cond:` block; `if-else`; `if-elif-else` chain; nested `if`.
2. Indentation (4 spaces) forms the block; the colon is mandatory.
3. Conditions may combine with `and`, `or`, `not`; any non-zero or non-empty value is truthy.
4. Conditional expression: `x if cond else y`.

**Rules.** In `if-elif`, only the first true branch runs.

**Worked example.**
```python
m = int(input())
if m >= 90: g = "A"
elif m >= 75: g = "B"
elif m >= 50: g = "C"
else: g = "F"
print(g)
```
For 80 → B.

**Common errors.** Missing colon; using `elif` after `else`; mis-indented blocks.

> **🧠 Mnemonic — if-elif-else**
> **"If first, Else-If next, Else last"** (only one branch executes)
> *Why it sticks:* the traffic-light idea: first green wins.

### 2.7 Iteration: `range()` and looping (`for`, `while`)

**Definition.** **Iteration** repeats a block: `for` loops over a sequence; `while` loops until a condition becomes false.

**Key facts**
1. `range(stop)`, `range(start, stop)`, `range(start, stop, step)`; stop is excluded.
2. `for i in range(1, 6):` visits 1 to 5.
3. `while cond:` must update the variable to avoid an infinite loop.
4. `break` exits the loop; `continue` skips to the next iteration; `else` clause of a loop runs if there was no `break`.
5. Nested loops for patterns and tables.

**Rules.** `range(5, 0, -1)` counts down 5 to 1.

**Worked example.** Sum of first n numbers:
```python
n = 5; s = 0
for i in range(1, n+1):
    s += i
print(s)   # 15
```

**Common errors.** Off-by-one; forgetting `range` stops before the end value; infinite `while True` with no break.

> **🧠 Mnemonic — range**
> **"Start is in, Stop is out"** — range(a, b) includes a, excludes b
> *Why it sticks:* a door that opens in but not out.

### 2.8 String manipulation

**Definition.** A **string** is an immutable sequence of characters in single, double or triple quotes.

**Key facts**
1. Indexing: forward 0…n-1; backward -1…-n. Slicing `s[a:b:c]`: a included, b excluded.
2. Operators: `+` concatenation, `*` repetition, `in`, comparison.
3. Methods: `len()`, `upper()`, `lower()`, `title()`, `capitalize()`, `find()`, `index()`, `count()`, `replace()`, `split()`, `join()`, `strip()`, `startswith()`, `endswith()`, `isalpha()`, `isdigit()`, `isalnum()`.
4. Traversal: `for ch in s:`.
5. Escape sequences `\n`, `\t`, `\\`.

**Rules.** `s[::-1]` reverses the string.

**Worked example.** `s = "Mizoram"`: `s[0:3]` = "Miz"; `s[-3:]` = "ram"; `s[::-1]` = "maroziM".

**Common errors.** `s[0] = 'm'` (immutable); `find` returns −1 but `index` raises ValueError.

> **🧠 Mnemonic — Slicing**
> **"Start, Stop, Step"** — s[start:stop:step], stop excluded
> *Why it sticks:* three S words in order.

### 2.9 List manipulation and nested lists

**Definition.** A **list** is a mutable ordered sequence in square brackets that may hold mixed types.

**Key facts**
1. Indexing and slicing as for strings; `list()` constructor.
2. Methods: `append()`, `extend()`, `insert(i, x)`, `remove(x)`, `pop([i])`, `del`, `index()`, `count()`, `sort()`, `reverse()`, `sorted()`, `len()`, `min()`, `max()`, `sum()`.
3. Operators: `+`, `*`, `in`; copy with `b = a[:]` or `a.copy()`.
4. **Nested list:** list containing lists, `m = [[1,2],[3,4]]`, `m[1][0]` = 3.
5. Traversal using `for` and index.

**Rules.** `append` adds one element; `extend` adds each element of the iterable.

**Worked example.** `a=[3,1,2]; a.sort(); a.append(5)` gives [1,2,3,5].

**Common errors.** Assuming `a.sort()` returns a list (it returns None).

> **🧠 Mnemonic — Adding to a list**
> **"Append One, Extend Many, Insert Anywhere"**
> append — one item at end; extend — many items; insert — at index
> *Why it sticks:* the verbs state the effect.

### 2.10 Tuples

**Definition.** A **tuple** is an immutable ordered sequence in parentheses.

**Key facts**
1. Single-element tuple needs a comma: `(5,)`.
2. Indexing, slicing, `+`, `*`, `in`, `len()`, `count()`, `index()`, `min()`, `max()`, `sum()`, `sorted()`.
3. Packing/unpacking: `a, b = (1, 2)`.
4. Tuples are faster and can be dictionary keys; they can hold mutable items inside.

**Rules.** Element assignment raises TypeError.

**Worked example.** `t = (4, 2, 4); t.count(4)` returns 2; `t.index(2)` returns 1.

**Common errors.** `(5)` is an int, not a tuple.

> **🧠 Mnemonic — Tuple**
> **"Tuples are Tied"** — immutable, round brackets, comma for one
> *Why it sticks:* tied, cannot be changed.

### 2.11 Dictionaries

**Definition.** A **dictionary** is a mutable collection of key:value pairs in curly braces; keys are unique and immutable.

**Key facts**
1. Create: `d = {"a": 1, "b": 2}`; access `d["a"]` (KeyError if missing) or `d.get("c", 0)`.
2. Add/update `d["c"] = 3`; delete `del d["a"]`, `d.pop("b")`.
3. Methods: `keys()`, `values()`, `items()`, `update()`, `len()`, `clear()`.
4. Traversal: `for k in d:` or `for k, v in d.items():`.
5. Order is insertion order (Python 3.7+); lookups are by key, not position.

**Rules.** Keys must be immutable (str, int, tuple); values can be anything.

**Worked example.** Count letters in "banana": 
```python
d = {}
for ch in "banana":
    d[ch] = d.get(ch, 0) + 1
# {'b':1,'a':3,'n':2}
```

**Common errors.** Using a list as a key; duplicate keys silently override.

> **🧠 Mnemonic — Dictionary**
> **"Keys unlock Values"** — {key: value}
> *Why it sticks:* a lock-and-key image.

---

## Unit III — Cyber Safety, Society, Law and Ethics (15 marks)

### 3.1 Safely browsing the web; identity protection; confidentiality of information

**Definition.** **Safe browsing** means using the internet without exposing oneself to malware, fraud or loss of privacy.

**Key facts**
1. Use HTTPS (padlock), keep software updated, avoid unknown links and downloads, use strong unique passwords (long, mixed) and two-factor authentication.
2. Identity protection: do not share OTP, Aadhaar, bank details; use privacy settings; beware of shoulder surfing.
3. Confidentiality: encryption, access control, private browsing, cookies awareness.
4. Digital footprint (active and passive) persists online.
5. Anonymous browsing and VPNs hide the IP address.

**Rules.** Never reply to emails asking for passwords.

**Worked example.** A message "Your KYC expires, click here" with a strange URL is phishing: do not click, report it.

**Common errors.** Reusing one password across sites.

> **🧠 Mnemonic — Safe browsing**
> **"Think Before You Click" — HTTPS, Update, Unique password, 2FA**
> H — HTTPS; U — Update; U — Unique password; 2 — Two-factor
> *Why it sticks:* a short slogan with four reminders.

### 3.2 Cybercrime and computer forensics

**Definition.** **Cybercrime** is any criminal act using a computer or network. **Computer forensics** is the collection, preservation and analysis of digital evidence.

**Key facts**
1. Types: phishing, vishing, identity theft, hacking, cyberbullying, cyberstalking, online fraud, ransomware, spamming, cyber terrorism, software piracy.
2. Hackers: white hat (ethical), black hat (malicious), grey hat.
3. Forensics steps: identify, preserve (image copy, chain of custody), analyse, document, present.
4. Evidence sources: logs, emails, deleted files, metadata, mobile data.

**Rules.** Original media must not be altered; work on a copy.

**Worked example.** A deleted file recovered from a disk image with its timestamp serves as evidence.

**Common errors.** Believing "delete" removes data permanently.

> **🧠 Mnemonic — Forensic steps**
> **"I Prefer Analysing Documents, Please" — Identify, Preserve, Analyse, Document, Present**
> I, P, A, D, P
> *Why it sticks:* a polite sentence in the correct order.

### 3.3 Cyber law and the IT Act

**Definition.** **Cyber law** governs digital activity; in India the **Information Technology Act, 2000** (amended 2008) provides legal recognition to electronic records and defines cyber offences.

**Key facts**
1. IT Act 2000 recognises digital signatures and e-records; Section 66 covers hacking-related offences, Section 66C identity theft, Section 66D cheating by personation, Section 67 obscene content.
2. Cyber Appellate Tribunal / adjudication; CERT-In handles incidents.
3. Intellectual property: copyright, patent, trademark; plagiarism; licensing (copyleft, Creative Commons).
4. Right to privacy and data protection.

**Rules.** Penalties include imprisonment and fines.

**Worked example.** Using someone's login to buy items online is identity theft under the IT Act.

**Common errors.** Saying copying an image from the internet is always free.

> **🧠 Mnemonic — IPR forms**
> **"Cool Pandas Treat Trees" — Copyright, Patent, Trademark, Trade secret**
> C — Copyright; P — Patent; T — Trademark; T — Trade secret
> *Why it sticks:* four types in one image.

### 3.4 Appropriate use of social networks

**Definition.** **Netiquette** is etiquette for online communication; social networks need responsible use.

**Key facts**
1. Do: be respectful, verify facts before sharing, credit sources, protect privacy.
2. Don't: cyberbully, troll, spread misinformation or deepfakes, post others' private data.
3. Report abuse; use privacy and block settings.
4. Screen time and mental health.

**Rules.** Think before posting: content is permanent and shareable.

**Worked example.** A forwarded rumour should be checked with a fact-check site before sharing.

**Common errors.** Accepting every friend request.

> **🧠 Mnemonic — THINK before you post**
> **THINK**
> T — True? H — Helpful? I — Inspiring? N — Necessary? K — Kind?
> *Why it sticks:* a well-known five-question filter.

### 3.5 Threats to computer security and solutions; firewall

**Definition.** A **threat** is a potential cause of harm to a system. A **firewall** monitors and filters network traffic according to rules.

**Key facts**
1. Malware: virus (attaches to files), worm (self-replicates over network), trojan (disguised), ransomware, spyware, adware, keylogger, rootkit.
2. Attacks: phishing, DoS/DDoS, spoofing, eavesdropping, man-in-the-middle, SQL injection, brute force.
3. Solutions: antivirus, regular updates and patches, firewall (hardware or software), backups, strong passwords, encryption, avoid pirated software.
4. Firewall allows or blocks packets by IP, port, protocol.

**Rules.** Layered defence: prevention, detection, recovery.

**Worked example.** A DoS attack floods a server with requests so that genuine users are denied service; a firewall with rate limiting helps.

**Common errors.** Confusing virus with worm (worms spread without a host file).

> **🧠 Mnemonic — Malware**
> **"Very Wicked Trolls Rob Sleeping Kids" — Virus, Worm, Trojan, Ransomware, Spyware, Keylogger**
> V, W, T, R, S, K
> *Why it sticks:* a short story with the key names.

### 3.6 Ethical issues, technology and society, e-waste management

**Definition.** **E-waste** is discarded electrical and electronic equipment. **Ethics** are principles of right conduct, applied to technology.

**Key facts**
1. Ethical issues: privacy, software piracy, plagiarism, digital divide, misuse of AI, hacking.
2. Technology and society: e-governance, digital India, online education; benefits and dangers (addiction, job changes).
3. E-waste contains toxic lead, mercury, cadmium; harms soil and water; burning gives toxic fumes.
4. Management: Reduce, Reuse, Recycle; take-back schemes; refurbishing; authorised recyclers; India's E-Waste (Management) Rules, 2016.

**Rules.** Never discard electronics in household bins.

**Worked example.** Donating a working old laptop to a school is reuse; sending a dead battery to an authorised collector is recycling.

**Common errors.** Assuming recycling alone solves e-waste (reduce first).

> **🧠 Mnemonic — E-waste hierarchy**
> **3 R: "Reduce, Reuse, Recycle"**
> R — Reduce; R — Reuse; R — Recycle
> *Why it sticks:* the familiar three-word chant ranked by priority.

---

## Practical (10 marks)

Python programming 8 (logic 5, output presentation 3) from three sets of questions on expressions, conditionals, loops, lists, dictionaries and strings; viva voce 2.

**Typical programs.** Largest of three numbers; factorial; Fibonacci series; palindrome check for string; counting vowels; list sum and maximum; word frequency using a dictionary; star patterns with nested loops.

```python
# vowel count
s = input("String: ")
c = 0
for ch in s.lower():
    if ch in "aeiou":
        c += 1
print("Vowels:", c)
```

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer functions | IPO + S: "Input, Process, Output, Store" | I — Input; P — Process; O — Output; S — Store |
| 2 | Direction of data | "In goes in, Out goes out" | Keyboard, mouse → input; monitor, printer → output |
| 3 | Instruction cycle | "FDES" — "Fast Dogs Eat Snacks" | F — Fetch; D — Decode; E — Execute; S — Store |
| 4 | Memory hierarchy | "Real Cats Run Slowly" | R — Registers; C — Cache; R — RAM; S — Secondary |
| 5 | Translators | "Assemble, Compile, Interpret" — ACI | A — Assembler (assembly → machine); C — Compiler (high-level → machine, whole); I — Interpreter (line by line) |
| 6 | Bases | "Binary 2, Octal 8, Decimal 10, Hex 16 — Bad Oranges Don't Help" | B — Binary base 2; O — Octal base 8; D — Decimal base 10; H — Hexadecimal base 16 |
| 7 | Decimal to binary | "Divide by two, read from the top (last remainder first)" |  |
| 8 | ASCII anchors | "A is 65, a is 97, zero is 48" — "A-65, a-97, 0-48" |  |
| 9 | Gate behaviour | "AND is All, OR is Any, NOT is Opposite" | AND — 1 only if all inputs 1; OR — 1 if any input 1; NOT — flips the input |
| 10 | Problem-solving steps | "All Dogs Can Take Dinner" — Analyse, Develop, Code, Test, Document | A — Analyse; D — Design algorithm; C — Code; T — Test and debug; D — Document |
| 11 | Python advantages | "Easy, Free, Portable, Rich"** — EFPR | E — Easy to read; F — Free; P — Portable; R — Rich libraries |
| 12 | Python tokens | "Kids Ignore Little Open Pencils" — Keywords, Identifiers, Literals, Operators, Punctuators | K — Keywords; I — Identifiers; L — Literals; O — Operators; P — Punctuators |
| 13 | Immutable types | "STIFB" — "Some Tigers Insist on Fighting Bears" | Str, Tuple, Int, Float, Bool are immutable; List, Dict, Set are mutable |
| 14 | Precedence | "PEMDAS" — "Please Excuse My Dear Aunt Sally" | P — Parentheses; E — Exponent; M/D — Multiply/Divide (`* / // %`); A/S — Add/Subtract |
| 15 | if-elif-else | "If first, Else-If next, Else last"** (only one branch executes) |  |
| 16 | range | "Start is in, Stop is out"** — range(a, b) includes a, excludes b |  |
| 17 | Slicing | "Start, Stop, Step"** — s[start:stop:step], stop excluded |  |
| 18 | Adding to a list | "Append One, Extend Many, Insert Anywhere" | append — one item at end; extend — many items; insert — at index |
| 19 | Tuple | "Tuples are Tied"** — immutable, round brackets, comma for one |  |
| 20 | Dictionary | "Keys unlock Values"** — {key: value} |  |
| 21 | Safe browsing | "Think Before You Click" — HTTPS, Update, Unique password, 2FA | H — HTTPS; U — Update; U — Unique password; 2 — Two-factor |
| 22 | Forensic steps | "I Prefer Analysing Documents, Please" — Identify, Preserve, Analyse, Document, Present | I, P, A, D, P |
| 23 | IPR forms | "Cool Pandas Treat Trees" — Copyright, Patent, Trademark, Trade secret | C — Copyright; P — Patent; T — Trademark; T — Trade secret |
| 24 | THINK before you post | THINK | T — True? H — Helpful? I — Inspiring? N — Necessary? K — Kind? |
| 25 | Malware | "Very Wicked Trolls Rob Sleeping Kids" — Virus, Worm, Trojan, Ransomware, Spyware, Keylogger | V, W, T, R, S, K |
| 26 | E-waste hierarchy | 3 R: "Reduce, Reuse, Recycle" | R — Reduce; R — Reuse; R — Recycle |

---

## Sources
- NCERT, *Computer Science, Class XI*; Sumita Arora, *Computer Science with Python (XI)*; CBSE Class XI Computer Science
- IT Act 2000 (as amended 2008)
- Parent syllabus: `../MZ_Class-11_Science-PCM.md` §3.6
