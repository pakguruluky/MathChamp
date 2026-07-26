import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parsing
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

// Helper prompt to get accurate grade mapping and CPA constraints
function getLevelGuidelines(levelName: string): string {
  const norm = levelName.toLowerCase();
  if (norm.includes("discovery 1") || norm.includes("discovery 2")) {
    return "Fokus: Fondasi Konsep & Logika Visual. Gunakan objek konkret yang sangat dekat dengan kehidupan sehari-hari (buah, kelereng, balon, kelinci, dll.). Soal menguji pengenalan angka, pola gambar/warna sederhana, penjumlahan/pengurangan visual intuitif, logika spasial sederhana, ukuran panjang/berat/waktu intuitif. Hindari angka besar (maksimal 20).";
  }
  if (norm.includes("discovery 3") || norm.includes("discovery 4")) {
    return "Fokus: Fondasi Konsep & Logika Visual. Gunakan pola bilangan meloncat sederhana, pengenalan bentuk geometri 2D/3D (segitiga, persegi, kubus), operasi hitung dasar (+ dan -) fakta angka, soal cerita logika sederhana 1-langkah, membaca grafik gambar dasar. Angka maksimal 100.";
  }
  if (norm.includes("explorer 1") || norm.includes("explorer 2")) {
    return "Fokus: Eksplorasi Strategi & Operasi Majemuk. Konsep perkalian dan pembagian dasar dengan konteks nyata (membagi kue ke beberapa piring, mengelompokkan pensil), pecahan dasar secara visual (setengah, sepertiga, seperempat), pemecahan masalah multi-langkah sederhana, pola bilangan aritmatika sederhana, keliling dan luas bentuk 2D sederhana.";
  }
  if (norm.includes("explorer 3") || norm.includes("explorer 4")) {
    return "Fokus: Eksplorasi Strategi & Operasi Majemuk. Operasi hitung campuran (+, -, x, :), pecahan lanjutan, desimal, analisis data sederhana (mean, median, modus dasar), logika kombinatorika dasar (menghitung jumlah kemungkinan cara menyusun objek sederhana), konsep sudut sederhana dan simetri lipat/putar.";
  }
  if (norm.includes("challenger 1") || norm.includes("challenger 2")) {
    return "Fokus: Berpikir Kritis & Pengenalan Soal Kompetisi. Teori bilangan dasar (FPB, KPK, sifat keterbagian), perbandingan dan rasio, diagram Venn untuk himpunan logika, aljabar dasar (menggunakan bentuk/simbol/kotak kosong sebagai variabel), serta luas bangun datar gabungan.";
  }
  if (norm.includes("challenger 3") || norm.includes("challenger 4")) {
    return "Fokus: Berpikir Kritis & Pengenalan Soal Kompetisi. Persentase dan aplikasinya (untung, rugi, diskon), konsep kecepatan-jarak-waktu (menyusul, berpapasan sederhana), pola bilangan bertingkat, geometri sudut pada garis sejajar, dan dasar-dasar peluang (melempar dadu, koin).";
  }
  if (norm.includes("mastery 1") || norm.includes("mastery 2")) {
    return "Fokus: Analisis Kompleks, Abstraksi & Olimpiade. Aljabar lanjutan (sistem persamaan linear dengan konteks cerita), geometri tingkat lanjut (Teorema Pythagoras, sudut dalam lingkaran, sifat-sifat poligon), kombinatorika rumit (Prinsip Sarang Burung Merpati / Pigeonhole Principle, permutasi/kombinasi dasar), dan penalaran analitis matematika kompleks.";
  }
  if (norm.includes("mastery 3") || norm.includes("mastery 4")) {
    return "Fokus: Analisis Kompleks, Abstraksi & Olimpiade. Persamaan kuadrat, fungsi matematika, geometri ruang intensif (volume, luas permukaan prisma/limas/tabung gabungan), teori bilangan tingkat olimpiade (aritmatika modulo dasar, sisa pembagian), soal eksplorasi non-rutin tingkat tinggi, dan pemodelan matematika dari masalah nyata.";
  }
  return "Sesuaikan tingkat kesulitan, kompleksitas, dan konsep abstrak sesuai dengan jenjang level yang diminta secara logis.";
}

// REST API for math generating
app.post(["/api/generate", "/generate"], async (req, res) => {
  try {
    const { level, topic, count, customPrompt } = req.body || {};

    if (!level || !topic) {
      return res.status(400).json({ error: "Level dan Topik wajib diisi." });
    }

    const questionCount = Math.min(Math.max(Number(count) || 1, 1), 10);
    const guidelines = getLevelGuidelines(level);

    const systemInstruction = `Anda adalah "GenZi Academy TKA Math Problem Generator Engine". Tugas utama Anda adalah menghasilkan lembar kerja matematika berdasarkan Kurikulum Nasional (SD, SMP, SMA Kelas 1 s.d. 12) yang bergradasi sistematis dan menguji Tes Kemampuan Akademik (TKA).

METODOLOGI BELAJAR & GRADASI SISTEMATIS:
1. Gradasi Sistematis: Soal harus dirancang dari tingkat kemudahan bertahap (step-by-step) sehingga siswa merasakan progres yang mulus (easy-to-hard).
2. Konseptual & TKA (HOTS): Hindari soal ingatan hafalan belaka. Fokuskan pada pemecahan masalah (Problem Solving), analisis matematika logis, dan penalaran tingkat tinggi (High-Order Thinking Skills).
3. Pendekatan CPA & Visual: Berikan deskripsi skenario visual atau panduan representasi piktorial konkret yang sangat jelas di atribut "visualScenario" untuk memandu visualisasi.

Berikut adalah Panduan Khusus untuk Level yang diminta (${level}):
${guidelines}

TOPIK/MATERI: ${topic}
JUMLAH SOAL: ${questionCount} soal.
CATATAN TAMBAHAN DARI GURU (Bila ada, wajib patuhi instruksi ini): ${customPrompt || "Tidak ada catatan tambahan."}

Format penulisan rumus matematika WAJIB menggunakan format LaTeX seperti $A + B = 15$ atau $\\frac{1}{2}$ agar rapi saat dirender di klien.
Bahasa yang digunakan harus bahasa Indonesia yang bersahabat, edukatif, dan inspiratif. Gunakan nama karakter lokal yang asyik seperti Ali, Ben, Cika, Dafa, Lulu, Kiko, dll.

Berikan output dalam struktur JSON yang ditentukan secara tepat.`;

    const userPrompt = `Generate a TKA Graded Math Worksheet for Level: "${level}", Topic: "${topic}", containing exactly ${questionCount} problems. Ensure the problems follow the progressive step-by-step gradations.`;

    let response: any = null;
    let attempts = 0;
    const maxAttempts = 3;
    let lastError: any = null;
    let selectedModel = "gemini-3.5-flash";

    while (attempts < maxAttempts) {
      try {
        response = await ai.models.generateContent({
          model: selectedModel,
          contents: userPrompt,
          config: {
            systemInstruction,
            temperature: 0.8,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              required: ["level", "topic", "competency", "instructions", "problems"],
              properties: {
                level: { type: Type.STRING, description: "Level name, e.g. Kelas 3 SD (Level C)" },
                topic: { type: Type.STRING, description: "Topic name, e.g. Perkalian & Pembagian dasar" },
                competency: { type: Type.STRING, description: "Fokus kompetensi berpikir kritis yang diuji, misal: Perkalian bersusun & pembagian bersisa" },
                instructions: { type: Type.STRING, description: "Instruksi pengerjaan lembar kerja bagi siswa" },
                problems: {
                  type: Type.ARRAY,
                  description: "Daftar soal matematika TKA Bergradasi",
                  items: {
                    type: Type.OBJECT,
                    required: ["id", "question", "visualScenario", "solutionAnalysis", "solutionStrategy", "finalAnswer"],
                    properties: {
                      id: { type: Type.STRING, description: "ID soal, mulai dari '1'" },
                      question: { type: Type.STRING, description: "Teks pertanyaan matematika lengkap dengan konteks cerita menarik, dan format LaTeX untuk rumus" },
                      visualScenario: { type: Type.STRING, description: "Deskripsi skenario visual, ilustrasi konkret, atau diagram piktorial untuk memandu pemahaman murid." },
                      solutionAnalysis: { type: Type.STRING, description: "Analisis masalah dalam bahasa Indonesia yang membedah soal cerita/heuristik tersebut" },
                      solutionStrategy: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: "Langkah demi langkah detail penyelesaian matematika hingga menemukan jawaban akhir secara bergradasi"
                      },
                      finalAnswer: { type: Type.STRING, description: "Jawaban Akhir yang singkat, padat, dan jelas" }
                    }
                  }
                }
              }
            }
          }
        });

        if (response && response.text) {
          break;
        }
      } catch (err: any) {
        lastError = err;
        attempts++;
        console.warn(`Attempt ${attempts} failed with model ${selectedModel}:`, err.message || err);

        if (selectedModel === "gemini-3.5-flash") {
          selectedModel = "gemini-3.1-flash-lite";
          console.log(`Switching to fallback model: ${selectedModel}`);
        }

        if (attempts < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 1500));
        }
      }
    }

    if (!response) {
      throw lastError || new Error("Gagal membuat konten setelah beberapa percobaan.");
    }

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

// Setup Vite Dev Server / Static Assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ruangguru Math Champs Generator Server running on http://localhost:${PORT}`);
  });
}

startServer();
