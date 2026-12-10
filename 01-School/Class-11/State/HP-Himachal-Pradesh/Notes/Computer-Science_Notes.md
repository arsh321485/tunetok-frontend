---
notes_for: school|HP|Class-11|Commerce
also_for: school|HP|Class-11|Science-PCM
board: HPBOSE
level: Class 11 (+1, Senior Secondary)
subject: Computer Science
textbook: Computer Science (NCERT, Class XI, Python)
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-11
---

# HPBOSE Class 11 — Computer Science: Complete Study Notes
*Based on the syllabus in `../HP_Class-11_Commerce.md` §3.7 and `../HP_Class-11_Science-PCM.md` §3.6 (the union of sub-topics is covered) · Textbook: Computer Science, NCERT Class XI (Python)*

## How to use these notes
The syllabus has three units: **Computer Systems and Organisation**, **Computational Thinking and Programming – 1**, and **Society, Law and Ethics**. Every named sub-topic has its own `###` heading with Definition, Key facts, a worked example (code is shown with its output), Common errors and a decoded 🧠 mnemonic wherever there is a list or sequence. The same notes serve both the Commerce and the Science-PCM streams. All Python code is written for Python 3.

> ⚠️ Unverified — the HPBOSE theory/practical split, weightage, and whether HPBOSE prescribes Python were not retrieved. The Python content follows the NCERT Class 11 textbook, as the syllabus files state. Treat any marks figure as unconfirmed; the HPBOSE model paper is the authority.

**For Commerce candidates:** Unit 3 (IP, licensing, IT Act, e-waste) carries over directly into Business Studies (business ethics, e-business) and later commercial-law courses.

---

## Unit 1 — Computer Systems and Organisation

### 1.1 Basic computer organisation: CPU, memory, I/O

**Definition.** A **computer** is an electronic device that accepts data (input), processes it under the control of a stored program, stores it, and produces information (output). Basic organisation follows the **von Neumann** model: input unit, CPU, memory, output unit, connected by a **bus**.

**Key facts**
1. **CPU (Central Processing Unit)** is the brain of the computer. It has three parts: **ALU** (Arithmetic Logic Unit: arithmetic and comparisons), **CU** (Control Unit: fetches, decodes and directs execution of instructions) and **registers** (very small, very fast storage inside the CPU, such as the program counter and accumulator).
2. The CPU repeats the **fetch – decode – execute** cycle for every instruction.
3. **Input devices** send data in: keyboard, mouse, scanner, microphone, touchscreen, barcode reader. **Output devices** present results: monitor, printer, speaker, projector. Some devices are both (touchscreen, modem).
4. **Buses** carry signals: the **data bus** (data), **address bus** (memory locations) and **control bus** (control signals).
5. **Clock speed** of a processor is measured in hertz (GHz); more cycles per second means more instructions per second, other things being equal.
6. The **motherboard** is the main circuit board that holds the CPU, RAM slots, and connectors to other devices.

**Worked example.** Adding two numbers typed by the user: keyboard (input) → data copied into RAM → CU fetches the ADD instruction → ALU adds the two values → result stored in a register/RAM → monitor (output) displays it.

**Common errors**
- Calling the whole box the "CPU". The CPU is the processor chip only; the cabinet contains many other parts.
- Saying the ALU controls the other units. That is the control unit's job.

> **🧠 Mnemonic — the machine cycle**
> **FDE — "Fetch, Decode, Execute"**
> F — Fetch the instruction from memory
> D — Decode what it means
> E — Execute it (ALU works), then repeat
> *Why it sticks:* picture a cook who fetches the recipe line, decodes it, then does it, over and over.

### 1.2 Memory: units and memory hierarchy

**Definition.** **Memory** is the part of a computer that stores data and instructions. The **memory hierarchy** arranges storage in levels: the closer to the CPU, the faster, smaller and costlier per byte.

**Key facts**
1. **Units:** 1 bit (a 0 or 1); 1 nibble = 4 bits; 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB; then PB, EB, ZB, YB.
2. **Primary memory** (directly accessed by the CPU): **RAM** (Random Access Memory) is volatile, read/write, holds running programs and data. **ROM** (Read Only Memory) is non-volatile and holds start-up (boot) instructions. Variants of ROM: PROM, EPROM, EEPROM.
3. **Cache memory:** a small, very fast memory between the CPU and RAM that holds frequently used data and instructions. It is faster than RAM and slower than registers.
4. **Secondary memory** is non-volatile, large and cheaper, and is not accessed directly by the CPU: hard disk (HDD), solid-state drive (SSD), pen drive, memory card, CD/DVD.
5. **Volatile** memory loses its contents when power is off (RAM, cache, registers). **Non-volatile** keeps contents (ROM, disks).

**Hierarchy (fastest/smallest to slowest/largest):** Registers → Cache → Main memory (RAM) → Secondary storage (SSD/HDD) → Offline/backup storage.

**Worked example.** How many bits are in 2 KB? 2 × 1024 = 2048 bytes; 2048 × 8 = **16,384 bits**.

**Common errors**
- Writing 1 KB = 1000 bytes. The syllabus convention is 1024.
- Calling the hard disk "memory" in the sense of primary memory. It is secondary storage.

> **🧠 Mnemonic — memory hierarchy, fast to slow**
> **"Rajan Can Make Dosa, Daily"**
> R — Registers
> C — Cache
> M — Main memory (RAM)
> D — Disk (secondary: SSD/HDD)
> D — (Backup/offline) Drives and tapes
> *Why it sticks:* the cook (CPU) reaches for what is closest and fastest first.

### 1.3 Types of software

**Definition.** **Software** is a set of programs and related data that tells hardware what to do. It is of three broad kinds: system software, application software, and utility software (sometimes grouped under system software).

**Key facts**
1. **System software** manages and runs the computer: operating system (Windows, Linux, Android), **language processors** and device drivers.
2. **Language processors** translate a high-level program to machine code: the **assembler** (assembly to machine), the **compiler** (translates the whole program at once, reports all errors together; for example C, C++) and the **interpreter** (translates and runs line by line, stops at the first error; Python is interpreted).
3. **Application software** performs tasks for users: word processors, spreadsheets, browsers, games, and bespoke software such as a school-fee or inventory system.
4. **Utility software** maintains the system: antivirus, disk clean-up, defragmenter, backup, file-compression (zip) tools.
5. **Source code** is the program as written by the programmer; **object code** is the machine-language output of the translator.

**Worked example.** Classify: Tally (accounting package) – application; Linux – system (OS); WinZip – utility; GCC – system (compiler); Chrome – application.

**Common errors**
- Treating the compiler and the interpreter as the same. The compiler gives the whole object code first; the interpreter executes statement by statement.
- Listing MS Word as system software.

> **🧠 Mnemonic — three kinds of software**
> **"SAU" — "Sau" (hundred) percent of software is one of these**
> S — System (OS, language processors, drivers)
> A — Application (user tasks)
> U — Utility (maintenance tools)
> *Why it sticks:* Hindi "sau" = 100, a sound every student knows.

### 1.4 Operating-system functions

**Definition.** An **operating system (OS)** is system software that acts as an interface between the user and the hardware and manages all resources of the computer.

**Key facts — functions of the OS**
1. **Process management:** creating, scheduling and ending processes; sharing the CPU among them (multitasking).
2. **Memory management:** allocating and freeing RAM for programs; virtual memory.
3. **File management:** organising files in folders, naming, creating, copying, deleting, permissions.
4. **Device management:** controlling I/O devices through drivers; spooling for printers.
5. **Security and user management:** passwords, accounts, access rights.
6. **User interface:** command-line (CLI) or graphical (GUI).
7. **Types of OS:** single-user, multi-user, batch, real-time, mobile (Android, iOS).

**Worked example.** While you type in a word processor and play music, the OS gives each program a share of CPU time (process management), keeps both in RAM without overlap (memory management) and sends sound to the speaker via a driver (device management).

**Common errors**
- Confusing the OS with the BIOS/boot firmware. The firmware starts the machine and loads the OS.
- Forgetting the user-interface function.

> **🧠 Mnemonic — OS functions**
> **"Please Make Fresh Dal, Serve"**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security (and user interface)
> *Why it sticks:* a kitchen sequence ending in serving the user.

### 1.5 Number systems and conversions

**Definition.** A **number system** represents numbers using a fixed set of digits with a **base (radix)**. Each position carries a **place value** that is a power of the base.

**Key facts**
| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F (A=10, B=11, C=12, D=13, E=14, F=15) |

**Rules**
1. **Any base to decimal:** multiply each digit by base^position (position counted from 0 at the right) and add.
2. **Decimal to any base:** divide repeatedly by the base; read remainders **from bottom to top**. For the fractional part, multiply by the base repeatedly and read the integer parts from top to bottom.
3. **Binary to octal:** group bits in threes from the right. **Binary to hex:** group in fours. Reverse the process for octal/hex to binary.
4. **Octal to hex (or reverse):** go via binary.

**Worked example 1 (decimal to binary).** 45₁₀: 45÷2=22 r **1**; 22÷2=11 r **0**; 11÷2=5 r **1**; 5÷2=2 r **1**; 2÷2=1 r **0**; 1÷2=0 r **1**. Reading upward: **101101₂**.

**Worked example 2 (binary to decimal).** 101101₂ = 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32+8+4+1 = **45**.

**Worked example 3 (hex).** 2F₁₆ = 2×16 + 15 = **47₁₀**. Binary of 2F: 0010 1111.

**Worked example 4 (binary to octal).** 101101₂ → groups 101 | 101 → **55₈**. Check: 5×8+5 = 45.

**Worked example 5 (fraction).** 0.625₁₀ to binary: 0.625×2=1.25 → 1; 0.25×2=0.5 → 0; 0.5×2=1.0 → 1. Result **0.101₂**.

Python can check: `bin(45)` gives `'0b101101'`, `oct(45)` gives `'0o55'`, `hex(47)` gives `'0x2f'`, `int('101101', 2)` gives `45`.

**Common errors**
- Reading the remainders top to bottom. They must be read bottom to top.
- Grouping bits from the left when converting to octal/hex. Group from the **right** (point), padding with zeros on the left.
- Treating hex letters as variables; they are digits 10–15.

> **🧠 Mnemonic — hexadecimal letters**
> **"A Big Cat Does Eat Fish"**
> A — 10, B — 11, C — 12, D — 13, E — 14, F — 15
> *Why it sticks:* six words in alphabetical order, counting from ten.

### 1.6 Encoding schemes: ASCII, ISCII, Unicode

**Definition.** **Encoding** assigns a unique binary code to each character so computers can store and exchange text.

**Key facts**
1. **ASCII** (American Standard Code for Information Interchange): **7-bit** code, 2⁷ = **128** characters (English letters, digits, punctuation, control codes); extended ASCII uses 8 bits (256). Examples: 'A' = 65, 'a' = 97, '0' = 48, space = 32.
2. **ISCII** (Indian Script Code for Information Interchange): an **8-bit** code (256 codes) for Indian scripts, using the upper half (128–255) for Indian-language letters and keeping ASCII in the lower half. Adopted by the Bureau of Indian Standards in 1991.
3. **Unicode:** a universal standard giving every character of all major languages (and symbols, emoji) a unique **code point** (for example U+0041 for 'A'). Its encodings are **UTF-8** (1–4 bytes, backward compatible with ASCII, most used on the web), **UTF-16** and **UTF-32**.
4. Python 3 strings are Unicode. `ord('A')` returns 65 and `chr(65)` returns `'A'`.
5. Lowercase = uppercase + 32 in ASCII.

**Worked example.** Encode "Hi" in ASCII: H = 72 = 1001000₂; i = 105 = 1101001₂. Bits: 1001000 1101001 (7 bits each).

**Common errors**
- Saying ASCII covers Hindi. It does not; ISCII or Unicode is required.
- Confusing a code point (a number) with its byte representation in UTF-8.

> **🧠 Mnemonic — encoding sizes**
> **"A-7, I-8, U-all"**
> A — ASCII, 7 bits (128 characters)
> I — ISCII, 8 bits (256 codes, Indian scripts)
> U — Unicode, all languages (UTF-8/16/32)
> *Why it sticks:* the digit follows the letter; "U" is for universal.

---

## Unit 2 — Computational Thinking and Programming – 1

### 2.1 Algorithms

**Definition.** An **algorithm** is a finite, ordered sequence of well-defined steps that solves a problem or performs a task. **Computational thinking** is the problem-solving approach of breaking a problem down, finding patterns, abstracting detail and designing an algorithm.

**Key facts**
1. Characteristics: **finiteness** (it ends), **definiteness** (each step is clear), **input**, **output**, **effectiveness** (each step is basic enough to carry out).
2. Steps of problem solving: analyse the problem → develop an algorithm → code → test and debug → document.
3. **Decomposition** means splitting a big problem into smaller sub-problems. Other parts of computational thinking: pattern recognition, abstraction, algorithm design.
4. An algorithm can use sequence, selection (decision) and iteration (repetition).

**Worked example (largest of three numbers).**
1. Start. 2. Read a, b, c. 3. Set max = a. 4. If b > max, set max = b. 5. If c > max, set max = c. 6. Print max. 7. Stop.
For a=4, b=9, c=7: max=4 → 9 → stays 9. Output **9**.

**Common errors**
- Writing steps that never end (no stopping condition).
- Using vague steps such as "do the needful"; every step must be unambiguous.

> **🧠 Mnemonic — stages of problem solving**
> **"All Dogs Can Bark, Don't Dare"**
> A — Analyse the problem
> D — Design the algorithm
> C — Code
> B — Test/debug (Bug-hunt)
> D — Document
> *Why it sticks:* a barking dog is a debugger's warning.

### 2.2 Flowcharts

**Definition.** A **flowchart** is a diagram that shows the steps of an algorithm using standard symbols joined by arrows to show the flow of control.

**Key facts — symbols**
| Symbol | Shape | Use |
|---|---|---|
| Start/Stop | Oval (terminator) | Begin or end |
| Input/Output | Parallelogram | Read or print |
| Process | Rectangle | Calculation or assignment |
| Decision | Diamond | Yes/No or True/False branch |
| Flow line | Arrow | Direction of flow |
| Connector | Small circle | Joins parts of a chart |

Rules: one start, at least one stop; a decision has two exits; flow is top to bottom, left to right.

**Worked example (even or odd).** Oval Start → parallelogram "Input N" → diamond "N mod 2 = 0?" → Yes: parallelogram "Print Even"; No: parallelogram "Print Odd" → oval Stop.

**Common errors**
- Using a rectangle for a decision.
- A decision diamond with a single exit, or with exits not labelled Yes/No.

> **🧠 Mnemonic — flowchart shapes**
> **"Oval Opens, Parallelogram Passes, Rectangle Runs, Diamond Decides"**
> Oval — start/stop · Parallelogram — input/output · Rectangle — process · Diamond — decision
> *Why it sticks:* each shape gets one action word with the same first letter.

### 2.3 Pseudocode

**Definition.** **Pseudocode** is an informal, language-independent, English-like description of an algorithm, using keywords such as INPUT, PRINT, IF–THEN–ELSE, WHILE, FOR; it is not executed by a machine.

**Key facts**
1. Keywords are written in capitals by convention; indentation shows structure.
2. It is easier to write and read than a flowchart, and it translates line by line into code.
3. Typical keywords: `INPUT`, `OUTPUT/PRINT`, `SET/←`, `IF … THEN … ELSE … ENDIF`, `WHILE … ENDWHILE`, `FOR … ENDFOR`.

**Worked example (sum of first n numbers).**
```
INPUT n
SET total ← 0
FOR i FROM 1 TO n
    total ← total + i
ENDFOR
PRINT total
```
For n = 4: total = 1 → 3 → 6 → **10**.

**Common errors**
- Treating pseudocode as a strict syntax. There is no single official form; clarity is what matters.
- Leaving out the initial value of total.

### 2.4 Python fundamentals: tokens and identifiers

**Definition.** **Python** is a high-level, interpreted, open-source, general-purpose language. A **token** is the smallest individual unit of a program. Python's tokens are **keywords, identifiers, literals, operators and punctuators**.

**Key facts**
1. **Keywords** are reserved words with fixed meaning (`if`, `else`, `elif`, `for`, `while`, `break`, `continue`, `def`, `True`, `False`, `None`, `and`, `or`, `not`, `in`, `is`, `import`, `return`, `pass`). They cannot be used as names. Keywords are case-sensitive: `True` is a keyword but `true` is not.
2. **Identifiers** are names for variables, functions, etc. Rules: start with a letter or underscore; contain letters, digits, underscore; no spaces or special characters; not a keyword; **case-sensitive** (`Age` and `age` differ).
3. **Literals** are fixed values: numeric (`25`, `3.14`), string (`'hi'`), boolean (`True`), `None`, and collections.
4. **Variables** are names bound to objects, created on first assignment; `x = 5` needs no declaration. Python is **dynamically typed**: `x = 5` then `x = 'five'` is legal.
5. **Comments** begin with `#` and are ignored; docstrings use triple quotes.
6. **Indentation** is part of the syntax: a block is defined by consistent indentation (4 spaces by convention).
7. `type(x)` gives the type; `id(x)` gives the object's identity.

**Worked example.**
```python
marks = 85          # identifier 'marks', literal 85
name = "Asha"
print(type(marks), type(name))
```
Output: `<class 'int'> <class 'str'>`

**Common errors**
- Naming a variable `2nd_rank` (starts with a digit) or `my-name` (hyphen).
- Mixing indentation of spaces and tabs, causing `IndentationError`.

> **🧠 Mnemonic — the five Python tokens**
> **"KILOP"**
> K — Keywords
> I — Identifiers
> L — Literals
> O — Operators
> P — Punctuators
> *Why it sticks:* sounds like "kilo-pack", a pack of five.

### 2.5 Data types

**Definition.** A **data type** specifies the kind of value an object holds and the operations allowed on it.

**Key facts**
1. **Numbers:** `int` (whole numbers of any size), `float` (decimals), `complex` (`3+4j`). `bool` (`True`/`False`) is a subtype of int (`True + 1` is 2).
2. **Sequences:** `str` (string), `list`, `tuple`.
3. **Mapping:** `dict` (key: value pairs). **Set:** `set` (unordered unique items). **None:** `NoneType` with the single value `None`.
4. Quotes: `'a'`, `"a"` or `'''a'''` (multi-line) all make strings; Python has no separate char type.
5. Integer division and exponent: `7 // 2` is 3, `2 ** 3` is 8.

**Worked example.**
```python
a = 7; b = 2.5; c = 3 + 4j; d = True
print(type(a), type(b), type(c), type(d))
print(type([1, 2]), type((1, 2)), type({1: 'a'}), type({1, 2}))
```
Output:
```
<class 'int'> <class 'float'> <class 'complex'> <class 'bool'>
<class 'list'> <class 'tuple'> <class 'dict'> <class 'set'>
```

**Common errors**
- Writing `{}` and expecting an empty set. It makes an empty dictionary; use `set()`.
- Writing a tuple of one item as `(5)`. That is just an int; use `(5,)`.

### 2.6 Operators and expressions

**Definition.** An **operator** is a symbol that performs an operation on **operands**. An **expression** is a combination of operands and operators that evaluates to a value.

**Key facts**
1. **Arithmetic:** `+ - * / // % **`. `/` always gives a float; `//` is floor division; `%` is remainder.
2. **Relational (comparison):** `== != < > <= >=` give True/False.
3. **Logical:** `and`, `or`, `not`.
4. **Assignment:** `= += -= *= /= //= %= **=`.
5. **Identity:** `is`, `is not`. **Membership:** `in`, `not in`.
6. Comparisons can be chained: `1 < x < 10`.
7. **Precedence (high to low):** parentheses `()`; `**`; unary `+ -`; `* / // %`; `+ -`; comparisons, `is`, `in`; `not`; `and`; `or`. `**` is right-associative; others group left to right.

**Worked example.**
```python
print(2 + 3 * 4 ** 2 // 5)   # 4**2=16; 3*16=48; 48//5=9; 2+9
print(-7 // 2, -7 % 2)
print(5 > 3 and not 2 > 4)
```
Output:
```
11
-4 1
True
```
Floor division rounds toward minus infinity, so -7 // 2 = -4 and -7 % 2 = 1 (since -4×2 + 1 = -7).

**Common errors**
- Using `=` instead of `==` in a condition.
- Expecting `7 / 2` to be 3. It is 3.5.
- Writing `a < b and < c`; the second comparison needs its own left operand.

> **🧠 Mnemonic — precedence of operators**
> **"Pretty Elephants Use Many Armchairs, Counting Nuts, And Oranges"**
> P — Parentheses · E — Exponent (`**`) · U — Unary (+x, -x) · M — Multiply/divide/floor/mod · A — Add/subtract · C — Comparison · N — `not` · A — `and` · O — `or`
> *Why it sticks:* extends the familiar PEMDAS with the logical operators at the end.

### 2.7 Input and output

**Definition.** `input()` reads a line of text from the keyboard and returns it as a **string**; `print()` displays values on the screen.

**Key facts**
1. `input(prompt)` always returns `str`. Convert it for arithmetic.
2. `print(a, b, sep=' ', end='\n')`: `sep` separates items (default a space), `end` is added after (default a new line).
3. Formatted output: f-strings `f"{x}"`, `str.format()`, or `%`.
4. Several values: `print("Sum is", s)` or `print("Sum is " + str(s))`.

**Worked example.**
```python
a = int(input("First: "))      # user types 6
b = int(input("Second: "))     # user types 4
print("Sum =", a + b)
print(a, b, sep="-", end="!\n")
print(f"{a} x {b} = {a * b}")
```
Output:
```
Sum = 10
6-4!
6 x 4 = 24
```

**Common errors**
- Not converting `input()`; `'6' + '4'` gives `'64'`, not 10.
- Writing `print("Sum is " + 10)`; a string and an int cannot be joined with `+` (TypeError).

### 2.8 Type conversion

**Definition.** **Type conversion** changes a value from one data type to another. **Explicit conversion (type casting)** is done by the programmer with `int()`, `float()`, `str()`, `list()`, etc. **Implicit conversion (coercion)** is done automatically by Python.

**Key facts**
1. Implicit: in `3 + 2.5`, the int is promoted to float, giving 5.5. `True + 1` gives 2.
2. Explicit: `int(3.9)` is 3 (truncates, does not round); `float(4)` is 4.0; `str(25)` is `'25'`; `int('12')` is 12; `list('abc')` is `['a', 'b', 'c']`.
3. `int('3.5')` and `int('abc')` raise `ValueError`.
4. `bool(0)`, `bool('')`, `bool([])`, `bool(None)` are False; most other values are True.

**Worked example.**
```python
print(int(3.9), int(-3.9), round(3.5), round(2.5))
print(int("42") + 8, str(42) + "8")
print(float("2.5") * 2, bool(0), bool("False"))
```
Output:
```
3 -3 4 2
50 428
5.0 False True
```
(`round` follows banker's rounding: halves go to the nearest even number.)

**Common errors**
- Thinking `int(-3.9)` is -4; it truncates toward zero giving -3.
- Believing `bool("False")` is False; any non-empty string is True.

### 2.9 Mutable and immutable types

**Definition.** A **mutable** object can be changed in place after creation; an **immutable** object cannot, so any change creates a new object.

**Key facts**
1. **Immutable:** int, float, bool, complex, str, tuple, frozenset.
2. **Mutable:** list, dict, set.
3. Dictionary **keys** and set elements must be immutable (hashable). A list cannot be a key.
4. An immutable tuple holding a list can still have that inner list changed.
5. Two names can refer to the same mutable object (aliasing); changes through one show in the other. `b = a[:]` or `a.copy()` makes a shallow copy.

**Worked example.**
```python
s = "cat"
try:
    s[0] = "b"
except TypeError as e:
    print("Error:", e)
L = [1, 2, 3]
M = L              # alias
M.append(4)
print(L, L is M)
N = L.copy()
N.append(5)
print(L, N)
```
Output:
```
Error: 'str' object does not support item assignment
[1, 2, 3, 4] True
[1, 2, 3, 4] [1, 2, 3, 4, 5]
```

**Common errors**
- Writing `t[0] = 9` for a tuple, or `s[0] = 'b'` for a string.
- Assuming `M = L` makes a separate copy.

> **🧠 Mnemonic — mutable types**
> **"LDS can be edited"**
> L — List
> D — Dictionary
> S — Set
> Everything else you meet in Class 11 (int, float, bool, str, tuple) is immutable.
> *Why it sticks:* Learn Data Structures; the other types are "locked".

---

### 2.10 Control flow: if / elif / else

**Definition.** **Selection** (conditional execution) runs a block only when a condition is True. Python's forms are `if`, `if–else` and `if–elif–else`.

**Key facts**
1. Syntax: `if condition:` then an indented block; `elif condition:` (any number); `else:` (optional, last).
2. Only the **first** True branch runs; the rest are skipped.
3. Conditions may combine with `and`, `or`, `not`; a nested `if` sits inside another block.
4. Conditional expression: `x = a if cond else b`.
5. `0`, `''`, `[]`, `None` count as False in a condition.

**Worked example (grade).**
```python
marks = 72
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
elif marks >= 60:
    print("C")
else:
    print("D")
```
Output: `C` (72 fails the first two tests and passes the third).

**Common errors**
- Missing colon, or wrong indentation under `if`.
- Writing `elif` conditions in the wrong order (for example `>= 60` first catches all higher marks).
- Writing `else if` instead of `elif`.

### 2.11 Control flow: for loop and range()

**Definition.** The **for** loop repeats a block once for each item of a sequence (string, list, tuple, dict, range). **range()** generates an arithmetic sequence of integers.

**Key facts**
1. `range(stop)` gives 0 to stop-1; `range(start, stop)`; `range(start, stop, step)`. The stop value is **excluded**. Step may be negative.
2. Syntax: `for item in sequence:`.
3. The number of iterations is known in advance (definite loop).
4. `for/else`: the `else` block runs if the loop ends without `break`.

**Worked example.**
```python
for i in range(1, 6):
    print(i, end=" ")
print()
for i in range(10, 0, -3):
    print(i, end=" ")
print()
total = 0
for n in range(1, 101):
    total += n
print(total)
```
Output:
```
1 2 3 4 5 
10 7 4 1 
5050
```

**Common errors**
- Expecting `range(5)` to include 5; it ends at 4.
- Modifying a list while looping over it.

### 2.12 Control flow: while loop

**Definition.** The **while** loop repeats a block as long as its condition remains True; the condition is tested **before** each iteration (indefinite loop).

**Key facts**
1. Syntax: `while condition:`; the body must change something so the condition eventually becomes False, otherwise the loop is **infinite**.
2. Three parts: initialise, test, update.
3. Python has no do–while; emulate with `while True:` and `break`.
4. `while/else` works like `for/else`.

**Worked example (digit sum).**
```python
n = 4729
s = 0
while n > 0:
    s += n % 10
    n //= 10
print(s)
```
Trace: 4729 → s=9, n=472 → s=11, n=47 → s=18, n=4 → s=22, n=0. Output **22**.

**Common errors**
- Forgetting to update the variable (infinite loop).
- Using `n / 10` instead of `n // 10`; the float never reaches 0 neatly.

### 2.13 break, continue and nested loops

**Definition.** **break** terminates the nearest enclosing loop immediately; **continue** skips the rest of the current iteration and goes to the next one; **pass** does nothing (placeholder). A **nested loop** is a loop inside another loop.

**Key facts**
1. After `break`, execution continues with the first statement after the loop; the loop's `else` is skipped.
2. After `continue`, a `while` loop re-tests its condition; a `for` loop takes the next item.
3. In a nested loop the inner loop completes fully for every iteration of the outer loop; `break` affects only the inner loop.

**Worked example.**
```python
for i in range(1, 8):
    if i % 2 == 0:
        continue
    if i == 7:
        break
    print(i, end=" ")
print()
for r in range(1, 4):
    for c in range(r):
        print("*", end="")
    print()
```
Output:
```
1 3 5 
*
**
***
```

**Common errors**
- Putting `continue` before the counter update in a `while` loop (infinite loop).
- Thinking `break` exits all nested loops.

> **🧠 Mnemonic — loop-control words**
> **"Break Breaks, Continue Cuts, Pass Passes"**
> Break — leaves the loop completely
> Continue — cuts out only this round
> Pass — does nothing, keeps the place
> *Why it sticks:* matching initial letters give one action word each.

### 2.14 Strings

**Definition.** A **string** is an immutable, ordered sequence of Unicode characters written in quotes.

**Key facts**
1. **Indexing:** forward from 0, backward from -1. `s = "PYTHON"`: `s[0]` is 'P', `s[-1]` is 'N'. Out of range raises `IndexError`.
2. **Slicing:** `s[start:stop:step]`, stop excluded. `s[1:4]` is 'YTH'; `s[::-1]` reverses; `s[:3]` is 'PYT'.
3. **Operators:** `+` concatenation, `*` repetition, `in` membership, comparison by character code.
4. **Traversal:** `for ch in s:` or `for i in range(len(s)):`.
5. **Methods** (return new strings; the original is unchanged): `len(s)` (function), `upper()`, `lower()`, `title()`, `capitalize()`, `strip()`, `lstrip()`, `rstrip()`, `find(sub)` (-1 if absent), `index(sub)` (error if absent), `count(sub)`, `replace(old, new)`, `split(sep)`, `join(list)`, `startswith()`, `endswith()`, `isalpha()`, `isdigit()`, `isalnum()`, `isupper()`, `islower()`, `isspace()`.
6. Escape sequences: `\n` new line, `\t` tab, `\\` backslash, `\'` quote. Raw string: `r"C:\new"`.

**Worked example.**
```python
s = "Himachal Pradesh"
print(len(s), s[0], s[-1], s[3:8], s[::-1])
print(s.upper(), s.count("a"), s.find("Pra"))
words = s.split()
print(words, "-".join(words))
print(s.replace("a", "@"))
c = 0
for ch in s:
    if ch in "aeiouAEIOU":
        c += 1
print("Vowels:", c)
```
Output:
```
16 H h achal hsedarP lahcamiH
HIMACHAL PRADESH 3 9
['Himachal', 'Pradesh'] Himachal-Pradesh
Him@ch@l Pr@desh
Vowels: 5
```
(Vowels: i, a, a in "Himachal" = 3; a, e in "Pradesh" = 2; total 5.)

**Common errors**
- Trying to change a character: `s[0] = 'h'` raises `TypeError`.
- Expecting `s.upper()` to change `s`; you must assign `s = s.upper()`.
- Using `find()` result as a truth test; it returns -1 (True) when absent.

### 2.15 Lists

**Definition.** A **list** is a mutable, ordered collection of items (possibly of different types) written in square brackets.

**Key facts**
1. **Creation:** `L = [10, 20, 'a']`, `list('abc')`, `[]`. Indexing and slicing work as in strings, but lists can be changed: `L[1] = 99`.
2. **Operations:** `+` joins, `*` repeats, `in` tests membership, `len()`, `min()`, `max()`, `sum()`, `sorted(L)` (returns a new list); `del L[i]`.
3. **Methods:** `append(x)` adds at the end; `extend(iter)` adds all items; `insert(i, x)`; `remove(x)` removes the first match; `pop()` / `pop(i)` removes and returns; `index(x)`; `count(x)`; `reverse()`; `sort()` (in place, returns None; `reverse=True` for descending); `clear()`; `copy()`.
4. **Nested lists:** a list holding lists, e.g. a matrix `M = [[1, 2], [3, 4]]`; `M[1][0]` is 3.
5. **Traversal:** `for x in L:` or by index with `range(len(L))`.

**Worked example.**
```python
L = [5, 2, 8]
L.append(1)
L.insert(1, 9)
print(L)
L.remove(8)
print(L.pop(), L)
L.sort()
print(L, L[::-1], sum(L))
M = [[1, 2], [3, 4]]
print(M[1][0], [row[0] for row in M])
A = [1, 2]
A.extend([3, 4])
A.append([5])
print(A, len(A))
```
Output:
```
[5, 9, 2, 8, 1]
1 [5, 9, 2]
[2, 5, 9] [9, 5, 2] 16
3 [1, 3]
[1, 2, 3, 4, [5]] 5
```

**Common errors**
- Writing `L = L.sort()`; `sort()` returns None, so `L` becomes None.
- Confusing `append` (one item) with `extend` (each item of an iterable).
- Using `remove` on a missing value (ValueError).

> **🧠 Mnemonic — list add/remove methods**
> **"A-E-I add; R-P-C take away"**
> A — append, E — extend, I — insert (adding)
> R — remove, P — pop, C — clear (removing)
> *Why it sticks:* two vowel-ish groups of three; vowels "add" to the list.

### 2.16 Tuples

**Definition.** A **tuple** is an immutable, ordered collection of items written in round brackets (parentheses are optional).

**Key facts**
1. **Creation:** `t = (1, 2, 3)`, `t = 1, 2, 3`, `t = ()`, single item `t = (5,)` (the comma is essential), `tuple([1, 2])`.
2. Indexing, slicing, `+`, `*`, `in`, `len()`, `min()`, `max()`, `sum()`, `count()`, `index()` all work. No `append`, `remove` or item assignment.
3. **Tuple assignment (unpacking):** `a, b = b, a` swaps two values.
4. Tuples are faster and safer than lists for fixed data, and can serve as dictionary keys (if their items are immutable).
5. Nested tuples are allowed; a mutable item inside a tuple can still change.

**Worked example.**
```python
t = (4, 7, 7, 2)
print(t[1:3], t.count(7), t.index(2), len(t))
a, b = 10, 20
a, b = b, a
print(a, b)
x, *rest = t
print(x, rest)
try:
    t[0] = 1
except TypeError:
    print("immutable")
```
Output:
```
(7, 7) 2 3 4
20 10
4 [7, 7, 2]
immutable
```

**Common errors**
- `t = (5)` is an int, not a tuple.
- Trying to append to or sort a tuple; use `sorted(t)` (gives a list).

### 2.17 Dictionaries

**Definition.** A **dictionary** is a mutable collection of **key : value** pairs written in curly braces. Keys must be unique and immutable; values can be of any type. Since Python 3.7 it keeps insertion order.

**Key facts**
1. **Creation:** `d = {'name': 'Ravi', 'age': 16}`, `dict()`, `{}`.
2. **Access:** `d['name']` (KeyError if absent); `d.get('x')` (None if absent); `d.get('x', 0)` gives a default.
3. **Add/modify:** `d['city'] = 'Shimla'`. **Delete:** `del d['age']`, `d.pop('age')`, `d.clear()`.
4. **Methods:** `keys()`, `values()`, `items()`, `update(other)`, `get()`, `pop()`, `popitem()` (removes the last pair), `copy()`, `setdefault()`, `len(d)`; `in` tests **keys**.
5. **Traversal:** `for k in d:`, `for v in d.values():`, `for k, v in d.items():`.

**Worked example (word frequency).**
```python
text = "to be or not to be"
freq = {}
for w in text.split():
    freq[w] = freq.get(w, 0) + 1
print(freq)
d = {'name': 'Ravi', 'age': 16}
d['city'] = 'Shimla'
d.update({'age': 17})
print(d, 'age' in d, list(d.keys()))
for k, v in d.items():
    print(k, '->', v)
```
Output:
```
{'to': 2, 'be': 2, 'or': 1, 'not': 1}
{'name': 'Ravi', 'age': 17, 'city': 'Shimla'} True ['name', 'age', 'city']
name -> Ravi
age -> 17
city -> Shimla
```

**Common errors**
- Using a list as a key (TypeError: unhashable).
- Expecting `in` to search values.
- Duplicate keys: the later value silently overwrites the earlier one.

### 2.18 Sorting: bubble sort

**Definition.** **Bubble sort** repeatedly compares adjacent elements and swaps them if they are in the wrong order; after each **pass** the largest remaining element "bubbles" to its final position at the end.

**Key facts**
1. For n elements, at most **n - 1 passes** are needed; pass k needs n - k comparisons.
2. Worst-case and average comparisons are about n(n-1)/2, so time grows as O(n²); it is simple but slow; it is a stable, in-place sort.
3. An optimisation: stop early if a full pass makes no swap.

**Worked example (trace on [5, 1, 4, 2]).**
Pass 1: (5,1) swap → 1 5 4 2; (5,4) swap → 1 4 5 2; (5,2) swap → 1 4 2 5.
Pass 2: (1,4) ok; (4,2) swap → 1 2 4 5.
Pass 3: (1,2) ok; no swap. Sorted: **[1, 2, 4, 5]**.

```python
def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return a

print(bubble_sort([5, 1, 4, 2]))
```
Output: `[1, 2, 4, 5]`

**Common errors**
- Inner loop range not shrinking (`n - 1 - i`), or going to `n` and causing IndexError.
- Swapping with two separate assignments without a temporary; use `a[j], a[j+1] = a[j+1], a[j]`.

### 2.19 Sorting: insertion sort

**Definition.** **Insertion sort** builds the sorted list one element at a time: it takes the next element (the **key**) and inserts it into its correct position among the already-sorted elements on its left, shifting larger ones right.

**Key facts**
1. The first element is treated as already sorted; there are n - 1 insertions.
2. Worst case O(n²) (reverse order); best case O(n) (already sorted); stable and in place.
3. Works the way people arrange playing cards in hand.

**Worked example (trace on [5, 1, 4, 2]).**
key=1: shift 5 right → **1 5** 4 2.
key=4: shift 5 right, 1 stays → **1 4 5** 2.
key=2: shift 5, shift 4, stop at 1 → **1 2 4 5**.

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a

print(insertion_sort([5, 1, 4, 2]))
```
Output: `[1, 2, 4, 5]`

**Common errors**
- Testing `a[j] > key` before checking `j >= 0` (IndexError/wrong wrap-around).
- Overwriting the key before saving it.

> **🧠 Mnemonic — the two sorts**
> **"Bubble floats big; Insertion deals cards"**
> Bubble — compare neighbours; the largest floats to the end each pass
> Insertion — pick the next card (key) and slide it into place in the sorted hand
> *Why it sticks:* a fizzy drink's bubbles rise; a card player's hand sorts itself one card at a time.

---

## Unit 3 — Society, Law and Ethics

### 3.1 Digital footprints

**Definition.** A **digital footprint** (digital trail) is the trail of data you leave when you use the internet: posts, searches, photos, purchases, location, and the sites you visit.

**Key facts**
1. **Active footprint:** data you deliberately share (posting on social media, filling a form, sending email).
2. **Passive footprint:** data collected without your direct action (browsing history, IP address, cookies, location tracking, device information).
3. Footprints are **persistent**: deleting a post does not remove copies, screenshots or backups. They can be seen by employers, colleges, advertisers and criminals.
4. Uses: personalised ads, recommendations, but also profiling, identity theft and loss of privacy.
5. Managing it: check privacy settings, limit what you share, use strong passwords and two-step verification, log out of shared devices, review and delete old accounts, think before posting, use private/incognito browsing (which hides history locally only, not from the website or network).

**Worked example.** A student posts holiday photos with the house location tagged and "away for two weeks". The post is an active footprint; the location tag is metadata that could invite theft. Corrective action: post after returning, remove geotags, restrict the audience.

**Common errors**
- Believing incognito mode makes you invisible online.
- Thinking "deleted" means gone forever.

### 3.2 Netiquette

**Definition.** **Netiquette** (net + etiquette) is the set of accepted rules of polite, respectful and responsible behaviour online.

**Key facts**
1. Be respectful and courteous; avoid abusive language, trolling and **cyberbullying**.
2. Be careful what you share: do not post others' photos or personal data without consent; do not forward unverified news (misinformation).
3. Respect copyright; give credit; do not plagiarise.
4. Use proper tone: avoid writing in ALL CAPITALS (it looks like shouting); be concise; use a clear subject line in email.
5. Respect privacy and others' time and bandwidth: do not send spam or unnecessary large attachments.
6. **Social media etiquette:** think before posting, respect others' opinions, do not impersonate, report abuse.
7. **Communication:** ensure you reply in group chats appropriately; do not add people to groups without consent; maintain a professional tone in formal email.

**Worked example.** A classmate posts an embarrassing photo of another student in a class group. Netiquette says: do not share or comment; ask for it to be removed; report if it continues.

**Common errors**
- Believing netiquette is only for email. It applies to chats, forums, comments and video calls.
- Treating a joke at someone's expense as harmless.

> **🧠 Mnemonic — THINK before you post**
> **THINK**
> T — Is it True?
> H — Is it Helpful?
> I — Is it Inspiring?
> N — Is it Necessary?
> K — Is it Kind?
> *Why it sticks:* a standard five-question filter; if it fails any one, do not post.

### 3.3 Intellectual property rights

**Definition.** **Intellectual property (IP)** is a creation of the mind, such as an invention, literary or artistic work, design, symbol, name or image, used in commerce. **Intellectual property rights (IPR)** are the legal rights that give the creator exclusive control over the use of that creation for a limited period.

**Key facts**
1. **Copyright:** protects original literary, artistic, musical, dramatic works, films, software and recordings. Arises automatically on creation; registration is optional. In India under the Copyright Act, 1957, the general term is the author's life plus 60 years.
2. **Patent:** protects an invention (a new, non-obvious, industrially useful product or process). Granted on application; term of **20 years** from filing under the Patents Act, 1970.
3. **Trademark:** protects a mark, name, logo, slogan or sound that identifies the source of goods or services. Under the Trade Marks Act, 1999, registration lasts 10 years and is renewable indefinitely.
4. Other IP: industrial designs, geographical indications (for example Kullu shawl, Kangra tea, Basmati), trade secrets.
5. Software can be protected by copyright; some countries allow patents for software-related inventions with conditions.
6. Infringement can attract civil and criminal penalties.

**Worked example.** A company's logo: **trademark**. Its new battery process: **patent**. The text of its user manual: **copyright**. A shop that copies the logo to sell fake goods infringes the trademark.

**Common errors**
- Calling a copyright "patent" or vice versa.
- Saying copyright protects an idea; it protects only the expression of the idea.

> **🧠 Mnemonic — three main IPR**
> **"CPT — Captain"**
> C — Copyright (creative works; life + 60 years in India)
> P — Patent (inventions; 20 years)
> T — Trademark (brand identity; 10 years, renewable)
> *Why it sticks:* the Captain protects the team's work, brand and ideas.

### 3.4 Plagiarism

**Definition.** **Plagiarism** is using someone else's words, ideas, images, code or work and presenting them as your own without acknowledgement.

**Key facts**
1. Forms: copy–paste from the internet, paraphrasing without credit, submitting another's assignment, buying essays, copying code, self-plagiarism (reusing your own earlier work without disclosure).
2. Consequences: loss of marks, disqualification, loss of reputation, and possibly legal action when copyright is also infringed.
3. How to avoid it: write in your own words; use quotation marks for exact words; **cite** and list the source (book, author, URL, date accessed); take permission where needed; use plagiarism-checking software.
4. **Digital piracy** (copying, sharing or using software, films or music without a licence) is a related offence.
5. Fair use or fair dealing (research, review, education) lets limited, acknowledged use of copyright work.

**Worked example.** A student copies a paragraph from a website into a project. Fix: rewrite in own words, add a citation such as "Source: example.org, accessed 10 October 2026", or put the paragraph in quotation marks with the reference.

**Common errors**
- Thinking that changing a few words removes plagiarism.
- Thinking that content found online is free to copy.

### 3.5 Licensing

**Definition.** A **licence** is the legal permission given by the owner (licensor) to a user (licensee) to use a work or software under stated terms.

**Key facts**
1. **Proprietary (commercial) software:** paid, source code closed; the licence limits copying and modification (for example MS Office).
2. **Freeware:** free to use, but source code not provided and modification not allowed (for example Adobe Reader).
3. **Shareware:** free trial for a limited time or with limited features, then payment is required.
4. **Free and open-source software (FOSS):** source code is available and users may run, study, modify and share it; examples include Linux, Python, LibreOffice, Firefox.
5. **Licences:** **GNU GPL** (derivative works must stay open), MIT and Apache (permissive), BSD.
6. **Creative Commons (CC):** licences for creative works with conditions such as Attribution (BY), NonCommercial (NC), NoDerivs (ND), ShareAlike (SA).
7. A **copyleft** licence requires modified versions to be shared under the same licence terms.
8. **Public domain:** works whose rights have expired or been waived.

**Worked example.** A student wants to use a photo on a school website. The photo is licensed CC BY-NC. Allowed: use with credit to the author on a non-commercial school site; not allowed: use on a commercial advertisement.

**Common errors**
- Equating "free" with "open source". Freeware can be closed-source.
- Ignoring the attribution requirement of a Creative Commons licence.

### 3.6 Open source

**Definition.** **Open-source software (OSS)** is software whose source code is made available to everyone under a licence that permits viewing, modifying and redistributing it. **Free software** emphasises freedom (not price): the freedom to run, copy, distribute, study, change and improve the software.

**Key facts**
1. Advantages: low cost, transparency and security review by many eyes, customisation, community support, no vendor lock-in.
2. Limitations: support may be limited, less polished interfaces in some cases, compatibility issues.
3. Examples: Linux, Android (core), Apache web server, MySQL, Python, LibreOffice, GIMP, VLC.
4. **FOSS/FLOSS:** free/libre and open-source software. **Open standards** are publicly documented formats (for example ODF, PDF).
5. Contributing to open-source projects is a common way to learn programming.
6. In India, the National Policy on Open Source Software (2014) encourages its use in government.

**Worked example.** A school lab with 40 computers installs Ubuntu and LibreOffice instead of paid software. It saves licence fees, may modify the software, and the staff can share it with other schools.

**Common errors**
- Assuming open source means no licence. Every open-source project has a licence with conditions.
- Saying open source software can never be sold; it may be sold, but source access must be preserved.

### 3.7 Cyber crime

**Definition.** **Cyber crime** is any criminal activity that uses a computer, network or the internet as a target or a tool.

**Key facts**
1. **Hacking:** unauthorised access to a computer, network or data. **Ethical hackers** (white hat) test security with permission; **black hat** hackers break in for harm or gain; **grey hat** lie between.
2. **Phishing:** fraudulent emails, messages or websites that pretend to be a trusted organisation to steal passwords, card numbers or OTPs. Variants: spear phishing (targeted), **vishing** (voice call), **smishing** (SMS).
3. **Ransomware:** malware that encrypts the victim's files and demands payment to restore them.
4. **Other malware:** virus (attaches to a file and spreads when run), worm (spreads by itself over networks), trojan (disguised as useful software), spyware, adware, keylogger.
5. Other crimes: identity theft, online fraud, **cyberbullying**, **cyberstalking**, **denial-of-service (DoS/DDoS)** attacks, **eavesdropping**, credit-card fraud, **spamming**, **cyber terrorism**.
6. Reporting in India: the National Cyber Crime Reporting Portal (cybercrime.gov.in) and helpline **1930** for financial fraud; also the local cyber police.

**Worked example.** A message says: "Your bank account will be blocked. Click the link and enter your OTP." This is **phishing/smishing**. Correct action: do not click, never share the OTP, contact the bank through its official number and report to 1930.

**Common errors**
- Treating all hacking as illegal. Authorised ethical hacking is lawful.
- Confusing a virus (needs a host file) with a worm (self-spreading).

> **🧠 Mnemonic — cyber threats to recognise**
> **"Pretty Hackers Run Wild"**
> P — Phishing (fake messages to steal data)
> H — Hacking (unauthorised access)
> R — Ransomware (files locked for payment)
> W — Worms/viruses/trojans (malware family)
> *Why it sticks:* the first three are the syllabus's named threats, and "wild" adds the rest of the malware.

### 3.8 Cyber safety

**Definition.** **Cyber safety** (cyber security for users) means practices and tools that protect your devices, accounts and personal information online.

**Key facts**
1. **Strong passwords:** at least 8–12 characters mixing upper/lower case, digits and symbols; unique for each account; use a password manager; never share.
2. **Two-factor / multi-factor authentication (2FA):** a password plus another proof such as an OTP or fingerprint.
3. **Install antivirus and a firewall**; keep the OS and apps updated; take regular backups.
4. **Safe browsing:** prefer `https://` and the padlock; avoid public Wi-Fi for banking; do not install apps from unknown sources; do not click unknown links or open unexpected attachments.
5. **Protect personal information:** do not share OTPs, PINs, CVV or Aadhaar details; set social-media privacy; be careful with strangers online.
6. **Cookies and tracking:** clear or block them if needed; read permissions that apps request.
7. **Cyberbullying:** save evidence, block, report to the platform and tell a trusted adult.
8. **Firewall** monitors and filters network traffic; **encryption** converts data into unreadable form for anyone without the key.

**Worked example.** Creating a password for an exam portal: "Himachal2026" is guessable. A better one: a long passphrase like `Dhauladhar!Chai7@Morning` plus 2FA enabled.

**Common errors**
- Reusing one password across accounts.
- Trusting a site only because it has a padlock; a padlock shows the connection is encrypted, not that the site is honest.

### 3.9 The Indian IT Act

**Definition.** The **Information Technology Act, 2000** (IT Act) is India's main law dealing with cyber crime and electronic commerce. It gives legal recognition to electronic records and **digital signatures**, defines cyber offences and sets penalties. It was significantly amended in **2008**.

**Key facts**
1. Objectives: legal recognition for e-transactions and e-governance; check cyber crime; provide for Certifying Authorities for digital signatures.
2. Notable provisions: Section 43 (penalty and compensation for unauthorised access and damage to a computer system), **66** (computer-related offences such as hacking with dishonest intent), **66C** (identity theft), **66D** (cheating by personation using a computer), **66E** (violation of privacy), **66F** (cyber terrorism), **67** (publishing or transmitting obscene material electronically), **72** (breach of confidentiality and privacy).
3. Punishments include fines and imprisonment, depending on the offence.
4. The Act recognises the **digital signature** (and electronic signature) as valid for authentication.
5. Related: the Indian Penal Code (now the Bharatiya Nyaya Sanhita, 2023) also covers cyber-related offences such as fraud and defamation; the **Digital Personal Data Protection Act, 2023** governs how personal data is processed.
6. Cyber crime cases are investigated by cyber cells; appeals lie to the Telecom Disputes Settlement and Appellate Tribunal (TDSAT).

> ⚠️ Unverified — exact punishments (years of imprisonment and fine amounts) for each section are not given here; consult the current Act text. Section numbers above are the commonly cited ones.

**Worked example.** A person uses someone else's password to log into their e-mail and sends messages in their name to cheat friends. Relevant provisions: unauthorised access (Section 43/66), identity theft (66C) and cheating by personation (66D).

**Common errors**
- Quoting the year as 2008 for the original Act; the Act is of 2000 and was amended in 2008.
- Thinking the Act applies only to hacking; it also covers e-commerce and digital signatures.

### 3.10 E-waste

**Definition.** **E-waste** (electronic waste) is discarded electrical and electronic equipment such as computers, phones, TVs, batteries and printers that are at the end of their useful life.

**Key facts**
1. **Hazards:** e-waste contains toxic substances: lead, mercury, cadmium, arsenic, brominated flame retardants. Improper burning or dumping pollutes soil, water and air and harms health (nervous system, kidney, lung and skin problems).
2. **Valuable materials:** gold, silver, copper and rare metals can be recovered by proper recycling.
3. **Management (3 R's):** Reduce, Reuse, Recycle. Also: buy only what you need, repair and upgrade, donate working devices, sell/exchange old devices, and give e-waste only to authorised collection centres or recyclers.
4. **Law in India:** the E-Waste (Management) Rules (2016, replaced by the Rules of 2022 in force from April 2023) apply **Extended Producer Responsibility (EPR)**: producers must collect and recycle a share of the products they sell.
5. Informal recycling (burning wires, acid baths) is dangerous; use certified recyclers.
6. **Green computing:** energy-saving hardware and settings, power-saving modes, longer product life, and paperless work.

**Worked example.** A school replaces 30 old PCs. Plan: reuse/donate those that work; remove data; send the rest to an authorised recycler; get a receipt/certificate. Never dump in a landfill or burn.

**Common errors**
- Putting old batteries or phones in the household bin.
- Forgetting to erase personal data before disposing of a device.

> **🧠 Mnemonic — handling e-waste**
> **"3 R's — Reduce, Reuse, Recycle"**
> R — Reduce what you buy and throw
> R — Reuse, repair or donate working devices
> R — Recycle through authorised collectors
> *Why it sticks:* the same three R's used in all waste management, in order of preference.

### 3.11 Technology and accessibility

**Definition.** **Accessibility** means designing technology, websites and services so that **people with disabilities** (visual, hearing, motor, cognitive) can use them equally. **Assistive technology** is the hardware or software used to help them.

**Key facts**
1. **Examples of assistive tools:** screen readers (NVDA, JAWS, TalkBack), screen magnifiers, text-to-speech and speech-to-text, Braille displays, captions and subtitles, sign-language interpretation, on-screen keyboards, switch devices, eye-tracking, voice assistants.
2. **Accessible web design:** alternative text for images, captions for videos, good colour contrast, scalable text, keyboard navigation, simple language and clear headings. The standard is **WCAG** (Web Content Accessibility Guidelines).
3. **Digital divide:** unequal access to technology arising from income, geography (hilly or remote areas of Himachal), language, age or disability. Remedies include affordable devices, local-language content, internet access and digital-literacy training.
4. **Law and policy in India:** the Rights of Persons with Disabilities Act, 2016, includes accessibility of information and communication technology; the Government's **Accessible India Campaign** (Sugamya Bharat Abhiyan) and GIGW (Guidelines for Indian Government Websites).
5. Technology also brings **health concerns**: eye strain, repetitive-strain injuries, bad posture, sleep problems and addiction. Take breaks (the 20-20-20 rule), use correct ergonomics and limit screen time.

**Worked example.** A website posts a photo of a notice. Making it accessible: add alt text "Notice: exam on 5 December", provide the text in HTML, ensure high contrast so a screen-reader user and a low-vision user can both get the information.

**Common errors**
- Thinking accessibility helps only a small group; captions, voice typing and large text help many users.
- Putting vital information only in an image without text.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Machine cycle | FDE | Fetch, Decode, Execute |
| 2 | Memory hierarchy | Rajan Can Make Dosa, Daily | Registers, Cache, Main memory, Disk, Drives (backup) |
| 3 | Kinds of software | SAU | System, Application, Utility |
| 4 | OS functions | Please Make Fresh Dal, Serve | Process, Memory, File, Device, Security |
| 5 | Hex letters | A Big Cat Does Eat Fish | A=10, B=11, C=12, D=13, E=14, F=15 |
| 6 | Encoding sizes | A-7, I-8, U-all | ASCII 7-bit, ISCII 8-bit, Unicode all scripts |
| 7 | Problem-solving stages | All Dogs Can Bark, Don't Dare | Analyse, Design, Code, Bug-test, Document |
| 8 | Flowchart shapes | Oval Opens, Parallelogram Passes, Rectangle Runs, Diamond Decides | Start/stop, I/O, process, decision |
| 9 | Python tokens | KILOP | Keywords, Identifiers, Literals, Operators, Punctuators |
| 10 | Operator precedence | Pretty Elephants Use Many Armchairs, Counting Nuts, And Oranges | Parentheses, Exponent, Unary, Mul/div, Add/sub, Comparison, not, and, or |
| 11 | Mutable types | LDS can be edited | List, Dictionary, Set |
| 12 | Loop control | Break Breaks, Continue Cuts, Pass Passes | Exit loop; skip this round; do nothing |
| 13 | List methods | A-E-I add; R-P-C take away | append, extend, insert; remove, pop, clear |
| 14 | Sorting | Bubble floats big; Insertion deals cards | Adjacent swaps; insert key into sorted part |
| 15 | Netiquette filter | THINK | True, Helpful, Inspiring, Necessary, Kind |
| 16 | Main IPR | CPT — Captain | Copyright, Patent, Trademark |
| 17 | Cyber threats | Pretty Hackers Run Wild | Phishing, Hacking, Ransomware, Worms/malware |
| 18 | E-waste handling | 3 R's | Reduce, Reuse, Recycle |

---

## Sources
- NCERT, *Computer Science — Textbook for Class XI* (Python).
- Parent syllabus files: `../HP_Class-11_Commerce.md` §3.7 and `../HP_Class-11_Science-PCM.md` §3.6.
- Information Technology Act, 2000 (amended 2008); Copyright Act, 1957; Patents Act, 1970; Trade Marks Act, 1999; E-Waste (Management) Rules, 2022; Rights of Persons with Disabilities Act, 2016.
- HPBOSE theory/practical split and prescribed language: not retrieved (see the note at the top).
