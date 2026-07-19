import { useState } from "react";
import { MathProblem } from "../types";
import MathRenderer from "./MathRenderer";
import { Edit2, Check, Eye, EyeOff, Sparkles, HelpCircle, AlertCircle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProblemCardProps {
  key?: string | number;
  problem: MathProblem;
  index: number;
  onUpdate: (updated: MathProblem) => void;
  interactiveMode: boolean;
}

export default function ProblemCard({ problem, index, onUpdate, interactiveMode }: ProblemCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editQuestion, setEditQuestion] = useState(problem.question);
  const [editVisual, setEditVisual] = useState(problem.visualScenario);
  const [editAnalysis, setEditAnalysis] = useState(problem.solutionAnalysis);
  const [editAnswer, setEditAnswer] = useState(problem.finalAnswer);

  const [userAnswer, setUserAnswer] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSolution, setShowSolution] = useState(!interactiveMode);

  // Triggered when teacher saves manual edits
  const handleSaveEdits = () => {
    onUpdate({
      ...problem,
      question: editQuestion,
      visualScenario: editVisual,
      solutionAnalysis: editAnalysis,
      finalAnswer: editAnswer,
    });
    setIsEditing(false);
  };

  // Check the student's answer (smart matching: numbers, simple strings, case-insensitive)
  const handleCheckAnswer = () => {
    if (!userAnswer.trim()) return;

    const cleanUser = userAnswer.toLowerCase().replace(/\s+/g, "").trim();
    const cleanCorrect = problem.finalAnswer.toLowerCase().replace(/\s+/g, "").trim();

    // Check if user answer is contained or matches
    const correct = cleanUser === cleanCorrect || 
                    cleanCorrect.includes(cleanUser) && cleanUser.length > 0 ||
                    extractNumbers(cleanUser) === extractNumbers(cleanCorrect) && extractNumbers(cleanUser) !== "";

    setIsCorrect(correct);
    setIsChecked(true);
    if (correct) {
      setShowSolution(true);
    }
  };

  const extractNumbers = (str: string) => {
    const match = str.match(/\d+/g);
    return match ? match.join("") : "";
  };

  const handleResetAnswer = () => {
    setUserAnswer("");
    setIsChecked(false);
    setIsCorrect(false);
    if (interactiveMode) {
      setShowSolution(false);
    }
  };

  // CPA Visualizer helper: renders interactive/pictorial representation of the problem context
  const renderCpaVisual = () => {
    const scenario = problem.visualScenario?.toLowerCase() || "";
    
    // 1. Grid visualizer
    if (scenario.includes("grid") || scenario.includes("kotak") || scenario.includes("matriks")) {
      const is3x3 = scenario.includes("3x3") || scenario.includes("sembilan");
      const size = is3x3 ? 9 : 16;
      return (
        <div className="my-3 p-3 bg-white rounded-xl border border-blue-100 flex flex-col items-center shadow-inner">
          <span className="text-xs font-semibold text-blue-500 mb-2 font-mono uppercase tracking-wider">CPA Model: Grid Visualizer</span>
          <div className={`grid ${is3x3 ? "grid-cols-3" : "grid-cols-4"} gap-2`}>
            {Array.from({ length: size }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-300 flex items-center justify-center text-blue-600 font-bold font-mono text-sm shadow-sm hover:bg-amber-50 hover:border-amber-400 transition-all cursor-pointer"
              >
                {i + 1}
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-slate-500 italic mt-2 text-center">{problem.visualScenario}</p>
        </div>
      );
    }

    // 2. Pattern visualizer (Pola bilangan)
    if (scenario.includes("lompat") || scenario.includes("pola") || scenario.includes("batu")) {
      return (
        <div className="my-3 p-3 bg-white rounded-xl border border-amber-100 flex flex-col items-center shadow-inner">
          <span className="text-xs font-semibold text-amber-600 mb-2 font-mono uppercase tracking-wider">CPA Model: Pola & Garis Bilangan</span>
          <div className="flex items-center gap-3 overflow-x-auto w-full justify-center py-2 px-4">
            {[1, 2, 3, 4, 5].map((step) => {
              // try to extract some logic
              return (
                <motion.div
                  key={step}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center text-emerald-700 font-bold shadow-md relative">
                    {step === 5 ? "?" : <span className="text-sm">L-{step}</span>}
                    {step < 5 && (
                      <div className="absolute -right-4 top-1/2 -translate-y-1/2 text-emerald-400 font-bold text-lg">
                        →
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono mt-1 font-semibold">Batu {step}</span>
                </motion.div>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 italic mt-2 text-center">{problem.visualScenario}</p>
        </div>
      );
    }

    // 3. Fraction/Circle visualizer
    if (scenario.includes("pecahan") || scenario.includes("lingkaran") || scenario.includes("kue") || scenario.includes("pizza")) {
      return (
        <div className="my-3 p-3 bg-white rounded-xl border border-rose-100 flex flex-col items-center shadow-inner">
          <span className="text-xs font-semibold text-rose-500 mb-2 font-mono uppercase tracking-wider">CPA Model: Pembagian / Pecahan</span>
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 rounded-full border-4 border-rose-400 relative overflow-hidden flex items-center justify-center bg-rose-50">
              <div className="absolute w-full h-0.5 bg-rose-400 top-1/2 left-0"></div>
              <div className="absolute h-full w-0.5 bg-rose-400 left-1/2 top-0"></div>
              <span className="font-bold text-rose-700 text-xs z-10 bg-white/80 px-1 rounded">¼</span>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-rose-400 relative overflow-hidden flex items-center justify-center bg-rose-50">
              <div className="absolute w-full h-0.5 bg-rose-400 top-1/2 left-0"></div>
              <span className="font-bold text-rose-700 text-xs z-10 bg-white/80 px-1 rounded">½</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 italic mt-2 text-center">{problem.visualScenario}</p>
        </div>
      );
    }

    // 4. Default Concrete box
    return (
      <div className="my-3 p-3 bg-amber-50/40 rounded-xl border border-dashed border-amber-200 flex flex-col">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-bold text-amber-800 uppercase tracking-wider font-mono">Model Ilustrasi Konkret (CPA)</span>
        </div>
        <p className="text-xs text-slate-600 italic leading-relaxed">{problem.visualScenario}</p>
      </div>
    );
  };

  return (
    <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:shadow-md transition-all relative group mb-8 mt-4">
      {/* Absolute top-left geometric index tag */}
      <span className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold shadow-lg z-10 font-mono">
        {index}
      </span>
      
      {/* Header controls */}
      <div className="flex justify-between items-center mb-5 mt-1">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 font-extrabold rounded-lg text-xs font-mono border border-blue-100 uppercase tracking-wider">
          🏆 Math Champs Challenge
        </span>
        
        <div className="flex gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Edit Soal (Guru)"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title={showSolution ? "Sembunyikan Solusi" : "Tampilkan Solusi"}
          >
            {showSolution ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Editing Panel (Teacher Mode) */}
      <AnimatePresence>
        {isEditing ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-3 mb-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm overflow-hidden"
          >
            <h4 className="font-bold text-slate-800 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-blue-500" /> Mode Edit Soal (Kustomisasi Guru)
            </h4>
            
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Pertanyaan (Gunakan $ untuk LaTeX):</label>
              <textarea
                value={editQuestion}
                onChange={(e) => setEditQuestion(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Skenario Visual (CPA):</label>
              <textarea
                value={editVisual}
                onChange={(e) => setEditVisual(e.target.value)}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Analisis Masalah:</label>
                <textarea
                  value={editAnalysis}
                  onChange={(e) => setEditAnalysis(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Jawaban Akhir:</label>
                <input
                  type="text"
                  value={editAnswer}
                  onChange={(e) => setEditAnswer(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleSaveEdits}
                className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-4 h-4" /> Simpan
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Question Content */}
      <div className="space-y-4">
        <div className="text-lg text-slate-800 font-medium tracking-tight">
          <MathRenderer text={problem.question} />
        </div>

        {/* CPA Visual Scenario */}
        {renderCpaVisual()}

        {/* Interactive Mode Interface */}
        {interactiveMode ? (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <HelpCircle className="w-5 h-5 text-blue-500 shrink-0" />
              <span className="text-sm font-bold text-slate-700">Tantangan Jawab:</span>
            </div>

            <div className="flex gap-2 w-full md:w-auto shrink-0">
              <input
                type="text"
                placeholder="Ketik jawabanmu..."
                value={userAnswer}
                disabled={isChecked && isCorrect}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCheckAnswer()}
                className={`w-full md:w-44 px-3 py-1.5 bg-white border rounded-xl text-slate-800 font-semibold focus:ring-2 focus:outline-none ${
                  isChecked
                    ? isCorrect
                      ? "border-emerald-500 ring-2 ring-emerald-200 bg-emerald-50/50"
                      : "border-rose-400 ring-2 ring-rose-100 bg-rose-50/50"
                    : "border-slate-300 focus:ring-blue-500"
                }`}
              />

              {isChecked && isCorrect ? (
                <div className="bg-emerald-600 text-white p-2 rounded-xl flex items-center justify-center font-bold text-xs gap-1 shadow-sm px-3 animate-bounce">
                  <Check className="w-4 h-4" /> Benar!
                </div>
              ) : (
                <button
                  onClick={handleCheckAnswer}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-xl font-bold text-xs transition-all shadow-sm cursor-pointer"
                >
                  Kirim
                </button>
              )}

              {isChecked && (
                <button
                  onClick={handleResetAnswer}
                  className="p-2 hover:bg-slate-200 text-slate-500 rounded-xl transition-all cursor-pointer"
                  title="Coba Lagi"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : null}

        {/* Incorrect Alert */}
        {isChecked && !isCorrect && (
          <div className="flex items-center gap-1.5 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
            <span>Oops, jawabanmu kurang tepat. Coba periksa kembali, atau lihat penjelasan solusi di bawah ini!</span>
          </div>
        )}

        {/* Champs Insight Solutions Panel (Geometric Balance design) */}
        <AnimatePresence>
          {showSolution ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-6 bg-white rounded-2xl shadow-sm p-6 border border-slate-200 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <h4 className="font-extrabold text-blue-600 text-sm">💡 Champs Insight No. {index}</h4>
                <span className="text-[10px] bg-blue-600 text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Verified Solution
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider italic">
                    Analisis Masalah
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    <MathRenderer text={problem.solutionAnalysis} />
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider italic">
                    Strategi Penyelesaian
                  </p>
                  <ul className="text-xs text-slate-600 space-y-2">
                    {problem.solutionStrategy.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="text-blue-500 font-bold shrink-0 mt-0.5">•</span>
                        <span>
                          <MathRenderer text={step} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-dashed border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">
                    Jawaban Akhir
                  </p>
                  <div className="text-xl sm:text-2xl font-black text-blue-700 italic">
                    <MathRenderer text={problem.finalAnswer} />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
