---
notes_for: school|CISCE|Class-12|Vocational
board: CISCE
level: Class 12 (ISC)
subject: Artificial Intelligence (vocational skill elective)
textbook: No single prescribed textbook (CISCE); standard introductory AI and machine-learning references
session: 2026-27
mnemonic_count: 21
last_written: 2026-10-15
---

# CISCE Class 12 (ISC) — Artificial Intelligence: Complete Study Notes

*Based on section 4.3 (Artificial Intelligence scope) of `../CISCE_Class-12_Vocational.md` · References: standard introductory AI and machine-learning texts; CISCE publishes no single prescribed textbook for vocational subjects*

## How to use these notes
The syllabus lists four scope items for Artificial Intelligence: AI concepts and ethics, data literacy, introductory machine learning, and the AI project cycle. Each is a unit; sub-topics are standard textbook content for that scope item. Every sub-topic has definition, key facts, rules, worked example, common errors and a mnemonic where a list is involved. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — CISCE's unit-wise breakdown for AI is in its official syllabus PDF, which was not available. The sub-topics below cover the four announced scope items; the stage names of the AI project cycle follow the commonly taught model and may differ slightly in the board's document.

---

## Unit 1 — AI Concepts and Ethics

### 1.1 What is AI: definition, history and types

**Definition.** **Artificial Intelligence (AI)** is the ability of a machine or computer program to perform tasks that normally need human intelligence, such as learning, reasoning, perception, language understanding and decision-making.

**Key facts**
1. Alan Turing's 1950 paper proposed the **Turing Test**: a machine is intelligent if a human judge cannot tell its replies from a human's.
2. The term "artificial intelligence" was coined by John McCarthy for the 1956 Dartmouth workshop.
3. By capability: **Narrow (weak) AI** does one task (spam filter, chess engine, voice assistant) and is all that exists today; **General AI (AGI)** would match human ability across tasks; **Super AI** would exceed humans (both hypothetical).
4. By functioning: reactive machines, limited memory, theory of mind, self-aware (the latter two not achieved).
5. AI has had "winters" (periods of reduced funding) and revivals; modern progress comes from big data, powerful hardware (GPUs) and better algorithms.

**Rules.** Rule-based programs follow fixed instructions written by people; AI systems based on machine learning derive rules from data.

**Worked example.** Classify: (a) a calculator, (b) a chatbot that improves with feedback, (c) a hypothetical machine that can do any human job. (a) not AI (fixed arithmetic); (b) narrow AI; (c) general AI.

**Common errors**
- Saying today's AI is general AI; all deployed systems are narrow.
- Using AI, machine learning and deep learning as exact synonyms.

> **🧠 Mnemonic — Types of AI by capability**
> **"N-G-S"**
> N — Narrow (today)
> G — General (human-level, future)
> S — Super (beyond human, speculative)
> *Why it sticks:* the letters climb in ability, and only the first exists.

### 1.2 Domains and applications of AI

**Definition.** The major **domains of AI** are data-driven statistical AI, computer vision (CV) and natural language processing (NLP).

**Key facts**
1. **Data / statistical AI:** finds patterns in numbers (fraud detection, recommendation, price prediction).
2. **Computer vision:** interprets images and video (face unlock, medical imaging, self-driving cars).
3. **Natural language processing:** understands and generates human language (translation, chatbots, speech recognition, sentiment analysis).
4. Other fields: robotics, expert systems, speech and generative AI (creating text, images, audio).
5. Application sectors: healthcare, agriculture, education, finance, transport, retail, governance, entertainment.

**Rules.** Pick the domain by input type: numbers/tables, images, or text/speech.

**Worked example.** An app reads photos of crop leaves to identify disease: input is images, so computer vision. An app that translates Hindi to English: NLP.

**Common errors**
- Treating chatbots as computer vision; they are NLP.
- Thinking AI is only robots.

> **🧠 Mnemonic — AI domains**
> **"D-C-N"**
> D — Data
> C — Computer vision
> N — NLP (language)
> *Why it sticks:* numbers, pictures, words.

### 1.3 AI ethics: bias, fairness, privacy and transparency

**Definition.** **AI ethics** is the set of moral principles guiding the design and use of AI so that it benefits people and avoids harm.

**Key facts**
1. **Bias:** unfair outcomes from skewed training data or design choices (e.g. a hiring model trained on past data favouring one group).
2. **Fairness:** similar people should be treated similarly regardless of gender, caste, religion, region or disability.
3. **Privacy:** personal data must be collected with consent, used only for stated purposes and protected.
4. **Transparency and explainability:** people should know when AI is used and how a decision was made.
5. **Accountability:** a human or organisation must be responsible for AI decisions.
6. **Safety and security:** protection against misuse, hacking, deepfakes and misinformation.
7. **Human oversight:** a person should be able to review important decisions.

**Rules.** In India, personal-data processing is governed by the Digital Personal Data Protection Act, 2023; NITI Aayog has published "Responsible AI" principles.

**Worked example.** A loan-approval model rejects more applicants from one area. Check training data for under-representation, test accuracy by group, retrain with balanced data, and add human review of rejections.

**Common errors**
- Believing AI is automatically objective; it inherits bias from data.
- Equating privacy with secrecy; it concerns control and consent.

> **🧠 Mnemonic — Principles of ethical AI**
> **"FAT-PS"**
> F — Fairness
> A — Accountability
> T — Transparency
> P — Privacy
> S — Safety
> *Why it sticks:* an AI with FAT-PS needs a lean, responsible diet of principles.

### 1.4 Social impact, jobs and responsible use

**Definition.** **Responsible AI use** means applying AI in ways that are lawful, ethical and beneficial, while managing its effects on jobs, society and the environment.

**Key facts**
1. Benefits: automation of repetitive work, faster diagnosis, personalised learning, accessibility tools.
2. Risks: job displacement and the need for reskilling, digital divide, surveillance, misinformation and deepfakes, over-dependence.
3. Environmental impact: training large models uses large amounts of electricity and water.
4. Copyright and academic integrity: generated content must be checked and acknowledged; do not present AI output as your own work.
5. Generative AI may produce incorrect statements ("hallucinations"), so facts must be verified.

**Rules.** Verify, cite, protect personal data and keep a human in the loop for important decisions.

**Worked example.** A student uses a chatbot for a project: the student checks facts against textbooks, rewrites in own words, acknowledges the tool, and does not paste personal information.

**Common errors**
- Trusting AI output without verification.
- Sharing personal data with online AI tools.

> **🧠 Mnemonic — Responsible use checklist**
> **"V-C-P-H"**
> V — Verify facts
> C — Cite or acknowledge
> P — Protect personal data
> H — Human stays in the loop
> *Why it sticks:* four quick checks before sharing AI-assisted work.

---

## Unit 2 — Data Literacy

### 2.1 Data, information and types of data

**Definition.** **Data** is raw facts and figures; **information** is data processed so that it has meaning; **data literacy** is the ability to read, work with, analyse and argue with data.

**Key facts**
1. **Structured data** is organised in rows and columns (tables, spreadsheets, databases); **unstructured data** has no fixed format (text, images, audio, video); **semi-structured** has tags (JSON, XML).
2. **Quantitative (numerical)** data is measured: discrete (counts) or continuous (height); **qualitative (categorical)** data describes: nominal (no order, e.g. colour) or ordinal (ordered, e.g. grade A, B, C).
3. In a dataset, rows are records/observations; columns are features/attributes; the thing to predict is the **label/target**.
4. Data is the fuel of AI: model quality depends on data quality and quantity.

**Rules.** Choose analysis by data type: mean for numerical; counts/mode for categorical.

**Worked example.** Student table: Name (nominal), Class (ordinal/discrete), Marks (continuous numerical), Result (categorical label). Predicting Result from Marks makes Marks a feature and Result the label.

**Common errors**
- Calling ordinal data "numerical" just because it has numbers.
- Confusing a feature (input) with a label (output).

> **🧠 Mnemonic — Types of data**
> **"S-U" and "N-O"**
> S — Structured; U — Unstructured
> N — Nominal (no order); O — Ordinal (ordered)
> *Why it sticks:* "Su" for table shape, "No" order versus "O"rder.

### 2.2 Data collection and sources

**Definition.** **Data collection** is gathering data relevant to a problem from primary or secondary sources.

**Key facts**
1. **Primary data:** collected first-hand (surveys, interviews, observation, experiments, sensors).
2. **Secondary data:** already collected by others (government portals such as data.gov.in, reports, Kaggle, web sources).
3. A **sample** is a part of the **population**; sampling should be random and representative to avoid bias.
4. Collection must be lawful, with **consent** and respect for privacy.
5. **Open data** is free for anyone to use under a licence.

**Rules.** Sample size should be large enough and representative; label the units and date of every column.

**Worked example.** To predict traffic jams: use sensor counts (primary), plus weather data from a public portal (secondary).

**Common errors**
- Surveying only friends (convenience sampling) and generalising to all.
- Using data without checking its licence.

> **🧠 Mnemonic — Primary vs secondary**
> **"First-hand vs Second-hand"**
> Primary — collected first-hand by you
> Secondary — collected earlier by someone else
> *Why it sticks:* buying a bike new or used.

### 2.3 Data cleaning and quality

**Definition.** **Data cleaning** (preprocessing) is detecting and correcting errors, gaps and inconsistencies in data before analysis.

**Key facts**
1. Common problems: **missing values**, **duplicates**, **outliers**, inconsistent formats (e.g. "M"/"Male"), typing errors, wrong units.
2. Fixes: delete, fill with mean/median/mode, correct, standardise.
3. **Normalisation** scales values to a common range, e.g. min-max: x' = (x − min)/(max − min).
4. **Data quality** features: accuracy, completeness, consistency, timeliness, relevance.
5. "Garbage in, garbage out": poor data gives poor models.

**Rules.** Never discard rows without checking why they are missing; record every cleaning step.

**Worked example.** Marks (min 40, max 90): normalise 65: (65 − 40)/(90 − 40) = 25/50 = 0.5.

**Common errors**
- Removing outliers that are valid but rare.
- Cleaning test data using information from the whole dataset (leakage).

> **🧠 Mnemonic — Data problems**
> **"MODI"**
> M — Missing values
> O — Outliers
> D — Duplicates
> I — Inconsistent formats
> *Why it sticks:* a short word to scan any dataset against.

### 2.4 Descriptive statistics and data visualisation

**Definition.** **Descriptive statistics** summarise data using measures of centre and spread; **data visualisation** presents data in charts.

**Key facts**
1. Centre: **mean** = sum/count; **median** = middle value of ordered data; **mode** = most frequent value.
2. Spread: **range** = max − min; **variance** and **standard deviation**.
3. Charts: bar (compare categories), line (trend over time), pie (parts of a whole), histogram (distribution of numbers), scatter (relationship of two variables), box plot (median and spread).
4. Correlation shows association, **not causation**.
5. Good charts have titles, labelled axes with units and honest scales.

**Rules.** Median is better than the mean when outliers exist.

**Worked example.** Data: 2, 3, 3, 4, 18. Mean = 30/5 = 6; median = 3; mode = 3; range = 16. The outlier 18 pulls the mean up, so the median describes the typical value better.

**Common errors**
- Using a pie chart for many categories or non-additive data.
- Concluding that A causes B from correlation.

> **🧠 Mnemonic — Chart choice**
> **"Bar compares, Line trends, Pie shares, Scatter relates"**
> Bar — compare categories
> Line — change over time
> Pie — share of a whole
> Scatter — relation of two variables
> *Why it sticks:* each chart name is followed by its job.

### 2.5 Data privacy, security and responsible handling

**Definition.** **Data privacy** is the right of individuals to control how their personal data is collected and used; **data security** is protecting data from unauthorised access or loss.

**Key facts**
1. **Personal data** identifies a person (name, phone, biometric); **sensitive data** includes health and financial details.
2. Techniques: **anonymisation** (remove identifiers), encryption, access control, backups, strong passwords.
3. Principles: consent, purpose limitation, data minimisation, retention limits.
4. Threats: phishing, hacking, malware, data breaches.
5. In India: Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.

**Rules.** Collect only what is needed, store securely, delete when the purpose is done.

**Worked example.** A school health survey removes names and uses roll codes before sharing results for analysis, keeping the key file separately under password.

**Common errors**
- Thinking removal of the name alone anonymises data (combinations such as postcode, age and gender can still identify people).
- Reusing one password everywhere.

> **🧠 Mnemonic — Data protection principles**
> **"Consent, Purpose, Minimum, Safe"**
> Consent — ask permission
> Purpose — use only for the stated reason
> Minimum — collect only what is needed
> Safe — store securely
> *Why it sticks:* four words, four duties.

---

## Unit 3 — Introductory Machine Learning

### 3.1 What is machine learning

**Definition.** **Machine learning (ML)** is a branch of AI in which a system learns patterns from data and improves its performance without being explicitly programmed with rules. **Deep learning (DL)** is a subset of ML using multi-layer neural networks.

**Key facts**
1. Nesting: AI contains ML, which contains DL.
2. Traditional programming: Data + Rules - Answers. ML: Data + Answers - Rules (the model).
3. Key terms: **features** (inputs), **label** (output to predict), **model** (learned function), **training** (learning phase), **prediction/inference** (using the model).
4. ML works well when rules are hard to write but examples are plentiful.

**Rules.** More relevant, clean, representative data usually gives a better model.

**Worked example.** Spam filter: instead of writing every rule, feed thousands of emails labelled spam/not spam; the model learns word patterns and classifies new mail.

**Common errors**
- Thinking ML needs no data cleaning or human design.
- Saying DL and ML are separate fields.

> **🧠 Mnemonic — Nesting of AI**
> **"AI > ML > DL"**
> AI — the biggest circle
> ML — inside AI
> DL — inside ML
> *Why it sticks:* Russian dolls, big to small.

### 3.2 Types of machine learning

**Definition.** ML is classified by how the model learns: **supervised**, **unsupervised** and **reinforcement** learning.

**Key facts**
1. **Supervised learning:** trained on labelled data (input and correct output). Tasks: **classification** (predict a category) and **regression** (predict a number).
2. **Unsupervised learning:** unlabelled data; finds hidden structure. Tasks: **clustering**, association, dimensionality reduction.
3. **Reinforcement learning:** an agent acts in an environment and learns by **rewards and penalties** (game playing, robot control).
4. Semi-supervised learning mixes a little labelled and much unlabelled data.

**Rules.** Labels present: supervised. No labels, grouping needed: unsupervised. Sequential decisions with rewards: reinforcement.

**Worked example.** Predict a house price (number): supervised regression. Group customers by buying habits without labels: unsupervised clustering. Train a game bot using score as reward: reinforcement.

**Common errors**
- Calling clustering "classification"; classification needs predefined labels.
- Using regression for categories.

> **🧠 Mnemonic — Three learning types**
> **"Teacher, Explorer, Gamer"**
> Teacher — supervised (labels guide)
> Explorer — unsupervised (finds structure)
> Gamer — reinforcement (rewards and penalties)
> *Why it sticks:* learning with a teacher, alone, or by playing.

### 3.3 Common ML algorithms

**Definition.** An **algorithm** is the procedure by which the model learns from data. Introductory courses use a few simple ones.

**Key facts**
1. **Linear regression:** fits a straight line y = mx + c to predict a number.
2. **Logistic regression:** predicts the probability of a class (despite the name it is used for classification).
3. **k-Nearest Neighbours (kNN):** classify a point by the majority class among its k closest training points.
4. **Decision tree:** a flowchart of yes/no questions on features leading to a decision.
5. **k-means clustering:** unsupervised; assigns points to k groups by nearest centre and recomputes centres.
6. **Naive Bayes** and **support vector machines** are other classical methods.

**Rules.** Linear regression slope m = (change in y)/(change in x); for kNN choose an odd k to avoid ties in two-class problems.

**Worked example.** kNN with k = 3: the three nearest neighbours of a new fruit are apple, apple, orange; majority is apple, so classify as apple. Linear model: y = 2x + 5; for x = 10, y = 25.

**Common errors**
- Choosing k = 1, which is too sensitive to noise.
- Forgetting to scale features for distance-based methods.

> **🧠 Mnemonic — Classic algorithms**
> **"Line, Neighbour, Tree, Means"**
> Line — linear regression
> Neighbour — kNN
> Tree — decision tree
> Means — k-means
> *Why it sticks:* a short walk past a line, a neighbour, a tree.

### 3.4 Training, testing and overfitting

**Definition.** The dataset is split into **training data** (to learn) and **test data** (to evaluate on unseen examples). **Overfitting** is when a model learns the training data too well, including noise, and fails on new data.

**Key facts**
1. Typical split: 70-80% training, 20-30% test (sometimes a validation set as well).
2. **Underfitting:** the model is too simple, so error is high on both training and test data.
3. **Overfitting:** low training error, high test error.
4. Remedies for overfitting: more data, simpler model, regularisation, cross-validation, early stopping.
5. **Cross-validation** rotates which part is held out for testing.

**Rules.** Never evaluate on the data used for training.

**Worked example.** Model A: 99% training, 70% test accuracy - overfitting. Model B: 60% training, 58% test - underfitting. Model C: 88% training, 86% test - good fit.

**Common errors**
- Reporting training accuracy as the model's performance.
- Peeking at test data while tuning.

> **🧠 Mnemonic — Fit diagnosis**
> **"High-Low = Over, Low-Low = Under"**
> High train, Low test — overfitting
> Low train, Low test — underfitting
> *Why it sticks:* the pair of results spells the diagnosis.

### 3.5 Model evaluation metrics

**Definition.** **Evaluation metrics** measure how well a model predicts; for classification they come from the **confusion matrix** (TP, TN, FP, FN).

**Key facts**
1. **True Positive (TP):** predicted positive, actually positive. **True Negative (TN):** predicted negative, actually negative. **False Positive (FP):** predicted positive, actually negative. **False Negative (FN):** predicted negative, actually positive.
2. Accuracy = (TP + TN)/(TP + TN + FP + FN).
3. Precision = TP/(TP + FP); Recall = TP/(TP + FN); F1 = 2 × Precision × Recall/(Precision + Recall).
4. Accuracy misleads with imbalanced classes; recall matters when missing a positive is costly (disease screening), precision when false alarms are costly.
5. For regression: mean absolute error (MAE) and mean squared error (MSE).

**Rules.** All of these metrics use counts from the test set.

**Worked example.** TP = 40, TN = 45, FP = 5, FN = 10 (total 100). Accuracy = 85/100 = 85%; Precision = 40/45 ≈ 0.89; Recall = 40/50 = 0.80; F1 = 2 × 0.89 × 0.80/(0.89 + 0.80) ≈ 0.84.

**Common errors**
- Swapping FP and FN.
- Trusting 95% accuracy when 95% of the data is one class.

> **🧠 Mnemonic — Precision vs recall**
> **"Precision = Predicted, Recall = Real"**
> Precision — denominator TP + FP (all Predicted positive)
> Recall — denominator TP + FN (all Real positive)
> *Why it sticks:* P and P, R and R.

### 3.6 Neural networks and deep learning (introduction)

**Definition.** An **artificial neural network (ANN)** is a model inspired by the brain, made of layers of connected **neurons** (nodes) that pass weighted signals forward.

**Key facts**
1. Layers: **input layer**, one or more **hidden layers**, **output layer**; "deep" means many hidden layers.
2. Each neuron computes output = activation(sum of (input × weight) + bias).
3. **Weights** are adjusted during training to reduce error (using backpropagation and gradient descent).
4. Common activation functions: sigmoid, ReLU (max(0, x)), softmax.
5. Types: CNN (images), RNN / transformers (sequences and language).
6. Needs large data and computing power.

**Rules.** Weighted sum z = w1x1 + w2x2 + ... + b.

**Worked example.** Inputs x = (2, 3), weights (0.5, 0.2), bias 0.4: z = 2 × 0.5 + 3 × 0.2 + 0.4 = 2.0; ReLU(2.0) = 2.0.

**Common errors**
- Thinking neural networks "think" like brains; they are mathematical functions.
- Forgetting the bias term.

> **🧠 Mnemonic — Neural network layers**
> **"In, Hide, Out"**
> In — input layer receives data
> Hide — hidden layers learn features
> Out — output layer gives the result
> *Why it sticks:* the data enters, hides and leaves.

---

## Unit 4 — AI Project Cycle

### 4.1 Overview of the AI project cycle

**Definition.** The **AI project cycle** is the structured sequence of stages followed to develop an AI solution: problem scoping, data acquisition, data exploration, modelling, evaluation and deployment.

**Key facts**
1. Commonly taught stages: Problem Scoping, Data Acquisition, Data Exploration, Modelling, Evaluation (then Deployment and monitoring).
2. The cycle is **iterative**: results of evaluation send the team back to earlier stages.
3. Documentation and ethics checks run through every stage.

> ⚠️ Unverified — the exact stage names and count used in the CISCE document were not available; the model above is the widely used one.

**Rules.** Do not choose the model before defining the problem and exploring the data.

**Worked example.** An attendance-prediction project: scope the problem, gather attendance records, explore patterns, train a model, test it on unseen weeks, then deploy and monitor.

**Common errors**
- Jumping to modelling first.
- Treating the cycle as one-way.

> **🧠 Mnemonic — AI project cycle**
> **"Please Always Explore Models Everywhere, Deploy"**
> Please — Problem scoping
> Always — Acquire data
> Explore — Explore data
> Models — Modelling
> Everywhere — Evaluation
> Deploy — Deployment
> *Why it sticks:* the sentence is in cycle order.

### 4.2 Problem scoping

**Definition.** **Problem scoping** is clearly identifying the problem to be solved, who is affected and what success looks like.

**Key facts**
1. The **4Ws canvas:** Who (stakeholders), What (problem and its nature), Where (context or location), Why (benefit of solving it).
2. A **problem statement** summarises the 4Ws in one clear sentence.
3. Link to Sustainable Development Goals (e.g. health, clean water, quality education) helps choose meaningful problems.
4. Check whether AI is needed at all, and whether data are available.

**Rules.** The problem statement should be specific, measurable and achievable.

**Worked example.** Who: farmers in a village; What: crop disease detected late; Where: in the fields; Why: avoid crop loss. Statement: "Farmers need a way to identify crop disease early from leaf photos to reduce losses."

**Common errors**
- Vague goals such as "improve agriculture".
- Ignoring stakeholders' real needs.

> **🧠 Mnemonic — 4Ws of problem scoping**
> **"Who What Where Why"**
> Who — stakeholders
> What — the problem
> Where — context
> Why — value of solving
> *Why it sticks:* the journalist's questions applied to a problem.

### 4.3 Data acquisition

**Definition.** **Data acquisition** is identifying and collecting the data needed to train and test the model.

**Key facts**
1. First decide the **data features** (what to collect) from the problem scope.
2. Sources: surveys, sensors, cameras, web scraping (legally), APIs, open datasets, logs.
3. Training data trains the model; testing data checks it; both must be representative.
4. Data should be reliable, relevant and collected ethically with consent.

**Rules.** Collect data that matches the real-world conditions where the model will be used.

**Worked example.** For leaf-disease detection: photos of healthy and diseased leaves under varied lighting, labelled by an agriculture expert.

**Common errors**
- Too little or biased data.
- Collecting personal data not needed.

> **🧠 Mnemonic — Data acquisition steps**
> **"Decide, Collect, Split"**
> Decide — which features are needed
> Collect — gather from reliable sources
> Split — keep training and testing data
> *Why it sticks:* three verbs in order.

### 4.4 Data exploration

**Definition.** **Data exploration** is studying the collected data with statistics and visualisation to understand patterns, quality and relationships.

**Key facts**
1. Clean the data first (missing values, duplicates, outliers).
2. Use charts and summaries to find trends and correlations.
3. Choose which features matter (feature selection) and drop irrelevant ones.
4. Findings guide the choice of model.

**Rules.** Explore before modelling; use visuals suited to the data type.

**Worked example.** A scatter of study hours versus marks shows an upward trend: a regression model is suitable.

**Common errors**
- Skipping visualisation.
- Keeping irrelevant features that add noise.

> **🧠 Mnemonic — Exploration routine**
> **"Clean, Chart, Choose"**
> Clean — fix data issues
> Chart — visualise
> Choose — select useful features and model type
> *Why it sticks:* alliteration of the three actions.

### 4.5 Modelling

**Definition.** **Modelling** is selecting and training an algorithm on the data to create a model that can predict or decide.

**Key facts**
1. Approaches: **rule-based** (programmer defines rules) or **learning-based** (model learns from data: supervised, unsupervised, reinforcement).
2. Choose the algorithm by the problem type: classification, regression, clustering.
3. Tune hyperparameters (e.g. k in kNN, tree depth).
4. Tools: Python with scikit-learn, no-code platforms such as Teachable Machine.

**Rules.** Train on the training set only.

**Worked example.** Leaf images with labels: supervised classification with a CNN or a no-code image classifier.

**Common errors**
- Selecting a complex model for a small simple dataset.
- Changing the model after looking at the test set.

> **🧠 Mnemonic — Modelling choices**
> **"Rule or Learn"**
> Rule — programmer writes rules
> Learn — model learns from data
> *Why it sticks:* a single fork in the road.

### 4.6 Evaluation, deployment and monitoring

**Definition.** **Evaluation** tests the trained model on unseen data using metrics; **deployment** puts the model into real use; **monitoring** tracks performance afterwards.

**Key facts**
1. Use accuracy, precision, recall, F1 or error measures according to the problem.
2. Compare with a simple baseline and with human performance.
3. Check fairness across groups and explain results to users.
4. Deployment: app, website, embedded device; maintain and retrain as data change (**model drift**).
5. Gather user feedback and loop back.

**Rules.** Deploy only when performance and ethical checks meet agreed targets.

**Worked example.** Disease detector: 92% test accuracy, recall 0.9 for diseased leaves, but poor on low-light photos; collect more low-light data and retrain before release.

**Common errors**
- Declaring success from training accuracy.
- No monitoring after launch.

> **🧠 Mnemonic — After training**
> **"Test, Release, Watch"**
> Test — evaluate on unseen data
> Release — deploy
> Watch — monitor and retrain
> *Why it sticks:* think of a launch with a watcher.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Types of AI by capability | "N-G-S" | N — Narrow (today); G — General (human-level, future); S — Super (beyond human, speculative) |
| 2 | AI domains | "D-C-N" | D — Data; C — Computer vision; N — NLP (language) |
| 3 | Principles of ethical AI | "FAT-PS" | F — Fairness; A — Accountability; T — Transparency; P — Privacy; S — Safety |
| 4 | Responsible use checklist | "V-C-P-H" | V — Verify facts; C — Cite or acknowledge; P — Protect personal data; H — Human stays in the loop |
| 5 | Types of data | "S-U" and "N-O" | S — Structured; U — Unstructured; N — Nominal (no order); O — Ordinal (ordered) |
| 6 | Primary vs secondary | "First-hand vs Second-hand" | Primary — collected first-hand by you; Secondary — collected earlier by someone else |
| 7 | Data problems | "MODI" | M — Missing values; O — Outliers; D — Duplicates; I — Inconsistent formats |
| 8 | Chart choice | "Bar compares, Line trends, Pie shares, Scatter relates" | Bar — compare categories; Line — change over time; Pie — share of a whole; Scatter — relation of two variables |
| 9 | Data protection principles | "Consent, Purpose, Minimum, Safe" | Consent — ask permission; Purpose — use only for the stated reason; Minimum — collect only what is needed; Safe — store securely |
| 10 | Nesting of AI | "AI > ML > DL" | AI — the biggest circle; ML — inside AI; DL — inside ML |
| 11 | Three learning types | "Teacher, Explorer, Gamer" | Teacher — supervised (labels guide); Explorer — unsupervised (finds structure); Gamer — reinforcement (rewards and penalties) |
| 12 | Classic algorithms | "Line, Neighbour, Tree, Means" | Line — linear regression; Neighbour — kNN; Tree — decision tree; Means — k-means |
| 13 | Fit diagnosis | "High-Low = Over, Low-Low = Under" | High train, Low test — overfitting; Low train, Low test — underfitting |
| 14 | Precision vs recall | "Precision = Predicted, Recall = Real" | Precision — denominator TP + FP (all Predicted positive); Recall — denominator TP + FN (all Real positive) |
| 15 | Neural network layers | "In, Hide, Out" | In — input layer receives data; Hide — hidden layers learn features; Out — output layer gives the result |
| 16 | AI project cycle | "Please Always Explore Models Everywhere, Deploy" | Please — Problem scoping; Always — Acquire data; Explore — Explore data; Models — Modelling; Everywhere — Evaluation; Deploy — Deployment |
| 17 | 4Ws of problem scoping | "Who What Where Why" | Who — stakeholders; What — the problem; Where — context; Why — value of solving |
| 18 | Data acquisition steps | "Decide, Collect, Split" | Decide — which features are needed; Collect — gather from reliable sources; Split — keep training and testing data |
| 19 | Exploration routine | "Clean, Chart, Choose" | Clean — fix data issues; Chart — visualise; Choose — select useful features and model type |
| 20 | Modelling choices | "Rule or Learn" | Rule — programmer writes rules; Learn — model learns from data |
| 21 | After training | "Test, Release, Watch" | Test — evaluate on unseen data; Release — deploy; Watch — monitor and retrain |

---

## Sources
- Parent syllabus: `01-School/Class-12/National/CISCE/CISCE_Class-12_Vocational.md` (section 4.3).
- Standard introductory AI, data-literacy and machine-learning reference material (general textbook content).
- Indian legal references named in the notes: Digital Personal Data Protection Act, 2023; Information Technology Act, 2000.
- CISCE Regulations and Syllabuses, ISC Year 12 (cisce.org) for the authoritative unit list.
