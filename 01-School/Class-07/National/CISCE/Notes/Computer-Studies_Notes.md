---
notes_for: school|CISCE|Class-07
board: CISCE
level: Class 7 (Upper Primary)
subject: Computer Studies
textbook: School's choice — CISCE prescribes no titles for Classes 1–8
session: 2026-27
units_covered: 8
mnemonic_count: 23
last_written: 2026-10-01
---

# CISCE Class 7 — Computer Studies: Complete Study Notes

*Based on the syllabus in `../CISCE_Class-07.md` · Textbook: school-chosen (CISCE Curriculum for Preschool to Class VIII)*

## How to use these notes

The syllabus gives Computer Studies as a single list of eight topics. Each topic is a theme here, and each named item inside it (formulas, functions, charts, and so on) gets its own heading. Each gives a definition, key facts, rules, a worked example, common errors and a mnemonic (🧠) where there is a list or sequence. Mnemonics are collected in the § Mnemonics Master List at the end.

> ℹ️ Software menus differ between MS Office, LibreOffice and Google Workspace, and between Windows, macOS and Linux. Where it matters, the common case is given. Keyboard shortcuts are written for Windows; on a Mac use **Cmd** where **Ctrl** appears. Programming is covered at the Scratch and basic Python level; schools teaching Java should follow their own text for syntax.

---

## Theme 1 — Number Systems (binary introduction)

### 1.1 Number systems and the binary system

**Definition.** A **number system** is a way of representing numbers using a set of digits. Its **base (radix)** is the number of digits it uses. Computers use **binary (base 2)** because electronic circuits have two states: **ON (1)** and **OFF (0)**.

**Key facts**

| System | Base | Digits |
|---|---|---|
| **Binary** | 2 | 0, 1 |
| **Octal** | 8 | 0–7 |
| **Decimal** | 10 | 0–9 |
| **Hexadecimal** | 16 | 0–9, A–F (A = 10 … F = 15) |

1. **Bit** = a binary digit (0 or 1). **Nibble** = 4 bits. **Byte** = 8 bits (one character). **Kilobyte (KB)** = 1,024 bytes; **MB** = 1,024 KB; **GB** = 1,024 MB; **TB** = 1,024 GB.
2. **Place values in binary** (right to left): 2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32, 2⁶ = 64, 2⁷ = 128.
3. **Binary → decimal:** multiply each bit by its place value and add.
4. **Decimal → binary:** divide repeatedly by 2; write the remainders **from bottom to top**.
5. **Binary addition rules:** 0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1; 1 + 1 = 10 (write 0, carry 1); 1 + 1 + 1 = 11.

**Worked example.**
*Binary → decimal:* 1101₂ = 1×8 + 1×4 + 0×2 + 1×1 = **13**.
*Decimal → binary:* 25 ÷ 2 = 12 r **1**; 12 ÷ 2 = 6 r **0**; 6 ÷ 2 = 3 r **0**; 3 ÷ 2 = 1 r **1**; 1 ÷ 2 = 0 r **1**. Read upward: **11001₂**.
*Addition:* 101 + 011 = **1000** (5 + 3 = 8).

**Common errors.** Writing the remainders top to bottom; thinking 1 KB is 1,000 bytes in this context (computing uses 1,024); using digits 2–9 in a binary number.

> **🧠 Mnemonic — binary place values**
> **"1, 2, 4, 8, 16, 32, 64, 128 — double each time"**
> 2⁰ to 2⁷: 1 · 2 · 4 · 8 · 16 · 32 · 64 · 128
> *Why it sticks:* each place is double the one before; a byte's top value is 128 and the total is 255.

> **🧠 Mnemonic — data units**
> **"Big Newts Keep Making Great Tea"**
> Bit · Nibble (4) · Kilobyte · Megabyte · Gigabyte · Terabyte
> *Why it sticks:* the initials B-N-K-M-G-T give the sizes in increasing order.

---

## Theme 2 — Computer Hardware and Memory Hierarchy

### 2.1 Computer hardware

**Definition.** **Hardware** is the physical part of a computer that you can touch. **Software** is the programs that run on it.

**Key facts**
1. **Input devices:** keyboard, mouse, scanner, microphone, webcam, touchscreen, barcode reader, joystick, light pen.
2. **Output devices:** monitor (soft copy), **printer** (hard copy), speaker, projector, plotter.
3. **Processing:** the **CPU (Central Processing Unit)** — the "brain" — has the **ALU** (arithmetic and logic), the **CU** (control unit) and **registers**.
4. **The motherboard** joins all components; the **power supply (SMPS)** supplies power; the **ports** (USB, HDMI, audio) connect devices.
5. **Storage devices:** hard disk (HDD), **SSD**, CD/DVD, **pen drive**, memory card.
6. **Information processing cycle:** **Input → Process → Output → Storage**.
7. **Software types:** **system software** (operating system, utilities, language translators) and **application software** (word processor, spreadsheet, browser, games).

**Worked example.** A scanner is an input device; a printer is an output device; a touchscreen is both input and output.

**Common errors.** Calling the CPU the whole box (the cabinet); calling the monitor an input device.

> **🧠 Mnemonic — computer cycle**
> **"IPOS" → Input, Process, Output, Storage**
> I — Input · P — Process · O — Output · S — Storage
> *Why it sticks:* the four stages in the order data flows.

### 2.2 Memory hierarchy

**Definition.** The **memory hierarchy** arranges computer memory in levels from the **fastest, smallest and most expensive** to the **slowest, largest and cheapest**.

**Key facts**

| Level | Memory | Features |
|---|---|---|
| 1 | **Registers** | inside the CPU; fastest, very small |
| 2 | **Cache memory** | very fast, small, between CPU and RAM |
| 3 | **Primary memory — RAM** | **volatile** (contents lost when power is off); holds data and programs in use |
| 3 | **ROM** | **non-volatile**; stores start-up instructions (**BIOS**) |
| 4 | **Secondary memory** | **non-volatile**, large, slow: **HDD, SSD**, CD/DVD, pen drive |
| 5 | **Cloud storage** | online, over the internet |

1. **RAM = Random Access Memory** (read and write); **ROM = Read Only Memory**.
2. Speed falls and capacity and storage time rise as you go down the hierarchy.
3. **Volatile** = needs power to hold data; **non-volatile** = keeps data without power.
4. **Virtual memory** uses part of the hard disk as extra RAM.

**Worked example.** You type a document: it is held in RAM; if the power fails before you **save**, it is lost; saving copies it to secondary storage.

**Common errors.** Calling ROM volatile; mixing up RAM (temporary) with the hard disk (permanent).

> **🧠 Mnemonic — hierarchy from fast to slow**
> **"Really Cool Rabbits Sleep Calmly"**
> Registers · Cache · RAM · Secondary storage · Cloud
> *Why it sticks:* the initials R-C-R-S-C go from fastest to slowest.

> **🧠 Mnemonic — RAM vs ROM**
> **"RAM Runs, ROM Remains"**
> RAM — read/write, lost at power-off · ROM — read-only, remains when power is off
> *Why it sticks:* the letters R-R show the contrast.

---

## Theme 3 — Operating-System Features

### 3.1 Operating system

**Definition.** An **operating system (OS)** is the **system software** that manages the computer's hardware and software and provides an interface for the user.

**Key facts**
1. **Examples:** **Windows**, **macOS**, **Linux**, **Android**, **iOS**, **Chrome OS**.
2. **Functions:**
   - **Process management** — running programs and sharing the CPU (multitasking).
   - **Memory management** — allocating RAM to programs.
   - **File management** — creating, naming, copying and deleting files and folders.
   - **Device management** — controlling input/output devices through **drivers**.
   - **User interface** — **GUI** (icons, windows, menus: Windows) or **CUI/CLI** (text commands: MS-DOS, Linux terminal).
   - **Security** — passwords and user accounts.
3. **Types:** **single-user**, **multi-user**, **multitasking**, **real-time**, **mobile OS**.
4. **Desktop elements:** **icons**, **taskbar**, **Start menu**, **recycle bin**, **windows**, **files and folders**.
5. **File extensions:** .docx (document), .xlsx (spreadsheet), .pptx (presentation), .txt (text), .jpg/.png (images), .mp3 (audio), .mp4 (video), .pdf, .exe, .html.
6. **Boot process:** power on → **BIOS** self-test → OS loaded into RAM.

**Worked example.** Right-click a folder → Rename: the OS's file management lets you change its name.

**Common errors.** Calling MS Word an operating system; confusing a window with Windows (the OS).

> **🧠 Mnemonic — functions of an OS**
> **"PM-FD-US" → "Please Make Files, Devices, Users Safe"**
> Process management · Memory management · File management · Device management · User interface · Security
> *Why it sticks:* the sentence keeps the six functions together.

---

## Theme 4 — Spreadsheets — formulas, functions, charts

### 4.1 Spreadsheets — introduction

**Definition.** A **spreadsheet** is an application for storing and calculating data in a grid of **rows** and **columns**: **MS Excel, LibreOffice Calc, Google Sheets**.

**Key facts**
1. **Cell** — the box where a row and a column meet; **cell address** = column letter + row number (**B3**). **Range** — a block of cells (**A1:A10**).
2. **Workbook** — the whole file; **worksheet** — one page (tab) inside it.
3. **Formula bar**, **name box**, **active cell**, **fill handle** (drag to copy).
4. **Data types:** text (labels), numbers, dates, formulas.
5. A formula **begins with =**.

**Worked example.** Cell **C2** is column C, row 2.

**Common errors.** Writing row before column (3B); not typing = before a formula.

> **🧠 Mnemonic — cell address**
> **"Column first, Row second"**
> C then 2 → C2
> *Why it sticks:* read across (letters), then down (numbers).

### 4.2 Formulas

**Definition.** A **formula** is an expression that performs a calculation, starting with **=**.

**Key facts**
1. **Operators:** **+** add, **−** subtract, **\*** multiply, **/** divide, **^** power.
2. **Example formulas:** `=A1+B1`, `=B2*C2`, `=(A1+A2)/2`.
3. **BODMAS** order is followed by spreadsheets.
4. **Cell references:**
   - **Relative** (A1): changes when copied.
   - **Absolute** ($A$1): does **not** change when copied.
   - **Mixed** ($A1 or A$1).
5. Formulas **recalculate** automatically when a cell's data changes.
6. **Common error values:** **#DIV/0!** (division by zero), **#NAME?** (an unknown name), **#VALUE!** (a wrong data type), **#REF!** (an invalid cell reference).

**Worked example.** To find the total price: `=B2*C2` (quantity × price). Copy it down using the fill handle: row 3 becomes `=B3*C3`.

**Common errors.** Typing the answer instead of the formula; forgetting brackets; using x for multiplication.

> **🧠 Mnemonic — formula essentials**
> **"Equals starts, BODMAS rules"**
> Begin with = · Follow BODMAS order · Use cell references, not numbers
> *Why it sticks:* two keywords tell the whole procedure.

### 4.3 Functions

**Definition.** A **function** is a built-in formula with a name, written as `=NAME(range)`.

**Key facts**

| Function | Use | Example |
|---|---|---|
| **SUM** | total | `=SUM(A1:A5)` |
| **AVERAGE** | mean | `=AVERAGE(B1:B10)` |
| **MAX** | largest | `=MAX(C1:C8)` |
| **MIN** | smallest | `=MIN(C1:C8)` |
| **COUNT** | number of numeric cells | `=COUNT(A1:A9)` |
| **IF** | decision | `=IF(B2>=40,"Pass","Fail")` |
| **ROUND** | round off | `=ROUND(A1,2)` |

1. A **range** (A1:A5) is written with a **colon**; separate arguments with **commas**.
2. **AutoSum (Σ)** inserts SUM quickly.
3. **Sorting** (A–Z, ascending/descending) and **filtering** organise data.

**Worked example.** Marks in B2:B6 are 40, 55, 70, 85, 90. `=SUM(B2:B6)` = **340**; `=AVERAGE(B2:B6)` = **68**; `=MAX(B2:B6)` = **90**.

**Common errors.** Using a semicolon or dash for a range; forgetting quotation marks around text in IF.

> **🧠 Mnemonic — five basic functions**
> **"SAM-CM"** → **"Sum, Average, Max, Count, Min"**
> SUM · AVERAGE · MAX · COUNT · MIN
> *Why it sticks:* "Sam" is easy to say, and "CM" adds the last two.

### 4.4 Charts

**Definition.** A **chart** is a **graphical display** of spreadsheet data, which makes the numbers easier to understand.

**Key facts**

| Chart | Best for |
|---|---|
| **Column / bar** | comparing values across categories |
| **Line** | **trends over time** (temperature by month) |
| **Pie** | **parts of a whole** (percentages) |
| **Scatter** | relation between two numbers |

1. **Steps:** select the data → **Insert → Chart** → choose the type → add the **title**, **axis labels** and **legend**.
2. **Parts:** **title**, **x-axis (category)**, **y-axis (value)**, **legend**, **data labels**, **gridlines**.
3. A pie chart is for **one** data series that adds up to 100%.

**Worked example.** Monthly rainfall of 12 months → a **line** or **column** chart; share of a budget → a **pie** chart.

**Common errors.** Using a pie for time trends; missing the title and axis labels.

> **🧠 Mnemonic — which chart?**
> **"Pie = Parts, Line = Lapse, Column = Compare"**
> Pie — parts of a whole · Line — change over time · Column/bar — compare values
> *Why it sticks:* the first letters tie each chart to its job.

---

## Theme 5 — Presentations with Multimedia

### 5.1 Presentation software and slides

**Definition.** **Presentation software** (MS PowerPoint, LibreOffice Impress, Google Slides) is used to create slide shows with text, pictures, sound and video.

**Key facts**
1. A **slide** is one page; a **slide show** is a sequence. File extension **.pptx**.
2. **Slide layouts:** title, title and content, two content, blank.
3. **Views:** **Normal**, **Slide Sorter**, **Slide Show**, **Notes**.
4. **Design:** one idea per slide; use big readable fonts (28 pt and above for body); **limited text** (about 6 lines of 6 words — the "6 × 6 rule"); strong contrast; consistent theme; images over words.
5. **Structure:** Title → Contents → Body → Conclusion → Thanks.

**Worked example.** A project on "Water conservation": Slide 1 title, Slide 2 contents, Slides 3–6 content with pictures, Slide 7 summary, Slide 8 "Thank you".

**Common errors.** Filling the slide with paragraphs; a dark font on a dark background.

> **🧠 Mnemonic — slide-show structure**
> **"T.C.B.C.T."** → Title, Contents, Body, Conclusion, Thanks
> Title slide · Contents · Body slides · Conclusion · Thanks
> *Why it sticks:* the five parts follow the order of a talk.

### 5.2 Multimedia, transitions and animation

**Definition.** **Multimedia** is the use of **text, graphics, audio, video and animation** together. **Transitions** are effects between slides; **animations** are effects on objects within a slide.

**Key facts**
1. **Elements of multimedia:** text, images, audio, video, animation.
2. **Insert** menu → Picture, Audio, Video, Shape, **Hyperlink**, **Action button**.
3. **Transitions** (Fade, Push, Wipe) apply to the **whole slide**; **animations** (Entrance, Emphasis, Exit, Motion paths) apply to **objects**.
4. **Slide master** — a template that sets fonts and background for all slides.
5. **Shortcut keys:** **F5** (start the show), **Esc** (exit), **Ctrl+M** (new slide, PowerPoint).
6. **Copyright:** use pictures and music you have the right to use; give credit.

**Worked example.** To make a bullet appear on click: select the text → Animations → Fade (entrance) → Start: On click.

**Common errors.** Too many distracting animations; mixing up transitions and animations.

> **🧠 Mnemonic — transition vs animation**
> **"Transition = between slides; Animation = within a slide"**
> Transition — movement from slide to slide · Animation — movement of an object on a slide
> *Why it sticks:* the prefix "trans" means "across".

---

## Theme 6 — Introduction to Programming (Scratch → Python/Java basics vary by school)

### 6.1 Programming concepts and Scratch

**Definition.** A **program** is a set of instructions that a computer follows. An **algorithm** is a step-by-step plan for solving a problem; a **flowchart** shows it with symbols. **Scratch** is a block-based visual language from MIT.

**Key facts**
1. **Building blocks of a program:** **Sequence** (in order), **Selection** (decisions: if–else), **Iteration (loops)** (repeating).
2. **Scratch concepts:** **sprites**, **stage**, **costumes**, **backdrops**, **blocks** (Motion, Looks, Sound, Events, Control, Sensing, Operators, Variables).
3. **Events:** "when green flag clicked" starts the script.
4. **Loops:** `repeat 10`, `forever`; **conditions:** `if … then … else`.
5. **Variables** store values (score, lives).
6. **Flowchart symbols:** **oval** (start/stop), **rectangle** (process), **parallelogram** (input/output), **diamond** (decision), **arrows** (flow).

**Worked example (algorithm).** Find the larger of two numbers: 1. Start. 2. Input A and B. 3. If A > B, print A; else print B. 4. Stop.

**Common errors.** Forgetting the start event; using `forever` when a counted `repeat` is needed; a flowchart arrow missing.

> **🧠 Mnemonic — three building blocks**
> **"S.S.L." → Sequence, Selection, Loop**
> Sequence — one after another · Selection — choose a path · Loop — repeat
> *Why it sticks:* every program, however long, is built from these three.

> **🧠 Mnemonic — flowchart symbols**
> **"Oval Starts, Rectangle Works, Parallelogram Talks, Diamond Decides"**
> Oval — start/stop · Rectangle — process · Parallelogram — input/output · Diamond — decision
> *Why it sticks:* each shape gets a character.

### 6.2 Python and Java basics (school-dependent)

**Definition.** **Python** and **Java** are **text-based** programming languages. Python is simple and readable; Java is stricter.

**Key facts — Python**
1. **Output:** `print("Hello")`. **Input:** `name = input("Name? ")`.
2. **Variables:** names that store data; no type declared: `age = 12`.
3. **Data types:** **int** (whole), **float** (decimal), **str** (text), **bool** (True/False).
4. **Operators:** `+ - * / // % **`; **comparison** `== != < > <= >=`.
5. **Selection:**
```
if marks >= 40:
    print("Pass")
else:
    print("Fail")
```
6. **Loops:** `for i in range(5):` (repeats 5 times, i = 0 to 4); `while` repeats while a condition holds.
7. **Indentation** (the 4 spaces) is part of the syntax; **comments** begin with `#`.
8. **Convert input** to a number: `int(input())`.

**Key facts — Java (introduction)** — every statement ends with `;`; a program has a **class** and a `main` method; `System.out.println("Hello");` prints text; types are declared (`int age = 12;`). 

**Worked example (Python).**
```
total = 0
for n in range(1, 6):
    total = total + n
print(total)
```
Output: **15** (1 + 2 + 3 + 4 + 5).

**Common errors.** Missing colons or indentation; `=` (assign) used instead of `==` (compare); forgetting that `input()` gives text, not a number.

> **🧠 Mnemonic — Python data types**
> **"I Found Some Birds" → int, float, str, bool**
> int — whole number · float — decimal · str — string/text · bool — True/False
> *Why it sticks:* the initials I-F-S-B give the four basic types.

> **🧠 Mnemonic — = versus ==**
> **"One equals gives, two equals asks"**
> `=` gives (assigns) a value · `==` asks (compares)
> *Why it sticks:* one sign gives, two signs question.

---

## Theme 7 — HTML Basics (in many schemes)

### 7.1 HTML structure and tags

**Definition.** **HTML (HyperText Markup Language)** is the language used to create **web pages**. It uses **tags** in angle brackets, usually in pairs: an **opening tag** `<p>` and a **closing tag** `</p>`.

**Key facts**
1. **Basic structure:**
```
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello</h1>
    <p>This is a paragraph.</p>
  </body>
</html>
```
2. `<html>` — the whole document; `<head>` — information about the page; `<title>` — text in the **browser tab**; `<body>` — the **visible content**.
3. **Headings** `<h1>` (largest) to `<h6>` (smallest); **paragraph** `<p>`.
4. **Formatting:** `<b>` bold, `<i>` italic, `<u>` underline.
5. **Empty (single) tags:** `<br>` (line break), `<hr>` (horizontal line), `<img>`.
6. **Saving:** the file with the extension **.html** (or .htm); open in a browser.
7. **Attributes** give more information: `<body bgcolor="yellow">` (older style).

**Worked example.** To print "Welcome" as the biggest heading: `<h1>Welcome</h1>`.

**Common errors.** Forgetting the closing tag; writing the title inside the body; saving as .txt.

> **🧠 Mnemonic — page structure**
> **"HTML → Head, Title, Body"**
> `<html>` wraps everything · `<head>` holds `<title>` · `<body>` holds what you see
> *Why it sticks:* the page is like a person: head on top, body below.

### 7.2 Lists, links, images and tables

**Definition.** HTML tags that add **lists**, **hyperlinks**, **pictures** and **tables** to a page.

**Key facts**
1. **Lists:** **ordered** `<ol>` (numbers), **unordered** `<ul>` (bullets); each item in `<li>`.
2. **Hyperlink:** `<a href="https://www.cisce.org">CISCE</a>` — the `href` attribute holds the address.
3. **Image:** `<img src="photo.jpg" alt="A tree" width="200">` — `src` = source, `alt` = alternative text.
4. **Table:** `<table>` with rows `<tr>`, header cells `<th>`, data cells `<td>`; `border="1"`.
5. **Colours and fonts** (basic): `<font color="red">` (old); CSS (later).

**Worked example.**
```
<ul>
  <li>Apple</li>
  <li>Mango</li>
</ul>
```
Shows two bullet points.

**Common errors.** Putting `<li>` outside `<ul>/<ol>`; omitting `src` or a wrong file path for images.

> **🧠 Mnemonic — table tags**
> **"Table, Row, Heading, Data" → TABLE, TR, TH, TD**
> `<table>` — whole table · `<tr>` — table row · `<th>` — table heading · `<td>` — table data
> *Why it sticks:* the T is for "table", the second letter says what part.

---

## Theme 8 — Internet Services, Digital Citizenship and Cyber Safety

### 8.1 Internet services

**Definition.** The **Internet** is a worldwide network of networks. The **World Wide Web (WWW)** is a collection of web pages on the internet, viewed with a **browser**.

**Key facts**
1. **Services:** **email**, **WWW**, **search engines**, **chat and messaging**, **video calls (VoIP)**, **social media**, **e-commerce** (online shopping), **e-banking**, **e-learning**, **cloud storage**, **file transfer** (FTP, downloads), **streaming**.
2. **Terms:** **URL** (web address), **ISP** (Internet Service Provider), **browser** (Chrome, Firefox, Edge, Safari), **website, web page, hyperlink, download/upload, bandwidth**, **HTTP/HTTPS** (HTTPS is secure), **IP address**, **domain name** (.com, .org, .edu, .gov.in).
3. **Search engines:** Google, Bing; use specific keywords.
4. **Email parts:** **To, Cc, Bcc, Subject, attachment**; an address has the form `name@domain.com`.
5. **Internet vs Web:** the Internet is the network (the road); the Web is the content on it (the traffic).

**Worked example.** `https://www.cisce.org`: **https** (the protocol), **www.cisce.org** (the domain), `.org` (type).

**Common errors.** Saying "Internet" and "Web" are the same; trusting every search result.

> **🧠 Mnemonic — Internet vs Web**
> **"The Internet is the road; the Web is the traffic"**
> Internet — the network · Web — the pages carried on it
> *Why it sticks:* a road can exist without traffic, but traffic cannot exist without a road.

### 8.2 Digital citizenship

**Definition.** **Digital citizenship** is responsible, respectful and safe behaviour online.

**Key facts**
1. **Netiquette** (network etiquette): be polite, no capital letters shouting, think before posting, respect privacy.
2. **Digital footprint:** the permanent trail of what you do online.
3. **Digital rights and responsibilities:** privacy, freedom of speech, **no hate speech**, giving credit.
4. **Copyright and plagiarism:** don't copy others' work; cite the source; **open-source** and Creative Commons content may be used with conditions.
5. **Fake news:** check the source, date, author; use fact-checking sites.
6. **Screen time:** balance online and offline life; ergonomic posture; the 20-20-20 rule (every 20 minutes look at something 20 feet away for 20 seconds).
7. **Cyberbullying:** harassing or humiliating someone online. **Report it** to a trusted adult.

**Worked example.** Before sharing a news forward: check the source, the date, and whether other reliable sources report it.

**Common errors.** Believing that deleted posts are gone; sharing without checking.

> **🧠 Mnemonic — before you post**
> **"THINK"**
> T — True · H — Helpful · I — Inspiring · N — Necessary · K — Kind
> *Why it sticks:* the word itself reminds you to pause and ask five questions.

### 8.3 Cyber safety

**Definition.** **Cyber safety** is protecting yourself, your data and your devices when you use the internet.

**Key facts**
1. **Threats:** **malware** (**virus**, **worm**, **trojan**, **spyware**, **ransomware**), **phishing** (fake emails or messages that steal information), **hacking**, **identity theft**, **online scams**, **cyberbullying**, **cyber stalking**, **grooming**.
2. **Protection:** **antivirus** and **firewall**; **updates**; **backup**; only **trusted downloads**; **do not click unknown links**; **HTTPS**.
3. **Strong passwords:** at least **8–12 characters**, a mix of **upper and lower case**, **numbers** and **symbols**; do not reuse; **never share**; use **two-factor authentication (2FA)**.
4. **Personal information** (name, address, phone, school, photos, OTP) is **never given to strangers**.
5. **Privacy settings** on social media; accounts for **under 13s** are not allowed on most platforms.
6. **If something goes wrong:** don't reply; **save evidence** (a screenshot); **block** and **report**; tell a parent or teacher. In India: the **Cyber Crime helpline 1930**, and the portal **cybercrime.gov.in**; the **Information Technology Act, 2000** deals with cybercrime.

**Worked example.** An SMS says "You won a prize! Click here and give your bank details": a **phishing** attempt — don't click; delete and report it.

**Common errors.** Using the same password everywhere; sharing OTPs; accepting friend requests from strangers.

> **🧠 Mnemonic — strong password**
> **"L.U.N.S." → Long, Upper/lower, Numbers, Symbols**
> L — Long · U — Upper and lower case · N — Numbers · S — Symbols
> *Why it sticks:* four boxes to tick.

> **🧠 Mnemonic — personal information to guard**
> **"Never give a stranger your N.A.P.S."**
> N — Name · A — Address · P — Phone · S — School
> *Why it sticks:* a "nap" is private, like your information.

> **🧠 Mnemonic — if you face cyberbullying**
> **"S.B.R.T." → Save, Block, Report, Tell**
> S — Save the evidence · B — Block the person · R — Report to the platform · T — Tell a trusted adult
> *Why it sticks:* four steps in the order you do them.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | binary place values | "1, 2, 4, 8, 16, 32, 64, 128 — double each time" | 2⁰ to 2⁷: 1 · 2 · 4 · 8 · 16 · 32 · 64 · 128 |
| 2 | data units | "Big Newts Keep Making Great Tea" | Bit · Nibble (4) · Kilobyte · Megabyte · Gigabyte · Terabyte |
| 3 | computer cycle | "IPOS" → Input, Process, Output, Storage | I — Input · P — Process · O — Output · S — Storage |
| 4 | hierarchy from fast to slow | "Really Cool Rabbits Sleep Calmly" | Registers · Cache · RAM · Secondary storage · Cloud |
| 5 | RAM vs ROM | "RAM Runs, ROM Remains" | RAM — read/write, lost at power-off · ROM — read-only, remains when power is off |
| 6 | functions of an OS | "PM-FD-US" → "Please Make Files, Devices, Users Safe" | Process management · Memory management · File management · Device management · User interface · Security |
| 7 | cell address | "Column first, Row second" | C then 2 → C2 |
| 8 | formula essentials | "Equals starts, BODMAS rules" | Begin with = · Follow BODMAS order · Use cell references, not numbers |
| 9 | five basic functions | "SAM-CM" → "Sum, Average, Max, Count, Min" | SUM · AVERAGE · MAX · COUNT · MIN |
| 10 | which chart? | "Pie = Parts, Line = Lapse, Column = Compare" | Pie — parts of a whole · Line — change over time · Column/bar — compare values |
| 11 | slide-show structure | "T.C.B.C.T." → Title, Contents, Body, Conclusion, Thanks | Title slide · Contents · Body slides · Conclusion · Thanks |
| 12 | transition vs animation | "Transition = between slides; Animation = within a slide" | Transition — movement from slide to slide · Animation — movement of an object on a slide |
| 13 | three building blocks | "S.S.L." → Sequence, Selection, Loop | Sequence — one after another · Selection — choose a path · Loop — repeat |
| 14 | flowchart symbols | "Oval Starts, Rectangle Works, Parallelogram Talks, Diamond Decides" | Oval — start/stop · Rectangle — process · Parallelogram — input/output · Diamond — decision |
| 15 | Python data types | "I Found Some Birds" → int, float, str, bool | int — whole number · float — decimal · str — string/text · bool — True/False |
| 16 | = versus == | "One equals gives, two equals asks" | `=` gives (assigns) a value · `==` asks (compares) |
| 17 | page structure | "HTML → Head, Title, Body" | `<html>` wraps everything · `<head>` holds `<title>` · `<body>` holds what you see |
| 18 | table tags | "Table, Row, Heading, Data" → TABLE, TR, TH, TD | `<table>` — whole table · `<tr>` — table row · `<th>` — table heading · `<td>` — table data |
| 19 | Internet vs Web | "The Internet is the road; the Web is the traffic" | Internet — the network · Web — the pages carried on it |
| 20 | before you post | "THINK" | T — True · H — Helpful · I — Inspiring · N — Necessary · K — Kind |
| 21 | strong password | "L.U.N.S." → Long, Upper/lower, Numbers, Symbols | L — Long · U — Upper and lower case · N — Numbers · S — Symbols |
| 22 | personal information to guard | "Never give a stranger your N.A.P.S." | N — Name · A — Address · P — Phone · S — School |
| 23 | if you face cyberbullying | "S.B.R.T." → Save, Block, Report, Tell | S — Save the evidence · B — Block the person · R — Report to the platform · T — Tell a trusted adult |

---

## Sources

- Parent syllabus: `../CISCE_Class-07.md`
- CISCE Curriculum for Preschool to Class VIII — Computer Studies themes: https://www.cisce.org
- Scratch (block-based coding), MIT Media Lab — https://scratch.mit.edu
- Python documentation — https://docs.python.org
- Cyber Crime reporting portal and helpline, Government of India — https://cybercrime.gov.in

> ⚠️ Unverified — The syllabus lists Computer Studies as a single prose paragraph and states that CISCE prescribes no chapter list; the programming language (Scratch, Python or Java) and whether HTML is taught in Class 7 vary from school to school. Software menus, shortcuts and version details vary by platform. The cyber-crime helpline number (1930) and portal were correct at the time of writing but may change. Acrostic mnemonics are original memory aids.

*Last written: 2026-10-01*
