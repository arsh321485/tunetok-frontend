---
notes_for: school|DL|Class-12|Science-PCM
board: DBSE / CBSE (Delhi)
level: Class 12 (Senior Secondary / Board)
subject: Physics (042)
textbook: Physics Part I and Part II (NCERT, Class XII)
session: 2026-27
units_covered: 9
mnemonic_count: 7
last_written: 2026-10-16
---

# Delhi Class 12 PCM — Physics (042): Complete Study Notes

*Based on the syllabus in `../DL_Class-12_Science-PCM.md` · Textbook: Physics Part I and Part II (NCERT, Class XII)*

## How to use these notes

Every unit and sub-topic of the Delhi (CBSE-pattern) Physics syllabus has its own heading, in syllabus order. Each sub-topic gives Definition, Key facts, Formulas, a numerical Worked example, Common errors, and a Mnemonic block where a list or sequence exists. Formulas are in plain text (e = 1.6e-19 C, k = 9e9 N m^2/C^2, eps0 = 8.85e-12). All mnemonics are collected at the end.


---

## Unit I — Electrostatics


### 1.1 Charge, Coulomb's law, superposition

**Definition.** **Electric charge** is the property of matter due to which it experiences force in an electric field; it is quantised (q = ne), conserved and additive. **Coulomb's law**: the force between two point charges is proportional to the product of charges and inversely proportional to the square of the distance between them.

**Key facts**

1. Two kinds of charge: like repel, unlike attract.
2. Quantisation: q = ne, e = 1.6 x 10^-19 C.
3. Conservation: net charge of an isolated system is constant.
4. Force acts along the line joining the charges; obeys Newton's third law.
5. In a medium of relative permittivity er, force reduces by factor er.

**Rules / formulas**

- F = k q1 q2 / r^2, k = 1/(4 pi eps0) = 9 x 10^9 N m^2 C^-2 (vacuum).
- Vector form: F12 = k q1 q2 r_hat / r^2.
- Superposition: net force on a charge = vector sum of forces due to each other charge.

**Worked example**

Two charges 4 uC and 9 uC are 30 cm apart. F = 9e9 x 4e-6 x 9e-6 / (0.3)^2 = 9e9 x 36e-12 / 0.09 = 3.6 N (repulsive).

**Common errors**

- Using cm instead of m in r.
- Adding forces as scalars instead of vectors.
- Forgetting that Coulomb's law is for point charges (or spheres, as if charge at centre).


### 1.2 Electric field and field lines

**Definition.** **Electric field** E at a point is the force per unit positive test charge placed there (test charge vanishingly small): E = F/q. **Field lines** are curves whose tangent gives the field direction.

**Key facts**

1. Unit: N/C or V/m.
2. Field of point charge: E = kq/r^2, radially outward for +q.
3. Field lines start on +ve, end on -ve charges, never intersect, never form closed loops in electrostatics.
4. Density of lines represents field strength.
5. Lines are perpendicular to a conductor surface.

**Rules / formulas**

- E = F/q = kq/r^2.
- Line charge: E = lambda / (2 pi eps0 r).
- Infinite plane sheet: E = sigma / (2 eps0). Conductor surface: E = sigma / eps0.

**Worked example**

Find E at 10 cm from a 5 nC charge. E = 9e9 x 5e-9 / (0.1)^2 = 45/0.01 = 4500 N/C, directed away from the charge.

**Common errors**

- Believing field lines are particle paths.
- Thinking two field lines can cross at a neutral point.
- Using E = kq/r^2 inside a charged shell (field is zero inside).


### 1.3 Dipole and torque

**Definition.** An **electric dipole** is a pair of equal and opposite charges +q and -q separated by a small distance 2a; its **dipole moment** p = q x 2a points from -q to +q.

**Key facts**

1. Unit of p: C m.
2. Axial point field: E = 2kp/r^3 (along p). Equatorial point field: E = -kp/r^3 (opposite to p).
3. Field of dipole falls as 1/r^3 (faster than a point charge).
4. Torque tends to align p with E.

**Rules / formulas**

- Torque: tau = p x E, magnitude pE sin(theta).
- Potential energy: U = -pE cos(theta); stable equilibrium at theta = 0, unstable at 180 degrees.
- Work to rotate from theta1 to theta2: W = pE (cos theta1 - cos theta2).

**Worked example**

Dipole p = 4e-9 C m in E = 5e4 N/C at 30 degrees. tau = pE sin30 = 4e-9 x 5e4 x 0.5 = 1e-4 N m.

**Common errors**

- Treating axial and equatorial fields as equal.
- Wrong direction of p (it is from negative to positive).
- Mixing up stable (theta = 0) and unstable (theta = 180) positions.


### 1.4 Gauss's theorem and applications

**Definition.** **Gauss's theorem**: the total electric flux through a closed surface equals 1/eps0 times the net charge enclosed by it.

**Key facts**

1. Flux = integral E . dA, unit N m^2/C.
2. Valid for any closed surface; E in the law is the total field due to all charges, but flux depends only on enclosed charge.
3. Use symmetry to choose Gaussian surface (sphere, cylinder, pillbox).

**Rules / formulas**

- Flux = q_enclosed / eps0.
- Infinite line: E = lambda/(2 pi eps0 r).
- Infinite plane sheet: E = sigma/(2 eps0).
- Thin spherical shell: E = kq/r^2 for r >= R; E = 0 for r < R.
- Uniformly charged solid sphere (non-conducting): inside E = kQr/R^3.

**Worked example**

Flux through a cube enclosing a 8.85 nC charge: flux = 8.85e-9 / 8.85e-12 = 1000 N m^2/C.

**Common errors**

- Including charges outside the surface in q_enclosed.
- Applying the shell result inside a solid non-conducting sphere.
- Choosing a Gaussian surface without enough symmetry.


### 1.5 Potential and equipotential surfaces

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point. An **equipotential surface** has the same potential at every point.

**Key facts**

1. Unit: volt (J/C).
2. Point charge: V = kq/r (scalar).
3. Field is perpendicular to the equipotential surface and points toward decreasing potential.
4. No work is done moving a charge along an equipotential surface.
5. Equipotentials of a uniform field are parallel planes; of a point charge, concentric spheres.

**Rules / formulas**

- V = W/q = kq/r.
- E = -dV/dr.
- Dipole: V = k p cos(theta) / r^2 (zero on equatorial line).
- Potential difference VA - VB = work per unit charge from B to A.

**Worked example**

Potential at 3 cm from 6 nC: V = 9e9 x 6e-9 / 0.03 = 1800 V.

**Common errors**

- Adding potentials as vectors (it is a scalar; signs matter).
- Believing E = 0 implies V = 0.
- Drawing equipotentials that cross.


### 1.6 Potential energy of a system of charges

**Definition.** The **electric potential energy** of a system of charges is the work done in assembling them from infinity to their positions.

**Key facts**

1. Two charges: U = k q1 q2 / r.
2. Positive U for like charges, negative for unlike.
3. For n charges sum over all pairs.
4. Charge q in external field: U = qV.

**Rules / formulas**

- U = k q1 q2 / r12.
- Three charges: U = k (q1q2/r12 + q2q3/r23 + q1q3/r13).
- Dipole in field: U = -p . E.

**Worked example**

Three 1 uC charges at the corners of a triangle of side 10 cm: 3 pairs, each k q^2 / r = 9e9 x 1e-12 / 0.1 = 0.09 J, so U = 0.27 J.

**Common errors**

- Counting a pair twice.
- Dropping the sign of charges.
- Confusing potential energy with potential.


### 1.7 Conductors and dielectrics

**Definition.** A **conductor** has free charge carriers; a **dielectric** is an insulator with no free charges, which becomes polarised in an electric field.

**Key facts**

1. Inside a conductor in electrostatics E = 0 and potential is constant.
2. Charge resides only on the outer surface; E just outside = sigma/eps0, normal to surface.
3. Electrostatic shielding: cavity inside a conductor is free of external field.
4. Dielectric constant K = eps/eps0 > 1; for conductors K is taken as infinity.

**Rules / formulas**

- Field inside a dielectric slab: E = E0 / K.
- Surface charge at sharp points is more (corona discharge).

**Worked example**

A dielectric of K = 4 reduces a vacuum field of 8000 V/m to 8000/4 = 2000 V/m.

**Common errors**

- Saying a dielectric has no effect on field.
- Claiming charge sits inside a solid conductor.


### 1.8 Polarisation

**Definition.** **Polarisation** P is the dipole moment per unit volume developed in a dielectric placed in an external field.

**Key facts**

1. Non-polar molecules acquire induced dipole moments; polar molecules (H2O, HCl) align their permanent dipoles.
2. Induced bound charges on the faces produce a field opposite to the applied field, reducing the net field.
3. For linear dielectrics P = eps0 chi_e E; K = 1 + chi_e.

**Rules / formulas**

- E_net = E0 - E_induced = E0/K.
- Induced surface charge density: sigma_induced = sigma (1 - 1/K).

**Worked example**

In vacuum a plate has sigma = 8.85e-6 C/m^2 (E0 = 1e6 V/m). With K = 5 slab: E = 2e5 V/m, so induced surface charge = sigma (1 - 1/5) = 7.08e-6 C/m^2.

**Common errors**

- Thinking polarisation creates free charge.
- Mixing up polar and non-polar behaviour.


### 1.9 Capacitors in series and parallel

**Definition.** A **capacitor** stores charge; its **capacitance** C = Q/V (farad, F = C/V).

**Key facts**

1. Series: same charge on each; voltages add.
2. Parallel: same voltage; charges add.
3. Series reduces net capacitance; parallel increases it.

**Rules / formulas**

- Series: 1/C = 1/C1 + 1/C2 + ...
- Parallel: C = C1 + C2 + ...

**Worked example**

2 uF and 3 uF in series across 10 V: C = 6/5 = 1.2 uF, Q = 12 uC. V across 2 uF = 12/2 = 6 V; across 3 uF = 4 V.

**Common errors**

- Using the series formula for parallel (and vice versa).
- Equating voltages in series.

> **🧠 Mnemonic — Capacitor combination rules (opposite to resistors)**
> **CAPS FLIP**
> Series C: reciprocals add (like resistors in parallel)
> Parallel C: plain sum (like resistors in series)
> *Why it sticks:* Capacitors flip the resistor rules.


### 1.10 Parallel-plate capacitor with dielectric

**Definition.** A parallel-plate capacitor consists of two parallel conducting plates of area A at separation d; inserting a dielectric of constant K multiplies the capacitance by K.

**Key facts**

1. C0 = eps0 A / d.
2. With dielectric filling the gap: C = K eps0 A / d.
3. With a slab of thickness t: C = eps0 A / (d - t + t/K).
4. Battery connected: V constant, Q increases. Battery disconnected: Q constant, V decreases to V/K.

**Rules / formulas**

- C = K eps0 A / d.
- E between plates = sigma / (K eps0).

**Worked example**

Plates of area 100 cm^2, d = 1 mm: C0 = 8.85e-12 x 1e-2 / 1e-3 = 88.5 pF. With K = 6, C = 531 pF.

**Common errors**

- Forgetting whether the battery remains connected.
- Using d instead of (d - t + t/K) for partial slabs.


### 1.11 Energy stored

**Definition.** The **energy stored** in a charged capacitor is the work done in charging it.

**Key facts**

1. Energy is stored in the electric field between the plates.
2. Energy density u = (1/2) eps0 E^2 (J/m^3).
3. When a dielectric is inserted with the battery disconnected, energy decreases by factor K.

**Rules / formulas**

- U = (1/2) C V^2 = Q^2 / (2C) = (1/2) Q V.

**Worked example**

10 uF charged to 200 V: U = 0.5 x 10e-6 x 4e4 = 0.2 J.

**Common errors**

- Using U = QV (missing the half).
- Saying all battery energy is stored (half is lost as heat in charging).


---

## Unit II — Current Electricity


### 2.1 Current, drift velocity, mobility

**Definition.** **Electric current** is the rate of flow of charge, I = dq/dt. **Drift velocity** vd is the average velocity gained by free electrons under an electric field. **Mobility** mu = vd / E.

**Key facts**

1. Unit of I: ampere; current is a scalar.
2. Relaxation time tau: average time between collisions.
3. vd is of order 10^-4 m/s although the signal travels near the speed of light.
4. Unit of mobility: m^2 V^-1 s^-1.

**Rules / formulas**

- vd = (e E / m) tau.
- I = n e A vd.
- mu = e tau / m.
- Current density J = I/A = n e vd.

**Worked example**

Copper wire, A = 1e-6 m^2, I = 3 A, n = 8.5e28. vd = I/(nAe) = 3 / (8.5e28 x 1e-6 x 1.6e-19) = 2.2e-4 m/s.

**Common errors**

- Thinking electrons move at the speed of the signal.
- Taking conventional current direction as electron direction.


### 2.2 Ohm's law, resistivity, V–I characteristics, temperature dependence

**Definition.** **Ohm's law**: at constant temperature, current through a conductor is proportional to the potential difference across it, V = IR. **Resistivity** rho is the resistance of a unit cube of the material.

**Key facts**

1. R = rho l / A; rho depends on material and temperature, not on dimensions.
2. Ohmic: straight-line V–I; non-ohmic: diode, filament, thermistor.
3. Metals: rho increases with T (positive temperature coefficient). Semiconductors and insulators: rho decreases with T. Alloys (manganin, constantan): nearly constant, used for standard resistors.
4. Conductivity sigma = 1/rho.

**Rules / formulas**

- rho = m / (n e^2 tau).
- R_T = R0 [1 + alpha (T - T0)].
- When wire is stretched to n times its length, R becomes n^2 times (volume constant).

**Worked example**

A wire of resistance 8 ohm is stretched to double length: R' = 4 x 8 = 32 ohm.

**Common errors**

- Writing Ohm's law as universal.
- Saying resistance of a semiconductor rises with temperature.


### 2.3 Internal resistance and EMF

**Definition.** **EMF** (E) is the potential difference between cell terminals in open circuit; **internal resistance** r is the resistance offered by the electrolyte of the cell.

**Key facts**

1. Terminal voltage on discharge: V = E - Ir.
2. On charging: V = E + Ir.
3. Open circuit: V = E. Short circuit: I = E/r.

**Rules / formulas**

- I = E / (R + r).
- V = E R / (R + r).
- r = R (E/V - 1) = R (E - V)/V.

**Worked example**

EMF 1.5 V, V = 1.4 V across R = 7 ohm. r = 7 x (0.1/1.4) = 0.5 ohm.

**Common errors**

- Equating EMF and terminal voltage in a closed circuit.
- Forgetting r when current flows.


### 2.4 Series and parallel combination of cells

**Definition.** Cells combined in series or parallel give a battery with equivalent EMF and internal resistance.

**Key facts**

1. Series (n cells, same polarity): E_eq = nE, r_eq = nr.
2. Parallel (n identical cells): E_eq = E, r_eq = r/n.
3. Series suits large external resistance; parallel suits small external resistance.
4. Opposing cells subtract EMFs.

**Rules / formulas**

- Two cells (E1, r1), (E2, r2) in parallel: E_eq = (E1 r2 + E2 r1)/(r1 + r2), r_eq = r1 r2/(r1 + r2).

**Worked example**

Cells of 2 V, 1 ohm and 4 V, 2 ohm in parallel: E_eq = (2x2 + 4x1)/3 = 8/3 V, r_eq = 2/3 ohm.

**Common errors**

- Adding internal resistances in parallel as in series.
- Wrong sign when cells oppose.


### 2.5 Kirchhoff's rules

**Definition.** **Junction rule**: sum of currents entering a junction equals the sum leaving (conservation of charge). **Loop rule**: algebraic sum of potential changes around any closed loop is zero (conservation of energy).

**Key facts**

1. Sign convention: going through a resistor along current gives -IR; against current +IR.
2. Going from - to + terminal of a cell gives +E.
3. Number of independent loop equations = branches - junctions + 1.

**Rules / formulas**

- Sum I_in = Sum I_out.
- Sum E = Sum IR around a loop.

**Worked example**

Two cells 10 V and 6 V feed a common 4 ohm resistor through branch resistors 2 ohm and 3 ohm. With I = I1 + I2: 10 = 2 I1 + 4 I and 6 = 3 I2 + 4 I. Put I1 = (10 - 4I)/2 and I2 = (6 - 4I)/3 into I = I1 + I2: I = 5 - 2I + 2 - 4I/3, so I(1 + 2 + 4/3) = 7, I = 7/(13/3) = 1.62 A; I1 = 1.77 A, I2 = -0.16 A (second cell is charging).

**Common errors**

- Inconsistent sign convention.
- Missing a branch in a loop.


### 2.6 Wheatstone bridge

**Definition.** A **Wheatstone bridge** is a four-resistor network (P, Q, R, S) used to measure an unknown resistance; it is **balanced** when the galvanometer shows no deflection.

**Key facts**

1. Balance condition P/Q = R/S.
2. At balance no current flows through the galvanometer arm.
3. The **metre bridge** is a practical form: S = R (100 - l)/l.
4. Bridge is most sensitive when all four resistances are of the same order.

**Rules / formulas**

- P/Q = R/S, so unknown X = R (100 - l)/l for a metre bridge with balance at l cm.

**Worked example**

R = 10 ohm, balance at l = 40 cm: X = 10 x 60/40 = 15 ohm.

**Common errors**

- Swapping the ratio arms in the metre bridge formula.
- Ignoring end corrections in practical work.


---

## Unit III — Magnetic Effects of Current and Magnetism


### 3.1 Biot–Savart law

**Definition.** The **Biot–Savart law** gives the magnetic field dB at a point due to a current element I dl: dB is proportional to I dl sin(theta) / r^2.

**Key facts**

1. mu0 = 4 pi x 10^-7 T m/A.
2. Direction by right-hand screw rule: dl x r.
3. Straight infinite wire: B = mu0 I / (2 pi r).

**Rules / formulas**

- dB = (mu0/4pi) I dl sin(theta) / r^2.
- Circular loop centre: B = mu0 I / (2R); N turns: B = mu0 N I / (2R).
- On axis: B = mu0 I R^2 / [2 (R^2 + x^2)^(3/2)].
- Arc of angle theta at centre: B = mu0 I theta / (4 pi R).

**Worked example**

Loop of radius 10 cm, 5 turns, 2 A: B = 4pi e-7 x 5 x 2 / (2 x 0.1) = 6.28e-5 T.

**Common errors**

- Using diameter instead of radius.
- Ignoring that field on the wire's line of current is zero.


### 3.2 Ampère's law and applications

**Definition.** **Ampère's circuital law**: the line integral of B around a closed loop equals mu0 times the net current enclosed.

**Key facts**

1. Integral B . dl = mu0 I_enclosed.
2. Used for infinite wire, solenoid and toroid.
3. Solenoid: field uniform inside, near zero outside.

**Rules / formulas**

- Straight wire: B = mu0 I / (2 pi r).
- Solenoid: B = mu0 n I (n = turns per unit length).
- Toroid: B = mu0 N I / (2 pi r).

**Worked example**

Solenoid with 500 turns per metre carrying 4 A: B = 4pi e-7 x 500 x 4 = 2.5e-3 T.

**Common errors**

- Using total turns instead of turns per metre.
- Applying solenoid formula near the ends (it is half there).


### 3.3 Force on a moving charge and on a current-carrying conductor

**Definition.** A charge q with velocity v in field B experiences the **Lorentz (magnetic) force** F = q (v x B); a conductor carrying current I of length l experiences F = I (l x B).

**Key facts**

1. Force is perpendicular to both v and B, so does no work and does not change speed.
2. Charge moves in a circle of radius r = mv/(qB) when v is perpendicular to B; a helix otherwise.
3. Time period T = 2 pi m / (qB), independent of speed.
4. Combined E and B: F = q (E + v x B); velocity selector v = E/B.

**Rules / formulas**

- F = qvB sin(theta).
- F = BIl sin(theta).
- r = mv/(qB) = sqrt(2mK)/(qB).

**Worked example**

Proton (m = 1.67e-27) at 1e6 m/s in B = 0.1 T perpendicular: r = 1.67e-27 x 1e6 / (1.6e-19 x 0.1) = 0.104 m.

**Common errors**

- Thinking magnetic force changes kinetic energy.
- Using left-hand rule for wrong sign of charge (reverse direction for negative charge).

> **🧠 Mnemonic — Fleming's left-hand rule**
> **FBI**
> F — Force (thumb)
> B — field (first finger)
> I — current (second finger)
> *Why it sticks:* Left-hand fingers spell "FBI" in order thumb, fore, middle.


### 3.4 Cyclotron

**Definition.** A **cyclotron** is a device that accelerates charged particles to high energies using a perpendicular magnetic field and an alternating electric field of resonant frequency.

**Key facts**

1. Particles spiral outward between two D-shaped dees.
2. Cyclotron frequency f = qB / (2 pi m), independent of radius and speed.
3. Cannot accelerate electrons (relativistic mass increase); limit on energy.

**Rules / formulas**

- f = qB / (2 pi m).
- Kmax = q^2 B^2 R^2 / (2m).

**Worked example**

Proton in B = 1 T: f = 1.6e-19 x 1 / (2 pi x 1.67e-27) = 1.52e7 Hz.

**Common errors**

- Saying field accelerates the particle (the electric field does; the magnetic only bends).


### 3.5 Force between parallel conductors

**Definition.** Two parallel wires carrying currents exert force on each other; parallel currents attract, antiparallel repel. The **ampere** is defined by this force.

**Key facts**

1. Force per unit length is the same on both wires.
2. Definition: 1 A is the current which, in two infinite parallel wires 1 m apart in vacuum, produces 2 x 10^-7 N/m.

**Rules / formulas**

- F/l = mu0 I1 I2 / (2 pi d).

**Worked example**

Two wires 5 cm apart with 10 A each: F/l = 2e-7 x 100 / 0.05 = 4e-4 N/m (attractive if same direction).

**Common errors**

- Reversing attraction and repulsion rule (opposite to electrostatics for like currents).


### 3.6 Torque on a current loop

**Definition.** A current loop in a uniform field experiences zero net force but a torque tending to align its magnetic moment with B.

**Key facts**

1. Magnetic moment m = N I A (direction by right-hand rule).
2. Torque is maximum when the plane is parallel to B.
3. In a radial field torque stays maximum (galvanometer).

**Rules / formulas**

- tau = m x B, magnitude N I A B sin(theta) (theta between m and B).
- U = -m . B.

**Worked example**

Coil 100 turns, area 0.02 m^2, 2 A, B = 0.5 T, plane parallel to B: tau = 100 x 2 x 0.02 x 0.5 = 2 N m.

**Common errors**

- Confusing angle with plane versus angle with normal.


### 3.7 Moving-coil galvanometer

**Definition.** A **moving-coil galvanometer** detects and measures small currents; the coil rotates in a radial magnetic field against a restoring spring torque.

**Key facts**

1. Deflection phi is proportional to current: N I A B = k phi.
2. Current sensitivity = phi / I = NAB / k.
3. Voltage sensitivity = phi / V = NAB / (kR).
4. Ammeter: connect small shunt in parallel; voltmeter: connect large resistance in series.

**Rules / formulas**

- S = Ig G / (I - Ig) (shunt).
- R_series = V/Ig - G.

**Worked example**

Galvanometer 100 ohm, 5 mA full-scale into 5 A ammeter: S = 0.005 x 100 / 4.995 = 0.1 ohm.

**Common errors**

- Placing shunt in series.
- Assuming increasing N always increases voltage sensitivity (R also rises).


### 3.8 Current loop as a magnetic dipole

**Definition.** A current loop behaves as a **magnetic dipole** with moment m = I A; an orbiting electron has orbital moment related to angular momentum.

**Key facts**

1. Field on axis at large distance: B = mu0 m / (2 pi x^3), same form as a bar magnet.
2. Orbital moment: m = -(e/2me) L.
3. Bohr magneton = 9.27 x 10^-24 A m^2.
4. Gyromagnetic ratio e/2me = 8.8 x 10^10 C/kg.

**Rules / formulas**

- m = IA = e v r /2 (electron orbit).
- m/L = e/(2 me).

**Worked example**

Electron in first Bohr orbit: m = e h/(4 pi me) = 9.27e-24 A m^2.

**Common errors**

- Using diameter for area.
- Ignoring that moment of a coil is N I A.


### 3.9 Bar magnet

**Definition.** A **bar magnet** is a permanent magnetic dipole with two poles; its field lines are closed loops.

**Key facts**

1. Magnetic poles always occur in pairs (no monopoles); Gauss's law for magnetism: net flux through any closed surface is zero.
2. Dipole moment m = pole strength x length.
3. Axial field B = mu0 2m/(4 pi r^3); equatorial B = mu0 m/(4 pi r^3).
4. Earth's field: declination, dip, horizontal component BH.

**Rules / formulas**

- tau = m B sin(theta); U = -m B cos(theta).
- Time period of oscillation of magnet: T = 2 pi sqrt(I/(mB)).

**Worked example**

Magnet m = 2 A m^2, B = 0.4 T, theta = 30 degrees: tau = 2 x 0.4 x 0.5 = 0.4 N m.

**Common errors**

- Thinking isolated poles can exist.
- Confusing geographic and magnetic poles.


### 3.10 Magnetisation, magnetic intensity and susceptibility

**Definition.** **Magnetisation** M is magnetic moment per unit volume; **magnetic intensity** H = B/mu0 - M; **susceptibility** chi = M/H.

**Key facts**

1. B = mu0 (H + M) = mu0 (1 + chi) H = mu H.
2. Relative permeability mu_r = 1 + chi.
3. Units: M and H in A/m; chi is dimensionless.

**Rules / formulas**

- B = mu0 (H + M).
- mu_r = 1 + chi.

**Worked example**

A material with chi = 0.5 in H = 1000 A/m: M = chi H = 500 A/m; mu_r = 1.5; B = mu0 mu_r H = 4pi e-7 x 1.5 x 1000 = 1.88e-3 T.

**Common errors**

- Mixing B and H.
- Using chi and mu_r interchangeably.


### 3.11 Para-, dia- and ferromagnetic substances

**Definition.** Substances are **diamagnetic** (weakly repelled), **paramagnetic** (weakly attracted) or **ferromagnetic** (strongly attracted) according to susceptibility.

**Key facts**

1. Diamagnetic: chi small negative, mu_r < 1 (Bi, Cu, water); independent of T.
2. Paramagnetic: chi small positive (Al, Na); Curie law chi = C/T.
3. Ferromagnetic: chi large positive (Fe, Co, Ni); domains; above Curie temperature becomes paramagnetic.
4. Hysteresis: soft iron (low retentivity, coercivity) for electromagnets; steel (high) for permanent magnets.

**Rules / formulas**

- Curie law: chi = C / T.
- Curie-Weiss: chi = C / (T - Tc).

**Worked example**

A paramagnet has chi = 1.2e-5 at 300 K. By Curie law at 600 K chi = 1.2e-5 x 300/600 = 6e-6.

**Common errors**

- Saying diamagnetism occurs only in some materials (all materials have it).
- Choosing steel for transformer cores.

> **🧠 Mnemonic — Types of magnetic materials**
> **DIA-PARA-FERRO**
> Dia — Down (repelled, chi negative)
> Para — Poor attraction (chi small positive)
> Ferro — Fierce attraction (chi large positive)
> *Why it sticks:* Three D-P-F words give the strength order.


---

## Unit IV — Electromagnetic Induction and Alternating Currents


### 4.1 Faraday's laws, Lenz's law, induced EMF and current

**Definition.** **Faraday's law**: induced EMF equals the negative rate of change of magnetic flux. **Lenz's law**: the induced current opposes the change that produces it.

**Key facts**

1. Flux = B A cos(theta), unit weber (Wb).
2. Lenz's law expresses conservation of energy.
3. Motional EMF: e = B l v for a rod moving perpendicular to B.
4. Eddy currents are induced in bulk conductors (induction furnace, braking, damping).

**Rules / formulas**

- e = -N d(phi)/dt.
- I = e / R.
- Rotating coil: e = N B A omega sin(omega t).

**Worked example**

Rod 0.5 m long moves at 4 m/s perpendicular to B = 0.2 T: e = 0.2 x 0.5 x 4 = 0.4 V.

**Common errors**

- Dropping the negative sign's meaning.
- Thinking induced EMF needs a closed circuit (EMF exists regardless; current needs closed circuit).


### 4.2 Self and mutual inductance

**Definition.** **Self-inductance** L is the ratio of flux linkage to the current producing it; **mutual inductance** M relates EMF in one coil to the changing current in a neighbouring coil.

**Key facts**

1. Unit: henry (H).
2. Solenoid: L = mu0 N^2 A / l.
3. Energy stored in inductor U = (1/2) L I^2.
4. Coaxial solenoids: M = mu0 N1 N2 A / l.

**Rules / formulas**

- e = -L dI/dt.
- e2 = -M dI1/dt.
- L = N phi / I.

**Worked example**

L = 5 mH, current changes 2 A to 0 in 0.01 s: e = 5e-3 x 200 = 1 V.

**Common errors**

- Using total length instead of per-length turns.
- Confusing L with M.


### 4.3 AC and peak/RMS values

**Definition.** **Alternating current** varies sinusoidally with time. The **RMS value** is the DC value that produces the same heating effect.

**Key facts**

1. i = i0 sin(omega t); omega = 2 pi f.
2. Mean over a full cycle is zero; mean over half cycle = 0.637 i0.
3. India mains: 220 V rms, 50 Hz; peak = 311 V.

**Rules / formulas**

- I_rms = I0 / sqrt(2) = 0.707 I0; V_rms = V0 / sqrt(2).

**Worked example**

Mains 220 V rms: V0 = 220 x 1.414 = 311 V.

**Common errors**

- Quoting the peak value when rms is required.
- Saying an AC ammeter reads the average (it reads rms).


### 4.4 Reactance and impedance

**Definition.** **Reactance** is the opposition of an inductor or capacitor to AC; **impedance** Z is the total opposition of a circuit.

**Key facts**

1. Inductive reactance XL = omega L (rises with f); capacitive reactance XC = 1/(omega C) (falls with f).
2. In pure L current lags voltage by 90 degrees; in pure C it leads by 90 degrees; in pure R in phase.
3. DC: capacitor blocks, inductor passes.

**Rules / formulas**

- Z = sqrt(R^2 + (XL - XC)^2).
- tan(phi) = (XL - XC)/R.

**Worked example**

R = 30, XL = 80, XC = 40 ohm: Z = sqrt(900 + 1600) = 50 ohm.

**Common errors**

- Adding R and X arithmetically.
- Mixing which element leads.

> **🧠 Mnemonic — Phase relations in AC**
> **CIVIL**
> C: I leads V (capacitor)
> V
> I
> L: V leads I (inductor)
> *Why it sticks:* "In a Capacitor I comes before V; in an inductor L, V leads I" — CIVIL.


### 4.5 LCR series circuit and resonance

**Definition.** In an **LCR series circuit** the current is common; at **resonance** XL = XC and impedance is minimum (Z = R).

**Key facts**

1. Resonant frequency f0 = 1/(2 pi sqrt(LC)).
2. Current is maximum, V and I in phase at resonance.
3. Quality factor Q = omega0 L / R = (1/R) sqrt(L/C); larger Q means sharper resonance.

**Rules / formulas**

- omega0 = 1/sqrt(LC).
- Q = omega0 L / R.

**Worked example**

L = 1 mH, C = 10 uF: f0 = 1 / (2 pi sqrt(1e-8)) = 1/(2 pi x 1e-4) = 1592 Hz.

**Common errors**

- Using f formula without 2 pi.
- Saying current is maximum for Z maximum.


### 4.6 Power in AC and power factor

**Definition.** **Average power** in an AC circuit is P = V_rms I_rms cos(phi); cos(phi) is the **power factor**.

**Key facts**

1. Power factor = R/Z.
2. Pure L or C: cos(phi) = 0, no power consumed.
3. At resonance power factor is 1.

**Rules / formulas**

- P = Vrms Irms cos(phi) = Irms^2 R.
- cos(phi) = R/Z.

**Worked example**

V = 200 V, I = 2 A, phi = 60 degrees: P = 200 x 2 x 0.5 = 200 W.

**Common errors**

- Using peak values in P formula.


### 4.7 Wattless current

**Definition.** **Wattless current** is the component of current that lags or leads voltage by 90 degrees (I sin(phi)) and so consumes no average power.

**Key facts**

1. Occurs in pure inductor or capacitor.
2. Component in phase with V is the watt-ful component I cos(phi).

**Rules / formulas**

- I_wattless = Irms sin(phi).

**Worked example**

I = 5 A at phi = 90 degrees (pure inductor): all 5 A is wattless; P = 0.

**Common errors**

- Saying wattless current is zero current.


### 4.8 AC generator

**Definition.** An **AC generator** converts mechanical energy to electrical energy using electromagnetic induction in a rotating coil.

**Key facts**

1. Parts: armature coil, field magnet, slip rings, brushes.
2. EMF e = N B A omega sin(omega t); peak e0 = N B A omega.
3. Frequency equals rotation frequency.

**Rules / formulas**

- e = e0 sin(omega t).

**Worked example**

N = 100, A = 0.05 m^2, B = 0.2 T, omega = 100 rad/s: e0 = 100 x 0.2 x 0.05 x 100 = 100 V.

**Common errors**

- Using split rings (that is a DC machine).


### 4.9 Transformer

**Definition.** A **transformer** is a device that changes AC voltage through mutual induction between primary and secondary coils.

**Key facts**

1. Step-up: Ns > Np; step-down: Ns < Np.
2. Ideal: Vs/Vp = Ns/Np = Ip/Is.
3. Losses: copper loss, eddy current (laminated core), hysteresis (soft iron core), flux leakage.
4. Works only on AC.

**Rules / formulas**

- Vs/Vp = Ns/Np.
- Efficiency = (output power / input power) x 100.

**Worked example**

2200 V to 220 V, primary has 1000 turns: Ns = 100. If Is = 10 A then Ip = 1 A.

**Common errors**

- Using a transformer with DC.
- Assuming step-up raises power.


---

## Unit V — Electromagnetic Waves


### 5.1 Displacement current

**Definition.** **Displacement current** Id = eps0 d(phi_E)/dt is the current-like term due to a time-varying electric field, introduced by Maxwell.

**Key facts**

1. Makes Ampère's law consistent (charging capacitor).
2. Id equals conduction current in the wires.
3. Modified Ampère–Maxwell law: integral B.dl = mu0 (Ic + Id).

**Rules / formulas**

- Id = eps0 d(phi_E)/dt.

**Worked example**

Capacitor charging with 2 A in wires: displacement current between plates is 2 A.

**Common errors**

- Treating Id as flow of charge.


### 5.2 Nature and transverse character of EM waves

**Definition.** **Electromagnetic waves** are self-propagating oscillating electric and magnetic fields, perpendicular to each other and to the direction of propagation (transverse).

**Key facts**

1. Speed in vacuum c = 1/sqrt(mu0 eps0) = 3 x 10^8 m/s.
2. E0/B0 = c.
3. Carry energy and momentum; no medium needed.
4. Energy shared equally between E and B fields.

**Rules / formulas**

- c = f lambda.
- Energy density u = eps0 E^2.
- In medium v = c / n.

**Worked example**

E0 = 60 V/m gives B0 = 60 / 3e8 = 2e-7 T.

**Common errors**

- Thinking E and B are in phase opposition.
- Saying they are longitudinal.


### 5.3 The electromagnetic spectrum and uses of each band

**Definition.** The **electromagnetic spectrum** arranges EM waves by wavelength or frequency from radio waves to gamma rays.

**Key facts**

1. Radio: communication; microwaves: radar, ovens; infrared: remote control, heating; visible: vision; UV: sterilisation; X-rays: medical imaging; gamma: cancer therapy.
2. All travel at c in vacuum; they differ in frequency, source and effect.

**Rules / formulas**

- Order of increasing frequency: radio < microwave < IR < visible < UV < X-ray < gamma.

**Worked example**

Wavelength of a 100 MHz FM wave: 3e8 / 1e8 = 3 m.

**Common errors**

- Treating different bands as different speeds.

> **🧠 Mnemonic — EM spectrum order (low to high frequency)**
> **Raj Made In Venice Under X-Gamma**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma
> *Why it sticks:* Image of a Raj making a trip to Venice.


---

## Unit VI — Optics


### 6.1 Reflection at spherical surfaces, mirror formula

**Definition.** A **spherical mirror** has a reflecting surface that is part of a sphere; its **focal length** f = R/2.

**Key facts**

1. Cartesian sign convention: distances measured from pole, direction of incident light is positive.
2. Concave mirror: f negative; convex: f positive.
3. Magnification m = -v/u = h'/h.

**Rules / formulas**

- 1/v + 1/u = 1/f.
- m = -v/u.

**Worked example**

Object 20 cm from a concave mirror of f = -15 cm: 1/v = 1/f - 1/u = -1/15 + 1/20 = -1/60, v = -60 cm (real, inverted), m = -3.

**Common errors**

- Sign errors in u and f.
- Using f = R instead of R/2.


### 6.2 Refraction, total internal reflection and optical fibres

**Definition.** **Refraction** is the bending of light on passing between media (Snell's law n1 sin i = n2 sin r). **Total internal reflection** occurs when light travels from denser to rarer medium at an angle greater than the critical angle.

**Key facts**

1. sin C = 1/n (w.r.t. air).
2. Conditions: denser to rarer; incidence angle > C.
3. Optical fibres: core with higher refractive index than cladding; used in communication and endoscopy.
4. Real depth/apparent depth = n.

**Rules / formulas**

- n = c/v = sin i / sin r.
- sin C = n2/n1.

**Worked example**

Glass n = 1.5: C = sin^-1(1/1.5) = 41.8 degrees.

**Common errors**

- Applying TIR from rarer to denser.


### 6.3 Refraction at spherical surfaces and lenses, lens-maker's formula, power, combination of lenses

**Definition.** A **lens** is a transparent medium bounded by two curved surfaces; the **lens-maker's formula** relates its focal length to refractive index and radii; **power** P = 1/f.

**Key facts**

1. Convex lens: converging, f positive; concave: diverging, f negative.
2. Power unit: dioptre (D), f in metres.
3. Combination in contact: P = P1 + P2.

**Rules / formulas**

- Refraction at spherical surface: n2/v - n1/u = (n2 - n1)/R.
- Lens formula: 1/v - 1/u = 1/f.
- Lens-maker: 1/f = (n - 1)(1/R1 - 1/R2).
- m = v/u.
- Combination: 1/F = 1/f1 + 1/f2.

**Worked example**

Biconvex lens n = 1.5, R1 = 20, R2 = -20 cm: 1/f = 0.5 x (2/20) = 1/40, f = 40 cm, P = 2.5 D.

**Common errors**

- Using wrong sign for R2.
- Using cm in dioptre.


### 6.4 Refraction through a prism

**Definition.** A **prism** deviates light; **angle of deviation** d depends on angle of incidence and minimum at symmetric passage.

**Key facts**

1. i + e = A + d.
2. At minimum deviation i = e, r1 = r2 = A/2.
3. Dispersion: splitting of white light; violet deviates most, red least.

**Rules / formulas**

- n = sin[(A + Dm)/2] / sin(A/2).
- Thin prism: d = (n - 1) A.

**Worked example**

A = 60 degrees, Dm = 30 degrees: n = sin45 / sin30 = 0.707/0.5 = 1.414.

**Common errors**

- Using Dm in place of d for any angle.


### 6.5 Microscope and astronomical telescope

**Definition.** A **compound microscope** magnifies near objects; an **astronomical telescope** magnifies distant objects.

**Key facts**

1. Microscope: objective of short focal length and aperture, eyepiece of larger f.
2. Telescope (normal adjustment): length L = fo + fe.
3. Telescope: objective has large aperture and large f.

**Rules / formulas**

- Microscope (final image at D): m = (v0/u0)(1 + D/fe).
- Telescope normal adjustment: m = fo/fe.

**Worked example**

Telescope fo = 100 cm, fe = 5 cm: m = 20; length = 105 cm.

**Common errors**

- Using D = 25 cm incorrectly for telescope.


### 6.6 Wavefront and Huygens' principle

**Definition.** A **wavefront** is the locus of points oscillating in the same phase; **Huygens' principle**: every point on a wavefront is a source of secondary wavelets, and the new wavefront is their forward envelope.

**Key facts**

1. Shapes: spherical, cylindrical, plane.
2. Reflection and refraction can be derived from the principle.
3. Speed in a denser medium is less; frequency unchanged.

**Rules / formulas**

- Snell's law from Huygens: sin i / sin r = v1/v2 = n2/n1.

**Worked example**

Light from speed 3e8 into a medium where v = 2e8: n = 1.5.

**Common errors**

- Thinking frequency changes on refraction.


### 6.7 Interference and Young's double-slit

**Definition.** **Interference** is the redistribution of energy when two coherent waves superpose. **Young's double slit** produces alternate bright and dark fringes.

**Key facts**

1. Constructive: path difference = n lambda; destructive: (n + 1/2) lambda.
2. Coherent sources needed.
3. Fringe width is the same for all fringes.
4. Ratio of intensities: Imax/Imin = ((a1 + a2)/(a1 - a2))^2.

**Rules / formulas**

- Fringe width beta = lambda D / d.
- Position of nth bright: yn = n lambda D / d.
- I = 4 I0 cos^2(phi/2).

**Worked example**

lambda = 600 nm, D = 1 m, d = 0.5 mm: beta = 600e-9 x 1 / 5e-4 = 1.2 mm.

**Common errors**

- Confusing fringe width with fringe position.
- Using unequal slit widths without amplitude ratios.


### 6.8 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of light around obstacles/slit edges; a single slit gives a central maximum with minima at specified angles.

**Key facts**

1. Central maximum is twice as wide as the others.
2. Minima: a sin(theta) = n lambda.
3. Width of central max = 2 lambda D / a.
4. Intensity of secondary maxima falls rapidly.

**Rules / formulas**

- a sin(theta) = n lambda (minima).

**Worked example**

a = 0.2 mm, lambda = 500 nm, D = 1 m: central width = 2 x 500e-9 x 1 / 2e-4 = 5 mm.

**Common errors**

- Using maxima condition for minima.


### 6.9 Resolving power

**Definition.** The **resolving power** is the ability of an optical instrument to separate two close objects.

**Key facts**

1. Limit of resolution for a telescope: theta = 1.22 lambda / D.
2. Microscope: minimum separation d = 1.22 lambda / (2 n sin(beta)).
3. Larger aperture gives better resolution.

**Rules / formulas**

- Resolving power of telescope = D / (1.22 lambda).

**Worked example**

Telescope D = 2 m at 500 nm: theta = 1.22 x 5e-7 / 2 = 3.05e-7 rad.

**Common errors**

- Confusing magnification with resolution.


### 6.10 Polarisation and Brewster's law

**Definition.** **Polarisation** restricts the vibrations of light to one plane (only transverse waves can be polarised). **Brewster's law**: reflected light is fully polarised when tan(ip) = n.

**Key facts**

1. At Brewster's angle reflected and refracted rays are perpendicular.
2. Polaroid transmits only one direction.
3. Intensity law (Malus): I = I0 cos^2(theta).
4. Unpolarised through polaroid: I = I0/2.

**Rules / formulas**

- tan(ip) = n.
- I = I0 cos^2 theta.

**Worked example**

Glass n = 1.732: ip = tan^-1(1.732) = 60 degrees.

**Common errors**

- Saying sound waves can be polarised.


---

## Unit VII — Dual Nature of Radiation and Matter


### 7.1 Photoelectric effect, Hertz and Lenard observations

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it. Hertz (1887) noticed it; Lenard showed the emitted particles were electrons.

**Key facts**

1. Threshold frequency f0 below which no emission occurs, however intense.
2. Photocurrent is proportional to intensity (above f0).
3. Maximum KE is independent of intensity; depends on frequency.
4. Emission is instantaneous (about 10^-9 s).
5. Stopping potential V0 stops the fastest electrons.

**Rules / formulas**

- Work function phi0 = h f0.
- Kmax = e V0.

**Worked example**

Photoemission with V0 = 2 V: Kmax = 2 eV = 3.2e-19 J.

**Common errors**

- Saying intensity increases the KE of electrons.
- Expecting emission at any frequency if intensity is large.


### 7.2 Einstein's photoelectric equation

**Definition.** **Einstein's equation**: energy of incident photon = work function + maximum kinetic energy of the photoelectron.

**Key facts**

1. Photon energy E = h f = hc/lambda.
2. h = 6.63e-34 J s; hc = 1240 eV nm.
3. Graph of Kmax versus f is a straight line with slope h and intercept -phi0.

**Rules / formulas**

- h f = phi0 + Kmax; Kmax = h(f - f0) = e V0.

**Worked example**

Light of 4.14 eV on a metal with phi0 = 2.14 eV: Kmax = 2 eV, V0 = 2 V.

**Common errors**

- Using wavelength in the equation without hc.
- Forgetting unit conversion eV to J.


### 7.3 Particle nature of light

**Definition.** Light is made of discrete packets, **photons**, each with energy hf and momentum h/lambda.

**Key facts**

1. Photon rest mass is zero; speed c.
2. Momentum p = E/c = h/lambda.
3. Number of photons per second = P/(hf).
4. Explains photoelectric effect and Compton effect.

**Rules / formulas**

- E = hf; p = h/lambda; E = pc.

**Worked example**

100 W source emitting 600 nm photons: E = 3.31e-19 J; rate = 100 / 3.31e-19 = 3.0e20 photons/s.

**Common errors**

- Ignoring the wave nature (light shows both).


### 7.4 Matter waves and the de Broglie relation

**Definition.** Moving particles have an associated **matter wave** of wavelength lambda = h/p (**de Broglie relation**).

**Key facts**

1. Confirmed by Davisson–Germer electron diffraction.
2. Wavelength is significant only for microscopic particles.
3. Electron accelerated through V volts: lambda = 12.27/sqrt(V) angstrom.

**Rules / formulas**

- lambda = h/(mv) = h / sqrt(2mK) = h / sqrt(2 m q V).

**Worked example**

Electron through 100 V: lambda = 12.27/10 = 1.227 angstrom.

**Common errors**

- Using velocity of light for electron.
- Thinking macroscopic bodies show visible diffraction.


---

## Unit VIII — Atoms and Nuclei


### 8.1 Alpha-particle scattering and Rutherford's model

**Definition.** In the **Geiger–Marsden experiment**, alpha particles on thin gold foil showed that most pass straight, a few deflect, and about 1 in 8000 rebounds, leading to Rutherford's nuclear model.

**Key facts**

1. Atom has a tiny, dense, positive **nucleus**; electrons orbit at large distance.
2. Impact parameter b: smaller b gives larger scattering angle; b = 0 gives 180 degrees.
3. Distance of closest approach r0 = 2kZe^2 / K.
4. Failures: instability of orbit (radiation) and no line spectra.

**Rules / formulas**

- b = (k Z e^2 cot(theta/2)) / K.
- r0 = 1/(4 pi eps0) x 2Ze^2 / K.

**Worked example**

5 MeV alpha on gold (Z = 79): r0 = 9e9 x 2 x 79 x (1.6e-19)^2 / (5 x 1.6e-13) = 4.5e-14 m.

**Common errors**

- Thinking the nucleus is large.
- Saying alpha particles are deflected by electrons.


### 8.2 Bohr model and energy levels

**Definition.** **Bohr's model** postulates stationary orbits where angular momentum is an integral multiple of h/2pi; an electron emits or absorbs a photon when it jumps between orbits.

**Key facts**

1. L = n h / (2 pi).
2. Radius r_n = 0.529 n^2 / Z angstrom.
3. Velocity v_n = 2.19e6 x Z/n m/s.
4. Energy E_n = -13.6 Z^2 / n^2 eV.
5. Ground state n = 1; ionisation energy of H = 13.6 eV.

**Rules / formulas**

- m v r = n h / 2pi.
- E_n = -13.6 / n^2 eV (hydrogen).
- hf = E_i - E_f.

**Worked example**

Energy of electron in n = 3 for H: -13.6 / 9 = -1.51 eV. Transition 3 to 2 emits 1.89 eV.

**Common errors**

- Using n for Z.
- Forgetting the negative sign of energy.


### 8.3 Hydrogen spectrum

**Definition.** The **hydrogen spectrum** consists of discrete series of lines given by Rydberg's formula.

**Key facts**

1. Lyman (n to 1): UV. Balmer (n to 2): visible. Paschen (n to 3), Brackett (n to 4), Pfund (n to 5): infrared.
2. Rydberg constant R = 1.097e7 m^-1.
3. Series limit: n_i = infinity.

**Rules / formulas**

- 1/lambda = R (1/nf^2 - 1/ni^2).

**Worked example**

Longest Balmer wavelength (3 to 2): 1/lambda = 1.097e7 x (1/4 - 1/9) = 1.097e7 x 5/36 → lambda = 656 nm.

**Common errors**

- Mixing initial and final n.

> **🧠 Mnemonic — Hydrogen spectral series**
> **LazyBears Pay Back Peanuts**
> L — Lyman (n=1, UV)
> B — Balmer (n=2, visible)
> P — Paschen (n=3)
> B — Brackett (n=4)
> P — Pfund (n=5)
> *Why it sticks:* First letters in order of final level n = 1 to 5.


### 8.4 Composition and size of the nucleus

**Definition.** The nucleus contains **protons and neutrons (nucleons)**; mass number A = Z + N.

**Key facts**

1. Radius R = R0 A^(1/3), R0 = 1.2 fm.
2. Nuclear density about 2.3e17 kg/m^3, independent of A.
3. 1 amu = 931.5 MeV/c^2.
4. Isotopes: same Z; isobars: same A; isotones: same N.

**Rules / formulas**

- R = 1.2 x A^(1/3) fm.
- Density = mass / volume = (A u)/( (4/3) pi R^3 ).

**Worked example**

Radius of A = 27 nucleus: 1.2 x 3 = 3.6 fm.

**Common errors**

- Believing density varies strongly with A.


### 8.5 Mass–energy relation, mass defect and binding energy per nucleon

**Definition.** **Mass defect** Δm = (Z mp + N mn) - M_nucleus; **binding energy** BE = Δm c^2; BE per nucleon indicates stability.

**Key facts**

1. E = mc^2; 1 u = 931.5 MeV.
2. BE/nucleon rises to about 8.8 MeV near Fe-56 and falls for heavy nuclei.
3. Light nuclei fuse and heavy nuclei fission to move toward higher BE/nucleon.
4. Higher BE/nucleon means more stable.

**Rules / formulas**

- BE = [Z mp + (A - Z) mn - M] x 931.5 MeV.

**Worked example**

He-4: Z mp + N mn = 2(1.00728) + 2(1.00866) = 4.03188 u; M = 4.00151 u; Δm = 0.03037 u; BE = 28.3 MeV; per nucleon 7.07 MeV.

**Common errors**

- Using atomic mass instead of nuclear mass inconsistently.
- Forgetting to multiply by 931.5.


### 8.6 Nuclear fission and fusion

**Definition.** **Fission** splits a heavy nucleus into lighter ones with release of energy; **fusion** combines light nuclei into a heavier one.

**Key facts**

1. Fission: U-235 + n gives about 200 MeV; chain reaction; controlled in reactors with moderator (graphite, heavy water) and control rods (cadmium).
2. Fusion needs about 10^7 K (thermonuclear); powers the Sun (proton–proton cycle).
3. Energy per unit mass: fusion > fission.

**Rules / formulas**

- Q = (mass reactants - mass products) c^2.
- Example: U-235 + n → Ba + Kr + 3n + 200 MeV.

**Worked example**

1 g of U-235 fission: N = 6e23/235 = 2.55e21 atoms; energy = 2.55e21 x 200 MeV = 8.2e10 J.

**Common errors**

- Saying fusion occurs at room temperature.
- Confusing moderator and control rod roles.


---

## Unit IX — Electronic Devices


### 9.1 Energy bands in conductors, semiconductors and insulators

**Definition.** In solids, atomic levels merge into **bands**; the **valence band** is the highest filled band, the **conduction band** the next higher, separated by an **energy gap** Eg.

**Key facts**

1. Conductors: bands overlap (Eg = 0).
2. Semiconductors: Eg about 1 eV (Si 1.1 eV, Ge 0.7 eV).
3. Insulators: Eg > 3 eV.
4. Resistivity: semiconductors 10^-5 to 10^6 ohm m.

**Rules / formulas**

- Eg decides conduction; no formula.

**Worked example**

Si Eg = 1.1 eV: maximum wavelength absorbed = 1240/1.1 = 1127 nm.

**Common errors**

- Confusing valence band with outer orbit.


### 9.2 Intrinsic and extrinsic semiconductors

**Definition.** An **intrinsic semiconductor** is pure; an **extrinsic semiconductor** is doped with impurities to give n-type or p-type.

**Key facts**

1. Intrinsic: ne = nh = ni.
2. n-type: pentavalent donor (P, As); electrons majority.
3. p-type: trivalent acceptor (B, Al, In); holes majority.
4. Mass action: ne nh = ni^2.
5. Doped semiconductors are electrically neutral.

**Rules / formulas**

- I = Ie + Ih.
- ne nh = ni^2.

**Worked example**

ni = 1.5e16 m^-3, ne = 4.5e22: nh = (1.5e16)^2/4.5e22 = 5e9 m^-3.

**Common errors**

- Saying n-type is negatively charged.

> **🧠 Mnemonic — Dopant types**
> **Pentavalent gives N**
> P — Pentavalent (P, As) makes N-type
> B-A-I — Boron, Aluminium, Indium (trivalent) make P-type
> *Why it sticks:* "Penta = N, Three = P, Boron-Indium for holes".


### 9.3 p–n junction, diode under bias, I–V characteristics

**Definition.** A **p–n junction** forms where p and n regions meet, creating a **depletion region** and **barrier potential**.

**Key facts**

1. Forward bias: p to +ve; depletion narrows; conducts after knee (Si 0.7 V, Ge 0.3 V).
2. Reverse bias: depletion widens; tiny leakage current.
3. Dynamic resistance rd = dV/dI.

**Rules / formulas**

- Barrier potential about 0.7 V (Si), 0.3 V (Ge).

**Worked example**

Si diode in series with 5 V and 1 kohm: I = (5 - 0.7)/1000 = 4.3 mA.

**Common errors**

- Reversing bias polarity.
- Treating forward current as linear from 0 V.


### 9.4 Diode as a rectifier

**Definition.** A **rectifier** converts AC to DC using the one-way conduction of a diode.

**Key facts**

1. Half-wave: one diode; output frequency = input f.
2. Full-wave: two diodes (centre-tap) or bridge of four; output frequency = 2 f.
3. Filters (capacitor) smooth the ripple.
4. Efficiency: half-wave max 40.6%, full-wave 81.2%.

**Rules / formulas**

- Half-wave: Idc = Im/pi, Irms = Im/2.
- Full-wave: Idc = 2Im/pi, Irms = Im/sqrt(2).

**Worked example**

Input 50 Hz: full-wave ripple frequency is 100 Hz.

**Common errors**

- Saying half-wave output has twice the frequency.


### 9.5 Special-purpose diodes — LED, photodiode, solar cell, Zener diode and its use as a voltage regulator

**Definition.** **LED**: forward-biased p–n junction emitting light. **Photodiode**: reverse-biased, current rises with light. **Solar cell**: converts light to EMF without bias. **Zener diode**: heavily doped diode operated in reverse breakdown to hold voltage constant.

**Key facts**

1. LED energy gap sets colour; emits in forward bias.
2. Photodiode used as light detector.
3. Solar cell: large area junction, generates photovoltage (about 0.5 V per Si cell).
4. Zener: breakdown by Zener effect (below about 5 V) or avalanche (above).
5. Regulator: Zener in reverse parallel with load, series resistor Rs.

**Rules / formulas**

- Rs = (Vin - Vz)/(Iz + IL).
- Output stays Vz.

**Worked example**

Vin = 15 V, Vz = 9 V, minimum Zener current 10 mA, load current 20 mA: Rs = (15 - 9)/(30 mA) = 200 ohm.

**Common errors**

- Placing Zener forward-biased as regulator.
- Using LED in reverse.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Capacitor combination rules (opposite to resistors) | CAPS FLIP | Series C: reciprocals add (like resistors in parallel) · Parallel C: plain sum (like resistors in series) |
| 2 | Fleming's left-hand rule | FBI | F — Force (thumb) · B — field (first finger) · I — current (second finger) |
| 3 | Types of magnetic materials | DIA-PARA-FERRO | Dia — Down (repelled, chi negative) · Para — Poor attraction (chi small positive) · Ferro — Fierce attraction (chi large positive) |
| 4 | Phase relations in AC | CIVIL | C: I leads V (capacitor) · V · I · L: V leads I (inductor) |
| 5 | EM spectrum order (low to high frequency) | Raj Made In Venice Under X-Gamma | R — Radio · M — Microwave · I — Infrared · V — Visible · U — Ultraviolet · X — X-rays · G — Gamma |
| 6 | Hydrogen spectral series | LazyBears Pay Back Peanuts | L — Lyman (n=1, UV) · B — Balmer (n=2, visible) · P — Paschen (n=3) · B — Brackett (n=4) · P — Pfund (n=5) |
| 7 | Dopant types | Pentavalent gives N | P — Pentavalent (P, As) makes N-type · B-A-I — Boron, Aluminium, Indium (trivalent) make P-type |

---

## Sources

NCERT Physics Part I and II (Class XII); CBSE Senior Secondary Curriculum 2026-27; parent syllabus `../DL_Class-12_Science-PCM.md` section 3.1.
