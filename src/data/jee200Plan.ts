import type { Subject } from './chapters';

export type PlanPriority = 'High' | 'Moderate' | 'Low';
export type JEE200PlanItem = {
  id: string;
  subject: Subject;
  classLevel: '11' | '12';
  chapterId: string | string[];
  chapter: string;
  topic: string;
  priority: PlanPriority;
  weight: number;
  focus: string;
};

export const JEE200_PLAN_TARGETS: Record<Subject, number> = {
  Physics: 90,
  Chemistry: 90,
  Mathematics: 45
};

// This ordered checklist is a learning plan, not an official NTA chapter-weightage table.
// Weights are planning weights used to distribute the subject target across checklist items.
export const jee200PlanItems: JEE200PlanItem[] = [
  {
    "id": "p-units",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p01",
    "chapter": "Units and Measurements",
    "topic": "Units, dimensions and errors",
    "priority": "High",
    "weight": 3,
    "focus": "SI units, dimensional checks, significant figures, propagation of errors, vernier calipers and screw gauge."
  },
  {
    "id": "p-experimental",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p30",
    "chapter": "Experimental Skills",
    "topic": "Experimental skills",
    "priority": "High",
    "weight": 2.6,
    "focus": "Principles, apparatus, observations, graph shapes and common error sources for syllabus experiments."
  },
  {
    "id": "p-ray-optics",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p24",
    "chapter": "Ray Optics and Optical Instruments",
    "topic": "Mirrors, lenses and image formation",
    "priority": "High",
    "weight": 3.2,
    "focus": "Mirror/lens formula, sign convention, magnification, power, combinations, refraction at spherical surfaces and lens maker formula."
  },
  {
    "id": "p-optical-instruments",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p24",
    "chapter": "Ray Optics and Optical Instruments",
    "topic": "Optical instruments and prism",
    "priority": "High",
    "weight": 2.6,
    "focus": "Microscope/telescope magnifying power, normal adjustment, prism deviation and total internal reflection."
  },
  {
    "id": "p-wave-interference",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p25",
    "chapter": "Wave Optics",
    "topic": "Interference and YDSE",
    "priority": "High",
    "weight": 2.8,
    "focus": "Huygens principle, YDSE, path difference, fringe width, fringe shift, coherent sources and intensity."
  },
  {
    "id": "p-wave-diffraction",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p25",
    "chapter": "Wave Optics",
    "topic": "Diffraction and polarisation",
    "priority": "High",
    "weight": 2.2,
    "focus": "Single-slit diffraction, central maximum, Brewster law, Polaroids and plane-polarised light."
  },
  {
    "id": "p-current-basic",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p18",
    "chapter": "Current Electricity",
    "topic": "Current electricity and circuit reduction",
    "priority": "High",
    "weight": 3,
    "focus": "Drift velocity, Ohm's law, resistivity, series/parallel networks, temperature dependence and electrical power."
  },
  {
    "id": "p-current-laws",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p18",
    "chapter": "Current Electricity",
    "topic": "Kirchhoff laws and bridge circuits",
    "priority": "High",
    "weight": 2.7,
    "focus": "Cells and internal resistance, Kirchhoff rules, Wheatstone bridge and metre bridge."
  },
  {
    "id": "p-photoelectric",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p26",
    "chapter": "Dual Nature of Radiation and Matter",
    "topic": "Photoelectric effect and de Broglie wavelength",
    "priority": "High",
    "weight": 2.8,
    "focus": "Einstein equation, stopping potential, threshold frequency, intensity/frequency graphs and de Broglie wavelength."
  },
  {
    "id": "p-atoms",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p27",
    "chapter": "Atoms",
    "topic": "Atomic models and hydrogen spectrum",
    "priority": "High",
    "weight": 2.2,
    "focus": "Rutherford/Bohr models, energy levels, radii, spectral transitions and hydrogen spectrum."
  },
  {
    "id": "p-nuclei",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p28",
    "chapter": "Nuclei",
    "topic": "Nuclear properties and reactions",
    "priority": "High",
    "weight": 2.3,
    "focus": "Mass defect, binding-energy curve, radioactive decay, fission and fusion."
  },
  {
    "id": "p-semiconductor",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p29",
    "chapter": "Semiconductor Electronics",
    "topic": "Semiconductor devices",
    "priority": "High",
    "weight": 2.2,
    "focus": "p-n junction, forward/reverse bias, I-V curve, rectifier, LED, photodiode, solar cell and Zener regulator."
  },
  {
    "id": "p-logic",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p29",
    "chapter": "Semiconductor Electronics",
    "topic": "Logic gates and truth tables",
    "priority": "High",
    "weight": 2.1,
    "focus": "AND, OR, NOT, NAND and NOR gates; truth tables, combinations and output identification."
  },
  {
    "id": "p-emwaves",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p23",
    "chapter": "Electromagnetic Waves",
    "topic": "Electromagnetic-wave properties",
    "priority": "High",
    "weight": 1.8,
    "focus": "Displacement current concept, electromagnetic spectrum, wave properties and E/B relationship."
  },
  {
    "id": "p-kinematics",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": [
      "p02",
      "p03"
    ],
    "chapter": "Kinematics",
    "topic": "Motion in one and two dimensions",
    "priority": "Moderate",
    "weight": 2.4,
    "focus": "Position/velocity/acceleration graphs, projectile motion, relative velocity and uniform circular motion."
  },
  {
    "id": "p-laws",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p04",
    "chapter": "Laws of Motion",
    "topic": "Free-body diagrams, friction and connected bodies",
    "priority": "Moderate",
    "weight": 2.4,
    "focus": "Free-body diagrams, connected bodies, friction, impulse, momentum conservation and banked roads."
  },
  {
    "id": "p-wep",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p05",
    "chapter": "Work, Energy and Power",
    "topic": "Work-energy and conservation",
    "priority": "Moderate",
    "weight": 2.3,
    "focus": "Work-energy theorem, variable force, spring energy, conservative forces, vertical circle and collisions."
  },
  {
    "id": "p-electrostatics",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p16",
    "chapter": "Electric Charges and Fields",
    "topic": "Electric field, dipole and Gauss law",
    "priority": "Moderate",
    "weight": 2.2,
    "focus": "Coulomb superposition, continuous charge, dipole, electric flux and standard Gauss-law geometries."
  },
  {
    "id": "p-potential-capacitors",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p17",
    "chapter": "Electrostatic Potential and Capacitance",
    "topic": "Potential, energy and capacitors",
    "priority": "Moderate",
    "weight": 2.2,
    "focus": "Potential/energy, equipotential surfaces, series-parallel capacitors, dielectrics and energy storage."
  },
  {
    "id": "p-magnetism",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": [
      "p19",
      "p20"
    ],
    "chapter": "Magnetic Effects of Current and Magnetism",
    "topic": "Magnetic fields, forces and instruments",
    "priority": "Moderate",
    "weight": 2.2,
    "focus": "Biot-Savart, Ampere law, Lorentz force, force on wires, torque, galvanometer and conversions."
  },
  {
    "id": "p-emi",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p21",
    "chapter": "Electromagnetic Induction",
    "topic": "Electromagnetic induction",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Faraday/Lenz law, flux, motional emf, self/mutual inductance and induced current."
  },
  {
    "id": "p-ac",
    "subject": "Physics",
    "classLevel": "12",
    "chapterId": "p22",
    "chapter": "Alternating Current",
    "topic": "Alternating current and LCR circuits",
    "priority": "Moderate",
    "weight": 1.8,
    "focus": "RMS values, reactance, impedance, resonance, phase, power factor and transformer."
  },
  {
    "id": "p-thermal",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p11",
    "chapter": "Thermal Properties of Matter",
    "topic": "Thermal properties and calorimetry",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Thermal expansion, calorimetry, latent heat, conduction, convection and radiation."
  },
  {
    "id": "p-thermo",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p12",
    "chapter": "Thermodynamics",
    "topic": "Laws and thermodynamic processes",
    "priority": "Moderate",
    "weight": 2,
    "focus": "First law, isothermal/adiabatic processes, PV diagrams, heat engines and refrigerator efficiency."
  },
  {
    "id": "p-ktg",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p13",
    "chapter": "Kinetic Theory of Gases",
    "topic": "Kinetic theory of gases",
    "priority": "Moderate",
    "weight": 1.6,
    "focus": "RMS speed, degrees of freedom, equipartition, specific heats and ideal-gas relations."
  },
  {
    "id": "p-shm",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p14",
    "chapter": "Oscillations",
    "topic": "Simple harmonic motion",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "SHM equation, phase, time period, pendulum and energy distribution."
  },
  {
    "id": "p-waves",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p15",
    "chapter": "Waves",
    "topic": "Wave motion, standing waves and beats",
    "priority": "Moderate",
    "weight": 1.6,
    "focus": "Strings, organ pipes, standing waves, harmonics, superposition and beats."
  },
  {
    "id": "p-gravitation",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p08",
    "chapter": "Gravitation",
    "topic": "Gravitation and satellites",
    "priority": "Moderate",
    "weight": 1.5,
    "focus": "Field/potential, variation of g, orbital speed, escape speed and satellite energy."
  },
  {
    "id": "p-fluids",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p10",
    "chapter": "Mechanical Properties of Fluids",
    "topic": "Fluid mechanics",
    "priority": "Moderate",
    "weight": 1.5,
    "focus": "Pressure, buoyancy, continuity, Bernoulli equation, viscosity, surface tension and capillary rise."
  },
  {
    "id": "p-solids",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p09",
    "chapter": "Mechanical Properties of Solids",
    "topic": "Elasticity and stress-strain",
    "priority": "Low",
    "weight": 1.1,
    "focus": "Stress-strain graph, Young modulus, elastic energy and combinations of wires."
  },
  {
    "id": "p-com",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p06",
    "chapter": "System of Particles and Centre of Mass",
    "topic": "Centre of mass and collisions",
    "priority": "Moderate",
    "weight": 1.4,
    "focus": "Centre of mass, momentum conservation, impulse and one-dimensional collisions."
  },
  {
    "id": "p-rotation",
    "subject": "Physics",
    "classLevel": "11",
    "chapterId": "p07",
    "chapter": "Rotational Motion",
    "topic": "Rotational dynamics and rolling",
    "priority": "Low",
    "weight": 1,
    "focus": "Torque, angular momentum, moment of inertia, axis theorems, rolling constraints and conservation laws."
  },
  {
    "id": "c-mole",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c01",
    "chapter": "Some Basic Concepts in Chemistry",
    "topic": "Mole concept and stoichiometry",
    "priority": "High",
    "weight": 3,
    "focus": "Mole-mass-particle conversions, limiting reagent, percentage composition, empirical/molecular formula and concentration."
  },
  {
    "id": "c-atomic",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c02",
    "chapter": "Atomic Structure",
    "topic": "Atomic structure",
    "priority": "High",
    "weight": 2.6,
    "focus": "Quantum numbers, orbital shapes, electronic configuration, Bohr model, de Broglie and uncertainty principle."
  },
  {
    "id": "c-bonding-vsepr",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c03",
    "chapter": "Chemical Bonding and Molecular Structure",
    "topic": "VSEPR, hybridisation and polarity",
    "priority": "Moderate",
    "weight": 2.3,
    "focus": "Lewis structures, shapes, hybridisation, lone-pair effects, dipole moment, Fajans rule and hydrogen bonding."
  },
  {
    "id": "c-bonding-mot",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c03",
    "chapter": "Chemical Bonding and Molecular Structure",
    "topic": "Molecular orbital theory",
    "priority": "Moderate",
    "weight": 1.8,
    "focus": "LCAO, bonding/antibonding orbitals, MO configuration, bond order, bond length and magnetic behaviour."
  },
  {
    "id": "c-thermo",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c04",
    "chapter": "Chemical Thermodynamics",
    "topic": "Chemical thermodynamics",
    "priority": "Moderate",
    "weight": 2.1,
    "focus": "First law, enthalpy, Hess law, entropy, Gibbs energy and spontaneity."
  },
  {
    "id": "c-periodic",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c10",
    "chapter": "Classification of Elements and Periodicity",
    "topic": "Periodic properties and trends",
    "priority": "Moderate",
    "weight": 1.8,
    "focus": "Atomic/ionic radii, ionisation enthalpy, electron gain enthalpy, valence and reactivity trends."
  },
  {
    "id": "c-purification",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c14",
    "chapter": "Purification and Characterisation of Organic Compounds",
    "topic": "Purification and characterisation",
    "priority": "High",
    "weight": 1.9,
    "focus": "Crystallisation, sublimation, distillation, extraction, chromatography and elemental detection."
  },
  {
    "id": "c-goc-effects",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c15",
    "chapter": "Some Basic Principles of Organic Chemistry",
    "topic": "GOC: electronic effects",
    "priority": "High",
    "weight": 2.8,
    "focus": "Inductive, resonance, electromeric and hyperconjugation effects; stability comparisons."
  },
  {
    "id": "c-goc-intermediates",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c15",
    "chapter": "Some Basic Principles of Organic Chemistry",
    "topic": "GOC: intermediates and mechanisms",
    "priority": "High",
    "weight": 2.8,
    "focus": "Carbocations, carbanions, radicals, electrophiles, nucleophiles and homolytic/heterolytic cleavage."
  },
  {
    "id": "c-goc-acid",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c15",
    "chapter": "Some Basic Principles of Organic Chemistry",
    "topic": "GOC: acidity and basicity",
    "priority": "High",
    "weight": 2.4,
    "focus": "Conjugate-base stability, resonance, inductive effects, hybridisation and comparative orders."
  },
  {
    "id": "c-hydrocarbons-alkanes",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c16",
    "chapter": "Hydrocarbons",
    "topic": "Alkanes and conformations",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Conformations, Newman/Sawhorse projections and free-radical halogenation."
  },
  {
    "id": "c-hydrocarbons-alkenes",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c16",
    "chapter": "Hydrocarbons",
    "topic": "Alkenes and alkynes",
    "priority": "Moderate",
    "weight": 2,
    "focus": "Geometrical isomerism, electrophilic addition, Markovnikov/peroxide effect, ozonolysis, terminal-alkyne acidity and hydration."
  },
  {
    "id": "c-aromatic",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c16",
    "chapter": "Hydrocarbons",
    "topic": "Aromatic hydrocarbons",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Benzene aromaticity, electrophilic substitution, Friedel-Crafts reactions and directing effects."
  },
  {
    "id": "c-solutions",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c05",
    "chapter": "Solutions",
    "topic": "Solutions and colligative properties",
    "priority": "Moderate",
    "weight": 2.1,
    "focus": "Molarity/molality/mole fraction, Raoult law, colligative properties, abnormal molar mass and van't Hoff factor."
  },
  {
    "id": "c-equilibrium-chemical",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c06",
    "chapter": "Equilibrium",
    "topic": "Chemical equilibrium",
    "priority": "Moderate",
    "weight": 2,
    "focus": "Kp/Kc, reaction quotient, Le Chatelier principle, ΔG and equilibrium shifts."
  },
  {
    "id": "c-equilibrium-ionic",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c06",
    "chapter": "Equilibrium",
    "topic": "Ionic equilibrium",
    "priority": "Moderate",
    "weight": 2.2,
    "focus": "pH, weak acids/bases, buffers, hydrolysis, common-ion effect and solubility product."
  },
  {
    "id": "c-redox",
    "subject": "Chemistry",
    "classLevel": "11",
    "chapterId": "c07",
    "chapter": "Redox Reactions",
    "topic": "Redox and balancing",
    "priority": "Moderate",
    "weight": 1.4,
    "focus": "Oxidation number, oxidising/reducing agents, balancing redox equations and equivalent calculations."
  },
  {
    "id": "c-electrochem",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c08",
    "chapter": "Electrochemistry",
    "topic": "Electrochemical cells and Nernst equation",
    "priority": "Moderate",
    "weight": 2.2,
    "focus": "Cell notation, electrode potential, EMF, spontaneity, Nernst equation and conductance."
  },
  {
    "id": "c-kinetics",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c09",
    "chapter": "Chemical Kinetics",
    "topic": "Chemical kinetics",
    "priority": "High",
    "weight": 2.8,
    "focus": "Rate law, order, molecularity, units, integrated zero/first order equations, half-life and Arrhenius equation."
  },
  {
    "id": "c-coordination-name",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c13",
    "chapter": "Coordination Compounds",
    "topic": "Coordination nomenclature and isomerism",
    "priority": "High",
    "weight": 2.8,
    "focus": "IUPAC naming, oxidation state, coordination number, ligands, geometrical and optical isomerism."
  },
  {
    "id": "c-coordination-cft",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c13",
    "chapter": "Coordination Compounds",
    "topic": "Coordination bonding, CFT and magnetism",
    "priority": "High",
    "weight": 2.8,
    "focus": "VBT/CFT, d-orbital splitting, high/low spin, magnetic moment and CFSE."
  },
  {
    "id": "c-pblock",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c11",
    "chapter": "p-Block Elements",
    "topic": "p-Block trends and compounds",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Groups 13–18, configurations, trends, anomalous behaviour, oxides, hydrides, oxyacids and key reactions."
  },
  {
    "id": "c-dfblock",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c12",
    "chapter": "d- and f-Block Elements",
    "topic": "Transition elements and inner-transition elements",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Oxidation states, colour, magnetic/catalytic behaviour, lanthanoid contraction, KMnO4 and K2Cr2O7."
  },
  {
    "id": "c-halo",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c17",
    "chapter": "Organic Compounds Containing Halogens",
    "topic": "Haloalkanes and haloarenes",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "C–X bond, SN1/SN2, elimination, preparation, reactivity order and aryl-halide behaviour."
  },
  {
    "id": "c-alcohol",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c18",
    "chapter": "Alcohols, Phenols and Ethers",
    "topic": "Alcohols",
    "priority": "Moderate",
    "weight": 1.8,
    "focus": "Preparation, oxidation, dehydration and distinction between primary/secondary/tertiary alcohols."
  },
  {
    "id": "c-phenol-ether",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c18",
    "chapter": "Alcohols, Phenols and Ethers",
    "topic": "Phenols and ethers",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Acidity, electrophilic substitution, Reimer–Tiemann, ether preparation and cleavage."
  },
  {
    "id": "c-carbonyl",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c19",
    "chapter": "Aldehydes, Ketones and Carboxylic Acids",
    "topic": "Aldehydes and ketones",
    "priority": "Moderate",
    "weight": 2.1,
    "focus": "Nucleophilic addition, Grignard, oxidation/reduction, aldol, Cannizzaro, haloform and distinguishing tests."
  },
  {
    "id": "c-carboxylic",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c19",
    "chapter": "Aldehydes, Ketones and Carboxylic Acids",
    "topic": "Carboxylic acids",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Acid strength, substituent effects, preparation, reactions and conversions."
  },
  {
    "id": "c-amines",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c20",
    "chapter": "Organic Compounds Containing Nitrogen",
    "topic": "Amines and diazonium salts",
    "priority": "Moderate",
    "weight": 2,
    "focus": "Basicity, preparation, identification, diazotisation and coupling reactions."
  },
  {
    "id": "c-biomolecules",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c21",
    "chapter": "Biomolecules",
    "topic": "Biomolecules",
    "priority": "High",
    "weight": 2.1,
    "focus": "Glucose/fructose, disaccharides, amino acids, proteins, enzymes, vitamins, DNA/RNA and hormones."
  },
  {
    "id": "c-practical",
    "subject": "Chemistry",
    "classLevel": "12",
    "chapterId": "c22",
    "chapter": "Principles Related to Practical Chemistry",
    "topic": "Practical and qualitative chemistry",
    "priority": "High",
    "weight": 2,
    "focus": "Detection of nitrogen/sulphur/halogens and functional groups; preparations, titrations and qualitative analysis principles."
  },
  {
    "id": "m-matrices",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m04",
    "chapter": "Matrices",
    "topic": "Matrices and inverse methods",
    "priority": "High",
    "weight": 2.8,
    "focus": "Matrix operations, transpose, inverse, adjoint and solving linear systems."
  },
  {
    "id": "m-determinants",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m05",
    "chapter": "Determinants",
    "topic": "Determinants and consistency",
    "priority": "High",
    "weight": 2.8,
    "focus": "Determinant properties, evaluation, area, consistency and parameter-based systems."
  },
  {
    "id": "m-vectors",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m21",
    "chapter": "Vector Algebra",
    "topic": "Vector products and applications",
    "priority": "High",
    "weight": 2.8,
    "focus": "Dot/cross products, projections, area, scalar triple product and coplanarity."
  },
  {
    "id": "m-3d",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m20",
    "chapter": "Three-Dimensional Geometry",
    "topic": "3D lines and direction ratios",
    "priority": "High",
    "weight": 2.7,
    "focus": "Direction ratios/cosines, line equations, angles between lines and symmetric/vector forms."
  },
  {
    "id": "m-3d-distance",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m20",
    "chapter": "Three-Dimensional Geometry",
    "topic": "Shortest distance and coplanarity",
    "priority": "High",
    "weight": 2.5,
    "focus": "Skew lines, shortest distance, coplanarity and point-to-line distance."
  },
  {
    "id": "m-sequences",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m08",
    "chapter": "Sequences and Series",
    "topic": "Sequences and series",
    "priority": "High",
    "weight": 2.7,
    "focus": "AP/GP, insertion of means, standard sums, telescoping patterns and mixed series."
  },
  {
    "id": "m-binomial",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m07",
    "chapter": "Binomial Theorem",
    "topic": "Binomial theorem and coefficients",
    "priority": "High",
    "weight": 2.4,
    "focus": "General/middle term, coefficient extraction, constant term and coefficient identities."
  },
  {
    "id": "m-diff-eq",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m16",
    "chapter": "Differential Equations",
    "topic": "Differential equations",
    "priority": "High",
    "weight": 2.5,
    "focus": "Order/degree, variable separable, homogeneous and first-order linear equations with initial conditions."
  },
  {
    "id": "m-stats",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m22",
    "chapter": "Statistics",
    "topic": "Statistics",
    "priority": "High",
    "weight": 2.2,
    "focus": "Mean, median, mode, variance, standard deviation and mean deviation for grouped/ungrouped data."
  },
  {
    "id": "m-sets",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m01",
    "chapter": "Sets, Relations and Functions",
    "topic": "Sets, relations and functions",
    "priority": "Moderate",
    "weight": 2,
    "focus": "Set operations, relation types, equivalence relations, domain/range, composition and one-one/onto functions."
  },
  {
    "id": "m-complex",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m02",
    "chapter": "Complex Numbers",
    "topic": "Complex numbers",
    "priority": "Moderate",
    "weight": 1.8,
    "focus": "Argand plane, modulus/argument, conjugate, roots and locus."
  },
  {
    "id": "m-quadratic",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m03",
    "chapter": "Quadratic Equations",
    "topic": "Quadratic equations",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Discriminant, nature of roots, root-coefficient relations and inequalities."
  },
  {
    "id": "m-pnc",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m06",
    "chapter": "Permutations and Combinations",
    "topic": "Permutations and combinations",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Fundamental counting principle, arrangements, selections, restrictions and distributions."
  },
  {
    "id": "m-trig",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m09",
    "chapter": "Trigonometry",
    "topic": "Trigonometry and inverse trigonometry",
    "priority": "Moderate",
    "weight": 1.8,
    "focus": "Identities, equations, principal values, properties and transformations."
  },
  {
    "id": "m-limits",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m10",
    "chapter": "Limits",
    "topic": "Limits",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Standard limits, algebraic/trigonometric transformations and limit evaluation."
  },
  {
    "id": "m-continuity",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m11",
    "chapter": "Continuity and Differentiability",
    "topic": "Continuity and differentiability",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Continuity tests, differentiability, chain rule, implicit and inverse-trigonometric derivatives."
  },
  {
    "id": "m-aod",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m12",
    "chapter": "Applications of Derivatives",
    "topic": "Applications of derivatives",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Monotonicity, tangents/normals, rate of change, maxima and minima."
  },
  {
    "id": "m-indefinite",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m13",
    "chapter": "Indefinite Integration",
    "topic": "Indefinite integration",
    "priority": "Moderate",
    "weight": 2,
    "focus": "Substitution, integration by parts, partial fractions and trigonometric transformations."
  },
  {
    "id": "m-definite",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m14",
    "chapter": "Definite Integration",
    "topic": "Definite integration",
    "priority": "Moderate",
    "weight": 2,
    "focus": "Properties, symmetry, substitution, limits and fundamental theorem."
  },
  {
    "id": "m-area",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m15",
    "chapter": "Area Under Curves",
    "topic": "Area between curves",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Intersection points, upper/lower curve, symmetry and bounded-area integration."
  },
  {
    "id": "m-lines",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m17",
    "chapter": "Straight Lines",
    "topic": "Straight lines",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Slope/intercept, angle, distance, family of lines, and standard line equations."
  },
  {
    "id": "m-circles",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m18",
    "chapter": "Circles",
    "topic": "Circles",
    "priority": "Moderate",
    "weight": 1.7,
    "focus": "Standard/general form, tangent, normal, chord of contact and family of circles."
  },
  {
    "id": "m-probability",
    "subject": "Mathematics",
    "classLevel": "12",
    "chapterId": "m23",
    "chapter": "Probability",
    "topic": "Probability",
    "priority": "Moderate",
    "weight": 1.9,
    "focus": "Addition/multiplication theorems, conditional probability, Bayes theorem, independence and random variables."
  },
  {
    "id": "m-conics",
    "subject": "Mathematics",
    "classLevel": "11",
    "chapterId": "m19",
    "chapter": "Conic Sections",
    "topic": "Conic sections",
    "priority": "Low",
    "weight": 1.2,
    "focus": "Parabola, ellipse and hyperbola: standard forms, focus/directrix, eccentricity, tangents, normals and chord properties."
  }
];
