---
notes_for: school|MN|Class-11|Commerce
board: COHSEM
board_full: Council of Higher Secondary Education, Manipur (COHSEM)
level: Class 11 (Senior Secondary, Commerce)
subject: Computer Science
textbook: NCERT-aligned Class XI Computer Science (prescribed text unconfirmed)
session: 2026-27
mnemonic_count: 6
last_written: 2026-10-12
---

# Manipur (COHSEM) Class 11 Commerce — Computer Science: Complete Study Notes
*Based on the syllabus in `../MN_Class-11_Commerce.md` · Textbook: NCERT-aligned Class XI Computer Science (prescribed text unconfirmed)*

## How to use these notes
The Manipur file gives only a scope paragraph for this subject, so each scope item is treated as a sub-topic.

> ⚠️ Unverified — COHSEM's own Computer Science syllabus, language (Python vs C++) and the 30 practical marks are not confirmed; the scope below is from the parent file's NCERT-aligned indicative list. Every listed sub-topic has its own `###` heading in syllabus order. Each gives a definition, key facts, rules, a worked example, common errors and, where there is a list or sequence, a memory trigger marked 🧠. All mnemonics are collected in the Master List at the end. Figures in examples are illustrative.

---

## Unit 1 — Computer Systems and Organisation

### 1.1 Hardware

**Definition.** **Hardware** is the physical components of a computer.

**Key facts**
1. Input devices (keyboard, mouse), output devices (monitor, printer), CPU, storage.
2. CPU = ALU + Control Unit + registers.
3. Von Neumann model: input, CPU, memory, output.

**Worked example**

Typing on a keyboard (input) shows a letter on the screen (output) after the CPU processes it.

**Common errors**
- Calling the monitor an input device.

> **🧠 Mnemonic — hardware blocks**
> **I-CPU-O**
> I — Input
> C — CPU (ALU + CU)
> M — Memory
> O — Output
> *Why it sticks:* data flows left to right.

### 1.2 Software

**Definition.** **Software** is a set of programs that instruct the hardware.

**Key facts**
1. System software: operating system, language translators, utilities.
2. Application software: word processor, spreadsheet.
3. Translators: compiler (whole program), interpreter (line by line), assembler.

**Worked example**

Python uses an interpreter to run code line by line.

**Common errors**
- Treating the OS as application software.

### 1.3 Memory

**Definition.** **Memory** stores data and instructions.

**Key facts**
1. Primary: RAM (volatile), ROM (non-volatile), cache.
2. Secondary: hard disk, SSD, pen drive.
3. Units: 1 byte = 8 bits; 1 KB = 1024 bytes.

**Worked example**

4 GB RAM = 4 × 1024 MB.

**Common errors**
- Saying RAM keeps data after power off.

> **🧠 Mnemonic — memory units**
> **Bit Nibble Byte**
> 8 bits = 1 byte
> 1024 B = 1 KB
> 1024 KB = 1 MB
> 1024 MB = 1 GB
> *Why it sticks:* each step is 1024.

### 1.4 Boolean logic

**Definition.** **Boolean logic** works with true/false (1/0) values.

**Key facts**
1. AND: 1 only if both are 1. OR: 1 if any is 1. NOT: inverts.
2. NAND and NOR are universal gates.
3. De Morgan: NOT(A AND B) = NOT A OR NOT B.

**Worked example**

A = 1, B = 0: A AND B = 0; A OR B = 1; NOT A = 0.

**Common errors**
- Confusing OR with XOR.

### 1.5 Number systems

**Definition.** **Number systems** represent numbers with a base.

**Key facts**
1. Binary (2), octal (8), decimal (10), hexadecimal (16).
2. Decimal to binary: repeated division by 2, read remainders upward.

**Worked example**

13 → 13/2 = 6 r1, 3 r0, 1 r1, 0 r1 → 1101. Check 8 + 4 + 0 + 1 = 13.

**Common errors**
- Reading remainders downward.


---

## Unit 2 — Problem Solving

### 2.1 Algorithms

**Definition.** An **algorithm** is a finite step-by-step procedure to solve a problem.

**Key facts**
1. Properties: finite, definite, input, output, effective.

**Worked example**

Algorithm to find the larger of two numbers: read A, B; if A > B print A else print B.

**Common errors**
- Writing an infinite loop.

### 2.2 Flowcharts

**Definition.** A **flowchart** is a diagram of an algorithm using standard symbols.

**Key facts**
1. Oval: start/stop; parallelogram: input/output; rectangle: process; diamond: decision; arrows: flow.

**Worked example**

Decision diamond for 'A > B?' with Yes and No branches.

**Common errors**
- Using a rectangle for decisions.

> **🧠 Mnemonic — symbols**
> **O-P-R-D**
> Oval — terminal
> Parallelogram — I/O
> Rectangle — process
> Diamond — decision
> *Why it sticks:* shape tells the job.

### 2.3 Decomposition

**Definition.** **Decomposition** breaks a complex problem into smaller parts.

**Key facts**
1. Each part is solved independently and combined.

**Worked example**

Billing system: items, tax, total, print.

**Common errors**
- Skipping the combine step.


---

## Unit 3 — Programming in Python

### 3.1 Data types

**Definition.** Common types: int, float, str, bool, list, tuple, dict.

**Key facts**
1. Python is dynamically typed; type() checks type.

**Worked example**

x = 5 is int; x = 5.0 is float.

**Common errors**
- Treating '5' as a number.

### 3.2 Operators

**Definition.** Arithmetic (+ − * / // % **), relational, logical (and, or, not), assignment.

**Key facts**
1. // floor division; % remainder; ** power.
2. Precedence: ** then * / // % then + −.

**Worked example**

7 // 2 = 3; 7 % 2 = 1; 2 ** 3 = 8.

**Common errors**
- Using ^ for power.

### 3.3 Expressions

**Definition.** An **expression** combines values and operators to produce a value.

**Key facts**
1. Evaluate by precedence; use brackets.

**Worked example**

2 + 3 * 4 = 14.

**Common errors**
- Ignoring precedence.

### 3.4 Input and output

**Definition.** input() reads a string; print() displays.

**Key facts**
1. Convert with int() or float().

**Worked example**

n = int(input()) ; print(n * 2).

**Common errors**
- Adding strings instead of numbers.

### 3.5 Conditionals

**Definition.** if, elif, else select a branch.

**Key facts**
1. Indentation marks the block.

**Worked example**

if m >= 33: print('Pass') else: print('Fail').

**Common errors**
- Missing colon or indentation.

### 3.6 Iteration

**Definition.** for and while repeat statements.

**Key facts**
1. range(a, b) excludes b.
2. break exits; continue skips.

**Worked example**

for i in range(1, 4): print(i) prints 1 2 3.

**Common errors**
- Off-by-one with range.

### 3.7 Strings

**Definition.** Strings are immutable sequences of characters.

**Key facts**
1. Indexing from 0; slicing s[a:b]; len(), upper(), find().

**Worked example**

s = 'Python'; s[0:2] = 'Py'.

**Common errors**
- Trying to change a character in place.

### 3.8 Lists

**Definition.** Lists are mutable ordered collections.

**Key facts**
1. append(), insert(), pop(), sort(), len().

**Worked example**

a = [1, 2]; a.append(3) gives [1, 2, 3].

**Common errors**
- Confusing append and extend.

### 3.9 Tuples

**Definition.** Tuples are immutable ordered collections.

**Key facts**
1. Written with brackets ( ); one-element tuple needs a comma.

**Worked example**

t = (1, 2); t[0] = 5 gives an error.

**Common errors**
- Writing (5) for a one-element tuple.

### 3.10 Dictionaries

**Definition.** Dictionaries store key-value pairs.

**Key facts**
1. Keys are unique and immutable; access d[key]; keys(), values(), items().

**Worked example**

d = {'a': 1}; d['b'] = 2.

**Common errors**
- Using a list as a key.

> **🧠 Mnemonic — mutable or not**
> **Lists Change, Tuples and Strings Stay**
> List — mutable
> Dictionary — mutable
> Tuple — immutable
> String — immutable
> *Why it sticks:* L and D change; T and S stay.

### 3.11 Functions

**Definition.** A function is a named block of reusable code.

**Key facts**
1. def name(parameters): ... return value.
2. Arguments: positional, default.

**Worked example**

def sq(n): return n * n; sq(4) returns 16.

**Common errors**
- Forgetting return.


---

## Unit 4 — Data Representation

### 4.1 Representation of data in computers

**Definition.** All data are stored in binary.

**Key facts**
1. ASCII uses 7 bits (128 characters); Unicode supports many scripts.
2. 'A' = 65, 'a' = 97.

**Worked example**

ASCII of 'B' is 66.

**Common errors**
- Confusing ASCII with Unicode.


---

## Unit 5 — Introduction to Databases and SQL

### 5.1 Databases and the relational model

**Definition.** A **database** is an organised collection of data; a relational database stores it in tables.

**Key facts**
1. Terms: table (relation), row (tuple), column (attribute), primary key, foreign key.

**Worked example**

Student(RollNo, Name): RollNo is the primary key.

**Common errors**
- Allowing duplicates in a primary key.

### 5.2 SQL — basic queries

**Definition.** SQL is the language for relational databases.

**Key facts**
1. DDL: CREATE; DML: INSERT, SELECT, UPDATE, DELETE.
2. SELECT cols FROM table WHERE condition ORDER BY col.

**Worked example**

SELECT Name FROM Student WHERE Marks > 80;

**Common errors**
- Forgetting WHERE in DELETE.

> **🧠 Mnemonic — SQL clause order**
> **Some Fish Will Go Home Out**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* order of clauses.


---

## Unit 6 — Computer Networks

### 6.1 Types of networks

**Definition.** Networks connect computers to share resources.

**Key facts**
1. PAN, LAN, MAN, WAN by area.

**Worked example**

A school computer lab is a LAN.

**Common errors**
- Calling the Internet a LAN.

> **🧠 Mnemonic — network size**
> **P L M W**
> PAN — Personal
> LAN — Local
> MAN — Metropolitan
> WAN — Wide
> *Why it sticks:* small to large.

### 6.2 Topologies

**Definition.** Arrangement of nodes.

**Key facts**
1. Bus, star, ring, mesh, tree.
2. Star: central hub; failure of hub breaks the network.

**Worked example**

Home Wi-Fi is a star.

**Common errors**
- Saying bus has a central hub.

### 6.3 Protocols

**Definition.** A **protocol** is a set of rules for communication.

**Key facts**
1. TCP/IP, HTTP, HTTPS, FTP, SMTP.

**Worked example**

HTTPS secures web pages.

**Common errors**
- Confusing HTTP with HTML.


---

## Unit 7 — Societal Impact

### 7.1 Digital footprint and cyber safety

**Definition.** A **digital footprint** is the trail of data a person leaves online.

**Key facts**
1. Safe practice: strong passwords, privacy settings, avoiding phishing.

**Worked example**

Sharing OTP is unsafe.

**Common errors**
- Believing deleted posts vanish.

### 7.2 IT Act and e-waste

**Definition.** The **IT Act, 2000** governs cyber crime and e-commerce in India.

**Key facts**
1. E-waste: discarded electronics; recycle properly.

**Worked example**

Hacking is punishable under the IT Act.

**Common errors**
- Binning e-waste with household waste.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | hardware blocks | I-CPU-O | I — Input; C — CPU (ALU + CU); M — Memory; O — Output |
| 2 | memory units | Bit Nibble Byte | 8 bits = 1 byte; 1024 B = 1 KB; 1024 KB = 1 MB; 1024 MB = 1 GB |
| 3 | symbols | O-P-R-D | Oval — terminal; Parallelogram — I/O; Rectangle — process; Diamond — decision |
| 4 | mutable or not | Lists Change, Tuples and Strings Stay | List — mutable; Dictionary — mutable; Tuple — immutable; String — immutable |
| 5 | SQL clause order | Some Fish Will Go Home Out | S — SELECT; F — FROM; W — WHERE; G — GROUP BY; H — HAVING; O — ORDER BY |
| 6 | network size | P L M W | PAN — Personal; LAN — Local; MAN — Metropolitan; WAN — Wide |

---

## Sources

- Parent syllabus: `../MN_Class-11_Commerce.md` §3.3.3.
- NCERT-aligned Class XI Computer Science (Python).

> ⚠️ Unverified — COHSEM notification not retrievable.
