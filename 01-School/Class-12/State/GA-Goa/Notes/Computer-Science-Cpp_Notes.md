---
notes_for: school|GA|Class-12|Science-PCM
board: GBSHSE (Goa Board)
level: Class 12 (Senior Secondary / Board)
subject: Computer Science / C++ (Elective)
textbook: Not confirmed (GBSHSE Class XII Computer Science / C++)
session: 2026-27
mnemonic_count: 7
last_written: 2026-10-16
---

# GBSHSE Class 12 (PCM) — Elective Computer Science / C++: Complete Study Notes
*Based on the syllabus in `../GA_Class-12_Science-PCM.md` §3.5 · Assessment: 70 theory + 20 practical + 10 internal*

## How to use these notes
The syllabus lists topic headings only, so each is a `###` under a `##` unit. Code is standard C++ (ISO). Mnemonics are marked 🧠.

> ⚠️ Unverified — the detailed Class 12 unit list, weightage and the scope of the AI additions could not be confirmed from an official GBSHSE document; the notes follow the topics named in the parent syllabus.

---

## Unit 1 — Computer Fundamentals and Number Systems

### 1.1 Computer fundamentals and architecture

**Definition.** A **computer** is an electronic device that accepts input, processes data under stored instructions, and gives output. **Von Neumann architecture:** CPU (ALU + control unit + registers), memory, input/output, joined by buses; program and data share memory.

**Key facts.** 1. Primary memory: RAM (volatile), ROM (non-volatile), cache. 2. Secondary: HDD, SSD, optical. 3. Bus types: data, address, control. 4. 1 byte = 8 bits; 1 KB = 1024 B.

**Common errors.** Calling RAM permanent storage.

> **🧠 Mnemonic — CPU parts**
> **"CAR"**
> C — Control unit
> A — ALU
> R — Registers
> *Why it sticks:* the CPU drives like a car.

### 1.2 Number systems

**Definition.** Positional systems: binary (2), octal (8), decimal (10), hexadecimal (16, digits 0–9, A–F).

**Rules.** Decimal → binary: repeat division by 2, read remainders upward. Binary → decimal: sum of 2^position.

**Worked example.** 13₁₀: 13/2 = 6 r1; 6/2 = 3 r0; 3/2 = 1 r1; 1/2 = 0 r1 → 1101₂. Check: 8 + 4 + 0 + 1 = 13. Binary 1101 0110 → D6₁₆.

### 1.3 Boolean logic

**Rules.** Basic operations AND (·), OR (+), NOT (′). Laws: De Morgan: (A·B)′ = A′ + B′ and (A + B)′ = A′·B′; absorption A + AB = A; distributive. Truth table lists all 2ⁿ input combinations.

**Worked example.** A + A′B = A + B.

> **🧠 Mnemonic — De Morgan's law**
> **"Break the bar, change the sign"**
> Break the line over the expression
> Change AND to OR (or OR to AND)
> *Why it sticks:* two actions in a rhyme.

---

## Unit 2 — Programming Methodology

### 2.1 Programming methodology

**Definition.** An **algorithm** is a finite, ordered set of steps to solve a problem; a **flowchart** is its diagram. Problem-solving phases: analysis, design (algorithm/flowchart), coding, testing/debugging, documentation, maintenance. Approaches: procedural (top-down) and object-oriented. Errors: syntax, logical, runtime.

**Worked example.** Algorithm for the larger of a, b: input a, b; if a > b print a; else print b.

> **🧠 Mnemonic — program development phases**
> **"All Dogs Can Test Dull Meals"**
> A — Analysis
> D — Design
> C — Coding
> T — Testing
> D — Documentation
> M — Maintenance
> *Why it sticks:* a silly sentence in the right order.

---

## Unit 3 — C++ Fundamentals

### 3.1 Data types

**Key facts.** Fundamental: int (4 B), char (1 B), float (4 B), double (8 B), bool, void. Derived: array, pointer, function. User-defined: struct, class, enum. Variables are declared before use.

**Common errors.** Integer division: 5/2 = 2 (use 5/2.0 for 2.5).

### 3.2 Operators

**Key facts.** Arithmetic (+ − * / %), relational (== != < > <= >=), logical (&& || !), assignment (= += −=), increment/decrement (++ −−), conditional (?:). Precedence: () → unary → * / % → + − → relational → && → || → assignment.

**Worked example.** `int x = 7; cout << x++ + ++x;` — prefix vs postfix differ; avoid in practice.

**Common errors.** Using `=` instead of `==` in conditions.

### 3.3 Control structures

**Key facts.** Selection: if, if-else, nested if, switch (with break). Loops: for, while, do-while (runs at least once).

**Worked example.**
```cpp
int sum = 0;
for (int i = 1; i <= 10; i++) sum += i;   // sum = 55
```

> **🧠 Mnemonic — loops**
> **"For counts, While checks first, Do-while checks last"**
> for — known number of repetitions
> while — entry-controlled
> do-while — exit-controlled
> *Why it sticks:* first/last placement of the check.

### 3.4 Functions

**Definition.** A **function** is a named block of code. Prototype: `int add(int, int);`. Call by value (copy) and by reference (`int&`, alias, changes original). Default arguments, function overloading, recursion (base case required), inline functions.

**Worked example.**
```cpp
int fact(int n){ return n <= 1 ? 1 : n * fact(n-1); }   // fact(4) = 24
```

**Common errors.** Recursion without a base case; expecting by-value to change the caller's variable.

### 3.5 Arrays

**Key facts.** `int a[5];` index from 0 to 4; contiguous memory; 2-D arrays `a[3][3]`; initialisation `{1,2,3}`. No bounds checking.

**Worked example.** Largest element: set max = a[0]; loop i = 1…n−1: if a[i] > max, max = a[i].

### 3.6 Strings

**Key facts.** C-string is a char array ended by '\0'; functions in `<cstring>`: strlen, strcpy, strcmp, strcat. The `string` class (`<string>`) supports +, length(), compare. `cin >> s` stops at whitespace; use `getline(cin, s)` for a line.

### 3.7 Structures

**Definition.** A **structure** groups variables of different types: `struct Student { int roll; char name[20]; float marks; };` members accessed with `.`; arrays of structures and nesting allowed.

### 3.8 Pointers

**Definition.** A **pointer** stores the address of a variable. `int *p = &x;` `*p` gives the value (dereference); `p + 1` moves by sizeof(int). Dynamic memory: `new` and `delete`. Array name is a pointer to the first element.

**Common errors.** Dereferencing a null or uninitialised pointer; forgetting `delete` (memory leak).

> **🧠 Mnemonic — address and value operators**
> **"& = Address, * = Value"**
> & — address-of operator
> * — dereference (value at address)
> *Why it sticks:* "and" sign is "where", star is "what".

---

## Unit 4 — Object-Oriented Programming

### 4.1 Classes and objects

**Definition.** A **class** is a blueprint with data members and member functions; an **object** is an instance. Access specifiers: private (default), public, protected. Principles of OOP: encapsulation, abstraction, inheritance, polymorphism.

**Worked example.**
```cpp
class Box { int l; public: void set(int x){ l = x; } int area(){ return l*l; } };
Box b; b.set(4); cout << b.area();   // 16
```

> **🧠 Mnemonic — OOP pillars**
> **"A PIE"**
> A — Abstraction
> P — Polymorphism
> I — Inheritance
> E — Encapsulation
> *Why it sticks:* a slice of A-PIE for four pillars.

### 4.2 Constructors

**Definition.** A **constructor** has the class name, no return type and runs automatically at object creation. Types: default, parameterised, copy (`Box(const Box&)`). Constructors can be overloaded. A **destructor** `~Box()` runs on destruction.

**Common errors.** Giving a constructor a return type.

### 4.3 Inheritance

**Definition.** **Inheritance** lets a derived class acquire members of a base class: `class B : public A { };`. Types: single, multilevel, multiple, hierarchical, hybrid. Private members of the base are not directly accessible in the derived class; protected ones are. Base constructors run before derived constructors.

**Worked example.** `class Student : public Person` gets name() from Person and adds marks().

---

## Unit 5 — File Handling

### 5.1 File handling

**Definition.** Streams in `<fstream>`: `ofstream` (write), `ifstream` (read), `fstream` (both). Open with `open("a.txt")` or a constructor; modes `ios::in`, `ios::out`, `ios::app`, `ios::binary`. Check `eof()`, close with `close()`. Functions `get`, `put`, `read`, `write`, `seekg`, `tellg`.

**Worked example.**
```cpp
ofstream f("a.txt"); f << "Hello\n"; f.close();
ifstream g("a.txt"); string s; getline(g, s);
```

**Common errors.** Forgetting `close()`; opening a nonexistent file for reading without a check.

---

## Unit 6 — Elementary Data Structures

### 6.1 Elementary data structures

**Definition.** A **data structure** organises data for efficient use. Linear: array, **stack** (LIFO; push/pop/top), **queue** (FIFO; enqueue/dequeue), linked list. Overflow = inserting into a full structure; underflow = removing from an empty one. Searching: linear search (O(n)), binary search (sorted array, O(log n)). Sorting: bubble, selection, insertion.

**Worked example.** Stack push 1, 2, 3 then pop: returns 3 (last in, first out). Queue enqueue 1, 2, 3 then dequeue: returns 1.

> **🧠 Mnemonic — stack vs queue**
> **"Stack of Plates (LIFO), Queue at a Counter (FIFO)"**
> Stack — Last In, First Out
> Queue — First In, First Out
> *Why it sticks:* a plate stack and a shop queue.

---

## Unit 7 — Artificial Intelligence (new content in the ICT syllabus)

### 7.1 Introduction to Artificial Intelligence

**Definition.** **AI** is the ability of machines to perform tasks that normally need human intelligence, such as learning, reasoning and perception. Branches: machine learning, natural language processing, computer vision, robotics. Machine learning: supervised, unsupervised, reinforcement.

> ⚠️ Unverified — the scope of the AI additions for Class 12 is not confirmed; this section gives only general background and should be checked against the Board syllabus.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | CPU parts | "CAR" | C — Control unit; A — ALU; R — Registers |
| 2 | De Morgan's law | "Break the bar, change the sign" | Break the line over the expression; Change AND to OR (or OR to AND) |
| 3 | program development phases | "All Dogs Can Test Dull Meals" | A — Analysis; D — Design; C — Coding; T — Testing; D — Documentation; M — Maintenance |
| 4 | loops | "For counts, While checks first, Do-while checks last" | for — known number of repetitions; while — entry-controlled; do-while — exit-controlled |
| 5 | address and value operators | "& = Address, * = Value" | & — address-of operator; * — dereference (value at address) |
| 6 | OOP pillars | "A PIE" | A — Abstraction; P — Polymorphism; I — Inheritance; E — Encapsulation |
| 7 | stack vs queue | "Stack of Plates (LIFO), Queue at a Counter (FIFO)" | Stack — Last In, First Out; Queue — First In, First Out |

---

## Sources

- Parent syllabus: `../GA_Class-12_Science-PCM.md` (§3.5 Elective Computer Science / C++)
- ISO C++ standard and standard library references (cppreference.com): https://en.cppreference.com

> The mnemonics were composed for these notes; the Board's detailed syllabus was not available.
