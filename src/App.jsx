import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STAGES = [
  { id: 1, name: "A1 · Beginner", subtitle: "Build your first conversations", color: "#287fe5", icon: "🌱", topics: ["Greetings","Introductions","Numbers 1–20","Countries & languages","Family","People","Classroom","Everyday objects","Colours","Days & months","Time","Food basics","Drinks","At a café","At a restaurant","Fruit","Vegetables","Animals","Pets","Home","Rooms","Furniture","Clothes","Weather","Seasons","Body parts","Feelings","Daily routine","Common verbs","Present tense","Places in town","Directions","Transport","Shopping","Prices","Work & study","Hobbies","Sports","Likes & dislikes","Questions","Negatives","Adjectives","Possessives","Articles","Plural nouns","Short messages","Making plans","At the market","Review 1","A1 checkpoint"] },
  { id: 2, name: "A2 · Elementary", subtitle: "Handle everyday situations", color: "#16a085", icon: "🧭", topics: ["Past weekend","Yesterday","Childhood","Travel plans","At the airport","At the hotel","City travel","Getting around","Ordering food","Cooking","Health basics","At the pharmacy","Appointments","The house","Household chores","Work life","Job descriptions","School subjects","Technology","Phone & internet","Entertainment","Music & films","Sports & fitness","Nature","Environment","Town services","Post office","Banking","Clothing sizes","Shopping problems","Comparisons","Future plans","Going to + infinitive","Reflexive verbs","Frequency","Weather forecast","Invitations","Making arrangements","Giving advice","Imperatives","Object pronouns","Prepositions","Connectors","Short stories","Emails","Travel problems","Experiences","Review 2","A2 checkpoint"] },
  { id: 3, name: "B1 · Intermediate", subtitle: "Speak with more independence", color: "#8b69d8", icon: "🚀", topics: ["Life experiences","Life milestones","Memories","Narrating events","Imperfect vs preterite","Future ambitions","Career paths","Workplace conversations","Education systems","Learning languages","News & media","Social networks","Relationships","Personality","Emotions in depth","Healthy habits","Medical visits","Food culture","Traditions","Festivals","Travel stories","Cultural differences","City life","Rural life","Environment issues","Climate action","Technology at work","Science","Inventions","Problem solving","Giving opinions","Agreeing & disagreeing","Making suggestions","Conditional basics","Subjunctive introduction","Relative clauses","Reported speech","Passive voice","Formal requests","Complaints","Debates","Book & film reviews","Presentations","Job interviews","Formal emails","News reports","Long conversations","Review 3","B1 checkpoint","B1 speaking challenge"] },
  { id: 4, name: "B2 · Upper intermediate", subtitle: "Express nuance and defend ideas", color: "#df8a32", icon: "🎓", topics: ["Complex opinions","Debating society","Politics & citizenship","Economics","Business strategy","Negotiations","Leadership","Professional meetings","Project management","Research","Academic life","Higher education","Media literacy","Journalism","Advertising","Consumer behaviour","Globalisation","Migration","Cultural identity","Art & architecture","Literature","Cinema analysis","History & heritage","Ethics","Law & justice","Healthcare systems","Psychology","Climate policy","Energy","Urban planning","Innovation","Artificial intelligence","Digital privacy","Science communication","Advanced storytelling","Hypothetical situations","Advanced subjunctive","Compound tenses","Passive constructions","Idiomatic language","Collocations","Register & tone","Persuasive writing","Formal reports","Critical reviews","Panel discussions","Impromptu speaking","Review 4","B2 checkpoint","B2 fluency challenge"] },
  { id: 5, name: "C1 · Advanced", subtitle: "Communicate precisely and naturally", color: "#c45d88", icon: "🏆", topics: ["Abstract ideas","Philosophy","Human behaviour","Social change","International relations","Public policy","Macroeconomics","Corporate culture","Entrepreneurship","Strategic communication","Academic argument","Research methodology","Literary analysis","Rhetorical devices","Regional language","Idioms in context","Subtle distinctions","Humour & irony","Metaphor","Persuasion","Diplomacy","Conflict resolution","Ethical dilemmas","Legal language","Medical communication","Environmental futures","Technology ethics","AI & society","Media discourse","Political discourse","Historical interpretation","Cultural criticism","Advanced negotiation","Executive presentations","Academic essays","Policy briefs","Editorial writing","Complex interviews","Spontaneous debate","Nuanced agreement","Hedging & emphasis","Cohesion & style","Precision vocabulary","Pronunciation clinic","Listening mastery","Reading mastery","Integrated skills","Review 5","C1 checkpoint","Final Spanish challenge"] },
];

const BANKS = {
  people: [["persona","person","🧑"],["hombre","man","👨"],["mujer","woman","👩"],["niño","boy / child","🧒"],["amiga","friend (f.)","👭"],["familia","family","👨‍👩‍👧"],["madre","mother","👩"],["padre","father","👨"],["estudiante","student","🎓"],["profesor","teacher","🧑‍🏫"]],
  greetings: [["hola","hello","👋"],["adiós","goodbye","👋"],["gracias","thank you","🙏"],["por favor","please","🤲"],["perdón","sorry / excuse me","🙇"],["buenos días","good morning","🌅"],["buenas tardes","good afternoon","☀️"],["buenas noches","good evening / night","🌙"],["de nada","you're welcome","😊"],["hasta luego","see you later","👋"]],
  food: [["agua","water","💧"],["pan","bread","🍞"],["leche","milk","🥛"],["manzana","apple","🍎"],["arroz","rice","🍚"],["queso","cheese","🧀"],["pollo","chicken","🍗"],["pescado","fish","🐟"],["café","coffee","☕"],["fruta","fruit","🍇"]],
  home: [["casa","house","🏠"],["puerta","door","🚪"],["ventana","window","🪟"],["mesa","table","🪑"],["silla","chair","🪑"],["cama","bed","🛏️"],["cocina","kitchen","🍳"],["baño","bathroom","🛁"],["llave","key","🔑"],["habitación","room","🚪"]],
  places: [["escuela","school","🏫"],["tienda","shop","🏬"],["hospital","hospital","🏥"],["banco","bank","🏦"],["parque","park","🌳"],["estación","station","🚉"],["biblioteca","library","📚"],["restaurante","restaurant","🍽️"],["mercado","market","🛒"],["oficina","office","🏢"]],
  verbs: [["ser","to be (identity)","🪪"],["estar","to be (state/location)","📍"],["tener","to have","🤲"],["hacer","to do / make","🛠️"],["ir","to go","🚶"],["venir","to come","👣"],["comer","to eat","🍽️"],["beber","to drink","🥤"],["hablar","to speak","💬"],["vivir","to live","🏡"]],
  adjectives: [["grande","big","🐘"],["pequeño","small","🐭"],["bonito","pretty","🌸"],["rápido","fast","🏎️"],["lento","slow","🐢"],["fácil","easy","✅"],["difícil","difficult","🧩"],["nuevo","new","✨"],["viejo","old","🕰️"],["feliz","happy","😄"]],
  travel: [["viaje","trip","🧳"],["avión","airplane","✈️"],["tren","train","🚆"],["autobús","bus","🚌"],["billete","ticket","🎫"],["pasaporte","passport","🛂"],["maleta","suitcase","🧳"],["hotel","hotel","🏨"],["playa","beach","🏖️"],["mapa","map","🗺️"]],
  time: [["hoy","today","📅"],["mañana","tomorrow / morning","🌄"],["ayer","yesterday","🗓️"],["ahora","now","⏱️"],["tarde","afternoon / late","🌇"],["noche","night","🌙"],["semana","week","📆"],["mes","month","🗓️"],["año","year","🎉"],["siempre","always","♾️"]],
  nature: [["árbol","tree","🌳"],["flor","flower","🌷"],["montaña","mountain","⛰️"],["río","river","🏞️"],["mar","sea","🌊"],["cielo","sky","🌤️"],["lluvia","rain","🌧️"],["viento","wind","💨"],["tierra","earth","🌍"],["animal","animal","🐾"]],
  study: [["libro","book","📘"],["cuaderno","notebook","📓"],["lápiz","pencil","✏️"],["pregunta","question","❓"],["respuesta","answer","💡"],["idioma","language","🗣️"],["palabra","word","🔤"],["frase","sentence","💬"],["examen","exam","📝"],["aprendizaje","learning","🧠"]],
};
const STAGE_WORDS = [
  ["greetings","people","food","home","places"],
  ["travel","time","food","verbs","adjectives"],
  ["verbs","people","nature","study","travel"],
  ["study","nature","places","adjectives","verbs"],
  ["study","people","nature","verbs","adjectives"],
];
const ICONS = ["🦊","🐼","🦉","🐯","🐸","🐙","🐨","🦋"];
const STORAGE_KEY = "lingua-data-v2";
const defaultData = { xp: 0, gems: 100, hearts: 5, streak: 0, completed: [], words: [], mistakes: [], lastStudy: "", dailyXP: 0, dailyDate: "", reviewQueue: [], sound: true };

function getCourse() {
  let id = 1;
  return STAGES.flatMap((stage) => stage.topics.map((topic, index) => {
    const bankKey = STAGE_WORDS[stage.id - 1][index % 5];
    const vocab = BANKS[bankKey];
    const offset = Math.floor(index / 5) % 5;
    const words = Array.from({ length: 5 }, (_, n) => vocab[(offset * 2 + n) % vocab.length]);
    return { id: id++, stage: stage.id, level: index + 1, title: topic, subtitle: stage.subtitle, icon: ICONS[(index + stage.id) % ICONS.length], words };
  }));
}
const COURSE = getCourse();
function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return saved ? { ...defaultData, ...saved } : defaultData;
  } catch { return defaultData; }
}
function speak(text, rate = 0.86) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-ES";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}
function makeQuestions(level) {
  const words = level.words;
  const questions = [];
  words.forEach((word, i) => {
    const distractors = level.words.filter((_, j) => j !== i).map((item) => item[1]);
    questions.push({ type: "choice", prompt: `What does “${word[0]}” mean?`, answer: word[1], options: [word[1], ...distractors].sort((a, b) => a.localeCompare(b)), audio: word[0], translation: `${word[0]} = ${word[1]}` });
    questions.push({ type: "translate", prompt: `Choose the Spanish word for “${word[1]}”.`, answer: word[0], options: [word[0], ...words.filter((_, j) => j !== i).map((item) => item[0])].sort((a, b) => a.localeCompare(b)), audio: word[0], translation: `${word[0]} means ${word[1]}.` });
  });
  questions.push({ type: "tiles", prompt: `Build the Spanish word: ${words[0][1]}`, answer: [words[0][0]], words: [words[0][0], words[1][0], words[2][0], words[3][0], words[4][0]].sort(() => 0.5 - Math.random()), translation: `${words[0][0]} = ${words[0][1]}` });
  return questions;
}
const navItems = [{ id: "Learn", icon: "🗺️" }, { id: "Practice", icon: "📚" }, { id: "Words", icon: "🧠" }, { id: "Profile", icon: "👤" }];

export default function App() {
  const [data, setData] = useState(loadData);
  const [page, setPage] = useState("Learn");
  const [stage, setStage] = useState(1);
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

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }, [data]);
  const level = COURSE.find((item) => item.id === levelId) || COURSE[0];
  const questions = useMemo(() => makeQuestions(level), [levelId]);
  const question = questions[qIndex];
  const stageInfo = STAGES[stage - 1];
  const completed = new Set(data.completed);
  const unlocked = (id) => id === 1 || completed.has(id - 1);
  const stageCompleted = COURSE.filter((item) => item.stage === stage && completed.has(item.id)).length;
  const dailyDate = new Date().toDateString();
  const dailyXP = data.dailyDate === dailyDate ? data.dailyXP : 0;
  const progress = ((qIndex + (checked ? 1 : 0)) / questions.length) * 100;
  const chosenAnswer = question?.type === "tiles" ? tiles.map((item) => item.word).join(" ") : answer;

  function update(patch) { setData((old) => ({ ...old, ...patch })); }
  function beginLevel(id) {
    if (!unlocked(id)) return;
    if (data.hearts <= 0) { setNotice("You're out of hearts. Use practice to revise while your hearts recover."); return; }
    setLevelId(id); setQIndex(0); setAnswer(""); setTiles([]); setChecked(false); setCorrect(false);
    setSessionXP(0); setSessionMistakes([]); setPage("Lesson"); setNotice("");
  }
  function submit() {
    if (!chosenAnswer.trim() || checked) return;
    const expected = Array.isArray(question.answer) ? question.answer.join(" ") : question.answer;
    const isRight = chosenAnswer.trim().toLowerCase() === expected.toLowerCase();
    setCorrect(isRight); setChecked(true);
    if (isRight) {
      setSessionXP((x) => x + 10);
      update({ words: [...new Set([...data.words, question.audio || expected])], reviewQueue: [...new Set([...data.reviewQueue, question.audio || expected])] });
    } else {
      setSessionMistakes((old) => [...old, { prompt: question.prompt, answer: expected, levelId }]);
      update({ hearts: Math.max(0, data.hearts - 1), mistakes: [...data.mistakes, { prompt: question.prompt, answer: expected, levelId }] });
    }
  }
  function next() {
    if (qIndex < questions.length - 1) { setQIndex((x) => x + 1); setAnswer(""); setTiles([]); setChecked(false); setCorrect(false); return; }
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const streak = data.lastStudy === today ? data.streak : data.lastStudy === yesterday ? data.streak + 1 : 1;
    update({ xp: data.xp + sessionXP, dailyXP: dailyXP + sessionXP, dailyDate: today, streak, lastStudy: today, gems: data.gems + Math.floor(sessionXP / 20), completed: [...new Set([...data.completed, levelId])] });
    setPage("Complete");
  }
  function reviewMistakes() {
    if (!data.mistakes.length) { setNotice("No mistakes to review yet. Complete a lesson first."); return; }
    setNotice(`You have ${data.mistakes.length} saved corrections. Open Practice to review your vocabulary.`);
    setPage("Practice");
  }
  function resetProgress() {
    if (!window.confirm("Reset all Lingua progress on this device?")) return;
    localStorage.removeItem(STORAGE_KEY); setData(defaultData); setPage("Learn"); setNotice("Your local progress has been reset.");
  }
  const visibleLevels = COURSE.filter((item) => item.stage === stage);

  return <div className={`app-shell ${dark ? "dark" : ""}`}>
    {page !== "Lesson" && <header className="topbar">
      <button className="wordmark" onClick={() => setPage("Learn")}>lingua<span>.</span></button>
      <div className="top-stats"><div>🔥 <b>{data.streak}</b></div><div>💎 <b>{data.gems}</b></div><div>❤️ <b>{data.hearts}</b></div><div>⭐ <b>{data.xp}</b></div></div>
    </header>}
    {notice && <div className="notice">{notice}<button onClick={() => setNotice("")}>✕</button></div>}

    {page === "Learn" && <main className="dashboard">
      <section className="main-column">
        <div className="hero">
          <div><span className="eyebrow light">ENGLISH → SPANISH</span><h1>¡Hola! Ready to grow? 👋</h1><p>One lesson at a time. Build real Spanish skills.</p><div className="hero-pills"><span>🇬🇧 English</span><b>→</b><span>🇪🇸 Español</span></div></div>
          <div className="hero-fox">🦊</div>
        </div>
        <div className="daily-card">
          <div className="between"><div><b>Daily learning goal</b><p>Keep your streak moving.</p></div><strong>{Math.min(dailyXP, 50)} / 50 XP</strong></div>
          <div className="progress-track"><div style={{ width: `${Math.min(dailyXP / 50 * 100, 100)}%` }} /></div>
          <small>{dailyXP >= 50 ? "Daily goal complete. ¡Muy bien!" : `${50 - dailyXP} XP to your daily goal`}</small>
        </div>
        <div className="course-heading"><div><span className="eyebrow">YOUR LEARNING PATH</span><h2>Spanish course</h2></div><span className="course-count">250 LEVELS</span></div>
        <div className="stage-tabs">{STAGES.map((item) => <button key={item.id} className={stage === item.id ? "selected" : ""} onClick={() => setStage(item.id)}><span>{item.icon}</span><small>{item.name.split(" · ")[0]}</small></button>)}</div>
        <div className="stage-banner" style={{ "--stage-color": stageInfo.color }}><div><span>{stageInfo.name}</span><h3>{stageInfo.subtitle}</h3><small>{stageCompleted}/50 levels completed</small></div><div className="stage-progress"><div style={{ width: `${stageCompleted / 50 * 100}%` }} /></div></div>
        <div className="level-list">
          {(showAll ? visibleLevels : visibleLevels.slice(0, 12)).map((item) => {
            const done = completed.has(item.id); const canStart = unlocked(item.id);
            return <article className={`level-card ${done ? "done" : ""} ${!canStart ? "locked" : ""}`} key={item.id}>
              <div className="level-icon">{done ? "✓" : canStart ? item.icon : "🔒"}</div>
              <div className="level-info"><span>LEVEL {String(item.level).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.words.length} words · 11 exercises</p></div>
              <button disabled={!canStart} onClick={() => beginLevel(item.id)}>{done ? "REPEAT" : canStart ? "START" : "LOCKED"}</button>
            </article>;
          })}
        </div>
        {!showAll && <button className="show-more" onClick={() => setShowAll(true)}>Show all 50 levels ↓</button>}
        {showAll && <button className="show-more" onClick={() => setShowAll(false)}>Show fewer ↑</button>}
      </section>
      <aside className="sidebar">
        <div className="side-card"><span className="eyebrow">YOUR PROGRESS</span><div className="big-number">{data.xp}<small> XP</small></div><p>Total experience</p><div className="side-line" /><div className="stat-line"><span>🔥 Streak</span><b>{data.streak} days</b></div><div className="stat-line"><span>📘 Levels</span><b>{data.completed.length}/250</b></div><div className="stat-line"><span>🧠 Words collected</span><b>{data.words.length}</b></div></div>
        <div className="side-card goal-card"><div className="side-emoji">🎯</div><b>Daily challenge</b><p>Earn 50 XP today to complete your goal.</p><div className="progress-track"><div style={{ width: `${Math.min(dailyXP / 50 * 100, 100)}%` }} /></div><small>{dailyXP}/50 XP</small></div>
        <div className="side-card tip-card"><b>💡 Learning tip</b><p>Say every new word out loud. Listen, repeat, and use it in a sentence.</p></div>
      </aside>
    </main>}

    {page === "Lesson" && <div className="lesson-screen">
      <header className="lesson-top"><button className="exit" onClick={() => setPage("Learn")}>×</button><div className="lesson-track"><div style={{ width: `${progress}%` }} /></div><b>❤️ {data.hearts}</b></header>
      <main className="lesson-content">
        <div className="lesson-meta">LEVEL {level.level} · {STAGES[level.stage - 1].name.toUpperCase()}</div>
        <h1>{question.prompt}</h1>
        {question.type === "choice" || question.type === "translate" ? <div className="question-visual"><div className="mascot">🦊</div><div className="question-word">{question.type === "choice" ? question.audio : "🇪🇸  Choose the best match"}</div><button className="audio-button" onClick={() => speak(question.audio)}>🔊 Listen</button></div> : null}
        {question.type !== "tiles" ? <div className="answer-options">{question.options.map((option) => <button key={option} disabled={checked} className={`${answer === option ? "picked" : ""} ${checked && option === question.answer ? "right" : ""} ${checked && !correct && answer === option ? "wrong" : ""}`} onClick={() => setAnswer(option)}>{option}</button>)}</div> : <div className="tile-area"><div className="tile-answer">{tiles.map((tile, index) => <button key={`${tile.word}-${index}`} disabled={checked} onClick={() => setTiles((old) => old.filter((_, i) => i !== index))}>{tile.word}</button>)}</div><div className="tile-bank">{question.words.map((word, index) => <button key={`${word}-${index}`} disabled={checked || tiles.some((item) => item.index === index)} onClick={() => setTiles((old) => [...old, { word, index }])}>{word}</button>)}</div></div>}
        <button className="listen-line" onClick={() => speak(question.audio || level.words[0][0])}>🔊 Hear Spanish pronunciation</button>
        {checked && <div className={`answer-feedback ${correct ? "correct" : "incorrect"}`}><b>{correct ? "¡Excelente! 🎉" : "Good try — keep going!"}</b><p>{correct ? question.translation : `Correct answer: ${question.answer}`}</p></div>}
      </main>
      <footer className={`lesson-bottom ${checked ? (correct ? "correct" : "incorrect") : ""}`}><div><b>{checked ? (correct ? "Correct!" : "Not quite") : "Choose your answer"}</b><small>{checked ? question.translation : "You can do this. Take your time!"}</small></div><button disabled={!chosenAnswer.trim() && !checked} onClick={checked ? next : submit}>{checked ? qIndex === questions.length - 1 ? "FINISH" : "CONTINUE" : "CHECK"}</button></footer>
    </div>}

    {page === "Complete" && <main className="result-screen"><div className="trophy">🏆</div><span className="eyebrow">LEVEL COMPLETED</span><h1>¡Excelente!</h1><p>You finished {level.title}. Keep the momentum going.</p><div className="reward-cards"><div>⭐<b>+{sessionXP}</b><small>XP earned</small></div><div>💎<b>+{Math.floor(sessionXP / 20)}</b><small>Gems earned</small></div><div>🔥<b>{data.streak}</b><small>Day streak</small></div></div><div className="summary-box"><b>Lesson summary</b><p>✓ {questions.length - sessionMistakes.length} correct answers</p><p>✎ {sessionMistakes.length} corrections saved for review</p></div><button className="primary" onClick={() => { setStage(level.stage); setPage("Learn"); }}>CONTINUE LEARNING</button><button className="link-button" onClick={() => beginLevel(levelId)}>PRACTICE AGAIN</button></main>}

    {page === "Practice" && <main className="content-page"><span className="eyebrow">REVISE & REMEMBER</span><h1>Practice hub 📚</h1><p>Strengthen the words you've collected and revisit tricky answers.</p><div className="practice-grid"><button onClick={() => beginLevel(Math.max(1, data.completed.at(-1) || 1))}><span>⚡</span><b>Quick practice</b><small>Repeat your latest unlocked level</small></button><button onClick={() => data.words.length ? speak(data.words.slice(-10).join(". ")) : setNotice("Complete a lesson to collect words.")}><span>🔊</span><b>Listening practice</b><small>Hear your saved vocabulary</small></button><button onClick={reviewMistakes}><span>📝</span><b>Mistake review</b><small>{data.mistakes.length} corrections saved</small></button><button onClick={() => setPage("Words")}><span>🧠</span><b>My vocabulary</b><small>{data.words.length} words collected</small></button></div><h2>Recently learned</h2><div className="word-grid">{data.words.slice(-12).reverse().map((word) => <div key={word}><b>{word}</b><button onClick={() => speak(word)}>🔊</button></div>)}{!data.words.length && <p>Your vocabulary collection will appear here after your first lesson.</p>}</div></main>}

    {page === "Words" && <main className="content-page"><span className="eyebrow">YOUR PERSONAL DICTIONARY</span><h1>My vocabulary 🧠</h1><p>{data.words.length} collected words. Tap the speaker to hear pronunciation.</p><div className="dictionary">{[...new Set(data.words)].map((word) => <div key={word}><span>🇪🇸</span><b>{word}</b><button onClick={() => speak(word)}>🔊</button></div>)}</div>{!data.words.length && <div className="empty-state">📖<b>Your dictionary is waiting</b><p>Complete lessons to save new Spanish words.</p></div>}</main>}

    {page === "Profile" && <main className="content-page"><div className="profile-head"><div className="avatar">🦊</div><div><span className="eyebrow">SPANISH LEARNER</span><h1>Your profile</h1><p>English → Spanish · Learning path A1–C1</p></div></div><div className="profile-stats"><div><b>{data.xp}</b><small>Total XP</small></div><div><b>{data.streak}</b><small>Day streak</small></div><div><b>{data.completed.length}</b><small>Levels done</small></div></div><h2>Learning settings</h2><button className="setting-row" onClick={() => setDark((value) => !value)}>🌙 <span>{dark ? "Switch to light theme" : "Switch to dark theme"}</span>›</button><button className="setting-row" onClick={() => setData((old) => ({ ...old, hearts: 5 }))}>❤️ <span>Restore practice hearts</span>›</button><button className="setting-row danger" onClick={resetProgress}>🗑️ <span>Reset all local progress</span>›</button><div className="disclaimer"><b>About this course</b><p>Lingua currently stores progress on this device. Speech uses your browser's Spanish voice when available. Online accounts, cloud sync, live leagues, and a fully authored 5,000-word dictionary are not connected in this version.</p></div></main>}

    {page !== "Lesson" && <nav className="bottom-nav">{navItems.map((item) => <button key={item.id} className={page === item.id ? "active" : ""} onClick={() => setPage(item.id)}><span>{item.icon}</span><small>{item.id}</small></button>)}</nav>}
  </div>;
}
