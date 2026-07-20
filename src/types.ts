export interface MathProblem {
  id: string;
  question: string;
  visualScenario: string;
  solutionAnalysis: string;
  solutionStrategy: string[];
  finalAnswer: string;
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface Worksheet {
  id: string;
  timestamp: number;
  level: string;
  topic: string;
  competency: string;
  instructions: string;
  problems: MathProblem[];
}

export interface LevelDetail {
  id: string;
  name: string;
  track: "Primary 1-2" | "Primary 3-4" | "Primary 5-6" | "Heuristics";
  description: string;
  competencies: string[];
}

export const CHAMPS_LEVELS: LevelDetail[] = [
  // Primary 1-2 (Lower Primary)
  {
    id: "Primary 1 (Foundation)",
    name: "Primary 1 (Foundation)",
    track: "Primary 1-2",
    description: "Fondasi dasar representasi angka (CPA), pengenalan konsep penambahan & pengurangan visual.",
    competencies: ["Representasi Konkret-Piktorial", "Penjumlahan dasar (<20)", "Pola Bentuk Geometri"]
  },
  {
    id: "Primary 1 (Advanced)",
    name: "Primary 1 (Advanced)",
    track: "Primary 1-2",
    description: "Pola angka lanjutan, logika koin & mata uang dasar, membandingkan panjang & berat secara komparatif.",
    competencies: ["Logika Bilangan Kompleks", "Pengukuran Komparatif", "Pola Grafik Gambar"]
  },
  {
    id: "Primary 2 (Foundation)",
    name: "Primary 2 (Foundation)",
    track: "Primary 1-2",
    description: "Konsep perkalian & pembagian dasar, model batang bagian-keseluruhan (Part-Whole Bar Model).",
    competencies: ["Part-Whole Bar Model", "Perkalian Dasar (2,3,4,5,10)", "Representasi Pecahan Sederhana"]
  },
  {
    id: "Primary 2 (Advanced)",
    name: "Primary 2 (Advanced)",
    track: "Primary 1-2",
    description: "Model batang perbandingan (Comparison Bar Model), logika transfer kuantitas, pecahan komparatif.",
    competencies: ["Comparison Bar Model", "Logika Pengelompokan", "Pecahan Lebih Besar/Kecil"]
  },

  // Primary 3-4 (Middle Primary)
  {
    id: "Primary 3 (Foundation)",
    name: "Primary 3 (Foundation)",
    track: "Primary 3-4",
    description: "Operasi perkalian/pembagian multi-digit, model perbandingan 2-langkah, kalkulasi waktu & berat.",
    competencies: ["Multi-step Bar Modeling", "Perkalian 6,7,8,9", "Analisis Waktu & Volume"]
  },
  {
    id: "Primary 3 (Advanced)",
    name: "Primary 3 (Advanced)",
    track: "Primary 3-4",
    description: "Pengenalan sudut, analisis keliling & luas persegi, perbandingan pecahan dengan penyebut berbeda.",
    competencies: ["Luas & Keliling", "Sudut Siku-siku & Logika", "Pecahan Senilai"]
  },
  {
    id: "Primary 4 (Foundation)",
    name: "Primary 4 (Foundation)",
    track: "Primary 3-4",
    description: "Faktor & kelipatan (KPK/FPB), bilangan bulat hingga 100,000, pecahan campuran & desimal dasar.",
    competencies: ["Faktor & Kelipatan", "Konversi Desimal & Pecahan", "Arah Kompas & Sudut Putar"]
  },
  {
    id: "Primary 4 (Advanced)",
    name: "Primary 4 (Advanced)",
    track: "Primary 3-4",
    description: "Metode heuristik tingkat menengah (Assumption, Working Backwards, Simetri & Teselasi).",
    competencies: ["Metode Asumsi", "Analisis Simetri & Teselasi", "Pola Geometri Berulang"]
  },

  // Primary 5-6 (Upper Primary)
  {
    id: "Primary 5 (Foundation)",
    name: "Primary 5 (Foundation)",
    track: "Primary 5-6",
    description: "Operasi pecahan kompleks, pengenalan Rasio (Rasio 2 & 3 kuantitas), area segitiga & volume balok.",
    competencies: ["Rasio & Perbandingan", "Operasi Pecahan Tingkat Tinggi", "Volume Kubus & Balok"]
  },
  {
    id: "Primary 5 (Advanced)",
    name: "Primary 5 (Advanced)",
    track: "Primary 5-6",
    description: "Persentase & diskon, rata-rata (Average) gabungan, sudut pada segitiga & jajaran genjang.",
    competencies: ["Logika Persentase & Rata-rata", "Analisis Sudut Geometri", "Rate & Tarif Berjenjang"]
  },
  {
    id: "Primary 6 (Foundation)",
    name: "Primary 6 (Foundation)",
    track: "Primary 5-6",
    description: "Pengenalan Aljabar dasar (menyederhanakan & mengevaluasi ekspresi), lingkaran (keliling & luas).",
    competencies: ["Konseptualisasi Aljabar", "Luas & Keliling Lingkaran", "Nets Bangun Ruang"]
  },
  {
    id: "Primary 6 (Advanced)",
    name: "Primary 6 (Advanced)",
    track: "Primary 5-6",
    description: "Masalah kecepatan, jarak, & waktu (Kecepatan Rata-rata, Berpapasan, Menyusul), analisis diagram lingkaran.",
    competencies: ["Kecepatan & Gerak", "Geometri Sudut Kompleks", "Analisis Pie Chart"]
  },

  // Heuristics (Olympiad & Problem Solving)
  {
    id: "Heuristics: Model Drawing",
    name: "Heuristics: Model Drawing",
    track: "Heuristics",
    description: "Penerapan model batang tingkat tinggi (Equal Stage, Sebelum-Sesudah, Selisih Konstan).",
    competencies: ["Model Sebelum-Sesudah", "Selisih Konstan", "Model Nilai Satuan & Blok"]
  },
  {
    id: "Heuristics: Guess & Check",
    name: "Heuristics: Guess & Check",
    track: "Heuristics",
    description: "Metode Supposition / Pengandaian, teka-teki logika berkaki (hewan berkaki 2 vs berkaki 4).",
    competencies: ["Supposition Method", "Guess and Check", "Logika Kaki Hewan"]
  },
  {
    id: "Olympiad: Novice",
    name: "Olympiad: Novice",
    track: "Heuristics",
    description: "Pola bilangan berpola, kombinatorika menyusun benda, rute terpendek (Path-Finding).",
    competencies: ["Kombinatorika Dasar", "Pola Barisan Aritmatika", "Metode Grid Rute"]
  },
  {
    id: "Olympiad: Intermediate",
    name: "Olympiad: Intermediate",
    track: "Heuristics",
    description: "Prinsip Sarang Burung Merpati (Pigeonhole), aritmatika modulo (pola siklus berulang), logika deduktif.",
    competencies: ["Pigeonhole Principle", "Aritmatika Modulo Siklus", "Logika Deduktif Kompetisi"]
  }
];

export const SUGGESTED_TOPICS: Record<string, string[]> = {
  "Primary 1-2": [
    "Numbers to 100 & Addition/Subtraction",
    "Model Drawing: Part-Whole Model",
    "Model Drawing: Comparison Model",
    "Multiplication & Division (Groups of)",
    "Fractions & Money Introduction",
    "Shapes, Patterns & Picture Graphs"
  ],
  "Primary 3-4": [
    "Whole Numbers Word Problems (4 Operations)",
    "Model Drawing: 2-step Comparison & Part-Whole",
    "Factors and Multiples (GCF & LCM)",
    "Fractions & Decimals Equivalents",
    "Area & Perimeter Word Problems",
    "Angles & Line Symmetry",
    "Heuristics: Working Backwards"
  ],
  "Primary 5-6": [
    "Fractions & Decimals Multi-step Problems",
    "Ratios and Rates (Singapore style)",
    "Percentage, Average & Speed Word Problems",
    "Area of Triangles & Volume of Cuboids",
    "Algebra: Simplifying & Solving Expressions",
    "Geometry: Angles in Trapeziums & Rhombus",
    "Pie Charts Analysis"
  ],
  "Heuristics": [
    "Heuristics: Guess and Check / Supposition",
    "Heuristics: Working Backwards Lanjutan",
    "Heuristics: Equal Stage / Constant Difference",
    "Heuristics: Age Problems & Excess and Shortage",
    "Olympiad: Pigeonhole Principle",
    "Olympiad: Cryptarithms & Number Puzzles",
    "Olympiad: Combinatorics & Path Finding"
  ]
};
