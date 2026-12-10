---
notes_for: school|RJ|Class-10
board: RBSE
level: Class 10 (Secondary / Board, vocational)
subject: Information Technology — Concept of IT-II (Code 80)
textbook: RBSE prescribed Concept of IT-II text (Theory 70 + Practical 30)
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-08
---

# RBSE Class 10 — Information Technology (Concept of IT-II): Complete Study Notes
*Based on the syllabus in `../RJ_Class-10.md` §3.6 · Code 80 · Theory 70 + Practical 30*

## How to use these notes
The syllabus (§3.6) has four units and **14 chapters**; each chapter is a `##` section and its sub-topics are `###`. The practical component (30 marks) is covered in the closing "Practical Breakdown" section. Each sub-topic has Definition, Key facts, a Worked example, Common errors and, where there is a list, a mnemonic box with its expansion written out. All mnemonics are collected at the end.

---

> ⚠️ Unverified — The syllabus (§3.6) names the 14 chapters but not their internal sub-topics. The `###` headings below follow the standard contents of a "Concept of IT" vocational course for these chapter titles; check them against your RBSE textbook. Facts that depend on software version (Microsoft Office menus, Picture Manager availability) are flagged.

**Marks plan (Code 80).** Theory 70 + Practical 30.

| Unit | Chapters | Theory | Practical |
|---|---|---|---|
| I — Advance Processing Tools | 1–5 | 10 | 00 |
| II — Cyber Crime and E-Commerce | 6–9 | 25 | 15 |
| III — Application and System Software | 10 | 25 | 15 |
| IV — Internet and its Applications | 11–14 | 10 | 00 |

---

**Unit I — Advance Processing Tools**

## Ch 1 — Introduction to MS Excel

### 1.1 Spreadsheet, workbook, worksheet and cell

**Definition.** A **spreadsheet** is an electronic grid of rows and columns for storing, calculating and analysing data; **MS Excel** is Microsoft's spreadsheet program. A file is a **workbook**; each page in it is a **worksheet**; the intersection of a row and a column is a **cell**.

**Key facts**
1. Columns are lettered (A, B, … Z, AA …) and rows numbered (1, 2, 3 …); the **cell address** (e.g., B3) combines column letter and row number. In Excel 2007 and later a sheet has 16,384 columns (up to XFD) and 1,048,576 rows.
2. A new workbook opens with one or more sheets (default names Sheet1, Sheet2 …); the **Formula Bar** shows the content of the active cell and the **Name Box** shows its address. A **range** is a block of cells written like A1:C5.
3. File extension: `.xlsx` (older: `.xls`).

**Worked example.** The cell where column C meets row 7 has the address **C7**; the range from A1 to B3 is written **A1:B3** and contains 6 cells.

**Common errors.** Writing the address as 7C (it is column first); confusing a workbook (file) with a worksheet (page).

> **🧠 Mnemonic — Excel hierarchy**
> **W-W-C**
> W — Workbook (file)
> W — Worksheet (page)
> C — Cell (box)
> *Why it sticks:* like a book → page → box; "Wow, Wonderful Cells".

### 1.2 Entering data and formulas

**Definition.** A **formula** is an expression that begins with `=` and calculates a value from cell references, numbers and operators; a **function** is a predefined formula.

**Key facts**
1. Operators: `+ - * / ^`; Excel follows BODMAS-style precedence (brackets, then exponent, then × ÷, then + −).
2. Common functions: `SUM`, `AVERAGE`, `MAX`, `MIN`, `COUNT`, `IF`. Syntax: `=SUM(B2:B6)`.
3. **AutoSum** (Σ) inserts SUM quickly; **fill handle** (small square at the cell corner) copies formulas down or across.
4. Errors: `#DIV/0!` (division by zero), `#NAME?` (unknown function/name), `#VALUE!` (wrong data type), `####` (column too narrow).

**Worked example.** Marks of a student are in B2, B3, B4. Total: `=SUM(B2:B4)`; average: `=AVERAGE(B2:B4)`. If B2=60, B3=70, B4=80, the results are 210 and 70.

**Common errors.** Forgetting `=` (Excel stores the text); mismatching brackets.

> **🧠 Mnemonic — Common functions**
> **S-A-M-M-C-I**
> S — SUM, A — AVERAGE, M — MAX, M — MIN, C — COUNT, I — IF
> *Why it sticks:* "Simple And Mighty Maths Calculations In-Excel".

### 1.3 Cell references

**Definition.** A **cell reference** identifies the cell or range used in a formula.

**Key facts**
1. **Relative** (A1): changes when the formula is copied. **Absolute** ($A$1): fixed; **mixed** ($A1 or A$1): one part fixed. The F4 key toggles the types.
2. Reference to another sheet: `Sheet2!A1`.

**Worked example.** `=B2*$E$1` copied from row 2 to row 3 becomes `=B3*$E$1`: B2 moved (relative), $E$1 stayed.

**Common errors.** Not locking a tax-rate or constant cell, producing wrong results when copied down.

---

## Ch 2 — Formatting a Worksheet

### 2.1 Formatting cells — numbers, fonts, alignment

**Definition.** **Formatting** changes how data looks without changing its value.

**Key facts**
1. **Number formats:** General, Number, Currency, Accounting, Date, Time, Percentage, Fraction, Text.
2. Font style/size/colour, bold/italic/underline; horizontal and vertical alignment; **wrap text**; **merge and centre**.
3. Borders and fill colour (shading) improve readability. **Format Painter** copies formatting.

**Worked example.** To show 0.25 as 25%: select the cell, apply **Percentage** format (value stays 0.25).

**Common errors.** Believing formatting changes the stored value (it changes the display only).

### 2.2 Rows, columns and sheets

**Definition.** Row height and column width can be adjusted; rows, columns and sheets can be inserted, deleted, hidden or renamed.

**Key facts**
1. Double-click the column border to **AutoFit**; drag to resize.
2. Right-click a sheet tab to rename, move/copy, colour or delete; **Freeze Panes** keeps headings visible while scrolling.

**Worked example.** `####` appears because the column is too narrow; widen it with AutoFit.

**Common errors.** Deleting a row used in a formula (creates `#REF!`).

### 2.3 Conditional formatting and styles

**Definition.** **Conditional formatting** changes a cell's appearance automatically when its value meets a rule.

**Key facts**
1. Rules: highlight cells greater than a value, top/bottom items, data bars, colour scales, icon sets.
2. **Cell styles** and **tables** apply consistent preset formats.

**Worked example.** Highlight marks below 33 in red using *Conditional Formatting → Highlight Cells Rules → Less Than → 33*.

**Common errors.** Applying the rule to the wrong range.

---

## Ch 3 — Adding Elements to a Workbook

### 3.1 Charts

**Definition.** A **chart** is a graphical representation of worksheet data.

**Key facts**
1. Types: **column/bar** (compare), **line** (trend), **pie** (parts of a whole), scatter (relationship), area.
2. Steps: select data → *Insert → Charts* → choose type → add title, axis labels and legend (chart elements).
3. A chart is linked to its data: changing data updates the chart.

**Worked example.** For sales by month, choose a **line** chart (trend); for share of expenses, a **pie** chart.

**Common errors.** Using a pie chart for more than a few categories or for data that does not add to a whole.

> **🧠 Mnemonic — Which chart**
> **C-L-P**
> C — Column: compare
> L — Line: trend over time
> P — Pie: parts of a whole
> *Why it sticks:* "Compare, Line up, Portion".

### 3.2 Pictures, shapes, text boxes and hyperlinks

**Definition.** **Illustrations and links** are objects inserted to make a workbook informative.

**Key facts**
1. *Insert* tab: Pictures, Shapes, SmartArt, Text Box, WordArt.
2. **Hyperlink** (Ctrl+K) links to a web page, file, sheet location or e-mail address.
3. Objects can be moved, resized, grouped and arranged in layers.

**Worked example.** Insert a company logo at the top by *Insert → Pictures*, then resize with corner handles to keep proportions.

**Common errors.** Stretching a picture from the side handles (distorts it).

### 3.3 Headers, footers, comments, sorting and filtering

**Definition.** These features prepare data for printing and analysis.

**Key facts**
1. **Header/footer** hold page numbers, date and titles (Insert → Header & Footer); *Page Layout* sets margins, orientation and print area.
2. **Comments/notes** attach remarks to cells.
3. **Sort** orders data A–Z/Z–A or by value; **Filter** shows only rows meeting a condition.

**Worked example.** Sort a mark list from highest to lowest: *Data → Sort → Largest to Smallest*.

**Common errors.** Sorting only one column (breaks records) — select the whole table first.

---

## Ch 4 — MS PowerPoint

### 4.1 Presentation, slides, layouts and views

**Definition.** **MS PowerPoint** is presentation software; a file is a **presentation** (`.pptx`) made of **slides**.

**Key facts**
1. New slide with a **layout** (Title Slide, Title and Content, Two Content, Blank …).
2. Views: Normal, Slide Sorter, Notes Page, Reading View, Slide Show (F5).
3. Placeholders hold text, pictures, tables and charts; speaker **notes** hold the presenter's text.

**Worked example.** Make a 3-slide talk: Title Slide → Title and Content (bullets) → Picture slide; present with F5.

**Common errors.** Overcrowding slides with long paragraphs.

> **🧠 Mnemonic — Views**
> **N-S-N-R-S**
> N — Normal, S — Slide Sorter, N — Notes, R — Reading, S — Slide Show
> *Why it sticks:* "Neat Slides Need Rehearsed Shows".

### 4.2 Design, transitions and animation

**Definition.** **Themes** give a consistent look; **transitions** are effects between slides; **animations** are effects on objects within a slide.

**Key facts**
1. *Design* tab: themes, variants, background format. *Transitions* tab: Fade, Push, Wipe; sound and duration. *Animations* tab: Entrance, Emphasis, Exit, Motion Paths.
2. **Slide Master** edits all slides' layout at once.

**Worked example.** To make bullets appear one by one, select the text box → *Animations → Appear/Fade* → effect options → *By paragraph*.

**Common errors.** Mixing transition (between slides) with animation (inside a slide).

### 4.3 Inserting media and running the show

**Definition.** Slides can hold **pictures, tables, charts, audio and video**; a slide show can be timed or manual.

**Key facts**
1. *Insert → Table / Chart / Audio / Video / Hyperlink / Action button*.
2. *Slide Show → Rehearse Timings*, From Beginning, Custom Show; export as PDF/video; print handouts.

**Worked example.** Add a hyperlink on a button to jump to slide 5: *Insert → Action → Hyperlink to Slide*.

**Common errors.** Forgetting to embed or keep media files with the presentation.

---

## Ch 5 — MS Picture Manager

> ⚠️ Unverified — MS Picture Manager was bundled with Office 2003–2010 and not included in later Office versions; the syllabus still lists it. Menu names below are those of Office 2007/2010.

### 5.1 Introduction to Picture Manager

**Definition.** **Microsoft Office Picture Manager** is a program for viewing, organising and editing pictures.

**Key facts**
1. Open pictures from a folder via *Add Picture Shortcut*; views: Thumbnails, Filmstrip, Single Picture.
2. It handles common formats (JPEG, PNG, BMP, GIF, TIFF).

**Worked example.** Add a shortcut to the folder "Photos" and open its thumbnails to browse the images.

**Common errors.** Editing the original without saving a copy (use *Save As* when needed).

### 5.2 Editing pictures

**Definition.** Editing tools correct and change images.

**Key facts**
1. **Brightness and Contrast**, Colour, **Crop**, **Rotate and Flip**, **Red Eye Removal**, **Resize**.
2. Edit → *Undo* reverses a step.

**Worked example.** Crop a photo to remove the border: *Picture → Crop*, drag the handles, press OK.

**Common errors.** Cropping too much (the removed area is lost once saved).

### 5.3 Compressing and exporting pictures

**Definition.** **Compression** reduces file size; **export** saves in another format or size.

**Key facts**
1. *Compress Pictures* options: Documents, Web pages, E-mail messages — smaller size for sharing.
2. *Export* converts to other formats and sizes; *Save As* keeps the original.

**Worked example.** Before attaching a 4 MB photo to an e-mail, choose *Compress → E-mail messages*.

**Common errors.** Heavy compression of pictures meant for printing (quality loss).

---

**Unit II — Cyber Crime and E-Commerce**

## Ch 6 — Introduction to Cyber Crime and Cyber Law

### 6.1 Cyber crime — meaning and types

**Definition.** **Cyber crime** is any illegal activity committed using a computer, network or the Internet as a tool or target.

**Key facts**
1. Types: **hacking** (unauthorised access), **identity theft**, **phishing** (fake messages to steal data), **cyber stalking** and bullying, **online fraud**, **malware/ransomware attacks**, **denial-of-service (DoS)**, piracy and copyright violation, spreading obscene content, **cyber terrorism**.
2. Computer as target (hacking, virus) vs computer as tool (fraud, stalking).

**Worked example.** An e-mail pretending to be from a bank asks for your PIN: this is **phishing**.

**Common errors.** Calling every virus infection "hacking".

> **🧠 Mnemonic — Common cyber crimes**
> **H-P-I-S-R**
> H — Hacking, P — Phishing, I — Identity theft, S — Stalking, R — Ransomware
> *Why it sticks:* "Hackers Post Illegal Scary Ransoms".

### 6.2 Cyber criminals and prevention

**Definition.** **Cyber criminals** include hackers (white-hat ethical, black-hat criminal), crackers, scammers and insiders.

**Key facts**
1. Prevention: strong and unique passwords, two-factor authentication, updated software and antivirus, no clicking unknown links, careful sharing of personal data, using secure (HTTPS) sites, backups.
2. Report cyber crime to the cyber cell or the national cyber crime reporting portal (cybercrime.gov.in) and helpline 1930. ⚠️ Unverified — helpline number may be updated; confirm on the portal.

**Worked example.** If someone hacks a social account: change the password, enable two-factor login, inform the platform, and report it.

**Common errors.** Reusing one password for all accounts.

### 6.3 Cyber law — the Information Technology Act

**Definition.** **Cyber law** is the body of law governing the use of computers and the Internet; in India the main law is the **Information Technology Act, 2000** (amended 2008).

**Key facts**
1. The Act gives legal recognition to electronic records and **digital signatures**, and defines cyber offences and penalties.
2. It created the **Controller of Certifying Authorities** and the adjudication/appellate system for cyber disputes.
3. Offences include tampering with computer source documents, unauthorised access/damage to computers, identity theft, cheating by personation, violation of privacy, cyber terrorism and publishing obscene material.

> ⚠️ Unverified — Exact section numbers (e.g., Sections 43, 66, 66C, 66D, 66E, 66F, 67) are commonly cited for these offences but should be confirmed against the textbook; the notes do not rely on them.

**Worked example.** A person who copies another's digital signature to sign a contract commits an offence under the IT Act.

**Common errors.** Thinking India has no law for cyber crime.

---

## Ch 7 — E-Commerce / E-Business

### 7.1 E-commerce and e-business

**Definition.** **E-commerce** is buying and selling of goods and services over the Internet; **e-business** is the wider use of electronic means for all business activities (customer service, supply, production, collaboration).

**Key facts**
1. E-commerce is a part of e-business.
2. Examples: online shopping, ticket booking, online banking.

**Worked example.** Buying a book on a website is e-commerce; a company running online inventory, HR and customer support is e-business.

**Common errors.** Treating the two as exactly the same.

### 7.2 Types of e-commerce

**Definition.** Models are classified by the parties involved.

**Key facts**
1. **B2B** (business to business), **B2C** (business to consumer), **C2C** (consumer to consumer, e.g., classified sites), **C2B**, **B2G** (business to government), **G2C** (government to citizen).
2. Example: manufacturer buying raw material online — B2B; a customer buying from a retail site — B2C.

**Worked example.** Paying income tax or filing a form on a government portal is **G2C**.

**Common errors.** Mixing B2C with C2C.

> **🧠 Mnemonic — Models of e-commerce**
> **B2B-B2C-C2C-B2G**
> B2B — firms with firms; B2C — firm to customer; C2C — customer to customer; B2G — firm to government
> *Why it sticks:* the middle letter "2" means "to": first letter is the seller, last the buyer.

### 7.3 Advantages and limitations

**Definition.** E-commerce changes how people shop and trade.

**Key facts**
1. Advantages: 24×7 availability, wide choice, price comparison, no geographical limits, lower cost.
2. Limitations: security and privacy risks, no physical inspection, delivery delays, dependence on Internet, returns and fraud problems.

**Worked example.** A village shop owner can reach customers across the country online (advantage) but needs secure payment to prevent fraud (limitation).

**Common errors.** Listing only advantages.

---

## Ch 8 — E-Business Security, Privacy and Legal Requirements

### 8.1 Security threats to e-business

**Definition.** **E-business security** protects data, transactions and systems from threats.

**Key facts**
1. Threats: **phishing**, **spoofing**, **malware/viruses**, **hacking**, **denial-of-service**, **sniffing** (intercepting data), credit-card fraud, insider theft.
2. Security goals: confidentiality, integrity, availability, authentication, non-repudiation.

**Worked example.** A fake shopping site that copies card details is a case of spoofing and card fraud.

**Common errors.** Believing a site is safe merely because it looks professional.

> **🧠 Mnemonic — Security goals**
> **C-I-A-A-N**
> C — Confidentiality, I — Integrity, A — Availability, A — Authentication, N — Non-repudiation
> *Why it sticks:* CIA (the agency) + "AN".

### 8.2 Security measures

**Definition.** **Security measures** are technical and procedural controls.

**Key facts**
1. **Encryption** (plain text → cipher text using a key); **firewall** (filters traffic); **antivirus**; **digital signature** (verifies sender/integrity); **digital certificate**; **SSL/TLS** (the padlock and `https://`); passwords, OTP, two-factor authentication; secure backups.
2. A digital signature uses public-key cryptography (private key signs, public key verifies).

**Worked example.** `https://` with a padlock indicates data is encrypted between your browser and the server.

**Common errors.** Believing `http://` is encrypted.

### 8.3 Privacy and legal requirements

**Definition.** **Privacy** is the right to control one's personal data; legal requirements are the laws e-businesses must follow.

**Key facts**
1. E-businesses should have a privacy policy, collect only necessary data, protect it and not misuse or share it without consent.
2. Legal framework: Information Technology Act 2000, consumer-protection rules for e-commerce, taxation (GST) and contract and copyright laws.
3. Customers must be told terms, price, return and refund policy.

**Worked example.** Selling users' mobile numbers to advertisers without consent violates privacy obligations.

**Common errors.** Ignoring terms and privacy policy before sharing data.

---

## Ch 9 — E-Commerce Payment System

### 9.1 Electronic payment methods

**Definition.** An **e-payment system** transfers money electronically for online transactions.

**Key facts**
1. **Cards** — credit (borrow, pay later) and debit (spend own balance); **net banking**; **e-wallets** (Paytm, PhonePe, etc.); **UPI** (Unified Payments Interface, by NPCI); **mobile banking**; **NEFT/RTGS/IMPS** bank transfers; **Cash on Delivery** (not electronic at purchase).
2. **RTGS** is for large-value transfers (minimum ₹2 lakh); NEFT works in batches (now round the clock); IMPS is instant.
3. **E-cash/digital currency** and prepaid cards also exist.

**Worked example.** Paying a shopkeeper with a QR code and a UPI PIN transfers money bank-to-bank instantly.

**Common errors.** Confusing credit and debit cards; sharing the UPI PIN to "receive" money (a PIN is only needed to send).

> **🧠 Mnemonic — E-payment methods**
> **C-N-W-U-T**
> C — Cards, N — Net banking, W — Wallets, U — UPI, T — Transfers (NEFT/RTGS/IMPS)
> *Why it sticks:* "Cards Never Waste Useful Time".

### 9.2 Payment gateway and how an online payment works

**Definition.** A **payment gateway** is a service that securely passes payment information between the customer, the merchant and the bank.

**Key facts**
1. Steps: customer selects goods → enters payment details → gateway encrypts and sends to the bank → bank authorises or declines → merchant is informed → goods shipped.
2. Security: SSL, **OTP** (one-time password), PIN, CVV, 3-D secure authentication.

**Worked example.** After entering card details, an OTP arrives on your phone; entering it authorises the payment.

**Common errors.** Sharing OTP/CVV with anyone, including callers claiming to be bank staff.

### 9.3 Safe e-payment practices

**Definition.** **Safe practices** reduce payment fraud.

**Key facts**
1. Use trusted sites with HTTPS; avoid public Wi-Fi for payments; check statements; set limits; never share PIN/OTP; use official apps.
2. Know the refund and grievance procedure.

**Worked example.** If a transaction fails but money is deducted, report it to the bank/wallet with the transaction ID; refunds follow the stated timeline.

**Common errors.** Saving card details on unknown sites.

---

**Unit III — Application and System Software**

## Ch 10 — Application and System Software

### 10.1 Software and its classification

**Definition.** **Software** is a set of programs that instruct hardware what to do. It is of two kinds: **system software** and **application software**.

**Key facts**
1. Hardware is the physical part; software is the logical part.
2. Software classes by licence: **proprietary**, **open source** (source code available, e.g., Linux, LibreOffice), **freeware** (free to use), **shareware** (trial then pay).

**Worked example.** MS Word is application software; Windows is system software.

**Common errors.** Calling open source "always free of cost" (it means source is available).

### 10.2 System software

**Definition.** **System software** manages the hardware and provides a platform for application software.

**Key facts**
1. Kinds: **operating system**, **device drivers**, **utility programs** (disk cleanup, antivirus, backup), **language translators** — **assembler**, **compiler** (whole program), **interpreter** (line by line).
2. Firmware/BIOS starts the computer.

**Worked example.** A printer driver lets the OS communicate with a particular printer.

**Common errors.** Confusing compiler (translates all at once) with interpreter (one line at a time).

> **🧠 Mnemonic — Translators**
> **A-C-I**
> A — Assembler (assembly → machine)
> C — Compiler (whole program)
> I — Interpreter (line by line)
> *Why it sticks:* "A Complete Interpretation".

### 10.3 Operating system — functions and types

**Definition.** An **operating system (OS)** is the system software that manages hardware, software and files and provides the user interface.

**Key facts**
1. Functions: **process management**, **memory management**, **file management**, **device management**, **security**, user interface (CUI/GUI).
2. Types: single-user/multi-user, single-tasking/**multitasking**, batch, real-time, distributed; examples: Windows, Linux, macOS, Android.
3. **Booting** is loading the OS into memory when the computer starts (cold boot vs warm boot).
4. **GUI** (icons, windows) vs **CUI/CLI** (typed commands).

**Worked example.** Running a music player and a browser at once relies on the OS's multitasking and memory management.

**Common errors.** Calling Android or Windows "application software".

> **🧠 Mnemonic — OS functions**
> **P-M-F-D-S**
> P — Process, M — Memory, F — File, D — Device, S — Security
> *Why it sticks:* "Please Manage Files, Devices, Security".

### 10.4 Application software

**Definition.** **Application software** performs specific user tasks.

**Key facts**
1. **General-purpose** (word processor, spreadsheet, presentation, browser), **specific/special-purpose** (accounting, railway reservation), **custom-made** (tailor-made for one organisation) vs **packaged** software.
2. Utilities and multimedia software are also applications.
3. Installation, updating and uninstalling are basic maintenance steps.

**Worked example.** Tally for accounts is special-purpose application software; MS Word is general-purpose.

**Common errors.** Mixing system utilities with application software.

---

**Unit IV — Internet and its Applications**

## Ch 11 — Computer Network

### 11.1 Network and its need

**Definition.** A **computer network** is a group of interconnected computers and devices that share data and resources.

**Key facts**
1. Advantages: sharing files, printers and Internet; communication; central backup; cost saving.
2. Limitations: security risks, setup cost, dependency on server.
3. Roles: **server** (provides resources) and **client** (uses them).

**Worked example.** Several computers in a lab share a single printer through a network.

**Common errors.** Calling any two connected devices "the Internet".

### 11.2 Types of network

**Definition.** Networks are classified by geographical size.

**Key facts**
1. **PAN** (personal area, a few metres, e.g., Bluetooth), **LAN** (local area — a room/building), **MAN** (metropolitan — a city), **WAN** (wide area — country/world; the Internet is the largest WAN).

**Worked example.** A school computer lab is a LAN; the Internet is a WAN.

**Common errors.** Mixing MAN with WAN.

> **🧠 Mnemonic — Network sizes**
> **P-L-M-W**
> P — Personal, L — Local, M — Metropolitan, W — Wide
> *Why it sticks:* small to large: "Please Let Me Win".

### 11.3 Network topologies

**Definition.** **Topology** is the layout of devices in a network.

**Key facts**
1. **Bus** (single cable; cheap; one break breaks all), **Star** (central hub/switch; easy to manage; central failure is fatal), **Ring** (circular), **Mesh** (every node linked; reliable, costly), **Tree** (hierarchy of stars).

**Worked example.** Most modern LANs use a star topology with a switch.

**Common errors.** Believing a star network continues to work if the hub fails.

### 11.4 Network devices and media

**Definition.** **Network devices** connect and direct data; **media** carry it.

**Key facts**
1. **NIC** (network card), **modem** (modulator–demodulator), **hub**, **switch** (sends data to the intended port), **router** (connects different networks, chooses paths), **bridge**, **repeater**, **gateway**, **access point**.
2. Wired media: twisted pair (UTP), coaxial cable, **optical fibre** (light signals, fastest). Wireless: radio, microwave, infrared, Bluetooth, Wi-Fi, satellite.

**Worked example.** A home router connects the home LAN to the ISP's network and shares the Internet.

**Common errors.** Saying hub and switch work identically (hub broadcasts to all; switch sends to the target).

---

## Ch 12 — Web and Electronic Mail

### 12.1 World Wide Web

**Definition.** The **World Wide Web (WWW)** is a collection of interlinked web pages accessed over the Internet using a browser. It was proposed by **Tim Berners-Lee** (CERN, around 1989–91).

**Key facts**
1. **Web page** (document), **website** (collection), **web server** (stores pages), **web browser** (Chrome, Firefox, Edge), **URL** (address, e.g., `https://www.example.com/page`), **HTTP/HTTPS** (protocol), **HTML** (markup language), **hyperlink**.
2. The Web is a service on the Internet, not the Internet itself.

**Worked example.** In `https://rajeduboard.rajasthan.gov.in`, `https` is the protocol and `rajeduboard.rajasthan.gov.in` is the domain name.

**Common errors.** Using "Internet" and "Web" as synonyms.

### 12.2 Search engines and browsing

**Definition.** A **search engine** (Google, Bing) searches an indexed database of web pages for keywords.

**Key facts**
1. Tips: specific keywords, quotation marks for exact phrases, evaluate sources; use bookmarks and history; clear cache and cookies as needed.
2. **Cookies** are small files websites store on your device.

**Worked example.** Searching `"Rajasthan board result"` in quotes finds pages with that exact phrase.

**Common errors.** Trusting the first result without checking credibility.

### 12.3 Electronic mail

**Definition.** **E-mail** is the sending and receiving of messages over the Internet.

**Key facts**
1. Address format: `username@domain` (e.g., `student@gmail.com`); the `@` was first used in e-mail by Ray Tomlinson (1971).
2. Fields: **To**, **Cc** (carbon copy — visible to all), **Bcc** (blind carbon copy — hidden), Subject, body, **attachment**. Folders: Inbox, Sent, Drafts, Spam, Trash.
3. Advantages: fast, cheap, attachments, accessible anywhere. Risks: spam, phishing, malware attachments.
4. **Netiquette:** polite language, clear subject, no all-capitals, no forwarding of unverified content.

**Worked example.** To send a leave application to the principal with a copy to the class teacher, put the principal in **To** and the teacher in **Cc**.

**Common errors.** Using Bcc where the recipient should see the others, or Cc for confidential recipients.

> **🧠 Mnemonic — E-mail address fields**
> **T-C-B**
> T — To (main recipient), C — Cc (visible copy), B — Bcc (hidden copy)
> *Why it sticks:* "To, Copy, Blind" — from open to hidden.

---

## Ch 13 — Virus and Antivirus

### 13.1 Computer virus

**Definition.** A **computer virus** is a malicious program that attaches itself to files, replicates and spreads, damaging data or slowing the system.

**Key facts**
1. Spread through infected pen drives, e-mail attachments, downloads, networks.
2. Symptoms: slow system, unexpected pop-ups, missing/corrupt files, programs not opening, high disk use.
3. A virus needs a host and user action; a **worm** spreads by itself over networks.

**Worked example.** After connecting an infected pen drive, files turn into shortcuts: a sign of a virus.

**Common errors.** Calling every malware "virus".

### 13.2 Types of malware

**Definition.** **Malware** is any malicious software.

**Key facts**
1. **Boot-sector** virus, **file infector**, **macro** virus (in documents), **worm**, **Trojan horse** (disguised as useful software), **ransomware** (locks files for money), **spyware** and **adware**, **keylogger**, **logic bomb**.

**Worked example.** A "free game" installer that secretly installs a backdoor is a Trojan.

**Common errors.** Believing a Trojan replicates itself (it does not).

> **🧠 Mnemonic — Kinds of malware**
> **V-W-T-R-S**
> V — Virus, W — Worm, T — Trojan, R — Ransomware, S — Spyware
> *Why it sticks:* "Very Wicked Tricks Require Safeguards".

### 13.3 Antivirus and prevention

**Definition.** **Antivirus software** detects, blocks and removes malware.

**Key facts**
1. Methods: signature-based detection, heuristic analysis, real-time scanning, quarantine.
2. Examples: Quick Heal, Windows Defender, Norton, McAfee, Kaspersky.
3. Prevention: install and update antivirus, scan removable drives, update OS, avoid pirated software and unknown links, keep backups, use a firewall.

**Worked example.** Scan a pen drive before opening files: right-click → scan with antivirus.

**Common errors.** Installing antivirus once and never updating its definitions.

> **🧠 Mnemonic — Antivirus habits**
> **S-U-B**
> S — Scan, U — Update, B — Backup
> *Why it sticks:* "Stay Updated, Back up".

---

## Ch 14 — Internet

### 14.1 Internet — meaning and history

**Definition.** The **Internet** is a worldwide network of networks that uses the **TCP/IP** protocol suite to exchange data.

**Key facts**
1. It began as **ARPANET** (US Department of Defense, 1969); TCP/IP was adopted in 1983; the Web arrived around 1991.
2. In India public Internet services began with VSNL in 1995. ⚠️ Unverified — confirm the year in the textbook.
3. No single owner; standards are set by bodies like IETF and ICANN (domain names).

**Worked example.** ARPANET → TCP/IP → WWW: the order of growth.

**Common errors.** Saying the Internet and the Web are the same.

### 14.2 Connecting to the Internet

**Definition.** An **ISP (Internet Service Provider)** supplies Internet access.

**Key facts**
1. Connection types: dial-up, DSL/broadband, optical fibre (FTTH), cable, mobile data (3G/4G/5G), Wi-Fi, satellite.
2. Requirements: device, modem/router, ISP subscription, browser.
3. **Bandwidth** is the data-carrying capacity (bits per second).

**Worked example.** Fibre broadband gives high speed; dial-up is slow and ties up the phone line.

**Common errors.** Confusing speed (bandwidth) with data limit.

### 14.3 IP address and domain name

**Definition.** An **IP address** uniquely identifies a device on a network; the **Domain Name System (DNS)** translates names like `google.com` into IP addresses.

**Key facts**
1. **IPv4** uses 32 bits (four numbers 0–255, e.g., 192.168.1.1); **IPv6** uses 128 bits.
2. Domain suffixes: .com (commercial), .org, .edu, .gov, .in (India), .gov.in (Indian government).

**Worked example.** Typing `www.example.com` makes DNS find the numeric IP so the browser can contact the server.

**Common errors.** Saying IP addresses have letters in IPv4.

### 14.4 Internet services and uses

**Definition.** The Internet supports many services.

**Key facts**
1. E-mail, WWW, file transfer (**FTP**), chat/messaging, **VoIP** and video calls, e-learning, e-banking, e-governance, e-commerce, social media, cloud storage, streaming.
2. Risks: misinformation, cyber crime, addiction, privacy loss; follow safe-use habits.

**Worked example.** Applying for a certificate on a government portal is e-governance.

**Common errors.** Trusting every post as true.

---

## Practical Breakdown (30 marks)

The practical component is internal to the board's scheme; the syllabus table shows 15 marks each against Units II and III, while the breakdown below is by activity.

| Activity | Marks |
|---|---|
| Data processing using tools (Excel, PowerPoint, Picture Manager) | 9 |
| E-transaction execution | 3 |
| Study of OS | 3 |
| Use of the Internet | 5 |
| Practical record | 5 |
| Viva voce | 5 |
| **Total** | **30** |

### P.1 Data processing using tools (9 marks)

**Definition.** The student demonstrates spreadsheet, presentation and picture-editing skills on a given task.

**Key facts**
1. Excel: enter data; use formulas (`SUM`, `AVERAGE`, `MAX`, `MIN`, `IF`); format; make a chart; sort/filter.
2. PowerPoint: build a short presentation with layouts, theme, picture, transition and animation.
3. Picture Manager: crop, resize, brightness/contrast, compress.

**Worked example.** *Task:* class marks of five students → total and average by formula → highlight totals below 33% → column chart. Save the file and print.

**Common errors.** Typing totals by hand instead of using formulas; missing chart title and axis labels.

### P.2 E-transaction execution (3 marks)

**Definition.** The student shows the steps of an electronic transaction in a practice (demo) environment.

**Key facts**
1. Steps: register/log in → search item → add to cart → choose payment → confirm with OTP → receive receipt.
2. Demonstrate safe practices: HTTPS, never sharing PIN/OTP.

**Worked example.** Using a demo site or UPI sandbox, book a ticket and note the transaction ID.

**Common errors.** Using a real account with real money for a demonstration.

### P.3 Study of OS (3 marks)

**Definition.** The student shows basic operation of the OS.

**Key facts**
1. Create/rename/copy/delete files and folders; use Control Panel/Settings, Task Manager, Disk Cleanup; change display/date; install and uninstall a program; use shortcut keys.
2. Know OS functions (process, memory, file, device, security) and types.

**Worked example.** Create folder "Class10", copy a file into it, rename it, and delete it, then restore from the Recycle Bin.

**Common errors.** Deleting system files.

### P.4 Use of the Internet (5 marks)

**Definition.** The student shows safe browsing, searching and e-mail use.

**Key facts**
1. Open a site by URL; search with keywords; bookmark; download a file; create and send e-mail with Cc/Bcc and an attachment; check the Spam folder; log out.
2. Evaluate source credibility.

**Worked example.** Search the RBSE site, download the syllabus PDF, and e-mail it as an attachment.

**Common errors.** Forgetting to sign out on shared computers.

### P.5 Practical record (5 marks)

**Definition.** The **practical record** is the file documenting every practical done during the year.

**Key facts**
1. Each entry: date, aim, steps, output or printout, remarks; neat, complete and signed by the teacher.
2. Include all four areas: data processing, e-transaction, OS, Internet.

**Worked example.** Entry: "Aim: find class average in Excel. Steps: enter marks, `=AVERAGE(B2:B6)`. Output: printout attached."

**Common errors.** Copying another student's record; leaving out printouts.

### P.6 Viva voce (5 marks)

**Definition.** **Viva voce** is the oral examination on the practical work and the theory.

**Key facts**
1. Likely questions: definitions (virus, topology, e-commerce models), differences (hub vs switch, compiler vs interpreter, Cc vs Bcc), shortcuts and functions.
2. Answer briefly and confidently; relate to your own practical.

**Worked example.** *Q. Difference between hub and switch?* A hub broadcasts to all ports; a switch forwards only to the target port.

**Common errors.** Memorised answers that do not match one's own practical record.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Excel hierarchy | W-W-C | W — Workbook (file) ; W — Worksheet (page) ; C — Cell (box) |
| 2 | Common functions | S-A-M-M-C-I | S — SUM, A — AVERAGE, M — MAX, M — MIN, C — COUNT, I — IF |
| 3 | Which chart | C-L-P | C — Column: compare ; L — Line: trend over time ; P — Pie: parts of a whole |
| 4 | Views | N-S-N-R-S | N — Normal, S — Slide Sorter, N — Notes, R — Reading, S — Slide Show |
| 5 | Common cyber crimes | H-P-I-S-R | H — Hacking, P — Phishing, I — Identity theft, S — Stalking, R — Ransomware |
| 6 | Models of e-commerce | B2B-B2C-C2C-B2G | B2B — firms with firms; B2C — firm to customer; C2C — customer to customer; B2G — firm to government |
| 7 | Security goals | C-I-A-A-N | C — Confidentiality, I — Integrity, A — Availability, A — Authentication, N — Non-repudiation |
| 8 | E-payment methods | C-N-W-U-T | C — Cards, N — Net banking, W — Wallets, U — UPI, T — Transfers (NEFT/RTGS/IMPS) |
| 9 | Translators | A-C-I | A — Assembler (assembly → machine) ; C — Compiler (whole program) ; I — Interpreter (line by line) |
| 10 | OS functions | P-M-F-D-S | P — Process, M — Memory, F — File, D — Device, S — Security |
| 11 | Network sizes | P-L-M-W | P — Personal, L — Local, M — Metropolitan, W — Wide |
| 12 | E-mail address fields | T-C-B | T — To (main recipient), C — Cc (visible copy), B — Bcc (hidden copy) |
| 13 | Kinds of malware | V-W-T-R-S | V — Virus, W — Worm, T — Trojan, R — Ransomware, S — Spyware |
| 14 | Antivirus habits | S-U-B | S — Scan, U — Update, B — Backup |

---

## Sources
- Parent syllabus: `../RJ_Class-10.md` §3.6 (chapter list, unit weightage and practical breakdown).
- RBSE prescribed Concept of IT-II textbook (chapter-internal sub-topics follow standard contents; see the flag at the top of the notes).
- Information Technology Act, 2000 (amended 2008) — general reference; section numbers deliberately not asserted.
- Microsoft Office Help (Excel, PowerPoint, Picture Manager) for menu names.
