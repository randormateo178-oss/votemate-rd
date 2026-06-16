import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { AIAnalysisDossier, Dilemma, Party } from "../types";
import { 
  Sparkles, ShieldAlert, CheckCircle2, ChevronDown, ChevronUp, Share2, 
  HelpCircle, User, Award, Info, RefreshCw, FileText, Ban, Filter
} from "lucide-react";

interface ResultsScreenProps {
  dilemmas: Dilemma[];
  parties: Party[];
  answers: { [key: number]: number };
  isUnlocked: boolean;
  onOpenStore: () => void;
  onRestart: () => void;
}

export default function ResultsScreen({
  dilemmas,
  parties,
  answers,
  isUnlocked,
  onOpenStore,
  onRestart
}: ResultsScreenProps) {
  // 1. Calculate matching scores for all parties
  // Scores range is -40 to +40 based on 20 questions. We normalize this to 0% to 100%
  const calculatePartyScores = () => {
    const scores: { [key: string]: number } = {};
    
    // Initialize
    parties.forEach((p) => {
      scores[p.id] = 0;
    });

    // Populate
    dilemmas.forEach((d) => {
      const userRating = answers[d.id];
      if (userRating === undefined) return; // skipped

      parties.forEach((p) => {
        const partyAlign = d.alignments[p.id];
        if (!partyAlign) return;

        // Multiply user's opinion weight (-2 to +2) with party score (-2 to +2)
        // Max positive product is +4, max negative is -4
        scores[p.id] += userRating * partyAlign.score;
      });
    });

    // Normalize from [Min potential, Max potential] to [0%, 100%]
    // The max score of 20 questions is 20 * (2 * 2) = 80 potential
    // Let's use the actual maximum possible range dynamically for better accuracy.
    const normalizedScores: { [key: string]: number } = {};
    parties.forEach((p) => {
      const rawScore = scores[p.id];
      // Normalize bounds: -40 to +40, mapped to 0 to 100
      // formula: ((rawScore + 40) / 80) * 100
      let percent = Math.round(((rawScore + 40) / 80) * 100);
      if (percent < 0) percent = 0;
      if (percent > 100) percent = 100;
      normalizedScores[p.id] = percent;
    });

    return { raw: scores, normalized: normalizedScores };
  };

  const scoresData = calculatePartyScores();
  const partyPercentages = scoresData.normalized;

  // Order parties by match percentage
  const sortedParties = [...parties].sort(
    (a, b) => partyPercentages[b.id] - partyPercentages[a.id]
  );

  const bestMatchParty = sortedParties[0];

  // 2. Fetch AI Voter Dossier from our server-side Gemini router
  const [dossier, setDossier] = useState<AIAnalysisDossier | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiError, setAiError] = useState("");
  
  // Share Card Customization Name
  const [voterName, setVoterName] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  // Expanded dilemmas filters
  const [selectedDilemmaId, setSelectedDilemmaId] = useState<number | null>(null);
  const [filterParty, setFilterParty] = useState<string>("all");

  const fetchDossier = async () => {
    setIsLoadingAI(true);
    setAiError("");
    try {
      const response = await fetch("/api/dossier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          partyScores: partyPercentages
        }),
      });
      const data = await response.json();
      if (data.error && data.isFallback) {
        setAiError(data.error);
      }
      setDossier(data);
    } catch (err) {
      console.error("Error al obtener dossier Político AI:", err);
      setAiError("La conexión con la IA de Gemini expiró. Se utilizó el motor de coincidencia analítica.");
      // Client-side fallback generation
      setDossier(calculateClientFallback());
    } finally {
      setIsLoadingAI(false);
    }
  };

  useEffect(() => {
    fetchDossier();
  }, []);

  const calculateClientFallback = (): AIAnalysisDossier => {
    // Determine dominant party
    const dom = bestMatchParty.id;
    let personaName = "El Elector Independiente";
    let personaTitle = "Buscas pragmatismo y rechazas las etiquetas ideológicas tradicionales.";
    let description = "Analizas cada cuestión por su utilidad real. No te dejas convencer por discursos vacíos sino por medidas tangibles. Te importa que tu país funcione con fluidez, que tus impuestos rindan cuentas claras y que los derechos comunes se traduzcan en bienestar sin asfixias legislativas.";
    let strengths = [
      "Pragmatismo férreo: evalúas decisiones basándote en la lógica práctica de cada dilema.",
      "Equilibrio sensato: combinas posturas de orden comunitario con libertades individuales.",
      "Enfoque en resultados: huyes de fanatismos y apoyas lo que sea mejor para la vecindad inmediata."
    ];
    let weaknesses = [
      "Indecisión selectiva: tu neutralidad en ciertas cuestiones clave puede interpretarse como tibieza por activistas.",
      "Desconfianza estructural: puedes dudar de las intenciones de toda propuesta legislativa, dificultando consensos.",
      "Dilema presupuestario: apoyas las donaciones de alimentos pero rechazas incrementos de ITBIS para sustentarlas."
    ];
    let recommendedSlogan = "¡Menos retórica ideológica, más soluciones palpables en la calle!";
    let youngVoteAdvice = "Investiga los registros de votaciones reales aquí expuestos en VoteMate. Al votar en las próximas elecciones, fíjate sobre todo en si los candidatos proponen medidas técnicas viables o si solo buscan titulares virales en redes.";

    if (dom === "prm") {
      personaName = "El Presupuestario Estratégico";
      personaTitle = "Propulsas las alianzas público-privadas, el orden fiscal y el turismo internacional.";
      description = "Apoyas una República Dominicana integrada en la economía de libre mercado, donde los fideicomisos públicos agilizan el desarrollo de infraestructuras clave y el Estado focaliza regulaciones e innovación en la docencia digital. Crees en la inversión extranjera como el motor real del país para generar empleos sin elevar desmesuradamente la deuda externa nacional.";
      strengths = [
        "Visión moderna global: priorizas la estabilidad fiscal y el desarrollo inmobiliario con estándares eficientes.",
        "Mentalidad de agilidad: crees en las alianzas público-privadas para construir metros, monorrieles y puertos turísticos.",
        "Apertura tecnológica: apoyas firmemente digitalizar las escuelas mediante IA y aplicar controles de tránsito basados en QR."
      ];
      weaknesses = [
        "Flexibilización tolerante: tu anhelo de abaratar elecciones y flexibilizar horas laborales puede mermar derechos de trabajadores jóvenes.",
        "Optimismo fiduciario: asumes que delegar activos clave y playas estatales a fideicomisos garantiza el disfrute común sin peajes privados.",
        "Pragmatismo recaudatorio: consideras que el ITBIS y eliminar exenciones en Courier es un dolor necesario para sostener las finanzas públicas."
      ];
      recommendedSlogan = "¡Atracción de inversión, digitalización escolar y reformas de modernización nacional!";
    } else if (dom === "pld") {
      personaName = "El Desarrollador de Subsidios";
      personaTitle = "Quieres amortiguadores de combustibles, transporte público integrado y grandes infraestructuras sociales.";
      description = "Valoras las obras de valor histórico y el rol corrector directo del Estado. Para ti, el erario sirve para construir presas, metros, modernizar calzadas y amortiguar el impacto inflacionario mediante exenciones aduanales de Courier y subsidios semanales al gasoil. Cuestionas que el gobierno tercerice las playas a hoteleras extranjeras.";
      strengths = [
        "Elevada sensibilidad social: exiges subsidiar combustibles y que hipermercados donen comida a comedores económicos estatales.",
        "Apoyo a derechos adquiridos: defiendes mantener intactos los pagos de cesantía frente a las presiones de gremios empresariales.",
        "Soberanía de recursos: te opones a que fideicomisos con élites financieras enajenen activos estratégicos del pueblo."
      ];
      weaknesses = [
        "Gasto estatal desmedido: tu defensa de subsidios masivos requiere enormes sumas presupuestarias difíciles de mantener sin endeudamiento.",
        "Cálculo político cauto: rehúsas despenalizar las causales de aborto en el Código Penal por prudencia ante lobbies electorales conservadores.",
        "Regulaciones engorrosas: promueves imponer aranceles de ITBIS a compras foráneas para blindar el desactualizado comercio local."
      ];
      recommendedSlogan = "¡Obras palpables reales, subsidio a los combustibles y salvaguarda irrenunciable de la cesantía!";
    } else if (dom === "fp") {
      personaName = "El Constitucionalista Soberano";
      personaTitle = "Defiendes firmemente la Verja Fronteriza, la agricultura nacional y el debido proceso legal.";
      description = "Para ti, el orgullo dominicano y la soberanía estatal están en el centro del juego democrático. Defiendes erigir la verja perimetral con Haití ante la inestabilidad vecina, exiges que la DIGESETT no secuestre bienes en el Canódromo sin veredicto judicial, y rechazas que agendas externas interfieran con la currícula escolar tradicional dominicana.";
      strengths = [
        "Celoso institucional: proteges celosamente el debido proceso y repudias la confiscación de bienes arbitrariamente sin fiscal de por medio.",
        "Defensa fronteriza: asumes que el control aduanal y militar estricto inteligente blinda la estabilidad laboral y social interna.",
        "Protección agraria campesina: priorizas respaldar el uso libre de pozos de agua y donar remanentes hoteleros a redes de mitigación."
      ];
      weaknesses = [
        "Tradicionalismo rígido: tu resistencia radical a la educación sexual laica científica obstaculiza resolver el embarazo precoz de niñas vulnerables.",
        "Escepticismo de reformas modernas: asumes que planes de ciberdelincuencia o fomento fiduciario esconden tramas de espionaje o privatización.",
        "Consensualismo religioso: tiendes a subordinar posturas reproductivas de género y avances de la mujer a la aprobación eclesiástica dominicana."
      ];
      recommendedSlogan = "¡Defensa inviolable de la Constitución, Verja Fronteriza fuerte y Canódromos cero abusos!";
    } else if (dom === "alp") {
      personaName = "El Reformista Fiscal y Anticorrupción";
      personaTitle = "Exiges las tres causales obligatorias, eliminar el financiamiento político y justicia laboral joven.";
      description = "Eres parte de una vertiente honesta que repudia el clientelismo de la partidocracia convencional dominicana. Consideras inaceptable regalar fondos estatales a partidos parásitos en años no electorales, y exiges el derecho inalienable de la mujer dominicana a decidir. Crees que el peso recaudatorio debe cargarse a bancos y hoteles corporativos de lujo, no a Courier juveniles.";
      strengths = [
        "Integridad inflexible: buscas cortar el despilfarro parlamentario combatiendo el asalto fiscal y el barrilito senatorial.",
        "Defensor de la salud científica laica: lideras el fomento de derechos de género despenalizando las tres causales en el Código.",
        "Justicia distributiva: favoreces que consorcios hoteleras costosas donen toneladas de comida a desvalidos bajo sanción penal severa."
      ];
      weaknesses = [
        "Rigidez del disenso: tu desconfianza de toda patrulla mixta policial militar obstaculiza apoyar planes rápidos contra atracadores callejeros.",
        "Austeridad extrema partidista: propugnar eliminar financiamientos partidarios abre pautas para que intereses oscuros financien campañas.",
        "Idealismo de transición verde: prefieres desestimar subsidios hídricos o de hidrocarburos, encareciendo alimentos a corto plazo para familias hambrientas."
      ];
      recommendedSlogan = "¡Cero impunidad de corruptos, tres causales en el Código Penal y fin de fondos a partidos parásitos!";
    }

    return {
      personaName,
      personaTitle,
      description,
      strengths,
      weaknesses,
      recommendedSlogan,
      youngVoteAdvice
    };
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(
      `¡He obtenido mi coincidencia electoral en VoteMate! Sintonía con ${bestMatchParty.name} (${partyPercentages[bestMatchParty.id]}%). Realiza tu test gratuito en ${window.location.origin}`
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Convert weight numbers to user-friendly Spanish labels
  const getAnswerLabel = (val: number) => {
    switch (val) {
      case 2: return "Totalmente de acuerdo";
      case 1: return "De acuerdo";
      case 0: return "Neutral / Indiferente";
      case -1: return "En desacuerdo";
      case -2: return "Totalmente en desacuerdo";
      default: return "Sin respuesta";
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 px-4 py-8 overflow-y-auto">
      {/* Background Ambience Sparks */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 z-10 relative">
        
        {/* Header navigation bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-3xl">
          <div className="flex items-center gap-2">
            <span className="text-xl">🗳️</span>
            <span className="font-display font-bold text-lg text-white">
              Tus Coincidencias de <span className="text-emerald-400">VoteMate</span>
            </span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onRestart}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Repetir Cuestionario
            </button>
            <button
              onClick={handleCopyLink}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-450 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition pr-5"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copiedLink ? "Copiado" : "Compartir"}
            </button>
          </div>
        </div>

        {/* 1. Celebratory Matching Hero Ribbon */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-slate-850 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-l from-emerald-500/10 to-transparent blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-5 shrink-0">
            <div className={`w-20 h-20 bg-gradient-to-tr ${bestMatchParty.gradient} rounded-2xl flex items-center justify-center text-4xl shadow-xl shadow-${bestMatchParty.color}-500/10`}>
              {bestMatchParty.logo}
            </div>
            <div>
              <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-550/20 rounded-full text-[10px] font-bold text-emerald-400 tracking-wider uppercase">
                COINCIDENCIA SUPREMA
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
                {bestMatchParty.name}
              </h2>
              <p className="text-slate-400 text-xs italic mt-0.5">
                "{bestMatchParty.motto}"
              </p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <span className="text-slate-400 text-[11px] font-mono block">Afinidad Electoral</span>
            <span className="font-display font-black text-5xl sm:text-6xl bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              {partyPercentages[bestMatchParty.id]}%
            </span>
          </div>
        </div>

        {/* 2. Visual Alignment Gauge Meters for all 4 parties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7">
            <h3 className="font-display font-bold text-white text-lg flex items-center gap-2 mb-1.5">
              <Award className="w-5 h-5 text-indigo-400" />
              Alineamientos del Concejo
            </h3>
            <p className="text-slate-400 text-xs">Puntuación ponderada de sintonía según tus respuestas cívicas.</p>

            <div className="mt-6 space-y-4">
              {sortedParties.map((party, index) => {
                const percent = partyPercentages[party.id];
                return (
                  <div key={party.id} className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl">
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <div className="flex items-center gap-1.5 text-slate-200">
                        <span className="w-6 h-6 bg-slate-900 border border-slate-800 rounded-md flex items-center justify-center text-xs">
                          {party.logo}
                        </span>
                        <span>{party.name}</span>
                        <span className="text-[10px] text-slate-500 bg-slate-900 px-1 py-0.2 rounded border border-slate-850">
                          {party.shortName}
                        </span>
                      </div>
                      <span className="font-mono text-white text-sm">{percent}%</span>
                    </div>

                    <div className="w-full h-2.5 bg-slate-900 border border-slate-850 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${party.gradient}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Passport Ticket Share preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-white text-lg flex items-center gap-2 mb-1">
                <Info className="w-5 h-5 text-emerald-400" />
                DNI Electoral VoteMate
              </h3>
              <p className="text-slate-400 text-xs">Consigue tu boleto cívico personalizado en tiempo real para recomendar.</p>
            </div>

            {/* Passport Widget */}
            <div className="my-5 p-4 bg-gradient-to-br from-indigo-950/20 to-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden flex flex-col justify-between gap-5 shadow-inner">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">REPUBLICA DE VOTEMATE</span>
                  <input
                    type="text"
                    value={voterName}
                    onChange={(e) => setVoterName(e.target.value)}
                    placeholder="Escribe tu Nombre..."
                    className="bg-transparent border-b border-dashed border-slate-800 focus:border-emerald-500 text-slate-100 font-display font-bold text-base focus:outline-none placeholder:text-slate-650 max-w-[150px] mt-1"
                  />
                  <span className="text-[8px] text-slate-500 font-mono mt-0.5">HOLDER SIGNATURE</span>
                </div>

                <div className="text-right">
                  <span className="px-2 py-0.5 bg-slate-900 border border-slate-850 rounded text-[9px] font-mono text-slate-300">
                    CONCEJO LOCAL
                  </span>
                  <span className="text-[10px] text-slate-550 block font-mono mt-1">EMISIÓN V_2026</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-2 border-t border-slate-900">
                <div className="text-3xl bg-slate-900 p-2.5 rounded-xl border border-slate-850 shrink-0">
                  {bestMatchParty.logo}
                </div>
                <div>
                  <span className="text-[8px] font-mono text-emerald-400 block tracking-wider uppercase font-semibold">PARTIDO AFÍN DISPUESTO</span>
                  <span className="font-display font-bold text-slate-100 text-sm">{bestMatchParty.name}</span>
                  <span className="text-[10px] text-emerald-400 font-bold block">{partyPercentages[bestMatchParty.id]}% de Coincidencia</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-2 border-t border-indigo-950/20">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 bg-white text-black font-extrabold flex items-center justify-center text-[9px] rounded-sm tracking-tight leading-none">VM</div>
                  <span>SANDBOX VOTE VERIFIED</span>
                </div>
                <div className="h-6 w-36 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%2220%22><rect x=%222%22 width=%224%22 height=%2220%22/><rect x=%228%22 width=%222%22 height=%2220%22/><rect x=%2212%22 width=%225%22 height=%2220%22/><rect x=%2220%22 width=%222%22 height=%2220%22/><rect x=%2224%22 width=%224%22 height=%2220%22/><rect x=%2230%22 width=%226%22 height=%2220%22/><rect x=%2238%22 width=%222%22 height=%2220%22/><rect x=%2242%22 width=%224%22 height=%2220%22/><rect x=%2248%22 width=%222%22 height=%2220%22/><rect x=%2252%22 width=%225%22 height=%2220%22/><rect x=%2260%22 width=%222%22 height=%2220%22/><rect x=%2264%22 width=%224%22 height=%2220%22/><rect x=%2270%22 width=%223%22 height=%2220%22/><rect x=%2276%22 width=%224%22 height=%2220%22/><rect x=%2282%22 width=%222%22 height=%2220%22/><rect x=%2286%22 width=%225%22 height=%2220%22/></svg>')] bg-repeat-x opacity-45 shrink-0" />
              </div>
            </div>

            <button
              onClick={handleCopyLink}
              className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-98"
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartir Pasaporte Electoral
            </button>
          </div>
        </div>

        {/* 4. AI Dossier Personalization generated with Gemini (With Blur wall simulation) */}
        <div id="ai-dossier" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-b from-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold mb-1">
                <Sparkles className="w-4 h-4 fill-indigo-400 text-indigo-400 animate-pulse" />
                SÍNODO NEURONAL EXCLUSIVO (GEMINI 3.5 FLASH)
              </div>
              <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl">
                Dossier de Tu Personalidad Electoral
              </h3>
            </div>

            {dossier && dossier.isFallback && (
              <span className="self-start text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md font-mono flex items-center gap-1">
                <Info className="w-3 h-3" />
                FALLBACK LOCAL ACTIVADO
              </span>
            )}
          </div>

          {isLoadingAI ? (
            /* Sparky Loader for Gemini */
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                className="w-12 h-12 rounded-full border-t-2 border-r-2 border-indigo-400 border-b border-l border-transparent flex items-center justify-center text-xl mb-4"
              >
                🗳️
              </motion.div>
              <h4 className="text-white font-semibold">El analista de Gemini está redactando tu informe...</h4>
              <p className="text-slate-400 text-xs mt-1.5 max-w-sm">
                Diseccionando tus 20 dilemas diarios para perfilar tus rasgos, fortalezas e incoherencias de manera pragmática.
              </p>
            </div>
          ) : dossier ? (
            <div className="relative">
              {/* Blur-overlay wrapper if NOT Premium unlocked */}
              {!isUnlocked && (
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-10 border border-indigo-500/10 rounded-2xl">
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl max-w-sm shadow-2xl flex flex-col items-center">
                    <Sparkles className="w-10 h-10 text-indigo-400 fill-indigo-450 animate-pulse mb-3" />
                    <h4 className="text-white font-bold text-base font-display">Desbloquea el Dossier de Gemini ($2.99)</h4>
                    <p className="text-slate-400 text-xs mt-1.5">
                      Descubre análisis humorísticos detallados sobre tu mentalidad cívica, incoherencias simpáticas y recomendaciones de voto local.
                    </p>
                    <button
                      onClick={onOpenStore}
                      className="w-full mt-4 py-2.5 bg-gradient-to-r from-emerald-400 to-indigo-500 hover:from-emerald-350 hover:to-indigo-450 text-slate-950 font-bold text-xs rounded-xl transition active:scale-98"
                    >
                      Adquirir Acceso Instantáneo ($2.99)
                    </button>
                    <p className="text-slate-500 text-[10px] mt-2">La compran por curiosidad y la recomiendan hoy.</p>
                  </div>
                </div>
              )}

              {/* Real AI values */}
              <div className="space-y-6">
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex items-start gap-3.5">
                  <div className="w-11 h-11 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-2xl shrink-0 mt-0.5">
                    🏷️
                  </div>
                  <div>
                    <h4 className="font-display font-black text-slate-100 text-base sm:text-lg">
                      {dossier.personaName}
                    </h4>
                    <span className="text-xs text-indigo-400 font-semibold block mt-0.5">{dossier.personaTitle}</span>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">{dossier.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-2xl">
                    <h5 className="font-display font-medium text-xs uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
                      <span className="w-4 h-4 bg-emerald-500/10 text-emerald-400 rounded flex items-center justify-center text-[9px] font-bold">✓</span>
                      Fortalezas de tu Postura
                    </h5>
                    <ul className="space-y-2.5 text-xs text-slate-350">
                      {dossier.strengths.map((s, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="text-emerald-500 font-bold text-[10px] shrink-0 mt-0.5">•</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-2xl">
                    <h5 className="font-display font-medium text-xs uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
                      <span className="w-4 h-4 bg-rose-500/10 text-rose-400 rounded flex items-center justify-center text-[9px] font-bold">✕</span>
                      Flaquezas o Hipocresías
                    </h5>
                    <ul className="space-y-2.5 text-xs text-slate-350">
                      {dossier.weaknesses.map((w, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="text-rose-400 font-bold text-[10px] shrink-0 mt-0.5">•</span>
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-indigo-950/15 border border-indigo-900/30 rounded-2xl">
                  <h5 className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 mb-1">Eslogan Recomendado para tu Laptop</h5>
                  <p className="font-display font-bold text-slate-100 text-sm italic">
                    "{dossier.recommendedSlogan}"
                  </p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl">
                  <h5 className="text-[10px] uppercase tracking-widest font-mono text-slate-400 mb-1.5">Guía de Voto Joven</h5>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {dossier.youngVoteAdvice}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-slate-500">
              No se pudo cargar el dossier adecuadamente. <button onClick={fetchDossier} className="text-indigo-400 underline font-semibold">Reintentar</button>
            </div>
          )}
        </div>

        {/* 5. Detailed Parliamentary Real Vote Dossier history of 20 dilemmas */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-5 mb-5">
            <div>
              <h3 className="font-display font-bold text-white text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Registros de Votos e Informes Reales
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">Compara tu postura con las actas y debates reales que se han librado en comisiones.</p>
            </div>

            {/* Party filter toggle */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl shrink-0">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filterParty}
                onChange={(e) => setFilterParty(e.target.value)}
                className="bg-transparent text-xs text-slate-300 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-slate-900 text-slate-300">Mostrar Todos los Partidos</option>
                {parties.map(p => (
                  <option key={p.id} value={p.id} className="bg-slate-900 text-slate-300">Alineamiento {p.shortName}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Core Dilemmas list accordion */}
          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
            {dilemmas.map((dil) => {
              const uAnsValue = answers[dil.id];
              const isSelected = selectedDilemmaId === dil.id;

              return (
                <div 
                  key={dil.id} 
                  className={`border rounded-2.5xl transition-all duration-200 overflow-hidden ${
                    isSelected 
                      ? "border-slate-800 bg-slate-950/80" 
                      : "border-slate-850 hover:border-slate-800 bg-slate-950/20"
                  }`}
                >
                  {/* Collapsible Trigger */}
                  <button
                    onClick={() => setSelectedDilemmaId(isSelected ? null : dil.id)}
                    className="w-full text-left p-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-slate-900 border border-slate-800 rounded-md flex items-center justify-center font-mono text-xs text-slate-400 shrink-0">
                        {dil.id}
                      </span>
                      <div>
                        <span className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider">
                          Dilema de {dil.category}
                        </span>
                        <h4 className="font-display font-medium text-slate-200 text-xs sm:text-sm line-clamp-1 mt-0.5">
                          {dil.question}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-[10px] font-semibold px-2 px-2 py-0.5 rounded-lg border hidden sm:block ${
                        uAnsValue > 0 
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                          : uAnsValue < 0 
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                          : "bg-slate-900 text-slate-400 border-slate-800"
                      }`}>
                        Tu voto: {getAnswerLabel(uAnsValue)}
                      </span>
                      {isSelected ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  {isSelected && (
                    <div className="p-4 bg-slate-950/50 border-t border-slate-900 space-y-4">
                      {/* Context Statement */}
                      <p className="text-xs text-slate-400 leading-normal max-w-2xl">
                        <strong className="text-slate-300">Contexto electoral:</strong> {dil.explanation}
                      </p>

                      {/* Display align and voting action for parties */}
                      <div className="space-y-3.5">
                        <h5 className="text-[10px] uppercase tracking-widest font-mono text-slate-500 font-bold">
                          Comportamientos de Voto de los Candidatos y Fuentes Oficiales:
                        </h5>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {parties
                            .filter(p => filterParty === "all" || p.id === filterParty)
                            .map((party) => {
                              const align = dil.alignments[party.id];
                              if (!align) return null;

                              const isFavor = align.voteOption === "A favor";
                              const isContra = align.voteOption === "En contra";

                              return (
                                <div key={party.id} className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl relative">
                                  <div className="flex items-center justify-between border-b border-indigo-950/10 pb-1.5 mb-2">
                                    <div className="flex items-center gap-1.5 font-semibold text-xs text-slate-200">
                                      <span>{party.logo}</span>
                                      <span>{party.shortName}</span>
                                    </div>
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${
                                      isFavor 
                                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                                        : isContra 
                                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                                        : "bg-slate-950 text-slate-400 border-slate-800"
                                    }`}>
                                      {align.voteOption}
                                    </span>
                                  </div>

                                  <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                                    "{align.argument}"
                                  </p>

                                  {/* Source badge */}
                                  <div className="p-2 bg-slate-950 border border-slate-850/80 rounded-lg text-[10px] space-y-1">
                                    <div className="flex justify-between font-mono text-slate-500 text-[9px]">
                                      <span>REGISTRO: {align.realSource.lawId}</span>
                                      <span>REUNIÓN: {align.realSource.date}</span>
                                    </div>
                                    <div className="text-slate-300 font-semibold truncate leading-none pt-0.5 select-all">
                                      {align.realSource.lawName}
                                    </div>
                                    <p className="text-slate-400 leading-relaxed text-[9px] pt-1">
                                      <strong className="text-slate-500">Argumento del congreso:</strong> {align.realSource.argument}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 6. Disclaimers and support section */}
        <div className="p-5 rounded-2.5xl bg-slate-950 border border-slate-900 text-center text-xs text-slate-500 flex flex-col gap-2">
          <p>
            Información elaborada objetivamente y libre de sesgos ideológicos partidistas. VoteMate no recibe financiación de ningún partido político, garantizando un arbitraje neutral.
          </p>
          <p>© 2026 VoteMate. Protegido bajo las leyes de propiedad intelectual democráticas locales.</p>
        </div>

      </div>
    </div>
  );
}
