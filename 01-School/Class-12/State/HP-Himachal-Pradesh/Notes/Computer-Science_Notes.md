---
notes_for: school|HP|Class-12|Commerce
board: HPBOSE
level: Class 12 (+2) Commerce
subject: Computer Science
textbook: NCERT Computer Science (Python), Class XII
session: 2026-27
units_covered: 3
mnemonic_count: 13
last_written: 2026-10-16
---

# HPBOSE Class 12 (+2) — Computer Science: Complete Study Notes

*Based on the syllabus in `../HP_Class-12_Commerce.md` §3.6 · Reported content base: NCERT **Computer Science — Textbook for Class XII** (Python)*

## How to use these notes

Three units (as in the syllabus) are `##` headings; every listed sub-topic is a `###`. Code samples are Python 3 and standard SQL (MySQL flavour). Mnemonic blocks are marked with the brain icon and gathered in the Master List at the end.

> ⚠️ Unverified — HPBOSE's own unit weightage and practical scheme were not retrieved; the sub-topics follow the parent syllabus table.

---

## Unit 1 — Computational Thinking and Programming – 2

### 1.1 Python revision

**Definition.** **Python** is a high-level, interpreted, general-purpose language. Revision covers tokens, data types, operators, control flow, strings, lists, tuples, dictionaries.

**Key facts**
1. Data types: `int`, `float`, `str`, `bool`, `list`, `tuple`, `dict`, `set`. Lists are mutable; tuples and strings are immutable.
2. Operators: arithmetic (`+ - * / // % **`), relational, logical (`and or not`), membership (`in`).
3. Control flow: `if-elif-else`, `for`, `while`, `break`, `continue`.
4. Strings: indexing, slicing `s[a:b:step]`, methods `upper() find() split() join()`.
5. Lists: `append() insert() pop() remove() sort() len()`; dict: `keys() values() items()`.

**Worked example.**
```python
nums = [3, 8, 5]
total = 0
for n in nums:
    total += n
print(total / len(nums))   # 5.333...
```

**Common errors.** Using `=` for comparison; confusing `/` (true division) and `//` (floor division); modifying a tuple.

### 1.2 Functions — scope

**Definition.** A **function** is a named block of reusable code defined with `def`. **Scope** decides where a name is visible: **local** (inside a function), **global** (module-level), plus enclosing and built-in (LEGB rule).

**Rules.** A variable assigned inside a function is local unless declared `global`. Reading a global is allowed; assigning to it requires the `global` keyword.

**Worked example.**
```python
x = 10
def f():
    x = 5          # local x
    print(x)       # 5
f(); print(x)      # 10
```

**Common errors.** Expecting a local assignment to change the global; `UnboundLocalError` when a name is used before assignment in the same function.

> **🧠 Mnemonic — Name lookup order (LEGB)**
> **"Local Elephants Go Bananas"**
> L — Local
> E — Enclosing
> G — Global
> B — Built-in
> *Why it sticks:* Python looks inside-out, from nearest to farthest.

### 1.3 Functions — parameter passing

**Key facts.** **Positional**, **keyword**, **default** and **variable-length** (`*args`, `**kwargs`) parameters. Parameters = names in the definition; arguments = values passed. Default parameters must come after non-default ones. Mutable arguments (lists) are changed in place; immutable ones are not.

**Worked example.**
```python
def power(base, exp=2):
    return base ** exp
print(power(3))        # 9
print(power(2, 5))     # 32
print(power(exp=3, base=2))   # 8
```

**Common errors.** Placing a default parameter before a required one; passing too few arguments.

### 1.4 Functions — return values

**Key facts.** `return` sends a value back and ends the function; a function without `return` gives `None`; multiple values are returned as a **tuple**.

**Worked example.**
```python
def stats(a, b):
    return a + b, a * b
s, p = stats(3, 4)     # s=7, p=12
```

**Common errors.** Printing instead of returning; code after `return` is never executed.

### 1.5 Exception handling

**Definition.** An **exception** is a run-time error that disturbs normal flow. **Exception handling** catches it using `try … except … else … finally`.

**Key facts.** Common exceptions: `ZeroDivisionError`, `ValueError`, `TypeError`, `IndexError`, `KeyError`, `NameError`, `FileNotFoundError`, `IOError`. `else` runs if no exception occurs; `finally` always runs. `raise` triggers an exception; `assert` checks a condition.

**Worked example.**
```python
try:
    n = int(input("Number: "))
    print(10 / n)
except ZeroDivisionError:
    print("Cannot divide by zero")
except ValueError:
    print("Enter digits only")
finally:
    print("Done")
```

**Common errors.** A bare `except:` hides real bugs; ordering a general `Exception` clause before specific ones.

> **🧠 Mnemonic — try-block parts**
> **"Try, Except, Else, Finally"** → "**T**ry **E**very **E**xit **F**ully".
> T — code that may fail; E — handler; E — runs if no error; F — always runs.
> *Why it sticks:* the keywords appear in this order in the code.

### 1.6 File handling — text files

**Definition.** A **file** stores data on disk. A **text file** stores characters; each line ends with the end-of-line (EOL) character.

**Rules.** Open: `f = open("data.txt", "r")`. Modes: `r` (read), `w` (write, truncates), `a` (append), `r+`, `w+`, `a+`. Methods: `read()`, `readline()`, `readlines()`, `write()`, `writelines()`, `close()`. Best practice: `with open(...) as f:` (auto-close).

**Worked example.**
```python
with open("notes.txt", "w") as f:
    f.write("Hello\n")
with open("notes.txt") as f:
    for line in f:
        print(line.strip())
```

**Common errors.** Forgetting `close()`; using `"w"` when `"a"` is meant (erases existing content).

### 1.7 File handling — binary files

**Definition.** A **binary file** stores data as bytes (any Python object) using the `pickle` module (`dump()`, `load()`).

**Worked example.**
```python
import pickle
rec = {"roll": 1, "name": "Asha"}
with open("stu.dat", "wb") as f:
    pickle.dump(rec, f)
with open("stu.dat", "rb") as f:
    print(pickle.load(f))
```

**Key facts.** Modes `rb`, `wb`, `ab`, `rb+`; `seek()` and `tell()` move/report the file pointer; reading past the end raises `EOFError`.

**Common errors.** Opening in text mode; not catching `EOFError`.

### 1.8 File handling — CSV files

**Definition.** A **CSV (comma-separated values)** file stores tabular data as text with values separated by commas; handled by the `csv` module (`reader`, `writer`, `writerow`, `writerows`).

**Worked example.**
```python
import csv
with open("m.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Name", "Marks"])
    w.writerow(["Ravi", 82])
with open("m.csv") as f:
    for row in csv.reader(f):
        print(row)
```

**Common errors.** Forgetting `newline=""` (blank lines on Windows); treating numbers as ints (all values are strings when read).

> **🧠 Mnemonic — File modes**
> **"R reads, W wipes, A appends"** (add `b` for binary, `+` for read-and-write).
> *Why it sticks:* three one-word actions that remember the behaviour of each mode.

### 1.9 Data structures — stacks, push and pop using lists

**Definition.** A **stack** is a linear data structure that follows **LIFO (Last In First Out)**; insertion (**push**) and deletion (**pop**) happen at one end (the **top**).

**Key facts.** Operations: push, pop, peek (top item), isEmpty, size. Overflow: pushing on a full stack (fixed size); underflow: popping from an empty stack. Applications: undo, reversing a string, expression evaluation, parenthesis matching.

**Worked example.**
```python
stack = []
def push(x): stack.append(x)
def pop():
    if not stack:
        return "Underflow"
    return stack.pop()
push(10); push(20); push(30)
print(pop())   # 30
print(stack)   # [10, 20]
```

**Common errors.** Popping from an empty list (IndexError); using `pop(0)` (removes the front → a queue, not a stack).

> **🧠 Mnemonic — Stack behaviour**
> **"Plate pile: Last on, First off" (LIFO)**
> *Why it sticks:* the top plate you added last is the first you remove.

---

## Unit 2 — Computer Networks

### 2.1 Evolution of networking

**Key facts.** **ARPANET** (1969, US Department of Defence) was the first packet-switching network; **NSFNET** (1986); the **Internet** evolved as a network of networks using TCP/IP; the **World Wide Web** was proposed by Tim Berners-Lee (1989–91). Interconnection of computers lets them share resources and information.

### 2.2 Channel, bandwidth, IP and MAC address

**Definition.** **Channel** — the communication path (wired/wireless). **Bandwidth** — the range of frequencies of a channel, and loosely the data capacity; **data rate** is measured in bits per second (bps, Kbps, Mbps, Gbps). **IP address** — a logical address of a device on a network (IPv4: 32 bits, four decimal numbers 0–255 e.g. 192.168.1.1; IPv6: 128 bits). **MAC address** — a 48-bit physical address burned into the NIC, written as six hexadecimal pairs (e.g. 00:1A:2B:3C:4D:5E).

**Rules.** Bandwidth (Hz) vs data rate (bps): units differ. IP can change; MAC is fixed to hardware.

**Common errors.** Mixing 8 bits = 1 byte when converting Mbps to MB/s (divide by 8).

### 2.3 PAN, LAN, MAN, WAN

**Key facts.**
| Network | Area | Example |
|---|---|---|
| PAN (Personal) | A few metres (~10 m) | Bluetooth headphones, phone hotspot |
| LAN (Local) | Building/campus (up to ~1 km) | School computer lab |
| MAN (Metropolitan) | City | Cable TV network |
| WAN (Wide) | Country/world | The Internet |

> **🧠 Mnemonic — Network sizes (smallest to largest)**
> **"Please Let Me Win"** → **P**AN, **L**AN, **M**AN, **W**AN.
> *Why it sticks:* an ascending order of area covered.

### 2.4 Network devices

**Key facts.**
- **Modem**: converts digital ↔ analog signals.
- **Ethernet card (NIC)**: connects a computer to a network; carries the MAC address.
- **Repeater**: regenerates signals to extend range.
- **Hub**: broadcasts data to all ports (simple, unintelligent).
- **Switch**: sends data only to the intended port (uses MAC addresses).
- **Router**: connects different networks and forwards packets using IP addresses.
- **Gateway**: connects networks with different protocols/architectures.
- **Access point (WiFi)**: wireless connection to a wired network.

**Common errors.** Calling a hub "intelligent"; confusing switch (MAC, same network) with router (IP, between networks).

> **🧠 Mnemonic — Device from weakest to smartest**
> **"Repeat, Hub, Switch, Route, Gate"** — Repeater (amplify), Hub (broadcast), Switch (target by MAC), Router (by IP), Gateway (protocol translator).
> *Why it sticks:* each device adds more intelligence.

### 2.5 Topologies

**Key facts.**
- **Bus**: single backbone cable; cheap; failure of backbone stops all.
- **Star**: all nodes connect to a central hub/switch; easy to add/remove; central failure stops all.
- **Tree**: a hierarchy of star networks; scalable.
- **Ring** and **Mesh**: ring — each node connects to two neighbours (single-direction token); mesh — every node connected to every other (reliable, costly).

> **🧠 Mnemonic — Topology and weakness**
> **"Bus breaks at backbone, Star at centre"**
> *Why it sticks:* link each shape to its single point of failure.

### 2.6 Transmission media

**Key facts.**
- **Wired (guided)**: twisted pair (UTP/STP), coaxial cable, optical fibre (fastest, light signals, immune to EMI, costly).
- **Wireless (unguided)**: radio waves, microwaves, infrared, satellite; Bluetooth, WiFi.

**Common errors.** Saying fibre uses electric signals.

### 2.7 Protocols — TCP/IP

**Definition.** **TCP/IP** is the suite of rules for the Internet: **TCP** divides data into packets and reassembles (reliable); **IP** addresses and routes packets.

### 2.8 Protocols — HTTP, HTTPS

**Key facts.** **HTTP** (Hypertext Transfer Protocol) transfers web pages, port 80; **HTTPS** is HTTP over TLS/SSL (encrypted), port 443.

### 2.9 Protocols — FTP

**Key facts.** **FTP** (File Transfer Protocol) transfers files between hosts (port 21).

### 2.10 Protocols — SMTP, POP3

**Key facts.** **SMTP** (Simple Mail Transfer Protocol) sends email (port 25). **POP3** (Post Office Protocol v3) downloads mail from the server to the client (port 110).

### 2.11 Protocols — VoIP

**Key facts.** **VoIP** (Voice over IP) transmits voice as data packets over the Internet (e.g. WhatsApp calls).

> **🧠 Mnemonic — Common protocols**
> **"H-F-S-P-V"** → **H**TTP (web), **F**TP (files), **S**MTP (send mail), **P**OP3 (pick up mail), **V**oIP (voice).
> *Why it sticks:* "Send via SMTP, Pick up via POP".

### 2.12 Web services — WWW

**Definition.** The **World Wide Web (WWW)** is the system of interlinked hypertext documents accessed over the Internet using a browser.

### 2.13 Web services — HTML

**Definition.** **HTML (HyperText Markup Language)** describes the structure of web pages using tags such as `<html>`, `<h1>`, `<p>`, `<a href="...">`, `<img>`. It is a markup language, not a programming language.

### 2.14 Web services — XML

**Definition.** **XML (eXtensible Markup Language)** stores and transports data with user-defined tags (e.g. `<student><name>Ravi</name></student>`); it describes data, while HTML displays it.

### 2.15 Web services — URL

**Definition.** A **URL (Uniform Resource Locator)** is the address of a web resource: `scheme://domain/path`, e.g. `https://www.hpbose.org/index.aspx`.

### 2.16 Web services — domain names

**Definition.** A **domain name** is the human-readable name of a site (e.g. `hpbose.org`); the **DNS (Domain Name System)** translates it into an IP address.

### 2.17 Web services — web hosting

**Definition.** **Web hosting** is the service of storing website files on a server connected to the Internet so that the site can be accessed. Types: shared, dedicated, VPS, cloud hosting.

**Common errors.** Confusing the domain name (address) with web hosting (space on a server).

> **🧠 Mnemonic — Browser request chain**
> **"URL → DNS → IP → Server"** — you type the URL, DNS finds the IP, the server returns the page.
> *Why it sticks:* a four-step arrow chain matches what happens on each click.

---

## Unit 3 — Database Management

### 3.1 Relational data model

**Definition.** The **relational model** stores data in **relations (tables)** made of **tuples (rows/records)** and **attributes (columns/fields)**. A **DBMS** manages the database (e.g. MySQL).

**Key facts**
1. **Domain**: set of permitted values of an attribute. **Degree** = number of attributes; **cardinality** = number of tuples.
2. Properties: each cell holds an atomic value; each row is unique; column order is immaterial.
3. A **schema** is the structure; an **instance** is the data at a moment.

**Worked example.** Table STUDENT(RollNo, Name, Class) with 40 rows → degree 3, cardinality 40.

**Common errors.** Reversing degree and cardinality.

### 3.2 Keys

**Key facts.**
- **Candidate key**: any attribute (set) that can uniquely identify a tuple.
- **Primary key**: the candidate key chosen to identify tuples (unique, not NULL).
- **Alternate key**: candidate keys not chosen as primary.
- **Composite key**: primary key formed from more than one attribute.
- **Foreign key**: an attribute in one table that refers to the primary key of another table (links tables, maintains referential integrity).

**Worked example.** STUDENT(RollNo, AadhaarNo, Name): candidate keys RollNo and AadhaarNo; primary = RollNo; alternate = AadhaarNo. In MARKS(RollNo, Subject, Score), RollNo is a foreign key referring to STUDENT.

**Common errors.** Saying a primary key can be NULL; confusing alternate and foreign keys.

> **🧠 Mnemonic — Keys**
> **"Candidates Pick Alternates; Foreigners Refer"**
> C — Candidate: all possible unique identifiers
> P — Primary: the one picked
> A — Alternate: the ones left out
> F — Foreign: refers to another table's primary key
> *Why it sticks:* an election metaphor — the winner is primary, the runners-up are alternates.

### 3.3 SQL — DDL and DML

**Definition.** **SQL (Structured Query Language)** is the standard language for relational databases. **DDL (Data Definition Language)** defines/alters structure (CREATE, ALTER, DROP). **DML (Data Manipulation Language)** works on the data (INSERT, UPDATE, DELETE, SELECT).

**Key facts.** Data types: `INT`, `FLOAT`, `CHAR(n)`, `VARCHAR(n)`, `DATE`. Constraints: `NOT NULL`, `UNIQUE`, `PRIMARY KEY`, `DEFAULT`, `FOREIGN KEY`, `CHECK`. SQL is not case-sensitive for keywords; statements end with `;`.

### 3.4 CREATE

```sql
CREATE DATABASE school;
USE school;
CREATE TABLE student (
  roll INT PRIMARY KEY,
  name VARCHAR(30) NOT NULL,
  class INT,
  marks FLOAT DEFAULT 0
);
```

### 3.5 ALTER

```sql
ALTER TABLE student ADD COLUMN city VARCHAR(20);
ALTER TABLE student MODIFY name VARCHAR(40);
ALTER TABLE student DROP COLUMN city;
ALTER TABLE student ADD PRIMARY KEY (roll);
```

### 3.6 DROP

```sql
DROP TABLE student;      -- removes structure and data permanently
DROP DATABASE school;
```

**Common errors.** Confusing `DROP` (removes the table) with `DELETE` (removes rows only).

### 3.7 INSERT

```sql
INSERT INTO student VALUES (1, 'Asha', 12, 88.5);
INSERT INTO student (roll, name) VALUES (2, 'Ravi');
```

### 3.8 UPDATE

```sql
UPDATE student SET marks = marks + 5 WHERE class = 12;
```

**Common errors.** Omitting `WHERE` changes every row.

### 3.9 DELETE

```sql
DELETE FROM student WHERE roll = 2;
```

**Common errors.** `DELETE FROM student;` empties the table (but keeps its structure).

### 3.10 SELECT with WHERE / ORDER BY / GROUP BY / HAVING

**Rules.** Clause order: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY …`. `WHERE` filters rows **before** grouping; `HAVING` filters groups **after** grouping. Operators: `=, <>, <, >, BETWEEN, IN, LIKE ('%', '_'), IS NULL, AND, OR, NOT`; `DISTINCT` removes duplicates; `ORDER BY col DESC`.

**Worked example.**
```sql
SELECT class, AVG(marks) AS avg_marks
FROM student
WHERE marks > 40
GROUP BY class
HAVING AVG(marks) > 60
ORDER BY avg_marks DESC;
```
Meaning: from students scoring above 40, group by class, keep classes whose average exceeds 60, and list highest average first.

**Common errors.** Using aggregate functions in `WHERE`; placing `HAVING` before `GROUP BY`.

> **🧠 Mnemonic — SELECT clause order**
> **"Some Friends Walk Giraffes, Handing Out Lettuce"**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> L — LIMIT
> *Why it sticks:* the funny sentence replays the written clause order.

### 3.11 Aggregate functions

**Key facts.** `COUNT(*)`, `COUNT(col)` (ignores NULLs), `SUM()`, `AVG()`, `MAX()`, `MIN()`. Aggregate functions work on a set of values and return a single value; NULLs are ignored (except `COUNT(*)`).

**Worked example.** `SELECT COUNT(*), MAX(marks), MIN(marks) FROM student;`

### 3.12 Joins

**Definition.** A **join** combines rows from two tables.

**Key facts.**
- **Cartesian product** (`FROM A, B`): every row of A with every row of B → degree = dA + dB, cardinality = cA × cB.
- **Equi-join / inner join**: rows with matching values: `SELECT * FROM A, B WHERE A.id = B.id;` or `A INNER JOIN B ON A.id = B.id`.
- **Natural join**: equi-join on same-named attributes, common column shown once: `A NATURAL JOIN B`.

**Worked example.**
```sql
SELECT s.name, m.subject, m.score
FROM student s, marks m
WHERE s.roll = m.roll;
```
If A has 5 rows and B has 4, the Cartesian product has 20 rows.

**Common errors.** Forgetting the join condition (producing the Cartesian product).

### 3.13 Interface of Python with an SQL database

**Definition.** Python connects to MySQL through a connector library (`mysql.connector`).

**Steps.** (1) import the library; (2) `connect()` with host, user, password, database; (3) create a **cursor**; (4) `execute()` the query; (5) fetch results (`fetchone()`, `fetchmany(n)`, `fetchall()`) or `commit()` after INSERT/UPDATE/DELETE; (6) `close()` the connection.

**Worked example.**
```python
import mysql.connector as sql
con = sql.connect(host="localhost", user="root", passwd="pass", database="school")
cur = con.cursor()
cur.execute("INSERT INTO student(roll,name) VALUES (%s,%s)", (3, "Mina"))
con.commit()
cur.execute("SELECT * FROM student")
for row in cur.fetchall():
    print(row)
con.close()
```
`cur.rowcount` gives the number of rows affected/returned.

**Common errors.** Forgetting `commit()`; building the query by string concatenation (risk of SQL injection — use `%s` parameters).

> **🧠 Mnemonic — Python-MySQL steps**
> **"I Connect, Cursor, Execute, Fetch, Close"** → import, connect, cursor, execute, fetch/commit, close.
> *Why it sticks:* the verbs are the code lines in order.

> **🧠 Mnemonic — DDL vs DML commands**
> **"DDL: CAD (Create, Alter, Drop). DML: SIUD (Select, Insert, Update, Delete)"**
> *Why it sticks:* a cad (DDL) builds the structure; SIUD works on the data.

---

## The Computer Science–Accountancy bridge

The parent syllabus notes that SQL and structured record-keeping map to ledger logic: a table is a ledger, a primary key is a voucher number, a join links vouchers to accounts, `SUM()`/`GROUP BY` produce account totals (e.g. `SELECT account, SUM(amount) FROM ledger GROUP BY account;`).

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Name lookup order (LEGB) | "Local Elephants Go Bananas" | L — Local; E — Enclosing; G — Global; B — Built-in; *Why it sticks:* Python looks inside-out, from nearest to farthest. |
| 2 | try-block parts | "Try, Except, Else, Finally" → "Try Every Exit Fully". | T — code that may fail; E — handler; E — runs if no error; F — always runs.; *Why it sticks:* the keywords appear in this order in the code. |
| 3 | File modes | "R reads, W wipes, A appends" (add `b` for binary, `+` for read-and-write). | *Why it sticks:* three one-word actions that remember the behaviour of each mode. |
| 4 | Stack behaviour | "Plate pile: Last on, First off" (LIFO) | *Why it sticks:* the top plate you added last is the first you remove. |
| 5 | Network sizes (smallest to largest) | "Please Let Me Win" → PAN, LAN, MAN, WAN. | *Why it sticks:* an ascending order of area covered. |
| 6 | Device from weakest to smartest | "Repeat, Hub, Switch, Route, Gate" — Repeater (amplify), Hub (broadcast), Switch (target by MAC), Router (by IP), Gateway (protocol translator). | *Why it sticks:* each device adds more intelligence. |
| 7 | Topology and weakness | "Bus breaks at backbone, Star at centre" | *Why it sticks:* link each shape to its single point of failure. |
| 8 | Common protocols | "H-F-S-P-V" → HTTP (web), FTP (files), SMTP (send mail), POP3 (pick up mail), VoIP (voice). | *Why it sticks:* "Send via SMTP, Pick up via POP". |
| 9 | Browser request chain | "URL → DNS → IP → Server" — you type the URL, DNS finds the IP, the server returns the page. | *Why it sticks:* a four-step arrow chain matches what happens on each click. |
| 10 | Keys | "Candidates Pick Alternates; Foreigners Refer" | C — Candidate: all possible unique identifiers; P — Primary: the one picked; A — Alternate: the ones left out; F — Foreign: refers to another table's primary key; *Why it sticks:* an election metaphor — the winner is primary, the runners-up are alternates. |
| 11 | SELECT clause order | "Some Friends Walk Giraffes, Handing Out Lettuce" | S — SELECT; F — FROM; W — WHERE; G — GROUP BY; H — HAVING; O — ORDER BY; L — LIMIT; *Why it sticks:* the funny sentence replays the written clause order. |
| 12 | Python-MySQL steps | "I Connect, Cursor, Execute, Fetch, Close" → import, connect, cursor, execute, fetch/commit, close. | *Why it sticks:* the verbs are the code lines in order. |
| 13 | DDL vs DML commands | "DDL: CAD (Create, Alter, Drop). DML: SIUD (Select, Insert, Update, Delete)" | *Why it sticks:* a cad (DDL) builds the structure; SIUD works on the data. |

---

## Sources

- NCERT, *Computer Science — Textbook for Class XII* (Python, SQL, computer networks).
- Python documentation (file handling, `csv`, `pickle`); MySQL reference for SQL syntax.
- Parent syllabus: `01-School/Class-12/State/HP-Himachal-Pradesh/HP_Class-12_Commerce.md` §3.6.

