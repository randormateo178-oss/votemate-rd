import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
        console.log("Integración con Gemini inicializada exitosamente.");
      } catch (err) {
        console.error("Error al inicializar cliente de GoogleGenAI:", err);
        aiClient = null;
      }
    } else {
      console.warn("GEMINI_API_KEY no configurado en entorno. Se usará el motor fallback offline.");
    }
  }
  return aiClient;
}

// Fallback algorithm that generates excellent, tailored dossier data if API key is not present
function getLocalFallbackDossier(answers: { [key: string]: number }, scores: { [key: string]: number }): any {
  // Determine dominant party
  let maxScore = -Infinity;
  let dominantParty = "prm";
  for (const [pId, pScore] of Object.entries(scores)) {
    if (pScore > maxScore) {
      maxScore = pScore;
      dominantParty = pId;
    }
  }

  // Calculate generic traits
  const countAgreements = Object.values(answers).filter(v => v > 0).length;
  const countDisagreements = Object.values(answers).filter(v => v < 0).length;
  const countNeutrals = Object.values(answers).filter(v => v === 0).length;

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

  if (dominantParty === "prm") {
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
  } else if (dominantParty === "pld") {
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
  } else if (dominantParty === "fp") {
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
  } else if (dominantParty === "alp") {
    personaName = "El Reformista Fiscal y Anticorrupción";
    personaTitle = "Exiges las tres causales obligatorias, eliminar el financiamiento político y justicia laboral joven.";
    description = "Eres parte de una vertiente honesta que repudia el clientelismo de la partidocracia convencional dominicana. Consideras inaceptable regalar fondos estatales a partidos parásitos en años no electorales, y exiges el derecho inalienable de la mujer dominicana a decidir. Crees que el peso recaudatorio debe cargarse a bancos y hoteles corporativos de lujo, no a Courier de consumo juvenil.";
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
    youngVoteAdvice,
    isFallback: true
  };
}

// REST API for AI Dossier Generation
app.post("/api/dossier", async (req, res) => {
  const { answers, partyScores } = req.body;

  if (!answers || !partyScores) {
    return res.status(400).json({ error: "Datos de usuario ausentes (answers, partyScores requidos)." });
  }

  const ai = getGeminiClient();

  // If there is no client configured, immediately return the offline calculation engine's output
  if (!ai) {
    const fallbackData = getLocalFallbackDossier(answers, partyScores);
    return res.json(fallbackData);
  }

  try {
    // Generate context prompt for Gemini
    const prompt = `Analiza las respuestas de un votante joven a los dilemas cotidianos de la aplicación VoteMate para determinar su perfil y personalidad de votante adapted to Dominican Republic's voting landscape. 
Su puntaje de coincidencia ponderado calculado para cada partido dominicano es:
- Partido Revolucionario Moderno (PRM): ${partyScores.prm || 0}%
- Partido de la Liberación Dominicana (PLD): ${partyScores.pld || 0}%
- Fuerza del Pueblo (FP): ${partyScores.fp || 0}%
- Alianza País (ALPAIS): ${partyScores.alp || 0}%

El usuario ha contestado las respuestas a varias de las preguntas (valor entre -2 para Muy en Desacuerdo y +2 para Muy de Acuerdo):
${JSON.stringify(answers, null, 2)}

Genera un informe súper detallado, divertido pero riguroso, adaptado para jóvenes de 18-28 años que no entienden de teorías pesadas de política de la República Dominicana pero desean votar informados. Evita usar la jerga rígida y aburrida de siempre de 'votas a la extrema izquierda/derecha'. En su lugar, usa un lenguaje fresco, dinámico, perspicaz e ingenioso adaptado a los dominicanismos y dilemas de actualidad planteados (cesantía, ley mordaza, compras courier de menos de 200 USD, 4% de minerd, etc.).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Eres el analista político número uno, experto en explicar dilemas con humor ingenioso y rigurosidad extrema para millennials y centennials. Devuelve la personalidad en formato JSON estructurado rígido. No uses sesgos, analiza de verdad lo que indica el resultado de sus respuestas cotidianas en forma de perfil.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["personaName", "personaTitle", "description", "strengths", "weaknesses", "recommendedSlogan", "youngVoteAdvice"],
          properties: {
            personaName: {
              type: Type.STRING,
              description: "Un apodo llamativo e ingenioso en español (ej. 'El Ecologista Pragmático', 'El Libertario de Cafetería', 'El Centinela del Decoro')."
            },
            personaTitle: {
              type: Type.STRING,
              description: "Una frase corta que sintetice su actitud política principal en español."
            },
            description: {
              type: Type.STRING,
              description: "Un párrafo de unas 100 palabras detallando a fondo su forma de ver el dinero público, la convivencia, la tecnología y el orden social basándose en lo que respondió."
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de exactamente 3 puntos fuertes lógicos de su cosmovisión política."
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de exactamente 3 hipocresías ingeniosas, contradicciones o puntos débiles divertidos pero reales de su perfil."
            },
            recommendedSlogan: {
              type: Type.STRING,
              description: "Un eslogan humorístico y potente que este votante pegaría en su portátil o carpeta escolar."
            },
            youngVoteAdvice: {
              type: Type.STRING,
              description: "Consejo práctico sin sesgos de en qué debates específicos e iniciativas locales debería fijarse el próximo mes para decidir con cabeza."
            }
          }
        }
      }
    });

    if (response.text) {
      const parsedData = JSON.parse(response.text.trim());
      return res.json({ ...parsedData, isFallback: false });
    } else {
      throw new Error("Respuesta de Gemini vacía.");
    }
  } catch (error) {
    console.error("Error llamando a Gemini:", error);
    // Graceful fallback to avoid breaking user experience
    const fallbackData = getLocalFallbackDossier(answers, partyScores);
    return res.json({ ...fallbackData, error: "Servicio AI temporalmente fuera de línea, se usó motor de coincidencia analítica de VoteMate." });
  }
});

// Configure Vite or Static server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite cargado en modo de desarrollo.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Servidor Express sirviendo bundle estático en puerto 3000.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VoteMate backend activo en la dirección: http://localhost:${PORT}`);
  });
}

startServer();
