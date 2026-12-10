---
notes_for: school|JK|Class-12|Vocational
board: JKBOSE
level: Class 12 (Senior Secondary, NSQF Level 4 Vocational)
subject: IT-ITeS
textbook: PSSCIVE (NCERT) IT-ITeS Level-4 student handbook (indicative; JKBOSE job role not retrieved)
session: 2026-27
mnemonic_count: 7
last_written: 2026-10-17
---

# JKBOSE Class 12 Vocational — IT-ITeS: Complete Study Notes
*Based on the syllabus in `../JK_Class-12_Vocational.md` §3.2 (indicative competency areas) · Textbook: PSSCIVE/NCERT IT-ITeS Level-4 handbook*

## How to use these notes
Each `###` is one indicative Level-4 competency area from §3.2. Blocks: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic (decoded; all collected in the Master List).

> ⚠️ Unverified — the parent file states that no JKBOSE unit-wise syllabus was retrieved for this sector. The competency areas below are the indicative PSSCIVE Level-4 areas from §3.2, treated as provisional; the content is standard sector knowledge and must be checked against the JKBOSE job-role syllabus when obtained. No weightage is asserted.

---

## Part B — Vocational Skills: Indicative Competency Areas

### 1.1 Advanced word processing and spreadsheets

**Definition.** Advanced word processing uses styles, templates, mail merge and tables to produce long documents; a spreadsheet organises data in cells for calculation using formulas and functions.

**Key facts**
1. Word: styles, headers/footers, table of contents, mail merge, track changes.
2. Spreadsheet: cell reference relative (A1), absolute ($A$1), mixed (A$1).
3. Functions: SUM, AVERAGE, COUNT, MAX, MIN, IF, VLOOKUP; charts show trends visually.
4. Sorting and filtering organise data; pivot tables summarise it.

**Rules**
- Every formula begins with `=`.
- Use `$` to lock a reference when copying a formula.

**Worked example.** To total B2:B10 and flag marks above 40: `=SUM(B2:B10)` and `=IF(B2>40,"Pass","Fail")`.

**Common errors.** Forgetting `=`; copying a formula without absolute references; merging cells before sorting.

> **🧠 Mnemonic — Reference types**
> **R-A-M**
> R — Relative (A1, changes on copy)
> A — Absolute ($A$1, fixed)
> M — Mixed (A$1 or $A1)
> *Why it sticks:* Relative moves, Absolute stays, Mixed is half-and-half.

### 1.2 Database concepts

**Definition.** A **database** is an organised collection of related data; a **DBMS** manages it; a relational database stores data in tables of rows and columns.

**Key facts**
1. Table = relation; row = record/tuple; column = field/attribute.
2. **Primary key** uniquely identifies a row; **foreign key** links to another table's primary key.
3. SQL basics: CREATE, INSERT, SELECT, UPDATE, DELETE.
4. Advantages: less redundancy, consistency, shared access, security.

**Rules**
- Primary key values must be unique and not NULL.

**Worked example.** `SELECT name FROM student WHERE marks > 60;` lists names of students above 60.

**Common errors.** Using a non-unique field as primary key; omitting WHERE in UPDATE/DELETE.

> **🧠 Mnemonic — SQL commands**
> **C-I-S-U-D**
> C — Create
> I — Insert
> S — Select
> U — Update
> D — Delete
> *Why it sticks:* CRUD in SQL clothes: Create, Insert, Select, Update, Delete.

### 1.3 Web technology basics

**Definition.** Web technology covers the languages and protocols used to build and deliver web pages: HTML for structure, CSS for style, JavaScript for behaviour.

**Key facts**
1. HTML tags: `<html> <head> <body> <h1> <p> <a> <img> <table>`.
2. CSS selects elements and sets colour, font, layout.
3. Client-server model: browser (client) requests, web server responds over HTTP/HTTPS.
4. A website needs a domain name and hosting.

**Rules**
- HTML tags usually open and close: `<p>…</p>`.

**Worked example.** `<a href="https://example.com">Visit</a>` creates a link.

**Common errors.** Forgetting closing tags; confusing HTML (structure) with CSS (style).

> **🧠 Mnemonic — Web trio**
> **H-C-J**
> H — HTML — Hierarchy/structure (skeleton)
> C — CSS — Clothes/style
> J — JavaScript — Journey/behaviour
> *Why it sticks:* Skeleton, clothes, movement of a body.

### 1.4 Customer relationship management

**Definition.** **CRM** is the practice and software for managing interactions with customers to build loyalty and retain them.

**Key facts**
1. Functions: contact records, enquiry tracking, follow-ups, complaints, feedback.
2. Types: operational, analytical, collaborative.
3. Communication channels: phone, e-mail, chat, social media.
4. Good service: listen, empathise, resolve, follow up.

**Rules**
- Record every interaction and resolve within the stated time.

**Worked example.** A caller reports a billing error: greet, listen, log a ticket, give a resolution time, follow up after fixing.

**Common errors.** Interrupting the customer; promising what cannot be delivered; not logging the call.

> **🧠 Mnemonic — Handling a customer**
> **L-E-R-F**
> L — Listen
> E — Empathise
> R — Resolve
> F — Follow up
> *Why it sticks:* Four steps of a good service call.

### 1.5 Data entry accuracy and productivity standards

**Definition.** Data entry is keying information into a system; **accuracy** is the percentage of correct entries and **productivity** is the speed (key depressions per hour).

**Key facts**
1. Accuracy % = (correct entries / total entries) × 100.
2. Typing speed is measured in words per minute (WPM) or KDPH.
3. Verification: double entry, proofreading, validation rules.
4. Good ergonomics: posture, screen distance, breaks.

**Rules**
- Aim for accuracy first, then speed.

**Worked example.** 150 entries, 3 wrong: (147/150) × 100 = 98%.

**Common errors.** Chasing speed at the cost of errors; skipping verification.

> **🧠 Mnemonic — Data quality**
> **V-A-C**
> V — Validate
> A — Accuracy check
> C — Correct errors
> *Why it sticks:* Validate before you submit.

### 1.6 IT infrastructure support

**Definition.** IT infrastructure support installs, configures and troubleshoots hardware, software and networks for users.

**Key facts**
1. Hardware: CPU, RAM, storage, peripherals; software: OS, applications.
2. Help-desk levels: L1 (basic), L2 (technical), L3 (specialist).
3. Troubleshooting: identify, isolate, fix, test, document.
4. Backup and update routines prevent data loss.

**Rules**
- Always log the ticket and the fix.

**Worked example.** A PC will not boot: check power, cables, RAM seating, then boot order; document the cause.

**Common errors.** Changing several things at once; no backup before repair.

> **🧠 Mnemonic — Troubleshooting**
> **I-I-F-T-D**
> I — Identify
> I — Isolate
> F — Fix
> T — Test
> D — Document
> *Why it sticks:* Doctor’s routine for computers.

### 1.7 Digital documentation and security hygiene

**Definition.** Digital documentation is creating and storing records electronically; **security hygiene** is the habits that protect data and accounts.

**Key facts**
1. Strong passwords, two-factor authentication, regular updates, antivirus, backups.
2. Phishing: fake messages that steal credentials.
3. Follow file naming and version control rules.
4. IT Act, 2000 governs cyber offences in India.

**Rules**
- Never share passwords or click unknown links.

**Worked example.** Name files `Invoice_2026-10_v2.pdf` and keep a backup copy.

**Common errors.** Reusing one password everywhere; ignoring software updates.

> **🧠 Mnemonic — Safe online**
> **S-A-F-E**
> S — Strong passwords
> A — Antivirus and updates
> F — Firewall and backups
> E — Examine links
> *Why it sticks:* Four habits for safety.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Reference types | R-A-M | Relative (A1, changes on copy), Absolute ($A$1, fixed), Mixed (A$1 or $A1) |
| 2 | SQL commands | C-I-S-U-D | Create, Insert, Select, Update, Delete |
| 3 | Web trio | H-C-J | HTML — Hierarchy/structure (skeleton), CSS — Clothes/style, JavaScript — Journey/behaviour |
| 4 | Handling a customer | L-E-R-F | Listen, Empathise, Resolve, Follow up |
| 5 | Data quality | V-A-C | Validate, Accuracy check, Correct errors |
| 6 | Troubleshooting | I-I-F-T-D | Identify, Isolate, Fix, Test, Document |
| 7 | Safe online | S-A-F-E | Strong passwords, Antivirus and updates, Firewall and backups, Examine links |

---

## Sources
- PSSCIVE (NCERT), NSQF Level-4 curricula and student handbooks: https://www.psscive.ac.in/publications/curricula
- Relevant Sector Skill Council occupational standards (general reference)
- Parent syllabus: `../JK_Class-12_Vocational.md` §3.2.
