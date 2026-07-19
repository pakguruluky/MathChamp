import { Worksheet } from "../types";
import { History, Calendar, Award, Trash2, ArrowRight } from "lucide-react";

interface HistorySidebarProps {
  history: Worksheet[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export default function HistorySidebar({ history, activeId, onSelect, onDelete, onClearAll }: HistorySidebarProps) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-4 flex flex-col h-full max-h-[600px] md:max-h-none">
      <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-3 shrink-0">
        <h3 className="font-bold text-slate-800 flex items-center gap-1.5 text-sm md:text-base">
          <History className="w-4 h-4 text-blue-600" /> Riwayat Lembar Kerja
        </h3>
        {history.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-[10px] md:text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
          >
            Hapus Semua
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400">
          <div className="p-3 bg-slate-50 rounded-full mb-2">
            <History className="w-6 h-6 text-slate-300" />
          </div>
          <span className="text-xs font-medium">Belum ada riwayat lembar kerja.</span>
          <p className="text-[10px] text-slate-400 mt-1 max-w-[180px]">Mulai dengan memasukkan pilihan tingkat dan buat soal baru!</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {history.map((ws) => {
            const isActive = ws.id === activeId;
            const formattedDate = new Date(ws.timestamp).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit"
            });

            return (
              <div
                key={ws.id}
                onClick={() => onSelect(ws.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between ${
                  isActive
                    ? "bg-blue-50/70 border-blue-300 ring-1 ring-blue-200"
                    : "bg-slate-50/50 hover:bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex justify-between items-start gap-1">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="inline-block text-[10px] font-bold bg-amber-500/10 text-amber-700 px-1.5 py-0.5 rounded uppercase font-mono">
                        {ws.level}
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-800 truncate mb-1" title={ws.topic}>
                      {ws.topic}
                    </h4>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(ws.id);
                    }}
                    className="p-1 hover:bg-slate-200 rounded text-slate-400 hover:text-rose-600 transition-colors shrink-0 opacity-0 group-hover:opacity-100 cursor-pointer"
                    title="Hapus riwayat ini"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-slate-200/50 text-[10px] text-slate-400 font-mono">
                  <span className="flex items-center gap-0.5">
                    <Calendar className="w-3 h-3 shrink-0" />
                    {formattedDate}
                  </span>
                  <span className="flex items-center gap-0.5 font-bold text-blue-600">
                    <Award className="w-3 h-3 shrink-0" />
                    {ws.problems.length} Soal
                    <ArrowRight className="w-3 h-3 ml-0.5 opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
