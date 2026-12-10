---
notes_for: school|NL|Class-10
board: NBSE (Nagaland)
level: Class 10 (HSLC)
subject: Foundation of Information Technology (FIT)
textbook: NBSE FIT Class X (chapters 1-9, 12)
session: 2026-27
units_covered: 4
mnemonic_count: 8
last_written: 2026-10-08
---

# Nagaland HSLC Class 10 — Foundation of Information Technology: Complete Study Notes
*Based on `../NL_Class-10.md` §3.7 · Paper: 70 marks, 32 questions — 10(1) MCQ · 11(2) SA-I · 6(3) LA-I · 5(4) LA-III*

## How to use these notes
Units follow the blueprint: Unit I (Ch 1–5, 15 marks), Unit II (Ch 6–9 database and HTML, 60 marks across four chapters), Unit IV (Ch 12, 5 marks). Each chapter has its own `###` heading.

> ⚠️ Unverified — The blueprint gives chapter titles only (the text for the combined Ch 1–5 is named but not itemised, and Unit III is not listed). Content follows standard class-X IT: MS-Access (tables, forms, queries, reports) and HTML 4/5. Check version-specific menu names against your textbook.

---

## Unit I — Internet and Communication Technology (Ch 1–5, 15 marks)

### 1 Internet

**Definition.** The **Internet** is a worldwide network of interconnected computer networks using the **TCP/IP** protocol suite.

**Key facts**
1. Origin: ARPANET (1969, US Department of Defense).
2. Needs: a device, ISP (Internet Service Provider), modem/router, browser.
3. **IP address** identifies a device; **domain name** (e.g., nbsenl.edu.in) is mapped to IP by **DNS**.
4. **URL** = protocol://domain/path (https://nbsenl.edu.in/cms).
5. Difference: Internet = the network; **WWW** = a service of linked pages on it (Tim Berners-Lee, 1989).

**Worked example.** *Q: Parts of URL https://www.example.com/index.html?* — protocol https, domain www.example.com, file /index.html.

**Common errors.** Using "Internet" and "WWW" as synonyms.

> **🧠 Mnemonic — Needs to get online**
> **"D-I-M-B"** — *Device, ISP, Modem, Browser*
> *Why it sticks:* "Do I Matter, Brother?"

### 2 Services Available on Internet

**Definition.** **Internet services** are the facilities delivered over the Internet.

**Key facts**
1. Email, WWW, chat/instant messaging, video conferencing, FTP, e-commerce, e-banking, e-learning, social media.
2. **Email** address = user@domain; parts: To, Cc, Bcc, Subject, attachment.
3. **Search engines** (Google, Bing) index web pages.

**Worked example.** *Q: What does Bcc do?* — Sends a copy without showing the recipient to others.

**Common errors.** Confusing Cc and Bcc.

> **🧠 Mnemonic — Email fields**
> **"T-C-B-S"** — *To, Cc, Bcc, Subject*
> *Why it sticks:* "Tell Celebrating Birthday Soon".

### 3 Web Services

**Definition.** **Web services** are online functions running on the web, such as web hosting, cloud storage, online forms, web mail, blogs and e-governance.

**Key facts**
1. **Web browser**: Chrome, Firefox, Edge; **web server** hosts pages.
2. Cloud services: storage, office apps.
3. Static vs dynamic web pages.

**Worked example.** *Q: Static vs dynamic page?* — Static shows fixed content; dynamic content changes with a database/user.

**Common errors.** Calling a browser a search engine.

### 4 Communication Technology

**Definition.** **Communication technology** includes the devices and media used to transmit data.

**Key facts**
1. Wired: twisted pair, coaxial, optical fibre; wireless: radio, microwave, satellite, Bluetooth, Wi-Fi.
2. Network types by size: **PAN, LAN, MAN, WAN**.
3. Mobile generations 2G–5G.

**Worked example.** *Q: Which network connects a school lab?* — LAN.

**Common errors.** Calling Wi-Fi a type of network by size.

> **🧠 Mnemonic — Network size order**
> **"P-L-M-W"** — *Personal, Local, Metropolitan, Wide*
> *Why it sticks:* "Please Let Me Win".

### 5 Content Technology

**Definition.** **Content technology** covers creation and distribution of digital content: text, images, audio, video, e-books, podcasts, blogs.

**Key facts**
1. File formats: text (.txt, .docx), image (.jpg, .png), audio (.mp3), video (.mp4).
2. Compression: lossy vs lossless.
3. Copyright and fair use apply.

**Worked example.** *Q: Name a lossless image format.* — PNG.

**Common errors.** Assuming all online content is free to reuse.

---

## Unit II — Database and Web Design

### 6 Database Management Software: MS-Access (23 marks)

**Definition.** A **database** is an organised collection of related data; a **DBMS** manages it. **MS-Access** is a desktop relational DBMS.

**Key facts**
1. Objects: **Tables, Queries, Forms, Reports, Macros, Modules**.
2. Table terms: **field** (column), **record** (row), **primary key** (unique identifier).
3. **Data types**: Text, Number, Date/Time, Currency, AutoNumber, Yes/No, Memo, OLE Object, Hyperlink.
4. Views: Datasheet and Design view; relationships link tables via primary and foreign keys.
5. Forms enter/view data record by record.

**Rules.** Primary key: unique and never null.

**Worked example.** Create table *Student*: RollNo (Number, primary key), Name (Text), DOB (Date/Time), Fee (Currency). Save, then enter records in Datasheet view.

**Common errors.** Duplicate primary key values; wrong data type (phone as Number loses leading zeros).

> **🧠 Mnemonic — Access objects**
> **"T-Q-F-R-M-M"** — *Tables, Queries, Forms, Reports, Macros, Modules*
> *Why it sticks:* "The Quick Fox Ran, Most Mornings".

### 7 Reports and Queries in MS-Access (6 marks)

**Definition.** A **query** retrieves specific data using criteria; a **report** formats data for printing.

**Key facts**
1. Query types: Select, Parameter, Action (update, delete, append, make-table).
2. Criteria: `>5000`, `"Kohima"`, `Between 10 And 20`; use And / Or.
3. Report Wizard creates grouped/summary reports; sorting and grouping.

**Worked example.** *Q: Show students from Kohima.* — In Query Design, add Student; Criteria for City: "Kohima".

**Common errors.** Forgetting quotation marks around text criteria; confusing And/Or.

> **🧠 Mnemonic — Query vs Report**
> **"Q-asks, R-shows"** — *Query asks, Report shows*
> *Why it sticks:* one verb each.

### 8 Hyper Text Markup Language (HTML) (13 marks)

**Definition.** **HTML** is the markup language used to structure web pages, using **tags** read by a browser.

**Key facts**
1. Structure: `<html> <head><title>…</title></head> <body>…</body> </html>`.
2. Headings `<h1>`–`<h6>`; paragraph `<p>`; line break `<br>`; horizontal rule `<hr>`.
3. Formatting: `<b>`, `<i>`, `<u>`, `<sup>`, `<sub>`.
4. Lists: `<ul>`, `<ol>`, `<li>`. Containers have opening and closing tags; `<br>`, `<hr>` are empty tags.
5. Save as `.html`/`.htm`; open in a browser.

**Worked example.**
```
<html><head><title>My Page</title></head>
<body><h1>Welcome</h1><p>Hello <b>Nagaland</b>!</p></body></html>
```

**Common errors.** Missing closing tag; writing `<br/>` vs `<br>` is fine, but nesting tags in the wrong order.

> **🧠 Mnemonic — HTML skeleton**
> **"H-H-T-B"** — *Html, Head, Title, Body*
> *Why it sticks:* "Hello, Hello, This Boy".

### 9 More on HTML (18 marks)

**Definition.** Advanced HTML elements: links, images, tables, frames/forms and attributes.

**Key facts**
1. Hyperlink: `<a href="url">text</a>`.
2. Image: `<img src="pic.jpg" alt="…" width="…" height="…">` (empty tag).
3. Table: `<table border="1"><tr><th>…</th></tr><tr><td>…</td></tr></table>`; `colspan`, `rowspan`.
4. Colour: `bgcolor`/`text` in body (older HTML) or CSS; font: `<font>` (deprecated).
5. Forms: `<form>`, `<input type="text|radio|checkbox|submit">`.

**Worked example.**
```
<table border="1"><tr><th>Name</th><th>Marks</th></tr>
<tr><td>Rina</td><td>92</td></tr></table>
```

**Common errors.** Using `src` instead of `href` for links; forgetting `</tr>`.

> **🧠 Mnemonic — Table tags**
> **"T-R-H-D"** — *Table, Row, Header, Data*
> *Why it sticks:* "Tom Reads Huge Documents".

---

## Unit IV — Society and IT

### 12 Societal Impact of IT (5 marks)

**Definition.** The **effects of IT on society**: benefits and risks in daily life, work and ethics.

**Key facts**
1. Benefits: e-governance, online education, e-commerce, telemedicine.
2. Risks: cyber crime, phishing, identity theft, hacking, cyber bullying, privacy loss, e-waste.
3. **IT Act, 2000** in India addresses cyber crime.
4. Safe practices: strong passwords, antivirus, not sharing OTP, citing sources.

**Worked example.** *Q: What is phishing?* — Fraudulent messages tricking users into revealing passwords/bank details.

**Common errors.** Believing "https" alone proves a site is safe.

> **🧠 Mnemonic — Staying safe online**
> **"P-A-U-S"** — *Passwords strong, Antivirus on, Update software, Skip suspicious links*
> *Why it sticks:* "Pause before you click".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Needs to get online | D-I-M-B | Device, ISP, Modem, Browser |
| 2 | Email fields | T-C-B-S | To, Cc, Bcc, Subject |
| 3 | Network sizes | P-L-M-W | Personal, Local, Metropolitan, Wide |
| 4 | Access objects | T-Q-F-R-M-M | Tables, Queries, Forms, Reports, Macros, Modules |
| 5 | Query vs report | Q-asks, R-shows | Query asks, Report shows |
| 6 | HTML skeleton | H-H-T-B | Html, Head, Title, Body |
| 7 | Table tags | T-R-H-D | Table, Row, Header, Data |
| 8 | Online safety | P-A-U-S | Passwords, Antivirus, Update, Skip suspicious links |

---

## Sources
NBSE *Blueprint of HSLC 2026* (Annexure-I); NBSE FIT Class X text; parent syllabus `../NL_Class-10.md` §3.7.
