
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STAGES = [
  {
    id: 1, name: "A1 · Beginner", subtitle: "Build your first conversations",
    color: "#287fe5", icon: "🌱",
    topics: ["Greetings","Introductions","Numbers 1–20","Countries & languages","Family","People","Classroom","Everyday objects","Colours","Days & months","Time","Food basics","Drinks","At a café","At a restaurant","Fruit","Vegetables","Animals","Pets","Home","Rooms","Furniture","Clothes","Weather","Seasons","Body parts","Feelings","Daily routine","Common verbs","Present tense","Places in town","Directions","Transport","Shopping","Prices","Work & study","Hobbies","Sports","Likes & dislikes","Questions","Negatives","Adjectives","Possessives","Articles","Plural nouns","Short messages","Making plans","At the market","Review 1","A1 checkpoint"]
  },
  {
    id: 2, name: "A2 · Elementary", subtitle: "Handle everyday situations",
    color: "#16a085", icon: "🧭",
    topics: ["Past weekend","Yesterday","Childhood","Travel plans","At the airport","At the hotel","City travel","Getting around","Ordering food","Cooking","Health basics","At the pharmacy","Appointments","The house","Household chores","Work life","Job descriptions","School subjects","Technology","Phone & internet","Entertainment","Music & films","Sports & fitness","Nature","Environment","Town services","Post office","Banking","Clothing sizes","Shopping problems","Comparisons","Future plans","Going to + infinitive","Reflexive verbs","Frequency","Weather forecast","Invitations","Making arrangements","Giving advice","Imperatives","Object pronouns","Prepositions","Connectors","Short stories","Emails","Travel problems","Experiences","Review 2","A2 checkpoint"]
  },
  {
    id: 3, name: "B1 · Intermediate", subtitle: "Speak with more independence",
    color: "#8b69d8", icon: "🚀",
    topics: ["Life experiences","Life milestones","Memories","Narrating events","Imperfect vs preterite","Future ambitions","Career paths","Workplace conversations","Education systems","Learning languages","News & media","Social networks","Relationships","Personality","Emotions in depth","Healthy habits","Medical visits","Food culture","Traditions","Festivals","Travel stories","Cultural differences","City life","Rural life","Environment issues","Climate action","Technology at work","Science","Inventions","Problem solving","Giving opinions","Agreeing & disagreeing","Making suggestions","Conditional basics","Subjunctive introduction","Relative clauses","Reported speech","Passive voice","Formal requests","Complaints","Debates","Book & film reviews","Presentations","Job interviews","Formal emails","News reports","Long conversations","Review 3","B1 checkpoint","B1 speaking challenge"]
  },
  {
    id: 4, name: "B2 · Upper intermediate", subtitle: "Express nuance and defend ideas",
    color: "#df8a32", icon: "🎓",
    topics: ["Complex opinions","Debating society","Politics & citizenship","Economics","Business strategy","Negotiations","Leadership","Professional meetings","Project management","Research","Academic life","Higher education","Media literacy","Journalism","Advertising","Consumer behaviour","Globalisation","Migration","Cultural identity","Art & architecture","Literature","Cinema analysis","History & heritage","Ethics","Law & justice","Healthcare systems","Psychology","Climate policy","Energy","Urban planning","Innovation","Artificial intelligence","Digital privacy","Science communication","Advanced storytelling","Hypothetical situations","Advanced subjunctive","Compound tenses","Passive constructions","Idiomatic language","Collocations","Register & tone","Persuasive writing","Formal reports","Critical reviews","Panel discussions","Impromptu speaking","Review 4","B2 checkpoint","B2 fluency challenge"]
  },
  {
    id: 5, name: "C1 · Advanced", subtitle: "Communicate precisely and naturally",
    color: "#c45d88", icon: "🏆",
    topics: ["Abstract ideas","Philosophy","Human behaviour","Social change","International relations","Public policy","Macroeconomics","Corporate culture","Entrepreneurship","Strategic communication","Academic argument","Research methodology","Literary analysis","Rhetorical devices","Regional language","Idioms in context","Subtle distinctions","Humour & irony","Metaphor","Persuasion","Diplomacy","Conflict resolution","Ethical dilemmas","Legal language","Medical communication","Environmental futures","Technology ethics","AI & society","Media discourse","Political discourse","Historical interpretation","Cultural criticism","Advanced negotiation","Executive presentations","Academic essays","Policy briefs","Editorial writing","Complex interviews","Spontaneous debate","Nuanced agreement","Hedging & emphasis","Cohesion & style","Precision vocabulary","Pronunciation clinic","Listening mastery","Reading mastery","Integrated skills","Review 5","C1 checkpoint","Final Spanish challenge"]
  }
];

const BANKS = {
  greetings: [
    ["hola","hello","👋"],["adiós","goodbye","👋"],["gracias","thank you","🙏"],
    ["por favor","please","🤲"],["perdón","sorry / excuse me","🙇"],
    ["buenos días","good morning","🌅"],["buenas tardes","good afternoon","☀️"],
    ["buenas noches","good evening / night","🌙"],["de nada","you're welcome","😊"],
    ["hasta luego","see you later","👋"]
  ],
  introductions: [
    ["nombre","name","🪪"],["me llamo","my name is","🙋"],["soy","I am","🙂"],
    ["eres","you are","👤"],["mucho gusto","nice to meet you","🤝"],
    ["¿cómo?","how?","❓"],["¿qué?","what?","❓"],["sí","yes","✅"],
    ["no","no","❌"],["también","also","➕"]
  ],
  numbers: [
    ["uno","one","1️⃣"],["dos","two","2️⃣"],["tres","three","3️⃣"],
    ["cuatro","four","4️⃣"],["cinco","five","5️⃣"],["seis","six","6️⃣"],
    ["siete","seven","7️⃣"],["ocho","eight","8️⃣"],["nueve","nine","9️⃣"],
    ["diez","ten","🔟"]
  ],
  countries: [
    ["España","Spain","🇪🇸"],["México","Mexico","🇲🇽"],["India","India","🇮🇳"],
    ["Francia","France","🇫🇷"],["Italia","Italy","🇮🇹"],["Inglaterra","England","🇬🇧"],
    ["país","country","🌍"],["idioma","language","🗣️"],["español","Spanish","🇪🇸"],
    ["inglés","English","🇬🇧"]
  ],
  people: [
    ["persona","person","🧑"],["hombre","man","👨"],["mujer","woman","👩"],
    ["niño","boy / child","🧒"],["amiga","female friend","👭"],
    ["familia","family","👨‍👩‍👧"],["madre","mother","👩"],
    ["padre","father","👨"],["estudiante","student","🎓"],["profesor","teacher","🧑‍🏫"]
  ],
  classroom: [
    ["libro","book","📘"],["cuaderno","notebook","📓"],["lápiz","pencil","✏️"],
    ["bolígrafo","pen","🖊️"],["mesa","table","🪑"],["silla","chair","🪑"],
    ["papel","paper","📄"],["clase","class","🏫"],["pregunta","question","❓"],
    ["respuesta","answer","💡"]
  ],
  objects: [
    ["teléfono","phone","📱"],["llave","key","🔑"],["bolso","bag","👜"],
    ["reloj","watch","⌚"],["puerta","door","🚪"],["ventana","window","🪟"],
    ["coche","car","🚗"],["foto","photo","📷"],["vaso","glass","🥛"],
    ["mesa","table","🪑"]
  ],
  colours: [
    ["rojo","red","🔴"],["azul","blue","🔵"],["verde","green","🟢"],
    ["amarillo","yellow","🟡"],["negro","black","⚫"],["blanco","white","⚪"],
    ["rosa","pink","🌸"],["naranja","orange","🟠"],["marrón","brown","🟤"],
    ["gris","grey","🩶"]
  ],
  time: [
    ["lunes","Monday","📅"],["martes","Tuesday","📅"],["miércoles","Wednesday","📅"],
    ["jueves","Thursday","📅"],["viernes","Friday","📅"],["sábado","Saturday","📅"],
    ["domingo","Sunday","📅"],["hoy","today","☀️"],["mañana","tomorrow / morning","🌄"],
    ["ayer","yesterday","🗓️"]
  ],
  food: [
    ["agua","water","💧"],["pan","bread","🍞"],["leche","milk","🥛"],
    ["manzana","apple","🍎"],["arroz","rice","🍚"],["queso","cheese","🧀"],
    ["pollo","chicken","🍗"],["pescado","fish","🐟"],["café","coffee","☕"],
    ["fruta","fruit","🍇"]
  ],
  drinks: [
    ["agua","water","💧"],["leche","milk","🥛"],["café","coffee","☕"],
    ["té","tea","🍵"],["zumo","juice","🧃"],["refresco","soft drink","🥤"],
    ["bebida","drink","🥛"],["caliente","hot","🔥"],["frío","cold","🧊"],
    ["vaso","glass","🥛"]
  ],
  home: [
    ["casa","house","🏠"],["puerta","door","🚪"],["ventana","window","🪟"],
    ["mesa","table","🪑"],["silla","chair","🪑"],["cama","bed","🛏️"],
    ["cocina","kitchen","🍳"],["baño","bathroom","🛁"],["llave","key","🔑"],
    ["habitación","room","🚪"]
  ],
  places: [
    ["escuela","school","🏫"],["tienda","shop","🏬"],["hospital","hospital","🏥"],
    ["banco","bank","🏦"],["parque","park","🌳"],["estación","station","🚉"],
    ["biblioteca","library","📚"],["restaurante","restaurant","🍽️"],
    ["mercado","market","🛒"],["oficina","office","🏢"]
  ],
  verbs: [
    ["ser","to be (identity)","🪪"],["estar","to be (state/location)","📍"],
    ["tener","to have","🤲"],["hacer","to do / make","🛠️"],["ir","to go","🚶"],
    ["venir","to come","👣"],["comer","to eat","🍽️"],["beber","to drink","🥤"],
    ["hablar","to speak","💬"],["vivir","to live","🏡"]
  ],
  adjectives: [
    ["grande","big","🐘"],["pequeño","small","🐭"],["bonito","pretty","🌸"],
    ["rápido","fast","🏎️"],["lento","slow","🐢"],["fácil","easy","✅"],
    ["difícil","difficult","🧩"],["nuevo","new","✨"],["viejo","old","🕰️"],
    ["feliz","happy","😄"]
  ],
  travel: [
    ["viaje","trip","🧳"],["avión","airplane","✈️"],["tren","train","🚆"],
    ["autobús","bus","🚌"],["billete","ticket","🎫"],["pasaporte","passport","🛂"],
    ["maleta","suitcase","🧳"],["hotel","hotel","🏨"],["playa","beach","🏖️"],
    ["mapa","map","🗺️"]
  ],
  nature: [
    ["árbol","tree","🌳"],["flor","flower","🌷"],["montaña","mountain","⛰️"],
    ["río","river","🏞️"],["mar","sea","🌊"],["cielo","sky","🌤️"],
    ["lluvia","rain","🌧️"],["viento","wind","💨"],["tierra","earth","🌍"],
    ["animal","animal","🐾"]
  ],
  study: [
    ["libro","book","📘"],["cuaderno","notebook","📓"],["lápiz","pencil","✏️"],
    ["pregunta","question","❓"],["respuesta","answer","💡"],["idioma","language","🗣️"],
    ["palabra","word","🔤"],["frase","sentence","💬"],["examen","exam","📝"],
    ["aprendizaje","learning","🧠"]
  ],
  body: [
    ["cabeza","head","🙂"],["mano","hand","✋"],["ojo","eye","👁️"],
    ["nariz","nose","👃"],["boca","mouth","👄"],["brazo","arm","💪"],
    ["pierna","leg","🦵"],["pie","foot","🦶"],["cara","face","😊"],
    ["cuerpo","body","🧍"]
  ],
  animals: [
    ["perro","dog","🐕"],["gato","cat","🐈"],["pájaro","bird","🐦"],
    ["caballo","horse","🐎"],["pez","fish","🐟"],["vaca","cow","🐄"],
    ["conejo","rabbit","🐇"],["ratón","mouse","🐁"],["león","lion","🦁"],
    ["oso","bear","🐻"]
  ]
};

const ICONS = ["🦊","🐼","🦉","🐯","🐸","🐙","🐨","🦋"];
const STORAGE_KEY = "lingua-data-v2";

const defaultData = {
  xp: 0, gems: 100, hearts: 5, streak: 0, completed: [],
  words: [], mistakes: [], lastStudy: "", dailyXP: 0,
  dailyDate: "", reviewQueue: [], sound: true
};

function getBankKey(stage, topic, index) {
  const t = topic.toLowerCase();

  if (/greeting|short messages|making plans/.test(t)) return "greetings";
  if (/introduction/.test(t)) return "introductions";
  if (/number|prices/.test(t)) return "numbers";
  if (/country|language/.test(t)) return "countries";
  if (/family|people|relationship/.test(t)) return "people";
  if (/classroom|school subjects|education/.test(t)) return "classroom";
  if (/object|shopping|market|post office|banking/.test(t)) return "objects";
  if (/colour/.test(t)) return "colours";
  if (/day|month|time|yesterday|weekend/.test(t)) return "time";
  if (/food|café|restaurant|fruit|vegetable|cook|meal/.test(t)) return "food";
  if (/drink/.test(t)) return "drinks";
  if (/home|house|room|furniture|household/.test(t)) return "home";
  if (/place|town|direction|city|service|station/.test(t)) return "places";
  if (/verb|routine|imperative|tense/.test(t)) return "verbs";
  if (/adjective|comparison|personality/.test(t)) return "adjectives";
  if (/travel|airport|hotel|transport|trip|journey/.test(t)) return "travel";
  if (/nature|environment|climate|earth/.test(t)) return "nature";
  if (/study|book|learning|exam|research|academic/.test(t)) return "study";
  if (/body|health|medical|pharmacy/.test(t)) return "body";
  if (/animal|pet/.test(t)) return "animals";

  const stageBanks = [
    ["greetings","introductions","numbers","countries","people","classroom","objects","colours","time","food","drinks","home","places","verbs","adjectives","animals","body"],
    ["travel","time","food","verbs","adjectives","home","places","study"],
    ["verbs","people","nature","study","travel","body"],
    ["study","nature","places","adjectives","verbs"],
    ["study","people","nature","verbs","adjectives"]
  ];

  const choices = stageBanks[stage - 1];
  return choices[index % choices.length];
}

function getCourse() {
  let id = 1;

  return STAGES.flatMap((stage) =>
    stage.topics.map((topic, index) => {
      const bankKey = getBankKey(stage.id, topic, index);
      const vocab = BANKS[bankKey] || BANKS.greetings;
      const offset = Math.floor(index / 5) % vocab.length;
      const words = Array.from({ length: 5 }, (_, n) =>
        vocab[(offset + n) % vocab.length]
      );

      return {
        id: id++, stage: stage.id, level: index + 1,
        title: topic, subtitle: stage.subtitle, bankKey,
        icon: ICONS[(index + stage.id) % ICONS.length], words
      };
    })
  );
}

const COURSE = getCourse();

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return saved ? { ...defaultData, ...saved } : defaultData;
  } catch {
    return defaultData;
  }
}

function speak(text, rate = 0.86) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-ES";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeQuestions(level) {
  const words = level.words;
  const formats = ["choice", "listening", "picture", "fill", "choice"];

  return words.map((word, i) => {
    const others = words.filter((_, j) => j !== i);

    if (formats[i] === "choice") {
      return {
        type: "choice",
        prompt: `What does "${word[0]}" mean?`,
        answer: word[1],
        options: shuffle([word[1], ...others.map(w => w[1])]),
        audio: word[0],
        translation: `${word[0]} = ${word[1]}`
      };
    }

    if (formats[i] === "listening") {
      return {
        type: "listening",
        prompt: "Listen and choose the Spanish word.",
        answer: word[0],
        options: shuffle([word[0], ...others.map(w => w[0])]),
        audio: word[0],
        translation: `${word[0]} = ${word[1]}`
      };
    }

    if (formats[i] === "picture") {
      return {
        type: "picture",
        prompt: "Look at the picture. Choose its Spanish name.",
        answer: word[0],
        options: shuffle([word[0], ...others.map(w => w[0])]),
        audio: word[0],
        emoji: word[2],
        translation: `${word[0]} = ${word[1]}`
      };
    }

    if (formats[i] === "fill") {
      const cleanWord = word[0].replace(/[¿?¡!]/g, "");
      const missing = cleanWord.slice(-1);
      return {
        type: "fill",
        prompt: `Complete the Spanish word: ${cleanWord.slice(0, -1)}___`,
        answer: missing,
        options: shuffle([
          missing,
          ...others.map(w => w[0].replace(/[¿?¡!]/g, "").slice(-1))
        ].filter((value, index, arr) => arr.indexOf(value) === index)),
        audio: word[0],
        translation: `${word[0]} = ${word[1]}`
      };
    }

    return {
      type: "choice",
      prompt: `Choose the English meaning of "${word[0]}".`,
      answer: word[1],
      options: shuffle([word[1], ...others.map(w => w[1])]),
      audio: word[0],
      translation: `${word[0]} = ${word[1]}`
    };
  });
}

function makeSentence(level) {
  const target = level.words[level.id % level.words.length];

  return {
    type: "sentence",
    prompt: "Build a simple Spanish sentence.",
    instruction: `The English meaning is: "The word is ${target[1]}."`,
    answer: ["La", "palabra", "es", `${target[0]}.`],
    words: shuffle(["La", "palabra", "es", `${target[0]}.`]),
    audio: `La palabra es ${target[0]}`,
    translation: `La palabra es ${target[0]}. = The word is ${target[1]}.`
  };
}

const navItems = [
  { id: "Learn", icon: "🗺️" },
  { id: "Practice", icon: "📚" },
  { id: "Words", icon: "🧠" },
  { id: "Profile", icon: "👤" }
];

export default function App() {
  const [data, setData] = useState(loadData);
  const [page, setPage] = useState("Learn");
  const [stage, setStage] = useState(1);
  const [phase, setPhase] = useState("theory");
  const [theoryIndex, setTheoryIndex] = useState(0);
  const [levelId, setLevelId] = useState(1);
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [tiles, setTiles] = useState([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [sessionXP, setSessionXP] = useState(0);
  const [sessionMistakes, setSessionMistakes] = useState([]);
  const [notice, setNotice] = useState("");
  const [dark, setDark] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [draggedTile, setDraggedTile] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const level = COURSE.find((item) => item.id === levelId) || COURSE[0];
  const questions = useMemo(() => makeQuestions(level), [level]);
  const sentenceQuestion = useMemo(() => makeSentence(level), [level]);
  const question = phase === "sentence"
    ? sentenceQuestion
    : questions[qIndex];

  const theoryWord = level.words[theoryIndex];
  const completed = new Set(data.completed);

  const stageInfo = STAGES[stage - 1];
  const stageCompleted = COURSE.filter(
    (item) => item.stage === stage && completed.has(item.id)
  ).length;

  const dailyDate = new Date().toDateString();
  const dailyXP = data.dailyDate === dailyDate ? data.dailyXP : 0;

  const progress = phase === "theory"
    ? ((theoryIndex + 1) / 11) * 100
    : phase === "quiz"
      ? ((5 + qIndex + (checked ? 1 : 0)) / 11) * 100
      : ((10 + (checked ? 1 : 0)) / 11) * 100;

  const chosenAnswer = question?.type === "sentence"
    ? tiles.map((item) => item.word).join(" ")
    : answer;

  function update(patch) {
    setData((old) => ({ ...old, ...patch }));
  }

  function beginLevel(id) {
    if (data.hearts <= 0) {
      setNotice("You're out of hearts. Restore your hearts in Profile or practise your vocabulary.");
      return;
    }

    setLevelId(id);
    setPhase("theory");
    setTheoryIndex(0);
    setQIndex(0);
    setAnswer("");
    setTiles([]);
    setChecked(false);
    setCorrect(false);
    setSessionXP(0);
    setSessionMistakes([]);
    setDraggedTile(null);
    setPage("Lesson");
    setNotice("");
  }

  function nextTheory() {
    if (theoryIndex < level.words.length - 1) {
      setTheoryIndex((value) => value + 1);
      return;
    }

    setPhase("quiz");
    setQIndex(0);
    setAnswer("");
    setChecked(false);
    setCorrect(false);
  }

  function finishLesson() {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    const streak = data.lastStudy === today
      ? data.streak
      : data.lastStudy === yesterday
        ? data.streak + 1
        : 1;

    update({
      xp: data.xp + sessionXP,
      dailyXP: dailyXP + sessionXP,
      dailyDate: today,
      streak,
      lastStudy: today,
      gems: data.gems + Math.floor(sessionXP / 20),
      completed: [...new Set([...data.completed, levelId])]
    });

    setPage("Complete");
  }

  function submit() {
    if (!chosenAnswer.trim() || checked || !question) return;

    const expected = Array.isArray(question.answer)
      ? question.answer.join(" ")
      : question.answer;

    const isRight = chosenAnswer.trim().toLowerCase() === expected.toLowerCase();

    setCorrect(isRight);
    setChecked(true);

    if (isRight) {
      setSessionXP((value) => value + 10);

      if (phase === "quiz") {
        const learnedWord = question.audio || expected;

        update({
          words: [...new Set([...data.words, learnedWord])],
          reviewQueue: [...new Set([...data.reviewQueue, learnedWord])]
        });
      }
    } else {
      const mistake = {
        prompt: question.instruction
          ? `${question.prompt} ${question.instruction}`
          : question.prompt,
        answer: expected,
        levelId
      };

      setSessionMistakes((old) => [...old, mistake]);

      update({
        hearts: Math.max(0, data.hearts - 1),
        mistakes: [...data.mistakes, mistake]
      });
    }
  }

  function next() {
    if (!checked) return;

    if (phase === "quiz") {
      if (qIndex < questions.length - 1) {
        setQIndex((value) => value + 1);
        setAnswer("");
        setChecked(false);
        setCorrect(false);
      } else {
        setPhase("sentence");
        setAnswer("");
        setTiles([]);
        setChecked(false);
        setCorrect(false);
      }
      return;
    }

    if (phase === "sentence") {
      finishLesson();
    }
  }

  function reviewMistakes() {
    if (!data.mistakes.length) {
      setNotice("No mistakes to review yet. Complete a lesson first.");
      return;
    }

    setNotice(`${data.mistakes.length} saved corrections. You can practise your vocabulary below.`);
    setPage("Practice");
  }

  function resetProgress() {
    if (!window.confirm("Reset all Lingua progress on this device?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setData(defaultData);
    setPage("Learn");
    setNotice("Your local progress has been reset.");
  }

  function addTile(word, index) {
    if (checked || tiles.some((item) => item.index === index)) return;
    setTiles((old) => [...old, { word, index }]);
  }

  function removeTile(index) {
    if (checked) return;
    setTiles((old) => old.filter((_, i) => i !== index));
  }

  function handleDrop(event, target) {
    event.preventDefault();
    if (checked || draggedTile === null) return;

    const dragged = question.words[draggedTile];
    if (!dragged) return;

    if (target === "answer") {
      addTile(dragged, draggedTile);
    } else {
      removeTileBySource(draggedTile);
    }

    setDraggedTile(null);
  }

  function removeTileBySource(sourceIndex) {
    setTiles((old) => old.filter((item) => item.index !== sourceIndex));
  }

  const visibleLevels = COURSE.filter((item) => item.stage === stage);

  return (
    <div className={`app-shell ${dark ? "dark" : ""}`}>
      {page !== "Lesson" && (
        <header className="topbar">
          <button className="wordmark" onClick={() => setPage("Learn")}>
            lingua<span>.</span>
          </button>
          <div className="top-stats">
            <div>🔥 <b>{data.streak}</b></div>
            <div>💎 <b>{data.gems}</b></div>
            <div>❤️ <b>{data.hearts}</b></div>
            <div>⭐ <b>{data.xp}</b></div>
          </div>
        </header>
      )}

      {notice && (
        <div className="notice">
          {notice}
          <button onClick={() => setNotice("")}>✕</button>
        </div>
      )}

      {page === "Learn" && (
        <main className="dashboard">
          <section className="main-column">
            <div className="hero">
              <div>
                <span className="eyebrow light">ENGLISH → SPANISH</span>
                <h1>¡Hola! Ready to grow? 👋</h1>
                <p>One lesson at a time. Build real Spanish skills.</p>
                <div className="hero-pills">
                  <span>🇬🇧 English</span><b>→</b><span>🇪🇸 Español</span>
                </div>
              </div>
              <div className="hero-fox">🦊</div>
            </div>

            <div className="daily-card">
              <div className="between">
                <div><b>Daily learning goal</b><p>Keep your streak moving.</p></div>
                <strong>{Math.min(dailyXP, 50)} / 50 XP</strong>
              </div>
              <div className="progress-track">
                <div style={{ width: `${Math.min(dailyXP / 50 * 100, 100)}%` }} />
              </div>
              <small>
                {dailyXP >= 50
                  ? "Daily goal complete. ¡Muy bien!"
                  : `${50 - dailyXP} XP to your daily goal`}
              </small>
            </div>

            <div className="course-heading">
              <div>
                <span className="eyebrow">YOUR LEARNING PATH</span>
                <h2>Spanish course</h2>
              </div>
              <span className="course-count">250 LEVELS</span>
            </div>

            <div className="stage-tabs">
              {STAGES.map((item) => (
                <button
                  key={item.id}
                  className={stage === item.id ? "selected" : ""}
                  onClick={() => setStage(item.id)}
                >
                  <span>{item.icon}</span>
                  <small>{item.name.split(" · ")[0]}</small>
                </button>
              ))}
            </div>

            <div className="stage-banner" style={{ "--stage-color": stageInfo.color }}>
              <div>
                <span>{stageInfo.name}</span>
                <h3>{stageInfo.subtitle}</h3>
                <small>{stageCompleted}/50 levels completed</small>
              </div>
              <div className="stage-progress">
                <div style={{ width: `${stageCompleted / 50 * 100}%` }} />
              </div>
            </div>

            <div className="level-list">
              {(showAll ? visibleLevels : visibleLevels.slice(0, 12)).map((item) => {
                const done = completed.has(item.id);

                return (
                  <article className={`level-card ${done ? "done" : ""}`} key={item.id}>
                    <div className="level-icon">{done ? "✓" : item.icon}</div>
                    <div className="level-info">
                      <span>LEVEL {String(item.level).padStart(2, "0")}</span>
                      <h3>{item.title}</h3>
                      <p>5 vocabulary words · 1 sentence challenge</p>
                    </div>
                    <button onClick={() => beginLevel(item.id)}>
                      {done ? "REPEAT" : "START"}
                    </button>
                  </article>
                );
              })}
            </div>

            {!showAll && (
              <button className="show-more" onClick={() => setShowAll(true)}>
                Show all 50 levels ↓
              </button>
            )}
            {showAll && (
              <button className="show-more" onClick={() => setShowAll(false)}>
                Show fewer ↑
              </button>
            )}
          </section>

          <aside className="sidebar">
            <div className="side-card">
              <span className="eyebrow">YOUR PROGRESS</span>
              <div className="big-number">{data.xp}<small> XP</small></div>
              <p>Total experience</p>
              <div className="side-line" />
              <div className="stat-line"><span>🔥 Streak</span><b>{data.streak} days</b></div>
              <div className="stat-line"><span>📘 Levels</span><b>{data.completed.length}/250</b></div>
              <div className="stat-line"><span>🧠 Words collected</span><b>{data.words.length}</b></div>
            </div>

            <div className="side-card goal-card">
              <div className="side-emoji">🎯</div>
              <b>Daily challenge</b>
              <p>Earn 50 XP today to complete your goal.</p>
              <div className="progress-track">
                <div style={{ width: `${Math.min(dailyXP / 50 * 100, 100)}%` }} />
              </div>
              <small>{dailyXP}/50 XP</small>
            </div>

            <div className="side-card tip-card">
              <b>💡 Learning tip</b>
              <p>Say every new word out loud. Listen, repeat, and use it in a sentence.</p>
            </div>
          </aside>
        </main>
      )}

      {page === "Lesson" && (
        <div className="lesson-screen">
          <header className="lesson-top">
            <button className="exit" onClick={() => setPage("Learn")}>×</button>
            <div className="lesson-track">
              <div style={{ width: `${progress}%` }} />
            </div>
            <b>❤️ {data.hearts}</b>
          </header>

          <main className="lesson-content">
            {phase === "theory" ? (
              <div className="theory-screen">
                <span className="eyebrow">NEW VOCABULARY</span>
                <h1>Learn these words first 📚</h1>
                <p>Study each word, listen to its pronunciation and remember its meaning.</p>

                <div className="theory-progress">
                  WORD {theoryIndex + 1} OF {level.words.length}
                </div>

                <div className="theory-word-card">
                  <div className="theory-emoji">{theoryWord[2]}</div>
                  <h2>{theoryWord[0]}</h2>
                  <h3>{theoryWord[1]}</h3>
                  <button className="audio-button" onClick={() => speak(theoryWord[0])}>
                    🔊 Listen to pronunciation
                  </button>
                </div>

                <div className="theory-word-list">
                  {level.words.map((word, index) => (
                    <div
                      key={`${word[0]}-${index}`}
                      className={index === theoryIndex ? "active" : ""}
                    >
                      <span>{word[2]}</span>
                      <div>
                        <b>{word[0]}</b>
                        <small>{word[1]}</small>
                      </div>
                      {index < theoryIndex && <span>✓</span>}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="lesson-meta">
                  {phase === "quiz" ? "QUIZ" : "SENTENCE FORMATION"}
                  {" · "}LEVEL {level.level}
                  {phase === "quiz" && ` · ${qIndex + 1}/${questions.length}`}
                </div>

                <h1>{question.prompt}</h1>

                {question.instruction && (
                  <div className="sentence-instruction">
                    <span>🇬🇧 English sentence</span>
                    <h2>{question.instruction}</h2>
                  </div>
                )}

                {(question.type === "choice" || question.type === "listening") && (
                  <div className="question-visual">
                    <div className="mascot">🦊</div>
                    <div className="question-word">
                      {question.type === "listening" ? "🎧 Listen and choose" : question.audio}
                    </div>
                    <button className="audio-button" onClick={() => speak(question.audio)}>
                      🔊 Listen
                    </button>
                  </div>
                )}

                {question.type === "picture" && (
                  <div className="question-visual">
                    <div className="mascot">{question.emoji}</div>
                    <div className="question-word">What is this in Spanish?</div>
                    <button className="audio-button" onClick={() => speak(question.audio)}>
                      🔊 Listen
                    </button>
                  </div>
                )}

                {question.type === "fill" && (
                  <div className="question-visual">
                    <div className="mascot">✍️</div>
                    <div className="question-word">Complete the missing letters</div>
                    <button className="audio-button" onClick={() => speak(question.audio)}>
                      🔊 Hear the complete word
                    </button>
                  </div>
                )}

                {question.type === "sentence" && (
                  <div className="sentence-builder">
                    <div className="builder-heading">
                      <span>🇪🇸 BUILD YOUR SENTENCE</span>
                      <small>Use the words from this lesson. Drag or tap.</small>
                    </div>

                    <div
                      className="tile-answer sentence-answer"
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => handleDrop(event, "answer")}
                    >
                      {tiles.length === 0 && (
                        <span className="drop-placeholder">Tap or drag words here</span>
                      )}
                      {tiles.map((tile, index) => (
                        <button
                          key={`${tile.index}-${index}`}
                          disabled={checked}
                          draggable={!checked}
                          onDragStart={() => setDraggedTile(tile.index)}
                          onClick={() => removeTile(index)}
                          title="Tap to remove this word"
                        >
                          {tile.word}
                        </button>
                      ))}
                    </div>

                    <div className="tile-bank sentence-bank">
                      {question.words.map((word, index) => (
                        <button
                          key={`${word}-${index}`}
                          disabled={checked || tiles.some((item) => item.index === index)}
                          draggable={!checked}
                          onDragStart={() => setDraggedTile(index)}
                          onDragEnd={() => setDraggedTile(null)}
                          onClick={() => addTile(word, index)}
                        >
                          {word}
                        </button>
                      ))}
                    </div>

                    <button className="listen-line" onClick={() => speak(question.audio)}>
                      🔊 Hear the completed sentence
                    </button>
                  </div>
                )}

                {(question.type === "choice" || question.type === "listening" ||
                  question.type === "picture" || question.type === "fill") && (
                  <div className="answer-options">
                    {question.options.map((option, index) => (
                      <button
                        key={`${option}-${index}`}
                        disabled={checked}
                        className={`${answer === option ? "picked" : ""} ${
                          checked && option === question.answer ? "right" : ""
                        } ${checked && !correct && answer === option ? "wrong" : ""}`}
                        onClick={() => setAnswer(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {question.type !== "sentence" && (
                  <button className="listen-line" onClick={() => speak(question.audio)}>
                    🔊 Hear Spanish pronunciation
                  </button>
                )}

                {checked && (
                  <div className={`answer-feedback ${correct ? "correct" : "incorrect"}`}>
                    <b>{correct ? "¡Excelente! 🎉" : "Good try — keep going!"}</b>
                    <p>
                      {correct
                        ? question.translation
                        : `Correct answer: ${Array.isArray(question.answer)
                          ? question.answer.join(" ")
                          : question.answer}`}
                    </p>
                  </div>
                )}
              </>
            )}
          </main>

          <footer className={`lesson-bottom ${checked ? (correct ? "correct" : "incorrect") : ""}`}>
            {phase === "theory" ? (
              <>
                <div>
                  <b>Study this word</b>
                  <small>
                    {theoryIndex === level.words.length - 1
                      ? "You've learned all five words. Ready for the quiz?"
                      : "Listen to the pronunciation before continuing."}
                  </small>
                </div>
                <button onClick={nextTheory}>
                  {theoryIndex === level.words.length - 1 ? "START QUIZ" : "NEXT WORD"}
                </button>
              </>
            ) : (
              <>
                <div>
                  <b>
                    {checked
                      ? correct ? "Correct!" : "Not quite"
                      : phase === "quiz" ? "Choose your answer" : "Build your sentence"}
                  </b>
                  <small>
                    {checked
                      ? question.translation
                      : phase === "quiz"
                        ? "You can do this. Take your time!"
                        : "Arrange the tiles, then check your sentence."}
                  </small>
                </div>
                <button
                  disabled={!checked && !chosenAnswer.trim()}
                  onClick={checked ? next : submit}
                >
                  {checked
                    ? phase === "sentence"
                      ? "FINISH LESSON"
                      : "CONTINUE"
                    : "CHECK"}
                </button>
              </>
            )}
          </footer>
        </div>
      )}

      {page === "Complete" && (
        <main className="result-screen">
          <div className="trophy">🏆</div>
          <span className="eyebrow">LEVEL COMPLETED</span>
          <h1>¡Excelente!</h1>
          <p>You finished {level.title}. Keep the momentum going.</p>

          <div className="reward-cards">
            <div>⭐<b>+{sessionXP}</b><small>XP earned</small></div>
            <div>💎<b>+{Math.floor(sessionXP / 20)}</b><small>Gems earned</small></div>
            <div>🔥<b>{data.streak}</b><small>Day streak</small></div>
          </div>

          <div className="summary-box">
            <b>Lesson summary</b>
            <p>✓ {11 - sessionMistakes.length} correct answers</p>
            <p>✎ {sessionMistakes.length} corrections saved for review</p>
          </div>

          <button className="primary" onClick={() => {
            setStage(level.stage);
            setPage("Learn");
          }}>
            CONTINUE LEARNING
          </button>
          <button className="link-button" onClick={() => beginLevel(levelId)}>
            PRACTICE AGAIN
          </button>
        </main>
      )}

      {page === "Practice" && (
        <main className="content-page">
          <span className="eyebrow">REVISE & REMEMBER</span>
          <h1>Practice hub 📚</h1>
          <p>Strengthen the words you've collected and revisit tricky answers.</p>

          <div className="practice-grid">
            <button onClick={() => beginLevel(Math.max(1, data.completed.at(-1) || 1))}>
              <span>⚡</span><b>Quick practice</b>
              <small>Repeat a lesson</small>
            </button>
            <button onClick={() => data.words.length
              ? speak(data.words.slice(-10).join(". "))
              : setNotice("Complete a lesson to collect words.")}>
              <span>🔊</span><b>Listening practice</b>
              <small>Hear your saved vocabulary</small>
            </button>
            <button onClick={reviewMistakes}>
              <span>📝</span><b>Mistake review</b>
              <small>{data.mistakes.length} corrections saved</small>
            </button>
            <button onClick={() => setPage("Words")}>
              <span>🧠</span><b>My vocabulary</b>
              <small>{data.words.length} words collected</small>
            </button>
          </div>

          <h2>Build sentences with learned words</h2>
          <p>Every lesson includes a sentence challenge using a word introduced in that lesson.</p>

          <h2>Recently learned</h2>
          <div className="word-grid">
            {data.words.slice(-12).reverse().map((word) => (
              <div key={word}>
                <b>{word}</b>
                <button onClick={() => speak(word)}>🔊</button>
              </div>
            ))}
            {!data.words.length && (
              <p>Your vocabulary collection will appear here after your first lesson.</p>
            )}
          </div>
        </main>
      )}

      {page === "Words" && (
        <main className="content-page">
          <span className="eyebrow">YOUR PERSONAL DICTIONARY</span>
          <h1>My vocabulary 🧠</h1>
          <p>{data.words.length} collected words. Tap the speaker to hear pronunciation.</p>
          <div className="dictionary">
            {[...new Set(data.words)].map((word) => (
              <div key={word}>
                <span>🇪🇸</span><b>{word}</b>
                <button onClick={() => speak(word)}>🔊</button>
              </div>
            ))}
          </div>
          {!data.words.length && (
            <div className="empty-state">
              📖<b>Your dictionary is waiting</b>
              <p>Complete lessons to save new Spanish words.</p>
            </div>
          )}
        </main>
      )}

      {page === "Profile" && (
        <main className="content-page">
          <div className="profile-head">
            <div className="avatar">🦊</div>
            <div>
              <span className="eyebrow">SPANISH LEARNER</span>
              <h1>Your profile</h1>
              <p>English → Spanish · Learning path A1–C1</p>
            </div>
          </div>

          <div className="profile-stats">
            <div><b>{data.xp}</b><small>Total XP</small></div>
            <div><b>{data.streak}</b><small>Day streak</small></div>
            <div><b>{data.completed.length}</b><small>Levels done</small></div>
          </div>

          <h2>Learning settings</h2>
          <button className="setting-row" onClick={() => setDark((value) => !value)}>
            🌙 <span>{dark ? "Switch to light theme" : "Switch to dark theme"}</span>›
          </button>
          <button className="setting-row" onClick={() => setData((old) => ({ ...old, hearts: 5 }))}>
            ❤️ <span>Restore practice hearts</span>›
          </button>
          <button className="setting-row danger" onClick={resetProgress}>
            🗑️ <span>Reset all local progress</span>›
          </button>

          <div className="disclaimer">
            <b>About this course</b>
            <p>
              Lingua stores progress on this device. Speech uses your browser's
              Spanish voice when available. All 250 levels are unlocked.
              Vocabulary is organised around lesson topics. The current word
              banks are a starter curriculum and will need more words and
              grammar exercises to fully cover every A1–C1 topic.
            </p>
          </div>
        </main>
      )}

      {page !== "Lesson" && (
        <nav className="bottom-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => setPage(item.id)}
            >
              <span>{item.icon}</span>
              <small>{item.id}</small>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
