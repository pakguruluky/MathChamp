import { Worksheet } from "../types";
import { Sparkles, HelpCircle, GraduationCap } from "lucide-react";

interface WorksheetHeaderProps {
  worksheet: Worksheet;
}

export default function WorksheetHeader({ worksheet }: WorksheetHeaderProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50/20 p-6 md:p-8 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden mb-6">
      {/* Decorative top-right badge */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/40 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-100/30 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />

      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-dashed border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex items-center gap-1 text-xs font-bold bg-blue-600 text-white px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              <GraduationCap className="w-3.5 h-3.5" /> GenZi Academy Math Champs © 2026
            </span>
            <span className="inline-block text-xs font-bold bg-amber-500/10 text-amber-800 px-2.5 py-1 rounded-full uppercase tracking-wider border border-amber-200/50">
              {worksheet.level}
            </span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            🏆 MATH CHAMPS WORKSHEET
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Topik: <span className="text-blue-600 font-bold">{worksheet.topic}</span>
          </p>
        </div>

        {/* School Mockup metadata inputs */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm min-w-[280px] grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-semibold text-slate-700">
          <div className="flex flex-col gap-1 col-span-2">
            <label className="text-[10px] uppercase font-bold text-slate-400">Nama Siswa</label>
            <input
              type="text"
              placeholder="Ketik Nama Siswa..."
              className="border-b border-slate-300 pb-0.5 focus:border-blue-500 focus:outline-none bg-transparent font-medium"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-slate-400">Kelas / Grup</label>
            <input
              type="text"
              placeholder="Kelas..."
              className="border-b border-slate-300 pb-0.5 focus:border-blue-500 focus:outline-none bg-transparent font-medium"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-slate-400">Tanggal</label>
            <input
              type="text"
              placeholder="Hari, Tanggal..."
              defaultValue={new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              className="border-b border-slate-300 pb-0.5 focus:border-blue-500 focus:outline-none bg-transparent font-medium"
            />
          </div>
        </div>
      </div>

      {/* Focus and Instructions block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 text-sm">
        <div className="flex gap-2.5 p-3.5 bg-amber-50/50 border border-amber-200/60 rounded-2xl">
          <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <span className="block font-bold text-amber-950 font-mono text-xs uppercase tracking-wider">Fokus Kompetensi HOTS</span>
            <span className="text-slate-700 font-medium text-xs mt-0.5 block">{worksheet.competency}</span>
          </div>
        </div>

        <div className="flex gap-2.5 p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <HelpCircle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
          <div>
            <span className="block font-bold text-slate-800 font-mono text-xs uppercase tracking-wider">Instruksi Pengerjaan</span>
            <span className="text-slate-600 text-xs mt-0.5 block leading-relaxed">{worksheet.instructions}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
