---
notes_for: school|KA|Class-11|Vocational
board: KSEAB / DPUE
level: Class 11 (Senior Secondary, Vocational)
subject: Computer Science / Computer Technology
textbook: KTBS/DPUE vocational Computer Science (indicative); standard IT fundamentals texts
session: 2026-27
mnemonic_count: 11
last_written: 2026-10-11
---

# Karnataka I PUC Class 11 — Computer Science / Computer Technology: Complete Study Notes
*Based on `../KA_Class-11_Vocational.md` §3.1 · Textbook: KTBS/DPUE vocational Computer Science (indicative); standard IT fundamentals texts*

## How to use these notes
Eleven topics from hardware to cyber safety. Programming examples use Python, with C++ equivalents noted where useful. Each topic follows Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. All mnemonics are decoded and collected at the end.

> ⚠️ Unverified — Karnataka's PU vocational syllabus is not publicly retrievable; the topic list follows the parent syllabus file's indicative 'typical I PUC coverage' and the notes teach standard textbook content for each topic. Verify against the current DPUE circular.

---

## Unit 1 — Typical I PUC coverage — Computer Science / Computer Technology

### 1.1 Computer fundamentals and organisation
**Definition.** A **computer** is an electronic device that accepts input, processes it under stored instructions and produces output.
**Key facts**
1. Units: input, CPU (ALU, control unit, registers), memory, output, storage
2. Memory: primary (RAM volatile, ROM non-volatile), secondary (HDD, SSD, pen drive), cache
3. Generations: vacuum tube, transistor, IC, microprocessor, AI
4. Von Neumann stored-program concept
5. Units: 1 byte = 8 bits; 1 KB = 1024 bytes
**Rules**
- Data flow: Input -> Process -> Output with Storage
- 1 GB = 1024 MB
**Worked example**
A 4 GB pen drive holds about 4 x 1024 = 4096 MB.
**Common errors**
Treating RAM as permanent storage (it loses data on power off).
> **🧠 Mnemonic — Computer cycle**
> **IPOS**
> I — Input
> P — Process
> O — Output
> S — Storage
> *Why it sticks:* 'I Process Our Stuff'.

### 1.2 Number systems and data representation
**Definition.** A **number system** represents quantities using a base; computers use binary (base 2).
**Key facts**
1. Bases: binary 2, octal 8, decimal 10, hexadecimal 16 (0-9, A-F)
2. ASCII uses 7/8 bits per character; Unicode supports all scripts including Kannada
3. Bit, nibble (4 bits), byte (8 bits)
4. Binary addition: 1 + 1 = 10
**Rules**
- Decimal to binary: divide repeatedly by 2, read remainders upward
- Binary to decimal: sum of bit x 2^position
**Worked example**
13 to binary: 13/2=6 r1; 6/2=3 r0; 3/2=1 r1; 1/2=0 r1; read upward = 1101. Check: 8+4+0+1 = 13.
**Common errors**
Reading remainders top to bottom instead of bottom to top.
> **🧠 Mnemonic — Hex digits above 9**
> **ABCDEF**
> A=10, B=11, C=12, D=13, E=14, F=15
> *Why it sticks:* 'A Big Cat Does Eat Fish' = 10 to 15 | The letters continue from 10 in order.

### 1.3 Operating systems
**Definition.** An **operating system (OS)** is system software that manages hardware and provides services to application programs.
**Key facts**
1. Functions: process, memory, file and device management, user interface, security
2. Types: batch, multiprogramming, time-sharing, real-time
3. Examples: Windows, Linux, macOS, Android
4. Interface: CLI and GUI
5. Booting loads the OS from disk into RAM
**Rules**
- A process in memory moves between ready, running and waiting states
**Worked example**
Copying a file in Windows uses the file manager function; opening many apps uses memory management.
**Common errors**
Calling MS Word an operating system (it is application software).
> **🧠 Mnemonic — OS functions**
> **PMFD**
> P — Process
> M — Memory
> F — File
> D — Device management
> *Why it sticks:* 'Please Manage Files and Devices'.

### 1.4 Office productivity software
**Definition.** **Office productivity software** is a suite for documents, spreadsheets and presentations.
**Key facts**
1. Word processor: formatting, tables, mail merge
2. Spreadsheet: cells, formulas, charts, e.g. =SUM(A1:A5), =AVERAGE()
3. Presentation: slides, transitions, animation
4. Cell address is column letter plus row number (B3)
5. Keyboard shortcuts: Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S
**Rules**
- Formulas start with =
- Relative reference changes on copy; absolute ($A$1) does not
**Worked example**
Marks in B2:B6 are 60, 70, 80, 90, 100: =AVERAGE(B2:B6) = 400/5 = 80.
**Common errors**
Typing a formula without '='; merging cells needlessly before sorting.
> **🧠 Mnemonic — Suite parts**
> **WSP**
> W — Word
> S — Sheet
> P — Presentation
> *Why it sticks:* 'We Show Presentations'.

### 1.5 Problem solving, algorithms and flowcharts
**Definition.** An **algorithm** is a finite, ordered set of steps to solve a problem; a **flowchart** is its diagram.
**Key facts**
1. Characteristics: finite, definite, input, output, effective
2. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrow (flow)
3. Structures: sequence, selection, iteration
**Rules**
- Steps: understand problem, plan algorithm, code, test, document
**Worked example**
Larger of two numbers: Start; read A, B; if A > B print A else print B; Stop.
**Common errors**
Using a rectangle for a decision; infinite loops with no exit condition.
> **🧠 Mnemonic — Flowchart symbols**
> **OPRD**
> O — Oval
> P — Parallelogram
> R — Rectangle
> D — Diamond
> *Why it sticks:* 'Oval start, Parallel IO, Rectangle works, Diamond decides'.

### 1.6 Programming fundamentals (C++ or Python)
**Definition.** **Programming** is writing instructions in a language to make a computer perform a task.
**Key facts**
1. Elements: variables, data types (int, float, string, bool), operators, input/output
2. Control: if-else, for, while
3. Python is interpreted and uses indentation; C++ is compiled and uses braces and semicolons
4. Functions reuse code
5. Errors: syntax, runtime, logical
**Rules**
- Python: print(), input(), if/elif/else, for i in range(n)
- C++: cout << and cin >>
**Worked example**
Python: n = 5; total = 0; for i in range(1, n+1): total += i; print(total) gives 15.
**Common errors**
Wrong indentation in Python; using = instead of == in comparisons.
> **🧠 Mnemonic — Error types**
> **SRL**
> S — Syntax
> R — Runtime
> L — Logical
> *Why it sticks:* 'Spelling, Running, Logic'.

### 1.7 Databases
**Definition.** A **database** is an organised collection of related data; a **DBMS** manages it.
**Key facts**
1. Relational model: tables of rows (records) and columns (fields)
2. Primary key uniquely identifies a row; foreign key links tables
3. SQL commands: SELECT, INSERT, UPDATE, DELETE, CREATE
4. Examples: MySQL, Oracle, MS Access
5. Advantages: less redundancy, shared access, security
**Rules**
- SELECT name FROM student WHERE marks > 80;
**Worked example**
Table STUDENT(id, name, marks): the query above lists names of students scoring above 80.
**Common errors**
Using a non-unique field as primary key; omitting WHERE in UPDATE or DELETE (changes all rows).
> **🧠 Mnemonic — SQL data commands**
> **SIUD**
> S — Select
> I — Insert
> U — Update
> D — Delete
> *Why it sticks:* 'Students Insert Updated Data'.

### 1.8 HTML and web page design
**Definition.** **HTML (HyperText Markup Language)** is the markup language that structures web pages using tags.
**Key facts**
1. Basic structure: html, head, title, body
2. Tags: h1-h6, p, br, a href, img src, ul/ol/li, table/tr/td, form
3. Attributes give extra information (href, src, alt)
4. Links create hypertext
5. Web page is viewed in a browser
**Rules**
- Tags usually open and close: <p>...</p>; br is empty
**Worked example**
<a href="https://pue.karnataka.gov.in">DPUE</a> displays a clickable link named DPUE.
**Common errors**
Forgetting closing tags; omitting alt text on images.
> **🧠 Mnemonic — Page skeleton**
> **HHTB**
> H — HTML
> H — Head
> T — Title
> B — Body
> *Why it sticks:* 'Home Has The Bed'.

### 1.9 Computer networks and internet basics
**Definition.** A **computer network** connects computers to share data and resources; the **internet** is the global network of networks.
**Key facts**
1. Types: PAN, LAN, MAN, WAN
2. Topologies: bus, star, ring, mesh, tree
3. Devices: NIC, switch, hub, router, modem
4. Protocols: TCP/IP, HTTP, FTP, SMTP
5. IP address identifies a device; DNS converts names to IP
6. Services: web, e-mail, search
**Rules**
- Star topology needs a central switch; failure of one cable affects one node
**Worked example**
School computer lab with 20 PCs on one switch is a LAN in star topology.
**Common errors**
Confusing the internet with the web (web is one service on the internet).
> **🧠 Mnemonic — Network types by size**
> **PLMW**
> P — PAN
> L — LAN
> M — MAN
> W — WAN
> *Why it sticks:* 'Please Let My World' (small to large).

### 1.10 Hardware assembly and troubleshooting
**Definition.** **Hardware assembly** is fitting computer components together; **troubleshooting** is locating and fixing faults.
**Key facts**
1. Parts: motherboard, CPU with cooler, RAM, storage, SMPS, cabinet, graphics card
2. Ports: USB, HDMI, VGA, Ethernet
3. POST beeps indicate hardware faults
4. Common faults: no power (SMPS), no display (RAM, cable), slow system (malware, storage)
5. Use ESD wrist strap
**Rules**
- Fit CPU, RAM on motherboard first, then mount in cabinet, connect power and data cables
**Worked example**
No display and long beeps: reseat RAM and test.
**Common errors**
Touching components without grounding; forcing RAM in the wrong orientation.
> **🧠 Mnemonic — Assembly order**
> **MCRSP**
> M — Motherboard
> C — CPU
> R — RAM
> S — Storage
> P — Power supply
> *Why it sticks:* 'My Computer Runs Smoothly Perfectly'.

### 1.11 IT ethics and cyber safety
**Definition.** **IT ethics** are principles of right conduct in using computers; **cyber safety** is protection from online threats.
**Key facts**
1. Threats: virus, worm, phishing, ransomware, identity theft, cyberbullying
2. Protections: strong passwords, antivirus, updates, firewall, two-factor authentication
3. Copyright and piracy are offences
4. IT Act 2000 (amended 2008) governs cyber offences in India
5. Report cybercrime at cybercrime.gov.in or helpline 1930
**Rules**
- Never share OTP or passwords; use different passwords for different sites
**Worked example**
A message from 'bank' asks for OTP: it is phishing, so do not reply and report it.
**Common errors**
Clicking unknown links; using public Wi-Fi for banking.
> **🧠 Mnemonic — Safe-online habits**
> **SAFE**
> S — Strong passwords
> A — Antivirus and updates
> F — Firewall
> E — Ethics and e-caution
> *Why it sticks:* 'Stay SAFE online'.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer cycle | IPOS | I — Input; P — Process; O — Output; S — Storage |
| 2 | Hex digits above 9 | ABCDEF | A=10, B=11, C=12, D=13, E=14, F=15 |
| 3 | OS functions | PMFD | P — Process; M — Memory; F — File; D — Device management |
| 4 | Suite parts | WSP | W — Word; S — Sheet; P — Presentation |
| 5 | Flowchart symbols | OPRD | O — Oval; P — Parallelogram; R — Rectangle; D — Diamond |
| 6 | Error types | SRL | S — Syntax; R — Runtime; L — Logical |
| 7 | SQL data commands | SIUD | S — Select; I — Insert; U — Update; D — Delete |
| 8 | Page skeleton | HHTB | H — HTML; H — Head; T — Title; B — Body |
| 9 | Network types by size | PLMW | P — PAN; L — LAN; M — MAN; W — WAN |
| 10 | Assembly order | MCRSP | M — Motherboard; C — CPU; R — RAM; S — Storage; P — Power supply |
| 11 | Safe-online habits | SAFE | S — Strong passwords; A — Antivirus and updates; F — Firewall; E — Ethics and e-caution |

---

## Sources
- Parent syllabus: `../KA_Class-11_Vocational.md` (§3.1).
- NCERT/PSSCIVE IT-ITeS vocational curricula; standard computer fundamentals texts.
- DPUE Karnataka (pue.karnataka.gov.in); KTBS vocational/NSQF titles; PSSCIVE/NCERT vocational curricula.
