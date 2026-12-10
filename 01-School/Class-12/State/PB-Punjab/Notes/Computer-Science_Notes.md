---
notes_for: school|PB|Class-12|Commerce+Humanities-Arts
board: PSEB (Punjab School Education Board)
level: Class 12 (Senior Secondary, compulsory in every stream)
subject: Computer Science
textbook: PSEB Computer Science, Class 12 (2026-27 syllabus); general office-automation and networking content
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-18
---

# PSEB Punjab Class 12 — Computer Science (compulsory): Complete Study Notes
*Based on the syllabus in `../PB_Class-12_Humanities-Arts.md` (section 4.2) and `../PB_Class-12_Commerce.md` (section 3.5) · One shared file for Commerce and Humanities/Arts*

## How to use these notes
> ⚠️ Unverified — The parent files record only that the PSEB 2026-27 Class 12 Computer Science syllabus is unit-structured ("Unit-I …"), published in English, and includes **Office Automation and Typing (MS Word, MS Excel)**. The full unit list, practical composition and marks were not retrieved. Unit I below follows the one confirmed area; Units II-IV (networks and Internet, cyber safety, web pages) are standard senior-secondary content added so the notes are useful whichever way the official list runs. Menu names vary between Office versions.

Each topic has a definition, key facts, steps or rules, a worked example, common errors and a mnemonic where there is a list. Mnemonics are marked 🧠 and collected at the end.

---

## Unit I — Office Automation and Typing

### 1.1 Office automation: meaning and the office suite
**Definition.** **Office automation** is the use of computer software to create, store, edit, share and print the documents, data and presentations an office handles. An **office suite** (MS Office, LibreOffice) bundles a word processor, spreadsheet and presentation program.

**Key facts**
1. Word processor = text documents (MS Word); spreadsheet = numbers in rows/columns (MS Excel); presentation = slides (MS PowerPoint).
2. File extensions: `.docx` (Word), `.xlsx` (Excel), `.pptx` (PowerPoint); `.pdf` is a fixed-layout format.
3. Benefits: speed, accuracy, easy correction, reuse of templates, electronic storage and sharing.

**Worked example.** A school office needs a fee list (numbers, totals) and a circular (text). Use Excel for the fee list (formulas total it) and Word for the circular (formatted text, printable).

**Common errors.** Using Word tables for calculations that Excel does automatically; saving without choosing a folder, then losing the file.

> **🧠 Mnemonic — Office suite programs**
> **"WEP" — Word, Excel, PowerPoint**
> W — Word: words
> E — Excel: equations/numbers
> P — PowerPoint: pictures and presentations
> *Why it sticks:* "WEP" – one letter, one job.

### 1.2 MS Word: creating, editing and saving a document
**Definition.** **MS Word** is word-processing software for typing, editing, formatting and printing documents.

**Key facts**
1. Screen parts: Title bar, Ribbon (tabs: File, Home, Insert, Layout, References, Review, View), Ruler, Document area, Status bar.
2. **Save** (Ctrl+S) stores the file; **Save As** stores a copy with a new name/location/type.
3. Essential shortcuts: Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+Z undo, Ctrl+Y redo, Ctrl+A select all, Ctrl+P print, Ctrl+F find.
4. **Select** text first, then apply the command (select-then-act rule).

**Steps.** Open Word → Blank document → type → File > Save As → choose folder → name → Save.

**Worked example.** To correct "recieve": double-click the word, retype "receive"; or right-click the red underline and choose the suggestion.

**Common errors.** Pressing Enter at the end of every line (let word-wrap work; Enter only ends a paragraph); using the space bar to align text (use Tab or alignment).

> **🧠 Mnemonic — Clipboard shortcuts**
> **"Z-X-C-V" — the bottom-left keys of the keyboard**
> Z — Undo; X — Cut; C — Copy; V — Paste (all with Ctrl)
> *Why it sticks:* the four keys sit side by side on the left of the keyboard.

### 1.3 MS Word: formatting text and paragraphs
**Definition.** **Formatting** changes the appearance of text (font, size, style, colour) and of paragraphs (alignment, spacing, indent).

**Key facts**
1. Character formatting: Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), font, size, colour.
2. Paragraph alignment: Left (Ctrl+L), Centre (Ctrl+E), Right (Ctrl+R), Justify (Ctrl+J).
3. Line spacing, bullets and numbering, indents; **Format Painter** copies formatting.
4. Page setup (Layout tab): margins, orientation (portrait/landscape), paper size.

**Worked example.** Heading: select the title → Home → size 16, Bold, Centre. Body: Justify, line spacing 1.5.

**Common errors.** Changing formatting without selecting the text; mixing many fonts (use two at most).

### 1.4 MS Word: tables, pictures and page layout
**Definition.** A **table** arranges text in rows and columns; **Insert** adds pictures, shapes, headers/footers and page numbers.

**Key facts**
1. Insert > Table (choose rows × columns); Table Design/Layout tabs merge, split, add rows, shade cells.
2. **Header** (top of every page) and **Footer** (bottom); Insert > Page Number.
3. Insert > Picture; wrap text options control how text flows around it.
4. **Mail merge** (Mailings tab) prints one letter for many names from a list.

**Worked example.** Marks table 4 columns × 6 rows: Insert > Table 4×6, type headings in row 1, Bold, shade the header row.

**Common errors.** Dragging a picture without a wrap setting (text jumps); forgetting that merged cells break sorting.

### 1.5 MS Word: proofing, review and printing
**Key facts.** Spelling and grammar check (F7); Find and Replace (Ctrl+H); Track Changes and Comments in the Review tab; Print Preview before printing (Ctrl+P): choose pages, copies, printer.

**Worked example.** Replace every "colour" by "color": Ctrl+H, Find what: colour, Replace with: color, Replace All.

**Common errors.** Trusting the spell-checker for correctly spelt wrong words ("form" for "from"); printing without checking the preview.

### 1.6 MS Excel: workbook, worksheet, cell and data entry
**Definition.** An Excel **workbook** is a file containing one or more **worksheets**; a worksheet is a grid of **cells** at the intersection of **columns** (A, B, C…) and **rows** (1, 2, 3…). A **cell address** such as `B3` names column then row.

**Key facts**
1. Cell contents: text (left-aligned by default), numbers (right-aligned), dates, formulas.
2. A **range** is a block of cells, written `A1:A10`.
3. **Formula bar** shows the actual content; **Name box** shows the active cell.
4. Auto-fill: drag the fill handle to copy a value or continue a series (1, 2, 3 …; Mon, Tue …).

**Worked example.** Type 1 in A1, 2 in A2, select both, drag the fill handle down: A3, A4… become 3, 4….

**Common errors.** Typing numbers with a leading apostrophe (stored as text so they do not add); confusing column letters with row numbers in an address.

> **🧠 Mnemonic — Cell address order**
> **"Column Climbs, then Row"** — letter first, number second
> *Why it sticks:* you walk along the street (column letter) then up to the floor (row number): B3 = street B, floor 3.

### 1.7 MS Excel: formulas and functions
**Definition.** A **formula** begins with `=` and calculates from cell references and operators; a **function** is a predefined formula such as `SUM`.

**Rules**
- Operators: `+  −  *  /  ^`; order of operations: brackets, then ^, then × ÷, then + −.
- Common functions: `=SUM(A1:A5)`, `=AVERAGE(A1:A5)`, `=MAX()`, `=MIN()`, `=COUNT()`, `=IF(condition, value_if_true, value_if_false)`.
- **Relative reference** (`A1`) changes when copied; **absolute reference** (`$A$1`) does not.

**Worked example.** Marks in B2:B6 are 60, 70, 80, 90, 50. `=SUM(B2:B6)` gives 350; `=AVERAGE(B2:B6)` gives 70; `=IF(B2>=33,"Pass","Fail")` gives Pass.

**Common errors.** Forgetting the leading `=` (Excel shows the text); wrong range (`B2:B5` misses the last cell); expecting `$` references to move when copied.

> **🧠 Mnemonic — Core Excel functions**
> **"Some Apples Make Many Cakes" — S-A-M-M-C**
> S — SUM; A — AVERAGE; M — MAX; M — MIN; C — COUNT
> *Why it sticks:* a baking list of the five functions you use most.

### 1.8 MS Excel: formatting, sorting, filtering and charts
**Key facts**
1. Number formats: currency, percentage, date; Merge & Centre; borders and shading; column width auto-fit (double-click the column edge).
2. **Sort** (Data > Sort) orders rows ascending/descending; **Filter** shows only rows matching a condition.
3. **Charts** (Insert): column/bar compare values, line shows trends, pie shows parts of a whole.
4. Select the data **including the headings** before inserting a chart.

**Worked example.** Marks of 5 students: select names and marks → Insert > Column chart → add a title "Class Test Marks".

**Common errors.** Sorting one column only (rows get scrambled; select the whole table); a pie chart for data that does not total a whole.

### 1.9 Typing skills and keyboard use
**Definition.** **Touch typing** is typing without looking at the keys, using all fingers from the **home row**.

**Key facts**
1. Home row (left hand) A S D F; (right hand) J K L ;. Index fingers rest on F and J (raised marks).
2. Speed is measured in **words per minute (WPM)**: one word = five keystrokes; WPM = (total keystrokes ÷ 5) ÷ minutes.
3. Accuracy matters as much as speed; posture: back straight, wrists level, screen at eye level.
4. Punjabi (Gurmukhi) typing uses Unicode fonts or an InScript/phonetic layout ⚠️ the layout used in PSEB practicals was not established.

**Worked example.** 1,500 keystrokes in 5 minutes: (1500 ÷ 5) ÷ 5 = 60 WPM.

**Common errors.** Looking at the keyboard; using only two fingers; judging a typist by speed with many errors.

> **🧠 Mnemonic — Home row**
> **"ASDF — JKL;"** (left and right hands)
> *Why it sticks:* said as one phrase "ASDF JKL semicolon" it traces the home row.

---

## Unit II — Computer Networks and the Internet

### 2.1 Computer network: meaning, types and topologies
**Definition.** A **computer network** is a group of connected computers and devices that share data and resources.

**Key facts**
1. By size: **LAN** (a building/campus), **MAN** (a city), **WAN** (country or world — the Internet is the largest WAN).
2. Topologies: **bus** (one cable), **star** (all devices to a central hub/switch), **ring**, **mesh**, **tree**. Star is most common today: one cable failure affects only one device.
3. Devices: NIC, hub, switch, router (connects networks), modem (converts digital/analogue).
4. Benefits: resource sharing, communication, central backup; risks: security, malware spread.

**Worked example.** Computer lab with 30 PCs and a switch, all cabled to it: a star-topology LAN.

**Common errors.** Calling the Internet a LAN; thinking a hub and a router do the same job (router connects separate networks).

> **🧠 Mnemonic — Network sizes**
> **"Local, Metro, Wide" — L-M-W**, small to large
> LAN — Local Area; MAN — Metropolitan Area; WAN — Wide Area
> *Why it sticks:* the letters L, M, W get bigger in the alphabet as the network gets bigger.

### 2.2 Internet, WWW, browsers and search
**Definition.** The **Internet** is the worldwide network of networks; the **World Wide Web (WWW)** is the collection of web pages accessed over it using **HTTP/HTTPS**. A **browser** (Chrome, Firefox, Edge) displays web pages.

**Key facts**
1. A **URL** has parts: protocol (`https://`), domain (`www.pseb.ac.in`), path (`/syllabus`).
2. An **ISP** gives Internet access; an **IP address** identifies a device; **DNS** converts domain names to IP addresses.
3. Search tips: specific keywords, quotation marks for exact phrase, check the source.
4. Downloading vs uploading: downloading brings files to your device, uploading sends them out.

**Worked example.** In `https://www.pseb.ac.in/syllabus?catid=17`: https = secure protocol; www.pseb.ac.in = domain (`.ac.in` = academic, India); /syllabus = page.

**Common errors.** Saying Internet and WWW are the same (the WWW is one service on the Internet; e-mail is another); trusting the first search result without checking the source.

### 2.3 E-mail and online communication
**Key facts.** An e-mail address has the form `name@domain`. Fields: To, Cc (copy), Bcc (hidden copy), Subject, Body, Attachment. Reply, Reply All, Forward. Use a clear subject, polite language, and check the attachment before sending. Beware of phishing e-mails asking for passwords.

**Worked example.** To send a leave application to the principal with a copy to the class teacher: To — principal, Cc — class teacher, Subject — "Leave application – Class 12", attach the signed scan.

**Common errors.** Using Reply All unnecessarily; opening unknown attachments; empty subject line.

---

## Unit III — Cyber Safety and Security

### 3.1 Threats: malware, phishing and hacking
**Definition.** **Malware** is malicious software; **phishing** is a fake message or site that tricks you into giving personal data; **hacking** is unauthorised access to a system.

**Key facts**
1. Types of malware: virus (attaches to files and spreads), worm (spreads by itself over a network), trojan (looks useful but is harmful), ransomware (locks files for payment), spyware (secretly watches).
2. Signs of infection: slow system, strange pop-ups, unknown programs.
3. Protection: antivirus, updates, strong passwords, caution with links and attachments.

**Worked example.** An SMS says "Your account is blocked, click here". The link is not the bank's domain: this is phishing; do not click, report it.

**Common errors.** Believing a padlock/HTTPS means the site is honest (it only means the connection is encrypted); using the same password everywhere.

> **🧠 Mnemonic — Kinds of malware**
> **"Very Wicked Trolls Ruin Systems" — V-W-T-R-S**
> V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware
> *Why it sticks:* a silly gang of five trolls attacking one computer.

### 3.2 Safe practices: passwords, privacy and netiquette
**Key facts**
1. Strong password: 12+ characters, mix of letters, digits, symbols; not a name or date of birth; different for each account; use two-factor authentication (OTP).
2. Do not share OTPs, PINs or passwords with anyone, including "bank staff".
3. Privacy: limit what you post; check app permissions; log out on shared computers.
4. **Netiquette**: be respectful, no bullying, do not forward unverified messages, give credit for others' work.

**Worked example.** Make a password from a sentence: "I study at Ludhiana school 12 hours!" → `Isal12h!` (then lengthen it).

**Common errors.** Saving passwords on a shared computer; sharing an OTP "to get a prize".

> **🧠 Mnemonic — Strong password**
> **"Long, Mixed, Unique" — L-M-U**
> L — Long (12+); M — Mixed characters; U — Unique per account
> *Why it sticks:* three words that fit on one hand.

### 3.3 Cyber law and cyber crime
**Key facts.** In India the **Information Technology Act, 2000** (amended 2008) is the main law on cyber crime and electronic records. Cyber crimes include identity theft, online fraud, cyber stalking and bullying, hacking, and publishing obscene material. Report to the cyber crime portal (cybercrime.gov.in) or helpline 1930 ⚠️ confirm the current helpline number before relying on it.

**Common errors.** Believing deleting a message removes evidence; not preserving screenshots before reporting.

---

## Unit IV — Web Pages (HTML)

### 4.1 Structure of an HTML page
**Definition.** **HTML (HyperText Markup Language)** is the language of web pages; **tags** in angle brackets tell the browser how to display content.

**Key facts**
1. Skeleton: `<html> <head> <title>…</title> </head> <body> … </body> </html>`.
2. Most tags come in pairs (`<b> … </b>`); a few are empty (`<br>`, `<hr>`, `<img>`).
3. Save with extension `.html` and open in a browser; use Notepad, not Word.

**Worked example.**
```
<html><head><title>My Page</title></head>
<body><h1>Welcome</h1><p>This is my first page.</p></body></html>
```

**Common errors.** Forgetting the closing tag; saving as `page.html.txt`.

### 4.2 Common tags
**Key facts.** Headings `<h1>`–`<h6>`; paragraph `<p>`; bold `<b>`, italic `<i>`, underline `<u>`; line break `<br>`; list `<ul>`/`<ol>` with `<li>`; link `<a href="url">text</a>`; image `<img src="file.jpg" alt="text">`; table `<table><tr><td>…</td></tr></table>`.

**Worked example.** A link to PSEB: `<a href="https://www.pseb.ac.in">PSEB</a>`.

**Common errors.** Using `<br>` to create all spacing; omitting quotes around attribute values; forgetting `alt` text.

> **🧠 Mnemonic — Basic page parts**
> **"Hat, Title, Body" — head, title, body**
> `<head>` holds the title and settings (the hat); `<body>` holds everything visible
> *Why it sticks:* the head wears a hat (title) – only the body is seen on the page.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Office suite programs | WEP | Word, Excel, PowerPoint |
| 2 | Clipboard shortcuts | Z-X-C-V | Undo, Cut, Copy, Paste (with Ctrl) |
| 3 | Cell address order | Column Climbs, then Row | Letter first, then number (B3) |
| 4 | Core Excel functions | Some Apples Make Many Cakes | SUM, AVERAGE, MAX, MIN, COUNT |
| 5 | Home row | ASDF — JKL; | Left and right home-row keys |
| 6 | Network sizes | Local, Metro, Wide | LAN, MAN, WAN |
| 7 | Kinds of malware | Very Wicked Trolls Ruin Systems | Virus, Worm, Trojan, Ransomware, Spyware |
| 8 | Strong password | Long, Mixed, Unique | 12+ characters; mixed types; unique per account |
| 9 | Basic page parts | Hat, Title, Body | head, title, body |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/PB-Punjab/PB_Class-12_Humanities-Arts.md` (section 4.2) and `PB_Class-12_Commerce.md` (section 3.5). PSEB document list: https://www.pseb.ac.in/syllabus?catid=17 (full unit list not retrieved).
- Microsoft Word and Excel documentation (general features); Information Technology Act, 2000 (amended 2008). Standard senior-secondary computer-science content.
