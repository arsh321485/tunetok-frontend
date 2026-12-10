---
notes_for: school|WB|Class-11|Science-PCM
board: WBCHSE
level: Class 11 (Senior Secondary)
subject: Computer Science
textbook: WBCHSE Class 11 Computer Science (Semesters I and II); standard introductory content
session: 2026-27
mnemonic_count: 7
last_written: 2026-10-14
---

# WBCHSE Class 11 — Computer Science (PCM fourth elective): Complete Study Notes
*Based on the syllabus in `../WB_Class-11_Science-PCM.md` §3.4 · Semester I = Units 1-3, Semester II = Units 4-6 (the syllabus numbers each semester 1-3; here Semester II is continued as 4-6)*

## How to use these notes
Each of the six units named in the syllabus is a `##` section; the syllabus lists no sub-topics, so each unit is split into `###` sections of standard content. Programming content uses C, the Class 11 language per the syllabus. Mnemonics (🧠) are collected at the end.

> ⚠️ Unverified — unit titles only come from the syllabus; the sub-sections are conventional introductory content and may differ from WBCHSE's own list.

---

## Unit 1 — Computer System and Organisation (Semester I, Unit 1)

### 1.1 Components of a computer system and the CPU

**Definition.** A **computer** is an electronic device that accepts input, processes data under stored instructions and produces output. The **CPU** has the arithmetic logic unit (ALU), control unit (CU) and registers.

**Key facts**
1. Von Neumann architecture: stored-program concept, one memory for instructions and data.
2. Fetch–decode–execute cycle.
3. Input devices (keyboard, mouse), output devices (monitor, printer), storage.
4. Generations: vacuum tubes, transistors, ICs, microprocessors, AI.

**Worked example.** Adding two numbers: fetch the ADD instruction, decode it, ALU computes, result written to a register.

**Common errors.** Calling the CPU the whole computer or the cabinet.

> **🧠 Mnemonic — instruction cycle**
> **"Fetch, Decode, Execute — FDE"**
> F — Fetch instruction from memory
> D — Decode it in the control unit
> E — Execute in the ALU
> *Why it sticks:* the order is the alphabet-like F-D-E chant.

### 1.2 Memory and storage

**Definition.** **Primary memory** (RAM, ROM) is directly accessed by the CPU; **secondary memory** (HDD, SSD, optical) is persistent storage.

**Key facts**
1. RAM is volatile; ROM is non-volatile. Cache is the fastest.
2. Units: 1 byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB.
3. Memory hierarchy: registers > cache > RAM > secondary.

**Worked example.** 4 GB = 4 × 1024 × 1024 × 1024 bytes.

**Common errors.** Saying ROM is volatile.

> **🧠 Mnemonic — memory hierarchy (fast to slow)**
> **"Really Cool Racers Show off"**
> R — Registers
> C — Cache
> R — RAM
> S — Secondary storage
> *Why it sticks:* speed and cost fall left to right.

### 1.3 Number systems and data representation

**Definition.** A **number system** represents values with a base: binary (2), octal (8), decimal (10), hexadecimal (16).

**Key facts**
1. Decimal → binary: repeated division by 2, read remainders upward.
2. Binary → decimal: sum of digit × 2ⁿ.
3. Character codes: ASCII (7-bit, 128 characters), Unicode.
4. Hex digits A–F = 10–15.

**Worked example.** 13₁₀ = 1101₂ (8 + 4 + 0 + 1).

**Common errors.** Reading remainders from top instead of bottom.

### 1.4 Boolean logic and logic gates

**Definition.** **Boolean algebra** operates on 0 and 1 using AND, OR, NOT.

**Key facts**
1. AND: output 1 only if both inputs 1; OR: 1 if any input is 1; NOT inverts.
2. NAND and NOR are universal gates; XOR is 1 when inputs differ.
3. De Morgan: (A·B)′ = A′ + B′; (A + B)′ = A′·B′.

**Worked example.** A = 1, B = 0: AND = 0, OR = 1, XOR = 1, NAND = 1.

**Common errors.** Confusing XOR with OR (XOR gives 0 for 1, 1).

### 1.5 Software, operating systems and translators

**Definition.** **System software** (OS, translators, utilities) manages hardware; **application software** performs user tasks. An **operating system** manages processes, memory, files and devices.

**Key facts**
1. Translators: compiler (whole program), interpreter (line by line), assembler (assembly → machine code).
2. Languages: machine, assembly, high-level.
3. Examples: Windows, Linux, Android.

**Worked example.** gcc is a compiler for C.

**Common errors.** Saying an interpreter produces a standalone executable.

---

## Unit 2 — Programming Fundamentals (Semester I, Unit 2)

### 2.1 Algorithms and flowcharts

**Definition.** An **algorithm** is a finite step-by-step procedure that solves a problem; a **flowchart** is its diagram.

**Key facts**
1. Properties: finiteness, definiteness, input, output, effectiveness.
2. Symbols: oval (start/stop), parallelogram (I/O), rectangle (process), diamond (decision).
3. Pseudocode is language-neutral description.

**Worked example.** Largest of two numbers: input A, B; if A > B print A else print B.

**Common errors.** Ambiguous steps and no terminating condition.

### 2.2 Programming constructs: sequence, selection, iteration

**Definition.** Every program is built from **sequence** (statements in order), **selection** (if/else) and **iteration** (loops).

**Key facts**
1. Variables hold data; constants do not change.
2. Operators: arithmetic, relational, logical, assignment.
3. Errors: syntax, runtime, logical.

**Worked example.** Sum of 1 to n: initialise s = 0; for i from 1 to n, s = s + i; print s.

**Common errors.** Confusing assignment with equality comparison.

> **🧠 Mnemonic — three structures of programming**
> **"SSI"**
> S — Sequence
> S — Selection
> I — Iteration
> *Why it sticks:* three letters, three building blocks.

### 2.3 Problem solving and debugging

**Key facts**
1. Steps: understand the problem, plan an algorithm, code, test, debug, document.
2. Debugging: trace tables, test cases (typical, boundary, invalid).

**Worked example.** Trace s for n = 3: s = 1, 3, 6.

**Common errors.** Testing only with typical input.

---

## Unit 3 — Introduction to C (Semester I, Unit 3)

### 3.1 Structure of a C program and data types

**Definition.** A C program begins execution at `main()`; the preprocessor handles `#include`.

**Key facts**
1. Basic data types: `int` (2/4 bytes), `float` (4), `double` (8), `char` (1).
2. Statements end with `;`; blocks use `{ }`.
3. Variables must be declared before use; identifiers are case-sensitive.
4. Format specifiers: `%d` int, `%f` float, `%c` char, `%s` string.

**Worked example.**
```c
#include <stdio.h>
int main() { int a = 5; printf("%d", a); return 0; }
```
Output: 5.

**Common errors.** Missing semicolon; wrong format specifier.

### 3.2 Operators and expressions

**Key facts**
1. Arithmetic + − * / %; integer division truncates (7/2 = 3).
2. Relational == != < > <= >=; logical && || !.
3. Increment ++ and decrement --; precedence: () > unary > * / % > + − > relational > logical > assignment.

**Worked example.** `7 % 3` = 1; `7 / 2` = 3; `7 / 2.0` = 3.5.

**Common errors.** Using `=` instead of `==` in a condition.

### 3.3 Control statements and loops

**Key facts**
1. `if`, `if-else`, `else if` ladder, `switch` with `break`.
2. Loops: `for` (known count), `while` (entry-controlled), `do-while` (exit-controlled, runs at least once).
3. `break` exits a loop; `continue` skips to the next iteration.

**Worked example.**
```c
for (int i = 1; i <= 5; i++) sum += i;   /* sum = 15 */
```

**Common errors.** Off-by-one in loop bounds; infinite loops; forgetting `break` in `switch`.

> **🧠 Mnemonic — C loops**
> **"For Knows, While Waits, Do Does-once"**
> for — known number of iterations
> while — tests before running
> do-while — runs once before testing
> *Why it sticks:* each loop's name hints its behaviour.

### 3.4 Arrays, strings and functions

**Key facts**
1. Array declaration `int a[5];` indexes 0 to 4.
2. Strings are `char` arrays ending with `'\0'`; `strlen`, `strcpy`, `strcmp` in `<string.h>`.
3. Function: return type, name, parameters; call by value copies arguments.
4. Recursion: a function calling itself with a base case.

**Worked example.** Factorial: `int f(int n){ return n<=1 ? 1 : n*f(n-1); }` → f(4) = 24.

**Common errors.** Accessing a[5] of a 5-element array; missing the base case.

---

## Unit 4 — Data Structure (Semester II, Unit 1)

### 4.1 Introduction and classification

**Definition.** A **data structure** is a way of organising data for efficient access and modification.

**Key facts**
1. Linear: array, linked list, stack, queue. Non-linear: tree, graph.
2. Operations: traversal, insertion, deletion, searching, sorting.
3. Time complexity measured in big-O notation.

**Worked example.** Accessing an array element by index is O(1); searching an unsorted array is O(n).

**Common errors.** Calling a tree a linear structure.

### 4.2 Stacks and queues

**Definition.** A **stack** is LIFO (last in, first out) with push and pop; a **queue** is FIFO with enqueue and dequeue.

**Key facts**
1. Stack uses: function calls, undo, expression evaluation.
2. Queue uses: scheduling, buffering; variants: circular, priority, deque.
3. Overflow (full) and underflow (empty) conditions.

**Worked example.** Push 1, 2, 3 then pop → 3. Enqueue 1, 2, 3 then dequeue → 1.

**Common errors.** Mixing LIFO and FIFO.

> **🧠 Mnemonic — stack vs queue**
> **"Stack = Plates, Queue = People"**
> Stack — LIFO, like a pile of plates
> Queue — FIFO, like people in a line
> *Why it sticks:* you take the top plate; the first person in line is served first.

### 4.3 Linked lists

**Definition.** A **linked list** is a sequence of nodes, each holding data and a pointer to the next node.

**Key facts**
1. Types: singly, doubly, circular.
2. Insertion/deletion O(1) when the position is known; no random access.
3. Uses dynamic memory (`malloc`, `free` in C).

**Worked example.** Insert at head: new->next = head; head = new.

**Common errors.** Losing the head pointer; memory leaks.

### 4.4 Searching and sorting

**Key facts**
1. Linear search O(n); binary search O(log n) on a sorted array.
2. Bubble, selection and insertion sorts are O(n²); merge sort O(n log n).
3. Bubble sort repeatedly swaps adjacent out-of-order elements.

**Worked example.** Binary search for 7 in [1, 3, 5, 7, 9]: mid = 5 → go right; mid = 7 found.

**Common errors.** Applying binary search to an unsorted list.

---

## Unit 5 — Computer Networks (Semester II, Unit 2)

### 5.1 Network basics and types

**Definition.** A **computer network** connects computers to share data and resources.

**Key facts**
1. Types by size: PAN, LAN, MAN, WAN. The Internet is a network of networks.
2. Devices: hub, switch, router, modem, bridge, gateway.
3. Transmission media: twisted pair, coaxial, optical fibre, wireless.

**Worked example.** A school lab connected by a switch is a LAN.

**Common errors.** Confusing a hub (broadcasts) with a switch (forwards to the destination port).

> **🧠 Mnemonic — network sizes**
> **"Pan, Lan, Man, Wan — Personal to World"**
> PAN — personal area
> LAN — local area
> MAN — metropolitan area
> WAN — wide area
> *Why it sticks:* the area grows from personal to wide.

### 5.2 Topologies

**Key facts**
1. Bus, star, ring, mesh, tree.
2. Star: central hub/switch, easy fault isolation but central failure; mesh: most reliable, costly.
3. Bus: single backbone cable, cheap, a cable break stops all.

**Worked example.** Failure of one node in a star network does not stop others.

**Common errors.** Claiming the ring topology is unaffected by a single failure (in a simple ring it breaks).

### 5.3 Protocols and the Internet

**Definition.** A **protocol** is a set of rules governing communication.

**Key facts**
1. TCP/IP suite; HTTP/HTTPS (web), FTP (files), SMTP/POP3/IMAP (email), DNS (name to IP).
2. IPv4: 32-bit address (e.g. 192.168.1.1); IPv6: 128-bit.
3. OSI model: 7 layers; TCP/IP: 4 layers.

**Worked example.** Typing a URL: DNS resolves the domain to an IP, HTTP requests the page over TCP.

**Common errors.** Saying IPv4 is 64-bit.

> **🧠 Mnemonic — OSI layers (top to bottom)**
> **"All People Seem To Need Data Processing"**
> A — Application
> P — Presentation
> S — Session
> T — Transport
> N — Network
> D — Data link
> P — Physical
> *Why it sticks:* standard acrostic for layers 7 down to 1.

### 5.4 Network security

**Key facts**
1. Threats: virus, worm, trojan, phishing, ransomware.
2. Defences: firewall, antivirus, encryption, strong passwords, authentication.
3. Cryptography: symmetric (one key) vs asymmetric (public/private key).

**Worked example.** HTTPS encrypts the traffic between browser and server.

**Common errors.** Believing a firewall removes viruses already on the computer.

---

## Unit 6 — Ethics (Semester II, Unit 3)

### 6.1 Cyber ethics and netiquette

**Definition.** **Cyber ethics** is the code of responsible behaviour on the Internet.

**Key facts**
1. Respect privacy; avoid cyberbullying, plagiarism and hacking.
2. Netiquette: be polite, verify before sharing, respect others' opinions.

**Worked example.** Quoting an article requires attribution.

**Common errors.** Treating freely available content as free to copy.

### 6.2 Intellectual property, licensing and cyber law

**Definition.** **Intellectual property** includes copyrights, patents and trademarks.

**Key facts**
1. Software licences: proprietary, free software, open source, freeware, shareware.
2. India's Information Technology Act, 2000 covers cyber offences and e-commerce.
3. Plagiarism, piracy, hacking (ethical vs malicious) and identity theft are cyber offences.

**Worked example.** Using a cracked copy of paid software is piracy.

**Common errors.** Confusing freeware (no cost, source closed) with open source (source available).

> ⚠️ Unverified — the exact sections of the IT Act 2000 relevant to the WBCHSE syllabus were not checked; none are cited here.

### 6.3 Digital footprint, e-waste and social impact

**Key facts**
1. Digital footprint: the trail of data left online (active and passive).
2. E-waste: recycle, reuse, reduce; hazardous metals (lead, mercury).
3. Digital divide and accessibility.

**Worked example.** Posts and search history create an online footprint.

**Common errors.** Assuming deleted posts are gone permanently.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | instruction cycle | Fetch, Decode, Execute — FDE | F — Fetch instruction from memory; D — Decode it in the control unit; E — Execute in the ALU |
| 2 | memory hierarchy (fast to slow) | Really Cool Racers Show off | R — Registers; C — Cache; R — RAM; S — Secondary storage |
| 3 | three structures of programming | SSI | S — Sequence; S — Selection; I — Iteration |
| 4 | C loops | For Knows, While Waits, Do Does-once | for — known number of iterations; while — tests before running; do-while — runs once before testing |
| 5 | stack vs queue | Stack = Plates, Queue = People | Stack — LIFO, like a pile of plates; Queue — FIFO, like people in a line |
| 6 | network sizes | Pan, Lan, Man, Wan — Personal to World | PAN — personal area; LAN — local area; MAN — metropolitan area; WAN — wide area |
| 7 | OSI layers (top to bottom) | All People Seem To Need Data Processing | A — Application; P — Presentation; S — Session; T — Transport; N — Network; D — Data link; P — Physical |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/WB-West-Bengal/WB_Class-11_Science-PCM.md` (§3.4 Computer Science).
- WBCHSE Class 11 Computer Science syllabus (wbchse.wb.gov.in) — not opened; unit titles from the parent syllabus.
- Standard introductory computer science and C-programming references.
