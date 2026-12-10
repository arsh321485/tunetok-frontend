---
notes_for: school|DL|Class-12|Science-PCM
board: DBSE / CBSE (Delhi)
level: Class 12 (Senior Secondary / Board)
subject: Computer Science (083)
textbook: CBSE Computer Science (083) curriculum and NCERT Computer Science Class XII
session: 2026-27
units_covered: 3
mnemonic_count: 8
last_written: 2026-10-16
---

# Delhi Class 12 PCM — Computer Science (083): Complete Study Notes

*Based on the syllabus in `../DL_Class-12_Science-PCM.md` · Textbook: CBSE Computer Science (083) curriculum and NCERT Computer Science Class XII*

## How to use these notes

The three units of the syllabus — Computational Thinking and Programming 2, Computer Networks, Database Management — each have their own heading, with every listed sub-topic below it. Each sub-topic gives Definition, Key facts, Rules, a worked example with Python or SQL code, Common errors, and a Mnemonic block where a list or sequence exists. All mnemonics are collected at the end.


---

## Unit 1 — Computational Thinking and Programming – 2


### 1.1 Revision of Class XI Python

**Definition.** **Python** is a high-level, interpreted language using indentation for blocks; revision covers data types, operators, control flow, strings, lists, tuples, dictionaries.

**Key facts**

1. Types: int, float, str, bool, list, tuple, dict, set, None.
2. Mutable: list, dict, set; immutable: int, str, tuple.
3. Loops: for, while; break, continue, pass.
4. Slicing a[start:stop:step]; len(), sorted(), range().

**Rules / formulas**

- Operator precedence: ** , unary, * / // %, + -, comparison, not, and, or.
- // is floor division; % remainder.

**Worked example (code)**

Count vowels in a string.

**Code**

```python
s = "Computer Science"
count = 0
for ch in s.lower():
    if ch in "aeiou":
        count += 1
print(count)   # 6
```

**Common errors**

- Using = instead of ==.
- Forgetting that tuple (5) without comma is an int.


### 1.2 Functions

**Definition.** A **function** is a named block of code that performs a task and optionally returns a value.

**Key facts**

1. Defined with def; called by name; return sends value back (None by default).
2. Types: built-in, module (math, random), user-defined.
3. Docstrings describe purpose.
4. Functions can return multiple values as a tuple.

**Rules / formulas**

- Syntax: def name(params): body; return value.

**Worked example (code)**

Function to find the factorial.

**Code**

```python
def factorial(n):
    f = 1
    for i in range(2, n+1):
        f *= i
    return f
print(factorial(5))  # 120
```

**Common errors**

- Printing instead of returning.
- Calling before definition.


### 1.3 Scope

**Definition.** The **scope** of a name is the region where it is visible: local, enclosing, global, built-in (LEGB).

**Key facts**

1. Local variables exist only inside the function.
2. To modify a global inside a function use the global keyword.
3. Reading a global without assignment needs no keyword.
4. Local name hides global of same name.

**Rules / formulas**

- LEGB lookup order.

**Worked example (code)**

Using global.

**Code**

```python
count = 0
def inc():
    global count
    count += 1
inc(); inc()
print(count)  # 2
```

**Common errors**

- Assigning to a global without declaring it (UnboundLocalError).

> **🧠 Mnemonic — Name lookup order**
> **LEGB**
> L — Local
> E — Enclosing
> G — Global
> B — Built-in
> *Why it sticks:* Lookup goes inside out.


### 1.4 Parameter passing

**Definition.** **Parameters** are names in the definition; **arguments** are values passed. Python passes object references.

**Key facts**

1. Types: positional, keyword, default (must follow non-default), variable-length (*args).
2. Mutable arguments (lists) can be modified in the function; immutable cannot.
3. Default values are evaluated once at definition.

**Rules / formulas**

- Default parameters appear after non-default ones.

**Worked example (code)**

Default and keyword arguments.

**Code**

```python
def power(base, exp=2):
    return base ** exp
print(power(5))       # 25
print(power(2, exp=5)) # 32
```

**Common errors**

- Using a mutable default like [].
- Non-default after default.


### 1.5 Exception handling

**Definition.** An **exception** is a runtime error that disrupts normal flow; handled with try-except.

**Key facts**

1. Common: ZeroDivisionError, ValueError, TypeError, IndexError, KeyError, FileNotFoundError, NameError.
2. Blocks: try, except, else (no exception), finally (always runs).
3. raise throws an exception explicitly.

**Rules / formulas**

- try: ... except ExceptionType: ... else: ... finally: ...

**Worked example (code)**

Safe division.

**Code**

```python
try:
    a = int(input("a: "))
    b = int(input("b: "))
    print(a / b)
except ZeroDivisionError:
    print("Cannot divide by zero")
except ValueError:
    print("Enter integers")
finally:
    print("Done")
```

**Common errors**

- Catching all exceptions with a bare except.
- Placing risky code outside try.

> **🧠 Mnemonic — Try block parts**
> **TEEF**
> T — Try
> E — Except
> E — Else
> F — Finally
> *Why it sticks:* Four keywords in order.


### 1.6 File handling — text, binary and CSV

**Definition.** **File handling** reads and writes files; open(name, mode) returns a file object.

**Key facts**

1. Text modes: r, w, a, r+; binary: rb, wb, ab. Close the file or use with.
2. Text methods: read(), readline(), readlines(), write(), writelines().
3. Binary files use pickle: dump(), load(); seek(), tell().
4. CSV files use the csv module: reader(), writer(), writerow().
5. w erases content; a appends.

**Rules / formulas**

- with open("f.txt", "r") as f: ...

**Worked example (code)**

Write and read a CSV and a binary list.

**Code**

```python
import csv, pickle
with open("s.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Name", "Marks"])
    w.writerow(["Asha", 90])
with open("s.csv") as f:
    for row in csv.reader(f):
        print(row)
with open("d.dat", "wb") as f:
    pickle.dump([1, 2, 3], f)
with open("d.dat", "rb") as f:
    print(pickle.load(f))
```

**Common errors**

- Opening with w and losing data.
- Forgetting newline="" in CSV.
- Reading binary files in text mode.

> **🧠 Mnemonic — File modes**
> **RWA**
> R — Read
> W — Write (overwrites)
> A — Append
> add b for binary, + for both
> *Why it sticks:* "Read, Write, Append".


### 1.7 Data structures — stack, push and pop

**Definition.** A **stack** is a linear LIFO (Last In First Out) structure; **push** inserts at top, **pop** removes from top.

**Key facts**

1. Implemented with list: append() pushes, pop() removes.
2. Operations: push, pop, peek (top), isEmpty, size.
3. Overflow (full) and underflow (empty).
4. Applications: undo, expression evaluation, recursion, parentheses matching.

**Rules / formulas**

- Always use the end of the list as top.

**Worked example (code)**

Stack with push and pop.

**Code**

```python
stack = []
def push(x): stack.append(x)
def pop():
    if not stack:
        return "Underflow"
    return stack.pop()
push(10); push(20)
print(pop())  # 20
```

**Common errors**

- Popping from an empty stack.
- Using pop(0) (that is a queue).

> **🧠 Mnemonic — Stack behaviour**
> **LIFO**
> Last In, First Out
> *Why it sticks:* Think of a stack of plates.


---

## Unit 2 — Computer Networks


### 2.1 Evolution of networking

**Definition.** A **computer network** connects devices to share data and resources.

**Key facts**

1. ARPANET (1969) was the first packet-switching network; it led to the Internet.
2. NSFNET (1986) expanded access; World Wide Web by Tim Berners-Lee (1989-91).
3. Node, bandwidth (bps), data rate.

**Rules / formulas**

- Bandwidth in bits per second.

**Worked example (code)**

A file of 10 MB over 8 Mbps link takes (10 x 8)/8 = 10 s.

**Common errors**

- Saying the Internet and the Web are the same.


### 2.2 Types of networks — PAN, LAN, WAN, MAN

**Definition.** Networks are classified by geographical coverage.

**Key facts**

1. PAN: personal area, within a few metres (Bluetooth).
2. LAN: within a building/campus (up to about 1 km); high speed.
3. MAN: city-wide (cable TV).
4. WAN: country/world-wide (Internet).

**Rules / formulas**

- Range: PAN < LAN < MAN < WAN.

**Worked example (code)**

Wi-Fi in a school building is a LAN.

**Common errors**

- Calling the Internet a MAN.

> **🧠 Mnemonic — Network size order**
> **PLMW**
> P — PAN
> L — LAN
> M — MAN
> W — WAN
> *Why it sticks:* "Please Let My Wi-Fi" in increasing size.


### 2.3 Network devices — modem, hub, switch, repeater, router, gateway

**Definition.** Devices that connect or manage networks.

**Key facts**

1. Modem: converts digital to analog and back.
2. Hub: broadcasts data to all ports.
3. Switch: forwards data to the intended device using MAC address.
4. Repeater: regenerates signal.
5. Router: connects different networks using IP addresses.
6. Gateway: connects networks with different protocols.

**Rules / formulas**

- Switch is smarter than hub.

**Worked example (code)**

Home Wi-Fi router connects the LAN to the ISP.

**Common errors**

- Calling a hub intelligent.


### 2.4 Topologies

**Definition.** **Topology** is the arrangement of nodes in a network.

**Key facts**

1. Bus: single backbone; cheap; failure of cable stops all.
2. Star: central hub/switch; easy fault finding; central failure affects all.
3. Ring: nodes in a circle.
4. Mesh: every node connected to others; reliable but costly.
5. Tree: hierarchical star-bus.

**Rules / formulas**

- Mesh with n nodes needs n(n-1)/2 links.

**Worked example (code)**

Mesh of 5 nodes: 5 x 4/2 = 10 links.

**Common errors**

- Saying star has no single point of failure.


### 2.5 The Internet, URL, protocols

**Definition.** The **Internet** is a global network of networks; a **URL** (Uniform Resource Locator) identifies a resource; **protocols** are rules of communication.

**Key facts**

1. URL: scheme://domain/path (https://www.example.com/index.html).
2. TCP/IP suite; IP address (IPv4: 32-bit, IPv6: 128-bit).
3. HTTP/HTTPS, FTP, SMTP/POP3/IMAP (email), TCP, UDP, VoIP.

**Rules / formulas**

- IPv4: four numbers 0-255.

**Worked example (code)**

https://www.cbse.gov.in/index: scheme https; domain www.cbse.gov.in; path index.

**Common errors**

- Confusing HTTP with HTTPS.


### 2.6 Web services — WWW, HTML, XML, HTTP, domain names

**Definition.** Web services include the **WWW** (collection of web pages), **HTML** (markup for pages), **XML** (self-descriptive data markup), **HTTP** (transfer protocol) and **domain names** (readable names mapped to IP by DNS).

**Key facts**

1. HTML tags describe presentation; XML tags describe data and are user-defined.
2. HTTP is stateless; HTTPS is secure.
3. DNS converts domain name to IP.
4. Web browser, web server, web hosting.
5. Static vs dynamic websites.

**Rules / formulas**

- Domain: www (subdomain) . example (name) . com (TLD).

**Worked example (code)**

<h1>Hello</h1> in HTML; <student><name>Asha</name></student> in XML.

**Common errors**

- Saying HTML is a programming language.


---

## Unit 3 — Database Management


### 3.1 Relational data model

**Definition.** The **relational model** stores data in **relations** (tables) of tuples (rows) and attributes (columns).

**Key facts**

1. Terms: relation, tuple, attribute, domain, degree (number of columns), cardinality (number of rows).
2. Each row is unique; columns have a data type.
3. DBMS provides storage, querying, security.

**Rules / formulas**

- Degree = columns; cardinality = rows.

**Worked example (code)**

Table with 4 columns and 10 rows: degree 4, cardinality 10.

**Common errors**

- Swapping degree and cardinality.


### 3.2 Keys

**Definition.** A **key** uniquely identifies tuples.

**Key facts**

1. Candidate key: minimal set of attributes that uniquely identifies rows.
2. Primary key: chosen candidate key (not NULL, unique).
3. Alternate key: candidate keys not chosen.
4. Foreign key: attribute referring to primary key of another table.
5. Composite key: more than one attribute.

**Rules / formulas**

- Primary key = unique + not null.

**Worked example (code)**

Student(RollNo, AdmNo, Name): RollNo and AdmNo are candidate keys; choose RollNo as primary; AdmNo alternate.

**Common errors**

- Calling every unique column a primary key.

> **🧠 Mnemonic — Keys**
> **CAP-F**
> C — Candidate
> A — Alternate
> P — Primary
> F — Foreign
> *Why it sticks:* Candidates; one becomes Primary, the rest Alternate; Foreign links tables.


### 3.3 SQL — DDL and DML

**Definition.** **DDL** (Data Definition Language) defines structure: CREATE, ALTER, DROP. **DML** (Data Manipulation Language) handles data: INSERT, UPDATE, DELETE, SELECT.

**Key facts**

1. Constraints: PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, FOREIGN KEY, CHECK.
2. Data types: INT, FLOAT, CHAR(n), VARCHAR(n), DATE.
3. WHERE filters rows; LIKE with % and _; IN, BETWEEN, IS NULL.
4. DISTINCT removes duplicates.

**Rules / formulas**

- CREATE TABLE t (...); INSERT INTO t VALUES (...); UPDATE t SET c = v WHERE cond; DELETE FROM t WHERE cond; ALTER TABLE t ADD c type.

**Worked example (code)**

Create and query a table.

**Code**

```python
CREATE TABLE student (
  rollno INT PRIMARY KEY,
  name VARCHAR(30) NOT NULL,
  marks INT);
INSERT INTO student VALUES (1, 'Asha', 90);
UPDATE student SET marks = 95 WHERE rollno = 1;
SELECT name FROM student WHERE marks > 80;
```

**Common errors**

- Forgetting WHERE in UPDATE or DELETE.
- Using = with NULL (use IS NULL).


### 3.4 Joins

**Definition.** A **join** combines rows from two tables on a condition.

**Key facts**

1. Cartesian product: every row with every row (m x n rows).
2. Equi-join: join on equality of common columns.
3. Natural join: automatic join on same-named columns, one copy of common column.
4. Use table aliases and WHERE or JOIN ... ON.

**Rules / formulas**

- SELECT ... FROM A, B WHERE A.k = B.k; or A NATURAL JOIN B.

**Worked example (code)**

Cartesian product of tables with 4 and 5 rows has 20 rows.

**Code**

```python
SELECT s.name, d.dname
FROM student s, dept d
WHERE s.did = d.did;
```

**Common errors**

- Omitting join condition and getting a Cartesian product.


### 3.5 Aggregate functions

**Definition.** **Aggregate functions** compute a single value from a set of rows.

**Key facts**

1. MAX(), MIN(), SUM(), AVG(), COUNT(), COUNT(*).
2. NULLs are ignored except in COUNT(*).
3. Can't be used in WHERE; use HAVING.

**Rules / formulas**

- SELECT AVG(marks) FROM student;

**Worked example (code)**

Highest and average marks.

**Code**

```python
SELECT MAX(marks), AVG(marks), COUNT(*) FROM student;
```

**Common errors**

- Using aggregate in WHERE.


### 3.6 GROUP BY

**Definition.** **GROUP BY** groups rows with the same value so aggregate functions apply per group; **HAVING** filters groups.

**Key facts**

1. Non-aggregated columns in SELECT must appear in GROUP BY.
2. WHERE filters rows before grouping; HAVING after.

**Rules / formulas**

- SELECT c, AGG(x) FROM t GROUP BY c HAVING cond;

**Worked example (code)**

Average marks per class with average above 60.

**Code**

```python
SELECT class, AVG(marks)
FROM student
GROUP BY class
HAVING AVG(marks) > 60;
```

**Common errors**

- Using WHERE with aggregate conditions.


### 3.7 ORDER BY

**Definition.** **ORDER BY** sorts the output rows ascending (ASC, default) or descending (DESC).

**Key facts**

1. Multiple columns allowed.
2. Comes after WHERE, GROUP BY, HAVING.

**Rules / formulas**

- ORDER BY col [ASC|DESC].

**Worked example (code)**

Students by marks descending.

**Code**

```python
SELECT name, marks FROM student ORDER BY marks DESC;
```

**Common errors**

- Putting ORDER BY before WHERE.

> **🧠 Mnemonic — Order of SQL clauses**
> **SFWGHO**
> SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY
> *Why it sticks:* "Some Friends Will Go Home Overnight".


### 3.8 Interface of Python with an SQL database

**Definition.** Python connects to MySQL using a connector library (mysql.connector).

**Key facts**

1. Steps: import, connect(), cursor(), execute(), fetchone()/fetchall()/fetchmany(), commit(), close().
2. rowcount gives rows affected.
3. Use parameterised queries (%s) to avoid SQL injection.
4. Changes (INSERT/UPDATE/DELETE) need commit().

**Rules / formulas**

- con = mysql.connector.connect(host=, user=, password=, database=)

**Worked example (code)**

Fetch all records.

**Code**

```python
import mysql.connector as sql
con = sql.connect(host="localhost", user="root", passwd="x", database="school")
cur = con.cursor()
cur.execute("SELECT * FROM student WHERE marks > %s", (80,))
for row in cur.fetchall():
    print(row)
con.close()
```

**Common errors**

- Forgetting commit() after INSERT.
- Building queries by string concatenation.

> **🧠 Mnemonic — Python–SQL steps**
> **ICCEFC**
> Import, Connect, Cursor, Execute, Fetch, Close
> *Why it sticks:* Six steps in order.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Name lookup order | LEGB | L — Local · E — Enclosing · G — Global · B — Built-in |
| 2 | Try block parts | TEEF | T — Try · E — Except · E — Else · F — Finally |
| 3 | File modes | RWA | R — Read · W — Write (overwrites) · A — Append · add b for binary, + for both |
| 4 | Stack behaviour | LIFO | Last In, First Out |
| 5 | Network size order | PLMW | P — PAN · L — LAN · M — MAN · W — WAN |
| 6 | Keys | CAP-F | C — Candidate · A — Alternate · P — Primary · F — Foreign |
| 7 | Order of SQL clauses | SFWGHO | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 8 | Python–SQL steps | ICCEFC | Import, Connect, Cursor, Execute, Fetch, Close |

---

## Sources

CBSE Computer Science (083) Senior Secondary Curriculum 2026-27; NCERT Computer Science Class XII; parent syllabus `../DL_Class-12_Science-PCM.md` section 3.5.
