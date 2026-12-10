---
board: CBSE (Chandigarh Administration, UT Chandigarh — CBSE-affiliated schools)
level: Class 12 (Senior Secondary / Board) — NSQF Level 4
session: 2026-27
notes_for: school|CH|Class-12|Vocational
subject: Information Technology (802) / Web Applications (803)
textbook: CBSE Class XII IT-ITeS / Web Applications student handbook (NSQF Level 4)
mnemonic_count: 4
last_written: 2026-10-16
---

# Chandigarh (CBSE) Class 12 Vocational — Information Technology / Web Applications: Study Notes
*Based on the syllabus in `../CH_Class-12_Vocational.md` §3.2 (Information Technology (802) / Web Applications (803) basket)*

> ⚠️ Unverified — the parent syllabus states that its unit tables for this basket are structural reconstructions of the NSQF Level 4 pattern, not confirmed against the official CBSE curriculum PDF. Unit titles are indicative; check the subject PDF at cbseacademic.nic.in before planning teaching.

## How to use these notes
Four units, one `###` per sub-topic; mnemonics decoded and listed in the Master List.

---

## Unit 1 — Customer Relationship Management / Web design foundations

### 1.1 Customer relationship concepts

**Definition.** **Customer relationship management (CRM)** is the practice of building lasting relationships with customers to retain them.

**Key facts**
1. Goals: satisfaction, loyalty, repeat business.
2. Touchpoints: phone, email, web, social media.
3. CRM software stores customer details and interaction history.

**Worked example.** A help-desk agent records a complaint in CRM and follows up within 24 hours.

**Common errors.** Treating CRM as only a software package.

### 1.2 Customer needs analysis

**Definition.** **Needs analysis** identifies what a customer requires and expects.

**Key facts**
1. Methods: questioning, surveys, feedback forms, observation.
2. Separate stated needs from underlying needs.

**Worked example.** A customer asks for a 'faster laptop'; questions reveal the real need is video editing.

**Common errors.** Assuming needs instead of asking.

### 1.3 HTML document structure

**Definition.** **HTML (HyperText Markup Language)** is the markup language that structures web pages.

**Key facts**
1. Skeleton: <!DOCTYPE html>, <html>, <head> (with <title>), <body>.
2. Elements have opening and closing tags.

**Worked example.** <html><head><title>My Page</title></head><body>Hello</body></html>

**Common errors.** Forgetting to close tags; placing visible content in <head>.

### 1.4 Tags, attributes, headings, lists, links

**Definition.** **Tags** mark elements; **attributes** give extra information.

**Key facts**
1. Headings <h1>–<h6>; paragraph <p>; line break <br>.
2. Lists: <ul>, <ol>, <li>.
3. Link: <a href="url">text</a>.

**Worked example.** <a href="page2.html">Next</a>

**Common errors.** Writing href without quotes or misspelling it.

> **🧠 Mnemonic — heading sizes**
> **h1 biggest**
> <h1> — largest
> <h6> — smallest
> *Why it sticks:* One is the head, six the tail.

### 1.5 Images and tables

**Definition.** Images and tables add media and tabular data.

**Key facts**
1. <img src="a.jpg" alt="text">; alt supports accessibility.
2. Table: <table>, <tr>, <th>, <td>; attributes colspan, rowspan.

**Worked example.** <table><tr><th>Name</th></tr><tr><td>Ravi</td></tr></table>

**Common errors.** Missing alt text; mismatched <tr>/<td>.

### 1.6 Forms

**Definition.** A **form** collects user input.

**Key facts**
1. <form action method>; inputs: text, password, radio, checkbox, submit; <select>, <textarea>.
2. GET shows data in URL; POST hides it in the body.

**Worked example.** <input type="text" name="user">

**Common errors.** Using GET for passwords.

---

## Unit 2 — Web applications with CSS

### 2.1 Cascading style sheets — inline, internal, external

**Definition.** **CSS** controls the presentation of HTML.

**Key facts**
1. Inline: style attribute on an element.
2. Internal: <style> in <head>.
3. External: separate .css file linked with <link rel="stylesheet">.
4. Priority: inline > internal > external (when equal specificity, later wins).

**Worked example.** p { color: blue; }

**Common errors.** Forgetting semicolons; wrong link path.

> **🧠 Mnemonic — CSS types**
> **IIE**
> I — Inline
> I — Internal
> E — External
> *Why it sticks:* Closest to the element wins.

### 2.2 Selectors, properties, the box model

**Definition.** A **selector** picks elements to style; the **box model** describes spacing.

**Key facts**
1. Selectors: element, .class, #id, descendant.
2. Box model layers: content, padding, border, margin.

**Worked example.** #title { margin: 10px; border: 1px solid; }

**Common errors.** Confusing padding (inside) with margin (outside).

> **🧠 Mnemonic — box model**
> **CPBM**
> C — Content
> P — Padding
> B — Border
> M — Margin
> *Why it sticks:* From inside out: 'Cats Play Big Music'.

### 2.3 Page layout

**Definition.** Layout arranges page regions.

**Key facts**
1. Display, float, flexbox, grid; header, nav, main, aside, footer.

**Worked example.** display:flex; justify-content:center;

**Common errors.** Overusing absolute positioning.

### 2.4 Responsive design principles

**Definition.** **Responsive design** adapts pages to screen size.

**Key facts**
1. Fluid widths in %, flexible images, media queries @media (max-width:600px), viewport meta tag.

**Worked example.** @media (max-width:600px){ nav{display:none;} }

**Common errors.** Fixed pixel widths that overflow on mobile.

---

## Unit 3 — Scripting and dynamic content

### 3.1 JavaScript fundamentals — variables, operators, control structures, functions

**Definition.** **JavaScript** adds behaviour to web pages.

**Key facts**
1. Variables with let, const, var.
2. Operators: arithmetic, comparison, logical.
3. Control: if/else, switch, for, while.
4. Function: function add(a,b){return a+b;}

**Worked example.** let total = add(2,3); // 5

**Common errors.** Using = instead of == / ===.

### 3.2 Events

**Definition.** An **event** is a user or browser action such as a click.

**Key facts**
1. onclick, onchange, onsubmit, onload; handlers via attributes or addEventListener.

**Worked example.** <button onclick="alert('Hi')">Click</button>

**Common errors.** Calling the handler instead of referencing it.

### 3.3 Form validation

**Definition.** **Validation** checks input before submission.

**Key facts**
1. Check empty fields, length, pattern, number range; show messages; server-side validation is still needed.

**Worked example.** if(name==""){return false;}

**Common errors.** Relying on client validation alone.

### 3.4 DOM basics

**Definition.** The **DOM** is the tree representation of the page that scripts can change.

**Key facts**
1. document.getElementById(), querySelector(), innerHTML, style.

**Worked example.** document.getElementById('msg').innerHTML='Done';

**Common errors.** Running script before the element loads.

---

## Unit 4 — Maintaining healthy, safe and secure working environment

### 4.1 Workplace hazards and safety procedures

**Definition.** A **hazard** is a source of possible harm.

**Key facts**
1. Electrical, fire, trip, chemical hazards; know exits and extinguishers; report incidents; first-aid.

**Worked example.** Cables are taped down to prevent trips.

**Common errors.** Overloading sockets.

### 4.2 Ergonomics at the workstation

**Definition.** **Ergonomics** fits the workplace to the person.

**Key facts**
1. Screen at eye level, back support, feet flat, wrists neutral, breaks (20-20-20 rule).

**Worked example.** Adjust chair height so elbows are at 90°.

**Common errors.** Working for hours without breaks.

### 4.3 Data security

**Definition.** **Data security** protects information from unauthorised access or loss.

**Key facts**
1. Passwords, encryption, backups, access control, antivirus.

**Worked example.** Encrypt a laptop that holds customer data.

**Common errors.** Sharing passwords.

### 4.4 Accessibility standards

**Definition.** **Accessibility** lets people with disabilities use content.

**Key facts**
1. WCAG principles: perceivable, operable, understandable, robust.
2. Alt text, captions, keyboard navigation, colour contrast.

**Worked example.** Add alt text to every image.

**Common errors.** Using colour alone to convey meaning.

> **🧠 Mnemonic — WCAG principles**
> **POUR**
> P — Perceivable
> O — Operable
> U — Understandable
> R — Robust
> *Why it sticks:* Pour accessibility into every page.

### 4.5 Professional conduct

**Definition.** Behaviour expected at work.

**Key facts**
1. Punctuality, honesty, confidentiality, teamwork, respect, dress code.

**Worked example.** Keep client data confidential.

**Common errors.** Discussing client details publicly.

---

## § Mnemonics Master List

| # | Sub-topic | Trigger | Encodes |
|---|---|---|---|
| 1 | 1.4 Tags, attributes, headings, lists, links | h1 biggest | heading sizes |
| 2 | 2.1 Cascading style sheets — inline, internal, external | IIE | CSS types |
| 3 | 2.2 Selectors, properties, the box model | CPBM | box model |
| 4 | 4.4 Accessibility standards | POUR | WCAG principles |
