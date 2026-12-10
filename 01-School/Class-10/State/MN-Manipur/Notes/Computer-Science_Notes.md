---
notes_for: school|MN|Class-10
board: BSEM (Board of Secondary Education, Manipur)
level: Class 10 (Secondary / HSLC) — additional subject
subject: Computer Science
textbook: BSEM-prescribed Computer Science course (C programming and HTML)
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-08
---

# Manipur (BSEM) Class 10 — Computer Science: Complete Study Notes
*Based on the syllabus in `../MN_Class-10.md` §3.6 · Unit-wise blueprint: 1.1 (6), 1.2 (13), 1.3 (10), 1.4 (7), 1.5 (7), 1.6 (7), 2.1 (20), 2.2 (10) = 80 marks*

## How to use these notes

Units follow the BSEM blueprint table; each unit's named sub-topics appear as their own headings. Mnemonics are marked 🧠 and collected at the end.

> ⚠️ Unverified — the board's internal-assessment component for Computer Science could not be separately retrieved (per the syllabus file). Content is standard C and HTML at school level; the BSEM textbook may differ in examples.

---

## Unit 1.1 — Algorithm for Problem-Solving (6 marks)

### 1.1.1 Algorithms and flowcharts

**Definition.** An **algorithm** is a finite, ordered sequence of well-defined steps to solve a problem. A **flowchart** is its diagram using standard symbols.

**Key facts**
1. Properties: finiteness, definiteness, input, output, effectiveness.
2. Symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow), circle (connector).
3. A **pseudocode** is a plain-language description of an algorithm.

**Worked example.** Algorithm to find the larger of two numbers: 1. Start. 2. Read A, B. 3. If A > B print A, else print B. 4. Stop.

**Common errors**
- Steps that never end; ambiguous steps; wrong symbol for decision.

> **🧠 Mnemonic — Flowchart symbols**
> **"Oval Opens, Parallelogram Passes, Rectangle Reckons, Diamond Decides"**
> Oval — start/end; Parallelogram — input/output; Rectangle — process; Diamond — decision
> *Why it sticks:* a verb for each symbol's job.

### 1.1.2 Problem decomposition and stepwise refinement

**Definition.** **Decomposition** breaks a big problem into smaller sub-problems; **stepwise refinement** adds detail to each step progressively (top-down design).

**Key facts**
1. Steps in problem-solving: understand the problem, plan the algorithm, code, test and debug, document.
2. Modules can be solved separately and combined (functions in C).

**Worked example.** "Calculate and print the result of a student": sub-problems—read marks, find total, find percentage, decide grade, print.

**Common errors**
- Coding before understanding the problem; no testing with sample data.

> **🧠 Mnemonic — Problem-solving cycle**
> **"U-P-C-T-D"**
> Understand, Plan, Code, Test, Document
> *Why it sticks:* follows the order in which a programmer works.

---

## Unit 1.2 — Introduction to the C Language (13 marks)

### 1.2.1 Structure of a C program

**Definition.** A C program consists of preprocessor directives, the `main()` function and statements enclosed in `{ }`; each statement ends with `;`.

**Key facts**
1. Example:
```c
#include <stdio.h>
int main() {
    printf("Hello");
    return 0;
}
```
2. `#include <stdio.h>` supplies printf/scanf. Comments: `//` and `/* */`.
3. C is case-sensitive; execution begins at `main()`.

**Common errors**
- Missing semicolon; writing `Main()`; forgetting `#include`.

### 1.2.2 Data types and variables

**Definition.** A **variable** is a named memory location; its **data type** fixes the kind of value and storage.

**Key facts**
1. Basic types: `int` (2 or 4 bytes, `%d`), `float` (4 bytes, `%f`), `double` (8 bytes, `%lf`), `char` (1 byte, `%c`).
2. Identifier rules: letters, digits, underscore; cannot start with a digit; no keywords or spaces.
3. Declaration: `int a, b;` initialisation: `int a = 5;`.
4. Constants: `const int x = 10;` or `#define PI 3.14`.

**Worked example.** `float avg = 78.5;` stores a real number; `char g = 'A';` stores one character (single quotes).

**Common errors**
- Using `%d` for float; using double quotes for char; variable name beginning with a digit.

### 1.2.3 Operators

**Key facts**
1. Arithmetic: `+ - * / %` (modulus gives remainder; integer division truncates, 7/2 = 3).
2. Relational: `< > <= >= == !=`. Logical: `&&` (AND), `||` (OR), `!` (NOT).
3. Assignment: `=`, `+=`, `-=`; increment/decrement: `++`, `--`; conditional: `?:`.
4. Precedence: `()` > `* / %` > `+ -` > relational > equality > `&&` > `||` > assignment.

**Worked example.** `int x = 5; x++;` → 6; `a = 10 % 3` → 1.

**Common errors**
- Using `=` instead of `==` in a condition; expecting 7/2 = 3.5 with integers.

> **🧠 Mnemonic — Equality vs assignment**
> **"One equals sets, two equals asks"**
> `=` assigns a value; `==` compares values
> *Why it sticks:* a double sign is a question.

### 1.2.4 Input/output

**Key facts**
1. `printf("format", list)` displays; `scanf("format", &var)` reads.
2. Format specifiers: `%d` int, `%f` float, `%c` char, `%s` string; `\n` newline, `\t` tab.
3. `&` (address-of) required in `scanf` for non-string variables.

**Worked example.**
```c
int a; scanf("%d", &a); printf("Square = %d", a*a);
```

**Common errors**
- Omitting `&` in scanf; mismatch of specifier and type.

### 1.2.5 Control structures: if, if-else and switch

**Definition.** Decision statements choose among paths.

**Key facts**
1. `if (cond) { ... }`; `if ... else`; `else if` ladder; nested if.
2. `switch (expr) { case 1: ...; break; default: ... }` — expression must be integral/char; `break` prevents fall-through.
3. Any non-zero value is true; zero is false.

**Worked example.**
```c
if (marks >= 33) printf("Pass"); else printf("Fail");
```

**Common errors**
- Missing `break` in switch; semicolon after `if (...)`.

### 1.2.6 Loops: for, while and do-while

**Key facts**
1. `for (init; cond; update)`; `while (cond)` (entry-controlled); `do { } while (cond);` (exit-controlled — executes at least once).
2. `break` exits a loop; `continue` skips to the next iteration.
3. Infinite loop if the condition never becomes false.

**Worked example.** Sum of 1 to 10:
```c
int i, s = 0;
for (i = 1; i <= 10; i++) s += i;     /* s = 55 */
```

**Common errors**
- Off-by-one errors (`<` vs `<=`); a semicolon after `for(...)`; forgetting to update the counter.

> **🧠 Mnemonic — Entry vs exit loops**
> **"For and While check at the Front door; Do-While checks at the Back"**
> for, while — entry-controlled; do-while — exit-controlled (runs at least once)
> *Why it sticks:* "do" first, ask later.

---

## Unit 1.3 — Arrays (10 marks)

### 1.3.1 One-dimensional arrays: declaration, initialisation and traversal

**Definition.** An **array** is a collection of elements of the same data type stored in contiguous memory, accessed by an index starting at 0.

**Key facts**
1. Declaration: `int a[5];` Initialisation: `int a[5] = {1,2,3,4,5};`
2. Valid indices 0 to n−1; `a[5]` is out of bounds.
3. Traversal with a loop: `for (i = 0; i < 5; i++) printf("%d", a[i]);`

**Worked example.** Largest element:
```c
max = a[0];
for (i = 1; i < n; i++) if (a[i] > max) max = a[i];
```

**Common errors**
- Starting the index at 1; exceeding the bounds.

### 1.3.2 Two-dimensional arrays

**Definition.** A **2-D array** (matrix) has rows and columns: `int m[3][3];` element `m[i][j]`.

**Key facts**
1. Initialisation: `int m[2][2] = {{1,2},{3,4}};`
2. Traversal needs nested loops: outer for rows, inner for columns.
3. Matrix addition: `c[i][j] = a[i][j] + b[i][j]`.

**Common errors**
- Swapping row and column indices; one loop where two are needed.

### 1.3.3 Searching and sorting

**Key facts**
1. **Linear search:** compare each element with the key until found; works on unsorted lists; up to n comparisons.
2. **Binary search:** repeatedly halve a **sorted** list: mid = (low + high)/2; fewer comparisons.
3. **Bubble sort:** repeatedly swap adjacent out-of-order elements; n−1 passes. Selection sort selects the minimum each pass.

**Worked example.** Bubble sort of 5, 3, 1: pass 1 → 3, 1, 5; pass 2 → 1, 3, 5.

**Common errors**
- Applying binary search to an unsorted array; swapping without a temporary variable.

> **🧠 Mnemonic — Binary search needs order**
> **"Binary Breaks without Being Sorted"**
> Binary search works only on sorted data
> *Why it sticks:* B-B-B alliteration flags the condition.

---

## Unit 1.4 — Strings (7 marks)

### 1.4.1 Character arrays and strings

**Definition.** A **string** is an array of characters terminated by the **null character `'\0'`**.

**Key facts**
1. Declaration: `char name[20];` `char s[] = "Hello";` (6 bytes including `\0`).
2. Input: `scanf("%s", s)` reads up to whitespace; `gets(s)` or `fgets` reads a line.
3. Output: `printf("%s", s)` or `puts(s)`.
4. Strings use double quotes; characters single quotes.

**Common errors**
- Forgetting the extra byte for `\0`; using `&` with `%s`; comparing strings with `==`.

### 1.4.2 Standard string functions

**Key facts** (header `<string.h>`)
1. `strlen(s)` — length (excluding `\0`).
2. `strcpy(d, s)` — copy s into d.
3. `strcat(d, s)` — append s to d.
4. `strcmp(a, b)` — 0 if equal, negative if a < b, positive if a > b (lexicographic).
5. `strrev` (non-standard), `strupr/strlwr` (compiler-specific).

**Worked example.** `strlen("India")` = 5; `strcmp("a","a")` = 0.

**Common errors**
- Assuming `strcmp` returns 1 for equal strings; the destination too small for `strcat`.

> **🧠 Mnemonic — String functions**
> **"Len Counts, Cpy Copies, Cat Chains, Cmp Compares"**
> strlen — length; strcpy — copy; strcat — concatenate; strcmp — compare
> *Why it sticks:* the last three letters name the job.

---

## Unit 1.5 — Functions (7 marks)

### 1.5.1 Declaration, definition and call

**Definition.** A **function** is a named block of code that performs a task and may return a value. Types: library (printf) and user-defined.

**Key facts**
1. **Prototype (declaration):** `int add(int, int);`
2. **Definition:** `int add(int a, int b) { return a + b; }`
3. **Call:** `s = add(2, 3);`
4. `void` means no return value.

**Worked example.**
```c
int square(int n) { return n*n; }
/* main: printf("%d", square(4));  prints 16 */
```

**Common errors**
- Calling before declaring; mismatch of return type; forgetting `return`.

### 1.5.2 Parameter passing and return values

**Key facts**
1. **Actual parameters** (in the call) vs **formal parameters** (in the definition).
2. **Call by value:** a copy is passed; changes do not affect the original. **Call by reference:** addresses (pointers) are passed; the original can change.
3. A function returns only one value with `return`.

**Worked example.** `swap(int a, int b)` by value does not swap the caller's variables; `swap(int *a, int *b)` does.

**Common errors**
- Expecting call-by-value to modify the argument.

### 1.5.3 Scope of variables

**Key facts**
1. **Local** variables: declared inside a function/block; exist only there.
2. **Global** variables: declared outside all functions; accessible everywhere.
3. A local variable hides a global of the same name; `static` variables keep their value between calls.

**Common errors**
- Using a local variable outside its function.

### 1.5.4 Recursion

**Definition.** **Recursion** is a function calling itself; it needs a **base case** to stop.

**Worked example.** Factorial: `int fact(int n) { if (n <= 1) return 1; return n * fact(n-1); }` → fact(4) = 4·3·2·1 = 24.

**Common errors**
- Missing base case → infinite recursion (stack overflow).

> **🧠 Mnemonic — Recursion needs a base**
> **"B-R: Base case, then Recurse"**
> Always write the stopping case first, then the self-call that moves toward it
> *Why it sticks:* no base = no brakes.

---

## Unit 1.6 — Basic Concepts of Structure, Union and Pointers (7 marks)

### 1.6.1 Structures: declaration and member access

**Definition.** A **structure** groups variables of different types under one name.

**Key facts**
1. Declaration: `struct student { int roll; char name[20]; float marks; };`
2. Variable: `struct student s1;` Access with the dot operator: `s1.roll = 5;`
3. Size = sum of member sizes (plus padding); members have separate memory.

**Worked example.** `s1.marks = 78.5; printf("%f", s1.marks);`

**Common errors**
- Forgetting the semicolon after `}`; accessing a member without the dot.

### 1.6.2 Unions

**Definition.** A **union** is like a structure, but all members **share the same memory**; only one member holds a valid value at a time.

**Key facts**
1. Size = size of the largest member.
2. Declaration `union data { int i; float f; char c; };`
3. Saves memory.

**Common errors**
- Expecting all members to hold values simultaneously.

> **🧠 Mnemonic — Structure vs union**
> **"Struct Stores all, Union Uses one"**
> Structure — each member has its own space; Union — members share a single space
> *Why it sticks:* S-S and U-U pair the word with its behaviour.

### 1.6.3 Pointers: address and dereference operators, pointer arithmetic

**Definition.** A **pointer** is a variable that stores the memory address of another variable.

**Key facts**
1. Declaration: `int *p;` Address-of: `p = &a;` Dereference: `*p` gives the value at the address.
2. Pointer arithmetic: `p++` moves to the next element (by the size of the type).
3. Array name is the address of its first element: `*(a+1)` equals `a[1]`.
4. Pointers enable call by reference.

**Worked example.** `int a = 10, *p = &a; *p = 20;` now `a` is 20.

**Common errors**
- Using an uninitialised pointer; confusing `&` with `*`.

> **🧠 Mnemonic — & and ***
> **"Ampersand gets Address, Asterisk gets the value (Star-value)"**
> `&x` — address of x; `*p` — value at address p
> *Why it sticks:* "A" with "Address"; "star" points at the real value.

---

## Unit 2.1 — Web Page Designing using HTML (20 marks)

### 2.1.1 HTML document structure: head and body

**Definition.** **HTML** (HyperText Markup Language) describes the structure of web pages using **tags**. Most tags come in pairs `<tag> ... </tag>`.

**Key facts**
1. Skeleton:
```html
<!DOCTYPE html>
<html>
<head><title>My Page</title></head>
<body> content </body>
</html>
```
2. `<head>`: title, meta; `<body>`: visible content. Tags are not case-sensitive. File extension `.html`.
3. Browsers (Chrome, Firefox) display the page; a text editor (Notepad) writes it.

**Common errors**
- Putting visible content in `<head>`; unclosed tags.

> **🧠 Mnemonic — Skeleton order**
> **"Hello Humans, Have a Big one"**
> `<html>` → `<head>` → `<body>` (title inside head)
> *Why it sticks:* H–H–B in nested order.

### 2.1.2 Text formatting tags

**Key facts**
1. Headings `<h1>` (largest) to `<h6>`; paragraph `<p>`; line break `<br>`; horizontal rule `<hr>`.
2. `<b>` bold, `<i>` italic, `<u>` underline, `<sub>`, `<sup>`, `<strong>`, `<em>`, `<font>` (old), `<center>`.
3. Attributes give extra information: `<p align="center">`.

**Worked example.** `<h1>Welcome</h1> <p>This is <b>bold</b>.</p>`

**Common errors**
- Thinking `<h6>` is the largest; using `<br>` as a closing pair.

### 2.1.3 Lists

**Key facts**
1. **Ordered list** `<ol>` (numbers; `type="a"`, `start`), **unordered** `<ul>` (bullets), items in `<li>`.
2. **Definition list** `<dl>` with `<dt>` (term) and `<dd>` (description).
3. Lists can be nested.

**Worked example.** `<ul><li>Pen</li><li>Book</li></ul>`

**Common errors**
- `<li>` outside a list; mixing `ol` and `ul` closing tags.

> **🧠 Mnemonic — Lists**
> **"OL = Order (numbers), UL = Unordered (bullets), LI = Line Item"**
> `<ol>` numbered; `<ul>` bulleted; `<li>` each item
> *Why it sticks:* the abbreviation hides its meaning.

### 2.1.4 Images

**Key facts**
1. `<img src="photo.jpg" alt="description" width="200" height="100">` — `<img>` is an empty (self-closing) tag.
2. `src` is the file path/URL; `alt` is shown if the image fails to load and helps accessibility.
3. Formats: JPG, PNG, GIF.

**Common errors**
- Wrong path or file extension; missing `alt`.

### 2.1.5 Tables

**Key facts**
1. `<table>` with `<tr>` (row), `<th>` (header cell, bold and centred), `<td>` (data cell).
2. Attributes: `border`, `cellpadding`, `cellspacing`, `colspan` (merge columns), `rowspan` (merge rows), `bgcolor`.
3. `<caption>` gives a title.

**Worked example.**
```html
<table border="1">
<tr><th>Name</th><th>Marks</th></tr>
<tr><td>Ibomcha</td><td>85</td></tr>
</table>
```

**Common errors**
- Using `<td>` outside a `<tr>`; confusing `colspan` with `rowspan`.

> **🧠 Mnemonic — Table tags**
> **"TR = row, TD = data, TH = header"**
> `<tr>` table row; `<td>` table data; `<th>` table header
> *Why it sticks:* the second letter says what the cell is.

---

## Unit 2.2 — Hyperlink and Form (10 marks)

### 2.2.1 Anchor tags, internal and external links

**Definition.** A **hyperlink** connects one page to another or to a spot in a page, using `<a href="...">text</a>`.

**Key facts**
1. External link: `<a href="https://www.example.com">Visit</a>`; internal (same site): `<a href="page2.html">Next</a>`.
2. `target="_blank"` opens in a new tab.
3. **Bookmark (in-page link):** `<a name="top">` / `<a id="top">` and `<a href="#top">Go to top</a>`.
4. Email link: `href="mailto:abc@example.com"`.
5. Images can be links by placing `<img>` inside `<a>`.

**Common errors**
- Missing quotes or `href`; relative path to the wrong folder.

### 2.2.2 Form elements, input types and submission

**Definition.** A **form** collects user input and sends it to a server: `<form action="submit.php" method="post"> ... </form>`.

**Key facts**
1. `<input type="text | password | radio | checkbox | submit | reset | email | number">`, `name` and `value` attributes.
2. `<textarea rows="4" cols="30">` (multi-line), `<select><option>` (drop-down), `<label>`, `<button>`.
3. Radio buttons share one `name` so only one can be chosen; checkboxes allow many.
4. `method="get"` sends data in the URL; `method="post"` sends it in the body (use for passwords). The **submit** button sends; **reset** clears.

**Worked example.**
```html
<form action="login.php" method="post">
Name: <input type="text" name="n"><br>
Gender: <input type="radio" name="g" value="M">M <input type="radio" name="g" value="F">F<br>
<input type="submit" value="Send">
</form>
```

**Common errors**
- Different `name` for each radio button (so many can be chosen); using `get` for passwords.

> **🧠 Mnemonic — Form controls**
> **"Text types, Radio picks One, Check picks Many"**
> text — single line; radio — one choice; checkbox — multiple choices
> *Why it sticks:* old car radios let you hold one station; a checklist can be ticked many times.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Flowchart symbols | "Oval Opens, Parallelogram Passes, Rectangle Reckons, Diamond Decides" | Oval — start/end; Parallelogram — input/output; Rectangle — process; Diamond — decision |
| 2 | Problem-solving cycle | "U-P-C-T-D" | Understand, Plan, Code, Test, Document |
| 3 | Equality vs assignment | "One equals sets, two equals asks" | `=` assigns a value; `==` compares values |
| 4 | Entry vs exit loops | "For and While check at the Front door; Do-While checks at the Back" | for, while — entry-controlled; do-while — exit-controlled (runs at least once) |
| 5 | Binary search needs order | "Binary Breaks without Being Sorted" | Binary search works only on sorted data |
| 6 | String functions | "Len Counts, Cpy Copies, Cat Chains, Cmp Compares" | strlen — length; strcpy — copy; strcat — concatenate; strcmp — compare |
| 7 | Recursion needs a base | "B-R: Base case, then Recurse" | Always write the stopping case first, then the self-call that moves toward it |
| 8 | Structure vs union | "Struct Stores all, Union Uses one" | Structure — each member has its own space; Union — members share a single space |
| 9 | & and * | "Ampersand gets Address, Asterisk gets the value (Star-value)" | `&x` — address of x; `*p` — value at address p |
| 10 | Skeleton order | "Hello Humans, Have a Big one" | `<html>` → `<head>` → `<body>` (title inside head) |
| 11 | Lists | "OL = Order (numbers), UL = Unordered (bullets), LI = Line Item" | `<ol>` numbered; `<ul>` bulleted; `<li>` each item |
| 12 | Table tags | "TR = row, TD = data, TH = header" | `<tr>` table row; `<td>` table data; `<th>` table header |
| 13 | Form controls | "Text types, Radio picks One, Check picks Many" | text — single line; radio — one choice; checkbox — multiple choices |

---

## Sources

- Parent syllabus: `../MN_Class-10.md` (§3.6)
- Board of Secondary Education, Manipur (BSEM): https://bsem.nic.in/
- Standard C (ISO C) and HTML references at school level; the BSEM textbook text itself was not retrieved.

> The mnemonics were composed for these notes.

**Last written:** 8 October 2026
