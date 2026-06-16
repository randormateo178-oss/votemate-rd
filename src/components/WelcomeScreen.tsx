import { motion } from "motion/react";
import { Vote, Sparkles, Smartphone, CheckCircle, Flame, ShieldCheck, Newspaper, BookOpen } from "lucide-react";
import { PARTIES } from "../data/dilemmas";

interface WelcomeScreenProps {
  onStart: () => void;
  onOpenStore: () => void;
  onOpenGuide: () => void;
  isUnlocked: boolean;
}

export default function WelcomeScreen({ onStart, onOpenStore, onOpenGuide, isUnlocked }: WelcomeScreenProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden bg-slate-950 text-slate-100 px-4 py-8">
      {/* Background Ambience Glooms */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-rose-500/10 blur-[130px] pointer-events-none" />
      
      {/* Header */}
      <header className="w-full max-w-5xl flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="p-2.5 bg-gradient-to-tr from-emerald-500 to-indigo-600 rounded-xl shadow-lg shadow-emerald-500/20">
            <Vote className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Vote<span className="text-emerald-400">Mate</span>
          </span>
        </div>
        
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-850"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            Guía de Uso
          </button>

          <button
            onClick={onOpenStore}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all bg-white text-slate-950 hover:bg-slate-100 shadow-md shadow-white/5 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500" />
            Activa el Registro Premium $5,00
          </button>
        </div>
      </header>

      {/* Main Hero Panel */}
      <main className="w-full max-w-4xl flex flex-col items-center text-center my-auto z-10 pt-8 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-1.5 bg-slate-850/80 border border-slate-800 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 mb-6 backdrop-blur">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span>El Test Electoral Definitivo Sin Filtros Ideológicos</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-white"
        >
          Descubre por quién votar con <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
            Dilemas de tu Vida Diaria
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-slate-400 text-base sm:text-xl max-w-2xl leading-relaxed font-light"
        >
          ¿Debería limitarse la cesantía o penalizar las retenciones de la DIGESETT? 
          Responde <span className="text-white font-medium">20 decisiones cotidianas cruciales de República Dominicana</span> y descifra qué partido real (PRM, PLD, FP, ALPAIS) defiende tu estilo de vida con fuentes verificables de votos legislativos reales del Congreso.
        </motion.p>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-10 max-w-3xl"
        >
          <div className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-left backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-between text-emerald-400 mb-4 pl-2.5">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-base">Cero Complicaciones</h3>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
              Sin discursos políticos pesados, sin izquierdas o derechas rígidas. Solo preguntas que entiendes y te tocan directamente.
            </p>
          </div>

          <div className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-left backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-between text-indigo-400 mb-4 pl-2.5">
              <Newspaper className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-base">Votos Reales Citados</h3>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
              Te mostramos las actas oficiales del congreso donde apoyaron o rechazaron cada norma. Contrastado e incuestionable.
            </p>
          </div>

          <div className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-left backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-between text-pink-400 mb-4 pl-2.5">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-base">Dossier AI de Regalo</h3>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
              Somete tus respuestas a Gemini para esculpir tu perfil electoral con fortalezas, flaquezas e insolencias ingeniosas.
            </p>
          </div>
        </motion.div>

        {/* Action Button CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          <button
            onClick={onStart}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-400 text-slate-950 font-display font-bold text-lg rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-98 transition-all"
          >
            Comenzar Cuestionario Libre
          </button>
          
          {!isUnlocked && (
            <button
              onClick={onOpenStore}
              className="w-full sm:w-auto px-6 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-200 font-display font-semibold rounded-2xl transition-all"
            >
              Servicio básico $2.99
            </button>
          )}

          <button
            onClick={onOpenGuide}
            className="w-full sm:w-auto px-6 py-4 bg-slate-900/60 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white font-display font-semibold rounded-2xl transition-all flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            Guía de Uso & Servicios
          </button>
        </motion.div>

        {/* Supported entities rolling list of mock logos */}
        <div className="w-full max-w-2xl mt-12 pt-8 border-t border-slate-900 text-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-4">
            Alineado con actas y bloques parlamentarios de
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-slate-400 font-display">
            {PARTIES.map((party) => (
              <div key={party.id} className="flex items-center gap-1.5 bg-slate-900/40 border border-slate-850 px-3 py-1.5 rounded-lg text-xs font-semibold">
                <span>{party.logo}</span>
                <span className="text-slate-300">{party.name}</span>
                <span className="text-slate-500 text-[10px] bg-slate-850 px-1 py-0.5 rounded">{party.shortName}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer information */}
      <footer className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between text-slate-550 text-xs border-t border-slate-900 pt-6 z-10 gap-2">
        <p>© 2026 VoteMate Inc. Datos legislativos reales actualizados continuamente para elecciones en curso.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-300">Privacidad 100% Blindada</a>
          <span className="text-slate-800">•</span>
          <a href="#" className="hover:text-slate-300">Métodos de Alineamiento</a>
        </div>
      </footer>
    </div>
  );
}
