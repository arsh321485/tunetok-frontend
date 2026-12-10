---
notes_for: school|NIOS|Class-08
board: NIOS (Open Basic Education — Level C)
level: OBE Level C (equivalent to Classes 6–8)
subject: Basic Computer Skills
textbook: NIOS OBE Self-Learning Material — Basic Computer Skills Level C
session: 2026-27
units_covered: 5
mnemonic_count: 7
last_written: 2026-10-02
---

# NIOS OBE Level C — Basic Computer Skills: Complete Study Notes

*Based on the syllabus in `../NIOS_Class-08.md` (section 3.6) · Prescribed material: Basic Computer Skills Level C, NIOS Self-Learning Material*

## How to use these notes

The syllabus lists five topics; each is a unit here with its own `###` heading for the topic and for its parts. This is a **practical** subject: try each step on a real computer. Mnemonics are marked 🧠 and collected at the end.

> ⚠️ Unverified — the Level C subject code and unit weightage were not confirmed. Menu paths vary between Microsoft Office, LibreOffice, WPS and Google apps; the common path is given and may differ on your machine.

---

## Unit 1 — Word Processing

### 1.1 Word processing

**Definition.** A **word processor** (MS Word, LibreOffice Writer, Google Docs) is software to create, edit, format, save and print text documents.

**Key facts**
1. **Create, edit, format, save, print** are the five basic jobs. Files are saved with extensions such as **.docx**, **.odt**, **.pdf**.
2. **Formatting:** font, size, **bold (Ctrl+B)**, *italic (Ctrl+I)*, underline (Ctrl+U), colour, alignment (left, centre, right, justify), line spacing, bullets and numbering.
3. **Editing shortcuts:** Copy Ctrl+C; Cut Ctrl+X; Paste Ctrl+V; Undo Ctrl+Z; Redo Ctrl+Y; Save Ctrl+S; Print Ctrl+P; Select all Ctrl+A.
4. **Insert:** tables, pictures, shapes, page numbers, headers and footers, hyperlinks.
5. **Page layout:** margins, orientation (portrait/landscape), paper size.
6. **Tools:** spell check (F7), find and replace (Ctrl+H), word count, **Print Preview**.
7. Save often; use **Save As** to make a copy under another name.

**Worked example.** To make a heading: select the line → Centre (Ctrl+E) → Bold (Ctrl+B) → font size 16 → Save (Ctrl+S).

**Common errors**
- Pressing Enter at the end of every line (let text wrap automatically).
- Using spaces instead of the Tab key or table columns.
- Not saving the file before closing.

> **🧠 Mnemonic — clipboard shortcuts**
> **"C copies, X cuts (scissors), V pastes (the arrow tip down)"**
> Ctrl+C — Copy
> Ctrl+X — Cut
> Ctrl+V — Paste
> Ctrl+Z — Undo
> *Why it sticks:* X looks like a pair of scissors; V is next to C on the keyboard so copy-paste is a pair.

---

## Unit 2 — Spreadsheets with Formulas and Charts

### 2.1 Spreadsheets

**Definition.** A **spreadsheet** (MS Excel, LibreOffice Calc, Google Sheets) is a grid of **rows and columns** used to store data and calculate results. A **cell** is the box where a row meets a column; its **cell address** is the column letter plus row number (B3).

**Key facts**
1. **Rows** are numbered (1, 2, 3…), **columns** lettered (A, B, C…). A **workbook** holds many **worksheets**.
2. A **range** is a group of cells (A1:A10). The **active cell** is where you type.
3. Data types: text (left-aligned), numbers (right-aligned), dates.
4. Basic operations: enter data, edit (F2), format cells (number, currency, percent), adjust column width, sort, filter, freeze panes.
5. **Fill handle:** drag the small square at the cell corner to copy a series (1, 2, 3…).

**Common errors**
- Typing numbers with spaces or letters so they become text.
- Mixing up row and column in the address (it is B3, not 3B).

### 2.2 Formulas

**Definition.** A **formula** is an expression that begins with **=** and calculates a value from cells.

**Key facts**
1. Operators: + − * / ^ (power). Order of operations follows BODMAS.
2. **Cell references:** relative (A1) changes when copied; absolute ($A$1) stays fixed (F4 toggles).
3. **Common functions:** **=SUM(A1:A5)** total; **=AVERAGE(A1:A5)**; **=MAX(…)** largest; **=MIN(…)** smallest; **=COUNT(…)** number of numeric cells; **=IF(B2>=35,"Pass","Fail")**.
4. **Error values:** #DIV/0! (division by zero), #NAME? (unknown function), #REF! (invalid cell), #VALUE! (wrong type).
5. Formulas update automatically when the data changes.

**Worked example.** Marks in B2:B6 are 60, 70, 55, 80, 35. =SUM(B2:B6) = 300; =AVERAGE(B2:B6) = 60; =MAX(B2:B6) = 80; =IF(B6>=35,"Pass","Fail") = Pass.

**Common errors**
- Forgetting the leading =.
- Typing the result instead of the formula.
- Leaving out the colon in a range.

> **🧠 Mnemonic — everyday spreadsheet functions**
> **"SAM-C — SUM, AVERAGE, MAX/MIN, COUNT"**
> S — SUM (total)
> A — AVERAGE (mean)
> M — MAX and MIN (extremes)
> C — COUNT (how many)
> *Why it sticks:* "Sam" is a name; add C for count.

### 2.3 Charts

**Definition.** A **chart** is a picture of data. In a spreadsheet you select the data and insert a chart.

**Key facts**
1. **Column/bar chart** — compare values; **line chart** — trends over time; **pie chart** — parts of a whole (percent); **scatter chart** — relationships between two values.
2. Steps: select data (with headings) → **Insert → Chart** → pick type → add **title, axis labels, legend, data labels**.
3. A chart updates when the data changes.
4. Choose the type for the story: parts of a whole = pie; change over time = line.

**Worked example.** To show monthly rainfall for 12 months, use a **line chart** (trend) or **column chart** (compare months).

**Common errors**
- Selecting only the numbers and leaving out the labels.
- Using a pie chart for many categories.

> **🧠 Mnemonic — which chart for which job**
> **"Pie = Parts, Line = Time, Column = Compare"**
> Pie — parts of a whole
> Line — trend over time
> Column/bar — comparison
> *Why it sticks:* each chart name starts with the same letter as its job (P–Parts, L–... time/line, C–Compare).

---

## Unit 3 — Presentations

### 3.1 Presentations

**Definition.** A **presentation** (PowerPoint, LibreOffice Impress, Google Slides) is a series of **slides** that shows information to an audience.

**Key facts**
1. A **slide** is one page; **layout** decides the arrangement (title, title and content, blank). A **theme/template** gives a consistent design.
2. Insert: text, pictures, shapes, tables, charts, audio, video, **hyperlinks**.
3. **Transitions** are effects between slides; **animations** move objects within a slide. Use sparingly.
4. **Slide Show** starts with **F5** (from the beginning) or Shift+F5 (current slide). Esc exits.
5. **Design rules:** one idea per slide; short bullet points (about 6 words × 6 lines at most); big readable font (24 pt or more); high contrast between text and background; relevant pictures.
6. File types: **.pptx**, **.odp**, **.pdf** for sharing.
7. Prepare: plan → write → design → practise → present. Face the audience, speak clearly.

**Worked example.** A 5-slide talk on "Save Water": 1 Title; 2 Why water matters; 3 Ways to save; 4 Chart of daily use; 5 Thank you / pledge.

**Common errors**
- Full paragraphs on a slide.
- Dark text on a dark background.
- Too many animations that distract.

> **🧠 Mnemonic — slide rule of six**
> **"6 × 6 — six words a line, six lines a slide"**
> At most six words per line
> At most six lines per slide
> *Why it sticks:* a number rule is easy to check as you design.

---

## Unit 4 — Internet and Email Use

### 4.1 Internet

**Definition.** The **Internet** is a worldwide network of connected computers. The **World Wide Web (WWW)** is the collection of web pages accessed over it.

**Key facts**
1. A **web browser** (Chrome, Firefox, Edge) opens web pages. A **URL** is the web address (https://www.nios.ac.in): protocol + domain + path.
2. A **search engine** (Google, Bing) finds pages by **keywords**. Tips: use specific words; put exact phrases in quotes.
3. **Domains:** .com (commercial), .org (organisation), .edu (education), .gov / .gov.in (government), .ac.in (academic).
4. **HTTP vs HTTPS:** HTTPS is the secure version (padlock icon); prefer it for logins and payments.
5. **Downloading** gets a file from the Internet; **uploading** sends a file to it.
6. **Bookmark** saves a page. Check a source for **author, date, and reliability** before trusting it.
7. **ISP** (Internet Service Provider) gives access; connections: broadband, Wi-Fi, mobile data.

**Common errors**
- Believing everything on the Internet is true.
- Clicking the first result without checking the website.

### 4.2 Email

**Definition.** **Email (electronic mail)** is the sending of messages over the Internet using an address like name@example.com.

**Key facts**
1. **Parts of an email address:** user name + **@** + domain.
2. **Fields:** **To** (main receiver), **Cc** (carbon copy; others see it), **Bcc** (blind copy; hidden), **Subject**, **Body**, **Attachment**.
3. **Inbox** (received), **Sent**, **Drafts**, **Spam/Junk**, **Trash**.
4. Actions: **Compose, Reply, Reply All, Forward, Attach, Send**.
5. Etiquette: clear subject line, polite greeting, short message, check address and attachment before sending, do not use all capitals.
6. Create an account: choose a sensible user name and a **strong password**; log out of public computers.

**Worked example.** To send a leave letter: Compose → To: principal@school.in → Subject: Leave application, 3–5 March → write the message → Attach the letter → Send.

**Common errors**
- A wrong address (one letter missing).
- Using **Reply All** when only one person needs the answer.
- Forgetting the attachment.

> **🧠 Mnemonic — fields of an email**
> **"To, Cc, Bcc, Subject, Body, Attachment — Two Cats Bring Some Big Apples"**
> To — main receiver
> Cc — copy, visible
> Bcc — blind copy, hidden
> Subject — topic
> Body — message
> Attachment — file
> *Why it sticks:* a fun sentence lists the fields in the order they appear on the screen.

---

## Unit 5 — Digital Citizenship and Safety

### 5.1 Digital citizenship

**Definition.** **Digital citizenship** is responsible, respectful and ethical use of technology.

**Key facts**
1. **Netiquette** (net etiquette): be polite, think before posting, do not use abusive language, respect others' opinions.
2. **Digital footprint:** the trail of data you leave online; posts can be permanent.
3. **Copyright and plagiarism:** do not copy others' work without permission and credit; **cite your source**.
4. **Cyberbullying:** harassing someone online. Do not take part; **report and block**; tell a trusted adult.
5. **Fake news:** check the source, date, and other reports before sharing.
6. **Screen-time balance**; correct posture; take breaks (20-20-20 rule: every 20 minutes look at something 20 feet away for 20 seconds).
7. Digital rights and responsibilities: access to information, privacy, and responsibility not to harm others.

**Common errors**
- Sharing messages without checking whether they are true.
- Copy-pasting an answer as your own.

> **🧠 Mnemonic — being a good digital citizen**
> **"THINK before you post — True, Helpful, Inspiring, Necessary, Kind"**
> T — True
> H — Helpful
> I — Inspiring
> N — Necessary
> K — Kind
> *Why it sticks:* a commonly taught five-word check; if the post fails one letter, do not send it.

### 5.2 Safety

**Definition.** **Online (cyber) safety** is protecting yourself, your devices and your information on the Internet.

**Key facts**
1. **Personal information** — full name, address, phone number, school, passwords, OTP, bank or Aadhaar details — must not be shared with strangers.
2. **Strong passwords:** at least 8–12 characters mixing upper and lower case, numbers and symbols; different for each account; never share; change if leaked. **Two-factor authentication (2FA)** adds a code.
3. **Threats:** **virus/malware** (harmful programs), **phishing** (fake messages/links to steal data), **spam**, **hacking**, **identity theft**, online fraud (fake lottery, KYC calls).
4. **Protection:** install **antivirus** and keep software updated; avoid unknown links and attachments; download only from trusted sites; use **HTTPS**; log out of shared computers; be careful on public Wi-Fi.
5. **Online strangers:** do not meet or accept friend requests from strangers; tell a trusted adult if something feels wrong.
6. **Reporting:** national cyber-crime helpline **1930** and portal **cybercrime.gov.in**; the child helpline is **1098**.
7. **Backups** protect data from loss.

> ⚠️ Unverified — helpline numbers should be checked against the current government pages.

**Worked example.** A message says "You won ₹10 lakh! Click here and enter your bank PIN." This is **phishing**: do not click, do not share the PIN, delete and report it.

**Common errors**
- Using one simple password (name or 12345) everywhere.
- Sharing the OTP with a "bank caller".

> **🧠 Mnemonic — strong password**
> **"Long, Mixed, Unique, Secret — LMUS"**
> L — Long (8 or more characters)
> M — Mixed letters, numbers, symbols
> U — Unique for each account
> S — Secret, never shared
> *Why it sticks:* four short words check any password before you set it.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | clipboard shortcuts | "C copies, X cuts (scissors), V pastes (the arrow tip down)" | Ctrl+C — Copy; Ctrl+X — Cut; Ctrl+V — Paste; Ctrl+Z — Undo |
| 2 | everyday spreadsheet functions | "SAM-C — SUM, AVERAGE, MAX/MIN, COUNT" | S — SUM (total); A — AVERAGE (mean); M — MAX and MIN (extremes); C — COUNT (how many) |
| 3 | which chart for which job | "Pie = Parts, Line = Time, Column = Compare" | Pie — parts of a whole; Line — trend over time; Column/bar — comparison |
| 4 | slide rule of six | "6 × 6 — six words a line, six lines a slide" | At most six words per line; At most six lines per slide |
| 5 | fields of an email | "To, Cc, Bcc, Subject, Body, Attachment — Two Cats Bring Some Big Apples" | To — main receiver; Cc — copy, visible; Bcc — blind copy, hidden; Subject — topic; Body — message; Attachment — file |
| 6 | being a good digital citizen | "THINK before you post — True, Helpful, Inspiring, Necessary, Kind" | T — True; H — Helpful; I — Inspiring; N — Necessary; K — Kind |
| 7 | strong password | "Long, Mixed, Unique, Secret — LMUS" | L — Long (8 or more characters); M — Mixed letters, numbers, symbols; U — Unique for each account; S — Secret, never shared |

---

## Sources

- NIOS Open Basic Education (OBE) Level C: Basic Computer Skills Self-Learning Material, NIOS (nios.ac.in, OBE learning-material index).
- General school-level computer-applications content (office suites, Internet safety guidance).
- Parent syllabus: `01-School/Class-08/National/NIOS/NIOS_Class-08.md`
