---
notes_for: school|OD|Class-12|Science-PCM
board: CHSE Odisha
level: Class 12 (+2 Second Year)
subject: Chemistry
textbook: NCERT Chemistry Class XII Parts I & II; +2 Chemistry Vol-II (OSBTPP)
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-18
---

# CHSE Odisha Class 12 (PCM) — Chemistry: Complete Study Notes
*Based on the syllabus in `../OD_Class-12_Science-PCM.md` §3.2 · BFC PCMB (Rationalised) 2024*

## How to use these notes
Ten units, each notified sub-topic under its own `###`. Mnemonics appear in 🧠 blocks and are gathered in the Master List. Values follow NCERT.

---

## Unit 1 — Solutions

### 1.1 Types of solutions

**Definition.** A **solution** is a homogeneous mixture of two or more substances; the component in larger amount is the **solvent**.

**Key facts.** Nine types by physical state of solute/solvent (gas in gas — air; gas in liquid — soda; solid in liquid — salt water; solid in solid — alloys, etc.).

### 1.2 Expression of concentration of solutions of solids in liquids

**Rules**
- Mass % = (mass of solute / mass of solution) × 100
- Mole fraction xᵢ = nᵢ/Σn
- Molarity M = moles solute / L solution (temperature dependent)
- Molality m = moles solute / kg solvent (temperature independent)
- Normality etc. are not required.

**Worked example.** 5.85 g NaCl in 500 mL: n = 5.85/58.5 = 0.1; M = 0.1/0.5 = 0.2 M.

**Common errors.** Using solution volume for molality; kg vs g.

> **🧠 Mnemonic — Molarity vs molality**
> **"Molarity = Litre of solution; molaLity = Kg of soLvent"**
> M (capital) — Volume of solution; m (small) — mass of solvent
> *Why it sticks:* the "L" in molaLity, "K" for Kilogram of solvent; molarity changes with temperature, molality does not.

### 1.3 Raoult's law

**Definition.** For a solution of volatile liquids, partial pressure of each component = mole fraction × vapour pressure of the pure component: p_A = x_A p_A°. For a non-volatile solute: (p° − p)/p° = x_solute.

**Key facts.** Ideal solutions obey Raoult's law, ΔH_mix = 0, ΔV_mix = 0. Positive deviation (e.g. ethanol–acetone): weaker A–B interactions. Negative deviation (chloroform–acetone): stronger A–B.

**Worked example.** Pure p° = 100 kPa; x_solute = 0.1: p = 90 kPa.

### 1.4 Colligative properties

**Definition.** Properties depending on the number of solute particles, not their nature: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, osmotic pressure.

**Rules**
- ΔTb = Kb·m; ΔTf = Kf·m
- π = CRT (osmotic pressure)
- (p° − p)/p° = n₂/(n₁ + n₂)
- van't Hoff factor i: associate i < 1, dissociate i > 1; multiply right-hand sides by i.

### 1.5 Determination of molecular masses

**Rules.** M₂ = Kb × 1000 × w₂ / (ΔTb × w₁); similarly M₂ = Kf × 1000 × w₂/(ΔTf × w₁); M₂ = w₂RT/(πV).

**Worked example.** 1.8 g glucose in 100 g water, Kf = 1.86: m = 1.8/180 / 0.1 = 0.1; ΔTf = 0.186 K.

**Common errors.** Forgetting the van't Hoff factor for electrolytes.

> **🧠 Mnemonic — Four colligative properties**
> **"RED-O"**
> R — Relative lowering of vapour pressure
> E — Elevation of boiling point
> D — Depression of freezing point
> O — Osmotic pressure
> *Why it sticks:* a red "O" sign: all four depend on the *number* of particles.

---

## Unit 2 — Electrochemistry

### 2.1 Redox reactions

**Definition.** **Oxidation** = loss of electrons (↑ oxidation number); **reduction** = gain (↓).

> **🧠 Mnemonic — Redox**
> **OIL RIG**
> O — Oxidation Is Loss
> R — Reduction Is Gain (of electrons)
> *Why it sticks:* a well-known rig drilling for oil.

### 2.2 EMF of a cell

**Rules.** E°cell = E°cathode − E°anode (reduction potentials). Cell notation: anode ‖ cathode, e.g. Zn|Zn²⁺‖Cu²⁺|Cu, E° = +1.10 V.

### 2.3 Standard electrode potential

**Definition.** The potential of an electrode at 1 M, 1 bar, 298 K relative to the standard hydrogen electrode (SHE, 0.00 V). Higher E° ⇒ stronger oxidising agent.

### 2.4 Nernst equation and its application to chemical cells

**Rules.** E = E° − (0.059/n) log Q at 298 K. At equilibrium E = 0 and log K = nE°/0.059.

**Worked example.** Daniell cell, [Zn²⁺] = 0.1, [Cu²⁺] = 0.01: E = 1.10 − (0.059/2) log(10) = 1.07 V.

### 2.5 Relation between Gibbs energy change and cell EMF

**Rules.** ΔG° = −nFE°cell (F = 96500 C mol⁻¹). Spontaneous if E°cell > 0.

**Worked example.** E° = 1.10, n = 2: ΔG° = −2×96500×1.10 = −212.3 kJ mol⁻¹.

### 2.6 Conductance in electrolytic solutions

**Definition.** Conductance G = 1/R (siemens). Conductivity κ = G × (l/A) (S m⁻¹); cell constant = l/A.

### 2.7 Specific and molar conductivity

**Rules.** Λm = κ × 1000/M (S cm² mol⁻¹) = κ/c (SI).

### 2.8 Variation of conductivity with concentration

**Key facts.** κ decreases on dilution (fewer ions per volume); Λm increases on dilution (more dissociation). Strong electrolytes: Λm = Λ° − A√c; weak electrolytes rise steeply near zero concentration.

### 2.9 Kohlrausch's law

**Definition.** At infinite dilution, the limiting molar conductivity of an electrolyte is the sum of the individual limiting conductivities of its ions: Λ°m = ν₊λ°₊ + ν₋λ°₋.

**Application.** For weak electrolytes: Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl); degree of dissociation α = Λm/Λ°m.

### 2.10 Electrolysis and its laws (elementary idea)

**Rules.** Faraday I: m = ZIt. Faraday II: masses ∝ equivalent weights. 1 F = 96500 C deposits 1 gram-equivalent.

**Worked example.** Copper deposited by 2 A for 965 s: Q = 1930 C; mass = 63.5/2 × 1930/96500 = 0.635 g.

**Common errors.** Mixing up anode/cathode; in electrolytic cells anode is +, in galvanic it is −.

> **🧠 Mnemonic — Anode/cathode**
> **AN OX, RED CAT**
> An Ox — Anode = Oxidation
> Red Cat — Reduction at Cathode
> *Why it sticks:* a red cat and an ox: picture the animals at their electrodes.

---

## Unit 3 — Chemical Kinetics

### 3.1 Rate of reaction (average and instantaneous)

**Definition.** Rate = change in concentration per unit time. Average rate = Δ[R]/Δt; instantaneous = slope of tangent at time t. For aA → bB: rate = −(1/a)d[A]/dt = (1/b)d[B]/dt.

### 3.2 Factors affecting rate

**Key facts.** Concentration; temperature (rate roughly doubles for every 10 K rise; Arrhenius k = Ae^(−Ea/RT)); catalyst (lowers Ea, does not change ΔH or equilibrium).

### 3.3 Order and molecularity

**Definition.** **Order** = sum of powers of concentration terms in the rate law (experimental; may be 0, fraction). **Molecularity** = number of species colliding in an elementary step (integer, theoretical, 1–3).

**Common errors.** Taking the order from the stoichiometric coefficients.

### 3.4 Rate law and specific rate constant

**Rules.** rate = k[A]^m[B]^n. Units of k: (mol L⁻¹)^(1−n) s⁻¹.

**Worked example.** Doubling [A] triples? Rate rises 4× ⇒ order 2 in A.

### 3.5 Integrated rate equations and half-life (zero and first order)

**Rules**
- Zero order: [R] = [R]₀ − kt; t½ = [R]₀/2k.
- First order: k = (2.303/t) log([R]₀/[R]); t½ = 0.693/k (independent of concentration).

**Worked example.** k = 0.0693 min⁻¹ ⇒ t½ = 10 min; after 30 min fraction left = (½)³ = 1/8.

> **🧠 Mnemonic — Half-life dependence**
> **"Zero depends, First is Free"**
> Zero order: t½ ∝ [R]₀
> First order: t½ independent of concentration
> *Why it sticks:* first order is "free" of concentration.

---

## Unit 4 — d- and f-Block Elements

### 4.1 General introduction

**Definition.** d-block: elements whose last electron enters a (n−1)d orbital (groups 3–12). **Transition elements** have incomplete d subshell in atom or in common ions (Zn, Cd, Hg are not typical).

### 4.2 Electronic configuration

**Key facts.** General (n−1)d¹⁻¹⁰ns¹⁻². Exceptions: Cr 3d⁵4s¹, Cu 3d¹⁰4s¹ (half/full-filled stability).

### 4.3 Occurrence and characteristics of transition metals

**Key facts.** Hard, high melting points (strong metallic bonding by both ns and (n−1)d electrons), good conductors, form alloys, variable oxidation states.

### 4.4 General trends in first-row transition metals

**Key facts**
1. Metallic character: all are metals.
2. Ionisation enthalpy: gradual rise across the series.
3. Oxidation states: variable; Mn shows +2 to +7; maximum at Mn.
4. Ionic radii: decrease across series (poor shielding by d electrons).
5. Colour: d–d transitions in partly filled d (Cu²⁺ blue, Fe³⁺ yellow-brown, Zn²⁺ colourless).
6. Catalytic property: variable oxidation states and surfaces (Fe in Haber, V₂O₅ in contact process, Ni in hydrogenation).
7. Magnetic properties: μ = √[n(n+2)] BM.
8. Interstitial compounds: small atoms (H, C, N) in lattice voids — hard, non-stoichiometric.
9. Alloy formation: similar radii (brass, bronze, steel).

**Worked example.** Mn²⁺ (d⁵, n = 5): μ = √35 = 5.92 BM.

> **🧠 Mnemonic — First-row transition series**
> **"Scandalous Tigers Visit Chemistry Mansions For Cool Nutty Cats Zoos"**
> Sc Ti V Cr Mn Fe Co Ni Cu Zn
> *Why it sticks:* a goofy order story that follows the 3d series.

### 4.5 f-block elements — general electronic configuration and oxidation states

**Key facts.** Lanthanoids (4f): [Xe]4f¹⁻¹⁴5d⁰⁻¹6s²; common +3, also +2 (Eu), +4 (Ce). Actinoids (5f): more oxidation states (+3 to +7), radioactive. **Lanthanoid contraction**: gradual decrease in size across the series from poor shielding by 4f electrons.

---

## Unit 5 — Coordination Compounds

### 5.1 Introduction

**Definition.** Compounds in which a central metal atom/ion is bound to ligands by coordinate bonds, e.g. [Co(NH₃)₆]Cl₃ (the complex ion is in the square bracket).

### 5.2 Ligands

**Definition.** Ions/molecules donating electron pairs to the central metal. Classes: unidentate (Cl⁻, NH₃), didentate (en, ox²⁻), polydentate (EDTA, hexadentate), ambidentate (NO₂⁻/ONO⁻, SCN⁻/NCS⁻).

### 5.3 Coordination number

**Definition.** Number of ligand donor atoms bonded to the central metal (commonly 4 or 6).

### 5.4 Colour, magnetic properties and shapes

**Key facts.** Coordination number 4: tetrahedral (sp³) or square planar (dsp²); 6: octahedral (d²sp³ inner / sp³d² outer). Colour from d–d transitions; magnetism by unpaired electrons.

### 5.5 IUPAC nomenclature of mononuclear coordination compounds

**Rules.** Cation first; ligands in alphabetical order, then metal; oxidation state in Roman numerals; anionic ligands end in -o; for anionic complexes metal ends in -ate.

**Worked example.** [Co(NH₃)₅Cl]Cl₂ = pentaamminechloridocobalt(III) chloride.

> **🧠 Mnemonic — Naming complexes**
> **"Ligands Alphabetical, Metal Then Roman"**
> L — Ligands (alphabetical)
> M — Metal
> R — oxidation state in Roman numerals
> *Why it sticks:* the order of the name is the order of the words.

### 5.6 Bonding — Werner's theory

**Key facts.** Metals show **primary valence** (oxidation state, ionisable) and **secondary valence** (coordination number, non-ionisable, directional).

### 5.7 Valence bond theory

**Key facts.** Ligand lone pairs fill hybrid orbitals of the metal: [Fe(CN)₆]⁴⁻ d²sp³ diamagnetic; [FeF₆]³⁻ sp³d² paramagnetic (5 unpaired). Strong field ligands force pairing.

### 5.8 Structure and stereoisomerism

**Key facts.** Geometrical (cis/trans in [Pt(NH₃)₂Cl₂], fac/mer in MA₃B₃) and optical isomerism ([Co(en)₃]³⁺). Structural: linkage, ionisation, coordination, hydrate.

---

## Unit 6 — Haloalkanes and Haloarenes

### 6.1 Haloalkanes — nomenclature

**Rules.** Common: alkyl halide; IUPAC: halo-substituent on alkane, lowest locant (2-chlorobutane). Classified as primary, secondary, tertiary.

### 6.2 Nature of the C–X bond

**Key facts.** Polar (X more electronegative); bond length increases and bond enthalpy decreases F → I.

### 6.3 Physical properties

**Key facts.** Higher boiling points than hydrocarbons (dipole interactions), insoluble in water, boiling point rises with halogen size and falls with branching.

### 6.4 Chemical properties

**Key facts.** Nucleophilic substitution (aq. KOH → alcohol; AgCN → isocyanide; KCN → cyanide), elimination (alc. KOH, Saytzeff's rule), reaction with Mg (Grignard reagent), Wurtz reaction.

### 6.5 Optical rotation

**Definition.** A carbon with four different groups is **chiral**; its enantiomers rotate plane-polarised light equally in opposite directions (+/−); a 50:50 mixture is **racemic** (inactive).

### 6.6 Mechanism of substitution reactions

**Key facts.** **SN2:** one step, backside attack, inversion of configuration, 1° > 2° > 3°. **SN1:** two steps via carbocation, racemisation, 3° > 2° > 1°.

> **🧠 Mnemonic — SN1 vs SN2**
> **"SN1 = 1 step? No — 2 steps; SN2 = 2 molecules, 1 step"**
> SN1: rate depends on one species [RX]; goes via carbocation
> SN2: rate depends on two species; single concerted step
> *Why it sticks:* the number refers to molecules in the rate-determining step.

### 6.7 Haloarenes/haloalkenes — nature of the C–X bond

**Key facts.** Resonance gives partial double-bond character; C–X is shorter and stronger than in haloalkanes; sp² carbon is more electronegative.

### 6.8 Substitution reactions (haloarenes)

**Key facts.** Nucleophilic substitution is difficult (needs electron-withdrawing groups in o/p positions, e.g. 2,4-dinitrochlorobenzene); electrophilic substitution is o,p-directing but deactivating.

---

## Unit 7 — Alcohols, Phenols and Ethers

### 7.1 Alcohols — nomenclature

**Rules.** Replace -e of alkane with -ol; classify 1°, 2°, 3°. Example: CH₃CH(OH)CH₃ = propan-2-ol.

### 7.2 Methods of preparation

**Key facts.** Hydration of alkenes; hydroboration–oxidation; reduction of aldehydes/ketones (NaBH₄, LiAlH₄); Grignard reagent + carbonyl.

### 7.3 Physical and chemical properties (primary alcohols only)

**Key facts.** High boiling point (H-bonding). Reactions: with Na (H₂), esterification, oxidation (PCC → aldehyde; KMnO₄ → acid), reaction with HX (Lucas test: 3° fastest).

### 7.4 Mechanism of dehydration

**Key facts.** Conc. H₂SO₄ at 443 K gives alkene (protonation → carbocation → loss of H⁺); at 413 K ether. Ease: 3° > 2° > 1°.

### 7.5 Phenols — nomenclature

**Key facts.** Hydroxybenzene (phenol); cresols; catechol, resorcinol, quinol.

### 7.6 Methods of preparation (phenols)

**Key facts.** From chlorobenzene (Dow's process), cumene (industrial, also gives acetone), benzene sulphonic acid, diazonium salts.

### 7.7 Physical and chemical properties

**Key facts.** H-bonded, moderately soluble. Reactions of –OH (with Na, esterification) and ring (halogenation, nitration, Kolbe's reaction, Reimer–Tiemann).

### 7.8 Acidic nature of phenol

**Key facts.** Phenoxide ion stabilised by resonance ⇒ phenol (pKa ≈ 10) more acidic than alcohols, less than carboxylic acids. Electron-withdrawing groups (–NO₂) increase acidity.

### 7.9 Electrophilic substitution reactions

**Key facts.** –OH is activating, o/p directing: bromine water → 2,4,6-tribromophenol; dilute HNO₃ → o- and p-nitrophenol; conc. HNO₃ → picric acid.

### 7.10 Uses of phenols

**Key facts.** Disinfectants, bakelite, dyes, drugs (aspirin precursor), antiseptics.

### 7.11 Ethers — nomenclature, preparation, properties, uses

**Key facts.** R–O–R′; Williamson synthesis RONa + R′X (primary halide); lower boiling than alcohols (no H-bond); cleavage by HI; uses: solvents, anaesthetic (diethyl ether).

> **🧠 Mnemonic — Order of acidity**
> **"Carboxylic > Phenol > Water > Alcohol"**
> CPWA: "Cats Prefer Warm Afternoons"
> *Why it sticks:* the initials give the sentence; resonance stabilisation falls left to right.

---

## Unit 8 — Aldehydes, Ketones and Carboxylic Acids

### 8.1 Nomenclature

**Rules.** Aldehydes -al (methanal, ethanal); ketones -one (propanone); acids -oic acid (ethanoic acid).

### 8.2 Nature of the carbonyl group

**Key facts.** C=O is polar (C δ+, O δ−), sp² carbon, planar; nucleophiles attack carbon.

### 8.3 Methods of preparation

**Key facts.** Aldehydes: oxidation of 1° alcohol (PCC), Rosenmund reduction, Stephen reaction; ketones: oxidation of 2° alcohols, Friedel–Crafts acylation; acids: oxidation of 1° alcohols/aldehydes, hydrolysis of nitriles.

### 8.4 Physical and chemical properties

**Key facts.** Aldehydes more reactive than ketones. Tests: Tollens' (silver mirror), Fehling's (red Cu₂O) — given by aldehydes only; iodoform test for CH₃CO– groups; Cannizzaro reaction (no α-H, with conc. alkali); aldol condensation (α-H).

### 8.5 Mechanism of nucleophilic addition

**Key facts.** Nu⁻ attacks C=O carbon → tetrahedral alkoxide → protonation. Reactivity: HCHO > RCHO > RCOR′ (steric and electronic).

> **🧠 Mnemonic — Reactivity toward nucleophilic addition**
> **"Formaldehyde First, Ketone Last"**
> HCHO > CH₃CHO > CH₃COCH₃
> *Why it sticks:* the smallest, least crowded carbonyl goes first.

### 8.6 Reactivity of alpha hydrogen

**Key facts.** α-H is acidic (carbanion/enolate resonance-stabilised); gives aldol, halogenation (haloform).

### 8.7 Uses (aldehydes/ketones)

**Key facts.** Formalin (preservative), acetone (solvent), vanillin (flavour), benzaldehyde (perfume).

### 8.8 Carboxylic acids — nomenclature and acidic nature

**Key facts.** Carboxylate ion stabilised by resonance: acids stronger than phenols; pKa ≈ 4–5. Electron-withdrawing groups (–Cl) strengthen; electron-donating (–CH₃) weaken.

### 8.9 Methods of preparation

**Key facts.** Oxidation of alcohols, aldehydes; hydrolysis of nitriles/amides; Grignard + CO₂; side-chain oxidation of alkylbenzenes (KMnO₄).

### 8.10 Physical and chemical properties

**Key facts.** Dimerise by H-bonding (high boiling); reactions: salt formation, esterification (with alcohol, H⁺), acid chloride (SOCl₂), anhydride, reduction by LiAlH₄, HVZ halogenation, decarboxylation.

### 8.11 Uses (carboxylic acids)

**Key facts.** Methanoic acid (rubber, leather), ethanoic acid (vinegar, solvent), benzoic acid (preservative), fatty acids (soaps).

---

## Unit 9 — Amines

### 9.1 Nomenclature and classification

**Key facts.** Primary, secondary, tertiary by number of alkyl/aryl substitutions on N; named alkanamine (ethanamine) or alkylamine; aniline is the aryl amine.

### 9.2 Structure

**Key facts.** N is sp³ with a lone pair, pyramidal; C–N–C angle ≈ 108°.

### 9.3 Methods of preparation

**Key facts.** Reduction of nitro compounds/nitriles/amides; ammonolysis of alkyl halides; Gabriel phthalimide synthesis (pure 1° amines); Hoffmann bromamide degradation (one carbon fewer).

### 9.4 Physical properties

**Key facts.** 1° and 2° form H-bonds; solubility falls as hydrocarbon part grows; boiling point 1° > 2° > 3°.

### 9.5 Chemical properties

**Key facts.** Basic (lone pair). In aqueous solution basicity: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ > aniline. Reactions: alkylation, acylation, carbylamine test (1° only), Hinsberg's test, with HNO₂, electrophilic substitution of aniline (brominates to 2,4,6-tribromoaniline).

> **🧠 Mnemonic — Carbylamine test**
> **"Carbyl = One (primary) only"**
> RNH₂ + CHCl₃ + KOH → foul-smelling isocyanide
> *Why it sticks:* only the lone "1°" amine gives the nasty smell.

### 9.6 Uses of amines

**Key facts.** Dyes, drugs, polymers (nylon), insecticides.

### 9.7 Diazonium salts — preparation

**Key facts.** ArNH₂ + NaNO₂ + HCl at 273–278 K → ArN₂⁺Cl⁻ (diazotisation); unstable above 5 °C.

### 9.8 Chemical reactions of diazonium salts

**Key facts.** Replacement by Cl, Br, CN (Sandmeyer; Gattermann), I, F (Balz–Schiemann), OH, H; coupling with phenol/aniline to form azo dyes (orange/red).

### 9.9 Importance in synthetic organic chemistry

**Key facts.** Route to halides, nitriles, phenols and azo dyes that cannot be made directly from benzene.

---

## Unit 10 — Biomolecules

### 10.1 Carbohydrates — classification

**Definition.** Polyhydroxy aldehydes/ketones or their derivatives. **Aldoses** (glucose), **ketoses** (fructose). Classes: mono-, oligo-, polysaccharides.

### 10.2 Monosaccharides — glucose and fructose

**Key facts.** Glucose C₆H₁₂O₆ is an aldohexose; cyclic pyranose structure with α and β anomers; fructose is a ketohexose (furanose). Glucose reacts with Br₂ water → gluconic acid; with HNO₃ → saccharic acid.

### 10.3 D–L configuration

**Key facts.** Based on the –OH on the penultimate carbon relative to glyceraldehyde: D (right), L (left). Natural glucose is D(+).

### 10.4 Oligosaccharides — sucrose, lactose, maltose

**Key facts.** Sucrose = glucose + fructose (α-1,2 link; non-reducing, invert sugar after hydrolysis); lactose = galactose + glucose (milk); maltose = glucose + glucose (α-1,4; reducing).

> **🧠 Mnemonic — Disaccharides**
> **"Sucrose = G+F, Lactose = Ga+G, Maltose = G+G"**
> Su — Glucose + Fructose
> La — Galactose + Glucose
> Ma — Glucose + Glucose
> *Why it sticks:* "Sue loves GF, Lacy loves Gag, Mal loves G".

### 10.5 Importance of carbohydrates

**Key facts.** Energy (starch, glycogen), structure (cellulose), nucleic acid sugars (ribose, deoxyribose), fibre.

### 10.6 Proteins — amino acids and peptide bond

**Key facts.** α-amino acids (NH₂ and COOH on same carbon); zwitterions; essential vs non-essential. **Peptide bond**: –CO–NH– formed by condensation.

### 10.7 Polypeptides and proteins

**Key facts.** Structure levels: primary (sequence), secondary (α-helix, β-sheet), tertiary (folding), quaternary (subunits). Fibrous vs globular.

### 10.8 Denaturation of proteins

**Definition.** Loss of secondary/tertiary structure (and biological activity) by heat, pH or chemicals, with primary structure intact (boiling an egg).

### 10.9 Enzymes

**Key facts.** Biocatalysts (proteins) with lock-and-key specificity; ending -ase; temperature and pH optimum.

### 10.10 Hormones (elementary idea, excluding structure)

**Key facts.** Chemical messengers: insulin, thyroxine, adrenaline, steroids, testosterone, oestrogen.

### 10.11 Vitamins — classification and functions

**Key facts.** Fat-soluble: A, D, E, K; water-soluble: B-complex and C. Deficiency: A — night blindness; B₁ — beriberi; C — scurvy; D — rickets; K — blood-clotting defect; B₁₂ — pernicious anaemia.

> **🧠 Mnemonic — Fat-soluble vitamins**
> **"KADE"**
> K, A, D, E
> *Why it sticks:* sounds like "cade" — the four that dissolve in fat; all others (B, C) are water-soluble.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Molarity vs molality | molaLity = Kg soLvent | Molarity: per L solution; molality: per kg solvent |
| 2 | Colligative properties | RED-O | Relative lowering, Elevation, Depression, Osmotic |
| 3 | Redox | OIL RIG | Oxidation Is Loss, Reduction Is Gain |
| 3b | Electrodes | AN OX, RED CAT | Anode-Oxidation, Reduction-Cathode |
| 4 | Half-life | Zero depends, First is Free | t½ ∝ [R]₀ for zero; independent for first |
| 5 | First-row transition series | Scandalous Tigers Visit… | Sc Ti V Cr Mn Fe Co Ni Cu Zn |
| 6 | Naming complexes | Ligands Alphabetical, Metal Then Roman | Order in a name |
| 7 | SN1 vs SN2 | Molecules in the RDS | SN1 unimolecular; SN2 bimolecular |
| 8 | Acidity order | Cats Prefer Warm Afternoons | Carboxylic > Phenol > Water > Alcohol |
| 9 | Carbonyl reactivity | Formaldehyde First, Ketone Last | HCHO > RCHO > RCOR′ |
| 10 | Carbylamine test | Carbyl = One | Only 1° amines |
| 11 | Disaccharides | G+F, Ga+G, G+G | Sucrose, Lactose, Maltose |
| 12 | Fat-soluble vitamins | KADE | K, A, D, E |

---

## Sources
NCERT Chemistry Class XII Parts I & II; +2 Chemistry Vol-II (OSBTPP); CHSE Odisha BFC PCMB (Rationalised) 2024; parent syllabus `../OD_Class-12_Science-PCM.md` §3.2.
