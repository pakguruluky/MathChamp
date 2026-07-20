import express from "express";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Helper prompt to get accurate grade mapping and CPA constraints for Singapore Math
function getLevelGuidelines(levelName: string): string {
  const norm = levelName.toLowerCase();
  
  if (norm.includes("primary 1")) {
    return "Fokus (Primary 1): Fondasi dasar CPA (Concrete-Pictorial-Abstract). Gunakan objek konkret sehari-hari (kelereng, buah, balon, kelinci). Operasi hitung penjumlahan & pengurangan dasar di bawah 100 (utamakan di bawah 20 untuk latihan mental awal). Buat deskripsi gambar/konteks piktorial yang kaya di atribut 'visualScenario'.";
  }
  if (norm.includes("primary 2")) {
    return "Fokus (Primary 2): Pengenalan awal Model Batang (Part-Whole Bar Model) dan Model Perbandingan (Comparison Bar Model). Konsep perkalian & pembagian perkalian 2, 3, 4, 5, dan 10. Pecahan dasar secara visual. Soal cerita 2-langkah dengan visualisasi batang sederhana.";
  }
  if (norm.includes("primary 3")) {
    return "Fokus (Primary 3): Model Batang multi-langkah (Multi-step Bar Modeling). Perkalian & pembagian angka 6, 7, 8, dan 9. Analisis durasi waktu, panjang, massa, dan volume cairan. Pengenalan sudut siku-siku, luas dan keliling persegi panjang.";
  }
  if (norm.includes("primary 4")) {
    return "Fokus (Primary 4): Faktor & Kelipatan (KPK & FPB), bilangan bulat hingga 100.000, pecahan campuran, desimal, simetri, dan teselasi. Utamakan penggunaan metode Heuristik dasar seperti menggambar diagram (Model Batang Perbandingan kompleks) atau Working Backwards.";
  }
  if (norm.includes("primary 5")) {
    return "Fokus (Primary 5): Penggunaan Rasio (Ratio) 2 & 3 kuantitas, Persentase (diskon, pajak, bunga), Rata-rata (Average), perkalian & pembagian pecahan kompleks, serta luas segitiga dan volume kubus/balok.";
  }
  if (norm.includes("primary 6")) {
    return "Fokus (Primary 6): Konseptualisasi Aljabar dasar (menyederhanakan aljabar, mensubstitusi variabel), kecepatan (speed, average speed, berpapasan, menyusul), lingkaran (luas & keliling), sudut dalam trapezium/belah ketupat, serta interpretasi diagram lingkaran (Pie Charts).";
  }
  if (norm.includes("heuristics") || norm.includes("olympiad")) {
    return "Fokus (Heuristics & Olympiad): Strategi pemecahan masalah non-rutin tingkat tinggi. Terapkan metode heuristik tingkat tinggi seperti: Supposition Method (Pengandaian/Asumsi), Constant Difference/Selisih Tetap (Model Sebelum-Sesudah), Excess & Shortage (Kelebihan & Kekurangan), Pigeonhole Principle, atau Aritmatika Modulo Siklus.";
  }
  
  return "Terapkan prinsip kurikulum Matematika Singapura dengan fokus kuat pada pemecahan masalah (Problem Solving), CPA (Concrete-Pictorial-Abstract), dan Model Batang (Bar Modeling).";
}

// REST API for math generating
app.post("/api/generate", async (req, res) => {
  try {
    const { level, topic, count, customPrompt } = req.body;

    if (!level || !topic) {
      return res.status(400).json({ error: "Level dan Topik wajib diisi." });
    }

    const questionCount = Math.min(Math.max(Number(count) || 1, 1), 10);
    const guidelines = getLevelGuidelines(level);

    const systemInstruction = `Anda adalah "Ruangguru Singapore Math Champs Problem Generator Engine". Tugas utama Anda adalah menghasilkan lembar kerja matematika berdasarkan Kurikulum Matematika Singapura (Singapore Math Curriculum) yang menekankan pemahaman konsep yang mendalam dan penalaran tinggi.

METODOLOGI BELAJAR SINGAPORE MATH:
1. Pendekatan CPA (Concrete-Pictorial-Abstract): Soal harus memicu visualisasi konkret dan piktorial sebelum rumus abstrak. Berikan instruksi diagram visualisasi model batang (Bar Modeling) yang sangat jelas di atribut "visualScenario" sehingga guru dapat dengan mudah menggambarkannya di papan tulis.
2. Model Batang (Bar Modeling): Sangat ditekankan! Rancang soal cerita (Word Problems) yang melatih anak memecahkan masalah menggunakan Model Batang Part-Whole (Bagian-Keseluruhan) atau Comparison (Perbandingan).
3. Strategi Heuristik: Integrasikan metode-metode seperti Model Sebelum-Sesudah (Before-After Model), Selisih Konstan (Constant Difference), Asumsi/Pengandaian (Supposition), Kerja Mundur (Working Backwards), dan Pola Siklus jika sesuai materi.
4. Karakteristik Soal: Utamakan soal cerita konseptual, eksploratif, teka-teki logika yang melatih pemahaman kritis. Hindari soal perhitungan monoton tanpa cerita/konteks nyata.

Berikut adalah Panduan Khusus untuk Level yang diminta (${level}):
${guidelines}

TOPIK/MATERI: ${topic}
JUMLAH SOAL: ${questionCount} soal.
CATATAN TAMBAHAN DARI GURU (Bila ada, wajib patuhi instruksi ini): ${customPrompt || "Tidak ada catatan tambahan."}

Format penulisan rumus matematika WAJIB menggunakan format LaTeX seperti $A + B = 15$ atau $\\frac{1}{2}$ agar rapi saat dirender di klien.
Bahasa yang digunakan harus bahasa Indonesia yang ramah anak, edukatif, dan inspiratif. Gunakan nama karakter lokal yang asyik seperti Ali, Ben, Cika, Dafa, Lulu, Kiko si katak, dll.

Berikan output dalam struktur JSON yang ditentukan secara tepat.`;

    const userPrompt = `Generate a Singapore Math Worksheet for Level: "${level}", Topic: "${topic}", containing exactly ${questionCount} problems. Make sure the problems strictly follow the Singapore Math CPA, Bar Modeling, and heuristic constraints.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["level", "topic", "competency", "instructions", "problems"],
          properties: {
            level: { type: Type.STRING, description: "Level name, e.g. Primary 3 (Foundation)" },
            topic: { type: Type.STRING, description: "Topic name, e.g. Model Drawing: Part-Whole Model" },
            competency: { type: Type.STRING, description: "Fokus kompetensi berpikir kritis Singapura yang diuji, misal: Multi-step Bar Modeling & Logika Fraksional" },
            instructions: { type: Type.STRING, description: "Instruksi pengerjaan lembar kerja bagi siswa" },
            problems: {
              type: Type.ARRAY,
              description: "Daftar soal matematika Singapura",
              items: {
                type: Type.OBJECT,
                required: ["id", "question", "visualScenario", "solutionAnalysis", "solutionStrategy", "finalAnswer"],
                properties: {
                  id: { type: Type.STRING, description: "ID soal, mulai dari '1'" },
                  question: { type: Type.STRING, description: "Teks pertanyaan matematika lengkap dengan konteks cerita menarik khas Singapore Math, dan format LaTeX untuk rumus" },
                  visualScenario: { type: Type.STRING, description: "Deskripsi diagram model batang (Bar Model) atau skenario visual konkret (CPA) yang mendalam untuk memandu siswa menggambar model." },
                  solutionAnalysis: { type: Type.STRING, description: "Analisis masalah dalam bahasa Indonesia yang membedah soal cerita/heuristik tersebut" },
                  solutionStrategy: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Langkah demi langkah detail penyelesaian matematika (misal mendefinisikan unit/bagian) hingga menemukan jawaban"
                  },
                  finalAnswer: { type: Type.STRING, description: "Jawaban Akhir yang singkat, padat, dan jelas" }
                }
              }
            }
          }
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from Gemini API");
    }

    const worksheet = JSON.parse(resultText.trim());
    res.json(worksheet);

  } catch (error: any) {
    console.error("Error generating worksheet:", error);
    res.status(500).json({
      error: "Gagal membuat soal. Pastikan koneksi aman dan API key aktif.",
      details: error.message
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
