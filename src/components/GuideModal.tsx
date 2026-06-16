import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, BookOpen, Check, ShieldCheck, Sparkles, HelpCircle, ArrowRight, Vote, Award, Landmark } from "lucide-react";

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStore: () => void;
  isUnlocked: boolean;
}

export default function GuideModal({ isOpen, onClose, onOpenStore, isUnlocked }: GuideModalProps) {
  const [activeTab, setActiveTab] = useState<"guide" | "services">("guide");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
        >
          {/* Backdrop Dismiss */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={onClose}
          />

          {/* Modal Window */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
          {/* Top Decorative Border */}
          <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-indigo-500 to-rose-500 shrink-0" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="p-6 pb-0 shrink-0">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Manual de Usuario Oficial & Servicios</span>
            </div>
            <h2 className="text-2xl font-display font-extrabold text-white">
              Guía de Uso de <span className="text-emerald-400">VoteMate</span>
            </h2>
            <p className="text-slate-450 text-xs mt-1">
              Descubre cómo sacarle el máximo provecho a la aplicación para tu voto democrático informado.
            </p>

            {/* Aesthetic Tabs Selection */}
            <div className="flex border-b border-slate-800 mt-5 text-sm gap-4">
              <button
                type="button"
                onClick={() => setActiveTab("guide")}
                className={`pb-3 font-semibold transition flex items-center gap-1.5 ${
                  activeTab === "guide"
                    ? "text-emerald-400 border-b-2 border-emerald-400"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                Guía de Uso Rápido
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("services")}
                className={`pb-3 font-semibold transition flex items-center gap-1.5 ${
                  activeTab === "services"
                    ? "text-emerald-400 border-b-2 border-emerald-400"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Award className="w-4 h-4" />
                Comparación de Servicios
              </button>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {activeTab === "guide" ? (
              <div className="space-y-6">
                {/* Introduction */}
                <div className="p-4 bg-slate-950/40 border border-slate-850 rounded-2xl text-xs sm:text-sm text-slate-350 leading-relaxed">
                  <p>
                    <strong>VoteMate RD</strong> es una herramienta cívica transparente y totalmente libre de sesgos ideológicos. Mapeamos tu sintonía con líderes y agrupaciones políticas basándonos exclusivamente en <strong>actas oficiales de votaciones legislativas reales en el Congreso de la República Dominicana</strong>. No evaluamos discursos vacíos, sino decisiones legislativas verdaderas.
                  </p>
                </div>

                {/* Steps Flow */}
                <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                  ¿Cómo usar la aplicación? (Paso a Paso)
                </h3>

                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-bold font-mono text-emerald-400 flex items-center justify-center text-sm shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Inicia el Cuestionario Libre</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Desde la pantalla inicial, haz clic en el botón verde grande <strong>"Comenzar Cuestionario Libre"</strong>. Esto te llevará de inmediato al cuestionario sin pedirte registros molestos, correos ni datos bancarios.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/30 font-bold font-mono text-indigo-400 flex items-center justify-center text-sm shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white font-display">Responde los 20 Dilemas Cotidianos</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Cada dilema plantea un conflicto de la vida real en el país (ej: retención de vehículos por la DIGESETT, exenciones de aduanas a compras de Couriers, causales de aborto o el pago de la cesantía). Elige desde <strong>"Totalmente de acuerdo"</strong> hasta <strong>"Totalmente en desacuerdo"</strong> según tus convicciones de vida.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-rose-500/10 border border-rose-500/30 font-bold font-mono text-rose-400 flex items-center justify-center text-sm shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Visualiza y Compara tus Coincidencias</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Al terminar, el motor electoral computará tus respuestas con las actas oficiales de los bloques legislativos de principales partidos (<strong>PRM, PLD, FP, ALPAIS</strong>) y te mostrará con qué porcentaje de afinidad sintonizas con cada uno. ¡Sencillo, gráfico e incuestionable!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Privacy Warning */}
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                  <div>
                    <h5 className="text-xs font-semibold text-white">Privacidad 100% Garantizada</h5>
                    <p className="text-[11px] text-slate-550 leading-relaxed mt-0.5">
                      Tus respuestas se almacenan de manera local y transitoria en tu navegador. Tus opiniones políticas e identidad nunca se suben a servidores publicitarios externos.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Comparison Grid */}
                <div className="space-y-4">
                  {/* Service Card 1: Free */}
                  <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-850 relative overflow-hidden">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-display font-bold text-white text-base">Servicio Gratuito</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Acceso libre inmediato para todos los ciudadanos</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                        GRATIS
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Comenzar y llenar el cuestionario libremente de 20 preguntas cotidianas.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Cálculo matemático instantáneo de afinidad con cada bloque del congreso.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Visualización del partido con el que tienes mayor coincidencia electoral.</span>
                      </div>
                    </div>
                  </div>

                  {/* Service Card 2: Basic */}
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 relative overflow-hidden">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-display font-bold text-white text-base">Servicio Básico</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Para ciudadanos rigurosos y estudiantes de políticas libres</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-800 text-emerald-400">
                        $2.99 USD
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Incluye todo lo del <strong>Servicio Gratuito</strong>.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span><strong>Mosaico de Gráficos de Alineamiento</strong>: Ver los porcentajes de concordancia con todos los partidos detalladamente.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span><strong>20 Actas y Expedientes Históricos</strong>: Lectura ilimitada de los debates reales de diputados y senadores.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span><strong>Lector de Fuentes Oficiales</strong>: Números de resoluciones legislativas nacionales y argumentos textuales del congreso.</span>
                      </div>
                    </div>
                  </div>

                  {/* Service Card 3: Premium */}
                  <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-l from-indigo-500/10 to-transparent blur-xl pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-display font-bold text-indigo-300 text-base flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 fill-indigo-450" />
                          Premium Completo
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">El informe electoral más prestigioso asistido por IA</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500 text-white shadow-lg shadow-indigo-500/10">
                        $5.00 USD
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span>Incluye todo lo del <strong>Servicio Básico</strong>.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span><strong>Dossier Político AI Personalizado</strong> escrito por Gemini 3.5 en tiempo real.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span><strong>Informe de Incoherencias y Fortalezas</strong>: Descubre dónde resides idóneamente y qué contradicciones tienes de forma intelectual u humorística.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span><strong>DNI / Pasaporte Electoral de Redes</strong>: Tarjeta de votante estética con firma, logo del partido compatible y barra de afinidad lista para compartir.</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span><strong>Guía para Votantes Jóvenes</strong>: Recomendaciones pragmáticas de Gemini dedicadas a discernir el debate local sin propaganda.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action in Manual */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={onClose}
                    className="w-full sm:w-1/2 py-3 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl text-xs font-semibold tracking-wide transition active:scale-98"
                  >
                    Cerrar Guía
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenStore();
                    }}
                    className="w-full sm:w-1/2 py-3 bg-gradient-to-r from-emerald-400 to-indigo-500 hover:from-emerald-350 hover:to-indigo-450 text-slate-950 rounded-xl text-xs font-bold tracking-wide transition active:scale-98 shadow-md"
                  >
                    Activar Servicios Completo ($5.00)
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-950 border-t border-slate-850 shrink-0 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>VOTEMATE RD • GUÍA DE TRANSPARENCIA CIVICA 2026</span>
            <span>PROCESO SANDBOX SEGURO</span>
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}
