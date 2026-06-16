import { useState, useEffect } from "react";
import { DILEMMAS, PARTIES } from "./data/dilemmas";
import WelcomeScreen from "./components/WelcomeScreen";
import QuizScreen from "./components/QuizScreen";
import ResultsScreen from "./components/ResultsScreen";
import PaywallModal from "./components/PaywallModal";
import GuideModal from "./components/GuideModal";

export default function App() {
  // Screens: 'welcome' | 'quiz' | 'results'
  const [screen, setScreen] = useState<"welcome" | "quiz" | "results">("welcome");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  
  // Premium simulation state persisted in localStorage
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  useEffect(() => {
    // 1. Detectar si el usuario viene redireccionado desde Payhip tras un pago exitoso
    const params = new URLSearchParams(window.location.search);
    if (params.get("unlocked") === "true" || params.get("pay_success") === "true") {
      setIsUnlocked(true);
      localStorage.setItem("votemate_premium_v1_unlocked", "true");
      // Limpia la URL para que no quede visible el comando de desbloqueo
      try {
        const newUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
      } catch (e) {
        console.error("No se pudo limpiar la URL:", e);
      }
    } else {
      // 2. Chequear localStorage si ya estaba desbloqueado previamente
      const premiumStatus = localStorage.getItem("votemate_premium_v1_unlocked");
      if (premiumStatus === "true") {
        setIsUnlocked(true);
      }
    }
  }, []);

  const handleStartQuiz = () => {
    setCurrentIndex(0);
    setAnswers({});
    setScreen("quiz");
  };

  const handleAnswerSubmit = (value: number) => {
    const currentQuestion = DILEMMAS[currentIndex];
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);

    if (currentIndex < DILEMMAS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setScreen("results");
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSkipQuestion = () => {
    // Record as neutral (0)
    const currentQuestion = DILEMMAS[currentIndex];
    const nextAnswers = { ...answers, [currentQuestion.id]: 0 };
    setAnswers(nextAnswers);

    if (currentIndex < DILEMMAS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setScreen("results");
    }
  };

  const handleExitQuiz = () => {
    if (window.confirm("¿Seguro que quieres salir? Perderás tu progreso actual.")) {
      setScreen("welcome");
    }
  };

  const handlePaymentSuccess = () => {
    setIsUnlocked(true);
    localStorage.setItem("votemate_premium_v1_unlocked", "true");
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
      {screen === "welcome" && (
        <WelcomeScreen
          onStart={handleStartQuiz}
          onOpenStore={() => setIsStoreOpen(true)}
          onOpenGuide={() => setIsGuideOpen(true)}
          isUnlocked={isUnlocked}
        />
      )}

      {screen === "quiz" && (
        <QuizScreen
          dilemmas={DILEMMAS}
          currentIndex={currentIndex}
          answers={answers}
          onAnswer={handleAnswerSubmit}
          onPrev={handlePrevQuestion}
          onSkip={handleSkipQuestion}
          onExit={handleExitQuiz}
        />
      )}

      {screen === "results" && (
        <ResultsScreen
          dilemmas={DILEMMAS}
          parties={PARTIES}
          answers={answers}
          isUnlocked={isUnlocked}
          onOpenStore={() => setIsStoreOpen(true)}
          onRestart={() => setScreen("welcome")}
        />
      )}

      <PaywallModal
        isOpen={isStoreOpen}
        onClose={() => setIsStoreOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onOpenStore={() => {
          setIsGuideOpen(false);
          setIsStoreOpen(true);
        }}
        isUnlocked={isUnlocked}
      />
    </div>
  );
}
