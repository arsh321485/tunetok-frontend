---
notes_for: school|HR|Class-12|Vocational
board: BSEH
level: Class 12 (Senior Secondary, NSQF Vocational)
subject: IT-ITeS (Code 930)
textbook: BSEH NSQF syllabus 2025-26; PSSCIVE IT-ITeS Class 12 student handbook
session: 2026-27
mnemonic_count: 11
last_written: 2026-10-17
---

# BSEH Class 12 — IT-ITeS (Code 930): Complete Study Notes
*Based on the syllabus in `../HR_Class-12_Vocational.md` §3.3 · Textbook: BSEH NSQF syllabus 2025-26; PSSCIVE IT-ITeS Class 12 student handbook*

## How to use these notes
Each `##` is a syllabus unit and each `###` a session/sub-topic from the BSEH NSQF syllabus. Every sub-topic follows Definition, Key facts, Rules, Worked example, Common errors; mnemonic blocks are collected in the Master List at the end.

> ⚠️ Unverified — Unit and session names follow BSEH's 2025-26 NSQF document as transcribed in the parent file; no 2026-27 release was found. Content below is general textbook-level knowledge of the sector and may differ in detail from the BSEH/PSSCIVE student handbook.

---

## Unit 1 — Relational Database Management System Concepts (15 marks)

### 1.1 RDBMS concepts
**Definition.** A **database** is an organised collection of related data; a **Relational DBMS** stores data in tables (relations) of rows and columns and links them through keys.
**Key facts**
1. Terms: relation (table), tuple (row/record), attribute (column/field), domain, degree (number of columns), cardinality (number of rows)
2. Keys: candidate key, **primary key** (unique, not NULL), alternate key, **foreign key** (refers to a primary key of another table), composite key
3. Advantages: reduced redundancy, integrity, security, sharing
4. Examples: MySQL, Oracle, PostgreSQL, SQL Server
**Rules**
- A primary key value is unique and never NULL
- A foreign key value must exist in the referenced table or be NULL (referential integrity)
**Worked example.** Table STUDENT(RollNo, Name, Class) has 5 rows and 3 columns, so degree = 3 and cardinality = 5. RollNo is the primary key; if FEE(RollNo, Amount) refers to it, RollNo in FEE is a foreign key.
**Common errors.** Mixing up degree (columns) with cardinality (rows). Believing a table can have two primary keys: it has one, which may be composite.
> **🧠 Mnemonic — Degree vs cardinality**
> **DC**
> D — Degree = columns
> C — Cardinality = rows
> *Why it sticks:* Alphabetically D (columns, down) comes before C (count of rows).

### 1.2 Structured Query Language (SQL)
**Definition.** **SQL** is the standard language for defining, manipulating and querying data in an RDBMS.
**Key facts**
1. **DDL** (CREATE, ALTER, DROP), **DML** (INSERT, UPDATE, DELETE), **DQL** (SELECT), **DCL** (GRANT, REVOKE), **TCL** (COMMIT, ROLLBACK)
2. Data types: INT, FLOAT, CHAR(n), VARCHAR(n), DATE
3. Constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, DEFAULT, CHECK
4. Clauses: WHERE, ORDER BY, GROUP BY, HAVING, DISTINCT, LIKE, BETWEEN, IN
**Rules**
- SELECT columns FROM table WHERE condition ORDER BY column [ASC/DESC]
- LIKE uses % (any number of characters) and _ (exactly one)
- HAVING filters groups, WHERE filters rows
**Worked example.** SELECT Name FROM STUDENT WHERE Class = 12 ORDER BY Name; lists Class 12 names alphabetically. UPDATE STUDENT SET Class = 12 WHERE RollNo = 5; changes one row.
**Common errors.** Omitting WHERE in UPDATE or DELETE, which changes all rows. Using = with NULL: use IS NULL. Using WHERE with aggregate functions: use HAVING.
> **🧠 Mnemonic — SQL command groups**
> **DDL-DML-DQL-DCL-TCL**
> DDL — Define structure (create, alter, drop)
> DML — Modify data (insert, update, delete)
> DQL — Query data (select)
> DCL — Control access (grant, revoke)
> TCL — Transactions (commit, rollback)
> *Why it sticks:* Create the house, move the furniture, look inside, give keys, save the deal.

### 1.3 Functions in SQL
**Definition.** A **function** takes input values and returns a result; **single-row functions** work on each row, **aggregate (group) functions** work on many rows and return one value.
**Key facts**
1. Aggregate: COUNT(), SUM(), AVG(), MIN(), MAX()
2. Math: ROUND(n,d), POWER(x,y), MOD(x,y)
3. String: UPPER(), LOWER(), LENGTH(), LEFT(), RIGHT(), SUBSTR(), TRIM(), CONCAT()
4. Date: NOW(), CURDATE(), YEAR(), MONTH()
5. COUNT(*) counts rows including NULLs; COUNT(column) ignores NULLs
**Rules**
- Aggregate functions ignore NULL (except COUNT(*))
- GROUP BY groups rows before aggregation
**Worked example.** Marks 40, 60, 80: AVG = (40+60+80)/3 = 60; SUM = 180; MAX = 80; ROUND(60.567,1) = 60.6; UPPER('sql') = 'SQL'.
**Common errors.** Using aggregate in WHERE; counting NULLs with COUNT(column).
> **🧠 Mnemonic — Aggregate functions**
> **SCAMM**
> S — SUM
> C — COUNT
> A — AVG
> M — MIN
> M — MAX
> *Why it sticks:* SCAMM, five group functions.

---

## Unit 2 — Advanced Python Programming (10 marks)

### 2.1 File handling in Python
**Definition.** **File handling** is reading from and writing to files stored on disk so that data persists after a program ends.
**Key facts**
1. open(filename, mode) returns a file object; close() releases it; the **with** statement closes automatically
2. Modes: r (read), w (write, overwrites), a (append), r+ (read/write), b (binary)
3. Methods: read(), readline(), readlines(), write(), writelines()
4. Text file stores characters; binary file stores bytes; csv module for CSV; pickle for object serialisation
**Rules**
- w mode erases existing content
- Use with open('f.txt','r') as f: to avoid forgetting close()
**Worked example.** with open('notes.txt','w') as f: f.write('Hello\n') then with open('notes.txt','r') as f: print(f.read()) prints Hello.
**Common errors.** Using w when append (a) was needed, which deletes data. Forgetting that readlines() returns a list and keeps the newline characters.
> **🧠 Mnemonic — File modes**
> **RWA**
> R — Read
> W — Write (wipe)
> A — Append (add at end)
> *Why it sticks:* Read, Wipe, Add.

### 2.2 Exception handling in Python
**Definition.** An **exception** is a runtime error that disrupts normal flow; **exception handling** catches it to keep the program running.
**Key facts**
1. Common exceptions: ZeroDivisionError, ValueError, TypeError, NameError, IndexError, KeyError, FileNotFoundError, IOError
2. Structure: try, except, else, finally
3. raise triggers an exception deliberately
4. A syntax error is found before running; an exception occurs while running
**Rules**
- try: risky code; except ExceptionType: handler; else: runs if no exception; finally: always runs
**Worked example.** try: x = int(input()); print(10/x) except ValueError: print('Enter a number') except ZeroDivisionError: print('Cannot divide by zero') finally: print('Done'). Input 0 prints the zero message and then Done.
**Common errors.** A bare except hides bugs. Putting handlers in the wrong order. Thinking finally runs only on error.
> **🧠 Mnemonic — try-block parts**
> **TEEF**
> T — Try
> E — Except
> E — Else
> F — Finally
> *Why it sticks:* TEEF, like teeth that catch errors.

### 2.3 Implementing data structures using Python
**Definition.** A **data structure** organises data for efficient access; common ones are the **stack** (LIFO), **queue** (FIFO), list, tuple, dictionary and set.
**Key facts**
1. Stack operations: push, pop, peek, isEmpty, using list.append() and list.pop()
2. Queue operations: enqueue, dequeue, using append() and pop(0)
3. List is mutable, tuple immutable, dictionary stores key-value pairs, set stores unique elements
**Rules**
- Stack: last in, first out
- Queue: first in, first out
- pop() on an empty list raises IndexError
**Worked example.** Push 10, 20, 30 on a stack then pop: the result is 30, leaving [10, 20]. In a queue the first dequeue gives 10.
**Common errors.** Confusing LIFO with FIFO; popping from an empty structure without checking.
> **🧠 Mnemonic — Stack vs queue**
> **LIFO-FIFO**
> LIFO — Last In First Out is a stack of plates
> FIFO — First In First Out is a queue at a ticket counter
> *Why it sticks:* Picture plates and a line of people.

---

## Unit 3 — Software Engineering (15 marks)

### 3.1 Software engineering concepts
**Definition.** **Software engineering** is the systematic, disciplined application of engineering principles to the design, development, testing and maintenance of software.
**Key facts**
1. SDLC phases: requirement analysis, design, coding, testing, deployment, maintenance
2. Models: waterfall, iterative, spiral, agile
3. Characteristics of good software: correctness, reliability, efficiency, usability, maintainability, portability
4. Documentation and version control are part of engineering
**Rules**
- Waterfall is sequential with no going back; agile delivers in short iterations (sprints) with feedback
**Worked example.** A school needs a library system. Requirements (issue, return, fines) are gathered, designed, coded, tested, deployed, and later maintained when new rules appear.
**Common errors.** Treating coding as the whole of software engineering; skipping requirements.
> **🧠 Mnemonic — SDLC phases**
> **RD-CT-DM**
> R — Requirements
> D — Design
> C — Coding
> T — Testing
> D — Deployment
> M — Maintenance
> *Why it sticks:* Real Developers Code, Test, Deploy, Maintain.

### 3.2 Software testing
**Definition.** **Software testing** is the process of executing a program to find defects and verify it meets requirements.
**Key facts**
1. Levels: unit, integration, system, acceptance
2. Approaches: black-box (without code knowledge) and white-box (with code knowledge)
3. Alpha testing (by developers/internal) and beta testing (by real users)
4. Bug = a defect; debugging = locating and fixing it
5. Regression testing rechecks old features after changes
**Rules**
- Testing shows presence of defects, not their absence
- Prepare test cases with input, expected output and actual output
**Worked example.** For a function that returns the larger of two numbers, test (3,5)=5, (5,3)=5, (4,4)=4, (-1,-2)=-1; all pass, so unit test is successful.
**Common errors.** Testing only with correct inputs; confusing testing with debugging.
> **🧠 Mnemonic — Testing levels**
> **UISA**
> U — Unit
> I — Integration
> S — System
> A — Acceptance
> *Why it sticks:* Under Intense Scrutiny, Always.

### 3.3 A software project using Python
**Definition.** A **software project** applies SDLC to build a working program, here in Python.
**Key facts**
1. Steps: define problem, plan modules, write code, test, document
2. Use functions, modules, file storage, and exceptions
3. Good practice: meaningful names, comments, version control
**Rules**
- Break the problem into small functions; test each
**Worked example.** A marks-calculator project has functions to input marks, compute total and percentage, and save results to a CSV file.
**Common errors.** Writing everything in one block; no testing.

### 3.4 Contact Management System
**Definition.** A **Contact Management System** (the prescribed project) stores, searches, updates and deletes contact details.
**Key facts**
1. Operations (CRUD): add, view, search, update, delete
2. Data: name, phone, email, address
3. Storage: file (CSV or pickle) or SQL table
4. Menu-driven loop with exception handling
**Rules**
- Validate inputs (phone digits) and handle FileNotFoundError at start
**Worked example.** Contacts stored as dictionary {name: phone}; add: contacts[name]=phone; search: contacts.get(name,'Not found'); delete: del contacts[name]; saved with pickle.dump.
**Common errors.** Not saving changes to the file; no duplicate check.
> ⚠️ Unverified — BSEH's prescribed project specification (fields, storage choice) was not available; the design above is a typical one.
> **🧠 Mnemonic — CRUD**
> **CRUD**
> C — Create
> R — Read
> U — Update
> D — Delete
> *Why it sticks:* Four verbs of every data app.

---

## Unit 4 — Emerging Trends and Social Impact (10 marks)

### 4.1 Emerging trends and new technology
**Definition.** **Emerging technologies** are new or rapidly developing technologies with significant potential impact.
**Key facts**
1. Artificial Intelligence and Machine Learning
2. Internet of Things (IoT)
3. Cloud computing: IaaS, PaaS, SaaS
4. Big data
5. Blockchain
6. Robotics, 3D printing, AR/VR
7. Cloud service models differ in what the provider manages
**Rules**
- Match each technology to its use: IoT for connected devices, cloud for on-demand resources
**Worked example.** A smart agriculture sensor (IoT) sends soil moisture to a cloud server which uses ML to advise irrigation.
**Common errors.** Using AI and ML as exact synonyms: ML is a subset of AI.
> **🧠 Mnemonic — Cloud models**
> **ISP**
> I — IaaS (infrastructure)
> S — SaaS (software)
> P — PaaS (platform)
> *Why it sticks:* Order of control from the bottom up is I, P, S.

### 4.2 Social impact of technology
**Definition.** **Social impact** is the effect of technology on society, positive and negative.
**Key facts**
1. Positive: access to information, e-governance, online education, jobs
2. Negative: cyber crime, privacy loss, digital divide, e-waste, addiction
3. Cyber safety: strong passwords, avoid phishing, update software
4. Indian IT Act, 2000 deals with cyber crime
5. Netiquette and responsible use
6. Digital footprint is permanent
**Rules**
- Do not share OTP; verify before clicking links; recycle e-waste responsibly
**Worked example.** An email asks for bank password to avoid account closure; this is phishing, so delete and report it.
**Common errors.** Using the same password everywhere; ignoring software updates.
> **🧠 Mnemonic — Safe browsing**
> **PAUSE**
> P — Protect passwords
> A — Avoid unknown links
> U — Update software
> S — Secure Wi-Fi
> E — Ethics online
> *Why it sticks:* PAUSE before you click.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 (1.1) | Degree vs cardinality | DC | D — Degree = columns; C — Cardinality = rows |
| 2 (1.2) | SQL command groups | DDL-DML-DQL-DCL-TCL | DDL — Define structure (create, alter, drop); DML — Modify data (insert, update, delete); DQL — Query data (select); DCL — Control access (grant, revoke); TCL — Transactions (commit, rollback) |
| 3 (1.3) | Aggregate functions | SCAMM | S — SUM; C — COUNT; A — AVG; M — MIN; M — MAX |
| 4 (2.1) | File modes | RWA | R — Read; W — Write (wipe); A — Append (add at end) |
| 5 (2.2) | try-block parts | TEEF | T — Try; E — Except; E — Else; F — Finally |
| 6 (2.3) | Stack vs queue | LIFO-FIFO | LIFO — Last In First Out is a stack of plates; FIFO — First In First Out is a queue at a ticket counter |
| 7 (3.1) | SDLC phases | RD-CT-DM | R — Requirements; D — Design; C — Coding; T — Testing; D — Deployment; M — Maintenance |
| 8 (3.2) | Testing levels | UISA | U — Unit; I — Integration; S — System; A — Acceptance |
| 9 (3.4) | CRUD | CRUD | C — Create; R — Read; U — Update; D — Delete |
| 10 (4.1) | Cloud models | ISP | I — IaaS (infrastructure); S — SaaS (software); P — PaaS (platform) |
| 11 (4.2) | Safe browsing | PAUSE | P — Protect passwords; A — Avoid unknown links; U — Update software; S — Secure Wi-Fi; E — Ethics online |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/HR-Haryana/HR_Class-12_Vocational.md`
- BSEH, Class 12th NSQF Skill Subject Syllabus with Question Paper Design (2025-26): https://bseh.org.in/12th-qpdesign-nsqf-202425
- PSSCIVE / NCERT NSQF student handbook for the sector; NSQF, MSDE.
