---
notes_for: school|JH|Class-12|Commerce
board: JAC
level: Class 12 (Senior Secondary / Board) — Commerce elective
subject: Computer Science
textbook: NCERT Computer Science Class XII (Python pattern)
session: 2026-27
mnemonic_count: 12
last_written: 2026-10-17
---

# JAC Class 12 (I.Com.) — Computer Science: Complete Study Notes
*Based on the syllabus in `../JH_Class-12_Commerce.md` §3.6*

## How to use these notes
The parent file names four areas, each a `##` unit; every named topic is a `###`. Code is Python 3 and MySQL-style SQL. Mnemonics carry the brain symbol and are collected at the end.

> ⚠️ Unverified — the JAC Class 12 Computer Science PDF was unpublished in both 2024-25 and 2026-27 indexes; these notes follow the parent file and the NCERT/CBSE-pattern content.

---

## Unit 1 — Computational Thinking and Programming in Python

### 1.1 Functions

**Definition.** A **function** is a named block of code that performs a task and may return a value; defined with `def`.

**Key facts**
1. Syntax: `def name(parameters): ... return value`.
2. **Parameters** (in definition) vs **arguments** (in call). Types: positional, keyword, default (`def f(a, b=2)`), variable-length (`*args`).
3. **Scope:** local (inside function) vs global; use `global x` to modify a global.
4. A function without `return` returns `None`; it can return multiple values (a tuple).
5. Built-ins: `len()`, `max()`, `sum()`, `range()`; module functions: `math.sqrt()`, `random.randint()`.

**Worked example.**
```python
def area(l, b=1):
    return l * b
print(area(5, 4))   # 20
print(area(5))      # 5
```

**Common errors.** Using a local variable outside its function; placing a default parameter before non-default ones.

> **🧠 Mnemonic — Name-resolution order (scope)**
> **"L-E-G-B"** — "Local, Enclosing, Global, Built-in"
> *Why it sticks:* Python looks from the innermost room outward: "Let Every Girl Beam".

### 1.2 Exception handling

**Definition.** **Exception handling** deals with runtime errors without crashing the program, using `try ... except`.

**Key facts**
1. Common exceptions: `ZeroDivisionError`, `ValueError`, `TypeError`, `NameError`, `IndexError`, `KeyError`, `FileNotFoundError`, `IOError`.
2. Syntax: `try:` risky code; `except ExceptionType:` handler; `else:` runs if no error; `finally:` always runs. `raise` raises an exception; `assert` checks a condition.
3. Syntax errors are caught at compile time; exceptions occur at run time.

**Worked example.**
```python
try:
    x = int(input("n: "))
    print(10 / x)
except ZeroDivisionError:
    print("Cannot divide by zero")
except ValueError:
    print("Enter a number")
finally:
    print("Done")
```

**Common errors.** Using a bare `except` that hides bugs; putting code in `try` that cannot fail.

> **🧠 Mnemonic — try-block family**
> **"T-E-E-F"** — "Try, Except, Else, Finally"
> *Why it sticks:* "Try Everything, Else Finish".

### 1.3 File handling

**Definition.** **File handling** reads/writes data stored in files via `open()`.

**Key facts**
1. Modes: `r` read, `w` write (truncates), `a` append, `r+`, `w+`, `a+`; add `b` for binary (`rb`, `wb`, `ab`).
2. Text methods: `read()`, `readline()`, `readlines()`, `write()`, `writelines()`, `close()`; use `with open(...) as f:` to close automatically.
3. `seek(offset)`, `tell()` for position.
4. **Binary files:** `pickle.dump(obj, f)`, `pickle.load(f)` (import pickle). **CSV:** `csv.reader`, `csv.writer`.
5. Text files store characters (with EOL translation); binary store raw bytes.

**Worked example.**
```python
with open("data.txt", "w") as f:
    f.write("Hello\n")
with open("data.txt") as f:
    print(f.read())
```

**Common errors.** Opening with `w` and losing content; forgetting `b` mode with pickle.

> **🧠 Mnemonic — File modes**
> **"R-W-A"** — "Read, Write (wipes), Append (adds at end)"
> *Why it sticks:* "W" = wipe.

### 1.4 Stacks and queues

**Definition.** A **stack** is a LIFO (last-in, first-out) structure; a **queue** is FIFO (first-in, first-out). Implemented with Python lists.

**Key facts**
1. Stack: **push** (`append`), **pop** (`pop()`), **peek** (`s[-1]`), **isEmpty**; overflow/underflow.
2. Queue: **enqueue** (`append`), **dequeue** (`pop(0)`), front/rear. Deque allows insert/delete at both ends.
3. Applications: stack — undo, bracket matching, recursion; queue — printing jobs, scheduling.
4. Infix to postfix conversion uses a stack.

**Worked example.**
```python
s = []
s.append(1); s.append(2)
print(s.pop())   # 2
q = []
q.append(1); q.append(2)
print(q.pop(0))  # 1
```

**Common errors.** Popping from an empty list (IndexError); confusing front with rear.

> **🧠 Mnemonic — LIFO vs FIFO**
> **"Stack of plates, Queue at a ticket counter"**
> *Why it sticks:* you take the top plate (last put); the first person in line is served first.

---

## Unit 2 — Computer Networks

### 2.1 Types of networks

**Definition.** A **network** is a set of interconnected computers sharing resources.

**Key facts**
1. **PAN** (personal, ~10 m), **LAN** (building/campus, up to ~1 km), **MAN** (city), **WAN** (country/world; Internet).
2. Network terms: node, bandwidth, data rate (bps), switching (circuit, packet).

**Worked example.** A school computer lab is a LAN; Bluetooth earphones form a PAN.

**Common errors.** Calling the Internet a LAN.

> **🧠 Mnemonic — Network types by size**
> **"P-L-M-W"** — "Personal, Local, Metropolitan, Wide"
> *Why it sticks:* "Please Let My Wi-fi".

### 2.2 Topologies

**Definition.** **Topology** is the physical/logical layout of nodes.

**Key facts**
1. **Bus:** single backbone; cheap; one failure can halt network. **Star:** central hub/switch; easy to manage; central failure fatal. **Ring:** circular; data passes node to node. **Mesh:** every node connected to every other (n(n−1)/2 links); reliable, costly. **Tree:** hierarchy of stars.

**Worked example.** 5 nodes in full mesh need 5 × 4 / 2 = 10 links.

**Common errors.** Calling Wi-Fi star without an access point.

### 2.3 Devices

**Key facts**
1. **Modem** (modulates/demodulates), **Hub** (broadcasts to all), **Switch** (forwards by MAC address), **Router** (connects networks, routes by IP), **Gateway** (connects different protocols), **Repeater** (regenerates signal), **Bridge**, **NIC**, **Access point**.

**Worked example.** Home Wi-Fi router connects the LAN to the Internet.

**Common errors.** Confusing hub with switch.

> **🧠 Mnemonic — Devices**
> **"Switch = MAC, Router = IP"**
> *Why it sticks:* switch works inside, router between networks.

### 2.4 Protocols

**Definition.** A **protocol** is a set of rules for communication.

**Key facts**
1. **TCP/IP** (transport + addressing), **HTTP/HTTPS** (web), **FTP** (file transfer), **SMTP** (send mail), **POP3/IMAP** (receive mail), **Telnet/SSH**, **DNS** (name to IP), **VoIP**.
2. IPv4 32-bit; IPv6 128-bit. URL, domain name.
3. Terms: cloud computing, IoT, web server, browser.

**Worked example.** Sending email uses SMTP; reading it uses IMAP/POP3.

**Common errors.** Saying HTTPS is a different protocol; it is HTTP over TLS.

> **🧠 Mnemonic — Mail protocols**
> **"SMTP sends; POP/IMAP pull"**
> *Why it sticks:* S = send.

---

## Unit 3 — Database Management

### 3.1 Relational model

**Definition.** A **relational database** stores data in tables (relations) of rows (tuples) and columns (attributes).

**Key facts**
1. **Degree** = number of columns; **cardinality** = number of rows.
2. **Keys:** primary key (unique, not null), candidate key, alternate key, foreign key (references primary key of another table).
3. **Domain** = set of permitted values.

**Worked example.** A table with 4 columns and 30 rows has degree 4 and cardinality 30.

**Common errors.** Reversing degree and cardinality.

> **🧠 Mnemonic — Degree vs cardinality**
> **"Degree = Down the columns... D for Dimension (columns), C for Count of rows"**
> *Why it sticks:* Degree = columns; Cardinality = rows (counting tuples).

### 3.2 SQL — DDL

**Definition.** **DDL** (Data Definition Language) defines structure: `CREATE`, `ALTER`, `DROP`.

**Key facts**
1. `CREATE DATABASE school; USE school;`
2. `CREATE TABLE student (rollno INT PRIMARY KEY, name VARCHAR(30) NOT NULL, marks FLOAT);`
3. `ALTER TABLE student ADD city VARCHAR(20);` `DROP TABLE student;`
4. Data types: INT, FLOAT, CHAR(n), VARCHAR(n), DATE. Constraints: PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, FOREIGN KEY.

**Worked example.** `ALTER TABLE student ADD COLUMN age INT;`

**Common errors.** Using `DELETE` to remove a table (it deletes rows).

### 3.3 SQL — DML

**Definition.** **DML** (Data Manipulation Language) works with data: `INSERT`, `SELECT`, `UPDATE`, `DELETE`.

**Key facts**
1. `INSERT INTO student VALUES (1,'Asha',87.5);`
2. `SELECT name, marks FROM student WHERE marks > 80 ORDER BY marks DESC;`
3. `UPDATE student SET marks = 90 WHERE rollno = 1;`
4. `DELETE FROM student WHERE rollno = 2;`
5. Clauses: `DISTINCT`, `LIKE '%a%'`, `BETWEEN`, `IN`, `IS NULL`, `GROUP BY`, `HAVING`.
6. Aggregates: `COUNT()`, `SUM()`, `AVG()`, `MAX()`, `MIN()`. Joins: Cartesian product, equi-join.

**Worked example.** `SELECT AVG(marks) FROM student;` returns the mean marks.

**Common errors.** Using `WHERE` with aggregate (use `HAVING`); forgetting `WHERE` in UPDATE/DELETE.

> **🧠 Mnemonic — SQL clause order**
> **"S-F-W-G-H-O"** — "Some Fruits Will Grow Heavy Orange"
> S — SELECT; F — FROM; W — WHERE; G — GROUP BY; H — HAVING; O — ORDER BY
> *Why it sticks:* the order they must be written.

### 3.4 Python–SQL interface

**Definition.** Python connects to MySQL using a connector library (`mysql.connector`).

**Key facts**
1. Steps: import → `connect(host, user, passwd, database)` → `cursor()` → `execute(query)` → fetch (`fetchone()`, `fetchall()`, `fetchmany(n)`) → `commit()` for changes → `close()`.
2. `rowcount` gives number of rows affected/returned.
3. Use parameterised queries with `%s`.

**Worked example.**
```python
import mysql.connector as m
con = m.connect(host="localhost", user="root", passwd="x", database="school")
cur = con.cursor()
cur.execute("SELECT * FROM student")
for row in cur.fetchall():
    print(row)
con.close()
```

**Common errors.** Forgetting `commit()` after INSERT/UPDATE.

> **🧠 Mnemonic — Connector sequence**
> **"C-C-E-F-C"** — "Connect, Cursor, Execute, Fetch, Close"
> *Why it sticks:* "Call Cab, Eat Food, Complete".

---

## Unit 4 — Society, Law and Ethics

### 4.1 Intellectual Property Rights (IPR)

**Definition.** **IPR** are legal rights over creations of the mind.

**Key facts**
1. **Copyright** (original literary/artistic/software works; author's life + 60 years in India), **Patent** (inventions; 20 years), **Trademark** (brand identity).
2. Plagiarism: using others' work without credit; licensing: **open source, free software, Creative Commons**.
3. Digital footprints, netiquette.

**Worked example.** Copying a classmate's code without credit is plagiarism.

**Common errors.** Saying free software means no copyright.

> **🧠 Mnemonic — IPR forms**
> **"C-P-T"** — "Copyright (creations), Patent (inventions), Trademark (brands)"
> *Why it sticks:* "Create, Patent, Trade".

### 4.2 Cyber crime

**Key facts**
1. Examples: hacking, phishing, identity theft, ransomware, cyberbullying, cyberstalking, spamming, online fraud, virus/worm.
2. Prevention: strong passwords, firewalls, antivirus, avoid unknown links, 2-factor authentication.

**Worked example.** A fake bank email asking for your PIN is phishing.

**Common errors.** Confusing phishing with hacking.

### 4.3 E-waste

**Key facts**
1. Discarded electronic items: computers, phones, batteries. Hazards: lead, mercury, cadmium.
2. Management: reduce, reuse, recycle; authorised collection centres; E-Waste Management Rules (2016, amended).

**Worked example.** Handing an old phone to an authorised recycler.

**Common errors.** Dumping with household waste.

> **🧠 Mnemonic — Three Rs**
> **"R-R-R"** — "Reduce, Reuse, Recycle"
> *Why it sticks:* standard.

### 4.4 IT Act

**Definition.** The **Information Technology Act, 2000** gives legal recognition to electronic records and digital signatures and defines cyber offences and penalties; amended 2008.

**Key facts**
1. Section 66 (computer-related offences), 66C (identity theft), 66D (cheating by personation), 67 (obscene content).
2. Cyber law, e-governance, **Digital Personal Data Protection Act 2023** (recent).

**Worked example.** Using another's password to log in is punishable under IT Act.

**Common errors.** Quoting section numbers without verification.

> ⚠️ Unverified — section-level details of the IT Act are not in the parent syllabus; confirm against the prescribed textbook.

---

## Practical file and viva

Program record: Python programs on functions, file handling, stacks; SQL queries; Python-SQL interface; viva.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Name-resolution order (scope) | "L-E-G-B" | "Local, Enclosing, Global, Built-in" |
| 2 | try-block family | "T-E-E-F" | "Try, Except, Else, Finally" |
| 3 | File modes | "R-W-A" | "Read, Write (wipes), Append (adds at end)" |
| 4 | LIFO vs FIFO | "Stack of plates, Queue at a ticket counter" |  |
| 5 | Network types by size | "P-L-M-W" | "Personal, Local, Metropolitan, Wide" |
| 6 | Devices | "Switch = MAC, Router = IP" |  |
| 7 | Mail protocols | "SMTP sends; POP/IMAP pull" |  |
| 8 | Degree vs cardinality | "Degree = Down the columns... D for Dimension (columns), C for Count of rows" |  |
| 9 | SQL clause order | "S-F-W-G-H-O" | "Some Fruits Will Grow Heavy Orange" S — SELECT; F — FROM; W — WHERE; G — GROUP BY; H — HAVING; O — ORDER BY |
| 10 | Connector sequence | "C-C-E-F-C" | "Connect, Cursor, Execute, Fetch, Close" |
| 11 | IPR forms | "C-P-T" | "Copyright (creations), Patent (inventions), Trademark (brands)" |
| 12 | Three Rs | "R-R-R" | "Reduce, Reuse, Recycle" |

---

## Sources
NCERT Computer Science Class XII; Python documentation; Information Technology Act 2000. Parent syllabus: `../JH_Class-12_Commerce.md` §3.6.
