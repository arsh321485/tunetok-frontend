---
notes_for: school|TN|Class-11|Science-PCM
board: Tamil Nadu State Board (Samacheer Kalvi, TN DGE)
level: Class 11 (Higher Secondary First Year, Science-PCM, fourth optional)
subject: Computer Science
textbook: Computer Science, Standard Eleven (Tamil Nadu Textbook and Educational Services Corporation)
session: 2026-27
units_covered: 7
mnemonic_count: 22
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Science (PCM) — Computer Science: Complete Study Notes

*Based on §3.4 of `../TN_Class-11_Science-PCM.md` · Textbook: **Computer Science, Standard Eleven**, TN Textbook Corporation (Samacheer Kalvi)*

## How to use these notes

The syllabus paragraph names seven subject areas; each becomes a `##` unit here, and each named topic (and the sub-topics the paragraph lists inside it, such as the Python data structures) gets its own `###` heading. Each section gives a definition, key facts, rules, a worked example (code or a number-system conversion), common errors and, where useful, a mnemonic marked 🧠. All mnemonics are collected in the Master List at the end. Paper pattern: 70 theory + 20 practical + 10 internal.

> ⚠️ Unverified — the exact chapter numbering and the Python/C++ split in the current Class 11 Computer Science book were not confirmed chapter-by-chapter. The subject areas are taken from the parent syllabus paragraph (reported from the state textbook's contents as indexed by third-party solution sites, not from a DGE syllabus circular). Unit order and the grouping of topics below follow that paragraph, and some foundation topics (for example Python tokens and operators) are added because the listed topics depend on them.

---

## Unit 1 — Computer Fundamentals and Number Systems

### 1.1 Introduction to computers and data processing

**Definition.** A **computer** is an electronic device that accepts **data** (raw facts), processes it according to a stored **program** and produces **information** (processed, meaningful data). The cycle is **input → process → output**, with storage alongside.

**Key facts**
1. Characteristics: speed, accuracy, diligence, versatility, storage capacity; no intelligence of its own (it follows instructions).
2. Data processing: collection, preparation, input, processing, output, storage.
3. **Hardware** = physical parts; **software** = programs (system software, application software); **firmware** = software stored in ROM.
4. Units of data: bit (0 or 1), nibble = 4 bits, byte = 8 bits, KB = 1024 bytes, MB = 1024 KB, GB = 1024 MB, TB = 1024 GB.

**Worked example.** A student enters marks (data) in a spreadsheet; the sheet totals and ranks them (processing); the rank list on screen is information. Size check: a 2 MB file = 2 × 1024 × 1024 = 2,097,152 bytes.

**Common errors.** Treating data and information as the same; using 1000 instead of 1024 for the binary storage multiples; calling the CPU the whole computer.

> **🧠 Mnemonic — Basic computer cycle**
> **"IPOS"**
> I — Input
> P — Process
> O — Output
> S — Storage
> *Why it sticks:* "IPOS" reads like "I post": data goes in, is processed and posted out.

### 1.2 Generations of computers

**Definition.** Computers are grouped into five **generations** by the main technology used.

**Key facts**

| Gen | Period | Technology | Example |
|---|---|---|---|
| 1st | 1940-56 | Vacuum tubes | ENIAC, UNIVAC |
| 2nd | 1956-63 | Transistors | IBM 1401 |
| 3rd | 1964-71 | Integrated circuits (IC) | IBM 360 |
| 4th | 1971-present | Microprocessors (VLSI) | PCs |
| 5th | present and future | Artificial intelligence, ULSI | AI systems |

Trend: smaller, faster, cheaper, more reliable with each generation. Languages: machine language (1st), assembly (2nd), high-level (3rd onward).

**Worked example.** Identify the generation: a machine using ICs with keyboards and monitors and the first operating systems is third generation.

**Common errors.** Mixing the dates; thinking the microprocessor belongs to the third generation.

> **🧠 Mnemonic — Generation technologies**
> **"Very Tiny Items Make Apps"**
> V — Vacuum tubes
> T — Transistors
> I — Integrated circuits
> M — Microprocessors
> A — Artificial intelligence
> *Why it sticks:* the story shrinks the parts step by step until apps appear.

### 1.3 Number systems — binary, octal, decimal, hexadecimal

**Definition.** A **number system** is a way of writing numbers using a set of digits; its **base (radix)** is the number of distinct digits. The value of a digit = digit × base^(position).

**Key facts**

| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F (A = 10, B = 11, C = 12, D = 13, E = 14, F = 15) |

1. Computers use binary because electronic circuits have two stable states (on/off).
2. Octal digit = 3 bits; hexadecimal digit = 4 bits (a nibble).
3. Positional weights: ..., 2³, 2², 2¹, 2⁰ for the integer part; 2⁻¹, 2⁻², ... for the fraction.

**Worked example.** Place values in 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀. The hex number 2F₁₆ = 2×16 + 15 = 47₁₀.

**Common errors.** Writing digit 8 or 9 in octal or 2 in binary; forgetting that letters in hex are digits.

> **🧠 Mnemonic — Hex letters**
> **"A Big Cat Does Eat Fish"**
> A = 10, B = 11, C = 12, D = 13, E = 14, F = 15
> *Why it sticks:* the sentence follows the alphabet; count from 10 as you say it.

### 1.4 Conversion between number systems

**Rules**
1. **Decimal → base b (integer):** divide repeatedly by b; read the remainders **from bottom to top**.
2. **Decimal fraction → base b:** multiply the fraction repeatedly by b; read the integer parts from top to bottom.
3. **Base b → decimal:** sum digit × bᵖᵒˢⁱᵗⁱᵒⁿ.
4. **Binary ↔ octal:** group bits in 3s (from the binary point); **binary ↔ hexadecimal:** group in 4s.
5. Octal/hex → binary: replace each digit by its 3-bit/4-bit code.

**Worked example 1 — Decimal to binary.** Convert 45₁₀.
1. 45 ÷ 2 = 22 r 1
2. 22 ÷ 2 = 11 r 0
3. 11 ÷ 2 = 5 r 1
4. 5 ÷ 2 = 2 r 1
5. 2 ÷ 2 = 1 r 0
6. 1 ÷ 2 = 0 r 1
Read upward: **101101₂**. Check: 32 + 8 + 4 + 1 = 45 ✓.

**Worked example 2 — Binary to hexadecimal.** 11010110₂ → groups of four: 1101 | 0110 → D | 6 → **D6₁₆**. To decimal: 13×16 + 6 = 214.

**Worked example 3 — Binary to octal.** 1011101₂ → from the right in 3s: 001 | 011 | 101 → 1 | 3 | 5 → **135₈**.

**Worked example 4 — Decimal fraction.** 0.625₁₀ to binary: 0.625 × 2 = 1.25 (1); 0.25 × 2 = 0.5 (0); 0.5 × 2 = 1.0 (1) → **0.101₂**.

**Worked example 5 — Hex to decimal.** 1A3₁₆ = 1×256 + 10×16 + 3 = 419.

**Common errors.** Reading remainders top to bottom; grouping bits from the left (the integer part must be grouped from the binary point leftward); not padding with zeros.

> **🧠 Mnemonic — Binary place values**
> **"1, 2, 4, 8, 16, 32, 64, 128"**
> each place doubles: 2⁰ to 2⁷
> *Why it sticks:* the doubling sequence is the same as in repeated-halving games; knowing it lets you convert by sight.

### 1.5 Binary arithmetic

**Rules**
- Addition: 0+0 = 0, 0+1 = 1, 1+0 = 1, **1+1 = 10** (write 0, carry 1), 1+1+1 = 11 (write 1, carry 1).
- Subtraction: 0−0 = 0, 1−0 = 1, 1−1 = 0, **0−1 = 1 with a borrow**.
- **1's complement:** flip every bit. **2's complement** = 1's complement + 1. Subtract A − B by A + (2's complement of B), discarding the final carry if positive.
- In an n-bit signed (2's complement) system, the range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1; the leftmost bit is the sign bit.

**Worked example 1.** 1011₂ + 0110₂.
1. Column 1: 1+0 = 1.
2. Column 2: 1+1 = 0 carry 1.
3. Column 3: 0+1+1 = 0 carry 1.
4. Column 4: 1+0+1 = 0 carry 1.
5. Carry: 1. Result **10001₂** (11 + 6 = 17 ✓).

**Worked example 2.** 7 − 5 in 4 bits by 2's complement. 5 = 0101; 1's complement 1010; add 1 → 1011. 0111 + 1011 = 1 0010; discard carry → **0010 = 2** ✓.

**Common errors.** Forgetting to add 1 after flipping; not discarding the carry; overflow with too few bits.

> **🧠 Mnemonic — 2's complement**
> **"FLIP and ADD ONE"**
> F — Flip all bits (1's complement)
> A — Add 1 to the result
> *Why it sticks:* like flipping a pancake and adding one more.

### 1.6 Character encoding — ASCII and Unicode

**Definition.** **Character encoding** assigns a number to each character. **ASCII** uses 7 bits (128 characters); extended ASCII uses 8 bits (256). **Unicode** is a universal standard that includes Tamil and all scripts (UTF-8, UTF-16, UTF-32). **BCD/EBCDIC** are older codes.

**Key facts**
1. ASCII: 'A' = 65, 'a' = 97, '0' = 48, space = 32. Lowercase = uppercase + 32.
2. UTF-8 is variable length (1 to 4 bytes) and ASCII-compatible.
3. Unicode lets one document contain Tamil and English together.
4. Tamil Unicode block: U+0B80 to U+0BFF.

**Worked example.** Encode "Hi": H = 72 = 01001000; i = 105 = 01101001.

**Common errors.** Saying ASCII supports Tamil; mixing up 7-bit and 8-bit capacities.

---

## Unit 2 — Computer Organisation

### 2.1 Basic organisation of a computer (Von Neumann architecture)

**Definition.** The **Von Neumann model** describes a computer with a CPU, memory (storing both data and program), input and output units connected by buses. The stored-program concept is its key idea.

**Key facts**
1. Parts: Input unit, CPU (ALU + CU + registers), memory unit, output unit.
2. **Buses:** data bus (carries data, bidirectional), address bus (carries addresses, unidirectional), control bus (control signals).
3. Instructions and data share the same memory and bus (the "Von Neumann bottleneck").

**Worked example.** Typing a letter: keyboard (input) → CPU processes → memory stores → monitor (output).

**Common errors.** Placing memory outside the system; confusing the three buses.

### 2.2 Central processing unit — ALU, control unit and registers

**Definition.** The **CPU** is the brain of the computer. The **ALU** performs arithmetic and logic operations; the **control unit (CU)** directs the other parts; **registers** are small, very fast storage inside the CPU.

**Key facts**
1. Registers: accumulator (results), program counter (address of next instruction), instruction register (current instruction), memory address register, memory data register.
2. Clock speed measured in Hz (GHz); more cores give parallel processing.
3. **Instruction cycle:** fetch → decode → execute → store.

**Worked example.** ADD 5, 3: the CU fetches the instruction, decodes it, the ALU adds, and the result goes to the accumulator.

**Common errors.** Saying the ALU controls devices; confusing registers with cache.

> **🧠 Mnemonic — Instruction cycle**
> **"FDES: Fetch, Decode, Execute, Store"**
> F — Fetch from memory
> D — Decode in the CU
> E — Execute in the ALU
> S — Store the result
> *Why it sticks:* "Fed Es" — the CPU is "fed" instructions one by one.

### 2.3 Memory — primary, secondary and cache

**Definition.** **Primary memory** (RAM, ROM) is directly accessed by the CPU; **secondary memory** stores data permanently; **cache** is a small fast memory between CPU and RAM.

**Key facts**

| Type | Volatile? | Use |
|---|---|---|
| RAM (SRAM, DRAM) | Yes | working memory |
| ROM (PROM, EPROM, EEPROM) | No | boot instructions |
| Cache | Yes | frequently used data |
| Hard disk, SSD, pen drive, optical disc | No | permanent storage |

1. Hierarchy from fastest/smallest to slowest/largest: registers, cache, RAM, secondary storage.
2. Flash memory (pen drives, SSD) is non-volatile and electrically erasable.
3. Capacity ranking: register < cache < RAM < hard disk.

**Worked example.** Why is cache used? RAM is slower than the CPU; frequently used data kept in cache avoids waiting.

**Common errors.** Calling ROM "read-only" so it cannot ever change (EEPROM can); calling RAM permanent.

> **🧠 Mnemonic — Memory hierarchy (fast to slow)**
> **"Really Clever Ravi Stores"**
> R — Registers
> C — Cache
> R — RAM
> S — Secondary storage
> *Why it sticks:* speed and cost fall, and capacity rises, in this order.

### 2.4 Input and output devices

**Definition.** **Input devices** send data to the computer; **output devices** present results.

**Key facts**
1. Input: keyboard, mouse, scanner, microphone, webcam, barcode/QR reader, touch screen, OMR, OCR, MICR, biometric devices, joystick.
2. Output: monitor (CRT, LCD, LED), printer (impact — dot matrix; non-impact — inkjet, laser), plotter, speaker, projector.
3. Some devices are both (touch screen, modem).
4. Printer speed: PPM (pages per minute); resolution: DPI.

**Worked example.** Classify: scanner (input), plotter (output), touch screen (both).

**Common errors.** Calling a laser printer an impact printer; classing a modem as input only.

### 2.5 Logic gates and Boolean algebra

**Definition.** A **logic gate** implements a Boolean function of binary inputs.

**Key facts**

| Gate | Expression | Output is 1 when |
|---|---|---|
| AND | A · B | both inputs 1 |
| OR | A + B | at least one input 1 |
| NOT | A′ | input is 0 |
| NAND | (A · B)′ | not both 1 |
| NOR | (A + B)′ | both 0 |
| XOR | A ⊕ B | inputs differ |

1. NAND and NOR are universal gates.
2. De Morgan's laws: (A · B)′ = A′ + B′; (A + B)′ = A′ · B′.
3. Identities: A + 0 = A; A · 1 = A; A + A′ = 1; A · A′ = 0.

**Worked example.** Truth table of A XOR B: 00→0, 01→1, 10→1, 11→0.

**Common errors.** Reading XOR as OR; thinking NOR is 1 when either input is 1.

---

## Unit 3 — Operating Systems and Free and Open-Source Software

### 3.1 Operating system — definition and functions

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between the user and the computer.

**Key facts**
1. Functions: process management, memory management, file management, device management, security and protection, user interface, job scheduling.
2. Interfaces: **CLI** (command line) and **GUI** (graphical).
3. Examples: Windows, Linux (Ubuntu, BOSS — India's own distribution), macOS, Android, iOS.
4. The **kernel** is the core that talks to hardware; the **shell** takes user commands.

**Worked example.** Printing a document: the OS queues the job (device management), allocates memory (memory management) and tracks the saved file (file management).

**Common errors.** Calling Microsoft Word an OS; treating the kernel and shell as the same.

> **🧠 Mnemonic — OS functions**
> **"Please Make Files Dance Safely"**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* the OS "choreographs" the machine like a dance teacher.

### 3.2 Types of operating systems

**Definition.** Operating systems are classified by how they handle jobs and users.

**Key facts**
1. **Batch:** jobs grouped and run without interaction.
2. **Single-user single-task** (MS-DOS) and **single-user multitasking** (Windows desktop).
3. **Multi-user** (Unix/Linux servers): many users at once.
4. **Time-sharing:** CPU time sliced among users.
5. **Real-time (RTOS):** strict deadlines (air-traffic, medical); hard and soft.
6. **Distributed**, **network** and **mobile** operating systems (Android, iOS).
7. **Embedded OS:** inside appliances.

**Worked example.** An ATM or a flight-control system needs a real-time OS because delay is unacceptable.

**Common errors.** Confusing multitasking (many programs, one user) with multi-user (many users).

### 3.3 Process, memory and file management

**Definition.** A **process** is a program in execution. States: new, ready, running, waiting, terminated.

**Key facts**
1. **Scheduling** algorithms: FCFS, shortest job first, round robin (time slice).
2. **Memory management:** allocation, paging, segmentation, **virtual memory** (disk used as extra RAM).
3. **File management:** a file has a name, type (extension), size and location; directories form a tree; operations: create, open, read, write, delete.
4. **Device management** uses drivers and spooling.
5. Deadlock occurs when processes wait for each other forever.

**Worked example.** Round robin with a 2-ms slice and jobs of 3 ms, 4 ms: P1 runs 2 ms, P2 runs 2 ms, P1 finishes 1 ms, P2 finishes 2 ms.

**Common errors.** Confusing a program (passive) with a process (active); thinking virtual memory is faster than RAM.

### 3.4 Free and Open-Source Software (FOSS)

**Definition.** **Free software** gives users freedom to run, study, modify and redistribute it ("free as in freedom", not price). **Open-source software** makes source code available under licences meeting the Open Source Definition. **FOSS** combines both.

**Key facts**
1. The four freedoms (FSF): use for any purpose; study and change the source; redistribute copies; distribute modified versions.
2. Licences: GNU General Public Licence (GPL, copyleft), BSD, MIT, Apache.
3. Examples: Linux kernel, LibreOffice, GIMP, Firefox, VLC, Python, Apache, MySQL.
4. **Proprietary** software (Windows, MS Office) keeps source code closed.
5. **Freeware** is free of cost but not necessarily open; **shareware** is free for a trial period.
6. Organisations: Free Software Foundation (Richard Stallman, GNU project, 1983), Linux (Linus Torvalds, 1991).
7. Advantages: low cost, security through scrutiny, customisation, no vendor lock-in. Tamil Nadu government promotes FOSS in schools.

**Worked example.** Classify: LibreOffice (FOSS), Photoshop (proprietary), WinZip trial (shareware), Skype (freeware).

**Common errors.** Equating "free" with "zero price"; treating freeware as open source.

> **🧠 Mnemonic — Four freedoms**
> **"RUSD: Run, Use-study, Share, Distribute-modified"**
> R — Run for any purpose
> S — Study and change the source
> S — Share copies
> D — Distribute your modified versions
> *Why it sticks:* "Rusty" - the four freedoms stop software from going rusty.

### 3.5 Booting and the Linux file system

**Definition.** **Booting** is starting the computer and loading the OS. **Cold boot**: starting from power off; **warm boot**: restarting.

**Key facts**
1. Steps: power on → BIOS/UEFI runs POST (power-on self-test) → bootloader → OS kernel is loaded into RAM.
2. Linux file system is a single tree rooted at `/`; /home holds user files, /bin commands, /etc configuration.
3. Basic commands: `ls` (list), `cd` (change directory), `pwd` (print working directory), `mkdir`, `rm`, `cp`, `mv`.
4. Case-sensitive: File.txt and file.txt differ.

**Worked example.** Commands: `mkdir school`, `cd school`, `pwd` → /home/user/school.

**Common errors.** Using Windows-style backslashes; forgetting case sensitivity.

---

## Unit 4 — Theory of Problem Solving and Algorithmic Thinking

### 4.1 Problem-solving steps

**Definition.** **Problem solving** is a systematic approach to finding a solution using a computer.

**Key facts**
1. Steps: analyse the problem, design the solution (algorithm/flowchart), code, test and debug, document and maintain.
2. Inputs, outputs and constraints are listed first.
3. **Testing** finds errors; **debugging** removes them.
4. Error types: syntax, logical, runtime.

**Worked example.** Problem: find the average of three marks. Input: m1, m2, m3; process: sum then divide by 3; output: average.

**Common errors.** Starting to code before analysis; confusing logical errors (wrong answer) with syntax errors (program will not run).

> **🧠 Mnemonic — Problem-solving cycle**
> **"A DCT D — Analyse, Design, Code, Test, Document"**
> A — Analyse
> D — Design
> C — Code
> T — Test
> D — Document
> *Why it sticks:* "A Doctor Does it": diagnose, plan, treat, check, record.

### 4.2 Algorithm — characteristics and representation

**Definition.** An **algorithm** is a finite, ordered set of unambiguous steps to solve a problem.

**Key facts**
1. Characteristics: finiteness, definiteness, input, output, effectiveness.
2. Control structures: **sequence**, **selection** (decision), **iteration** (loop).
3. Algorithms can be written in natural language, pseudocode or a flowchart.
4. Efficiency measured by time and space; ideas of best, average and worst case.

**Worked example (largest of three numbers).**
1. Start. 2. Read A, B, C. 3. If A > B and A > C, print A. 4. Else if B > C, print B. 5. Else print C. 6. Stop.

**Common errors.** Ambiguous steps like "do it quickly"; algorithms with no end condition.

### 4.3 Flowcharts

**Definition.** A **flowchart** is a diagram of the steps of an algorithm using standard symbols.

**Key facts**
1. Symbols: oval — start/stop (terminal); parallelogram — input/output; rectangle — process; diamond — decision; arrows — flow; small circle — connector.
2. Flow is top to bottom, left to right.
3. A decision diamond has one entry and two exits (Yes/No).
4. Advantages: visual clarity; limitations: hard to modify, bulky.

**Worked example.** Flowchart for the sum of the first n numbers: Start → read n → sum = 0, i = 1 → decision i ≤ n? Yes → sum = sum + i, i = i + 1 → back; No → print sum → Stop.

**Common errors.** Using a rectangle for a decision; flow lines crossing; missing Yes/No labels.

> **🧠 Mnemonic — Flowchart symbols**
> **"Oval Starts, Parallelogram Plays I/O, Rectangle Runs, Diamond Decides"**
> Oval — start/stop
> Parallelogram — input/output
> Rectangle — process
> Diamond — decision
> *Why it sticks:* the shapes match their jobs: a diamond is a crossroads.

### 4.4 Pseudocode

**Definition.** **Pseudocode** is an informal, language-independent description of an algorithm using structured English and programming-like keywords.

**Key facts**
1. Keywords: INPUT, OUTPUT, SET, IF–THEN–ELSE–ENDIF, WHILE–ENDWHILE, FOR–ENDFOR.
2. Indentation shows structure.
3. Not executable; focus on logic.

**Worked example (factorial).**
```
INPUT n
SET f = 1
FOR i = 1 TO n
    f = f * i
ENDFOR
OUTPUT f
```
For n = 4: f = 1·1 = 1; 1·2 = 2; 2·3 = 6; 6·4 = 24.

**Common errors.** Writing language-specific syntax; missing ENDIF/ENDFOR.

### 4.5 Computational thinking — decomposition, pattern recognition, abstraction

**Definition.** **Computational thinking** is solving problems in a way a computer can execute: **decomposition** (break into smaller parts), **pattern recognition** (find similarities), **abstraction** (ignore unnecessary detail), **algorithm design** (write steps).

**Key facts**
1. Decomposition: a school timetable splits into teachers, rooms, periods.
2. Pattern recognition: all sorting tasks compare and swap.
3. Abstraction: a map shows roads, not every house.
4. Algorithmic thinking connects the four.

**Worked example.** Making a mobile app for attendance: decompose into login, mark, store, report; spot the repeated "read list" pattern; abstract away student details to roll number and status.

**Common errors.** Treating abstraction as "hiding errors"; skipping decomposition for large tasks.

> **🧠 Mnemonic — Computational thinking pillars**
> **"DPAA — Dad Plans A-Alarm"**
> D — Decomposition
> P — Pattern recognition
> A — Abstraction
> A — Algorithm design
> *Why it sticks:* the odd phrase "Dad Plans A-Alarm" lines up the four initials.

### 4.6 Sample algorithms — prime test, factorial, Fibonacci, GCD

**Key facts**
1. **Prime test:** a number n > 1 is prime if no integer from 2 to √n divides it.
2. **GCD (Euclid):** GCD(a, b) = GCD(b, a mod b) until b = 0.
3. **Fibonacci:** 0, 1, 1, 2, 3, 5, 8, ... each term the sum of the previous two.
4. **Swapping** two values needs a temporary variable.

**Worked example (Euclid).** GCD(48, 18): 48 mod 18 = 12; GCD(18, 12): 18 mod 12 = 6; GCD(12, 6): 12 mod 6 = 0; GCD = **6**.

**Worked example (prime).** n = 29: √29 ≈ 5.4; test 2, 3, 4, 5; none divides; prime.

**Common errors.** Testing up to n (inefficient); forgetting that 1 is not prime.

---

## Unit 5 — Introduction to Python Programming

### 5.1 Introduction to Python and its modes

**Definition.** **Python** is a high-level, interpreted, general-purpose programming language created by Guido van Rossum (released 1991).

**Key facts**
1. Features: simple syntax, interpreted, dynamically typed, portable, free/open-source, huge libraries.
2. **Interactive mode** (`>>>` prompt, line-by-line) and **script mode** (programs saved as `.py`).
3. Indentation defines blocks (typically 4 spaces).
4. Comments begin with `#`; multiline strings use triple quotes.
5. IDLE is the bundled IDE.

**Worked example.**
```python
print("Hello, Tamil Nadu!")
```
Output: Hello, Tamil Nadu!

**Common errors.** Mixed tabs and spaces; forgetting that Python is case-sensitive (`Print` is wrong).

### 5.2 Tokens, variables and data types

**Definition.** **Tokens** are the smallest units of a program: keywords (`if`, `while`), identifiers (names), literals, operators, punctuators. A **variable** is a named reference to a value.

**Key facts**
1. Identifier rules: letters, digits, underscore; cannot start with a digit; no keywords.
2. Data types: `int`, `float`, `complex`, `str`, `bool`, `list`, `tuple`, `set`, `dict`, `NoneType`.
3. `type(x)` tells the type; conversions: `int()`, `float()`, `str()`.
4. Mutable: list, set, dict; immutable: int, float, str, tuple.

**Worked example.**
```python
a = 7        # int
b = 3.5      # float
c = "Hi"     # str
print(type(a), type(b), type(c))
```
Output: `<class 'int'> <class 'float'> <class 'str'>`

**Common errors.** Starting a variable with a digit; treating `"5"` as a number; using a keyword as a name.

> **🧠 Mnemonic — Python data types**
> **"I Frequently Cook Sweet Biryani, Like Tamil Special Dosas"**
> I — int; F — float; C — complex; S — str; B — bool
> L — list; T — tuple; S — set; D — dict
> *Why it sticks:* a dinner menu where the foods follow the data types in order.

### 5.3 Operators and expressions

**Definition.** An **operator** acts on **operands**; an **expression** combines them to give a value.

**Key facts**
1. Arithmetic: `+ - * / // % **` (`/` true division, `//` floor division, `%` remainder, `**` power).
2. Relational: `== != > < >= <=`. Logical: `and or not`. Assignment: `= += -= *= /=`. Identity: `is`. Membership: `in`, `not in`.
3. **Precedence (high to low):** `()`, `**`, unary `-`, `* / // %`, `+ -`, comparison, `not`, `and`, `or`.

**Worked example.**
```python
print(17 // 5, 17 % 5, 2 ** 3 ** 2)   # 3 2 512
```
`2 ** 3 ** 2` = 2 ** 9 = 512 (power is right-associative). 17 // 5 = 3; 17 % 5 = 2.

**Common errors.** Using `=` for comparison; expecting `/` to give an integer; ignoring right-associativity of `**`.

> **🧠 Mnemonic — Order of operations**
> **"BODMAS"**
> B — Brackets; O — Orders (powers); D — Division; M — Multiplication; A — Addition; S — Subtraction
> *Why it sticks:* the standard acronym; Python also adds `//` and `%` at the D/M level.

### 5.4 Input and output

**Definition.** `input()` reads text from the keyboard and returns a **string**; `print()` displays output.

**Key facts**
1. Convert as needed: `int(input())`, `float(input())`.
2. `print(a, b, sep=",", end="")` controls separator and ending.
3. f-strings: `print(f"Total = {t}")`; `format()` and `%` also exist.
4. `eval()` evaluates an expression string.

**Worked example.**
```python
name = input("Name: ")
age = int(input("Age: "))
print("Next year", name, "will be", age + 1)
```
Input: Arun, 16 → Output: Next year Arun will be 17.

**Common errors.** Adding strings from `input()` without converting (`"5" + "3"` is `"53"`); forgetting the prompt quotes.

### 5.5 Control structures — conditional statements

**Definition.** **Selection** executes a block only if a condition is true: `if`, `if–else`, `if–elif–else`, nested if.

**Key facts**
1. Syntax: `if condition:` then an indented block.
2. Any non-zero or non-empty value is `True`.
3. Conditional expression: `x if cond else y`.
4. `elif` stops at the first true branch.

**Worked example (grade).**
```python
m = int(input())
if m >= 90:
    print("A")
elif m >= 75:
    print("B")
else:
    print("C")
```
For m = 80 prints B.

**Common errors.** Missing colon; wrong indentation; `=` instead of `==`; `else if`.

### 5.6 Control structures — looping statements

**Definition.** **Iteration** repeats a block: `while` (condition-controlled) and `for` (iterates a sequence). `range(start, stop, step)` generates numbers up to but not including `stop`.

**Key facts**
1. `for i in range(1, 6)` gives 1..5.
2. Loop `else` runs if the loop ends without `break`.
3. Infinite loop risk if the `while` condition never becomes false.
4. Nested loops give patterns.

**Worked example (sum of 1 to n).**
```python
n = 5
s = 0
for i in range(1, n + 1):
    s += i
print(s)       # 15
```
Trace: s = 1, 3, 6, 10, 15.

**Worked example 2 (pattern).**
```python
for i in range(1, 4):
    print("*" * i)
```
Output: `*`, `**`, `***`.

**Common errors.** `range(5)` thought to include 5; forgetting to update the `while` variable; off-by-one.

### 5.7 Jump statements — break, continue and pass

**Definition.** `break` exits the loop; `continue` skips to the next iteration; `pass` does nothing (placeholder).

**Worked example.**
```python
for i in range(1, 8):
    if i == 3:
        continue
    if i == 6:
        break
    print(i, end=" ")
```
Output: 1 2 4 5 (3 skipped, loop stopped at 6).

**Common errors.** Using `break` outside a loop; confusing `continue` with `pass`.

> **🧠 Mnemonic — Jump statements**
> **"BCP — Break Cuts, Continue Skips, Pass Pauses"**
> Break — leave the loop
> Continue — skip this turn
> Pass — do nothing
> *Why it sticks:* three verbs for three effects.

### 5.8 Functions

**Definition.** A **function** is a named, reusable block of code defined with `def`; it may take **parameters** and may `return` a value.

**Key facts**
1. Types: built-in (`len`, `max`, `abs`), module functions (`math.sqrt`), user-defined.
2. Arguments: positional, keyword, default (`def f(a, b=2)`), variable-length (`*args`).
3. Scope: **local** vs **global**; LEGB resolution order.
4. A function without `return` returns `None`.
5. Recursion: a function calling itself with a base case.
6. Calling syntax: `f(3, 4)`.

**Worked example.**
```python
def area(l, b=1):
    return l * b

print(area(5, 4))   # 20
print(area(5))      # 5
```

**Worked example 2 (factorial by recursion).**
```python
def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1)
print(fact(4))      # 24
```

**Common errors.** Forgetting to call the function; modifying a global without `global`; no base case in recursion.

> **🧠 Mnemonic — Variable lookup order**
> **"LEGB — Local, Enclosing, Global, Built-in"**
> L — Local; E — Enclosing; G — Global; B — Built-in
> *Why it sticks:* "Let Every Girl Believe" — the search moves outward.

### 5.9 Strings

**Definition.** A **string** is an immutable sequence of characters in single, double or triple quotes.

**Key facts**
1. Indexing: first character index 0; last is −1. Slicing `s[a:b:c]` takes a to b−1.
2. Operations: `+` concatenation, `*` repetition, `in` membership, `len()`.
3. Methods: `upper()`, `lower()`, `title()`, `strip()`, `find()`, `replace()`, `split()`, `join()`, `count()`, `isdigit()`, `isalpha()`.
4. Strings are immutable: `s[0] = 'x'` raises an error.
5. Escape characters: `\n`, `\t`, `\\`.

**Worked example.**
```python
s = "Chennai"
print(s[0], s[-1], s[1:4], s[::-1])
```
Output: C i hen iannehC. `s[1:4]` takes indexes 1, 2, 3 → "hen".

**Common errors.** Index out of range; trying to change a character; thinking `s[1:4]` includes index 4.

### 5.10 Lists

**Definition.** A **list** is an ordered, mutable collection written in square brackets: `[1, "a", 3.5]`.

**Key facts**
1. Indexing and slicing like strings; lists can be changed in place.
2. Methods: `append()`, `insert(i, x)`, `extend()`, `remove(x)`, `pop(i)`, `sort()`, `reverse()`, `index()`, `count()`.
3. Functions: `len`, `min`, `max`, `sum`, `sorted`.
4. Lists can be nested; list comprehension: `[x*x for x in range(1, 5)]`.
5. Copying: `b = a` aliases; `b = a[:]` or `a.copy()` makes a shallow copy.

**Worked example.**
```python
L = [10, 20, 30]
L.append(40)
L.insert(1, 15)
L.remove(30)
print(L)    # [10, 15, 20, 40]
```

**Common errors.** Believing `b = a` makes a copy; `sort()` returns None; removing while iterating.

> **🧠 Mnemonic — List add/remove methods**
> **"AIE adds; RPC removes"**
> A — append, I — insert, E — extend (add)
> R — remove, P — pop, C — clear (remove)
> *Why it sticks:* two short groups of three letters.

### 5.11 Tuples

**Definition.** A **tuple** is an ordered, **immutable** sequence written in parentheses: `(1, 2, 3)`; a single-element tuple needs a comma: `(5,)`.

**Key facts**
1. Indexing and slicing work; items cannot be changed.
2. Methods: `count()`, `index()`; functions `len`, `min`, `max`, `sum`.
3. Packing and unpacking: `a, b = (1, 2)`; swapping `a, b = b, a`.
4. Faster and safer than lists for fixed data; usable as dictionary keys.

**Worked example.**
```python
t = (4, 2, 4, 9)
print(t.count(4), t.index(9), t[1:3])   # 2 3 (2, 4)
```

**Common errors.** `(5)` is an int not a tuple; trying `t[0] = 1`.

### 5.12 Sets

**Definition.** A **set** is an unordered collection of **unique** items in braces: `{1, 2, 3}`; the empty set is `set()` (not `{}`).

**Key facts**
1. No duplicates and no indexing; items must be immutable.
2. Methods: `add()`, `remove()` (error if absent), `discard()` (no error), `pop()`, `clear()`.
3. Operations: union `A | B`, intersection `A & B`, difference `A - B`, symmetric difference `A ^ B`.
4. Subset `<=`, superset `>=`.

**Worked example.**
```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A | B, A & B, A - B, A ^ B)
```
Output: {1, 2, 3, 4, 5} {3, 4} {1, 2} {1, 2, 5}.

**Common errors.** `{}` creates a dictionary; expecting order; adding a list to a set.

### 5.13 Dictionaries

**Definition.** A **dictionary** is a mutable collection of **key : value** pairs in braces; keys are unique and immutable.

**Key facts**
1. Access: `d[key]` (error if missing); `d.get(key, default)`.
2. Add or change: `d[key] = value`; delete: `del d[key]`, `pop(key)`.
3. Methods: `keys()`, `values()`, `items()`, `update()`, `len()`.
4. Iterate: `for k, v in d.items():`.

**Worked example.**
```python
marks = {"Tamil": 88, "Maths": 95}
marks["English"] = 90
for sub, m in marks.items():
    print(sub, m)
print(sum(marks.values()))   # 273
```

**Common errors.** Using a list as a key; `KeyError` on a missing key; assuming sorted order.

> **🧠 Mnemonic — Python collections**
> **"LTSD — Lists Take Squares, Dicts"** (identify by bracket)
> L — List [ ] ordered, mutable
> T — Tuple ( ) ordered, immutable
> S — Set { } unordered, unique
> D — Dict { : } key–value
> *Why it sticks:* the bracket shape gives away the type.

---

## Unit 6 — Introduction to C++ (Classes, Objects, Inheritance, Polymorphism)

### 6.1 Introduction to C++ and program structure

**Definition.** **C++** is a compiled, statically typed, general-purpose language created by Bjarne Stroustrup (1979 onwards, "C with Classes") that supports procedural and **object-oriented programming (OOP)**.

**Key facts**
1. Source file `.cpp` → compiler → object code → linker → executable.
2. Structure: preprocessor directive `#include <iostream>`, `using namespace std;`, `int main() { ... return 0; }`.
3. Statements end with a semicolon; blocks use `{ }`; comments: `//` and `/* */`.
4. Case-sensitive; `main()` is the entry point.

**Worked example.**
```cpp
#include <iostream>
using namespace std;
int main() {
    cout << "Hello, Tamil Nadu!" << endl;
    return 0;
}
```

**Common errors.** Missing semicolon; forgetting `#include <iostream>`; writing `Cout` or `main` without parentheses.

### 6.2 Tokens, data types, variables and input/output

**Definition.** C++ tokens: keywords, identifiers, literals, operators, punctuators. Variables must be **declared** with a type.

**Key facts**
1. Fundamental types: `int` (typically 4 bytes), `float` (4), `double` (8), `char` (1), `bool`, `void`.
2. Modifiers: `short`, `long`, `signed`, `unsigned`.
3. Output `cout << x;` and input `cin >> x;` (stream insertion `<<` and extraction `>>`).
4. Operators: arithmetic `+ - * / %`, increment `++`, `--`, relational, logical `&& || !`, assignment, ternary `?:`.
5. `const` declares a constant. Integer division truncates: 7/2 = 3.
6. Type casting: `(float)a / b`.

**Worked example.**
```cpp
int a, b;
cin >> a >> b;
cout << "Sum = " << a + b << endl;
cout << (float)a / b;
```
For 7 and 2: Sum = 9; prints 3.5.

**Common errors.** `cin << x`; `%` on floats; `=` instead of `==`; integer division surprises.

### 6.3 Control statements in C++

**Definition.** C++ control statements: selection (`if`, `if-else`, `switch`) and loops (`for`, `while`, `do-while`), plus `break` and `continue`.

**Key facts**
1. `switch` works on integers/characters; each case needs `break`.
2. `do-while` runs at least once.
3. Loop syntax: `for (int i = 1; i <= n; i++) { ... }`.

**Worked example (sum of digits).**
```cpp
int n = 472, s = 0;
while (n > 0) {
    s += n % 10;
    n /= 10;
}
cout << s;      // 13
```
Trace: 472 → 2, 47 → 7, 4 → 4; total 13.

**Common errors.** Missing `break` in `switch` (fall-through); semicolon after `for(...)`; assignment in conditions.

### 6.4 Classes

**Definition.** A **class** is a user-defined data type (blueprint) that bundles **data members** and **member functions**. Access specifiers: `private` (default), `public`, `protected`.

**Key facts**
1. Syntax: `class Name { access: members; };` (semicolon after the closing brace).
2. **Encapsulation:** data is kept private and accessed through public functions.
3. Member functions may be defined inside the class or outside using the scope resolution operator `::`.
4. **Constructor:** same name as the class, no return type, runs on creation; **destructor** `~Name()` runs on destruction. Constructors may be default, parameterised or copy.
5. Static members are shared by all objects.

**Worked example.**
```cpp
class Student {
    int roll;                 // private
    float marks;
public:
    Student(int r, float m) { roll = r; marks = m; }
    void show() { cout << roll << " " << marks << endl; }
};
```

**Common errors.** Forgetting the final `;`; accessing private data from outside; giving a constructor a return type.

> **🧠 Mnemonic — OOP pillars**
> **"A PIE"**
> A — Abstraction
> P — Polymorphism
> I — Inheritance
> E — Encapsulation
> *Why it sticks:* a pie cut into four equal slices — each pillar is a slice of OOP.

### 6.5 Objects

**Definition.** An **object** is an instance of a class: it has its own copy of the data members.

**Key facts**
1. Declaration: `Student s1(101, 88.5);`
2. Access members with the dot operator `s1.show();`; through a pointer, `p->show()`.
3. Memory is allocated for the data members when an object is created.
4. Arrays of objects and objects as function arguments are allowed.
5. `this` points to the current object.

**Worked example.**
```cpp
int main() {
    Student s1(101, 88.5), s2(102, 91.0);
    s1.show();     // 101 88.5
    s2.show();     // 102 91
    return 0;
}
```

**Common errors.** Using the class name instead of an object to call non-static members; calling a private member from `main`.

### 6.6 Inheritance

**Definition.** **Inheritance** lets a new class (**derived** or child) acquire the members of an existing class (**base** or parent), promoting reuse. Syntax: `class Derived : public Base { ... };`.

**Key facts**
1. Types: **single**, **multilevel**, **multiple**, **hierarchical**, **hybrid**.
2. Private members of the base are not accessible in the derived class; `protected` members are.
3. Public inheritance keeps base public members public.
4. Constructors of the base are called before the derived constructor.
5. "is-a" relationship: a Student is a Person.

**Worked example.**
```cpp
class Person {
protected:
    string name;
public:
    void setName(string n) { name = n; }
};
class Student : public Person {
    int roll;
public:
    void show() { cout << name << endl; }
};
```
`Student` reuses `name` and `setName` from `Person`.

**Common errors.** Trying to use base private data; forgetting `public` (default for class is private inheritance).

> **🧠 Mnemonic — Types of inheritance**
> **"Silly Monkeys Mostly Hop High"**
> S — Single
> M — Multilevel
> M — Multiple
> H — Hierarchical
> H — Hybrid
> *Why it sticks:* the five words give the five types in the textbook order.

### 6.7 Polymorphism

**Definition.** **Polymorphism** ("many forms") lets the same name or operator perform different actions. **Compile-time**: function overloading and operator overloading. **Run-time**: virtual functions with inheritance.

**Key facts**
1. **Function overloading:** same name, different parameter lists.
2. **Operator overloading:** giving operators new meaning for classes (`operator+`).
3. **Virtual function:** a base-class function declared `virtual` is resolved at run time through a base pointer.
4. Overloading cannot depend on return type alone.

**Worked example (function overloading).**
```cpp
int area(int s)         { return s * s; }
int area(int l, int b)  { return l * b; }
cout << area(4) << " " << area(3, 5);    // 16 15
```

**Common errors.** Expecting overloading by return type; forgetting `virtual` and getting the base version called.

---

## Unit 7 — Computer Ethics and Cyber Security

### 7.1 Computer ethics

**Definition.** **Computer ethics** are the moral principles that guide the use of computers and the internet.

**Key facts**
1. Principles: do not harm others, do not interfere with others' work, do not snoop in their files, do not steal, do not spread false information, respect intellectual property, use resources with permission.
2. **Intellectual property rights (IPR):** copyright, patent, trademark. **Plagiarism** is passing off another's work as one's own.
3. **Software piracy:** illegal copying or use.
4. Netiquette: polite behaviour online; avoid spam, trolling, cyber bullying.
5. **Digital footprint:** trail of data left online.

**Worked example.** Copying an essay from a website into an assignment without credit is plagiarism; citing the source properly is ethical.

**Common errors.** Believing anything on the web is free to reuse; sharing licences or passwords.

### 7.2 Cyber crime and cyber laws

**Definition.** **Cyber crime** is an illegal activity committed using computers or networks.

**Key facts**
1. Types: hacking, phishing, identity theft, cyber stalking, cyber bullying, online fraud, ransomware, denial of service (DoS), software piracy.
2. **Hacker** types: white hat (ethical), black hat (criminal), grey hat.
3. India's **Information Technology Act, 2000** (amended 2008) gives legal recognition to electronic records and defines cyber offences and penalties.
4. Report cyber crime on the national portal (cybercrime.gov.in) and helpline 1930.

**Worked example.** A fake bank-like email asking for your OTP is **phishing**; do not respond, report it.

**Common errors.** Clicking unknown links; sharing OTPs; thinking only experts can be victims.

### 7.3 Malware and threats

**Definition.** **Malware** is malicious software designed to damage or gain unauthorised access.

**Key facts**
1. **Virus:** attaches to files and spreads when run. **Worm:** self-replicating over networks. **Trojan horse:** disguised as useful. **Ransomware:** encrypts files for payment. **Spyware:** secretly gathers data. **Adware:** unwanted adverts. **Keylogger:** records keystrokes. **Spam:** unsolicited mail.
2. Other attacks: phishing, pharming, man-in-the-middle, brute force.
3. Symptoms: slow system, strange pop-ups, unexpected files.

**Worked example.** A free game that also installs a hidden program stealing passwords is a Trojan with spyware behaviour.

**Common errors.** Calling every malware a virus; thinking Linux/Mac cannot be infected.

> **🧠 Mnemonic — Kinds of malware**
> **"VW Trojan Rides Over Spy Key Ads"**
> V — Virus, W — Worm, T — Trojan, R — Ransomware, S — Spyware, K — Keylogger, A — Adware
> *Why it sticks:* a silly story of a Volkswagen carrying a Trojan.

### 7.4 Cyber security measures

**Definition.** **Cyber security** is the protection of systems, networks and data from attack. The **CIA triad**: Confidentiality, Integrity, Availability.

**Key facts**
1. Install **antivirus** and update software; use a **firewall**.
2. Strong passwords (length, mix of characters, unique), **two-factor authentication**, biometric login.
3. **Encryption** converts plain text to cipher text; **HTTPS** secures web traffic.
4. Regular **backups**; avoid public Wi-Fi for banking; check URLs.
5. **Authentication** (who you are) vs **authorisation** (what you may do).
6. Safe habits: never share OTP/PIN; log out; verify senders.

**Worked example.** Encrypting "CAT" with a Caesar shift of 3 gives "FDW" (C→F, A→D, T→W); decrypting shifts back by 3.

**Common errors.** Reusing one password everywhere; ignoring software updates.

> **🧠 Mnemonic — CIA triad**
> **"CIA"**
> C — Confidentiality (only authorised people read it)
> I — Integrity (data is not altered)
> A — Availability (data is accessible when needed)
> *Why it sticks:* the intelligence agency "guards the secrets".

### 7.5 E-waste, privacy and responsible use

**Definition.** **E-waste** is discarded electronic equipment. **Privacy** is control over personal information.

**Key facts**
1. E-waste contains toxic metals (lead, mercury, cadmium); recycle through authorised centres.
2. Green computing: energy-saving devices, power management, reduce-reuse-recycle.
3. Protect personal data: privacy settings, minimal sharing, awareness of cookies.
4. **Digital citizenship:** responsible, safe and legal use of technology.
5. Ergonomics and health: posture, breaks, limited screen time.

**Worked example.** An old phone should be given to an authorised e-waste collector, not thrown into household garbage.

**Common errors.** Dumping e-waste in bins; accepting all cookies/permissions blindly.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Basic computer cycle | "IPOS" | I — Input; P — Process; O — Output; S — Storage |
| 2 | Generation technologies | "Very Tiny Items Make Apps" | V — Vacuum tubes; T — Transistors; I — Integrated circuits; M — Microprocessors; A — Artificial intelligence |
| 3 | Hex letters | "A Big Cat Does Eat Fish" | A = 10, B = 11, C = 12, D = 13, E = 14, F = 15 |
| 4 | Binary place values | "1, 2, 4, 8, 16, 32, 64, 128" | each place doubles: 2⁰ to 2⁷ |
| 5 | 2's complement | "FLIP and ADD ONE" | F — Flip all bits (1's complement); A — Add 1 to the result |
| 6 | Instruction cycle | "FDES: Fetch, Decode, Execute, Store" | F — Fetch from memory; D — Decode in the CU; E — Execute in the ALU; S — Store the result |
| 7 | Memory hierarchy (fast to slow) | "Really Clever Ravi Stores" | R — Registers; C — Cache; R — RAM; S — Secondary storage |
| 8 | OS functions | "Please Make Files Dance Safely" | P — Process management; M — Memory management; F — File management; D — Device management; S — Security |
| 9 | Four freedoms | "RUSD: Run, Use-study, Share, Distribute-modified" | R — Run for any purpose; S — Study and change the source; S — Share copies; D — Distribute your modified versions |
| 10 | Problem-solving cycle | "A DCT D — Analyse, Design, Code, Test, Document" | A — Analyse; D — Design; C — Code; T — Test; D — Document |
| 11 | Flowchart symbols | "Oval Starts, Parallelogram Plays I/O, Rectangle Runs, Diamond Decides" | Oval — start/stop; Parallelogram — input/output; Rectangle — process; Diamond — decision |
| 12 | Computational thinking pillars | "DPAA — Dad Plans A-Alarm" | D — Decomposition; P — Pattern recognition; A — Abstraction; A — Algorithm design |
| 13 | Python data types | "I Frequently Cook Sweet Biryani, Like Tamil Special Dosas" | I — int; F — float; C — complex; S — str; B — bool; L — list; T — tuple; S — set; D — dict |
| 14 | Order of operations | "BODMAS" | B — Brackets; O — Orders (powers); D — Division; M — Multiplication; A — Addition; S — Subtraction |
| 15 | Jump statements | "BCP — Break Cuts, Continue Skips, Pass Pauses" | Break — leave the loop; Continue — skip this turn; Pass — do nothing |
| 16 | Variable lookup order | "LEGB — Local, Enclosing, Global, Built-in" | L — Local; E — Enclosing; G — Global; B — Built-in |
| 17 | List add/remove methods | "AIE adds; RPC removes" | A — append, I — insert, E — extend (add); R — remove, P — pop, C — clear (remove) |
| 18 | Python collections | "LTSD — Lists Take Squares, Dicts"** (identify by bracket) | L — List [ ] ordered, mutable; T — Tuple ( ) ordered, immutable; S — Set { } unordered, unique; D — Dict { : } key–value |
| 19 | OOP pillars | "A PIE" | A — Abstraction; P — Polymorphism; I — Inheritance; E — Encapsulation |
| 20 | Types of inheritance | "Silly Monkeys Mostly Hop High" | S — Single; M — Multilevel; M — Multiple; H — Hierarchical; H — Hybrid |
| 21 | Kinds of malware | "VW Trojan Rides Over Spy Key Ads" | V — Virus, W — Worm, T — Trojan, R — Ransomware, S — Spyware, K — Keylogger, A — Adware |
| 22 | CIA triad | "CIA" | C — Confidentiality (only authorised people read it); I — Integrity (data is not altered); A — Availability (data is accessible when needed) |

---

## Sources
- Parent syllabus: `../TN_Class-11_Science-PCM.md` §3.4 (subject areas as reported from the state textbook contents; chapter numbering unverified).
- Computer Science, Standard Eleven — Tamil Nadu Textbook and Educational Services Corporation (Samacheer Kalvi).
- Python and C++ language references (python.org documentation; ISO C++ standard) for syntax and behaviour.
- Information Technology Act, 2000 (India) for the cyber-law summary.
- Standard mnemonics (BODMAS, CIA triad, LEGB) are in common use across curricula.
