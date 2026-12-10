---
notes_for: school|OD|Class-12|Humanities-Arts
board: CHSE Odisha
level: Class 12 (+2 Second Year, Humanities / Arts)
subject: Basic Computer Education
textbook: n/a
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-18
---

# CHSE Odisha Class 12 — Basic Computer Education (Practical): Complete Study Notes
*Based on the syllabus in `../OD_Class-12_Humanities-Arts.md` §4.4 · No prescribed textbook identified · Practical: 50 marks*

## How to use these notes
The syllabus names six areas: **DOS, Windows, MS-Office, web pages, browsing, sending and creating mail**. Each gets a `##` section with sub-topics, step-by-step procedures, examples, common errors and mnemonics. The Class XI theory recap is in the Appendix.

> ⚠️ Unverified — The parent syllabus lists only the six areas above. Sub-topics, command lists and software versions here are the standard general content; the version of MS-Office, Windows and browser used in your lab (and the practical question bank) may differ. Menu names change between versions (ribbon vs older menus).

---

## Area 1 — DOS

**Definition.** **DOS (Disk Operating System)** is a command-line operating system in which the user types text commands at a prompt (e.g. `C:\>`). In modern Windows, DOS-style commands run in the **Command Prompt** (open with Start → type `cmd`, or Run → `cmd`).

### 1.1 Basics: prompt, drives, files, wildcards
**Key facts**
1. A **drive** is named by a letter and colon (`C:`, `D:`). Change drive by typing its name: `D:` and Enter.
2. A **file name** has a name and extension (`REPORT.TXT`); classic DOS used the 8.3 rule (up to 8 characters + 3-letter extension).
3. A **directory (folder)** holds files and sub-directories; the **path** shows the route, e.g. `C:\PROJECT\DATA`.
4. **Wildcards:** `*` matches any number of characters, `?` matches a single character. `*.TXT` = all text files.
5. Commands are not case-sensitive.
**Common errors:** forgetting the colon when changing drive; leaving out the space between command and argument (`copyA.txt`).

### 1.2 Internal and external commands
**Definition.** **Internal commands** are built into the command interpreter (COMMAND.COM / cmd.exe) and are always available (e.g. DIR, COPY, DEL, MD, CD, REN, TYPE, CLS, DATE, TIME, VER). **External commands** are separate program files that must be present in the path (e.g. FORMAT, CHKDSK, XCOPY, DISKCOPY, ATTRIB, TREE, LABEL).
> ⚠️ Unverified — A few commands (e.g. TREE, ATTRIB) are listed under internal or external differently in different books and versions; use the classification in your lab manual.

> **🧠 Mnemonic — Internal vs external DOS commands**
> **"Dear Cat, My Cousin Really Types Clean Data Very quickly"**
> D — DIR; C — COPY; M — MD; C — CD; R — REN; T — TYPE; C — CLS; D — DATE (and TIME); V — VER
> External = "Extra files": FORMAT, CHKDSK, XCOPY, ATTRIB
> *Why it sticks:* the phrase lists the internal commands you use most in the practical.

### 1.3 DIR — list files and folders
**Syntax:** `DIR [drive:][path][filename] [/P] [/W]`
`/P` pauses after each screen; `/W` wide listing. Example: `DIR *.TXT /P`.
**Output shows:** file names, sizes, date/time, number of files and free space.
**Common errors:** typing `DIR D` instead of `DIR D:`.

### 1.4 MD / MKDIR, CD / CHDIR, RD / RMDIR — directories
1. **MD** (make directory): `MD STUDENT` creates a folder.
2. **CD** (change directory): `CD STUDENT` enters it; `CD ..` goes up one level; `CD \` goes to the root.
3. **RD** (remove directory): `RD STUDENT` removes an **empty** directory.
**Worked example:**
```
C:\> MD COLLEGE
C:\> CD COLLEGE
C:\COLLEGE> MD ARTS
C:\COLLEGE> CD ..
C:\> RD COLLEGE\ARTS
```
**Common errors:** trying to RD a folder that still contains files ("directory not empty"); using `CD` to change drive (use `D:` instead).

### 1.5 COPY — copy files
**Syntax:** `COPY source destination`. Example: `COPY A.TXT D:\BACKUP` copies A.TXT to D:\BACKUP. `COPY *.TXT D:\` copies all text files. `COPY A.TXT B.TXT` makes a copy named B.TXT.
`COPY CON FILE.TXT` creates a file by typing; end with **Ctrl+Z** then Enter.
**Common errors:** overwriting an existing destination file; wrong path.

### 1.6 DEL / ERASE — delete files
**Syntax:** `DEL filename`. Example: `DEL OLD.TXT`; `DEL *.BAK` deletes all .BAK files.
**Caution:** DOS delete is permanent (no Recycle Bin); check with `DIR` first. Wildcards `*.*` delete everything in the folder.

### 1.7 REN / RENAME — rename files
**Syntax:** `REN oldname newname`. Example: `REN A.TXT NOTES.TXT`. Cannot move to another drive.

### 1.8 TYPE — display a text file
**Syntax:** `TYPE filename`. Example: `TYPE NOTES.TXT`. Use `TYPE NOTES.TXT | MORE` to see page by page.
**Common errors:** using TYPE on a program (.EXE) shows garbage; use it only for text files.

### 1.9 CLS, DATE, TIME, VER
1. **CLS** — clear the screen.
2. **DATE** — show/set the system date; Enter to keep the old one.
3. **TIME** — show/set system time.
4. **VER** — show the DOS/Windows version.

### 1.10 External commands: FORMAT, CHKDSK, XCOPY, etc.
1. **FORMAT** `FORMAT A:` — prepares a disk and erases all data on it. Take great care with the drive letter.
2. **CHKDSK** — checks a disk and reports space and errors.
3. **XCOPY** — copies files plus sub-directories (`XCOPY source dest /S`).
4. **ATTRIB** — shows/changes attributes (read-only R, archive A, hidden H, system S).
5. **TREE** — shows the directory structure.
6. **LABEL / VOL** — set/show volume label.
**Common errors:** formatting the wrong drive (data loss); running external commands from a folder where they are not found.

### 1.11 HELP and `/?`
Type `HELP` for a list, or `command /?` (e.g. `COPY /?`) for syntax help.

### 1.12 Practical DOS exercise (typical lab sequence)
1. Open Command Prompt.
2. `MD EXAM`, then `CD EXAM`.
3. `COPY CON A.TXT`, type two lines, Ctrl+Z.
4. `TYPE A.TXT`; `REN A.TXT B.TXT`; `COPY B.TXT C.TXT`.
5. `DIR`; `DEL B.TXT`; `DIR`.
6. `CD ..`; `RD EXAM` (fails if not empty — delete files first).

> **🧠 Mnemonic — Directory commands**
> **"Make, Change, Remove" = MD, CD, RD**
> M — MD: Make Directory
> C — CD: Change Directory
> R — RD: Remove Directory
> *Why it sticks:* the three verbs match the three letters in order.

> **🧠 Mnemonic — Wildcards**
> **"Star = Swarm, Question = Single"**
> * — any number of characters (swarm)
> ? — exactly one character (single)
> *Why it sticks:* S for Star/Swarm, S for Question/Single.

---

## Area 2 — Windows

**Definition.** **Windows** is a graphical user interface (GUI) operating system in which the user works with windows, icons, menus and a pointer (WIMP).

### 2.1 Desktop, Start menu, taskbar
**Key facts**
1. **Desktop** — the main screen with icons (This PC / My Computer, Recycle Bin, shortcuts) and a background.
2. **Taskbar** — the bar at the bottom: Start button, pinned/running programs, notification area with clock.
3. **Start menu** — gateway to programs, settings, power options.
4. **Icon** — small picture of a file/program; **shortcut** — a link to an item.
5. **Window parts:** title bar, minimise/maximise/close buttons, menu or ribbon, scroll bars, status bar.
**Common errors:** deleting a shortcut thinking it deletes the program (it removes only the link).

### 2.2 Files and folders
**Definition.** A **file** stores data; a **folder** organises files. Use **File Explorer / Windows Explorer / This PC** to manage them.
**Procedures**
1. **Create folder:** right-click empty space → New → Folder → type name → Enter.
2. **Rename:** select → F2 (or right-click → Rename) → type → Enter.
3. **Copy/Move:** select → Ctrl+C (copy) or Ctrl+X (cut) → open destination → Ctrl+V.
4. **Delete:** select → Delete key (goes to Recycle Bin); Shift+Delete deletes permanently.
5. **Restore:** open Recycle Bin → right-click item → Restore.
6. **Search:** type name in the Explorer search box.
7. **View properties:** right-click → Properties (size, type, date).
**Common errors:** invalid file name characters (\ / : * ? " < > |); working in the wrong folder; cutting when copy was intended.

### 2.3 Control Panel and Settings
**Definition.** **Control Panel** (and the newer **Settings** app) is where system settings are changed.
**Typical tasks**
1. **Change date and time** — Date & Time settings.
2. **Change desktop background/screen saver** — Personalization/Display.
3. **Install/uninstall programs** — Programs and Features (or Apps).
4. **Add a printer** — Devices and Printers.
5. **Adjust mouse/keyboard** — Mouse, Keyboard settings.
6. **User accounts** — add or manage users.
7. **Display resolution** — Display settings.
> ⚠️ Unverified — Control Panel layout differs between Windows 7, 8, 10 and 11; follow the version in your lab.

### 2.4 Common shortcuts (Windows)
| Keys | Action |
|---|---|
| Ctrl+C / X / V | Copy / Cut / Paste |
| Ctrl+Z / Y | Undo / Redo |
| Ctrl+A | Select all |
| Ctrl+S | Save |
| Alt+Tab | Switch window |
| Alt+F4 | Close window/program |
| Windows key | Open Start menu |
| F2 | Rename |

> **🧠 Mnemonic — Edit shortcuts (keyboard row)**
> **"Z X C V" with Ctrl**
> Z — Undo
> X — Cut
> C — Copy
> V — Paste
> *Why it sticks:* the four keys sit side by side at the bottom-left of the keyboard (with Ctrl).

### 2.5 Accessories: Notepad, WordPad, Paint, Calculator
1. **Notepad** — plain text editor (used for HTML code, saved as .html).
2. **WordPad** — simple word processor.
3. **Paint** — draw/edit images.
4. **Calculator** — standard/scientific.

### 2.6 Shut down safely
Save work, close programs, Start → Power → Shut down. Do not switch off at the plug.

---

## Area 3 — MS-Office

**Definition.** **MS-Office** is a suite of office programs: **Word** (documents), **Excel** (spreadsheets), **PowerPoint** (presentations); also Access, Outlook and others.

### 3.1 MS Word essentials
**Key facts**
1. Open: Start → Word → Blank document. Files save as `.docx` (older `.doc`).
2. **Ribbon tabs:** File, Home, Insert, Layout (Page Layout), References, Review, View.
3. **Home tab** groups: Clipboard, Font, Paragraph, Styles.
**Procedures**
1. **Type and save:** type text → Ctrl+S → choose folder, file name → Save.
2. **Format text:** select → Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), font name/size/colour.
3. **Align:** Left (Ctrl+L), Centre (Ctrl+E), Right (Ctrl+R), Justify (Ctrl+J).
4. **Bullets and numbering:** Home → Paragraph → Bullets / Numbering.
5. **Insert table:** Insert → Table → choose rows × columns.
6. **Insert picture:** Insert → Pictures.
7. **Page setup:** Layout → Margins, Orientation, Size.
8. **Header/footer, page number:** Insert → Header / Footer / Page Number.
9. **Spelling check:** Review → Spelling & Grammar (F7).
10. **Find and replace:** Ctrl+F / Ctrl+H.
11. **Print:** File → Print (Ctrl+P); check preview, copies, printer.
**Worked example (a short application letter):** type sender address (left), date, receiver address, subject (bold), salutation, body, closing; justify body; save as `LETTER.docx`; print preview.
**Common errors:** forgetting to save; pressing Enter at every line end instead of letting text wrap; mixing fonts; using spaces instead of Tab/indent.

> **🧠 Mnemonic — Basic text formatting keys**
> **"BIU" — "Be In Uniform"**
> B — Bold (Ctrl+B)
> I — Italic (Ctrl+I)
> U — Underline (Ctrl+U)
> *Why it sticks:* the letters match the toolbar buttons.

### 3.2 MS Excel essentials
**Key facts**
1. A **workbook** (`.xlsx`) has **worksheets**; a sheet has **rows** (numbers) and **columns** (letters). A **cell** is where a row and column meet (e.g. `B3`); a **range** is a block, e.g. `B2:B10`.
2. Formulas start with `=`.
3. **Operators:** + − * / ^ ; brackets obey BODMAS.
4. **Common functions:** `SUM`, `AVERAGE`, `MAX`, `MIN`, `COUNT`, `IF`.
5. **Cell references:** relative (`A1`), absolute (`$A$1`), mixed (`A$1`).
**Procedures**
1. **Enter data:** click cell, type, Enter (down) or Tab (right).
2. **Auto-sum:** select cell below numbers → Home → AutoSum, or type `=SUM(B2:B6)`.
3. **Copy formula down:** drag the fill handle at the cell's corner.
4. **Format cells:** right-click → Format Cells (number, border, fill).
5. **Insert/delete row/column:** right-click row/column header.
6. **Sort/filter:** Data → Sort / Filter.
7. **Chart:** select data → Insert → Column/Line/Pie chart.
**Worked example (marks sheet):**
```
     A        B     C     D      E
1  Name     Eng   His   Pol    Total
2  Asha      60    55    70    =SUM(B2:D2)
3  Biswa     48    62    58    =SUM(B3:D3)
F2: =AVERAGE(B2:D2)
G2: =IF(E2>=100,"Pass","Fail")   (pass mark is only an example)
```
**Common errors:** forgetting the `=`; wrong range (`B2:D2` vs `B2:B4`); `#DIV/0!` (division by zero); `#NAME?` (misspelt function); `####` (column too narrow); text typed with a leading apostrophe or numbers saved as text.

> **🧠 Mnemonic — Excel basic functions**
> **"Some Awesome Mugs Make Coffee Instantly"**
> S — SUM
> A — AVERAGE
> M — MAX
> M — MIN
> C — COUNT
> I — IF
> *Why it sticks:* six functions, six words, in teaching order.

### 3.3 MS PowerPoint essentials
**Key facts**
1. A **presentation** (`.pptx`) is a set of **slides**; layouts include Title, Title and Content, Two Content, Blank.
2. **Procedures:** New → Title Slide; Home → New Slide; type text in placeholders; Design → theme; Insert → picture/table/chart/shape; Transitions → slide change effect; Animations → object effects; Slide Show → From Beginning (F5); Esc to end.
3. **Good design:** one idea per slide, short bullets, readable font, contrast.
**Worked example (5-slide talk on "My College"):** Title slide; About; Courses; Facilities (picture); Thank You. Apply one theme; add a transition; run the show.
**Common errors:** too much text; mixing many fonts/colours; not saving; forgetting to check show on the lab projector.

> **🧠 Mnemonic — Making a presentation**
> **"Plan, Add, Design, Animate, Present"** → **PADAP**
> P — Plan content
> A — Add slides
> D — Design (theme/layout)
> A — Animate / transitions
> P — Present (F5)
> *Why it sticks:* the steps in the order you actually do them.

### 3.4 Saving, printing and file types
1. Word `.docx`, Excel `.xlsx`, PowerPoint `.pptx`; any can be exported to PDF (File → Save As / Export).
2. Use **Save As** to make a copy under another name; **Save** to update.

---

## Area 4 — Web Pages (creating a page with basic HTML)

**Definition.** A **web page** is a document written in **HTML (HyperText Markup Language)** and displayed by a browser. HTML uses **tags** in angle brackets, usually in pairs: `<tag>content</tag>`.

### 4.1 Basic structure
```html
<!DOCTYPE html>
<html>
<head>
  <title>My First Page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>This is my first web page.</p>
</body>
</html>
```
`<html>` wraps all; `<head>` has the title (shown in the tab); `<body>` has visible content.
**Steps to create and view:** open Notepad → type code → File → Save As → file name `index.html`, **Save as type: All Files** (not .txt) → double-click the file to open in the browser. Edit, save, then press F5 (refresh).

### 4.2 Common tags
| Tag | Purpose |
|---|---|
| `<h1>`–`<h6>` | Headings (h1 largest) |
| `<p>` | Paragraph |
| `<br>` | Line break (no closing tag) |
| `<hr>` | Horizontal line |
| `<b>`, `<i>`, `<u>` | Bold, italic, underline |
| `<ul><li>` / `<ol><li>` | Bulleted / numbered lists |
| `<a href="url">` | Hyperlink |
| `<img src="pic.jpg" alt="text">` | Image |
| `<table><tr><td>` | Table, row, cell (`<th>` header cell) |
| `<font>` / `style` | Colour/size (older vs modern use) |

### 4.3 Worked example — a small page
```html
<html>
<head><title>About Me</title></head>
<body bgcolor="lightyellow">
  <h1 align="center">My Profile</h1>
  <p>Name: <b>Asha</b><br>Class: XII Arts</p>
  <h3>Subjects</h3>
  <ul><li>English</li><li>History</li><li>Yoga</li></ul>
  <table border="1">
    <tr><th>Subject</th><th>Marks</th></tr>
    <tr><td>English</td><td>70</td></tr>
  </table>
  <a href="https://www.example.com">Visit a site</a>
</body>
</html>
```
> ⚠️ Unverified — Attributes like `bgcolor` and `align` are older HTML; modern pages use CSS, but school practicals often still use them. Use what your lab teaches.

**Common errors:** saving as `.txt` (page shows as code); forgetting a closing tag; missing quotes around attribute values; wrong image path (keep the image in the same folder); not refreshing the browser.

> **🧠 Mnemonic — HTML skeleton**
> **"HHB" — "Hats Hide Brains"** (html → head → body)
> H — `<html>` outermost
> H — `<head>` title and settings
> B — `<body>` visible content
> *Why it sticks:* a head sits inside a hat, and the body is below it.

---

## Area 5 — Browsing (the Internet and web browser)

**Definition.** A **web browser** (Chrome, Edge, Firefox) is software to access and view web pages. The **internet** is the global network; the **World Wide Web** is the collection of pages on it.

### 5.1 Parts of a browser and a URL
1. **Address bar** — where the URL is typed; **tabs**; **back/forward/refresh/home** buttons; **bookmarks**; **menu**.
2. **URL** example: `https://www.example.com/page.html` → protocol (`https`), domain (`www.example.com`), path (`/page.html`). `https` means encrypted (padlock).

### 5.2 Browsing steps
1. Open the browser.
2. Type the URL in the address bar → Enter.
3. Click links; use Back/Forward; open links in new tabs (Ctrl+click).
4. Bookmark: click the star or press Ctrl+D.
5. Download: click download link → choose location → check the Downloads folder.
6. Print a page: Ctrl+P.

### 5.3 Searching effectively
1. Type clear keywords in a search engine (Google, Bing).
2. Use quotes `"exact phrase"`; add a site name or year to narrow.
3. Check the source: official sites, dates, author.
4. Compare more than one source before trusting information.
**Common errors:** typing the search in the address bar with spelling errors; trusting the first result; ignoring sponsored ads; downloading from unknown sites.

### 5.4 Safe browsing and netiquette
**Safe browsing:** check for `https` and padlock; do not click unknown links or pop-ups; do not share passwords or OTPs; log out of shared computers; keep antivirus/updates; don't download pirated or unknown software; use strong, different passwords.
**Netiquette (online manners):** be polite and respectful; no capital-letter shouting; do not spread rumours or hurtful content; respect copyright; think before posting; protect others' privacy.

> **🧠 Mnemonic — Safe browsing**
> **"SAFE": Secure, Avoid, Forget, Examine**
> S — Secure sites (https, padlock)
> A — Avoid unknown links and downloads
> F — Forget to share passwords/OTP (never share them)
> E — Examine the source before trusting
> *Why it sticks:* the word itself is the goal.

> **🧠 Mnemonic — URL parts**
> **"P-D-P" — "Please Don't Panic"**
> P — Protocol (https)
> D — Domain (www.example.com)
> P — Path (/page.html)
> *Why it sticks:* read the URL left to right.

---

## Area 6 — Creating and Sending Mail (e-mail)

**Definition.** **E-mail (electronic mail)** is a method of sending messages and files over the internet. An address looks like `name@domain.com` — user name, `@` ("at"), domain.

### 6.1 Creating an e-mail account
1. Open a mail provider's site (e.g. Gmail, Outlook, Yahoo).
2. Click **Create account / Sign up**.
3. Fill in name, desired address (must be unique), a strong password (mix of letters, digits and symbols), date of birth, recovery phone/email.
4. Verify as asked (code to phone), accept terms, finish.
5. **Sign out** after use on shared computers.
**Common errors:** choosing a name already taken; a weak or reused password; typing a wrong recovery number; leaving the account signed in.
> ⚠️ Unverified — Sign-up screens and age or phone-verification rules change by provider; follow the provider's current page. Minors should use accounts with a parent or guardian's guidance.

### 6.2 Parts of a message
1. **To** — main recipient(s).
2. **Cc** (carbon copy) — others who get a visible copy.
3. **Bcc** (blind carbon copy) — hidden recipients; others cannot see them.
4. **Subject** — short topic line.
5. **Body** — the message; **signature** — name and details.
6. **Attachment** — a file sent with the message.

> **🧠 Mnemonic — Parts of an e-mail**
> **"To Call Boys, Say Brief Sentences"** (To, Cc, Bcc, Subject, Body, Signature)
> To — To
> Call — Cc
> Boys — Bcc
> Say — Subject
> Brief — Body
> Sentences — Signature
> *Why it sticks:* the order is the same as on the compose screen.

### 6.3 Composing and sending
1. Sign in → click **Compose / New mail**.
2. Type the recipient's address in **To** (check spelling).
3. Add **Cc/Bcc** if needed.
4. Write a clear **Subject**.
5. Type the body: greeting, short message, thanks, name.
6. **Attach a file:** click the paperclip/Attach → choose the file → wait until fully uploaded.
7. Re-read; click **Send**.
**Worked example:**
To: `principal@college.example` · Subject: *Leave application – Class XII Arts* · Body: "Respected Sir/Madam, I request leave on … Thank you. Asha Das." · Attach: `LEAVE.pdf`.

### 6.4 Reading, replying, forwarding, deleting
1. **Inbox** — received mail; **Sent**, **Drafts**, **Spam**, **Trash**.
2. **Reply** (sender only), **Reply all** (everyone), **Forward** (send on to someone new).
3. **Download attachments** only if you trust the sender.
**Common errors:** wrong address; forgetting the attachment ("attached" in text but nothing attached); using Reply all unnecessarily; missing subject; opening unknown attachments or phishing links.

### 6.5 E-mail safety and etiquette
1. Do not open or click unexpected attachments/links; beware of messages asking for passwords, bank details, or OTP (**phishing**).
2. Use strong passwords; never share them.
3. Write politely; avoid ALL CAPS; keep messages short and clear.
4. Use Bcc for bulk mail to protect privacy.

> **🧠 Mnemonic — Reply options**
> **"RRF" — "Reply, Reply-all, Forward"**
> R — Reply (to sender)
> R — Reply all (to everyone)
> F — Forward (to someone new)
> *Why it sticks:* from smallest to widest audience.

---

## Practical-exam tips (50 marks)
> ⚠️ Unverified — The mark split (DOS / Windows / Office / HTML / mail / viva) is not given in the parent syllabus; ask your college lab or the CHSE notice.
1. Practise each area on the lab computer; know where the Command Prompt, Notepad, Word, Excel and PowerPoint are.
2. Save work often with a clear file name in the folder the examiner specifies.
3. In DOS, always run `DIR` before DEL and double-check the drive for FORMAT (never format a real drive in practice).
4. For HTML, save as `.html` with "All Files", then open in a browser.
5. For mail, check the address, subject and attachment before pressing Send.
6. Be ready for viva: full forms (DOS, HTML, URL, WWW, Cc, Bcc), internal vs external commands, tag meanings.

## Viva questions (with short answers)
1. Full form of DOS? — Disk Operating System.
2. Name three internal DOS commands. — DIR, COPY, DEL (also MD, CD, REN, TYPE, CLS).
3. Name two external commands. — FORMAT, CHKDSK (also XCOPY, ATTRIB).
4. What does `*.TXT` mean? — All files with .TXT extension.
5. What is Recycle Bin? — Temporary store of deleted files in Windows; restorable.
6. What is a cell in Excel? — Intersection of a row and column.
7. What does a formula start with? — `=`.
8. Which tag makes a hyperlink? — `<a href="...">`.
9. What is the difference between Cc and Bcc? — Cc is visible to all; Bcc is hidden.
10. What is phishing? — Fake messages tricking you into giving private data.
11. What does `https` mean? — Secure (encrypted) HTTP.
12. Which key refreshes a page? — F5.

---

## Appendix — Class XI Theory Recap (brief)
*Class XI is a 50-mark theory paper: computer fundamentals; operating systems and MS-Office; internet and computer security. This recap is for revision only; the Class XII practical is Areas 1–6 above.*
> ⚠️ Unverified — Class XI chapter list/titles are not in the parent syllabus beyond these three area names; the points below are general.

### A.1 Computer fundamentals
1. A **computer** is an electronic machine that accepts input, processes it, stores it, and gives output (IPO cycle: Input–Process–Output, plus storage).
2. **Hardware** (physical parts: keyboard, mouse, monitor, CPU, printer) vs **software** (programs: system and application).
3. **Input devices:** keyboard, mouse, scanner, microphone. **Output devices:** monitor, printer, speaker.
4. **CPU** has the Control Unit (CU), Arithmetic Logic Unit (ALU) and registers.
5. **Memory:** primary (RAM — volatile, ROM — non-volatile) and secondary storage (hard disk, SSD, pen drive, DVD).
6. **Units:** bit, byte (8 bits), KB, MB, GB, TB (each step commonly 1024 times the previous).
7. **Generations** of computers moved from vacuum tubes to transistors, ICs, microprocessors.
> ⚠️ Unverified — Generation dates and further details vary by book.

> **🧠 Mnemonic — Computer cycle**
> **"I Proudly Store Output" → IPSO**
> I — Input
> P — Process
> S — Store
> O — Output
> *Why it sticks:* the sequence in which data flows through the machine.

### A.2 Operating systems and MS-Office
1. An **operating system** manages hardware and software; functions include process, memory, file and device management and user interface.
2. Types: single-user/multi-user, GUI/command line (DOS, Windows, Linux).
3. **MS-Office** suite: Word, Excel, PowerPoint (see Area 3).

### A.3 Internet and computer security
1. **Internet** = network of networks; services: WWW, e-mail, chat, file transfer, e-commerce.
2. **Threats:** virus, worm, trojan, spyware, phishing, hacking.
3. **Protection:** antivirus, firewall, updates, strong passwords, backups, safe browsing.
4. **Cyber ethics:** respect privacy and copyright; no cyber bullying; report cyber crime to the authorities (the national cyber-crime reporting portal and helpline exist).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Internal DOS commands | Dear Cat, My Cousin Really Types Clean Data Very quickly | DIR, COPY, MD, CD, REN, TYPE, CLS, DATE/TIME, VER |
| 2 | Directory commands | Make, Change, Remove | MD, CD, RD |
| 3 | Wildcards | Star = Swarm, Question = Single | * many, ? one |
| 4 | Edit shortcuts | Z X C V | Undo, Cut, Copy, Paste |
| 5 | Word formatting keys | BIU — Be In Uniform | Bold, Italic, Underline |
| 6 | Excel functions | Some Awesome Mugs Make Coffee Instantly | SUM, AVERAGE, MAX, MIN, COUNT, IF |
| 7 | Making a presentation | PADAP | Plan, Add, Design, Animate, Present |
| 8 | HTML skeleton | HHB — Hats Hide Brains | html, head, body |
| 9 | Safe browsing | SAFE | Secure, Avoid, Forget(share), Examine |
| 10 | URL parts | P-D-P — Please Don't Panic | Protocol, Domain, Path |
| 11 | Parts of an e-mail | To Call Boys, Say Brief Sentences | To, Cc, Bcc, Subject, Body, Signature |
| 12 | Reply options | RRF | Reply, Reply-all, Forward |
| 13 | Computer cycle | IPSO | Input, Process, Store, Output |

## Sources
- Parent syllabus: `../OD_Class-12_Humanities-Arts.md` §4.4 (Basic Computer Education).
- General standard computing content; no prescribed textbook identified in the syllabus.
