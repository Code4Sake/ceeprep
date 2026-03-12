export const topics = [
  {
    id: "cell-biology",
    name: "Cell Biology & Genetics",
    subject: "Biology",
    emoji: "🧬",
    questionCount: 10,
  },
  {
    id: "plant-physiology",
    name: "Plant Physiology",
    subject: "Biology",
    emoji: "🌱",
    questionCount: 0,
    comingSoon: true,
  },
  {
    id: "mechanics",
    name: "Mechanics",
    subject: "Physics",
    emoji: "⚙️",
    questionCount: 0,
    comingSoon: true,
  },
  {
    id: "organic-chemistry",
    name: "Organic Chemistry",
    subject: "Chemistry",
    emoji: "⚗️",
    questionCount: 0,
    comingSoon: true,
  },
];

export const questions = {
  "cell-biology": [
    {
      q: "Lipids are: [BPKIHS 2002]",
      options: ["Hydrophilic", "Hydrophobic", "Both", "None"],
      answer: "Both",
      explanation: "Lipids can be both hydrophilic and hydrophobic. Phospholipids have a hydrophilic phosphate head and hydrophobic fatty acid tails — this is what makes cell membranes possible.",
    },
    {
      q: "All nucleic acids are made up of: [BPKIHS 2002]",
      options: ["Nucleotides", "Nucleosides", "Nucleus", "Purines"],
      answer: "Nucleotides",
      explanation: "Nucleotides are the monomers of nucleic acids like DNA and RNA. Each nucleotide = a sugar + a phosphate group + a nitrogenous base.",
    },
    {
      q: "The aspect of protein structure to which genes most directly relate: [BPKIHS 2003]",
      options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
      answer: "Primary",
      explanation: "Genes encode the sequence of amino acids, which is the primary structure. All higher-order structures fold from the primary sequence.",
    },
    {
      q: "Control centre of the cell is: [MOE 2055]",
      options: ["Golgi apparatus", "Nucleus", "Ribosome", "DNA"],
      answer: "Nucleus",
      explanation: "The nucleus contains DNA with genetic instructions that regulate all cell activities including growth, metabolism, and reproduction.",
    },
    {
      q: "The sugar present in fruits, honey and nectar is: [IOM 2001]",
      options: ["Mannose", "Glucose", "Fructose", "Lactose"],
      answer: "Fructose",
      explanation: "Fructose (fruit sugar) is a monosaccharide found naturally in fruits, honey, and nectar. It is the sweetest naturally occurring sugar.",
    },
    {
      q: "In nucleic acids, nucleotides are joined by: [IOM 2000]",
      options: ["Glycosidic bond", "Phosphate bond", "Peptide", "Hydrogen bond"],
      answer: "Phosphate bond",
      explanation: "Nucleotides in DNA/RNA are linked by phosphodiester bonds via the phosphate group, connecting the 3' carbon of one sugar to the 5' carbon of the next.",
    },
    {
      q: "Aerobic respiration inside the cell occurs in: [MOE 2052]",
      options: ["Plastid", "Mitochondria", "Golgi bodies", "Endoplasmic reticulum"],
      answer: "Mitochondria",
      explanation: "Mitochondria are the powerhouses of the cell. Aerobic respiration (Krebs cycle + oxidative phosphorylation) occurs in the mitochondrial matrix and inner membrane.",
    },
    {
      q: "The site for protein synthesis is: [MOE 2008]",
      options: ["Mitochondria", "Golgi body", "Ribosome", "ER"],
      answer: "Ribosome",
      explanation: "Ribosomes translate mRNA into proteins. They can be free in the cytoplasm or attached to the rough ER. Both prokaryotes and eukaryotes have ribosomes.",
    },
    {
      q: "The term 'suicidal bag' is used for: [BPKIHS 2007]",
      options: ["Lysosomes", "Ribosomes", "Mitochondria", "Peroxisomes"],
      answer: "Lysosomes",
      explanation: "Lysosomes are called 'suicidal bags' because they contain hydrolytic enzymes that can digest the cell's own contents if the membrane ruptures — causing autolysis.",
    },
    {
      q: "Cell drinking is referred to: [BPKIHS 2005]",
      options: ["Plasmolysis", "Diffusion", "Pinocytosis", "Phagocytosis"],
      answer: "Pinocytosis",
      explanation: "Pinocytosis literally means 'cell drinking'. The cell membrane folds inward to engulf liquid droplets. Phagocytosis is 'cell eating' — it engulfs solid particles.",
    },
  ],
};
