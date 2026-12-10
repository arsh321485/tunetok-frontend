---
notes_for: school|CG|Class-12|Vocational
board: CGBSE
level: Class 12 (Senior Secondary / HSSC) — NSQF Level 4
subject: Information Technology / IT-ITeS (Vocational)
textbook: PSSCIVE Class XII student handbook for the IT-ITeS job role (NSQF Level 4)
session: 2026-27
mnemonic_count: 8
last_written: 2026-10-16
---

# CGBSE Class 12 Vocational — Information Technology / IT-ITeS: Study Notes
*Based on the syllabus in `../CG_Class-12_Vocational.md` §3.3 · Textbook: PSSCIVE Class XII student handbook, IT-ITeS job role (NSQF Level 4)*

> ⚠️ **Provisional scope.** The CG syllabus lists this trade's outline only (eight coverage items); CGBSE has not published unit-wise marks or detailed sub-topics. These notes follow the PSSCIVE/NSQF Level 4 pattern and are provisional. Board-specific details (paper pattern, practical marks, Chhattisgarh schemes) are marked Unverified where relevant.

## How to use these notes
Each `##` Unit groups the syllabus items; each `###` is one syllabus item, with Definition, Key facts, Rules/steps, Worked example, Common errors and a 🧠 mnemonic where there is a list or sequence. Mnemonics are decoded directly below the trigger and gathered in the Master List at the end.

---

## Unit 1 — Employability Skills

### 1.1 Employability skills (communication, self-management, ICT, entrepreneurship, green skills)

**Definition.** **Employability skills** are the generic, non-technical skills that make a person able to get, keep and progress in a job in any sector. In PSSCIVE vocational courses they are delivered as a common module of five areas: communication, self-management, ICT, entrepreneurship and green skills.

**Key facts**
1. *Communication skills*: verbal, non-verbal and written; includes active listening, courtesy and clarity. The communication cycle: sender, message, channel, receiver, feedback. Barriers: noise, language, emotion, assumptions.
2. *Self-management*: grooming, punctuality, time management, goal setting, positive attitude, stress and anger control, teamwork.
3. *ICT skills*: using computers, internet, email, office software and digital tools safely at work.
4. *Entrepreneurship*: an entrepreneur identifies an opportunity, plans a venture, arranges resources and bears risk. Qualities: initiative, risk-taking, creativity, persistence.
5. *Green skills*: practices that save resources and reduce pollution at work (energy saving, waste segregation, e-waste handling, paperless work).

**Rules / steps**
- Good goals are SMART (below). A basic business idea is checked for demand, cost, competition and skills required.
- Switch off idle devices; recycle e-waste through authorised collectors rather than ordinary dustbins.

**Worked example.** A trainee helpdesk executive is late thrice in a week and gives short, unclear answers to a caller. Corrections: plan travel with a 15-minute buffer (self-management); greet, listen, paraphrase the problem, give next step and confirm (communication); mute the idle monitor and print double-sided only when needed (green skills).

**Common errors**
- Treating communication as only speaking; listening and feedback are half of it.
- Confusing an entrepreneur (takes risk, creates a venture) with a manager (runs an existing one).

> **🧠 Mnemonic — SMART goals**
> **SMART**
> S — Specific
> M — Measurable
> A — Achievable
> R — Relevant
> T — Time-bound
> *Why it sticks:* a SMART goal is one you can aim at, count and date.

---

## Unit 2 — Web Development

### 2.1 Web development — HTML5, CSS, basic scripting

**Definition.** **HTML5** (HyperText Markup Language, version 5) structures web page content using tags. **CSS** (Cascading Style Sheets) controls presentation — colour, layout, fonts. **Scripting** (typically JavaScript) adds behaviour, running in the browser.

**Key facts**
1. Basic page skeleton: `<!DOCTYPE html>`, `<html>`, `<head>` (title, meta, links), `<body>` (visible content).
2. Common tags: headings `<h1>`–`<h6>`, paragraph `<p>`, link `<a href="...">`, image `<img src="..." alt="...">`, lists `<ul>/<ol>/<li>`, table `<table>/<tr>/<td>/<th>`, form `<form>/<input>/<button>`.
3. HTML5 semantic elements: `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`; media elements `<audio>`, `<video>`.
4. CSS can be inline (style attribute), internal (`<style>` in head) or external (`.css` file linked with `<link rel="stylesheet">`). Syntax: `selector { property: value; }`. Selectors: element, `.class`, `#id`.
5. The **box model**: content, padding, border, margin.
6. JavaScript is included with `<script>`; basic ideas — variables, `if`, loops, functions, events (`onclick`), changing page content via the DOM.

**Rules / steps — building a simple page**
1. Create the `.html` file; add the skeleton and a `<title>`.
2. Add content with semantic tags. 3. Link an external stylesheet. 4. Style with selectors. 5. Add a small script (e.g. a button that shows an alert). 6. Test in a browser; validate and fix errors.

**Worked example.** Job role: junior web developer making a shop page.
```
<h1 class="title">Sharma Stores</h1>
<p>Open 9 am – 8 pm</p>
<style>.title { color: darkgreen; text-align: center; }</style>
```
The class selector `.title` styles only the heading; the paragraph stays default. Adding `<button onclick="alert('Welcome')">Hi</button>` shows a message on click.

**Common errors**
- Forgetting closing tags or quotes around attribute values.
- Omitting `alt` on images (hurts accessibility).
- Confusing `id` (unique) with `class` (reusable).
- Mixing up padding (inside border) and margin (outside).

> **🧠 Mnemonic — CSS box model, inside to outside**
> **C-P-B-M** — "Cats Purr By Mittens"
> C — Content
> P — Padding
> B — Border
> M — Margin
> *Why it sticks:* a cat (content) wearing mittens: each layer wraps the one before it.

---

## Unit 3 — Database Management

### 3.1 Database management — relational concepts, SQL queries, forms and reports

**Definition.** A **database** is an organised collection of related data. A **DBMS** is software that creates, stores and manages it. In a **relational database** data is held in **tables** (relations) made of rows (records/tuples) and columns (fields/attributes). **SQL** (Structured Query Language) is the standard language to define and query such data.

**Key facts**
1. **Primary key**: uniquely identifies each row; cannot be NULL or duplicate. **Foreign key**: a column that refers to the primary key of another table, linking the tables. **Candidate key**: any column(s) that could serve as primary key.
2. SQL categories: DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK).
3. Clause order in SELECT: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.
4. Aggregate functions: COUNT, SUM, AVG, MIN, MAX.
5. A **form** is an interface for entering/editing records; a **report** is a formatted, printable summary of query results (e.g. in MySQL front-ends, LibreOffice Base or MS Access).
6. Normalisation reduces redundancy by splitting tables; relationships can be one-to-one, one-to-many, many-to-many.

**Rules / steps**
- Syntax: `SELECT col FROM table WHERE condition ORDER BY col;`. Text values go in quotes. WHERE filters rows before grouping; HAVING filters groups after.
- Design flow: identify entities, define tables and keys, set relationships, create forms for input, build queries, design reports.

**Worked example.** Table `Student(RollNo, Name, Class, Marks)`.
- `SELECT Name, Marks FROM Student WHERE Marks >= 60 ORDER BY Marks DESC;` lists those who scored 60+ from highest.
- `SELECT Class, AVG(Marks) FROM Student GROUP BY Class;` — for marks 60, 80, 70 in one class the average is (60+80+70)/3 = 70.
- `UPDATE Student SET Marks = 75 WHERE RollNo = 3;` — without WHERE every row would change.

**Common errors**
- Running UPDATE/DELETE without WHERE.
- Using WHERE with aggregate functions (use HAVING).
- Treating a duplicate-able column (e.g. Name) as primary key.

> **🧠 Mnemonic — SQL SELECT clause order**
> **"Some Friends Walk Gently Home On time"**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* the sentence order is the order you must write the clauses.

---

## Unit 4 — Spreadsheet and Data Analysis

### 4.1 Spreadsheet and data analysis at an advanced level

**Definition.** A **spreadsheet** is a grid of cells (columns A, B, …; rows 1, 2, …) used to store, calculate and analyse data. **Advanced** use means functions, lookups, sorting/filtering, pivot tables and charts across sheets.

**Key facts**
1. A formula begins with `=`. Cell references: relative (`A1`), absolute (`$A$1`), mixed (`$A1`).
2. Common functions: `SUM`, `AVERAGE`, `COUNT`, `MAX`, `MIN`, `IF`, `COUNTIF`, `SUMIF`, `VLOOKUP`, `ROUND`.
3. `VLOOKUP(value, table, column_index, FALSE)` — last argument FALSE (0) gives exact match; looks up in the first column of the table.
4. Tools: sort, filter, conditional formatting, data validation, freeze panes, **pivot table** (summarises data by categories), charts (column, line, pie).
5. Error values: `#DIV/0!` (division by zero), `#NAME?` (unknown function/name), `#REF!` (invalid reference), `#VALUE!` (wrong type), `#N/A` (lookup not found).

**Rules / steps — analysing data**
1. Clean data (remove blanks/duplicates). 2. Apply formulas. 3. Sort/filter. 4. Build pivot table. 5. Choose a chart suiting the data (trend → line, share → pie, comparison → column). 6. Check and present.

**Worked example.** Sales sheet: B2:B6 = 200, 150, 300, 250, 100.
`=SUM(B2:B6)` = 1000; `=AVERAGE(B2:B6)` = 200; `=COUNTIF(B2:B6,">=200")` = 3; `=IF(B2>=200,"High","Low")` returns "High". A 10% commission: `=B2*10%` = 20.

**Common errors**
- Copying a formula that needed an absolute reference (`$`), so it drifts.
- Omitting FALSE in VLOOKUP and getting a wrong approximate match.
- Storing numbers as text.

> **🧠 Mnemonic — Spreadsheet error values**
> **"DiVide, NAMe, REFer, VALue, N/A"**
> #DIV/0! — divided by zero
> #NAME? — misspelt function/name
> #REF! — deleted/invalid reference
> #VALUE! — wrong data type
> #N/A — lookup value not available
> *Why it sticks:* each word hints at its cause.

---

## Unit 5 — Computer Systems and Networks

### 5.1 Maintenance of computer systems and networks

**Definition.** **Maintenance** is the routine care and repair of hardware, software and network components so that they keep working reliably. **Preventive maintenance** is done before faults occur; **corrective maintenance** fixes a fault after it occurs.

**Key facts**
1. Hardware parts: CPU, RAM, motherboard, SMPS (power supply), hard disk/SSD, monitor, keyboard, mouse, printer.
2. Preventive tasks: dust cleaning, checking cables and connectors, UPS/earthing check, disk clean-up and defragmentation (HDD only), updating OS and antivirus, backing up data, checking logs.
3. Network basics: LAN, MAN, WAN; topologies (bus, star, ring, mesh); devices — NIC, switch, hub, router, modem, access point; media — twisted pair (UTP), coaxial, fibre, Wi-Fi. An IP address identifies a device; a router joins networks.
4. Common network faults: cable cut or loose RJ-45, wrong IP/DNS settings, faulty switch port, weak Wi-Fi signal.
5. Safety: switch off and unplug before opening a system; use an anti-static wrist strap; do not touch capacitors or SMPS internals.

**Rules / steps — troubleshooting**
1. Identify the problem and ask the user. 2. Check the obvious (power, cables). 3. Isolate the part (swap with a known-good one). 4. Fix or replace. 5. Test. 6. Document the fault and the fix.
For connectivity, test with `ping` (device reachable?) and `ipconfig`/`ifconfig` (IP settings).

**Worked example.** A computer in a lab "has no internet". The technician checks the NIC light (off) → the RJ-45 patch cord is loose → re-seats it → the link light glows → `ping 8.8.8.8` replies → browsing works. The entry is logged in the service register: date, fault, action, engineer.

**Common errors**
- Opening a powered system or skipping the anti-static strap.
- Replacing parts before checking cables and settings.
- Defragmenting an SSD (unnecessary; it wears the drive).
- Not recording the fix, so the fault repeats unnoticed.

> **🧠 Mnemonic — Troubleshooting steps**
> **"I Check Is Fixed, Then Documented"** — I, C, I, F, T, D
> I — Identify the problem
> C — Check the obvious (power, cables)
> I — Isolate the faulty part
> F — Fix or replace
> T — Test
> D — Document
> *Why it sticks:* the sentence reads as the repair job from start to record.

---

## Unit 6 — Cyber Safety and Digital Ethics

### 6.1 Cyber safety and digital ethics

**Definition.** **Cyber safety** means protecting yourself, your data and your devices when online. **Digital ethics** is the responsible, lawful and respectful use of technology — covering privacy, copyright, honesty and netiquette.

**Key facts**
1. Threats: **malware** (virus, worm, trojan, ransomware, spyware), **phishing** (fake mails/links to steal details), **spam**, hacking, identity theft, cyber bullying, online fraud.
2. Protections: strong unique passwords (long, mixed characters), two-factor authentication, antivirus and firewall, software updates, backups, safe browsing (HTTPS padlock), never sharing OTP/PIN.
3. **Intellectual property**: copyright protects original creative work; **plagiarism** is passing off another's work as one's own; **open source / Creative Commons** licences allow stated reuse. Software piracy is illegal.
4. **Netiquette**: be polite, avoid ALL CAPS shouting, respect privacy, verify before forwarding, do not spread rumours.
5. India has an Information Technology Act (2000) dealing with cyber offences, and a national cyber-crime reporting portal and helpline exist. > ⚠️ Unverified — exact section numbers, penalty limits and the current helpline/portal details are not stated here; confirm from the PSSCIVE handbook or the official site before quoting.
6. **E-waste** from discarded devices must be given to authorised recyclers.

**Rules / steps — handling a suspicious email**
1. Do not click links or open attachments. 2. Check the sender address and spelling. 3. Never reply with passwords/OTP. 4. Report/mark as phishing and delete. 5. If you already clicked, change passwords and inform the IT/security team.

**Worked example.** An employee gets "Your account will close — click to verify KYC". The sender domain is misspelt and the link is not HTTPS. She reports it, does not click, and warns the team: attack avoided. Password rule check: `Ram123` (short, guessable) is weak; `Gh!7vTq#92pLm` (long, mixed, random) is strong.

**Common errors**
- Believing "a padlock means the site is trustworthy" — it only means the connection is encrypted.
- Reusing one password everywhere.
- Copying text from the web without credit and calling it one's own.
- Sharing OTP "to help the bank".

> **🧠 Mnemonic — Signs of phishing**
> **"S.L.U.R.P."**
> S — Suspicious sender address
> L — Links that do not match the real site
> U — Urgent or threatening tone
> R — Requests for passwords/OTP/money
> P — Poor spelling and grammar
> *Why it sticks:* a phisher wants you to slurp up the bait.

---

## Unit 7 — Documentation and Workplace Communication

### 7.1 Documentation and workplace communication

**Definition.** **Documentation** is the written record of work: reports, user manuals, service logs, emails, minutes and project papers. **Workplace communication** is the exchange of information among colleagues, supervisors and clients through spoken, written and electronic channels.

**Key facts**
1. Types of documents: user guide, technical specification, installation/test report, incident or service report, minutes of meeting, email, memo, letter.
2. Good business writing is **clear, concise, correct, courteous and complete** (the "five Cs").
3. A formal email: subject line, greeting, body (purpose, details, action needed), closing, signature. Reply promptly; use "Reply All" only when everybody needs the message.
4. Formats: a report has title, introduction, procedure/findings, conclusion, recommendations; minutes record date, attendees, points discussed, decisions, action owner, deadline.
5. Version control: name files with date/version (e.g. `Report_v2_2026-10-16`); keep backups.
6. Verbal communication on the job: active listening, clarity, correct tone on calls; confidentiality of client data.

**Rules / steps — writing a service report**
1. Header (date, client, ticket no.). 2. Problem statement. 3. Steps taken. 4. Result/outcome. 5. Recommendations. 6. Sign-off. Proofread before sending.

**Worked example.** Email to a supervisor: *Subject:* "Printer fault, Lab 2 – resolved". *Body:* "Dear Sir, the Lab 2 printer was not printing due to a jammed roller. I cleaned it and printed a test page successfully on 16 Oct. No further action is needed. Regards, Anil." It is short, complete and gives an outcome.

**Common errors**
- Vague subject lines such as "Hello" or "Problem".
- Slang and SMS language in formal mail.
- Forgetting to attach the file mentioned in the mail.
- Not recording decisions and owners in minutes.

> **🧠 Mnemonic — Five Cs of business writing**
> **"CCCCC": Clear, Concise, Correct, Courteous, Complete**
> C — Clear: one meaning only
> C — Concise: no padding
> C — Correct: facts and grammar
> C — Courteous: polite tone
> C — Complete: all needed details
> *Why it sticks:* five Cs, one repeated letter, nothing missing.

---

## Unit 8 — Project Work

### 8.1 Project work

**Definition.** A **project** is a planned, time-bound piece of work to produce a specific result. In the vocational course it lets the student apply the skills learnt (web, database, spreadsheet, networks) to a practical problem and present it in a report.

**Key facts**
1. Typical project ideas: a small website for a local business, a student/library database with forms and reports, a sales spreadsheet dashboard, a lab network layout and troubleshooting log, a cyber-safety awareness poster/presentation.
2. Stages: choose topic, plan, collect requirements, develop/build, test, document, present.
3. The report usually contains: title page, certificate/declaration, acknowledgement, index, introduction, objectives, requirement analysis, methodology/design, screenshots, testing, conclusion, bibliography.
4. Assessment normally considers originality, completeness, working output, report quality and viva. > ⚠️ Unverified — the CGBSE marks and weighting for project work and any OJT requirement are not published in the syllabus; check the board circular.

**Rules / steps**
1. Define the problem in one sentence. 2. List tasks and dates. 3. Build in small parts and test each. 4. Keep screenshots and a work diary. 5. Write the report in your own words. 6. Rehearse the presentation.

**Worked example.** Project: "Stationery shop billing sheet". Plan (week 1): items list; (week 2): spreadsheet with price × quantity formulas, `=B2*C2`, total `=SUM(D2:D10)`; (week 3): test with 3 sample bills (e.g. 2 pens × ₹10 + 3 notebooks × ₹40 = ₹140); (week 4): report and viva practice.

**Common errors**
- Copying a ready-made project (plagiarism) and being unable to explain it in viva.
- Leaving testing and documentation to the last day.
- Choosing a topic too large for the time available.

> **🧠 Mnemonic — Project stages**
> **"Please Plan, Build, Test, Present"** — P-P-B-T-P(+D)
> Pick topic → Plan → Build → Test → Document → Present
> *Why it sticks:* the sentence is the order of work; test always comes before present.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Goal setting | SMART | Specific, Measurable, Achievable, Relevant, Time-bound |
| 2 | CSS box model | Cats Purr By Mittens | Content, Padding, Border, Margin |
| 3 | SQL clause order | Some Friends Walk Gently Home On time | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 4 | Spreadsheet errors | DiVide, NAMe, REFer, VALue, N/A | #DIV/0!, #NAME?, #REF!, #VALUE!, #N/A |
| 5 | Troubleshooting steps | I Check Is Fixed, Then Documented | Identify, Check, Isolate, Fix, Test, Document |
| 6 | Phishing signs | S.L.U.R.P. | Suspicious sender, Links mismatch, Urgent tone, Requests for secrets, Poor spelling |
| 7 | Business writing | CCCCC | Clear, Concise, Correct, Courteous, Complete |
| 8 | Project stages | Please Plan, Build, Test, Present | Pick topic, Plan, Build, Test, Document, Present |

---

## Sources
- Parent syllabus: `../CG_Class-12_Vocational.md` §3.3.
- PSSCIVE (NCERT) Class XII student handbook, IT-ITeS job role, NSQF Level 4 (as named in the syllabus).
- General HTML5/CSS/SQL/spreadsheet standard textbook content. Board-specific marks and Chhattisgarh details: not published; see Unverified notes.
