import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, CreditCard, ShieldAlert, Cpu, HeartHandshake, CheckCircle2 } from "lucide-react";

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export default function PaywallModal({ isOpen, onClose, onPaymentSuccess }: PaywallModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "express">("express");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [paymentDone, setPaymentDone] = useState(false);
  
  // Card input states
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [holderName, setHolderName] = useState("");

  const steps = [
    "Encriptando canal de pago seguro (SSL 256-bit)...",
    "Verificando aportación ciudadana de $2.99 USD...",
    "Conectando con pasarela Stripe segura...",
    "Sincronizando modelos neuronales de Gemini...",
    "¡Cuenta Activa de por vida!"
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isProcessing) {
      interval = setInterval(() => {
        setProcessStep((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(interval);
            setIsProcessing(false);
            setPaymentDone(true);
            setTimeout(() => {
              onPaymentSuccess();
              onClose();
            }, 1800);
            return prev;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setProcessStep(0);
  };

  const handleQuickPay = () => {
    setIsProcessing(true);
    setProcessStep(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
        >
          {/* Overlay dismiss */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={onClose}
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10"
          >
          {/* Top Banner Accent */}
          <div className="h-2 bg-gradient-to-r from-emerald-400 via-indigo-500 to-rose-500" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {!paymentDone ? (
            <div className="p-6 sm:p-8">
              {/* Product Header */}
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-md uppercase tracking-wider">
                  Acceso Vitalicio
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-indigo-400">
                  <Sparkles className="w-3 h-3 fill-indigo-400" />
                  Premium Especial
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Consigue tu <span className="text-emerald-400">VoteMate Premium</span> por $2.99
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                La aplicación de curiosidad democrática más recomendada. Completa tu voto informado.
              </p>

              {/* Value list items */}
              <div className="my-6 space-y-3 bg-slate-850/50 p-4 border border-slate-800/50 rounded-2xl">
                <div className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-between text-[11px] font-bold shrink-0 pl-1.5">✓</div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-100">Dossier Político AI Ilimitado</h4>
                    <p className="text-[11px] text-slate-400">Análisis con Gemini 3.5 sobre tu humor sociopolítico, contradicciones ingeniosas y sesgos íntimos.</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-between text-[11px] font-bold shrink-0 pl-1.5">✓</div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-100">Pasaporte Electoral Estético</h4>
                    <p className="text-[11px] text-slate-400">Tarjeta de identificación y ticket de afinidad exportable para descargar o picar debate en redes.</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-between text-[11px] font-bold shrink-0 pl-1.5">✓</div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-100">Filtro de Votos de Actas Históricas</h4>
                    <p className="text-[11px] text-slate-400">Desbloquea el lector de expedientes con los argumentos verdaderos que dieron en el congreso.</p>
                  </div>
                </div>
              </div>

              {/* Loader overlay inside modal if processing */}
              {isProcessing && (
                <div className="absolute inset-0 bg-slate-900/95 flex flex-col items-center justify-center p-8 text-center z-20">
                  <Cpu className="w-12 h-12 text-emerald-400 animate-spin mb-4" />
                  <p className="text-white font-semibold">{steps[processStep]}</p>
                  <div className="w-full max-w-xs bg-slate-800 h-1.5 rounded-full overflow-hidden mt-6">
                    <motion.div
                      className="bg-emerald-400 h-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${((processStep + 1) / steps.length) * 100}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                  <p className="text-slate-500 text-[10px] mt-2">Simulación de pago segura de VoteMate.</p>
                </div>
              )}

              {/* Form Choice */}
              <div className="flex border-b border-indigo-950/40 mb-5 text-sm gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("express")}
                  className={`pb-2.5 font-semibold transition ${
                    paymentMethod === "express"
                      ? "text-emerald-400 border-b-2 border-emerald-400"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Pago Rápido móvil
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`pb-2.5 font-semibold transition ${
                    paymentMethod === "card"
                      ? "text-emerald-400 border-b-2 border-emerald-400"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Tarjeta de Crédito
                </button>
              </div>

              {paymentMethod === "express" ? (
                /* Express mock options */
                <div className="space-y-3.5">
                  <button
                    onClick={handleQuickPay}
                    className="w-full bg-slate-950 hover:bg-slate-1000 border border-slate-805 py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-white transition active:scale-98"
                  >
                    <span className="font-sans">Pay with</span>
                    <span className="font-bold text-md px-1 py-0.5 bg-white text-black rounded leading-none text-xs"> Pay</span>
                  </button>

                  <button
                    onClick={handleQuickPay}
                    className="w-full bg-slate-950 hover:bg-slate-1000 border border-slate-805 py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-slate-100 transition active:scale-98"
                  >
                    <span className="font-bold tracking-tight text-white flex items-center">
                      <span className="text-blue-400 font-display">G</span>
                      <span className="text-red-400 font-display">o</span>
                      <span className="text-yellow-400 font-display">o</span>
                      <span className="text-blue-400 font-display">g</span>
                      <span className="text-green-400 font-display">l</span>
                      <span className="text-red-400 font-display">e</span>
                    </span>
                    <span className="font-semibold text-xs text-slate-300">Pay</span>
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-4 leading-normal">
                    <span className="flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Garantía VoteMate de 30 días
                    </span>
                    <span>Procesador Sandbox de prueba</span>
                  </div>
                </div>
              ) : (
                /* Credit Card Simulated Form */
                <form onSubmit={handlePay} className="space-y-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1">
                      Titular de la Tarjeta
                    </label>
                    <input
                      type="text"
                      required
                      value={holderName}
                      onChange={(e) => setHolderName(e.target.value)}
                      placeholder="Juan Pérez"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1">
                      Número de Tarjeta
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => {
                          // formatting 4 digit spaces
                          const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                          setCardNumber(val);
                        }}
                        placeholder="4500 1205 9011 4452"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                      <CreditCard className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1">
                        Expiración
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={5}
                        placeholder="MM/AA"
                        value={expiry}
                        onChange={(e) => {
                          let val = e.target.value;
                          if (val.length === 2 && !val.includes("/")) {
                            val += "/";
                          }
                          setExpiry(val);
                        }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1">
                        CVC / CVV
                      </label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        placeholder="***"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 bg-gradient-to-r from-emerald-400 to-indigo-500 hover:from-emerald-350 hover:to-indigo-400 text-slate-950 font-display font-bold py-3.5 rounded-2xl shadow-lg transition active:scale-98"
                  >
                    Someter Pago Democrático de $2.99
                  </button>

                  <div className="flex justify-center gap-1.5 text-[10px] text-slate-500 pt-2">
                    <HeartHandshake className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Transacción simulada segura: Apoyas el desarrollo local independiente.</span>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* Successful Payment Confirmation Card */
            <div className="p-8 text-center flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [1, 1.2, 1], opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-400 flex items-center justify-center mb-6"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>
              <h3 className="font-display font-extrabold text-2xl text-white">¡Gracias por tu Compra!</h3>
              <p className="text-slate-300 text-sm mt-2 max-w-sm">
                Has desbloqueado <span className="text-emerald-400 font-semibold">VoteMate Premium</span>. Se ha activado la integración en la nube con la IA electoral de Gemini.
              </p>
              <div className="w-full bg-slate-850 p-4 border border-slate-800 rounded-2xl mt-6 text-left text-xs font-mono text-slate-400 space-y-1 bg-slate-950">
                <div className="flex justify-between"><span className="text-slate-600">ID COMPRA:</span> <span className="text-white">TXN_VM_893A01</span></div>
                <div className="flex justify-between"><span className="text-slate-600">CONCEPTO:</span> <span className="text-emerald-400">Pase VoteMate Premium</span></div>
                <div className="flex justify-between"><span className="text-slate-600">PRECIO:</span> <span className="text-white">$2.99 USD</span></div>
                <div className="flex justify-between"><span className="text-slate-600">ESTADO:</span> <span className="text-emerald-400 font-bold">APROBADO & CONFIRMADO</span></div>
              </div>
              <p className="text-slate-500 text-xs mt-6">Cerrando pasarela y aplicando credenciales...</p>
            </div>
          )}
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}
