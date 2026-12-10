---
notes_for: school|JH|Class-12|Vocational
board: JAC
level: Class 12 (Senior Secondary, NSQF Level 4 Vocational)
subject: Domestic Data Entry Operator
textbook: PSSCIVE (NCERT) IT-ITeS student handbook; IT-ITeS Sector Skill Council (NASSCOM) qualification pack
session: 2026-27
mnemonic_count: 6
last_written: 2026-10-17
---

# JAC Class 12 Vocational — Domestic Data Entry Operator / Junior Software Developer: Complete Study Notes
*Based on the syllabus in `../JH_Class-12_Vocational.md` §4 (IT-ITeS row) · Textbook: PSSCIVE IT-ITeS handbook*

## How to use these notes
Each `##` unit is one Indicative Part B unit from the syllabus table. Blocks: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. All mnemonics are collected in the Master List.

> ⚠️ Unverified — the syllabus lists "indicative" units only; JAC's real unit titles for this job role could not be confirmed. Content is general NSQF Level 4 IT-ITeS knowledge.

---

## Unit 1 — Data entry and validation

### 1.1 Data entry and validation
**Definition.** **Data entry** is the accurate typing or transfer of information into a computer system; **validation** is checking that the entered data is complete, correct and in the right format.
**Key facts**
1. Source documents: forms, invoices, registers, survey sheets.
2. Accuracy and speed are measured in keystrokes per hour (KPH) or words per minute (WPM) with an error percentage.
3. Correct typing posture: back straight, wrists level, screen at eye level, feet flat; touch typing with home-row keys ASDF JKL;.
4. Validation checks: range check (age 0–120), type check (digits only), format check (dd/mm/yyyy), presence check (no blank mandatory field), check digit, double entry/verification.
**Rules**
- Accuracy % = (Correct entries ÷ Total entries) × 100.
**Worked example.** 500 records entered, 10 have errors. Accuracy = (490 ÷ 500) × 100 = 98%.
**Common errors.** Rushing for speed and ignoring accuracy; leaving trailing spaces; mixing date formats.
> **🧠 Mnemonic — Types of validation check**
> **"RTFPC"** — "Right Type, Format, Presence, Check-digit"
> R — Range
> T — Type
> F — Format
> P — Presence
> C — Check digit
> *Why it sticks:* the phrase says what "right" data looks like.

## Unit 2 — Spreadsheet and database operations

### 2.1 Spreadsheet and database operations
**Definition.** A **spreadsheet** stores data in rows and columns with formulas; a **database** is an organised collection of data stored as tables, queried with software (DBMS, e.g., MS Access, MySQL).
**Key facts**
1. Spreadsheet: formulas SUM, AVERAGE, COUNT, IF, VLOOKUP; sorting, filtering, freeze panes, data validation.
2. Database terms: table, record (row), field (column), primary key (unique identifier), query, form, report.
3. SQL basics: `SELECT * FROM students WHERE class=12;`
4. Back up data regularly; save in CSV or XLSX as required.
**Worked example.** Table Students(RollNo, Name, Marks). Query: `SELECT Name FROM Students WHERE Marks>=75;` returns names of students with 75 or more.
**Common errors.** Duplicate primary keys; sorting only one column; merged cells in a data table.
> **🧠 Mnemonic — Database building blocks**
> **"TRF-PK"** — Table, Record, Field, Primary Key
> T — Table (the whole sheet)
> R — Record (one row)
> F — Field (one column)
> PK — Primary key (unique ID)
> *Why it sticks:* a "TRF" is the shape; PK is the unique name tag.

## Unit 3 — Introduction to programming logic

### 3.1 Introduction to programming logic
**Definition.** **Programming logic** is the step-by-step reasoning used to solve a problem before coding it, expressed as an **algorithm** or **flowchart**.
**Key facts**
1. Algorithm: finite, unambiguous, ordered steps. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow).
2. Three control structures: sequence, selection (if-else), iteration (loops).
3. Variables store values; operators: arithmetic, relational, logical.
4. Program development cycle: analyse, design, code, test, debug, document.
**Worked example.** Algorithm for the larger of two numbers: Start; read A, B; if A > B print A else print B; Stop.
**Common errors.** Using a rectangle for a decision; missing end condition, which creates an infinite loop.
> **🧠 Mnemonic — Control structures**
> **"SSI"** — Sequence, Selection, Iteration
> S — Sequence (step after step)
> S — Selection (decide)
> I — Iteration (repeat)
> *Why it sticks:* every program is "SSI": do, decide, repeat.

## Unit 4 — Web page design (HTML/CSS)

### 4.1 Web page design (HTML/CSS)
**Definition.** **HTML** (HyperText Markup Language) structures the content of a web page using tags; **CSS** (Cascading Style Sheets) controls its appearance.
**Key facts**
1. Basic skeleton: `<html>`, `<head>` (with `<title>`), `<body>`.
2. Tags: headings `<h1>`–`<h6>`, paragraph `<p>`, link `<a href="">`, image `<img src="">`, lists `<ul>`/`<ol>`/`<li>`, table `<table>`, `<tr>`, `<td>`.
3. CSS: selector { property: value; } e.g. `p { color: blue; }`.
4. Save as .html and open in a browser; use a text editor.
**Worked example.**
```
<html><head><title>My Page</title></head>
<body><h1>Hello</h1><p>Welcome</p></body></html>
```
**Common errors.** Forgetting closing tags; typing `<image>` instead of `<img>`; wrong file extension (.txt).

## Unit 5 — Computer networks and internet basics

### 5.1 Computer networks and internet basics
**Definition.** A **computer network** is two or more connected devices sharing data and resources; the **internet** is a worldwide network of networks.
**Key facts**
1. Types by size: PAN, LAN, MAN, WAN. Topologies: bus, star, ring, mesh.
2. Devices: modem, router, switch, hub, NIC. Media: twisted pair, optical fibre, Wi-Fi.
3. IP address identifies a device; DNS converts names to IP addresses; HTTP/HTTPS for web; TCP/IP is the protocol suite.
4. Services: WWW, email, VoIP, cloud storage.
**Worked example.** Typing a website name: browser asks DNS for the IP; connects through router and ISP; the server sends the page.
**Common errors.** Confusing hub and switch (a switch sends data only to the right device); equating the internet with the web.
> **🧠 Mnemonic — Network types by size**
> **"Please Lend More Water"**
> P — PAN (personal)
> L — LAN (local)
> M — MAN (metropolitan)
> W — WAN (wide)
> *Why it sticks:* from smallest to largest.

## Unit 6 — Cyber safety and data protection

### 6.1 Cyber safety and data protection
**Definition.** **Cyber safety** is protecting devices, accounts and personal data from online threats.
**Key facts**
1. Threats: virus, worm, trojan, ransomware, phishing, hacking, identity theft, cyberbullying.
2. Protection: antivirus and updates, firewall, strong passwords, two-factor authentication, backups, encryption, avoid public Wi-Fi for banking.
3. India: IT Act, 2000 covers cybercrime; the Digital Personal Data Protection Act, 2023 governs personal data. Report at cybercrime.gov.in or call 1930.
4. Operators must keep client data confidential and not copy it.
**Worked example.** An email says "Your account is blocked, enter details". Treat as phishing: do not click; report.
**Common errors.** Clicking unknown attachments; sharing OTP; reusing passwords.
> **🧠 Mnemonic — CIA of information security**
> **"CIA"** — Confidentiality, Integrity, Availability
> C — Confidentiality (only authorised see it)
> I — Integrity (not altered)
> A — Availability (accessible when needed)
> *Why it sticks:* three agents guarding the data.

## Unit 7 — Customer/help-desk interaction

### 7.1 Customer/help-desk interaction
**Definition.** A **help desk** provides support to users for problems with products or services, by phone, chat or email.
**Key facts**
1. Steps: greet, identify the user and issue, listen, diagnose, solve or escalate, confirm, close and log the ticket.
2. Ticket: unique number, description, priority, status (open, in progress, resolved).
3. Voice skills: clear, polite tone; avoid jargon; hold etiquette.
4. Escalate when beyond your level or beyond the time limit (SLA).
**Worked example.** Caller: "Printer not working." Ask whether it is powered on and connected, check paper/ink, restart, confirm printing a test page, close ticket with notes.
**Common errors.** Interrupting; closing without confirming the fix; no ticket record.
> **🧠 Mnemonic — Help-desk steps**
> **"GILDSC"** — Greet, Identify, Listen, Diagnose, Solve, Confirm
> G — Greet
> I — Identify the problem
> L — Listen
> D — Diagnose
> S — Solve or escalate
> C — Confirm and close
> *Why it sticks:* follows the call from start to end.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Validation checks | RTFPC | Range, Type, Format, Presence, Check digit |
| 2 | Database terms | TRF-PK | Table, Record, Field, Primary Key |
| 3 | Control structures | SSI | Sequence, Selection, Iteration |
| 4 | Network types | Please Lend More Water | PAN, LAN, MAN, WAN |
| 5 | Info security | CIA | Confidentiality, Integrity, Availability |
| 6 | Help-desk steps | GILDSC | Greet, Identify, Listen, Diagnose, Solve, Confirm |

---

## Sources
- Parent syllabus: `../JH_Class-12_Vocational.md` §4
- PSSCIVE/NCERT IT-ITeS student handbook; IT-ITeS Sector Skill Council (NASSCOM) qualification pack
- Information Technology Act, 2000; Digital Personal Data Protection Act, 2023
