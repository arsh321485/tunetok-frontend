---
notes_for: school|DNHDD|Class-11|Science-PCB
board: Dadra and Nagar Haveli and Daman and Diu (CBSE track)
level: Class 11 (Senior Secondary)
subject: Computer Science
textbook: Computer Science with Python (NCERT, Class XI, 083)
session: 2026-27
mnemonic_count: 5
last_written: 2026-10-10
---

# Delhi (CBSE-affiliated) Class 11 — Computer Science (083, elective for PCB): Complete Study Notes
*Based on the syllabus in `../DNHDD_Class-11_Science-PCB.md` §3.5 (Computer Science row) · Textbook: Computer Science (NCERT, Class XI)*


## How to use these notes
Computer Science (083): theory 70 + practical 30. The Delhi row lists three topics: Computer systems and organisation; Python programming; society, law and ethics. Each is a `##` unit with `###` sub-topics. Each carries a Definition, Key facts, a Worked example (with arithmetic or code traced), Common errors and a decoded 🧠 mnemonic where there is a list or sequence.

> ⚠️ Unverified — the Delhi file gives the three topic names only; the sub-topics follow the CBSE Computer Science (083) Class XI content from general knowledge. Unit marks and the practical split are not in the Delhi file.


---

## Unit 1 — Computer Systems and Organisation

### 1.1 Basic computer organisation and CPU

**Definition.** A **computer** is an electronic device that accepts data, processes it under the control of a program and gives output. Its parts are the **input unit, CPU (ALU + control unit + registers), memory and output unit**.

**Key facts**
1. Input devices: keyboard, mouse, scanner; output: monitor, printer, speaker.
2. CPU: ALU does arithmetic and logic, CU directs operations, registers hold data temporarily.
3. Von Neumann architecture: instructions and data are stored in the same memory (stored-program concept).
4. Instruction cycle: fetch, decode, execute.

**Worked example.** *Q: Which part of the CPU performs addition?* *Model answer:* The Arithmetic Logic Unit (ALU).

**Common errors.** Saying the CPU stores permanent data; permanent storage is secondary memory.

> **🧠 Mnemonic — CPU parts and instruction cycle**
> **"Fetch, Decode, Execute: FDE"**
> F — Fetch instruction from memory
> D — Decode it in the control unit
> E — Execute it in the ALU
> *Why it sticks:* the three steps repeat for every instruction.

### 1.2 Memory units, primary and secondary memory

**Definition.** **Memory** stores data and instructions; **primary memory** (RAM, ROM, cache) is directly accessed by the CPU and **secondary memory** (HDD, SSD, pen drive) stores data permanently.

**Key facts**
1. RAM is volatile (loses data when power is off); ROM is non-volatile and holds start-up instructions.
2. Cache is a small, very fast memory between CPU and RAM.
3. Units: 1 byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
4. Speed order: registers > cache > RAM > secondary storage.

**Worked example.** A file of 2 MB in KB: 2 × 1024 = 2048 KB; in bytes: 2048 × 1024 = 2,097,152 bytes.

**Common errors.** Treating 1 KB as exactly 1000 bytes in these notes; the convention here is 1024.

> **🧠 Mnemonic — storage units**
> **"Big Kids Make Great Toys"**
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte
> *Why it sticks:* ascending order, each 1024 times the previous.

### 1.3 Software: system, application and utility

**Definition.** **Software** is a set of programs that tells the hardware what to do.

**Key facts**
1. System software: operating system (Windows, Linux, Android), language translators (compiler, interpreter, assembler), device drivers.
2. Application software: word processor, spreadsheet, browser, games; utility software: antivirus, disk clean-up, backup.
3. The OS manages processes, memory, files and devices and provides a user interface.
4. Compiler translates the whole program at once; interpreter translates and runs line by line (Python is interpreted).

**Worked example.** *Q: Is a web browser system or application software?* *Model answer:* Application software.

**Common errors.** Calling an antivirus an operating system.

### 1.4 Boolean logic and logic gates

**Definition.** **Boolean logic** works on the values 0 (false) and 1 (true); **logic gates** are circuits that perform Boolean operations.

**Key facts**
1. AND: output 1 only when all inputs are 1; OR: 1 when any input is 1; NOT: inverts the input.
2. NAND = NOT(AND); NOR = NOT(OR); XOR: 1 when the inputs differ.
3. De Morgan’s laws: (A·B)′ = A′ + B′ and (A + B)′ = A′·B′.
4. NAND and NOR are universal gates (any circuit can be made from either).

**Worked example.** Truth table of AND for inputs A, B: (0,0)→0, (0,1)→0, (1,0)→0, (1,1)→1. Check De Morgan: A = 1, B = 0: (A·B)′ = (0)′ = 1 and A′ + B′ = 0 + 1 = 1 ✓.

**Common errors.** Writing OR as 1 only when both inputs are 1 (that is AND).

> **🧠 Mnemonic — gate outputs**
> **"AND = All, OR = Any"**
> AND — All inputs 1 gives 1
> OR — Any input 1 gives 1
> NOT — flips
> XOR — differ gives 1
> *Why it sticks:* one keyword per gate gives its output rule.

### 1.5 Number systems and conversions

**Definition.** A **number system** is a way of representing numbers with a base (radix): decimal (10), binary (2), octal (8), hexadecimal (16).

**Key facts**
1. Binary uses 0 and 1; octal 0–7; hexadecimal 0–9 and A–F (A = 10 ... F = 15).
2. Decimal to binary: divide by 2 repeatedly and read remainders from bottom to top.
3. Binary to decimal: sum of digit × 2^position.
4. Group binary digits in 3s for octal and 4s for hexadecimal.

**Worked example.** Convert 45 to binary: 45÷2 = 22 r1; 22÷2 = 11 r0; 11÷2 = 5 r1; 5÷2 = 2 r1; 2÷2 = 1 r0; 1÷2 = 0 r1. Reading upward: 101101. Check: 32 + 8 + 4 + 1 = 45 ✓. Binary 101101 in hexadecimal: group 0010 1101 = 2D.

**Common errors.** Reading the remainders from top to bottom.

### 1.6 Encoding schemes: ASCII, ISCII and Unicode

**Definition.** **Encoding** assigns a binary code to each character so that computers can store text.

**Key facts**
1. ASCII uses 7 bits (128 characters; 8-bit extended version has 256); e.g. ‘A’ = 65, ‘a’ = 97, ‘0’ = 48.
2. ISCII (Indian Script Code for Information Interchange) is an 8-bit code for Indian scripts.
3. Unicode assigns a unique code point to every character of every language; UTF-8 is the common form.
4. Unicode makes multilingual text possible.

**Worked example.** *Q: What is the ASCII code of ‘C’ if ‘A’ is 65?* *Model answer:* 65 + 2 = 67.

**Common errors.** Saying ASCII can store all Indian scripts; it cannot.


---

## Unit 2 — Python Programming

### 2.1 Python basics: tokens, variables and data types

**Definition.** **Python** is a high-level, interpreted language; a **token** is the smallest unit of a program (keyword, identifier, literal, operator, punctuator).

**Key facts**
1. Identifiers: letters, digits and underscore, not starting with a digit, not a keyword; Python is case-sensitive.
2. Data types: int, float, str, bool, list, tuple, dict, set; use type() to check.
3. Variables are created by assignment: x = 10; type is decided at run time (dynamic typing).
4. Input: input() returns a string; use int() or float() to convert.

**Worked example.** a = int(input("Enter a number: ")) and then print(a * 2). If the user enters 7, the output is 14.

**Common errors.** Forgetting that input() returns a string, so "7" + "7" gives "77" not 14.

### 2.2 Operators and expressions

**Definition.** **Operators** perform operations on operands to make expressions.

**Key facts**
1. Arithmetic: + - * / // % **; division / gives float, // gives floor division, % gives remainder, ** is power.
2. Relational: == != < > <= >=; logical: and, or, not; assignment: = += -= *=.
3. Precedence (high to low): **, unary -, * / // %, + -, relational, not, and, or.
4. Membership: in, not in; identity: is, is not.

**Worked example.** Evaluate 7 // 2 + 7 % 2 * 2 ** 2: 7 // 2 = 3; 7 % 2 = 1; 2 ** 2 = 4; 1 * 4 = 4; 3 + 4 = 7.

**Common errors.** Writing = for comparison instead of ==.

### 2.3 Control flow: conditionals and loops

**Definition.** **Control flow** decides which statements run: **if / elif / else** for choices and **for / while** for repetition.

**Key facts**
1. Indentation defines blocks; a colon ends the header.
2. for i in range(a, b, step) runs from a up to b − 1.
3. while repeats as long as the condition is True; break exits the loop, continue skips to the next iteration.
4. Nested loops give patterns and tables.

**Worked example.** Sum of 1 to 5: s = 0; for i in range(1, 6): s += i; print(s). Steps: 1, 3, 6, 10, 15; output 15.

**Common errors.** range(1, 5) stops at 4, not 5.

> **🧠 Mnemonic — loop statements**
> **"Brave Cats Pass"**
> B — break: exit the loop
> C — continue: skip to the next round
> P — pass: do nothing placeholder
> *Why it sticks:* three keywords that change loop flow.

### 2.4 Strings

**Definition.** A **string** is an immutable sequence of characters.

**Key facts**
1. Indexing from 0 (and −1 for the last); slicing s[start:stop:step].
2. Methods: len(), upper(), lower(), find(), replace(), split(), strip(), count(), isdigit().
3. Strings are immutable: s[0] = ’x’ raises an error.
4. Operators: + joins, * repeats, in tests membership.

**Worked example.** s = "Python"; s[1:4] gives "yth"; s[::-1] gives "nohtyP"; len(s) is 6.

**Common errors.** Expecting s[1:4] to include index 4.

### 2.5 Lists

**Definition.** A **list** is an ordered, mutable sequence written in square brackets.

**Key facts**
1. Methods: append(), insert(), extend(), remove(), pop(), sort(), reverse(), index(), count().
2. Lists can hold mixed types and can be nested; slicing works as for strings.
3. Mutable: L[0] = 5 changes the list in place.
4. Aliasing: B = A makes B refer to the same list; use A.copy() for a separate copy.

**Worked example.** L = [3, 1, 2]; L.append(4) gives [3, 1, 2, 4]; L.sort() gives [1, 2, 3, 4]; L.pop() removes and returns 4.

**Common errors.** Thinking that B = A copies the list.

### 2.6 Tuples and dictionaries

**Definition.** A **tuple** is an immutable ordered sequence in round brackets; a **dictionary** stores key–value pairs in curly braces.

**Key facts**
1. A single-element tuple needs a comma: t = (5,).
2. Dictionary keys must be unique and immutable; access d[key]; methods keys(), values(), items(), get(), pop().
3. Tuples are faster and safe for fixed data; dictionaries are for fast look-up by key.
4. Packing and unpacking: a, b = (1, 2).

**Worked example.** d = {"a": 1, "b": 2}; d["c"] = 3 gives {"a": 1, "b": 2, "c": 3}; d.get("z", 0) returns 0.

**Common errors.** Using a list as a dictionary key (not allowed, since it is mutable).

### 2.7 Functions and modules

**Definition.** A **function** is a named block of code that performs a task and may return a value.

**Key facts**
1. Define with def name(parameters): and call with arguments; return sends a value back.
2. Parameters: positional, keyword and default; scope: local versus global.
3. Modules: math (sqrt, pi), random (randint), statistics; use import math.
4. Built-ins: len, max, min, sum, sorted, round, abs.

**Worked example.** def area(r): return 3.14 * r * r. area(2) = 3.14 × 2 × 2 = 12.56.

**Common errors.** Forgetting return, so the function gives None.

### 2.8 Computational thinking and algorithms

**Definition.** **Computational thinking** solves problems by decomposition, pattern recognition, abstraction and algorithm design; an **algorithm** is a finite, ordered set of steps to solve a problem.

**Key facts**
1. Algorithms can be written as pseudocode or drawn as flowcharts (oval start/stop, rectangle process, parallelogram input/output, diamond decision).
2. A good algorithm is finite, unambiguous and effective.
3. Efficiency: fewer steps and less memory.

**Worked example.** Algorithm to find the larger of two numbers: 1. Read A, B. 2. If A > B print A. 3. Else print B. 4. Stop.

**Common errors.** Writing steps that never end (no stopping condition).

> **🧠 Mnemonic — computational thinking**
> **"DPAA"**
> D — Decomposition
> P — Pattern recognition
> A — Abstraction
> A — Algorithms
> *Why it sticks:* four steps to turn a problem into a solution.


---

## Unit 3 — Society, Law and Ethics

### 3.1 Digital footprint, netiquette and online safety

**Definition.** A **digital footprint** is the trail of data a person leaves online.

**Key facts**
1. Active footprint: posts and emails; passive footprint: cookies and browsing history collected automatically.
2. Netiquette: be respectful, avoid spam and flaming, respect privacy.
3. Safety: strong passwords, two-factor authentication, careful sharing, secure sites (https).
4. Cyberbullying and phishing should be reported.

**Worked example.** *Q: Is browsing history an active or passive footprint?* *Model answer:* Passive, because it is collected without the user typing it.

**Common errors.** Thinking deleted posts are gone forever.

### 3.2 Intellectual property rights, plagiarism and open source

**Definition.** **Intellectual property rights (IPR)** protect creations of the mind: copyright (literary and artistic works), patent (inventions), trademark (brand names and logos).

**Key facts**
1. **Plagiarism** is using another person’s work as your own without credit.
2. Free and open-source software (FOSS) can be freely used, studied, changed and shared (Linux, Python).
3. Licences: GPL, Creative Commons.
4. Respect copyright by citing sources and using licensed material.

**Worked example.** *Q: Which IPR protects a logo?* *Model answer:* A trademark.

**Common errors.** Believing anything on the internet is free to copy.

### 3.3 Cyber crime and the IT Act

**Definition.** **Cyber crime** is a crime done through computers or networks.

**Key facts**
1. Types: hacking, phishing, identity theft, cyber stalking, ransomware, online fraud.
2. India’s **Information Technology Act, 2000** provides legal recognition to electronic records and deals with cyber crimes.
3. Report cyber crime to the cyber-crime portal or local police.
4. Preventive steps: update software, avoid unknown links, back up data.

**Worked example.** *Q: Name the Indian law for cyber crime.* *Model answer:* The Information Technology Act, 2000.

**Common errors.** Saying phishing means breaking a password by guessing; it is a trick to steal information.

> ⚠️ Unverified — section numbers of the IT Act and later amendments are not given here; check the current text.

### 3.4 E-waste and health concerns of technology

**Definition.** **E-waste** is discarded electrical and electronic equipment.

**Key facts**
1. E-waste contains toxic metals (lead, mercury, cadmium) that pollute soil and water.
2. Management: reduce, reuse, recycle, authorised collection centres.
3. Health concerns: eye strain, back pain, sleep problems, addiction to screens.
4. Ergonomics and breaks (the 20-20-20 rule: every 20 minutes look at something 20 feet away for 20 seconds).

**Worked example.** *Q: Why is e-waste hazardous?* *Model answer:* It contains toxic substances such as lead and mercury that leak into the environment if dumped.

**Common errors.** Throwing old phones with household waste.

> ⚠️ Unverified — the Delhi file lists only the three topic names; the sub-topics follow the CBSE Computer Science (083) Class XI content from general knowledge.


---

## Practical (30 marks)

Practical work usually includes Python programs (lab test), a report file with programs, a project and a viva.

> ⚠️ Unverified — the mark split for the practical is not in the Delhi file.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | CPU parts and instruction cycle | "Fetch, Decode, Execute: FDE" | F — Fetch instruction from memory ; D — Decode it in the control unit ; E — Execute it in the ALU |
| 2 | storage units | "Big Kids Make Great Toys" | B — Byte ; K — Kilobyte ; M — Megabyte ; G — Gigabyte ; T — Terabyte |
| 3 | gate outputs | "AND = All, OR = Any" | AND — All inputs 1 gives 1 ; OR — Any input 1 gives 1 ; NOT — flips ; XOR — differ gives 1 |
| 4 | loop statements | "Brave Cats Pass" | B — break: exit the loop ; C — continue: skip to the next round ; P — pass: do nothing placeholder |
| 5 | computational thinking | "DPAA" | D — Decomposition ; P — Pattern recognition ; A — Abstraction ; A — Algorithms |

---

## Sources
- NCERT Computer Science, Class XI; CBSE Computer Science (083) syllabus.
- Parent syllabus: `../DNHDD_Class-11_Science-PCB.md` §3.5.
- CBSE: https://cbseacademic.nic.in
- Adapted from the identical CBSE-track notes in the Delhi (DL) Class 11 set; "Delhi" in the text denotes the same CBSE 2026-27 curriculum used on the DNHDD CBSE track (DNHDD §3), and Delhi-based examples are illustrative. The GSEB track (DNHDD §4) is not covered here.
