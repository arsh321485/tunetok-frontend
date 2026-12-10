---
notes_for: school|LD|Class-12|Vocational
board: CBSE skill-subject route (Lakshadweep, UT) - Information Technology (code 802)
level: Class 12 (Senior Secondary) - Vocational
subject: Information Technology
textbook: CBSE Information Technology (802) Class XII student handbook / curriculum
session: 2026-27
mnemonic_count: 12
last_written: 2026-10-17
---

# Lakshadweep Class 12 Vocational - Information Technology (802): Complete Study Notes
*Based on the syllabus in `../LD_Class-12_Vocational.md` section 2.3 · Textbook: CBSE Information Technology, Class XII*

> Lakshadweep note: no vocational stream was confirmed in Lakshadweep; IT (802) is a CBSE skill subject. Part A is in `Employability-Skills_Notes.md`.

> ⚠️ Unverified - the unit list is a structural summary of the CBSE curriculum (per the parent file). SQL examples use standard MySQL-style syntax; the CBSE-prescribed software (e.g. MySQL, LibreOffice Base) and web tools for 2026-27 were not confirmed.

## How to use these notes
Five units and a practical section; every sub-topic of the parent table has a `###`. Mnemonics are collected in the Master List at the end.

---

## Unit I - Database management systems

### 1.1 Relational model

**Definition.** A **database** is an organised collection of related data; a **DBMS** is software to create, store, retrieve and manage it. In the **relational model** data is stored in **relations (tables)** made of rows and columns.

**Key facts**
1. Table = relation; row = tuple/record; column = attribute/field; number of rows = cardinality; number of columns = degree.
2. Domain: the set of allowed values for an attribute.
3. DBMS advantages: reduced redundancy, consistency, sharing, security, backup, integrity. Examples: MySQL, Oracle, PostgreSQL, LibreOffice Base, MS Access.
4. Properties of a relation: each column has a unique name; rows are unique; values are atomic; row order is unimportant.

**Worked example**
Table STUDENT(RollNo, Name, Class, Marks) with 40 records: degree = 4, cardinality = 40.

**Common errors**
Swapping degree (columns) and cardinality (rows).

### 1.2 Keys

**Definition.** A **key** is an attribute or set of attributes that identifies records.

**Key facts**
1. **Candidate key**: minimal attribute set that uniquely identifies a row.
2. **Primary key**: the candidate key chosen to identify rows; unique and not NULL.
3. **Alternate key**: candidate keys not chosen as primary.
4. **Composite key**: primary key made of two or more attributes.
5. **Foreign key**: an attribute in one table that refers to the primary key of another table; links tables and enforces referential integrity.
6. **Super key**: any set of attributes that uniquely identifies rows (may have extra attributes).

**Worked example**
STUDENT(AdmNo, AadhaarNo, Name). AdmNo and AadhaarNo are candidate keys; choose AdmNo as primary, AadhaarNo is alternate. In MARKS(AdmNo, Subject, Score), AdmNo is a foreign key to STUDENT and (AdmNo, Subject) is a composite primary key.

**Common errors**
Allowing NULL in a primary key; confusing candidate and super keys.

> **🧠 Mnemonic - types of keys**
> **CPAFCS**
> C - Candidate
> P - Primary
> A - Alternate
> F - Foreign
> C - Composite
> S - Super
> *Why it sticks:* "Clever People Always Find Cool Solutions".

### 1.3 Normalisation

**Definition.** **Normalisation** is the process of organising data into well-structured tables to reduce redundancy and avoid insertion, update and deletion anomalies.

**Key facts**
1. **1NF**: all values atomic (no repeating groups or multi-valued cells).
2. **2NF**: in 1NF and no partial dependency of non-key attributes on part of a composite key.
3. **3NF**: in 2NF and no transitive dependency (non-key attribute depending on another non-key attribute).
4. Anomalies: insertion (cannot add data without other data), update (inconsistent changes), deletion (losing other facts).
5. Higher form BCNF exists (beyond a basic course).

**Worked example**
ORDER(OrderNo, Item, Qty, CustName, CustCity) with key (OrderNo, Item): CustName and CustCity depend only on OrderNo -> partial dependency. Split into ORDER(OrderNo, CustName, CustCity) and ORDERITEM(OrderNo, Item, Qty) for 2NF. Further, if CustCity depends on CustName, move to CUSTOMER (3NF).

**Common errors**
Normalising without checking dependencies; believing normalisation always improves speed.

> **🧠 Mnemonic - normal forms**
> **1-2-3 = "Atoms, Whole key, Nothing but the key"**
> 1NF - atomic values
> 2NF - whole key (no partial dependency)
> 3NF - nothing but the key (no transitive dependency)
> *Why it sticks:* "the key, the whole key, and nothing but the key".

### 1.4 SQL: DDL (Data Definition Language)

**Definition.** **SQL (Structured Query Language)** is the standard language for relational databases; **DDL** commands define and change structure.

**Key facts**
1. `CREATE DATABASE`, `CREATE TABLE`, `ALTER TABLE` (add/modify/drop column), `DROP TABLE`, `TRUNCATE TABLE`.
2. Data types: INT, DECIMAL(p,s), CHAR(n), VARCHAR(n), DATE, FLOAT.
3. Constraints: PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, CHECK, FOREIGN KEY.

**Rules**
```
CREATE TABLE STUDENT (
  AdmNo INT PRIMARY KEY,
  Name VARCHAR(30) NOT NULL,
  Class CHAR(4),
  Marks DECIMAL(5,2) DEFAULT 0
);
ALTER TABLE STUDENT ADD Phone CHAR(10);
```

**Worked example**
To add a column for city: `ALTER TABLE STUDENT ADD City VARCHAR(20);`. To remove the table: `DROP TABLE STUDENT;` (structure and data both gone).

**Common errors**
Using DROP when DELETE was meant; forgetting the semicolon or data type.

### 1.5 SQL: DML (Data Manipulation Language)

**Definition.** **DML** commands add, change and remove data in tables.

**Key facts**
1. `INSERT INTO ... VALUES`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`.
2. Always use WHERE with UPDATE and DELETE; without it all rows are affected.
3. `COMMIT` saves and `ROLLBACK` undoes uncommitted changes (transaction control, TCL).

**Rules**
```
INSERT INTO STUDENT VALUES (101,'Anwar','XII',78.5,NULL);
UPDATE STUDENT SET Marks = Marks + 5 WHERE AdmNo = 101;
DELETE FROM STUDENT WHERE Marks < 33;
```

**Worked example**
After the UPDATE above, 78.5 becomes 83.5 for admission number 101 only.

**Common errors**
Omitting WHERE (the whole table changes); using double quotes inconsistently for strings.

> **🧠 Mnemonic - SQL command groups**
> **DDL DML DQL DCL TCL = "Dogs Dig, Mice Dash, Quick Cats Test"**
> DDL - Define structure (CREATE, ALTER, DROP)
> DML - Manipulate data (INSERT, UPDATE, DELETE)
> DQL - Query data (SELECT)
> DCL - Control access (GRANT, REVOKE)
> TCL - Transaction control (COMMIT, ROLLBACK)
> *Why it sticks:* the five groups from structure to transaction.

### 1.6 SQL: queries (SELECT)

**Definition.** The `SELECT` statement retrieves data from one or more tables.

**Key facts**
1. Syntax order: `SELECT columns FROM table WHERE condition GROUP BY col HAVING condition ORDER BY col [ASC|DESC]`.
2. Operators: =, <>, <, >, BETWEEN, IN, LIKE (% any string, _ one character), IS NULL, AND, OR, NOT.
3. `DISTINCT` removes duplicates; alias with `AS`.
4. Aggregate functions: COUNT, SUM, AVG, MIN, MAX; GROUP BY groups rows; HAVING filters groups (WHERE filters rows before grouping).
5. Common single-row functions: UPPER, LOWER, LENGTH, ROUND, NOW.

**Rules**
`WHERE` filters rows; `HAVING` filters groups.

**Worked example**
`SELECT Class, AVG(Marks) FROM STUDENT GROUP BY Class HAVING AVG(Marks) > 60 ORDER BY Class;` returns each class whose average mark exceeds 60. Names starting with A: `WHERE Name LIKE 'A%'`.

**Common errors**
Using WHERE with an aggregate (AVG) where HAVING is needed; = NULL instead of IS NULL.

> **🧠 Mnemonic - SELECT clause order**
> **SFWGHO = "Some Friends Walk Gladly, Hand-in-hand, Often"**
> S - SELECT
> F - FROM
> W - WHERE
> G - GROUP BY
> H - HAVING
> O - ORDER BY
> *Why it sticks:* the exact written order of clauses.

### 1.7 SQL: joins

**Definition.** A **join** combines rows from two or more tables based on a related column.

**Key facts**
1. **Cartesian product**: every row of one table with every row of the other; rows = m × n.
2. **Equi-join / inner join**: only rows with matching values.
3. **Natural join**: equi-join on common columns with duplicate columns removed.
4. **Left / right outer join**: all rows of the left (or right) table plus matching rows; unmatched filled with NULL.
5. Always give a join condition to avoid a Cartesian product.

**Rules**
```
SELECT S.Name, M.Subject, M.Score
FROM STUDENT S INNER JOIN MARKS M ON S.AdmNo = M.AdmNo;
```

**Worked example**
STUDENT has 3 rows and MARKS has 5 rows. Cartesian product = 3 × 5 = 15 rows. With the matching join on AdmNo, if each mark row matches one student, 5 rows result.

**Common errors**
Missing ON condition (huge product); confusing the roles of left and right in outer joins.

---

## Unit II - Web applications and scripting

### 2.1 HTML

**Definition.** **HTML (HyperText Markup Language)** is the standard markup language that defines the structure and content of web pages using tags.

**Key facts**
1. Basic structure: `<!DOCTYPE html>`, `<html>`, `<head>` (with `<title>`, `<meta>`), `<body>`.
2. Common tags: headings `<h1>`-`<h6>`, paragraph `<p>`, line break `<br>`, bold `<b>`, italic `<i>`, link `<a href>`, image `<img src alt>`, lists `<ul> <ol> <li>`, table `<table> <tr> <th> <td>`, form `<form> <input> <select> <textarea> <button>`, division `<div>`, `<span>`.
3. Attributes give extra information (href, src, alt, id, class, style).
4. Semantic tags: `<header> <nav> <main> <section> <article> <footer>`.
5. Forms collect user input: input types text, password, email, radio, checkbox, submit.

**Rules**
```
<a href="https://www.cbse.gov.in">CBSE</a>
<img src="reef.jpg" alt="Coral reef">
```

**Worked example**
A minimal page:
```
<html><head><title>My Island</title></head>
<body><h1>Kavaratti</h1><p>Welcome.</p></body></html>
```
The title shows on the browser tab; h1 shows in the page.

**Common errors**
Unclosed tags; missing `alt` text; confusing `<head>` with `<h1>` headings.

### 2.2 CSS

**Definition.** **CSS (Cascading Style Sheets)** describes the presentation - colours, fonts, layout - of HTML.

**Key facts**
1. Three ways: inline (`style` attribute), internal (`<style>` in head), external (`.css` file linked by `<link rel="stylesheet">`).
2. Syntax: `selector { property: value; }`.
3. Selectors: element (`p`), class (`.note`), id (`#top`), group (`h1, h2`), descendant (`div p`).
4. Box model: content, padding, border, margin.
5. Cascade and specificity: inline > id > class > element; later rules override earlier of equal weight.
6. Common properties: color, background-color, font-family, font-size, text-align, margin, padding, border, width, display.

**Rules**
```
.note { color: navy; font-size: 18px; border: 1px solid grey; }
```

**Worked example**
`<p class="note">Reef</p>` with the rule above displays navy 18 px text with a grey border.

**Common errors**
Using `.` for ids and `#` for classes (reverse); missing semicolon.

> **🧠 Mnemonic - CSS box model, inside to outside**
> **CPBM**
> C - Content
> P - Padding
> B - Border
> M - Margin
> *Why it sticks:* "Cats Play Behind Mats", from the middle outwards.

### 2.3 Client-side scripting

**Definition.** **Client-side scripting** is code that runs in the user's browser (typically JavaScript) to make pages interactive, without contacting the server for each action.

**Key facts**
1. JavaScript is embedded with `<script>` or linked as an external `.js` file.
2. Variables: `let`, `const`, `var`; data types: number, string, boolean, array, object.
3. Operators: arithmetic, comparison (`==`, `===`), logical (`&&`, `||`, `!`).
4. Control: `if/else`, `for`, `while`; functions with `function name(params) { }`.
5. DOM (Document Object Model): `document.getElementById("id").innerHTML = ...`.
6. Events: onclick, onchange, onsubmit, onload.
7. Uses: form validation, alerts, dynamic content, calculations.
8. **Server-side** scripts (PHP, Python, Node) run on the server and access databases; client-side run in the browser.

**Rules**
```
<button onclick="show()">Click</button>
<p id="msg"></p>
<script>
function show(){ document.getElementById("msg").innerHTML = "Hello"; }
</script>
```

**Worked example**
Validation: `if (age < 18) { alert("Not eligible"); }` shows a message when the entered age is below 18.

**Common errors**
Using `=` (assign) instead of `==` or `===` (compare); mismatched quotes; relying on client-side validation alone for security.

### 2.4 Accessibility

**Definition.** **Web accessibility** means designing sites so people with disabilities (visual, hearing, motor, cognitive) can perceive, understand, navigate and interact with them.

**Key facts**
1. WCAG (Web Content Accessibility Guidelines) principles: **POUR** - Perceivable, Operable, Understandable, Robust.
2. Practices: `alt` text for images, captions for videos, keyboard navigation, sufficient colour contrast, resizable text, clear headings and labels for form fields, avoid colour-only cues, ARIA attributes where needed.
3. Screen readers read semantic HTML; poor structure harms them.
4. India's Rights of Persons with Disabilities Act, 2016 supports accessible ICT; GIGW guidelines apply to government sites.

**Worked example**
Replace `<img src="map.png">` with `<img src="map.png" alt="Map of Lakshadweep islands">`; add a `<label for="name">Name</label>` to the input.

**Common errors**
Empty or missing alt text; low-contrast text; fully mouse-dependent menus.

> **🧠 Mnemonic - WCAG principles**
> **POUR**
> P - Perceivable
> O - Operable
> U - Understandable
> R - Robust
> *Why it sticks:* "pour" content so all users can receive it.

---

## Unit III - Networking and internet fundamentals

### 3.1 Network topologies

**Definition.** A **computer network** is a group of connected devices that share data and resources; **topology** is the arrangement of nodes and links.

**Key facts**
1. Types by size: PAN, LAN, MAN, WAN; the Internet is a network of networks.
2. **Bus**: one common cable; cheap but a break stops all; collisions.
3. **Star**: all nodes connect to a central hub/switch; easy to manage and a node failure affects only that node; the hub is a single point of failure.
4. **Ring**: each node connects to two neighbours; data circulates in one direction (token); a break can stop the network.
5. **Mesh**: nodes connected to many others; reliable but costly (links = n(n-1)/2 for full mesh).
6. **Tree**: hierarchical combination of star networks.
7. Devices: NIC, hub, switch, router, modem, bridge, gateway, access point.

**Rules**
`Links in a full mesh of n nodes = n(n-1)/2`.

**Worked example**
Full mesh of 6 nodes: 6 × 5 / 2 = 15 links. Most school labs use a star with a switch.

**Common errors**
Believing a hub is a switch; hub repeats to all ports, a switch forwards to the target port only.

> **🧠 Mnemonic - topologies**
> **BSRMT**
> B - Bus
> S - Star
> R - Ring
> M - Mesh
> T - Tree
> *Why it sticks:* "Big Stars Rise Making Trees".

### 3.2 Protocols

**Definition.** A **protocol** is a set of rules governing communication between devices.

**Key facts**
1. **TCP/IP** is the protocol suite of the Internet; TCP gives reliable, ordered delivery, IP addresses and routes packets.
2. **HTTP/HTTPS** (web; HTTPS is encrypted), **FTP** (file transfer), **SMTP** (send email), **POP3/IMAP** (receive email), **DNS** (domain name to IP address), **DHCP** (automatic IP assignment), **Telnet/SSH** (remote login; SSH secure).
3. Layers of TCP/IP: Application, Transport, Internet, Network access (link).
4. Data travels in **packets**.
5. A URL has protocol, domain and path: `https://www.example.com/page`.

**Worked example**
Typing a URL: DNS resolves the name to an IP, TCP opens a connection, HTTP(S) requests the page, the server returns it.

**Common errors**
Mixing SMTP (send) with POP/IMAP (receive).

> **🧠 Mnemonic - mail protocols**
> **SMTP sends, POP/IMAP pulls**
> S - SMTP: Send
> P - POP3: Pull to device
> I - IMAP: Inspect on server
> *Why it sticks:* S for Send, P for Pull.

### 3.3 IP addressing

**Definition.** An **IP address** is a unique numerical label for a device on a network.

**Key facts**
1. **IPv4**: 32 bits, written as four decimal octets (0-255) separated by dots, e.g. 192.168.1.10; about 4.3 billion (2^32) addresses.
2. **IPv6**: 128 bits in hexadecimal groups separated by colons; vastly larger space.
3. Classes of IPv4: A (1-126, large networks), B (128-191), C (192-223), D (224-239 multicast), E (240-255 reserved); 127 is loopback.
4. Private ranges: 10.0.0.0-10.255.255.255, 172.16.0.0-172.31.255.255, 192.168.0.0-192.168.255.255.
5. Static versus dynamic (DHCP); public versus private; subnet mask separates network and host part; default gateway is the router address; MAC address is a 48-bit hardware address.

**Worked example**
Is 192.168.1.10 valid, public or private? Each octet is within 0-255; it falls in 192.168.x.x -> a private class C address.

**Common errors**
Treating 256 as a valid octet; confusing MAC (hardware) and IP (logical) addresses.

> **🧠 Mnemonic - IPv4 classes by first octet**
> **A-B-C-D-E at 1, 128, 192, 224, 240**
> A - 1 to 126
> B - 128 to 191
> C - 192 to 223
> D - 224 to 239 (multicast)
> E - 240 to 255 (experimental)
> *Why it sticks:* the start numbers rise 1, 128, 192, 224, 240 with the alphabet.

### 3.4 Network security basics

**Definition.** **Network security** is the set of practices that protect networks and data from unauthorised access and attacks.

**Key facts**
1. Threats: malware (virus, worm, trojan, ransomware), phishing, denial of service, eavesdropping, unauthorised access, spoofing.
2. Defences: firewall, antivirus, strong passwords and multi-factor authentication, encryption (HTTPS, WPA2/WPA3 for Wi-Fi), updates and patches, access control, backups, VPN.
3. CIA triad: Confidentiality, Integrity, Availability.
4. Safe habits: change default router passwords, avoid unknown links, do not use open Wi-Fi for banking.

**Worked example**
A school Wi-Fi: use WPA2/WPA3 with a strong passphrase, change the router admin password, and disable WPS.

**Common errors**
Thinking antivirus alone is enough; reusing passwords.

> **🧠 Mnemonic - CIA triad**
> **CIA**
> C - Confidentiality
> I - Integrity
> A - Availability
> *Why it sticks:* the three goals of every security plan.

---

## Unit IV - Maintaining a healthy, safe and secure working environment

### 4.1 Ergonomics

**Definition.** **Ergonomics** is designing the workplace, furniture and equipment to fit the user, reducing strain and increasing comfort and productivity.

**Key facts**
1. Posture: back supported, feet flat, knees about 90 degrees, forearms parallel to the floor, wrists straight.
2. Screen: arm's length, top of screen at or slightly below eye level, reduce glare.
3. Rule of breaks: the **20-20-20** rule - every 20 minutes look at something 20 feet (about 6 m) away for 20 seconds; stand and stretch hourly.
4. Problems from poor ergonomics: eye strain, neck and back pain, repetitive strain injury (RSI), carpal tunnel syndrome.
5. Lighting, ventilation and noise control matter.

**Worked example**
A student working 4 hours sets a reminder every 20 minutes to look away and every hour to stand up.

**Common errors**
Using a laptop on the lap; screen too high or too low.

> **🧠 Mnemonic - eye care**
> **20-20-20**
> 20 minutes of screen work
> 20 feet distance to look at
> 20 seconds of rest
> *Why it sticks:* the same number three times.

### 4.2 Workplace hazards and safety

**Definition.** A **hazard** is a source of possible harm; safety practice prevents accidents.

**Key facts**
1. Electrical: overloaded sockets, frayed wires, wet hands; use MCBs and earthing, switch off and unplug before maintenance.
2. Fire: use correct extinguishers (CO2 for electrical), keep exits clear.
3. Physical: trailing cables, heavy lifting, sharp tools.
4. Hazard signs and colours: red (prohibition/fire), yellow (warning), blue (mandatory), green (safe condition).
5. Report accidents and near misses; keep a first-aid box.
6. E-waste: dispose of old computers and batteries at authorised recyclers.

**Worked example**
A loose cable across the lab floor is a trip hazard; tie it with cable clips or route it along the wall.

**Common errors**
Using water on electrical fires; ignoring small sparks.

### 4.3 First aid

**Definition.** **First aid** is the immediate help given to an injured or ill person before medical help arrives.

**Key facts**
1. Principles: ensure safety, check responsiveness, call for help (emergency number 112 in India), give care, do not move seriously injured persons unnecessarily.
2. Burns: cool with running water for about 10 minutes; do not apply ice or butter.
3. Electric shock: switch off the supply first, do not touch the victim with bare hands; use an insulator.
4. Cuts: apply pressure, clean, dress.
5. CPR (when trained): chest compressions and rescue breaths.
6. Keep a stocked first-aid box and know the nearest hospital.

> ⚠️ Unverified - detailed first-aid and CPR protocols should be taught by an accredited trainer (e.g. Red Cross); these notes give principles only.

**Worked example**
A student gets a mild electric shock: switch off the main supply, move the person with a dry wooden stick, check breathing and call 112 if unwell.

**Common errors**
Touching the victim while the current is on.

### 4.4 Cyber safety

**Definition.** **Cyber safety** is behaving safely online to protect identity, data and wellbeing.

**Key facts**
1. Cyberbullying, grooming, trolling, phishing, identity theft, online fraud, fake news.
2. Protect: strong unique passwords, two-factor authentication, privacy settings, no sharing of OTP/PIN, think before posting, avoid unknown links and apps.
3. Report: cybercrime.gov.in, helpline 1930; keep screenshots as evidence.
4. Legal: Information Technology Act, 2000 (cybercrime offences and penalties); copyright and plagiarism awareness; follow acceptable-use policy.
5. Digital wellbeing: limit screen time, take breaks.

**Worked example**
Someone sends an abusive message: do not reply, take a screenshot, block and report on the platform and to the cyber cell.

**Common errors**
Replying to abusers; sharing OTP with "bank officials".

---

## Unit V - Workplace communication and problem solving

### 5.1 Workplace communication

**Definition.** **Workplace communication** is the exchange of information within and outside an organisation to do work effectively.

**Key facts**
1. Channels: email, meetings, calls, chat/collaboration tools, reports, presentations.
2. Formal and informal; upward, downward, lateral.
3. Teamwork: shared goals, clear roles, listening, respect, resolving conflict.
4. Documentation: user manuals, bug reports, status reports, minutes of meeting.
5. Customer support: greet, listen, identify problem, solve, confirm, record; polite language.

**Worked example**
A helpdesk ticket: "Printer not working in Lab 2 - paper jam error, raised 10:15, assigned to technician". Status updated until resolved.

**Common errors**
Vague problem reports; not confirming resolution with the user.

### 5.2 Problem solving

**Definition.** **Problem solving** is a systematic way to find the cause of a problem and choose the best solution.

**Key facts**
1. Steps: define the problem; collect information; find causes; list solutions; select and implement the best; test; review.
2. Tools: flowcharts, algorithms, pseudocode, decision tables, fishbone (cause-and-effect) diagrams, 5-Whys, brainstorming, trial and elimination.
3. Troubleshooting IT: check power/cables, restart, check the error message, isolate the fault, search documentation, escalate if needed, record the fix.
4. Algorithm properties: finite, unambiguous, input, output, effective.

**Worked example**
Computer will not start: check power cable -> check the socket with another device -> check the monitor connection -> listen for beeps -> escalate. The fault is found at the faulty cable.

**Common errors**
Changing many things at once; not documenting the fix.

> **🧠 Mnemonic - problem-solving steps**
> **DIGSIT = "Define, Investigate, Generate, Select, Implement, Test"**
> D - Define the problem
> I - Investigate causes
> G - Generate solutions
> S - Select the best
> I - Implement
> T - Test and review
> *Why it sticks:* "Do It, Get Some Information, Try".

---

## Practical component (brief)
1. **SQL practical file**: create tables with keys, insert records, run SELECT with WHERE, GROUP BY, HAVING, ORDER BY, and a join; at least 15-20 queries.
2. **Web page development**: build a multi-page site with HTML, CSS and simple JavaScript form validation; include accessibility features.
3. **Networking practical**: identify devices and topology, set IP and test with ping, share a folder or printer, configure Wi-Fi security.
4. **Project and viva**: a small database-plus-web project, with documentation, and a viva on all units.

> ⚠️ Unverified - practical marks split and exact software for 2026-27 follow the CBSE curriculum for code 802 and were not retrieved.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | types of keys | CPAFCS | C - Candidate; P - Primary; A - Alternate; F - Foreign; C - Composite; S - Super |
| 2 | normal forms | 1-2-3 = "Atoms, Whole key, Nothing but the key" | 1NF - atomic values; 2NF - whole key (no partial dependency); 3NF - nothing but the key (no transitive dependency) |
| 3 | SQL command groups | DDL DML DQL DCL TCL = "Dogs Dig, Mice Dash, Quick Cats Test" | DDL - Define structure (CREATE, ALTER, DROP); DML - Manipulate data (INSERT, UPDATE, DELETE); DQL - Query data (SELECT); DCL - Control access (GRANT, REVOKE); TCL - Transaction control (COMMIT, ROLLBACK) |
| 4 | SELECT clause order | SFWGHO = "Some Friends Walk Gladly, Hand-in-hand, Often" | S - SELECT; F - FROM; W - WHERE; G - GROUP BY; H - HAVING; O - ORDER BY |
| 5 | CSS box model, inside to outside | CPBM | C - Content; P - Padding; B - Border; M - Margin |
| 6 | WCAG principles | POUR | P - Perceivable; O - Operable; U - Understandable; R - Robust |
| 7 | topologies | BSRMT | B - Bus; S - Star; R - Ring; M - Mesh; T - Tree |
| 8 | mail protocols | SMTP sends, POP/IMAP pulls | S - SMTP: Send; P - POP3: Pull to device; I - IMAP: Inspect on server |
| 9 | IPv4 classes by first octet | A-B-C-D-E at 1, 128, 192, 224, 240 | A - 1 to 126; B - 128 to 191; C - 192 to 223; D - 224 to 239 (multicast); E - 240 to 255 (experimental) |
| 10 | CIA triad | CIA | C - Confidentiality; I - Integrity; A - Availability |
| 11 | eye care | 20-20-20 | 20 minutes of screen work; 20 feet distance to look at; 20 seconds of rest |
| 12 | problem-solving steps | DIGSIT = "Define, Investigate, Generate, Select, Implement, Test" | D - Define the problem; I - Investigate causes; G - Generate solutions; S - Select the best; I - Implement; T - Test and review |

---

## Sources
- CBSE Academic - Information Technology (802) Class XII curriculum and handbook (cbseacademic.nic.in/skill-education.html)
- W3C WCAG 2; RFC 791/8200 (IP); Information Technology Act, 2000
- Parent syllabus: `01-School/Class-12/State/LD-Lakshadweep/LD_Class-12_Vocational.md`
