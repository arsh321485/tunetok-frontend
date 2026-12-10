---
notes_for: school|CBSE|Class-12|Vocational
board: CBSE
level: Class 12 (Senior Secondary / Board)
subject: Artificial Intelligence (833)
textbook: CBSE Artificial Intelligence (833) Class XII student handbook; Python for practicals
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-14
---

# CBSE Class 12 — Artificial Intelligence (833): Complete Study Notes

*Based on the syllabus in `../CBSE_Class-12_Vocational.md` §3.3 · Practicals use Python with basic libraries*

## How to use these notes

Every unit named in the syllabus §3.3 has its own `##` heading, in syllabus order, with textbook sub-topics beneath. Each sub-topic gives a definition, key facts, rules, a worked example, common errors and (where there is a list) a memory trigger. Mnemonics are marked 🧠 and collected in the Master List at the end.

> ⚠️ Unverified — the syllabus gives this subject only a prose "Units:" list with no marks split or textbook chapter list. Sub-topics beneath each unit follow the sector-skill-council curriculum pattern and standard textbooks; check the 2026-27 CBSE curriculum PDF for exact weightage.

---

## Unit 1 — AI project cycle revision

### 1.1 Stages of the AI project cycle

**Definition.** The **AI project cycle** is the step-by-step method for building an AI solution: Problem Scoping, Data Acquisition, Data Exploration, Modelling, Evaluation (and Deployment).

**Key facts**
1. Problem scoping uses the 4Ws canvas: Who, What, Where, Why, then a problem statement.
2. Data acquisition collects training data; exploration uses charts to find patterns.
3. Modelling chooses a learning or rule-based approach; evaluation tests on unseen data.

**Worked example.** Problem: students miss buses. Who: school transport; What: delays; Where: city routes; Why: to cut waiting time. Statement: predict bus arrival time.

**Common errors.** Jumping to model building before scoping the problem.

> **🧠 Mnemonic — AI project cycle**
> **"Please Add Extra Milk, Every Day"**
> P — Problem scoping
> A — Acquisition
> E — Exploration
> M — Modelling
> E — Evaluation
> D — Deployment
> *Why it sticks:* tea recipe in order.

### 1.2 Train-test split and evaluation metrics

**Definition.** **Evaluation** compares predictions with actual values using a **confusion matrix**.

**Key facts**
1. TP, TN, FP, FN. Accuracy = (TP+TN) ÷ total; Precision = TP ÷ (TP+FP); Recall = TP ÷ (TP+FN); F1 = 2PR ÷ (P+R).
2. Test data must be unseen by the model (commonly 70-80% train, 20-30% test).

**Worked example.** TP=40, FP=10, FN=20, TN=30. Accuracy = 70/100 = 0.70; Precision = 40/50 = 0.80; Recall = 40/60 = 0.67; F1 = 2(0.8)(0.67)/(1.47) = 0.73.

**Common errors.** Using accuracy alone on imbalanced data.

> **🧠 Mnemonic — Precision vs recall**
> **"Precision = Predicted positive; Recall = Real positive"**
> Precision denominator TP+FP (predicted positives)
> Recall denominator TP+FN (real positives)
> *Why it sticks:* P with P, R with R.

---

## Unit 2 — Data literacy

### 2.1 Types and sources of data

**Definition.** **Data literacy** is the ability to read, work with, analyse and argue with data.

**Common errors.** Assuming more data is always better data.

**Key facts**
1. Structured (tables) vs unstructured (text, images, audio). Quantitative vs qualitative.
2. Sources: surveys, sensors, web scraping, open government data, cameras.
3. Good data is accurate, complete, relevant and representative.

### 2.2 Data preparation, statistics and visualisation

**Definition.** **Data cleaning** removes duplicates, errors and missing values before use.

**Key facts**
1. Mean = sum ÷ n; median = middle value of sorted data; mode = most frequent value.
2. Charts: bar (categories), line (trends over time), histogram (distribution), scatter (relationship), pie (parts of whole).

**Worked example.** Marks 4, 7, 7, 9, 13: mean = 40/5 = 8; median = 7; mode = 7.

**Common errors.** Computing the median without sorting.

> **🧠 Mnemonic — Chart choice**
> **"BLHSP"**
> B — Bar compare
> L — Line trend
> H — Histogram spread
> S — Scatter relation
> P — Pie share
> *Why it sticks:* "Big Lions Hunt Slowly, Patiently".

### 2.3 Data privacy and security

**Definition.** **Data privacy** is controlling who can collect and use personal data.

**Common errors.** Treating public data as free of privacy concerns.

**Key facts**
1. Consent, anonymisation, secure storage; India's Digital Personal Data Protection Act, 2023 governs personal data.

---

## Unit 3 — Machine-learning algorithms (supervised and unsupervised)

### 3.1 Supervised learning: regression and classification

**Definition.** **Supervised learning** trains on labelled data (input with known output).

**Key facts**
1. Regression predicts a continuous number (house price); classification predicts a category (spam or not).
2. Algorithms: linear regression, k-nearest neighbours (KNN), decision tree.

**Rules.** Linear regression line y = mx + c; m is slope, c is intercept.

**Worked example.** If y = 2x + 5, for x = 10 the prediction is 25.

**Common errors.** Calling price prediction classification.

> **🧠 Mnemonic — Supervised tasks**
> **"Regression Ranges, Classification Classes"**
> Regression — number
> Classification — class label
> *Why it sticks:* R with range, C with class.

### 3.2 Unsupervised learning: clustering

**Definition.** **Unsupervised learning** finds structure in unlabelled data.

**Key facts**
1. Clustering groups similar items (k-means); association and dimensionality reduction are other tasks.
2. Reinforcement learning learns from rewards and is a third paradigm.

**Worked example.** Grouping customers by spending behaviour without predefined labels is clustering.

**Common errors.** Thinking clustering needs labels.

> **🧠 Mnemonic — Three ML paradigms**
> **"SUR"**
> S — Supervised (labels)
> U — Unsupervised (no labels)
> R — Reinforcement (rewards)
> *Why it sticks:* "Sure!".

### 3.3 Basic Python for machine learning

**Definition.** Python libraries used in practicals: NumPy (arrays), pandas (tables), matplotlib (plots), scikit-learn (models).

**Key facts**
1. Workflow: import, load CSV, split, fit, predict, score.

**Worked example.** model.fit(X_train, y_train) then model.predict(X_test) gives predictions.

**Common errors.** Fitting the model on test data.

> ⚠️ Unverified — The exact libraries and programs in the practical list vary by cycle; confirm with the 2026-27 CBSE practical guide.

---

## Unit 4 — Neural networks introduction

### 4.1 Neuron, layers and activation

**Definition.** An **artificial neural network** is layers of connected nodes (neurons) loosely inspired by the brain.

**Key facts**
1. Layers: input, hidden, output. Each connection has a weight; each neuron adds a bias and applies an activation function.
2. Deep learning means many hidden layers.

**Rules.** Output = activation(Σ weight × input + bias).

**Worked example.** Inputs 1 and 2, weights 0.5 and 0.25, bias 0.5: sum = 0.5 + 0.5 + 0.5 = 1.5.

**Common errors.** Believing neural networks are programmed with rules.

> **🧠 Mnemonic — Layers**
> **"IHO"**
> I — Input
> H — Hidden
> O — Output
> *Why it sticks:* "I Hear Output".

### 4.2 Training: forward and backpropagation

**Definition.** **Training** adjusts weights to reduce error.

**Common errors.** Confusing epochs with batches.

**Key facts**
1. Forward pass computes output; loss measures error; backpropagation updates weights using gradient descent.

---

## Unit 5 — Computer vision

### 5.1 Images and pixels

**Definition.** **Computer vision (CV)** enables machines to interpret images and video.

**Key facts**
1. An image is a grid of pixels; greyscale pixel 0 to 255; colour images have three channels, RGB.

**Worked example.** A 100 × 100 RGB image has 100 × 100 × 3 = 30,000 values.

**Common errors.** Treating greyscale as 3 channel.

### 5.2 CV tasks and CNN

**Definition.** Tasks: classification, object detection, segmentation, face recognition.

> **🧠 Mnemonic — CV tasks**
> **"CODS"**
> C — Classification
> O — Object detection
> D — (face) Detection
> S — Segmentation
> *Why it sticks:* "Cameras Observe Digital Scenes".

**Key facts**
1. A CNN (convolutional neural network) uses filters that slide over the image to extract features; pooling reduces size.
2. Applications: medical imaging, self-driving cars, attendance by face.

---

## Unit 6 — Natural language processing

### 6.1 Text processing steps

**Definition.** **NLP** enables machines to understand and generate human language.

**Key facts**
1. Steps: text normalisation: tokenisation, stop-word removal, stemming, lemmatisation, then Bag of Words or TF-IDF.
2. Stemming chops suffixes (may be non-word); lemmatisation gives a valid dictionary root.

**Worked example.** "studies" → stem "studi"; lemma "study".

**Common errors.** Saying stemming always returns valid words.

> **🧠 Mnemonic — Text pipeline**
> **"TSSL"**
> T — Tokenise
> S — Stop words
> S — Stem
> L — Lemmatise
> *Why it sticks:* "Tiny Snails Sleep Late".

### 6.2 Bag of words and applications

**Definition.** **Bag of Words** counts how often each word appears, ignoring order.

**Key facts**
1. Applications: chatbots, translation, sentiment analysis, voice assistants.

**Worked example.** "AI is fun. AI is new" → vocabulary: ai 2, is 2, fun 1, new 1.

**Common errors.** Believing bag of words keeps word order.

---

## Unit 7 — AI ethics and bias

### 7.1 Bias and fairness

**Definition.** **AI bias** is systematic unfairness in model output, usually from skewed data or design.

**Key facts**
1. Sources: unrepresentative data, labelling prejudice, design choices.
2. Mitigation: diverse data, audits, human oversight.

**Worked example.** A hiring model trained on past male-dominated hires may unfairly rank women lower.

**Common errors.** Assuming algorithms are automatically neutral.

### 7.2 Responsible AI principles

**Definition.** Principles: fairness, transparency, accountability, privacy, safety.

> **🧠 Mnemonic — Responsible AI**
> **"FTAPS"**
> F — Fairness
> T — Transparency
> A — Accountability
> P — Privacy
> S — Safety
> *Why it sticks:* "Fair Trust Always Protects Society".

**Key facts**
1. Issues: deepfakes, job displacement, surveillance, copyright.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | AI project cycle | "Please Add Extra Milk, Every Day" | P — Problem scoping; A — Acquisition; E — Exploration; M — Modelling; E — Evaluation; D — Deployment |
| 2 | Precision vs recall | "Precision = Predicted positive; Recall = Real positive" | Precision denominator TP+FP (predicted positives); Recall denominator TP+FN (real positives) |
| 3 | Chart choice | "BLHSP" | B — Bar compare; L — Line trend; H — Histogram spread; S — Scatter relation; P — Pie share |
| 4 | Supervised tasks | "Regression Ranges, Classification Classes" | Regression — number; Classification — class label |
| 5 | Three ML paradigms | "SUR" | S — Supervised (labels); U — Unsupervised (no labels); R — Reinforcement (rewards) |
| 6 | Layers | "IHO" | I — Input; H — Hidden; O — Output |
| 7 | CV tasks | "CODS" | C — Classification; O — Object detection; D — (face) Detection; S — Segmentation |
| 8 | Text pipeline | "TSSL" | T — Tokenise; S — Stop words; S — Stem; L — Lemmatise |
| 9 | Responsible AI | "FTAPS" | F — Fairness; T — Transparency; A — Accountability; P — Privacy; S — Safety |

---

## Sources

- Parent syllabus: `../CBSE_Class-12_Vocational.md` §3.3
- CBSE AI curriculum; Intel/IBM AI-for-youth materials; Digital Personal Data Protection Act 2023
