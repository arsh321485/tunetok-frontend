---
notes_for: school|MH|Class-12|Commerce
board: MSBSHSE (Maharashtra State Board, HSC)
level: Class 12 (SYJC) - Commerce
subject: Information Technology
textbook: Information Technology (Commerce), Standard Twelve (Balbharati)
session: 2026-27
mnemonic_count: 7
last_written: 2026-10-17
---

# Maharashtra HSC Class 12 Commerce — Information Technology: Complete Study Notes
*Based on the syllabus in `../MH_Class-12_Commerce.md` §3.6 · Textbook: Information Technology (Commerce), Std XII (Balbharati)*

## How to use these notes
The parent syllabus lists coverage areas for §3.6 as a bullet summary rather than a chapter table, so each listed area is a `##` unit and each named topic within it has a `###` heading. Split: 80 theory + 20 practical/internal. Mnemonics are in the Master List.

> ⚠️ Unverified — the parent file does not list the Balbharati chapter titles or order for Std XII IT; the units below follow the coverage line (web design; server-side scripting and hosting; DBMS and SQL; e-commerce and e-governance; cyber law and security; emerging technologies). Check the textbook contents page.

---

## Unit 1 — Advanced Web Design: HTML5, CSS, JavaScript and XML

### 1.1 HTML5

**Definition.** **HTML5** (HyperText Markup Language, version 5) is the standard markup language for structuring web pages.

**Key facts**
1. Document skeleton: `<!DOCTYPE html>`, `<html>`, `<head>` (with `<title>`, `<meta>`), `<body>`.
2. **Semantic elements**: `<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`.
3. **Multimedia** without plug-ins: `<audio>`, `<video>`, `<canvas>`, `<svg>`.
4. **Form input types**: email, date, number, range, url, search, colour; attributes `placeholder`, `required`.
5. Tags `<a href>`, `<img src alt>`, `<table>`, `<ul>`, `<ol>`, `<form>`.

**Worked example.**
```
<!DOCTYPE html>
<html><head><title>My Page</title></head>
<body><h1>Welcome</h1><p>Hello!</p></body></html>
```

**Common errors.** Missing closing tag; omitting `alt` in `<img>`; using deprecated tags like `<font>`.

> **🧠 Mnemonic — HTML5 semantic elements**
> **"H-N-S-A-A-F"**
> H — Header
> N — Nav
> S — Section
> A — Article
> A — Aside
> F — Footer
> *Why it sticks:* "Hens Never Sit Above A Fox" — top to bottom of a page.

### 1.2 CSS

**Definition.** **CSS** (Cascading Style Sheets) separates presentation from content.

**Key facts**
1. Syntax: `selector { property: value; }`.
2. Types: **inline** (style attribute), **internal** (`<style>` in head), **external** (`<link rel="stylesheet" href>`). Priority: inline > internal > external (the last defined wins on equal specificity).
3. Selectors: element, class (`.name`), id (`#name`), group, descendant.
4. **Box model**: content → padding → border → margin.
5. Properties: colour, background, font-family, font-size, text-align, display, position, float.

**Worked example.** `p.note { color: blue; font-size: 14px; }` styles `<p class="note">`.

> **🧠 Mnemonic — CSS box model, inside out**
> **"CPBM"**
> C — Content
> P — Padding
> B — Border
> M — Margin
> *Why it sticks:* "Chocolate Pudding Beats Milk" — the layers from the centre outward.

### 1.3 JavaScript

**Definition.** **JavaScript** is a client-side scripting language that makes web pages interactive.

**Key facts**
1. Included via `<script>` tag (internal or external `src`).
2. Variables: `var`, `let`, `const`; data types: number, string, boolean, null, undefined, object.
3. Operators: arithmetic, comparison, logical; control: `if/else`, `switch`, loops `for`, `while`.
4. Functions: `function name(params) { ... }`; events: `onclick`, `onload`, `onchange`, `onmouseover`.
5. DOM access: `document.getElementById("id").innerHTML`; dialogs: `alert()`, `prompt()`, `confirm()`.
6. Form validation before submit.

**Worked example.**
```
function add(a, b){ return a + b; }
document.getElementById("out").innerHTML = add(2, 3);   // shows 5
```

**Common errors.** Using `=` instead of `==`/`===`; case-sensitivity mistakes (`getElementbyId`).

### 1.4 XML

**Definition.** **XML** (eXtensible Markup Language) stores and transports data using user-defined tags.

**Key facts.** Must have a single root element; tags must be properly nested and closed; case-sensitive; attribute values in quotes. Optional DTD/XSD defines structure. HTML displays data; XML describes data.

**Worked example.** `<student><name>Asha</name><roll>12</roll></student>`

| Basis | HTML | XML |
|---|---|---|
| Purpose | Display | Describe/transport data |
| Tags | Predefined | User-defined |
| Closing tags | Sometimes optional | Mandatory |
| Case | Insensitive | Sensitive |

---

## Unit 2 — Server-Side Scripting and Web Hosting

### 2.1 Server-side scripting

**Definition.** **Server-side scripting** runs scripts on the web server, which generates HTML sent to the browser. Languages: PHP, ASP.NET, JSP, Python, Node.js.

**Key facts.** Client-side (JavaScript) vs server-side (PHP): the former runs in the browser and is visible to the user; the latter runs on the server and its source stays hidden. Uses: database access, authentication, dynamic pages, form processing (GET and POST).

**Worked example.** PHP: `<?php echo "Hello"; ?>` outputs Hello. Form data: `$_POST['name']`.

### 2.2 Web hosting

**Definition.** **Web hosting** is the service of storing a website on a server connected to the internet so it is accessible to users. A **domain name** (e.g. example.com) is the site's address resolved by **DNS**.

**Key facts.** Types of hosting: **shared**, **VPS**, **dedicated**, **cloud**, free hosting. Steps: choose domain → register → choose a host → upload files by FTP → configure DNS.

> **🧠 Mnemonic — Types of web hosting**
> **"SVDC"**
> S — Shared
> V — VPS (Virtual Private Server)
> D — Dedicated
> C — Cloud
> *Why it sticks:* "Sharing Virtual Dedicated Clouds" — least to most control.

---

## Unit 3 — DBMS and SQL

### 3.1 Database concepts

**Definition.** A **database** is an organised collection of related data; a **DBMS** (Database Management System) is software to create, manage and access it (e.g. MySQL, Oracle).

**Key facts.** Terms: **table (relation), row (record/tuple), column (field/attribute)**; **primary key** (unique, not null), **foreign key** (links tables), **candidate key**. Advantages: reduces redundancy, consistency, security, sharing. Data models: hierarchical, network, relational.

### 3.2 Data types and normalisation (introductory)

**Key facts.** Types: INT, FLOAT, CHAR, VARCHAR, DATE. **Normalisation** reduces redundancy — 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive dependency). > ⚠️ Unverified — depth of normalisation in Std XII IT is not stated in the parent file.

### 3.3 SQL — DDL commands

**Definition.** **SQL** (Structured Query Language) is the standard language for relational databases. **DDL**: CREATE, ALTER, DROP.

**Worked example.**
```
CREATE TABLE student (roll INT PRIMARY KEY, name VARCHAR(30), marks INT);
ALTER TABLE student ADD city VARCHAR(20);
DROP TABLE student;
```

### 3.4 SQL — DML commands and SELECT queries

**Key facts.** **DML**: INSERT, UPDATE, DELETE, SELECT. Clauses: WHERE, ORDER BY, GROUP BY, HAVING, DISTINCT. Aggregate functions: COUNT, SUM, AVG, MIN, MAX. Operators: LIKE, BETWEEN, IN, AND/OR/NOT. Joins combine tables.

**Worked example.**
```
INSERT INTO student VALUES (1,'Asha',85);
SELECT name FROM student WHERE marks > 80 ORDER BY name;
UPDATE student SET marks = 90 WHERE roll = 1;
SELECT AVG(marks) FROM student;
```

### 3.5 DCL/TCL commands

**Key facts.** **DCL**: GRANT, REVOKE (permissions). **TCL**: COMMIT, ROLLBACK, SAVEPOINT.

> **🧠 Mnemonic — Groups of SQL commands**
> **"DDL-DML-DCL-TCL"**
> DDL — Define structure: CREATE, ALTER, DROP
> DML — Manipulate data: INSERT, UPDATE, DELETE, SELECT
> DCL — Control access: GRANT, REVOKE
> TCL — Transactions: COMMIT, ROLLBACK
> *Why it sticks:* D-D-D-T: Define, Data, Dole out rights, Transactions.

**Common errors.** UPDATE/DELETE without WHERE (affects all rows); `=` NULL instead of `IS NULL`.

---

## Unit 4 — E-commerce and E-governance

### 4.1 E-commerce — models

**Definition.** **E-commerce** is buying and selling of goods and services over the internet.

**Key facts.** Models: **B2B** (Alibaba), **B2C** (Amazon, Flipkart), **C2C** (OLX), **C2B**, **B2G**. Advantages: reach, 24x7, lower cost. Disadvantages: security, no physical inspection.

### 4.2 Payment gateways

**Definition.** A **payment gateway** securely transfers payment information between the customer, merchant and bank (e.g. Razorpay, PayU, CCAvenue).

**Key facts.** Payment modes: credit/debit card, net banking, UPI, wallets, COD. Security: SSL/TLS (https), OTP, 3-D Secure, tokenisation.

### 4.3 Digital signatures

**Definition.** A **digital signature** is an electronic, encrypted stamp authenticating the sender and ensuring that the data is not altered. It uses **asymmetric (public-private) key cryptography** and hashing; issued through a **Certifying Authority (CA)** as a Digital Signature Certificate (DSC). Legal recognition under the IT Act, 2000.

**Key facts.** Provides authentication, integrity, non-repudiation.

> **🧠 Mnemonic — What a digital signature gives**
> **"AIN"**
> A — Authentication
> I — Integrity
> N — Non-repudiation
> *Why it sticks:* "Sign it, and you can't say Nay."

### 4.4 E-governance

**Definition.** **E-governance** is the use of ICT by government to deliver services and information to citizens, business and other agencies.

**Key facts.** Models/types: **G2C** (citizens: Aadhaar, e-filing), **G2B** (business: GST portal, MCA21), **G2G** (government departments), **G2E** (employees). Examples: Digital India, DigiLocker, UMANG, e-Courts, MahaOnline, Aaple Sarkar. Benefits: transparency, speed, reduced corruption. Challenges: digital divide, security, literacy.

---

## Unit 5 — Cyber Law, Cyber Crime and IT Security

### 5.1 Cyber crime

**Definition.** **Cyber crime** is an unlawful act in which a computer is a tool, target or both.

**Key facts.** Types: hacking, phishing, identity theft, cyber stalking and bullying, malware and ransomware, online fraud, cyber terrorism, software piracy, data theft, denial of service.

### 5.2 Cyber law — IT Act, 2000

**Key facts.** The **Information Technology Act, 2000** (amended 2008) provides legal recognition to electronic records and digital signatures and defines cyber offences and penalties (e.g. Sec. 66 computer related offences, 66C identity theft, 66D cheating by personation, 66E privacy, 67 obscene material). Adjudicating officers, Cyber Appellate Tribunal (now TDSAT). > ⚠️ Unverified — section numbers are given from the IT Act as generally cited; confirm against the textbook.

### 5.3 IT security

**Key facts.** Threats: virus, worm, Trojan, spyware, ransomware, phishing. Safeguards: antivirus, firewall, strong passwords, two-factor authentication, encryption, backups, software updates, safe browsing, reporting to cyber-crime portal.

> **🧠 Mnemonic — Basic IT security measures**
> **"FAB-PEN"**
> F — Firewall
> A — Antivirus
> B — Backup
> P — Passwords (strong)
> E — Encryption
> N — Never share OTP/PIN
> *Why it sticks:* "FAB PEN" — a fab pen signs only safe documents.

### 5.4 Ethics and intellectual property

**Key facts.** Copyright, patent, trademark; plagiarism; open source and licences; netiquette.

---

## Unit 6 — Emerging Technologies (introductory)

### 6.1 Cloud computing

**Definition.** **Cloud computing** is the delivery of computing resources (servers, storage, software) over the internet on demand. Service models: **IaaS, PaaS, SaaS**; deployment: public, private, hybrid.

### 6.2 Internet of Things (IoT)

**Definition.** **IoT** is a network of physical devices embedded with sensors and software that collect and exchange data over the internet. Examples: smart home, wearable, smart meters, connected vehicles.

### 6.3 Artificial Intelligence (AI)

**Definition.** **AI** is the ability of machines to perform tasks requiring human intelligence — learning, reasoning, perception. Related: machine learning, natural language processing, computer vision, chatbots.

> **🧠 Mnemonic — Cloud service models**
> **"I-P-S: Infrastructure, Platform, Software"**
> IaaS — Infrastructure as a Service (servers, storage)
> PaaS — Platform as a Service (developer tools)
> SaaS — Software as a Service (ready apps)
> *Why it sticks:* from the bottom of the stack up to the finished product.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HTML5 semantic elements | "H-N-S-A-A-F" | H — Header; N — Nav; S — Section; A — Article; A — Aside; F — Footer |
| 2 | CSS box model, inside out | "CPBM" | C — Content; P — Padding; B — Border; M — Margin |
| 3 | Types of web hosting | "SVDC" | S — Shared; V — VPS (Virtual Private Server); D — Dedicated; C — Cloud |
| 4 | Groups of SQL commands | "DDL-DML-DCL-TCL" | DDL — Define structure: CREATE, ALTER, DROP; DML — Manipulate data: INSERT, UPDATE, DELETE, SELECT; DCL — Control access: GRANT, REVOKE; TCL — Transactions: COMMIT, ROLLBACK |
| 5 | What a digital signature gives | "AIN" | A — Authentication; I — Integrity; N — Non-repudiation |
| 6 | Basic IT security measures | "FAB-PEN" | F — Firewall; A — Antivirus; B — Backup; P — Passwords (strong); E — Encryption; N — Never share OTP/PIN |
| 7 | Cloud service models | "I-P-S: Infrastructure, Platform, Software" | IaaS — Infrastructure as a Service (servers, storage); PaaS — Platform as a Service (developer tools); SaaS — Software as a Service (ready apps) |

---

## Sources
- Information Technology (Commerce), Std XII, Balbharati.
- Information Technology Act, 2000 (amended 2008).
- Parent syllabus: `../MH_Class-12_Commerce.md` §3.6.
