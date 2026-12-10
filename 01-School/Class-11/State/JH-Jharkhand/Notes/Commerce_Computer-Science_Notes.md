---
notes_for: school|JH|Class-11|Commerce
board: JAC
level: Class 11 (Senior Secondary) — Commerce
subject: Computer Science
textbook: NCERT Computer Science (Python), Class XI pattern
session: 2026-27
mnemonic_count: 3
last_written: 2026-10-11
---

# JAC Class 11 Commerce — Computer Science: Complete Study Notes
*Based on the syllabus in `../JH_Class-11_Commerce.md` §3.7*

> ⚠️ Unverified — the JAC 2026-27 Computer Science PDF was unavailable; the syllabus gives a structural outline only. Each item in that outline is a sub-topic below.

## How to use these notes
Units follow the order of the outline in the syllabus file; each item has its own heading.

---

## Unit 1 — Computer fundamentals

### 1.1 Computer fundamentals and number systems

**Definition.** A **computer** is an electronic device that accepts input, processes it and gives output. Number systems: binary (2), octal (8), decimal (10), hexadecimal (16).

**Key facts**
1. Units: 1 byte = 8 bits; 1 KB = 1024 bytes.
2. Hex digits 0–9, A–F.

**Worked example.** Decimal 13 → binary: 13 = 8 + 4 + 1 = 1101.

**Common errors.** Reading binary digits from the wrong end.

> **🧠 Mnemonic — Input to output**
> **IPO** → Input, Process, Output

### 1.2 Boolean logic

**Key facts**
1. AND (both true), OR (any true), NOT (invert).
2. De Morgan: (A·B)' = A' + B'; (A + B)' = A'·B'.

**Worked example.** A = 1, B = 0: A AND B = 0; A OR B = 1.

### 1.3 Operating system basics

**Definition.** The **OS** manages hardware and software resources.

**Key facts**
1. Functions: process, memory, file and device management, user interface.
2. Examples: Windows, Linux, Android.

### 1.4 Office productivity software

**Key facts**
1. Word processor, spreadsheet, presentation; spreadsheet formulas such as SUM, AVERAGE.

---

## Unit 2 — Problem solving and Python

### 2.1 Programming methodology and problem solving

**Key facts**
1. Steps: define problem, algorithm, flowchart, code, test, document.
2. Algorithm is a finite ordered set of steps.

> **🧠 Mnemonic — Problem-solving steps**
> **"D-A-F-C-T"** → Define, Algorithm, Flowchart, Code, Test

### 2.2 A programming language — data types, operators, control structures

**Key facts**
1. Python types: int, float, str, bool, list, tuple, dict.
2. Operators: arithmetic (+ - * / // % **), relational, logical.
3. Control: if/elif/else, for, while, break, continue.

**Worked example.** `for i in range(1,4): print(i)` prints 1, 2, 3.

**Common errors.** Wrong indentation; using = for equality.

### 2.3 Functions

**Key facts**
1. `def f(x): return x*x`; parameters, arguments, scope.

### 2.4 Strings

**Key facts**
1. Immutable; indexing from 0; slicing s[a:b]; methods upper(), len().

### 2.5 Lists, tuples, dictionaries

**Key facts**
1. List: mutable []. Tuple: immutable (). Dict: key-value {}.

> **🧠 Mnemonic — Brackets**
> **"Square-List, Round-Tuple, Curly-Dict"**

### 2.6 File handling

**Key facts**
1. open(), modes r, w, a; read(), write(), close().

---

## Unit 3 — Databases and applications

### 3.1 Database concepts and elementary SQL

**Key facts**
1. DBMS, table, row, column, primary key.
2. Commands: SELECT, INSERT, UPDATE, DELETE, CREATE.

**Worked example.** `SELECT name FROM student WHERE marks > 80;`

### 3.2 Cyber safety

**Key facts**
1. Threats: phishing, malware, identity theft; protect with strong passwords and updates.

### 3.3 IT applications in business

**Key facts**
1. E-commerce, online banking, accounting software, ERP.

### 3.4 Practical file and viva

**Key facts**
1. Programs recorded in a file; viva tests understanding.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer cycle | IPO | Input, Process, Output |
| 2 | Problem solving | D-A-F-C-T | Define, Algorithm, Flowchart, Code, Test |
| 3 | Python brackets | Square-List... | [] list, () tuple, {} dict |

---

## Sources
NCERT Computer Science Class XI (Python pattern); `../JH_Class-11_Commerce.md` §3.7.
