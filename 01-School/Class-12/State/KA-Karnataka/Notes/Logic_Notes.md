---
notes_for: school|KA|Class-12|Humanities-Arts
board: KSEAB (DPUE)
level: Class 12 (II PUC) — Humanities/Arts
subject: Logic
textbook: Logic — II PUC, DPUE/KTBS
session: 2026-27
components: theory 80 + internal 20
mnemonic_count: 14
last_written: 2026-10-17
---

# Karnataka II PUC (Class 12) — Logic: Complete Study Notes
*Based on the syllabus in `../KA_Class-12_Humanities-Arts.md` §3.6*

## How to use these notes
Each of the seven units and every sub-topic in §3.6 has its own heading, in syllabus order. Symbols used: `~p` (not p), `p · q` (and), `p ∨ q` (or), `p ⊃ q` (if p then q), `p ≡ q` (p if and only if q), `∴` (therefore). T = true, F = false. 🧠 mnemonics are decoded below the trigger and collected in the Master List.

> ⚠️ Unverified — Logic is a board-specific subject; the DPUE text and the placement of units between I and II PUC could not be checked (the syllabus flags this). These notes teach the standard Copi-style content for each listed sub-topic. Notation (e.g., `·` vs `&`, `⊃` vs `→`) may differ from the prescribed text.

---

## Unit 1 — Symbolic Logic

### 1.1 The advantages of symbolisation

**Definition.** **Symbolisation** is the use of artificial symbols for statements and connectives to display the logical form of an argument.
**Key facts**
1. Advantages: removes the ambiguity and vagueness of ordinary language; shows logical form clearly; makes complex arguments short; allows mechanical testing of validity; makes it easier to see what follows from what.
2. Simple statements are represented by capital letters (p, q, r — *variables*); compound ones are built by connectives.
**Worked example.** "If it rains, the match is cancelled" → R ⊃ C.
**Common errors.** Supposing that symbols change the meaning of the argument; they reveal form only.

### 1.2 Truth-functional connectives — negation, conjunction, disjunction, implication and equivalence

**Definition.** A **truth-functional connective** forms a compound statement whose truth value depends only on the truth values of its components.
**Key facts**
1. **Negation (~p)**: reverses the value.
2. **Conjunction (p · q)**: true only if both true.
3. **Disjunction (p ∨ q)**: true if at least one true (inclusive); false only if both false.
4. **Implication/conditional (p ⊃ q)**: false only if p is true and q is false. p = antecedent, q = consequent.
5. **Equivalence/biconditional (p ≡ q)**: true when both have the same value.

| p | q | ~p | p·q | p∨q | p⊃q | p≡q |
|---|---|----|-----|-----|-----|-----|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

**Worked example.** Let p = "It is raining" (T), q = "I carry an umbrella" (F). p ⊃ q is F; p ∨ q is T; p · q is F.
**Common errors.** Believing that "p ⊃ q" is false whenever p is false; it is true then.

> **🧠 Mnemonic — when each connective is false**
> **"C-D-I-E"**: "Cats Dislike Icy Evenings"
> C — Conjunction is false unless both true
> D — Disjunction is false only if both false
> I — Implication is false only if T then F
> E — Equivalence is false when the values differ
> *Why it sticks:* remembering the single "false" case for each connective reconstructs the table.

### 1.3 Truth tables

**Definition.** A **truth table** lists all possible combinations of truth values of the component statements and the resulting value of the compound statement.
**Key facts**
1. For n variables there are **2ⁿ rows** (2 variables = 4; 3 = 8).
2. Fill variable columns systematically (TT, TF, FT, FF), then work from the innermost parentheses outwards.
3. The main connective's column gives the final result.
**Worked example.** Construct the table for ~(p · q).

| p | q | p·q | ~(p·q) |
|---|---|-----|--------|
| T | T | T | F |
| T | F | F | T |
| F | T | F | T |
| F | F | F | T |

**Common errors.** Starting from the main connective, or leaving rows out.

### 1.4 Tautology, contradiction and contingency

**Definition.** A **tautology** is a statement form true under all assignments; a **contradiction** is false under all; a **contingency** is true under some and false under others.
**Key facts**
1. Example tautology: p ∨ ~p (excluded middle). Example contradiction: p · ~p. Example contingency: p ⊃ q.
2. Two statements are **logically equivalent** if p ≡ q is a tautology (e.g., De Morgan's laws: ~(p · q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p · ~q).
**Worked example.** Classify p ⊃ (p ∨ q): rows: TT→T, TF→T, FT→T, FF→T; always true: a tautology.
**Common errors.** Calling a form "false" because it is false in one row.

> **🧠 Mnemonic — three kinds of statement form**
> **"T-C-C: All-True, All-False, Mixed"**
> Tautology — all rows true
> Contradiction — all rows false
> Contingency — mixed
> *Why it sticks:* "T" for true everywhere; "C" for contradicting everywhere; the other "C" for it depends ("contingent").

### 1.5 Testing the validity of arguments by the truth-table method

**Definition.** An argument is **valid** if it is impossible for all premises to be true and the conclusion false; an **invalid** argument has at least one row (a *counterexample*) where all premises are true and the conclusion is false.
**Key facts**
1. Symbolise; draw a truth table with columns for each premise and the conclusion; look for a row with all premises T and conclusion F.
2. Validity concerns form, not truth of premises. A valid argument with a false premise can have a false conclusion; validity does not guarantee truth.
**Worked example.** Test: p ⊃ q, p ∴ q (modus ponens).

| p | q | p⊃q | p | q |
|---|---|-----|---|---|
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | T | F | T |
| F | F | T | F | F |

The only row with both premises true is row 1, where q is T. No counterexample → **valid**.
**Common errors.** Declaring an argument invalid because its conclusion is false in the real world.

### 1.6 The shorter truth-table method

**Definition.** The **shorter (reductio) method** tries to assign values making all premises true and the conclusion false; if impossible, the argument is valid.
**Key facts**
1. Assume the conclusion false; assign values to make every premise true.
2. If a consistent assignment is found → invalid; if forced into a contradiction → valid.
**Worked example.** Test: p ⊃ q, ~q ∴ ~p. Make ~p false → p = T. ~q true → q = F. Then p ⊃ q = T ⊃ F = F, but the premise must be true: contradiction → **valid** (modus tollens).
**Common errors.** Stopping when the first assignment fails without trying the other forced values.

---

## Unit 2 — The Method of Deduction

### 2.1 Rules of inference — modus ponens, modus tollens, hypothetical syllogism, disjunctive syllogism, constructive dilemma, simplification, conjunction, addition

**Definition.** **Rules of inference** are elementary valid argument forms used to derive conclusions in a formal proof.
**Key facts**
1. **Modus Ponens (MP)**: p ⊃ q, p ∴ q.
2. **Modus Tollens (MT)**: p ⊃ q, ~q ∴ ~p.
3. **Hypothetical Syllogism (HS)**: p ⊃ q, q ⊃ r ∴ p ⊃ r.
4. **Disjunctive Syllogism (DS)**: p ∨ q, ~p ∴ q.
5. **Constructive Dilemma (CD)**: (p ⊃ q) · (r ⊃ s), p ∨ r ∴ q ∨ s.
6. **Simplification (Simp)**: p · q ∴ p.
7. **Conjunction (Conj)**: p, q ∴ p · q.
8. **Addition (Add)**: p ∴ p ∨ q.
**Worked example.** From "If A passes, he is happy" and "A is not happy", infer "A did not pass" by MT.
**Common errors.** Fallacy of affirming the consequent (p ⊃ q, q ∴ p) and denying the antecedent (p ⊃ q, ~p ∴ ~q) — both invalid.

> **🧠 Mnemonic — the eight rules**
> **"M-M-H-D-C-S-C-A"**: "Many Men Hate Dull Classes; Smart Children Attend"
> M — Modus ponens
> M — Modus tollens
> H — Hypothetical syllogism
> D — Disjunctive syllogism
> C — Constructive dilemma
> S — Simplification
> C — Conjunction
> A — Addition
> *Why it sticks:* the sentence follows the textbook order.

### 2.2 The rule of replacement

**Definition.** The **rule of replacement** lets one substitute a statement form by a logically equivalent one anywhere inside a line.
**Key facts**
1. **De Morgan (DM)**: ~(p · q) :: ~p ∨ ~q; ~(p ∨ q) :: ~p · ~q.
2. **Commutation (Com)**: p ∨ q :: q ∨ p; p · q :: q · p.
3. **Association (Assoc)**: p ∨ (q ∨ r) :: (p ∨ q) ∨ r.
4. **Distribution (Dist)**: p · (q ∨ r) :: (p · q) ∨ (p · r).
5. **Double Negation (DN)**: p :: ~~p.
6. **Transposition (Trans)**: p ⊃ q :: ~q ⊃ ~p.
7. **Material Implication (Impl)**: p ⊃ q :: ~p ∨ q.
8. **Material Equivalence (Equiv)**: p ≡ q :: (p ⊃ q) · (q ⊃ p).
9. **Exportation (Exp)**: (p · q) ⊃ r :: p ⊃ (q ⊃ r).
10. **Tautology (Taut)**: p :: p ∨ p; p :: p · p.
**Worked example.** From ~(A ∨ B) derive ~A · ~B by De Morgan.
**Common errors.** Applying inference rules to only part of a line (they work on whole lines); replacement rules can be used on parts.

> **🧠 Mnemonic — replacement rules**
> **"D-C-A-D-D-T-I-E-E-T"**: "Dogs Can Always Dig Deep Tunnels In Evening, Even Tonight"
> D — De Morgan
> C — Commutation
> A — Association
> D — Distribution
> D — Double negation
> T — Transposition
> I — Implication (material)
> E — Equivalence (material)
> E — Exportation
> T — Tautology
> *Why it sticks:* ten words, ten rules.

### 2.3 Formal proof of validity

**Definition.** A **formal proof** is a sequence of statements, each a premise or derived from earlier lines by a rule, ending in the conclusion; each step is justified.
**Key facts**
1. Layout: numbered lines; justification (rule + line numbers) on the right.
2. Strategy: work backwards from the conclusion; simplify conjunctions; use MP/MT to chain.
**Worked example.** Prove: 1. A ⊃ B  2. B ⊃ C  3. A ∴ C
4. A ⊃ C — 1, 2 HS
5. C — 4, 3 MP.
**Common errors.** Using a rule without its necessary premises, or skipping justifications.

### 2.4 Proof of invalidity

**Definition.** To show invalidity, assign truth values making all premises true and the conclusion false (a counterexample).
**Key facts**
1. Use the assignment method; present the values to be checked.
2. One counterexample is enough.
**Worked example.** Argument: A ⊃ B, B ∴ A. Take A = F, B = T. Premise 1: F ⊃ T = T. Premise 2: T. Conclusion A: F. Counterexample → **invalid** (affirming the consequent).
**Common errors.** Offering a case where premises are not all true.

---

## Unit 3 — Quantification Theory

### 3.1 Singular and general propositions

**Definition.** A **singular proposition** refers to a specific individual ("Socrates is mortal"); a **general proposition** refers to a class ("All men are mortal").
**Key facts**
1. Singular: symbolised with an individual constant (a, b, c): Ma.
2. General: introduces quantifiers; categorical forms A, E, I, O.
**Worked example.** "Rama is tall" → Tr (singular).
**Common errors.** Treating "Some men are tall" as singular.

### 3.2 The universal and existential quantifiers

**Definition.** The **universal quantifier (x)** or ∀x means "for all x"; the **existential quantifier (∃x)** means "there exists at least one x".
**Key facts**
1. Propositional function: Fx ("x is F") becomes a proposition when quantified or replaced by a constant.
2. Negation: ~(x)Fx ≡ (∃x)~Fx; ~(∃x)Fx ≡ (x)~Fx.
3. A: (x)(Fx ⊃ Gx); E: (x)(Fx ⊃ ~Gx); I: (∃x)(Fx · Gx); O: (∃x)(Fx · ~Gx).
**Worked example.** "No poets are rich" → (x)(Px ⊃ ~Rx).
**Common errors.** Using "·" with the universal quantifier or "⊃" with the existential one.

> **🧠 Mnemonic — four categorical forms**
> **"A-E-I-O" with symbols**
> A — All F are G: (x)(Fx ⊃ Gx)
> E — No F are G: (x)(Fx ⊃ ~Gx)
> I — Some F are G: (∃x)(Fx · Gx)
> O — Some F are not G: (∃x)(Fx · ~Gx)
> *Why it sticks:* Universal goes with the implication, Existential with the conjunction ("All ⊃, Some ·").

### 3.3 Translating propositions into quantified form

**Definition.** Translation means rendering English sentences as symbolic quantified formulas.
**Key facts**
1. Steps: identify subject class and predicate; decide universal or existential; choose the connective; define predicates.
2. "Only the brave deserve the fair" → (x)(Dx ⊃ Bx) (the "only" reverses the direction).
**Worked example.** "Every student of this college is intelligent" → (x)(Sx ⊃ Ix).
**Common errors.** Reversing "only" statements.

### 3.4 Proving validity in quantification theory

**Definition.** Validity is proved by instantiating quantified premises to individuals, applying propositional rules, then generalising.
**Key facts**
1. **Universal Instantiation (UI)**: (x)Fx ∴ Fa.
2. **Universal Generalisation (UG)**: Fa (for an arbitrary a) ∴ (x)Fx.
3. **Existential Instantiation (EI)**: (∃x)Fx ∴ Fa (a new name).
4. **Existential Generalisation (EG)**: Fa ∴ (∃x)Fx.
**Worked example.** All men are mortal; Socrates is a man ∴ Socrates is mortal.
1. (x)(Hx ⊃ Mx)  2. Hs  3. Hs ⊃ Ms — 1 UI  4. Ms — 3, 2 MP.
**Common errors.** Using EI with a name already used.

> **🧠 Mnemonic — four quantifier rules**
> **"UI, UG, EI, EG"**
> UI — From "all" go to one
> UG — From any arbitrary one go to "all"
> EI — From "some" name one new instance
> EG — From one go to "some"
> *Why it sticks:* the rule names list the order: universal first, then existential.

---

## Unit 4 — Scientific Method

### 4.1 The nature and steps of the scientific method

**Definition.** The **scientific method** is a systematic procedure for discovering and verifying truth about nature through observation, hypothesis, testing.
**Key facts**
1. Steps: identification of the problem → observation and collection of data → formulation of a hypothesis → deduction of consequences → verification (experiment) → generalisation or law/theory.
2. Characteristics: empirical, objective, systematic, repeatable, self-correcting.
3. Uses both **induction** and **deduction**.
**Worked example.** Observation: plants near a window grow taller → hypothesis (light helps) → experiment with controls → conclusion.
**Common errors.** Treating the scientific method as one fixed recipe.

> **🧠 Mnemonic — steps of scientific method**
> **"P-O-H-D-V-G"**: "Please Observe How Dogs Verify Gates"
> P — Problem
> O — Observation
> H — Hypothesis
> D — Deduction
> V — Verification
> G — Generalisation
> *Why it sticks:* a short sentence follows the six steps.

### 4.2 Observation and experiment

**Definition.** **Observation** — careful watching of events as they occur naturally; **experiment** — observation under controlled, artificially produced conditions.
**Key facts**
1. Observation: natural conditions; experiment: control, variation, isolation, repetition.
2. Experiment is preferred: can repeat, isolate causes, vary one factor. Observation is vital where experiment is impossible (astronomy).
**Worked example.** Studying an eclipse is observation; testing a medicine on groups is an experiment.
**Common errors.** Saying that experiment does not use observation.

### 4.3 Hypothesis — the conditions of a good hypothesis, and the role of hypothesis in enquiry

**Definition.** A **hypothesis** is a tentative explanation or supposition to be tested.
**Key facts**
1. **Conditions of a good hypothesis**: must be (i) conceivable and clear; (ii) **verifiable**; (iii) consistent with known facts and laws; (iv) free from self-contradiction; (v) capable of explaining the facts; (vi) not unnecessarily complex (simplicity/parsimony).
2. **Role**: guides observation, suggests experiments, organises facts, leads to laws and theories.
3. Types: working hypothesis, descriptive hypothesis, explanatory hypothesis.
**Worked example.** "Ghosts cause failures" is not testable — a poor hypothesis.
**Common errors.** Treating a hypothesis as a proven fact.

> **🧠 Mnemonic — conditions of a good hypothesis**
> **"V-C-C-E-S"**: "Very Clever Children Explain Simply"
> V — Verifiable
> C — Consistent with known facts
> C — Clear and conceivable
> E — Explanatory power
> S — Simple
> *Why it sticks:* clever children make plain hypotheses.

### 4.4 Explanation

**Definition.** **Explanation** is making clear why or how a fact occurs by relating it to a law, cause or general principle.
**Key facts**
1. Kinds: explanation by law (subsumption under general law), by cause, by theory. The unknown is explained through the known.
2. Scientific explanation reduces the unfamiliar to the familiar.
**Worked example.** Rusting explained by oxidation.
**Common errors.** Merely renaming a fact is no explanation.

### 4.5 The crucial experiment

**Definition.** A **crucial experiment** (Bacon's *instantia crucis*) is an experiment designed to decide between two rival hypotheses.
**Key facts**
1. If the result agrees with one, it must disagree with the other.
2. Example: Foucault's experiment on the speed of light in water (wave vs particle). Criticism (Duhem): no experiment can be perfectly crucial because other hypotheses remain possible.
**Worked example.** Pasteur's flask experiment against spontaneous generation.
**Common errors.** Believing that one experiment can finally settle theories.

### 4.6 Scientific laws

**Definition.** A **scientific law** is a universal statement of regularity in nature, established by induction and verification.
**Key facts**
1. Types: laws of coexistence and laws of succession; empirical and theoretical; causal vs statistical.
2. Features: universal, verified, explains and predicts.
3. Law vs theory vs hypothesis: hypothesis < theory < law (in degree of confirmation).
**Worked example.** Boyle's law (PV = constant).
**Common errors.** Calling laws "absolute" truths.

---

## Unit 5 — Mill's Methods and Causation

### 5.1 The law of causation

**Definition.** The **law of causation** states that every event has a cause: nothing happens without a cause; same cause, same effect.
**Key facts**
1. **Cause** (Mill): the sum total of conditions, positive and negative, that invariably and unconditionally precede the effect.
2. Features of cause: antecedent, invariable, unconditional, immediate.
3. Plurality of causes and intermixture of effects; the distinction between cause and condition.
**Worked example.** Fire needs fuel, oxygen and heat — all conditions together are the cause.
**Common errors.** Treating mere sequence (post hoc) as causation.

### 5.2 Mill's experimental methods — agreement, difference, joint method of agreement and difference, concomitant variation and residues, with their merits and demerits

**Definition.** **Mill's five methods** are canons of induction for finding causal connections.
**Key facts**
1. **Method of Agreement**: if two or more instances of a phenomenon have only one circumstance in common, that circumstance is the cause (or effect). *Demerit:* plurality of causes; relies on observation.
2. **Method of Difference**: if an instance where the phenomenon occurs and one where it does not differ in only one circumstance, that circumstance is the cause. *Merit:* strongest, uses experiment. *Demerit:* hard to get exactly one difference.
3. **Joint Method of Agreement and Difference**: combines both — a double use of Agreement, with a set of negative instances (absence of the circumstance, absence of the phenomenon). 
4. **Method of Concomitant Variation**: when a phenomenon varies in any manner whenever another varies, they are causally connected. *Use:* for permanent causes and quantity, e.g., temperature and mercury level. *Demerit:* may confuse common cause.
5. **Method of Residues**: subtract the known effects of known causes; the residue is the effect of the remaining antecedent. *Example:* discovery of Neptune, argon. *Demerit:* requires prior knowledge.
**Worked example (Agreement).** Several students fall sick after eating at different parties; the only common item is the ice cream → ice cream is the cause.
**Worked example (Difference).** Two identical bell jars, one with air, one without: sound is heard only with air → air is the cause of sound transmission.
**Common errors.** Saying that Agreement establishes certainty; it gives probable results.

> **🧠 Mnemonic — Mill's five methods**
> **"A-D-J-C-R": "A Dull Jumbo Can Run"
> A — Agreement (only one common circumstance)
> D — Difference (only one different circumstance)
> J — Joint method of agreement and difference
> C — Concomitant variation (varying together)
> R — Residues (what is left over)
> *Why it sticks:* the sentence in order; Agreement looks for sameness and Difference for the sole difference.

---

## Unit 6 — Probability and Analogy

### 6.1 Probability — meaning and elementary calculation

**Definition.** **Probability** is the measure of the likelihood of an event: P(E) = favourable cases / total equally likely cases.
**Key facts**
1. 0 ≤ P(E) ≤ 1; P(certain) = 1; P(impossible) = 0; P(E) + P(not E) = 1.
2. **Addition rule** (mutually exclusive): P(A or B) = P(A) + P(B). **Multiplication rule** (independent): P(A and B) = P(A) × P(B).
3. Logical (a priori) vs statistical (empirical) approaches.
**Worked example.** Probability of drawing an ace from a pack of 52 = 4/52 = 1/13. Probability of drawing an ace or a king = 8/52 = 2/13. Probability of two heads in two tosses = 1/2 × 1/2 = 1/4.
**Common errors.** Adding probabilities of events that are not mutually exclusive.

> **🧠 Mnemonic — probability rules**
> **"Or adds, And multiplies"**
> OR — add (exclusive events)
> AND — multiply (independent events)
> NOT — subtract from 1
> *Why it sticks:* three small verbs pair with three operations.

### 6.2 Analogical reasoning and the criteria for appraising analogies

**Definition.** **Analogy** is an inductive argument that two things similar in some respects will be similar in a further respect.
**Key facts**
1. Form: A has properties a, b, c, d; B has a, b, c; therefore B probably has d.
2. **Criteria for appraising an analogy** (Copi): (i) number of similarities (more is stronger); (ii) relevance of the similarities to the inferred property; (iii) number of differences (more weakens); (iv) strength of the conclusion (a modest claim is safer); (v) diversity of instances.
3. Argument from analogy is not conclusive; its conclusion is probable.
**Worked example.** Mars has air, water and seasons like the Earth, so it may have life; the conclusion is weak because the relevant differences are large.
**Common errors.** Counting quantity of similarities without relevance.

> **🧠 Mnemonic — appraising analogies**
> **"N-R-D-S-D"**: "Nice Roses Don't Stay Dry"
> N — Number of similarities
> R — Relevance
> D — Differences (count them)
> S — Strength of conclusion
> D — Diversity of instances
> *Why it sticks:* a short flower image in checking order.

---

## Unit 7 — Applied Logic

### 7.1 Fallacies in reasoning

**Definition.** A **fallacy** is an error in reasoning that makes an argument unsound.
**Key facts**
1. **Formal fallacies**: affirming the consequent; denying the antecedent; undistributed middle; illicit major/minor.
2. **Informal fallacies**: *Ad hominem* (against the man), *ad populum* (appeal to the crowd), *ad baculum* (force), *ad verecundiam* (false authority), *ad ignorantiam* (ignorance), petitio principii (begging the question), non sequitur, hasty generalisation, false cause (*post hoc ergo propter hoc*), accident, composition and division, equivocation, ignoratio elenchi (irrelevant conclusion), complex question.
**Worked example.** "You can't trust his budget plan because he is a failed cricketer" — ad hominem.
**Common errors.** Calling every false conclusion a fallacy; fallacies are faults of reasoning.

> **🧠 Mnemonic — "ad" fallacies**
> **"H-P-B-V-I"**: "Honest People Believe Very Intelligent" – ad Hominem, ad Populum, ad Baculum, ad Verecundiam, ad Ignorantiam
> H — ad hominem (attack the person)
> P — ad populum (everybody believes)
> B — ad baculum (threat)
> V — ad verecundiam (wrong authority)
> I — ad ignorantiam (not disproved, so true)
> *Why it sticks:* the five appeals in the usual textbook order.

### 7.2 The use of logic in law, science and everyday argument

**Definition.** **Applied logic** uses principles of reasoning in professions and daily life.
**Key facts**
1. **Law**: deductive application of statute to a case (major premise: the law; minor: facts; conclusion: verdict); precedent reasoning is analogical; evidence assessed inductively.
2. **Science**: hypotheses tested by deduction and induction.
3. **Everyday**: evaluating claims in the media, advertising, debates, and decisions; spotting fallacies.
**Worked example.** "Theft is punishable; X committed theft; so X is punishable" — a categorical syllogism.
**Common errors.** Treating persuasion as proof.

### 7.3 An elementary treatment of Indian logic (Nyaya) — the pramanas and the five-membered syllogism

**Definition.** **Nyaya**, founded by Gautama (Akshapada), is the Indian school of logic and epistemology.
**Key facts**
1. **Four pramanas** (means of valid knowledge): **pratyaksha** (perception), **anumana** (inference), **upamana** (comparison), **shabda** (verbal testimony).
2. **Five-membered syllogism (panchavayava)** for inference for others:
   - **Pratijna** (proposition): The hill has fire.
   - **Hetu** (reason): Because it has smoke.
   - **Udaharana** (example): Whatever has smoke has fire, like a kitchen.
   - **Upanaya** (application): This hill has smoke of that kind.
   - **Nigamana** (conclusion): Therefore the hill has fire.
3. Terms: **paksha** (minor term: hill), **sadhya** (major term: fire), **hetu/linga** (middle term: smoke), **vyapti** (universal concomitance).
4. Types of anumana: *purvavat, sheshavat, samanyatodrishta*.
**Worked example.** Apply the five members to "The sound is impermanent because it is produced, like a pot."
**Common errors.** Confusing Nyaya's five-member form with Aristotle's three-member syllogism.

> **🧠 Mnemonic — five members of the Nyaya syllogism**
> **"P-H-U-U-N"**: "Pretty Hens Usually Utter Noises"
> P — Pratijna (proposition)
> H — Hetu (reason)
> U — Udaharana (example)
> U — Upanaya (application)
> N — Nigamana (conclusion)
> *Why it sticks:* the funny sentence keeps the Sanskrit order.

> **🧠 Mnemonic — four pramanas**
> **"P-A-U-S"**: "Perception, Anumana, Upamana, Shabda"
> P — Pratyaksha (perception)
> A — Anumana (inference)
> U — Upamana (comparison)
> S — Shabda (testimony)
> *Why it sticks:* "PAUS" – the first letters pronounced as one word.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | when each connective is false | "C-D-I-E": "Cats Dislike Icy Evenings" | C — Conjunction is false unless both true · D — Disjunction is false only if both false · I — Implication is false only if T then F · E — Equivalence is false when the values differ |
| 2 | three kinds of statement form | "T-C-C: All-True, All-False, Mixed" | Tautology — all rows true · Contradiction — all rows false · Contingency — mixed |
| 3 | the eight rules | "M-M-H-D-C-S-C-A": "Many Men Hate Dull Classes; Smart Children Attend" | M — Modus ponens · M — Modus tollens · H — Hypothetical syllogism · D — Disjunctive syllogism · C — Constructive dilemma · S — Simplification · C — Conjunction · A — Addition |
| 4 | replacement rules | "D-C-A-D-D-T-I-E-E-T": "Dogs Can Always Dig Deep Tunnels In Evening, Even Tonight" | D — De Morgan · C — Commutation · A — Association · D — Distribution · D — Double negation · T — Transposition · I — Implication (material) · E — Equivalence (material) · E — Exportation · T — Tautology |
| 5 | four categorical forms | "A-E-I-O" with symbols | A — All F are G: (x)(Fx ⊃ Gx) · E — No F are G: (x)(Fx ⊃ ~Gx) · I — Some F are G: (∃x)(Fx · Gx) · O — Some F are not G: (∃x)(Fx · ~Gx) |
| 6 | four quantifier rules | "UI, UG, EI, EG" | UI — From "all" go to one · UG — From any arbitrary one go to "all" · EI — From "some" name one new instance · EG — From one go to "some" |
| 7 | steps of scientific method | "P-O-H-D-V-G": "Please Observe How Dogs Verify Gates" | P — Problem · O — Observation · H — Hypothesis · D — Deduction · V — Verification · G — Generalisation |
| 8 | conditions of a good hypothesis | "V-C-C-E-S": "Very Clever Children Explain Simply" | V — Verifiable · C — Consistent with known facts · C — Clear and conceivable · E — Explanatory power · S — Simple |
| 9 | Mill's five methods | "A-D-J-C-R": "A Dull Jumbo Can Run" | A — Agreement (only one common circumstance) · D — Difference (only one different circumstance) · J — Joint method of agreement and difference · C — Concomitant variation (varying together) · R — Residues (what is left over) |
| 10 | probability rules | "Or adds, And multiplies" | OR — add (exclusive events) · AND — multiply (independent events) · NOT — subtract from 1 |
| 11 | appraising analogies | "N-R-D-S-D": "Nice Roses Don't Stay Dry" | N — Number of similarities · R — Relevance · D — Differences (count them) · S — Strength of conclusion · D — Diversity of instances |
| 12 | "ad" fallacies | "H-P-B-V-I": "Honest People Believe Very Intelligent" – ad Hominem, ad Populum, ad Baculum, ad Verecundiam, ad Ignorantiam | H — ad hominem (attack the person) · P — ad populum (everybody believes) · B — ad baculum (threat) · V — ad verecundiam (wrong authority) · I — ad ignorantiam (not disproved, so true) |
| 13 | five members of the Nyaya syllogism | "P-H-U-U-N": "Pretty Hens Usually Utter Noises" | P — Pratijna (proposition) · H — Hetu (reason) · U — Udaharana (example) · U — Upanaya (application) · N — Nigamana (conclusion) |
| 14 | four pramanas | "P-A-U-S": "Perception, Anumana, Upamana, Shabda" | P — Pratyaksha (perception) · A — Anumana (inference) · U — Upamana (comparison) · S — Shabda (testimony) |

---

## Sources
- Parent syllabus: `../KA_Class-12_Humanities-Arts.md` §3.6.
- I. M. Copi and C. Cohen, *Introduction to Logic*; DPUE/KTBS *Logic — II PUC*; standard Indian-logic expositions (Nyaya Sutra of Gautama; Tarkasangraha of Annambhatta).
