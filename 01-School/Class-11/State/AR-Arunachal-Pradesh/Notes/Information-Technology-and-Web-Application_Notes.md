---
notes_for: school|AR|Class-11|Vocational
board: CBSE Skill Education (Arunachal Pradesh)
level: Class 11 (Senior Secondary)
subject: Information Technology and Web Application
textbook: CBSE Information Technology / Web Application student handbooks
session: 2026-27
mnemonic_count: 4
last_written: 2026-10-10
---

# Arunachal Pradesh Class 11 Vocational — Information Technology and Web Application: Complete Study Notes
*Based on the syllabus in `../AR_Class-11_Vocational.md` (section 5.2)*

## How to use these notes
Sections follow the content areas named in the syllabus file. Mnemonics are collected at the end.

> ⚠️ Unverified — Per-subject unit titles, marks and subject codes for Information Technology and Web Application in 2026-27 were not retrieved. Topics below are the indicative content areas named in the syllabus file.

---

## Unit 1 — Fundamentals of Computer Systems and Operating Systems

### 1.1 Computer system components
**Definition.** A **computer** is an electronic device that accepts input, processes data, stores it and gives output.
**Key facts.** Hardware: input devices (keyboard, mouse, scanner), CPU (ALU, control unit, registers), memory, output devices (monitor, printer). Software: system software (operating system, utilities) and application software.
**Common errors.** Calling the CPU the whole cabinet.

> **🧠 Mnemonic — Computer cycle**
> **IPOS**
> I — Input
> P — Processing
> O — Output
> S — Storage
> *Why it sticks:* the order data travels through the machine.

### 1.2 Memory and storage
**Key facts.** RAM is volatile main memory (loses data on power off); ROM is non-volatile. Secondary storage: hard disk, SSD, pen drive. Units: 1 byte = 8 bits; 1 KB = 1024 bytes (binary convention).
**Common errors.** Saying RAM is permanent storage.

### 1.3 Operating system functions
**Key facts.** Process management, memory management, file management, device management, user interface and security. Examples: Windows, Linux, macOS, Android. Interfaces: command line (CLI) and graphical (GUI).

---

## Unit 2 — Office Productivity Applications

### 2.1 Advanced word processing
**Key facts.** Styles and headings, tables, headers and footers, page numbers, table of contents, mail merge, track changes, comments.
**Example.** Mail merge sends one letter to many names by linking a template to a data list.

### 2.2 Spreadsheet functions and formulae
**Key facts.** A formula starts with `=`. Common functions: SUM, AVERAGE, MAX, MIN, COUNT, IF. References: relative (A1), absolute ($A$1), mixed (A$1).
**Worked example.** Marks in B2:B6 are 60, 70, 80, 90, 100. `=AVERAGE(B2:B6)` gives 80. `=IF(B2>=33,"Pass","Fail")` gives Pass for 60.
**Common errors.** Not using $ when a reference must stay fixed on copying.

### 2.3 Presentation design
**Key facts.** One idea per slide, readable fonts, consistent theme, limited text, relevant images, transitions used sparingly.

---

## Unit 3 — Database Management Concepts

### 3.1 Tables, records, fields
**Definition.** A **database** is an organised collection of related data. A **DBMS** is software to create and manage it.
**Key facts.** A table has rows (records or tuples) and columns (fields or attributes).

### 3.2 Keys and relationships
**Key facts**
1. **Primary key**: uniquely identifies each record; cannot be null or duplicate.
2. **Foreign key**: field in one table that refers to the primary key of another.
3. Relationships: one-to-one, one-to-many, many-to-many.
**Example.** In tables Student(RollNo, Name) and Marks(RollNo, Subject, Score), RollNo is primary key in Student and foreign key in Marks.
**Common errors.** Choosing a name as primary key; names can repeat.

### 3.3 SQL queries
**Key facts.** Core commands: SELECT (retrieve), INSERT (add), UPDATE (modify), DELETE (remove). Clauses: WHERE, ORDER BY, GROUP BY.
**Examples.**
- `SELECT Name FROM Student WHERE RollNo = 5;`
- `INSERT INTO Student VALUES (6, 'Tashi');`
- `UPDATE Student SET Name = 'Tashi D' WHERE RollNo = 6;`
- `DELETE FROM Student WHERE RollNo = 6;`
**Common errors.** UPDATE or DELETE without WHERE changes or removes every row.

> **🧠 Mnemonic — Basic SQL commands**
> **SIUD**
> S — SELECT (read)
> I — INSERT (add)
> U — UPDATE (change)
> D — DELETE (remove)
> *Why it sticks:* the same idea as CRUD (create, read, update, delete) in a different order.

### 3.4 Joins
**Key facts.** A **join** combines rows from two tables on a related column. Inner join returns matching rows only; left join returns all rows of the left table plus matches.
**Example.** `SELECT Student.Name, Marks.Score FROM Student JOIN Marks ON Student.RollNo = Marks.RollNo;`

---

## Unit 4 — Web Design

### 4.1 HTML5 structure and tags
**Definition.** **HTML** (HyperText Markup Language) describes the structure of a web page using tags.
**Key facts.** Skeleton: `<!DOCTYPE html>`, `<html>`, `<head>` (with `<title>`), `<body>`. Common tags: headings `<h1>` to `<h6>`, paragraph `<p>`, link `<a href="">`, image `<img src="" alt="">`, lists `<ul>`, `<ol>`, `<li>`, table `<table>`, `<tr>`, `<td>`, `<th>`. HTML5 semantic tags: `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`.
**Example.** `<a href="https://example.com">Visit</a>` creates a hyperlink.
**Common errors.** Forgetting closing tags; leaving out `alt` text.

### 4.2 CSS styling
**Definition.** **CSS** (Cascading Style Sheets) controls the appearance of HTML.
**Key facts.** Rule: `selector { property: value; }`. Inline, internal (`<style>`) and external (`.css` file) styles. Selectors: element, class (`.name`), id (`#name`).
**Example.** `p { color: blue; font-size: 16px; }` makes paragraphs blue.
**Common errors.** Using id for repeated elements; ids should be unique.

> **🧠 Mnemonic — Three ways to add CSS**
> **I-I-E**
> I — Inline (inside the tag)
> I — Internal (in the head)
> E — External (separate file)
> *Why it sticks:* closest to the tag first, farthest file last.

### 4.3 Forms
**Key facts.** `<form>` with `<input type="text|password|email|radio|checkbox|submit">`, `<textarea>`, `<select>`, `<label>`. The `action` attribute says where data goes; `method` is GET or POST.
**Common errors.** Using GET for passwords (shows data in the URL).

### 4.4 Basic JavaScript for interactivity
**Key facts.** JavaScript runs in the browser; variables with `let` or `const`; functions; events such as `onclick`; changing content via the DOM.
**Example.** `<button onclick="alert('Hello')">Click</button>` shows a message box.

---

## Unit 5 — Web Application Extensions

### 5.1 Responsive design
**Key facts.** Layouts adapt to screen size using flexible units (percent), CSS media queries and a viewport meta tag.

### 5.2 Multimedia on the web
**Key facts.** `<audio>`, `<video>` tags; common formats MP3, MP4, JPEG, PNG, GIF; compress files for speed.

### 5.3 Web accessibility and security basics
**Key facts.** Accessibility: alt text, readable contrast, keyboard navigation, clear labels. Security: HTTPS, validation of inputs, strong passwords, updates. SQL injection is an attack that inserts malicious SQL through input fields; prevent it by validating input.

> **🧠 Mnemonic — Page building roles**
> **H-C-J**
> H — HTML: Hull (structure)
> C — CSS: Clothes (looks)
> J — JavaScript: Jumps (behaviour)
> *Why it sticks:* a body has a frame, clothes and movement.

---

## Unit 6 — Workplace Communication and Digital Documentation

### 6.1 Workplace communication and IT-enabled services
**Key facts.** Professional email etiquette, clear documentation, version control of files, ticketing and helpdesk concepts, confidentiality. IT-enabled services include BPO, call centres, e-governance and online banking.
**Common errors.** Informal language in business email.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer cycle | IPOS | Input, Processing, Output, Storage |
| 2 | SQL commands | SIUD | SELECT, INSERT, UPDATE, DELETE |
| 3 | CSS types | I-I-E | Inline, Internal, External |
| 4 | Web roles | H-C-J | HTML structure, CSS looks, JavaScript behaviour |

---

## Sources
- CBSE Information Technology and Web Application skill subject handbooks.
- Parent syllabus: `../AR_Class-11_Vocational.md`
