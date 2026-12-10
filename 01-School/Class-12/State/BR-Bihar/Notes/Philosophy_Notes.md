---
notes_for: school|BR|Class-12|Humanities-Arts
board: BSEB (Bihar School Examination Board)
level: Class 12 (Intermediate / Senior Secondary)
subject: Philosophy
textbook: Council-prescribed Logic and Philosophy text (title not retrieved); standard references listed in Sources
session: 2026-27
mnemonic_count: 29
last_written: 2026-10-15
adapted_from: State/AS-Assam/Notes/Logic-and-Philosophy_Notes.md
---

# Bihar (BSEB) Class 12 — Philosophy: Complete Study Notes
*Based on the syllabus in `../BR_Class-12_Humanities-Arts.md` (section 3.6) · Textbook: council-authored (not retrieved)*

> ⚠️ Unverified — the official 2025-26 unit list and marks distribution for Logic and Philosophy were not retrieved; the outline is drawn from BSEB question-paper structure. These notes follow the five outline strands in the syllabus file and are written from standard textbook knowledge. Treat unit order and weightage as indicative.

> **Adaptation note.** Content follows the NCERT Class XII course that BSEB prescribes; these notes were adapted from the Assam (AHSEC) edition of the same subject. Some regional illustrations refer to Assam; Bihar-specific local examples have not been added. Official BSEB unit-wise marks and any BSEB-specific deletions are not confirmed.

## How to use these notes
Each sub-topic has Definition, Key facts, Rules, Worked example and Common errors, with a mnemonic wherever there is a list or classification. Mnemonics are in the block marked 🧠 and are decoded immediately; all are collected at the end in the Mnemonics Master List. Logic symbols: `~` not, `.` and, `v` or, `⊃` if-then, `≡` if and only if.

---

## Unit 1 — Deductive and Inductive Logic

### 1.1 Deductive logic

**Definition.** **Deductive logic** studies arguments in which the conclusion is claimed to follow *necessarily* from the premises, so that if the premises are true the conclusion cannot be false.

**Key facts**
1. Movement of thought is from the general (universal) to the particular, though not always (e.g. "All men are mortal; Socrates is a man; so Socrates is mortal").
2. The conclusion does not go beyond the information already contained in the premises.
3. The test of a deductive argument is **validity** (correct form), distinct from **truth** (of the premises). A valid argument with all true premises is **sound**.
4. Deductive arguments are of two kinds: *immediate* (one premise) and *mediate* (two or more premises, e.g. syllogism).
5. Its ground is the laws of thought: Identity (A is A), Non-contradiction (A cannot be both B and not-B), Excluded middle (A is either B or not-B).

**Rules**
- Validity depends only on form: if the form is valid and the premises true, the conclusion is certainly true.
- A valid argument may have a false conclusion only if at least one premise is false.

**Worked example**
All philosophers are thinkers. Plato is a philosopher. Therefore Plato is a thinker. Form: All M are P; S is M; so S is P. The form is valid; premises are true; so the argument is sound. By contrast, "All cats fly; Tom is a cat; so Tom flies" is valid but not sound (a false premise).

**Common errors**
- Equating "valid" with "true". A conclusion can be true while the argument is invalid.
- Saying deduction always goes general to particular. Some deductions go particular to particular or general to general.

> **🧠 Mnemonic — direction of deduction and induction**
> **DOWN / UP**
> D — Deduction goes Down from the general rule to the case
> U — Induction goes Up from cases to a general rule
> *Why it sticks:* picture a ladder: you climb up to build a law and climb down to apply it.

### 1.2 Inductive logic

**Definition.** **Inductive logic** studies arguments in which the conclusion is claimed to follow only with *probability* from the premises; it goes beyond the observed facts to a generalisation.

**Key facts**
1. Movement is from particular observed instances to a universal law ("Some crows observed are black; so all crows are black").
2. The conclusion is wider than the premises, so true premises give only a probable conclusion. The test is **strength / probability**, not strict validity.
3. Two grounds of induction: the **Law of Uniformity of Nature** (nature behaves alike in like conditions) and the **Law of Causation** (every event has a cause).
4. Kinds: **perfect (complete enumeration)** — every case examined, conclusion is certain but not really new knowledge; **imperfect induction** — only some cases examined, includes *simple enumeration* (unscientific, based on absence of contrary instance) and *scientific induction* (based on causal connection).
5. Francis Bacon (*Novum Organum*) and J. S. Mill (*System of Logic*) are the key names in inductive method.

**Rules**
- Strength rises with more instances, greater variety of instances, and identification of a causal link.
- One genuine contrary instance can overthrow a universal inductive generalisation.

**Worked example**
"Ramu, Shyam and Mohan, all students of this class, passed; so all students of this class passed" is imperfect induction. If the roll has only three students and all were checked it becomes perfect induction. "All swans are white" (European observation) was refuted by black swans in Australia: a single contrary case.

**Common errors**
- Calling a conclusion "certain" in induction.
- Confusing simple enumeration with scientific induction; the latter requires showing a causal link.

> **🧠 Mnemonic — kinds of induction**
> **PI → (SE, SI)**
> P — Perfect induction: all cases counted
> I — Imperfect induction, which splits into SE (Simple Enumeration) and SI (Scientific Induction)
> *Why it sticks:* "Perfect = Pretty much everything counted; Imperfect = Incomplete".

---

## Unit 2 — Propositions, Syllogism and Fallacies

### 2.1 Propositions

**Definition.** A **proposition** is a sentence expressing a judgement that is either true or false; it consists of a **subject** (S), a **copula** and a **predicate** (P). In logic the standard form is the **categorical proposition**.

**Key facts**
1. **Division by relation:** categorical (unconditional), hypothetical (if-then), disjunctive (either-or).
2. **The four standard forms (quality + quantity):**

| Letter | Form | Name | Distribution |
|---|---|---|---|
| A | All S is P | Universal Affirmative | S distributed, P undistributed |
| E | No S is P | Universal Negative | S and P both distributed |
| I | Some S is P | Particular Affirmative | neither distributed |
| O | Some S is not P | Particular Negative | P distributed only |

3. A term is **distributed** if the proposition says something about the whole of its denotation.
4. **Square of opposition:** contradictory (A–O, E–I): cannot both be true nor both false; contrary (A–E): cannot both be true, can both be false; sub-contrary (I–O): cannot both be false, can both be true; subalternation (A→I, E→O): truth passes downward, falsity passes upward.
5. **Immediate inferences:** *Conversion* (swap S and P), *Obversion* (change quality, negate predicate), *Contraposition* (obvert, convert, obvert).

| Original | Converse | Obverse |
|---|---|---|
| A: All S is P | I: Some P is S (per accidens) | E: No S is non-P |
| E: No S is P | E: No P is S (simple) | A: All S is non-P |
| I: Some S is P | I: Some P is S (simple) | O: Some S is not non-P |
| O: Some S is not P | cannot be converted validly | I: Some S is non-P |

**Rules**
- In conversion, no term may be distributed in the converse unless distributed in the original.
- Obversion is valid for all four forms and keeps quantity unchanged.

**Worked example**
Given "All men are mortal" (A). If true: "No men are mortal" (E) is false; "Some men are not mortal" (O) is false (contradictory); "Some men are mortal" (I) is true. Converse: "Some mortals are men". Obverse: "No men are non-mortal".

**Common errors**
- Converting A simply ("All P is S"), which is invalid.
- Treating "Some" as "only some"; in logic it means "at least one".
- Confusing contrary with contradictory.

> **🧠 Mnemonic — A, E, I, O**
> **AffIrmo / nEgO**
> A, I — from Latin *affIrmo* (I affirm): the two affirmative propositions
> E, O — from *nEgO* (I deny): the two negative propositions
> *Why it sticks:* the vowels of the Latin words sit in the same order, A-I then E-O.

> **🧠 Mnemonic — distribution**
> **"Universals do the Subject; Negatives do the Predicate"**
> A — subject distributed
> E — both distributed
> I — none distributed
> O — predicate distributed
> *Why it sticks:* universal propositions (A, E) cover their subject; negative ones (E, O) cover their predicate.

> **🧠 Mnemonic — conversion**
> **A→I, E stays E, I stays I, O out**
> A converts to I (limitation); E and I convert simply; O cannot be converted.
> *Why it sticks:* O is "Out".

> **🧠 Mnemonic — square of opposition**
> **Contradictories Can't both be true or false; Contraries Can't both be True; Sub-contraries Can't both be False**
> Contradictory: A–O, E–I
> Contrary: A–E
> Sub-contrary: I–O
> *Why it sticks:* the "Con-/Sub" prefix tells you where the "can't" falls: contraries on the top (true) edge, sub-contraries on the bottom (false) edge.

### 2.2 Syllogism

**Definition.** A **categorical syllogism** is a mediate deductive argument consisting of three categorical propositions — **major premise, minor premise, conclusion** — containing exactly three terms: **major term (P)**, **minor term (S)**, **middle term (M)**.

**Key facts**
1. The major term is the predicate of the conclusion; the minor term is the subject of the conclusion; the middle term appears in both premises but not in the conclusion.
2. **Figure** depends on the position of the middle term:

| Figure | Major premise | Minor premise |
|---|---|---|
| 1 | M–P | S–M |
| 2 | P–M | S–M |
| 3 | M–P | M–S |
| 4 | P–M | M–S |

3. **Mood** is the triple of letters (A, E, I, O) for major premise, minor premise and conclusion, e.g. AAA. Of the 64 possible moods in each figure, only 19 are valid across the four figures (4 + 4 + 6 + 5 = 19).
4. Valid moods: Fig 1: AAA, EAE, AII, EIO; Fig 2: EAE, AEE, EIO, AOO; Fig 3: AAI, IAI, AII, EAO, OAI, EIO; Fig 4: AAI, AEE, IAI, EAO, EIO. (Including weakened moods like AAI in Fig 1 would give 24.)

**Rules (general rules of the syllogism)**
1. Exactly three terms (no four terms).
2. The middle term must be distributed at least once.
3. No term distributed in the conclusion unless distributed in its premise.
4. No conclusion from two negative premises.
5. If one premise is negative the conclusion is negative, and vice versa.
6. No conclusion from two particular premises.
(Corollary: two affirmative premises give an affirmative conclusion; if one premise is particular the conclusion is particular.)

**Worked example**
All poets are sensitive (A). Some Assamese are poets (I). Therefore some Assamese are sensitive (I).
Major term: sensitive. Minor: Assamese. Middle: poets (M–P, S–M so Fig 1), mood AII. Middle is distributed in the major premise (subject of A). No term is distributed in the conclusion. Valid (Darii).

Testing an invalid one: All dogs are animals; all cats are animals; so all cats are dogs. Middle term "animals" is predicate of two A premises, never distributed: **fallacy of undistributed middle**.

**Common errors**
- Identifying the major premise by its position rather than by containing the major term.
- Forgetting that the *predicate of A* is undistributed.
- Counting weakened moods (AAI in Fig 1) as part of the 19.

> **🧠 Mnemonic — figures by middle term position**
> **Sub-Pre, Pre-Pre, Sub-Sub, Pre-Sub**
> Fig 1 — middle is Subject in major, Predicate in minor
> Fig 2 — Predicate in both
> Fig 3 — Subject in both
> Fig 4 — Predicate in major, Subject in minor
> *Why it sticks:* say it as a chant 1-2-3-4: "SP, PP, SS, PS".

> **🧠 Mnemonic — six rules of the syllogism**
> **Tiny Mice Do Not Nibble Pasta**
> T — Three terms only
> M — Middle term distributed at least once
> D — no illicit Distribution in the conclusion
> N — No two negative premises
> N — Negative premise gives Negative conclusion (and vice versa)
> P — no two Particular premises
> *Why it sticks:* a silly picture of mice refusing pasta.

> **🧠 Mnemonic — valid moods (medieval verse)**
> **Barbara, Celarent, Darii, Ferio** (Fig 1); **Cesare, Camestres, Festino, Baroco** (Fig 2); **Darapti, Disamis, Datisi, Felapton, Bocardo, Ferison** (Fig 3); **Bramantip, Camenes, Dimaris, Fesapo, Fresison** (Fig 4)
> The vowels of each name give the mood: Barbara = AAA, Celarent = EAE, Darii = AII, Ferio = EIO, Cesare = EAE, Camestres = AEE, Festino = EIO, Baroco = AOO, Darapti = AAI, Felapton = EAO, Bocardo = OAI, Bramantip = AAI, Camenes = AEE, Fesapo = EAO.
> *Why it sticks:* the names are a chant; vowels are the code.

### 2.3 Fallacies

**Definition.** A **fallacy** is an error in reasoning that makes an argument appear sound when it is not.

**Key facts**
1. **Formal (logical) fallacies** violate syllogism rules: undistributed middle (rule 2), illicit major, illicit minor (rule 3), four terms/ambiguous middle (rule 1), exclusive premises (rule 4), affirmative conclusion from a negative premise or negative from affirmatives (rule 5), particular premises (rule 6).
2. **Material (informal) fallacies:**
   - *Petitio principii* (begging the question) — assuming what is to be proved; includes circular reasoning.
   - *Ignoratio elenchi* (irrelevant conclusion) — proving something other than the point at issue.
   - *Argumentum ad hominem* — attacking the person, not the argument.
   - *Ad populum* — appeal to the crowd; *ad baculum* — appeal to force; *ad misericordiam* — appeal to pity; *ad ignorantiam* — "not disproved so true"; *ad verecundiam* — appeal to improper authority.
   - *Non causa pro causa / post hoc ergo propter hoc* — false cause.
   - *Complex question* — a question presupposing an unproved answer ("Have you stopped cheating?").
   - Fallacies of ambiguity: *equivocation* (word with two senses), *amphiboly* (ambiguous grammar), *composition* (what holds of parts must hold of the whole) and *division* (reverse).
   - *Accident* and *converse accident* — applying a general rule to a special case, or a special case generally.

**Rules**
Name the fallacy by identifying which rule or relevance condition is broken: form → formal; premises irrelevant, ambiguous, or assumed → material.

**Worked example**
"Ravi's plan for the school library must be wrong because he failed Maths." This is *ad hominem*: his Maths result is irrelevant to the library plan. "Nothing is better than wisdom; dry bread is better than nothing; so dry bread is better than wisdom" — the word "nothing" changes sense between premises (four terms), a fallacy of equivocation.

**Common errors**
- Saying a false conclusion proves a fallacy; fallacy lies in the reasoning, not the conclusion's falsity.
- Mixing *ad populum* (crowd) with *ad verecundiam* (authority).

> **🧠 Mnemonic — the "ad" arguments**
> **Man, People, Stick, Pity, Ignorance, Awe**
> Ad Hominem — to the man
> Ad Populum — to the people
> Ad Baculum — to the stick (force)
> Ad Misericordiam — to pity
> Ad Ignorantiam — to ignorance
> Ad Verecundiam — to (false) authority
> *Why it sticks:* each Latin word is replaced by a concrete picture in the same order.

> **🧠 Mnemonic — three formal fallacies of distribution**
> **MaMi**
> Ma — illicit Major (major term distributed in conclusion but not in premise)
> Mi — illicit Minor (minor term likewise)
> and the undistributed Middle is the third, "M" itself.
> *Why it sticks:* "Ma, Mi, M" — Major, Minor, Middle.

---

## Unit 3 — Symbolic Logic (Elements)

### 3.1 Symbols, variables and connectives

**Definition.** **Symbolic (mathematical) logic** replaces words by symbols so that the form of an argument can be examined without the ambiguity of ordinary language. A **statement variable** (p, q, r...) stands for any simple statement; a **truth-functional connective** builds compound statements whose truth depends only on the truth of the components.

**Key facts**
1. Connectives (notation varies by textbook; these are the common ones):

| Name | Symbol | Reading | Example |
|---|---|---|---|
| Negation | ~p | not p | ~p |
| Conjunction | p . q (or p ∧ q) | p and q | |
| Disjunction | p v q | p or q (inclusive) | |
| Implication (conditional) | p ⊃ q | if p then q | |
| Equivalence (biconditional) | p ≡ q | p if and only if q | |

2. In p ⊃ q, p is the **antecedent** and q the **consequent**.
3. Symbolising: "Rama is a student and Sita is a teacher" → p . q; "Unless he studies he fails" → ~p ⊃ q (or p v q).

**Rules (truth tables; T = true, F = false)**

| p | q | ~p | p . q | p v q | p ⊃ q | p ≡ q |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

- Conjunction is true only if both are true; disjunction is false only if both are false.
- Implication is false only when the antecedent is true and consequent false.
- Equivalence is true when both have the same truth value.

**Worked example**
Symbolise "If it rains, the match is cancelled": p = it rains, q = match cancelled → p ⊃ q. If it rains (T) and the match is not cancelled (F), the compound is F; every other combination leaves it T.

**Common errors**
- Treating "p ⊃ q" as "p causes q"; it is only a truth-functional relation.
- Reading "p v q" as exclusive or; in standard logic it is inclusive.
- Writing the converse (q ⊃ p) for the conditional.

> **🧠 Mnemonic — the five connectives**
> **No Cat Does It Easily**
> N — Negation
> C — Conjunction
> D — Disjunction
> I — Implication
> E — Equivalence
> *Why it sticks:* a cat that will not do things easily, in the order of the table.

> **🧠 Mnemonic — when a conditional lies**
> **"An if lies only when True leads to False"**
> p ⊃ q is false only for T ⊃ F; true in the other three rows.
> *Why it sticks:* a promise is broken only when the condition holds and the promised result fails.

### 3.2 Truth tables, tautology and validity

**Definition.** A **tautology** is a compound statement true under every assignment of truth values; a **contradiction** is false under every assignment; a **contingent** statement is true in some and false in others. An argument form is **valid** if no row makes all premises true and the conclusion false.

**Key facts**
1. Number of rows in a truth table for n variables = 2ⁿ.
2. Key equivalences: p ⊃ q ≡ ~p v q; De Morgan: ~(p . q) ≡ ~p v ~q and ~(p v q) ≡ ~p . ~q; contrapositive: p ⊃ q ≡ ~q ⊃ ~p; double negation: ~~p ≡ p.
3. Common valid forms: Modus Ponens (p ⊃ q, p ∴ q); Modus Tollens (p ⊃ q, ~q ∴ ~p); Hypothetical Syllogism (p ⊃ q, q ⊃ r ∴ p ⊃ r); Disjunctive Syllogism (p v q, ~p ∴ q).
4. Invalid forms: Affirming the Consequent (p ⊃ q, q ∴ p) and Denying the Antecedent (p ⊃ q, ~p ∴ ~q).

**Rules**
Method for validity: write all rows, mark premise columns and conclusion column; look for a row where all premises are T and conclusion F. If none, valid.

**Worked example**
Test p ⊃ q, q ∴ p. Row p = F, q = T: premise 1 (F ⊃ T) is T, premise 2 (q) is T, conclusion p is F. A counter-row exists, so the form is invalid (affirming the consequent). Test p v ~p: T in both rows, so it is a tautology (excluded middle).

**Common errors**
- Calling a conditional "valid" because its antecedent is false.
- Forgetting that Modus Tollens denies the consequent, not the antecedent.

> **🧠 Mnemonic — four valid argument forms**
> **MP-MT-HS-DS: "Men Pass, Men Thrive, Hard Study, Day-long Study"**
> MP — Modus Ponens (affirm the antecedent)
> MT — Modus Tollens (deny the consequent)
> HS — Hypothetical Syllogism (chain)
> DS — Disjunctive Syllogism (eliminate one alternative)
> *Why it sticks:* "Ponens = Puts (affirms), Tollens = Takes away (denies)".

---

## Unit 4 — Scientific Method and Causation (Mill's Methods)

### 4.1 Scientific method

**Definition.** **Scientific method** is the systematic procedure by which science discovers and establishes general laws, combining observation, experiment, hypothesis and verification.

**Key facts**
1. Steps: (i) observation of facts; (ii) formulating a **hypothesis**, a tentative explanation; (iii) deduction of consequences; (iv) **experiment/further observation**; (v) **verification**; (vi) generalisation into a law or theory.
2. **Observation** is the careful study of phenomena as they occur naturally; **experiment** is observation under controlled, artificially arranged conditions. Experiment allows isolation, variation and repetition.
3. A good hypothesis is conceivable, relevant to the facts, free of contradiction, testable (verifiable), and not in conflict with established laws.
4. Aids: classification, definition, analogy, measurement.
5. Induction and deduction both operate: induction forms the generalisation, deduction draws testable consequences.

**Rules**
A hypothesis is accepted only after verification; refuted if a consequence fails under controlled test.

**Worked example**
Observation: iron rusts faster in damp places. Hypothesis: moisture and oxygen cause rusting. Experiment: iron nails in dry air, boiled water (no oxygen), and moist air. Result: rust only in the third. Verification supports the hypothesis; generalise.

**Common errors**
- Treating a hypothesis as a proven law.
- Using observation and experiment as synonyms.

> **🧠 Mnemonic — steps of scientific method**
> **Only Honest Experts Verify Generalisations**
> O — Observation
> H — Hypothesis
> E — Experiment
> V — Verification
> G — Generalisation
> *Why it sticks:* the sentence itself states the ethic of science.

### 4.2 Causation

**Definition.** **Cause** is the sum total of conditions, positive and negative, which being present the effect invariably follows (J. S. Mill); **effect** is the consequent that invariably follows.

**Key facts**
1. Characteristics of a cause: **invariable** (always followed by the effect), **unconditional** (not dependent on other conditions beyond the total set), and **immediately antecedent** in time.
2. Mill: cause is the aggregate of **positive conditions** (presence of factors) and **negative conditions** (absence of preventing factors).
3. **Plurality of causes:** the same effect may be produced by different causes at different times (e.g. death by disease or accident).
4. **Intermixture of effects:** several causes acting together may blend effects.
5. **Aristotle's four causes:** material, formal, efficient, final (e.g. a statue: marble, shape, sculptor, purpose).
6. **Distinction between cause and condition:** in ordinary speech we single out one condition as the cause; in science the whole set of conditions together is the cause.
7. Hume's view: causation is only constant conjunction (regular succession) with no perceived necessary connection; Kant answered by making causality an a priori category (see Unit 5).

**Rules**
Law of Causation: every event has a cause; same cause, same effect.

**Worked example**
Fire caused by a short circuit. Positive conditions: spark, flammable material, oxygen. Negative conditions: absence of water/fire-fighting. Together = cause. Removing any one prevents the effect.

**Common errors**
- Reading time-sequence as cause (*post hoc* fallacy).
- Confusing cause with a single condition.

> **🧠 Mnemonic — Aristotle's four causes**
> **My Friends Eat Fruit**
> M — Material cause (what it is made of)
> F — Formal cause (its shape/essence)
> E — Efficient cause (who/what makes it)
> F — Final cause (its purpose)
> *Why it sticks:* the sentence preserves the standard order.

> **🧠 Mnemonic — features of a cause**
> **I-U-A (a "Cause is IUA")**
> I — Invariable
> U — Unconditional
> A — Antecedent (immediately before)
> *Why it sticks:* three letters, three requirements.

### 4.3 Mill's methods

**Definition.** **Mill's experimental methods** are five canons for discovering causal connections by eliminating irrelevant circumstances. They are Method of Agreement, Method of Difference, Joint Method of Agreement and Difference, Method of Concomitant Variation, Method of Residues.

**Key facts**
1. **Method of Agreement** — If two or more instances of the phenomenon under investigation have only one circumstance in common, that circumstance is the cause (or effect). *Canon:* "Whatever circumstance alone is common to all cases is the cause." It rests on elimination of the varying circumstances. Weakness: plurality of causes.
2. **Method of Difference** — If an instance where the phenomenon occurs and one where it does not agree in everything except one circumstance, present only in the first, that circumstance is the effect, cause or indispensable part of the cause. It is the most reliable (needs a controlled experiment); weakness: hard to ensure only one difference.
3. **Joint Method of Agreement and Difference** — Two sets of instances: positive set agrees only in one circumstance; negative set (where phenomenon is absent) agrees only in the absence of that circumstance; the circumstance is the cause. Used when Method of Difference is not applicable and where plurality of causes is suspected.
4. **Method of Concomitant Variation** — Whatever phenomenon varies in any manner whenever another varies in some particular manner is either cause or effect of that phenomenon or is connected to it through some fact of causation. Used for permanent causes that cannot be removed (e.g. tides and the moon).
5. **Method of Residues** — Subtract from any phenomenon the part known by previous inductions to be the effect of certain antecedents; the remainder is the effect of the remaining antecedents. Example: discovery of Neptune from perturbations in Uranus's orbit.
6. Methods of Agreement and Difference are the basic ones; the rest are developments (Mill himself regarded Difference as the most conclusive).

**Rules (symbolic scheme)**
Agreement: ABC→a, ADE→a, AFG→a ⇒ A is cause of a.
Difference: ABC→a, BC→(no a) ⇒ A is cause (or part of cause) of a.
Joint: ABC, ADE, AFG →a (positive); BC, DE, FG → no a (negative) ⇒ A is the cause.
Residues: ABC → abc, with B→b and C→c known ⇒ A is cause of a.

**Worked example**
Five people ate different dishes at a party and fell ill. The only dish all ate was salad: by Agreement, salad is the probable cause. Another person ate everything except the salad and was healthy: Difference now confirms salad (Joint method).

**Common errors**
- Applying Agreement as certain proof; it is vulnerable to plurality of causes.
- Mixing up the symbols: Difference has *two* instances, Agreement has *two or more*.

> **🧠 Mnemonic — Mill's five methods**
> **All Dogs Join Cheerful Runners**
> A — Agreement
> D — Difference
> J — Joint method of agreement and difference
> C — Concomitant variation
> R — Residues
> *Why it sticks:* a cheerful pack of dogs running together, in the textbook order.

---

## Unit 5 — Indian and Western Philosophical Systems

### 5.1 Schools: Indian systems

**Definition.** **Indian philosophy (darshana)** is the set of systems of reflection on self, world, knowledge and liberation. They are classified as **astika** (accepting the authority of the Vedas) and **nastika** (not accepting it).

**Key facts**
1. **Astika (orthodox) — six systems:**
   - **Nyaya** (Gautama): logic and epistemology; four pramanas; God inferred; liberation by right knowledge.
   - **Vaisheshika** (Kanada): atomistic metaphysics; categories (padarthas): substance, quality, action, generality, particularity, inherence (a seventh, non-existence, added later).
   - **Sankhya** (Kapila): dualism of **Purusha** (conscious self, many) and **Prakriti** (matter, with three gunas: sattva, rajas, tamas); the world evolves from Prakriti.
   - **Yoga** (Patanjali): practical path built on Sankhya; eight limbs (ashtanga): yama, niyama, asana, pranayama, pratyahara, dharana, dhyana, samadhi.
   - **Mimamsa** (Jaimini): ritual duty (dharma) from the Vedas.
   - **Vedanta** (Badarayana's Brahma Sutra; Upanishads): Brahman as ultimate reality. Shankara's Advaita (non-dualism; the world is *maya*; Atman = Brahman), Ramanuja's Vishishtadvaita (qualified non-dualism), Madhva's Dvaita (dualism).
2. **Nastika (heterodox):**
   - **Charvaka / Lokayata:** materialism; only perception is valid knowledge; no soul, no rebirth.
   - **Jainism** (Mahavira, 24th Tirthankara): anekantavada (many-sidedness), syadvada, soul (jiva) bound by karma; three jewels: right faith, right knowledge, right conduct.
   - **Buddhism** (Gautama Buddha): four noble truths; anatma and impermanence (kshanikavada); middle path. Schools: Sautrantika, Vaibhashika, Yogachara, Madhyamika.
3. Common ideas: karma, rebirth (except Charvaka), moksha as the goal (for Buddhism, nirvana).

**Rules**
Classification test: accepts Vedic authority → astika; rejects → nastika. Note: Sankhya and Mimamsa are astika though not theistic in the early forms; the test is the Vedas, not belief in God.

**Worked example**
Question: "Is Buddhism astika?" Answer: No. It rejects Vedic authority, so it is nastika even though it is spiritual. "Is Sankhya atheistic?" The classical Sankhya does not assign a creator role to God, yet it is astika.

**Common errors**
- Equating nastika with "atheist".
- Calling Vedanta and Mimamsa the same: Mimamsa (Purva) is about ritual; Vedanta (Uttara Mimamsa) is about Brahman.
- Placing Yoga under Nyaya; Yoga pairs with Sankhya, Vaisheshika with Nyaya.

> **🧠 Mnemonic — six astika systems (in pairs)**
> **Nice Vegetables Satisfy Young Minds Very much**
> N — Nyaya
> V — Vaisheshika
> S — Sankhya
> Y — Yoga
> M — Mimamsa
> V — Vedanta
> *Why it sticks:* the pairs Nyaya–Vaisheshika, Sankhya–Yoga, Mimamsa–Vedanta are the traditional allied pairs.

> **🧠 Mnemonic — three nastika systems**
> **CJB**
> C — Charvaka
> J — Jainism
> B — Buddhism
> *Why it sticks:* think of "CJB" as an initials-badge of the dissenters.

> **🧠 Mnemonic — Patanjali's eight limbs**
> **Yes, Nobody Ate Pizza; Pretty Dishes Delight Super**
> Y — Yama
> N — Niyama
> A — Asana
> P — Pranayama
> P — Pratyahara
> D — Dharana
> D — Dhyana
> S — Samadhi
> *Why it sticks:* a silly sentence in the fixed order.

### 5.2 Schools: Western systems

**Definition.** **Western philosophy** developed from the Greeks to the modern period; the main modern schools are **Rationalism** (reason is the chief source of knowledge), **Empiricism** (experience is the chief source), and **Criticism** (Kant's synthesis).

**Key facts**
1. **Greek:** Socrates (the examined life, dialectic), Plato (Theory of Forms), Aristotle (logic, four causes, ethics of the mean).
2. **Rationalists (Continental):** Descartes (*cogito ergo sum*, mind-body dualism, innate ideas); Spinoza (monism of one substance, God or Nature); Leibniz (monads, pre-established harmony).
3. **Empiricists (British):** Locke (mind as a *tabula rasa*, ideas from sensation and reflection); Berkeley (*esse est percipi*, subjective idealism); Hume (scepticism about causation and the self, impressions and ideas).
4. **Criticism:** Kant (*Critique of Pure Reason*) — knowledge needs both sense-content and categories of understanding; "Thoughts without content are empty, intuitions without concepts are blind"; distinction of phenomena and noumena.
5. Later movements: idealism (Hegel), pragmatism (James, Dewey), existentialism, logical positivism (listed here only as names; syllabus detail is not confirmed).

> ⚠️ Unverified — which modern movements the BSEB text actually covers beyond Rationalism, Empiricism and Criticism could not be confirmed.

**Rules**
Rationalism: knowledge is *a priori*, deductive, mathematics as model. Empiricism: knowledge is *a posteriori*, inductive, science as model.

**Worked example**
Question: "How does Locke differ from Descartes?" Locke denies innate ideas (the mind is a blank slate shaped by experience); Descartes holds that some ideas (God, self) are innate. Kant resolves it: experience supplies content, mind supplies form.

**Common errors**
- Placing Berkeley with the rationalists; he is an empiricist (though an idealist).
- Attributing *cogito* to Kant; it is Descartes.
- Treating Hume as a rationalist.

> **🧠 Mnemonic — rationalists and empiricists**
> **DSL rule by reason; LBH rule by experience**
> D, S, L — Descartes, Spinoza, Leibniz (Rationalists)
> L, B, H — Locke, Berkeley, Hume (Empiricists)
> *Why it sticks:* two three-letter sets, each in the order of the textbooks; "L" begins one name in each.

### 5.3 Ethics

**Definition.** **Ethics (moral philosophy)** is the normative study of human conduct — of right and wrong, good and bad, duty and virtue.

**Key facts**
1. **Indian ethics:**
   - **Purusharthas**: dharma (righteousness), artha (wealth), kama (desire), moksha (liberation); dharma regulates artha and kama and moksha is the highest end.
   - **Ashramas**: brahmacharya, grihastha, vanaprastha, sannyasa; varnashrama dharma.
   - **Karma** and **rita**; the Bhagavad Gita's **nishkama karma** (action without attachment to fruit).
   - **Buddhist ethics:** four noble truths (suffering exists, it has a cause, it can cease, there is a path); noble eightfold path (right view, intention, speech, action, livelihood, effort, mindfulness, concentration).
   - **Jain ethics:** five mahavratas — ahimsa, satya, asteya, brahmacharya, aparigraha — for monks; anuvratas for laity.
2. **Western ethics:**
   - **Teleological (consequentialist):** rightness depends on results. *Hedonism* (pleasure as the good; Epicurus); *Utilitarianism* (Bentham: greatest happiness of the greatest number; Mill: quality of pleasures differs).
   - **Deontological:** rightness depends on duty and principle. Kant's **categorical imperative**: act only on a maxim you can will to be a universal law; treat humanity as an end, never merely a means; a good will is the only unqualified good.
   - **Virtue ethics:** Aristotle's doctrine of the mean; good life = eudaimonia.
3. Branches: normative ethics, meta-ethics, applied ethics.

**Rules**
Kant: moral worth lies in the motive of duty, not in consequences. Utilitarian: right act = maximum overall happiness.

**Worked example**
A shopkeeper returns extra change. Utilitarian: honest dealing brings the greater good. Kantian: honesty is a duty regardless of gain. Gita: do it as duty without attachment to reward.

**Common errors**
- Equating "utilitarian" with selfishness; it counts everyone's pleasure.
- Confusing artha with moksha as the final purushartha.
- Listing five noble truths; there are four.

> **🧠 Mnemonic — Purusharthas**
> **DAKM — "Dharma Always Keeps Moksha"**
> D — Dharma
> A — Artha
> K — Kama
> M — Moksha
> *Why it sticks:* dharma keeps the middle two on track toward moksha.

> **🧠 Mnemonic — Buddha's four noble truths**
> **D-S-N-M: Dukkha, Samudaya, Nirodha, Marga**
> D — Dukkha (suffering exists)
> S — Samudaya (its cause is craving)
> N — Nirodha (it can cease)
> M — Marga (the path leads there)
> *Why it sticks:* a doctor's sequence: symptom, cause, cure possible, treatment.

> **🧠 Mnemonic — noble eightfold path**
> **Very Intelligent Students Always Learn Every Maths Concept**
> V — Right View
> I — Right Intention
> S — Right Speech
> A — Right Action
> L — Right Livelihood
> E — Right Effort
> M — Right Mindfulness
> C — Right Concentration
> *Why it sticks:* a sentence of eight words, one per limb.

> **🧠 Mnemonic — Jain five mahavratas**
> **A-S-A-B-A: Ahimsa, Satya, Asteya, Brahmacharya, Aparigraha**
> A — non-violence
> S — truth
> A — non-stealing
> B — celibacy / chastity
> A — non-possession
> *Why it sticks:* the chant "A-S-A-B-A".

### 5.4 Epistemology

**Definition.** **Epistemology** (theory of knowledge) inquires into the nature, sources, scope and validity of knowledge. In Indian thought the corresponding study is **pramana-shastra**: a **pramana** is a means of valid knowledge (*prama*).

**Key facts**
1. **Indian pramanas:** pratyaksha (perception), anumana (inference), upamana (comparison), shabda (testimony), arthapatti (postulation), anupalabdhi (non-apprehension).
2. Number accepted by school: Charvaka 1 (perception); Buddhists and Vaisheshika 2 (perception, inference); Sankhya and Yoga 3 (+ testimony); Nyaya 4 (+ comparison); Prabhakara Mimamsa 5 (+ postulation); Bhatta Mimamsa and Advaita Vedanta 6 (+ non-apprehension). Jains accept perception, inference and testimony in the main; consult text for variations.
3. **Anumana in Nyaya:** five-member syllogism: pratijna (proposition: the hill has fire), hetu (reason: because it has smoke), udaharana (example: wherever smoke, there is fire, as in the kitchen), upanaya (application: this hill has smoke), nigamana (conclusion: therefore it has fire). Basis: **vyapti** (universal concomitance between hetu and sadhya).
4. **Western sources:** Rationalism (reason), Empiricism (sense experience), Intuitionism, Kant's critical synthesis; authority and testimony.
5. **Theories of truth:** **correspondence** (truth matches fact), **coherence** (truth fits a consistent system), **pragmatic** (truth is what works).
6. **Theories of error (Indian):** e.g. Nyaya *anyathakhyati*, Advaita *anirvachaniyakhyati* — names only; detail not required at this level.

> ⚠️ Unverified — the depth to which the BSEB text treats the Indian theories of error and Jain epistemology could not be confirmed; the entries above are standard textbook summaries.

**Rules**
Valid knowledge requires correct source, truth of content and absence of doubt/error. Inference is valid only if vyapti is established.

**Worked example**
Seeing smoke on a hill and concluding fire: pratyaksha supplies smoke, anumana supplies fire via the remembered vyapti "wherever smoke, there fire". The five-member form states this as above. A Charvaka rejects it because vyapti cannot be established by perception alone.

**Common errors**
- Confusing pratyaksha with all sense experience; it includes the mind's direct apprehension too.
- Claiming Nyaya accepts six pramanas; it accepts four.
- Calling Hume a rationalist because he is sceptical.

> **🧠 Mnemonic — six pramanas**
> **Please Ask Uncle Sam About Anything**
> P — Pratyaksha (perception)
> A — Anumana (inference)
> U — Upamana (comparison)
> S — Shabda (testimony)
> A — Arthapatti (postulation)
> A — Anupalabdhi (non-apprehension)
> *Why it sticks:* the sentence follows the order of the list; numbers accepted grow from 1 (Charvaka) to 6 (Advaita).

> **🧠 Mnemonic — five members of the Nyaya syllogism**
> **Please Help Us Understand Nyaya**
> P — Pratijna
> H — Hetu
> U — Udaharana
> U — Upanaya
> N — Nigamana
> *Why it sticks:* the initials already spell the order, "P-H-U-U-N".

> **🧠 Mnemonic — theories of truth**
> **CCP**
> C — Correspondence (matches the facts)
> C — Coherence (fits the system)
> P — Pragmatic (works in practice)
> *Why it sticks:* "CCP" - Corresponds, Coheres, is Practical.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | direction of deduction and induction | DOWN / UP | D — Deduction goes Down from the general rule to the case; U — Induction goes Up from cases to a general rule |
| 2 | kinds of induction | PI → (SE, SI) | P — Perfect induction: all cases counted; I — Imperfect induction, which splits into SE (Simple Enumeration) and SI (Scientific Induction) |
| 3 | A, E, I, O | AffIrmo / nEgO | A, I — from Latin *affIrmo* (I affirm): the two affirmative propositions; E, O — from *nEgO* (I deny): the two negative propositions |
| 4 | distribution | "Universals do the Subject; Negatives do the Predicate" | A — subject distributed; E — both distributed; I — none distributed; O — predicate distributed |
| 5 | conversion | A→I, E stays E, I stays I, O out | A converts to I (limitation); E and I convert simply; O cannot be converted. |
| 6 | square of opposition | Contradictories Can't both be true or false; Contraries Can't both be True; Sub-contraries Can't both be False | Contradictory: A–O, E–I; Contrary: A–E; Sub-contrary: I–O |
| 7 | figures by middle term position | Sub-Pre, Pre-Pre, Sub-Sub, Pre-Sub | Fig 1 — middle is Subject in major, Predicate in minor; Fig 2 — Predicate in both; Fig 3 — Subject in both; Fig 4 — Predicate in major, Subject in minor |
| 8 | six rules of the syllogism | Tiny Mice Do Not Nibble Pasta | T — Three terms only; M — Middle term distributed at least once; D — no illicit Distribution in the conclusion; N — No two negative premises; N — Negative premise gives Negative conclusion (and vice versa); P — no two Particular premises |
| 9 | valid moods (medieval verse) | Barbara, Celarent, Darii, Ferio (Fig 1); Cesare, Camestres, Festino, Baroco (Fig 2); Darapti, Disamis, Datisi, Felapton, Bocardo, Ferison (Fig 3); Bramantip, Camenes, Dimaris, Fesapo, Fresison (Fig 4) | The vowels of each name give the mood: Barbara = AAA, Celarent = EAE, Darii = AII, Ferio = EIO, Cesare = EAE, Camestres = AEE, Festino = EIO, Baroco = AOO, Darapti = AAI, Felapton = EAO, Bocardo = OAI, Bramantip = AAI, Camenes = AEE, Fesapo = EAO |
| 10 | the "ad" arguments | Man, People, Stick, Pity, Ignorance, Awe | Ad Hominem — to the man; Ad Populum — to the people; Ad Baculum — to the stick (force); Ad Misericordiam — to pity; Ad Ignorantiam — to ignorance; Ad Verecundiam — to (false) authority |
| 11 | three formal fallacies of distribution | MaMi | Ma — illicit Major (major term distributed in conclusion but not in premise); Mi — illicit Minor (minor term likewise); and the undistributed Middle is the third, "M" itself. |
| 12 | the five connectives | No Cat Does It Easily | N — Negation; C — Conjunction; D — Disjunction; I — Implication; E — Equivalence |
| 13 | when a conditional lies | "An if lies only when True leads to False" | p ⊃ q is false only for T ⊃ F; true in the other three rows. |
| 14 | four valid argument forms | MP-MT-HS-DS: "Men Pass, Men Thrive, Hard Study, Day-long Study" | MP — Modus Ponens (affirm the antecedent); MT — Modus Tollens (deny the consequent); HS — Hypothetical Syllogism (chain); DS — Disjunctive Syllogism (eliminate one alternative) |
| 15 | steps of scientific method | Only Honest Experts Verify Generalisations | O — Observation; H — Hypothesis; E — Experiment; V — Verification; G — Generalisation |
| 16 | Aristotle's four causes | My Friends Eat Fruit | M — Material cause (what it is made of); F — Formal cause (its shape/essence); E — Efficient cause (who/what makes it); F — Final cause (its purpose) |
| 17 | features of a cause | I-U-A (a "Cause is IUA") | I — Invariable; U — Unconditional; A — Antecedent (immediately before) |
| 18 | Mill's five methods | All Dogs Join Cheerful Runners | A — Agreement; D — Difference; J — Joint method of agreement and difference; C — Concomitant variation; R — Residues |
| 19 | six astika systems (in pairs) | Nice Vegetables Satisfy Young Minds Very much | N — Nyaya; V — Vaisheshika; S — Sankhya; Y — Yoga; M — Mimamsa; V — Vedanta |
| 20 | three nastika systems | CJB | C — Charvaka; J — Jainism; B — Buddhism |
| 21 | Patanjali's eight limbs | Yes, Nobody Ate Pizza; Pretty Dishes Delight Super | Y — Yama; N — Niyama; A — Asana; P — Pranayama; P — Pratyahara; D — Dharana; D — Dhyana; S — Samadhi |
| 22 | rationalists and empiricists | DSL rule by reason; LBH rule by experience | D, S, L — Descartes, Spinoza, Leibniz (Rationalists); L, B, H — Locke, Berkeley, Hume (Empiricists) |
| 23 | Purusharthas | DAKM — "Dharma Always Keeps Moksha" | D — Dharma; A — Artha; K — Kama; M — Moksha |
| 24 | Buddha's four noble truths | D-S-N-M: Dukkha, Samudaya, Nirodha, Marga | D — Dukkha (suffering exists); S — Samudaya (its cause is craving); N — Nirodha (it can cease); M — Marga (the path leads there) |
| 25 | noble eightfold path | Very Intelligent Students Always Learn Every Maths Concept | V — Right View; I — Right Intention; S — Right Speech; A — Right Action; L — Right Livelihood; E — Right Effort; M — Right Mindfulness; C — Right Concentration |
| 26 | Jain five mahavratas | A-S-A-B-A: Ahimsa, Satya, Asteya, Brahmacharya, Aparigraha | A — non-violence; S — truth; A — non-stealing; B — celibacy / chastity; A — non-possession |
| 27 | six pramanas | Please Ask Uncle Sam About Anything | P — Pratyaksha (perception); A — Anumana (inference); U — Upamana (comparison); S — Shabda (testimony); A — Arthapatti (postulation); A — Anupalabdhi (non-apprehension) |
| 28 | five members of the Nyaya syllogism | Please Help Us Understand Nyaya | P — Pratijna; H — Hetu; U — Udaharana; U — Upanaya; N — Nigamana |
| 29 | theories of truth | CCP | C — Correspondence (matches the facts); C — Coherence (fits the system); P — Pragmatic (works in practice) |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/AS-Assam/AS_Class-12_Humanities-Arts.md`, section 3.6 (outline only; official unit list not retrieved).
- I. M. Copi and C. Cohen, *Introduction to Logic*; S. Chakravarti / standard Indian college texts on deductive and inductive logic (reference for syllogism, fallacies, Mill's methods).
- J. S. Mill, *A System of Logic*; Francis Bacon, *Novum Organum*.
- C. D. Sharma, *A Critical Survey of Indian Philosophy*; S. Radhakrishnan, *Indian Philosophy*; M. Hiriyanna, *Outlines of Indian Philosophy*.
- Bertrand Russell, *History of Western Philosophy*; W. K. Frankena, *Ethics*.
- Council-prescribed BSEB Logic and Philosophy textbook (not consulted; title unverified).
