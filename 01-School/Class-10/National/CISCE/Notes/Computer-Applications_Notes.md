---
notes_for: school|CISCE|Class-10
board: CISCE
level: Class 10 (ICSE)
subject: Computer Applications
textbook: Standard ICSE Computer Applications (Java/BlueJ) course books; no single Council text confirmed
session: 2026-27
units_covered: 9
mnemonic_count: 15
last_written: 2026-10-07
---

# CISCE Class 10 — Computer Applications: Complete Study Notes

*Based on the syllabus in `../CISCE_Class-10.md`, section 3.7 · Group III subject: Theory 2 hours, 50 marks; internal assessment 50 marks (laboratory file and viva).*

## How to use these notes

Every unit and every listed sub-point of the parent syllabus has its own heading, in syllabus order. Each gives a definition, key facts, a compilable Java example with its traced output, common errors (compile-time vs runtime) and, where there is a list or sequence, a mnemonic marked 🧠. All mnemonics are collected in the Master List at the end. All code is Java as used in BlueJ.

> ⚠️ Unverified — The parent file names no Council textbook and gives only a topic table. The notes follow the standard ICSE Java course content for those topics; exact paper patterns and the choice of library methods examined should be checked against the current Council specimen paper.

**Error types, once and for all.** A **compile-time (syntax) error** is caught by `javac` before the program runs (missing semicolon, undeclared variable, type mismatch). A **runtime error** occurs while running (division by zero for ints, array index out of range). A **logical error** compiles and runs but gives wrong output.

---

## Unit 1 — Revision of Class 9

### 1.1 Class as an object factory

**Definition.** A **class** is a blueprint; an **object** is a real instance created from it using `new`. One class can produce many objects, each with its own copy of the instance variables — hence "object factory".

```java
class Pen {
    String colour;
    void show() { System.out.println(colour + " pen"); }
    public static void main(String[] a) {
        Pen p1 = new Pen(); p1.colour = "Blue";
        Pen p2 = new Pen(); p2.colour = "Red";
        p1.show(); p2.show();
    }
}
```
**Output:** `Blue pen` then `Red pen`.

**Common errors.** Forgetting `new` (the variable then holds `null`; using it throws a runtime `NullPointerException`).

### 1.2 Primitive types

**Definition.** **Primitive data types** are built-in, store plain values, and are not objects. Java has eight.

| Type | Size | Use |
|---|---|---|
| byte | 8 bit | tiny integer |
| short | 16 bit | small integer |
| int | 32 bit | whole numbers |
| long | 64 bit | big whole numbers (`L` suffix) |
| float | 32 bit | decimals (`f` suffix) |
| double | 64 bit | decimals (default) |
| char | 16 bit | one Unicode character, single quotes |
| boolean | — | `true` / `false` |

**Common errors.** `float f = 3.5;` is a compile-time error (3.5 is double; write `3.5f`). `int x = 10000000000;` also fails (integer too large; use `long` with `L`). `String` is a class, not a primitive.

> **🧠 Mnemonic — the 8 primitive types**
> **"Big Sisters In Large Families Don't Cry Bitterly"**
> B — byte; S — short; I — int; L — long; F — float; D — double; C — char; B — boolean
> *Why it sticks:* the order runs roughly from smallest integer to the non-numeric ones.

### 1.3 Operators

**Definition.** **Operators** act on operands. Classes: arithmetic (`+ - * / %`), relational (`< > <= >= == !=`), logical (`&& || !`), assignment (`= += -=`), increment/decrement (`++ --`), conditional/ternary (`?:`).

**Key facts.** `/` on two ints gives integer division (7/2 = 3); `%` gives the remainder (7%2 = 1). `x++` uses then increments; `++x` increments then uses.

**Worked example.** `int a = 5; int b = a++ + ++a;` → a++ gives 5 (a becomes 6); ++a makes a 7 and gives 7; b = 5 + 7 = **12**, a = 7.

**Precedence (high to low):** `() ` → `++ -- !` → `* / %` → `+ -` → relational → `== !=` → `&&` → `||` → `?:` → assignment.

**Common errors.** Using `=` instead of `==` in a condition (compile-time error for ints in `if`); `5/2` expected as 2.5.

### 1.4 Conditionals

**Definition.** **Conditional statements** choose between paths: `if`, `if-else`, `if-else-if` ladder, and `switch`.

```java
int m = 72;
if (m >= 90) System.out.println("A");
else if (m >= 60) System.out.println("B");
else System.out.println("C");
```
**Trace:** 72>=90 false; 72>=60 true → prints `B`.

`switch` works on `int`, `char`, `String` (and enums); each `case` needs `break`, otherwise execution **falls through** to the next case. `default` handles unmatched values.

**Common errors.** Missing `break`; semicolon right after `if (...)` makes the body empty (a logical error).

### 1.5 Loops

**Definition.** A **loop** repeats a block. `for` (counted, entry-controlled), `while` (entry-controlled), `do-while` (exit-controlled: body runs at least once).

```java
int s = 0;
for (int i = 1; i <= 4; i++) s += i;
System.out.println(s);
```
**Trace:** i=1→s=1; i=2→3; i=3→6; i=4→10; i=5 stops. Output `10`.

**Common errors.** An infinite loop (condition never false, e.g. forgetting `i++`) — a runtime/logical problem, not a compile error. Off-by-one with `<` vs `<=`.

> **🧠 Mnemonic — loop types and control**
> **"FEW"**: **F**or and **W**hile check **E**ntry first; **D**o-while checks at the **E**xit (so it runs at least once).
> *Why it sticks:* few checks happen at the door, only one at the exit.

---

## Unit 2 — Class as the Basis of Computation

### 2.1 Class definition

**Definition.** A **class** is a user-defined data type that bundles **data (member variables)** and **behaviour (methods)**.

**General form**
```java
class ClassName {
    // member variables
    // constructors
    // methods
}
```
Class names conventionally start with a capital; the file name must match a `public` class.

### 2.2 Objects

**Definition.** An **object** is an instance of a class created with `new`; it occupies memory and has **state, behaviour and identity**. `Account a = new Account();` — `a` is a **reference** to the object on the heap.

**Key facts.** Two references can point to one object (`b = a;`), so a change through one is seen through the other.

### 2.3 Member variables

**Definition.** **Member variables** are variables declared inside a class but outside every method. **Instance variables** exist per object; **class (static) variables** are shared by all objects. They get default values: 0 for numbers, `false` for boolean, `'\u0000'` for char, `null` for objects. Local variables do **not** get defaults.

### 2.4 Methods

**Definition.** A **method** is a named block of code that performs a task and may return a value. Methods access member variables directly.

```java
class Rect {
    int l, b;
    int area() { return l * b; }
    public static void main(String[] x) {
        Rect r = new Rect(); r.l = 4; r.b = 3;
        System.out.println(r.area());
    }
}
```
**Output:** `12`.

### 2.5 Constructors (default and parameterised)

**Definition.** A **constructor** is a special member with the **same name as the class and no return type**, run automatically when an object is created, to initialise it. If you write none, the compiler supplies a **default constructor** with no arguments.

```java
class Box {
    int w;
    Box() { w = 1; }          // default (no-argument)
    Box(int x) { w = x; }     // parameterised
    public static void main(String[] a) {
        System.out.println(new Box().w + " " + new Box(9).w);
    }
}
```
**Output:** `1 9`.

**Common errors.** Writing a return type (e.g. `void Box()`) turns it into an ordinary method — no compile error but it is never run on `new`. Once you write a parameterised constructor, the compiler no longer supplies the default; `new Box()` then is a compile-time error unless you define it.

### 2.6 this

**Definition.** `this` is a reference to the **current object**. It is used to separate an instance variable from a parameter with the same name, and to call another constructor of the same class as `this(...)` (which must be the first statement).

```java
class P {
    int n;
    P(int n) { this.n = n; }
    public static void main(String[] a) { System.out.println(new P(7).n); }
}
```
**Trace:** `this.n` is the field, `n` the parameter → field set to 7. Output `7`. Without `this`, `n = n;` assigns the parameter to itself and the field stays 0.

### 2.7 Access specifiers

**Definition.** **Access specifiers** control where a member can be used: `private` (inside the class only), default/no keyword (same package), `protected` (package and subclasses), `public` (everywhere).

**Common errors.** Accessing a `private` member from another class is a compile-time error.

> **🧠 Mnemonic — access specifiers, narrowest to widest**
> **"Private Dogs Protect Premises"**
> Private → Default (package) → Protected → Public
> *Why it sticks:* from the locked kennel outwards to the open street.

### 2.8 Static members

**Definition.** A **static** member belongs to the **class**, not to any object; one copy is shared. A static method can be called as `ClassName.method()` and can directly use only other static members (no `this`).

```java
class Counter {
    static int count = 0;
    Counter() { count++; }
    public static void main(String[] a) {
        new Counter(); new Counter(); new Counter();
        System.out.println(Counter.count);
    }
}
```
**Output:** `3` (one shared variable, incremented by each construction).

**Common errors.** Calling a non-static method from `main` without an object is a compile-time error ("non-static method cannot be referenced from a static context").

---

## Unit 3 — User-defined Methods

### 3.1 Method signature

**Definition.** A **method prototype/signature** consists of the method **name and its parameter list** (types and order). In ICSE answers the prototype is often written with the return type and access: `public int add(int a, int b)`.

**Key facts.** Parts of a method: access specifier, return type, name, parameters (**formal** in the definition, **actual** in the call), body. The return type is *not* part of the signature for overloading purposes.

### 3.2 Return types

**Definition.** The **return type** is the type of value a method sends back; `void` means nothing is returned. `return` ends the method.

```java
static int sq(int n) { return n * n; }
static void hi() { System.out.println("Hi"); }
```
`int r = sq(5);` stores 25; `int r = hi();` is a compile-time error (void has no value).

**Common errors.** Missing `return` in a non-void method (compile-time: "missing return statement"); returning a value from a `void` method; unreachable code after `return`.

### 3.3 Pure and impure methods

**Definition.** A **pure (accessor) method** returns a value and does **not change** the object's state. An **impure (mutator) method** **changes** the state of the object (its instance variables) — it may or may not return a value.

```java
class Acc {
    int bal = 100;
    int get() { return bal; }          // pure
    void deposit(int x) { bal += x; }  // impure
    public static void main(String[] a) {
        Acc k = new Acc(); k.deposit(50);
        System.out.println(k.get());
    }
}
```
**Output:** `150`.

> **🧠 Mnemonic — pure vs impure**
> **"Pure = Peek, Impure = Interfere"**
> Pure method only peeks at data; impure method interferes (changes) it.
> *Why it sticks:* same initial letters, same meaning.

### 3.4 Call by value

**Definition.** In **call by value**, the **value of the actual argument is copied** into the formal parameter; changing the parameter does not affect the caller's variable. For a primitive, this copy is the value; for an object, the copy is the *reference*, so the object itself can be changed through it (but reassigning the parameter does not alter the caller's reference).

```java
class CV {
    static void change(int x) { x = 99; }
    public static void main(String[] a) {
        int n = 5; change(n);
        System.out.println(n);
    }
}
```
**Output:** `5` — only the copy became 99.

**Common errors.** Expecting a primitive to change in the caller. (ICSE treats primitive arguments as the call-by-value case; a changed array element seen by the caller shows objects share the reference.)

### 3.5 Method overloading

**Definition.** **Method overloading** is having several methods with the **same name but different parameter lists** (number, type or order) in one class — a form of compile-time **polymorphism**.

```java
class Ov {
    static int area(int s) { return s * s; }
    static int area(int l, int b) { return l * b; }
    static double area(double r) { return 3.14 * r * r; }
    public static void main(String[] a) {
        System.out.println(area(4) + " " + area(4, 5) + " " + area(1.0));
    }
}
```
**Trace:** `area(4)`→int version 16; `area(4,5)`→20; `area(1.0)`→double version 3.14. **Output:** `16 20 3.14`.

**Common errors.** Changing only the return type does not overload (compile-time "already defined").

---

## Unit 4 — Constructors

### 4.1 Default constructor

**Definition.** A constructor with **no parameters**. If the class has no constructor at all, the compiler generates one that sets variables to their default values. A user-written no-argument constructor is also called a default constructor in ICSE texts.

### 4.2 Parameterised constructor

**Definition.** A constructor that **takes parameters** to initialise the object with caller-supplied values.

```java
class Stu {
    String name; int roll;
    Stu(String n, int r) { name = n; roll = r; }
    void show() { System.out.println(roll + " " + name); }
    public static void main(String[] a) { new Stu("Asha", 12).show(); }
}
```
**Output:** `12 Asha`.

### 4.3 Overloaded constructors

**Definition.** A class may have **several constructors with different parameter lists**; the one matching the `new` call runs. `this(...)` lets one constructor reuse another.

```java
class Pt {
    int x, y;
    Pt() { this(0, 0); }
    Pt(int x, int y) { this.x = x; this.y = y; }
    public static void main(String[] a) {
        Pt p = new Pt();
        System.out.println(p.x + "," + p.y);
    }
}
```
**Trace:** `new Pt()` → no-arg runs → `this(0,0)` → two-arg sets x=0,y=0. **Output:** `0,0`.

### 4.4 Constructor vs method

| Constructor | Method |
|---|---|
| Same name as class | Any valid name |
| No return type (not even `void`) | Must have a return type |
| Called automatically by `new` | Called explicitly |
| Initialises an object | Performs an action / computation |
| Supplied by compiler if absent | Never supplied |

> **🧠 Mnemonic — constructor rules**
> **"NAN"**: **N**ame same as class, **A**utomatic call, **N**o return type.
> *Why it sticks:* a constructor is like a "nan" (grandmother) who welcomes every new arrival automatically.

---

## Unit 5 — Library Classes

### 5.1 Wrapper classes

**Definition.** A **wrapper class** wraps a primitive value inside an object, in package `java.lang`. Needed because collections and many methods work with objects.

| Primitive | Wrapper | Parse method |
|---|---|---|
| byte | Byte | `Byte.parseByte()` |
| short | Short | `Short.parseShort()` |
| int | Integer | `Integer.parseInt()` |
| long | Long | `Long.parseLong()` |
| float | Float | `Float.parseFloat()` |
| double | Double | `Double.parseDouble()` |
| char | Character | — |
| boolean | Boolean | `Boolean.parseBoolean()` |

Useful: `Integer.MAX_VALUE`, `Integer.toString(n)`, `String.valueOf(n)`, `Integer.parseInt("25")` → 25.

**Common errors.** `Integer.parseInt("abc")` or `"12.5"` throws `NumberFormatException` at **runtime**.

> **🧠 Mnemonic — wrapper names that are not just capitalised**
> **"I C"**: **I**nt → **I**nteger and **C**har → **C**haracter (the only two with changed spelling); the rest just take a capital letter.
> *Why it sticks:* "I see" the two exceptions.

### 5.2 Autoboxing and unboxing

**Definition.** **Autoboxing** is the automatic conversion of a primitive to its wrapper object; **unboxing** is the reverse. (Since Java 5.)

```java
Integer a = 10;      // autoboxing
int b = a;           // unboxing
System.out.println(a + b);
```
**Output:** `20`. Unboxing a `null` wrapper throws a runtime `NullPointerException`.

### 5.3 Math class methods

**Definition.** `java.lang.Math` provides static mathematical methods; call as `Math.method(...)`.

| Method | Result |
|---|---|
| `Math.pow(a,b)` | a to the power b (double) |
| `Math.sqrt(x)` | square root (double) |
| `Math.cbrt(x)` | cube root |
| `Math.abs(x)` | absolute value (type follows argument) |
| `Math.max(a,b)` / `min` | larger / smaller |
| `Math.ceil(x)` | smallest whole number >= x (double) |
| `Math.floor(x)` | largest whole number <= x (double) |
| `Math.round(x)` | nearest integer (`long` for double, `int` for float) |
| `Math.random()` | double in [0.0, 1.0) |

**Worked example.** `Math.ceil(-4.5)` = -4.0; `Math.floor(-4.5)` = -5.0; `Math.round(-4.5)` = -4; `Math.round(4.5)` = 5; `Math.pow(2,5)` = 32.0.

**Common errors.** `int r = Math.pow(2,3);` is a compile-time error (double to int needs a cast). Assuming `ceil`/`floor` return int.

> **🧠 Mnemonic — ceil vs floor**
> **"Ceiling is up, Floor is down"**
> `ceil` → next whole number upward; `floor` → next whole number downward.
> *Why it sticks:* a ceiling is above you, a floor below.

### 5.4 Character class methods

**Definition.** `java.lang.Character` has static methods to test and convert a `char`.

| Method | Returns |
|---|---|
| `isLetter(c)` | true if alphabet |
| `isDigit(c)` | true if 0–9 |
| `isLetterOrDigit(c)` | letter or digit |
| `isUpperCase(c)` / `isLowerCase(c)` | case test |
| `isWhitespace(c)` | space, tab, newline |
| `toUpperCase(c)` / `toLowerCase(c)` | converted `char` |

```java
char c = 'g';
System.out.println(Character.toUpperCase(c) + " " + Character.isDigit(c));
```
**Output:** `G false`. Remember that `char` arithmetic uses the ASCII/Unicode value: `(int)'A'` = 65, `'a'` = 97, `'0'` = 48.

---

## Unit 6 — Encapsulation

### 6.1 Access modifiers

**Definition.** Access modifiers (specifiers) `private`, default, `protected`, `public` decide visibility. For encapsulation, make **data `private`** and the **methods that expose it `public`**.

| Modifier | Same class | Same package | Subclass elsewhere | Anywhere |
|---|---|---|---|---|
| private | yes | no | no | no |
| default | yes | yes | no | no |
| protected | yes | yes | yes | no |
| public | yes | yes | yes | yes |

### 6.2 Scope of variables (local, instance, class)

**Definition.** **Scope** is the region where a variable is usable; **lifetime** is how long it exists.

| Kind | Declared | Scope / lifetime | Default value |
|---|---|---|---|
| Local | inside a method/block | that block only; until it ends | none (must assign) |
| Instance | in class, no `static` | the object; as long as object lives | yes |
| Class | in class with `static` | whole class; shared by all | yes |

```java
class Sc {
    int inst = 1; static int cls = 2;
    public static void main(String[] a) {
        int loc = 3;
        { int inner = 4; }
        // System.out.println(inner);  // compile-time error: out of scope
        System.out.println(cls + loc);
    }
}
```
**Output:** `5`. A local variable used before assignment is a compile-time error.

> **🧠 Mnemonic — three variable kinds**
> **"LIC"**: **L**ocal, **I**nstance, **C**lass — from narrowest scope to widest.
> *Why it sticks:* like the insurance firm, LIC covers you more widely each step.

### 6.3 Data hiding

**Definition.** **Data hiding** is keeping the data `private` so outside code cannot touch it directly; access is allowed only through public methods (getters/setters) that can validate input.

```java
class Bank {
    private int bal;
    public void set(int b) { if (b >= 0) bal = b; }
    public int get() { return bal; }
    public static void main(String[] a) {
        Bank k = new Bank(); k.set(-5); k.set(40);
        System.out.println(k.get());
    }
}
```
**Trace:** `set(-5)` rejected; `set(40)` accepted. Output `40`. From another class, `k.bal` is a compile-time error.

---

## Unit 7 — Arrays

### 7.1 Single- and double-dimensional arrays

**Definition.** An **array** is a fixed-size collection of elements of the **same type** stored in contiguous memory, accessed by a zero-based **index**. A **single-dimensional (1-D)** array is a list; a **double-dimensional (2-D)** array is a table of rows and columns (an array of arrays). `length` is a **field** (no brackets): `a.length`; for 2-D, `m.length` = rows, `m[0].length` = columns.

**Key facts.** Valid indices run 0 to length-1. Arrays are objects; size is fixed once created.

### 7.2 Declaration

```java
int a[] = new int[5];        // or int[] a = new int[5];
int m[][] = new int[3][4];   // 3 rows, 4 columns
```
Declaration alone (`int a[];`) creates only a reference; `new` allocates memory. Elements get default values (0, `false`, `null`).

### 7.3 Initialisation

```java
int a[] = {5, 2, 9};                       // size 3 inferred
int m[][] = { {1,2,3}, {4,5,6} };          // 2 x 3
a[1] = 20;                                 // element assignment
```
**Common errors.** `int a[3];` is a compile-time error (no size in the declaration). Accessing `a[3]` on a size-3 array compiles but throws `ArrayIndexOutOfBoundsException` at **runtime**.

### 7.4 Traversal

**Definition.** **Traversal** is visiting every element, usually with a `for` loop.

```java
int m[][] = { {1,2,3}, {4,5,6} };
int sum = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) sum += m[i][j];
}
System.out.println(sum);
```
**Trace:** row 0 adds 6; row 1 adds 15; total **21**. Printing a matrix: print each row's elements with a space, then `System.out.println()` after the inner loop.

> **🧠 Mnemonic — 2-D array order**
> **"Rows Run Right, Columns Climb Close"** — `m[row][col]`: first index = **R**ow, second = **C**olumn.
> *Why it sticks:* the first subscript is the row, as in "Rows first".

### 7.5 Linear and binary search

**Linear search.** Compare the key with each element in turn until found or the end is reached. Works on unsorted data; up to n comparisons.

**Binary search.** Works only on **sorted** data. Compare the key with the middle element; discard the half that cannot contain it; repeat. At most about log2(n) comparisons.

```java
class Bs {
    public static void main(String[] x) {
        int a[] = {3, 8, 15, 21, 40}, key = 21;
        int lo = 0, hi = a.length - 1, pos = -1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] == key) { pos = mid; break; }
            else if (key < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        }
        System.out.println(pos);
    }
}
```
**Trace (key 21):** lo=0,hi=4 → mid=2 (15) <21 → lo=3; mid=(3+4)/2=3 (21) → found. **Output:** `3`. For linear search, replace the loop with `for(i=0;i<a.length;i++) if(a[i]==key){pos=i;break;}`.

**Common errors.** Applying binary search to unsorted data (silently wrong); a descending array needs reversed comparisons; `lo < hi` instead of `lo <= hi` misses the last element.

> **🧠 Mnemonic — binary search steps**
> **"MCD"**: **M**iddle → **C**ompare → **D**iscard half.
> *Why it sticks:* three beats repeated until found.

### 7.6 Selection and bubble sort

**Selection sort.** In each pass find the **smallest** element of the unsorted part and swap it into the next position.

**Bubble sort.** Repeatedly compare **adjacent** pairs and swap if out of order, so the largest "bubbles" to the end each pass.

```java
class Sorts {
    public static void main(String[] x) {
        int a[] = {5, 1, 4, 2}, n = a.length;
        for (int i = 0; i < n - 1; i++)           // bubble sort
            for (int j = 0; j < n - 1 - i; j++)
                if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
        for (int v : a) System.out.print(v + " ");
    }
}
```
**Trace:** pass 1: 1 4 2 5 (5 reached the end); pass 2: 1 2 4 5; pass 3: no change. **Output:** `1 2 4 5 `.

Selection sort core:
```java
for (int i = 0; i < n - 1; i++) {
    int min = i;
    for (int j = i + 1; j < n; j++) if (a[j] < a[min]) min = j;
    int t = a[i]; a[i] = a[min]; a[min] = t;
}
```
On {5,1,4,2}: pass 1 swaps 5 and 1 → 1 5 4 2; pass 2 swaps 5 and 2 → 1 2 4 5; pass 3 no change.

**Common errors.** Swapping without a temporary (`a[j]=a[j+1]; a[j+1]=a[j];` loses a value); inner bound `n-i` instead of `n-1-i` causes an index-out-of-bounds runtime error.

> **🧠 Mnemonic — which sort does what**
> **"Selection Seeks, Bubble Bumps"**
> Selection sort **seeks** the minimum then swaps once per pass; bubble sort **bumps** neighbours repeatedly.
> *Why it sticks:* the initial letters match the action.

---

## Unit 8 — String Handling

A `String` is an **immutable** object of `java.lang`: methods return new strings and never alter the original. Index starts at 0. Strings are created by `String s = "Hello";` or `new String("Hello")`. Concatenation uses `+`.

### 8.1 length

`int length()` returns the number of characters (spaces count). `"Java Fun".length()` → **8**. For arrays `length` has no brackets; for strings it is a method `length()` — mixing them is a compile-time error.

### 8.2 charAt

`char charAt(int i)` returns the character at index `i`; the last character is `s.charAt(s.length()-1)`. `"Hello".charAt(1)` → `'e'`. An index outside 0..length-1 throws `StringIndexOutOfBoundsException` at runtime.

### 8.3 substring

`substring(int b)` gives from index `b` to the end; `substring(int b, int e)` gives from `b` to **e-1**. With `s = "COMPUTER"`: `s.substring(3)` → `"PUTER"`; `s.substring(2,5)` → `"MPU"`. Runtime error if `b > e` or an index is out of range.

### 8.4 indexOf

`int indexOf(char/String)` returns the **first** position, or **-1** if absent; `indexOf(ch, from)` starts at `from`; `lastIndexOf` searches from the end. `"banana".indexOf('a')` → 1; `"banana".lastIndexOf('a')` → 5; `"banana".indexOf('z')` → -1.

### 8.5 equals

`boolean equals(String)` compares **contents** (case-sensitive); `equalsIgnoreCase` ignores case. `==` compares **references**, not text.
```java
String a = "Java", b = new String("Java");
System.out.println((a == b) + " " + a.equals(b) + " " + a.equalsIgnoreCase("JAVA"));
```
**Output:** `false true true`.

### 8.6 compareTo

`int compareTo(String)` compares lexicographically (by Unicode values). Result: **0** if equal; **negative** if the invoking string comes first; **positive** if it comes later. If strings differ at some index, the result is the **difference of those characters**; otherwise it is the **difference of lengths**. `"apple".compareTo("apricot")` → 'p'-'r' = **-2**; `"abc".compareTo("abcde")` → 3-5 = **-2**; `"b".compareTo("a")` → **1**.

### 8.7 toUpperCase

`toUpperCase()` / `toLowerCase()` return a converted new string. `String t = s.toUpperCase();` — merely calling `s.toUpperCase();` and ignoring the result leaves `s` unchanged (a common logical error).

### 8.8 trim

`trim()` removes leading and trailing whitespace (not spaces inside). `"  hi there  ".trim()` → `"hi there"`.

### 8.9 replace

`replace(char old, char new)` (also accepts strings) replaces **all** occurrences. `"banana".replace('a','o')` → `"bonono"`. The original remains `"banana"`.

### 8.10 concat

`concat(String)` joins the argument to the end, like `+`. `"Good".concat(" day")` → `"Good day"`. Unlike `+`, the argument must be a `String` (`concat(5)` is a compile-time error).

> **🧠 Mnemonic — ten String methods**
> **"Little Cats Sit In Every Corner Under Three Red Chairs"**
> L — length; C — charAt; S — substring; I — indexOf; E — equals; C — compareTo; U — toUpperCase; T — trim; R — replace; C — concat
> *Why it sticks:* a small picture of cats sitting about a room.

> **🧠 Mnemonic — substring end index**
> **"End is Exclusive"** — `substring(b, e)` stops *before* `e`; length of the piece = e − b.
> *Why it sticks:* "Ends Exclude".

### 8.11 String manipulation programs

**Typical tasks:** count vowels, reverse a string, palindrome check, count words, frequency of a character, toggle case. Pattern: loop `i` from 0 to `length()-1`, use `charAt(i)`, build results with `+`.

```java
class Rev {
    public static void main(String[] x) {
        String s = "madam", r = "";
        for (int i = s.length() - 1; i >= 0; i--) r = r + s.charAt(i);
        System.out.println(r + " " + s.equals(r));
    }
}
```
**Trace:** r builds m, ma, mad, mada, madam. **Output:** `madam true` (a palindrome). Word count: `int w=0; for(...) if(s.charAt(i)==' ') w++; w+1` (for single-spaced text).

**Common errors.** Using `==` to compare strings; `i <= s.length()` runs one past the end (runtime exception); forgetting that strings are immutable.

---

## Unit 9 — Input/Output

### 9.1 Scanner class

**Definition.** `java.util.Scanner` reads typed input from the keyboard (`System.in`). Import it with `import java.util.*;` (or `java.util.Scanner`).

| Method | Reads |
|---|---|
| `nextInt()` | int |
| `nextDouble()` | double |
| `nextLine()` | a whole line |
| `next()` | one word (up to a space) |
| `next().charAt(0)` | a char |
| `nextBoolean()` | boolean |

```java
import java.util.*;
class In {
    public static void main(String[] a) {
        Scanner sc = new Scanner(System.in);
        System.out.print("n: ");
        int n = sc.nextInt();
        System.out.println(n * 2);
    }
}
```
**Trace:** user types `21` → prints `42`.

**Common errors.** Typing text for `nextInt()` throws `InputMismatchException` (runtime). **Buffer trap:** after `nextInt()` the newline stays, so a following `nextLine()` returns an empty string; add an extra `sc.nextLine();` first. Forgetting the import is a compile-time error.

> **🧠 Mnemonic — Scanner method names**
> **"Next + Type"**: nextInt, nextDouble, nextBoolean, nextLine, next.
> *Why it sticks:* every read is "next" followed by what you want.

### 9.2 InputStreamReader/BufferedReader

**Definition.** `BufferedReader` (with `InputStreamReader`, both in `java.io`) reads **text lines** efficiently. Its `readLine()` returns a **String**, so numbers must be converted with `Integer.parseInt()` etc. It can throw `IOException`, a **checked exception**: the method must declare `throws IOException` or catch it, or the code will not compile.

```java
import java.io.*;
class Br {
    public static void main(String[] a) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        System.out.print("Enter: ");
        int n = Integer.parseInt(br.readLine());
        System.out.println(n + 1);
    }
}
```
**Trace:** input `9` → `readLine()` gives `"9"` → parsed 9 → prints `10`.

**Common errors.** Missing `throws IOException` (compile-time); `readLine()` assigned to an `int` (compile-time type mismatch); non-numeric input to `parseInt` (runtime `NumberFormatException`); omitting `import java.io.*;`.

> **🧠 Mnemonic — BufferedReader chain**
> **"Keyboard → ISR → Buffer → String"**: `System.in` → `InputStreamReader` → `BufferedReader` → `readLine()` returns a String.
> *Why it sticks:* a pipe with three joints that always ends in text.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | 8 primitive types (1.2) | Big Sisters In Large Families Don't Cry Bitterly | byte, short, int, long, float, double, char, boolean |
| 2 | Loop checking (1.5) | FEW | For/While check at Entry; Do-while at the Exit |
| 3 | Access specifiers (2.7) | Private Dogs Protect Premises | Private, Default, Protected, Public (narrow to wide) |
| 4 | Pure vs impure (3.3) | Pure = Peek, Impure = Interfere | Pure reads state; impure changes it |
| 5 | Constructor rules (4.4) | NAN | Name = class, Automatic call, No return type |
| 6 | Wrapper name exceptions (5.1) | I C | Int→Integer, Char→Character |
| 7 | ceil / floor (5.3) | Ceiling is up, Floor is down | ceil rounds up, floor rounds down |
| 8 | Variable kinds (6.2) | LIC | Local, Instance, Class |
| 9 | 2-D array indices (7.4) | Rows first | m[row][column] |
| 10 | Binary search steps (7.5) | MCD | Middle, Compare, Discard half |
| 11 | Selection vs bubble (7.6) | Selection Seeks, Bubble Bumps | Selection finds minimum; bubble swaps neighbours |
| 12 | String methods (8.10) | Little Cats Sit In Every Corner Under Three Red Chairs | length, charAt, substring, indexOf, equals, compareTo, toUpperCase, trim, replace, concat |
| 13 | substring end (8.3) | End is Exclusive | substring(b,e) excludes index e |
| 14 | Scanner methods (9.1) | Next + Type | nextInt, nextDouble, nextLine, next... |
| 15 | BufferedReader chain (9.2) | Keyboard → ISR → Buffer → String | System.in → InputStreamReader → BufferedReader → readLine() |

---

## Sources

- Parent syllabus: `../CISCE_Class-10.md`, section 3.7 (Group III representative subject — Computer Applications).
- CISCE ICSE Computer Applications syllabus and specimen papers (Java/BlueJ) — cisce.org; standard ICSE Java course books.
- Oracle Java SE API documentation for `String`, `Math`, `Character`, `Scanner`, `BufferedReader`.

> ⚠️ Unverified — Section-wise mark splits and the exact list of library methods examined were not confirmed against the current Council paper.
