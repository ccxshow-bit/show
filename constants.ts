import { Award, Project, Publication, ResearchArea, SocialPosition } from "./types";

export const PROFILE = {
  name: "Chaoxiang Chen (陈超翔)",
  title: "Associate Professor, Master Supervisor",
  department: "College of Ocean Food and Biological Engineering",
  university: "Jimei University",
  location: "Xiamen, Fujian, China",
  office: "Room 319, Canying Building",
  address: "43 Yindou Road, Jimei District, Xiamen, Fujian",
  email: "cxchen@jmu.edu.cn",
  intro: "Dr. Chaoxiang Chen is a High-Level Talent of Fujian Province. His primary research focuses on the isolation, purification, functional development, and precision medical application of food-derived extracellular vesicles (exosomes). He works on constructing intelligent delivery systems for these vesicles, revealing their cross-kingdom regulatory mechanisms on host cell function and gut microbiota, and developing targeted therapies and precision nutrition strategies for tumors, obesity, and aging-related diseases.",
  education: [
    { year: "2011-2017", degree: "Ph.D. in Chemical Biology", school: "Xiamen University" },
    { year: "2007-2011", degree: "B.S. in Chemistry", school: "Xiamen University" }
  ]
};

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    title: "Extracellular Vesicle Extraction",
    description: "Isolation, purification, and functionalization of food-derived extracellular vesicles (exosomes).",
    iconName: "microscope"
  },
  {
    title: "Tumor Targeted Delivery",
    description: "Developing intelligent delivery systems for targeted therapy and intervention in tumors.",
    iconName: "dna"
  },
  {
    title: "Precision Nutrition",
    description: "Investigating mechanisms of action for precision nutrition and disease prevention (Obesity, Aging).",
    iconName: "heart-pulse"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Tumor targeting functionalization of food-derived extracellular vesicles inspired by viral surface ligand distribution",
    role: "Host (PI)",
    duration: "2023-01-01 to 2025-12-31",
    type: "National Natural Science Foundation of China (Youth Project)",
    status: "Ongoing"
  },
  {
    id: "p2",
    title: "Phospholipid metabolic enzyme-mediated membrane remodeling of food-derived extracellular vesicles for intelligent targeted delivery",
    role: "Host (PI)",
    duration: "2022-03-01 to 2025-05-01",
    type: "Fujian Provincial Natural Science Foundation (General Project)",
    status: "Ongoing"
  },
  {
    id: "p3",
    title: "Surface folic acid functionalization of milk exosomes and its application",
    role: "Host (PI)",
    duration: "2019-07-01 to 2022-06-30",
    type: "Fujian Provincial Natural Science Foundation (Youth Project)",
    status: "Completed"
  },
  {
    id: "p4",
    title: "Simultaneous detection of food-borne pathogens by visible light-driven photoelectrochemical sensor array",
    role: "Participant",
    duration: "2021-01 to 2024-12",
    type: "National Natural Science Foundation of China (General Project)",
    status: "Ongoing"
  },
  {
    id: "p5",
    title: "Collaborative Innovation Platform for Green Development and Efficient Utilization of Marine Food-derived Active Substances",
    role: "Participant",
    duration: "2025-01 to 2026-12",
    type: "Fujian Provincial Science and Technology Department (Key Project)",
    status: "Ongoing"
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "pub1",
    authors: "Xueping Pan, Siqin Zhang, Lu Xia... Chaoxiang Chen*",
    title: "Unraveling Ligand Conjugation Performance in Extracellular Vesicles: A Quantitative Assessment of Lipid, Protein, and Membrane Modifications",
    journal: "Journal of Extracellular Vesicles",
    year: "2025",
    details: "10.1002/jev2.70174",
    impactFactor: "In Production"
  },
  {
    id: "pub2",
    authors: "Xueqi Su; Siqin Zhang... Chaoxiang Chen*",
    title: "Glycan-Anchored Fluorescence Labeling of Milk-Derived Extracellular Vesicles for Investigating Their Cellular Uptake and Intracellular Fate",
    journal: "Small Methods",
    year: "2025",
    details: "2401996",
    impactFactor: "IF=10.0"
  },
  {
    id: "pub3",
    authors: "Jialin Wang, Tianyu Zhang... Chaoxiang Chen*",
    title: "Development and Evaluation of Reconstructed Nanovesicles from Turmeric for Multifaceted Obesity Intervention",
    journal: "ACS Nano",
    year: "2024",
    details: "18, 34, 23117–23135",
    impactFactor: "IF=15.8"
  },
  {
    id: "pub4",
    authors: "Chaoxiang Chen*, Xueping Pan... Xiaomei Yan*",
    title: "Phospholipid-Anchored Ligand Conjugation on Extracellular Vesicles for Enhanced Cancer Targeting",
    journal: "Small",
    year: "2024",
    details: "2310712",
    impactFactor: "IF=13.0"
  },
  {
    id: "pub5",
    authors: "Yang Li, Shu-Qi Wu*... Chaoxiang Chen*... Xue-Bo Yin*",
    title: "Single-Atom Iridium Nanozyme-Based Persistent Luminescence Nanoparticles for Multimodal Imaging-Guided Combination Tumor Therapy",
    journal: "Advanced Healthcare Materials",
    year: "2024",
    details: "2402544",
    impactFactor: "IF=10.0"
  },
  {
    id: "pub6",
    authors: "Jialin Wang, Fangting Xie... Chaoxiang Chen*",
    title: "Hybrid nanovesicles derived from grapes and tomatoes with synergistic antioxidative activity",
    journal: "Biomaterials Science",
    year: "2024",
    details: "",
    impactFactor: "IF=5.8"
  },
  {
    id: "pub7",
    authors: "Chaoxiang Chen, Yingxing Zhou... Xiaomei Yan*",
    title: "Quantification of Available Ligand Density on the Surface of Targeted Liposomal Nanomedicines at the Single-Particle Level",
    journal: "ACS Nano",
    year: "2022",
    details: "16, 6886-6897",
    impactFactor: "IF=15.8"
  },
  {
    id: "pub8",
    authors: "Chaoxiang Chen*, Mengdi Sun... Xiaomei Yan*",
    title: "Active cargo loading into extracellular vesicles: Highlights the heterogeneous encapsulation behaviour",
    journal: "Journal of Extracellular Vesicles",
    year: "2021",
    details: "10:e12163",
    impactFactor: "IF=17.34"
  },
  {
    id: "pub9",
    authors: "Chaoxiang Chen, Jialin Wang... Hui-Min David Wang*",
    title: "Toward the next-generation phyto-nanomedicines: cell-derived nanovesicles (CDNs) for natural product delivery",
    journal: "Biomedicine & Pharmacotherapy",
    year: "2022",
    details: "145, 112416",
    impactFactor: "IF=7.42"
  },
  {
    id: "pub10",
    authors: "Chaoxiang Chen*, Mengdi Sun... Xiaomei Yan*",
    title: "General and mild modification of food-derived extracellular vesicles for enhanced cell targeting",
    journal: "Nanoscale",
    year: "2021",
    details: "13: 3061-3069",
    impactFactor: "IF=8.31"
  },
  {
    id: "pub11",
    authors: "Chaoxiang Chen*, Kaimin Gao... Xiaomei Yan*",
    title: "Single-particle characterization of theranostic liposomes with stimulus sensing and controlled drug release properties",
    journal: "Biosensors and Bioelectronics",
    year: "2019",
    details: "131, 185-192",
    impactFactor: "IF=12.55"
  },
  {
    id: "pub12",
    authors: "Chaoxiang Chen, Shaobin Zhu... Xiaomei Yan*",
    title: "Multiparameter Quantification of Liposomal Nanomedicines at the Single-Particle Level by High Sensitivity Flow Cytometry",
    journal: "ACS Applied Materials & Interfaces",
    year: "2017",
    details: "9, 13913",
    impactFactor: "IF=10.38"
  },
  {
    id: "pub13",
    authors: "Chaoxiang Chen, Xiang Zhang... Xiaomei Yan*",
    title: "Quantification of protein copy number in single mitochondria: The Bcl-2 family proteins",
    journal: "Biosensors and Bioelectronics",
    year: "2015",
    details: "74, 476-482",
    impactFactor: "IF=12.55"
  }
];

export const AWARDS: Award[] = [
  { id: "a1", year: "2023", title: "Jimei University 4th Teacher Teaching Innovation Competition", rank: "1st Prize (1/1)" },
  { id: "a2", year: "2022", title: "Fujian Provincial University Young Teacher Teaching Competition", rank: "2nd Prize (1/1)" },
  { id: "a3", year: "2022", title: "Fujian Province 'Young Teaching Rookie' Honorary Title", rank: "(1/1)" },
  { id: "a4", year: "2022", title: "Jimei University Dai Kuannan Teaching Fund", rank: "(1/1)" },
  { id: "a5", year: "2022", title: "Wiley Open Science Author", rank: "(1/1)" },
  { id: "a6", year: "2021", title: "Jimei University Young Teacher Teaching Competition", rank: "1st Prize (1/1)" },
  { id: "a7", year: "2021", title: "Jimei University Teacher Teaching Innovation Competition", rank: "2nd Prize (1/1)" },
  { id: "a8", year: "2021", title: "Fujian Provincial Science and Technology Progress Award", rank: "2nd Prize (5/6)" },
  { id: "a9", year: "2020", title: "Xiamen Science and Technology Progress Award", rank: "1st Prize (7/8)" }
];

export const SOCIAL_POSITIONS: SocialPosition[] = [
  { id: "sp1", title: "Member, Chinese Society for Extracellular Vesicles (CSEV)" },
  { id: "sp2", title: "Member, Expert Committee on Research and Application of TCM Vesicles in China" },
  { id: "sp3", title: "Member, Fujian Bioengineering Society" },
  { id: "sp4", title: "Invited Reviewer for ACS Nano, Journal of Controlled Release, Theranostics, Acta Biomaterialia, etc." }
];
