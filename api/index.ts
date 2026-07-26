import express from "express";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// Enable CORS middleware for Vercel deployment
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

// Helper prompt to get accurate grade mapping and CPA constraints for Graded TKA
function getLevelGuidelines(levelName: string): string {
  const norm = levelName.toLowerCase();
  
  if (norm.includes("kelas 1 sd") || norm.includes("kelas 2 sd")) {
    return "Fokus: Tingkat Dasar (SD Kelas 1-2 / Level A-B). Latih kemampuan berhitung aritmatika dasar penjumlahan dan pengurangan bergradasi (mulai dari penambahan +1, +2, +3 secara beruntun sampai penjumlahan bersusun). Soal cerita kontekstual sederhana.";
  }
  if (norm.includes("kelas 3 sd") || norm.includes("kelas 4 sd")) {
    return "Fokus: Tingkat Menengah (SD Kelas 3-4 / Level C-D). Latih perkalian bersusun, pembagian dengan sisa, pengenalan pecahan biasa/campuran, desimal dasar, dan FPB/KPK sederhana. Gunakan metode piktorial dan model langkah-demi-langkah sistematis.";
  }
  if (norm.includes("kelas 5 sd") || norm.includes("kelas 6 sd")) {
    return "Fokus: Tingkat Lanjut (SD Kelas 5-6 / Level E-F). Operasi pecahan kompleks, persentase, perbandingan rasio, bilangan negatif, aljabar satu variabel, rata-rata, jarak, dan kecepatan.";
  }
  if (norm.includes("smp")) {
    return "Fokus: Sekolah Menengah Pertama (SMP Kelas 7-9 / Level G-I). Aljabar dasar, penyederhanaan ekspresi, Persamaan Linear Satu Variabel (PLSV), Sistem Persamaan Linear Dua Variabel (SPLDV), relasi fungsi, teorema Pythagoras, serta persamaan/fungsi kuadrat.";
  }
  if (norm.includes("sma")) {
    return "Fokus: Sekolah Menengah Atas (SMA Kelas 10-12 / Level J-L). Eksponen, logaritma, persamaan nilai mutlak, trigonometri, barisan dan deret, limit fungsi aljabar, turunan (diferensial), integral aljabar, dan geometri dimensi tiga (3D).";
  }
  if (norm.includes("utbk") || norm.includes("heuristics") || norm.includes("kumon")) {
    return "Fokus: TKA UTBK & Heuristics Tingkat Tinggi. Soal penalaran kuantitatif UTBK, analisis kecukupan data (data sufficiency), limit trigonometri, kalkulus lanjutan (integrasi parsial, persamaan diferensial dasar), induksi matematika, dan pembuktian logika.";
  }
  
  return "Terapkan prinsip gradasi bertahap secara sistematis (dari mudah ke menantang secara berurutan) dan format Tes Kemampuan Akademik (TKA) yang menuntut pemahaman konseptual mendalam.";
}

// REST API for math generating
app.post(["/api/generate", "/generate", "/"], async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY belum dikonfigurasi di lingkungan server (Environment Variable).",
        details: "Atur GEMINI_API_KEY di dashboard Vercel / Settings."
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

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

        // If generation succeeded, break out of the loop
        if (response && response.text) {
          break;
        }
      } catch (err: any) {
        lastError = err;
        attempts++;
        console.warn(`Attempt ${attempts} failed with model ${selectedModel}:`, err.message || err);

        // Fallback to gemini-3.1-flash-lite if gemini-3.5-flash experiences 503 or other capacity issues
        if (selectedModel === "gemini-3.5-flash") {
          selectedModel = "gemini-3.1-flash-lite";
          console.log(`Switching to fallback model: ${selectedModel}`);
        }

        if (attempts < maxAttempts) {
          // Delay before retrying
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

app.get(["/api/health", "/health"], (req, res) => {
  res.json({ status: "ok" });
});

export default app;
