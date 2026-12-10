---
notes_for: school|SK|Class-12|Vocational
board: CBSE (Sikkim senior secondary schools are CBSE-affiliated; no Sikkim state board exam at Class 12)
level: Class 12 (Senior Secondary / Board)
subject: Information Technology (802)
textbook: CBSE Information Technology (802) Class XII student handbook, IT-ITeS SSC / NASSCOM aligned
session: 2026-27
mnemonic_count: 23
last_written: 2026-10-19
---

# Sikkim Class 12 Vocational — Information Technology (802): Complete Study Notes

*Based on the syllabus in `../SK_Class-12_Vocational.md` §3.1 · Scheme: Theory 60 + Practical 40 · NSQF Level 4, IT-ITeS SSC*

> **Sikkim scope note.** Sikkim has no autonomous state board at Class 12: its senior secondary schools are CBSE-affiliated, so students sit the CBSE Class XII (AISSCE) examination on the rationalised NCERT syllabus. These notes therefore mirror the CBSE syllabus transcribed in the parent file; there is no Sikkim-specific modification of the content. Vocational trades are delivered under Samagra Shiksha Sikkim (NSQF Level 4) but examined by CBSE. Includes Part A Employability Skills (Level IV), common to every skill subject.

## How to use these notes

Every Part and sub-topic in syllabus §3.1 has its own heading, in syllabus order. Each gives a definition, key facts, rules, a worked example, common errors and a memory trigger. Mnemonics are marked 🧠 and collected in the Master List at the end. SQL is written for MySQL; Java examples are plain Java.

> ⚠️ Unverified — the syllabus notes that the Java unit is "per current CBSE curriculum; some cycles use NetBeans-based GUI programming". Check the 2026-27 curriculum PDF for which version applies.

---

## Part A — Employability Skills

### A.1 Communication skills

**Definition.** **Communication** is the exchange of information, ideas or feelings between a **sender** and a **receiver** through a **channel**, with **feedback** confirming understanding.

**Key facts**
1. Elements: sender, message, encoding, channel, receiver, decoding, feedback.
2. Barriers: physical (noise), language, psychological (stress, prejudice), cultural.
3. Types: verbal (spoken, written) and non-verbal (body language, gestures, tone).
4. Good written communication follows the 7 Cs.

**Rules.** The 7 Cs: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous.

**Worked example.** Rewrite "Send that thing soon." as a clear message: "Please email the monthly sales report to Mr Rao by 5 pm today." (specific item, person, deadline.)

**Common errors.** Assuming the message was understood without feedback; using jargon with a non-technical listener.

> **🧠 Mnemonic — 7 Cs of communication**
> **"Clear Cats Create Content, Cooking Cakes Courteously"**
> Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous
> *Why it sticks:* a silly picture of cats cooking keeps the seven words in order.

### A.2 Self-management

**Definition.** **Self-management** is the ability to control one's emotions, time, behaviour and work habits to reach goals.

**Key facts**
1. Components: self-confidence, self-motivation, time management, grooming and etiquette, stress management, positive attitude.
2. **SMART goals**: Specific, Measurable, Achievable, Relevant, Time-bound.
3. Time management tools: to-do list, priority matrix (urgent vs important), calendar.

**Worked example.** Vague goal: "Learn SQL." SMART goal: "Complete 20 SELECT practice queries by Friday, scoring at least 80% correct."

**Common errors.** Setting goals with no deadline; confusing urgent with important.

> **🧠 Mnemonic — SMART goals**
> **SMART**
> S — Specific
> M — Measurable
> A — Achievable
> R — Relevant
> T — Time-bound
> *Why it sticks:* a goal must be SMART to be worth chasing.

### A.3 ICT basics

**Definition.** **ICT (Information and Communication Technology)** covers all devices, networks and software used to create, store, process, share and communicate information.

**Key facts**
1. Hardware: input (keyboard, mouse, scanner), output (monitor, printer), processing (CPU), storage (HDD, SSD, cloud).
2. Software: system software (OS, drivers) and application software (word processor, browser).
3. Networks: LAN, WAN, Internet; Wi-Fi and Ethernet are common access technologies.
4. Cyber safety: strong passwords, avoid phishing links, keep software updated, respect copyright.

**Worked example.** A strong password mixes upper and lower case, digits and symbols and is long, e.g. a passphrase with symbols, not "password123".

**Common errors.** Reusing one password everywhere; treating all "free download" sites as safe.

> **🧠 Mnemonic — Input-Process-Output-Storage cycle**
> **"IPOS"**
> I — Input
> P — Process
> O — Output
> S — Storage
> *Why it sticks:* every computer task passes through these four stops in order.

### A.4 Entrepreneurship

**Definition.** An **entrepreneur** is a person who identifies a need or opportunity, organises resources and takes the risk of creating and running a business.

**Key facts**
1. Qualities: creativity, risk-taking, leadership, perseverance, decision-making.
2. Steps: idea generation, market research, business plan, arranging finance, launching, review.
3. Sources of finance: own savings, loans, venture capital, government schemes (for example Startup India, Mudra loans).
4. A **business plan** states the idea, target customers, marketing, finances and risks.

**Worked example.** Profit = Revenue - Cost. Sales Rs 50,000, costs Rs 38,000 -> profit Rs 12,000.

**Common errors.** Starting without market research; counting revenue as profit.

> **🧠 Mnemonic — Qualities of an entrepreneur**
> **"CRISP"**
> C — Creative
> R — Risk-taker
> I — Initiative
> S — Self-confident
> P — Perseverant
> *Why it sticks:* an entrepreneur has a CRISP, sharp approach.

### A.5 Green skills

**Definition.** **Green skills** are the knowledge and abilities needed to support environmentally sustainable practices at work and in society.

**Key facts**
1. **Sustainable development** meets present needs without compromising future generations.
2. The 3 Rs: Reduce, Reuse, Recycle.
3. IT-related practices: power-saving modes, e-waste recycling, paperless offices, energy-efficient devices.
4. **E-waste** is discarded electronic equipment (old phones, computers) and must be disposed of through authorised recyclers.

**Worked example.** A school lab switches monitors to sleep mode after 5 minutes and recycles old keyboards through an authorised e-waste collector: this reduces energy use and landfill.

**Common errors.** Throwing batteries and old electronics into ordinary bins.

> **🧠 Mnemonic — 3 Rs**
> **"Reduce, Reuse, Recycle"**
> Reduce use first, Reuse items next, Recycle what is left.
> *Why it sticks:* the order is the priority order.

---

## Part B — Unit 1: Database Management System

### 1.1 RDBMS concepts

**Definition.** A **database** is an organised collection of related data. A **Relational DBMS (RDBMS)** stores data in **tables (relations)** made of rows and columns, and manages it using SQL.

**Key facts**
1. **Table/relation**: rows = **tuples/records**; columns = **attributes/fields**.
2. **Degree** = number of columns; **cardinality** = number of rows.
3. **Primary key**: uniquely identifies each row; cannot be NULL or duplicate.
4. **Candidate key**: any column set that could be the primary key. **Alternate key**: candidate keys not chosen as primary.
5. **Foreign key**: a column that refers to the primary key of another table, linking the two.
6. **Domain**: set of permitted values of an attribute.
7. Examples of RDBMS: MySQL, Oracle, PostgreSQL, SQL Server.

**Worked example.** Table STUDENT(RollNo, Name, Class) with 40 students: degree = 3, cardinality = 40, primary key = RollNo (names can repeat).

**Common errors.** Mixing up degree (columns) and cardinality (rows); allowing NULL in a primary key.

> **🧠 Mnemonic — Degree vs Cardinality**
> **"Card-R: CARDinality = Rows"**
> Degree -> number of columns; Cardinality -> number of rows (C-R)
> *Why it sticks:* "Card" and "R" -> Cardinality = Rows.

### 1.2 MySQL — DDL / DML

**Definition.** **DDL (Data Definition Language)** commands define or change the structure of database objects. **DML (Data Manipulation Language)** commands add, change, delete or retrieve the data inside them.

**Key facts**
1. DDL: CREATE, ALTER, DROP (and TRUNCATE in many textbooks).
2. DML: INSERT, UPDATE, DELETE (and SELECT for retrieval, sometimes grouped as DQL).
3. Common data types: INT, FLOAT, CHAR(n), VARCHAR(n), DATE.
4. Constraints: PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, FOREIGN KEY.

**Rules**
```
CREATE DATABASE school;
USE school;
CREATE TABLE student (rollno INT PRIMARY KEY, name VARCHAR(30) NOT NULL, marks INT);
INSERT INTO student VALUES (1, 'Asha', 85);
UPDATE student SET marks = 90 WHERE rollno = 1;
DELETE FROM student WHERE rollno = 1;
ALTER TABLE student ADD city VARCHAR(20);
DROP TABLE student;
```
UPDATE and DELETE without WHERE affect **all** rows.

**Worked example.** Add a column and fill it:
`ALTER TABLE student ADD city VARCHAR(20);` then `UPDATE student SET city='Delhi' WHERE rollno=2;`

**Common errors.** Forgetting WHERE in DELETE/UPDATE; forgetting quotes around text and date values; confusing DELETE (removes rows) with DROP (removes the whole table).

> **🧠 Mnemonic — DDL vs DML commands**
> **"CAD defines, IUD changes"**
> CAD — Create, Alter, Drop (DDL)
> IUD — Insert, Update, Delete (DML)
> *Why it sticks:* CAD = design drawings (structure); IUD = the data changes.

### 1.3 SELECT with WHERE / ORDER BY / GROUP BY

**Definition.** **SELECT** retrieves rows and columns from one or more tables. **WHERE** filters rows, **ORDER BY** sorts the result, **GROUP BY** groups rows with the same value so aggregates can be applied per group.

**Key facts**
1. `SELECT *` selects all columns; `DISTINCT` removes duplicates.
2. WHERE operators: =, <>, <, >, <=, >=, AND, OR, NOT, BETWEEN, IN, LIKE, IS NULL.
3. LIKE wildcards: `%` = any number of characters; `_` = exactly one character.
4. ORDER BY default is ASC; use DESC for descending.
5. HAVING filters groups (after GROUP BY); WHERE filters rows (before grouping).
6. Clause order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.

**Worked example.** Table student(rollno, name, class, marks). Average marks per class, only for averages above 60, highest first:
```
SELECT class, AVG(marks) FROM student
GROUP BY class HAVING AVG(marks) > 60
ORDER BY AVG(marks) DESC;
```
Names starting with 'A': `SELECT name FROM student WHERE name LIKE 'A%';`

**Common errors.** Using WHERE with an aggregate (use HAVING); writing `= NULL` instead of `IS NULL`; putting clauses in the wrong order.

> **🧠 Mnemonic — Order of SELECT clauses**
> **"Some Fine Women Give Happy Orders"**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* the sentence is the writing order of the query.

### 1.4 Joins (basic)

**Definition.** A **join** combines rows from two or more tables based on a related column, usually primary key = foreign key.

**Key facts**
1. **Cartesian product**: every row of table A paired with every row of table B (rows = m x n). Result of a join with no condition.
2. **Equi-join**: join with an equality condition between columns.
3. **Natural join**: equi-join that automatically matches same-named columns and shows the common column once.
4. Without a join condition, the output is a Cartesian product, which is usually wrong.

**Rules**
```
SELECT s.name, d.dname
FROM student s, dept d
WHERE s.deptno = d.deptno;
-- or: SELECT s.name, d.dname FROM student s JOIN dept d ON s.deptno = d.deptno;
```

**Worked example.** STUDENT has 4 rows and DEPT has 3 rows. Cartesian product = 4 x 3 = 12 rows. Adding `s.deptno = d.deptno` keeps only matching pairs.

**Common errors.** Omitting the join condition (gives m x n rows); ambiguous column names (use table aliases such as s.deptno).

> **🧠 Mnemonic — Join = match the keys**
> **"Foreign Meets Primary"**
> The foreign key of one table is matched to the primary key of the other.
> *Why it sticks:* picture two tables shaking hands through their keys.

### 1.5 Aggregate functions

**Definition.** **Aggregate (group) functions** take a set of values and return a single value.

**Key facts**
1. COUNT(*) counts rows; COUNT(col) counts non-NULL values.
2. SUM(col), AVG(col), MAX(col), MIN(col).
3. Aggregates ignore NULL values (except COUNT(*)).
4. Used with GROUP BY to give one value per group.

**Worked example.** Marks: 80, 70, NULL, 90. COUNT(*) = 4; COUNT(marks) = 3; SUM = 240; AVG = 240/3 = 80; MAX = 90; MIN = 70.

**Common errors.** Expecting AVG to count NULL as zero; mixing a plain column with an aggregate in SELECT without GROUP BY.

> **🧠 Mnemonic — The five aggregates**
> **"CSAMM" — "Cats Sit And Meow Merrily"**
> C — COUNT, S — SUM, A — AVG, M — MAX, M — MIN
> *Why it sticks:* a short sentence with the five initials in order.

---

## Part B — Unit 2: Operating Web-based Applications

### 2.1 Online collaboration

**Definition.** **Online collaboration** is the use of internet tools that let several people work together on shared content or tasks in real time or at different times.

**Key facts**
1. Tools: shared documents (Google Docs, Microsoft 365 online), video conferencing, chat, shared calendars, cloud storage, project boards.
2. **Synchronous** = at the same time (video call). **Asynchronous** = at different times (email, comments).
3. Sharing permissions: view, comment, edit.
4. Version history lets you see and restore earlier drafts.

**Worked example.** A team writes a report in a shared document: the leader gives "edit" access to members and "view" access to the teacher; changes are tracked in version history.

**Common errors.** Giving edit access to everyone; sharing public links for private files.

> **🧠 Mnemonic — Sharing permission levels**
> **"VCE — View, Comment, Edit"**
> V — View only, C — Comment, E — Edit
> *Why it sticks:* ordered from least to most power; "VCE" rises like a ladder.

### 2.2 E-governance and e-commerce applications

**Definition.** **E-governance** is the use of ICT by government to deliver services and information to citizens, businesses and departments. **E-commerce** is buying and selling goods or services over the internet.

**Key facts**
1. E-governance examples: DigiLocker, UMANG, income-tax e-filing, passport and railway online services, GST portal.
2. E-governance models: G2C (government to citizen), G2B (business), G2G (government).
3. E-commerce models: B2B, B2C, C2C (and B2G).
4. Online payment modes: net banking, cards, UPI, wallets.
5. Safe use: check HTTPS padlock, official URLs, never share OTP/PIN.

**Worked example.** Amazon selling to a customer = B2C. A person selling a used phone on OLX = C2C. Citizen applying for a certificate on a state portal = G2C.

**Common errors.** Confusing B2B with B2C; sharing an OTP with a caller claiming to be a "bank official".

> **🧠 Mnemonic — "2" models**
> **"First letter = seller, last letter = buyer"**
> B2C: Business sells to Consumer. C2C: Consumer to Consumer. G2C: Government serves Citizen.
> *Why it sticks:* read left letter as who gives and right letter as who receives.

### 2.3 Web-office suites

**Definition.** A **web-office suite** is a set of office productivity applications — word processor, spreadsheet, presentation — used through a web browser with files stored in the cloud.

**Key facts**
1. Examples: Google Workspace (Docs, Sheets, Slides), Microsoft 365 for the web, Zoho Office.
2. Advantages: no installation, access from any device, automatic saving, easy sharing.
3. Limitations: needs internet, fewer advanced features than desktop versions, privacy depends on the provider.
4. Files can be exported to formats like .docx, .xlsx, .pptx, .pdf.

**Worked example.** To work on a spreadsheet with classmates: create it in a web spreadsheet, click Share, add emails with Editor rights, and use comments for feedback.

**Common errors.** Assuming work is saved offline; losing access by not signing in with the right account.

> **🧠 Mnemonic — Three office apps**
> **"WSP" — Word-processor, Spreadsheet, Presentation**
> W — Docs (text), S — Sheets (numbers), P — Slides (presentations)
> *Why it sticks:* "Write, Sum, Present."

---

## Part B — Unit 3: Fundamentals of Java Programming

### 3.1 Object-oriented basics

**Definition.** **Object-oriented programming (OOP)** designs software as a collection of **objects**, each combining data (attributes) and behaviour (methods). A **class** is the blueprint; an **object** is an instance of a class.

**Key facts**
1. Four pillars: **Encapsulation**, **Abstraction**, **Inheritance**, **Polymorphism**.
2. Encapsulation: bundling data and methods, hiding data using private access.
3. Inheritance: a subclass acquires properties of a superclass (`extends` in Java).
4. Polymorphism: one name, many forms (method overloading and overriding).
5. Abstraction: showing essential features, hiding details.

**Worked example.** Class Car (blueprint) with attributes colour, speed and method accelerate(); `Car c1 = new Car();` creates one object.

**Common errors.** Confusing class with object; saying inheritance means copying code.

> **🧠 Mnemonic — Four pillars of OOP**
> **"A PIE"**
> A — Abstraction
> P — Polymorphism
> I — Inheritance
> E — Encapsulation
> *Why it sticks:* OOP is "a PIE" with four slices.

### 3.2 Data types

**Definition.** A **data type** specifies the kind of value a variable can hold and the memory it uses.

**Key facts**
1. Primitive types: byte (8-bit), short (16), int (32), long (64), float (32), double (64), char (16-bit Unicode), boolean (true/false).
2. Non-primitive (reference) types: String, arrays, classes.
3. Default numeric literal: integer literals are int, decimal literals are double; use `L` for long and `f` for float (e.g. `5L`, `3.5f`).
4. Declaration: `int age = 17;`  `double pi = 3.14;`  `char g = 'A';`  `String s = "Hi";`
5. Type casting: widening is automatic (int -> double); narrowing needs explicit cast `(int) 3.9` gives 3.

**Worked example.** `int a = 7, b = 2; double r = a / b;` gives 3.0 (integer division gives 3). Use `(double) a / b` to get 3.5.

**Common errors.** Using double quotes for char ('A' not "A"); integer division losing the fraction; writing `boolean` values as `True`.

> **🧠 Mnemonic — Integer primitive sizes in bits**
> **"Big Sharks Invite Lazy fish": byte 8, short 16, int 32, long 64**
> B-8, S-16, I-32, L-64 (each doubles)
> *Why it sticks:* each size is double the previous one.

### 3.3 Control flow

**Definition.** **Control flow** statements decide the order in which statements run: **selection** (decisions) and **iteration** (loops).

**Key facts**
1. Selection: `if`, `if-else`, `else if` ladder, `switch`.
2. Iteration: `for`, `while` (entry-controlled), `do-while` (exit-controlled, runs at least once).
3. `break` exits a loop/switch; `continue` skips to the next iteration.
4. Relational operators: ==, !=, <, >, <=, >=; logical: &&, ||, !.

**Rules**
```
for (int i = 1; i <= 5; i++) { sum = sum + i; }
```
`==` compares; `=` assigns.

**Worked example.** Sum of 1 to 5: sum = 1+2+3+4+5 = 15. Loop runs i = 1,2,3,4,5; when i becomes 6 the condition is false and the loop ends.

**Common errors.** Writing `if (a = 5)` instead of `==`; missing `break` in switch causes fall-through; infinite loops by forgetting `i++`.

> **🧠 Mnemonic — Loop structure of `for`**
> **"I-C-U" — Initialise, Condition, Update**
> I — start value, C — test, U — change after each pass
> *Why it sticks:* "I See You" - the three parts inside the brackets, in order.

### 3.4 Arrays

**Definition.** An **array** is a fixed-size collection of elements of the same data type stored in contiguous memory and accessed by an index.

**Key facts**
1. Index starts at **0**; last index = length - 1.
2. Declaration and creation: `int[] a = new int[5];` or `int[] a = {10, 20, 30};`
3. Length: `a.length` (no brackets). Out-of-range access throws `ArrayIndexOutOfBoundsException`.
4. Default values: 0 for numeric, false for boolean, null for objects.

**Worked example.** `int[] m = {40, 55, 62}; int total = 0; for (int i = 0; i < m.length; i++) total += m[i];` total = 157; average = 157 / 3.0 = 52.33.

**Common errors.** Using index = length; confusing `a.length` (array) with `s.length()` (String).

> **🧠 Mnemonic — Array indexing**
> **"Zero to Length-minus-one"**
> First index is 0, last is length - 1.
> *Why it sticks:* an array of 5 seats is numbered 0 to 4 - the first seat is seat zero.

### 3.5 String handling

**Definition.** A **String** is an object representing a sequence of characters; String objects are **immutable**.

**Key facts**
1. Methods: `length()`, `charAt(i)`, `substring(a, b)` (a inclusive, b exclusive), `indexOf(ch)`, `toUpperCase()`, `toLowerCase()`, `trim()`, `concat()`, `equals()`, `equalsIgnoreCase()`, `compareTo()`.
2. `+` joins (concatenates) strings.
3. `==` compares references; use `equals()` to compare content.
4. String index also starts at 0.

**Worked example.** `String s = "COMPUTER";` -> `s.length()` = 8; `s.charAt(3)` = 'P'; `s.substring(0,4)` = "COMP"; `s.indexOf('U')` = 5.

**Common errors.** Comparing strings with `==`; expecting `s.toUpperCase()` to change `s` itself (it returns a new string).

> **🧠 Mnemonic — substring(a, b)**
> **"Start in, stop out"**
> Start index is included; end index is excluded.
> *Why it sticks:* you start inside the room but stop at the door before stepping out.

### 3.6 Classes and methods

**Definition.** A **class** defines attributes (fields) and behaviours (**methods**). A **method** is a named block of code that performs a task and may return a value.

**Key facts**
1. Method syntax: `returnType name(parameters) { ... }`; `void` returns nothing.
2. A **constructor** has the same name as the class and no return type; it initialises objects.
3. **Method overloading**: same name, different parameter lists, in the same class.
4. Access modifiers: public, private, protected, default.
5. `this` refers to the current object; `static` members belong to the class.
6. Entry point: `public static void main(String[] args)`.

**Worked example.**
```
class Rect {
  int l, b;
  Rect(int l, int b) { this.l = l; this.b = b; }
  int area() { return l * b; }
}
// Rect r = new Rect(4, 5); r.area() returns 20
```

**Common errors.** Giving a constructor a return type; forgetting `new`; calling a non-static method from `main` without an object.

> **🧠 Mnemonic — Method signature parts**
> **"Modifier, Return, Name, Parameters"**
> e.g. public int add(int a, int b)
> *Why it sticks:* read left to right: who can use it, what comes back, what it is called, what goes in.

---

## Part B — Unit 4: Work Integrated Learning

### 4.1 Case-based IT problem solving

**Definition.** **Work Integrated Learning** applies classroom IT skills to realistic workplace cases, such as managing a small business's data or building a simple application.

**Key facts**
1. Steps: understand the problem, identify inputs/outputs, design a solution (tables, algorithm), implement, test, document.
2. Cases may combine skills: store data in MySQL, process it with Java, share reports via web-office tools.
3. Good documentation states the problem, the design, test cases and results.

**Worked example.** Case: a library keeps books and members. Design tables BOOK(bookid, title, copies) and MEMBER(memberid, name); a table ISSUE(bookid, memberid, date) links them with foreign keys; query "books issued to member 5" with a join.

**Common errors.** Jumping to code before understanding requirements; skipping test cases.

> **🧠 Mnemonic — Problem-solving steps**
> **"U-I-D-I-T-D"** — **"Under-stand, Identify, Design, Implement, Test, Document"**
> *Why it sticks:* one line that mirrors the real workflow of a developer.

---

## Part C — Practical (40 marks)

### C.1 MySQL exercises

**Definition.** Lab work in which the student creates databases and tables and writes DDL, DML and SELECT queries.

**Key facts**
1. Practise: CREATE/USE database, CREATE TABLE with constraints, INSERT, UPDATE, DELETE, SELECT with WHERE, ORDER BY, GROUP BY/HAVING, aggregates and simple joins.
2. Keep a practical file with the query and its output.

**Worked example.** `SELECT name, marks FROM student WHERE marks BETWEEN 60 AND 80 ORDER BY marks DESC;`

**Common errors.** Missing semicolon; forgetting `USE database`; wrong column names.

> **🧠 Mnemonic — Query-writing check**
> **"Right table, Right columns, Right condition"**
> *Why it sticks:* three questions to ask before pressing Enter.

### C.2 Java / GUI programs

**Definition.** Lab work in which the student writes, compiles and runs Java programs, including GUI forms in an IDE such as NetBeans where the curriculum requires it.

**Key facts**
1. Workflow: write source (.java), compile (javac) to bytecode (.class), run on the JVM (java).
2. Typical programs: sum/average, factorial, prime test, array processing, string operations, simple class with methods.
3. GUI programs use components such as labels, text fields and buttons with event handlers (e.g. a button click).

> ⚠️ Unverified — the exact GUI toolkit (Swing/NetBeans form designer) and the practical list vary by CBSE cycle; check the current curriculum.

**Worked example.** Factorial of 5: `long f = 1; for (int i = 1; i <= 5; i++) f *= i;` gives 120.

**Common errors.** File name not matching the public class name; case-sensitive spelling mistakes (`string` vs `String`).

> **🧠 Mnemonic — Java run cycle**
> **"Write, Compile, Run"**
> .java -> javac -> .class -> JVM
> *Why it sticks:* three verbs, in order.

### C.3 Project and viva

**Definition.** A **project** is a documented piece of work (for example a database plus Java front end, or a web-office based report); the **viva** is an oral examination on the project and syllabus.

**Key facts**
1. The project file typically covers aim, requirements, design, implementation, testing and conclusion.
2. In the viva be ready to explain your queries, code, and design choices.
3. Marks scheme details (split between practical file, project, viva) are set by CBSE each year.

> ⚠️ Unverified — the exact internal split of the 40 practical marks is not stated in the parent syllabus; refer to the official marking scheme.

**Worked example.** Viva question: "Why is rollno the primary key?" Answer: it is unique and never NULL, so it identifies each student.

**Common errors.** Submitting a project you cannot explain; not testing with sample data.

> **🧠 Mnemonic — Project report sections**
> **"A Real Dog Is Totally Cute"**
> A — Aim, R — Requirements, D — Design, I — Implementation, T — Testing, C — Conclusion
> *Why it sticks:* a goofy sentence in report order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | 7 Cs of communication | Clear Cats Create Content, Cooking Cakes Courteously | Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous |
| 2 | SMART goals | SMART | Specific, Measurable, Achievable, Relevant, Time-bound |
| 3 | Computer cycle | IPOS | Input, Process, Output, Storage |
| 4 | Entrepreneur qualities | CRISP | Creative, Risk-taker, Initiative, Self-confident, Perseverant |
| 5 | Green practices | Reduce, Reuse, Recycle | Priority order of the 3 Rs |
| 6 | Degree vs cardinality | Card-R | Cardinality = Rows; Degree = columns |
| 7 | DDL vs DML | CAD / IUD | Create-Alter-Drop; Insert-Update-Delete |
| 8 | SELECT clause order | Some Fine Women Give Happy Orders | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 9 | Joins | Foreign Meets Primary | Match foreign key to primary key |
| 10 | Aggregate functions | CSAMM | COUNT, SUM, AVG, MAX, MIN |
| 11 | Sharing permissions | VCE | View, Comment, Edit |
| 12 | E-commerce/governance models | Seller letter first | B2C, C2C, G2C, etc. |
| 13 | Office apps | WSP | Word-processor, Spreadsheet, Presentation |
| 14 | OOP pillars | A PIE | Abstraction, Polymorphism, Inheritance, Encapsulation |
| 15 | Integer sizes | Big Sharks Invite Lazy fish | byte 8, short 16, int 32, long 64 bits |
| 16 | for loop parts | I-C-U | Initialise, Condition, Update |
| 17 | Array indexing | Zero to Length-minus-one | Index 0 to length - 1 |
| 18 | substring(a,b) | Start in, stop out | Start included, end excluded |
| 19 | Method signature | Modifier, Return, Name, Parameters | Parts of a method header |
| 20 | Problem-solving steps | U-I-D-I-T-D | Understand, Identify, Design, Implement, Test, Document |
| 21 | Query check | Right table, columns, condition | Pre-run checklist |
| 22 | Java run cycle | Write, Compile, Run | .java -> javac -> .class -> JVM |
| 23 | Project report | A Real Dog Is Totally Cute | Aim, Requirements, Design, Implementation, Testing, Conclusion |

---

## Sources

- Parent syllabus: `../SK_Class-12_Vocational.md` (§3.1 Information Technology 802)
- CBSE Academic — Skill Education (Sr. Secondary): https://cbseacademic.nic.in/skill-education.html
- CBSE Senior School Curriculum 2026-27: https://cbseacademic.nic.in/curriculum_2027.html
- Java and MySQL language references (Oracle Java Tutorials; MySQL 8.0 Reference Manual) for syntax.
