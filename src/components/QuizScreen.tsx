import { motion, AnimatePresence } from "motion/react";
import { Dilemma } from "../types";
import { ArrowLeft, ChevronRight, HelpCircle, FileText, Compass } from "lucide-react";

interface QuizScreenProps {
  dilemmas: Dilemma[];
  currentIndex: number;
  answers: { [key: number]: number };
  onAnswer: (value: number) => void;
  onPrev: () => void;
  onSkip: () => void;
  onExit: () => void;
}

export default function QuizScreen({
  dilemmas,
  currentIndex,
  answers,
  onAnswer,
  onPrev,
  onSkip,
  onExit
}: QuizScreenProps) {
  const currentDilemma = dilemmas[currentIndex];
  const progressPercent = ((currentIndex) / dilemmas.length) * 100;
  
  // Custom categories mappings
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case "Salud Pública": return { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400" };
      case "Convivencia Urbana": return { bg: "bg-teal-500/10", border: "border-teal-500/20", text: "text-teal-400" };
      case "Movilidad Urbana": return { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400" };
      case "Vivienda": return { bg: "bg-indigo-505/10", border: "border-indigo-500/20", text: "text-indigo-400" };
      case "Transporte": return { bg: "bg-pink-500/10", border: "border-pink-500/20", text: "text-pink-400" };
      case "Cultura": return { bg: "bg-purple-500/10", border: "border-purple-500/20", text: "text-purple-400" };
      case "Alimentación": return { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" };
      case "Trabajo": return { bg: "bg-rose-500/10", border: "border-rose-500/20", text: "text-rose-400" };
      case "Educación y Tecnología": return { bg: "bg-sky-500/10", border: "border-sky-500/20", text: "text-sky-400" };
      default: return { bg: "bg-slate-500/10", border: "border-slate-500/20", text: "text-slate-400" };
    }
  };

  const catColors = getCategoryTheme(currentDilemma.category);

  // Weight options definitions
  const options = [
    { label: "Totalmente de acuerdo", value: 2, hoverText: "Sintonía máxima con esta propuesta", color: "hover:border-emerald-500/60 hover:bg-emerald-500/5 focus:ring-emerald-500", activeBg: "bg-emerald-950/40 border-emerald-500/60 text-emerald-400" },
    { label: "De acuerdo", value: 1, hoverText: "Consideras que es una buena iniciativa", color: "hover:border-teal-400/60 hover:bg-teal-400/5 focus:ring-teal-400", activeBg: "bg-teal-950/40 border-teal-400/60 text-teal-400" },
    { label: "Neutral / Indiferente", value: 0, hoverText: "No tienes una postura clara o te da igual", color: "hover:border-slate-400/60 hover:bg-slate-400/5 focus:ring-slate-400", activeBg: "bg-slate-850 border-slate-500/60 text-slate-350" },
    { label: "En desacuerdo", value: -1, hoverText: "No crees que deba interferirse de esta forma", color: "hover:border-orange-400/60 hover:bg-orange-400/5 focus:ring-orange-400", activeBg: "bg-orange-950/40 border-orange-400/60 text-orange-400" },
    { label: "Totalmente en desacuerdo", value: -2, hoverText: "Rechazas de plano la propuesta y sus motivos", color: "hover:border-rose-500/60 hover:bg-rose-500/5 focus:ring-rose-500", activeBg: "bg-rose-950/40 border-rose-500/60 text-rose-400" }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden px-4 py-6">
      {/* Visual Ambience */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* Header section with Exit and Stats */}
      <header className="w-full max-w-2xl mx-auto flex items-center justify-between z-10">
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 text-xs text-slate-450 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Salir al menú
        </button>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800/80 px-3 py-1 rounded-full">
          <Compass className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" />
          <span className="font-mono text-xs text-slate-300">
            Dilema <strong className="text-white">{currentIndex + 1}</strong> de {dilemmas.length}
          </span>
        </div>
      </header>

      {/* Progress metrics bar */}
      <div className="w-full max-w-2xl mx-auto mt-4 z-10">
        <div className="w-full h-1.5 bg-slate-900 border border-slate-850 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-400 to-indigo-500"
            initial={{ width: `${progressPercent}%` }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-1 px-1">
          <span>COMIENZO</span>
          <span className="text-slate-400">{Math.round(progressPercent)}% COMPLETADO</span>
          <span>RESULTADOS</span>
        </div>
      </div>

      {/* Central swiping-like Dilemma Card */}
      <main className="w-full max-w-2xl mx-auto my-auto z-10 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDilemma.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="w-full bg-slate-900 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-950 flex flex-col justify-between"
          >
            {/* Dilemma Category Tag */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${catColors.bg} ${catColors.border} ${catColors.text}`}>
                  {currentDilemma.category}
                </span>
                
                <div className="flex items-center gap-1 text-slate-500 hover:text-slate-300 cursor-help group text-xs">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span className="absolute hidden group-hover:block bg-slate-800 text-slate-200 p-2 rounded shadow-md max-w-xs z-30 translate-y-6">
                    Las respuestas se ponderan dinámicamente con las posiciones parlamentarias de los candidatos.
                  </span>
                </div>
              </div>

              {/* Precise Question Statement */}
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight min-h-[72px]">
                {currentDilemma.question}
              </h2>

              {/* Context Explanation Box */}
              <div className="mt-4 flex gap-2.5 items-start bg-slate-950/60 border border-slate-850 p-4 rounded-xl text-slate-400 text-xs leading-relaxed">
                <FileText className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <p>{currentDilemma.explanation}</p>
              </div>
            </div>

            {/* Scale options selectors */}
            <div className="mt-8 space-y-2.5">
              {options.map((opt) => {
                const isSelected = answers[currentDilemma.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => onAnswer(opt.value)}
                    className={`w-full text-left px-5 py-3.5 rounded-2xl border text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-98 ${
                      isSelected
                        ? opt.activeBg
                        : "bg-slate-900/40 border-slate-800 text-slate-300 " + opt.color
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{opt.label}</span>
                      {isSelected && (
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-md shadow-emerald-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation footer */}
      <footer className="w-full max-w-2xl mx-auto flex items-center justify-between z-10 pt-2 border-t border-slate-900">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 bg-slate-900/30 text-slate-400 transition ${
            currentIndex === 0
              ? "opacity-40 cursor-not-allowed"
              : "hover:text-white hover:bg-slate-800"
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Anterior
        </button>

        <p className="text-[10px] text-slate-600 font-mono hidden sm:block">
          Somete con cuidado: Tu coincidencia final busca la honestidad de tus respuestas.
        </p>

        <button
          onClick={onSkip}
          className="flex items-center gap-1 px-4 py-2 text-xs font-semibold rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition"
        >
          Saltar dilema
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </footer>
    </div>
  );
}
