import type { Project } from './types';

// Sources : README du dépôt privé Agent-Conversationnel et
// backend/data/resultats_60_scenarios.csv (60 scénarios par architecture).
export const project: Project = {
  slug: 'agent-conversationnel-outils',
  order: 2.5,
  category: 'genai',
  year: '2026',
  title: { fr: 'Agent conversationnel à outils', en: 'Tool-using conversational agent' },
  context: {
    fr: 'Projet de TALN en binôme (avec Mustapha Hamdaoui Alaoui) · EMSI Rabat (5e année)',
    en: 'NLP course, pair project (with Mustapha Hamdaoui Alaoui) · EMSI Rabat (5th year)',
  },
  problem: {
    fr: "Aider un étudiant (données fictives) pour son emploi du temps, ses notes, le règlement, les salles et les messages, en français et en darija, sans qu'aucune action parte sans son accord.",
    en: 'Help a student (fictional data) with timetable, grades, rules, rooms and messages, in French and Darija, with no action taken without their approval.',
  },
  did: {
    fr: 'Application web FastAPI + LangGraph + React avec un LLM local (Ollama, qwen3:8b) et comparaison de deux architectures : ReAct et « plan puis exécution ».',
    en: 'FastAPI + LangGraph + React web app with a local LLM (Ollama, qwen3:8b), comparing two architectures: ReAct and plan-then-execute.',
  },
  result: {
    fr: 'Sur 60 scénarios : 37 réussis avec ReAct (4,8 s en moyenne) contre 34 avec « plan puis exécution » (7,6 s).',
    en: 'On 60 scenarios: ReAct passed 37 (4.8 s on average) versus 34 for plan-then-execute (7.6 s).',
  },
  stack: ['Python', 'FastAPI', 'LangGraph', 'Ollama', 'SQLite', 'React', 'TypeScript', 'Tailwind CSS', 'pytest'],
  images: [
    {
      src: '/images/projets/agent-conversationnel-outils-cover.webp',
      width: 1600,
      height: 900,
      alt: {
        fr: "Visuel de présentation : AGENT CONVERSATIONNEL (Conversation & trace des outils, Évaluation : ReAct contre plan)",
        en: "Project overview visual: AGENT CONVERSATIONNEL (screens: Conversation & trace des outils, Évaluation : ReAct contre plan)",
      },
    },
    {
      src: '/images/projets/agent-conversation.webp',
      width: 1280,
      height: 631,
      alt: {
        fr: "Interface de l'agent : question sur l'emploi du temps, réponse et trace des outils appelés (architecture ReAct)",
        en: "Agent interface: timetable question, answer and trace of the tools called (ReAct architecture)",
      },
    },
    {
      src: '/images/projets/agent-evaluation.webp',
      width: 1280,
      height: 631,
      alt: {
        fr: "Page Évaluation : comparaison ReAct contre « plan puis exécution » sur 60 scénarios",
        en: "Evaluation page: ReAct versus plan-then-execute over 60 scenarios",
      },
    },
  ],
  details: {
    problem: {
      fr: "Un agent qui agit (réserver, annuler, envoyer) doit choisir le bon outil, refuser le hors-périmètre et demander confirmation avant d'agir.",
      en: 'An agent that acts (book, cancel, send) has to pick the right tool, refuse out-of-scope requests and ask for confirmation before acting.',
    },
    data: {
      fr: ['Base SQLite d’une école fictive, régénérée avec une graine fixe', '60 scénarios d’évaluation, en français et en darija / arabizi'],
      en: ['SQLite database of a fictional school, rebuilt with a fixed seed', '60 evaluation scenarios, in French and Darija / Arabizi'],
    },
    approach: {
      fr: [
        'Architecture A (ReAct) : le modèle choisit ses outils pas à pas',
        'Architecture B : un planificateur fixe les outils, un exécuteur traite chaque étape, un rédacteur répond',
        "Détection d'intention en amont et confirmation de l'étudiant avant toute action",
        'Interface qui affiche la trace des appels d’outils et la page d’évaluation',
      ],
      en: [
        'Architecture A (ReAct): the model picks its tools step by step',
        'Architecture B: a planner fixes the tools, an executor runs each step, a writer answers',
        'Intent detection up front and student confirmation before any action',
        'Interface showing the tool-call trace and an evaluation page',
      ],
    },
    results: {
      fr: ['Taux de succès : 62 % (ReAct) contre 57 % (plan puis exécution), sur 60 scénarios', 'Temps moyen par scénario : 4,8 s contre 7,6 s'],
      en: ['Success rate: 62% (ReAct) vs 57% (plan-then-execute), over 60 scenarios', 'Average time per scenario: 4.8 s vs 7.6 s'],
    },
    improve: {
      fr: ['Compléter l’évaluation automatique (règles et mots-clés) par une vérification manuelle', 'Persister l’historique des conversations et isoler les données par session'],
      en: ['Complement the rule and keyword based evaluation with manual checks', 'Persist conversation history and isolate data per session'],
    },
  },
};
