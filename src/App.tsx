import { useState, useEffect } from "react";
import { Worksheet, CHAMPS_LEVELS, SUGGESTED_TOPICS, MathProblem } from "./types";
import WorksheetHeader from "./components/WorksheetHeader";
import ProblemCard from "./components/ProblemCard";
import HistorySidebar from "./components/HistorySidebar";
import MathRenderer from "./components/MathRenderer";
import { 
  Sparkles, 
  BookOpen, 
  Sliders, 
  Printer, 
  Copy, 
  RotateCw, 
  HelpCircle, 
  User, 
  Layers, 
  Plus, 
  Info,
  CheckCircle,
  Clock,
  Heart,
  ExternalLink,
  ChevronRight,
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Beautiful default worksheet to show on first load (no empty screen) - Singapore Math Style
const DEFAULT_WORKSHEET: Worksheet = {
  id: "default-1",
  timestamp: Date.now(),
  level: "Primary 3 (Foundation)",
  topic: "Model Drawing: Part-Whole Model",
  competency: "Part-Whole & Comparison Bar Modeling",
  instructions: "Selesaikan tantangan matematika dengan menggunakan metode Model Bar (Singapore Math Bar Modeling) atau strategi Heuristik penalaran tingkat tinggi!",
  problems: [
    {
      id: "1",
      question: "Ali dan Ben memiliki total $120$ kelereng. Jika Ali memiliki kelereng $3$ kali lebih banyak daripada Ben, berapakah banyak kelereng yang harus Ali berikan kepada Ben agar mereka berdua memiliki jumlah kelereng yang sama banyak?",
      visualScenario: "Terdapat model batang (bar model) di mana batang milik Ali terdiri dari 3 bagian/blok sama panjang, sedangkan milik Ben terdiri dari 1 bagian/blok sama panjang. Total panjang kedua batang adalah 120.",
      solutionAnalysis: "Kita mencari nilai satu satuan (unit) menggunakan pendekatan model batang bagian-keseluruhan.",
      solutionStrategy: [
        "Ali memiliki 3 bagian (unit), Ben memiliki 1 bagian (unit).",
        "Total bagian = $3 + 1 = 4$ unit.",
        "4 unit = $120$ kelereng.",
        "1 unit = $120 \\div 4 = 30$ kelereng.",
        "Ali memiliki $3 \\times 30 = 90$ kelereng, sedangkan Ben memiliki $1 \\times 30 = 30$ kelereng.",
        "Agar jumlah kelereng sama banyak, masing-masing harus memiliki $120 \\div 2 = 60$ kelereng.",
        "Ali harus memberikan: $90 - 60 = 30$ kelereng kepada Ben."
      ],
      finalAnswer: "30"
    },
    {
      id: "2",
      question: "Cika membeli sebuah boneka dan sebuah buku cerita dengan total harga $Rp 80.000$. Harga boneka tersebut adalah $Rp 24.000$ lebih mahal daripada harga buku cerita. Berapakah harga buku cerita yang dibeli Cika?",
      visualScenario: "Terdapat dua model batang komparatif. Batang boneka digambar lebih panjang dari buku cerita, dengan tanda kurung berlabel Rp 24.000 untuk menggambarkan selisihnya. Total gabungan kedua batang adalah Rp 80.000.",
      solutionAnalysis: "Menggunakan metode perbandingan model batang untuk mengeliminasi selisih agar tersisa bagian yang sama panjang.",
      solutionStrategy: [
        "Boneka = Buku Cerita + Rp 24.000",
        "Total = Boneka + Buku Cerita = 2 unit Buku Cerita + Rp 24.000 = Rp 80.000",
        "2 unit Buku Cerita = $Rp 80.000 - Rp 24.000 = Rp 56.000$",
        "1 unit Buku Cerita = $Rp 56.000 \\div 2 = Rp 28.000$",
        "Jadi, harga buku cerita adalah Rp 28.000."
      ],
      finalAnswer: "Rp 28.000"
    }
  ]
};

const LOADING_TIPS = [
  "Sedang merumuskan soal penalaran tinggi (Singapore Math)...",
  "Membuat model visualisasi Concrete-Pictorial-Abstract (CPA)...",
  "Merancang diagram model batang (Bar Modeling) yang presisi...",
  "Menyusun strategi Heuristik & cara berpikir kritis...",
  "Mempersiapkan lembar kunci jawaban & analisa masalah...",
  "Memoles soal cerita ramah anak berstandar kurikulum Singapura..."
];

export default function App() {
  const [history, setHistory] = useState<Worksheet[]>([]);
  const [activeWorksheet, setActiveWorksheet] = useState<Worksheet>(DEFAULT_WORKSHEET);
  const [loading, setLoading] = useState(false);
  const [loadingTipIdx, setLoadingTipIdx] = useState(0);

  // Parameter State - Singapore Math
  const [selectedTrack, setSelectedTrack] = useState<"Primary 1-2" | "Primary 3-4" | "Primary 5-6" | "Heuristics">("Primary 3-4");
  const [selectedLevel, setSelectedLevel] = useState("Primary 3 (Foundation)");
  const [selectedTopic, setSelectedTopic] = useState("Model Drawing: 2-step Comparison & Part-Whole");
  const [isCustomTopic, setIsCustomTopic] = useState(false);
  const [customTopicText, setCustomTopicText] = useState("");
  const [questionCount, setQuestionCount] = useState(3);
  const [customPrompt, setCustomPrompt] = useState("");

  // Interface Modes
  const [tabMode, setTabMode] = useState<"interactive" | "print" | "insights">("interactive");
  const [copied, setCopied] = useState(false);
  const [showPrintGuide, setShowPrintGuide] = useState(false);

  // Load history from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("math_champs_worksheets");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Worksheet[];
        setHistory(parsed);
        if (parsed.length > 0) {
          setActiveWorksheet(parsed[0]);
        }
      } catch (e) {
        console.error("Gagal membaca riwayat localStorage:", e);
      }
    }
  }, []);

  // Update levels options when Track changes
  useEffect(() => {
    const trackLevels = CHAMPS_LEVELS.filter((l) => l.track === selectedTrack);
    if (trackLevels.length > 0) {
      setSelectedLevel(trackLevels[0].id);
      
      const topics = SUGGESTED_TOPICS[selectedTrack];
      if (topics && topics.length > 0) {
        setSelectedTopic(topics[0]);
        setIsCustomTopic(false);
      }
    }
  }, [selectedTrack]);

  // Rotate loading tips during generation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingTipIdx((prev) => (prev + 1) % LOADING_TIPS.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Main generator trigger
  const handleGenerate = async () => {
    setLoading(true);
    setLoadingTipIdx(0);
    
    const finalTopic = isCustomTopic ? customTopicText : selectedTopic;

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level: selectedLevel,
          topic: finalTopic || "Pola Bilangan",
          count: questionCount,
          customPrompt
        })
      });

      if (!response.ok) {
        throw new Error("Respon server bermasalah");
      }

      const data = await response.json();
      
      // Inject unique id & timestamp
      const newWorksheet: Worksheet = {
        ...data,
        id: `ws-${Date.now()}`,
        timestamp: Date.now()
      };

      // Save to state & localStorage
      const updatedHistory = [newWorksheet, ...history];
      setHistory(updatedHistory);
      localStorage.setItem("math_champs_worksheets", JSON.stringify(updatedHistory));
      
      setActiveWorksheet(newWorksheet);
      setTabMode("interactive");

    } catch (error) {
      console.error("Gagal membuat soal:", error);
      alert("Oops! Terjadi gangguan komunikasi saat membuat soal. Silakan coba sesaat lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectWorksheet = (id: string) => {
    const found = history.find((w) => w.id === id);
    if (found) {
      setActiveWorksheet(found);
    } else if (id === "default-1") {
      setActiveWorksheet(DEFAULT_WORKSHEET);
    }
  };

  const handleDeleteWorksheet = (id: string) => {
    const updated = history.filter((w) => w.id !== id);
    setHistory(updated);
    localStorage.setItem("math_champs_worksheets", JSON.stringify(updated));

    if (activeWorksheet.id === id) {
      if (updated.length > 0) {
        setActiveWorksheet(updated[0]);
      } else {
        setActiveWorksheet(DEFAULT_WORKSHEET);
      }
    }
  };

  const handleClearAllHistory = () => {
    if (confirm("Apakah Anda yakin ingin menghapus seluruh riwayat lembar kerja?")) {
      setHistory([]);
      localStorage.removeItem("math_champs_worksheets");
      setActiveWorksheet(DEFAULT_WORKSHEET);
    }
  };

  // Handles updating problems (e.g. edits by teacher)
  const handleUpdateProblem = (updatedProb: MathProblem) => {
    const updatedProblems = activeWorksheet.problems.map((p) =>
      p.id === updatedProb.id ? updatedProb : p
    );

    const updatedWorksheet = {
      ...activeWorksheet,
      problems: updatedProblems
    };

    setActiveWorksheet(updatedWorksheet);

    // Sync back with history in localStorage
    const updatedHistory = history.map((h) =>
      h.id === activeWorksheet.id ? updatedWorksheet : h
    );
    setHistory(updatedHistory);
    localStorage.setItem("math_champs_worksheets", JSON.stringify(updatedHistory));
  };

  // Copy worksheet to clipboard in Markdown format
  const handleCopyMarkdown = () => {
    let text = `### 🏆 MATH CHAMPS WORKSHEET\n`;
    text += `**Level:** ${activeWorksheet.level}\n`;
    text += `**Topik:** ${activeWorksheet.topic}\n`;
    text += `**Fokus Kompetensi:** ${activeWorksheet.competency}\n\n`;
    text += `**Instruksi:** ${activeWorksheet.instructions}\n\n`;

    activeWorksheet.problems.forEach((p, idx) => {
      text += `${idx + 1}. ${p.question}\n`;
      text += `   *Ilustrasi CPA:* ${p.visualScenario}\n\n`;
    });

    text += `\n### 💡 CHAMPS INSIGHT & KUNCI JAWABAN\n\n`;
    activeWorksheet.problems.forEach((p, idx) => {
      text += `**Solusi No. ${idx + 1}**\n`;
      text += `*   **Analisis Masalah:** ${p.solutionAnalysis}\n`;
      text += `*   **Strategi Penyelesaian:**\n`;
      p.solutionStrategy.forEach((step) => {
        text += `    - ${step}\n`;
      });
      text += `*   **Jawaban Akhir:** ${p.finalAnswer}\n\n`;
    });

    text += `@Copyright by. Pak GuruAI`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Print worksheet
  const handlePrint = () => {
    window.print();
  };

  const activeLevelDetails = CHAMPS_LEVELS.find((l) => l.id === selectedLevel);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans print:bg-white print:p-0">
      {/* Decorative Top Accent */}
      <div className="h-2 bg-gradient-to-r from-blue-600 via-amber-400 to-emerald-500 w-full print:hidden" />

      {/* Main Header */}
      <header className="h-20 bg-blue-600 flex items-center justify-between px-4 sm:px-8 text-white shadow-md relative overflow-hidden print:hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full -mr-20 -mt-20 opacity-20 pointer-events-none"></div>
        <div className="flex items-center gap-4 z-10">
          <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-blue-900 shadow-sm">
            MC
          </div>
          <div>
            <h1 className="text-base sm:text-xl font-extrabold tracking-tight uppercase italic leading-none">Math Champs Problem Engine</h1>
            <p className="text-[10px] sm:text-xs text-blue-100 font-medium opacity-80 mt-0.5">Ruangguru High-Order Thinking System</p>
          </div>
        </div>
        <div className="flex gap-4 sm:gap-6 z-10">
          <div className="bg-blue-700/50 px-3 py-1.5 sm:px-4 sm:py-2 rounded border border-blue-400/30 text-[10px] sm:text-xs hidden md:block">
            <span className="block uppercase opacity-60 font-bold mb-0.5 text-[9px] tracking-wider">Session ID</span>
            <span className="font-mono">#RG-MC-2026-001</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-yellow-400 flex items-center justify-center overflow-hidden bg-slate-200 shadow-sm shrink-0">
              <span className="text-blue-900 font-black text-xs sm:text-sm">AI</span>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Main Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 print:p-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: Parameters Control Board (Print hidden) */}
          <section className="lg:col-span-4 space-y-6 print:hidden">
            
            {/* 1. Track & Level Selector */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <Sliders className="w-5 h-5 text-blue-600" />
                <h3 className="font-extrabold text-slate-900 text-base">Atur Parameter Soal</h3>
              </div>

              {/* Tracks Tabs */}
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Pilih Jalur Belajar</label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
                  {(["Primary 1-2", "Primary 3-4", "Primary 5-6", "Heuristics"] as const).map((track) => (
                    <button
                      key={track}
                      onClick={() => setSelectedTrack(track)}
                      className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        selectedTrack === track
                          ? "bg-white text-blue-600 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {track}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-Levels Select */}
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Pilih Sub-Level</label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all cursor-pointer"
                >
                  {CHAMPS_LEVELS.filter((l) => l.track === selectedTrack).map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>

                {/* Sub-Level Competency Information */}
                {activeLevelDetails && (
                  <div className="mt-2.5 p-3 bg-blue-50/40 rounded-xl border border-blue-100/50 text-xs text-slate-600 leading-relaxed">
                    <span className="font-bold text-blue-800 block mb-0.5">Kompetensi Inti:</span>
                    <p className="font-medium text-slate-600 mb-2">{activeLevelDetails.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {activeLevelDetails.competencies.map((comp, idx) => (
                        <span key={idx} className="bg-white border border-blue-200/60 px-2 py-0.5 rounded text-[10px] text-blue-700 font-bold">
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Topic Select & Custom Text Toggle */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Topik Matematika</label>
                  <button
                    onClick={() => setIsCustomTopic(!isCustomTopic)}
                    className="text-xs text-blue-600 hover:underline font-bold cursor-pointer"
                  >
                    {isCustomTopic ? "Pilih Template" : "Ketik Kustom"}
                  </button>
                </div>

                {isCustomTopic ? (
                  <input
                    type="text"
                    placeholder="Contoh: FPB Dua Bilangan, Luas Segitiga..."
                    value={customTopicText}
                    onChange={(e) => setCustomTopicText(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium text-sm text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
                  />
                ) : (
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all cursor-pointer"
                  >
                    {SUGGESTED_TOPICS[selectedTrack]?.map((topic, i) => (
                      <option key={i} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Question Count Slider */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Jumlah Soal</label>
                  <span className="text-sm font-black bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full border border-blue-100">
                    {questionCount} Soal
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold mt-1">
                  <span>1 Soal</span>
                  <span>5 Soal</span>
                  <span>10 Soal</span>
                </div>
              </div>

              {/* Custom Prompts / Extra Guidelines */}
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">
                  Catatan Tambahan Guru <span className="text-[10px] text-slate-400 font-medium font-sans italic">(Opsional)</span>
                </label>
                <textarea
                  placeholder="Misal: 'Gunakan nama buah lokal', 'fokuskan pada penyederhanaan langkah', 'tambahkan unsur cerita Kiko si katak'..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium text-xs text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
                  rows={2}
                />
              </div>

              {/* Generate Trigger Button */}
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-blue-100 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin" /> Merakit Soal HOTS...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" /> Buat Lembar Kerja Baru
                  </>
                )}
              </button>
            </div>

            {/* Geometric Balance Configuration Panel */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 space-y-6">
              <div>
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Current Configuration</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r">
                    <p className="text-[10px] text-blue-600 font-bold uppercase">Level</p>
                    <p className="text-sm font-bold text-slate-800">{activeWorksheet.level}</p>
                  </div>
                  <div className="p-3 bg-emerald-50 border-l-4 border-emerald-500 rounded-r">
                    <p className="text-[10px] text-emerald-600 font-bold uppercase">Topic</p>
                    <p className="text-sm font-bold text-slate-800">{activeWorksheet.topic}</p>
                  </div>
                  <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded-r">
                    <p className="text-[10px] text-amber-600 font-bold uppercase">Focus</p>
                    <p className="text-xs font-semibold text-slate-800">{activeWorksheet.competency || "HOTS Logic Context"}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-900 rounded-xl text-white">
                <p className="text-xs opacity-70 mb-2">Generation Stats:</p>
                <div className="flex justify-between text-[10px] mb-1">
                  <span>Complexity Index</span>
                  <span className="text-yellow-400 font-bold">78%</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-yellow-400 h-full w-[78%]"></div>
                </div>
              </div>
            </div>

            {/* History List Component */}
            <div className="h-72">
              <HistorySidebar
                history={history}
                activeId={activeWorksheet.id}
                onSelect={handleSelectWorksheet}
                onDelete={handleDeleteWorksheet}
                onClearAll={handleClearAllHistory}
              />
            </div>
          </section>

          {/* RIGHT SIDE: Worksheet Layout Display */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* Tabs & Utilities bar (Hidden on Print) */}
            <div className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 print:hidden">
              <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl shrink-0">
                <button
                  onClick={() => setTabMode("interactive")}
                  className={`px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                    tabMode === "interactive"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  🎮 Mode Siswa
                </button>
                <button
                  onClick={() => setTabMode("print")}
                  className={`px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                    tabMode === "print"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  📝 Lembar Cetak
                </button>
                <button
                  onClick={() => setTabMode("insights")}
                  className={`px-4 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                    tabMode === "insights"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  💡 Kunci & Insight
                </button>
              </div>

              {/* Utility Tools */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyMarkdown}
                  className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-extrabold text-xs transition-colors cursor-pointer"
                  title="Salin isi lembar kerja sebagai Teks/Markdown"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? "Tersalin!" : "Copy Teks"}
                </button>

                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-950 text-white rounded-xl font-extrabold text-xs transition-all cursor-pointer shadow-sm"
                  title="Cetak langsung atau simpan ke PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Cetak / PDF
                </button>
              </div>
            </div>

            {/* AI Generator Loading Screen overlay */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-slate-200 rounded-3xl shadow-md p-12 text-center min-h-[500px] flex flex-col justify-center items-center relative overflow-hidden"
                >
                  {/* Glowing background bubble */}
                  <div className="absolute w-56 h-56 bg-blue-100 rounded-full blur-3xl opacity-50 -top-10 -left-10" />
                  <div className="absolute w-56 h-56 bg-amber-100 rounded-full blur-3xl opacity-40 -bottom-10 -right-10" />

                  <div className="relative flex flex-col items-center">
                    {/* Animated geometric loaders */}
                    <div className="relative w-20 h-20 mb-8 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                        className="absolute w-16 h-16 border-4 border-dashed border-blue-600 rounded-full"
                      />
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                        className="absolute w-10 h-10 border-4 border-dotted border-amber-500 rounded-full"
                      />
                      <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
                    </div>

                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Merakit Matematika Champs...</h3>
                    
                    {/* Tips rotator animation */}
                    <div className="h-10 mt-4 max-w-md">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={loadingTipIdx}
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -10, opacity: 0 }}
                          className="text-sm font-semibold text-blue-600/90 italic"
                        >
                          "{LOADING_TIPS[loadingTipIdx]}"
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    <p className="text-xs text-slate-400 mt-12 leading-relaxed">
                      Layanan didukung secara langsung oleh Google Gemini AI.<br />
                      Mencari variasi logika terbaik sesuai tingkat kompetensi siswa.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 md:p-8 space-y-6 print:border-none print:shadow-none print:p-0"
                  id="worksheet-paper"
                >
                  {/* Worksheet Header info block */}
                  <WorksheetHeader worksheet={activeWorksheet} />

                  {/* Worksheet Questions listing */}
                  <div className="space-y-6">
                    {activeWorksheet.problems && activeWorksheet.problems.map((problem, idx) => (
                      <ProblemCard
                        key={problem.id}
                        problem={problem}
                        index={idx + 1}
                        interactiveMode={tabMode === "interactive"}
                        onUpdate={handleUpdateProblem}
                      />
                    ))}
                  </div>

                  {/* Answer keys explicitly printed at the bottom if in 'insights' or 'print' mode */}
                  {tabMode !== "interactive" && (
                    <div className="mt-12 pt-8 border-t-2 border-dashed border-slate-300 space-y-6">
                      <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-1.5">
                        <CheckCircle className="w-5 h-5 text-emerald-600" /> 💡 CHAMPS INSIGHT & KUNCI JAWABAN
                      </h2>
                      <p className="text-xs text-slate-500 font-medium italic -mt-4">
                        Tabel solusi langkah-demi-langkah ini digunakan oleh guru untuk memeriksa dan membedah logika berpikir siswa.
                      </p>

                      <div className="grid grid-cols-1 gap-6">
                        {activeWorksheet.problems.map((prob, idx) => (
                          <div key={prob.id} className="p-5 bg-amber-50/40 rounded-2xl border border-amber-200 text-sm">
                            <h4 className="font-extrabold text-slate-900 mb-2">Solusi No. {idx + 1}</h4>
                            
                            <div className="space-y-2 text-slate-700">
                              <div>
                                <span className="font-bold text-xs uppercase tracking-wider text-amber-800 block">Analisis Masalah:</span>
                                <p className="text-slate-600 leading-relaxed"><MathRenderer text={prob.solutionAnalysis} /></p>
                              </div>

                              <div>
                                <span className="font-bold text-xs uppercase tracking-wider text-amber-800 block">Strategi Penyelesaian:</span>
                                <ol className="list-decimal pl-4 mt-1 space-y-1 text-slate-600">
                                  {prob.solutionStrategy.map((step, sIdx) => (
                                    <li key={sIdx} className="leading-relaxed">
                                      <MathRenderer text={step} />
                                    </li>
                                  ))}
                                </ol>
                              </div>

                              <div className="pt-2 border-t border-amber-200/50 flex justify-between items-center bg-white p-2 rounded-xl mt-3 shadow-sm">
                                <span className="font-bold text-amber-900 text-xs uppercase">Jawaban Akhir:</span>
                                <span className="font-mono font-black text-blue-700 bg-blue-50 border border-blue-200 px-3 py-0.5 rounded-lg text-sm">
                                  <MathRenderer text={prob.finalAnswer} />
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Copyright Footer (Crucial mandate: @Copyright by. Pak GuruAI) */}
                  <footer className="pt-8 border-t border-slate-100 text-center text-xs text-slate-400 font-mono font-semibold flex flex-col sm:flex-row sm:justify-between items-center gap-2">
                    <span>Ruangguru Math Champs © {new Date().getFullYear()}</span>
                    <span className="text-blue-500 font-extrabold">@Copyright by. Pak GuruAI</span>
                  </footer>
                </motion.div>
              )}
            </AnimatePresence>

          </section>

        </div>
      </main>

      {/* Floating Info Pill (Print hidden) - Small bubble toggler and popover */}
      <div className="fixed bottom-16 right-4 flex flex-col items-end gap-2 print:hidden z-30">
        <AnimatePresence>
          {showPrintGuide && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-slate-900/95 text-white p-4 rounded-2xl shadow-2xl border border-slate-700 text-xs font-semibold backdrop-blur max-w-[280px] sm:max-w-sm flex gap-2.5 items-start mb-2"
            >
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <div className="flex justify-between items-center gap-4">
                  <span className="font-black text-slate-200 block text-xs">Bagaimana Cara Print?</span>
                  <button
                    onClick={() => setShowPrintGuide(false)}
                    className="text-slate-400 hover:text-white text-[10px] font-bold font-mono px-1.5 py-0.5 bg-white/10 rounded cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
                <p className="text-slate-400 text-[10px] mt-1.5 leading-relaxed font-normal">
                  Klik tombol <span className="text-white font-bold">Cetak / PDF</span> di pojok kanan atas, lalu pilih opsi <span className="text-blue-300 font-bold">"Save as PDF"</span> atau cetak menggunakan printer sekolah. Seluruh elemen panel kontrol otomatis tersembunyi!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setShowPrintGuide(!showPrintGuide)}
          className="w-10 h-10 bg-slate-900 hover:bg-slate-800 text-white rounded-full flex items-center justify-center shadow-lg border border-slate-700 transition-all cursor-pointer group"
          title="Petunjuk Cetak PDF"
        >
          <Info className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Main App Footer (Geometric Balance Style) */}
      <footer className="h-12 bg-slate-900 flex items-center justify-between px-4 sm:px-8 text-white mt-12 print:hidden">
        <div className="text-[9px] sm:text-[10px] uppercase tracking-widest opacity-60 font-bold font-mono">
          Precision Education Engine v2.5.0
        </div>
        <div className="text-[9px] sm:text-[10px] font-medium">
          @Copyright by. <span className="text-blue-400 font-bold underline decoration-blue-400 underline-offset-2">Pak GuruAI</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[9px] sm:text-[10px] font-bold uppercase opacity-60 font-mono">System Online</span>
        </div>
      </footer>
    </div>
  );
}
