---
notes_for: school|TR|Class-12|Science-PCM
board: TBSE
level: Class 12 (Higher Secondary, Science stream PCM)
subject: Physics
textbook: Physics, Class XII, Parts I and II (NCERT / SCERT, rationalised edition) with the NCERT Laboratory Manual of Physics for Class XII
session: 2026-27
mnemonic_count: 17
last_written: 2026-10-19
---

# Tripura (TBSE) Class 12 Science-PCM — Physics: Complete Study Notes
*Based on the syllabus in `../TR_Class-12_Science-PCM.md` §3.1 · Textbook: Physics, Class XII, Parts I and II (NCERT / SCERT)*

## How to use these notes
Nine units covering the fourteen chapters of the rationalised NCERT text. Every sub-topic printed in TBSE's unit-wise list has its own `###`. Each runs Definition, Key facts, Rules (formulas with symbols and SI units), Worked example (arithmetic shown), Common errors and, where there is a list or sequence, a mnemonic block with its decoding. All mnemonics are collected in the Master List at the end, followed by notes on the practical list. Items TBSE marks "qualitative only", "statement only" or "no derivation" are given at that depth; derivations are not required there.

Constants used (standard NCERT values): e = 1.6 × 10⁻¹⁹ C; k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻²; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²; μ₀ = 4π × 10⁻⁷ T m A⁻¹; c = 3 × 10⁸ m s⁻¹; h = 6.63 × 10⁻³⁴ J s; mₑ = 9.1 × 10⁻³¹ kg; 1 u = 1.66 × 10⁻²⁷ kg ≈ 931 MeV/c²; 1 eV = 1.6 × 10⁻¹⁹ J.

> ⚠️ Unverified — TBSE names NCERT / SCERT books without an edition year. Numerical constants follow the NCERT convention; if your edition rounds differently, use its values. Worked examples use illustrative figures, not past-paper data.

---

## Unit I — Electrostatics

**Chapter 1: Electric Charges and Fields**

### 1.1 Electric charges

**Definition.** **Electric charge** is the property of matter that causes it to experience a force in an electric or magnetic field. Charge is of two kinds, positive and negative; like charges repel and unlike charges attract.

**Key facts**
1. SI unit: coulomb (C). Charge on one electron = −1.6 × 10⁻¹⁹ C.
2. Charging by friction, conduction and induction.
3. Charge is a scalar, additive and **quantised**: q = ne, n an integer.
4. Charge is invariant (does not change with speed).

**Rules.** q = ne (q in C, n = 0, ±1, ±2 …). Quantisation is not noticeable at macroscopic scale because e is tiny.

**Worked example.** Number of electrons in −1 C: n = q/e = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.

**Common errors**
- Saying a body "gains protons" when negatively charged; it gains electrons.
- Treating charge as continuous in atomic problems.

### 1.2 Conservation of charge

**Definition.** The **law of conservation of charge** states that the total (algebraic) charge of an isolated system remains constant; charge can be transferred but neither created nor destroyed.

**Key facts**
1. Pair production (γ → e⁻ + e⁺) creates equal and opposite charges, so net charge stays zero.
2. In contact charging, charge lost by one body equals charge gained by the other.

**Worked example.** Spheres of +6 µC and −2 µC touch and are separated; identical spheres share equally. Total = +4 µC, so each has +2 µC.

**Common errors**
- Adding magnitudes instead of signed values.

### 1.3 Coulomb's law — force between two point charges

**Definition.** **Coulomb's law**: the electrostatic force between two stationary point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance, acting along the line joining them.

**Key facts**
1. Force is attractive for unlike and repulsive for like charges.
2. In a medium of relative permittivity εᵣ (dielectric constant K) force reduces by the factor εᵣ.
3. Electrostatic force is far stronger than gravitation between elementary particles (ratio about 10³⁶ for two protons; a standard textbook figure).

**Rules**
F = (1/4πε₀) q₁q₂ / r²  (F in N, q in C, r in m); in vector form F₁₂ = k q₁q₂ r̂₂₁ / r². In a medium: F = F_vacuum / εᵣ.

**Worked example.** Two charges of 2 µC each are 3 cm apart in air. F = 9 × 10⁹ × (2 × 10⁻⁶)² / (0.03)² = 9 × 10⁹ × 4 × 10⁻¹² / 9 × 10⁻⁴ = 40 N (repulsive).

**Common errors**
- Using r in cm; convert to m.
- Using Coulomb's law for extended bodies without treating them as points.

### 1.4 Forces between multiple charges

**Definition.** The force on a charge due to several others is found by vector addition of the individual Coulomb forces.

**Key facts**
1. Forces are added as vectors, not numerically.
2. For symmetry problems (e.g. a charge at the centre of a square of equal charges) forces may cancel.

**Rules.** F_on 1 = F₁₂ + F₁₃ + … ; for two perpendicular forces |F| = √(F₁² + F₂²).

**Worked example.** A charge q feels forces of 3 N along x (from one neighbour) and 4 N along y (from another). Resultant = √(3² + 4²) = √25 = 5 N.

**Common errors**
- Adding magnitudes of non-collinear forces.

### 1.5 Superposition principle

**Definition.** The **superposition principle**: the force between two charges is unaffected by the presence of other charges; the total force on any charge is the vector sum of the pairwise forces.

**Key facts**
1. The same holds for electric fields and potentials.
2. It rests on the linearity of electrostatic interactions.

**Worked example.** Charges +q at x = 0 and +q at x = 2a; field at midpoint x = a is kq/a² (→) from the first and kq/a² (←) from the second: net zero.

**Common errors**
- Forgetting that the direction reverses for a negative source charge.

### 1.6 Continuous charge distribution

**Definition.** A charge spread over a line, surface or volume is described by charge density: **linear** λ = dq/dl (C m⁻¹), **surface** σ = dq/dS (C m⁻²), **volume** ρ = dq/dV (C m⁻³).

**Key facts**
1. The field is found by dividing the distribution into elements dq treated as point charges and integrating.
2. Total charge: q = ∫λ dl, ∫σ dS or ∫ρ dV.

**Rules.** dE = k dq / r² (direction r̂); E = ∫dE (vector integral, use symmetry).

**Worked example.** A rod of length 2 m carries uniform λ = 5 µC/m: q = λl = 5 × 10⁻⁶ × 2 = 10 µC.

**Common errors**
- Integrating magnitudes when components in some direction cancel.

> **🧠 Mnemonic — the three charge densities**
> **LSV**
> L — Linear λ (C/m)
> S — Surface σ (C/m²)
> V — Volume ρ (C/m³)
> *Why it sticks:* the density's dimension count (1D, 2D, 3D) climbs with the letters L, S, V.

### 1.7 Electric field and field due to a point charge

**Definition.** The **electric field** at a point is the force per unit positive test charge placed there (test charge so small that it does not disturb the source).

**Key facts**
1. SI unit: N C⁻¹ or V m⁻¹. It is a vector.
2. Field of a positive point charge points radially outward; negative, inward.
3. Force on a charge q in field E: F = qE.

**Rules**
E = F/q₀ ; E = (1/4πε₀) q / r² (E in N C⁻¹, q in C, r in m).

**Worked example.** E at 0.3 m from q = 3 × 10⁻⁹ C: E = 9 × 10⁹ × 3 × 10⁻⁹ / 0.09 = 27 / 0.09 = 300 N C⁻¹.

**Common errors**
- Dividing by r instead of r².
- Taking the field of a charge at the position of that same charge.

### 1.8 Electric field lines

**Definition.** An **electric field line** is a curve whose tangent at every point gives the direction of the field there; line density indicates field strength.

**Key facts**
1. Lines start on positive charges and end on negative charges (or at infinity).
2. Two field lines never intersect (field would have two directions at the point).
3. Lines are continuous, never form closed loops in electrostatics.
4. Lines are normal to the surface of a conductor.
5. Lines tend to contract lengthwise and repel sideways.

**Worked example.** Near a charge the lines are closer than far away: at 2r the area of a sphere is four times, so density falls to ¼, matching E ∝ 1/r².

**Common errors**
- Drawing crossing lines or closed loops.
- Reading the line as the path of a released charge (true only for straight lines starting from rest).

> **🧠 Mnemonic — properties of field lines**
> **SECNO**
> S — Start on + and end on −
> E — Exit conductors perpendicular
> C — Cannot cross
> N — No closed loops
> O — Opposite charges attract (lines stretch like rubber)
> *Why it sticks:* "SECNO" sounds like "second no" — the second thing lines say is "no crossing".

### 1.9 Electric dipole

**Definition.** An **electric dipole** is a pair of equal and opposite charges +q and −q separated by a small distance 2a. Its **dipole moment** p = q × 2a, directed from −q to +q.

**Key facts**
1. SI unit of p: C m. Net charge is zero.
2. Total force on a dipole in a uniform field is zero.
3. A "point dipole" has 2a → 0 with p fixed.

**Rules.** p = q(2a) (p in C m, q in C, 2a in m).

**Worked example.** q = 2 × 10⁻⁶ C, separation 4 mm: p = 2 × 10⁻⁶ × 4 × 10⁻³ = 8 × 10⁻⁹ C m.

**Common errors**
- Direction of p drawn from + to −.
- Using a instead of 2a as the separation.

### 1.10 Field due to a dipole

**Definition.** Dipole field is the superposition of the fields of +q and −q. Two special positions are required: on the **axis** and on the **equatorial plane**.

**Key facts**
1. Equatorial field is antiparallel to p; axial field is parallel to p.
2. At large distance (r ≫ a) the dipole field falls as 1/r³, faster than 1/r² for a single charge.
3. Axial field is twice the equatorial field at the same distance.

**Rules** (r ≫ a)
E_axial = (1/4πε₀) 2p / r³ ; E_equatorial = −(1/4πε₀) p / r³ (E in N C⁻¹, p in C m, r in m from centre).

**Worked example.** p = 4 × 10⁻⁹ C m, r = 0.2 m on the axis: E = 9 × 10⁹ × 2 × 4 × 10⁻⁹ / 8 × 10⁻³ = 72 / 0.008 = 9000 N C⁻¹.

**Common errors**
- Swapping the factors 2p and p between axial and equatorial.
- Applying the r ≫ a formulas close to the dipole.

### 1.11 Torque on a dipole in a uniform field

**Definition.** A dipole at angle θ to a uniform field E experiences a couple (torque) τ = p × E which tends to align p with E.

**Key facts**
1. Net force is zero; only torque acts.
2. Torque is maximum (pE) when θ = 90° and zero when θ = 0° (stable) or 180° (unstable).
3. In a non-uniform field there is also a net force.

**Rules.** τ = pE sinθ (τ in N m, p in C m, E in N C⁻¹).

**Worked example.** p = 5 × 10⁻⁸ C m, E = 2 × 10⁴ N C⁻¹, θ = 30°: τ = 5 × 10⁻⁸ × 2 × 10⁴ × 0.5 = 5 × 10⁻⁴ N m.

**Common errors**
- Using cosθ instead of sinθ.
- Claiming a net force in a uniform field.

### 1.12 Electric flux

**Definition.** **Electric flux** through a surface is the number of field lines crossing it; φ = ∮E·dS, a scalar.

**Key facts**
1. SI unit: N m² C⁻¹ (or V m).
2. Area vector dS points along the outward normal for a closed surface.
3. Flux is positive for lines leaving, negative for lines entering.

**Rules.** φ = E S cosθ for uniform E (θ = angle between E and the area vector).

**Worked example.** E = 500 N C⁻¹, S = 0.2 m², θ = 60°: φ = 500 × 0.2 × 0.5 = 50 N m² C⁻¹.

**Common errors**
- Taking θ between E and the surface, not E and the normal.

### 1.13 Statement of Gauss's theorem

**Definition.** **Gauss's theorem** (statement only): the total electric flux through any closed surface equals 1/ε₀ times the net charge enclosed.

**Key facts**
1. Applies to any closed surface (Gaussian surface); charges outside contribute zero net flux.
2. Useful for symmetric charge distributions (spherical, cylindrical, planar).
3. It follows from Coulomb's inverse-square law.

**Rules.** φ = ∮E·dS = q_enclosed / ε₀ (φ in N m² C⁻¹, q in C).

**Worked example.** A closed surface encloses +3 nC and −1 nC. q = 2 × 10⁻⁹ C, φ = 2 × 10⁻⁹ / 8.85 × 10⁻¹² = 226 N m² C⁻¹.

**Common errors**
- Using total charge in space rather than enclosed charge.
- Believing E on the surface is due only to enclosed charge (it is due to all charges).

### 1.14 Application of Gauss's theorem to an infinitely long straight wire

**Definition.** For an infinite line charge with linear density λ, choose a coaxial cylinder of radius r and length l as Gaussian surface.

**Key facts**
1. Field is radial and the same at all points distance r from the wire.
2. Flux through the end caps is zero.

**Rules.** E (2πr l) = λl/ε₀, so E = λ / (2πε₀ r) = 2kλ / r (E in N C⁻¹, λ in C m⁻¹, r in m). E ∝ 1/r.

**Worked example.** λ = 2 × 10⁻⁷ C/m at r = 0.5 m: E = 2 × 9 × 10⁹ × 2 × 10⁻⁷ / 0.5 = 3600 / 0.5 = 7200 N C⁻¹.

**Common errors**
- Writing E ∝ 1/r² for a line.
- Counting the end caps in the flux.

### 1.15 Application of Gauss's theorem to a uniformly charged infinite plane sheet

**Definition.** For an infinite sheet of surface density σ, choose a cylinder (pill-box) crossing the sheet with cross-section A.

**Key facts**
1. Field is perpendicular to the sheet and uniform (independent of distance).
2. Flux emerges through both end faces.

**Rules.** 2EA = σA/ε₀, so E = σ / (2ε₀) (E in N C⁻¹, σ in C m⁻²). Near a conducting surface E = σ/ε₀.

**Worked example.** σ = 8.85 × 10⁻⁹ C/m²: E = 8.85 × 10⁻⁹ / (2 × 8.85 × 10⁻¹²) = 500 N C⁻¹.

**Common errors**
- Missing the factor 2 (that is for a conductor surface, where only one face emits).

### 1.16 Field of a uniformly charged thin spherical shell (inside and outside)

**Definition.** A thin shell of radius R and total charge q: use a concentric spherical Gaussian surface.

**Key facts**
1. Inside (r < R): no enclosed charge, so E = 0.
2. Outside (r ≥ R): behaves as if all charge were at the centre.
3. Just outside the surface E = σ/ε₀.

**Rules.** r < R: E = 0 ; r ≥ R: E = q / (4πε₀ r²) (q in C, r in m).

**Worked example.** q = 4 µC, R = 0.1 m. At r = 0.2 m: E = 9 × 10⁹ × 4 × 10⁻⁶ / 0.04 = 9 × 10⁵ N C⁻¹. At 0.05 m: 0.

**Common errors**
- Using the outside formula inside.
- Taking r from the surface instead of the centre.

> **🧠 Mnemonic — Gauss's three standard fields**
> **L-S-S: "Line 1/r, Sheet constant, Shell 1/r²"**
> L — Line charge: E = λ/(2πε₀r)
> S — Sheet: E = σ/(2ε₀), distance-independent
> S — Shell (outside): E = q/(4πε₀r²); inside zero
> *Why it sticks:* dimension of the source (1D, 2D, sphere) fixes the power of r.

**Chapter 2: Electrostatic Potential and Capacitance**

### 2.1 Electric potential and potential difference

**Definition.** The **electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point without acceleration. **Potential difference** V_AB is the work done per unit charge in moving a test charge from B to A.

**Key facts**
1. SI unit: volt (V) = J C⁻¹. Scalar.
2. Electrostatic force is conservative, so work is path-independent.
3. E = −dV/dr: the field points in the direction of fastest fall of potential; unit V m⁻¹.
4. 1 eV = 1.6 × 10⁻¹⁹ J, the energy gained by an electron through 1 V.

**Rules.** V = W/q₀ ; V_A − V_B = W_{B→A}/q₀ ; E = −dV/dx.

**Worked example.** 0.6 J of work moves 0.2 C between two points: ΔV = 0.6/0.2 = 3 V. An electron accelerated through 100 V gains 100 eV = 1.6 × 10⁻¹⁷ J.

**Common errors**
- Mixing up potential (scalar) and field (vector).
- Using eV and J without converting.

### 2.2 Potential due to a point charge

**Definition.** The potential at distance r from a point charge q is the work done per unit charge in bringing a test charge from infinity to r.

**Key facts**
1. V is positive for q > 0, negative for q < 0 (taking V(∞) = 0).
2. V ∝ 1/r (E ∝ 1/r²).

**Rules.** V = (1/4πε₀) q / r (V in volts, q in C, r in m).

**Worked example.** q = 5 nC at r = 0.45 m: V = 9 × 10⁹ × 5 × 10⁻⁹ / 0.45 = 45 / 0.45 = 100 V.

**Common errors**
- Dropping the sign of q.

### 2.3 Potential due to an electric dipole

**Definition.** The potential at a point P at distance r from the centre of a dipole, with position vector making angle θ with p.

**Key facts**
1. Axial points (θ = 0° or 180°): V = ±p/(4πε₀r²).
2. Equatorial plane (θ = 90°): V = 0 (the plane is equipotential at the potential of infinity).
3. V ∝ 1/r² (E ∝ 1/r³).

**Rules.** V = (1/4πε₀) p cosθ / r² (r ≫ a; V in volts, p in C m).

**Worked example.** p = 2 × 10⁻⁹ C m, r = 0.1 m, θ = 60°: V = 9 × 10⁹ × 2 × 10⁻⁹ × 0.5 / 0.01 = 9 / 0.01 = 900 V.

**Common errors**
- Saying potential on the equatorial line is nonzero.

### 2.4 Potential due to a system of charges

**Definition.** The potential at a point due to several charges is the algebraic sum of the individual potentials.

**Key facts**
1. Scalars add algebraically, signs included.
2. For a continuous distribution V = ∫ k dq / r.

**Rules.** V = k(q₁/r₁ + q₂/r₂ + … + qₙ/rₙ).

**Worked example.** +2 nC and −2 nC each 0.3 m from P: V = 9 × 10⁹ × 2 × 10⁻⁹/0.3 − 9 × 10⁹ × 2 × 10⁻⁹/0.3 = 60 − 60 = 0 V.

**Common errors**
- Adding potentials as vectors.

### 2.5 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which every point has the same potential.

**Key facts**
1. The field is always perpendicular to it; no work is done moving a charge along it.
2. Two equipotential surfaces never intersect.
3. For a point charge they are concentric spheres; for a uniform field, parallel planes.
4. Field points from higher to lower potential; closely spaced surfaces mean strong field.

**Worked example.** Moving a 2 µC charge across a surface at 50 V everywhere requires W = qΔV = 2 × 10⁻⁶ × 0 = 0 J.

**Common errors**
- Drawing field lines parallel to an equipotential.

### 2.6 Potential energy of a system of two charges

**Definition.** The **potential energy** of two point charges is the work done in assembling them from infinite separation.

**Key facts**
1. U is positive for like charges and negative for unlike.
2. For three charges, sum over each pair.
3. A charge q in an external potential V has U = qV.

**Rules.** U = (1/4πε₀) q₁q₂ / r₁₂ (U in J).

**Worked example.** q₁ = 4 µC, q₂ = −3 µC, r = 0.6 m: U = 9 × 10⁹ × 4 × 10⁻⁶ × (−3 × 10⁻⁶) / 0.6 = −0.108 / 0.6 = −0.18 J.

**Common errors**
- Counting a pair twice for three charges.

### 2.7 Potential energy of a dipole in an electrostatic field

**Definition.** Work done in rotating a dipole from angle θ₀ to θ in a uniform field E is the change in its potential energy.

**Key facts**
1. Taking zero at θ = 90°, U = −pE cosθ = −p·E.
2. Minimum U = −pE at θ = 0° (stable equilibrium); maximum +pE at θ = 180° (unstable).

**Rules.** W = pE (cosθ₀ − cosθ); U(θ) = −pE cosθ (J).

**Worked example.** p = 10⁻⁸ C m, E = 10⁴ N C⁻¹. Work to turn from 0° to 60°: W = pE (cos0 − cos60) = 10⁻⁴ × 0.5 = 5 × 10⁻⁵ J.

**Common errors**
- Confusing the potential energy zero reference with absolute energy.

### 2.8 Conductors and insulators

**Definition.** **Conductors** have free charge carriers; **insulators** (dielectrics) have almost none.

**Key facts**
1. Inside a conductor in electrostatic equilibrium E = 0.
2. The surface is equipotential; the field at the surface is normal and equals σ/ε₀.
3. Excess charge resides on the outer surface.
4. Electrostatic shielding: a cavity in a conductor is field-free.

**Worked example.** A conductor surface with σ = 4.43 × 10⁻⁹ C/m²: E = σ/ε₀ = 4.43 × 10⁻⁹ / 8.85 × 10⁻¹² = 500 N C⁻¹.

**Common errors**
- Saying excess charge lies inside the volume.

### 2.9 Free and bound charges inside a conductor

**Definition.** **Free charges** can move through the material (conduction electrons in a metal). **Bound charges** are tied to atoms or molecules (displaced only slightly).

**Key facts**
1. In a conductor, applied field drives free charges to the surface until the internal field vanishes.
2. In a dielectric, field slightly displaces bound charges, producing induced surface charge.

**Worked example.** (Qualitative) A neutral metal block in an external field: electrons move to one face, leaving an equal positive deficit on the other; the induced field cancels the external field inside.

**Common errors**
- Thinking insulators have no response to a field.

### 2.10 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator that is polarised by an electric field. **Polarisation** is the dipole moment per unit volume. **Polar** molecules have permanent dipoles; **non-polar** acquire induced dipoles.

**Key facts**
1. The induced charges produce a field opposite to the applied one, so the net field inside falls: E = E₀/K.
2. K (dielectric constant) = E₀/E = ε/ε₀ > 1; for a conductor K → ∞ (taken as infinity in NCERT).
3. Polarisation is parallel to the field.

**Rules.** E = E₀/K ; C = K C₀.

**Worked example.** E₀ = 6 × 10⁴ V/m, K = 6: E = 10⁴ V/m.

**Common errors**
- Treating K as less than 1.

### 2.11 Capacitors and capacitance

**Definition.** A **capacitor** is a pair of conductors separated by an insulator for storing charge. **Capacitance** C = Q/V, the charge per unit potential difference.

**Key facts**
1. SI unit: farad (F) = C V⁻¹; practical values are in µF, nF, pF.
2. C depends only on geometry and the dielectric, not on Q or V.

**Rules.** C = Q/V (C in F, Q in C, V in V).

**Worked example.** Q = 12 µC at 4 V: C = 12 × 10⁻⁶ / 4 = 3 × 10⁻⁶ F = 3 µF.

**Common errors**
- Saying C increases with charge.

### 2.12 Combination of capacitors in series and parallel

**Definition.** Capacitors are in **series** if they carry the same charge; in **parallel** if they share the same potential difference.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + …; total less than the smallest.
2. Parallel: C = C₁ + C₂ + …; total larger than the largest.
3. Series: V divides inversely as C; parallel: Q divides in proportion to C.

**Rules.** Two in series: C = C₁C₂/(C₁ + C₂).

**Worked example.** 3 µF and 6 µF in series: C = 18/9 = 2 µF. In parallel: 9 µF.

**Common errors**
- Applying the resistor rules (the formulas are swapped).

> **🧠 Mnemonic — capacitor vs resistor combinations**
> **"Capacitors are Contrary"**
> C — Capacitors in Parallel add directly (like resistors in series)
> C — Capacitors in series add reciprocally (like resistors in parallel)
> *Why it sticks:* capacitors do the opposite of resistors.

### 2.13 Parallel-plate capacitor with and without dielectric

**Definition.** Two parallel plates of area A separated by d form a parallel-plate capacitor.

**Key facts**
1. Vacuum: C₀ = ε₀A/d. Filling the whole gap with dielectric K multiplies C by K.
2. A slab of thickness t (with plate separation d) gives C = ε₀A / (d − t + t/K).
3. A conducting slab of thickness t: C = ε₀A/(d − t).
4. With battery connected V fixed; with battery disconnected Q fixed.

**Rules.** C₀ = ε₀A/d ; C = Kε₀A/d (A in m², d in m).

**Worked example.** A = 0.01 m², d = 1 mm: C₀ = 8.85 × 10⁻¹² × 0.01 / 10⁻³ = 8.85 × 10⁻¹¹ F = 88.5 pF. With K = 5: 442.5 pF.

**Common errors**
- Using d in mm.
- Saying C depends on the applied voltage.

### 2.14 Energy stored in a capacitor (formulae only)

**Definition.** The work done in charging a capacitor is stored as electrostatic energy in the field between the plates.

**Key facts**
1. U = ½CV² = ½QV = Q²/(2C) (J).
2. Energy density u = ½ε₀E² (J m⁻³).
3. When two capacitors share charge, some energy is lost as heat.

**Worked example.** C = 10 µF at 200 V: U = ½ × 10 × 10⁻⁶ × 4 × 10⁴ = 0.2 J.

**Common errors**
- Writing U = CV².
- Forgetting the ½.

---

## Unit II — Current Electricity

**Chapter 3: Current Electricity**

### 3.1 Electric current

**Definition.** **Electric current** is the rate of flow of charge through a cross-section: I = dq/dt.

**Key facts**
1. SI unit: ampere (A) = C s⁻¹; scalar though direction is assigned.
2. Conventional current is opposite to electron flow.
3. Current density J = I/A (A m⁻²).

**Rules.** I = Q/t (I in A, Q in C, t in s).

**Worked example.** 90 C pass in 3 min: I = 90/180 = 0.5 A.

**Common errors**
- Taking time in minutes.

### 3.2 Flow of charges in a metallic conductor

**Definition.** In a metal, free electrons move randomly with thermal speeds (~10⁵ m s⁻¹) and collide with ions; an applied field adds a small net drift.

**Key facts**
1. With no field the net current is zero.
2. Between collisions the electrons accelerate; collisions limit the average velocity.
3. Relaxation time τ is the average time between collisions (~10⁻¹⁴ s).

**Worked example.** (Qualitative) If random speeds were all that mattered, current would be zero; the field E gives each electron an acceleration eE/m for time τ.

**Common errors**
- Believing electrons travel from battery to bulb at the speed of light.

### 3.3 Drift velocity

**Definition.** **Drift velocity** is the average velocity acquired by free electrons under an electric field.

**Key facts**
1. v_d = −eEτ/m (opposite to E).
2. Typical v_d ~ 10⁻⁴ m s⁻¹, far smaller than thermal speeds.
3. I = n e A v_d, with n the free electron number density.

**Rules.** v_d = eEτ/m (m s⁻¹); I = nAev_d.

**Worked example.** I = 1.5 A, A = 10⁻⁶ m², n = 8.5 × 10²⁸ m⁻³: v_d = 1.5 / (8.5 × 10²⁸ × 10⁻⁶ × 1.6 × 10⁻¹⁹) = 1.5 / (1.36 × 10⁴) = 1.1 × 10⁻⁴ m s⁻¹.

**Common errors**
- Confusing drift speed and signal propagation speed.

### 3.4 Mobility and its relation to current

**Definition.** **Mobility** μ is the drift velocity per unit electric field: μ = v_d/E.

**Key facts**
1. SI unit: m² V⁻¹ s⁻¹. μ = eτ/m.
2. Always taken positive.
3. Current density J = neμE.

**Rules.** μ = v_d/E = eτ/m ; I = neAμE.

**Worked example.** v_d = 2 × 10⁻⁴ m/s at E = 0.1 V/m: μ = 2 × 10⁻³ m² V⁻¹ s⁻¹.

**Common errors**
- Using cm² units mixed with SI.

### 3.5 Ohm's law

**Definition.** **Ohm's law**: at constant temperature, the current through a conductor is directly proportional to the potential difference across it: V = IR.

**Key facts**
1. Microscopic form: J = σE.
2. Valid for metals at constant temperature; not for diodes, thermistors, electrolytes.

**Rules.** V = IR (V in volts, I in A, R in Ω).

**Worked example.** A 12 V supply drives 0.4 A: R = 12/0.4 = 30 Ω.

**Common errors**
- Calling V = IR a law for every conductor.

### 3.6 Resistance

**Definition.** **Resistance** R = V/I; it opposes current. R = ρl/A.

**Key facts**
1. SI unit: ohm (Ω).
2. Depends on length, area, material and temperature.
3. Stretching a wire to n times its length (volume constant) raises R by n².
4. Series: R = R₁ + R₂ + …; parallel: 1/R = Σ1/Rᵢ.

**Rules.** R = ρl/A (ρ in Ω m, l in m, A in m²).

**Worked example.** A wire of resistance 4 Ω stretched to twice its length: R′ = 4 × 2² = 16 Ω.

**Common errors**
- Doubling R when a wire is stretched to twice its length; the area also halves, so R becomes four times.

### 3.7 V–I characteristics, linear and non-linear

**Definition.** The **V–I characteristic** is the plot of V against I. Linear (ohmic) conductors give straight lines through the origin; non-linear (non-ohmic) ones do not.

**Key facts**
1. Ohmic: metals at constant T, resistors.
2. Non-ohmic: diodes, thermistors, vacuum tubes, electrolytes.
3. Slope of V–I is resistance (static R = V/I; dynamic r = dV/dI).

**Worked example.** From a straight-line graph, V rises from 0 to 6 V while I rises from 0 to 2 A: R = 3 Ω.

**Common errors**
- Applying a single R to a non-linear device.

### 3.8 Electrical energy and power

**Definition.** **Power** P is the electrical energy converted per unit time; P = VI. Energy E = Pt.

**Key facts**
1. P = VI = I²R = V²/R (W).
2. Commercial unit: kilowatt-hour (kWh) = 3.6 × 10⁶ J.
3. Joule heating: H = I²Rt.

**Rules.** P = VI (W).

**Worked example.** A 100 W bulb is used 5 h/day for 30 days: E = 0.1 × 150 = 15 kWh; at ₹6/kWh the cost is ₹90.

**Common errors**
- Using P = V²/R for fixed-current problems (or I²R for fixed-V problems).

### 3.9 Resistivity and conductivity

**Definition.** **Resistivity** ρ = RA/l is a property of the material; **conductivity** σ = 1/ρ.

**Key facts**
1. Unit of ρ: Ω m; of σ: S m⁻¹ (Ω⁻¹ m⁻¹).
2. ρ = m/(ne²τ).
3. Metals have ρ of order 10⁻⁸ Ω m; insulators are many orders of magnitude higher (of order 10¹⁶ Ω m or more); semiconductors lie in between.

**Worked example.** R = 2 Ω, l = 4 m, A = 10⁻⁶ m²: ρ = RA/l = 2 × 10⁻⁶ / 4 = 5 × 10⁻⁷ Ω m.

**Common errors**
- Calling resistivity dependent on the shape.

### 3.10 Temperature dependence of resistance

**Definition.** For metals R rises with T; the **temperature coefficient of resistance** α = (R_T − R₀)/(R₀ ΔT).

**Key facts**
1. Metals: α positive. Semiconductors and insulators: negative (carriers increase).
2. Nichrome, manganin, constantan: very small α (used for standard resistors).
3. Thermistors have large α.

**Rules.** R_T = R₀[1 + α(T − T₀)] (α in K⁻¹ or °C⁻¹).

**Worked example.** R = 100 Ω at 20 °C, α = 4 × 10⁻³ °C⁻¹; at 70 °C: R = 100[1 + 0.004 × 50] = 120 Ω.

**Common errors**
- Applying the same sign of α to semiconductors.

### 3.11 Internal resistance of a cell

**Definition.** **Internal resistance** r is the resistance offered by the electrolyte and electrodes of a cell to the current.

**Key facts**
1. Terminal voltage V = ε − Ir while discharging; V = ε + Ir while charging.
2. On open circuit V = ε.
3. r depends on electrolyte, electrode separation and area.

**Rules.** I = ε/(R + r); r = (ε/V − 1)R.

**Worked example.** ε = 1.5 V, R = 2.8 Ω, V = 1.4 V: r = (1.5/1.4 − 1) × 2.8 = (0.0714) × 2.8 = 0.2 Ω.

**Common errors**
- Taking terminal voltage equal to emf under load.

### 3.12 Potential difference and emf

**Definition.** **emf** ε is the work done per unit charge by the source in driving charge round the whole circuit (including inside); **potential difference** is the work per unit charge between two points.

**Key facts**
1. Both measured in volts.
2. emf is measured when no current flows (open circuit); p.d. is less than emf in a discharging cell.
3. emf is a property of the source; p.d. depends on the external resistance.

**Worked example.** Open-circuit voltmeter reading 2.0 V is the emf; with a load the reading drops to 1.8 V, which is the p.d. (Ir = 0.2 V).

**Common errors**
- Saying emf is a force.

### 3.13 Combination of cells in series and parallel

**Definition.** Cells joined in **series** (positive to negative) add their emfs; in **parallel** (like to like) the emf is that of one cell while internal resistance falls.

**Key facts**
1. Series of n identical cells: ε_eq = nε, r_eq = nr.
2. Parallel of n identical cells: ε_eq = ε, r_eq = r/n.
3. Series suits large external R; parallel suits small R (low internal drop).

**Rules.** Series: I = nε/(R + nr). Parallel: I = ε/(R + r/n).

**Worked example.** 4 cells, each 1.5 V, 0.5 Ω, in series with R = 4 Ω: I = 6/(4 + 2) = 1 A.

**Common errors**
- Parallel cells increasing emf.

### 3.14 Kirchhoff's rules

**Definition.** **Junction rule (KCL)**: the algebraic sum of currents at a junction is zero (conservation of charge). **Loop rule (KVL)**: the algebraic sum of potential changes around any closed loop is zero (conservation of energy).

**Key facts**
1. Currents into a junction are positive, out negative.
2. In the loop, going through a resistor along the current is −IR; against it +IR. Through a cell from − to + is +ε.
3. n unknowns need n independent equations.

**Rules.** ΣI = 0 ; Σε = ΣIR.

**Worked example.** A loop with 10 V cell, resistors 2 Ω and 3 Ω in series: 10 − 2I − 3I = 0, I = 2 A.

**Common errors**
- Sign errors on resistors traversed against current.

> **🧠 Mnemonic — Kirchhoff's rules**
> **"JC–LE"**
> J — Junction rule
> C — Charge conserved
> L — Loop rule
> E — Energy conserved
> *Why it sticks:* each rule pairs with the quantity it conserves.

### 3.15 Wheatstone bridge

**Definition.** A **Wheatstone bridge** has four resistances P, Q, R, S in a quadrilateral with a galvanometer across the diagonal; it is **balanced** when the galvanometer shows no deflection.

**Key facts**
1. Balance condition: P/Q = R/S.
2. At balance the bridge can be treated as two parallel branches.
3. The **metre bridge** is a practical form (slide-wire).

**Rules.** P/Q = R/S ; metre bridge: X = R(100 − l)/l (l in cm from the left end).

**Worked example.** P = 10 Ω, Q = 20 Ω, R = 15 Ω: S = RQ/P = 15 × 20/10 = 30 Ω.

**Common errors**
- Mismatching which resistors are adjacent.

---

## Unit III — Magnetic Effects of Current and Magnetism

**Chapter 4: Moving Charges and Magnetism**

### 4.1 Concept of magnetic field

**Definition.** A **magnetic field** B is the region around a moving charge, current or magnet in which a force acts on a moving charge or magnet. The force on a charge q moving with velocity v is F = qv × B.

**Key facts**
1. SI unit of B: tesla (T) = N A⁻¹ m⁻¹; 1 gauss = 10⁻⁴ T.
2. Earth's field is of order 10⁻⁵ T (about 0.3 to 0.6 gauss).
3. Magnetic force is perpendicular to both v and B, so it does no work and cannot change speed.

**Rules.** F = qvB sinθ (N); direction by Fleming's left-hand rule (for current) or right-hand screw.

**Worked example.** A proton (1.6 × 10⁻¹⁹ C) at 2 × 10⁶ m/s perpendicular to B = 0.5 T: F = 1.6 × 10⁻¹⁹ × 2 × 10⁶ × 0.5 = 1.6 × 10⁻¹³ N.

**Common errors**
- Saying magnetic force increases kinetic energy.
- Giving force on a stationary charge.

### 4.2 Oersted's experiment

**Definition.** **Oersted's experiment** (1820): a compass needle near a current-carrying wire is deflected, showing that electric current produces a magnetic field.

**Key facts**
1. Deflection reverses when current reverses.
2. The field lines around a straight wire are concentric circles; direction by the right-hand thumb rule.
3. It linked electricity and magnetism.

**Worked example.** (Qualitative) A wire above a compass, aligned north-south, current flowing north: the needle turns away from north towards west (as predicted by the right-hand rule: field below wire points west).

**Common errors**
- Saying Oersted found that magnets produce current (that is Faraday).

### 4.3 Biot–Savart law and its application to a current-carrying circular loop

**Definition.** The **Biot–Savart law**: the magnetic field dB due to a current element I dl at a point with position vector r is dB = (μ₀/4π) I dl × r̂ / r².

**Key facts**
1. Direction of dB is along dl × r.
2. Field at the centre of a circular loop of N turns is perpendicular to the plane, given by the right-hand rule.
3. On the axis the field falls with distance.

**Rules**
Centre of loop: B = μ₀NI/(2R). On axis: B = μ₀ N I R² / [2(R² + x²)^(3/2)] (B in T, I in A, R, x in m).

**Worked example.** 100 turns, R = 0.1 m, I = 2 A: B = 4π × 10⁻⁷ × 100 × 2 / (2 × 0.1) = 2.51 × 10⁻⁴ / 0.2 = 1.26 × 10⁻³ T.

**Common errors**
- Using the centre formula on the axis.
- Forgetting N.

### 4.4 Ampere's law and its application to an infinitely long straight wire

**Definition.** **Ampere's circuital law**: the line integral of B around any closed loop equals μ₀ times the net current threading the loop: ∮B·dl = μ₀I.

**Key facts**
1. Useful when symmetry makes B constant along the loop.
2. For a long straight wire, take a circle of radius r: B(2πr) = μ₀I.

**Rules.** B = μ₀I / (2πr) (B in T, I in A, r in m). B ∝ 1/r.

**Worked example.** I = 10 A, r = 5 cm: B = 2 × 10⁻⁷ × 10 / 0.05 = 4 × 10⁻⁵ T.

**Common errors**
- Using 2r instead of 2πr.
- Counting current outside the loop.

### 4.5 Application of Ampere's law to straight solenoids

**Definition.** A **solenoid** is a long closely wound helical coil. For a long solenoid the field is uniform inside and almost zero outside.

**Key facts**
1. Inside: B = μ₀nI, n = turns per unit length (m⁻¹).
2. At the end of a long solenoid the field is half: μ₀nI/2.
3. A toroid has B = μ₀NI/(2πr) (inside only); mention for contrast.
4. A soft iron core multiplies B by μᵣ.

**Rules.** B = μ₀nI (T).

**Worked example.** 500 turns on 0.25 m, I = 2 A: n = 2000 m⁻¹; B = 4π × 10⁻⁷ × 2000 × 2 = 5.03 × 10⁻³ T.

**Common errors**
- Using total turns instead of turns per metre.

### 4.6 Force on a moving charge in uniform magnetic and electric fields

**Definition.** The combined force is the **Lorentz force** F = q(E + v × B).

**Key facts**
1. Velocity ⟂ B: circular motion with r = mv/(qB), T = 2πm/(qB), independent of speed.
2. Velocity at an angle: helical path with pitch p = v cosθ × T.
3. Crossed E and B: undeflected when v = E/B (velocity selector).
4. Cyclotron frequency ν = qB/(2πm).

**Rules.** r = mv/(qB) (m); F = qvB; selector v = E/B.

**Worked example.** An electron at 3 × 10⁶ m/s in B = 1.5 × 10⁻³ T: r = 9.1 × 10⁻³¹ × 3 × 10⁶ / (1.6 × 10⁻¹⁹ × 1.5 × 10⁻³) = 2.73 × 10⁻²⁴ / 2.4 × 10⁻²² = 1.14 × 10⁻² m.

**Common errors**
- Applying the same direction rule to electrons without reversing.

### 4.7 Force on a current-carrying conductor

**Definition.** A conductor of length l carrying I in field B experiences F = I l × B.

**Key facts**
1. Direction by Fleming's left-hand rule: forefinger = field, middle finger = current, thumb = force.
2. Force is maximum when the wire is perpendicular to B and zero when parallel.

**Rules.** F = BIl sinθ (N).

**Worked example.** 0.5 m wire carrying 4 A at 90° to 0.2 T: F = 0.2 × 4 × 0.5 = 0.4 N.

**Common errors**
- Using the left hand for generators (that is the right hand).

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **FBI**
> F — Force (thumb)
> B — field B (forefinger)
> I — current (middle finger)
> *Why it sticks:* "FBI" gives the order thumb, forefinger, middle finger.

### 4.8 Force between two parallel current-carrying conductors; definition of the ampere

**Definition.** Parallel wires with currents in the same direction attract; opposite directions repel. The **ampere** is that steady current which, in two infinitely long straight parallel conductors 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre of length.

**Key facts**
1. Force per unit length f = μ₀I₁I₂/(2πd).
2. This is the historical definition used in NCERT; the SI now defines the ampere via the fixed value of e.
3. Newton's third law holds: equal and opposite forces.

**Rules.** F/l = μ₀I₁I₂/(2πd) (N m⁻¹).

**Worked example.** I₁ = I₂ = 5 A, d = 0.1 m: f = 2 × 10⁻⁷ × 25 / 0.1 = 5 × 10⁻⁵ N m⁻¹.

**Common errors**
- Thinking parallel currents repel (like charges do).

> ⚠️ Unverified — the NCERT text retains the force-based definition of the ampere; the 2019 SI redefinition uses the elementary charge. Use the definition prescribed by your textbook in answers.

### 4.9 Torque on a current loop

**Definition.** A rectangular loop of N turns, area A, current I in field B, experiences a couple τ = NIAB sinθ, where θ is between the area vector and B.

**Key facts**
1. Net force is zero in a uniform field.
2. Torque is maximum (NIAB) when the plane is parallel to B.
3. Torque is zero when the plane is perpendicular to B.

**Rules.** τ = NIAB sinθ (N m).

**Worked example.** N = 50, I = 2 A, A = 4 × 10⁻³ m², B = 0.3 T, θ = 90°: τ = 50 × 2 × 4 × 10⁻³ × 0.3 = 0.12 N m.

**Common errors**
- Measuring θ from the plane instead of the normal.

### 4.10 Current loop as a magnetic dipole and its dipole moment

**Definition.** A current loop behaves as a **magnetic dipole** with moment m = NIA, directed along the normal by the right-hand rule.

**Key facts**
1. Unit: A m² (or J T⁻¹).
2. τ = m × B; potential energy U = −m·B.
3. Orbiting electron: m = −(e/2mₑ)L (L = angular momentum); Bohr magneton μ_B = eh/(4πmₑ) = 9.27 × 10⁻²⁴ A m².

**Rules.** m = NIA ; τ = mB sinθ.

**Worked example.** Circular loop r = 0.1 m, I = 2 A: m = 2 × π × 0.01 = 0.0628 A m².

**Common errors**
- Dropping N for coils.

### 4.11 Moving-coil galvanometer — current sensitivity, conversion to ammeter and voltmeter

**Definition.** A **moving-coil galvanometer** detects small currents using the torque on a coil in a radial magnetic field, balanced by a spring's restoring torque: NIAB = kφ.

**Key facts**
1. Deflection φ = (NAB/k) I; **current sensitivity** φ/I = NAB/k.
2. Radial field (concave poles, soft iron core) makes the scale linear.
3. Ammeter: low resistance shunt S in **parallel**: S = I_g G/(I − I_g).
4. Voltmeter: high resistance R in **series**: R = V/I_g − G.
5. Figure of merit = current for one division = 1/(current sensitivity).

**Rules.** S = I_g G / (I − I_g); R = V/I_g − G (Ω).

**Worked example.** G = 50 Ω, I_g = 5 mA. For a 1 A ammeter: S = 0.005 × 50/(1 − 0.005) = 0.25/0.995 = 0.251 Ω. For a 10 V voltmeter: R = 10/0.005 − 50 = 1950 Ω.

**Common errors**
- Putting the shunt in series.
- Treating an ideal voltmeter as having low resistance.

---

**Chapter 5: Magnetism and Matter**

### 5.1 Bar magnet

**Definition.** A **bar magnet** has two poles of equal strength; a freely suspended magnet aligns in the geographic north-south direction.

**Key facts**
1. Like poles repel, unlike attract; poles cannot be isolated (no monopoles).
2. Magnetic dipole moment m = q_m × 2l (A m).
3. Magnetic length ≈ 0.83 × geometric length (standard rule of thumb).
4. Cutting a magnet gives two smaller magnets.

**Worked example.** A magnet of pole strength 20 A m and magnetic length 0.1 m: m = 20 × 0.1 = 2 A m².

**Common errors**
- Expecting an isolated north pole.

> ⚠️ Unverified — "0.83 × geometric length" is a conventional laboratory approximation (used in the NCERT lab text), not a physical law.

### 5.2 Bar magnet as an equivalent solenoid (qualitative only)

**Definition.** The field pattern of a bar magnet is like that of a finite solenoid of the same moment; magnetic lines behave as closed loops.

**Key facts**
1. Magnetic dipole moment of a solenoid m = NIA.
2. Both have field lines emerging from the "north" end, entering at the "south" end, closing inside.
3. This supports Ampère's idea that magnetism arises from circulating currents.

**Worked example.** (Qualitative) A solenoid with N = 100, I = 1 A, A = 10⁻³ m²: m = 0.1 A m², comparable to a small magnet.

**Common errors**
- Saying field lines of a magnet end on the poles (they are continuous closed loops).

### 5.3 Field intensity due to a magnetic dipole along and perpendicular to its axis (qualitative only)

**Definition.** The field of a short magnetic dipole has the same form as the electric dipole field, with p → m and 1/(4πε₀) → μ₀/4π.

**Key facts**
1. Axial: B = (μ₀/4π) 2m/r³ (parallel to m).
2. Equatorial: B = (μ₀/4π) m/r³ (antiparallel to m).
3. Axial is twice equatorial at equal distance.

**Rules.** B_axial = μ₀ 2m /(4π r³); B_eq = μ₀ m /(4π r³) (T).

**Worked example.** m = 1.2 A m², r = 0.2 m: B_axial = 10⁻⁷ × 2.4 / 8 × 10⁻³ = 3 × 10⁻⁵ T.

**Common errors**
- Applying 1/r² dependence.

### 5.4 Torque on a magnetic dipole in a uniform field (qualitative only)

**Definition.** A dipole m at angle θ to a uniform field B feels torque τ = m × B and has potential energy U = −mB cosθ.

**Key facts**
1. Net force zero in uniform field.
2. Stable equilibrium at θ = 0°; unstable at 180°.
3. Time period of small oscillations: T = 2π√(I/(mB)) (I = moment of inertia).

**Rules.** τ = mB sinθ (N m).

**Worked example.** m = 0.5 A m², B = 0.4 T, θ = 30°: τ = 0.5 × 0.4 × 0.5 = 0.1 N m.

**Common errors**
- Confusing the symbol I (moment of inertia) with current.

### 5.5 Magnetic field lines

**Definition.** **Magnetic field lines** are curves whose tangent at any point gives the direction of B.

**Key facts**
1. They form continuous closed loops (no start or end).
2. They never intersect.
3. Density shows strength; outside a magnet they go N → S, inside S → N.
4. The net flux through a closed surface is zero (Gauss's law for magnetism).

**Worked example.** For any closed surface, flux = 0: lines entering equal lines leaving.

**Common errors**
- Treating field lines as starting at the north pole inside the magnet.

### 5.6 Para-, dia- and ferromagnetic substances with examples

**Definition.** Materials are classified by magnetic susceptibility χ = M/H (M = magnetisation, H = magnetising field).

**Key facts**
1. **Diamagnetic**: weakly repelled; χ small negative; μᵣ slightly < 1; examples: bismuth, copper, lead, water, gold, silicon (some textbooks). Independent of temperature. Superconductors are perfectly diamagnetic.
2. **Paramagnetic**: weakly attracted; χ small positive; μᵣ slightly > 1; examples: aluminium, sodium, calcium, oxygen, platinum. χ ∝ 1/T (Curie's law).
3. **Ferromagnetic**: strongly attracted; χ large positive; examples: iron, cobalt, nickel, gadolinium, alnico. They form domains.
4. μᵣ = 1 + χ ; B = μ₀(H + M) = μ₀μᵣH.

**Rules.** χ = M/H (dimensionless); μ = μ₀(1 + χ).

**Worked example.** χ = 5 × 10⁻⁵: μᵣ = 1 + 5 × 10⁻⁵ = 1.00005 (paramagnetic).

**Common errors**
- Thinking diamagnetism occurs only in some substances (all materials have it; it is masked by stronger effects).

> **🧠 Mnemonic — magnetic classes and examples**
> **"Dia = Down (repelled); Para = Pulled (weakly); Ferro = Fierce"**
> Dia — Diamagnetic: repelled, χ < 0 (Bi, Cu, Pb, H₂O)
> Para — Paramagnetic: weakly pulled, χ > 0 small (Al, Na, Ca, O₂, Pt)
> Ferro — Ferromagnetic: fiercely pulled, χ huge (Fe, Co, Ni)
> *Why it sticks:* the three prefixes sound like the three behaviours: pushed away, gently pulled, strongly pulled.

### 5.7 Magnetisation of materials

**Definition.** **Magnetisation** M is the net magnetic dipole moment per unit volume. The **magnetising field** H = B/μ₀ − M.

**Key facts**
1. Unit of M and H: A m⁻¹.
2. **Hysteresis**: B lags behind H in ferromagnets; loop gives retentivity (remanence), coercivity.
3. **Soft iron**: low coercivity, low hysteresis loss — suits electromagnets, transformer cores.
4. **Steel**: high coercivity and retentivity — suits permanent magnets.

**Rules.** B = μ₀(H + M) (T); M = χH.

**Worked example.** H = 1000 A/m, χ = 599: M = 5.99 × 10⁵ A/m; B = 4π × 10⁻⁷ × (1000 + 5.99 × 10⁵) = 0.754 T.

**Common errors**
- Choosing hard steel for transformer cores.

### 5.8 Effect of temperature on magnetic properties

**Definition.** Heating disturbs the alignment of atomic dipoles, reducing magnetisation.

**Key facts**
1. Paramagnets: Curie's law χ = C/T.
2. Ferromagnets become paramagnetic above the **Curie temperature** T_c (iron ≈ 1043 K, cobalt ≈ 1400 K, nickel ≈ 631 K; standard textbook values).
3. Diamagnetism is almost temperature-independent.

**Worked example.** A paramagnet with χ = 2.4 × 10⁻⁵ at 300 K: at 600 K χ = 1.2 × 10⁻⁵.

**Common errors**
- Applying Curie's law to ferromagnets below T_c.

> ⚠️ Unverified — Curie temperatures vary slightly between sources; quote the values from your textbook.

---

## Unit IV — Electromagnetic Induction and Alternating Currents

**Chapter 6: Electromagnetic Induction**

### 6.1 Electromagnetic induction

**Definition.** **Electromagnetic induction** is the production of an emf in a circuit when the magnetic flux linked with it changes (Faraday and Henry, 1831).

**Key facts**
1. Magnetic flux Φ = B·A = BA cosθ; unit weber (Wb) = T m².
2. Flux can change by changing B, A or θ.
3. Induced current flows only while the flux is changing.

**Worked example.** B = 0.4 T, A = 0.05 m², θ = 0°: Φ = 0.4 × 0.05 = 0.02 Wb.

**Common errors**
- Expecting a steady current for steady flux.

### 6.2 Faraday's laws

**Definition.** **Faraday's laws**: (1) an emf is induced whenever the flux linked with a circuit changes; (2) the magnitude of the emf equals the rate of change of flux linkage: ε = −N dΦ/dt.

**Key facts**
1. Motional emf: ε = Blv for a rod moving ⟂ B.
2. For a rotating coil ε = NBAω sin ωt.
3. Eddy currents are induced in bulk conductors.

**Rules.** |ε| = N ΔΦ/Δt (V).

**Worked example.** N = 200, flux changes from 0.05 Wb to 0.01 Wb in 0.1 s: ε = 200 × 0.04/0.1 = 80 V.

**Common errors**
- Forgetting N.

### 6.3 Induced emf and current

**Definition.** The induced emf drives a current I = ε/R in a closed circuit of resistance R.

**Key facts**
1. Charge flowing in time Δt: q = ΔΦ/R (independent of rate).
2. Rod of length l at speed v in B: ε = Blv; the force to maintain speed = B²l²v/R; power = B²l²v²/R.

**Rules.** I = ε/R ; q = NΔΦ/R (C).

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.2 T: ε = 0.2 × 0.5 × 4 = 0.4 V. With R = 2 Ω: I = 0.2 A.

**Common errors**
- Saying total charge depends on how fast the flux changes.

### 6.4 Lenz's law

**Definition.** **Lenz's law**: the direction of the induced current is such that it opposes the change in flux which produces it.

**Key facts**
1. It expresses conservation of energy (the minus sign in Faraday's law).
2. If flux increases, induced field opposes it; if flux decreases, it supports it.
3. Magnet approaching a loop by its north pole: near face of the loop becomes north (repels).

**Worked example.** A magnet pushed into a coil: work against repulsion is converted to electrical energy; if the induced current aided the change, energy would be created from nothing.

**Common errors**
- Saying the induced field always opposes the external field (it opposes the change in flux).

### 6.5 Self and mutual induction

**Definition.** **Self-induction**: emf induced in a coil by change of its own current; ε = −L dI/dt. **Mutual induction**: emf in one coil due to change of current in a neighbouring coil; ε₂ = −M dI₁/dt.

**Key facts**
1. Unit of L and M: henry (H) = V s A⁻¹ = Wb A⁻¹.
2. Solenoid: L = μ₀n²Al (n turns per metre, A area, l length).
3. Energy in an inductor: U = ½LI².
4. Two coaxial solenoids: M = μ₀n₁n₂πr₁²l.
5. Inductance is the electrical analogue of inertia.

**Rules.** Φ = LI ; ε = −L ΔI/Δt.

**Worked example.** L = 5 H, current falls from 3 A to 1 A in 0.1 s: |ε| = 5 × 2/0.1 = 100 V.

**Common errors**
- Treating L as depending on current.

**Chapter 7: Alternating Current**

### 7.1 Alternating currents

**Definition.** **Alternating current** (AC) varies sinusoidally with time: i = i₀ sin ωt; v = v₀ sin ωt; ω = 2πν.

**Key facts**
1. Indian mains: 50 Hz, 220 V (rms), so period 0.02 s.
2. AC is produced by induction in a generator.
3. Mean value over a full cycle is zero.

**Rules.** ω = 2πν (rad s⁻¹); T = 1/ν.

**Worked example.** ν = 50 Hz: ω = 2π × 50 = 314 rad/s; T = 0.02 s.

**Common errors**
- Using the average as the effective value.

### 7.2 Peak and rms values of current and voltage

**Definition.** The **rms value** of AC is the DC value that produces the same heating in a given resistor: I_rms = I₀/√2 ≈ 0.707 I₀; V_rms = V₀/√2.

**Key facts**
1. Mean over a half cycle: I_mean = 2I₀/π = 0.637 I₀.
2. Meters read rms values.
3. 220 V rms means peak 311 V.

**Rules.** I_rms = I₀/√2; V₀ = √2 V_rms.

**Worked example.** V_rms = 220 V: V₀ = 1.414 × 220 = 311 V.

**Common errors**
- Quoting peak voltage as the mains voltage.

### 7.3 Reactance and impedance

**Definition.** **Reactance** is opposition to AC by an inductor or capacitor: X_L = ωL, X_C = 1/(ωC). **Impedance** Z is the total opposition of a circuit: Z = V/I.

**Key facts**
1. Unit: ohm.
2. X_L rises with frequency, X_C falls with it. For DC (ω = 0): X_L = 0, X_C = ∞.
3. In an inductor, current lags voltage by 90°; in a capacitor, leads by 90°; in a resistor, in phase.

**Rules.** X_L = ωL = 2πνL ; X_C = 1/(2πνC) (Ω).

**Worked example.** L = 0.1 H, ν = 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω. C = 100 µF: X_C = 1/(314 × 10⁻⁴) = 31.8 Ω.

**Common errors**
- Treating reactance as dissipative.

> **🧠 Mnemonic — phase in AC circuits**
> **ELI the ICE man**
> ELI — in an inductor (L), emf (E) leads current (I)
> ICE — in a capacitor (C), current (I) leads emf (E)
> (the lead is 90° in each case)
> *Why it sticks:* standard mnemonic: in L, E comes before I; in C, I comes before E.

### 7.4 LCR series circuit (phasors only)

**Definition.** In a series L–C–R circuit with source v = v₀ sin ωt the phasor diagram gives V² = V_R² + (V_L − V_C)².

**Key facts**
1. Impedance Z = √[R² + (X_L − X_C)²].
2. Phase angle: tanφ = (X_L − X_C)/R.
3. If X_L > X_C, circuit is inductive; current lags. If X_C > X_L, capacitive; current leads.

**Rules.** Z = √[R² + (ωL − 1/ωC)²] (Ω); I₀ = V₀/Z.

**Worked example.** R = 30 Ω, X_L = 70 Ω, X_C = 30 Ω: Z = √(900 + 1600) = 50 Ω; tanφ = 40/30, φ = 53°.

**Common errors**
- Adding X_L and X_C instead of subtracting.

### 7.5 Resonance

**Definition.** **Resonance** in a series LCR occurs when X_L = X_C; impedance is minimum (= R) and current is maximum.

**Key facts**
1. Resonant frequency ω₀ = 1/√(LC); ν₀ = 1/(2π√(LC)).
2. Current is in phase with voltage at resonance.
3. **Quality factor** Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C). Higher Q means sharper resonance.
4. Used in radio tuning.

**Rules.** ν₀ = 1/(2π√(LC)) (Hz).

**Worked example.** L = 1 mH, C = 10 nF: √(LC) = √(10⁻³ × 10⁻⁸) = √10⁻¹¹ = 3.16 × 10⁻⁶; ν₀ = 1/(2π × 3.16 × 10⁻⁶) = 5.03 × 10⁴ Hz.

**Common errors**
- Saying impedance is infinite at series resonance (it is minimum).

### 7.6 Power in AC circuits

**Definition.** The average power is P = V_rms I_rms cosφ, where cosφ is the power factor.

**Key facts**
1. Pure R: cosφ = 1. Pure L or C: cosφ = 0, so P = 0.
2. cosφ = R/Z.
3. Instantaneous power oscillates; average over a cycle is VI cosφ.

**Rules.** P = VI cosφ (W).

**Worked example.** V = 220 V, I = 5 A, φ = 60°: P = 220 × 5 × 0.5 = 550 W.

**Common errors**
- Using peak values.

### 7.7 Power factor and wattless current

**Definition.** **Power factor** = cosφ = R/Z. **Wattless (idle) current** is the component I sinφ which does no net work.

**Key facts**
1. A low power factor means a large current for the same power, so greater transmission loss.
2. Wattless current: I sin φ; real power from I cos φ.
3. Capacitors are added to improve the power factor.

**Rules.** Power factor = cosφ = R/Z.

**Worked example.** R = 40 Ω, Z = 50 Ω: cosφ = 0.8. Wattless component of 10 A: 10 × sinφ = 10 × 0.6 = 6 A.

**Common errors**
- Calling wattless current "zero current".

### 7.8 AC generator and transformer

**Definition.** An **AC generator** converts mechanical energy into electrical energy: a coil rotates in a magnetic field, ε = NBAω sin ωt. A **transformer** changes AC voltage using mutual induction.

**Key facts**
1. Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up: N_s > N_p; step-down: N_s < N_p.
2. Losses: copper loss, eddy-current loss (laminated core), hysteresis loss (soft iron), flux leakage, humming.
3. Efficiency η = P_out/P_in.
4. Works only on AC.

**Rules.** V_s/V_p = N_s/N_p ; ε₀ = NBAω.

**Worked example.** Step-down 2200 V to 220 V, primary 1000 turns: N_s = 1000 × 220/2200 = 100 turns. Output 4.4 kW: I_s = 20 A; I_p = 2 A.

**Common errors**
- Expecting a step-up transformer to increase power.

> **🧠 Mnemonic — transformer energy losses**
> **"CHEF"**
> C — Copper (winding resistance) loss
> H — Hysteresis loss
> E — Eddy-current loss
> F — Flux leakage
> *Why it sticks:* a chef loses a bit of every dish to heat.

---

## Unit V — Electromagnetic Waves

**Chapter 8: Electromagnetic Waves**

### 8.1 Basic idea of displacement current

**Definition.** **Displacement current** is the current-like term I_d = ε₀ dΦ_E/dt, arising from a time-varying electric flux. Maxwell added it to Ampère's law so that the law holds while a capacitor is charging.

**Key facts**
1. Modified law: ∮B·dl = μ₀(I_c + I_d).
2. Between capacitor plates I_c = 0 but I_d equals the conduction current in the wires.
3. A changing electric field produces a magnetic field; a changing magnetic field produces an electric field.

**Rules.** I_d = ε₀ dΦ_E/dt (A).

**Worked example.** Capacitor charging with I = 2 A in the wire: displacement current between the plates is also 2 A (continuity).

**Common errors**
- Saying displacement current is a flow of charge.

### 8.2 Electromagnetic waves — characteristics and transverse nature (qualitative only)

**Definition.** **Electromagnetic waves** are self-sustaining oscillations of electric and magnetic fields, perpendicular to each other and to the direction of propagation (transverse). Predicted by Maxwell; produced experimentally by Hertz (1887).

**Key facts**
1. Speed in vacuum c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹; in a medium v = 1/√(με).
2. E and B are in phase; E₀/B₀ = c.
3. No medium needed; carry energy and momentum; not deflected by electric or magnetic fields.
4. Energy density shared equally by E and B.
5. They obey c = νλ.

**Rules.** c = νλ (m s⁻¹); E₀ = cB₀.

**Worked example.** E₀ = 60 V/m: B₀ = 60/(3 × 10⁸) = 2 × 10⁻⁷ T. For ν = 5 × 10¹⁴ Hz: λ = 3 × 10⁸/5 × 10¹⁴ = 6 × 10⁻⁷ m.

**Common errors**
- Calling the waves longitudinal or saying they need a medium.

### 8.3 The electromagnetic spectrum — radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays

**Definition.** The **electromagnetic spectrum** orders all EM waves by wavelength or frequency; all travel at c in vacuum and differ in source and properties.

**Key facts** (decreasing λ, increasing ν and energy)
1. **Radio waves** (> 0.1 m): from oscillating circuits; broadcasting and communication.
2. **Microwaves** (0.1 m to 1 mm): klystron, magnetron; radar, microwave ovens, mobile networks.
3. **Infrared** (1 mm to 700 nm): hot bodies; heat, remote controls, physiotherapy, night vision.
4. **Visible** (about 400 to 700 nm): atomic transitions; vision.
5. **Ultraviolet** (400 nm to 1 nm): Sun, arcs; sterilisation, LASIK, detecting forged notes; ozone absorbs UV.
6. **X-rays** (about 10 nm to 10⁻³ nm): high-speed electrons hitting metal; medical imaging, crystallography, airport security.
7. **Gamma rays** (< 10⁻³ nm): radioactive nuclei; cancer treatment, sterilising.

**Rules.** E = hν = hc/λ (J); order of ν: radio < micro < IR < visible < UV < X < γ.

**Worked example.** λ = 600 nm: ν = 3 × 10⁸/6 × 10⁻⁷ = 5 × 10¹⁴ Hz; E = 6.63 × 10⁻³⁴ × 5 × 10¹⁴ = 3.3 × 10⁻¹⁹ J = 2.07 eV.

**Common errors**
- Treating infrared as "heat waves" only; all EM waves carry energy.
- Confusing the boundaries; they overlap.

> ⚠️ Unverified — the wavelength boundaries are approximate and differ slightly between textbooks; use your textbook's table.

> **🧠 Mnemonic — EM spectrum, long wavelength to short**
> **"Real Men In Vests Use X-ray Glasses"**
> R — Radio waves
> M — Microwaves
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* the silly picture is easy to recite, and the reverse order is the order of increasing energy.

---

## Unit VI — Optics

**Chapter 9: Ray Optics and Optical Instruments**

### 9.1 Reflection of light

**Definition.** **Reflection** is the bouncing back of light from a surface. Laws: (1) incident ray, reflected ray and normal are in one plane; (2) angle of incidence = angle of reflection.

**Key facts**
1. Regular reflection from smooth surface; diffuse from rough.
2. A plane mirror forms a virtual, erect image, as far behind as the object is in front; lateral inversion.
3. A mirror rotated by θ turns the reflected ray through 2θ.

**Worked example.** A ray strikes a mirror at 30° to the normal; reflected ray at 30°, angle between incident and reflected = 60°.

**Common errors**
- Measuring angles from the surface instead of the normal.

### 9.2 Spherical mirrors and the mirror formula

**Definition.** Spherical mirrors have a reflecting surface part of a sphere (concave or convex). **Mirror formula**: 1/v + 1/u = 1/f, with f = R/2.

**Key facts**
1. New Cartesian sign convention: distances from pole; along incident light positive; f is negative for concave, positive for convex.
2. Magnification m = −v/u = h′/h.
3. Concave: real inverted image beyond f; virtual enlarged when object inside f.
4. Convex always gives virtual, erect, diminished image.

**Rules.** 1/v + 1/u = 1/f (m⁻¹); m = −v/u.

**Worked example.** Object 30 cm from a concave mirror of f = −15 cm: 1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30, v = −30 cm (real, at 30 cm). m = −(−30)/(−30) = −1: same size, inverted.

**Common errors**
- Dropping signs when using the formula.

### 9.3 Refraction

**Definition.** **Refraction** is the bending of light on passing between media. **Snell's law**: n₁ sin i = n₂ sin r; n = c/v.

**Key facts**
1. Light bends towards the normal on entering a denser medium.
2. Frequency is unchanged; speed and wavelength change.
3. Apparent depth = real depth/n (viewed normally).
4. Lateral shift in a slab: d = t sin(i − r)/cos r.

**Rules.** n = sin i / sin r = c/v.

**Worked example.** A ray enters glass (n = 1.5) at i = 30°: sin r = 0.5/1.5 = 0.333, r = 19.5°. A coin in 1.2 m water (n = 1.33) appears at 1.2/1.33 = 0.90 m.

**Common errors**
- Saying wavelength is unchanged.

### 9.4 Total internal reflection and optical fibres

**Definition.** **Total internal reflection** (TIR) occurs when light travelling from a denser to a rarer medium strikes at an angle greater than the **critical angle** i_c, where sin i_c = n₂/n₁ (= 1/n relative to air).

**Key facts**
1. Conditions: denser → rarer, i > i_c.
2. Applications: diamond brilliance, prisms in binoculars, mirage, optical fibres, endoscopes.
3. **Optical fibre**: a core of higher refractive index surrounded by lower-index cladding; light guided by repeated TIR; used in communication and medicine.

**Rules.** sin i_c = 1/n.

**Worked example.** Glass n = 1.5: sin i_c = 0.667, i_c = 41.8°.

**Common errors**
- Expecting TIR from rarer to denser medium.

### 9.5 Refraction at spherical surfaces

**Definition.** For a single spherical surface of radius R between media n₁ and n₂: n₂/v − n₁/u = (n₂ − n₁)/R.

**Key facts**
1. Distances measured from the pole; sign convention as for mirrors.
2. Valid for paraxial rays.

**Rules.** n₂/v − n₁/u = (n₂ − n₁)/R.

**Worked example.** Object 40 cm in air (n₁ = 1) from a convex surface R = +10 cm of glass n₂ = 1.5; u = −40: 1.5/v = 0.5/10 + 1/(−40) = 0.05 − 0.025 = 0.025; v = 60 cm.

**Common errors**
- Using the wrong sign for R.

### 9.6 Lenses and the thin lens formula

**Definition.** A **lens** is a transparent medium bounded by two spherical surfaces. **Thin lens formula**: 1/v − 1/u = 1/f.

**Key facts**
1. Convex lens: f positive (converging); concave: f negative (diverging).
2. Magnification m = v/u.
3. Convex lens: real, inverted image for u > f; virtual, enlarged, erect for u < f.

**Rules.** 1/v − 1/u = 1/f (m⁻¹); m = v/u.

**Worked example.** u = −20 cm, f = +15 cm: 1/v = 1/15 − 1/20 = 1/60, v = 60 cm; m = 60/(−20) = −3.

**Common errors**
- Using the mirror formula's sign (+1/u) for lenses.

### 9.7 Lens maker's formula

**Definition.** **Lens maker's formula**: 1/f = (n − 1)(1/R₁ − 1/R₂), for a thin lens of refractive index n (in air).

**Key facts**
1. For a lens in medium: 1/f = (n_l/n_m − 1)(1/R₁ − 1/R₂).
2. R₁ is for the first surface met by light.
3. Equiconvex lens: f = R/(2(n−1)); for n = 1.5, f = R.

**Rules.** 1/f = (n − 1)(1/R₁ − 1/R₂).

**Worked example.** n = 1.5, R₁ = +20 cm, R₂ = −20 cm: 1/f = 0.5 × (1/20 + 1/20) = 0.05; f = 20 cm.

**Common errors**
- Taking R₂ positive for a biconvex lens.

### 9.8 Magnification

**Definition.** Linear **magnification** m = image size/object size; m = −v/u (mirror), v/u (lens).

**Key facts**
1. m negative: inverted real; positive: erect virtual.
2. |m| > 1: enlarged; < 1: diminished.
3. Angular magnification (magnifying power) is separate: M = β/α.

**Worked example.** In 9.6, m = −3: the image is real, inverted and three times the size.

**Common errors**
- Confusing linear and angular magnification.

### 9.9 Power of a lens

**Definition.** **Power** of a lens P = 1/f (f in metres); unit dioptre (D).

**Key facts**
1. Convex lens: positive power; concave: negative.
2. Power adds for thin lenses in contact.

**Rules.** P = 1/f (D).

**Worked example.** f = −25 cm = −0.25 m: P = −4 D.

**Common errors**
- Using f in cm.

### 9.10 Combination of thin lenses in contact

**Definition.** Two thin lenses in contact behave as a single lens with 1/f = 1/f₁ + 1/f₂.

**Key facts**
1. P = P₁ + P₂.
2. Magnification m = m₁ × m₂.
3. Convex + concave of equal power: no net power (plane sheet).

**Worked example.** f₁ = +10 cm, f₂ = −25 cm: 1/f = 1/10 − 1/25 = 0.06; f = 16.7 cm; P = 6 D.

**Common errors**
- Adding focal lengths directly.

### 9.11 Refraction through a prism

**Definition.** A **prism** deviates light; deviation δ = i + e − A. At minimum deviation i = e and r₁ = r₂ = A/2.

**Key facts**
1. n = sin[(A + δ_m)/2] / sin(A/2).
2. For a thin prism: δ = (n − 1)A.
3. Dispersion: different colours bend by different amounts (violet most).
4. At minimum deviation the ray inside is parallel to the base.

**Rules.** n = sin[(A + δ_m)/2]/sin(A/2).

**Worked example.** A = 60°, δ_m = 30°: n = sin 45°/sin 30° = 0.707/0.5 = 1.414.

**Common errors**
- Using δ = (n − 1)A for a thick prism.

### 9.12 Optical instruments — microscopes and astronomical telescopes and their magnifying powers

**Definition.** **Compound microscope**: objective (small f) and eyepiece; **astronomical refracting telescope**: large-aperture objective and eyepiece; **reflecting telescope** uses a concave mirror as objective.

**Key facts**
1. Microscope: M = m₀ m_e = (v₀/u₀)(1 + D/f_e) at near point (D = 25 cm); in normal adjustment M ≈ (L/f₀)(D/f_e), L = tube length.
2. Telescope (normal adjustment): M = f₀/f_e; tube length = f₀ + f_e. At near point M = (f₀/f_e)(1 + f_e/D).
3. Reflecting telescope: no chromatic aberration, lighter, larger aperture, brighter images; avoids spherical aberration if parabolic.
4. Eyepiece forms the final image; objective collects light.

**Rules.** M_tel = f₀/f_e ; M_mic ≈ (L/f₀)(D/f_e).

**Worked example.** f₀ = 100 cm, f_e = 5 cm: M = 20 and tube length 105 cm. Microscope with f₀ = 0.5 cm, f_e = 5 cm, L = 15 cm: M = (15/0.5)(25/5) = 30 × 5 = 150.

**Common errors**
- Using a long-focus objective for a microscope (it is short).

> **🧠 Mnemonic — which lens is long and which is short**
> **"Telescope Objective is Large; Microscope Objective is Little"**
> T-O-L — Telescope: Objective Large focal length
> M-O-L — Microscope: Objective Little focal length
> *Why it sticks:* the telescope gathers distant light with a big lens; the microscope examines nearby small things with a tiny one.

**Chapter 10: Wave Optics**

### 10.1 Wavefront and Huygens's principle

**Definition.** A **wavefront** is the locus of points oscillating in the same phase. **Huygens's principle**: every point on a wavefront is a source of secondary wavelets; the new wavefront is their forward envelope.

**Key facts**
1. Shapes: spherical (point source), cylindrical (line), plane (distant source).
2. Rays are perpendicular to wavefronts.
3. Speed of the wavefront v = c/n.

**Worked example.** Wavefront at t = 0; after 2 ns in glass (n = 1.5) it advances v t = 2 × 10⁸ × 2 × 10⁻⁹ = 0.4 m.

**Common errors**
- Allowing backward wavelets to form a backward wave.

### 10.2 Reflection and refraction of a plane wave at a plane surface using wavefronts

**Definition.** Constructing wavefronts and secondary wavelets at a plane boundary shows the form of reflected and refracted wavefronts.

**Key facts**
1. For refraction, wavelets travel v₂ in the second medium while the wave travels v₁ in the first, so the front tilts.
2. n = c/v.

**Worked example.** Light with v₁ = c in air and v₂ = 2 × 10⁸ m/s in glass: n = 1.5 and wavelength shrinks by factor 1.5.

**Common errors**
- Drawing wavelets with the same radius in both media.

### 10.3 Proof of the laws of reflection and refraction using Huygens's principle

**Definition.** Using wavefront AB meeting the surface at angle i, the secondary wavelets from A and the strike point C give equal triangles.

**Key facts**
1. **Reflection**: triangles ABC and AEC are congruent (same speed, same time), so i = r.
2. **Refraction**: BC = v₁τ, AE = v₂τ; sin i = BC/AC = v₁τ/AC; sin r = AE/AC = v₂τ/AC. Hence sin i / sin r = v₁/v₂ = n₂/n₁ (Snell's law).
3. Also shows n = c/v and that the incident ray, normal and refracted ray are coplanar.
4. Speed is less in denser medium (supports wave theory; corpuscular theory predicted the opposite).

**Rules.** sin i / sin r = v₁/v₂.

**Worked example.** v₁ = 3 × 10⁸, v₂ = 2 × 10⁸, i = 30°: sin r = sin i × v₂/v₁ = 0.5 × 2/3 = 0.333; r = 19.5°.

**Common errors**
- Mixing up which speed belongs to which side of the ratio.

### 10.4 Interference

**Definition.** **Interference** is the redistribution of energy when two coherent waves superpose: resultant intensity I = I₁ + I₂ + 2√(I₁I₂) cosφ.

**Key facts**
1. Constructive: path difference = nλ (φ = 2nπ); I_max = (√I₁ + √I₂)².
2. Destructive: path difference = (n + ½)λ; I_min = (√I₁ − √I₂)².
3. If I₁ = I₂ = I₀, I_max = 4I₀, I_min = 0.
4. Intensity ratio ∝ (amplitude ratio)².

**Rules.** I = 4I₀ cos²(φ/2) for equal sources.

**Worked example.** Amplitudes in ratio 3:1: I_max/I_min = (3 + 1)²/(3 − 1)² = 16/4 = 4.

**Common errors**
- Adding intensities directly.

### 10.5 Young's double-slit experiment and the expression for fringe width (no derivation)

**Definition.** In **Young's experiment** two slits S₁, S₂ (separation d) illuminated by one source produce bright and dark fringes on a screen at distance D. **Fringe width** β = λD/d.

**Key facts**
1. Bright fringes at y_n = nλD/d; dark at (n + ½)λD/d.
2. Fringes of equal width, equally spaced.
3. β ∝ λ, ∝ D, ∝ 1/d. Immersed in liquid, β reduces by n.
4. White light: central fringe white, coloured fringes on sides.

**Rules.** β = λD/d (m).

**Worked example.** λ = 600 nm, D = 1.5 m, d = 0.3 mm: β = 6 × 10⁻⁷ × 1.5 / 3 × 10⁻⁴ = 3 × 10⁻³ m = 3 mm.

**Common errors**
- Using slit width in place of slit separation.

### 10.6 Coherent sources and sustained interference

**Definition.** **Coherent sources** emit waves of the same frequency with a constant phase difference. Only coherent sources give **sustained** (stationary) interference.

**Key facts**
1. Independent sources are incoherent because phases change randomly about every 10⁻¹⁰ s.
2. Coherence in practice: derive both sources from one source (division of wavefront or amplitude).
3. Conditions for good fringes: nearly equal amplitudes, narrow slits, small d, large D, monochromatic light.

**Worked example.** Two ordinary bulbs show no fringes because the phase relationship fluctuates faster than the eye or screen can follow, averaging to uniform illumination.

**Common errors**
- Saying two lasers always interfere.

### 10.7 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of waves around obstacles or apertures comparable to their wavelength. A single slit of width a gives a central bright maximum with weaker maxima on either side.

**Key facts**
1. Minima at a sinθ = nλ (n = ±1, ±2…).
2. Secondary maxima are much weaker than the central one.
3. Occurs for sound easily (λ ~ metres) but is hard to see for light (λ ~ 5 × 10⁻⁷ m).
4. Interference fringes are of equal intensity; diffraction fringes decrease.

**Rules.** a sinθ = nλ (minima).

**Worked example.** a = 0.2 mm, λ = 600 nm: first minimum angle θ ≈ λ/a = 6 × 10⁻⁷/2 × 10⁻⁴ = 3 × 10⁻³ rad.

**Common errors**
- Applying the double-slit maxima formula to the single-slit minima.

### 10.8 Width of the central maximum (qualitative only)

**Definition.** The **central maximum** extends between the first minima on either side.

**Key facts**
1. Angular width = 2λ/a; linear width on a screen at D: 2λD/a.
2. Narrower slit gives a wider central maximum.
3. Central width is twice the width of any secondary maximum.

**Rules.** Linear width = 2λD/a (m).

**Worked example.** λ = 500 nm, a = 0.1 mm, D = 2 m: width = 2 × 5 × 10⁻⁷ × 2 / 10⁻⁴ = 2 × 10⁻² m = 2 cm.

**Common errors**
- Forgetting the factor of 2.

---

## Unit VII — Dual Nature of Radiation and Matter

**Chapter 11: Dual Nature of Radiation and Matter**

### 11.1 Dual nature of radiation

**Definition.** **Dual nature**: light shows wave behaviour (interference, diffraction, polarisation) and particle behaviour (photoelectric effect, Compton effect) as photons of energy E = hν and momentum p = h/λ.

**Key facts**
1. Photon rest mass is zero; it travels at c.
2. Photon energy in eV: E = 1240/λ(nm).
3. Intensity corresponds to number of photons per second per unit area.

**Rules.** E = hν = hc/λ (J); p = E/c = h/λ.

**Worked example.** λ = 400 nm: E = 1240/400 = 3.1 eV; p = 6.63 × 10⁻³⁴/4 × 10⁻⁷ = 1.66 × 10⁻²⁷ kg m/s.

**Common errors**
- Saying photons have mass at rest.

### 11.2 Photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it.

**Key facts**
1. **Work function** φ₀: minimum energy needed to remove an electron; unit eV.
2. **Threshold frequency** ν₀ = φ₀/h; below it there is no emission.
3. Emission is instantaneous (< 10⁻⁹ s).
4. Photocurrent ∝ intensity; maximum KE depends on ν, not intensity.
5. **Stopping potential** V₀ is the retarding potential at which photocurrent stops; eV₀ = K_max.

**Rules.** K_max = eV₀ (J).

**Worked example.** V₀ = 1.5 V: K_max = 1.5 eV = 2.4 × 10⁻¹⁹ J.

**Common errors**
- Saying brighter light gives faster electrons.

### 11.3 Hertz and Lenard's observations

**Definition.** Hertz (1887) noticed sparks between metal electrodes were stronger when UV light fell on them; Lenard (and Hallwachs) showed that emitted particles were electrons using electric and magnetic fields.

**Key facts**
1. Metals such as Zn, Cd and Mg respond to UV; alkali metals respond even to visible light.
2. Emission needs light above a threshold frequency.
3. The emission was found to be nearly instantaneous.
4. Classical wave theory fails to explain the threshold, the instant response, and K_max being independent of intensity.

**Worked example.** (Qualitative) Zinc (φ₀ ≈ 4.3 eV) shows effect under UV but not under visible light (max 3.1 eV).

**Common errors**
- Crediting Hertz and Lenard with the explanation (that is Einstein).

> ⚠️ Unverified — the work function of zinc (about 4.3 eV) is a typical textbook value; tables differ by decimal.

### 11.4 Einstein's photoelectric equation and the particle nature of light

**Definition.** **Einstein's equation**: hν = φ₀ + K_max, where K_max = ½mv²_max = eV₀. Light travels as quanta (photons).

**Key facts**
1. Each photon gives all its energy to one electron.
2. hν₀ = φ₀; so K_max = h(ν − ν₀).
3. Graph of V₀ vs ν is a straight line with slope h/e, intercept −φ₀/e; independent of the metal's nature in slope.
4. Verified by Millikan (1916).

**Rules.** eV₀ = hν − φ₀ (J); slope = h/e.

**Worked example.** λ = 300 nm on a metal with φ₀ = 2.3 eV: E = 1240/300 = 4.13 eV; K_max = 4.13 − 2.3 = 1.83 eV; V₀ = 1.83 V.

**Common errors**
- Using intensity in the equation.
- Taking the slope of the K_max graph as h/e (that graph's slope is h).

### 11.5 Experimental study of the photoelectric effect

**Definition.** Light falls on a photosensitive plate (emitter) in an evacuated tube; a collector plate with variable potential measures the current.

**Key facts**
1. Photocurrent rises with intensity at fixed ν and V; saturates at high positive V.
2. Stopping potential is the same for different intensities and increases with ν.
3. Frequency below ν₀: no current, whatever the intensity.
4. Time lag < 10⁻⁹ s.

**Worked example.** From a V₀–ν graph: two points (5 × 10¹⁴ Hz, 0.3 V) and (7 × 10¹⁴ Hz, 1.1 V): slope = 0.8/2 × 10¹⁴ = 4 × 10⁻¹⁵ V s; h = e × slope = 1.6 × 10⁻¹⁹ × 4 × 10⁻¹⁵ = 6.4 × 10⁻³⁴ J s (close to 6.63 × 10⁻³⁴).

**Common errors**
- Plotting K_max in V without converting the unit.

> **🧠 Mnemonic — features of the photoelectric effect**
> **"TIP: Threshold, Instant, Proportional"**
> T — Threshold frequency exists
> I — Instantaneous emission
> P — Photocurrent proportional to intensity (K_max depends on frequency)
> *Why it sticks:* all three are things wave theory could not predict.

### 11.6 Matter waves — wave nature of particles

**Definition.** **Matter waves** (de Broglie, 1924): a moving particle has an associated wave. Confirmed by Davisson and Germer's electron diffraction from nickel (1927).

**Key facts**
1. Every moving particle has a wavelength; for macroscopic objects it is too small to observe.
2. Electrons accelerated through V volts: λ = 1.227/√V nm.
3. Matter waves are not electromagnetic.
4. Wave nature of electrons is the basis of the electron microscope.

**Worked example.** Electron accelerated through 100 V: λ = 1.227/√100 = 0.1227 nm.

**Common errors**
- Applying the electron formula to protons or alpha particles without changing mass and charge.

### 11.7 de Broglie relation

**Definition.** The **de Broglie wavelength** of a particle of momentum p is λ = h/p = h/(mv).

**Key facts**
1. For KE K: λ = h/√(2mK). For charge q through V: λ = h/√(2mqV).
2. For same KE, lighter particle has longer λ; same V: λ ∝ 1/√(mq).
3. For a photon λ = h/p as well.

**Rules.** λ = h/(mv) (m).

**Worked example.** 0.1 kg ball at 10 m/s: λ = 6.63 × 10⁻³⁴/(0.1 × 10) = 6.63 × 10⁻³⁴ m (unobservable). Electron at 10⁶ m/s: λ = 6.63 × 10⁻³⁴/(9.1 × 10⁻³¹ × 10⁶) = 7.3 × 10⁻¹⁰ m.

**Common errors**
- Using relativistic momentum where unnecessary.

---

## Unit VIII — Atoms and Nuclei

**Chapter 12: Atoms**

### 12.1 Alpha-particle scattering experiment

**Definition.** In the **Geiger–Marsden experiment** (under Rutherford, 1911), alpha particles from a radioactive source were directed at thin gold foil and the scattering was counted on a fluorescent screen.

**Key facts**
1. Most α-particles passed straight through.
2. A small fraction deflected by small angles; about 1 in 8000 deflected by more than 90°; a few went back (~180°).
3. Conclusion: the atom is mostly empty space; positive charge and mass are concentrated in a tiny nucleus (~10⁻¹⁵ m versus atom ~10⁻¹⁰ m).
4. Impact parameter b small gives large scattering angle.

**Worked example.** Closest approach of an α of KE 5 MeV to a gold nucleus (Z = 79): r₀ = 2kZe²/K = 2 × 9 × 10⁹ × 79 × (1.6 × 10⁻¹⁹)²/(5 × 1.6 × 10⁻¹³) = 4.55 × 10⁻¹⁴ m.

**Common errors**
- Saying the electrons deflected α-particles (they are far too light).

> ⚠️ Unverified — the "1 in 8000" figure is the value quoted in the NCERT text for back-scattered particles; later editions state it in different forms.

### 12.2 Rutherford's model

**Definition.** **Rutherford's nuclear model**: the atom has a tiny, dense, positively charged nucleus; electrons revolve around it in orbits under Coulomb attraction.

**Key facts**
1. Centripetal force from electrostatic attraction.
2. Limitations: an accelerating electron should radiate and spiral into the nucleus (no stability); it predicts continuous spectrum, whereas atoms give line spectra.

**Worked example.** (Qualitative) A classical electron orbiting would lose energy continuously and fall in within about 10⁻⁸ s; real atoms are stable.

**Common errors**
- Assigning Rutherford's model the discrete orbits (that is Bohr).

### 12.3 Bohr model of the hydrogen atom

**Definition.** **Bohr's postulates**: (1) electrons revolve in certain stable circular **stationary orbits** without radiating; (2) the angular momentum is quantised: mvr = nh/2π (n = 1, 2, 3…); (3) a photon is emitted or absorbed when an electron jumps between orbits: hν = E_i − E_f.

**Key facts**
1. Explains the stability of atoms and the discrete spectrum of hydrogen.
2. Works for hydrogen-like (single electron) ions.
3. Fails for multi-electron atoms and fine structure.

**Worked example.** Transition n = 3 → 2 in hydrogen emits a photon of energy E = 13.6(1/4 − 1/9) = 13.6 × 0.1389 = 1.89 eV.

**Common errors**
- Saying electrons radiate in stationary orbits.

### 12.4 Radius, velocity and energy of the electron in the nth orbit

**Definition.** Equating Coulomb force to centripetal force with the angular momentum condition gives the following results.

**Key facts**
1. r_n = n²h²ε₀/(πm e²) = 0.529 n² Å (r₁ = a₀ = 0.529 × 10⁻¹⁰ m).
2. v_n = e²/(2ε₀ n h) = (c/137)/n ≈ 2.19 × 10⁶/n m s⁻¹.
3. E_n = −13.6/n² eV (Z = 1); for hydrogen-like ions E_n = −13.6 Z²/n² eV.
4. Kinetic energy = −E_n (positive); potential energy = 2E_n; total = −KE.
5. Ionisation energy of hydrogen = 13.6 eV. n = 1 is the ground state.

**Rules.** r_n ∝ n² ; v_n ∝ 1/n ; E_n = −13.6/n² eV.

**Worked example.** n = 3: r₃ = 9 × 0.529 = 4.76 Å; v₃ = 2.19 × 10⁶/3 = 7.3 × 10⁵ m/s; E₃ = −13.6/9 = −1.51 eV.

**Common errors**
- Treating E_n as positive; bound states have negative energy.
- Using n² in the velocity.

> **🧠 Mnemonic — how orbit quantities scale with n**
> **"R-square, V-inverse, E-inverse-square"**
> R — radius r ∝ n²
> V — velocity v ∝ 1/n
> E — energy magnitude ∝ 1/n²
> *Why it sticks:* radius grows quickly while speed and binding drop as the electron moves out.

### 12.5 Hydrogen line spectra (qualitative only)

**Definition.** Hydrogen's emission spectrum consists of discrete lines given by 1/λ = R(1/n_f² − 1/n_i²), with Rydberg constant R = 1.097 × 10⁷ m⁻¹.

**Key facts**
1. **Lyman** (n_f = 1): ultraviolet.
2. **Balmer** (n_f = 2): visible (and near UV).
3. **Paschen** (n_f = 3), **Brackett** (4), **Pfund** (5): infrared.
4. Series limit corresponds to n_i = ∞.
5. Longest-wavelength line of a series: n_i = n_f + 1.

**Rules.** 1/λ = R(1/n_f² − 1/n_i²) (m⁻¹).

**Worked example.** Balmer, first line (n_i = 3): 1/λ = 1.097 × 10⁷ × (1/4 − 1/9) = 1.097 × 10⁷ × 0.1389 = 1.524 × 10⁶; λ = 656 nm.

**Common errors**
- Swapping n_f and n_i (negative wavelength).

> **🧠 Mnemonic — hydrogen series (n_f = 1 to 5)**
> **"Large Bears Prefer Boring Pies"**
> L — Lyman (n = 1, UV)
> B — Balmer (n = 2, visible)
> P — Paschen (n = 3, IR)
> B — Brackett (n = 4, IR)
> P — Pfund (n = 5, IR)
> *Why it sticks:* the initials are in the order of increasing n_f and the first one is the only UV series.

**Chapter 13: Nuclei**

### 13.1 Composition and size of the nucleus

**Definition.** The nucleus consists of Z protons and N = A − Z neutrons (A = mass number). **Isotopes** have the same Z; **isobars** the same A; **isotones** the same N.

**Key facts**
1. Radius R = R₀A^(1/3), R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m).
2. Nuclear density ≈ 2.3 × 10¹⁷ kg m⁻³, independent of A.
3. Atomic mass unit: 1 u = 1/12 of the mass of ¹²C = 1.66 × 10⁻²⁷ kg.
4. Mass of proton ≈ 1.00728 u; neutron ≈ 1.00866 u.

**Rules.** R = 1.2 × 10⁻¹⁵ A^(1/3) m.

**Worked example.** For A = 27: R = 1.2 × 3 = 3.6 fm; for A = 125, R = 6 fm.

**Common errors**
- Writing N = A + Z.

### 13.2 Nuclear force

**Definition.** The **nuclear force** is the strong attractive force that holds nucleons together in the nucleus.

**Key facts**
1. Much stronger than electrostatic (at ~1 fm) and short-ranged (a few fm).
2. Charge independent: p–p, n–n, p–n forces are about equal.
3. Attractive at ~0.8 fm to a few fm, repulsive below ≈ 0.8 fm.
4. Saturated, non-central, not given by an inverse-square law.

**Worked example.** (Qualitative) At 1 fm the p–p Coulomb repulsion is ~ 230 N (k e²/r² = 9 × 10⁹ × 2.56 × 10⁻³⁸/10⁻³⁰), far smaller than the nuclear attraction at that range.

**Common errors**
- Saying the nuclear force follows 1/r².

### 13.3 Mass–energy relation

**Definition.** **Einstein's mass–energy relation**: E = mc²; mass and energy are equivalent.

**Key facts**
1. 1 u corresponds to 931.5 MeV (≈ 931 MeV).
2. Q-value of a reaction: Q = (mass of reactants − mass of products)c².
3. Mass change of 1 u releases 931 MeV.

**Rules.** E = mc² (J); E (MeV) = Δm (u) × 931.

**Worked example.** Δm = 0.02 u: E = 0.02 × 931 = 18.6 MeV.

**Common errors**
- Using kg and MeV together without conversion.

### 13.4 Mass defect

**Definition.** **Mass defect** Δm is the difference between the sum of masses of the free nucleons and the actual mass of the nucleus: Δm = Zm_p + (A − Z)m_n − M.

**Key facts**
1. It is always positive for a bound nucleus.
2. The missing mass was released as binding energy.

**Rules.** Δm = [Zm_p + (A − Z)m_n] − M (u).

**Worked example.** Helium-4: Z = 2, N = 2; m_p = 1.00728, m_n = 1.00866, M(nucleus) = 4.00151. Sum = 2.01456 + 2.01732 = 4.03188; Δm = 4.03188 − 4.00151 = 0.03037 u.

**Common errors**
- Using atomic masses and nuclear masses inconsistently.

> ⚠️ Unverified — the particle masses are the standard textbook values to 5 or 6 digits; use the values supplied in the problem.

### 13.5 Binding energy per nucleon and its variation with mass number

**Definition.** **Binding energy** BE = Δm c² (= 931 Δm MeV). **Binding energy per nucleon** = BE/A.

**Key facts**
1. BE/A rises steeply for light nuclei, peaks at about 8.75 MeV near A ≈ 56 (iron), then slowly falls to ~7.6 MeV for A ≈ 238.
2. Mean value is ≈ 8 MeV over the broad middle range.
3. ⁴He is unusually stable (7.07 MeV), as are ¹²C and ¹⁶O.
4. Higher BE/A means greater stability. Fission of heavy nuclei and fusion of light nuclei both move towards higher BE/A, releasing energy.

**Rules.** BE = Δm × 931.5 MeV ; BE/A in MeV/nucleon.

**Worked example.** For ⁴He: BE = 0.03037 × 931.5 = 28.3 MeV; BE/A = 7.07 MeV/nucleon.

**Common errors**
- Saying uranium has the highest BE/A (iron does).

### 13.6 Nuclear fission

**Definition.** **Nuclear fission** is the splitting of a heavy nucleus into two lighter nuclei with release of energy and neutrons, e.g. ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + energy.

**Key facts**
1. About 200 MeV released per fission of ²³⁵U.
2. Chain reaction: secondary neutrons start further fissions; controlled in reactors (moderator, control rods, coolant), uncontrolled in a bomb.
3. Slow (thermal) neutrons favour ²³⁵U fission; moderators: heavy water, graphite; control rods: cadmium, boron.
4. Multiplication factor k = 1 (steady), > 1 (supercritical).

**Rules.** Energy released = (Σm_reactants − Σm_products)c².

**Worked example.** One kg of ²³⁵U has 6.02 × 10²⁶/235 = 2.56 × 10²⁴ nuclei; energy = 2.56 × 10²⁴ × 200 MeV = 5.1 × 10²⁶ MeV = 8.2 × 10¹³ J.

**Common errors**
- Saying a nuclear reactor works like a bomb.

### 13.7 Nuclear fusion

**Definition.** **Nuclear fusion** is the joining of light nuclei into a heavier one with release of energy, e.g. ²H + ²H → ³He + n + 3.27 MeV.

**Key facts**
1. Needs temperature ~10⁷ to 10⁸ K to overcome Coulomb repulsion (thermonuclear reaction).
2. Source of stellar energy: proton–proton chain, 4 ¹H → ⁴He + 2e⁺ + 2ν + 26 MeV (approx.).
3. Energy per unit mass is greater than for fission.
4. Controlled fusion is not yet practical.

**Worked example.** p–p chain: 26 MeV per 4 protons; per nucleon 6.5 MeV, versus 200/235 = 0.85 MeV per nucleon in fission.

**Common errors**
- Saying fusion occurs for heavy nuclei.

> **🧠 Mnemonic — fission vs fusion**
> **"Fission Splits; Fusion Fuses"**
> Fission — splits Heavy into lighter (e.g. U-235); needs slow neutrons
> Fusion — fuses Light into heavier (e.g. H → He); needs very high temperature
> *Why it sticks:* the Sun fuses, a reactor splits; the sound of each word matches the action.

---

## Unit IX — Electronic Devices

**Chapter 14: Semiconductor Electronics: Materials, Devices and Simple Circuits**

### 14.1 Energy bands in conductors, semiconductors and insulators (qualitative only)

**Definition.** In solids, atomic levels broaden into the **valence band** (VB) and **conduction band** (CB), separated by a forbidden gap E_g.

**Key facts**
1. **Conductor**: bands overlap or CB partly filled (E_g ≈ 0).
2. **Semiconductor**: small gap (Ge ≈ 0.67 eV; Si ≈ 1.1 eV).
3. **Insulator**: large gap (> 3 eV, diamond ~ 5.4 eV).
4. Temperature rise: resistance of semiconductor falls.

**Worked example.** At absolute zero silicon has a full VB and empty CB: it acts as an insulator; at room temperature a few electrons cross the 1.1 eV gap.

**Common errors**
- Putting the gap of conductors at several eV.

> ⚠️ Unverified — band-gap figures vary slightly between sources (Si 1.1 eV, Ge 0.67 eV are the standard NCERT values).

### 14.2 Intrinsic and extrinsic semiconductors — p-type and n-type

**Definition.** An **intrinsic** semiconductor is pure (n_e = n_h = n_i). An **extrinsic** semiconductor is doped. **n-type**: pentavalent dopant (P, As, Sb) gives extra electrons (donor). **p-type**: trivalent dopant (B, Al, In, Ga) creates holes (acceptor).

**Key facts**
1. Majority carriers: electrons in n-type, holes in p-type.
2. Mass-action law: n_e n_h = n_i².
3. Doped semiconductors are electrically neutral overall.
4. Total current I = I_e + I_h.

**Worked example.** n_i = 1.5 × 10¹⁶ m⁻³ and n_e = 5 × 10²² m⁻³ in n-type: n_h = n_i²/n_e = 2.25 × 10³²/5 × 10²² = 4.5 × 10⁹ m⁻³.

**Common errors**
- Saying p-type is positively charged.

> **🧠 Mnemonic — dopants**
> **"Five gives n, Three gives p"**
> Five — pentavalent (P, As, Sb) gives extra electrons: n-type (negative)
> Three — trivalent (B, Al, In, Ga) gives holes: p-type (positive carriers)
> *Why it sticks:* donors have more valence electrons so the type is the carrier sign they release.

### 14.3 p–n junction

**Definition.** A **p–n junction** is formed by joining p-type and n-type semiconductor. Diffusion of carriers creates a **depletion region** and a barrier potential (about 0.7 V for Si, 0.3 V for Ge).

**Key facts**
1. Diffusion current flows from p to n side; drift current opposes it; at equilibrium net current = 0.
2. Depletion width ~ 10⁻⁶ m; barrier field points from n to p.
3. **Forward bias** (p to +): barrier reduces, current large. **Reverse bias**: barrier increases, tiny current (µA).

**Worked example.** A Si diode in forward bias with 5 V supply, series 430 Ω resistor: I = (5 − 0.7)/430 = 10 mA.

**Common errors**
- Saying the depletion region has mobile carriers.

### 14.4 Semiconductor diode — I–V characteristics in forward and reverse bias

**Definition.** The **I–V characteristic** of a diode shows current versus applied voltage.

**Key facts**
1. Forward: negligible current until the **knee (threshold) voltage** (about 0.7 V Si, 0.2–0.3 V Ge), then rapid rise.
2. Reverse: small reverse saturation current (of the order of µA, much less for Si), nearly constant, nearly constant, until breakdown.
3. Dynamic resistance r = ΔV/ΔI (forward: tens of ohms; reverse: very large).
4. The diode is a non-ohmic device.

**Rules.** r_d = ΔV/ΔI (Ω).

**Worked example.** Forward current changes from 10 mA to 20 mA when V rises from 0.70 V to 0.73 V: r = 0.03/0.01 = 3 Ω.

**Common errors**
- Treating the forward characteristic as linear from the origin.

### 14.5 Application of the junction diode as a rectifier

**Definition.** A **rectifier** converts AC into DC using the one-way conduction of a diode.

**Key facts**
1. **Half-wave**: one diode conducts in one half-cycle; output frequency = input frequency; ripple high.
2. **Full-wave**: two diodes with a centre-tapped transformer (or four in a bridge); output frequency = 2 × input.
3. A filter (capacitor or LC) smooths the output.
4. Efficiency: half-wave max 40.6%, full-wave 81.2% (standard values; not required by the syllabus).

**Rules.** f_out(full-wave) = 2 f_in.

**Worked example.** Mains at 50 Hz: half-wave ripple = 50 Hz; full-wave ripple = 100 Hz.

**Common errors**
- Saying the rectifier output is pure DC without a filter.

---

## Practicals — Section A and Section B Experiments

The record must contain at least six experiments, three from each section. The annual examination sets one experiment from each section (10 + 10 marks); the record carries 3, attendance 5 and viva 2, a total of 30. These are brief notes; consult the NCERT Laboratory Manual for the full procedure.

### P.A1 Resistivity of a wire by plotting V against I

**Principle.** For an ohmic wire V = IR, so the slope of the V–I graph is R, and ρ = RA/l.
**Apparatus.** Wire of known length, battery, rheostat, voltmeter, ammeter, key, screw gauge.
**Method.** Measure l and diameter d (mean of several readings, corrected for zero error). Vary current with the rheostat, note I and V, plot V vs I.
**Calculation.** ρ = (π d²/4)(R/l) with R = slope. Example: slope = 5 Ω, d = 0.4 mm, l = 1 m: A = π(0.2 × 10⁻³)² = 1.26 × 10⁻⁷ m²; ρ = 5 × 1.26 × 10⁻⁷/1 = 6.3 × 10⁻⁷ Ω m.
**Precautions.** Keep current small (heating), check zero errors, avoid kinks in wire.

### P.A2 Resistance of a wire with a metre bridge

**Principle.** Wheatstone balance: R/X = l/(100 − l).
**Method.** Unknown X in the left gap, resistance box R in the right; find the balance point l by sliding the jockey; take several R values.
**Calculation.** X = R(100 − l)/l. Example: R = 10 Ω, l = 40 cm: X = 10 × 60/40 = 15 Ω.
**Precautions.** Balance point near the middle (40–60 cm); do not drag the jockey; interchange X and R to reduce end errors.

### P.A3 Laws of combination of resistances (series or parallel)

**Principle.** Series R_s = R₁ + R₂; parallel 1/R_p = 1/R₁ + 1/R₂.
**Method.** Find R₁, R₂ separately by a metre bridge, then their combination; compare calculated and observed values.
**Example.** 6 Ω and 3 Ω in parallel: R_p = 18/9 = 2 Ω.
**Precautions.** Clean the connecting ends; thick connecting wires.

### P.A4 Galvanometer resistance by half-deflection method; figure of merit

**Principle.** With R large, the deflection θ is set; after connecting a shunt S so that deflection becomes θ/2, G = RS/(R − S). Figure of merit k = E/[(R + G)θ] (current per division).
**Calculation.** Example: R = 5000 Ω, S = 100 Ω: G = 5000 × 100/4900 ≈ 102 Ω. With E = 2 V, θ = 20 div, R = 9898 Ω: k = 2/[(9898 + 102) × 20] = 1 × 10⁻⁵ A/div.
**Precautions.** Keep S ≪ R; make the cell steady.

### P.A5 Conversion of a galvanometer into an ammeter or voltmeter

**Principle.** Ammeter: shunt S = I_gG/(I − I_g) in parallel. Voltmeter: series R = V/I_g − G.
**Method.** Calculate the value, set it on the resistance box, connect, and verify against a standard ammeter or voltmeter.
**Example.** G = 100 Ω, I_g = 2 mA, V = 3 V: R = 3/0.002 − 100 = 1400 Ω.
**Precautions.** Use the value of I_g from the figure-of-merit experiment.

### P.A6 Frequency of AC mains using a sonometer

**Principle.** The wire, driven by an electromagnet on AC, vibrates at the mains frequency 50 Hz (a magnetised wire: at the mains frequency; an unmagnetised iron wire: the vibration is at twice, since the force ∝ B²). Resonance at the length l gives ν = (1/2l)√(T/μ).
**Method.** Adjust the length until the paper rider on the wire flies off (maximum amplitude); note l; T = Mg.
**Example.** l = 0.45 m, T = 4.9 N, μ = 1.2 × 10⁻³ kg/m: ν = (1/0.9)√(4.9/1.2 × 10⁻³) = 1.11 × 64 = 71 Hz (illustrative, not a measured result).
**Precautions.** Smooth pulley, wire straight, small increments of length.

> ⚠️ Unverified — the factor of two for an unmagnetised wire is the standard laboratory explanation; follow the manual for the arrangement prescribed.

### P.B1 Concave mirror — v for different u; focal length

**Principle.** 1/v + 1/u = 1/f. A u–v graph or a 1/u–1/v graph gives f.
**Method.** Place a lighted object at several distances beyond f; find the real image on a screen; record u, v. Rough f by distant object.
**Example.** u = −30 cm, v = −30 cm (object at 2f): f = −15 cm.
**Precautions.** Object and mirror aligned, no parallax.

### P.B2 Focal length of a convex mirror using a convex lens

**Principle.** A convex lens forms a real image at I; the mirror is placed between the lens and I so that the image coincides with the object (light returns on itself); then the distance mirror–I equals the mirror's radius R, so f = R/2.
**Example.** Mirror–I distance = 24 cm: R = 24 cm; f = 12 cm.
**Precautions.** Use a lens of f less than the distance used.

### P.B3 Focal length of a convex lens by u–v (or 1/u–1/v) graph

**Principle.** 1/v − 1/u = 1/f. A graph of 1/v against 1/u is a straight line with intercepts 1/f on both axes. A u–v graph meets the line v = −u at u = v = 2f.
**Example.** u = −30 cm, v = 60 cm: 1/f = 1/60 + 1/30 = 1/20; f = 20 cm.
**Precautions.** Choose u > f; take mean of several readings; illumination uniform.

### P.B4 Angle of minimum deviation of a prism (i–δ graph)

**Principle.** The i–δ curve has a minimum δ_m at i = e. n = sin[(A + δ_m)/2]/sin(A/2).
**Method.** Measure A; trace rays for angles i from 35° to 60°; measure δ; plot.
**Example.** A = 60°, δ_m = 40°: n = sin 50°/sin 30° = 0.766/0.5 = 1.53.
**Precautions.** Pins vertical, separated by at least 10 cm.

### P.B5 Refractive index of a glass slab with a travelling microscope

**Principle.** n = real thickness/apparent thickness.
**Method.** Focus the microscope on a mark (reading R₁), then on the mark seen through the slab (R₂), then on a lycopodium powder dusted on top of the slab (R₃). n = (R₃ − R₁)/(R₃ − R₂).
**Example.** R₁ = 2.50 cm, R₂ = 3.10 cm, R₃ = 4.50 cm: n = 2.00/1.40 = 1.43.
**Precautions.** Find the vernier constant; avoid backlash by approaching in one direction.

### P.B6 Refractive index of a liquid using a convex lens and plane mirror

**Principle.** A plane mirror under a convex lens returns the image at the object when the pin is at the lens's focus (f₁ with the lens alone). A liquid between lens and mirror forms a plano-concave liquid lens: 1/f_L = 1/f₁ − 1/f₂, and n = 1 + R/f_L, where R is the radius of the lens surface in contact with the liquid.
**Example.** f₁ = 20 cm, f₂ (combination) = 50 cm, then 1/f_L = 1/20 − 1/50 = 0.03; f_L = 33.3 cm. With R = 20 cm: n = 1 + 20/33.3 = 1.60 (illustrative; for water f_L is larger and n ≈ 1.33).
**Precautions.** Use a small liquid quantity; clean the surfaces.

> ⚠️ Unverified — formulae for this experiment vary with the arrangement and sign convention; use the version in the NCERT Laboratory Manual. The numbers above are illustrative, chosen for arithmetic only.

### P.B7 I–V characteristic of a p–n junction diode

**Principle.** A diode conducts in forward bias above a knee voltage and negligibly in reverse bias.
**Method.** Forward: p to positive; record I with V from 0 in 0.1 V steps (mA meter, voltmeter). Reverse: reverse polarity; µA meter, V up to a few volts.
**Calculation.** Dynamic resistance r = ΔV/ΔI from the steep part of the forward curve.
**Precautions.** Do not exceed rated forward current (use a series resistor); do not exceed rated reverse voltage.

> **🧠 Mnemonic — diode connection**
> **"P to Plus, N to Negative: forward"**
> P — p-side to Positive terminal gives forward bias
> N — n-side to Negative terminal gives forward bias
> *Why it sticks:* the letters match, so mismatched polarity means reverse bias.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the three charge densities | LSV | L — Linear λ (C/m); S — Surface σ (C/m²); V — Volume ρ (C/m³) |
| 2 | properties of field lines | SECNO | S — Start on + and end on −; E — Exit conductors perpendicular; C — Cannot cross; N — No closed loops; O — Opposite charges attract (lines stretch like rubber) |
| 3 | Gauss's three standard fields | L-S-S: "Line 1/r, Sheet constant, Shell 1/r²" | L — Line charge: E = λ/(2πε₀r); S — Sheet: E = σ/(2ε₀), distance-independent; S — Shell (outside): E = q/(4πε₀r²); inside zero |
| 4 | capacitor vs resistor combinations | "Capacitors are Contrary" | C — Capacitors in Parallel add directly (like resistors in series); C — Capacitors in series add reciprocally (like resistors in parallel) |
| 5 | Kirchhoff's rules | "JC–LE" | J — Junction rule; C — Charge conserved; L — Loop rule; E — Energy conserved |
| 6 | Fleming's left-hand rule (motor) | FBI | F — Force (thumb); B — field B (forefinger); I — current (middle finger) |
| 7 | magnetic classes and examples | "Dia = Down (repelled); Para = Pulled (weakly); Ferro = Fierce" | Dia — Diamagnetic: repelled, χ < 0 (Bi, Cu, Pb, H₂O); Para — Paramagnetic: weakly pulled, χ > 0 small (Al, Na, Ca, O₂, Pt); Ferro — Ferromagnetic: fiercely pulled, χ huge (Fe, Co, Ni) |
| 8 | phase in AC circuits | ELI the ICE man | ELI — in an inductor (L), emf (E) leads current (I); ICE — in a capacitor (C), current (I) leads emf (E); (the lead is 90° in each case) |
| 9 | transformer energy losses | "CHEF" | C — Copper (winding resistance) loss; H — Hysteresis loss; E — Eddy-current loss; F — Flux leakage |
| 10 | EM spectrum, long wavelength to short | "Real Men In Vests Use X-ray Glasses" | R — Radio waves; M — Microwaves; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma rays |
| 11 | which lens is long and which is short | "Telescope Objective is Large; Microscope Objective is Little" | T-O-L — Telescope: Objective Large focal length; M-O-L — Microscope: Objective Little focal length |
| 12 | features of the photoelectric effect | "TIP: Threshold, Instant, Proportional" | T — Threshold frequency exists; I — Instantaneous emission; P — Photocurrent proportional to intensity (K_max depends on frequency) |
| 13 | how orbit quantities scale with n | "R-square, V-inverse, E-inverse-square" | R — radius r ∝ n²; V — velocity v ∝ 1/n; E — energy magnitude ∝ 1/n² |
| 14 | hydrogen series (n_f = 1 to 5) | "Large Bears Prefer Boring Pies" | L — Lyman (n = 1, UV); B — Balmer (n = 2, visible); P — Paschen (n = 3, IR); B — Brackett (n = 4, IR); P — Pfund (n = 5, IR) |
| 15 | fission vs fusion | "Fission Splits; Fusion Fuses" | Fission — splits Heavy into lighter (e.g. U-235); needs slow neutrons; Fusion — fuses Light into heavier (e.g. H → He); needs very high temperature |
| 16 | dopants | "Five gives n, Three gives p" | Five — pentavalent (P, As, Sb) gives extra electrons: n-type (negative); Three — trivalent (B, Al, In, Ga) gives holes: p-type (positive carriers) |
| 17 | diode connection | "P to Plus, N to Negative: forward" | P — p-side to Positive terminal gives forward bias; N — n-side to Negative terminal gives forward bias |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/TR-Tripura/TR_Class-12_Science-PCM.md` (§3.1 Physics)
- NCERT / SCERT, Physics, Class XII, Parts I and II (rationalised edition); NCERT, Laboratory Manual of Physics for Class XII
- TBSE Class XII Physics course structure and practical list (2026-27), via the parent file
- Numerical constants: standard NCERT values; worked examples are illustrative
