---
notes_for: school|RJ|Class-11|Vocational
board: RBSE / BSER (Board of Secondary Education Rajasthan, Ajmer); implemented by RCSE under Samagra Shiksha
level: Class 11 (Senior Secondary, Vocational, NSQF Level 3)
subject: IT / ITES (Vocational trade, Part B)
textbook: PSSCIVE Bhopal / IT-ITeS Sector Skill Council (NASSCOM) Class XI student textbook (reconstructed unit list)
session: 2026-27
units_covered: 7
mnemonic_count: 17
last_written: 2026-10-14
---

# Rajasthan (RBSE) Class 11 Vocational — IT / ITES (Part B): Complete Study Notes
*Based on the syllabus in `../RJ_Class-11_Vocational.md` §3.2 (Illustrative Part B, IT / ITES row) · Part A (Employability Skills, including an ICT module) is in `Employability-Skills_Notes.md`*

> ⚠️ Unverified — Part B unit list is the standard PSSCIVE/SSC reconstruction, not a confirmed RBSE transcription.

## How to use these notes
The seven Part B units are `##` sections, each divided into `###` sub-topics. Each sub-topic gives a definition, key facts, rules or procedure, a worked example, common errors and a mnemonic where there is a list or sequence. Software examples (MS Office, LibreOffice, Chrome) stand in for any equivalent product. No Qualification Pack code is quoted because none was confirmed. All mnemonics are in the master table at the end.

---

## Unit 1 — Computer Hardware and Operating System Fundamentals

### 1.1 Computer system, generations and types

**Definition.** A **computer system** is hardware (physical parts), software (programs) and the user (people) working together to process data into information.

**Key facts**
1. **Data** is raw facts; **information** is processed, meaningful data.
2. Characteristics: speed, accuracy, diligence, versatility, storage, but no intelligence of its own (it follows instructions).
3. Generations by technology: first (vacuum tubes), second (transistors), third (integrated circuits), fourth (microprocessors), fifth (artificial intelligence and advanced parallel processing, under development).
4. Types by size: supercomputer, mainframe, minicomputer, microcomputer (desktop, laptop, tablet, smartphone). Embedded computers sit inside machines (washing machine, car).
5. A **server** provides services to other computers (clients) on a network.
6. Functional blocks: input unit → CPU (ALU, control unit, registers) → output unit, with memory/storage.

**Worked example.** A railway reservation system: input (the form), processing (availability check), output (ticket), storage (database). Classify: a server-based, multi-user system.

**Common errors**
- Treating "data" and "information" as the same.
- Saying the computer "thinks"; it executes stored instructions.

> **🧠 Mnemonic — Computer generations (technology)**
> **"Very Tiny Items Make Apps"**
> V — Vacuum tubes
> T — Transistors
> I — Integrated circuits
> M — Microprocessors
> A — Artificial intelligence
> *Why it sticks:* the five words follow generation 1 to 5.

### 1.2 Hardware: processor, memory and storage

**Definition.** **Hardware** includes all physical, touchable components of a computer system.

**Key facts**
1. **CPU/processor**: speed in GHz, cores (dual, quad), cache memory. **Motherboard** holds the CPU, RAM, chipset and expansion slots.
2. **Primary memory**: RAM (volatile, read/write), ROM (non-volatile, stores boot firmware), cache.
3. **Secondary storage**: HDD (magnetic), SSD (flash, faster), optical (CD/DVD), USB flash drive, memory card, cloud storage.
4. Units: 8 bits = 1 byte; 1 KB = 1,024 bytes; 1 MB = 1,024 KB; 1 GB = 1,024 MB; 1 TB = 1,024 GB.
5. **I/O ports**: USB, HDMI, VGA, audio jack, Ethernet (RJ-45), power. Wireless: Wi-Fi, Bluetooth.
6. **Power supply (SMPS)** converts AC mains to low-voltage DC; a **UPS** gives backup during power cuts; a surge protector guards against voltage spikes.
7. Peripherals: input (keyboard, mouse, scanner, mic, webcam, touchscreen, barcode reader, biometric reader), output (monitor, printer, speaker, projector), both (touchscreen, modem).
8. Printers: inkjet, laser, dot-matrix.

**Worked example.** 500 GB drive filled with 4 MB photos: 500 × 1,024 ÷ 4 = 1,28,000 photos (approx).

**Common errors**
- Calling the cabinet "the CPU".
- Believing more storage speeds up the computer; RAM and processor affect speed.

> **🧠 Mnemonic — Input vs output devices**
> **"Keys Mouse Scan Mic" (IN) / "Monitor Print Speak" (OUT)**
> K — Keyboard (in)
> M — Mouse (in)
> S — Scanner (in)
> M — Mic (in); then Monitor, Printer, Speaker are output
> *Why it sticks:* inputs "go into" the computer, outputs "come out" of it.

### 1.3 Number systems and logic gates

**Definition.** A **number system** represents numbers using a set of digits with a base; computers use **binary (base 2)** because their circuits have two states.

**Key facts**
1. Decimal (base 10: 0-9), binary (base 2: 0,1), octal (base 8: 0-7), hexadecimal (base 16: 0-9 and A-F, where A = 10 ... F = 15).
2. Decimal to binary: divide repeatedly by 2 and read the remainders bottom to top. Binary to decimal: sum of digit × 2^position.
3. Character codes: **ASCII** (7 bits, 128 characters; 'A' = 65, 'a' = 97, '0' = 48) and **Unicode** (supports Hindi and other scripts).
4. Logic gates: **AND** (output 1 only if both inputs 1), **OR** (1 if any input 1), **NOT** (inverts), **NAND**, **NOR**, **XOR** (1 if inputs differ).
5. 1 byte stores a value from 0 to 255 (8 bits).

**Worked example.** Convert 13 to binary: 13 ÷ 2 = 6 r1; 6 ÷ 2 = 3 r0; 3 ÷ 2 = 1 r1; 1 ÷ 2 = 0 r1. Reading upward: 1101. Check: 8 + 4 + 0 + 1 = 13.

**Common errors**
- Reading remainders in the wrong direction.
- Confusing OR with XOR for inputs 1 and 1 (OR gives 1; XOR gives 0).

> **🧠 Mnemonic — Gate behaviour**
> **"AND = both, OR = any, NOT = flip"**
> A — AND needs both inputs 1
> O — OR needs any input 1
> N — NOT flips the input
> *Why it sticks:* three short phrases define the basic gates.

### 1.4 Operating system and system maintenance

**Definition.** An **operating system (OS)** manages hardware and software and gives the user an interface; **system maintenance** keeps the machine fit and secure.

**Key facts**
1. OS types: single-user, multi-user, multitasking, real-time, mobile. Examples: Windows, Linux (free and open source), macOS, Android.
2. File management: **file**, **folder/directory**, **path** (C:\Users\Name\Documents\file.docx), extensions, copy/move/delete, search.
3. Control Panel/Settings: add or remove programs, display, user accounts, date/time, network, printer setup.
4. **Booting**: switching on → POST (power-on self test) → BIOS/UEFI loads the boot loader → OS loads. A cold boot starts from power-off; a warm boot is a restart.
5. Utilities: disk cleanup, defragmentation (HDD), antivirus, backup and restore, task manager (ends frozen programs), device drivers (software that lets the OS work with hardware).
6. Installing software: from trusted sources, check licence; types: proprietary, freeware, shareware, open source. Pirated software is illegal.
7. Troubleshooting steps: identify the problem → check connections/power → restart → check recent changes → update drivers → scan for malware → seek help.
8. Care: dust cleaning, ventilation, proper shutdown, UPS, regular backup.

**Worked scenario.** The computer shows no display. Check power cable and monitor input → reseat RAM if beeps occur → test with another cable. Often the fault is a loose cable.

**Common errors**
- Switching off by the power button while the system is running.
- Installing cracked software, which brings malware.

> **🧠 Mnemonic — Troubleshooting steps**
> **"PRCSD"**
> P — Power check
> R — Restart
> C — Cables and connections
> S — Scan for malware
> D — Drivers/updates
> *Why it sticks:* try the simple things first.

---

## Unit 2 — Word Processing and Spreadsheet Operations

### 2.1 Word processing: document creation and formatting

**Definition.** **Word processing** is creating, editing, formatting and printing text documents with software such as MS Word or LibreOffice Writer.

**Key facts**
1. Interface: title bar, ribbon/menu, ruler, document area, status bar. File formats: .docx, .odt, .pdf, .txt, .rtf.
2. Character formatting: font, size, style, colour, subscript, superscript. Paragraph formatting: alignment, indent, line and paragraph spacing, bullets and numbering, borders and shading.
3. Page setup: size (A4), margins, orientation, columns, page break, headers and footers, page numbers.
4. Styles and headings: use Heading 1, 2, 3 for a structure; a **table of contents** can be generated automatically.
5. Tables: insert, merge and split cells, sort, borders; images: insert, wrap text, resize; shapes and text boxes.
6. Tools: spelling and grammar check, find and replace, thesaurus, word count, track changes and comments, **mail merge** (main document + data source), print preview, protect with password.
7. Keyboard shortcuts: Ctrl+B (bold), Ctrl+I (italic), Ctrl+U (underline), Ctrl+A (select all), Ctrl+P (print), Ctrl+F (find), Ctrl+Z (undo), Ctrl+Y (redo).

**Procedure — mail merge.** Write the letter with placeholders → choose the data source (list of names/addresses) → insert merge fields (<<Name>>) → preview results → finish and merge to a new document or print.

**Worked example.** Make a 1-page certificate: set A4 landscape, insert a border, centre the heading (24 pt, bold), add the name via mail merge, align text and print.

**Common errors**
- Using the space bar for alignment.
- Forgetting to save in .pdf before sharing a final document.

### 2.2 Spreadsheet: data entry, formulas and functions

**Definition.** A **spreadsheet** (MS Excel, LibreOffice Calc) stores data in a grid of rows and columns and calculates automatically.

**Key facts**
1. Cell address = column letter + row number (B3). A range is B2:B10. A workbook has sheets; modern Excel has up to 1,048,576 rows and 16,384 columns per sheet.
2. Data types: text, number, date, time, boolean. Dates are stored as numbers.
3. Formulas start with `=`. Operators: + − * / ^ %. Functions: `SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `MAX`, `MIN`, `IF`, `ROUND`, `LEN`, `CONCAT`, `TODAY`, `VLOOKUP`.
4. **Relative (A1), absolute ($A$1) and mixed ($A1, A$1)** references.
5. `IF(condition, value_if_true, value_if_false)`; nested IF for grades, e.g. `=IF(B2>=75,"A",IF(B2>=60,"B","C"))`.
6. Data tools: sort (A-Z/Z-A), filter, remove duplicates, data validation (drop-down list), conditional formatting, freeze panes, find and replace.
7. **Charts**: column, bar, line, pie (for parts of a whole), scatter. Choose the right chart for the data; give a title, axis labels and legend.
8. **Pivot table** summarises large data by categories.

**Worked example.** Sheet of marks: B2:B6 = 70, 55, 82, 91, 64. `=SUM(B2:B6)` = 362; `=AVERAGE(B2:B6)` = 72.4; `=MAX(B2:B6)` = 91; `=COUNTIF(B2:B6,">=60")` = 4.

**Common errors**
- Typing numbers as text; calculations fail.
- Forgetting to use `$` in a fixed reference when copying formulas.
- Using a pie chart for many categories.

> **🧠 Mnemonic — Common functions**
> **"Super Aunts Count Many Minutes"**
> S — SUM
> A — AVERAGE
> C — COUNT
> M — MAX
> M — MIN
> *Why it sticks:* the five first functions every learner uses.

### 2.3 Presentation basics and file management

**Definition.** A **presentation** is a set of slides prepared in PowerPoint or Impress to communicate ideas visually.

**Key facts**
1. Slide layouts (title, title and content, section header), themes, master slides, notes pages.
2. Insert text, pictures, charts, tables, audio/video, hyperlinks; apply transitions and animations modestly.
3. Slide show (F5), rehearse timing, export to PDF.
4. Design rules: one idea per slide, large fonts, high contrast, consistent style; speak to the audience, not read the slide.
5. File management: meaningful file names, folders for projects, regular backup (3-2-1 rule: three copies, two media types, one off-site/cloud).

**Common errors**
- Too much text; low contrast colours.
- Saving with names like "final2 new new".

---

## Unit 3 — Database Concepts

### 3.1 Data, database and DBMS

**Definition.** A **database** is an organised collection of related data stored electronically; a **DBMS (Database Management System)** is software to create, store, retrieve, update and secure that data.

**Key facts**
1. Examples of DBMS: MySQL, PostgreSQL, Oracle, MS Access, SQLite, LibreOffice Base. Examples of databases: student records, bank accounts, railway reservation, library catalogue.
2. File system problems solved by a DBMS: data redundancy (duplicates), inconsistency, difficulty in access, poor security, no concurrent access control.
3. Advantages of DBMS: less redundancy, data integrity, sharing, security, backup and recovery, easy retrieval.
4. Users: database administrator (DBA), developers, end users.
5. Models: hierarchical, network, **relational** (most common).

**Worked example.** A school keeps student marks in notebooks and the office also keeps them in spreadsheets: duplicates and mismatches arise. A single database table with controlled entry avoids this.

**Common errors**
- Confusing a database with a DBMS; the DBMS is the software that manages the database.

### 3.2 Relational model: tables, keys and relationships

**Definition.** In the **relational model** data is stored in **tables (relations)** made of rows and columns.

**Key facts**
1. **Table** = collection of data on one subject; **row/record/tuple** = one entry; **column/field/attribute** = one property; **cell** = a single value.
2. **Primary key**: a field (or fields) that uniquely identifies each record, with no duplicates and no nulls (e.g. Roll No, Aadhaar-like unique ID in a school database should not be used without consent; use a student ID). **Candidate key**: any field that could be the primary key. **Foreign key**: a field in one table that refers to the primary key of another table. **Composite key**: more than one field combined.
3. Data types: text/varchar, integer, decimal, date, boolean.
4. **Relationships**: one-to-one, one-to-many, many-to-many.
5. **Degree** = number of columns; **cardinality** = number of rows.
6. **Integrity**: entity integrity (primary key not null), referential integrity (foreign key must match an existing primary key).
7. **Normalisation** (basic idea): organise data to reduce duplicates by splitting tables.

**Worked example.** Tables: STUDENT(StudentID, Name, ClassID) and CLASS(ClassID, ClassName, Teacher). StudentID is the primary key of STUDENT; ClassID is the primary key of CLASS and a foreign key in STUDENT (one class has many students: one-to-many).

**Common errors**
- Using a name as a primary key (names repeat).
- Deleting a class record while students still refer to it.

> **🧠 Mnemonic — Terms of a table**
> **"Rows are Records, Columns are Characteristics"**
> R — Row = Record (tuple)
> C — Column = Field (attribute)
> K — Key identifies the record uniquely
> *Why it sticks:* "R-R, C-C" pairs each part with its other name.

### 3.3 Basic SQL operations

**Definition.** **SQL (Structured Query Language)** is the standard language used to create and manage relational databases.

**Key facts**
1. Command groups: **DDL** (CREATE, ALTER, DROP), **DML** (INSERT, UPDATE, DELETE, SELECT), **DCL** (GRANT, REVOKE), **TCL** (COMMIT, ROLLBACK).
2. Create: `CREATE TABLE STUDENT (ID INT PRIMARY KEY, Name VARCHAR(30), Marks INT);`
3. Insert: `INSERT INTO STUDENT VALUES (1, 'Asha', 78);`
4. Query: `SELECT Name, Marks FROM STUDENT WHERE Marks >= 60 ORDER BY Marks DESC;`
5. Update: `UPDATE STUDENT SET Marks = 80 WHERE ID = 1;` Delete: `DELETE FROM STUDENT WHERE ID = 3;`
6. Operators: =, <>, <, >, AND, OR, NOT, BETWEEN, IN, LIKE ('A%' = begins with A). Aggregates: COUNT, SUM, AVG, MAX, MIN. `GROUP BY` groups rows.
7. SQL keywords are not case-sensitive, but text values in quotes may be.

**Worked example.** Count students scoring above 60: `SELECT COUNT(*) FROM STUDENT WHERE Marks > 60;` With marks 78, 55, 91 the result is 2.

**Common errors**
- `UPDATE` or `DELETE` without a `WHERE` clause (affects every row).
- Missing quotes around text values.

> **🧠 Mnemonic — SQL query clause order**
> **"Some Friends Walk Great Hills Often"**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* the six clause words must be written in this order.

### 3.4 Forms, reports and data safety

**Definition.** **Forms** make data entry easier; **reports** present formatted output from the database.

**Key facts**
1. Forms: text boxes, drop-downs, check boxes; **validation** rules (e.g. a date, a range of marks 0-100, a 10-digit mobile number).
2. Reports: grouped, sorted and summarised output for printing or PDF.
3. **Backup** (copy of data), **restore**, and access control by user name and password.
4. Data privacy: store only what is needed, protect personal data, do not share without consent.
5. **Big data and cloud databases**: very large data sets and databases hosted online (concept only).

**Common errors**
- No backup before bulk changes.
- Allowing free-text entry for fields that should be a fixed list, causing inconsistent data ("Jaipur", "jaipur ", "JPR").

---

## Unit 4 — Web-Page Basics (HTML)

### 4.1 Internet, web and HTML overview

**Definition.** **HTML (HyperText Markup Language)** is the standard markup language used to structure web pages. A **web browser** reads HTML and displays the page.

**Key facts**
1. The **Internet** is the global network; the **WWW** is the service of linked web pages; a **web server** stores sites; a **URL** is the page address; **HTTP/HTTPS** is the transfer protocol (the "S" means secure).
2. A **website** is a collection of linked pages with a **home page**; a **domain name** (example.in) maps to an IP address through DNS.
3. Web page types: static (fixed content) and dynamic (content changes by user or database). Technologies: **HTML** (structure), **CSS** (style), **JavaScript** (behaviour).
4. An HTML file is saved with `.html` or `.htm`, written in a plain-text editor (Notepad, VS Code) and opened in a browser.
5. **Tag**: keyword in angle brackets; most tags are paired: `<p>` opening and `</p>` closing; **element** = opening tag + content + closing tag; **attribute** adds extra information, e.g. `src="photo.jpg"`.

**Worked example (minimal page).**
```
<!DOCTYPE html>
<html>
<head><title>My First Page</title></head>
<body><h1>Hello, Rajasthan</h1><p>This is my page.</p></body>
</html>
```

**Common errors**
- Forgetting the closing tag.
- Saving the file as `page.html.txt` (a hidden extension).

> **🧠 Mnemonic — HTML page skeleton**
> **"Hungry Hippos Take Baths"**
> H — `<html>`
> H — `<head>`
> T — `<title>` (inside head)
> B — `<body>`
> *Why it sticks:* skeleton order: html, head, title, body.

### 4.2 Text, lists, links and images

**Definition.** Basic tags format text, create lists, link pages and embed images.

**Key facts**
1. Headings `<h1>` to `<h6>` (h1 largest); paragraph `<p>`; line break `<br>` (empty tag); horizontal line `<hr>`.
2. Text formatting: `<b>` bold, `<i>` italic, `<u>` underline, `<sup>`, `<sub>`, `<strong>`, `<em>`.
3. Lists: ordered `<ol>`, unordered `<ul>`, items `<li>`; definition list `<dl>`.
4. Link: `<a href="https://example.in">Visit</a>`; link to a local page `<a href="about.html">About</a>`; open in a new tab with `target="_blank"`.
5. Image: `<img src="logo.png" alt="School logo" width="200">` (empty tag; `alt` helps accessibility).
6. Comments: `<!-- comment -->`.
7. Colours: `<body bgcolor>` is old; modern pages use CSS: `<p style="color:blue;">Text</p>`.

**Worked example.** A list of trades:
```
<h2>Trades</h2>
<ul><li>Retail</li><li>IT-ITES</li></ul>
```

**Common errors**
- Missing `alt` text.
- Using spaces in file names for images/links; keep them short and lower case.

> **🧠 Mnemonic — Common HTML tags**
> **"Happy Parrots Always Like Images, Tables"**
> H — Headings (h1-h6)
> P — Paragraph (p)
> A — Anchor/link (a)
> L — Lists (ul, ol, li)
> I — Image (img)
> T — Table (table)
> *Why it sticks:* first letters match the tag families.

### 4.3 Tables, forms and basic CSS

**Definition.** Tables arrange data in rows and columns; forms collect input from users; CSS styles pages.

**Key facts**
1. Table tags: `<table>`, `<tr>` (row), `<th>` (heading cell), `<td>` (data cell); attributes `border`, `colspan`, `rowspan`.
2. Form tags: `<form>`, `<input type="text|password|radio|checkbox|submit">`, `<textarea>`, `<select>` with `<option>`, `<label>`, `<button>`.
3. Forms send data to a server using `method="get"` or `"post"` (post for private data); the server-side program processes it.
4. **CSS**: selector { property: value; } e.g. `p { color: red; font-size: 16px; }`. Applied inline, internal (`<style>`), or external (`.css` file linked by `<link rel="stylesheet" href="style.css">`).
5. Colour codes: names (red), hex (#FF0000), RGB.
6. Publishing: choose a host, register a domain, upload files (FTP/control panel), test on different devices and browsers.
7. Good design: readable fonts, consistent navigation, responsive layout, small images for fast loading, accessible alt text.

**Worked example (small table).**
```
<table border="1">
<tr><th>Name</th><th>Marks</th></tr>
<tr><td>Asha</td><td>78</td></tr>
</table>
```

**Common errors**
- Leaving `<td>` outside `<tr>`.
- Sending passwords with the GET method.

---

## Unit 5 — Introduction to Programming Logic

### 5.1 Problem solving, algorithms and flowcharts

**Definition.** An **algorithm** is a finite, ordered set of clear steps to solve a problem. A **flowchart** shows an algorithm using standard symbols.

**Key facts**
1. Steps of problem solving: understand the problem → plan the solution (algorithm/flowchart) → code → test and debug → document.
2. Properties of an algorithm: finite, definite (clear), input, output, effective.
3. Flowchart symbols: **oval** (start/stop), **parallelogram** (input/output), **rectangle** (process), **diamond** (decision), **arrows** (flow), **circle** (connector).
4. **Pseudocode** is an informal, English-like way to write an algorithm.
5. Programming constructs: **sequence**, **selection** (if-else), **iteration** (loops).

**Worked example (algorithm for the larger of two numbers).** 1. Start. 2. Read A, B. 3. If A > B, print A; else print B. 4. Stop.

**Common errors**
- Skipping the Stop/End symbol.
- Using a rectangle for decisions.

> **🧠 Mnemonic — Flowchart symbols**
> **"Oval = Begin, Slant = I/O, Box = Do, Diamond = Decide"**
> O — Oval: start/stop
> S — Slanted parallelogram: input/output
> B — Box: process
> D — Diamond: decision
> *Why it sticks:* each shape name says its job.

### 5.2 Variables, data types and operators

**Definition.** A **variable** is a named memory location that stores a value that can change; a **data type** defines what kind of value it holds.

**Key facts**
1. Data types: integer (whole numbers), float (decimals), character, string (text), boolean (True/False).
2. Rules for names: start with a letter or underscore, no spaces, no reserved words.
3. Operators: arithmetic (+, −, *, /, % remainder, // integer division, ** power in Python), relational (==, !=, <, >, <=, >=), logical (and, or, not), assignment (=).
4. Precedence: brackets, powers, multiplication/division/remainder, addition/subtraction. (BODMAS.)
5. **Input and output**: reading values and showing results; in Python: `name = input("Name: ")`, `print(name)`; convert text to number with `int()` or `float()`.
6. Comments (`#` in Python) explain code.

**Worked example (Python).**
```
a = int(input("First: "))
b = int(input("Second: "))
print("Sum =", a + b)
```
For 4 and 7 the output is `Sum = 11`.

**Common errors**
- Using `=` where `==` is needed in a comparison.
- Forgetting to convert `input()` text to `int`, so "4" + "7" gives "47".

### 5.3 Control structures: selection and loops

**Definition.** **Selection** chooses between paths depending on a condition; **iteration** repeats a block while a condition holds.

**Key facts**
1. Selection in Python: `if condition:` / `elif:` / `else:`, with indentation marking the block.
2. Loops: `for i in range(1, 6):` (count-controlled); `while condition:` (condition-controlled). `break` exits a loop, `continue` skips to the next pass.
3. Avoid infinite loops by updating the condition variable.
4. Common patterns: sum of numbers, factorial, multiplication table, even/odd test (`n % 2 == 0`), largest of three, simple interest, counting.
5. **Debugging**: syntax errors (language rules broken), runtime errors (crash when running), logical errors (wrong result). Use test data and trace tables to find them.

**Worked example (sum of 1 to 5).**
```
total = 0
for i in range(1, 6):
    total = total + i
print(total)
```
Trace: 1, 3, 6, 10, 15. Output 15.

**Common errors**
- `range(1, 5)` stops at 4 (the end value is excluded).
- Wrong indentation.

> **🧠 Mnemonic — Three types of programming errors**
> **SRL**
> S — Syntax (grammar of code)
> R — Runtime (crash during running)
> L — Logical (wrong answer, no error message)
> *Why it sticks:* "Spelling, Running, Logic": three places where programs go wrong.

### 5.4 Software development basics and programming languages

**Definition.** **Software** is a set of programs; a **programming language** is used to write instructions in a form the computer can run after translation.

**Key facts**
1. Levels: machine language (binary), assembly language, high-level languages (Python, C, Java).
2. Translators: **compiler** (translates the whole program), **interpreter** (line by line), **assembler**.
3. Languages: Python (easy to read, widely used), C/C++, Java, JavaScript (web), SQL (databases), HTML/CSS (not programming languages but markup/style).
4. **Software Development Life Cycle (SDLC)**: requirement analysis → design → coding → testing → deployment → maintenance.
5. Careers: software developer, tester (QA), web designer, database administrator, system administrator, helpdesk/IT support.

**Common errors**
- Calling HTML a programming language.
- Confusing a compiler with an interpreter.

> **🧠 Mnemonic — SDLC phases**
> **"Really Dumb Coders Test Dangerous Mistakes"**
> R — Requirements
> D — Design
> C — Coding
> T — Testing
> D — Deployment
> M — Maintenance
> *Why it sticks:* a silly sentence for the six phases in order.

---

## Unit 6 — ICT-Enabled Services and Data Entry

### 6.1 IT and ITES sector overview

**Definition.** **IT** covers software, hardware and networking products and services; **ITES (IT-enabled services)**, also called BPM, are business services delivered with IT, such as call centres and data processing.

**Key facts**
1. ITES examples: **BPO** (Business Process Outsourcing: customer support, data entry, billing, back-office), **KPO** (Knowledge Process Outsourcing: research, analytics, legal and medical services), **LPO**, **call/contact centre**, medical transcription, e-governance services, online banking support, e-commerce support, digital marketing.
2. **Outsourcing** hires an outside firm; **offshoring** moves work to another country. India is a major IT-ITES export hub.
3. Roles: data entry operator, customer-care executive, helpdesk technician, back-office executive, voice/non-voice process associate, quality analyst, team leader.
4. Skills: typing, communication, ICT, accuracy, patience, teamwork.
5. **E-governance services**: Common Service Centres (CSC), e-Mitra in Rajasthan, DigiLocker, UMANG, online ticketing and bill payment. ⚠️ Unverified — check current service lists on official portals.
6. Tech trends: cloud computing, AI, Internet of Things (IoT), automation, cyber security, data analytics.

**Worked example.** A call-centre process: customer calls → agent greets, verifies identity → understands the issue → resolves or escalates → logs the call and closes politely.

**Common errors**
- Mixing BPO and KPO: BPO is routine; KPO needs domain expertise.

> **🧠 Mnemonic — ITES types**
> **"Busy Kids Love Calling"**
> B — BPO
> K — KPO
> L — LPO
> C — Call centre
> *Why it sticks:* simple initials for four common ITES.

### 6.2 Data entry: typing, accuracy and speed

**Definition.** **Data entry** is accurately entering data from source documents into a computer system.

**Key facts**
1. **Touch typing** uses all fingers without looking; **home row keys**: ASDF (left) and JKL; (right), with thumbs on the space bar.
2. Speed is measured in **WPM** (words per minute; a standard word = 5 keystrokes) or **KSPH** (key strokes per hour). Accuracy % = (correct characters ÷ total characters) × 100.
3. Entry types: alphabetic, numeric (use the numeric keypad), alphanumeric, forms and tables, transcription.
4. Verification: double entry, proofreading, validation rules, spell check, and sampling.
5. Ergonomics: monitor at eye level about an arm's length away, feet flat, back supported, elbows about 90°, wrists straight, take breaks (20-20-20 rule: every 20 minutes look at something 20 feet away for 20 seconds).
6. Indian-language typing: Unicode Hindi using InScript layout or phonetic tools.
7. Confidentiality: personal and financial data must be protected.

**Worked example.** A trainee types 1,800 words in 30 minutes: speed = 1,800 ÷ 30 = 60 WPM. With 36 errors in 9,000 characters, accuracy = (9,000 − 36) ÷ 9,000 × 100 = 99.6%.

**Common errors**
- Looking at the keyboard and typing with two fingers.
- Rushing for speed and lowering accuracy; most employers value accuracy first.

> **🧠 Mnemonic — Home row keys**
> **"ASDF JKL;"**
> A, S, D, F — left hand
> J, K, L, ; — right hand
> *Why it sticks:* say it like a chant: fingers rest on these eight keys.

### 6.3 Customer support, helpdesk and online services

**Definition.** **Customer support** helps users solve problems with products or services by voice, email, chat or in person; a **helpdesk** logs and tracks issues.

**Key facts**
1. Channels: phone (voice), email, live chat, social media, self-service portals, FAQs and chatbots.
2. Ticketing: ticket number, issue, priority, status (open, in progress, resolved, closed), escalation levels (L1, L2, L3).
3. **SLA (Service Level Agreement)**: promised response and resolution times.
4. Communication standards: greet, verify identity, active listening, empathy, clear speech, avoid jargon, summarise, thank, close the call. Never argue or put a caller on hold without asking.
5. Handling difficult callers: stay calm, apologise for the inconvenience, focus on the solution, escalate when needed.
6. Quality measures: first-call resolution, average handling time, customer satisfaction (CSAT).
7. **Remote support**: with permission, using a remote tool to help fix a PC.
8. Online services: e-mail, e-banking, UPI, e-commerce, e-learning, telemedicine; check the security and genuineness of each site.

**Worked scenario.** A customer cannot log in. Agent: greet → verify identity (never ask for a full password or OTP) → ask when the problem started → guide to reset the password → confirm success → log ticket and close.

**Common errors**
- Asking for the customer's OTP or PIN.
- Not recording the ticket properly.

> **🧠 Mnemonic — Handling a customer call**
> **GREAT**
> G — Greet
> R — Request details and verify
> E — Empathise
> A — Act/solve
> T — Thank and close
> *Why it sticks:* a call should end with a "great" experience.

---

## Unit 7 — Cyber Safety and Digital Ethics

### 7.1 Cyber threats and security measures

**Definition.** **Cyber security** protects computers, networks and data from unauthorised access, theft or damage.

**Key facts**
1. Threats: **malware** (virus, worm, trojan, ransomware, spyware, adware), **phishing**, **vishing**, **smishing**, **hacking**, **denial of service (DoS)**, **identity theft**, **online fraud (card, UPI, KYC, job and lottery scams)**, **cyberbullying**, **cyberstalking**, **sextortion**, **data breach**, **man-in-the-middle** attacks on public Wi-Fi.
2. Protection: updated OS and software; antivirus; firewall; strong, unique passwords; password manager; two-factor/multi-factor authentication; backup (3-2-1); encryption; avoid public Wi-Fi for sensitive transactions; verify links and sender; do not install from unknown sources.
3. **Strong password**: at least 12 characters, mix of upper and lower case, digits, symbols; no personal details; a different one for each site.
4. **Social engineering** tricks people (fake urgency, fear, prizes) rather than breaking technology.
5. Never share OTP, PIN, CVV, passwords, or screen-sharing access.
6. Safe browsing: look for https and the padlock; beware of fake sites with a slightly different spelling.
7. Data protection: encrypt laptops/phones; remote wipe; careful disposal of old storage.

**Worked scenario.** A message: "You won ₹10 lakh, pay ₹2,000 processing fee". It is a lottery scam: never pay to receive a "prize". Block, report, and tell a trusted adult.

**Common errors**
- Using birthdays or "123456" as passwords.
- Clicking links in unexpected messages.

> **🧠 Mnemonic — Cyber-safe habits**
> **"Update, Antivirus, Passwords, Two-step, Backup"**
> U — Update software
> A — Antivirus on
> P — Strong Passwords
> T — Two-step verification
> B — Backup
> *Why it sticks:* a sentence of reassurance for the five core protections.

### 7.2 Cyber crime, law and reporting

**Definition.** **Cyber crime** is any crime committed using computers, networks or digital devices.

**Key facts**
1. India's main law is the **Information Technology Act, 2000** (amended 2008) dealing with hacking, identity theft, cheating by personation, publishing obscene material, cyber terrorism, data theft and electronic signatures. Some offences also fall under the **Bharatiya Nyaya Sanhita, 2023**. ⚠️ Unverified — section numbers are deliberately not quoted.
2. Digital personal data is covered by India's data-protection law (the Digital Personal Data Protection Act, 2023). ⚠️ Unverified — rules and effective dates not confirmed here.
3. **Reporting**: national cybercrime reporting portal (cybercrime.gov.in) and the national cyber-crime helpline; also the local police and the bank for financial fraud (inform the bank immediately). ⚠️ Unverified — confirm current helpline digits on the official portal.
4. Preserve evidence: screenshots, message copies, URLs, transaction IDs. Do not delete messages.
5. For minors: tell a parent, teacher or trusted adult; school counsellors can assist.
6. Digital certificates and electronic signatures carry legal value under the IT Act.

**Worked scenario.** A UPI fraud happens. Steps: contact the bank to block the card or UPI quickly → file on the cybercrime portal → file a police complaint if advised → keep the transaction screenshot.

**Common errors**
- Waiting days before informing the bank.
- Paying "recovery agents" who offer to retrieve money.

### 7.3 Digital ethics, privacy and responsible use

**Definition.** **Digital ethics** are the moral principles for behaviour online: respect, honesty, privacy and responsibility.

**Key facts**
1. **Netiquette**: be respectful, avoid abusive language, think before posting, do not use all capitals, respect others' time and opinions.
2. **Copyright** protects creators' original work (text, music, images, software); **plagiarism** is passing off someone else's work as your own; cite sources, use licensed or Creative Commons content, and avoid piracy. A **licence** states how the work may be used (open-source vs proprietary).
3. **Digital footprint**: the trail of data you leave online (posts, searches, photos). **Privacy**: control what personal information you share; use privacy settings; do not post addresses, Aadhaar or bank details; get consent before posting others' photos.
4. **Cyberbullying**: do not forward hurtful content; save evidence, block, report to the platform and adults.
5. **Fake news and misinformation**: check the source, date and other reputable reports; do not forward unverified messages; use fact-check sites.
6. **Digital citizenship**: be a responsible, safe, creative user; bridge the digital divide; accessible design.
7. **E-waste**: dispose of old electronics through authorised recyclers (links to Green Skills). Energy saving: sleep mode, switching off devices.
8. Professional ethics at work: confidentiality of client data, non-disclosure, no misuse of office systems, no unlicensed software, report security incidents.
9. **Screen time and wellbeing**: balance online and offline time; avoid addiction; follow ergonomic habits.

**Worked scenario.** A friend sends a viral message claiming a new law. Check: who said it, official source, date, other news. If unverified, do not forward.

**Common errors**
- Copy-pasting from the internet for homework without credit.
- Posting a friend's photo without permission.

> **🧠 Mnemonic — Think before you post**
> **THINK**
> T — Is it True?
> H — Is it Helpful?
> I — Is it Inspiring (or at least harmless)?
> N — Is it Necessary?
> K — Is it Kind?
> *Why it sticks:* a standard digital-citizenship check before sharing anything.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer generations (technology) | "Very Tiny Items Make Apps" | Vacuum tubes, Transistors, Integrated circuits, Microprocessors, Artificial intelligence |
| 2 | Input vs output devices | "Keys Mouse Scan Mic" (IN) / "Monitor Print Speak" (OUT) | Keyboard (in), Mouse (in), Scanner (in), Mic (in); then Monitor, Printer, Speaker are output |
| 3 | Gate behaviour | "AND = both, OR = any, NOT = flip" | AND needs both inputs 1, OR needs any input 1, NOT flips the input |
| 4 | Troubleshooting steps | "PRCSD" | Power check, Restart, Cables and connections, Scan for malware, Drivers/updates |
| 5 | Common functions | "Super Aunts Count Many Minutes" | SUM, AVERAGE, COUNT, MAX, MIN |
| 6 | Terms of a table | "Rows are Records, Columns are Characteristics" | Row = Record (tuple), Column = Field (attribute), Key identifies the record uniquely |
| 7 | SQL query clause order | "Some Friends Walk Great Hills Often" | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 8 | HTML page skeleton | "Hungry Hippos Take Baths" | `<html>`, `<head>`, `<title>` (inside head), `<body>` |
| 9 | Common HTML tags | "Happy Parrots Always Like Images, Tables" | Headings (h1-h6), Paragraph (p), Anchor/link (a), Lists (ul, ol, li), Image (img), Table (table) |
| 10 | Flowchart symbols | "Oval = Begin, Slant = I/O, Box = Do, Diamond = Decide" | Oval: start/stop, Slanted parallelogram: input/output, Box: process, Diamond: decision |
| 11 | Three types of programming errors | SRL | Syntax (grammar of code), Runtime (crash during running), Logical (wrong answer, no error message) |
| 12 | SDLC phases | "Really Dumb Coders Test Dangerous Mistakes" | Requirements, Design, Coding, Testing, Deployment, Maintenance |
| 13 | ITES types | "Busy Kids Love Calling" | BPO, KPO, LPO, Call centre |
| 14 | Home row keys | "ASDF JKL;" | left hand, right hand |
| 15 | Handling a customer call | GREAT | Greet, Request details and verify, Empathise, Act/solve, Thank and close |
| 16 | Cyber-safe habits | "Update, Antivirus, Passwords, Two-step, Backup" | Update software, Antivirus on, Strong Passwords, Two-step verification, Backup |
| 17 | Think before you post | THINK | Is it True?, Is it Helpful?, Is it Inspiring (or at least harmless)?, Is it Necessary?, Is it Kind? |

---

## Sources
- Parent syllabus: `../RJ_Class-11_Vocational.md` (§3.1, §3.2). Part B unit list is the standard PSSCIVE/Sector Skill Council reconstruction and is unverified for RBSE.
- PSSCIVE Bhopal — IT/ITES vocational textbook for Class XI (NSQF Level 3).
- IT-ITeS Sector Skill Council (NASSCOM) — sector skill council for the trade (no Qualification Pack code quoted).
- Standard school-level Computer Science / IT textbooks for computer fundamentals, HTML, SQL and Python.
- Information Technology Act, 2000 (as amended); Digital Personal Data Protection Act, 2023 (names only, no section numbers cited).
