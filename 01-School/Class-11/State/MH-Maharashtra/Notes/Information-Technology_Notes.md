---
notes_for: school|MH|Class-11|Commerce
board: MSBSHSE (Maharashtra State Board), Balbharati
level: Class 11 / FYJC (Senior Secondary) - Commerce
subject: Information Technology
textbook: Information Technology, Standard Eleven (Balbharati)
session: 2026-27
mnemonic_count: 8
last_written: 2026-10-12
---

# Maharashtra Class 11 (FYJC) - Information Technology: Complete Study Notes
*Based on the syllabus in `../MH_Class-11_Commerce.md` 3.4.3 - Textbook: Information Technology, Standard Eleven (Balbharati) - Pattern: 80 theory + 20 internal = 100 (some colleges 60 + 40)*

## How to use these notes
The parent syllabus lists content areas in a single paragraph (no chapter table); each is an Area and each named topic a sub-heading. Every chapter/sub-topic in the syllabus table has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and (where there is a list) a mnemonic. All mnemonics are collected in **Section Mnemonics Master List** at the end.

> ⚠️ Unverified - the parent file gives no chapter list for IT; headings follow its content paragraph. Chapter order, depth and the programming language prescribed (if any) should be checked against the Balbharati IT book.


---

## Area 1 - Fundamentals of Information Technology and Computer Systems

### 1.1 Information technology and computer systems

**Definition.** **Information Technology (IT)** is the use of computers, networks and software to create, store, process and communicate information.

**Key facts**
1. A computer system = hardware + software + people + data.
2. Hardware: input, CPU, memory, output, storage.
3. Software: system software and application software.

**Rules.** Information processing cycle: input -> process -> output -> storage.

**Worked example.** A teacher types marks (input), the spreadsheet computes totals (process) and prints results (output).

**Common errors.** Calling the CPU the whole computer.

> **🧠 Mnemonic - Information processing cycle**
> **IPOS**
> I - Input
> P - Process
> O - Output
> S - Storage
> *Why it sticks:* 'I Print Our Sheets'.

### 1.2 Generations, types and memory

**Definition.** Computers evolved through five generations (vacuum tube, transistor, IC, microprocessor, AI).

**Key facts**
1. Types: micro, mini, mainframe, super.
2. Memory: RAM (volatile), ROM (non-volatile), cache; storage: HDD, SSD, optical, flash.
3. Units: 8 bits = 1 byte; 1 KB = 1024 bytes.

**Rules.** Primary memory is faster but volatile (RAM).

**Worked example.** A 2 GB file needs 2 x 1024 MB.

**Common errors.** Saying ROM is volatile.

> **🧠 Mnemonic - Generations**
> **VTIMA**
> V - Vacuum tube
> T - Transistor
> I - Integrated circuit
> M - Microprocessor
> A - Artificial intelligence
> *Why it sticks:* 'Very Tiny Ice Makes Ants'.

---

## Area 2 - Internet and Web Technology

### 2.1 Internet and the World Wide Web

**Definition.** The **Internet** is a global network of networks; the **WWW** is a system of web pages accessed through browsers using HTTP.

**Key facts**
1. IP address identifies a device; DNS converts domain names to IP addresses; URL is a web address.
2. Services: email, search, social media, VoIP.

**Rules.** Web page requested via browser -> server responds with HTML.

**Worked example.** Typing a URL loads a page from a web server.

**Common errors.** Using Internet and WWW as synonyms.

### 2.2 HTML tags and page structure

**Definition.** **HTML** (HyperText Markup Language) describes the structure of a web page using tags.

**Key facts**
1. Structure: <html><head><title></title></head><body></body></html>.
2. Common tags: <h1>-<h6> headings, <p> paragraph, <br> line break, <a href> link, <img src> image, <ul><ol><li> lists, <table><tr><td>.

**Rules.** Tags are paired: opening and closing.

**Worked example.** <h1>Welcome</h1><p>Hello</p>

**Common errors.** Forgetting to close tags.

> **🧠 Mnemonic - Basic HTML skeleton**
> **HTBF**
> H - html root
> T - head with title
> B - body
> F - finish: closing tags
> *Why it sticks:* Open tags in nested order, close in reverse.

### 2.3 Basic CSS

**Definition.** **CSS** (Cascading Style Sheets) controls presentation: colour, font, layout.

**Key facts**
1. Syntax: selector { property: value; }.
2. Inline, internal and external styles.

**Rules.** p { color: blue; font-size: 14px; }

**Worked example.** h1 { text-align: center; }

**Common errors.** Using HTML tags for styling instead of CSS.

### 2.4 Introduction to JavaScript

**Definition.** **JavaScript** is a scripting language that makes web pages interactive.

**Key facts**
1. Used for validation, events, dynamic content; embedded using <script>.
2. Variables via var/let; alert() shows a message.

**Rules.** Runs in the browser.

**Worked example.** alert('Hello');

**Common errors.** Confusing JavaScript with Java.

---

## Area 3 - DBMS Concepts, Tables, Keys and Basic SQL

### 3.1 DBMS concepts and tables

**Definition.** A **DBMS** is software to create, store and manage a database.

**Key facts**
1. Table = rows (records/tuples) and columns (fields/attributes).
2. Advantages: less redundancy, data integrity, security, sharing.

**Rules.** Database -> table -> record -> field.

**Worked example.** A Student table with fields Roll_No, Name, Marks.

**Common errors.** Calling a row a field.

### 3.2 Keys

**Definition.** Keys identify records.

**Key facts**
1. Primary key: unique, not null; candidate key; foreign key refers to a primary key of another table; composite key.

**Rules.** One primary key per table.

**Worked example.** Roll_No is primary key of Student.

**Common errors.** Allowing duplicate primary keys.

> **🧠 Mnemonic - Keys**
> **PCFC**
> P - Primary
> C - Candidate
> F - Foreign
> C - Composite
> *Why it sticks:* 'Please Call Friends Carefully'.

### 3.3 Basic SQL

**Definition.** **SQL** (Structured Query Language) manages relational data.

**Key facts**
1. DDL: CREATE, ALTER, DROP; DML: INSERT, UPDATE, DELETE; query: SELECT ... FROM ... WHERE.

**Rules.** SELECT columns FROM table WHERE condition;

**Worked example.** SELECT Name FROM Student WHERE Marks > 80;

**Common errors.** Writing WHERE before FROM.

> **🧠 Mnemonic - SQL clauses order**
> **SFW**
> S - SELECT
> F - FROM
> W - WHERE
> *Why it sticks:* 'Some Fish Wriggle'.

---

## Area 4 - E-commerce and E-governance

### 4.1 E-commerce models

**Definition.** **E-commerce** is buying and selling over the internet.

**Key facts**
1. Models: B2B, B2C, C2C, C2B, B2G.
2. Examples: Amazon (B2C), OLX (C2C), IndiaMART (B2B).

**Rules.** Model name = seller-to-buyer.

**Worked example.** Buying a book on Flipkart is B2C.

**Common errors.** Mixing C2B and B2C.

> **🧠 Mnemonic - E-commerce models**
> **BCG**
> B2B - business to business
> B2C - business to consumer
> C2C - consumer to consumer
> B2G - business to government
> *Why it sticks:* Say 'B-C-G' to recall the four pairs.

### 4.2 Payment gateways and security

**Definition.** A **payment gateway** securely authorises online payments.

**Key facts**
1. Methods: cards, net banking, UPI, wallets.
2. Security: SSL/https, OTP, two-factor authentication, encryption.

**Rules.** Look for https and padlock.

**Worked example.** UPI payment on a shopping app.

**Common errors.** Sharing OTP.

### 4.3 E-governance

**Definition.** **E-governance** is the use of IT to deliver government services.

**Key facts**
1. Types: G2C, G2B, G2G.
2. Examples: Digital India, e-filing of tax, DigiLocker, Aaple Sarkar (Maharashtra).

**Rules.** Benefits: transparency, speed, reduced corruption.

**Worked example.** Filing income tax return online.

**Common errors.** Calling e-governance e-commerce.

---

## Area 5 - Cyber Law and Cyber Safety

### 5.1 The IT Act and cybercrime

**Definition.** The **Information Technology Act, 2000** gives legal recognition to electronic records and defines cybercrimes.

**Key facts**
1. Cybercrimes: hacking, phishing, identity theft, cyberstalking, spreading viruses, online fraud.
2. Cyber cells investigate.

**Rules.** Report cybercrime at cybercrime.gov.in or 1930.

**Worked example.** Phishing email asks for bank details.

**Common errors.** Responding to unknown links.

### 5.2 Digital signatures

**Definition.** A **digital signature** is an electronic way of authenticating a document using a certificate.

**Key facts**
1. Uses public key cryptography; issued by Certifying Authorities; ensures authenticity, integrity, non-repudiation.

**Rules.** Digital signature != scanned signature.

**Worked example.** Signing GST returns using a DSC.

**Common errors.** Treating them as the same.

### 5.3 IT ethics and cyber safety

**Definition.** Ethics: respect privacy, copyright, no piracy.

**Key facts**
1. Safety: strong passwords, antivirus, updates, privacy settings, avoid public Wi-Fi for banking.

**Rules.** Think before you click.

**Worked example.** Using a licensed software instead of pirated.

**Common errors.** Reusing passwords.

> **🧠 Mnemonic - Cyber safety**
> **PAUSE**
> P - Passwords strong
> A - Antivirus on
> U - Updates installed
> S - Settings private
> E - Ethics followed
> *Why it sticks:* Pause before you click.

---

## Area 6 - Office Automation and Productivity Software

### 6.1 Word processor, spreadsheet and presentation software

**Definition.** Word processors (Word) create documents; spreadsheets (Excel) calculate; presentation software (PowerPoint) make slides.

**Key facts**
1. Spreadsheet formulas: =SUM(A1:A5), =AVERAGE(), =IF().
2. Features: formatting, tables, charts, mail merge, templates.

**Rules.** Start formulas with =.

**Worked example.** =SUM(B2:B6) totals marks.

**Common errors.** Forgetting =.

### 6.2 Email and cloud productivity

**Definition.** Email, calendar and cloud storage (Google Drive, OneDrive) allow collaboration.

**Key facts**
1. Cloud: online storage and shared editing.

**Rules.** Use sharing permissions carefully.

**Worked example.** Sharing a document link with edit rights.

**Common errors.** Public links to private files.

---

## Area 7 - Emerging Technologies (Cloud, AI in Outline)

### 7.1 Cloud computing

**Definition.** **Cloud computing** delivers computing services over the internet.

**Key facts**
1. Service models: IaaS, PaaS, SaaS; deployment: public, private, hybrid.

**Rules.** Pay as you use.

**Worked example.** Gmail is SaaS.

**Common errors.** Mixing IaaS and SaaS.

> **🧠 Mnemonic - Cloud service models**
> **IPS**
> I - Infrastructure as a Service
> P - Platform as a Service
> S - Software as a Service
> *Why it sticks:* Infrastructure at the bottom, Software at the top.

### 7.2 Artificial intelligence in outline

**Definition.** **AI** is the ability of machines to perform tasks that normally require human intelligence.

**Key facts**
1. Examples: voice assistants, recommendations, chatbots.
2. Machine learning learns from data.

**Rules.** AI needs data.

**Worked example.** Spam filter learns to flag junk email.

**Common errors.** Believing AI is always correct.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Information processing cycle | IPOS | I - Input; P - Process; O - Output; S - Storage |
| 2 | Generations | VTIMA | V - Vacuum tube; T - Transistor; I - Integrated circuit; M - Microprocessor; A - Artificial intelligence |
| 3 | Basic HTML skeleton | HTBF | H - html root; T - head with title; B - body; F - finish: closing tags |
| 4 | Keys | PCFC | P - Primary; C - Candidate; F - Foreign; C - Composite |
| 5 | SQL clauses order | SFW | S - SELECT; F - FROM; W - WHERE |
| 6 | E-commerce models | BCG | B2B - business to business; B2C - business to consumer; C2C - consumer to consumer; B2G - business to government |
| 7 | Cyber safety | PAUSE | P - Passwords strong; A - Antivirus on; U - Updates installed; S - Settings private; E - Ethics followed |
| 8 | Cloud service models | IPS | I - Infrastructure as a Service; P - Platform as a Service; S - Software as a Service |

---

## Sources
- Parent syllabus: `../MH_Class-11_Commerce.md` section 3.4.3.
- Information Technology, Standard Eleven (Balbharati); Information Technology Act, 2000.
