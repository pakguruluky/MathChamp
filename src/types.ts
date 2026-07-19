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
  track: "Discovery" | "Explorer" | "Challenger" | "Mastery";
  description: string;
  competencies: string[];
}

export const CHAMPS_LEVELS: LevelDetail[] = [
  // Discovery
  {
    id: "Discovery 1",
    name: "Discovery 1",
    track: "Discovery",
    description: "Fondasi konsep angka, pola gambar sederhana, penjumlahan visual dasar.",
    competencies: ["Aritmatika Visual", "Logika Spasial", "Pengenalan Pola Warna"]
  },
  {
    id: "Discovery 2",
    name: "Discovery 2",
    track: "Discovery",
    description: "Operasi hitung gambar, intuisi ukuran (panjang/berat), perbandingan jumlah.",
    competencies: ["Analisis Perbandingan", "Estimasi Ukuran", "Logika Pengelompokan"]
  },
  {
    id: "Discovery 3",
    name: "Discovery 3",
    track: "Discovery",
    description: "Operasi penjumlahan/pengurangan dasar, pola angka melompat, bentuk geometri 2D/3D dasar.",
    competencies: ["Pola Bilangan Meloncat", "Identifikasi Bentuk Geometri", "Soal Cerita 1-Langkah"]
  },
  {
    id: "Discovery 4",
    name: "Discovery 4",
    track: "Discovery",
    description: "Aritmatika dasar (angka 1-100), teka-teki logika sederhana, membaca tabel gambar.",
    competencies: ["Logika Tabel Gambar", "Penalaran Kuantitatif", "Pemecahan Masalah Sederhana"]
  },
  // Explorer
  {
    id: "Explorer 1",
    name: "Explorer 1",
    track: "Explorer",
    description: "Konsep dasar perkalian/pembagian kelompok, visualisasi pecahan (1/2, 1/4), pola berulang.",
    competencies: ["Perkalian Konseptual", "Pecahan Visual", "Analisis Pola Berulang"]
  },
  {
    id: "Explorer 2",
    name: "Explorer 2",
    track: "Explorer",
    description: "Pemecahan masalah multi-langkah sederhana, keliling dan luas bangun datar dasar.",
    competencies: ["Penalaran Spasial Luas/Keliling", "Operasi Multi-Langkah", "Pola Aritmatika Dasar"]
  },
  {
    id: "Explorer 3",
    name: "Explorer 3",
    track: "Explorer",
    description: "Operasi campuran kompleks, pecahan lanjutan, pengenalan sudut dan simetri.",
    competencies: ["Operasi Hitung Campuran", "Simetri & Sudut", "Pemodelan Fraksional"]
  },
  {
    id: "Explorer 4",
    name: "Explorer 4",
    track: "Explorer",
    description: "Analisis data dasar (mean/median/modus), kemungkinan cara menyusun objek (kombinatorika dasar).",
    competencies: ["Analisis Data Dasar", "Kombinatorika Intuitif", "Logika Pengambilan Keputusan"]
  },
  // Challenger
  {
    id: "Challenger 1",
    name: "Challenger 1",
    track: "Challenger",
    description: "Teori bilangan dasar (FPB, KPK, keterbagian), aljabar visual dengan kotak/simbol variabel.",
    competencies: ["Teori Bilangan Dasar", "Aljabar Visual", "Faktorisasi Prima"]
  },
  {
    id: "Challenger 2",
    name: "Challenger 2",
    track: "Challenger",
    description: "Rasio dan perbandingan, diagram Venn untuk klasifikasi himpunan logika.",
    competencies: ["Perbandingan Kuantitatif", "Himpunan Logika", "Pemecahan Masalah Kompleks"]
  },
  {
    id: "Challenger 3",
    name: "Challenger 3",
    track: "Challenger",
    description: "Persentase (diskon, untung/rugi), kecepatan rata-rata, jarak, dan waktu perjalanan.",
    competencies: ["Aplikasi Persentase", "Kecepatan-Jarak-Waktu", "Analisis Gerak Relatif"]
  },
  {
    id: "Challenger 4",
    name: "Challenger 4",
    track: "Challenger",
    description: "Pola bilangan bertingkat, geometri sudut garis sejajar, konsep peluang dasar.",
    competencies: ["Pola Bilangan Bertingkat", "Geometri Sudut Garis Sejajar", "Dasar-Dasar Peluang"]
  },
  // Mastery
  {
    id: "Mastery 1",
    name: "Mastery 1",
    track: "Mastery",
    description: "Aljabar lanjutan (SPLDV, eliminasi/substitusi), teorema Pythagoras, sudut lingkaran.",
    competencies: ["Aljabar SPLDV Cerita", "Teorema Pythagoras", "Geometri Sudut Lingkaran"]
  },
  {
    id: "Mastery 2",
    name: "Mastery 2",
    track: "Mastery",
    description: "Kombinatorika rumit (Pigeonhole Principle), logika penalaran matematika analitis tinggi.",
    competencies: ["Prinsip Sarang Burung Merpati", "Penalaran Analitis Tingkat Tinggi", "Permutasi & Kombinasi"]
  },
  {
    id: "Mastery 3",
    name: "Mastery 3",
    track: "Mastery",
    description: "Persamaan kuadrat, pemodelan fungsi, geometri ruang tiga dimensi (prisma, limas, tabung).",
    competencies: ["Persamaan Kuadrat & Fungsi", "Geometri Ruang 3D", "Pemodelan Matematika Kompleks"]
  },
  {
    id: "Mastery 4",
    name: "Mastery 4",
    track: "Mastery",
    description: "Teori bilangan kompetisi (aritmatika modular dasar, sisa bagi), soal eksplorasi olimpiade non-rutin.",
    competencies: ["Aritmatika Modulo Olimpiade", "Eksplorasi Non-Rutin", "Sifat Aljabar Olimpiade"]
  }
];

export const SUGGESTED_TOPICS: Record<string, string[]> = {
  "Discovery": [
    "Pola Warna & Gambar",
    "Penjumlahan Visual Buah",
    "Pola Bilangan Meloncat 2 & 5",
    "Logika Ukuran & Berat Intuitif",
    "Bentuk Geometri 2D & 3D Dasar",
    "Tabel Gambar Kelereng",
    "Teka-Teki Logika Satu Langkah"
  ],
  "Explorer": [
    "Perkalian Konseptual Kotak",
    "Pecahan Visual Pizza",
    "Keliling & Luas Persegi Panjang",
    "Operasi Campuran Toko Mainan",
    "Simetri Lipat & Putar",
    "Pecahan Desimal & Nilai Tempat",
    "Mean, Median & Modus Nilai Ujian",
    "Kombinatorika Menyusun Huruf"
  ],
  "Challenger": [
    "KPK dan FPB Lampu Berkedip",
    "Aljabar Kotak Misteri",
    "Perbandingan & Rasio Umur",
    "Diagram Venn Hobi Siswa",
    "Persentase Untung & Rugi",
    "Kecepatan & Waktu Berpapasan",
    "Pola Bilangan Bertingkat Dua",
    "Peluang Mengambil Kelereng"
  ],
  "Mastery": [
    "Sistem Persamaan Linear Dua Variabel",
    "Teorema Pythagoras Tangga Bersandar",
    "Kombinatorika Pigeonhole Principle",
    "Sudut & Busur Lingkaran",
    "Persamaan Kuadrat Laju Benda",
    "Volume & Luas Permukaan Prisma",
    "Aritmatika Modular & Sisa Hari",
    "Eksplorasi Matematika Olimpiade Non-Rutin"
  ]
};
