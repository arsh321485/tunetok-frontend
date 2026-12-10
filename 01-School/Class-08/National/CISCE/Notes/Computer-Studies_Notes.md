---
notes_for: school|CISCE|Class-08
board: CISCE
level: Class 8 (Upper Primary)
subject: Computer Studies
textbook: no Council-prescribed textbook; school's choice of Java or Python text (e.g. Computer Applications for ICSE-style courses)
session: 2026-27
units_covered: 5
subtopics_covered: 23
mnemonic_count: 11
last_written: 2026-10-02
---

# CISCE Class 8 — Computer Studies: Complete Study Notes
*Based on the syllabus in `../CISCE_Class-08.md` · Textbook: no Council-prescribed textbook; school's choice of Java or Python text (e.g. Computer Applications for ICSE-style courses)*

## How to use these notes
Every unit and sub-topic in the parent syllabus has its own heading, in syllabus order. Each section gives definition, key facts, rules, a worked example, common errors and (where there is a list or sequence) a memory trigger marked 🧠; all triggers are collected in the Mnemonics Master List at the end.

---

## Unit 1 — Computer Fundamentals
### 1.1 Number systems (binary, decimal, octal, hexadecimal) and conversions

**Definition.** A **number system** represents numbers using a base (radix). Computers use **binary** (base 2) because circuits have two states, ON (1) and OFF (0).

| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F (A = 10 … F = 15) |

**Conversions**
1. **Decimal → binary**: divide repeatedly by 2; read remainders **bottom to top**.
2. **Binary → decimal**: sum of digit × 2^position (right-most position 0).
3. **Binary → octal**: group bits in 3s from the right. **Binary → hex**: group in 4s.
4. **Decimal → octal/hex**: repeated division by 8/16.

**Worked example.** 13₁₀ → 13÷2 = 6 r1; 6÷2 = 3 r0; 3÷2 = 1 r1; 1÷2 = 0 r1 → **1101₂**. Check: 8+4+0+1 = 13 ✓. 1101₂ = D₁₆ (one group of 4 bits).

**Common errors.** Reading remainders top to bottom; writing digit 8 or 9 in octal; forgetting hex letters.

> **🧠 Mnemonic — Binary place values**
> **"1-2-4-8-16-32-64-128"**
> Doubling sequence of place values from the right
> *Why it sticks:* each place is double the previous
### 1.2 hardware and software

**Definitions.** **Hardware** is the physical, touchable parts of a computer; **software** is the set of programs (instructions) that run on it.

**Hardware.** Input devices (keyboard, mouse, scanner, microphone), output devices (monitor, printer, speaker), **CPU** (ALU, control unit, registers) – the 'brain', storage (HDD, SSD, pen drive), memory (RAM, ROM).

**Software types**
1. **System software**: operating system, device drivers, utility programs, language translators.
2. **Application software**: word processor, spreadsheet, browser, games.
3. **Programming software**: compilers, interpreters, IDEs.

**Key facts.** The computer cycle: input → process → output → storage (IPOS).

**Common errors.** Calling the monitor the computer; treating the OS as application software.

> **🧠 Mnemonic — Computer cycle**
> **"IPOS"**
> Input
> Process
> Output
> Storage
> *Why it sticks:* four steps of every computing task
### 1.3 memory units

**Definition.** Memory stores data/instructions; capacity is measured in bytes. **Bit** = a binary digit (0/1); **byte** = 8 bits; **nibble** = 4 bits.

**Units**
| Unit | Equals |
|---|---|
| 1 Byte | 8 bits |
| 1 KB | 1024 bytes |
| 1 MB | 1024 KB |
| 1 GB | 1024 MB |
| 1 TB | 1024 GB |

**Memory types.** **Primary**: RAM (volatile, read/write), ROM (non-volatile, stores boot instructions), cache. **Secondary**: HDD, SSD, optical disc, pen drive (non-volatile, permanent).

**Worked example.** 2 MB = 2 × 1024 KB = 2048 KB = 2,097,152 bytes.

**Common errors.** Saying 1 KB = 1000 bytes in school computing (it is 1024); confusing RAM with storage.

> **🧠 Mnemonic — Memory unit order**
> **"Bits Bytes, Kids Make Great Toys"**
> Bit → Byte → KB → MB → GB → TB
> *Why it sticks:* each step multiplies by 1024
### 1.4 operating system basics

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between the user and the computer.

**Functions.** Process management, memory management, file management, device management, user interface, security.

**Types.** Single-user vs multi-user; **GUI** (Windows, macOS, Android) vs **CLI** (DOS, Linux terminal); real-time; mobile (Android, iOS).

**Basics.** Desktop, icons, taskbar, files and **folders**, file extensions (.docx, .xlsx, .jpg), right-click menus; **booting** (cold/warm boot).

**Common errors.** Calling Microsoft Word an OS; deleting a file permanently without checking the Recycle Bin.

> **🧠 Mnemonic — OS functions**
> **"PMFDS"**
> Process
> Memory
> File
> Device
> Security management
> *Why it sticks:* what the OS 'manages'

---

## Unit 2 — Programming
### 2.1 Introduction to Java or Python (school's choice)

**Definition.** **Java** is an object-oriented, platform-independent language (source → bytecode → run on the Java Virtual Machine). **Python** is a high-level interpreted language with simple syntax. The school chooses one.

> ⚠️ Unverified — Whether a school teaches Java or Python in Class 8 is a school-level decision (see the parent syllabus note).

**Java skeleton**
```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, world");
    }
}
```
**Python equivalent:** `print("Hello, world")`.

**Key facts.** Java statements end with `;` and use `{ }`; Python uses indentation and no semicolon. Java is case-sensitive; comments: `//` (Java), `#` (Python).

**Common errors.** Missing semicolon; mismatched braces; wrong file/class name; indentation errors in Python.
### 2.2 data types, variables, operators

**Definitions.** A **variable** is a named memory location storing a value that can change. A **data type** defines the kind of value and the memory used.

**Java primitive types.** `int` (whole numbers), `long`, `float`/`double` (decimals), `char` ('A'), `boolean` (true/false); `String` is a class for text. **Python:** int, float, str, bool (types decided automatically).

**Operators**
1. Arithmetic: + − * / %.
2. Relational: < > <= >= == !=.
3. Logical: && || ! (Java); and, or, not (Python).
4. Assignment: = += -=; increment ++ (Java).

**Rules.** Names start with a letter/underscore, no spaces, no keywords, case-sensitive.

**Worked example.** `int a = 7, b = 2; a / b → 3` (integer division); `a % b → 1`.

**Common errors.** Using `=` instead of `==`; forgetting integer division truncates; using a variable before declaring it.
### 2.3 input/output

**Definition.** **Input** receives data from the user; **output** displays results.

**Java**
```java
import java.util.Scanner;
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
System.out.println("Square = " + n * n);
```
`print()` stays on the line; `println()` moves to the next. Scanner methods: `nextInt()`, `nextDouble()`, `next()`, `nextLine()`.

**Python**
```python
n = int(input("Enter a number: "))
print("Square =", n * n)
```

**Key facts.** `input()` in Python returns a string, so convert (`int()`, `float()`); string joining in Java uses `+`.

**Common errors.** Forgetting to import Scanner; not converting input type; spaces in `System.out.println`.
### 2.4 conditional statements

**Definition.** **Conditional statements** execute a block only if a condition is true.

**Java**
```java
if (marks >= 40) { System.out.println("Pass"); }
else { System.out.println("Fail"); }
```
Forms: `if`, `if-else`, `if-else if` ladder, `switch-case`.

**Python**
```python
if marks >= 40:
    print("Pass")
elif marks >= 33:
    print("Grace")
else:
    print("Fail")
```

**Worked example.** Largest of three numbers: `if (a>b && a>c) ... else if (b>c) ... else ...`.

**Common errors.** `=` for `==`; missing braces/colons; `else` without a preceding `if`; forgetting `break` in `switch`.
### 2.5 loops

**Definition.** A **loop** repeats a block while a condition holds.

**Types**
1. **for** – known number of repetitions: `for (int i = 1; i <= 5; i++)` / `for i in range(1, 6):`.
2. **while** – entry-controlled; checks before each pass: `while (i <= 5)`.
3. **do-while** (Java) – exit-controlled; runs at least once.

**Parts.** Initialisation, condition, update (increment/decrement), body.

**Worked example.** Sum of 1 to 5: `sum = 0; for i in range(1,6): sum += i` → 15.

**Common errors.** Infinite loop (forgetting to update); off-by-one errors (`<` vs `<=`); `range(5)` goes 0–4.

> **🧠 Mnemonic — Loop parts**
> **"I-C-U"**
> Initialise
> Condition
> Update
> *Why it sticks:* the three controls of a loop
### 2.6 introduction to classes and objects (Java route)

**Definition.** A **class** is a blueprint/template; an **object** is an instance of a class with its own data. (Java route.)

**Key facts**
1. A class has **data members** (variables/attributes) and **member methods** (functions).
2. Create an object: `Student s = new Student();`.
3. Access: `s.name = "Asha"; s.display();`.
4. **Constructor**: special method with the class name, called when an object is created.
5. OOP principles: encapsulation, inheritance, polymorphism, abstraction.

```java
class Student {
    String name; int roll;
    void display() { System.out.println(name + " " + roll); }
}
```

**Common errors.** Calling methods without creating an object; confusing class and object (class = design; object = real thing).

> **🧠 Mnemonic — OOP principles**
> **"PIE-A"**
> Polymorphism
> Inheritance
> Encapsulation
> Abstraction
> *Why it sticks:* 'A PIE' – the four pillars

---

## Unit 3 — Applications
### 3.1 Spreadsheets — formulae, functions, charts

**Definition.** A **spreadsheet** (e.g. MS Excel, Google Sheets) organises data in rows (numbers) and columns (letters); the intersection is a **cell** (e.g. B3).

**Formulae.** Begin with `=`: `=A1+B1`, `=B2*C2`. **Cell references**: relative (A1), absolute ($A$1), mixed.

**Functions.** `SUM(A1:A5)`, `AVERAGE`, `MAX`, `MIN`, `COUNT`, `IF(condition, true, false)`, `ROUND`.

**Charts.** Column/bar, line, pie – select data → Insert → Chart; label axes and title.

**Worked example.** Total marks in row 2: `=SUM(B2:F2)`; percentage: `=G2/500*100`.

**Common errors.** Forgetting `=`; wrong range; changing relative references on copying when an absolute one was needed.
### 3.2 word processing

**Definition.** **Word processing** software (MS Word, Google Docs) creates, edits and formats text documents.

**Features.** Typing, formatting (font, size, bold, italic, underline, alignment), bullets and numbering, **headers/footers**, page numbers, tables, images, **spell check**, find and replace, margins, page layout, print preview, **mail merge**.

**Shortcuts.** Ctrl+C (copy), Ctrl+X (cut), Ctrl+V (paste), Ctrl+Z (undo), Ctrl+B/I/U, Ctrl+S (save).

**Common errors.** Using the space bar for indentation; not saving early; ignoring the spell-check suggestions.
### 3.3 presentation software

**Definition.** **Presentation software** (MS PowerPoint, Google Slides) builds slide shows with text, images, audio, video and animation.

**Elements.** Slides, layouts, themes/design templates, **transitions** (between slides), **animations** (on objects), slide master, notes, slide sorter, slide show view (F5).

**Design tips.** One idea per slide; 6×6 rule (≤ 6 lines of ≤ 6 words); high contrast; consistent fonts; minimal animation.

**Common errors.** Overloading slides with text; poor contrast; reading slides word by word.
### 3.4 database concepts (introductory)

**Definition.** A **database** is an organised collection of related data; a **DBMS** (MS Access, MySQL) manages it.

**Terms**
1. **Table** (relation), **record** (row), **field** (column).
2. **Primary key**: a field that uniquely identifies each record (e.g. Roll No).
3. Data types: text, number, date, yes/no.
4. Operations: sort, filter, query, report.

**Worked example.** Table *Student(Roll, Name, Class, Marks)*: Roll is the primary key; one row = one student's record.

**Common errors.** Using Name as a primary key (duplicates possible); mixing record and field.

---

## Unit 4 — Networking & Internet
### 4.1 Types of networks

**Definition.** A **network** connects computers to share data and resources.

**Types by area**
1. **PAN** (personal area; Bluetooth, a few metres).
2. **LAN** (local area; school/office; Ethernet, Wi-Fi).
3. **MAN** (metropolitan; a city; cable TV).
4. **WAN** (wide area; countries; the Internet is the largest WAN).

**Devices/topologies.** Router, switch, hub, modem, NIC; topologies: **bus, star, ring, mesh**.

**Common errors.** Calling the Internet a LAN; confusing hub (broadcasts) and switch (directs).

> **🧠 Mnemonic — Network sizes**
> **"Pigs Like Mud, Wallow"**
> PAN
> LAN
> MAN
> WAN
> *Why it sticks:* smallest to largest
### 4.2 internet services

**Definition.** The **Internet** is the global network of networks; the **World Wide Web (WWW)** is a collection of web pages accessed through it (the web is a service on the Internet).

**Services.** WWW, **email**, chat/messaging, video calls, file transfer (FTP), online banking, e-commerce, cloud storage, social media, e-learning.

**Terms.** **URL** (web address), **HTTP/HTTPS** (protocol; the S = secure), **ISP** (provider), **browser** (Chrome, Firefox), **IP address**, **hyperlink**, **download/upload**.

**Common errors.** Saying Internet and Web are the same; trusting sites without 'https'.
### 4.3 search techniques

**Techniques for effective search**
1. Use **specific keywords**, not full sentences.
2. Put **exact phrases in quotation marks**: "digital footprint".
3. **Boolean operators**: AND, OR, NOT (or minus sign: `jaguar -car`).
4. Use filters (images, news, date, file type: `filetype:pdf`).
5. **Evaluate sources**: author, date, domain (.gov, .edu), cross-check facts.
6. Avoid plagiarism; cite the source.

**Worked example.** Search `"solar energy" India filetype:pdf` for PDF documents on solar energy in India.

**Common errors.** Believing the first result is correct; ignoring source credibility.

> **🧠 Mnemonic — Evaluating a source**
> **"CRAAP"**
> Currency
> Relevance
> Authority
> Accuracy
> Purpose
> *Why it sticks:* five questions to test a website
### 4.4 email etiquette

**Netiquette for email**
1. **Clear subject line**; proper greeting and sign-off.
2. Keep it short and polite; use correct spelling and grammar; no ALL CAPS (shouting).
3. Use **Cc** (copy) only when others need to see it; **Bcc** to hide recipients; avoid 'Reply All' unnecessarily.
4. Check attachments and size; scan for viruses.
5. Don't forward chain mails or spam; never share passwords; avoid abusive language.
6. Reply promptly; proofread before sending.

**Worked example.** Subject: 'Request for project extension'; greeting 'Dear Sir,'; body in 3–4 lines; closing 'Yours faithfully, Riya'.

**Common errors.** Blank subjects; using emoji/slang in formal mail; replying to all.

---

## Unit 5 — Cyber Ethics & Safety
### 5.1 Digital footprint

**Definition.** A **digital footprint** is the trail of data you leave online – posts, searches, photos, likes, and the data collected about you.

**Types**
1. **Active** – deliberately shared (posts, comments, forms).
2. **Passive** – collected without active input (cookies, IP address, location, browsing history).

**Key facts.** Footprints are long-lasting, can be copied; employers/colleges may check them.

**Good practice.** Think before you post; use privacy settings; avoid sharing personal details; search your own name; delete old accounts.

**Common errors.** Believing deleted posts vanish completely; sharing location publicly.

> **🧠 Mnemonic — Footprint types**
> **"Active posts, Passive trails"**
> Active — what you deliberately share
> Passive — data collected silently (cookies, history)
> *Why it sticks:* A = Add, P = Pick-up
### 5.2 cyberbullying

**Definition.** **Cyberbullying** is the use of digital technology to harass, threaten or embarrass someone repeatedly (messages, social media, gaming chats, fake profiles, sharing images).

**Forms.** Harassment, flaming (abusive messages), impersonation, outing, exclusion, spreading rumours.

**What to do**
1. **Don't respond** or retaliate.
2. **Save evidence** (screenshots).
3. **Block and report** on the platform.
4. **Tell** a trusted adult (parent, teacher).
5. Helpline: **1930** (cyber crime) / the national cyber crime portal (cybercrime.gov.in).

> ⚠️ Unverified — Helpline numbers and portals may change; check the current official source.

**Common errors.** Deleting evidence; keeping it secret; joining in as a bystander.
### 5.3 password hygiene

**Good passwords**
1. At least **12 characters**; mix upper/lower case, digits, symbols.
2. Not based on name, birth date or common words ('password123').
3. **Unique** for every account; use a **password manager**.
4. Enable **two-factor authentication (2FA)**.
5. Never share passwords; don't write them on visible paper; change if breached.
6. Beware of **phishing** (fake links/emails asking for passwords).

**Worked example.** A passphrase like `Blue!Tiger7Runs$Fast` is longer and stronger than `Tiger123`.

**Common errors.** Reusing one password everywhere; sending passwords by message.

> **🧠 Mnemonic — Strong password**
> **"LUCS"**
> Long
> Unique
> Complex
> Secret
> *Why it sticks:* four qualities
### 5.4 intellectual property and plagiarism

**Definitions.** **Intellectual property (IP)** is creations of the mind (writing, art, music, software, inventions) protected by law. **Plagiarism** is presenting someone else's work as your own.

**Key facts**
1. **Copyright** – automatic protection for original works; **patent** – inventions; **trademark** – brand names and logos.
2. In India: the **Copyright Act, 1957**; piracy of software/movies is illegal.
3. **Avoiding plagiarism**: write in your own words, **cite sources**, use quotation marks for exact text, ask permission, use Creative Commons/open-licence material.
4. Software types: freeware, shareware, open source.

**Worked example.** Copying a paragraph from a website into your project without credit is plagiarism.

**Common errors.** Thinking everything on the web is free to use; changing a few words and calling it your own.
### 5.5 safe browsing

**Safe browsing practices**
1. Visit **https** sites (padlock); check URLs for spelling tricks.
2. Don't click unknown links or download unverified files; avoid pop-ups.
3. Use **antivirus** and a **firewall**; keep the OS and browser updated.
4. Beware of **phishing**, scams and fake offers; never share OTPs/bank details.
5. Use privacy settings; log out on shared computers; use private browsing carefully.
6. Be careful on public Wi-Fi; do not do banking on it.
7. Parental controls and reporting of harmful content.

**Terms.** **Malware** (virus, worm, trojan, ransomware), **spam**, **hacking**.

**Common errors.** Trusting a site because it looks good; clicking 'allow' on every prompt.

> **🧠 Mnemonic — Safe browsing**
> **"STOP-THINK-CLICK"**
> Stop
> Think
> Click
> *Why it sticks:* pause before you click

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Binary place values | "1-2-4-8-16-32-64-128" | Doubling sequence of place values from the right |
| 2 | Computer cycle | "IPOS" | Input; Process; Output; Storage |
| 3 | Memory unit order | "Bits Bytes, Kids Make Great Toys" | Bit → Byte → KB → MB → GB → TB |
| 4 | OS functions | "PMFDS" | Process; Memory; File; Device; Security management |
| 5 | Loop parts | "I-C-U" | Initialise; Condition; Update |
| 6 | OOP principles | "PIE-A" | Polymorphism; Inheritance; Encapsulation; Abstraction |
| 7 | Network sizes | "Pigs Like Mud, Wallow" | PAN; LAN; MAN; WAN |
| 8 | Evaluating a source | "CRAAP" | Currency; Relevance; Authority; Accuracy; Purpose |
| 9 | Footprint types | "Active posts, Passive trails" | Active — what you deliberately share; Passive — data collected silently (cookies, history) |
| 10 | Strong password | "LUCS" | Long; Unique; Complex; Secret |
| 11 | Safe browsing | "STOP-THINK-CLICK" | Stop; Think; Click |

---

## Sources
- CISCE Curriculum for Classes I–VIII (circulated to affiliated schools)
- Standard school computing texts; Java and Python documentation for syntax
- Parent syllabus: `01-School/Class-08/National/CISCE/CISCE_Class-08.md`
