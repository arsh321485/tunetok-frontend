---
notes_for: school|GJ|Class-12|Vocational
board: GSEB
level: Class 12 (Senior Secondary / Board)
subject: Computer Studies
textbook: Computer Studies (કમ્પ્યુટર અધ્યયન), GSSTB, Standard 12
session: 2026-27
units_covered: 8
mnemonic_count: 26
last_written: 2026-10-16
---

# GSEB Class 12 — Computer Studies: Complete Study Notes

*Based on the syllabus in `../GJ_Class-12_Vocational.md` §3.1 · Textbook: GSSTB Computer Studies, Std 12 (Gujarati / English / Hindi)*

## How to use these notes

Every unit and sub-topic of §3.1 appears as its own heading, in syllabus order. Each gives definition, key facts, rules, a worked example, common errors and (for lists) a 🧠 mnemonic. All mnemonics are collected at the end.

> ⚠️ Unverified — the syllabus file states the unit list is a structural outline, and the prescribed programming language (C, C++, Java, Python or pseudocode) is not confirmed. Code examples below use C-style syntax with plain explanations; the logic transfers to any language. Check the GSSTB textbook for the language of record.

---

## Unit 1 — Programming and Problem Solving

### 1.1 Algorithm and flowchart

**Definition.** An **algorithm** is a finite, ordered, unambiguous sequence of steps that solves a problem. A **flowchart** is the pictorial representation of an algorithm using standard symbols joined by arrows.

**Key facts**
1. Properties of an algorithm: input, output, definiteness, finiteness, effectiveness.
2. Flowchart symbols: oval = start/stop (terminator); parallelogram = input/output; rectangle = process; diamond = decision; arrow = flow; circle = connector.
3. Pseudocode is an English-like halfway form between algorithm and code.

**Rules**
- A flowchart has exactly one Start and at least one Stop; a decision diamond has two exits (Yes/No).

**Worked example.** Algorithm to find the larger of two numbers.
1. Start. 2. Read A, B. 3. If A > B, print A; else print B. 4. Stop.

**Common errors**
- Using a rectangle for a decision; leaving a diamond with only one exit; writing steps that never terminate.

> **🧠 Mnemonic — flowchart symbols**
> **"Oval Starts, Parallelogram Plays I/O, Rectangle Reckons, Diamond Decides"**
> O — Oval: start/stop
> P — Parallelogram: input/output
> R — Rectangle: process
> D — Diamond: decision
> *Why it sticks:* one verb per shape, in the order a program meets them.

### 1.2 Structured problem-solving

**Definition.** **Structured problem-solving** is solving a problem by systematic stages: define, plan, code, test, document.

**Key facts**
1. Stages: problem definition → analysis → algorithm design → coding → testing and debugging → documentation/maintenance.
2. **Top-down design** breaks a problem into smaller modules; each module is solved separately.
3. Structured programming uses only sequence, selection and iteration; avoids unrestricted `goto`.
4. Errors: **syntax** (grammar broken; compiler reports), **logical** (wrong result, no message), **runtime** (crash during run, e.g. divide by zero).

**Worked example.** Problem: average of 3 marks. Input m1, m2, m3 → process avg = (m1+m2+m3)/3 → output avg. Test with 60, 70, 80 → 70.

**Common errors**
- Coding before analysis; mistaking a logical error for a syntax error (the program runs but is wrong).

> **🧠 Mnemonic — problem-solving stages**
> **"Did Anil Answer Correctly, Testing Daily?"**
> D — Define
> A — Analyse
> A — Algorithm
> C — Code
> T — Test
> D — Document
> *Why it sticks:* a question a teacher asks, same order as the stages.

### 1.3 Data types, variables, operators, expressions

**Definition.** A **data type** fixes the kind of value and its storage; a **variable** is a named memory location whose value can change; an **operator** acts on **operands**; an **expression** combines variables, constants and operators to give a value.

**Key facts**
1. Common types (C-style): `int` (whole), `float`/`double` (real), `char` (single character), plus `string` in many languages.
2. Operator classes: arithmetic (`+ - * / %`), relational (`< > <= >= == !=`), logical (`&& || !`), assignment (`=`, `+=`).
3. `%` gives the remainder; integer division discards the fraction (7/2 = 3 in C).
4. Variable names: letters, digits, underscore; cannot start with a digit; cannot be a keyword.

**Rules**
- Precedence (high to low): `!`, then `* / %`, then `+ -`, then relational, then `&&`, then `||`, then `=`. Brackets override.

**Worked example.** Evaluate `x = 10 + 6 / 4 * 2` with ints: 6/4 = 1; 1*2 = 2; 10+2 = 12.

**Common errors**
- Using `=` (assign) instead of `==` (compare); expecting 7/2 = 3.5 with integers.

> **🧠 Mnemonic — operator classes**
> **"All Real Lions Attack"**
> A — Arithmetic
> R — Relational
> L — Logical
> A — Assignment
> *Why it sticks:* a pride of lions attacking in order.

### 1.4 Control structures — sequence, selection, iteration

**Definition.** **Control structures** decide the order of execution: **sequence** (one after another), **selection** (choose a path by a condition) and **iteration** (repeat while a condition holds).

**Key facts**
1. Selection: `if`, `if-else`, nested `if`, `switch`.
2. Iteration: `while` and `for` test the condition first (entry-controlled); `do-while` tests last (exit-controlled, runs at least once).
3. `break` leaves a loop; `continue` skips to the next pass.

**Worked example.** Sum of 1 to 5:
`s = 0; for (i = 1; i <= 5; i++) s = s + i;` → s = 15.

**Common errors**
- Off-by-one in loop bounds (`<` vs `<=`); infinite loop from forgetting to update the counter; stray `;` after `if` or `for`.

> **🧠 Mnemonic — loop types**
> **"Entry: While and For; Exit: Do"**
> While, For — test first (entry-controlled)
> Do-while — test last (exit-controlled)
> *Why it sticks:* "Do first, ask later".

### 1.5 Arrays — one- and two-dimensional

**Definition.** An **array** is a fixed-size collection of elements of the same type stored in contiguous memory and accessed by an index.

**Key facts**
1. One-dimensional: `int a[5];` index 0 to 4.
2. Two-dimensional: `int m[3][4];` 3 rows, 4 columns, 12 elements; element `m[i][j]`.
3. Total elements = rows × columns.
4. Valid index range for size n is 0 to n−1.

**Worked example.** Largest of `a[5] = {4, 9, 2, 7, 5}`: `max = a[0]; for (i=1;i<5;i++) if (a[i] > max) max = a[i];` → 9.

**Common errors**
- Using index n (out of bounds); assuming indexing starts at 1.

> **🧠 Mnemonic — array indexing**
> **"Zero to N-minus-one"**
> Size n has first index 0 and last index n−1.
> *Why it sticks:* the "last" element is always one short of the size.

### 1.6 Functions — definition, call, parameters, return values, scope

**Definition.** A **function** is a named, reusable block of code that performs one task and may return a value.

**Key facts**
1. Parts: return type, name, parameter list, body.
2. **Call** transfers control to the function; **return** sends control (and a value) back.
3. **Formal** parameters are in the definition; **actual** arguments are in the call.
4. **Scope**: local variables exist only inside their function; global variables are visible to all.
5. Call by value passes a copy; the original is unchanged.

**Worked example.** `int sq(int n) { return n*n; }` then `y = sq(5);` → y = 25.

**Common errors**
- Expecting call-by-value to change the caller's variable; using a local variable outside its function.

> **🧠 Mnemonic — function anatomy**
> **"Real Names Produce Beautiful Results"**
> R — Return type
> N — Name
> P — Parameters
> B — Body
> R — Return statement
> *Why it sticks:* reads left to right as a function header.

### 1.7 Strings and string handling

**Definition.** A **string** is a sequence of characters; in C it is a `char` array ending with the null character `'\0'`.

**Key facts**
1. Common operations: length (`strlen`), copy (`strcpy`), join (`strcat`), compare (`strcmp`).
2. `"HELLO"` needs 6 bytes (5 letters + `'\0'`).
3. `strcmp` returns 0 when strings are equal.
4. Higher-level languages (e.g. Python) have built-in string types with `len()`, slicing and `+`.

**Worked example.** Length of "CODE": strlen("CODE") = 4 (the null is not counted); array size needed = 5.

**Common errors**
- Comparing strings with `==` (compares addresses in C); forgetting space for `'\0'`.

> **🧠 Mnemonic — C string functions**
> **"Len, Copy, Cat, Cmp"**
> strlen — length; strcpy — copy; strcat — concatenate; strcmp — compare
> *Why it sticks:* the four verbs map to the four letters after "str".

### 1.8 Recursion in outline

**Definition.** **Recursion** is a function calling itself to solve a smaller instance of the same problem.

**Key facts**
1. Every recursive function needs a **base case** (stops) and a **recursive case** (calls itself with a smaller input).
2. Missing base case causes endless calls and stack overflow.
3. Classic examples: factorial, Fibonacci, sum of n numbers.

**Rules**
- n! = n × (n−1)!, with 0! = 1.

**Worked example.** fact(3) = 3 × fact(2) = 3 × 2 × fact(1) = 3 × 2 × 1 × fact(0) = 6.

**Common errors**
- No base case; recursive call that does not shrink the input.

> **🧠 Mnemonic — recursion parts**
> **"Base stops, Self shrinks"**
> Base case — ends the calls; Self-call with smaller input — moves toward the base.
> *Why it sticks:* a staircase down with a floor at the bottom.

---

## Unit 2 — Object-Oriented Concepts

### 2.1 Class and object

**Definition.** A **class** is a blueprint that defines data (attributes) and functions (methods); an **object** is an instance of a class holding actual values.

**Key facts**
1. One class can create many objects.
2. Objects have **state** (attribute values), **behaviour** (methods) and **identity**.
3. Example: class `Student` (roll, name; `show()`); objects: s1, s2.

**Worked example.** `Student s1;` creates an object; `s1.roll = 5;` sets state; `s1.show();` invokes behaviour.

**Common errors**
- Treating a class as occupying data memory per se; memory is allocated when an object is created.

### 2.2 Encapsulation, abstraction, inheritance, polymorphism

**Definition.** **Encapsulation** binds data and methods in one unit and hides data; **abstraction** shows essential features and hides detail; **inheritance** lets a derived class acquire members of a base class; **polymorphism** lets one name or operation behave differently in different contexts.

**Key facts**
1. Encapsulation: class with private data and public methods.
2. Abstraction: using a phone without knowing circuitry.
3. Inheritance gives reuse: `Car` derived from `Vehicle`.
4. Polymorphism: compile-time (overloading) and run-time (overriding).

**Worked example.** `Area()` overloaded: `Area(r)` for circle, `Area(l, b)` for rectangle — same name, different behaviour.

**Common errors**
- Mixing up encapsulation (hiding data by bundling) and abstraction (hiding complexity of design).

> **🧠 Mnemonic — four pillars of OOP**
> **"A PIE"**
> A — Abstraction
> P — Polymorphism
> I — Inheritance
> E — Encapsulation
> *Why it sticks:* OOP is a pie of four slices.

### 2.3 Constructors

**Definition.** A **constructor** is a special method with the same name as the class that runs automatically when an object is created, to initialise it.

**Key facts**
1. No return type (not even void).
2. Types: default (no arguments), parameterised, copy.
3. A class may have several constructors (overloading).
4. A **destructor** cleans up when the object is destroyed.

**Worked example.** `Student(int r) { roll = r; }` then `Student s(7);` sets roll = 7 at creation.

**Common errors**
- Giving a constructor a return type; calling it like an ordinary method.

### 2.4 Access specifiers

**Definition.** **Access specifiers** control which code may use a class member.

**Key facts**
1. **public** — accessible everywhere.
2. **private** — accessible only inside the class.
3. **protected** — accessible in the class and its derived classes.
4. Default in a C++ `class` is private; in a `struct` it is public.

**Worked example.** A private `balance` with public `deposit()` ensures balance changes only through checked code.

**Common errors**
- Making all data public, defeating encapsulation.

> **🧠 Mnemonic — access levels (widest to narrowest)**
> **"Pub, Pro, Pri"**
> Public — everyone; Protected — class and children; Private — class only
> *Why it sticks:* the "pub" is open to all, "private" is members only.

### 2.5 Comparison with procedural programming

**Definition.** **Procedural programming** organises a program as procedures acting on shared data; **OOP** organises it as interacting objects that own their data.

**Key facts**
1. Approach: procedural is top-down; OOP is bottom-up.
2. Data: procedural data is mostly global and exposed; OOP data is hidden inside objects.
3. Reuse: OOP supports inheritance; procedural reuses via functions.
4. Examples: C (procedural); C++, Java (OOP).

**Common errors**
- Saying OOP is always faster; its advantage is maintainability and reuse, not speed.

---

## Unit 3 — Database Management

### 3.1 Database concepts

**Definition.** A **database** is an organised collection of related data stored so it can be easily accessed, managed and updated.

**Key facts**
1. File systems suffer from redundancy, inconsistency and poor security; databases reduce these.
2. Advantages: controlled redundancy, integrity, sharing, security, backup.
3. Data → processed → information.

**Worked example.** A school keeping Student, Class and Fees records in one linked database rather than three separate spreadsheets.

**Common errors**
- Confusing "data" (raw facts) with "information" (processed meaning).

### 3.2 DBMS and RDBMS

**Definition.** A **DBMS** is software that creates and manages databases; an **RDBMS** is a DBMS that stores data in related tables (relations).

**Key facts**
1. Examples: MySQL, Oracle, PostgreSQL, SQL Server (RDBMS); MS Access.
2. RDBMS is based on E.F. Codd's relational model.
3. Tables are linked through keys.

**Common errors**
- Calling the database and the DBMS the same thing: the DBMS is the software, the database is the data.

### 3.3 Table, record, field, primary key, foreign key

**Definition.** A **table** is rows and columns; a **record** (row/tuple) is one entry; a **field** (column/attribute) is one property; a **primary key** uniquely identifies each record; a **foreign key** is a field that refers to the primary key of another table.

**Key facts**
1. Primary key: unique and not NULL; one per table.
2. Foreign key may repeat and links tables (maintains referential integrity).
3. Degree = number of columns; cardinality = number of rows.

**Worked example.** Table `Student(RollNo PK, Name, ClassID FK)`; `Class(ClassID PK, Teacher)`. ClassID in Student must exist in Class.

**Common errors**
- Choosing a non-unique field (e.g. Name) as primary key.

> **🧠 Mnemonic — database vocabulary**
> **"Tables Have Rows And Columns: Records Run Across, Fields Fall Down"**
> Record = row (across); Field = column (down)
> *Why it sticks:* R-R-Across, F-F-Down.

### 3.4 Normalisation in outline

**Definition.** **Normalisation** is organising tables to reduce redundancy and anomalies by splitting them into smaller related tables.

**Key facts**
1. **1NF**: every field holds a single (atomic) value; no repeating groups.
2. **2NF**: 1NF and no partial dependency on part of a composite key.
3. **3NF**: 2NF and no transitive dependency (non-key depends on non-key).
4. Anomalies removed: insertion, update, deletion.

**Worked example.** A cell "Maths, Physics" violates 1NF; split it into separate rows.

**Common errors**
- Thinking normalisation adds data; it only restructures it.

> **🧠 Mnemonic — normal forms**
> **"The Key, the Whole Key, and Nothing but the Key"**
> 1NF — atomic values (the key identifies a row)
> 2NF — depends on the whole key
> 3NF — depends on nothing but the key
> *Why it sticks:* a courtroom oath.

### 3.5 SQL — DDL and DML; CREATE and INSERT

**Definition.** **SQL** (Structured Query Language) is the standard language of RDBMS. **DDL** defines structure (CREATE, ALTER, DROP); **DML** manipulates data (INSERT, SELECT, UPDATE, DELETE).

**Key facts**
1. Statements end with `;`.
2. Common data types: INT, CHAR(n), VARCHAR(n), DATE, FLOAT.

**Worked example.**
`CREATE TABLE Student (RollNo INT PRIMARY KEY, Name VARCHAR(30), Marks INT);`
`INSERT INTO Student VALUES (1, 'Asha', 82);`

**Common errors**
- Missing quotes around text values; mixing up DDL and DML.

> **🧠 Mnemonic — DDL commands**
> **"CAD" and DML "ISUD"**
> DDL: Create, Alter, Drop
> DML: Insert, Select, Update, Delete
> *Why it sticks:* "CAD" is a drawing tool that defines structure.

### 3.6 SELECT with WHERE, ORDER BY, GROUP BY

**Definition.** `SELECT` retrieves rows; `WHERE` filters rows; `ORDER BY` sorts; `GROUP BY` groups rows for aggregate calculations.

**Key facts**
1. Clause order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.
2. `ORDER BY` default is ascending (ASC); use DESC for descending.
3. `HAVING` filters groups; `WHERE` filters rows before grouping.

**Worked example.** `SELECT Name FROM Student WHERE Marks > 60 ORDER BY Marks DESC;` lists names of those above 60, highest first.

**Common errors**
- Using an aggregate such as COUNT in WHERE (use HAVING).

> **🧠 Mnemonic — SELECT clause order**
> **"Some Friends Walk Giving Hugs Often"**
> S — SELECT; F — FROM; W — WHERE; G — GROUP BY; H — HAVING; O — ORDER BY
> *Why it sticks:* the sentence is in query order.

### 3.7 Aggregate functions

**Definition.** **Aggregate functions** return one value from a set of rows.

**Key facts**
1. COUNT, SUM, AVG, MAX, MIN.
2. They ignore NULLs (except `COUNT(*)`).

**Worked example.** `SELECT AVG(Marks) FROM Student;` for marks 82, 60, 58 gives 66.67.

**Common errors**
- Mixing a plain column with an aggregate without GROUP BY.

### 3.8 UPDATE and DELETE

**Definition.** `UPDATE` changes existing values; `DELETE` removes rows.

**Rules**
- `UPDATE table SET col = value WHERE condition;`
- `DELETE FROM table WHERE condition;`

**Worked example.** `UPDATE Student SET Marks = 90 WHERE RollNo = 1;` changes only roll 1.

**Common errors**
- Omitting WHERE, which changes or deletes every row.
- Confusing DELETE (rows) with DROP (whole table).

### 3.9 JOIN in outline

**Definition.** A **JOIN** combines rows of two tables using a related column.

**Key facts**
1. Inner join returns only matching rows.
2. Without a join condition the result is a Cartesian product (rows × rows).
3. Usually joins a foreign key to a primary key.

**Worked example.** `SELECT Name, Teacher FROM Student, Class WHERE Student.ClassID = Class.ClassID;`

**Common errors**
- Forgetting the join condition and getting a huge, meaningless result.

---

## Unit 4 — Web Technology

### 4.1 Client–server model

**Definition.** In the **client–server model** a **client** (browser) sends requests and a **server** processes them and returns responses.

**Key facts**
1. Request–response over HTTP.
2. Static pages are sent as stored; dynamic pages are generated by server code.
3. A URL has protocol, domain and path: `https://example.com/page.html`.

**Worked example.** Typing a URL: browser asks DNS for the IP, sends an HTTP request, server returns HTML, browser renders it.

**Common errors**
- Thinking the browser is the server; the browser is the client.

### 4.2 HTML — document structure

**Definition.** **HTML** (HyperText Markup Language) describes the structure of a web page using tags.

**Key facts**
1. Skeleton: `<!DOCTYPE html>`, `<html>`, `<head>` (with `<title>`), `<body>`.
2. Most tags come in pairs: `<p>...</p>`; empty tags: `<br>`, `<hr>`, `<img>`.
3. Only `<body>` content appears in the page; `<title>` shows in the tab.

**Worked example.** `<html><head><title>My Page</title></head><body><h1>Hello</h1></body></html>`

**Common errors**
- Putting content in `<head>`; not closing tags.

> **🧠 Mnemonic — HTML skeleton**
> **"HTML: Head then Body"**
> html wraps all; head holds title/meta; body holds visible content
> *Why it sticks:* like a person, head comes above body.

### 4.3 HTML — text formatting, lists, links, images

**Definition.** Formatting tags style text; lists group items; the anchor tag links; the image tag embeds pictures.

**Key facts**
1. Headings `<h1>` (largest) to `<h6>`; `<b>`, `<i>`, `<u>`, `<p>`, `<br>`.
2. Lists: `<ul>` unordered, `<ol>` ordered, `<li>` item.
3. Link: `<a href="url">text</a>`.
4. Image: `<img src="pic.jpg" alt="description">`.

**Worked example.** `<ul><li>Tea</li><li>Milk</li></ul>` gives a bulleted list of two items.

**Common errors**
- Using `href` in `<img>` (it is `src`); omitting `alt`.

> **🧠 Mnemonic — attributes**
> **"Href goes to Anchor, Src goes to Source (image)"**
> a → href; img → src
> *Why it sticks:* "Anchor links, Image sources".

### 4.4 HTML — tables and forms

**Definition.** `<table>` arranges data in rows and columns; `<form>` collects user input.

**Key facts**
1. Table: `<tr>` row, `<th>` heading cell, `<td>` data cell; `colspan`, `rowspan`.
2. Form: `<form action="..." method="post">`; inputs: text, password, radio, checkbox, submit; `<select>`, `<textarea>`.
3. Radio buttons share one `name` so only one is chosen.

**Worked example.** `<table border="1"><tr><th>Name</th></tr><tr><td>Asha</td></tr></table>`

**Common errors**
- Putting `<td>` outside `<tr>`; giving radio buttons different names.

### 4.5 CSS — inline, internal and external styling

**Definition.** **CSS** (Cascading Style Sheets) controls presentation: colours, fonts, spacing, layout.

**Key facts**
1. **Inline**: `style` attribute on one element.
2. **Internal**: `<style>` in `<head>` for one page.
3. **External**: separate `.css` file linked by `<link rel="stylesheet" href="s.css">`; best for many pages.
4. Priority (high to low): inline, internal/external (later wins), browser default.

**Worked example.** `<p style="color:red;">Alert</p>` is inline styling.

**Common errors**
- Using `=` instead of `:` in CSS declarations; forgetting `;`.

> **🧠 Mnemonic — CSS types**
> **"I Insist, E Extends, Internal Inside"**
> Inline — on the tag; Internal — in the head; External — separate file
> *Why it sticks:* the nearer the style to the tag, the higher its priority.

### 4.6 CSS — selectors

**Definition.** A **selector** chooses which elements a rule applies to.

**Key facts**
1. Element: `p { }`; class: `.note { }`; id: `#top { }`.
2. Group: `h1, h2 { }`.
3. A class can be reused; an id must be unique per page.

**Worked example.** `.note { color: blue; }` applies to `<p class="note">`.

**Common errors**
- Writing `#` for classes and `.` for ids (reversed).

> **🧠 Mnemonic — selector symbols**
> **"Dot = Duplicate (class), Hash = Hero (id)"**
> `.` class — can repeat; `#` id — one only
> *Why it sticks:* hash singles out one hero.

### 4.7 Introduction to JavaScript

**Definition.** **JavaScript** is a client-side scripting language that makes pages interactive.

**Key facts**
1. Placed in `<script>...</script>`.
2. Variables: `var`, `let`, `const`; operators as in C; functions: `function f() { }`.
3. Events: `onclick`, `onload`, `onmouseover`, `onchange`.
4. Output: `alert()`, `document.write()`, `console.log()`.

**Worked example.** `<button onclick="alert('Hi')">Click</button>` shows a pop-up on click.

**Common errors**
- Confusing JavaScript with Java; they are different languages.

### 4.8 Web hosting and domains

**Definition.** **Web hosting** is renting server space to make a site available online; a **domain name** is the human-readable address, translated to an IP by **DNS**.

**Key facts**
1. Domain endings: .com, .org, .in, .gov.in, .edu.
2. Hosting types: shared, VPS, dedicated, cloud.
3. Site must be uploaded (e.g. via FTP) to the host.

**Common errors**
- Treating domain and hosting as the same: the domain is the address, hosting is the house.

---

## Unit 5 — Networking and Communication

### 5.1 Network types — LAN, MAN, WAN, PAN

**Definition.** Networks are classified by area: **PAN** (personal, ~1–10 m), **LAN** (building/campus), **MAN** (city), **WAN** (country/world).

**Key facts**
1. PAN: Bluetooth between phone and earbuds.
2. LAN: school computer lab; high speed, privately owned.
3. MAN: cable TV or a city bank network.
4. WAN: the Internet.

**Common errors**
- Calling the Internet a LAN; the Internet is a network of networks (WAN).

> **🧠 Mnemonic — network size order**
> **"Please Let Me Win"**
> P — PAN; L — LAN; M — MAN; W — WAN (smallest to largest)
> *Why it sticks:* a polite wish in size order.

### 5.2 Topologies

**Definition.** **Topology** is the arrangement of nodes and links.

**Key facts**
1. **Bus**: single backbone; cheap; one break fails all.
2. **Star**: all nodes to a central switch/hub; easy to manage; central failure fails all.
3. **Ring**: each node to two neighbours; data in one direction.
4. **Mesh**: every node linked to every other; reliable but costly (n(n−1)/2 links).
5. **Tree**: hierarchy of stars.

**Worked example.** Full mesh of 5 nodes: 5 × 4 / 2 = 10 links.

**Common errors**
- Saying a star fails if one node fails (only if the hub fails).

> **🧠 Mnemonic — topologies**
> **"Big Strong Rhinos Make Trouble"**
> B — Bus; S — Star; R — Ring; M — Mesh; T — Tree
> *Why it sticks:* a funny scene of rhinos.

### 5.3 Transmission media — guided and unguided

**Definition.** **Guided** media use a physical path (cables); **unguided** media travel through air.

**Key facts**
1. Guided: twisted pair (UTP/STP), coaxial cable, optical fibre (fastest, light signals, immune to EMI).
2. Unguided: radio waves, microwaves, infrared, satellite, Wi-Fi, Bluetooth.

**Common errors**
- Thinking fibre carries electrical signals (it carries light).

### 5.4 Protocols — TCP/IP, HTTP, HTTPS, FTP, SMTP

**Definition.** A **protocol** is a set of rules for communication between devices.

**Key facts**
1. **TCP/IP** — reliable delivery (TCP) and addressing/routing (IP).
2. **HTTP** — web page transfer; **HTTPS** — HTTP secured with TLS/SSL.
3. **FTP** — file transfer.
4. **SMTP** — sending email; POP3/IMAP retrieve email.

**Common errors**
- Saying SMTP receives mail; it sends.

> **🧠 Mnemonic — protocol jobs**
> **"Hot Hens Find Seeds"**
> H — HTTP: web pages
> H — HTTPS: secure web
> F — FTP: files
> S — SMTP: sends mail
> *Why it sticks:* first letters of each protocol with a job.

### 5.5 IP addressing in outline

**Definition.** An **IP address** is a unique number identifying a device on a network.

**Key facts**
1. IPv4: 32 bits, four decimal numbers 0–255, e.g. 192.168.1.1; about 4.3 billion addresses.
2. IPv6: 128 bits in hexadecimal, much larger space.
3. DNS maps domain names to IPs.
4. A **MAC address** is the hardware address burnt into the network card.

**Worked example.** 192.168.1.256 is invalid because 256 > 255.

**Common errors**
- Confusing IP (logical, changeable) with MAC (physical).

### 5.6 Network devices — hub, switch, router, modem

**Definition.** Devices that connect and control network traffic.

**Key facts**
1. **Hub**: broadcasts to all ports.
2. **Switch**: forwards only to the intended port using MAC addresses.
3. **Router**: connects different networks and routes by IP.
4. **Modem**: converts digital to analog and back (modulator–demodulator) for telephone/cable lines.

**Common errors**
- Calling a hub "smart"; it is the switch that is selective.

> **🧠 Mnemonic — device role**
> **"Hubs Shout, Switches Select, Routers Route, Modems Modulate"**
> Hub — to all; Switch — to one; Router — between networks; Modem — signal conversion
> *Why it sticks:* verbs start with same letter as device.

### 5.7 Wireless and mobile networks

**Definition.** **Wireless networks** connect devices without cables; **mobile networks** are cellular systems with base stations.

**Key facts**
1. Wi-Fi (WLAN), Bluetooth (short range), NFC (very short range).
2. Generations: 2G (voice/SMS), 3G (mobile data), 4G (LTE, broadband), 5G (very high speed, low latency).
3. Mobile networks divide area into cells, each served by a tower.

**Common errors**
- Mixing Wi-Fi (local network) with mobile data (cellular).

---

## Unit 6 — Cyber Security and Cyber Law

### 6.1 Threats — malware, virus, worm, trojan, ransomware, phishing, spoofing

**Definition.** **Malware** is malicious software. **Virus** attaches to a file and spreads when it is run; **worm** spreads by itself over networks; **trojan** disguises as useful software; **ransomware** encrypts data and demands payment; **phishing** tricks users into revealing information through fake messages; **spoofing** impersonates a trusted identity (email, IP, website).

**Key facts**
1. Virus needs a host file and user action; worm does not.
2. Trojans do not self-replicate.
3. Other: spyware, adware, keylogger, DoS attack.

**Worked example.** An SMS "Your bank account is blocked, click link" is phishing.

**Common errors**
- Calling every threat a virus.

> **🧠 Mnemonic — threat types**
> **"Very Wicked Thieves Rob People Slowly"**
> V — Virus; W — Worm; T — Trojan; R — Ransomware; P — Phishing; S — Spoofing
> *Why it sticks:* the same order as the syllabus.

### 6.2 Firewalls and antivirus

**Definition.** A **firewall** filters incoming and outgoing network traffic by rules; **antivirus** detects, quarantines and removes malware.

**Key facts**
1. Firewall may be hardware or software.
2. Antivirus uses signature and behaviour detection; needs regular updates.
3. They are complementary, not substitutes.

**Common errors**
- Believing antivirus protects against all threats including phishing.

### 6.3 Encryption and digital signatures in outline

**Definition.** **Encryption** converts plaintext to unreadable ciphertext with a key; a **digital signature** proves who sent a message and that it has not been altered.

**Key facts**
1. Symmetric: same key to encrypt and decrypt (e.g. AES).
2. Asymmetric: public key encrypts, private key decrypts (e.g. RSA).
3. Digital signature: signer uses private key; anyone verifies with the public key.
4. HTTPS uses encryption (padlock icon).

**Common errors**
- Thinking the public key must be kept secret.

### 6.4 Password hygiene

**Definition.** **Password hygiene** is the set of habits that keep credentials secure.

**Key facts**
1. Use long passwords (12+ characters) mixing cases, digits and symbols.
2. Different password for each account; never share; do not write openly.
3. Enable two-factor authentication (2FA); change if breached.
4. Avoid names, birthdays, "123456".

> **🧠 Mnemonic — good passwords**
> **"LUCID"**
> L — Long; U — Unique per account; C — Complex mix; I — Include 2FA; D — Don't share
> *Why it sticks:* a clear-minded user.

### 6.5 IT Act and cybercrime in outline

**Definition.** The **Information Technology Act, 2000** is India's main law on electronic records, digital signatures and cybercrime; **cybercrime** is crime committed using computers or networks.

**Key facts**
1. Gives legal recognition to electronic records and digital signatures.
2. Covers hacking, identity theft, cheating by impersonation, publishing obscene material, data theft.
3. Amended in 2008.
4. Report cybercrime at cybercrime.gov.in or helpline 1930.

> ⚠️ Unverified — exact section numbers and penalty amounts are not stated in the syllabus; verify with the GSSTB textbook before quoting any section.

**Common errors**
- Thinking online offences are outside the law.

### 6.6 Cyber ethics, intellectual property, plagiarism, digital footprint and privacy

**Definition.** **Cyber ethics** is responsible online behaviour; **intellectual property** is creations of the mind protected by law; **plagiarism** is passing off another's work as one's own; a **digital footprint** is the trail of data a user leaves online; **privacy** is control over personal information.

**Key facts**
1. IP types: copyright, patent, trademark.
2. Footprints are active (posts) or passive (cookies, location).
3. Respect licences (open source, Creative Commons); cite sources.
4. Avoid cyberbullying; think before sharing.

**Common errors**
- Believing deleted posts vanish; copies may persist.

---

## Unit 7 — IT Applications and Emerging Technology

### 7.1 e-Governance and Digital India services

**Definition.** **e-Governance** is the use of ICT to deliver government services to citizens, business and government.

**Key facts**
1. Digital India (2015) aims at digital infrastructure, services and literacy.
2. Examples: DigiLocker, UMANG, Aadhaar, e-Courts, passport and tax e-filing, Gujarat's Digital Gujarat portal.
3. Benefits: transparency, speed, reduced corruption, reach.

**Common errors**
- Treating e-governance as only websites; it includes services, data and apps.

### 7.2 e-Commerce and digital payments — UPI, net banking, wallets

**Definition.** **e-Commerce** is buying and selling over the Internet; **digital payments** transfer money electronically.

**Key facts**
1. Models: B2B, B2C, C2C.
2. **UPI**: instant bank-to-bank transfer using a virtual payment address (VPA) and PIN, run by NPCI.
3. Net banking: bank website; wallets: stored value (e.g. Paytm).
4. Never share OTP or UPI PIN.

**Common errors**
- Entering the UPI PIN to receive money (PIN is only for paying).

> **🧠 Mnemonic — e-commerce models**
> **"Bees Build Combs"**
> B2B — business to business; B2C — business to consumer; C2C — consumer to consumer
> *Why it sticks:* all begin with B or C pairs.

### 7.3 Cloud computing — service models in outline

**Definition.** **Cloud computing** delivers computing resources over the Internet on demand, pay as you use.

**Key facts**
1. **IaaS** — infrastructure (virtual servers); **PaaS** — platform to build apps; **SaaS** — ready software (Gmail, Google Docs).
2. Deployment: public, private, hybrid.
3. Benefits: scalability, lower cost, access anywhere.

**Common errors**
- Thinking cloud data is not on any physical machine; it is on provider's servers.

> **🧠 Mnemonic — cloud layers**
> **"I Plan Software"** (bottom to top)
> I — IaaS; P — PaaS; S — SaaS
> *Why it sticks:* infrastructure, then platform, then software on top.

### 7.4 Introduction to AI, machine learning, IoT and big data

**Definition.** **AI** makes machines mimic human intelligence; **ML** lets systems learn from data; **IoT** connects physical devices to the Internet; **big data** is data too large and fast for traditional tools.

**Key facts**
1. ML is a subset of AI.
2. IoT examples: smart bulbs, wearables, smart meters.
3. Big data's 3 Vs: Volume, Velocity, Variety.

**Common errors**
- Treating AI and ML as identical.

### 7.5 Careers in IT

**Definition.** IT careers are jobs in building, running and securing computer systems.

**Key facts**
1. Roles: software developer, web designer, database administrator, network engineer, cyber-security analyst, data analyst, AI/ML engineer, cloud engineer.
2. Routes: BCA, B.Sc. IT, B.Tech CSE, diploma in computer engineering.

---

## Unit 8 — Practical

### 8.1 Programming assignments

**Key facts**
1. Typical tasks: simple calculator, even/odd, factorial, Fibonacci, array sum, string reversal, prime check.
2. Write algorithm, code, sample output.

**Worked example.** Even/odd: `if (n % 2 == 0) print "Even"; else print "Odd";` for 7 gives Odd.

**Common errors**
- Not testing with boundary values (0, negative).

> ⚠️ Unverified — the theory/practical mark split and the exact list of assignments are not published.

### 8.2 Database creation and querying

**Key facts**
1. Create table, insert 5+ records, run SELECT with WHERE, ORDER BY, aggregate, UPDATE, DELETE.
2. Record each query with its output.

**Worked example.** `SELECT COUNT(*) FROM Student WHERE Marks >= 33;` counts passes.

**Common errors**
- Running DELETE or UPDATE without WHERE.

### 8.3 Web page design

**Key facts**
1. A small multi-page site: home, about, table, form, with CSS and an image.
2. Save as `.html`; keep images in the same folder or use correct paths; check in a browser.

**Common errors**
- Broken image or link paths; unclosed tags.

### 8.4 A project with documentation

**Key facts**
1. Typical sections: title, aim, requirement analysis, design (flowchart/ER), code, output screens, testing, conclusion, bibliography.
2. Choose a small, achievable problem (library, billing, student record).

**Common errors**
- Copying code without understanding it; documentation missing test results.

### 8.5 Viva

**Key facts**
1. Questions come from file programs, SQL queries, HTML tags and theory.
2. Be able to explain your own code line by line.

**Common errors**
- Memorising without knowing why the code works.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Flowchart symbols | Oval Starts, Parallelogram Plays I/O… | Oval start/stop; Parallelogram I/O; Rectangle process; Diamond decision |
| 2 | Problem-solving stages | Did Anil Answer Correctly, Testing Daily? | Define, Analyse, Algorithm, Code, Test, Document |
| 3 | Operator classes | All Real Lions Attack | Arithmetic, Relational, Logical, Assignment |
| 4 | Loop types | Entry: While and For; Exit: Do | While/For test first; Do-while tests last |
| 5 | Array indexing | Zero to N-minus-one | Indices run 0 to n−1 |
| 6 | Function anatomy | Real Names Produce Beautiful Results | Return type, Name, Parameters, Body, Return |
| 7 | C string functions | Len, Copy, Cat, Cmp | strlen, strcpy, strcat, strcmp |
| 8 | Recursion parts | Base stops, Self shrinks | Base case ends; recursive call shrinks input |
| 9 | OOP pillars | A PIE | Abstraction, Polymorphism, Inheritance, Encapsulation |
| 10 | Access specifiers | Pub, Pro, Pri | Public, Protected, Private |
| 11 | Database vocabulary | Record Across, Field Down | Record = row; field = column |
| 12 | Normal forms | The Key, the Whole Key, and Nothing but the Key | 1NF atomic, 2NF whole key, 3NF only key |
| 13 | SQL DDL/DML | CAD and ISUD | Create Alter Drop; Insert Select Update Delete |
| 14 | SELECT order | Some Friends Walk Giving Hugs Often | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 15 | HTML skeleton | Head then Body | head above body |
| 16 | HTML attributes | Href-Anchor, Src-Source | a uses href; img uses src |
| 17 | CSS types | Inline, Internal, External | On tag, in head, separate file |
| 18 | CSS selectors | Dot = Duplicate, Hash = Hero | . class; # id |
| 19 | Network size | Please Let Me Win | PAN, LAN, MAN, WAN |
| 20 | Topologies | Big Strong Rhinos Make Trouble | Bus, Star, Ring, Mesh, Tree |
| 21 | Protocols | Hot Hens Find Seeds | HTTP, HTTPS, FTP, SMTP |
| 22 | Network devices | Hubs Shout, Switches Select… | Hub all; Switch one; Router networks; Modem conversion |
| 23 | Threats | Very Wicked Thieves Rob People Slowly | Virus, Worm, Trojan, Ransomware, Phishing, Spoofing |
| 24 | Good passwords | LUCID | Long, Unique, Complex, 2FA Included, Don't share |
| 25 | e-commerce models | Bees Build Combs | B2B, B2C, C2C |
| 26 | Cloud models | I Plan Software | IaaS, PaaS, SaaS |

---

## Sources

- GSSTB, *Computer Studies*, Standard 12 (Gujarati/English/Hindi).
- Parent syllabus: `../GJ_Class-12_Vocational.md` §3.1.
- Information Technology Act, 2000 (amended 2008); Digital India programme; NPCI (UPI).
