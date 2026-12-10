---
notes_for: school|GJ|Class-11|Vocational
board: GSEB
level: Class 11 (Higher Secondary, Group 4 Vocational)
subject: Computer Studies
textbook: Computer Studies (GSSTB, Standard 11, Gujarati, English and Hindi)
session: 2026-27
mnemonic_count: 24
last_written: 2026-10-11
---

# GSEB Class 11 Vocational — Computer Studies: Complete Study Notes
*Based on the syllabus in `../GJ_Class-11_Vocational.md` §3.2 · Textbook: Computer Studies, GSSTB (Standard 11)*

## How to use these notes
The syllabus has seven units. Each is a `##` section, and every sub-topic named in the syllabus row has its own `###` heading. Each carries Definition, Key facts, Rules, a Worked example, Common errors and a 🧠 mnemonic where there is a list or sequence. All mnemonics are in the Master List at the end.

> ⚠️ Unverified — the official unit list, the choice of programming language (if any) and the theory/practical mark split for GSSTB Standard 11 Computer Studies could not be retrieved. A practical component is very likely but no figure is asserted. Programming examples below use language-neutral pseudocode and C-style/Python-style syntax for illustration only.

---

## Unit 1 — Computer Fundamentals

### 1.1 Generations and classification of computers

**Definition.** A **computer** is an electronic device that accepts data, processes it by stored instructions, stores it and produces output. **Generations** mark the main hardware technology of each era.

**Key facts**
1. First (1940–56): vacuum tubes (ENIAC, UNIVAC). Second (1956–63): transistors. Third (1964–71): integrated circuits (IC). Fourth (1971 onwards): microprocessors (VLSI). Fifth (present and beyond): ULSI, artificial intelligence.
2. Classification by size: supercomputer, mainframe, minicomputer, microcomputer (desktop, laptop, tablet, smartphone).
3. Classification by type: analog, digital, hybrid.
4. India's PARAM series are supercomputers built by C-DAC.

**Rules.** Each generation is smaller, faster, cheaper and more reliable than the last.

**Worked example.** *Q: Which technology defines the third generation?* A: Integrated circuits.

**Common errors.** Mixing transistors (second) with ICs (third).

> **🧠 Mnemonic — technology by generation**
> **V-T-I-M-A**
> V — Vacuum tube (1st)
> T — Transistor (2nd)
> I — IC (3rd)
> M — Microprocessor (4th)
> A — AI (5th)
> *Why it sticks:* "Very TallIron Machines Advance."

### 1.2 Block diagram: input, CPU (ALU, control unit), memory, output

**Definition.** The **block diagram** shows the functional parts of a computer and the flow of data between them.

**Key facts**
1. **Input unit** takes data in; **CPU** processes it; **memory** stores; **output unit** presents results.
2. The CPU has an **ALU** (arithmetic and logic operations), a **control unit** (directs and coordinates all operations) and **registers** (very fast small storage).
3. Instruction cycle: fetch, decode, execute.
4. Buses: data bus, address bus, control bus.

**Rules.** Data flows input → memory → CPU → memory → output; the control unit sends signals but does not process data.

**Worked example.** *Q: Which unit performs a comparison like 5 > 3?* A: The ALU (logic operation).

**Common errors.** Saying the ALU controls devices; calling memory part of the CPU.

> **🧠 Mnemonic — IPO cycle**
> **I-P-S-O**
> I — Input
> P — Process
> S — Store
> O — Output
> *Why it sticks:* "I Push Some Orders."

### 1.3 Primary and secondary memory: RAM, ROM, cache, hard disk, SSD, optical and flash storage

**Definition.** **Primary memory** is directly accessible to the CPU (fast, small, often volatile); **secondary memory** is permanent, larger and slower.

**Key facts**
1. **RAM** — volatile, read/write working memory (DRAM, SRAM). **ROM** — non-volatile, holds boot firmware (PROM, EPROM, EEPROM).
2. **Cache** — very fast memory between CPU and RAM, storing frequently used data.
3. Secondary: hard disk (magnetic), **SSD** (flash, no moving parts, faster), optical (CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB), flash drive and memory card.
4. Speed order: registers > cache > RAM > SSD > HDD > optical.

**Rules.** Volatile means contents are lost when power goes off.

**Worked example.** *Q: Which memory stores the BIOS/boot instructions?* A: ROM.

**Common errors.** Calling the hard disk primary memory; saying ROM is volatile.

> **🧠 Mnemonic — memory speed ladder**
> **R-C-R-S-H-O**
> R — Registers
> C — Cache
> R — RAM
> S — SSD
> H — HDD
> O — Optical
> *Why it sticks:* "Really Cool Rockets Soar High, Orbiting."

### 1.4 Units of storage

**Definition.** Storage is measured in **bits and bytes**; one **bit** is a binary digit (0 or 1) and 1 **byte** = 8 bits.

**Key facts**
1. 1 nibble = 4 bits. 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB; 1 PB = 1024 TB.
2. Bits are used for transfer speed (Mbps); bytes for storage size.

**Rules.** Each step up multiplies by 2¹⁰ = 1024.

**Worked example.** *Q: Convert 3 GB to KB.* A: 3 × 1024 × 1024 = 3,145,728 KB.

**Common errors.** Using 1000 instead of 1024; confusing b (bit) with B (byte).

> **🧠 Mnemonic — storage ladder**
> **B-K-M-G-T-P**
> Byte, Kilo, Mega, Giga, Tera, Peta (each ×1024)
> *Why it sticks:* "Big Kids Make Great Tasty Pizza."

### 1.5 Input and output devices

**Definition.** **Input devices** feed data into a computer; **output devices** present processed information.

**Key facts**
1. Input: keyboard, mouse, scanner, microphone, webcam, barcode and QR reader, touch screen, OMR, OCR, MICR, joystick, biometric scanner.
2. Output: monitor, printer (inkjet, laser, dot-matrix), plotter, speaker, projector.
3. Printer types: impact (dot-matrix) and non-impact (inkjet, laser).
4. Touch screen and some devices are both input and output.

**Rules.** Classify by direction of data: into the computer or out of it.

**Worked example.** *Q: Is a microphone input or output?* A: Input.

**Common errors.** Calling a speaker an input device.

> **🧠 Mnemonic — special readers**
> **O-O-M**
> OMR — marks (exam sheets)
> OCR — characters (printed text)
> MICR — magnetic ink (bank cheques)
> *Why it sticks:* "Oh, Our Money."

### 1.6 Number systems: binary, octal, decimal, hexadecimal and conversions

**Definition.** A **number system** represents numbers using a base (radix): binary 2, octal 8, decimal 10, hexadecimal 16.

**Key facts**
1. Binary digits: 0, 1; octal: 0–7; decimal: 0–9; hexadecimal: 0–9 and A–F (A = 10 … F = 15).
2. Decimal to binary: divide repeatedly by 2 and read remainders upward.
3. Binary to decimal: sum of digit × 2^position.
4. Binary to octal: group in 3 bits; binary to hexadecimal: group in 4 bits.

**Rules.** Positional value = digit × base^position (starting at 0 on the right).

**Worked example.** *Convert 45 (decimal) to binary.* 45 ÷ 2 = 22 r 1; 22 ÷ 2 = 11 r 0; 11 ÷ 2 = 5 r 1; 5 ÷ 2 = 2 r 1; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1. Read upward: 101101. Check: 32 + 8 + 4 + 1 = 45. Group in fours (0010 1101) = 2D in hexadecimal.

**Common errors.** Reading remainders downwards; forgetting to pad groups with zeros.

> **🧠 Mnemonic — bases**
> **"Bi 2, Octo 8, Deci 10, Hexa 16"**
> *Why it sticks:* prefix meanings (bi = two, octo = eight, deca = ten, hexa = six plus ten).

---

## Unit 2 — Software and Operating Systems

### 2.1 System and application software

**Definition.** **System software** manages hardware and provides a platform (operating system, language translators, utilities, drivers); **application software** performs user tasks (word processor, browser, games).

**Key facts**
1. Translators: compiler (whole program), interpreter (line by line), assembler (assembly to machine code).
2. Application software may be general-purpose or specific/custom-built (e.g. payroll).
3. Firmware is permanent software in ROM.

**Rules.** Hardware needs system software before application software can run.

**Worked example.** *Q: Is Linux system or application software?* A: System software (an operating system).

**Common errors.** Calling a web browser system software.

> **🧠 Mnemonic — translators**
> **C-I-A**
> C — Compiler (all at once)
> I — Interpreter (one line at a time)
> A — Assembler (assembly code)
> *Why it sticks:* the famous agency acronym.

### 2.2 Operating system: functions and types

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides services to programs and users.

**Key facts**
1. Functions: process management, memory management, file management, device management, security, user interface.
2. Types: batch, multiprogramming, time-sharing, multitasking, real-time, multi-user, distributed, embedded, mobile.
3. Examples: Windows, Linux, macOS, Android, iOS, BOSS (Indian Linux).

**Rules.** The OS sits between the user/applications and the hardware.

**Worked example.** *Q: Which OS type must respond in a fixed deadline?* A: Real-time.

**Common errors.** Confusing multitasking with multiprocessing.

> **🧠 Mnemonic — functions of OS**
> **P-M-F-D-S**
> P — Process
> M — Memory
> F — File
> D — Device
> S — Security
> *Why it sticks:* "Please Manage Files, Devices, Security."

### 2.3 File and folder management

**Definition.** **File management** is organising, naming, storing, copying, moving and deleting files in folders (directories).

**Key facts**
1. A file name has a base name and extension (.docx, .xlsx, .pptx, .txt, .jpg, .pdf).
2. Operations: create, open, rename, copy, cut/move, delete, search, compress.
3. Paths can be absolute (C:\Users\Asha\file.txt) or relative.
4. Deleted files go to the Recycle Bin until it is emptied.

**Rules.** Keep a clear folder hierarchy and meaningful names; back up important files.

**Worked example.** *Q: What does the extension .xlsx indicate?* A: A spreadsheet file.

**Common errors.** Changing an extension and expecting the file type to change.

### 2.4 GUI vs CLI

**Definition.** A **GUI** (graphical user interface) uses windows, icons, menus and pointer; a **CLI** (command-line interface) uses typed text commands.

**Key facts**
1. GUI: easy for beginners, uses more resources (Windows, Android).
2. CLI: fast and powerful for experts, scriptable, light on resources (DOS, Linux terminal).
3. Examples of commands: `dir`, `cd`, `copy`, `del` (Windows) and `ls`, `cp`, `rm` (Linux).

**Rules.** Choose GUI for ease, CLI for automation and control.

**Worked example.** *Q: Which Linux command lists files?* A: `ls`.

**Common errors.** Believing CLI is obsolete.

> **🧠 Mnemonic — GUI vs CLI**
> **WIMP vs Type**
> WIMP — Windows, Icons, Menus, Pointer (GUI)
> Type — typed commands (CLI)
> *Why it sticks:* WIMP is a standard acronym for GUI elements.

### 2.5 Utilities

**Definition.** **Utility software** performs maintenance and support tasks for the computer.

**Key facts**
1. Examples: antivirus, disk cleanup, disk defragmenter, backup, file compression (ZIP), disk formatter, task manager.
2. Defragmentation is not needed for SSDs.

**Rules.** Run antivirus scans and keep definitions updated.

**Worked example.** *Q: Which utility reduces file size for sending?* A: A compression utility (zip).

**Common errors.** Defragmenting an SSD.

### 2.6 Open source and licensing

**Definition.** **Open-source software** has source code available for anyone to view, modify and share; **proprietary** software restricts these rights.

**Key facts**
1. Examples: Linux, LibreOffice, Firefox, Apache, Python, GIMP.
2. Licence types: proprietary, freeware, shareware, open-source (GPL, MIT, Apache), public domain.
3. Open source is not always free of charge, but usually is.
4. Piracy is the illegal copying or use of licensed software.

**Rules.** Always follow the terms of the licence.

**Worked example.** *Q: Name two open-source office tools.* A: LibreOffice and OpenOffice.

**Common errors.** Calling freeware "open source" (source may be closed).

> **🧠 Mnemonic — four freedoms (FSF)**
> **U-S-D-M**
> U — Use
> S — Study
> D — Distribute
> M — Modify
> *Why it sticks:* "Users Should Do Modifications."

### 2.7 Installation and troubleshooting basics

**Definition.** **Installation** puts software on a computer; **troubleshooting** is the systematic finding and fixing of faults.

**Key facts**
1. Installation steps: check system requirements, download from a trusted source, run the installer, accept the licence, choose location, finish and restart if asked.
2. Troubleshooting steps: identify the problem, restart, check connections, update drivers, scan for malware, uninstall recently added software, restore or reinstall.
3. Safe mode and system restore help fix serious faults.

**Rules.** Change one thing at a time and note the result.

**Worked example.** *Q: A printer will not print. First checks?* A: Power, cable/connection, paper and ink, then the driver and queue.

**Common errors.** Installing software from unknown sources.

---

## Unit 3 — Office Applications

### 3.1 Word processing: formatting, tables, mail merge, templates

**Definition.** A **word processor** (MS Word, LibreOffice Writer) creates, edits, formats and prints text documents.

**Key facts**
1. Formatting: font, size, bold/italic/underline, alignment, line spacing, bullets, borders, headers and footers, page numbers.
2. **Tables:** rows and columns; insert, merge and split cells.
3. **Mail merge:** combines a main document (letter) with a data source (names and addresses) to make personalised copies.
4. **Templates:** pre-designed documents (resume, letter) reused for consistent style.
5. Useful shortcuts: Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+Z undo, Ctrl+B bold, Ctrl+S save.

**Rules.** Mail merge needs two parts: main document and data source, joined by merge fields.

**Worked example.** *Q: Steps of mail merge.* A: Create the main letter; select/create the recipient list; insert merge fields; preview; finish and merge.

**Common errors.** Mistyping field names; mixing up cut and copy.

> **🧠 Mnemonic — mail merge parts**
> **M-D-F**
> M — Main document
> D — Data source
> F — Fields
> *Why it sticks:* "Merge Does Fine."

### 3.2 Spreadsheets: formulas, functions, absolute and relative referencing, sorting, filtering, charts

**Definition.** A **spreadsheet** (MS Excel, LibreOffice Calc) is a grid of rows and columns for calculation and data analysis; a **cell** is the intersection (e.g. B3).

**Key facts**
1. A formula starts with `=` (e.g. `=A1+B1`).
2. Functions: SUM, AVERAGE, MAX, MIN, COUNT, IF, ROUND, VLOOKUP.
3. **Relative reference** (A1) changes when copied; **absolute reference** ($A$1) does not; **mixed** ($A1 or A$1).
4. **Sorting** orders data ascending/descending; **filtering** displays rows meeting a condition.
5. **Charts:** column, bar, line, pie, scatter.

**Rules.** Press F4 to toggle absolute references; the order of operations is BODMAS.

**Worked example.** *Cell C2 holds `=A2*$B$1` and is copied to C3.* It becomes `=A3*$B$1` because A is relative and $B$1 is fixed.

**Common errors.** Forgetting `=`; using relative references for a constant such as tax rate.

> **🧠 Mnemonic — reference types**
> **"Dollar = Dock"**
> $ anchors (docks) the column or row so it cannot drift when copied.
> *Why it sticks:* a dollar sign "locks" the reference.

### 3.3 Presentation software: slides, transitions, animation

**Definition.** **Presentation software** (PowerPoint, Impress) builds slide shows combining text, images, audio and video.

**Key facts**
1. **Slide** is a single page; layouts include title, content, two-content, blank.
2. **Transition** is the effect between slides; **animation** is the effect on objects within a slide.
3. Views: normal, slide sorter, notes, reading, slide show (F5).
4. Good practice: few words per slide, readable font, consistent theme.

**Rules.** Use transitions and animations sparingly.

**Worked example.** *Q: Which key starts a slide show?* A: F5.

**Common errors.** Mixing up transition and animation.

---

## Unit 4 — Databases

### 4.1 Concept of a database and a DBMS

**Definition.** A **database** is an organised collection of related data; a **DBMS** (database management system) is software to create, store, retrieve and manage it.

**Key facts**
1. Examples of DBMS: MySQL, Oracle, MS Access, PostgreSQL, SQLite.
2. Advantages: reduced redundancy, data consistency, sharing, security, integrity, easy retrieval.
3. File systems (separate files) suffer duplication and inconsistency.

**Rules.** The DBMS sits between the users and the stored data.

**Worked example.** *Q: Give two advantages of a DBMS.* A: Less redundancy; better security.

**Common errors.** Saying database and DBMS are the same.

### 4.2 Tables, records, fields, primary key

**Definition.** A **table** (relation) stores data in rows and columns; a **record** (row, tuple) is one entry; a **field** (column, attribute) is one data item; a **primary key** is a field (or set) that uniquely identifies each record.

**Key facts**
1. A primary key cannot be NULL nor duplicated.
2. Example: STUDENT(RollNo, Name, Class) with RollNo as primary key.
3. **Foreign key** links to the primary key of another table.
4. Data types: integer, decimal, text/varchar, date.

**Rules.** Each table should have one primary key.

**Worked example.** *Q: In STUDENT(RollNo, Name, Class), which is the best primary key?* A: RollNo, as names can repeat.

**Common errors.** Choosing Name as the primary key.

> **🧠 Mnemonic — table vocabulary**
> **"Row = Record, Column = Field"**
> Rows run across (record/tuple); columns stand like pillars (field/attribute).
> *Why it sticks:* a row of seats is one record.

### 4.3 Creating and querying a simple database

**Definition.** **Querying** means retrieving data that meets given conditions from the database.

**Key facts**
1. Steps: design the table, define fields and types, set the primary key, enter data, run queries, build forms and reports.
2. In MS Access: Table, Query, Form and Report are the main objects.
3. Filtering: Name = "Asha" or Marks > 60.

**Rules.** Define data types before entering data.

**Worked example.** *Q: Find students with marks over 60.* A: Query on Marks with criterion `>60`.

**Common errors.** Entering text into a numeric field.

### 4.4 Introduction to SQL: SELECT, INSERT, UPDATE, DELETE

**Definition.** **SQL** (Structured Query Language) is the standard language for relational databases.

**Key facts**
1. `SELECT name FROM student WHERE marks > 60;` retrieves.
2. `INSERT INTO student VALUES (1, 'Asha', 11);` adds a record.
3. `UPDATE student SET marks = 75 WHERE roll = 1;` modifies.
4. `DELETE FROM student WHERE roll = 1;` removes.
5. `SELECT *` means all columns. `ORDER BY` sorts; `AND`, `OR` combine conditions.

**Rules.** Always use WHERE with UPDATE and DELETE, else all rows change.

**Worked example.** *Q: Display names and marks of students with marks ≥ 40, sorted by marks.* A: `SELECT name, marks FROM student WHERE marks >= 40 ORDER BY marks;`

**Common errors.** Forgetting WHERE in DELETE; omitting the semicolon.

> **🧠 Mnemonic — CRUD in SQL**
> **S-I-U-D**
> S — SELECT (Read)
> I — INSERT (Create)
> U — UPDATE
> D — DELETE
> *Why it sticks:* "Sure, I Update Data."

---

## Unit 5 — Programming Fundamentals

### 5.1 Algorithm and flowchart

**Definition.** An **algorithm** is a finite, ordered set of unambiguous steps to solve a problem; a **flowchart** is its graphical representation.

**Key facts**
1. Properties: finiteness, definiteness, input, output, effectiveness.
2. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrow (flow), circle (connector).
3. Pseudocode is a plain-English way of writing algorithms.

**Rules.** A flowchart has one start and at least one stop; diamonds have two exits (Yes/No).

**Worked example.** *Algorithm to find the larger of two numbers.* 1. Start. 2. Read A, B. 3. If A > B print A, else print B. 4. Stop.

**Common errors.** Missing the stop symbol; ambiguous steps.

> **🧠 Mnemonic — flowchart symbols**
> **O-P-R-D**
> O — Oval (start/stop)
> P — Parallelogram (I/O)
> R — Rectangle (process)
> D — Diamond (decision)
> *Why it sticks:* "Old Pens Rarely Die."

### 5.2 Problem-solving approach

**Definition.** The **problem-solving approach** is the systematic path from understanding a problem to a working solution.

**Key facts**
1. Steps: define the problem, analyse, design algorithm/flowchart, code, test and debug, document and maintain.
2. Break a big problem into smaller parts (decomposition).
3. Errors: syntax, logical, run-time.

**Rules.** Test with sample data, including boundary cases.

**Worked example.** *Q: A program prints 2 + 3 as 6. Which error?* A: Logical error.

**Common errors.** Coding before analysing the problem.

> **🧠 Mnemonic — steps**
> **D-A-D-C-T-D**
> D — Define, A — Analyse, D — Design, C — Code, T — Test, D — Document
> *Why it sticks:* "Dogs Always Dig, Cats Trot Daily."

### 5.3 Variables, data types, operators

**Definition.** A **variable** is a named memory location holding a value; a **data type** says what kind of value; an **operator** acts on operands.

**Key facts**
1. Data types: integer (whole), float (decimal), character, string, boolean.
2. Arithmetic: + − * / % (remainder); relational: < > <= >= == !=; logical: AND, OR, NOT; assignment: =.
3. Variable names: letters, digits, underscore; no spaces; cannot start with a digit.

**Rules.** Operator precedence: brackets, then * / %, then + −.

**Worked example.** *Evaluate 7 + 3 * 2 % 4.* 3 * 2 = 6; 6 % 4 = 2; 7 + 2 = 9.

**Common errors.** Using = for comparison instead of ==.

### 5.4 Input and output

**Definition.** **Input** reads data into variables; **output** displays results.

**Key facts**
1. Pseudocode: READ, PRINT. C: `scanf`, `printf`. Python: `input()`, `print()`.
2. Input read from a keyboard in Python is a string and may need conversion with `int()`.

**Rules.** Prompt the user clearly before reading.

**Worked example.** `a = int(input("Enter a: "))` followed by `print(a * 2)` doubles the number.

**Common errors.** Forgetting type conversion.

### 5.5 Control structures: sequence, selection (if, switch), iteration (for, while)

**Definition.** **Control structures** decide the order in which statements execute.

**Key facts**
1. **Sequence** — statements run one after another.
2. **Selection** — `if`, `if-else`, `switch/case` choose a path based on a condition.
3. **Iteration** — `for` (known count), `while` (condition-based) repeat statements.
4. Every loop needs initialisation, condition and update.

**Rules.** Avoid infinite loops by ensuring the condition eventually becomes false.

**Worked example.** *Sum of first 5 natural numbers.* sum = 0; for i = 1 to 5: sum = sum + i. Trace: 1, 3, 6, 10, 15; the answer is 15.

**Common errors.** Off-by-one errors; missing loop update.

> **🧠 Mnemonic — three structures**
> **S-S-I**
> S — Sequence
> S — Selection
> I — Iteration
> *Why it sticks:* "Steps, Splits, Spins": go on, choose, repeat.

### 5.6 Arrays

**Definition.** An **array** is a collection of elements of the same type stored in contiguous locations, accessed by index.

**Key facts**
1. Indexing starts at 0: `a[0]` is the first element.
2. Size n has indices 0 to n − 1.
3. One-dimensional (list) and two-dimensional (table).

**Rules.** Never use an index outside 0 to n − 1.

**Worked example.** *a = [4, 9, 2]; find a[1] and the sum.* a[1] = 9; sum = 4 + 9 + 2 = 15.

**Common errors.** Starting the index at 1.

### 5.7 Functions in outline

**Definition.** A **function** is a named block of code that performs a task and may return a value.

**Key facts**
1. Advantages: reuse, modularity, easier debugging.
2. Parts: name, parameters, body, return value.
3. Built-in (e.g. `print`, `sqrt`) and user-defined.

**Rules.** Call a function by name with arguments.

**Worked example.** `def square(x): return x * x` — `square(5)` returns 25.

**Common errors.** Forgetting to return a value.

---

## Unit 6 — Internet and Web

### 6.1 Network types: LAN, MAN, WAN

**Definition.** A **computer network** connects computers to share data and resources. Types depend on area covered.

**Key facts**
1. **LAN** — local area network (room, building, campus); fast; owned privately.
2. **MAN** — metropolitan area network (city).
3. **WAN** — wide area network (country or world); the Internet is the largest WAN.
4. Topologies: bus, star, ring, mesh, tree. Devices: hub, switch, router, modem.

**Rules.** Size order: LAN < MAN < WAN.

**Worked example.** *Q: Which network spans a school campus?* A: LAN.

**Common errors.** Calling the Internet a LAN.

> **🧠 Mnemonic — network sizes**
> **L-M-W**
> L — Local, M — Metropolitan, W — Wide
> *Why it sticks:* "Little, Medium, Wide."

### 6.2 Internet, WWW, protocols (HTTP, FTP, TCP/IP)

**Definition.** The **Internet** is a global network of networks; the **World Wide Web (WWW)** is a service on it that links web pages through hyperlinks; a **protocol** is a set of rules for communication.

**Key facts**
1. The WWW was invented by Tim Berners-Lee (1989).
2. **HTTP/HTTPS** — transfers web pages (S = secure). **FTP** — file transfer. **TCP/IP** — the basic suite: TCP splits data into packets and IP addresses and routes them. **SMTP, POP3, IMAP** — email.
3. IP address identifies a device; **DNS** converts domain names to IP addresses; a **URL** is the address of a web resource.

**Rules.** The Internet is the hardware network; the web is just one service on it.

**Worked example.** *Q: Which protocol uploads files to a server?* A: FTP.

**Common errors.** Using "Internet" and "WWW" as synonyms.

> **🧠 Mnemonic — protocols**
> **H-F-T-S**
> H — HTTP (web)
> F — FTP (files)
> T — TCP/IP (transport/addressing)
> S — SMTP (send mail)
> *Why it sticks:* "Hot French Toast Slices."

### 6.3 Browsers, search engines and email

**Definition.** A **browser** (Chrome, Firefox, Edge, Safari) displays web pages; a **search engine** (Google, Bing) finds pages by keywords; **email** is electronic mail.

**Key facts**
1. Email address = username@domain. Fields: To, Cc, Bcc, Subject, Attachment.
2. Cc sends a visible copy; Bcc sends a hidden copy.
3. Search tips: use quotes for exact phrases, minus to exclude words.

**Rules.** Keep email professional; avoid opening unknown attachments.

**Worked example.** *Q: Identify the domain in asha@gmail.com.* A: gmail.com.

**Common errors.** Confusing a browser with a search engine.

### 6.4 Introduction to HTML: basic tags, structure of a web page

**Definition.** **HTML** (HyperText Markup Language) describes the structure of a web page using tags.

**Key facts**
1. Structure: `<html>`, `<head>` (with `<title>`), `<body>`.
2. Tags: headings `<h1>`–`<h6>`, paragraph `<p>`, line break `<br>`, bold `<b>`, italic `<i>`, link `<a href="...">`, image `<img src="...">`, lists `<ul>`, `<ol>`, `<li>`, table `<table>`, `<tr>`, `<td>`.
3. Most tags have an opening and a closing tag; `<br>` and `<img>` are empty tags.

**Rules.** Save the file with .html and open it in a browser.

**Worked example.**
`<html><head><title>My Page</title></head><body><h1>Hello</h1><p>Welcome</p></body></html>` shows a heading "Hello" and a paragraph "Welcome", and the tab title "My Page".

**Common errors.** Forgetting closing tags; putting visible content in `<head>`.

> **🧠 Mnemonic — page structure**
> **"HTML = Head + Body"**
> Head holds the title and settings; Body holds what you see.
> *Why it sticks:* like a person, brains in the head, features in the body.

### 6.5 Cloud services

**Definition.** **Cloud computing** delivers computing services (storage, software, servers) over the Internet on demand.

**Key facts**
1. Models: IaaS, PaaS, SaaS. Deployment: public, private, hybrid.
2. Examples: Google Drive, OneDrive, Google Docs, Dropbox.
3. Benefits: access anywhere, pay-per-use, easy sharing, backup. Risks: Internet dependence, privacy.

**Rules.** Protect cloud accounts with strong passwords and two-step verification.

**Worked example.** *Q: Is Google Docs IaaS, PaaS or SaaS?* A: SaaS.

**Common errors.** Believing cloud data is automatically secure.

> **🧠 Mnemonic — service models**
> **I-P-S**
> I — Infrastructure (servers)
> P — Platform (build apps)
> S — Software (use apps)
> *Why it sticks:* "I Pay for Services": from raw machine to finished app.

---

## Unit 7 — IT Applications and Cyber Safety

### 7.1 E-governance and Digital India services

**Definition.** **E-governance** is the use of ICT by government to deliver services and information to citizens, businesses and departments; **Digital India** (launched 2015) is the national programme to make services digitally available.

**Key facts**
1. Examples: Aadhaar, DigiLocker, UMANG, e-Courts, GST portal, income-tax e-filing, passport seva, IRCTC, CoWIN.
2. Models: G2C (government to citizen), G2B, G2G.
3. Benefits: transparency, speed, lower cost, wider reach.
4. Gujarat examples include the e-Gram and SWAGAT (grievance) initiatives.

> ⚠️ Unverified — details of Gujarat-specific initiatives should be checked against the textbook.

**Rules.** Use only official portals for government services.

**Worked example.** *Q: Which platform stores documents digitally?* A: DigiLocker.

**Common errors.** Believing e-governance only means a website.

### 7.2 E-commerce

**Definition.** **E-commerce** is buying and selling of goods and services over the Internet.

**Key facts**
1. Models: B2B, B2C, C2C, B2G.
2. Examples: Amazon, Flipkart, Meesho, ONDC.
3. Advantages: convenience, wide choice, 24x7. Risks: fraud, delivery issues, privacy.

**Rules.** Buy from trusted sites using secure (https) pages.

**Worked example.** *Q: OLX is which model?* A: C2C.

**Common errors.** Mixing B2B with B2C.

> **🧠 Mnemonic — e-commerce models**
> **B2B, B2C, C2C**
> Business-to-Business, Business-to-Consumer, Consumer-to-Consumer
> *Why it sticks:* the middle "2" reads as "to".

### 7.3 Digital payments: UPI, net banking

**Definition.** **Digital payments** transfer money electronically without cash.

**Key facts**
1. **UPI** (Unified Payments Interface, by NPCI) — instant transfer via a virtual payment address (VPA) and a UPI PIN.
2. **Net banking** — bank services through a website with login credentials.
3. Others: debit/credit cards, mobile wallets, BHIM, NEFT, RTGS, IMPS.
4. Safety: never share PIN/OTP, verify the payee before paying.

**Rules.** A PIN is needed to send money, not to receive it.

**Worked example.** *Q: Who owns UPI?* A: NPCI.

**Common errors.** Entering the PIN to "receive" money on a scam request.

### 7.4 Cyber security: passwords, malware, phishing

**Definition.** **Cyber security** protects systems, networks and data from attack.

**Key facts**
1. **Strong password:** 12+ characters, mix of upper/lower case, digits and symbols; unique per account; use two-factor authentication.
2. **Malware:** virus, worm, trojan, ransomware, spyware, adware.
3. **Phishing:** fake emails/messages/sites that trick users into revealing information. Related: vishing (voice), smishing (SMS).
4. Protection: updates, antivirus, firewall, backups, cautious clicking.

**Rules.** Never open suspicious links or attachments.

**Worked example.** *Q: A message asks for your OTP "to claim a prize". What is it?* A: Phishing; do not respond.

**Common errors.** Reusing one password; trusting the sender name.

> **🧠 Mnemonic — malware types**
> **V-W-T-R-S**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> *Why it sticks:* "Very Wicked Tricks Rob Society."

### 7.5 Cyber ethics and cyber law in outline

**Definition.** **Cyber ethics** is responsible and lawful behaviour online; **cyber law** is the legal framework for cyberspace. In India it is chiefly the **Information Technology Act, 2000**.

**Key facts**
1. Cyber crimes: hacking, identity theft, cyberstalking, cyberbullying, online fraud, piracy, spreading obscene material.
2. The IT Act, 2000 recognises electronic records and digital signatures and prescribes penalties (as amended in 2008).
3. Ethics: respect copyright, cite sources, no plagiarism, be polite (netiquette), report abuse.
4. National cyber-crime helpline: 1930; portal: cybercrime.gov.in.

**Rules.** Illegal online acts carry the same responsibility as offline ones.

**Worked example.** *Q: Name the main Indian law on cyber crime.* A: The Information Technology Act, 2000.

**Common errors.** Assuming that online anonymity gives immunity.

### 7.6 Digital footprint and privacy

**Definition.** A **digital footprint** is the trail of data a person leaves online; **privacy** is the right to control personal information.

**Key facts**
1. Active footprint: posts, comments, uploads. Passive: cookies, location, browsing history.
2. Employers and others may view public footprints; it is hard to delete.
3. Protect privacy: set private profiles, limit sharing, review app permissions, use incognito for sensitive searches (it only hides local history).

**Rules.** Think before you post; it can be permanent.

**Worked example.** *Q: Is your browsing history a passive footprint?* A: Yes, it is collected without active posting.

**Common errors.** Believing deleted posts vanish entirely.

> **🧠 Mnemonic — safe online habits**
> **T-L-P-U**
> T — Think before posting
> L — Limit sharing
> P — Private settings
> U — Update software
> *Why it sticks:* "Think Like a Private User."

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | technology by generation | V-T-I-M-A | V — Vacuum tube (1st); T — Transistor (2nd); I — IC (3rd); M — Microprocessor (4th); A — AI (5th) |
| 2 | IPO cycle | I-P-S-O | I — Input; P — Process; S — Store; O — Output |
| 3 | memory speed ladder | R-C-R-S-H-O | R — Registers; C — Cache; R — RAM; S — SSD; H — HDD; O — Optical |
| 4 | storage ladder | B-K-M-G-T-P | Byte, Kilo, Mega, Giga, Tera, Peta (each ×1024) |
| 5 | special readers | O-O-M | OMR — marks (exam sheets); OCR — characters (printed text); MICR — magnetic ink (bank cheques) |
| 6 | bases | "Bi 2, Octo 8, Deci 10, Hexa 16" |  |
| 7 | translators | C-I-A | C — Compiler (all at once); I — Interpreter (one line at a time); A — Assembler (assembly code) |
| 8 | functions of OS | P-M-F-D-S | P — Process; M — Memory; F — File; D — Device; S — Security |
| 9 | GUI vs CLI | WIMP vs Type | WIMP — Windows, Icons, Menus, Pointer (GUI); Type — typed commands (CLI) |
| 10 | four freedoms (FSF) | U-S-D-M | U — Use; S — Study; D — Distribute; M — Modify |
| 11 | mail merge parts | M-D-F | M — Main document; D — Data source; F — Fields |
| 12 | reference types | "Dollar = Dock" | $ anchors (docks) the column or row so it cannot drift when copied. |
| 13 | table vocabulary | "Row = Record, Column = Field" | Rows run across (record/tuple); columns stand like pillars (field/attribute). |
| 14 | CRUD in SQL | S-I-U-D | S — SELECT (Read); I — INSERT (Create); U — UPDATE; D — DELETE |
| 15 | flowchart symbols | O-P-R-D | O — Oval (start/stop); P — Parallelogram (I/O); R — Rectangle (process); D — Diamond (decision) |
| 16 | steps | D-A-D-C-T-D | D — Define, A — Analyse, D — Design, C — Code, T — Test, D — Document |
| 17 | three structures | S-S-I | S — Sequence; S — Selection; I — Iteration |
| 18 | network sizes | L-M-W | L — Local, M — Metropolitan, W — Wide |
| 19 | protocols | H-F-T-S | H — HTTP (web); F — FTP (files); T — TCP/IP (transport/addressing); S — SMTP (send mail) |
| 20 | page structure | "HTML = Head + Body" | Head holds the title and settings; Body holds what you see. |
| 21 | service models | I-P-S | I — Infrastructure (servers); P — Platform (build apps); S — Software (use apps) |
| 22 | e-commerce models | B2B, B2C, C2C | Business-to-Business, Business-to-Consumer, Consumer-to-Consumer |
| 23 | malware types | V-W-T-R-S | V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware |
| 24 | safe online habits | T-L-P-U | T — Think before posting; L — Limit sharing; P — Private settings; U — Update software |

---

## Sources
- Computer Studies, GSSTB Standard 11 (prescribed textbook; not directly consulted, content follows standard school computer-science curricula such as NCERT/CBSE Class 11 Computer Science and Informatics Practices).
- Information Technology Act, 2000 (India).
- Parent syllabus: `../GJ_Class-11_Vocational.md` §3.2.
