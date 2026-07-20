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
  track: "SD (Kelas 1-6)" | "SMP (Kelas 7-9)" | "SMA (Kelas 10-12)" | "Heuristics & UTBK";
  description: string;
  competencies: string[];
}

export const CHAMPS_LEVELS: LevelDetail[] = [
  // SD (Kelas 1-6)
  {
    id: "Kelas 1 SD (Level A)",
    name: "Kelas 1 SD (Level A)",
    track: "SD (Kelas 1-6)",
    description: "Fondasi Angka & Penjumlahan/Pengurangan dasar (<100) secara bertahap.",
    competencies: ["Aritmatika Dasar", "Penjumlahan < 20", "Pola Bilangan Cacah"]
  },
  {
    id: "Kelas 2 SD (Level B)",
    name: "Kelas 2 SD (Level B)",
    track: "SD (Kelas 1-6)",
    description: "Penjumlahan & Pengurangan bersusun, pengenalan perkalian dan pembagian dasar.",
    competencies: ["Penjumlahan Bersusun", "Perkalian Dasar", "Pengenalan Pecahan"]
  },
  {
    id: "Kelas 3 SD (Level C)",
    name: "Kelas 3 SD (Level C)",
    track: "SD (Kelas 1-6)",
    description: "Perkalian bersusun, pembagian dengan sisa, dan pemodelan pecahan sederhana.",
    competencies: ["Perkalian Bersusun", "Pembagian Bersisa", "Model Batang Dasar"]
  },
  {
    id: "Kelas 4 SD (Level D)",
    name: "Kelas 4 SD (Level D)",
    track: "SD (Kelas 1-6)",
    description: "Pecahan biasa/campuran, desimal, operasi hitung empat angka, FPB & KPK dasar.",
    competencies: ["Operasi Pecahan", "Kalkulasi Desimal", "FPB & KPK"]
  },
  {
    id: "Kelas 5 SD (Level E)",
    name: "Kelas 5 SD (Level E)",
    track: "SD (Kelas 1-6)",
    description: "Operasi pecahan kompleks, desimal tingkat lanjut, persentase, dan rasio dasar.",
    competencies: ["Pecahan Kompleks", "Persentase & Rasio", "Volume Bangun Ruang"]
  },
  {
    id: "Kelas 6 SD (Level F)",
    name: "Kelas 6 SD (Level F)",
    track: "SD (Kelas 1-6)",
    description: "Bilangan negatif, aljabar satu variabel, operasi hitung campuran, rata-rata & kecepatan.",
    competencies: ["Bilangan Negatif", "Aljabar Satu Variabel", "Kecepatan & Rata-rata"]
  },

  // SMP (Kelas 7-9)
  {
    id: "Kelas 7 SMP (Level G)",
    name: "Kelas 7 SMP (Level G)",
    track: "SMP (Kelas 7-9)",
    description: "Penyederhanaan ekspresi aljabar, persamaan & pertidaksamaan linear satu variabel.",
    competencies: ["Penyederhanaan Aljabar", "PLSV & PtLSV", "Aritmatika Sosial"]
  },
  {
    id: "Kelas 8 SMP (Level H)",
    name: "Kelas 8 SMP (Level H)",
    track: "SMP (Kelas 7-9)",
    description: "Sistem Persamaan Linear Dua Variabel (SPLDV), relasi fungsi, teorema Pythagoras.",
    competencies: ["SPLDV", "Relasi & Fungsi", "Teorema Pythagoras"]
  },
  {
    id: "Kelas 9 SMP (Level I)",
    name: "Kelas 9 SMP (Level I)",
    track: "SMP (Kelas 7-9)",
    description: "Persamaan & fungsi kuadrat, pemfaktoran aljabar, kesebangunan geometri, peluang dasar.",
    competencies: ["Persamaan Kuadrat", "Kesebangunan Geometri", "Peluang Dasar"]
  },

  // SMA (Kelas 10-12)
  {
    id: "Kelas 10 SMA (Level J)",
    name: "Kelas 10 SMA (Level J)",
    track: "SMA (Kelas 10-12)",
    description: "Eksponen & logaritma, persamaan & pertidaksamaan nilai mutlak, trigonometri, barisan/deret.",
    competencies: ["Eksponen & Logaritma", "Nilai Mutlak", "Trigonometri Dasar"]
  },
  {
    id: "Kelas 11 SMA (Level K)",
    name: "Kelas 11 SMA (Level K)",
    track: "SMA (Kelas 10-12)",
    description: "Fungsi komposisi & invers, geometri analitis (lingkaran), limit fungsi, turunan fungsi aljabar.",
    competencies: ["Fungsi Komposisi/Invers", "Persamaan Lingkaran", "Limit & Turunan Fungsi"]
  },
  {
    id: "Kelas 12 SMA (Level L)",
    name: "Kelas 12 SMA (Level L)",
    track: "SMA (Kelas 10-12)",
    description: "Integral fungsi aljabar, geometri dimensi tiga (jarak & sudut), statistika inferensial & peluang.",
    competencies: ["Integral Aljabar", "Dimensi Tiga", "Peluang & Statistika"]
  },

  // Heuristics & UTBK
  {
    id: "UTBK: Penalaran Kuantitatif",
    name: "UTBK: Penalaran Kuantitatif",
    track: "Heuristics & UTBK",
    description: "Pola barisan bilangan, kecukupan data (data sufficiency), logika deduktif-induktif TKA.",
    competencies: ["Pola Bilangan Kuantitatif", "Kecukupan Data", "Logika Deduktif"]
  },
  {
    id: "UTBK: Matematika IPA",
    name: "UTBK: Matematika IPA",
    track: "Heuristics & UTBK",
    description: "Limit trigonometri, turunan & integral tingkat lanjut, irisan kerucut, vektor & aljabar linear.",
    competencies: ["Limit Trigonometri", "Kalkulus Lanjut", "Vektor & Aljabar Linear"]
  },
  {
    id: "Kumon Level M-O (Calculus)",
    name: "Kumon Level M-O (Calculus)",
    track: "Heuristics & UTBK",
    description: "Deret tak hingga, limit fungsi kompleks, persamaan diferensial, kalkulus lanjutan.",
    competencies: ["Persamaan Diferensial", "Deret Tak Hingga", "Induksi Matematika"]
  }
];

export const SUGGESTED_TOPICS: Record<string, string[]> = {
  "SD (Kelas 1-6)": [
    "Penjumlahan & Pengurangan dasar (<100)",
    "Perkalian & Pembagian dasar",
    "Pecahan Biasa & Campuran",
    "Persentase & Perbandingan",
    "Operasi Hitung Desimal",
    "FPB & KPK Soal Cerita",
    "Rata-rata, Jarak & Kecepatan"
  ],
  "SMP (Kelas 7-9)": [
    "Operasi Aljabar & Penyederhanaan",
    "Persamaan Linear Satu Variabel (PLSV)",
    "Sistem Persamaan Linear Dua Variabel (SPLDV)",
    "Relasi, Fungsi & Pemetaan",
    "Teorema Pythagoras & Geometri",
    "Persamaan & Fungsi Kuadrat",
    "Statistika & Peluang SMP"
  ],
  "SMA (Kelas 10-12)": [
    "Eksponen & Logaritma",
    "Persamaan & Pertidaksamaan Nilai Mutlak",
    "Trigonometri Dasar & Identitas",
    "Barisan & Deret (Aritmatika & Geometri)",
    "Limit Fungsi Aljabar",
    "Turunan (Diferensial) & Aplikasi",
    "Integral Fungsi Aljabar",
    "Geometri Dimensi Tiga (3D)"
  ],
  "Heuristics & UTBK": [
    "Penalaran Kuantitatif UTBK",
    "Soal Kecukupan Data (Data Sufficiency)",
    "Limit & Turunan Trigonometri UTBK",
    "Kalkulus Lanjutan (Kumon Level N/O)",
    "Induksi Matematika & Deret Tak Hingga",
    "Vektor & Matriks TKA"
  ]
};
