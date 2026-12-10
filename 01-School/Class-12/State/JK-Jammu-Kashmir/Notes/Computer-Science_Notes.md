---
notes_for: school|JK|Class-12|Science-PCM
board: JKBOSE
level: Class 12 (Senior Secondary / Board — Intermediate Science, PCM elective)
subject: Computer Science
textbook: NCERT Computer Science Class XII (Python pattern); JKBOSE unit breakdown not retrieved
session: 2026-27
mnemonic_count: 22
last_written: 2026-10-17
---

# JKBOSE Class 12 Science (PCM) — Computer Science: Complete Study Notes
*Syllabus: `../JK_Class-12_Science-PCM.md` §3.5 (Common PCM-side electives — Computer Science)*

## How to use these notes
> Adaptation note: adapted from the sister Jharkhand notes and re-tailored to the JKBOSE Class 12 Science (PCM) §3.5 table (three units: Computational Thinking & Programming – 2, Computer Networks, Database Management). Unit 4 (Society, Law and Ethics) and the practical section are supplementary extras not listed in the JK table.

The syllabus line names four areas plus the practical component. Each area is a `##` unit and every named topic has its own `###` heading with six blocks: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Code is Python 3 and MySQL-style SQL. Every mnemonic is decoded directly below its trigger and collected in the master list at the end.

> ⚠️ Unverified — the JKBOSE Class 12 Computer Science PDF was shown as unpublished in the 2026-27 index and the parent file says so. These notes follow the topics named in the parent file and the standard NCERT/CBSE Class XII Computer Science (Python) content.

---

## Unit 1 — Computational Thinking & Programming – 2

### 1.0 Python revision

**Definition.** **Python** is a high-level, interpreted, dynamically typed language; the Class 11 base (tokens, data types, operators, control flow, strings, lists, tuples, dictionaries) is assumed.

**Key facts**
1. Mutable: list, dict, set. Immutable: int, float, str, tuple.
2. Control flow: `if/elif/else`, `for` over a sequence or `range()`, `while`, with `break` and `continue`.
3. Operators: arithmetic `+ - * / // % **`, relational, logical `and or not`, membership `in`.
4. Strings, lists and tuples are indexed from 0; negative index counts from the end; slicing `s[a:b:c]` excludes `b`.

**Rules**
- `/` always gives float; `//` floors; `%` gives remainder.

**Worked example.** `[x*x for x in range(1,6) if x%2]` gives `[1, 9, 25]`.

**Common errors.** Mixing tabs and spaces; using `=` for comparison; modifying a list while iterating over it.

> **🧠 Mnemonic — Python mutable types**
> **"LDS mutate"**
> L — List
> D — Dictionary
> S — Set (all mutable; the rest of the basics are immutable)
> *Why it sticks:* "LDS" are the changeable ones, everything else stays fixed.

### 1.1 Functions

**Definition.** A **function** is a named, reusable block of statements that performs a specific task, may take inputs (parameters) and may return a value. It is defined with the keyword `def`.

**Key facts**
1. Three kinds: **built-in** (`len`, `max`, `sum`, `range`, `input`, `print`), **module-defined** (`math.sqrt`, `random.randint`, `statistics.mean`) and **user-defined** (written with `def`).
2. **Parameters** appear in the definition; **arguments** are the values passed in the call.
3. Argument types: positional, keyword (`f(b=2, a=1)`), default (`def f(a, b=2)`), and variable-length (`*args` collects extras into a tuple).
4. A function without `return` gives `None`; `return a, b` returns a tuple.
5. **Scope:** a variable assigned inside a function is **local**; one defined outside is **global**. To change a global inside a function, declare `global x`.
6. Functions are first-class: `f` is the object, `f()` is the call. Passing a mutable object (list) lets the function change it; an immutable one (int, str, tuple) is not changed.

**Rules**
- Syntax: `def name(p1, p2=default): <indented body> return value`.
- Non-default parameters must come before default ones.
- Name lookup order is Local, Enclosing, Global, Built-in.
- Import a module with `import math` (use `math.sqrt`) or `from math import sqrt`.

**Worked example**
```python
def area(l, b=1):
    return l * b
print(area(5, 4))   # 20, positional
print(area(5))      # 5, default b=1
print(area(b=3, l=2))  # 6, keyword

def add_item(lst):
    lst.append(99)      # mutable: caller's list changes
x = [1]; add_item(x); print(x)   # [1, 99]
```

**Common errors.** Using a local variable outside its function (NameError); putting a default parameter before a non-default one (SyntaxError); assigning to a global name inside a function without `global` (it silently creates a new local); forgetting `return` and getting `None`.

> **🧠 Mnemonic — Name-resolution order (scope)**
> **LEGB**
> L — Local
> E — Enclosing
> G — Global
> B — Built-in
> *Why it sticks:* Python searches from the innermost room outward — "Let Every Good Boy" walk out of the house.

### 1.2 Exception handling

**Definition.** **Exception handling** is the mechanism of catching run-time errors with `try ... except` so that a program continues or ends cleanly instead of crashing.

**Key facts**
1. **Syntax errors** are found before the program runs; **exceptions** occur during execution.
2. Common exceptions: `ZeroDivisionError`, `ValueError`, `TypeError`, `NameError`, `IndexError`, `KeyError`, `FileNotFoundError`, `ImportError`, `EOFError`.
3. `try` holds risky code; `except` handles a named exception; `else` runs only if no exception occurred; `finally` always runs (even after a return), used for clean-up such as closing a file.
4. `raise` throws an exception deliberately; `assert condition, message` raises `AssertionError` if the condition is false.
5. Several `except` clauses are tested top to bottom; the first match wins.

**Rules**
- Order: try, then except(s), then else, then finally.
- Put specific exceptions before general ones (`Exception`).
- `else` and `finally` are optional; at least one `except` or `finally` must follow `try`.

**Worked example**
```python
try:
    n = int(input("n: "))
    print(10 / n)
except ZeroDivisionError:
    print("Cannot divide by zero")
except ValueError:
    print("Enter a number")
else:
    print("No error")
finally:
    print("Done")
```
Input `0` prints the zero message then `Done`; input `abc` prints the number message then `Done`; input `5` prints `2.0`, `No error`, `Done`.

**Common errors.** Using a bare `except:` that hides real bugs; wrapping the whole program in `try`; expecting `else` to run after an exception; placing a general `except Exception` before specific ones so they never run.

> **🧠 Mnemonic — try-block family**
> **TEEF**
> T — Try
> E — Except
> E — Else
> F — Finally
> *Why it sticks:* the order reads like "Try, Expect Errors, Else Finish".

### 1.3 File handling

**Definition.** **File handling** is reading from and writing to files stored on disk, using `open()` which returns a file object.

**Key facts**
1. Modes: `r` read (error if absent), `w` write (creates or **truncates**), `a` append (adds at end), `r+` read/write; add `b` for binary (`rb`, `wb`, `ab`).
2. Text file methods: `read(n)`, `readline()`, `readlines()`, `write(s)`, `writelines(list)`, `close()`.
3. `with open("f.txt") as f:` closes the file automatically, even on error.
4. `tell()` gives the current byte position; `seek(offset, whence)` moves it (whence 0 start, 1 current, 2 end).
5. **Text files** store characters with end-of-line translation; **binary files** store raw bytes and are read/written with the `pickle` module (`dump`, `load`). **CSV files** use the `csv` module (`reader`, `writer`, `writerow`).
6. `readlines()` returns a list of lines each ending in `\n`; `write()` does not add `\n`.

**Rules**
- Always close a file, or use `with`.
- Binary pickle files must be opened with `b` modes.
- Loop `while True: try: pickle.load(f) except EOFError: break` to read all records.

**Worked example**
```python
with open("data.txt", "w") as f:
    f.write("Hello\nWorld\n")
with open("data.txt") as f:
    for line in f:
        print(line.strip())      # Hello  then  World

import pickle
with open("s.dat", "wb") as f:
    pickle.dump({"roll": 1, "name": "Asha"}, f)
with open("s.dat", "rb") as f:
    print(pickle.load(f))
```

**Common errors.** Opening an existing file with `w` and wiping it; forgetting `b` with pickle; forgetting `\n` in `write`; reading after writing without `seek(0)`; not closing the file so data stays buffered.

> **🧠 Mnemonic — File modes**
> **R-W-A**
> R — Read only
> W — Write, and Wipe old content
> A — Append at the end
> *Why it sticks:* "W for Wipe" is the one that causes disasters.

### 1.4 Data structures — Stack

**Definition.** A **stack** is a linear data structure that follows **LIFO** (Last In, First Out): insertion and deletion happen only at one end, the **top**.

**Key facts**
1. Operations: **push** (insert), **pop** (remove top), **peek** (read top without removing), **isEmpty**.
2. Using a Python list: push = `append(x)`, pop = `pop()`, peek = `s[-1]`, empty test = `len(s) == 0`.
3. **Overflow** is pushing to a full stack (fixed size); **underflow** is popping from an empty stack.
4. Applications: undo/redo, back button of a browser, bracket matching, function-call stack in recursion, reversing a string, converting infix to postfix and evaluating postfix.

**Rules**
- Check `isEmpty` before `pop` or `peek`.
- Postfix evaluation: scan left to right, push operands, on an operator pop two (second popped is the left operand), apply, push result.

**Worked example.** Evaluate postfix `5 3 2 * +`: push 5, 3, 2; `*` pops 2 and 3, pushes 6; `+` pops 6 and 5, pushes 11. Answer 11.
```python
s = []
s.append(10); s.append(20)
print(s.pop())    # 20
print(s[-1])      # 10
```

**Common errors.** Popping an empty list (IndexError); using `pop(0)` (that is queue behaviour); swapping operand order for `-` and `/` in postfix.

> **🧠 Mnemonic — LIFO**
> **Stack of plates**
> Last plate placed is the first plate taken.
> *Why it sticks:* you cannot pull a plate from the bottom of the pile; LIFO = "Last In, First Out".

### 1.5 Data structures — Queue

**Definition.** A **queue** is a linear data structure that follows **FIFO** (First In, First Out): insertion at the **rear**, deletion at the **front**.

**Key facts**
1. Operations: **enqueue** (add at rear), **dequeue** (remove from front), peek/front, isEmpty.
2. With a list: enqueue = `append(x)`, dequeue = `pop(0)`, front = `q[0]`, rear = `q[-1]`.
3. A **deque** (double-ended queue) allows insertion and deletion at both ends.
4. Applications: printer job queue, CPU scheduling, call-centre waiting, buffering of keyboard input, breadth-first search.

**Rules**
- Dequeue from an empty queue is underflow; check emptiness first.
- Order of service equals order of arrival.

**Worked example**
```python
q = []
q.append("A"); q.append("B"); q.append("C")
print(q.pop(0))   # A
print(q)          # ['B', 'C']
```

**Common errors.** Using `pop()` (removes the rear, stack behaviour); confusing front and rear; forgetting the queue is empty after the last dequeue.

> **🧠 Mnemonic — FIFO**
> **Ticket counter line**
> First person in the line is first to get a ticket.
> *Why it sticks:* a fair queue; compare with the stack of plates — plates are LIFO, people are FIFO.

---

### 1.6 Recursion (idea)

**Definition.** **Recursion** is a technique in which a function calls itself on a smaller instance of the same problem until a **base case** stops it.

**Key facts**
1. Two parts: base case (stops) and recursive case (calls itself with a smaller input).
2. Each call is pushed on the call stack; too-deep recursion gives `RecursionError`.
3. Typical examples: factorial, Fibonacci, sum of digits, binary search.

**Rules**
- `fact(n) = 1 if n <= 1 else n * fact(n-1)`.

**Worked example.** `fact(3)` = 3 × fact(2) = 3 × 2 × fact(1) = 3 × 2 × 1 = 6.
```python
def fact(n):
    return 1 if n <= 1 else n * fact(n-1)
```

**Common errors.** Missing base case (infinite recursion); recursive call that does not shrink the input.

> **🧠 Mnemonic — Recursion needs two things**
> **"B-R"**
> B — Base case (stop)
> R — Reduced call (smaller input)
> *Why it sticks:* "Be Reduced": every call must shrink toward the base.

---

## Unit 2 — Computer Networks

### 2.1 Types of networks

**Definition.** A **computer network** is a set of interconnected computing devices (nodes) that share data and resources through a communication medium.

**Key facts**
1. **PAN** (Personal Area Network): around one person, about 10 m (Bluetooth, hotspot). **LAN** (Local): a room, building or campus, up to a few km, high speed. **MAN** (Metropolitan): a city, tens of km (cable TV network). **WAN** (Wide): country or world; the **Internet** is the largest WAN.
2. Terms: **bandwidth** (range of frequencies / capacity), **data rate** in bits per second (bps, Kbps, Mbps, Gbps), **node/host**, **server/client**.
3. **Switching:** circuit switching (dedicated path, as in a phone call) and packet switching (message split into packets that may take different routes; used on the Internet).
4. Wired media: twisted pair, coaxial, optical fibre. Wireless: radio, microwave, infrared, satellite.
5. Related ideas: Internet, Intranet (private), Extranet; cloud computing; Internet of Things (IoT).

**Rules**
- Size order: PAN < LAN < MAN < WAN.
- Bandwidth in Hz (analogue) but in bps (digital); data rate = amount of data / time.

**Worked example.** Downloading a 100 MB file on a 20 Mbps link: 100 MB = 800 Mb, time = 800 / 20 = 40 s (ideal).

**Common errors.** Calling the Internet a LAN; mixing MB (bytes) with Mb (bits); saying a Wi-Fi hotspot is a WAN.

> **🧠 Mnemonic — Network types by size**
> **PLMW**
> P — Personal
> L — Local
> M — Metropolitan
> W — Wide
> *Why it sticks:* "Please Let My Wi-Fi" grow from small to large.

### 2.2 Topologies

**Definition.** **Network topology** is the arrangement (layout) of the nodes and links of a network.

**Key facts**
1. **Bus:** all nodes on one backbone cable; cheap, short cable, a break in the backbone stops the network, collisions rise with load.
2. **Star:** every node linked to a central hub or switch; easy to add or fault-find; failure of the centre stops everything. Most common in LANs.
3. **Ring:** each node linked to two neighbours in a closed loop; data travels one way (token ring); one break can halt it.
4. **Mesh:** each node connected to every other; very reliable; costly. Links needed = n(n−1)/2.
5. **Tree:** hierarchy of stars on a bus backbone; scalable.

**Rules**
- Full mesh of n nodes: links = n(n−1)/2; each node has n−1 ports.
- Choose star for reliability of individual nodes, mesh for fault tolerance.

**Worked example.** A full mesh of 6 computers needs 6 × 5 / 2 = 15 links, and each computer needs 5 ports.

**Common errors.** Saying star topology has no single point of failure (the hub is one); using n(n−1) without halving.

> **🧠 Mnemonic — Topologies**
> **B-S-R-M-T**
> B — Bus
> S — Star
> R — Ring
> M — Mesh
> T — Tree
> *Why it sticks:* "Big Stars Rarely Meet Trees"; also Star = hub in the middle like a spider.

### 2.3 Devices

**Definition.** **Network devices** are hardware units that connect computers and networks and move data between them.

**Key facts**
1. **Modem:** modulates digital data to analogue for telephone/cable lines and demodulates it back.
2. **NIC** (network interface card): gives a computer its network connection and its unique **MAC address** (48-bit, hexadecimal).
3. **Hub:** broadcasts incoming data to all ports. **Switch:** learns MAC addresses and forwards only to the destination port.
4. **Repeater:** regenerates a weakened signal. **Bridge:** joins two LANs of the same protocol.
5. **Router:** connects different networks and chooses the best path using **IP** addresses. **Gateway:** joins networks that use different protocols (translates).
6. **Access point:** lets wireless devices join a wired LAN.

**Rules**
- Layer logic: hub/repeater move signals; switch uses MAC; router uses IP; gateway converts protocols.

**Worked example.** Home setup: the modem receives the ISP line, the router shares it with the home LAN and Wi-Fi access point, and the switch distributes it to wired PCs.

**Common errors.** Calling a hub "intelligent"; thinking a switch routes between networks; using modem and router as synonyms.

> **🧠 Mnemonic — Who uses which address**
> **Switch = MAC, Router = IP**
> Switch looks at the MAC address inside one network; router looks at the IP address between networks.
> *Why it sticks:* "Switch stays Inside (MAC), Router Reaches out (IP)".

### 2.4 Protocols

**Definition.** A **protocol** is an agreed set of rules for formatting, sending and receiving data between devices.

**Key facts**
1. **TCP/IP:** IP addresses and routes packets; TCP breaks data into packets, numbers them and ensures reliable, ordered delivery.
2. **HTTP/HTTPS:** web pages (HTTPS is encrypted). **FTP:** file transfer. **SMTP:** sends mail. **POP3 / IMAP:** retrieve mail. **Telnet / SSH:** remote login (SSH is secure). **VoIP:** voice over IP.
3. **IPv4** is 32-bit (like 192.168.1.1, four decimal numbers 0–255); **IPv6** is 128-bit.
4. **DNS** converts a domain name (www.example.com) to an IP address. **URL** = protocol + domain + path.
5. A **web server** stores pages; a **browser** requests them. Mobile standards 2G/3G/4G/5G; Wi-Fi.

**Rules**
- Number of IPv4 addresses = 2^32; IPv6 = 2^128.
- Sending mail: SMTP; fetching mail: POP3/IMAP.

**Worked example.** Typing a URL: browser asks DNS for the IP, opens a TCP connection to the web server, sends an HTTP request, receives the page as packets and reassembles them.

**Common errors.** Saying SMTP receives mail; confusing the IP address (location) with the MAC address (hardware identity); thinking HTTP is secure.

> **🧠 Mnemonic — Mail protocols**
> **SMTP sends; POP/IMAP pull**
> S — SMTP: Send
> P — POP3: Pull down and (usually) delete from server
> I — IMAP: Interact, keep mail on server
> *Why it sticks:* "Send with S, Pull with P".

---

### 2.5 Evolution of networking; channel, bandwidth, IP and MAC address

**Definition.** **Networking** evolved from ARPANET (1969) to the Internet, a global network of networks. A **channel** is the path carrying data; **bandwidth** is its capacity; an **IP address** identifies a device's network location; a **MAC address** is the hardware address burned into its NIC.

**Key facts**
1. ARPANET (1969) to NSFNET to the Internet (TCP/IP adopted 1983).
2. Bandwidth: Hz for analogue, bits per second (bps, Kbps, Mbps, Gbps) for digital.
3. IPv4 is 32-bit (e.g. 192.168.1.1); IPv6 is 128-bit. MAC is 48-bit, written as six hex pairs.
4. IP can change with the network; MAC is fixed per NIC.

**Rules**
- Transfer time = file size / data rate.

**Worked example.** A 100 MB (800 Mb) file on an 8 Mbps link: 800 / 8 = 100 s.

**Common errors.** Confusing MB (bytes) with Mb (bits); calling the MAC address changeable by the network.

> **🧠 Mnemonic — IP vs MAC**
> **"IP = Place, MAC = Machine"**
> IP — where the device is (network location)
> MAC — which machine it is (hardware identity)
> *Why it sticks:* a person's postal address changes, their name tag does not.

### 2.6 World Wide Web — WWW, HTML, XML, domain name, URL, browser, web server, web hosting

**Definition.** The **WWW** is the collection of linked hypertext documents accessed over the Internet using HTTP; **HTML** marks up web pages; **XML** describes and transports data.

**Key facts**
1. HTML: fixed tags for display. XML: user-defined tags for data, case-sensitive and strictly nested.
2. **Domain name** (e.g. example.com) is resolved to an IP address by DNS.
3. **URL** = protocol://domain/path (e.g. https://example.com/page.html).
4. A **web browser** requests and displays pages; a **web server** stores and serves them; **web hosting** is renting server space to publish a site.
5. Static pages are fixed; dynamic pages are generated per request.

**Rules**
- Browser sends an HTTP request, server returns an HTTP response.

**Worked example.** Typing https://school.edu/index.html: DNS finds the IP, browser sends GET over HTTPS, server returns the HTML.

**Common errors.** Treating the Internet and the WWW as the same thing (the Web is one service on the Internet); thinking XML displays data.

> **🧠 Mnemonic — URL parts**
> **"P-D-P"**
> P — Protocol (https)
> D — Domain (example.com)
> P — Path (/page.html)
> *Why it sticks:* "Pack Delivery Parcel": how, where, which item.

---

## Unit 3 — Database Management

### 3.1 Relational model

**Definition.** The **relational model** stores data in **relations** (tables) made of rows and columns, with relationships between tables set by keys. A **DBMS** (e.g. MySQL) manages the database.

**Key facts**
1. **Relation** = table; **tuple** = row (record); **attribute** = column (field); **domain** = permitted values of an attribute.
2. **Degree** = number of attributes (columns); **cardinality** = number of tuples (rows).
3. **Candidate key:** any attribute set that uniquely identifies a tuple. **Primary key:** the chosen candidate key (unique, not NULL). **Alternate key:** candidate keys not chosen. **Foreign key:** an attribute referring to the primary key of another table (keeps referential integrity). **Composite key:** primary key from two or more attributes.
4. Advantages of a DBMS: less redundancy, consistency, integrity, security, shared access.
5. Data types: INT, FLOAT, CHAR(n), VARCHAR(n), DATE.

**Rules**
- Primary key: unique and NOT NULL; only one per table.
- Degree counts columns, cardinality counts rows.

**Worked example.** Table STUDENT(Roll, Name, Class) holding 40 students: degree 3, cardinality 40. Roll is the primary key; if Name+Class is also unique, it is an alternate key.

**Common errors.** Reversing degree and cardinality; allowing duplicate or NULL primary keys; calling a foreign key a primary key in its own table.

> **🧠 Mnemonic — Degree and cardinality**
> **D-C = Degree-Columns, Cardinality-Count**
> D — Degree = number of columns
> C — Cardinality = number of rows (Count)
> *Why it sticks:* "Cardinality Counts" the rows; Degree is what is left.

### 3.2 SQL — DDL

**Definition.** **DDL** (Data Definition Language) commands create and change the structure (schema) of a database and its tables.

**Key facts**
1. `CREATE DATABASE school;` and `USE school;`; `SHOW DATABASES;`, `SHOW TABLES;`, `DESC student;`.
2. `CREATE TABLE`, `ALTER TABLE` (add/modify/drop column, add/drop primary key), `DROP TABLE`, `DROP DATABASE`.
3. Constraints: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `DEFAULT`, `FOREIGN KEY ... REFERENCES`, `CHECK`, `AUTO_INCREMENT`.
4. DDL statements change structure and cannot be undone by simple rollback (auto-committed).

**Rules**
```sql
CREATE TABLE student (
  roll INT PRIMARY KEY,
  name VARCHAR(30) NOT NULL,
  marks FLOAT DEFAULT 0
);
ALTER TABLE student ADD city VARCHAR(20);
ALTER TABLE student MODIFY name VARCHAR(40);
ALTER TABLE student DROP COLUMN city;
DROP TABLE student;
```

**Worked example.** To add a phone column to student: `ALTER TABLE student ADD phone CHAR(10);` then `DESC student;` shows the new column.

**Common errors.** Using `DELETE` to remove a table (use `DROP`); `DROP TABLE` removes structure and data both; forgetting commas between columns; mistaking ALTER (structure) for UPDATE (data).

> **🧠 Mnemonic — DDL commands**
> **C-A-D**
> C — CREATE
> A — ALTER
> D — DROP
> *Why it sticks:* a "CAD" drawing defines the structure before anything is built (also TRUNCATE in some books).

### 3.3 SQL — DML

**Definition.** **DML** (Data Manipulation Language) commands insert, modify, delete and retrieve the data held in tables.

**Key facts**
1. `INSERT INTO student VALUES (1,'Asha',85);` or with named columns. `UPDATE student SET marks=90 WHERE roll=1;` `DELETE FROM student WHERE roll=1;` `SELECT ... FROM ...;`
2. SELECT options: `DISTINCT`, `WHERE`, `ORDER BY ... ASC|DESC`, `LIKE` (`%` any string, `_` one char), `BETWEEN`, `IN`, `IS NULL`, `AND/OR/NOT`, aliases with `AS`.
3. Aggregate functions: `COUNT(*)`, `SUM`, `AVG`, `MAX`, `MIN`; `GROUP BY` groups rows; `HAVING` filters groups; `WHERE` filters rows before grouping.
4. Single-row functions: `UPPER`, `LOWER`, `LENGTH`, `SUBSTR`, `ROUND`, `MOD`, `POWER`, `NOW`, `DAYNAME`.
5. A join combines tables: Cartesian product (rows m × n), equi-join / natural join using a common column.

**Rules**
- Written clause order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.
- `WHERE` cannot use aggregate functions; `HAVING` can.
- Comparison with NULL needs `IS NULL`, not `= NULL`.

**Worked example**
```sql
SELECT class, AVG(marks) FROM student
WHERE marks > 33
GROUP BY class
HAVING COUNT(*) > 5
ORDER BY class;
SELECT name FROM student WHERE name LIKE 'A%';
SELECT s.name, d.dept FROM student s, dept d WHERE s.did = d.did;
```

**Common errors.** Omitting `WHERE` in UPDATE/DELETE (changes every row); putting an aggregate in WHERE; using `=` with NULL; forgetting the join condition so the result is a Cartesian product.

> **🧠 Mnemonic — SELECT clause order**
> **S-F-W-G-H-O**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* "Some Fruits Will Grow Heavy Oranges".

### 3.4 Interface of Python with SQL

**Definition.** The **Python–SQL interface** lets a Python program connect to a MySQL database, run SQL statements and use the results, via a connector module (`mysql.connector`).

**Key facts**
1. Install and import: `import mysql.connector as mc`.
2. `mc.connect(host=..., user=..., passwd=..., database=...)` returns a **connection**; `con.is_connected()` checks it.
3. `cur = con.cursor()` creates a **cursor**, the object that runs queries and holds results.
4. `cur.execute(sql)` runs SQL. Parameterised form: `cur.execute("... WHERE roll=%s", (r,))`.
5. Fetching: `fetchone()` (one row), `fetchmany(n)`, `fetchall()` (list of tuples); `cur.rowcount` gives rows affected.
6. After INSERT/UPDATE/DELETE call `con.commit()` to save (or `con.rollback()`); finally `con.close()`.

**Rules**
- Sequence: connect, cursor, execute, (commit or fetch), close.
- Use `%s` placeholders to avoid SQL injection and quoting mistakes.

**Worked example**
```python
import mysql.connector as mc
con = mc.connect(host="localhost", user="root", passwd="pw", database="school")
cur = con.cursor()
cur.execute("INSERT INTO student VALUES (%s,%s,%s)", (2, "Ravi", 78))
con.commit()
cur.execute("SELECT * FROM student")
for row in cur.fetchall():
    print(row)
con.close()
```

**Common errors.** Forgetting `commit()` so changes vanish; building SQL by string concatenation; using `fetchall()` after `fetchone()` and expecting all rows; forgetting to close the connection.

> **🧠 Mnemonic — Connector sequence**
> **C-C-E-F-C**
> C — Connect
> C — Cursor
> E — Execute
> F — Fetch (or commit)
> C — Close
> *Why it sticks:* "Can Cats Eat Fresh Chicken" — five steps in order.

---

## Unit 4 — Society, Law and Ethics (supplementary, not in the JK table)

### 4.1 Intellectual property rights (IPR)

**Definition.** **Intellectual property** is a creation of the mind; **IPR** are the legal rights that give its creator control over its use.

**Key facts**
1. **Copyright:** protects original literary, artistic, musical works and software code automatically on creation; in India, life of the author plus 60 years. **Patent:** protects an invention (new, useful, non-obvious) for 20 years from filing. **Trademark:** protects a name, logo or sign that identifies goods or services.
2. **Plagiarism:** presenting another person's work as your own. Citing sources avoids it.
3. **Licences:** **proprietary** (restricted); **free software** (freedom to run, study, change, share); **open-source software** (source code available, e.g. Linux, Python); **Creative Commons** (author states reuse terms).
4. **Digital footprint:** data trail left by online activity (active and passive); **netiquette:** good online behaviour; **digital property** and licences such as GPL.

**Rules**
- Copyright protects the expression, not the idea; patents protect the invention itself.
- Free software here means "freedom", not "free of cost".

**Worked example.** A student copies an online article into a project without acknowledgement: plagiarism and possible copyright infringement. Using it with a quotation and a citation is acceptable.

**Common errors.** Saying free software has no copyright; thinking ideas can be copyrighted; confusing patent (invention) with trademark (brand).

> **🧠 Mnemonic — IPR forms**
> **C-P-T**
> C — Copyright: creations (books, music, code)
> P — Patent: inventions
> T — Trademark: brands and logos
> *Why it sticks:* "Create, Patent, Trade" — what you make, invent, and sell under.

### 4.2 Cyber crime

**Definition.** **Cyber crime** is any criminal activity in which a computer, network or digital device is the tool, target or place of the offence.

**Key facts**
1. **Hacking:** unauthorised access (ethical or "white hat" with permission). **Phishing:** fake emails/sites to steal credentials. **Identity theft:** using another's personal data. **Ransomware:** encrypts data and demands payment. **Cyberbullying / cyberstalking:** online harassment. **Spamming:** unwanted bulk messages. **Virus, worm, trojan** (malware). **Denial of service (DoS):** flooding a server. **Online fraud**, credit card fraud.
2. Prevention: strong unique passwords, two-factor authentication, firewalls, antivirus and updates, not clicking unknown links, safe use of public Wi-Fi.
3. Report cybercrime at the national portal (cybercrime.gov.in, helpline 1930).
4. Good practice: backup data, encrypt sensitive data, use HTTPS.

**Rules**
- Phishing steals through deception; hacking attacks through technical access.
- A worm spreads by itself; a virus needs a host file.

**Worked example.** An SMS says "your bank account is blocked, click here to update KYC" and asks for the OTP: phishing. Do not click; report it.

**Common errors.** Treating phishing and hacking as the same; sharing OTPs; assuming HTTPS means a site is trustworthy.

> **🧠 Mnemonic — Staying safe online**
> **S-A-F-E**
> S — Strong passwords and 2-factor
> A — Antivirus and updates
> F — Firewall on
> E — Examine links before clicking
> *Why it sticks:* the word itself is the goal — be SAFE.

### 4.3 E-waste

**Definition.** **E-waste** is discarded electrical and electronic equipment (computers, phones, TVs, batteries, chargers) that has reached the end of its useful life.

**Key facts**
1. Harmful contents: lead, mercury, cadmium, brominated flame retardants, arsenic; they pollute soil and water and harm health if burnt or dumped.
2. Valuable contents: gold, copper, silver — recoverable by recycling.
3. Management: **Reduce, Reuse, Recycle**; refurbish, buy-back and take-back schemes, authorised collection centres, extended producer responsibility.
4. India's **E-Waste (Management) Rules, 2016** (amended later) place responsibility on producers and bulk consumers; informal burning is hazardous.
5. Reduce at source: buy durable equipment, upgrade instead of replace, donate, prefer energy-efficient devices.

**Rules**
- Never mix e-waste with household waste; hand it to an authorised recycler.
- Waste hierarchy: reduce first, then reuse, then recycle.

**Worked example.** Instead of discarding a 4-year-old laptop, add RAM (reduce), donate it to a school (reuse), and send a dead battery to an authorised collection centre (recycle).

**Common errors.** Burning cables for copper; throwing batteries in dustbins; treating recycling as better than reducing.

> **🧠 Mnemonic — Waste hierarchy**
> **3R**
> R — Reduce
> R — Reuse
> R — Recycle
> *Why it sticks:* the order is the priority; the best waste is the waste never created.

### 4.4 IT Act

**Definition.** The **Information Technology Act, 2000** is the Indian law that gives legal recognition to electronic records and digital signatures and defines cyber offences and their penalties. It was amended in 2008.

**Key facts**
1. Objectives: legalise e-commerce and e-governance, prevent cyber crime, recognise digital signatures.
2. Notable offences: tampering with computer source documents (s.65), computer-related offences (s.66), identity theft (s.66C), cheating by personation (s.66D), publishing obscene material (s.67), cyber terrorism (s.66F).
3. **Digital signature:** an electronic equivalent of a signature, issued by a certifying authority, ensuring authenticity and integrity.
4. **Digital Personal Data Protection Act, 2023** governs personal data of individuals.
5. **E-governance:** delivery of government services online (e.g. DigiLocker, UPI payments).

**Rules**
- Electronic records and digital signatures are legally valid under the Act.
- Penalty depends on the section; imprisonment and/or fine.

**Worked example.** Using a friend's password to log into their account and send messages is identity theft / unauthorised access, punishable under s.66 and s.66C.

**Common errors.** Quoting wrong section numbers; saying the IT Act is a 2020 law; mixing the IT Act with the DPDP Act.

> ⚠️ Unverified — section-level details are not in the parent syllabus; confirm section numbers against the prescribed textbook before quoting in answers.

> **🧠 Mnemonic — What the IT Act covers**
> **R-S-O**
> R — Records (electronic records recognised)
> S — Signatures (digital signatures valid)
> O — Offences (cyber crimes and penalties)
> *Why it sticks:* "Records, Signatures, Offences" — the three jobs of the Act.

---

## Practical file, program record and viva

### Practical file

**Definition.** The **practical file** is the bound, dated record of all practical work done in the year, submitted for the practical examination.

**Key facts**
1. Contents typically: Python programs on functions, file handling (text, binary, CSV) and stack/queue; SQL queries on DDL/DML, joins and aggregates; Python–SQL connectivity programs.
2. Each entry has the aim, source code, sample output and date; a table of contents and signed certificate begin the file.
3. Prepared in a hand-written or printed format as the school directs.

**Rules**
- Programs must run correctly and print clean, labelled output.
- Number every entry and keep the order of the index.

**Worked example.** Entry: "Write a function to count lines starting with 'A' in a text file." Aim, code (open, loop, `startswith`, counter), output (`Count = 4`), date.

**Common errors.** Pasting code without output; entries not dated; programs that were never run.

### Program record

**Definition.** The **program record** is the running log of programs and queries actually executed in the lab, supporting and cross-checking the practical file.

**Key facts**
1. Records the date, program title, and result (pass/fix) for each lab session.
2. Examiners may ask you to run or modify any listed program on the computer.
3. Typical modification asks: change a file mode, add a condition to a query, convert a function to use a default argument.

**Rules**
- Be able to explain each line of your own code.
- Keep programs saved with meaningful file names.

**Worked example.** Asked to display only students with marks above 75 from your SQL query: add `WHERE marks > 75` and rerun.

**Common errors.** Not knowing what your own program does; losing files; not testing with sample data.

### Viva

**Definition.** The **viva voce** is the short oral examination in which the examiner asks questions on the theory and your practical work.

**Key facts**
1. Likely questions: difference between list and tuple, local vs global variable, text vs binary file, LIFO vs FIFO, primary vs foreign key, DDL vs DML, WHERE vs HAVING, router vs switch, phishing vs hacking, three forms of IPR.
2. Be ready to name the commands and the module used (`pickle`, `csv`, `mysql.connector`).
3. Answer in one clear sentence plus an example.

**Rules**
- Listen to the full question, answer briefly and honestly.
- Link answers to your own programs.

**Worked example.** Q: "Why use `with open`?" A: "It closes the file automatically even if an error occurs."

**Common errors.** Rambling; guessing instead of saying "I will check"; confusing similar terms such as degree and cardinality.

> **🧠 Mnemonic — Viva pairs to compare**
> **D-W-S-P**
> D — DDL vs DML
> W — WHERE vs HAVING
> S — Stack vs queue (LIFO/FIFO)
> P — Primary vs foreign key
> *Why it sticks:* "Don't Waste Seconds, Prepare" — four favourite comparison questions.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Name-resolution order (scope) | LEGB | Local, Enclosing, Global, Built-in |
| 2 | try-block family | TEEF | Try, Except, Else, Finally |
| 3 | File modes | R-W-A | Read only, Write (wipes), Append (at end) |
| 4 | LIFO | Stack of plates | Last plate placed is first taken |
| 5 | FIFO | Ticket counter line | First in the line is first served |
| 6 | Network types by size | PLMW | Personal, Local, Metropolitan, Wide |
| 7 | Topologies | B-S-R-M-T | Bus, Star, Ring, Mesh, Tree |
| 8 | Who uses which address | Switch = MAC, Router = IP | Switch inside a network by MAC; router between networks by IP |
| 9 | Mail protocols | SMTP sends; POP/IMAP pull | SMTP Send; POP3 Pull; IMAP Interact on server |
| 10 | Degree and cardinality | D-C | Degree = Columns, Cardinality = Count of rows |
| 11 | DDL commands | C-A-D | CREATE, ALTER, DROP |
| 12 | SELECT clause order | S-F-W-G-H-O | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 13 | Connector sequence | C-C-E-F-C | Connect, Cursor, Execute, Fetch/commit, Close |
| 14 | IPR forms | C-P-T | Copyright (creations), Patent (inventions), Trademark (brands) |
| 15 | Staying safe online | S-A-F-E | Strong passwords, Antivirus, Firewall, Examine links |
| 16 | Waste hierarchy | 3R | Reduce, Reuse, Recycle |
| 17 | What the IT Act covers | R-S-O | Records, Signatures, Offences |
| 18 | Viva comparison pairs | D-W-S-P | DDL/DML, WHERE/HAVING, Stack/queue, Primary/foreign key |
| 19 | Python mutable types | LDS mutate | List, Dictionary, Set |
| 20 | Recursion | B-R | Base case, Reduced call |
| 21 | IP vs MAC | IP = Place, MAC = Machine | IP network location; MAC hardware identity |
| 22 | URL parts | P-D-P | Protocol, Domain, Path |

---

## Sources
- NCERT, *Computer Science Class XII* (Python and SQL pattern); CBSE Class XII Computer Science (083) curriculum for topic depth.
- Python 3 documentation (functions, exceptions, file I/O, `pickle`, `csv`); MySQL Connector/Python documentation.
- Information Technology Act, 2000 (amended 2008); E-Waste (Management) Rules, 2016; Digital Personal Data Protection Act, 2023.
- Parent syllabus: `../JK_Class-12_Science-PCM.md` §3.5.
