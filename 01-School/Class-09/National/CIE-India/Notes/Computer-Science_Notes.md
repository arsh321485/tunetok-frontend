---
notes_for: school|CIE-India|Class-09
board: CIE-India
level: Class 9 (Secondary) - IGCSE year 1
subject: Computer Science (0478)
textbook: Cambridge IGCSE Computer Science coursebooks (Hodder / CUP)
session: 2026-27
units_covered: 10
mnemonic_count: 10
last_written: 2026-10-05
---

# Cambridge IGCSE Class 9 — Computer Science (0478): Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-09.md` · Endorsed texts: Cambridge IGCSE Computer Science coursebooks (Hodder / CUP)*

## How to use these notes

Cambridge does not prescribe a year-wise split, so every content area the parent syllabus lists for this subject has its own heading, in syllabus order; the Class 9 portion is school-determined. Each gives definition, key facts, rules, a worked example, common errors and a memory trigger. Mnemonics are marked 🧠 and collected in the master list at the end.

---

## Part A — The ten units

### 1. Data representation

**Definition.** Computers store all data as binary (1s and 0s).

**Key facts**
1. Binary base 2; denary base 10; hexadecimal base 16 (0-9, A-F).
2. Place values in binary: 128, 64, 32, 16, 8, 4, 2, 1.
3. Hex is shorthand for binary: one hex digit = 4 bits.
4. Units: bit, nibble (4), byte (8), kibibyte KiB = 1024 B, MiB, GiB.
5. Text: ASCII (7/8-bit) and Unicode (more characters).
6. Images: pixels; resolution and colour depth; file size = pixels × colour depth.
7. Sound: sample rate and bit depth; file size = rate × depth × duration.
8. Compression: lossy loses data permanently, lossless does not.
9. Binary addition and overflow; logical shifts multiply or divide by powers of 2.

**Rules / formulas**
- Image size (bits) = width × height × colour depth.
- Left shift by 1 = ×2; right shift by 1 = ÷2.

**Worked example**
Convert 1011 0110 to hex: 1011 = B, 0110 = 6 → B6. Denary: 128+32+16+4+2 = 182.

**Common errors**
- Mixing up KB (1000) and KiB (1024).
- Forgetting hex digit A-F values 10-15.

> **🧠 Mnemonic — Binary place values**
> **128 64 32 16 8 4 2 1**
> Each place is double the one to its right
> Halve from 128 down to 1
> *Why it sticks:* Doubling sequence, learned by heart.

### 2. Data transmission

**Definition.** Moving data across networks and detecting errors.

**Key facts**
1. Packets: header (destination, source, packet number), payload, trailer.
2. Packet switching sends packets by different routes and reassembles them.
3. Serial vs parallel; simplex, half-duplex, full-duplex.
4. USB is serial.
5. Error detection: parity check, checksum, echo check, check digit, ARQ.
6. Encryption: symmetric (one key) and asymmetric (public/private).

**Rules / formulas**
- Even parity: add a parity bit so the total number of 1s is even.

**Worked example**
Data 1011001 has four 1s, so even parity bit = 0; if received data has an odd count of 1s, there is an error.

**Common errors**
- Thinking parity corrects errors (it only detects).
- Calling the header the data.

> **🧠 Mnemonic — Packet parts**
> **HPT**
> H — Header
> P — Payload
> T — Trailer
> *Why it sticks:* Reads like the structure of a letter.

### 3. Hardware

**Definition.** Physical components of a computer.

**Key facts**
1. CPU: ALU, control unit, registers.
2. Fetch-decode-execute cycle.
3. Cores, clock speed and cache affect performance.
4. RAM is volatile; ROM non-volatile.
5. Storage: magnetic (HDD), optical (CD/DVD), solid state (SSD).
6. Input devices (keyboard, sensors), output devices (monitor, printer).
7. Embedded systems perform dedicated tasks.
8. Von Neumann architecture.

**Rules / formulas**
- Performance rises with cores, clock speed, cache size.

**Worked example**
A washing machine's microcontroller is an embedded system with ROM program and sensors as inputs.

**Common errors**
- Calling RAM storage.
- Saying more cores always doubles speed.

> **🧠 Mnemonic — Fetch-decode-execute**
> **FDE**
> F — Fetch instruction from memory
> D — Decode by control unit
> E — Execute by ALU
> *Why it sticks:* The cycle repeated billions of times.

### 4. Software

**Definition.** Programs that run on hardware.

**Key facts**
1. System software: operating system, utilities, device drivers.
2. Application software: word processors, browsers.
3. OS manages memory, files, users, peripherals, multitasking.
4. Interrupts signal the CPU.
5. Programming languages: high-level vs low-level (assembly, machine code).
6. Compilers translate whole program; interpreters line by line; assembler for assembly.

**Rules / formulas**
- High-level code is portable; low-level is hardware-specific.

**Worked example**
Python is run by an interpreter, so errors appear when the line is reached.

**Common errors**
- Calling a compiler an interpreter.
- Mistaking utility for application software.

> **🧠 Mnemonic — Translators**
> **CIA**
> C — Compiler (whole program)
> I — Interpreter (line by line)
> A — Assembler (assembly)
> *Why it sticks:* Alphabetical order of translators.

### 5. The internet and its uses

**Definition.** The internet is a worldwide network; the World Wide Web is a service on it.

**Key facts**
1. Web browser, URL, HTTP/HTTPS, DNS converts domain names to IP addresses.
2. IP addresses identify devices; MAC address is hardware ID.
3. Cookies store data about visitors.
4. Cyber threats: malware, phishing, DDoS, hacking; protection: firewall, antivirus, strong passwords, two-factor authentication.
5. Digital currency and blockchain basics.
6. Cloud computing: remote servers.

**Rules / formulas**
- URL pattern: protocol://domain/path.

**Worked example**
Typing a domain: the browser asks a DNS server for the IP, then requests the page via HTTPS.

**Common errors**
- Using 'internet' and 'web' interchangeably.
- Thinking a firewall removes viruses.

> **🧠 Mnemonic — Types of malware**
> **VWTRS**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> *Why it sticks:* Five common threat types in one string.

### 6. Automated and emerging technologies

**Definition.** Technology that acts without direct human control or is newly developed.

**Key facts**
1. Sensors, microprocessors and actuators form control systems.
2. Robotics used in manufacturing and hazardous environments.
3. Artificial intelligence: expert systems and machine learning.
4. Autonomous vehicles; drones.
5. Issues: unemployment, privacy, ethics, safety.

**Rules / formulas**
- Feedback loop: input → process → output → sensor.

**Worked example**
A greenhouse sensor detects low temperature, microprocessor compares to set value, actuator switches heater on.

**Common errors**
- Saying AI and automation are identical.

> **🧠 Mnemonic — Control loop**
> **SPA**
> S — Sensor
> P — Processor
> A — Actuator
> *Why it sticks:* Three components of every automated system.

### 7. Algorithm design and problem solving

**Definition.** Algorithms are step-by-step instructions to solve a problem.

**Key facts**
1. Decomposition, abstraction, pattern recognition.
2. Tools: flowcharts, pseudocode, structure diagrams.
3. Flowchart symbols: oval terminator, rectangle process, parallelogram input/output, diamond decision.
4. Standard algorithms: linear search, bubble sort, totalling, counting, min/max.
5. Trace tables test algorithms.
6. Testing: normal, abnormal, extreme and boundary data.

**Rules / formulas**
- Linear search checks each item in order.

**Worked example**
Bubble sort 5,3,8,1: pass 1 compares neighbours giving 3,5,1,8; repeat until no swaps.

**Common errors**
- Mixing up diamond (decision) and rectangle (process).
- Not including boundary test data.

> **🧠 Mnemonic — Flowchart symbols**
> **Oval starts, Diamond decides**
> Oval — start/stop
> Rectangle — process
> Parallelogram — input/output
> Diamond — decision
> *Why it sticks:* Shape and role are linked.

### 8. Programming

**Definition.** Writing code to implement algorithms (Python/VB/Java).

**Key facts**
1. Variables, constants, data types: integer, real, char, string, Boolean.
2. Selection (IF), iteration (FOR, WHILE, REPEAT), procedures and functions.
3. Arrays store lists of one data type.
4. Operators: DIV, MOD, ^.
5. Validation checks inputs are sensible; verification checks entered data matches source.
6. String handling; file handling.

**Rules / formulas**
- Count-controlled loop: FOR; condition-controlled: WHILE or REPEAT.

**Worked example**
total ← 0; FOR i ← 1 TO 5: total ← total + i; ends with 15.

**Common errors**
- Off-by-one errors with loop limits.
- Confusing validation and verification.

> **🧠 Mnemonic — Loop types**
> **FoW-R**
> FOR — count controlled
> WHILE — condition at the start
> REPEAT — condition at the end
> *Why it sticks:* Three loops, three triggers.

### 9. Databases

**Definition.** A database is an organised collection of related data.

**Key facts**
1. Table: records (rows) and fields (columns).
2. Primary key uniquely identifies a record; foreign key links tables.
3. Data types in fields: text, integer, date, Boolean.
4. SQL: SELECT, FROM, WHERE, ORDER BY, SUM, COUNT.
5. Single table queries only.

**Rules / formulas**
- SELECT field FROM table WHERE condition ORDER BY field.

**Worked example**
SELECT Name FROM Students WHERE Age > 14 ORDER BY Name.

**Common errors**
- Forgetting quotation marks around text values.
- Using a non-unique field as primary key.

> **🧠 Mnemonic — SQL order**
> **Some Fish Will Order**
> SELECT
> FROM
> WHERE
> ORDER BY
> *Why it sticks:* Keeps the clause order.

### 10. Boolean logic

**Definition.** Logic gates operate on binary inputs.

**Key facts**
1. AND: 1 only if both inputs 1; OR: 1 if either; NOT: inverts.
2. NAND, NOR, XOR.
3. Truth tables list every input combination (2^n rows).
4. Logic expressions and circuits can be converted to each other.
5. Used in decision circuits.

**Rules / formulas**
- NAND = NOT(AND); NOR = NOT(OR); XOR = 1 only if inputs differ.

**Worked example**
A AND NOT B: A=1, B=0 gives 1; all other combinations give 0.

**Common errors**
- Believing XOR is the same as OR (OR gives 1 for 1,1; XOR gives 0).

> **🧠 Mnemonic — XOR**
> **Exclusive or**
> XOR is 1 when inputs are different
> *Why it sticks:* Exclusive: not both.

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Binary place values | 128 64 32 16 8 4 2 1 | Each place is double the one to its right; Halve from 128 down to 1 |
| 2 | Packet parts | HPT | H — Header; P — Payload; T — Trailer |
| 3 | Fetch-decode-execute | FDE | F — Fetch instruction from memory; D — Decode by control unit; E — Execute by ALU |
| 4 | Translators | CIA | C — Compiler (whole program); I — Interpreter (line by line); A — Assembler (assembly) |
| 5 | Types of malware | VWTRS | V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware |
| 6 | Control loop | SPA | S — Sensor; P — Processor; A — Actuator |
| 7 | Flowchart symbols | Oval starts, Diamond decides | Oval — start/stop; Rectangle — process; Parallelogram — input/output; Diamond — decision |
| 8 | Loop types | FoW-R | FOR — count controlled; WHILE — condition at the start; REPEAT — condition at the end |
| 9 | SQL order | Some Fish Will Order | SELECT; FROM; WHERE; ORDER BY |
| 10 | XOR | Exclusive or | XOR is 1 when inputs are different |

---

## Sources

- Parent syllabus: `../CIE-India_Class-09.md` (Cambridge IGCSE Computer Science 0478)
- Endorsed texts: Cambridge IGCSE Computer Science coursebooks (Hodder / CUP)
- Cambridge International syllabus page for 0478 (cambridgeinternational.org)
