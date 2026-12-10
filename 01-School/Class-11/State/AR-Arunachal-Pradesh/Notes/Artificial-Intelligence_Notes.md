---
notes_for: school|AR|Class-11|Vocational
board: CBSE Skill Education (Arunachal Pradesh)
level: Class 11 (Senior Secondary)
subject: Artificial Intelligence (Code 843)
textbook: CBSE Artificial Intelligence Class 11 curriculum and student handbook
session: 2026-27
mnemonic_count: 5
last_written: 2026-10-10
---

# Arunachal Pradesh Class 11 Vocational — Artificial Intelligence (843): Complete Study Notes
*Based on the syllabus in `../AR_Class-11_Vocational.md` (section 5.1)*

## How to use these notes
Topics follow the content areas named in the syllabus file. Mnemonics are collected at the end.

> ⚠️ Unverified — The official unit numbering and unit-wise weightage for 843 in 2026-27 could not be confirmed. Unit numbers below are for organisation only. Check the official CBSE 843 curriculum PDF for marks and sequence.

---

## Unit 1 — Introduction to Artificial Intelligence

### 1.1 What AI is and is not
**Definition.** **Artificial Intelligence** is the ability of a machine to perform tasks that normally need human intelligence, such as learning, reasoning, perception and decision making.
**Key facts**
1. AI is a broad field; **Machine Learning (ML)** is a subset in which machines learn patterns from data; **Deep Learning (DL)** is a subset of ML using multi-layer neural networks.
2. Not every automated program is AI: a fixed rule-based calculator does not learn.
**Common errors.** Using AI, ML and DL as exact synonyms; they are nested (AI contains ML contains DL).

### 1.2 The AI ecosystem and domains of AI
**Key facts.** Three commonly taught domains:
1. **Data** (statistical data): systems that find patterns in numbers and records.
2. **Computer Vision**: machines interpreting images and video.
3. **Natural Language Processing (NLP)**: machines understanding and generating human language.

> **🧠 Mnemonic — Three domains of AI**
> **D-C-N**
> D — Data
> C — Computer Vision
> N — Natural Language Processing
> *Why it sticks:* numbers, eyes, words — the three kinds of input an AI sees.

### 1.3 Applications and AI in daily life
**Key facts.** Examples: recommendation on streaming apps (data), face unlock and medical image analysis (vision), voice assistants and translation (NLP), navigation apps, spam filters, crop disease detection.
**Common errors.** Naming a product without saying which domain it uses.

### 1.4 AI ethics and bias
**Key facts**
1. **Bias** arises when training data is unrepresentative or reflects prejudice, producing unfair outputs.
2. Ethical concerns: privacy, fairness, transparency, accountability, job impact, misuse (deepfakes).
3. Remedies: diverse data, testing across groups, human oversight, clear consent.
**Example.** A face recognition system trained mostly on one skin tone performs poorly on others.

---

## Unit 2 — The AI Project Cycle

### 2.1 Problem scoping (4Ws)
**Definition.** **Problem scoping** is clearly defining the problem to be solved.
**Key facts.** The **4Ws Problem Canvas** asks Who (stakeholders), What (nature of problem), Where (context) and Why (benefit of solving). The outcome is a problem statement.

> **🧠 Mnemonic — 4Ws canvas**
> **WWWW**
> W — Who is affected
> W — What is the problem
> W — Where does it occur
> W — Why solve it
> *Why it sticks:* the same four questions a reporter asks about a story.

**Common errors.** Stating a solution in the problem statement.

### 2.2 Data acquisition
**Key facts.** Collect relevant data from surveys, sensors, web scraping, observation, existing datasets. Data must be reliable and relevant. Training data teaches the model; testing data checks it.

### 2.3 Data exploration
**Key facts.** Understand patterns and trends before modelling, using charts (bar, line, scatter, histogram). Clean errors, missing values and duplicates.

### 2.4 Modelling
**Key facts**
1. **Rule-based** approach: developer defines rules.
2. **Learning-based** approach: the machine learns from data.
3. Learning types: **supervised** (labelled data: classification, regression), **unsupervised** (unlabelled: clustering, finding groups), **reinforcement** (learning by reward and penalty).
**Example.** Predicting house price from area is supervised regression; grouping customers by buying habits is unsupervised clustering.

> **🧠 Mnemonic — Stages of the AI project cycle**
> **PADME**
> P — Problem scoping
> A — Acquisition of data
> D — Data exploration
> M — Modelling
> E — Evaluation
> *Why it sticks:* PADME is an invented acronym matching the order; the stages themselves are standard.

### 2.5 Evaluation
**Key facts.** Test the model on unseen data. For classification, a **confusion matrix** records true positives, true negatives, false positives and false negatives.
**Rules.** Accuracy = (TP + TN) / (TP + TN + FP + FN). Precision = TP / (TP + FP). Recall = TP / (TP + FN).
**Worked example.** TP = 40, TN = 45, FP = 5, FN = 10. Total = 100. Accuracy = 85/100 = 85%. Precision = 40/45 ≈ 0.89. Recall = 40/50 = 0.80.
**Common errors.** Mixing FP and FN in the formulas; judging only by accuracy on imbalanced data.

---

## Unit 3 — Advanced Python

### 3.1 Python fundamentals recap
**Key facts.** Variables, data types (int, float, str, bool, list, tuple, dict), operators, `if/elif/else`, `for` and `while` loops, indentation defines blocks.
**Example.** `for i in range(1, 4): print(i)` prints 1, 2, 3 (end value excluded).
**Common errors.** Off-by-one with `range`; wrong indentation.

### 3.2 Functions
**Key facts.** Defined with `def name(parameters):` and return a value with `return`.
**Example.** `def square(x): return x*x` then `square(5)` gives 25.

### 3.3 File handling
**Key facts.** `open(filename, mode)` with modes `r` (read), `w` (write, overwrites), `a` (append); close files or use `with`.
**Common errors.** Using `w` and erasing existing content.

### 3.4 NumPy, Pandas and Matplotlib
**Key facts.**
1. **NumPy**: fast arrays and numerical operations.
2. **Pandas**: `Series` and `DataFrame` for tabular data; reading CSV with `read_csv`.
3. **Matplotlib**: plots such as line, bar, scatter, histogram via `pyplot`.
**Example.** `import numpy as np; a = np.array([1,2,3]); a.mean()` gives 2.0.

> **🧠 Mnemonic — Python libraries and jobs**
> **N-P-M**
> N — NumPy: Numbers and arrays
> P — Pandas: Panels of tables (DataFrames)
> M — Matplotlib: Maps (draws) the plots
> *Why it sticks:* each letter points to the library's one job.

---

## Unit 4 — Data Literacy and Data Science

### 4.1 Data collection and data access
**Key facts.** Primary data is collected first-hand; secondary data comes from existing sources. Data may be structured (tables) or unstructured (text, images). Respect privacy and consent.

### 4.2 Basic statistics
**Rules.** Mean = sum of values / number of values. Median = middle value of ordered data. Mode = most frequent value. Range = maximum - minimum.
**Worked example.** Data: 2, 3, 3, 5, 7. Mean = 20/5 = 4; median = 3; mode = 3; range = 5.
**Common errors.** Finding the median without sorting.

### 4.3 Data visualisation and interpretation
**Key facts.** Bar chart for categories, line chart for trends over time, scatter plot for relationship between two variables, histogram for distribution, pie chart for parts of a whole. Label axes and give a title.

---

## Unit 5 — Mathematics for AI

### 5.1 Statistical foundations
**Key facts.** Mean, variance and standard deviation describe centre and spread; probability measures likelihood between 0 and 1. Probability = favourable outcomes / total equally likely outcomes.
**Example.** Probability of an even number on a die = 3/6 = 0.5.

### 5.2 Linear algebra foundations
**Key facts.** A **vector** is an ordered list of numbers; a **matrix** is a rectangular array in rows and columns. Matrices of order m x n have m rows and n columns. Data and images are stored as arrays and matrices.
**Common errors.** Reversing rows and columns in "m x n".

> ⚠️ Unverified — The depth of mathematics required in the 2026-27 843 syllabus (for instance matrix multiplication or gradients) could not be confirmed.

---

## Unit 6 — Computer Vision

### 6.1 Image basics, pixels and resolution
**Key facts.** An image is a grid of **pixels**. Resolution is the number of pixels (width x height). A grayscale pixel is commonly stored as a value from 0 (black) to 255 (white) in 8-bit images; colour images use three channels (red, green, blue).
**Common errors.** Saying a higher number means darker in grayscale.

### 6.2 Image features and convolution
**Key facts.** Features are useful parts of an image such as edges and corners. A **convolution** slides a small matrix (kernel or filter) over an image to produce a feature map, for example to detect edges.

### 6.3 Convolutional neural networks (introductory)
**Key facts.** A CNN layers: convolution, activation (ReLU), pooling (reduces size), then fully connected layers that classify.

> **🧠 Mnemonic — CNN layer order**
> **C-A-P-F**
> C — Convolution
> A — Activation (ReLU)
> P — Pooling
> F — Fully connected
> *Why it sticks:* "Cap" then "F": the network puts a cap on size before it finalises the answer.

---

## Unit 7 — Natural Language Processing

### 7.1 Text data, tokenisation, stemming and lemmatisation
**Key facts.** **Tokenisation** splits text into tokens (words or sentences). **Stemming** crudely chops word endings (studies becomes studi). **Lemmatisation** returns a valid dictionary base form (studies becomes study). Stop words (is, the) are often removed.
**Common errors.** Believing stemming always gives real words.

### 7.2 Bag of words
**Key facts.** Build a vocabulary of unique words, then count each word's occurrences in every document, giving a vector per document.
**Worked example.** Doc 1: "AI is fun"; Doc 2: "AI is useful". Vocabulary: AI, is, fun, useful. Doc 1 = (1,1,1,0); Doc 2 = (1,1,0,1).

### 7.3 Simple chatbot construction
**Key facts.** Rule-based chatbots match keywords to scripted replies; learning-based chatbots use NLP models. Types: script-bot and smart-bot.

---

## Unit 8 — Practical AI Project

### 8.1 Practical AI project
**Key facts.** Apply the project cycle to a real local problem (for example, rainfall or crop data, or a school helpdesk bot): scope with 4Ws, gather data, explore, model, evaluate, document and present. Maintain a project file.
**Common errors.** Skipping evaluation; presenting no documentation.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Domains of AI | D-C-N | Data, Computer Vision, NLP |
| 2 | 4Ws canvas | WWWW | Who, What, Where, Why |
| 3 | Project cycle | PADME | Problem scoping, Acquisition, Exploration, Modelling, Evaluation |
| 4 | Python libraries | N-P-M | NumPy, Pandas, Matplotlib |
| 5 | CNN layers | C-A-P-F | Convolution, Activation, Pooling, Fully connected |

---

## Sources
- CBSE Artificial Intelligence (843) Class 11 curriculum and handbook.
- Parent syllabus: `../AR_Class-11_Vocational.md`
