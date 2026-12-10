---
notes_for: school|CIE-India|Class-12|Vocational
board: CIE-India
level: Class 12 (AS & A Level, applied bundle)
subject: Computer Science (9618)
mnemonic_count: 15
last_written: 2026-10-15
---

# CIE-India Class 12 Vocational — Computer Science (9618): Complete Study Notes
*Based on §3.2 of `../CIE-India_Class-12_Vocational.md`*

## How to use these notes
Every content area in §3.2 has its own heading. Unit 1 covers the AS theory areas, Unit 2 programming and problem solving, Unit 3 the A2 areas. Mnemonics are marked 🧠 and collected at the end.

> ⚠️ Unverified — exact syllabus numbering (chapters 1-10 AS, 11-20 A2), pseudocode conventions and paper marks were not re-checked against the 9618 PDF. Use the Cambridge pseudocode guide in the official syllabus for exam syntax.

---

## Unit 1 — AS Theory Fundamentals

### 1.1 Information representation (binary, character sets, compression)

**Definition.** **Information representation** is how numbers, text, images and sound are encoded as binary patterns. **Binary** is base 2 using digits 0 and 1.

**Key facts**
1. Place values (8-bit): 128, 64, 32, 16, 8, 4, 2, 1.
2. Hexadecimal (base 16) uses 0-9 and A-F; one hex digit = 4 bits (a nibble). It is shorter and easier to read than binary.
3. Negative integers: two's complement. Invert bits, add 1; the most significant bit has weight negative 2^(n-1).
4. Character sets: ASCII (7-bit, 128 characters; extended 8-bit), Unicode (many languages, UTF-8/UTF-16).
5. Binary-prefix units: kibi (1024), mebi, gibi, tebi; decimal prefixes kilo (1000), mega, giga.
6. Bitmap image: resolution (pixels), colour depth (bits per pixel); file size = pixels x colour depth. Sound: sampling rate and sample resolution.
7. Compression: lossless (run-length encoding, keeps all data) and lossy (discards data, e.g. JPEG, MP3).

**Rules**
- Binary addition: 1+1 = 10 (carry 1); overflow occurs when the result exceeds the available bits.
- File size (bits) = width x height x colour depth for an uncompressed bitmap.

**Worked example.** Convert 77 to binary: 64+8+4+1 = 01001101. Hex: 0100 1101 = 4D. Two's complement of -5 (8 bits): 5 = 00000101; invert = 11111010; add 1 = 11111011.

**Common errors**
- Treating "kilobyte" and "kibibyte" as identical in a question that uses the binary prefixes.
- Forgetting to give the answer in the requested number of bits.

> **🧠 Mnemonic — 8-bit place values**
> **"Double Each Time"** — start at 1 and double
> 1, 2, 4, 8, 16, 32, 64, 128 — double each time
> *Why it sticks:* every place is double the one on its right; write the row once and tick which are on.

> **🧠 Mnemonic — lossless versus lossy**
> **"Lossless Loses Nothing, Lossy Loses Lots"**
> Lossless — exact original rebuilt (RLE, PNG)
> Lossy — detail permanently removed (JPEG, MP3)
> *Why it sticks:* the repeated "L" words pair each term with its meaning.

### 1.2 Communication and networking (topologies, protocols, TCP/IP)

**Definition.** A **protocol** is an agreed set of rules for communication. **TCP/IP** is the protocol suite of the Internet.

**Key facts**
1. Topologies: bus, star, mesh (full and partial), hybrid; LAN versus WAN; client-server versus peer-to-peer.
2. TCP/IP four layers: Application, Transport, Internet, Link.
3. Application protocols: HTTP/HTTPS, FTP, SMTP, POP3, IMAP.
4. IPv4 uses 32-bit addresses (dotted decimal); IPv6 uses 128-bit.
5. Packet switching splits data into packets, each routed independently and reassembled; circuit switching reserves a path.
6. Circuit components: routers, switches, gateways, bridges, repeaters, modems, WAPs.
7. Wired (copper, fibre) versus wireless (Wi-Fi, Bluetooth, satellite).

**Rules**
- DNS translates a domain name to an IP address.
- Layer order from top: Application, Transport, Internet, Link.

**Worked example.** Describe sending an email: composed in client (application), sent to the SMTP server, forwarded between servers, retrieved by the recipient via POP3 or IMAP; each hop splits data into packets by TCP and routes them by IP.

**Common errors**
- Naming OSI layers when TCP/IP layers are asked.
- Confusing SMTP (sending) with POP3/IMAP (retrieving).

> **🧠 Mnemonic — TCP/IP layers (top to bottom)**
> **"All Teachers Insist on Learning"**
> A — Application
> T — Transport
> I — Internet
> L — Link
> *Why it sticks:* the sentence order matches the stack.

### 1.3 Hardware (logic gates, processors, RISC/CISC)

**Definition.** A **logic gate** is a circuit that performs a Boolean operation on one or more binary inputs. A **processor** executes instructions via the fetch-decode-execute cycle.

**Key facts**
1. Gates: NOT, AND, OR, NAND, NOR, XOR. Truth tables list all input combinations.
2. Half adder: sum = A XOR B, carry = A AND B. Full adder adds a carry-in.
3. Von Neumann architecture: program and data in the same memory. Registers: PC, MAR, MDR, CIR, ACC; units: ALU, control unit; buses: address, data, control.
4. Fetch: PC to MAR, memory content to MDR to CIR, PC incremented. Then decode and execute.
5. RISC: few simple, fixed-length instructions, one cycle each, more registers, relies on software, suits pipelining. CISC: many complex, variable-length instructions, fewer lines of code.
6. Factors that raise performance: clock speed, cores, cache, bus width.
7. Interrupts: signal to the processor to pause the current task; handled by an ISR, then the state is restored.

**Rules**
- XOR is 1 only when the inputs differ. NAND and NOR are universal gates.

**Worked example.** Truth table of A XOR B: 00 -> 0, 01 -> 1, 10 -> 1, 11 -> 0.

**Common errors**
- Writing RISC as "fewer instructions in the program" (it means a smaller instruction set).
- Mixing MAR (holds address) and MDR (holds data).

> **🧠 Mnemonic — fetch-decode-execute registers**
> **"Please Many Cats Admire Mice"**
> P — Program counter
> M — Memory address register
> C — Current instruction register
> A — Accumulator
> (MDR sits between memory and CIR)
> *Why it sticks:* a small story with the registers in the order used.

### 1.4 System and security software

**Definition.** **System software** manages and supports hardware and application software. **Security software** protects against threats.

**Key facts**
1. Operating system: manages memory, processes, files, devices, security and the user interface; provides scheduling and paging.
2. Utility programs: defragmenter, disk formatter, backup, compression, anti-virus.
3. Library programs and device drivers.
4. Security measures: authentication, encryption, firewalls, anti-malware, access control, backup, audit logs.
5. Types of malware: virus, worm, trojan, spyware, ransomware, logic bomb.

**Worked example.** Explain paging: memory is split into fixed-size pages; when RAM is full, inactive pages move to virtual memory on disk; excessive swapping causes thrashing and slows the machine.

**Common errors**
- Treating a driver as an application.
- Calling every malware item "a virus".

> **🧠 Mnemonic — malware types**
> **"Very Wicked Trolls Steal Real Loot"**
> V — Virus
> W — Worm
> T — Trojan
> S — Spyware
> R — Ransomware
> L — Logic bomb
> *Why it sticks:* a villain story names each one.

### 1.5 Ethics and IP

**Definition.** **Ethics** concerns right and wrong use of computing. **Intellectual property (IP)** is creative work protected by law.

**Key facts**
1. Professional bodies publish codes of ethics (for example ACM/IEEE and BCS): public interest, competence, integrity, duty to employer.
2. Copyright protects expressions of ideas; licences: free software, open source, freeware, shareware, commercial/proprietary.
3. Plagiarism and software piracy are unethical and unlawful.
4. AI raises issues of bias, accountability and privacy.

> ⚠️ Unverified — the exact codes named in the 9618 syllabus (ACM/IEEE, BCS) should be confirmed in the PDF; Indian copyright law specifics are not examined.

**Worked example.** A developer copies open-source code into a commercial product: check the licence; some require derived work to be released under the same licence.

**Common errors**
- Equating "free software" with "no licence".

> **🧠 Mnemonic — software licences**
> **"Pay, Share, Free, Open"**
> Pay — commercial
> Share — shareware (trial)
> Free — freeware
> Open — open source (code visible)
> *Why it sticks:* a short ladder from most to least restricted.

### 1.6 Databases (relational design, SQL, normalisation to 3NF)

**Definition.** A **relational database** stores data in related tables. **Normalisation** organises tables to remove redundancy and anomalies.

**Key facts**
1. Entity-relationship diagrams: one-to-one, one-to-many, many-to-many (resolve with a link table).
2. Keys: primary, foreign, composite, candidate, secondary.
3. 1NF: atomic values, no repeating groups. 2NF: 1NF and no partial dependency on part of a composite key. 3NF: 2NF and no non-key attribute depends on another non-key attribute.
4. DBMS features: data dictionary, access rights, backup, query processor.
5. DDL (CREATE, ALTER) and DML (SELECT, INSERT, UPDATE, DELETE).

**Rules**
- `SELECT fields FROM table WHERE condition ORDER BY field;` and GROUP BY with aggregates SUM, COUNT, AVG, MAX, MIN. JOIN links tables on a key.

**Worked example.** `SELECT Name FROM Student WHERE Marks > 70 ORDER BY Name;` returns students above 70 in alphabetical order.

**Common errors**
- Using the wrong key in a JOIN.
- Skipping 2NF: partial dependency only arises with composite keys.

> **🧠 Mnemonic — normal forms**
> **"The Key, the Whole Key, and Nothing but the Key"**
> 1NF — atomic (the key identifies a row)
> 2NF — the whole key (no partial dependency)
> 3NF — nothing but the key (no transitive dependency)
> *Why it sticks:* a well-known classroom phrase mirrors the oath.

---

## Unit 2 — Algorithms and Programming

### 2.1 Algorithm design and problem solving (pseudocode, stacks, queues, linked lists)

**Definition.** An **algorithm** is an ordered set of steps to solve a problem. **Pseudocode** is structured, language-independent code.

**Key facts**
1. Constructs: sequence, selection (IF, CASE), iteration (FOR, WHILE, REPEAT-UNTIL).
2. Stack: last in, first out; operations push, pop, peek. Queue: first in, first out; enqueue, dequeue. Linked list: nodes with data and pointer; insertion and deletion without shifting.
3. Standard algorithms: linear search, binary search (sorted data), bubble sort, insertion sort.
4. Testing: normal, boundary, erroneous data; trace tables; dry runs.
5. Structured design: top-down, stepwise refinement, structure charts, flowcharts.

**Rules**
- Binary search halves the range each step: at most about log2 n comparisons.

**Worked example.** Linear search in pseudocode:
```
Found <- FALSE
FOR i <- 1 TO n
   IF List[i] = Target THEN Found <- TRUE
NEXT i
```

**Common errors**
- Binary search on unsorted data.
- Off-by-one errors in loop bounds.

> **🧠 Mnemonic — stack versus queue**
> **"Stack of Plates, Queue at the Counter"**
> Stack — last on, first off (LIFO)
> Queue — first come, first served (FIFO)
> *Why it sticks:* picture the plates and the shop line.

### 2.2 Programming paradigms (procedural, OOP, declarative)

**Definition.** A **programming paradigm** is a style of structuring programs.

**Key facts**
1. Procedural: step-by-step procedures and functions, local and global variables, parameters.
2. OOP: classes (blueprints) and objects (instances); attributes and methods; encapsulation, inheritance, polymorphism.
3. Declarative: state what is wanted, not how (SQL, Prolog facts and rules).
4. Low-level: assembly and machine code, addressing modes, instruction sets.

**Worked example.** Class Vehicle with attribute Speed and method Move; Car inherits Vehicle and overrides Move; calling Move on a Car object runs the Car version (polymorphism).

**Common errors**
- Defining an object as a class.
- Saying inheritance copies code rather than reuses it.

> **🧠 Mnemonic — OOP pillars**
> **"PIE"**
> P — Polymorphism
> I — Inheritance
> E — Encapsulation
> *Why it sticks:* a pie has three slices; each is a core idea.

---

## Unit 3 — A2 Advanced Theory

### 3.1 Boolean algebra and Karnaugh maps

**Definition.** **Boolean algebra** manipulates logic expressions; a **Karnaugh map** (K-map) is a grid for simplifying them.

**Key facts**
1. Laws: De Morgan (NOT(A AND B) = NOT A OR NOT B), distributive, absorption, identity.
2. K-map: Gray-code ordering of rows and columns; group 1s in powers of two (1, 2, 4, 8), rectangles may wrap.
3. Larger groups mean simpler terms.
4. Flip-flops (SR, JK) store one bit.

**Worked example.** Simplify A.B + A.NOT B: = A.(B + NOT B) = A.

**Common errors**
- Using binary order instead of Gray code on K-map axes.
- Grouping sizes that are not powers of two.

> **🧠 Mnemonic — De Morgan**
> **"Break the line, change the sign"**
> NOT(A.B) -> NOT A + NOT B
> NOT(A+B) -> NOT A . NOT B
> *Why it sticks:* the bar breaks and AND flips to OR.

### 3.2 Virtual machines

**Definition.** A **virtual machine (VM)** is software emulating a computer, running an OS or code on top of a host.

**Key facts**
1. Benefits: isolation and security, testing on many OSs, portability (e.g. bytecode run by an interpreter VM), efficient hardware use.
2. Drawbacks: slower than native, needs host resources.

**Worked example.** A Java program compiles to bytecode that any JVM runs, so the same file works on Windows or Linux.

**Common errors**
- Confusing a VM with virtual memory.

> **🧠 Mnemonic — VM benefits**
> **"Safe, Portable, Testable"**
> Safe — isolated from host
> Portable — runs anywhere
> Testable — try other OSs
> *Why it sticks:* three adjectives to quote in an answer.

### 3.3 Translation software

**Definition.** **Translation software** converts source code into machine code or executes it directly.

**Key facts**
1. Compiler: translates whole program, produces an executable, reports errors after the scan.
2. Interpreter: translates and runs line by line; slower, easier debugging.
3. Assembler converts assembly to machine code.
4. Compilation stages: lexical analysis, syntax analysis, code generation, optimisation.

**Worked example.** Choose a compiler for a finished game for speed; choose an interpreter during learning to see errors quickly.

**Common errors**
- Saying a compiler "runs" the program.

> **🧠 Mnemonic — compilation stages**
> **"Lazy Sailors Generate Output"**
> L — Lexical analysis
> S — Syntax analysis
> G — Code generation
> O — Optimisation
> *Why it sticks:* the stages in order.

### 3.4 Further data structures (binary trees, hash tables, graphs)

**Definition.** A **binary tree** has nodes with at most two children; a **hash table** maps keys to storage via a hash function; a **graph** is vertices joined by edges.

**Key facts**
1. Binary search tree: left subtree smaller, right larger; in-order traversal gives sorted order.
2. Traversals: pre-order, in-order, post-order.
3. Hash collision handling: chaining, linear probing.
4. Graphs: directed/undirected, weighted; stored as adjacency lists or matrices.

**Worked example.** Insert 8, 3, 10, 1 into a BST: 8 root, 3 left, 10 right, 1 left of 3. In-order: 1, 3, 8, 10.

**Common errors**
- Mixing up traversal orders.

> **🧠 Mnemonic — tree traversals**
> **"Pre = Root first, In = Root middle, Post = Root last"**
> Pre-order: root, left, right
> In-order: left, root, right
> Post-order: left, right, root
> *Why it sticks:* the prefix tells where the root goes.

### 3.5 Recursion

**Definition.** **Recursion** is when a function calls itself with a smaller problem until a base case is reached.

**Key facts**
1. Needs a base case and a general (recursive) case.
2. Uses the call stack; deep recursion may overflow.
3. Any recursion can be rewritten iteratively.

**Worked example.**
```
FUNCTION Fact(n)
   IF n = 0 THEN RETURN 1
   ELSE RETURN n * Fact(n - 1)
ENDFUNCTION
```
Fact(3) = 3 x 2 x 1 x 1 = 6.

**Common errors**
- No base case, causing infinite calls.

> **🧠 Mnemonic — recursion needs**
> **"Base then Better"**
> Base — stop condition
> Better — each call closer to the base
> *Why it sticks:* two checks before writing code.

### 3.6 Artificial intelligence (graphs, A*, machine-learning categories)

**Definition.** **Artificial intelligence** is computing that performs tasks normally needing human intelligence.

**Key facts**
1. Graph search: Dijkstra finds shortest path by cost; A* adds a heuristic estimate to the goal: f(n) = g(n) + h(n).
2. Machine learning: supervised (labelled data), unsupervised (finds structure), reinforcement (rewards).
3. Neural networks and back-propagation are used for learning.

> ⚠️ Unverified — depth expected for neural-network content in 9618 was not confirmed.

**Worked example.** Spam filtering is supervised: emails labelled spam/not spam train the model.

**Common errors**
- Treating heuristic h(n) as the cost already travelled; that is g(n).

> **🧠 Mnemonic — A* formula**
> **"F is Gone plus Hope"**
> F — total estimate
> G — cost Gone so far
> H — Hope (heuristic) remaining
> *Why it sticks:* cost already spent plus guess ahead.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Binary place values | 1,2,4,8... | Doubling |
| 2 | Lossless vs lossy | Lossless Loses Nothing | RLE vs JPEG |
| 3 | TCP/IP layers | All Teachers Insist on Learning | Application, Transport, Internet, Link |
| 4 | Registers | Please Many Cats Admire Mice | PC, MAR, CIR, ACC |
| 5 | Malware | Very Wicked Trolls Steal Real Loot | Virus, Worm, Trojan, Spyware, Ransomware, Logic bomb |
| 6 | Licences | Pay, Share, Free, Open | Commercial, shareware, freeware, open |
| 7 | Normal forms | The Key, the Whole Key... | 1NF, 2NF, 3NF |
| 8 | Stack vs queue | Stack of Plates, Queue at the Counter | LIFO, FIFO |
| 9 | OOP pillars | PIE | Polymorphism, Inheritance, Encapsulation |
| 10 | De Morgan | Break the line, change the sign | Flip bar and operator |
| 11 | VM benefits | Safe, Portable, Testable | Isolation, portability, testing |
| 12 | Compilation stages | Lazy Sailors Generate Output | Lexical, Syntax, Generation, Optimisation |
| 13 | Tree traversals | Pre/In/Post root position | Root first/middle/last |
| 14 | Recursion | Base then Better | Base case, progress |
| 15 | A* | F is Gone plus Hope | f = g + h |

---

## Sources
- Parent syllabus: `../CIE-India_Class-12_Vocational.md` §3.2
- Cambridge International AS & A Level Computer Science 9618 syllabus (official PDF to be consulted for pseudocode conventions)
- General computer-science textbook knowledge.
