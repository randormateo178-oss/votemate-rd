export interface RealVoteSource {
  lawId: string;
  lawName: string;
  voteOption: "A favor" | "En contra" | "Abstención" | "No presentado";
  argument: string;
  date: string;
}

export interface DilemmaPartyAlignment {
  score: number; // -2 (Extremely Against) to +2 (Extremely Supportive)
  voteOption: "A favor" | "En contra" | "Abstención";
  argument: string;
  realSource: RealVoteSource;
}

export interface Dilemma {
  id: number;
  question: string;
  category: string;
  explanation: string;
  alignments: {
    [partyId: string]: DilemmaPartyAlignment;
  };
}

export interface Party {
  id: string;
  name: string;
  shortName: string;
  description: string;
  color: string; // Tailwind class color
  gradient: string; // Tailwind gradient
  textColor: string;
  logo: string; // Visual symbol or character
  ideology: string; // Young-friendly ideology name
  motto: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: { [key: number]: number }; // questionId -> weight (-2 to +2)
  isCompleted: boolean;
}

export interface AIAnalysisDossier {
  personaName: string;
  personaTitle: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommendedSlogan: string;
  youngVoteAdvice: string;
}
